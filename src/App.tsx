/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { IMAGES } from "./assets";
import { TailoringSpec, GarmentType } from "./types";
import LookbookCollections from "./components/LookbookCollections";
import AtelierPlanner from "./components/AtelierPlanner";
import AIStylistConcierge from "./components/AIStylistConcierge";
import BookingForm from "./components/BookingForm";
import { Sparkles, Phone, Mail, Award, Compass, Heart, ArrowRight, CornerRightDown, Hammer, Sun, Moon } from "lucide-react";

export default function App() {
  const [selectedGarmentType, setSelectedGarmentType] = useState<GarmentType>("bespoke_suit");
  const [activeSpecs, setActiveSpecs] = useState<TailoringSpec | null>(null);
  const [aiReferenceImage, setAiReferenceImage] = useState<string | null>(null);

  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("vs_dark_mode");
      if (saved) return saved === "true";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem("vs_dark_mode", String(newMode));
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const handleSelectColectionGarment = (category: GarmentType) => {
    setSelectedGarmentType(category);
  };

  const handleApplySpecs = (specs: TailoringSpec) => {
    setActiveSpecs(specs);
    // Smooth scroll down to appointment form after export
    const el = document.getElementById("appointments");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleClearSpecs = () => {
    setActiveSpecs(null);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#F9F7F2] text-[#1A1A1A] antialiased selection:bg-[#8B7355]/20 selection:text-[#8B7355] relative overflow-hidden">
      
      {/* EXQUISITE LUXURY TOP ANNOUNCEMENT LINE */}
      <div className="bg-[#1A1A1A] text-[10px] tracking-[0.25em] uppercase font-mono text-[#FAF7ED] py-3.5 text-center border-b border-[#D4C4B5]/20 px-4 relative z-50">
        PRESTIGE BESPOKE FIT FOR ABUJA & LAGOS • APPOINTMENT INQUIRY: 09161288183
      </div>

      {/* STICKY GLASS NAVIGATION BAR */}
      <header className="sticky top-0 z-40 bg-[#F9F7F2]/95 backdrop-blur-md border-b border-[#D4C4B5]/30 text-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo Brand Title */}
            <div className="flex flex-col">
              <span className="text-xl tracking-[0.4em] font-serif font-light text-[#1A1A1A] uppercase text-center sm:text-left transition-all duration-300">
                V.S COUTURE
              </span>
              <span className="text-[8px] font-mono tracking-[0.35em] text-[#8B7355] uppercase mt-0.5">
                SIGNATURE
              </span>
            </div>

            {/* Desktop Navigation links */}
            <nav className="hidden md:flex items-center gap-8 text-[11px] font-mono tracking-[0.18em] uppercase text-[#1A1A1A]/80 font-medium">
              <a href="#about" className="hover:text-[#8B7355] transition-colors pb-0.5 border-b border-transparent hover:border-[#8B7355]/30">Our Ethos</a>
              <a href="#collections" className="hover:text-[#8B7355] transition-colors pb-0.5 border-b border-transparent hover:border-[#8B7355]/30">Collections</a>
              <a href="#atelier-planner-section" className="hover:text-[#8B7355] transition-colors pb-0.5 border-b border-transparent hover:border-[#8B7355]/30">Atelier Drafter</a>
              <a href="#ai-stylist" className="hover:text-[#8B7355] transition-colors pb-0.5 border-b border-transparent hover:border-[#8B7355]/30">AI Advisor</a>
              <a href="#appointments" className="hover:text-[#8B7355] transition-colors pb-0.5 border-b border-transparent hover:border-[#8B7355]/30">Book Fits</a>
            </nav>

            {/* CTA reservation button */}
            <div className="flex items-center gap-4">
              <a
                id="header-nav-tel-cta"
                href="tel:09161288183"
                className="hidden lg:flex items-center gap-1.5 text-xs text-[#1A1A1A]/70 hover:text-[#1A1A1A] transition-colors border border-[#D4C4B5] rounded-full px-4 py-1.5"
              >
                <Phone size={12} className="text-[#8B7355]" />
                <span className="tracking-wide">09161288183</span>
              </a>

              {/* Exquisite Theme Switch Button */}
              <button
                id="theme-toggle-button"
                onClick={toggleDarkMode}
                className="w-10 h-10 flex items-center justify-center border border-[#D4C4B5] hover:border-[#8B7355] hover:bg-[#8B7355]/5 text-[#1A1A1A] rounded-full transition-all duration-300"
                aria-label="Toggle dark and light theme"
                title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              >
                {darkMode ? <Sun size={15} className="text-[#8B7355]" /> : <Moon size={15} className="text-[#8B7355]" />}
              </button>

              <a
                id="header-nav-btn-cta"
                href="#appointments"
                className="bg-[#1A1A1A] hover:bg-[#8B7355] text-white text-[10px] font-mono tracking-widest font-bold uppercase px-6 py-3 rounded-none transition-all duration-300 hover:shadow-lg hover:shadow-[#8B7355]/10"
              >
                Secure Slot
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* LUXURIOUS EDITORIAL HERO SECTION */}
      <section id="hero" className="relative py-16 lg:py-24 overflow-hidden bg-[#F9F7F2] border-b border-[#D4C4B5]/40">
        
        {/* Soft Background Accent Circle Grid Elements */}
        <div className="absolute top-12 right-12 w-96 h-96 border border-[#D4C4B5]/25 rounded-full pointer-events-none" />
        {/* Extreme Right Floating Aesthetic Backdrop Text */}
        <div className="hidden xl:block absolute right-[-40px] top-1/2 -translate-y-1/2 rotate-90 origin-right transition-opacity duration-500 pointer-events-none select-none z-0">
          <span className="text-[110px] leading-none font-serif opacity-[0.03] font-bold tracking-widest text-[#1A1A1A]">SIGNATURE 2026</span>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="flex flex-col lg:flex-row items-center gap-12">
            
            {/* Embedded Luxury Sidebar - Inspired by design template */}
            <div className="hidden lg:flex flex-col justify-between h-[450px] border-r border-[#1A1A1A]/10 pr-6 items-center select-none w-16 shrink-0 self-start">
              <div className="text-[9px] font-bold tracking-[0.3em] font-sans vertical-text text-[#1A1A1A]/40 uppercase">ESTABLISHED MMXXIV</div>
              <div className="flex flex-col gap-6 items-center justify-end">
                <div className="w-px h-24 bg-[#1A1A1A]/20"></div>
                <div className="text-[9px] font-bold tracking-[0.5em] font-sans vertical-text text-[#1A1A1A]">COUTURE</div>
              </div>
            </div>

            {/* Main Content Info block */}
            <div className="flex-1 space-y-8 flex flex-col justify-center text-center lg:text-left lg:pl-6">
              <div className="space-y-4">
                <span className="text-[#8B7355] font-mono text-xs tracking-[0.4em] font-bold uppercase block">
                  HAUTE STYLE ARCHITECTURE
                </span>
                <h1 className="text-5xl sm:text-7xl md:text-8xl font-serif text-[#1A1A1A] font-light leading-none tracking-tighter">
                  Elegance <br />
                  <span className="italic pl-0 lg:pl-16 font-light text-[#8B7355]">& Comfort.</span>
                </h1>
              </div>

              <div className="h-[1px] bg-[#1A1A1A]/20 w-24 mx-auto lg:mx-0" />

              <p className="text-[#1A1A1A]/80 text-[13.5px] leading-relaxed font-light max-w-md mx-auto lg:mx-0">
                At V.S Couture Signature, we formulate high-quality fashion pieces tailored with meticulous perfection—giving clients irreplaceable confidence, absolute elegance, and supreme comfort. We handwear individual stories onto fabric drapes.
              </p>

              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                <a
                  id="hero-btn-draft-tailor"
                  href="#atelier-planner-section"
                  className="px-8 py-4 bg-[#1A1A1A] text-[#F9F7F2] hover:bg-[#8B7355] font-bold uppercase tracking-[0.25em] text-[10px] transition-all duration-300 text-center flex items-center justify-center gap-2 group"
                >
                  Draft Pattern <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  id="hero-btn-showroom"
                  href="#appointments"
                  className="px-8 py-4 border border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white font-bold uppercase tracking-[0.25em] text-[10px] transition-all duration-300 text-center bg-transparent"
                >
                  Book Consultation
                </a>
              </div>

              {/* Contact mini header */}
              <div className="pt-6 border-t border-[#D4C4B5]/40 flex flex-wrap justify-center lg:justify-start gap-x-8 gap-y-2 text-xs font-mono text-[#1A1A1A]/50">
                <div className="flex items-center gap-1.5">
                  <Phone size={12} className="text-[#8B7355]" />
                  <span>+234 916 128 8183</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Mail size={12} className="text-[#8B7355]" />
                  <span>info@vscouturesignature.com</span>
                </div>
              </div>
            </div>

            {/* Right Side: Editorial Oval Frame Visual */}
            <div className="lg:w-[380px] shrink-0 relative flex justify-center items-center py-6">
              {/* Artistic Oval frame for our model */}
              <div className="oval-frame w-[300px] h-[450px] bg-[#EDE9E1] flex items-center justify-center shadow-xl group border border-[#D4C4B5] relative">
                <img
                  src={IMAGES.heroBanner}
                  alt="V.S Couture Editorial Tailored Perfection Model"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-[4000ms] group-hover:scale-105"
                />
                {/* Soft backdrop texture shadow inside oval */}
                <div className="absolute inset-0 bg-neutral-950/10 mix-blend-multiply" />
                
                {/* Visual Label overlay inside Oval Frame */}
                <div className="absolute bottom-6 inset-x-0 text-center z-10 px-4 text-white">
                  <span className="text-[8px] font-mono tracking-[0.4em] uppercase opacity-80 block text-center">THE SIGNATURE FIT</span>
                </div>
              </div>

              {/* Overlap circular badge with italic couture statement */}
              <div className="absolute -bottom-4 -left-8 w-44 h-44 border border-[#D4C4B5] bg-[#F9F7F2]/95 backdrop-blur-md rounded-full flex items-center justify-center p-6 text-center shadow-lg pointer-events-none z-20">
                <span className="text-[9px] uppercase tracking-widest leading-relaxed italic text-[#1A1A1A]/90">Tailored to your unique silhouette.</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CORE BRAND VISION / ETHOS SECTION */}
      <section id="about" className="py-20 bg-[#F9F7F2] border-b border-[#D4C4B5]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs tracking-[0.25em] text-[#8B7355] uppercase font-mono font-medium block mb-2">
              our aesthetic formula
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#1A1A1A] font-light leading-tight">
              Constructed to Give Confidence, Elegance, and Comfort
            </h2>
            <div className="h-[1px] bg-[#8B7355] w-12 mx-auto mt-4" />
          </div>

          {/* Interactive Pillars Grid with Thin Contours */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Pillar 1: confidence */}
            <div className="p-8 bg-[#F9F7F2] border border-[#D4C4B5] hover:border-[#1A1A1A] transition-all duration-400 group">
              <div className="w-12 h-12 rounded-full border border-[#D4C4B5] flex items-center justify-center text-[#8B7355] mb-6 group-hover:bg-[#1A1A1A] group-hover:text-white transition-colors duration-400">
                <Award size={18} />
              </div>
              <h3 className="text-md font-serif font-normal text-[#1A1A1A] mb-3 uppercase tracking-wider">
                Confidence
              </h3>
              <p className="text-[#1A1A1A]/70 text-xs leading-relaxed font-light font-sans">
                Each jacket canvas is molded under steam to form to your exact posture. No sagging lines, zero stiff restricts. You enter any room backed by industrial and designer authority.
              </p>
            </div>

            {/* Pillar 2: elegance */}
            <div className="p-8 bg-[#F9F7F2] border border-[#D4C4B5] hover:border-[#1A1A1A] transition-all duration-400 group">
              <div className="w-12 h-12 rounded-full border border-[#D4C4B5] flex items-center justify-center text-[#8B7355] mb-6 group-hover:bg-[#1A1A1A] group-hover:text-white transition-colors duration-400">
                <Compass size={18} />
              </div>
              <h3 className="text-md font-serif font-normal text-[#1A1A1A] mb-3 uppercase tracking-wider">
                Elegance
              </h3>
              <p className="text-[#1A1A1A]/70 text-xs leading-relaxed font-light font-sans">
                We design with restraint. Fine linings, hand-sewn buttonholes, and hidden stitching layouts represent luxury you feel rather than display blatantly. Quiet sophistication.
              </p>
            </div>

            {/* Pillar 3: comfort */}
            <div className="p-8 bg-[#F9F7F2] border border-[#D4C4B5] hover:border-[#1A1A1A] transition-all duration-400 group">
              <div className="w-12 h-12 rounded-full border border-[#D4C4B5] flex items-center justify-center text-[#8B7355] mb-6 group-hover:bg-[#1A1A1A] group-hover:text-white transition-colors duration-400">
                <Heart size={18} />
              </div>
              <h3 className="text-md font-serif font-normal text-[#1A1A1A] mb-3 uppercase tracking-wider">
                Comfort
              </h3>
              <p className="text-[#1A1A1A]/70 text-xs leading-relaxed font-light font-sans">
                Bespoke garments breathe. By selecting elite natural micro-wools, silk weave threads, and luxury cashmere fibers, our fits deliver lightweight protection for all Nigeria climates.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* DETAILED INTERACTIVE WORKS CATALOG & LOOKBOOK */}
      <LookbookCollections onSelectGarment={handleSelectColectionGarment} />

      {/* DYNAMIC FITTING SCHEMATIC ENGINE */}
      <AtelierPlanner 
        initialGarment={selectedGarmentType} 
        onApplySpecs={handleApplySpecs} 
      />

      {/* AI CHATBOT SYSTEM ADVISOR */}
      <AIStylistConcierge 
        onSelectAiImage={setAiReferenceImage} 
        selectedAiImage={aiReferenceImage} 
      />

      {/* SHOWROOM AND VIDEO SLOTS APPOINTMENT REGISTRATION */}
      <BookingForm 
        formData={activeSpecs} 
        onClearFormSpecs={handleClearSpecs} 
        aiReferenceImage={aiReferenceImage}
        onClearAiReference={() => setAiReferenceImage(null)}
      />

      {/* THE LUXURY FOOTER BRAND BLOCK */}
      <footer className="bg-[#EDE9E1] text-[#1A1A1A]/70 py-16 border-t border-[#D4C4B5] relative z-10 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-[#D4C4B5]/60 pb-12 mb-12">
            
            {/* Brand column */}
            <div className="md:col-span-2 space-y-4">
              <div className="flex flex-col">
                <span className="text-xl tracking-[0.3em] font-serif font-light text-[#1A1A1A] uppercase">
                  V.S COUTURE
                </span>
                <span className="text-[8px] font-mono tracking-[0.35em] text-[#8B7355] uppercase mt-0.5">
                  SIGNATURE
                </span>
              </div>
              <p className="text-xs text-[#1A1A1A]/70 font-light leading-relaxed max-w-xs">
                Where style is tailored to perfection. We build high-quality fashion pieces tailored with absolute perfection giving irreplaceable confidence, elegance, and comfort.
              </p>
            </div>

            {/* Links column */}
            <div>
              <h5 className="text-[#1A1A1A] text-xs tracking-wider uppercase font-mono font-bold mb-4">SHOWROOM PAGES</h5>
              <div className="flex flex-col gap-2.5 text-xs">
                <a href="#about" className="hover:text-[#8B7355] transition-colors pb-0.5">Philosophy & Ethos</a>
                <a href="#collections" className="hover:text-[#8B7355] transition-colors pb-0.5">Signature Lookbook</a>
                <a href="#atelier-planner-section" className="hover:text-[#8B7355] transition-colors pb-0.5">Interactive Atelier</a>
                <a href="#ai-stylist" className="hover:text-[#8B7355] transition-colors pb-0.5">AI Luxury Advisor</a>
              </div>
            </div>

            {/* Contact details */}
            <div className="space-y-3 text-xs">
              <h5 className="text-[#1A1A1A] text-xs tracking-wider uppercase font-mono font-bold mb-1">ENQUIRY CHANNELS</h5>
              
              <div className="flex items-center gap-2">
                <Phone size={13} className="text-[#8B7355]" />
                <a href="tel:09161288183" id="footer-tel-contact" className="hover:text-[#1A1A1A] transition-colors font-medium">09161288183</a>
              </div>

              <div className="flex items-center gap-2">
                <Mail size={13} className="text-[#8B7355]" />
                <a href="mailto:info@vscouturesignature.com" id="footer-email-contact" className="hover:text-[#1A1A1A] transition-colors font-medium">info@vscouturesignature.com</a>
              </div>

              <p className="text-[10px] text-[#1A1A1A]/40 font-mono mt-4">
                Abuja Flagship Suite • Lagos Personal Styling
              </p>
            </div>

          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#1A1A1A]/50 font-mono gap-4">
            <p>© {new Date().getFullYear()} V.S Couture Signature. All rights reserved.</p>
            <p>DESIGNED AND TAILORED WITH PERFECTION</p>
          </div>

        </div>
      </footer>

    </div>
  );
}
