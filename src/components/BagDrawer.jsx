import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Minus, Plus, Trash2, X } from "lucide-react";
import { BRAND } from "../config/brand";
import GarmentImage from "./GarmentImage";

/**
 * BagDrawer
 * -----------------------------------------------------------------------------
 * Slide-in drawer from the right showing cart items, quantity controls,
 * subtotal, and a checkout confirmation flow.
 */
export default function BagDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
}) {
  const [checkedOut, setCheckedOut] = useState(false);

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      onClearBag();
      setCheckedOut(false);
      onClose();
    }, 2200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Dimmed Backdrop */}
          <motion.div
            key="bag-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-[#141414]/25 backdrop-blur-[3px]"
          />

          {/* Slide-in Drawer */}
          <motion.aside
            key="bag-drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 30 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-[410px] bg-[#F4F2EA] border-l border-[#E3E0D6] shadow-2xl flex flex-col"
            aria-label="Shopping bag"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#E3E0D6]">
              <div>
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#4A6CF7] font-medium">
                  {BRAND.uppercaseName} / BAG
                </p>
                <h2 className="mt-0.5 text-lg font-bold tracking-[-0.02em] text-[#141414]">
                  Studio Bag ({items.reduce((s, i) => s + i.quantity, 0)})
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close bag"
                className="min-w-[44px] min-h-[44px] md:min-w-0 md:min-h-0 flex items-center justify-center p-1.5 rounded-full hover:bg-[#E7E4DA] text-[#141414] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Bag Contents */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {checkedOut ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-12"
                >
                  <div className="w-11 h-11 rounded-full bg-[#4A6CF7] text-white flex items-center justify-center mb-4">
                    <Check className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#141414]">
                    Order Confirmed
                  </h3>
                  <p className="mt-1.5 text-xs text-[#6D6B65] max-w-[240px]">
                    Thank you for supporting {BRAND.wordmark}
                    {BRAND.suffix}. Your capsule pieces are being prepared.
                  </p>
                </motion.div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-14">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#85827B]">
                    EMPTY BAG
                  </p>
                  <p className="mt-2 text-sm text-[#5C5A54]">
                    Select a garment from the rail to add pieces to your bag.
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center gap-4 p-3.5 rounded-xl bg-[#ECE9DF]/70 border border-[#E3E0D6]"
                  >
                    <div className="w-16 h-20 rounded-lg bg-[#F4F2EA] flex items-center justify-center shrink-0 p-1">
                      <GarmentImage
                        src={item.color.images.front}
                        alt={item.product.name}
                        side="front"
                        chestLogo={item.product.chestLogo}
                        chestLogoColor={item.color.chestLogoColor}
                        className="h-full"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[#141414] truncate">
                          {item.product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remove ${item.product.name}`}
                          className="min-w-[44px] min-h-[44px] -my-2 -mr-2 md:min-w-0 md:min-h-0 md:my-0 md:mr-0 flex items-center justify-center text-[#8E8B84] hover:text-[#141414] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className="text-[9px] uppercase tracking-[0.16em] text-[#85827B] mt-0.5">
                        {item.color.label} / SIZE {item.size}
                      </p>

                      <div className="mt-3 flex items-center justify-between">
                        {/* Quantity Controls */}
                        <div className="inline-flex items-center rounded border border-[#D8D4C9] bg-[#F4F2EA]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            aria-label="Decrease quantity"
                            className="min-w-[44px] min-h-[44px] md:min-w-0 md:min-h-0 flex items-center justify-center p-1.5 text-[#5C5A54] hover:text-[#141414] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-medium text-[#141414]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            aria-label="Increase quantity"
                            className="min-w-[44px] min-h-[44px] md:min-w-0 md:min-h-0 flex items-center justify-center p-1.5 text-[#5C5A54] hover:text-[#141414] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-[#141414]">
                          ${item.product.price * item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Subtotal & Checkout */}
            {items.length > 0 && !checkedOut && (
              <div className="px-6 py-5 border-t border-[#E3E0D6] bg-[#EFECE3]/60 space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="uppercase tracking-[0.18em] text-[#6D6B65]">
                    Subtotal
                  </span>
                  <span className="text-base font-bold text-[#141414]">
                    ${subtotal}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full py-3 rounded-[6px] bg-[#4A6CF7] hover:bg-[#3A5CE6] text-white text-xs font-medium tracking-[0.02em] shadow-[0_8px_20px_rgba(74,108,247,0.25)] transition-colors cursor-pointer"
                >
                  Checkout — ${subtotal}
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
