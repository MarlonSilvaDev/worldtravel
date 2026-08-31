"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import DestinationView from "@/components/DestinationView";
import { Compass, Sparkles, ShieldCheck, HeartHandshake, Award } from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [selectedCountryId, setSelectedCountryId] = useState<number>(1);

  // Tab transition variants with smooth, slow cinematic curves
  const pageVariants = {
    initial: { opacity: 0, y: 20, filter: "blur(4px)" },
    animate: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
    },
    exit: {
      opacity: 0,
      y: -15,
      filter: "blur(2px)",
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <div className="min-h-screen bg-bg-base text-text-primary flex flex-col selection:bg-accent selection:text-bg-base">
      {/* Fixed Navigation Header */}
      <Header
        activeTab={activeTab}
        onTabChange={(tab) => setActiveTab(tab)}
        onSearchClick={() => setActiveTab("home")}
      />

      {/* Main Animated Content based on activeTab */}
      <main className="flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          {activeTab === "home" && (
            <motion.div
              key="home"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="flex-1 flex flex-col"
            >
              <Hero
                onExploreDestinations={(countryId) => {
                  if (countryId) setSelectedCountryId(countryId);
                  setActiveTab("destinations");
                }}
              />
            </motion.div>
          )}

          {activeTab === "destinations" && (
            <motion.div
              key="destinations"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="flex-1 flex flex-col"
            >
              <DestinationView key={selectedCountryId} initialCountryId={selectedCountryId} />
            </motion.div>
          )}

          {activeTab === "about" && (
            <motion.div
              key="about"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="min-h-screen pt-32 pb-16 px-4 max-w-5xl mx-auto flex flex-col justify-center space-y-10"
            >
              <div className="text-center space-y-4">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/15 border border-accent/30 text-accent text-xs font-semibold uppercase tracking-wider">
                  <Award className="w-3.5 h-3.5" />
                  Our Heritage & Philosophy
                </span>
                <h1 className="font-display text-4xl sm:text-6xl font-bold text-text-primary">
                  Crafting Extraordinary Journeys
                </h1>
                <p className="text-text-muted max-w-2xl mx-auto text-base sm:text-lg">
                  Travel Discover is dedicated to designing bespoke, hyper-personalized luxury escapes that connect you deeply with world heritage.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
                <div className="p-6 rounded-2xl bg-bg-elevated border border-white/[0.08] space-y-3">
                  <ShieldCheck className="w-8 h-8 text-accent" />
                  <h3 className="font-display text-xl font-bold text-text-primary">VIP Concierge</h3>
                  <p className="text-sm text-text-muted">Dedicated 24/7 travel advisor throughout your entire journey.</p>
                </div>
                <div className="p-6 rounded-2xl bg-bg-elevated border border-white/[0.08] space-y-3">
                  <Sparkles className="w-8 h-8 text-accent" />
                  <h3 className="font-display text-xl font-bold text-text-primary">Private Access</h3>
                  <p className="text-sm text-text-muted">Behind-the-scenes landmark tours before opening hours.</p>
                </div>
                <div className="p-6 rounded-2xl bg-bg-elevated border border-white/[0.08] space-y-3">
                  <HeartHandshake className="w-8 h-8 text-accent" />
                  <h3 className="font-display text-xl font-bold text-text-primary">Sustainable Luxury</h3>
                  <p className="text-sm text-text-muted">Carbon-neutral itineraries supporting local cultural preservation.</p>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "blog" && (
            <motion.div
              key="blog"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="min-h-screen pt-32 pb-16 px-4 max-w-6xl mx-auto flex flex-col justify-center space-y-8"
            >
              <div className="text-left space-y-2">
                <span className="text-xs uppercase tracking-widest text-accent font-semibold">Travel Journals</span>
                <h1 className="font-display text-4xl sm:text-5xl font-bold text-text-primary">Stories & Guides</h1>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="rounded-2xl overflow-hidden bg-bg-elevated border border-white/[0.08] group cursor-pointer">
                  <div className="h-64 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1200"
                      alt="Amalfi Coast"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <span className="text-xs text-accent font-semibold">Italy Expedition • 6 min read</span>
                    <h3 className="font-display text-2xl font-bold group-hover:text-accent transition-colors">
                      Secret Cliffside Villas of the Amalfi Coast
                    </h3>
                    <p className="text-sm text-text-muted">
                      Discover secluded panoramic terraces and Michelin dining tucked between Positano and Ravello.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl overflow-hidden bg-bg-elevated border border-white/[0.08] group cursor-pointer">
                  <div className="h-64 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200"
                      alt="Mount Fuji"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <span className="text-xs text-accent font-semibold">Japan Horizons • 8 min read</span>
                    <h3 className="font-display text-2xl font-bold group-hover:text-accent transition-colors">
                      A Guide to Traditional Ryokans and Onsen Culture
                    </h3>
                    <p className="text-sm text-text-muted">
                      Experience the mindful art of Japanese hospitality beneath snow-capped Mount Fuji.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "gallery" && (
            <motion.div
              key="gallery"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="min-h-screen pt-32 pb-16 px-4 max-w-6xl mx-auto space-y-8"
            >
              <div className="text-center space-y-2">
                <span className="text-xs uppercase tracking-widest text-accent font-semibold">Visual Archives</span>
                <h1 className="font-display text-4xl sm:text-5xl font-bold text-text-primary">Captured Moments</h1>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {[
                  "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=600",
                  "https://images.unsplash.com/photo-1493780474015-ba834fd0ce2f?q=80&w=600",
                  "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=600",
                  "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?q=80&w=600",
                  "https://images.unsplash.com/photo-1529963183134-61a90db47eaf?q=80&w=600",
                  "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=600",
                ].map((img, i) => (
                  <div key={i} className="relative h-60 rounded-2xl overflow-hidden group">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img}
                      alt="Travel gallery"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-bg-base/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-accent" />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "contact" && (
            <motion.div
              key="contact"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="min-h-screen pt-32 pb-16 px-4 max-w-3xl mx-auto flex flex-col justify-center space-y-6 text-left"
            >
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-widest text-accent font-semibold">Get In Touch</span>
                <h1 className="font-display text-4xl sm:text-5xl font-bold text-text-primary">Plan with a Specialist</h1>
                <p className="text-text-muted text-base">Let our travel architects curate your next dream vacation.</p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Thank you! A travel curator will contact you shortly.");
                }}
                className="space-y-4 bg-bg-elevated p-8 rounded-3xl border border-white/[0.1]"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-text-muted uppercase font-semibold block mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      className="w-full bg-bg-base px-4 py-3 rounded-xl border border-white/[0.08] focus:border-accent text-sm text-text-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-text-muted uppercase font-semibold block mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="jane@example.com"
                      className="w-full bg-bg-base px-4 py-3 rounded-xl border border-white/[0.08] focus:border-accent text-sm text-text-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-text-muted uppercase font-semibold block mb-1">Desired Destination</label>
                  <input
                    type="text"
                    placeholder="e.g. Italy, Kyoto, Iceland"
                    className="w-full bg-bg-base px-4 py-3 rounded-xl border border-white/[0.08] focus:border-accent text-sm text-text-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs text-text-muted uppercase font-semibold block mb-1">Message / Requirements</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your dream trip..."
                    className="w-full bg-bg-base px-4 py-3 rounded-xl border border-white/[0.08] focus:border-accent text-sm text-text-primary focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-accent hover:bg-accent-hover text-bg-base font-bold shadow-glow-accent transition-all duration-300 hover:scale-[1.01]"
                >
                  Request Itinerary Consultation
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="w-full bg-bg-elevated/40 border-t border-white/[0.06] py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Compass className="w-6 h-6 text-accent" />
            <span className="font-display text-lg font-bold text-text-primary">Travel Discover</span>
          </div>

          <p className="text-xs text-text-muted">
            © {new Date().getFullYear()} Travel Discover Agency. Crafted with Next.js, Framer Motion & Tailwind CSS.
          </p>

          <div className="flex items-center gap-6 text-xs text-text-muted">
            <button onClick={() => setActiveTab("home")} className="hover:text-text-primary transition-colors">Home</button>
            <button onClick={() => setActiveTab("destinations")} className="hover:text-text-primary transition-colors">Destinations</button>
            <button onClick={() => setActiveTab("about")} className="hover:text-text-primary transition-colors">About</button>
            <button onClick={() => setActiveTab("contact")} className="hover:text-text-primary transition-colors">Contact</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
