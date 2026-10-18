
import {
  Folder,
  Layers,
  Mail,
  ChartNoAxesColumnIncreasing,
  TrendingUp,
} from "lucide-react";

const iconMap = {
  projects: Folder,
  skills: Layers,
  messages: Mail,
  visits: ChartNoAxesColumnIncreasing,
};

const colorMap = {
  projects: {
    icon: "text-violet-400",
    background: "bg-violet-500/10",
    border: "border-violet-500/20",
  },
  skills: {
    icon: "text-sky-400",
    background: "bg-sky-500/10",
    border: "border-sky-500/20",
  },
  messages: {
    icon: "text-red-400",
    background: "bg-red-500/10",
    border: "border-red-500/20",
  },
  visits: {
    icon: "text-emerald-400",
    background: "bg-emerald-500/10",
    border: "border-emerald-500/20",
  },
};

export default function StatCard({
  type,
  value,
  label,
  change,
}) {
  const Icon = iconMap[type];
  const colors = colorMap[type];

  return (
    <article className="flex min-w-0 items-center gap-4 rounded-xl border border-[#1B2733] bg-gradient-to-br from-[#0D151E] to-[#0A1017] p-4 sm:p-5">
      <div
        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full border ${colors.border} ${colors.background}`}
      >
        <Icon
          size={27}
          strokeWidth={1.8}
          className={colors.icon}
        />
      </div>

      <div className="min-w-0">
        <p className="text-2xl font-semibold tracking-tight text-white">
          {value}
        </p>

        <p className="mt-0.5 text-sm text-slate-300">
          {label}
        </p>

        <p className="mt-2 flex items-center gap-1 text-xs font-medium text-emerald-400">
          <TrendingUp size={14} />
          {change}
        </p>
      </div>
    </article>
  );
}
