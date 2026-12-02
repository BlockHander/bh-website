// Blood, heart and vessels: every number the pages quote and the figure draws. Physiology is the textbook's
// (OpenStax Anatomy and Physiology 2e, ch. 18–21): hematocrit about 45%, plasma about 55%, buffy coat under 1%;
// erythrocytes live up to 120 days; about 5.4 million per µL (men), 4.8 million (women); leukocytes 5000–10,000 per µL;
// the ABO and Rh groups; the SA node alone fires 80–100 times a minute, the AV node delays the signal about 100 ms;
// a 75-beat cycle of 800 ms (atrial systole 100, ventricular systole 270, diastole 430); stroke volume about 70 mL,
// end-diastolic volume about 130 mL; blood pressure 120/80 mm Hg and MAP = diastolic + (systolic − diastolic)/3.
// The ECG and pressure traces are illustrations of the textbook shapes, and the text says so.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const bump = (x, c, w) => Math.exp(-(((x - c) / w) ** 2));
export const RUN = { blood: 6, rbc: 8, abo: 16, flow: 12, ecg: 3.2, cycle: 3.2, bp: 8, lymph: 12 };
export const STILL = { blood: 5, rbc: 5, abo: 2, flow: 4.5, ecg: 0.9, cycle: 0.9, bp: 2, lymph: 6 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the blood, spun down ----------
export const SPUN = { plasma: 55, buffy: 1, rbc: 45 };       // percent of the tube (buffy coat under 1%)
export const PLASMA = [["Agua", "cerca de 92%", "transporta todo lo demás; retiene calor"], ["Proteínas", "albúmina, globulinas (anticuerpos), fibrinógeno", "presión osmótica, defensa, coagulación"], ["Otros solutos", "iones, nutrimentos, desechos, hormonas, gases", 'transport']];
export const CELLS = [["Eritrocitos (glóbulos rojos)", "cerca de 5.4 millones por µL (hombres), 4.8 millones (mujeres)", "transportan O₂ y algo de CO₂"], ["Leucocitos (glóbulos blancos)", "5000–10,000 por µL", 'defense'], ["Plaquetas", "fragmentos de células grandes", 'clotting']];

// ---------- 6.1 the red cell and hemoglobin ----------
export const RBC = { life: 120, hemes: 4 };   // days; heme groups (O₂ each) per hemoglobin
export const loadAt = u => smooth(0.05, 0.4, u) * (1 - smooth(0.6, 0.95, u));    // 0 in tissues, 1 in the lungs

// ---------- 6.2 the ABO groups ----------
export const ABO = [
  { type: 'A', antigens: ['A'], antibodies: 'anti-B' }, { type: 'B', antigens: ['B'], antibodies: 'anti-A' },
  { type: 'AB', antigens: ['A', 'B'], antibodies: 'neither' }, { type: 'O', antigens: [], antibodies: "anti-A y anti-B" },
];
// can a recipient take a donor's red cells? only if the donor's cells carry no antigen the recipient lacks
export const canGive = (donor, recipient) => donor.antigens.every(a => recipient.antigens.includes(a));

// ---------- 6.3 the path through the heart ----------
export const PATH = [
  { key: 'ra', name: "Aurícula derecha", say: "la sangre pobre en O₂ regresa del cuerpo (venas cavas)" },
  { key: 'rv', name: "Ventrículo derecho", say: "pasa por la válvula tricúspide; sale bombeada por el tronco pulmonar" },
  { key: 'lungs', name: "Pulmones", say: "circulación pulmonar: sale el CO₂, entra el O₂" },
  { key: 'la', name: "Aurícula izquierda", say: "regresa la sangre rica en O₂ (venas pulmonares)" },
  { key: 'lv', name: "Ventrículo izquierdo", say: "pasa por la válvula mitral; sale bombeada por la aorta hacia el cuerpo" },
  { key: 'bodyH', name: "Carrocería", say: "circulación sistémica: O₂ hacia los tejidos, CO₂ de regreso" },
];

// ---------- 6.4 the conduction system and the ECG (illustrative shape, mV against s) ----------
export const COND = [
  { key: 'sa', name: "Nodo SA", say: "el marcapasos: se activa por sí solo, de 80 a 100 veces por minuto si actúa solo" },
  { key: 'av', name: "Nodo AV", say: "retrasa la señal unos 100 ms para que las aurículas terminen de vaciarse" },
  { key: 'his', name: "Haz AV y ramas del haz", say: "llevan la señal por el tabique" },
  { key: 'purk', name: "Fibras de Purkinje", say: "la reparten por las paredes de los ventrículos, desde el vértice hacia arriba" },
];
export const SA = [80, 100], AV_MS = 100, HR = 75;
export const BEAT = 60 / HR;                      // s per beat: 0.8
export const ecgAt = t => { const x = t % BEAT; return 0.15 * bump(x, 0.08, 0.035) - 0.12 * bump(x, 0.215, 0.012) + 1.0 * bump(x, 0.235, 0.014) - 0.25 * bump(x, 0.255, 0.012) + 0.3 * bump(x, 0.45, 0.05); };
export const ecgSay = t => { const x = t % BEAT; return x < 0.13 ? "Onda P: las aurículas se despolarizan" : x < 0.19 ? "Segmento PR: el retraso del nodo AV" : x < 0.29 ? "Complejo QRS: los ventrículos se despolarizan" : x < 0.55 ? "Onda T: los ventrículos se repolarizan" : "reposo entre latidos"; };
export const condAt = t => { const x = t % BEAT; return x < 0.09 ? 0 : x < 0.19 ? 1 : x < 0.225 ? 2 : x < 0.3 ? 3 : -1; };

// ---------- 6.5 the cardiac cycle (ms) and cardiac output ----------
export const CC = { atrial: 100, vsys: 270, diast: 430 };
export const CC_MS = CC.atrial + CC.vsys + CC.diast;    // 800
export const SV = 70, EDV = 130, ESV = EDV - SV;         // mL
export const CO = HR * SV / 1000;                        // L/min: 5.25
export const volAt = ms => { const x = ms % CC_MS; return x < CC.atrial ? lerp(EDV - 20, EDV, smooth(0, CC.atrial, x)) : x < CC.atrial + CC.vsys ? lerp(EDV, ESV, smooth(CC.atrial + 40, CC.atrial + CC.vsys, x)) : lerp(ESV, EDV - 20, smooth(CC.atrial + CC.vsys + 60, CC_MS - 60, x)); };
export const ccSay = ms => { const x = ms % CC_MS; return x < CC.atrial ? "sístole auricular: las aurículas terminan de llenar los ventrículos" : x < CC.atrial + CC.vsys ? "sístole ventricular: los ventrículos expulsan el volumen sistólico" : "diástole: el corazón se relaja y se llena"; };

// ---------- 6.6 vessels and blood pressure ----------
export const BP = { sys: 120, dia: 80 };
export const MAP = BP.dia + (BP.sys - BP.dia) / 3;       // 93.3 mm Hg
export const VESSELS = [["Arteria", "pared gruesa, muscular y elástica", "presión alta, se aleja del corazón"], ["Capilar", "una célula de grosor (endotelio)", "intercambio con los tejidos"], ["Vena", "pared delgada, luz amplia; válvulas", "presión baja, de regreso al corazón"]];
// pressure along the circuit (illustrative): x from 0 (aorta) to 1 (right atrium)
export const SEGS = [['aorta', 0], ['arteries', 0.18], ['arterioles', 0.38], ['capillaries', 0.56], ['venules', 0.72], ['veins', 0.84]];
export const pAt = (x, ph) => { const pulse = (1 - smooth(0.3, 0.5, x)), mean = x < 0.3 ? lerp(MAP, MAP - 8, x / 0.3) : x < 0.5 ? lerp(MAP - 8, 35, smooth(0.3, 0.5, x)) : x < 0.7 ? lerp(35, 18, (x - 0.5) / 0.2) : lerp(18, 2, smooth(0.7, 1, x));
  return mean + pulse * ((BP.sys - BP.dia) * (ph - 1 / 3)); };   // ph in [0, 1]: 0 diastole, 1 systole
export const phAt = u => { const x = frac(u * 4); return x < 0.3 ? smooth(0, 0.3, x) : 1 - smooth(0.3, 1, x); };

// ---------- 6.7 lymph and immunity ----------
export const DEFENSE = [
  ["Barreras (innatas)", "piel, moco, ácido del estómago", "impiden la entrada de patógenos"], ["Respuestas innatas", "fagocitos, inflamación, fiebre, células asesinas naturales", "rápidas, iguales contra cualquier invasor"],
  ["Adaptativa: linfocitos B", "producen anticuerpos", "específica; con memoria (células de memoria)"], ["Adaptativa: linfocitos T", "los linfocitos T cooperadores coordinan; los linfocitos T citotóxicos matan las células infectadas", "específica; con memoria"],
];
