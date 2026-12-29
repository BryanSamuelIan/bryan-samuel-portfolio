"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CERTIFICATIONS } from "@/data/profile";

export default function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="mx-auto max-w-[1280px] scroll-mt-24 px-6 py-20 sm:px-10 lg:px-14"
    >
      <div className="mb-10">
        <span className="inline-flex items-center rounded-full border border-[#2997ff]/25 bg-[#2997ff]/10 px-3.5 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[#64d2ff]">
          Credentials &amp; Publication
        </span>
        <h2 className="mt-3 text-[2rem] font-bold tracking-[-0.025em] text-[#f5f5f7] sm:text-[2.45rem]">
          Certifications &amp; <span className="text-gradient">Research</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {CERTIFICATIONS.map((cert, idx) => (
          <motion.article
            key={cert.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
            className="glass-card flex flex-col rounded-[24px] p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.08] text-2xl">
                {cert.badgeEmoji}
              </div>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[0.72rem] font-medium text-[#a1a1a6]">
                {cert.date}
              </span>
            </div>

            <h3 className="mt-5 text-[1.1rem] font-bold leading-snug text-[#f5f5f7]">
              {cert.title}
            </h3>
            <p className="mt-1.5 text-[0.88rem] font-medium text-[#2997ff]">
              {cert.issuer}
            </p>
            <p className="mt-3 text-[0.9rem] leading-[1.65] text-[#a1a1a6]">
              {cert.description}
            </p>

            {cert.credentialId && (
              <p className="mt-3 text-[0.78rem] text-[#86868b]">
                ID:{" "}
                <code className="rounded bg-white/[0.06] px-1.5 py-0.5 text-[#d1d1d6]">
                  {cert.credentialId}
                </code>
              </p>
            )}

            <div className="mt-auto pt-5">
              {cert.linkUrl && cert.linkLabel ? (
                <a
                  href={cert.linkUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-glass flex w-full items-center justify-center gap-1.5 rounded-full py-2.5 text-[0.86rem] font-medium"
                >
                  {cert.linkLabel.replace(" ↗", "")}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <span className="flex w-full items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.025] py-2.5 text-[0.82rem] font-medium text-[#86868b]">
                  Verified National Credential
                </span>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
