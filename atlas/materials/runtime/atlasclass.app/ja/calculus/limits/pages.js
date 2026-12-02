// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const T = tex, t = tex.inline;
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const row = (xs, fn, n = 4) => xs.map(x => `<td>${f(fn(x), n)}</td>`).join('');
const xrow = xs => xs.map(x => `<td>${f(x, Math.max(1, -Math.floor(Math.log10(Math.abs(x)) + 1e-9)))}</td>`).join('');

export const PAGES = [
  {
    kicker: "第1章", title: "極限と連続性", sub: "近づくが、たどり着かない",
    body: `
      <p class="lede">微積分のあらゆる考え方は、1つの問いに支えられています。入力がある点に近づくとき、出力はどんな値に近づくのか。その値が<b>極限</b>です。</p>
      <p>グラフは${t(String.raw`y = \dfrac{\sin x}{x}`)}です。<i>x</i> = 0 では式が 0/0 となり、数になりません。そのためグラフには穴があります。それでも、両側からすべってくる2つの点は、同じ高さ 1 に向かって上がっていきます。</p>
      <div class="eq">${T(String.raw`\lim_{x \to 0} \frac{\sin x}{x} = 1`)}</div>
      <p>関数は値 1 をとることはありませんが、好きなだけ 1 に近づきます。極限とは近づき方の話であって、到達の話ではありません。</p>
      <p>この章では、極限の求め方（グラフ、表、式変形、はさみうち）、関数が<b>連続</b>であるとはどういうことか、そして連続性から得られる最初の定理を学びます。</p>`,
    cam: cam('open', 16.5, { az: -12, el: 6, dy: 0.2 }), lit: 'sincPts', look: {}, scene: 'open',
    fig: "0 付近の sin x / x",
  },
  {
    kicker: '1.1', title: "瞬間の変化", sub: "ある一瞬の変化率は存在できるのか？",
    body: `
      <p class="lede">変化率は2つの瞬間を比べます。入力の変化に対して、出力がどれだけ変化したかを見るのです。1つの瞬間ではまだ何も変化していません。この問題を解くのが極限です。</p>
      <p>${t("y = x^2")}上で、<i>x</i> = ${M.P1} から <i>x</i> = ${M.P1} + <i>h</i> までの<b>平均変化率</b>は、赤い割線の傾きです。</p>
      <div class="eq">${T(String.raw`\frac{(1+h)^2 - 1^2}{h} = \frac{2h + h^2}{h} = 2 + h`)}</div>
      <table class="data">
        <tr><th><i>h</i></th>${M.SEC_H.map(h => `<td>${h}</td>`).join('')}</tr>
        <tr><th>傾き</th>${row(M.SEC_H, M.secant, 3)}</tr>
      </table>
      <p><i>h</i> = 0 とすると 0/0 になり、何もわかりません。しかし <i>h</i> → 0 とすると、傾きは ${M.TAN1} に近づき、割線は破線の接線になります。この極限 ${M.TAN1} が、<i>x</i> = ${M.P1} での<b>瞬間変化率</b>、つまりその1点での曲線の傾きです。第2章ではこれを導関数と呼びます。</p>`,
    cam: cam('sec', 16.5, { az: -8 }), lit: 'secLine', look: {}, scene: 'sec',
    fig: "接線に近づく割線",
  },
  {
    kicker: '1.2', title: "極限", sub: "f(x) が近づく値であり、f(c) の値ではない",
    body: `
      <p class="lede">${t(String.raw`\lim_{x\to c} f(x) = L`)} とは、<i>x</i> が <i>c</i> に十分近ければ（<i>x</i> ≠ <i>c</i>）、<i>f</i>(<i>x</i>) を好きなだけ <i>L</i> に近づけられる、という意味です。</p>
      <p>「<i>x</i> が <i>c</i> に近づくときの <i>f</i>(<i>x</i>) の極限は <i>L</i>」と読みます。入力は両側から近づき、極限が存在するなら、それは1つの有限な数です。</p>
      <p>ここでは <i>x</i> ≠ ${M.A2} のとき ${t(String.raw`f(x) = \dfrac{x^2 - 1}{x - 1}`)} で、<i>f</i>(${M.A2}) には値 ${M.F2_AT} が割り当てられています。${M.A2} 以外では <i>f</i>(<i>x</i>) = <i>x</i> + 1 なので、すべってくる2つの点はどちらも ${M.L2} に向かいます。</p>
      <div class="eq">${T(String.raw`\lim_{x \to ${M.A2}} f(x) = ${M.L2}, \qquad f(${M.A2}) = ${M.F2_AT}`)}</div>
      <p>極限は <i>x</i> = ${M.A2} 自体を見ません。<i>f</i>(${M.A2}) を 100 に変えても、定義しなくても、極限は ${M.L2} のままです。点での値とその点での極限は別の問いです。両者が一致するとき、関数はそこで<b>連続</b>です（1.11）。</p>`,
    cam: cam('lim', 13.5, { az: 8 }), lit: 'limPts', look: {}, scene: 'lim',
    fig: "f(1) を無視する極限",
  },
  {
    kicker: '1.3', title: "グラフから読む極限", sub: "片側ずつ見る",
    body: `
      <p class="lede"><b>片側極限</b>では、<i>x</i> を片側だけから近づけます。左から（<i>x</i> &lt; <i>c</i>）は ${t(String.raw`x \to c^-`)}、右からは ${t(String.raw`x \to c^+`)} です。</p>
      <p>グラフは <i>x</i> &lt; ${M.A3} で ${t(String.raw`g(x) = x^2/2 + 1`)}、<i>x</i> ≥ ${M.A3} で ${t("g(x) = x - 1")} です。それぞれの側から <i>x</i> = ${M.A3} に向かって曲線をたどり、向かう高さを読みとりましょう。</p>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x \to ${M.A3}^-} g(x) &= ${M.LEFT3} \\ \lim_{x \to ${M.A3}^+} g(x) &= ${M.RIGHT3} = g(${M.A3}) \end{aligned}`)}</div>
      <p>両側極限が存在するのは、両方の片側極限が存在して等しいときだけです。ここでは ${M.LEFT3} ≠ ${M.RIGHT3} なので、${t(String.raw`\lim_{x \to ${M.A3}} g(x)`)} は存在しません。</p>
      <p>グラフの読み方：白丸は、曲線が近づくがとらない高さを表します。黒丸は値 <i>g</i>(${M.A3}) だけを表します。グラフが限りなく大きくなる場合（1.14）や、0 の近くの ${t(String.raw`\sin(1/x)`)} のようにどんどん速く振動する場合にも、極限は存在しません。</p>`,
    cam: cam('one', 15, { az: -8 }), lit: 'fromLeft', look: {}, scene: 'one',
    fig: "一致しない左側極限と右側極限",
  },
  {
    kicker: '1.4', title: "表から読む極限", sub: "証明ではなく、根拠",
    body: `
      <p class="lede">表で極限を見積もれます。<i>x</i> を両側から <i>c</i> にどんどん近づけ、<i>f</i>(<i>x</i>) がどこに落ち着くかを見ます。</p>
      <p>${t(String.raw`f(x) = (1 + x)^{1/x}`)} は <i>x</i> = 0 で定義されません。その付近では：</p>
      <table class="data">
        <tr><th><i>x</i></th>${xrow(M.TABLE4)}</tr>
        <tr><th><i>f</i>(<i>x</i>)</th>${row(M.TABLE4, M.e4)}</tr>
      </table>
      <p>左からは値が下がり、右からは上がり、両側から 2.718…、つまり数 <i>e</i> にはさまれていきます。</p>
      <div class="eq">${T(String.raw`\lim_{x \to 0} (1 + x)^{1/x} = e \approx ${Math.E.toFixed(4)}`)}</div>
      <p>表は証拠であって、証明ではありません。入力の選び方が悪いと誤解します。${t(String.raw`\sin(\pi/x)`)} は <i>x</i> = 0.1, 0.01, 0.001, … ではちょうど 0 ですが、近づく間ずっと −1 と 1 の間を振れ続け、0 での極限はありません。両側を使い、特別でない入力を選びましょう。</p>`,
    cam: cam('tab', 15, { az: 8 }), lit: 'tabPts', look: {}, scene: 'tab',
    fig: "表の各行が近づいていく様子",
  },
  {
    kicker: '1.5', title: "極限の性質", sub: "極限は四則演算と両立する",
    body: `
      <p class="lede">${t(String.raw`\lim_{x\to c} f(x) = L`)} かつ ${t(String.raw`\lim_{x\to c} g(x) = M`)}（どちらも有限）なら、極限は四則演算をそのまま通り抜けます。</p>
      <p><i>c</i> = ${M.C5} で ${t("f(x) = x^2/2")} と ${t("g(x) = 3 - x")} のとき、<i>L</i> = ${M.LF5}、<i>M</i> = ${M.LG5} です。</p>
      <table class="data">
        <tr><th>法則</th><th>極限</th><th>この場合</th></tr>
        <tr><td>和・差</td><td><i>L</i> ± <i>M</i></td><td>${M.LF5 + M.LG5}, ${M.LF5 - M.LG5}</td></tr>
        <tr><td>定数倍</td><td><i>kL</i></td><td>5<i>f</i> → ${5 * M.LF5}</td></tr>
        <tr><td>積</td><td><i>LM</i></td><td>${M.LF5 * M.LG5}</td></tr>
        <tr><td>商（<i>M</i> ≠ 0）</td><td><i>L</i>/<i>M</i></td><td>${M.LF5 / M.LG5}</td></tr>
        <tr><td>べき</td><td><i>L</i><sup><i>n</i></sup></td><td><i>f</i>³ → ${M.LF5 ** 3}</td></tr>
        <tr><td>合成（<i>h</i> が <i>M</i> で連続）</td><td><i>h</i>(<i>M</i>)</td><td>√(<i>g</i> + 3) → ${Math.sqrt(M.LG5 + 3)}</td></tr>
      </table>
      <p>${t('x')} と定数の極限は明らかなので、これらの法則から、すべての多項式の極限が<b>直接代入</b>で求まります。分母が 0 でない所では、すべての有理関数についても同様です。${t(String.raw`\lim_{x\to 2}\,(x^2/2 + 3 - x) = ${M.LF5 + M.LG5}`)}、赤い曲線がその例です。</p>`,
    cam: cam('prop', 14.5, { az: -8 }), lit: 'propSum', look: {}, scene: 'prop',
    fig: "x = 2 付近の f、g、f + g",
  },
  {
    kicker: '1.6', title: "式変形", sub: "因数分解、約分、有理化",
    body: `
      <p class="lede">代入して 0/0 になるとき、式は共通因数を隠しています。<i>c</i> 以外のすべての点で元の式と一致する関数に書き直し、それから代入します。</p>
      <p><b>因数分解して約分する。</b></p>
      <div class="eq">${T(String.raw`\begin{aligned} &\lim_{x \to 2} \frac{x^2 + x - 6}{x - 2} \\ &= \lim_{x \to 2} \frac{(x - 2)(x + 3)}{x - 2} \\ &= \lim_{x \to 2} (x + 3) = ${M.L6F} \end{aligned}`)}</div>
      <p><b>有理化</b>：分子と分母に共役な式をかけます。</p>
      <div class="eq">${T(String.raw`\begin{aligned} &\lim_{x \to 4} \frac{x - 4}{\sqrt{x} - 2} \cdot \frac{\sqrt{x} + 2}{\sqrt{x} + 2} \\ &= \lim_{x \to 4} \frac{(x - 4)(\sqrt{x} + 2)}{x - 4} = ${M.L6R} \end{aligned}`)}</div>
      <p><i>c</i> での極限は <i>x</i> ≠ <i>c</i> だけを使い、そこでは <i>x</i> − <i>c</i> ≠ 0 なので、約分してよいのです。グラフにその代償が表れます。簡単にした関数は同じ直線や曲線ですが、元の関数は <i>c</i> に穴があります。</p>
      <p>ほかの書き換えも同じ考え方です。複合分数を通分する、あるいは ${t(String.raw`\sin^2 x = 1 - \cos^2 x`)} のような三角関数の公式を使います。</p>`,
    cam: cam('alg', 24, { az: 6, dy: 0.3, dx: 0.6 }), lit: 'facCurve', look: {}, scene: 'alg',
    fig: "書き直した 2 つの 0/0 型の極限",
  },
  {
    kicker: '1.7', title: "方法の選び方", sub: "まず代入して、結果を読み取る",
    body: `
      <p class="lede">まず直接代入を試しましょう。何が得られるかで次の手が決まります。</p>
      <table class="data">
        <tr><th>代入の結果</th><th>どうするか</th></tr>
        <tr><td>数</td><td>それが極限（関数はそこで連続）：${t(String.raw`\lim_{x\to1} (x^2 + 1) = ${M.sub7(1)}`)}</td></tr>
        <tr><td>0/0</td><td>不定形：因数分解、有理化、公式の利用、またははさみうち。${t(String.raw`\frac{x^2 - 1}{x - 1} = x + 1 \to 2`)}</td></tr>
        <tr><td><i>b</i>/0, <i>b</i> ≠ 0</td><td>有限な極限はなし：垂直漸近線。各側の符号を調べて ±∞ を判断。${t(String.raw`\frac{1}{(x - 1)^2} \to \infty`)}</td></tr>
        <tr><td>区分的な切れ目</td><td>それぞれの式から片側極限を求め、比べる</td></tr>
      </table>
      <p>3つのグラフはどれも <i>x</i> → 1 を問い、どれも同じように始まります。違いは代入して返ってくるものだけです。0/0 は答えではありません。作業がまだ終わっていないという意味です。0 で割られる数はまったく別の合図で、出力が発散しているのです。</p>`,
    cam: cam('pick', 20, { az: -6, dy: 0.2 }), lit: 'pickZero', look: {}, scene: 'pick',
    fig: "数値、0/0、b/0",
  },
  {
    kicker: '1.8', title: "はさみうちの原理", sub: "同じ値に収束する 2 つの関数にはさまれる",
    body: `
      <p class="lede"><i>c</i> の近くで ${t(String.raw`g(x) \le f(x) \le h(x)`)} かつ ${t(String.raw`\lim_{x\to c} g(x) = \lim_{x\to c} h(x) = L`)} なら、${t(String.raw`\lim_{x\to c} f(x) = L`)} も成り立ちます。</p>
      <p><b>上側：</b>${t(String.raw`\sin(1/x)`)} は 0 で極限をもちませんが、[−1, 1] から出ることはないので、</p>
      <div class="eq">${T(String.raw`\begin{gathered} -x^2 \le x^2 \sin\tfrac{1}{x} \le x^2 \\ \lim_{x \to 0} x^2 \sin\tfrac{1}{x} = 0 \end{gathered}`)}</div>
      <p><b>下側：</b>単位円の図から、0 &lt; |<i>x</i>| &lt; π/2 で ${t(String.raw`\cos x \le \frac{\sin x}{x} \le 1`)} とわかります。両側の境界が 1 に向かうので、</p>
      <div class="eq">${T(String.raw`\lim_{x \to 0} \frac{\sin x}{x} = 1, \quad \lim_{x \to 0} \frac{1 - \cos x}{x} = 0`)}</div>
      <table class="data">
        <tr><th><i>x</i></th>${M.SQ8.map(x => `<td>${x}</td>`).join('')}</tr>
        <tr><th>sin <i>x</i> / <i>x</i></th>${row(M.SQ8, M.sinc8, 5)}</tr>
      </table>
      <p><i>x</i> はラジアンです。縦の切り口ではさみうちの様子が見えます。切り口を近づけると、各切り口の3つの高さが閉じていきます。</p>`,
    cam: cam('sqz', 21, { az: 6, dy: 0.05 }), lit: 'sqzWig', look: {}, scene: 'sqz',
    fig: "はさまれて極限へ",
  },
  {
    kicker: '1.9', title: "複数の表現", sub: "グラフ、表、式が一致する",
    body: `
      <p class="lede">極限は、グラフから読み、表から見積もり、式から求められます。3つとも同じ答えになるはずです。</p>
      <p><i>x</i> → 0 のときの ${t(String.raw`f(x) = \dfrac{\sin 3x}{x}`)} を考えます。</p>
      <p><b>グラフ：</b>曲線は高さ ${M.K9} の穴に向かいます。</p>
      <p><b>表：</b></p>
      <table class="data">
        <tr><th><i>x</i></th>${M.TABLE9.map(x => `<td>${f(x, x === 0.1 || x === -0.1 ? 1 : 2)}</td>`).join('')}</tr>
        <tr><th><i>f</i>(<i>x</i>)</th>${row(M.TABLE9, M.s9)}</tr>
      </table>
      <p><b>式：</b>角と分母をそろえてから、<i>u</i> = 3<i>x</i> → 0 として 1.8 を使います。</p>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x \to 0} \frac{\sin 3x}{x} &= \lim_{x\to 0} 3 \cdot \frac{\sin 3x}{3x} \\ &= 3 \cdot 1 = ${M.K9} \end{aligned}`)}</div>
      <p>見方によって答えが食い違うときは、見方のほうを疑いましょう。行数の少ない表や、穴を示すには粗すぎるグラフの表示範囲などです。証明になるのは計算で、グラフと表は確かめるための手段です。</p>`,
    cam: cam('rep', 17.5, { az: -6 }), lit: 'repTable', look: {}, scene: 'rep',
    fig: "sin 3x / x を 3 通りで",
  },
  {
    kicker: '1.10', title: "不連続性の種類", sub: "除去可能、跳躍、無限",
    body: `
      <p class="lede">関数は、グラフがその点で途切れるとき、<i>c</i> で<b>不連続</b>であるという。途切れ方の種類は、極限のふるまいで決まる。</p>
      <p><b>除去可能:</b>極限は存在するが、<i>f</i>(<i>c</i>) が定義されていないか、極限と異なる。<i>x</i> → ${M.A10R} のとき ${t(String.raw`\frac{x^2 - x - 2}{x - 2}`)} → ${M.L10R} で、式は ${M.A10R} で定義されない。これが穴だ。</p>
      <p><b>跳躍:</b>左右の片側極限はどちらも存在するが、値が異なる。<i>x</i> &lt; 1 で <i>x</i> + 1、<i>x</i> ≥ 1 で <i>x</i> − 2 のとき、左からは 2、右からは −1。</p>
      <p><b>無限:</b>少なくとも一方の片側極限が ±∞ になる。${t(String.raw`\frac{1}{x - 1}`)} は左から −∞、右から +∞ に向かう。これが垂直漸近線だ。</p>
      <p>1つの値を変えるだけで直せるのは、除去可能な不連続だけだ (1.13)。跳躍や漸近線は、<i>f</i>(<i>c</i>) がどんな値でも、グラフの本当の途切れだ。</p>
    `,
    cam: cam('disc', 20.5, { az: 6 }), lit: 'discJump', look: {}, scene: 'disc',
    fig: "途切れる 3 つのパターン",
  },
  {
    kicker: '1.11', title: "一点での連続性", sub: "3 つの条件、1 つの式",
    body: `
      <p class="lede"><i>f</i> が <i>x</i> = <i>c</i> で<b>連続</b>であるとは、${t(String.raw`\lim_{x\to c} f(x) = f(c)`)} が成り立つことだ。この1つの式には3つの条件が含まれていて、どれも成り立たない場合がある。</p>
      <ol class="rules">
        <li><i>f</i>(<i>c</i>) が定義されている。</li>
        <li>${t(String.raw`\lim_{x\to c} f(x)`)} が存在する（左右の片側極限が一致する）。</li>
        <li>この2つが等しい。</li>
      </ol>
      <p>ここで <i>f</i>(<i>x</i>) は、<i>x</i> ≤ ${M.A11} のとき <i>x</i> + 1、<i>x</i> &gt; ${M.A11} のとき 3 − <i>x</i>² とする。<i>c</i> = ${M.A11} で各条件を確かめよう。</p>
      <div class="eq">${T(String.raw`\begin{aligned} f(1) &= 2 \\ \lim_{x\to 1^-} (x + 1) &= 2 \\ \lim_{x\to 1^+} (3 - x^2) &= 2 \end{aligned}`)}</div>
      <p>3つとも成り立つので、<i>f</i> は ${M.A11} で連続だ。そこに折れ角があってもよい。連続とは途切れがないことで、なめらかさのことではない。</p>
      <p>これまでのグラフは、それぞれ1つの条件を満たさない。1.6 の穴は (1)、1.3 の跳躍は (2)、1.2 のずれた点は (3) を満たさない。</p>
    `,
    cam: cam('cont', 15.5, { az: 8 }), lit: 'contPoint', look: {}, scene: 'cont',
    fig: "折れ点での連続",
  },
  {
    kicker: '1.12', title: "区間での連続性", sub: "端から端まで途切れない",
    body: `
      <p class="lede"><i>f</i> が開区間で連続であるとは、その区間のすべての点で連続であることだ。閉区間 [<i>a</i>, <i>b</i>] では、端点は片側だけでよい。${t(String.raw`\lim_{x\to a^+} f(x) = f(a)`)} と ${t(String.raw`\lim_{x\to b^-} f(x) = f(b)`)} だ。</p>
      <p>定義域のすべての点で連続な関数の仲間は多い。多項式、有理関数、根号とべき乗、正弦と余弦、指数関数と対数関数だ。これらの和、差、積、商（分母が 0 でないところ）、合成関数も連続になる。</p>
      <p>${t(String.raw`\sqrt{9 - x^2}`)} の定義域は [−3, 3] で、その全体で連続だ。±3 では内側からの極限だけが存在し、それは値 0 に等しい。ペンは一筆で描ける。</p>
      <p>${t(String.raw`r(x) = \dfrac{x + 1}{x^2 - 4}`)} は有理関数なので、定義されない点を除いてどこでも連続だ。つまり (−∞, −2)、(−2, 2)、(2, ∞) で連続だ。</p>
    `,
    cam: cam('ival', 17, { az: -6 }), lit: 'ivalPen', look: {}, scene: 'ival',
    fig: "−3 から 3 まで一筆書き",
  },
  {
    kicker: '1.13', title: "不連続性の除去", sub: "すき間を埋める値を選ぶ",
    body: `
      <p class="lede">除去可能な不連続は、<i>f</i>(<i>c</i>) を極限の値と定めれば直せる。区分的に定義された関数は、定数を選んで各部分がつながるようにすれば連続になる。</p>
      <p><b>穴。</b>${t(String.raw`\frac{x^2 - x - 2}{x - 2}`)} は、2 での値を極限の ${M.L10R} と定めれば、2 で連続になる。</p>
      <p><b>定数。</b><i>f</i>(<i>x</i>) を、<i>x</i> &lt; ${M.A13} で <i>kx</i> + 1、<i>x</i> ≥ ${M.A13} で <i>x</i>² − 1 とする。値と右側極限は ${M.right13(M.A13)} で、左側極限は 2<i>k</i> + 1 だ。${M.A13} で連続になるには、これらが等しい必要がある。</p>
      <div class="eq">${T(String.raw`\begin{gathered} \lim_{x\to 2^-} (kx + 1) = f(2) \\ 2k + 1 = ${M.right13(M.A13)} \;\Rightarrow\; k = ${M.K13} \end{gathered}`)}</div>
      <p>図では、<i>k</i> を変えると (0, 1) を通る赤い直線が回る。白抜きの端点が塗りつぶした点に重なるのは <i>k</i> = ${M.K13} のときだけだ。ほかの <i>k</i> ではすべて跳躍が残る。</p>
      <p>未知の定数が2つで、切り替わる点が2つあるときは、各点で1つずつ式を立て、連立して解く。</p>
    `,
    cam: cam('fix', 15.5, { az: 8 }), lit: 'fixLeft', look: {}, scene: 'fix',
    fig: "つながるまで k を動かす",
  },
  {
    kicker: '1.14', title: "無限大の極限", sub: "垂直漸近線",
    body: `
      <p class="lede">${t(String.raw`\lim_{x\to c} f(x) = \infty`)} は、<i>x</i> → <i>c</i> のとき <i>f</i>(<i>x</i>) がどんな上限も超えて大きくなることを意味する。極限は数としては存在しない。∞ は、その存在しない仕方を表している。</p>
      <p>直線 <i>x</i> = <i>c</i> は、<i>c</i> での片側極限のどちらかが ∞ か −∞ のとき、<b>垂直漸近線</b>になる。</p>
      <p><i>x</i> = ${M.A14} での ${t(String.raw`\dfrac{x + 1}{x - 2}`)} は、代入すると 3/0 になる。分子は 3 に、分母は 0 に向かう。向きは分母の符号で決まる。</p>
      <table class="data">
        <tr><th><i>x</i></th><td>1.99</td><td>1.999</td><td>2.001</td><td>2.01</td></tr>
        <tr><th><i>f</i>(<i>x</i>)</th>${row([1.99, 1.999, 2.001, 2.01], M.r14, 0)}</tr>
      </table>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x \to 2^-} \frac{x + 1}{x - 2} &= -\infty \\ \lim_{x \to 2^+} \frac{x + 1}{x - 2} &= \infty \end{aligned}`)}</div>
      <p>有理関数では、約分されない分母の零点は垂直漸近線になる。分子と約分される零点は穴になる (1.10)。</p>
    `,
    cam: cam('vert', 19.5, { az: -6 }), lit: 'vertAsym', look: {}, scene: 'vert',
    fig: "x = 2 の垂直漸近線",
  },
  {
    kicker: '1.15', title: "無限遠での極限", sub: "水平漸近線と増加の速さ",
    body: `
      <p class="lede">${t(String.raw`\lim_{x\to\infty} f(x) = L`)} は、<i>x</i> が十分大きくなると <i>f</i>(<i>x</i>) が <i>L</i> に好きなだけ近づくことを意味する。このとき <i>y</i> = <i>L</i> は<b>水平漸近線</b>だ。<i>x</i> → −∞ でも同じだ。</p>
      <p>有理関数では、分母の最高次の <i>x</i> のべきで分子と分母を割る。</p>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x\to\pm\infty} \frac{3x^2 + 4x}{x^2 + 1} &= \lim_{x\to\pm\infty} \frac{3 + 4/x}{1 + 1/x^2} \\ &= ${M.HA15} \end{aligned}`)}</div>
      <p>分子の次数が低ければ、極限は 0。等しければ、最高次の係数の比。高ければ、水平漸近線はない。グラフは漸近線と交わることもある（この関数は <i>x</i> = ${M.CROSS15} で交わる）。漸近線が表すのは両端のふるまいだけだ。<i>f</i>(20) = ${f(M.f15(20), 3)}、<i>f</i>(−20) = ${f(M.f15(-20), 3)}。</p>
      <p><b>増加の速さ。</b><i>x</i> → ∞ のとき、すべての指数関数 <i>b</i><sup><i>x</i></sup>（<i>b</i> &gt; 1）はすべてのべき関数 <i>x</i><sup><i>p</i></sup> より速く増え、べき関数は ln <i>x</i> より速く増える。したがって ${t(String.raw`\lim_{x\to\infty} x^3/e^x = 0`)} と ${t(String.raw`\lim_{x\to\infty} \ln x / \sqrt{x} = 0`)} が成り立つ。</p>
    `,
    cam: cam('horiz', 25, { az: 6 }), lit: 'horizAsym', look: {}, scene: 'horiz',
    fig: "y = 3 に落ち着く",
  },
  {
    kicker: '1.16', title: "中間値の定理", sub: "連続なグラフは値を飛ばせない",
    body: `
      <p class="lede"><i>f</i> が [<i>a</i>, <i>b</i>] で連続で、<i>N</i> が <i>f</i>(<i>a</i>) と <i>f</i>(<i>b</i>) の間の任意の数なら、(<i>a</i>, <i>b</i>) に <i>f</i>(<i>c</i>) = <i>N</i> となる <i>c</i> が少なくとも1つある。</p>
      <p>連続なグラフは、間のすべての高さを通らずに、ある高さから別の高さへ移ることはできない。赤い水準 <i>N</i> は ${M.FA16} と ${M.FB16} の間を動く。どこにあっても、曲線はそれと交わる。</p>
      <p><b>例。</b>${t("x^3 - x - 1 = 0")} は (1, 2) に解をもつだろうか。${t("f(x) = x^3 - x - 1")} とおく。</p>
      <ul class="rules">
        <li><i>f</i> は多項式なので、[1, 2] で連続だ。</li>
        <li><i>f</i>(1) = ${M.FA16} &lt; 0、<i>f</i>(2) = ${M.FB16} &gt; 0。</li>
        <li>0 はこの2つの間にあるので、中間値の定理により、(1, 2) に <i>f</i>(<i>c</i>) = 0 となる <i>c</i> がある。</li>
      </ul>
      <p>（<i>c</i> ≈ ${f(M.ROOT16, 4)} だ。）この定理が言うのは解が存在することだけで、どこにあるか、いくつあるかは分からない。連続性も欠かせない。1/<i>x</i> は <i>x</i> = −1 で −1、<i>x</i> = 1 で 1 だが、0 になることはない。</p>
    `,
    cam: cam('ivt', 15.5, { az: -8 }), lit: 'ivtLevel', look: {}, scene: 'ivt',
    fig: "間のすべての値を通る",
  },
];

