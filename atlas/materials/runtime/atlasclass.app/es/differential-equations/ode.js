// Differential equations: the numbers every chapter shares, with nothing of three.js (model.js files and the
// question checks import it): an RK4 integrator for systems, and reading its table at any time.
// RK4 for a system u′ = F(t, u) (u an array) from t0 to t1 in n steps; returns [[t, ...u], …] (n + 1 rows)
export function rk4(F, t0, u0, t1, n = 400) {
  const h = (t1 - t0) / n, out = [[t0, ...u0]];
  let t = t0, u = [...u0];
  const add = (a, b, k) => a.map((v, i) => v + k * b[i]);
  for (let i = 0; i < n; i++) {
    const k1 = F(t, u), k2 = F(t + h / 2, add(u, k1, h / 2)), k3 = F(t + h / 2, add(u, k2, h / 2)), k4 = F(t + h, add(u, k3, h));
    u = u.map((v, j) => v + h * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]) / 6); t += h;
    out.push([t, ...u]);
  }
  return out;
}
// a row of a table like rk4's, at time t, by linear interpolation
export function at(rows, t) {
  const t0 = rows[0][0], t1 = rows.at(-1)[0], u = (Math.min(Math.max(t, t0), t1) - t0) / (t1 - t0) * (rows.length - 1);
  const k = Math.min(Math.floor(u), rows.length - 2), w = u - k;
  return rows[k].map((v, i) => v + (rows[k + 1][i] - v) * w);
}

// a trajectory of the plane system x′ = F(x, y) (autonomous: F returns [x′, y′]) through p, run backward for tb and
// forward for tf; returns [[x, y], …] in time order, from t = −tb to t = tf. Stops early where it runs off past lim.
export function orbit(F, p, tb, tf, n = 300, lim = 1e3) {
  const G = s => (t, [x, y]) => { const [u, v] = F(x, y); return [s * u, s * v]; };
  const run = (s, T) => { if (T <= 0) return [[0, ...p]]; const r = rk4(G(s), 0, p, T, n), k = r.findIndex(([, x, y]) => !(Math.abs(x) < lim && Math.abs(y) < lim)); return k < 0 ? r : r.slice(0, k); };
  const back = run(-1, tb).map(([, x, y]) => [x, y]).reverse(), fwd = run(1, tf).map(([, x, y]) => [x, y]);
  return [...back.slice(0, -1), ...fwd];
}
// eigenvalues of a 2 × 2 matrix [[a, b], [c, d]]: [[re, im], [re, im]], the larger real part first
export function eig2([[a, b], [c, d]]) {
  const T = a + d, D = a * d - b * c, disc = T * T / 4 - D;
  return disc >= 0 ? [[T / 2 + Math.sqrt(disc), 0], [T / 2 - Math.sqrt(disc), 0]] : [[T / 2, Math.sqrt(-disc)], [T / 2, -Math.sqrt(-disc)]];
}
export const linF = ([[a, b], [c, d]]) => (x, y) => [a * x + b * y, c * x + d * y];
