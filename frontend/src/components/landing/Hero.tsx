"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0B0E14]">

      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[650px] h-[650px] rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-8 pt-14 pb-24 lg:pt-20 lg:pb-28">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}

          <div>

            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#161B22] border border-[#30363d] text-[#8B949E] text-sm mb-6">
              <span className="material-symbols-outlined text-primary text-lg">
                verified
              </span>

              Secure • Centralized • Trusted
            </span>

            <h1
              className="text-5xl lg:text-7xl font-bold leading-tight text-white"
              style={{ fontFamily: "Hanken Grotesk" }}
            >
              One Secure Place
              <br />

              For All Your
              <br />

              Nominee Information.
            </h1>

            <p className="mt-8 text-[#8B949E] text-lg leading-8 max-w-xl">
              SecureNominee enables users to manage nominee details
              centrally and securely while allowing organizations
              to verify information with controlled access.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">

              <Link
                href="/login"
                className="px-7 py-4 rounded-xl bg-primary text-white font-semibold hover:opacity-90 transition"
              >
                Get Started
              </Link>

              <a
                href="#how-it-works"
                className="px-7 py-4 rounded-xl border border-[#30363d] bg-[#161B22] text-white hover:bg-[#21262d] transition"
              >
                Watch Demo
              </a>

            </div>

          </div>

          {/* RIGHT */}

          <div className="relative flex justify-center">

            <div className="w-[420px] rounded-3xl border border-[#30363d] bg-[#161B22] p-8 shadow-2xl">

              <div className="flex justify-center mb-8">

                <div className="w-20 h-20 rounded-2xl bg-primary flex items-center justify-center">

                  <span className="material-symbols-outlined text-5xl text-white">
                    shield_lock
                  </span>

                </div>

              </div>

              <h2
                className="text-2xl font-bold text-center text-white"
                style={{ fontFamily: "Hanken Grotesk" }}
              >
                One Nominee Profile
              </h2>

              <p className="text-center text-[#8B949E] mt-2">
                Connected Across Organizations
              </p>

              <div className="grid grid-cols-2 gap-4 mt-10">

                {[
                  "Bank",
                  "Insurance",
                  "Mutual Funds",
                  "Demat",
                  "Pension",
                  "Government",
                ].map((item) => (

                  <div
                    key={item}
                    className="rounded-xl bg-[#0d1117] border border-[#30363d] py-4 text-center text-white hover:border-primary transition"
                  >
                    {item}
                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}