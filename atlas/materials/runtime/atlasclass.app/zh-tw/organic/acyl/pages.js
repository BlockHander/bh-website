// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const L = M.LADDER;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "第 10 章", title: "羧酸及其衍生物", sub: "先加成,再離去",
    body: `
      <p class="lede">醯氯、酸酐、酯與醯胺的 C=O 上都接有一個可以離去的基團。這改變了親核基的作法:它先加成,然後 C=O 回復,把那個基團推出去。</p>
      <p>圖中可以看到:甲氧根加到乙醯氯上,形成四面體中間體,然後氯離子離去。產物是酯,乙酸甲酯。</p>
      <p>本章涵蓋羧酸本身、反應性的順序、加成–消去機構、酯的製備,以及位於階梯底端的醯胺與腈。</p>`,
    cam: { target: [ST.tetra, -0.8, 0], az: 0, el: 8, dist: 34 }, lit: 'arrows', look: {}, scene: 'tetra',
    fig: "甲氧根取代氯離子",
  },
  {
    kicker: '10.1', title: "羧酸", sub: "C=O 上接著一個 OH",
    body: `
      <p class="lede">羧酸 RCO<sub>2</sub>H 的酸性遠比醇強:乙酸的 pKa 是 ${M.ACID.pKa},乙醇約為 ${M.ACID.ethanolPKa}。</p>
      <p>原因在於陰離子。在羧酸根 RCO<sub>2</sub><sup>−</sup> 中,負電荷透過共振由兩個氧平均分擔;在烷氧根中,負電荷只落在一個氧上。</p>
      <p>在 pH 7 時,超過 99% 的乙酸會解離(${(100 * M.ionized(7)).toFixed(1)}%),所以細胞裡的酸都用它們的陰離子來命名:乙酸根、丙酮酸根、乳酸根。</p>
      <p>羧酸會透過<b>兩個氫鍵</b>兩兩配對,每個 O–H 都連到另一個分子的 C=O。這就是乙酸的沸點高達 ${M.ACID.bp} °C 的原因,遠高於只看莫耳質量所預期的值。</p>`,
    cam: { target: [ST.dimer, -0.4, 0], az: 0, el: 6, dist: 24 }, lit: 'hbonds', look: {}, scene: 'dimer',
    fig: "乙酸二聚體",
  },
  {
    kicker: '10.2', title: "各種衍生物與它們的順序", sub: "離去基愈好,反應愈快",
    body: `
      <p class="lede">每一種衍生物都是 RC(=O)–Y。Y<sup>−</sup> 的鹼性愈弱,就愈容易離去,它的共軛酸的 pKa 也愈低。</p>
      <ul>
        ${L.map(l => `<li><b>${cap(l.cls)}</b>(${l.name}):以 ${l.lg} 離去;${l.acid} 的 pKa 為 ${l.pKa}。</li>`).join('\n        ')}
      </ul>
      <p>所以醯氯反應最快,醯胺最慢。反應性較高的衍生物可以直接轉變成反應性較低的,反過來則不行:醯氯與醇反應得到酯,與氨反應得到醯胺。</p>`,
    cam: { target: [ST.ladder, -0.6, 0], az: 0, el: 6, dist: 40 }, lit: 'thisone', look: {}, scene: 'ladder',
    fig: "反應性階梯",
  },
  {
    kicker: '10.3', title: "先加成,再消去", sub: "親核性醯基取代反應",
    body: `
      <p class="lede">親核基加到羰基碳上,就像對酮那樣:π 電子對移到 O 上,碳變成<b>四面體中間體</b>。</p>
      <p>酮到這裡就停了。在這裡,碳上帶有一個可以離去的基團,所以 O<sup>−</sup> 把電子對推回去,C=O 重新形成,Y<sup>−</sup> 離去:Nu 取代了 Y。</p>
      <div class="eq">${tex(String.raw`\text{RCOY} + \text{Nu}^- \to \text{RCONu} + \text{Y}^-`)}</div>
      <p>兩個步驟,兩座山丘,中間是中間體。常見的版本有:</p>
      <ul>
        <li><b>水解:</b>水得到酸;酯需要酸或鹼,醯胺則需要長時間加熱。</li>
        <li><b>皂化:</b>NaOH 把酯變成羧酸鹽與醇,且不可逆,因為酸會立刻被去質子化。</li>
        <li><b>還原:</b>LiAlH<sub>4</sub> 把酯還原成一級醇,把醯胺還原成胺。</li>
      </ul>`,
    cam: { target: [ST.tetra, -0.8, 0], az: 0, el: 8, dist: 34 }, lit: 'profile', look: {}, scene: 'tetra',
    fig: "兩個步驟,一個中間體",
  },
  {
    kicker: '10.4', title: "費雪酯化反應", sub: "酸、醇,與一個平衡",
    body: `
      <p class="lede">羧酸與醇在酸催化劑下加熱,生成酯與水。催化劑使 C=O 質子化,讓弱親核基能夠加成。</p>
      <p>每一步都是可逆的,平衡常數接近 ${M.FISCHER.K}。酸與醇各一當量時,只有約 ${(100 * M.esterYield(1)).toFixed(0)}% 的酸變成酯:</p>
      <div class="eq">${tex(String.raw`K = \frac{[\text{ester}][\text{H}_2\text{O}]}{[\text{acid}][\text{alcohol}]}`)}</div>
      <p>想得到更多,就用勒沙特列原理:使用大量過量的醇,或在水生成時把它移走。醇用 10 當量時,約有 ${(100 * M.esterYield(10)).toFixed(0)}% 變成酯。圖中假設 K 正好等於 ${M.FISCHER.K}。</p>
      <p>酯賦予水果它們的香氣。逆反應,也就是酸催化水解,是同一個機構倒著走,並加入大量的水。</p>`,
    cam: { target: [ST.fischer, -0.6, 0], az: 0, el: 6, dist: 32 }, lit: 'yield', look: {}, scene: 'fischer',
    fig: "醇愈多,酯愈多",
  },
  {
    kicker: '10.5', title: "醯胺與腈", sub: "反應性最低",
    body: `
      <p class="lede">在醯胺中,N 的孤對電子與 C=O 共用。其中一個共振式在 C 與 N 之間形成雙鍵,並使 O 帶負電。</p>
      <p>這有三個結果。C–N 鍵具有部分雙鍵性質,所以這個基團是平面的,不能自由旋轉。N 不具鹼性,因為它的電子對已被占用。而且羰基碳是所有衍生物中親電性最低的。</p>
      <p>這種穩定性正是蛋白質由醯胺鍵(肽鍵)連結在一起的原因:沒有酵素時,它們在水中能維持數年。</p>
      <p><b>腈</b> R–C≡N 的氧化態與酸相同。用酸或鹼水解會得到羧酸(經過醯胺),LiAlH<sub>4</sub> 則把它們還原成一級胺。</p>`,
    cam: { target: [ST.amide, -0.4, 0], az: 0, el: 6, dist: 22 }, lit: 'share', look: {}, scene: 'amide',
    fig: "乙醯胺的共用電子對",
  },
];

