"use client";

import React from "react";
import { EDITORIAL_PILLARS } from "@/data/sonevaFushi";
import { EditorialLink, MaskedHeading, ParallaxImage } from "@/components/motion";

export function EditorialPillarsSection() {
  return (
    <div>
      {EDITORIAL_PILLARS.map((pillar) => {
        const isImageLeft = pillar.layout === "image-left";
        const bgClass =
          pillar.bgVariant === "secondary" ? "bg-[#F2ECE4]" : "bg-[#FAF8F5]";

        return (
          <section
            key={pillar.id}
            id={pillar.id}
            className={`${bgClass} text-[#1E1C1A] py-20 sm:py-28 px-6 lg:px-12`}
          >
            <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              {/* Image Column */}
              <div
                className={`lg:col-span-7 ${
                  isImageLeft ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <ParallaxImage
                  src={pillar.image}
                  alt={pillar.imageAlt}
                  className="aspect-[4/3] sm:aspect-[16/11] w-full"
                />
              </div>

              {/* Copy Column */}
              <div
                className={`lg:col-span-5 ${
                  isImageLeft ? "lg:order-2 lg:pl-4" : "lg:order-1 lg:pr-4"
                }`}
              >
                <span className="block text-[11px] uppercase tracking-[0.24em] text-[#8C7F70] mb-4">
                  {pillar.eyebrow}
                </span>

                <MaskedHeading
                  as="h2"
                  lines={[pillar.title]}
                  className="font-serif text-3xl sm:text-5xl font-light leading-[1.12] mb-6"
                />

                <p className="text-sm sm:text-base text-[#57514A] font-light leading-[1.85] mb-8">
                  {pillar.description}
                </p>

                <EditorialLink href={pillar.ctaHref}>{pillar.ctaLabel}</EditorialLink>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
