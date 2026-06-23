"use client";

import { motion } from "framer-motion";
import { Award, Cloud, Cpu, Database, Globe, Shield, Terminal } from "lucide-react";

interface SkillCategory {
  title: string;
  icon: React.ElementType;
  skills: string[];
  color: string;
}

export default function SkillsShowcase() {
  const categories: SkillCategory[] = [
    {
      title: "Programming Languages",
      icon: Terminal,
      skills: ["Python", "Java", "C", "Kotlin", "JavaScript", "TypeScript"],
      color: "from-indigo-500 to-rose-500",
    },
    {
      title: "Web Development",
      icon: Globe,
      skills: ["React", "Next.js", "Node.js", "Express", "HTML5", "CSS3", "Tailwind CSS"],
      color: "from-indigo-500 to-sky-500",
    },
    {
      title: "Databases & Cloud",
      icon: Database,
      skills: ["PostgreSQL", "MySQL", "MongoDB", "Google Cloud Platform (GCP)"],
      color: "from-indigo-500 to-fuchsia-500",
    },
    {
      title: "Testing & AI Automation",
      icon: Cpu,
      skills: ["Selenium WebDriver", "Postman API Testing", "AI-Assisted QA", "Git/GitHub", "LLM Prompting"],
      color: "from-rose-500 to-amber-500",
    },
  ];

  const credentials = [
    {
      name: "Deploying Kubernetes Applications",
      issuer: "Google Cloud",
      date: "May 2025",
      type: "cloud",
      url: "https://www.credly.com/users/shabber10/badges#credly",
    },
    {
      name: "Derive Insights from BigQuery Data",
      issuer: "Google Cloud",
      date: "May 2025",
      type: "cloud",
      url: "https://www.credly.com/users/shabber10/badges#credly",
    },
    {
      name: "Develop Your Google Cloud Network",
      issuer: "Google Cloud",
      date: "May 2025",
      type: "cloud",
      url: "https://www.credly.com/users/shabber10/badges#credly",
    },
    {
      name: "Use Machine Learning APIs on Google Cloud",
      issuer: "Google Cloud",
      date: "May 2025",
      type: "cloud",
      url: "https://www.credly.com/users/shabber10/badges#credly",
    },
    {
      name: "Mitigate Threats & Vulnerabilities (SCC)",
      issuer: "Google Cloud",
      date: "March 2025",
      type: "cloud",
      url: "https://www.credly.com/users/shabber10/badges#credly",
    },
    {
      name: "Build AI Applications with Gemini & Imagen",
      issuer: "Google Cloud",
      date: "Dec 2024",
      type: "ai",
      url: "https://www.credly.com/users/shabber10/badges#credly",
    },
    {
      name: "Build Infrastructure with Terraform on Google Cloud",
      issuer: "Google Cloud",
      date: "Nov 2024",
      type: "cloud",
      url: "https://www.credly.com/users/shabber10/badges#credly",
    },
    {
      name: "Python for Data Science",
      issuer: "IBM",
      date: "2023",
      type: "code",
      url: "https://www.credly.com/users/shabber10/badges#credly",
    },
    {
      name: "Python Essentials 1 & 2",
      issuer: "Cisco Academy",
      date: "2023",
      type: "code",
      url: "https://www.credly.com/users/shabber10/badges#credly",
    },
    {
      name: "Networking Basics",
      issuer: "Cisco Academy",
      date: "2023",
      type: "cloud",
      url: "https://www.credly.com/users/shabber10/badges#credly",
    },
  ];

  return (
    <div className="space-y-16">
      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {categories.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel p-6 rounded-2xl border border-white/5 relative overflow-hidden group shadow-md hover:shadow-[0_12px_24px_rgba(99,102,241,0.08)] hover:border-indigo-500/35 transition-all duration-300"
            >
              {/* Highlight bar */}
              <div className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r ${cat.color}`} />
              
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-white text-lg">{cat.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-sm text-neutral-300 hover:border-indigo-500/35 hover:bg-indigo-500/10 hover:text-indigo-300 transition-all duration-200 cursor-default font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Credly Credentials Showcase */}
      <div className="space-y-6 pt-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/10 pb-4">
          <div>
            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
              <Award className="text-indigo-400 w-6 h-6 animate-bounce" style={{ animationDuration: "3s" }} /> Verified Credentials & Badges
            </h3>
            <p className="text-sm text-neutral-400 font-semibold">
              Verified certifications earned from Google Cloud, IBM, and Cisco.
            </p>
          </div>
          <a
            href="https://www.credly.com/users/shabber10"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-lg bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-xs font-bold uppercase tracking-wider hover:bg-indigo-650 hover:text-white transition-all duration-300 shadow-sm"
          >
            View Credly Profile
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {credentials.map((cred, idx) => (
            <motion.a
              href={cred.url}
              target="_blank"
              rel="noopener noreferrer"
              key={cred.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="glass-panel p-4 rounded-xl flex items-start gap-4 border border-white/5 hover:border-indigo-500/25 hover:bg-white/5 transition-all duration-300 group shadow-md"
            >
              <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 shrink-0 text-indigo-400 group-hover:bg-indigo-500/10 group-hover:border-indigo-500/30 transition-all duration-300">
                {cred.issuer === "Google Cloud" ? (
                  <Cloud className="w-5 h-5" />
                ) : (
                  <Shield className="w-5 h-5" />
                )}
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-sm text-white leading-tight truncate group-hover:text-indigo-400 transition-colors duration-200">
                  {cred.name}
                </h4>
                <p className="text-xs text-neutral-300 mt-1 font-semibold">{cred.issuer}</p>
                <p className="text-[10px] text-neutral-400 mt-0.5 font-mono">{cred.date}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  );
}
