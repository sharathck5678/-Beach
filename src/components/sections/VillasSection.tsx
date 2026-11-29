"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Check } from "lucide-react";
import { VILLA_CATEGORIES, VillaCategory } from "@/data/sonevaFushi";
import { EditorialLink, MaskedHeading, useLenis } from "@/components/motion";

export function VillasSection() {
  const { scrollTo } = useLenis();
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedVilla, setSelectedVilla] = useState<VillaCategory | null>(null);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? VILLA_CATEGORIES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === VILLA_CATEGORIES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="villas"
      className="bg-[#F2ECE4] text-[#1E1C1A] py-24 sm:py-32 px-6 lg:px-12 border-t border-[#1E1C1A]/10"
    >
      <div className="max-w-[1360px] mx-auto">
        {/* Header + Numeric Pagination */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div>
            <span className="block text-[11px] uppercase tracking-[0.24em] text-[#8C7F70] mb-3">
              Private Sanctuaries · {activeIndex + 1} / {VILLA_CATEGORIES.length}
            </span>
            <MaskedHeading
              as="h2"
              lines={["Our Villas"]}
              className="font-serif text-4xl sm:text-6xl font-light leading-[1.08]"
            />
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 text-xs tracking-[0.2em]">
              {VILLA_CATEGORIES.map((v, idx) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`px-2 py-1 transition-colors ${
                    activeIndex === idx
                      ? "text-[#1E1C1A] font-semibold border-b border-[#A67C52]"
                      : "text-[#8C7F70] hover:text-[#1E1C1A]"
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous villa category"
                className="w-10 h-10 border border-[#1E1C1A]/20 flex items-center justify-center hover:border-[#1E1C1A] hover:bg-[#1E1C1A] hover:text-[#FAF8F5] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next villa category"
                className="w-10 h-10 border border-[#1E1C1A]/20 flex items-center justify-center hover:border-[#1E1C1A] hover:bg-[#1E1C1A] hover:text-[#FAF8F5] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 3 Villa Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {VILLA_CATEGORIES.map((villa, idx) => {
            const isHighlighted = idx === activeIndex;
            return (
              <article
                key={villa.id}
                onClick={() => {
                  setActiveIndex(idx);
                  setSelectedVilla(villa);
                }}
                className={`group cursor-pointer flex flex-col transition-opacity duration-500 ${
                  isHighlighted ? "opacity-100" : "opacity-85 hover:opacity-100"
                }`}
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#E8E0D5] mb-6">
                  <img
                    src={villa.image}
                    alt={villa.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    {villa.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-[#FAF8F5]/90 backdrop-blur-sm text-[10px] uppercase tracking-[0.16em] text-[#1E1C1A]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-baseline justify-between mb-2">
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal group-hover:text-[#A67C52] transition-colors">
                    {villa.title}
                  </h3>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#8C7F70]">
                    0{villa.index}
                  </span>
                </div>

                <p className="font-serif italic text-lg text-[#57514A] leading-relaxed mb-5">
                  &ldquo;{villa.quote}&rdquo;
                </p>

                <div className="mt-auto">
                  <EditorialLink onClick={() => setSelectedVilla(villa)}>
                    Quick View
                  </EditorialLink>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Slide-Over Villa Quick-View Drawer */}
      <AnimatePresence>
        {selectedVilla && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#191816]/65 backdrop-blur-sm flex justify-end"
            onClick={() => setSelectedVilla(null)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl bg-[#FAF8F5] text-[#1E1C1A] h-full overflow-y-auto p-6 sm:p-10 shadow-2xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#1E1C1A]/12">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#A67C52]">
                    Villa Sanctuary · 0{selectedVilla.index}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedVilla(null)}
                    className="p-1.5 text-[#57514A] hover:text-[#1E1C1A]"
                    aria-label="Close villa details"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="aspect-[16/10] overflow-hidden bg-[#E8E0D5] my-6">
                  <img
                    src={selectedVilla.image}
                    alt={selectedVilla.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl font-light mb-2">
                  {selectedVilla.title}
                </h3>
                <p className="font-serif italic text-lg text-[#57514A] mb-6">
                  &ldquo;{selectedVilla.quote}&rdquo;
                </p>

                {/* Specs Grid */}
                <div className="grid grid-cols-3 gap-4 py-4 border-y border-[#1E1C1A]/12 mb-6 text-xs">
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-[#8C7F70] mb-1">
                      Living Space
                    </span>
                    <span className="font-medium">{selectedVilla.size}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-[#8C7F70] mb-1">
                      Configuration
                    </span>
                    <span className="font-medium">{selectedVilla.bedrooms}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-[#8C7F70] mb-1">
                      Occupancy
                    </span>
                    <span className="font-medium">{selectedVilla.maxGuests}</span>
                  </div>
                </div>

                <p className="text-sm text-[#57514A] leading-[1.8] mb-6">
                  {selectedVilla.description}
                </p>

                <div className="space-y-2.5 mb-8">
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#8C7F70]">
                    Signature Inclusions
                  </span>
                  {selectedVilla.highlights.map((item) => (
                    <div key={item} className="flex items-start gap-2.5 text-sm text-[#1E1C1A]">
                      <Check className="w-4 h-4 text-[#A67C52] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-[#1E1C1A]/12 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedVilla(null)}
                  className="text-xs uppercase tracking-[0.18em] text-[#57514A] hover:text-[#1E1C1A]"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedVilla(null);
                    scrollTo("#book", { offset: -100 });
                  }}
                  className="px-7 py-3.5 bg-[#1E1C1A] text-[#FAF8F5] hover:bg-[#A67C52] text-xs uppercase tracking-[0.2em] transition-colors"
                >
                  Check Availability
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
