"use client";

import { useState } from "react";
import type { AddPartnerFormData, PartnerCategory, IntegrationEnv } from "@/types";

interface AddPartnerModalProps {
  onClose: () => void;
  onAuthorize: (data: AddPartnerFormData) => void;
}

const CATEGORIES: { label: PartnerCategory; icon: string }[] = [
  { label: "Banking", icon: "account_balance" },
  { label: "Identity", icon: "fingerprint" },
  { label: "Legal", icon: "gavel" },
  { label: "Insurance", icon: "health_and_safety" },
];

export default function AddPartnerModal({ onClose, onAuthorize }: AddPartnerModalProps) {
  const [form, setForm] = useState<AddPartnerFormData>({
    category: "Banking",
    partnerName: "",
    environment: "Sandbox",
    apiKey: "",
    dataPermissions: false,
  });

  const set = <K extends keyof AddPartnerFormData>(field: K, value: AddPartnerFormData[K]) =>
    setForm((f) => ({ ...f, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAuthorize(form);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-[#0d1117] border border-[#21262d] rounded-2xl w-full max-w-lg shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#21262d]">
          <div>
            <h2 className="text-lg font-bold text-primary" style={{ fontFamily: "Hanken Grotesk" }}>
              Authorize New Partner
            </h2>
            <p className="text-sm text-[#8B949E] mt-0.5" style={{ fontFamily: "Inter" }}>
              Select and configure a new enterprise-level integration.
            </p>
          </div>
          <button onClick={onClose} className="text-[#8B949E] hover:text-white transition-colors">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Category */}
          <div>
            <p className="text-[11px] font-mono uppercase tracking-widest text-[#8B949E] mb-3">1. Select Category</p>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(({ label, icon }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => set("category", label)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm border transition-all ${
                    form.category === label
                      ? "bg-primary border-primary text-white"
                      : "border-[#30363d] text-[#8B949E] hover:border-primary/50 hover:text-white"
                  }`}
                >
                  <span className="material-symbols-outlined text-[14px]">{icon}</span>
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Partner Name + Environment */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-white mb-2">Partner Name</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#8B949E] text-[16px]">
                  search
                </span>
                <input
                  type="text"
                  placeholder="Search partners..."
                  value={form.partnerName}
                  onChange={(e) => set("partnerName", e.target.value)}
                  required
                  className="w-full pl-9 pr-3 py-2.5 bg-[#161B22] border border-[#30363d] rounded-lg text-sm text-white placeholder:text-[#8B949E] focus:outline-none focus:border-primary/50 transition-all"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-white mb-2">Integration Environment</label>
              <div className="flex rounded-lg overflow-hidden border border-[#30363d]">
                {(["Sandbox", "Production"] as IntegrationEnv[]).map((env) => (
                  <button
                    key={env}
                    type="button"
                    onClick={() => set("environment", env)}
                    className={`flex-1 py-2.5 text-sm transition-all ${
                      form.environment === env
                        ? "bg-primary text-white"
                        : "bg-[#161B22] text-[#8B949E] hover:text-white"
                    }`}
                  >
                    {env}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* API Key */}
          <div>
            <label className="block text-sm font-semibold text-white mb-2">API Key / Client ID</label>
            <input
              type="text"
              placeholder="Enter your partner credentials"
              value={form.apiKey}
              onChange={(e) => set("apiKey", e.target.value)}
              className="w-full px-4 py-3 bg-[#161B22] border border-[#30363d] rounded-lg text-sm text-white placeholder:text-[#8B949E] focus:outline-none focus:border-primary/50 font-mono transition-all"
            />
          </div>

          {/* Data Permissions */}
          <div className="bg-[#161B22] border border-[#30363d] rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-white" style={{ fontFamily: "Hanken Grotesk" }}>
                Data Permissions
              </p>
              <p className="text-xs text-[#8B949E] mt-0.5" style={{ fontFamily: "Inter" }}>
                Enable full read/write access for this integration
              </p>
            </div>
            <button
              type="button"
              onClick={() => set("dataPermissions", !form.dataPermissions)}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                form.dataPermissions ? "bg-primary" : "bg-[#30363d]"
              }`}
            >
              <span
                className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                  form.dataPermissions ? "left-7" : "left-1"
                }`}
              />
            </button>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 text-sm text-[#8B949E] hover:text-white transition-colors"
              style={{ fontFamily: "Inter" }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-primary hover:bg-primary/90 text-white text-sm font-semibold rounded-lg transition-all"
              style={{ fontFamily: "Hanken Grotesk" }}
            >
              Authorize Partner
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
