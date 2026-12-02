// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
// 4.26 × 10⁹ as HTML, and as TeX
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const pct = (x, n = 2) => `${(100 * x).toFixed(n)}%`;
const S = M.SUN;

export const PAGES = [
  {
    kicker: "第 1 章", title: "太陽與恆星", sub: "恆星如何發光、能持續多久，以及它們製造了什麼",
    body: `
      <p class="lede">推動地球天氣、海洋與生命的幾乎所有能量，都來自一顆恆星。太陽之所以發光，是因為在它的核心深處，氫原子核融合成氦，並有一小部分質量變成能量。</p>
      <p>圖把太陽剖開。它的<b>核心</b>（紅色）是發生融合的地方，溫度約 ${S.core} 百萬克耳文。那裡產生的能量要經過漫長而緩慢的路徑才能出來：先穿過<b>輻射層</b>，光在其中被一再吸收與重新發出（藍色光子游移的路徑），再向上穿過<b>對流層</b>，在那裡熱氣體上升，到表面冷卻後又下沉。</p>
      <p>本章追蹤這份能量從核心到地球的旅程，然後把視野放寬：太陽還能發光多久、其他恆星與它相比如何，以及恆星如何建造組成行星與人類的化學元素。</p>`,
    cam: { target: [ST.core + 4.6, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'core', look: {}, scene: 'core',
    fig: "太陽內部",
  },
  {
    kicker: '1.1', title: "太陽核心中的融合", sub: "4 個氫原子核進去，1 個氦原子核與能量出來",
    body: `
      <p class="lede">在核心，溫度與壓力高得使氫原子核（質子）能猛烈碰撞而融合。經過一連串稱為<b>質子–質子鏈</b>的步驟，其中 4 個變成 1 個氦-4 原子核，同時釋放能量、2 個正子與 2 個微中子。</p>
      <p>氦原子核的質量比形成它的 4 個質子略小。利用原子質量，</p>
      <div class="eq">${tex(String.raw`4(${M.MASS.H}) - ${M.MASS.He} = ${M.DM.toFixed(6)}\ \text{u}`)}</div>
      <p>這是起始質量的 ${pct(M.DM_FRAC)}。愛因斯坦的 ${tex.inline(String.raw`E = mc^2`)} 說明，失去的質量變成了能量：每形成 1 個氦原子核，就有 ${M.DM.toFixed(6)} u × ${M.U_MEV} MeV/u = ${F(M.E_MEV)} MeV。</p>
      <p><b>太陽失去多少質量？</b>太陽放出 <i>L</i> = ${sci(S.L)} 瓦（每秒焦耳數）。除以 ${tex.inline(String.raw`c^2`)}，其中 <i>c</i> = ${sci(M.C, 3)} m/s，</p>
      <div class="eq">${tex(String.raw`\frac{\Delta m}{\Delta t} = \frac{L}{c^2} \approx ${sciT(M.LOSS)}\ \text{kg/s}`)}</div>
      <p>所以太陽每秒把約 ${k(M.LOSS / 1e9)} 十億公斤的質量轉成能量。因為氫只損失 ${pct(M.DM_FRAC)} 的質量，所以它每秒必須融合約 ${sci(M.FUSED, 1)} kg 的氫。即使如此，太陽的質量如此巨大（${sci(S.M)} kg），這幾乎不會讓它減少多少。</p>
      <p><b>逸出。</b>能量以高能量光的形式離開核心。在輻射層中，氣體密度非常高，光只走極短的距離就被吸收，再朝隨機方向重新發出，所以能量需要數千年才能穿過它。在半徑最外側的 ${pct(1 - S.radR, 0)}，對流把能量向上帶到<b>光球層</b>，也就是溫度約 ${k(S.surface)} K 的可見表面。</p>`,
    cam: { target: [ST.core + 8.2, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'fuse', look: {}, scene: 'core',
    fig: "氫融合成氦",
  },
  {
    kicker: '1.2', title: "抵達地球的陽光", sub: "同樣的能量散布在越來越大的球面上",
    body: `
      <p class="lede">太陽向每個方向均勻地送出能量。在距離 <i>d</i> 處，這些能量散布在面積為 ${tex.inline(String.raw`4\pi d^2`)} 的球面上，所以到達每平方公尺的能量按 ${tex.inline(String.raw`1/d^2`)} 減小：這就是<b>平方反比定律</b>。</p>
      <p><b>圖。</b>在距離 <i>d</i> 處穿過 1 個方格的光，在 2<i>d</i> 處覆蓋 4 個方格，在 3<i>d</i> 處覆蓋 9 個方格。距離為兩倍，每平方公尺的能量是四分之一；距離為三倍，是九分之一。</p>
      <p>在地球的距離，也就是 1 天文單位（AU）或 ${sci(M.AU, 3)} m 處，面向太陽的每平方公尺能量，用 <i>L</i> = ${sci(S.L)} W 計算，是</p>
      <div class="eq">${tex(String.raw`S = \frac{L}{4\pi d^2} \approx ${k(M.SOLAR)}\ \text{W/m}^2`)}</div>
      <p>這就是<b>太陽常數</b>，在大氣層上方測量。同樣的定律也給出其他行星的值：</p>
      <table class="data">
        <tr><th>行星</th><th>距離（AU）</th><th>陽光（W/m²）</th></tr>
        ${M.PLANETS.map(([n, d]) => `<tr><td>${n}</td><td>${d}</td><td>${k(M.flux(d))}</td></tr>`).join('')}
      </table>
      <p>光走過 1 AU 需要 ${k(M.LIGHT_S)} 秒，約 ${F(M.LIGHT_S / 60)} 分鐘：我們看到的是 ${F(M.LIGHT_S / 60)} 分鐘前的太陽。</p>
      <p><b>它是固定不變的嗎？</b>幾乎是。在大約 ${M.CYCLE.years} 年的<b>太陽黑子週期</b>中，太陽表面時而較活躍、時而較平靜，它的輸出只升降約 ${M.CYCLE.swing}%。太陽閃焰與<b>太陽風</b>的粒子仍會干擾衛星、無線電與電網，並造成極光。</p>`,
    cam: { target: [ST.flux - 2, 0, 0], az: 30, el: 16, dist: 34 }, lit: 'light', look: {}, scene: 'flux',
    fig: "平方反比定律",
  },
  {
    kicker: '1.3', title: "太陽的壽命", sub: "約 10 十億年的氫，然後是巨星，再成為矮星",
    body: `
      <p class="lede">恆星的一生是一場較量：重力把它往內拉，熱氣體的壓力把它往外推。只要核心還有氫可以融合，融合就能使核心保持足夠的熱，來抵擋重力。</p>
      <p><b>圖</b>沿著時間軸呈現太陽的一生：</p>
      <table class="data">
        <tr><th>階段</th><th>十億年</th></tr>
        ${M.STAGES.map(s => `<tr><td>${s.name}</td><td>${s.t0}–${s.t1}</td></tr>`).join('')}
      </table>
      <p>太陽約在 ${S.age} 十億年前由一團坍縮的氣體與塵埃雲形成，所以它在約 ${S.life} 十億年的<b>主序</b>壽命中，已走過不到一半。隨著氦在核心累積，核心慢慢收縮並升溫，太陽也變得更亮：年輕的太陽放出的能量只有現在的約 ${Math.round(M.YOUNG * 100)}%。</p>
      <p>約 ${S.life - S.age > 5 ? 'five' : F(S.life - S.age)} 十億年後，核心的氫將耗盡。核心會收縮，外層膨脹成<b>紅巨星</b>，半徑約為現在的 ${M.GIANT_R} 倍，接近地球的軌道。核心接著會在一段時間裡把氦融合成碳與氧。最後，外層像發光的殼一樣飄散（行星狀星雲），留下<b>白矮星</b>：一個約 ${M.DWARF.mass} 太陽質量、${M.DWARF.size} 的核心，會慢慢冷卻。</p>
      <p><b>證據。</b>我們無法觀看一顆恆星活上數十億年。相反地，天文學家觀測數千顆處於不同階段的恆星，並與根據氣體、重力與融合的物理建立的模型相比對，再以太陽本身的質量、大小、亮度，以及來自它核心的微中子加以檢驗。</p>`,
    cam: { target: [ST.life, -0.4, 0], az: 0, el: 8, dist: 36 }, lit: 'star', look: {}, scene: 'life',
    fig: "太陽的一生，示意",
  },
  {
    kicker: '1.4', title: "各種質量的恆星", sub: "赫羅圖",
    body: `
      <p class="lede">把恆星依表面溫度與光度（總功率，以太陽為單位）畫在圖上，它們不會隨機散布。大多數落在一條帶上，也就是<b>主序</b>：在核心融合氫的恆星。這張圖就是<b>赫羅圖（H-R 圖）</b>。</p>
      <p>溫度是倒著排的，左邊熱，而光度的刻度是每一條線比下面一條大十倍。主序上方是巨星與<b>超巨星</b>，巨大而明亮，但溫度低（參宿四）；下方是<b>白矮星</b>，炙熱卻很小很暗（天狼星 B）。</p>
      <p><b>質量決定一切。</b>沿著主序，質量越大的恆星越熱，光度也大得多。一條經驗法則是 ${tex.inline(String.raw`L \approx M^{${M.MS.exp}}`)}（以太陽為單位）。恆星的壽命是它的燃料（∝ <i>M</i>）除以它燃燒的速度（∝ <i>L</i>）：</p>
      <div class="eq">${tex(String.raw`t \approx ${M.MS.lifeSun}\ \text{Gyr} \times \frac{M}{L} = ${M.MS.lifeSun}\ \text{Gyr} \times M^{-2.5}`)}</div>
      <p>（Gyr：十億年。）</p>
      <table class="data">
        <tr><th>質量（太陽）</th><th>光度（太陽）</th><th>壽命</th></tr>
        ${M.LIFE_EX.map(r => `<tr><td>${r.m}</td><td>${r.L < 10 ? F(r.L, 2) : k(r.L)}</td><td>${r.t >= 1 ? `${F(r.t)} 十億年` : `${k(r.t * 1000)} 百萬年`}</td></tr>`).join('')}
      </table>
      <p>質量是太陽 10 倍的恆星，亮度約為 ${k(M.lum(10))} 倍，壽命只有約 ${k(M.msLife(10) * 1000)} 百萬年。最小的紅矮星發光的時間，遠比宇宙到目前為止存在的時間還長。</p>
      <p><b>它們如何結束</b>也取決於質量。像太陽這樣的恆星會變成白矮星。質量超過約 ${M.SN_MIN} 太陽質量的恆星，會以<b>超新星</b>結束，留下中子星或黑洞。</p>`,
    cam: { target: [ST.hr, 0.2, 0], az: 0, el: 4, dist: 34 }, lit: 'probe', look: {}, scene: 'hr',
    fig: "赫羅圖",
  },
  {
    kicker: '1.5', title: "元素從哪裡來", sub: "在大霹靂、恆星與它們的爆炸中製造",
    body: `
      <p class="lede">大霹靂幾乎只製造出氫與氦，另有微量的鋰。幾乎所有其他元素，你體內的碳、你呼吸的氧、你血液中的鐵，都是後來在恆星內部製造的：<b>恆星核合成</b>。</p>
      <p><b>從氦到碳。</b>當恆星的核心耗盡氫時，它會收縮並升溫，直到氦能夠融合。3 個氦-4 原子核（α 粒子）結合成碳-12，也就是圖中的<b>三重 α 過程</b>：</p>
      <div class="eq">${tex(String.raw`3(${M.MASS.He}) - ${M.C12} = ${M.DM3.toFixed(6)}\ \text{u}`)}</div>
      <p>那些質量變成了 ${M.E3_MEV.toFixed(2)} MeV 的能量。再把另一個氦原子核加到碳上，就形成氧。</p>
      <p><b>殼層。</b>質量超過太陽約 ${M.SN_MIN} 倍的恆星會走得更遠。每當一種燃料耗盡，核心就收縮、升溫，並開始融合上一階段的灰燼，而較早的燃料則在它周圍的殼層中繼續燃燒，就像洋蔥的層層結構：氫、氦、碳、氧與氖、矽，而中心是鐵。</p>
      <p><b>為什麼鐵是終點。</b>鐵與鎳的原子核是所有原子核中結合得最緊的（鐵-56 每核子約 ${M.BIND.Fe56} MeV）。把較輕的原子核朝它們融合會釋放能量；把鐵融合成更重的任何東西則需要吸收能量。沒有能量可以支撐，約 ${M.CHANDRA} 太陽質量的鐵核會在不到 1 秒內坍縮，恆星以<b>超新星</b>爆炸。</p>
      <p><b>比鐵更重的元素。</b>鐵之後的元素在原子核捕獲中子時形成：在巨星中緩慢進行（s 過程），在超新星與中子星碰撞中則迅速進行（r 過程），地球上許多金、鉑與鈾就來自這裡。爆炸與恆星風把這一切散布到太空中，在那裡聚集成新的恆星與行星。</p>
      <p><b>證據</b>在星光中：每種元素吸收與發出自己的一組波長，所以恆星的<b>光譜</b>顯示它由什麼組成。老恆星的重元素比像太陽這樣的年輕恆星少，因為太陽是由已被前幾代恆星充實過的氣體形成的。</p>`,
    cam: { target: [ST.nucleo + 4.8, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'alpha', look: {}, scene: 'nucleo',
    fig: "大質量恆星的殼層",
  },
];

export const PLATES = {
  // 1.1
  core: { text: "太陽的核心，延伸到約半徑的四分之一。只有在這裡，才熱而緻密到足以讓氫融合。", facts: () => [['temperature', `${S.core} 百萬 K`], ["質量轉成能量", `${sci(M.LOSS)} kg/s`]] },
  radiate: { text: "輻射層。能量以光的形式向外移動，被吸收並朝隨機方向重新發出，所以需要數千年才能穿過。", facts: () => [['extent', `半徑的 ${S.coreR}–${S.radR}`]] },
  convect: { text: "對流層。從下方被加熱的氣體上升，在表面放出熱量後再次下沉，形成的對流胞在表面上呈現為米粒組織。", facts: () => [['surface', `${k(S.surface)} K`]] },
  photon: { text: "一顆光子的路徑，畫得比實際短得多：先從核心隨機漫步而出，然後搭上對流向上，再用 8 分鐘到達地球。", facts: () => [["太陽到地球", `${F(M.LIGHT_S / 60)} minutes`]] },
  fuse: { text: "質子–質子鏈的淨反應：4 個質子變成 1 個氦-4 原子核（2 個質子、2 個中子），損失的質量以能量釋出。", facts: () => [["損失的質量", pct(M.DM_FRAC)], ["每個 He 的能量", `${F(M.E_MEV)} MeV`]] },
  // 1.2
  sunball: { text: "太陽向所有方向均勻輻射，所以它的總功率散布在周圍的一個球面上。", facts: () => [['luminosity', `${sci(S.L)} W`]] },
  squares: { text: "同樣的光在 d 處穿過 1 個方格，在 2d 處穿過 4 個，在 3d 處穿過 9 個：每個方格的能量以 1/d² 減小。", facts: () => [["在 2d 處", '1/4'], ["在 3d 處", '1/9']] },
  light: { text: "光在行進時保有它的能量；它只是散布到更大的面積上。", facts: () => [["在地球處", `${k(M.SOLAR)} W/m²`]] },
  // 1.3
  timeline: { text: "太陽以十億年為單位的一生，從坍縮的雲到冷卻中的白矮星。", facts: () => [["今日的年齡", `${S.age} 十億年`]] },
  proto: { text: "原恆星：一團在重力下坍縮的氣體與塵埃雲，收縮時升溫，直到核心達到數百萬克耳文，融合開始。", facts: () => [] },
  main: { text: "主序：氫在核心穩定地融合。這是恆星一生的大部分時間。", facts: () => [['length', `約 ${S.life} 十億年`]] },
  giant: { text: "紅巨星：核心的氫耗盡，核心收縮，外層膨脹並冷卻。", facts: () => [['radius', `約為現在的 ${M.GIANT_R} ×`]] },
  dwarf: { text: "白矮星：剩下的核心，不再融合，只靠儲存的熱發光。", facts: () => [['mass', `約 ${M.DWARF.mass} 個太陽`]] },
  today: { text: "太陽現在的位置。", facts: () => [['age', `${S.age} 十億年`]] },
  star: { text: "太陽一生中的大小，示意：紅巨星畫得比它將來的大小小得多。", facts: () => [] },
  // 1.4
  mainseq: { text: "在核心融合氫的恆星落在這條帶上，從冷而暗的紅矮星（右下）到熱而亮的藍色恆星（左上）。", facts: () => [["經驗法則", "L ≈ M^3.5"]] },
  stars: { text: "6 顆真實的恆星，使用四捨五入的星表數值。", facts: () => M.STARS.map(s => [s.name, `${k(s.T)} K，${s.L < 1 ? s.L : k(s.L)} L☉`]) },
  probe: { text: "一顆所示質量的主序星：越重的恆星越熱、亮得多，壽命也短得多。", facts: s => { const m = M.hrM(s.c); return [['mass', `${F(m, 2)} 個太陽`], ['luminosity', `${m < 2 ? F(M.lum(m), 2) : k(M.lum(m))} 個太陽`], ['lifetime', `${F(M.msLife(m), M.msLife(m) < 1 ? 3 : 1)} 十億年`]]; } },
  // 1.5
  ...Object.fromEntries(M.SHELLS.map(s => [s.key, { text: `${s.name} 殼層，${s.key === 'sFe' ? "核心" : 'fusing'}：${s.fuses}。`, facts: () => [['element', s.el]] }])),
  alpha: { text: "3 個氦-4 原子核形成 1 個碳-12 原子核；損失的質量以能量釋出。", facts: () => [["損失的質量", `${M.DM3.toFixed(6)} u`], ['energy', `${M.E3_MEV.toFixed(2)} MeV`]] },
};
