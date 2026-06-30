"use client";

import { useState } from "react";
import type { Nominee, NomineeStatus } from "@/types";
import { mockNominees } from "@/lib/mock-data";
import AddNomineeModal from "@/components/nominees/AddNomineeModal";

const statusColors: Record<NomineeStatus, string> = {
  Verified: "bg-emerald-400/10 text-emerald-400",
  Pending: "bg-amber-400/10 text-amber-400",
  Rejected: "bg-red-400/10 text-red-400",
};

export default function NomineesPage() {
  const [nominees, setNominees] = useState<Nominee[]>(mockNominees);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<NomineeStatus | "All">("All");

  const filtered = nominees.filter((n) => {
    const matchesSearch =
      n.fullName.toLowerCase().includes(search.toLowerCase()) ||
      n.email.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || n.status === filter;
    return matchesSearch && matchesFilter;
  });

  const handleSave = (data: Omit<Nominee, "id" | "status" | "createdAt">) => {
    const newNominee: Nominee = {
      ...data,
      id: `n${Date.now()}`,
      status: "Pending",
      createdAt: new Date().toISOString().split("T")[0],
    };
    setNominees((prev) => [newNominee, ...prev]);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: "Hanken Grotesk" }}>
            Nominees
          </h1>
          <p className="text-sm text-[#8B949E] mt-1" style={{ fontFamily: "Inter" }}>
            Manage and verify all registered nominee identities.
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-all"
          style={{ fontFamily: "Hanken Grotesk" }}
        >
          <span className="material-symbols-outlined text-[18px]">person_add</span>
          Add New Nominee
        </button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#8B949E] text-[16px]">
            search
          </span>
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-[#161B22] border border-[#21262d] rounded-lg text-sm text-white placeholder:text-[#8B949E] focus:outline-none focus:border-primary/50 transition-all"
            style={{ fontFamily: "Inter" }}
          />
        </div>
        <div className="flex items-center gap-2">
          {(["All", "Verified", "Pending", "Rejected"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                filter === s
                  ? "bg-primary text-white"
                  : "bg-[#161B22] border border-[#21262d] text-[#8B949E] hover:text-white"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-[#161B22] border border-[#21262d] rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#21262d] bg-[#0d1117]">
              {["NAME", "EMAIL", "TYPE", "ALLOCATION", "STATUS", "CREATED", "ACTIONS"].map((h) => (
                <th
                  key={h}
                  className="text-left text-[11px] font-mono uppercase tracking-widest text-[#8B949E] px-4 py-3"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#21262d]">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-12 text-center text-[#8B949E]" style={{ fontFamily: "Inter" }}>
                  No nominees found.
                </td>
              </tr>
            ) : (
              filtered.map((n) => (
                <tr key={n.id} className="hover:bg-[#0d1117] transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                        <span className="text-xs font-bold text-primary">{n.fullName[0]}</span>
                      </div>
                      <span className="text-sm text-white font-medium" style={{ fontFamily: "Inter" }}>
                        {n.fullName}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-[#8B949E]" style={{ fontFamily: "Inter" }}>{n.email}</td>
                  <td className="px-4 py-3 text-xs font-mono text-[#8B949E]">{n.nomineeType}</td>
                  <td className="px-4 py-3 text-sm text-white font-mono">{n.shareAllocation}%</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-mono px-2 py-0.5 rounded-full ${statusColors[n.status]}`}>
                      {n.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#8B949E] font-mono">{n.createdAt}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button className="text-[#8B949E] hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-[18px]">edit</span>
                      </button>
                      <button className="text-[#8B949E] hover:text-red-400 transition-colors">
                        <span className="material-symbols-outlined text-[18px]">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <AddNomineeModal onClose={() => setShowModal(false)} onSave={handleSave} />
      )}
    </div>
  );
}
