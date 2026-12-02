// Data structures and algorithms: the film recorder every chapter's model.js runs its algorithms through. A run of an
// algorithm records frames: after each step, where every tile is (column c, row r, in slots), its hue and value, the
// edges between tiles (a linked list's next pointers, a tree's branches, a graph's edges), the pointers (i, low, head …),
// notes, the line of code running and the readout. world.js (through ../algo.js) plays the frames on a loop, one step
// every STEP[scene] seconds, easing each tile from where it was to where it is. Pure: no three.js, so the checks and the
// question files can import the same runs.

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));

// set(id, o) changes a tile: c, r, v (its text), hue, w (width in slots), op, shape ('box' a slot's value, 'node' a
// tree or graph vertex), from: [c, r] where a new tile flies in from. edge(id, o) an edge: a, b (tile ids, or [c, r]
// points), hue, dir (an arrow, not a line), label, op. snap(o) records a frame.
export function film() {
  const F = [], T = {}, E = {};
  const f = {
    F,
    set(id, o) { T[id] = { hue: 'paper', ...T[id], ...o }; return f; },
    del(id) { delete T[id]; return f; },
    get: id => T[id],
    edge(id, o) { E[id] = { hue: 'ink', ...E[id], ...o }; return f; },
    unedge(id) { delete E[id]; return f; },
    getEdge: id => E[id],
    paint(hue, ids = Object.keys(T)) { for (const id of ids) if (T[id]) T[id].hue = hue; return f; },
    snap(o = {}) { F.push({ tiles: JSON.parse(JSON.stringify(T)), edges: JSON.parse(JSON.stringify(E)), ptr: [], notes: [], line: {}, ro: '', n: {}, ...o }); for (const t of Object.values(T)) delete t.from; return f; },
    hold(k) { const last = F[F.length - 1]; for (let i = 0; i < k; i++) F.push(last); return f; },
  };
  return f;
}
// a pointer: an arrow up to slot (c, r) with its name beneath (dir 'right': pointing right at it, 'down': from above)
export const P = (k, name, c, r, hue = 'red', lane = 0, dir = 'up') => ({ k, name, c, r, hue, lane, dir });
// a note: a short label at (c, r)
export const N = (k, html, c, r, cls = 'mark') => ({ k, html, c, r, cls });

// the clock: which frame a scene is on at state s, and how far it has eased from the one before. A reduced-motion
// reader gets the scene's still frame. The last frame eases into the first, so the loop never jumps.
export function clock(FILMS, STEP, STILL) {
  return (s, key) => {
    const F = FILMS[key], n = F.length, T = STEP[key];
    const t = s.reduced ? ((STILL[key] ?? n - 1) + 0.95) * T : frac(s.c / (n * T)) * n * T;
    const k = Math.min(n - 1, Math.floor(t / T)), p = t / T - k;
    return { k, e: smooth(p / 0.55), F, prev: F[(k + n - 1) % n], cur: F[k] };
  };
}
export const runs = (FILMS, STEP) => Object.fromEntries(Object.entries(FILMS).map(([k, F]) => [k, F.length * STEP[k]]));
