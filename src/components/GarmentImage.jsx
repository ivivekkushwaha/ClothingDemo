import React from "react";
import { BrandLogoMark } from "../config/brand";

/**
 * GarmentImage
 * -----------------------------------------------------------------------------
 * Renders a normalized transparent garment PNG alongside its proportional
 * chest logo print (`BrandLogoMark` from `src/config/brand.js`) on front views.
 * Dark colourways render the mark in white; light colourways render in near-black.
 */
export default function GarmentImage({
  src,
  alt,
  side = "front",
  chestLogo,
  chestLogoColor = "#F5F4F0",
  className = "",
}) {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <img
        src={src}
        alt={alt}
        draggable={false}
        className="h-full w-auto max-w-full object-contain block select-none"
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
