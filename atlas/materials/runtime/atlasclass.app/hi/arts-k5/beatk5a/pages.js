// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every beat, value and tempo comes from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const beats = n => `${n} beat${n === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`;
const BUNS_SCORE = "E4q D4q C4h | E4q D4q C4h | C4e C4e C4e C4e D4e D4e D4e D4e | E4q D4q C4h";
const BUNS_WORDS = ["गर्म", 'cross', 'buns,', 'hot', 'cross', 'buns,', "एक", 'a', 'pen-', 'ny,', 'two', 'a', 'pen-', 'ny,', 'hot', 'cross', 'buns'];

export const PAGES = [
  {
    kicker: "अध्याय 5", title: "ताल और लय", sub: "स्थिर धड़कन, और उसके ऊपर लंबी और छोटी ध्वनियाँ",
    body: `
      <p class="lede">संगीत समय में चलता है। लगभग हर गीत के नीचे एक स्थिर <b>बीट</b> होती है।</p>
      <p>सुनिए। ड्रम हर बीट पर एक बार थाप देता है: एक मिनट में ${M.BPM} थाप। इसके साथ अपने घुटनों पर थपकी दीजिए।</p>
      ${listen(Array(8).fill('C5q').join(' '), { bpm: M.BPM, text: "बीट बजाइए" })}
      <p>इस अध्याय में: बीट, लय, नोट और रेस्ट पढ़ना, समूहों में बीटें, और तेज़ व धीमा।</p>`,
    cam: cam('open', 34, { dx: 0.6, dy: 0.2, el: 8 }), lit: 'beats', look: {}, scene: 'open',
    fig: "एक स्थिर बीट",
  },
  {
    kicker: "5.1 · कक्षा K–2", title: "ताल", sub: "स्थिर, दिल की धड़कन की तरह",
    body: `
      <p class="lede"><b>बीट</b> संगीत में महसूस होने वाली स्थिर धड़कन है।</p>
      <p>यह लगातार चलती रहती है, हर बार एक जैसी दूरी पर, जैसे आपके दिल की धड़कन या घड़ी की टिक-टिक। आप इसे ताली बजाकर, थपकी देकर या इसके साथ कदम मिलाकर चल सकते हैं।</p>
      <p><b>मेट्रोनोम</b> स्थिर बीट बनाए रखता है। वह हर बीट पर एक बार झूलता है। यहाँ उसे ${M.BPM} बीट प्रति मिनट पर रखा गया है।</p>
      <p>हम अकसर बीटों को चार-चार में गिनते हैं: 1, 2, 3, 4, 1, 2, 3, 4।</p>`,
    cam: cam('beat', 32, { dx: -0.4, dy: 0.2 }), lit: 'steady', look: {}, scene: 'beat',
    fig: "एक मेट्रोनोम और बीट",
  },
  {
    kicker: "5.2 · कक्षा K–2", title: "लय", sub: "बीट के ऊपर लंबी और छोटी ध्वनियाँ",
    body: `
      <p class="lede"><b>लय</b> संगीत में लंबी और छोटी ध्वनियों का पैटर्न है।</p>
      <p>बीट के साथ “Hot cross buns” बोलिए। “Hot” और “cross” में एक-एक बीट लगती है। “Buns” लंबा है: वह ${beats(M.VAL.h)} तक चलता है।</p>
      <p>बीट स्थिर रहती है (नीली)। लय बदलती है (लाल)। मिलाकर शब्दों में ${M.total(M.BUNS)} बीटें लगती हैं।</p>
      ${score({ clef: 'treble', time: '4/4', notes: BUNS_SCORE, under: BUNS_WORDS, play: true, bpm: 100, label: "Hot Cross Buns: E D C, E D C, फिर आठ तेज़ नोट, फिर E D C" })}
      <p>गीत के शब्द अकसर उसकी लय के साथ चलते हैं। शब्दों पर ताली बजाइए, तो आप लय पर ताली बजा रहे हैं।</p>`,
    cam: cam('rhythm', 30, { dy: 0.2 }), lit: 'words', look: {}, scene: 'rhythm',
    fig: "Hot cross buns, बीट के ऊपर",
  },
  {
    kicker: "5.3 · कक्षा 1–3", title: "नोट और रेस्ट", sub: "हर ध्वनि कितनी देर चलती है",
    body: `
      <p class="lede">नोट का आकार बताता है कि वह कितनी देर चलता है।</p>
      <ul class="rules">
        <li><b>क्वार्टर नोट</b> ${beats(M.VAL.q)} चलता है। बोलिए “ta.”</li>
        <li>दो <b>आठवें नोट</b> एक बीट बाँटते हैं: हर एक आधी बीट चलता है। बोलिए “ti-ti.”</li>
        <li><b>हाफ नोट</b> ${beats(M.VAL.h)} चलता है।</li>
        <li><b>होल नोट</b> ${beats(M.VAL.w)} चलता है।</li>
        <li><b>क्वार्टर रेस्ट</b> ${beats(1)} की चुप्पी है।</li>
      </ul>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q C5e C5e C5h | C5q rq C5h | C5w", play: true, bpm: M.BPM, label: "क्वार्टर, दो आठवें, हाफ; क्वार्टर, क्वार्टर रेस्ट, हाफ; होल" })}
      <p>रेस्ट भी लय का हिस्सा है: कोई न बजाए, तब भी बीट चलती रहती है।</p>`,
    cam: cam('notes', 30, { dy: 0.4 }), lit: 'eighths', look: {}, scene: 'notes',
    fig: "पाँच मान, हर एक अपनी बीटों पर",
  },
  {
    kicker: "5.4 · कक्षा 2–4", title: "समूहों में बीटें", sub: "माप, बार लाइन और मीटर",
    body: `
      <p class="lede">बीटें समूहों में आती हैं। हर समूह की पहली बीट <b>ज़ोरदार</b> होती है।</p>
      <p>कागज़ पर <b>बार लाइनें</b> संगीत को <b>मापों</b> में बाँटती हैं। हर माप में एक समूह होता है।</p>
      <p><b>4/4</b> ताल में एक माप में ${M.METERS[0][0]} बीटें होती हैं: ज़ोरदार, हल्की, हल्की, हल्की। मार्च अकसर 4 में चलते हैं।</p>
      <p><b>3/4</b> ताल में ${M.METERS[1][0]} होती हैं: ज़ोरदार, हल्की, हल्की। वाल्ट्ज़ 3 में होता है।</p>
      ${listen(Array.from({ length: 8 }, (_, i) => i % 4 ? 'C5q' : "C5q>").join(' '), { bpm: 120, text: "4/4 बजाइए" })}
      ${listen(Array.from({ length: 9 }, (_, i) => i % 3 ? 'C5q' : "C5q>").join(' '), { bpm: 120, text: "3/4 बजाइए" })}
      <p>टाइम सिग्नेचर की ऊपर की संख्या बताती है कि हर माप में कितनी बीटें हैं।</p>`,
    cam: cam('meter', 32, { dy: -0.4 }), lit: 'three', look: {}, scene: 'meter',
    fig: "4 के समूह और 3 के समूह",
  },
  {
    kicker: "5.5 · कक्षा K–3", title: "तेज़ और धीमा", sub: 'tempo',
    body: `
      <p class="lede"><b>टेम्पो</b> बताता है कि बीट कितनी तेज़ या धीमी चलती है।</p>
      <p>संगीतकार टेम्पो को बीट प्रति मिनट में गिनते हैं। संख्या जितनी बड़ी, बीट उतनी तेज़।</p>
      <ul class="rules">${M.TEMPI.map(([t, m, b]) => `<li><b><i>${t[0].toUpperCase() + t.slice(1)}</i></b>: ${m}, लगभग ${b} बीट प्रति मिनट</li>`).join('')}</ul>
      <p>${M.RUN} सेकंड में धीमा मेट्रोनोम ${M.beatsIn(M.TEMPI[0][2], M.RUN)} बार झूलता है और तेज़ वाला ${M.beatsIn(M.TEMPI[2][2], M.RUN)} बार।</p>
      ${listen(BUNS_SCORE.replace(/\|/g, ''), { bpm: 60, text: "Hot cross buns, धीमा" })}
      ${listen(BUNS_SCORE.replace(/\|/g, ''), { bpm: 160, text: "Hot cross buns, तेज़" })}
      <p>एक ही गीत तेज़ या धीमा हो सकता है। तेज़ टेम्पो खुशनुमा या व्यस्त लग सकता है; धीमा, शांत या उदास।</p>`,
    cam: cam('tempo', 30, { dy: -0.6 }), lit: 'allegro', look: {}, scene: 'tempo',
    fig: "Largo, andante, allegro",
  },
];

