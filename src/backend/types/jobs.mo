import Common "common";

module {
  public type JobState = {
    #requested;
    #assigned;
    #acknowledged;
    #enRoute;
    #onSite;
    #ppeCheck;
    #inProgress;
    #pendingSig;
    #completed;
    #invoiced;
    #closed;
  };

  public type JobType = {
    #breakdown;
    #maintenance;
    #installation;
    #modernization;
    #annualMaintenanceContract;
  };

  public type JobPriority = {
    #low;
    #medium;
    #high;
    #emergency;
  };

  public type JobFinancials = {
    jobAmount      : Nat;   // paise
    commissionRate : Nat;   // basis points (1500 = 15%)
    commissionAmount : Nat;
    gstRate        : Nat;   // basis points (1800 = 18%)
    cgst           : Nat;
    sgst           : Nat;
    igst           : Nat;
    totalGST       : Nat;
    platformRevenue : Nat;
    technicianPayout : Nat;
    isInterState   : Bool;
  };

  public type Job = {
    id            : Common.JobId;
    orgId         : Common.OrgId;
    clientId      : Common.ClientId;
    buildingId    : Common.BuildingId;
    elevatorId    : Common.ElevatorId;
    technicianId  : ?Common.TechId;
    state         : JobState;
    jobType       : JobType;
    priority      : JobPriority;
    description   : Text;
    requestedAt   : Common.Timestamp;
    assignedAt    : ?Common.Timestamp;
    completedAt   : ?Common.Timestamp;
    financials    : ?JobFinancials;
  };

  // Input type for job creation (no id / timestamps)
  public type CreateJobInput = {
    orgId       : Common.OrgId;
    buildingId  : Common.BuildingId;
    elevatorId  : Common.ElevatorId;
    jobType     : JobType;
    priority    : JobPriority;
    description : Text;
    jobAmount   : Nat;
    isInterState : Bool;
  };
}
