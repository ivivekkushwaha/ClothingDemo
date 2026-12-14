import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { ChevronLeft, ChevronRight, Check, ShoppingBag, X } from "lucide-react";
import { BRAND } from "../config/brand";
import HangingTag from "./HangingTag";
import GarmentImage from "./GarmentImage";
import {
  getCachedSrc,
  isImageReady,
  preloadImage,
  preloadProductAssets,
  scheduleIdlePreload,
  toRailSrc,
} from "../utils/imagePreload";

/**
 * Crisp ~300ms ease-out transition for shared-layout garment glide and
 * simultaneous detail overlay entrance/exit (transform & opacity only).
 */
const GARMENT_TRANSITION = {
  duration: 0.3,
  ease: [0.16, 1, 0.3, 1],
};

const FADE_OUT_TRANSITION = {
  duration: 0.18,
  ease: "easeOut",
};

/**
 * ProductDetailStage
 * -----------------------------------------------------------------------------
 * Keyed by `product.id` so `selectedColorKey` initializes synchronously from
 * `product.defaultColorKey` on the very first frame (zero wrong-colour flash).
 * Starts displaying the already-cached carousel image on frame 0 and upgrades
 * seamlessly to the 800px asset once preloaded & decoded.
 */
function ProductDetailStage({
  product,
  onAddToBag,
  onOpenBag,
}) {
  // Synchronous initialization — never set in useEffect
  const [selectedColorKey, setSelectedColorKey] = useState(
    () => product.defaultColorKey
  );
  const [viewSide, setViewSide] = useState("front");
  const [showExploreSheet, setShowExploreSheet] = useState(false);
  const [selectedSize, setSelectedSize] = useState("M");
  const [justAdded, setJustAdded] = useState(false);

  const activeColor =
    product.colors.find((c) => c.key === selectedColorKey) || product.colors[0];
  const targetHighRes = activeColor.images[viewSide];
  const targetFallback = toRailSrc(targetHighRes);

  // Initialize synchronously from in-memory cached blob URL (zero blank frame)
  const [displayedSrc, setDisplayedSrc] = useState(() =>
    isImageReady(targetHighRes)
      ? getCachedSrc(targetHighRes)
      : getCachedSrc(targetFallback)
  );

  // Preload all colourways/angles of open product in idle time
  useEffect(() => {
    return scheduleIdlePreload(() => preloadProductAssets(product));
  }, [product]);

  // Upgrade displayed image to decoded 800px asset without ever showing a blank gap
  useEffect(() => {
    let cancelled = false;
    if (isImageReady(targetHighRes)) {
      setDisplayedSrc(getCachedSrc(targetHighRes));
      return;
    }

    // If the 400w version of this new colour/side is already cached, show it immediately
    if (isImageReady(targetFallback)) {
      setDisplayedSrc(getCachedSrc(targetFallback));
    }

    preloadImage(targetHighRes).then((resolved) => {
      if (!cancelled && resolved) {
        setDisplayedSrc(resolved);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [targetHighRes, targetFallback]);

  const handleAddClick = () => {
    onAddToBag({
      product,
      color: activeColor,
      size: selectedSize,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2200);
  };

  return (
    <motion.div
      key="product-detail-stage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="absolute inset-0 z-20 flex flex-col items-center overflow-y-auto no-scrollbar px-[clamp(0.875rem,4vw,1.5rem)] md:px-8 py-[clamp(0.45rem,1.4dvh,1rem)] md:py-5 pointer-events-auto md:pointer-events-none"
    >
      <div className="my-auto w-full flex flex-col items-center">
        {/* Center Garment + Desktop Right-side Tags Row */}
        <div className="relative flex flex-col md:flex-row items-center md:items-start justify-center w-full max-w-[640px]">
          {/* Shared-layout scaled garment: pure transform glide in ~340ms */}
          <motion.div
            layoutId={`garment-image-${product.id}`}
            transition={GARMENT_TRANSITION}
            className="pointer-events-auto relative h-[clamp(10rem,34dvh,22rem)] max-h-[clamp(30dvh,42dvh,50dvh)] md:max-h-none md:h-[345px] aspect-[4/5] flex items-center justify-center"
          >
            <GarmentImage
              src={displayedSrc}
              originalSrc={targetHighRes}
              alt={`${product.name} — ${activeColor.label} (${viewSide})`}
              side={viewSide}
              chestLogo={product.chestLogo}
              chestLogoColor={activeColor.chestLogoColor}
              decoding="sync"
              className="h-full max-h-full max-w-full drop-shadow-[0_24px_34px_rgba(20,20,20,0.14)]"
            />
          </motion.div>

          {/* Hanging Colour Tags:
              - Mobile (< 768px): Horizontal centered row directly under garment
              - Desktop (>= 768px): Hanging cleanly to the right of the garment */}
          <div className="pointer-events-auto mt-[clamp(0.25rem,1dvh,0.75rem)] md:mt-0 md:absolute md:right-12 md:top-2 flex items-start justify-center gap-[clamp(0.65rem,3vw,0.9rem)] md:gap-4">
            {product.colors.map((color, idx) => (
              <HangingTag
                key={color.key}
                color={color}
                index={idx}
                isSelected={activeColor.key === color.key}
                onPrefetch={() => {
                  preloadImage(color.images.front);
                  preloadImage(color.images.back);
                }}
                onClick={() => setSelectedColorKey(color.key)}
              />
            ))}
          </div>
        </div>

        {/* Centered Product Name, Label, Segmented Toggle, and CTA */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          transition={{
            duration: 0.22,
            delay: 0.02,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="pointer-events-auto mt-[clamp(0.25rem,1.1dvh,0.75rem)] md:mt-4 flex flex-col items-center text-center"
        >
          <h2 className="text-[clamp(1.15rem,5vw,1.5rem)] md:text-[28px] font-bold tracking-[-0.025em] leading-tight text-[#141414]">
            {product.name}
          </h2>

          {/* Dynamic BRAND / COLOUR label */}
          <p className="mt-0.5 md:mt-1 text-[clamp(0.55rem,2.3vw,0.625rem)] md:text-[9.5px] uppercase tracking-[0.2em] text-[#85827B]">
            {BRAND.uppercaseName} / {activeColor.label}
          </p>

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
                  onPointerEnter={() => preloadImage(activeColor.images[side])}
                  onPointerDown={() => preloadImage(activeColor.images[side])}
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
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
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
            className="mt-[clamp(0.35rem,1.3dvh,0.75rem)] md:mt-3 min-h-[44px] min-w-[44px] md:min-h-0 md:min-w-0 px-5 py-2.5 rounded-[5px] bg-[#4A6CF7] hover:bg-[#3A5CE6] active:scale-[0.98] text-white text-[clamp(0.7rem,2.8vw,0.75rem)] md:text-[11.5px] font-medium tracking-[0.01em] shadow-[0_8px_20px_rgba(74,108,247,0.24)] transition-transform cursor-pointer"
          >
            Explore this piece
          </button>
        </motion.div>
      </div>

      {/* Explore Piece Spec + Add-to-Bag Sheet */}
      <AnimatePresence>
        {showExploreSheet && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto fixed md:absolute bottom-3 md:bottom-7 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-1.5rem)] md:w-[calc(100%-2.5rem)] max-w-[440px] rounded-2xl bg-[#FAF8F3]/95 backdrop-blur-md border border-[#DFDCD2] p-4 md:p-5 shadow-[0_20px_50px_rgba(20,20,20,0.14)]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#4A6CF7] font-medium">
                  {product.index} / {product.weight}
                </p>
                <h3 className="mt-1 text-lg font-bold tracking-[-0.02em] text-[#141414]">
                  {product.name} — ${product.price}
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
              {product.description}
            </p>

            {/* Size Picker */}
            <div className="mt-3 md:mt-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-3">
              <span className="text-[9.5px] uppercase tracking-[0.18em] text-[#85827B]">
                Size ({product.fit})
              </span>
              <div className="flex items-center gap-1.5 flex-wrap">
                {product.sizes.map((size) => (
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
                    <span>Add to Bag — ${product.price}</span>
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
  );
}

/**
 * ClothingRailHero
 * -----------------------------------------------------------------------------
 * Houses both the Home Rail view and the Product Detail view inside one
 * continuous stage so Framer Motion `layoutId` animates the garment cleanly
 * between its hanger slot and center focus using transform & opacity only.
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
  const [isDesktopDragging, setIsDesktopDragging] = useState(false);

  const shouldReduceMotion = useReducedMotion();
  const mobileCarouselRef = useRef(null);
  const desktopViewportRef = useRef(null);
  const railX = useMotionValue(0);
  const railAnimRef = useRef(null);
  const wheelSnapTimerRef = useRef(null);
  const dragStateRef = useRef({
    active: false,
    pointerId: null,
    captured: false,
    startClientX: 0,
    startTrackX: 0,
    maxMoved: 0,
    samples: [],
  });
  const suppressClickRef = useRef(false);

  // Sync mobile (< 768px) vs desktop (>= 768px) layout mode
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const isDetailOpen = Boolean(selectedProduct);
  const visibleCount = 4; // Desktop always shows 4 garments
  const maxStart = Math.max(0, products.length - visibleCount);

  // Compute exact 1-column step width (slotWidth + 20px gap-5) for desktop track
  const getDesktopStepPx = useCallback(() => {
    const vp = desktopViewportRef.current;
    if (!vp) return 260;
    return (vp.clientWidth + 20) / 4;
  }, []);

  const applyElastic = useCallback(
    (rawX, stepPx) => {
      const minX = -maxStart * stepPx;
      if (rawX > 0) return rawX * 0.15;
      if (rawX < minX) return minX + (rawX - minX) * 0.15;
      return rawX;
    },
    [maxStart]
  );

  const animateRailToIndex = useCallback(
    (index, instant = false) => {
      const clamped = Math.max(0, Math.min(maxStart, index));
      const targetX = -clamped * getDesktopStepPx();
      if (railAnimRef.current) {
        railAnimRef.current.stop();
        railAnimRef.current = null;
      }
      const reduceMotion =
        shouldReduceMotion ||
        (typeof window !== "undefined" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      if (instant || reduceMotion) {
        railX.set(targetX);
      } else {
        railAnimRef.current = animate(railX, targetX, {
          type: "spring",
          stiffness: 340,
          damping: 32,
          mass: 0.85,
        });
      }
      setRailStart(clamped);
    },
    [getDesktopStepPx, maxStart, railX, shouldReduceMotion]
  );

  // Keep desktop rail transform synced on resize
  useEffect(() => {
    if (isMobile) return;
    const vp = desktopViewportRef.current;
    if (!vp) return;
    const sync = () => {
      if (!dragStateRef.current.active) {
        railX.set(-railStart * getDesktopStepPx());
      }
    };
    sync();
    if (typeof ResizeObserver === "function") {
      const ro = new ResizeObserver(sync);
      ro.observe(vp);
      return () => ro.disconnect();
    }
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [isMobile, railStart, getDesktopStepPx, railX]);

  // Desktop trackpad two-finger horizontal swipe & Shift+Wheel support
  useEffect(() => {
    if (isMobile) return;
    const vp = desktopViewportRef.current;
    if (!vp) return;

    const handleWheel = (e) => {
      if (isDetailOpen) return;
      const isShiftWheel = e.shiftKey && Math.abs(e.deltaY) > 0;
      const isHorizontalSwipe =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 0;
      if (!isShiftWheel && !isHorizontalSwipe) return;

      e.preventDefault();
      if (railAnimRef.current) {
        railAnimRef.current.stop();
        railAnimRef.current = null;
      }
      const stepPx = getDesktopStepPx();
      const delta = isShiftWheel ? e.deltaY : e.deltaX;
      const nextRaw = railX.get() - delta;
      railX.set(applyElastic(nextRaw, stepPx));

      if (wheelSnapTimerRef.current) {
        window.clearTimeout(wheelSnapTimerRef.current);
      }
      wheelSnapTimerRef.current = window.setTimeout(() => {
        const nearest = Math.round(-railX.get() / getDesktopStepPx());
        animateRailToIndex(nearest);
      }, 120);
    };

    vp.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      vp.removeEventListener("wheel", handleWheel);
      if (wheelSnapTimerRef.current) {
        window.clearTimeout(wheelSnapTimerRef.current);
      }
    };
  }, [
    isMobile,
    isDetailOpen,
    getDesktopStepPx,
    applyElastic,
    animateRailToIndex,
    railX,
  ]);

  // Preload active carousel item's 800px image + second colourway during idle time
  useEffect(() => {
    if (isDetailOpen) return;
    if (isMobile) {
      const current = products[mobileActiveIndex];
      return scheduleIdlePreload(() => preloadProductAssets(current));
    }
    const visibleSlice = products.slice(railStart, railStart + visibleCount);
    return scheduleIdlePreload(() => {
      visibleSlice.forEach((p) => preloadProductAssets(p));
    });
  }, [isMobile, mobileActiveIndex, railStart, isDetailOpen, products]);

  // Desktop rail arrow handlers (sync with railX transform)
  const handleSlideLeft = () => {
    animateRailToIndex(railStart - 1);
  };

  const handleSlideRight = () => {
    animateRailToIndex(railStart + 1);
  };

  // Desktop pointer drag handlers
  const handleDesktopPointerDown = (e) => {
    if (isDetailOpen || e.button !== 0) return;
    if (railAnimRef.current) {
      railAnimRef.current.stop();
      railAnimRef.current = null;
    }
    const now = performance.now();
    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      captured: false,
      startClientX: e.clientX,
      startTrackX: railX.get(),
      maxMoved: 0,
      samples: [{ x: e.clientX, t: now }],
    };
    suppressClickRef.current = false;
  };

  const handleDesktopPointerMove = (e) => {
    const st = dragStateRef.current;
    if (!st.active || e.pointerId !== st.pointerId) return;
    const dx = e.clientX - st.startClientX;
    st.maxMoved = Math.max(st.maxMoved, Math.abs(dx));

    // Only capture pointer once drag threshold (> 4px) passes so normal clicks reach child buttons
    if (st.maxMoved > 4 && !st.captured) {
      st.captured = true;
      setIsDesktopDragging(true);
      try {
        desktopViewportRef.current?.setPointerCapture(e.pointerId);
      } catch {
        // Ignore capture failure on synthetic pointers
      }
    }

    if (st.maxMoved > 8) {
      suppressClickRef.current = true;
    }

    if (st.captured) {
      const stepPx = getDesktopStepPx();
      railX.set(applyElastic(st.startTrackX + dx, stepPx));
      const now = performance.now();
      st.samples.push({ x: e.clientX, t: now });
      if (st.samples.length > 6) st.samples.shift();
    }
  };

  const finishDesktopDrag = (e) => {
    const st = dragStateRef.current;
    if (!st.active || e.pointerId !== st.pointerId) return;
    st.active = false;
    setIsDesktopDragging(false);

    if (st.captured) {
      try {
        if (desktopViewportRef.current?.hasPointerCapture(e.pointerId)) {
          desktopViewportRef.current.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore
      }

      const stepPx = getDesktopStepPx();
      const currentX = railX.get();
      const now = performance.now();
      const recent = st.samples.filter((s) => now - s.t <= 110);
      let vx = 0; // px/ms
      if (recent.length >= 2) {
        const first = recent[0];
        const last = recent[recent.length - 1];
        const dt = last.t - first.t;
        if (dt > 0) vx = (last.x - first.x) / dt;
      }

      let targetIndex;
      if (Math.abs(vx) > 0.35) {
        // Quick flick advances at least 1 step in flick direction
        const projected = Math.round(-(currentX + vx * 120) / stepPx);
        const dirStep = vx < 0 ? railStart + 1 : railStart - 1;
        targetIndex =
          vx < 0 ? Math.max(dirStep, projected) : Math.min(dirStep, projected);
      } else {
        targetIndex = Math.round(-currentX / stepPx);
      }
      animateRailToIndex(targetIndex);
    }

    if (st.maxMoved > 8) {
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 60);
    }
  };

  const handleDesktopClickCapture = (e) => {
    if (suppressClickRef.current) {
      e.preventDefault();
      e.stopPropagation();
      suppressClickRef.current = false;
    }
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

  const prefetchOnTouch = (product) => {
    const defaultColor =
      product.colors.find((c) => c.key === product.defaultColorKey) ||
      product.colors[0];
    if (defaultColor) {
      preloadImage(defaultColor.images.front);
      preloadImage(defaultColor.images.back);
    }
  };

  return (
    <LayoutGroup>
      <div className="relative flex-1 min-h-0 flex flex-col justify-between px-[clamp(0.875rem,4vw,1.5rem)] md:px-11 pt-[clamp(0.625rem,2dvh,1.25rem)] md:pt-9 pb-[clamp(0.45rem,1.4dvh,0.9rem)] md:pb-9 overflow-x-clip md:overflow-hidden md:min-h-[590px]">
        {/* ================================================================
            1. TOP HERO COPY (fades out opacity-only over ~200ms)
        ================================================================ */}
        <motion.div
          animate={{
            opacity: isDetailOpen ? 0 : 1,
            y: isDetailOpen ? -8 : 0,
          }}
          transition={FADE_OUT_TRANSITION}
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
            2. CLOTHING RAIL LAYER (opacity/transform fade only, no blur)
        ================================================================ */}
        <motion.div
          animate={{
            opacity: isDetailOpen ? (isMobile ? 0 : 0.14) : 1,
            scale: isDetailOpen ? 0.985 : 1,
          }}
          transition={FADE_OUT_TRANSITION}
          className={`relative z-10 mt-[clamp(0.35rem,1.2dvh,1.1rem)] md:mt-8 flex-1 min-h-0 flex flex-col justify-center ${
            isDetailOpen ? "pointer-events-none" : ""
          }`}
        >
          {isMobile ? (
            /* ------------------------------------------------------------
               MOBILE RAIL (< 768px): Fluid flex-1 carousel showing one
               centered garment at a time with no peek.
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
                        {/* Garment Hook + Image Container */}
                        <div className="relative z-10 flex-1 min-h-[7rem] max-h-[42dvh] w-full flex items-start justify-center">
                          {!isThisSelected ? (
                            <motion.button
                              type="button"
                              layoutId={`garment-image-${product.id}`}
                              onPointerDown={() => prefetchOnTouch(product)}
                              onTouchStart={() => prefetchOnTouch(product)}
                              onClick={() => onSelectProduct(product)}
                              aria-label={`Inspect ${product.name}`}
                              transition={GARMENT_TRANSITION}
                              whileTap={{ scale: 0.98 }}
                              className="h-full w-full min-w-[44px] min-h-[44px] [container-type:size] flex items-start justify-center cursor-pointer focus:outline-none"
                            >
                              <GarmentImage
                                src={getCachedSrc(toRailSrc(defaultColor.images.front))}
                                originalSrc={toRailSrc(defaultColor.images.front)}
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
                        <div
                          className={`mt-[clamp(0.3rem,1dvh,0.85rem)] w-full flex flex-col items-center text-center shrink-0 transition-opacity duration-200 ${
                            isDetailOpen ? "opacity-0" : "opacity-100"
                          }`}
                        >
                          <div className="text-[clamp(0.58rem,2.4vw,0.6875rem)] font-medium text-[#4A6CF7] tracking-[0.06em]">
                            {product.index}
                          </div>
                          <button
                            type="button"
                            onPointerDown={() => prefetchOnTouch(product)}
                            onTouchStart={() => prefetchOnTouch(product)}
                            onClick={() => onSelectProduct(product)}
                            className="min-h-[44px] min-w-[44px] -my-2 py-2 px-4 block text-center text-[clamp(0.9rem,3.8vw,1.05rem)] font-semibold tracking-[-0.01em] text-[#141414] cursor-pointer"
                          >
                            {product.name}
                          </button>
                          <div className="text-[clamp(0.5rem,2.1vw,0.575rem)] uppercase tracking-[0.14em] text-[#8E8B84]">
                            {product.subtitle}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Mobile Navigation Controls Below Rail (Centered, non-overlapping) */}
              <div
                className={`mt-[clamp(0.35rem,1.1dvh,0.75rem)] flex items-center justify-center gap-[clamp(0.5rem,2.5vw,0.875rem)] shrink-0 transition-opacity duration-200 ${
                  isDetailOpen ? "opacity-0" : "opacity-100"
                }`}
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
                      className={`h-1.5 rounded-full transition-all duration-200 ${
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
              </div>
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
              <button
                type="button"
                onClick={handleSlideLeft}
                disabled={railStart === 0}
                aria-label="Previous garments"
                className={`absolute -left-4 top-[155px] z-20 w-8 h-8 rounded-full bg-[#FAF8F3] border border-[#DFDCD2] shadow-sm flex items-center justify-center text-[#141414] transition-opacity duration-200 ${
                  isDetailOpen ? "opacity-0" : railStart === 0 ? "opacity-42" : "opacity-100"
                } ${
                  railStart === 0
                    ? "cursor-default"
                    : "cursor-pointer hover:scale-105 hover:border-[#4A6CF7]"
                }`}
              >
                <ChevronLeft className="w-4 h-4 stroke-[1.75]" />
              </button>

              {/* Right Rail Arrow */}
              <button
                type="button"
                onClick={handleSlideRight}
                disabled={railStart >= maxStart}
                aria-label="Next garments"
                className={`absolute -right-4 top-[155px] z-20 w-8 h-8 rounded-full bg-[#FAF8F3] border border-[#DFDCD2] shadow-sm flex items-center justify-center text-[#141414] transition-opacity duration-200 ${
                  isDetailOpen
                    ? "opacity-0"
                    : railStart >= maxStart
                      ? "opacity-42"
                      : "opacity-100"
                } ${
                  railStart >= maxStart
                    ? "cursor-default"
                    : "cursor-pointer hover:scale-105 hover:border-[#4A6CF7]"
                }`}
              >
                <ChevronRight className="w-4 h-4 stroke-[1.75]" />
              </button>

              {/* Draggable Desktop Rail Viewport (4-column layout preserved identically) */}
              <div
                ref={desktopViewportRef}
                onPointerDown={handleDesktopPointerDown}
                onPointerMove={handleDesktopPointerMove}
                onPointerUp={finishDesktopDrag}
                onPointerCancel={finishDesktopDrag}
                onClickCapture={handleDesktopClickCapture}
                onDragStart={(e) => e.preventDefault()}
                className={`mx-7 overflow-hidden select-none touch-pan-y ${
                  isDesktopDragging ? "cursor-grabbing" : "cursor-grab"
                }`}
              >
                <motion.div
                  style={{ x: railX }}
                  className="flex gap-5 will-change-transform"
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
                        className="flex-[0_0_calc((100%-60px)/4)] shrink-0 flex flex-col items-center group select-none"
                      >
                        {/* Garment Hook + Image Container */}
                        <div className="relative z-10 h-[275px] w-full flex items-start justify-center">
                          {!isThisSelected ? (
                            <motion.button
                              type="button"
                              layoutId={`garment-image-${product.id}`}
                              draggable={false}
                              onPointerEnter={() => prefetchOnTouch(product)}
                              onPointerDown={() => prefetchOnTouch(product)}
                              onClick={() => onSelectProduct(product)}
                              aria-label={`Inspect ${product.name}`}
                              transition={GARMENT_TRANSITION}
                              whileHover={
                                isDesktopDragging
                                  ? undefined
                                  : {
                                      y: -5,
                                      rotate: -1.6,
                                      transition: { duration: 0.2, ease: "easeOut" },
                                    }
                              }
                              whileTap={isDesktopDragging ? undefined : { scale: 0.98 }}
                              style={{ transformOrigin: "50% 4%" }}
                              className={`h-full w-full [container-type:size] flex items-start justify-center focus:outline-none select-none ${
                                isDesktopDragging ? "cursor-grabbing" : "cursor-pointer"
                              }`}
                            >
                              <GarmentImage
                                src={getCachedSrc(toRailSrc(defaultColor.images.front))}
                                originalSrc={toRailSrc(defaultColor.images.front)}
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

                        {/* Garment Metadata Label */}
                        <div
                          className={`mt-4 w-full max-w-[168px] text-left select-none transition-opacity duration-200 ${
                            isDetailOpen ? "opacity-0" : "opacity-100"
                          }`}
                        >
                          <div className="text-[10px] font-medium text-[#4A6CF7] tracking-[0.06em]">
                            {product.index}
                          </div>
                          <button
                            type="button"
                            draggable={false}
                            onPointerEnter={() => prefetchOnTouch(product)}
                            onPointerDown={() => prefetchOnTouch(product)}
                            onClick={() => onSelectProduct(product)}
                            className={`mt-0.5 block text-left text-[14.5px] font-semibold tracking-[-0.01em] text-[#141414] group-hover:text-[#4A6CF7] transition-colors select-none ${
                              isDesktopDragging ? "cursor-grabbing" : "cursor-pointer"
                            }`}
                          >
                            {product.name}
                          </button>
                          <div className="mt-0.5 text-[8.5px] uppercase tracking-[0.14em] text-[#8E8B84] select-none">
                            {product.subtitle}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              </div>
            </div>
          )}
        </motion.div>

        {/* ================================================================
            3. PRODUCT DETAIL OVERLAY (sync mode — overlaps rail fade)
        ================================================================ */}
        <AnimatePresence>
          {selectedProduct && (
            <ProductDetailStage
              key={selectedProduct.id}
              product={selectedProduct}
              onAddToBag={onAddToBag}
              onOpenBag={onOpenBag}
            />
          )}
        </AnimatePresence>
      </div>
    </LayoutGroup>
  );
}
