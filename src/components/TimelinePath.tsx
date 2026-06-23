"use client";

import { motion, useSpring, MotionValue } from "framer-motion";

interface TimelinePathProps {
  scrollYProgress: MotionValue<number>;
}

export default function TimelinePath({ scrollYProgress }: TimelinePathProps) {
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 pointer-events-none z-10">
      {/* Background track line */}
      <div className="absolute inset-0 bg-neutral-800/80 w-full h-full rounded-full" />
      
      {/* Dynamic progress glowing line */}
      <motion.div
        style={{ scaleY }}
        className="absolute inset-0 bg-gradient-to-b from-indigo-500 via-rose-500 to-amber-500 w-full origin-top rounded-full shadow-[0_0_15px_rgba(99,102,241,0.5)]"
      />
    </div>
  );
}
