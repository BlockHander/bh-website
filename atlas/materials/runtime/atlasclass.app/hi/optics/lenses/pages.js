// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, UNIT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -5e-4 ? '-' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2) + '';
const CL = M.CONV, DL = M.DIV, S = M.SURF, P = M.PAIR, PX = M.PAIR_EX;
const si = (O, so) => M.imageAt(O.f, so);
const mid = (X, [x0, x1]) => X + (x0 + x1) / 2 * UNIT;
const cases = O => `<table class="data">
        <tr><th><i>s</i><sub>o</sub> (cm)</th><th><i>s</i><sub>i</sub> (cm)</th><th><i>M</i></th><th>प्रतिबिंब</th></tr>
        ${O.stops.map(so => `<tr><td>${g(so)}</td><td>${f(si(O, so), 2)}</td><td>${f(M.magOf(O.f, so), 2)}</td><td>${M.kindOf(O.f, so)}</td></tr>`).join('')}
      </table>`;
const worked = (O, so) => String.raw`\begin{aligned}\frac{1}{s_i} &= \frac{1}{f} - \frac{1}{s_o} = \frac{1}{${t(O.f, 0)}} - \frac{1}{${g(so)}} \\ s_i &= ${t(si(O, so), 2)}\ \text{cm} \\ M &= -\frac{s_i}{s_o} = ${t(M.magOf(O.f, so), 2)}\end{aligned}`;

