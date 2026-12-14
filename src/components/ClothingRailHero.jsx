import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Check, ShoppingBag, X } from "lucide-react";
import { BRAND } from "../config/brand";
import HangingTag from "./HangingTag";
import GarmentImage from "./GarmentImage";

/**
 * Shared spring curve (~550-650ms settle) for moving garments between
 * the horizontal rail and the centered Product Detail stage.
 */
const GARMENT_SPRING = {
  type: "spring",
  stiffness: 205,
  damping: 26,
  mass: 0.92,
};

/**
 * ClothingRailHero
 * -----------------------------------------------------------------------------
 * Houses both the Home Rail view and the Product Detail view inside one
 * continuous stage so Framer Motion `layoutId` animates the garment cleanly
 * between its hanger slot and center focus while the rest of the rail blurs.
 *
 * - Mobile (< 768px): Fluid layout using %, vw, dvh, rem, and clamp(). The
 *   carousel section takes remaining flex space (flex-1 min-h-0) and each
 *   garment scales proportionally inside it. On short landscape viewports,
 *   the container scrolls naturally instead of clipping.
 * - Desktop (>= 768px): Exact approved 4-column rail and side-tag detail layout.
 */
export default function ClothingRailHero({
  products,
  selectedProduct,
  onSelectProduct,
  onAddToBag,
  onOpenBag,
}) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  const [railStart, setRailStart] = useState(0);
  const [mobileActiveIndex, setMobileActiveIndex] = useState(0);
  const [selectedColorKey, setSelectedColorKey] = useState(null);
  const [viewSide, setViewSide] = useState("front"); // "front" | "back"
  const [showExploreSheet, setShowExploreSheet] = useState(false);
  const [selectedSize, setSelectedSize] = useState("M");
  const [justAdded, setJustAdded] = useState(false);

  const mobileCarouselRef = useRef(null);

  // Sync mobile (< 768px) vs desktop (>= 768px) layout mode
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Reset detail controls whenever a different product opens
  useEffect(() => {
    if (selectedProduct) {
      setSelectedColorKey(selectedProduct.defaultColorKey);
      setViewSide("front");
      setShowExploreSheet(false);
      setSelectedSize("M");
      setJustAdded(false);
    }
  }, [selectedProduct]);

  const isDetailOpen = Boolean(selectedProduct);
  const visibleCount = 4; // Desktop always shows 4 garments
  const maxStart = Math.max(0, products.length - visibleCount);
  const visibleProducts = products.slice(railStart, railStart + visibleCount);

  const activeColor = selectedProduct
    ? selectedProduct.colors.find((c) => c.key === selectedColorKey) ||
      selectedProduct.colors[0]
    : null;

  // Desktop rail step handlers
  const handleSlideLeft = () => {
    setRailStart((prev) => Math.max(0, prev - 1));
  };

  const handleSlideRight = () => {
    setRailStart((prev) => Math.min(maxStart, prev + 1));
  };

  // Mobile scroll-snap carousel handlers
  const scrollMobileTo = (index) => {
    const el = mobileCarouselRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(products.length - 1, index));
    const width = el.clientWidth;
    el.scrollTo({ left: clamped * width, behavior: "smooth" });
    setMobileActiveIndex(clamped);
  };

  const handleMobileScroll = () => {
    const el = mobileCarouselRef.current;
    if (!el || el.clientWidth === 0) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    setMobileActiveIndex(Math.max(0, Math.min(products.length - 1, idx)));
  };

  const handleAddClick = () => {
    if (!selectedProduct || !activeColor) return;
    onAddToBag({
      product: selectedProduct,
      color: activeColor,
      size: selectedSize,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2200);
  };

  return (
    <LayoutGroup>
      <div className="relative flex-1 min-h-0 flex flex-col justify-between px-[clamp(0.875rem,4vw,1.5rem)] md:px-11 pt-[clamp(0.625rem,2dvh,1.25rem)] md:pt-9 pb-[clamp(0.45rem,1.4dvh,0.9rem)] md:pb-9 overflow-x-clip md:overflow-hidden md:min-h-[590px]">
        {/* ================================================================
            1. TOP HERO COPY (fades out when a product is open)
        ================================================================ */}
        <motion.div
          animate={{
            opacity: isDetailOpen ? 0 : 1,
            y: isDetailOpen ? -14 : 0,
          }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className={`relative z-10 flex flex-col md:flex-row md:items-start md:justify-between gap-[clamp(0.45rem,1.4dvh,0.85rem)] md:gap-6 shrink-0 ${
            isDetailOpen ? "pointer-events-none select-none" : ""
          }`}
        >
          {/* Big Headline */}
          <h1 className="text-[clamp(1.75rem,8.4vw,2.75rem)] md:text-[60px] font-bold tracking-[-0.035em] leading-[0.98] text-[#141414]">
            <span className="block">{BRAND.heroHeadlineLine1}</span>
            <span className="block">
              {BRAND.heroHeadlineLine2}
              <span className="text-[#4A6CF7]">.</span>
            </span>
          </h1>

          {/* Right Editorial Metadata */}
          <div className="md:w-[270px] lg:w-[295px] md:pt-1 space-y-[clamp(0.2rem,0.7dvh,0.45rem)] md:space-y-2.5">
            <p className="text-[clamp(0.55rem,2.3vw,0.65rem)] md:text-[9.5px] uppercase tracking-[0.2em] font-medium text-[#4A6CF7]">
              {BRAND.capsuleLabel} / {BRAND.uppercaseName}
            </p>
            <p className="text-[clamp(0.825rem,3.6vw,1rem)] md:text-[16.5px] leading-[1.32] md:leading-[1.34] text-[#1D1D1B] font-normal">
              <span className="block">{BRAND.heroTaglineLine1}</span>
              <span className="block">{BRAND.heroTaglineLine2}</span>
            </p>
            <p className="text-[clamp(0.5rem,2.1vw,0.575rem)] md:text-[8.5px] uppercase tracking-[0.18em] text-[#8E8B84] pt-0.5">
              {BRAND.heroMetaLine}
            </p>
          </div>
        </motion.div>

        {/* ================================================================
            2. CLOTHING RAIL LAYER (blurs & fades into background on detail)
        ================================================================ */}
        <motion.div
          animate={{
            filter: isDetailOpen ? "blur(7px)" : "blur(0px)",
            opacity: isDetailOpen ? 0.34 : 1,
            scale: isDetailOpen ? 0.985 : 1,
          }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className={`relative z-10 mt-[clamp(0.35rem,1.2dvh,1.1rem)] md:mt-8 flex-1 min-h-0 flex flex-col justify-center ${
            isDetailOpen ? "pointer-events-none" : ""
          }`}
        >
          {isMobile ? (
            /* ------------------------------------------------------------
               MOBILE RAIL (< 768px): Fluid flex-1 carousel showing one
               centered garment at a time with no peek, fluid labels, and
               centered arrows + pagination dots below.
            ------------------------------------------------------------ */
            <div className="relative flex-1 min-h-0 flex flex-col justify-center">
              <div className="relative flex-1 min-h-0 flex flex-col justify-center">
                {/* Continuous Metal Clothing Rail Bar behind hanger hooks */}
                <div
                  className="pointer-events-none absolute left-0 right-0 top-[clamp(0.55rem,1.8dvh,0.85rem)] z-0 flex items-center"
                  aria-hidden="true"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#9D9B94] shrink-0" />
                  <div className="h-[3px] flex-1 clothing-rail-bar rounded-full" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#9D9B94] shrink-0" />
                </div>

                {/* Scroll-snap horizontal track — 1 full garment per slide, centered */}
                <div
                  ref={mobileCarouselRef}
                  onScroll={handleMobileScroll}
                  className="flex-1 min-h-0 flex overflow-x-auto snap-x snap-mandatory no-scrollbar"
                >
                  {products.map((product) => {
                    const defaultColor =
                      product.colors.find(
                        (c) => c.key === product.defaultColorKey
                      ) || product.colors[0];
                    const isThisSelected = selectedProduct?.id === product.id;

                    return (
                      <div
                        key={product.id}
                        className="w-full shrink-0 snap-center snap-always flex flex-col items-center justify-center min-h-0 group"
                      >
                        {/* Garment Hook + Image Container scales fluids to remaining space */}
                        <div className="relative z-10 flex-1 min-h-[7rem] max-h-[42dvh] w-full flex items-start justify-center">
                          {!isThisSelected ? (
                            <motion.button
                              type="button"
                              layoutId={`garment-image-${product.id}`}
                              onClick={() => onSelectProduct(product)}
                              aria-label={`Inspect ${product.name}`}
                              transition={GARMENT_SPRING}
                              whileTap={{ scale: 0.98 }}
                              className="h-full w-full min-w-[44px] min-h-[44px] [container-type:size] flex items-start justify-center cursor-pointer focus:outline-none"
                            >
                              <GarmentImage
                                src={defaultColor.images.front}
                                alt={`${product.name} in ${defaultColor.label}`}
                                side="front"
                                chestLogo={product.chestLogo}
                                chestLogoColor={defaultColor.chestLogoColor}
                                fitContainer
                                className="drop-shadow-[0_14px_18px_rgba(20,20,20,0.08)]"
                              />
                            </motion.button>
                          ) : (
                            <div className="h-full w-full" aria-hidden="true" />
                          )}
                        </div>

                        {/* Centered Garment Metadata Label */}
                        <motion.div
                          animate={{ opacity: isDetailOpen ? 0 : 1 }}
                          transition={{ duration: 0.25 }}
                          className="mt-[clamp(0.3rem,1dvh,0.85rem)] w-full flex flex-col items-center text-center shrink-0"
                        >
                          <div className="text-[clamp(0.58rem,2.4vw,0.6875rem)] font-medium text-[#4A6CF7] tracking-[0.06em]">
                            {product.index}
                          </div>
                          <button
                            type="button"
                            onClick={() => onSelectProduct(product)}
                            className="min-h-[44px] min-w-[44px] -my-2 py-2 px-4 block text-center text-[clamp(0.9rem,3.8vw,1.05rem)] font-semibold tracking-[-0.01em] text-[#141414] cursor-pointer"
                          >
                            {product.name}
                          </button>
                          <div className="text-[clamp(0.5rem,2.1vw,0.575rem)] uppercase tracking-[0.14em] text-[#8E8B84]">
                            {product.subtitle}
                          </div>
                        </motion.div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Mobile Navigation Controls Below Rail (Centered, non-overlapping) */}
              <motion.div
                animate={{ opacity: isDetailOpen ? 0 : 1 }}
                transition={{ duration: 0.25 }}
                className="mt-[clamp(0.35rem,1.1dvh,0.75rem)] flex items-center justify-center gap-[clamp(0.5rem,2.5vw,0.875rem)] shrink-0"
              >
                <button
                  type="button"
                  onClick={() => scrollMobileTo(mobileActiveIndex - 1)}
                  disabled={mobileActiveIndex === 0}
                  aria-label="Previous garment"
                  className={`min-w-[44px] min-h-[44px] w-[clamp(2.75rem,10vw,3rem)] h-[clamp(2.75rem,10vw,3rem)] rounded-full bg-[#FAF8F3] border border-[#DFDCD2] shadow-sm flex items-center justify-center text-[#141414] transition-opacity ${
                    mobileActiveIndex === 0
                      ? "opacity-40 cursor-default"
                      : "cursor-pointer active:scale-95"
                  }`}
                >
                  <ChevronLeft className="w-4 h-4 stroke-[1.75]" />
                </button>

                {/* Pagination Dots */}
                <div
                  className="flex items-center gap-[clamp(0.3rem,1.2vw,0.45rem)] px-1"
                  aria-hidden="true"
                >
                  {products.map((p, idx) => (
                    <span
                      key={p.id}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === mobileActiveIndex
                          ? "w-4 bg-[#4A6CF7]"
                          : "w-1.5 bg-[#C8C4B9]"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => scrollMobileTo(mobileActiveIndex + 1)}
                  disabled={mobileActiveIndex >= products.length - 1}
                  aria-label="Next garment"
                  className={`min-w-[44px] min-h-[44px] w-[clamp(2.75rem,10vw,3rem)] h-[clamp(2.75rem,10vw,3rem)] rounded-full bg-[#FAF8F3] border border-[#DFDCD2] shadow-sm flex items-center justify-center text-[#141414] transition-opacity ${
                    mobileActiveIndex >= products.length - 1
                      ? "opacity-40 cursor-default"
                      : "cursor-pointer active:scale-95"
                  }`}
                >
                  <ChevronRight className="w-4 h-4 stroke-[1.75]" />
                </button>
              </motion.div>
            </div>
          ) : (
            /* ------------------------------------------------------------
               DESKTOP RAIL (>= 768px): Exact approved 4-column rail
            ------------------------------------------------------------ */
            <div className="relative">
              {/* Horizontal Metal Clothing Rail Bar — aligned to hanger hook curve */}
              <div
                className="pointer-events-none absolute left-2 right-2 top-[16px] z-0 flex items-center"
                aria-hidden="true"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#9D9B94] shrink-0" />
                <div className="h-[3px] flex-1 clothing-rail-bar rounded-full" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#9D9B94] shrink-0" />
              </div>

              {/* Left Rail Arrow */}
              <motion.button
                type="button"
                onClick={handleSlideLeft}
                disabled={railStart === 0}
                aria-label="Previous garments"
                animate={{
                  opacity: isDetailOpen ? 0 : railStart === 0 ? 0.42 : 1,
                }}
                transition={{ duration: 0.25 }}
                className={`absolute -left-4 top-[155px] z-20 w-8 h-8 rounded-full bg-[#FAF8F3] border border-[#DFDCD2] shadow-sm flex items-center justify-center text-[#141414] transition-transform ${
                  railStart === 0
                    ? "cursor-default"
                    : "cursor-pointer hover:scale-105 hover:border-[#4A6CF7]"
                }`}
              >
                <ChevronLeft className="w-4 h-4 stroke-[1.75]" />
              </motion.button>

              {/* Right Rail Arrow */}
              <motion.button
                type="button"
                onClick={handleSlideRight}
                disabled={railStart >= maxStart}
                aria-label="Next garments"
                animate={{
                  opacity: isDetailOpen ? 0 : railStart >= maxStart ? 0.42 : 1,
                }}
                transition={{ duration: 0.25 }}
                className={`absolute -right-4 top-[155px] z-20 w-8 h-8 rounded-full bg-[#FAF8F3] border border-[#DFDCD2] shadow-sm flex items-center justify-center text-[#141414] transition-transform ${
                  railStart >= maxStart
                    ? "cursor-default"
                    : "cursor-pointer hover:scale-105 hover:border-[#4A6CF7]"
                }`}
              >
                <ChevronRight className="w-4 h-4 stroke-[1.75]" />
              </motion.button>

              {/* 4-column Garment Slots */}
              <div className="grid grid-cols-4 gap-5 px-7">
                {visibleProducts.map((product) => {
                  const defaultColor =
                    product.colors.find(
                      (c) => c.key === product.defaultColorKey
                    ) || product.colors[0];
                  const isThisSelected = selectedProduct?.id === product.id;

                  return (
                    <div
                      key={product.id}
                      className="flex flex-col items-center group"
                    >
                      {/* Garment Hook + Image Container */}
                      <div className="relative z-10 h-[275px] w-full flex items-start justify-center">
                        {!isThisSelected ? (
                          <motion.button
                            type="button"
                            layoutId={`garment-image-${product.id}`}
                            onClick={() => onSelectProduct(product)}
                            aria-label={`Inspect ${product.name}`}
                            transition={GARMENT_SPRING}
                            whileHover={{
                              y: -5,
                              rotate: -1.6,
                              transition: {
                                type: "spring",
                                stiffness: 260,
                                damping: 15,
                              },
                            }}
                            whileTap={{ scale: 0.98 }}
                            style={{ transformOrigin: "50% 4%" }}
                            className="h-full w-full [container-type:size] flex items-start justify-center cursor-pointer focus:outline-none"
                          >
                            <GarmentImage
                              src={defaultColor.images.front}
                              alt={`${product.name} in ${defaultColor.label}`}
                              side="front"
                              chestLogo={product.chestLogo}
                              chestLogoColor={defaultColor.chestLogoColor}
                              fitContainer
                              className="drop-shadow-[0_14px_18px_rgba(20,20,20,0.08)] transition-[filter] duration-300 group-hover:drop-shadow-[0_18px_24px_rgba(20,20,20,0.13)]"
                            />
                          </motion.button>
                        ) : (
                          <div className="h-full w-full" aria-hidden="true" />
                        )}
                      </div>

                      {/* Garment Metadata Label */}
                      <motion.div
                        animate={{ opacity: isDetailOpen ? 0 : 1 }}
                        transition={{ duration: 0.25 }}
                        className="mt-4 w-full max-w-[168px] text-left"
                      >
                        <div className="text-[10px] font-medium text-[#4A6CF7] tracking-[0.06em]">
                          {product.index}
                        </div>
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="mt-0.5 block text-left text-[14.5px] font-semibold tracking-[-0.01em] text-[#141414] group-hover:text-[#4A6CF7] transition-colors cursor-pointer"
                        >
                          {product.name}
                        </button>
                        <div className="mt-0.5 text-[8.5px] uppercase tracking-[0.14em] text-[#8E8B84]">
                          {product.subtitle}
                        </div>
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </motion.div>

        {/* ================================================================
            3. PRODUCT DETAIL OVERLAY (shared-layout centered garment + tags)
        ================================================================ */}
        <AnimatePresence>
          {selectedProduct && activeColor && (
            <motion.div
              key="product-detail-stage"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0 z-20 flex flex-col items-center overflow-y-auto no-scrollbar px-[clamp(0.875rem,4vw,1.5rem)] md:px-8 py-[clamp(0.45rem,1.4dvh,1rem)] md:py-5 pointer-events-auto md:pointer-events-none"
            >
              <div className="my-auto w-full flex flex-col items-center">
                {/* Center Garment + Desktop Right-side Tags Row */}
                <div className="relative flex flex-col md:flex-row items-center md:items-start justify-center w-full max-w-[640px]">
                  {/* Shared-layout scaled garment: springs cleanly from rail slot */}
                  <motion.div
                    layoutId={`garment-image-${selectedProduct.id}`}
                    transition={GARMENT_SPRING}
                    className="pointer-events-auto relative h-[clamp(10rem,34dvh,22rem)] max-h-[clamp(30dvh,42dvh,50dvh)] md:max-h-none md:h-[345px] flex items-center justify-center"
                  >
                    {/* Crossfade between Front / Back and Colour variants */}
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`${activeColor.key}-${viewSide}`}
                        initial={{ opacity: 0, scale: 0.985 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.985 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full max-h-full max-w-full flex items-center justify-center"
                      >
                        <GarmentImage
                          src={activeColor.images[viewSide]}
                          alt={`${selectedProduct.name} — ${activeColor.label} (${viewSide})`}
                          side={viewSide}
                          chestLogo={selectedProduct.chestLogo}
                          chestLogoColor={activeColor.chestLogoColor}
                          className="h-full max-h-full max-w-full drop-shadow-[0_24px_34px_rgba(20,20,20,0.14)]"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </motion.div>

                  {/* Hanging Colour Tags:
                      - Mobile (< 768px): Horizontal centered row directly under garment
                      - Desktop (>= 768px): Hanging cleanly to the right of the garment */}
                  <div className="pointer-events-auto mt-[clamp(0.25rem,1dvh,0.75rem)] md:mt-0 md:absolute md:right-12 md:top-2 flex items-start justify-center gap-[clamp(0.65rem,3vw,0.9rem)] md:gap-4">
                    {selectedProduct.colors.map((color, idx) => (
                      <HangingTag
                        key={color.key}
                        color={color}
                        index={idx}
                        isSelected={activeColor.key === color.key}
                        onClick={() => setSelectedColorKey(color.key)}
                      />
                    ))}
                  </div>
                </div>

                {/* Centered Product Name, Label, Segmented Toggle, and CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="pointer-events-auto mt-[clamp(0.25rem,1.1dvh,0.75rem)] md:mt-4 flex flex-col items-center text-center"
                >
                  <h2 className="text-[clamp(1.15rem,5vw,1.5rem)] md:text-[28px] font-bold tracking-[-0.025em] leading-tight text-[#141414]">
                    {selectedProduct.name}
                  </h2>

                  {/* Dynamic BRAND / COLOUR label */}
                  <motion.p
                    key={activeColor.label}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22 }}
                    className="mt-0.5 md:mt-1 text-[clamp(0.55rem,2.3vw,0.625rem)] md:text-[9.5px] uppercase tracking-[0.2em] text-[#85827B]"
                  >
                    {BRAND.uppercaseName} / {activeColor.label}
                  </motion.p>

                  {/* Front / Back Segmented Control */}
                  <div
                    role="tablist"
                    aria-label="Garment angle"
                    className="mt-[clamp(0.35rem,1.3dvh,0.875rem)] md:mt-4 inline-flex items-center rounded-[6px] bg-[#FAF8F3] border border-[#E0DDD2] p-[3px] shadow-xs"
                  >
                    {["front", "back"].map((side) => {
                      const active = viewSide === side;
                      return (
                        <button
                          key={side}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setViewSide(side)}
                          className={`relative min-h-[44px] min-w-[4.5rem] md:min-h-0 md:min-w-0 px-4 py-1.5 text-[clamp(0.6875rem,2.8vw,0.75rem)] md:text-[11px] font-medium capitalize rounded-[4px] transition-colors cursor-pointer flex items-center justify-center ${
                            active
                              ? "text-white"
                              : "text-[#5C5A54] hover:text-[#141414]"
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="front-back-pill"
                              transition={{
                                type: "spring",
                                stiffness: 380,
                                damping: 30,
                              }}
                              className="absolute inset-0 rounded-[4px] bg-[#141414]"
                            />
                          )}
                          <span className="relative z-10">{side}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Primary Blue CTA */}
                  <button
                    type="button"
                    onClick={() => setShowExploreSheet(true)}
                    className="mt-[clamp(0.35rem,1.3dvh,0.75rem)] md:mt-3 min-h-[44px] min-w-[44px] md:min-h-0 md:min-w-0 px-5 py-2.5 rounded-[5px] bg-[#4A6CF7] hover:bg-[#3A5CE6] active:scale-[0.98] text-white text-[clamp(0.7rem,2.8vw,0.75rem)] md:text-[11.5px] font-medium tracking-[0.01em] shadow-[0_8px_20px_rgba(74,108,247,0.24)] transition-all cursor-pointer"
                  >
                    Explore this piece
                  </button>
                </motion.div>
              </div>

              {/* Explore Piece Spec + Add-to-Bag Sheet */}
              <AnimatePresence>
                {showExploreSheet && (
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 14 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="pointer-events-auto fixed md:absolute bottom-3 md:bottom-7 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-1.5rem)] md:w-[calc(100%-2.5rem)] max-w-[440px] rounded-2xl bg-[#FAF8F3]/95 backdrop-blur-md border border-[#DFDCD2] p-4 md:p-5 shadow-[0_20px_50px_rgba(20,20,20,0.14)]"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[9px] uppercase tracking-[0.2em] text-[#4A6CF7] font-medium">
                          {selectedProduct.index} / {selectedProduct.weight}
                        </p>
                        <h3 className="mt-1 text-lg font-bold tracking-[-0.02em] text-[#141414]">
                          {selectedProduct.name} — ${selectedProduct.price}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowExploreSheet(false)}
                        aria-label="Close details"
                        className="min-w-[44px] min-h-[44px] md:min-w-0 md:min-h-0 flex items-center justify-center p-1 text-[#7D7B74] hover:text-[#141414] cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="mt-2 text-xs leading-relaxed text-[#5C5A54]">
                      {selectedProduct.description}
                    </p>

                    {/* Size Picker */}
                    <div className="mt-3 md:mt-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-3">
                      <span className="text-[9.5px] uppercase tracking-[0.18em] text-[#85827B]">
                        Size ({selectedProduct.fit})
                      </span>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {selectedProduct.sizes.map((size) => (
                          <button
                            key={size}
                            type="button"
                            onClick={() => setSelectedSize(size)}
                            className={`min-w-[44px] min-h-[44px] md:min-w-0 md:min-h-0 md:w-8 md:h-7 rounded text-[11px] md:text-[10.5px] font-medium transition-colors cursor-pointer ${
                              selectedSize === size
                                ? "bg-[#141414] text-white"
                                : "bg-[#EFECE3] text-[#5C5A54] hover:text-[#141414]"
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Add to Bag Actions */}
                    <div className="mt-4 flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={handleAddClick}
                        className="flex-1 min-h-[44px] md:min-h-0 flex items-center justify-center gap-2 py-2.5 px-4 rounded-[6px] bg-[#4A6CF7] hover:bg-[#3A5CE6] text-white text-xs font-medium transition-colors cursor-pointer"
                      >
                        {justAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>
                              Added ({activeColor.label} / {selectedSize})
                            </span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>Add to Bag — ${selectedProduct.price}</span>
                          </>
                        )}
                      </button>
                      {justAdded && (
                        <button
                          type="button"
                          onClick={() => {
                            setShowExploreSheet(false);
                            onOpenBag();
                          }}
                          className="min-h-[44px] md:min-h-0 py-2.5 px-3.5 rounded-[6px] border border-[#141414] text-[#141414] text-xs font-medium hover:bg-[#141414] hover:text-white transition-colors cursor-pointer"
                        >
                          View Bag
                        </button>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </LayoutGroup>
  );
}
