// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, L = M.LEVER, Bl = M.BELL, S = M.SPUR, C = M.COMP, W = M.WORM, Rk = M.RACK, Bt = M.BELT, Bk = M.BIKE, Tk = M.TACKLE, Gb = M.GEARBOX, Cr = M.CAR;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "第 6 章", title: "機構", sub: "改變運動與力",
    body: `
      <p class="lede">機構接收輸入的運動與力，把它們變成產品所需要的輸出：更快或更慢，更強或更弱，圓周的或直線的，朝這個方向或那個方向。</p>
      <p>本章先講四種<b>運動</b>，然後是最簡單的機構<b>槓桿</b>，以及每個機構共有的概念：<b>機械利益</b>、<b>速比</b>與<b>效率</b>。</p>
      <p>接著講<b>連桿機構</b>、<b>齒輪</b>（圓柱齒輪、惰輪、複合齒輪、蝸桿、齒條與小齒輪、錐齒輪）、<b>帶與鏈</b>，以及<b>凸輪</b>，每種都有算例，最後為一件產品選擇機構。</p>`,
    cam: { target: [ST.motion, 2.6, 0], az: 10, el: 14, dist: 54 }, lit: 'rotary', look: {}, scene: 'motion',
    fig: "四種進行",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "運動的類型", sub: "直線、旋轉、往復、擺動",
    body: `
      ${tbl(['motion', "它是什麼", 'examples'], M.MOTIONS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>大多數機器輸入一種運動，輸出另一種運動。電動機給出<b>旋轉</b>運動；機構可以把它變成線鋸鋸條的<b>往復</b>運動（曲柄滑塊）、汽車車窗的<b>直線</b>運動（齒條與小齒輪），或雨刷的<b>擺動</b>掃動（曲柄搖桿）。</p>
      <p>每個機構還要在力與距離之間做交換。它可以使輸出的力大於輸入的力，但代價是輸出移動的距離更短，所以輸入的功，即力 × 距離，永遠不會少於輸出的功。</p>`,
    cam: { target: [ST.motion, 2.6, 0], az: 0, el: 8, dist: 50 }, lit: 'reciprocating', look: {}, scene: 'motion',
    fig: "直線、旋轉、往復與擺動",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "槓桿", sub: "機械利益與速度比",
    body: `
      <p class="lede"><b>槓桿</b>是繞著一個樞軸（<b>支點</b>）轉動的剛性桿。在一點施加的<b>動力</b>使另一點的<b>負載</b>移動。</p>
      ${tbl(['class', 'arrangement', 'examples'], M.CLASSES.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>對支點取力矩，動力 × 它的距離 = 負載 × 它的距離。一根撐棒，支點動力一側長 ${L.a} m，負載一側長 ${L.b} m，要撐起 ${L.load} N 的負載，需要的動力是</p>
      <div class="eq">${tex(String.raw`E = \frac{${L.load}\times${L.b}}{${L.a}} = ${f(L.effort, 0)}\ \text{N}, \qquad \text{MA} = \frac{\text{load}}{\text{effort}} = \frac{${L.load}}{${f(L.effort, 0)}} = ${f(L.MA, 0)}`)}</div>
      <p><b>機械利益</b>（MA）是負載 ÷ 動力。<b>速比</b>（VR）是動力移動的距離 ÷ 負載移動的距離：這裡動力端擺動的距離是負載端的 ${f(L.MA, 0)} 倍，所以 VR 也是 ${f(L.MA, 0)}。沒有摩擦時 MA = VR；在真實的機構中 MA 更小。</p>
      <p>第 2 類槓桿的 MA 總是大於 1。第 3 類槓桿的 MA 小於 1：它們放棄力來換取距離與速度，你的前臂就是這樣。</p>`,
    cam: { target: [ST.lever + 1.6, 4.4, 0], az: 0, el: 8, dist: 44 }, lit: 'effort', look: {}, scene: 'lever',
    fig: "一個第 1 類槓桿，以及第 2 類與第 3 類",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "連桿機構", sub: "曲柄搖桿與平行運動",
    body: `
      <p class="lede"><b>連桿機構</b>是由樞軸連接起來的一組剛性連桿。它把運動傳到需要的地方，並且可以改變運動的方向、大小或力。</p>
      ${tbl(['linkage', "作用", 'examples'], M.LINKS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p><b>曲柄搖臂</b>是一根 L 形的槓桿，樞軸在曲角處。圖中輸入臂長 ${Bl.a} mm，輸出臂長 ${Bl.b} mm。一個 ${Bl.F} N 的推力移動 ${Bl.x} mm，得到</p>
      <div class="eq">${tex(String.raw`F_\text{out} = ${Bl.F}\times\frac{${Bl.a}}{${Bl.b}} = ${f(Bl.Fout, 0)}\ \text{N}, \qquad x_\text{out} = ${Bl.x}\times\frac{${Bl.b}}{${Bl.a}} = ${f(Bl.xout, 0)}\ \text{mm}`)}</div>
      <p>方向與輸入成直角。如果忽略摩擦，輸入與輸出的功相同，${Bl.F} × ${Bl.x} = ${f(Bl.Fout, 0)} × ${f(Bl.xout, 0)} N mm。</p>
      <p>右邊的<b>平行連桿機構</b>用兩根等長的連桿，兩端的樞軸間距相同：四個樞軸始終構成平行四邊形，所以托盤從盒子裡擺出來時保持水平。</p>`,
    cam: { target: [ST.link, 3.4, 0], az: 0, el: 8, dist: 56 }, lit: 'bellcrank', look: {}, scene: 'link',
    fig: "一個曲柄搖桿與一個平行連桿",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "齒輪", sub: "速度比、惰輪與轉矩",
    body: `
      <p class="lede"><b>圓柱齒輪</b>是裝在平行軸上的帶齒輪子。咬合的齒不會打滑，所以傳動是精確的，兩個齒輪的轉向相反。</p>
      <p>主動輪的每個齒推動從動輪的一個齒，所以它們的轉速與齒數成反比：</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{\text{teeth on driven}}{\text{teeth on driver}} = \frac{${S.z2}}{${S.z1}} = ${f(S.VR, 0)}, \qquad n_\text{out} = \frac{${S.n1}}{${f(S.VR, 0)}} = ${r0(S.n2)}\ \text{rpm}`)}</div>
      <p>輸出轉得慢 ${f(S.VR, 0)} 倍，忽略摩擦時，<b>轉矩</b>（轉動的力）是原來的 ${f(S.VR, 0)} 倍：小齒輪帶動大齒輪是減速成力；大齒輪帶動小齒輪是增速。</p>
      <p>它們之間的 ${S.zi} 齒齒輪是<b>惰輪</b>。它以 ${r0(S.ni)} rpm 轉動，但在比值中被約掉了（${S.zi}/${S.z1} × ${S.z2}/${S.zi} = ${S.z2}/${S.z1}）。它用來使從動輪與主動輪轉向<b>相同</b>，或者跨越兩根軸之間的空隙。</p>`,
    cam: { target: [ST.gears + 1.2, 4.2, 0], az: 0, el: 6, dist: 52 }, lit: 'driven', look: {}, scene: 'gears',
    fig: "一個主動輪、一個惰輪與一個從動輪",
  },
  {
    kicker: "B3.3 · IB Design Technology HL", title: "複合輪系", sub: "小空間裡的大傳動比",
    body: `
      <p class="lede">一對圓柱齒輪很少能給出超過約 6:1 的比值，否則從動輪會變得巨大。<b>複合輪系</b>把兩個齒輪裝在一根軸上，使比值相乘。</p>
      <p>圖中，電動機小齒輪 A（${C.A} 齒）帶動 B（${C.B} 齒）。固定在 B 的軸上的是 C（${C.C} 齒），它帶動 D（${C.D} 齒）。B 與 C 一起轉動。</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{B}{A}\times\frac{D}{C} = \frac{${C.B}}{${C.A}}\times\frac{${C.D}}{${C.C}} = ${f(C.VR1, 0)}\times${f(C.VR2, 0)} = ${f(C.VR, 0)}`)}</div>
      <div class="eq">${tex(String.raw`n_D = \frac{${C.n}\ \text{rpm}}{${f(C.VR, 0)}} = ${r0(C.nD)}\ \text{rpm}`)}</div>
      <p>中間軸的轉速是 ${C.n} ÷ ${f(C.VR1, 0)} = ${r0(C.nB)} rpm。單獨一對齒輪要達到同樣的比值，需要一個 ${C.A * C.VR} 齒的齒輪。每一對咬合都會使方向反轉，所以經過兩對之後，D 與電動機轉向相同。時鐘、食物攪拌器、電動螺絲刀與變速箱都是複合輪系。</p>`,
    cam: { target: [ST.compound + 1.5, 4.6, 0], az: 20, el: 10, dist: 54 }, lit: 'gBC', look: {}, scene: 'compound',
    fig: "一個兩級複合輪系",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "蝸桿、齒條與錐齒輪", sub: "改變軸線或運動方式的齒輪",
    body: `
      ${tbl(['gear', "作用", "用於"], [
        ["<b>蝸桿與蝸輪</b>", "像螺桿一樣的蝸桿驅動軸線成 90° 的蝸輪；一步就得到很大的減速；通常不能反向驅動（自鎖）", "吉他調弦鈕、大門、起重機"],
        ["<b>齒條與小齒輪</b>", "小齒輪在帶齒的桿上轉動：旋轉 ↔ 直線", "汽車轉向、檯鑽、推拉門"],
        ["<b>錐齒輪</b>", "錐形的齒輪，裝在成一定角度（通常是 90°）的軸上", "手搖鑽、汽車差速器"],
      ])}
      <p>單頭<b>蝸桿</b>每轉一圈使蝸輪前進一個齒，所以配 ${W.z} 齒的蝸輪時</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{\text{teeth on wheel}}{\text{starts on worm}} = \frac{${W.z}}{${W.starts}} = ${W.VR}, \qquad ${W.n}\ \text{rpm} \to ${r0(W.nout)}\ \text{rpm}`)}</div>
      <p>代價是效率：蝸桿在蝸輪的齒上滑動，所以大部分輸入以熱的形式損失掉了。</p>
      <p><b>齒條與小齒輪</b>在小齒輪每轉一圈時，使齒條移動小齒輪分度圓的一個周長。一個 ${Rk.z} 齒、模數 ${Rk.m} mm 的小齒輪，分度圓直徑為 ${Rk.z} × ${Rk.m} = ${Rk.d} mm:</p>
      <div class="eq">${tex(String.raw`\text{travel per turn} = \pi d = \pi\times${Rk.d} = ${f(Rk.travel, 1)}\ \text{mm}`)}</div>`,
    cam: { target: [ST.special - 1, 3.8, 0], az: 14, el: 10, dist: 60 }, lit: 'worm', look: {}, scene: 'special',
    fig: "蝸桿與蝸輪、齒條與小齒輪、一對錐齒輪",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "滑輪、皮帶與鏈條", sub: "在相距較遠的軸之間傳動",
    body: `
      <p class="lede"><b>帶</b>把相隔一定距離的兩根軸上的帶輪連起來。兩個輪緣都以帶的速度運動，所以它們的轉速與直徑成反比。</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{\text{driven diameter}}{\text{driver diameter}} = \frac{${Bt.d2}}{${Bt.d1}} = ${f(Bt.VR, 0)}, \qquad n_\text{out} = \frac{${Bt.n1}}{${f(Bt.VR, 0)}} = ${r0(Bt.n2)}\ \text{rpm}`)}</div>
      <p>帶傳動安靜、便宜、不需要潤滑，還能吸收衝擊；平帶或 V 帶在過載時會<b>打滑</b>，這保護了機器，但使比值不精確。齒形（同步）帶不會打滑，所以用在軸必須保持同步的地方，如 3D 列印機。</p>
      <p><b>鏈條與鏈輪</b>用齒以同樣方式工作，所以也不會打滑。在腳踏車上，一個 ${Bk.ring} 齒的鏈盤帶動一個 ${Bk.sprocket} 齒的鏈輪，腳踏板每轉一圈，後輪轉 ${f(Bk.turns, 0)} 圈；一個 ${Bk.wheel} m 的車輪於是滾過</p>
      <div class="eq">${tex(String.raw`${f(Bk.turns, 0)}\times\pi\times${Bk.wheel} = ${f(Bk.dist, 2)}\ \text{m per turn of the pedals}`)}</div>
      <p>這裡的比值是<i>增</i>速：用放棄的力換來速度。</p>`,
    cam: { target: [ST.belt - 0.2, 3.6, 0], az: 0, el: 6, dist: 38 }, lit: 'belt', look: {}, scene: 'belt',
    fig: "皮帶傳動",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "凸輪與從動件", sub: "旋轉運動變成定時的升降",
    body: `
      <p class="lede"><b>凸輪</b>是裝在轉軸上的異形圓盤。靠在它邊緣上的<b>從動件</b>隨著它的轉動而升降，把旋轉運動變成設計者所畫定的任意時序的往復運動。</p>
      ${tbl(['cam', "從動件的運動"], [["<b>偏心輪</b>（偏離中心的圓）", "平滑、連續的上升與下降"], ["<b>梨形</b>", "一段長長的<b>停留</b>（不動），然後上升、下降"], ["<b>蝸牛形（落下）</b>", "緩慢上升，然後突然落下；只能朝一個方向轉"], ["<b>心形</b>", "以恆定速度平穩地上升與下降"]])}
      <p>圖中的梨形凸輪基圓為 ${M.CAM.R0} mm，凸起部分把一個<b>尖頂</b>從動件頂起 ${M.CAM.lift} mm。它的<b>位移圖</b>顯示從動件的升程與凸輪轉角的關係：停留 180°，上升 90°，下降 90°。凸輪轉一圈就是一個週期。</p>
      <p>從動件可以是<b>尖頂</b>（精確但磨損快）、<b>滾子</b>（摩擦小，用於高速凸輪）或<b>平底</b>。它們靠重力或彈簧壓在凸輪上。凸輪控制汽車發動機氣門的時序，也帶動許多自動機械與玩具。</p>`,
    cam: { target: [ST.cam + 1.5, 4.2, 0], az: 0, el: 6, dist: 54 }, lit: 'cam', look: {}, scene: 'cam',
    fig: "梨形凸輪及其位移圖",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "效率", sub: "輸出功除以輸入功",
    body: `
      <p class="lede">摩擦、彎曲與打滑，使每個機構輸入的功有一部分被浪費，大多變成了熱。<b>效率</b>是以有用功的形式輸出的比例：</p>
      <div class="eq">${tex(String.raw`\eta = \frac{\text{useful work out}}{\text{work in}} = \frac{\text{MA}}{\text{VR}}`)}</div>
      <p>圖中的滑輪組有 ${Tk.n} 段繩子吊著動滑輪，所以 VR = ${Tk.VR}。它用 ${Tk.effort} N 的動力吊起 ${Tk.load} N:</p>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${Tk.load}}{${Tk.effort}} = ${f(Tk.MA, 1)}, \qquad \eta = \frac{${f(Tk.MA, 1)}}{${Tk.VR}} = ${r0(Tk.eff * 100)}\%`)}</div>
      <p>把負載吊高 ${Tk.h} m，就要拉 ${f(Tk.n * Tk.h, 1)} m 的繩子：輸入功 ${Tk.effort} × ${f(Tk.n * Tk.h, 1)} = ${r0(Tk.win)} J，輸出的有用功 ${Tk.load} × ${Tk.h} = ${r0(Tk.wout)} J。其餘的 ${r0(Tk.win - Tk.wout)} J 使滑輪的軸承與繩子發熱。</p>
      <p>功率也是如此：一個輸入 ${Gb.pin} W、輸出 ${Gb.pout} W 的變速箱，效率為 ${r0(Gb.eff * 100)}%。潤滑、滾珠軸承與更少的級數能提高效率。</p>`,
    cam: { target: [ST.eff - 0.5, 5, 0], az: 0, el: 6, dist: 52 }, lit: 'work', look: {}, scene: 'eff',
    fig: "一個滑輪組及其做的功",
  },
  {
    kicker: "B3.3 · IB Design Technology HL", title: "選擇機構", sub: "一個玩具車的變速箱",
    body: `
      <p class="lede">選擇機構，要從產品需要的運動與現有的運動出發：運動的種類、速度與力、方向、空間、成本、噪聲與效率。</p>
      <p>一輛玩具車的小電機轉速為 ${Cr.motor} rpm；它的車輪應該以約 ${Cr.wheel} rpm 轉動。它需要</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{${Cr.motor}}{${Cr.wheel}} = ${f(Cr.VR, 0)}`)}</div>
      ${tbl(['option', 'for', 'against'], [
        [`<b>蝸桿與蝸輪</b>，${f(Cr.VR, 0)} 齒`, "一級，結構緊湊，把傳動轉過 90° 傳到車軸", `效率低（典型值約 ${r0(Cr.worm * 100)}%），耗電快`],
        [`<b>複合圓柱齒輪</b>，${Cr.p}→${Cr.g1} 與 ${Cr.p}→${Cr.g2}`, `${Cr.VR1} × ${Cr.VR2} = ${f(Cr.VR1 * Cr.VR2, 0)}；效率約 ${r0(Cr.eff2 * 100)}%（典型值每級 ${r0(Cr.spur * 100)}%）`, "零件更多；需要平行軸"],
        ["<b>帶</b>", "安靜、便宜，靠打滑保護電機", `${f(Cr.VR, 0)}:1 的帶輪會大得離譜`],
      ])}
      <p>對電池供電的玩具，複合輪系勝出：兩個便宜的模塑級給出比值，浪費的能量很少。蝸桿則更適合緩慢、自鎖的傳動，例如車庫門或千斤頂，在那裡防止負載滑回比效率更重要。</p>`,
    cam: { target: [ST.choose + 1.4, 4.4, 0], az: 14, el: 8, dist: 48 }, lit: 'stage2', look: {}, scene: 'choose',
    fig: "一個驅動車輪的兩級變速箱",
  },
];

