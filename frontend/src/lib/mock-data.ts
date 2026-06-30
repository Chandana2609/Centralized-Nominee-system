import type { Nominee, Partner, ActivityLog, DashboardStat, User } from "@/types";

export const mockUser: User = {
  name: "Admin User",
  email: "admin.lead@securenominee.enterprise",
  role: "System Lead",
  tier: "Enterprise",
  avatarUrl: "https://i.pravatar.cc/40?img=12",
};

export const mockNominees: Nominee[] = [
  {
    id: "n1",
    fullName: "Priya Sharma",
    dateOfBirth: "1985-06-15",
    email: "priya.sharma@example.com",
    phone: "+91 98765 43210",
    nomineeType: "Primary Nominee",
    shareAllocation: 60,
    status: "Verified",
    createdAt: "2024-01-10",
  },
  {
    id: "n2",
    fullName: "Rahul Mehta",
    dateOfBirth: "1990-03-22",
    email: "rahul.mehta@example.com",
    phone: "+91 87654 32109",
    nomineeType: "Contingent Nominee",
    shareAllocation: 40,
    status: "Pending",
    createdAt: "2024-02-18",
  },
  {
    id: "n3",
    fullName: "Ananya Patel",
    dateOfBirth: "1978-11-05",
    email: "ananya.patel@example.com",
    phone: "+91 76543 21098",
    nomineeType: "Standard Nominee",
    shareAllocation: 100,
    status: "Verified",
    createdAt: "2024-03-05",
  },
  {
    id: "n4",
    fullName: "Vikram Singh",
    dateOfBirth: "1995-08-30",
    email: "vikram.singh@example.com",
    phone: "+91 65432 10987",
    nomineeType: "Standard Nominee",
    shareAllocation: 50,
    status: "Rejected",
    createdAt: "2024-03-20",
  },
];

export const mockPartners: Partner[] = [
  {
    id: "p1",
    name: "Plaid",
    category: "Banking",
    description: "Financial data aggregation for nominee verification and asset mapping.",
    status: "Operational",
    lastSync: "2m ago",
    integrationType: "OAuth 2.0 / API",
  },
  {
    id: "p2",
    name: "DocuSign",
    category: "Legal",
    description: "Automated document signing workflows for nominee consent and legal binding.",
    status: "Operational",
    lastSync: "14h ago",
    integrationType: "REST API",
  },
  {
    id: "p3",
    name: "Auth0",
    category: "Identity",
    description: "Centralized identity provider and multi-factor authentication for administrators.",
    status: "Operational",
    lastSync: "Continuous",
    integrationType: "IAM / Identity",
  },
];

export const mockActivityLogs: ActivityLog[] = [
  {
    id: "l1",
    eventType: "Manual Sync Triggered",
    partner: "Plaid Connect",
    adminUser: "Sarah Chen",
    timestamp: "Oct 24, 2023 14:22:01",
    status: "SUCCESS",
  },
  {
    id: "l2",
    eventType: "Key Rotation",
    partner: "Auth0 Security",
    adminUser: "Alex Rivera",
    timestamp: "Oct 24, 2023 11:05:45",
    status: "SUCCESS",
  },
  {
    id: "l3",
    eventType: "Connection Timeout",
    partner: "DocuSign API",
    adminUser: "System (Auto)",
    timestamp: "Oct 23, 2023 23:59:12",
    status: "FAILED",
  },
];

export const mockDashboardStats: DashboardStat[] = [
  { label: "TOTAL NOMINEES", value: "14,284", change: "+12%", icon: "group" },
  { label: "VERIFIED IDENTITIES", value: "13,902", change: "98.2%", icon: "verified_user" },
  { label: "PARTNER INTEGRATIONS", value: "86", change: "Active", icon: "hub" },
];

export const mockWeeklyData = [
  { week: "WK 1", value: 55 },
  { week: "WK 2", value: 70 },
  { week: "WK 3", value: 85 },
  { week: "WK 4", value: 65 },
  { week: "WK 5", value: 75 },
];
