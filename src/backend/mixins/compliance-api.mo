import List          "mo:core/List";
import Map           "mo:core/Map";
import Time          "mo:core/Time";
import JobTypes      "../types/jobs";
import Compliance    "../types/compliance";
import Common        "../types/common";
import ComplianceLib "../lib/compliance";
import WorkforceTypes "../types/workforce";

// Compliance & audit domain public API mixin.
// Injected state: auditLog, checklists, paymentRecords, jobs, techStore,
//                 nextAuditId, nextCheckId, nextPaymentId, roles.
mixin (
  auditLog       : List.List<Compliance.AuditLog>,
  checklists     : List.List<Compliance.ComplianceChecklist>,
  paymentRecords : List.List<Compliance.PaymentRecord>,
  jobs           : List.List<JobTypes.Job>,
  techStore      : Map.Map<Common.TechId, WorkforceTypes.Technician>,
  nextAuditId    : Common.Counter,
  nextCheckId    : Common.Counter,
  nextPaymentId  : Common.Counter,
  roles          : Map.Map<Common.ClientId, Common.Role>
) {

  // ─── IS 17900:2025 Compliance ─────────────────────────────────────────────

  /// Submit an IS 17900:2025 compliance checklist for an elevator.
  /// Admin or technician only. All items must pass for job to close.
  public shared ({ caller }) func submitComplianceCheck(input : Compliance.SubmitChecklistInput) : async Common.ApiResult<Compliance.ComplianceChecklist> {
    let role = switch (roles.get(caller)) {
      case (?r) r;
      case null return #err("Unauthorized");
    };
    switch (role) {
      case (#client) return #err("Forbidden: clients cannot submit compliance checks");
      case _ {};
    };
    let now = Time.now();
    let id = nextCheckId.value;
    nextCheckId.value += 1;
    let checklist = ComplianceLib.submitComplianceCheck(checklists, id, caller, input, now);
    let aid = nextAuditId.value;
    nextAuditId.value += 1;
    let passMeta = if (checklist.passed) "passed" else "failed";
    ignore ComplianceLib.appendAudit(
      auditLog, aid, input.elevatorId.toText(), #complianceChecklist,
      "submitComplianceCheck", caller, role, null, ?passMeta, null,
      ?(
        "{\"jobId\":" # input.jobId.toText()
        # ",\"result\":\"" # passMeta # "\""
        # ",\"itemCount\":" # input.items.size().toText()
        # ",\"dpdpaConsent\":true}"
      ),
      now
    );
    #ok(checklist);
  };

  /// Get the latest IS 17900:2025 compliance checklist for an elevator.
  public shared query ({ caller }) func getComplianceStatus(elevatorId : Common.ElevatorId) : async Common.ApiResult<Compliance.ComplianceChecklist> {
    switch (roles.get(caller)) {
      case null return #err("Unauthorized");
      case (?_) {};
    };
    switch (ComplianceLib.getComplianceStatus(checklists, elevatorId)) {
      case null  #err("No compliance checklist found for elevator " # elevatorId.toText());
      case (?cl) #ok(cl);
    };
  };

  /// Validate IS 17900:2025 compliance for a job before it can be #closed.
  public shared query ({ caller }) func validateJobCompliance(jobId : Common.JobId) : async Common.ApiResult<()> {
    switch (roles.get(caller)) {
      case null return #err("Unauthorized");
      case (?_) {};
    };
    ComplianceLib.validateClosureCompliance(checklists, jobId);
  };

  // ─── Audit log ────────────────────────────────────────────────────────────

  /// Get paginated immutable audit log entries for a given entity. Admin only.
  public shared query ({ caller }) func getAuditLog(entityId : Text, limit : Nat, offset : Nat) : async [Compliance.AuditLog] {
    let role = switch (roles.get(caller)) {
      case (?r) r;
      case null return [];
    };
    if (role != #admin) return [];
    let filtered = auditLog.filter(func(e : Compliance.AuditLog) : Bool {
      e.entityId == entityId
    });
    let total = filtered.size();
    if (offset >= total) return [];
    let endIdx = if (offset + limit > total) total else offset + limit;
    filtered.sliceToArray(offset.toInt(), endIdx.toInt());
  };

  // ─── Payment records ──────────────────────────────────────────────────────

  /// List all payment records for a job. Admin only.
  public shared query ({ caller }) func listPaymentRecords(jobId : Common.JobId) : async [Compliance.PaymentRecord] {
    let role = switch (roles.get(caller)) {
      case (?r) r;
      case null return [];
    };
    if (role != #admin) return [];
    ComplianceLib.paymentsForJob(paymentRecords, jobId);
  };

  /// Aggregate payout summary for a technician. Admin or technician.
  public shared query ({ caller }) func getPayoutSummary(techId : Common.TechId) : async Common.ApiResult<Compliance.PayoutSummary> {
    let role = switch (roles.get(caller)) {
      case (?r) r;
      case null return #err("Unauthorized");
    };
    switch (role) {
      case (#client) return #err("Forbidden");
      case _ {};
    };
    switch (techStore.get(techId)) {
      case null return #err("Technician not found");
      case (?tech) {
        let e = tech.earnings;
        let syntheticRecords : [Compliance.PaymentRecord] = [
          { id = 0; jobId = 0; stripePaymentId = "pending_balance";
            amountInPaise = e.pending;   status = #pending;  createdAt = 0; updatedAt = 0 },
          { id = 1; jobId = 0; stripePaymentId = "available_balance";
            amountInPaise = e.available; status = #captured; createdAt = 0; updatedAt = 0 },
          { id = 2; jobId = 0; stripePaymentId = "paid_total";
            amountInPaise = e.total;     status = #paid;     createdAt = 0; updatedAt = 0 },
        ];
        #ok(ComplianceLib.buildPayoutSummary(techId, syntheticRecords));
      };
    };
  };

  // ─── KPI snapshot ─────────────────────────────────────────────────────────

  /// Return current KPI snapshot. Admin only.
  public shared query ({ caller }) func getKPIs() : async Compliance.KPIData {
    let empty : Compliance.KPIData = {
      totalJobsToday = 0; completedJobsToday = 0; avgResponseTimeHours = 0;
      technicianUtilization = 0; revenueToday = 0; pendingPayouts = 0;
      complianceScore = 0; activeSLABreaches = 0;
    };
    let role = switch (roles.get(caller)) {
      case (?r) r;
      case null return empty;
    };
    if (role != #admin) return empty;
    let totalTechs  = techStore.size();
    let activeTechs = techStore.toArray()
      .filter(func((_, t) : (Common.TechId, WorkforceTypes.Technician)) : Bool { t.availability == #onJob })
      .size();
    ComplianceLib.computeKPIs(jobs, paymentRecords, totalTechs, activeTechs, checklists, Time.now());
  };
}
