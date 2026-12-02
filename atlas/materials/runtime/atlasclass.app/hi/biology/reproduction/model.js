// Reproduction model: every number the pages quote and the figure draws. Pure functions; each scene of the figure
// reads one clock (seconds) through the helpers below, and every loop closes on itself.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
const stepOf = (steps, u) => { let s = steps[0][1]; for (const [a, t] of steps) if (u >= a) s = t; return s; };
const gauss = (x, m, w) => Math.exp(-(((x - m) / w) ** 2) / 2);

// ---------- the opener: sperm swimming to an egg ----------
export const OPEN = { run: 12, sperm: 9, beats: 6 };

// ---------- D3.1 sexual and asexual ----------
export const MODES = { run: 9 };
export const MODE_STEPS = [
  [0.00, 'parents'],
  [0.25, "अलैंगिक: एक प्रतिलिपि; लैंगिक: युग्मक, प्रत्येक से एक समुच्चय"],
  [0.55, "संतानें: बाईं ओर क्लोन, दाईं ओर नए मिश्रण"],
];
export const modeStep = c => stepOf(MODE_STEPS, frac(c / MODES.run));

// ---------- D3.1 meiosis halves the chromosome number ----------
export const MEI = { run: 16, pairs: 2 };
export const MEI_STEPS = [
  [0.00, "द्विगुणित कोशिका: समजात के 2 युग्म"],
  [0.15, "समजात युग्म बनाते हैं (क्रॉसिंग ओवर)"],
  [0.32, "अर्धसूत्रण I: युग्म अलग होते हैं"],
  [0.55, "अर्धसूत्रण II: क्रोमैटिड अलग होते हैं"],
  [0.78, "चार अगुणित कोशिकाएँ, सब अलग-अलग"],
];
export const meiStep = c => stepOf(MEI_STEPS, frac(c / MEI.run));
export const HUMAN = { n: 23 };
export const COMBOS = 2 ** HUMAN.n;                                   // orientations of 23 pairs, ignoring crossing over
export const ZYGOTES = COMBOS ** 2;
export const combos = n => 2 ** n;

// ---------- D3.1 the reproductive systems ----------
export const MALE = { run: 10, sperm: 10 };
export const SCROTUM = { body: 37, testes: 34.5 };                   // °C, typical
export const FEMALE = { run: 14 };
export const CYCLE_DAYS = 28;
export const OVULATIONS = { from: 13, to: 50 };
export const LIFETIME_EGGS = Math.round((OVULATIONS.to - OVULATIONS.from) * 365.25 / CYCLE_DAYS);

// ---------- D3.1 gametes (approximate sizes, µm) ----------
export const EGG = { d: 110 }, SPERM = { head: [5, 3], length: 55 };
export const EGG_VOL = 4 / 3 * Math.PI * (EGG.d / 2) ** 3;
export const HEAD_VOL = 4 / 3 * Math.PI * (SPERM.head[0] / 2) * (SPERM.head[1] / 2) ** 2;
export const VOL_RATIO = EGG_VOL / HEAD_VOL;
export const GAM = { run: 6 };

// ---------- D3.1 the menstrual cycle: illustrative relative hormone levels (0–1) and endometrium thickness ----------
export const CYC = { run: 28 };                                       // one second a day
const gP = (d, m, w) => gauss(d, m, w) + gauss(d + CYCLE_DAYS, m, w) + gauss(d - CYCLE_DAYS, m, w);   // wraps, so day 28 is day 0
export const fsh = d => 0.25 + 0.35 * gP(d, 1, 3) + 0.35 * gP(d, 13.5, 0.9);
export const lh = d => 0.12 + 0.88 * gP(d, 13.6, 0.75);
export const estradiol = d => 0.12 + 0.85 * gP(d, 12.4, 2.2) + 0.4 * gP(d, 21.5, 3);
export const progesterone = d => 0.04 + 0.92 * gP(d, 21.5, 2.8);
export const ENDO = { low: 1, high: 10 };                              // mm, illustrative
export const endometrium = d => d < 5 ? ENDO.high * (1 - smooth(0, 5, d)) + ENDO.low * smooth(0, 5, d) : d < 14 ? ENDO.low + (7 - ENDO.low) * smooth(5, 14, d) : 7 + (ENDO.high - 7) * smooth(14, 22, d);
export const cycDay = c => frac(c / CYC.run) * CYCLE_DAYS;
export const OVULATION_DAY = 14;
export const phaseOf = d => d < 5 ? 'menstruation' : d < 13 ? "पुटकीय प्रावस्था" : d < 15.5 ? 'ovulation' : "पीतपिंड प्रावस्था";
export const HORMONES = [
  ['FSH', "अग्र पीयूष ग्रंथि", "एक पुटक बढ़ता है; उसकी कोशिकाएँ एस्ट्राडिऑल स्रावित करती हैं"],
  ['LH', "अग्र पीयूष ग्रंथि", "एक उछाल अंडोत्सर्ग को शुरू करता है; पुटक पीत पिंड बन जाता है"],
  ['estradiol', "पुटक (अंडाशय)", "गर्भाशय अंतःस्तर मोटा होता है; कम स्तर FSH और LH को रोकते हैं, उच्च स्तर उन्हें बढ़ाते हैं"],
  ['progesterone', "पीतपिंड (अंडाशय)", "गर्भाशय अंतःस्तर को मोटा रखता है; FSH और LH को रोकता है"],
];
// feedback on the pituitary through the cycle: which hormone acts, and how
export const feedbackOf = d => d < 11 ? ['estradiol', 'negative'] : d < 14.5 ? ['estradiol', 'positive'] : ['progesterone', 'negative'];

