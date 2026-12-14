import React, { useEffect, useRef } from "react";
import { BrandLogoMark } from "../config/brand";
import { markImageReady } from "../utils/imagePreload";

/**
 * GarmentImage
 * -----------------------------------------------------------------------------
 * Renders a normalized transparent garment WebP alongside its proportional
 * chest logo print (`BrandLogoMark` from `src/config/brand.js`) on front views.
 * Reserves the 4:5 aspect box so progressive 400w -> 800w upgrades never jump.
 */
export default function GarmentImage({
  src,
  originalSrc,
  alt,
  side = "front",
  chestLogo,
  chestLogoColor = "#F5F4F0",
  className = "",
  fitContainer = false,
  decoding = "async",
}) {
  const imgRef = useRef(null);
  const cacheKey = originalSrc || src;

  // Catch images that completed before React attached onLoad
  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      markImageReady(cacheKey, el);
    }
  }, [cacheKey, src]);

  return (
    <div
      style={
        fitContainer
          ? {
              width: "min(100cqw, 80cqh)",
              height: "min(100cqh, 125cqw)",
            }
          : undefined
      }
      className={`relative inline-flex items-start justify-center aspect-[4/5] ${className}`}
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        width={800}
        height={1000}
        decoding={decoding}
        draggable={false}
        onLoad={(e) => markImageReady(cacheKey, e.currentTarget)}
        className="h-full w-full object-contain object-top block select-none"
      />
      {side === "front" && chestLogo && (
        <span
          aria-hidden="true"
          style={{
            left: `${chestLogo.x}%`,
            top: `${chestLogo.y}%`,
            width: `${chestLogo.size}%`,
            transform: "translate(-50%, -50%)",
          }}
          className="pointer-events-none absolute aspect-square opacity-90"
        >
          <BrandLogoMark
            className="w-full h-full"
            color={chestLogoColor}
            strokeScale={1.08}
          />
        </span>
      )}
    </div>
  );
}
