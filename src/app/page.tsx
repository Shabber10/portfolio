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
  EyeOff,
  GitBranch,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Phone,
  Rocket,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";

import Contact3DGlobe from "@/components/Contact3DGlobe";
import FullSite3DWorld from "@/components/FullSite3DWorld";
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
    category: "AI & Agents",
    badge: "Live on Render",
    description:
      "Multi-user job discovery and application portal scraping company boards concurrently, generating tailored 1-page ATS PDFs with Playwright, multi-provider LLM routing (Gemini, Groq, OpenAI), HR directory outreach, and interview prep.",
    techStack: ["Python", "FastAPI", "React", "Tailwind CSS", "Supabase", "Playwright", "Gemini / Groq"],
    githubUrl: "https://github.com/Shabber10/Job-search-Agent",
    demoUrl: "https://shabber-job-portal.onrender.com",
  },
  {
    id: "resumebuilder",
    title: "ResumeBuilder AI",
    subtitle: "Standalone 1-Page ATS Resume Agent",
    date: "Dec 2026",
    category: "AI & Agents",
    badge: "Live on Render",
    description:
      "Automated ATS resume builder extracting candidate projects and skills from GitHub, portfolio sites, and LeetCode GraphQL into strict 1-page Playwright PDFs with JD-tailored and General modes.",
    techStack: ["Python", "FastAPI", "React", "Playwright", "Supabase", "GitHub API", "LeetCode GraphQL"],
    githubUrl: "https://github.com/Shabber10/resume-builder-agent",
    demoUrl: "https://resume-builder-agent-07x8.onrender.com",
  },
  {
    id: "kisandirect",
    title: "KisanDirect",
    subtitle: "Farmer-to-Consumer Marketplace",
    date: "Nov – Dec 2026",
    category: "Full-Stack",
    badge: "Hackathon Winner",
    description:
      "Full-stack agricultural marketplace with role-based farmer, consumer, and admin portals, expanding hexagon-ring geolocation discovery, Razorpay checkout, Capacitor 8 Android app, and English/Telugu/Hindi localization.",
    techStack: ["React 18", "Vite", "Tailwind CSS", "Flask 3", "SQLAlchemy", "JWT", "Capacitor 8", "Razorpay"],
    githubUrl: "https://github.com/Shabber10/Farmer-Consumer-App",
    demoUrl: "https://farmer-consumer-app.onrender.com",
  },
  {
    id: "stocksense",
    title: "StockSense India",
    subtitle: "AI-Powered NSE Stock Analytics Dashboard",
    date: "Jul 2026",
    category: "AI & Agents",
    badge: "2,360+ NSE Stocks",
    description:
      "Real-time financial analytics dashboard covering 2,360+ NSE-listed companies with live market quotes, news feeds, corporate announcements, fuzzy search, and Gemini AI BUY/SELL/HOLD insights.",
    techStack: ["Python", "JavaScript", "Gemini API", "Market-Data APIs", "Render"],
    githubUrl: "https://github.com/Shabber10/StockSence_India",
    demoUrl: "https://stocksence-india.onrender.com",
  },
  {
    id: "voiceweaver",
    title: "VoiceWeaver v2",
    subtitle: "Multilingual Neural TTS & OCR Studio",
    date: "May – Jul 2026",
    category: "Full-Stack",
    description:
      "Multilingual speech and OCR web app combining Microsoft Edge Neural TTS, SSML pitch/speed control, Tesseract.js OCR with zoom/pan inspection, Web Audio API filtering, and Express caching.",
    techStack: ["Node.js", "Express.js", "JavaScript", "Tesseract.js", "Edge Neural TTS", "SSML"],
    githubUrl: "https://github.com/Shabber10/voiceweaver-v2",
    demoUrl: "https://voiceweaver-v2.onrender.com",
  },
  {
    id: "consistrack",
    title: "ConsisTrack (todo-clock-notes)",
    subtitle: "Android Productivity, Focus & Alarm App",
    date: "2026",
    category: "Mobile",
    description:
      "Cross-platform productivity, habit, goal, and time-tracking Android application featuring native full-screen alarms, Pomodoro focus timer, app-blocking, and Excel schedule synchronization.",
    techStack: ["React Native", "Expo", "TypeScript", "Kotlin", "SQLite"],
    githubUrl: "https://github.com/Shabber10/todo-clock-notes",
  },
  {
    id: "careweave",
    title: "CareWeave HMS",
    subtitle: "Full-Stack Hospital Management System",
    date: "2026",
    category: "Full-Stack",
    description:
      "Hospital Management System with role-based doctor, patient, and admin dashboards, appointment scheduling, OTP email authentication, and modular TypeScript + PostgreSQL architecture.",
    techStack: ["TypeScript", "React", "Node.js", "Express", "PostgreSQL"],
    githubUrl: "https://github.com/Shabber10/hospital-management-system",
  },
  {
    id: "shap",
    title: "Interpretable AI (SHAP)",
    subtitle: "Explainable Loan Prediction Framework",
    date: "2025",
    category: "AI & Agents",
    description:
      "Explainable machine learning web application using XGBoost and SHAP values to visualize feature attributions and transparent decision reasoning on loan approval datasets.",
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
  "Cisco Python Essentials 1 & 2",
  "Infosys Database & SQL",
  "Udemy Generative AI",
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
  { label: "01 Desk", href: "#about", zone: 0 },
  { label: "02 Track", href: "#experience", zone: 1 },
  { label: "03 Projects", href: "#projects", zone: 2 },
  { label: "04 Skills", href: "#skills", zone: 3 },
  { label: "05 Globe", href: "#contact", zone: 4 },
];

