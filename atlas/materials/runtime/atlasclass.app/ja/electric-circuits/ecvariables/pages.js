// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' + -e : e}</sup>`; };

export const PAGES = [
  {
    kicker: "第1章", title: "回路の変数と素子", sub: "電荷、電流、電圧、電力、そしてそれらを使う素子",
    body: `
      <p class="lede">回路とは、電荷が通る閉じた道筋だ。電源が電荷を押して回路を一巡させ、ほかの素子は、電荷が運ぶエネルギーを使う。回路解析では、すべての素子について2つの量を求める。素子にかかる<b>電圧</b>と、素子を流れる<b>電流</b>だ。</p>
<p>図は、考えうる最も小さな回路で、${M.OPEN.V} V の電源と ${M.OPEN.R} Ω の抵抗でできている。電源は上の端子を下の端子より ${M.OPEN.V} V 高く保つ。抵抗には ${M.OPEN.V} V ÷ ${M.OPEN.R} Ω = <b>${M.OPEN_I} A</b> が流れ、${M.OPEN.V} V × ${M.OPEN_I} A = <b>${M.OPEN_P} W</b> が熱に変わる。</p>
<p>この章では、この先のコース全体で使う言葉を整える。</p>
<ul class="rules">
<li><b>電荷と電流</b>、そして電流の向きをどちらに数えるか。</li>
<li><b>電圧と電力</b>、そして素子が電力を吸収するか供給するかを決める符号規約。</li>
<li><b>エネルギー</b>：電力の積分。</li>
<li><b>理想電源</b>：独立電源と従属電源。</li>
<li><b>抵抗</b>とオームの法則。</li>
<li><b>電力収支</b>：どんな回路でも、電力の合計は 0 になる。</li>
</ul>
<p>このコースは、電気工学や情報工学の学位で最初に学ぶ回路の授業（回路解析、電気回路Iなどとよばれる）にあたり、ふつうは微積分や微分方程式と並行して履修する。</p>`,
    cam: cam('open', 13.5, { az: -8, el: 4 }), lit: 'opFlow', look: {}, scene: 'open',
    fig: "電源、抵抗、そして電流",
  },
  {
    kicker: '1.1', title: "電荷と電流", sub: "電流は、電荷が流れる速さ",
    body: `
      <p class="lede">電気<b>量</b> <i>q</i> は、クーロン（C）で測る。電子の電気量は −<i>e</i> で、<i>e</i> = ${M.E_CHARGE.toExponential(9).replace('e-19', '')} × 10<sup>−19</sup> C（正確な値）である。</p>
<p><b>電流</b>は、ある点を電荷が通過する速さで、単位はアンペア（A）。1 A = 1 C/s である。</p>
<div class="eq">${tex(String.raw`i = \frac{dq}{dt} \qquad q(t) = \int_{t_0}^{t} i\,d\tau + q(t_0)`)}</div>
<p>1 A は、毎秒 1/<i>e</i> ≈ ${sci(M.PER_AMP)} 個の電子にあたる。左の導線には ${M.WIRE_I} A が流れているので、赤い断面を毎秒およそ ${sci(M.WIRE_N)} 個の電子が横切る。</p>
<p>金属で動いている電荷は電子で、− から + へ向かってドリフトする。しかし慣例では、電流は<b>正</b>の電荷の流れとして数え、向きは電子と逆になる。このコースで <i>i</i> と書かれた矢印はすべて<b>基準方向</b>で、実際の電流が逆向きなら <i>i</i> は負の値になる。</p>
<p>グラフでは、${tex.inline(String.raw`q(t) = ${M.Q0}\,(1 - e^{-t/${M.TAU1}})`)} mC。その傾きが電流で、${tex.inline(String.raw`i(t) = ${M.Q0 / M.TAU1}\,e^{-t/${M.TAU1}}`)} mA。<i>t</i> = ${M.T1} s のとき、<i>q</i> = ${f(M.q1(M.T1))} mC、<i>i</i> = ${f(M.i1(M.T1))} mA。電荷は増え続けるが、増え方はだんだん遅くなる。</p>`,
    cam: cam('current', 25, { az: 6, dx: -0.5 }), lit: 'cuTan', look: {}, scene: 'current',
    fig: "導線を通る電荷と、その変化の速さ",
  },
  {
    kicker: '1.2', title: "電圧と電力", sub: "受動符号規約",
    body: `
      <p class="lede"><b>電圧</b>は、2点の間で単位電荷あたりに得る、または失うエネルギーで、単位はボルト（V）。1 V = 1 J/C である。電圧は必ず素子の<i>両端</i>で、+ 端子から − 端子に向けて測る。</p>
<div class="eq">${tex(String.raw`v = \frac{dw}{dq} \qquad p = \frac{dw}{dt} = \frac{dw}{dq}\cdot\frac{dq}{dt} = v\,i`)}</div>
<p><b>電力</b>は、エネルギーが使われる速さで、単位はワット（W）。1 W = 1 J/s = 1 V·A である。<i>vi</i> が吸収される電力か供給される電力かは、基準の矢印と + の向きの置き方で決まるので、このコースでは規則を決めておく。</p>
<p><b>受動符号規約</b>：基準電流が素子の + 端子に入るとき、<i>p</i> = <i>vi</i> は素子が<b>吸収</b>する電力である。− 端子に入るときは、<i>p</i> = −<i>vi</i> を使う。</p>
<ul class="rules">
<li>素子 A：電流は + に入るので、<i>p</i> = (${M.VA})(${M.IA}) = <b>+${M.PA} W</b>。正なので電力を吸収する。抵抗や充電中の電池と同じだ。</li>
<li>素子 B：電流は + から出るので、<i>p</i> = −(${M.VA})(${M.IA}) = <b>${f(M.PB, 0)} W</b>。吸収する電力が負ということは、電力を<b>供給</b>しているということで、B は電源として働いている。</li>
</ul>
<p>同じ素子が、どちらにもなりうる。スマートフォンの電池は、充電中は電力を吸収し、スマートフォンが動いているときは電力を供給する。変わるのは電流の向きだけだ。</p>`,
    cam: cam('power', 18, { az: -6 }), lit: 'pwB', look: {}, scene: 'power',
    fig: "吸収と供給",
  },
  {
    kicker: '1.3', title: "エネルギー", sub: "電力曲線の下の面積",
    body: `
      <p class="lede">電力はエネルギーの変化の速さであり、エネルギーは時間にわたって積み重ねた電力である。</p>
<div class="eq">${tex(String.raw`w = \int_{t_0}^{t} p\,d\tau`)}</div>
<p>左は、ヒーター（仮の例）が使う電力だ。最初の1時間は ${M.HI3} kW、次の1時間は ${M.LO3} kW。<i>p</i> の下の赤い面積が使われたエネルギーで、右では、<i>w</i>(<i>t</i>) が傾き <i>p</i> で増えていく。</p>
<div class="eq">${tex(String.raw`w = (${M.HI3}\ \text{kW})(1\ \text{h}) + (${M.LO3}\ \text{kW})(1\ \text{h}) = ${M.W3}\ \text{kWh}`)}</div>
<p>電力会社は<b>キロワット時</b>で料金を請求する。1 kWh = (1000 J/s)(3600 s) = 3.6 MJ なので、このヒーターが使ったのは ${g(M.MJ3, 1)} MJ だ。1 kWh あたり $${M.PRICE3.toFixed(2)}（仮の値）なら、$${(M.W3 * M.PRICE3).toFixed(2)} になる。</p>
<p>電力がなめらかに変化するときは、積分する。<i>v</i> = ${M.V3B} V、<i>i</i> = ${M.I3B}<i>e</i><sup>−<i>t</i></sup> A の素子は ${tex.inline(String.raw`p = ${M.V3B * M.I3B}e^{-t}`)} W を吸収し、全時間では</p>
<div class="eq">${tex(String.raw`w = \int_0^{\infty} ${M.W3B}e^{-t}\,dt = ${M.W3B}\ \text{J}`)}</div>`,
    cam: cam('energy', 22, { az: 6 }), lit: 'enArea', look: {}, scene: 'energy',
    fig: "電力と、それが積み重なったエネルギー",
  },
  {
    kicker: '1.4', title: "理想電源", sub: "独立電源と従属電源",
    body: `
      <p class="lede"><b>理想電圧源</b>は、流れる電流にかかわらず、端子間に決まった電圧を保つ。<b>理想電流源</b>は、必要な電圧がどうであれ、決まった電流を流す。</p>
<p>グラフでは、どちらも <i>i</i>–<i>v</i> 平面上の直線になる。${M.VS4} V の電源（赤）は水平で、どんな <i>i</i> でも <i>v</i> = ${M.VS4} V だ。${M.IS4} A の電源（青）は垂直になる。負荷抵抗 <i>R</i> をつなぐと、回路は、電源の直線と負荷線 <i>v</i> = <i>Ri</i> が交わる点にくる。<i>R</i> を変えると、電圧源の点は自分の直線上を動き（負荷が電流を決める）、電流源の点は自分の直線上を上下に動く（負荷が電圧を決める）。</p>
<p><b>従属</b>（制御）電源は、ひし形で描かれ、回路のほかの場所の電圧 <i>v<sub>x</sub></i> や電流 <i>i<sub>x</sub></i> で値が決まる。次の4種類がある。</p>
<ul class="rules">
<li>電圧制御電圧源：<i>v</i> = <i>μv<sub>x</sub></i>（<i>μ</i> の単位は V/V）。</li>
<li>電流制御電圧源：<i>v</i> = <i>ri<sub>x</sub></i>（<i>r</i> の単位は Ω）。</li>
<li>電圧制御電流源：<i>i</i> = <i>gv<sub>x</sub></i>（<i>g</i> の単位はジーメンス、S = A/V）。</li>
<li>電流制御電流源：<i>i</i> = <i>βi<sub>x</sub></i>（<i>β</i> の単位は A/A）。</li>
</ul>
<p>従属電源は、トランジスタや増幅器のモデルになる。たとえばバイポーラトランジスタは、<i>β</i> が ${M.DEP4.beta} から数百ほどの電流制御電流源によく似た振る舞いをする。</p>
<p>2つの接続は決して許されない。値の異なる理想電圧源の並列接続と、値の異なる理想電流源の直列接続だ。どちらも自己矛盾になる。</p>`,
    cam: cam('sources', 24, { az: -6 }), lit: 'srcLoad', look: {}, scene: 'sources',
    fig: "電源の記号とその直線",
  },
  {
    kicker: '1.5', title: "抵抗とオームの法則", sub: "v = iR",
    body: `
      <p class="lede"><b>抵抗</b>は電流を妨げる。理想的な（線形の）抵抗では、<b>オームの法則</b>により、電圧は電流に比例する。</p>
<div class="eq">${tex(String.raw`v = iR \qquad i = Gv,\quad G = \frac{1}{R}`)}</div>
<p><i>R</i> の単位はオーム（Ω = V/A）、<b>コンダクタンス</b> <i>G</i> の単位はジーメンス（S）である。グラフでは、各抵抗は原点を通る直線で、傾きは <i>G</i> になる。${M.RS5[0]} Ω の線が最も急で、${M.RS5[2]} Ω の線が最もなだらかだ。電圧の向きが逆になれば、電流も逆向きになる。</p>
<p>よく出てくる極限が2つある。<b>短絡</b>（<i>R</i> = 0 で、どんな電流でも <i>v</i> = 0）と、<b>開放</b>（<i>R</i> = ∞ で、どんな電圧でも <i>i</i> = 0）だ。</p>
<p>導線の抵抗は、長さ <i>L</i> とともに大きくなり、断面積 <i>A</i> が大きいほど小さくなる。<i>R</i> = <i>ρL</i>/<i>A</i> である。20 °C での銅の抵抗率は ${(M.RHO_CU * 1e8).toFixed(2)} × 10<sup>−8</sup> Ω·m なので、直径 ${M.WIRE5.d * 1e3}.0 mm の導線 ${M.WIRE5.L} m の抵抗は</p>
<div class="eq">${tex(String.raw`R = \frac{(${(M.RHO_CU * 1e8).toFixed(2)}\times10^{-8})(${M.WIRE5.L})}{\pi(0.5\times10^{-3})^2} = ${g(M.R5, 3)}\ \Omega`)}</div>
<p>抵抗が吸収する電力は、<i>p</i> = <i>vi</i> から求まる。</p>
<div class="eq">${tex(String.raw`p = vi = i^2R = \frac{v^2}{R}`)}</div>
<p>これは決して負にならない。抵抗は電力を吸収して熱に変えることしかできない。</p>`,
    cam: cam('ohm', 17, { az: 5 }), lit: 'ohm4', look: {}, scene: 'ohm',
    fig: "3つの抵抗の i–v 直線",
  },
  {
    kicker: '1.6', title: "電力収支", sub: "回路内の電力の合計は 0",
    body: `
      <p class="lede">エネルギーは保存されるので、回路で供給される電力は、いつでも吸収される電力に等しい。受動符号規約を使えば、これは1つの式になる。</p>
<div class="eq">${tex(String.raw`\sum p = 0`)}</div>
<p>図には、${M.BAL.V} V の電源と、${M.BAL.R1} Ω と ${M.BAL.R2} Ω の抵抗がある。2つの抵抗はどちらも同じ2つの<b>節点</b>、つまり上の導線と下の導線の間につながれているので、それぞれに ${M.BAL.V} V がかかる。</p>
<ul class="rules">
<li>${M.BAL.R1} Ω：<i>i</i> = ${M.BAL.V}/${M.BAL.R1} = ${M.I61} A、<i>p</i> = ${M.BAL.V}(${M.I61}) = ${M.P61} W。</li>
<li>${M.BAL.R2} Ω：<i>i</i> = ${M.BAL.V}/${M.BAL.R2} = ${M.I62} A、<i>p</i> = ${M.P62} W。</li>
<li>電源は両方に供給する。+ 端子から ${M.IS6} A が出る。+ に入る基準電流は −${M.IS6} A なので、<i>p</i> = (${M.BAL.V})(−${M.IS6}) = ${f(M.PS6, 0)} W。</li>
</ul>
<div class="eq">${tex(String.raw`${f(M.PS6, 0).replace('−', '-')} + ${M.P61} + ${M.P62} = 0`)}</div>
<p>電力の合計が 0 になることを確かめるのは、解析が終わったときの標準的な検算だ。符号の誤りや電流の間違いがあれば、ほとんどの場合、収支が合わなくなる。</p>`,
    cam: cam('balance', 23, { az: -5 }), lit: 'balBars', look: {}, scene: 'balance',
    fig: "供給される電力と吸収される電力",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opSrc: { text: "理想電圧源：円の長い側が +。端子間を 12 V に保つ。", facts: () => [['v', `${M.OPEN.V} V`], ["+ から出る i", `${M.OPEN_I} A`], ['delivers', `${M.OPEN_P} W`]] },
  opR: { text: "オームの法則が電流を決める：i = v/R。", facts: () => [['R', `${M.OPEN.R} Ω`], ['i', `${M.OPEN_I} A`], ['absorbs', `${M.OPEN_P} W`]] },
  opFlow: { text: "赤い点は、電流を数える向きに動く正の電荷：電源の + 端子から出て、抵抗を通り、− に戻る。", facts: () => [['i', `${M.OPEN_I} A`]] },
  cuWire: { text: "電流とは、赤い断面を毎秒どれだけの電荷が横切るかということ。", facts: () => [['i', `${M.WIRE_I} A`], ['electrons/s', `${sci(M.WIRE_N)}`]] },
  cuElectrons: { text: "電子の電気量は −1.602 × 10⁻¹⁹ C で、+ 側へドリフトする。向きは従来の電流と逆。", facts: () => [['charge', '−e']] },
  cuArrow: { text: "従来の電流：正の電荷が動く向き。矢印は基準で、負の値は逆向きを意味する。", facts: () => [['i', `${M.WIRE_I} A`]] },
  cuQ: { text: `q(t) = ${M.Q0}(1 − e^(−t/${M.TAU1})) mC：通過した電荷の合計。`, facts: s => { const t = M.t1(s.c); return [['t', `${r(t, 1)} s`], ['q', `${r(M.q1(t))} mC`]]; } },
  cuI: { text: `i(t) = dq/dt = ${M.Q0 / M.TAU1}e^(−t/${M.TAU1}) mA。`, facts: s => { const t = M.t1(s.c); return [['t', `${r(t, 1)} s`], ['i', `${r(M.i1(t))} mA`]]; } },
  cuTan: { text: "動いている時刻での q の接線。mC/s で表したその傾きは、mA で表した電流に等しい。", facts: s => { const t = M.t1(s.c); return [["q の傾き", `${r(M.i1(t))} mC/s`], ['i', `${r(M.i1(t))} mA`]]; } },
  pwA: { text: "基準電流は + 端子に入る：受動符号規約なので p = vi。", facts: () => [['v', `${M.VA} V`], ['i', `${M.IA} A`], ['p', `+${M.PA} W（吸収）`]] },
  pwB: { text: "基準電流は + 端子から出るので p = −vi：吸収する電力が負、つまり B は供給している。", facts: () => [['v', `${M.VA} V`], ['i', `${M.IA} A`], ['p', `${f(M.PB, 0)} W（供給）`]] },
  enP: { text: "ヒーターの電力：最初の1時間のあと、1段下がる。", facts: () => [['high', `${M.HI3} kW`], ['low', `${M.LO3} kW`]] },
  enArea: { text: "0 から t までの p の下の面積：ここまでに使ったエネルギー。", facts: s => { const t = M.t3(s.c); return [['t', `${r(t)} h`], ['w', `${r(M.w3(t))} kWh`]]; } },
  enW: { text: "w(t) = ∫p dt。その傾きは電力で、ヒーターが強のあいだはより急。", facts: () => [['total', `${M.W3} kWh`], ["ジュールで", `${g(M.MJ3, 1)} MJ`]] },
  enNow: { text: "両方のグラフの現在の時刻。", facts: s => { const t = M.t3(s.c); return [['t', `${r(t)} h`], ['p', `${r(M.p3(t), 1)} kW`], ['w', `${r(M.w3(t))} kWh`]]; } },
  srcInd: { text: "独立電源：値は電源自身で決まる。", facts: () => [["電圧源", `${M.VS4} V`], ["電流源", `${M.IS4} A`]] },
  srcDep: { text: "従属電源：値は、ほかの場所の電圧や電流の何倍かで決まる。", facts: () => [['μ', `${M.DEP4.mu} V/V`], ['r', `${M.DEP4.r} Ω`], ['g', `${M.DEP4.g} S`], ['β', `${M.DEP4.beta} A/A`]] },
  srcVline: { text: "どんな電流でも v = 6 V：電圧源の特性。", facts: s => { const [i] = M.vsOp(M.load4(s.c)); return [['load', `${r(M.load4(s.c))} Ω`], ['i', `${r(i)} A`]]; } },
  srcIline: { text: "どんな電圧でも i = 2 A：電流源の特性。", facts: s => { const [, v] = M.isOp(M.load4(s.c)); return [['load', `${r(M.load4(s.c))} Ω`], ['v', `${r(v)} V`]]; } },
  srcLoad: { text: "抵抗の直線 v = Ri。回路は、電源の直線と交わるところにくる。", facts: s => { const R = M.load4(s.c); return [['R', `${r(R)} Ω`], ["6 V の場合", `${r(M.VS4 / R)} A`], ["2 A の場合", `${r(M.IS4 * R)} V`]]; } },
  ohm2: { text: "最も急な直線：同じ電圧で最も多くの電流が流れる。", facts: s => { const v = M.v5(s.c); return [['v', `${r(v)} V`], ['i', `${r(v / 2)} A`]]; } },
  ohm4: { text: "i = v/4：1 V ごとに 4 分の 1 アンペア。", facts: s => { const v = M.v5(s.c); return [['v', `${r(v)} V`], ['i', `${r(v / 4)} A`], ['p', `${r(v * v / 4)} W`]]; } },
  ohm8: { text: "最もなだらかな直線：抵抗が最も大きい。", facts: s => { const v = M.v5(s.c); return [['v', `${r(v)} V`], ['i', `${r(v / 8)} A`]]; } },
  balSrc: { text: "電源は、両方の抵抗が使う電力を供給する。", facts: () => [["+ から出る i", `${M.IS6} A`], ["p（吸収）", `${f(M.PS6, 0)} W`]] },
  balR1: { text: "4 Ω にかかる 12 V。", facts: () => [['i', `${M.I61} A`], ['p', `${M.P61} W`]] },
  balR2: { text: "6 Ω にかかる 12 V。", facts: () => [['i', `${M.I62} A`], ['p', `${M.P62} W`]] },
  balWires: { text: "導線はそれぞれ1つの節点：理想的な導線でつながれたものはすべて同じ電圧になる。", facts: () => [["節点電圧", `${M.BAL.V} V`]] },
  balBars: { text: "各素子が吸収する電力。電源の棒は負：電力を供給している。", facts: () => [['source', `${f(M.PS6, 0)} W`], [`${M.BAL.R1} Ω`, `${M.P61} W`], [`${M.BAL.R2} Ω`, `${M.P62} W`], ['sum', "0 W"]] },
};
