// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const dH = k => M.HYDRO.find(h => h.key === k).dH;

export const PAGES = [
  {
    kicker: "第 6 章", title: "烯類與炔類", sub: "在 π 鍵上進行加成",
    body: `
      <p class="lede">C=C 雙鍵是一個 σ 鍵加一個 π 鍵,π 電子位於平面的上方與下方,暴露在外。親電子劑,也就是想要電子的東西,會攻擊它們。π 鍵斷開,形成兩個新的 σ 鍵:這就是<b>加成</b>。</p>
      <p>圖中是 HBr 加到丙烯上。H 去一個碳,Br 去另一個碳,而誰去哪裡並不是隨機的。</p>
      <p>本章涵蓋烯類有多穩定、加成 HX 與水(以及 H 為什麼去那個位置)、加成鹵素、從同一面進行的加成、雙鍵的斷裂,以及炔類的三鍵。</p>`,
    cam: { target: [ST.hbr, -0.6, 0], az: 0, el: 24, dist: 34 }, lit: 'arrows', look: {}, scene: 'hbr',
    fig: "HBr 加到丙烯上",
  },
  {
    kicker: '6.1', title: "烯類的穩定性", sub: "氫化熱",
    body: `
      <p class="lede">在 C=C 上加成 H<sub>2</sub> 會放出熱。凡是氫化成同一種烷的烯類,最後的能量都相同,所以放出的熱可以比較這些烯類原本有多穩定:<b>放熱愈少,愈穩定</b>。</p>
      <p>各長條,單位 kJ/mol:乙烯 ${dH('ethene')},丙烯 ${dH('propene')},cis-2-丁烯 ${dH('cisbutene')},trans-2-丁烯 ${dH('transbutene')},三取代烯 ${dH('trisub')},四取代烯 ${dH('tetrasub')}。</p>
      <p><b>C=C 上的烷基愈多,愈穩定。</b>烷基會把電子密度供給 sp² 碳(超共軛),而且 sp²–sp³ 鍵比 sp³–sp³ 鍵更強。</p>
      <p><b>trans 勝過 cis</b>,以 2-丁烯來說約差 ${M.cisTrans()} kJ/mol:在 cis 異構物中,兩個甲基在同一側互相擁擠。</p>
      <p>依雙鍵上烷基的數目來算,順序是</p>
      <div class="eq">${tex(String.raw`\text{tetra} > \text{tri} > \text{di} > \text{mono} > \text{unsubstituted}`)}</div>`,
    cam: { target: [ST.heat, -0.4, 0], az: 0, el: 6, dist: 34 }, lit: 'this', look: {}, scene: 'heat',
    fig: "氫化熱",
  },
  {
    kicker: '6.2', title: "加成 HX", sub: "馬可尼可夫規則",
    body: `
      <p class="lede">HBr、HCl 與 HI 分兩步加成。π 電子取走 H<sup>+</sup>,留下碳陽離子;然後鹵離子與它鍵結。</p>
      <p><b>馬可尼可夫規則。</b>H 加到原本已有較多 H 的烯碳上,所以鹵素最後落在取代程度較高的碳上。丙烯得到 2-溴丙烷,不是 1-溴丙烷。</p>
      <p><b>原因。</b>把 H 加到 CH<sub>2</sub> 端,留下的是<b>二級</b>碳陽離子;加到中間的碳,留下的則是<b>一級</b>碳陽離子。二級陽離子較穩定,依哈蒙德假說,生成它的那一步能障較低(能量曲線:黑色,對照藍色)。</p>
      <p>現代的說法是:親電子劑加成的方向,會形成較穩定的碳陽離子。</p>
      <p>這裡和 SN1 一樣會發生<b>重排</b>:如果氫負離子或甲基的轉移使第一個陽離子變成更穩定的陽離子,部分產物就來自轉移後的陽離子。</p>
      <p><b>例外。</b>HBr 加上過氧化物時,以自由基鏈反應往另一個方向加成(反馬可尼可夫),因為在那裡是 Br 原子先加上去。</p>`,
    cam: { target: [ST.hbr, -0.8, 0], az: 0, el: 24, dist: 34 }, lit: 'paths', look: {}, scene: 'hbr',
    fig: "HBr 的馬可尼可夫加成",
  },
  {
    kicker: '6.3', title: "加水", sub: "通往醇的三條路徑",
    body: `
      <p class="lede">烯加水生成醇,有三條標準路徑,差別在於 OH 最後在哪裡,以及碳骨架能不能重排。</p>
      <ul>
        <li><b>酸催化水合</b>(H<sub>2</sub>O、H<sub>2</sub>SO<sub>4</sub>):經過碳陽離子,所以符合馬可尼可夫規則,而且可能發生重排。</li>
        <li><b>羥汞化–脫汞反應</b>(Hg(OAc)<sub>2</sub>、H<sub>2</sub>O,然後 NaBH<sub>4</sub>):形成橋式的汞鎓離子,而不是自由的碳陽離子。符合馬可尼可夫規則,不發生重排。</li>
        <li><b>硼氫化–氧化反應</b>(BH<sub>3</sub>,然後 H<sub>2</sub>O<sub>2</sub>、NaOH):B 與 H 從同一面一起加上去(<b>順式</b>),B 加到位阻較小的碳上。氧化後 OH 取代 B 的位置,幾何構形不變:<b>反馬可尼可夫</b>。</li>
      </ul>
      <p>從丙烯出發,前兩者得到 propan-2-ol,硼氫化得到 propan-1-ol。</p>`,
    cam: { target: [ST.hyd, 0, 0], az: 0, el: 6, dist: 37 }, lit: 'routes', look: {}, scene: 'hyd',
    fig: "是否符合馬可尼可夫規則",
  },
  {
    kicker: '6.4', title: "加成鹵素", sub: "溴鎓離子與反式加成",
    body: `
      <p class="lede">Br<sub>2</sub> 與 Cl<sub>2</sub> 加到 C=C 上,得到 1,2-二鹵化物。Br<sub>2</sub> 靠近時,π 電子推向它,一個 Br 鍵結,另一個以 Br<sup>−</sup> 離去。</p>
      <p>鍵結的那個溴橋接在兩個碳上:這是三員環的<b>溴鎓離子</b>,不是開放的碳陽離子。它蓋住原本雙鍵的一面。</p>
      <p>接著溴離子從<b>另一面</b>攻擊其中一個碳,就像 SN2 那樣,把環打開。兩個 Br 最後在相反的面上:<b>反式加成</b>。環己烯只得到 trans-1,2-二溴環己烷。</p>
      <p><b>在水中</b>,大量過量的溶劑會取代溴離子來打開溴鎓離子:生成<b>鹵代醇</b>,Br 與 OH 為反式,OH 在取代程度較高的碳上(那個碳帶有較多正電荷)。</p>`,
    cam: { target: [ST.br2, 1.0, 0], az: 24, el: 14, dist: 31 }, lit: 'ethylene', look: {}, scene: 'br2',
    fig: "Br₂ 的反式加成",
  },
  {
    kicker: '6.5', title: "順式加成與斷裂", sub: "氫化、環氧化物、二醇、臭氧分解",
    body: `
      <p class="lede">有些試劑會從同一面送上兩個新基團:<b>順式加成</b>。</p>
      <ul>
        <li><b>氫化</b>(H<sub>2</sub> 配 Pd、Pt 或 Ni)。金屬在表面把 H<sub>2</sub> 分裂成 H 原子;烯平貼在金屬上,從下方取走兩個 H。</li>
        <li><b>環氧化</b>(過氧酸,例如 mCPBA):在 C=C 上加一個 O,形成三員環。用水與酸打開環氧化物,得到反式二醇。</li>
        <li><b>二羥基化</b>(OsO<sub>4</sub>,然後 NaHSO<sub>3</sub>):兩個 OH 以順式加上,經過環狀鋨酸酯。</li>
      </ul>
      <p><b>臭氧分解</b>會把雙鍵完全切斷。O<sub>3</sub>,再加溫和的還原劑(Zn 或 (CH<sub>3</sub>)<sub>2</sub>S),把每個烯碳變成 C=O:2-甲基-2-丁烯得到丙酮與乙醛。把羰基碎片倒推回去,就知道雙鍵原本在哪裡。</p>`,
    cam: { target: [ST.h2, 0.6, 0], az: 20, el: 16, dist: 28 }, lit: 'metal', look: {}, scene: 'h2',
    fig: "金屬表面上的氫化",
  },
  {
    kicker: '6.6', title: "炔類", sub: "兩個 π 鍵,以及一個酸性的 H",
    body: `
      <p class="lede">C≡C 三鍵是一個 σ 鍵與兩個 π 鍵,兩個碳都是 sp 混成且呈直線。炔類能進行烯類的大部分加成,而且常常加成兩次。</p>
      <p><b>還原,停在一半。</b>H<sub>2</sub> 配<b>林德拉催化劑</b>(以鉛與喹啉毒化的 Pd)加上一個 H<sub>2</sub>,為順式:得到 <b>cis</b> 烯。<b>液態氨中的鈉</b>依序加上一個電子、一個質子、一個電子、一個質子;中間體穩定時基團彼此遠離:得到 <b>trans</b> 烯。普通的 Pd 與 H<sub>2</sub> 則一路走到烷。</p>
      <p><b>水合</b>(H<sub>2</sub>O、H<sub>2</sub>SO<sub>4</sub>、HgSO<sub>4</sub>)得到烯醇,再變成酮;末端炔得到甲基酮。</p>
      <p><b>末端炔是酸。</b>≡C–H 的 pKa 約為 ${M.ALKYNE.pKa.ethyne},而烯的 C–H 為 ${M.ALKYNE.pKa.ethene}:容納電子對的 sp 軌域有一半是 s 性質,靠近原子核。NaNH<sub>2</sub>(氨的 pKa 為 ${M.ALKYNE.pKa.ammonia})能把它移除,所得的炔負離子是親核基,能以 SN2 與一級鹵烷形成新的 C–C 鍵。</p>`,
    cam: { target: [ST.alkyne, 0, 0], az: 0, el: 6, dist: 37 }, lit: 'reduce', look: {}, scene: 'alkyne',
    fig: "炔還原成 cis 或 trans 烯",
  },
];

