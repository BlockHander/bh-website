// The Constitution and our government: every date, number and rule the pages, figure, readouts and plates use. Pure
// functions of the clock. C3 indicators taught (not shown to students): D2.Civ.1.3-5 (the roles of officials at each
// level), D2.Civ.3.3-5 (the origins of the Constitution), D2.Civ.4.3-5 (how the government is organized), D2.Civ.5.3-5
// (levels of government), D2.Civ.8–10.3-5 (rights and civic virtues). Sources: National Archives (the Constitution and
// the Bill of Rights, their text and dates; the Preamble quoted from its transcription; 39 signers, September 17,
// 1787; the ratification dates); Senate and House historians (100 senators, 435 representatives); the Supreme Court
// (9 justices); the 22nd Amendment (two terms) and the 26th (voting at 18, 1971).
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, u) => { const v = clamp01((u - a) / (b - a)); return v * v * (3 - 2 * v); };

export const RUN = 20;
export const STILL = 9;
export const U = c => frac(c / RUN);

// ---------- 6.1 from the Articles to the Constitution ----------
export const ARTICLES = { written: 1777, inForce: 1781 };
export const CONVENTION = { year: 1787, place: "फ़िलाडेल्फ़िया", delegates: 55, signed: "17 September 1787", signers: 39 };
export const PREAMBLE = "We the People of the United States, in Order to form a more perfect Union, establish Justice, insure domestic Tranquility, provide for the common defence, promote the general Welfare, and secure the Blessings of Liberty to ourselves and our Posterity, do ordain and establish this Constitution for the United States of America.";
export const NEEDED = 9;   // of 13 states, to put it in force
// the states in the order they ratified, with the date
export const RATIFY = [
  ['DE', "डेलावेयर", "7 दिसंबर, 1787"], ['PA', "पेंसिल्वेनिया", "12 दिसंबर, 1787"], ['NJ', "न्यू जर्सी", "18 दिसंबर, 1787"], ['GA', "जॉर्जिया", "2 जनवरी, 1788"],
  ['CT', "कनेक्टिकट", "9 जनवरी, 1788"], ['MA', "मैसाचुसेट्स", "6 फ़रवरी, 1788"], ['MD', "मैरीलैंड", "28 अप्रैल, 1788"], ['SC', "साउथ कैरोलाइना", "23 मई, 1788"],
  ['NH', "न्यू हैम्पशायर", "21 जून, 1788"], ['VA', "वर्जीनिया", "25 जून, 1788"], ['NY', "न्यूयॉर्क", "26 जुलाई, 1788"], ['NC', "नॉर्थ कैरोलाइना", "21 नवंबर, 1789"],
  ['RI', "रोड आइलैंड", "29 मई, 1790"],
];
// how many have ratified at time c (out, hold, back)
export const ratified = c => { const u = U(c), w = u < 0.5 ? smooth(0.04, 0.42, u) : 1 - smooth(0.62, 0.96, u); return Math.floor(w * RATIFY.length + 1e-6); };
export const orderOf = st => RATIFY.findIndex(r => r[0] === (st === 'ME' ? 'MA' : st === 'VT' ? '' : st));

// ---------- 6.2 the three branches ----------
export const BRANCHES = [
  { key: 'leg', name: "विधायी", who: "कांग्रेस", job: "कानून बनाती है", parts: "सीनेट (100: हर राज्य से 2) और प्रतिनिधि सभा (435, ज़्यादा आबादी वाले राज्यों के लिए ज़्यादा)" },
  { key: 'exe', name: "कार्यकारी", who: "राष्ट्रपति", job: "क़ानूनों को लागू करता है", parts: "राष्ट्रपति, उपराष्ट्रपति और विभाग; एक कार्यकाल 4 साल का, ज़्यादा से ज़्यादा दो कार्यकाल" },
  { key: 'jud', name: "न्यायिक", who: "सर्वोच्च न्यायालय और दूसरी संघीय अदालतें", job: "तय करती है कि क़ानूनों का क्या मतलब है", parts: "सर्वोच्च न्यायालय में 9 न्यायाधीश, जो जीवन भर सेवा करते हैं" },
];
export const SENATE = 100, HOUSE = 435, JUSTICES = 9, TERM = 4;
export const branchAt = c => Math.floor(U(c) * BRANCHES.length);

