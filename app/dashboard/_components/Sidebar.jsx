
"use client";

import Link from "next/link";
import {
  House,
  Box,
  Layers,
  Mail,
  BookOpen,
} from "lucide-react";
import { useEffect, useState } from "react";

export default function Sidebar() {
  const [messageCount, setMessageCount] = useState(0);

  useEffect(() => {
    async function fetchMessageCount() {
      try {
        const response = await fetch("/api/contact/count", {
          cache: "no-store",
        });

        const data = await response.json();

        if (response.ok && data.success) {
          setMessageCount(data.count);
        }
      } catch (error) {
        console.error(
          "Failed to fetch message count:",
          error
        );
      }
    }

    fetchMessageCount();
  }, []);

  const navigation = [
    { name: "Overview", href: "/dashboard", icon: House },
    { name: "Projects", href: "/dashboard/Projects", icon: Box },
    { name: "Skills", href: "/dashboard/skills", icon: Layers },
    {
      name: "Contact Messages",
      href: "/dashboard/messages",
      icon: Mail,
      badge: messageCount,
    },
    {
      name: "Cheat Sheets",
      href: "/dashboard/cheat-sheets",
      icon: BookOpen,
    },
  ];

  return (
    <aside className="fixed inset-y-0 left-0 z-40 mt-25 hidden w-[270px] flex-col border-r border-[#1B2733] bg-[#0A111A] px-5 py-6 md:flex">
      {/* Brand */}
      <Link href="/dashboard" className="mb-8 px-2">
        <h1 className="!text-[40px] font-bold tracking-tight text-white">
          Vishisht<span className="text-blue-500">Labs</span>
        </h1>

        <p className="mt-1 text-[11px] tracking-[0.22em] text-slate-400">
          DASHBOARD
        </p>
      </Link>

      {/* Navigation */}
      <nav className="flex flex-col gap-2">
        {navigation.map((item, index) => {
          const Icon = item.icon;
          const active = index === 0;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-4 rounded-xl px-3 py-3 transition-colors ${
                active
                  ? "bg-blue-500/20 text-sky-300"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon size={23} strokeWidth={1.7} />

              <span className="flex-1 text-sm">
                {item.name}
              </span>

              {item.badge > 0 && (
                <span className="rounded-full bg-slate-800 px-2 py-1 text-xs text-white">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom quote */}
      <div className="mt-auto rounded-xl border border-[#1B2733] bg-[#0D1722] p-4">
        <p className="text-sm leading-6 text-slate-300">
          “Build. Learn. Ship. Repeat.”
        </p>

        <p className="mt-2 text-xs text-slate-500">
          — Vishisht Goyal
        </p>
      </div>
    </aside>
  );
}
