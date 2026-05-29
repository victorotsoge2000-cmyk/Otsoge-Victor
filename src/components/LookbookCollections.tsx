/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { IMAGES } from "../assets";
import { Sparkles, Ruler, Shield, Layers, ArrowRight } from "lucide-react";

import { TailoringSpec, GarmentType } from "../types";

interface CollectionItem {
  id: string;
  name: string;
  category: "all" | "traditional" | "casual" | "corporate" | "cargo" | "craft" | "pants" | "skirt" | "bubu" | "picnic_wear";
  image: string;
  description: string;
  materials: string[];
  stylingTip: string;
  specs: {
    origin: string;
    fittingTime: string;
    finishing: string;
  };
}

const ITEMS: CollectionItem[] = [
  {
    id: "luxury-pleated-pants",
    name: "Classic Pleated Oyster Trousers",
    category: "pants",
    image: IMAGES.pantsLookbook,
    description: "These premium high-waisted pleated trousers are carved with majestic straight line flows, delivering comfortable luxury and flawless editorial length.",
    materials: ["Prestige Italian Wool", "Fine Silk-Lined Pockets", "Mother of Pearl Button"],
    stylingTip: "Pair with a tucked-in sheer silk shirt and fine leather loafers for an effortlessly confident look.",
    specs: {
      origin: "Biella, Italy & Abuja Atelier",
      fittingTime: "5 - 8 Days",
      finishing: "Streamlined high-rise waist baste & meticulous fluid leg room"
    }
  },
  {
    id: "emerald-silk-skirt",
    name: "The Emerald Silk-Satin Skirt",
    category: "skirt",
    image: IMAGES.skirtLookbook,
    description: "An elegant wrap-around midi skirt constructed from heavyweight Italian silk-satin, showcasing gorgeous dynamic light reflection and soft geometric weight.",
    materials: ["Lyon Silk Satin", "Invisible Back Zipper", "Reinforced Inner Facing"],
    stylingTip: "Pair with an architectural knit top and neutral stilettos to maximize the asymmetrical elegance.",
    specs: {
      origin: "Como, Italy & Lagos Studio",
      fittingTime: "4 - 7 Days",
      finishing: "Saddle-hem basted seams & comfort micro-stretch inner waistband"
    }
  },
  {
    id: "traditional-regal-bubu",
    name: "Royal Gold-Trim Silk Bubu",
    category: "bubu",
    image: IMAGES.bubuLookbook,
    description: "A showstopping flowing silk-chiffon traditional Bubu gown adorned with rich royal patterns and shimmering gold-threaded borders.",
    materials: ["Soft Silk Chiffon", "Metallic Gold Embroidery", "Hand-stitched Applique"],
    stylingTip: "Accessorize with prominent gold jewelry and clear heel slides for a powerful regal event look.",
    specs: {
      origin: "Lagos Dyeing Hub & Abuja Atelier",
      fittingTime: "6 - 10 Days",
      finishing: "Reinforced seamless neckline and hand-basted gold embroidery trim"
    }
  },
  {
    id: "estate-picnic-set",
    name: "The Estate Olive Picnic Set",
    category: "picnic_wear",
    image: IMAGES.picnicWearLookbook,
    description: "Designed for premium warm-weather relaxation. This set pair highlights a relaxed resort collar linen top with wide-leg flowing drawstring trousers.",
    materials: ["Breathable Belgian Linen", "Organic Cotton Accents", "Coconut Shell Buttons"],
    stylingTip: "Wear with a elegant wide-brim woven hat and light suede sandals for luxury weekend resort events.",
    specs: {
      origin: "Kortrijk, Belgium & Abuja Atelier",
      fittingTime: "4 - 6 Days",
      finishing: "Reinforced linen canvas seams & relaxed drawstring comfort fit"
    }
  },
  {
    id: "corporate-executive",
    name: "The Boardroom Director Corporate Set",
    category: "corporate",
    image: IMAGES.corporateOutfit,
    description: "A flawless modern corporate matching pantsuit and blouse ensemble cut from premium Biella merino wool, engineered for impeccable continuous posture and absolute poise.",
    materials: ["Biella Merino Wool", "Mother of Pearl buttons", "Italian Silk Lining"],
    stylingTip: "Accent with a high-contrast leather belt and neutral pumps to complete an authoritative yet supremely comfortable executive silhouette.",
    specs: {
      origin: "Biella Mills, Italy & Lagos Studio",
      fittingTime: "7 - 12 Days",
      finishing: "Hand-sculpted shoulder support & invisible-stamped trousers lining"
    }
  },
  {
    id: "traditional-senator",
    name: "The Regal Senator & Agbada",
    category: "traditional",
    image: IMAGES.traditionalWear,
    description: "A breathtaking traditional Nigerian ensemble featuring custom pattern-basted gold thread-work embroidery on premium black cashmere brocade, structured for formal authority.",
    materials: ["Regal Brocade", "Himalayan Cashmere", "Fine Gold Threading"],
    stylingTip: "Pair with polished leather slippers or classic loafers and a matching signature native cap to elevate the architectural form.",
    specs: {
      origin: "Kano Indigo Yards & Abuja Atelier",
      fittingTime: "10 - 15 Days",
      finishing: "Hand-embellished basted collar & structural native chest folds"
    }
  },
  {
    id: "casual-cashmere",
    name: "Aesthetic Silk-Cashmere Casual Set",
    category: "casual",
    image: IMAGES.casualWear,
    description: "Unparalleled comfort meets structural elegance. A flowing casual luxury silhouette engineered from Biella silk-wool and ultra-soft knitwear, tailored for relaxed weekend beauty.",
    materials: ["Silk-Wool Weave", "Himalayan Cashmere", "Natural Cotton Fibers"],
    stylingTip: "Best worn loose with minimalist premium white sneakers or suede slip-ons for sophisticated weekend resort grace.",
    specs: {
      origin: "Como Lakes, Italy & Lagos Studio",
      fittingTime: "6 - 10 Days",
      finishing: "Saddle-stitched split hems & comfort elasticated waistbands"
    }
  },
  {
    id: "cargo-military",
    name: "The Avant-Garde Cargo Spec",
    category: "cargo",
    image: IMAGES.cargoPants,
    description: "Meticulously crafted utility streetwear elevated to bespoke heights. Features perfectly balanced sand twill draping and heavy flat-pleated flap pockets lined with smooth silk.",
    materials: ["Premium Heavy Cotton Twill", "Sand Silk Sateen Linings", "Custom Brass Fasteners"],
    stylingTip: "Wear cropped or relaxed with light silk shirts and modern low-profile sneakers for a highly deliberate high-fashion utility statement.",
    specs: {
      origin: "Nimes, France & Abuja Atelier",
      fittingTime: "5 - 9 Days",
      finishing: "Reinforced triple-needle basted seams & hand-pleated utility panels"
    }
  },
  {
    id: "craftship-atelier",
    name: "The Perfectionist Yardage Detail",
    category: "craft",
    image: IMAGES.fabricDetail,
    description: "Behind every signature stitch is a legacy of custom drapes. We hand-chalk individual patterns onto natural wool fibers customized directly to your body's geometry.",
    materials: ["Bespoke Chalking", "Hand Pattern Daping", "Cotton Basting Thread"],
    stylingTip: "Ideal for learning the luxury tailoring story. Our signature basting stitch fits occur after fabric carbonization.",
    specs: {
      origin: "V.S Couture Atelier Workshop",
      fittingTime: "Immediate Draft",
      finishing: "Individually block printed and customized"
    }
  }
];

