"use client";

import { ExternalLink, GitBranch, Sparkles } from "lucide-react";
import Tilt3DCard from "@/components/Tilt3DCard";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  category: "AI & Agents" | "Full-Stack" | "Mobile";
  badge?: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  demoUrl?: string;
}

export default function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <Tilt3DCard intensity={7}>
      <article className="surface-card flex h-full flex-col justify-between rounded-2xl p-5 transition-colors hover:border-blue-300">
        <div>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700 border border-blue-200/70">
              {project.category}
            </span>
            <div className="flex items-center gap-1.5">
              {project.badge && (
                <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 border border-emerald-200">
                  <Sparkles className="h-3 w-3" />
                  {project.badge}
                </span>
              )}
              <span className="text-[11px] font-mono text-slate-500">{project.date}</span>
            </div>
          </div>

          <h3 className="text-base font-bold text-slate-900">{project.title}</h3>
          <p className="mt-0.5 text-xs font-medium text-blue-600">{project.subtitle}</p>
          <p className="mt-2.5 text-xs leading-relaxed text-slate-600">{project.description}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3.5">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live Demo
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50"
          >
            <GitBranch className="h-3.5 w-3.5" />
            Source Code
          </a>
        </div>
      </article>
    </Tilt3DCard>
  );
}
