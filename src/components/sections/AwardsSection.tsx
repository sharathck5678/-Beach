"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AWARDS } from "@/data/sonevaFushi";
import { MaskedHeading } from "@/components/motion";

export function AwardsSection() {
  const [index, setIndex] = useState(0);
  const current = AWARDS[index];

  const prev = () => setIndex((i) => (i === 0 ? AWARDS.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === AWARDS.length - 1 ? 0 : i + 1));

  return (
    <section
      id="awards"
      className="bg-[#F2ECE4] text-[#1E1C1A] py-24 sm:py-28 px-6 lg:px-12 border-t border-[#1E1C1A]/10"
    >
      <div className="max-w-4xl mx-auto text-center">
        <span className="block text-[11px] uppercase tracking-[0.24em] text-[#8C7F70] mb-4">
          Recognition · {index + 1} / {AWARDS.length}
        </span>

        <MaskedHeading
          as="h2"
          lines={["Awards"]}
          className="font-serif text-4xl sm:text-5xl font-light mb-12"
        />

        <div className="relative min-h-[190px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5"
            >
              <p className="font-serif italic text-2xl sm:text-3xl font-light text-[#1E1C1A] leading-relaxed">
                {current.quote}
              </p>
              <div className="pt-2">
                <p className="text-xs uppercase tracking-[0.22em] text-[#A67C52] font-medium">
                  {current.publication} · {current.year}
                </p>
                <p className="text-sm text-[#57514A] mt-1">{current.title}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls & Numeric Pagination */}
        <div className="mt-10 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous award"
            className="w-9 h-9 border border-[#1E1C1A]/20 flex items-center justify-center hover:border-[#1E1C1A] hover:bg-[#1E1C1A] hover:text-[#FAF8F5] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-4 text-xs tracking-[0.2em]">
            {AWARDS.map((a, idx) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setIndex(idx)}
                className={`px-1.5 py-0.5 transition-colors ${
                  idx === index
                    ? "text-[#1E1C1A] font-semibold border-b border-[#A67C52]"
                    : "text-[#8C7F70] hover:text-[#1E1C1A]"
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next award"
            className="w-9 h-9 border border-[#1E1C1A]/20 flex items-center justify-center hover:border-[#1E1C1A] hover:bg-[#1E1C1A] hover:text-[#FAF8F5] transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
