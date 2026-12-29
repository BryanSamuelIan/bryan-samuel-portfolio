"use client";

import { motion } from "framer-motion";
import { EXPERIENCES, SKILL_CATEGORIES } from "@/data/profile";

export default function ExperienceAndStack() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-[1280px] scroll-mt-24 px-6 py-20 sm:px-10 lg:px-14"
    >
      {/* Work Experience Timeline */}
      <div>
        <span className="inline-flex items-center rounded-full border border-[#2997ff]/25 bg-[#2997ff]/10 px-3.5 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[#64d2ff]">
          Work Experience
        </span>
        <h2 className="mt-3 text-[2rem] font-bold tracking-[-0.025em] text-[#f5f5f7] sm:text-[2.45rem]">
          Where I&apos;ve <span className="text-gradient">Built &amp; Mentored</span>
        </h2>

        <div className="relative mt-10 space-y-8">
          {/* Vertical timeline line on md+ */}
          <div
            className="absolute bottom-4 left-[190px] top-4 hidden w-px bg-gradient-to-b from-[#2997ff]/50 via-white/15 to-transparent md:block"
            aria-hidden="true"
          />

          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="relative grid grid-cols-1 gap-4 md:grid-cols-[170px_40px_1fr] md:gap-0"
            >
              {/* Date column */}
              <div className="md:pr-4 md:pt-6 md:text-right">
                <p className="text-[0.86rem] font-semibold text-[#64d2ff]">
                  {exp.period}
                </p>
                <p className="mt-0.5 text-[0.78rem] text-[#86868b]">
                  {exp.location}
                </p>
              </div>

              {/* Glowing dot */}
              <div className="hidden items-start justify-center pt-7 md:flex">
                <span className="relative z-10 h-3 w-3 rounded-full bg-[#2997ff] shadow-[0_0_0_5px_rgba(41,151,255,0.18),0_0_16px_rgba(41,151,255,0.65)]" />
              </div>

              {/* Glass Card */}
              <article className="glass-card rounded-[24px] p-6 sm:p-7">
                <div className="flex flex-wrap items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-2xl">
                    {exp.badgeEmoji}
                  </div>
                  <div>
                    <h3 className="text-[1.18rem] font-bold text-[#f5f5f7]">
                      {exp.role}
                    </h3>
                    <h4 className="text-[0.95rem] font-medium text-[#2997ff]">
                      {exp.organization}
                    </h4>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5 text-[0.94rem] leading-[1.68] text-[#a1a1a6]">
                  {exp.highlights.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2997ff]"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {exp.subRoles && exp.subRoles.length > 0 && (
                  <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {exp.subRoles.map((sub) => (
                      <div
                        key={sub.role}
                        className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <span className="text-[0.86rem] font-semibold text-[#f5f5f7]">
                            {sub.role}
                          </span>
                          <span className="text-[0.72rem] text-[#64d2ff]">
                            {sub.period}
                          </span>
                        </div>
                        <p className="mt-1 text-[0.8rem] text-[#86868b]">
                          {sub.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Technical Stack */}
      <div className="mt-24">
        <span className="inline-flex items-center rounded-full border border-[#2997ff]/25 bg-[#2997ff]/10 px-3.5 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[#64d2ff]">
          Technical Stack
        </span>
        <h2 className="mt-3 text-[2rem] font-bold tracking-[-0.025em] text-[#f5f5f7] sm:text-[2.45rem]">
          Tools &amp; <span className="text-gradient">Technologies</span>
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.article
              key={category.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className={`glass-card rounded-[24px] p-6 sm:p-7 ${
                SKILL_CATEGORIES.length % 2 === 1 &&
                idx === SKILL_CATEGORIES.length - 1
                  ? "md:col-span-2"
                  : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-xl">
                  {category.emoji}
                </span>
                <div>
                  <h3 className="text-[1.1rem] font-bold text-[#f5f5f7]">
                    {category.title}
                  </h3>
                  <p className="text-[0.84rem] text-[#86868b]">
                    {category.subtitle}
                  </p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xl border border-white/[0.08] bg-white/[0.04] px-3 py-1.5 text-[0.84rem] font-medium text-[#d1d1d6] transition-colors hover:border-[#2997ff]/35 hover:text-[#f5f5f7]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
