"use client";

import React from "react";
import { FESTIVE_COLLAGE } from "@/data/sonevaFushi";
import { EditorialLink, MaskedHeading, ParallaxImage } from "@/components/motion";

export function FestiveSection() {
  return (
    <section
      id="festive"
      className="bg-[#FAF8F5] text-[#1E1C1A] py-24 sm:py-32 px-6 lg:px-12"
    >
      <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Narrative Column */}
        <div className="lg:col-span-5">
          <span className="block text-[11px] uppercase tracking-[0.24em] text-[#A67C52] mb-4">
            Seasonal Celebrations
          </span>

          <MaskedHeading
            as="h2"
            lines={["Festive at Moonlight"]}
            className="font-serif text-4xl sm:text-6xl font-light leading-[1.08] mb-6"
          />

          <p className="text-sm sm:text-base text-[#57514A] font-light leading-[1.85] mb-8">
            When winter arrives across the northern hemisphere, Moonlight transforms into an
            island of lantern-lit shores, visiting Michelin-starred chefs, barefoot beach galas,
            and joyful family traditions—where the only dress code remains no shoes, no news.
          </p>

          <EditorialLink href="#book">Explore</EditorialLink>
        </div>

        {/* Asymmetric 4-Photo Collage */}
        <div className="lg:col-span-7 grid grid-cols-12 gap-4 sm:gap-5 items-start">
          <div className="col-span-6 space-y-4 sm:space-y-5">
            <ParallaxImage
              src={FESTIVE_COLLAGE[0].src}
              alt={FESTIVE_COLLAGE[0].alt}
              className="aspect-[4/5] w-full"
            />
            <ParallaxImage
              src={FESTIVE_COLLAGE[2].src}
              alt={FESTIVE_COLLAGE[2].alt}
              className="aspect-[4/3] w-full"
            />
          </div>
          <div className="col-span-6 space-y-4 sm:space-y-5 pt-8 sm:pt-14">
            <ParallaxImage
              src={FESTIVE_COLLAGE[1].src}
              alt={FESTIVE_COLLAGE[1].alt}
              className="aspect-[4/3] w-full"
            />
            <ParallaxImage
              src={FESTIVE_COLLAGE[3].src}
              alt={FESTIVE_COLLAGE[3].alt}
              className="aspect-[4/5] w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
