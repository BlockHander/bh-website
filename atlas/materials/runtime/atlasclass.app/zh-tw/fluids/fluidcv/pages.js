// Chapter 5, page by page: the control volume, and the three conservation laws written for it: mass, momentum
// and energy. Text on the left page; on the right, the camera, the one lit thing and the readout. Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 10 });
const ph = (k, s) => M.phase(k, s);
const T = M.TANK, J = M.JET, N = M.NOZ, P = M.PUMP, TU = M.TURB;
const kW = (w, n = 1) => `${f(w / 1000, n)} kW`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "控制體積", sub: "流動流體的守恆定律",
    body: `
      <p class="lede">牛頓定律是針對<b>系統</b>寫的：一團固定的物質。但水不會待在原地。泵浦、噴嘴或噴射引擎都有流體不斷流進流出，而工程師想知道的，是作用在機件上的力，或所需的功率。</p>
      <p>所以我們畫出一個<b>控制體積</b>：空間中固定的一個區域，機件就在其中。裡面的水時時刻刻都在變。<b>雷諾傳輸定理</b>能把針對系統的定律，轉換成針對控制體積的定律。對於流體攜帶的任一量 <i>B</i>，令 <i>b</i> = 單位質量的 <i>B</i>，</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{dB_\text{sys}}{dt} &= \frac{\partial}{\partial t}\int_\text{CV} \rho\, b\, dV \\ &\quad + \int_\text{CS} \rho\, b\, \mathbf V\cdot\hat{\mathbf n}\, dA\end{aligned}`)}</div>
      <p>系統的變化量，等於箱內儲存量的變化，加上經由表面帶出去的淨量。圖中紅色的水就是系統，一開始剛好填滿整個箱子；片刻之後，一部分已從右側面流出，新的水則從左側面流入。</p>
      <p>讓 <i>B</i> 分別代表質量、動量與能量，就得到本章的三個方程式。</p>`,
    cam: cam('rtt', 1.6, { dy: 0.9, el: 10, az: -16 }), lit: 'system', look: {}, scene: 'rtt',
    fig: "系統與控制體積",
  },
  {
    kicker: '5.1', title: "質量守恆", sub: "流入的、留下的與流出的",
    body: `
      <p class="lede">令 <i>B</i> = 質量，則 <i>dm</i><sub>sys</sub>/<i>dt</i> = 0，由定理可知，控制體積內儲存的質量，只會因通過其表面的量而改變：</p>
      <div class="eq">${tex(String.raw`\frac{d}{dt}\int_\text{CV}\rho\,dV = \sum \dot m_\text{in} - \sum \dot m_\text{out}`)}</div>
      <p>第 4 章的噴嘴是穩定的情形：沒有任何儲存，所以流入 = 流出。水箱注水則是非穩定的情形。它的控制體積就是水箱，每秒有 ${f(T.Qin * 1000, 0)} L 流入、${f(T.Qout * 1000, 0)} L 流出，底面積為 ${T.A} m²：</p>
      <div class="eq">${tex(String.raw`A\frac{dh}{dt} = Q_\text{in} - Q_\text{out}`)}</div>
      <div class="eq">${tex(String.raw`\frac{dh}{dt} = \frac{${f(T.Qin, 3)} - ${f(T.Qout, 3)}}{${T.A}} = ${f(M.dhdt() * 100, 1)}\ \text{cm/s}`)}</div>
      <p>在 ${T.T} s 內，水位上升 ${f(M.dhdt() * T.T, 2)} m，從 ${f(T.h0, 1)} 升到 ${f(M.tankH(1), 1)} m。把數字對調，水箱就會被抽空；讓兩者相等，無論流過多少水，水位都維持不變。</p>`,
    cam: cam('tank', 1.15, { dx: 0.05, dy: 0.95, el: 10, az: -16 }), lit: 'tankc', look: {}, scene: 'tank',
    fig: "水箱注水",
  },
  {
    kicker: '5.2', title: "動量方程式", sub: "由動量流率的變化求力",
    body: `
      <p class="lede">令 <i>B</i> = 動量，牛頓第二運動定律就成為：作用在控制體積內物質上的力，等於動量流出的速率減去流入的速率（再加上儲存量的任何變化，穩定流時為零）：</p>
      <div class="eq">${tex(String.raw`\sum \mathbf F = \sum \dot m\,\mathbf V_\text{out} - \sum \dot m\,\mathbf V_\text{in}`)}</div>
      <p>這些力包括表面上的壓力，以及被表面切過的任何固體的推力。這是向量方程式，要一個方向一個方向地處理。</p>
      <p>直徑 ${f(J.D * 100, 0)} cm、速度 ${J.V} m/s 的噴流，攜帶 ṁ = ρ<i>AV</i> = ${f(M.jetMdot(), 1)} kg/s。它正面撞上一塊平板，向四周散開，離開時完全沒有 <i>x</i> 方向的速度。自由噴流各處都是大氣壓力，所以作用在水上唯一的 <i>x</i> 方向力，就是平板的力：</p>
      <div class="eq">${tex(String.raw`F = \dot m V = \rho A V^2 = ${f(M.plateF(), 0)}\ \text{N}`)}</div>
      <p>力與 <i>V</i>² 成正比：當圖中的噴流從 6 m/s 加快到 12 m/s，力從 ${f(M.plateF(6), 0)} N 增大到 ${f(M.plateF(12), 0)} N。</p>`,
    cam: cam('plate', 1.35, { dx: -0.2, dy: 0.9, el: 8, az: -24 }), lit: 'plate', look: {}, scene: 'plate',
    fig: "噴流打在平板上",
  },
  {
    kicker: '5.3', title: "使噴流轉向", sub: "葉片與葉輪",
    body: `
      <p class="lede">光滑的彎曲葉片能讓噴流轉向而不減速（不計摩擦時，大氣壓力下的白努利方程式使速率不變）。它只改變方向，而這需要一個力。</p>
      <p>噴流沿 <i>x</i> 方向射入，以角度 θ 離開。對每個方向列出動量方程式，就得到葉片所受的力：</p>
      <div class="eq">${tex(String.raw`F_x = \dot m V(1 - \cos\theta)`)}</div>
      <div class="eq">${tex(String.raw`F_y = \dot m V\sin\theta`)}</div>
      ${rows(['θ', 'F_x', 'F_y', 'total'], [60, 90, 180].map(t => [`${t}°`, `${f(M.vaneFx(t), 0)} N`, `${f(M.vaneFy(t), 0)} N`, `${f(M.vaneF(t), 0)} N`]))}
      <p>把噴流完全折返（θ = 180°），力會是平板的兩倍：動量不只是被擋住，而是被反轉。每一片渦輪葉片背後都是這個道理，培爾頓水輪機（Pelton wheel）分成兩半的水斗也一樣。</p>`,
    cam: cam('vane', 1.3, { dx: -0.2, dy: 0.95, el: 8, az: -14 }), lit: 'vane', look: {}, scene: 'vane',
    fig: "被葉片轉向的噴流",
  },
  {
    kicker: '5.4', title: "移動的葉片", sub: "從噴流取得功率",
    body: `
      <p class="lede">要從噴流取得功率，葉片就得移動：力作用在靜止不動的東西上，不做功。把葉片裝在以 <i>U</i> 遠離噴流的小車上，並在小車的參考系中分析，在那裡流動是穩定的。</p>
      <p>相對於小車，水以 <i>V</i> − <i>U</i> 抵達，而每秒追上葉片的水也較少：ρ<i>A</i>(<i>V</i> − <i>U</i>)。因此</p>
      <div class="eq">${tex(String.raw`F = \rho A (V - U)^2 (1 - \cos\theta)`)}</div>
      <div class="eq">${tex(String.raw`P = FU`)}</div>
      <p><i>U</i> = 0 時有力但沒有功率；<i>U</i> = <i>V</i> 時噴流永遠追不上葉片。在兩者之間，令 <i>dP</i>/<i>dU</i> = 0，得到最佳速率 <i>U</i> = <i>V</i>/3 = ${f(M.MOV_U, 2)} m/s：${f(M.movF(M.MOV_U), 0)} N 與 ${f(M.movP(M.MOV_U), 0)} W，占噴流功率 ${f(M.jetPower(), 0)} W 的 ${f(M.movP(M.MOV_U) / M.jetPower() * 100, 0)}%。</p>
      <div class="charts">${chart({ x0: 0, x1: J.V, y0: 0, y1: 1000, xlabel: "U (m/s)", ylabel: "功率 (W)", label: "功率與葉片速率的關係：單片葉片在噴流速率的三分之一處達到峰值，水斗輪則在二分之一處", h: 150,
        series: [{ pts: sample(U => M.movP(U), 0, J.V), tag: [1.2, M.movP(1.2) + 20, "單片葉片"] }, { pts: sample(U => M.peltonP(U), 0, J.V), cls: 'trend', tag: [6.8, M.peltonP(6.8) + 40, "水輪"] }],
        marks: [[M.MOV_U, M.movP(M.MOV_U), 'V/3'], [J.V / 2, M.peltonP(J.V / 2), 'V/2', 6, 16]], ticksX: [[0, '0'], [5, '5'], [10, '10']], ticksY: [[500, '500'], [1000, '1000']] })}</div>
      <p><b>培爾頓水輪機</b>做得更好：一個接一個的水斗輪流迎向噴流，所以整股噴流都被接住，ṁ = ρ<i>AV</i>。它的最佳速率是 <i>V</i>/2，此時水離開水斗時處於靜止，全部 ${f(M.jetPower(), 0)} W 都被取走（不計摩擦）。</p>`,
    cam: cam('moving', 1.45, { dx: -0.4, dy: 0.8, el: 8, az: -14 }), lit: 'cart', look: {}, scene: 'moving',
    fig: "小車上的葉片",
  },
  {
    kicker: '5.5', title: "管路與噴嘴所受的力", sub: "壓力也要算進去",
    body: `
      <p class="lede">管路末端的噴嘴使水加速，所以水必須被向前推。把控制體積畫在噴嘴內的水周圍，加總 <i>x</i> 方向的力：入口面上的壓力 <i>p</i><sub>1</sub>、噴嘴的推力 <i>F<sub>x</sub></i>，以及出口的大氣壓力（錶壓為零）。</p>
      <div class="eq">${tex(String.raw`p_1A_1 + F_x = \dot m\,(V_2 - V_1)`)}</div>
      <p>以第 4 章的噴嘴為例（直徑從 ${f(N.D1 * 100, 0)} 到 ${f(N.D2 * 100, 0)} cm，速度從 ${f(N.V1, 0)} 到 ${f(M.nozV2(), 0)} m/s），對自由噴流使用白努利方程式，得到 <i>p</i><sub>1</sub> = ½ρ(<i>V</i><sub>2</sub>² − <i>V</i><sub>1</sub>²) = ${f(M.nozP1() / 1000, 2)} kPa。動量變化是 ṁ(<i>V</i><sub>2</sub> − <i>V</i><sub>1</sub>) = ${f(M.nozMdot(), 2)} × ${f(M.nozV2() - N.V1, 0)} N，壓力為 <i>p</i><sub>1</sub><i>A</i><sub>1</sub> = ${big(M.nozP1())} × ${f(M.area(N.D1), 5)} N，所以</p>
      <div class="eq">${tex(String.raw`F_x = ${f(M.nozMdot() * (M.nozV2() - N.V1), 1)} - ${f(M.nozP1() * M.area(N.D1), 1)} = ${f(M.nozFonWater(), 1)}\ \text{N}`)}</div>
      <p>出人意料的是這個正負號：噴嘴是把水<i>往後</i>推。水後方的壓力，比使水加速所需的還要大。相對地，水以 ${f(M.nozBolts(), 0)} N 的力把噴嘴往下游推，法蘭螺栓必須以拉力承受它。消防水帶會產生後座力，也是同樣的原因。</p>`,
    cam: cam('nozzle', 1.45, { dx: -0.3, dy: 1.0, el: 10, az: -16 }), lit: 'bolts', look: {}, scene: 'nozzle',
    fig: "鎖在管路上的噴嘴",
  },
  {
    kicker: '5.6', title: "能量方程式", sub: "泵浦與水頭損失",
    body: `
      <p class="lede">令 <i>B</i> = 能量，以水頭表示，入口 1 與出口 2 之間穩定流的熱力學第一定律，就是白努利方程式再加上兩項新的項：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\frac{p_1}{\gamma} + \frac{V_1^2}{2g} + z_1 + h_p \\ &\quad = \frac{p_2}{\gamma} + \frac{V_2^2}{2g} + z_2 + h_T + h_L\end{aligned}`)}</div>
      <p><i>h<sub>p</sub></i> 是泵浦加給水的水頭，<i>h<sub>T</sub></i> 是渦輪取走的水頭，<i>h<sub>L</sub></i> 則是因摩擦而損失、轉成熱的水頭。第 6 章會計算 <i>h<sub>L</sub></i>。</p>
      <p>泵浦以 ${f(P.Q * 1000, 0)} L/s 的流量，在相距 ${P.dz} m 的兩座貯水池之間送水，其中 ${P.hL} m 因摩擦而損失。從水面到水面，<i>p</i> = 0 且 <i>V</i> ≈ 0，所以</p>
      <div class="eq">${tex(String.raw`h_p = (z_2 - z_1) + h_L = ${M.pumpHead()}\ \text{m}`)}</div>
      <div class="eq">${tex(String.raw`\dot W = \gamma Q h_p = ${f(M.pumpPower() / 1000, 2)}\ \text{kW}`)}</div>
      <p>這就是水所獲得的功率。效率為 ${f(P.eta * 100, 0)}% 時，馬達必須供應 ${kW(M.pumpShaft(), 1)}。EGL 顯示了這筆帳：在貯水池中是水平的，在泵浦處上升 <i>h<sub>p</sub></i>，之後因摩擦帶走 ${P.hL} m 而向下傾斜。</p>`,
    cam: cam('pump', 1.75, { dx: 0.1, dy: 1.15, el: 8, az: -12 }), lit: 'pline', look: {}, scene: 'pump',
    fig: "把水抽向高處的泵浦",
  },
  {
    kicker: '5.7', title: "渦輪", sub: "從落下的水中取得功率",
    body: `
      <p class="lede">渦輪執行的是反方向的能量方程式：水放出水頭，渦輪把它轉成軸功。</p>
      <p>水從貯水池落下 ${TU.dz} m，到水壩下方的河中，流量為 ${f(TU.Q, 0)} m³/s，在壓力鋼管中因摩擦損失 ${TU.hL} m。從水面到水面，</p>
      <div class="eq">${tex(String.raw`h_T = (z_1 - z_2) - h_L = ${M.turbHead()}\ \text{m}`)}</div>
      <div class="eq">${tex(String.raw`\dot W = \gamma Q h_T = ${f(M.turbPower() / 1000, 0)}\ \text{kW}`)}</div>
      ${rows(['', 'power'], [["若沒有任何損失：γQ Δz", kW(M.turbIdeal(), 0)], ["給渦輪：γQ h_T", kW(M.turbPower(), 0)], [`給軸 (η = ${TU.eta})`, kW(M.turbShaft(), 0)]])}
      <p>功率是 γ<i>Q</i> 乘以水頭，所以水力發電廠需要大量的水，或是很大的落差：在大河上的川流式電廠，或是落差很長的山區電廠。渦輪的效率在大型電廠中超過 90%，是所有機器中最高的之一。</p>`,
    cam: cam('turbine', 1.75, { dx: 0.1, dy: 1.2, el: 8, az: -12 }), lit: 'turb', look: {}, scene: 'turbine',
    fig: "水壩下方的渦輪",
  },
];

