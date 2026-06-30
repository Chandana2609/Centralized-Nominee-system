"use client";

import { useState } from "react";
import Link from "next/link";

const sections = [
  {
    id: "introduction",
    number: "1",
    title: "Introduction",
    content: `Welcome to SecureNominee. These Terms of Service ("Terms") constitute a legally binding agreement between you and SecureNominee Enterprise Systems ("we," "us," or "our"). By accessing or using the SecureNominee dashboard, API, or nominee management portal, you signify that you have read, understood, and agree to be bound by these Terms and our Privacy Policy.

If you are using the service on behalf of a company, organization, or other entity, you represent and warrant that you have the authority to bind that entity to these Terms.`,
  },
  {
    id: "data-collection",
    number: "2",
    title: "Data Collection",
    content: "Our platform collects several types of information for various purposes to provide and improve our service to you:",
    subsections: [
      {
        icon: "group",
        title: "Personal Data",
        desc: "While using our Service, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you.",
      },
      {
        icon: "analytics",
        title: "Usage Data",
        desc: 'We may also collect information on how the Service is accessed and used ("Usage Data"). This may include your computer\'s IP address, browser type, and browser version.',
      },
    ],
  },
  {
    id: "acceptable-use",
    number: "3",
    title: "Acceptable Use Policy",
    content:
      "You agree not to engage in any of the following prohibited activities while using our nominee management suite:",
    prohibited: [
      "Reverse engineering, decompiling, or disassembling the SecureNominee core engine or proprietary nomad-logic algorithms.",
      "Uploading malicious code, viruses, or any data intended to disrupt the nominee notification service or admin dashboard.",
      "Attempting to bypass access controls or authentication mechanisms for accounts you are not authorized to manage.",
      "Scraping nominee data for the purposes of unauthorized marketing or third-party lead generation.",
    ],
  },
  {
    id: "security",
    number: "4",
    title: "Security Measures",
    content:
      "We implement enterprise-grade security protocols to protect your data at every layer of our infrastructure. All data is encrypted in transit using TLS 1.3 and at rest using AES-256. We conduct regular third-party penetration testing and maintain SOC 2 Type II certification.",
  },
  {
    id: "termination",
    number: "5",
    title: "Termination",
    content:
      "We may terminate or suspend your access immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.",
    notice:
      "Upon termination, your right to use the Service will cease immediately. If you wish to terminate your account, you may simply discontinue using the Service or delete your enterprise profile from the settings menu.",
  },
];

const compliance = [
  { regulation: "GDPR", status: "COMPLIANT", verifiedBy: "EU Privacy Shield", lastAudit: "Aug 2023", color: "bg-emerald-400/10 text-emerald-400" },
  { regulation: "SOC 2 Type II", status: "CERTIFIED", verifiedBy: "Deloitte LLP", lastAudit: "Oct 2023", color: "bg-blue-400/10 text-blue-400" },
  { regulation: "HIPAA", status: "ENFORCED", verifiedBy: "HealthGuard Org", lastAudit: "Sep 2023", color: "bg-purple-400/10 text-purple-400" },
];

const navLinks = [
  { label: "Terms of Service", id: "terms" },
  { label: "Privacy Policy", id: "privacy" },
  { label: "Cookie Settings", id: "cookies" },
];

