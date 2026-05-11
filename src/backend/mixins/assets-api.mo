import Map  "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Assets "../types/assets";
import Common "../types/common";
import ComplianceTypes "../types/compliance";
import AssetsLib "../lib/assets";
import ComplianceLib "../lib/compliance";

// Assets domain public API mixin.
// Injected state: buildingStore, elevatorStore, auditLog, nextBuildingId, nextElevatorId, roles.
mixin (
  buildingStore  : Map.Map<Common.BuildingId, Assets.Building>,
  elevatorStore  : Map.Map<Common.ElevatorId, Assets.Elevator>,
  auditLog       : List.List<ComplianceTypes.AuditLog>,
  nextBuildingId : Common.Counter,
  nextElevatorId : Common.Counter,
  roles          : Map.Map<Common.ClientId, Common.Role>
) {

  /// Create a building. Client or Admin only.
  public shared ({ caller }) func createBuilding(input : Assets.CreateBuildingInput) : async Common.ApiResult<Assets.Building> {
    let role = switch (roles.get(caller)) {
      case (?r) r;
      case null return #err("Unauthorized");
    };
    switch (role) {
      case (#technician) return #err("Forbidden: technicians cannot create buildings");
      case _ {};
    };
    let id = nextBuildingId.value;
    nextBuildingId.value += 1;
    let now = Time.now();
    let building = AssetsLib.createBuilding(id, caller, input);
    buildingStore.add(id, building);
    ignore ComplianceLib.appendAudit(
      auditLog, id, id.toText(), #building, "createBuilding",
      caller, role, null, ?building.name, null, null, now
    );
    #ok(building);
  };

  /// Get a building by ID.
  public shared query ({ caller }) func getBuilding(id : Common.BuildingId) : async Common.ApiResult<Assets.Building> {
    switch (roles.get(caller)) {
      case null return #err("Unauthorized");
      case (?_) {};
    };
    switch (buildingStore.get(id)) {
      case null #err("Building not found");
      case (?b) #ok(b);
    };
  };

  /// List buildings. Scoped to caller's role.
  public shared query ({ caller }) func listBuildings(orgId : ?Common.OrgId) : async [Assets.Building] {
    let role = switch (roles.get(caller)) {
      case (?r) r;
      case null return [];
    };
    switch (role) {
      case (#admin)      AssetsLib.listBuildings(buildingStore, null, orgId);
      case (#client)     AssetsLib.listBuildings(buildingStore, ?caller, orgId);
      case (#technician) AssetsLib.listBuildings(buildingStore, null, orgId);
    };
  };

  /// Create an elevator. Admin or authorised client.
  public shared ({ caller }) func createElevator(input : Assets.CreateElevatorInput) : async Common.ApiResult<Assets.Elevator> {
    let role = switch (roles.get(caller)) {
      case (?r) r;
      case null return #err("Unauthorized");
    };
    switch (role) {
      case (#technician) return #err("Forbidden: technicians cannot create elevators");
      case _ {};
    };
    let id = nextElevatorId.value;
    nextElevatorId.value += 1;
    let now = Time.now();
    let elevator = AssetsLib.createElevator(id, input, now);
    elevatorStore.add(id, elevator);
    // Increment building elevator count
    switch (buildingStore.get(input.buildingId)) {
      case (?b) buildingStore.add(input.buildingId, { b with elevatorCount = b.elevatorCount + 1 });
      case null {};
    };
    ignore ComplianceLib.appendAudit(
      auditLog, id, id.toText(), #elevator, "createElevator",
      caller, role, null, ?elevator.serialNumber, null, null, now
    );
    #ok(elevator);
  };

  /// List elevators for a building.
  public shared query ({ caller }) func listElevators(buildingId : Common.BuildingId) : async [Assets.Elevator] {
    switch (roles.get(caller)) {
      case null return [];
      case (?_) {};
    };
    AssetsLib.listElevators(elevatorStore, buildingId);
  };
}