export const PLATES = {
  cv: { text: "控制體積：空間中固定的一個箱子。水從左側面流入，從右側面流出。它的內容物會改變，它本身不會。", facts: () => [['length', `${f(M.RTT.cv[1] - M.RTT.cv[0], 1)} m`], ["流入 = 流出", "穩定流"]] },
  system: { text: "系統：某一瞬間填滿箱子的水，跟著它一路向前移動。牛頓定律適用於它。", facts: s => [["已流走", `${f(M.rttShift(ph('rtt', s)), 2)} m`], ["仍在箱內", `${f(M.rttInside(ph('rtt', s)) * 100, 0)}%`]] },
  tankc: { text: "控制體積就是整個水箱。裡面的質量以 ρ(Q_in − Q_out) 的速率增加。", facts: s => { const u = ph('tank', s); return [['t', `${f(M.tankT(u), 0)} s`], ['h', `${f(M.tankH(u), 2)} m`], ['dh/dt', `${f(M.dhdt() * 100, 1)} cm/s`]]; } },
  flows: { text: "水穿過水箱表面的兩處。只有它們的差，才會影響水位。", facts: () => [['Q_in', `${f(T.Qin * 1000, 0)} L/s`], ['Q_out', `${f(T.Qout * 1000, 0)} L/s`], ['net', `${f((T.Qin - T.Qout) * 1000, 0)} L/s 流入`]] },
  jetp: { text: "自由噴流：內部是大氣壓力，所以沿 x 方向沒有壓力作用於其上。它以 ṁV 攜帶動量。", facts: s => { const V = M.plateV(ph('plate', s)); return [['V', `${f(V, 1)} m/s`], ["ṁ = ρAV", `${f(M.RHO * M.jetA() * V, 1)} kg/s`], ['ṁV', `${f(M.plateF(V), 0)} N`]]; } },
  plate: { text: "平板擋住噴流的 x 方向動量。它所受的力，就是它移除的動量流率 ρAV²。", facts: s => { const V = M.plateV(ph('plate', s)); return [['F', `${f(M.plateF(V), 0)} N`], ["於 10 m/s 時", `${f(M.plateF(), 0)} N`]]; } },
  vjet: { text: "噴流射向葉片，再離開葉片：速率相同，方向改變。", facts: () => [['ṁ', `${f(M.jetMdot(), 1)} kg/s`], ['V', `${J.V} m/s`]] },
  vane: { text: "葉片所受的力：沿噴流方向為 ṁV(1 − cos θ)；垂直於噴流方向為 ṁV sin θ，朝向噴流來的那一側。", facts: s => { const t = M.vaneTheta(ph('vane', s)); return [['θ', `${f(t, 0)}°`], ['F_x', `${f(M.vaneFx(t), 0)} N`], ['F_y', `${f(M.vaneFy(t), 0)} N`], ['total', `${f(M.vaneF(t), 0)} N`]]; } },
  mjet: { text: "固定的噴嘴。水以相對於小車 V − U 的速率追上小車，並以相對於小車 V − U 的速率向後離開葉片。", facts: () => [['V', `${J.V} m/s`], ["V − U", `${f(J.V - M.MOV_U, 2)} m/s`], ["離開時（相對於地面）", `向後 ${f(J.V - 2 * M.MOV_U, 2)} m/s`]] },
  cart: { text: "葉片使水轉向 180°，並受到 F = ρA(V − U)²(1 − cos θ) 的力而被推著前進。在 U = V/3 時，功率 FU 最大。", facts: () => [['U', `${f(M.MOV_U, 2)} m/s`], ['F', `${f(M.movF(M.MOV_U), 0)} N`], ["P = FU", `${f(M.movP(M.MOV_U), 0)} W`], ["噴流的功率", `${f(M.jetPower(), 0)} W`]] },
  noz: { text: "控制體積容納噴嘴內的水。壓力把水從入口推入；水從出口以更快的速度離開。", facts: () => [['p₁', `${f(M.nozP1() / 1000, 2)} kPa`], ['p₁A₁', `${f(M.nozP1() * M.area(N.D1), 1)} N`], ["ṁ(V₂ − V₁)", `${f(M.nozMdot() * (M.nozV2() - N.V1), 1)} N`]] },
  bolts: { text: "水把噴嘴向下游推；六根螺栓以拉力把它固定住。", facts: () => [["噴嘴所受的力", `${f(M.nozBolts(), 1)} N`], ["每根螺栓", `${f(M.nozBolts() / 6, 1)} N`]] },
  res: { text: "兩個水面都是大氣壓力，且幾乎靜止，所以它們的水頭就只是它們的高度。", facts: () => [["Δz", `${P.dz} m`], ['Q', `${f(P.Q * 1000, 0)} L/s`]] },
  pumpu: { text: "葉輪旋轉，把水向外甩出，使其壓力升高：h_p 公尺的水頭。", facts: () => [['h_p', `${M.pumpHead()} m`], ["給水", kW(M.pumpPower(), 2)], [`軸 (η = ${P.eta})`, kW(M.pumpShaft(), 2)]] },
  pline: { text: "EGL：在下方貯水池中是水平的，在泵浦處上升 h_p，再沿管路下降 h_L，到達上方貯水池的水面。", facts: () => [['h_p', `${M.pumpHead()} m`], ['h_L', `${P.hL} m`], ["Δz", `${P.dz} m`]] },
  dam: { text: `水庫水面與尾水相距 ${TU.dz} m，兩者都是大氣壓力。`, facts: () => [["Δz", `${TU.dz} m`], ['Q', `${f(TU.Q, 0)} m³/s`]] },
  turb: { text: "轉輪隨水流經過而旋轉，帶動上方的發電機。水離開時，水頭減少了 h_T。", facts: () => [['h_T', `${M.turbHead()} m`], ["通往渦輪機", kW(M.turbPower(), 0)], [`給軸 (η = ${TU.eta})`, kW(M.turbShaft(), 0)]] },
  tline: { text: "EGL 在壓力鋼管中下降 h_L，再於渦輪處下降 h_T，到達尾水。", facts: () => [['h_L', `${TU.hL} m`], ['h_T', `${M.turbHead()} m`]] },
};
