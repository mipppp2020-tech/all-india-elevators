import Map       "mo:core/Map";
import Principal "mo:core/Principal";
import Assets    "../types/assets";
import Common    "../types/common";

module {
  public type BuildingStore = Map.Map<Common.BuildingId, Assets.Building>;
  public type ElevatorStore = Map.Map<Common.ElevatorId, Assets.Elevator>;

  /// Create a new building record.
  public func createBuilding(id : Common.BuildingId, caller : Common.ClientId, input : Assets.CreateBuildingInput) : Assets.Building {
    {
      id;
      orgId        = input.orgId;
      clientId     = caller;
      name         = input.name;
      address      = input.address;
      city         = input.city;
      state        = input.state;
      pinCode      = input.pinCode;
      buildingType = input.buildingType;
      totalFloors  = input.totalFloors;
      elevatorCount = 0;
    };
  };

  /// Create a new elevator record.
  public func createElevator(id : Common.ElevatorId, input : Assets.CreateElevatorInput, _now : Common.Timestamp) : Assets.Elevator {
    {
      id;
      buildingId       = input.buildingId;
      serialNumber     = input.serialNumber;
      elevatorType     = input.elevatorType;
      manufacturer     = input.manufacturer;
      model            = input.model;
      capacityKg       = input.capacityKg;
      installDate      = input.installDate;
      lastServiceDate  = null;
      complianceStatus = #pendingInspection;
    };
  };

  /// Return buildings scoped to a client/org.
  public func listBuildings(buildings : BuildingStore, clientId : ?Common.ClientId, orgId : ?Common.OrgId) : [Assets.Building] {
    let pairs = buildings.toArray();
    let filtered = pairs.filter(func((_, b) : (Common.BuildingId, Assets.Building)) : Bool {
      let clientMatch = switch (clientId) {
        case (?cid) Principal.equal(b.clientId, cid);
        case null   true;
      };
      let orgMatch = switch (orgId) {
        case (?oid) b.orgId == oid;
        case null   true;
      };
      clientMatch and orgMatch;
    });
    filtered.map<(Common.BuildingId, Assets.Building), Assets.Building>(func((_, b)) = b);
  };

  /// Return elevators for a building.
  public func listElevators(elevators : ElevatorStore, buildingId : Common.BuildingId) : [Assets.Elevator] {
    let pairs = elevators.toArray();
    let filtered = pairs.filter(func((_, e) : (Common.ElevatorId, Assets.Elevator)) : Bool {
      e.buildingId == buildingId
    });
    filtered.map<(Common.ElevatorId, Assets.Elevator), Assets.Elevator>(func((_, e)) = e);
  };

  /// Update compliance status of an elevator.
  public func setComplianceStatus(elevator : Assets.Elevator, status : Assets.ComplianceStatus) : Assets.Elevator {
    { elevator with complianceStatus = status };
  };
}
