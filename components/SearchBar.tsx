"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Calendar,
  Users,
  Plane,
  Building2,
  Search,
  Check,
  Loader2,
  Sparkles,
} from "lucide-react";

export interface SearchBarProps {
  onClose?: () => void;
  onSearchSubmitted?: (query: {
    destination: string;
    type: string;
    dates: string;
    guests: string;
  }) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSearchSubmitted,
}) => {
  const [activeType, setActiveType] = useState<"flights" | "hotels">("flights");
  const [destination, setDestination] = useState("Rome, Italy");
  const [dates, setDates] = useState("Oct 12 - Oct 20");
  const [guests, setGuests] = useState("2 Travelers");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;

    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
      setTimeout(() => {
        setStatus("idle");
        if (onSearchSubmitted) {
          onSearchSubmitted({
            destination,
            type: activeType,
            dates,
            guests,
          });
        }
      }, 1200);
    }, 1000);
  };

  // Stagger container animation
  const containerVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.08,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-4xl mx-auto bg-bg-elevated/90 backdrop-blur-xl border border-white/[0.12] rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xl"
    >
      {/* Flight / Hotel Toggle */}
      <motion.div
        variants={itemVariants}
        className="flex items-center justify-between gap-4 pb-4 border-b border-white/[0.08] mb-4"
      >
        <div className="flex items-center gap-2 p-1 bg-bg-base/70 rounded-full border border-white/[0.06]">
          <button
            type="button"
            onClick={() => setActiveType("flights")}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
              activeType === "flights"
                ? "bg-accent text-bg-base shadow-glow-accent"
                : "text-text-muted hover:text-text-primary"
            }`}
          >
            <Plane className="w-3.5 h-3.5" />
            Flights
          </button>
          <button
            type="button"
            onClick={() => setActiveType("hotels")}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
              activeType === "hotels"
                ? "bg-accent text-bg-base shadow-glow-accent"
                : "text-text-muted hover:text-text-primary"
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            Hotels & Resorts
          </button>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 text-xs text-accent font-medium">
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span>Real-time availability simulation</span>
        </div>
      </motion.div>

      {/* Form Fields */}
      <form onSubmit={handleApply}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
          {/* Destination */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col gap-1.5 bg-bg-base/60 p-3 rounded-xl border border-white/[0.08] focus-within:border-accent focus-within:ring-1 focus-within:ring-accent transition-all"
          >
            <label className="text-[11px] font-semibold text-text-muted uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-accent" />
              Where to?
            </label>
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="bg-transparent text-text-primary text-sm font-medium focus:outline-none placeholder:text-text-muted/50"
              placeholder="e.g. Rome, Tokyo, Reykjavik"
              required
            />
          </motion.div>

          {/* Dates */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col gap-1.5 bg-bg-base/60 p-3 rounded-xl border border-white/[0.08] focus-within:border-accent focus-within:ring-1 focus-within:ring-accent transition-all"
          >
            <label className="text-[11px] font-semibold text-text-muted uppercase tracking-wider flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-accent" />
              Dates
            </label>
            <input
              type="text"
              value={dates}
              onChange={(e) => setDates(e.target.value)}
              className="bg-transparent text-text-primary text-sm font-medium focus:outline-none placeholder:text-text-muted/50"
              placeholder="Departure - Return"
            />
          </motion.div>

          {/* Guests */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col gap-1.5 bg-bg-base/60 p-3 rounded-xl border border-white/[0.08] focus-within:border-accent focus-within:ring-1 focus-within:ring-accent transition-all"
          >
            <label className="text-[11px] font-semibold text-text-muted uppercase tracking-wider flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-accent" />
              Passengers / Guests
            </label>
            <input
              type="text"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="bg-transparent text-text-primary text-sm font-medium focus:outline-none placeholder:text-text-muted/50"
              placeholder="Number of guests"
            />
          </motion.div>
        </div>

        {/* Submit action */}
        <motion.div variants={itemVariants} className="flex justify-end">
          <button
            type="submit"
            disabled={status === "loading"}
            className={`w-full sm:w-auto min-w-[160px] h-12 px-6 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 ${
              status === "success"
                ? "bg-[#4ADE80] text-bg-base shadow-[0_0_20px_rgba(74,222,128,0.4)]"
                : "bg-accent hover:bg-accent-hover text-bg-base shadow-glow-accent hover:scale-[1.02] active:scale-[0.98]"
            }`}
          >
            <AnimatePresence mode="wait">
              {status === "loading" && (
                <motion.span
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Finding itineraries...
                </motion.span>
              )}
              {status === "success" && (
                <motion.span
                  key="success"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2 font-bold"
                >
                  <Check className="w-5 h-5 stroke-[3]" />
                  Itineraries Ready!
                </motion.span>
              )}
              {status === "idle" && (
                <motion.span
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  <Search className="w-4 h-4" />
                  Apply & Search
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </motion.div>
      </form>
    </motion.div>
  );
};

export default SearchBar;
