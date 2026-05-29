/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { TailoringSpec, GarmentType, TextileType, OccasionType } from "../types";
import { Ruler, Activity, Sparkles, Scissors, Info } from "lucide-react";
import { IMAGES } from "../assets";

interface AtelierPlannerProps {
  initialGarment?: GarmentType;
  onApplySpecs: (specs: TailoringSpec) => void;
}

export default function AtelierPlanner({ initialGarment = "bespoke_suit", onApplySpecs }: AtelierPlannerProps) {
  const [previewMode, setPreviewMode] = useState<"blueprint" | "ai_preview">("blueprint");
  const [garmentType, setGarmentType] = useState<GarmentType>(initialGarment);
  const [textile, setTextile] = useState<TextileType>("italian_wool");
  const [textileFilter, setTextileFilter] = useState<"all" | "silks" | "laces" | "looms" | "utility">("all");
  const [occasion, setOccasion] = useState<OccasionType>("boardroom_business");
  const [chestSize, setChestSize] = useState<number>(94);
  const [waistSize, setWaistSize] = useState<number>(82);
  const [hipsSize, setHipsSize] = useState<number>(96);
  const [heightCm, setHeightCm] = useState<number>(178);

  const listGarments: { label: string; value: GarmentType; desc: string }[] = [
    { label: "Bespoke Suit", value: "bespoke_suit", desc: "Double-breasted jacket and clean slim trousers" },
    { label: "Tailored Pants", value: "pants", desc: "High-waisted pleated trousers styled with majestic straight lines" },
    { label: "Bespoke Skirt", value: "skirt", desc: "Wrap-around silk satin skirt with asymmetrical geometry" },
    { label: "Traditional Bubu", value: "bubu", desc: "Graceful flowing traditional West African silk attire" },
    { label: "Picnic Luxury", value: "picnic_wear", desc: "Light linen flat-collared shirt and flowing drawstring trousers" },
    { label: "Power Blazer", value: "power_blazer", desc: "Sharp padded shoulder block for boardroom elegance" },
    { label: "Traditional Wear", value: "traditional_wear", desc: "Regal native attire with rich textures & structured custom fits" },
    { label: "Casual Luxury", value: "casual_wear", desc: "Refined and relaxed modern silhouette with fluid comfort" },
    { label: "Luxury Cargo Pants", value: "cargo_pants", desc: "Relaxed utility cut paired with heavy pleated flap pockets" },
    { label: "Corporate Ensemble", value: "corporate_outfit", desc: "Clean tailored corporate blouse and cigarette-cut trousers set" },
  ];

  const listTextiles: { label: string; value: TextileType; desc: string; premium: string; category: "silks" | "laces" | "looms" | "utility" }[] = [
    { label: "Biella Italian Wool", value: "italian_wool", desc: "Super 130s lightweight merino weave", premium: "Breathable & Sharp Crease", category: "looms" },
    { label: "Lyon Silk Organza", value: "silk_organza", desc: "Pure silk drape of premium translucent luster", premium: "Elite Fluid Silhouette", category: "silks" },
    { label: "French Chantilly Lace", value: "french_lace", desc: "Exquisite hand weaved floral grids on fine mesh", premium: "Ultra-Premium Luxury", category: "laces" },
    { label: "Regal Gold Brocade", value: "brocade", desc: "Heavy thread weave accented in bright metallic threads", premium: "Structured Regal Look", category: "looms" },
    { label: "Himalayan Cashmere", value: "cashmere", desc: "Unmatched touch and thermal insulation", premium: "Softest Drapery", category: "looms" },
    { label: "High-Gloss Satin", value: "satin", desc: "Fluid, highly polished surface with smooth flow weight", premium: "Luxury Wrap Finish", category: "silks" },
    { label: "Refined Dull Face", value: "dull_face", desc: "Refined matte finish with a gorgeous substantial drape", premium: "Quiet Sophistication", category: "silks" },
    { label: "Prestige Crepe", value: "crepe", desc: "Textured puckered weave with elite fluid resilience", premium: "Sleek & Crease-Resistant", category: "silks" },
    { label: "Chentley Lace", value: "chentley_lace", desc: "Delicate mesh overlay pattern and exquisite borders", premium: "Intricate Romance", category: "laces" },
    { label: "Rubberized Tech Material", value: "rubber_material", desc: "Avant-garde stretch and structural contouring dynamic warp", premium: "Futuristic Edge", category: "utility" },
    { label: "Combed Jersey Stretch", value: "jersey_material", desc: "Ultrafine combed knit stretch with comfortable wear drape", premium: "Soft Flexibility", category: "utility" },
    { label: "Authentic Ankara Wax", value: "ankara", desc: "Accented custom traditional high-fidelity wax print cotton", premium: "Ancestral Pride", category: "utility" },
    { label: "Ethereal Chiffon", value: "chiffon", desc: "Ethereal translucent sheer fabric offering wispy air motion", premium: "Ethereal Flow", category: "silks" },
    { label: "Pure Mulberry Silk", value: "silk", desc: "Top-grade organic silk fiber for supreme cooling luxury", premium: "Pure Indulgence", category: "silks" },
    { label: "Couture Resilient Nylon", value: "nylon_material", desc: "Ultra-resilient modern sports-couture tech weave", premium: "High Resilience", category: "utility" },
    { label: "Atelier Premium Fur", value: "fur_material", desc: "Rich dense high-character pile accentuation or trim", premium: "Revered Warmth", category: "looms" },
    { label: "Adaptive Polyester", value: "polyester", desc: "Advanced low-moisture crease-free synthetic wear", premium: "Adaptive Shield", category: "utility" },
    { label: "Lustrous Sateen", value: "sateen", desc: "Lustrous heavy cotton weave with a subtle silky glow", premium: "Polished Structure", category: "silks" },
    { label: "Cozy Knitted Rib", value: "knitted_material", desc: "Cozy custom weave holding excellent heat preservation and ease", premium: "Chic Softness", category: "looms" },
    { label: "Elevated Embroidery", value: "embroidery", desc: "Intricately threaded raised motifs for wedding gala statements", premium: "Handcrafted Crest", category: "laces" },
    { label: "Premium Netting & Tulle", value: "net", desc: "Dramatic volume-building structured mesh layers", premium: "Vivid Volume", category: "laces" },
    { label: "Couture Swade", value: "swade", desc: "Velvety napped texture with heavy warm gravity drape", premium: "Suede Splendor", category: "looms" },
    { label: "Premium Slip Lining", value: "lining_material", desc: "Slick fluid lining tailored to reduce inner friction", premium: "Seamless Comfort", category: "utility" }
  ];

  const listOccasions: { label: string; value: OccasionType; desc: string }[] = [
    { label: "Boardroom & Authority", value: "boardroom_business", desc: "Power suits designed to establish quiet confidence." },
    { label: "Black Tie & Gallas", value: "gala_redcarpet", desc: "Stunning evening styles tailored for dramatic entrance." },
    { label: "Bespoke Wedding Days", value: "wedding_bridal", desc: "Bridal gowns and luxury tuxedos fitted to your grand life arc." },
    { label: "Editorial & High Fashion", value: "editorial", desc: "Bold cuts and asymmetric drapes engineered to surprise." },
  ];

  // Derive dynamic fabric behavior metrics for calculations
  const calculateSilhouetteSpecs = () => {
    const safeWaistVal = Number(waistSize) || 82;
    const safeHipsVal = Number(hipsSize) || 96;
    const whRatio = safeWaistVal / safeHipsVal;
    let recommendation = "";
    let easeFactor = "";
    let structureType = "";

    if (garmentType === "bespoke_suit") {
      structureType = "Full Canvas Structure";
      easeFactor = "+6cm Drape Allowance added to Chest";
      recommendation = whRatio > 0.85 
        ? "Adding a slight tapeline flare on hips is suggested to align shoulders and create a tapered look."
        : "A classic British slim waist cinching suits your body shape perfectly.";
    } else if (garmentType === "pants") {
      structureType = "Crisp Pleated Trousers";
      easeFactor = "+3cm precision waist drape ease";
      recommendation = "Best drafted if paired with high-quality Biella Italian wool. Holds a razor-sharp pressed crease beautifully.";
    } else if (garmentType === "skirt") {
      structureType = "Fluid Silk Wrap Style";
      easeFactor = "+2cm hip freedom flow ease";
      recommendation = "We recommend lightweight silk-organza or satin. The flowing weight highlights natural stride movements gracefully.";
    } else if (garmentType === "bubu") {
      structureType = "Regal Unstructured Flow";
      easeFactor = "Generous +15cm airy royal comfort drape";
      recommendation = "Can be styled beautifully in light silk chiffon or soft brocade. Offers exquisite comfort and absolute prestige in hot climates.";
    } else if (garmentType === "picnic_wear") {
      structureType = "Relaxed Linen Restful Cut";
      easeFactor = "+12cm casual ease allowance";
      recommendation = "Crafted with lightweight Belgian linen or fine cashmere. Perfect drawstring comfort for luxury weekend getaways.";
    } else if (garmentType === "evening_gown") {
      structureType = "Bias Cut / Hidden Corsetry";
      easeFactor = "Precision Sculpted (0cm stretch tolerance)";
      recommendation = "Perfect waist-to-hip ratio. French silk lining should be dry-basted for smooth movement.";
    } else if (garmentType === "traditional_wear") {
      structureType = "Regal Custom Native Drape";
      easeFactor = "+8cm ease for fluid and regal movement";
      recommendation = "Best crafted with high-quality brocade or Italian cashmere inserts. Heavy weave holds native embroidery structured shapes beautifully.";
    } else if (garmentType === "casual_wear") {
      structureType = "Soft Relaxed Unstructured";
      easeFactor = "Generous +10cm comfort drape ease";
      recommendation = "Excellent for silk organza layering or lightweight cashmere knit. Flows freely and drapes gracefully over shoulders.";
    } else if (garmentType === "cargo_pants") {
      structureType = "High-Fashion Utility Cargo";
      easeFactor = "Relaxed +6cm hip ease with tapered profile";
      recommendation = "We recommend premium heavy cotton or merino wool canvas with deep flat pleated flap pockets to keep the clean silhouette streamlined.";
    } else if (garmentType === "corporate_outfit") {
      structureType = "Deconstructed Modern Corporate Set";
      easeFactor = "+4cm sleek corporate workspace posture ease";
      recommendation = "Finely weighted Italian merino wool is recommended. Tailors beautifully for day-long pristine composure in high-responsibility environments.";
    } else {
      structureType = "Semi-structured interlining";
      easeFactor = "+4cm ease on cuffs & shoulder blades";
      recommendation = "Structured shoulders with Italian horsehair canvas are recommended to anchor the silhouette.";
    }

    return { whRatio: whRatio.toFixed(2), recommendation, easeFactor, structureType };
  };

  const { whRatio, recommendation, easeFactor, structureType } = calculateSilhouetteSpecs();

  const handleApply = () => {
    onApplySpecs({
      garmentType,
      textile,
      occasion,
      chestSize: Number(chestSize) || 94,
      waistSize: Number(waistSize) || 82,
      hipsSize: Number(hipsSize) || 96,
      heightCm: Number(heightCm) || 178,
    });
  };

  // Safely coerce numeric inputs for calculations
  const safeChest = Number(chestSize) || 94;
  const safeWaist = Number(waistSize) || 82;
  const safeHips = Number(hipsSize) || 96;
  const safeHeight = Number(heightCm) || 178;

  // Dynamic SVG sizing calculations for pattern representation
  const chestWidthScale = 20 + ((safeChest - 70) / 60) * 40; // 20 to 60 units width
  const waistWidthScale = 15 + ((safeWaist - 60) / 60) * 35; // 15 to 50 units width
  const hipsWidthScale = 22 + ((safeHips - 70) / 60) * 40;  // 22 to 62 units width
  const heightScale = 120 + ((safeHeight - 150) / 50) * 40;   // 120 to 160 units height

  return (
    <section id="atelier-planner-section" className="py-20 bg-[#F9F7F2] relative border-b border-[#D4C4B5]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs tracking-[0.25em] text-[#8B7355] uppercase font-mono font-bold mb-3">
             bespoke pattern drafter
          </p>
          <h2 className="text-4xl md:text-5xl font-serif text-[#1A1A1A] mb-6 font-light">
            Interactive Atelier Fitter
          </h2>
          <div className="h-[1px] bg-[#8B7355] w-16 mx-auto mb-6" />
          <p className="text-neutral-600 text-sm leading-relaxed font-light font-sans">
            Craft your signature drape specs in real-time. Choose prestige weaves, slide to your body geometry, and watch the custom blueprint calculate your master structure patterns.
          </p>
        </div>

        {/* Dynamic Dual Panel Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Controls - Span 7 */}
          <div className="lg:col-span-7 bg-white border border-[#D4C4B5]/60 rounded-none p-6 md:p-8 hover:shadow-xl transition-shadow duration-300">
            
            {/* Step 1: Garment Type */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <Scissors size={16} className="text-[#8B7355]" />
                <h3 className="text-xs uppercase tracking-widest text-[#1A1A1A] font-mono font-bold">
                  Step 1: Choose Base Pattern
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {listGarments.map((g) => (
                  <button
                    key={g.value}
                    id={`btn-garment-${g.value}`}
                    onClick={() => setGarmentType(g.value)}
                    className={`text-left p-4 rounded-none border transition-all duration-305 group ${
                      garmentType === g.value
                        ? "bg-[#FAF7ED] border-[#8B7355] shadow-sm ring-1 ring-[#8B7355]/25"
                        : "border-[#D4C4B5] bg-[#F9F7F2]/30 hover:bg-[#EDE9E1]/40 hover:border-[#8B7355]/40"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-sm font-bold ${garmentType === g.value ? "text-[#8B7355]" : "text-[#1A1A1A]"}`}>
                        {g.label}
                      </span>
                      <span className={`w-3 h-3 rounded-full border flex items-center justify-center ${
                        garmentType === g.value ? "border-[#8B7355] bg-[#8B7355]" : "border-[#D4C4B5] bg-white"
                      }`}>
                        {garmentType === g.value && <span className="w-1 h-1 bg-white rounded-full" />}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-505 mt-1 font-light leading-snug group-hover:text-neutral-600">
                      {g.desc}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Prestige Textile */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Scissors size={16} className="text-[#8B7355]" />
                  <h3 className="text-xs uppercase tracking-widest text-[#1A1A1A] font-mono font-bold">
                    Step 2: Micro Textile Select
                  </h3>
                </div>
                <span className="text-[9px] font-mono text-neutral-510 uppercase tracking-wider bg-[#8B7355]/5 px-2 py-0.5 border border-[#D4C4B5]/30">
                  {listTextiles.length} premium fabrics
                </span>
              </div>

              {/* Textile Categories Filter Tabs */}
              <div className="flex flex-wrap gap-1.5 mb-3 border-b border-[#D4C4B5]/20 pb-2.5">
                {([
                  { label: "All Fabrics", value: "all" },
                  { label: "Silks & Satins", value: "silks" },
                  { label: "Laces & Embroideries", value: "laces" },
                  { label: "Loom & Wools", value: "looms" },
                  { label: "Utility & Blends", value: "utility" }
                ] as const).map((tab) => (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setTextileFilter(tab.value)}
                    className={`text-[9px] font-mono tracking-wider uppercase px-2 py-1 transition-all ${
                      textileFilter === tab.value
                        ? "bg-[#8B7355] text-white font-bold"
                        : "bg-transparent text-neutral-600 hover:text-[#8B7355] hover:bg-[#8B7355]/5"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Scroll Container of Compact Textile List */}
              <div className="max-h-[295px] overflow-y-auto pr-1.5 space-y-2 scrollbar-thin scrollbar-thumb-[#8B7355]/40 scrollbar-track-transparent">
                {listTextiles
                  .filter((tex) => textileFilter === "all" || tex.category === textileFilter)
                  .map((tex) => (
                    <div
                      key={tex.value}
                      id={`btn-textile-${tex.value}`}
                      onClick={() => setTextile(tex.value)}
                      className={`flex items-center justify-between p-3 rounded-none border cursor-pointer transition-all ${
                        textile === tex.value
                          ? "bg-[#1A1A1A] border-[#1A1A1A] text-white shadow-md"
                          : "border-[#D4C4B5]/50 bg-white/40 hover:bg-[#EDE9E1]/30 hover:border-[#8B7355]/45"
                      }`}
                    >
                      <div className="flex flex-col select-none pr-3">
                        <span className="text-xs font-bold leading-normal">{tex.label}</span>
                        <span className={`text-[9px] font-sans font-light mt-0.5 leading-relaxed ${textile === tex.value ? "text-neutral-400" : "text-neutral-505"}`}>
                          {tex.desc}
                        </span>
                      </div>
                      <span className={`text-[8px] tracking-wider font-mono font-bold uppercase bg-[#8B7355]/10 text-[#8B7355] border border-[#8B7355]/20 px-2 py-0.5 rounded-none shrink-0 ${
                        textile === tex.value ? "text-white border-[#FAF7ED]/25 bg-[#8B7355]/30" : ""
                      }`}>
                        {tex.premium}
                      </span>
                    </div>
                  ))}
              </div>
            </div>

            {/* Step 3: Body Specs Sliders */}
            <div className="mb-8 p-6 bg-[#FAF7ED] rounded-none border border-[#D4C4B5]/65">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Ruler size={16} className="text-[#8B7355] animate-pulse" />
                  <h3 className="text-xs uppercase tracking-widest text-[#1A1A1A] font-mono font-bold">
                    Step 3: Geometry Inputs
                  </h3>
                </div>
                <span className="text-[10px] font-mono text-[#8B7355] bg-[#8B7355]/10 px-2 py-0.5 rounded-none border border-[#8B7355]/20">
                  MANUAL & SLIDER CALIBRATOR
                </span>
              </div>

              <div className="space-y-4">
                {/* Height */}
                <div>
                  <div className="flex justify-between items-center text-xs mb-1.5 font-sans">
                    <span className="text-neutral-600 font-light">Client Height Accent</span>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="number"
                        min="150"
                        max="210"
                        value={heightCm === null || heightCm === undefined ? "" : heightCm}
                        onChange={(e) => {
                          const valStr = e.target.value;
                          if (valStr === "") {
                            setHeightCm("" as any);
                          } else {
                            setHeightCm(Number(valStr));
                          }
                        }}
                        onBlur={() => {
                          const val = Number(heightCm);
                          if (isNaN(val) || val === 0 || heightCm === "") {
                            setHeightCm(178);
                          } else if (val < 150) {
                            setHeightCm(150);
                          } else if (val > 210) {
                            setHeightCm(210);
                          }
                        }}
                        className="w-16 h-7 text-center font-mono text-xs font-bold text-[#1A1A1A] bg-white border border-[#D4C4B5] hover:border-[#8B7355] focus:outline-none focus:ring-1 focus:ring-[#8B7355] rounded-none shadow-sm"
                        placeholder="178"
                      />
                      <span className="font-mono text-[10px] text-neutral-400 font-bold uppercase">cm</span>
                    </div>
                  </div>
                  <input
                    type="range"
                    min="150"
                    max="210"
                    value={Number(heightCm) || 150}
                    onChange={(e) => setHeightCm(Number(e.target.value))}
                    className="w-full accent-[#8B7355] bg-neutral-200 h-1 rounded-full cursor-pointer"
                  />
                </div>

                {/* Chest */}
                <div>
                  <div className="flex justify-between items-center text-xs mb-1.5 font-sans">
                    <span className="text-neutral-600 font-light">Chest Circumference</span>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="number"
                        min="75"
                        max="135"
                        value={chestSize === null || chestSize === undefined ? "" : chestSize}
                        onChange={(e) => {
                          const valStr = e.target.value;
                          if (valStr === "") {
                            setChestSize("" as any);
                          } else {
                            setChestSize(Number(valStr));
                          }
                        }}
                        onBlur={() => {
                          const val = Number(chestSize);
                          if (isNaN(val) || val === 0 || chestSize === "") {
                            setChestSize(94);
                          } else if (val < 75) {
                            setChestSize(75);
                          } else if (val > 135) {
                            setChestSize(135);
                          }
                        }}
                        className="w-16 h-7 text-center font-mono text-xs font-bold text-[#1A1A1A] bg-white border border-[#D4C4B5] hover:border-[#8B7355] focus:outline-none focus:ring-1 focus:ring-[#8B7355] rounded-none shadow-sm"
                        placeholder="94"
                      />
                      <span className="font-mono text-[10px] text-neutral-400 font-bold uppercase">cm</span>
                    </div>
                  </div>
                  <input
                    type="range"
                    min="75"
                    max="135"
                    value={Number(chestSize) || 75}
                    onChange={(e) => setChestSize(Number(e.target.value))}
                    className="w-full accent-[#8B7355] bg-neutral-200 h-1 rounded-full cursor-pointer"
                  />
                </div>

                {/* Waist */}
                <div>
                  <div className="flex justify-between items-center text-xs mb-1.5 font-sans">
                    <span className="text-neutral-600 font-light">Waist Circumference</span>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="number"
                        min="60"
                        max="120"
                        value={waistSize === null || waistSize === undefined ? "" : waistSize}
                        onChange={(e) => {
                          const valStr = e.target.value;
                          if (valStr === "") {
                            setWaistSize("" as any);
                          } else {
                            setWaistSize(Number(valStr));
                          }
                        }}
                        onBlur={() => {
                          const val = Number(waistSize);
                          if (isNaN(val) || val === 0 || waistSize === "") {
                            setWaistSize(82);
                          } else if (val < 60) {
                            setWaistSize(60);
                          } else if (val > 120) {
                            setWaistSize(120);
                          }
                        }}
                        className="w-16 h-7 text-center font-mono text-xs font-bold text-[#1A1A1A] bg-white border border-[#D4C4B5] hover:border-[#8B7355] focus:outline-none focus:ring-1 focus:ring-[#8B7355] rounded-none shadow-sm"
                        placeholder="82"
                      />
                      <span className="font-mono text-[10px] text-neutral-400 font-bold uppercase">cm</span>
                    </div>
                  </div>
                  <input
                    type="range"
                    min="60"
                    max="120"
                    value={Number(waistSize) || 60}
                    onChange={(e) => setWaistSize(Number(e.target.value))}
                    className="w-full accent-[#8B7355] bg-neutral-200 h-1 rounded-full cursor-pointer"
                  />
                </div>

                {/* Hips */}
                <div>
                  <div className="flex justify-between items-center text-xs mb-1.5 font-sans">
                    <span className="text-neutral-600 font-light">Hip Circumference</span>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="number"
                        min="75"
                        max="135"
                        value={hipsSize === null || hipsSize === undefined ? "" : hipsSize}
                        onChange={(e) => {
                          const valStr = e.target.value;
                          if (valStr === "") {
                            setHipsSize("" as any);
                          } else {
                            setHipsSize(Number(valStr));
                          }
                        }}
                        onBlur={() => {
                          const val = Number(hipsSize);
                          if (isNaN(val) || val === 0 || hipsSize === "") {
                            setHipsSize(96);
                          } else if (val < 75) {
                            setHipsSize(75);
                          } else if (val > 135) {
                            setHipsSize(135);
                          }
                        }}
                        className="w-16 h-7 text-center font-mono text-xs font-bold text-[#1A1A1A] bg-white border border-[#D4C4B5] hover:border-[#8B7355] focus:outline-none focus:ring-1 focus:ring-[#8B7355] rounded-none shadow-sm"
                        placeholder="96"
                      />
                      <span className="font-mono text-[10px] text-neutral-400 font-bold uppercase">cm</span>
                    </div>
                  </div>
                  <input
                    type="range"
                    min="75"
                    max="135"
                    value={Number(hipsSize) || 75}
                    onChange={(e) => setHipsSize(Number(e.target.value))}
                    className="w-full accent-[#8B7355] bg-neutral-200 h-1 rounded-full cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Step 4: Occasion */}
            <div className="mb-8">
              <label className="block text-xs uppercase tracking-widest text-[#1A1A1A] font-mono font-bold mb-3">
                Step 4: Silhouette Intent
              </label>
              <select
                id="select-occasion"
                value={occasion}
                onChange={(e) => setOccasion(e.target.value as OccasionType)}
                className="w-full px-4 py-3 border border-[#D4C4B5] rounded-none text-xs bg-white focus:outline-none focus:ring-1 focus:ring-[#8B7355] text-[#1A1A1A]"
              >
                {listOccasions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label} (Fits: {o.desc})
                  </option>
                ))}
              </select>
            </div>

            {/* Sync Action */}
            <button
              id="btn-apply-specs"
              onClick={handleApply}
              className="w-full py-4 bg-[#1A1A1A] text-[#F9F7F2] hover:bg-[#8B7355] rounded-none transition-colors duration-400 text-xs font-bold uppercase tracking-[0.2em] shadow-xl shadow-[#8B7355]/5 border border-[#1A1A1A]"
            >
              Export Metrics to Custom Appointment Form
            </button>
          </div>

          {/* Blueprint SVG Representation Panel - Span 5 */}
          <div className="lg:col-span-5 bg-[#1A1A1A] border border-[#D4C4B5]/20 rounded-none p-6 md:p-8 text-[#FAF7ED] flex flex-col justify-between relative shadow-2xl overflow-hidden min-h-[500px]">
            
            {/* Absolute Blueprint Graph Grid Lines */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(212,196,181,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(212,196,181,0.03)_1px,transparent_1px)] bg-[size:15px_15px] pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-[#D4C4B5]/10">
                <div className="flex gap-4">
                  <button
                    onClick={() => setPreviewMode("blueprint")}
                    className={`text-[10px] font-mono tracking-widest uppercase pb-1 border-b transition-all ${
                      previewMode === "blueprint"
                        ? "text-[#8B7355] border-[#8B7355] font-bold"
                        : "text-neutral-500 border-transparent hover:text-neutral-300"
                    }`}
                  >
                    1. 2D Blueprint
                  </button>
                  <button
                    onClick={() => setPreviewMode("ai_preview")}
                    className={`text-[10px] font-mono tracking-widest uppercase pb-1 border-b transition-all flex items-center gap-1.5 ${
                      previewMode === "ai_preview"
                        ? "text-[#8B7355] border-[#8B7355] font-bold"
                        : "text-neutral-500 border-transparent hover:text-neutral-300"
                    }`}
                  >
                    <Sparkles size={11} className="text-[#8B7355] animate-pulse" /> 2. Vivid AI Design
                  </button>
                </div>
                <span className="text-[9px] font-mono text-neutral-550">
                  CODE: VS-{(safeHeight + safeChest + safeWaist).toString(16).toUpperCase()}
                </span>
              </div>

              {/* Dynamic SVG / Image Schematic and Pattern Visual */}
              <div className="w-full h-72 flex items-center justify-center bg-black/40 rounded-none mb-6 relative border border-[#D4C4B5]/10 overflow-hidden">
                {previewMode === "blueprint" ? (
                  <svg className="w-full h-full max-w-[240px] max-h-[260px] text-[#8B7355]" viewBox="0 0 100 180" fill="none" stroke="currentColor" strokeWidth="1">
                    
                    {/* Neck / Collar Line */}
                    <line x1="42" y1="20" x2="58" y2="20" strokeDasharray="2,2" />
                    
                    {/* Shoulders */}
                    <path d={`M ${50 - chestWidthScale / 2.7} 30 L ${50 + chestWidthScale / 2.7} 30`} className="transition-all duration-300" />
                    
                    {/* Dynamic Drape Curve Representation */}
                    <path d={`M ${50 - chestWidthScale / 2.4} 30 
                             C ${50 - chestWidthScale / 2} 70, ${50 - waistWidthScale / 2} 90, ${50 - waistWidthScale / 2} 100 
                             C ${50 - waistWidthScale / 2} 110, ${50 - hipsWidthScale / 2} 130, ${50 - hipsWidthScale / 2} 150 
                             L ${50 + hipsWidthScale / 2} 150
                             C ${50 + hipsWidthScale / 2} 130, ${50 + waistWidthScale / 2} 110, ${50 + waistWidthScale / 2} 100
                             C ${50 + waistWidthScale / 2} 90, ${50 + chestWidthScale / 2} 70, ${50 + chestWidthScale / 2} 30 Z`} 
                          stroke="#8B7355" strokeWidth="1.2" fill="rgba(139, 115, 85, 0.08)" className="transition-all duration-300" />

                    {/* Horizontal tape measurement visual lines */}
                    {/* Chest Measure */}
                    <line x1={50 - chestWidthScale / 2} y1="55" x2={50 + chestWidthScale / 2} y2="55" stroke="rgba(139, 115, 85, 0.4)" strokeDasharray="1,1" strokeWidth="1" className="transition-all duration-300" />
                    <circle cx={50 - chestWidthScale / 2} cy="55" r="1.5" fill="#8B7355" className="transition-all duration-300" />
                    <circle cx={50 + chestWidthScale / 2} cy="55" r="1.5" fill="#8B7355" className="transition-all duration-300" />
                    
                    {/* Waist Measure */}
                    <line x1={50 - waistWidthScale / 2} y1="100" x2={50 + waistWidthScale / 2} y2="100" stroke="#8B7355" strokeWidth="1.2" className="transition-all duration-300" />
                    <circle cx={50 - waistWidthScale / 2} cy="100" r="2" fill="#fff" className="transition-all duration-300" />
                    <circle cx={50 + waistWidthScale / 2} cy="100" r="2" fill="#fff" className="transition-all duration-300" />
                    
                    {/* Hip Measure */}
                    <line x1={50 - hipsWidthScale / 2} y1="140" x2={50 + hipsWidthScale / 2} y2="140" stroke="rgba(139, 115, 85, 0.4)" strokeDasharray="1,1" strokeWidth="1" className="transition-all duration-300" />
                    <circle cx={50 - hipsWidthScale / 2} cy="140" r="1.5" fill="#8B7355" className="transition-all duration-300" />
                    <circle cx={50 + hipsWidthScale / 2} cy="140" r="1.5" fill="#8B7355" className="transition-all duration-300" />

                    {/* Height Tape on Margin */}
                    <line x1="9" y1="20" x2="9" y2={heightScale} stroke="#8B7355" strokeWidth="0.8" className="transition-all duration-300" />
                    <line x1="6" y1="20" x2="12" y2="20" stroke="#8B7355" />
                    <line x1="6" y1={heightScale} x2="12" y2={heightScale} stroke="#8B7355" className="transition-all duration-300" />

                    {/* SVG Labels */}
                    <text x="50" y="50" fill="rgba(255,255,255,0.75)" fontSize="5" textAnchor="middle" fontFamily="monospace" className="transition-all duration-300">
                      C: {safeChest}cm
                    </text>
                    <text x="50" y="96" fill="#fff" fontSize="6.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace" className="transition-all duration-300">
                      W: {safeWaist}cm
                    </text>
                    <text x="50" y="136" fill="rgba(255,255,255,0.75)" fontSize="5" textAnchor="middle" fontFamily="monospace" className="transition-all duration-300">
                      H: {safeHips}cm
                    </text>
                    <text x="14" y="30" fill="#8B7355" fontSize="5" fontFamily="monospace" transform="rotate(90 14 30)" className="transition-all duration-300">
                      H: {safeHeight}cm
                    </text>
                  </svg>
                ) : (
                  <div className="absolute inset-0 w-full h-full flex flex-col group overflow-hidden">
                    <img
                      src={IMAGES.tailorDesignPattern}
                      alt="Vivid Couture AI Design Preview"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-[4000ms] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/80 mix-blend-multiply" />
                    <div className="relative z-10 w-full h-full p-4 flex flex-col justify-between font-mono">
                      <div className="space-y-1">
                        <span className="text-[10px] text-[#8B7355] tracking-widest font-bold uppercase block">
                          AI SPECIFICATION BLUEPRINT
                        </span>
                        <h4 className="text-sm font-serif font-light text-[#FAF7ED] tracking-wide uppercase">
                          {garmentType.replace("_", " ")}
                        </h4>
                      </div>
                      
                      <div className="bg-black/60 backdrop-blur-sm border border-[#D4C4B5]/20 p-2.5 space-y-1.5 text-[9px] text-[#FAF7ED]/90 rounded-none max-w-[170px] self-start">
                        <div className="flex justify-between gap-4">
                          <span className="text-neutral-400">HEIGHT:</span>
                          <span className="text-white font-bold">{safeHeight} cm</span>
                        </div>
                        <div className="flex justify-between gap-4">
                          <span className="text-neutral-400">CHEST:</span>
                          <span className="text-white font-bold">{safeChest} cm</span>
                        </div>
                        <div className="flex justify-between gap-4">
                          <span className="text-neutral-400">WAIST:</span>
                          <span className="text-white font-bold">{safeWaist} cm</span>
                        </div>
                        <div className="flex justify-between gap-4">
                          <span className="text-neutral-400">HIPS:</span>
                          <span className="text-white font-bold">{safeHips} cm</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Overlaid parameters details banner */}
                <span className="absolute bottom-3 left-3 bg-black/60 text-[9px] tracking-wider text-neutral-400 px-2.5 py-1 rounded-none border border-[#D4C4B5]/15 font-mono z-20">
                  {structureType} Applied
                </span>
                <span className="absolute bottom-3 right-3 bg-black/60 text-[9px] tracking-wider text-[#8B7355] px-2.5 py-1 rounded-none border border-[#D4C4B5]/15 font-mono z-20">
                  W-to-H Ratio: {whRatio}
                </span>
              </div>

              {/* Specification analysis boxes */}
              <div className="space-y-3 relative z-10 text-xs">
                
                {/* Textile Highlight block */}
                <div className="flex items-center justify-between p-3.5 bg-black/30 rounded-none border border-[#D4C4B5]/10 font-mono">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8B7355]" />
                    <span className="text-neutral-400">Selected Fabric Weave:</span>
                  </div>
                  <span className="text-[#FAF7ED] font-medium font-sans uppercase tracking-wide">
                    {textile.replace("_", " ")}
                  </span>
                </div>

                {/* Tolerances */}
                <div className="p-4 bg-black/15 rounded-none border border-[#D4C4B5]/10">
                  <div className="flex items-center gap-1.5 text-[10px] text-[#8B7355] font-mono uppercase tracking-widest mb-1">
                    <Sparkles size={11} /> Drape Factor Advice
                  </div>
                  <p className="text-neutral-300 text-[11px] leading-relaxed font-light font-sans">
                    {easeFactor}. {recommendation}
                  </p>
                </div>

              </div>
            </div>

            {/* Quote Disclaimer */}
            <div className="mt-8 pt-4 border-t border-[#D4C4B5]/10 flex items-start gap-2 relative z-10 text-[10px] text-neutral-500 leading-normal">
              <Info size={12} className="text-[#8B7355] shrink-0 mt-0.5" />
              <p>
                *The visual draping graph above represents a generalized flat-pattern projection. Physical draping and fabric samples are fitted inside the showroom.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