export default function Home() {
  const [filter, setFilter] = useState<"All" | "AI & Agents" | "Full-Stack" | "Mobile">("All");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [inspectMode, setInspectMode] = useState(false);
  const [targetZone, setTargetZone] = useState<number | null>(null);

  const visibleProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#experience", label: "Experience" },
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

  return (
    <div className="relative min-h-screen text-slate-900">
      {/* Persistent Full-Site 3D WebGL World */}
      <FullSite3DWorld inspectMode={inspectMode} targetZone={targetZone} />

      {/* Top Glass Navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#" className="flex items-center gap-2.5">
            <img
              src="/avatar.png"
              alt="Shabber Hussain"
              className="h-9 w-9 rounded-xl border border-slate-200 object-cover shadow-sm"
            />
            <div>
              <span className="block text-sm font-bold tracking-tight text-slate-900">
                Shabber Hussain
              </span>
              <span className="block text-[11px] font-medium text-slate-500">
                3D Spatial Portfolio
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setInspectMode(false)}
                className="text-xs font-semibold text-slate-700 transition-colors hover:text-blue-600"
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
                  ? "border-emerald-600 bg-emerald-600 text-white"
                  : "border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100"
              }`}
            >
              {inspectMode ? <EyeOff className="h-3.5 w-3.5" /> : <Box className="h-3.5 w-3.5" />}
              {inspectMode ? "Exit 3D Inspect" : "Explore 3D World"}
            </button>
            <a
              href="https://github.com/Shabber10"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              <GitBranch className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/shabber-hussain-0895711ab/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
            >
              <Globe className="h-3.5 w-3.5" />
              LinkedIn
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenu((v) => !v)}
            aria-label="Toggle navigation"
            className="rounded-lg border border-slate-200 bg-white p-2 text-slate-700 md:hidden"
          >
            {mobileMenu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {mobileMenu && (
          <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
            <div className="flex flex-col gap-2">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setMobileMenu(false);
                    setInspectMode(false);
                  }}
                  className="rounded-lg px-2 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* 3D World Inspect Mode Banner */}
      {inspectMode && (
        <div className="fixed left-1/2 top-20 z-40 -translate-x-1/2 rounded-2xl border border-blue-200 bg-white/95 px-4 py-2.5 text-center shadow-lg backdrop-blur-md">
          <p className="text-xs font-bold text-slate-900">
            3D World Inspect Mode Active — Drag to orbit, Scroll to zoom, Right-drag to pan
          </p>
        </div>
      )}

      {/* Floating 3D Zone Navigator HUD */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200 bg-white/90 p-1.5 shadow-lg backdrop-blur-md">
        <button
          type="button"
          onClick={() => setInspectMode((v) => !v)}
          title="Toggle Free 3D Orbit"
          className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-[11px] font-bold transition-colors cursor-pointer ${
            inspectMode
              ? "bg-emerald-600 text-white"
              : "bg-slate-900 text-white hover:bg-slate-800"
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
            className="hidden rounded-lg px-2 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-700 sm:inline-block cursor-pointer"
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
        {/* Zone 1: Hero with 3D Profile Card + Open Viewport to 3D Workstation */}
        <section id="about" className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <Tilt3DCard intensity={4}>
              <div className="surface-card space-y-6 rounded-3xl p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-4">
                  <img
                    src="/avatar.png"
                    alt="Shabber Hussain GitHub Profile"
                    className="h-20 w-20 rounded-2xl border-2 border-blue-600/20 object-cover shadow-md"
                  />
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-0.5 text-[11px] font-semibold text-blue-700">
                      <Sparkles className="h-3 w-3" />
                      2026 B.Tech CSE (AI &amp; DS)
                    </div>
                    <h2 className="text-lg font-bold text-slate-900">Shabber Hussain</h2>
                    <p className="text-xs text-slate-500">
                      Hyderabad, India · Full-Stack, AI Automation &amp; Mobile
                    </p>
                  </div>
                </div>

                <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl sm:leading-[1.15]">
                  Building Reliable{" "}
                  <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                    Full-Stack, AI &amp; Mobile
                  </span>{" "}
                  Systems.
                </h1>

                <p className="text-sm leading-relaxed text-slate-600">
                  Engineering graduate from Parul University (<strong>7.26 CGPA</strong>, No Backlogs) and former{" "}
                  <strong>AI Automation Intern at ROPODS (SoC Optimum Pvt. Ltd.)</strong>, where I engineered Python &amp; Pytest LLM pipelines that cut QA test preparation time by ~90%.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
                  >
                    <Rocket className="h-4 w-4" />
                    Explore Projects
                  </a>
                  <button
                    type="button"
                    onClick={() => setInspectMode(true)}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
                  >
                    <Box className="h-4 w-4 text-blue-600" />
                    Inspect 3D Scene
                  </button>
                  <a
                    href="https://shabber-job-portal.onrender.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    CareerPilot AI Live
                  </a>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1 sm:grid-cols-4">
                  {[
                    { label: "CGPA (CSE)", value: "7.26 / 10" },
                    { label: "QA Time Saved", value: "~90%" },
                    { label: "GitHub Repos", value: "40+" },
                    { label: "Hackathon", value: "Winner" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2"
                    >
                      <p className="text-sm font-extrabold text-slate-900">{stat.value}</p>
                      <p className="text-[11px] font-medium text-slate-500">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Tilt3DCard>
          </motion.div>

          {/* Right side intentionally left open so the 3D Workstation + 3D Avatar Medallion shine cleanly */}
          <div className="hidden h-[360px] items-end justify-end lg:col-span-5 lg:flex">
            <div className="rounded-2xl border border-slate-200 bg-white/85 px-4 py-2.5 text-right shadow-sm backdrop-blur-md">
              <p className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                3D Spatial Camera Active
              </p>
              <p className="text-xs font-medium text-slate-600">
                Scroll to fly through all 5 3D zones
              </p>
            </div>
          </div>
        </section>

        {/* Zone 2: Experience & Education */}
        <section id="experience" className="space-y-6">
          <div className="inline-block rounded-2xl border border-slate-200 bg-white/85 px-5 py-3 backdrop-blur-md">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Zone 02 · Experience &amp; Education
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Industry Internship &amp; Academic Track
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Tilt3DCard intensity={6}>
              <div className="surface-card flex h-full flex-col justify-between rounded-2xl p-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                      <Briefcase className="h-3.5 w-3.5" />
                      Internship Experience
                    </span>
                    <span className="font-mono text-xs text-slate-500">Jan 2026 – Apr 2026</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">AI Automation Intern</h3>
                    <p className="text-xs font-semibold text-slate-600">
                      ROPODS (SoC Optimum Pvt. Ltd.) · Bengaluru, India
                    </p>
                  </div>
                  <ul className="space-y-2 text-xs leading-relaxed text-slate-600">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      Engineered AI-assisted Python and Pytest test generation pipelines using Gemini, Claude, and Antigravity, cutting manual QA test-case preparation time by ~90%.
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      Executed automated validation scripts on Android applications using Appium, debugging element locators and inspecting device logs across test runs.
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      Maintained reproducible QA regression suites across mobile and web builds using Git and GitHub pull requests.
                    </li>
                  </ul>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3">
                  {["Python", "Pytest", "Appium", "Selenium", "Gemini", "Claude", "GitHub"].map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Tilt3DCard>

            <Tilt3DCard intensity={6}>
              <div className="surface-card flex h-full flex-col justify-between rounded-2xl p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                      <GraduationCap className="h-3.5 w-3.5" />
                      Education
                    </span>
                    <span className="font-mono text-xs text-slate-500">2020 – 2026</span>
                  </div>

                  <div className="space-y-3">
                    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-bold text-slate-900">
                          B.Tech in Computer Science Engineering (AI &amp; DS)
                        </h3>
                        <span className="rounded bg-blue-100 px-2 py-0.5 text-[11px] font-bold text-blue-800">
                          7.26 CGPA
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-600">
                        Parul University, Vadodara, Gujarat · 2022 – 2026 (No Backlogs)
                      </p>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                      <h4 className="text-xs font-bold text-slate-900">Intermediate (MPC)</h4>
                      <p className="mt-0.5 text-xs text-slate-600">
                        Sri Chaitanya Junior College, Kurnool, AP · 2020 – 2022
                      </p>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                      <h4 className="text-xs font-bold text-slate-900">Secondary School Certificate (SSC)</h4>
                      <p className="mt-0.5 text-xs text-slate-600">
                        Keshava Reddy Residential School, Nandyala, AP · 2020
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </section>

        {/* Zone 3: Featured 3D Projects */}
        <section id="projects" className="space-y-6">
          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white/85 p-5 backdrop-blur-md sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Zone 03 · 3D Project Constellation
              </span>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                Projects &amp; Live Deployments
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(["All", "AI & Agents", "Full-Stack", "Mobile"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    filter === tab
                      ? "border-blue-600 bg-blue-600 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        {/* Zone 4: Interactive 3D Tech Spheres + Skills Matrix */}
        <section id="skills" className="space-y-6">
          <div className="inline-block rounded-2xl border border-slate-200 bg-white/85 px-5 py-3 backdrop-blur-md">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Zone 04 · Interactive 3D Tech Spheres
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Technical Skills &amp; Architecture
            </h2>
          </div>
          <TechBallGrid />
          <SkillsShowcase />
        </section>

        {/* Credentials & Open Source Study Guides */}
        <section id="credentials" className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/85 px-4 py-2.5 backdrop-blur-md">
              <Trophy className="h-5 w-5 text-blue-600" />
              <h2 className="text-xl font-extrabold text-slate-950">
                Achievements &amp; Certifications
              </h2>
            </div>

            <div className="space-y-3">
              {ACHIEVEMENTS.map((ach) => (
                <Tilt3DCard key={ach.title} intensity={5}>
                  <div className="surface-card rounded-2xl p-4">
                    <h3 className="text-sm font-bold text-slate-900">{ach.title}</h3>
                    <p className="mt-1 text-xs text-slate-600">{ach.detail}</p>
                  </div>
                </Tilt3DCard>
              ))}
            </div>

            <div className="surface-card rounded-2xl p-4">
              <div className="mb-2.5 flex items-center gap-2">
                <Award className="h-4 w-4 text-emerald-600" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Verified Certifications
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {CERTIFICATIONS.map((cert) => (
                  <span
                    key={cert}
                    className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/85 px-4 py-2.5 backdrop-blur-md">
              <BookOpen className="h-5 w-5 text-blue-600" />
              <h2 className="text-xl font-extrabold text-slate-950">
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
                  className="surface-card flex items-center justify-between gap-3 rounded-2xl p-4 transition-colors hover:border-blue-300"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <Code2 className="h-4 w-4 text-blue-600" />
                      <h3 className="text-sm font-bold text-slate-900">{guide.name}</h3>
                    </div>
                    <p className="mt-1 text-xs text-slate-600">{guide.desc}</p>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Zone 5: Contact + Draggable 3D Globe */}
        <section id="contact" className="surface-card rounded-3xl p-6 sm:p-8">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            <div className="space-y-4 md:col-span-7">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Zone 05 · Global &amp; India Connections
              </span>
              <h2 className="text-2xl font-extrabold text-slate-950 sm:text-3xl">
                Let&apos;s build something impactful together.
              </h2>
              <p className="flex items-center gap-1.5 text-xs text-slate-600">
                <MapPin className="h-3.5 w-3.5 text-blue-600" />
                Hyderabad, Telangana, India · Open to relocation across India
              </p>

              <div className="flex flex-wrap gap-2.5 pt-2">
                <a
                  href="mailto:shabberhussain934@gmail.com"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  <Mail className="h-4 w-4" />
                  shabberhussain934@gmail.com
                </a>
                <a
                  href="tel:+917899746857"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                >
                  <Phone className="h-4 w-4 text-emerald-600" />
                  +91 7899746857
                </a>
                <a
                  href="https://www.credly.com/users/shabber10"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                >
                  <Award className="h-4 w-4 text-blue-600" />
                  Credly
                </a>
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-2">
                <Contact3DGlobe />
                <p className="pb-1 text-center text-[11px] font-medium text-slate-500">
                  Drag to rotate 3D Globe
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
