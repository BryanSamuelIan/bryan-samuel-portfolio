"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";

export default function AboutBento() {
  return (
    <section
      id="about"
      className="mx-auto max-w-[1280px] scroll-mt-24 px-6 py-20 sm:px-10 lg:px-14"
    >
      <div className="mb-10">
        <span className="inline-flex items-center rounded-full border border-[#2997ff]/25 bg-[#2997ff]/10 px-3.5 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[#64d2ff]">
          About
        </span>
        <h2 className="mt-3 text-[2rem] font-bold tracking-[-0.025em] text-[#f5f5f7] sm:text-[2.45rem]">
          Background &amp; <span className="text-gradient">Focus</span>
        </h2>
      </div>

      {/* Asymmetric 2x2 Bento Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Who I Am (wider left) */}
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="glass-card rounded-[24px] p-7 lg:col-span-7"
        >
          <h3 className="flex items-center gap-2.5 text-[1.15rem] font-semibold text-[#f5f5f7]">
            <span aria-hidden="true">💻</span> Who I Am
          </h3>
          <div className="mt-4 space-y-4 text-[0.98rem] leading-[1.78] text-[#a1a1a6]">
            {PROFILE.aboutNarrative.split("\n\n").map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </motion.article>

        {/* Profile Summary (right) */}
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="glass-card rounded-[24px] p-7 lg:col-span-5"
        >
          <h3 className="flex items-center gap-2.5 text-[1.15rem] font-semibold text-[#f5f5f7]">
            <span aria-hidden="true">👤</span> Profile
          </h3>
          <dl className="mt-5 divide-y divide-white/[0.07]">
            {PROFILE.profileDetails.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between gap-4 py-3 text-[0.94rem]"
              >
                <dt className="text-[#86868b]">{item.label}</dt>
                <dd className="text-right font-medium text-[#f5f5f7]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </motion.article>

        {/* Education & Academy */}
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="glass-card rounded-[24px] p-7 lg:col-span-6"
        >
          <h3 className="flex items-center gap-2.5 text-[1.15rem] font-semibold text-[#f5f5f7]">
            <span aria-hidden="true">🎓</span> Education &amp; Academy
          </h3>
          <div className="mt-5 space-y-5">
            {PROFILE.education.map((edu) => (
              <div
                key={edu.institution}
                className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-semibold text-[#f5f5f7]">
                    {edu.institution}
                  </h4>
                  <span className="rounded-full bg-[#2997ff]/10 px-2.5 py-0.5 text-[0.75rem] font-medium text-[#64d2ff]">
                    {edu.period}
                  </span>
                </div>
                <p className="mt-1.5 text-[0.92rem] text-[#a1a1a6]">
                  {edu.program}
                </p>
              </div>
            ))}
          </div>
        </motion.article>

        {/* Key Highlights & Speaking */}
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.16 }}
          className="glass-card rounded-[24px] p-7 lg:col-span-6"
        >
          <h3 className="flex items-center gap-2.5 text-[1.15rem] font-semibold text-[#f5f5f7]">
            <span aria-hidden="true">🏆</span> Honors &amp; Speaking
          </h3>
          <ul className="mt-5 space-y-4">
            {PROFILE.honorsAndSpeaking.map((item) => (
              <li
                key={item.title}
                className="flex items-start gap-3.5 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4"
              >
                <span className="mt-0.5 text-xl" aria-hidden="true">
                  {item.emoji}
                </span>
                <div>
                  <p className="font-semibold text-[#f5f5f7]">{item.title}</p>
                  <p className="mt-1 text-[0.88rem] text-[#a1a1a6]">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </motion.article>
      </div>
    </section>
  );
}
