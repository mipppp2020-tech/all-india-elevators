import List    "mo:core/List";
import Int     "mo:core/Int";
import JobTypes "../types/jobs";
import Compliance "../types/compliance";
import Common "../types/common";

module {
  public type AuditStore     = List.List<Compliance.AuditLog>;
  public type ChecklistStore = List.List<Compliance.ComplianceChecklist>;
  public type PaymentStore   = List.List<Compliance.PaymentRecord>;

  // ─── Audit ───────────────────────────────────────────────────────────────

  /// Append an immutable audit entry to the list.
  public func appendAudit(
    logs      : AuditStore,
    id        : Common.AuditId,
    entityId  : Text,
    entityType : Compliance.EntityType,
    action    : Text,
    actorPrincipal : Common.ClientId,
    actorRole : Common.Role,
    oldState  : ?Text,
    newState  : ?Text,
    reason    : ?Text,
    metadata  : ?Text,
    now       : Common.Timestamp
  ) : Compliance.AuditLog {
    let entry : Compliance.AuditLog = {
      id;
      entityId;
      entityType;
      action;
      actorId   = actorPrincipal;
      actorRole;
      timestamp = now;
      oldState;
      newState;
      reason;
      metadata;
    };
    logs.add(entry);
    entry;
  };

  // ─── IS 17900:2025 compliance ─────────────────────────────────────────────

  /// Submit an IS 17900:2025 compliance checklist for an elevator.
  /// All items must pass for the checklist to be considered passing.
  /// Returns the created checklist and appends to the store.
  public func submitComplianceCheck(
    checklists : ChecklistStore,
    id         : Nat,
    caller     : Common.ClientId,
    input      : Compliance.SubmitChecklistInput,
    now        : Common.Timestamp
  ) : Compliance.ComplianceChecklist {
    let allPassed = input.items.all(func(item : Compliance.ChecklistItem) : Bool { item.passed });
    let checklist : Compliance.ComplianceChecklist = {
      id;
      elevatorId  = input.elevatorId;
      jobId       = input.jobId;
      items       = input.items;
      submittedBy = caller;
      submittedAt = now;
      passed      = allPassed;
    };
    checklists.add(checklist);
    checklist;
  };

  /// Validate IS 17900 compliance before a job can be #closed.
  /// Returns #ok(()) if compliant, #err("<reason>") if not.
  public func validateClosureCompliance(
    checklists : ChecklistStore,
    jobId      : Common.JobId
  ) : Common.ApiResult<()> {
    let found = checklists.find(func(c : Compliance.ComplianceChecklist) : Bool {
      c.jobId == jobId
    });
    switch (found) {
      case null {
        #err("Compliance check incomplete: no IS 17900:2025 checklist submitted for job " # jobId.toText())
      };
      case (?cl) {
        if (cl.passed) {
          #ok(())
        } else {
          let failedCodes = cl.items
            .filter(func(item : Compliance.ChecklistItem) : Bool { not item.passed })
            .map(func(item : Compliance.ChecklistItem) : Text { item.code });
          let codeList = failedCodes.foldLeft("", func(acc : Text, code : Text) : Text {
            if (acc == "") code else acc # ", " # code
          });
          #err("Compliance check incomplete: " # codeList)
        }
      };
    }
  };

  /// Get the most recent compliance checklist for an elevator.
  public func getComplianceStatus(checklists : ChecklistStore, elevatorId : Common.ElevatorId) : ?Compliance.ComplianceChecklist {
    // Iterate forward — last write wins (most recent)
    var result : ?Compliance.ComplianceChecklist = null;
    checklists.forEach(func(c : Compliance.ComplianceChecklist) {
      if (c.elevatorId == elevatorId) {
        result := ?c;
      };
    });
    result;
  };

  // ─── Payment records ──────────────────────────────────────────────────────

  /// Record a new payment in #pending state.
  public func recordPayment(
    payments        : PaymentStore,
    id              : Common.PaymentId,
    jobId           : Common.JobId,
    stripePaymentId : Text,
    amountInPaise   : Nat,
    now             : Common.Timestamp
  ) : Compliance.PaymentRecord {
    let rec : Compliance.PaymentRecord = {
      id;
      jobId;
      stripePaymentId;
      amountInPaise;
      status    = #pending;
      createdAt = now;
      updatedAt = now;
    };
    payments.add(rec);
    rec;
  };

  /// Update payment status; returns updated record.
  public func updatePaymentStatus(record : Compliance.PaymentRecord, status : Compliance.PaymentStatus, now : Common.Timestamp) : Compliance.PaymentRecord {
    { record with status; updatedAt = now };
  };

  /// Find and update a payment record in-place by stripePaymentId.
  /// Returns the updated record, or null if not found.
  public func patchPaymentByStripeId(
    payments        : PaymentStore,
    stripePaymentId : Text,
    status          : Compliance.PaymentStatus,
    now             : Common.Timestamp
  ) : ?Compliance.PaymentRecord {
    var updated : ?Compliance.PaymentRecord = null;
    payments.mapInPlace(func(rec : Compliance.PaymentRecord) : Compliance.PaymentRecord {
      if (rec.stripePaymentId == stripePaymentId) {
        let u : Compliance.PaymentRecord = { rec with status; updatedAt = now };
        updated := ?u;
        u
      } else { rec }
    });
    updated
  };

  /// Return all payment records for a given job.
  public func paymentsForJob(payments : PaymentStore, jobId : Common.JobId) : [Compliance.PaymentRecord] {
    payments.filter(func(p : Compliance.PaymentRecord) : Bool { p.jobId == jobId }).toArray()
  };

  // ─── Payout summary ───────────────────────────────────────────────────────

  /// Aggregate payout summary for a technician.
  /// techPayments: payment records scoped to technician's jobs.
  public func buildPayoutSummary(
    techId       : Common.TechId,
    techPayments : [Compliance.PaymentRecord]
  ) : Compliance.PayoutSummary {
    var pending   : Nat = 0;
    var available : Nat = 0;
    var total     : Nat = 0;
    for (rec in techPayments.values()) {
      switch (rec.status) {
        case (#pending)  { pending   += rec.amountInPaise };
        case (#captured) { available += rec.amountInPaise };
        case (#paid)     { total     += rec.amountInPaise };
        case (_)         {};
      };
    };
    {
      technicianId   = techId;
      pendingPaise   = pending;
      availablePaise = available;
      totalPaise     = total + pending + available;
      records        = techPayments;
    }
  };

  // ─── KPI computation ─────────────────────────────────────────────────────

  /// Compute KPI snapshot from stored data.
  public func computeKPIs(
    jobs        : List.List<JobTypes.Job>,
    payments    : PaymentStore,
    techs       : Nat,
    activeTechs : Nat,
    checklists  : ChecklistStore,
    now         : Common.Timestamp
  ) : Compliance.KPIData {
    let dayNs : Int = 86_400_000_000_000;   // nanoseconds in a day
    let dayStart = now - dayNs;
    let fourHoursNs : Int = 14_400_000_000_000;  // 4 hours in nanoseconds

    var totalToday     : Nat = 0;
    var completedToday : Nat = 0;
    var responseSum    : Int = 0;
    var responseCount  : Nat = 0;
    var slaBreaches    : Nat = 0;

    jobs.forEach(func(j : JobTypes.Job) {
      if (j.requestedAt >= dayStart) {
        totalToday += 1;
      };
      switch (j.completedAt) {
        case (?ct) {
          if (ct >= dayStart) {
            completedToday += 1;
          };
          switch (j.assignedAt) {
            case (?at) {
              responseSum   += at - j.requestedAt;
              responseCount += 1;
            };
            case null {};
          };
        };
        case null {
          // Check active SLA breaches: emergency jobs not completed within 4h
          if (j.priority == #emergency) {
            let elapsed = now - j.requestedAt;
            if (elapsed > fourHoursNs) {
              slaBreaches += 1;
            };
          };
        };
      };
    });

    var revenueToday   : Nat = 0;
    var pendingPayouts : Nat = 0;
    payments.forEach(func(p : Compliance.PaymentRecord) {
      if (p.createdAt >= dayStart) {
        switch (p.status) {
          case (#captured) { revenueToday += p.amountInPaise };
          case (#paid)     { revenueToday += p.amountInPaise };
          case (_) {};
        };
      };
      switch (p.status) {
        case (#pending) { pendingPayouts += p.amountInPaise };
        case (_) {};
      };
    });

    var passedChecks : Nat = 0;
    var totalChecks  : Nat = 0;
    checklists.forEach(func(c : Compliance.ComplianceChecklist) {
      totalChecks += 1;
      if (c.passed) { passedChecks += 1 };
    });

    let complianceScore : Nat = if (totalChecks == 0) 10_000
      else passedChecks * 10_000 / totalChecks;

    let avgResponseHours : Nat = if (responseCount == 0) 0
      else {
        let avgNs : Int = responseSum / responseCount.toInt();
        if (avgNs <= 0) 0 else (avgNs / 3_600_000_000_000).toNat();
      };

    let utilization : Nat = if (techs == 0) 0
      else activeTechs * 10_000 / techs;

    {
      totalJobsToday        = totalToday;
      completedJobsToday    = completedToday;
      avgResponseTimeHours  = avgResponseHours;
      technicianUtilization = utilization;
      revenueToday;
      pendingPayouts;
      complianceScore;
      activeSLABreaches     = slaBreaches;
    };
  };
}
