
import Link from "next/link";
import {
  Plus,
  Layers,
  Mail,
  BookOpen,
  ArrowUpRight,
} from "lucide-react";

const actions = [
  {
    title: "Add Project",
    description: "Create new project",
    href: "/dashboard/projects/new",
    icon: Plus,
    color: "text-sky-400",
    background: "bg-sky-500/15",
  },
  {
    title: "Add Skill",
    description: "Update your skills",
    href: "/dashboard/skills",
    icon: Layers,
    color: "text-purple-400",
    background: "bg-purple-500/15",
  },
  {
    title: "View Messages",
    description: "Check contact form",
    href: "/dashboard/messages",
    icon: Mail,
    color: "text-red-400",
    background: "bg-red-500/15",
  },
  {
    title: "Open Cheat Sheets",
    description: "Quick references",
    href: "/dashboard/cheat-sheets",
    icon: BookOpen,
    color: "text-amber-400",
    background: "bg-amber-500/15",
  },
];

export default function QuickActions() {
  return (
    <section className="rounded-xl border border-[#1B2733] bg-[#0A1118] p-4 sm:p-5">
      <h2 className="mb-5 text-lg font-semibold text-white">
        Quick Actions
      </h2>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <Link
              href={action.href}
              key={action.title}
              className="group flex min-w-0 items-center gap-3 rounded-xl border border-[#202D3A] bg-[#0D151E] p-3 transition duration-200 hover:border-blue-500/40 hover:bg-[#111D2A]"
            >
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${action.background} ${action.color}`}
              >
                <Icon size={23} strokeWidth={1.8} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-white">
                  {action.title}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  {action.description}
                </p>
              </div>

              <ArrowUpRight
                size={15}
                className="shrink-0 text-slate-600 transition group-hover:text-sky-400"
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
