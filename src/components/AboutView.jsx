import React from "react";
import { motion } from "framer-motion";
import { BRAND_CONFIG } from "../data/brand";

/**
 * AboutView
 * -----------------------------------------------------------------------------
 * Minimal editorial brand story section matching The Hanger Clothing's
 * streetwear ethos and the studio palette.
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
      title: "Change Your Aesthetics",
      copy: "Drop shoulders, bound necklines, and deep rib cuffs designed for everyday streetwear rotation—moving cleanly between studio hours and the street.",
    },
    {
      index: "03",
      title: "Weekly Drop · No Restock",
      copy: "Instead of mass seasonal runs, The Hanger Clothing releases numbered small-batch capsules in muted mineral tones—once a drop sells out, it stays archived.",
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
            ABOUT / {BRAND_CONFIG.fullName} ({BRAND_CONFIG.handle})
          </p>
          <h2 className="mt-3 text-3xl sm:text-[44px] font-bold tracking-[-0.03em] leading-[1.03] text-[#141414]">
            Place where you change
            <br />
            your aesthetics<span className="text-[#4A6CF7]">.</span>
          </h2>
        </div>

        <div className="lg:col-span-5 space-y-4 lg:pt-6">
          <p className="text-[15px] leading-[1.6] text-[#2B2A27]">
            <strong className="font-semibold">{BRAND_CONFIG.fullName}</strong> (
            {BRAND_CONFIG.handle}) is an independent streetwear label built
            around heavy fabric weights, clean silhouettes, and limited weekly
            drops with zero restocks.
          </p>
          <p className="text-[13px] leading-[1.65] text-[#6D6B65]">
            Capsule 001 brings together six foundational studio pieces—tanks,
            boxy tees, hoodies, and crewnecks—finished with tonal washes and
            our signature hanger emblem.
          </p>
          <button
            type="button"
            onClick={onExploreCollection}
            className="mt-2 inline-flex items-center px-5 py-2.5 rounded-[5px] bg-[#4A6CF7] hover:bg-[#3A5CE6] text-white text-[11.5px] font-medium transition-colors cursor-pointer"
          >
            View Capsule 001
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
