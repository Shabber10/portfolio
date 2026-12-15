"use client";

import { ExternalLink, GitBranch, Layers, Sparkles } from "lucide-react";
import Tilt3DCard from "@/components/Tilt3DCard";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  status: "Live Deployed" | "Completed" | "Experimental";
  category: "AI & Agents" | "Full-Stack" | "Mobile";
  badge?: string;
  description: string;
  architecture: string;
  features: string[];
  techStack: string[];
  githubUrl: string;
  demoUrl?: string;
}

export default function ProjectCard({
  project,
  highlighted = false,
  onSelect,
}: {
  project: ProjectItem;
  highlighted?: boolean;
  onSelect: (project: ProjectItem) => void;
}) {
  return (
    <Tilt3DCard intensity={7}>
      <article
        className={`universe-glass flex h-full flex-col justify-between rounded-2xl p-5 transition-colors ${
          highlighted ? "border-cyan-400 ring-1 ring-cyan-400/50" : ""
        }`}
      >
        <div>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-lg border border-blue-400/30 bg-blue-500/15 px-2.5 py-1 text-[11px] font-semibold text-blue-300">
              {project.category}
            </span>
            <div className="flex items-center gap-1.5">
              {project.badge && (
                <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/30 bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
                  <Sparkles className="h-3 w-3" />
                  {project.badge}
                </span>
              )}
              <span className="font-mono text-[11px] text-slate-400">{project.date}</span>
            </div>
          </div>

          <h3 className="text-base font-bold text-white">{project.title}</h3>
          <p className="mt-0.5 text-xs font-medium text-cyan-400">{project.subtitle}</p>
          <p className="mt-2.5 text-xs leading-relaxed text-slate-300">{project.description}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-slate-700/80 bg-slate-900/70 px-2 py-0.5 text-[11px] font-medium text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-800 pt-3.5">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-violet-400/30 bg-violet-500/15 px-3 py-2 text-xs font-semibold text-violet-200 transition-colors hover:bg-violet-500/25 cursor-pointer"
          >
            <Layers className="h-3.5 w-3.5" />
            Architecture
          </button>
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} source code`}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-500"
          >
            <GitBranch className="h-3.5 w-3.5" />
            Code
          </a>
        </div>
      </article>
    </Tilt3DCard>
  );
}
