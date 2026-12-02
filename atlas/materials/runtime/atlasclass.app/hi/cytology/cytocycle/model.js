// Cell cycle, death and cancer model: every number the pages quote and the figure draws. Pure data and functions; each
// scene reads one clock (seconds) through phase(), the fraction of its loop it is at.
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const smooth = (a, b, x) => ease((x - a) / (b - a));
export const phase = (c, run) => ((c % run) + run) % run / run;
export const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));

// ---------- 6.1 the phases: a human cell in culture dividing once a day ----------
export const CYCLE = { run: 24 };                                     // one second of the figure per hour
export const PHASES = [['G1', 11], ['S', 8], ['G2', 4], ['M', 1]];      // hours
export const HOURS = PHASES.reduce((s, [, h]) => s + h, 0);           // 24
export const starts = PHASES.reduce((a, [, h], i) => [...a, a[i] + h], [0]);   // 0, 11, 19, 23, 24
export const phaseAtHour = h => PHASES[Math.max(0, starts.findIndex((s, i) => h >= s && h < starts[i + 1]))][0];
export const hourAt = c => phase(c, CYCLE.run) * HOURS;
// DNA content per cell, in units of the haploid C: 2 in G1, rising through S, 4 in G2 and M
export const dnaAt = h => h < starts[1] ? 2 : h < starts[2] ? 2 + 2 * (h - starts[1]) / PHASES[1][1] : 4;
// in an unsynchronized population, the fraction in each phase is its share of the cycle (ignoring the age skew)
export const MITOTIC_INDEX = PHASES[3][1] / HOURS;                    // ≈ 4%

// ---------- 6.2 cyclins and Cdks: levels through one cycle (arbitrary units) ----------
export const CYC = { run: 24 };
const bump = (h, a, b, c, d) => h < a ? 0 : h < b ? ease((h - a) / (b - a)) : h < c ? 1 : h < d ? 1 - ease((h - c) / (d - c)) : 0;
export const CYCLINS = [
  { name: "G1/S साइक्लिन (साइक्लिन E)", cdk: 'Cdk2', at: h => bump(h, 8, 11, 12, 15) },
  { name: "S साइक्लिन (साइक्लिन A)", cdk: "Cdk2, Cdk1", at: h => bump(h, 11, 14, 22, 23.4) },
  { name: "M साइक्लिन (साइक्लिन B)", cdk: 'Cdk1', at: h => bump(h, 15, 22.8, 23.3, 23.7) },
];
export const levelsAt = h => CYCLINS.map(c => c.at(h));

// ---------- 6.3 mitosis and the spindle checkpoint ----------
export const MIT = { run: 20, pairs: 4 };
const MSTAGES = ["पूर्वावस्था: गुणसूत्र संघनित होते हैं", "पश्च-पूर्वावस्था: काइनेटोकोर पकड़े जाते हैं", "मध्यावस्था: एक जोड़ी अब भी जुड़ी नहीं है; जाँच-बिंदु रुककर प्रतीक्षा करता है", "मध्यावस्था: सब जुड़ गए", "पश्चावस्था: सेपरेज़ कोहेसिन को काटता है", "टीलोफ़ेज़ और साइटोकाइनेसिस"];
export const MSPLIT = [0, 0.12, 0.28, 0.46, 0.56, 0.78, 1];
export const mitStage = c => { const u = phase(c, MIT.run); return Math.max(0, MSPLIT.findIndex((s, i) => u >= s && u < MSPLIT[i + 1])); };
export const mitStep = c => MSTAGES[mitStage(c)];

// ---------- 6.4 apoptosis ----------
export const APO = { run: 14, perDay: "50–70 अरब", worm: { made: 1090, die: 131 } };
export const WORM_LEFT = APO.worm.made - APO.worm.die;               // 959 somatic cells in the adult hermaphrodite
const ASTAGES = ["एक स्वस्थ कोशिका", "साइटोक्रोम c माइटोकॉन्ड्रिया से बाहर निकलता है", "एपोप्टोसोम कैस्पेस-9 को सक्रिय करता है, फिर कैस्पेस-3 को", "कोशिका सिकुड़ती है और उभार बनाती है; DNA कट जाता है", "वह एपोप्टोटिक पिंडों में टूट जाती है, फ़ॉस्फ़ेटिडिलसेरीन बाहर की ओर होता है", "एक मैक्रोफ़ेज उन्हें खा जाता है"];
export const apoStage = c => Math.min(5, Math.floor(phase(c, APO.run) * 6));
export const apoStep = c => ASTAGES[apoStage(c)];
// a caspase cascade that doubles each round (hypothetical): active enzyme after n rounds from one
export const cascade = (k, n) => k ** n;

// ---------- 6.5 cancer as many hits: incidence against age (Armitage and Doll) ----------
export const HITS = { run: 16, k: 6, a0: 30, a1: 80 };
// if k independent hits are needed, each at a constant small rate, incidence rises as age^(k−1)
export const incidence = (age, k = HITS.k) => (age / 50) ** (k - 1);  // relative to age 50
export const RISE_30_60 = incidence(60) / incidence(30);              // 2⁵ = 32
export const RB = { heritable: 0.4 };                                 // share of retinoblastoma cases that are heritable (about)
export const ageAt = c => HITS.a0 + (HITS.a1 - HITS.a0) * phase(c, HITS.run);
