"use client";

import React from "react";
import { MaskedHeading, useLenis } from "@/components/motion";
import { MANIFESTO_ANCHORS } from "@/data/sonevaFushi";

export function ManifestoSection() {
  const { scrollTo } = useLenis();

  return (
    <section
      id="manifesto"
      className="bg-[#FAF8F5] text-[#1E1C1A] py-24 sm:py-32 px-6 lg:px-12 border-b border-[#1E1C1A]/10"
    >
      <div className="max-w-4xl mx-auto text-center">
        <span className="block text-[11px] uppercase tracking-[0.26em] text-[#8C7F70] mb-5">
          Kunfunadhoo Island · No News, No Shoes
        </span>

        <MaskedHeading
          as="h2"
          lines={["The Soulful Playground"]}
          className="font-serif text-4xl sm:text-6xl lg:text-[4.25rem] font-light leading-[1.08] tracking-[-0.01em] mb-8"
        />

        <p className="text-base sm:text-lg text-[#57514A] font-light leading-[1.85] max-w-2xl mx-auto">
          Hidden within the lush jungle canopy and powder-white shores of the Baa Atoll UNESCO
          Biosphere Reserve, Moonlight is where barefoot luxury first began. Here, bicycles replace
          roads, open-air cinemas shimmer beside the surf, and every moment is shaped around
          discovery, wonder, and unhurried connection.
        </p>

        {/* Interactive 4-item Anchor Strip */}
        <div className="mt-14 pt-8 border-t border-[#1E1C1A]/12 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:gap-x-10">
          {MANIFESTO_ANCHORS.map((anchor, idx) => (
            <React.Fragment key={anchor.label}>
              <button
                type="button"
                onClick={() => scrollTo(anchor.href, { offset: -115 })}
                className="group relative text-xs uppercase tracking-[0.2em] text-[#1E1C1A] hover:text-[#A67C52] transition-colors py-1"
              >
                <span>{anchor.label}</span>
                <span className="block h-[1px] w-0 group-hover:w-full bg-[#A67C52] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]" />
              </button>
              {idx < MANIFESTO_ANCHORS.length - 1 && (
                <span className="text-[#8C7F70]/50 text-xs select-none" aria-hidden="true">
                  ·
                </span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
