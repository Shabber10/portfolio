"use client";

import { useEffect, useState } from "react";
import {
  Award,
  BookOpen,
  Box,
  Briefcase,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  ExternalLink,
  FileText,
  GitBranch,
  Globe,
  Layers,
  Mail,
  MapPin,
  Phone,
  Rocket,
  Send,
  Sparkles,
  X,
} from "lucide-react";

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
    problem: "Freshers spend hours manually tailoring resumes, scanning fragmented job boards, and tracking applications.",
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
    problem: "Extracting verified project/skill data from GitHub & LeetCode into a strict 1-page ATS PDF without fabrication.",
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
    problem: "Small farmers lose margins to middlemen while urban buyers lack direct farm-to-doorstep produce access.",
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
    problem: "Retail investors need fast NSE market quotes, news, and structured AI insights in one unified dashboard.",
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
    problem: "Reading printed/scanned multilingual documents aloud requires reliable OCR paired with natural neural speech.",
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
    problem: "Standard to-do apps fail when users miss notifications or get distracted by other apps during focus blocks.",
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
    problem: "Clinics need unified role-based scheduling and OTP-secured patient/doctor access instead of paper records.",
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
    problem: "Black-box loan approval ML models lack transparency for applicants and loan officers.",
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

const MILESTONES = [
  {
    id: "ropods",
    title: "AI Automation Intern — ROPODS",
    period: "Jan 2026 – Apr 2026 · Bengaluru",
    badge: "Internship",
    points: [
      "Automated QA test-case and validation dataset workflows using Python, Pytest, and AI-assisted generation tools.",
      "Executed Android validation scripts using Appium, debugging element locators and inspecting device logs.",
      "Maintained reproducible regression suites across mobile and web builds using Git & GitHub.",
    ],
  },
  {
    id: "parul",
    title: "B.Tech CSE (AI & DS) — Parul University",
    period: "2022 – 2026 · Vadodara, Gujarat",
    badge: "7.26 CGPA · No Backlogs",
    points: [
      "Coursework in Data Structures, Algorithms, DBMS, Machine Learning, Operating Systems, and Cloud Computing.",
      "Intermediate (MPC) at Sri Chaitanya Junior College, Kurnool (2020–2022); SSC at Keshava Reddy Residential School (2020).",
    ],
  },
  {
    id: "codegnan",
    title: "Codegnan Hackathon Winner & Credentials",
    period: "2023 – 2026",
    badge: "Team Lead",
    points: [
      "Led team to win Codegnan Hackathon with KisanDirect (full-stack farmer-to-consumer marketplace).",
      "Hacktoberfest 2023 Contributor & Google Cloud Innovator / Arcade Participant.",
      "Certifications: Cisco Python Essentials 1 & 2, Infosys Database & SQL, Udemy Generative AI.",
    ],
  },
];

const CERTIFICATIONS = [
  { name: "Cisco Python Essentials 1 & 2", url: "https://www.credly.com/users/shabber10" },
  { name: "Infosys Database & SQL", url: "https://www.credly.com/users/shabber10" },
  { name: "Udemy Generative AI", url: "https://github.com/Shabber10" },
];

const STUDY_GUIDES = [
  { name: "ALL-PYQ-Papers", url: "https://github.com/Shabber10/ALL-PYQ-Papers" },
  { name: "DSA-in-Python", url: "https://github.com/Shabber10/DSA-in-Python" },
  { name: "PYTHON", url: "https://github.com/Shabber10/PYTHON" },
  { name: "FLASK", url: "https://github.com/Shabber10/FLASK" },
  { name: "MySQL", url: "https://github.com/Shabber10/MySQL" },
];

const STATIONS = [
  { id: 0, label: "01 Workspace", short: "Home" },
  { id: 1, label: "02 Journey", short: "Journey" },
  { id: 2, label: "03 Projects", short: "Projects" },
  { id: 3, label: "04 Skills", short: "Skills" },
  { id: 4, label: "05 Contact", short: "Contact" },
];

