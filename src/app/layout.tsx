import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shabber Hussain | Python Full Stack, AI & GenAI, Mobile Developer",
  description:
    "Interactive 3D Studio Portfolio of Shabber Hussain — Python Full Stack Developer, AI & GenAI Developer, and Mobile Application Developer.",
  openGraph: {
    title: "Shabber Hussain | 3D Portfolio",
    description:
      "Python Full Stack Developer | AI & GenAI Developer | Mobile Application Developer — Interactive 3D Portfolio.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#f8fafc] text-[#0f172a] font-sans">
        {children}
      </body>
    </html>
  );
}
