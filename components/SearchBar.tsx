"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Calendar as CalendarIcon,
  Users,
  Plane,
  Building2,
  Search,
  Check,
  Loader2,
  Sparkles,
  Star,
  Clock,
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  X,
  CreditCard,
  ShieldCheck,
  Plus,
  Minus,
} from "lucide-react";
import { destinations } from "@/data/destinations";

export interface SearchBarProps {
  onClose?: () => void;
  onSearchSubmitted?: (query: {
    destination: string;
    type: string;
    dates: string;
    guests: string;
  }) => void;
}

interface MockResult {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  rating: number;
  durationOrNights: string;
  tags: string[];
  image: string;
  timeSlot?: string;
}

const MOCK_FLIGHT_RESULTS: MockResult[] = [
  {
    id: "f1",
    title: "Emirates First Class • Boeing 777",
    subtitle: "Direct Luxury Flight with Private Suite & Caviar Service",
    price: "$1,840",
    rating: 4.9,
    durationOrNights: "8h 45m (Non-stop)",
    tags: ["Direct", "First Class", "Private Suite"],
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=600",
    timeSlot: "08:30 AM → 05:15 PM",
  },
  {
    id: "f2",
    title: "Air France Premiere • A350-900",
    subtitle: "Michelin-curated gastronomy & lie-flat sky bed",
    price: "$1,490",
    rating: 4.8,
    durationOrNights: "9h 10m (1 Stop)",
    tags: ["Sky Bed", "VIP Lounge", "Fast Track"],
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=600",
    timeSlot: "11:15 AM → 08:25 PM",
  },
  {
    id: "f3",
    title: "Qatar Airways Qsuite • A380",
    subtitle: "World's Best Business Class with double bed suite",
    price: "$1,620",
    rating: 5.0,
    durationOrNights: "10h 05m (Non-stop)",
    tags: ["Qsuite", "Chauffeur", "Ultra Quiet"],
    image: "https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?q=80&w=600",
    timeSlot: "02:40 PM → 11:45 PM",
  },
];

