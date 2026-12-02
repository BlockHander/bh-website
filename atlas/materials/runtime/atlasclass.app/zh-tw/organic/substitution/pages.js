// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const n = x => x.toLocaleString('en-US');
const ho = M.NUC.find(x => x.name === 'HO⁻').rate, iod = M.NUC.find(x => x.name === 'I⁻').rate, cl = M.NUC.find(x => x.name === 'Cl⁻').rate;

export const PAGES = [
  {
    kicker: "第 5 章", title: "取代與消去", sub: "帶有離去基的碳上會發生什麼事",
    body: `
      <p class="lede">與鹵素鍵結的碳帶有微弱的正電,鹵離子可以帶著鍵的電子離去。接下來可能發生兩件事:<b>親核基</b>取代鹵離子的位置(取代),或<b>鹼</b>拉走相鄰的 H 而形成雙鍵(消去)。</p>
      <p>圖中是最簡單的情形:氫氧根在溴甲烷上取代溴離子,一步順利完成。</p>
      <p>每一類都有兩種機構,依慢速步驟涉及什麼命名:<b>SN2</b> 與 <b>E2</b>(兩種物種,一步),<b>SN1</b> 與 <b>E1</b>(一種物種,經過碳陽離子)。本章涵蓋每一種、決定它速率的因素,以及如何判斷某個受質與試劑會走哪一種。</p>`,
    cam: { target: [ST.sn2, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'nu', look: {}, scene: 'sn2',
    fig: "一個 SN2 反應",
  },
  {
    kicker: '5.1', title: "SN2 反應", sub: "一步,從背面",
    body: `
      <p class="lede"><b>SN2</b> 的意思是取代、親核、雙分子。親核基的孤對電子攻擊碳,同時離去基離開,全都在一步之內完成。</p>
      <div class="eq">${tex(String.raw`\text{HO}^- + \text{CH}_3\text{Br} \longrightarrow \text{CH}_3\text{OH} + \text{Br}^-`)}</div>
      <p><b>背面攻擊。</b>親核基從離去基的相反側進入,進入 C–Br 反鍵結軌域。在<b>過渡狀態</b>中,碳與兩者都部分鍵結,它的另外三個基團平平地位於兩者之間。</p>
      <p><b>反轉。</b>三個基團像雨傘被風吹翻那樣翻轉。在立體中心,組態會反轉(<b>沃爾登轉化</b>):(R)-2-溴丁烷與氫氧根生成 (S)-2-丁醇。</p>
      <p><b>動力學。</b>兩種物種都在同一個過渡狀態中,所以速率取決於兩者:</p>
      <div class="eq">${tex(String.raw`\text{rate} = k\,[\text{RX}]\,[\text{Nu}^-]`)}</div>
      <p>任一濃度加倍,速率就加倍。能量曲線只有一個峰,沒有中間體。</p>`,
    cam: { target: [ST.sn2, -0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'substrate', look: {}, scene: 'sn2',
    fig: "SN2:背面攻擊與反轉",
  },
  {
    kicker: '5.2', title: "是什麼使 SN2 變快", sub: "受質、親核基、離去基、溶劑",
    body: `
      <p class="lede">有四件事決定 SN2 的速率。</p>
      <p><b>受質。</b>親核基必須能接近碳的背面。那裡的每個烷基都是障礙:甲基 &gt; 一級 &gt; 二級,而三級鹵烷完全不能以 SN2 反應。乙烯基鹵化物與芳基鹵化物也不行。</p>
      <p><b>親核基。</b>以 CH<sub>3</sub>Br 為例,相對於水(長條圖,對數尺度):氫氧根 ${n(ho)},氯離子 ${n(cl)},碘離子 ${n(iod)}。陰離子勝過它的中性共軛酸(HO<sup>−</sup> 勝過 H<sub>2</sub>O),而在水或醇中,較大、較易極化的原子勝出(I<sup>−</sup> 勝過 Cl<sup>−</sup>)。</p>
      <p><b>離去基。</b>好的離去基是弱鹼,本身就很穩定:TsO<sup>−</sup>(甲苯磺酸根)&gt; I<sup>−</sup> &gt; Br<sup>−</sup> &gt; Cl<sup>−</sup>。F<sup>−</sup>、HO<sup>−</sup>、RO<sup>−</sup> 與 NH<sub>2</sub><sup>−</sup> 鹼性太強,不會離去;醇必須先使 OH 質子化或轉變成甲苯磺酸酯才會反應。</p>
      <p><b>溶劑。</b>水與醇會與陰離子親核基形成氫鍵,使它變慢。極性非質子溶劑(DMSO、DMF、乙腈)溶解鹽類,卻不會把陰離子困住:疊氮離子與 1-溴丁烷在 HMPA 中的反應,比在甲醇中快 ${n(M.SOLVENT.aprotic)} 倍。</p>`,
    cam: { target: [ST.steric, -0.6, 0], az: 0, el: 6, dist: 44 }, lit: 'tbu', look: {}, scene: 'steric',
    fig: "擁擠與親核基",
  },
  {
    kicker: '5.3', title: "SN1 反應", sub: "兩步,經過碳陽離子",
    body: `
      <p class="lede"><b>SN1</b>:取代、親核、單分子。離去基先自行離開;親核基之後才加到碳陽離子上。</p>
      <ol>
        <li><b>離子化</b>(慢):(CH<sub>3</sub>)<sub>3</sub>C–Br → (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup> + Br<sup>−</sup>。</li>
        <li><b>捕獲</b>(快):水加到碳陽離子上,再失去一個質子,得到醇。</li>
      </ol>
      <p>慢速步驟中只有受質,所以</p>
      <div class="eq">${tex(String.raw`\text{rate} = k\,[\text{RX}]`)}</div>
      <p>親核基的濃度並不重要。能量曲線有兩個峰,碳陽離子位於兩峰之間的谷底。</p>
      <p><b>立體化學。</b>碳陽離子是平面的,所以親核基可以加到任一面:立體中心會得到兩種組態的混合物,接近外消旋,通常反轉的稍多一點,因為正在離開的鹵離子仍遮住前面那一面。</p>
      <p><b>有利於 SN1 的條件</b>與 SN2 相反:三級受質(與水反應時,tert-丁基溴比 CH<sub>3</sub>Br 快超過 ${n(M.SN1_FACTOR.vsMethyl)} 倍)、水與醇之類的弱親核基,以及使離子穩定的極性質子溶劑:tert-丁基氯在水中的離子化比在乙醇中快 ${n(M.SN1_FACTOR.solvent)} 倍。</p>`,
    cam: { target: [ST.sn1, -0.6, 0], az: 0, el: 8, dist: 32 }, lit: 'cation', look: {}, scene: 'sn1',
    fig: "SN1:離子化,然後捕獲",
  },
  {
    kicker: '5.4', title: "碳陽離子", sub: "穩定性與重排",
    body: `
      <p class="lede">碳陽離子的碳是 sp²,呈平面,帶有一個<b>空的 p 軌域</b>。任何能供給它電子密度的東西,都會使陽離子穩定:</p>
      <div class="eq">${tex(String.raw`3^\circ > 2^\circ > 1^\circ > \text{methyl}`)}</div>
      <p><b>超共軛。</b>相鄰碳上的 C–H 鍵,若與空軌域對齊,會把它的一點電子對分給空軌域。每個甲基提供三個這樣的鍵:三級陽離子有 ${M.neighborCH(3)} 個,甲基陽離子則一個也沒有(長條圖)。烷基也會透過 σ 鍵把電子密度推進去(誘導效應)。</p>
      <p><b>共振</b>的幫助最大。烯丙基或苯甲基陽離子把電荷分散在幾個碳上:一級烯丙基陽離子的穩定性約與二級烷基陽離子相當。</p>
      <p><b>哈蒙德假說。</b>吸熱步驟的過渡狀態看起來像高能量的產物。所以使碳陽離子穩定的因素,也降低了生成它的能障:陽離子愈穩定,SN1 與 E1 愈快。</p>
      <p><b>重排。</b>碳陽離子旁邊若有一個更能承載電荷的碳,就可以把一個氫(連同它的電子對,稱為<b>氫轉移</b>)或一個甲基移過去:緊鄰三級 C–H 的二級陽離子會變成三級陽離子。SN1 與 E1 的產物常來自重排後的陽離子。</p>`,
    cam: { target: [ST.cation, -0.6, 0], az: 0, el: 8, dist: 44 }, lit: 'p', look: {}, scene: 'cation',
    fig: "從甲基到三級的碳陽離子",
  },
  {
    kicker: '5.5', title: "E2 反應", sub: "一步,與札依采夫規則",
    body: `
      <p class="lede">在 <b>E2</b>(消去、雙分子)中,鹼從緊鄰離去基的碳上取走一個質子,同時 C=C 形成、離去基離開,全部同時發生。</p>
      <div class="eq">${tex(String.raw`\text{rate} = k\,[\text{RX}]\,[\text{base}]`)}</div>
      <p><b>反式共平面。</b>H 與離去基位於同一平面上,在 C–C 鍵的相反兩側。這樣 C–H 軌域就能對齊,流入 C–Br 反鍵結軌域,剩下的兩個軌域成為 π 鍵。在環己烷中,兩者都必須在直立位置。</p>
      <p><b>C–H 鍵在慢速步驟中斷裂。</b>把那個 H 換成氘,反應會慢 ${M.E2.kie} 倍(氘同位素效應)。</p>
      <p><b>札依采夫規則。</b>當鹼可以從不只一個碳上取走 H 時,通常取代程度較高(較穩定)的烯勝出。2-溴-2-甲基丁烷與乙氧化鈉反應,得到 ${M.ZAITSEV.ethoxide.more}% 的 2-甲基-2-丁烯與 ${M.ZAITSEV.ethoxide.less}% 的 2-甲基-1-丁烯。</p>
      <p>體積大的鹼,第三丁氧化鉀,較容易接近較暴露的 CH<sub>3</sub>,結果就反過來:${M.ZAITSEV.tbutoxide.less}% 是取代程度較低的烯(霍夫曼產物)。</p>`,
    cam: { target: [ST.e2, -1.2, 0], az: 0, el: 8, dist: 32 }, lit: 'anti', look: {}, scene: 'e2',
    fig: "E2:反式共平面消去",
  },
  {
    kicker: '5.6', title: "E1,與選擇路徑", sub: "受質與試劑決定什麼",
    body: `
      <p class="lede"><b>E1</b> 的開頭和 SN1 一樣:離去基在慢速步驟中離子化(速率 = <i>k</i>[RX])。然後弱鹼(通常是溶劑)取走碳陽離子旁邊的一個質子,形成 π 鍵。它遵守札依采夫規則,並與 SN1 競爭,溫度較高時占優勢。</p>
      <p><b>是哪一種機構?</b>先看受質,再看試劑:</p>
      <table class="data">
        <tr><th>受質</th><th>強鹼(HO<sup>−</sup>、RO<sup>−</sup>)</th><th>好的親核基、弱鹼(I<sup>−</sup>、CN<sup>−</sup>、RS<sup>−</sup>)</th><th>弱(H<sub>2</sub>O、ROH)</th></tr>
        <tr><td>甲基</td><td>SN2</td><td>SN2</td><td>很慢或不反應</td></tr>
        <tr><td>一級</td><td>SN2(用體積大的鹼則為 E2)</td><td>SN2</td><td>很慢或不反應</td></tr>
        <tr><td>二級</td><td>大多為 E2</td><td>SN2</td><td>SN1 與 E1,緩慢</td></tr>
        <tr><td>三級</td><td>E2</td><td>SN1 與 E1</td><td>SN1 與 E1</td></tr>
      </table>
      <p>加熱有利於消去而非取代,因為消去生成的分子比消耗的多。</p>`,
    cam: { target: [ST.e1, 0.2, 0], az: 30, el: 22, dist: 26 }, lit: 'proton', look: {}, scene: 'e1',
    fig: "E1:質子離開碳陽離子",
  },
];

const sn2u = s => M.sn2At(M.tOf(s, 'sn2')).u, sn1u = s => M.sn1At(M.tOf(s, 'sn1')).u;
export const PLATES = {
  substrate: { text: "溴甲烷(C 連著三個 H 與 Br,藍色),氫氧根(O,紅色)從背面接近。", facts: s => [['now', M.SN2.states[Math.round(sn2u(s))]], ["速率定律", 'k[RX][Nu⁻]']] },
  nu: { text: "彎箭頭:O 的孤對電子形成 C–O 鍵;C–Br 電子對隨溴離子離去。", facts: () => [['arrows', '2'], ['steps', '1']] },
  sn2e: { text: "沿著反應的能量:一個過渡狀態,沒有中間體。", facts: s => [['progress', `${(50 * sn2u(s)).toFixed(0)}%`]] },
  sub0: { text: "溴甲烷:沒有任何東西擋住碳的背面。", facts: () => [['SN2', 'fastest']] },
  sub1: { text: "溴乙烷,一級鹵烷:背面附近有一個甲基,仍然很快。", facts: () => [['SN2', 'fast']] },
  sub2: { text: "2-溴丙烷,二級鹵烷:兩個甲基擠在背面。", facts: () => [['SN2', 'slow']] },
  tbu: { text: "tert-丁基溴:三個甲基把碳的背面圍起來。不能 SN2。", facts: () => [['SN2', 'none'], ['SN1', 'fast']] },
  nucleophiles: { text: "各個親核基從 CH₃Br 取代溴離子的速度,相對於水,以對數尺度表示。", facts: () => M.NUC.filter((_, k) => k % 2 === 0).map(x => [x.name, n(x.rate)]) },
  hydroxide: { text: "氫氧根:一個陰離子,作為親核基遠比水強。", facts: () => [["相對速率", n(ho)]] },
  tbubr: { text: "tert-丁基溴在水中。先是 C–Br 鍵自行斷裂;然後一個水分子加到陽離子上。", facts: s => [['now', M.SN1.states[Math.round(sn1u(s))]], ["速率定律", 'k[RX]']] },
  cation: { text: "tert-丁基陽離子:平面,sp²,空的 p 軌域在上方與下方敞開。", facts: () => [['charge', "C 上 +1"], ['faces', "2,同樣敞開"]] },
  sn1e: { text: "沿著反應的能量:第一個峰,即離子化,最高;碳陽離子位於谷底。", facts: () => [["慢速步驟", 'ionization']] },
  methyl: { text: "甲基陽離子:旁邊沒有 C–H 鍵可以幫忙。太不穩定,無法在溶液中形成。", facts: () => [["C⁺ 旁的 C–H", '0']] },
  primary: { text: "乙基陽離子,一級:一個甲基,旁邊有三個 C–H 鍵。", facts: () => [["C⁺ 旁的 C–H", '3']] },
  secondary: { text: "異丙基陽離子,二級:旁邊有六個 C–H 鍵。", facts: () => [["C⁺ 旁的 C–H", '6']] },
  tertiary: { text: "tert-丁基陽離子,三級:旁邊有九個 C–H 鍵,是四者中最穩定的。", facts: () => [["C⁺ 旁的 C–H", '9']] },
  p0: { text: "甲基陽離子的空 p 軌域。", facts: () => [] },
  p1: { text: "乙基陽離子的空 p 軌域。", facts: () => [] },
  p2: { text: "異丙基陽離子的空 p 軌域。", facts: () => [] },
  p: { text: "tert-丁基陽離子的空 p 軌域:三個甲基上的 C–H 鍵把電子密度推向它。", facts: () => [] },
  count: { text: "緊鄰陽離子碳的那些碳上的 C–H 鍵,每個烷基三個。", facts: () => M.CATIONS.map(c => [c.name, `${M.neighborCH(c.alkyls)}`]) },
  bromoethane: { text: "溴乙烷與氫氧根。鹼取走的 H(藍色)與 Br 呈反式共平面。", facts: () => [["二面角 H–C–C–Br", '180°'], ["速率定律", 'k[RX][base]']] },
  anti: { text: "一步中的三條箭頭:鹼取走 H,C–H 電子對變成 π 鍵,C–Br 電子對隨 Br 離去。", facts: () => [["同位素效應", `${M.E2.kie}`]] },
  e2e: { text: "沿著反應的能量:一步,像 SN2。", facts: () => [] },
  tbucation: { text: "tert-丁基陽離子與一個當作鹼的水分子。", facts: () => [['product', '2-methylpropene']] },
  proton: { text: "空的 p 軌域。與它對齊的 C–H 鍵放出電子對,形成 π 鍵。", facts: () => [] },
  arrows: { text: "兩條箭頭:水的孤對電子取走質子;C–H 電子對形成 C=C。", facts: () => [["速率定律", "k[RX]:在它之前的離子化很慢"]] },
};
