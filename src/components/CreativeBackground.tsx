"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

export default function CreativeBackground() {
  const { scrollYProgress } = useScroll();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    restDelta: 0.001
  });

  // Parallax transformations for background items
  const blob1Y = useTransform(smoothProgress, [0, 1], [0, 200]);
  const blob2Y = useTransform(smoothProgress, [0, 1], [0, -300]);
  const blob3Y = useTransform(smoothProgress, [0, 1], [0, 250]);
  
  const text1Y = useTransform(smoothProgress, [0, 1], [0, -150]);
  const text2Y = useTransform(smoothProgress, [0, 1], [0, 350]);
  const text3Y = useTransform(smoothProgress, [0, 1], [0, -250]);

  if (!mounted) return null;

  return (
    <div 
      className="fixed inset-0 w-full h-full -z-50 pointer-events-none overflow-hidden"
      style={{
        background: "linear-gradient(to bottom, #0d0f28 0%, #171a47 35%, #121438 70%, #0b0c20 100%)"
      }}
    >
      {/* Light-theme subtle developer grid */}
      <div className="absolute inset-0 grid-bg opacity-[0.25]" />

      {/* Radial soft glow for central focus */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(99,102,241,0.18),transparent_60%)]" />

      {/* Vibrant, blurred colorful gradient blobs that scroll at different speeds */}
      <motion.div
        style={{ y: blob1Y }}
        className="absolute top-[8%] left-[2%] w-[400px] h-[400px] rounded-full bg-indigo-500/24 blur-[100px]"
      />
      <motion.div
        style={{ y: blob2Y }}
        className="absolute top-[35%] right-[2%] w-[500px] h-[500px] rounded-full bg-rose-500/28 blur-[120px]"
      />
      <motion.div
        style={{ y: blob3Y }}
        className="absolute top-[70%] left-[10%] w-[450px] h-[450px] rounded-full bg-amber-500/20 blur-[100px]"
      />
      <motion.div
        style={{ y: blob1Y }}
        className="absolute top-[55%] left-[45%] w-[350px] h-[350px] rounded-full bg-fuchsia-500/24 blur-[100px]"
      />

      {/* Parallax floating code-themed typography decorative elements */}
      <div className="absolute inset-0 select-none opacity-[0.08] font-mono text-indigo-200">
        <motion.div
          style={{ y: text1Y }}
          className="absolute top-[12%] right-[22%] text-6xl font-bold"
        >
          &lt;/&gt;
        </motion.div>
        <motion.div
          style={{ y: text2Y }}
          className="absolute top-[48%] left-[8%] text-7xl font-bold"
        >
          {"{ }"}
        </motion.div>
        <motion.div
          style={{ y: text3Y }}
          className="absolute top-[82%] right-[12%] text-6xl font-bold"
        >
          console.log()
        </motion.div>
        <motion.div
          style={{ y: blob1Y }}
          className="absolute top-[25%] left-[20%] text-2xl font-bold"
        >
          const developer = true;
        </motion.div>
        <motion.div
          style={{ y: blob2Y }}
          className="absolute top-[62%] right-[25%] text-3xl font-bold"
        >
          if (solved) return success;
        </motion.div>
      </div>

      {/* Soft dynamic sunset sky bottom blend */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0b0c20] to-transparent pointer-events-none" />
    </div>
  );
}