// breakdowns, one per assembly in world.js
const val = (v, more) => ({ text: more, facts: () => [['lasts', v === 'e' ? "हर एक आधी बीट" : v === 'r' ? "1 बीट की चुप्पी" : beats(M.VAL[v])]] });
export const PLATES = {
  drum: { text: "हर बीट पर एक थाप।", facts: () => [["बीट प्रति मिनट", `${M.BPM}`]] },
  beats: { text: "हर ब्लॉक एक बीट है। लाल वाला अभी का है।", facts: s => [['beat', `8 में से ${M.beatAt(s.c).b % 8 + 1}`]] },
  metronome: { text: "वह हर बीट पर एक बार झूलता है।", facts: () => [["बीट प्रति मिनट", `${M.BPM}`], ["एक बीट", `${M.BEAT} s`]] },
  steady: { text: "स्थिर: हर बीट एक जैसी दूरी पर।", facts: s => [['count', `${M.beatAt(s.c).b % 4 + 1}`]] },
  beatRow: { text: "बीट शब्दों के नीचे स्थिर चलती रहती है।", facts: () => [['beats', `${M.total(M.BUNS)}`]] },
  words: { text: "लंबी और छोटी ध्वनियाँ: शब्दों की लय।", facts: () => [["छोटा (1 बीट)", `${M.BUNS.filter(b => b[1] === 'q').length}`], ["लंबा (2 बीट)", `${M.BUNS.filter(b => b[1] === 'h').length}`]] },
  playhead: { text: "गीत अभी यहाँ है।", facts: s => [['beat', `${M.beatAt(s.c).b % M.total(M.BUNS) + 1}`]] },
  quarter: val('q', "एक क्वार्टर नोट: “ta.”"),
  eighths: val('e', "एक बीट में दो आठवें नोट: “ti-ti.”"),
  half: val('h', "एक हाफ नोट: दो बीट तक थामा हुआ।"),
  rest: val('r', "एक क्वार्टर रेस्ट: एक बीट की ख़ामोशी।"),
  whole: val('w', "एक होल नोट: चार बीट तक थामा हुआ।"),
  playhead2: { text: "साथ-साथ गिनते हुए, एक बार में एक बीट।", facts: () => [["कुल बीटें", `${M.READ_BEATS}`]] },
  four: { text: "4/4: एक माप में चार बीटें।", facts: () => [['strong', "बीट 1"], ['weak', "बीट 2, 3, 4"]] },
  three: { text: "3/4: एक माप में तीन बीटें।", facts: () => [['strong', "बीट 1"], ['weak', "बीट 2, 3"]] },
  ...Object.fromEntries(M.TEMPI.map(([t, m, b]) => [t, { text: `${t[0].toUpperCase() + t.slice(1)}: ${m}.`, facts: () => [["बीट प्रति मिनट", `${b}`], [`${M.RUN} सेकंड में बीट`, `${M.beatsIn(b, M.RUN)}`]] }])),
};