export default function Home() {
  const [viewMode, setViewMode] = useState<"3d" | "classic">("3d");
  const [station, setStation] = useState(0);
  const [activeMilestone, setActiveMilestone] = useState(MILESTONES[0]);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [contactNotice, setContactNotice] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (viewMode !== "3d") return;
    let lock = false;

    const onWheel = (e: WheelEvent) => {
      if (selectedProject) return;
      if (Math.abs(e.deltaY) < 35 || lock) return;
      lock = true;
      setStation((s) => (e.deltaY > 0 ? Math.min(4, s + 1) : Math.max(0, s - 1)));
      setTimeout(() => {
        lock = false;
      }, 650);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
      if (selectedProject) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        setStation((s) => Math.min(4, s + 1));
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        setStation((s) => Math.max(0, s - 1));
      }
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [viewMode, selectedProject]);

  const handleSelect3DObject = (obj: Selected3DObject) => {
    if (obj.type === "project") {
      const found = PROJECTS.find((p) => p.id === obj.id);
      if (found) {
        setStation(2);
        setSelectedProject(found);
      }
    } else if (obj.type === "milestone") {
      const ms = MILESTONES.find((m) => m.id === obj.id);
      if (ms) {
        setStation(1);
        setActiveMilestone(ms);
      }
    } else if (obj.type === "tech") {
      setStation(3);
      setSelectedTech(obj.id);
    } else if (obj.type === "workspace") {
      setStation(0);
    } else if (obj.type === "contact") {
      setStation(4);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
      setContactNotice("Please fill in your name, email, and message.");
      return;
    }
    const subject = encodeURIComponent(`Portfolio Inquiry from ${contactForm.name}`);
    const body = encodeURIComponent(
      `Name: ${contactForm.name}\nEmail: ${contactForm.email}\n\n${contactForm.message}`
    );
    window.location.href = `mailto:shabberhussain934@gmail.com?subject=${subject}&body=${body}`;
    setContactNotice("Draft opened in your email app. If no mail app is configured, use Copy Email.");
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("shabberhussain934@gmail.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setContactNotice("Email: shabberhussain934@gmail.com");
    }
  };

  const matchingTechProjects = selectedTech
    ? PROJECTS.filter((p) =>
        p.techStack.some((t) => t.toLowerCase().includes(selectedTech.toLowerCase()))
      )
    : [];

  return (
    <div className="relative min-h-screen bg-[#f8fafc] text-slate-900">
      {/* Persistent Full-Viewport 3D Studio World (desktop 3D mode only; hidden on mobile & Classic Resume View) */}
      {viewMode === "3d" && (
        <div className="hidden md:block">
          <FullSite3DWorld
            activeStation={station}
            freeOrbit={true}
            onSelectObject={handleSelect3DObject}
          />
        </div>
      )}

      {/* Top Glass Header */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <img
              src="/avatar.png"
              alt="Shabber Hussain"
              className="h-8 w-8 rounded-lg border border-slate-200 object-cover"
            />
            <div>
              <span className="block text-xs font-bold text-slate-900 sm:text-sm">Shabber Hussain</span>
              <span className="hidden text-[10px] font-medium text-blue-600 sm:block">
                Python Full Stack · AI &amp; GenAI · Mobile Developer
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setViewMode((m) => (m === "3d" ? "classic" : "3d"))}
              className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100 cursor-pointer whitespace-nowrap"
            >
              {viewMode === "3d" ? <FileText className="h-3.5 w-3.5" /> : <Box className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">
                {viewMode === "3d" ? "Classic Resume View" : "Back to 3D Studio"}
              </span>
              <span className="sm:hidden">{viewMode === "3d" ? "Resume" : "3D"}</span>
            </button>
            <a
              href="https://github.com/Shabber10"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 sm:inline-flex"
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
        </div>
      </header>

      {/* === 3D STUDIO SPATIAL HUD MODE === */}
      {viewMode === "3d" ? (
        <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between pt-16 pb-3 px-3 sm:px-6 sm:pb-4">
          {/* Deliberate Mobile-First Avatar Banner (md:hidden) */}
          {station === 0 && (
            <div className="pointer-events-auto mb-2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-sm md:hidden">
              <img
                src="/avatar.png"
                alt="Shabber Hussain"
                className="h-14 w-14 shrink-0 rounded-xl border-2 border-blue-600/20 object-cover"
              />
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-900">Shabber Hussain</p>
                <p className="text-[11px] font-medium text-blue-600">
                  Python Full Stack · AI &amp; GenAI · Mobile
                </p>
                <div className="mt-1 flex gap-2">
                  <a
                    href="https://github.com/Shabber10"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-semibold text-slate-700 underline"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/shabber-hussain-0895711ab/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-semibold text-blue-600 underline"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          )}
          <div className="max-w-md pointer-events-auto my-auto overflow-y-auto max-h-[calc(100vh-140px)]">
            {station === 0 && (
              <div className="studio-panel space-y-3.5 rounded-3xl p-5 sm:p-6">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-0.5 text-[11px] font-semibold text-blue-700">
                  <Sparkles className="h-3 w-3" />
                  01 · Developer Workspace
                </div>
                <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                  Building{" "}
                  <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                    Full-Stack, GenAI &amp; Mobile
                  </span>{" "}
                  Systems.
                </h1>
                <p className="text-xs leading-relaxed text-slate-600">
                  2026 B.Tech CSE (AI &amp; DS) graduate from Parul University (<strong>7.26 CGPA</strong>) and former{" "}
                  <strong>AI Automation Intern at ROPODS</strong>. Drag anywhere in the 3D scene to orbit around the workstation, or scroll to fly through all 5 environments.
                </p>
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-2 text-center">
                    <p className="text-sm font-extrabold text-slate-900">7.26</p>
                    <p className="text-[10px] text-slate-500">CGPA</p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-2 text-center">
                    <p className="text-sm font-extrabold text-slate-900">40+</p>
                    <p className="text-[10px] text-slate-500">Repos</p>
                  </div>
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-2 text-center">
                    <p className="text-sm font-extrabold text-emerald-700">Winner</p>
                    <p className="text-[10px] text-emerald-600">Hackathon</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setStation(2)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 cursor-pointer"
                  >
                    <Rocket className="h-3.5 w-3.5" />
                    View 3D Projects
                  </button>
                  <a
                    href="https://shabber-job-portal.onrender.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    CareerPilot AI
                  </a>
                </div>
              </div>
            )}

            {station === 1 && (
              <div className="studio-panel space-y-3 rounded-3xl p-5 sm:p-6">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-0.5 text-[11px] font-semibold text-blue-700">
                  <Briefcase className="h-3 w-3" />
                  02 · Career, Education &amp; Credentials
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {MILESTONES.map((ms) => (
                    <button
                      key={ms.id}
                      type="button"
                      onClick={() => setActiveMilestone(ms)}
                      className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                        activeMilestone.id === ms.id
                          ? "border-blue-600 bg-blue-600 text-white"
                          : "border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-400"
                      }`}
                    >
                      {ms.id === "ropods" ? "ROPODS" : ms.id === "parul" ? "Parul Univ" : "Codegnan & Certs"}
                    </button>
                  ))}
                </div>
                <div>
                  <span className="text-[11px] font-semibold text-emerald-700">{activeMilestone.badge}</span>
                  <h2 className="text-lg font-extrabold text-slate-900">{activeMilestone.title}</h2>
                  <p className="text-xs text-slate-500">{activeMilestone.period}</p>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {activeMilestone.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5 border-t border-slate-100 pt-2.5">
                  {CERTIFICATIONS.map((c) => (
                    <a
                      key={c.name}
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100"
                    >
                      <Award className="h-3 w-3" />
                      {c.name}
                    </a>
                  ))}
                </div>
              </div>
            )}

            {station === 2 && (
              <div className="studio-panel space-y-3 rounded-3xl p-5">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-0.5 text-[11px] font-semibold text-blue-700">
                  <Rocket className="h-3 w-3" />
                  03 · 3D Project Gallery (Click any 3D Screen)
                </div>
                <h2 className="text-lg font-extrabold text-slate-900">8 Deployed &amp; Open-Source Systems</h2>
                <p className="text-xs text-slate-600">
                  Click any 3D app display screen in the gallery—or select below—to inspect architecture, features, and live demos.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {PROJECTS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedProject(p)}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-800 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 cursor-pointer"
                    >
                      {p.title}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {station === 3 && (
              <div className="studio-panel space-y-3 rounded-3xl p-5">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-0.5 text-[11px] font-semibold text-blue-700">
                  <Code2 className="h-3 w-3" />
                  04 · Tech Cubes &amp; Study Guides (Click any Cube)
                </div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  {selectedTech ? `Projects using ${selectedTech}` : "Skills & Open-Source Study Guides"}
                </h2>
                {selectedTech ? (
                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-1.5">
                      {matchingTechProjects.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setSelectedProject(p)}
                          className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-100 cursor-pointer"
                        >
                          {p.title}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedTech(null)}
                      className="text-[11px] font-semibold text-slate-500 hover:text-slate-900 cursor-pointer"
                    >
                      Reset filter
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-1.5 text-[11px]">
                    {["Python", "FastAPI", "Flask", "React", "Next.js", "PostgreSQL", "Playwright", "Gemini"].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setSelectedTech(t)}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-0.5 font-semibold text-slate-700 hover:border-blue-400 cursor-pointer"
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                )}
                <div className="border-t border-slate-100 pt-2.5">
                  <p className="mb-1.5 flex items-center gap-1 text-[11px] font-bold text-slate-700">
                    <BookOpen className="h-3.5 w-3.5 text-blue-600" />
                    Open-Source Study Guides
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {STUDY_GUIDES.map((g) => (
                      <a
                        key={g.name}
                        href={g.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-700"
                      >
                        {g.name}
                        <ExternalLink className="h-2.5 w-2.5" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {station === 4 && (
              <div className="studio-panel space-y-3 rounded-3xl p-5">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5 text-[11px] font-semibold text-emerald-700">
                  <MapPin className="h-3 w-3" />
                  05 · Contact Hub (Hyderabad, India)
                </div>
                <h2 className="text-lg font-extrabold text-slate-900">Let&apos;s Connect</h2>
                <form onSubmit={handleContactSubmit} className="space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      required
                      placeholder="Name"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400"
                    />
                    <input
                      required
                      type="email"
                      placeholder="Email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400"
                    />
                  </div>
                  <textarea
                    required
                    rows={2}
                    placeholder="Message..."
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400"
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700 cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Send
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-[11px] font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
                    >
                      <Copy className="h-3 w-3 text-blue-600" />
                      {copiedEmail ? "Copied" : "Copy Email"}
                    </button>
                    <a
                      href="tel:+917899746857"
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-[11px] font-semibold text-slate-800"
                    >
                      <Phone className="h-3 w-3 text-emerald-600" />
                      +91 7899746857
                    </a>
                  </div>
                  {contactNotice && (
                    <p className="text-[11px] font-medium text-blue-700">{contactNotice}</p>
                  )}
                </form>
              </div>
            )}
          </div>

          {/* Bottom 5-Environment 3D Navigation Dock */}
          <div className="pointer-events-auto mx-auto flex max-w-full items-center gap-1 overflow-x-auto rounded-2xl border border-slate-200 bg-white/90 p-1.5 shadow-lg backdrop-blur-md sm:gap-1.5">
            <button
              type="button"
              onClick={() => setStation((s) => Math.max(0, s - 1))}
              disabled={station === 0}
              aria-label="Previous 3D environment"
              className="rounded-xl p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            {STATIONS.map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setStation(st.id)}
                className={`rounded-xl px-2.5 py-1.5 text-[11px] font-bold transition-colors cursor-pointer ${
                  station === st.id
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                <span className="hidden sm:inline">{st.label}</span>
                <span className="sm:hidden">{st.short}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => setStation((s) => Math.min(4, s + 1))}
              disabled={station === 4}
              aria-label="Next 3D environment"
              className="rounded-xl p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : (
        /* === CLASSIC ACCESSIBLE RESUME VIEW === */
        <main className="relative z-10 mx-auto max-w-6xl space-y-10 px-4 pt-20 pb-16 sm:px-6">
          <div className="studio-panel rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-4">
              <img src="/avatar.png" alt="Shabber Hussain" className="h-16 w-16 rounded-2xl border border-slate-200 object-cover" />
              <div>
                <h1 className="text-2xl font-extrabold text-slate-900">Shabber Hussain</h1>
                <p className="text-xs font-medium text-blue-600">
                  Python Full Stack Developer | AI &amp; GenAI Developer | Mobile Application Developer
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Hyderabad, India · shabberhussain934@gmail.com · +91 7899746857
                </p>
              </div>
            </div>
          </div>

          <section className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {MILESTONES.map((ms) => (
              <Tilt3DCard key={ms.id} intensity={5}>
                <div className="studio-panel h-full space-y-2.5 rounded-2xl p-5">
                  <span className="inline-block rounded bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-blue-700">
                    {ms.badge}
                  </span>
                  <h2 className="text-base font-bold text-slate-900">{ms.title}</h2>
                  <p className="text-xs text-slate-500">{ms.period}</p>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {ms.points.map((pt) => (
                      <li key={pt}>• {pt}</li>
                    ))}
                  </ul>
                </div>
              </Tilt3DCard>
            ))}
          </section>

          <section className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={(p) => setSelectedProject(p)}
              />
            ))}
          </section>

          <TechBallGrid selectedTech={selectedTech} onSelectTech={setSelectedTech} />
          <SkillsShowcase selectedTech={selectedTech} onSelectTech={setSelectedTech} />
        </main>
      )}

      {/* Project Architecture Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProject.title} details`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="studio-panel max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                    {selectedProject.status}
                  </span>
                  <span className="font-mono text-xs text-slate-500">{selectedProject.date}</span>
                </div>
                <h3 className="mt-2 text-xl font-extrabold text-slate-900">{selectedProject.title}</h3>
                <p className="text-xs font-semibold text-blue-600">{selectedProject.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="rounded-xl border border-slate-200 bg-slate-50 p-2 text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 rounded-2xl border border-blue-100 bg-blue-50/70 p-3.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-blue-700">
                Problem Solved
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-700">
                {selectedProject.problem}
              </p>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              {selectedProject.description}
            </p>

            <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-blue-700">
                <Layers className="h-3.5 w-3.5" />
                System Architecture
              </div>
              <p className="text-xs leading-relaxed text-slate-700">
                {selectedProject.architecture}
              </p>
            </div>

            <div className="mt-4">
              <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                Key Features
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-700">
                {selectedProject.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {selectedProject.techStack.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-800"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5 border-t border-slate-100 pt-4">
              {selectedProject.demoUrl && (
                <a
                  href={selectedProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open Live Demo
                </a>
              )}
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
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
