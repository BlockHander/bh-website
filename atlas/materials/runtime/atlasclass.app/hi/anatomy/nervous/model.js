// The nervous system and senses: every number the pages quote and the figure draws. Physiology is the textbook's
// (OpenStax Anatomy and Physiology 2e, ch. 12–17): resting potential −70 mV, threshold −55 mV, peak +30 mV (12.4);
// the sodium–potassium pump's 3 Na⁺ out for 2 K⁺ in; 12 pairs of cranial and 31 pairs of spinal nerves; about 86
// billion neurons in the brain (Azevedo et al., 2009). The action-potential trace's timing is an illustration of the
// textbook shape, and the text says so. Each scene reads one clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
export const RUN = { divisions: 8, neuron: 20, ap: 10, synapse: 8, brain: 30, reflex: 6, ans: 12, eye: 12 };
export const STILL = { divisions: 3, neuron: 9, ap: 3.6, synapse: 3.6, brain: 1, reflex: 2.6, ans: 3, eye: 3 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the divisions ----------
export const NERVES = { cranial: 12, spinal: 31 };       // pairs
export const NEURONS = 86;                                // billion, in the brain

// ---------- the neuron's parts, lit in turn ----------
export const PARTS = [
  { key: 'dendrites', name: "द्रुमाश्म", does: "अन्य न्यूरॉनों से संकेत ग्रहण करते हैं" },
  { key: 'soma', name: "कोशिका काय (सोमा)", does: "केंद्रक रखती है; आने वाले संकेतों का योग करती है" },
  { key: 'hillock', name: "अक्षतंतु टीला", does: "जहाँ से क्रिया विभव शुरू होता है, यदि देहली तक पहुँचा जाए" },
  { key: 'axon', name: "अक्षतंतु", does: "क्रिया विभव को कोशिका काय से दूर ले जाता है" },
  { key: 'myelin', name: "माइलिन आवरण", does: "ग्लियल कोशिकाओं से मिला विद्युतरोधन; संकेत एक नोड से दूसरे नोड पर कूदता है" },
  { key: 'terminals', name: "अक्षतंतु के सिरे", does: "सिनैप्स पर न्यूरोट्रांसमीटर छोड़ते हैं" },
];
export const GLIA = [
  ["ऐस्ट्रोसाइट", 'CNS', "न्यूरॉनों को सहारा देते हैं; रक्त-मस्तिष्क अवरोध बनाने में मदद करते हैं"],
  ["ऑलिगोडेंड्रोसाइट", 'CNS', "हर एक कई ऐक्सॉनों पर माइलिन चढ़ाता है"],
  ["माइक्रोग्लिया", 'CNS', "मस्तिष्क की प्रतिरक्षा कोशिकाएँ: मलबे और सूक्ष्मजीवों को निगल लेती हैं"],
  ["एपेंडाइमा कोशिकाएँ", 'CNS', "निलयों को अस्तरित करती हैं; प्रमस्तिष्क-मेरु द्रव बनाती हैं"],
  ["श्वान कोशिकाएँ", 'PNS', "हर एक एक ऐक्सॉन के एक खंड पर माइलिन चढ़ाती है"],
  ["उपग्रह कोशिकाएँ", 'PNS', "गुच्छिकाओं में कोशिका-कायों को सहारा देती हैं"],
];

// ---------- the action potential (mV; ms on the figure's illustrative clock) ----------
export const AP = { rest: -70, thresh: -55, peak: 30, under: -80 };
export const T = { start: 1.0, cross: 1.5, peak: 2.0, low: 3.0, rest: 5.0, span: 6 };
export const vAt = t => t < T.start ? AP.rest
  : t < T.cross ? lerp(AP.rest, AP.thresh, smooth(T.start, T.cross, t))
  : t < T.peak ? lerp(AP.thresh, AP.peak, smooth(T.cross, T.peak, t))
  : t < T.low ? lerp(AP.peak, AP.under, smooth(T.peak, T.low, t))
  : lerp(AP.under, AP.rest, smooth(T.low, T.rest, t));
export const phaseAt = t => t < T.start ? "विश्राम: Na⁺/K⁺ पंप भीतरी भाग को ऋणात्मक बनाए रखता है" : t < T.cross ? "उद्दीपन झिल्ली को देहली की ओर विध्रुवित करता है"
  : t < T.peak ? "विध्रुवण: वोल्टता-द्वारित Na⁺ चैनल खुलते हैं, Na⁺ तेज़ी से अंदर आता है" : t < T.low ? "पुनर्ध्रुवण: Na⁺ चैनल बंद होते हैं, K⁺ चैनल खुलते हैं, K⁺ बाहर बहता है"
  : t < T.rest ? "अतिध्रुवण: K⁺ चैनल देर से बंद होते हैं; अपवर्तक काल" : "फिर विश्राम में";
export const tAt = u => lerp(-0.2, T.span + 0.2, u);
export const PUMP = { na: 3, k: 2 };

// ---------- the synapse ----------
export const synStep = u => u < 0.15 ? "क्रिया विभव ऐक्सॉन के अंतिम सिरे तक पहुँचता है" : u < 0.3 ? "वोल्टता-द्वारित Ca²⁺ चैनल खुलते हैं; Ca²⁺ अंदर आता है"
  : u < 0.45 ? "पुटिकाएँ झिल्ली से मिलती हैं और न्यूरोट्रांसमीटर छोड़ती हैं (बहिःक्षेपण)" : u < 0.7 ? "न्यूरोट्रांसमीटर दरार पार करके ग्राहियों से जुड़ता है: आयन चैनल खुलते हैं"
  : "न्यूरोट्रांसमीटर टूट जाता है या वापस ले लिया जाता है; संकेत समाप्त होता है";
export const synU = u => ({ spike: smooth(0, 0.15, u), ca: smooth(0.15, 0.3, u) * (1 - smooth(0.7, 0.85, u)), fuse: smooth(0.3, 0.45, u), cross: smooth(0.45, 0.62, u), bound: smooth(0.6, 0.64, u) * (1 - smooth(0.78, 0.82, u)), back: smooth(0.8, 0.98, u) });

// ---------- the brain's regions, lit in turn ----------
export const REGIONS = [
  { key: 'frontal', name: "अग्र पालि", does: "योजना, निर्णय, ऐच्छिक गति (प्राथमिक चालक वल्कुट), वाणी (ब्रोका क्षेत्र)" },
  { key: 'parietal', name: "पार्श्विका पालि", does: "स्पर्श, तापमान और शरीर की स्थिति (प्राथमिक संवेदी वल्कुट)" },
  { key: 'temporal', name: "शंख पालि", does: "श्रवण, गंध, स्मृति; भाषा की समझ (वर्निके क्षेत्र)" },
  { key: 'occipital', name: "पश्चकपाल पालि", does: 'vision' },
  { key: 'cerebellum', name: "अनुमस्तिष्क", does: "समन्वय, संतुलन, गति का समय-निर्धारण" },
  { key: 'thalamus', name: "थैलेमस", does: "संवेदी संकेतों को वल्कुट तक पहुँचाता है (डायएन्सेफेलॉन)" },
  { key: 'hypothalamus', name: "हाइपोथैलेमस", does: "तापमान, भूख, प्यास; पीयूष ग्रंथि को नियंत्रित करता है (डायएन्सेफेलॉन)" },
  { key: 'midbrain', name: "मध्य मस्तिष्क", does: "दृश्य और श्रवण प्रतिवर्त (मस्तिष्क स्तंभ)" },
  { key: 'pons', name: "पॉन्स", does: "प्रमस्तिष्क और अनुमस्तिष्क के बीच संकेत पहुँचाता है; साँस की लय बनाने में मदद करता है (मस्तिष्क स्तंभ)" },
  { key: 'medulla', name: "मेडुला ऑब्लॉंगेटा", does: "हृदय गति, रक्तचाप, श्वसन (मस्तिष्क स्तंभ)" },
];

// ---------- the reflex arc: the stages in order, each a fifth of a run ----------
export const ARC = ["ग्राही", "संवेदी न्यूरॉन", "समाकलन केंद्र (मेरुरज्जु)", "चालक न्यूरॉन", "प्रभावक (पेशी)"];
export const ARC_SAY = ["एक तान ग्राही थपकी को पहचानता है", "संकेत मेरुरज्जु की ओर अंदर जाता है", "रज्जु में: चालक न्यूरॉन पर एक सिनैप्स", "संकेत बाहर पेशी तक जाता है", "चतुःशिरस्क पेशी सिकुड़ती है: टाँग उछलती है"];
export const arcAt = u => Math.min(Math.floor(u * 5), 4);

// ---------- the autonomic nervous system ----------
export const ANS = [
  ['', "अनुकंपी", "परानुकंपी"],
  ["केंद्रीय तंत्रिका तंत्र से यहाँ से निकलता है", "वक्षीय और कटि मेरुरज्जु", "मस्तिष्क स्तंभ और त्रिक मेरुरज्जु"],
  ['ganglia', "मेरुरज्जु के पास (श्रृंखला)", "लक्ष्य अंग में या उसके पास"],
  ["गुच्छिका-पूर्व तंतु", "छोटा; ऐसीटिलकोलीन छोड़ता है", "लंबा; ऐसीटिलकोलीन छोड़ता है"],
  ["गुच्छिका-पश्च तंतु", "लंबा; (ज़्यादातर) नॉरएपिनेफ्रिन छोड़ता है", "छोटा; ऐसीटिलकोलीन छोड़ता है"],
  ["हृदय गति", 'up', 'down'],
  ['airways', 'widen', 'narrow'],
  ['digestion', 'slows', "तेज़ करता है"],
  ['pupils', 'dilate', 'constrict'],
];

// ---------- the eye: focusing near and far ----------
export const EYE_PARTS = [
  ["कॉर्निया", "पारदर्शी अगला भाग; प्रकाश को मोड़ने का अधिकांश काम करता है"], ["आइरिस और पुतली", "आइरिस की पेशी पुतली का आकार तय करती है"], ["लेंस", "आकार बदलकर फ़ोकस को बारीकी से ठीक करता है"],
  ["रेटिना", "छड़ें (मंद प्रकाश) और शंकु (रंग, विस्तार); फ़ोविया में केवल शंकु होते हैं"], ["दृक् तंत्रिका", "संकेतों को मस्तिष्क तक ले जाती है; आँख से निकलते समय अंधबिंदु बनाती है"],
];
export const focusAt = u => 0.5 - 0.5 * Math.cos(2 * Math.PI * u);   // 0 far object, 1 near object
export const SENSES = [["दृष्टि", "आँख: दृष्टिपटल में छड़ें और शंकु", 'light'], ["श्रवण", "कर्णावर्त (कॉक्लिया): रोम कोशिकाएँ", "ध्वनि तरंगें"], ["साम्यावस्था", "प्रघाण और अर्धवृत्ताकार नलिकाएँ: रोम कोशिकाएँ", "सिर की स्थिति और घूर्णन"],
  ["स्वाद", "स्वाद कलिकाएँ: स्वाद कोशिकाएँ", "भोजन में मौजूद रसायन"], ["गंध", "घ्राण उपकला: घ्राण न्यूरॉन", "हवा में मौजूद रसायन"]];
