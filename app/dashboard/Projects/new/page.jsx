
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    ArrowLeft,
    Plus,
    LoaderCircle,
} from "lucide-react";

const initialForm = {
    title: "",
    slug: "",
    description: "",
    category: "Full Stack",
    techStack: "",
    image: "",
    github: "",
    live: "",
    featured: false,
};

export default function NewProjectPage() {
    const router = useRouter();

    const [form, setForm] = useState(initialForm);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    function handleChange(event) {
        const { name, value, type, checked } = event.target;

        setForm((current) => ({
            ...current,
            [name]: type === "checkbox" ? checked : value,
            ...(name === "title"
                ? {
                    slug: value
                        .toLowerCase()
                        .trim()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/^-|-$/g, ""),
                }
                : {}),
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        setLoading(true);
        setError("");
        setSuccess("");

        try {
            const payload = {
                ...form,
                techStack: form.techStack
                    .split(",")
                    .map((tech) => tech.trim())
                    .filter(Boolean),
                github: form.github.trim(),
                live: form.live.trim(),
            };

            //   const response = await fetch("/api/projects", {
            //     method: "POST",
            //     headers: {
            //       "Content-Type": "application/json",
            //     },
            //     body: JSON.stringify(payload),
            //   });

            //   const data = await response.json();

            const response = await fetch("/api/project", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });

            const raw = await response.text();

            console.log("API status:", response.status);
            console.log("API response:", raw);

            let data;

            try {
                data = JSON.parse(raw);
            } catch {
                throw new Error(
                    `API returned HTML instead of JSON (HTTP ${response.status}). Check the browser console.`
                );
            }

            if (!response.ok || data.success === false) {
                throw new Error(data.message || "Failed to create project.");
            }

            setSuccess("Project created successfully!");
            router.push("/dashboard/projects");
            router.refresh();


            if (!response.ok || data.success === false) {
                throw new Error(
                    data.message || "Failed to create project."
                );
            }

            setSuccess("Project created successfully!");

            router.push("/dashboard/projects");
            router.refresh();
        } catch (err) {
            setError(err.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    }

    const inputClass =
        "mt-2 w-full rounded-lg border border-[#263342] bg-[#0D151E] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-500";

    const labelClass = "text-sm font-medium text-slate-300";

    return (
        <main className="min-h-screen bg-[#070C11] p-5 text-white sm:p-8 md:ml-[270px]">
            <Link
                href="/dashboard/projects"
                className="mb-6 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
            >
                <ArrowLeft size={17} />
                Back to Projects
            </Link>

            <header className="mb-8">
                <h1 className="text-3xl font-semibold tracking-tight">
                    Add Project
                </h1>
                <p className="mt-2 text-sm text-slate-400">
                    Add a new project to your VishishtLabs portfolio.
                </p>
            </header>

            <form
                onSubmit={handleSubmit}
                className="max-w-4xl space-y-6 rounded-xl border border-[#1B2733] bg-[#0A1118] p-5 sm:p-8"
            >
                {/* Basic information */}
                <section>
                    <h2 className="text-lg font-semibold">
                        Basic Information
                    </h2>

                    <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                            <label className={labelClass} htmlFor="title">
                                Project Title *
                            </label>
                            <input
                                id="title"
                                name="title"
                                value={form.title}
                                onChange={handleChange}
                                placeholder="e.g. GetMeAVape"
                                className={inputClass}
                                required
                            />
                        </div>

                        <div>
                            <label className={labelClass} htmlFor="slug">
                                Slug *
                            </label>
                            <input
                                id="slug"
                                name="slug"
                                value={form.slug}
                                onChange={handleChange}
                                placeholder="getmeavape"
                                className={inputClass}
                                required
                            />
                        </div>

                        <div className="sm:col-span-2">
                            <label className={labelClass} htmlFor="description">
                                Description *
                            </label>
                            <textarea
                                id="description"
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                placeholder="Describe what this project does..."
                                rows={4}
                                className={inputClass}
                                required
                            />
                        </div>

                        <div>
                            <label className={labelClass} htmlFor="category">
                                Category *
                            </label>
                            <select
                                id="category"
                                name="category"
                                value={form.category}
                                onChange={handleChange}
                                className={inputClass}
                                required
                            >
                                <option>Full Stack</option>
                                <option>Frontend</option>
                                <option>Backend</option>
                                <option>Web App</option>
                                <option>Client Work</option>
                                <option>Portfolio</option>
                                <option>DevOps</option>
                            </select>
                        </div>


                        <div>
                            <label className={labelClass} htmlFor="year">
                                Project Year *
                            </label>

                            <input
                                id="year"
                                name="year"
                                type="number"
                                min="2000"
                                max="2100"
                                value={form.year}
                                onChange={handleChange}
                                className={inputClass}
                                required
                            />
                        </div>


                        <div>
                            <label className={labelClass} htmlFor="techStack">
                                Tech Stack *
                            </label>
                            <input
                                id="techStack"
                                name="techStack"
                                value={form.techStack}
                                onChange={handleChange}
                                placeholder="Next.js, MongoDB, Razorpay"
                                className={inputClass}
                                required
                            />
                            <p className="mt-2 text-xs text-slate-500">
                                Separate technologies with commas.
                            </p>
                        </div>
                    </div>
                </section>

                <div className="border-t border-[#1B2733]" />

                {/* Links and image */}
                <section>
                    <h2 className="text-lg font-semibold">
                        Media & Links
                    </h2>

                    <div className="mt-5 space-y-5">
                        <div>
                            <label className={labelClass} htmlFor="image">
                                Project Image Path *
                            </label>
                            <input
                                id="image"
                                name="image"
                                value={form.image}
                                onChange={handleChange}
                                placeholder="/projects/getmeavape.png"
                                className={inputClass}
                                required
                            />
                        </div>

                        <div>
                            <label className={labelClass} htmlFor="github">
                                GitHub URL
                            </label>
                            <input
                                id="github"
                                name="github"
                                type="url"
                                value={form.github}
                                onChange={handleChange}
                                placeholder="https://github.com/username/project"
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className={labelClass} htmlFor="live">
                                Live Demo URL
                            </label>
                            <input
                                id="live"
                                name="live"
                                type="url"
                                value={form.live}
                                onChange={handleChange}
                                placeholder="https://example.com"
                                className={inputClass}
                            />
                        </div>
                    </div>
                </section>

                <div className="border-t border-[#1B2733]" />

                {/* Featured toggle */}
                <section className="flex items-start gap-3 rounded-xl border border-[#263342] bg-[#0D151E] p-4">
                    <input
                        id="featured"
                        name="featured"
                        type="checkbox"
                        checked={form.featured}
                        onChange={handleChange}
                        className="mt-1 h-4 w-4 accent-blue-500"
                    />

                    <div>
                        <label
                            htmlFor="featured"
                            className="cursor-pointer text-sm font-medium text-white"
                        >
                            Feature this project
                        </label>
                        <p className="mt-1 text-xs leading-5 text-slate-400">
                            Mark this project as featured on your public portfolio.
                        </p>
                    </div>
                </section>

                {/* Feedback */}
                {error && (
                    <p role="alert" className="text-sm text-red-400">
                        {error}
                    </p>
                )}

                {success && (
                    <p role="status" className="text-sm text-emerald-400">
                        {success}
                    </p>
                )}

                {/* Actions */}
                <div className="flex flex-wrap justify-end gap-3">
                    <Link
                        href="/dashboard/projects"
                        className="rounded-lg border border-[#263342] px-5 py-3 text-sm text-slate-300 transition hover:bg-white/5"
                    >
                        Cancel
                    </Link>

                    <button
                        type="submit"
                        disabled={loading}
                        className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {loading ? (
                            <>
                                <LoaderCircle
                                    size={17}
                                    className="animate-spin"
                                />
                                Saving...
                            </>
                        ) : (
                            <>
                                <Plus size={17} />
                                Create Project
                            </>
                        )}
                    </button>
                </div>
            </form>
        </main>
    );
}
