// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const pct = M.pct;
const [HF, HA, HK] = M.HYD;

export const PAGES = [
  {
    kicker: "第 9 章", title: "醛與酮", sub: "親核基遇上 C=O",
    body: `
      <p class="lede">羰基 C=O 是有機化學中最重要的官能基。它的碳缺電子,可以從這個平面基團的上方或下方被攻擊。</p>
      <p>圖中是最基本的動作:親核基(這裡是氫負離子)加到丙酮的碳上;C=O 的 π 電子移到氧上;然後酸把一個 H 加到那個 O 上。</p>
      <p>本章涵蓋羰基本身、氫負離子、有機金屬試劑與氰離子的親核加成、水與醇的可逆加成、由胺生成亞胺,以及把 C=O 變成 C=C 的維提希反應。</p>`,
    cam: { target: [ST.attack, 0.4, 0], az: 0, el: 8, dist: 26 }, lit: 'nu', look: {}, scene: 'attack',
    fig: "氫負離子加到丙酮上",
  },
  {
    kicker: '9.1', title: "羰基", sub: "有極性、呈平面、容易被攻擊",
    body: `
      <p class="lede">醛的 C=O 在鏈的末端(RCHO);酮的 C=O 在兩個碳之間(R<sub>2</sub>C=O)。</p>
      <p>羰基碳是 sp²,它的三個 σ 鍵位於同一平面,夾角約 120°,上下各有一個 π 鍵。氧把鍵結電子拉向自己:O 上是 δ−,C 上是 δ+。含 C<sup>+</sup>–O<sup>−</sup> 的共振式說的是同一件事。</p>
      <p>所以這個碳是<b>親電子劑</b>,親核基會加到它上面。氧有兩對孤對電子,鹼性很弱:酸會使它質子化,讓碳的親電性變得更強。</p>
      <p><b>醛比酮反應快</b>,有兩個原因。立體上,H 比烷基小,所以碳比較容易接近。電子上,烷基會供給電子密度,緩和 δ+;醛有一個烷基,酮有兩個。</p>`,
    cam: { target: [ST.polar, 0.4, 0], az: 0, el: 8, dist: 20 }, lit: 'acetoneq', look: {}, scene: 'polar',
    fig: "有極性的 C=O",
  },
  {
    kicker: '9.2', title: "親核加成", sub: "氫負離子、格任亞試劑、氰離子",
    body: `
      <p class="lede">親核基從平面的上方或下方接近羰基碳,與 C=O 鍵約成 ${M.ANGLE}° 角,進入空的 π* 軌域。它一鍵結,π 電子就移到 O 上。碳變成 sp³:<b>四面體烷氧根</b>。然後酸使 O 質子化。</p>
      <ul>
        <li><b>氫負離子</b>(NaBH<sub>4</sub> 或 LiAlH<sub>4</sub>)把醛還原成一級醇,把酮還原成二級醇。</li>
        <li><b>格任亞試劑</b> RMgBr 會接上一條碳鏈:甲醛得到一級醇,其他醛得到二級醇,酮得到三級醇。它們是強鹼,所以必須隔絕水與醇。</li>
        <li><b>氰離子</b>(HCN 加少許鹼)得到<b>氰醇</b>,同一個碳上有一個 OH 與一個 CN。</li>
      </ul>
      <p>強鹼性的親核基(H<sup>−</sup>、R<sup>−</sup>)進行不可逆的加成。較弱的(水、醇、CN<sup>−</sup>)則是可逆加成,平衡偏向哪一側取決於羰基化合物。</p>
      <p>平面 C=O 的上下兩面同樣開放,所以新形成的立體中心會是外消旋混合物,除非有手性的東西來引導。</p>`,
    cam: { target: [ST.attack, 0.4, 0], az: 0, el: 8, dist: 26 }, lit: 'hydride', look: {}, scene: 'attack',
    fig: "先加成,再質子化",
  },
  {
    kicker: '9.3', title: "水合物與縮醛", sub: "水與醇進行可逆加成",
    body: `
      <p class="lede">水加到 C=O 上得到<b>水合物</b>(偕二醇,同一個碳上有兩個 OH),由酸或鹼催化。平衡常數顯示反應進行到什麼程度:</p>
      <div class="eq">${tex(String.raw`K = \frac{[\text{hydrate}]}{[\text{carbonyl}]}`)}</div>
      <p>甲醛,K 約為 ${HF.K.toLocaleString('en-US')}:${pct(HF.K)}% 為水合物。乙醛,K 約為 ${HA.K.toFixed(0)}:大約一半。丙酮,K 約為 ${HK.K}:${pct(HK.K)}%。順序就是反應性的順序,醛高於酮。</p>
      <p><b>醇</b>以同樣的方式加成。一個醇得到半縮醛,通常不穩定。有酸與第二個醇(或二醇)時,OH 被質子化,以水的形式離去,再加上第二個 OR:得到<b>縮醛</b>,同一個碳上有兩個 OR 基。</p>
      <p>每一步都是可逆的。移除水會推動縮醛的生成;加水與酸則使它逆轉。縮醛對鹼、氫負離子與格任亞試劑都穩定,所以變成縮醛的酮在分子其他部分反應時受到<b>保護</b>,之後再用酸的水溶液恢復原狀。</p>`,
    cam: { target: [ST.hydrate, 0.2, 0], az: 0, el: 6, dist: 32 }, lit: 'thisk', look: {}, scene: 'hydrate',
    fig: "加了多少水",
  },
  {
    kicker: '9.4', title: "亞胺與烯胺", sub: "胺加成,然後水離去",
    body: `
      <p class="lede">一級胺 RNH<sub>2</sub> 加到 C=O 上,加成產物(甲醇胺)失去水:生成<b>亞胺</b> C=NR。圖中的亞胺來自丙酮與甲胺。</p>
      <p>速率取決於 pH,在 pH ${M.BEST_PH} 附近達到最高。需要酸使 OH 質子化,它才能以水的形式離去。但酸太多會把胺變成銨離子,而銨離子不是親核基。最佳速率是兩者的折衷(曲線為示意圖)。</p>
      <p>二級胺 R<sub>2</sub>NH 的 N 上沒有第二個 H 可以失去,所以最後一步改為從相鄰的碳上取走一個 H:生成<b>烯胺</b> C=C–NR<sub>2</sub>。</p>
      <p>亞胺是許多酵素抓住羰基化合物的方式:與離胺酸側鏈形成的 C=N 把受質固定在原位。</p>`,
    cam: { target: [ST.imine, -1.2, 0], az: 0, el: 6, dist: 30 }, lit: 'rate', look: {}, scene: 'imine',
    fig: "亞胺的生成與 pH",
  },
  {
    kicker: '9.5', title: "維提希反應", sub: "C=O 變成 C=C",
    body: `
      <p class="lede"><b>磷葉立德</b>(例如 Ph<sub>3</sub>P=CH<sub>2</sub>)有一個親核性的碳,緊鄰帶正電的磷。它加到醛或酮上,O 最後與 P 鍵結。</p>
      <p>形成的四員環(氧雜磷雜環丁烷)裂解成烯與三苯基氧化膦 Ph<sub>3</sub>P=O,其極強的 P=O 鍵推動了這個反應。</p>
      <p>C=C 恰好形成在 C=O 原來的位置。丙酮與 Ph<sub>3</sub>P=CH<sub>2</sub> 得到 2-甲基丙烯。環己酮只得到亞甲基環己烷,而如果先加格任亞試劑再脫水,則會得到烯的混合物。</p>
      <p>葉立德由三苯基膦與鹵烷(SN2)製得,再用強鹼移除緊鄰 P 的 H。</p>`,
    cam: { target: [ST.wittig, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'swap', look: {}, scene: 'wittig',
    fig: "一個維提希反應",
  },
];

const pol = s => M.POLAR[M.plAt(M.tOf(s, 'polar')).i];
export const PLATES = {
  ...Object.fromEntries(M.POLAR.flatMap(p => [
    [p.key, { text: `${p.name[0].toUpperCase() + p.name.slice(1)}: ${p.kind}.`, facts: () => [["C=O 的角度", "約 120°,平面"]] }],
    [`${p.key}q`, { text: "鍵的極性:氧上是 δ−(紅色),碳上是 δ+(藍色)。", facts: s => [['carbonyl', pol(s).name]] }],
    [`${p.key}p`, { text: "π 鍵的 p 軌域,在平面的上方與下方:親核基攻擊的位置。", facts: () => [] }],
  ])),
  hydride: { text: "丙酮與氫負離子。H⁻(紅色)加到羰基 C(藍色)上;O 取走 π 電子對。", facts: s => [['now', M.ADD.states[Math.round(M.addAt(M.tOf(s, 'attack')).u)]], ['approach', `約 ${M.ANGLE}°`]] },
  nu: { text: "兩條箭頭:親核基的電子對進入 C,π 電子對移到 O 上。", facts: () => [] },
  logk: { text: "三種羰基化合物的水合常數,以對數尺度表示。", facts: () => M.HYD.map(h => [h.name, `${pct(h.K)}% 水合物`]) },
  thisk: { text: "上方亮起的羰基化合物的水合常數。", facts: s => { const h = M.HYD[M.hyAt(M.tOf(s, 'hydrate')).i]; return [['carbonyl', h.name], ['K', `${h.K}`]]; } },
  ...Object.fromEntries(M.HYD.map((h, k) => [`h${k}`, { text: `${h.name[0].toUpperCase() + h.name.slice(1)}.`, facts: () => [["平衡時的水合物", `${pct(h.K)}%`]] }])),
  imine: { text: "N-甲基丙-2-亞胺:丙酮的 O 換成 N–CH₃(N 為紅色)。", facts: () => [['bond', 'C=N']] },
  rate: { text: "亞胺生成速率對 pH:示意圖,在 4.5 附近達到最高。", facts: () => [["最佳 pH", `${M.BEST_PH}`]] },
  ketone: { text: "丙酮。它的 O(紅色)與磷一起離開。", facts: () => [] },
  alkene: { text: "2-甲基丙烯:葉立德的 CH₂(藍色)取代了丙酮 O 的位置。", facts: () => [] },
  swap: { text: "維提希反應:Ph₃P=CH₂ 用它的 CH₂ 換走了 O。", facts: () => [['by-product', 'Ph₃P=O']] },
};
