// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const B = M.BUTANE, me = M.share(M.AVAL.Me), tb = M.share(M.AVAL.tBu);
const kj = kcal => (kcal * M.KCAL).toFixed(1);

export const PAGES = [
  {
    kicker: "第 3 章", title: "烷類與環烷類", sub: "鏈、環與椅式構形",
    body: `
      <p class="lede">烷類是只以單鍵相連的碳與氫。它們幾乎不和任何東西反應,所以成為各種官能基懸掛的骨架。不過,它們的形狀卻有很大的影響。</p>
      <p>單鍵會旋轉,所以鏈永遠不會靜止;六個碳的環會折成<b>椅式</b>,在室溫下每秒在兩種椅式之間翻轉約十萬次。圖中翻轉一次:每個紅色(直立)鍵變成平伏,每個藍色鍵變成直立。</p>
      <p>本章涵蓋烷的命名、沿著一個鍵看鏈的構形(紐曼投影式)、小環的張力、環己烷的椅式構形,以及大的基團為什麼待在平伏位置。</p>`,
    cam: { target: [ST.chair, 0, 0], az: 20, el: 22, dist: 30 }, lit: 'axial', look: {}, scene: 'chair',
    fig: "環己烷在椅式之間翻轉",
  },
  {
    kicker: '3.1', title: "烷的命名", sub: "IUPAC 規則,分四步",
    body: `
      <p class="lede">系統名稱讓任何化學家都能畫出這個分子。烷的命名分四步。</p>
      <ol>
        <li><b>找出主鏈</b>:最長的連續碳鏈。它的長度決定字根:${M.PREFIX.map((p, k) => `${p}- (${k + 1})`).join(', ')},再加 -ane。如果有兩條鏈一樣長,選支鏈較多的那條。</li>
        <li><b>編號</b>:從讓第一個支鏈號碼較小的那一端開始。</li>
        <li><b>為支鏈命名</b>(烷基:甲基、乙基、丙基 …),各自標上所在碳的號碼。兩個相同的用 di-,三個用 tri-。</li>
        <li><b>組合</b>:支鏈依英文字母順序排列(不計 di- 與 tri-),數字與字之間用連字號,數字與數字之間用逗號。</li>
      </ol>
      <p>圖中的分子是 ${M.NAMED.formula}:最長的鏈有六個碳(己烷)。從左端數,支鏈在 2 與 4;從右端數,在 3 與 5。號碼較小的一組勝出:<b>${M.NAMED.name}</b>。依字母順序,ethyl 在 methyl 之前。</p>
      <p>常見的支鏈基團有各自的名稱:異丙基,(CH<sub>3</sub>)<sub>2</sub>CH–;<i>tert</i>-丁基,(CH<sub>3</sub>)<sub>3</sub>C–。環則以 cyclo- 命名:環己烷、甲基環己烷。</p>`,
    cam: { target: [ST.name, 0.3, 0], az: 0, el: 10, dist: 34 }, lit: 'chain', look: {}, scene: 'name',
    fig: "4-乙基-2-甲基己烷",
  },
  {
    kicker: '3.2', title: "構形", sub: "丁烷,沿著一個鍵看",
    body: `
      <p class="lede">繞單鍵旋轉不會產生新的化合物,但會改變能量。這些不同的形狀就是<b>構形</b>。</p>
      <p><b>紐曼投影式</b>是沿著一個 C–C 鍵直視。前方碳的三個鍵在中心交會;後方的碳是那個圓,它的鍵從圓的後面伸出來。</p>
      <p>在乙烷中,<b>交錯式</b>構形(後方的鍵位於前方的鍵之間)比<b>重疊式</b>(後方的鍵在前方的鍵正後方)低 ${M.ETHANE} kJ/mol:這是三對鍵重疊的代價,稱為扭轉張力。</p>
      <p>丁烷繞 C2–C3 旋轉,情況就更多了。φ 是兩個甲基之間的夾角:</p>
      <table class="data">
        <tr><th>φ</th><th>構形</th><th>能量(kJ/mol)</th></tr>
        <tr><td>180°</td><td>anti(反式交錯)</td><td>${B.anti}</td></tr>
        <tr><td>60°、300°</td><td>gauche:兩個甲基相距 60°</td><td>${B.gauche}</td></tr>
        <tr><td>120°、240°</td><td>重疊式,CH<sub>3</sub> 在 H 後面</td><td>${B.eclH}</td></tr>
        <tr><td>0°</td><td>重疊式,CH<sub>3</sub> 在 CH<sub>3</sub> 後面</td><td>${B.eclMe}</td></tr>
      </table>
      <p>gauche 多出來的能量是<b>立體張力</b>:兩個甲基靠得太近。在 25 °C 時,丁烷約有 ${(100 * M.antiShare()).toFixed(0)}% 是 anti,${(100 * (1 - M.antiShare())).toFixed(0)}% 是 gauche,其中 ${tex.inline(String.raw`e^{-\Delta E/RT}`)} 是因為有兩種 gauche 形式。能障低到旋轉永遠不會停止。</p>`,
    cam: { target: [ST.newman, 0, 0], az: 8, el: 8, dist: 30 }, lit: 'now', look: {}, scene: 'newman',
    fig: "丁烷沿 C2–C3 看,以及它的能量",
  },
  {
    kicker: '3.3', title: "環張力", sub: "為什麼三員環與四員環很緊繃",
    body: `
      <p class="lede">sp³ 碳希望鍵與鍵之間是 109.5°。平面的三員環被迫成 60°,四員環則是 90°。</p>
      <table class="data">
        <tr><th>環</th><th>平面環的角度</th><th>張力(kJ/mol)</th></tr>
        ${M.RINGS.map(r => `<tr><td>${r.name}</td><td>${M.planarAngle(r.n)}°</td><td>${kj(r.kcal)}</td></tr>`).join('')}
      </table>
      <p>張力是用燃燒來量測的:張力環的每個 CH<sub>2</sub> 放出的熱,比長鏈中的 CH<sub>2</sub> 更多,把多出來的部分對整個環加總,就是它的張力能。</p>
      <p>有三個來源會疊加:</p>
      <ul>
        <li><b>角張力</b>,鍵角被從 109.5° 擠壓。環丙烷的鍵是彎曲的「香蕉」鍵。</li>
        <li><b>扭轉張力</b>,相鄰碳上重疊的 C–H 鍵。環丙烷必須是平面,所以全部重疊;環丁烷與環戊烷會皺起來以減輕一部分。</li>
        <li><b>立體張力</b>,環上的原子被迫靠得太近。</li>
      </ul>
      <p>環己烷折成椅式構形(3.4),避開了這三種張力。六員環在自然界無所不在,從葡萄糖到類固醇,原因就在這裡。</p>`,
    cam: { target: [ST.rings, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'strain', look: {}, scene: 'rings',
    fig: "三到六個碳的環的張力",
  },
  {
    kicker: '3.4', title: "椅式構形", sub: "直立與平伏",
    body: `
      <p class="lede">環己烷不是平的。它的碳上下交替,形成<b>椅式</b>,使每個角度都接近 109.5°,每個 C–H 鍵都是交錯的:基本上沒有張力。</p>
      <p>每個碳有兩個氫,分成兩種:</p>
      <ul>
        <li><b>直立</b>(紅色):筆直向上或向下,與環的軸平行,繞著環上下交替;</li>
        <li><b>平伏</b>(藍色):朝環的外緣向外伸出,稍微向上或向下傾斜。</li>
      </ul>
      <p>環會<b>翻轉</b>:向上的碳向下,向下的碳向上,經過能量較高的形狀(半椅式與扭船式),越過約 ${M.FLIP.barrier} kJ/mol 的能障。在室溫下這種情形不斷發生。每個直立位置變成平伏,每個平伏位置變成直立,但上還是上:一個朝上、直立的氫,會變成稍微朝上、平伏的氫。</p>
      <p><b>畫椅式。</b>兩條平行線,像躺椅那樣錯開,再畫出頭與腳。直立鍵是垂直的,上下交替;每個平伏鍵與隔一個鍵的環鍵平行。</p>`,
    cam: { target: [ST.chair, 0, 0], az: 12, el: 18, dist: 28 }, lit: 'axial', look: {}, scene: 'chair',
    fig: "直立與平伏,經翻轉而互換",
  },
  {
    kicker: '3.5', title: "取代的環己烷", sub: "大的基團走向平伏位置",
    body: `
      <p class="lede">在環己烷上接一個甲基,兩種椅式就不再相等。甲基在直立位置時,位於 3 號與 5 號碳上的直立氫的上方,且在同一側:這是兩個<b>1,3-雙直立作用</b>。</p>
      <p>每一個都和 gauche 丁烷的擁擠程度相同,約 ${B.gauche} kJ/mol,所以直立的椅式約高出 ${M.DIAXIAL} × ${B.gauche} = ${(M.DIAXIAL * B.gauche).toFixed(1)} kJ/mol。實測值:${kj(M.AVAL.Me)} kJ/mol(${M.AVAL.Me} kcal/mol),這是甲基的 <b>A 值</b>。</p>
      <div class="eq">${tex(String.raw`K = \frac{[\text{equatorial}]}{[\text{axial}]} = e^{\Delta G/RT} = e^{${kj(M.AVAL.Me)}/(0.008314 \times 298)} = ${me.K.toFixed(0)}`)}</div>
      <p>所以在 25 °C 時,有 ${(100 * me.eq).toFixed(0)}% 的甲基環己烷其甲基在平伏位置。<i>tert</i>-丁基(A 值約 ${M.AVAL.tBu} kcal/mol)有 ${(100 * tb.eq).toFixed(2)}% 的時間在平伏位置:它把環鎖住了。</p>
      <p><b>兩個取代基。</b><i>Cis</i> 表示在環的同一側(都朝上),<i>trans</i> 表示在相反的兩側。對每個異構物,畫出兩種椅式,選擇較大的基團或較多的基團在平伏位置的那一種。<i>trans</i>-1,4-二甲基環己烷可以兩個都在平伏位置;<i>cis</i> 異構物則總有一個在直立位置。</p>`,
    cam: { target: [ST.methyl, 0, 0], az: 16, el: 18, dist: 30 }, lit: 'diaxial', look: {}, scene: 'methyl',
    fig: "甲基環己烷,平伏與直立",
  },
];

export const PLATES = {
  alkane: { text: "一個有支鏈的烷,C₉H₂₀。每個碳都是 sp³;只有 C–C 與 C–H 鍵。", facts: () => [['name', M.NAMED.name], ['formula', M.NAMED.formula]] },
  chain: { text: "最長的連續碳鏈:六個碳,所以母體是己烷。從靠近第一個支鏈的那一端開始編號。", facts: () => [['parent', 'hexane'], ['locants', "2(甲基)、4(乙基)"], ["反方向", "3、5:較大,所以不對"]] },
  subs: { text: "支鏈:C2 上的甲基與 C4 上的乙基,在名稱中依字母順序列出。", facts: () => [['methyl', 'C2'], ['ethyl', 'C4']] },
  front: { text: "丁烷的前方碳(C2):它的三個鍵在投影的中心交會。它的甲基是藍色。", facts: () => [['substituents', "CH₃、H、H"]] },
  back: { text: "後方的碳(C3),藏在圓的後面;它的鍵從圓的邊緣伸出。它會轉動,帶著紅色的甲基繞圈。", facts: s => { const p = M.phiAt(M.tOf(s, 'newman')); return [['φ', `${p.toFixed(0)}°`], ['conformation', M.confName(p)]]; } },
  curve: { text: "能量對 φ:最小值在 anti(180°)與 gauche(60°、300°),最大值在鍵重疊之處。", facts: () => [['anti', `${B.anti}`], ['gauche', `${B.gauche} kJ/mol`], ["CH₃/H 重疊", `${B.eclH} kJ/mol`], ["CH₃/CH₃ 重疊", `${B.eclMe} kJ/mol`]] },
  now: { text: "目前的構形在曲線上的位置。", facts: s => { const p = M.phiAt(M.tOf(s, 'newman')); return [['φ', `${p.toFixed(0)}°`], ['E', `${M.butaneE(p).toFixed(1)} kJ/mol`]]; } },
  strain: { text: "各個環的張力能:燃燒熱比相同 CH₂ 數目、沒有張力的鏈多出來的部分。", facts: () => M.RINGS.map(r => [r.name, `${kj(r.kcal)} kJ/mol`]) },
  ...Object.fromEntries(M.RINGS.map(r => [r.key, { text: `${r.name[0].toUpperCase() + r.name.slice(1)},(CH₂)${String.fromCharCode(0x2080 + r.n)}。`, facts: () => [["平面環的角度", `${M.planarAngle(r.n)}°`], ['strain', `${kj(r.kcal)} kJ/mol`]] }])),
  ring: { text: "椅式的環己烷:三個碳向上,三個向下,交替排列。所有 C–C 鍵都是交錯的。", facts: s => [['now', M.flipU(M.tOf(s, 'chair')) < 0.5 ? "第一個椅式" : "翻轉後的椅式"]] },
  axial: { text: "一開始在直立位置的六個氫:三個向上,三個向下,交替排列。翻轉後它們在平伏位置,仍在同一面。", facts: () => [['count', '6'], ['direction', "與環的軸平行"]] },
  equatorial: { text: "一開始在平伏位置的六個,向外伸向環的外緣。翻轉後它們在直立位置。", facts: () => [['count', '6']] },
  mecy: { text: "甲基環己烷在它的兩種椅式之間翻轉:先是甲基在平伏位置,然後在直立位置。", facts: () => [["ΔG(A 值)", `${kj(M.AVAL.Me)} kJ/mol`], ["25 °C 時的 K", `${me.K.toFixed(0)}`], ['equatorial', `${(100 * me.eq).toFixed(0)}%`]] },
  diaxial: { text: "甲基在直立位置時,C3 與 C5 上同一面的直立氫被它擠壓:兩個作用,就像 gauche 丁烷那樣。", facts: () => [['interactions', `${M.DIAXIAL}`], ["各約", `${B.gauche} kJ/mol`]] },
};
