"use client";

import { useState } from "react";
import type { AddNomineeFormData, NomineeType } from "@/types";

interface AddNomineeModalProps {
  onClose: () => void;
  onSave: (data: AddNomineeFormData) => void;
}

const NOMINEE_TYPES: NomineeType[] = [
  "Standard Nominee",
  "Primary Nominee",
  "Contingent Nominee",
];

export default function AddNomineeModal({
  onClose,
  onSave,
}: AddNomineeModalProps) {
  const [form, setForm] = useState<AddNomineeFormData>({
    nomineeName: "",
    relationship: "",
    dob: "",
    phone: "",
    email: "",
    address: "",
    nomineeType: "Standard Nominee",
    shareAllocation: 100,
  });

  const set = (field: keyof AddNomineeFormData, value: string | number) =>
    setForm((f) => ({ ...f, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form);
    onClose();
  };

  const inputCls =
    "w-full bg-[#0d1117] border border-[#30363d] rounded-lg px-4 py-3 text-white placeholder:text-[#8B949E] text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all";

  const labelCls =
    "block text-[11px] font-mono uppercase tracking-widest text-[#4f46e5] mb-2";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-[#161B22] border border-[#21262d] rounded-2xl w-full max-w-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center gap-4 p-6 border-b border-[#21262d]">
          <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center">
            <span
              className="material-symbols-outlined text-primary text-[22px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              person_add
            </span>
          </div>

          <div className="flex-1">
            <h2
              className="text-lg font-bold text-white"
              style={{ fontFamily: "Hanken Grotesk" }}
            >
              Add New Nominee
            </h2>

            <p
              className="text-sm text-[#8B949E]"
              style={{ fontFamily: "Inter" }}
            >
              Register a designated successor for asset management.
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-[#8B949E] hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Personal Information */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-primary text-[16px]">
                badge
              </span>

              <span className="text-[11px] font-mono uppercase tracking-widest text-primary">
                Personal Information
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Nominee Name</label>

                <input
                  type="text"
                  placeholder="John Doe"
                  value={form.nomineeName}
                  onChange={(e) => set("nomineeName", e.target.value)}
                  required
                  className={inputCls}
                />
              </div>

              <div>
                <label className={labelCls}>Relationship</label>

                <input
                  type="text"
                  placeholder="Father / Mother / Brother"
                  value={form.relationship}
                  onChange={(e) => set("relationship", e.target.value)}
                  required
                  className={inputCls}
                />
              </div>

              <div>
                <label className={labelCls}>Date of Birth</label>

                <input
                  type="date"
                  value={form.dob}
                  onChange={(e) => set("dob", e.target.value)}
                  required
                  className={inputCls}
                />
              </div>

              <div>
                <label className={labelCls}>Address</label>

                <textarea
                  rows={3}
                  placeholder="Enter nominee address"
                  value={form.address}
                  onChange={(e) => set("address", e.target.value)}
                  className={inputCls}
                />
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-primary text-[16px]">
                contact_page
              </span>

              <span className="text-[11px] font-mono uppercase tracking-widest text-primary">
                Contact Details
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Email Address</label>

                <input
                  type="email"
                  placeholder="nominee@enterprise.com"
                  value={form.email}
                  onChange={(e) => set("email", e.target.value)}
                  required
                  className={inputCls}
                />
              </div>

              <div>
                <label className={labelCls}>Phone Number</label>

                <input
                  type="tel"
                  placeholder="+91 9876543210"
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  className={inputCls}
                />
              </div>
            </div>
          </div>

          {/* Nomination Profile */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-primary text-[16px]">
                account_box
              </span>

              <span className="text-[11px] font-mono uppercase tracking-widest text-primary">
                Nomination Profile
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Nominee Type</label>

                <select
                  value={form.nomineeType}
                  onChange={(e) =>
                    set("nomineeType", e.target.value as NomineeType)
                  }
                  className={inputCls}
                >
                  {NOMINEE_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelCls}>Share Allocation (%)</label>

                <input
                  type="number"
                  min={1}
                  max={100}
                  value={form.shareAllocation}
                  onChange={(e) =>
                    set("shareAllocation", Number(e.target.value))
                  }
                  required
                  className={inputCls}
                />
              </div>
            </div>
          </div>

          {/* Info Banner */}
          <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 flex items-start gap-3">
            <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">
              info
            </span>

            <p
              className="text-sm text-[#8B949E]"
              style={{ fontFamily: "Inter" }}
            >
              By saving this nominee, an automated verification email will be
              be sent to the provided address for enterprise-level credentialing.
            </p>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 text-sm text-[#8B949E] hover:text-white border border-[#30363d] rounded-lg transition-all"
              style={{ fontFamily: "Inter" }}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-2.5 bg-primary hover:bg-primary/90 text-white text-sm font-semibold rounded-lg flex items-center gap-2 transition-all"
              style={{ fontFamily: "Hanken Grotesk" }}
            >
              <span className="material-symbols-outlined text-[16px]">
                save
              </span>

              Save Nominee
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}