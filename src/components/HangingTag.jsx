import React from "react";
import { motion } from "framer-motion";
import { BrandLogoMark } from "../config/brand";

/**
 * HangingTag
 * -----------------------------------------------------------------------------
 * Renders a tactile clothing price-tag suspended by a thin vertical string.
 * - Mobile (< 768px): Fluid compact tag (>= 44px tap target) in a centered
 *   horizontal row under the garment.
 * - Desktop (>= 768px): Exact original 40x58px tag hanging to the right.
 */
export default function HangingTag({ color, isSelected, onClick, index = 0 }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={`Select colour ${color.label}`}
      aria-pressed={isSelected}
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{
        duration: 0.45,
        delay: 0.14 + index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        rotate: index % 2 === 0 ? -3 : 3,
        y: -2,
        transition: { type: "spring", stiffness: 260, damping: 14 },
      }}
      style={{ transformOrigin: "50% 0%" }}
      className="group min-w-[44px] min-h-[44px] w-[clamp(2.75rem,11vw,3.1rem)] md:w-auto md:min-w-0 md:min-h-0 flex flex-col items-center cursor-pointer focus:outline-none select-none"
    >
      {/* Thin hanging string */}
      <span className="w-[1px] h-[clamp(0.4rem,1dvh,0.65rem)] md:h-9 bg-[#C7C3B8] block" />

      {/* Tag silhouette */}
      <span
        style={{
          backgroundColor: color.tagBg,
          color: color.tagText,
        }}
        className={`relative w-[clamp(2rem,8.5vw,2.35rem)] h-[clamp(2.2rem,9.5vw,2.65rem)] md:w-[40px] md:h-[58px] rounded-[4px] flex flex-col items-center justify-between py-[clamp(0.3rem,0.8dvh,0.45rem)] md:py-2 shadow-sm transition-all duration-200 ${
          isSelected
            ? "ring-2 ring-[#4A6CF7] ring-offset-2 ring-offset-[#F4F2EA] scale-[1.03]"
            : "border border-[#D8D4C9] opacity-85 group-hover:opacity-100"
        }`}
      >
        {/* Eyelet punch hole */}
        <span className="w-[5px] h-[5px] md:w-[6px] md:h-[6px] rounded-full bg-[#F4F2EA] border border-black/15" />

        {/* Placeholder circle "d" mark inside tag */}
        <BrandLogoMark
          className="w-[clamp(0.8rem,3.5vw,0.95rem)] h-[clamp(0.8rem,3.5vw,0.95rem)] md:w-[18px] md:h-[18px]"
          color={color.tagLogoColor}
        />

        <span className="h-[1px]" />
      </span>

      {/* Colour name label under tag */}
      <span
        className={`mt-1 md:mt-2 text-[clamp(0.48rem,2vw,0.575rem)] md:text-[9px] uppercase tracking-[0.14em] md:tracking-[0.16em] font-medium transition-colors whitespace-nowrap ${
          isSelected
            ? "text-[#141414]"
            : "text-[#8A8780] group-hover:text-[#141414]"
        }`}
      >
        {color.label}
      </span>
    </motion.button>
  );
}
