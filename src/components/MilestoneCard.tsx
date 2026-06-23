"use client";

import { motion, useMotionValue, useSpring, useTransform, useInView, MotionValue, useMotionValueEvent } from "framer-motion";
import { ReactNode, MouseEvent, useRef, useState } from "react";

interface MilestoneCardProps {
  id?: string;
  year?: string;
  title: string;
  subtitle: string;
  badge?: string;
  badgeType?: "info" | "success" | "warning" | "danger" | "default";
  traits?: string[];
  icon: ReactNode;
  children: ReactNode;
  index: number;
  height?: number;
  progressLine?: MotionValue<number>;
  targetProgress?: number;
}

const colorThemes = ["indigo", "emerald", "rose", "amber", "fuchsia", "cyan"] as const;

const colorThemeMap = {
  indigo: {
    text: "text-indigo-400",
    borderActive: "border-indigo-500/40 bg-indigo-950/20 shadow-[0_0_30px_rgba(99,102,241,0.15)]",
    borderHover: "hover:border-indigo-500/40 hover:bg-indigo-950/20 hover:shadow-[0_0_30px_rgba(99,102,241,0.15)]",
    circleActive: "border-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.6)] bg-indigo-950/40",
    circleHoverBorder: "border-indigo-400",
    circleHoverGlow: "shadow-[0_0_20px_rgba(99,102,241,0.6)]",
    circleHoverBg: "bg-indigo-950/40",
    radarActive: "border-indigo-400/60",
    radarHover: "border-indigo-400/60",
  },
  emerald: {
    text: "text-emerald-400",
    borderActive: "border-emerald-500/40 bg-emerald-950/20 shadow-[0_0_30px_rgba(16,185,129,0.15)]",
    borderHover: "hover:border-emerald-500/40 hover:bg-emerald-950/20 hover:shadow-[0_0_30px_rgba(16,185,129,0.15)]",
    circleActive: "border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.6)] bg-emerald-950/40",
    circleHoverBorder: "border-emerald-400",
    circleHoverGlow: "shadow-[0_0_20px_rgba(16,185,129,0.6)]",
    circleHoverBg: "bg-emerald-950/40",
    radarActive: "border-emerald-400/60",
    radarHover: "border-emerald-400/60",
  },
  rose: {
    text: "text-rose-400",
    borderActive: "border-rose-500/40 bg-rose-950/20 shadow-[0_0_30px_rgba(244,63,94,0.15)]",
    borderHover: "hover:border-rose-500/40 hover:bg-rose-950/20 hover:shadow-[0_0_30px_rgba(244,63,94,0.15)]",
    circleActive: "border-rose-400 shadow-[0_0_20px_rgba(244,63,94,0.6)] bg-rose-950/40",
    circleHoverBorder: "border-rose-400",
    circleHoverGlow: "shadow-[0_0_20px_rgba(244,63,94,0.6)]",
    circleHoverBg: "bg-rose-950/40",
    radarActive: "border-rose-400/60",
    radarHover: "border-rose-400/60",
  },
  amber: {
    text: "text-amber-400",
    borderActive: "border-amber-500/40 bg-amber-950/20 shadow-[0_0_30px_rgba(245,158,11,0.15)]",
    borderHover: "hover:border-amber-500/40 hover:bg-amber-950/20 hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]",
    circleActive: "border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.6)] bg-amber-950/40",
    circleHoverBorder: "border-amber-400",
    circleHoverGlow: "shadow-[0_0_20px_rgba(245,158,11,0.6)]",
    circleHoverBg: "bg-amber-950/40",
    radarActive: "border-amber-400/60",
    radarHover: "border-amber-400/60",
  },
  fuchsia: {
    text: "text-fuchsia-400",
    borderActive: "border-fuchsia-500/40 bg-fuchsia-950/20 shadow-[0_0_30px_rgba(217,70,239,0.15)]",
    borderHover: "hover:border-fuchsia-500/40 hover:bg-fuchsia-950/20 hover:shadow-[0_0_30px_rgba(217,70,239,0.15)]",
    circleActive: "border-fuchsia-400 shadow-[0_0_20px_rgba(217,70,239,0.6)] bg-fuchsia-950/40",
    circleHoverBorder: "border-fuchsia-400",
    circleHoverGlow: "shadow-[0_0_20px_rgba(217,70,239,0.6)]",
    circleHoverBg: "bg-fuchsia-950/40",
    radarActive: "border-fuchsia-400/60",
    radarHover: "border-fuchsia-400/60",
  },
  cyan: {
    text: "text-cyan-400",
    borderActive: "border-cyan-500/40 bg-cyan-950/20 shadow-[0_0_30px_rgba(6,182,212,0.15)]",
    borderHover: "hover:border-cyan-500/40 hover:bg-cyan-950/20 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]",
    circleActive: "border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.6)] bg-cyan-950/40",
    circleHoverBorder: "border-cyan-400",
    circleHoverGlow: "shadow-[0_0_20px_rgba(6,182,212,0.6)]",
    circleHoverBg: "bg-cyan-950/40",
    radarActive: "border-cyan-400/60",
    radarHover: "border-cyan-400/60",
  },
};

