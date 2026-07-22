"use client";

import { useState } from "react";

interface NavbarProps {
  searchPlaceholder?: string;
}

export default function Navbar({
  searchPlaceholder = "Search enterprise records...",
}: NavbarProps) {
  const [query, setQuery] = useState("");

  const user = {
    name: "Admin User",
    role: "System Lead",
    avatarUrl: "",
  };

  return (
    <header className="h-14 bg-[#0d1117] border-b border-[#21262d] flex items-center px-6 gap-4 sticky top-0 z-30">
      {/* Search */}
      <div className="flex-1 max-w-lg">
        <div className="relative">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#8B949E] text-[18px]">
            search
          </span>

          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`${searchPlaceholder} (⌘K)`}
            className="w-full bg-[#161B22] border border-[#30363d] rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder:text-[#8B949E] focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
            style={{ fontFamily: "Inter" }}
          />
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4 ml-auto">
        <button className="relative text-[#8B949E] hover:text-white transition-colors">
          <span className="material-symbols-outlined text-[22px]">
            notifications
          </span>
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-primary rounded-full" />
        </button>

        <div className="flex items-center gap-3 pl-4 border-l border-[#30363d]">
          <div className="text-right">
            <p
              className="text-sm font-medium text-white leading-tight"
              style={{ fontFamily: "Hanken Grotesk" }}
            >
              {user.name}
            </p>

            <p className="text-[11px] text-[#8B949E] uppercase font-mono tracking-wider">
              {user.role}
            </p>
          </div>

          <div className="w-8 h-8 rounded-full bg-primary/30 flex items-center justify-center overflow-hidden">
            {user.avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.avatarUrl}
                alt={user.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="material-symbols-outlined text-[18px] text-primary">
                person
              </span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}