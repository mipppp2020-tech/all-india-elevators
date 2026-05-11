import Map       "mo:core/Map";
import Principal "mo:core/Principal";
import Workforce "../types/workforce";
import Common    "../types/common";

module {
  public type TechStore = Map.Map<Common.TechId, Workforce.Technician>;
  public type AMCStore  = Map.Map<Common.ContractId, Workforce.AMCContract>;

  /// Register a new technician.
  public func registerTechnician(id : Common.TechId, principal : Common.ClientId, input : Workforce.RegisterTechnicianInput) : Workforce.Technician {
    {
      id;
      orgId              = input.orgId;
      principal;
      name               = input.name;
      mobile             = input.mobile;
      city               = input.city;
      availability       = #available;
      skills             = input.skills;
      rating             = 400;
      certificationLevel = input.certificationLevel;
      earnings           = { pending = 0; available = 0; total = 0 };
    };
  };

  /// List technicians scoped to an org and optional city.
  public func listTechnicians(techs : TechStore, orgId : ?Common.OrgId, city : ?Text) : [Workforce.Technician] {
    let pairs = techs.toArray();
    let filtered = pairs.filter(func((_, t) : (Common.TechId, Workforce.Technician)) : Bool {
      let orgMatch = switch (orgId) {
        case (?oid) t.orgId == oid;
        case null   true;
      };
      let cityMatch = switch (city) {
        case (?c) t.city == c;
        case null true;
      };
      orgMatch and cityMatch;
    });
    filtered.map(func((_, t) : (Common.TechId, Workforce.Technician)) : Workforce.Technician = t);
  };

  /// Credit earnings to a technician after job completion.
  public func creditEarnings(tech : Workforce.Technician, amountPaise : Nat) : Workforce.Technician {
    let e = tech.earnings;
    { tech with earnings = {
        pending   = e.pending + amountPaise;
        available = e.available;
        total     = e.total + amountPaise;
      }
    };
  };

  /// Create a new AMC contract.
  public func createAMCContract(id : Common.ContractId, caller : Common.ClientId, input : Workforce.CreateAMCInput) : Workforce.AMCContract {
    {
      id;
      clientId         = caller;
      orgId            = input.orgId;
      buildingIds      = input.buildingIds;
      coveredElevators = input.coveredElevators;
      startDate        = input.startDate;
      endDate          = input.endDate;
      valueInPaise     = input.valueInPaise;
      status           = #active;
    };
  };

  /// List AMC contracts for a client/org.
  public func listAMCContracts(contracts : AMCStore, clientId : ?Common.ClientId, orgId : ?Common.OrgId) : [Workforce.AMCContract] {
    let pairs = contracts.toArray();
    let filtered = pairs.filter(func((_, c) : (Common.ContractId, Workforce.AMCContract)) : Bool {
      let clientMatch = switch (clientId) {
        case (?cid) Principal.equal(c.clientId, cid);
        case null   true;
      };
      let orgMatch = switch (orgId) {
        case (?oid) c.orgId == oid;
        case null   true;
      };
      clientMatch and orgMatch;
    });
    filtered.map(func((_, c) : (Common.ContractId, Workforce.AMCContract)) : Workforce.AMCContract = c);
  };
}
