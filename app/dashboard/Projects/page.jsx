
"use client";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Link from "next/link";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  ExternalLink,
  Star,
  LoaderCircle,
  FolderKanban,
  RefreshCw,
} from "lucide-react";



export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchProjects() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/project");
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to load projects.");
      }

      setProjects(data.projects);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }
  const [deletingId, setDeletingId] = useState(null);
  const [deleteError, setDeleteError] = useState("");

  
async function handleDelete(projectId) {
  const confirmed = window.confirm(
    "Are you sure you want to delete this project?"
  );

  if (!confirmed) return;

  setDeletingId(projectId);

  try {
    const res = await fetch(`/api/project/${projectId}`, {
      method: "DELETE",
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(
        data.message || "Failed to delete project."
      );
    }

    // Remove the deleted project from the UI.
    setProjects((previous) =>
      previous.filter(
        (project) => project._id !== projectId
      )
    );

    toast.success("Project deleted successfully! 🗑️");
  } catch (error) {
    toast.error(error.message || "Failed to delete project.");
  } finally {
    setDeletingId(null);
  }
}



  useEffect(() => {
    fetchProjects();
  }, []);

  const filteredProjects = projects.filter((project) => {
    const query = search.toLowerCase();

    return (
      project.title?.toLowerCase().includes(query) ||
      project.category?.toLowerCase().includes(query) ||
      project.slug?.toLowerCase().includes(query)
    );
  });

  return (
    <main className="min-h-screen bg-[#070C11] p-5 text-white sm:p-8 md:ml-[270px]">
      {/* Header */}
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-sm text-slate-500">
            Dashboard / Projects
          </p>

          <h1 className="text-3xl font-semibold tracking-tight">
            Projects
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            Manage the projects displayed on your portfolio.
          </p>
        </div>

        <Link
          href="/dashboard/Projects/new"
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium transition hover:bg-blue-500"
        >
          <Plus size={18} />
          Add Project
        </Link>
      </header>

      {/* Summary cards */}
      <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Stat
          label="Total Projects"
          value={projects.length}
          icon={<FolderKanban size={21} />}
        />

        <Stat
          label="Featured Projects"
          value={projects.filter((p) => p.featured).length}
          icon={<Star size={21} />}
        />

        <Stat
          label="Categories"
          value={new Set(projects.map((p) => p.category).filter(Boolean)).size}
          icon={<FolderKanban size={21} />}
        />
      </section>

      {/* Search and refresh */}
      <section className="rounded-xl border border-[#1B2733] bg-[#0A1118]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1B2733] p-4">
          <div className="relative min-w-[200px] flex-1 sm:max-w-sm">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
            />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search projects..."
              aria-label="Search projects"
              className="w-full rounded-lg border border-[#263342] bg-[#0D151E] py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <button
            type="button"
            onClick={fetchProjects}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg border border-[#263342] px-3 py-2.5 text-sm text-slate-300 transition hover:bg-white/5 disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex items-center justify-center gap-3 p-12 text-slate-400">
            <LoaderCircle size={20} className="animate-spin" />
            Loading projects...
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="p-10 text-center">
            <p className="text-sm text-red-400">{error}</p>

            <button
              type="button"
              onClick={fetchProjects}
              className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm hover:bg-blue-500"
            >
              Try again
            </button>
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && filteredProjects.length === 0 && (
          <div className="p-12 text-center">
            <FolderKanban
              size={32}
              className="mx-auto mb-3 text-slate-500"
            />

            <p className="text-sm text-slate-300">
              {projects.length === 0
                ? "No projects found in your database."
                : "No projects match your search."}
            </p>
          </div>
        )}

        {/* Projects table */}
        {!loading && !error && filteredProjects.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <thead>
                <tr className="border-b border-[#1B2733] bg-[#0D151E] text-xs text-slate-400">
                  <th className="px-5 py-4 font-medium">Project</th>
                  <th className="px-4 py-4 font-medium">Category</th>
                  <th className="px-4 py-4 font-medium">Featured</th>
                  <th className="px-4 py-4 font-medium">Status</th>
                  <th className="px-5 py-4 text-right font-medium">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredProjects.map((project) => (
                  <tr
                    key={project._id}
                    className="border-b border-[#1B2733]/70 transition hover:bg-white/[0.025]"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#263342] bg-[#111C29]">
                          {project.image ? (
                            <img
                              src={project.image}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <FolderKanban
                              size={20}
                              className="text-slate-500"
                            />
                          )}
                        </div>

                        <div>
                          <p className="text-sm font-medium text-white">
                            {project.title}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {project.slug}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4">
                      <span className="rounded-lg bg-sky-500/10 px-2.5 py-1.5 text-xs text-sky-300">
                        {project.category || "Uncategorized"}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      {project.featured ? (
                        <span className="inline-flex items-center gap-1.5 text-xs text-amber-300">
                          <Star size={14} fill="currentColor" />
                          Featured
                        </span>
                      ) : (
                        <span className="text-xs text-slate-500">
                          Standard
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-4">
                      <span className="rounded-lg bg-emerald-500/10 px-2.5 py-1.5 text-xs text-emerald-300">
                        {project.status || "Active"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-3">
                        <Link
                          href={`/dashboard/Projects/${project._id}/edit`}
                          className="inline-flex items-center gap-2 rounded-lg border border-[#333] px-4 py-2 text-sm text-white transition hover:bg-white/10"
                        >
                          <Pencil size={16} />
                          Edit Project
                        </Link>

                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noreferrer"
                            title="Open live project"
                            className="text-slate-400 transition hover:text-sky-400"
                          >
                            <ExternalLink size={17} />
                          </a>
                        )}

                        <button
                          type="button"
                          onClick={() => handleDelete(project._id)}
                          disabled={deletingId === project._id}
                          className="inline-flex items-center gap-2 rounded-lg border border-red-900/60 px-4 py-2 text-sm text-red-400 transition hover:bg-red-950/40 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {deletingId === project._id ? (
                            <>
                              <LoaderCircle size={16} className="animate-spin" />
                              Deleting...
                            </>
                          ) : (
                            <>
                              <Trash2 size={16} />
                              Delete
                            </>
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

function Stat({ label, value, icon }) {
  return (
    <article className="flex items-center gap-4 rounded-xl border border-[#1B2733] bg-[#0A1118] p-5">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-sky-400">
        {icon}
      </div>

      <div>
        <p className="text-2xl font-semibold">{value}</p>
        <p className="mt-1 text-sm text-slate-400">{label}</p>
      </div>
    </article>
  );
}
