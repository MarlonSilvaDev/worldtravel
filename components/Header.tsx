"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Compass, Menu, X, Globe, Sun, Moon } from "lucide-react";

export interface HeaderProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onSearchClick?: () => void;
}

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "destinations", label: "Destinations" },
  { id: "blog", label: "Blog" },
  { id: "about", label: "About" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact us" },
];

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onTabChange,
  onSearchClick,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  // Sync theme with document class and localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("wt_theme") as "dark" | "light" | null;
    if (savedTheme) {
      setTheme(savedTheme);
      if (savedTheme === "light") {
        document.documentElement.classList.add("light");
      } else {
        document.documentElement.classList.remove("light");
      }
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("wt_theme", nextTheme);
    if (nextTheme === "light") {
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-bg-base/80 backdrop-blur-md border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => onTabChange("home")}
          className="flex items-center gap-3 group text-left focus:outline-none focus:ring-2 focus:ring-accent rounded-md p-1"
        >
          <div className="w-10 h-10 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center text-accent group-hover:scale-105 group-hover:bg-accent group-hover:text-bg-base transition-all duration-300">
            <Compass className="w-5 h-5 transition-transform duration-500 group-hover:rotate-45" />
          </div>
          <div>
            <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-text-primary block leading-none">
              Travel Discover
            </span>
            <span className="text-[10px] tracking-widest uppercase text-accent font-semibold">
              Curated Luxury
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-bg-elevated/80 p-1.5 rounded-full border border-white/[0.08] backdrop-blur-md">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isActive
                    ? "text-bg-base font-semibold"
                    : "text-text-muted hover:text-text-primary"
                }`}
              >
                {/* Active pill background transition */}
                {isActive && (
                  <motion.div
                    layoutId="active-pill"
                    className="absolute inset-0 bg-accent rounded-full shadow-glow-accent"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Action icons */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Theme Toggle Button (Light / Dark) */}
          <button
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="w-10 h-10 rounded-full bg-bg-elevated/80 border border-white/[0.08] hover:border-accent/50 flex items-center justify-center text-text-primary hover:text-accent transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent relative overflow-hidden"
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === "dark" ? (
                <motion.div
                  key="moon"
                  initial={{ rotate: -90, scale: 0, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 90, scale: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <Sun className="w-4 h-4 text-accent" />
                </motion.div>
              ) : (
                <motion.div
                  key="sun"
                  initial={{ rotate: 90, scale: 0, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: -90, scale: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <Moon className="w-4 h-4 text-accent" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>

          {/* Search Button */}
          <button
            onClick={onSearchClick}
            aria-label="Search flights & hotels"
            className="w-10 h-10 rounded-full bg-bg-elevated/80 border border-white/[0.08] hover:border-accent/40 flex items-center justify-center text-text-primary hover:text-accent transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Explore Button */}
          <button
            onClick={() => onTabChange("destinations")}
            className="hidden sm:flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-bg-base bg-accent hover:bg-accent-hover rounded-full shadow-glow-accent transition-all duration-200 hover:scale-105 active:scale-95"
          >
            <Globe className="w-3.5 h-3.5" />
            Explore
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-10 h-10 rounded-full bg-bg-elevated border border-white/[0.08] flex items-center justify-center text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-bg-elevated/95 border-b border-white/[0.08] px-4 py-6 backdrop-blur-xl"
        >
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onTabChange(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`px-4 py-3 rounded-lg text-left text-base font-medium transition-colors ${
                  activeTab === item.id
                    ? "bg-accent text-bg-base font-bold"
                    : "text-text-muted hover:text-text-primary hover:bg-white/[0.04]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </header>
  );
};

export default Header;
