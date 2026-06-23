"use client";

import { motion, useScroll } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import {
  Anchor,
  BookOpen,
  Calendar,
  Code,
  Compass,
  Cpu,
  Download,
  FileText,
  Globe,
  GraduationCap,
  Heart,
  Mail,
  MapPin,
  MessageSquare,
  Milestone,
  Navigation,
  Phone,
  Rocket,
  Send,
  Terminal,
  Trophy,
  Users,
} from "lucide-react";

import TimelinePath from "@/components/TimelinePath";
import MilestoneCard from "@/components/MilestoneCard";
import SkillsShowcase from "@/components/SkillsShowcase";
import ProjectCard from "@/components/ProjectCard";
import CreativeBackground from "@/components/CreativeBackground";

const milestoneData = [
  {
    year: "2004",
    title: "📍 Birthplace & Beginnings",
    subtitle: "Kurnool, Andhra Pradesh, India",
    badge: "GPS NODE: 01",
    badgeType: "info" as const,
    traits: ["Curiosity", "Growth Mindset"],
    icon: <MapPin className="w-4 h-4 text-white" />,
    children: (
      <p className="leading-relaxed">
        Born and raised in the historic region of Andhra Pradesh. The journey started with a deep curiosity for understanding how things are built, developing early analytical capabilities and a strong passion for logical deduction.
      </p>
    )
  },
  {
    year: "2019 - 2020",
    title: "🏫 SSC (10th Secondary School)",
    subtitle: "Keshava Reddy EM High School, Nerawada, Kurnool",
    badge: "Score: 92%",
    badgeType: "success" as const,
    traits: ["Discipline", "Academic Excellence", "Mathematics Foundation"],
    icon: <BookOpen className="w-4 h-4 text-white" />,
    children: (
      <>
        <p className="leading-relaxed mb-4">
          Graduated secondary education with a stellar **92% (552/600)** marks total. Demonstrated academic strength in Science and Mathematics, laying the groundwork for engineering study.
        </p>
        <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-black/40 p-3 rounded-lg border border-white/5 text-neutral-300">
          <div>✓ Telugu/Sanskrit: 83/100</div>
          <div>✓ Hindi: 98/100</div>
          <div>✓ English: 96/100</div>
          <div>✓ Math: 89/100</div>
          <div>✓ Science: 92/100</div>
          <div>✓ Social Studies: 94/100</div>
        </div>
      </>
    )
  },
  {
    year: "2020 - 2022",
    title: "📚 Intermediate (12th Board)",
    subtitle: "Board of Intermediate Education, Andhra Pradesh",
    badge: "Grade: A (89.5%)",
    badgeType: "success" as const,
    traits: ["Analytical Mindset", "Hard Work", "Physics & Chemistry"],
    icon: <FileText className="w-4 h-4 text-white" />,
    children: (
      <p className="leading-relaxed">
        Passed with an **A Grade (895 out of 1000)** marks. Focused strictly on Mathematics, Physics, and Chemistry (MPC), building robust reasoning frameworks and structural problem-solving abilities.
      </p>
    )
  },
  {
    year: "2022 - 2026",
    title: "🎓 B.Tech - Computer Science (AI & DS)",
    subtitle: "Parul University, Vadodara, Gujarat",
    badge: "CGPA: 6.9 / 69%",
    badgeType: "info" as const,
    traits: ["Smart Work", "Computer Science Principles", "AI Systems"],
    icon: <GraduationCap className="w-4 h-4 text-white" />,
    children: (
      <>
        <p className="leading-relaxed mb-4">
          Pursued engineering specialization in Artificial Intelligence and Data Science at the Parul Institute of Engineering & Technology. Formed deep understanding of core development structures.
        </p>
        <div className="flex flex-wrap gap-1.5">
          {["Data Structures", "Algorithms", "DBMS", "Machine Learning", "Cyber Security", "Operating Systems"].map((subject) => (
            <span key={subject} className="px-2 py-0.5 rounded bg-white/5 text-xs text-neutral-300 border border-white/5">
              • {subject}
            </span>
          ))}
        </div>
      </>
    )
  },
  {
    year: "2023 - 2025",
    title: "💻 The Coding Journey & Evolution",
    subtitle: "Technology Stack Growth",
    badge: "Tech Expansion",
    badgeType: "default" as const,
    traits: ["Smart Learning", "Continuous Adapting"],
    icon: <Code className="w-4 h-4 text-white" />,
    children: (
      <div className="relative border-l-2 border-white/10 pl-4 space-y-4 text-xs font-mono text-neutral-350">
        <div>
          <span className="text-indigo-400 font-bold">2023:</span> Started learning logical programming via <span className="text-white font-bold">C Language</span> & basics of Python.
        </div>
        <div>
          <span className="text-indigo-400 font-bold">2024:</span> Mastered OOP with <span className="text-white font-bold">Java & Python</span>. Deep dived into backend structures and databases.
        </div>
        <div>
          <span className="text-indigo-400 font-bold">2025:</span> Expanded to modern Web Dev (<span className="text-white font-bold">React, Next.js, Node, TypeScript</span>) and began building AI-assisted automation pipelines.
        </div>
      </div>
    )
  },
  {
    year: "2026 (Jan - Apr)",
    title: "🏢 Test Automation Internship",
    subtitle: "SoC Optimum Private Limited (Ropods)",
    badge: "Internship Completed",
    badgeType: "success" as const,
    traits: ["AI Automation Frameworks", "Production Standards", "Quality Assurance"],
    icon: <Cpu className="w-4 h-4 text-white" />,
    children: (
      <>
        <p className="leading-relaxed mb-4">
          Worked on production automation code frameworks: **"AI-POWERED FRAMEWORK FOR RULE-BASED TEST DATA GENERATION IN MOBILE APPLICATIONS"**.
        </p>
        <div className="text-xs space-y-1.5 font-mono text-neutral-300">
          <div>✓ Designed automated rule-based frameworks for test data.</div>
          <div>✓ Integrated AI APIs (Gemini, Claude, Antigravity) into pipeline.</div>
          <div>✓ Improved mobile app testing coverage by automating test case scripts.</div>
        </div>
      </>
    )
  }
];

