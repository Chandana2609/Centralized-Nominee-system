"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import StatCard from "@/components/dashboard/StatCard";
import BarChart from "@/components/dashboard/BarChart";

const API_URL = "http://13.206.185.109:8105";


export default function DashboardPage() {
  const [period, setPeriod] = useState("Last 30 Days");
 const [stats, setStats] = useState({
  totalNominees: 0,
  verifiedIdentities: 0,
  partnerIntegrations: 0,
});
const [nominees, setNominees] = useState<any[]>([]);
const fetchDashboardData = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}/nominees`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      console.error("Failed to fetch dashboard data");
      return;
    }

    const data = await response.json();

    const nomineeList = data.nominees ?? [];

    setNominees(nomineeList);

    setStats({
      totalNominees: nomineeList.length,
      verifiedIdentities: nomineeList.length,
      partnerIntegrations: 0,
    });
  } catch (err) {
    console.error(err);
  }
};
useEffect(() => {
  fetchDashboardData();
}, []);
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: "Hanken Grotesk" }}>
            System Overview
          </h1>
          <p className="text-sm text-[#8B949E] mt-1" style={{ fontFamily: "Inter" }}>
            Real-time status of nominee identities and partner integrations.
          </p>
        </div>
        <Link
          href="/nominees"
          className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-all"
          style={{ fontFamily: "Hanken Grotesk" }}
        >
          <span className="material-symbols-outlined text-[18px]">add_circle</span>
          Add New Nominee
        </Link>
      </div>

      {/* Stats */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
  <StatCard
    label="TOTAL NOMINEES"
    value={stats.totalNominees.toString()}
    change="Live"
    icon="group"
    changeColor="green"
  />

  <StatCard
    label="VERIFIED IDENTITIES"
    value={stats.verifiedIdentities.toString()}
    change="Live"
    icon="verified_user"
    changeColor="blue"
  />

  <StatCard
    label="PARTNER INTEGRATIONS"
    value={stats.partnerIntegrations.toString()}
    change="Active"
    icon="hub"
    changeColor="gray"
  />
</div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Bar Chart */}
        <div className="lg:col-span-2 bg-[#161B22] border border-[#21262d] rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-white" style={{ fontFamily: "Hanken Grotesk" }}>
              Identity Status Distribution
            </h2>
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="text-xs bg-[#0d1117] border border-[#30363d] text-[#8B949E] rounded-lg px-3 py-1.5 focus:outline-none"
              style={{ fontFamily: "JetBrains Mono" }}
            >
              <option>Last 30 Days</option>
              <option>Last 90 Days</option>
              <option>This Year</option>
            </select>
          </div>
          <BarChart
  data={[
    {
      week: "Verified",
      value: stats.verifiedIdentities,
    },
    {
      week: "Nominees",
      value: stats.totalNominees,
    },
    {
      week: "Partners",
      value: stats.partnerIntegrations,
    },
  ]}
/>
        </div>

        {/* Donut placeholder */}
        <div className="bg-[#161B22] border border-[#21262d] rounded-xl p-5">
          <h2 className="text-base font-semibold text-white mb-4" style={{ fontFamily: "Hanken Grotesk" }}>
            Identity Breakdown
          </h2>
          <div className="flex flex-col items-center justify-center h-40 gap-3">
            <div className="w-28 h-28 rounded-full border-8 border-primary relative flex items-center justify-center">
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: "conic-gradient(#4f46e5 65%, #a78bfa 65% 80%, #1e1e2e 80%)",
                }}
              />
              <div className="w-16 h-16 bg-[#161B22] rounded-full z-10 flex items-center justify-center">
                <span className="text-sm font-bold text-white" style={{ fontFamily: "JetBrains Mono" }}>98%</span>
              </div>
            </div>
          </div>
          <div className="space-y-2 mt-2">
            {[
              { label: "Biometric", color: "bg-primary" },
              { label: "Document", color: "bg-secondary" },
              { label: "Only KYC", color: "bg-[#1e1e2e]" },
            ].map(({ label, color }) => (
              <div key={label} className="flex items-center gap-2">
                <div className={`w-2.5 h-2.5 rounded-full ${color} border border-white/20`} />
                <span className="text-xs text-[#8B949E]" style={{ fontFamily: "Inter" }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Partners Table */}
      <div className="bg-[#161B22] border border-[#21262d] rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-white" style={{ fontFamily: "Hanken Grotesk" }}>
            Active Partner Integrations
          </h2>
          <Link href="/partner-access" className="text-sm text-primary hover:text-primary/80 transition-colors" style={{ fontFamily: "Inter" }}>
            View All
          </Link>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#21262d]">
              {["PARTNER", "INTEGRATION TYPE", "STATUS", "LAST SYNC"].map((h) => (
                <th key={h} className="text-left text-[11px] font-mono uppercase tracking-widest text-[#8B949E] pb-3">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
        <tbody className="divide-y divide-[#21262d]">
  <tr>
    <td
      colSpan={4}
      className="py-10 text-center text-[#8B949E]"
      style={{ fontFamily: "Inter" }}
    >
      No partner integrations configured.
    </td>
  </tr>
</tbody>
        </table>
      </div>

      {/* Recent Activity */}
      <div className="bg-[#161B22] border border-[#21262d] rounded-xl p-5">
        <h2 className="text-base font-semibold text-white mb-4" style={{ fontFamily: "Hanken Grotesk" }}>
          Recent Activity
        </h2>
        <div className="space-y-4">
  {nominees.length === 0 ? (
    <p
      className="text-center text-[#8B949E] py-6"
      style={{ fontFamily: "Inter" }}
    >
      No recent activity.
    </p>
  ) : (
    nominees.slice(0, 5).map((nominee: any) => (
      <div key={nominee.id} className="flex items-center gap-4">
        <div className="w-8 h-8 bg-[#0d1117] rounded-lg flex items-center justify-center flex-shrink-0">
          <span className="material-symbols-outlined text-[18px] text-emerald-400">
            person_add
          </span>
        </div>

        <div className="flex-1">
          <p
            className="text-sm text-white"
            style={{ fontFamily: "Inter" }}
          >
            {nominee.nomineeName} was registered
          </p>

          <p className="text-xs text-[#8B949E] font-mono">
            {new Date(nominee.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>
    ))
  )}
</div>
      </div>
    </div>
  );
}