const hbrU = s => M.hbrAt(M.tOf(s, 'hbr')).u;
export const PLATES = {
  bars: { text: "H₂ 加到各個烯時放出的熱。最後都成為烷,所以放熱愈少,表示該烯一開始的能量愈低:愈穩定。", facts: () => M.HYDRO.filter((_, k) => k % 2 === 0).map(h => [h.name, `${h.dH} kJ/mol`]) },
  this: { text: "上方顯示的烯,以及它的氫化熱。", facts: s => { const k = M.heatAt(M.tOf(s, 'heat')).i; return [['alkene', M.HYDRO[k].name], ['ΔH', `${M.HYDRO[k].dH} kJ/mol`]]; } },
  ...Object.fromEntries(M.HYDRO.map(h => [h.key, { text: `${h.name[0].toUpperCase() + h.name.slice(1)}，雙鍵上的烷基數（碳為紅色）：${h.subs}。`, facts: () => [["氫化熱", `${h.dH} kJ/mol`]] }])),
  hbr: { text: "丙烯與 HBr。H(紅色)加到 CH₂ 端;Br(藍色)落在中間的碳上。", facts: s => [['now', M.HBR.states[Math.round(hbrU(s))]], ['product', '2-bromopropane']] },
  cation: { text: "二級碳陽離子與它的空 p 軌域。兩個烷基使它穩定。", facts: () => [['type', "二級(2°)"]] },
  arrows: { text: "第一條箭頭:π 電子對從 HBr 取走質子。第二條:溴離子的電子對與陽離子鍵結。", facts: () => [['steps', '2']] },
  paths: { text: "兩條可能路徑的能量:經過二級陽離子(黑色)或一級陽離子(藍色)。較低的路徑勝出。", facts: () => [["較快的路徑", "經由 2° 陽離子"]] },
  alkene: { text: "丙烯:雙鍵(藍色)是水加成的位置。", facts: () => [] },
  markov: { text: "Propan-2-ol:OH 在取代程度較高的碳上。來自酸催化水合或羥汞化。", facts: () => [['rule', "馬可尼可夫"]] },
  boron: { text: "Propan-1-ol:OH 在末端的碳上。來自硼氫化–氧化反應。", facts: () => [['rule', 'non-Markovnikov'], ['stereo', 'syn']] },
  routes: { text: "哪條路徑生成哪種醇。箭頭指出上面所說的那條路徑。", facts: s => { const k = M.hydAt(M.tOf(s, 'hyd')).i, h = M.HYDRATION[k]; return [['route', h.name], ['reagents', h.reagent], ['rearranges', h.rearranges ? 'can' : 'no']]; } },
  ethylene: { text: "乙烯與 Br₂。第一個 Br(紅色)橋接兩個碳;第二個以溴離子(藍色)離去,再從下方回來。", facts: s => [['now', M.BR2.states[Math.round(M.br2At(M.tOf(s, 'br2')).u)]]] },
  attack: { text: "溴離子從與橋接 Br 相反的面攻擊一個碳,把環打開。", facts: () => [['addition', 'anti']] },
  metal: { text: "催化劑的表面,上面有從 H₂ 分裂出來的 H 原子。", facts: () => [['metals', "Pd、Pt、Ni"]] },
  ethane: { text: "乙烯平貼上去,從金屬那一側取走兩個 H(紅色),成為乙烷離開。", facts: s => [['now', M.H2.states[Math.round(M.h2At(M.tOf(s, 'h2')).u)]], ['addition', 'syn']] },
  yne: { text: "2-丁炔。兩個 sp 碳(紅色)與它們的鄰居位於同一直線上。", facts: () => [['bonds', "1 σ + 2 π"]] },
  lindlar: { text: "cis-2-丁烯,由 H₂ 配林德拉催化劑生成:兩個 H 從同一面加上。", facts: () => [['E/Z', 'Z']] },
  dissolving: { text: "trans-2-丁烯,由液態氨中的鈉生成。", facts: () => [['E/Z', 'E']] },
  reduce: { text: "同一個炔的兩種還原,分別得到 cis 與 trans 烯。", facts: () => [] },
};
