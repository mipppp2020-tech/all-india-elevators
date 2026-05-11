import Common "common";

module {
  public type BuildingType = {
    #residential;
    #commercial;
    #industrial;
    #hospital;
    #hotel;
    #mixed;
  };

  public type Building = {
    id           : Common.BuildingId;
    orgId        : Common.OrgId;
    clientId     : Common.ClientId;
    name         : Text;
    address      : Text;
    city         : Text;
    state        : Text;
    pinCode      : Text;
    buildingType : BuildingType;
    totalFloors  : Nat;
    elevatorCount : Nat;
  };

  public type CreateBuildingInput = {
    orgId        : Common.OrgId;
    name         : Text;
    address      : Text;
    city         : Text;
    state        : Text;
    pinCode      : Text;
    buildingType : BuildingType;
    totalFloors  : Nat;
  };

  public type ElevatorType = {
    #passenger;
    #freight;
    #service;
    #dumbwaiter;
    #escalator;
  };

  public type ComplianceStatus = {
    #compliant;
    #nonCompliant;
    #pendingInspection;
    #expired;
  };

  public type Elevator = {
    id              : Common.ElevatorId;
    buildingId      : Common.BuildingId;
    serialNumber    : Text;
    elevatorType    : ElevatorType;
    manufacturer    : Text;
    model           : Text;
    capacityKg      : Nat;
    installDate     : Common.Timestamp;
    lastServiceDate : ?Common.Timestamp;
    complianceStatus : ComplianceStatus;
  };

  public type CreateElevatorInput = {
    buildingId    : Common.BuildingId;
    serialNumber  : Text;
    elevatorType  : ElevatorType;
    manufacturer  : Text;
    model         : Text;
    capacityKg    : Nat;
    installDate   : Common.Timestamp;
  };
}
