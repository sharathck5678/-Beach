"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { RESORTS_MEGA_MENU, RESORT_SUB_NAV } from "@/data/sonevaFushi";
import { useLenis } from "@/components/motion";

const TOP_NAV_LINKS = [
  { label: "Villas", href: "#villas" },
  { label: "Experiences", href: "#experiences" },
  { label: "Wellbeing", href: "#stewardship" },
  { label: "Dining", href: "#gastronomy" },
  { label: "Moonlight Stars", href: "#soneva-stars" },
  { label: "Festive at Moonlight", href: "#festive" },
  { label: "Offers", href: "#book" },
];

const DRAWER_LINKS = [
  { label: "Our Story", href: "#manifesto", note: "Thirty years of Slow Life" },
  { label: "Stewardship", href: "#stewardship", note: "Coral regeneration & zero waste" },
  { label: "Celebrations & Events", href: "#festive", note: "Private island gatherings" },
  { label: "Contact Us", href: "#footer", note: "+960 660 4300 · reservations@moonlightresorts.com" },
];

export function Header() {
  const { scrollTo } = useLenis();
  const [scrolled, setScrolled] = useState(false);
  const [resortsOpen, setResortsOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lang, setLang] = useState<"EN" | "中文">("EN");
  const [activeSubNav, setActiveSubNav] = useState("#villas");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [
      "villas",
      "experiences",
      "stewardship",
      "soneva-stars",
      "gastronomy",
      "festive",
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSubNav(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setResortsOpen(false);
    setDrawerOpen(false);
    scrollTo(href, { offset: -115 });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled || resortsOpen
            ? "bg-[#FAF8F5]/90 backdrop-blur-md text-[#1E1C1A] border-b border-[#1E1C1A]/10"
            : "bg-gradient-to-b from-[#191816]/65 to-transparent text-[#FAF8F5]"
        }`}
        onMouseLeave={() => setResortsOpen(false)}
      >
        {/* Top Primary Bar */}
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 h-[68px] flex items-center justify-between gap-6">
          {/* Left: Wordmark + Resorts + Primary Links */}
          <div className="flex items-center gap-7 xl:gap-9">
            <a
              href="#top"
              onClick={(e) => handleNavClick(e, "#top")}
              className="font-serif text-lg sm:text-xl tracking-[0.2em] uppercase font-normal whitespace-nowrap"
            >
              Moonlight Beach Resorts
            </a>

            <nav className="hidden lg:flex items-center gap-6 text-[11px] uppercase tracking-[0.16em]">
              <button
                type="button"
                onMouseEnter={() => setResortsOpen(true)}
                onClick={() => setResortsOpen(!resortsOpen)}
                className="inline-flex items-center gap-1 py-2 hover:text-[#A67C52] transition-colors whitespace-nowrap"
              >
                <span>Resorts</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${
                    resortsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {TOP_NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="hover:text-[#A67C52] transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Right: Language, Menu Drawer, Book */}
          <div className="flex items-center gap-4 sm:gap-6 text-[11px] uppercase tracking-[0.16em]">
            <button
              type="button"
              onClick={() => setLang(lang === "EN" ? "中文" : "EN")}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-[#A67C52] transition-colors"
              aria-label="Toggle language"
            >
              <span className={lang === "EN" ? "font-semibold" : "opacity-60"}>EN</span>
              <span className="opacity-40">/</span>
              <span className={lang === "中文" ? "font-semibold" : "opacity-60"}>中文</span>
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-2 hover:text-[#A67C52] transition-colors"
              aria-label="Open navigation menu"
            >
              <Menu className="w-4 h-4" />
              <span className="hidden sm:inline">Menu</span>
            </button>

            <a
              href="#book"
              onClick={(e) => handleNavClick(e, "#book")}
              className={`px-5 py-2.5 transition-colors duration-300 whitespace-nowrap ${
                scrolled || resortsOpen
                  ? "bg-[#1E1C1A] text-[#FAF8F5] hover:bg-[#A67C52]"
                  : "bg-[#FAF8F5] text-[#1E1C1A] hover:bg-[#A67C52] hover:text-[#FAF8F5]"
              }`}
            >
              Book
            </a>
          </div>
        </div>

        {/* Resorts Mega-Menu */}
        <AnimatePresence>
          {resortsOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:block overflow-hidden bg-[#FAF8F5] text-[#1E1C1A] border-t border-[#1E1C1A]/10 shadow-xl"
            >
              <div className="max-w-[1440px] mx-auto px-12 py-8 grid grid-cols-3 gap-8">
                {RESORTS_MEGA_MENU.map((resort) => (
                  <a
                    key={resort.id}
                    href={resort.href}
                    onClick={(e) => handleNavClick(e, resort.href)}
                    className="group block"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-[#E8E0D5] mb-3.5">
                      <img
                        src={resort.image}
                        alt={resort.name}
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                    </div>
                    <div className="flex items-baseline justify-between mb-1">
                      <h4 className="font-serif text-xl font-normal group-hover:text-[#A67C52] transition-colors">
                        {resort.name}
                      </h4>
                      <span className="text-[10px] uppercase tracking-[0.16em] text-[#8C7F70]">
                        {resort.location}
                      </span>
                    </div>
                    <p className="text-xs text-[#57514A] leading-relaxed">{resort.tagline}</p>
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Secondary Sticky Resort Sub-Nav */}
        <div
          className="transition-all duration-300 border-b border-[#1E1C1A]/10 bg-[#FAF8F5] text-[#1E1C1A]"
        >
          <div className="max-w-[1440px] mx-auto px-6 lg:px-12 h-11 flex items-center justify-between overflow-x-auto no-scrollbar gap-6">
            <span className="font-serif italic text-base tracking-normal text-[#1E1C1A] whitespace-nowrap">
              Moonlight Beach Resorts
            </span>
            <div className="flex items-center gap-6 sm:gap-8 text-[11px] uppercase tracking-[0.16em]">
              {RESORT_SUB_NAV.map((item) => {
                const isActive = activeSubNav === item.href;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`relative py-2.5 whitespace-nowrap transition-colors ${
                      isActive ? "text-[#1E1C1A] font-medium" : "text-[#8C7F70] hover:text-[#1E1C1A]"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#A67C52]" />
                    )}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Full-Screen / Slide-Over Menu Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[90] bg-[#191816]/95 backdrop-blur-xl text-[#FAF8F5] flex flex-col justify-between p-6 sm:p-12 lg:p-16"
          >
            <div className="flex items-center justify-between">
              <span className="font-serif text-xl sm:text-2xl tracking-[0.2em] uppercase">Moonlight Beach Resorts</span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#FAF8F5]/80 hover:text-[#FAF8F5]"
                aria-label="Close menu"
              >
                <span>Close</span>
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 my-auto py-8">
              <div className="lg:col-span-7 space-y-6">
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#A67C52] block">
                  Discover Moonlight
                </span>
                <ul className="space-y-4">
                  {DRAWER_LINKS.map((item, idx) => (
                    <motion.li
                      key={item.label}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.08 * idx, duration: 0.5 }}
                    >
                      <a
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item.href)}
                        className="group flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6 py-2 border-b border-[#FAF8F5]/10"
                      >
                        <span className="font-serif text-3xl sm:text-5xl font-light group-hover:text-[#A67C52] transition-colors">
                          {item.label}
                        </span>
                        <span className="text-xs text-[#FAF8F5]/55 tracking-wide">
                          {item.note}
                        </span>
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-end space-y-6 lg:border-l lg:border-[#FAF8F5]/10 lg:pl-12">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#8C7F70] block mb-2">
                    Moonlight Beach Resorts
                  </span>
                  <div className="flex flex-wrap gap-4 text-sm font-serif">
                    {RESORTS_MEGA_MENU.map((r) => (
                      <a
                        key={r.id}
                        href={r.href}
                        onClick={(e) => handleNavClick(e, r.href)}
                        className="hover:text-[#A67C52] transition-colors"
                      >
                        {r.name}
                      </a>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#8C7F70] block mb-2">
                    Direct Reservations
                  </span>
                  <p className="text-sm text-[#FAF8F5]/80">+960 660 4300</p>
                  <p className="text-sm text-[#FAF8F5]/80">reservations@moonlightresorts.com</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#FAF8F5]/50">
              <span>Baa Atoll UNESCO Biosphere Reserve</span>
              <span>No News, No Shoes</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
