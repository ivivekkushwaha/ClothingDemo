import React from "react";

/**
 * Single Brand Configuration (`src/config/brand.js`)
 * -----------------------------------------------------------------------------
 * Change your brand name, accent suffix, metadata labels, page title, footer,
 * and inline SVG logo mark here in one place. Every component reads from this file.
 */
export const BRAND = {
  // Core Brand Name
  name: "Demo",
  wordmark: "demo",
  suffix: ".wear",
  uppercaseName: "DEMO",

  // Studio Metadata & Labels
  taglineLabel: "STUDIO GOODS",
  capsuleLabel: "CAPSULE 001",
  pageTitle: "demo.wear — Studio Goods",
  footerLeft: "© 2026 DEMO.WEAR — STUDIO GOODS",
  footerRight: "CAPSULE 001 / ALL RIGHTS RESERVED",

  // Hero Copy
  heroHeadlineLine1: "Made for",
  heroHeadlineLine2: "making", // A royal blue period "." is appended automatically
  heroTaglineLine1: "Everyday pieces.",
  heroTaglineLine2: "A studio state of mind.",
  heroMetaLine: "04 OBJECTS / ONE CREATIVE SPIRIT",

  // About Copy
  aboutLabel: "ABOUT / DEMO",
  aboutHeadlineLine1: "Designed for the studio.",
  aboutHeadlineLine2: "Built for everywhere else",
  aboutLead:
    "demo.wear started as a uniform project for designers, architects, and independent makers—garments stripped of loud graphics and refined around weight, drape, and tactile colour.",
  aboutBody:
    "Capsule 001 brings together six foundational studio pieces crafted in limited runs with tonal pigment washes and our signature minimal mark.",
};

/**
 * BrandLogoMark
 * -----------------------------------------------------------------------------
 * Inline SVG placeholder logo: a circle with a bold lowercase "d" inside.
 * Reused in the header, hanging colour tags, and as the garment chest print.
 */
export function BrandLogoMark({
  className = "w-6 h-6",
  color = "#141414",
  strokeScale = 1,
}) {
  return React.createElement(
    "svg",
    {
      viewBox: "0 0 32 32",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      className,
      "aria-hidden": "true",
    },
    // Outer ring
    React.createElement("circle", {
      cx: 16,
      cy: 16,
      r: 13.5,
      stroke: color,
      strokeWidth: 2.3 * strokeScale,
    }),
    // Lowercase "d" bowl
    React.createElement("circle", {
      cx: 15.4,
      cy: 18.1,
      r: 3.7,
      stroke: color,
      strokeWidth: 2.5 * strokeScale,
    }),
    // Lowercase "d" ascender stem
    React.createElement("line", {
      x1: 19.1,
      y1: 8.8,
      x2: 19.1,
      y2: 21.8,
      stroke: color,
      strokeWidth: 2.6 * strokeScale,
      strokeLinecap: "round",
    })
  );
}
