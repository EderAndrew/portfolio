"use client";
import { TProjects } from "@/types/projects";
import { ProjectCard } from "./projects-card";
import { projects } from "@/lib/projects";
import { useTranslations } from "next-intl";

export const Projects = () => {
  const t = useTranslations("projects");

  return (
    <section id="projects" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold mb-4">{t("title")}</h2>
        <p className="text-lg text-muted-foreground mb-12">
          {t("description")}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project: TProjects) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};
