
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { upload } from "@imagekit/next";
import {
  ArrowLeft,
  Save,
  LoaderCircle,
  ImagePlus,
  X,
} from "lucide-react";
const techOptions = [
  "HTML", "CSS", "JavaScript", "TypeScript",
  "React", "Next.js", "Node.js", "Express.js",
  "Tailwind CSS", "Bootstrap", "Python", "Java",
  "MongoDB", "MySQL", "PostgreSQL", "Redis",
  "Mongoose", "Prisma", "NextAuth.js", "JWT",
  "REST API", "Docker", "Kubernetes", "AWS",
  "Azure", "Google Cloud", "Linux", "Git",
  "GitHub Actions", "Nginx", "Vercel", "Netlify",
  "Razorpay", "GSAP", "Framer Motion", "Terraform",
];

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
  year: new Date().getFullYear(),
};


const inputClass =
  "w-full rounded-xl border border-[#292929] bg-[#111] px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-blue-500";

export default function EditProjectPage() {
  const { id } = useParams();
  const router = useRouter();
  const [customTech, setCustomTech] = useState("");
  const [selectedTechOption, setSelectedTechOption] = useState("");

  const [form, setForm] = useState(initialForm);
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");


  function addTech(technology) {
    const tech = technology.trim();
    if (!tech) return;

    setForm((previous) => {
      if (
        previous.techStack.some(
          (item) => item.toLowerCase() === tech.toLowerCase()
        )
      ) {
        return previous;
      }

      return {
        ...previous,
        techStack: [...previous.techStack, tech],
      };
    });

    setCustomTech("");
    setSelectedTechOption("");
  }

  function removeTech(technology) {
    setForm((previous) => ({
      ...previous,
      techStack: previous.techStack.filter(
        (item) => item !== technology
      ),
    }));
  }

  // 1. Fetch the existing project and populate the form.
  useEffect(() => {
    if (!id) return;

    let cancelled = false;

    async function fetchProject() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch(`/api/project/${id}`);
        const data = await res.json();

        if (!res.ok) {
          throw new Error(
            data.message || "Could not load this project."
          );
        }

        const project = data.project ?? data.data ?? data;

        if (!project || !project._id) {
          throw new Error("Project data was not returned.");
        }

        if (cancelled) return;

        setForm({
          title: project.title ?? "",
          slug: project.slug ?? "",
          description: project.description ?? "",
          category: project.category ?? "Full Stack",
          techStack: Array.isArray(project.techStack)
            ? project.techStack
            : typeof project.techStack === "string"
              ? project.techStack
                .split(",")
                .map((item) => item.trim())
                .filter(Boolean)
              : [],
          image: project.image ?? "",
          github: project.github ?? "",
          live: project.live ?? "",
          featured: Boolean(project.featured),
          year: project.year ?? new Date().getFullYear(),
        });
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Failed to load project.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchProject();

    return () => {
      cancelled = true;
    };
  }, [id]);

  // 2. Create and clean up the local image preview.
  useEffect(() => {
    if (!selectedImage) {
      setImagePreview("");
      return;
    }

    const objectUrl = URL.createObjectURL(selectedImage);
    setImagePreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [selectedImage]);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function handleImageChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    const allowedTypes = [
      "image/png",
      "image/jpeg",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Choose a PNG, JPEG, or WebP image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be 5 MB or less.");
      event.target.value = "";
      return;
    }

    setError("");
    setSuccess("");
    setSelectedImage(file);
  }

  // 3. Upload a replacement image only when one is selected.
  async function uploadReplacementImage() {
    const authRes = await fetch("/api/upload-auth");

    if (!authRes.ok) {
      throw new Error("Could not authorize the image upload.");
    }

    const auth = await authRes.json();

    const uploadedImage = await upload({
      file: selectedImage,
      fileName: selectedImage.name,
      folder: "/vishishtlabs/projects",
      useUniqueFileName: true,
      token: auth.token,
      expire: auth.expire,
      signature: auth.signature,
      publicKey: auth.publicKey,
      onProgress: (event) => {
        if (event.total) {
          setUploadProgress(
            Math.round((event.loaded / event.total) * 100)
          );
        }
      },
    });

    if (!uploadedImage?.url) {
      throw new Error("Image upload did not return a URL.");
    }

    return uploadedImage.url;
  }

  // 4. Send the edited fields to your existing PATCH endpoint.
  async function handleSubmit(event) {
    event.preventDefault();

    if (saving) return;

    setSaving(true);
    setError("");
    setSuccess("");
    setUploadProgress(0);

    try {
      let imageUrl = form.image;

      if (selectedImage) {
        imageUrl = await uploadReplacementImage();
      }

      const payload = {
        title: form.title.trim(),
        slug: form.slug.trim(),
        description: form.description.trim(),
        category: form.category,
        techStack: form.techStack,
        image: imageUrl,
        github: form.github.trim(),
        live: form.live.trim(),
        featured: form.featured,
        year: Number(form.year),
      };

      const res = await fetch(`/api/project/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message || "Could not update the project."
        );
      }

      setSuccess("Project updated successfully!");

      router.push("/dashboard/Projects");
      router.refresh();
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-[#0a0a0a] p-6 text-white">
        <div className="mx-auto flex max-w-3xl items-center gap-3 py-20 text-zinc-400">
          <LoaderCircle className="animate-spin" size={20} />
          Loading project...
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] px-4 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/dashboard/projects"
          className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
        >
          <ArrowLeft size={16} />
          Back to projects
        </Link>

        <div className="mb-8">
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-blue-400">
            VishishtLabs / Dashboard
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Edit Project
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            Update your project details and portfolio image.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-5 rounded-xl border border-red-900 bg-red-950/40 p-4 text-sm text-red-300"
          >
            {error}
          </div>
        )}

        {success && (
          <div className="mb-5 rounded-xl border border-emerald-900 bg-emerald-950/30 p-4 text-sm text-emerald-300">
            {success}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-7 rounded-2xl border border-[#242424] bg-[#101010] p-5 sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Project Title">
              <input
                className={inputClass}
                name="title"
                value={form.title}
                onChange={handleChange}
                required
              />
            </Field>

            <Field label="Slug">
              <input
                className={inputClass}
                name="slug"
                value={form.slug}
                onChange={handleChange}
                required
              />
            </Field>

            <Field label="Category">
              <select
                className={inputClass}
                name="category"
                value={form.category}
                onChange={handleChange}
                required
              >
                <option>Full Stack</option>
                <option>Frontend</option>
                <option>Backend</option>
                <option>DevOps</option>
                <option>Other</option>
              </select>
            </Field>

            <Field label="Year">
              <input
                className={inputClass}
                type="number"
                name="year"
                min="2000"
                max="2100"
                value={form.year}
                onChange={handleChange}
                required
              />
            </Field>
          </div>

          <Field label="Description">
            <textarea
              className={`${inputClass} min-h-32 resize-y`}
              name="description"
              value={form.description}
              onChange={handleChange}
              required
            />
          </Field>

          <Field label="Tech Stack *">
            <select
              value={selectedTechOption}
              onChange={(event) => addTech(event.target.value)}
              className={inputClass}
            >
              <option value="">Select a technology...</option>

              {techOptions
                .filter(
                  (tech) =>
                    !form.techStack.some(
                      (item) => item.toLowerCase() === tech.toLowerCase()
                    )
                )
                .map((tech) => (
                  <option key={tech} value={tech}>
                    {tech}
                  </option>
                ))}
            </select>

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
                placeholder="Add custom technology..."
                className={inputClass}
              />

              <button
                type="button"
                onClick={() => addTech(customTech)}
                disabled={!customTech.trim()}
                className="rounded-xl border border-[#292929] px-4 text-sm hover:bg-white/5 disabled:opacity-40"
              >
                Add
              </button>
            </div>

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
                    className="hover:text-white"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>

            <p className="mt-2 text-xs text-zinc-500">
              Select predefined technologies or add your own.
            </p>
          </Field>

          <div className="space-y-3">
            <label className="block text-sm font-medium text-zinc-300">
              Project Image
            </label>

            {(imagePreview || form.image) ? (
              <div className="relative overflow-hidden rounded-xl border border-[#292929]">
                <img
                  src={imagePreview || form.image}
                  alt="Project image preview"
                  className="h-56 w-full object-cover"
                />

                {selectedImage && (
                  <button
                    type="button"
                    onClick={() => setSelectedImage(null)}
                    className="absolute right-3 top-3 rounded-lg bg-black/80 p-2 text-white hover:bg-black"
                    aria-label="Cancel image replacement"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>
            ) : (
              <div className="flex h-40 flex-col items-center justify-center rounded-xl border border-dashed border-[#333] text-zinc-500">
                <ImagePlus size={26} />
                <p className="mt-2 text-sm">No project image</p>
              </div>
            )}

            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#333] px-4 py-3 text-sm text-zinc-300 transition hover:bg-white/5">
              <ImagePlus size={17} />
              {selectedImage ? "Choose another image" : "Replace image"}
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>

            <p className="text-xs text-zinc-500">
              Leave the image unchanged to keep the existing one.
              PNG, JPEG or WebP, maximum 5 MB.
            </p>

            {saving && selectedImage && (
              <div className="space-y-2">
                <div className="h-1.5 overflow-hidden rounded-full bg-[#292929]">
                  <div
                    className="h-full rounded-full bg-blue-500 transition-all"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
                <p className="text-xs text-zinc-400">
                  Uploading image: {uploadProgress}%
                </p>
              </div>
            )}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="GitHub URL">
              <input
                className={inputClass}
                type="url"
                name="github"
                value={form.github}
                onChange={handleChange}
                placeholder="https://github.com/..."
              />
            </Field>

            <Field label="Live URL">
              <input
                className={inputClass}
                type="url"
                name="live"
                value={form.live}
                onChange={handleChange}
                placeholder="https://..."
              />
            </Field>
          </div>

          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#292929] p-4">
            <input
              type="checkbox"
              name="featured"
              checked={form.featured}
              onChange={handleChange}
              className="size-4 accent-blue-500"
            />
            <span>
              <span className="block text-sm font-medium">
                Featured project
              </span>
              <span className="mt-1 block text-xs text-zinc-500">
                Highlight this project in your portfolio.
              </span>
            </span>
          </label>

          <div className="flex flex-col-reverse gap-3 border-t border-[#242424] pt-6 sm:flex-row sm:justify-end">
            <Link
              href="/dashboard/projects"
              className="rounded-xl border border-[#333] px-5 py-3 text-center text-sm text-zinc-300 transition hover:bg-white/5"
            >
              Cancel
            </Link>

            <button
  type="submit"
  disabled={saving}
  className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-sky-400 hover:to-blue-500 hover:shadow-xl hover:shadow-blue-500/30 active:translate-y-0 disabled:pointer-events-none disabled:opacity-60 disabled:shadow-none"
>
  {saving ? (
    <>
      <LoaderCircle size={18} className="animate-spin" />
      <span>Saving changes...</span>
    </>
  ) : (
    <>
      <Save
        size={18}
        className="transition-transform duration-300 group-hover:scale-110"
      />
      <span>Save Changes</span>
      <span className="ml-1 text-white/70 transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </>
  )}
</button>
          </div>
        </form>
      </div>
    </main>
  );
}

function Field({ label, children }) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-zinc-300">
        {label}
      </label>
      {children}
    </div>
  );
}
