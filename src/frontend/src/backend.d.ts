import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface CreateJobInput {
    jobAmount: bigint;
    orgId: OrgId;
    jobType: JobType;
    isInterState: boolean;
    description: string;
    elevatorId: ElevatorId;
    priority: JobPriority;
    buildingId: BuildingId;
}
export interface AMCContract {
    id: ContractId;
    status: AMCStatus;
    clientId: ClientId;
    endDate: Timestamp;
    orgId: OrgId;
    valueInPaise: bigint;
    buildingIds: Array<BuildingId>;
    coveredElevators: Array<ElevatorId>;
    startDate: Timestamp;
}
export type Timestamp = bigint;
export type OrgId = bigint;
export interface PaymentRecord {
    id: PaymentId;
    status: PaymentStatus;
    createdAt: Timestamp;
    jobId: JobId;
    updatedAt: Timestamp;
    stripePaymentId: string;
    amountInPaise: bigint;
}
export type ElevatorId = bigint;
export type ContractId = bigint;
export interface PayoutSummary {
    records: Array<PaymentRecord>;
    pendingPaise: bigint;
    technicianId: TechId;
    totalPaise: bigint;
    availablePaise: bigint;
}
export interface AuditLog {
    id: AuditId;
    action: string;
    actorRole: Role;
    metadata?: string;
    oldState?: string;
    actorId: ClientId;
    entityId: string;
    timestamp: Timestamp;
    newState?: string;
    entityType: EntityType;
    reason?: string;
}
export type ApiResult_7 = {
    __kind__: "ok";
    ok: Elevator;
} | {
    __kind__: "err";
    err: string;
};
export type ApiResult_1 = {
    __kind__: "ok";
    ok: Job;
} | {
    __kind__: "err";
    err: string;
};
export interface Technician {
    id: TechId;
    principal: ClientId;
    orgId: OrgId;
    city: string;
    name: string;
    certificationLevel: CertificationLevel;
    availability: TechnicianAvailability;
    earnings: TechnicianEarnings;
    rating: bigint;
    mobile: string;
    skills: Array<string>;
}
export type ApiResult_6 = {
    __kind__: "ok";
    ok: string;
} | {
    __kind__: "err";
    err: string;
};
export interface Job {
    id: JobId;
    completedAt?: Timestamp;
    clientId: ClientId;
    assignedAt?: Timestamp;
    orgId: OrgId;
    jobType: JobType;
    description: string;
    elevatorId: ElevatorId;
    state: JobState;
    technicianId?: TechId;
    financials?: JobFinancials;
    priority: JobPriority;
    buildingId: BuildingId;
    requestedAt: Timestamp;
}
export type ApiResult_5 = {
    __kind__: "ok";
    ok: Building;
} | {
    __kind__: "err";
    err: string;
};
export type ApiResult_8 = {
    __kind__: "ok";
    ok: AMCContract;
} | {
    __kind__: "err";
    err: string;
};
export interface JobFinancials {
    jobAmount: bigint;
    cgst: bigint;
    igst: bigint;
    sgst: bigint;
    isInterState: boolean;
    technicianPayout: bigint;
    platformRevenue: bigint;
    totalGST: bigint;
    commissionAmount: bigint;
    commissionRate: bigint;
    gstRate: bigint;
}
export interface SubmitChecklistInput {
    jobId: JobId;
    elevatorId: ElevatorId;
    items: Array<ChecklistItem>;
}
export type ClientId = Principal;
export type ApiResult_4 = {
    __kind__: "ok";
    ok: PayoutSummary;
} | {
    __kind__: "err";
    err: string;
};
export interface KPIData {
    activeSLABreaches: bigint;
    totalJobsToday: bigint;
    pendingPayouts: bigint;
    revenueToday: bigint;
    completedJobsToday: bigint;
    complianceScore: bigint;
    avgResponseTimeHours: bigint;
    technicianUtilization: bigint;
}
export interface Building {
    id: BuildingId;
    totalFloors: bigint;
    elevatorCount: bigint;
    clientId: ClientId;
    orgId: OrgId;
    city: string;
    name: string;
    state: string;
    address: string;
    pinCode: string;
    buildingType: BuildingType;
}
export type ApiResult_9 = {
    __kind__: "ok";
    ok: PaymentRecord;
} | {
    __kind__: "err";
    err: string;
};
export type ApiResult_3 = {
    __kind__: "ok";
    ok: Technician;
} | {
    __kind__: "err";
    err: string;
};
export interface CreateAMCInput {
    endDate: Timestamp;
    orgId: OrgId;
    valueInPaise: bigint;
    buildingIds: Array<BuildingId>;
    coveredElevators: Array<ElevatorId>;
    startDate: Timestamp;
}
export type ApiResult_2 = {
    __kind__: "ok";
    ok: ComplianceChecklist;
} | {
    __kind__: "err";
    err: string;
};
export interface RegisterTechnicianInput {
    orgId: OrgId;
    city: string;
    name: string;
    certificationLevel: CertificationLevel;
    mobile: string;
    skills: Array<string>;
}
export type TechId = bigint;
export type JobId = bigint;
export interface CreateElevatorInput {
    model: string;
    manufacturer: string;
    elevatorType: ElevatorType;
    capacityKg: bigint;
    installDate: Timestamp;
    serialNumber: string;
    buildingId: BuildingId;
}
export type BuildingId = bigint;
export type ApiResult = {
    __kind__: "ok";
    ok: null;
} | {
    __kind__: "err";
    err: string;
};
export interface TechnicianEarnings {
    total: bigint;
    pending: bigint;
    available: bigint;
}
export type AuditId = bigint;
export interface Elevator {
    id: ElevatorId;
    model: string;
    manufacturer: string;
    elevatorType: ElevatorType;
    capacityKg: bigint;
    installDate: Timestamp;
    serialNumber: string;
    lastServiceDate?: Timestamp;
    buildingId: BuildingId;
    complianceStatus: ComplianceStatus;
}
export interface ComplianceChecklist {
    id: bigint;
    jobId: JobId;
    submittedAt: Timestamp;
    submittedBy: ClientId;
    elevatorId: ElevatorId;
    items: Array<ChecklistItem>;
    passed: boolean;
}
export type PaymentId = bigint;
export interface ChecklistItem {
    code: string;
    description: string;
    notes?: string;
    passed: boolean;
}
export interface CreateBuildingInput {
    totalFloors: bigint;
    orgId: OrgId;
    city: string;
    name: string;
    state: string;
    address: string;
    pinCode: string;
    buildingType: BuildingType;
}
export enum AMCStatus {
    active = "active",
    cancelled = "cancelled",
    expired = "expired",
    pending = "pending"
}
export enum BuildingType {
    hospital = "hospital",
    mixed = "mixed",
    commercial = "commercial",
    hotel = "hotel",
    residential = "residential",
    industrial = "industrial"
}
export enum CertificationLevel {
    none = "none",
    is17900Advanced = "is17900Advanced",
    is17900Expert = "is17900Expert",
    is17900Basic = "is17900Basic"
}
export enum ComplianceStatus {
    expired = "expired",
    compliant = "compliant",
    pendingInspection = "pendingInspection",
    nonCompliant = "nonCompliant"
}
export enum ElevatorType {
    service = "service",
    passenger = "passenger",
    escalator = "escalator",
    dumbwaiter = "dumbwaiter",
    freight = "freight"
}
export enum EntityType {
    job = "job",
    paymentRecord = "paymentRecord",
    technician = "technician",
    complianceChecklist = "complianceChecklist",
    building = "building",
    amcContract = "amcContract",
    elevator = "elevator"
}
export enum JobPriority {
    low = "low",
    emergency = "emergency",
    high = "high",
    medium = "medium"
}
export enum JobState {
    closed = "closed",
    assigned = "assigned",
    requested = "requested",
    completed = "completed",
    ppeCheck = "ppeCheck",
    acknowledged = "acknowledged",
    invoiced = "invoiced",
    pendingSig = "pendingSig",
    inProgress = "inProgress",
    enRoute = "enRoute",
    onSite = "onSite"
}
export enum JobType {
    breakdown = "breakdown",
    maintenance = "maintenance",
    annualMaintenanceContract = "annualMaintenanceContract",
    installation = "installation",
    modernization = "modernization"
}
export enum PaymentStatus {
    pending = "pending",
    paid = "paid",
    refunded = "refunded",
    captured = "captured",
    failed = "failed"
}
export enum Role {
    client = "client",
    technician = "technician",
    admin = "admin"
}
export enum TechnicianAvailability {
    onLeave = "onLeave",
    onJob = "onJob",
    available = "available",
    offDuty = "offDuty"
}
export interface backendInterface {
    adminOverride(jobId: JobId, targetState: JobState, reason: string): Promise<ApiResult_1>;
    /**
     * / Assign a role to a principal.
     * / Self-service for first admin; admin-only thereafter.
     */
    assignRole(target: Principal, role: Role): Promise<ApiResult>;
    assignTechnician(jobId: JobId, techId: TechId): Promise<ApiResult_1>;
    confirmPayment(stripePaymentId: string): Promise<ApiResult_9>;
    createAMCContract(input: CreateAMCInput): Promise<ApiResult_8>;
    createBuilding(input: CreateBuildingInput): Promise<ApiResult_5>;
    createElevator(input: CreateElevatorInput): Promise<ApiResult_7>;
    createJob(input: CreateJobInput): Promise<ApiResult_1>;
    createPaymentIntent(jobId: JobId, amountInPaise: bigint): Promise<ApiResult_6>;
    createPayout(techId: TechId, amountInPaise: bigint): Promise<ApiResult_6>;
    getAuditLog(entityId: string, limit: bigint, offset: bigint): Promise<Array<AuditLog>>;
    getBuilding(id: BuildingId): Promise<ApiResult_5>;
    getComplianceStatus(elevatorId: ElevatorId): Promise<ApiResult_2>;
    getJob(id: JobId): Promise<ApiResult_1>;
    getKPIs(): Promise<KPIData>;
    getPayoutSummary(techId: TechId): Promise<ApiResult_4>;
    /**
     * / Get the role of a principal.
     */
    getRole(target: Principal): Promise<Role | null>;
    getTechnician(id: TechId): Promise<ApiResult_3>;
    listAMCContracts(orgId: OrgId | null): Promise<Array<AMCContract>>;
    listBuildings(orgId: OrgId | null): Promise<Array<Building>>;
    listElevators(buildingId: BuildingId): Promise<Array<Elevator>>;
    listJobs(orgId: OrgId | null, techId: TechId | null): Promise<Array<Job>>;
    listPaymentRecords(jobId: JobId): Promise<Array<PaymentRecord>>;
    listTechnicians(orgId: OrgId | null, city: string | null): Promise<Array<Technician>>;
    registerTechnician(input: RegisterTechnicianInput): Promise<ApiResult_3>;
    seedDemoData(): Promise<string>;
    setStripeKey(key: string): Promise<void>;
    submitComplianceCheck(input: SubmitChecklistInput): Promise<ApiResult_2>;
    updateJobState(jobId: JobId, newState: JobState): Promise<ApiResult_1>;
    validateJobCompliance(jobId: JobId): Promise<ApiResult>;
}
