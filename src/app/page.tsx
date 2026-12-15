"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Box,
  Briefcase,
  CheckCircle2,
  Code2,
  Compass,
  ExternalLink,
  Eye,
  GitBranch,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Menu,
  Phone,
  Rocket,
  Send,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";

import Contact3DGlobe from "@/components/Contact3DGlobe";
import FullSite3DWorld, { Selected3DObject } from "@/components/FullSite3DWorld";
import ProjectCard, { ProjectItem } from "@/components/ProjectCard";
import SkillsShowcase from "@/components/SkillsShowcase";
import TechBallGrid from "@/components/TechBallGrid";
import Tilt3DCard from "@/components/Tilt3DCard";

const PROJECTS: ProjectItem[] = [
  {
    id: "careerpilot",
    title: "CareerPilot AI",
    subtitle: "Autonomous Job Search & ATS Agent",
    date: "Dec 2026",
    status: "Live Deployed",
    category: "AI & Agents",
    badge: "Live on Render",
    description:
      "Multi-user job discovery and application portal scraping company boards concurrently, generating tailored 1-page ATS PDFs with Playwright, multi-provider LLM routing (Gemini, Groq, OpenAI), HR directory outreach, and interview prep.",
    architecture:
      "FastAPI backend + Supabase PostgreSQL + React/Vite/Tailwind frontend + Playwright Chromium PDF renderer + concurrent ATS job scrapers + multi-provider LLM router.",
    features: [
      "Concurrent job board discovery & deterministic match scoring",
      "Verified-fact 1-page ATS PDF generator & JD Full-Match mode",
      "Pre-2015 HR & Recruiting directory with 1-click LinkedIn connection notes",
      "Interactive AI Job Agent chat drawer & interview prep generator",
    ],
    techStack: ["Python", "FastAPI", "React", "Tailwind CSS", "Supabase", "Playwright", "Gemini / Groq"],
    githubUrl: "https://github.com/Shabber10/Job-search-Agent",
    demoUrl: "https://shabber-job-portal.onrender.com",
  },
  {
    id: "resumebuilder",
    title: "ResumeBuilder AI",
    subtitle: "Standalone 1-Page ATS Resume Agent",
    date: "Dec 2026",
    status: "Live Deployed",
    category: "AI & Agents",
    badge: "Live on Render",
    description:
      "Automated ATS resume builder extracting candidate projects and skills from GitHub, portfolio sites, and LeetCode GraphQL into strict 1-page Playwright PDFs with JD-tailored and General modes.",
    architecture:
      "Dockerized FastAPI service + GitHub REST/LeetCode GraphQL extractors + Playwright headless PDF engine + Supabase auth & storage.",
    features: [
      "Automated profile extraction from GitHub, portfolio URLs, and LeetCode",
      "Strict 1-page ATS layout optimization with JD keyword alignment",
      "General (No-JD) & JD-tailored generation modes with mandatory validation",
    ],
    techStack: ["Python", "FastAPI", "React", "Playwright", "Supabase", "GitHub API", "LeetCode GraphQL"],
    githubUrl: "https://github.com/Shabber10/resume-builder-agent",
    demoUrl: "https://resume-builder-agent-07x8.onrender.com",
  },
  {
    id: "kisandirect",
    title: "KisanDirect",
    subtitle: "Farmer-to-Consumer Marketplace",
    date: "Nov – Dec 2026",
    status: "Live Deployed",
    category: "Full-Stack",
    badge: "Hackathon Winner",
    description:
      "Full-stack agricultural marketplace with role-based farmer, consumer, and admin portals, expanding hexagon-ring geolocation discovery, Razorpay checkout, Capacitor 8 Android app, and English/Telugu/Hindi localization.",
    architecture:
      "React 18 + Vite + Tailwind CSS + Capacitor 8 Android wrapper connected to Flask 3 + SQLAlchemy + JWT + Supabase PostgreSQL + Razorpay webhooks.",
    features: [
      "Role-based Farmer, Consumer, and Admin portals with JWT auth",
      "Expanding hexagon-ring geolocation discovery & Razorpay payments",
      "Multilingual localization (English, Telugu, Hindi) + Android APK build",
    ],
    techStack: ["React 18", "Vite", "Tailwind CSS", "Flask 3", "SQLAlchemy", "JWT", "Capacitor 8", "Razorpay"],
    githubUrl: "https://github.com/Shabber10/Farmer-Consumer-App",
    demoUrl: "https://farmer-consumer-app.onrender.com",
  },
  {
    id: "stocksense",
    title: "StockSense India",
    subtitle: "AI-Powered NSE Stock Analytics Dashboard",
    date: "Jul 2026",
    status: "Live Deployed",
    category: "AI & Agents",
    badge: "2,360+ NSE Stocks",
    description:
      "Real-time financial analytics dashboard covering 2,360+ NSE-listed companies with live market quotes, news feeds, corporate announcements, fuzzy search, and Gemini AI BUY/SELL/HOLD insights.",
    architecture:
      "Python backend aggregating NSE market feeds + local fallback caching + Google Gemini structured insight engine + responsive dashboard UI.",
    features: [
      "Live quotes & news tracking across 2,360+ NSE-listed companies",
      "Fuzzy company search, watchlists, and corporate announcements",
      "Gemini AI BUY/SELL/HOLD summaries with retry & fallback logic",
    ],
    techStack: ["Python", "JavaScript", "Gemini API", "Market-Data APIs", "Render"],
    githubUrl: "https://github.com/Shabber10/StockSence_India",
    demoUrl: "https://stocksence-india.onrender.com",
  },
  {
    id: "voiceweaver",
    title: "VoiceWeaver v2",
    subtitle: "Multilingual Neural TTS & OCR Studio",
    date: "May – Jul 2026",
    status: "Live Deployed",
    category: "Full-Stack",
    description:
      "Multilingual speech and OCR web app combining Microsoft Edge Neural TTS, SSML pitch/speed control, Tesseract.js OCR with zoom/pan inspection, Web Audio API filtering, and Express caching.",
    architecture:
      "Node.js + Express backend with cached Edge Neural TTS audio synthesis + client-side Tesseract.js OCR + Web Audio API playback controls.",
    features: [
      "Multilingual Edge Neural TTS with SSML pitch & speed control",
      "Tesseract.js OCR extraction with interactive zoom & pan preview",
      "Cached audio playback and downloadable speech output",
    ],
    techStack: ["Node.js", "Express.js", "JavaScript", "Tesseract.js", "Edge Neural TTS", "SSML"],
    githubUrl: "https://github.com/Shabber10/voiceweaver-v2",
    demoUrl: "https://voiceweaver-v2.onrender.com",
  },
  {
    id: "consistrack",
    title: "ConsisTrack (todo-clock-notes)",
    subtitle: "Android Productivity, Focus & Alarm App",
    date: "2026",
    status: "Completed",
    category: "Mobile",
    description:
      "Cross-platform productivity, habit, goal, and time-tracking Android application featuring native full-screen alarms, Pomodoro focus timer, app-blocking, and Excel schedule synchronization.",
    architecture:
      "React Native + Expo + TypeScript UI integrated with native Kotlin alarm/app-blocking modules and local SQLite persistence.",
    features: [
      "Native Kotlin full-screen alarm & focus app-blocking modules",
      "Pomodoro timer, habit streaks, and SQLite offline persistence",
      "Excel schedule import/export synchronization",
    ],
    techStack: ["React Native", "Expo", "TypeScript", "Kotlin", "SQLite"],
    githubUrl: "https://github.com/Shabber10/todo-clock-notes",
  },
  {
    id: "careweave",
    title: "CareWeave HMS",
    subtitle: "Full-Stack Hospital Management System",
    date: "2026",
    status: "Completed",
    category: "Full-Stack",
    description:
      "Hospital Management System with role-based doctor, patient, and admin dashboards, appointment scheduling, OTP email authentication, and modular TypeScript + PostgreSQL architecture.",
    architecture:
      "TypeScript + React frontend communicating with Node.js/Express REST APIs, OTP email verification, and PostgreSQL relational schema.",
    features: [
      "Role-based Doctor, Patient, and Admin dashboards",
      "OTP email authentication & appointment routing workflows",
      "Relational PostgreSQL schema for clinical records",
    ],
    techStack: ["TypeScript", "React", "Node.js", "Express", "PostgreSQL"],
    githubUrl: "https://github.com/Shabber10/hospital-management-system",
  },
  {
    id: "shap",
    title: "Interpretable AI (SHAP)",
    subtitle: "Explainable Loan Prediction Framework",
    date: "2025",
    status: "Experimental",
    category: "AI & Agents",
    description:
      "Explainable machine learning web application using XGBoost and SHAP values to visualize feature attributions and transparent decision reasoning on loan approval datasets.",
    architecture:
      "Python + Flask inference server running trained XGBoost models and computing SHAP feature-attribution explanations.",
    features: [
      "XGBoost binary classification on loan approval features",
      "Per-prediction SHAP waterfall/feature-importance explanations",
      "Flask web interface for interactive scenario testing",
    ],
    techStack: ["Python", "Flask", "XGBoost", "SHAP", "Scikit-learn"],
    githubUrl: "https://github.com/Shabber10/interpretable-ai-shap-framework",
  },
];

