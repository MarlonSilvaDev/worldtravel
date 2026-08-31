"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Sparkles, Compass, ArrowRight } from "lucide-react";
import { Landmark } from "@/data/destinations";

export interface LandmarkModalProps {
  landmark: Landmark | null;
  countryName?: string;
  onClose: () => void;
}

export const LandmarkModal: React.FC<LandmarkModalProps> = ({
  landmark,
  countryName,
  onClose,
}) => {
  if (!landmark) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#0B0E11]/85 backdrop-blur-md"
        />

        {/* Modal Window with shared layout transition */}
        <motion.div
          layoutId={`landmark-card-${landmark.name}`}
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{
            duration: 0.4,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative w-full max-w-2xl bg-bg-elevated border border-white/[0.14] rounded-3xl overflow-hidden shadow-2xl z-10 my-8"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-bg-base/70 backdrop-blur-md border border-white/[0.1] flex items-center justify-center text-text-primary hover:text-accent hover:border-accent/50 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Header Image */}
          <div className="relative h-72 sm:h-80 w-full overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={landmark.image}
              alt={landmark.name}
              className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-elevated via-bg-elevated/30 to-transparent" />

            <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/20 border border-accent/40 text-accent text-xs font-semibold uppercase tracking-wider mb-2 backdrop-blur-md">
                  <Compass className="w-3.5 h-3.5" />
                  {countryName || "Featured Destination"}
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-primary">
                  {landmark.name}
                </h2>
              </div>
            </div>
          </div>

          {/* Modal Content */}
          <div className="p-6 sm:p-8 space-y-6">
            <p className="text-text-muted text-base sm:text-lg leading-relaxed">
              {landmark.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-bg-base/60 border border-white/[0.06] flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-text-primary mb-1">
                    Best Time to Visit
                  </h4>
                  <p className="text-xs text-text-muted">
                    Spring & Autumn for perfect weather and mild visitor crowds.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-bg-base/60 border border-white/[0.06] flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-text-primary mb-1">
                    Curated Guided Tours
                  </h4>
                  <p className="text-xs text-text-muted">
                    Private VIP access and priority landmark admissions.
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 border-t border-white/[0.08]">
              <button
                onClick={onClose}
                className="w-full sm:w-auto px-5 py-2.5 rounded-full border border-white/[0.1] text-text-muted hover:text-text-primary hover:border-white/[0.2] text-sm font-medium transition-colors"
              >
                Back to overview
              </button>
              <button
                onClick={() => {
                  alert(`Starting personalized reservation flow for ${landmark.name}!`);
                  onClose();
                }}
                className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-accent hover:bg-accent-hover text-bg-base text-sm font-bold flex items-center justify-center gap-2 shadow-glow-accent transition-all hover:scale-105"
              >
                Book Guided Experience
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default LandmarkModal;
