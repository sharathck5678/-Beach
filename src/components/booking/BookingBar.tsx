"use client";

import React, { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Minus,
  Plus,
  Users,
  X,
  CheckCircle2,
} from "lucide-react";

const DESTINATIONS = [
  { id: "moonlight", name: "Moonlight Beach Resorts", sub: "Baa Atoll, Maldives" },
  { id: "moonlight-lagoon", name: "Moonlight Lagoon", sub: "Noonu Atoll, Maldives" },
  { id: "moonlight-sanctuary", name: "Moonlight Sanctuary", sub: "Haa Dhaalu Atoll, Maldives" },
];

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function formatDateShort(date: Date | null): string {
  if (!date) return "Select";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

function isSameDay(a: Date | null, b: Date | null): boolean {
  if (!a || !b) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function isBetween(d: Date, start: Date | null, end: Date | null): boolean {
  if (!start || !end) return false;
  const time = d.getTime();
  return time > start.getTime() && time < end.getTime();
}

function getDaysInMonth(year: number, month: number): (Date | null)[] {
  const firstDay = new Date(year, month, 1).getDay();
  const daysCount = new Date(year, month + 1, 0).getDate();
  const cells: (Date | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysCount; d++) {
    cells.push(new Date(year, month, d));
  }
  return cells;
}

interface BookingBarProps {
  variant?: "hero" | "compact";
  className?: string;
}

export function BookingBar({ variant = "hero", className = "" }: BookingBarProps) {
  const [destination, setDestination] = useState(DESTINATIONS[0]);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  // Default check-in/out dates (7 nights from Dec 12)
  const [checkIn, setCheckIn] = useState<Date | null>(() => new Date(2026, 11, 12));
  const [checkOut, setCheckOut] = useState<Date | null>(() => new Date(2026, 11, 19));
  const [draftIn, setDraftIn] = useState<Date | null>(checkIn);
  const [draftOut, setDraftOut] = useState<Date | null>(checkOut);

  const [baseMonth, setBaseMonth] = useState(() => new Date(2026, 11, 1));
  const [activePopover, setActivePopover] = useState<"dest" | "dates" | "guests" | null>(null);
  const [showSummaryModal, setShowSummaryModal] = useState(false);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setActivePopover(null);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const handleOpenDates = () => {
    setDraftIn(checkIn);
    setDraftOut(checkOut);
    setActivePopover(activePopover === "dates" ? null : "dates");
  };

  const handleDayClick = (date: Date) => {
    if (!draftIn || (draftIn && draftOut)) {
      setDraftIn(date);
      setDraftOut(null);
    } else if (date.getTime() <= draftIn.getTime()) {
      setDraftIn(date);
      setDraftOut(null);
    } else {
      setDraftOut(date);
    }
  };

  const handleApplyDates = () => {
    if (draftIn) {
      setCheckIn(draftIn);
      setCheckOut(
        draftOut ?? new Date(draftIn.getFullYear(), draftIn.getMonth(), draftIn.getDate() + 3)
      );
    }
    setActivePopover(null);
  };

  const handleCancelDates = () => {
    setDraftIn(checkIn);
    setDraftOut(checkOut);
    setActivePopover(null);
  };

  const nextMonthDate = new Date(baseMonth.getFullYear(), baseMonth.getMonth() + 1, 1);

  const nights =
    checkIn && checkOut
      ? Math.max(1, Math.round((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24)))
      : 7;

  const isHero = variant === "hero";

  return (
    <>
      <div
        ref={containerRef}
        className={`relative z-30 w-full max-w-4xl mx-auto ${className}`}
      >
        <div
          className="grid grid-cols-1 md:grid-cols-[1.1fr_1.1fr_1.1fr_auto] items-stretch rounded-none transition-all duration-300 bg-[#FAF8F5] text-[#1E1C1A] shadow-2xl"
        >
          {/* Destination */}
          <div className="relative border-b md:border-b-0 md:border-r border-[#1E1C1A]/10">
            <button
              type="button"
              onClick={() => setActivePopover(activePopover === "dest" ? null : "dest")}
              className="w-full h-full px-5 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-[#F2ECE4]/50 transition-colors"
            >
              <div className="min-w-0">
                <span className="block text-[10px] uppercase tracking-[0.2em] text-[#8C7F70] mb-0.5">
                  Destination
                </span>
                <span className="block text-sm font-light text-[#1E1C1A] truncate">
                  {destination.name}
                </span>
              </div>
            </button>

            <AnimatePresence>
              {activePopover === "dest" && (
                <motion.div
                  initial={{ opacity: 0, y: isHero ? 8 : -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: isHero ? 8 : -8 }}
                  transition={{ duration: 0.2 }}
                  className={`absolute left-0 right-0 md:w-72 ${
                    isHero ? "bottom-full mb-3" : "top-full mt-3"
                  } bg-[#FAF8F5] text-[#1E1C1A] border border-[#1E1C1A]/15 shadow-2xl p-2 z-50`}
                >
                  {DESTINATIONS.map((dest) => (
                    <button
                      key={dest.id}
                      type="button"
                      onClick={() => {
                        setDestination(dest);
                        setActivePopover(null);
                      }}
                      className={`w-full text-left px-3.5 py-2.5 transition-colors flex flex-col ${
                        destination.id === dest.id
                          ? "bg-[#F2ECE4] text-[#1E1C1A]"
                          : "hover:bg-[#F2ECE4]/60"
                      }`}
                    >
                      <span className="text-sm font-medium">{dest.name}</span>
                      <span className="text-[11px] text-[#8C7F70]">{dest.sub}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Dates */}
          <div className="relative border-b md:border-b-0 md:border-r border-[#1E1C1A]/10">
            <button
              type="button"
              onClick={handleOpenDates}
              className="w-full h-full px-5 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-[#F2ECE4]/50 transition-colors"
            >
              <div className="min-w-0">
                <span className="block text-[10px] uppercase tracking-[0.2em] text-[#8C7F70] mb-0.5">
                  Dates
                </span>
                <span className="block text-sm font-light text-[#1E1C1A] truncate">
                  {checkIn && checkOut ? `${formatDateShort(checkIn)} — ${formatDateShort(checkOut)}` : "Add dates"}
                </span>
              </div>
            </button>

            <AnimatePresence>
              {activePopover === "dates" && (
                <motion.div
                  initial={{ opacity: 0, y: isHero ? 10 : -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: isHero ? 10 : -10 }}
                  transition={{ duration: 0.25 }}
                  className={`absolute left-0 md:-left-20 w-[calc(100vw-2rem)] sm:w-[540px] ${
                    isHero ? "bottom-full mb-3" : "top-full mt-3"
                  } bg-[#FAF8F5] text-[#1E1C1A] border border-[#1E1C1A]/15 shadow-2xl p-5 z-50`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <button
                      type="button"
                      onClick={() =>
                        setBaseMonth(
                          new Date(baseMonth.getFullYear(), baseMonth.getMonth() - 1, 1)
                        )
                      }
                      className="p-1.5 hover:bg-[#F2ECE4] transition-colors"
                      aria-label="Previous month"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-xs uppercase tracking-[0.18em] text-[#8C7F70]">
                      Select Check-In & Check-Out
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setBaseMonth(
                          new Date(baseMonth.getFullYear(), baseMonth.getMonth() + 1, 1)
                        )
                      }
                      className="p-1.5 hover:bg-[#F2ECE4] transition-colors"
                      aria-label="Next month"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {[baseMonth, nextMonthDate].map((monthDate, mIdx) => {
                      const yr = monthDate.getFullYear();
                      const mo = monthDate.getMonth();
                      const days = getDaysInMonth(yr, mo);

                      return (
                        <div key={mIdx}>
                          <div className="text-center font-serif text-lg mb-3">
                            {MONTH_NAMES[mo]} {yr}
                          </div>
                          <div className="grid grid-cols-7 gap-1 text-center mb-1.5">
                            {WEEKDAYS.map((wd) => (
                              <span
                                key={wd}
                                className="text-[10px] uppercase tracking-wider text-[#8C7F70]"
                              >
                                {wd}
                              </span>
                            ))}
                          </div>
                          <div className="grid grid-cols-7 gap-1 text-center">
                            {days.map((day, dIdx) => {
                              if (!day) return <div key={dIdx} />;
                              const selectedStart = isSameDay(day, draftIn);
                              const selectedEnd = isSameDay(day, draftOut);
                              const inRange = isBetween(day, draftIn, draftOut);

                              return (
                                <button
                                  key={dIdx}
                                  type="button"
                                  onClick={() => handleDayClick(day)}
                                  className={`h-8 w-full text-xs transition-colors ${
                                    selectedStart || selectedEnd
                                      ? "bg-[#1E1C1A] text-[#FAF8F5] font-medium"
                                      : inRange
                                        ? "bg-[#F2ECE4] text-[#1E1C1A]"
                                        : "hover:bg-[#F2ECE4]/70 text-[#1E1C1A]"
                                  }`}
                                >
                                  {day.getDate()}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#1E1C1A]/10 flex items-center justify-between">
                    <span className="text-xs text-[#57514A]">
                      {draftIn ? formatDateShort(draftIn) : "Check-in"} —{" "}
                      {draftOut ? formatDateShort(draftOut) : "Check-out"}
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={handleCancelDates}
                        className="px-4 py-2 text-xs uppercase tracking-[0.16em] text-[#57514A] hover:text-[#1E1C1A]"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleApplyDates}
                        className="px-5 py-2 text-xs uppercase tracking-[0.16em] bg-[#1E1C1A] text-[#FAF8F5] hover:bg-[#A67C52] transition-colors"
                      >
                        Apply
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Guests */}
          <div className="relative border-b md:border-b-0 md:border-r border-[#1E1C1A]/10">
            <button
              type="button"
              onClick={() => setActivePopover(activePopover === "guests" ? null : "guests")}
              className="w-full h-full px-5 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-[#F2ECE4]/50 transition-colors"
            >
              <div className="min-w-0">
                <span className="block text-[10px] uppercase tracking-[0.2em] text-[#8C7F70] mb-0.5">
                  Guests
                </span>
                <span className="block text-sm font-light text-[#1E1C1A] truncate">
                  {adults} {adults === 1 ? "adult" : "adults"}{children > 0 ? `, ${children} child` : ""}
                </span>
              </div>
            </button>

            <AnimatePresence>
              {activePopover === "guests" && (
                <motion.div
                  initial={{ opacity: 0, y: isHero ? 8 : -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: isHero ? 8 : -8 }}
                  transition={{ duration: 0.2 }}
                  className={`absolute right-0 w-72 ${
                    isHero ? "bottom-full mb-3" : "top-full mt-3"
                  } bg-[#FAF8F5] text-[#1E1C1A] border border-[#1E1C1A]/15 shadow-2xl p-5 z-50 space-y-4`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Adults</p>
                      <p className="text-[11px] text-[#8C7F70]">Ages 12+</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setAdults(Math.max(1, adults - 1))}
                        className="w-8 h-8 border border-[#1E1C1A]/20 flex items-center justify-center hover:border-[#1E1C1A] transition-colors"
                        aria-label="Decrease adults"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-5 text-center text-sm font-medium">{adults}</span>
                      <button
                        type="button"
                        onClick={() => setAdults(Math.min(20, adults + 1))}
                        className="w-8 h-8 border border-[#1E1C1A]/20 flex items-center justify-center hover:border-[#1E1C1A] transition-colors"
                        aria-label="Increase adults"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#1E1C1A]/10">
                    <div>
                      <p className="text-sm font-medium">Children</p>
                      <p className="text-[11px] text-[#8C7F70]">Ages 0–11</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setChildren(Math.max(0, children - 1))}
                        className="w-8 h-8 border border-[#1E1C1A]/20 flex items-center justify-center hover:border-[#1E1C1A] transition-colors"
                        aria-label="Decrease children"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-5 text-center text-sm font-medium">{children}</span>
                      <button
                        type="button"
                        onClick={() => setChildren(Math.min(20, children + 1))}
                        className="w-8 h-8 border border-[#1E1C1A]/20 flex items-center justify-center hover:border-[#1E1C1A] transition-colors"
                        aria-label="Increase children"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActivePopover(null)}
                    className="w-full py-2 text-xs uppercase tracking-[0.18em] bg-[#1E1C1A] text-[#FAF8F5] hover:bg-[#A67C52] transition-colors"
                  >
                    Done
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Proceed CTA */}
          <button
            type="button"
            onClick={() => {
              setActivePopover(null);
              setInquirySubmitted(false);
              setShowSummaryModal(true);
            }}
            className="px-8 py-4 md:py-0 bg-[#1E1C1A] hover:bg-[#2C2926] text-[#FAF8F5] text-xs uppercase tracking-[0.2em] font-medium transition-colors duration-300 flex items-center justify-center whitespace-nowrap"
          >
            BOOK YOUR TRIP
          </button>
        </div>
      </div>

      {/* Availability Summary Modal */}
      <AnimatePresence>
        {showSummaryModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#191816]/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowSummaryModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FAF8F5] text-[#1E1C1A] max-w-lg w-full p-8 border border-[#1E1C1A]/15 shadow-2xl relative"
            >
              <button
                type="button"
                onClick={() => setShowSummaryModal(false)}
                className="absolute top-5 right-5 p-1.5 text-[#57514A] hover:text-[#1E1C1A]"
                aria-label="Close availability summary"
              >
                <X className="w-5 h-5" />
              </button>

              {!inquirySubmitted ? (
                <>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#A67C52] block mb-2">
                    Availability Overview
                  </span>
                  <h3 className="font-serif text-3xl font-normal mb-6">
                    Your Stay at {destination.name}
                  </h3>

                  <div className="space-y-3 border-y border-[#1E1C1A]/12 py-5 text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#8C7F70]">Sanctuary</span>
                      <span className="font-medium">
                        {destination.name} · {destination.sub}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#8C7F70]">Dates</span>
                      <span className="font-medium">
                        {formatDateShort(checkIn)} — {formatDateShort(checkOut)} ({nights} nights)
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#8C7F70]">Party</span>
                      <span className="font-medium">
                        {adults} {adults === 1 ? "Adult" : "Adults"}
                        {children > 0
                          ? `, ${children} ${children === 1 ? "Child" : "Children"}`
                          : ""}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#8C7F70]">Availability</span>
                      <span className="text-[#A67C52] font-medium">
                        Beach & Overwater Villas Available
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-[#57514A] leading-relaxed mt-5 mb-6">
                    Rates include dedicated Barefoot Guardian service, daily breakfast at Mihiree
                    Mitha, and complimentary access to our 24-hour chocolate, cheese & ice cream
                    rooms.
                  </p>

                  <div className="flex items-center justify-end gap-4">
                    <button
                      type="button"
                      onClick={() => setShowSummaryModal(false)}
                      className="px-5 py-3 text-xs uppercase tracking-[0.18em] text-[#57514A] hover:text-[#1E1C1A]"
                    >
                      Modify
                    </button>
                    <button
                      type="button"
                      onClick={() => setInquirySubmitted(true)}
                      className="px-7 py-3 bg-[#1E1C1A] text-[#FAF8F5] hover:bg-[#A67C52] text-xs uppercase tracking-[0.2em] transition-colors"
                    >
                      Request Reservation
                    </button>
                  </div>
                </>
              ) : (
                <div className="py-6 text-center space-y-4">
                  <CheckCircle2 className="w-10 h-10 text-[#A67C52] mx-auto stroke-[1.5]" />
                  <h3 className="font-serif text-3xl font-normal">Inquiry Received</h3>
                  <p className="text-sm text-[#57514A] leading-relaxed max-w-sm mx-auto">
                    Our Reservations Curators in the Maldives will respond with tailored villa
                    proposals for {destination.name} within 4 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowSummaryModal(false)}
                    className="mt-2 px-7 py-3 bg-[#1E1C1A] text-[#FAF8F5] hover:bg-[#A67C52] text-xs uppercase tracking-[0.2em] transition-colors"
                  >
                    Return to Island
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
