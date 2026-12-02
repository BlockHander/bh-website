// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every tune and note comes from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const sh = n => T.show(n, false);
// a tune as score tokens, with a bar line every 4 beats
const bars = tn => tn.map(o => o.n + o.d + ((o.t + o.len) % 4 === 0 && o.t + o.len < 16 ? ' |' : '')).join(' ');
const q = ns => ns.map(n => n + 'q').join(' ');

export const PAGES = [
  {
    kicker: "अध्याय 6", title: "सुर और राग", sub: "ऊँचा और नीचा, ऊपर और नीचे, कदम और छलाँग",
    body: `
      <p class="lede">हर संगीत-ध्वनि की एक <b>स्वर-ऊँचाई (पिच)</b> होती है: वह कितनी ऊँची या नीची है।</p>
      <p><b>धुन</b> स्वर-ऊँचाइयों की एक रेखा है, एक के बाद एक: गीत का वह हिस्सा जिसे आप गाते या गुनगुनाते हैं।</p>
      <p>आकृति “Twinkle, Twinkle, Little Star” को बिंदुओं के रूप में बनाती है। ऊँचे बिंदु ऊँचे नोट हैं। लाल रेखा उन्हें जोड़ती है।</p>
      ${score({ clef: 'treble', time: '4/4', notes: bars(M.TWINKLE), under: M.TWINKLE_WORDS, play: true, bpm: 100, label: "Twinkle, Twinkle, Little Star: C C G G A A G, F F E E D D C" })}`,
    cam: cam('open', 32, { dy: -0.2, el: 8 }), lit: 'tuneLine', look: {}, scene: 'open',
    fig: "बिंदुओं के रूप में एक धुन",
  },
  {
    kicker: "6.1 · कक्षा K–1", title: "ऊँचा और नीचा", sub: 'pitch',
    body: `
      <p class="lede"><b>स्वर-ऊँचाई</b> बताती है कि ध्वनि कितनी ऊँची या नीची है।</p>
      <p>चिड़िया की चहचहाहट ऊँची होती है। बड़े ढोल की गूँज नीची होती है।</p>
      <p>ज़ाइलोफ़ोन पर <b>छोटी</b> पट्टियाँ <b>ऊँची</b> आवाज़ देती हैं और <b>लंबी</b> पट्टियाँ <b>नीची</b>। यहाँ ${M.BARS.length} पट्टियाँ हैं, ${sh(M.BARS[0])} से ऊपर अगले ${sh(M.BARS.at(-1))} तक।</p>
      ${listen(q(M.STRIKES), { bpm: 120, text: "पट्टियों पर ऊपर और फिर नीचे" })}
      <p>बड़े वाद्य आमतौर पर छोटे वाद्यों से नीचे सुर में बजते हैं: ट्यूबा ट्रम्पेट से नीचा, चेलो वायलिन से नीचा।</p>`,
    cam: cam('high', 30, { dy: 0.2, el: 10 }), lit: 'xylo', look: {}, scene: 'high',
    fig: "छोटी पट्टियाँ, ऊँची आवाज़ें",
  },
  {
    kicker: "6.2 · कक्षा 1–2", title: "धुन चलती है", sub: "ऊपर, नीचे, या वही",
    body: `
      <p class="lede">एक नोट से अगले नोट तक, धुन <b>ऊपर</b> जाती है, <b>नीचे</b> जाती है, या <b>वही</b> रहती है।</p>
      <p>“Mary Had a Little Lamb” गाइए। यह नीचे जाने से शुरू होती है: ${M.MARY.slice(0, 3).map(o => sh(o.n)).join(', ')}। फिर यह वापस ऊपर जाती है। फिर यह एक नोट दोहराती है: ${M.MARY.slice(4, 7).map(o => sh(o.n)).join(', ')}।</p>
      ${score({ clef: 'treble', time: '4/4', notes: bars(M.MARY), under: M.MARY_WORDS, play: true, bpm: 100, label: "Mary Had a Little Lamb: E D C D E E E, D D D, E G G" })}
      <p>नोट ऊपर-नीचे जो आकार बनाते हैं, वह धुन की <b>रूपरेखा</b> है। लाल रेखा उसे बनाती है।</p>
      <p>आप रूपरेखा हाथ से भी दिखा सकते हैं: ऊँचे नोट के लिए ऊपर, नीचे नोट के लिए नीचे।</p>`,
    cam: cam('contour', 34, { dy: 0.2 }), lit: 'contour', look: {}, scene: 'contour',
    fig: "एक धुन की रूपरेखा",
  },
  {
    kicker: "6.3 · कक्षा 2–3", title: "स्टाफ़", sub: "पाँच रेखाएँ, चार स्पेस",
    body: `
      <p class="lede">संगीत <b>स्टाफ</b> पर लिखा जाता है: ${M.LINES.length} रेखाएँ और ${M.SPACES.length} स्पेस।</p>
      <p>नोट <b>रेखा पर</b> बैठ सकता है (रेखा उसके बीच से गुज़रती है) या <b>स्पेस में</b> (दो रेखाओं के बीच)। स्टाफ पर जितना ऊपर, स्वर-ऊँचाई उतनी ऊँची।</p>
      <p>शुरू में बना <b>ट्रेबल क्लेफ़</b> हमें नाम बताता है। नीचे से:</p>
      <ul class="rules">
        <li>रेखाएँ: <b>${M.LINES.map(sh).join(' ')}</b>, “Every Good Boy Does Fine.”</li>
        <li>स्पेस: <b>${M.SPACES.map(sh).join(' ')}</b>, जिनसे FACE बनता है।</li>
      </ul>
      ${score({ clef: 'treble', notes: q(M.LINES) + ' | ' + q(M.SPACES), under: M.WALK.map(sh), play: true, bpm: 90, label: "रेखा के नोट E G B D F, फिर स्पेस के नोट F A C E" })}
      <p>संगीत में सात अक्षर होते हैं, A से G, और फिर वे दोबारा शुरू होते हैं।</p>`,
    cam: cam('staff', 30, { dy: 0.2 }), lit: 'walker', look: {}, scene: 'staff',
    fig: "रेखाएँ और स्पेस",
  },
  {
    kicker: "6.4 · कक्षा 2–4", title: "कदम, स्किप और छलाँग", sub: "धुन कितनी दूर चलती है",
    body: `
      <p class="lede">धुन थोड़ा या बहुत चल सकती है।</p>
      <ul class="rules">
        <li><b>कदम</b> ठीक अगले नोट पर जाता है: रेखा से स्पेस, या स्पेस से रेखा। ${sh(M.MOVES[0][1])} से ${sh(M.MOVES[0][2])} एक कदम है।</li>
        <li><b>स्किप</b> एक नोट को लाँघ जाती है: रेखा से रेखा, या स्पेस से स्पेस। ${sh(M.MOVES[1][1])} से ${sh(M.MOVES[1][2])} एक स्किप है।</li>
        <li><b>छलाँग</b> और दूर तक कूदती है। ${sh(M.MOVES[2][1])} से ${sh(M.MOVES[2][2])} तक ऊपर एक छलाँग है।</li>
      </ul>
      ${score({ clef: 'treble', notes: M.MOVES.map(([, a, b]) => `${a}h ${b}h`).join(' | '), under: M.MOVES.flatMap(([k]) => [k, '']), play: true, bpm: 90, label: "एक कदम E से F, एक स्किप E से G, एक छलाँग E से C" })}
      <p>बहुत-सी धुनें ज़्यादातर कदमों में चलती हैं, और हैरानी के लिए कुछ स्किप और छलाँगें होती हैं।</p>`,
    cam: cam('steps', 32, { dy: 0.2 }), lit: 'skip', look: {}, scene: 'steps',
    fig: "एक कदम, एक स्किप, एक छलाँग",
  },
  {
    kicker: "6.5 · कक्षा 3–5", title: "पैमाना", sub: "do, re, mi",
    body: `
      <p class="lede"><b>स्केल</b> क्रम से रखे नोटों का एक समूह है, सीढ़ी की तरह।</p>
      <p>यह C मेजर स्केल है: ${M.SCALE.map(sh).join(' ')}। गायक इसके कदमों को <b>${M.SOLFA.join(' ')}</b> कहते हैं।</p>
      ${score({ clef: 'treble', notes: q(M.SCALE), under: M.SOLFA, play: true, bpm: 100, label: "do re mi fa sol la ti do के साथ C मेजर स्केल" })}
      <p>पहला नोट, <b>do</b>, घर जैसा लगता है। बहुत-सी धुनें वहीं खत्म होती हैं। पूरा गाने पर “Twinkle” और “Mary Had a Little Lamb” दोनों ${sh(M.SCALE[0])} पर खत्म होते हैं, जो do है।</p>
      <p>स्केल का आख़िरी नोट फिर do है, ${M.SOLFA.length - 1} कदम ऊपर: वही अक्षर, एक <b>सप्तक (ऑक्टेव)</b> ऊपर।</p>`,
    cam: cam('scale', 26, { dy: -0.4, el: 14 }), lit: 'climber', look: {}, scene: 'scale',
    fig: "Do से do तक",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  melody: { text: "एक धुन: एक के बाद एक नोट।", facts: () => [['notes', `${M.TWINKLE.length}`], ['lowest', sh('C4')], ['highest', sh('A4')]] },
  tuneLine: { text: "रेखा नोटों को जोड़ती है: ऊपर, नीचे, ऊपर।", facts: s => { const k = M.at(M.TWINKLE, s.c); return [['now', sh(M.TWINKLE[Math.max(k, 0)].n)]]; } },
  xylo: { text: "छोटी पट्टियाँ ऊँची आवाज़ देती हैं; लंबी पट्टियाँ नीची।", facts: () => [['bars', `${M.BARS.length}`], ['from', sh(M.BARS[0])], ['to', sh(M.BARS.at(-1))]] },
  mallet: { text: "हर बीट पर एक चोट।", facts: s => [['struck', sh(M.STRIKES[M.strikeAt(s.c)])]] },
  staff62: { text: "स्टाफ पर जितना ऊपर, स्वर-ऊँचाई उतनी ऊँची।", facts: () => [['lines', '5'], ['spaces', '4']] },
  mary: { text: "“Mary Had a Little Lamb”: नीचे, ऊपर, फिर वही।", facts: () => [['notes', `${M.MARY.length}`], ['beats', '16']] },
  contour: { text: "रूपरेखा: वह आकार जो धुन बनाती है।", facts: s => { const k = M.at(M.MARY, s.c); return [['now', sh(M.MARY[Math.max(k, 0)].n)], ['move', k > 0 ? M.way(M.move(M.MARY[k - 1].n, M.MARY[k].n)) : 'start']]; } },
  staff63: { text: "पाँच रेखाएँ और चार स्पेस।", facts: () => [['lines', M.LINES.map(sh).join(' ')], ['spaces', M.SPACES.map(sh).join(' ')]] },
  walker: { text: "एक नोट, जो रेखाओं पर चढ़ता है, फिर स्पेस पर।", facts: s => { const n = M.WALK[M.walkAt(s.c)]; return [['note', sh(n)], ['on', M.LINES.includes(n) ? "एक रेखा" : "एक स्पेस"]]; } },
  staff64: { text: "हर चाल E से शुरू होती है, सबसे नीचे की रेखा।", facts: () => [['start', sh('E4')]] },
  ...Object.fromEntries(M.MOVES.map(([k, a, b]) => [k, { text: `एक ${k}: ${sh(a)} से ${sh(b)}।`, facts: () => [["चले गए अक्षर", `${M.move(a, b)}`]] }])),
  keys: { text: "C से C तक सफ़ेद कुंजियाँ।", facts: () => [['keys', `${M.SCALE.length}`]] },
  stairs: { text: "स्केल: नोटों की एक सीढ़ी।", facts: () => [["ऊपर के कदम", `${M.SCALE.length - 1}`]] },
  climber: { text: "do से do तक ऊपर, और वापस घर।", facts: s => { const k = M.climbAt(s.c); return [['now', `${M.SOLFA[k]} (${sh(M.SCALE[k])})`]]; } },
};
