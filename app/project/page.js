import React from 'react'
import Link from 'next/link';
import ProjectHero from "./_components/ProjectHero";
import ProjectGrid from "./_components/ProjectGrid";
const project = () => {
  return (
    <main className="min-h-screen bg-background pt-28">
      <ProjectHero />
      <ProjectGrid />
      <section className="mx-auto mt-40 mb-24 max-w-6xl px-6">
  <div
    className="
      rounded-[32px]
      border
      border-border
      bg-surface
      px-8
      py-16
      text-center
    "
  >
    <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-accent">
      Let's Build Together
    </p>

    <h2 className="mx-auto max-w-3xl text-4xl font-bold text-white md:text-5xl">
      Have an idea in mind?
    </h2>

    <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-secondary">
      I'm always open to discussing new projects, creative ideas,
      freelance work, or full-time opportunities.
    </p>

    <Link  href="/contact">     <button
      className="
        group
        mt-10
        inline-flex
        items-center
        gap-3
        rounded-full
        border
        border-accent
        bg-accent
        px-8
        py-4
        font-semibold
        text-white
        transition-all
        duration-300
        hover:scale-105
        hover:shadow-[0_0_30px_rgba(59,130,246,0.35)]
      "
    >
      Let's Talk

      <span className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </button>
    </Link>
  </div>
</section>
    </main>
    
  )
}

export default project
