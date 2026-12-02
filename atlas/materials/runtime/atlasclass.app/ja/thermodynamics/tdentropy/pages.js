// The chapter, page by page (engineering thermodynamics, chapter 6: entropy): text on the left, and for the figure on
// the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const X = M.XFER, B1 = M.B1, A = M.AIR;

export const PAGES = [
  {
    kicker: "第6章", title: "エントロピー", sub: "熱力学第二法則に必要な状態量",
    body: `
      <p class="lede">第5章で述べた第二法則は、サイクルと装置についてのものでした。<b>エントロピー</b>は、これを状態量に置き換えます。<i>T</i> や <i>h</i> と同じように、どの状態にも決まった値があるものです。これによって、第二法則をどんな過程にも、一段階ずつ当てはめられるようになります。</p>
      <p>${X.TH} K のブロックと ${X.TL} K のブロックを接触させ、高温のほうから低温のほうへ ${X.Q} kJ の熱を移します。エネルギーは保存されます。一方は ${X.Q} kJ を失い、もう一方がそれを受け取ります。しかしエントロピーの収支は合いません。高温のブロックのエントロピーは ${X.Q}/${X.TH} = ${f(-M.DS_H, 2)} kJ/K 減り、低温のブロックのエントロピーは ${X.Q}/${X.TL} = ${f(M.DS_L, 2)} kJ/K 増えます。合計では ${f(M.S_GEN, 2)} kJ/K 増えます。</p>
      <p>エントロピーは必ず増え、せいぜい変わらないだけです。これが最も一般的な形の第二法則であり、この章ではそれを組み立てます。エントロピーの定義、エントロピー変化の求め方、T–s 線図、そして実際のタービンや圧縮機にとって「等エントロピー」が何を意味するかです。</p>`,
    cam: { target: [ST.transfer - 0.6, 0, 0], az: 0, el: 8, dist: 41 }, lit: 'sbars', look: {}, scene: 'transfer',
    fig: "高温から低温へ移る熱",
  },
  {
    kicker: '6.1', title: "クラウジウスの不等式とエントロピー", sub: "dS = δQ/T、可逆経路に沿って",
    body: `
      <p class="lede">任意のサイクルを考え、受け取る熱を、それが境界を横切る所の絶対温度で小さく割って足し合わせます。クラウジウスは、その結果が決して正にならないことを示しました。</p>
      <div class="eq">${tex(String.raw`\oint \frac{\delta Q}{T} \le 0`)}</div>
      <p>等号が成り立つのは、内部可逆なサイクルのときだけです。サイクルに沿った積分がゼロになる量は状態量なので、可逆過程では δ<i>Q</i>/<i>T</i> がその状態量の変化になります。クラウジウスはこれを<b>エントロピー</b> <i>S</i> と名づけました。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}dS &= \left(\frac{\delta Q}{T}\right)_\text{int rev} \\ \Delta S &= \int_1^2 \left(\frac{\delta Q}{T}\right)_\text{int rev}\end{aligned}`)}</div>
      <p>単位は kJ/K で、比エントロピー <i>s</i> の単位は kJ/(kg·K) です。工学では、エントロピーの変化だけが問題になります。絶対的なゼロ点は<b>熱力学第三法則</b>が決めます（0 K の純粋な結晶のエントロピーはゼロ）。<i>S</i> は状態量なので、二つの状態の間の Δ<i>S</i> は、可逆かどうかにかかわらずどの過程でも同じです。上の積分は、それを可逆経路に沿って計算する方法にすぎません。</p>
      <p>いちばん簡単なのは、一定の温度で熱が加わる場合、つまり<b>等温伝熱</b>です。Δ<i>S</i> = <i>Q</i>/<i>T</i> となります。</p>
      <p><b>例。</b>1 atm で ${M.BOIL.m} kg の水を沸騰させます。必要な熱は <i>h</i><sub>fg</sub> = ${B1.hfg} kJ/kg で、すべて ${B1.T} °C = ${f(M.BOIL_TK, 2)} K で加わるので、</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta s &= \frac{h_{fg}}{T} = \frac{${B1.hfg}}{${f(M.BOIL_TK, 2)}} \\ &= ${f(M.BOIL_DS, 4)}\ \text{kJ/(kg}\cdot\text{K)}\end{aligned}`)}</div>
      <p>となり、蒸気表の <i>s</i><sub>fg</sub> = ${B1.sfg} と一致します。T–s 線図では、経路はドームをまっすぐ横切り、その下の面積が熱です。</p>`,
    cam: { target: [ST.boil - 2.2, -0.3, 0], az: 0, el: 6, dist: 37 }, lit: 'boilArea', look: {}, scene: 'boil',
    fig: "一定の温度での沸騰",
  },
  {
    kicker: '6.2', title: "エントロピー生成とエントロピー増大", sub: "S_gen ≥ 0",
    body: `
      <p class="lede">可逆でない過程では、クラウジウスの不等式から Δ<i>S</i> ≥ ∫δ<i>Q</i>/<i>T</i> となります。その差が、不可逆性によって<b>生成されたエントロピー</b> <i>S</i><sub>gen</sub> です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta S_\text{sys} &= \int_1^2 \frac{\delta Q}{T} + S_\text{gen} \\ S_\text{gen} &\ge 0\end{aligned}`)}</div>
      <p>エントロピーは、熱（開いた系では質量も）とともに運び込んだり運び出したりできますが、<i>生み出される</i>ことはあっても、消されることはありません。孤立系、あるいは系とその周囲を合わせたものでは、何も境界を横切らないので、</p>
      <div class="eq">${tex(String.raw`\Delta S_\text{total} = S_\text{gen} \ge 0`)}</div>
      <p>これが<b>エントロピー増大の原理</b>です。過程が起こりうるのは <i>S</i><sub>gen</sub> > 0 のときだけで、<i>S</i><sub>gen</sub> = 0 なら可逆、<i>S</i><sub>gen</sub> &lt; 0 なら不可能です。</p>
      <p><b>例。</b>二つのブロック：${X.TH} K から ${X.TL} K へ ${X.Q} kJ。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}S_\text{gen} &= -\frac{${X.Q}}{${X.TH}} + \frac{${X.Q}}{${X.TL}} \\ &= ${f(M.DS_H, 3)} + ${f(M.DS_L, 3)} \\ &= ${f(M.S_GEN, 3)}\ \text{kJ/K}\end{aligned}`)}</div>
      <p>正なので、熱はこの向きに流れます。逆向きに、低温から高温へ ${X.Q} kJ 移すと <i>S</i><sub>gen</sub> = −${f(M.S_GEN, 3)} kJ/K になります。これは禁止されており、クラウジウスの表現を言い換えたものです。二つの温度が近いほど、生成されるエントロピーは小さくなります。温度差がまったくなければ移動は可逆になりますが、無限にゆっくりになります。</p>`,
    cam: { target: [ST.transfer - 0.6, 0, 0], az: 0, el: 8, dist: 41 }, lit: 'sgen', look: {}, scene: 'transfer',
    fig: "生成されたエントロピー",
  },
  {
    kicker: '6.3', title: "T–s 線図", sub: "面積が熱を表す",
    body: `
      <p class="lede">内部可逆な過程では δ<i>Q</i> = <i>T</i> d<i>S</i> なので、</p>
      <div class="eq">${tex(String.raw`Q_\text{int rev} = \int_1^2 T\, dS`)}</div>
      <p>となります。これは T–s 線図上の<b>過程の下の面積</b>で、<i>T</i> はゼロから測ったケルビンです。P–v 線図では仕事が面積で表され、T–s 線図では熱が面積で表されます。</p>
      <p>この線図では、特に簡単な過程が二つあります。</p>
      <ul><li><b>等温</b>過程は水平な線で、その熱は <i>T</i>Δ<i>s</i> です。</li><li>可逆断熱過程は熱を運ばず、エントロピーも生み出さないので、<i>s</i> は一定のままです。これが<b>等エントロピー</b>過程で、鉛直な線になります。</li></ul>
      <p>したがって、二つの等温変化と二つの可逆断熱変化からなるカルノーサイクルは、長方形になります。上の辺の下の面積が <i>q</i><sub>H</sub>、下の辺の下の面積が <i>q</i><sub>L</sub> で、長方形そのものが正味の仕事です。</p>
      <p><b>例。</b>第5章のカルノーサイクル：${M.CT.TH} K と ${M.CT.TL} K の間の空気で、各等温変化で体積が二倍になるもの。Δ<i>s</i> = <i>R</i> ln 2 = (${A.R}) ln 2 = ${f(M.CT_DS, 4)} kJ/(kg·K)。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q_H &= T_H\,\Delta s = (${M.CT.TH})(${f(M.CT_DS, 4)}) \\ &= ${f(M.CT_QH, 2)}\ \text{kJ/kg} \\ q_L &= T_L\,\Delta s = ${f(M.CT_QL, 2)}\ \text{kJ/kg} \\ w_\text{net} &= (T_H - T_L)\,\Delta s \\ &= ${f(M.CT_W, 2)}\ \text{kJ/kg}\end{aligned}`)}</div>
      <p>そして η = (<i>T</i><sub>H</sub> − <i>T</i><sub>L</sub>)/<i>T</i><sub>H</sub> = ${f(100 * M.CT_ETA, 1)}% です。これがカルノー効率で、図からそのまま読み取れます。</p>`,
    cam: { target: [ST.ts - 0.2, -0.4, 0], az: 0, el: 4, dist: 24 }, lit: 'wArea', look: {}, scene: 'ts',
    fig: "T–s 線図上のカルノーサイクル",
  },
  {
    kicker: '6.4', title: "気体、液体、固体のエントロピー変化", sub: "T ds の関係式から",
    body: `
      <p class="lede">可逆過程について、単位質量あたりの熱力学第一法則に δ<i>Q</i> = <i>T</i> d<i>S</i> と δ<i>W</i> = <i>P</i> d<i>V</i> を代入すると、<b>ギブズの式</b>、すなわち <i>T</i> d<i>s</i> の関係式が得られます。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T\,ds &= du + P\,dv \\ T\,ds &= dh - v\,dP\end{aligned}`)}</div>
      <p>これらは状態量どうしの関係だけなので、どんな過程でも成り立ちます。<b>理想気体</b>では、d<i>h</i> = <i>c</i><sub>p</sub> d<i>T</i> と <i>v</i> = <i>RT</i>/<i>P</i> を代入し、比熱を一定として積分します。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}s_2 - s_1 &= c_p \ln\frac{T_2}{T_1} - R \ln\frac{P_2}{P_1} \\ &= c_v \ln\frac{T_2}{T_1} + R \ln\frac{v_2}{v_1}\end{aligned}`)}</div>
      <p><b>例。</b>空気が ${M.GS.T1} K、${M.GS.P1} kPa から ${M.GS.T2} K、${M.GS.P2} kPa になります。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta s &= (${A.cp})\ln\frac{${M.GS.T2}}{${M.GS.T1}} \\ &\quad - (${A.R})\ln\frac{${M.GS.P2}}{${M.GS.P1}} \\ &= ${f(M.GS_A, 4)} - ${f(M.GS_A - M.GS_DS, 4)} \\ &= ${f(M.GS_DS, 4)}\ \text{kJ/(kg}\cdot\text{K)}\end{aligned}`)}</div>
      <p>図では、まず等圧で加熱し、次に等温で圧縮するという一つの経路をたどっていますが、同じ二つの状態の間なら、どの経路でも同じ答えになります。</p>
      <p><b>液体や固体</b>はほとんど圧縮できないので、d<i>v</i> ≈ 0、d<i>u</i> = <i>c</i> d<i>T</i> となり、Δ<i>s</i> = <i>c</i> ln(<i>T</i><sub>2</sub>/<i>T</i><sub>1</sub>) です。水を ${M.LIQ.T1} °C から ${M.LIQ.T2} °C に温めると、Δ<i>s</i> = (${M.LIQ.c}) ln(${f(M.LIQ.T2 + M.K0, 2)}/${f(M.LIQ.T1 + M.K0, 2)}) = ${f(M.LIQ_DS, 4)} kJ/(kg·K) です。温度は必ずケルビンで計算します。</p>
      <p>蒸気や冷媒では、表から <i>s</i> を読み取ります。ドームの内側では <i>s</i> = <i>s</i><sub>f</sub> + <i>x s</i><sub>fg</sub> です。</p>`,
    cam: { target: [ST.gas - 2.5, -0.4, 0], az: 0, el: 5, dist: 37 }, lit: 'gpath', look: {}, scene: 'gas',
    fig: "同じ状態、同じ Δs",
  },
  {
    kicker: '6.5', title: "等エントロピー過程", sub: "可逆かつ断熱",
    body: `
      <p class="lede">熱の移動も不可逆性もない過程では、エントロピーが一定に保たれます：<i>s</i><sub>2</sub> = <i>s</i><sub>1</sub>。よく断熱されたタービン、圧縮機、ノズルはこれに近いので、<b>等エントロピー過程</b>は、それらを比べるときの理想になります。</p>
      <p>比熱が一定の理想気体では、6.4 の関係式で Δ<i>s</i> = 0 とおきます。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{T_2}{T_1} &= \left(\frac{P_2}{P_1}\right)^{(k-1)/k} = \left(\frac{v_1}{v_2}\right)^{k-1} \\ Pv^k &= \text{const}\end{aligned}`)}</div>
      <p>これは、第3章のポリトロープ過程で <i>n</i> = <i>k</i> とおいた <i>Pv</i><sup><i>k</i></sup> = 一定 と同じです。</p>
      <p><b>例。</b>空気が圧縮機に ${M.IS.P1} kPa、${M.IS.T1} K で入り、${M.IS.P2} kPa で出ていきます。圧縮が等エントロピーなら、</p>
      <div class="eq">${tex(String.raw`T_2 = (${M.IS.T1})\left(\frac{${M.IS.P2}}{${M.IS.P1}}\right)^{0.4/1.4} = ${f(M.IS_T2, 1)}\ \text{K}`)}</div>
      <p>圧縮すると、熱をまったく加えなくても温度が ${f(M.IS_T2 - M.IS.T1, 0)} K 上がります。気体にされた仕事が内部エネルギーとして現れるのです。定常流れの圧縮機として（運動エネルギーと位置エネルギーの変化は無視して）、仕事は</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w_s &= h_2 - h_1 = c_p (T_2 - T_1) \\ &= (${A.cp})(${f(M.IS_W / A.cp, 1)}) = ${f(M.IS_W, 1)}\ \text{kJ/kg}\end{aligned}`)}</div>
      <p>です。冷却しながら行う等温圧縮なら、もっと少ない仕事で済みます。${M.IS.T1} K に保てば、気体は密度が高いままで、押し込むのに必要な仕事が小さくなるからです。大型の圧縮機が中間冷却器を使うのはこのためです。</p>`,
    cam: { target: [ST.isen - 2.1, -0.4, 0], az: 0, el: 5, dist: 37 }, lit: 'isentrope', look: {}, scene: 'isen',
    fig: "等エントロピー圧縮",
  },
  {
    kicker: '6.6', title: "等エントロピー効率", sub: "実際の装置が理想にどれだけ近いか",
    body: `
      <p class="lede">実際の圧縮機やタービンは断熱ですが、可逆ではありません。摩擦や混合がエントロピーを生み出すので、出口の状態は T–s 線図上で理想の状態の右側に来ます。<b>等エントロピー効率</b>は、同じ入口状態と出口圧力の間で動く等エントロピーの装置と比べたものです。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\eta_C &= \frac{w_s}{w_a} = \frac{h_{2s} - h_1}{h_{2a} - h_1} \\ \eta_T &= \frac{w_a}{w_s} = \frac{h_1 - h_{2a}}{h_1 - h_{2s}} \\ \eta_N &= \frac{V_{2a}^2}{V_{2s}^2}\end{aligned}`)}</div>
      <p>圧縮機は理想よりも<i>多くの</i>仕事を必要とし、タービンは<i>少ない</i>仕事しか出さず、ノズルは出口の運動エネルギーが小さくなります。どの比も、1 より小さくなるように書かれています。</p>
      <p><b>例。</b>6.5 の圧縮機は η<sub>C</sub> = ${M.EFF.eta} です。すると</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w_a &= \frac{w_s}{\eta_C} = \frac{${f(M.IS_W, 1)}}{${M.EFF.eta}} = ${f(M.EFF_WA, 1)}\ \text{kJ/kg} \\ T_{2a} &= ${M.IS.T1} + \frac{${f(M.EFF_WA, 1)}}{${A.cp}} = ${f(M.EFF_T2, 1)}\ \text{K}\end{aligned}`)}</div>
      <p>余分な ${f(M.EFF_WA - M.IS_W, 1)} kJ/kg は空気を温めるのに使われ、出口の空気は理想の場合より ${f(M.EFF_T2 - M.IS_T2, 1)} K 高温になります。そのエントロピーの増加は</p>
      <div class="eq">${tex(String.raw`\begin{aligned}s_{2a} - s_1 &= (${A.cp})\ln\frac{${f(M.EFF_T2, 1)}}{${M.IS.T1}} \\ &\quad - (${A.R})\ln\frac{${M.IS.P2}}{${M.IS.P1}} \\ &= ${f(M.EFF_S2, 4)}\ \text{kJ/(kg}\cdot\text{K)}\end{aligned}`)}</div>
      <p>で、熱の移動がないので、これはすべて生成されたエントロピーです。実際の経路は破線で描かれています。平衡状態が連なったものではないので、両端の状態だけが分かります。</p>`,
    cam: { target: [ST.eff + 2.1, -0.6, 0], az: 0, el: 4, dist: 35 }, lit: 'actual', look: {}, scene: 'eff',
    fig: "理想の圧縮機と実際の圧縮機",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  hotb: { text: `${X.Q} kJ を失っても温度が ${X.TH} K のまま変わらないほど大きなブロック。${X.TH} K で出ていく熱は、エントロピー Q/T を一緒に持ち去ります。`, facts: () => [['ΔS', `${f(M.DS_H, 3)} kJ/K`]] },
  coldb: { text: `${X.TL} K のブロック。同じ熱がより低い温度で入ってくると、より多くのエントロピーを運び込みます。`, facts: () => [['ΔS', `+${f(M.DS_L, 3)} kJ/K`]] },
  wall: { text: "二つの間の棒が、500 K の温度差をまたいで熱を運びます。この温度差が不可逆性であり、棒の中でエントロピーが生成されます。", facts: () => [['ΔT', `${X.TH - X.TL} K`]] },
  heat: { text: "ここまでに移った熱。", facts: s => [['Q', `${(X.Q * M.xferF(s.c)).toFixed(0)} kJ`]] },
  sbars: { text: "各ブロックのエントロピー変化 Q/T。低温のブロックが増える量は、高温のブロックが減る量より大きい。", facts: s => [["高温側の ΔS", `${f(M.DS_H * M.xferF(s.c), 3)} kJ/K`], ["低温側の ΔS", `${f(M.DS_L * M.xferF(s.c), 3)} kJ/K`]] },
  sgen: { text: "生成されたエントロピー：孤立系である二つのブロックを合わせた全体の変化。第二法則が要求するとおり、正です。", facts: s => [['S_gen', `${f(M.S_GEN * M.xferF(s.c), 3)} kJ/K`]] },
  beaker: { text: "大気圧の開いた鍋。水が沸騰している間、温度は飽和温度のままです。", facts: () => [['P', "101.325 kPa"], ['T', `${B1.T} °C`]] },
  water: { text: "1 kg の水が、一定の温度と圧力のもとで液体から蒸気になる。", facts: s => [["乾き度 x", M.boilX(s.c).toFixed(2)], ['s', `${f(B1.sf + M.boilX(s.c) * B1.sfg, 4)} kJ/(kg·K)`]] },
  flame: { text: "加えた熱は、すべて同じ温度で加わります：Δs = q/T。", facts: s => [["ここまでの q", `${(B1.hfg * M.boilX(s.c)).toFixed(0)} kJ/kg`]] },
  dome: { text: "T–s 線図上の水の飽和ドーム。その左は圧縮液、右は過熱蒸気、内側は混合物。", facts: () => [["臨界点", "647.1 K、s = 4.407"]] },
  boilLine: { text: "1 atm での沸騰：ドームを横切る水平な線で、飽和液から飽和蒸気まで。", facts: () => [['s_f', `${B1.sf}`], ['s_g', `${B1.sg}`], ['s_fg', `${B1.sfg} kJ/(kg·K)`]] },
  boilArea: { text: "経路の下の面積、T と Δs の積は、可逆過程で加えられた熱です。", facts: s => [['q', `${B1.hfg} kJ/kg のうち ${(B1.hfg * M.boilX(s.c)).toFixed(0)}`]] },
  boilNow: { text: "99.97 °C の線上の、いまの状態。", facts: s => [['x', M.boilX(s.c).toFixed(2)]] },
  qlArea: { text: "下の辺の下の面積：低温熱源へ捨てた熱。", facts: () => [['q_L', `${f(M.CT_QL, 2)} kJ/kg`]] },
  wArea: { text: "長方形の内側の面積：加えた熱から捨てた熱を引いた、サイクルの正味の仕事。", facts: () => [['w_net', `${f(M.CT_W, 2)} kJ/kg`], ['η', `${f(100 * M.CT_ETA, 1)}%`]] },
  rect: { text: "T–s 線図上のカルノーサイクル：等温変化は水平、等エントロピー変化は鉛直。熱は水平な辺でだけ出入りします。", facts: () => [['q_H', `${f(M.CT_QH, 2)} kJ/kg`], ["Δs", `${f(M.CT_DS, 4)} kJ/(kg·K)`]] },
  ctNow: { text: "時計回りに進む、いまの状態：動力サイクル。", facts: s => { const [ss, T] = M.ctAt(s.c); return [['T', `${T.toFixed(0)} K`], ["s − s₁", f(ss, 4)]]; } },
  agas: { text: "一キログラムの空気。比熱が一定の理想気体として扱います。", facts: s => { const st = M.gsAt(s.c); return [['T', `${st.T.toFixed(0)} K`], ['P', `${st.P.toFixed(0)} kPa`], ["s − s₁", f(st.s, 4)]]; } },
  apiston: { text: "まず気体を等圧で加熱し、次に温度を一定に保ったまま圧縮します。", facts: s => [['leg', M.frac(s.c / M.GS.run) < 0.47 ? "100 kPa で加熱" : "500 K で圧縮"]] },
  isobars: { text: "T–s 線図上の等圧線。同じ温度なら、圧力が高いほどエントロピーは低くなります。", facts: () => [["同じ T での差", `R ln 3 = ${f(A.R * Math.log(3), 4)}`]] },
  gpath: { text: "加熱するとエントロピーが加わり、（冷却しながら）温度一定で圧縮するとその一部が除かれます。正味の変化は、どの経路でも同じです。", facts: () => [['heating', `+${f(M.GS_A, 4)}`], ['compressing', f(M.GS_DS - M.GS_A, 4)], ["Δs", `${f(M.GS_DS, 4)} kJ/(kg·K)`]] },
  gnow: { text: "T–s 線図上のいまの状態。", facts: s => { const st = M.gsAt(s.c); return [["s − s₁", `${f(st.s, 4)} kJ/(kg·K)`]]; } },
  igas: { text: "熱の移動も摩擦もなく圧縮される空気：温度は上がるが、エントロピーは一定のまま。", facts: s => { const P = M.isP(s.c); return [['P', `${P.toFixed(0)} kPa`], ['T', `${M.isT(P).toFixed(1)} K`], ['v', `${f(M.isV(P), 3)} m³/kg`]]; } },
  ipiston: { text: "摩擦のないピストンを、ゆっくり動かします。", facts: () => [['Pv^k', 'constant']] },
  insul: { text: "断熱材：熱は出入りしないので、この過程は断熱です。", facts: () => [['Q', '0']] },
  isentrope: { text: "空気の等エントロピー圧縮での温度と圧力の関係：T は P^0.286 に比例して上がります。", facts: () => [["800 kPa での T₂", `${f(M.IS_T2, 1)} K`]] },
  isotherm: { text: "同じ圧力上昇を、温度一定で行ったもの。途中で冷却が必要です。", facts: () => [['T', "300 K"]] },
  inow: { text: "いまの状態。", facts: s => { const P = M.isP(s.c); return [['P', `${P.toFixed(0)} kPa`], ['T', `${M.isT(P).toFixed(1)} K`]]; } },
  eIsobars: { text: "入口と出口の圧力。どちらの圧縮機も状態 1 から始まり、800 kPa の等圧線上で終わります。", facts: () => [['P₂/P₁', '8']] },
  ideal: { text: "等エントロピー圧縮機：T–s 線図をまっすぐ上へ。", facts: () => [['T₂s', `${f(M.IS_T2, 1)} K`], ['w_s', `${f(M.IS_W, 1)} kJ/kg`]] },
  actual: { text: "実際の圧縮機（η_C = 0.85）：より高温で、よりエントロピーが大きくなって終わります。両端の間の状態は平衡状態ではないので、破線で描いています。", facts: () => [['T₂a', `${f(M.EFF_T2, 1)} K`], ["s₂a − s₁", `${f(M.EFF_S2, 4)} kJ/(kg·K)`]] },
  wbars: { text: "キログラムあたりの仕事：理想と実際。この比が等エントロピー効率です。", facts: () => [['w_s', `${f(M.IS_W, 1)} kJ/kg`], ['w_a', `${f(M.EFF_WA, 1)} kJ/kg`], ['η_C', `${M.EFF.eta}`]] },
};
