"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function OTPPage() {
  const router = useRouter();
  const [digits, setDigits] = useState<string[]>(["", "", "", "", "", ""]);
  const [seconds, setSeconds] = useState(56);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;
    const updated = [...digits];
    updated[index] = value;
    setDigits(updated);
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/dashboard");
  };

  const timerDisplay = `00:${seconds < 10 ? `0${seconds}` : seconds}`;

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-4 relative"
      style={{
        backgroundColor: "#121121",
        backgroundImage:
          "radial-gradient(at 0% 0%, hsla(253,16%,7%,1) 0, transparent 50%), radial-gradient(at 50% 0%, hsla(225,39%,30%,0.15) 0, transparent 50%), radial-gradient(at 100% 0%, hsla(253,16%,7%,1) 0, transparent 50%)",
      }}
    >
      {/* Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(59,47,207,0.08) 0%, transparent 70%)" }}
      />

      <main className="w-full max-w-xl flex flex-col items-center relative z-10">
        {/* Header */}
        <header className="text-center mb-10">
          <h1 className="text-3xl font-bold text-white tracking-tight" style={{ fontFamily: "Hanken Grotesk" }}>
            SecureNominee
          </h1>
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#94a3b8] mt-1 font-mono font-semibold">
            Enterprise Trust Management
          </p>
        </header>

        {/* Card */}
        <section className="bg-[#1b1a2a] border border-[#2e2c44] rounded-2xl p-8 md:p-12 shadow-2xl w-full">
          {/* Illustration */}
          <div className="flex justify-center mb-8">
            <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-[#2e2c44] shadow-lg bg-[#0d0c1a] flex items-center justify-center">
              <span
                className="material-symbols-outlined text-[64px] text-[#3b2fcf]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                security
              </span>
            </div>
          </div>

          {/* Text */}
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "Hanken Grotesk" }}>
              Verify Identity
            </h2>
            <p className="text-[#94a3b8] leading-relaxed text-sm" style={{ fontFamily: "Inter" }}>
              We sent a code to your email. Please enter the 6-digit
              <br className="hidden md:block" />
              verification code below to secure your access.
            </p>
          </div>

          {/* Form */}
          <form className="space-y-8" onSubmit={handleSubmit}>
            {/* OTP inputs */}
            <div className="flex justify-between gap-2 md:gap-4">
              {digits.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => { inputRefs.current[i] = el; }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(i, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  className="w-12 h-14 md:w-14 md:h-16 text-center text-2xl font-bold bg-[#121121] border border-[#2e2c44] text-white rounded-xl transition-all focus:border-[#3b2fcf] focus:outline-none focus:ring-2 focus:ring-[#3b2fcf]/20"
                  style={{ fontFamily: "JetBrains Mono" }}
                />
              ))}
            </div>

            {/* Timer */}
            <div className="text-center">
              <p className="text-sm text-[#94a3b8]" style={{ fontFamily: "Inter" }}>
                Resend code in{" "}
                <span className="text-[#3b2fcf] font-bold font-mono">{timerDisplay}</span>
              </p>
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-[#3b2fcf] hover:bg-[#2d23a3] text-white font-semibold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 group"
              style={{ fontFamily: "Hanken Grotesk" }}
            >
              <span>Verify &amp; Continue</span>
              <svg
                className="h-5 w-5 transform group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
              </svg>
            </button>
          </form>

          {/* Support */}
          <div className="text-center mt-8">
            <p className="text-sm text-[#94a3b8]" style={{ fontFamily: "Inter" }}>
              Having trouble?{" "}
              <a href="#" className="text-[#3b2fcf] hover:underline font-medium">
                Contact Support
              </a>
            </p>
          </div>
        </section>

        {/* Compliance footer */}
        <footer className="mt-8 flex items-center gap-6 text-[#94a3b8]">
          {[
            { icon: "lock", label: "256-BIT AES" },
            { icon: "verified_user", label: "GDPR COMPLIANT" },
          ].map(({ icon, label }) => (
            <div key={label} className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px]">{icon}</span>
              <span className="text-[11px] font-mono tracking-wider uppercase">{label}</span>
            </div>
          ))}
        </footer>
      </main>
    </div>
  );
}
