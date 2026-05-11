import Common "common";

module {
  public type CertificationLevel = {
    #is17900Basic;
    #is17900Advanced;
    #is17900Expert;
    #none;
  };

  public type TechnicianAvailability = {
    #available;
    #onJob;
    #offDuty;
    #onLeave;
  };

  public type TechnicianEarnings = {
    pending   : Nat;   // paise, not yet settled
    available : Nat;   // paise, ready for payout
    total     : Nat;   // paise, lifetime
  };

  public type Technician = {
    id                 : Common.TechId;
    orgId              : Common.OrgId;
    principal          : Common.ClientId;
    name               : Text;
    mobile             : Text;
    city               : Text;
    availability       : TechnicianAvailability;
    skills             : [Text];
    rating             : Nat;   // 0–500 (x100 for 5-star scale)
    certificationLevel : CertificationLevel;
    earnings           : TechnicianEarnings;
  };

  public type RegisterTechnicianInput = {
    orgId              : Common.OrgId;
    name               : Text;
    mobile             : Text;
    city               : Text;
    skills             : [Text];
    certificationLevel : CertificationLevel;
  };

  public type AMCStatus = {
    #active;
    #expired;
    #pending;
    #cancelled;
  };

  public type AMCContract = {
    id               : Common.ContractId;
    clientId         : Common.ClientId;
    orgId            : Common.OrgId;
    buildingIds      : [Common.BuildingId];
    coveredElevators : [Common.ElevatorId];
    startDate        : Common.Timestamp;
    endDate          : Common.Timestamp;
    valueInPaise     : Nat;
    status           : AMCStatus;
  };

  public type CreateAMCInput = {
    orgId            : Common.OrgId;
    buildingIds      : [Common.BuildingId];
    coveredElevators : [Common.ElevatorId];
    startDate        : Common.Timestamp;
    endDate          : Common.Timestamp;
    valueInPaise     : Nat;
  };
}
