// ─── Nominee ───────────────────────────────────────────────────────────────────
export type NomineeType = "Standard Nominee" | "Primary Nominee" | "Contingent Nominee";
export type NomineeStatus = "Verified" | "Pending" | "Rejected";

export interface Nominee {
  id: string;
  nomineeName: string;
  relationship: string;
  dob: string;
  phone: string;
  email: string;
  address: string;
  nomineeType: NomineeType;
  shareAllocation: number;
  createdAt: string;
}

// ─── Partner ────────────────────────────────────────────────────────────────────
export type PartnerCategory = "Banking" | "Identity" | "Legal" | "Insurance";
export type PartnerStatus = "Operational" | "Degraded" | "Offline";
export type IntegrationEnv = "Sandbox" | "Production";

export interface Partner {
  id: string;
  name: string;
  category: PartnerCategory;
  description: string;
  status: PartnerStatus;
  lastSync: string;
  logo?: string;
  integrationType: string;
}

export interface ActivityLog {
  id: string;
  eventType: string;
  partner: string;
  adminUser: string;
  adminAvatar?: string;
  timestamp: string;
  status: "SUCCESS" | "FAILED" | "PENDING";
}

// ─── Dashboard Stats ─────────────────────────────────────────────────────────
export interface DashboardStat {
  label: string;
  value: string | number;
  change?: string;
  icon: string;
}

// ─── Auth ────────────────────────────────────────────────────────────────────
export interface User {
  name: string;
  email: string;
  role: string;
  tier: "Enterprise" | "Standard";
  avatarUrl?: string;
}

// ─── AddNomineeForm ──────────────────────────────────────────────────────────
export interface AddNomineeFormData {
  nomineeName: string;
  relationship: string;
  dob: string;
  phone: string;
  email: string;
  address: string;
  nomineeType: NomineeType;
  shareAllocation: number;
}
// ─── AddPartnerForm ──────────────────────────────────────────────────────────
export interface AddPartnerFormData {
  category: PartnerCategory;
  partnerName: string;
  environment: IntegrationEnv;
  apiKey: string;
  dataPermissions: boolean;
}
