import Map       "mo:core/Map";
import Principal "mo:core/Principal";
import Types     "../types/jobs";
import Common    "../types/common";

module {
  public type JobStore = Map.Map<Common.JobId, Types.Job>;

  /// Validate that a job state transition is permitted by the 11-state machine.
  public func validateTransition(from : Types.JobState, to : Types.JobState) : Bool {
    switch (from, to) {
      case (#requested,    #assigned)     true;
      case (#assigned,     #acknowledged) true;
      case (#acknowledged, #enRoute)      true;
      case (#enRoute,      #onSite)       true;
      case (#onSite,       #ppeCheck)     true;
      case (#ppeCheck,     #inProgress)   true;
      case (#inProgress,   #pendingSig)   true;
      case (#pendingSig,   #completed)    true;
      case (#completed,    #invoiced)     true;
      case (#invoiced,     #closed)       true;
      // Allowed back-transitions
      case (#assigned,     #requested)    true;
      case (#ppeCheck,     #onSite)       true;
      case _ false;
    };
  };

  /// Create a new job record (does not persist — caller must store).
  public func createJob(id : Common.JobId, caller : Common.ClientId, input : Types.CreateJobInput, now : Common.Timestamp) : Types.Job {
    {
      id;
      orgId        = input.orgId;
      clientId     = caller;
      buildingId   = input.buildingId;
      elevatorId   = input.elevatorId;
      technicianId = null;
      state        = #requested;
      jobType      = input.jobType;
      priority     = input.priority;
      description  = input.description;
      requestedAt  = now;
      assignedAt   = null;
      completedAt  = null;
      financials   = ?calcFinancials(input.jobType, input.priority, input.jobAmount, input.isInterState);
    };
  };

  /// Calculate financials.
  /// Commission: 15% standard | 18% emergency | 12% AMC.
  /// GST: 18% total. Intra-state → CGST 9% + SGST 9%; inter-state → IGST 18%.
  public func calcFinancials(jobType : Types.JobType, priority : Types.JobPriority, jobAmount : Nat, isInterState : Bool) : Types.JobFinancials {
    let commissionRate : Nat = switch (jobType) {
      case (#annualMaintenanceContract) 1200;
      case _ switch (priority) {
        case (#emergency) 1800;
        case _            1500;
      };
    };

    let commissionAmount = jobAmount * commissionRate / 10000;
    let gstRate          = 1800;
    let totalGST         = commissionAmount * gstRate / 10000;
    let cgst             = if (isInterState) 0 else totalGST / 2;
    let sgst             = if (isInterState) 0 else totalGST / 2;
    let igst             = if (isInterState) totalGST else 0;
    let platformRevenue  = commissionAmount + totalGST;
    let technicianPayout = if (jobAmount > commissionAmount) jobAmount - commissionAmount else 0;

    {
      jobAmount;
      commissionRate;
      commissionAmount;
      gstRate;
      cgst;
      sgst;
      igst;
      totalGST;
      platformRevenue;
      technicianPayout;
      isInterState;
    };
  };

  /// Transition a job to a new state; returns updated record or error.
  public func applyTransition(job : Types.Job, newState : Types.JobState, now : Common.Timestamp) : Common.ApiResult<Types.Job> {
    if (not validateTransition(job.state, newState)) {
      return #err("Invalid transition from " # debug_show(job.state) # " to " # debug_show(newState));
    };
    let completedAt : ?Common.Timestamp = if (newState == #completed) ?now else job.completedAt;
    #ok({ job with state = newState; completedAt });
  };

  /// Assign a technician to a job.
  public func assignTechnician(job : Types.Job, techId : Common.TechId, now : Common.Timestamp) : Common.ApiResult<Types.Job> {
    if (job.state != #requested and job.state != #assigned) {
      return #err("Can only assign technician when job is in requested or assigned state");
    };
    #ok({ job with technicianId = ?techId; state = #assigned; assignedAt = ?now });
  };

  /// Return all jobs filtered by org / client / technician.
  public func listJobs(jobs : JobStore, orgId : ?Common.OrgId, clientId : ?Common.ClientId, techId : ?Common.TechId) : [Types.Job] {
    let pairs = jobs.toArray();
    let filtered = pairs.filter(func((_, job) : (Common.JobId, Types.Job)) : Bool {
      let orgMatch = switch (orgId) {
        case (?oid) job.orgId == oid;
        case null   true;
      };
      let clientMatch = switch (clientId) {
        case (?cid) Principal.equal(job.clientId, cid);
        case null   true;
      };
      let techMatch = switch (techId) {
        case (?tid) switch (job.technicianId) {
          case (?jt) jt == tid;
          case null  false;
        };
        case null true;
      };
      orgMatch and clientMatch and techMatch;
    });
    filtered.map(func((_, j) : (Common.JobId, Types.Job)) : Types.Job = j);
  };
}
