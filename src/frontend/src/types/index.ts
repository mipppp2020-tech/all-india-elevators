// ─── Job Lifecycle Enums ────────────────────────────────────────────────────

export enum JobState {
  // Canonical 11-state lifecycle per spec
  REQUESTED = "REQUESTED",
  ASSIGNED = "ASSIGNED",
  ACKNOWLEDGED = "ACKNOWLEDGED",
  EN_ROUTE = "EN_ROUTE",
  ON_SITE = "ON_SITE",
  PPE_CHECK = "PPE_CHECK",
  IN_PROGRESS = "IN_PROGRESS",
  PENDING_SIGN = "PENDING_SIGN",
  COMPLETED = "COMPLETED",
  INVOICED = "INVOICED",
  CLOSED = "CLOSED",
  // Extended states for legacy compat and full coverage
  CREATED = "CREATED",
  ACCEPTED = "ACCEPTED",
  SAFETY_CHECK = "SAFETY_CHECK",
  INSPECTED = "INSPECTED",
  PAYMENT_PENDING = "PAYMENT_PENDING",
  PAID = "PAID",
  CANCELLED = "CANCELLED",
  DISPUTED = "DISPUTED",
}

export enum JobType {
  STANDARD = "STANDARD",
  EMERGENCY = "EMERGENCY",
  AMC = "AMC",
}

export enum ElevatorType {
  PASSENGER = "PASSENGER",
  SERVICE = "SERVICE",
  FREIGHT = "FREIGHT",
  HYDRAULIC = "HYDRAULIC",
  MRL = "MRL",
}

export enum ComplianceStatus {
  COMPLIANT = "COMPLIANT",
  NON_COMPLIANT = "NON_COMPLIANT",
  PENDING = "PENDING",
  OVERDUE = "OVERDUE",
}

export enum TechnicianAvailability {
  AVAILABLE = "AVAILABLE",
  ON_JOB = "ON_JOB",
  OFFLINE = "OFFLINE",
  BREAK = "BREAK",
}

export enum Priority {
  HIGH = "HIGH",
  MEDIUM = "MEDIUM",
  LOW = "LOW",
  CRITICAL = "CRITICAL",
}

export enum ComplianceCategory {
  TRACTION = "TRACTION",
  ROPES = "ROPES",
  CABIN = "CABIN",
  DOORS = "DOORS",
  CONTROLS = "CONTROLS",
  SAFETY = "SAFETY",
  ELECTRICAL = "ELECTRICAL",
  MECHANICAL = "MECHANICAL",
  DOCUMENTATION = "DOCUMENTATION",
}

export type GSTType = "CGST_SGST" | "IGST";

// ─── OEM Types ───────────────────────────────────────────────────────────────

export interface OEMPartner {
  id: string;
  name: string;
  gstin: string;
  apiKey: string;
  status: "active" | "inactive" | "pending";
  webhookUrl: string;
  lastSync: string;
  totalWarrantyJobs: number;
  totalPartsSync: number;
  /** Flat routing fee per warranty job (₹500) */
  routingFee: number;
  contractExpiry: string;
  city: string;
  state: string;
  contactName: string;
  contactEmail: string;
}

export interface WarrantyJob {
  id: string;
  oemId: string;
  oemName: string;
  elevatorSerial: string;
  buildingId: string;
  buildingName: string;
  issueDescription: string;
  priority: Priority;
  estimatedParts: string[];
  status: "PUSHED" | "MATCHED" | "ASSIGNED" | "COMPLETED";
  pushedAt: string;
  completedAt: string | null;
  assignedTechnicianId?: string;
  assignedTechnicianName?: string;
}

export interface SparePart {
  id: string;
  oemId: string;
  partNumber: string;
  partName: string;
  description: string;
  category:
    | "Motor"
    | "Door"
    | "Safety"
    | "Control"
    | "Rope"
    | "Cabin"
    | "Electrical";
  unitPrice: number;
  quantity: number;
  lastSync: string;
  compatibility: string[];
}

