"use client";

import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";

const techColors = {
  "Next.js": "border-blue-400/50 bg-blue-500/10 text-blue-300",
  React: "border-sky-400/50 bg-sky-500/10 text-sky-300",
  MongoDB: "border-emerald-400/50 bg-emerald-500/10 text-emerald-300",
  Tailwind: "border-cyan-400/50 bg-cyan-500/10 text-cyan-300",
  GSAP: "border-lime-400/50 bg-lime-500/10 text-lime-300",
  "Node.js": "border-green-400/50 bg-green-500/10 text-green-300",
  Express: "border-gray-400/50 bg-gray-500/10 text-gray-300",
  JavaScript: "border-yellow-400/50 bg-yellow-500/10 text-yellow-300",
  TypeScript: "border-blue-500/50 bg-blue-500/10 text-blue-300",
  PostgreSQL: "border-indigo-400/50 bg-indigo-500/10 text-indigo-300",
  MySQL: "border-orange-400/50 bg-orange-500/10 text-orange-300",
  Firebase: "border-amber-400/50 bg-amber-500/10 text-amber-300",
  Razorpay: "border-blue-400/50 bg-blue-500/10 text-blue-300",
};

export default function ProjectCard({ project, index }) {
  return (
    <article className="project-card group relative overflow-hidden rounded-[30px] border border-border bg-surface">

      {/* Spotlight */}
      <div className="mouse-light pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500" />

      {/* Glow Border */}
      <div className="absolute inset-0 rounded-[30px] border border-transparent transition-all duration-500 group-hover:border-blue-400/40" />

      {/* Image */}
      <div className="project-image relative aspect-[16/10] overflow-hidden">

        <Image
          src={project.image}
          alt={project.title}
          fill
          className="image object-cover transition-transform duration-700"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />

        {project.featured && (
          <div className="absolute left-5 top-5">
            <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
              Featured
            </span>
          </div>
        )}

      </div>

      <div className="project-content p-7">

        <div className="flex items-center justify-between">

          <span className="project-number text-xs tracking-[0.35em] text-accent">
            {String(index).padStart(2, "0")}
          </span>

          <FiArrowUpRight className="project-arrow text-xl text-secondary transition-all duration-500" />

        </div>

        <h2 className="project-title mt-4 text-3xl font-bold text-white">
          {project.title}
        </h2>

        <p className="project-description mt-4 leading-7 text-secondary">
          {project.description}
        </p>

        <div className="project-tech mt-8 flex flex-wrap gap-2">

          {project.tech.map((tech) => (
            <span
              key={tech}
              className={`tech-pill rounded-full border px-3 py-1 text-xs font-semibold transition-all duration-300 ${
                techColors[tech] ||
                "border-border bg-surface-2 text-secondary"
              }`}
            >
              {tech}
            </span>
          ))}

        </div>

        <div className="project-footer mt-8 flex items-center justify-between border-t border-border pt-5 text-sm text-secondary">

          <span>{project.year}</span>

          <span>{project.category}</span>

        </div>

      </div>

    </article>
  );
}