import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BRAND, BrandLogoMark } from "../config/brand";

/**
 * Header
 * -----------------------------------------------------------------------------
 * Always-visible navigation bar inside the top of the cream studio card.
 * - Mobile (< 768px): Fluid single-row header with clamp()-scaled logo & wordmark
 *   on the left, Bag / Close + 44px hamburger button on the right, and an
 *   overlaying slide-down dropdown menu that never alters page height.
 * - Desktop (>= 768px): Pixel-identical single-row header.
 */
export default function Header({
  activeView,
  onNavigate,
  isProductOpen,
  onCloseProduct,
  bagCount,
  onOpenBag,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerWrapperRef = useRef(null);

  // Close mobile dropdown on outside tap/click or Escape key
  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e) => {
      if (
        headerWrapperRef.current &&
        !headerWrapperRef.current.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [menuOpen]);

  const handleMobileNav = (targetView) => {
    if (isProductOpen) onCloseProduct();
    onNavigate(activeView === targetView ? "home" : targetView);
    setMenuOpen(false);
  };

  return (
    <div ref={headerWrapperRef} className="relative z-30">
      <header className="relative z-30 flex items-center justify-between px-[clamp(0.875rem,4vw,1.5rem)] py-[clamp(0.35rem,1dvh,0.625rem)] md:px-11 md:py-5 bg-[#F4F2EA] border-b border-[#E3E0D6]">
        {/* Left: Inline SVG Logo + Wordmark */}
        <button
          type="button"
          onClick={() => {
            setMenuOpen(false);
            if (isProductOpen) onCloseProduct();
            onNavigate("home");
          }}
          className="min-h-[44px] min-w-[44px] md:min-h-0 md:min-w-0 flex items-center gap-[clamp(0.4rem,1.6vw,0.625rem)] md:gap-2.5 text-left cursor-pointer focus:outline-none group shrink-0"
          aria-label={`${BRAND.wordmark}${BRAND.suffix} home`}
        >
          <BrandLogoMark
            className="w-[clamp(1.05rem,4.6vw,1.35rem)] h-[clamp(1.05rem,4.6vw,1.35rem)] md:w-[24px] md:h-[24px] transition-transform duration-300 group-hover:scale-105 shrink-0"
            color="#141414"
          />
          <span className="text-[clamp(0.95rem,4.2vw,1.1875rem)] md:text-[21px] font-bold tracking-[-0.03em] leading-none whitespace-nowrap">
            <span className="text-[#141414] transition-opacity group-hover:opacity-80">
              {BRAND.wordmark}
            </span>
            <span className="text-[#4A6CF7]">{BRAND.suffix}</span>
          </span>
        </button>

        {/* Center: Studio Metadata (Desktop only, unchanged) */}
        <div className="hidden md:block text-[9.5px] uppercase tracking-[0.22em] text-[#85827B] font-medium select-none">
          {BRAND.uppercaseName} / {BRAND.taglineLabel}
        </div>

        {/* Mobile Right: Bag (0) / Close × + 44px Hamburger button */}
        <div className="flex md:hidden items-center gap-1 shrink-0">
          {isProductOpen ? (
            <motion.button
              key="mobile-close-btn"
              type="button"
              initial={{ opacity: 0, y: -3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 3 }}
              transition={{ duration: 0.2 }}
              onClick={() => {
                setMenuOpen(false);
                onCloseProduct();
              }}
              className="min-h-[44px] min-w-[44px] px-1.5 flex items-center justify-end gap-1.5 text-[clamp(0.58rem,2.4vw,0.6875rem)] uppercase tracking-[0.18em] font-medium text-[#141414] hover:text-[#4A6CF7] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Close</span>
              <span className="text-[0.875rem] leading-none font-normal">×</span>
            </motion.button>
          ) : (
            <motion.button
              key="mobile-bag-btn"
              type="button"
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.2 }}
              onClick={() => {
                setMenuOpen(false);
                onOpenBag();
              }}
              className="min-h-[44px] min-w-[44px] px-1.5 flex items-center justify-end text-[clamp(0.58rem,2.4vw,0.6875rem)] uppercase tracking-[0.18em] font-medium text-[#141414] hover:text-[#4A6CF7] transition-colors cursor-pointer whitespace-nowrap"
            >
              Bag ({bagCount})
            </motion.button>
          )}

          {/* >= 44px Hamburger / Close Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center text-[#141414] cursor-pointer focus:outline-none"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            >
              {menuOpen ? (
                <>
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="18" y1="6" x2="6" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" y1="8.5" x2="20" y2="8.5" />
                  <line x1="4" y1="15.5" x2="20" y2="15.5" />
                </>
              )}
            </svg>
          </button>
        </div>

        {/* Desktop Right: Collection, About, Bag / Close × (Unchanged on >= 768px) */}
        <nav className="hidden md:flex items-center gap-7 text-[10px] uppercase tracking-[0.18em] font-medium">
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
              className="text-[#141414] hover:text-[#4A6CF7] transition-colors cursor-pointer whitespace-nowrap"
            >
              Bag ({bagCount})
            </motion.button>
          )}
        </nav>
      </header>

      {/* Mobile Slide-Down Overlay Drawer (absolute, doesn't alter page height) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            key="mobile-dropdown"
            aria-label="Mobile menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden absolute left-0 right-0 top-full z-20 bg-[#F4F2EA] border-b border-[#E3E0D6] rounded-b-[1.125rem] shadow-[0_16px_36px_rgba(20,20,20,0.10)] px-[clamp(0.875rem,4vw,1.5rem)] py-1.5 flex flex-col divide-y divide-[#E3E0D6]/70"
          >
            <button
              type="button"
              onClick={() => handleMobileNav("collection")}
              className={`min-h-[48px] w-full flex items-center justify-between text-left text-[clamp(0.625rem,2.6vw,0.75rem)] uppercase tracking-[0.2em] font-medium cursor-pointer transition-colors ${
                activeView === "collection" && !isProductOpen
                  ? "text-[#4A6CF7]"
                  : "text-[#141414] hover:text-[#4A6CF7]"
              }`}
            >
              <span>Collection</span>
              <span className="text-[clamp(0.55rem,2.2vw,0.65rem)] text-[#8E8B84]">
                06
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleMobileNav("about")}
              className={`min-h-[48px] w-full flex items-center justify-between text-left text-[clamp(0.625rem,2.6vw,0.75rem)] uppercase tracking-[0.2em] font-medium cursor-pointer transition-colors ${
                activeView === "about" && !isProductOpen
                  ? "text-[#4A6CF7]"
                  : "text-[#141414] hover:text-[#4A6CF7]"
              }`}
            >
              <span>About</span>
              <span className="text-[clamp(0.55rem,2.2vw,0.65rem)] text-[#8E8B84]">
                {BRAND.uppercaseName}
              </span>
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