export interface OEMCompletionReport {
  jobId: string;
  oemId: string;
  technicianId: string;
  completionDate: string;
  partsUsed: Array<{
    partId: string;
    partName: string;
    quantity: number;
    unitPrice: number;
  }>;
  laborHours: number;
  signedDocumentUrl: string;
  warrantyVoidRisk: boolean;
  notes?: string;
}

// ─── PPE & Safety ────────────────────────────────────────────────────────────

export interface PPEItem {
  id: string;
  name: string;
  required: boolean;
  detected: boolean;
  /** ML confidence score 0.0–1.0 from YOLOv8 */
  confidence: number;
  imageUrl?: string;
}

// ─── IS 17900:2025 Checklist ─────────────────────────────────────────────────

export interface IS17900ChecklistItem {
  id: string;
  /** e.g. "Cl. 5.2" */
  clause: string;
  section: string;
  requirement: string;
  status: "PASS" | "FAIL" | "NA" | "PENDING";
  inspector?: string;
  inspectedAt?: string;
  remarks?: string;
}

// ─── System Guarantees ───────────────────────────────────────────────────────

export interface SystemGuarantee {
  id: string;
  name: string;
  description: string;
  status: "active" | "warning" | "degraded";
}

// ─── Predictive Alerts (BigQuery ML) ─────────────────────────────────────────

export type PredictiveAlertType =
  | "BEARING_FAILURE"
  | "OIL_LEAK"
  | "BRAKE_WEAR"
  | "DOOR_SENSOR"
  | "MOTOR_OVERLOAD";

export interface PredictiveAlert {
  id: string;
  elevatorId: string;
  elevatorTag: string;
  buildingId: string;
  buildingName: string;
  alertType: PredictiveAlertType;
  severity: "HIGH" | "MEDIUM" | "LOW";
  predictedFailureDate: string;
  confidence: number;
  recommendedAction: string;
  mlModel: string;
  createdAt: string;
}

// ─── Payout Records ──────────────────────────────────────────────────────────

export interface PayoutRecord {
  id: string;
  technicianId: string;
  technicianName: string;
  jobId: string;
  jobNumber: string;
  grossAmount: number;
  commissionDeducted: number;
  commissionRate: number;
  gstOnCommission: number;
  netPayout: number;
  razorpayPayoutId: string;
  status: "PENDING" | "PROCESSING" | "PAID" | "FAILED";
  paidAt: string | null;
}

// ─── Core Interfaces ─────────────────────────────────────────────────────────

export interface Building {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  clientId: string;
  totalElevators: number;
  complianceStatus: ComplianceStatus;
  lastInspection: string;
  gstin: string;
  contactName: string;
  contactPhone: string;
}

export interface Elevator {
  id: string;
  buildingId: string;
  tag: string;
  type: ElevatorType;
  floors: number;
  capacity: number; // kg
  lastServiceDate: string;
  nextServiceDue: string;
  complianceStatus: ComplianceStatus;
  makeModel: string;
  installYear: number;
  serialNumber: string;
}

export interface Technician {
  id: string;
  name: string;
  phone: string;
  city: string;
  skills: string[];
  certifications: string[];
  rating: number;
  totalJobs: number;
  earningsMonth: number;
  earningsTotal: number;
  certificationStatus: "ACTIVE" | "EXPIRING" | "EXPIRED";
  certExpiry: string;
  available: boolean;
  availability: TechnicianAvailability;
  latitude: number;
  longitude: number;
  joiningDate: string;
  panNumber: string;
}

export interface Client {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  gstin: string;
  buildings: string[];
  city: string;
  amcCount: number;
}

export interface JobFinancials {
  baseAmount: number;
  commissionRate: number;
  commissionAmount: number;
  gstType: GSTType;
  cgst?: number;
  sgst?: number;
  igst?: number;
  gstRate: number;
  gstAmount: number;
  technicianPayout: number;
  platformRevenue: number;
  totalInvoice: number;
  invoiceNumber?: string;
  razorpayOrderId?: string;
}

