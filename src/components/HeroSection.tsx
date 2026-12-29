"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";

interface HeroSectionProps {
  profileImage: string | null;
}

export default function HeroSection({ profileImage }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="mx-auto flex min-h-[82vh] max-w-[1280px] flex-col-reverse items-center justify-between gap-12 px-6 pb-16 pt-32 sm:px-10 lg:flex-row lg:gap-16 lg:px-14 lg:pb-20 lg:pt-36"
    >
      {/* Left Column */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-[680px]"
      >
        {/* Pulsing Status Badge */}
        <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#30d158]/25 bg-[#30d158]/[0.08] px-4 py-1.5 text-[0.82rem] font-medium text-[#30d158]">
          <span className="relative flex h-2 w-2">
            <span className="status-dot-ping absolute inline-flex h-full w-full rounded-full bg-[#30d158] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#30d158]" />
          </span>
          <span>{PROFILE.statusLabel}</span>
        </div>

        {/* Heading */}
        <h1 className="text-[2.4rem] font-bold leading-[1.12] tracking-[-0.03em] text-[#f5f5f7] sm:text-[3.2rem] lg:text-[3.8rem]">
          Hi, I&apos;m{" "}
          <span className="text-gradient">{PROFILE.displayName}</span>{" "}
          <span className="wave-emoji" role="img" aria-label="waving hand">
            👋
          </span>
        </h1>

        <p className="mt-3 text-[1rem] font-medium text-[#86868b] sm:text-[1.1rem]">
          {PROFILE.headline}
        </p>

        {/* Summary */}
        <p className="mt-5 text-[1.04rem] leading-[1.75] tracking-[-0.01em] text-[#a1a1a6] sm:text-[1.14rem]">
          {PROFILE.heroSummary}
        </p>

        {/* Dual Pill CTAs */}
        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <a
            href="#contact"
            className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-[0.95rem] font-semibold"
          >
            <Mail className="h-4 w-4" />
            Let&apos;s Talk
          </a>
          <a
            href="#projects"
            className="btn-glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-[0.95rem] font-medium"
          >
            Explore Projects
            <ArrowDownRight className="h-4 w-4" />
          </a>
        </div>

        {/* Frosted 3-Stat Bar */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-white/[0.08] overflow-hidden rounded-[18px] border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {PROFILE.stats.map((stat) => (
            <div key={stat.label} className="px-5 py-4 text-center sm:text-left">
              <p className="text-[1.45rem] font-bold tracking-[-0.02em] text-[#f5f5f7]">
                {stat.value}
              </p>
              <p className="mt-0.5 text-[0.82rem] text-[#86868b]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Right Column: Floating Rounded Portrait Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex shrink-0 items-center justify-center"
      >
        {/* Ambient radial glow */}
        <div
          className="pointer-events-none absolute -inset-6 rounded-[40px] bg-gradient-to-br from-[#2997ff]/20 via-[#64d2ff]/10 to-transparent blur-2xl"
          aria-hidden="true"
        />
        <div className="hero-float relative overflow-hidden rounded-[32px] border border-white/12 bg-[#0d0d12] p-2.5 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
          <div className="relative h-[260px] w-[260px] overflow-hidden rounded-[24px] bg-[#12141d] sm:h-[320px] sm:w-[320px] lg:h-[350px] lg:w-[350px]">
            {profileImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={profileImage}
                alt="Portrait of Bryan Samuel"
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#101828] via-[#0d0d12] to-[#0a192f]">
                <span className="text-gradient text-6xl font-bold tracking-tight">
                  BS
                </span>
                <span className="mt-3 text-xs uppercase tracking-[0.2em] text-[#86868b]">
                  AI Engineer
                </span>
              </div>
            )}
          </div>
          <div className="flex items-center justify-between px-2.5 pb-1 pt-3 text-[0.78rem]">
            <span className="font-medium text-[#f5f5f7]">
              Surabaya, Indonesia
            </span>
            <span className="text-[#64d2ff]">Apple · BCA · UC</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