export const PAGES = [
  {
    kicker: "अध्याय 3", title: "अपवर्तन और लेंस", sub: "वक्र सतहें, पतले लेंस और लेंसों के जोड़े",
    body: `
      <p class="lede">लेंस काँच की दो वक्र सतहें होता है। हर सतह स्नेल के नियम से प्रकाश को मोड़ती है, और उनकी वक्रता ऐसी चुनी जाती है कि वस्तु के एक बिंदु की सभी किरणें प्रतिबिंब के एक बिंदु की ओर मुड़ें।</p>
      <p>आकृति में एक लाल तीर उत्तल लेंस के अक्ष पर खिसकता है। उसके सिरे से तीन किरणें लेंस पार करती हैं और नीले प्रतिबिंब पर मिलती हैं: जब तीर फोकस बिंदु के बाहर हो तब वास्तविक और उलटा, और भीतर आने पर आभासी और सीधा।</p>
      <p>यह अध्याय एक वक्र सतह से लेंस बनाता है, उसके आकार से उसकी फोकस दूरी निकालता है (लेंस-निर्माता समीकरण), उत्तल और अवतल लेंसों के लिए पतले-लेंस समीकरण को हल करता है, और फिर दो लेंस साथ रखता है, जो हर प्रकाशिक यंत्र की शुरुआत है।</p>
    `,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 56 }, lit: 'clImage', look: {}, scene: 'conv',
    fig: "लेंस प्रतिबिंब बनाता है",
  },
  {
    kicker: '3.1', title: "वक्र सतह पर अपवर्तन", sub: "एक सतह ही प्रतिबिंब बना देती है",
    body: `
      <p class="lede">हवा में एक बिंदु से आता प्रकाश काँच की छड़ के गोल सिरे पर पड़ता है। हर किरण सतह से अभिलंब के साथ अपने कोण पर मिलती है, जो वक्रता-केंद्र की ओर होता है, और स्नेल के नियम से मुड़ती है। अक्ष के पास वे सब काँच के भीतर एक बिंदु की ओर मुड़ती हैं।</p>
      <p>पराक्षीय किरणों के लिए sin θ ≈ θ, और ज्यामिति अपवर्तनांक <i>n</i><sub>1</sub> और <i>n</i><sub>2</sub> के बीच एक गोलीय सतह के लिए एक समीकरण देती है:</p>
      <div class="eq">${tex(String.raw`\frac{n_1}{s_o} + \frac{n_2}{s_i} = \frac{n_2 - n_1}{R}`)}</div>
      <p>यहाँ <i>R</i> धनात्मक है क्योंकि वक्रता-केंद्र सतह के पीछे, काँच में है। <i>R</i> = +${S.R} cm, <i>n</i><sub>2</sub> = ${S.n2.toFixed(2)} और स्रोत ${S.ex} cm दूर हो तो:</p>
      <div class="eq">${tex(String.raw`\frac{${S.n2.toFixed(2)}}{s_i} = \frac{${(S.n2 - S.n1).toFixed(2)}}{${S.R}} - \frac{${S.n1.toFixed(2)}}{${S.ex}} \quad\Rightarrow\quad s_i = ${M.SURF_EX.toFixed(0)}\ \text{cm}`)}</div>
      <p>बहुत दूर से आता प्रकाश (<i>s</i><sub>o</sub> → ∞) भीतर <i>n</i><sub>2</sub><i>R</i>/(<i>n</i><sub>2</sub> − <i>n</i><sub>1</sub>) = ${M.SURF_F2.toFixed(0)} cm पर फोकस होता है। आँख का कॉर्निया इसी तरह काम करता है: आँख का अधिकांश फोकसन इसी एक वक्र सतह से होता है।</p>
      <p>समतल सतह वह स्थिति है जिसमें <i>R</i> → ∞, जिससे <i>s</i><sub>i</sub> = −(<i>n</i><sub>2</sub>/<i>n</i><sub>1</sub>)<i>s</i><sub>o</sub> मिलता है: <b>आभासी गहराई</b>। पानी में नीचे देखने पर ${M.FISH.depth} cm गहरी मछली केवल ${M.FISH_SEEN.toFixed(0)} cm गहरी दिखती है (${M.FISH.depth} × ${M.N_AIR.toFixed(2)}/${M.N_WATER}), इसीलिए तालाब असल से उथले दिखते हैं।</p>
    `,
    cam: { target: [ST.surface + 1.3, 0, 0], az: 0, el: 6, dist: 44 }, lit: 'surfRays', look: {}, scene: 'surface',
    fig: "एक वक्र काँच की सतह",
  },
  {
    kicker: '3.2', title: "लेंस-निर्माता समीकरण", sub: "आकार से फोकस दूरी",
    body: `
      <p class="lede">पतला लेंस पास-पास की दो सतहें होता है। पहली काँच के भीतर प्रतिबिंब बनाती है; वह प्रतिबिंब दूसरी के लिए वस्तु है। मोटाई को नगण्य मानकर एकल-सतह समीकरण दो बार लगाने पर <b>लेंस-निर्माता समीकरण</b> मिलता है:</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = (n - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)`)}</div>
      <p>हर <i>R</i> धनात्मक है जब उसका वक्रता-केंद्र लेंस के पार हो (उस ओर जिधर प्रकाश निकलता है)। सममित द्वि-उत्तल लेंस के लिए <i>R</i><sub>1</sub> = +<i>R</i>, <i>R</i><sub>2</sub> = −<i>R</i>। <i>n</i> = ${M.LM.n.toFixed(2)} और <i>R</i> = ${M.LM.ex} cm के लिए:</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = ${(M.LM.n - 1).toFixed(2)}\left(\frac{1}{${M.LM.ex}} + \frac{1}{${M.LM.ex}}\right) \quad\Rightarrow\quad f = ${M.LM_EX.toFixed(0)}\ \text{cm}`)}</div>
      <p>एक ओर को समतल कर दें (<i>R</i><sub>2</sub> → ∞) तो <i>f</i> दुगुनी होकर ${M.PCX.toFixed(0)} cm हो जाती है। आकृति में <i>R</i> ${M.LM.hi} cm से ${M.LM.lo} cm तक घटता और फिर लौटता है; लेंस जितना अधिक वक्र, उसका फोकस उतना पास।</p>
      <p>गुणक <i>n</i> − 1 वास्तव में <i>n</i><sub>लेंस</sub>/<i>n</i><sub>आसपास</sub> − 1 है। वही लेंस पानी के नीचे रखें तो यह गुणक ${(M.LM.n - 1).toFixed(2)} से घटकर ${(M.LM.n / M.N_WATER - 1).toFixed(3)} रह जाता है: उसकी फोकस दूरी बढ़कर ${M.LM_WATER.toFixed(0)} cm हो जाती है। इसीलिए आपकी आँखें, जो कॉर्निया के हवा-से-ऊतक के अंतर पर निर्भर हैं, बिना चश्मे के पानी के नीचे धुंधला देखती हैं।</p>
      <p>चश्मा बनाने वाले फोकस दूरी की जगह <b>क्षमता</b> बताते हैं: <i>P</i> = 1/<i>f</i>, डायोप्टर (D) में, जब <i>f</i> मीटर में हो। ${M.LM_EX.toFixed(0)} cm वाला लेंस +${M.power(M.LM_EX).toFixed(0)} D का है।</p>
    `,
    cam: { target: [ST.lensmaker + 3, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'lmFocus', look: {}, scene: 'lensmaker',
    fig: "लेंस की वक्रता से उसकी फोकस दूरी",
  },
  {
    kicker: '3.3', title: "अभिसारी लेंस", sub: "पतले-लेंस का समीकरण",
    body: `
      <p class="lede">पतला लेंस दर्पण वाले समीकरण का ही पालन करता है, बस वास्तविक होने पर प्रतिबिंब दूसरी ओर बनता है:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_o} + \frac{1}{s_i} = \frac{1}{f}, \qquad M = -\frac{s_i}{s_o}`)}</div>
      <p>तीन मुख्य किरणें प्रतिबिंब ढूँढती हैं: अक्ष के समानांतर, जो दूर वाले फोकस बिंदु से निकलती है; पास वाले फोकस बिंदु से होकर, जो समानांतर निकलती है; और केंद्र से होकर, जो सीधी जाती है (वहाँ दोनों तल समानांतर हैं, और लेंस पतला है)। <i>f</i> = +${CL.f} cm और ${g(CL.ex)} cm दूर वस्तु के लिए:</p>
      <div class="eq">${tex(worked(CL, CL.ex))}</div>
      ${cases(CL)}
      <p>2<i>f</i> के बाहर: वास्तविक, उलटा, छोटा, जैसे कैमरे या आँख में। <i>f</i> और 2<i>f</i> के बीच: वास्तविक, उलटा, बड़ा, जैसे प्रोजेक्टर में। <i>f</i> के भीतर: आभासी, सीधा, बड़ा, जैसे आवर्धक लेंस में।</p>
    `,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 56 }, lit: 'clRay1', look: {}, scene: 'conv',
    fig: "अभिसारी लेंस",
  },
  {
    kicker: '3.4', title: "अपसारी लेंस", sub: "बीच में पतला, हमेशा आभासी",
    body: `
      <p class="lede"><b>अवतल</b> लेंस बीच में पतला होता है। लेंस-निर्माता समीकरण से उसकी फोकस दूरी ऋणात्मक है: समानांतर किरणें ऐसे फैलती हैं जैसे पास की ओर वाले फोकस बिंदु से आ रही हों। यहाँ <i>f</i> = ${f(DL.f, 0)} cm है।</p>
      <p>मुख्य किरणें: समानांतर आती किरण ऐसे निकलती है जैसे पास वाले <i>F</i> से आई हो; दूर वाले <i>F</i> की ओर निर्देशित किरण समानांतर निकलती है; केंद्र से होकर किरण सीधी जाती है। निकलने वाली किरणें कभी नहीं मिलतीं; पीछे बढ़ाने पर (बिंदुदार) वे वस्तु की ओर मिलती हैं। ${g(DL.ex)} cm दूर वस्तु के लिए:</p>
      <div class="eq">${tex(worked(DL, DL.ex))}</div>
      ${cases(DL)}
      <p>किसी भी वास्तविक वस्तु के लिए प्रतिबिंब <b>आभासी, सीधा और छोटा</b> होता है, लेंस और <i>F</i> के बीच। निकटदृष्टि के चश्मे अवतल होते हैं: यह लेंस ${f(M.power(DL.f), 0)} D का है (अध्याय 4)।</p>
    `,
    cam: { target: [mid(ST.div, DL.x), 0, 0], az: 4, el: 7, dist: 54 }, lit: 'dlImage', look: {}, scene: 'div',
    fig: "अपसारी लेंस",
  },
  {
    kicker: '3.5', title: "दो-लेंस निकाय", sub: "एक लेंस का प्रतिबिंब अगले की वस्तु है",
    body: `
      <p class="lede">दो लेंसों के साथ, पहले का प्रतिबिंब ढूँढिए और उसे दूसरे की वस्तु मानिए। आवर्धन गुणा होते हैं।</p>
      <p>आकृति में लेंस 1 (<i>f</i><sub>1</sub> = +${P.f1} cm) के सामने ${P.so1} cm पर वस्तु है, इसलिए उसका प्रतिबिंब ${f(PX.si1, 0)} cm पर है, उलटा, <i>M</i><sub>1</sub> = ${f(PX.m1, 0)}। लेंस 2 (<i>f</i><sub>2</sub> = +${P.f2} cm) लेंस 1 के ${P.ex} cm पीछे है, इसलिए वह प्रतिबिंब उसके सामने ${f(PX.so2, 0)} cm पर है:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_{i2}} = \frac{1}{${P.f2}} - \frac{1}{${f(PX.so2, 0)}} \;\Rightarrow\; s_{i2} = ${f(PX.si2, 0)}\ \text{cm}, \qquad M = M_1 M_2 = (${t(PX.m1, 0)})(${t(PX.m2, 0)}) = ${t(PX.m, 0)}`)}</div>
      <p>अंतिम प्रतिबिंब वास्तविक, सीधा और वस्तु की ऊँचाई से दुगुना है, लेंस 1 से ${f(PX.x2, 0)} cm पर। जब लेंस 2 ${P.lo} और ${P.hi} cm के बीच चलता है, पहला प्रतिबिंब वहीं रहता है और अंतिम खिसकता तथा अपना आकार बदलता है।</p>
      <p>संपर्क में रखे पतले लेंसों की क्षमताएँ बस जुड़ती हैं, <i>P</i> = <i>P</i><sub>1</sub> + <i>P</i><sub>2</sub>: +${M.power(M.TOUCH.f1).toFixed(0)} D का लेंस और ${f(M.power(M.TOUCH.f2), 0)} D का लेंस साथ में +${M.power(M.TOUCH_F).toFixed(0)} D के एक लेंस की तरह काम करते हैं, <i>f</i> = ${M.TOUCH_F.toFixed(1)} cm। <i>d</i> की दूरी पर अलग रखने पर जोड़ी की फोकस दूरी है</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = \frac{1}{f_1} + \frac{1}{f_2} - \frac{d}{f_1 f_2}`)}</div>
    `,
    cam: { target: [ST.pair + 5, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'image2', look: {}, scene: 'pair',
    fig: "कतार में दो लेंस",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`;