interface LookbookCollectionsProps {
  onSelectGarment: (category: GarmentType) => void;
}

export default function LookbookCollections({ onSelectGarment }: LookbookCollectionsProps) {
  const [filter, setFilter] = useState<"all" | "traditional" | "casual" | "corporate" | "cargo" | "craft" | "pants" | "skirt" | "bubu" | "picnic_wear">("all");
  const [selectedItem, setSelectedItem] = useState<CollectionItem | null>(null);

  const filteredItems = filter === "all" ? ITEMS : ITEMS.filter((item) => item.category === filter);

  return (
    <section id="collections" className="py-20 bg-[#1A1A1A] text-[#FAF7ED] relative overflow-hidden border-b border-[#D4C4B5]/20">
      {/* Absolute Decorative Circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#8B7355]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#8B7355]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs tracking-[0.25em] text-[#8B7355] uppercase font-mono font-bold mb-3"
          >
            HAUTE COUTURE CATALOG
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif text-[#FAF7ED] mb-6 font-light leading-tight"
          >
            Signature Masterpieces
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 60 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="h-[1px] bg-[#8B7355] mx-auto mb-6"
          />
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-neutral-350 text-sm leading-relaxed font-light"
          >
            Each garment is constructed with meticulous precision, capturing your exact line structures to celebrate modern confidence and classic grace.
          </motion.p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center flex-wrap gap-2 mb-12">
          {([
            { label: "All Curate", value: "all" },
            { label: "Luxury Pants", value: "pants" },
            { label: "Bespoke Skirts", value: "skirt" },
            { label: "Cargo Utility", value: "cargo" },
            { label: "Regal Bubu", value: "bubu" },
            { label: "Picnic Luxury", value: "picnic_wear" },
            { label: "Corporate Wear", value: "corporate" },
            { label: "Traditional Wear", value: "traditional" },
            { label: "Casual Luxury", value: "casual" },
            { label: "The Atelier Craft", value: "craft" }
          ] as const).map((tab) => (
            <button
              key={tab.value}
              id={`tab-filter-${tab.value}`}
              onClick={() => setFilter(tab.value)}
              className={`px-5 py-2.5 text-xs tracking-wider uppercase font-sans border transition-all duration-305 rounded-full ${
                filter === tab.value
                  ? "bg-[#8B7355] border-[#8B7355] text-white font-medium shadow-lg shadow-[#8B7355]/20"
                  : "border-[#D4C4B5]/20 text-[#FAF7ED]/60 hover:text-white hover:border-[#8B7355]/40"
               }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grid of Items */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                id={`collection-card-${item.id}`}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group flex flex-col h-full bg-[#1A1A1A] border border-[#D4C4B5]/10 rounded-none overflow-hidden hover:border-[#8B7355]/50 transition-all duration-500 hover:shadow-2xl hover:shadow-[#8B7355]/5"
              >
                {/* Image container */}
                <div className="relative aspect-[4/3] overflow-hidden bg-neutral-900 border-b border-neutral-800">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Quick-action tag */}
                  <span className="absolute top-4 right-4 bg-[#1A1A1A]/90 text-[10px] tracking-widest uppercase text-[#8B7355] px-3 py-1 border border-[#8B7355]/30 rounded-full font-mono backdrop-blur-sm">
                    {item.category === "traditional" ? "Traditional" : item.category === "casual" ? "Casual" : item.category === "corporate" ? "Corporate" : item.category === "cargo" ? "Cargo Utility" : item.category === "pants" ? "Tailored Pants" : item.category === "skirt" ? "Bespoke Skirt" : item.category === "bubu" ? "Regal Bubu" : item.category === "picnic_wear" ? "Picnic Wear" : "Atelier"}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-serif text-[#FAF7ED] group-hover:text-white transition-colors duration-300 mb-2">
                    {item.name}
                  </h3>
                  <p className="text-neutral-400 text-xs font-light leading-relaxed mb-6 flex-grow line-clamp-3">
                    {item.description}
                  </p>

                  {/* Highlight Materials */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {item.materials.slice(0, 2).map((material, i) => (
                      <span key={i} className="text-[10px] bg-neutral-900/60 text-neutral-300 px-2 py-1 rounded-none border border-neutral-800/80">
                        {material}
                      </span>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="flex items-center justify-between pt-4 border-t border-[#D4C4B5]/10 mt-auto">
                    <button
                      id={`btn-view-details-${item.id}`}
                      onClick={() => setSelectedItem(item)}
                      className="text-xs text-[#8B7355] font-sans tracking-wider uppercase hover:text-[#FAF7ED] transition-colors duration-300 flex items-center gap-1.5"
                    >
                      Inspect Blueprint <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button
                      id={`btn-configure-${item.id}`}
                      onClick={() => {
                        const targetCategory = 
                          item.category === "traditional" ? "traditional_wear" :
                          item.category === "casual" ? "casual_wear" :
                          item.category === "cargo" ? "cargo_pants" :
                          item.category === "corporate" ? "corporate_outfit" :
                          item.category === "pants" ? "pants" :
                          item.category === "skirt" ? "skirt" :
                          item.category === "bubu" ? "bubu" :
                          item.category === "picnic_wear" ? "picnic_wear" : "power_blazer";
                        onSelectGarment(targetCategory);
                        const el = document.getElementById("atelier-planner-section");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="text-[10px] tracking-wider uppercase text-neutral-400 hover:text-white font-mono bg-neutral-900/40 hover:bg-[#8B7355]/10 px-3 py-1.5 rounded-none border border-neutral-800 transition-all duration-300"
                    >
                      Draft Fits
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Modal for Details */}
        <AnimatePresence>
          {selectedItem && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-neutral-950/90 z-50 flex items-center justify-center p-4 backdrop-blur-md"
              onClick={() => setSelectedItem(null)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="bg-[#1A1A1A] border border-[#D4C4B5]/20 rounded-none p-6 md:p-8 max-w-2xl w-full text-white relative shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  id="close-lookbook-modal"
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-5 right-5 text-neutral-400 hover:text-white text-lg font-sans w-8 h-8 flex items-center justify-center rounded-none bg-black/40 border border-[#D4C4B5]/20 transition-colors"
                >
                  ✕
                </button>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-5 h-48 md:h-72 rounded-none overflow-hidden border border-[#D4C4B5]/10 bg-neutral-950">
                    <img
                      src={selectedItem.image}
                      alt={selectedItem.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="md:col-span-7">
                    <span className="text-[10px] text-[#8B7355] font-mono tracking-widest uppercase">
                      COUTURE SPECIFICATION
                    </span>
                    <h3 className="text-2xl font-serif text-white mt-1 mb-3">
                      {selectedItem.name}
                    </h3>
                    <p className="text-xs text-neutral-300 font-light leading-relaxed mb-4">
                      {selectedItem.description}
                    </p>

                    <div className="space-y-3 mb-5 py-3 border-y border-[#D4C4B5]/10">
                      <div className="flex items-center gap-2 text-xs">
                        <Layers size={14} className="text-[#8B7355] shrink-0" />
                        <span className="font-sans text-neutral-400">Originated Fabrics:</span>
                        <span className="font-medium text-[#FAF7ED]">{selectedItem.specs.origin}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <Ruler size={14} className="text-[#8B7355] shrink-0" />
                        <span className="font-sans text-neutral-400">Fitting Handcraft:</span>
                        <span className="font-medium text-[#FAF7ED]">{selectedItem.specs.finishing}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <Shield size={14} className="text-[#8B7355] shrink-0" />
                        <span className="font-sans text-neutral-400">Atelier Timeline:</span>
                        <span className="font-medium text-[#FAF7ED]">{selectedItem.specs.fittingTime}</span>
                      </div>
                    </div>

                    <div className="bg-black/30 p-4 rounded-none border border-[#D4C4B5]/10">
                      <div className="flex items-center gap-1.5 text-[10px] text-[#8B7355] font-mono uppercase tracking-wider mb-1.5">
                        <Sparkles size={11} /> Designer Styling Guidelines
                      </div>
                      <p className="text-neutral-400 text-xs leading-relaxed italic font-light">
                        "{selectedItem.stylingTip}"
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
