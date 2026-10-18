
"use client";

import Link from "next/link";
import {
  Pencil,
  ExternalLink,
  Trash2,
  ArrowRight,
  Plus,
} from "lucide-react";

const projects = [
  {
    id: "01",
    title: "GetMeAVape",
    description: "Crowdfunding platform with Razorpay",
    category: "Full Stack",
    status: "Featured",
    image: "/projects/getmeavape.png",
  },
  {
    id: "02",
    title: "TinyTrail",
    description: "URL shortener with analytics",
    category: "Web App",
    status: "Active",
    image: "/projects/tinytrail.png",
  },
  {
    id: "03",
    title: "Velezza Salon",
    description: "Client website (static)",
    category: "Client Work",
    status: "Active",
    image: "/projects/velezza.png",
  },
  {
    id: "04",
    title: "GrowthForge",
    description: "Progress tracker app",
    category: "Web App",
    status: "Draft",
    image: "/projects/growthforge.png",
  },
  {
    id: "05",
    title: "VishishtLabs",
    description: "Portfolio website",
    category: "Portfolio",
    status: "Active",
    image: "/projects/vishishtlabs.png",
  },
];

const categoryColors = {
  "Full Stack": "bg-slate-700/70 text-slate-100",
  "Web App": "bg-sky-500/15 text-sky-300",
  "Client Work": "bg-purple-500/15 text-purple-300",
  Portfolio: "bg-pink-500/15 text-pink-300",
};

const statusColors = {
  Featured: "bg-emerald-500/15 text-emerald-300",
  Active: "bg-emerald-500/15 text-emerald-300",
  Draft: "bg-amber-500/15 text-amber-300",
};

export default function RecentProjects() {
  return (
    <section className="min-w-0 rounded-xl border border-[#1B2733] bg-[#0A1118] p-4 sm:p-5">
      {/* Section header */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-white">
          Recent Projects
        </h2>

        <div className="flex items-center gap-4">
          <Link
            href="/dashboard/projects"
            className="flex items-center gap-2 text-sm text-sky-400 transition hover:text-sky-300"
          >
            View All
            <ArrowRight size={16} />
          </Link>

          <Link
            href="/dashboard/projects/new"
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-blue-500"
          >
            <Plus size={17} />
            Add Project
          </Link>
        </div>
      </div>

      {/* Responsive table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <thead>
            <tr className="border-y border-[#1B2733] bg-[#0D151E] text-xs text-slate-300">
              <th className="px-3 py-3 font-medium">#</th>
              <th className="px-3 py-3 font-medium">Thumbnail</th>
              <th className="px-3 py-3 font-medium">Title</th>
              <th className="px-3 py-3 font-medium">Category</th>
              <th className="px-3 py-3 font-medium">Status</th>
              <th className="px-3 py-3 text-center font-medium">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {projects.map((project) => (
              <tr
                key={project.id}
                className="border-b border-[#1B2733]/80 transition hover:bg-white/[0.025]"
              >
                <td className="px-3 py-3 text-sm text-white">
                  {project.id}
                </td>

                <td className="px-3 py-2">
                  <img
                    src={project.image}
                    alt={`${project.title} thumbnail`}
                    className="h-10 w-16 rounded-md border border-[#273443] object-cover"
                    onError={(event) => {
                      event.currentTarget.style.visibility = "hidden";
                    }}
                  />
                </td>

                <td className="px-3 py-3">
                  <p className="whitespace-nowrap text-sm font-medium text-white">
                    {project.title}
                  </p>
                  <p className="mt-1 max-w-[220px] truncate text-xs text-slate-400">
                    {project.description}
                  </p>
                </td>

                <td className="px-3 py-3">
                  <span
                    className={`whitespace-nowrap rounded-lg px-2 py-1 text-xs ${
                      categoryColors[project.category]
                    }`}
                  >
                    {project.category}
                  </span>
                </td>

                <td className="px-3 py-3">
                  <span
                    className={`whitespace-nowrap rounded-lg px-2 py-1 text-xs ${
                      statusColors[project.status]
                    }`}
                  >
                    {project.status}
                  </span>
                </td>

                <td className="px-3 py-3">
                  <div className="flex items-center justify-center gap-3">
                    <Link
                      href={`/dashboard/projects/${project.title === "VishishtLabs" ? "vishishtlabs" : project.title.toLowerCase().replaceAll(" ", "-")}/edit`}
                      title={`Edit ${project.title}`}
                      aria-label={`Edit ${project.title}`}
                      className="text-slate-300 hover:text-sky-400"
                    >
                      <Pencil size={16} />
                    </Link>

                    <Link
                      href="/dashboard/projects"
                      title={`View ${project.title}`}
                      aria-label={`View ${project.title}`}
                      className="text-slate-300 hover:text-sky-400"
                    >
                      <ExternalLink size={16} />
                    </Link>

                    <button
                      type="button"
                      title="Delete project (API integration pending)"
                      aria-label={`Delete ${project.title}`}
                      onClick={() =>
                        window.confirm(
                          `Delete functionality for ${project.title} will be connected to the backend next.`
                        )
                      }
                      className="text-slate-300 hover:text-red-400"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
