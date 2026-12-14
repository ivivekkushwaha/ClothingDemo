import React from "react";
import { BrandLogoMark } from "../config/brand";

/**
 * GarmentImage
 * -----------------------------------------------------------------------------
 * Renders a normalized transparent garment WebP (with responsive 400w/800w srcSet)
 * alongside its proportional chest logo print (`BrandLogoMark` from `src/config/brand.js`)
 * on front views. Dark colourways render the mark in white; light colourways render in near-black.
 */
export default function GarmentImage({
  src,
  alt,
  side = "front",
  chestLogo,
  chestLogoColor = "#F5F4F0",
  className = "",
  fitContainer = false,
}) {
  const srcSet = src.endsWith("-800.webp")
    ? `${src.replace("-800.webp", "-400.webp")} 400w, ${src} 800w`
    : undefined;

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
      className={`relative inline-flex items-start justify-center ${className}`}
    >
      <img
        src={src}
        srcSet={srcSet}
        sizes="(max-width: 640px) 220px, 340px"
        alt={alt}
        draggable={false}
        className="h-full w-auto max-w-full object-contain object-top block select-none"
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
