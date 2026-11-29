"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EXPERIENCE_TABS } from "@/data/sonevaFushi";
import { EditorialLink, MaskedHeading } from "@/components/motion";

export function ExperienceExplorerSection() {
  const [activeTabId, setActiveTabId] = useState(EXPERIENCE_TABS[0].id);
  const currentTab =
    EXPERIENCE_TABS.find((t) => t.id === activeTabId) ?? EXPERIENCE_TABS[0];

  return (
    <section
      id="experiences"
      className="bg-[#FAF8F5] text-[#1E1C1A] py-24 sm:py-32 px-6 lg:px-12"
    >
      <div className="max-w-[1360px] mx-auto">
        {/* Top Header & 5-Tab Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-[#1E1C1A]/12 mb-14">
          <div>
            <span className="block text-[11px] uppercase tracking-[0.24em] text-[#8C7F70] mb-3">
              Curated Experiences · {currentTab.index} / {EXPERIENCE_TABS.length}
            </span>
            <MaskedHeading
              as="h2"
              lines={["Life on Kunfunadhoo"]}
              className="font-serif text-4xl sm:text-6xl font-light leading-[1.08]"
            />
          </div>

          <div
            role="tablist"
            aria-label="Moonlight Experience Pillars"
            className="flex flex-wrap items-center gap-6 sm:gap-8"
          >
            {EXPERIENCE_TABS.map((tab) => {
              const isActive = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveTabId(tab.id)}
                  className={`relative pb-3 text-xs uppercase tracking-[0.18em] transition-colors ${
                    isActive
                      ? "text-[#1E1C1A] font-medium"
                      : "text-[#8C7F70] hover:text-[#1E1C1A]"
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <motion.span
                      layoutId="experience-tab-underline"
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#A67C52]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cross-Dissolve Content Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
          >
            {/* Staggered Dual Images */}
            <div className="lg:col-span-7 grid grid-cols-12 gap-4 sm:gap-6 items-end">
              <div className="col-span-8 aspect-[4/5] overflow-hidden bg-[#E8E0D5]">
                <img
                  src={currentTab.primaryImage}
                  alt={currentTab.primaryAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="col-span-4 aspect-[3/4] overflow-hidden bg-[#E8E0D5] -mb-6 sm:-mb-10 shadow-lg">
                <img
                  src={currentTab.secondaryImage}
                  alt={currentTab.secondaryAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Narrative Copy */}
            <div className="lg:col-span-5 lg:pl-4 pt-6 lg:pt-0">
              <span className="block text-[11px] uppercase tracking-[0.22em] text-[#A67C52] mb-4">
                {currentTab.eyebrow}
              </span>
              <h3 className="font-serif text-3xl sm:text-5xl font-light leading-[1.12] mb-6">
                {currentTab.title}
              </h3>
              <p className="text-sm sm:text-base text-[#57514A] font-light leading-[1.85] mb-8">
                {currentTab.description}
              </p>
              <EditorialLink href={currentTab.ctaHref}>
                {currentTab.ctaLabel}
              </EditorialLink>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
