"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { MouseEvent } from "react";

const GithubIcon = () => (
  <svg
    className="w-4 h-4"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

interface ProjectCardProps {
  title: string;
  description: string;
  tech: string[];
  githubUrl?: string;
  demoUrl?: string;
  role: string;
}

export default function ProjectCard({
  title,
  description,
  tech,
  githubUrl,
  demoUrl,
  role,
}: ProjectCardProps) {
  // Motion values for the 3D tilt parallax effect (inspired by andymerskin/pen/XNMWvQ)
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Map mouse positions to rotational degrees
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), { stiffness: 200, damping: 20 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Normalize coordinates to ranges between -0.5 and 0.5
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    x.set(mouseX / width);
    y.set(mouseY / height);
  };

  const handleMouseLeave = () => {
    // Reset rotations smoothly
    x.set(0);
    y.set(0);
  };

  return (
    <div
      style={{ perspective: 1000 }}
      className="h-full"
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="glass-panel p-6 rounded-2xl relative overflow-hidden group flex flex-col justify-between h-full border border-white/5 shadow-md hover:shadow-[0_15px_30px_rgba(99,102,241,0.15)] hover:border-indigo-500/35 transition-all duration-300"
      >
        {/* Visual background glow element that follows 3D perspective */}
        <div 
          style={{ transform: "translateZ(30px)" }}
          className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl group-hover:bg-indigo-500/20 transition-all duration-300 pointer-events-none" 
        />

        <div style={{ transform: "translateZ(40px)" }}>
          {/* Role tag */}
          <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-full mb-4 inline-block">
            {role}
          </span>

          <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors mb-3">
            {title}
          </h3>

          <p className="text-sm text-neutral-300 leading-relaxed mb-6 font-medium">
            {description}
          </p>
        </div>

        <div style={{ transform: "translateZ(20px)" }}>
          {/* Tech stack badges */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {tech.map((t) => (
              <span
                key={t}
                className="text-xs px-2 py-1 rounded bg-white/5 border border-white/10 text-neutral-300"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Action links */}
          <div className="flex items-center gap-4 pt-4 border-t border-white/5">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-semibold text-neutral-300 hover:text-white transition-colors"
              >
                <GithubIcon /> Code
              </a>
            )}
            {demoUrl && (
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
              >
                <ExternalLink className="w-4 h-4" /> Live Demo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
