"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, MapPin, Eye, ChevronLeft, ChevronRight, Sparkles, Globe } from "lucide-react";
import { destinations, Landmark, Destination } from "@/data/destinations";
import LandmarkModal from "./LandmarkModal";

export interface DestinationViewProps {
  initialCountryId?: number;
}

export const DestinationView: React.FC<DestinationViewProps> = ({
  initialCountryId = 1,
}) => {
  const [selectedCountryId, setSelectedCountryId] = useState<number>(initialCountryId);
  const [selectedLandmark, setSelectedLandmark] = useState<Landmark | null>(null);
  const [hoveredLandmarkIndex, setHoveredLandmarkIndex] = useState<number | null>(null);
  const [mobileLandmarkIndex, setMobileLandmarkIndex] = useState<number>(0);

  const countryNavRef = useRef<HTMLDivElement>(null);

  const currentDestinationIndex = destinations.findIndex((d) => d.id === selectedCountryId);
  const currentDestination: Destination =
    destinations[currentDestinationIndex >= 0 ? currentDestinationIndex : 0] || destinations[0];

  const handleCountryChange = (id: number) => {
    setSelectedCountryId(id);
    setHoveredLandmarkIndex(null);
    setMobileLandmarkIndex(0);
  };

  const handlePrevCountry = () => {
    const prevIdx =
      (currentDestinationIndex - 1 + destinations.length) % destinations.length;
    handleCountryChange(destinations[prevIdx].id);
  };

  const handleNextCountry = () => {
    const nextIdx = (currentDestinationIndex + 1) % destinations.length;
    handleCountryChange(destinations[nextIdx].id);
  };

  const handleMobilePrev = () => {
    setMobileLandmarkIndex((prev) =>
      prev === 0 ? currentDestination.landmarks.length - 1 : prev - 1
    );
  };

  const handleMobileNext = () => {
    setMobileLandmarkIndex((prev) =>
      prev === currentDestination.landmarks.length - 1 ? 0 : prev + 1
    );
  };

  // Center active country strictly inside container without shifting the window
  useEffect(() => {
    if (countryNavRef.current) {
      const container = countryNavRef.current;
      const activeBtn = container.children[currentDestinationIndex] as HTMLElement;
      if (activeBtn) {
        const containerRect = container.getBoundingClientRect();
        const elRect = activeBtn.getBoundingClientRect();
        const currentScrollLeft = container.scrollLeft;
        const targetScrollLeft =
          currentScrollLeft +
          (elRect.left - containerRect.left) -
          container.clientWidth / 2 +
          elRect.width / 2;

        container.scrollTo({
          left: Math.max(0, targetScrollLeft),
          behavior: "smooth",
        });
      }
    }
  }, [currentDestinationIndex]);

  const currentMobileLandmark =
    currentDestination.landmarks[mobileLandmarkIndex] ||
    currentDestination.landmarks[0];

  return (
    <section className="min-h-screen w-full pt-24 sm:pt-28 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 bg-bg-base relative overflow-hidden flex flex-col justify-between">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-accent/5 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col justify-center space-y-6 sm:space-y-8">
        {/* Header & Country Selectors - Fixed Height Alignment */}
        <motion.div
          initial={{ opacity: 0, y: -20, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 sm:gap-6 border-b border-white/[0.08] pb-4 sm:pb-6"
        >
          {/* Left Text Info with Fixed Min Height so top bar never jumps */}
          <div className="flex-1 min-h-[90px] sm:min-h-[110px] flex flex-col justify-start">
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/15 border border-accent/30 text-accent text-[11px] sm:text-xs font-semibold uppercase tracking-wider mb-2 sm:mb-3 w-fit"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Explore Curated Regions</span>
            </motion.div>

            <motion.h2
              key={currentDestination.country}
              initial={{ opacity: 0, y: 12, filter: "blur(3px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-3xl sm:text-5xl font-bold text-text-primary"
            >
              {currentDestination.country}
            </motion.h2>

            <motion.p
              key={currentDestination.description}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="text-text-muted text-xs sm:text-base max-w-2xl mt-1.5 sm:mt-2 leading-relaxed line-clamp-2"
            >
              {currentDestination.description}
            </motion.p>
          </div>

          {/* ============================================================ */}
          {/* Country Names Carousel with Navigation Controls              */}
          {/* ============================================================ */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-auto flex items-center justify-between gap-1.5 sm:gap-2 bg-bg-elevated/90 p-1.5 rounded-full border border-black/12 shadow-lg overflow-hidden shrink-0 self-stretch lg:self-center"
          >
            {/* Prev Country Button */}
            <button
              onClick={handlePrevCountry}
              aria-label="Previous country"
              className="w-8 h-8 rounded-full bg-bg-base/70 border border-white/[0.1] hover:border-accent/60 flex items-center justify-center text-text-primary hover:text-accent active:scale-95 transition-all shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Scrollable / Swipeable Country Chips (Full width on mobile) */}
            <div
              ref={countryNavRef}
              className="flex-1 min-w-0 flex items-center gap-1.5 overflow-x-auto scrollbar-none scroll-smooth px-1"
            >
              {destinations.map((dest) => {
                const isSelected = dest.id === selectedCountryId;
                return (
                  <button
                    key={dest.id}
                    onClick={() => handleCountryChange(dest.id)}
                    className={`relative px-3 sm:px-4 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-wider rounded-full transition-colors duration-300 focus:outline-none shrink-0 ${isSelected
                        ? "text-bg-base font-bold"
                        : "text-text-muted hover:text-text-primary"
                      }`}
                  >
                    {isSelected && (
                      <motion.div
                        layoutId="active-country-pill"
                        className="absolute inset-0 bg-accent rounded-full shadow-glow-accent"
                        transition={{
                          type: "spring",
                          stiffness: 320,
                          damping: 28,
                        }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1">
                      {isSelected && <Globe className="w-3 h-3 text-bg-base" />}
                      {dest.country}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Next Country Button */}
            <button
              onClick={handleNextCountry}
              aria-label="Next country"
              className="w-8 h-8 rounded-full bg-bg-base/70 border border-white/[0.1] hover:border-accent/60 flex items-center justify-center text-text-primary hover:text-accent active:scale-95 transition-all shrink-0"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>
        </motion.div>

        {/* ============================================================ */}
        {/* MOBILE VIEW: Touch Carousel with Navigation & Indicators     */}
        {/* ============================================================ */}
        <div className="block md:hidden my-auto py-2">
          <div className="relative w-full rounded-2xl overflow-hidden bg-bg-elevated/70 border border-black/12 shadow-2xl">
            {/* Mobile Landmark Carousel Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentDestination.id}-${mobileLandmarkIndex}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelectedLandmark(currentMobileLandmark)}
                className="relative h-[360px] sm:h-[400px] w-full cursor-pointer group"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={currentMobileLandmark.image}
                  alt={currentMobileLandmark.name}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-base via-bg-base/40 to-transparent" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/20 border border-accent/40 text-accent text-[10px] font-semibold uppercase tracking-wider backdrop-blur-md">
                    <MapPin className="w-3 h-3" />
                    Landmark {mobileLandmarkIndex + 1} of {currentDestination.landmarks.length}
                  </span>

                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-accent bg-bg-base/80 px-3 py-1 rounded-full border border-white/[0.1] backdrop-blur-md">
                    <Eye className="w-3 h-3" />
                    Tap to view
                  </span>
                </div>

                {/* Bottom Landmark Info */}
                <div className="absolute bottom-4 left-4 right-4 text-left">
                  <h3 className="font-display text-2xl font-bold text-text-primary leading-tight">
                    {currentMobileLandmark.name}
                  </h3>
                  <p className="text-text-muted text-xs line-clamp-2 mt-1.5 leading-relaxed">
                    {currentMobileLandmark.description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Mobile Navigation Arrows */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleMobilePrev();
              }}
              aria-label="Previous landmark"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-bg-base/80 backdrop-blur-md border border-white/[0.15] flex items-center justify-center text-text-primary hover:text-accent active:scale-95 transition-all shadow-lg z-10"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleMobileNext();
              }}
              aria-label="Next landmark"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-bg-base/80 backdrop-blur-md border border-white/[0.15] flex items-center justify-center text-text-primary hover:text-accent active:scale-95 transition-all shadow-lg z-10"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Landmark Pagination Dots */}
          <div className="flex items-center justify-center gap-2 mt-4">
            {currentDestination.landmarks.map((_, dotIdx) => (
              <button
                key={dotIdx}
                onClick={() => setMobileLandmarkIndex(dotIdx)}
                className={`h-2 rounded-full transition-all duration-300 ${dotIdx === mobileLandmarkIndex
                    ? "w-7 bg-accent shadow-glow-accent"
                    : "w-2 bg-white/20 hover:bg-white/40"
                  }`}
                aria-label={`Go to landmark ${dotIdx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* ============================================================ */}
        {/* DESKTOP VIEW: Perfectly Aligned Horizontal Accordion Gallery */}
        {/* ============================================================ */}
        <div className="hidden md:flex h-[440px] sm:h-[480px] w-full flex-row gap-3 sm:gap-4 my-auto overflow-hidden">
          {currentDestination.landmarks.map((landmark, idx) => {
            const isHovered = hoveredLandmarkIndex === idx;
            const isDefault = hoveredLandmarkIndex === null && idx === 0;
            const isExpanded = isHovered || isDefault;

            return (
              <motion.div
                key={landmark.name}
                layoutId={`landmark-card-${landmark.name}`}
                initial={{ opacity: 0, y: 55, scale: 0.93, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                transition={{
                  duration: 1.1,
                  delay: 0.3 + idx * 0.16,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onMouseEnter={() => setHoveredLandmarkIndex(idx)}
                onMouseLeave={() => setHoveredLandmarkIndex(null)}
                onClick={() => setSelectedLandmark(landmark)}
                className={`relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] border border-black/12 group min-w-0 ${isExpanded
                    ? "flex-[3.5] shadow-2xl !border-accent/60"
                    : "flex-[1] opacity-75 hover:opacity-100 hover:border-black/30"
                  }`}
              >
                {/* Background Image */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={landmark.image}
                  alt={landmark.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${isExpanded
                      ? "bg-gradient-to-t from-bg-base/95 via-bg-base/30 to-transparent"
                      : "bg-gradient-to-t from-bg-base/90 via-bg-base/60 to-transparent"
                    }`}
                />

                {/* Expanded Card Details */}
                <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end text-left">
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/20 border border-accent/40 text-accent text-xs font-semibold uppercase tracking-wider backdrop-blur-md">
                      <MapPin className="w-3 h-3" />
                      Landmark {idx + 1}
                    </span>

                    {isExpanded && (
                      <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-accent font-semibold group-hover:translate-x-1 transition-transform">
                        <Eye className="w-3.5 h-3.5" />
                        Click to inspect
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-text-primary leading-tight truncate">
                    {landmark.name}
                  </h3>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="text-text-muted text-sm sm:text-base mt-2 line-clamp-2 leading-relaxed"
                      >
                        {landmark.description}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Bottom Country Quick Carousel for Mobile and Desktop */}
      <div className="max-w-7xl mx-auto w-full pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3 text-xs text-text-muted">
        <div className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-accent animate-pulse" />
          <span>Showing: <strong className="text-text-primary">{currentDestination.country}</strong> ({currentDestination.landmarks.length} landmarks)</span>
        </div>

        <div className="flex items-center gap-2">
          {destinations.map((d) => (
            <button
              key={d.id}
              onClick={() => handleCountryChange(d.id)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${d.id === selectedCountryId
                  ? "bg-accent scale-125 shadow-glow-accent"
                  : "bg-white/20 hover:bg-white/50"
                }`}
              title={d.country}
              aria-label={d.country}
            />
          ))}
        </div>
      </div>

      {/* Modal for Landmark Inspection with shared element layoutId */}
      <LandmarkModal
        landmark={selectedLandmark}
        countryName={currentDestination.country}
        onClose={() => setSelectedLandmark(null)}
      />
    </section>
  );
};

export default DestinationView;
