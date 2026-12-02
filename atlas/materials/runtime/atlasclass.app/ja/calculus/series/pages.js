// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. The whole unit is AP Calculus BC only.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const T = s => tex(s), ti = s => tex.inline(s);
let HARM10 = 1; for (let s = 1; s <= 10; s += 1 / ++HARM10);   // the first n with Hₙ > 10

export const PAGES = [
  {
    kicker: "第10章", title: "無限級数", sub: "足し続けて、たどり着く",
    body: `
      <p class="lede">無限級数は、無限個の数を足し合わせる。それでも和が有限になることがある。部分和が1つの数に落ち着くとき、その数が和である。</p>
      <p>この塔には ${M.GA}, 2, 4/3, 8/9, … と板が積まれ、それぞれ下の板の3分の2の高さである。最後の板はないが、塔の高さは ${M.GSUM} には届かず、${M.GSUM} にはいくらでも近づく。</p>
      <p>この章では、無限和が存在するのはいつか（収束判定法）、部分和は和からどれだけ離れうるか（誤差の評価）を扱い、さらに見方を逆にして、e<sup><i>x</i></sup> や sin <i>x</i> のような関数を、終わりのない多項式であるべき級数として表す。</p>
      <p>この単元全体が AP Calculus BC のみの範囲である。</p>`,
    cam: { target: [-0.2, 2.45, 0], az: 24, el: 12, dist: 25 }, lit: 'tower', look: { full: 1 }, scene: 'tower',
    fig: "項の塔と、その和",
  },
  {
    kicker: '10.1', title: "収束級数と発散級数", sub: "和は極限である",
    body: `
      <p class="lede">第 <i>n</i> <b>部分和</b> <i>S<sub>n</sub></i> = <i>a</i><sub>1</sub> + <i>a</i><sub>2</sub> + ⋯ + <i>a<sub>n</sub></i> は、ふつうの有限和である。級数 ${ti(String.raw`\sum a_n`)} は、${ti(String.raw`\lim_{n\to\infty} S_n = S`)} のとき <i>S</i> に<b>収束</b>するという。部分和が有限の極限をもたないとき、級数は<b>発散</b>する。</p>
      <p>${ti(String.raw`\sum_{n=1}^{\infty} \frac{1}{n(n+1)}`)} を考える。各項は ${ti(String.raw`\frac1n - \frac1{n+1}`)} と分けられるので、どの部分和も途中の項が打ち消し合う：</p>
      <div class="eq">${T(String.raw`\begin{aligned} S_n &= \left(1 - \tfrac12\right) + \left(\tfrac12 - \tfrac13\right) + \cdots \\ &\quad + \left(\tfrac1n - \tfrac1{n+1}\right) \\ &= 1 - \frac{1}{n+1} \end{aligned}`)}</div>
      <p>よって <i>S</i><sub>4</sub> = ${f(M.teleS(4))}、<i>S</i><sub>99</sub> = ${f(M.teleS(99))}、<i>S<sub>n</sub></i> → ${M.TELE_SUM}：この級数は ${M.TELE_SUM} に収束する。</p>
      <p>${ti(String.raw`\sum_{n=0}^{\infty} (-1)^n`)} の部分和は 1, 0, 1, 0, … で、1つの値に落ち着かない：発散する。${ti(String.raw`\sum n`)} も発散する。こちらは部分和が限りなく大きくなる。</p>`,
    cam: { target: [SC.tele, 2.1, 0], az: -8, el: 6, dist: 25 }, lit: 'teleSums', look: {}, scene: 'tele',
    fig: "1 に近づく部分和",
  },
  {
    kicker: '10.2', title: "等比級数", sub: "毎回同じ公比",
    body: `
      <p class="lede"><b>等比級数</b>は、各項から次の項へ毎回同じ公比 <i>r</i> を掛けたものである：<i>a</i> + <i>ar</i> + <i>ar</i>² + ⋯。収束するのは |<i>r</i>| &lt; 1 のときに限り、そのとき</p>
      <div class="eq">${T(String.raw`\sum_{n=0}^{\infty} a r^n = \frac{a}{1-r}, \qquad |r| < 1`)}</div>
      <p>理由：${ti(String.raw`S_N = a\,\frac{1-r^N}{1-r}`)} であり、<i>r<sup>N</sup></i> → 0 となるのは |<i>r</i>| &lt; 1 のときだけである。|<i>r</i>| ≥ 1 のとき、項は 0 に近づかず、級数は発散する。</p>
      <p>この塔は ${ti(String.raw`\sum_{n=0}^{\infty} 3\left(\tfrac23\right)^n`)}：<i>a</i> = ${M.GA}、<i>r</i> = 2/3 なので、和は ${ti(String.raw`\frac{3}{1 - 2/3} = ${M.GSUM}`)} である。</p>
      <table class="data">
        <tr><th><i>N</i> 枚の板</th><td>1</td><td>2</td><td>3</td><td>5</td><td>10</td></tr>
        <tr><th><i>S<sub>N</sub></i></th>${[1, 2, 3, 5, 10].map(N => `<td>${f(M.geoS(N))}</td>`).join('')}</tr>
      </table>
      <p><i>a</i> は常に<b>初項</b>である。${ti(String.raw`\sum_{n=1}^{\infty} 3\left(\tfrac23\right)^n`)} は 2 から始まるので、和は ${ti(String.raw`\frac{2}{1-2/3} = ${M.GSUM1}`)} である。</p>`,
    cam: { target: [-0.4, 2.45, 0], az: -6, el: 5, dist: 24 }, lit: 'ceiling', look: {}, scene: 'tower',
    fig: "Σ 3(2/3)ⁿ = 9",
  },
  {
    kicker: '10.3', title: "第 n 項判定法", sub: "小さくならない項",
    body: `
      <p class="lede">級数の項が 0 に近づかないなら、その級数は発散する：${ti(String.raw`\lim_{n\to\infty} a_n \ne 0`)} であるか、極限が存在しないなら、${ti(String.raw`\sum a_n`)} は発散する。</p>
      <p>理由：部分和が <i>S</i> に収束するなら、${ti(String.raw`a_n = S_n - S_{n-1} \to S - S = 0`)} となるからである。</p>
      <p>${ti(String.raw`\sum_{n=1}^{\infty} \frac{n}{2n+1}`)} を考える。その項は ${ti(String.raw`\lim \frac{n}{2n+1} = \frac12 \ne 0`)} に近づくので、発散する。図では、新しい項を足すたびにほぼ ½ ずつ増え（青い棒は一定の高さに落ち着く）、部分和は直線的な坂を上っていく：<i>S</i><sub>16</sub> = ${f(M.sum(M.nth, 16))}、上限はない。</p>
      <p>この判定法で示せるのは<b>発散</b>だけである。<i>a<sub>n</sub></i> → 0 のときは何も言えない：1/<i>n</i> → 0 だが ${ti(String.raw`\sum \frac1n`)} は発散し（10.5）、1/<i>n</i>² → 0 で ${ti(String.raw`\sum \frac1{n^2}`)} は収束する。まずこれで手早く確かめ、そのあとほかの判定法を使おう。</p>`,
    cam: { target: [SC.nth, 2.15, 0], az: -8, el: 6, dist: 25 }, lit: 'nthTerms', look: {}, scene: 'nth',
    fig: "½ に近づいて落ち着く項",
  },
  {
    kicker: '10.4', title: "積分判定法", sub: "級数と面積",
    body: `
      <p class="lede"><i>f</i> が <i>x</i> ≥ 1 で正かつ連続で減少し、<i>a<sub>n</sub></i> = <i>f</i>(<i>n</i>) ならば、${ti(String.raw`\sum_{n=1}^{\infty} a_n`)} と ${ti(String.raw`\int_1^{\infty} f(x)\,dx`)} は、どちらも収束するか、どちらも発散する。</p>
      <p>第 <i>n</i> 項を、[<i>n</i> − 1, <i>n</i>] 上の幅 1 の棒として描く。<i>f</i> は減少するので、2, 3, 4, … 番目の棒は 1 以降の曲線の下に収まる。したがって有限の面積ならすべてを含められ、面積が無限ならそれでは棒には大きすぎる。</p>
      <p>${ti(String.raw`\sum_{n=1}^{\infty}\frac{1}{n^2+1}`)} を考える。[1, ∞) で <i>f</i>(<i>x</i>) = 1/(<i>x</i>² + 1) は正かつ連続で減少し、</p>
      <div class="eq">${T(String.raw`\begin{aligned} \int_1^{\infty}\frac{dx}{x^2+1} &= \lim_{b\to\infty}\Big[\arctan x\Big]_1^b \\ &= \frac{\pi}{2} - \frac{\pi}{4} = \frac{\pi}{4} \end{aligned}`)}</div>
      <p>積分は有限なので、級数は収束する。積分は和では<b>ない</b>：棒は和を ${ti(String.raw`\frac{\pi}{4}`)} と ${ti(String.raw`\frac12 + \frac{\pi}{4}`)} の間、つまり ${f(M.IT_LO, 3)} &lt; <i>S</i> &lt; ${f(M.IT_HI, 3)} に押さえるだけである。（実際には <i>S</i> ≈ ${f(M.IT_SUM, 3)}。）</p>`,
    cam: { target: [SC.integral, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'itBars', look: {}, scene: 'integral',
    fig: "y = 1/(x² + 1) の下の棒",
  },
  {
    kicker: '10.5', title: "調和級数と p 級数", sub: "p > 1 のとき収束する",
    body: `
      <p class="lede"><b><i>p</i> 級数</b> ${ti(String.raw`\sum_{n=1}^{\infty} \frac{1}{n^p}`)} は、<i>p</i> &gt; 1 のとき収束し、<i>p</i> ≤ 1 のとき発散する。</p>
      <p>これは積分判定法から導かれる：${ti(String.raw`\int_1^{\infty} x^{-p}\,dx`)} が有限になるのは <i>p</i> &gt; 1 のときに限る。</p>
      <p><b>調和級数</b>は <i>p</i> = 1 の場合である：${ti(String.raw`\sum \frac1n = 1 + \frac12 + \frac13 + \cdots`)} は、項が 0 に近づくのに発散する。その部分和（赤）は ln <i>n</i> のように増え、とてもゆっくりなので <i>H</i><sub>40</sub> = ${f(M.harmS(40))} であり、10 を超えるには ${HARM10.toLocaleString('en-US')} 項が必要である。それでも増加は止まらない。</p>
      <p><i>p</i> = 2 は収束する（青）：<i>S</i><sub>40</sub> = ${f(M.baselS(40), 3)}、和は ${ti(String.raw`\frac{\pi^2}{6}`)} = ${f(M.ZETA2, 3)} である。</p>
      <table class="data">
        <tr><th>級数</th><th><i>p</i></th><th></th></tr>
        <tr><td>${ti(String.raw`\sum 1/\sqrt n`)}</td><td>1/2</td><td>発散する</td></tr>
        <tr><td>${ti(String.raw`\sum 1/n^{1.01}`)}</td><td>1.01</td><td>収束する</td></tr>
        <tr><td>${ti(String.raw`\sum 1/(n\sqrt n)`)}</td><td>3/2</td><td>収束する</td></tr>
      </table>`,
    cam: { target: [SC.pser, 2.15, 0], az: -8, el: 6, dist: 25 }, lit: 'harm', look: {}, scene: 'pser',
    fig: "p = 1 と p = 2、四十項",
  },
  {
    kicker: '10.6', title: "比較判定法", sub: "知っている級数と比べる",
    body: `      <p class="lede"><b>直接比較判定法。</b>0 ≤ <i>a<sub>n</sub></i> ≤ <i>b<sub>n</sub></i> のとき、${ti(String.raw`\sum b_n`)} が収束すれば ${ti(String.raw`\sum a_n`)} も収束し、${ti(String.raw`\sum a_n`)} が発散すれば ${ti(String.raw`\sum b_n`)} も発散する。</p>
      <p>${ti(String.raw`\frac{1}{n^2+3} < \frac{1}{n^2}`)} であり、${ti(String.raw`\sum \frac{1}{n^2}`)} は収束する（<i>p</i> 級数）ので、${ti(String.raw`\sum \frac{1}{n^2+3}`)} は収束する。赤い棒はすべて青い棒の内側に収まっている。</p>
      <p><b>極限比較判定法。</b><i>a<sub>n</sub></i>, <i>b<sub>n</sub></i> &gt; 0 かつ ${ti(String.raw`\lim \frac{a_n}{b_n} = L`)}（0 &lt; <i>L</i> &lt; ∞）のとき、2つの級数は、ともに収束するか、ともに発散する。</p>
      <p>${ti(String.raw`\frac{1}{2^n - 1}`)} は ${ti(String.raw`\frac1{2^n}`)} より<b>大きい</b>ので、収束する ${ti(String.raw`\sum \frac{1}{2^n}`)} との直接比較では何も言えない。しかし、</p>
      <div class="eq">${T(String.raw`\lim_{n\to\infty} \frac{1/(2^n-1)}{1/2^n} = \lim_{n\to\infty} \frac{2^n}{2^n - 1} = 1`)}</div>
      <p>は正の有限値なので、${ti(String.raw`\sum \frac{1}{2^n-1}`)} も収束する。各項の主要部分と比べよう。等比級数か <i>p</i> 級数になる。</p>`,
    cam: { target: [SC.cmp, 2.1, 0], az: -10, el: 7, dist: 24 }, lit: 'cmpA', look: {}, scene: 'cmp',
    fig: "1/(n² + 3) は 1/n² の内側にある",
  },
  {
    kicker: '10.7', title: "交代級数の判定法", sub: "符号が交互に入れ替わる",
    body: `      <p class="lede"><i>b<sub>n</sub></i> &gt; 0 の交代級数 ${ti(String.raw`\sum (-1)^{n+1} b_n`)} は、<i>b<sub>n</sub></i> が減少し、かつ ${ti(String.raw`\lim_{n\to\infty} b_n = 0`)} ならば収束する。</p>
      <p>各ステップは前のステップと逆向きで、しかも短い。だから部分和は、ある1つの数のまわりを振れ幅を狭めながらジグザグに動き、その数に近づいていく。</p>
      <p>交代調和級数 1 − ½ + ⅓ − ¼ + ⋯ を考える。ここで <i>b<sub>n</sub></i> = 1/<i>n</i> は 0 に減少していくので、収束する。（和は ln 2 ≈ ${f(M.LN2, 4)} で、ln(1 + <i>x</i>) の級数から得られる。）</p>
      <table class="data">
        <tr><th><i>n</i></th>${[1, 2, 3, 4, 5, 6].map(n => `<td>${n}</td>`).join('')}</tr>
        <tr><th><i>S<sub>n</sub></i></th>${[1, 2, 3, 4, 5, 6].map(n => `<td>${f(M.altS(n), 3)}</td>`).join('')}</tr>
      </table>
      <p>3つの条件を確認しよう。符号が交互であること、大きさが減少すること（ある <i>n</i> から先でよい）、極限が 0 であること。<i>b<sub>n</sub></i> が 0 に近づかないときは、この判定法を使わない。第 <i>n</i> 項判定法により、その級数は発散する。</p>`,
    cam: { target: [SC.alt, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'altSums', look: {}, scene: 'alt',
    fig: "ジグザグに ln 2 へ近づく",
  },
  {
    kicker: '10.8', title: "比判定法", sub: "各項を前の項と比べる",
    body: `      <p class="lede">${ti(String.raw`L = \lim_{n\to\infty} \left|\frac{a_{n+1}}{a_n}\right|`)} とする。<i>L</i> &lt; 1 なら級数は（絶対）収束し、<i>L</i> &gt; 1 または <i>L</i> = ∞ なら発散し、<i>L</i> = 1 なら判定できない。</p>
      <p><i>L</i> &lt; 1 のとき、各項は最終的に、公比が 1 未満の等比級数と少なくとも同じ速さで小さくなる。</p>
      <p>${ti(String.raw`\sum_{n=1}^{\infty} \frac{n}{3^n}`)} を考える。</p>
      <div class="eq">${T(String.raw`\left|\frac{a_{n+1}}{a_n}\right| = \frac{n+1}{3^{n+1}}\cdot\frac{3^n}{n} = \frac{n+1}{3n} \to \frac13`)}</div>
      <p><i>L</i> = ⅓ &lt; 1 なので、級数は収束する（和は ${f(M.RAT_SUM)}）。赤い点は比 ${f(M.ratQ(1), 3)}、${f(M.ratQ(2), 3)}、${f(M.ratQ(3), 3)}、… で、⅓ に落ち着き、1 の灰色の線を大きく下回っている。</p>
      <p>比判定法は、<i>n</i>! や 3<sup><i>n</i></sup> のような階乗やべき乗に向いている。<i>p</i> 級数には使えない。${ti(String.raw`\sum\frac1n`)} と ${ti(String.raw`\sum\frac1{n^2}`)} はどちらも <i>L</i> = 1 になるが、一方は発散し、もう一方は収束する。</p>`,
    cam: { target: [SC.ratio, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'ratQ', look: {}, scene: 'ratio',
    fig: "比が ⅓ に落ち着く",
  },
  {
    kicker: '10.9', title: "絶対収束と条件収束", sub: "符号ありと符号なしで",
    body: `      <p class="lede">${ti(String.raw`\sum |a_n|`)} が収束するとき、${ti(String.raw`\sum a_n`)} は<b>絶対収束</b>する。絶対収束すれば収束する。級数が収束し、かつ ${ti(String.raw`\sum |a_n|`)} が発散するとき、その級数は<b>条件収束</b>する。</p>
      <p>交代調和級数は（交代級数判定法により）収束するが、その絶対値は発散する調和級数になる。したがって条件収束である。</p>
      <table class="data">
        <tr><th>30項後</th><th></th></tr>
        <tr><td>${ti(String.raw`\sum (-1)^{n+1}/n`)}（青）</td><td>${f(M.altS(30), 3)} → ln 2</td></tr>
        <tr><td>${ti(String.raw`\sum 1/n`)}（赤）</td><td>${f(M.harmS(30), 3)} → ∞</td></tr>
      </table>
      <p>${ti(String.raw`\sum 1/n^2`)} が収束するので、${ti(String.raw`\sum (-1)^{n+1}/n^2`)} は絶対収束する。</p>
      <p>だから、まず ${ti(String.raw`\sum |a_n|`)} を調べよう。収束すれば絶対収束。収束しなければ符号付きの級数を調べ、それが収束すれば条件収束。</p>`,
    cam: { target: [SC.abs, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'condSums', look: {}, scene: 'abs',
    fig: "符号ありと符号なし",
  },
  {
    kicker: '10.10', title: "交代級数の誤差の上限", sub: "誤差は次の項より大きくならない",
    body: `      <p class="lede">交代級数が交代級数判定法の条件を満たすとき、<i>n</i> 項で打ち切ったときの誤差は、切り捨てた最初の項以下になる。</p>
      <div class="eq">${T(String.raw`|S - S_n| \le b_{n+1}`)}</div>
      <p>和は、連続する2つの部分和 <i>S<sub>n</sub></i> と <i>S</i><sub><i>n</i>+1</sub>（青い帯）の間に必ずあり、この2つの差はちょうど <i>b</i><sub><i>n</i>+1</sub> である。</p>
      <p>1 − ½ + ⅓ − ¼ + ⋯ の場合：</p>
      <div class="eq">${T(String.raw`\begin{aligned} S_4 &= 1 - \tfrac12 + \tfrac13 - \tfrac14 = \tfrac{7}{12} \\ |S - S_4| &\le b_5 = \tfrac15 \end{aligned}`)}</div>
      <p><i>S</i><sub>4</sub> ≈ ${f(M.ERR_S, 4)} で、真の誤差は ln 2 − 7/12 = ${f(M.ERR_TRUE, 4)} であり、${f(M.ERR_BOUND, 1)} 以内に収まっている。次の項 +⅕ は正なので、<i>S</i><sub>4</sub> は過小評価である。</p>
      <p>誤差を ${M.ERR_TOL} 以内にするには ${ti(String.raw`\frac{1}{n+1} \le ${M.ERR_TOL}`)} が必要で、したがって <i>n</i> = ${M.ERR_NEED} 項になる。</p>`,
    cam: { target: [SC.alt, 2.2, 0], az: -6, el: 5, dist: 24 }, lit: 'altBand', look: { err: 1 }, scene: 'alt',
    fig: "S は S₄ と S₅ の間にある",
  },
  {
    kicker: '10.11', title: "テイラー多項式", sub: "1点で導関数を一致させる",
    body: `      <p class="lede"><i>x</i> = <i>a</i> のまわりでの <i>f</i> の <i>n</i> 次テイラー多項式は、<i>a</i> で <i>f</i> とその第 <i>n</i> 次までの導関数に一致する。</p>
      <div class="eq">${T(String.raw`P_n(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x-a)^k`)}</div>
      <p>つまり ${ti(String.raw`f(a) + f'(a)(x-a) + \frac{f''(a)}{2!}(x-a)^2 + \cdots`)} で、(<i>x</i> − <i>a</i>)<sup><i>k</i></sup> の係数は第 <i>k</i> 次導関数を <i>k</i>! で割ったものである。<i>a</i> = 0 のまわりでは、マクローリン多項式とも呼ばれる。</p>
      <p>0 のまわりで <i>f</i>(<i>x</i>) = e<sup><i>x</i></sup> を考える。どの導関数も e<sup><i>x</i></sup> なので、すべての <i>f</i><sup>(<i>k</i>)</sup>(0) = 1 になる。</p>
      <div class="eq">${T(String.raw`P_3(x) = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}`)}</div>
      <p><i>x</i> = 1 では <i>P</i><sub>3</sub>(1) = 8/3 ≈ ${f(M.TP, 4)} で、e ≈ ${f(M.TE, 4)} と比べられる。図では、次数が上がるごとに（赤）、0 のまわりのより広い範囲で e<sup><i>x</i></sup> にぴったり沿い、0 から遠いところが最もずれる。</p>`,
    cam: { target: [SC.taylor, 2.5, 0], az: -8, el: 6, dist: 25 }, lit: 'taylorP', look: {}, scene: 'taylor',
    fig: "eˣ のテイラー多項式",
  },
  {
    kicker: '10.12', title: "ラグランジュの剰余の上限", sub: "Pₙ がどれだけずれうるか",
    body: `      <p class="lede"><i>a</i> と <i>x</i> の間のすべての <i>z</i> について |<i>f</i><sup>(<i>n</i>+1)</sup>(<i>z</i>)| ≤ <i>M</i> ならば、</p>
      <div class="eq">${T(String.raw`|f(x) - P_n(x)| \le \frac{M\,|x-a|^{n+1}}{(n+1)!}`)}</div>
      <p>e に対する <i>P</i><sub>3</sub>(1) = 8/3 の誤差を評価する。第4次導関数は e<sup><i>z</i></sup> で、[0, 1] では e &lt; ${M.LAG_M} 以下なので、<i>M</i> = ${M.LAG_M} とする。</p>
      <div class="eq">${T(String.raw`|e - P_3(1)| \le \frac{${M.LAG_M}\cdot 1^4}{4!} = ${f(M.LAG_B, 3)}`)}</div>
      <p>真の誤差 e − 8/3 = ${f(M.TE - M.TP, 4)} は、この上限より小さい。図は [0, 1] での両方を拡大したもので、真の誤差 e<sup><i>x</i></sup> − <i>P</i><sub>3</sub>(<i>x</i>)（赤）は、ずっと ${M.LAG_M}<i>x</i>⁴/4!（青）の下にある。</p>
      <p>使うのは第 (<i>n</i> + 1) 次導関数と (<i>n</i> + 1)! で、第 <i>n</i> 次ではない。<i>M</i> は <i>a</i> から <i>x</i> までの区間全体をカバーしなければならない。</p>`,
    cam: { target: [SC.lagrange, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'lagErr', look: {}, scene: 'lagrange',
    fig: "上限の内側にある誤差",
  },
  {
    kicker: '10.13', title: "収束半径と収束区間", sub: "べき級数が収束する範囲",
    body: `
      <p class="lede">べき級数 ${ti(String.raw`\sum c_n (x-a)^n`)} は、|<i>x</i> − <i>a</i>| &lt; <i>R</i> で収束し、|<i>x</i> − <i>a</i>| &gt; <i>R</i> で発散します。この R が<b>収束半径</b>です。両端点は、それぞれ別に調べなければなりません。</p>
      <p>${ti(String.raw`\sum_{n=1}^{\infty} \frac{(x-2)^n}{n\cdot 3^n}`)} を考えます。比判定法を使うと、</p>
      <div class="eq">${T(String.raw`\left|\frac{a_{n+1}}{a_n}\right| = \frac{|x-2|}{3}\cdot\frac{n}{n+1} \to \frac{|x-2|}{3}`)}</div>
      <p>これは |<i>x</i> − 2| &lt; 3 のとき 1 未満なので、<i>R</i> = ${M.IR} で、級数は (${M.IA}, ${M.IB}) で収束します。次に端点です。</p>
      <table class="data">
        <tr><td><i>x</i> = ${M.IB}</td><td>${ti(String.raw`\sum \frac{1}{n}`)}、調和級数</td><td>発散</td></tr>
        <tr><td><i>x</i> = ${M.IA}</td><td>${ti(String.raw`\sum \frac{(-1)^n}{n}`)}、交代級数</td><td>収束</td></tr>
      </table>
      <p>収束区間は [${M.IA}, ${M.IB}) です。その内側では部分和が和に落ち着き、外側では発散していきます。</p>
      `,
    cam: { target: [SC.interval, 0.55, 0], az: -8, el: 6, dist: 22 }, lit: 'intInterval', look: {}, scene: 'interval',
    fig: "[−1, 5) で収束",
  },
  {
    kicker: '10.14', title: "テイラー級数とマクローリン級数", sub: "終わりのない多項式",
    body: `      <p class="lede"><i>a</i> のまわりでの <i>f</i> の<b>テイラー級数</b>は、すべての項を残したもので、${ti(String.raw`\sum \frac{f^{(n)}(a)}{n!}(x-a)^n`)} と表される。0 のまわりでは<b>マクローリン級数</b>という。</p>
      <p>sin <i>x</i> では、0 での導関数の値は 0, 1, 0, −1 を繰り返すので、奇数次のべきだけが残る。</p>
      <div class="eq">${T(String.raw`\begin{aligned} \sin x &= x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots \\ &= \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{(2n+1)!} \end{aligned}`)}</div>
      <p>これはすべての <i>x</i> で収束する。2項で sin ${M.SIN_X} ≈ ${f(M.SIN_P2, 6)} となり、真の値 ${f(Math.sin(M.SIN_X), 6)} と比べられる。</p>
      <table class="data">
        <tr><td>e<sup><i>x</i></sup></td><td>${ti(String.raw`1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots`)}</td><td>すべての <i>x</i></td></tr>
        <tr><td>cos <i>x</i></td><td>${ti(String.raw`1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots`)}</td><td>すべての <i>x</i></td></tr>
        <tr><td>${ti(String.raw`\frac{1}{1-x}`)}</td><td>${ti(String.raw`1 + x + x^2 + x^3 + \cdots`)}</td><td>|<i>x</i>| &lt; 1</td></tr>
      </table>`,
    cam: { target: [SC.maclaurin, 0.1, 0], az: -6, el: 5, dist: 25 }, lit: 'sinP', look: {}, scene: 'maclaurin',
    fig: "sin x のマクローリン級数",
  },
  {
    kicker: '10.15', title: "関数をべき級数で表す", sub: "既知の級数から新しい級数へ",
    body: `      <p class="lede">既知の級数から新しい級数が作れる。代入する、<i>x</i> のべきをかける、項別に微分または積分する。収束半径は変わらないが、端点の扱いは変わることがある。</p>
      <p>${ti(String.raw`\frac{1}{1-u} = \sum u^n`)} で <i>u</i> = −<i>x</i>² とおくと、</p>
      <div class="eq">${T(String.raw`\frac{1}{1+x^2} = \sum_{n=0}^{\infty} (-1)^n x^{2n}, \quad |x| < 1`)}</div>
      <p>0 から積分する（arctan 0 = 0 なので、定数は 0）。</p>
      <div class="eq">${T(String.raw`\arctan x = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{2n+1}`)}</div>
      <p><i>x</i> = ½ では、3項で ½ − 1/24 + 1/160 = ${f(M.AT_P3, 4)} となる（arctan ½ = ${f(M.AT_TRUE, 4)}）。${ti(String.raw`\frac1{1-x}`)} を微分すると ${ti(String.raw`\frac{1}{(1-x)^2} = \sum_{n=1}^{\infty} n x^{n-1}`)} になる。</p>`,
    cam: { target: [SC.atan, 0.2, 0], az: -8, el: 6, dist: 18 }, lit: 'atanP', look: {}, scene: 'atan',
    fig: "等比級数から求める arctan x",
  },
];

// ---------- breakdowns: what each thing is, and its live numbers ----------
const n = (s, k) => k === 'tower' && s.full ? M.STEP.tower.max : M.count(s, k).n;
export const PLATES = {
  tower: { text: `各スラブは Σ 3(2/3)ⁿ の1項で、1つ下のスラブの3分の2の高さである。N 枚のスラブを積んだ高さが、部分和 S_N になる。`,
    facts: s => { const N = n(s, 'tower'); return [['slabs', `${N}`], ["最新のブロック", f(M.geo(N - 1), 3)], ["高さ S_N", f(M.geoS(N), 3)], ["残りの部分", f(M.GSUM - M.geoS(N), 3)]]; } },
  ceiling: { text: `部分和の極限：a/(1 − r) = 3/(1 − 2/3) = 9。スラブを1枚積むごとに、残りの隙間の3分の1が埋まるので、隙間は毎回 2/3 に縮むが、決してゼロにはならない。`,
    facts: s => [['a', `${M.GA}`], ['r', '2/3'], ['sum', `${M.GSUM}`], ["現在の差", f(M.GSUM - M.geoS(n(s, 'tower')), 3)]] },
  towerSums: { text: `同じ部分和をグラフにしたもので、S_n を n に対して描いている。部分和は増え続け、各ステップは前のステップの3分の2になり、9 に落ち着く。`,
    facts: s => { const N = n(s, 'tower'); return [['n', `${N}`], ['S_n', f(M.geoS(N), 4)]]; } },
  teleTerms: { text: `項 1/(n(n + 1)) = 1/n − 1/(n + 1)：1/2, 1/6, 1/12, …。項は十分な速さで 0 に縮むので、和は有限になる。`,
    facts: s => { const N = n(s, 'tele'); return [['n', `${N}`], ['a_n', f(M.tele(N), 4)]]; } },
  teleSums: { text: `S_n = 1 − 1/(n + 1)：どの部分和でも途中の項が打ち消し合う。n → ∞ で 1 に近づくので、級数は 1 に収束する。`,
    facts: s => { const N = n(s, 'tele'); return [['n', `${N}`], ['S_n', f(M.teleS(N), 4)], ["1 − S_n", f(1 - M.teleS(N), 4)]]; } },
  nthTerms: { text: `n/(2n + 1) → 1/2 で、0 ではない。項が 0 に近づかない級数は収束できない。これが第 n 項判定法である。`,
    facts: s => { const N = n(s, 'nth'); return [['n', `${N}`], ['a_n', f(M.nth(N), 4)], ['limit', '1/2 ≠ 0']]; } },
  nthSums: { text: `どの部分和も、前のものよりほぼ 1/2 ずつ大きくなるので、限りなく増え続ける。級数は発散する。`,
    facts: s => { const N = n(s, 'nth'); return [['n', `${N}`], ['S_n', f(M.sum(M.nth, N), 3)]]; } },
  itCurve: { text: `y = 1/(x² + 1) の 1 から b までの下の面積は arctan b − π/4 で、b → ∞ のとき π/2 − π/4 = π/4 に近づく。面積は有限なので、級数は収束する。`,
    facts: s => { const { n: N, f: fr } = M.count(s, 'integral'), b = Math.min(1 + (N - 1 + fr) * 9 / M.STEP.integral.max, 10); return [['b', f(b)], ["1 から b までの面積", f(M.itArea(b), 4)], ["1 から ∞ までの面積", `π/4 = ${f(M.IT_INT, 4)}`]]; } },
  itBars: { text: `n 番目の棒は [n − 1, n] の上にあり、高さは 1/(n² + 1) である。灰色の最初の棒は 1/2 で、青い棒 2, 3, 4, … は 1 より先ではすべて曲線の下に収まるので、和は 1/2 + π/4 より小さい。`,
    facts: s => { const N = Math.min(n(s, 'integral') + 1, 10); return [["1 から次までの棒 " + N, f(M.sum(M.itf, N), 4)], ["∞ までの和", f(M.IT_SUM, 4)], ['bound', `< ${f(M.IT_HI, 4)}`]]; } },
  harm: { text: `調和級数 1 + 1/2 + 1/3 + ⋯（p = 1）。部分和は ln n + 0.577（薄い曲線）に沿って増え、ゆっくりではあるが限りなく大きくなる。`,
    facts: s => { const N = n(s, 'pser'); return [['n', `${N}`], ['H_n', f(M.harmS(N), 3)], ["ln n + 0.577", f(Math.log(N) + M.EULER, 3)]]; } },
  basel: { text: `1 + 1/4 + 1/9 + ⋯（p = 2）。部分和は π²/6 に落ち着く。`,
    facts: s => { const N = n(s, 'pser'); return [['n', `${N}`], ['S_n', f(M.baselS(N), 4)], ['π²/6', f(M.ZETA2, 4)]]; } },
  cmpB: { text: `bₙ = 1/n²：p = 2 の p 級数なので収束する。これより小さい正の項の級数も、すべて収束する。`,
    facts: s => { const N = n(s, 'cmp'); return [['n', `${N}`], ['b_n', f(M.cmpB(N), 4)]]; } },
  cmpA: { text: `aₙ = 1/(n² + 3) は常に 1/n² より小さい。その棒は青い棒の内側に収まるので、和は π²/6 より小さく、収束する。`,
    facts: s => { const N = n(s, 'cmp'); return [['n', `${N}`], ['a_n', f(M.cmpA(N), 4)], ["a_n / b_n", f(M.cmpA(N) / M.cmpB(N), 3)]]; } },
  altSums: { text: `各ステップは次の項になる。1/2 だけ下がり、1/3 だけ上がり、1/4 だけ下がり、…と続く。各項は前の項より小さく、0 に近づくので、ジグザグは ln 2 に近づいていく。`,
    facts: s => { const N = s.err ? M.ERR_N + 1 : n(s, 'alt'); return [['n', `${N}`], ['S_n', f(M.altS(N), 4)], ["ln 2", f(M.LN2, 4)]]; } },
  altBand: { text: `S₄ = 7/12 と S₅ = 47/60 の差は b₅ = 1/5 で、和 ln 2 はこの2つの間にある。したがって S₄ の誤差は高々 1/5 である。`,
    facts: () => [['S₄', f(M.ERR_S, 4)], ['S₅', f(M.altS(M.ERR_N + 1), 4)], ["上限 b₅", f(M.ERR_BOUND, 4)], ["真の誤差", f(M.ERR_TRUE, 4)]] },
  ratTerms: { text: `aₙ = n/3ⁿ：1/3, 2/9, 3/27, … 3 のべき乗は、分子の n をすぐに圧倒する。`,
    facts: s => { const N = n(s, 'ratio'); return [['n', `${N}`], ['a_n', f(M.rat(N), 4)]]; } },
  ratQ: { text: `各点は、ある項とその前の項の比 (n + 1)/(3n) を表す。比は 1/3 に落ち着き、1 の線より下にあるので、この級数は収束する。`,
    facts: s => { const N = n(s, 'ratio'); return [['n', `${N}`], ['a_{n+1}/a_n', f(M.ratQ(N), 4)], ["極限 L", '1/3 < 1']]; } },
  absSums: { text: `符号を取り除くと、交代調和級数は調和級数になり、発散する。したがって、この収束は絶対収束ではない。`,
    facts: s => { const N = n(s, 'abs'); return [['n', `${N}`], ["Σ |a_n|", f(M.harmS(N), 3)]]; } },
  condSums: { text: `符号を付けたままなら、この級数は交代級数判定法により（ln 2 に）収束する。収束はするが絶対収束ではない。これを条件収束という。`,
    facts: s => { const N = n(s, 'abs'); return [['n', `${N}`], ["Σ a_n", f(M.altS(N), 4)], ["ln 2", f(M.LN2, 4)]]; } },
  expCurve: { text: `y = eˣ。すべての導関数は eˣ なので、0 ではどれも 1 になり、テイラー係数は 1/k! になる。`,
    facts: () => [['f(0)', '1'], ['f⁽ᵏ⁾(0)', '1'], ['e¹', f(M.TE, 4)]] },
  taylorP: { text: `eˣ の 0 のまわりのテイラー多項式。次数が1つ上がるごとに xᵏ/k! が加わり、0 での導関数がもう1つ一致するので、より広い範囲で近似が合う。`,
    facts: s => { const d = n(s, 'taylor') - 1; return [['degree', `${d}`], ['P(1)', f(M.expP(d, 1), 4)], ["e − P(1)", f(M.TE - M.expP(d, 1), 4)]]; } },
  lagBand: { text: `[0, 1] における P₃ のラグランジュの剰余の上界：M·x⁴/4!、ただし M = 3。4階導関数 eˣ はここで e < 3 以下だからである。真の誤差がこれを超えることはない。`,
    facts: s => { const x = n(s, 'lagrange') / M.STEP.lagrange.max; return [['x', f(x)], ["上限 3x⁴/24", f(M.lagBound(x), 4)], ["x = 1 で", f(M.LAG_B, 4)]]; } },
  lagErr: { text: `真の誤差 eˣ − P₃(x) を拡大したもの。0 から始まり、0 の近くでは x⁴/24 のように増え、x = 1 では e − 8/3 で、上界よりずっと小さい。`,
    facts: s => { const x = n(s, 'lagrange') / M.STEP.lagrange.max; return [['x', f(x)], ["eˣ − P₃(x)", f(M.lagErr(x), 4)], ['bound', f(M.lagBound(x), 4)]]; } },
  intF: { text: `区間の内側では、級数の和は −ln(1 − (x − 2)/3) = ln(3/(5 − x)) になる。−1 より左の薄い部分は、級数がもう届かない場所での関数である。`,
    facts: () => [["x = −1 のとき", f(M.intF(-1), 4)], ["x = 2 のとき", '0'], ["x = 5 のとき", 'undefined']] },
  intSums: { text: `N 項までの部分和。(−1, 5) の内側では、項を足すほど和に近づく。外側では |x − 2|/3 > 1 で項が大きくなるため、部分和はますます大きく振れる。`,
    facts: s => { const N = n(s, 'interval'); return [['N', `${N}`], ["x = 4 のとき", f(M.intP(N, 4), 4)], ["x = 4 のときの和", f(M.intF(4), 4)], ["x = 6 のとき", f(M.intP(N, 6), 1)]]; } },
  intInterval: { text: `中心 2、半径 3（比判定法による）。端点 −1 では交代調和級数になり（収束、黒丸）、端点 5 では調和級数になる（発散、白丸）。`,
    facts: () => [['centre', `${M.IC}`], ['radius', `${M.IR}`], ['interval', `[${M.IA}, ${M.IB})`]] },
  sinCurve: { text: `y = sin x。導関数は sin, cos, −sin, −cos と循環するので、0 での値は 0, 1, 0, −1 を繰り返す。`,
    facts: () => [["sin 0", '0'], ["0 での導関数", '0, 1, 0, −1, …']] },
  sinP: { text: `sin x のマクローリン多項式は、奇数次の項だけで符号が交互に変わる。項が増えるたびに近似が広がり、完全な級数はすべての x で sin x に等しい。`,
    facts: s => { const k = n(s, 'maclaurin'); return [['terms', `${k}`], ['degree', `${2 * k - 1}`], ['P(3)', f(M.sinP(k, 3), 4)], ["sin 3", f(Math.sin(3), 4)]]; } },
  atanGeo: { text: `1 − x² + x⁴ − ⋯：公比 −x² の等比級数。|x| < 1 のときだけ 1/(1 + x²) に等しく、外側では項が大きくなる。`,
    facts: s => { const k = n(s, 'atan'); return [['terms', `${k}`], ["x = 0.5 のとき", f(M.geoP(k, 0.5), 4)], ['1/(1 + 0.25)', f(0.8, 4)]]; } },
  atanP: { text: `x − x³/3 + x⁵/5 − ⋯ は、等比級数を 0 から項別に積分したもの。−1 ≤ x ≤ 1 で arctan x に等しい。積分によって両端点で成り立つようになった。`,
    facts: s => { const k = n(s, 'atan'); return [['terms', `${k}`], ["x = 0.5 のとき", f(M.atanP(k, 0.5), 4)], ["arctan 0.5", f(M.AT_TRUE, 4)]]; } },
};
