// Introduction to security: every number the pages quote and the figure draws. Every person, organization, network
// name, message, log and address here is hypothetical and says so: IP addresses are from the documentation ranges
// (198.51.100.x, 203.0.113.x), domains end in the reserved .example. Each scene reads one clock (seconds) through
// U(s, key), its place (0..1) in its own loop; with reduced motion each holds its still (STILL).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
// up from a to b, back down from c to d: 0 at both ends of the loop, so it closes
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);
// a loop cut into n equal stages: which stage, and how far through it (0..1)
export const stage = (u, n) => { const k = Math.min(n - 1, Math.floor(u * n)); return { k, w: u * n - k }; };

export const RUN = { open: 18, se: 18, cues: 20, impact: 21, log: 18, dict: 16, strength: 15, mfa: 16, adv: 18, twin: 16, jam: 20, vpn: 12, clone: 18, llm: 20, review: 20, triage: 16 };
export const STILL = { open: 7.6, se: 4.2, cues: 2.6, impact: 4.6, log: 15, dict: 13.5, strength: 13, mfa: 5.6, adv: 13.5, twin: 9.2, jam: 6.4, vpn: 2.4, clone: 9.4, llm: 13, review: 17.2, triage: 9 };
export const U = (s, key) => frac((s.reduced ? STILL[key] : s.c) / RUN[key]);

// the AP exam weights skills, not units (CED exam overview): each of the three is 25–40% of the multiple choice
export const SKILLS = ["Analizar el riesgo", "Mitigar el riesgo", "Detectar ataques"];
export const SKILL_W = '25–40%';
export const PERIODS = 10;   // the CED's suggested class periods for Unit 1

// ---------- opener: the unit's three avenues of attack, one after another ----------
export const AVENUES = [['msg', "un mensaje que manipula", "ingeniería social"], ['login', "intentos contra una contraseña débil", "autenticación débil"], ['wifi', "una red Wi-Fi falsa", "Wi-Fi público"]];
export const openAt = u => stage(u, AVENUES.length);

// ---------- 1.1 social engineering: three channels, three things the adversary wants ----------
export const CHANNELS = [['email', 'email'], ['text', "mensaje de texto"], ['social', "mensaje de redes sociales"]];
export const ACTIONS = ["revelar información sensible (elicitación)", "descargar un archivo malicioso", "hacer clic en un enlace malicioso"];
export const seAt = u => stage(u, CHANNELS.length);

// ---------- 1.1 intimidation and urgency: a hypothetical phishing email, its cues lit in turn ----------
export const DEADLINE_H = 2;
export const EMAIL = [
  "De: PaperTrail Security <alerts@papertrai1-support.example>",
  "Para: r.diaz@school.example",
  `Asunto: [URGENTE] Cuenta eliminada en ${DEADLINE_H} horas`,
  '',
  "Detectamos un inicio de sesión desde un dispositivo nuevo.",
  `Verifica tu identidad en un plazo de ${DEADLINE_H} horas o tu`,
  "cuenta se eliminará de forma permanente y",
  "se perderán todos tus archivos.",
  "Verifica ahora: papertrai1-support.example/verify",
  "— El equipo de cuentas de PaperTrail",
];
// each cue: the lines it lights, its kind, and what it is
export const CUES = [
  { lines: [2, 5], kind: 'urgency', what: `un plazo: actúa en ${DEADLINE_H} horas` },
  { lines: [6, 7], kind: 'intimidation', what: "una amenaza: tu cuenta y tus archivos desaparecen" },
  { lines: [0], kind: 'sender', what: "un remitente parecido: “papertrai1”, con un uno en lugar de la l" },
  { lines: [8], kind: 'link', what: "el enlace lleva al dominio parecido, no a papertrail.example" },
];
export const cuesAt = u => stage(u, CUES.length);

