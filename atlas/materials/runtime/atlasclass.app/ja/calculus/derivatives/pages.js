// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const fr = x => { const [p, q] = M.fraction(x); return q === 1 ? `${p}` : `${p < 0 ? '-' : ''}\\tfrac{${Math.abs(p)}}{${q}}`; };
const num = x => +x.toFixed(4);                                                   // 2.5, 0.1: no trailing zeros
const { a: SA } = M.SEC, PA = M.PAIR.at, C = M.COOL;

export const PAGES = [
  {
    kicker: "第2章", title: "導関数", sub: "ある点での傾き",
    body: `
      <p class="lede">導関数は、1つの入力で関数がどれだけ速く変化しているかを表します。つまり、グラフのその1点での傾きです。</p>
      <p>上のグラフは <i>f</i>(<i>x</i>) = <i>x</i>³/3 − <i>x</i> です。赤い線は曲線と同じ傾きで接していて、これが<b>接線</b>です。下のグラフは、各 <i>x</i> での接線の傾きをプロットしたものです。これが新しい関数、<b>導関数</b> <i>f</i> ′(<i>x</i>) = <i>x</i>² − 1 です。</p>
      <p><i>f</i> が増加するところでは <i>f</i> ′ は正、<i>f</i> が減少するところでは <i>f</i> ′ は負です。山と谷、つまり <i>x</i> = ±1 では接線が水平になり、<i>f</i> ′ = 0 です。</p>
      <p>この章では、導関数を極限として定義し、データから推定し、存在しない場所を見つけ、極限を使わずに求める規則を組み立てます。</p>
      `,
    cam: { target: [ST.pair + 0.3, -2.4, 0], az: 20, el: 9, dist: 32 }, lit: 'ftangent', look: {}, scene: 'pair',
    fig: "関数とその導関数",
  },
  {
    kicker: '2.1', title: "変化率", sub: "割線から接線へ",
    body: `
      <p class="lede">台車は <i>t</i> 秒後に <i>s</i>(<i>t</i>) = <i>t</i>² メートルの位置にあります。<i>t</i> = ${SA} s のとき、速さはどれだけでしょう。</p>
      <p>[${SA}, ${SA} + <i>h</i>] での<b>平均変化率</b>は、<i>P</i> と <i>Q</i> を通る<b>割線</b>の傾きです。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{s(${SA}+h) - s(${SA})}{h} &= \frac{(${SA}+h)^2 - ${M.s(SA)}}{h} \\ &= ${M.ds(SA)} + h\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>h</i> (s)</th>${M.SEC.hs.map(h => `<td>${num(h)}</td>`).join('')}</tr>
        <tr><th>平均速度 (m/s)</th>${M.SEC.hs.map(h => `<td>${num(M.secSlope(h))}</td>`).join('')}</tr>
      </table>
      <p><i>h</i> → 0 とすると、<i>Q</i> は <i>P</i> に近づき、割線は接線に変わり、平均は ${M.ds(SA)} に近づきます。<i>t</i> = ${SA} での<b>瞬間変化率</b>は ${M.ds(SA)} m/s で、<i>P</i> での接線の傾きです。</p>
      <p>変化率の単位は、出力の単位を入力の単位で割ったものです。ここではメートル毎秒です。</p>`,
    cam: { target: [ST.sec + 1, 2.25, 0], az: -10, el: 4, dist: 19.5 }, lit: 'secant', look: {}, scene: 'sec',
    fig: "割線が接線になる",
  },
  {
    kicker: '2.2', title: "導関数", sub: "差分商の極限",
    body: `
      <p class="lede"><i>x</i> = <i>a</i> での <i>f</i> の導関数は、極限が存在するとき、割線の傾きの極限です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f'(a) &= \lim_{h\to0}\frac{f(a+h) - f(a)}{h} \\ &= \lim_{x\to a}\frac{f(x) - f(a)}{x - a}\end{aligned}`)}</div>
      <p>2つの形は <i>x</i> = <i>a</i> + <i>h</i> とおいた同じ極限です。存在するとき、<i>f</i> は <i>a</i> で<b>微分可能</b>であるといいます。</p>
      <p><i>a</i> を動かせば、<i>f</i> ′ は関数になります。<i>f</i>(<i>x</i>) = <i>x</i>³/3 − <i>x</i> では、展開して <i>h</i> を約分します。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\frac{f(x+h) - f(x)}{h} \\ &= x^2 + xh + \tfrac13h^2 - 1 \;\to\; x^2 - 1\end{aligned}`)}</div>
      <p><i>f</i> ′(<i>x</i>)、<i>y</i> ′、<i>dy</i>/<i>dx</i>、(<i>d</i>/<i>dx</i>) <i>f</i>(<i>x</i>) はどれも導関数を表します。<i>x</i> = ${PA} では <i>f</i> ′(${PA}) = ${M.dg(PA)} なので、そこでの接線は ${tex.inline(String.raw`y = ${fr(M.g(PA))} + ${M.dg(PA)}(x - ${PA})`)} です。</p>`,
    cam: { target: [ST.pair, -2.4, 0], az: -8, el: 3, dist: 30 }, lit: 'fderiv', look: {}, scene: 'pair',
    fig: "f′ は f の傾きをグラフにしたもの",
  },
  {
    kicker: '2.3', title: "導関数の推定", sub: "値の表から",
    body: `
      <p class="lede">表からは、導関数は最も近い測定値をまたぐ割線の傾きで推定することしかできません。コーヒーが冷めていきます。<i>T</i> ′(${C.at}) を推定するには、<i>t</i> = ${C.at} の前後の測定値を使います。</p>
      <table class="data">
        <tr><th><i>t</i> (min)</th>${M.TABLE.map(([x]) => `<td>${x}</td>`).join('')}</tr>
        <tr><th><i>T</i>(<i>t</i>) (°C)</th>${M.TABLE.map(([, y]) => `<td>${y.toFixed(1)}</td>`).join('')}</tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}T'(${C.at}) &\approx \frac{T(${C.hi}) - T(${C.lo})}{${C.hi} - ${C.lo}} \\ &= \frac{${M.Tread(C.hi).toFixed(1)} - ${M.Tread(C.lo).toFixed(1)}}{${C.hi - C.lo}} \\ &= ${t(M.ESTIMATE)}\ {}^\circ\text{C/min}\end{aligned}`)}</div>
      <p>文脈で言うと、<i>t</i> = ${C.at} min で温度は毎分約 ${f(-M.ESTIMATE, 1)} °C の割合で下がっています。単位は <i>T</i> の単位を <i>t</i> の単位で割ったものです。</p>
      <p>青の<b>対称差分商</b> [<i>T</i>(7 + <i>h</i>) − <i>T</i>(7 − <i>h</i>)]/2<i>h</i> は、真の接線、傾き ${f(M.dT(C.at))} に近づいていきます。</p>`,
    cam: { target: [ST.cool + 3, 3.1, 0], az: -6, el: 3, dist: 23 }, lit: 'chord', look: {}, scene: 'cool',
    fig: "T′(7) を推定する",
  },
  {
    kicker: '2.4', title: "微分可能性と連続性", sub: "導関数が存在しない所",
    body: `
      <p class="lede"><i>f</i> が <i>a</i> で微分可能なら、<i>f</i> は <i>a</i> で連続です。逆は成り立ちません。</p>
      <p>導関数が存在するには、左（青）からの割線の傾きと右（赤）からの割線の傾きが、<b>同じ有限の</b>値に近づく必要があります。<i>x</i> = 0 では次のとおりです。</p>
      <table class="data">
        <tr><th></th><th>左</th><th>右</th></tr>
        <tr><td>角、|<i>x</i>|</td><td>−1</td><td>1</td></tr>
        <tr><td>尖点、<i>x</i><sup>2/3</sup></td><td>−∞</td><td>+∞</td></tr>
        <tr><td>垂直な接線、<i>x</i><sup>1/3</sup></td><td>+∞</td><td>+∞</td></tr>
        <tr><td>跳躍</td><td>−∞</td><td>${f(M.rightSlope(M.FAILS[3].f, 1), 1)}</td></tr>
      </table>
      <p>最初の3つは 0 で連続ですが微分可能ではありません。跳躍は連続ですらありません。</p>
      <p><b>つなぎ目。</b> <i>g</i>(<i>x</i>) = <i>x</i>²（<i>x</i> ≤ ${M.PIECE.at}）、2<i>x</i> − 1（<i>x</i> > ${M.PIECE.at}）。どちらの式も <i>x</i> = ${M.PIECE.at} で ${M.PIECE.left(M.PIECE.at)} になるので、<i>g</i> は連続です。傾き ${M.PIECE.dleft(M.PIECE.at)} と ${M.PIECE.dright(M.PIECE.at)} が一致するので、<i>g</i> ′(${M.PIECE.at}) = ${M.PIECE.dright(M.PIECE.at)} です。まず連続性を確かめましょう。連続でなければ、傾きが一致しても意味がありません。</p>`,
    cam: { target: [ST.diff, 0.35, 0], az: -5, el: 3, dist: 25 }, lit: 'corner', look: {}, scene: 'diff',
    fig: "x = 0 での左側と右側の割線",
  },
  {
    kicker: '2.5', title: "べき乗の微分法", sub: "指数を前に出し、指数を1減らす",
    body: `
      <p class="lede">任意の実数 <i>n</i> について、${tex.inline(String.raw`\dfrac{d}{dx}\,x^n = n\,x^{n-1}`)}。</p>
      <p><b><i>n</i> = 3 の場合の理由。</b>一辺 <i>x</i> の立方体を Δ<i>x</i> だけ大きくします。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\frac{(x+\Delta x)^3 - x^3}{\Delta x} \\ &= 3x^2 + 3x\,\Delta x + (\Delta x)^2 \;\to\; 3x^2\end{aligned}`)}</div>
      <p>3枚の赤い板が 3<i>x</i>²Δ<i>x</i> です。青い棒と黒い角は、Δ<i>x</i> よりも速く小さくなります。<i>x</i> = ${M.CUBE.x} では、体積は一辺の長さ1あたり ${M.cubeSlope} 立方単位の割合で増えます。</p>
      <p>まず、根号と逆数をべき乗に書き直します。</p>
      <table class="data">
        <tr><th><i>f</i>(<i>x</i>)</th><th>べき乗の形</th><th><i>f</i> ′(<i>x</i>)</th></tr>
        <tr><td><i>x</i><sup>5</sup></td><td><i>x</i><sup>5</sup></td><td>5<i>x</i><sup>4</sup></td></tr>
        <tr><td>1/<i>x</i><sup>2</sup></td><td><i>x</i><sup>−2</sup></td><td>−2<i>x</i><sup>−3</sup> = −2/<i>x</i><sup>3</sup></td></tr>
        <tr><td>√<i>x</i></td><td><i>x</i><sup>1/2</sup></td><td>½<i>x</i><sup>−1/2</sup> = 1/(2√<i>x</i>)</td></tr>
      </table>
      <p>指数は定数でなければなりません。2<sup><i>x</i></sup> はべき関数ではありません。</p>`,
    cam: { target: [ST.cube + 0.5, 0.5, 0.5], az: 36, el: 24, dist: 21 }, lit: 'slabs', look: {}, scene: 'cube',
    fig: "(x + Δx)³ を分解する",
  },
  {
    kicker: '2.6', title: "和と定数倍", sub: "項ごとに微分する",
    body: `
      <p class="lede">導関数は、和・差・定数倍をそのまま通り抜けます。定数だけの導関数は 0 です。</p>
      <div class="eq">${tex(String.raw`\begin{gathered}(c)' = 0 \qquad (c\,f)' = c\,f' \\ (f \pm g)' = f' \pm g'\end{gathered}`)}</div>
      <p>図では、<i>u</i> = <i>x</i>²/2（青）の傾きは <i>x</i>、<i>v</i> = 3 − <i>x</i>（灰色）の傾きは −1 です。どの <i>x</i> でも、<i>u</i> + <i>v</i>（黒）の傾きはその和 <i>x</i> − 1 です。定数 3 は <i>v</i> を傾けずに持ち上げます。</p>
      <p><b>例。</b>項ごとに微分します。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f(x) &= 4x^3 - 5x^2 + 7x - 2 \\ f'(x) &= 12x^2 - 10x + 7\end{aligned}`)}</div>
      <p>よって <i>f</i> ′(${M.POLY.at}) = ${M.dpoly(M.POLY.at)} です。−2 は何も寄与しません。</p>
      <p>先に分けましょう。(<i>x</i>² + 3)/<i>x</i> = <i>x</i> + 3<i>x</i><sup>−1</sup> の導関数は 1 − 3/<i>x</i>² です。</p>`,
    cam: { target: [ST.sum + 1.25, 2.75, 0], az: -8, el: 3, dist: 25.5 }, lit: 'uv', look: {}, scene: 'sum',
    fig: "傾きは足し算できる",
  },
  {
    kicker: '2.7', title: "正弦、余弦、eˣ、ln x", sub: "覚えておきたい4つの導関数",
    body: `
      <p class="lede"><i>x</i> はラジアンとします。</p>
      <table class="data">
        <tr><th><i>f</i>(<i>x</i>)</th><td>sin <i>x</i></td><td>cos <i>x</i></td><td><i>e</i><sup><i>x</i></sup></td><td>ln <i>x</i></td></tr>
        <tr><th><i>f</i> ′(<i>x</i>)</th><td>cos <i>x</i></td><td>−sin <i>x</i></td><td><i>e</i><sup><i>x</i></sup></td><td>1/<i>x</i></td></tr>
      </table>
      <p><b>上。</b>青い点は sin <i>x</i> の傾きをプロットし、cos <i>x</i> を描きます。<i>x</i> = 0 で 1、山で 0、±π で −1 です。</p>
      <p><b>下。</b><i>e</i><sup><i>x</i></sup> は自分自身が導関数です。傾きは高さに等しくなります（破線）。ln <i>x</i> は <i>y</i> = <i>x</i> に関する鏡像なので、傾きは逆数になります。(<i>a</i>, <i>e</i><sup><i>a</i></sup>) では <i>e</i><sup><i>a</i></sup>、(<i>e</i><sup><i>a</i></sup>, <i>a</i>) では 1/<i>e</i><sup><i>a</i></sup> です。</p>
      <p><b>例。</b>2.6 の規則を使います。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\tfrac{d}{dx}\big(3\sin x - 2e^x + 5\ln x\big) \\ &= 3\cos x - 2e^x + \tfrac5x\end{aligned}`)}</div>
      <p><i>x</i> = ${M.MIX.at} では 3 cos 1 − 2<i>e</i> + 5 = ${f(M.MIX.df(M.MIX.at), 3)} です。</p>`,
    cam: { target: [ST.trig + 0.4, -0.75, 0], az: -6, el: 3, dist: 34 }, lit: 'cos', look: {}, scene: 'trig',
    fig: "sin x、eˣ、ln x の傾き",
  },
  {
    kicker: '2.8', title: "積の微分法", sub: "導関数の積ではない",
    body: `
      <div class="eq">${tex(String.raw`(f g)' = f'g + f g'`)}</div>
      <p class="lede"><i>f</i>·<i>g</i> を、辺の長さが <i>f</i> と <i>g</i> の長方形の面積と考えましょう。</p>
      <p><i>x</i> を Δ<i>x</i> だけ動かします。面積は、赤い帯 <i>f</i>·Δ<i>g</i>、青い帯 <i>g</i>·Δ<i>f</i>、黒い角 Δ<i>f</i>·Δ<i>g</i> の分だけ増えます。Δ<i>x</i> で割って 0 に近づけると、帯は <i>f g</i> ′ + <i>g f</i> ′ になり、角は消えます。</p>
      <p><b>表から。</b><i>f</i>(2) = ${M.PROD.f}、<i>f</i> ′(2) = ${M.PROD.df}、<i>g</i>(2) = ${M.PROD.g}、<i>g</i> ′(2) = ${M.PROD.dg}。<i>h</i> = <i>f g</i> では次のようになります。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}h'(2) &= f'(2)g(2) + f(2)g'(2) \\ &= ${M.PROD.df}\cdot${M.PROD.g} + ${M.PROD.f}\cdot${M.PROD.dg} = ${M.PROD_RATE}\end{aligned}`)}</div>
      <p><i>f</i> ′(2)<i>g</i> ′(2) = ${M.PROD.df * M.PROD.dg} ではありません。これが図です。辺は ${M.PROD.f} と ${M.PROD.g} で、<i>x</i> が1増えるごとに ${M.PROD.df} と ${M.PROD.dg} の割合で増えています。</p>
      <p><b>式から。</b>(<i>x</i>²<i>e</i><sup><i>x</i></sup>)′ = 2<i>x</i> <i>e</i><sup><i>x</i></sup> + <i>x</i>²<i>e</i><sup><i>x</i></sup> = <i>x e</i><sup><i>x</i></sup>(<i>x</i> + 2)。</p>`,
    cam: { target: [ST.prod + 2, 1.2, 0], az: -16, el: 24, dist: 16.5 }, lit: 'stripG', look: {}, scene: 'prod',
    fig: "面積 f·g が増えていく",
  },
  {
    kicker: '2.9', title: "商の微分法", sub: "分母×分子の微分 − 分子×分母の微分",
    body: `
      <div class="eq">${tex(String.raw`\left(\frac{f}{g}\right)' = \frac{f'g - f g'}{g^2}, \quad g \ne 0`)}</div>
      <p class="lede">順序が重要です。分子の2つの項を入れ替えると符号が逆になります。</p>
      <p><b>例。</b> <i>q</i>(<i>x</i>) = (3<i>x</i> + 1)/(<i>x</i>² + 1)：<i>f</i> = 3<i>x</i> + 1、<i>f</i> ′ = 3、<i>g</i> = <i>x</i>² + 1、<i>g</i> ′ = 2<i>x</i>。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q'(x) &= \frac{3(x^2+1) - (3x+1)(2x)}{(x^2+1)^2} \\ &= \frac{-3x^2 - 2x + 3}{(x^2+1)^2}\end{aligned}`)}</div>
      <p><i>x</i> = ${M.QUOT.at} のとき：<i>q</i> ′(1) = (3·2 − 4·2)/2² = ${tex.inline(fr(M.dq(M.QUOT.at)))}。導関数どうしを割って 3/(2·1) = 3/2 とするのは、符号まで含めて誤りです。</p>
      <p>青い曲線は <i>q</i> ′ です。接線が水平になる点、つまり頂点（<i>x</i> = ${f(M.QPEAK, 3)}）と底（<i>x</i> = ${f(M.QLOW, 3)}）で 0 を横切ります。</p>`,
    cam: { target: [ST.quot, 1, 0], az: -6, el: 3, dist: 24 }, lit: 'dquot', look: {}, scene: 'quot',
    fig: "q とその傾き q′",
  },
  {
    kicker: '2.10', title: "正接、余接、正割、余割", sub: "正弦、余弦と商の微分法から",
    body: `
      <p class="lede">それぞれを sin と cos の商で表し、2.9 を使います。tan <i>x</i> = sin <i>x</i>/cos <i>x</i> では、分子は cos <i>x</i> · cos <i>x</i> − sin <i>x</i> · (−sin <i>x</i>) になります：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}(\tan x)' &= \frac{\cos^2 x + \sin^2 x}{\cos^2 x} \\ &= \frac{1}{\cos^2 x} = \sec^2 x\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>f</i>(<i>x</i>)</th><td>tan <i>x</i></td><td>cot <i>x</i></td><td>sec <i>x</i></td><td>csc <i>x</i></td></tr>
        <tr><th><i>f</i> ′(<i>x</i>)</th><td>sec² <i>x</i></td><td>−csc² <i>x</i></td><td>sec <i>x</i> tan <i>x</i></td><td>−csc <i>x</i> cot <i>x</i></td></tr>
      </table>
      <p>「co-」がつく関数にはマイナス符号がつきます。</p>
      <p>図では、tan <i>x</i> は ±π/2 の漸近線の間で上昇し、水平になることはありません。傾き sec² <i>x</i>（青）は 1 を下回ることがなく、1 になるのは <i>x</i> = 0 のときだけです。<i>x</i> = π/4 での傾きは sec²(π/4) = ${f(M.sec2(Math.PI / 4), 0)} です。</p>
      <p><b>例。</b> <i>x</i> = π/3 のとき、(sec <i>x</i>)′ = sec(π/3) tan(π/3) = 2√3 ≈ ${f(Math.tan(Math.PI / 3) / Math.cos(Math.PI / 3), 3)}。</p>`,
    cam: { target: [ST.tan, 0.75, 0], az: -6, el: 3, dist: 25.5 }, lit: 'sec2', look: {}, scene: 'tan',
    fig: "tan x とその傾き sec² x",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const F = (x, n = 3) => f(x, n);
const failFacts = k => s => {
  const h = M.diffH(s.c), fn = M.FAILS.find(x => x.key === k).f;
  return [['h', F(h)], ["左側の割線の傾き", F(M.leftSlope(fn, h), 2)], ["右側の割線の傾き", F(M.rightSlope(fn, h), 2)]];
};
export const PLATES = {
  fcurve: { text: "f(x) = x³/3 − x は増加し、x = −1 で向きを変えて減少し、x = 1 で再び向きを変えて、また増加します。", facts: s => { const x = M.pairX(s.c); return [['x', F(x)], ['f(x)', F(M.g(x))]]; } },
  ftangent: { text: "接線は曲線と1点で接し、その点での曲線の傾きをもちます。その傾きは、その x での導関数です。", facts: s => { const x = M.pairX(s.c); return [['x', F(x)], ["傾き f′(x) = x² − 1", F(M.dg(x))], ["したがって f は", Math.abs(M.dg(x)) < 0.02 ? 'turning' : M.dg(x) > 0 ? 'increasing' : 'decreasing']]; } },
  fderiv: { text: "関数としての導関数：各 x での高さが、その x での f の傾きです。f が向きを変える x = ±1 で 0 になり、f が減少するその間では負になります。", facts: s => { const x = M.pairX(s.c); return [['x', F(x)], ['f′(x)', F(M.dg(x))]]; } },
  sgraph: { text: "台車の位置 s(t) = t² メートル。傾きが急なほど速い。P は t = 1 s を示します。", facts: () => [['P', '(1, 1)'], ['s′(t)', '2t'], ['s′(1)', "2 m/s"]] },
  secant: { text: "割線は P と、h 秒後の Q を結びます。その傾きはこの区間の平均速度で、2 + h です。h が小さくなると、割線は接線に重なっていきます。", facts: s => { const h = M.secH(s.c); return [['h', `${F(h)} s`], ["Δs", `${F(M.s(1 + h) - M.s(1))} m`], ["傾き Δs/h", `${F(M.secSlope(h))} m/s`]]; } },
  stangent: { text: "P での接線は割線の極限です。その傾き 2 m/s が、瞬間 t = 1 s での台車の速度です。", facts: () => [['slope', "2.000 m/s"], ['line', "s = 1 + 2(t − 1)"]] },
  formula: { text: "この表は T = 22 + 68e^(−t/10)、つまり室温 22 °C に向かうニュートンの冷却から得られました。表だけでは、この曲線はわかりません。", facts: () => [["T′(7) の厳密値", `${F(M.dT(M.COOL.at))} °C/min`]] },
  data: { text: "5つの測定値。その間は測定されていないので、傾きは推定しかできません。", facts: () => M.TABLE.map(([x, y]) => [`T(${x})`, `${y.toFixed(1)} °C`]) },
  chord: { text: "7 の前後で最も近い t = 5 と t = 9 の測定値を結ぶ割線。その傾きが T′(7) の推定値です。", facts: () => [['slope', `(${M.Tread(9).toFixed(1)} − ${M.Tread(5).toFixed(1)})/4`], ["T′(7) ≈", `${f(M.ESTIMATE)} °C/min`]] },
  symm: { text: "t = 7 を中心とし、7 − h から 7 + h までの割線。h = 2 では表の割線になり、h が小さくなると接線になります。", facts: s => { const h = M.coolH(s.c); return [['h', `${F(h)} min`], ["[T(7+h) − T(7−h)]/2h", `${F(M.symDiff(M.T, M.COOL.at, h))} °C/min`], ['T′(7)', `${F(M.dT(M.COOL.at))} °C/min`]]; } },
  corner: { text: "y = |x|。連続ですが、傾きは左側で −1、右側で 1 です。割線は一致しないので、0 で微分できません。", facts: failFacts('corner') },
  cusp: { text: "y = x^(2/3)。連続です。両側は反対の向きから垂直に近づき、傾きは −∞ と +∞ に向かいます。", facts: failFacts('cusp') },
  vert: { text: "y = x^(1/3)。連続です。両側の割線とも垂直に近づきます。接線は存在しますが傾きが無限大なので、f′(0) は存在しません。", facts: failFacts('vert') },
  jump: { text: "ジャンプ：f(0) = 0 ですが、0 のすぐ左ではグラフは 1 に近い値です。連続ではないので微分できません。左側の割線の傾きは限りなく大きくなります。", facts: failFacts('jump') },
  cube: { text: "1辺 x = 2 の立方体：体積 x³ = 8。", facts: () => [['x', '2'], ['x³', '8']] },
  slabs: { text: "3枚の板、それぞれ x × x × Δx：合わせて 3x²Δx で、新しい体積のうち Δx に比例する部分です。Δx で割ると 3x² になります。", facts: s => { const dx = M.cubeDx(s.c); return [["Δx", F(dx)], ['3x²Δx', F(3 * 4 * dx)], ['ΔV/Δx', F(M.cubeRate(dx))], ['3x²', `${M.cubeSlope}`]]; } },
  rods: { text: "3本の棒、それぞれ x × Δx × Δx。Δx で割ってもまだ Δx がかかっているので、極限で消えます。", facts: s => { const dx = M.cubeDx(s.c); return [['3x(Δx)²', F(3 * 2 * dx * dx, 4)], ["÷ Δx", F(6 * dx, 4)]]; } },
  corner3: { text: "角の立方体、各辺 Δx：(Δx)³。Δx で割ると (Δx)² となり、極限で消えます。", facts: s => { const dx = M.cubeDx(s.c); return [['(Δx)³', F(dx ** 3, 4)]]; } },
  u: { text: "u(x) = x²/2：傾きは x。", facts: s => { const x = M.sumX(s.c); return [['x', F(x)], ['u′(x)', F(M.du(x))]]; } },
  v: { text: "v(x) = 3 − x：どこでも傾き −1 の直線。3 は高さを決めるだけで、傾きは決めません。", facts: () => [['v′(x)', '−1']] },
  uv: { text: "u + v = x²/2 − x + 3。各 x で、その接線の傾きはほかの2つの傾きの和です。", facts: s => { const x = M.sumX(s.c); return [['u′', F(M.du(x))], ['v′', F(M.dv(x))], ["(u + v)′", F(M.du(x) + M.dv(x))]]; } },
  sin: { text: "y = sin x の接線。その傾きは cos x です。", facts: s => { const x = M.sinX(s.c); return [['x', F(x)], ["sin x", F(Math.sin(x))], ['slope', F(Math.cos(x))]]; } },
  cos: { text: "青い点の高さは、同じ x での sin x の傾きです。その軌跡は y = cos x です。", facts: s => { const x = M.sinX(s.c); return [['x', F(x)], ["cos x", F(Math.cos(x))]]; } },
  exp: { text: "y = eˣ：どの点でも傾きは高さに等しい。灰色の縦線が高さで、赤い接線がその傾きをもちます。", facts: s => { const a = M.expA(s.c); return [['x', F(a)], ['eˣ', F(Math.exp(a))], ['slope', F(Math.exp(a))]]; } },
  ln: { text: "y = ln x は y = eˣ を y = x について折り返したもので、各傾き m は 1/m になります。よって x での ln x の傾きは 1/x です。", facts: s => { const a = M.expA(s.c), x = Math.exp(a); return [['x', F(x)], ["ln x", F(a)], ["傾き 1/x", F(1 / x)]]; } },
  area: { text: `辺が f(2) = ${M.PROD.f} と g(2) = ${M.PROD.g} の長方形：面積は積 f·g = ${M.PROD.f * M.PROD.g} です。`, facts: () => [['f·g', `${M.PROD.f * M.PROD.g}`]] },
  stripG: { text: "f はそのままで、g が Δg = g′Δx だけ増える：細長い帯 f·Δg。Δx あたり f·g′。", facts: s => { const dx = M.prodDx(s.c); return [["Δx", F(dx)], ['f·Δg', F(M.PROD.f * M.PROD.dg * dx)], ['f·g′', `${M.PROD.f * M.PROD.dg}`]]; } },
  stripF: { text: "g はそのままで、f が Δf = f′Δx だけ増える：細長い帯 g·Δf。Δx あたり g·f′。", facts: s => { const dx = M.prodDx(s.c); return [["Δx", F(dx)], ['g·Δf', F(M.PROD.g * M.PROD.df * dx)], ['g·f′', `${M.PROD.g * M.PROD.df}`]]; } },
  cornerFG: { text: "角の部分 Δf·Δg = f′g′(Δx)²。Δx で割ってもまだ Δx がかかっているので、極限で消えます。", facts: s => { const dx = M.prodDx(s.c); return [['Δf·Δg', F(M.PROD.df * M.PROD.dg * dx * dx, 4)], ['ΔA/Δx', F(M.prodRate(dx))], ['limit', `${M.PROD_RATE}`]]; } },
  quot: { text: "q = (3x + 1)/(x² + 1) と、その接線。", facts: s => { const x = M.quotX(s.c); return [['x', F(x)], ['q(x)', F(M.q(x))], ['q′(x)', F(M.dq(x))]]; } },
  dquot: { text: "商の微分法による q′。q が増加するところで正、頂点と底で 0、減少するところで負。", facts: s => { const x = M.quotX(s.c); return [['x', F(x)], ['q′(x)', F(M.dq(x))]]; } },
  tan: { text: "y = tan x = sin x / cos x。cos x = 0 のところでは定義されません。漸近線の間では常に増加します。", facts: s => { const x = M.tanX(s.c); return [['x', F(x)], ["tan x", F(Math.tan(x))], ['slope', F(M.sec2(x))]]; } },
  sec2: { text: "sec² x = 1/cos² x、tan x の傾き。1 を下回ることはありません。", facts: s => { const x = M.tanX(s.c); return [['x', F(x)], ["sec² x", F(M.sec2(x))]]; } },
};
