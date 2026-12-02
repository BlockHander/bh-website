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
export const PLASMA = [["जल", "लगभग 92%", "बाकी सब कुछ ले जाता है; ऊष्मा धारण करता है"], ["प्रोटीन", "ऐल्ब्युमिन, ग्लोब्युलिन (प्रतिरक्षी), फ़ाइब्रिनोजन", "परासरणी दाब, रक्षा, थक्का जमना"], ["अन्य विलेय", "आयन, पोषक तत्त्व, अपशिष्ट, हार्मोन, गैसें", 'transport']];
export const CELLS = [["इरिथ्रोसाइट (लाल कोशिकाएँ)", "लगभग 5.4 मिलियन प्रति µL (पुरुष), 4.8 मिलियन (महिलाएँ)", "O₂ और कुछ CO₂ ले जाती हैं"], ["ल्यूकोसाइट (श्वेत कोशिकाएँ)", "5000–10,000 प्रति µL", 'defense'], ["प्लेटलेट", "बड़ी कोशिकाओं के टुकड़े", 'clotting']];

// ---------- 6.1 the red cell and hemoglobin ----------
export const RBC = { life: 120, hemes: 4 };   // days; heme groups (O₂ each) per hemoglobin
export const loadAt = u => smooth(0.05, 0.4, u) * (1 - smooth(0.6, 0.95, u));    // 0 in tissues, 1 in the lungs

// ---------- 6.2 the ABO groups ----------
export const ABO = [
  { type: 'A', antigens: ['A'], antibodies: 'anti-B' }, { type: 'B', antigens: ['B'], antibodies: 'anti-A' },
  { type: 'AB', antigens: ['A', 'B'], antibodies: 'neither' }, { type: 'O', antigens: [], antibodies: "anti-A और anti-B" },
];
// can a recipient take a donor's red cells? only if the donor's cells carry no antigen the recipient lacks
export const canGive = (donor, recipient) => donor.antigens.every(a => recipient.antigens.includes(a));

// ---------- 6.3 the path through the heart ----------
export const PATH = [
  { key: 'ra', name: "दायाँ अलिंद", say: "कम O₂ वाला रक्त शरीर से लौटता है (महाशिराएँ)" },
  { key: 'rv', name: "दायाँ निलय", say: "त्रिकपर्दी कपाट से; फुफ्फुसीय धमनी-मूल से बाहर पंप होता है" },
  { key: 'lungs', name: "फेफड़े", say: "फुफ्फुसीय परिसंचरण: CO₂ बाहर, O₂ भीतर" },
  { key: 'la', name: "बायाँ अलिंद", say: "भरपूर O₂ वाला रक्त लौटता है (फुफ्फुसीय शिराएँ)" },
  { key: 'lv', name: "बायाँ निलय", say: "द्विकपर्दी कपाट से; महाधमनी से शरीर में पंप होता है" },
  { key: 'bodyH', name: "ढाँचा", say: "दैहिक परिसंचरण: ऊतकों तक O₂, वापस CO₂" },
];

// ---------- 6.4 the conduction system and the ECG (illustrative shape, mV against s) ----------
export const COND = [
  { key: 'sa', name: "SA नोड", say: "गति निर्धारक: अपने आप स्पंदित होता है, अकेले मिनट में 80–100 बार" },
  { key: 'av', name: "AV नोड", say: "संकेत को लगभग 100 ms रोकता है ताकि अलिंद खाली होना पूरा कर लें" },
  { key: 'his', name: "AV बंडल और बंडल शाखाएँ", say: "संकेत को पट के साथ नीचे ले जाती हैं" },
  { key: 'purk', name: "पर्किंजे तंतु", say: "इसे निलय की दीवारों में फैलाते हैं, शीर्ष से ऊपर की ओर" },
];
export const SA = [80, 100], AV_MS = 100, HR = 75;
export const BEAT = 60 / HR;                      // s per beat: 0.8
export const ecgAt = t => { const x = t % BEAT; return 0.15 * bump(x, 0.08, 0.035) - 0.12 * bump(x, 0.215, 0.012) + 1.0 * bump(x, 0.235, 0.014) - 0.25 * bump(x, 0.255, 0.012) + 0.3 * bump(x, 0.45, 0.05); };
export const ecgSay = t => { const x = t % BEAT; return x < 0.13 ? "P तरंग: अलिंद विध्रुवित होते हैं" : x < 0.19 ? "PR खंड: AV नोड की देरी" : x < 0.29 ? "QRS समूह: निलय विध्रुवित होते हैं" : x < 0.55 ? "T तरंग: निलय पुनर्ध्रुवित होते हैं" : "धड़कनों के बीच विश्राम"; };
export const condAt = t => { const x = t % BEAT; return x < 0.09 ? 0 : x < 0.19 ? 1 : x < 0.225 ? 2 : x < 0.3 ? 3 : -1; };