const g = (x, n = 3) => f(x, n);
const h = (s, h0 = 1.5) => M.gap(s.t, h0);
export const PLATES = {
  // opener
  sincCurve: { text: "sin x / x のグラフ。x の単位はラジアン。偶関数なので左右は鏡のように対称で、中心から離れると波は 1/x のように小さくなる。", facts: () => [["x = π で", '0'], ["x → ±∞ のとき", '→ 0']] },
  sincHole: { text: "x = 0 では式が 0/0 になり、値がない。穴は、グラフが近づく高さ 1 にある。", facts: () => [['f(0)', 'undefined'], ['limit', '1']] },
  sincPts: { text: "1つの点は左から、もう1つの点は右から近づく。灰色の線で y 軸に移した2つの高さは、一緒に 1 に近づく。", facts: s => [['x', `±${g(h(s, M.OPEN.h0), 4)}`], ["sin x / x", g(M.sinc(h(s, M.OPEN.h0)), 4)]] },
  // 1.1
  parab: { text: "y = x²。傾きは点ごとに変わるので、1つの傾きでは表せない。", facts: () => [["x = 1 で", "y = 1"]] },
  instant: { text: "点 P = (1, 1)。変化率には変化が必要だが、1点だけでは変化が見えない。割線の傾きの極限がそれを与える。", facts: () => [['P', '(1, 1)'], ["そこでの傾き", `${M.TAN1}`]] },
  secLine: { text: "P と Q = (1 + h, (1 + h)²) を通る割線。その傾き 2 + h は、[1, 1 + h] での平均変化率だ。Q が P に近づくと、h → 0 で傾きは 2 に近づく。", facts: s => [['h', g(h(s, M.H1))], ['slope', g(M.secant(h(s, M.H1)))]] },
  tanLine: { text: "P での接線 y = 2x − 1。割線が行き着く直線だ。その傾きが瞬間変化率になる。", facts: () => [['slope', `${M.TAN1}`], ['equation', "y = 2x − 1"]] },
  // 1.2
  limCurve: { text: "(x² − 1)/(x − 1) = (x − 1)(x + 1)/(x − 1) = x + 1（x = 1 を除くすべての x で）。", facts: () => [['equals', "x + 1、x ≠ 1"]] },
  limHole: { text: "点 (1, 2) は曲線から抜けているが、曲線は両側からそこへ向かっている。その高さが極限だ。", facts: () => [['limit', `${M.L2}`]] },
  limValue: { text: "f(1) には曲線から外れた値 3 が割り当てられた。これは極限にまったく影響しない。極限が見るのは x ≠ 1 の部分だけだ。", facts: () => [['f(1)', `${M.F2_AT}`], ['limit', `${M.L2}`]] },
  limPts: { text: "1 の両側から近づく入力。出力は 2 に近づき、f(1) = 3 には近づかない。", facts: s => [['left', `f(${g(1 - h(s))}) = ${g(M.f2(1 - h(s)))}`], ['right', `f(${g(1 + h(s))}) = ${g(M.f2(1 + h(s)))}`]] },
  // 1.3
  oneLeft: { text: "x < 2 では g(x) = x²/2 + 1。2²/2 + 1 = 3 に向かう。白抜きの円が示すように、3 には近づくが、その値はとらない。", facts: () => [["x → 2⁻", `${M.LEFT3}`]] },
  oneRight: { text: "x ≥ 2 では g(x) = x − 1 で、x = 2 自身も含む。塗りつぶした点が g(2) = 1 だ。", facts: () => [["x → 2⁺", `${M.RIGHT3}`], ['g(2)', `${M.RIGHT3}`]] },
  fromLeft: { text: "左から近づくと、高さは 3 に近づく。これが左側極限だ。", facts: s => [['x', g(M.A3 - h(s, 1.8))], ['g(x)', g(M.g3(M.A3 - h(s, 1.8)))]] },
  fromRight: { text: "右から近づくと、高さは 1 に近づく。両側が一致しないので、両側極限は存在しない。", facts: s => [['x', g(M.A3 + h(s, 1.8))], ['g(x)', g(M.g3(M.A3 + h(s, 1.8)))]] },
  // 1.4
  tabCurve: { text: "(1 + x)^(1/x)。x > −1 で、0 を除いて定義される。左側では急に上がり、右側ではゆっくり上がる。", facts: () => [['f(1)', '2'], ['f(−0.5)', '4']] },
  tabHole: { text: "抜けている点の高さは e = 2.71828…、自然対数の底だ。この極限は e の定義の1つになる。", facts: () => [['limit', Math.E.toFixed(5)]] },
  tabPts: { text: "各位置は表の1行に対応する。左からは値が e に下がっていき、右からは e に上がっていく。", facts: s => [['left', `f(${g(-h(s, M.H4), 4)}) = ${g(M.e4(-h(s, M.H4)), 4)}`], ['right', `f(${g(h(s, M.H4), 4)}) = ${g(M.e4(h(s, M.H4)), 4)}`]] },
  // 1.5
  propF: { text: "f(x) = x²/2 は多項式。2 での極限は f(2) = 2。", facts: s => [['f(x)', g(M.f5(M.C5 - h(s, 1.8)))], ['limit', `${M.LF5}`]] },
  propG: { text: "g(x) = 3 − x。2 での極限は g(2) = 1。", facts: s => [['g(x)', g(M.g5(M.C5 - h(s, 1.8)))], ['limit', `${M.LG5}`]] },
  propSum: { text: "各 x で2つの高さを足すと、赤い曲線になる。その極限は極限の和で、2 + 1 = 3。", facts: s => { const x = M.C5 - h(s, 1.8); return [["f + g", g(M.f5(x) + M.g5(x))], ['f·g', g(M.f5(x) * M.g5(x))], ['f/g', g(M.f5(x) / M.g5(x))]]; } },
  // 1.6
  facCurve: { text: "x² + x − 6 = (x − 2)(x + 3)。x − 2 を約分する（x ≠ 2 なので可能）と、直線 x + 3 が残り、(2, 5) に穴がある。", facts: s => [['x', g(M.A6F - h(s))], ['value', g(M.fac6(M.A6F - h(s)))], ['limit', `${M.L6F}`]] },
  ratCurve: { text: "(√x + 2)/(√x + 2) を掛ける。分母は x − 4 になり、約分できる。残るのは √x + 2 で、(4, 4) に穴がある。", facts: s => [['x', g(M.A6R - h(s, 3))], ['value', g(M.rat6(M.A6R - h(s, 3)))], ['limit', `${M.L6R}`]] },
  // 1.7
  pickSub: { text: "x² + 1 は多項式。代入して 1² + 1 = 2。これで終わりだ。", facts: () => [['substitution', '2'], ['limit', '2']] },
  pickZero: { text: "(x² − 1)/(x − 1) は x = 1 で 0/0 になる。因数分解すると (x − 1)(x + 1)/(x − 1) = x + 1 → 2。", facts: () => [['substitution', '0/0'], ['limit', '2']] },
  pickInf: { text: "1/(x − 1)² は 1/0 になる。分母は平方で、両側で正なので、関数は両側から +∞ に大きくなる。有限の極限はない。", facts: s => [['f(1 ± h)', g(M.inf7(1 - h(s, 1.2)), 1)], ['limit', "∞（極限は存在しない）"]] },
  // 1.8
  sqzWig: { text: "x² sin(1/x) は 0 の近くで無限に振動するが、振れ幅は x² で抑えられる。x = 0 で 0 と定めれば、そこで連続にもなる。", facts: s => [['x', g(h(s, 0.9), 4)], ["x² sin(1/x)", g(M.wig8(h(s, 0.9)), 5)]] },
  sqzBounds: { text: "y = x² と y = −x²。−1 ≤ sin(1/x) ≤ 1 なので、振動はこの2つの間に収まり、どちらも 0 に向かう。", facts: s => [['±x²', `±${g(h(s, 0.9) ** 2, 5)}`]] },
  sqzSinc: { text: "sin x / x は 0 で定義されない。0 の近くでは cos x と 1 の間にあるので、極限は 1 だ。", facts: s => [['x', g(h(s, 2.8), 4)], ["sin x / x", g(M.sinc8(h(s, 2.8)), 5)]] },
  sqzCos: { text: "上からの境界 1 と下からの境界 cos x。0 < |x| < π/2 のとき、2つの三角形と単位円の扇形の面積から cos x ≤ sin x / x ≤ 1 が得られる。", facts: s => [["cos x", g(Math.cos(h(s, 2.8)), 5)], ['upper', '1']] },
  sqzSlice: { text: "x での縦の切り口。その上で、真ん中の曲線は2つの境界にはさまれている。切り口が 0 に近づくと境界はせばまり、真ん中の曲線は逃げ場がなくなる。", facts: s => [["上の切り口 x", g(h(s, 0.9), 4)], ["下の切り口 x", g(h(s, 2.8), 4)]] },
  // 1.9
  repCurve: { text: "sin 3x / x。偶関数で、x = 0 では定義されないが、3 に近づく。", facts: () => [['limit', `${M.K9}`]] },
  repTable: { text: "青い点は表の行を表す。穴に両側から近づき、近い点ほど 3 に近い。", facts: () => [1, 0.5, 0.25].map(x => [`x = ±${x}`, g(M.s9(x), 4)]) },
  repPts: { text: "両側から近づく入力。出力は式変形の結果と一致する：3 · (sin 3x)/(3x) → 3。", facts: s => [['x', `±${g(h(s, 2.2), 4)}`], ['f(x)', g(M.s9(h(s, 2.2)), 4)]] },
  // 1.10
  discRem: { text: "(2, 3) に穴がある。極限は存在する（3）が、そこで関数は定義されていない。f(2) = 3 と定めれば切れ目はなくなる。", facts: () => [['limit', `${M.L10R}`], ['f(2)', 'undefined']] },
  discJump: { text: "左からはグラフは 2 に近づき、右から、そして x = 1 では −1 になる。左右の極限はどちらも存在するが、等しくない。", facts: () => [["x → 1⁻", '2'], ["x → 1⁺", '−1'], ['f(1)', '−1']] },
  discInf: { text: "1/(x − 1)：分母は 0 に近づき、分子は 1 のまま。左側では負、右側では正になる。", facts: s => [["x → 1⁻", '−∞'], ["x → 1⁺", '+∞'], ['f(1 + h)', g(M.inf10(1 + h(s, 1.4)), 1)]] },
  // 1.11
  contCurve: { text: "2つの式が x = 1 でつながる。同じ高さで出会うのでペンは紙から離れないが、向きは急に変わる。", facts: () => [['left', "x + 1"], ['right', "3 − x²"]] },
  contPoint: { text: "f(1) = 1 + 1 = 2 で、左右の極限もどちらも 2。3つの条件がすべて成り立つ。", facts: () => [['f(1)', '2'], ['limit', '2'], ['continuous', 'yes']] },
  contPts: { text: "異なる式の上を両側から近づく点が、同じ高さ 2 に達する。", facts: s => [['left', g(M.c11(M.A11 - h(s, 1.6)))], ['right', g(M.c11(M.A11 + h(s, 1.6)))]] },
  // 1.12
  ivalGraph: { text: "円 x² + y² = 9 の上半分。定義域は [−3, 3]：その外では 9 − x² が負になる。", facts: () => [['domain', '[−3, 3]'], ['top', '(0, 3)']] },
  ivalPen: { text: "ペンは x = −3 から x = 3 まで、離れずにグラフ全体を描く。閉区間で連続である。", facts: s => [['x', g(M.pen12(s.t))], ['y', g(M.semi(M.pen12(s.t)))]] },
  ivalEnds: { text: "x = −3 では右側極限だけ、x = 3 では左側極限だけが存在する。どちらも値 0 に等しく、[−3, 3] での連続性が求めるのはそれだけである。", facts: () => [['f(±3)', '0']] },
  // 1.13
  fixLeft: { text: "直線 y = kx + 1 は常に (0, 1) を通り、k で傾きが変わる。x = 2 の開いた端点の高さは 2k + 1。", facts: s => { const k = M.k13(s.clock); return [['k', g(k)], ["2k + 1", g(2 * k + 1)]]; } },
  fixRight: { text: "x = 2 以上での x² − 1（x = 2 を含む）：f(2) = 3。左側の部分は 3 に到達しなければならない。", facts: () => [['f(2)', '3'], ["k が必要", `${M.K13}`]] },
  // 1.14
  vertCurve: { text: "(x + 1)/(x − 2)：x = 2 で分かれる2本の枝。", facts: s => [['f(2 − h)', g(M.r14(2 - h(s, 2.5)), 1)], ['f(2 + h)', g(M.r14(2 + h(s, 2.5)), 1)]] },
  vertAsym: { text: "直線 x = 2。分子（3）は変わらず分母は 0 に近づくので、出力は限りなく大きくなる：左では下向きに、右では上向きに。", facts: () => [["x → 2⁻", '−∞'], ["x → 2⁺", '+∞']] },
  vertHA: { text: "直線 y = 1：x → ±∞ のとき、最高次の項の比は x/x = 1。その詳しい話は次のページで。", facts: () => [["x → ±∞", '1']] },
  vertPts: { text: "x = 2 に近づく点。赤い点は下へ、青い点は上へ向かい、どちらも枠の外へ出る。", facts: s => [['left', g(M.r14(2 - h(s, 2.5)), 1)], ['right', g(M.r14(2 + h(s, 2.5)), 1)]] },
  // 1.15
  horizCurve: { text: "(3x² + 4x)/(x² + 1)。(2, 4) で最大となり、(−0.5, −1) で最小となり、x = 0.75 で y = 3 と交わり、左右どちらでも 3 に近づいて落ち着く。", facts: () => [['max', '(2, 4)'], ['min', '(−0.5, −1)']] },
  horizAsym: { text: "直線 y = 3。最高次の係数の比 3x²/x² である。グラフは右の遠くでは直線の上に、左の遠くでは下にある。", facts: s => { const x = M.far15(s.t); return [["f(x) − 3", g(M.f15(x) - 3, 4)], ["f(−x) − 3", g(M.f15(-x) - 3, 4)]]; } },
  horizPts: { text: "左右へ遠ざかる点。遠くへ行くほど y = 3 に近づく。", facts: s => { const x = Math.min(M.far15(s.t), 19.9); return [['x', `±${g(x, 2)}`], ['f(x)', g(M.f15(x))], ['f(−x)', g(M.f15(-x))]]; } },
  // 1.16
  ivtCurve: { text: "x³ − x − 1 は多項式なので、どこでも連続であり、特に [1, 2] で連続である。", facts: () => [['f(1)', `${M.FA16}`], ['f(2)', `${M.FB16}`]] },
  ivtEnds: { text: "[1, 2] の両端での値：−1 と 5。この間のどの N も、(1, 2) のどこかでとられる。", facts: () => [['f(1)', `${M.FA16}`], ['f(2)', `${M.FB16}`]] },
  ivtLevel: { text: "赤い直線 y = N と、曲線がそれと交わる点 x = c。N が −1 と 5 の間を動くと、c は (1, 2) の中を動くが、必ずそこにある。", facts: s => { const N = M.N16(s.clock), c = M.c16(N); return [['N', g(N)], ['c', g(c, 4)], ['f(c)', g(M.f16(c))]]; } },
};
