"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, MapPin, Eye } from "lucide-react";
import { destinations, Landmark, Destination } from "@/data/destinations";
import LandmarkModal from "./LandmarkModal";

export const DestinationView: React.FC = () => {
  const [selectedCountryId, setSelectedCountryId] = useState<number>(1);
  const [selectedLandmark, setSelectedLandmark] = useState<Landmark | null>(null);
  const [hoveredLandmarkIndex, setHoveredLandmarkIndex] = useState<number | null>(null);

  const currentDestination: Destination =
    destinations.find((d) => d.id === selectedCountryId) || destinations[0];

  return (
    <section className="min-h-screen w-full pt-28 pb-16 px-4 sm:px-6 lg:px-8 bg-bg-base relative overflow-hidden flex flex-col justify-between">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-accent/5 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col justify-center space-y-8">
        {/* Header & Country Selectors */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/[0.08] pb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/15 border border-accent/30 text-accent text-xs font-semibold uppercase tracking-wider mb-3">
              <Compass className="w-3.5 h-3.5" />
              <span>Explore Curated Regions</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-text-primary">
              {currentDestination.country}
            </h2>
            <p className="text-text-muted text-sm sm:text-base max-w-2xl mt-2 leading-relaxed">
              {currentDestination.description}
            </p>
          </div>

          {/* Country Selector Tabs */}
          <div className="flex items-center gap-2 bg-bg-elevated p-1.5 rounded-full border border-white/[0.08] shrink-0">
            {destinations.map((dest) => {
              const isSelected = dest.id === selectedCountryId;
              return (
                <button
                  key={dest.id}
                  onClick={() => {
                    setSelectedCountryId(dest.id);
                    setHoveredLandmarkIndex(null);
                  }}
                  className={`relative px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-full transition-colors duration-200 focus:outline-none ${
                    isSelected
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
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                  <span className="relative z-10">{dest.country}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Horizontal Accordion Gallery (Tilted vertical strips that expand on hover) */}
        <div className="h-[440px] sm:h-[480px] w-full flex flex-col md:flex-row gap-3 sm:gap-4 my-auto">
          {currentDestination.landmarks.map((landmark, idx) => {
            const isHovered = hoveredLandmarkIndex === idx;
            const isDefault = hoveredLandmarkIndex === null && idx === 0;
            const isExpanded = isHovered || isDefault;

            return (
              <motion.div
                key={landmark.name}
                layoutId={`landmark-card-${landmark.name}`}
                onMouseEnter={() => setHoveredLandmarkIndex(idx)}
                onMouseLeave={() => setHoveredLandmarkIndex(null)}
                onClick={() => setSelectedLandmark(landmark)}
                className={`relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] border border-white/[0.12] group ${
                  isExpanded ? "flex-[3.5] shadow-2xl" : "flex-[1] opacity-75 hover:opacity-100"
                }`}
                style={{
                  transform: isExpanded ? "scale(1)" : "rotate(-0.5deg)",
                }}
              >
                {/* Background Image */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={landmark.image}
                  alt={landmark.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    isExpanded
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

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-text-primary leading-tight">
                    {landmark.name}
                  </h3>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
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
