"use client";

import Link from "next/link";

export default function CTA() {
  return (
    <section className="py-24 px-8 bg-[#0d1117]">
      <div className="max-w-6xl mx-auto">

        <div className="relative overflow-hidden rounded-3xl border border-[#30363d] bg-[#161B22] p-12 lg:p-16">

          {/* Background Glow */}
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-primary/10 blur-3xl" />

          <div className="relative text-center">

            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#30363d] bg-[#0d1117] text-[#8B949E] mb-6">
              <span className="material-symbols-outlined text-primary">
                rocket_launch
              </span>

              Ready to Get Started?
            </span>

            <h2
              className="text-4xl lg:text-5xl font-bold text-white"
              style={{ fontFamily: "Hanken Grotesk" }}
            >
              Simplify Nominee Management
              <br />
              With SecureNominee
            </h2>

            <p className="mt-6 max-w-2xl mx-auto text-lg text-[#8B949E] leading-8">
              Experience a centralized, secure, and reliable way to manage
              nominee information while enabling trusted verification for
              organizations.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">

              <Link
                href="/login"
                className="px-8 py-4 rounded-xl bg-primary text-white font-semibold hover:opacity-90 transition"
              >
                Get Started
              </Link>

              <a
                href="#features"
                className="px-8 py-4 rounded-xl border border-[#30363d] bg-[#0d1117] text-white hover:bg-[#21262d] transition"
              >
                Explore Features
              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}