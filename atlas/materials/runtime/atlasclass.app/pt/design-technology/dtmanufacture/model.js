// Manufacture and production: every number the pages quote and the figure draws. The parts, machines, costs and
// times are hypothetical worked examples, rounded to typical values (labelled so in the text).

export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, u) => { const t = clamp01((u - a) / (b - a)); return t * t * (3 - 2 * t); };
export const sweep = (u, a, b) => a + (b - a) * (1 - Math.cos(2 * Math.PI * u)) / 2;
export const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
export const r0 = x => Math.round(x).toString();
export const k = x => Math.round(x).toLocaleString('en-US');

export const RUN = { wasting: 12, additive: 16, molding: 12, vacuum: 16, joining: 12, cnc: 18, scales: 12, breakeven: 16, lean: 12, dfm: 12 };
export const STILL = { wasting: 6, additive: 9, molding: 3, vacuum: 8.5, joining: 7, cnc: 7, scales: 3, breakeven: 7.2, lean: 3, dfm: 3 };
export const T = (s, k) => (s.reduced ? STILL[k] : frac(s.c / RUN[k]) * RUN[k]);
export const U = (s, k) => T(s, k) / RUN[k];

// ---------- A4.1 wasting: turning a bar on a lathe ----------
export const TURN = { D0: 40, D1: 30, L: 100, n: 800 };          // mm, mm, mm, rpm
TURN.Vbar = Math.PI / 4 * TURN.D0 ** 2 * TURN.L; TURN.Vcut = Math.PI / 4 * (TURN.D0 ** 2 - TURN.D1 ** 2) * TURN.L; TURN.frac = TURN.Vcut / TURN.Vbar;
TURN.v = Math.PI * TURN.D0 / 1000 * TURN.n;                       // m/min cutting speed
export const cutAt = u => smooth(0.12, 0.8, u);                    // how far along the bar the tool has cut

// ---------- A4.1 addition: an FDM print ----------
export const PRINT = { h: 40, layer: 0.2, perLayer: 45 };          // mm, mm, s
PRINT.layers = PRINT.h / PRINT.layer; PRINT.time = PRINT.layers * PRINT.perLayer / 3600;   // h
export const printAt = u => smooth(0.05, 0.85, u);                 // fraction of the height printed

// ---------- A4.1 forming: injection molding ----------
export const INJ = { cycle: 30, cavities: 4 };                     // s, parts per shot
INJ.perHour = 3600 / INJ.cycle * INJ.cavities;
export const INJ_STAGES = [['clamp', 0, 0.1], ['inject', 0.1, 0.35], ['cool', 0.35, 0.6], ['open', 0.6, 0.75], ['eject', 0.75, 0.9], ['close', 0.9, 1]];
export const stageAt = u => INJ_STAGES.find(([, a, b]) => u >= a && u < b)?.[0] ?? 'close';
export const EXT = { speed: 2 };                                   // m/min
EXT.perHour = EXT.speed * 60;
export const PROCESSES = [
  ["fundição em areia", "metal fundido vazado em um molde de areia, quebrado depois", "blocos de motor, tampas de bueiro"],
  ["fundição sob pressão", "metal fundido forçado em uma matriz de aço, que é reutilizada", "carcaças de zinco e alumínio, carrinhos de brinquedo"],
  ["moldagem por injeção", "plástico fundido forçado em um molde de aço fechado", "tampas de garrafa, capas de celular, LEGO"],
  ["moldagem por sopro", "um tubo de plástico quente inflado contra um molde", "garrafas, recipientes"],
  ["termoformagem a vácuo", "uma chapa de termoplástico aquecida, aspirada sobre uma forma", "bandejas de embalagem, banheiras"],
  ['extrusion', "material forçado por uma fieira com formato: um perfil constante", "tubos, esquadrias de janela, perfis de alumínio"],
];

// ---------- A4.1 joining ----------
export const GLUE = { w: 25, l: 12.5, tau: 20 };                   // mm, mm, MPa (a lap joint; typical epoxy)
GLUE.A = GLUE.w * GLUE.l; GLUE.F = GLUE.A * GLUE.tau;
export const JOINS = [
  ['welding', 'permanent', "os metais de base fundidos juntos"], ["brasagem e soldagem", 'permanent', "um metal de adição de menor ponto de fusão une os metais"],
  ['adhesives', 'permanent', "epóxi, PVA, cola de contato, cianoacrilato"], ['rivets', 'permanent', "um pino com a ponta achatada"],
  ["parafusos e porcas", 'temporary', "pode ser desmontada para reparo ou reciclagem"], ["encaixes desmontáveis", 'temporary', "móveis desmontáveis"],
];

// ---------- A4.1 CNC and CAD/CAM: a routed rectangle ----------
export const CNC = { w: 200, h: 100, feed: 1200, depth: 6, step: 2 };   // mm, mm, mm/min, mm, mm per pass
CNC.per = 2 * (CNC.w + CNC.h); CNC.passes = CNC.depth / CNC.step; CNC.time = CNC.passes * CNC.per / CNC.feed;   // min

// ---------- B4.1 scales of production ----------
export const SCALES = [
  ['one-off', "um único produto, feito sob encomenda por trabalhadores qualificados", "um vestido de noiva, um protótipo, uma ponte"],
  ['batch', "um número definido de produtos idênticos, e depois a linha é reajustada para o próximo lote", "pão, móveis, tamanhos de roupa"],
  ['mass', "números muito grandes de produtos idênticos em uma linha de produção", "carros, celulares, cadeiras"],
  ['continuous', "sem parar, 24 horas por dia, muitas vezes por anos", "aço, papel, vidro, produtos químicos"],
];

// ---------- B4.1 cost per unit against volume: 3D printing against injection molding ----------
export const COST = { fdm: [500, 6], inj: [12000, 0.8], nmax: 5000 };   // [fixed $, $ per unit] (hypothetical)
export const perUnit = ([F, v], n) => F / n + v;
COST.n = (COST.inj[0] - COST.fdm[0]) / (COST.fdm[1] - COST.inj[1]); COST.c = perUnit(COST.fdm, COST.n);
export const nAt = u => 300 + (COST.nmax - 300) * (1 - Math.cos(2 * Math.PI * u)) / 2;

// ---------- B4.1 lean, JIT and automation ----------
export const TAKT = { shift: 7.5, demand: 900 };                   // h, units
TAKT.t = TAKT.shift * 3600 / TAKT.demand;
export const WASTES = ['overproduction', 'waiting', 'transport', 'over-processing', 'inventory', 'motion', 'defects'];

// ---------- C4.1 design for manufacture and assembly ----------
export const DFA = { before: [['base', 1, 4], ['lid', 1, 4], ['bracket', 2, 4], ['screw', 4, 9]], after: [["base com ganchos de encaixe", 1, 4], ['lid', 1, 4]], units: 50000, rate: 25 };   // [part, count, s each]; units a year, $ an hour
const tot = l => l.reduce((a, [, n, s]) => a + n * s, 0), cnt = l => l.reduce((a, [, n]) => a + n, 0);
DFA.tBefore = tot(DFA.before); DFA.tAfter = tot(DFA.after); DFA.nBefore = cnt(DFA.before); DFA.nAfter = cnt(DFA.after);
DFA.hours = (DFA.tBefore - DFA.tAfter) * DFA.units / 3600; DFA.saving = DFA.hours * DFA.rate;
export const explodeAt = u => smooth(0.1, 0.35, u) * (1 - smooth(0.6, 0.85, u));
