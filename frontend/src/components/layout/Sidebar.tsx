"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Dashboard", icon: "dashboard", href: "/dashboard" },
  { label: "Nominees", icon: "group", href: "/nominees" },
  { label: "Partner Access", icon: "share", href: "/partner-access" },
  { label: "Settings", icon: "settings", href: "/settings" },
];

const bottomItems = [
  { label: "Help Center", icon: "help_outline", href: "#" },
  { label: "Logout", icon: "logout", href: "/login" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-[260px] bg-[#0d1117] border-r border-[#21262d] flex flex-col z-40">
      {/* Brand */}
      <div className="px-6 py-5 border-b border-[#21262d]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-white text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              shield_lock
            </span>
          </div>
          <div>
            <p className="font-semibold text-white text-sm leading-tight" style={{ fontFamily: "Hanken Grotesk" }}>
              SecureNominee
            </p>
            <p className="text-[10px] text-[#8B949E] font-mono uppercase tracking-wider">Enterprise Admin</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                active
                  ? "bg-primary/20 text-white font-medium"
                  : "text-[#8B949E] hover:bg-[#161B22] hover:text-white"
              }`}
            >
              <span
                className="material-symbols-outlined text-[20px]"
                style={{ fontVariationSettings: active ? "'FILL' 1" : "'FILL' 0" }}
              >
                {item.icon}
              </span>
              <span style={{ fontFamily: active ? "Hanken Grotesk" : "Inter" }}>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="px-3 py-4 border-t border-[#21262d] space-y-1">
        {bottomItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-[#8B949E] hover:bg-[#161B22] hover:text-white transition-all"
          >
            <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
            <span style={{ fontFamily: "Inter" }}>{item.label}</span>
          </Link>
        ))}
      </div>
    </aside>
  );
}
