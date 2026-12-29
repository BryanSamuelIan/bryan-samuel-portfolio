"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import { ORGANIZATIONS } from "@/data/profile";

export default function OrganizationsSection() {
  const [showAll, setShowAll] = useState(false);

  const featured = ORGANIZATIONS.filter((o) => o.featured);
  const additional = ORGANIZATIONS.filter((o) => !o.featured);
  const visibleItems = showAll ? ORGANIZATIONS : featured;

  return (
    <section
      id="organizations"
      className="mx-auto max-w-[1280px] scroll-mt-24 px-6 py-20 sm:px-10 lg:px-14"
    >
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center rounded-full border border-[#2997ff]/25 bg-[#2997ff]/10 px-3.5 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[#64d2ff]">
            Organizations &amp; Leadership
          </span>
          <h2 className="mt-3 text-[2rem] font-bold tracking-[-0.025em] text-[#f5f5f7] sm:text-[2.45rem]">
            Campus Leadership &amp;{" "}
            <span className="text-gradient">Organizations</span>
          </h2>
          <p className="mt-2 max-w-[680px] text-[0.98rem] text-[#a1a1a6]">
            Universitas Ciputra Surabaya · 18 committee &amp; leadership roles
            across {ORGANIZATIONS.length} organizations.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((org, idx) => (
          <motion.article
            key={org.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.4, delay: (idx % 6) * 0.04 }}
            className="glass-card flex flex-col rounded-[22px] p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.06] text-xl">
                {org.emoji}
              </div>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[0.72rem] font-medium text-[#a1a1a6]">
                {org.period}
              </span>
            </div>

            <span className="mt-4 inline-flex w-fit items-center rounded-full border border-[#2997ff]/20 bg-[#2997ff]/[0.08] px-2.5 py-0.5 text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-[#64d2ff]">
              {org.category}
            </span>

            <h3 className="mt-2.5 text-[1.08rem] font-bold leading-snug text-[#f5f5f7]">
              {org.name}
            </h3>
            <p className="mt-1 text-[0.84rem] font-medium text-[#2997ff]">
              {org.role}
            </p>
            <p className="mt-2.5 text-[0.88rem] leading-[1.62] text-[#a1a1a6]">
              {org.summary}
            </p>
          </motion.article>
        ))}
      </div>

      {additional.length > 0 && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="btn-glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[0.88rem] font-medium"
            aria-expanded={showAll}
          >
            {showAll ? (
              <>
                Show featured only
                <ChevronUp className="h-4 w-4" />
              </>
            ) : (
              <>
                Show all {ORGANIZATIONS.length} organizations (+
                {additional.length} more)
                <ChevronDown className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      )}
    </section>
  );
}
