import React from "react";
import { motion } from "framer-motion";
import { BRAND } from "../config/brand";
import GarmentImage from "./GarmentImage";

/**
 * CollectionView
 * -----------------------------------------------------------------------------
 * Editorial grid view displaying all capsule pieces in the same calm studio
 * palette. Clicking any piece switches back to the rail and opens its detail stage.
 */
export default function CollectionView({ products, onOpenProduct }) {
  return (
    <motion.div
      key="collection-view"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="px-5 sm:px-8 md:px-11 py-7 sm:py-9 overflow-y-auto flex-1"
    >
      {/* Top Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-6 border-b border-[#E3E0D6]">
        <div>
          <p className="text-[9.5px] uppercase tracking-[0.2em] font-medium text-[#4A6CF7]">
            {BRAND.capsuleLabel} / {BRAND.uppercaseName}
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#141414]">
            All studio pieces<span className="text-[#4A6CF7]">.</span>
          </h2>
        </div>
        <p className="text-[10px] uppercase tracking-[0.18em] text-[#85827B]">
          0{products.length} OBJECTS / SMALL BATCH PRODUCTION
        </p>
      </div>

      {/* Product Grid */}
      <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {products.map((product, idx) => {
          const defaultColor =
            product.colors.find((c) => c.key === product.defaultColorKey) ||
            product.colors[0];

          return (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={() => onOpenProduct(product)}
              className="group cursor-pointer rounded-2xl bg-[#ECE9DF]/65 hover:bg-[#ECE9DF] border border-[#E3E0D6] p-5 flex flex-col justify-between transition-colors"
            >
              {/* Mini rail accent + Garment */}
              <div className="relative h-[220px] flex items-center justify-center">
                <div className="absolute top-3 left-6 right-6 h-[2px] bg-[#D4D0C4] rounded-full" />
                <GarmentImage
                  src={defaultColor.images.front}
                  alt={product.name}
                  side="front"
                  chestLogo={product.chestLogo}
                  chestLogoColor={defaultColor.chestLogoColor}
                  className="relative z-10 h-full drop-shadow-[0_12px_18px_rgba(20,20,20,0.08)] transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:-rotate-1"
                />
              </div>

              {/* Card Footer */}
              <div className="mt-4 pt-4 border-t border-[#E0DDD2] flex items-end justify-between">
                <div>
                  <span className="text-[10px] font-medium text-[#4A6CF7]">
                    {product.index}
                  </span>
                  <h3 className="text-[15px] font-semibold text-[#141414] group-hover:text-[#4A6CF7] transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-[8.5px] uppercase tracking-[0.15em] text-[#85827B]">
                    {product.subtitle}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-[#141414]">
                    ${product.price}
                  </div>
                  <div className="mt-1 flex items-center justify-end gap-1">
                    {product.colors.map((c) => (
                      <span
                        key={c.key}
                        style={{ backgroundColor: c.swatch }}
                        className="w-2.5 h-2.5 rounded-full border border-black/15"
                        title={c.label}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
