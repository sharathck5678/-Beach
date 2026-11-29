"use client";

import React from "react";
import { useLenis } from "./LenisProvider";

interface EditorialLinkProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  light?: boolean;
}

export function EditorialLink({
  href,
  onClick,
  children,
  className = "",
  light = false,
}: EditorialLinkProps) {
  const { scrollTo } = useLenis();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) {
      e.preventDefault();
      onClick();
      return;
    }
    if (href?.startsWith("#")) {
      e.preventDefault();
      scrollTo(href, { offset: -110 });
    }
  };

  const baseClasses = `group relative inline-flex items-center gap-2 pb-1 text-xs uppercase tracking-[0.18em] font-medium transition-colors duration-300 ${
    light ? "text-[#FAF8F5] hover:text-[#FAF8F5]/80" : "text-[#1E1C1A] hover:text-[#A67C52]"
  } ${className}`;

  const lineColor = light ? "bg-[#FAF8F5]" : "bg-[#1E1C1A] group-hover:bg-[#A67C52]";

  const content = (
    <>
      <span>{children}</span>
      <span
        aria-hidden="true"
        className={`absolute bottom-0 left-0 h-[1px] w-full origin-left scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:origin-right group-hover:scale-x-0 ${lineColor}`}
      />
      <span
        aria-hidden="true"
        className={`absolute bottom-0 left-0 h-[1px] w-full origin-right scale-x-0 transition-transform duration-500 delay-75 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:origin-left group-hover:scale-x-100 ${lineColor}`}
      />
    </>
  );

  if (href) {
    return (
      <a href={href} onClick={handleClick} className={baseClasses}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={baseClasses}>
      {content}
    </button>
  );
}
