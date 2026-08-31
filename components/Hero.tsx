"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Compass, Sparkles, MapPin, Eye } from "lucide-react";
import { destinations } from "@/data/destinations";
import Carousel from "./Carousel";
import SearchBar from "./SearchBar";

export interface HeroProps {
  onExploreDestinations?: (countryId?: number) => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreDestinations }) => {
  const [activeDestIndex, setActiveDestIndex] = useState(0);
  const [isSearchMode, setIsSearchMode] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currentDest = destinations[activeDestIndex] || destinations[0];
  const featuredLandmark = currentDest.landmarks[0];

  // Mouse Parallax Effect for the lateral card
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY, currentTarget } = e;
    const { width, height, left, top } = currentTarget.getBoundingClientRect();
    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;
    setMousePos({ x, y });
  };

  const handleTriggerDestination = (countryId: number) => {
    setIsTransitioning(true);
    setTimeout(() => {
      onExploreDestinations?.(countryId);
    }, 380);
  };

  // Title words stagger animation
  const titleWords = ["Travel", "Discover"];

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between pt-24 pb-10 px-4 sm:px-6 lg:px-8 bg-bg-base"
    >
      {/* Background Cinematic Atmosphere */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Background Image with subtle crossfade when destination changes */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentDest.id}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{
              opacity: isTransitioning ? 0.9 : 0.75,
              scale: isTransitioning ? 1.08 : 1,
              filter: isTransitioning ? "blur(3px)" : "blur(0px)",
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('${featuredLandmark?.image}')`,
            }}
          />
        </AnimatePresence>

        {/* Ambient gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-bg-base via-bg-base/50 to-bg-base/25" />
        <div className="absolute inset-0 bg-radial-gradient from-accent/10 via-transparent to-transparent opacity-60" />
      </div>

      {/* Main Content Area */}
      <div className={`relative ${isSearchMode ? "z-40" : "z-20"} max-w-7xl mx-auto w-full flex-1 flex flex-col justify-center py-8`}>
        <AnimatePresence mode="wait">
          {!isSearchMode ? (
            /* Standard Hero View */
            <motion.div
              key="hero-standard"
              initial={{ opacity: 0, y: 25 }}
              animate={{
                opacity: isTransitioning ? 0 : 1,
                y: isTransitioning ? -20 : 0,
                scale: isTransitioning ? 0.98 : 1,
              }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              {/* Left Column: Headline & CTA */}
              <div className="lg:col-span-7 space-y-6 text-left">
                {/* Badge */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1, duration: 0.4 }}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/15 border border-accent/30 backdrop-blur-md text-accent text-xs font-semibold uppercase tracking-wider"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Unforgettable Escapes & Horizons</span>
                </motion.div>

                {/* Staggered Title: Word by Word */}
                <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-text-primary leading-[1.08]">
                  {titleWords.map((word, i) => (
                    <motion.span
                      key={word}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.2 + i * 0.15,
                        duration: 0.6,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={i === 1 ? "text-accent inline-block ml-3" : "inline-block"}
                    >
                      {word}
                    </motion.span>
                  ))}
                </h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="text-text-muted text-base sm:text-lg max-w-xl leading-relaxed"
                >
                  Experience the world&apos;s most coveted destinations. From the ancient
                  wonder of the Colosseum to serene Japanese temples and Iceland&apos;s
                  dramatic auroras.
                </motion.p>

                {/* Actions */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                  className="flex flex-wrap items-center gap-4 pt-2"
                >
                  {/* "Get Started" CTA Button - Triggers search crossfade */}
                  <button
                    onClick={() => setIsSearchMode(true)}
                    className="px-8 py-4 rounded-full bg-accent hover:bg-accent-hover text-bg-base font-bold text-base shadow-glow-accent hover:shadow-[0_0_32px_rgba(224,164,88,0.5)] transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center gap-3 group"
                  >
                    <span>Get Started</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>

                  <button
                    onClick={() => handleTriggerDestination(currentDest.id)}
                    className="px-6 py-4 rounded-full bg-bg-elevated/70 hover:bg-bg-elevated text-text-primary border border-white/[0.1] hover:border-accent/40 text-sm font-semibold transition-all duration-200 flex items-center gap-2 group hover:scale-105"
                  >
                    <Compass className="w-4 h-4 text-accent transition-transform group-hover:rotate-45 duration-300" />
                    <span>View Destinations ({destinations.length})</span>
                  </button>
                </motion.div>
              </div>

              {/* Right Column: Interactive Hero Lateral Card with Zoom Click Transition */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-5 relative cursor-pointer"
                onClick={() => handleTriggerDestination(currentDest.id)}
              >
                <motion.div
                  style={{
                    x: mousePos.x * 20,
                    y: mousePos.y * 20,
                    rotateX: -mousePos.y * 8,
                    rotateY: mousePos.x * 8,
                  }}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 200, damping: 25 }}
                  className="relative rounded-3xl p-2.5 sm:p-3 bg-bg-elevated/70 backdrop-blur-xl border border-black/12 shadow-2xl group transition-all duration-300 hover:border-accent/60 hover:shadow-glow-accent"
                >
                  {/* Destination Main Card Image Frame */}
                  <div className="relative h-80 sm:h-96 w-full rounded-2xl overflow-hidden border border-black/12">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={featuredLandmark?.image}
                      alt={featuredLandmark?.name}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-bg-base/95 via-bg-base/30 to-transparent" />

                    {/* Floating Hover Indicator */}
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent text-bg-base text-xs font-bold shadow-glow-accent">
                        <Eye className="w-3.5 h-3.5" />
                        Explore {currentDest.country} →
                      </span>
                    </div>

                    {/* Card Content Overlay */}
                    <div className="absolute bottom-4 left-4 right-4 text-left">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-bg-base/80 backdrop-blur-md border border-white/[0.1] text-accent text-xs font-semibold uppercase tracking-wider mb-2">
                        <MapPin className="w-3 h-3" />
                        {currentDest.country}
                      </span>
                      <h3 className="font-display text-2xl font-bold text-text-primary group-hover:text-accent transition-colors">
                        {featuredLandmark?.name}
                      </h3>
                      <p className="text-text-muted text-xs line-clamp-2 mt-1">
                        {featuredLandmark?.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          ) : (
            /* Search Mode View (Crossfade Mode) */
            <motion.div
              key="hero-search"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between max-w-4xl mx-auto">
                <div className="text-left">
                  <span className="text-xs uppercase tracking-widest text-accent font-semibold">
                    Simulated Booking Engine
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary">
                    Plan Your Next Itinerary
                  </h2>
                </div>

                <button
                  onClick={() => setIsSearchMode(false)}
                  className="text-xs text-text-muted hover:text-text-primary px-3.5 py-1.5 rounded-xs sm:rounded-sm border border-black/12 hover:border-white/20 bg-bg-elevated/70 transition-colors shadow-sm"
                >
                  ← Back to Overview
                </button>
              </div>

              <SearchBar
                onClose={() => setIsSearchMode(false)}
                onSearchSubmitted={(data) => {
                  console.log("Search parameters applied:", data);
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Base Navigation Carousel */}
      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/[0.08]">
        <div className="flex items-center gap-2 text-xs text-text-muted">
          <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
          <span>Featured Destinations: {currentDest.country}</span>
        </div>

        <Carousel
          destinations={destinations}
          activeIndex={activeDestIndex}
          onSelect={(idx) => setActiveDestIndex(idx)}
        />
      </div>
    </div>
  );
};

export default Hero;