const Lth = s => M.leverAt(M.U(s, 'lever'));
export const PLATES = {
  ...Object.fromEntries(M.MOTIONS.map(([n, d, e]) => [n, { text: `${cap(n)}運動：${d}。`, facts: () => [['examples', e]] }])),
  fulcrum: { text: "支點：樞軸。", facts: () => [] },
  crowbar: { text: "第 1 類槓桿：支點在動力與負載之間。", facts: s => [['tilt', `${f(Lth(s) * 180 / Math.PI, 0)}°`], ["MA = VR", f(L.MA, 0)]] },
  lload: { text: "載荷，靠近支點。", facts: () => [['load', `${L.load} N`], ['arm', `${L.b} m`]] },
  effort: { text: "動力，遠離支點：力是六分之一，距離是六倍。", facts: () => [['effort', `${f(L.effort, 0)} N`], ['arm', `${L.a} m`]] },
  classes: { text: "第 2 類（負載在中間）與第 3 類（動力在中間）。", facts: () => M.CLASSES.slice(1).map(([n, , e]) => [n, e]) },
  bellcrank: { text: "曲柄搖臂：一根 L 形槓桿。它把運動轉過 90°。", facts: () => [['arms', `${Bl.a} mm,${Bl.b} mm`], ['force', `× ${f(Bl.a / Bl.b, 1)}`], ['distance', `× ${f(Bl.b / Bl.a, 0)}`]] },
  bellin: { text: "輸入的推力。", facts: () => [['force', `${Bl.F} N`], ['travel', `${Bl.x} mm`]] },
  bellout: { text: "輸出的舉升。", facts: () => [['force', `${f(Bl.Fout, 0)} N`], ['travel', `${f(Bl.xout, 0)} mm`]] },
  parallel: { text: "平行連桿機構：四個樞軸始終構成平行四邊形，所以托盤保持水平。", facts: () => [] },
  driver: { text: "主動齒輪，裝在電機軸上。", facts: () => [['teeth', `${S.z1}`], ['speed', `${S.n1} rpm`]] },
  idler: { text: "惰輪：它使從動輪反向，但不改變比值。", facts: () => [['teeth', `${S.zi}`], ['speed', `${r0(S.ni)} rpm`]] },
  driven: { text: "從動輪：齒數是三倍，轉速是三分之一。", facts: () => [['teeth', `${S.z2}`], ['speed', `${r0(S.n2)} rpm`], ['VR', f(S.VR, 0)]] },
  gframe: { text: "固定各軸的框架。", facts: () => [] },
  gA: { text: "齒輪 A，電機的小齒輪。", facts: () => [['teeth', `${C.A}`], ['speed', `${C.n} rpm`]] },
  gBC: { text: "齒輪 B 與 C 共用一根軸，所以一起轉動：比值相乘。", facts: () => [['B', `${C.B} teeth`], ['C', `${C.C} teeth`], ['speed', `${r0(C.nB)} rpm`]] },
  gD: { text: "齒輪 D，輸出齒輪。", facts: () => [['teeth', `${C.D}`], ['speed', `${r0(C.nD)} rpm`], ['VR', f(C.VR, 0)]] },
  shafts: { text: "軸與電機。", facts: () => [] },
  worm: { text: "蝸桿與蝸輪：單頭蝸桿每轉一圈，蝸輪前進一個齒。", facts: () => [['VR', `${W.VR}`], ['speed', `${W.n} → ${r0(W.nout)} rpm`]] },
  rack: { text: "齒條與小齒輪：旋轉運動變成直線運動。", facts: () => [["節圓直徑", `${Rk.d} mm`], ["每轉一圈的行程", `${f(Rk.travel, 1)} mm`]] },
  bevel: { text: "一對錐齒輪：兩個錐形齒輪把傳動轉過 90°。", facts: () => [['teeth', `${M.BEVEL.z} and ${M.BEVEL.z}`], ['VR', '1']] },
  pdriver: { text: "電機上的小主動帶輪。", facts: () => [['diameter', `${Bt.d1} mm`], ['speed', `${Bt.n1} rpm`]] },
  pdriven: { text: "大的從動帶輪。", facts: () => [['diameter', `${Bt.d2} mm`], ['speed', `${r0(Bt.n2)} rpm`]] },
  belt: { text: "帶：全程速度相同，所以兩個輪緣移動得一樣快。", facts: () => [['VR', f(Bt.VR, 0)]] },
  cam: { text: "梨形凸輪：先停留，然後上升與下降。", facts: s => [['angle', `${r0(360 * M.U(s, 'cam'))}°`]] },
  follower: { text: "尖頂從動件，被導向只能上下直線運動。", facts: s => [['lift', `${f(M.camTop(2 * Math.PI * M.U(s, 'cam')), 1)} mm`]] },
  liftgraph: { text: "位移圖：從動件的升程與凸輪轉角的關係。", facts: () => [['dwell', '180°'], ['rise', '90°'], ['fall', '90°']] },
  upper: { text: "定滑輪組：掛在橫樑上的兩個滑輪。", facts: () => [] },
  lower: { text: "動滑輪組與它的負載，由四段繩子吊著。", facts: s => [['lifted', `${f(Tk.h * M.hoistAt(M.U(s, 'eff')), 2)} m`]] },
  rope: { text: "四段繩子分擔負載，所以繩的自由端移動的距離是負載的四倍：VR = 4。", facts: () => [['VR', `${Tk.VR}`]] },
  teffort: { text: "繩子自由端上的力。", facts: () => [['effort', `${Tk.effort} N`], ['MA', f(Tk.MA, 1)]] },
  work: { text: "輸入功（動力 × 拉過的距離）與輸出的有用功（負載 × 高度）對比。", facts: s => { const w = M.hoistAt(M.U(s, 'eff')); return [['in', `${r0(Tk.win * w)} J`], ['out', `${r0(Tk.wout * w)} J`], ['efficiency', `${r0(Tk.eff * 100)}%`]]; } },
  motor: { text: "一個小型直流電機，帶一個 10 齒的小齒輪。", facts: () => [['speed', `${Cr.motor} rpm`]] },
  stage1: { text: "第一級，以及同一根軸上的小齒輪。", facts: () => [['VR', `${Cr.VR1}`], ['speed', `${r0(Cr.motor / Cr.VR1)} rpm`]] },
  stage2: { text: "第二級帶動車軸與車輪。", facts: () => [['VR', `${Cr.VR2}`], ['overall', f(Cr.VR, 0)], ['speed', `${Cr.wheel} rpm`]] },
};
