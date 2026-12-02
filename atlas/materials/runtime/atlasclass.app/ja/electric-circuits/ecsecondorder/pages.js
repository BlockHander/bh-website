// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const Lm = M.L * 1e3, Cu = M.C * 1e6;
const OV = M.coeffs(M.R_OVER), CR = M.coeffs(M.R_CRIT), UN = M.UND;
const ipk = R => Math.max(...Array.from({ length: 2001 }, (_, k) => Math.abs(M.iNat(R, k / 1000))));

export const PAGES = [
  {
    kicker: "第7章", title: "二次回路", sub: "RLC 回路、減衰、そして振動",
    body: `
      <p class="lede">コンデンサーとインダクターを一つの回路に入れると、新しいことが起こります。エネルギーが二つの間を行き来できるのです。コンデンサーの電場からインダクターの磁場へ、そしてまた戻る。そのため、回路は<b>振動</b>できます。</p>
      <p>図では、${M.V0} V に充電された ${Cu} µF のコンデンサーを、${M.R_UNDER} Ω の抵抗と ${Lm} mH のインダクターの直列につなぎます。電圧は RC 回路のようにただ減衰するのではなく、ゼロを行き過ぎ、揺り戻し、毎ミリ秒約 ${g(M.F_D, 2)} 回振動しながら小さくなっていきます。</p>
      <p>エネルギーをためる素子が二つあると、二階の微分方程式になります。これが<b>二次回路</b>です。この章では次を学びます。</p>
      <ul class="rules">
        <li>直列 RLC 回路の<b>特性方程式</b>と、その二つの解</li>
        <li>三種類の応答：<b>過減衰</b>、<b>臨界減衰</b>、<b>不足減衰</b></li>
        <li><b>ステップ応答</b>とオーバーシュート</li>
        <li>コンデンサーとインダクターの間を行き来するエネルギー</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: -0.2 }), lit: 'opCurve', look: {}, scene: 'open',
    fig: "直列RLC回路が振動する様子",
  },
  {
    kicker: '7.1', title: "特性方程式", sub: "s² + 2αs + ω₀² = 0",
    body: `
      <p class="lede">直列RLC回路では、すべての素子に同じ電流 <i>i</i> が流れる。ループにKVLを適用し、コンデンサーの電圧 <i>v</i> について <i>i</i> = <i>C</i> d<i>v</i>/d<i>t</i> を使うと、次の式になる。</p>
<div class="eq">${tex(String.raw`LC\,\frac{d^2v}{dt^2} + RC\,\frac{dv}{dt} + v = 0`)}</div>
<p>定係数の線形方程式と同じように、<i>v</i> = <i>Ae<sup>st</sup></i> とおく。微分するたびに <i>s</i> が1つ出てくるので、全体を割ると<b>特性方程式</b>が残る。</p>
<div class="eq">${tex(String.raw`s^2 + 2\alpha s + \omega_0^2 = 0, \qquad \alpha = \frac{R}{2L}, \quad \omega_0 = \frac{1}{\sqrt{LC}}`)}</div>
<div class="eq">${tex(String.raw`s_{1,2} = -\alpha \pm \sqrt{\alpha^2 - \omega_0^2}`)}</div>
<p><b>α</b> は<b>減衰係数</b>、<b>ω₀</b> は<b>共振周波数</b>で、どちらも単位は s⁻¹（rad/s）。${Lm} mH と ${Cu} µF なら、<i>R</i> の値にかかわらず ω₀ = 1/√(${tex.inline(String.raw`10^{-8}`)}) = ${g(M.W0 * 1000)} rad/s になる。</p>
<p>図は、<i>R</i> を 0 から ${M.R_MAX} Ω まで変えたときの2つの解を<b>s平面</b>上に描いたものだ。α &lt; ω₀ の間は平方根の中が負で、2つの解は半径 ω₀ の円周上にある複素共役の対になる。α = ω₀ で実軸上で出会い、それを超えると実軸に沿って左右に分かれる。解がどこにあるかで、すべてが決まる。</p>
${rows(['', 'condition', 'roots', 'here'], [['overdamped', "α &gt; ω₀", "異なる2つの実数解", `<i>R</i> &gt; ${g(M.R_CRIT)} Ω`], ["臨界減衰", "α = ω₀", "重解（実数）", `<i>R</i> = ${g(M.R_CRIT)} Ω`], ['underdamped', "α &lt; ω₀", "複素共役の対", `<i>R</i> &lt; ${g(M.R_CRIT)} Ω`]])}
<p>境目となる抵抗は <i>R</i> = 2√(<i>L</i>/<i>C</i>) = ${g(M.R_CRIT)} Ω である。</p>`,
    cam: cam('roots', 25, { az: 6, dx: -0.2 }), lit: 'rtRoots', look: {}, scene: 'roots',
    fig: "R を変えたときの s 平面上の解",
  },
  {
    kicker: '7.2', title: "過減衰", sub: "2つの実根",
    body: `
      <p class="lede"><i>R</i> = ${M.R_OVER} Ω のとき、α = ${M.R_OVER}/(2 × ${M.L}) = ${g(M.alphaOf(M.R_OVER) * 1000)} s⁻¹ で、ω₀ より大きい。解は実数になる。</p>
<div class="eq">${tex(String.raw`s_{1,2} = ${g((OV.s1 + OV.s2) * 500)} \pm \sqrt{${g(-(OV.s1 + OV.s2) * 500)}^2 - ${g(M.W0 * 1000)}^2} = ${g((OV.s1 + OV.s2) * 500)} \pm ${g((OV.s1 - OV.s2) * 500)}`)}</div>
<p>よって <i>s</i><sub>1</sub> = ${g(OV.s1 * 1000)} s⁻¹、<i>s</i><sub>2</sub> = ${g(OV.s2 * 1000)} s⁻¹。応答は、減衰する2つの指数関数の和である。</p>
<div class="eq">${tex(String.raw`v(t) = A_1 e^{s_1 t} + A_2 e^{s_2 t}`)}</div>
<p>未知数が2つなので、初期条件も2つ必要だ。コンデンサーの電圧は急に変われないので <i>v</i>(0) = ${M.V0} V。インダクターの電流も急に変われず、初めは 0 だったので、<i>i</i>(0) = <i>C</i> d<i>v</i>/d<i>t</i>(0) = 0 となる。</p>
<div class="eq">${tex(String.raw`A_1 + A_2 = ${M.V0}, \qquad s_1A_1 + s_2A_2 = 0`)}</div>
<p>これから <i>A</i><sub>1</sub> = ${g(OV.A1, 2)} V、<i>A</i><sub>2</sub> = ${g(OV.A2, 2)} V が求まる。速い項は 1 ミリ秒もかからずに消える。遅い項は時定数 1/${g(-OV.s1 * 1000)} s = ${g(-1 / OV.s1)} ms で、収まるまでの時間を決める。電圧は 0 を横切らずに 0 へ沈んでいく。抵抗を大きくすると <i>s</i><sub>1</sub> は 0 に近づき、さらに遅くなる。</p>`,
    cam: cam('over', 25, { az: -6, dx: -0.2 }), lit: 'ovCurve', look: {}, scene: 'over',
    fig: "過減衰の応答",
  },
  {
    kicker: '7.3', title: "臨界減衰", sub: "1つの重解",
    body: `
      <p class="lede"><i>R</i> = ${g(M.R_CRIT)} Ω ちょうどのとき、α = ω₀ = ${g(M.W0 * 1000)} s⁻¹ で平方根は 0 になり、2つの解はどちらも −α になる。同じ指数関数が2つあっても独立な解にはならないので、2つ目の解は <i>te</i><sup>−α<i>t</i></sup> になる。</p>
<div class="eq">${tex(String.raw`v(t) = (B_1 + B_2 t)\,e^{-\alpha t}`)}</div>
<p><i>v</i>(0) = ${M.V0} V から <i>B</i><sub>1</sub> = ${M.V0} V。d<i>v</i>/d<i>t</i>(0) = 0 から <i>B</i><sub>2</sub> − α<i>B</i><sub>1</sub> = 0 なので、<i>B</i><sub>2</sub> = α<i>B</i><sub>1</sub> = ${g(CR.B2 * 1000)} V/s となる。</p>
<p>これは、行き過ぎずに電圧が 0 に戻れる最も速い応答だ。抵抗がこれより小さいと 0 を横切ってしまい、大きいと過減衰になって遅くなる。電流は <i>t</i> = 1/α = ${g(1 / CR.a, 2)} ms でピークの ${g(ipk(M.R_CRIT), 1)} mA に達する。</p>
<p>行き過ぎると困るが、速さも欲しい場面では、臨界減衰に近い設計がよく使われる。たとえば、揺れずに落ち着くべきメーターの針、自動車のサスペンション（力学的な2次系）、トラック間を移動するハードディスクのヘッドなどだ。</p>`,
    cam: cam('critical', 25, { az: 6, dx: -0.2 }), lit: 'crCurve', look: {}, scene: 'critical',
    fig: "臨界減衰の応答",
  },
  {
    kicker: '7.4', title: "不足減衰", sub: "減衰振動",
    body: `
      <p class="lede"><i>R</i> = ${M.R_UNDER} Ω のとき、α = ${g(UN.a * 1000)} s⁻¹ は ω₀ より小さく、解は複素数になる。</p>
<div class="eq">${tex(String.raw`s_{1,2} = -\alpha \pm j\omega_d, \qquad \omega_d = \sqrt{\omega_0^2 - \alpha^2} = \sqrt{${g(M.W0 * 1000)}^2 - ${g(UN.a * 1000)}^2} = ${g(UN.wd * 1000)}\ \text{rad/s}`)}</div>
<p>オイラーの公式により、<i>e</i><sup>±<i>j</i>ω<i><sub>d</sub>t</i></sup> は余弦と正弦にまとめられる。応答は、減衰する包絡線の内側で<b>減衰角周波数</b> ω<sub><i>d</i></sub> で振動する正弦波になる。</p>
<div class="eq">${tex(String.raw`v(t) = e^{-\alpha t}\,(B_1\cos\omega_d t + B_2\sin\omega_d t)`)}</div>
<p>初期条件から <i>B</i><sub>1</sub> = ${M.V0} V、<i>B</i><sub>2</sub> = α<i>B</i><sub>1</sub>/ω<sub><i>d</i></sub> = ${g(UN.B2)} V。電圧は周期 2π/ω<sub><i>d</i></sub> = ${g(M.T_D, 3)} ms（${g(M.F_D * 1000, 0)} Hz）で振動し、包絡線（青）は <i>e</i><sup>−α<i>t</i></sup> に従って縮み、${g(1 / UN.a, 3)} ms ごとに <i>e</i> 分の1になる。</p>
<p><i>R</i> → 0 では α → 0 となる。振動は止まらず、ω<sub><i>d</i></sub> → ω₀ になる。理想的なLC回路は ω₀ で永久に振動し続ける。これがあらゆるラジオの同調回路の原理だ。</p>
${rows(["<i>R</i>", 'type', "解 (s⁻¹)", "|<i>i</i>| の最大値"], [[`${M.R_OVER} Ω`, 'over', `${g(OV.s1 * 1000)}, ${g(OV.s2 * 1000)}`, `${g(ipk(M.R_OVER), 1)} mA`], [`${g(M.R_CRIT)} Ω`, 'critical', `${g(-CR.a * 1000)} twice`, `${g(ipk(M.R_CRIT), 1)} mA`], [`${M.R_UNDER} Ω`, 'under', `${g(-UN.a * 1000)} ± <i>j</i>${g(UN.wd * 1000)}`, `${g(ipk(M.R_UNDER), 1)} mA`]])}`,
    cam: cam('under', 25, { az: -6, dx: -0.2 }), lit: 'unEnvelope', look: {}, scene: 'under',
    fig: "不足減衰の応答",
  },
  {
    kicker: '7.5', title: "ステップ応答", sub: "最終値 + 自然応答",
    body: `
      <p class="lede"><i>t</i> = 0 で、コンデンサーに電荷がなく電流も流れていない直列RLC回路（<i>R</i> = ${M.R_UNDER} Ω）に、${M.VS} V の電源をつなぐ。</p>
<p>答えは<b>最終値</b>に、同じ3種類のいずれかの自然応答を足したものになる。</p>
<div class="eq">${tex(String.raw`v(t) = v(\infty) + e^{-\alpha t}\,(B_1\cos\omega_d t + B_2\sin\omega_d t)`)}</div>
<p>定常状態の直流では、コンデンサーは開放、インダクターは短絡と同じなので、電流は流れず <i>v</i>(∞) = ${M.VS} V となる。初期条件は <i>v</i>(0) = 0 と d<i>v</i>/d<i>t</i>(0) = <i>i</i>(0)/<i>C</i> = 0 で、<i>B</i><sub>1</sub> = −${M.VS} V、<i>B</i><sub>2</sub> = −${g(UN.B2)} V が得られる。</p>
<p>電圧は<b>オーバーシュート</b>する。最初のピークはスイッチを入れてから振動の半周期後、π/ω<sub><i>d</i></sub> = ${g(M.T_PEAK, 3)} ms に現れ、その値は</p>
<div class="eq">${tex(String.raw`v_{peak} = ${M.VS}\,\big(1 + e^{-\alpha\pi/\omega_d}\big) = ${f(M.V_PEAK)}\ \text{V}`)}</div>
<p>で、${g(M.OVERSHOOT * 100, 1)}% のオーバーシュートになる。コンデンサーは一時的に電源の電圧より高い電圧をもつ。電流の流れているインダクターが、${M.VS} V に達したあともコンデンサーに電荷を押し込み続けるからだ。</p>
<p>ステップ入力に対するオーバーシュートとリンギングは、高速なデジタル信号の立ち上がりが長い配線を駆動するときにオシロスコープで見られる。配線のインダクタンスと静電容量が、不足減衰のRLC回路をつくっているのだ。</p>`,
    cam: cam('step', 25, { az: 6, dx: -0.2 }), lit: 'spCurve', look: {}, scene: 'step',
    fig: "オーバーシュートを伴う階段応答",
  },
  {
    kicker: '7.6', title: "行き来するエネルギー", sub: "½Cv² ⇄ ½Li²",
    body: `
      <p class="lede">振動の正体は、エネルギーの移動だ。7.4 の不足減衰の回路に戻ろう。コンデンサーは ½<i>CV</i><sub>0</sub>² = ½ × ${tex.inline(String.raw`10^{-6}`)} × ${M.V0}² = ${g(M.W_TOTAL)} µJ のエネルギーをもって始まり、インダクターは何ももたない。</p>
<p>コンデンサーが放電するにつれてインダクターに電流が増え、エネルギーはその磁場（赤）へ移る。コンデンサーの電圧が 0 を通るとき、残るエネルギーはすべてインダクターにある。電流はそのまま流れ続け、コンデンサーを逆向きに充電する（青）。振動1回につき2回、エネルギーは往復する。</p>
<p>往復のたびに抵抗が ${tex.inline(String.raw`\int i^2R\,dt`)} を受け取るので、合計（黒）は下がる一方だ。電流が最大のときに最も速く下がり、電流が 0 のところでは一時的に止まる。</p>
<p>共振器の質は、エネルギーが尽きるまでに何回振動するかで表されることが多い。この比が<b>Q値（質のよさ）<i>Q</i></b>で、第9章でもう一度出てくる。そこでは、同調回路が多くの周波数の中から1つをどれだけ鋭く選び出すかを決める。</p>
${rows(['', 'mechanical', 'electrical'], [['inertia', "質量 <i>m</i>", "インダクタンス <i>L</i>"], ['spring', "ばね定数 <i>k</i>", "1/<i>C</i>"], ['friction', "減衰係数 <i>b</i>", "抵抗 <i>R</i>"], ["固有周波数", "√(<i>k</i>/<i>m</i>)", "1/√(<i>LC</i>)"]])}
<p>この表は同じ方程式を2通りに書いたものだ。摩擦のあるばねにつながれた質量は、直列RLC回路と同じである。</p>`,
    cam: cam('energy', 16, { az: 5 }), lit: 'enTotal', look: {}, scene: 'energy',
    fig: "コンデンサーとインダクターのエネルギー",
  },
];

const r = (x, n = 2) => f(x, n);
const tt = c => M.cursor(c, M.T_END);
const nat = (R, label) => ({
  Circuit: { text: `充電した ${Cu} µF のコンデンサー、${R} Ω の抵抗、${Lm} mH のインダクターを直列にしたもの。`, facts: () => [['type', M.kind(R)], ['α', `${g(M.alphaOf(R) * 1000)} s⁻¹`], ['ω₀', `${g(M.W0 * 1000)} rad/s`]] },
  Others: { text: "比較のための、ほかの2つの抵抗値。", facts: () => [] },
  Curve: { text: label, facts: s => { const t = tt(s.c); return [['t', `${r(t, 3)} ms`], ['v', `${r(M.vNat(R, t))} V`], ['i', `${r(M.iNat(R, t), 1)} mA`]]; } },
});
const pre = (k, o) => Object.fromEntries(Object.entries(o).map(([a, b]) => [k + a, b]));
export const PLATES = {
  ...pre('op', nat(M.R_UNDER, "減衰しながら振動するコンデンサーの電圧。")),
  rtCircuit: { text: "抵抗を変化させる直列RLC回路。", facts: () => [['L', `${Lm} mH`], ['C', `${Cu} µF`]] },
  rtLocus: { text: "解の軌跡：不足減衰の間は半径 ω₀ の円周上を動き、そのあと実軸上を動く。", facts: () => [['ω₀', `${g(M.W0 * 1000)} rad/s`], ["臨界抵抗 R", `${g(M.R_CRIT)} Ω`]] },
  rtRoots: { text: "現在の R での2つの解。", facts: s => { const R = M.rSweep(s.c), k = M.roots(R); return [['R', `${r(R, 0)} Ω`], ['type', M.kind(R)], ['roots', k.im ? `${r(k.re[0] * 1000, 0)} ± j${r(k.im * 1000, 0)}` : `${r(k.re[0] * 1000, 0)}, ${r(k.re[1] * 1000, 0)}`]]; } },
  ...pre('ov', nat(M.R_OVER, "過減衰：0 を横切らずにゆっくり 0 へ戻る。")),
  ...pre('cr', nat(M.R_CRIT, "臨界減衰：行き過ぎずに最も速く戻る。")),
  ...pre('un', nat(M.R_UNDER, "不足減衰：減衰する正弦波。")),
  unEnvelope: { text: "振動が収まる範囲を決める包絡線 e^(−αt)。", facts: () => [['α', `${g(UN.a * 1000)} s⁻¹`], ['ω_d', `${g(UN.wd * 1000)} rad/s`]] },
  spCircuit: { text: "直列RLC回路につないだ電源。", facts: () => [['V_s', `${M.VS} V`], ['R', `${M.R_UNDER} Ω`]] },
  spFinal: { text: "電圧の行き着く先：電源の電圧。", facts: () => [['v(∞)', `${M.VS} V`]] },
  spCurve: { text: "階段応答：オーバーシュートしたあと、最終値に向かって減衰振動する。", facts: s => { const t = tt(s.c); return [['t', `${r(t, 3)} ms`], ['v', `${r(M.vStep(t))} V`], ['peak', `${r(M.V_PEAK)} V`]]; } },
  enC: { text: "コンデンサーの電場のエネルギー。", facts: s => [['½Cv²', `${r(M.wC(tt(s.c)), 1)} µJ`]] },
  enL: { text: "インダクターの磁場のエネルギー。", facts: s => [['½Li²', `${r(M.wL(tt(s.c)), 1)} µJ`]] },
  enTotal: { text: "合計：抵抗がエネルギーを熱に変えるので、下がる一方。", facts: s => { const t = tt(s.c); return [['stored', `${r(M.wC(t) + M.wL(t), 1)} µJ`], ["これまでの発熱", `${r(M.W_TOTAL - M.wC(t) - M.wL(t), 1)} µJ`]]; } },
};
