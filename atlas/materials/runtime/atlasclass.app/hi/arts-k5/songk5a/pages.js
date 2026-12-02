// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every song and section comes from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
// a melody written as measures of four beats: barlines put back between the model's notes
const bars = src => { const out = []; let t = 0; for (const tok of src.split(' ')) { if (t && t % 4 === 0) out.push('|'); out.push(tok); t += { w: 4, h: 2, q: 1, e: 0.5 }[tok.at(-1)]; } return out.join(' '); };
const TW = M.PHRASES.map(p => p.play).join(' ');

export const PAGES = [
  {
    kicker: "अध्याय 8", title: "संगीत का रूप", sub: "समान और अलग: दोहराव, AB, ABA, राउंड",
    body: `
      <p class="lede"><b>रूप</b> संगीत के किसी टुकड़े की योजना है: कौन-से हिस्से एक जैसे हैं, और कौन-से अलग।</p>
      <p>हम हिस्सों को अक्षरों से नाम देते हैं। पहला हिस्सा <b>A</b> है। कुछ नया <b>B</b> है। जब पहला हिस्सा लौटता है, तो वह फिर <b>A</b> है।</p>
      <p>सुनिए कि क्या लौटकर आता है। किसी जाने-पहचाने हिस्से को सुनना किसी दोस्त से फिर मिलने जैसा है।</p>
      <p>${listen(TW, { bpm: 140, text: "“Twinkle, Twinkle, Little Star”: A, B, A" })}</p>`,
    cam: cam('open', 32, { dy: 0.2, el: 8 }), lit: 'openA2', look: {}, scene: 'open',
    fig: "A, B, A",
  },
  {
    kicker: "8.1 · कक्षा K–2", title: "समान और अलग", sub: "वाक्यांश: संगीत के वाक्य",
    body: `
      <p class="lede"><b>वाक्यांश</b> संगीत का एक वाक्य है। वह वहाँ खत्म होता है जहाँ आप साँस लेते।</p>
      <p>“Twinkle, Twinkle, Little Star” में ${M.PHRASES.length} वाक्यांश हैं। कुछ <b>समान</b> हैं। कुछ <b>अलग</b> हैं।</p>
      ${[0, 2, 4].map(i => score({ clef: 'treble', time: i ? null : '4/4', notes: bars(M.PHRASES[i].play + ' ' + M.PHRASES[i + 1].play), under: [M.PHRASES[i].kind, ...Array(6).fill(null), M.PHRASES[i + 1].kind, ...Array(6).fill(null)], play: true, bpm: 140, label: `वाक्यांश ${i + 1} और ${i + 2}, जिन्हें ${M.PHRASES[i].kind} और ${M.PHRASES[i + 1].kind} नाम दिया गया` })).join('')}
      <p>वाक्यांश ${M.PHRASES.findIndex(p => p.kind === 'c') + 1} और ${M.PHRASES.findLastIndex(p => p.kind === 'c') + 1} एक-दूसरे के समान हैं। आख़िरी दो वाक्यांश पहले दो के समान हैं।</p>
      <p>आकृति में, मेल खाते वाक्यांशों के मनके एक ही रंग के हैं। ऊँचे मनके ऊँचे नोट हैं।</p>`,
    cam: cam('same', 36, { dy: -0.3 }), lit: 'phrase4', look: {}, scene: 'same',
    fig: "“Twinkle, Twinkle” के छह वाक्यांश",
  },
  {
    kicker: "8.2 · कक्षा 2–3", title: "दोहराव चिह्न", sub: "इसे फिर बजाइए",
    body: `
      <p class="lede"><b>दोहराव चिह्न</b> बताता है कि किसी हिस्से को फिर बजाना है।</p>
      <p>यह एक मोटी और एक पतली बारलाइन है, जिनके साथ दो बिंदु होते हैं। बिंदु उस संगीत की ओर होते हैं जिसे दोहराना है। अंतिम दोहराव चिह्न तक बजाइए, शुरुआती दोहराव चिह्न पर लौटिए, और उस हिस्से को एक बार और बजाइए।</p>
      <p>आकृति में, “Hot Cross Buns” का पहला माप दोहराव चिह्नों के बीच है। तीन माप लिखे हैं, पर चार बजाए जाते हैं।</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${M.HOT.m1} | ${M.HOT.m1} | ${M.HOT.m2} | ${M.HOT.m3}`, play: true, bpm: 110, label: "Hot Cross Buns पूरा लिखा हुआ: पहला माप दो बार, फिर दो और" })}
      <p>दोहराव चिह्न एक ही संगीत को दो बार लिखने से बचाता है।</p>`,
    cam: cam('repeat', 44, { dy: 0.4 }), lit: 'repeats', look: {}, scene: 'repeat',
    fig: "माप 1, दो बार",
  },
  {
    kicker: "8.3 · कक्षा 2–4", title: "AB रूप", sub: "दो अलग हिस्से",
    body: `
      <p class="lede"><b>AB रूप</b> वाले टुकड़े में दो हिस्से होते हैं, और वे अलग होते हैं। इसे <b>द्विखंडीय (बाइनरी)</b> रूप भी कहते हैं, क्योंकि इसमें दो हिस्से हैं।</p>
      <p>यहाँ इस पृष्ठ के लिए बनी एक छोटी धुन है।</p>
      <p>${listen(M.AB.A, { bpm: 110, text: 'A' })} ${listen(M.AB.B, { bpm: 110, text: 'B' })} ${listen(`${M.AB.A} ${M.AB.B}`, { bpm: 110, text: "A फिर B" })}</p>
      <p>हिस्सा A बराबर बीटों में सहजता से चलता है, उन्हीं तीन नोटों पर ऊपर-नीचे। हिस्सा B अलग है: तेज़ नोट जो और ऊँचे चढ़ते हैं।</p>
      <p>बदलाव को सुनिए। नए हिस्से में नए नोट, नई लय, या नया भाव हो सकता है।</p>`,
    cam: cam('ab', 30), lit: 'sectionB', look: {}, scene: 'ab',
    fig: "A, फिर B",
  },
  {
    kicker: "8.4 · कक्षा 2–4", title: "ABA रूप", sub: "दूर जाना, और वापस घर",
    body: `
      <p class="lede"><b>ABA रूप</b> में पहला हिस्सा अंत में लौट आता है। इसे <b>त्रिखंडीय (टर्नरी)</b> रूप भी कहते हैं, क्योंकि इसमें तीन हिस्से हैं।</p>
      <p>“Twinkle, Twinkle, Little Star” ABA रूप में है।</p>
      <ul class="rules">
        <li><b>A</b>: “Twinkle, twinkle, little star, how I wonder what you are!”</li>
        <li><b>B</b>: “Up above the world so high, like a diamond in the sky.”</li>
        <li><b>A</b>: “Twinkle, twinkle, little star, how I wonder what you are!”</li>
      </ul>
      <p>${M.SECTIONS.map(([L, s], i) => listen(s, { bpm: 140, text: `${i + 1}: ${L}` })).join(' ')}</p>
      <p>ABA एक यात्रा की तरह है: घर से निकलिए, कहीं नई जगह जाइए, और वापस घर आइए।</p>`,
    cam: cam('aba', 32, { dy: -0.5 }), lit: 'home', look: {}, scene: 'aba',
    fig: "Twinkle, Twinkle: A, B, A",
  },
  {
    kicker: "8.5 · कक्षा 3–5", title: "राउंड", sub: "एक धुन, अलग-अलग समय पर शुरू होती हुई",
    body: `
      <p class="lede"><b>राउंड</b> में सब लोग एक ही धुन गाते हैं, पर अलग-अलग समय पर शुरू करते हैं।</p>
      <p>“Frère Jacques” (“Are You Sleeping?”) में हर ${M.ENTRY} माप पर एक नया स्वर शुरू होता है। जब एक समूह “Brother John,” गा रहा होता है, अगला “Are you sleeping?” शुरू कर रहा होता है।</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.FRERE.slice(0, 4).join(' | ') }] }, { clef: 'treble', voices: [{ notes: `rw | rw | ${M.FRERE.slice(0, 2).join(' | ')}` }] }], time: '4/4', label: "Frère Jacques के पहले चार माप राउंड के रूप में: दूसरा स्वर दो माप आराम करता है, फिर शुरू होता है" })}
      <p>${listen(M.FRERE.join(' '), { bpm: 120, text: "एक आवाज़" })} ${listen([`${M.FRERE.join(' ')} rw rw`, `rw rw ${M.FRERE.join(' ')}`], { bpm: 120, text: "दो स्वर, राउंड के रूप में" })}</p>
      <p>धुन इस तरह लिखी गई है कि उसके हिस्से एक-दूसरे पर चढ़ने पर भी आपस में फिट होते हैं। ${M.VOICES} स्वरों के साथ गीत ${M.FRERE.length} माप की जगह ${M.MEASURES} माप चलता है।</p>
      <p>“Row, Row, Row Your Boat” भी एक राउंड है।</p>`,
    cam: cam('round', 38, { dx: -0.6, dy: 0.3 }), lit: 'roundhead', look: {}, scene: 'round',
    fig: "तीन स्वरों में “Frère Jacques”",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  openA: { text: "पहला हिस्सा।", facts: () => [['letter', 'A']] },
  openB: { text: "कुछ नया।", facts: () => [['letter', 'B']] },
  openA2: { text: "पहला हिस्सा लौट आता है।", facts: () => [['letter', 'A'], ['form', 'ABA']] },
  ...Object.fromEntries(M.PHRASES.map((p, i) => [`phrase${i + 1}`, { text: `“${p.words}”`, facts: () => [['phrase', `${i + 1} of ${M.PHRASES.length}`], ["के समान", M.PHRASES.map((q, j) => j !== i && q.kind === p.kind ? `${j + 1}` : null).filter(Boolean).join(', ') || 'none']] }])),
  staff: { text: "“Hot Cross Buns”, जिसका पहला माप दोहराव चिह्नों के भीतर है।", facts: () => [['written', "3 माप"], ['played', "4 माप"]] },
  notes: { text: "हर नोट बजते समय लाल हो जाता है।", facts: s => [['beat', `${Math.min(Math.floor(M.beatNow(s.c)) + 1, M.PLAYED_BEATS)} of ${M.PLAYED_BEATS}`]] },
  repeats: { text: "शुरुआती और अंतिम दोहराव चिह्न: बिंदु उस संगीत की ओर हैं जिसे दोहराना है।", facts: () => [['repeat', "माप 1"]] },
  playhead: { text: "वादक अभी कहाँ है।", facts: s => { const w = M.whereHot(M.beatNow(s.c)); return [['measure', `${w.m}`], ["बार", `${w.pass}`]]; } },
  sectionA: { text: "पहला विचार।", facts: () => [['beats', `${M.beats(M.AB.A)}`]] },
  sectionB: { text: "एक अलग विचार।", facts: () => [['beats', `${M.beats(M.AB.B)}`]] },
  playhead3: { text: "संगीत अभी कहाँ है।", facts: s => [['in', M.abAt(s.c) * (M.beats(M.AB.A) + M.beats(M.AB.B)) < M.beats(M.AB.A) ? 'A' : 'B']] },
  abaA: { text: "A: पहला हिस्सा।", facts: () => [['phrases', "1 और 2"]] },
  abaB: { text: "B: बीच का हिस्सा, अलग।", facts: () => [['phrases', "3 और 4"]] },
  abaA2: { text: "फिर A: पहले हिस्से जैसा ही।", facts: () => [['phrases', "5 और 6"]] },
  home: { text: "पहला हिस्सा अंत में लौट आता है।", facts: () => [['form', 'ABA'], ["इसे भी कहते हैं", 'ternary']] },
  ...Object.fromEntries(Array.from({ length: M.VOICES }, (_, v) => [`voice${v + 1}`, { text: `स्वर ${v + 1}।`, facts: s => { const m = M.voiceMeasure(v, M.roundAt(s.c)); return [["माप से शुरू होता है", `${M.ENTRY * v + 1}`], ['singing', m < 0 ? "अभी नहीं" : m >= M.FRERE.length ? 'done' : `measure ${m + 1}`]]; } }])),
  roundhead: { text: "अलग-अलग शब्द एक ही समय पर, और वे फिट होते हैं।", facts: s => [['measure', `${Math.min(Math.floor(M.roundAt(s.c)) + 1, M.MEASURES)} of ${M.MEASURES}`]] },
};
