// Managing my connections: every number the pages quote and the figure draws. The thresholds (80–90% CPU and RAM,
// 10% storage, 3–5 login attempts) are the AP Networking framework's (Unit 1); every device, process, file, network,
// password and attack here is hypothetical and says so. Each scene reads one clock (seconds) through T(s, key), its
// time within its own loop; with reduced motion each holds its still (STILL).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
// up from a to b, back down from c to d: 0 at both ends of the loop, so it closes
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);
export const pct = (part, whole) => part / whole * 100;
export const r0 = x => Math.round(x);

export const RUN = { device: 16, process: 26, ai: 15, taskmgr: 16, meters: 18, join: 18, share: 16, attack: 18, controls: 16, pw: 18, lock: 16, reuse: 16, wpa: 20 };
export const STILL = { device: 6.4, process: 19.8, ai: 11.5, taskmgr: 5.2, meters: 6.6, join: 13.6, share: 4.4, attack: 11.8, controls: 11.6, pw: 14, lock: 9.5, reuse: 4.6, wpa: 2.6 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);

// ---------- the framework's thresholds (1.1.B.2, 1.1.B.3, 1.4.A.3) ----------
export const HIGH = [80, 90];            // sustained CPU or RAM use above 80–90%: overloaded
export const LOW_STORE = 10;             // free storage below 10%: may not perform reliably
export const LOCK_RANGE = [3, 5];        // many organizations lock an account after 3–5 invalid attempts
export const high = v => v > HIGH[0];    // the figure reds a meter once it passes the band's low edge

// ---------- opener: a sluggish laptop and its four readings (hypothetical) ----------
// the troubleshooter checks each reading in turn; RAM is the one out of range; closing apps brings it back
export const G0 = { cpu: 46, ram: 93, ramFixed: 58, free: 24, bars: 3 };
export const GAUGES0 = ['CPU', 'RAM', "almacenamiento libre", 'Wi-Fi'];
export const deviceAt = t => {
  const u = t / RUN.device;
  return { look: Math.min(3, Math.floor(Math.max(0, u - 0.08) / 0.12)), checking: u > 0.08 && u < 0.56, fix: gb(u, 0.6, 0.7, 0.9, 0.98), spin: u < 0.66 || u > 0.94 };
};

// ---------- 1.1 the troubleshooting process, worked on one case (hypothetical): video keeps buffering ----------
export const STEPS = ["soluciones rápidas", "reunir información", "teoría de la causa probable", "ordenar las soluciones", 'implement', 'verify'];
// the stops the case makes: the first solution does not restore playback (a second issue), so it goes back to implement
export const VISIT = [0, 1, 2, 3, 4, 5, 4, 5];
export const NOTES = [
  "se reinició la laptop: sigue entrecortándose",
  "se entrecorta por la tarde-noche, solo con Wi-Fi",
  "ícono de Wi-Fi: 1 barra; prueba de velocidad lenta",
  "orden: acercarse, cable, enrutador nuevo",
  "se acercó al punto de acceso",
  "sigue entrecortándose: no se resolvió",
  "se pausó la actualización grande de la consola",
  "el video se reproduce con fluidez: resuelto",
];
export const LEG = (RUN.process - 2) / VISIT.length;          // seconds at each stop, moving included
export const processAt = t => { const k = Math.min(VISIT.length - 1, Math.max(0, Math.floor((t - 0.6) / LEG))), w = (t - 0.6 - k * LEG) / LEG; return { k, at: VISIT[k], from: VISIT[Math.max(0, k - 1)], move: k ? ss(0, 0.35, w) : 1, notes: t < 0.6 ? 0 : k + (w > 0.4 ? 1 : 0), fade: gb(t / RUN.process, 0, 0.02, 0.97, 1) }; };
// the ranked solutions of the case: [solution, time, difficulty, expense]
export const RANKED = [["acercarse al punto de acceso", 'minutes', 'easy', 'free'], ["cambiar a una conexión Ethernet por cable", "una hora", 'moderate', "un cable"], ["reemplazar el enrutador", "un día", 'hard', "un enrutador nuevo"]];