export default function MilestoneCard({
  id,
  year,
  title,
  subtitle,
  badge,
  badgeType = "default",
  traits = [],
  icon,
  children,
  index,
  height,
  progressLine,
  targetProgress,
}: MilestoneCardProps) {
  const isEven = index % 2 === 0;
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Track scroll entry in viewport dynamically (once: false lets it turn off when out of view)
  const isInView = useInView(cardRef, { once: false, amount: 0.3 });

  // Scroll timeline alignment tracking
  const [isGlowing, setIsGlowing] = useState(false);

  useMotionValueEvent(progressLine || useMotionValue(0), "change", (latest) => {
    if (!progressLine) return;
    const passed = latest >= (targetProgress || 0);
    if (passed !== isGlowing) {
      setIsGlowing(passed);
    }
  });

  const isCardActive = isGlowing || isInView;

  const colorTheme = colorThemes[index % colorThemes.length];
  const theme = colorThemeMap[colorTheme];

  const badgeColorMap = {
    info: "bg-indigo-500/10 text-indigo-300 border-indigo-500/20",
    success: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
    warning: "bg-amber-500/10 text-amber-300 border-amber-500/20",
    danger: "bg-rose-500/10 text-rose-300 border-rose-500/20",
    default: "bg-neutral-500/10 text-neutral-300 border-neutral-500/20",
  };

  // Motion values for tilt effect (inspired by andymerskin/pen/XNMWvQ)
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 22 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 22 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    x.set(mouseX / width);
    y.set(mouseY / height);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // Compute layout classes based on active scroll / view / hover state
  const cardBorderClass = isCardActive 
    ? theme.borderActive 
    : `border-white/8 bg-black/76 shadow-md ${theme.borderHover} transition-all duration-500`;

  const cardTitleClass = isCardActive 
    ? theme.text 
    : `text-white group-hover:${theme.text} transition-colors duration-350`;

  const circleClass = isCardActive
    ? `${theme.circleActive} border-2`
    : `bg-slate-900 border-2 border-indigo-500/40 shadow-[0_0_15px_rgba(99,102,241,0.2)] group-hover:${theme.circleHoverBorder} group-hover:${theme.circleHoverGlow} group-hover:${theme.circleHoverBg} transition-all duration-300`;

  const radarClass = isCardActive
    ? `opacity-100 scale-110 ${theme.radarActive}`
    : `opacity-0 group-hover:opacity-100 group-hover:scale-110 ${theme.radarHover} transition-all duration-300`;

  const iconClass = isCardActive
    ? theme.text
    : `text-white group-hover:${theme.text} transition-colors duration-300`;

  return (
    <div 
      ref={cardRef}
      id={id} 
      className="pl-20 md:pl-0 w-full relative group"
      style={{ perspective: 1000 }}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d", height: height ? `${height}px` : "auto" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={{ opacity: 0, x: isEven ? -40 : 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`glass-panel p-6 rounded-2xl glass-panel-hover w-full text-left transition-all duration-500 ${cardBorderClass}`}
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3" style={{ transform: "translateZ(30px)" }}>
          <span className={`text-xs font-bold tracking-widest uppercase transition-colors duration-300 ${iconClass}`}>
            {year}
          </span>
          {badge && (
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${badgeColorMap[badgeType]}`}>
              {badge}
            </span>
          )}
        </div>

        <h3 className={`text-xl font-bold transition-colors duration-300 ${cardTitleClass}`} style={{ transform: "translateZ(45px)" }}>
          {title}
        </h3>
        <p className="text-sm font-semibold text-neutral-400 mb-4" style={{ transform: "translateZ(20px)" }}>{subtitle}</p>

        {/* Content */}
        <div className="text-sm text-neutral-300 mb-5 leading-relaxed font-medium" style={{ transform: "translateZ(10px)" }}>
          {children}
        </div>

        {/* Core Values/Traits highlighted */}
        {traits.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-3 border-t border-white/5" style={{ transform: "translateZ(15px)" }}>
            {traits.map((trait) => (
              <span
                key={trait}
                className="px-2 py-1 rounded bg-white/5 text-[10px] font-bold uppercase tracking-wider text-neutral-300 border border-white/10"
              >
                ✦ {trait}
              </span>
            ))}
          </div>
        )}
      </motion.div>

      {/* Checkpoint Node / Icon */}
      <div 
        className={`absolute left-8 top-8 md:top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center ${
          isEven 
            ? "md:left-full md:ml-8" 
            : "md:left-0 md:-ml-8"
        }`}
      >
        <motion.div
          className={`relative w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${circleClass}`}
        >
          {/* Radar Ring */}
          <div className={`absolute inset-0 rounded-full border radar-pulse-ring ${radarClass}`} />
          <div className={`z-10 w-5 h-5 flex items-center justify-center transition-colors duration-300 ${iconClass}`}>
            {icon}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