const fx = (s, k, fn) => fn(M.T(s, k));
const imgFacts = (scene, O) => s => fx(s, scene, c => { const so = M.soOf(scene, c), i = si(O, so); return Number.isFinite(i) && Math.abs(i) < 1e4 ? [["<i>s</i><sub>o</sub>", cm(so)], ["<i>s</i><sub>i</sub>", cm(i)], ['M', M.magOf(O.f, so).toFixed(2)], ['image', M.kindOf(O.f, so)]] : [["<i>s</i><sub>o</sub>", cm(so)], ['image', M.kindOf(O.f, so)]]; });
function imagePlates(p, scene, O, optic, rays) {
  return {
    [`${p}Optic`]: { text: optic, facts: () => [['f', cm(O.f)], ['P', `${f(M.power(O.f), 0)} D`]] },
    [`${p}Object`]: { text: `वस्तु: अक्ष पर ${O.h} cm ऊँचा एक लाल तीर। वह भीतर-बाहर खिसकता है और ${O.stops.map(g).join(', ')} cm पर रुकता है।`, facts: s => fx(s, scene, c => [["<i>s</i><sub>o</sub>", cm(M.soOf(scene, c))], ["<i>h</i><sub>o</sub>", cm(O.h)]]) },
    [`${p}Image`]: { text: "तीर की नोक का प्रतिबिंब वहाँ है जहाँ नोक की किरणें मिलती हैं (वास्तविक, ठोस) या पीछे खींचने पर जहाँ से आती प्रतीत होती हैं (आभासी, फीका)।", facts: imgFacts(scene, O) },
    [`${p}Ray1`]: { text: rays[0], facts: imgFacts(scene, O) },
    [`${p}Ray2`]: { text: rays[1], facts: imgFacts(scene, O) },
    [`${p}Ray3`]: { text: rays[2], facts: imgFacts(scene, O) },
  };
}
export const PLATES = {
  rod: { text: `काँच की एक छड़, अपवर्तनांक ${S.n2.toFixed(2)}, जिसका गोल सिरा ${S.R} cm त्रिज्या का है और जिसका केंद्र काँच के भीतर है।`, facts: () => [['n₂', S.n2.toFixed(2)], ['R', cm(S.R)], ['F′', cm(M.SURF_F2)]] },
  surfObject: { text: "अक्ष पर हवा में एक बिंदु-स्रोत। उसकी किरणें काँच की ओर फैलती हैं।", facts: s => fx(s, 'surface', c => [["<i>s</i><sub>o</sub>", cm(M.surfSo(c))]]) },
  surfImage: { text: "प्रतिबिंब: काँच में वह बिंदु जहाँ अपवर्तित किरणें मिलती हैं।", facts: s => fx(s, 'surface', c => [["<i>s</i><sub>i</sub>", cm(M.surfImage(M.surfSo(c)))]]) },
  surfRays: { text: "स्रोत से किरणें। हर एक अपने अभिलंब पर, जो वक्रता-केंद्र की ओर है, स्नेल के नियम से मुड़ती है; अक्ष के पास वे सब प्रतिबिंब पर मिलती हैं।", facts: s => fx(s, 'surface', c => { const so = M.surfSo(c); return [["<i>s</i><sub>o</sub>", cm(so)], ["<i>s</i><sub>i</sub>", cm(M.surfImage(so))]]; }) },
  lmLens: { text: `एक सममित द्वि-उत्तल लेंस, अपवर्तनांक ${M.LM.n.toFixed(2)}। R घटने पर उसकी सतहें अधिक कसकर मुड़ती हैं और वह मोटा होता जाता है।`, facts: s => fx(s, 'lensmaker', c => [["R₁ = −R₂", cm(M.lmR(c))]]) },
  lmFocus: { text: "फोकस बिंदु: जहाँ अक्ष के समानांतर किरणें लेंस के बाद मिलती हैं।", facts: s => fx(s, 'lensmaker', c => { const R = M.lmR(c), fl = M.lensmaker(M.LM.n, R, -R); return [['f', cm(fl)], ['P', `${M.power(fl).toFixed(1)} D`]]; }) },
  lmRays: { text: "अक्ष के समानांतर किरणें, हर एक लेंस पर फोकस बिंदु की ओर मुड़ती हुई।", facts: s => fx(s, 'lensmaker', c => { const R = M.lmR(c); return [['f', cm(M.lensmaker(M.LM.n, R, -R))]]; }) },
  ...imagePlates('cl', 'conv', CL, `पतला अभिसारी लेंस, f = +${g(CL.f)} cm: हर ओर ${g(CL.f)} cm पर एक फोकस बिंदु।`,
    ["अक्ष के समानांतर आती है और दूर वाले फोकस बिंदु से निकलती है (या F के भीतर की वस्तु के लिए, जैसे पास वाले से आई हो)।", "निकट वाले फोकस बिंदु से होकर जाती है (या उसकी दिशा से आती है) और अक्ष के समांतर निकलती है।", "लेंस के केंद्र से गुज़रती है, जहाँ उसके तल समानांतर हैं, और सीधी जाती है।"]),
  ...imagePlates('dl', 'div', DL, `पतला अपसारी लेंस, f = ${f(DL.f, 0)} cm।`,
    ["अक्ष के समांतर आती है और निकट वाले फोकस बिंदु से आती-सी निकलती है।", "दूर वाले फोकस बिंदु की ओर जाती है और अक्ष के समांतर निकलती है।", "लेंस के केंद्र से गुज़रती है और सीधी जाती है।"]),
  lens1: { text: `लेंस 1, उत्तल, f₁ = +${P.f1} cm।`, facts: () => [['f₁', cm(P.f1)], ["<i>s</i><sub>o1</sub>", cm(P.so1)], ["<i>s</i><sub>i1</sub>", cm(PX.si1)]] },
  lens2: { text: `लेंस 2, उत्तल, f₂ = +${P.f2} cm। वह लेंस 1 से ${P.lo} और ${P.hi} cm के बीच खिसकता है।`, facts: s => fx(s, 'pair', c => { const d = M.pairD(c), r = M.pairImage(d); return [['d', cm(d)], ["<i>s</i><sub>o2</sub>", cm(r.so2)], ["<i>s</i><sub>i2</sub>", cm(r.si2)]]; }) },
  pairObject: { text: `वस्तु, ${P.h} cm ऊँची, लेंस 1 के सामने ${P.so1} cm पर।`, facts: () => [['h', cm(P.h)]] },
  image1: { text: "लेंस 1 का बनाया प्रतिबिंब: वास्तविक, उलटा, उसी आकार का। लेंस 2 उसे अपनी वस्तु की तरह देखता है।", facts: () => [['at', cm(PX.si1)], ['M₁', f(PX.m1, 2)]] },
  image2: { text: "अंतिम प्रतिबिंब, जो लेंस 2 पहले प्रतिबिंब से बनाता है। दो बार उलटा होने से वह सीधा है।", facts: s => fx(s, 'pair', c => { const r = M.pairImage(M.pairD(c)); return [["लेंस 1 से", cm(r.x2)], ['M', f(r.m, 2)]]; }) },
  pairRays: { text: "वस्तु के सिरे से तीन किरणें, दोनों लेंसों से होकर खींची गईं। वे पहले प्रतिबिंब पर मिलती हैं, फिर अंतिम पर दोबारा।", facts: () => [] },
};