// ---------- 6.3 checks and balances: [from, to, the check] ----------
export const CHECKS = [
  ['exe', 'leg', "राष्ट्रपति कांग्रेस के पारित किए विधेयक को वीटो कर सकता है।", 'veto'],
  ['leg', 'exe', "कांग्रेस हर सदन के दो-तिहाई मत से वीटो को पलट सकती है।", 'override'],
  ['exe', 'jud', "राष्ट्रपति संघीय न्यायाधीशों को चुनता है।", "न्यायाधीश चुनना"],
  ['leg', 'jud', "सीनेट को न्यायाधीशों को मंज़ूरी देनी होती है।", "न्यायाधीशों को मंज़ूरी देना"],
  ['jud', 'leg', "अदालतें ऐसे क़ानून को रद्द कर सकती हैं जो संविधान को तोड़ता हो।", "क़ानून रद्द करना"],
];
export const checkAt = c => Math.floor(U(c) * CHECKS.length);
export const flight = c => { const p = U(c) * CHECKS.length; return smooth(0.1, 0.75, p - Math.floor(p)); };

// ---------- 6.4 three levels ----------
export const LEVELS = [
  { key: 'federal', name: "संघीय (राष्ट्रीय)", leader: "राष्ट्रपति", laws: "कांग्रेस", does: "पैसा छापती है, सेना और राष्ट्रीय उद्यान चलाती है, संधियाँ करती है" },
  { key: 'state', name: "राज्य", leader: "गवर्नर", laws: "राज्य की विधायिका", does: "ड्राइविंग लाइसेंस देती है, राज्य के राजमार्ग बनाती है, स्कूलों के नियम तय करती है" },
  { key: 'local', name: "स्थानीय (शहर, कस्बा या काउंटी)", leader: "एक मेयर या काउंटी का नेता", laws: "एक नगर परिषद या काउंटी बोर्ड", does: "पुलिस और दमकल विभाग, पुस्तकालय, उद्यान और कचरा उठाने का काम चलाती है" },
];
export const levelAt = c => Math.floor(U(c) * LEVELS.length);

// ---------- 6.5 the Bill of Rights, 1791 ----------
export const BILL = { ratified: 1791, amendments: 10, total: 27, votingAge: 18, votingYear: 1971 };
export const RIGHTS = [
  "धर्म, बोलने और प्रेस की आज़ादी, शांति से इकट्ठा होने की आज़ादी, और ग़लतियाँ सुधारने के लिए सरकार से माँग करने की आज़ादी",
  "हथियार रखने और उठाने का अधिकार",
  "शांति के समय लोगों की सहमति के बिना उनके घरों में सैनिक नहीं रखे जा सकते",
  "कोई अनुचित तलाशी या ज़ब्ती नहीं",
  "अपराध के आरोपी व्यक्ति के साथ निष्पक्ष व्यवहार; किसी को अपने ही ख़िलाफ़ बोलने की ज़रूरत नहीं",
  "जूरी और वकील के साथ तेज़, सार्वजनिक मुक़दमा",
  "कई दूसरे तरह के मामलों में जूरी द्वारा मुक़दमा",
  "कोई क्रूर और असामान्य सज़ा नहीं",
  "सूची में दिए गए अधिकारों के अलावा भी लोगों के दूसरे अधिकार हैं",
  "जो शक्तियाँ राष्ट्रीय सरकार को नहीं दी गईं, वे राज्यों या जनता की हैं",
];
export const FREEDOMS = ['religion', 'speech', 'press', 'assembly', 'petition'];
export const rightAt = c => Math.floor(U(c) * RIGHTS.length);
export const ord = n => n + (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th');
