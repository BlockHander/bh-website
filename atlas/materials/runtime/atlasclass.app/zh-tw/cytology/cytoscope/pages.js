// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const nm = m => f(m * 1e9, 0);

export const PAGES = [
  {
    kicker: "第 1 章", title: "觀察細胞", sub: "顯微鏡、解析度與分離",
    body: `
      <p class="lede">細胞所做的幾乎每一件事，其尺度都小到看不見。細胞生物學首先就是讓人們得以觀察的儀器的歷史。</p>
      <p>Robert Hooke 在 1665 年把軟木塞中的小格子命名為「細胞」。幾年後，Antonie van Leeuwenhoek 用單一透鏡看見了活的細菌。到 1839 年，Matthias Schleiden 和 Theodor Schwann 得出結論：所有植物和動物都由細胞構成；1855 年，Rudolf Virchow 又補充說，每個細胞都來自另一個細胞。</p>
      <p>本章談的是如何看見細胞並把它拆開：細胞裡的東西有多大、為什麼光學顯微鏡看不到比五分之一微米小太多的東西、螢光標記如何讓單一種蛋白質發亮、電子如何突破這個極限，以及離心機如何依大小將破碎細胞的各部分分類。</p>`,
    cam: { target: [ST.scale, 0.3, 0], az: -8, el: 8, dist: 31 }, lit: 'things', look: {}, scene: 'scale',
    fig: "從細胞膜到卵細胞",
  },
  {
    kicker: '1.1', title: "細胞的尺度", sub: "從奈米到微米",
    body: `
      <p class="lede">細胞及其內部的東西橫跨五個數量級。要把它們並排放在一起，唯一的方法是用一把讓每個數量級寬度相同的尺，也就是<b>對數尺度</b>。</p>
      <table class="data">
        <tr><th>物體</th><th>典型大小</th><th></th></tr>
        ${M.THINGS.map(t => `<tr><td>${t.name}</td><td>${M.fmtSize(t.size)}</td><td>${t.note}</td></tr>`).join('')}
      </table>
      <p>單位：1 毫米（mm）= 1,000 微米（µm），1 µm = 1,000 奈米（nm）。大約 ${big(M.RBC_PER_MM)} 個紅血球首尾相接，就有 1 毫米長。</p>
      <p>每種儀器都有它所能分辨的最小細節，也就是它的<b>解析度</b>。尺下方的長條顯示了這些解析度：肉眼約 ${M.fmtSize(M.LIMITS[0][1])}，光學顯微鏡約 ${M.fmtSize(M.LIMITS[1][1])}，電子顯微鏡對生物切片約 ${M.fmtSize(M.LIMITS[2][1])}。所以光學顯微鏡能看到細胞、細胞核和較大的胞器，而核糖體、細胞膜和病毒則需要電子。</p>
      <p>大多數細胞很小是有原因的：細胞攝入或排出的一切都要穿過它的表面，而它的體積比表面積增長得更快。細菌只有幾微米長；大多數動物細胞的直徑是 10 到 30 µm。</p>`,
    cam: { target: [ST.scale, 0.3, 0], az: 0, el: 3, dist: 29 }, lit: 'things', look: {}, scene: 'scale',
    fig: "細胞的對數尺",
  },
  {
    kicker: '1.2', title: "光學顯微鏡的極限", sub: "繞射與解析度",
    body: `
      <p class="lede">透鏡無法把光聚焦成一個點。光穿過透鏡的圓形孔徑時會因繞射而擴散，所以標本上的每個點都會成像為一個小亮盤，周圍有淡淡的環，稱為<b>艾里斑</b>。</p>
      <p>只有當兩個點的亮盤重疊得不太多時，才能把它們分辨開來。常用的規則是<b>瑞利判據</b>，以一個亮盤的中心落在另一個亮盤的第一個暗環上為極限：</p>
      <div class="eq">${tex(String.raw`d = \frac{0.61\,\lambda}{\mathrm{NA}}, \qquad \mathrm{NA} = n \sin\theta`)}</div>
      <p>其中 λ 是波長，NA 是透鏡的<b>數值孔徑</b>：透鏡與標本之間的折射率 <i>n</i> 乘以透鏡所收集的光錐半角 θ 的正弦。好的油浸物鏡（油的 <i>n</i> = ${M.RES.oil}）可以達到 NA = ${M.RES.NA}。對於 ${nm(M.RES.lambda)} nm 的綠光：</p>
      <div class="eq">${tex(String.raw`d = \frac{0.61 \times ${nm(M.RES.lambda)}\ \text{nm}}{${M.RES.NA}} \approx ${nm(M.D_LIMIT)}\ \text{nm}`)}</div>
      <p>乾式物鏡（空氣，NA ${0.95}）得到 ${nm(M.D_DRY)} nm。圖中兩個點彼此靠攏：在瑞利距離時，相加後的影像（紅色）在兩個峰之間仍有 ${f(M.DIP_RAYLEIGH * 100, 0)}% 的凹陷；再靠近，凹陷就消失了，兩個點看起來就變成一個。</p>
      <p>放大倍率無法解決這個問題。模糊影像放大後只是更大的模糊：這稱為「無效放大」。只有更短的波長或更大的孔徑才能縮小 <i>d</i>。超解析度方法（STED、PALM、STORM，獲頒 2014 年諾貝爾化學獎）靠著把螢光分子開開關關，讓相鄰的分子不會同時發光，從而繞過這個極限。</p>`,
    cam: { target: [ST.res, 0, 0], az: 0, el: 3, dist: 27 }, lit: 'airySum', look: {}, scene: 'res',
    fig: "兩個點，能分辨與不能分辨",
  },
  {
    kicker: '1.3', title: "螢光", sub: "讓某一種分子發亮",
    body: `
      <p class="lede">螢光分子吸收某一種顏色的光，幾奈秒後，放出波長較長的光。只看放出的那種顏色，就能在黑暗的背景中看出該分子在哪裡。</p>
      <p>來自水母<i>維多利亞多管發光水母</i>的綠色螢光蛋白（GFP），使這件事成為常規做法。它的基因可以與任何蛋白質的基因融合，所以活細胞會自己製造帶標記的拷貝。常見的形式 EGFP 在 ${M.FLUOR.ex} nm（藍光）吸收最強，在 ${M.FLUOR.em} nm（綠光）發射最強。Osamu Shimomura、Martin Chalfie 和 Roger Tsien 因此共同獲得 2008 年諾貝爾化學獎。</p>
      <p>放出的光子能量比吸收的低，因為分子在這期間鬆弛時損失了一部分。以 <i>E</i> = <i>hc</i>/λ 以及 <i>hc</i> = ${M.HC} eV·nm：</p>
      <div class="eq">${tex(String.raw`E_{${M.FLUOR.ex}} = \frac{${M.HC}}{${M.FLUOR.ex}} = ${f(M.eV(M.FLUOR.ex))}\ \text{eV}, \qquad E_{${M.FLUOR.em}} = ${f(M.eV(M.FLUOR.em))}\ \text{eV}`)}</div>
      <p>兩個峰之間的 ${M.STOKES} nm 差距稱為<b>斯托克斯位移</b>。顯微鏡正是靠它把兩者分開：濾光片組讓 ${M.FILTER.ex.join('–')} nm 的光到達標本，而只讓 ${M.FILTER.em.join('–')} nm 的光回到眼睛或相機，中間隔著一面分色鏡，它反射 ${M.FILTER.mirror} nm 以下的光，讓更長波長的光通過。</p>
      <p><b>共軛焦</b>顯微鏡加了一個針孔，擋住焦平面上方和下方的光，所以能對厚的細胞取得光學切片，並疊成 3D 影像。帶有螢光染料的抗體（免疫螢光）以同樣的方式標記固定細胞中的蛋白質。</p>`,
    cam: { target: [ST.fluor, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'emit', look: {}, scene: 'fluor',
    fig: "GFP 的光譜與濾光片組",
  },
  {
    kicker: '1.4', title: "電子顯微鏡", sub: "更短的波長",
    body: `
      <p class="lede">電子表現得像波，具有德布羅意波長 λ = <i>h</i>/<i>p</i>。經過很大的電壓加速後，它們的波長比光短上千倍。</p>
      <p>經電壓 <i>V</i> 加速的電子，其動量來自動能 <i>eV</i>；在 100 kV 時，它的速度約為光速的一半，所以要加上一個小的相對論修正項：</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{\sqrt{2 m_e e V\left(1 + \frac{eV}{2 m_e c^2}\right)}} = ${f(M.L100 * 1e12)}\ \text{pm at } ${M.EM.kV}\ \text{kV}`)}</div>
      <p>（沒有修正時為 ${f(M.L100C * 1e12)} pm。）這比 ${nm(M.RES.lambda)} nm 的光短了約 ${big(M.RATIO / 1000)},000 倍。電子透鏡是用線圈的磁場使電子束偏折，它們遠不如玻璃那麼完美，所以孔徑很小。實際的穿透式電子顯微鏡對生物切片的解析度約為 ${f(M.EM_RES * 1e9, 1)} nm：比光學顯微鏡好一千倍，而不是十萬倍。</p>
      <table class="data">
        <tr><th>方法</th><th>呈現的內容</th></tr>
        <tr><td>穿透式電子顯微鏡（TEM）</td><td>電子穿過經重金屬（鋨、鈾、鉛）染色、厚 50–100 nm 的薄切片</td></tr>
        <tr><td>掃描式電子顯微鏡（SEM）</td><td>電子從鍍了金屬的表面散射：呈現 3D 立體外觀的表面</td></tr>
        <tr><td>低溫電子顯微鏡</td><td>未染色的分子凍在薄冰中；數千張影像平均成一張 3D 圖（2017 年諾貝爾獎）</td></tr>
      </table>
      <p>鏡柱維持在真空中，因為空氣會散射電子束，所以標本必須經過固定或冷凍：電子顯微鏡看不到活細胞。目前最好的低溫電子顯微鏡圖像解析度可達約 ${f(M.CRYO_RES * 1e10, 1)} Å，足以定位單一原子。</p>`,
    cam: { target: [ST.em, 0, 0], az: -14, el: 6, dist: 24 }, lit: 'beam', look: {}, scene: 'em',
    fig: "穿透式電子顯微鏡",
  },
  {
    kicker: '1.5', title: "把細胞拆開", sub: "差速離心",
    body: `
      <p class="lede">要知道某個胞器做什麼，就要把它純化出來。先在緩衝的糖溶液中把細胞打破（均質化），再用離心機依沉降的快慢把碎片分類。</p>
      <p>旋轉的轉子把試管內的東西往外推，彷彿重力強了數千倍。<b>相對離心力</b>為 ω²<i>r</i>/<i>g</i>。以 <i>r</i> 為公分、轉速為每分鐘轉數：</p>
      <div class="eq">${tex(String.raw`\text{RCF} = 1.118 \times 10^{-5}\; r\,(\text{rpm})^2 = 1.118\times10^{-5} \times ${M.SPIN.r} \times ${big(M.SPIN.rpm)}^2 = ${big(M.RCF)} \times g`)}</div>
      <p>又大又密的顆粒最先到達底部。<b>差速離心</b>先旋轉均質液，倒掉沉澱物上方的液體（上清液），再用更大的力、更長的時間離心它：</p>
      <table class="data">
        <tr><th>離心</th><th>時間</th><th>沉澱物</th></tr>
        ${M.STEPS.map(s => `<tr><td>${big(s.g)} × <i>g</i></td><td>${s.time}</td><td>${s.pellet}</td></tr>`).join('')}
      </table>
      <p>每一份沉澱物是富集的，而不是純的。再進一步的<b>密度梯度離心</b>，是把樣品鋪在蔗糖梯度上離心，直到每種顆粒停在溶液密度與它相同的位置。Albert Claude、Christian de Duve 和 George Palade 因用這種方法並配合電子顯微鏡分離細胞，共同獲得 1974 年諾貝爾獎；de Duve 發現了溶酶體和過氧化體，Palade 發現了分泌蛋白質的路徑。</p>
      <p>顆粒沉降的速率除以加速度，就是它以斯維德伯格（S，10<sup>−13</sup> 秒）為單位的<b>沉降係數</b>：真核生物的核糖體是 80S，它的次單元是 60S 和 40S。S 值不能相加，因為沉降不僅取決於質量，也取決於形狀。</p>`,
    cam: { target: [ST.spin, 0, 0], az: 0, el: 3, dist: 29 }, lit: 'tubes', look: {}, scene: 'spin',
    fig: "四次離心，四份沉澱物",
  },
];

export const PLATES = {
  ruler: { text: "對數尺度：每個標出的刻度是前一個的十倍，所以一奈米和一毫米可以放在同一把尺上。", facts: () => [["左端", "1 nm"], ["右端", "1 mm"], ['span', "一百萬倍"]] },
  things: { text: "每樣東西都放在它的典型大小處；箭頭依序走訪它們，由最小的開始。", facts: s => { const t = M.THINGS[M.thingAt(s.c)]; return [["看得見", t.name.replace(/<[^>]+>/g, '')], ['size', M.fmtSize(t.size)], ['note', t.note]]; } },
  limits: { text: "每條長條從儀器所能分辨的最小細節延伸到一毫米：表示它能看到的範圍。", facts: () => M.LIMITS.map(([n, m]) => [n, M.fmtSize(m)]) },
  airyA: { text: "每個點成像為艾里斑：一個中央亮盤和淡淡的環。它的第一個暗環在一個瑞利距離之外。", facts: s => [['separation', `${f(M.sepAt(s.c))} 個瑞利距離`], ["瑞利距離", `${nm(M.D_LIMIT)} nm（λ ${nm(M.RES.lambda)} nm，NA ${M.RES.NA}）`]] },
  airySum: { text: "兩個影像相加。兩個峰之間有凹陷時，兩個點就是可分辨的；比瑞利距離更近時，凹陷就被填滿。", facts: s => [['dip', `${f(M.dip(M.sepAt(s.c)) * 100, 0)}%`], ["極限處的凹陷", `${f(M.DIP_RAYLEIGH * 100, 0)}%`]] },
  excite: { text: "EGFP 對各個波長的吸收強度，在藍光處達到峰值。", facts: () => [['peak', `${M.FLUOR.ex} nm`], ["光子能量", `${f(M.eV(M.FLUOR.ex))} eV`]] },
  emit: { text: "EGFP 放回的光，波長較長、能量較低。", facts: () => [['peak', `${M.FLUOR.em} nm`], ["光子能量", `${f(M.eV(M.FLUOR.em))} eV`], ["斯托克斯位移", `${M.STOKES} nm`]] },
  filters: { text: "激發濾光片讓藍色波段到達細胞；發射濾光片只讓綠色波段到達相機。", facts: () => [['in', `${M.FILTER.ex.join('–')} nm`], ['out', `${M.FILTER.em.join('–')} nm`]] },
  gfp: { text: "GFP：一個由十一條 β 股組成的桶，內部有發光的發色團，由它自己的三個胺基酸形成。", facts: () => [['from', "維多利亞多管發光水母"], ['size', "238 個胺基酸"]] },
  gun: { text: "加熱的或場發射的陰極釋放電子；陽極將它們加速通過 100 kV。", facts: () => [['wavelength', `${f(M.L100 * 1e12)} pm`], ["相對於綠光", `短 ${big(M.RATIO)} 倍`]] },
  lenses: { text: "以磁場聚焦電子束的線圈：聚光鏡將電子束聚到標本上，物鏡與投影鏡形成放大的影像。", facts: () => [['resolution', `對切片 ≈ ${f(M.EM_RES * 1e9, 1)} nm`]] },
  specimen: { text: "一片固定並包埋的切片，薄得足以讓電子穿過，並以會散射電子的重金屬染色。", facts: () => [['thickness', "50–100 nm"], ['stains', "鋨、鈾、鉛"]] },
  screen: { text: "散射掉電子的地方，影像是暗的：是染色的負片。", facts: () => [['detector', "螢光幕或相機"]] },
  beam: { text: "飛行中的電子，被每個透鏡聚焦；鏡柱處於真空中，所以空氣不會散射它們。", facts: () => [['voltage', `${M.EM.kV} kV`], ['speed', "約為光速的一半"]] },
  rotor: { text: "轉子把試管甩出去；管內的東西承受的力是重力的 ω²r/g 倍，沉澱物堆積在外側末端。", facts: () => [['radius', `${M.SPIN.r} cm`], ['speed', `${big(M.SPIN.rpm)} rpm`], ['RCF', `${big(M.RCF)} × g`]] },
  tubes: { text: "每次離心的上清液繼續接受更強、更久的離心；每份沉澱物所含的顆粒比前一份更小。", facts: s => { const st = M.STEPS[M.stepAt(s.c)]; return [['spin', `${big(st.g)} × g，${st.time}`], ['pellet', st.pellet]]; } },
};
