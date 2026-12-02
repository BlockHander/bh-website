// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The texts come from model.js; “My Shadow” is quoted exactly from its 1885 edition
// (source in model.js). Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const PS = 'font: 16px/1.5 var(--serif); color: var(--strong)';
const src = s => `<p style="font: 12px var(--mono); color: var(--muted)">${s}</p>`;
const poem = (lines, from) => { let gap = false; return `<ol class="passage" style="${PS}; padding-left: 2.6em; margin: 8px 0 6px">${lines.map(l => { if (!l) { gap = true; return ''; } const s = gap ? ' style="margin-top: .9em"' : ''; gap = false; return `<li${s}>${l}</li>`; }).join('')}</ol>${src(from)}`; };
const quote = (t, from) => `<blockquote style="${PS}; border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${t}</blockquote>${from ? src(from) : ''}`;
const script = M.SCRIPT.map(([k, t]) => k === 'title' ? `<b>${t}</b>` : k === 'direction' ? `<i>${t}</i>` : t.replace(/\(([^)]*)\)/g, '<i>($1)</i>')).join('<br>');
const S = M.SIMILE;

export const PAGES = [
  {
    kicker: "अध्याय 3", title: "कविता, नाटक और अलंकारिक भाषा", sub: "छंद, उपमाएँ, रूपक और संवाद-पाठ",
    body: `
      <p class="lede">कविताएँ और नाटक कहानियों से अलग ढंग से बने होते हैं। और हर विधा के लेखक शब्दों को चौंकाने वाले तरीकों से बरतते हैं, ताकि आप चीज़ें देख सकें।</p>
      ${poem(M.SHADOW.slice(0, 4), M.SRC.replace('stanzas 1–2', 'stanza 1'))}
      <p>आकृति इस कविता को पंक्तियों के एक पन्ने के रूप में दिखाती है। लाल जोड़ देखिए: वे तुक मिलाने वाली पंक्तियों को जोड़ते हैं।</p>`,
    cam: cam('stanza', 10, { az: -8, el: 6, dx: -1.2, dy: 0.2 }), lit: 'stRhymes', look: {}, scene: 'stanza',
    fig: "एक कविता, उसकी तुकें जुड़ी हुईं",
  },
  {
    kicker: "3.1 · कक्षा 3–4", title: "कविता के भाग", sub: "पंक्तियाँ, छंद, तुक और लय",
    body: `
      <p class="lede">कविता <b>पंक्तियों</b> में लिखी जाती है, ऐसे वाक्यों में नहीं जो पन्ने के किनारे तक चलते जाएँ। पंक्तियाँ <b>छंदों</b> (stanza) में बँटी होती हैं, जैसे कहानी में अनुच्छेद।</p>
      ${poem(M.SHADOW, M.SRC)}
      <ul class="rules">
        <li>इस कविता में ${M.STANZAS} छंदों में ${M.LINES} पंक्तियाँ हैं (कविता के बाकी हिस्से में दो और हैं)।</li>
        <li><b>तुक</b>: वे शब्द जो एक ही ध्वनि पर खत्म होते हैं। यहाँ पंक्तियाँ जोड़ों में तुक मिलाती हैं: ${M.RHYMES.map(r => `<i>${r[2]}</i>`).join(', ')}।</li>
        <li><b>लय</b>: वह ताल जो ज़ोर से पढ़ने पर सुनाई देती है। उसे थपकी देकर देखिए: “I <b>have</b> a <b>lit</b>tle <b>sha</b>dow.” एक स्थिर ताल को <b>मीटर</b> (meter) कहते हैं।</li>
      </ul>
      <p>जब आप किसी कविता के बारे में लिखें, तो अनुच्छेद और वाक्य की जगह <b>छंद</b> और <b>पंक्ति</b> कहें: “In stanza 2, line 3, the shadow shoots up.”</p>`,
    cam: cam('stanza', 10, { az: 6, el: 4, dx: -1.2, dy: 0.2 }), lit: 'stPoem', look: {}, scene: 'stanza',
    fig: "दो छंद, चार तुकें",
  },
  {
    kicker: "3.2 · कक्षा 4–5", title: "उपमाएँ और रूपक", sub: "एक चीज़ को दूसरी जैसा बताना",
    body: `
      <p class="lede"><b>उपमा</b> (simile) दो अलग चीज़ों की तुलना <b>like</b> या <b>as</b> से करती है। <b>रूपक</b> (metaphor) इन शब्दों के बिना तुलना करता है: वह कहता है कि एक चीज़ दूसरी <i>है</i>।</p>
      ${quote(S.line, "Stevenson, “My Shadow,” stanza 2, line 3")}
      <p>परछाईं की तुलना ${S.comp} से की गई है। गेंद का हर गुण परछाईं पर नहीं बैठता। केवल वही साथ जाते हैं जिनका मतलब बनता है:</p>
      ${rows(["गेंद का गुण", "परछाईं पर बैठता है?"], S.traits.map(([t, f]) => [t, f ? 'yes' : 'no']))}
      ${quote(M.METAPHOR.line, "Atlas के लिए लिखा गया एक रूपक")}
      <p>गलियारा सचमुच नदी नहीं है। वह ${M.METAPHOR.carries} था।</p>`,
    cam: cam('simile', 10.5, { az: 6, el: 6, dy: 0.2 }), lit: 'smTraits', look: {}, scene: 'simile',
    fig: "उपमा में क्या साथ जाता है",
  },
  {
    kicker: "3.3 · कक्षा 4–5", title: "मानवीकरण और अतिशयोक्ति", sub: "चीज़ों में जान डालना, और बात को बढ़ा-चढ़ाकर कहना",
    body: `
      <p class="lede"><b>मानवीकरण</b> (personification) किसी ऐसी चीज़ को इंसानी काम या भावनाएँ देता है जो इंसान नहीं है।</p>
      ${quote(M.PERS.line, "Atlas के लिए लिखा गया")}
      <p>कारें सचमुच खाँस, कराह या मना नहीं कर सकतीं। ये इंसानी काम आपको पुरानी कार का ज़ोर लगाना सुनाते हैं और उसे पहाड़ी पर संघर्ष करते हुए दिखाते हैं।</p>
      <p><b>अतिशयोक्ति</b> (hyperbole) बहुत बड़ा बढ़ा-चढ़ाकर कहना है, जिस पर कोई यकीन नहीं करता। “${M.HYPER.line}” का मतलब है ${M.HYPER.means}।</p>
      <p>दोनों <b>अलंकारिक भाषा</b> (figurative language) के प्रकार हैं: ऐसे शब्द जिनका मतलब उनके शाब्दिक अर्थ से ज़्यादा, या अलग होता है।</p>`,
    cam: cam('pers', 9, { az: -8, el: 6, dx: 0.4, dy: 0 }), lit: 'psHuman', look: {}, scene: 'pers',
    fig: "एक कार जो इंसान की तरह बरताव करती है",
  },
  {
    kicker: "3.4 · कक्षा 4–5", title: "मुहावरे, कहावतें और लोकोक्तियाँ", sub: "ऐसी बातें जिनका मतलब वह नहीं जो वे कहती हैं",
    body: `
      <p class="lede"><b>मुहावरा</b> (idiom) ऐसी उक्ति है जिसका अर्थ उसके शब्दों से अलग होता है। कहावतें और लोकोक्तियाँ पुरानी उक्तियाँ हैं जो सीख देती हैं।</p>
      ${rows(['saying', 'kind', "शब्द क्या कहते हैं", "मतलब"], M.IDIOMS.map(i => [i.say, i.kind, i.literal, i.means]))}
      <p>आकृति में सूचक उस तस्वीर से, जो शब्द बनाते हैं, उस अर्थ तक झूलता है जो उक्ति का है। जब कोई वाक्यांश शब्द-दर-शब्द समझ में न आए, तो पूछिए कि कहीं वह मुहावरा तो नहीं।</p>`,
    cam: cam('idiom', 12.5, { az: 6, el: 4, dx: 0.6 }), lit: 'idMeaning', look: {}, scene: 'idiom',
    fig: "शब्दों से अर्थ तक",
  },
  {
    kicker: "3.5 · कक्षा 4", title: "नाटक", sub: "मंच पर प्रस्तुत करने के लिए लिखी गई कहानियाँ",
    body: `
      <p class="lede"><b>नाटक</b> (drama या play) वह कहानी है जिसे अभिनेता मंच पर सुनाते हैं। वह <b>पटकथा</b> (script) के रूप में लिखा जाता है।</p>
      ${quote(script, "“The Lost Mitten,” Atlas के लिए लिखा गया")}
      <ul class="rules">
        <li><b>पात्र-सूची</b> (cast) बताती है कि नाटक में कौन-कौन है।</li>
        <li><b>परिवेश</b> (setting) बताता है कि यह कहाँ और कब होता है।</li>
        <li><b>संवाद</b> (dialogue) वह है जो पात्र बोलते हैं। हर पंक्ति बोलने वाले के नाम से शुरू होती है।</li>
        <li><b>मंच-निर्देश</b> (stage directions) कोष्ठक और तिरछे अक्षरों में होते हैं और अभिनेताओं को बताते हैं कि कैसे चलना और बोलना है। उन्हें ज़ोर से नहीं पढ़ा जाता।</li>
      </ul>
      <p>नाटक अध्यायों की जगह <b>अंकों</b> (acts) और <b>दृश्यों</b> (scenes) में बँटे होते हैं।</p>`,
    cam: cam('stage', 12.5, { az: 8, el: 8, dx: -1.6, dy: -0.4 }), lit: 'drScript', look: {}, scene: 'stage',
    fig: "एक पटकथा और उसका मंच",
  },
  {
    kicker: "3.6 · कक्षा 3–5", title: "ध्वनि और बिंब", sub: "ऐसे शब्द जिन्हें आप सुन सकते हैं, देख सकते हैं और महसूस कर सकते हैं",
    body: `
      <p class="lede">लेखक शब्दों को उनकी ध्वनि के लिए और उन तस्वीरों के लिए चुनते हैं जो वे आपके मन में बनाते हैं।</p>
      <ul class="rules">
        <li><b>ध्वन्यनुकरण</b> (onomatopoeia): ऐसा शब्द जो जिस चीज़ का नाम है उसकी आवाज़ जैसा लगता है: ${M.SOUNDS.map(s => `<i>${s}</i>`).join(', ')}।</li>
        <li><b>अनुप्रास</b> (alliteration): पास-पास के ऐसे शब्द जो एक ही ध्वनि से शुरू होते हैं: “${M.ALLIT}”</li>
        <li><b>बिंब</b> (imagery): ऐसे शब्द जो इंद्रियों को छूते हैं।</li>
      </ul>
      ${rows(['sense', 'words'], M.IMAGERY)}
      <p>पूछिए कि हर चुनाव क्या जोड़ता है। “Thunder grumbled” एक ही साथ ध्वनि भी है और मनोदशा भी: एक ऐसा तूफ़ान जो चिढ़ा हुआ लगता है।</p>`,
    cam: cam('sound', 13, { az: -6, el: 4, dx: 3.4 }), lit: 'snWord', look: {}, scene: 'sound',
    fig: "लहरों की तरह फैलता एक ध्वनि वाला शब्द",
  },
];

