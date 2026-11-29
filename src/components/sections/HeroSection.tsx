"use client";

import React, { useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { MaskedHeading } from "@/components/motion";
import { BookingBar } from "@/components/booking/BookingBar";

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) {
      setIsPlaying(!isPlaying);
      return;
    }
    if (isPlaying) {
      vid.pause();
      setIsPlaying(false);
    } else {
      vid.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (vid) {
      vid.muted = !isMuted;
    }
    setIsMuted(!isMuted);
  };

  return (
    <section
      id="top"
      className="relative h-screen min-h-[700px] w-full overflow-hidden bg-[#191816] text-[#FAF8F5] flex flex-col justify-center pt-28 sm:pt-32"
    >
      {/* Fallback High-Res Tropical Overwater Villa with deck and ocean */}
      <img
        src="https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=2400&q=85"
        alt="Moonlight thatched overwater villa deck with loungers and turquoise ocean"
        className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[14000ms] ease-linear ${
          isPlaying ? "scale-105" : "scale-100"
        }`}
      />

      {/* Ambient Looping Resort Video Layer */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted={isMuted}
        playsInline
        poster="https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=2400&q=85"
        className="absolute inset-0 h-full w-full object-cover opacity-85"
      >
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-tropical-island-resort-41763-large.mp4"
          type="video/mp4"
        />
      </video>

      {/* Subtle Gradient Vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#191816]/85 via-[#191816]/25 to-[#191816]/45 pointer-events-none"
      />

      {/* Ambient Video Controls */}
      <div className="absolute top-24 right-6 lg:right-12 z-20 flex items-center gap-2">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause ambient film" : "Play ambient film"}
          className="w-9 h-9 rounded-full bg-[#191816]/45 backdrop-blur-md border border-[#FAF8F5]/20 flex items-center justify-center text-[#FAF8F5] hover:bg-[#FAF8F5] hover:text-[#1E1C1A] transition-colors"
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
        </button>
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? "Unmute ambient audio" : "Mute ambient audio"}
          className="w-9 h-9 rounded-full bg-[#191816]/45 backdrop-blur-md border border-[#FAF8F5]/20 flex items-center justify-center text-[#FAF8F5] hover:bg-[#FAF8F5] hover:text-[#1E1C1A] transition-colors"
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Hero Editorial Headline + Bottom-Anchored Booking Bar */}
      <div className="relative z-20 max-w-[1440px] w-full mx-auto px-6 lg:px-12 pb-14 sm:pb-20 pt-28 flex flex-col items-center justify-center text-center my-auto">
        <div className="max-w-4xl mx-auto mb-12 sm:mb-16">
          <MaskedHeading
            as="h1"
            immediate
            lines={["Just What Matters."]}
            className="font-serif text-5xl sm:text-7xl lg:text-[6.5rem] font-light leading-[1.0] tracking-[-0.01em] drop-shadow-md"
          />
        </div>

        <BookingBar variant="hero" />
      </div>
    </section>
  );
}
