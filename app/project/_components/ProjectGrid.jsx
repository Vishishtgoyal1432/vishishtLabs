
"use client";

import { useEffect, useState } from "react";
import ProjectCard from "./ProjectCard";
import useProjectAnimations from "./hooks/useProjectAnimations";
import useCardHover from "./hooks/useCardHover";

export default function ProjectGrid() {
  const container = useProjectAnimations();
  useCardHover(container);

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProjects() {
      try {
        const response = await fetch("/api/project");
        const data = await response.json();
        // console.log = data   
        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Failed to fetch projects"
          );
        }

        setProjects(
          data.projects.sort((a, b) => a.order - b.order)
        );
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    }

    fetchProjects();
  }, []);

  if (loading) {
    return (
      <section className="mx-auto mt-20 max-w-7xl px-6">
        <p className="text-center text-secondary">
          Loading projects...
        </p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="mx-auto mt-20 max-w-7xl px-6">
        <p className="text-center text-red-400">{error}</p>
      </section>
    );
  }

  return (
    <section
      ref={container}
      className="mx-auto mt-20 max-w-7xl px-6"
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard
            key={project._id}
            project={project}
            index={index + 1}
          />
        ))}
      </div>
    </section>
  );
}