// ---------- 6.5 the cardiac cycle (ms) and cardiac output ----------
export const CC = { atrial: 100, vsys: 270, diast: 430 };
export const CC_MS = CC.atrial + CC.vsys + CC.diast;    // 800
export const SV = 70, EDV = 130, ESV = EDV - SV;         // mL
export const CO = HR * SV / 1000;                        // L/min: 5.25
export const volAt = ms => { const x = ms % CC_MS; return x < CC.atrial ? lerp(EDV - 20, EDV, smooth(0, CC.atrial, x)) : x < CC.atrial + CC.vsys ? lerp(EDV, ESV, smooth(CC.atrial + 40, CC.atrial + CC.vsys, x)) : lerp(ESV, EDV - 20, smooth(CC.atrial + CC.vsys + 60, CC_MS - 60, x)); };
export const ccSay = ms => { const x = ms % CC_MS; return x < CC.atrial ? "अलिंद प्रकुंचन: अलिंद निलयों को ऊपर तक भरते हैं" : x < CC.atrial + CC.vsys ? "निलय प्रकुंचन: निलय स्ट्रोक आयतन को बाहर फेंकते हैं" : "अनुशिथिलन: हृदय शिथिल होकर भरता है"; };

// ---------- 6.6 vessels and blood pressure ----------
export const BP = { sys: 120, dia: 80 };
export const MAP = BP.dia + (BP.sys - BP.dia) / 3;       // 93.3 mm Hg
export const VESSELS = [["धमनी", "मोटी, पेशीय, प्रत्यास्थ दीवार", "उच्च दाब, हृदय से दूर"], ["केशिका", "एक कोशिका मोटी (अंतःस्तर)", "ऊतकों से विनिमय"], ["शिरा", "पतली दीवार, चौड़ा स्थान; कपाट", "निम्न दाब, हृदय की ओर वापस"]];
// pressure along the circuit (illustrative): x from 0 (aorta) to 1 (right atrium)
export const SEGS = [['aorta', 0], ['arteries', 0.18], ['arterioles', 0.38], ['capillaries', 0.56], ['venules', 0.72], ['veins', 0.84]];
export const pAt = (x, ph) => { const pulse = (1 - smooth(0.3, 0.5, x)), mean = x < 0.3 ? lerp(MAP, MAP - 8, x / 0.3) : x < 0.5 ? lerp(MAP - 8, 35, smooth(0.3, 0.5, x)) : x < 0.7 ? lerp(35, 18, (x - 0.5) / 0.2) : lerp(18, 2, smooth(0.7, 1, x));
  return mean + pulse * ((BP.sys - BP.dia) * (ph - 1 / 3)); };   // ph in [0, 1]: 0 diastole, 1 systole
export const phAt = u => { const x = frac(u * 4); return x < 0.3 ? smooth(0, 0.3, x) : 1 - smooth(0.3, 1, x); };

// ---------- 6.7 lymph and immunity ----------
export const DEFENSE = [
  ["अवरोध (सहज)", "त्वचा, श्लेष्मा, आमाशय का अम्ल", "रोगजनकों को बाहर रखते हैं"], ["सहज अनुक्रियाएँ", "भक्षकाणु, शोथ, ज्वर, प्राकृतिक मारक कोशिकाएँ", "तेज़, हर आक्रमणकारी के विरुद्ध एक-सी"],
  ["अनुकूली: B कोशिकाएँ", "प्रतिरक्षी बनाती हैं", "विशिष्ट; याद रखी जाती हैं (स्मृति कोशिकाएँ)"], ["अनुकूली: T कोशिकाएँ", "सहायक T कोशिकाएँ समन्वय करती हैं; साइटोटॉक्सिक T कोशिकाएँ संक्रमित कोशिकाओं को मारती हैं", "विशिष्ट; याद रखी जाती हैं"],
];
