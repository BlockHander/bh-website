// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const VEC_CAM = { target: [ST.vec + 0.2, -0.2, 0], az: 22, el: 14, dist: 30 };

export const PAGES = [
  {
    kicker: "第5章", title: "量子力学の形式", sub: "ベクトルとしての状態、演算子としての観測量",
    body: `
      <p class="lede">波動関数は、矢印と同じように、足したり、定数倍したり、重なりをとったりできます。量子力学はそれを文字どおりに受け取ります。状態とは、可能な状態の空間にある長さ1のベクトルであり、測定できる量とはそのベクトルに作用する演算子であり、あらゆる確率は射影の2乗です。</p>
      <p>図は、3つの基底状態をもつ空間の状態を示しています。3つの軸に沿った成分が確率振幅で、その2乗(棒)が系をそれぞれの状態に見いだす確率です。それらを足すと必ず1になります。</p>
      <p>これはあらゆる量子系の言葉であり、電子のスピン(2次元)から直線上の粒子(無限次元)までに通用します。この章では、その規則を整理します。ディラック記法、エルミート演算子、測定の公準、交換子と一般の不確定性原理、そして時間発展です。</p>`,
    cam: VEC_CAM, lit: 'probs', look: {}, scene: 'vec',
    fig: "状態は単位ベクトル",
  },
  {
    kicker: '5.1', title: "ベクトルとしての状態", sub: "ケット、ブラ、内積",
    body: `
      <p class="lede">ポール・ディラックの記法では、状態を<b>ケット</b> |ψ⟩ と書きます。ケットは、内積をもつ複素ベクトル空間、すなわち<b>ヒルベルト空間</b>の中にあります。波動関数では、内積は積分です。</p>
      <div class="eq">${tex(String.raw`\langle\phi|\psi\rangle = \int \phi^*(x)\,\psi(x)\,dx, \qquad \langle\phi|\psi\rangle^* = \langle\psi|\phi\rangle`)}</div>
      <p>⟨φ| は<b>ブラ</b>で、ブラケットの左半分です。⟨ψ|ψ⟩ = 1 のとき、状態は規格化されています。正規直交基底 |<i>n</i>⟩(⟨<i>m</i>|<i>n</i>⟩ = δ<sub><i>mn</i></sub>)があれば、どんな状態も基底ケットの和であり、成分は射影で求められます。</p>
      <div class="eq">${tex(String.raw`|\psi\rangle = \sum_n c_n|n\rangle, \qquad c_n = \langle n|\psi\rangle, \qquad \sum_n |c_n|^2 = 1`)}</div>
      <p>第3章の井戸の φ<sub><i>n</i></sub> はそうした基底の1つで、そこでの <i>c</i><sub><i>n</i></sub> はまさにこれらの成分です。</p>
      <p><b>例。</b>3次元で、|ψ⟩ = (|1⟩ + 2|2⟩ + 3|3⟩)/√14 とします。その確率は次のとおりです。</p>
      <div class="eq">${tex(String.raw`\frac{1}{14} = ${M.PROBS[0].toFixed(3)}, \quad \frac{4}{14} = ${M.PROBS[1].toFixed(3)}, \quad \frac{9}{14} = ${M.PROBS[2].toFixed(3)}`)}</div>
      <p>|φ⟩ = (|1⟩ + |2⟩)/√2 とすると、重なりは ⟨φ|ψ⟩ = (1 + 2)/√28 = ${M.OVERLAP.toFixed(3)} で、|⟨φ|ψ⟩|<sup>2</sup> = 9/28 = ${M.OVERLAP2.toFixed(3)} が、|ψ⟩ にある系が |φ⟩ に見いだされる確率です。</p>`,
    cam: VEC_CAM, lit: 'comps', look: {}, scene: 'vec',
    fig: "成分は射影",
  },
  {
    kicker: '5.2', title: "観測量", sub: "エルミート演算子と実数の固有値",
    body: `
      <p class="lede">測定できる量、つまり<b>観測量</b>は、すべて線形演算子 <i>Â</i> です。|ψ⟩ での期待値は ⟨ψ|<i>Â</i>|ψ⟩ で、測定される平均はどの状態でも実数でなければならないので、<i>Â</i> は<b>エルミート</b>、つまり自分自身の共役転置に等しくなければなりません。</p>
      <div class="eq">${tex(String.raw`\langle\phi|\hat A\psi\rangle = \langle\hat A\phi|\psi\rangle, \qquad A_{mn} = A_{nm}^*`)}</div>
      <p>演算子の特別な状態が<b>固有ベクトル</b>で、<i>Â</i>|<i>a</i>⟩ = <i>a</i>|<i>a</i>⟩ を満たします。エルミート演算子では、固有値 <i>a</i> は実数で、異なる固有値の固有ベクトルは直交し、それらは完全な基底をなします。図は次のものを</p>
      <div class="eq">${tex(String.raw`A = \begin{pmatrix}2 & 1\\ 1 & 2\end{pmatrix}`)}</div>
      <p>すべての単位ベクトルに作用させています。たいていは、伸びるだけでなく向きも変わります。伸びるだけの方向は2つで、(1, 1)/√2 は ${M.EIG[0].val} 倍、(1, −1)/√2 は ${M.EIG[1].val} 倍です。これらが固有ベクトルで、互いに垂直です。</p>
      <p>おなじみの演算子として、<i>x̂</i> は <i>x</i> をかける演算、<i>p̂</i> = −<i>i</i>ħ <i>d</i>/<i>dx</i>、ハミルトニアン <i>Ĥ</i> = <i>p̂</i><sup>2</sup>/2<i>m</i> + <i>V</i>(<i>x̂</i>) があり、その固有ベクトルが第3章の定常状態です。位置と運動量は連続スペクトルをもちます。その「固有関数」δ(<i>x</i> − <i>x</i><sub>0</sub>) と <i>e</i><sup><i>ipx</i>/ħ</sup> は規格化できず、和ではなく積分を通して使います。</p>`,
    cam: { target: [ST.herm, -0.4, 0], az: 0, el: 4, dist: 26 }, lit: 'test', look: {}, scene: 'herm',
    fig: "固有ベクトルは向きを保つ",
  },
  {
    kicker: '5.3', title: "測定", sub: "1つの固有値、そして新しい状態",
    body: `
      <p class="lede">測定の公準は3つの部分からなります。</p>
      <p>1. <i>A</i> の測定は、<i>Â</i> の固有値 <i>a</i><sub><i>n</i></sub> のどれか1つを与え、それ以外は与えません。<br>2. <i>a</i><sub><i>n</i></sub> が得られる確率は |⟨<i>a</i><sub><i>n</i></sub>|ψ⟩|<sup>2</sup> です(ボルンの規則)。<br>3. 測定の直後、状態は |<i>a</i><sub><i>n</i></sub>⟩ になります。すぐにもう一度測れば同じ結果が出ます。</p>
      <p>3つ目の<b>波束の収縮</b>はシュレーディンガー方程式からは出てこず、物理的に何を意味するかは今も議論されています(コペンハーゲン解釈、多世界解釈、デコヒーレンス)。何が観測されるかを計算する規則そのものは、疑われていません。</p>
      <p><b>例。</b>前のページの演算子 <i>A</i>(固有値は 3 と 1)と、次の状態を考えます。</p>
      <div class="eq">${tex(String.raw`|\psi\rangle = \frac{\sqrt3}{2}|a_1\rangle + \frac12|a_2\rangle`)}</div>
      <p>(図では |<i>a</i><sub>1</sub>⟩ から ${M.MS.th}° の向きに描かれています。)測定のたびに、確率 ${M.P1.toFixed(2)} で 3、確率 ${M.P2.toFixed(2)} で 1 が得られ、矢印はその軸に移ります。多数のコピーでは、次のようになります。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\langle A\rangle &= (0.75)(3) + (0.25)(1) = ${M.MEAN_A.toFixed(1)} \\ \sigma_A &= \sqrt{(0.75)(9) + (0.25)(1) - 2.5^2} = ${M.SIG_A.toFixed(3)}\end{aligned}`)}</div>
      <p>1回の測定で 2.5 が得られることは決してありません。|ψ⟩ が固有ベクトルなら σ<sub><i>A</i></sub> は 0 で、結果は確実に決まります。</p>`,
    cam: { target: [ST.measure, -0.2, 0], az: 0, el: 4, dist: 27 }, lit: 'mstate', look: {}, scene: 'measure',
    fig: "測定されると、状態は1つの軸に移る",
  },
  {
    kicker: '5.4', title: "交換子と不確定性", sub: "[x̂, p̂] = iħ",
    body: `
      <p class="lede">演算子は交換するとは限りません。<i>ÂB̂</i> は <i>B̂Â</i> と異なることがあります。回転がその例です(図では、本を <i>x</i> のまわりに 90° 回してから <i>z</i> のまわりに、また <i>z</i> のまわりに回してから <i>x</i> のまわりに回します。終わりの向きは異なります)。その差を測るのが<b>交換子</b>です。</p>
      <div class="eq">${tex(String.raw`[\hat A, \hat B] = \hat A\hat B - \hat B\hat A, \qquad [\hat x, \hat p] = i\hbar`)}</div>
      <p>2つ目の式は、任意の <i>f</i> に作用させるとわかります。<i>x</i>(−<i>i</i>ħ<i>f</i>′) − (−<i>i</i>ħ)(<i>xf</i>)′ = <i>i</i>ħ<i>f</i> です。任意の2つの観測量について、ロバートソンの不等式(1929年)が成り立ちます。</p>
      <div class="eq">${tex(String.raw`\sigma_A\,\sigma_B \ge \frac12\big|\langle[\hat A, \hat B]\rangle\big|`)}</div>
      <p><i>x</i> と <i>p</i> では、ハイゼンベルクの σ<sub><i>x</i></sub>σ<sub><i>p</i></sub> ≥ ħ/2 になります。交換する観測量は<b>両立する</b>といい、固有ベクトルの基底を共有して、どちらも正確に知ることができます。水素原子の <i>Ĥ</i>、<i>L̂</i><sup>2</sup>、<i>L̂<sub>z</sub></i> がその例です(第6章)。両立しない観測量はそうはいきません。角運動量の3つの成分は [<i>L̂<sub>x</sub></i>, <i>L̂<sub>y</sub></i>] = <i>i</i>ħ<i>L̂<sub>z</sub></i> を満たし、それは生成する回転と同じ規則です。</p>
      <p>時間は演算子ではありませんが、<b>エネルギーと時間</b>の関係は、寿命 τ の状態のエネルギーが約 ħ/τ だけ広がる、という意味で成り立ちます。水素の 2p 状態の寿命は τ = ${M.TAU2P * 1e9} ns なので、その線の自然幅は ħ/τ = ${sci(M.WIDTH_EV)} eV、つまり 1/(2πτ) ≈ ${f(M.WIDTH_HZ / 1e6, 0)} MHz です。</p>`,
    cam: { target: [ST.commute, -1.0, 0], az: 18, el: 16, dist: 26 }, lit: 'zthenx', look: {}, scene: 'commute',
    fig: "2つの回転、2つの順序、2つの結果",
  },
  {
    kicker: '5.5', title: "時間発展", sub: "エーレンフェスト:平均値は古典的に動く",
    body: `
      <p class="lede">シュレーディンガー方程式 <i>i</i>ħ <i>d</i>|ψ⟩/<i>dt</i> = <i>Ĥ</i>|ψ⟩ は、時間によらない <i>Ĥ</i> のとき、<b>時間発展演算子</b>によって解かれます。</p>
      <div class="eq">${tex(String.raw`|\psi(t)\rangle = e^{-i\hat Ht/\hbar}|\psi(0)\rangle = \sum_n c_n e^{-iE_nt/\hbar}|n\rangle`)}</div>
      <p>これはユニタリーで、状態ベクトルの長さを変えずに回転させるので、確率は保存されます。期待値は次のように変化し、</p>
      <div class="eq">${tex(String.raw`\frac{d\langle Q\rangle}{dt} = \frac{i}{\hbar}\langle[\hat H, \hat Q]\rangle + \Big\langle\frac{\partial\hat Q}{\partial t}\Big\rangle`)}</div>
      <p><i>Ĥ</i> と交換する観測量は<b>保存</b>されます。<i>x</i> と <i>p</i> については、<b>エーレンフェストの定理</b>(1927年)が得られます。</p>
      <div class="eq">${tex(String.raw`\frac{d\langle x\rangle}{dt} = \frac{\langle p\rangle}{m}, \qquad \frac{d\langle p\rangle}{dt} = -\Big\langle\frac{\partial V}{\partial x}\Big\rangle`)}</div>
      <p>平均値はニュートンの法則に従い、力は波束にわたって平均されます。力が波束の幅の中でほとんど変わらない場合、たとえば大きな物体では、中心は古典的な粒子とまったく同じように動きます。調和振動子では力が <i>x</i> に比例するので、どんな大きさでも厳密に成り立ちます。ずらした基底状態のガウス関数(<b>コヒーレント状態</b>、図)は、形を保ったまま ⟨<i>x</i>⟩ = <i>x</i><sub>0</sub> cos ω<i>t</i> で行ったり来たりします。レーザー光は、この種のコヒーレント状態にあります。</p>`,
    cam: { target: [ST.ehren, -0.6, 0], az: 0, el: 4, dist: 25 }, lit: 'cohere', look: {}, scene: 'ehren',
    fig: "波束がボールと一緒に揺れる",
  },
];

export const PLATES = {
  basis: { text: "3つの正規直交基底状態。どれも長さ1で、互いに垂直。", facts: () => [['⟨m|n⟩', 'δₘₙ']] },
  state: { text: "状態 |ψ⟩:長さ1のベクトル。物理を決めるのはその向きで、全体の位相ではない。", facts: s => [['|ψ⟩', `(${M.vecAt(s.c).map(c => c.toFixed(2)).join(', ')})`]] },
  comps: { text: "成分 cₙ = ⟨n|ψ⟩:|ψ⟩ が各基底状態に沿ってどれだけ伸びているか。", facts: s => M.vecAt(s.c).map((c, i) => [`c${'₁₂₃'[i]}`, c.toFixed(3)]) },
  probs: { text: "各基底状態が見つかる確率 |cₙ|²。|ψ⟩ の長さが1なので、足すと1になる。", facts: s => M.vecAt(s.c).map((c, i) => [`|c${'₁₂₃'[i]}|²`, (c * c).toFixed(3)]) },
  circle: { text: "平面上のすべての単位ベクトル。", facts: () => [] },
  ellipse: { text: "演算子 A が各ベクトルに何をするか。円は楕円になり、その軸が固有ベクトルになる。", facts: () => [['semi-axes', "3 と 1"]] },
  eigen: { text: "A の固有ベクトル。互いに垂直で、その方向では A は固有値の分だけ伸ばすだけ。", facts: () => M.EIG.map(e => [`eigenvalue ${e.val}`, `(${e.vec.map(x => x.toFixed(3)).join(', ')})`]) },
  test: { text: "試験ベクトル v(青)と Av(赤)が一緒に回る。同じ向きになるのは、固有ベクトルのときだけ。", facts: s => { const th = M.hermTh(s.c), v = [Math.cos(th), Math.sin(th)], w = M.apply(M.A, v); return [['v', `(${v.map(x => x.toFixed(2)).join(', ')})`], ["Av", `(${w.map(x => x.toFixed(2)).join(', ')})`]]; } },
  axes: { text: "A の固有ベクトル。A を測定したあとに残りうる唯一の状態。", facts: () => [['|a₁⟩', "値 3"], ['|a₂⟩', "値 1"]] },
  mstate: { text: "1回ごとに、|a₁⟩ から 30° の向きに用意した新しいコピーを測定する。4回に3回は |a₁⟩ に移る。", facts: s => { const t = M.trialAt(s.c); return [['P(3)', M.P1.toFixed(2)], ['P(1)', M.P2.toFixed(2)], ["この試行", t.snap > 0.5 ? `${t.out ? 1 : 3}` : '—']]; } },
  counts: { text: "これまでの各結果の割合と、予測される 3/4 と 1/4(黒い線)。", facts: s => { const t = M.trialAt(s.c); return [['trials', `${t.n}`], ["3 が出た回数", `${t.n1}`]]; } },
  xthenz: { text: "本を x のまわりに 90°、次に z のまわりに 90° 回したもの。", facts: () => [['order', 'Rz·Rx']] },
  zthenx: { text: "同じ2回の回転を逆の順序で行ったもの。z のまわりに 90°、次に x のまわりに 90°。回転は交換しないので、本の最終的な向きは異なる。", facts: () => [['order', 'Rx·Rz'], ["[Lx, Ly]", 'iħLz']] },
  raxes: { text: "回転の軸。x は右向き、z は手前向き。", facts: () => [] },
  well5: { text: "調和ポテンシャル、V = ½mω²x²。", facts: () => [] },
  cohere: { text: "コヒーレント状態。基底状態のガウス関数をずらしたもので、広がらずに行ったり来たりする。その中心が ⟨x⟩。", facts: s => [['⟨x⟩', M.ehX(s.c).toFixed(2)]] },
  classic: { text: "同じ位置から放した古典的なボール。力は x に比例するので、エーレンフェストの定理により ⟨x⟩ はこれと厳密に一致する。", facts: s => [['x', M.ehX(s.c).toFixed(2)]] },
};
