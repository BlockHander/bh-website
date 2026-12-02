// Paraxial ray tracing through thin lenses, shared by the chapters' models (no three.js: node checks import it too).
// A ray is a height y and a slope u; it runs straight between lenses, and a thin lens of focal length f changes its
// slope by −y/f. traceThin returns the points where the ray bends, from (x0, y0) at slope u out to x = xEnd.
export function traceThin(lenses, x0, y0, u, xEnd) {
  const pts = [[x0, y0]]; let x = x0, y = y0;
  for (const L of lenses) { if (L.x <= x) continue; y += u * (L.x - x); x = L.x; pts.push([x, y]); u -= y / L.f; }
  pts.push([xEnd, y + u * (xEnd - x)]);
  return pts;
}
