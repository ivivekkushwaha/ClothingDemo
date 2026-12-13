/**
 * Product Catalog Data
 * -----------------------------------------------------------------------------
 * Add or edit garments here. Each product supports multiple colourways, each
 * with transparent PNG mockups for `front` and `back` views (placed in /public/garments/).
 * Swap any `front` / `back` image path for your own transparent PNG product photos.
 */
export const PRODUCTS = [
  {
    id: "studio-tank",
    index: "01",
    name: "Studio Tank",
    subtitle: "BLACK / OFF-WHITE",
    price: 58,
    weight: "240 GSM COMBED COTTON",
    fit: "Relaxed sleeveless cut",
    description:
      "Mid-weight organic cotton jersey tank with bound neckline and clean armhole drape. Built for layering or warm studio afternoons.",
    sizes: ["XS", "S", "M", "L", "XL"],
    defaultColorKey: "black",
    colors: [
      {
        key: "black",
        label: "BLACK",
        detailLabel: "BLACK",
        swatch: "#1A1A1C",
        tagBg: "#19191B",
        tagText: "#F4F2EA",
        tagLogoColor: "#F4F2EA",
        images: {
          front: "/garments/tank-black-front.png",
          back: "/garments/tank-black-back.png",
        },
      },
      {
        key: "ecru",
        label: "ECRU",
        detailLabel: "ECRU",
        swatch: "#EAE3D5",
        tagBg: "#EFECE3",
        tagText: "#19191B",
        tagLogoColor: "#19191B",
        images: {
          front: "/garments/tank-ecru-front.png",
          back: "/garments/tank-ecru-back.png",
        },
      },
    ],
  },
  {
    id: "off-duty-hoodie",
    index: "02",
    name: "Off-Duty Hoodie",
    subtitle: "WARM ECRU",
    price: 138,
    weight: "480 GSM FRENCH TERRY",
    fit: "Boxy drop-shoulder",
    description:
      "Heavyweight unbrushed loopback French terry hoodie with double-lined hood, clean tonal drawcords, and structured rib cuffs.",
    sizes: ["XS", "S", "M", "L", "XL"],
    defaultColorKey: "ecru",
    colors: [
      {
        key: "ecru",
        label: "ECRU",
        detailLabel: "WARM ECRU",
        swatch: "#EAE3D5",
        tagBg: "#EFECE3",
        tagText: "#19191B",
        tagLogoColor: "#19191B",
        images: {
          front: "/garments/hoodie-ecru-front.png",
          back: "/garments/hoodie-ecru-back.png",
        },
      },
      {
        key: "black",
        label: "BLACK",
        detailLabel: "BLACK",
        swatch: "#1A1A1C",
        tagBg: "#19191B",
        tagText: "#F4F2EA",
        tagLogoColor: "#F4F2EA",
        images: {
          front: "/garments/hoodie-black-front.png",
          back: "/garments/hoodie-black-back.png",
        },
      },
    ],
  },
  {
    id: "creative-tee",
    index: "03",
    name: "Creative Tee",
    subtitle: "DUSTY LAVENDER",
    price: 68,
    weight: "280 GSM CARDED JERSEY",
    fit: "Oversized studio block",
    description:
      "Garment-dyed dusty lavender tee cut with a slightly cropped torso, high-rib crew collar, and soft dry hand-feel.",
    sizes: ["XS", "S", "M", "L", "XL"],
    defaultColorKey: "lavender",
    colors: [
      {
        key: "lavender",
        label: "LAVENDER",
        detailLabel: "DUSTY LAVENDER",
        swatch: "#A393B3",
        tagBg: "#A393B3",
        tagText: "#FFFFFF",
        tagLogoColor: "#FFFFFF",
        images: {
          front: "/garments/creative-tee-lavender-front.png",
          back: "/garments/creative-tee-lavender-back.png",
        },
      },
      {
        key: "ecru",
        label: "ECRU",
        detailLabel: "ECRU",
        swatch: "#EAE3D5",
        tagBg: "#EFECE3",
        tagText: "#19191B",
        tagLogoColor: "#19191B",
        images: {
          front: "/garments/creative-tee-ecru-front.png",
          back: "/garments/creative-tee-ecru-back.png",
        },
      },
    ],
  },
  {
    id: "heavyweight-tee",
    index: "04",
    name: "Heavyweight Tee",
    subtitle: "SOFT CHARCOAL",
    price: 72,
    weight: "310 GSM HEAVY JERSEY",
    fit: "Structured boxy fit",
    description:
      "Enzyme-washed charcoal jersey engineered to hold its architectural drape all day. Minimal chest monogram, tonal back emblem.",
    sizes: ["XS", "S", "M", "L", "XL"],
    defaultColorKey: "charcoal",
    colors: [
      {
        key: "charcoal",
        label: "CHARCOAL",
        detailLabel: "SOFT CHARCOAL",
        swatch: "#4A4B4E",
        tagBg: "#3F4043",
        tagText: "#F4F2EA",
        tagLogoColor: "#F4F2EA",
        images: {
          front: "/garments/heavyweight-tee-charcoal-front.png",
          back: "/garments/heavyweight-tee-charcoal-back.png",
        },
      },
      {
        key: "ecru",
        label: "ECRU",
        detailLabel: "ECRU",
        swatch: "#EAE3D5",
        tagBg: "#EFECE3",
        tagText: "#19191B",
        tagLogoColor: "#19191B",
        images: {
          front: "/garments/heavyweight-tee-ecru-front.png",
          back: "/garments/heavyweight-tee-ecru-back.png",
        },
      },
    ],
  },
  {
    id: "studio-crewneck",
    index: "05",
    name: "Studio Crewneck",
    subtitle: "SAGE MIST",
    price: 124,
    weight: "450 GSM LOOPBACK COTTON",
    fit: "Relaxed studio block",
    description:
      "Pigment-washed sage crewneck sweatshirt with gusseted side panels, dense ribbed trim, and subtle chest insignia.",
    sizes: ["XS", "S", "M", "L", "XL"],
    defaultColorKey: "sage",
    colors: [
      {
        key: "sage",
        label: "SAGE",
        detailLabel: "SAGE MIST",
        swatch: "#8E9E8B",
        tagBg: "#8A9A87",
        tagText: "#FFFFFF",
        tagLogoColor: "#FFFFFF",
        images: {
          front: "/garments/crewneck-sage-front.png",
          back: "/garments/crewneck-sage-back.png",
        },
      },
      {
        key: "black",
        label: "BLACK",
        detailLabel: "BLACK",
        swatch: "#1A1A1C",
        tagBg: "#19191B",
        tagText: "#F4F2EA",
        tagLogoColor: "#F4F2EA",
        images: {
          front: "/garments/crewneck-black-front.png",
          back: "/garments/crewneck-black-back.png",
        },
      },
    ],
  },
  {
    id: "atelier-longsleeve",
    index: "06",
    name: "Atelier Longsleeve",
    subtitle: "CHALK BONE",
    price: 84,
    weight: "290 GSM COMBED COTTON",
    fit: "Tailored relaxed fit",
    description:
      "Long-sleeve studio jersey with snug ribbed wrists designed to push up cleanly while sketching, sculpting, or editing.",
    sizes: ["XS", "S", "M", "L", "XL"],
    defaultColorKey: "bone",
    colors: [
      {
        key: "bone",
        label: "ECRU",
        detailLabel: "CHALK BONE",
        swatch: "#EAE3D5",
        tagBg: "#EFECE3",
        tagText: "#19191B",
        tagLogoColor: "#19191B",
        images: {
          front: "/garments/longsleeve-bone-front.png",
          back: "/garments/longsleeve-bone-back.png",
        },
      },
      {
        key: "black",
        label: "BLACK",
        detailLabel: "BLACK",
        swatch: "#1A1A1C",
        tagBg: "#19191B",
        tagText: "#F4F2EA",
        tagLogoColor: "#F4F2EA",
        images: {
          front: "/garments/longsleeve-black-front.png",
          back: "/garments/longsleeve-black-back.png",
        },
      },
    ],
  },
];
