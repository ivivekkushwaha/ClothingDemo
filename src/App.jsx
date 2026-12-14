import React, { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { BRAND } from "./config/brand";
import { PRODUCTS } from "./data/products";
import Header from "./components/Header";
import ClothingRailHero from "./components/ClothingRailHero";
import CollectionView from "./components/CollectionView";
import AboutView from "./components/AboutView";
import BagDrawer from "./components/BagDrawer";

/**
 * App
 * -----------------------------------------------------------------------------
 * Single-page state-driven editorial clothing storefront inside a rounded
 * warm-cream card resting on a soft grey-lavender studio backdrop.
 * Keeps Home Rail mounted in the background so opening/closing products or
 * returning from Collection/About is instant with zero remount lag.
 */
export default function App() {
  const [activeView, setActiveView] = useState("home"); // "home" | "collection" | "about"
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [bagItems, setBagItems] = useState([]);

  // Keep browser document title synced with src/config/brand.js
  useEffect(() => {
    document.title = BRAND.pageTitle;
  }, []);

  const bagCount = bagItems.reduce((total, item) => total + item.quantity, 0);

  const handleAddToBag = ({ product, color, size }) => {
    const key = `${product.id}-${color.key}-${size}`;
    setBagItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { key, product, color, size, quantity: 1 }];
    });
  };

  const handleUpdateQty = (key, delta) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleOpenProductFromCollection = (product) => {
    setActiveView("home");
    setSelectedProduct(product);
  };

  return (
    <div className="min-h-[100dvh] w-full bg-[#DDE0E7] flex items-center justify-center p-[clamp(0.375rem,1.5vw,0.75rem)] md:p-10">
      {/* Main Rounded Cream Editorial Card */}
      <main className="relative w-full max-w-[1140px] min-h-[calc(100dvh-clamp(0.75rem,3vw,1.5rem))] md:min-h-[700px] rounded-[clamp(1.125rem,4vw,1.5rem)] md:rounded-[28px] bg-[#F4F2EA] shadow-[0_28px_70px_rgba(20,24,36,0.10)] border border-white/60 flex flex-col overflow-x-clip md:overflow-hidden">
        <Header
          activeView={activeView}
          onNavigate={(view) => setActiveView(view)}
          isProductOpen={Boolean(selectedProduct)}
          onCloseProduct={() => setSelectedProduct(null)}
          bagCount={bagCount}
          onOpenBag={() => setIsBagOpen(true)}
        />

        {/* Stage area: Home view remains mounted for instant transitions */}
        <div className="relative flex-1 min-h-0 flex flex-col">
          <div
            aria-hidden={activeView !== "home"}
            className={
              activeView === "home"
                ? "flex-1 min-h-0 flex flex-col"
                : "pointer-events-none opacity-0 absolute inset-0 -z-10 flex flex-col overflow-hidden"
            }
          >
            <ClothingRailHero
              products={PRODUCTS}
              selectedProduct={selectedProduct}
              onSelectProduct={(product) => setSelectedProduct(product)}
              onAddToBag={handleAddToBag}
              onOpenBag={() => setIsBagOpen(true)}
            />
          </div>

          <AnimatePresence>
            {activeView === "collection" && (
              <CollectionView
                key="collection"
                products={PRODUCTS}
                onOpenProduct={handleOpenProductFromCollection}
              />
            )}

            {activeView === "about" && (
              <AboutView
                key="about"
                onExploreCollection={() => setActiveView("collection")}
              />
            )}
          </AnimatePresence>
        </div>

        {/* Minimal Editorial Footer synced to brand config */}
        <footer className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-[0.15rem] md:gap-2 px-[clamp(0.875rem,4vw,1.5rem)] md:px-11 py-[clamp(0.4rem,1.1dvh,0.75rem)] md:py-3.5 border-t border-[#E3E0D6] text-[clamp(0.475rem,2vw,0.55rem)] md:text-[8.5px] uppercase tracking-[0.16em] md:tracking-[0.18em] text-[#8E8B84] text-center">
          <span>{BRAND.footerLeft}</span>
          <span>{BRAND.footerRight}</span>
        </footer>
      </main>

      {/* Slide-in Bag Drawer */}
      <BagDrawer
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        items={bagItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearBag={() => setBagItems([])}
      />
    </div>
  );
}
