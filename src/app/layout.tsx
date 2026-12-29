import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bryan Samuel — AI Engineer & iOS Developer",
  description:
    "Portfolio of Bryan Samuel — AI Engineer specializing in Agentic AI, RAG, NLP, Computer Vision, and native Apple ecosystem development (Swift, SwiftUI, Core ML). Ex-AI Intern at BCA and Ex-Tech Intern at Apple Developer Academy @ UC Surabaya.",
  keywords: [
    "Bryan Samuel",
    "AI Engineer",
    "iOS Developer",
    "Apple Developer Academy",
    "BCA",
    "LangGraph",
    "LangChain",
    "RAG",
    "Core ML",
    "SwiftUI",
    "NLP",
    "Computer Vision",
  ],
  authors: [{ name: "Bryan Samuel", url: "https://github.com/BryanSamuelIan" }],
  openGraph: {
    title: "Bryan Samuel — AI Engineer & iOS Developer",
    description:
      "AI Engineer & iOS Developer building Agentic AI workflows, on-device ML systems, and native Apple applications.",
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  themeColor: "#050507",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} scroll-smooth`}>
      <body className="min-h-screen antialiased selection:bg-[#2997ff]/30 selection:text-[#f5f5f7]">
        {children}
      </body>
    </html>
  );
}
