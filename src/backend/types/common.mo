module {
  // ─── Primitive aliases ────────────────────────────────────────────────────
  public type Timestamp = Int;   // nanoseconds from Time.now()
  public type JobId      = Nat;
  public type BuildingId = Nat;
  public type ElevatorId = Nat;
  public type TechId     = Nat;
  public type OrgId      = Nat;
  public type ClientId   = Principal;
  public type AuditId    = Nat;
  public type ContractId = Nat;
  public type PaymentId  = Nat;

  // ─── Mutable counter (shared via mixin injection) ─────────────────────────
  public type Counter = { var value : Nat };

  // ─── Role ────────────────────────────────────────────────────────────────
  public type Role = {
    #admin;
    #client;
    #technician;
  };

  // ─── Result shorthand ─────────────────────────────────────────────────────
  public type ApiResult<T> = { #ok : T; #err : Text };
}
