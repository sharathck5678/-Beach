"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { BookingBar } from "@/components/booking/BookingBar";
import { MaskedHeading, useLenis } from "@/components/motion";

const COUNTRIES = [
  "United Kingdom",
  "United States",
  "United Arab Emirates",
  "Switzerland",
  "Germany",
  "Singapore",
  "Japan",
  "Australia",
  "India",
  "Other",
];

const LANGUAGES = ["English", "中文 (Chinese)", "Deutsch", "Français", "日本語"];

export function FooterSection() {
  const { scrollTo } = useLenis();

  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [preferredLang, setPreferredLang] = useState("English");
  const [formError, setFormError] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setFormError("Please enter a valid email address.");
      return;
    }
    if (!country) {
      setFormError("Please select your country of residence.");
      return;
    }

    setSubscribed(true);
  };

  return (
    <>
      {/* Sign-Off & Compact Booking Bar */}
      <section
        id="book"
        className="bg-[#FAF8F5] text-[#1E1C1A] py-24 sm:py-32 px-6 lg:px-12 border-t border-[#1E1C1A]/10"
      >
        <div className="max-w-[1360px] mx-auto text-center">
          <span className="block text-[11px] uppercase tracking-[0.26em] text-[#8C7F70] mb-4">
            Moonlight · Baa Atoll
          </span>
          <MaskedHeading
            as="h2"
            lines={["Just What Matters."]}
            className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light tracking-[-0.01em] mb-12"
          />

          <BookingBar variant="compact" />
        </div>
      </section>

      {/* Architectural Footer */}
      <footer
        id="footer"
        className="bg-[#FAF8F5] text-[#1E1C1A] pt-20 pb-14 px-6 lg:px-12 border-t border-[#1E1C1A]/10"
      >
        <div className="max-w-[1360px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-16">
            {/* Link Columns */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div>
                <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#8C7F70] mb-5">
                  DISCOVER MORE
                </h3>
                <ul className="space-y-3.5 text-sm text-[#57514A] font-light">
                  <li>
                    <a
                      href="#villas"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo("#villas");
                      }}
                      className="hover:text-[#1E1C1A] transition-colors"
                    >
                      Villas
                    </a>
                  </li>
                  <li>
                    <a
                      href="#experiences"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo("#experiences");
                      }}
                      className="hover:text-[#1E1C1A] transition-colors"
                    >
                      Experiences
                    </a>
                  </li>
                  <li>
                    <a
                      href="#gastronomy"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo("#gastronomy");
                      }}
                      className="hover:text-[#1E1C1A] transition-colors"
                    >
                      Dining
                    </a>
                  </li>
                  <li>
                    <a
                      href="#soneva-stars"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo("#soneva-stars");
                      }}
                      className="hover:text-[#1E1C1A] transition-colors"
                    >
                      Moonlight Stars
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#8C7F70] mb-5">
                  FIND OUT MORE
                </h3>
                <ul className="space-y-3.5 text-sm text-[#57514A] font-light">
                  <li>
                    <a
                      href="#manifesto"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo("#manifesto");
                      }}
                      className="hover:text-[#1E1C1A] transition-colors"
                    >
                      Our Story
                    </a>
                  </li>
                  <li>
                    <a
                      href="#stewardship"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo("#stewardship");
                      }}
                      className="hover:text-[#1E1C1A] transition-colors"
                    >
                      Stewardship
                    </a>
                  </li>
                  <li>
                    <a
                      href="#festive"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo("#festive");
                      }}
                      className="hover:text-[#1E1C1A] transition-colors"
                    >
                      Celebrations
                    </a>
                  </li>
                  <li>
                    <a
                      href="#awards"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo("#awards");
                      }}
                      className="hover:text-[#1E1C1A] transition-colors"
                    >
                      Offers
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#8C7F70] mb-5">
                  GET IN TOUCH
                </h3>
                <div className="space-y-3 text-sm text-[#57514A] font-light">
                  <p>
                    <a
                      href="tel:+9606604300"
                      className="font-serif text-xl text-[#1E1C1A] hover:text-[#A67C52] transition-colors"
                    >
                      +960 660 4300
                    </a>
                  </p>
                  <p>
                    <a
                      href="mailto:reservations@moonlightresorts.com"
                      className="text-xs hover:text-[#1E1C1A] transition-colors"
                    >
                      reservations@moonlightresorts.com
                    </a>
                  </p>
                  
                  {/* Social icons row */}
                  <div className="flex items-center gap-2 pt-2">
                    <a
                      href="#top"
                      className="w-8 h-8 border border-[#1E1C1A]/15 rounded-none flex items-center justify-center text-[#1E1C1A] hover:border-[#1E1C1A] transition-colors"
                      aria-label="Instagram"
                    >
                      <span className="text-[11px]">IG</span>
                    </a>
                    <a
                      href="#top"
                      className="w-8 h-8 border border-[#1E1C1A]/15 rounded-none flex items-center justify-center text-[#1E1C1A] hover:border-[#1E1C1A] transition-colors"
                      aria-label="Facebook"
                    >
                      <span className="text-[11px]">f</span>
                    </a>
                    <a
                      href="#top"
                      className="w-8 h-8 border border-[#1E1C1A]/15 rounded-none flex items-center justify-center text-[#1E1C1A] hover:border-[#1E1C1A] transition-colors"
                      aria-label="YouTube"
                    >
                      <span className="text-[11px]">▶</span>
                    </a>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      className="inline-flex items-center gap-1 text-xs text-[#57514A] hover:text-[#1E1C1A] transition-colors"
                    >
                      <span>English</span>
                      <span className="text-[9px]">▼</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Stay Inspired Newsletter Form */}
            <div className="lg:col-span-6 lg:pl-10">
              <h3 className="font-serif italic text-3xl sm:text-4xl font-normal text-[#1E1C1A] mb-2">
                Stay Inspired
              </h3>
              <p className="text-xs text-[#57514A] leading-relaxed mb-8">
                Stories, offers and island news, delivered gently.
              </p>

              {subscribed ? (
                <div className="p-5 border border-[#1E1C1A]/15 bg-[#F2ECE4]/50 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1E1C1A] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Thank you for subscribing</p>
                    <p className="text-xs text-[#57514A] mt-1">
                      Welcome to Moonlight&apos;s Slow Life journal ({preferredLang}).
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} noValidate className="space-y-6">
                  <div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email address"
                      aria-label="Email address"
                      className="w-full bg-transparent border-b border-[#1E1C1A]/20 pb-3 text-sm text-[#1E1C1A] placeholder:text-[#8C7F70] focus:outline-none focus:border-[#1E1C1A] transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="relative">
                      <select
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        aria-label="Country"
                        className="w-full bg-transparent border-b border-[#1E1C1A]/20 pb-3 text-sm text-[#1E1C1A] focus:outline-none focus:border-[#1E1C1A] transition-colors appearance-none"
                      >
                        <option value="">Country</option>
                        {COUNTRIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                      <span className="absolute right-1 top-1 text-[9px] pointer-events-none text-[#8C7F70]">
                        ▼
                      </span>
                    </div>

                    <div className="relative">
                      <select
                        value={preferredLang}
                        onChange={(e) => setPreferredLang(e.target.value)}
                        aria-label="Preferred Language"
                        className="w-full bg-transparent border-b border-[#1E1C1A]/20 pb-3 text-sm text-[#1E1C1A] focus:outline-none focus:border-[#1E1C1A] transition-colors appearance-none"
                      >
                        <option value="">Preferred Language</option>
                        {LANGUAGES.map((l) => (
                          <option key={l} value={l}>
                            {l}
                          </option>
                        ))}
                      </select>
                      <span className="absolute right-1 top-1 text-[9px] pointer-events-none text-[#8C7F70]">
                        ▼
                      </span>
                    </div>
                  </div>

                  {formError && (
                    <p className="text-xs text-[#E59866]" role="alert">
                      {formError}
                    </p>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full sm:w-auto px-10 py-3.5 bg-[#1E1C1A] hover:bg-[#2C2926] text-[#FAF8F5] text-xs uppercase tracking-[0.2em] font-medium transition-colors"
                    >
                      SUBSCRIBE
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Bottom Copyright Row */}
          <div className="pt-10 border-t border-[#1E1C1A]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-[0.22em] text-[#8C7F70]">
            <div>
              <span className="font-serif text-lg tracking-[0.28em] text-[#1E1C1A]">
                MOONLIGHT BEACH RESORTS
              </span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
