import test from "node:test";
import assert from "node:assert/strict";
import {
  classifyBackdrop,
  pixelsLuminance,
} from "../src/hooks/useNavbarBackdrop.js";

function solidPixels(r, g, b, size = 4) {
  const data = new Uint8ClampedArray(size * size * 4);
  for (let i = 0; i < data.length; i += 4) {
    data[i] = r;
    data[i + 1] = g;
    data[i + 2] = b;
    data[i + 3] = 255;
  }
  return data;
}

test("una imagen negra detrás de la navbar se clasifica como fondo oscuro", () => {
  const luminance = pixelsLuminance(solidPixels(0, 0, 0));
  assert.equal(classifyBackdrop(luminance, "light"), "dark");
});

test("una imagen blanca detrás de la navbar se clasifica como fondo claro", () => {
  const luminance = pixelsLuminance(solidPixels(255, 255, 255));
  assert.equal(classifyBackdrop(luminance, "dark"), "light");
});

test("en la zona intermedia se mantiene el estado anterior", () => {
  assert.equal(classifyBackdrop(0.5, "dark"), "dark");
  assert.equal(classifyBackdrop(0.5, "light"), "light");
});
