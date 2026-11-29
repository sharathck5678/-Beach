"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface MaskedHeadingProps {
  lines?: string[];
  children?: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "div";
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function MaskedHeading({
  lines,
  children,
  as: Tag = "h2",
  className = "",
  delay = 0,
  immediate = false,
}: MaskedHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = container.querySelectorAll<HTMLElement>("[data-masked-line]");
    if (!targets.length) return;

    if (prefersReduced) {
      gsap.set(targets, { yPercent: 0, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(targets, { yPercent: 105, opacity: 0 });

      const animConfig: gsap.TweenVars = {
        yPercent: 0,
        opacity: 1,
        duration: 1.1,
        ease: "power3.out",
        stagger: 0.09,
        delay,
      };

      if (!immediate) {
        animConfig.scrollTrigger = {
          trigger: container,
          start: "top 88%",
          once: true,
        };
      }

      gsap.to(targets, animConfig);
    }, containerRef);

    return () => ctx.revert();
  }, [delay, immediate, lines]);

  const resolvedLines =
    lines ??
    (typeof children === "string"
      ? children.split("\n")
      : null);

  return (
    <div ref={containerRef}>
      <Tag className={className}>
        {resolvedLines ? (
          resolvedLines.map((line, i) => (
            <span key={i} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
              <span data-masked-line className="block will-change-transform">
                {line}
              </span>
            </span>
          ))
        ) : (
          <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
            <span data-masked-line className="block will-change-transform">
              {children}
            </span>
          </span>
        )}
      </Tag>
    </div>
  );
}