export interface AuditLog {
  id: string;
  jobId: string;
  jobNumber: string;
  timestamp: string;
  actor: string;
  actorRole: "ADMIN" | "CLIENT" | "TECHNICIAN" | "SYSTEM";
  action: string;
  fromState: JobState | null;
  toState: JobState | null;
  metadata?: Record<string, string>;
}

export interface Job {
  id: string;
  jobNumber: string;
  type: JobType;
  state: JobState;
  priority: Priority;
  buildingId: string;
  buildingName: string;
  elevatorId: string;
  elevatorTag: string;
  technicianId: string | null;
  technicianName: string | null;
  clientId: string;
  clientName: string;
  description: string;
  financials: JobFinancials;
  createdAt: string;
  updatedAt: string;
  scheduledAt: string | null;
  completedAt: string | null;
  city: string;
  auditLog?: AuditLog[];
  safetyCheckPassed?: boolean;
  ppeVerified?: boolean;
  customerSignature?: boolean;
  notes?: string;
}

export interface ComplianceItem {
  id: string;
  standard: string;
  clause: string;
  description: string;
  category:
    | ComplianceCategory
    | "SAFETY"
    | "ELECTRICAL"
    | "MECHANICAL"
    | "DOCUMENTATION"
    | "TRACTION"
    | "ROPES"
    | "CABIN"
    | "DOORS"
    | "CONTROLS";
  mandatory: boolean;
  lastChecked: string | null;
  status: "PASS" | "FAIL" | "PENDING";
  elevatorId: string;
  elevatorTag: string;
  buildingName: string;
  failureReason?: string;
  nextDue?: string;
}

export interface KPIData {
  // Jobs
  totalJobs: number;
  activeJobs: number;
  completedToday: number;
  emergencyJobsToday: number;
  newJobsThisWeek: number;
  // Revenue
  revenueToday: number;
  revenueMonth: number;
  gstCollected: number;
  // Payments
  pendingPayments: number;
  pendingPaymentAmount: number;
  payoutPending: number;
  // Operations
  techUtilization: number;
  avgResponseTimeMinutes: number;
  complianceRate: number;
  safetyPassRate: number;
  avgRating: number;
  amcRenewalsDue: number;
}

export interface AMCContract {
  id: string;
  clientId: string;
  clientName: string;
  buildingId: string;
  buildingName: string;
  elevatorIds: string[];
  startDate: string;
  endDate: string;
  annualValue: number;
  visitFrequency: "MONTHLY" | "QUARTERLY" | "HALF_YEARLY" | "ANNUAL";
  status: "ACTIVE" | "EXPIRING" | "EXPIRED" | "RENEWED";
  nextVisit: string;
}

// ─── Job Lifecycle State Machine ─────────────────────────────────────────────

/** Canonical 11-state order per spec */
export const JOB_STATE_ORDER: JobState[] = [
  JobState.REQUESTED,
  JobState.ASSIGNED,
  JobState.ACKNOWLEDGED,
  JobState.EN_ROUTE,
  JobState.ON_SITE,
  JobState.PPE_CHECK,
  JobState.IN_PROGRESS,
  JobState.PENDING_SIGN,
  JobState.COMPLETED,
  JobState.INVOICED,
  JobState.CLOSED,
];

export const JOB_TERMINAL_STATES: JobState[] = [
  JobState.CLOSED,
  JobState.CANCELLED,
  JobState.DISPUTED,
];

export const JOB_ACTIVE_STATES: JobState[] = [
  JobState.CREATED,
  JobState.REQUESTED,
  JobState.ASSIGNED,
  JobState.ACKNOWLEDGED,
  JobState.ACCEPTED,
  JobState.EN_ROUTE,
  JobState.ON_SITE,
  JobState.PPE_CHECK,
  JobState.SAFETY_CHECK,
  JobState.IN_PROGRESS,
  JobState.PENDING_SIGN,
];
