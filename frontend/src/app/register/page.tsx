"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

function getPasswordStrength(password: string): { label: string; width: string; color: string } {
  if (password.length === 0) return { label: "", width: "w-0", color: "" };
  if (password.length < 6) return { label: "Weak", width: "w-1/4", color: "bg-red-500" };
  if (password.length < 10) return { label: "Medium strength", width: "w-2/3", color: "bg-amber-500" };
  return { label: "Strong", width: "w-full", color: "bg-emerald-500" };
}

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    workEmail: "",
    password: "",
    phone: "",
    agreed: false,
  });
  const [loading, setLoading] = useState(false);

  const set = (field: keyof typeof form, value: string | boolean) =>
    setForm((f) => ({ ...f, [field]: value }));

  const strength = getPasswordStrength(form.password);

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  setLoading(true);

  try {
    const response = await fetch("http://13.206.185.109:8105/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        full_name: form.firstName + " " + form.lastName,
        email: form.workEmail,
        password: form.password,
        phone: form.phone,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.error || "Registration failed");
      setLoading(false);
      return;
    }

    alert("Registration successful!");

    router.replace("/login");
  } catch (err) {
    console.error(err);
    alert("Unable to connect to backend.");
  }

  setLoading(false);
};

  const inputCls =
    "w-full px-4 py-3 bg-[#1e2235] border border-[#2e3352] rounded-lg text-white placeholder:text-[#6b7280] text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all";

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: "#0f1120" }}>
      {/* Left — Brand Panel */}
      <div
        className="hidden lg:flex lg:w-[45%] flex-col justify-between p-12 relative overflow-hidden"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=900&q=80&auto=format&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-[#0a0d1f]/80" />

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <span
              className="material-symbols-outlined text-primary text-[18px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              shield_lock
            </span>
            <span className="text-[11px] font-mono uppercase tracking-widest text-primary border border-primary/40 px-2 py-0.5 rounded-full">
              Enterprise Security
            </span>
          </div>
        </div>

        <div className="relative z-10 space-y-6">
          <h1 className="text-5xl font-bold text-white leading-tight" style={{ fontFamily: "Hanken Grotesk" }}>
            SecureNominee
          </h1>
          <p className="text-[#8B949E] text-base leading-relaxed max-w-sm" style={{ fontFamily: "Inter" }}>
            Enterprise-grade nominee management. Ensure your assets and legacy are protected with multi-layer
            authorization and real-time governance.
          </p>

          {/* Feature Cards */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            {[
              {
                icon: "lock",
                title: "Encrypted Data",
                desc: "AES-256 standard encryption for all nominee records.",
              },
              {
                icon: "receipt_long",
                title: "Full Audit",
                desc: "Immutable logs for every modification and access.",
              },
            ].map(({ icon, title, desc }) => (
              <div
                key={title}
                className="bg-white/5 border border-white/10 rounded-xl p-4 backdrop-blur-sm"
              >
                <span
                  className="material-symbols-outlined text-primary text-[22px] mb-2 block"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  {icon}
                </span>
                <p className="text-sm font-semibold text-white mb-1" style={{ fontFamily: "Hanken Grotesk" }}>
                  {title}
                </p>
                <p className="text-xs text-[#8B949E]" style={{ fontFamily: "Inter" }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom spacing */}
        <div className="relative z-10" />
      </div>

      {/* Right — Registration Form */}
      <div className="flex-1 flex flex-col justify-center px-8 md:px-16 py-12">
        <div className="w-full max-w-md mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-1" style={{ fontFamily: "Hanken Grotesk" }}>
              Get Started
            </h2>
            <p className="text-sm text-[#8B949E]" style={{ fontFamily: "Inter" }}>
              Already have an account?{" "}
              <Link href="/login" className="text-primary hover:text-primary/80 font-medium transition-colors">
                Sign in
              </Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name Row */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-[#8B949E] mb-1.5" style={{ fontFamily: "Inter" }}>
                  First Name
                </label>
                <input
                  type="text"
                  placeholder="John"
                  value={form.firstName}
                  onChange={(e) => set("firstName", e.target.value)}
                  required
                  className={inputCls}
                  style={{ fontFamily: "Inter" }}
                />
              </div>
              <div>
                <label className="block text-sm text-[#8B949E] mb-1.5" style={{ fontFamily: "Inter" }}>
                  Last Name
                </label>
                <input
                  type="text"
                  placeholder="Doe"
                  value={form.lastName}
                  onChange={(e) => set("lastName", e.target.value)}
                  required
                  className={inputCls}
                  style={{ fontFamily: "Inter" }}
                />
              </div>
            </div>

            {/* Work Email */}
            <div>
              <label className="block text-sm text-[#8B949E] mb-1.5" style={{ fontFamily: "Inter" }}>
                Work Email
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#6b7280] text-[16px]">
                  mail
                </span>
                <input
                  type="email"
                  placeholder="john.doe@enterprise.com"
                  value={form.workEmail}
                  onChange={(e) => set("workEmail", e.target.value)}
                  required
                  className={`${inputCls} pl-10`}
                  style={{ fontFamily: "Inter" }}
                />
              </div>
            </div>
           <div>
  <label
    className="block text-sm text-[#8B949E] mb-1.5"
    style={{ fontFamily: "Inter" }}
  >
    Phone Number
  </label>

  <input
    type="text"
    placeholder="9876543210"
    value={form.phone}
    onChange={(e) => set("phone", e.target.value)}
    className={inputCls}
    style={{ fontFamily: "Inter" }}
  />
</div>
            {/* Password */}
            <div>
              <label className="block text-sm text-[#8B949E] mb-1.5" style={{ fontFamily: "Inter" }}>
                Password
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#6b7280] text-[16px]">
                  lock
                </span>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => set("password", e.target.value)}
                  required
                  className={`${inputCls} pl-10`}
                  style={{ fontFamily: "Inter" }}
                />
              </div>
              {/* Strength bar */}
              {form.password.length > 0 && (
                <div className="mt-2">
                  <div className="h-1 bg-[#2e3352] rounded-full overflow-hidden">
                    <div className={`h-full rounded-full transition-all duration-300 ${strength.width} ${strength.color}`} />
                  </div>
                  <p className="text-[11px] text-[#8B949E] mt-1 text-right font-mono">{strength.label}</p>
                </div>
              )}
            </div>

            {/* Terms checkbox */}
            <div className="flex items-start gap-3 py-1">
              <input
                id="agreed"
                type="checkbox"
                checked={form.agreed}
                onChange={(e) => set("agreed", e.target.checked)}
                required
                className="w-4 h-4 mt-0.5 rounded border-[#2e3352] bg-[#1e2235] text-primary focus:ring-primary/30 cursor-pointer flex-shrink-0"
              />
              <label
                htmlFor="agreed"
                className="text-sm text-[#8B949E] cursor-pointer leading-snug"
                style={{ fontFamily: "Inter" }}
              >
                I agree to the{" "}
                <Link href="/terms" className="text-white hover:text-primary transition-colors">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/terms" className="text-white hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
                .
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || !form.agreed}
              className="w-full py-3.5 bg-primary hover:bg-primary/90 active:scale-[0.98] text-white font-semibold rounded-lg flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary/20"
              style={{ fontFamily: "Hanken Grotesk" }}
            >
              {loading ? "Creating account..." : "Create Account"}
              {!loading && (
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
                </svg>
              )}
            </button>
          </form>

          {/* OAuth Divider */}
          <div className="relative my-6 flex items-center">
            <div className="flex-grow border-t border-[#2e3352]" />
            <span className="px-4 text-xs text-[#6b7280]" style={{ fontFamily: "Inter" }}>
              Or register with
            </span>
            <div className="flex-grow border-t border-[#2e3352]" />
          </div>

          {/* OAuth Buttons */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: "language", label: "Google" },
              { icon: "fingerprint", label: "SSO" },
            ].map(({ icon, label }) => (
              <button
                key={label}
                type="button"
                className="flex items-center justify-center gap-2 py-3 bg-[#1e2235] border border-[#2e3352] hover:border-primary/40 hover:bg-[#252a42] text-white text-sm rounded-lg transition-all"
                style={{ fontFamily: "Inter" }}
              >
                <span className="material-symbols-outlined text-[18px] text-[#8B949E]">{icon}</span>
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