const STUDY_GUIDES = [
  {
    name: "ALL-PYQ-Papers",
    desc: "Curated archive of State Board, CBSE, JEE, UPSC-CSE, CAPF, CDS & NDA previous year papers.",
    url: "https://github.com/Shabber10/ALL-PYQ-Papers",
  },
  {
    name: "DSA-in-Python",
    desc: "Data Structures & Algorithms implemented cleanly in Python for technical interviews.",
    url: "https://github.com/Shabber10/DSA-in-Python",
  },
  {
    name: "PYTHON",
    desc: "Structured Python programming notes from fundamentals to OOP and scripting.",
    url: "https://github.com/Shabber10/PYTHON",
  },
  {
    name: "FLASK",
    desc: "Flask fundamentals, routing, templates, REST APIs, and database integration.",
    url: "https://github.com/Shabber10/FLASK",
  },
  {
    name: "MySQL",
    desc: "Comprehensive MySQL notes covering setup, constraints, CRUD, joins, and queries.",
    url: "https://github.com/Shabber10/MySQL",
  },
];

const CERTIFICATIONS = [
  { name: "Cisco Python Essentials 1 & 2", url: "https://www.credly.com/users/shabber10" },
  { name: "Infosys Database & SQL", url: "https://www.credly.com/users/shabber10" },
  { name: "Udemy Generative AI", url: "https://github.com/Shabber10" },
];

