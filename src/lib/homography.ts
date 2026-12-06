/**
 * Perspective transform helpers.
 * quadToMatrix3d(w, h, quad) returns a CSS matrix3d() that maps an element's local rectangle
 * (0,0)-(w,h) onto an arbitrary quadrilateral (TL, TR, BR, BL) — Heckbert's unit-square-to-quad
 * projective mapping, rescaled to the element size.
 */
export type Quad = readonly [number, number, number, number, number, number, number, number];

export function quadToHomography(q: Quad): [number, number, number, number, number, number, number, number] {
  const [x0, y0, x1, y1, x2, y2, x3, y3] = q;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  let g = 0, h = 0;
  if (Math.abs(dx3) > 1e-9 || Math.abs(dy3) > 1e-9) {
    const det = dx1 * dy2 - dx2 * dy1;
    g = (dx3 * dy2 - dx2 * dy3) / det;
    h = (dx1 * dy3 - dx3 * dy1) / det;
  }
  const a = x1 - x0 + g * x1, b = x3 - x0 + h * x3;
  const d = y1 - y0 + g * y1, e = y3 - y0 + h * y3;
  return [a, b, x0, d, e, y0, g, h];
}

/** Apply the unit-square mapping to a point (u,v in 0..1). Used by tests. */
export function applyUnit(q: Quad, u: number, v: number): [number, number] {
  const [a, b, c, d, e, f, g, h] = quadToHomography(q);
  const w = g * u + h * v + 1;
  return [(a * u + b * v + c) / w, (d * u + e * v + f) / w];
}

export function quadToMatrix3d(w: number, h: number, q: Quad): string {
  const [a, b, c, d, e, f, g, hh] = quadToHomography(q);
  // local px -> unit square: u = X/w, v = Y/h
  const m = [a / w, d / w, 0, g / w, b / h, e / h, 0, hh / h, 0, 0, 1, 0, c, f, 0, 1];
  return `matrix3d(${m.map((n) => +n.toPrecision(12)).join(",")})`;
}
