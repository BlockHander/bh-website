// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, S = M.SHELF, R = M.ROD, Fo = M.FOS, Tr = M.TRUSS, St = M.STOOL, B = M.BEAM;
const cap = s => s[0].toUpperCase() + s.slice(1);
const [FLAT, EDGE, IB] = M.SECTIONS;
const thDeg = Tr.th * 180 / Math.PI;

export const PAGES = [
  {
    kicker: "第 5 章", title: "結構", sub: "產品如何承受載荷",
    body: `
      <p class="lede">擱板、椅子、腳踏車車架與瓶子都是結構：它們把載荷傳到地面，而不斷裂，也不過分彎曲。</p>
      <p>本章跟著載荷穿過一個結構。它把<b>載荷</b>分成靜載與動載、恆載與活載，並說出它們在構件內部引起的五種<b>力</b>。它用<b>應力</b>、<b>應變</b>與<b>楊氏模量</b>來度量這些力的作用，並加入<b>安全係數</b>。</p>
      <p>然後看形狀：<b>框架</b>、<b>殼體</b>與<b>重力</b>結構，為什麼<b>三角形</b>使框架堅固，如何求出簡單<b>桁架</b>中的力，為什麼<b>工字形截面</b>的樑比同樣重的木板更剛，以及設計師如何為產品選擇結構。</p>`,
    cam: { target: [ST.loads, 3, 0], az: 16, el: 16, dist: 46 }, lit: 'books', look: {}, scene: 'loads',
    fig: "受載的擱板",
  },
  {
    kicker: "A3.2 · IB Design Technology HL", title: "載荷", sub: "靜載荷與動載荷，恆載荷與活載荷",
    body: `
      <p class="lede"><b>載荷</b>是結構必須承受的力。載荷有兩種分法：依是否變化來分，與依來源來分。</p>
      ${tbl(['load', "它是什麼", "在這塊擱板上"], [
        ["<b>靜載</b>", "穩定的，或變化得很慢，可以當作穩定的", "木板本身，以及立在上面的書"],
        ["<b>動載</b>", "變化很快：衝擊、振動、陣風、移動的載荷", "一個掉落在上面的箱子"],
        ["<b>恆載</b>", "結構自身的重量，以及固定在它上面的一切：永終存在", `板，${S.m} kg`],
        ["<b>活載</b>", "時有時無的載荷：人、存放的物品、雪、車輛", `書，${S.books} kg`],
      ])}
      <p>這塊 ${S.L} m 的擱板重 ${S.m} kg，恆載為 ${S.m} × ${M.G} = ${f(S.Wd, 1)} N。${S.books} kg 的書增加 ${f(S.Wl, 1)} N 的活載。書放在正中間時，每個托架向上頂的力是總數的一半：</p>
      <div class="eq">${tex(String.raw`R = \frac{W_\text{dead} + W_\text{live}}{2} = \frac{${f(S.Wd, 1)} + ${f(S.Wl, 1)}}{2} = ${f(S.R, 1)}\ \text{N}`)}</div>
      <p>突然施加的載荷是動載：一個 ${S.box} kg 的盒子（${f(S.Wb, 1)} N）在剛碰到擱板時鬆手，起初使擱板彎曲的程度是輕輕放下同一個盒子時的<b>兩倍</b>，就像它重 ${f(S.peak, 1)} N，然後才振盪著穩定到靜態值。從一定高度落下，衝擊更大。所以設計師把活載乘以一個動力係數。</p>`,
    cam: { target: [ST.loads, 3.2, 0], az: 0, el: 10, dist: 40 }, lit: 'dropbox', look: {}, scene: 'loads',
    fig: "擱板上的恆載荷、活載荷與動載荷",
  },
  {
    kicker: "A3.2 · IB Design Technology HL", title: "桿件中的力", sub: "拉伸、壓縮、剪切、扭轉、彎曲",
    body: `
      <p class="lede">在結構內部，載荷在每根<b>構件</b>中引起內力。有五種。</p>
      ${tbl(['force', "作用", 'examples'], M.FORCES.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>構件常常依它承受的力來命名：<b>拉桿</b>受拉，<b>壓桿</b>受壓。拉桿可以很細，甚至是纜索，因為受拉的構件不會降曲；壓桿必須粗短或有支撐，因為受壓的細長構件會向側面彎曲，在材料本身被壓碎之前很久就<b>降曲</b>了。</p>
      <p><b>彎曲</b>結合了前兩種。圖中的樑裡，上表面受壓縮短，下表面受拉伸長；兩者正中間沿著<b>中性軸</b>，既不受壓也不受拉。這就是離中性軸遠的材料承擔大部分工作的原因，本章後面的工字形截面就利用了這一點。</p>`,
    cam: { target: [ST.forces, 2.8, 0], az: 6, el: 10, dist: 52 }, lit: 'bending', look: {}, scene: 'forces',
    fig: "五種力",
  },
  {
    kicker: "A3.2 · IB Design Technology HL", title: "應力、應變與剛性", sub: "σ = F/A,ε = ΔL/L,E = σ/ε",
    body: `
      <p class="lede">用同樣材料做的兩根桿，一粗一細，承受同樣的載荷，情形大不相同。<b>應力</b>去掉了尺寸的影響：它是截面上每平方毫米所受的力。</p>
      <p>一根 ${R.d} mm 的鋁製吊桿，長 ${R.L / 1000} m，承受 ${R.F} N:</p>
      <div class="eq">${tex(String.raw`A = \frac{\pi d^2}{4} = \frac{\pi (${R.d})^2}{4} = ${f(R.A, 1)}\ \text{mm}^2, \qquad \sigma = \frac{F}{A} = \frac{${R.F}}{${f(R.A, 1)}} = ${f(R.sigma, 1)}\ \text{MPa}`)}</div>
      <p><b>應變</b>是伸長量佔長度的比例，ε = Δ<i>L</i>/<i>L</i>。材料處於彈性階段時，應力與應變成正比，它們的比值就是<b>楊氏模量</b> <i>E</i>，即材料的剛性。對鋁來說 <i>E</i> ≈ ${R.E} GPa = ${R.E * 1000} MPa:</p>
      <div class="eq">${tex(String.raw`\varepsilon = \frac{\sigma}{E} = \frac{${f(R.sigma, 1)}}{${R.E * 1000}} = ${f(R.eps * 1000, 3)}\times10^{-3}, \qquad \Delta L = \varepsilon L = ${f(R.eps * 1000, 3)}\times10^{-3}\times${R.L} = ${f(R.dL, 2)}\ \text{mm}`)}</div>
      <p>在圖上，桿沿著斜率為 <i>E</i> 的直線往上爬。它的<b>降服強度</b>約為 ${R.sy} MPa，就是這條直線的終點：載荷超過它，卸載後桿就會保持伸長。</p>`,
    cam: { target: [ST.stress - 1.4, 4.2, 0], az: 0, el: 6, dist: 44 }, lit: 'rod', look: {}, scene: 'stress',
    fig: "一根吊桿及其應力–應變線",
  },
  {
    kicker: "A3.2 · IB Design Technology HL", title: "安全係數", sub: "設計時遠低於破壞點",
    body: `
      <p class="lede">真實的載荷比預期的大，材料有缺陷，計算也做了簡化。所以結構的設計要使它只在工作載荷的若干倍時才失效。這個比值就是<b>安全係數</b>：</p>
      <div class="eq">${tex(String.raw`\text{FoS} = \frac{\text{failure stress}}{\text{working stress}} = \frac{\text{failure load}}{\text{working load}}`)}</div>
      <p>對 ${R.d} mm 的吊桿，安全係數 = ${R.sy} ÷ ${f(R.sigma, 1)} = <b>${f(Fo.now, 2)}</b>。如果任務書要求係數為 ${Fo.need}，工作應力最多是 ${R.sy} ÷ ${Fo.need} = ${f(R.sy / Fo.need, 1)} MPa，所以桿需要</p>
      <div class="eq">${tex(String.raw`A \ge \frac{F \times \text{FoS}}{\sigma_y} = \frac{${R.F}\times${Fo.need}}{${R.sy}} = ${f(Fo.Areq, 1)}\ \text{mm}^2 \;\Rightarrow\; d \ge ${f(Fo.dreq, 2)}\ \text{mm}`)}</div>
      <p>下一個更大的標準尺寸是 ${Fo.d2} mm：應力 ${f(Fo.s2, 1)} MPa，安全係數 ${f(Fo.fos2, 2)}。</p>
      ${tbl(['use', "典型安全係數"], M.FOS_TYPICAL)}
      <p>更高的係數要花更多的材料、質量與錢；更低的係數則需要更好的資料、測試與品質控制。飛機可以用較低的係數，因為它們的載荷與材料都被嚴格地了解與檢驗。</p>`,
    cam: { target: [ST.fos - 1, 3.6, 0], az: 0, el: 6, dist: 40 }, lit: 'margin', look: {}, scene: 'fos',
    fig: "工作應力與降服強度的對比",
  },
  {
    kicker: "B3.2 · IB Design Technology HL", title: "框架、殼體與實體", sub: "承載的三種方式",
    body: `
      <p class="lede">無論是天然的還是人造的結構，都用三種方式之一來承載，許多產品把它們結合起來。</p>
      ${tbl(['structure', "如何承載", 'examples'], M.KINDS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <ul>
        <li><b>框架</b>用的材料少：載荷沿著細長的構件傳到節點。它們很輕，用現成的管、桿與型材就容易做出來，但每個節點都必須設計。</li>
        <li><b>殼體</b>又薄又彎；曲面把載荷分散到整個外殼，所以一張薄板也變得很剛。它們適合模塑與衝壓的產品（瓶子、頭盔、車身），但怕尖銳的點載荷，可能降曲或凹陷。</li>
        <li><b>重力</b>結構靠自身的重量抵抗傾覆與滑動。它們簡單耐用，但很重，用的材料多。</li>
      </ul>
      <p>汽車把殼體車身與由門檻與立柱組成的框架結合起來；顯示器支架是框架支臂下的重力底座。</p>`,
    cam: { target: [ST.kinds, 2.4, 0], az: 10, el: 16, dist: 56 }, lit: 'frame', look: {}, scene: 'kinds',
    fig: "一個框架、一個殼體與一個實體",
  },
  {
    kicker: "A3.2 · IB Design Technology HL", title: "三角形化", sub: "為什麼框架由三角形構成",
    body: `
      <p class="lede">由銷釘連接的矩形構件不是結構而是<b>機構</b>：被橫向推動時，它會歪成平行四邊形（<b>歪斜</b>），因為它的角度可以變化，而每根構件都保持長度不變。</p>
      <p><b>三角形</b>做不到這一點。三條定長的邊固定了三個角，所以由銷釘連接的構件組成的三角形是剛性的。加一根<b>對角</b>撐桿，就把方框變成了兩個三角形，側向載荷現在沿著對角線以推力或拉力傳遞，而不是使接頭彎曲。</p>
      <p>圖中兩個框架承受同樣的側向載荷。方框最多歪斜 ${M.RACK}°；有支撐的框架紋絲不動。</p>
      <p>三角形結構無處不在：腳踏車車架的菱形（兩個三角形）、貨架或腳手架的交叉支撐、門的斜撐、屋架、起重機的格構。剛性接頭（焊接或黏接）也能阻止歪斜，但那樣它就必須抵抗彎曲，所以需要比撐桿更多的材料。</p>`,
    cam: { target: [ST.triang + 0.6, 2.8, 0], az: 0, el: 8, dist: 40 }, lit: 'diagonal', look: {}, scene: 'triang',
    fig: "會歪斜的方框與不會歪斜的有支撐方框",
  },
  {
    kicker: "A3.2 · IB Design Technology HL", title: "一個簡單的桁架", sub: "求出各桿件中的力",
    body: `
      <p class="lede"><b>桁架</b>是三角形化的框架，它的構件只承受拉力或壓力。簡單桁架中的力，可以由每個節點上力的平衡得出。</p>
      <p>兩根 ${f(Tr.raft, 1)} m 長的椽在一根 ${Tr.L} m 長的拉桿之上 ${Tr.h} m 處相交，所以每根椽以 θ 角上升，tan θ = ${Tr.h} ÷ ${Tr.L / 2}（θ = ${f(thDeg, 1)}°,sin θ = ${f(Math.sin(Tr.th), 2)},cos θ = ${f(Math.cos(Tr.th), 2)}）。一個載荷 <i>P</i> = ${Tr.P} kN 掛在頂點上。</p>
      <p>由對稱性，每個支座向上頂的力為 <i>P</i>/2 = ${f(Tr.R, 1)} kN。在支座節點處，椽的垂直分量必須與這個反力平衡：</p>
      <div class="eq">${tex(String.raw`F_\text{rafter}\sin\theta = \frac{P}{2} \;\Rightarrow\; F_\text{rafter} = \frac{${f(Tr.R, 1)}}{${f(Math.sin(Tr.th), 2)}} = ${f(Tr.Fr, 1)}\ \text{kN (compression)}`)}</div>
      <p>而它的水平分量由拉桿平衡：</p>
      <div class="eq">${tex(String.raw`F_\text{tie} = F_\text{rafter}\cos\theta = ${f(Tr.Fr, 1)}\times${f(Math.cos(Tr.th), 2)} = ${f(Tr.Ft, 1)}\ \text{kN (tension)}`)}</div>
      <p>椽推節點（箭頭指向節點）；拉桿拉節點（箭頭背離節點）。每根構件的力都比載荷分到的份額大，這裡是它的 ${f(Tr.Fr / Tr.R, 2)} 倍：屋頂越平，sin θ 越小，力就越大。拉桿可以是一根鋼桿；受壓的椽必須抵抗降曲，要做得更深。</p>`,
    cam: { target: [ST.truss, 3, 0], az: 0, el: 6, dist: 34 }, lit: 'rafters', look: {}, scene: 'truss',
    fig: "受載的兩椽桁架",
  },
  {
    kicker: "B3.2 · IB Design Technology HL", title: "樑與工字形截面", sub: "同樣的材料，做成更有剛性的形狀",
    body: `
      <p class="lede">樑靠彎曲把載荷跨過一個縫隙傳遞。它彎曲多少，取決於它的材料（<i>E</i>）、跨度與<b>截面形狀</b>，截面形狀用<b>截面二次矩</b> <i>I</i> 來度量。</p>
      <p><i>I</i> 隨每一小塊材料到中性軸的距離的平方而增大。靠近上下表面的材料（那裡彎曲應力最大）作用最大；靠近中間的材料幾乎沒有幫助。對寬 <i>b</i>、深 <i>h</i> 的矩形，<i>I</i> = <i>bh</i>³/12，所以深度加倍，樑就剛八倍。</p>
      <p>圖中彎曲三根鋁樑，每根的截面都是 ${FLAT.area} mm²（所以質量也相同），跨度 ${B.L} mm，承受 ${B.F} N:</p>
      ${tbl(['section', "<i>I</i> (mm⁴)", "比平板更有剛性", "撓度（mm）"], M.SECTIONS.map(s => [s.n, s.I.toLocaleString('en-US'), `${r0(s.ratio)}×`, f(s.d, 2)]))}
      <p>用 δ = <i>FL</i>³/(48<i>EI</i>) 計算。把木板側立起來，它就剛 ${r0(EDGE.ratio)} 倍；工字形截面把大部分面積放在遠離軸線的兩個<b>翼板</b>裡，用一條薄的<b>腹板</b>連接，不增加任何材料，就又剛了 ${r0(IB.ratio)} 倍。箱形截面與管子的原理相同，還能抵抗扭轉，這就是框架用管的原因。</p>`,
    cam: { target: [ST.beams - 1, 3.3, 0], az: 20, el: 14, dist: 42 }, lit: 'ibeam', look: {}, scene: 'beams',
    fig: "三根面積相同的樑",
  },
  {
    kicker: "B3.2 · IB Design Technology HL", title: "選擇一種結構", sub: "一張露營凳",
    body: `
      <p class="lede">選擇結構，就是把它承載載荷的方式與產品必須做的事相匹配：載荷（以及它們如何變化）、質量、尺寸、成本、可用的材料與工藝，以及使用者如何使用它。</p>
      <p>露營凳必須能承受一個成年人、便於攜帶而且收起來體積小。<b>框架</b>適合它：三條鋁管腿，由座面形成三角形，再配一塊只承受拉力的<b>紡織品</b>座面。三條腿在不平的地面上總能站穩。</p>
      <p>檢查一位 ${St.m} kg 的使用者重重坐下時腿的受力，載荷瞬間加倍（動力係數為 ${St.dyn}）。每條腿與垂直方向成 ${St.ang}° 傾斜：</p>
      <div class="eq">${tex(String.raw`F_\text{leg} = \frac{${St.dyn}\times${St.m}\times${M.G}}{${St.legs}\cos ${St.ang}^\circ} = ${r0(St.leg)}\ \text{N}, \qquad \sigma = \frac{${r0(St.leg)}}{${f(St.A, 1)}\ \text{mm}^2} = ${f(St.sigma, 1)}\ \text{MPa}`)}</div>
      <p>管徑為 ${St.D} mm、壁厚 ${St.t} mm。對照鋁的 ${R.sy} MPa，壓碎方面的安全係數約為 ${r0(St.fos)}；真正的限制是細長腿的降曲與接頭的強度，這些要靠原型來測試。</p>
      <ul>
        <li><b>框架</b>：輕，能收平，用現成的管子便宜；接頭需要設計。</li>
        <li><b>殼體</b>：模塑塑膠凳，可以疊放，只有一個零件，但攜帶起來笨重。</li>
        <li><b>重力</b>：實心的原木座面：穩定而簡單，但重得沒法帶著走。</li>
      </ul>`,
    cam: { target: [ST.choose, 3.6, 0], az: 24, el: 16, dist: 30 }, lit: 'legs', look: {}, scene: 'choose',
    fig: "一張有人坐著的三腳凳",
  },
];

