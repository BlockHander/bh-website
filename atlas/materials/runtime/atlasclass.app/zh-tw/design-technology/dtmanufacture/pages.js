// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, k = M.k, Tn = M.TURN, P = M.PRINT, I = M.INJ, G = M.GLUE, C = M.CNC, Co = M.COST, Tk = M.TAKT, D = M.DFA;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "第 8 章", title: "製造與生產", sub: "設計如何變成產品",
    body: `
      <p class="lede">每件產品都是由三件事的某種組合製成的：切去材料、新增材料，或把材料成形，然後再把零件連接起來。</p>
      <p>本章講這些<b>製造技術</b>：<b>去除</b>（車削、銑削、鑽孔）、<b>增材</b>（3D 列印）、<b>成形</b>（鑄造、射出成型、真空成型、擠出）與<b>連接</b>，以及 <b>CNC</b> 機床與 <b>CAD/CAM</b> 如何把電腦模型與機器聯繫起來。</p>
      <p>然後轉向<b>生產系統</b>：單件、批量、大量與連續生產；單件成本如何隨產量下降，並算出<b>損益平衡點</b>；<b>精益</b>生產、<b>準時制</b>與<b>自動化</b>。最後是<b>面向製造的設計</b>：設計出容易、便宜地製造與裝配的產品。</p>`,
    cam: { target: [ST.wasting, 2.6, 0], az: 24, el: 16, dist: 48 }, lit: 'tool', look: {}, scene: 'wasting',
    fig: "在車床上車削的棒料",
  },
  {
    kicker: "A4.1 · IB Design Technology HL", title: "切削加工", sub: "把材料切除",
    body: `
      <p class="lede"><b>去除</b>（減材）加工通過去掉材料來得到形狀：鋸、鑽、在車床上<b>車削</b>、<b>銑削</b>、雕刻、雷射切割。</p>
      ${tbl(['process', "如何切削", 'makes'], [["<b>車削</b>", "工件旋轉；刀具沿它進給", "圓形零件：軸、銷、旋鈕"], ["<b>銑削</b>", "旋轉的多齒刀具在固定的工件上移動", "平面、槽、凹腔"], ["<b>鑽孔</b>", "旋轉的鑽頭向下鑽入", 'holes'], ["<b>雷射切割</b>", "聚焦的光束熔化或燒出一條線", "由板材得到的平面輪廓"]])}
      <p>把一根 ${Tn.D0} mm 的鋁棒沿 ${Tn.L} mm 長度車到 ${Tn.D1} mm，會損失</p>
      <div class="eq">${tex(String.raw`V = \frac{\pi}{4}(${Tn.D0}^2 - ${Tn.D1}^2)\times${Tn.L} = ${k(Tn.Vcut)}\ \text{mm}^3`)}</div>
      <p>也就是這段棒料的 ${r0(Tn.frac * 100)}%，變成<b>切屑</b>。在 ${Tn.n} rpm 時，它的表面經過刀具的速度是 π × ${Tn.D0 / 1000} m × ${Tn.n} = ${r0(Tn.v)} m/min，即切削速度。</p>
      <p>去除加工精確，表面光潔，幾乎適用於任何固體材料，而且毛坯容易買到。但對複雜形狀來說它很慢，還浪費材料（金屬切屑至少可以回收）。</p>`,
    cam: { target: [ST.wasting, 2.8, 0], az: 16, el: 12, dist: 40 }, lit: 'swarf', look: {}, scene: 'wasting',
    fig: "把棒料車細",
  },
  {
    kicker: "A4.1 · IB Design Technology HL", title: "附加", sub: "一層一層地堆疊成形",
    body: `
      <p class="lede"><b>增材製造</b>（3D 列印）根據 CAD 模型，一次一薄層地造出零件，只把材料放在零件需要的地方。</p>
      ${tbl(['process', "運作方式", 'materials'], [["<b>FDM</b>", "加熱的噴嘴擠出一根塑膠絲", "PLA、ABS、PETG"], ["<b>SLA</b>", "雷射或光使液態樹脂固化", "光敏樹脂"], ["<b>SLS</b>", "雷射熔合一層粉末", "尼龍、金屬粉末"]])}
      <p>列印時間主要取決於層數。一個高 ${P.h} mm 的零件，層厚 ${P.layer} mm，需要 ${P.h} ÷ ${P.layer} = ${P.layers} 層；每層約 ${P.perLayer} s，則</p>
      <div class="eq">${tex(String.raw`t = ${P.layers}\times${P.perLayer}\ \text{s} = ${k(P.layers * P.perLayer)}\ \text{s} = ${f(P.time, 1)}\ \text{h}`)}</div>
      <p>層厚減半，時間翻倍，但曲面上的臺階會更平滑。</p>
      <p>增材不需要工裝，所以每個零件都可以不同：非常適合原型、單件與切削或模塑做不出的複雜內部形狀。它每個零件都很慢，層間使零件在跨層方向上更弱，表面也比機加工或模塑粗糙。</p>`,
    cam: { target: [ST.additive, 3.2, 0], az: 24, el: 18, dist: 38 }, lit: 'printed', look: {}, scene: 'additive',
    fig: "一個逐層列印的零件",
  },
  {
    kicker: "A4.1 · IB Design Technology HL", title: "鑄造與模塑", sub: "讓液態材料凝固成形",
    body: `
      <p class="lede"><b>成形</b>加工不去除任何材料來塑造形狀：把材料熔化後在模具中凝固，或者把它軟化後壓、吹或拉成形。</p>
      ${tbl(['process', 'how', 'examples'], M.PROCESSES.slice(0, 4).map(([n, h, e]) => [`<b>${n}</b>`, h, e]))}
      <p>圖中演示一個<b>射出成型</b>週期：模具合緊，螺桿把熔融塑膠推入，零件冷卻定型，模具打開，頂針把零件頂出。${I.cycle} s 的週期、${I.cavities} 個型腔的模具，每小時做出</p>
      <div class="eq">${tex(String.raw`\frac{3600\ \text{s}}{${I.cycle}\ \text{s}}\times${I.cavities} = ${k(I.perHour)}\ \text{parts an hour}`)}</div>
      <p>鋼模精密而昂貴（幾千到幾十萬美元），所以射出成型只有在大批量時才劃算；一旦達到，零件便宜、精確，出模即成品，卡扣與凸臺之類的特徵也不需要另外裝配。</p>`,
    cam: { target: [ST.molding - 3, 3, 0], az: 14, el: 12, dist: 50 }, lit: 'melt', look: {}, scene: 'molding',
    fig: "一個射出成型循環",
  },
  {
    kicker: "A4.1 · IB Design Technology HL", title: "真空成型與擠出", sub: "板材與型材",
    body: `
      ${tbl(['process', 'how', 'examples'], M.PROCESSES.slice(4).map(([n, h, e]) => [`<b>${n}</b>`, h, e]))}
      <p><b>真空成型</b>：把熱塑性板材（HIPS、PETG、亞克力）夾緊，加熱到變軟，<b>成型模</b>升起頂入板材；下面的空氣被抽走，把板材緊緊地吸附在上面。成型模需要<b>拔模斜度</b>（帶錐度的側面）與圓角，零件才能取下來，而深的形狀會使板材變薄。模具很便宜（甚至可以用木頭或 MDF），所以適合小批量的托盤、包裝和罩殼。</p>
      <p><b>擠出</b>是把材料壓過成形的<b>模口</b>，像從管子裡擠牙膏，做出一根全長截面都相同的長件。塑膠管、窗框、鋁型材與橡膠密封條都是擠出的，然後再切成定長。它是連續的：每分鐘 ${M.EXT.speed} m，一條生產線每小時做出 ${M.EXT.perHour} m。</p>
      <p><b>彎曲</b>與<b>衝壓</b>也能不加熱（金屬）或加熱（亞克力的線彎曲）地使板材成形。</p>`,
    cam: { target: [ST.vacuum - 0.5, 3, 0], az: 18, el: 14, dist: 52 }, lit: 'sheet', look: {}, scene: 'vacuum',
    fig: "真空成型與擠出",
  },
  {
    kicker: "A4.1 · IB Design Technology HL", title: "連接", sub: "永久連接與臨時連接",
    body: `
      ${tbl(['method', 'type', 'notes'], M.JOINS.map(([n, t, d]) => [`<b>${n}</b>`, t, d]))}
      <p><b>永久性</b>接頭不損壞就無法拆開；<b>臨時性</b>接頭可以拆開，用於維修、升級或產品壽命結束時的回收，這也是設計者越來越多地選擇螺釘與卡扣而不是膠水的原因。</p>
      <p>膠接接頭的設計要讓膠水在大面積上受<b>剪切</b>。搭接 ${G.w} × ${G.l} mm、環氧膠剪力強度約 ${G.tau} MPa 的搭接接頭，能承受</p>
      <div class="eq">${tex(String.raw`F = \tau A = ${G.tau}\ \text{N/mm}^2\times(${G.w}\times${G.l})\ \text{mm}^2 = ${k(G.F)}\ \text{N}`)}</div>
      <p>搭接面積加倍，承載也加倍。膠水抗<b>剝離</b>很弱，所以接頭的形狀要設計得避免剝離。</p>`,
    cam: { target: [ST.joining, 2.4, 0], az: 16, el: 18, dist: 50 }, lit: 'glue', look: {}, scene: 'joining',
    fig: "一個鉚釘、一個螺栓與一處膠接",
  },
  {
    kicker: "A4.1 · IB Design Technology HL", title: "CNC 與 CAD/CAM", sub: "從模型到機器",
    body: `
      <p class="lede"><b>CAD</b>（電腦輔助設計）給零件建模。<b>CAM</b>（電腦輔助製造）軟體把模型變成<b>刀具路徑</b>，並寫成 <b>G 碼</b>，即帶編號的動作，供 <b>CNC</b>（電腦數值控制）機床執行：雕刻機、銑床、車床、雷射切割機與 3D 行印機。</p>
      <p>像 <code>G01 X200 Y0 Z−2 F${C.feed}</code> 這樣的一行，意思是：沿直線移動到 X = 200、Y = 0 mm，深度 2 mm，進給速度每分鐘 ${C.feed} mm。</p>
      <p>圖中雕刻一個 ${C.w} × ${C.h} mm 的矩形，深 ${C.depth} mm，每刀 ${C.step} mm。每一刀走完 ${C.per} mm 的周長：</p>
      <div class="eq">${tex(String.raw`t = \frac{${C.depth}}{${C.step}}\times\frac{${C.per}\ \text{mm}}{${C.feed}\ \text{mm/min}} = ${C.passes}\times${f(C.per / C.feed, 1)} = ${f(C.time, 1)}\ \text{min}`)}</div>
      <p>CNC 精確而且<b>可重複</b>：第一百個零件與第一個一樣。程式可以編輯並重複使用，一位操作員可以操作幾台機床，複雜的形狀也不需要額外的技能。機床昂貴，除試與程式設計也需要時間，所以簡單零件的極小批量，可能仍然用手工製作。</p>`,
    cam: { target: [ST.cnc, 1.6, 0], az: 18, el: 40, dist: 40 }, lit: 'groove', look: {}, scene: 'cnc',
    fig: "CNC 雕刻機分多道切削",
  },
  {
    kicker: "B4.1 · IB Design Technology HL", title: "生產規模", sub: "單件、批量、大量、連續",
    body: `
      ${tbl(['scale', "它是什麼", 'examples'], M.SCALES.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>隨著規模的擴大，每件產品的成本下降，因為工裝、機器與除試的固定成本由更多的產品分擔；但系統也變得沒那麼靈活。</p>
      <ul>
        <li><b>單件生產</b>：熟練的勞動力、通用工具、每件成本高，但正好是客戶想要的。</li>
        <li><b>批量生產</b>：夾具、樣板與模具使每一批更快；批次之間要調整生產線，這會造成停工時間。</li>
        <li><b>大量生產</b>：專用機器、生產線，以及半熟練或自動化的作業；投資巨大，每件成本極低。</li>
        <li><b>連續生產</b>：工廠不停歇地運轉，因為讓熔爐或造紙機停下再重啟的代價太大。</li>
      </ul>`,
    cam: { target: [ST.scales - 1, 3.6, 0], az: 0, el: 12, dist: 54 }, lit: 's_mass', look: {}, scene: 'scales',
    fig: "四種生產規模",
  },
  {
    kicker: "B4.1 · IB Design Technology HL", title: "成本與產量", sub: "損益平衡圖",
    body: `
      <p class="lede">每種工藝都有<b>固定成本</b>（工裝、除試），只付一次；還有<b>可變成本</b>（材料、機時、人工），每個零件都要付。單件成本是</p>
      <div class="eq">${tex(String.raw`\text{cost per part} = \frac{\text{fixed cost}}{n} + \text{variable cost}`)}</div>
      <p>以一個塑膠外殼為例（假想數字）。<b>3D 列印</b>：除試約 $${Co.fdm[0]}，每個零件 $${Co.fdm[1]}。<b>射出成型</b>：一副 $${k(Co.inj[0])} 的模具，之後每個零件 $${f(Co.inj[1], 2)}。做 100 個時，總成本分別是 $${f(M.perUnit(Co.fdm, 100), 2)} 與 $${f(M.perUnit(Co.inj, 100), 2)} 每個；做 5,000 個時，是 $${f(M.perUnit(Co.fdm, 5000), 2)} 與 $${f(M.perUnit(Co.inj, 5000), 2)}。兩者在總成本相等處達到損益平衡：</p>
      <div class="eq">${tex(String.raw`${Co.fdm[0]} + ${Co.fdm[1]}n = ${Co.inj[0]} + ${Co.inj[1]}n \;\Rightarrow\; n = \frac{${Co.inj[0]} - ${Co.fdm[0]}}{${Co.fdm[1]} - ${Co.inj[1]}} \approx ${k(Co.n)}`)}</div>
      <p>此時每個零件約 $${f(Co.c, 2)}。低於約 ${k(Co.n)} 個零件時，列印更便宜；高於它，射出成型勝出，而且模具成本被攤得越薄，就越便宜。這就是為什麼原型與小批量用列印或機加工，批量生產的零件用射出成型。</p>`,
    cam: { target: [ST.breakeven, 4.6, 0], az: 0, el: 4, dist: 52 }, lit: 'beven', look: {}, scene: 'breakeven',
    fig: "單件成本與產量的關係",
  },
  {
    kicker: "B4.1 · IB Design Technology HL", title: "精益、JIT 與自動化", sub: "讓生產高效",
    body: `
      <p class="lede"><b>精益生產</b>源於豐田生產方式，它去除一切增加成本卻不增加價值的東西。它列出了七種浪費：${M.WASTES.join(', ')}。</p>
      <p><b>準時制</b>（JIT）在需要零件的時候才送到，而不是送進倉庫：很少資金被庫存佔用，故障也能立刻發現，但一次延誤的送貨就會讓生產線停下來。<b>看板</b>卡片發訊號說明何時需要更多零件。<b>節拍時間</b>讓生產線依需求的節奏運轉：</p>
      <div class="eq">${tex(String.raw`\text{takt} = \frac{\text{time available}}{\text{units needed}} = \frac{${Tk.shift}\times3600\ \text{s}}{${Tk.demand}} = ${r0(Tk.t)}\ \text{s per unit}`)}</div>
      <p><b>自動化</b>用機器與<b>機器人</b>完成重複、精確、繁重或危險的工作：焊接車身、噴漆、碼垛。機器人晝夜工作，質量穩定，但購買與程式設計的成本很高，還會取代一些工作；<b>協作機器人</b>則能安全地與人並肩工作。圖中，機器人從傳送帶上取下每個零件，傳送帶正好在需要的時候送來一個，再把它放到托盤上。</p>`,
    cam: { target: [ST.lean + 2.4, 2.4, -1.4], az: 30, el: 20, dist: 44 }, lit: 'robot', look: {}, scene: 'lean',
    fig: "一個機器人在撿取與放置",
  },
  {
    kicker: "C4.1 · IB Design Technology HL", title: "面向製造的設計", sub: "零件更少，裝配更容易",
    body: `
      <p class="lede"><b>面向製造的設計</b>（DfM）使產品容易、便宜地製造；<b>面向裝配的設計</b>（DfA）使它能快速地裝在一起。產品的大部分成本，在設計階段做出的決定中就已經確定了。</p>
      <ul>
        <li><b>減少零件數量</b>：合併零件；用模塑出的卡扣代替增加螺釘。</li>
        <li><b>為工藝而設計</b>：模塑要有拔模斜度與均勻的壁厚；鑽孔用標準孔徑；採用所選工藝能做出的形狀。</li>
        <li><b>為材料而設計</b>：標準的坯料尺寸；更少的不同材料，這也使回收更容易。</li>
        <li><b>為裝配而設計</b>：對稱或有明顯定位特徵、只有一種裝法的零件，自定位的特徵，從一個方向（自上而下）裝配。</li>
      </ul>
      <p>圖中的外殼（時間為典型估計值）原有 ${D.nBefore} 個零件，裝配要 ${D.tBefore} s。改用模塑的卡扣鉤重新設計後，只有 ${D.nAfter} 個，裝配要 ${D.tAfter} s。每年生產 ${k(D.units)} 件，可以節省</p>
      <div class="eq">${tex(String.raw`\frac{(${D.tBefore} - ${D.tAfter})\ \text{s}\times${k(D.units)}}{3600} = ${k(D.hours)}\ \text{h} \approx \$${k(D.saving)}\ \text{at}\ \$${D.rate}/\text{h}`)}</div>
      <p>卡扣連接使模具更複雜，這筆成本只付一次。面向拆卸的設計還會問相反的問題：它能不能被拆開來維修與回收?</p>`,
    cam: { target: [ST.dfm, 1.2, 0], az: 16, el: 18, dist: 50 }, lit: 'after', look: {}, scene: 'dfm',
    fig: "八個零件被重新設計成兩個",
  },
];

