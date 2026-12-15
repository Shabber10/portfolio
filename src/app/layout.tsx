import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shabber Hussain | Full-Stack, AI Automation & Mobile Engineer",
  description:
    "3D interactive portfolio of Shabber Hussain — 2026 B.Tech CSE (AI & DS) graduate, ROPODS AI Automation Intern, and Codegnan Hackathon Winner building Full-Stack, GenAI, and Mobile applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#f8fafc] text-[#0f172a] font-sans">{children}</body>
    </html>
  );
}