const ACHIEVEMENTS = [
  {
    title: "Codegnan Hackathon Winner (Team Lead)",
    detail: "Led team to build and win with KisanDirect — full-stack farmer-to-consumer marketplace.",
  },
  {
    title: "Hacktoberfest 2023 Contributor",
    detail: "Contributed merged open-source pull requests across community repositories.",
  },
  {
    title: "Google Cloud Innovator & Arcade Participant",
    detail: "Completed cloud infrastructure, container, and AI hands-on labs.",
  },
];

const ZONES = [
  { label: "01 Workspace", href: "#about", zone: 0 },
  { label: "02 Journey", href: "#experience", zone: 1 },
  { label: "03 Universe", href: "#projects", zone: 2 },
  { label: "04 Galaxy", href: "#skills", zone: 3 },
  { label: "05 Planet", href: "#contact", zone: 4 },
];

export default function Home() {
  const [filter, setFilter] = useState<"All" | "AI & Agents" | "Full-Stack" | "Mobile">("All");
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [inspectMode, setInspectMode] = useState(false);
  const [targetZone, setTargetZone] = useState<number | null>(null);
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [contactSent, setContactSent] = useState(false);

  const visibleProjects = PROJECTS.filter((p) => {
    const catOk = filter === "All" || p.category === filter;
    const techOk =
      !selectedTech ||
      p.techStack.some((t) => t.toLowerCase().includes(selectedTech.toLowerCase()));
    return catOk && techOk;
  });

  const navLinks = [
    { href: "#about", label: "Workspace" },
    { href: "#experience", label: "Journey" },
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#credentials", label: "Credentials" },
    { href: "#contact", label: "Contact" },
  ];

  const jumpToZone = (z: { href: string; zone: number }) => {
    setInspectMode(false);
    setTargetZone(z.zone);
    const el = document.querySelector(z.href);
    el?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => setTargetZone(null), 900);
  };

  const handleSelect3DObject = (obj: Selected3DObject) => {
    if (obj.type === "project") {
      const found = PROJECTS.find((p) => p.id === obj.id);
      if (found) {
        setInspectMode(false);
        setSelectedProject(found);
      }
    } else if (obj.type === "milestone") {
      jumpToZone(ZONES[1]);
    } else if (obj.type === "workspace") {
      jumpToZone(ZONES[0]);
    } else if (obj.type === "contact") {
      jumpToZone(ZONES[4]);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${contactForm.name || "Recruiter"}`);
    const body = encodeURIComponent(
      `Name: ${contactForm.name}\nEmail: ${contactForm.email}\n\n${contactForm.message}`
    );
    window.location.href = `mailto:shabberhussain934@gmail.com?subject=${subject}&body=${body}`;
    setContactSent(true);
    setTimeout(() => setContactSent(false), 4000);
  };

  return (
    <div className="relative min-h-screen bg-[#050816] text-slate-50">
      {/* Persistent Full-Viewport 3D Developer Universe */}
      <FullSite3DWorld
        inspectMode={inspectMode}
        targetZone={targetZone}
        onSelectObject={handleSelect3DObject}
      />

      {/* Top Glass Navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#050816]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#" className="flex items-center gap-2.5">
            <img
              src="/avatar.png"
              alt="Shabber Hussain"
              className="h-9 w-9 rounded-xl border border-cyan-400/40 object-cover shadow-sm"
            />
            <div>
              <span className="block text-sm font-bold tracking-tight text-white">
                Shabber Hussain
              </span>
              <span className="block text-[11px] font-medium text-cyan-400">
                3D Developer Universe
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setInspectMode(false)}
                className="text-xs font-semibold text-slate-300 transition-colors hover:text-cyan-400"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              onClick={() => setInspectMode((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                inspectMode
                  ? "border-emerald-400 bg-emerald-500/20 text-emerald-200"
                  : "border-cyan-400/40 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20"
              }`}
            >
              <Box className="h-3.5 w-3.5" />
              {inspectMode ? "Exit 3D Orbit" : "Explore 3D World"}
            </button>
            <a
              href="https://github.com/Shabber10"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-slate-500"
            >
              <GitBranch className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/shabber-hussain-0895711ab/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-500"
            >
              <Globe className="h-3.5 w-3.5" />
              LinkedIn
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenu((v) => !v)}
            aria-label="Toggle navigation"
            className="rounded-lg border border-slate-700 bg-slate-900 p-2 text-slate-200 md:hidden"
          >
            {mobileMenu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {mobileMenu && (
          <div className="border-t border-slate-800 bg-[#050816]/95 px-4 py-3 md:hidden">
            <div className="flex flex-col gap-2">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setMobileMenu(false);
                    setInspectMode(false);
                  }}
                  className="rounded-lg px-2 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-800"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* 3D Orbit Inspect Mode Banner */}
      {inspectMode && (
        <div className="fixed left-1/2 top-20 z-40 -translate-x-1/2 rounded-2xl border border-cyan-400/40 bg-[#0a0f24]/90 px-4 py-2.5 text-center shadow-xl backdrop-blur-md">
          <p className="text-xs font-bold text-cyan-200">
            3D Universe Orbit Active — Drag to orbit, Scroll to zoom, Click any 3D Project or Milestone to inspect
          </p>
        </div>
      )}

      {/* Floating 3D Universe HUD */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-700/80 bg-[#0a0f24]/90 p-1.5 shadow-xl backdrop-blur-md">
        <button
          type="button"
          onClick={() => setInspectMode((v) => !v)}
          className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-[11px] font-bold transition-colors cursor-pointer ${
            inspectMode
              ? "bg-emerald-500 text-slate-950"
              : "bg-blue-600 text-white hover:bg-blue-500"
          }`}
        >
          {inspectMode ? <Eye className="h-3.5 w-3.5" /> : <Compass className="h-3.5 w-3.5" />}
          {inspectMode ? "Show UI" : "3D Orbit"}
        </button>
        {ZONES.map((z) => (
          <button
            key={z.label}
            type="button"
            onClick={() => jumpToZone(z)}
            className="hidden rounded-lg px-2 py-1.5 text-[11px] font-semibold text-slate-300 hover:bg-blue-500/20 hover:text-cyan-300 sm:inline-block cursor-pointer"
          >
            {z.label}
          </button>
        ))}
      </div>

      {/* Spatial UI Layer */}
      <main
        className={`relative z-10 mx-auto max-w-6xl space-y-24 px-4 py-10 transition-opacity duration-300 sm:px-6 sm:py-16 ${
          inspectMode ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        {/* Environment 01: Developer Workspace */}
        <section id="about" className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <Tilt3DCard intensity={4}>
              <div className="universe-glass space-y-6 rounded-3xl p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-4">
                  <img
                    src="/avatar.png"
                    alt="Shabber Hussain profile"
                    className="h-20 w-20 rounded-2xl border-2 border-cyan-400/50 object-cover shadow-lg"
                  />
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-0.5 text-[11px] font-semibold text-cyan-300">
                      <Sparkles className="h-3 w-3" />
                      Environment 01 · Developer Workspace
                    </div>
                    <h2 className="text-lg font-bold text-white">Shabber Hussain</h2>
                    <p className="text-xs font-medium text-blue-300">
                      Python Full Stack Developer | AI &amp; GenAI Developer | Mobile Application Developer
                    </p>
                  </div>
                </div>

                <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl sm:leading-[1.15]">
                  Engineering{" "}
                  <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                    Full-Stack, GenAI &amp; Mobile
                  </span>{" "}
                  Applications.
                </h1>

                <p className="text-sm leading-relaxed text-slate-300">
                  2026 B.Tech CSE (AI &amp; DS) graduate from Parul University (<strong>7.26 CGPA</strong>, No Backlogs) and former{" "}
                  <strong>AI Automation Intern at ROPODS (SoC Optimum Pvt. Ltd.)</strong>, building production web platforms, automated QA suites, and cross-platform Android apps.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-blue-500"
                  >
                    <Rocket className="h-4 w-4" />
                    Explore Projects
                  </a>
                  <button
                    type="button"
                    onClick={() => setInspectMode(true)}
                    className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/10 px-4 py-2.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/20 cursor-pointer"
                  >
                    <Box className="h-4 w-4" />
                    Inspect 3D Universe
                  </button>
                  <a
                    href="https://shabber-job-portal.onrender.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    CareerPilot AI Live
                  </a>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1 sm:grid-cols-4">
                  {[
                    { label: "CGPA (CSE)", value: "7.26 / 10" },
                    { label: "Internship", value: "ROPODS" },
                    { label: "Public Repos", value: "40+" },
                    { label: "Hackathon", value: "Winner" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl border border-slate-700/70 bg-slate-900/60 px-3 py-2"
                    >
                      <p className="text-sm font-extrabold text-white">{stat.value}</p>
                      <p className="text-[11px] font-medium text-slate-400">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Tilt3DCard>
          </motion.div>

          <div className="hidden h-[360px] items-end justify-end lg:col-span-5 lg:flex">
            <div className="universe-glass rounded-2xl px-4 py-2.5 text-right">
              <p className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">
                3D Spatial Camera Active
              </p>
              <p className="text-xs font-medium text-slate-300">
                Scroll to fly through all 5 3D environments
              </p>
            </div>
          </div>
        </section>

        {/* Environment 02: Career Journey */}
        <section id="experience" className="space-y-6">
          <div className="universe-glass inline-block rounded-2xl px-5 py-3">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              Environment 02 · Career Journey
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Industry Internship &amp; Academic Track
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Tilt3DCard intensity={6}>
              <div className="universe-glass flex h-full flex-col justify-between rounded-2xl p-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-blue-400/30 bg-blue-500/15 px-2.5 py-1 text-xs font-semibold text-blue-300">
                      <Briefcase className="h-3.5 w-3.5" />
                      Internship Experience
                    </span>
                    <span className="font-mono text-xs text-slate-400">Jan 2026 – Apr 2026</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">AI Automation Intern</h3>
                    <p className="text-xs font-semibold text-cyan-300">
                      ROPODS (SoC Optimum Pvt. Ltd.) · Bengaluru, India
                    </p>
                  </div>
                  <ul className="space-y-2 text-xs leading-relaxed text-slate-300">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      Automated QA test-case and validation dataset workflows using Python, Pytest, and AI-assisted generation tools, significantly accelerating manual test preparation.
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      Executed automated validation scripts on Android applications using Appium, debugging element locators and inspecting device logs across test runs.
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      Maintained reproducible regression suites across mobile and web builds using Git and GitHub pull requests.
                    </li>
                  </ul>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-800 pt-3">
                  {["Python", "Pytest", "Appium", "Selenium", "Git", "GitHub"].map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-slate-700 bg-slate-900/70 px-2 py-0.5 text-[11px] font-medium text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Tilt3DCard>

            <Tilt3DCard intensity={6}>
              <div className="universe-glass flex h-full flex-col justify-between rounded-2xl p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-violet-400/30 bg-violet-500/15 px-2.5 py-1 text-xs font-semibold text-violet-300">
                      <GraduationCap className="h-3.5 w-3.5" />
                      Education
                    </span>
                    <span className="font-mono text-xs text-slate-400">2020 – 2026</span>
                  </div>

                  <div className="space-y-3">
                    <div className="rounded-xl border border-slate-700/80 bg-slate-900/60 p-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-bold text-white">
                          B.Tech in Computer Science Engineering (AI &amp; DS)
                        </h3>
                        <span className="rounded bg-blue-500/20 px-2 py-0.5 text-[11px] font-bold text-blue-300">
                          7.26 CGPA
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-400">
                        Parul University, Vadodara, Gujarat · 2022 – 2026 (No Backlogs)
                      </p>
                    </div>

                    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-3.5">
                      <h4 className="text-xs font-bold text-white">Intermediate (MPC)</h4>
                      <p className="mt-0.5 text-xs text-slate-400">
                        Sri Chaitanya Junior College, Kurnool, AP · 2020 – 2022
                      </p>
                    </div>

                    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-3.5">
                      <h4 className="text-xs font-bold text-white">Secondary School Certificate (SSC)</h4>
                      <p className="mt-0.5 text-xs text-slate-400">
                        Keshava Reddy Residential School, Nandyala, AP · 2020
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </section>

        {/* Environment 03: Project Universe */}
        <section id="projects" className="space-y-6">
          <div className="universe-glass flex flex-col gap-3 rounded-2xl p-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                Environment 03 · Project Universe
              </span>
              <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Projects &amp; Live Deployments
              </h2>
              {selectedTech && (
                <div className="mt-2 flex items-center gap-2 text-xs text-cyan-300">
                  <span>Filtered by technology: <strong>{selectedTech}</strong></span>
                  <button
                    type="button"
                    onClick={() => setSelectedTech(null)}
                    className="rounded bg-slate-800 px-2 py-0.5 text-[11px] text-slate-200 hover:bg-slate-700 cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {(["All", "AI & Agents", "Full-Stack", "Mobile"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    filter === tab
                      ? "border-cyan-400 bg-cyan-500/20 text-cyan-200"
                      : "border-slate-700 bg-slate-900/70 text-slate-300 hover:border-slate-500"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                highlighted={Boolean(selectedTech)}
                onSelect={(p) => setSelectedProject(p)}
              />
            ))}
          </div>
        </section>

        {/* Environment 04: Technology Galaxy */}
        <section id="skills" className="space-y-6">
          <div className="universe-glass inline-block rounded-2xl px-5 py-3">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              Environment 04 · Technology Galaxy
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Technical Skills &amp; Architecture
            </h2>
          </div>
          <TechBallGrid
            selectedTech={selectedTech}
            onSelectTech={(tech) => {
              setSelectedTech(tech);
              if (tech) {
                document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
              }
            }}
          />
          <SkillsShowcase selectedTech={selectedTech} onSelectTech={setSelectedTech} />
        </section>

        {/* Credentials & Open Source Study Guides */}
        <section id="credentials" className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <div className="universe-glass inline-flex items-center gap-2 rounded-2xl px-4 py-2.5">
              <Trophy className="h-5 w-5 text-cyan-400" />
              <h2 className="text-xl font-extrabold text-white">
                Achievements &amp; Certifications
              </h2>
            </div>

            <div className="space-y-3">
              {ACHIEVEMENTS.map((ach) => (
                <Tilt3DCard key={ach.title} intensity={5}>
                  <div className="universe-glass rounded-2xl p-4">
                    <h3 className="text-sm font-bold text-white">{ach.title}</h3>
                    <p className="mt-1 text-xs text-slate-300">{ach.detail}</p>
                  </div>
                </Tilt3DCard>
              ))}
            </div>

            <div className="universe-glass rounded-2xl p-4">
              <div className="mb-2.5 flex items-center gap-2">
                <Award className="h-4 w-4 text-emerald-400" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Verified Certifications
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {CERTIFICATIONS.map((cert) => (
                  <a
                    key={cert.name}
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25"
                  >
                    {cert.name}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-6">
            <div className="universe-glass inline-flex items-center gap-2 rounded-2xl px-4 py-2.5">
              <BookOpen className="h-5 w-5 text-violet-400" />
              <h2 className="text-xl font-extrabold text-white">
                Open-Source Study Guides
              </h2>
            </div>

            <div className="space-y-2.5">
              {STUDY_GUIDES.map((guide) => (
                <a
                  key={guide.name}
                  href={guide.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="universe-glass flex items-center justify-between gap-3 rounded-2xl p-4 transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <Code2 className="h-4 w-4 text-cyan-400" />
                      <h3 className="text-sm font-bold text-white">{guide.name}</h3>
                    </div>
                    <p className="mt-1 text-xs text-slate-300">{guide.desc}</p>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Environment 05: Contact Planet */}
        <section id="contact" className="universe-glass rounded-3xl p-6 sm:p-8">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            <div className="space-y-4 md:col-span-7">
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                Environment 05 · Contact Planet
              </span>
              <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
                Let&apos;s build something impactful together.
              </h2>
              <p className="flex items-center gap-1.5 text-xs text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                Hyderabad, Telangana, India · Open to relocation across India
              </p>

              <form onSubmit={handleContactSubmit} className="space-y-3 pt-1">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    required
                    placeholder="Your Name"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Your Email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <textarea
                  required
                  rows={3}
                  placeholder="Message or role details..."
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
                />
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-500 cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Send Message
                  </button>
                  <a
                    href="mailto:shabberhussain934@gmail.com"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-xs font-semibold text-slate-200 hover:border-slate-500"
                  >
                    <Mail className="h-3.5 w-3.5 text-cyan-400" />
                    shabberhussain934@gmail.com
                  </a>
                  <a
                    href="tel:+917899746857"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-xs font-semibold text-slate-200 hover:border-slate-500"
                  >
                    <Phone className="h-3.5 w-3.5 text-emerald-400" />
                    +91 7899746857
                  </a>
                </div>
                {contactSent && (
                  <p className="text-xs font-medium text-emerald-400">
                    Opening your mail client to deliver the message to shabberhussain934@gmail.com.
                  </p>
                )}
              </form>
            </div>

            <div className="md:col-span-5">
              <div className="rounded-2xl border border-slate-700/80 bg-slate-950/60 p-2">
                <Contact3DGlobe />
                <p className="pb-1 text-center text-[11px] font-medium text-slate-400">
                  Drag to rotate 3D Earth · Green beacon: Hyderabad, India
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Project Architecture Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProject.title} details`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="universe-glass max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-lg border border-cyan-400/30 bg-cyan-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-300">
                    {selectedProject.status}
                  </span>
                  <span className="font-mono text-xs text-slate-400">{selectedProject.date}</span>
                </div>
                <h3 className="mt-2 text-xl font-extrabold text-white">{selectedProject.title}</h3>
                <p className="text-xs font-semibold text-blue-300">{selectedProject.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="rounded-xl border border-slate-700 bg-slate-900 p-2 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-slate-300">
              {selectedProject.description}
            </p>

            <div className="mt-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-violet-300">
                <Layers className="h-3.5 w-3.5" />
                System Architecture
              </div>
              <p className="text-xs leading-relaxed text-slate-300">
                {selectedProject.architecture}
              </p>
            </div>

            <div className="mt-4">
              <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                Key Features
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {selectedProject.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {selectedProject.techStack.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-slate-200"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5 border-t border-slate-800 pt-4">
              {selectedProject.demoUrl && (
                <a
                  href={selectedProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open Live Demo
                </a>
              )}
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-slate-500"
              >
                <GitBranch className="h-3.5 w-3.5" />
                View Source on GitHub
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
