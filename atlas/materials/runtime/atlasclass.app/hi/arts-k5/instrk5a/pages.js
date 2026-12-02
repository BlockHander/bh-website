// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Families, sizes, notes and dynamics come from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const TUNE = "C4q C4q G4q G4q A4q A4q G4h";            // the opening of “Twinkle, Twinkle, Little Star” (traditional)
const up = (s, n) => s.replace(/([A-G])(\d)/g, (_, l, o) => l + (+o + n));   // the same tune n octaves higher or lower
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "अध्याय 7", title: "वाद्य और उनकी ध्वनियाँ", sub: "परिवार, स्वर-गुण (टिम्बर) और ध्वनि की तीव्रता",
    body: `
      <p class="lede">एक ऑर्केस्ट्रा में वाद्ययंत्रों के ${M.FAMILIES.length} <b>परिवार</b> होते हैं।</p>
      <ul class="rules">${M.FAMILIES.map(f => `<li><b>${f.name[0].toUpperCase() + f.name.slice(1)}</b>: ${f.how}</li>`).join('')}</ul>
      <p>एक परिवार के वाद्य एक ही तरह से ध्वनि बनाते हैं। उनमें से तीन को एक ही धुन बजाते सुनिए।</p>
      <p>${listen(TUNE, { bpm: 100, timbre: 'strings', text: "डोरियाँ" })} ${listen(up(TUNE, 1), { bpm: 100, timbre: 'flute', text: "बाँसुरी" })} ${listen(TUNE, { bpm: 100, timbre: 'trumpet', text: "ट्रम्पेट" })}</p>`,
    cam: cam('open', 40, { dy: -0.6, el: 8 }), lit: 'brass', look: {}, scene: 'open',
    fig: "चार परिवार बारी-बारी से",
  },
  {
    kicker: "7.1 · कक्षा K–2", title: "ध्वनि एक कंपन है", sub: "हर ध्वनि किसी चीज़ के काँपने से शुरू होती है",
    body: `
      <p class="lede">हर ध्वनि किसी ऐसी चीज़ से शुरू होती है जो बहुत तेज़ी से आगे-पीछे काँपती है। इसे <b>कंपन</b> कहते हैं।</p>
      <p>तार को छेड़िए तो वह काँपता है। ड्रम पर मारिए तो उसकी झिल्ली काँपती है।</p>
      <p>काँपने से हवा धकेली जाती है। ये धक्के तालाब की लहरों की तरह फैलते हैं, जब तक आपके कानों तक न पहुँच जाएँ। तब आप ध्वनि सुनते हैं।</p>
      <p>जब काँपना रुकता है, ध्वनि भी रुक जाती है। ड्रम की गूँज रोकने के लिए उस पर हाथ सपाट रख दीजिए।</p>`,
    cam: cam('vibrate', 40, { dx: -0.2, dy: -0.4 }), lit: 'string', look: {}, scene: 'vibrate',
    fig: "एक तार और एक ड्रम, काँपते हुए",
  },
  {
    kicker: "7.2 · कक्षा 2–4", title: "तार वाद्य और काष्ठ-वायु वाद्य", sub: "बड़े वाद्य नीचे के स्वर बजाते हैं",
    body: `
      <p class="lede"><b>तार</b> परिवार: ${list(M.STRINGS.map(s => s.name))}। वादक तारों पर गज रगड़ते हैं, या उन्हें छेड़ते हैं।</p>
      <p>सबसे छोटा, वायलिन, सबसे ऊँचे स्वर बजाता है। सबसे बड़ा, डबल बास, सबसे नीचे के स्वर बजाता है। बड़े वाद्यों में लंबे, मोटे तार होते हैं, और वे नीचे की आवाज़ देते हैं।</p>
      <p>${listen(up("G4q B4q D5q G5h", 0), { bpm: 90, timbre: 'strings', text: "ऊँचा, वायलिन की तरह" })} ${listen(up("G4q B4q D5q G5h", -2), { bpm: 90, timbre: 'strings', text: "नीचा, डबल बास की तरह" })}</p>
      <p><b>काष्ठ-वायु वाद्य (वुडविंड)</b> नली में फूँकी गई हवा से ध्वनि बनाते हैं। कुंजियाँ दबाने या छेद ढकने से स्वर बदल जाता है।</p>
      <ul class="rules">${M.WOODWINDS.map(w => `<li><b>${w.name[0].toUpperCase() + w.name.slice(1)}</b>: ${w.reed}</li>`).join('')}</ul>
      <p>रीड बेंत की एक पतली पट्टी होती है जो हवा गुज़रने पर काँपती है।</p>`,
    cam: cam('strings', 42, { dx: -0.4, dy: 0.2 }), lit: 'doublebass', look: {}, scene: 'strings',
    fig: "वायलिन परिवार, सबसे छोटे से सबसे बड़े तक",
  },
  {
    kicker: "7.3 · कक्षा 2–4", title: "पीतल वाद्य और ताल वाद्य", sub: "गुनगुनाते होंठ; पीटना, हिलाना, रगड़ना",
    body: `
      <p class="lede"><b>पीतल (ब्रास)</b> के वादक कप के आकार की मुखनली में होंठों से गुनगुनाते हैं। यह गुनगुनाहट नली की हवा को काँपने लगाती है।</p>
      <p>पीतल परिवार: ${list(M.BRASS)}। वाल्व, या ट्रॉम्बोन की स्लाइड, नली को लंबा या छोटा करते हैं। लंबी नली नीचे का स्वर बजाती है।</p>
      <p>${listen('C4q E4q G4q C5h', { bpm: 100, timbre: 'trumpet', text: "ट्रम्पेट" })}</p>
      <p><b>ताल वाद्य (पर्कशन)</b> पीटकर, हिलाकर या रगड़कर बजाए जाते हैं: ड्रम, ज़ाइलोफ़ोन, ट्रायंगल, मराकस।</p>
      <p>कुछ साफ़ स्वर-ऊँचाई वाले नोट बजाते हैं, जैसे ज़ाइलोफ़ोन। कुछ में साफ़ स्वर-ऊँचाई नहीं होती, जैसे स्नेयर ड्रम। वे बीट बनाए रखते हैं।</p>
      <p>${listen('C5q D5q E5q F5q G5h', { bpm: 100, timbre: 'piano', text: "ज़ाइलोफ़ोन की पट्टियाँ, बारी-बारी से बजाई गईं" })}</p>`,
    cam: cam('brass', 40, { dx: -0.7 }), lit: 'mallets', look: {}, scene: 'brass',
    fig: "पीतल वाद्य और ताल वाद्य",
  },
  {
    kicker: "7.4 · कक्षा 3–5", title: "टिम्बर", sub: "स्वर-रंग (टिम्बर): बाँसुरी और ट्रम्पेट की आवाज़ अलग क्यों होती है",
    body: `
      <p class="lede"><b>टिम्बर</b> (स्वर-रंग) ध्वनि का रंग है। यही बाँसुरी को बाँसुरी जैसा सुनाता है।</p>
      <p>एक ही नोट, ${M.TONE_NOTE}, ${list(M.TIMBRES.map(t => t.name))} पर बजाइए। स्वर-ऊँचाई एक जैसी है। ध्वनि एक जैसी नहीं है।</p>
      <p>${M.TIMBRES.map(t => listen(`${M.TONE_NOTE}w`, { bpm: 80, timbre: t.name, text: t.name[0].toUpperCase() + t.name.slice(1) })).join(' ')}</p>
      <p>आकृति हर ध्वनि को एक तरंग के रूप में बनाती है। तीनों हवा को प्रति सेकंड उतनी ही बार हिलाते हैं। पर उनकी तरंगों के आकार अलग हैं। बाँसुरी की तरंग चिकनी है। ट्रम्पेट की उभार-भरी है।</p>
      <p>आप आवाज़ों को भी इसी तरह पहचान लेते हैं: हर व्यक्ति की आवाज़ का अपना टिम्बर होता है।</p>`,
    cam: cam('timbre', 33, { dy: -0.2 }), lit: 'wave', look: {}, scene: 'timbre',
    fig: "एक नोट, तीन स्वर-रंग",
  },
  {
    kicker: "7.5 · कक्षा K–5", title: "डायनामिक्स", sub: "तेज़ और धीमा: piano, forte, crescendo",
    body: `
      <p class="lede"><b>डायनामिक्स</b> बताते हैं कि कितना तेज़ या धीमा बजाना है। संगीतकार इतालवी शब्दों का उपयोग करते हैं, जो अक्षरों में लिखे जाते हैं।</p>
      <table class="data"><tr><th>चिह्न</th><th>शब्द</th><th>अर्थ</th></tr>${M.DYN.map(([s, w, m]) => `<tr><td><b><i>${s}</i></b></td><td>${w}</td><td>${m}</td></tr>`).join('')}</table>
      ${score({ clef: 'treble', time: '4/4', notes: "{p} C4q E4q G4h | {f} C4q E4q G4h", play: true, bpm: 90, label: "एक छोटी धुन, पहले piano (धीमी), फिर forte (तेज़) बजाई गई" })}
      <p><b>क्रेशेंडो</b> का मतलब है थोड़ा-थोड़ा करके तेज़ होना। <b>डिक्रेशेंडो</b> का मतलब है धीमा होना। इन्हें वेज (फाँक) के रूप में बनाया जाता है, जिन्हें हेयरपिन कहते हैं: एक खुलती है, एक बंद होती है।</p>
      <p>${listen('{pp} C4q {p} E4q {mp} G4q {mf} C5q {f} E5q {ff} G5h', { bpm: 100, timbre: 'strings', text: "क्रेशेंडो" })} ${listen('{ff} G5q {f} E5q {mf} C5q {mp} G4q {p} E4q {pp} C4h', { bpm: 100, timbre: 'strings', text: "डिक्रेशेंडो" })}</p>`,
    cam: cam('dynamics', 32, { dy: -0.3 }), lit: 'hairpins', look: {}, scene: 'dynamics',
    fig: "तेज़ होते हुए, फिर धीमा",
  },
];

