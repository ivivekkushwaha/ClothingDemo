import React from "react";

/**
 * BrandMark
 * -----------------------------------------------------------------------------
 * Crisp vector rendition of The Hanger Clothing's signature hanger-with-eyes
 * emblem, designed to stay sharp at any scale in the header and hanging tags.
 */
export default function BrandMark({
  className = "w-7 h-5",
  strokeColor = "currentColor",
  eyeFill = "#FFFFFF",
}) {
  return (
    <svg
      viewBox="0 0 64 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Top metal hook */}
      <path
        d="M28.5 8.5C28.5 5.4 30.8 3.2 33.6 3.2C36.4 3.2 38.5 5.2 38.5 7.7C38.5 10.2 36.2 11.4 34.1 12.6C32.9 13.3 32.3 14.2 32.3 15.6V17.2"
        stroke={strokeColor}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Outer hanger silhouette */}
      <path
        d="M32.2 17.2L6.5 31.2C4.6 32.2 4.3 34.4 5.8 35.7C6.6 36.4 7.7 36.7 9 36.7H55C56.3 36.7 57.4 36.4 58.2 35.7C59.7 34.4 59.4 32.2 57.5 31.2L32.2 17.2Z"
        stroke={strokeColor}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Inner triangular cutout */}
      <path
        d="M32.2 21.8L16.2 32.6H48.2L32.2 21.8Z"
        stroke={strokeColor}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Peeking eyes inside the hanger triangle */}
      <circle
        cx="28.7"
        cy="29.4"
        r="2.9"
        fill={eyeFill}
        stroke={strokeColor}
        strokeWidth="1.4"
      />
      <circle
        cx="35.3"
        cy="29.4"
        r="2.9"
        fill={eyeFill}
        stroke={strokeColor}
        strokeWidth="1.4"
      />
      <circle cx="28.1" cy="29.1" r="1.2" fill={strokeColor} />
      <circle cx="34.7" cy="29.1" r="1.2" fill={strokeColor} />
    </svg>
  );
}
