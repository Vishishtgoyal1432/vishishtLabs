
"use client";

import { useState } from "react";
import {
  Sun,
  Bell,
  ChevronDown,
} from "lucide-react";

export default function Topbar() {
  const [showProfile, setShowProfile] = useState(false);

  return (
    <header className="relative flex h-[66px] items-center justify-end gap-6 border-b border-[#1B2733] px-6 lg:px-8">
      <button
        type="button"
        aria-label="Theme settings"
        className="text-slate-300 transition hover:text-white"
      >
        <Sun size={22} strokeWidth={1.6} />
      </button>

      <button
        type="button"
        aria-label="Notifications"
        className="relative text-slate-300 transition hover:text-white"
      >
        <Bell size={22} strokeWidth={1.6} />
        <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-red-500" />
      </button>

      <div className="relative">
        <button
          type="button"
          onClick={() => setShowProfile(!showProfile)}
          aria-expanded={showProfile}
          className="flex items-center gap-3 text-sm text-white"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-800 font-semibold">
            VG
          </div>

          <span className="hidden sm:block">
            Vishisht Goyal
          </span>

          <ChevronDown size={16} />
        </button>

        {showProfile && (
          <div className="absolute right-0 top-12 z-50 w-44 rounded-xl border border-[#243140] bg-[#101923] p-2 shadow-xl">
            <button
              type="button"
              onClick={() => setShowProfile(false)}
              className="w-full rounded-lg px-3 py-2 text-left text-sm text-slate-300 hover:bg-white/5 hover:text-white"
            >
              Profile
            </button>

            <button
              type="button"
              onClick={() => setShowProfile(false)}
              className="w-full rounded-lg px-3 py-2 text-left text-sm text-slate-300 hover:bg-white/5 hover:text-white"
            >
              Settings
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
