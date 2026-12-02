// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, live } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -5e-10 ? '−' : '') + Math.abs(x).toFixed(n);
const ti = s => tex.inline(s), td = s => `<div class="eq">${tex(s)}</div>`;
const al = (...rows) => td(String.raw`\begin{aligned}${rows.join(String.raw`\\`)}\end{aligned}`);   // a working, one step per line
const R = String.raw;
const sums = Object.fromEntries(M.KINDS.map(k => [k, M.sum(k, M.N2)]));
const legs = M.TABLE.t.slice(1).map((t, i) => (t - M.TABLE.t[i]) * (M.TABLE.r[i] + M.TABLE.r[i + 1]) / 2);

export const PAGES = [
  {
    kicker: "第6章", title: "積分", sub: "小さな部分を足し合わせる",
    body: `
      <p class="lede">微分は、変化する量を分解して変化率を取り出します。積分はそれを元に戻します。変化率 × 幅を一つずつ足し合わせて、全体の量にするのです。</p>
      <p>この図では、${ti("x = 0")} から ${ti('4')} まで ${ti(R`y = 1 + \tfrac{x^2}{4}`)} の下に長方形を並べています。それぞれは高さ × 幅で、合わせると領域をほぼ埋めます。${M.N0} 個ではその和は ${f(M.sum('right', M.N0), 3)}、${M.NS.at(-1)} 個では ${f(M.sum('right', M.NS.at(-1)), 3)}、極限ではちょうど面積になり、${ti(R`\tfrac{28}{3}`)} ≈ ${f(M.EXACT, 3)} です。</p>
      <p>この章では、変化率のグラフの下の面積が何を意味するか、和による見積もり、その和の極限としての定積分、面積を原始関数に結びつける微積分学の基本定理、そして原始関数の求め方（基本公式、置換と式変形、BC ではさらに部分積分、部分分数分解、広義積分）を学びます。</p>
    `,
    cam: { target: [ST.riemann + 0.3, 0.2, 0], az: -34, el: 16, dist: 25 }, lit: 'slabsR', look: { open: 1 }, scene: 'open',
    fig: "面積を埋める長方形",
  },
  {
    kicker: '6.1', title: "変化の累積", sub: "変化の割合×時間を足し合わせる",
    body: `
      <p class="lede">変化の割合が一定のとき、変化量は 割合 × 時間 で、割合のグラフの下にある長方形の面積です。割合が変化するときも、変化量はそのグラフの下の面積になります。</p>
      <p>粒子が直線上を速度 ${ti(R`v(t) = t(4 - t)`)} m/s で ${ti(R`0 \le t \le 5`)} の間運動します。一方の軸は m/s、もう一方は s なので、面積の単位はメートルです。</p>
      <table class="data">
        <tr><th>区間</th><th>面積</th><th>意味</th></tr>
        <tr><td>0 から 4 s、軸の上</td><td>${ti(R`\tfrac{32}{3}`)} ≈ ${f(M.FWD1)}</td><td>前方へ ${f(M.FWD1)} m</td></tr>
        <tr><td>4 から 5 s、軸の下</td><td>${ti(R`\tfrac{7}{3}`)} ≈ ${f(M.BACK1)}</td><td>後方へ ${f(M.BACK1)} m</td></tr>
      </table>
      <p>軸の下の面積は負の変化として数えます。<b>変位</b>は ${f(M.FWD1)} − ${f(M.BACK1)} = ${f(M.DISP1)} m です。<b>移動距離</b>は両方を正として数え、${f(M.FWD1)} + ${f(M.BACK1)} = ${f(M.DIST1)} m です。</p>
      <p>数直線上の赤い点は、そこまでの符号つき面積の位置を常に示します。グラフが軸の上にある間は前へ進み、${ti("t = 4")} で向きを変えます。そこで ${ti('v')} の符号が変わります。</p>`,
    cam: { target: [ST.flow + 0.5, -1.3, 0], az: -4, el: 4, dist: 33 }, lit: 'track', look: {}, scene: 'flow',
    fig: "速度と、それが積み上げる距離",
  },
  {
    kicker: '6.2', title: "リーマン和", sub: "長方形と台形",
    body: `
      <p class="lede">面積を見積もるには、${ti("[a, b]")} を細かい区間に分け、それぞれに長方形か台形を置いて、面積を足します。</p>
      <p>${ti(R`f(x) = 1 + \tfrac{x^2}{4}`)} の下、${ti('[0, 4]')} で、幅 1 の区間 ${M.N2} 個に分けたとき（正確な面積は ${f(M.EXACT, 3)}）：</p>
      <table class="data">
        <tr><th>和</th><th>各区間の高さ</th><th>値</th><th></th></tr>
        <tr><td>左端</td><td>左端での ${ti('f')}</td><td>${f(sums.left)}</td><td>過小</td></tr>
        <tr><td>右端</td><td>右端での ${ti('f')}</td><td>${f(sums.right)}</td><td>過大</td></tr>
        <tr><td>中点</td><td>中点での ${ti('f')}</td><td>${f(sums.midpoint)}</td><td>過小</td></tr>
        <tr><td>台形</td><td>両端の平均</td><td>${f(sums.trapezoid)}</td><td>過大</td></tr>
      </table>
      <p>${ti('f')} は<b>増加</b>しているので、左端の和は小さめに、右端の和は大きめになります。また<b>下に凸</b>なので、台形は曲線の上に出て、中点の和は小さすぎになります。（減少、または上に凸のときは逆です。）</p>
      <p>表では幅が等しくないこともあります。そのときはそれぞれの幅を使います。水が ${ti('R(t)')} L/min で流れ込むとき：</p>
      <table class="data"><tr><th>${ti('t')} (min)</th>${M.TABLE.t.map(t => `<td>${t}</td>`).join('')}</tr><tr><th>${ti('R(t)')}</th>${M.TABLE.r.map(r => `<td>${r}</td>`).join('')}</tr></table>
      <p>幅 ${M.TABLE.t.slice(1).map((t, i) => t - M.TABLE.t[i]).join(', ')} の台形：${legs.join(' + ')} = ${f(M.tableSum('trapezoid'), 1)} リットル。</p>`,
    cam: { target: [ST.riemann, 0.15, 0], az: -6, el: 4, dist: 22 }, lit: 'slabsR', look: { cyc: 1 }, scene: 'cycle',
    fig: "左端・右端・中点・台形",
  },
  {
    kicker: '6.3', title: "定積分", sub: "和の極限",
    body: `
      <p class="lede">区間を細かくするほど、見積もりは良くなります。定積分とは、区間を限りなく細かくしたときに和が近づく値です。</p>
      <p>${ti(R`\Delta x = \tfrac{b-a}{n}`)} と ${ti(R`x_i = a + i\,\Delta x`)} として、右端の和をシグマ記号で表すと：</p>
      ${td(R`\int_a^b f(x)\,dx = \lim_{n\to\infty} \sum_{i=1}^{n} f(x_i)\,\Delta x`)}
      <p>連続な ${ti('f')} では極限が存在し、左端・右端・中点のどの和もそこに近づきます。${ti(R`1 + \tfrac{x^2}{4}`)} の下、${ti('[0, 4]')} では：</p>
      <table class="data"><tr><th>${ti('n')}</th>${[4, 16, 64].map(n => `<td>${n}</td>`).join('')}<td>→ ∞</td></tr>
        <tr><th>右端の和</th>${[4, 16, 64].map(n => `<td>${f(M.sum('right', n), 3)}</td>`).join('')}<td>${f(M.EXACT, 3)}</td></tr></table>
      <p>各部分を照らし合わせて、極限を逆向きに読みます：</p>
      ${td(R`\lim_{n\to\infty} \sum_{i=1}^{n} \Big(1 + \frac14\Big(\frac{4i}{n}\Big)^2\Big)\frac{4}{n}`)}
      <p>${ti(R`\Delta x = \tfrac4n`)} は ${ti("b - a = 4")} を表し、${ti(R`x_i = \tfrac{4i}{n}`)} は ${ti("a = 0")} を表します。したがって ${ti(R`\int_0^4 \big(1 + \tfrac{x^2}{4}\big)\,dx`)} です。代わりに ${ti("a = 1")} から始めると、${ti(R`x_i = 1 + \tfrac{4i}{n}`)}、同じ和は ${ti(R`\int_1^5 \big(1 + \tfrac{(x-1)^2}{4}\big)\,dx`)} になります。</p>`,
    cam: { target: [ST.riemann, 0.15, 0], az: 8, el: 6, dist: 22 }, lit: 'slabsR', look: {}, scene: 'refine',
    fig: "分割を2倍にする",
  },
  {
    kicker: '6.4', title: "累積関数", sub: "微分積分学の基本定理・第1部",
    body: `
      <p class="lede">上端を動かすと、積分は関数になります。ここまでの面積です。</p>
      <p>上のグラフは ${ti('f')} で、${ti('[-2, 2]')} 上の半径 2 の半円と、それに続く ${ti('(4, -2)')} と ${ti('(6, 0)')} への線分です。その下は ${ti(R`g(x) = \int_{-2}^{x} f(t)\,dt`)} です。</p>
      <p>${ti('h')} だけ先へ進むと、面積はおよそ ${ti(R`f(x)\,h`)} 増えます。${ti('g')} は割合 ${ti('f(x)')} で増加します。これが<b>微積分学の基本定理</b>です：</p>
      ${td(R`\frac{d}{dx}\int_a^x f(t)\,dt = f(x)`)}
      <p>よって ${ti(R`g(2) = 2\pi`)}（円の半分）、${ti(R`g'(1) = f(1) = \sqrt3`)} です。${ti('g')} への青い接線の傾きは ${ti('f(x)')} です。</p>
      <p>上端が関数 ${ti('u(x)')} のときは、合成関数の微分で因子 ${ti(R`u'(x)`)} が加わります。${ti(R`h(x) = \int_{-2}^{x^2} f(t)\,dt`)} について：</p>
      ${al(R`h'(x) &= f(x^2)\cdot 2x`, R`h'(1) &= 2f(1) = 2\sqrt3 \approx ${f(M.H1, 3)}`)}`,
    cam: { target: [ST.acc, 0.35, 0], az: -4, el: 3, dist: 35 }, lit: 'tangentG', look: {}, scene: 'acc',
    fig: "ここまでの面積とその傾き",
  },
  {
    kicker: '6.5', title: "累積関数を読み取る", sub: "f から分かる g の性質",
    body: `
      <p class="lede">${ti(R`g' = f`)} なので、${ti('f')} のグラフは ${ti('g')} の傾きのグラフです。導関数の章で学んだことはすべて、ここから読み取れます。</p>
      <table class="data">
        <tr><th>${ti('f')} のグラフが</th><th>${ti('g')} は</th></tr>
        <tr><td>軸の上にある</td><td>増加</td></tr>
        <tr><td>+ から − へ横切る</td><td>極大</td></tr>
        <tr><td>増加している（${ti(R`g'' = f' > 0`)}）</td><td>下に凸</td></tr>
        <tr><td>折り返す（${ti('f')} の極大または極小）</td><td>変曲点</td></tr>
      </table>
      <p>ここで ${ti('g')} は ${ti('(-2, 2)')} で増加し、${ti('(2, 6)')} で減少します。最大値は ${ti(R`g(2) = 2\pi \approx ${f(2 * Math.PI)}`)} です。絶対最小値は両端 ${ti("g(-2) = 0")} と ${ti(R`g(6) = 2\pi - 4 \approx ${f(M.gS(6))}`)} を比べます。それは ${ti("x = -2")} での 0 です。</p>
      <p>${ti('f')} は ${ti('(-2, 0)')} と ${ti('(4, 6)')} で増加し、${ti('g')} は下に凸です。${ti('(0, 4)')} では減少し、上に凸です。${ti("x = 0")} と ${ti('4')} での ${ti('f')} の折り返しが、${ti('g')} の変曲点です。</p>`,
    cam: { target: [ST.acc, 0.35, 0], az: 5, el: 3, dist: 35 }, lit: 'features', look: { feat: 1 }, scene: 'acc',
    fig: "最大値と曲がり方",
  },
  {
    kicker: '6.6', title: "定積分の性質", sub: "分割・反転・定数倍",
    body: `
      <p class="lede">定積分は、符号つき面積と同じように、足し算・定数倍・向きの反転ができます。</p>
      <table class="data">
        <tr><td>${ti(R`\int_a^a f = 0`)}</td><td>幅がなければ面積もない</td></tr>
        <tr><td>${ti(R`\int_b^a f = -\int_a^b f`)}</td><td>上端と下端を入れ替えると符号が変わる</td></tr>
        <tr><td>${ti(R`\int_a^c f + \int_c^b f = \int_a^b f`)}</td><td>隣り合う区間は足せる</td></tr>
        <tr><td>${ti(R`\int_a^b (kf \pm g) = k\!\int_a^b f \pm \int_a^b g`)}</td><td>定数と和は積分の外に出せる</td></tr>
      </table>
      <p>この分割はどんな ${ti('c')} でも成り立ちます。図では ${ti('c')} が動き、赤と青の部分の合計は常に同じです。</p>
      <p>この ${ti('f')} では、半円が ${ti(R`\int_{-2}^{2} f = 2\pi`)}、下の三角形が ${ti(R`\int_{2}^{6} f = -\tfrac12(4)(2) = -4`)} を与えるので、${ti(R`\int_{-2}^{6} f = 2\pi - 4 \approx ${f(M.intS(-2, 6))}`)} と ${ti(R`\int_{6}^{2} f = 4`)} です。定数倍と和を使うと：</p>
      ${al(R`\int_{-2}^{6} (3f + 1)\,dx &= 3(2\pi - 4) + 8`, R`&= 6\pi - 4 \approx ${f(M.SCALED)}`)}
      <p>定数 1 の積分は、区間の幅である 8 になり、1 にはなりません。</p>`,
    cam: { target: [ST.prop + 0.1, -1, 0], az: -3, el: 3, dist: 25 }, lit: 'splitC', look: {}, scene: 'prop',
    fig: "任意の c で分ける",
  },
  {
    kicker: '6.7', title: "微分積分学の基本定理・第2部", sub: "原始関数から求める面積",
    body: `
      <p class="lede">面積を正確に求めるのに、和の極限は要りません。原始関数があればよいのです。${ti(R`F' = f`)} で、${ti('f')} が ${ti("[a, b]")} で連続ならば、</p>
      ${td(R`\int_a^b f(x)\,dx = F(b) - F(a)`)}
      <p>理由：${ti(R`G(x) = \int_a^x f`)} は原始関数の 1 つ（第1部）で、${ti("G(a) = 0")} です。ほかの原始関数は ${ti("G + C")} で、差をとると ${ti('C')} は消えます。</p>
      ${al(R`\int_1^2 x^2\,dx &= \Big[\frac{x^3}{3}\Big]_1^2`, R`&= \frac83 - \frac13 = \frac73 \approx ${f(M.FTC7, 3)}`)}
      <p>図では、${ti('x^2')} の下の赤い面積が ${ti("x = 1")} から増え、右の赤い上昇量 ${ti('F(b) - F(a)')} もそれと一緒に増えます。曲線 ${ti(R`\tfrac{x^3}{3} + C`)} は ${ti('C')} が変わると上下しますが、上昇量は変わりません。</p>
      <p>逆向きに読むと、これは<b>変化量の定理</b>、${ti(R`F(b) = F(a) + \int_a^b F'(x)\,dx`)} です。${ti(`F(1) = ${M.T7.F1}`)} かつ ${ti(R`F'(x) = x^2`)} ならば、${ti(R`F(2) = ${M.T7.F1} + \tfrac73 = \tfrac{22}{3}`)} です。</p>`,
    cam: { target: [ST.ftc - 0.4, 0.3, 0], az: -3, el: 3, dist: 25 }, lit: 'rise', look: {}, scene: 'ftc',
    fig: "面積は増加量",
  },
  {
    kicker: '6.8', title: "原始関数", sub: "微分を元に戻す",
    body: `
      <p class="lede">${ti(R`\int f(x)\,dx = F(x) + C`)} は ${ti(R`F' = f`)} という意味です。${ti("+ C")} が大切です。${ti('F')} を上下にずらしたものは、どれも同じ導関数をもちます。</p>
      <table class="data">
        <tr><td>${ti(R`\int x^n\,dx = \frac{x^{n+1}}{n+1} + C,\ n \ne -1`)}</td><td>${ti(R`\int \frac1x\,dx = \ln|x| + C`)}</td></tr>
        <tr><td>${ti(R`\int e^x\,dx = e^x + C`)}</td><td>${ti(R`\int a^x\,dx = \frac{a^x}{\ln a} + C`)}</td></tr>
        <tr><td>${ti(R`\int \cos x\,dx = \sin x + C`)}</td><td>${ti(R`\int \sin x\,dx = -\cos x + C`)}</td></tr>
        <tr><td>${ti(R`\int \sec^2 x\,dx = \tan x + C`)}</td><td>${ti(R`\int \sec x\tan x\,dx = \sec x + C`)}</td></tr>
        <tr><td>${ti(R`\int \frac{dx}{1+x^2} = \arctan x + C`)}</td><td>${ti(R`\int \frac{dx}{\sqrt{1-x^2}} = \arcsin x + C`)}</td></tr>
      </table>
      <p>和と定数倍は、項ごとに計算できます：</p>
      ${td(R`\int (x^2 - 1)\,dx = \frac{x^3}{3} - x + C`)}
      <p>図には、その族の 5 本の曲線が描かれています。どの ${ti('x')} でも接線は平行で、傾きはすべて ${ti("x^2 - 1")} です。違うのは高さだけです。もう 1 つ条件があれば 1 本に決まります。${ti(`F(0) = ${M.C8}`)} から ${ti(`C = ${M.C8}`)} となるのが、赤い曲線です。</p>`,
    cam: { target: [ST.family + 0.2, 0, 0], az: 3, el: 3, dist: 25 }, lit: 'family', look: {}, scene: 'family',
    fig: "1つの傾き、さまざまな高さ",
  },
  {
    kicker: '6.9', title: "置換積分", sub: "合成関数の微分を逆にたどる",
    body: `
      <p class="lede">合成関数の微分は ${ti(R`\frac{d}{dx}F(g(x)) = f(g(x))\,g'(x)`)} と言っています。そこで被積分関数がこの形のときは、${ti("u = g(x)")} と ${ti(R`du = g'(x)\,dx`)} とおきます：</p>
      ${td(R`\int f(g(x))\,g'(x)\,dx = \int f(u)\,du`)}
      <p>積分の範囲も、${ti('x')} の値から ${ti('u')} の値へ変えます。${ti("u = x^2")} のとき：</p>
      ${al(R`&\int_0^{\sqrt{\pi/2}} 2x\cos(x^2)\,dx`, R`&= \int_0^{\pi/2} \cos u\,du`, R`&= \sin\tfrac\pi2 - \sin 0 = 1`)}
      <p>理由：${ti('x')} にある幅 ${ti('dx')} の細い帯は、${ti("u = x^2")} に移り、幅 ${ti(R`du = 2x\,dx`)} に引き伸ばされます。因子 ${ti('2x')} がちょうどその伸びなので、青い帯の面積は等しく、赤い面積は一緒に増えていきます。</p>
      <p>足りない定数は補えますが、${ti(R`\int x\cos(x^2)\,dx = \tfrac12\sin(x^2) + C`)}、足りない ${ti('x')} は補えません。</p>`,
    cam: { target: [ST.sub + 0.25, -0.1, 0], az: -3, el: 3, dist: 25 }, lit: 'strips', look: {}, scene: 'sub',
    fig: "x でも u でも同じ面積",
  },
  {
    kicker: '6.10', title: "割り算と平方完成", sub: "式を変形してから積分する",
    body: `
      <p class="lede">有理関数には、そのままではどの公式にも当てはまらないものがあります。先に少し式を変形すると、当てはまる形になります。<b>割り算</b>は、分子の次数が分母の次数以上のときに使います：</p>
      ${td(R`\frac{x^2+2x+2}{x+1} = (x + 1) + \frac{1}{x+1}`)}
      ${al(R`&\int_0^2 \frac{x^2+2x+2}{x+1}\,dx`, R`&= \Big[\frac{x^2}{2} + x + \ln|x+1|\Big]_0^2`, R`&= 4 + \ln 3 \approx ${f(M.DIV10, 3)}`)}
      <p>上では、${ti("x + 1")} の上にある赤い層が持ち上がります。それは ${ti(R`\tfrac{1}{x+1}`)} だけです。</p>
      <p><b>平方完成</b>は、実数の解をもたない 2 次式の分母に使い、そのあと ${ti(R`\int \frac{du}{u^2 + a^2} = \frac1a\arctan\frac ua`)}：</p>
      ${al(R`\int_{-1}^{1} \frac{4\,dx}{(x+1)^2 + 4} &= \Big[2\arctan\frac{x+1}{2}\Big]_{-1}^{1}`, R`&= 2\cdot\frac\pi4 = \frac\pi2`)}
      <p>下：${ti(R`\tfrac{4}{x^2+4}`)} は左へ 1 ずれて ${ti(R`\tfrac{4}{x^2+2x+5}`)} に重なります。平方完成は平行移動です。</p>`,
    cam: { target: [ST.div + 0.6, 0.55, 0], az: -3, el: 3, dist: 28 }, lit: 'quotient', look: {}, scene: 'div',
    fig: "商と余り、そして平行移動",
  },
  {
    kicker: "6.11 · BC", title: "部分積分", sub: "積の微分を逆にたどる",
    body: `
      <p class="lede">積の微分 ${ti(R`(uv)' = u'v + uv'`)} を積分して整理すると、次の式が得られます：</p>
      ${td(R`\int u\,dv = uv - \int v\,du`)}
      <p>${ti('u')} は微分すると簡単になるものを、${ti('dv')} は積分しやすいものを選びます。${ti(R`\int_0^1 xe^x\,dx`)} では ${ti("u = x")}、${ti(R`dv = e^x dx`)} とすると、${ti("du = dx")}、${ti(R`v = e^x`)} です：</p>
      ${al(R`\int_0^1 x e^x\,dx &= \big[x e^x\big]_0^1 - \int_0^1 e^x\,dx`, R`&= e - (e - 1) = 1`)}
      <p>図は ${ti(R`(u, v) = (x, e^x)`)} を描いています。曲線は長方形 ${ti('uv')} を、下の ${ti(R`\int v\,du`)}（赤）と、その横の ${ti(R`\int u\,dv`)}（青）に分けます。${ti("x = 1")} で、${ti("(e - 1) + 1 = e")}。</p>
      <p>同じ選び方が ${ti(R`\int x\cos x\,dx = x\sin x + \cos x + C`)} にも使えます。${ti(R`\int \ln x\,dx`)} では ${ti(R`u = \ln x`)}、${ti("dv = dx")} とします。</p>`,
    cam: { target: [ST.parts + 0.15, 0.1, 0], az: -3, el: 3, dist: 22 }, lit: 'rectP', look: {}, scene: 'parts',
    fig: "uv を曲線で分ける",
  },
  {
    kicker: "6.12 · BC", title: "部分分数分解", sub: "分けてから対数を取る",
    body: `
      <p class="lede">分母が異なる 1 次式の積に因数分解できるとき、関数は簡単な分数に分かれ、それぞれの積分は対数になります。</p>
      ${al(R`\frac{3}{x(x+3)} &= \frac{A}{x} + \frac{B}{x+3}`, R`3 &= A(x+3) + Bx`)}
      <p>項を消すように ${ti('x')} を選びます。${ti("x = 0")} で ${ti("3 = 3A")} となるので ${ti("A = 1")}、${ti("x = -3")} で ${ti("3 = -3B")} となるので ${ti("B = -1")} です。</p>
      ${al(R`&\int_1^3 \Big(\frac1x - \frac{1}{x+3}\Big)dx`, R`&= \Big[\ln\frac{x}{x+3}\Big]_1^3 = \ln\frac12 - \ln\frac14`, R`&= \ln 2 \approx ${f(M.PF12, 3)}`)}
      <p>図では、赤い ${ti(R`\tfrac1x`)} と青い ${ti(R`-\tfrac{1}{x+3}`)} を高さごとに足すと、黒い曲線になります。赤い棒は上がり、青い棒は下がって、ちょうど曲線の上で終わります。灰色の面積は ${ti(R`\ln 2`)} です。（分子の次数が分母の次数以上のときは、先に割り算をします。）</p>`,
    cam: { target: [ST.pf + 0.35, 0.3, 0], az: -3, el: 3, dist: 22 }, lit: 'pieceA', look: {}, scene: 'pf',
    fig: "2つの単純な項、1本の曲線",
  },
  {
    kicker: "6.13 · BC", title: "広義積分", sub: "果てしない領域に有限の面積はあるか？",
    body: `
      <p class="lede">無限区間での積分や、発散する関数の積分は、極限として定義されます。極限が存在すれば積分は<b>収束</b>し、存在しなければ<b>発散</b>します。</p>
      ${al(R`\int_1^\infty \frac{dx}{x^2} &= \lim_{b\to\infty}\Big(1 - \frac1b\Big) = 1`, R`\int_1^\infty \frac{dx}{x} &= \lim_{b\to\infty} \ln b = \infty`)}
      <p>2つの曲線はよく似ていますが、下の図では、ここまでの赤い面積は1で頭打ちになり、青い面積は増え続けます。${ti(`b = ${M.B13}`)}では、それぞれ${f(M.area2(M.B13), 3)}と${f(M.area1(M.B13), 3)}です。${ti(R`\ln b`)}はゆっくりですが、どんな上限も超えます。一般に、${ti(R`\int_1^\infty x^{-p}\,dx`)}が収束するのは${ti("p > 1")}のときに限ります。</p>
      <p>端点で関数が有界でないときは、そこで極限をとります。</p>
      ${td(R`\int_0^1 \frac{dx}{\sqrt x} = \lim_{a\to 0^+}\big(2 - 2\sqrt a\big) = 2`)}`,
    cam: { target: [ST.improper + 0.3, -0.45, 0], az: -3, el: 3, dist: 27 }, lit: 'tally', look: {}, scene: 'improper',
    fig: "一方の面積は収束し、もう一方は収束しない",
  },
  {
    kicker: '6.14', title: "手法の選び方", sub: "まず被積分関数を読む",
    body: `
      <p class="lede">積分する前に、被積分関数の形を見ましょう。たいていそれが方法を教えてくれます。</p>
      <table class="data">
        <tr><th>被積分関数</th><th>方法</th><th>原始関数</th><th>${ti(R`\int_0^3`)}</th></tr>
        ${M.PICK.map(p => `<tr><td>${ti(p.tex)}</td><td>${p.how}</td><td>${ti(p.anti)}</td><td>${f(p.val, 3)}</td></tr>`).join('')}
      </table>
      <p>次の順に確認します。基本公式（必要なら展開してから）、関数と内側の関数の導関数の積、分子の次数が分母以上の有理関数、実数解をもたない2次式の分母、BCでは異なる種類の関数の積や、相異なる1次因数をもつ分母。</p>
      <p>紛らわしい例に注意しましょう。${ti(R`\frac{2x}{x^2+1}`)}は置換積分（対数）ですが、${ti(R`\frac{1}{x^2+1}`)}はアークタンジェントです。</p>`,
    cam: { target: [ST.pick + 0.2, 0.4, 0], az: -3, el: 3, dist: 22 }, lit: 'integrand', look: {}, scene: 'pick',
    fig: "6つの被積分関数、6つの方法",
  },
];

const f3 = x => f(x, 3);
export const PLATES = {
  // opener, 6.2, 6.3
  curveR: { text: "積分される関数 f(x) = 1 + x²/4（[0, 4]）。ここで増加かつ下に凸で、どの和が過大になるかが決まります。正確な面積は 28/3 です。", facts: () => [['f(0), f(4)', '1, 5'], ['antiderivative', "x + x³/12"], ["正確な面積", f3(M.EXACT)]] },
  slabsR: { text: "各短冊は和の1項で、高さと幅 Δx の積です。高さは区間の左端、右端、または中央で決まります。台形は両端を使います。分割を細かくするほど誤差は小さくなります。", facts: s => {
    const k = live.cyc ? M.kindAt(s.c) : 'right', n = live.cyc ? M.N2 : live.open ? M.N0 : M.nAt(s.c), v = M.sum(k, n);
    return [['kind', k], ['n', `${n}`], ["Δx", f3(4 / n)], ['sum', f3(v)], ['exact', f3(M.EXACT)], ['error', f3(v - M.EXACT)]]; } },
  // 6.1
  rate: { text: "速度 v(t) = t(4 − t) m/s。軸より上では粒子は前向きに、下では後ろ向きに動きます。軸より下の面積を負として数えた面積が変位です。", facts: () => [["0〜4 秒の面積", `+${f3(M.FWD1)} m`], ["4〜5 秒の面積", `−${f3(M.BACK1)} m`], ['displacement', `${f3(M.DISP1)} m`], ['distance', `${f3(M.DIST1)} m`]] },
  now: { text: "面積を掃いた現在の時刻。ここでの変化率は、面積、つまり位置が変化する速さです。", facts: s => { const t = M.flowT(s.c); return [['t', `${f(t)} s`], ['v(t)', `${f(M.v1(t))} m/s`], ["ここまでの面積", `${f3(M.X1(t))} m`]]; } },
  track: { text: "粒子の位置：0から現在までの符号付き面積。v > 0 の間は前進し、t = 4 で止まり、戻ってきます。", facts: s => { const t = M.flowT(s.c), x = M.X1(t), d = t <= 4 ? x : M.FWD1 + (M.FWD1 - x); return [['t', `${f(t)} s`], ['position', `${f3(x)} m`], ["ここまでの道のり", `${f3(d)} m`]]; } },
  // 6.4–6.5
  fGraph: { text: "f：原点中心で半径2の半円、続いて (2, 0) から (4, −2) への線分と、(6, 0) へ戻る線分。軸より上の面積は g に加わり、下の面積は g から引かれます。", facts: s => { const x = M.accX(s.c); return [['x', f(x)], ['f(x)', f3(M.fS(x))], ["上側の面積", '2π'], ["下側の面積", '4']]; } },
  gGraph: { text: "g(x) = ∫ f(t) dt（−2 から x まで）、ここまでの符号付き面積。灰色はグラフ全体、赤は掃いた部分です。", facts: s => { const x = M.accX(s.c); return [['x', f(x)], ['g(x)', f3(M.gS(x))], ['g(−2), g(2), g(6)', `0, ${f3(2 * Math.PI)}, ${f3(M.gS(6))}`]]; } },
  tangentG: { text: "x における g の接線。傾きは f(x) で、上のグラフからそのまま読めます。微積分学の基本定理 d/dx ∫ f(t) dt = f(x) です。", facts: s => { const x = M.accX(s.c), h = 1e-4; return [['x', f(x)], ["g の傾き（数値計算）", f3((M.gS(x + h) - M.gS(x - h)) / (2 * h))], ['f(x)', f3(M.fS(x))]]; } },
  features: { text: "g は f が正から負に変わる所（x = 2）で最大になり、f が向きを変える所（x = 0 は山、x = 4 は最も低い点）に変曲点をもちます。", facts: () => [['max', `g(2) = 2π ≈ ${f3(2 * Math.PI)}`], ['inflection', `g(0) = π ≈ ${f3(Math.PI)}`], ['inflection', `g(4) = 2π − 2 ≈ ${f3(M.gS(4))}`], ["絶対最小値", "g(−2) = 0"]] },
  // 6.6
  fProp: { text: "同じ f：半円と、軸より下の三角形。", facts: () => [["−2 から 2 までの ∫", `2π ≈ ${f3(2 * Math.PI)}`], ["2 から 6 までの ∫", '−4'], ["−2 から 6 までの ∫", `2π − 4 ≈ ${f3(M.intS(-2, 6))}`]] },
  splitC: { text: "[−2, 6] を c で分けます。−2 から c までの積分（赤）と c から 6 までの積分（青）の和は、c がどこでも全体に等しくなります。", facts: s => { const c = M.propC(s.c), l = M.intS(-2, c), r = M.intS(c, 6); return [['c', f(c)], ["−2 から c までの ∫", f3(l)], ["c から 6 までの ∫", f3(r)], ['sum', f3(l + r)]]; } },
  // 6.7
  fFtc: { text: "f(x) = x²。赤い面積は a = 1 から b までです。", facts: s => { const b = M.ftcB(s.c); return [['b', f(b)], ["面積（シンプソン則）", f3(M.simpson(M.f7, 1, Math.max(b, 1)))]]; } },
  FFtc: { text: "F(x) = x³/3 + C。どんな C でも x² の原始関数になります。図では C を変え続けています。", facts: s => [["現在の C", f(M.ftcC(s.c))], ['F′(x)', 'x²']] },
  rise: { text: "x = a から x = b までの F の増加量。これは f の下の面積に等しく、両端を同じだけ持ち上げる C は打ち消されます。", facts: s => { const b = M.ftcB(s.c), C = M.ftcC(s.c); return [['F(a)', f3(M.F7(1) + C)], ['F(b)', f3(M.F7(b) + C)], ['F(b) − F(a)', f3(M.F7(b) - M.F7(1))], ["b = 2 のとき", `7/3 ≈ ${f3(M.FTC7)}`]]; } },
  // 6.8
  family: { text: "x² − 1 の原始関数は定数だけ異なります。どれも x³/3 − x を上下にずらしたものです。どの x でも接線は平行です。", facts: s => { const x = M.famX(s.c); return [['x', f(x)], ["それぞれの傾き", f3(M.f8(x))], ["表示中の C", '−2, −1, 0, 1, 2']] } },
  picked: { text: "初期条件で1つに決まります。F(0) = 1 なら 0 − 0 + C = 1 なので、F(x) = x³/3 − x + 1 です。", facts: s => { const x = M.famX(s.c); return [['F(x)', "x³/3 − x + 1"], ['F(0)', '1'], [`F(${f(x)})`, f3(M.F8(x) + 1)]]; } },
  // 6.9
  xSide: { text: "そのままの積分（x について）：2x cos(x²)、0 から √(π/2) まで。", facts: s => { const x = M.subX(s.c); return [['x', f3(x)], ["ここまでの面積", f3(M.simpson(M.h9, 0, x))]]; } },
  uSide: { text: "u = x² のあと：cos u、0 から π/2 まで。ここまでの面積は sin u です。", facts: s => { const x = M.subX(s.c); return [["u = x²", f3(x * x)], ["ここまでの面積、sin u", f3(Math.sin(x * x))]]; } },
  strips: { text: "x にある幅 dx の短冊と、それが u のどこに移るか。x² の位置で、幅は (x + dx)² − x² ≈ 2x dx。高くて細いか、低くて広いか。面積は同じです。", facts: s => { const x = M.subX(s.c), x2 = Math.min(x + M.DX9, M.XB9); return [["x での幅", f3(x2 - x)], ["u での幅", f3(x2 * x2 - x * x)], ["x での面積", f3(M.simpson(M.h9, x, x2, 40))], ["u での面積", f3(Math.sin(x2 * x2) - Math.sin(x * x))]]; } },
  // 6.10
  quotient: { text: "長除法：(x² + 2x + 2) ÷ (x + 1) = x + 1、余り 1。青い線は商 x + 1、赤い層は 1/(x + 1) です。", facts: () => [["∫₀² (x + 1)", '4'], ["∫₀² 1/(x + 1)", `ln 3 ≈ ${f3(Math.log(3))}`], ['total', f3(M.DIV10)]] },
  square: { text: "x² + 2x + 5 = (x + 1)² + 4 なので、曲線は 4/(u² + 4) を左に1ずらしたもので、積分するとアークタンジェントになります。", facts: s => [["現在のシフト", f(M.shift10(s.c))], ["−1 から 1 までの ∫", `π/2 ≈ ${f3(M.SQV10)}`]] },
  // 6.11
  curveP: { text: "x が 0 から 1 まで動くときに (u, v) = (x, eˣ) が描く曲線。", facts: s => { const x = M.partsS(s.c); return [['x', f3(x)], ['u', f3(x)], ['v', f3(Math.exp(x))]]; } },
  rectP: { text: "角が (u, v) の長方形の面積は uv です。曲線はそれを ∫ v du（赤、曲線の下）と ∫ u dv（青、曲線の横）に分けます。これが部分積分を図にしたものです。", facts: s => { const x = M.partsS(s.c); return [['uv', f3(x * Math.exp(x))], ["∫ v du", f3(M.vdu(x))], ["∫ u dv", f3(M.udv(x))], ['sum', f3(M.vdu(x) + M.udv(x))]]; } },
  // 6.12
  fPf: { text: "被積分関数 3/(x(x + 3))、2つの部分の和。1 から 3 までの灰色の面積は ln 2 です。", facts: s => { const x = M.pfX(s.c); return [['x', f(x)], ['f(x)', f3(M.f12(x))], ["1 から 3 までの ∫", `ln 2 ≈ ${f3(M.PF12)}`]]; } },
  pieceA: { text: "1/x：3 = A(x + 3) + Bx に x = 0 を代入して求めた、A = 1 の部分 A/x。", facts: s => { const x = M.pfX(s.c); return [['x', f(x)], ['1/x', f3(M.pA12(x))], ["1 から 3 までの ∫", `ln 3 ≈ ${f3(Math.log(3))}`]]; } },
  pieceB: { text: "−1/(x + 3)：x = −3 を代入して求めた、B = −1 の部分 B/(x + 3)。", facts: s => { const x = M.pfX(s.c); return [['x', f(x)], ["−1/(x + 3)", f3(M.pB12(x))], ["1 から 3 までの ∫", `−ln (6/4) ≈ ${f3(-Math.log(1.5))}`]]; } },
  // 6.13
  inv1: { text: "y = 1/x。1 から b までの面積は ln b で、限りなく増えます。∫（1 から ∞）は発散します。", facts: s => { const b = M.impB(s.c); return [['b', f(b)], ['area', f3(M.area1(b))], ["b → ∞ のとき", '∞']]; } },
  inv2: { text: "y = 1/x²。1 から b までの面積は 1 − 1/b で、1 を超えません。∫（1 から ∞）は 1 に収束します。", facts: s => { const b = M.impB(s.c); return [['b', f(b)], ['area', f3(M.area2(b))], ["b → ∞ のとき", '1']]; } },
  tally: { text: "b の関数としての2つの面積。1 − 1/b は赤い線 1 に近づき、ln b は上がり続けます。", facts: s => { const b = M.impB(s.c); return [['b', f(b)], ["1 − 1/b", f3(M.area2(b))], ["ln b", f3(M.area1(b))], ["b = 1000 のとき", `${f3(M.area2(1000))}, ${f3(M.area1(1000))}`]]; } },
  // 6.14
  integrand: { text: "被積分関数を1つずつ、次々に変形させて表示します。色をつけた面積は 0 から 3 までの積分です。", facts: s => { const p = M.PICK[M.pickAt(s.c).i]; return [['method', p.how], ["0 から 3 までの ∫", f3(p.val)]]; } },
};
