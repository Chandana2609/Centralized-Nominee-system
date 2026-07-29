"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#30363d] bg-[#0B0E14]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto h-16 px-8 flex items-center justify-between">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-white">
              shield_lock
            </span>
          </div>

          <div>
            <h1
              className="text-xl font-bold text-white"
              style={{ fontFamily: "Hanken Grotesk" }}
            >
              SecureNominee
            </h1>

            <p className="text-xs text-[#8B949E]">
              Secure Digital Nominee Platform
            </p>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-8">

          <a
            href="#features"
            className="text-[#8B949E] hover:text-white transition"
          >
            Features
          </a>

          <a
            href="#how-it-works"
            className="text-[#8B949E] hover:text-white transition"
          >
            How it Works
          </a>

          <a
            href="#benefits"
            className="text-[#8B949E] hover:text-white transition"
          >
            Benefits
          </a>

          <a
            href="#contact"
            className="text-[#8B949E] hover:text-white transition"
          >
            Contact
          </a>

        </nav>

        {/* Buttons */}

        <div className="flex items-center gap-3">

          <Link
            href="/login"
            className="px-5 py-2 rounded-lg border border-[#30363d] text-white hover:bg-[#161B22] transition"
          >
            Login
          </Link>

          <Link
            href="/login"
            className="px-5 py-2 rounded-lg bg-primary hover:opacity-90 transition text-white font-medium"
          >
            Get Started
          </Link>

        </div>
      </div>
    </header>
  );
}