// ---------- 1.1 impacts: what a victim may hand over, and what it lets the adversary do ----------
export const INFO = [["nombre de la mascota", "Biscuit"], ['birthdate', "4 de marzo"], ['school', "Lincoln High"]];
export const CHALLENGE = { q: "¿Nombre de tu primera mascota?", a: INFO[0][1] };
export const OTP = '482 913';
export const MALWARE = 'update.exe';
export const STOLEN = ["contraseñas guardadas", "cookies del navegador"];
export const IMPACTS = ["información personal → suplantación", "un código de un solo uso → inicio de sesión como la víctima", "malware → datos robados del navegador"];
export const impactAt = u => stage(u, IMPACTS.length);

// ---------- 1.2 signs of an online password attack: a login log (hypothetical) ----------
const hms = s => [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map(v => String(v).padStart(2, '0')).join(':');
export const HOME = { ip: '198.51.100.23', dev: 'known' };
export const ATTACK = { ip: '203.0.113.77', dev: 'unknown', start: 3 * 3600 + 12 * 60 + 4, fails: 8, every: 4 };
export const LOG = [
  { day: "sáb", t: 10 * 3600 + 43 * 60 + 2, ...HOME, ok: true },
  { day: "Sol", t: 20 * 3600 + 51 * 60 + 17, ...HOME, ok: true },
  ...Array.from({ length: ATTACK.fails }, (_, i) => ({ day: "mar", t: ATTACK.start + i * ATTACK.every, ip: ATTACK.ip, dev: ATTACK.dev, ok: false })),
  { day: "mar", t: ATTACK.start + ATTACK.fails * ATTACK.every, ip: ATTACK.ip, dev: ATTACK.dev, ok: true },
  { day: "mar", t: 18 * 3600 + 34 * 60 + 50, ...HOME, ok: true },
];
export const logLine = e => `${e.day} ${hms(e.t)} ${e.ip.padEnd(14)} ${e.dev.padEnd(8)} ${e.ok ? 'success' : 'FAILED'}`;
export const LOG_HEAD = "día hora      dirección IP     dispositivo   resultado";
export const failsFrom = ip => LOG.filter(e => e.ip === ip && !e.ok).length;
export const BURST_S = (ATTACK.fails - 1) * ATTACK.every;                 // first failure to last
export const BREACH = LOG.findIndex(e => e.ip === ATTACK.ip && e.ok);     // the success that ends the burst
export const hourOf = e => e.t / 3600;
export const logAt = u => ({ n: Math.floor(ss(0.06, 0.78, u) * LOG.length + 1e-9), fade: gb(u, 0, 0.03, 0.95, 1) });

// ---------- 1.2 weak authentication: a dictionary built from a target's personal information ----------
export const TARGET = { pet: "Biscuit", sister: "Mayas", born: 2009, month: 3 };
export const D_WORDS = [TARGET.pet, TARGET.sister];
export const D_NUMS = [String(TARGET.born % 100).padStart(2, '0'), String(TARGET.month).padStart(2, '0')];
export const D_SYMS = ['!', '?', '#'];
export const DICT = D_WORDS.flatMap(w => D_NUMS.flatMap(n => D_SYMS.map(s => w + n + s)));
export const SECRET = `${TARGET.sister}${D_NUMS[0]}!`;                  // what the target actually chose: the pattern
export const HIT = DICT.indexOf(SECRET);
export const D_T = { build: 0.26, per: 0.06 };                            // the dictionary is built, then one guess per stage
export const dictAt = u => { const g = (u - D_T.build) / D_T.per; return { build: ss(0.02, D_T.build, u), guess: u < D_T.build ? -1 : Math.min(HIT, Math.floor(g)), w: u < D_T.build ? 0 : Math.min(1, g - Math.min(HIT, Math.floor(g))), open: u > D_T.build + (HIT + 1) * D_T.per, fade: gb(u, 0, 0.02, 0.96, 1) }; };

// ---------- 1.2 stronger authentication: how many passwords an attacker must try (hypothetical sizes) ----------
export const RATE = 1000;                                                 // guesses a second by an automated tool (hypothetical)
export const KINDS = [
  { key: 'pattern', name: "palabra + dos dígitos + símbolo", ex: 'Maya09!', count: 10000 * 100 * 32, how: "10,000 palabras comunes × 100 números de dos dígitos × 32 símbolos" },
  { key: 'phrase', name: "cinco palabras al azar", ex: 'gravel-lantern-orbit-maple-sleet', count: 7776 ** 5, how: "7,776<sup>5</sup>: cinco palabras, cada una de una lista de 7,776" },
  { key: 'random', name: "16 caracteres al azar", ex: 'q7#Lm2$vR9!xT4@k', count: 94 ** 16, how: "94<sup>16</sup>: 16 caracteres, cada uno de los 94 de un teclado" },
];
export const YEAR_S = 365.25 * 24 * 3600;
export const allSeconds = k => k.count / RATE;
export const avgSeconds = k => k.count / 2 / RATE;                        // on average the right one turns up halfway through
export const log10 = Math.log10;
export const strengthAt = u => ({ grow: KINDS.map((_, i) => ss(0.08 + i * 0.22, 0.24 + i * 0.22, u) * (1 - ss(0.94, 0.99, u))) });

// ---------- 1.2 / 1.4 multifactor authentication: the stolen password alone is not enough ----------
export const MFA_CODE = '731 806';
export const mfaAt = u => { const side = u < 0.5 ? 0 : 1, w = (u - side * 0.5) * 2; return { side, pw: ss(0.08, 0.28, w), ok1: ss(0.3, 0.36, w), code: side ? ss(0.42, 0.62, w) : 0, ask: ss(0.38, 0.44, w), end: ss(0.66, 0.72, w), fade: gb(w, 0, 0.04, 0.94, 1) }; };

// ---------- 1.3 adversaries: skill and motivation ----------
export const MOTIVES = ['greed', 'recognition', "una causa", 'revenge', 'politics', 'beliefs'];
export const KNOWN_VULNS = 3;
export const advAt = u => { const side = u < 0.5 ? 0 : 1, w = (u - side * 0.5) * 2; return { side, w, get: ss(0.05, 0.3, w), shot: ss(0.36, 0.7, w), fade: gb(w, 0, 0.03, 0.95, 1), motive: Math.floor(u * MOTIVES.length) % MOTIVES.length }; };

// ---------- 1.3 an evil twin: a look-alike network name (hypothetical café) ----------
export const SSID = { real: "Harbor Books Wi-Fi", twin: "Harbor Books WiFi" };
export const NEARBY = [SSID.twin, SSID.real, 'DIRECT-printer-4F'];
export const DNSQ = 'mybank.example';
export const TWIN_PK = 4;                                                 // packets per loop: HTTPS and DNS in turn
export const twinPacket = (u, k) => { const a = 0.18 + k * 0.19, p = (u - a) / 0.17; return p >= 0 && p <= 1 ? p : -1; };
export const twinAt = u => ({ join: ss(0.04, 0.14, u), fade: gb(u, 0, 0.02, 0.96, 1) });
export const isHttps = k => k % 2 === 0;

// ---------- 1.3 jamming and war driving ----------
export const JAM = { on: 0.3, off: 0.8, rings: 3 };                       // fractions of the loop; jam period is half the car's
export const jamAt = u => { const v = frac(u * 2); return { v, jam: ss(JAM.on, JAM.on + 0.06, v) * (1 - ss(JAM.off, JAM.off + 0.06, v)) }; };
export const BUILD = { w: 7, d: 4.4, ap: [2.1, -1.0], reach: 4.0, lap: 1.9 };   // building metres in figure units; car lap offset
export const BEACON = { ssid: 'Northfield-Staff', security: 'WPA2' };
// the car's lap: a rectangle around the building, once per loop; where it can hear the access point
export const lapPoint = u => {
  const W = BUILD.w / 2 + BUILD.lap, D = BUILD.d / 2 + BUILD.lap, per = 4 * (W + D), s = frac(u) * per;
  const legs = [[2 * W, (t) => [-W + t, D]], [2 * D, (t) => [W, D - t]], [2 * W, (t) => [W - t, -D]], [2 * D, (t) => [-W, -D + t]]];
  let d = s; for (const [len, f] of legs) { if (d <= len) return f(d); d -= len; } return [-W, D];
};
export const heard = ([x, y]) => Math.hypot(x - BUILD.ap[0], y - BUILD.ap[1]) <= BUILD.reach;
export const outside = ([x, y]) => Math.abs(x) > BUILD.w / 2 || Math.abs(y) > BUILD.d / 2;
// the fraction of the lap on which the beacon is heard (sampled), for the plate
export const HEARD_FRAC = (() => { let n = 0; for (let i = 0; i < 400; i++) n += heard(lapPoint(i / 400)); return n / 400; })();

// ---------- 1.3 a VPN: everything encrypted as far as the VPN operator ----------
export const VPN_HOPS = [['laptop', "tu laptop"], ['ap', "punto de acceso de la cafetería"], ['isp', "proveedor de servicios"], ['vpn', "servidor VPN"], ['web', 'website']];
export const VPN_AT = 3;                                                  // the hop where the tunnel ends
export const VPN_PK = 3;
export const vpnPacket = (u, k) => { const p = frac(u * VPN_PK), j = Math.floor(u * VPN_PK); return j === k ? ss(0.06, 0.9, p) : -1; };

// ---------- 1.4 a cloned voice, and the shared secret that stops it ----------
export const POSTS = 3;
export const SAMPLE_S = [14, 22, 9];                                      // seconds of the target's voice in each post (hypothetical)
export const VOICE_S = SAMPLE_S.reduce((a, b) => a + b, 0);
export const cloneAt = u => stage(u, 3);

// ---------- 1.4 generative AI as an attacker's tool, and as a target ----------
export const FALSE_FACT = "Línea de ayuda de PaperTrail: 555-0142";             // planted on a page (555-01xx numbers are fictional)
export const PROMPT_SECRET = "el código de mi casillero es 18-04-27";
export const LANGS = [["English", "Your account is locked. Verify here."], ["Español", "Su cuenta está bloqueada. Verifique aquí."], ["Français", "Votre compte est bloqué. Vérifiez ici."]];
export const LLM_STEPS = ["páginas web, una con información falsa, entran a los datos de entrenamiento", "el prompt de un usuario con datos personales se conserva para el entrenamiento", "un prompt diseñado por un adversario lo vuelve a sacar", "mensajes de phishing redactados con fluidez en cualquier idioma"];
export const llmAt = u => stage(u, LLM_STEPS.length);

// ---------- 1.5 AI recommends; a knowledgeable person reviews ----------
export const RECS = [
  { kind: 'firewall rule', text: "bloquear telnet entrante (puerto 23)", who: "técnico de seguridad", ok: true },
  { kind: 'code fix', text: "validar la entrada antes de la consulta a la base de datos", who: 'programmer', ok: true },
  { kind: 'detection rule', text: "alertar ante 10 inicios de sesión fallidos en 1 min desde una misma IP", who: "ingeniero de detección", ok: true },
  { kind: 'access control', text: "quitar a todas las cuentas el acceso al servidor de archivos", who: "técnico de seguridad", ok: false },
];
export const reviewAt = u => { const { k, w } = stage(u, RECS.length); return { k, w, out: ss(0.04, 0.3, w), check: ss(0.36, 0.52, w), go: ss(0.56, 0.9, w) }; };
export const APPLIED = RECS.filter(r => r.ok).length;

// ---------- 1.5 triage: millions of events sorted into a few alerts (hypothetical network) ----------
export const EVENTS = 4000000;                                            // events a day
export const FLAG_RATE = 0.0001;                                          // the share the tool flags as likely malicious
export const FLAGGED = EVENTS * FLAG_RATE;
export const PER_MIN = 1, SHIFT_H = 8;                                    // an analyst looks carefully at one event a minute
export const PER_SHIFT = PER_MIN * 60 * SHIFT_H;
export const DAYS_ALL = EVENTS / PER_SHIFT;                               // analyst-shifts to look at every event
export const BLOCKED_IP = '203.0.113.77';
export const TRI = { n: 90, bad: [17, 52, 79] };                          // blocks drawn per loop, and which ones are flagged
export const triageAt = u => ({ u, act: gb(u, 0.62, 0.68, 0.92, 0.97) });