// breakdowns, one per assembly in world.js
const fam = f => ({ text: `${f.name}: ${f.how}।`, facts: () => [['family', f.name]] });
export const PLATES = {
  ...Object.fromEntries(M.FAMILIES.map(f => [f.key, fam(f)])),
  string: { text: "छेड़ा गया तार काँपता है, फिर धीरे-धीरे रुक जाता है।", facts: s => [['plucks', `हर ${M.PLUCK} s पर`], ["अभी का झूला", `${Math.round(Math.abs(M.swing(s.c)) * 100)}%`]] },
  drum: { text: "चोट लगने पर ड्रम की झिल्ली काँपती है।", facts: () => [["बजाया जाता है", 'striking']] },
  waves: { text: "काँपना हवा के रास्ते आपके कानों तक फैलता है।", facts: () => [["में यात्रा करती है", 'air']] },
  ...Object.fromEntries(M.STRINGS.map(k => [k.name.replace(' ', ''), { text: `${k.name}।`, facts: () => [['length', `लगभग ${k.cm} cm`], ["सबसे निचला तार", k.low]] }])),
  woodwinds2: { text: "काष्ठ-वायु वाद्य: नली में फूँकी गई हवा।", facts: () => M.WOODWINDS.map(w => [w.name, w.reed])},
  brass2: { text: "पीतल वाद्य: गुनगुनाते होंठ, एक लंबी नली, एक घंटी।", facts: () => [['family', M.BRASS.join(', ')]] },
  lips: { text: "होंठ मुखनली में गुनगुनाते हैं।", facts: () => [['makes', "नली की हवा को काँपने लगाता है"]] },
  perc2: { text: "ताल वाद्य: पीटे, हिलाए या रगड़े जाते हैं।", facts: () => M.PERC.map(p => [p.name, `${p.how}${p.pitched ? ", साफ़ स्वर-ऊँचाई" : ''}`]) },
  mallets: { text: "हथौड़ी चोट करती है, और पट्टी या झिल्ली गूँज उठती है।", facts: () => [["एक चोट हर", `${M.HIT} s`]] },
  board: { text: "हवा कैसे धकेली जाती है, समय के साथ बनाया गया।", facts: () => [['shown', "दो कंपन"]] },
  wave: { text: "एक ही नोट की तरंग का आकार हर वाद्य पर अलग होता है।", facts: s => [['instrument', M.TIMBRES[M.turn(s.c, 3)].name], ['note', M.TONE_NOTE]] },
  ...Object.fromEntries(M.TIMBRES.map(t => [t.name, { text: `${t.name[0].toUpperCase() + t.name.slice(1)}: अपना स्वर-रंग।`, facts: () => [['note', M.TONE_NOTE]] }])),
  board5: { text: "तेज़ आवाज़, तरंग की ऊँचाई के रूप में बनाई गई।", facts: () => [['taller', 'louder']] },
  ghost: { text: "पूरा अंश: धीमा, तेज़, सबसे तेज़, धीमा, धीमा।", facts: () => [['from', 'pp'], ['to', 'ff']] },
  now: { text: "अब तक का संगीत।", facts: s => [['now', `${M.dynAt(s.c)[1]} (${M.dynAt(s.c)[0]})`]] },
  hairpins: { text: "खुलती हुई फाँक: क्रेशेंडो। बंद होती फाँक: डिक्रेशेंडो।", facts: () => [['crescendo', "तेज़ होते हुए"], ['decrescendo', "धीमा होते हुए"]] },
};