export default function Home() {
  // Form State
  const [formSubmitted, setFormSubmitted] = useState(false);
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  // Card heights and dynamic timeline alignment
  const [cardHeights, setCardHeights] = useState<number[]>([250, 350, 250, 350, 250, 350]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: ResizeObserver[] = [];
    
    // Function to measure natural heights
    const measureHeights = () => {
      const naturalHeights = milestoneData.map((_, i) => {
        const el = cardRefs.current[i];
        if (!el) return 250;
        
        const motionDiv = el.querySelector(".glass-panel") as HTMLElement | null;
        if (motionDiv) {
          const prevHeight = motionDiv.style.height;
          motionDiv.style.height = "auto";
          const rect = motionDiv.getBoundingClientRect();
          const naturalHeight = rect.height;
          motionDiv.style.height = prevHeight;
          return naturalHeight;
        }
        return el.getBoundingClientRect().height;
      });
      setCardHeights(naturalHeights);
    };

    const timeoutId = setTimeout(() => {
      measureHeights();

      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const observer = new ResizeObserver(() => {
          measureHeights();
        });
        observer.observe(el);
        observers.push(observer);
      });
    }, 50);

    return () => {
      clearTimeout(timeoutId);
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  // Spacing configurations
  const S = 40; // Spacing between same-side cards in px

  // Calculate maximum card height for uniform desktop rendering
  const maxCardHeight = cardHeights.length > 0 ? Math.max(...cardHeights) : 350;

  // With uniform card height, spacing calculations simplify:
  // - All cards have height: maxCardHeight
  // - Spacing between all cards in both columns is exactly S (40px)
  // - Right column padding-top is exactly half of (maxCardHeight + S)
  const rightPaddingTop = (maxCardHeight + S) / 2;
  const spacerBetween1And3 = S;
  const spacerBetween3And5 = S;

  // Setup scroll progress targeting the roadmap section
  const roadmapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: roadmapRef,
    offset: ["start center", "end center"],
  });

  // Calculate progress thresholds relative to total container height
  // Total container height is y5 + maxCardHeight + 40 (pb-10 is 40px)
  const containerHeight = 3.5 * maxCardHeight + 2.5 * S + 40;
  const progressThresholds = milestoneData.map((_, i) => {
    const c_i = (i + 1) * 0.5 * maxCardHeight + i * 0.5 * S;
    return c_i / containerHeight;
  });

  return (
    <div className="relative min-h-screen bg-transparent transition-colors duration-500">
      <CreativeBackground />
      
      {/* Sticky Navigation Bar */}
      <header
        className="sticky top-4 mx-auto w-[92%] md:w-max md:min-w-[800px] rounded-full md:rounded-2xl glass-panel py-3 px-6 md:px-10 shadow-md border border-white/10 flex items-center justify-between z-50 transition-all duration-500 ease-in-out"
      >
        <div className="flex items-center gap-2">
          <Anchor className="text-rose-450 animate-pulse transition-all duration-500 w-4 h-4" />
          <span className="font-mono font-bold tracking-widest text-white transition-all duration-500 text-sm">
            SOFTWARE_ENGINEER
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-6 font-semibold text-neutral-300 transition-all duration-500 text-sm">
          <a href="#hero" className="nav-link hover:text-white">Home</a>
          <a href="#journey" className="nav-link hover:text-white">Journey</a>
          <a href="#skills" className="nav-link hover:text-white">Skills</a>
          <a href="#projects" className="nav-link hover:text-white">Projects</a>
          <a href="#contact" className="nav-link hover:text-white">Contact</a>
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="/docs/ropods_internship_certificate.pdf"
            download
            className="flex items-center gap-1.5 rounded-lg bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-bold uppercase tracking-wider hover:bg-indigo-650 hover:text-white transition-all duration-500 px-3 py-1.5 text-xs"
          >
            <Download className="w-3.5 h-3.5 transition-all duration-500" /> Resume
          </a>
        </div>
      </header>

      {/* SECTION 1: HERO CONTAINER */}
      <section id="hero" className="w-full min-h-screen flex items-center justify-center -mt-[80px] pt-[120px] pb-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center justify-center text-center px-6 z-10 hero-content-wrap"
        >
          <div
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-indigo-200 text-xs font-bold uppercase tracking-widest mb-6 shadow-sm hero-badge"
          >
            <Compass className="w-3.5 h-3.5 text-indigo-400 animate-spin" style={{ animationDuration: "12s" }} />
            Full Stack Developer • Software Engineer
          </div>

          <h1
            className="text-5xl md:text-8xl font-black tracking-tight text-white mb-4"
          >
            SHABBER HUSSAIN
          </h1>

          <h2
            className="text-xl md:text-2xl font-bold text-indigo-300 uppercase tracking-widest mb-6"
          >
            Software Engineer | AI & Cloud Enthusiast
          </h2>

          <div className="h-8 flex items-center justify-center mb-6">
            <p className="text-lg md:text-xl font-mono text-neutral-200 font-medium">
              <span
                className="hero-gradient-text"
              >
                Building the future through code.
              </span>
              <span
                className="animate-pulse hero-cursor"
              >
                |
              </span>
            </p>
          </div>

          <p
            className="text-neutral-300 max-w-xl mx-auto text-sm leading-relaxed mt-10 mb-10 font-bold hero-desc"
          >
            "A journey from a small-town student to an AI-minded software engineer. Combining strong architectural principles with rapid full-stack agility to build robust software systems."
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#journey"
              className="flex items-center justify-center px-6 py-3 rounded-lg bg-indigo-600 text-white font-bold uppercase text-xs tracking-wider shadow-md hover:bg-indigo-500 hover:scale-105 transition-all"
            >
              BEGIN JOURNEY ROADMAP
            </a>
            <a
              href="https://github.com/shabber10"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-lg bg-white/5 text-white border border-white/15 font-bold uppercase text-xs tracking-wider shadow-sm hover:bg-white/10 hover:scale-105 transition-all"
            >
              <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              GITHUB
            </a>
          </div>
        </motion.div>
      </section>

      {/* SECTION 2: JOURNEY MAP INTRODUCTION */}
      <section id="journey" className="relative py-10 px-6 max-w-5xl mx-auto text-center border-t border-white/10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <Milestone className="text-indigo-400 w-10 h-10 mx-auto" />
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase">
            The Career Roadmap
          </h2>
          <p
            className="text-neutral-300 max-w-lg mx-auto text-sm leading-relaxed font-bold"
          >
            "Every achievement begins with a single step." Follow the route markers below to track my development from academic beginnings to professional software engineering.
          </p>
        </motion.div>
      </section>

      {/* TIMELINE PATH WRAPPER */}
      <section ref={roadmapRef} className="relative max-w-5xl mx-auto px-6 md:px-12 pb-10">
        {/* Dynamic Vertical SVG Timeline Path */}
        <TimelinePath scrollYProgress={scrollYProgress} />

        {/* MOBILE ROADMAP (Visible on mobile only) */}
        <div className="block md:hidden relative space-y-10">
          {milestoneData.map((milestone, idx) => (
            <MilestoneCard key={idx} {...milestone} index={idx} />
          ))}
        </div>

        {/* DESKTOP ROADMAP (Visible on desktop only, staggered alternating layout) */}
        <div className="hidden md:grid md:grid-cols-2 md:gap-x-16 relative">
          {/* Left Column (Even Indices: 0, 2, 4) */}
          <div className="flex flex-col" style={{ gap: `${S}px` }}>
            {/* Index 0 */}
            <div ref={(el) => { cardRefs.current[0] = el; }}>
              <MilestoneCard 
                {...milestoneData[0]} 
                index={0} 
                height={maxCardHeight} 
                progressLine={scrollYProgress}
                targetProgress={progressThresholds[0]}
              />
            </div>

            {/* Index 2 */}
            <div ref={(el) => { cardRefs.current[2] = el; }}>
              <MilestoneCard 
                {...milestoneData[2]} 
                index={2} 
                height={maxCardHeight} 
                progressLine={scrollYProgress}
                targetProgress={progressThresholds[2]}
              />
            </div>

            {/* Index 4 */}
            <div ref={(el) => { cardRefs.current[4] = el; }}>
              <MilestoneCard 
                {...milestoneData[4]} 
                index={4} 
                height={maxCardHeight} 
                progressLine={scrollYProgress}
                targetProgress={progressThresholds[4]}
              />
            </div>
          </div>

          {/* Right Column (Odd Indices: 1, 3, 5 - offset vertically with dynamic padding-top) */}
          <div className="flex flex-col" style={{ paddingTop: `${rightPaddingTop}px` }}>
            {/* Index 1 */}
            <div ref={(el) => { cardRefs.current[1] = el; }}>
              <MilestoneCard 
                {...milestoneData[1]} 
                index={1} 
                height={maxCardHeight} 
                progressLine={scrollYProgress}
                targetProgress={progressThresholds[1]}
              />
            </div>

            {/* Dynamic Spacer */}
            <div style={{ height: `${spacerBetween1And3}px` }} className="w-full flex-shrink-0" />

            {/* Index 3 */}
            <div ref={(el) => { cardRefs.current[3] = el; }}>
              <MilestoneCard 
                {...milestoneData[3]} 
                index={3} 
                height={maxCardHeight} 
                progressLine={scrollYProgress}
                targetProgress={progressThresholds[3]}
              />
            </div>

            {/* Dynamic Spacer */}
            <div style={{ height: `${spacerBetween3And5}px` }} className="w-full flex-shrink-0" />

            {/* Index 5 */}
            <div ref={(el) => { cardRefs.current[5] = el; }}>
              <MilestoneCard 
                {...milestoneData[5]} 
                index={5} 
                height={maxCardHeight} 
                progressLine={scrollYProgress}
                targetProgress={progressThresholds[5]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: TECHNICAL SKILLS & CERTIFICATIONS */}
      <section id="skills" className="relative py-24 px-6 max-w-6xl mx-auto border-t border-white/10">
        <div className="text-center mb-16 space-y-4">
          <Terminal className="text-indigo-400 w-10 h-10 mx-auto" />
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase">
            Skills & Certified Badges
          </h2>
          <p
            className="text-neutral-300 max-w-lg mx-auto text-sm leading-relaxed font-bold"
          >
            Proven core programming paradigms combined with cloud capabilities and AI verification.
          </p>
        </div>
        <SkillsShowcase />
      </section>

      {/* SECTION 11: FEATURED PROJECTS */}
      <section id="projects" className="relative py-24 px-6 max-w-6xl mx-auto border-t border-white/10">
        <div className="text-center mb-16 space-y-4">
          <Rocket className="text-indigo-400 w-10 h-10 mx-auto" />
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase">
            Featured Projects
          </h2>
          <p
            className="text-neutral-300 max-w-lg mx-auto text-sm leading-relaxed font-bold"
          >
            Showcase of production-grade systems, AI workflows, and full-stack solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ProjectCard
            title="Hospital Management System"
            role="Full Stack Wizard"
            description="A comprehensive web portal featuring role-based dashboards, patient scheduling tools, doctor routing portals, and secure OTP email authentication system."
            tech={["React", "Node.js", "Express", "PostgreSQL", "TypeScript"]}
            githubUrl="https://github.com/shabber10/hospital-management-system"
          />
          <ProjectCard
            title="Codegnan Student Portal"
            role="Core Developer"
            description="Premium LMS student dashboard system with customized course video feeds, progress reports, automated task trackers, and integrated OpenAI API elements."
            tech={["Next.js", "React", "Node.js", "MongoDB", "Tailwind CSS"]}
            githubUrl="https://github.com/shabber10/Shabber10"
          />
          <ProjectCard
            title="VoiceWeaver Voice Cloning"
            role="AI Engineer"
            description="Web front-end mapping speech synthesis API outputs to clone voice models with custom tone controls, text-to-speech outputs, and audio file processors."
            tech={["JavaScript", "HTML5", "CSS3", "Python Audio Core"]}
            githubUrl="https://github.com/shabber10/voiceweaver-v1"
          />
          <ProjectCard
            title="Parul Attendance App"
            role="Mobile Developer"
            description="Native Android Kotlin application built to track student classes, sync session attendance logs, and calculate real-time percentage thresholds."
            tech={["Kotlin", "Android SDK", "Firebase DB"]}
            githubUrl="https://github.com/shabber10/ParulUniverstyAttendence"
          />
          <ProjectCard
            title="PU Projection Dashboard"
            role="UI/UX Engineer"
            description="A modern mathematical analytics visualization front-end crafted within 24 hours to project university growth trends and metrics."
            tech={["HTML5", "CSS3", "JavaScript", "Chart.js"]}
            githubUrl="https://github.com/shabber10/PU-Projection"
          />
          <ProjectCard
            title="Harry Potter Conceptual Site"
            role="Fandom Portal"
            description="A beautifully animated scroll-based thematic project showing interactive map layers, custom font layouts, and API-fetched wizarding details."
            tech={["HTML5", "CSS3", "JavaScript"]}
            githubUrl="https://github.com/shabber10/Harry-Potter-website-"
          />
        </div>
      </section>

      {/* SECTION 12: ACHIEVEMENTS DASHBOARD */}
      <section className="relative py-20 px-6 max-w-6xl mx-auto border-t border-white/10">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-white uppercase">
            Achievements Dashboard
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[
            { value: "92%", label: "SSC Percentage" },
            { value: "89.5%", label: "Intermediate Score" },
            { value: "5+", label: "Full Stack Projects" },
            { value: "100+", label: "GitHub Commits" },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              className="glass-panel p-6 rounded-xl border border-white/5 hover:border-indigo-500/35 transition-all duration-300 shadow-md"
            >
              <div className="text-3xl font-black text-indigo-400 mb-1">{stat.value}</div>
              <div className="text-xs text-neutral-350 font-bold uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 13: CORE QUALITIES / PERSONALITY */}
      <section className="relative py-20 px-6 max-w-4xl mx-auto border-t border-white/10">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-white uppercase flex items-center justify-center gap-2">
            <Users className="text-indigo-400 w-6 h-6 animate-pulse" /> Leadership & Qualities
          </h2>
          <p
            className="text-sm text-neutral-300 mt-2 font-bold"
          >
            Key professional traits refined through collaborative development and complex problem solving.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { title: "Team Leadership", desc: "Leading development pods and managing complex software features has built reliable coordination skills." },
            { title: "Agile Methodology", desc: "Applying strict agile practices and clean coding guidelines ensures scalable and robust software delivery." },
            { title: "Smart Problem Solving", desc: "Refining backend structures using algorithms and optimizing workflow tasks efficiently." },
            { title: "High Dedication", desc: "Consistently aiming to exceed goals, especially when shipping large-scale production applications under deadlines." },
          ].map((quality, index) => (
            <div key={index} className="glass-panel p-5 rounded-xl border border-white/5 shadow-md">
              <h4 className="font-bold text-white mb-2">✦ {quality.title}</h4>
              <p className="text-xs text-neutral-300 leading-relaxed font-medium">{quality.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 14: FUTURE ROADMAP */}
      <section className="relative py-24 px-6 max-w-4xl mx-auto border-t border-white/10">
        <div className="text-center mb-12 space-y-2">
          <h2 className="text-2xl md:text-4xl font-bold text-white uppercase">
            Future Roadmap
          </h2>
          <p
            className="text-xs text-indigo-400 uppercase tracking-widest font-bold"
          >
            The Journey Continues...
          </p>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative">
          {/* Connector line for large screens */}
          <div className="hidden md:block absolute left-4 right-4 h-0.5 bg-indigo-200/50 top-1/2 -translate-y-1/2 z-0" />

          {[
            { year: "2026", role: "Software Engineer", desc: "Entering professional SE role" },
            { year: "2027", role: "Senior Developer", desc: "Building scalable platforms" },
            { year: "2028", role: "AI Engineer", desc: "Integrating LLM automation" },
            { year: "2030+", role: "Tech Leader", desc: "Directing engineering teams" },
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className="glass-panel p-5 rounded-xl text-center border border-white/5 w-full md:w-48 relative z-10 hover:border-indigo-500/35 transition-all duration-300 shadow-md"
            >
              <div className="text-xs font-mono text-indigo-400 mb-1">{item.year}</div>
              <div className="font-bold text-white text-sm mb-1">{item.role}</div>
              <div className="text-[10px] text-neutral-400 font-medium">{item.desc}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 15 & 16: HIRE ME & CONTACT */}
      <section id="contact" className="relative py-24 px-6 max-w-4xl mx-auto border-t border-white/10">
        <div className="text-center mb-16 space-y-4">
          <MessageSquare className="text-indigo-400 w-10 h-10 mx-auto animate-pulse" />
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase">
            Hire Me / Contact
          </h2>
          <p className="text-neutral-300 max-w-lg mx-auto text-sm leading-relaxed font-bold">
            I am actively seeking **Software Engineering, AI Development, or Automation Testing** roles. Let's build something remarkable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Contact Details */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white">Get in Touch Directly</h3>
            <p className="text-sm text-neutral-300 leading-relaxed font-bold">
              If you have any job openings, collaborations, or want to verify my certificates, feel free to reach out via email or connect on social media.
            </p>
            <div className="space-y-3 font-mono text-sm font-bold">
              <a
                href="mailto:shabberhussain00@gmail.com"
                className="flex items-center gap-2.5 text-neutral-200 hover:text-indigo-450 transition-colors"
              >
                <Mail className="w-4 h-4 text-indigo-400" /> shabberhussain00@gmail.com
              </a>
              <div className="flex items-center gap-2.5 text-neutral-200">
                <MapPin className="w-4 h-4 text-indigo-400" /> Kurnool, AP / Vadodara, GJ
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <a
                href="/docs/ropods_internship_certificate.pdf"
                download
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20 hover:bg-indigo-650 hover:text-white text-xs font-bold text-indigo-300 transition-all duration-300 shadow-sm"
              >
                <Download className="w-3.5 h-3.5" /> Download CV
              </a>
              <a
                href="/docs/btech_grade_sheets.pdf"
                download
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20 hover:bg-indigo-650 hover:text-white text-xs font-bold text-indigo-300 transition-all duration-300 shadow-sm"
              >
                <FileText className="w-3.5 h-3.5" /> B.Tech Grades
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-panel p-6 rounded-2xl border border-white/5 shadow-md">
            {formSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
                <div className="w-12 h-12 rounded-full bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600">
                  <Send className="w-6 h-6 animate-ping" style={{ animationDuration: "3s" }} />
                </div>
                <h4 className="font-bold text-white text-lg">Message Sent Successfully!</h4>
                <p className="text-xs text-neutral-300">Thank you for reaching out. I'll get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full bg-black/40 border border-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-lg p-2.5 text-sm text-white focus:outline-none transition-all duration-200 placeholder-neutral-500"
                    placeholder="Enter name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full bg-black/40 border border-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-lg p-2.5 text-sm text-white focus:outline-none transition-all duration-200 placeholder-neutral-500"
                    placeholder="Enter email"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    className="w-full bg-black/40 border border-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-lg p-2.5 text-sm text-white focus:outline-none transition-all duration-200 resize-none placeholder-neutral-500"
                    placeholder="Describe your role or request..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-indigo-600 text-white font-bold uppercase text-xs tracking-wider flex items-center justify-center gap-2 hover:bg-indigo-500 transition-colors shadow-md cursor-pointer"
                >
                  Send Message <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-white/10 text-center text-xs text-neutral-400 px-6">
        <p className="flex items-center justify-center gap-1.5 mb-2 font-medium">
          Made with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> by Shabber Hussain © {new Date().getFullYear()}
        </p>
        <p className="font-mono text-[10px] text-neutral-400/60">
          Next.js • React • Tailwind CSS • Framer Motion
        </p>
      </footer>
    </div>
  );
}
