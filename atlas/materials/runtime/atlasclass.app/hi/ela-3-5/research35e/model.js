// Research and presenting model: the project the chapter follows, and the clock. Pure functions, no three.js.
// The project and every sentence are written for Atlas; its facts are checked (hummingbirds are the only birds that can
// fly backward; their wings beat in a figure-eight pattern; they feed on nectar and small insects).

// ---------- the clock ----------
export const RUN = 12;
export const STILL = 4.2;
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));

// ---------- 8.1 the research cycle ----------
export const QUESTION = "How can a hummingbird hover in one place?";
export const CYCLE = [
  ['ask', "वह प्रश्न लिखिए जिसका उत्तर आप ढूँढना चाहते हैं"],
  ['find', "स्रोत खोजिए: किताबें, वेबसाइटें, विशेषज्ञ"],
  ["नोट लीजिए", "वे तथ्य लिखिए जो प्रश्न का उत्तर देते हैं"],
  ['share', "प्रश्न का उत्तर किसी रिपोर्ट या भाषण में दीजिए"],
];
export const lap1 = c => U(c) * CYCLE.length;   // position around the ring, in stations

// ---------- 8.2 notes and sources ----------
export const SOURCES = [
  ["पुस्तकालय की एक किताब", "Hummingbirds (एक किताब)"],
  ["एक संग्रहालय की वेबसाइट", "किसी पक्षी संग्रहालय का वेब पृष्ठ"],
  ["एक विशेषज्ञ", "एक पार्क रेंजर के साथ साक्षात्कार"],
];
export const NOTES = [["wings move in a figure eight", "वे कैसे उड़ते हैं"], ["can fly backward", "वे कैसे उड़ते हैं"], ["drink nectar", "वे क्या खाते हैं"], ["eat small insects", "वे क्या खाते हैं"]];
export const CATS = ["वे कैसे उड़ते हैं", "वे क्या खाते हैं"];
export const note2 = (c, i) => smooth(0.06 + 0.2 * i, 0.22 + 0.2 * i, U(c)) * (1 - smooth(0.9, 0.98, U(c)));

// ---------- 8.3 paraphrase and quote ----------
export const SOURCE3 = ["Hummingbirds", 'are', 'the', 'only', 'birds', 'that', 'can', 'fly', 'backward.'];
export const PARA3 = ["नहीं", 'other', 'bird', 'can', 'fly', 'in', 'reverse.'];
export const KEPT = ['can', 'fly'];
export const QUOTE3 = "According to the museum website, “Hummingbirds are the only birds that can fly backward.”";
export const para3 = c => hold(U(c), 0.15, 0.45, 0.82, 0.95);

// ---------- 8.4 discussion ----------
export const RULES4 = ["तैयार होकर आइए, सामग्री पढ़कर", "बारी-बारी से बोलिए; एक समय में एक ही व्यक्ति बोले", "सुनिए, और बोलने वाले की ओर देखिए", "दूसरों के विचारों पर आगे बढ़िए: “I agree, and also…”", "प्रश्न पूछिए: “What did you mean by…?”"];
export const STEMS = ["I agree with ___ because…", "I see it differently because…", "Can you say more about…?", "Building on what ___ said…"];
export const N4 = 5;
export const talk4 = c => Math.min(N4 - 1, Math.floor(U(c) * N4));

// ---------- 8.5 presenting ----------
export const PANELS = ['question', "वे कैसे उड़ते हैं", "वे क्या खाते हैं", 'answer'];
export const TIPS = [["साफ़ बोलिए", "इतनी ऊँची आवाज़ में कि पीछे की पंक्ति तक सुनाई दे"], ["स्थिर गति से चलिए", "बहुत तेज़ नहीं"], ["अपने श्रोताओं की ओर देखिए", "सिर्फ़ अपने नोट्स की ओर नहीं"], ["दृश्य सामग्री इस्तेमाल कीजिए", "एक पोस्टर, एक आरेख, एक छोटा वीडियो"], ["क्रम में रहिए", "एक समय में एक विचार"]];
export const panel5 = c => Math.min(PANELS.length - 1, Math.floor(U(c) * PANELS.length));

// ---------- 8.6 listening for reasons and evidence ----------
// a talk by a student (written for Atlas): two reasons, each with its evidence
export const TALK = [['reason', "Hummingbirds need gardens"], ['evidence', "one bird drinks from hundreds of flowers a day"], ['reason', "Gardens help bees too"], ['evidence', "bees drink nectar from the same flowers"]];
export const fly6 = (c, i) => smooth(0.06 + 0.2 * i, 0.22 + 0.2 * i, U(c)) * (1 - smooth(0.9, 0.98, U(c)));
