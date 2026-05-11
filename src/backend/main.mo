import Map   "mo:core/Map";
import List  "mo:core/List";
import Time  "mo:core/Time";

import JobTypes        "types/jobs";
import AssetTypes      "types/assets";
import WorkforceTypes  "types/workforce";
import ComplianceTypes "types/compliance";
import Common          "types/common";

import JobsApi       "mixins/jobs-api";
import AssetsApi     "mixins/assets-api";
import WorkforceApi  "mixins/workforce-api";
import ComplianceApi "mixins/compliance-api";
import PaymentsApi   "mixins/payments-api";

/// AIEC platform canister — composition root.
/// All public API is delegated to domain mixins.
/// No business logic lives here.
actor {

  // ─── Shared mutable counters (Counter = { var value : Nat }) ─────────────
  let cJobId      : Common.Counter = { var value = 0 };
  let cBuildingId : Common.Counter = { var value = 0 };
  let cElevatorId : Common.Counter = { var value = 0 };
  let cTechId     : Common.Counter = { var value = 0 };
  let cContractId : Common.Counter = { var value = 0 };
  let cAuditId    : Common.Counter = { var value = 0 };
  let cCheckId    : Common.Counter = { var value = 0 };
  let cPaymentId  : Common.Counter = { var value = 0 };
  var seeded      : Bool = false;

  // ─── RBAC role store ──────────────────────────────────────────────────────
  let roles = Map.empty<Common.ClientId, Common.Role>();

  // ─── Domain stores ────────────────────────────────────────────────────────
  let jobStore      = Map.empty<Common.JobId,      JobTypes.Job>();
  let buildingStore = Map.empty<Common.BuildingId, AssetTypes.Building>();
  let elevatorStore = Map.empty<Common.ElevatorId, AssetTypes.Elevator>();
  let techStore     = Map.empty<Common.TechId,     WorkforceTypes.Technician>();
  let amcStore      = Map.empty<Common.ContractId, WorkforceTypes.AMCContract>();

  // ─── Shared audit/compliance/payment lists (append-only) ─────────────────
  let auditLog       = List.empty<ComplianceTypes.AuditLog>();
  let checklists     = List.empty<ComplianceTypes.ComplianceChecklist>();
  let paymentRecords = List.empty<ComplianceTypes.PaymentRecord>();

  // ─── Jobs list (for compliance KPI computation) ───────────────────────────
  let jobList = List.empty<JobTypes.Job>();

  // ─── Mixin composition ───────────────────────────────────────────────────
  include JobsApi(jobStore, auditLog, cJobId, cAuditId, roles);
  include AssetsApi(buildingStore, elevatorStore, auditLog, cBuildingId, cElevatorId, roles);
  include WorkforceApi(techStore, amcStore, auditLog, cTechId, cContractId, roles);
  include ComplianceApi(auditLog, checklists, paymentRecords, jobList, techStore, cAuditId, cCheckId, cPaymentId, roles);
  include PaymentsApi(paymentRecords, cPaymentId, roles);

  // ─── Role management ─────────────────────────────────────────────────────

  /// Assign a role to a principal.
  /// Self-service for first admin; admin-only thereafter.
  public shared ({ caller }) func assignRole(target : Principal, role : Common.Role) : async Common.ApiResult<()> {
    let callerRole = roles.get(caller);
    switch (callerRole) {
      case null {
        let hasAdmin = roles.toArray().any(func((_, r) : (Principal, Common.Role)) : Bool { r == #admin });
        if (hasAdmin) return #err("Unauthorized: no role assigned");
        roles.add(target, role);
        #ok(());
      };
      case (?#admin) {
        roles.add(target, role);
        #ok(());
      };
      case _ #err("Forbidden: admin only");
    };
  };

  /// Get the role of a principal.
  public shared query func getRole(target : Principal) : async ?Common.Role {
    roles.get(target);
  };

  // ─── Demo data seed ───────────────────────────────────────────────────────

  public shared ({ caller }) func seedDemoData() : async Text {
    if (seeded) return "Already seeded";
    seeded := true;

    let now = Time.now();
    roles.add(caller, #admin);

    // ── Buildings ─────────────────────────────────────────────────────────
    buildingStore.add(0, {
      id = 0; orgId = 1; clientId = caller;
      name = "DLF Emporio Tower"; address = "Nelson Mandela Road, Vasant Kunj";
      city = "Mumbai"; state = "Maharashtra"; pinCode = "400001";
      buildingType = #commercial; totalFloors = 28; elevatorCount = 4;
    });
    buildingStore.add(1, {
      id = 1; orgId = 1; clientId = caller;
      name = "Prestige Shantiniketan"; address = "Whitefield Main Road";
      city = "Bengaluru"; state = "Karnataka"; pinCode = "560048";
      buildingType = #residential; totalFloors = 40; elevatorCount = 6;
    });
    buildingStore.add(2, {
      id = 2; orgId = 1; clientId = caller;
      name = "Godrej Platinum"; address = "Boat Club Road";
      city = "Pune"; state = "Maharashtra"; pinCode = "411001";
      buildingType = #residential; totalFloors = 32; elevatorCount = 4;
    });
    cBuildingId.value := 3;

    // ── Elevators ─────────────────────────────────────────────────────────
    elevatorStore.add(0, {
      id = 0; buildingId = 0; serialNumber = "DLF-EMP-001";
      elevatorType = #passenger; manufacturer = "KONE"; model = "MonoSpace 500";
      capacityKg = 1000; installDate = now - 94_608_000_000_000_000;
      lastServiceDate = ?(now - 2_592_000_000_000_000); complianceStatus = #compliant;
    });
    elevatorStore.add(1, {
      id = 1; buildingId = 1; serialNumber = "PRS-SHA-001";
      elevatorType = #passenger; manufacturer = "Otis"; model = "Gen2 Comfort";
      capacityKg = 800; installDate = now - 63_072_000_000_000_000;
      lastServiceDate = ?(now - 5_184_000_000_000_000); complianceStatus = #pendingInspection;
    });
    elevatorStore.add(2, {
      id = 2; buildingId = 2; serialNumber = "GOD-PLT-001";
      elevatorType = #passenger; manufacturer = "Schindler"; model = "3300";
      capacityKg = 630; installDate = now - 31_536_000_000_000_000;
      lastServiceDate = ?(now - 864_000_000_000_000); complianceStatus = #compliant;
    });
    cElevatorId.value := 3;

    // ── Technicians (Hindi names, Indian cities) ───────────────────────────
    techStore.add(0, {
      id = 0; orgId = 1; principal = caller;
      name = "Rajesh Kumar Sharma"; mobile = "9876543210"; city = "Mumbai";
      availability = #available; skills = ["passenger", "hydraulic", "modernization"];
      rating = 430; certificationLevel = #is17900Advanced;
      earnings = { pending = 0; available = 25000_00; total = 150000_00 };
    });
    techStore.add(1, {
      id = 1; orgId = 1; principal = caller;
      name = "Amit Singh Verma"; mobile = "9867452301"; city = "Bengaluru";
      availability = #onJob; skills = ["passenger", "freight", "escalator"];
      rating = 450; certificationLevel = #is17900Expert;
      earnings = { pending = 8500_00; available = 50000_00; total = 300000_00 };
    });
    techStore.add(2, {
      id = 2; orgId = 1; principal = caller;
      name = "Suresh Prasad Yadav"; mobile = "9854123670"; city = "Pune";
      availability = #available; skills = ["passenger", "maintenance"];
      rating = 390; certificationLevel = #is17900Basic;
      earnings = { pending = 0; available = 10000_00; total = 80000_00 };
    });
    techStore.add(3, {
      id = 3; orgId = 1; principal = caller;
      name = "Vikram Nair Pillai"; mobile = "9843216789"; city = "Mumbai";
      availability = #available; skills = ["passenger", "freight", "installation"];
      rating = 460; certificationLevel = #is17900Advanced;
      earnings = { pending = 0; available = 35000_00; total = 200000_00 };
    });
    techStore.add(4, {
      id = 4; orgId = 1; principal = caller;
      name = "Deepak Chandra Tiwari"; mobile = "9832109876"; city = "Bengaluru";
      availability = #offDuty; skills = ["passenger", "modernization", "inspection"];
      rating = 480; certificationLevel = #is17900Expert;
      earnings = { pending = 0; available = 60000_00; total = 400000_00 };
    });
    cTechId.value := 5;

    // ── Demo jobs ─────────────────────────────────────────────────────────
    let job0 : JobTypes.Job = {
      id = 0; orgId = 1; clientId = caller;
      buildingId = 0; elevatorId = 0; technicianId = ?1;
      state = #inProgress; jobType = #breakdown; priority = #high;
      description = "Emergency breakdown — lift stuck between floors 12 and 13";
      requestedAt = now - 7_200_000_000_000;
      assignedAt = ?(now - 6_000_000_000_000);
      completedAt = null;
      financials = ?{
        jobAmount = 8500_00; commissionRate = 1500;
        commissionAmount = 1275_00; gstRate = 1800;
        cgst = 114_75; sgst = 114_75; igst = 0;
        totalGST = 229_50; platformRevenue = 1504_50;
        technicianPayout = 7225_00; isInterState = false;
      };
    };
    let job1 : JobTypes.Job = {
      id = 1; orgId = 1; clientId = caller;
      buildingId = 1; elevatorId = 1; technicianId = null;
      state = #requested; jobType = #maintenance; priority = #medium;
      description = "Quarterly preventive maintenance — lubrication and cable check";
      requestedAt = now - 1_800_000_000_000;
      assignedAt = null; completedAt = null;
      financials = ?{
        jobAmount = 3500_00; commissionRate = 1500;
        commissionAmount = 525_00; gstRate = 1800;
        cgst = 47_25; sgst = 47_25; igst = 0;
        totalGST = 94_50; platformRevenue = 619_50;
        technicianPayout = 2975_00; isInterState = false;
      };
    };
    jobStore.add(0, job0);
    jobStore.add(1, job1);
    jobList.add(job0);
    jobList.add(job1);
    cJobId.value := 2;

    "Demo data seeded: 3 buildings, 3 elevators, 5 technicians, 2 jobs";
  };
}
