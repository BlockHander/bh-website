// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const [CY, AC] = M.ENOL;
// by position in M.PKA (0 2,4-pentanedione, 1 ethyl acetoacetate, 2 diethyl malonate, 3 acetaldehyde, 4 acetone,
// 5 ethyl acetate), not by name: the names are translated on the localized pages
const pk = i => M.PKA[i].pKa;
const B = M.BASES;

export const PAGES = [
  {
    kicker: "第 11 章", title: "烯醇與烯醇鹽", sub: "緊鄰 C=O 的碳",
    body: `
      <p class="lede">到目前為止,羰基碳一直是攻擊的目標。本章談的是它的鄰居,<b>α 碳</b>:那裡的 H 有微弱的酸性,把它移除就使 α 碳變成親核基。</p>
      <p>圖中是最有名的結果,羥醛反應:一個乙醛以它的烯醇鹽形式加到另一個乙醛上。兩個小分子變成一個較大的分子,並生成新的 C–C 鍵。</p>
      <p>本章涵蓋烯醇、α 氫的酸性、烷基化、羥醛反應,以及克萊森縮合與它所生成的 1,3-二羰基化合物。</p>`,
    cam: { target: [ST.aldol, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'aldol', look: {}, scene: 'aldol',
    fig: "兩個醛變成一個",
  },
  {
    kicker: '11.1', title: "酮–烯醇互變異構", sub: "一個 H 移動,C=O 變成 C=C",
    body: `
      <p class="lede">帶有 α 氫的羰基化合物與它的<b>烯醇</b>處於平衡:H 移到氧上,C=O 變成帶有 OH 的 C=C。</p>
      <p>這兩種形式是<b>互變異構物</b>,是能快速互相轉換的構造異構物。它們不是共振式:有一個原子真的移動了。酸或鹼可以催化這個變化。</p>
      <p>對簡單的酮來說,酮式遠遠占優勢:環己酮只有約 ${CY.pct}% 是烯醇式。1,3-二羰基化合物則不同:2,4-戊二酮有 ${AC.pct}% 是烯醇式,因為 C=C 與另一個 C=O 共軛,而且 OH 的氫與它形成氫鍵。</p>
      <p>即使只有微量的烯醇也很重要,因為烯醇的 C=C 富含電子:它會在 α 碳上與親電子劑反應。酸催化的 α-鹵化(Br<sub>2</sub> 在乙酸中)就是這樣進行的。</p>`,
    cam: { target: [ST.taut, 0.2, 0], az: 0, el: 6, dist: 26 }, lit: 'shift', look: {}, scene: 'taut',
    fig: "丙酮與它的烯醇",
  },
  {
    kicker: '11.2', title: "α 氫的酸性", sub: "烯醇鹽離子",
    body: `
      <p class="lede">移除 α 氫會得到<b>烯醇鹽</b>。它的負電荷透過共振由 α 碳與氧共享,這就是那個 C–H 會有酸性的原因。</p>
      <p>乙醛的 α 氫 pKa 約為 ${pk(3)},丙酮的是 ${pk(4)},酯的約為 ${pk(5)}。夾在兩個 C=O 之間的 H 酸性強得多:2,4-戊二酮 ${pk(0)},乙醯乙酸乙酯 ${pk(1)},丙二酸二乙酯 ${pk(2)}。在那裡,電荷分散在兩個氧上。</p>
      <p>該用哪種鹼?氫氧根(水,pKa ${B.water})或乙氧根(乙醇,${B.ethanol})只能從簡單的酮生成少量烯醇鹽。二異丙基胺基鋰 <b>LDA</b>,其共軛酸的 pKa 為 ${B.diisopropylamine},能把它完全移除:</p>
      <div class="eq">${tex(String.raw`K = 10^{\,\text{p}K_a(\text{base's acid}) - \text{p}K_a(\text{C–H})}`)}</div>`,
    cam: { target: [ST.acid, -1.4, 0], az: 0, el: 6, dist: 44 }, lit: 'thisone', look: {}, scene: 'acid',
    fig: "α H 的酸性有多強?",
  },
  {
    kicker: '11.3', title: "烯醇鹽的烷基化", sub: "以 SN2 形成新的 C–C 鍵",
    body: `
      <p class="lede">烯醇鹽有兩個親核性的末端,C 與 O。遇到鹵烷時,它幾乎總是以碳鍵結,進行 SN2 反應。</p>
      <p>一般的做法:在 THF 中用 LDA 完全生成烯醇鹽,再加甲基或一級鹵烷。二級與三級鹵烷會失敗,如同任何 SN2:烯醇鹽是強鹼,會改為進行消去。</p>
      <p>對不對稱的酮,LDA 移除取代程度較低、位阻較小那一側的 H 最快。</p>
      <p>在鹼性條件下,鹵素會一次又一次加到 α 碳上,因為每加一個鹵素,下一個 H 的酸性就更強。甲基酮與過量的鹵素和 NaOH 反應會一路進行到底:<b>鹵仿反應</b>得到羧酸鹽與 CHX<sub>3</sub>。</p>`,
    cam: { target: [ST.acid - 5.6, 0.6, 0], az: 0, el: 6, dist: 18 }, lit: 'ends', look: {}, scene: 'acid',
    fig: "烯醇鹽的兩個末端",
  },
  {
    kicker: '11.4', title: "羥醛反應", sub: "烯醇鹽加到羰基上",
    body: `
      <p class="lede">加入少許鹼,一部分醛會變成它的烯醇鹽,而烯醇鹽加到仍是醛的分子的 C=O 上。產物的 β 碳上有一個 OH:是 β-羥基醛,或稱<b>羥醛</b>。</p>
      <p>乙醛得到 3-羥基丁醛。新的鍵把一個分子的 α 碳與另一個分子的羰基碳連起來。</p>
      <p>加成是可逆的。對大多數醛來說,羥醛產物占優勢;對大多數酮來說,原本的酮占優勢,因為酮的 C=O 比較擁擠。</p>
      <p>用酸或鹼加熱會脫去水,得到 α,β-不飽和羰基化合物,這裡是 2-丁烯醛。它的 C=C 與 C=O 共軛,所以脫水甚至能把不利的羥醛反應往前拉。羥醛加成再加脫水就是<b>羥醛縮合</b>。</p>`,
    cam: { target: [ST.aldol, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'aldol', look: {}, scene: 'aldol',
    fig: "先羥醛加成,再脫水",
  },
  {
    kicker: '11.5', title: "克萊森縮合", sub: "與 1,3-二羰基化合物",
    body: `
      <p class="lede">酯版本的羥醛反應:酯的烯醇鹽加到第二個酯的 C=O 上,四面體中間體排出烷氧根。兩個乙酸乙酯與乙氧化鈉得到<b>乙醯乙酸乙酯</b>,一種 β-酮酯。</p>
      <p>產物的 CH<sub>2</sub> 夾在兩個 C=O 之間(pKa ${pk(1)}),所以乙氧根(乙醇,${B.ethanol})幾乎能把那個 H 完全移除。最後這一步把整個平衡往前拉;酸處理則使中性產物復原。</p>
      <p>那個酸性的 CH<sub>2</sub> 使 1,3-二羰基化合物很有用。在<b>乙醯乙酸酯合成</b>中,乙氧根生成烯醇鹽,鹵烷加到 C 上,然後水解並加熱失去 CO<sub>2</sub>:得到甲基酮。<b>丙二酸酯合成</b>從丙二酸二乙酯出發做同樣的事,得到羧酸。</p>`,
    cam: { target: [ST.claisen, 0, 0], az: 0, el: 6, dist: 24 }, lit: 'spread', look: {}, scene: 'claisen',
    fig: "乙醯乙酸乙酯",
  },
];

export const PLATES = {
  acetone: { text: "丙酮變成它的烯醇,再變回來。", facts: s => [['now', M.TA.states[M.taAt(M.tOf(s, 'taut')) < 0.5 ? 0 : 1]]] },
  shift: { text: "H(紅色)從 α 碳(藍色)移到氧上。", facts: () => M.ENOL.map(e => [e.name, `${e.pct}% 烯醇式`]) },
  enolate: { text: "丙酮的烯醇鹽,CH₂=C(O⁻)CH₃。", facts: () => [["丙酮 α-H 的 pKa", `${pk(4)}`]] },
  ends: { text: "它的電荷由 α 碳(紅色)與氧(藍色)共享。", facts: () => [["在此烷基化", 'carbon']] },
  pkas: { text: "六種化合物中酸性最強的 α 氫的 pKa。", facts: () => M.PKA.map(p => [p.name, `${p.pKa}`]) },
  thisone: { text: "上方所指的化合物。", facts: s => { const { i, j, u } = M.pkAt(M.tOf(s, 'acid')), p = M.PKA[u < 0.5 ? i : j]; return [['compound', p.name], ['pKa', `${p.pKa}`]]; } },
  bases: { text: "各個鹼的共軛酸的 pKa。鹼只能把線以下的化合物的 H 完全移除。", facts: () => [['ethanol', `${B.ethanol}`], ['diisopropylamine', `${B.diisopropylamine}`]] },
  donor: { text: "乙醛作為親核基:它的 α 碳(紅色)。", facts: () => [["α-H pKa", `${pk(3)}`]] },
  acceptor: { text: "乙醛作為親電子劑:它的羰基碳(藍色)。", facts: () => [] },
  aldol: { text: "3-羥基丁醛:新的 C–C 鍵把紅色與藍色連起來。", facts: () => [['type', "β-羥基醛"]] },
  enal: { text: "2-丁烯醛,由羥醛產物失去水而得。", facts: () => [['type', "α,β-不飽和醛"]] },
  ketoester: { text: "乙醯乙酸乙酯,由克萊森縮合製得。它的兩個酸性 H 為紅色。", facts: () => [['pKa', `${pk(1)}`]] },
  spread: { text: "烯醇鹽的電荷,由 α 碳(紅色)與兩個氧(藍色)共享。", facts: () => [] },
};
