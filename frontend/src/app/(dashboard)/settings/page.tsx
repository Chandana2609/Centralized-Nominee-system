"use client";

import { useState } from "react";

type Theme = "LIGHT" | "DARK" | "SYSTEM";
const user = {
  name: "Admin User",
  email: "admin@example.com",
  avatarUrl: "",
};

export default function SettingsPage() {
  const [theme, setTheme] = useState<Theme>("DARK");
  const [language, setLanguage] = useState("English (United States)");
  const [timezone, setTimezone] = useState("UTC+00:00 (Greenwich Mean Time)");
  const [twoFA, setTwoFA] = useState(true);
  const [biometric, setBiometric] = useState(false);

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white" style={{ fontFamily: "Hanken Grotesk" }}>
          Platform Settings
        </h1>
        <p className="text-sm text-[#8B949E] mt-1" style={{ fontFamily: "Inter" }}>
          Manage your enterprise account, security preferences, and global configurations.
        </p>
      </div>

      {/* Profile Card */}
      <div className="bg-[#161B22] border border-[#21262d] rounded-xl p-6">
        <div className="flex items-center gap-5">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-primary/20 border border-primary/30 overflow-hidden flex items-center justify-center">
              {user.avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                <span className="material-symbols-outlined text-[40px] text-primary">person</span>
              )}
            </div>
            <button className="absolute bottom-0 right-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-[12px]">edit</span>
            </button>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-bold text-white" style={{ fontFamily: "Hanken Grotesk" }}>
                {user.name}
              </h2>
              <span className="text-[11px] font-mono border border-primary/40 text-primary px-2 py-0.5 rounded-full uppercase tracking-wider">
                Enterprise Tier
              </span>
            </div>
            <p className="text-sm text-[#8B949E] mt-0.5" style={{ fontFamily: "Inter" }}>{user.email}</p>
            <div className="flex items-center gap-4 mt-2">
              <span className="flex items-center gap-1.5 text-xs text-emerald-400">
                <span className="material-symbols-outlined text-[14px]">verified</span>
                Account Verified
              </span>
              <span className="text-xs text-[#8B949E] font-mono">Joined June 2023</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              className="px-4 py-2 border border-[#30363d] text-white text-sm rounded-lg hover:bg-[#0d1117] transition-all font-mono"
            >
              View Public Profile
            </button>
            <button
              className="px-4 py-2 bg-primary hover:bg-primary/90 text-white text-sm rounded-lg transition-all font-mono"
            >
              Update Details
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Account Settings */}
        <div className="bg-[#161B22] border border-[#21262d] rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-white" style={{ fontFamily: "Hanken Grotesk" }}>
              Account Settings
            </h3>
            <span className="material-symbols-outlined text-[#8B949E] text-[20px]">person</span>
          </div>
          <div className="space-y-2">
            {[
              { title: "Personal Information", sub: "Name, birth date, and legal identity documents" },
              { title: "Email Preferences", sub: "Manage how SecureNominee contacts you" },
              { title: "Connected Accounts", sub: "SSO and secondary authorization methods" },
            ].map(({ title, sub }) => (
              <button
                key={title}
                className="w-full flex items-center justify-between p-4 bg-[#0d1117] hover:bg-[#161B22] border border-[#21262d] rounded-lg transition-all text-left"
              >
                <div>
                  <p className="text-sm font-semibold text-white" style={{ fontFamily: "Hanken Grotesk" }}>{title}</p>
                  <p className="text-xs text-[#8B949E] mt-0.5" style={{ fontFamily: "Inter" }}>{sub}</p>
                </div>
                <span className="material-symbols-outlined text-[#8B949E] text-[20px]">chevron_right</span>
              </button>
            ))}
          </div>

          {/* Security */}
          <div className="mt-5">
            <h4 className="text-sm font-semibold text-white mb-3" style={{ fontFamily: "Hanken Grotesk" }}>
              Security &amp; Privacy
            </h4>
            <div className="space-y-3">
              {[
                { icon: "key", title: "Two-Factor Authentication", sub: "Add an extra layer of security to your account", state: twoFA, toggle: () => setTwoFA(!twoFA) },
                { icon: "fingerprint", title: "Biometric Login", sub: "Use TouchID or FaceID for quick access", state: biometric, toggle: () => setBiometric(!biometric) },
              ].map(({ icon, title, sub, state, toggle }) => (
                <div key={title} className="flex items-center justify-between p-3 bg-[#0d1117] rounded-lg border border-[#21262d]">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#8B949E] text-[20px]">{icon}</span>
                    <div>
                      <p className="text-sm font-medium text-white" style={{ fontFamily: "Inter" }}>{title}</p>
                      <p className="text-xs text-[#8B949E]" style={{ fontFamily: "Inter" }}>{sub}</p>
                    </div>
                  </div>
                  <button
                    onClick={toggle}
                    className={`relative w-11 h-6 rounded-full transition-colors ${state ? "bg-primary" : "bg-[#30363d]"}`}
                  >
                    <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${state ? "left-6" : "left-1"}`} />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-4 mt-4 pt-4 border-t border-[#21262d]">
              <button className="flex items-center gap-1.5 text-sm text-[#8B949E] hover:text-white transition-colors">
                <span className="material-symbols-outlined text-[16px]">sync</span>
                Change Password
              </button>
              <button className="flex items-center gap-1.5 text-sm text-[#8B949E] hover:text-white transition-colors">
                <span className="material-symbols-outlined text-[16px]">history</span>
                Access History
              </button>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-4">
          {/* General Preferences */}
          <div className="bg-[#161B22] border border-[#21262d] rounded-xl p-5">
            <h3 className="text-base font-semibold text-white mb-4" style={{ fontFamily: "Hanken Grotesk" }}>
              General Preferences
            </h3>
            <div className="space-y-4">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#8B949E] mb-2">Interface Theme</p>
                <div className="grid grid-cols-3 gap-2">
                  {(["LIGHT", "DARK", "SYSTEM"] as Theme[]).map((t) => (
                    <button
                      key={t}
                      onClick={() => setTheme(t)}
                      className={`flex flex-col items-center gap-1.5 p-3 rounded-lg border transition-all ${
                        theme === t ? "border-primary bg-primary/10" : "border-[#30363d] hover:border-[#8B949E]"
                      }`}
                    >
                      <span className="material-symbols-outlined text-[18px] text-[#8B949E]">
                        {t === "LIGHT" ? "light_mode" : t === "DARK" ? "dark_mode" : "computer"}
                      </span>
                      <span className="text-[10px] font-mono text-[#8B949E]">{t}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#8B949E] mb-2">
                  Regional Language
                </label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full px-3 py-2.5 bg-[#0d1117] border border-[#30363d] rounded-lg text-sm text-white focus:outline-none focus:border-primary/50 transition-all"
                  style={{ fontFamily: "Inter" }}
                >
                  <option>English (United States)</option>
                  <option>English (UK)</option>
                  <option>Hindi</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#8B949E] mb-2">Timezone</label>
                <div className="flex items-center gap-2 px-3 py-2.5 bg-[#0d1117] border border-[#30363d] rounded-lg text-sm text-[#8B949E]">
                  <span className="material-symbols-outlined text-[16px]">schedule</span>
                  {timezone}
                </div>
              </div>
            </div>
          </div>

          {/* Security Banner */}
          <div className="bg-gradient-to-br from-[#004d70]/40 to-[#006693]/20 border border-[#38bdf8]/20 rounded-xl p-5">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-[#38bdf8] text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                security
              </span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-white" style={{ fontFamily: "Hanken Grotesk" }}>
                  Security Check-up Required
                </p>
                <p className="text-xs text-[#8B949E] mt-1" style={{ fontFamily: "Inter" }}>
                  Your account hasn&apos;t been audited in 90 days. We recommend a full security scan of your nominees and
                  shared access points.
                </p>
                <button className="mt-3 px-4 py-1.5 bg-[#006693] hover:bg-[#004d70] text-white text-xs font-mono rounded-lg transition-all">
                  Run Audit Now
                </button>
              </div>
            </div>
          </div>

          {/* Logout */}
          <div className="bg-[#161B22] border border-[#21262d] rounded-xl p-5">
            <p className="text-sm font-semibold text-red-400 mb-1" style={{ fontFamily: "Hanken Grotesk" }}>
              End Current Session
            </p>
            <p className="text-xs text-[#8B949E] mb-3" style={{ fontFamily: "Inter" }}>
              Log out of this device and clear local cache.
            </p>
            <button className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 text-sm rounded-lg transition-all font-mono">
              Logout Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
