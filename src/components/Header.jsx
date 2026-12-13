import React from "react";
import { motion } from "framer-motion";
import { BRAND, BrandLogoMark } from "../config/brand";

/**
 * Header
 * -----------------------------------------------------------------------------
 * Always-visible navigation bar inside the top of the cream studio card.
 * - Left: inline SVG circle "d" logo + wordmark (`demo.wear`)
 * - Center: subtle uppercase descriptor (`DEMO / STUDIO GOODS`)
 * - Right: Collection, About, and either Bag (count) or "Close ×"
 */
export default function Header({
  activeView,
  onNavigate,
  isProductOpen,
  onCloseProduct,
  bagCount,
  onOpenBag,
}) {
  return (
    <header className="relative z-30 flex items-center justify-between px-5 sm:px-8 md:px-11 py-4 sm:py-5 border-b border-[#E3E0D6]">
      {/* Left: Inline SVG Logo + Wordmark */}
      <button
        type="button"
        onClick={() => {
          if (isProductOpen) onCloseProduct();
          onNavigate("home");
        }}
        className="flex items-center gap-2.5 text-left cursor-pointer focus:outline-none group"
        aria-label={`${BRAND.wordmark}${BRAND.suffix} home`}
      >
        <BrandLogoMark
          className="w-[22px] h-[22px] sm:w-[24px] sm:h-[24px] transition-transform duration-300 group-hover:scale-105"
          color="#141414"
        />
        <span className="text-lg sm:text-[21px] font-bold tracking-[-0.03em] leading-none">
          <span className="text-[#141414] transition-opacity group-hover:opacity-80">
            {BRAND.wordmark}
          </span>
          <span className="text-[#4A6CF7]">{BRAND.suffix}</span>
        </span>
      </button>

      {/* Center: Studio Metadata */}
      <div className="hidden md:block text-[9.5px] uppercase tracking-[0.22em] text-[#85827B] font-medium select-none">
        {BRAND.uppercaseName} / {BRAND.taglineLabel}
      </div>

      {/* Right: Navigation + Bag / Close × */}
      <nav className="flex items-center gap-4 sm:gap-7 text-[9.5px] sm:text-[10px] uppercase tracking-[0.18em] font-medium">
        <button
          type="button"
          onClick={() => {
            if (isProductOpen) onCloseProduct();
            onNavigate(activeView === "collection" ? "home" : "collection");
          }}
          className={`cursor-pointer transition-colors duration-200 ${
            activeView === "collection" && !isProductOpen
              ? "text-[#141414]"
              : "text-[#6D6B65] hover:text-[#141414]"
          }`}
        >
          Collection
        </button>

        <button
          type="button"
          onClick={() => {
            if (isProductOpen) onCloseProduct();
            onNavigate(activeView === "about" ? "home" : "about");
          }}
          className={`cursor-pointer transition-colors duration-200 ${
            activeView === "about" && !isProductOpen
              ? "text-[#141414]"
              : "text-[#6D6B65] hover:text-[#141414]"
          }`}
        >
          About
        </button>

        {isProductOpen ? (
          <motion.button
            key="close-btn"
            type="button"
            initial={{ opacity: 0, y: -3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 3 }}
            transition={{ duration: 0.2 }}
            onClick={onCloseProduct}
            className="flex items-center gap-1.5 text-[#141414] hover:text-[#4A6CF7] transition-colors cursor-pointer"
          >
            <span>Close</span>
            <span className="text-[13px] leading-none font-normal">×</span>
          </motion.button>
        ) : (
          <motion.button
            key="bag-btn"
            type="button"
            initial={{ opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -3 }}
            transition={{ duration: 0.2 }}
            onClick={onOpenBag}
            className="text-[#141414] hover:text-[#4A6CF7] transition-colors cursor-pointer"
          >
            Bag ({bagCount})
          </motion.button>
        )}
      </nav>
    </header>
  );
}
