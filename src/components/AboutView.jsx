import React from "react";
import { motion } from "framer-motion";
import { BRAND } from "../config/brand";

/**
 * AboutView
 * -----------------------------------------------------------------------------
 * Minimal editorial brand story section reading all brand copy from `src/config/brand.js`.
 */
export default function AboutView({ onExploreCollection }) {
  const pillars = [
    {
      index: "01",
      title: "Dense Studio Cottons",
      copy: "Every tee, tank, and fleece silhouette is milled between 240 and 480 GSM using combed organic yarns for structure that softens without losing form.",
    },
    {
      index: "02",
      title: "Quiet Utility",
      copy: "Drop shoulders, bound necklines, and deep rib cuffs designed for long studio days—moving seamlessly between sketching, making, and off-duty hours.",
    },
    {
      index: "03",
      title: "Small-Batch Capsules",
      copy: "Rather than seasonal drops, we release numbered objects in muted mineral tones—black, warm ecru, dusty lavender, and enzyme-washed charcoal.",
    },
  ];

  return (
    <motion.div
      key="about-view"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="px-5 sm:px-8 md:px-11 py-8 sm:py-11 flex-1 flex flex-col justify-between"
    >
      {/* Top Story Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pb-8 border-b border-[#E3E0D6]">
        <div className="lg:col-span-7">
          <p className="text-[9.5px] uppercase tracking-[0.2em] font-medium text-[#4A6CF7]">
            {BRAND.aboutLabel}
          </p>
          <h2 className="mt-3 text-3xl sm:text-[44px] font-bold tracking-[-0.03em] leading-[1.03] text-[#141414]">
            {BRAND.aboutHeadlineLine1}
            <br />
            {BRAND.aboutHeadlineLine2}
            <span className="text-[#4A6CF7]">.</span>
          </h2>
        </div>

        <div className="lg:col-span-5 space-y-4 lg:pt-6">
          <p className="text-[15px] leading-[1.6] text-[#2B2A27]">
            {BRAND.aboutLead}
          </p>
          <p className="text-[13px] leading-[1.65] text-[#6D6B65]">
            {BRAND.aboutBody}
          </p>
          <button
            type="button"
            onClick={onExploreCollection}
            className="mt-2 inline-flex items-center min-h-[44px] md:min-h-0 px-5 py-2.5 rounded-[5px] bg-[#4A6CF7] hover:bg-[#3A5CE6] text-white text-[11.5px] font-medium transition-colors cursor-pointer"
          >
            View {BRAND.capsuleLabel}
          </button>
        </div>
      </div>

      {/* Three Editorial Pillars */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {pillars.map((pillar) => (
          <div key={pillar.index} className="space-y-2">
            <div className="text-[10px] font-medium text-[#4A6CF7] tracking-[0.1em]">
              {pillar.index}
            </div>
            <h3 className="text-base font-semibold text-[#141414]">
              {pillar.title}
            </h3>
            <p className="text-xs leading-[1.65] text-[#6D6B65]">
              {pillar.copy}
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
