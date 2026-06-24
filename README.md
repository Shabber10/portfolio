<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=timeGradient&height=250&section=header&text=Shabber's%20Portfolio&fontSize=50&animation=fadeIn&fontAlignY=38&desc=Modern%20Developer%20Portfolio%20%7C%20Next.js%20%7C%20TailwindCSS%20%7C%20Framer%20Motion&descAlignY=56&descAlign=50"/>
</div>

<div align="center">

  [![Netlify Status](https://img.shields.io/badge/Netlify-Live%20Demo-00AD9F?style=for-the-badge&logo=netlify&logoColor=white)](https://shabber.netlify.app/)
  [![GitHub followers](https://img.shields.io/github/followers/Shabber10?style=for-the-badge&color=6e40c9&labelColor=0D1117&label=Followers)](https://github.com/Shabber10?tab=followers)
  [![Profile Views](https://komarev.com/ghpvc/?username=Shabber10&style=for-the-badge&color=6e40c9&label=PROFILE+VIEWS)](https://github.com/Shabber10)

</div>

---

## 🌟 About the Project

This is the repository for my modern, premium developer portfolio website. Built with a sleek dark glassmorphic (glassmorphism) design system, featuring custom mesh gradients, interactive 3D card tilt effects, and a highly responsive layout.

🔗 **Live Website**: **[https://shabber.netlify.app/](https://shabber.netlify.app/)**

---

## 🛠️ Tech Stack & Architecture

- **Framework**: [Next.js](https://nextjs.org/) (React 19, App Router)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Deployment**: [Netlify](https://www.netlify.com/)

<p align="center">
  <a href="https://skillicons.dev">
    <img src="https://skillicons.dev/icons?i=html,css,js,ts,react,nextjs,tailwind,nodejs,express,mysql,git,github,vscode" />
  </a>
</p>

---

## ✨ Features & Interactive Animations

### 📍 Staggered Timeline Roadmap
- **Uniform Card Heights**: All milestone cards on desktop automatically adjust to the tallest card's natural height, preventing content overflows and keeping the grid mathematically clean.
- **Scroll-Sync Glowing Node Animations**: The vertical timeline progress line tracks scroll height. As the line touches a checkpoint circle, both the circle and its matching card immediately light up and glow in their respective color themes (indigo, emerald, rose, amber, fuchsia, cyan).
- **Smooth Inertia Springs**: Scroll progress uses Framer Motion's `useSpring` hook for realistic momentum.

### 💻 3D Card Hover Effects
- Hovering over project cards tilts them in 3D relative to your mouse cursor coordinates, casting reactive shadow gradients and border reflections.

---

## 🚀 Projects Showcased

- **Hospital Management System** ([GitHub](https://github.com/shabber10/hospital-management-system)): Role-based dashboards, schedules, doctor routing, and secure OTP email authentication.
- **Codegnan Student Portal** ([GitHub](https://github.com/shabber10/Shabber10)): Premium LMS dashboard with course feeds, progress trackers, and OpenAI integrations.
- **VoiceWeaver Voice Cloning** ([GitHub](https://github.com/shabber10/voiceweaver-v1)): Speech synthesis cloning interface with custom controls and audio file processors.
- **Parul Attendance App** ([GitHub](https://github.com/shabber10/ParulUniverstyAttendence)): Native Android Kotlin app to track student classes and calculate session attendance.
- **PU Projection Dashboard** ([GitHub](https://github.com/shabber10/PU-Projection)): Real-time mathematical growth analytics visualization dashboard.
- **Harry Potter Conceptual Site** ([GitHub](https://github.com/shabber10/Harry-Potter-website-)): Scroll-based thematic wizarding world interface.

---

## 💻 Getting Started Locally

First, clone the repository:
```bash
git clone https://github.com/Shabber10/portfolio.git
cd portfolio
```

Install the dependencies:
```bash
npm install
```

Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## 📡 Deployment configuration

The site is configured for automatic CI/CD deployment on Netlify using the `netlify.toml` config file:
- **Build Command**: `npm run build`
- **Publish Directory**: `.next`
- **Node.js Version**: Locked to `Node 20` via `.node-version` for build environment stability.
