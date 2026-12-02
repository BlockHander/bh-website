// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const P = M.PKA, N = M.NAME;
const m = x => (x < 0 ? '−' : '') + Math.abs(x);
const ratio = (a, b) => { const x = 10 ** (P[a] - P[b]), e = 10 ** (Math.floor(Math.log10(x)) - 1); return (Math.round(x / e) * e).toLocaleString('en-US'); };   // two significant figures

export const PAGES = [
  {
    kicker: "第2章", title: "酸與鹼", sub: "質子往哪裡去,為什麼",
    body: `
      <p class="lede">大多數有機反應都是從質子的移動,或一對電子伸向某個原子開始。酸鹼化學是這兩者最簡單的例子,也是學習預測反應往哪個方向進行的地方。</p>
      <p>圖中是乙酸把質子交給氫氧根。兩條彎箭頭就說明了一切:鹼的孤對電子取走 H,而 O–H 鍵的電子留在酸的氧上,成為負電荷。</p>
      <p>本章涵蓋用彎箭頭表示的布忍斯特酸與鹼、p<i>K</i><sub>a</sub> 尺度以及如何從它判讀平衡、使酸變強的四個因素(原子、共振、誘導與軌域),以及路易斯酸與鹼。</p>`,
    cam: { target: [ST.transfer - 3.5, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'arrows', look: {}, scene: 'transfer',
    fig: "質子從酸交給鹼",
  },
  {
    kicker: '2.1', title: "布忍斯特酸與彎箭頭", sub: "給予者、接受者,以及移動的電子對",
    body: `
      <p class="lede">布忍斯特酸釋出質子 H<sup>+</sup>;布忍斯特鹼以孤對電子取走一個質子。</p>
      <div class="eq">${tex(String.raw`\mathrm{CH_3COOH + OH^- \rightleftharpoons CH_3COO^- + H_2O}`)}</div>
      <p>酸變成它的<b>共軛鹼</b>(乙酸根),鹼變成它的<b>共軛酸</b>(水)。每次質子轉移都用兩條彎箭頭表示:</p>
      <ol>
        <li>從鹼上的孤對電子指向被取走的 H;</li>
        <li>從 H–A 鍵指向 A,A 保留兩個電子。</li>
      </ol>
      <p>箭頭的尾端永遠在電子上,是孤對電子或鍵,絕不在原子或質子上。箭頭的頭指向電子對的去處。之後要數電荷:留住電子對的那個氧現在有三對孤對電子與一個鍵,形式電荷為 −1。</p>
      <p>有機分子在許多位置上都是酸與鹼。羰基的氧、烯的 π 鍵,甚至羰基旁邊的 C–H,在適當的條件下都能取得或釋出質子。箭頭每次的用法都一樣。</p>`,
    cam: { target: [ST.transfer - 3.5, 0, 0], az: 0, el: 8, dist: 27 }, lit: 'base', look: {}, scene: 'transfer',
    fig: "乙酸與氫氧根",
  },
  {
    kicker: '2.2', title: "pKa 與平衡的方向", sub: "往下坡走,朝向較弱的酸",
    body: `
      <p class="lede">酸愈強,愈容易釋出質子,它的 p<i>K</i><sub>a</sub> 就愈低:</p>
      <div class="eq">${tex(String.raw`K_a = \frac{[\mathrm{H_3O^+}][\mathrm{A^-}]}{[\mathrm{HA}]}, \qquad \mathrm{p}K_a = -\log K_a`)}</div>
      <p>p<i>K</i><sub>a</sub> 差一個單位就是十倍。乙酸(${P.acetic})比乙醇(${P.ethanol})強約 10<sup>${Math.round(P.ethanol - P.acetic)}</sup> 倍;圖中的階梯從 HCl(${m(P.HCl)})到甲烷(約 ${P.CH4})。</p>
      <p>每個酸鹼反應的兩邊各有一個酸。平衡偏向有<b>較弱的酸</b>(p<i>K</i><sub>a</sub> 較高)的那一邊,而且</p>
      <div class="eq">${tex(String.raw`K_{eq} = 10^{\,\mathrm{p}K_a(\text{right}) - \mathrm{p}K_a(\text{left})}`)}</div>
      <p>乙酸與氫氧根:${tex.inline(String.raw`K = 10^{${P.water} - ${P.acetic}} = 10^{${M.logK('acetic', 'water').toFixed(2)}}`)},基本上反應完全。醯胺離子(NH<sub>2</sub><sup>−</sup>,來自 NH<sub>3</sub>,${P.NH3})可以取走乙炔的質子(${P.ethyne});氫氧根則不行,因為水(${P.water})比乙炔是更強的酸。</p>
      <p>同一條規則也說明,較強的鹼在有較強的酸的那一邊:弱酸的共軛鹼是強鹼。</p>`,
    cam: { target: [ST.scale + 1.5, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'pair', look: {}, scene: 'scale',
    fig: "pKa 階梯",
  },
  {
    kicker: '2.3', title: "帶有電荷的原子", sub: "橫向看電負度,縱向看大小",
    body: `
      <p class="lede">要判斷一個酸,就看它的共軛鹼:A<sup>−</sup> 愈穩定,HA 就愈強。首先要看的是帶有負電荷的原子。</p>
      <p><b>橫向(同一週期)</b>由電負度決定。電負度較大的原子較能留住負電荷:</p>
      <table class="data"><tr><th></th>${M.ROW.map(r => `<th>${N[r.k]}</th>`).join('')}</tr><tr><td>p<i>K</i><sub>a</sub></td>${M.ROW.map(r => `<td>${m(P[r.k])}</td>`).join('')}</tr><tr><td>該原子的電負度</td>${M.ROW.map(r => `<td>${r.EN}</td>`).join('')}</tr></table>
      <p><b>縱向(同一族)</b>由大小決定,而且勝過電負度。較大的離子把電荷分散在更大的體積上:</p>
      <table class="data"><tr><th></th>${M.GROUP.map(r => `<th>${N[r.k]}</th>`).join('')}</tr><tr><td>p<i>K</i><sub>a</sub></td>${M.GROUP.map(r => `<td>${m(P[r.k])}</td>`).join('')}</tr><tr><td>A<sup>−</sup> 的半徑(pm)</td>${M.GROUP.map(r => `<td>${r.r}</td>`).join('')}</tr></table>
      <p>氟是電負度最大的原子,然而 HF(${P.HF})卻是氫鹵酸中最弱的:F<sup>−</sup> 很小,電荷很集中。O 與 S 也是如此:硫醇(RSH,p<i>K</i><sub>a</sub> 接近 10)比醇是更強的酸。</p>
      <p>四個因素依重要性排序的記憶口訣:<b>A</b>tom(原子)、<b>R</b>esonance(共振)、<b>I</b>nduction(誘導)、<b>O</b>rbital(軌域)(ARIO)。</p>`,
    cam: { target: [ST.ario + 0.3, 1.6, 0], az: 0, el: 4, dist: 36 }, lit: 'this', look: {}, scene: 'ario',
    fig: "第 2 週期與第 17 族的 pKa",
  },
  {
    kicker: '2.4', title: "共振", sub: "電荷分攤,負擔就減輕",
    body: `
      <p class="lede">乙醇、苯酚與乙酸都從 O–H 失去質子。它們的 p<i>K</i><sub>a</sub> 分別是 ${P.ethanol}、${P.phenol} 與 ${P.acetic}:相差超過 ${Math.floor(P.ethanol - P.acetic)} 個數量級,僅僅來自共振。</p>
      <ul>
        <li><b>乙氧根</b> CH<sub>3</sub>CH<sub>2</sub>O<sup>−</sup>:氧旁邊沒有 π 系統。電荷停留在一個原子上。</li>
        <li><b>酚氧根</b> C<sub>6</sub>H<sub>5</sub>O<sup>−</sup>:氧的孤對電子推向環。共振使電荷分布在氧、兩個鄰位碳與對位碳上。</li>
        <li><b>乙酸根</b>:電荷由兩個氧平均共享(1.3)。氧比碳更能留住負電荷,所以這種分攤比酚氧根的更有價值。</li>
      </ul>
      <p>分攤電荷的原子愈多、電負度愈大,鹼就愈穩定,酸就愈強。乙酸比苯酚強約 ${ratio('phenol', 'acetic')} 倍,苯酚比乙醇強約 ${ratio('ethanol', 'phenol')} 倍。</p>
      <p>共振使羧酸成為有機化學中的酸,也使羰基旁邊的 C–H(丙酮中 p<i>K</i><sub>a</sub> 約 ${P.acetone})有酸性:它的共軛鹼把電荷放在氧上(第 11 章)。</p>`,
    cam: { target: [ST.reso, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'q2', look: {}, scene: 'reso',
    fig: "乙氧根、酚氧根與乙酸根",
  },
  {
    kicker: '2.5', title: "誘導與軌域", sub: "沿著鍵拉電子;s 性質",
    body: `
      <p class="lede">附近的電負性原子會沿著 σ 鍵把電子密度拉向自己。這種拉力稱為<b>誘導效應</b>,會讓共軛鹼的負電荷散布得更開一些。</p>
      <table class="data"><tr><th>酸</th><th>p<i>K</i><sub>a</sub></th></tr>${M.INDUCT.map(I => `<tr><td>${N[I.k]}</td><td>${P[I.k]}</td></tr>`).join('')}</table>
      <p>每多一個氯,酸就變得更強:三氯乙酸比乙酸強約 ${ratio('acetic', 'cl3acetic')} 倍。誘導效應隨距離迅速減弱;距離三、四個碳遠的氯幾乎沒有影響。</p>
      <p><b>軌域。</b>當電荷在碳上時,重要的是容納孤對電子的軌域。sp 軌域有 50% 的 s 性質,比 sp²(33%)或 sp³(25%)更靠近原子核:</p>
      <table class="data"><tr><th>酸</th><th>陰離子的軌域</th><th>p<i>K</i><sub>a</sub></th></tr>${M.ORBITAL.map(o => `<tr><td>${N[o.k]}</td><td>${o.hyb}(${o.s}% s)</td><td>約 ${P[o.k]}</td></tr>`).join('')}</table>
      <p>這就是為什麼末端炔的 H 可以被醯胺離子 NH<sub>2</sub><sup>−</sup> 移除,而烯的 H 不行(第 6 章)。</p>`,
    cam: { target: [ST.induct, -0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'pull', look: {}, scene: 'induct',
    fig: "氯拉扯乙酸",
  },
  {
    kicker: '2.6', title: "路易斯酸與鹼", sub: "電子對,完全不涉及質子",
    body: `
      <p class="lede"><b>路易斯鹼</b>提供一對電子;<b>路易斯酸</b>接受一對電子。每個布忍斯特鹼都是路易斯鹼,而 H<sup>+</sup> 只是眾多路易斯酸之一。</p>
      <p>三氟化硼 BF<sub>3</sub> 的硼只有六個價電子,並有一個空的 p 軌域。氨的孤對電子填入其中,形成 B–N 鍵:硼從平面三角形變成四面體,形式電荷為 B −1 與 N +1。</p>
      <p>一再出現的路易斯酸:</p>
      <ul>
        <li>BF<sub>3</sub>、AlCl<sub>3</sub> 與 FeBr<sub>3</sub>,它們活化鹵素與醯氯,以進行芳香取代(第 8 章);</li>
        <li>金屬離子,例如格任亞試劑中的 Mg<sup>2+</sup> 與 Li<sup>+</sup>,它們會與羰基氧配位;</li>
        <li><b>碳陽離子</b>,有三個鍵與一個空 p 軌域的碳(第 5 與 6 章)。</li>
      </ul>
      <p>用反應機構的語言來說,路易斯鹼就是<b>親核基</b>(「愛原子核」,富含電子),路易斯酸就是<b>親電子劑</b>(缺電子)。本書中幾乎每個極性反應,都是一個親核基攻擊一個親電子劑,用一條從親核基的電子對指向親電子劑的彎箭頭表示。</p>`,
    cam: { target: [ST.lewis, 0.4, 0], az: 0, el: 8, dist: 20 }, lit: 'lp', look: {}, scene: 'lewis',
    fig: "BF₃ 接收氨的孤對電子",
  },
];

export const PLATES = {
  acid: { text: "乙酸,CH₃COOH。它的 O–H 氫是有酸性的那個:共軛鹼乙酸根把電荷分給兩個氧。", facts: () => [['pKa', `${P.acetic}`]] },
  base: { text: "氫氧根,HO⁻:帶負電的氧上的孤對電子,伸向質子。", facts: () => [["它的共軛酸", `水,pKa ${P.water}`]] },
  charge: { text: "負電荷:轉移前在氫氧根上,轉移後在乙酸根的氧上。", facts: s => [['on', M.xferU(M.tOf(s, 'transfer')).hop > 0.5 ? "乙酸根的 O" : "氫氧根的 O"]] },
  arrows: { text: "箭頭 1:從氫氧根的孤對電子指向 H。箭頭 2:從 O–H 鍵指向酸的氧,氧保留這對電子。", facts: () => [['arrows', '2'], ["形成的鍵", "水中的 O–H"], ["斷裂的鍵", "酸中的 O–H"]] },
  ladder: { text: "依 pKa 排列的酸。愈低愈強。共軛鹼則相反:階梯上位置高的酸,它的鹼是強鹼。", facts: () => M.LADDER.map(k => [N[k], m(P[k])]) },
  pair: { text: "方程式兩邊各自的酸。箭頭從較強的酸指向較弱的酸:平衡進行的方向。", facts: s => { const p = M.pairNow(M.tOf(s, 'scale')); return [["左邊的酸", `${N[p.left]}, ${m(P[p.left])}`], ["右邊的酸", `${N[p.right]}, ${m(P[p.right])}`], ["log K", m(+M.logK(p.left, p.right).toFixed(2))]]; } },
  bars: { text: "第 2 週期(C、N、O、F)與第 17 族(F、Cl、Br、I)簡單氫化物的 pKa。", facts: () => M.ARIO.map(a => [N[a.k], m(P[a.k])]) },
  this: { text: "亮起的酸,以及依大小畫出的共軛鹼。沿第 17 族往下,陰離子變大,電荷散開,酸變強。", facts: s => { const a = M.arioNow(M.tOf(s, 'ario')); return [['acid', N[a.k]], ["共軛鹼", a.base], ['pKa', m(P[a.k])]]; } },
  ethoxide: { text: "乙氧根:電荷在一個氧上,無處可去。", facts: () => [["乙醇的 pKa", `${P.ethanol}`]] },
  phenoxide: { text: "酚氧根:電荷從氧散布到環的鄰位與對位碳上。", facts: () => [["苯酚的 pKa", `${P.phenol}`]] },
  acetate: { text: "乙酸根:電荷由兩個氧平均共享。", facts: () => [["乙酸的 pKa", `${P.acetic}`]] },
  q0: { text: "乙氧根的電荷,全在氧上。", facts: () => [["分攤的原子數", '1']] },
  q1: { text: "酚氧根的電荷:在共振結構中位於氧與環上三個碳(鄰位、鄰位、對位)。", facts: () => [["分攤的原子數", '4']] },
  q2: { text: "乙酸根的電荷:每個氧各一半。", facts: () => [["分攤的原子數", "2,兩個都是 O"]] },
  chloro: { text: "乙酸,在緊鄰羧基的碳上有 0 到 3 個氯。", facts: s => { const I = M.indNow(M.tOf(s, 'induct')); return [['acid', N[I.k]], ['pKa', `${P[I.k]}`]]; } },
  pull: { text: "每個 C–Cl 鍵都偏向氯極化。這種拉力沿著 σ 鍵傳遞,從羧酸根拉走電子密度,使它的電荷穩定下來。", facts: s => [['chlorines', `${M.indNow(M.tOf(s, 'induct')).n}`]] },
  pka: { text: "有 0、1、2 與 3 個氯時的 pKa。", facts: () => M.INDUCT.map(I => [N[I.k], `${P[I.k]}`]) },
  adduct: { text: "三氟化硼與氨,B–N 鍵形成前與形成後。硼從平面變成四面體。", facts: () => [["反應前的 B", "6 個價電子,sp²"], ["反應後的 B", "sp³,形式電荷 −1"], ["反應後的 N", "四個鍵,形式電荷 +1"]] },
  lp: { text: "氮的孤對電子,即路易斯鹼的電子。彎箭頭把它帶入硼的空 p 軌域。", facts: () => [['donor', "N(路易斯鹼,親核基)"], ['acceptor', "B(路易斯酸,親電子劑)"]] },
};
