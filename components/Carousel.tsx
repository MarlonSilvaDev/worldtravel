"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Destination } from "@/data/destinations";

export interface CarouselProps {
  destinations: Destination[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

export const Carousel: React.FC<CarouselProps> = ({
  destinations,
  activeIndex,
  onSelect,
}) => {
  const handlePrev = () => {
    onSelect((activeIndex - 1 + destinations.length) % destinations.length);
  };

  const handleNext = () => {
    onSelect((activeIndex + 1) % destinations.length);
  };

  return (
    <div className="flex items-center gap-3">
      {/* Navigation arrows */}
      <button
        onClick={handlePrev}
        aria-label="Previous destination"
        className="w-8 h-8 rounded-full bg-bg-elevated/70 border border-white/[0.1] hover:border-accent/50 flex items-center justify-center text-text-primary hover:text-accent transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      {/* Thumbnails Container */}
      <div className="flex items-center gap-3 overflow-x-auto py-2 px-1 scrollbar-none">
        {destinations.map((dest, idx) => {
          const isActive = idx === activeIndex;
          const previewImg =
            dest.landmarks[0]?.image ||
            "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=600";

          return (
            <motion.button
              key={dest.id}
              onClick={() => onSelect(idx)}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className={`relative group rounded-xl overflow-hidden cursor-pointer transition-all duration-300 focus:outline-none ${
                isActive
                  ? "ring-2 ring-accent ring-offset-2 ring-offset-bg-base shadow-glow-accent scale-105"
                  : "opacity-60 hover:opacity-100 ring-1 ring-white/[0.1]"
              } w-16 h-16 sm:w-20 sm:h-20 shrink-0`}
            >
              {/* Thumbnail Image */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewImg}
                alt={dest.country}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-base/90 via-transparent to-transparent" />
              <span className="absolute bottom-1 left-1.5 right-1.5 text-[10px] sm:text-xs font-semibold text-text-primary truncate block text-left">
                {dest.country}
              </span>
            </motion.button>
          );
        })}
      </div>

      <button
        onClick={handleNext}
        aria-label="Next destination"
        className="w-8 h-8 rounded-full bg-bg-elevated/70 border border-white/[0.1] hover:border-accent/50 flex items-center justify-center text-text-primary hover:text-accent transition-colors"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
};

export default Carousel;
