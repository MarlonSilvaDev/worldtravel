"use client";

import React, { useRef, useEffect } from "react";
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
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handlePrev = () => {
    const nextIdx = (activeIndex - 1 + destinations.length) % destinations.length;
    onSelect(nextIdx);
  };

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % destinations.length;
    onSelect(nextIdx);
  };

  // Keep active thumbnail centered in scroll view reliably
  useEffect(() => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const activeEl = container.children[activeIndex] as HTMLElement;
      if (activeEl) {
        const containerRect = container.getBoundingClientRect();
        const elRect = activeEl.getBoundingClientRect();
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
  }, [activeIndex]);

  return (
    <div className="flex items-center gap-4 sm:gap-6 w-full sm:w-auto justify-between sm:justify-end">
      {/* Navigation arrows - Left */}
      <button
        onClick={handlePrev}
        aria-label="Previous destination"
        className="w-9 h-9 sm:w-10 sm:h-10 rounded-md bg-bg-elevated/80 border border-black/12 hover:border-accent/60 flex items-center justify-center text-text-primary hover:text-accent transition-all duration-200 shrink-0 hover:bg-bg-elevated active:scale-95 shadow-sm"
      >
        <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>

      {/* Thumbnails Container with increased spacing */}
      <div
        ref={scrollContainerRef}
        className="flex items-center gap-3.5 sm:gap-4 overflow-x-auto py-2.5 px-2 max-w-[300px] sm:max-w-[460px] md:max-w-[540px] scrollbar-none scroll-smooth"
      >
        {destinations.map((dest, idx) => {
          const isActive = idx === activeIndex;
          const previewImg =
            dest.landmarks[0]?.image ||
            "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=600";

          return (
            <motion.button
              key={dest.id}
              onClick={() => onSelect(idx)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className={`relative group rounded-xs sm:rounded-sm cursor-pointer transition-all duration-300 focus:outline-none shrink-0 border border-black/12 shadow-sm overflow-hidden ${
                isActive
                  ? "!border-accent shadow-glow-accent scale-105"
                  : "opacity-70 hover:opacity-100 hover:border-white/20"
              } w-16 h-16 sm:w-20 sm:h-20`}
            >
              {/* Thumbnail Image Container */}
              <div className="relative w-full h-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={previewImg}
                  alt={dest.country}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-base/95 via-bg-base/20 to-transparent" />
                <span className="absolute bottom-1 left-1.5 right-1.5 text-[10px] sm:text-xs font-semibold text-text-primary truncate block text-left">
                  {dest.country}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Navigation arrows - Right */}
      <button
        onClick={handleNext}
        aria-label="Next destination"
        className="w-9 h-9 sm:w-10 sm:h-10 rounded-md bg-bg-elevated/80 border border-black/12 hover:border-accent/60 flex items-center justify-center text-text-primary hover:text-accent transition-all duration-200 shrink-0 hover:bg-bg-elevated active:scale-95 shadow-sm"
      >
        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>
    </div>
  );
};

export default Carousel;