export const PLATES = {
  stPoem: { text: "हर पट्टी कविता की एक पंक्ति है, पंक्ति जितनी लंबी। एक खाली जगह छंदों को अलग करती है।", facts: () => [['lines', String(M.LINES)], ['stanzas', String(M.STANZAS)]] },
  stRhymes: { text: "हर जोड़ दो ऐसी पंक्तियों को जोड़ता है जिनमें तुक है।", facts: () => M.RHYMES.map(r => [`पंक्तियाँ ${r[0] + 1} और ${r[1] + 1}`, r[2]]) },
  smComp: { text: `${S.comp}: परछाईं की तुलना किससे की गई है।`, facts: () => [['comparison', S.comp]] },
  smMain: { text: `${S.main}: उपमा किस बारे में है।`, facts: () => [["मुख्य विषय", S.main]] },
  smTraits: { text: "जो गुण बैठते हैं वे साथ जाते हैं; बाकी पीछे रह जाते हैं।", facts: () => S.traits.map(([t, f]) => [t, f ? "साथ जाता है" : 'stays']) },
  psCar: { text: "कार: इंसान नहीं।", facts: () => [['thing', M.PERS.thing]] },
  psHuman: { text: "वे इंसानी काम जो लेखक उसे देता है।", facts: () => M.PERS.human.map((w, i) => [`action ${i + 1}`, w]) },
  idSaying: { text: "उक्ति, शब्द-दर-शब्द।", facts: () => [['saying', M.IDIOMS[0].say]] },
  idLiteral: { text: "शब्द शाब्दिक रूप से क्या कहते हैं।", facts: () => [['literal', M.IDIOMS[0].literal]] },
  idMeaning: { text: "उक्ति का अर्थ क्या है।", facts: () => [['meaning', M.IDIOMS[0].means]] },
  drScript: { text: "पटकथा, पंक्ति-दर-पंक्ति। लाल पंक्ति वह है जो पढ़ी जा रही है।", facts: s => [['now', M.SCRIPT[M.line5(s.c)][0]]] },
  drStage: { text: "जहाँ अभिनेता पटकथा प्रस्तुत करते हैं।", facts: () => [['setting', "बर्फ़ से ढका एक खेल का मैदान"]] },
  snWord: { text: "ऐसा शब्द जो जिस चीज़ का नाम है उसकी आवाज़ जैसा लगता है।", facts: s => [['word', M.word6(s.c)]] },
  snRipples: { text: "ध्वनि, चारों ओर फैलती हुई।", facts: () => [['kind', 'onomatopoeia']] },
};
