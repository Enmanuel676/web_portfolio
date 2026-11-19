import { useEffect, useState } from "react";

const LIGHT_ON = 0.55;
const DARK_ON = 0.45;

// Luminancia media (0-1) de un buffer RGBA, p. ej. el de un canvas 24x24.
export function pixelsLuminance(data) {
  let sum = 0;
  let count = 0;
  for (let i = 0; i < data.length; i += 4) {
    sum += (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
    count += 1;
  }
  return count ? sum / count : null;
}

// Fondo claro/oscuro a partir de la luminancia; en la zona intermedia
// se mantiene el estado anterior para que la navbar no parpadee.
export function classifyBackdrop(average, previous = null) {
  if (average > LIGHT_ON) return "light";
  if (average < DARK_ON) return "dark";
  return previous ?? (average > 0.5 ? "light" : "dark");
}

// Luminancia media de una imagen ya cargada, cacheada por URL.
// Las imágenes del portfolio son locales (mismo origen), así que el
// canvas no se contamina y se puede leer sin problema.
const imageLuminanceCache = new Map();
function imageLuminance(img) {
  const src = img.currentSrc || img.src;
  if (!src) return null;
  if (imageLuminanceCache.has(src)) return imageLuminanceCache.get(src);
  if (!img.complete || !img.naturalWidth) return null;
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 24;
    canvas.height = 24;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, 24, 24);
    const data = ctx.getImageData(0, 0, 24, 24).data;
    const value = pixelsLuminance(data);
    if (value !== null) imageLuminanceCache.set(src, value);
    return value;
  } catch {
    return null;
  }
}

function parseRgb(color) {
  const match = color.match(/rgba?\(\s*([^)]+)\)/);
  if (!match) return null;
  const [r, g, b, a] = match[1].split(",").map((value) => Number(value));
  if ([r, g, b].some((value) => Number.isNaN(value))) return null;
  return { r, g, b, a: a ?? 1 };
}

function backgroundLuminance(target) {
  const layers = [];
  let node = target;
  while (node && node !== document.documentElement) {
    layers.push(node);
    node = node.parentElement;
  }
  layers.push(document.documentElement);
  let out = { r: 246, g: 246, b: 246 };
  for (let i = layers.length - 1; i >= 0; i--) {
    const color = parseRgb(getComputedStyle(layers[i]).backgroundColor);
    if (!color || color.a <= 0) continue;
    out = {
      r: color.r * color.a + out.r * (1 - color.a),
      g: color.g * color.a + out.g * (1 - color.a),
      b: color.b * color.a + out.b * (1 - color.a),
    };
    if (color.a >= 1) break;
  }
  return (0.2126 * out.r + 0.7152 * out.g + 0.0722 * out.b) / 255;
}

function luminanceAt(x, y, nav) {
  if (typeof document.elementsFromPoint !== "function") return null;
  let target = null;
  for (const el of document.elementsFromPoint(x, y)) {
    if (nav.contains(el)) continue;
    target = el;
    break;
  }
  if (!target) return null;
  // Clave: si lo que hay detrás es una foto/tarjeta con imagen, manda el
  // color de la imagen, no el background-color (transparente) del <img>.
  const img = target.tagName === "IMG" ? target : target.querySelector?.("img");
  if (img) {
    const value = imageLuminance(img);
    if (value !== null) return value;
  }
  return backgroundLuminance(target);
}

function sampleBackdrop() {
  const nav = document.querySelector("nav.nav-liquid");
  if (!nav) return null;
  const rect = nav.getBoundingClientRect();
  if (!rect.width) return null;
  const midY = rect.top + rect.height / 2;
  const points = [
    rect.left + rect.width / 2,
    rect.left + 28,
    rect.right - 28,
  ];
  const values = points
    .map((x) => luminanceAt(x, midY, nav))
    .filter((value) => value !== null);
  if (!values.length) return null;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

// "dark" = detrás de la navbar hay fondo oscuro -> iconos blancos.
// "light" = detrás hay fondo claro -> iconos negros.
// null = sin medir todavía; la navbar usa entonces el tema de la página.
export function useNavbarBackdrop(enabled, theme) {
  const [backdrop, setBackdrop] = useState(null);

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const compute = () => {
      frame = 0;
      const average = sampleBackdrop();
      if (average === null) return;
      setBackdrop((previous) => classifyBackdrop(average, previous));
    };
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(compute);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("load", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("load", schedule);
    };
  }, [enabled, theme]);

  return enabled ? backdrop : null;
}