export default function TermsPage() {
  const [activeNav, setActiveNav] = useState("terms");
  const [activeSection, setActiveSection] = useState("introduction");

  return (
    <div className="min-h-screen bg-[#0B0E14] text-white">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-[#0d1117] border-b border-[#21262d]">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/dashboard" className="text-white font-semibold text-sm" style={{ fontFamily: "Hanken Grotesk" }}>
              SecureNominee
            </Link>
            <nav className="flex items-center gap-6">
              {["Dashboard", "Nominees", "Legal"].map((item) => (
                <Link
                  key={item}
                  href={item === "Dashboard" ? "/dashboard" : item === "Nominees" ? "/nominees" : "#"}
                  className={`text-sm transition-colors ${
                    item === "Legal"
                      ? "text-primary border-b-2 border-primary pb-0.5"
                      : "text-[#8B949E] hover:text-white"
                  }`}
                  style={{ fontFamily: "Inter" }}
                >
                  {item}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#8B949E] text-[16px]">search</span>
              <input
                type="text"
                placeholder="Search legal docs..."
                className="pl-9 pr-4 py-1.5 bg-[#161B22] border border-[#21262d] rounded-lg text-sm text-white placeholder:text-[#8B949E] focus:outline-none focus:border-primary/50 w-48"
                style={{ fontFamily: "Inter" }}
              />
            </div>
            <button className="text-[#8B949E] hover:text-white">
              <span className="material-symbols-outlined text-[20px]">notifications</span>
            </button>
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-[18px]">person</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto flex gap-0">
        {/* Left Sidebar */}
        <aside className="w-56 flex-shrink-0 sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto border-r border-[#21262d] py-6 px-4">
          {/* Legal Center */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-1">
              <span className="material-symbols-outlined text-[#8B949E] text-[16px]">gavel</span>
              <span className="text-sm font-semibold text-white" style={{ fontFamily: "Hanken Grotesk" }}>Legal Center</span>
            </div>
            <p className="text-[10px] font-mono text-[#8B949E] uppercase tracking-wider ml-6">Version 4.2.1</p>
          </div>

          {/* Main Agreements */}
          <div className="mb-4">
            <p className="text-[10px] font-mono uppercase tracking-widest text-[#8B949E] mb-2 px-2">Main Agreements</p>
            {navLinks.map(({ label, id }) => (
              <button
                key={id}
                onClick={() => setActiveNav(id)}
                className={`w-full flex items-center gap-2 px-2 py-2 rounded-lg text-sm text-left transition-all mb-1 ${
                  activeNav === id
                    ? "bg-primary/10 text-primary border-l-2 border-primary"
                    : "text-[#8B949E] hover:text-white hover:bg-[#161B22]"
                }`}
                style={{ fontFamily: "Inter" }}
              >
                <span className="material-symbols-outlined text-[14px]">
                  {id === "terms" ? "description" : id === "privacy" ? "privacy_tip" : "cookie"}
                </span>
                {label}
              </button>
            ))}
          </div>

          {/* Table of Contents */}
          <div>
            <p className="text-[10px] font-mono uppercase tracking-widest text-[#8B949E] mb-2 px-2">Table of Contents</p>
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => {
                  setActiveSection(s.id);
                  document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`w-full text-left px-2 py-1.5 text-xs rounded transition-all mb-0.5 ${
                  activeSection === s.id ? "text-white" : "text-[#8B949E] hover:text-white"
                }`}
                style={{ fontFamily: "Inter" }}
              >
                {s.number}. {s.title}
              </button>
            ))}
          </div>

          {/* Help Center */}
          <div className="absolute bottom-6 left-4 right-4 space-y-1">
            <button className="w-full flex items-center gap-2 px-2 py-2 text-sm text-[#8B949E] hover:text-white transition-all">
              <span className="material-symbols-outlined text-[16px]">help_outline</span>
              Help Center
            </button>
            <Link href="/login" className="flex items-center gap-2 px-2 py-2 text-sm text-[#8B949E] hover:text-white transition-all">
              <span className="material-symbols-outlined text-[16px]">logout</span>
              Logout
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 px-8 py-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-[#8B949E] mb-6" style={{ fontFamily: "Inter" }}>
            <span>Legal</span>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span className="text-white">Terms and Privacy</span>
          </nav>

          {/* Page Title */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-white mb-2" style={{ fontFamily: "Hanken Grotesk" }}>
              SecureNominee Terms &amp; Privacy
            </h1>
            <p className="text-[#8B949E] text-sm" style={{ fontFamily: "Inter" }}>
              These terms and conditions govern your use of the SecureNominee platform and explain how we protect your enterprise data.
            </p>
            <div className="flex items-center gap-6 mt-4">
              <div className="flex items-center gap-2 text-xs text-[#8B949E]">
                <span className="material-symbols-outlined text-[14px]">calendar_today</span>
                <span style={{ fontFamily: "JetBrains Mono" }}>Last Updated: October 24, 2023</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#8B949E]">
                <span className="material-symbols-outlined text-[14px]">update</span>
                <span style={{ fontFamily: "JetBrains Mono" }}>Next Review: April 2024</span>
              </div>
            </div>
          </div>

          {/* Executive Summary Card */}
          <div className="grid grid-cols-3 gap-6 mb-8">
            <div className="col-span-1 bg-primary rounded-xl p-5">
              <span className="material-symbols-outlined text-white text-[22px] mb-3 block" style={{ fontVariationSettings: "'FILL' 1" }}>
                shield_lock
              </span>
              <h3 className="text-white font-bold mb-2" style={{ fontFamily: "Hanken Grotesk" }}>Executive Summary</h3>
              <p className="text-primary-fixed-dim text-sm leading-relaxed" style={{ fontFamily: "Inter" }}>
                We prioritize absolute data integrity. SecureNominee never sells your information and uses bank-grade encryption for all nominee details.
              </p>
              <button className="mt-4 w-full py-2 bg-white text-primary text-sm font-semibold rounded-lg transition-all hover:bg-white/90">
                Download PDF
              </button>
            </div>

            {/* Section 1 */}
            <div id="introduction" className="col-span-2 bg-[#161B22] border border-[#21262d] rounded-xl p-6">
              <h2 className="text-lg font-bold text-white mb-3" style={{ fontFamily: "Hanken Grotesk" }}>
                1. Introduction
              </h2>
              <p className="text-sm text-[#8B949E] leading-relaxed mb-3" style={{ fontFamily: "Inter" }}>
                Welcome to SecureNominee. These Terms of Service (&quot;Terms&quot;) constitute a legally binding agreement between you and SecureNominee Enterprise Systems (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;). By accessing or using the SecureNominee dashboard, API, or nominee management portal, you signify that you have read, understood, and agree to be bound by these Terms and our Privacy Policy.
              </p>
              <p className="text-sm text-[#8B949E] leading-relaxed" style={{ fontFamily: "Inter" }}>
                If you are using the service on behalf of a company, organization, or other entity, you represent and warrant that you have the authority to bind that entity to these Terms.
              </p>
            </div>
          </div>

          {/* Section 2 — Data Collection */}
          <div id="data-collection" className="grid grid-cols-3 gap-6 mb-6">
            <div className="col-span-2 bg-[#161B22] border border-[#21262d] rounded-xl p-6">
              <h2 className="text-lg font-bold text-white mb-2" style={{ fontFamily: "Hanken Grotesk" }}>
                2. Data Collection
              </h2>
              <p className="text-sm text-[#8B949E] mb-5" style={{ fontFamily: "Inter" }}>
                Our platform collects several types of information for various purposes to provide and improve our service to you:
              </p>
              <div className="space-y-4">
                {[
                  { icon: "group", title: "Personal Data", desc: "While using our Service, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you." },
                  { icon: "analytics", title: "Usage Data", desc: "We may also collect information on how the Service is accessed and used. This may include your computer's IP address, browser type, and browser version." },
                ].map(({ icon, title, desc }) => (
                  <div key={title} className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary text-[20px] mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>{icon}</span>
                    <div>
                      <p className="text-sm font-semibold text-white mb-1" style={{ fontFamily: "Hanken Grotesk" }}>{title}</p>
                      <p className="text-sm text-[#8B949E]" style={{ fontFamily: "Inter" }}>{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Privacy by Design card */}
            <div className="col-span-1 bg-[#161B22] border border-[#21262d] rounded-xl p-5 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-3">
                <span className="material-symbols-outlined text-primary text-[32px]" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
              </div>
              <p className="text-sm font-semibold text-white mb-2" style={{ fontFamily: "Hanken Grotesk" }}>Privacy by Design</p>
              <p className="text-xs text-[#8B949E]" style={{ fontFamily: "Inter" }}>Your data is encrypted both at rest and in transit using AES-256 protocols.</p>
            </div>
          </div>

          {/* Section 3 — Acceptable Use */}
          <div id="acceptable-use" className="bg-[#161B22] border border-[#21262d] rounded-xl p-6 mb-6">
            <h2 className="text-lg font-bold text-white mb-2" style={{ fontFamily: "Hanken Grotesk" }}>
              3. Acceptable Use Policy
            </h2>
            <p className="text-sm text-[#8B949E] mb-5" style={{ fontFamily: "Inter" }}>
              You agree not to engage in any of the following prohibited activities while using our nominee management suite:
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                "Reverse engineering, decompiling, or disassembling the SecureNominee core engine or proprietary nomad-logic algorithms.",
                "Uploading malicious code, viruses, or any data intended to disrupt the nominee notification service or admin dashboard.",
                "Attempting to bypass access controls or authentication mechanisms for accounts you are not authorized to manage.",
                "Scraping nominee data for the purposes of unauthorized marketing or third-party lead generation.",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 bg-[#0d1117] rounded-lg p-3">
                  <span className="material-symbols-outlined text-red-400 text-[18px] mt-0.5 flex-shrink-0">cancel</span>
                  <p className="text-xs text-[#8B949E]" style={{ fontFamily: "Inter" }}>{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Compliance Standards */}
          <div className="bg-[#161B22] border border-[#21262d] rounded-xl p-6 mb-6">
            <h2 className="text-lg font-bold text-white mb-4" style={{ fontFamily: "Hanken Grotesk" }}>
              Compliance Standards
            </h2>
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#21262d]">
                  {["REGULATION", "STATUS", "VERIFIED BY", "LAST AUDIT"].map((h) => (
                    <th key={h} className="text-left text-[11px] font-mono uppercase tracking-widest text-[#8B949E] pb-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#21262d]">
                {compliance.map((row) => (
                  <tr key={row.regulation}>
                    <td className="py-3 text-sm font-semibold text-white" style={{ fontFamily: "Hanken Grotesk" }}>{row.regulation}</td>
                    <td className="py-3">
                      <span className={`text-[11px] font-mono px-2 py-0.5 rounded-full ${row.color}`}>{row.status}</span>
                    </td>
                    <td className="py-3 text-sm text-[#8B949E]" style={{ fontFamily: "Inter" }}>{row.verifiedBy}</td>
                    <td className="py-3 text-sm text-[#8B949E] font-mono">{row.lastAudit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Section 5 — Termination */}
          <div id="termination" className="grid grid-cols-3 gap-6 mb-8">
            <div className="col-span-2 bg-[#161B22] border border-[#21262d] rounded-xl p-6">
              <h2 className="text-lg font-bold text-white mb-3" style={{ fontFamily: "Hanken Grotesk" }}>
                5. Termination
              </h2>
              <p className="text-sm text-[#8B949E] mb-4" style={{ fontFamily: "Inter" }}>
                We may terminate or suspend your access immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
              </p>
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                <div className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-red-400 text-[16px] mt-0.5 flex-shrink-0">warning</span>
                  <p className="text-xs text-[#8B949E]" style={{ fontFamily: "Inter" }}>
                    <span className="text-red-400 font-semibold">Notice:</span> Upon termination, your right to use the Service will cease immediately. If you wish to terminate your account, you may simply discontinue using the Service or delete your enterprise profile from the settings menu.
                  </p>
                </div>
              </div>
            </div>

            {/* Legal Inquiry */}
            <div className="col-span-1 bg-[#161B22] border border-[#21262d] rounded-xl p-5 flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-3">
                <span className="material-symbols-outlined text-primary text-[24px]">help_outline</span>
              </div>
              <p className="text-sm font-semibold text-white mb-2" style={{ fontFamily: "Hanken Grotesk" }}>Legal Inquiry?</p>
              <p className="text-xs text-[#8B949E] mb-4" style={{ fontFamily: "Inter" }}>Our legal team is available for enterprise-level compliance questions.</p>
              <button className="text-sm text-primary hover:underline font-medium" style={{ fontFamily: "Inter" }}>
                Contact Legal
              </button>
            </div>
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="border-t border-[#21262d] py-6 px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <p className="text-xs text-[#8B949E]" style={{ fontFamily: "Inter" }}>
            © 2023 SecureNominee Enterprise Systems. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Cookie Policy", "SLA Agreement", "Security Portal"].map((link) => (
              <Link key={link} href="#" className="text-xs text-[#8B949E] hover:text-white transition-colors" style={{ fontFamily: "Inter" }}>
                {link}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
