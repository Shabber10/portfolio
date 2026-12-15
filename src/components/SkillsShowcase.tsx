"use client";

import { Bot, Code2, Database, Layers, Server, Wrench } from "lucide-react";
import Tilt3DCard from "@/components/Tilt3DCard";

const SKILL_GROUPS = [
  {
    title: "Programming Languages",
    icon: Code2,
    accent: "bg-blue-500/15 text-blue-300 border-blue-400/30",
    items: ["Python", "JavaScript", "TypeScript", "SQL", "DSA", "HTML5", "CSS3"],
  },
  {
    title: "Frontend & Mobile",
    icon: Layers,
    accent: "bg-violet-500/15 text-violet-300 border-violet-400/30",
    items: ["React.js", "Next.js", "Vite", "Tailwind CSS", "Three.js", "Capacitor 8", "React Native (Expo)"],
  },
  {
    title: "Backend & APIs",
    icon: Server,
    accent: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
    items: ["FastAPI", "Flask", "Node.js", "Express.js", "Django", "REST APIs", "JWT Auth"],
  },
  {
    title: "Databases & Storage",
    icon: Database,
    accent: "bg-cyan-500/15 text-cyan-300 border-cyan-400/30",
    items: ["PostgreSQL", "MySQL", "SQLite", "Supabase", "SQLAlchemy"],
  },
  {
    title: "AI & Test Automation",
    icon: Bot,
    accent: "bg-indigo-500/15 text-indigo-300 border-indigo-400/30",
    items: ["Gemini API", "OpenAI API", "Groq", "Playwright", "Pytest", "Appium", "Selenium", "SHAP / XGBoost"],
  },
  {
    title: "Cloud & Developer Tools",
    icon: Wrench,
    accent: "bg-slate-700/40 text-slate-200 border-slate-600/60",
    items: ["Git", "GitHub", "Render", "Netlify", "Postman", "VS Code"],
  },
];

export default function SkillsShowcase({
  selectedTech,
  onSelectTech,
}: {
  selectedTech: string | null;
  onSelectTech: (tech: string | null) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {SKILL_GROUPS.map((group) => {
        const Icon = group.icon;
        return (
          <Tilt3DCard key={group.title} intensity={6}>
            <div className="universe-glass flex h-full flex-col rounded-2xl p-5">
              <div className="mb-3.5 flex items-center gap-2.5">
                <div className={`flex h-9 w-9 items-center justify-center rounded-xl border ${group.accent}`}>
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <h3 className="text-sm font-bold text-white">{group.title}</h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((skill) => {
                  const key = skill.replace(/\.js|\s*\(.*?\)|\s*API/g, "");
                  const active = selectedTech && skill.toLowerCase().includes(selectedTech.toLowerCase());
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => onSelectTech(active ? null : key)}
                      className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? "border-cyan-400 bg-cyan-500/20 text-cyan-200"
                          : "border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-blue-400 hover:text-white"
                      }`}
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>
            </div>
          </Tilt3DCard>
        );
      })}
    </div>
  );
}