// ---------- 1.1 AI in troubleshooting: low storage (hypothetical) ----------
// one laptop's drive (GB): nearly full; deleting temporary files and moving photos to the cloud frees space
export const STORE = { size: 256, free: 15, temp: 21, moved: 44 };
STORE.after = STORE.free + STORE.temp + STORE.moved;
export const FREE_PCT = pct(STORE.free, STORE.size), AFTER_PCT = pct(STORE.after, STORE.size);
export const LOG = ["PhotoEdit: no responde (12 s)", `Disco C: ${r0(FREE_PCT)}% libre`, "Wi-Fi: conectado, 4 barras", "CPU 31%   RAM 52%"];
export const AI_SAYS = [`causa probable: almacenamiento por debajo de ${LOW_STORE}% libre`, "→ acceso lento a archivos, apps que se congelan", "prueba: borrar archivos temporales,", "pasar las fotos a la nube"];
export const HUMAN = [`espacio libre ahora ${r0(AFTER_PCT)}%`, "PhotoEdit abre los archivos con normalidad", "verificado a mano ✓"];
export const aiAt = t => { const u = t / RUN.ai; return { log: gb(u, 0.02, 0.08, 0.94, 0.99), go1: ss(0.14, 0.3, u), ai: gb(u, 0.3, 0.36, 0.94, 0.99), go2: ss(0.44, 0.6, u), human: gb(u, 0.6, 0.66, 0.94, 0.99), ok: gb(u, 0.72, 0.78, 0.94, 0.99) }; };

// ---------- 1.1 a task manager: CPU and RAM (hypothetical laptop, 8 GB of RAM) ----------
export const RAM_GB = 8;
// [process, CPU %, RAM GB]; the video editor has frozen
export const PROCS = [["VideoEdit (no responde)", 61, 3.1], ["Navegador (31 pestañas)", 22, 2.6], ["Lanzador de juegos", 6, 0.8], ["Sistema", 4, 0.6], ["Música", 2, 0.3]];
export const sumCol = (rows, j) => +rows.reduce((s, r) => s + r[j], 0).toFixed(1);
export const CPU_ALL = sumCol(PROCS, 1), RAM_ALL = sumCol(PROCS, 2), RAM_ALL_PCT = pct(RAM_ALL, RAM_GB);
export const ENDED = PROCS.slice(1);
export const CPU_END = sumCol(ENDED, 1), RAM_END = sumCol(ENDED, 2), RAM_END_PCT = pct(RAM_END, RAM_GB);
// the editor starts and climbs, stays high, is ended, and the loop closes on the after state
export const taskAt = t => { const u = t / RUN.taskmgr, on = ss(0.04, 0.2, u) - ss(0.62, 0.72, u); return { on, select: gb(u, 0.48, 0.52, 0.7, 0.74), cpu: CPU_END + (CPU_ALL - CPU_END) * on, ram: RAM_END_PCT + (RAM_ALL_PCT - RAM_END_PCT) * on }; };

// ---------- 1.1 storage, signal and heat ----------
// signal bars against distance from the access point (m, hypothetical); a wall in the way costs a bar
export const BARS_AT = [[3, 4], [5, 3], [7, 2], [Infinity, 1]];
export const bars = (d, wall = false) => Math.max(1, BARS_AT.find(([m]) => d < m)[1] - (wall ? 1 : 0));
export const METER = { near: 1.5, far: 8.5 };
export const metersAt = t => {
  const u = t / RUN.meters;
  const clean = ss(0.55, 0.7, u) - ss(0.9, 0.99, u);                 // free storage: low, then cleaned up, then back
  const d = METER.near + (METER.far - METER.near) * (ss(0.05, 0.4, u) - ss(0.55, 0.9, u));
  const hot = ss(0.06, 0.42, u) - ss(0.56, 0.86, u), vent = ss(0.46, 0.54, u) - ss(0.88, 0.96, u);
  return { free: FREE_PCT + (AFTER_PCT - FREE_PCT) * clean, d, bars: bars(d), hot, vent };
};

