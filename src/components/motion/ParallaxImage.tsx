"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  scaleOnEnter?: boolean;
}

export function ParallaxImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  priority = false,
  scaleOnEnter = true,
}: ParallaxImageProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const img = imgRef.current;
    if (!wrapper || !img) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      gsap.set(img, { scale: 1, yPercent: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      if (scaleOnEnter) {
        gsap.fromTo(
          img,
          { scale: 1.12 },
          {
            scale: 1.0,
            duration: 1.35,
            ease: "power3.out",
            scrollTrigger: {
              trigger: wrapper,
              start: "top 92%",
              once: true,
            },
          }
        );
      }

      gsap.fromTo(
        img,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: wrapper,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, [scaleOnEnter]);

  return (
    <div ref={wrapperRef} className={`relative overflow-hidden bg-[#E8E0D5] ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={`h-full w-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  );
}
