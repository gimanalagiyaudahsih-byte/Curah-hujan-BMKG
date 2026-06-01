import React, { useState, useEffect } from "react";
import { PROVINCES } from "./data";
import { ProvinceData } from "./types";
import MapIndonesia from "./components/MapIndonesia";
import SeasonalChart from "./components/SeasonalChart";
import AgriCalculator from "./components/AgriCalculator";

import {
  CloudRain,
  Search,
  Filter,
  ArrowUpDown,
  Sun,
  CloudLightning,
  Globe,
  Info,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  MapPin,
  Calendar,
  AlertTriangle,
  ChevronDown,
  Check,
  X,
  BookOpen
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [selectedProvince, setSelectedProvince] = useState<ProvinceData | null>(PROVINCES[1]); // Default Jabar
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIslandFilter, setSelectedIslandFilter] = useState("all");
  const [sortBy, setSortBy] = useState<"rainfall-desc" | "rainfall-asc" | "name-asc" | "days-desc">("rainfall-desc");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [photoError, setPhotoError] = useState(false);

  React.useEffect(() => {
    setPhotoError(false);
  }, [selectedProvince]);
  
  // Quick stats computed locally
  const avgNationalRainfall = 2702;
  const countHighRainfall = PROVINCES.filter(p => p.rainfall > 3000).length;

  // Filter & Sort list
  const filteredProvinces = PROVINCES.filter((prov) => {
    const matchesSearch = prov.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          prov.capital.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesIsland = selectedIslandFilter === "all" || prov.island === selectedIslandFilter;
    return matchesSearch && matchesIsland;
  }).sort((a, b) => {
    if (sortBy === "rainfall-desc") return b.rainfall - a.rainfall;
    if (sortBy === "rainfall-asc") return a.rainfall - b.rainfall;
    if (sortBy === "name-asc") return a.name.localeCompare(b.name);
    if (sortBy === "days-desc") return b.rainyDays - a.rainyDays;
    return 0;
  });

  const handleIslandTabChange = (island: string) => {
    setSelectedIslandFilter(island);
  };

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 90; // account for sticky header height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-[#b8c2cc] via-[#dce2e9] to-[#edf1f5] text-slate-800 font-sans selection:bg-blue-600/20 selection:text-blue-800 relative overflow-hidden">
      
      {/* High-Fidelity 3D Glass Ambient Scene matching the reference photo exactly */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
        {/* Full-bleed flowing Iridescent Hero Background with smooth radial-gradient masking */}
        <div className="absolute top-0 left-0 w-full h-[650px] md:h-[780px] overflow-hidden">
          <img 
            src="/src/assets/images/finance_holographic_bg_1779862634021.png" 
            alt="Meteorological Iridescent Holographic Background" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-85 object-center"
          />
          {/* Top, Bottom, and Side Fades to blend the background seamlessly into the page background */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#edf1f5] pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#edf1f5]/85 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-[#b8c2cc]/85 pointer-events-none" />
          {/* Radial gradient mask overlay to give it a soft, vignette-like cloud flow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,#edf1f5_100%)] opacity-95 pointer-events-none" />
        </div>

        {/* Colorful lighting & lens flare shines refracting onto glass sheets */}
        <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] rainbow-light-leak opacity-90" />
        <div className="absolute top-[8%] left-[20%] w-[75%] h-[550px] light-shine-beam -rotate-12 opacity-80" />
        <div className="absolute top-[30%] right-[3%] w-[60%] h-[350px] light-shine-beam -rotate-45 opacity-50" />
        
        {/* Floating Gloss Spheres and Glass Panels from the reference picture */}
        {/* Central glowing glass sphere with nested blue-indigo core */}
        <div className="absolute top-[16%] right-[8%] w-[260px] h-[260px] md:w-[360px] md:h-[360px] rounded-full glass-sphere-glowing z-0 animate-pulse" style={{ animationDuration: "14s" }} />
        
        {/* Secondary floating glass disks/circles overlapping the scene */}
        <div className="absolute top-[10%] right-[34%] w-[190px] h-[190px] md:w-[250px] md:h-[250px] rounded-full bg-white/10 border border-white/65 backdrop-blur-sm shadow-[inset_4px_4px_12px_rgba(255,255,255,0.7),_0_12px_28px_rgba(0,0,0,0.04)] transform -rotate-[20deg]" />
        <div className="absolute top-[42%] right-[25%] w-[130px] h-[130px] md:w-[170px] md:h-[170px] rounded-full bg-white/15 border border-white/60 backdrop-blur-md shadow-[inset_3px_3px_8px_rgba(255,255,255,0.8),_0_8px_20px_rgba(0,0,0,0.03)]" />
        
        {/* Glass rings & bubbles as seen on left and bottom */}
        <div className="absolute top-[32%] left-[24%] w-[70px] h-[70px] rounded-full glass-ring" />
        <div className="absolute bottom-[30%] left-[6%] w-[110px] h-[110px] rounded-full bg-white/10 border border-white/45 backdrop-blur-[4px] shadow-[inset_2px_2px_6px_rgba(255,255,255,0.5)]" />
        <div className="absolute bottom-[8%] right-[14%] w-[160px] h-[160px] md:w-[230px] md:h-[230px] rounded-full glass-sphere-glowing opacity-90" />
        <div className="absolute top-[4%] left-[42%] w-[90px] h-[90px] rounded-full bg-gradient-to-tr from-slate-200/40 to-white/70 border border-white/80 shadow-md backdrop-blur-sm" />
        <div className="absolute top-[40%] left-[3%] w-[200px] h-[200px] rounded-full bg-white/5 border border-white/35 shadow-sm backdrop-blur-[2px]" />
      </div>
      
      {/* Floating Header Navigation Bar */}
      <motion.nav 
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="sticky top-0 z-50 glass-panel bg-white/35 backdrop-blur-xl px-4 sm:px-6 md:px-8 py-4 border-b border-white/50"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo Brand Title */}
          <div className="flex items-center gap-3">
            <div className="p-2 w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-650 rounded-xl flex items-center justify-center text-white shadow-md shadow-blue-500/20">
              <CloudRain className="w-5.5 h-5.5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif font-extrabold text-lg tracking-wide text-slate-900">
                  Data Curah Hujan
                </span>
                <span className="text-[10px] font-mono font-bold bg-blue-600/10 border border-blue-600/20 text-blue-700 px-1.5 py-0.5 rounded-full uppercase">
                  BMKG & WB
                </span>
              </div>
              <span className="text-[10px] text-slate-500 font-mono tracking-wider block">
                INDONESIAN RAINFALL MONITOR
              </span>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="hidden md:flex items-center gap-6 text-sm font-semibold">
            <a 
              href="#overview" 
              onClick={(e) => handleScrollTo(e, "overview")}
              className="text-slate-650 hover:text-blue-700 transition-all duration-300 hover:scale-[1.03] active:scale-95"
            >
              Beranda
            </a>
            <a 
              href="#seasonal" 
              onClick={(e) => handleScrollTo(e, "seasonal")}
              className="text-slate-650 hover:text-blue-700 transition-all duration-300 hover:scale-[1.03] active:scale-95"
            >
              Pola Bulanan
            </a>
            <a 
              href="#map" 
              onClick={(e) => handleScrollTo(e, "map")}
              className="text-slate-650 hover:text-blue-700 transition-all duration-300 hover:scale-[1.03] active:scale-95"
            >
              Peta Interaktif
            </a>
            <a 
              href="#wilayah" 
              onClick={(e) => handleScrollTo(e, "wilayah")}
              className="text-slate-650 hover:text-blue-700 transition-all duration-300 hover:scale-[1.03] active:scale-95"
            >
              Per Wilayah
            </a>
            <a 
              href="#kalkulator-tani" 
              onClick={(e) => handleScrollTo(e, "kalkulator-tani")}
              className="text-slate-650 hover:text-emerald-700 transition-all duration-300 hover:scale-[1.03] active:scale-95 flex items-center gap-1.5 bg-emerald-600/10 border border-emerald-500/20 text-emerald-700 px-3 py-1 rounded-full shadow-sm"
            >
              Simulator Tani
            </a>
          </div>

          {/* User Email Sign in Status Indicator */}
          <div className="flex items-center gap-3">
            <span className="hidden lg:inline text-xs font-mono text-slate-500 border-r border-slate-300 pr-3">
              2026-05-27
            </span>
            <div className="text-xs bg-white/40 border border-white/80 px-3 py-1.5 rounded-xl font-mono text-slate-700 shadow-sm hidden sm:block">
              dylantresna31@gmail.com
            </div>
            <div className="text-xs bg-white/40 border border-white/80 p-2.5 rounded-xl font-mono text-slate-700 shadow-sm sm:hidden font-bold" title="dylantresna31@gmail.com">
              DT
            </div>
          </div>

        </div>
      </motion.nav>

      {/* Hero Section Container */}
      <header className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pt-16 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[580px] z-10">
        
        {/* Dynamic Vertical Dot Indicators on Left Margin - exactly like the uploaded image */}
        <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-3.5 z-20">
          <span className="w-2 h-2 rounded-full bg-slate-900 shadow-[0_0_8px_rgba(15,23,42,0.15)]" />
          <span className="w-1.5 h-1.5 rounded-full bg-slate-900/35" />
          <span className="w-1.5 h-1.5 rounded-full bg-slate-900/20" />
          <span className="w-1.5 h-1.5 rounded-full bg-slate-900/10" />
          <span className="w-1.5 h-1.5 rounded-full bg-slate-900/10" />
        </div>

        {/* Minimalist '01' chapter marker - exactly like bottom-left of the uploaded image */}
        <div className="absolute left-6 bottom-4 hidden xl:block text-slate-900/35 text-4xl font-light tracking-wide select-none font-sans drop-shadow-[0_1px_0_rgba(255,255,255,0.8)]">
          01
        </div>

        {/* Left Column: Premium Text Alignment & Call-to-Action Buttons */}
        <div className="lg:col-span-6 flex flex-col items-start text-left space-y-6 md:space-y-8 z-10 pl-0 xl:pl-8">
          
          <div className="space-y-4">
            <span className="text-[11px] font-sans font-extrabold text-slate-500 uppercase tracking-[0.22em] block drop-shadow-[0_0.5px_0_rgba(255,255,255,0.7)]">
              PRESTASI AGROKLIMATOLOGI
            </span>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-sans font-bold text-slate-950 tracking-tight leading-[1.1]">
              Curah Hujan — <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-slate-800 to-slate-700">Data Nusantara.</span>
            </h1>
          </div>

          <p className="text-slate-600 text-sm md:text-base leading-relaxed max-w-md font-sans">
            Visualisasi data curah hujan tahunan 38 provinsi di Indonesia secara real-time. Membantu penentuan musim tanam dan meningkatkan ketahanan pangan nasional.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            {/* Pill button exactly like 'JOIN US' in the uploaded image */}
            <a
              href="#map"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-white text-slate-950 text-xs font-bold uppercase tracking-widest rounded-full shadow-[0_12px_36px_rgba(31,41,55,0.08),0_1px_2px_rgba(255,255,255,0.95)] border border-white hover:translate-y-[-2.5px] hover:shadow-[0_16px_44px_rgba(31,41,55,0.12)] active:translate-y-0 transition-all duration-300 ease-out cursor-pointer"
            >
              Mulai Eksplorasi
            </a>

            <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-500 bg-white/45 px-3.5 py-2 rounded-full border border-white/50 shadow-sm">
              <span>Sumber:</span>
              <strong className="text-slate-800 font-extrabold uppercase">BMKG & WB</strong>
            </div>
          </div>

        </div>

        {/* Right Column: Stunning Iridescent Meteorological Weather Chamber */}
        <div className="lg:col-span-6 flex items-center justify-center relative w-full h-[360px] sm:h-[450px]">

          {/* Fluid Iridescent organic background pools & concentric glistening ripples behind the sphere flowing borderless */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 overflow-hidden">
            <div className="absolute w-[600px] h-[600px] rounded-full iridescent-light-pool opacity-80" />
            
            {/* Concentric expanding warm/cool colored ripple rings EXACTLY like the mockup */}
            <div className="absolute w-[490px] h-[490px] rounded-full iridescent-ripple-ring animate-ripple-slow opacity-60" />
            <div className="absolute w-[370px] h-[370px] rounded-full iridescent-ripple-ring animate-ripple-medium opacity-70" style={{ animationDelay: '2.5s' }} />
            <div className="absolute w-[250px] h-[250px] rounded-full iridescent-ripple-ring animate-ripple-slow opacity-60" style={{ animationDelay: '4.8s' }} />
          </div>

          {/* Circular atmosphere radar echoes */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
            <div className="w-[300px] h-[300px] md:w-[380px] md:h-[380px] border border-white/50 rounded-full animate-spin" style={{ animationDuration: '32s' }} />
            <div className="absolute w-[220px] h-[220px] md:w-[280px] md:h-[280px] border border-white/35 rounded-full border-dashed animate-spin" style={{ animationDuration: '18s', animationDirection: 'reverse' }} />
          </div>

          {/* Gorgeous Iridescent Central Glass Dome Sphere holding rainfall bubbles */}
          <div className="relative w-[220px] h-[220px] md:w-[290px] md:h-[290px] rounded-full glass-sphere-glowing flex items-center justify-center p-6 shadow-[inset_12px_12px_45px_rgba(255,255,255,0.95),_0_24px_56px_rgba(15,23,42,0.08)] z-20">
            
            {/* Soft reflecting sunlight sparkle inside */}
            <div className="absolute top-10 right-10 w-24 h-24 bg-white/30 rounded-full blur-xl pointer-events-none" />

            {/* Deluxe High-Contrast Multi-Spectrum Refraction Glistening Leak overlay */}
            <div className="absolute inset-0 rainbow-light-leak opacity-95 mix-blend-color-dodge pointer-events-none animate-pulse" style={{ animationDuration: '4s' }} />
            <div className="internal-glow-highlight" />

            {/* Rising Meteorological Water Bubbles as rain representations */}
            <div className="absolute bottom-8 left-[30%] w-3 h-3 bg-white/60 rounded-full border border-white/80 animate-bubble-rise-1" />
            <div className="absolute bottom-10 left-[48%] w-4 h-4 bg-white/50 rounded-full border border-white/75 animate-bubble-rise-2" />
            <div className="absolute bottom-4 left-[64%] w-2.5 h-2.5 bg-white/70 rounded-full border border-white/80 animate-bubble-rise-3" />
            <div className="absolute bottom-12 left-[20%] w-3.5 h-3.5 bg-white/55 rounded-full border border-white/70 animate-bubble-rise-4" />
            <div className="absolute bottom-6 left-[55%] w-2 h-2 bg-white/80 rounded-full border border-white/90 animate-bubble-rise-1" style={{ animationDelay: '0.9s' }} />

            {/* Micro holographic weather-radar indicator center target with glass overlay */}
            <div className="relative z-10 p-4 rounded-2xl bg-white/45 border border-white/85 backdrop-blur-md shadow-[0_8px_24px_rgba(31,41,55,0.06)] max-w-[140px] text-center">
              <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest block">RADAR</span>
              <span className="text-xl font-mono font-bold text-slate-900 tracking-tight block">2.702</span>
              <span className="text-[9px] font-mono text-slate-600 block">mm/th Rerata</span>
            </div>

          </div>

          {/* Floating Orbiting Tiny Bubbles */}
          <div className="absolute top-12 left-16 w-8 h-8 rounded-full bg-white/25 border border-white/70 backdrop-blur-sm shadow-md animate-bounce z-25" style={{ animationDuration: '6s' }} />
          <div className="absolute bottom-10 right-12 w-14 h-14 rounded-full bg-white/15 border border-white/60 backdrop-blur-md shadow-lg animate-bounce z-25" style={{ animationDuration: '8s', animationDelay: '1.5s' }} />

        </div>

      </header>

      {/* Main Container Core Sections Wrapper */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pb-24 space-y-12 relative z-10">
        
        {/* SECTION 1: OVERVIEW CARD GRID */}
        <section id="overview" className="scroll-mt-24 space-y-6">
          <div className="border-l-4 border-blue-600 pl-4">
            <span className="text-xs font-mono text-slate-500 font-bold tracking-widest block uppercase">
              OVERVIEW
            </span>
            <h2 className="text-4xl font-serif text-slate-900 font-bold mt-1">
              Data Curah Hujan
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Card 01 */}
            <div className="group relative glass-panel p-6 rounded-2xl shadow-sm hover:translate-y-[-2px]">
              <span className="absolute top-4 right-5 text-xs font-mono font-bold text-slate-400 group-hover:text-blue-600 transition-colors">
                01
              </span>
              <div className="h-10 w-10 rounded-xl bg-blue-100/50 text-blue-600 flex items-center justify-center mb-4 border border-blue-200/40">
                <Globe className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-mono font-bold text-slate-900 tracking-tight">
                2.702 mm
              </h3>
              <p className="text-[11px] font-mono text-slate-500 uppercase tracking-widest mt-1">
                Rata-Rata Curah Hujan
              </p>
              <p className="text-xs text-slate-650 mt-2.5 leading-relaxed">
                Indonesia menerima rata-rata curah hujan kumulatif tahunan 2.702 mm, menjadikannya salah satu yang paling basah global.
              </p>
            </div>

            {/* Card 02 */}
            <div className="group relative glass-panel p-6 rounded-2xl shadow-sm hover:translate-y-[-2px]">
              <span className="absolute top-4 right-5 text-xs font-mono font-bold text-slate-400 group-hover:text-emerald-600 transition-colors">
                02
              </span>
              <div className="h-10 w-10 rounded-xl bg-emerald-100/50 text-emerald-600 flex items-center justify-center mb-4 border border-emerald-200/40">
                <CloudRain className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-mono font-bold text-slate-900 tracking-tight">
                170+ Hari
              </h3>
              <p className="text-[11px] font-mono text-slate-500 uppercase tracking-widest mt-1">
                Hari Hujan Per Tahun
              </p>
              <p className="text-xs text-slate-650 mt-2.5 leading-relaxed">
                Rata-rata frekuensi terjadinya hujan di atas permukaan tanah mencapai lebih dari 170 hari dalam siklus pertahun.
              </p>
            </div>

            {/* Card 03 */}
            <div className="group relative glass-panel p-6 rounded-2xl shadow-sm hover:translate-y-[-2px]">
              <span className="absolute top-4 right-5 text-xs font-mono font-bold text-slate-400 group-hover:text-indigo-600 transition-colors">
                03
              </span>
              <div className="h-10 w-10 rounded-xl bg-indigo-100/50 text-indigo-600 flex items-center justify-center mb-4 border border-indigo-200/40">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-mono font-bold text-slate-900 tracking-tight">
                17.000+ Pulau
              </h3>
              <p className="text-[11px] font-mono text-slate-500 uppercase tracking-widest mt-1">
                Garis Pulau Tercakup
              </p>
              <p className="text-xs text-slate-650 mt-2.5 leading-relaxed">
                Database prakiraan agroklimatologi ekuator ini mengawasi pola variabilitas cuaca melintasi kepulauan Indonesia.
              </p>
            </div>

            {/* Card 04 */}
            <div className="group relative glass-panel p-6 rounded-2xl shadow-sm hover:translate-y-[-2px]">
              <span className="absolute top-4 right-5 text-xs font-mono font-bold text-slate-400 group-hover:text-amber-600 transition-colors">
                04
              </span>
              <div className="h-10 w-10 rounded-xl bg-amber-100/50 text-amber-600 flex items-center justify-center mb-4 border border-amber-200/40">
                <Sun className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-mono font-bold text-slate-900 tracking-tight">
                3 Pola Musim
              </h3>
              <p className="text-[11px] font-mono text-slate-500 uppercase tracking-widest mt-1">
                Kategori Musiman Utama
              </p>
              <p className="text-xs text-slate-650 mt-2.5 leading-relaxed">
                Mengalami pembagian siklus musiman tropis: Musim Hujan lebat, Transisi (Pancaroba), dan Musim Kemarau.
              </p>
            </div>

          </div>
        </section>

        {/* SECTION 2: INTERACTIVE SEASONAL MONTHLY BAR CHART */}
        <section id="seasonal" className="scroll-mt-24 pt-4">
          <SeasonalChart />
        </section>

        {/* SECTION 3: INTERACTIVE VECTOR MAP & INLINE SELECTED PROVINCE INFO */}
        <section id="map" className="scroll-mt-24 pt-4 space-y-6">
          <div className="border-l-4 border-emerald-600 pl-4">
            <span className="text-xs font-mono text-slate-500 font-bold tracking-widest block uppercase">
              SEBARAN SPASIAL
            </span>
            <h2 className="text-4xl font-serif text-slate-900 font-bold mt-1">
              Peta Klimatologi & Detail Wilayah
            </h2>
            <p className="text-xs text-slate-650 mt-1">
              Pilih provinsi pada peta interaktif di bawah atau klik daftar wilayah untuk melihat data curah hujan serta kondisi agroklimatologi spesifik lokasi secara langsung.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Map Column */}
            <div className="lg:col-span-7 xl:col-span-8 glass-panel p-4 rounded-3xl border border-white/60 shadow-sm flex flex-col justify-between overflow-hidden min-h-[400px]">
              <MapIndonesia
                selectedProvince={selectedProvince}
                onSelectProvince={(prov) => {
                  setSelectedProvince(prov);
                }}
              />
            </div>

            {/* Selected Province Detail Card Panel Column */}
            <div className="lg:col-span-5 xl:col-span-4 flex flex-col justify-between glass-panel border border-white/80 rounded-3xl shadow-sm overflow-hidden text-left bg-white/70 backdrop-blur-md">
              {selectedProvince ? (
                <div className="flex flex-col h-full justify-between">
                  {/* Body stats block */}
                  <div className="p-5 flex-1 space-y-4">
                    <div className="border-b border-slate-200/65 pb-2.5">
                      <div className="flex items-center gap-1.5 mb-2">
                        <span className="text-[10px] bg-blue-600/10 text-blue-700 border border-blue-600/20 px-2.5 py-0.5 rounded-full font-mono font-bold uppercase tracking-wider">
                          {selectedProvince.island}
                        </span>
                      </div>
                      <h3 className="text-xl font-serif text-slate-900 font-bold flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                        {selectedProvince.name}
                      </h3>
                      <p className="text-[10px] text-slate-500 font-mono mt-0.5">
                        Ibu Kota: <strong className="text-slate-800 font-bold">{selectedProvince.capital}</strong>
                      </p>
                    </div>

                    {/* Stats numeric columns */}
                    <div className="grid grid-cols-2 gap-3">
                      {/* Curah Hujan */}
                      <div className="bg-slate-50/70 border border-slate-100 p-3 rounded-xl flex flex-col justify-between">
                        <span className="text-[9px] font-mono text-slate-500 uppercase font-bold tracking-wider">
                          CURAH HUJAN
                        </span>
                        <div className="mt-1.5 flex items-baseline gap-1">
                          <span className="text-lg font-mono font-extrabold text-slate-900">
                            {selectedProvince.rainfall.toLocaleString()}
                          </span>
                          <span className="text-[9px] text-slate-500 font-mono">mm/th</span>
                        </div>
                        <span className={`text-[8px] font-mono leading-none mt-2 w-fit px-1 py-0.5 rounded font-bold ${
                          selectedProvince.rainfall > 3000 ? "bg-blue-100 text-blue-700" : "bg-amber-100 text-amber-700"
                        }`}>
                          {selectedProvince.rainfall > 3000 ? "SANGAT BASAH (Af)" : "MODERAT (Am)"}
                        </span>
                      </div>

                      {/* Rainy Days */}
                      <div className="bg-slate-50/70 border border-slate-100 p-3 rounded-xl flex flex-col justify-between">
                        <span className="text-[9px] font-mono text-slate-500 uppercase font-bold tracking-wider">
                          HARI HUJAN
                        </span>
                        <div className="mt-1.5 flex items-baseline gap-1">
                          <span className="text-lg font-mono font-extrabold text-slate-900">
                            {selectedProvince.rainyDays}
                          </span>
                          <span className="text-[9px] text-slate-500 font-mono">Hari/th</span>
                        </div>
                        <span className="text-[8px] font-mono leading-none mt-2 text-slate-500 block">
                          Frekuensi terukur
                        </span>
                      </div>
                    </div>

                    {/* Peak months with blue CloudRain icon pills */}
                    <div className="space-y-1.5">
                      <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider block font-bold">
                        BULAN PUNCAK HUJAN
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {selectedProvince.peakRainyMonths.map((m) => (
                          <span
                            key={m}
                            className="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-50 border border-blue-100/30 text-blue-800 text-[10px] rounded-lg font-bold"
                          >
                            <CloudRain className="w-2.5 h-2.5 text-blue-600" />
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Summary text */}
                    <div className="space-y-1 bg-blue-50/20 border border-blue-100/30 p-3 rounded-xl">
                      <span className="flex items-center gap-1 font-mono text-[8px] text-slate-550 uppercase tracking-wider font-extrabold">
                        <BookOpen className="w-3.5 h-3.5 text-blue-500" />
                        AGROKLIMATOLOGI SINGKAT
                      </span>
                      <p className="text-[11px] text-slate-700 leading-normal font-sans">
                        {selectedProvince.description} 
                      </p>
                    </div>
                  </div>

                  {/* Actions Drawer */}
                  <div className="p-4 border-t border-slate-200/50 bg-slate-50/30 flex items-center justify-between gap-3 shrink-0">
                    <span className="text-[9px] text-slate-400 font-mono">
                      ID WILAYAH: {selectedProvince.id.toUpperCase()}
                    </span>
                    <span className="text-[9px] text-slate-400 font-mono uppercase">
                      IKLIM: {selectedProvince.climateType}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="p-8 text-center text-slate-500 my-auto">
                  Pilih wilayah pada peta untuk menampilkan foto relevan dan analisis curah hujan mendalam.
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ECO-AGRI SIMULATOR */}
        <div id="kalkulator-tani" className="scroll-mt-24 pt-4">
          <AgriCalculator
            selectedProvinceId={selectedProvince?.id}
            onSelectProvinceId={(id) => {
              const found = PROVINCES.find((p) => p.id === id);
              if (found) setSelectedProvince(found);
            }}
          />
        </div>

        {/* SECTION 4: DETAILED LIST OF RAINFALL BY PROVINCES */}
        <section id="wilayah" className="scroll-mt-24 pt-4 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-l-4 border-blue-600 pl-4">
            <div>
              <span className="text-xs font-mono text-slate-500 font-bold tracking-widest block uppercase">
                PER WILAYAH
              </span>
              <h2 className="text-4xl font-serif text-slate-900 font-bold mt-1">
                Curah Hujan Per Provinsi
              </h2>
              <p className="text-xs text-slate-650 mt-1">
                Detail records tahunan rata-rata dan pola meteorologi 38 provinsi di Indonesia.
              </p>
            </div>
            
            {/* Quick Stat Note */}
            <div className="bg-white/40 border border-white/75 p-3 rounded-xl flex items-center gap-2.5 max-w-xs self-start shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              <p className="text-[10px] text-slate-700 leading-normal">
                Ada <strong className="text-blue-700">{countHighRainfall} Provinsi</strong> dengan hujan di atas ekuivalen 3.000 mm / tahun.
              </p>
            </div>
          </div>

          {/* Search, Island Filters and Sorting bar */}
          <div className="glass-panel p-5 rounded-3xl space-y-4 shadow-sm relative z-30">
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
              
              {/* Search input field */}
              <div className="md:col-span-4 relative">
                <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari provinsi atau ibukota..."
                  className="w-full bg-white/40 border border-slate-200/60 focus:border-blue-500 text-slate-850 text-xs sm:text-sm pl-10 pr-4 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500/20"
                />
              </div>

              {/* Sorting option select dropdown */}
              <div className="md:col-span-3 relative">
                <button
                  type="button"
                  onClick={() => setIsSortOpen(!isSortOpen)}
                  className="w-full flex items-center justify-between bg-white/45 backdrop-blur-[12.5px] border border-white/70 text-slate-800 text-xs sm:text-sm px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 font-bold shadow-[inset_0_1px_3px_rgba(255,255,255,0.75),0_8px_20px_rgba(31,38,135,0.06)] hover:bg-white/60 transition-all duration-300 group cursor-pointer"
                >
                  <div className="flex items-center gap-2 text-left text-slate-850">
                    <ArrowUpDown className="w-4 h-4 text-slate-500 shrink-0" />
                    <span className="font-extrabold text-slate-900 drop-shadow-[0_0.5px_0.5px_rgba(255,255,255,0.8)]">
                      {
                        {
                          "rainfall-desc": "Curah Hujan (Tertinggi)",
                          "rainfall-asc": "Curah Hujan (Terendah)",
                          "name-asc": "Nama Provinsi (A-Z)",
                          "days-desc": "Hari Hujan Terbanyak"
                        }[sortBy]
                      }
                    </span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform duration-300 ${isSortOpen ? "rotate-180 text-blue-500" : ""}`} />
                </button>

                <AnimatePresence>
                  {isSortOpen && (
                    <>
                      {/* Background absolute click overlay target */}
                      <div className="fixed inset-0 z-40 cursor-default" onClick={() => setIsSortOpen(false)} />
                      
                      {/* Liquid Glass Dropdown content */}
                      <motion.div
                        initial={{ opacity: 0, y: 12, scale: 0.95 }}
                        animate={{ opacity: 1, y: 4, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 380, damping: 24, mass: 0.65 }}
                        className="absolute left-0 right-0 top-full mt-1.5 bg-white/75 backdrop-blur-[18px] border border-white/85 rounded-2xl shadow-[0_20px_50px_rgba(31,38,135,0.18),inset_0_1.5px_3px_rgba(255,255,255,0.85)] overflow-hidden z-50 flex flex-col p-1.5 origin-top"
                      >
                        {(
                          [
                            { value: "rainfall-desc", label: "Curah Hujan (Tertinggi)" },
                            { value: "rainfall-asc", label: "Curah Hujan (Terendah)" },
                            { value: "name-asc", label: "Nama Provinsi (A-Z)" },
                            { value: "days-desc", label: "Hari Hujan Terbanyak" },
                          ] as const
                        ).map((opt) => {
                          const isSelected = opt.value === sortBy;
                          return (
                            <button
                              type="button"
                              key={opt.value}
                              onClick={() => {
                                setSortBy(opt.value);
                                setIsSortOpen(false);
                              }}
                              className={`w-full text-left flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm transition-all duration-200 cursor-pointer ${
                                isSelected
                                  ? "bg-gradient-to-r from-blue-500/15 to-sky-500/10 border-l-[3.5px] border-blue-500 text-blue-900 font-extrabold shadow-[inset_0_1px_2px_rgba(255,255,255,0.5)] bg-sky-50/50"
                                  : "text-slate-700 hover:bg-white/50 hover:text-slate-950 font-bold border-l-[3.5px] border-transparent"
                              }`}
                            >
                              <span className="font-extrabold text-slate-800">{opt.label}</span>
                              {isSelected && <Check className="w-4 h-4 text-blue-600 shrink-0" />}
                            </button>
                          );
                        })}
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              {/* Reset to defaults button */}
              {(searchQuery !== "" || selectedIslandFilter !== "all") && (
                <button
                  onClick={() => {
                     setSearchQuery("");
                     setSelectedIslandFilter("all");
                  }}
                  className="md:col-span-2 text-xs font-mono font-bold text-red-650 hover:text-red-800 bg-red-100 hover:bg-red-200/50 border border-red-200 px-4 py-2.5 rounded-xl transition-all self-center cursor-pointer"
                >
                  Hapus Filter
                </button>
              )}

            </div>

            {/* Island Tabs Filter lists */}
            <div className="border-t border-white/40 pt-4 flex items-center gap-2 overflow-x-auto whitespace-nowrap pb-1 scrollbar select-none">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mr-2.5 flex items-center gap-1.5 shrink-0">
                <Filter className="w-3.5 h-3.5" />
                Saring Pulau:
              </span>

              {[
                { key: "all", label: "Semua Wilayah" },
                { key: "Sumatera", label: "Sumatera" },
                { key: "Jawa", label: "Jawa" },
                { key: "Kalimantan", label: "Kalimantan" },
                { key: "Sulawesi", label: "Sulawesi" },
                { key: "Kepulauan Nusa Tenggara", label: "Nusa Tenggara & Bali" },
                { key: "Kepulauan Maluku & Papua", label: "Maluku & Papua" }
              ].map((tab) => {
                const isActive = selectedIslandFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => handleIslandTabChange(tab.key)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                      isActive
                        ? "bg-blue-600 text-white shadow font-bold scale-[1.01]"
                        : "bg-white/30 border border-slate-200/50 text-slate-650 hover:bg-white/60 hover:text-slate-900"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

          </div>

          {/* Provinces Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProvinces.length === 0 ? (
              <div className="col-span-full py-16 text-center glass-panel rounded-3xl p-8">
                <Info className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                <h4 className="text-slate-800 font-bold text-lg">Pencarian Tidak Ditemukan</h4>
                <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                  Tidak ada provinsi atau ibukota yang cocok dengan kata kunci &quot;{searchQuery}&quot; pada saringan wilayah tersebut.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedIslandFilter("all");
                  }}
                  className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white rounded-xl transition-all shadow"
                >
                  Lihat Semua Wilayah
                </button>
              </div>
            ) : (
              filteredProvinces.map((prov) => {
                const isSelectedOnMap = selectedProvince?.id === prov.id;
                
                // Compare with national average for custom relative label
                const relativeDiff = prov.rainfall - avgNationalRainfall;
                const isHigherThanAvg = relativeDiff >= 0;

                return (
                  <div
                    key={prov.id}
                    onClick={() => {
                      setSelectedProvince(prov);
                      const mapSection = document.getElementById("map");
                      mapSection?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className={`cursor-pointer group text-left relative p-5 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${
                      isSelectedOnMap
                        ? "bg-white/80 border-blue-500 ring-2 ring-blue-500/15 shadow-md scale-[1.01]"
                        : "glass-panel hover:bg-white/65"
                    }`}
                  >
                    
                    {/* Upper region information */}
                    <div>
                      <div className="flex items-center justify-between gap-2.5">
                        <span className="text-[10px] bg-white/60 text-slate-600 border border-slate-200 px-2 py-0.5 rounded-full font-mono">
                          {prov.island}
                        </span>
                        
                        {/* Higher/lower than national baseline badge */}
                        <span
                          className={`text-[9px] font-mono font-bold leading-none px-1.5 py-0.5 rounded ${
                            isHigherThanAvg
                              ? "text-emerald-700 bg-emerald-100"
                              : "text-amber-700 bg-amber-100"
                          }`}
                        >
                          {isHigherThanAvg ? "DI ATAS NASIONAL" : "DI BAWAH NASIONAL"}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold font-serif text-slate-900 group-hover:text-blue-600 transition-colors mt-3">
                        {prov.name}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1 tracking-wide line-clamp-2">
                        {prov.description}
                      </p>
                    </div>

                    {/* Meteorological statistical numbers section */}
                    <div className="border-t border-slate-200/60 pt-4 mt-4 space-y-3">
                      
                      {/* Metric 01: Rainfall level */}
                      <div className="flex items-baseline justify-between select-none">
                        <span className="text-xs text-slate-500">Curah Hujan Rata-Rata:</span>
                        <div className="text-right">
                          <span className="text-base font-mono font-bold text-slate-800">
                            {prov.rainfall.toLocaleString()}
                          </span>
                          <span className="text-[10px] text-slate-500 font-mono ml-0.5">
                            mm/tahun
                          </span>
                        </div>
                      </div>

                      {/* Progress/Metric percentage bar */}
                      <div className="relative w-full h-1 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className={`absolute top-0 left-0 h-full rounded-full transition-all duration-500 ${
                            isHigherThanAvg ? "bg-blue-600" : "bg-amber-500"
                          }`}
                          style={{
                            width: `${Math.min(
                              (prov.rainfall / 4500) * 100, // scale relative to peak max
                              100
                            )}%`,
                          }}
                        />
                      </div>

                      {/* Metric 02: Rainy days per year */}
                      <div className="flex items-center justify-between select-none">
                        <span className="text-xs text-slate-500">Intensitas Frekuensi:</span>
                        <div className="text-right">
                          <span className="text-sm font-mono text-slate-700 font-semibold">
                            {prov.rainyDays}
                          </span>
                          <span className="text-[10px] text-slate-500 font-mono ml-0.5">
                            Hari Hujan / Tahun
                          </span>
                        </div>
                      </div>

                    </div>

                    {/* Small map indicator CTA at footer bottom */}
                    <div className="mt-4 pt-3 border-t border-slate-200/50 text-[10px] text-slate-500 font-mono flex items-center justify-between">
                      <span>Klasifikasi: {prov.climateType}</span>
                      <span className="font-bold text-blue-600 group-hover:underline inline-flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        Fokus Peta <ChevronRight className="w-3 h-3" />
                      </span>
                    </div>

                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* SECTION: TIM PENGEMBANG */}
        <section className="pt-12 pb-6 space-y-8 select-none">
          <div className="border-l-4 border-blue-600 pl-4">
            <span className="text-xs font-mono text-slate-500 font-bold tracking-widest block uppercase">
              KOLABORATOR PROYEK
            </span>
            <h2 className="text-3xl font-serif text-slate-900 font-bold mt-1">
              Anggota Tim & Kolaborator
            </h2>
            <p className="text-xs text-slate-650 mt-1">
              Sinergi dan pembagian kerja dalam perancangan, eksplorasi data, dan visualisasi interaktif sistem agroklimatologi ekuator.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Aprian Maulana */}
            <div className="glass-panel border border-white/80 p-6 rounded-3xl shadow-sm bg-white/60 backdrop-blur-md flex flex-col justify-between text-left hover:shadow-md transition-shadow">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-blue-50/70 flex items-center justify-center text-blue-600 mb-4 font-mono font-bold text-lg border border-blue-100/50">
                  AM
                </div>
                <h3 className="font-serif font-bold text-base text-slate-800">Aprian Maulana</h3>
                <span className="text-[10px] bg-blue-50 text-blue-700 border border-blue-200/40 px-2.5 py-0.5 rounded-full font-mono font-bold uppercase tracking-wider mt-1.5 inline-block">
                  Mencari Data
                </span>
                <p className="text-xs text-slate-500 mt-3 leading-relaxed">
                  Mengidentifikasi sumber tepercaya, mengumpulkan parameter klimatologi riil, serta memvalidasi dataset curah hujan & hari hujan tahunan 38 provinsi di Indonesia.
                </p>
              </div>
            </div>

            {/* Den Fachry Ferdiansyah */}
            <div className="glass-panel border border-white/80 p-6 rounded-3xl shadow-sm bg-white/60 backdrop-blur-md flex flex-col justify-between text-left hover:shadow-md transition-shadow">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-purple-50/70 flex items-center justify-center text-purple-600 mb-4 font-mono font-bold text-lg border border-purple-100/50">
                  DF
                </div>
                <h3 className="font-serif font-bold text-base text-slate-800">Den Fachry Ferdiansyah</h3>
                <span className="text-[10px] bg-purple-50 text-purple-700 border border-purple-200/40 px-2.5 py-0.5 rounded-full font-mono font-bold uppercase tracking-wider mt-1.5 inline-block">
                  Menentukan Tema
                </span>
                <p className="text-xs text-slate-500 mt-3 leading-relaxed">
                  Menyusun konsep dasar visual, merumuskan skema integrasi warna iridescent dengan glassmorphism, serta menyelaraskan moodboard visual bertaraf premium.
                </p>
              </div>
            </div>

            {/* Dylan Tresna Riyandi */}
            <div className="glass-panel border border-white/80 p-6 rounded-3xl shadow-sm bg-white/60 backdrop-blur-md flex flex-col justify-between text-left hover:shadow-md transition-shadow">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-pink-50/70 flex items-center justify-center text-pink-600 mb-4 font-mono font-bold text-lg border border-pink-100/50">
                  DR
                </div>
                <h3 className="font-serif font-bold text-base text-slate-800">Dylan Tresna Riyandi</h3>
                <span className="text-[10px] bg-pink-50 text-pink-700 border border-pink-200/40 px-2.5 py-0.5 rounded-full font-mono font-bold uppercase tracking-wider mt-1.5 inline-block">
                  Desain & Visualisasi
                </span>
                <p className="text-xs text-slate-500 mt-3 leading-relaxed">
                  Mentranslasikan tema ke dalam bentuk desain antarmuka, tata letak, visualisasi maps interaktif, grafik musiman, dan detail estetika halus pendukung.
                </p>
              </div>
            </div>

            {/* Raffa Fauzan Gunawan */}
            <div className="glass-panel border border-white/80 p-6 rounded-3xl shadow-sm bg-white/60 backdrop-blur-md flex flex-col justify-between text-left hover:shadow-md transition-shadow">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-50/70 flex items-center justify-center text-emerald-600 mb-4 font-mono font-bold text-lg border border-emerald-100/50">
                  RG
                </div>
                <h3 className="font-serif font-bold text-base text-slate-800">Raffa Fauzan Gunawan</h3>
                <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200/40 px-2.5 py-0.5 rounded-full font-mono font-bold uppercase tracking-wider mt-1.5 inline-block">
                  Pengembangan Teknis
                </span>
                <p className="text-xs text-slate-500 mt-3 leading-relaxed">
                  Mengonversikan desain visual menjadi struktur fungsional program, mengoptimasi linter, menyusun kalkulator kebutuhan agro-air, dan memastikan responsivitas.
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Modern designed footer bar */}
      <footer className="border-t border-white/50 glass-panel mt-16 py-12 select-none text-center relative overflow-hidden">
        
        {/* Atmosphere decoration dots */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[150px] bg-blue-400/10 rounded-full blur-[90px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10 text-slate-700">
          <div className="text-left">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="font-serif font-extrabold text-slate-800">Curah Hujan Indonesia</span>
              <span className="text-[9px] font-mono bg-white/60 border border-slate-200 text-slate-600 px-1.5 rounded">v2.5</span>
            </div>
            <p className="text-xs text-slate-600 mt-1.5 leading-normal max-w-sm mx-auto md:mx-0">
              Sistem visualisasi data metrik iklim, agroklimatologi, dan pendampingan pertanian.
            </p>
          </div>

          <div className="text-xs text-slate-500 font-mono">
            &copy; 2026 Curah Hujan Indonesia. Pengamatan Agroklimat Ekuator BMKG.
          </div>
        </div>
      </footer>
    </div>
  );
}

// ==========================================
// SCENIC CLIMATE PHOTOGRAPHY MAPPERS FOR NUSANTARA
// ==========================================

const getProvincePhotoUrl = (prov: ProvinceData) => {
  switch (prov.id) {
    // SUMATERA
    case "aceh":
      return "https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=1000&q=80"; // Masjid Raya Baiturrahman Banda Aceh
    case "sumut":
      return "https://images.unsplash.com/photo-1517088455889-bfa7b4df4191?auto=format&fit=crop&w=1000&q=80"; // Danau Toba
    case "sumbar":
      return "https://images.unsplash.com/photo-1626243171813-fdf4e4776118?auto=format&fit=crop&w=1000&q=80"; // Lembah Harau / Minang
    case "riau":
      return "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=1000&q=80"; // River / Peatland forest
    case "jambi":
      return "https://images.unsplash.com/photo-1627587178850-89196d27471d?auto=format&fit=crop&w=1000&q=80"; // Kerinci misty Pine ridges
    case "sumsel":
      return "https://images.unsplash.com/photo-1572946258905-180b0edc3e08?auto=format&fit=crop&w=1000&q=80"; // Jembatan Ampera / Musi River
    case "bengkulu":
      return "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1000&q=80"; // Rainforest / Bengkulu scenic
    case "lampung":
      return "https://images.unsplash.com/photo-1583089892943-e02e5b017b6a?auto=format&fit=crop&w=1000&q=80"; // Sanctuary tropical / elephant forest
    case "babel":
      return "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80"; // Tanjung Tinggi granite rocks Belitung
    case "kepri":
      return "https://images.unsplash.com/photo-1540206395-68808572332f?auto=format&fit=crop&w=1000&q=80"; // Riau Islands islets

    // JAWA
    case "dki":
      return "https://images.unsplash.com/photo-1555899434-94d1368aa712?auto=format&fit=crop&w=1000&q=80"; // Jakarta skyline moist dusk rain
    case "jabar":
      return "https://images.unsplash.com/photo-1562979314-ccd7434019e8?auto=format&fit=crop&w=1000&q=80"; // Tea estates Pangalengan mist
    case "banten":
      return "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80"; // Ujung Kulon pristine forest Banten
    case "jateng":
      return "https://images.unsplash.com/photo-1604999333679-b86d54738315?auto=format&fit=crop&w=1000&q=80"; // Borobudur foggy sunrise
    case "diy":
      return "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=1000&q=80"; // Prambanan Yogyakarta
    case "jatim":
      return "https://images.unsplash.com/photo-1602154663343-89fe0bf53dd0?auto=format&fit=crop&w=1000&q=80"; // Mount Bromo

    // BALI & NUSA TENGGARA
    case "bali":
      return "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80"; // Bali Ubud terraces
    case "ntb":
      return "https://images.unsplash.com/photo-1608958416713-33bc987cceb1?auto=format&fit=crop&w=1000&q=80"; // Rinjani / Lombok
    case "ntt":
      return "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1000&q=80"; // Padar Island NTT savanna hills

    // KALIMANTAN
    case "kalbar":
      return "https://images.unsplash.com/photo-1611601184146-23114f49e49a?auto=format&fit=crop&w=1000&q=80"; // River waterways
    case "kalteng":
      return "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80"; // Orangutan Tanjung Puting
    case "kalsel":
      return "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&w=1000&q=80"; // Lok Baintan Floating Market
    case "kaltim":
      return "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1000&q=80"; // Derawan lagoon
    case "kalara":
      return "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=80"; // Kayan Mentarang deep forests

    // SULAWESI
    case "sulut":
      return "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1000&q=80"; // Bunaken marine / Tomohon highlands
    case "sulteng":
      return "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80"; // Palu bay shadows / mountains
    case "sulsel":
      return "https://images.unsplash.com/photo-1625471923011-aa94e805562d?auto=format&fit=crop&w=1000&q=80"; // Rammang-Rammang Maros karts
    case "sultra":
      return "https://images.unsplash.com/photo-1546026423-cc4642628d2b?auto=format&fit=crop&w=1000&q=80"; // Wakatobi marine coral reefs
    case "gorontalo":
      return "https://images.unsplash.com/photo-1500485035595-cbe6f645feb1?auto=format&fit=crop&w=1000&q=80"; // Limboto lake calm reflection
    case "sulbar":
      return "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1000&q=80"; // Mandar coastline highlands

    // MALUKU & PAPUA
    case "maluku":
      return "https://images.unsplash.com/photo-1571401888496-e244439c059e?auto=format&fit=crop&w=1000&q=80"; // Banda Neira spicy volcanic isle
    case "malut":
      return "https://images.unsplash.com/photo-1551244072-5d12893278ab?auto=format&fit=crop&w=1000&q=80"; // Mt Gamalama Ternate spices
    case "papua_barat":
      return "https://images.unsplash.com/photo-1534067783941-51c9c23eccfd?auto=format&fit=crop&w=1000&q=80"; // Raja Ampat pristine lagoon
    case "papua":
      return "https://images.unsplash.com/photo-1598128558393-70ff21433be0?auto=format&fit=crop&w=1000&q=80"; // Lake Sentani serene waters Jayapura
    case "papua_tengah":
      return "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80"; // Snowy Jayawijaya summits Papuan highlands
    case "papua_pegunungan":
      return "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1000&q=80"; // Baliem Valley Wamena
    case "papua_barat_daya":
      return "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=1000&q=80"; // Sorong lush rain forests
    case "papua_selatan":
      return "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=1000&q=80"; // Wasur Merauke vast plains

    default:
      return "https://images.unsplash.com/photo-1486915309851-b0cc1f8a0084?auto=format&fit=crop&w=1000&q=80";
  }
};

const getPhotoDescription = (prov: ProvinceData) => {
  switch (prov.id) {
    // SUMATERA
    case "aceh":
      return "Masjid Raya Baiturrahman Banda Aceh berdiri anggun berlatarkan langit tropis hangat.";
    case "sumut":
      return "Kemegahan Danau Toba, kaldera terbesar dunia dengan lingkungan basah berhawa sejuk.";
    case "sumbar":
      return "Tebing tinggi terjal Lembah Harau Minangkabau yang basah tersiram siraman curah air.";
    case "riau":
      return "Nadi sungai berarus tenang mengairi area lahan gambut penahan air alami di Riau.";
    case "jambi":
      return "Pinus dan cemara di sekeliling kaki Gunung Kerinci penangkap uap air orografis di Jambi.";
    case "sumsel":
      return "Jembatan Ampera di atas aliran Sungai Musi yang luas menampung debit limpahan muson.";
    case "bengkulu":
      return "Rimba tropis Bengkulu pesisir Samudra Hindia dengan intensitas hujan tinggi.";
    case "lampung":
      return "Hutan konservasi Way Kambas Lampung, subur menerima monsun ekuator melimpah.";
    case "babel":
      return "Pantai berpasir putih dikitari batu granit kokoh nan artistik di Belitung.";
    case "kepri":
      return "Gugusan pulau strategis maritim Kepulauan Riau berlingkar laut pirus yang hangat.";

    // JAWA
    case "dki":
      return "Gedung-gedung Jakarta tersapu embun basah pasca guyuran hujan monsun khatulistiwa.";
    case "jabar":
      return "Hamparan teh berbukit-bukit berkabut tebal di kawasan sejuk Pangalengan, Jawa Barat.";
    case "banten":
      return "Hutan hujan rimba purba lestari di ujung barat Jawa, Taman Nasional Ujung Kulon Banten.";
    case "jateng":
      return "Candi Borobudur diselimuti kabut pagi mistis berlatarkan pegunungan subur Jawa Tengah.";
    case "diy":
      return "Candi Prambanan Yogyakarta berdiri kokoh di bawah langit biru tropis bersinar cerah.";
    case "jatim":
      return "Kawah belerang Gunung Bromo dikelilingi lautan pasir berselimut awan pagi Jawa Timur.";

    // BALI & NUSA TENGGARA
    case "bali":
      return "Terasering sawah Tegalalang Ubud, sistem subak penampung air alami nan tersohor.";
    case "ntb":
      return "Danau kawah Segara Anak di puncak Gunung Rinjani yang megah terselimuti awan NTB.";
    case "ntt":
      return "Bukit Pulau Padar NTT, sabana kering yang eksotis akibat bayang hujan Australia.";

    // KALIMANTAN
    case "kalbar":
      return "Lebar legendaris Sungai Kapuas Kalbar, urat nadi air penyuplai kelembaban tropis.";
    case "kalteng":
      return "Habitat Orangutan di Taman Nasional Tanjung Puting bersiram curah hujan basah Kalimantan.";
    case "kalsel":
      return "Suasana pasar terapung tradisional Lok Baintan Kalsel menyambut fajar berkabut pagi.";
    case "kaltim":
      return "Gugusan terumbu karang tropis eksotis di Kepulauan Derawan Kalimantan Timur.";
    case "kalara":
      return "Vegetasi rimba basah lebat di dalam kawasan Taman Nasional Kayan Mentarang Kaltara.";

    // SULAWESI
    case "sulut":
      return "Gunung Lokon Tomohon berselimut kabut tebal penyedia abu vulkanis murni tanah Sulut.";
    case "sulteng":
      return "Lembah Palu dikitari tebing bukit kapur bayang hujan yang minim curah air awan.";
    case "sulsel":
      return "Bentang alam karst Rammang-Rammang Maros Sulsel, penampung simpanan air tanah alami.";
    case "sultra":
      return "Pesona segitiga terumbu karang tropis surga bawah laut dunia di Wakatobi Sultra.";
    case "gorontalo":
      return "Tenangnya perairan Danau Limboto Gorontalo memantulkan cahaya matahari ekuator.";
    case "sulbar":
      return "Lereng bukit cengkeh dan kelapa menghadap Selat Makassar di pesisir Sulawesi Barat.";

    // MALUKU & PAPUA
    case "maluku":
      return "Pulau Gunung Api Banda Neira Maluku, saksi bisu kejayaan rempah pala Nusantara basah.";
    case "malut":
      return "Gunung Gamalama Ternate Malut penyubur perkebunan cengkeh dengan abu vulkanisnya.";
    case "papua_barat":
      return "Pesona pulau karst perairan Raja Ampat Papua Barat di bawah hangatnya pancar matahari.";
    case "papua":
      return "Tenang dan suburnya Danau Sentani Jayapura dikitari pegunungan hijau raksasa Papua.";
    case "papua_tengah":
      return "Kemegahan Puncak Jaya Pegunungan Jayawijaya dengan hiasan salju abadi khatulistiwa.";
    case "papua_pegunungan":
      return "Lembah Baliem Wamena berselimut kabut dingin pegunungan tinggi bersuhu ekstrem.";
    case "papua_barat_daya":
      return "Hutan hujan lebat pesisir Sorong penyerap tingkat penguapan laut ekuator Pasifik.";
    case "papua_selatan":
      return "Padang rumput monsunal sabana Wasur Merauke, lumbung air melimpah di Selatan Papua.";

    default:
      return "Tetesan air presipitasi hujan membasahi seluruh sela dedaunan subur tropika.";
  }
};
