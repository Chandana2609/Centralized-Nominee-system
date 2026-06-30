"use client";

import { useState } from "react";
import type { Partner } from "@/types";
import { mockPartners, mockActivityLogs } from "@/lib/mock-data";
import AddPartnerModal from "@/components/partners/AddPartnerModal";

const categoryIcons: Record<string, string> = {
  Banking: "account_balance",
  Identity: "fingerprint",
  Legal: "gavel",
  Insurance: "health_and_safety",
};

export default function PartnerAccessPage() {
  const [partners, setPartners] = useState<Partner[]>(mockPartners);
  const [showModal, setShowModal] = useState(false);
  const [activeToggles, setActiveToggles] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(mockPartners.map((p) => [p.id, true]))
  );

  const togglePartner = (id: string) =>
    setActiveToggles((prev) => ({ ...prev, [id]: !prev[id] }));

  const handleAuthorize = (data: { partnerName: string; category: string }) => {
    const newPartner: Partner = {
      id: `p${Date.now()}`,
      name: data.partnerName || "New Partner",
      category: data.category as Partner["category"],
      description: "New integration pending configuration.",
      status: "Operational",
      lastSync: "Just now",
      integrationType: "API",
    };
    setPartners((prev) => [...prev, newPartner]);
    setActiveToggles((prev) => ({ ...prev, [newPartner.id]: true }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: "Hanken Grotesk" }}>
            Partner Access Management
          </h1>
          <p className="text-sm text-[#8B949E] mt-1" style={{ fontFamily: "Inter" }}>
            Configure and audit enterprise-level third-party integrations.
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-all"
          style={{ fontFamily: "Hanken Grotesk" }}
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          Authorize New Partner
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: "hub", label: "ACTIVE LINKS", value: partners.filter((p) => activeToggles[p.id]).length },
          { icon: "key", label: "API REQUESTS", value: "4.2k", change: "+12%" },
          { icon: "verified_user", label: "SECURE HANDSHAKES", value: "100%" },
          { icon: "warning", label: "REVOKED ACCESS", value: "3", alert: true },
        ].map(({ icon, label, value, change, alert }) => (
          <div key={label} className="bg-[#161B22] border border-[#21262d] rounded-xl p-4">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${alert ? "bg-red-500/20" : "bg-primary/20"}`}>
              <span className={`material-symbols-outlined text-[20px] ${alert ? "text-red-400" : "text-primary"}`} style={{ fontVariationSettings: "'FILL' 1" }}>
                {icon}
              </span>
            </div>
            <p className="text-[11px] font-mono uppercase tracking-widest text-[#8B949E]">{label}</p>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl font-bold text-white" style={{ fontFamily: "Hanken Grotesk" }}>{value}</span>
              {change && <span className="text-xs font-mono text-emerald-400">{change}</span>}
            </div>
          </div>
        ))}
      </div>

      {/* Partner Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {partners.map((partner) => (
          <div key={partner.id} className="bg-[#161B22] border border-[#21262d] rounded-xl p-5 space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#0d1117] border border-[#30363d] rounded-xl flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    {categoryIcons[partner.category] ?? "extension"}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white" style={{ fontFamily: "Hanken Grotesk" }}>{partner.name}</p>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-[#8B949E]">{partner.category} Data</p>
                </div>
              </div>
              <button
                onClick={() => togglePartner(partner.id)}
                className={`relative w-11 h-6 rounded-full transition-colors ${activeToggles[partner.id] ? "bg-primary" : "bg-[#30363d]"}`}
              >
                <span
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${activeToggles[partner.id] ? "left-6" : "left-1"}`}
                />
              </button>
            </div>

            <p className="text-sm text-[#8B949E]" style={{ fontFamily: "Inter" }}>{partner.description}</p>

            <div className="flex items-center justify-between text-xs">
              <span className="text-[#8B949E] font-mono">Last Sync: {partner.lastSync}</span>
              <span className="flex items-center gap-1.5 text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                Operational
              </span>
            </div>

            <button className="w-full py-2 bg-[#0d1117] border border-[#30363d] hover:border-primary/50 text-white text-sm rounded-lg transition-all" style={{ fontFamily: "Inter" }}>
              Manage Permissions
            </button>
          </div>
        ))}
      </div>

      {/* Activity Log */}
      <div className="bg-[#161B22] border border-[#21262d] rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-white" style={{ fontFamily: "Hanken Grotesk" }}>
            Partner Activity Log
          </h2>
          <div className="flex items-center gap-2">
            <button className="text-[#8B949E] hover:text-white transition-colors">
              <span className="material-symbols-outlined text-[20px]">filter_list</span>
            </button>
            <button className="text-[#8B949E] hover:text-white transition-colors">
              <span className="material-symbols-outlined text-[20px]">download</span>
            </button>
          </div>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#21262d]">
              {["EVENT TYPE", "PARTNER", "ADMIN USER", "TIMESTAMP", "STATUS", "ACTIONS"].map((h) => (
                <th key={h} className="text-left text-[11px] font-mono uppercase tracking-widest text-[#8B949E] pb-3">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#21262d]">
            {mockActivityLogs.map((log) => (
              <tr key={log.id} className="hover:bg-[#0d1117] transition-colors">
                <td className="py-3 text-sm text-white" style={{ fontFamily: "Inter" }}>{log.eventType}</td>
                <td className="py-3 text-sm text-[#8B949E]" style={{ fontFamily: "Inter" }}>{log.partner}</td>
                <td className="py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center">
                      <span className="text-[10px] font-bold text-primary">{log.adminUser[0]}</span>
                    </div>
                    <span className="text-sm text-[#8B949E]" style={{ fontFamily: "Inter" }}>{log.adminUser}</span>
                  </div>
                </td>
                <td className="py-3 text-xs text-[#8B949E] font-mono">{log.timestamp}</td>
                <td className="py-3">
                  <span
                    className={`text-xs font-mono px-2 py-0.5 rounded-full ${
                      log.status === "SUCCESS"
                        ? "bg-emerald-400/10 text-emerald-400"
                        : log.status === "FAILED"
                        ? "bg-red-400/10 text-red-400"
                        : "bg-amber-400/10 text-amber-400"
                    }`}
                  >
                    {log.status}
                  </span>
                </td>
                <td className="py-3">
                  <button className="text-[#8B949E] hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-[18px]">visibility</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <AddPartnerModal onClose={() => setShowModal(false)} onAuthorize={handleAuthorize} />
      )}
    </div>
  );
}
