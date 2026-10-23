
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Pencil,
  ExternalLink,
  Trash2,
  ArrowRight,
  Plus,
} from "lucide-react";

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

function getProjectStatus(project) {
  // Your schema has a featured boolean, not a status field.
  return project.featured ? "Featured" : "Active";
}

function getEditSlug(project) {
  // Use the actual database slug rather than generating one from the title.
  return project.slug || String(project._id);
}

export default function RecentProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [notice, setNotice] = useState("");

  const fetchProjects = useCallback(async () => {
    try {
      setError("");

      const response = await fetch("/api/project", {
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to load projects.");
      }

      // Show the most recently ordered projects first.
      setProjects(
        [...(data.projects || [])]
          .sort((a, b) => Number(a.order ?? 0) - Number(b.order ?? 0))
          .slice(0, 5)
      );
    } catch (err) {
      setError(err.message || "Something went wrong loading projects.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  async function handleDelete(project) {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete "${project.title}"?`
    );

    if (!confirmed) return;

    setDeletingId(String(project._id));
    setNotice("");
    setError("");

    try {
      const response = await fetch(`/api/project/${project._id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to delete project.");
      }

      // Remove it from the UI only after the API confirms deletion.
      setProjects((current) =>
        current.filter((item) => String(item._id) !== String(project._id))
      );

      setNotice(`"${project.title}" was deleted successfully.`);
    } catch (err) {
      setError(err.message || "Failed to delete project.");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <section className="min-w-0 rounded-xl border border-[#1B2733] bg-[#0A1118] p-4 sm:p-5">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-white">
          Recent Projects
        </h2>

        <div className="flex items-center gap-4">
          <Link
            href="/dashboard/Projects"
            className="flex items-center gap-2 text-sm text-sky-400 transition hover:text-sky-300"
          >
            View All
            <ArrowRight size={16} />
          </Link>

          <Link
            href="/dashboard/Projects/new"
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-blue-500"
          >
            <Plus size={17} />
            Add Project
          </Link>
        </div>
      </div>

      {notice && (
        <p role="status" className="mb-4 text-sm text-emerald-400">
          {notice}
        </p>
      )}

      {error && (
        <div className="mb-4 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300">
          <p>{error}</p>
          <button
            type="button"
            onClick={fetchProjects}
            className="mt-2 underline underline-offset-4 hover:text-white"
          >
            Try again
          </button>
        </div>
      )}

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
            {loading ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-3 py-10 text-center text-sm text-slate-400"
                >
                  Loading projects...
                </td>
              </tr>
            ) : projects.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-3 py-10 text-center text-sm text-slate-400"
                >
                  No projects found. Add your first project to get started.
                </td>
              </tr>
            ) : (
              projects.map((project, index) => {
                const status = getProjectStatus(project);
                const category = project.category || "Web App";
                const categoryColor =
                  categoryColors[category] ||
                  "bg-slate-500/15 text-slate-300";

                const statusColor =
                  statusColors[status] ||
                  "bg-slate-500/15 text-slate-300";

                return (
                  <tr
                    key={project._id}
                    className="border-b border-[#1B2733]/80 transition hover:bg-white/[0.025]"
                  >
                    <td className="px-3 py-3 text-sm text-white">
                      {String(index + 1).padStart(2, "0")}
                    </td>

                    <td className="px-3 py-2">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={`${project.title} thumbnail`}
                          className="h-10 w-16 rounded-md border border-[#273443] object-cover"
                          onError={(event) => {
                            event.currentTarget.style.visibility = "hidden";
                          }}
                        />
                      ) : (
                        <div className="h-10 w-16 rounded-md border border-[#273443] bg-[#111923]" />
                      )}
                    </td>

                    <td className="px-3 py-3">
                      <p className="whitespace-nowrap text-sm font-medium text-white">
                        {project.title}
                      </p>
                      <p className="mt-1 max-w-[220px] truncate text-xs text-slate-400">
                        {project.description || "No description"}
                      </p>
                    </td>

                    <td className="px-3 py-3">
                      <span
                        className={`whitespace-nowrap rounded-lg px-2 py-1 text-xs ${categoryColor}`}
                      >
                        {category}
                      </span>
                    </td>

                    <td className="px-3 py-3">
                      <span
                        className={`whitespace-nowrap rounded-lg px-2 py-1 text-xs ${statusColor}`}
                      >
                        {status}
                      </span>
                    </td>

                    <td className="px-3 py-3">
                      <div className="flex items-center justify-center gap-3">
                        <Link
                          href={`/dashboard/Projects/${project._id}/edit`}
                          title={`Edit ${project.title}`}
                          aria-label={`Edit ${project.title}`}
                          className="text-slate-300 transition hover:text-sky-400"
                        >
                          <Pencil size={16} />
                        </Link>

                        <Link
                          href={`/project/${encodeURIComponent(project.slug || "")}`}
                          title={`View ${project.title}`}
                          aria-label={`View ${project.title}`}
                          className="text-slate-300 transition hover:text-sky-400"
                        >
                          <ExternalLink size={16} />
                        </Link>

                        <button
                          type="button"
                          title={`Delete ${project.title}`}
                          aria-label={`Delete ${project.title}`}
                          disabled={deletingId === String(project._id)}
                          onClick={() => handleDelete(project)}
                          className="text-slate-300 transition hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
