
"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { upload } from "@imagekit/next";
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
    techStack: [],
    image: "",
    github: "",
    live: "",
    featured: false,
};
const techOptions = [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "Tailwind CSS",
    "Bootstrap",
    "Python",
    "Java",
    "C++",
    "MongoDB",
    "MySQL",
    "PostgreSQL",
    "Redis",
    "Mongoose",
    "Prisma",
    "NextAuth.js",
    "JWT",
    "REST API",
    "Docker",
    "Kubernetes",
    "AWS",
    "Azure",
    "Google Cloud",
    "Linux",
    "Git",
    "GitHub Actions",
    "Nginx",
    "Vercel",
    "Netlify",
    "Razorpay",
    "GSAP",
    "Framer Motion",
];

export default function NewProjectPage() {
    const router = useRouter();

    const [form, setForm] = useState(initialForm);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [customTech, setCustomTech] = useState("");
    const [selectedTechOption, setSelectedTechOption] = useState("");

    const [selectedImage, setSelectedImage] = useState(null);
    const [imagePreview, setImagePreview] = useState("");
    const [uploadProgress, setUploadProgress] = useState(0);


    useEffect(() => {
        if (!selectedImage) {
            setImagePreview("");
            return;
        }

        const previewUrl = URL.createObjectURL(selectedImage);
        setImagePreview(previewUrl);

        return () => URL.revokeObjectURL(previewUrl);
    }, [selectedImage]);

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

    function addTech(technology) {
        const tech = technology.trim();

        if (!tech) return;

        setForm((current) => {
            const exists = current.techStack.some(
                (item) => item.toLowerCase() === tech.toLowerCase()
            );

            if (exists) return current;

            return {
                ...current,
                techStack: [...current.techStack, tech],
            };
        });

        setCustomTech("");
        setSelectedTechOption("");
    }

    function removeTech(technology) {
        setForm((current) => ({
            ...current,
            techStack: current.techStack.filter(
                (item) => item !== technology
            ),
        }));
    }


    async function handleSubmit(event) {
        event.preventDefault();

        setLoading(true);
        setError("");
        setSuccess("");
        setUploadProgress(0);
        if (form.techStack.length === 0) {
            setError("Please select at least one technology.");
            setLoading(false);
            return;
        }

        try {
            if (!selectedImage) {
                throw new Error("Please select a project image.");
            }

            // 1. Request temporary upload credentials
            const authResponse = await fetch("/api/upload-auth");

            const authData = await authResponse.json();

            if (!authResponse.ok) {
                throw new Error(
                    authData.message || "Upload authorization failed."
                );
            }

            // 2. Upload the image directly to ImageKit
            const uploadedImage = await upload({
                file: selectedImage,
                fileName: selectedImage.name,
                folder: "/vishishtlabs/projects",
                useUniqueFileName: true,
                token: authData.token,
                expire: authData.expire,
                signature: authData.signature,
                publicKey: authData.publicKey,

                onProgress: (event) => {
                    if (event.total > 0) {
                        setUploadProgress(
                            Math.round((event.loaded / event.total) * 100)
                        );
                    }
                },
            });

            if (!uploadedImage.url) {
                throw new Error("ImageKit did not return an image URL.");
            }

            // 3. Build your existing project payload
            const payload = {
                ...form,
                year: Number(form.year),
                image: uploadedImage.url,
                techStack: form.techStack,
                github: form.github.trim(),
                live: form.live.trim(),
            };

            // 4. Save project data in MongoDB through your existing API
            const response = await fetch("/api/project", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });

            const data = await response.json();

            if (!response.ok || data.success === false) {
                throw new Error(
                    data.message || "Failed to create project."
                );
            }

            setSuccess("Project created successfully!");
            router.push("/dashboard/Projects");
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
                href="/dashboard/Projects"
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



                        <div className="sm:col-span-2">
                            <label className={labelClass} htmlFor="techStack">
                                Tech Stack *
                            </label>

                            {/* Select a predefined technology */}
                            <select
                                id="techStack"
                                value={selectedTechOption}
                                onChange={(event) => addTech(event.target.value)}
                                className={inputClass}
                            >
                                <option value="">Select a technology to add...</option>

                                {techOptions
                                    .filter(
                                        (tech) =>
                                            !form.techStack.some(
                                                (selected) =>
                                                    selected.toLowerCase() === tech.toLowerCase()
                                            )
                                    )
                                    .map((tech) => (
                                        <option key={tech} value={tech}>
                                            {tech}
                                        </option>
                                    ))}
                            </select>

                            {/* Add a custom technology */}
                            <div className="mt-3 flex gap-2">
                                <input
                                    type="text"
                                    value={customTech}
                                    onChange={(event) => setCustomTech(event.target.value)}
                                    onKeyDown={(event) => {
                                        if (event.key === "Enter") {
                                            event.preventDefault();
                                            addTech(customTech);
                                        }
                                    }}
                                    placeholder="Or type your own, e.g. Terraform"
                                    className={inputClass}
                                />

                                <button
                                    type="button"
                                    onClick={() => addTech(customTech)}
                                    disabled={!customTech.trim()}
                                    className="shrink-0 rounded-lg border border-[#263342] px-4 text-sm text-white transition hover:bg-white/5 disabled:opacity-40"
                                >
                                    Add
                                </button>
                            </div>

                            {/* Selected technology chips */}
                            <div className="mt-4 flex flex-wrap gap-2">
                                {form.techStack.map((tech) => (
                                    <span
                                        key={tech}
                                        className="inline-flex items-center gap-2 rounded-lg border border-blue-500/30 bg-blue-500/10 px-3 py-2 text-sm text-blue-300"
                                    >
                                        {tech}

                                        <button
                                            type="button"
                                            onClick={() => removeTech(tech)}
                                            aria-label={`Remove ${tech}`}
                                            className="text-blue-300 transition hover:text-white"
                                        >
                                            ×
                                        </button>
                                    </span>
                                ))}
                            </div>

                            <p className="mt-2 text-xs text-slate-500">
                                Select technologies or add your own. You can choose multiple.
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
                                Project Image *
                            </label>

                            <input
                                id="image"
                                type="file"
                                accept="image/png,image/jpeg,image/webp"
                                onChange={(event) => {
                                    const file = event.target.files?.[0];

                                    if (!file) return;

                                    if (file.size > 5 * 1024 * 1024) {
                                        setError("Image must be 5 MB or smaller.");
                                        event.target.value = "";
                                        setSelectedImage(null);
                                        return;
                                    }

                                    setError("");
                                    setSelectedImage(file);
                                }}
                                className={`${inputClass} file:mr-4 file:rounded-md file:border-0 file:bg-blue-600 file:px-3 file:py-2`}
                                required
                            />

                            <p className="mt-2 text-xs text-slate-500">
                                PNG, JPG, or WebP. Maximum size: 5 MB.
                            </p>

                            {imagePreview && (
                                <div className="mt-4">
                                    <p className="mb-2 text-sm text-slate-400">
                                        Image preview
                                    </p>

                                    <img
                                        src={imagePreview}
                                        alt="Selected project preview"
                                        className="h-48 w-full rounded-lg border border-[#263342] object-cover"
                                    />
                                </div>
                            )}

                            {uploadProgress > 0 && uploadProgress < 100 && (
                                <p className="mt-2 text-sm text-blue-400">
                                    Uploading: {uploadProgress}%
                                </p>
                            )}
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
