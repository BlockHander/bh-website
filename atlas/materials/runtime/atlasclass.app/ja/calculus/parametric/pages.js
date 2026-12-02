// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ang = th => ({ 0: '0', [Math.PI / 2]: 'π/2', [2 * Math.PI / 3]: '2π/3', [Math.PI]: 'π', [3 * Math.PI / 2]: '3π/2' })[th];
const WRONG_SQ = M.simpson(th => 0.5 * (M.R(th) - M.RC) ** 2, -M.THT, M.THT);   // ½∫(R − r)², the mistake

export const PAGES = [
  {
    kicker: "第9章", title: "媒介変数・極座標・ベクトル", sub: "時間とともに描かれる曲線",
    body: `
      <p class="lede">これまで曲線はグラフ、つまり <i>y</i> を <i>x</i> の関数として表したものでした。この章では点が動き、その <i>x</i> と <i>y</i> がそれぞれ時間の関数になります。</p>
      <p>この単元はすべて<b>BCのみ</b>です。AP Calculus BC の第9単元です。</p>
      <p>図は、経路 <i>x</i> = <i>t</i>²、<i>y</i> = <i>t</i>³ − 3<i>t</i> の各点を、時刻 <i>t</i> の分だけ紙面から持ち上げます。紙の上の経路は、空間にある曲線の影で、影が忘れてしまう高さがタイミングです。</p>
      <p>この章には3つの言語が出てきます。<b>媒介変数表示</b>（<i>x</i> と <i>y</i> を <i>t</i> で表す）、<b>ベクトル</b>（位置・速度・加速度を矢印で表す）、<b>極座標</b>（角 θ の向きに距離 <i>r</i>）です。問いは従来と同じ（傾き、凹凸、長さ、面積）ですが、新しい言語で問います。</p>`,
    cam: { target: [2, 0, 1.3], az: -40, el: 24, dist: 25 }, lit: 'lifted', look: {}, scene: 'lift',
    fig: "経路とそのタイミング",
  },
  {
    kicker: '9.1', title: "媒介変数表示", sub: "x と y が、それぞれ t で決まる",
    body: `
      <p class="lede">式の組 <i>x</i> = <i>f</i>(<i>t</i>)、<i>y</i> = <i>g</i>(<i>t</i>) は、媒介変数 <i>t</i> の値ごとに1つの点を与えます。<i>t</i> が動くと、点は向きをもった曲線を描きます。ここでは −2 ≤ <i>t</i> ≤ 2 です。</p>
      <div class="eq">${tex(String.raw`x = t^2,\quad y = t^3 - 3t`)}</div>
      ${rows(["<i>t</i>", '−2', '−1', '0', '1', '2'], [["<i>x</i>", ...[-2, -1, 0, 1, 2].map(t => g(M.X(t)))], ["<i>y</i>", ...[-2, -1, 0, 1, 2].map(t => g(M.Y(t)))]])}
      <p>点は (4, −2) から出発し、(1, 2) まで上がり、<i>t</i> = 0 で原点を通り、(1, −2) まで下がって、(4, 2) に戻ります。(3, 0) は <i>t</i> = −√3 と <i>t</i> = √3 で2回通ります。媒介変数表示の曲線は自分自身と交わることができ、関数のグラフにはできないことです。</p>
      <p><b>媒介変数の消去</b>：<i>y</i> = <i>t</i>(<i>t</i>² − 3) なので、<i>y</i>² = <i>t</i>²(<i>t</i>² − 3)² = <i>x</i>(<i>x</i> − 3)² です。この式は同じ点をもちますが、向きとタイミングが失われています。紙の上の円錐は向きを、持ち上げた曲線はタイミングを保っています。</p>`,
    cam: { target: [2, 0, 1.1], az: -24, el: 14, dist: 22 }, lit: 'path', look: {}, scene: 'lift',
    fig: "x = t²、y = t³ − 3t",
  },
  {
    kicker: '9.2', title: "媒介変数表示された曲線の傾き", sub: "dy/dx = (dy/dt)/(dx/dt)",
    body: `
      <p class="lede">短い時間 <i>dt</i> の間に、点は横に <i>dx</i>、上に <i>dy</i> 動きます。傾きはその比で、<i>dt</i> は約分されます。</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dx} = \frac{dy/dt}{dx/dt}, \qquad \frac{dx}{dt} \ne 0`)}</div>
      <p>この輪では、<i>dx</i>/<i>dt</i> = 2<i>t</i>、<i>dy</i>/<i>dt</i> = 3<i>t</i>² − 3 です。<i>t</i> = ${M.TS} のとき点は (${M.X(M.TS)}, ${M.Y(M.TS)}) にあり、<i>dx</i>/<i>dt</i> = ${M.DX(M.TS)}、<i>dy</i>/<i>dt</i> = ${M.DY(M.TS)} です。</p>
      <div class="eq">${tex(String.raw`\left.\frac{dy}{dx}\right|_{t=${M.TS}} = \frac{${M.DY(M.TS)}}{${M.DX(M.TS)}} = ${g(M.slope(M.TS))}`)}</div>
      <p>接線：<i>y</i> − ${M.Y(M.TS)} = ${g(M.slope(M.TS))}(<i>x</i> − ${M.X(M.TS)})。青い矢印は、単位時間あたりの横の進み <i>dx</i>/<i>dt</i> と縦の上がり <i>dy</i>/<i>dt</i> です。</p>
      <p><b>水平な接線</b>：<i>dy</i>/<i>dt</i> = 0 かつ <i>dx</i>/<i>dt</i> ≠ 0 となるのは <i>t</i> = ±${M.TH} のときで、点は (1, −2) と (1, 2) です。<b>垂直な接線</b>：<i>dx</i>/<i>dt</i> = 0 かつ <i>dy</i>/<i>dt</i> ≠ 0 となるのは <i>t</i> = 0 の原点です。(3, 0) には接線が2本あり、傾きは ±√3 ≈ ±${f(M.slope(M.TC))} で、通過ごとに1本ずつです。</p>`,
    cam: { target: [16.1, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'sTangent', look: {}, scene: 'slope',
    fig: "単位時間あたりの変化の割合",
  },
  {
    kicker: '9.3', title: "2階導関数", sub: "傾きを微分し、もう一度 dx/dt で割る",
    body: `
      <p class="lede"><i>d</i>²<i>y</i>/<i>dx</i>² は、<i>x</i> が単位量だけ変化するときの傾きの変化の速さです。傾きを <i>t</i> で微分し、もう一度 <i>dx</i>/<i>dt</i> で割ります：</p>
      <div class="eq">${tex(String.raw`\frac{d^2y}{dx^2} = \frac{\dfrac{d}{dt}\!\left(\dfrac{dy}{dx}\right)}{dx/dt}`)}</div>
      <p>ループでは ${tex.inline(String.raw`\frac{dy}{dx} = \frac{3t^2 - 3}{2t} = \tfrac32 t - \tfrac32 t^{-1}`)} で、その <i>t</i> 微分は ${tex.inline(String.raw`\tfrac32 + \tfrac{3}{2t^2}`)} です。2<i>t</i> で割ると：</p>
      <div class="eq">${tex(String.raw`\frac{d^2y}{dx^2} = \frac{3(t^2+1)}{4t^3}`)}</div>
      <p><i>t</i> = ${M.TS} のとき 15/32 ≈ ${f(M.d2(M.TS), 3)} で正、つまり下に凸です。符号は <i>t</i> の符号と同じで、赤い半分（<i>t</i> &gt; 0）は上に曲がり、青い半分（<i>t</i> &lt; 0）は下に曲がります。</p>
      <p><b>落とし穴</b>：(<i>d</i>²<i>y</i>/<i>dt</i>²)/(<i>d</i>²<i>x</i>/<i>dt</i>²) = 6<i>t</i>/2 = ${g(M.D2Y(M.TS) / M.D2X())}（<i>t</i> = ${M.TS} のとき）。これは <i>d</i>²<i>y</i>/<i>dx</i>² ではありません。</p>`,
    cam: { target: [30.1, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'cUp', look: {}, scene: 'concave',
    fig: "上に凸、下に凸",
  },
  {
    kicker: '9.4', title: "弧の長さ", sub: "速さを足し合わせる",
    body: `
      <p class="lede">時間 <i>dt</i> の間に、点は距離 ${tex.inline(String.raw`\sqrt{dx^2 + dy^2} = \sqrt{(dx/dt)^2 + (dy/dt)^2}\,dt`)} だけ動きます。これを足し合わせます：</p>
      <div class="eq">${tex(String.raw`L = \int_a^b \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt`)}</div>
      <p>これが曲線の長さになるのは、<i>t</i> が <i>a</i> から <i>b</i> まで動くときに曲線が1回だけたどられる場合です。ループは −√3 ≤ <i>t</i> ≤ √3 で1回たどられます：</p>
      <div class="eq">${tex(String.raw`L = \int_{-\sqrt3}^{\sqrt3} \sqrt{4t^2 + (3t^2 - 3)^2}\,dt`)}</div>
      <p>これは ${f(M.LOOP_L, 3)} です。原始関数は見つかりません。AP の多くの弧長と同じく、電卓で計算する積分です。赤い弦は公式の由来を示します。各弦は ${tex.inline(String.raw`\sqrt{\Delta x^2 + \Delta y^2}`)} で、${tex.inline(String.raw`\sqrt{x'^2 + y'^2}\,\Delta t`)} に近く、その合計は下から長さに近づきます。</p>
      ${rows(['chords', ...[2, 4, 8, 24].map(String)], [['total', ...[2, 4, 8, 24].map(n => f(M.chordLen(n), 3))]])}`,
    cam: { target: [44.1, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'aChords', look: {}, scene: 'arc',
    fig: "弦が長さに近づいていく",
  },
  {
    kicker: '9.5', title: "ベクトル値関数", sub: "位置、速度、加速度",
    body: `
      <p class="lede">動く点を1つの対象として、位置ベクトル <b>r</b>(<i>t</i>) = ⟨<i>x</i>(<i>t</i>), <i>y</i>(<i>t</i>)⟩ と書きます。その導関数は成分ごとに求めます：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf r(t) &= \langle t^2,\ t^3 - 3t\rangle \\ \mathbf v(t) = \mathbf r'(t) &= \langle 2t,\ 3t^2 - 3\rangle \\ \mathbf a(t) = \mathbf v'(t) &= \langle 2,\ 6t\rangle \end{aligned}`)}</div>
      <p><i>t</i> = ${M.TS} のとき、<b>r</b> = ⟨${M.X(M.TS)}, ${M.Y(M.TS)}⟩、<b>v</b> = ⟨${M.DX(M.TS)}, ${M.DY(M.TS)}⟩、<b>a</b> = ⟨${M.D2X()}, ${M.D2Y(M.TS)}⟩ です。<b>速さ</b>は速度ベクトルの大きさです：</p>
      <div class="eq">${tex(String.raw`|\mathbf v(${M.TS})| = \sqrt{${M.DX(M.TS)}^2 + ${M.DY(M.TS)}^2} = \sqrt{${M.DX(M.TS) ** 2 + M.DY(M.TS) ** 2}} \approx ${f(M.speed(M.TS), 3)}`)}</div>
      <p>速度は経路の接線方向で、粒子の進む向きを向きます。その傾き ${M.DY(M.TS)}/${M.DX(M.TS)} は 9.2 の <i>dy</i>/<i>dx</i> です。加速度は曲がりの内側、つまり凹の側を向きます。<b>v</b> に沿った成分は速さを変えます。</p>`,
    cam: { target: [58.3, 0.3, 0], az: -8, el: 6, dist: 23 }, lit: 'vVel', look: {}, scene: 'vec',
    fig: "r、v、a",
  },
  {
    kicker: '9.6', title: "ベクトル関数の積分", sub: "速度から位置へ戻る",
    body: `
      <p class="lede">ベクトル関数は成分ごとに積分します。速度から位置に戻るには出発点も必要で、これが +<i>C</i> の役割を果たします：</p>
      <div class="eq">${tex(String.raw`\mathbf r(b) = \mathbf r(a) + \int_a^b \mathbf v(t)\,dt`)}</div>
      <p>転がる車輪の縁の点は <b>v</b>(<i>t</i>) = ⟨1 − cos <i>t</i>, sin <i>t</i>⟩ で、<b>r</b>(0) = ⟨0, 0⟩ から出発します。<i>t</i> = π ではどこにありますか？</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x(\pi) &= 0 + \int_0^\pi (1 - \cos t)\,dt = \pi \\ y(\pi) &= 0 + \int_0^\pi \sin t\,dt = 2 \end{aligned}`)}</div>
      <p>よって <b>r</b>(π) = ⟨π, 2⟩ で、任意の <i>t</i> について <b>r</b>(<i>t</i>) = ⟨<i>t</i> − sin <i>t</i>, 1 − cos <i>t</i>⟩ です。</p>
      <p>図では同じ積分を和として計算します。短い ${M.STEPS} 個のステップ <b>v</b>(<i>t</i><sub><i>k</i></sub>)Δ<i>t</i> を首尾よくつなぎます。${M.STEPS / 2} ステップ後の和は ⟨${f(M.sumPath(M.STEPS / 2)[M.STEPS / 2][0], 3)}, ${f(M.sumPath(M.STEPS / 2)[M.STEPS / 2][1], 3)}⟩ で、正確な値 ⟨π, 2⟩ に近く、${M.STEPS} ステップ後は ⟨2π, 0⟩ に着きます。別の出発点なら経路全体がずれます。積分が与えるのは変位だけです。</p>`,
    cam: { target: [73.3, 1.0, 0], az: -6, el: 6, dist: 17 }, lit: 'iSteps', look: {}, scene: 'integ',
    fig: "足し合わせた速度",
  },
  {
    kicker: '9.7', title: "平面上の運動", sub: "速さ、道のり、変位",
    body: `
      <p class="lede">9.6 の縁の点は運動する粒子です。半径 1 の車輪が毎秒 1 ラジアンで右へ転がり、その点はサイクロイドを描きます。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} |\mathbf v| &= \sqrt{(1 - \cos t)^2 + \sin^2 t} \\ &= \sqrt{2 - 2\cos t} = 2\left|\sin\tfrac t2\right| \end{aligned}`)}</div>
      <p>速さは <i>t</i> = 0 と 2π で 0 です。点が地面に触れ、一瞬止まってから真上に持ち上がります。頂点 <i>t</i> = π で最大の ${f(M.cspeed(M.CTM), 0)} になり、中心の速さの2倍です。<i>dy</i>/<i>dt</i> = sin <i>t</i> &gt; 0 の間は上に動き、左へは決して動きません：<i>dx</i>/<i>dt</i> = 1 − cos <i>t</i> ≥ 0 だからです。</p>
      ${rows(["1つのアーチ、0 ≤ <i>t</i> ≤ 2π", "の積分", 'value'], [["進んだ道のり", "速さ |<b>v</b>|", `∫ 2 sin(<i>t</i>/2) <i>dt</i> = ${f(M.ARCH, 0)}`], ['displacement', "速度 <b>v</b>", `⟨2π, 0⟩、大きさ ${f(M.CT1, 3)}`]])}
      <p>距離は速さの積分、変位は速度の積分です。加速度 <b>a</b> = ⟨sin <i>t</i>, cos <i>t</i>⟩ の大きさは常に 1 で、縁の点から中心へ向かいます。</p>`,
    cam: { target: [87.5, 1.0, 0.3], az: -10, el: 9, dist: 21 }, lit: 'wVel', look: {}, scene: 'wheel',
    fig: "転がる車輪の縁上の点",
  },
  {
    kicker: '9.8', title: "極座標", sub: "ある角度の向きの距離",
    body: `
      <p class="lede">点は、極（原点）からの距離 <i>r</i> と、その半直線が正の <i>x</i> 軸となす角 θ で表せます。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x = r\cos\theta,\quad y = r\sin\theta \\ r^2 = x^2 + y^2,\quad \tan\theta = \tfrac yx \end{gathered}`)}</div>
      <p>極曲線は <i>r</i> を θ の関数として与えます。カージオイド <i>r</i> = 2 + 2 cos θ は次のとおりです。</p>
      ${rows(['θ', ...[0, Math.PI / 2, 2 * Math.PI / 3, Math.PI, 3 * Math.PI / 2].map(ang)], [["<i>r</i>", ...[0, Math.PI / 2, 2 * Math.PI / 3, Math.PI, 3 * Math.PI / 2].map(th => g(M.R(th)))], ["(<i>x</i>, <i>y</i>)", ...[0, Math.PI / 2, 2 * Math.PI / 3, Math.PI, 3 * Math.PI / 2].map(th => `(${g(M.PX(th) + 0)}, ${g(M.PY(th) + 0)})`)]])}
      <p>下にある <i>r</i> と θ のグラフから曲線を読み取ります。そこでの各高さが、上の青い半直線の長さです。θ が 0 から π まで動くと、r は 4 から 0 に減り、点は極に向かって滑り込みます。π から 2π では 4 まで戻り、下半分をなぞります。</p>
      <p><i>r</i> が負なら、半直線に沿って後ろへ進み、反対側の象限に入ります。(−2, π/3) は点 (−1, −√3) です。このカージオイドには負の <i>r</i> はありません。</p>
      `,
    cam: { target: [101.4, -2.3, 0], az: -5, el: 5, dist: 33 }, lit: 'pRay', look: {}, scene: 'polar',
    fig: "r = 2 + 2 cos θ",
  },
  {
    kicker: '9.9', title: "極曲線の傾き", sub: "θ が媒介変数",
    body: `
      <p class="lede">極曲線は θ を媒介変数とする曲線です：<i>x</i> = <i>r</i> cos θ、<i>y</i> = <i>r</i> sin θ。よって <i>dy</i>/<i>dx</i> = (<i>dy</i>/<i>d</i>θ)/(<i>dx</i>/<i>d</i>θ) で、それぞれ積の微分法を使います：</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dx} = \frac{\dfrac{dr}{d\theta}\sin\theta + r\cos\theta}{\dfrac{dr}{d\theta}\cos\theta - r\sin\theta}`)}</div>
      <p>カージオイドの θ = π/2 で、<i>r</i> = ${f(M.R(M.THS), 0)}、<i>dr</i>/<i>d</i>θ = −2 sin θ = ${f(M.DR(M.THS), 0)} です：</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dx} = \frac{(-2)(1) + (2)(0)}{(-2)(0) - (2)(1)} = ${f(M.pslope(M.THS), 0)}`)}</div>
      <p><b><i>dr</i>/<i>d</i>θ は傾きではありません。</b>その符号は、点が極から遠ざかっている（<i>dr</i>/<i>d</i>θ &gt; 0）か、近づいている（&lt; 0）かを表します。半直線上の青い矢印です。θ = π/2 では 1 ラジアンあたり 2 だけ近づいています。</p>
      <p>水平な接線には <i>dy</i>/<i>d</i>θ = 0 が必要です。θ = π/3 では <i>r</i> = 3、<i>dr</i>/<i>d</i>θ = −√3 なので、<i>dy</i>/<i>d</i>θ = −√3·(√3/2) + 3·(1/2) = 0 です。これがカージオイドの頂点 (${f(M.PX(M.THT), 1)}, ${f(M.PY(M.THT), 3)}) です。</p>`,
    cam: { target: [117.4, 0, 0], az: -6, el: 6, dist: 22 }, lit: 'qRay', look: {}, scene: 'pslope',
    fig: "接線、動径、dr/dθ",
  },
  {
    kicker: '9.10', title: "極座標での面積", sub: "長方形ではなく扇形",
    body: `
      <p class="lede">極座標の面積は、極から出る細い扇形に切って求めます。半径 <i>r</i>、角 Δθ の扇形は円の一部で、面積は ½<i>r</i>²Δθ です。これを足し合わせます：</p>
      <div class="eq">${tex(String.raw`A = \frac12\int_\alpha^\beta r^2\,d\theta`)}</div>
      <p>カージオイドの第1象限の領域 0 ≤ θ ≤ π/2 を、(2 + 2 cos θ)² = 6 + 8 cos θ + 2 cos 2θ を使って求めます：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} A &= \tfrac12\int_0^{\pi/2}(2 + 2\cos\theta)^2\,d\theta \\ &= \tfrac12\Big[6\theta + 8\sin\theta + \sin 2\theta\Big]_0^{\pi/2} \\ &= \tfrac{3\pi}{2} + 4 \approx ${f(M.AQ, 3)} \end{aligned}`)}</div>
      ${rows(['wedges', ...M.WEDGE_NS.filter(n => n !== 16).map(String)], [["½Σ<i>r</i>²Δθ", ...M.WEDGE_NS.filter(n => n !== 16).map(n => f(M.wedgeSum(n), 3))]])}
      <p>カージオイド全体、0 から 2π の面積は 6π ≈ ${f(M.AFULL)} です。積分の範囲は角で、領域をちょうど1回だけ掃く必要があります。円 <i>r</i> = 3 cos θ は 0 ≤ θ ≤ π で1回たどられるので、0 から 2π では2回数えてしまいます。</p>`,
    cam: { target: [131.4, 0, 0], az: -6, el: 8, dist: 22 }, lit: 'rWedges', look: {}, scene: 'parea',
    fig: "第1象限を埋める扇形",
  },
  {
    kicker: '9.11', title: "2つの極曲線の間の面積", sub: "外側の2乗 − 内側の2乗",
    body: `
      <p class="lede">2つの極曲線の間では、各扇形は外側の曲線の扇形から内側の曲線の扇形を取り除いたものです：</p>
      <div class="eq">${tex(String.raw`A = \frac12\int_\alpha^\beta \left(R^2 - r^2\right)d\theta`)}</div>
      <p>カージオイド <i>R</i> = 2 + 2 cos θ の内側で、円 <i>r</i> = 3 の外側の領域を考えます。2 + 2 cos θ = 3 で交わるので cos θ = ½、θ = ±π/3 です：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} A &= \tfrac12\int_{-\pi/3}^{\pi/3}\left[(2 + 2\cos\theta)^2 - 9\right]d\theta \\ &= \tfrac12\Big[-3\theta + 8\sin\theta + \sin 2\theta\Big]_{-\pi/3}^{\pi/3} \\ &= \tfrac{9\sqrt3 - 2\pi}{2} \approx ${f(M.AB, 3)} \end{aligned}`)}</div>
      <p>先に2乗してから引きます。½∫(<i>R</i> − <i>r</i>)² <i>d</i>θ は ${f(WRONG_SQ, 3)} となり、小さすぎます。扇形の面積は半径の2乗に比例するからです。いつも、図を描き、曲線の交点を求め、どちらが外側かを決めて、積分します。</p>`,
    cam: { target: [144.5, 0, 0], az: -6, el: 6, dist: 24 }, lit: 'bRegion', look: {}, scene: 'between',
    fig: "一方の内側、もう一方の外側",
  },
];

const pt = (x, y) => `(${f(x)}, ${f(y)})`;
export const PLATES = {
  // lift
  path: { text: "紙の上の経路：−2 ≤ t ≤ 2 のすべての点 (t², t³ − 3t)。円錐は進行方向を示します。これは直交座標の式では表せません。", facts: s => [['t', f(s.lift)], ["(x, y)", pt(M.X(s.lift), M.Y(s.lift))], ["直交座標での形", "y² = x(x − 3)²"]] },
  lifted: { text: "各点を、その t に比例する高さだけ紙から持ち上げたもの。上から見るとこの空間曲線は経路で、横から見るとその高さは時計です。カーテンが両者をつなぎます。", facts: s => [['t', f(s.lift)], ['height', `${f((s.lift - M.T0) * 0.75)}（t の1単位あたり 0.75）`]] },
  particle: { text: "紙の上と持ち上げた曲線の上を動く点。t = ±√3 で (3, 0) を2回通りますが、高さは異なります。同じ場所を2つの異なる時刻に通るのです。", facts: s => [['t', f(s.lift)], ["x = t²", f(M.X(s.lift))], ["y = t³ − 3t", f(M.Y(s.lift))]] },
  // slope
  sCurve: { text: "もう一度ループです。点での傾きは、x と y が時間とともに変わる速さから決まります。この曲線にはない y = f(x) の式からは決まりません。", facts: s => [['t', f(s.slope)], ["(x, y)", pt(M.X(s.slope), M.Y(s.slope))]] },
  sTangent: { text: "動く点での接線。傾きは (dy/dt)/(dx/dt) で、dy/dt = 0 のとき水平、dx/dt = 0 のとき垂直になります。", facts: s => [['dy/dt', f(M.DY(s.slope))], ['dx/dt', f(M.DX(s.slope))], ['dy/dx', Math.abs(M.DX(s.slope)) < 1e-6 ? "定義されない（垂直）" : f(M.slope(s.slope))]] },
  sRates: { text: "横の変化 dx/dt と縦の変化 dy/dt を、ともに単位時間あたりで、縮尺どおりに描いたもの。その比が傾きで、時間の単位は打ち消されます。", facts: s => [["dx/dt = 2t", f(M.DX(s.slope))], ["dy/dt = 3t² − 3", f(M.DY(s.slope))]] },
  sSpecial: { text: "水平な接線は (1, 2) と (1, −2) にあり、そこでは dy/dt = 0（t = ∓1）かつ dx/dt ≠ 0 です。垂直な接線は原点にあり、そこでは dx/dt = 0（t = 0）かつ dy/dt = −3 ≠ 0 です。", facts: () => [["t = −1", "dy/dt = 0、dx/dt = −2"], ["t = 1", "dy/dt = 0、dx/dt = 2"], ["t = 0", "dx/dt = 0、dy/dt = −3"]] },
  // concave
  cUp: { text: "0 < t ≤ 2 でたどられる半分。ここでは d²y/dx² = 3(t² + 1)/(4t³) > 0 で、曲線は上に曲がり、接線の上側にあります。", facts: s => [['t', f(s.concave)], ['d²y/dx²', s.concave > 1e-3 ? f(M.d2(s.concave), 3) : "（もう一方の半分上の点）"]] },
  cDown: { text: "−2 ≤ t < 0 でたどられる半分で、赤い半分を x 軸について折り返した像です。ここでは t³ < 0 なので d²y/dx² < 0、つまり上に凸です。", facts: s => [['t', f(s.concave)], ['d²y/dx²', s.concave < -1e-3 ? f(M.d2(s.concave), 3) : "（もう一方の半分上の点）"]] },
  cTangent: { text: "点が動くにつれて接線は回ります。d²y/dx² は、x の単位量あたりの傾きの変化の速さを表します。つまり傾きの t についての変化率を dx/dt で割ったものです。", facts: s => [['t', f(s.concave)], ['dy/dx', Math.abs(s.concave) < 1e-6 ? 'undefined' : f(M.slope(s.concave))], ["d/dt (dy/dx)", f(1.5 + 1.5 / s.concave ** 2)], ['d²y/dx²', Math.abs(s.concave) < 1e-6 ? 'undefined' : f(M.d2(s.concave), 3)]] },
  // arc
  aLoop: { text: "t = −√3 から t = √3 までのループ。(3, 0) で始まり (3, 0) で終わり、その間はちょうど1回たどられます。長さは速さの積分で、電卓で計算します。", facts: () => [['length', f(M.LOOP_L, 4)], ['integrand', "√(4t² + (3t² − 3)²)"]] },
  aChords: { text: "t について等間隔の点を結ぶ直線の弦。各弦は √(Δx² + Δy²) です。直線は最短経路なので、合計は常に長さより少し小さく、弦が短くなるほど長さに近づきます。", facts: s => [['chords', `${s.arc}`], ['total', f(M.chordLen(s.arc), 4)], ["不足分", f(M.LOOP_L - M.chordLen(s.arc), 4)]] },
  // vec
  vCurve: { text: "−2 ≤ t ≤ 2 で r(t) = ⟨t², t³ − 3t⟩ に沿って動く粒子。", facts: s => [['t', f(s.vec)], ['r(t)', `⟨${f(M.X(s.vec))}, ${f(M.Y(s.vec))}⟩`]] },
  vPos: { text: "原点から粒子へ向かう位置ベクトル。その成分は x(t) と y(t) です。", facts: s => [['r', `⟨${f(M.X(s.vec))}, ${f(M.Y(s.vec))}⟩`], ["原点からの距離", f(Math.hypot(M.X(s.vec), M.Y(s.vec)))]] },
  vVel: { text: "粒子から描いた速度 r′(t)。常に経路の接線方向で、その長さが速さです。", facts: s => [['v', `⟨${f(M.DX(s.vec))}, ${f(M.DY(s.vec))}⟩`], ["速さ |v|", f(M.speed(s.vec))], ["v の傾き", Math.abs(M.DX(s.vec)) < 1e-6 ? 'vertical' : f(M.slope(s.vec))]] },
  vAcc: { text: "加速度 v′(t)。経路の曲がりの内側を向きます。v に沿った成分があれば（a · v > 0）粒子は速くなり、v と逆向きなら遅くなります。", facts: s => { const t = s.vec, dot = M.DX(t) * 2 + M.DY(t) * 6 * t; return [['a', `⟨2, ${f(M.D2Y(t))}⟩`], ["a · v", f(dot)], ["速さは", dot > 1e-6 ? 'increasing' : dot < -1e-6 ? 'decreasing' : "一瞬だけ一定"]]; } },
  // integ
  iPath: { text: "正確な位置 r(t) = ⟨t − sin t, 1 − cos t⟩ = r(0) + ∫₀ᵗ v dt、ただし r(0) = ⟨0, 0⟩。", facts: () => [['r(π)', "⟨π, 2⟩ = ⟨3.142, 2⟩"], ['r(2π)', "⟨2π, 0⟩ = ⟨6.283, 0⟩"]] },
  iSteps: { text: `各矢印は v(tₖ)·Δt で、短い時間ステップの中間時刻での速度にステップの幅を掛けたものです。矢印を頭と尾でつなぐと変位の合計になり、各成分についてのリーマン和が同時に得られます。`, facts: s => { const k = Math.min(Math.floor(s.integ), M.STEPS), [x, y] = M.sumPath(k)[k]; return [["刻んだ区間", `${k} of ${M.STEPS}`], ['sum', `⟨${f(x, 3)}, ${f(y, 3)}⟩`], ["厳密な r(t)", `⟨${f(M.CX(k * M.CT1 / M.STEPS), 3)}, ${f(M.CY(k * M.CT1 / M.STEPS), 3)}⟩`]]; } },
  iEnds: { text: "始点 r(0) が初期条件です。v の積分からわかるのは位置の変化だけです。白抜きの丸は r(π) = ⟨π, 2⟩ と r(2π) = ⟨2π, 0⟩ を表します。", facts: () => [['r(0)', '⟨0, 0⟩'], ["∫₀^π v dt", "⟨π, 2⟩"], ["∫₀^2π v dt", "⟨2π, 0⟩"]] },
  // wheel
  wWheel: { text: "半径 1 の車輪がすべらずに転がります。中心は毎秒 1 の速さで右へ進み、車輪は毎秒 1 ラジアンで回ります。中心は (t, 1) にあります。", facts: s => [['t', f(s.wheel)], ['hub', pt(s.wheel, 1)]] },
  wTrace: { text: "ここまでに描かれたサイクロイド。1 つのアーチ（0 ≤ t ≤ 2π）の長さは 8 ですが、両端の間隔は 2π ≈ 6.283 しかありません。", facts: s => [["ここまでの道のり", f(M.cdist(s.wheel), 3)], ["ここまでの変位", f(Math.hypot(M.CX(s.wheel), M.CY(s.wheel)), 3)]] },
  wPoint: { text: "リム上の点。地面に接しているとき、その速度は 0 です。転がる車輪の最下点は、一瞬だけ静止しています。", facts: s => [['r(t)', `⟨${f(M.CX(s.wheel))}, ${f(M.CY(s.wheel))}⟩`], ['speed', f(M.cspeed(s.wheel))]] },
  wVel: { text: "速度 ⟨1 − cos t, sin t⟩。その大きさ 2|sin(t/2)| は、地面では 0、最上点では 2 です。", facts: s => [['v', `⟨${f(M.CVX(s.wheel))}, ${f(M.CVY(s.wheel))}⟩`], ['speed', f(M.cspeed(s.wheel))], ['moving', M.CVY(s.wheel) > 1e-3 ? "右上へ" : M.CVY(s.wheel) < -1e-3 ? "右下へ" : M.cspeed(s.wheel) > 1e-3 ? "右向き、水平" : "静止"]] },
  wAcc: { text: "加速度 ⟨sin t, cos t⟩。大きさは常に 1 で、常に中心を向きます。速度の 3/4 の縮尺で描いています。", facts: s => [['a', `⟨${f(M.CAX(s.wheel))}, ${f(M.CAY(s.wheel))}⟩`], ['|a|', '1.00']] },
  // polar
  pCurve: { text: "カーディオイド r = 2 + 2 cos θ を、θ を 0 から 2π まで動かして描いています。極には θ = π で 1 度だけ触れ、そこで r = 0 です。", facts: s => [['θ', f(s.polar)], ['r', f(M.R(s.polar))]] },
  pRay: { text: "x 軸の正の向きから角 θ の半直線と、その上で距離 r にある点：x = r cos θ, y = r sin θ。", facts: s => [['θ', `${f(s.polar)} rad`], ['r', f(M.R(s.polar))], ["(x, y)", pt(M.PX(s.polar), M.PY(s.polar))]] },
  pGraph: { text: "同じ関数 r = 2 + 2 cos θ を通常の軸に描いたもの。横軸が θ、縦軸が r です。各点の高さは、極座標の図での半直線の長さにあたります。", facts: s => [['θ', f(s.polar)], ['r', f(M.R(s.polar))], ['dr/dθ', f(M.DR(s.polar))]] },
  // pslope
  qCurve: { text: "x = (2 + 2 cos θ) cos θ、y = (2 + 2 cos θ) sin θ で表したカーディオイド。θ を媒介変数とする曲線です。", facts: s => [['θ', f(s.pslope)], ["(x, y)", pt(M.PX(s.pslope), M.PY(s.pslope))]] },
  qTangent: { text: "動く点での接線。傾きは (dy/dθ)/(dx/dθ) です。極（θ = π）では両方とも 0 なので、この式からは尖点の接線の傾きは求まりません。", facts: s => [['dx/dθ', f(M.DXT(s.pslope))], ['dy/dθ', f(M.DYT(s.pslope))], ['dy/dx', Math.abs(M.DXT(s.pslope)) < 1e-6 ? 'undefined' : f(M.pslope(s.pslope))]] },
  qRay: { text: "点への半直線と、それに沿った矢印で表した dr/dθ。r が増えているときは外向き、減っているときは内向きです。接線がどちらを向くかは、これではわかりません。", facts: s => [['r', f(M.R(s.pslope))], ['dr/dθ', f(M.DR(s.pslope))], ["したがって、点は", M.DR(s.pslope) > 1e-6 ? "極から遠ざかっている" : M.DR(s.pslope) < -1e-6 ? "極に近づいている" : "一瞬だけ距離が一定"]] },
  qSpecial: { text: "θ = π/3：r = 3、dy/dθ = 0 で、上の点での接線は水平です。θ = π/2：r = 2、傾きは (−2)/(−2) = 1。", facts: () => [["θ = π/3", `(${f(M.PX(M.THT), 1)}, ${f(M.PY(M.THT), 3)})、傾き 0`], ["θ = π/2", "(0, 2)、傾き 1"]] },
  // parea
  rCurve: { text: "カーディオイド全体：½∫₀^2π (2 + 2 cos θ)² dθ = 6π。", facts: () => [['area', `6π ≈ ${f(M.AFULL, 3)}`]] },
  rRegion: { text: "θ = 0 から θ = π/2 までの半直線が、カーディオイドまでの間に掃く領域。", facts: () => [['area', `3π/2 + 4 ≈ ${f(M.AQ, 4)}`]] },
  rWedges: { text: "各くさび形は、その区間の中間の角での r を半径とする扇形で、面積は ½r²Δθ です。くさび形の総和は ½∫r² dθ のリーマン和になります。", facts: s => { const n = M.WEDGE_NS[s.parea]; return [['wedges', `${n}`], ["Δθ", f(Math.PI / 2 / n, 4)], ['sum', f(M.wedgeSum(n), 4)], ['exact', f(M.AQ, 4)]]; } },
  // between
  bOuter: { text: "−π/3 < θ < π/3 では 2 + 2 cos θ > 3 なので、カーディオイドが外側の曲線になります。", facts: s => [['θ', f(s.between)], ['R', f(M.R(s.between))]] },
  bInner: { text: "円 r = 3。領域の内側の境界です。", facts: () => [['r', '3']] },
  bMeet: { text: "2 つを等しいとおくと 2 + 2 cos θ = 3、cos θ = ½、θ = ±π/3。これが積分の範囲です。", facts: () => [["θ = π/3", `(${f(M.PX(M.THT), 2)}, ${f(M.PY(M.THT), 3)})`], ["θ = −π/3", `(${f(M.PX(-M.THT), 2)}, ${f(M.PY(-M.THT), 3)})`]] },
  bRegion: { text: "θ = −π/3 から半直線が掃く領域。各細いくさび形は ½(R² − r²)Δθ で、外側の扇形から内側の扇形を引いたものです。", facts: s => [['θ', f(s.between)], ["R² − r²", f(M.R(s.between) ** 2 - 9)], ["ここまでの面積", f(M.abSoFar(s.between), 3)], ['total', `(9√3 − 2π)/2 ≈ ${f(M.AB, 3)}`]] },
};