export const PLATES = {
  acyl: { text: "乙醯氯與甲氧根。甲氧根的 O(紅色)加成;Cl(藍色)離去。", facts: s => [['now', M.AE.states[Math.round(M.aeAt(M.tOf(s, 'tetra')).u)]]] },
  arrows: { text: "先是親核基的電子對進入 C,π 電子對移到 O 上;然後 O 的電子對回頭,C–Cl 電子對離開。", facts: () => [] },
  profile: { text: "沿著反應進行的自由能(示意圖):兩座山丘,中間是四面體中間體。", facts: () => [['steps', '2']] },
  dimer: { text: "兩個乙酸分子面對面相連。", facts: () => [["沸點", `${M.ACID.bp} °C`]] },
  hbonds: { text: "兩個氫鍵(紅色),每個 O–H 都連到另一個分子的 C=O。", facts: () => [["乙酸的 pKa", `${M.ACID.pKa}`]] },
  ...Object.fromEntries(L.map(l => [l.key === 'acetylchloride' ? 'chloride' : l.key, { text: `${cap(l.name)},${/^[aeiou]/.test(l.cls) ? 'an' : 'a'} ${l.cls}。它的離去基以藍色表示。`, facts: () => [["離去時成為", l.lg], [`${l.acid} pKa`, `${l.pKa}`]] }])),
  pka: { text: "各離去基共軛酸的 pKa。愈低表示鹼性愈弱,離去基愈好。", facts: () => L.map(l => [l.acid, `${l.pKa}`]) },
  thisone: { text: "左邊亮起的衍生物。", facts: s => { const { i, j, u } = M.ldAt(M.tOf(s, 'ladder')), l = L[u < 0.5 ? i : j]; return [['derivative', l.name], ['pKa', `${l.pKa}`]]; } },
  ester: { text: "乙酸乙酯,乙酸與乙醇生成的酯。", facts: () => [] },
  yield: { text: `平衡時酸轉變成酯的比例,K = ${M.FISCHER.K},對醇的當量數作圖。`, facts: s => { const n = M.nAt(M.tOf(s, 'fischer')); return [['alcohol', `${n.toFixed(1)} equivalents`], ['ester', `${(100 * M.esterYield(n)).toFixed(0)}%`]]; } },
  amide: { text: "乙醯胺:平面,C–N 具部分雙鍵性質。", facts: () => [] },
  share: { text: "N 的孤對電子(藍色)朝 O(紅色)移動,與共振同步。", facts: () => [['C–N', "部分雙鍵"]] },
};
