import Color from "./Color";

/**
 * Blend `color1` on top of `color2`, using source-over compositing for colors
 * with non-premultiplied alpha.
 * https://www.w3.org/TR/compositing-1/#generalformulas
 */
export default function mixColors(color1: Color, color2: Color): Color {
  const weight1 = color1.alpha;
  const weight2 = color2.alpha * (1 - color1.alpha);
  const alpha = weight1 + weight2;
  if (alpha === 0) return new Color(0, 0, 0, 0);

  const r = (color1.red * weight1 + color2.red * weight2) / alpha;
  const g = (color1.green * weight1 + color2.green * weight2) / alpha;
  const b = (color1.blue * weight1 + color2.blue * weight2) / alpha;

  return new Color(r, g, b, alpha);
}
