// Small SVG charts for the left page of every fluids chapter (book.css styles .chart: frame, curve, mark, lab, ax,
// grid, trend, cursor). x and y may each be logarithmic (the Moody chart, viscosity against temperature).
// A chart's live cursor (a dot riding the curve as the figure moves) is registered in CURSORS by key, and main.js
// moves it each frame from onFrame.
const W = 420, P = { l: 48, r: 14, t: 16, b: 30 };
export const CURSORS = {};
export const sample = (fn, a, b, n = 120, log = false) => Array.from({ length: n + 1 }, (_, i) => {
  const x = log ? a * (b / a) ** (i / n) : a + (b - a) * i / n; return [x, fn(x)]; });
export function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, h = 160, ylabels, xlabels, logx = false, logy = false, ticksX = [], ticksY = [] }) {
  const tx = logx ? Math.log10 : x => x, ty = logy ? Math.log10 : y => y;
  const sx = x => P.l + (tx(x) - tx(x0)) / (tx(x1) - tx(x0)) * (W - P.l - P.r), sy = y => P.t + (1 - (ty(y) - ty(y0)) / (ty(y1) - ty(y0))) * (h - P.t - P.b);
  const cy = y => Math.min(Math.max(sy(y), P.t), h - P.b);
  for (const c of cursors) CURSORS[c] = (x, y) => [sx(x), cy(y)];
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.filter(([x, y]) => Number.isFinite(sx(x)) && Number.isFinite(sy(y))).map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${cy(y).toFixed(1)}`).join('')}"/>`
    + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const gx = ticksX.map(([x, t]) => `<line class="grid" x1="${sx(x)}" x2="${sx(x)}" y1="${P.t}" y2="${h - P.b}"/><text class="ax" x="${sx(x)}" y="${h - 9}" text-anchor="middle">${t}</text>`).join('');
  const gy = ticksY.map(([y, t]) => `<line class="grid" x1="${P.l}" x2="${W - P.r}" y1="${sy(y)}" y2="${sy(y)}"/><text class="ax" x="${P.l - 6}" y="${sy(y) + 4}" text-anchor="end">${t}</text>`).join('');
  const [yt, yb] = ylabels || (ticksY.length ? ['', ''] : [y1, y0]), [xl, xr] = xlabels || (ticksX.length ? ['', ''] : [x0, x1]);
  return `<svg class="chart" viewBox="0 0 ${W} ${h}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${h - P.t - P.b}"/>${gx}${gy}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${yt}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${yb}</text>
    <text class="ax" x="${P.l}" y="${h - 9}">${xl}</text><text class="ax" x="${W - P.r}" y="${h - 9}" text-anchor="end">${xr}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${h - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('')}
  </svg>`;
}
// a table: header row and rows of cells (already formatted)
export const rows = (head, list) => `<table class="data"><tr>${head.map(x => `<th>${x}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// numbers as the book prints them: a real minus, fixed decimals; and × 10ⁿ for very large or small ones
export const f = (x, n = 2) => (x < 0 && +Math.abs(x).toFixed(n) ? '−' : '') + Math.abs(x).toFixed(n);
export const sci = (x, n = 2) => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e;
  const mm = +m.toFixed(n) >= 10 ? [m / 10, e + 1] : [m, e]; return `${f(mm[0], n)} × 10<sup>${mm[1] < 0 ? '−' : ''}${Math.abs(mm[1])}</sup>`; };
// a number with thousands separated by a thin space, as SI writes them (101 325)
export const big = (x, n = 0) => { const s = Math.abs(x).toFixed(n), [a, b] = s.split('.'); return (x < 0 ? '−' : '') + a.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (b ? '.' + b : ''); };
