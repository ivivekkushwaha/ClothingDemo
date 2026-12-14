/**
 * Image Preload & In-Memory Cache Registry
 * -----------------------------------------------------------------------------
 * Stores decoded in-memory URLs (`data:` / `blob:`) for loaded garment WebPs
 * so mounting a new <img> in ProductDetailStage is instantaneous (complete === true
 * and naturalWidth > 0 on frame 0) with zero 304 network revalidation under Fast 4G.
 */

const cachedUrlMap = new Map(); // original src -> in-memory data: or blob: URL
const inflight = new Map();

export function toRailSrc(src) {
  return src.endsWith("-800.webp")
    ? src.replace("-800.webp", "-400.webp")
    : src;
}

export function isImageReady(src) {
  return Boolean(src && cachedUrlMap.has(src));
}

export function getCachedSrc(src) {
  if (!src) return src;
  if (cachedUrlMap.has(src)) return cachedUrlMap.get(src);
  // Synchronously snapshot an already-decoded rail <img> in the DOM if present
  if (typeof document !== "undefined") {
    const imgs = document.querySelectorAll("img");
    for (let i = 0; i < imgs.length; i += 1) {
      const el = imgs[i];
      if (
        el.getAttribute("src") === src &&
        el.complete &&
        el.naturalWidth > 0
      ) {
        markImageReady(src, el);
        if (cachedUrlMap.has(src)) return cachedUrlMap.get(src);
        break;
      }
    }
  }
  return src;
}

export function preloadImage(src) {
  if (!src) return Promise.resolve(src);
  if (cachedUrlMap.has(src)) return Promise.resolve(cachedUrlMap.get(src));
  if (inflight.has(src)) return inflight.get(src);

  const promise = fetch(src, { cache: "force-cache" })
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.blob();
    })
    .then(
      (blob) =>
        new Promise((resolve) => {
          const objectUrl = URL.createObjectURL(blob);
          const img = new Image();
          img.src = objectUrl;
          const finish = () => {
            cachedUrlMap.set(src, objectUrl);
            inflight.delete(src);
            resolve(objectUrl);
          };
          if (typeof img.decode === "function") {
            img.onload = () => img.decode().then(finish, finish);
            if (img.complete && img.naturalWidth > 0) {
              img.decode().then(finish, finish);
            }
          } else {
            img.onload = finish;
          }
          img.onerror = () => {
            URL.revokeObjectURL(objectUrl);
            inflight.delete(src);
            resolve(src);
          };
        })
    )
    .catch(() => {
      inflight.delete(src);
      return src;
    });

  inflight.set(src, promise);
  return promise;
}

/**
 * Synchronously snapshot an already-loaded rail <img> into an in-memory data URL
 * with zero extra network requests (bypasses Vite dev-server `no-cache` 304s).
 */
export function markImageReady(src, imgEl) {
  if (!src || cachedUrlMap.has(src)) return;
  if (
    imgEl &&
    imgEl.complete &&
    imgEl.naturalWidth > 0 &&
    typeof document !== "undefined"
  ) {
    try {
      const canvas = document.createElement("canvas");
      canvas.width = imgEl.naturalWidth;
      canvas.height = imgEl.naturalHeight;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(imgEl, 0, 0);
        const dataUrl = canvas.toDataURL("image/webp", 0.95);
        if (dataUrl && dataUrl.startsWith("data:image/")) {
          cachedUrlMap.set(src, dataUrl);
          return;
        }
      }
    } catch {
      // Fallback to fetch-based preload below
    }
  }
  if (!inflight.has(src)) {
    preloadImage(src);
  }
}

export function preloadProductAssets(product) {
  if (!product) return;
  const defaultColor =
    product.colors.find((c) => c.key === product.defaultColorKey) ||
    product.colors[0];
  if (defaultColor) {
    preloadImage(defaultColor.images.front);
    preloadImage(defaultColor.images.back);
  }
  product.colors.forEach((c) => {
    preloadImage(c.images.front);
    preloadImage(c.images.back);
  });
}

export function scheduleIdlePreload(callback) {
  if (typeof window === "undefined") return () => {};
  if (typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback(callback, { timeout: 1200 });
    return () => window.cancelIdleCallback(id);
  }
  const id = window.setTimeout(callback, 180);
  return () => window.clearTimeout(id);
}
