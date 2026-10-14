"use client";

import ProjectCard from "./ProjectCard";
import projects from "../projectsData";
import useProjectAnimations from "./hooks/useProjectAnimations";
import useCardHover from "./hooks/useCardHover";

export default function ProjectGrid() {

 const container = useProjectAnimations();

useCardHover(container);
  return (
    <section
      // ref={null}
      ref={container}
      className="mx-auto mt-20 max-w-7xl px-6"
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}