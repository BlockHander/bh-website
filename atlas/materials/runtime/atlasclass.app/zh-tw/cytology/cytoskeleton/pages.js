// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "第 5 章", title: "細胞骨架", sub: "細絲、動態不穩定性與馬達蛋白",
    body: `
      <p class="lede">細胞有骨架，但不是固定不變的。三種蛋白質細絲不斷地被組裝又被拆解，讓細胞能維持形狀、改變形狀、爬行、分裂，並把東西從一處運到另一處。</p>
      <p>其中兩種，肌動蛋白絲和微管，具有極性而且是動態的，馬達蛋白會沿著它們行走。第三種，中間絲，是承受張力的繩索。本章先由次單元組裝出各種細絲，再把馬達蛋白放上去。</p>`,
    cam: { target: [ST.fil, 0.2, 0], az: -18, el: 10, dist: 26 }, lit: 'mt', look: {}, scene: 'fil',
    fig: "三種細絲，按比例繪製",
  },
  {
    kicker: '5.1', title: "三種細絲", sub: "肌動蛋白、中間絲、微管",
    body: `
      <p class="lede">每種細絲都是由一種蛋白質次單元聚合而成的聚合物，靠許多弱鍵維繫，所以次單元可以在末端加入或失去，而不會使細絲在中間斷裂。</p>
      <table class="data">
        <tr><th>細絲</th><th>寬度</th><th>次單元</th><th>極性</th><th>馬達蛋白</th></tr>
        ${M.FILAMENTS.map(x => `<tr><td>${x.name}</td><td>${x.d} nm</td><td>${x.sub}</td><td>${x.polar}</td><td>${x.motor}</td></tr>`).join('')}
      </table>
      <p><b>肌動蛋白絲</b>是兩股球狀肌動蛋白互相纏繞而成，沿細絲每個次單元 ${M.ACTIN_RISE} nm：1 微米中約有 ${big(M.ACTIN_PER_UM)} 個次單元。它們形成細胞膜下方的皮層、微絨毛、爬行細胞的前緣，以及使細胞分裂的收縮環。</p>
      <p><b>微管</b>是由 ${M.MT.pf} 條原絲組成的中空管，每條原絲是一排長 ${M.MT.dimer} nm 的 αβ-微管蛋白二聚體。1 微米含有 ${M.MT.pf} × 1,000/${M.MT.dimer} = ${big(M.MT_PER_UM)} 個二聚體。每個二聚體都指向同一個方向，β-微管蛋白朝向<b>正端</b>，所以這根管子有極性。它們從中心體向外放射，組成有絲分裂紡錘體，也是長距離運輸的軌道。</p>
      <p><b>中間絲</b>是由細長的捲曲螺旋蛋白交錯編成的繩索，所以這條繩索沒有極性，也沒有馬達蛋白。它們最堅韌：皮膚和毛髮中的角蛋白、軸突中的神經絲，以及核膜下方的核纖層蛋白。角蛋白 5 或 14 的突變，會使單純型表皮分解性水皰症患者的皮膚一碰就起水泡；核纖層蛋白 A 的突變則會造成早衰症。</p>`,
    cam: { target: [ST.fil, 0.2, 0], az: -10, el: 8, dist: 25 }, lit: 'mt', look: {}, scene: 'fil',
    fig: "肌動蛋白、一條中間絲、一根微管",
  },
  {
    kicker: '5.2', title: "肌動蛋白的組裝", sub: "臨界濃度與踏車",
    body: `
      <p class="lede">細絲的一端獲得次單元的速率與游離單體濃度 <i>c</i> 成正比，失去次單元的速率則是定值。兩者的差就是它生長的速度：</p>
      <div class="eq">${tex(String.raw`\frac{dn}{dt} = k_{\text{on}}\,c - k_{\text{off}}, \qquad C_c = \frac{k_{\text{off}}}{k_{\text{on}}}`)}</div>
      <p>高於<b>臨界濃度</b> <i>C</i><sub>c</sub> 時，這一端生長；低於它時，則縮短。對 ATP-肌動蛋白（Pollard，1986）：</p>
      <table class="data">
        <tr><th>端</th><th><i>k</i><sub>on</sub> (µM⁻¹ s⁻¹)</th><th><i>k</i><sub>off</sub> (s⁻¹)</th><th><i>C</i><sub>c</sub></th></tr>
        <tr><td>正端（倒鉤端）</td><td>${M.ENDS.plus.kon}</td><td>${M.ENDS.plus.koff}</td><td>${f(M.CC_PLUS, 2)} µM</td></tr>
        <tr><td>負端（尖端）</td><td>${M.ENDS.minus.kon}</td><td>${M.ENDS.minus.koff}</td><td>${f(M.CC_MINUS, 2)} µM</td></tr>
      </table>
      <p>兩端不同，是因為次單元加入後不久就會水解它的 ATP。在兩個臨界濃度之間，正端生長而負端縮短。在兩者之間的某一個濃度，獲得剛好等於失去，細絲維持長度不變，而它的次單元不斷流過它：這就是<b>踏車</b>。</p>
      <div class="eq">${tex(String.raw`k^+_{\text{on}}c - k^+_{\text{off}} = k^-_{\text{off}} - k^-_{\text{on}}c \;\Rightarrow\; c = \frac{${M.ENDS.plus.koff} + ${M.ENDS.minus.koff}}{${M.ENDS.plus.kon} + ${M.ENDS.minus.kon}} = ${f(M.C_TREAD, 2)}\ \mu\text{M}`)}</div>
      <p>每一端每秒周轉 ${f(M.FLUX, 2)} 個次單元。在細胞中，有蛋白質引導這個過程：輪廓蛋白（profilin）把單體送到正端，Arp2/3 複合體以 70° 角啟動分支，formin 蛋白建出長而不分支的纜線，絲切蛋白（cofilin）切斷老舊的 ADP 細絲，封端蛋白則封住正端。在爬行細胞的前端，分支網路頂著細胞膜聚合，把它向前推。</p>`,
    cam: { target: [ST.tread, 0.4, 0], az: 0, el: 3, dist: 26 }, lit: 'treadmill', look: {}, scene: 'tread',
    fig: "各端的速率與踏車",
  },
  {
    kicker: '5.3', title: "動態不穩定性", sub: "會生長也會崩解的微管",
    body: `
      <p class="lede">微管不會停在一個固定的長度。它先穩定生長一段時間，然後突然快速縮短，也可能被拯救而再度生長。Tim Mitchison 和 Marc Kirschner 在 1984 年把這稱為<b>動態不穩定性</b>。</p>
      <p>切換的開關是 GTP。微管蛋白二聚體帶著 GTP 加入，不久後便水解它。只要生長快過水解，末端就保有一個 <b>GTP 帽</b>並保持筆直。如果帽失去了，下面傾向於捲曲的 GDP-微管蛋白就會向外剝開，微管隨之解體：這是<b>崩解</b>（catastrophe）。重新得到帽則是<b>拯救</b>（rescue）。</p>
      <p>間期細胞中的典型速率，生長約為 ${M.DYN.grow} µm/min，縮短約為 ${M.DYN.shrink} µm/min（圖中的記錄採用這些數值，細節是虛構的）。以 ${M.DYN.grow} µm/min 生長會增加</p>
      <div class="eq">${tex(String.raw`\frac{${M.DYN.grow}\,000\ \text{nm/min}}{60\ \text{s/min} \times ${M.MT.dimer}\ \text{nm}} \times ${M.MT.pf} = ${big(M.DIMERS_S)}\ \text{dimers per second}`)}</div>
      <p>隨機性正是關鍵：從中心體伸出的微管向每個方向探測細胞，只在有東西穩定它們的末端處存活下來，例如有絲分裂時的動粒。幾種抗癌藥物的作用，就是凍結或阻斷這個過程：</p>
      <table class="data">
        <tr><th>藥物</th><th>作用</th><th>用途</th></tr>
        ${M.DRUGS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>分裂中的細胞受到的打擊最大，因為無法改變長度的紡錘體無法把染色體拉開。</p>`,
    cam: { target: [ST.dyn, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'lengthRecord', look: {}, scene: 'dyn',
    fig: "一根微管的一生",
  },
  {
    kicker: '5.4', title: "馬達蛋白", sub: "驅動蛋白、動力蛋白與肌凝蛋白",
    body: `
      <p class="lede">馬達蛋白把 ATP 轉變成沿著細絲前進的步伐。每一個都結合它的軌道，水解 ATP 時改變形狀，然後放開，一次又一次，始終朝著同一個方向。</p>
      <table class="data">
        <tr><th>馬達蛋白</th><th>軌道</th><th>方向</th><th>工作</th></tr>
        <tr><td>驅動蛋白（大多數）</td><td>微管</td><td>朝正端</td><td>沿軸突向外；紡錘體</td></tr>
        <tr><td>動力蛋白</td><td>微管</td><td>朝負端</td><td>回到細胞本體；纖毛</td></tr>
        <tr><td>肌凝蛋白</td><td>肌動蛋白</td><td>（多半）朝正端</td><td>收縮；運送囊泡</td></tr>
      </table>
      <p><b>驅動蛋白-1</b> 交替跨步行走。它的兩個頭輪流前進：後面的頭越過結合著的那個頭向前擺動 16 nm，而貨物每消耗一個 ATP 就前進 ${M.KIN.step} nm，剛好是一個微管蛋白二聚體的長度。以約 ${M.KIN.speed} µm/s 的速度，那就是</p>
      <div class="eq">${tex(String.raw`\frac{${M.KIN.speed * 1000}\ \text{nm/s}}{${M.KIN.step}\ \text{nm per step}} = ${M.STEPS_S}\ \text{steps (and ATP) per second}`)}</div>
      <p>馬達蛋白在很長的細胞中最重要。腿部運動神經元的軸突可以長達 ${M.AXON.length / 1000} m，而它幾乎所有的蛋白質都是在細胞本體中製造的。由驅動蛋白進行的快速軸突運輸，每天把囊泡運送約 ${M.AXON.fast} mm：走完全程需要 ${f(M.FAST_DAYS)} 天。細胞骨架蛋白的慢速運輸，每天約 ${M.AXON.slow} mm，大約需要 ${f(M.SLOW_YEARS)} 年。</p>
      <p>單一個驅動蛋白在脫落之前可以走大約一百步，所以一個馬達蛋白就能沿著微管把囊泡運送好幾微米。動力蛋白比較大，也比較不規律，常常成組作業。</p>`,
    cam: { target: [ST.kin, 0.6, 0], az: -10, el: 8, dist: 25 }, lit: 'kinesin', look: {}, scene: 'kin',
    fig: "驅動蛋白走向正端",
  },
  {
    kicker: '5.5', title: "纖毛", sub: "9 + 2 軸絲",
    body: `
      <p class="lede">纖毛和鞭毛是由微管組成的鞭子。它們的核心，也就是<b>軸絲</b>，在原生生物、精子和呼吸道中都是一樣的：${M.CIL.doublets} 組雙聯微管圍繞著一對中央微管，即「9 + 2」排列。</p>
      <p>每組雙聯微管帶有一排排<b>軸絲動力蛋白</b>臂，它們在相鄰的雙聯微管上朝其負端行走。如果雙聯微管是自由的，它們會互相滑過；但它們以連接蛋白（nexin）相連並固定在基部，無法滑動，於是滑動變成彎曲。交替在兩側彎曲，形成擺動：一個僵硬的動力衝程和一個捲曲的恢復衝程。</p>
      <p>呼吸道內襯的一個細胞約有 ${M.CILIA_PER_CELL} 根纖毛，每秒擺動約 ${M.CIL.beat} 次，成波浪狀，把一層黏液連同它所困住的灰塵和細菌掃向喉嚨。</p>
      <p>在<b>原發性纖毛運動不良症</b>（卡塔格內綜合徵）中，動力蛋白臂有缺陷。患者有慢性鼻竇和肺部感染，男性通常不孕，因為精子無法游動，而約有一半的人器官位於鏡像的另一側（內臟轉位），因為早期胚胎中的纖毛決定了哪一側是左邊。</p>
      <p>幾乎每個人體細胞也都有單一的<b>初級纖毛</b>（9 + 0，沒有中央微管，沒有馬達蛋白），它不擺動，而是用來感測：它聚集 Hedgehog 等訊號的受體，在腎小管中則感測液體的流動。它的缺陷會造成多囊性腎病。</p>`,
    cam: { target: [ST.cil, 0, 0], az: 0, el: 4, dist: 25 }, lit: 'axoneme', look: {}, scene: 'cil',
    fig: "軸絲與一次擺動",
  },
];

export const PLATES = {
  actin: { text: "兩股肌動蛋白次單元互相纏繞，正端（倒鉤端）在右側。", facts: () => [['width', "7 nm"], ["每 µm", `≈ ${big(M.ACTIN_PER_UM)} 個次單元`]] },
  ifil: { text: "八個捲曲螺旋四聚體纏成一條繩索：沒有極性，沒有馬達蛋白，抗張強度很大。", facts: () => [['width', "10 nm"], ['examples', "角蛋白、波形蛋白、核纖層蛋白"]] },
  mt: { text: "十三條 αβ-微管蛋白原絲（α 為灰色，β 為白色）圍繞著中空的核心，正端在右側。", facts: () => [['width', "25 nm"], ['protofilaments', `${M.MT.pf}`], ["每 µm 的二聚體數", big(M.MT_PER_UM)]] },
  plusEnd: { text: "倒鉤端的生長速率對游離 ATP-肌動蛋白濃度的關係：結合與解離都很快，臨界濃度低。", facts: () => [['k_on', `${M.ENDS.plus.kon} µM⁻¹s⁻¹`], ['k_off', `${M.ENDS.plus.koff} s⁻¹`], ["Cc", `${f(M.CC_PLUS, 2)} µM`]] },
  minusEnd: { text: "尖端：結合較慢，臨界濃度較高。", facts: () => [['k_on', `${M.ENDS.minus.kon} µM⁻¹s⁻¹`], ['k_off', `${M.ENDS.minus.koff} s⁻¹`], ["Cc", `${f(M.CC_MINUS, 2)} µM`]] },
  treadmill: { text: "在踏車濃度下，每當一個次單元離開負端，就有一個次單元（紅色，ATP-肌動蛋白）加入正端：細絲保持長度不變而向前移動。", facts: () => [['concentration', `${f(M.C_TREAD, 2)} µM`], ['flux', `${f(M.FLUX, 2)} subunits/s`]] },
  centrosome: { text: "中心體：一對中心粒，周圍是一團 γ-微管蛋白環複合體，它們啟動微管並固定微管的負端。", facts: () => [['nucleator', "γ-微管蛋白環複合體"]] },
  dynMT: { text: "一根帶有 GTP 帽（紅色）而生長的微管；失去帽後，原絲向外捲曲，微管快速縮短。", facts: s => { const u = M.phase(s.c, M.DYN.run); return [['state', M.growing(u) ? 'growing' : M.lengthAt(u) > 0 ? 'shrinking' : 'gone'], ['length', `${f(M.lengthAt(u), 2)} µm`]]; } },
  lengthRecord: { text: "它在一次歷程中的長度：生長、崩解、快速縮短、拯救、生長，最後完全崩潰。", facts: () => [['growth', `${M.DYN.grow} µm/min`], ['shrinkage', `${M.DYN.shrink} µm/min`]] },
  track: { text: "一條微管軌道，線條標出每個 8 nm 的微管蛋白二聚體。", facts: () => [["正端", 'right']] },
  kinesin: { text: "驅動蛋白-1：兩個頭由捲曲螺旋的柄連接；每個 ATP 使後面的頭移動 16 nm，貨物移動 8 nm。", facts: s => [["已走的步數", `${M.kinStepAt(s.c) % 8}`], ['speed', `${M.KIN.speed} µm/s`], ["每秒步數", `${M.STEPS_S}`]] },
  cargoVes: { text: "一個囊泡被運往正端，如同快速軸突運輸。", facts: () => [["快速運輸", `${M.AXON.fast} mm/day`], ["沿 1 m 長的軸突向下", `${f(M.FAST_DAYS)} days`]] },
  axoneme: { text: "九組雙聯微管（一條 A 管和一條 B 管）圍繞著兩根中央微管，位於纖毛膜之內。", facts: () => [['pattern', '9 + 2'], ["初級纖毛", '9 + 0']] },
  dyneinArms: { text: "每組雙聯微管上的外側與內側動力蛋白臂在相鄰的那組上行走；相連的雙聯微管因而彎曲，而不是滑動。", facts: () => [['direction', "朝負端"]] },
  beat: { text: "一根能動的纖毛：先是筆直的動力衝程，再是捲曲的恢復衝程，把黏液向前推。", facts: () => [["每秒擺動次數", `≈ ${M.CIL.beat}`], ["每個呼吸道細胞的纖毛數", `≈ ${M.CILIA_PER_CELL}`]] },
};