// ---------- D3.1 fertilization ----------
export const FERT = { run: 12 };
export const FERT_STEPS = [
  [0.00, "शुक्राणु अंडवाहिनी में अंडाणु तक पहुँचते हैं"],
  [0.18, "अग्रपिंडक अभिक्रिया: एंज़ाइम ज़ोना को पचाते हैं"],
  [0.40, "झिल्लियाँ जुड़ती हैं; शुक्राणु का केंद्रक भीतर आता है"],
  [0.55, "कॉर्टिकल अभिक्रिया: ज़ोना कठोर हो जाता है"],
  [0.78, "गुणसूत्रों के दोनों समुच्चय मिलते हैं: एक द्विगुणित युग्मनज"],
];
export const fertStep = c => stepOf(FERT_STEPS, frac(c / FERT.run));

// ---------- D3.1 IVF: one illustrative cycle ----------
export const IVF = { run: 16, eggs: 12, mature: 9, fertilized: 6, blastocysts: 3, transfer: 1 };
export const IVF_STAGES = [["अंडाणु एकत्र किए गए", IVF.eggs], ['mature', IVF.mature], ['fertilized', IVF.fertilized], ["दिन 5 पर ब्लास्टोसिस्ट", IVF.blastocysts], ['transferred', IVF.transfer]];
export const ivfStage = c => Math.min(IVF_STAGES.length - 1, Math.floor(frac(c / IVF.run) * (IVF_STAGES.length + 1)));

// ---------- D3.1 flowers and pollination ----------
export const FLOWER = { run: 12, pollen: 6 };
export const FLOWER_STEPS = [
  [0.00, "परागकण दूसरे फूल के परागकोश से निकलता है"],
  [0.35, "परागकण वर्तिकाग्र पर गिरते हैं"],
  [0.45, "वर्तिका में परागनलिका नीचे की ओर बढ़ती है"],
  [0.80, "यह बीजांड में प्रवेश करती है: निषेचन"],
];
export const flowerStep = c => stepOf(FLOWER_STEPS, frac(c / FLOWER.run));

// ---------- D3.1 seeds and germination ----------
export const SEED = { run: 16 };
export const GERM = { sown: 60, germinated: 47 };
export const GERM_PCT = GERM.germinated / GERM.sown * 100;
export const seedU = c => frac(c / SEED.run);
export const SEED_STEPS = [
  [0.00, "जल अवशोषित होता है: बीज फूलता है"],
  [0.20, "बीजावरण फटता है; मूलांकुर नीचे बढ़ता है"],
  [0.50, "प्रांकुर ऊपर बढ़ता है; बीजपत्र खप जाते हैं"],
  [0.85, "पत्तियाँ खुलती हैं: प्रकाश संश्लेषण शुरू होता है"],
];
export const seedStep = c => stepOf(SEED_STEPS, seedU(c));
export const WING = { run: 4 };                                         // a winged fruit spins down, four times a loop

// ---------- D3.1 HL pregnancy: illustrative hormone levels over 40 weeks (relative) ----------
export const PREG = { run: 16, weeks: 40, hcgPeak: 10, shift: [8, 12] };
export const hcg = w => smooth(2.5, 4.5, w) * gauss(w, PREG.hcgPeak, 3.2) + 0.12 * smooth(16, 22, w);   // from implantation; a low plateau later
export const progP = w => 0.05 + 0.95 * smooth(4, 40, w) ** 1.2;
export const estrogenP = w => 0.03 + 0.97 * smooth(6, 40, w) ** 1.6;
export const pregWeek = c => frac(c / PREG.run) * PREG.weeks;

// ---------- D3.1 HL birth: oxytocin and positive feedback (illustrative) ----------
export const BIRTH = { run: 12, rounds: 4, gain: 1.6 };
export const strength = k => BIRTH.gain ** k;                         // relative contraction strength after k rounds
export const birthRound = c => Math.min(BIRTH.rounds - 1, Math.floor(frac(c / BIRTH.run) * BIRTH.rounds));