// ---------- 1.2 joining a wireless network ----------
export const SSIDS = [['HomeNet', true, 4], ['Corner-Cafe-5G', true, 2], ['FREE_WiFi', false, 3]];   // [name, secured, bars]
export const PASS = 'Maple-Kite-42!';
export const WRONG = PASS.toLowerCase();                                // one character case off: rejected
export const joinAt = t => {
  const u = t / RUN.join;
  return { on: gb(u, 0.04, 0.08, 0.93, 0.97), list: gb(u, 0.1, 0.14, 0.93, 0.97), pick: gb(u, 0.2, 0.23, 0.93, 0.97),
    typed1: ss(0.26, 0.36, u), wrong: gb(u, 0.37, 0.39, 0.46, 0.48), typed2: ss(0.5, 0.6, u), link: gb(u, 0.62, 0.68, 0.93, 0.97), verify: gb(u, 0.72, 0.76, 0.93, 0.97) };
};

// ---------- 1.2 sharing bandwidth (hypothetical: a 100 Mbps home connection, split evenly among active devices) ----------
// ponytail: even sharing is a simplification for the figure; real traffic divides unevenly
export const LINK = 100;
export const SHARE_DEV = [['laptop', "tu laptop: transmitiendo"], ['console', "consola: actualización grande"], ['tablet', "tableta: navegando"], ['phone', "teléfono: inactivo con Wi-Fi"]];
export const DROP = [1, 3];                                             // the update paused, the phone disconnected
export const share = n => LINK / n;
export const SHARE_ALL = share(SHARE_DEV.length), SHARE_FEW = share(SHARE_DEV.length - DROP.length);
export const shareAt = t => { const u = t / RUN.share, off = ss(0.4, 0.52, u) - ss(0.86, 0.96, u); return { off, n: SHARE_DEV.length - DROP.length * off, flow: u }; };

// ---------- 1.3 what an attack costs ----------
export const DATA = ["registros financieros", "datos de salud", "PII: nombre, domicilio, fecha de nacimiento"];
export const attackAt = t => { const u = t / RUN.attack; return { link: gb(u, 0.04, 0.12, 0.9, 0.96), take: ss(0.12, 0.36, u), sell: ss(0.38, 0.5, u), mal: ss(0.52, 0.6, u), spread: ss(0.64, 0.8, u), fade: gb(u, 0, 0.02, 0.92, 0.99) }; };

// ---------- 1.3 security controls: four threats, four controls ----------
export const THREATS = [
  ["autenticación débil", "contraseña segura + MFA"],
  ["correo de phishing", "filtrado de correo"],
  ["espiar por encima del hombro", "filtro de privacidad"],
  ['malware', "antivirus + actualizaciones"],
];
export const controlsAt = t => { const u = t / RUN.controls; return { walls: gb(u, 0.44, 0.54, 0.9, 0.98), wave: frac(u * 2), second: u >= 0.5 }; };

