import Common "common";

module {
  public type EntityType = {
    #job;
    #building;
    #elevator;
    #technician;
    #amcContract;
    #paymentRecord;
    #complianceChecklist;
  };

  public type AuditLog = {
    id         : Common.AuditId;
    entityId   : Text;
    entityType : EntityType;
    action     : Text;
    actorId    : Common.ClientId;
    actorRole  : Common.Role;
    timestamp  : Common.Timestamp;
    oldState   : ?Text;
    newState   : ?Text;
    reason     : ?Text;
    metadata   : ?Text;   // JSON blob for extra context
  };

  // ─── IS 17900:2025 compliance ─────────────────────────────────────────────
  public type ChecklistItem = {
    code        : Text;   // e.g. "IS17900-4.3.1"
    description : Text;
    passed      : Bool;
    notes       : ?Text;
  };

  public type ComplianceChecklist = {
    id          : Nat;
    elevatorId  : Common.ElevatorId;
    jobId       : Common.JobId;
    items       : [ChecklistItem];
    submittedBy : Common.ClientId;
    submittedAt : Common.Timestamp;
    passed      : Bool;
  };

  public type SubmitChecklistInput = {
    elevatorId : Common.ElevatorId;
    jobId      : Common.JobId;
    items      : [ChecklistItem];
  };

  // ─── Payment records ──────────────────────────────────────────────────────
  public type PaymentStatus = {
    #pending;
    #captured;
    #failed;
    #refunded;
    #paid;   // payout to technician
  };

  public type PaymentRecord = {
    id              : Common.PaymentId;
    jobId           : Common.JobId;
    stripePaymentId : Text;
    amountInPaise   : Nat;
    status          : PaymentStatus;
    createdAt       : Common.Timestamp;
    updatedAt       : Common.Timestamp;
  };

  public type PayoutSummary = {
    technicianId    : Common.TechId;
    pendingPaise    : Nat;
    availablePaise  : Nat;
    totalPaise      : Nat;
    records         : [PaymentRecord];
  };

  // ─── KPI snapshot ─────────────────────────────────────────────────────────
  public type KPIData = {
    totalJobsToday        : Nat;
    completedJobsToday    : Nat;
    avgResponseTimeHours  : Nat;
    technicianUtilization : Nat;   // basis points (8500 = 85%)
    revenueToday          : Nat;   // paise
    pendingPayouts        : Nat;   // paise
    complianceScore       : Nat;   // basis points
    activeSLABreaches     : Nat;
  };
}
