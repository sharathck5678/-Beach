"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HOSTS } from "@/data/sonevaFushi";
import { MaskedHeading } from "@/components/motion";

export function HostsSection() {
  const [activeHost, setActiveHost] = useState(0);

  return (
    <section
      id="hosts"
      className="bg-[#F2ECE4] text-[#1E1C1A] py-24 sm:py-32 px-6 lg:px-12 border-t border-[#1E1C1A]/10"
    >
      <div className="max-w-[1360px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div>
            <span className="block text-[11px] uppercase tracking-[0.24em] text-[#8C7F70] mb-3">
              The Heart of Kunfunadhoo · {activeHost + 1} / {HOSTS.length}
            </span>
            <MaskedHeading
              as="h2"
              lines={["Your Hosts"]}
              className="font-serif text-4xl sm:text-6xl font-light leading-[1.08]"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setActiveHost((prev) => (prev === 0 ? HOSTS.length - 1 : prev - 1))
              }
              aria-label="Previous host"
              className="w-10 h-10 border border-[#1E1C1A]/20 flex items-center justify-center hover:border-[#1E1C1A] hover:bg-[#1E1C1A] hover:text-[#FAF8F5] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveHost((prev) => (prev === HOSTS.length - 1 ? 0 : prev + 1))
              }
              aria-label="Next host"
              className="w-10 h-10 border border-[#1E1C1A]/20 flex items-center justify-center hover:border-[#1E1C1A] hover:bg-[#1E1C1A] hover:text-[#FAF8F5] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {HOSTS.map((host, idx) => (
            <article
              key={host.id}
              onClick={() => setActiveHost(idx)}
              className={`group cursor-pointer transition-opacity duration-500 ${
                idx === activeHost ? "opacity-100" : "opacity-85 hover:opacity-100"
              }`}
            >
              <div className="aspect-[3/4] overflow-hidden bg-[#E8E0D5] mb-5">
                <img
                  src={host.image}
                  alt={host.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
              </div>

              <div className="flex items-baseline justify-between mb-2">
                <h3 className="font-serif text-2xl sm:text-3xl font-normal group-hover:text-[#A67C52] transition-colors">
                  {host.name}
                </h3>
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#8C7F70]">
                  {host.role}
                </span>
              </div>

              <p className="text-sm text-[#57514A] font-light leading-relaxed">
                &ldquo;{host.quote}&rdquo;
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