// ---------- 1.4 password strength: character sets and length ----------
const range = (a, b) => Array.from({ length: b.charCodeAt(0) - a.charCodeAt(0) + 1 }, (_, i) => String.fromCharCode(a.charCodeAt(0) + i)).join('');
export const SETS = { upper: range('A', 'Z'), lower: range('a', 'z'), digit: range('0', '9'), special: '!"#$%&\'()*+,-./:;<=>?@[\\]^_`{|}~' };
export const SET_NAMES = { upper: "letras mayúsculas", lower: "letras minúsculas", digit: 'digits', special: "caracteres especiales" };
export const setsIn = pw => Object.keys(SETS).filter(k => [...pw].some(ch => SETS[k].includes(ch)));
export const poolOf = pw => setsIn(pw).reduce((n, k) => n + SETS[k].length, 0) + (pw.includes(' ') ? 1 : 0);   // a space counts as one more symbol
export const combos = pw => poolOf(pw) ** pw.length;
// a hypothetical automated tool trying ten billion guesses a second, every combination in the worst case
export const RATE = 1e10;
export const PWS = ['sunshine', "Sunshine", 'Sun5hine', 'Sun5h!ne', 'Sun5h!ne-Tr7k', "purple tractor sings at noon"];
export const worst = pw => combos(pw) / RATE;                            // seconds
export const YEAR = 365 * 24 * 3600;
const SUP = n => [...String(n)].map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('');
// a worst-case search time in the largest unit that reads well
export const span = s => s < 120 ? `${Math.round(s)} seconds` : s < 7200 ? `${Math.round(s / 60)} minutes` : s < 2 * 86400 ? `${(s / 3600).toFixed(1)} hours` : s < YEAR ? `${(s / 86400).toFixed(1)} days` : (y => { const e = Math.floor(Math.log10(y)); return e < 3 ? `${Math.round(y)} years` : `${(y / 10 ** e).toFixed(1)} × 10${SUP(e)} años`; })(s / YEAR);
export const pwAt = t => { const u = t / RUN.pw; return { k: Math.min(PWS.length - 1, Math.floor(u * PWS.length / 0.9)), grow: ss(0, 0.12, frac(u * PWS.length / 0.9)), fade: gb(u, 0, 0.02, 0.95, 1) }; };

// ---------- 1.4 lockout ----------
// hypothetical policy: lock after 5 invalid attempts, for 15 minutes; guesses arrive every GUESS seconds in the figure
export const LOCK = { after: 5, minutes: 15 };
export const PER_DAY = LOCK.after * (24 * 60 / LOCK.minutes);         // the most guesses a lockout allows in a day
export const PIN = 10 ** 4;                                              // every 4-digit PIN
export const GUESS = 1.1, G0T = 0.8;
// guess i (from 0) leaves at G0T + i·GUESS and reaches the login at HIT of its flight; the account locks on the fifth miss
export const HIT = 0.6;
export const hitAt = i => G0T + (i + HIT) * GUESS;
export const lockAt = t => { const hits = Math.max(0, Math.floor((t - G0T) / GUESS - HIT) + 1); return { hits, tried: Math.min(hits, LOCK.after), locked: hits >= LOCK.after, fade: gb(t / RUN.lock, 0, 0.02, 0.95, 1) }; };

// ---------- 1.4 credential reuse: one breached site, three accounts ----------
export const ACCOUNTS = ["sitio de juegos", 'email', 'bank'];
export const BREACHED = 0;
export const reuseAt = t => { const u = t / RUN.reuse, half = u < 0.5 ? 0 : 1, w = frac(u * 2); return { unique: half, leak: ss(0.08, 0.22, w), key: ss(0.26, 0.7, w), fade: gb(w, 0, 0.04, 0.92, 1) }; };

// ---------- 1.4 wireless encryption ----------
export const MODES = [["abierta (sin cifrado)", false], ['WEP', false], ['WPA', false], ['WPA2', true], ['WPA3', true]];   // [mode, safe to use]
export const MODE_NOTE = ["cualquiera puede leerla", "insegura: no usar", "insegura: no usar", "el mínimo", 'recommended'];
export const PLAIN = "user=jordan pass=Maple-Kite-42!";
export const wpaAt = t => { const u = t / RUN.wpa, k = Math.min(MODES.length - 1, Math.floor(u * MODES.length)), w = frac(u * MODES.length); return { k, w, fade: gb(w, 0, 0.06, 0.94, 1) }; };
