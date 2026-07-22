"use client";

import { useState } from "react";
import type { Partner } from "@/types";

import AddPartnerModal from "@/components/partners/AddPartnerModal";

const categoryIcons: Record<string, string> = {
  Banking: "account_balance",
  Identity: "fingerprint",
  Legal: "gavel",
  Insurance: "health_and_safety",
};

export default function PartnerAccessPage() {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [activeToggles, setActiveToggles] = useState<Record<string, boolean>>(
    {}
  );

  const togglePartner = (id: string) =>
    setActiveToggles((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));

  const handleAuthorize = (data: {
    partnerName: string;
    category: string;
  }) => {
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
    setActiveToggles((prev) => ({
      ...prev,
      [newPartner.id]: true,
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1
            className="text-2xl font-bold text-white"
            style={{ fontFamily: "Hanken Grotesk" }}
          >
            Partner Access Management
          </h1>

          <p
            className="mt-1 text-sm text-[#8B949E]"
            style={{ fontFamily: "Inter" }}
          >
            Configure and audit enterprise-level third-party integrations.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white transition-all hover:bg-primary/90"
          style={{ fontFamily: "Hanken Grotesk" }}
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          Authorize New Partner
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          {
            icon: "hub",
            label: "ACTIVE LINKS",
            value: partners.filter((p) => activeToggles[p.id]).length,
          },
          {
            icon: "key",
            label: "API REQUESTS",
            value: "4.2k",
            change: "+12%",
          },
          {
            icon: "verified_user",
            label: "SECURE HANDSHAKES",
            value: "100%",
          },
          {
            icon: "warning",
            label: "REVOKED ACCESS",
            value: "3",
            alert: true,
          },
        ].map(({ icon, label, value, change, alert }) => (
          <div
            key={label}
            className="rounded-xl border border-[#21262d] bg-[#161B22] p-4"
          >
            <div
              className={`mb-3 flex h-9 w-9 items-center justify-center rounded-lg ${
                alert ? "bg-red-500/20" : "bg-primary/20"
              }`}
            >
              <span
                className={`material-symbols-outlined text-[20px] ${
                  alert ? "text-red-400" : "text-primary"
                }`}
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                {icon}
              </span>
            </div>

            <p className="text-[11px] font-mono uppercase tracking-widest text-[#8B949E]">
              {label}
            </p>

            <div className="mt-1 flex items-baseline gap-2">
              <span
                className="text-2xl font-bold text-white"
                style={{ fontFamily: "Hanken Grotesk" }}
              >
                {value}
              </span>

              {change && (
                <span className="text-xs font-mono text-emerald-400">
                  {change}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Partner Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {partners.length === 0 ? (
          <div className="col-span-full py-10 text-center text-[#8B949E]">
            No partner integrations configured.
          </div>
        ) : (
          partners.map((partner) => (
            <div
              key={partner.id}
              className="space-y-4 rounded-xl border border-[#21262d] bg-[#161B22] p-5"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#30363d] bg-[#0d1117]">
                    <span
                      className="material-symbols-outlined text-[20px] text-primary"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      {categoryIcons[partner.category] ?? "extension"}
                    </span>
                  </div>

                  <div>
                    <p
                      className="text-sm font-semibold text-white"
                      style={{ fontFamily: "Hanken Grotesk" }}
                    >
                      {partner.name}
                    </p>

                    <p className="text-[10px] font-mono uppercase tracking-wider text-[#8B949E]">
                      {partner.category} Data
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => togglePartner(partner.id)}
                  className={`relative h-6 w-11 rounded-full transition-colors ${
                    activeToggles[partner.id]
                      ? "bg-primary"
                      : "bg-[#30363d]"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-transform ${
                      activeToggles[partner.id] ? "left-6" : "left-1"
                    }`}
                  />
                </button>
              </div>

              <p
                className="text-sm text-[#8B949E]"
                style={{ fontFamily: "Inter" }}
              >
                {partner.description}
              </p>

              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-[#8B949E]">
                  Last Sync: {partner.lastSync}
                </span>

                <span className="flex items-center gap-1.5 text-emerald-400">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Operational
                </span>
              </div>

              <button
                className="w-full rounded-lg border border-[#30363d] bg-[#0d1117] py-2 text-sm text-white transition-all hover:border-primary/50"
                style={{ fontFamily: "Inter" }}
              >
                Manage Permissions
              </button>
            </div>
          ))
        )}
      </div>

      {/* Activity Log */}
      <div className="rounded-xl border border-[#21262d] bg-[#161B22] p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2
            className="text-base font-semibold text-white"
            style={{ fontFamily: "Hanken Grotesk" }}
          >
            Partner Activity Log
          </h2>

          <div className="flex items-center gap-2">
            <button className="text-[#8B949E] transition-colors hover:text-white">
              <span className="material-symbols-outlined text-[20px]">
                filter_list
              </span>
            </button>

            <button className="text-[#8B949E] transition-colors hover:text-white">
              <span className="material-symbols-outlined text-[20px]">
                download
              </span>
            </button>
          </div>
        </div>

        <table className="w-full">
          <thead>
            <tr className="border-b border-[#21262d]">
              {[
                "EVENT TYPE",
                "PARTNER",
                "ADMIN USER",
                "TIMESTAMP",
                "STATUS",
                "ACTIONS",
              ].map((h) => (
                <th
                  key={h}
                  className="pb-3 text-left text-[11px] font-mono uppercase tracking-widest text-[#8B949E]"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
                    <tbody className="divide-y divide-[#21262d]">
            <tr>
              <td
                colSpan={6}
                className="py-10 text-center text-[#8B949E]"
              >
                No partner activity available.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {showModal && (
        <AddPartnerModal
          onClose={() => setShowModal(false)}
          onAuthorize={handleAuthorize}
        />
      )}
    </div>
  );
}