export const PLATES = {
  lathe: { text: "車床：卡盤夾住並旋轉工件。", facts: () => [['speed', `${Tn.n} rpm`], ["切削速度", `${r0(Tn.v)} m/min`]] },
  bar: { text: `一根 ${Tn.D0} mm 的鋁棒。`, facts: s => [['turned', `${Tn.L} mm 的 ${r0(100 * M.cutAt(M.U(s, 'wasting')))}%`]] },
  tool: { text: "切削刀具，沿著旋轉的棒料進給。", facts: () => [["切削深度", `${(Tn.D0 - Tn.D1) / 2} mm`]] },
  swarf: { text: "切屑：被切掉的材料，呈碎屑狀。去除加工產生的廢料。", facts: () => [['removed', `${k(Tn.Vcut)} mm³`], ['share', `${r0(Tn.frac * 100)}%`]] },
  printer: { text: "一台 FDM 3D 列印機。", facts: () => [['layer', `${P.layer} mm`]] },
  nozzle: { text: "列印頭描出每一層。", facts: s => [['layer', `${r0(P.layers * M.printAt(M.U(s, 'additive')))} of ${P.layers}`]] },
  printed: { text: "零件，逐層建成。", facts: s => [['height', `${f(P.h * M.printAt(M.U(s, 'additive')), 1)} mm`], ["列印時間", `${f(P.time, 1)} h`]] },
  barrel: { text: "加熱的料筒與螺桿：熔化並注射。", facts: () => [] },
  mold: { text: "鋼模：兩個半模。", facts: s => [['stage', M.stageAt(M.U(s, 'molding'))]] },
  melt: { text: "模塑件：熔融塑膠在型腔中凝固定型。", facts: () => [['cycle', `${I.cycle} s`], ["每小時零件數", k(I.perHour)]] },
  ejector: { text: "頂針把零件頂出。", facts: () => [] },
  former: { text: "成型模，側面帶拔模斜度。", facts: () => [] },
  sheet: { text: "熱塑性板材：被加熱，然後被真空吸到成型模上。", facts: () => [] },
  heater: { text: "加熱器。", facts: () => [] },
  extrusion: { text: "擠出的 U 形槽：整條截面相同。", facts: () => [['speed', `${M.EXT.speed} m/min`], ["一小時", `${M.EXT.perHour} m`]] },
  rivet: { text: "鉚釘：永久連接。", facts: () => [] },
  bolt: { text: "螺母與螺栓：臨時連接。", facts: () => [] },
  glue: { text: "一處膠接搭接接頭，受剪切。", facts: () => [['area', `${f(G.A, 1)} mm²`], ['strength', `${k(G.F)} N`]] },
  stock: { text: "毛坯，夾在工作檯上。", facts: () => [] },
  groove: { text: "切削一道一道加深。", facts: s => [['pass', `${Math.min(Math.floor(M.U(s, 'cnc') / 0.9 * C.passes), C.passes - 1) + 1} of ${C.passes}`], ['time', `${f(C.time, 1)} min`]] },
  spindle: { text: "主軸與刀具，由 G 碼驅動移動。", facts: () => [['feed', `${C.feed} mm/min`]] },
  ...Object.fromEntries(M.SCALES.map(([n, d, e]) => [`s_${n}`, { text: `${cap(n)}生產：${d}。`, facts: () => [['examples', e]] }])),
  c_fdm: { text: "3D 列印：固定成本低，單件成本高。", facts: s => { const n = M.nAt(M.U(s, 'breakeven')); return [['parts', k(n)], ['each', `$${f(M.perUnit(Co.fdm, n), 2)}`]]; } },
  c_inj: { text: "射出成型：固定成本高，單件成本低。", facts: s => { const n = M.nAt(M.U(s, 'breakeven')); return [['parts', k(n)], ['each', `$${f(M.perUnit(Co.inj, n), 2)}`]]; } },
  beven: { text: "損益平衡：兩者的單件成本相同。", facts: () => [['parts', k(Co.n)], ['each', `$${f(Co.c, 2)}`]] },
  volume: { text: "正在考慮的產量。", facts: s => [['parts', k(M.nAt(M.U(s, 'breakeven')))]] },
  robot: { text: "一條工業機器人手臂。", facts: () => [['takt', `${r0(Tk.t)} s`]] },
  conveyor: { text: "準時送來零件的傳送帶。", facts: () => [] },
  pallet: { text: "機器人裝載的托盤。", facts: () => [] },
  before: { text: "原來的外殼。", facts: () => D.before.map(([n, c, s]) => [`${c} × ${n}`, `${c * s} s`]) },
  after: { text: "為裝配重新設計：卡扣鉤模塑在底座上。", facts: () => [...D.after.map(([n, c, s]) => [`${c} × ${n}`, `${c * s} s`]), ["節省一年", `${k(D.hours)} h`]] },
};
