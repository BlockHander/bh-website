// Biological bases of behavior: every number the pages quote and the figure draws. Physiology is the textbook one
// (membrane potentials, sleep stages and their EEG bands, the cone peaks, the 20–20,000 Hz range of hearing, the
// Greenwood map of the cochlea); dates and studies are the published ones (Darwin 1859, Galton 1883, Buck v. Bell 1927,
// Gage 1848, Broca 1861, Wernicke 1874, Melzack and Wall 1965, Sperry's Nobel 1981). Everything else (the twin
// correlations, the selection run, the heart-rate trace, the curves of alertness and melatonin, the night's hypnogram,
// the threshold curve, the Weber fraction) is a made-up illustration of the published pattern, and the text says so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
export const RUN = { neuron: 10, twins: 15, select: 18, tree: 20, heart: 16, synapse: 8, drugs: 10, hormones: 20, brainIn: 30, brainCx: 24, split: 16, circadian: 16, hypno: 24, thresh: 12, eye: 12, cochlea: 18, gate: 16 };
export const STILL = { neuron: 6.2, twins: 12, select: 15, tree: 17, heart: 6, synapse: 4.6, drugs: 4.4, hormones: 2.4, brainIn: 1.3, brainCx: 1.4, split: 5.6, circadian: 11, hypno: 21, thresh: 6, eye: 6, cochlea: 9, gate: 5 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a list shown one item at a time across a run: which one, and how far through it
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- 1.3 the action potential, as an electrode halfway down the axon records it ----------
// mV: resting about −70, threshold about −55, peak about +30, a brief undershoot below rest. ms: the spike passes the
// electrode at T.peak; it rises in half a millisecond, falls in one, and the membrane is back at rest by T.rest.
export const AP = { rest: -70, thresh: -55, peak: 30, under: -80 };
export const T = { start: 2.0, cross: 2.5, peak: 3.0, low: 4.0, rest: 6.5, span: 8 };
export const vAt = t => t < T.start ? AP.rest
  : t < T.cross ? lerp(AP.rest, AP.thresh, smooth(T.start, T.cross, t))
  : t < T.peak ? lerp(AP.thresh, AP.peak, smooth(T.cross, T.peak, t))
  : t < T.low ? lerp(AP.peak, AP.under, smooth(T.peak, T.low, t))
  : lerp(AP.under, AP.rest, smooth(T.low, T.rest, t));
export const phaseAt = t => t < T.start ? "विश्राम विभव" : t < T.cross ? "दहलीज़ की ओर विध्रुवण" : t < T.peak ? "विध्रुवण: Na⁺ भीतर दौड़ता है" : t < T.low ? "पुनर्ध्रुवण: K⁺ बाहर बहता है" : t < T.rest ? "दुर्दम्य अवधि" : "विश्राम विभव";
// the figure's time in ms over one run, and where the spike is along the axon (0 hillock, 1 terminals)
export const tmsAt = u => lerp(-0.5, T.span + 0.5, u);
export const ELECTRODE = 0.5, SPEED = 0.25;            // the electrode's place on the axon; axon lengths per ms (the figure's)
export const spikeAt = t => ELECTRODE + SPEED * (t - T.peak);

// ---------- 1.1 twin and adoption studies: how alike two people are, by genes and home shared (hypothetical) ----------
export const KIN = [
  { key: 'mzT', name: "समान जुड़वाँ, साथ पले", genes: 1, home: true, r: 0.85 },
  { key: 'mzA', name: "समान जुड़वाँ, अलग पले", genes: 1, home: false, r: 0.75 },
  { key: 'dzT', name: "भ्रातृ जुड़वाँ, साथ पले", genes: 0.5, home: true, r: 0.6 },
  { key: 'sib', name: "भाई-बहन, साथ पले", genes: 0.5, home: true, r: 0.45 },
  { key: 'adopt', name: "दत्तक भाई-बहन, साथ पले", genes: 0, home: true, r: 0.3 },
];
export const kinGrow = (u, i) => smooth(0.05 + 0.13 * i, 0.15 + 0.13 * i, u) * (1 - smooth(0.9, 1, u));

// ---------- 1.1 natural selection: a trait that doubles the odds of leaving offspring (hypothetical) ----------
// p′ = p(1 + s) / (1 + ps): the share carrying the trait in each generation, from 10% with s = 1
export const SEL = { p0: 0.1, s: 1, gens: 6, row: 20 };
export const selP = g => { let p = SEL.p0; for (let i = 0; i < g; i++) p = p * (1 + SEL.s) / (1 + p * SEL.s); return p; };
export const SELP = Array.from({ length: SEL.gens }, (_, g) => selP(g));
export const SELN = SELP.map(p => Math.round(p * SEL.row));
export const selShown = u => u > 0.92 ? 0 : Math.min(SEL.gens, Math.floor(smooth(0.02, 0.8, u) * SEL.gens + 1e-9) + 1);

// ---------- 1.2 the divisions of the nervous system: one path traced at a time ----------
export const NS = {
  ns: { name: "तंत्रिका तंत्र", up: null },
  cns: { name: "केंद्रीय तंत्रिका तंत्र", up: 'ns', text: "मस्तिष्क और मेरुरज्जु" },
  pns: { name: "परिधीय तंत्रिका तंत्र", up: 'ns', text: "मस्तिष्क और मेरुरज्जु के बाहर की हर तंत्रिका" },
  brain: { name: "मस्तिष्क", up: 'cns', text: "व्याख्या करता है, निर्णय लेता है, संग्रह करता है" },
  cord: { name: "मेरुरज्जु", up: 'cns', text: "शरीर और मस्तिष्क के बीच का राजमार्ग; प्रतिवर्ती क्रियाएँ चलाता है" },
  somatic: { name: "दैहिक", up: 'pns', text: "ऐच्छिक: कंकालीय पेशियाँ और इंद्रियाँ" },
  auto: { name: "स्वायत्त", up: 'pns', text: "स्वचालित: ग्रंथियाँ, हृदय, आँत" },
  symp: { name: "अनुकंपी", up: 'auto', text: "उत्तेजित करता है: लड़ो या भागो" },
  para: { name: "परानुकंपी", up: 'auto', text: "शांत करता है: विश्राम और पाचन" },
};
export const LEAVES = ['brain', 'cord', 'somatic', 'symp', 'para'];
export const pathTo = k => { const p = []; for (let n = k; n; n = NS[n].up) p.unshift(n); return p; };

// ---------- 1.2 the autonomic nervous system: heart rate through an alarm and the calm after (hypothetical) ----------
export const HR = { rest: 70, alarm: 120, min: 10 };     // beats per minute; the trace spans HR.min minutes
export const HRU = { up0: 0.2, up1: 0.32, down0: 0.55, down1: 0.85 };
export const hrAt = u => HR.rest + (HR.alarm - HR.rest) * smooth(HRU.up0, HRU.up1, u) * (1 - smooth(HRU.down0, HRU.down1, u));
export const hrPhase = u => u < HRU.up0 ? "विरामावस्था में" : u < HRU.down0 ? "अनुकंपी: लड़ो या भागो" : u < HRU.down1 ? "परानुकंपी: शांत करने वाला" : "विरामावस्था में";
// the heart beats a whole number of times each run: its phase is the running sum of the rate, rescaled
const HR_N = 400, HR_CUM = [0];
for (let i = 1; i <= HR_N; i++) HR_CUM.push(HR_CUM[i - 1] + hrAt((i - 0.5) / HR_N));
export const BEATS = 24;
export const beatPhase = u => { const x = Math.min(u, 1) * HR_N, i = Math.floor(x); return BEATS * (HR_CUM[i] + (i < HR_N ? (x - i) * hrAt((i + 0.5) / HR_N) : 0)) / HR_CUM[HR_N]; };

// ---------- 1.3 a synapse: release, binding, reuptake ----------
export const synU = u => ({ spike: smooth(0, 0.14, u), dock: smooth(0.14, 0.28, u), spread: smooth(0.28, 0.46, u), bound: smooth(0.46, 0.5, u) * (1 - smooth(0.64, 0.68, u)), back: smooth(0.68, 0.88, u), reform: smooth(0.88, 1, u) });
export const synStep = u => u < 0.14 ? "एक क्रिया विभव अंतिम सिरे तक पहुँचता है" : u < 0.28 ? "एक पुटिका झिल्ली से जुड़ जाती है" : u < 0.46 ? "न्यूरोट्रांसमीटर सिनैप्टिक अंतराल पार करता है" : u < 0.68 ? "यह ग्राहियों से जुड़ता है: अगली कोशिका उत्तेजित या संदमित होती है" : u < 0.88 ? "पुनर्ग्रहण: भेजने वाला न्यूरॉन इसे वापस ले लेता है" : "अगले संकेत के लिए फिर से पैक हो जाता है";
export const NT = [
  { name: "ऐसीटिलकोलीन", does: "पेशी क्रिया, अधिगम और स्मृति", note: "बहुत कम: अल्ज़ाइमर रोग; मायस्थीनिया ग्रेविस में ग्राहियों पर आक्रमण" },
  { name: "डोपामीन", does: "गति, पुरस्कार, ध्यान", note: "बहुत कम: पार्किंसन रोग; बहुत अधिक सक्रियता: स्किज़ोफ्रेनिया से संबंधित" },
  { name: "सेरोटोनिन", does: "मनोदशा, भूख, निद्रा", note: "बहुत कम: अवसाद से संबंधित" },
  { name: "नॉरएपिनेफ्रिन", does: "सतर्कता और उत्तेजना", note: "बहुत कम: उदास मनोदशा से संबंधित" },
  { name: "ग्लूटामेट", does: "मुख्य उत्तेजक न्यूरोट्रांसमीटर; स्मृति", note: "बहुत अधिक: अतिउद्दीपन, माइग्रेन, दौरे" },
  { name: "GABA", does: "मुख्य संदमक न्यूरोट्रांसमीटर", note: "बहुत कम: दौरे, कंपन, अनिद्रा से संबंधित" },
  { name: "एंडोर्फिन", does: "पीड़ा से राहत और आनंद", note: "ओपिऑइड औषधियाँ इनकी नकल करती हैं" },
  { name: "सब्स्टेंस P", does: "पीड़ा के संकेत ले जाता है", note: "एंडोर्फिन इसके स्राव को कम करते हैं" },
];

// ---------- 1.3 drugs at the receptor ----------
export const DRUG = [
  { key: 'nt', name: "न्यूरोट्रांसमीटर", fires: true, text: "मस्तिष्क का अपना संदेशवाहक जुड़ता है और ग्राही सक्रिय हो जाता है" },
  { key: 'ago', name: "एगोनिस्ट", fires: true, text: "एक औषधि जो संदेशवाहक की नकल करती है: यह जुड़ती है और ग्राही सक्रिय हो जाता है" },
  { key: 'anta', name: "एंटागोनिस्ट", fires: false, text: "एक औषधि जो जुड़ती है पर सक्रिय नहीं करती, और संदेशवाहक को रोक देती है" },
  { key: 'rui', name: "पुनर्ग्रहण अवरोधक", fires: true, text: "एक औषधि जो पुनर्ग्रहण को रोकती है: संदेशवाहक अंतराल में रहता है और काम करता रहता है" },
];
export const drugU = u => ({ come: smooth(0.04, 0.3, u), fire: smooth(0.3, 0.36, u) * (1 - smooth(0.58, 0.64, u)), leave: smooth(0.62, 0.86, u), linger: smooth(0.3, 0.36, u) * (1 - smooth(0.86, 0.94, u)) });
export const CLASSES = [
  { name: "अवसादक", ex: 'alcohol', does: "तंत्रिका क्रिया और शारीरिक कार्यों को धीमा करते हैं" },
  { name: "उद्दीपक", ex: "कैफ़ीन, कोकीन, मेथाम्फ़ेटामीन", does: "तंत्रिका क्रिया को उत्तेजित करते हैं और शारीरिक कार्यों को तेज़ करते हैं" },
  { name: "विभ्रमजनक", ex: "मारिजुआना, LSD", does: "प्रत्यक्षण को विकृत करते हैं और बिना इनपुट के संवेदी प्रतिबिंब उत्पन्न करते हैं" },
  { name: "ओपिऑइड", ex: "हेरोइन, फ़ेंटानिल, मॉर्फ़ीन", does: "एंडोर्फिन की नकल करते हैं: पीड़ा को कुंद करते हैं, श्वसन को दबाते हैं" },
];

// ---------- 1.3 the endocrine system: hormones ride the blood, slowly; nerves are fast ----------
export const GLANDS = [
  { key: 'pituitary', name: "पीयूष", hormone: 'oxytocin', does: "बंधन, प्रसव, स्तनपान; मास्टर ग्रंथि, जिसे हाइपोथैलेमस चलाता है" },
  { key: 'pineal', name: "पीनियल ग्रंथि", hormone: 'melatonin', does: "अँधेरे में बढ़ता है: नींद आना" },
  { key: 'adrenal', name: "अधिवृक्क ग्रंथियाँ", hormone: "एड्रेनालिन (एपिनेफ्रिन)", does: "लड़ो या भागो: हृदय गति, रक्त शर्करा बढ़ती है" },
  { key: 'stomach', name: "आमाशय", hormone: 'ghrelin', does: "खाली आमाशय भूख का संकेत देता है" },
  { key: 'fat', name: "वसा कोशिकाएँ", hormone: 'leptin', does: "संकेत देती हैं कि पर्याप्त भंडार है: भूख कम" },
];
export const NERVE_P = 2;                                // seconds for a nerve signal to cross; divides RUN.hormones

// ---------- 1.4 the brain: inside (the cortex lifted away), then the cortex ----------
export const INNER = [
  { key: 'medulla', name: "मेडुला", does: "हृदय की धड़कन और श्वसन" },
  { key: 'pons', name: "पॉन्स", does: "मस्तिष्क स्तंभ में एक सेतु; गति और निद्रा के समन्वय में सहायक" },
  { key: 'ras', name: "जालिका सक्रियण तंत्र", does: "उत्तेजना और सतर्कता; छानता है कि क्या चेतना तक पहुँचे" },
  { key: 'cerebellum', name: "अनुमस्तिष्क", does: "संतुलन, समन्वय, समय-निर्धारण; प्रक्रियात्मक स्मृति" },
  { key: 'thalamus', name: "थैलेमस", does: "संवेदी रिले: गंध को छोड़कर हर इंद्रिय इससे होकर गुज़रती है" },
  { key: 'hypothalamus', name: "हाइपोथैलेमस", does: "भूख, प्यास, तापमान; पीयूष ग्रंथि को चलाता है" },
  { key: 'pituitary', name: "पीयूष ग्रंथि", does: "अंतःस्रावी तंत्र की मास्टर ग्रंथि" },
  { key: 'amygdala', name: "एमिग्डाला", does: "संवेग, विशेषकर भय और आक्रामकता" },
  { key: 'hippocampus', name: "हिप्पोकैम्पस", does: "नई स्पष्ट स्मृतियाँ बनाता है" },
  { key: 'reward', name: "पुरस्कार केंद्र", does: "डोपामीन पथ: आनंद और अभिप्रेरणा" },
];
export const CORTEX = [
  { key: 'frontal', name: "अग्र पालि", does: "योजना, निर्णय, व्यक्तित्व (अग्रललाट वल्कुट)" },
  { key: 'motor', name: "प्रेरक वल्कुट", does: "ऐच्छिक गति, शरीर का विपरीत पक्ष" },
  { key: 'soma', name: "दैहिक संवेदी वल्कुट", does: "स्पर्श और शरीर की स्थिति, विपरीत पक्ष" },
  { key: 'parietal', name: "पार्श्विका पालि", does: "स्पर्श, स्थान और संख्याएँ" },
  { key: 'occipital', name: "पश्चकपाल पालि", does: 'vision' },
  { key: 'temporal', name: "शंख पालि", does: "श्रवण; भाषा की समझ" },
  { key: 'broca', name: "ब्रोका क्षेत्र", does: "वाक् उत्पन्न करना (प्रायः बायाँ अग्र)" },
  { key: 'wernicke', name: "वर्निके क्षेत्र", does: "भाषा को समझना (प्रायः बायाँ शंख)" },
];
export const CASES = { gage: 1848, broca: 1861, wernicke: 1874, sperry: 1981 };

// ---------- 1.4 the split brain: an image in the left visual field ----------
export const splitU = u => { const h = u < 0.5 ? 0 : 1, v = (u - 0.5 * h) * 2; return { cut: h, v, see: smooth(0.04, 0.3, v), cross: smooth(0.32, 0.6, v), act: smooth(0.62, 0.84, v), out: smooth(0.88, 1, v) }; };
export const WORD = 'key';

// ---------- 1.5 circadian rhythm: alertness and melatonin over a day (illustrative shapes) ----------
export const alertAt = h => 0.55 + 0.3 * Math.cos(2 * Math.PI * (h - 17) / 24) - 0.1 * Math.exp(-((((h - 14.5) / 1.4)) ** 2));
const wrap = h => ((h % 24) + 36) % 24 - 12;
export const melAt = h => 0.08 + 0.8 * Math.exp(-((wrap(h - 3) / 3) ** 2));
export const NIGHT = [22, 6];                            // the dark hours shaded on the graph: 10 p.m. to 6 a.m.
export const hourAt = u => 24 * u;
export const clockStr = h => { const hh = Math.floor(h) % 24, m = Math.floor((h % 1) * 60); return `${(hh % 12) || 12}:${String(m).padStart(2, '0')} ${hh < 12 ? 'a.m.' : 'p.m.'}`; };

// ---------- 1.5 an idealized night's sleep, in hours, and the EEG of each stage ----------
// levels for the hypnogram: wake 4, REM 3, N1 2, N2 1, N3 0. Cycles of about 90 minutes; deep sleep early, REM
// periods growing toward morning. An illustration of the textbook pattern, not one person's record.
export const LEVEL = { W: 4, REM: 3, N1: 2, N2: 1, N3: 0 };
export const NIGHT_SEG = [[0, 'W'], [0.1, 'N1'], [0.2, 'N2'], [0.45, 'N3'], [1.05, 'N2'], [1.25, 'REM'], [1.4, 'N2'], [1.6, 'N3'], [2.2, 'N2'], [2.7, 'REM'], [2.95, 'N1'], [3.0, 'N2'], [3.4, 'N3'], [3.7, 'N2'], [4.25, 'REM'], [4.65, 'N2'], [5.75, 'REM'], [6.25, 'N1'], [6.35, 'N2'], [7.2, 'REM'], [7.85, 'W']];
export const HOURS = 8;
export const stageAt = h => { let s = NIGHT_SEG[0][1]; for (const [t, k] of NIGHT_SEG) if (h >= t) s = k; return s; };
const hoursIn = k => NIGHT_SEG.reduce((a, [t, s], i) => a + (s === k ? (NIGHT_SEG[i + 1]?.[0] ?? HOURS) - t : 0), 0);
export const SLEEP_H = HOURS - hoursIn('W');
export const SHARE = Object.fromEntries(['REM', 'N1', 'N2', 'N3'].map(k => [k, hoursIn(k) / SLEEP_H]));
export const REM_MIN = NIGHT_SEG.flatMap(([t, s], i) => s === 'REM' ? [Math.round(60 * (NIGHT_SEG[i + 1][0] - t))] : []);
export const levelAt = h => { const k = NIGHT_SEG.findIndex(([t]) => t > h), i = k < 0 ? NIGHT_SEG.length - 1 : k - 1;
  const a = LEVEL[NIGHT_SEG[i][1]], n = NIGHT_SEG[i + 1]; if (!n) return a; const r = smooth(n[0] - 0.03, n[0], h); return a + (LEVEL[n[1]] - a) * r; };
export const nightH = u => HOURS * smooth(0.02, 0.92, u);
export const EEG = {
  W: { name: "जागृत, शिथिल", wave: "अल्फ़ा तरंगें, 8–12 Hz", hz: 10, amp: 0.35 },
  N1: { name: "NREM 1", wave: "थीटा तरंगें, 4–7 Hz", hz: 6, amp: 0.45 },
  N2: { name: "NREM 2", wave: "निद्रा तकली और K-जटिलताएँ", hz: 6, amp: 0.4 },
  N3: { name: "NREM 3", wave: "डेल्टा तरंगें, 4 Hz से कम: गहरी नींद", hz: 2, amp: 1 },
  REM: { name: 'REM', wave: "तेज़, कम आयाम की तरंगें, जागृति जैसी: विरोधाभासी निद्रा", hz: 18, amp: 0.25 },
};
// one second of EEG; every frequency is a whole number of hertz, so the strip scrolls one second per EEG_P and closes
export const EEG_P = 2;
export const eegAt = (k, x) => {
  const e = EEG[k], TAU = 2 * Math.PI;
  let y = e.amp * Math.sin(TAU * e.hz * x) + 0.12 * e.amp * Math.sin(TAU * 3 * e.hz * x + 1);
  if (k === 'N2') y += 0.35 * Math.sin(TAU * 13 * x) * Math.exp(-((((x % 1) - 0.3) / 0.08) ** 2)) - 1.1 * Math.exp(-((((x % 1) - 0.75) / 0.05) ** 2)) + 0.6 * Math.exp(-((((x % 1) - 0.83) / 0.05) ** 2));
  return y;
};

// ---------- 1.6 thresholds: detection against intensity, and Weber's law (hypothetical numbers) ----------
export const PSY = { mid: 5, w: 0.6 };                  // the absolute threshold: detected half the time
export const detect = x => 100 / (1 + Math.exp(-(x - PSY.mid) / PSY.w));
export const WEBER = { k: 0.02, max: 500 };              // grams: a just-noticeable difference of 2% of the weight held
export const jnd = w => WEBER.k * w;
export const threshX = u => lerp(1, 9, 0.5 - 0.5 * Math.cos(2 * Math.PI * u));
export const weberW = u => lerp(50, 450, 0.5 - 0.5 * Math.cos(2 * Math.PI * u));
export const SDT = [["संकेत मौजूद", 'hit', 'miss'], ["संकेत अनुपस्थित", "झूठा अलार्म", "सही अस्वीकृति"]];

// ---------- 1.6 vision: cones by their peak wavelength (nm), and a wavelength swept through the spectrum ----------
export const CONES = [{ key: 'S', peak: 420, w: 30 }, { key: 'M', peak: 530, w: 45 }, { key: 'L', peak: 560, w: 50 }];
export const coneAt = (c, nm) => Math.exp(-(((nm - c.peak) / c.w) ** 2) / 2);
export const NM = [400, 700];
export const nmAt = u => lerp(NM[0] + 10, NM[1] - 10, 0.5 - 0.5 * Math.cos(2 * Math.PI * u));
export const RODS_PER_CONE = 20;

// ---------- 1.6 hearing: where along the cochlea each pitch peaks (Greenwood, human: x = 0 apex, 1 base) ----------
export const GW = { A: 165.4, a: 2.1, k: 0.88 };
export const greenwood = x => GW.A * (10 ** (GW.a * x) - GW.k);
export const placeOf = f => Math.log10(f / GW.A + GW.k) / GW.a;
export const HEAR = [20, 20000];
export const TONES = [4000, 1000, 250];
export const WAVE_HZ = 1;                                // the figure's slow wiggle, cycles per second

// ---------- 1.6 gate-control theory (Melzack and Wall, 1965) ----------
export const gateU = u => smooth(0.45, 0.55, u) * (1 - smooth(0.88, 0.96, u));   // 0 open → 1 closed by rubbing
export const PAIN_P = 2, TOUCH_P = 1;
