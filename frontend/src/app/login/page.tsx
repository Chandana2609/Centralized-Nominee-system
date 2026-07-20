"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();

  setLoading(true);

  try {
    const response = await fetch("http://13.206.185.109:8105/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.error || "Login failed");
      setLoading(false);
      return;
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("email", email);

    setLoading(false);

    router.replace("/dashboard");alert(data.error || "Login failed");
  } catch (error) {
    console.error(error);
    alert("Unable to connect to backend.");
    setLoading(false);
  }
 };

  return (
    <div
      className="min-h-screen flex flex-col justify-center items-center p-6 relative"
      style={{ backgroundColor: "#151c27" }}
    >
      {/* Atmospheric glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[50%] h-[50%] rounded-full bg-secondary/10 blur-[150px]" />
      </div>

      <main className="relative z-10 w-full max-w-[480px]">
        {/* Brand */}
        <div className="flex flex-col items-center mb-8">
          <div className="mb-4 p-3 bg-primary-container rounded-xl shadow-lg shadow-primary/20">
            <span
              className="material-symbols-outlined text-[40px] text-white"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              shield_lock
            </span>
          </div>
          <h1
            className="text-[48px] leading-[56px] font-bold text-[#c3c0ff] tracking-tight"
            style={{ fontFamily: "Hanken Grotesk", letterSpacing: "-0.02em" }}
          >
            SecureNominee
          </h1>
          <p className="text-[#8B949E] mt-1 text-sm" style={{ fontFamily: "Inter" }}>
            Enterprise Asset Continuity
          </p>
        </div>

        {/* Card */}
        <section className="glass-morphism border border-white/10 rounded-xl p-8 shadow-2xl">
          <div className="mb-6">
            <h2
              className="text-2xl font-semibold text-white mb-1"
              style={{ fontFamily: "Hanken Grotesk" }}
            >
              Welcome back
            </h2>
            <p className="text-sm text-[#8B949E]" style={{ fontFamily: "Inter" }}>
              Please enter your enterprise credentials to continue.
            </p>
          </div>

          <form className="space-y-4" onSubmit={handleLogin}>
            {/* Email */}
            <div className="space-y-1.5">
              <label
                className="block text-[11px] uppercase tracking-widest text-[#8B949E] font-mono"
                htmlFor="email"
              >
                Email Address
              </label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#8B949E] group-focus-within:text-[#c3c0ff] transition-colors text-[18px]">
                  mail
                </span>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  required
                  className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-[#8B949E] focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 transition-all text-sm"
                  style={{ fontFamily: "Inter" }}
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label
                  className="block text-[11px] uppercase tracking-widest text-[#8B949E] font-mono"
                  htmlFor="password"
                >
                  Password
                </label>
                <Link
                  href="#"
                  className="text-xs text-[#c3c0ff] hover:text-white transition-colors"
                  style={{ fontFamily: "Inter" }}
                >
                  Forgot Password?
                </Link>
              </div>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#8B949E] group-focus-within:text-[#c3c0ff] transition-colors text-[18px]">
                  lock
                </span>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-11 pr-11 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-[#8B949E] focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 transition-all text-sm"
                  style={{ fontFamily: "Inter" }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8B949E] hover:text-white transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    {showPassword ? "visibility_off" : "visibility"}
                  </span>
                </button>
              </div>
            </div>

            {/* Remember */}
            <div className="flex items-center gap-2 py-1">
              <input
                id="remember"
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="w-4 h-4 rounded border-white/20 bg-white/5 text-primary focus:ring-primary/30 cursor-pointer"
              />
              <label
                htmlFor="remember"
                className="text-sm text-[#8B949E] cursor-pointer select-none"
                style={{ fontFamily: "Inter" }}
              >
                Remember this device
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-primary-container hover:bg-primary active:scale-[0.98] text-white font-semibold rounded-lg shadow-lg shadow-primary/20 transition-all flex justify-center items-center gap-2 disabled:opacity-60"
              style={{ fontFamily: "Hanken Grotesk" }}
            >
              {loading ? "Authenticating..." : "Login to SecureNominee"}
              {!loading && <span className="material-symbols-outlined text-[18px]">arrow_forward</span>}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6 flex items-center">
            <div className="flex-grow border-t border-white/10" />
            <span className="px-4 text-[11px] font-mono uppercase tracking-widest text-[#8B949E]">
              Or continue with
            </span>
            <div className="flex-grow border-t border-white/10" />
          </div>

          {/* SSO */}
          <button
            className="w-full py-3 bg-transparent border border-white/10 hover:bg-white/5 active:scale-[0.98] text-white rounded-lg transition-all flex justify-center items-center gap-3 text-sm"
            style={{ fontFamily: "Inter" }}
          >
            <span className="material-symbols-outlined text-[#c3c0ff] text-[18px]">hub</span>
            Enterprise Single Sign-On
          </button>
        </section>

        {/* Footer */}
        <footer className="mt-6 text-center space-y-3">
          <p className="text-sm text-[#8B949E]" style={{ fontFamily: "Inter" }}>
            New to the platform?{" "}
            <Link href="/register" className="text-[#c3c0ff] hover:underline">
              Create an account
            </Link>
          </p>
          <div className="flex justify-center gap-6 opacity-40 hover:opacity-100 transition-opacity">
            {["Privacy Policy", "Terms of Service", "Security Specs"].map((t) => (
              <Link
                key={t}
                href="/terms"
                className="text-[11px] font-mono uppercase tracking-wider text-[#8B949E] hover:text-white"
              >
                {t}
              </Link>
            ))}
          </div>
        </footer>
      </main>

      {/* Feedback toast */}
      <div
        className={`fixed bottom-8 left-1/2 -translate-x-1/2 transition-transform duration-500 bg-emerald-900/90 border border-emerald-500/50 text-emerald-100 px-6 py-3 rounded-full flex items-center gap-3 glass-morphism shadow-2xl ${
          showFeedback ? "translate-y-0" : "translate-y-32"
        }`}
      >
        <span className="material-symbols-outlined text-emerald-400 text-[18px]">check_circle</span>
        <span className="text-sm" style={{ fontFamily: "Inter" }}>
          Authenticating secure session...
        </span>
      </div>
    </div>
  );
}