const MOCK_HOTEL_RESULTS: MockResult[] = [
  {
    id: "h1",
    title: "Belmond Grand Panoramic Villa",
    subtitle: "Private Infinity Pool with Cliffside Ocean Horizons",
    price: "$890 / night",
    rating: 4.98,
    durationOrNights: "Luxury Suite",
    tags: ["Sea View", "Butler Service", "Spa Included"],
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=600",
    timeSlot: "Check-in: 03:00 PM • Free Cancellation",
  },
  {
    id: "h2",
    title: "Aman Heritage Zen Sanctuary",
    subtitle: "Traditional Onsen & Forest Garden Villa Pavilion",
    price: "$1,120 / night",
    rating: 5.0,
    durationOrNights: "Imperial Villa",
    tags: ["Thermal Springs", "Michelin Dining", "Private Tea House"],
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=600",
    timeSlot: "Check-in: 02:00 PM • VIP Transfer",
  },
  {
    id: "h3",
    title: "The Retreat Geothermal Spa Suite",
    subtitle: "Built directly into volcanic lava with private lagoon access",
    price: "$950 / night",
    rating: 4.95,
    durationOrNights: "Lagoon View",
    tags: ["Private Lagoon", "Mineral Spa", "Aurora Viewpoint"],
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=600",
    timeSlot: "Check-in: 03:00 PM • Northern Lights Alarm",
  },
];

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const DAYS_OF_WEEK = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export const SearchBar: React.FC<SearchBarProps> = ({
  onSearchSubmitted,
}) => {
  const [activeType, setActiveType] = useState<"flights" | "hotels">("flights");

  // Destination State & Dropdown
  const [selectedDestinationCountry, setSelectedDestinationCountry] = useState<string>("Italy");
  const [selectedLandmarkName, setSelectedLandmarkName] = useState<string>("Colosseum");
  const [showDestDropdown, setShowDestDropdown] = useState(false);

  // Date Selection State (Start Date & End Date)
  const [startDate, setStartDate] = useState<Date | null>(new Date(2026, 9, 12)); // Oct 12, 2026
  const [endDate, setEndDate] = useState<Date | null>(new Date(2026, 9, 20));     // Oct 20, 2026
  const [hoverDate, setHoverDate] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);

  // Calendar Base Month (Current and Next month)
  const [currentMonthDate, setCurrentMonthDate] = useState<Date>(new Date(2026, 9, 1)); // October 2026

  // Guests State & Dropdown
  const [adultsCount, setAdultsCount] = useState<number>(2);
  const [childrenCount, setChildrenCount] = useState<number>(0);
  const [showGuestsDropdown, setShowGuestsDropdown] = useState(false);

  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [searchResults, setSearchResults] = useState<MockResult[] | null>(null);
  const [bookedItem, setBookedItem] = useState<MockResult | null>(null);

  // Format Guests Display
  const formatGuestsDisplay = () => {
    const total = adultsCount + childrenCount;
    if (total === 1) return "1 Solo Traveler";
    if (childrenCount > 0) return `${adultsCount} Adults, ${childrenCount} Children`;
    return `${adultsCount} Travelers`;
  };

  // Next Month Date Object
  const nextMonthDate = new Date(
    currentMonthDate.getFullYear(),
    currentMonthDate.getMonth() + 1,
    1
  );

  // Navigate months
  const handlePrevMonth = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentMonthDate(
      new Date(currentMonthDate.getFullYear(), currentMonthDate.getMonth() - 1, 1)
    );
  };

  const handleNextMonth = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentMonthDate(
      new Date(currentMonthDate.getFullYear(), currentMonthDate.getMonth() + 1, 1)
    );
  };

  // Helper to compare dates ignoring hours
  const isSameDay = (d1: Date | null, d2: Date | null) => {
    if (!d1 || !d2) return false;
    return (
      d1.getFullYear() === d2.getFullYear() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getDate() === d2.getDate()
    );
  };

  const isBetweenDates = (date: Date, start: Date | null, end: Date | null) => {
    if (!start || !end) return false;
    const time = date.getTime();
    const startTime = new Date(start.getFullYear(), start.getMonth(), start.getDate()).getTime();
    const endTime = new Date(end.getFullYear(), end.getMonth(), end.getDate()).getTime();
    return time > startTime && time < endTime;
  };

  // Date selection logic
  const handleDayClick = (dayDate: Date) => {
    if (!startDate || (startDate && endDate)) {
      setStartDate(dayDate);
      setEndDate(null);
    } else if (startDate && !endDate) {
      if (dayDate.getTime() < startDate.getTime()) {
        setStartDate(dayDate);
        setEndDate(null);
      } else {
        setEndDate(dayDate);
      }
    }
  };

  // Format active dates range string
  const formatDisplayDates = () => {
    if (!startDate) return "Select Travel Dates";
    const startStr = `${MONTH_NAMES[startDate.getMonth()].slice(0, 3)} ${startDate.getDate()}`;
    if (!endDate) return `${startStr} → Select Return`;
    const endStr = `${MONTH_NAMES[endDate.getMonth()].slice(0, 3)} ${endDate.getDate()}`;
    const nights = Math.max(1, Math.round((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)));
    return `${startStr} - ${endStr} (${nights} nights)`;
  };

  // Render Calendar Month Grid
  const renderMonthCalendar = (monthDate: Date) => {
    const year = monthDate.getFullYear();
    const month = monthDate.getMonth();
    const firstDayIndex = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    const daysArray: (Date | null)[] = [];
    for (let i = 0; i < firstDayIndex; i++) {
      daysArray.push(null);
    }
    for (let d = 1; d <= totalDays; d++) {
      daysArray.push(new Date(year, month, d));
    }

    return (
      <div className="flex-1 min-w-[260px]">
        <div className="text-center font-bold text-sm text-text-primary mb-3">
          {MONTH_NAMES[month]} {year}
        </div>

        {/* Days of week header */}
        <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-semibold text-text-muted uppercase mb-1">
          {DAYS_OF_WEEK.map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>

        {/* Days grid */}
        <div className="grid grid-cols-7 gap-1 text-center">
          {daysArray.map((dayDate, idx) => {
            if (!dayDate) {
              return <div key={`empty-${idx}`} className="h-8 w-8" />;
            }

            const isStart = isSameDay(dayDate, startDate);
            const isEnd = isSameDay(dayDate, endDate);
            const isInRange = isBetweenDates(dayDate, startDate, endDate || hoverDate);

            return (
              <button
                key={dayDate.toISOString()}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDayClick(dayDate);
                }}
                onMouseEnter={() => !endDate && setHoverDate(dayDate)}
                className={`h-8 w-8 rounded-xs text-xs font-semibold flex items-center justify-center transition-all duration-150 ${
                  isStart || isEnd
                    ? "bg-[#fd9029] text-bg-base font-bold shadow-glow-accent scale-105 z-10"
                    : isInRange
                    ? "bg-[#fd9029]/25 text-[#fd9029] font-bold"
                    : "text-text-primary hover:bg-bg-elevated hover:text-accent"
                }`}
              >
                {dayDate.getDate()}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;

    setStatus("loading");
    setSearchResults(null);
    setShowDatePicker(false);
    setShowDestDropdown(false);
    setShowGuestsDropdown(false);

    setTimeout(() => {
      setStatus("success");
      const results = activeType === "flights" ? MOCK_FLIGHT_RESULTS : MOCK_HOTEL_RESULTS;
      setSearchResults(results);

      setTimeout(() => {
        setStatus("idle");
        if (onSearchSubmitted) {
          onSearchSubmitted({
            destination: `${selectedDestinationCountry} (${selectedLandmarkName})`,
            type: activeType,
            dates: formatDisplayDates(),
            guests: formatGuestsDisplay(),
          });
        }
      }, 700);
    }, 900);
  };

  // Stagger container animation
  const containerVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.08,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-4xl mx-auto bg-bg-elevated/90 backdrop-blur-xl border border-black/12 rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-2xl space-y-6 relative z-30"
    >
      {/* Flight / Hotel Toggle */}
      <motion.div
        variants={itemVariants}
        className="flex items-center justify-between gap-4 pb-4 border-b border-white/[0.08]"
      >
        <div className="flex items-center gap-1.5 p-1 bg-bg-base/70 rounded-xs sm:rounded-sm border border-white/[0.06]">
          <button
            type="button"
            onClick={() => {
              setActiveType("flights");
              if (searchResults) setSearchResults(MOCK_FLIGHT_RESULTS);
            }}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xs text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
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
            onClick={() => {
              setActiveType("hotels");
              if (searchResults) setSearchResults(MOCK_HOTEL_RESULTS);
            }}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xs text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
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
          {/* ============================================================ */}
          {/* 1. DESTINATION DROPDOWN (9 Curated Countries)                */}
          {/* ============================================================ */}
          <motion.div
            variants={itemVariants}
            className="relative flex flex-col gap-1.5 bg-bg-base/60 p-3 rounded-xs sm:rounded-sm border border-black/12 focus-within:border-accent transition-all cursor-pointer"
            onClick={() => {
              setShowDestDropdown(!showDestDropdown);
              setShowDatePicker(false);
              setShowGuestsDropdown(false);
            }}
          >
            <label className="text-[11px] font-semibold text-text-muted uppercase tracking-wider flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-accent" />
                Destination
              </span>
              <ChevronDown className={`w-3 h-3 transition-transform ${showDestDropdown ? "rotate-180" : ""}`} />
            </label>
            <div className="text-text-primary text-sm font-medium truncate flex items-center justify-between">
              <span>{selectedDestinationCountry}</span>
              <span className="text-[11px] text-text-muted">{selectedLandmarkName}</span>
            </div>

            {/* Destination Dropdown Popover */}
            <AnimatePresence>
              {showDestDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  onClick={(e) => e.stopPropagation()}
                  className="absolute top-full left-0 right-0 sm:w-[340px] mt-2 p-3 bg-bg-elevated border border-black/12 rounded-xl shadow-2xl z-40 max-h-[300px] overflow-y-auto scrollbar-none space-y-1.5"
                >
                  <div className="text-xs font-semibold text-text-muted px-2 py-1 uppercase tracking-wider border-b border-border-token mb-1 flex items-center justify-between">
                    <span>9 Curated Destinations</span>
                    <button
                      type="button"
                      onClick={() => setShowDestDropdown(false)}
                      className="text-text-muted hover:text-text-primary"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {destinations.map((dest) => {
                    const isSelected = dest.country === selectedDestinationCountry;
                    return (
                      <button
                        key={dest.id}
                        type="button"
                        onClick={() => {
                          setSelectedDestinationCountry(dest.country);
                          setSelectedLandmarkName(dest.landmarks[0].name);
                          setShowDestDropdown(false);
                        }}
                        className={`w-full p-2 rounded-xs flex items-center gap-3 text-left transition-all ${
                          isSelected
                            ? "bg-accent/20 border border-accent/40 text-accent font-bold"
                            : "hover:bg-bg-base/70 text-text-primary"
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={dest.landmarks[0].image}
                          alt={dest.country}
                          className="w-10 h-10 rounded-xs object-cover border border-black/12 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-bold truncate flex items-center justify-between">
                            <span>{dest.country}</span>
                            {isSelected && <Check className="w-3.5 h-3.5 text-accent" />}
                          </div>
                          <div className="text-[11px] text-text-muted truncate">
                            {dest.landmarks[0].name} ({dest.landmarks.length} landmarks)
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* ============================================================ */}
          {/* 2. DUAL-MONTH CALENDAR DATE PICKER                           */}
          {/* ============================================================ */}
          <motion.div
            variants={itemVariants}
            className="relative flex flex-col gap-1.5 bg-bg-base/60 p-3 rounded-xs sm:rounded-sm border border-black/12 focus-within:border-accent transition-all cursor-pointer"
            onClick={() => {
              setShowDatePicker(!showDatePicker);
              setShowDestDropdown(false);
              setShowGuestsDropdown(false);
            }}
          >
            <label className="text-[11px] font-semibold text-text-muted uppercase tracking-wider flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <CalendarIcon className="w-3.5 h-3.5 text-accent" />
                Travel Dates
              </span>
              <ChevronDown className={`w-3 h-3 transition-transform ${showDatePicker ? "rotate-180" : ""}`} />
            </label>
            <div className="text-text-primary text-sm font-medium truncate">
              {formatDisplayDates()}
            </div>

            {/* Dual Calendar Popover */}
            <AnimatePresence>
              {showDatePicker && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  onClick={(e) => e.stopPropagation()}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[320px] sm:w-[620px] p-5 bg-bg-elevated text-text-primary border border-border-token rounded-xl sm:rounded-2xl shadow-2xl z-50 space-y-4 text-left backdrop-blur-xl"
                >
                  <div className="flex items-center justify-between border-b border-border-token pb-3">
                    <button
                      type="button"
                      onClick={handlePrevMonth}
                      className="w-8 h-8 rounded-xs bg-bg-base/80 border border-border-token hover:border-accent flex items-center justify-center text-text-primary hover:text-accent transition-colors"
                      aria-label="Previous month"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    <div className="text-xs font-semibold text-accent uppercase tracking-wider">
                      Select Departure & Return Range
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleNextMonth}
                        className="w-8 h-8 rounded-xs bg-bg-base/80 border border-border-token hover:border-accent flex items-center justify-center text-text-primary hover:text-accent transition-colors"
                        aria-label="Next month"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setShowDatePicker(false)}
                        className="text-text-muted hover:text-text-primary ml-2"
                        aria-label="Close date picker"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-6">
                    {renderMonthCalendar(currentMonthDate)}
                    <div className="hidden sm:block w-[1px] bg-border-token" />
                    {renderMonthCalendar(nextMonthDate)}
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-border-token text-xs">
                    <div className="text-text-muted text-center sm:text-left">
                      {startDate && endDate ? (
                        <span>
                          Selected: <strong className="text-accent">{MONTH_NAMES[startDate.getMonth()].slice(0, 3)} {startDate.getDate()}</strong> → <strong className="text-accent">{MONTH_NAMES[endDate.getMonth()].slice(0, 3)} {endDate.getDate()}</strong> ({Math.max(1, Math.round((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)))} nights)
                        </span>
                      ) : startDate ? (
                        <span>Departure selected. Click a return date.</span>
                      ) : (
                        <span>Click departure date to begin range.</span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <button
                        type="button"
                        onClick={() => {
                          setStartDate(null);
                          setEndDate(null);
                        }}
                        className="px-3 py-1.5 rounded-xs border border-border-token text-text-muted hover:text-text-primary text-xs"
                      >
                        Reset
                      </button>

                      <button
                        type="button"
                        onClick={() => setShowDatePicker(false)}
                        disabled={!startDate}
                        className="px-4 py-1.5 rounded-xs bg-accent hover:bg-accent-hover text-bg-base font-bold text-xs shadow-glow-accent disabled:opacity-50"
                      >
                        Apply Range
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* ============================================================ */}
          {/* 3. PASSENGERS / GUESTS DROPDOWN WITH COUNTERS                */}
          {/* ============================================================ */}
          <motion.div
            variants={itemVariants}
            className="relative flex flex-col gap-1.5 bg-bg-base/60 p-3 rounded-xs sm:rounded-sm border border-black/12 focus-within:border-accent transition-all cursor-pointer"
            onClick={() => {
              setShowGuestsDropdown(!showGuestsDropdown);
              setShowDestDropdown(false);
              setShowDatePicker(false);
            }}
          >
            <label className="text-[11px] font-semibold text-text-muted uppercase tracking-wider flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-accent" />
                Passengers / Guests
              </span>
              <ChevronDown className={`w-3 h-3 transition-transform ${showGuestsDropdown ? "rotate-180" : ""}`} />
            </label>
            <div className="text-text-primary text-sm font-medium truncate">
              {formatGuestsDisplay()}
            </div>

            {/* Guests Popover Counter */}
            <AnimatePresence>
              {showGuestsDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  onClick={(e) => e.stopPropagation()}
                  className="absolute top-full right-0 sm:w-[300px] mt-2 p-4 bg-bg-elevated border border-black/12 rounded-xl shadow-2xl z-40 space-y-4 text-left"
                >
                  <div className="flex items-center justify-between border-b border-border-token pb-2">
                    <span className="text-xs font-semibold text-text-primary">Select Travelers</span>
                    <button
                      type="button"
                      onClick={() => setShowGuestsDropdown(false)}
                      className="text-text-muted hover:text-text-primary"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Adults Counter */}
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-text-primary">Adults</div>
                      <div className="text-[11px] text-text-muted">Age 13+</div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setAdultsCount((prev) => Math.max(1, prev - 1))}
                        disabled={adultsCount <= 1}
                        className="w-7 h-7 rounded-xs bg-bg-base/70 border border-white/[0.1] flex items-center justify-center text-text-primary disabled:opacity-40 hover:border-accent"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-4 text-center font-bold text-sm">{adultsCount}</span>
                      <button
                        type="button"
                        onClick={() => setAdultsCount((prev) => Math.min(10, prev + 1))}
                        className="w-7 h-7 rounded-xs bg-bg-base/70 border border-white/[0.1] flex items-center justify-center text-text-primary hover:border-accent"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Children Counter */}
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-text-primary">Children</div>
                      <div className="text-[11px] text-text-muted">Ages 0 - 12</div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setChildrenCount((prev) => Math.max(0, prev - 1))}
                        disabled={childrenCount <= 0}
                        className="w-7 h-7 rounded-xs bg-bg-base/70 border border-white/[0.1] flex items-center justify-center text-text-primary disabled:opacity-40 hover:border-accent"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-4 text-center font-bold text-sm">{childrenCount}</span>
                      <button
                        type="button"
                        onClick={() => setChildrenCount((prev) => Math.min(6, prev + 1))}
                        className="w-7 h-7 rounded-xs bg-bg-base/70 border border-white/[0.1] flex items-center justify-center text-text-primary hover:border-accent"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Quick Preset Chips */}
                  <div className="pt-2 border-t border-white/[0.08] flex items-center gap-1.5 flex-wrap">
                    {[
                      { label: "1 Solo", a: 1, c: 0 },
                      { label: "2 Duo", a: 2, c: 0 },
                      { label: "Family (2+2)", a: 2, c: 2 },
                      { label: "Group (4)", a: 4, c: 0 },
                    ].map((p) => (
                      <button
                        key={p.label}
                        type="button"
                        onClick={() => {
                          setAdultsCount(p.a);
                          setChildrenCount(p.c);
                        }}
                        className="px-2 py-1 rounded-xs bg-bg-base/70 border border-white/[0.08] text-[10px] text-text-muted hover:text-accent hover:border-accent"
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>

                  {/* Apply Button */}
                  <button
                    type="button"
                    onClick={() => setShowGuestsDropdown(false)}
                    className="w-full py-2 rounded-xs bg-accent hover:bg-accent-hover text-bg-base font-bold text-xs shadow-glow-accent"
                  >
                    Confirm Guests
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Submit action */}
        <motion.div variants={itemVariants} className="flex items-center justify-between gap-4">
          <div className="text-xs text-text-muted hidden sm:block">
            {searchResults ? (
              <span>Showing <strong>{searchResults.length}</strong> live luxury options</span>
            ) : (
              <span>Instant AI search & fare simulator</span>
            )}
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className={`w-full sm:w-auto min-w-[170px] h-11 px-6 rounded-xs sm:rounded-sm font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 ${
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
                  Simulating options...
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
                  Results Found!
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

      {/* ============================================================ */}
      {/* SIMULATED SEARCH RESULTS LIST                                */}
      {/* ============================================================ */}
      <AnimatePresence>
        {searchResults && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="pt-4 border-t border-white/[0.08] space-y-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-accent uppercase tracking-widest">
                  Live Simulated Itineraries
                </span>
                <h4 className="font-display text-lg font-bold text-text-primary">
                  Top Recommended for {selectedDestinationCountry}
                </h4>
              </div>

              <button
                type="button"
                onClick={() => setSearchResults(null)}
                className="text-xs text-text-muted hover:text-text-primary underline"
              >
                Clear Results
              </button>
            </div>

            <div className="space-y-3">
              {searchResults.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1, duration: 0.4 }}
                  className="p-3 sm:p-4 rounded-xs sm:rounded-sm bg-bg-base/70 border border-black/12 hover:border-accent/40 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group"
                >
                  {/* Thumbnail and Title */}
                  <div className="flex items-center gap-3.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-16 h-16 rounded-xs object-cover border border-black/12 shrink-0 group-hover:scale-105 transition-transform"
                    />

                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-text-primary group-hover:text-accent transition-colors">
                          {item.title}
                        </span>
                        <span className="flex items-center gap-0.5 text-[11px] text-accent font-semibold">
                          <Star className="w-3 h-3 fill-accent text-accent" />
                          {item.rating}
                        </span>
                      </div>

                      <p className="text-xs text-text-muted mb-1.5">{item.subtitle}</p>

                      <div className="flex items-center gap-2 flex-wrap">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 text-[10px] uppercase font-semibold bg-bg-elevated rounded-xs border border-white/[0.08] text-text-muted"
                          >
                            {tag}
                          </span>
                        ))}
                        {item.timeSlot && (
                          <span className="text-[11px] text-accent/90 flex items-center gap-1 font-medium">
                            <Clock className="w-3 h-3" />
                            {item.timeSlot}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Price & Action */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-2 shrink-0 border-t sm:border-t-0 pt-2 sm:pt-0 border-white/[0.06]">
                    <div className="text-left sm:text-right">
                      <span className="text-[10px] text-text-muted block uppercase">Best Rate</span>
                      <span className="font-display text-lg font-bold text-accent">{item.price}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setBookedItem(item)}
                      className="px-4 py-2 rounded-xs bg-accent/20 hover:bg-accent text-accent hover:text-bg-base border border-accent/40 text-xs font-bold transition-all flex items-center gap-1.5 active:scale-95 shadow-sm"
                    >
                      <span>Reserve</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Simulated Booking Modal Confirmation */}
      <AnimatePresence>
        {bookedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0E11]/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="w-full max-w-md bg-bg-elevated border border-black/12 rounded-2xl p-6 shadow-2xl space-y-4 text-left"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                <div className="flex items-center gap-2 text-accent">
                  <ShieldCheck className="w-5 h-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Simulated Reservation</span>
                </div>
                <button
                  type="button"
                  onClick={() => setBookedItem(null)}
                  className="text-text-muted hover:text-text-primary"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div>
                <h3 className="font-display text-xl font-bold text-text-primary">{bookedItem.title}</h3>
                <p className="text-xs text-text-muted mt-1">{bookedItem.subtitle}</p>
              </div>

              <div className="p-3.5 bg-bg-base/70 rounded-xs border border-black/12 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-text-muted">Destination:</span>
                  <span className="font-semibold text-text-primary">{selectedDestinationCountry} ({selectedLandmarkName})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Dates:</span>
                  <span className="font-semibold text-text-primary">{formatDisplayDates()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Travelers:</span>
                  <span className="font-semibold text-text-primary">{formatGuestsDisplay()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Total Rate:</span>
                  <span className="font-bold text-accent">{bookedItem.price}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setBookedItem(null)}
                  className="flex-1 py-2.5 rounded-xs border border-white/[0.1] text-xs font-semibold text-text-muted hover:text-text-primary"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    alert(`Reservation for "${bookedItem.title}" simulated successfully!`);
                    setBookedItem(null);
                  }}
                  className="flex-1 py-2.5 rounded-xs bg-accent hover:bg-accent-hover text-bg-base text-xs font-bold shadow-glow-accent flex items-center justify-center gap-1.5"
                >
                  <CreditCard className="w-3.5 h-3.5" />
                  Confirm Booking
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default SearchBar;
