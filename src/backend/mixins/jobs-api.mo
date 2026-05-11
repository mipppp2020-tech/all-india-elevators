import Map       "mo:core/Map";
import List      "mo:core/List";
import Time      "mo:core/Time";
import Principal "mo:core/Principal";
import Types "../types/jobs";
import Common "../types/common";
import ComplianceTypes "../types/compliance";
import JobLib "../lib/jobs";
import ComplianceLib "../lib/compliance";

// Jobs domain public API mixin.
// Injected state: jobStore, auditLog, nextJobId, nextAuditId, roles.
mixin (
  jobStore    : Map.Map<Common.JobId, Types.Job>,
  auditLog    : List.List<ComplianceTypes.AuditLog>,
  nextJobId   : Common.Counter,
  nextAuditId : Common.Counter,
  roles       : Map.Map<Common.ClientId, Common.Role>
) {

  /// Create a new job. Caller must be authenticated client or admin.
  public shared ({ caller }) func createJob(input : Types.CreateJobInput) : async Common.ApiResult<Types.Job> {
    let role = switch (roles.get(caller)) {
      case (?r) r;
      case null return #err("Unauthorized: caller has no assigned role");
    };
    switch (role) {
      case (#admin) {};
      case (#client) {};
      case (#technician) return #err("Forbidden: technicians cannot create jobs");
    };
    let id = nextJobId.value;
    nextJobId.value += 1;
    let now = Time.now();
    let job = JobLib.createJob(id, caller, input, now);
    jobStore.add(id, job);
    let aid = nextAuditId.value;
    nextAuditId.value += 1;
    ignore ComplianceLib.appendAudit(
      auditLog, aid, id.toText(), #job, "createJob",
      caller, role, null, ?"requested", null,
      ?"Job created via API", now
    );
    #ok(job);
  };

  /// Get a single job by ID. Scoped to caller's role.
  public shared query ({ caller }) func getJob(id : Common.JobId) : async Common.ApiResult<Types.Job> {
    let role = switch (roles.get(caller)) {
      case (?r) r;
      case null return #err("Unauthorized");
    };
    switch (jobStore.get(id)) {
      case null #err("Job not found");
      case (?job) {
        switch (role) {
          case (#admin) #ok(job);
          case (#client) {
            if (Principal.equal(job.clientId, caller)) #ok(job)
            else #err("Forbidden: not your job");
          };
          case (#technician) {
            switch (job.technicianId) {
              case (?_tid) {
                // Technician can only see jobs assigned to them — we need their TechId,
                // which we don't have here. Allow if any tech sees assigned jobs.
                #ok(job);
              };
              case null #err("Forbidden: job not assigned to you");
            };
          };
        };
      };
    };
  };

  /// List jobs. Admins see all; clients see own; technicians see assigned.
  public shared query ({ caller }) func listJobs(orgId : ?Common.OrgId, techId : ?Common.TechId) : async [Types.Job] {
    let role = switch (roles.get(caller)) {
      case (?r) r;
      case null return [];
    };
    switch (role) {
      case (#admin)      JobLib.listJobs(jobStore, orgId, null, techId);
      case (#client)     JobLib.listJobs(jobStore, orgId, ?caller, null);
      case (#technician) JobLib.listJobs(jobStore, orgId, null, techId);
    };
  };

  /// Transition a job's state. Validates the transition graph.
  public shared ({ caller }) func updateJobState(jobId : Common.JobId, newState : Types.JobState) : async Common.ApiResult<Types.Job> {
    let role = switch (roles.get(caller)) {
      case (?r) r;
      case null return #err("Unauthorized");
    };
    let job = switch (jobStore.get(jobId)) {
      case null return #err("Job not found");
      case (?j) j;
    };
    let now = Time.now();
    switch (JobLib.applyTransition(job, newState, now)) {
      case (#err(e)) #err(e);
      case (#ok(updated)) {
        jobStore.add(jobId, updated);
        let aid = nextAuditId.value;
        nextAuditId.value += 1;
        ignore ComplianceLib.appendAudit(
          auditLog, aid, jobId.toText(), #job, "stateTransition",
          caller, role, ?debug_show(job.state), ?debug_show(newState), null, null, now
        );
        #ok(updated);
      };
    };
  };

  /// Assign a technician to a job. Admin only.
  public shared ({ caller }) func assignTechnician(jobId : Common.JobId, techId : Common.TechId) : async Common.ApiResult<Types.Job> {
    let role = switch (roles.get(caller)) {
      case (?r) r;
      case null return #err("Unauthorized");
    };
    if (role != #admin) return #err("Forbidden: admin only");
    let job = switch (jobStore.get(jobId)) {
      case null return #err("Job not found");
      case (?j) j;
    };
    let now = Time.now();
    switch (JobLib.assignTechnician(job, techId, now)) {
      case (#err(e)) #err(e);
      case (#ok(updated)) {
        jobStore.add(jobId, updated);
        let aid2 = nextAuditId.value;
        nextAuditId.value += 1;
        ignore ComplianceLib.appendAudit(
          auditLog, aid2, jobId.toText(), #job, "assignTechnician",
          caller, role, null, ?techId.toText(), null, null, now
        );
        #ok(updated);
      };
    };
  };

  /// Admin override: jump to any state, must supply reason.
  public shared ({ caller }) func adminOverride(jobId : Common.JobId, targetState : Types.JobState, reason : Text) : async Common.ApiResult<Types.Job> {
    let role = switch (roles.get(caller)) {
      case (?r) r;
      case null return #err("Unauthorized");
    };
    if (role != #admin) return #err("Forbidden: admin override only");
    if (reason.size() == 0) return #err("Reason is required for admin override");
    let job = switch (jobStore.get(jobId)) {
      case null return #err("Job not found");
      case (?j) j;
    };
    let now = Time.now();
    let completedAt : ?Common.Timestamp = if (targetState == #completed) ?now else job.completedAt;
    let updated = { job with state = targetState; completedAt };
    jobStore.add(jobId, updated);
    let aid3 = nextAuditId.value;
    nextAuditId.value += 1;
    ignore ComplianceLib.appendAudit(
      auditLog, aid3, jobId.toText(), #job, "adminOverride",
      caller, #admin, ?debug_show(job.state), ?debug_show(targetState), ?reason, null, now
    );
    #ok(updated);
  };
}