const load = s => { const a = M.shelfAt(M.U(s, 'loads')); return S.Wd + S.Wl * a.books + S.Wb * a.ring; };
export const PLATES = {
  shelf: { text: `擱板：長 ${S.L} m，重 ${S.m} kg。它的重量是恆載，沿著長度分布。`, facts: s => [["恆載荷", `${f(S.Wd, 1)} N`], ["當前總計", `${r0(load(s))} N`]] },
  brackets: { text: "兩個托架把擱板連到牆上與地面上。", facts: s => [['each', `${r0(load(s) / 2)} N`]] },
  deadload: { text: "恆載：結構自身的重量。它從不改變。", facts: () => [['board', `${f(S.Wd, 1)} N`]] },
  books: { text: "活載：書。它們被放上去，也被拿下來。", facts: () => [['books', `${f(S.Wl, 1)} N`]] },
  dropbox: { text: "落上去的盒子是動載：擱板衝過頭，彎到靜彎曲的兩倍，然後振盪著穩定下來。", facts: s => [['box', `${f(S.Wb, 1)} N`], ['peak', `${f(S.peak, 1)} N`], ['now', `${r0(S.Wb * M.shelfAt(M.U(s, 'loads')).ring)} N`]] },
  reactions: { text: "每個托架向上頂的力是總載荷的一半。", facts: s => [['each', `${r0(load(s) / 2)} N`]] },
  ...Object.fromEntries(M.FORCES.map(([n, d, e]) => [n, { text: `${cap(n)} ${d}.`, facts: () => [['examples', e]] }])),
  rod: { text: `一根鋁製吊桿，直徑 ${R.d} mm。它的伸長被放大 200 倍繪製。`, facts: s => { const F = R.F * M.sweep(M.U(s, 'stress'), 0, 1), sg = F / R.A; return [['F', `${r0(F)} N`], ['σ', `${f(sg, 1)} MPa`], ['ΔL', `${f(sg / (R.E * 1000) * R.L, 2)} mm`]]; } },
  beamtop: { text: "吊桿懸掛其上的樑。", facts: () => [] },
  weight: { text: "桿上的載荷。", facts: () => [['maximum', `${R.F} N`]] },
  ssline: { text: "應力對應變：一條斜率為 E 的直線，直到降服強度。", facts: () => [['E', `${R.E} GPa`], ['yield', `${R.sy} MPa`]] },
  working: { text: "在相同載荷下，每根桿的工作應力 F/A。", facts: () => [[`${R.d} mm`, `${f(R.sigma, 1)} MPa`], [`${Fo.d2} mm`, `${f(Fo.s2, 1)} MPa`]] },
  margin: { text: "工作應力與降服之間的餘量。安全係數 = 降服 ÷ 工作。", facts: () => [[`${R.d} mm`, `FoS ${f(Fo.now, 2)}`], [`${Fo.d2} mm`, `FoS ${f(Fo.fos2, 2)}`]] },
  yieldline: { text: "6061-T6 鋁的降服強度（典型值）。", facts: () => [['σ_y', `${R.sy} MPa`]] },
  need: { text: `能保持安全係數為 ${Fo.need} 的最大工作應力。`, facts: () => [['limit', `${f(R.sy / Fo.need, 1)} MPa`], ["最細的桿", `${f(Fo.dreq, 2)} mm`]] },
  sections: { text: "兩根桿的端面。面積隨直徑的平方增大。", facts: () => [[`${R.d} mm`, `${f(R.A, 1)} mm²`], [`${Fo.d2} mm`, `${f(Fo.A2, 1)} mm²`]] },
  ...Object.fromEntries(M.KINDS.map(([n, d, e]) => [n, { text: `${n}結構：${d}。`, facts: () => [['examples', e]] }])),
  kload: { text: "依次壓在每個結構上的一個載荷。", facts: s => [['on', M.KINDS[M.cycle(s, 'kinds', 3).k][0]]] },
  square: { text: "四根構件與四個銷接點：不需要任何構件改變長度，它就能改變形狀。", facts: s => [['lean', `${r0(M.RACK * M.sweep(M.U(s, 'triang'), 0, 1))}°`]] },
  braced: { text: "同一個方框，被分成兩個三角形。它保持形狀。", facts: () => [['lean', '0°']] },
  diagonal: { text: "對角撐桿：一根構件就使框架變得剛性。這樣受推時它是壓桿；反方向受推時，它是拉桿。", facts: () => [] },
  push: { text: "兩個框架上施加相同的側向載荷。", facts: () => [] },
  rafters: { text: "椽以受壓的方式把載荷向下傳到支座。", facts: s => [['force', `${f(Tr.Fr * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN 壓`], ["滿載時", `${f(Tr.Fr, 1)} kN`]] },
  tie: { text: "拉桿把椽的兩腳拉在一起，受拉。", facts: s => [['force', `${f(Tr.Ft * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN 拉`], ["滿載時", `${f(Tr.Ft, 1)} kN`]] },
  supports: { text: "一端是銷，另一端是滾輪，這樣桁架可以自由伸縮。", facts: s => [['each', `${f(Tr.R * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN`]] },
  apexload: { text: "頂點處的載荷。", facts: s => [['P', `${f(Tr.P * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN`]] },
  ...Object.fromEntries(M.SECTIONS.map(x => [x.k, { text: `${cap(x.n)}：截面 ${x.area} mm²。`, facts: () => [['I', `${x.I.toLocaleString('en-US')} mm⁴`], ['deflection', `${f(x.d, 2)} mm`]] }])),
  bsupports: { text: "每根樑兩端下面的支座。", facts: () => [['span', `${B.L} mm`]] },
  bload: { text: "每根樑正中間受同樣的載荷。", facts: () => [['F', `${B.F} N`]] },
  legs: { text: `三條鋁管腿，${St.D} mm × ${St.t} mm，受壓。`, facts: s => [["當前每條腿", `${r0(St.W * M.sitAt(M.U(s, 'choose')) / St.legs / Math.cos(St.ang * Math.PI / 180))} N`], ['design', `${r0(St.leg)} N`]] },
  seat: { text: "腿之間的紡織品座面，受拉。", facts: () => [] },
  sitter: { text: `一位 ${St.m} kg 的坐者。重重坐下會使載荷短暫地加倍。`, facts: s => [["當前載荷", `${r0(St.W * M.sitAt(M.U(s, 'choose')))} N`]] },
};
