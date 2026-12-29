"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Users } from "lucide-react";
import { VOLUNTEERING, type VolunteerItem } from "@/data/profile";

interface VolunteeringSectionProps {
  imagesMap: Record<string, string[]>;
}

function VolunteerCard({
  item,
  images,
  index,
}: {
  item: VolunteerItem;
  images: string[];
  index: number;
}) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeImage = images[selectedIdx] ?? images[0];

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="glass-card flex flex-col overflow-hidden rounded-[24px]"
    >
      {/* Top Media Showcase */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.06] bg-[#0a0b10]">
        {activeImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={activeImage}
            alt={item.role}
            className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_35%,rgba(41,151,255,0.16),transparent_68%)] p-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-[20px] border border-white/12 bg-white/[0.05] text-3xl shadow-[0_12px_32px_rgba(0,0,0,0.45)]">
              {item.emoji}
            </div>
            <span className="mt-3 text-[0.74rem] font-medium uppercase tracking-[0.14em] text-[#86868b]">
              {item.organization}
            </span>
          </div>
        )}

        {/* Date pill overlay */}
        <span className="absolute right-3.5 top-3.5 rounded-full border border-white/15 bg-[#0d0d12]/85 px-3 py-1 text-[0.72rem] font-medium text-[#f5f5f7] backdrop-blur-md">
          {item.period}
        </span>

        {/* Multi-image thumbnail strip */}
        {images.length > 1 && (
          <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full border border-white/12 bg-[#0d0d12]/80 p-1 backdrop-blur-md">
            {images.map((src, idx) => (
              <button
                key={src}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                aria-label={`View photo ${idx + 1} for ${item.role}`}
                className={`h-7 w-9 overflow-hidden rounded-full border transition ${
                  idx === selectedIdx
                    ? "border-[#2997ff] ring-1 ring-[#2997ff]/60"
                    : "border-white/15 opacity-70 hover:opacity-100"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full border border-[#2997ff]/25 bg-[#2997ff]/10 px-2.5 py-0.5 text-[0.72rem] font-semibold text-[#64d2ff]">
            {item.cause}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#30d158]/25 bg-[#30d158]/[0.08] px-2.5 py-0.5 text-[0.72rem] font-semibold text-[#30d158]">
            <Users className="h-3 w-3" />
            {item.impact}
          </span>
        </div>

        <h3 className="text-[1.12rem] font-bold leading-snug tracking-[-0.015em] text-[#f5f5f7]">
          {item.role}
        </h3>
        <p className="mt-1 text-[0.86rem] font-medium text-[#2997ff]">
          {item.organization}
        </p>

        <p className="mt-3 text-[0.9rem] leading-[1.65] text-[#a1a1a6]">
          {item.summary}
        </p>

        <ul className="mt-4 space-y-2 text-[0.85rem] leading-[1.58] text-[#a1a1a6]">
          {item.highlights.map((highlight, hIdx) => (
            <li key={hIdx} className="flex items-start gap-2">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2997ff]"
                aria-hidden="true"
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

export default function VolunteeringSection({
  imagesMap,
}: VolunteeringSectionProps) {
  return (
    <section
      id="volunteering"
      className="mx-auto max-w-[1280px] scroll-mt-24 px-6 py-20 sm:px-10 lg:px-14"
    >
      <div className="mb-10">
        <span className="inline-flex items-center rounded-full border border-[#2997ff]/25 bg-[#2997ff]/10 px-3.5 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[#64d2ff]">
          Volunteering &amp; Community
        </span>
        <h2 className="mt-3 text-[2rem] font-bold tracking-[-0.025em] text-[#f5f5f7] sm:text-[2.45rem]">
          Volunteering &amp; <span className="text-gradient">Mentoring</span>
        </h2>
        <p className="mt-2 max-w-[660px] text-[0.98rem] text-[#a1a1a6]">
          Sharing practical AI engineering lessons, leading hands-on workshops,
          and supporting computational thinking outreach across students and
          educators.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {VOLUNTEERING.map((item, idx) => (
          <VolunteerCard
            key={item.slug}
            item={item}
            images={imagesMap[item.slug] ?? []}
            index={idx}
          />
        ))}
      </div>
    </section>
  );
}
