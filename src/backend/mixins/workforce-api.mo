import Map       "mo:core/Map";
import List      "mo:core/List";
import Time      "mo:core/Time";
import Principal "mo:core/Principal";
import Workforce "../types/workforce";
import Common "../types/common";
import ComplianceTypes "../types/compliance";
import WorkforceLib "../lib/workforce";
import ComplianceLib "../lib/compliance";

// Workforce domain public API mixin.
// Injected state: techStore, amcStore, auditLog, nextTechId, nextContractId, roles.
mixin (
  techStore      : Map.Map<Common.TechId, Workforce.Technician>,
  amcStore       : Map.Map<Common.ContractId, Workforce.AMCContract>,
  auditLog       : List.List<ComplianceTypes.AuditLog>,
  nextTechId     : Common.Counter,
  nextContractId : Common.Counter,
  roles          : Map.Map<Common.ClientId, Common.Role>
) {

  /// Register a new technician. Admin only.
  public shared ({ caller }) func registerTechnician(input : Workforce.RegisterTechnicianInput) : async Common.ApiResult<Workforce.Technician> {
    let role = switch (roles.get(caller)) {
      case (?r) r;
      case null return #err("Unauthorized");
    };
    if (role != #admin) return #err("Forbidden: admin only");
    let id = nextTechId.value;
    nextTechId.value += 1;
    let now = Time.now();
    let tech = WorkforceLib.registerTechnician(id, caller, input);
    techStore.add(id, tech);
    ignore ComplianceLib.appendAudit(
      auditLog, id, id.toText(), #technician, "registerTechnician",
      caller, #admin, null, ?tech.name, null, null, now
    );
    #ok(tech);
  };

  /// Get a single technician by ID.
  public shared query ({ caller }) func getTechnician(id : Common.TechId) : async Common.ApiResult<Workforce.Technician> {
    switch (roles.get(caller)) {
      case null return #err("Unauthorized");
      case (?_) {};
    };
    switch (techStore.get(id)) {
      case null #err("Technician not found");
      case (?t) #ok(t);
    };
  };

  /// List technicians. Admin sees all; technician sees own.
  public shared query ({ caller }) func listTechnicians(orgId : ?Common.OrgId, city : ?Text) : async [Workforce.Technician] {
    let role = switch (roles.get(caller)) {
      case (?r) r;
      case null return [];
    };
    switch (role) {
      case (#admin)  WorkforceLib.listTechnicians(techStore, orgId, city);
      case (#client) WorkforceLib.listTechnicians(techStore, orgId, city);
      case (#technician) {
        // Technician sees their own record only
        let pairs = techStore.toArray();
        switch (pairs.find(func((_, t) : (Common.TechId, Workforce.Technician)) : Bool {
          Principal.equal(t.principal, caller)
        })) {
          case (?(_, t)) [t];
          case null      [];
        };
      };
    };
  };

  /// Create an AMC contract. Admin or authorised client.
  public shared ({ caller }) func createAMCContract(input : Workforce.CreateAMCInput) : async Common.ApiResult<Workforce.AMCContract> {
    let role = switch (roles.get(caller)) {
      case (?r) r;
      case null return #err("Unauthorized");
    };
    switch (role) {
      case (#technician) return #err("Forbidden: technicians cannot create AMC contracts");
      case _ {};
    };
    let id = nextContractId.value;
    nextContractId.value += 1;
    let now = Time.now();
    let contract = WorkforceLib.createAMCContract(id, caller, input);
    amcStore.add(id, contract);
    ignore ComplianceLib.appendAudit(
      auditLog, id, id.toText(), #amcContract, "createAMCContract",
      caller, role, null, ?"active", null, null, now
    );
    #ok(contract);
  };

  /// List AMC contracts scoped to caller.
  public shared query ({ caller }) func listAMCContracts(orgId : ?Common.OrgId) : async [Workforce.AMCContract] {
    let role = switch (roles.get(caller)) {
      case (?r) r;
      case null return [];
    };
    switch (role) {
      case (#admin)      WorkforceLib.listAMCContracts(amcStore, null, orgId);
      case (#client)     WorkforceLib.listAMCContracts(amcStore, ?caller, orgId);
      case (#technician) [];
    };
  };
}
