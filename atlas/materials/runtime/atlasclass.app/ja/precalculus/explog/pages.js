// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => (x < 0 ? '−' : '') + +Math.abs(x).toFixed(n);     // trailing zeros dropped
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const tr = (head, xs, fn) => `<tr><th>${head}</th>${xs.map(x => `<td>${fn(x)}</td>`).join('')}</tr>`;

const [k2, k5] = M.SEQ_K, [j1, j4] = M.GEO_K;
const ln = Math.log, L = M.LIN6, X = M.EXP6;

export const PAGES = [
  {
    kicker: "第2章", title: "指数関数と対数関数", sub: "掛け算で増えていく",
    body: `
      <p class="lede">量の中には、一歩ごとに同じ数を足して増えるものがあります。一方、同じ倍率を<b>掛けて</b>増えるものもあります。後者は最初はゆっくりですが、やがてどんな直線も追い抜きます。</p>
      <p>青い曲線は ${tex.inline("y = 2^x")} です。右へ1進むごとに高さが2倍になり、<i>x</i> = −2 での ${g(M.exp2(-2))} から <i>x</i> = 3 での ${M.exp2(3)} まで増えます。赤い曲線はそれを元に戻します。${tex.inline(String.raw`y = \log_2 x`)} は「2の何乗が <i>x</i> になるか」を問うので、${M.exp2(3)} を 3 に戻します。</p>
      <div class="eq">${tex(String.raw`2^3 = 8 \iff \log_2 8 = 3`)}</div>
      <p>2つの曲線は破線 ${tex.inline("y = x")} に関して互いの鏡像です。一方の点 (<i>x</i>, 2<sup><i>x</i></sup>) は、もう一方では (2<sup><i>x</i></sup>, <i>x</i>) になります。</p>
      <p>この章では、数列から指数関数とそのモデルへ進み、合成関数と逆関数を経て、対数、それが解く方程式、そして指数的なデータを直線にする片対数グラフまでを扱います。AP Precalculus の Unit 2 にあたります。</p>`,
    cam: cam('open', 17, { az: -10, el: 5, dx: 0.4 }), lit: 'openPair', look: {}, scene: 'open',
    fig: "2ˣ と log₂ x の鏡像",
  },
  {
    kicker: '2.1', title: "等差数列と等比数列", sub: "足すか、掛けるか",
    body: `
      <p class="lede"><b>数列</b>とは、入力が整数 <i>n</i> である関数です。<b>等差</b>数列では各項が同じ<b>公差</b> <i>d</i> ずつ増え、<b>等比</b>数列では各項が同じ<b>公比</b> <i>r</i> ずつ掛けられていきます。</p>
      <div class="eq">${tex(String.raw`a_n = a_0 + dn \qquad\qquad g_n = g_0\, r^n`)}</div>
      <p>青い点は ${tex.inline(`a_n = ${M.A0} + ${M.D}n`)}、赤い点は ${tex.inline(`g_n = ${M.G0}(${M.R})^n`)} です。どちらも ${M.A0} から始まります。等差数列は一歩ごとに ${M.D} ずつ上がり、等比数列は一歩ごとに上がり幅が大きくなって、<i>n</i> = ${M.NSEQ} で追い抜きます。</p>
      <table class="data">
        ${tr("<i>n</i>", [...Array(M.NSEQ + 1).keys()], n => n)}
        ${tr("<i>a<sub>n</sub></i>", [...Array(M.NSEQ + 1).keys()], n => M.arith(n))}
        ${tr("<i>g<sub>n</sub></i>", [...Array(M.NSEQ + 1).keys()], n => g(M.geom(n), 2))}
      </table>
      <p>わかっている項なら、どれでも出発点にできます：${tex.inline("a_n = a_k + d(n - k)")} と ${tex.inline("g_n = g_k\\, r^{\\,n-k}")}。<b>例。</b>${tex.inline(`a_${k2} = ${M.arith(k2)}`)} かつ ${tex.inline(`a_${k5} = ${M.arith(k5)}`)} なら、公差は ${tex.inline(String.raw`d = \frac{${M.arith(k5)} - ${M.arith(k2)}}{${k5} - ${k2}} = ${M.D}`)} です。${tex.inline(`g_${j1} = ${M.geom(j1)}`)} かつ ${tex.inline(`g_${j4} = ${g(M.geom(j4))}`)} なら ${tex.inline(`r^${j4 - j1} = ${g(M.geom(j4) / M.geom(j1))}`)} なので、<i>r</i> = ${M.R} です。</p>
      <p>同じ2つのパターンを、整数の歩みではなくすべての実数の入力に広げたものが、1次関数と指数関数です。</p>`,
    cam: cam('seq', 14.5, { az: -8 }), lit: 'seqStep', look: {}, scene: 'seq',
    fig: "3を足すか、1.5を掛ける",
  },
  {
    kicker: '2.2', title: "線形の変化と指数的な変化", sub: "入力が等しく増えると、出力は等しい差か等しい比で変わる",
    body: `
      <p class="lede">長さの等しい入力区間では、<b>線形</b>関数は等しい<b>差</b>で変化し、<b>指数</b>関数は等しい<b>比</b>で変化します。線形の変化は足し算的、指数的な変化は掛け算的です。</p>
      <p>窓 [<i>x</i>, <i>x</i> + ${M.DX}] を両方の曲線に沿ってスライドさせてみましょう。${tex.inline(`f(x) = ${M.A0} + ${M.D}x`)} では増加量はいつも ${M.D} です。${tex.inline(`g(x) = ${M.G0}(${M.R})^x`)} では増加量は大きくなりますが、2つの高さの比はいつも ${M.R} です：</p>
      <div class="eq">${tex(String.raw`\begin{gathered} f(x + 1) - f(x) = ${M.D} \\ \frac{g(x + 1)}{g(x)} = ${M.R} \end{gathered}`)}</div>
      <p>どの形も同じことを表しています。${tex.inline("f(x) = b + mx")} は <i>b</i> から始まり、1単位ごとに <i>m</i> を足します。${tex.inline("g(x) = a r^x")} は <i>a</i> から始まり、1単位ごとに <i>r</i> を掛けます。等差数列は整数上の1次関数、等比数列は整数上の指数関数です。</p>
      <p>長さ2の区間では、1次関数は ${2 * M.D}（${M.D} の2倍）を足し、指数関数は ${tex.inline(`${M.R}^2 = ${g(M.R ** 2)}`)} を掛けます。2点が与えられたとき、1次のモデルは ${tex.inline('f(x) = y_i + m(x - x_i)')}、指数のモデルは ${tex.inline("g(x) = y_i\\, r^{\\,x - x_i}")} です。</p>`,
    cam: cam('lin', 14.5, { az: 8 }), lit: 'linWin', look: {}, scene: 'lin',
    fig: "差は3、比は1.5",
  },
  {
    kicker: '2.3', title: "指数関数", sub: "a·bˣ と、b が決めるもの",
    body: `
      <p class="lede"><b>指数関数</b>は ${tex.inline("f(x) = a b^x")} の形をしていて、初期値は <i>a</i> ≠ 0、底は <i>b</i> &gt; 0 かつ <i>b</i> ≠ 1 です。グラフは (0, <i>a</i>) を通ります。</p>
      <p>赤い曲線は ${tex.inline("y = b^x")} で、<i>b</i> を 2 から 1 を通って ${tex.inline(String.raw`\tfrac{1}{2}`)} まで動かし、また戻します。<i>a</i> &gt; 0 のとき：</p>
      <ul class="rules">
        <li><i>b</i> &gt; 1：<b>指数的増加</b>で、つねに増加します。${tex.inline(String.raw`f(x) \to \infty`)}（${tex.inline(String.raw`x \to \infty`)} のとき）、${tex.inline(String.raw`f(x) \to 0`)}（${tex.inline(String.raw`x \to -\infty`)} のとき）。</li>
        <li>0 &lt; <i>b</i> &lt; 1：<b>指数的減衰</b>で、つねに減少します。端での振る舞いは逆になります。</li>
        <li>定義域：すべての実数。値域：<i>y</i> &gt; 0。直線 <i>y</i> = 0 は水平漸近線です。</li>
        <li>つねに下に凸で、極値も変曲点もありません。</li>
      </ul>
      <p><i>b</i> = 1 のとき曲線は平らな直線 <i>y</i> = 1 になるので、1 は底から除かれます。<i>a</i> &lt; 0 ならグラフは軸の下側に反転し、凹凸も逆になります。</p>
      <p><b>例。</b>${tex.inline(`f(x) = ${M.EX3.a}\\left(\\tfrac{1}{2}\\right)^x`)} は ${M.EX3.a} から始まり、1単位ごとに半分になります：${tex.inline(`f(${M.EX3.x}) = ${M.EX3.a} \\cdot \\tfrac{1}{4} = ${g(M.EX3.a * M.EX3.b ** M.EX3.x)}`)}。<i>x</i> が大きくなると 0 に近づきますが、0 には届きません。</p>`,
    cam: cam('exp', 14, { az: -8 }), lit: 'expLive', look: {}, scene: 'exp',
    fig: "b を 1 の前後で動かしたときの bˣ",
  },
  {
    kicker: '2.4', title: "指数関数の変形", sub: "平行移動は拡大でもある",
    body: `
      <p class="lede">指数法則を使うと、指数関数を同じ意味の別の形に書き直せます。そして、形ごとにグラフについてわかることが違います。</p>
      <table class="data">
        <tr><th>積</th><td>${tex.inline("b^m b^n = b^{m+n}")}</td></tr>
        <tr><th>累乗</th><td>${tex.inline("(b^m)^n = b^{mn}")}</td></tr>
        <tr><th>負の指数</th><td>${tex.inline(String.raw`b^{-n} = \dfrac{1}{b^n}`)}</td></tr>
        <tr><th>有理数の指数</th><td>${tex.inline(String.raw`b^{1/k} = \sqrt[k]{b}`)}</td></tr>
      </table>
      <p>積の法則より ${tex.inline("2^{x+k} = 2^k \\cdot 2^x")} です。つまり、${tex.inline("y = 2^x")} を左へ <i>k</i> だけ動かした曲線（青）は、縦方向に ${tex.inline('2^k')} 倍に拡大した曲線（赤）とまったく同じです。図では <i>k</i> を 0 から 2 まで動かします。点 (${M.X4}, ${2 ** M.X4}) は左へ (${M.X4} − <i>k</i>, ${2 ** M.X4}) まで動き、上へ (${M.X4}, ${tex.inline('2^{1+k}')}) まで上がって、どちらも赤い曲線に着きます。</p>
      <div class="eq">${tex(String.raw`2^{x+${M.SHIFT4}} = 2^${M.SHIFT4} \cdot 2^x = ${2 ** M.SHIFT4} \cdot 2^x`)}</div>
      <p>指数関数の水平方向の平行移動は、つねに垂直方向の拡大になります。ほかの法則からもわかることがあります：${tex.inline(String.raw`\left(\tfrac{1}{2}\right)^x = 2^{-x}`)} は ${tex.inline('2^x')} を <i>y</i> 軸で折り返したもので、${tex.inline("8^{x/3} = (8^{1/3})^x = 2^x")} です。指数関数はどれも、1以外の任意の正の数を底にして書けます。自然な底 <i>e</i> ≈ ${f(Math.E, 4)} も含まれます。</p>`,
    cam: cam('shift', 14, { az: 8 }), lit: 'shiftMoves', look: {}, scene: 'shift',
    fig: "左へ k、または上へ 2ᵏ 倍",
  },
  {
    kicker: '2.5', title: "指数モデル", sub: "一定の割合での変化",
    body: `
      <p class="lede">指数モデルは、同じ時間のあいだに同じ<b>割合</b>で変化する量に当てはまります。個体数、投資、放射性試料などです。</p>
      <p>炭素14の<b>半減期</b>は ${M.HALF.toLocaleString('en-US')} 年です。${M.HALF.toLocaleString('en-US')} 年ごとに、残っている量の半分が崩壊します。<i>t</i> を年として、残っている割合（%）は</p>
      <div class="eq">${tex(String.raw`C(t) = ${M.C0}\left(\tfrac{1}{2}\right)^{t/${M.HALF}}`)}</div>
      <p>1単位あたりに書き直すと、年ごとの係数は ${tex.inline(String.raw`\left(\tfrac{1}{2}\right)^{1/${M.HALF}} \approx ${f(0.5 ** (1 / M.HALF), 6)}`)} です。${M.LEFT5}% が残っている試料は約 ${Math.round(M.AGE5).toLocaleString('en-US')} 年前のもので、半減期1回分と2回分のあいだにあります（<i>t</i> の求め方は 2.13 で扱います）。</p>
      <p>場面に応じて、ほかの形も使います。</p>
      <ul class="rules">
        <li><b>百分率の変化率</b> <i>r</i>：${tex.inline("f(t) = a(1 + r)^t")}（増加）または ${tex.inline("a(1 - r)^t")}（減少）。</li>
        <li><b>複利</b>（年 <i>n</i> 回）：$${M.P5.toLocaleString('en-US')} を月利 ${M.RATE5 * 100}% で ${M.YRS5} 年預けると ${tex.inline(String.raw`${M.P5}\left(1 + \tfrac{${M.RATE5}}{${M.NPER5}}\right)^{${M.NPER5 * M.YRS5}} \approx ${f(M.MONTHLY5)}`)}、連続複利なら ${tex.inline(String.raw`${M.P5}e^{${M.RATE5}(${M.YRS5})} \approx ${f(M.CONT5)}`)} です。</li>
        <li><b>2点</b>でモデル ${tex.inline("y = y_i\\, b^{\\,x - x_i}")} が決まります。人口 ${M.TWO5[0][1].toLocaleString('en-US')} の架空の町が ${M.TWO5[1][0]} 年で ${M.TWO5[1][1].toLocaleString('en-US')} に達するなら ${tex.inline(String.raw`b = \left(\tfrac{${M.TWO5[1][1]}}{${M.TWO5[0][1]}}\right)^{1/${M.TWO5[1][0]}} \approx ${f(M.B5, 4)}`)} で、年 ${f((M.B5 - 1) * 100)}% の増加です。</li>
        <li><b>データ</b>：電卓の指数回帰を使うと、散布図にもっともよく当てはまる <i>a</i> と <i>b</i> が求まります。</li>
      </ul>
      <p>モデルの良さは前提しだいです。データの範囲の外では合わなくなったり、食料や空間のような現実の限界に達すると合わなくなったりします。</p>`,
    cam: cam('decay', 17, { az: -8 }), lit: 'decayHalves', look: {}, scene: 'decay',
    fig: "炭素14、5730年ごとに半分",
  },
  {
    kicker: '2.6', title: "モデルの選び方：残差", sub: "モデルが捉えきれなかったもの",
    body: `
      <p class="lede"><b>残差</b>とは、実際の値からモデルの予測値を引いたものです。<b>残差プロット</b>にパターンが見られないとき、そのモデルは適切です。</p>
      <div class="eq">${tex(String.raw`\text{residual} = y - \hat y`)}</div>
      <p>個数は架空のものです。細菌の培養液を1時間ごとに数えました。これに2つのモデルを当てはめます。最小二乗直線 ${tex.inline(`\\hat y = ${f(L.a)} + ${f(L.b)}x`)}（青）と、指数関数 ${tex.inline(`\\hat y = ${f(X.a)}(${f(X.b, 3)})^x`)}（赤）です。</p>
      <table class="data">
        ${tr('hour', M.HOURS, x => x)}
        ${tr('count', M.COUNTS, y => y)}
        ${tr("直線の残差", M.RES_LIN, r => f(r, 0))}
        ${tr("指数モデルの残差", M.RES_EXP, r => f(r, 0))}
      </table>
      <p>直線の残差は、正、負、そしてまた正と並び、U字形になります。直線では追えない曲がりのしるしです。指数関数の残差は 0 の上下にパターンなく散らばるので、指数モデルのほうが良い選択です。</p>
      <p>符号はそのまま読めます。残差が正なら、そこでモデルは<b>過小評価</b>しており、負なら<b>過大評価</b>しています。3時間目では、直線の予測は ${f(M.linHat(3), 0)}、実際は ${M.COUNTS[3]} で、${f(-M.RES_LIN[3], 0)} の過大評価です。</p>`,
    cam: cam('resid', 16.5, { az: 6, dy: 0.7 }), lit: 'residPlotExp', look: {}, scene: 'resid',
    fig: "2つのモデルと2つの残差プロット",
  },
  {
    kicker: '2.7', title: "関数の合成", sub: "ある関数の出力が、次の関数の入力になる",
    body: `
      <p class="lede"><b>合成関数</b> ${tex.inline('f(g(x))')}（${tex.inline(String.raw`(f \circ g)(x)`)} とも書きます）は、まず <i>g</i> を、次にその結果に <i>f</i> を適用します。</p>
      <p>ここでは ${tex.inline("g(x) = x - 1")}、${tex.inline("f(x) = 2^x")} です。点をたどって下へ進みましょう。まず上の直線上の <i>x</i>、次に <i>g</i>(<i>x</i>)（1小さい値）、そしてそのべき乗として 2 のその乗です。</p>
      <div class="eq">${tex(String.raw`x = ${M.X7} \;\xrightarrow{\;g\;}\; ${M.g7(M.X7)} \;\xrightarrow{\;f\;}\; 2^{${M.g7(M.X7)}} = ${M.f7(M.g7(M.X7))}`)}</div>
      <p>したがって ${tex.inline("f(g(x)) = 2^{x-1}")} です。順序を逆にすると別の関数になります：${tex.inline("g(f(x)) = 2^x - 1")}、そして ${tex.inline(`g(f(${M.X7})) = ${M.g7(M.f7(M.X7))}`)} であって、${M.f7(M.g7(M.X7))} ではありません。一般には ${tex.inline(String.raw`f(g(x)) \ne g(f(x))`)} です。</p>
      <ul class="rules">
        <li>${tex.inline('f(g(x))')} の定義域は、<i>g</i> の入力のうち、出力が <i>f</i> の定義域に入るものです。</li>
        <li><b>恒等関数</b> ${tex.inline("I(x) = x")} は何も変えません：${tex.inline('f(I(x)) = I(f(x)) = f(x)')}。</li>
        <li>変換は合成です。${tex.inline('f(x - 1)')} は、<i>f</i> に入力の加法的なずらしを合成したもの、${tex.inline('3f(x)')} は <i>f</i> のあとに 3 倍を合成したものです。</li>
        <li>関数を<b>分解</b>すると、合成する部品が見つかります。${tex.inline("h(x) = (x^2 + 1)^3")} は、${tex.inline("g(x) = x^2 + 1")} と ${tex.inline("f(x) = x^3")} による ${tex.inline('f(g(x))')} です。</li>
      </ul>
      <p>合成は表やグラフからも読み取れます。<i>g</i>(<i>x</i>) を求め、その値を <i>f</i> の入力として探します。</p>`,
    cam: cam('comp', 16, { az: -6, dx: -0.2 }), lit: 'compF', look: {}, scene: 'comp',
    fig: "x、次に x − 1、そしてそのべき乗として 2",
  },
  {
    kicker: '2.8', title: "逆関数", sub: "関数を元に戻す",
    body: `
      <p class="lede">関数の<b>逆関数</b> ${tex.inline('f^{-1}')} は、その関数を逆向きにたどります。${tex.inline("f(a) = b")} ならば ${tex.inline("f^{-1}(b) = a")} で、${tex.inline("f^{-1}(f(x)) = f(f^{-1}(x)) = x")} です。</p>
      <p>入力と出力を入れ替えると、グラフは ${tex.inline("y = x")} に関して折り返されます。<i>f</i> 上の点 (<i>a</i>, <i>b</i>) は、${tex.inline('f^{-1}')} 上の点 (<i>b</i>, <i>a</i>) になります。<i>f</i> の定義域は ${tex.inline('f^{-1}')} の値域になり、値域は定義域になります。</p>
      <p>逆関数が存在するのは、<i>f</i> が<b>1対1</b>、つまりどの出力もただ1つの入力から出てくるときだけです。青い直線 ${tex.inline("y = c")} は放物線 ${tex.inline("y = x^2")} 全体と ${tex.inline(String.raw`x = \pm\sqrt{c}`)} の2点で交わるので、${tex.inline('x^2')} はすべての実数上では逆関数をもちません。<b>定義域を制限</b>して <i>x</i> ≥ 0 にすると、1対1になる半分が残り、そこでの逆関数は ${tex.inline(String.raw`f^{-1}(x) = \sqrt{x}`)}（赤）です。</p>
      <p><b>逆関数の求め方。</b>${tex.inline(`y = ${M.LIN8.m}x - ${-M.LIN8.b}`)} と書き、<i>x</i> と <i>y</i> を入れ替えて、<i>y</i> について解きます：</p>
      <div class="eq">${tex(String.raw`x = ${M.LIN8.m}y - ${-M.LIN8.b} \implies f^{-1}(x) = \frac{x + ${-M.LIN8.b}}{${M.LIN8.m}}`)}</div>
      <p>確かめ：${tex.inline(`f(${M.LIN8.x}) = ${M.LIN8.m * M.LIN8.x + M.LIN8.b}`)} と ${tex.inline(String.raw`f^{-1}(${M.LIN8.m * M.LIN8.x + M.LIN8.b}) = \frac{${M.LIN8.m * M.LIN8.x + M.LIN8.b} + ${-M.LIN8.b}}{${M.LIN8.m}} = ${M.LIN8.x}`)}。逆関数は、<i>f</i> の手順を逆の順序で1つずつ戻します：${-M.LIN8.b} を足し、次に ${M.LIN8.m} で割ります。</p>`,
    cam: cam('inv', 15, { az: 8 }), lit: 'invMirror', look: {}, scene: 'inv',
    fig: "x ≥ 0 での x² と、その鏡像 √x",
  },
  {
    kicker: '2.9', title: "対数の式", sub: "求めたいのは、指数",
    body: `
      <p class="lede"><b>対数</b> ${tex.inline(String.raw`\log_b c`)} は、<i>b</i> &gt; 0、<i>b</i> ≠ 1、<i>c</i> &gt; 0 のとき、底 <i>b</i> を <i>c</i> にする指数 <i>a</i> です：</p>
      <div class="eq">${tex(String.raw`\log_b c = a \iff b^a = c`)}</div>
      <table class="data">
        <tr><th>式</th>${M.EX9.map(([b, c]) => `<td>${tex.inline(String.raw`\log_{${b}} ${c < 1 && c > 0 ? String.raw`\tfrac{1}{${1 / c}}` : c}`)}</td>`).join('')}</tr>
        <tr><th>理由</th>${M.EX9.map(([b, c]) => { const a = Math.round(Math.log(c) / Math.log(b)); return `<td>${tex.inline(`${b}^{${a}} = ${c < 1 && c > 0 ? String.raw`\tfrac{1}{${1 / c}}` : c}`)}</td>`; }).join('')}</tr>
        <tr><th>値</th>${M.EX9.map(([b, c]) => `<td>${g(Math.round(Math.log(c) / Math.log(b)))}</td>`).join('')}</tr>
      </table>
      <p>2つの底には専用の名前があります。底が 10 の<b>常用対数</b> ${tex.inline(String.raw`\log x`)} と、底が <i>e</i> の<b>自然対数</b> ${tex.inline(String.raw`\ln x`)} です。つねに ${tex.inline(String.raw`\log_b 1 = 0`)} と ${tex.inline(String.raw`\log_b b = 1`)} が成り立ちます。</p>
      <p>図は、値 ${tex.inline("c = 10^u")} を<b>対数目盛</b>（赤）に並べ、その下に指数 ${tex.inline(String.raw`u = \log_{10} c`)}（青）を置いています。目盛上で長さが等しいことは、比が等しいことを表します。1から10、10から100、100から1000は、同じ距離です。こうして、大きさのまるで違う値が1本の線に収まります。</p>
      <p>見積もりは、近くのべき乗から立てます。${M.EST9} は 10 と 100 のあいだなので、${tex.inline(String.raw`\log_{10} ${M.EST9}`)} は 1 と 2 のあいだで、実際は ${f(Math.log10(M.EST9), 3)} です。</p>`,
    cam: cam('scale', 16.5, { az: -6, dx: 0.2 }), lit: 'scaleMark', look: {}, scene: 'scale',
    fig: "対数目盛上の指数",
  },
  {
    kicker: '2.10', title: "指数関数の逆関数", sub: "対数は bˣ を元に戻す",
    body: `
      <p class="lede">${tex.inline("f(x) = b^x")} は1対1なので逆関数をもち、その逆関数が対数 ${tex.inline(String.raw`f^{-1}(x) = \log_b x`)} です。</p>
      <p>${tex.inline("y = 2^x")} の表のすべての行を入れ替えると、${tex.inline(String.raw`y = \log_2 x`)} の表になります。図の赤い点はまさにそれをしています。それぞれの (<i>x</i>, 2<sup><i>x</i></sup>) が ${tex.inline("y = x")} を越えて (2<sup><i>x</i></sup>, <i>x</i>) へ飛んでいきます。</p>
      <table class="data">
        ${tr("<i>x</i>", M.XS10, x => g(x))}
        ${tr("2<sup><i>x</i></sup>", M.XS10, x => g(2 ** x))}
      </table>
      <table class="data">
        ${tr("<i>x</i>", M.XS10, x => g(2 ** x))}
        ${tr("log<sub>2</sub> <i>x</i>", M.XS10, x => g(x))}
      </table>
      <p>こうして、2つの関数は特徴を入れ替えます。${tex.inline('b^x')} は定義域がすべての実数、値域が <i>y</i> &gt; 0 で、水平漸近線 <i>y</i> = 0 をもちます。${tex.inline(String.raw`\log_b x`)} は定義域が <i>x</i> &gt; 0、値域がすべての実数で、垂直漸近線 <i>x</i> = 0 をもちます。どちらも相手を元に戻します：</p>
      <div class="eq">${tex(String.raw`\log_b\left(b^x\right) = x \quad\text{for all } x, \qquad b^{\log_b x} = x \quad\text{for } x > 0`)}</div>
      <p>底が <i>e</i> のとき、${tex.inline('e^x')} と ${tex.inline(String.raw`\ln x`)} は互いに逆関数です：${tex.inline(String.raw`\ln e^{${M.XS10.at(-1)}} = ${M.XS10.at(-1)}`)}、そして ${tex.inline(String.raw`e^{\ln ${M.EST9}} = ${M.EST9}`)}。</p>`,
    cam: cam('swap', 16, { az: 8, dx: 0.4 }), lit: 'swapPts', look: {}, scene: 'swap',
    fig: "2ˣ の各行を入れ替える",
  },
  {
    kicker: '2.11', title: "対数関数", sub: "入力を掛けると、出力に足される",
    body: `
      <p class="lede"><b>対数関数</b>は ${tex.inline(String.raw`f(x) = a \log_b x`)} の形をしていて、<i>a</i> ≠ 0、<i>b</i> &gt; 0、<i>b</i> ≠ 1 です。掛け算的な変化を足し算的な変化に変えます。</p>
      <p>${tex.inline(String.raw`y = \log_2 x`)} では、入力が2倍になるたびに出力が1ずつ増えます。青い階段は (1, 0) から (2, 1)、(4, 2)、(8, 3)、(16, 4) へと進みます。<b>比</b>が同じ入力区間では、出力は同じ<b>差</b>だけ変化します。これは指数関数のちょうど逆です。</p>
      <table class="data">
        ${tr("<i>x</i>", M.DOUBLES, x => x)}
        ${tr("log<sub>2</sub> <i>x</i>", M.DOUBLES, x => Math.log2(x))}
      </table>
      <p><i>a</i> &gt; 0 かつ <i>b</i> &gt; 1 のとき：</p>
      <ul class="rules">
        <li>定義域は <i>x</i> &gt; 0、値域はすべての実数で、<i>x</i> 切片は (1, 0) です。</li>
        <li><i>y</i> 軸は垂直漸近線です：${tex.inline(String.raw`x \to 0^+`)} のとき ${tex.inline(String.raw`\log_b x \to -\infty`)}。</li>
        <li>つねに増加し、つねに上に凸です。${tex.inline(String.raw`x \to \infty`)} のとき ${tex.inline(String.raw`\log_b x \to \infty`)} ですが、<i>x</i> のどんな正のべきよりもゆっくりです。</li>
        <li>極値も変曲点もありません。0 &lt; <i>b</i> &lt; 1 ならつねに減少します（そして下に凸です）。</li>
      </ul>
      <p>ゆっくりであることが特徴です。入力が2倍になるたびに出力は1上がるので、${tex.inline(String.raw`\log_2 x`)} が 10 に達するのは <i>x</i> = ${2 ** 10} のときだけです。</p>`,
    cam: cam('log', 17.5, { az: -8, dx: 0.2 }), lit: 'logSteps', look: {}, scene: 'log',
    fig: "x を2倍にすると、y に1足される",
  },
  {
    kicker: '2.12', title: "対数の変形", sub: "拡大は平行移動でもある",
    body: `
      <p class="lede">対数は指数なので、指数法則にはそれぞれ対数の対応する法則があります。</p>
      <table class="data">
        <tr><th>積</th><td>${tex.inline(String.raw`\log_b(xy) = \log_b x + \log_b y`)}</td></tr>
        <tr><th>商</th><td>${tex.inline(String.raw`\log_b \dfrac{x}{y} = \log_b x - \log_b y`)}</td></tr>
        <tr><th>累乗</th><td>${tex.inline(String.raw`\log_b x^n = n \log_b x`)}</td></tr>
        <tr><th>底の変換</th><td>${tex.inline(String.raw`\log_b x = \dfrac{\log_a x}{\log_a b}`)}</td></tr>
      </table>
      <p>積の法則より ${tex.inline(String.raw`\log_2(kx) = \log_2 k + \log_2 x`)} です。${tex.inline(String.raw`y = \log_2 x`)} を <i>y</i> 軸に向けて 1/<i>k</i> 倍に縮めた曲線（青）は、${tex.inline(String.raw`\log_2 k`)} だけ持ち上げた曲線（赤）と同じです。<i>k</i> を 1 から 4 まで動かすと、点 (${M.X12}, 1) は (${M.X12}/<i>k</i>, 1) へと内側に動き、(${M.X12}, 1 + ${tex.inline(String.raw`\log_2 k`)}) へと上がって、どちらも赤い曲線に着きます。</p>
      <p>つまり、対数の水平方向の拡大は垂直方向の平行移動になります。2.4 の対応するものです。累乗の法則により、${tex.inline(String.raw`\log_b x^n`)} は <i>n</i> 倍の垂直方向の拡大、${tex.inline(String.raw`\log_b \tfrac{1}{x} = -\log_b x`)} は <i>x</i> 軸に関する折り返しになります。</p>
      <p><b>例。</b>${tex.inline(String.raw`\log_2 ${M.EX12.a * M.EX12.b} = \log_2 ${M.EX12.a} + \log_2 ${M.EX12.b} \approx 3 + ${f(Math.log2(M.EX12.b), 4)} = ${f(Math.log2(M.EX12.a * M.EX12.b), 4)}`)}；${tex.inline(String.raw`\log_2 ${M.EX12.q[0]} - \log_2 ${M.EX12.q[1]} = \log_2 ${M.EX12.q[0] / M.EX12.q[1]} = ${Math.log2(M.EX12.q[0] / M.EX12.q[1])}`)}；そして底の変換により ${tex.inline(String.raw`\log_${M.EX12.cb[0]} ${M.EX12.cb[1]} = \dfrac{\ln ${M.EX12.cb[1]}}{\ln ${M.EX12.cb[0]}} \approx ${f(ln(M.EX12.cb[1]) / ln(M.EX12.cb[0]), 4)}`)}。どの対数関数も、${tex.inline(String.raw`\ln x`)} の定数倍です。</p>`,
    cam: cam('lshift', 14, { az: 8 }), lit: 'lshiftMoves', look: {}, scene: 'lshift',
    fig: "1/k に縮める、または log₂ k だけ上げる",
  },
  {
    kicker: '2.13', title: "指数方程式・対数方程式と不等式", sub: "元に戻して、確かめる",
    body: `
      <p class="lede">指数方程式を解くには、べきを単独にして対数をとります。対数方程式を解くには、対数を単独にして指数にします。逆関数が関数を元に戻します。</p>
      <p>図は、すべての水準 <i>c</i> について ${tex.inline(`${M.A13} \\cdot 2^x = c`)} を一度に解きます。曲線は青い直線と ${tex.inline(String.raw`x = \log_2 \tfrac{c}{3}`)} で交わります。${tex.inline(`c = ${M.LEVEL13}`)} のとき：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${M.A13} \cdot 2^x &= ${M.LEVEL13} \\ 2^x &= ${M.LEVEL13 / M.A13} \\ x &= \log_2 ${M.LEVEL13 / M.A13} = ${M.solve13(M.LEVEL13)} \end{aligned}`)}</div>
      <p><b>不等式</b> ${tex.inline(`${M.A13} \\cdot 2^x > ${M.LEVEL13}`)} は向きだけ考えれば足ります。${tex.inline('2^x')} は増加関数なので、<i>x</i> &gt; ${M.solve13(M.LEVEL13)} で成り立ちます。軸の赤い部分です。減少関数（底が 0 と 1 のあいだ）では不等号の向きが逆になります。</p>
      <p><b>底が <i>e</i> のとき。</b>${tex.inline(`${M.EX13.a}e^{${M.EX13.k}t} = ${M.EX13.y}`)} から ${tex.inline(`e^{${M.EX13.k}t} = ${M.EX13.y / M.EX13.a}`)} となり、${tex.inline(String.raw`t = \frac{\ln ${M.EX13.y / M.EX13.a}}{${M.EX13.k}} \approx ${f(ln(M.EX13.y / M.EX13.a) / M.EX13.k, 3)}`)} です。</p>
      <p><b>対数方程式。</b>${tex.inline(String.raw`\log_2 x + \log_2(x - 2) = 3`)} をまとめると ${tex.inline(String.raw`\log_2\big(x(x - 2)\big) = 3`)} となり、${tex.inline("x^2 - 2x = 8")} から <i>x</i> = 4 または <i>x</i> = −2 です。しかし −2 は ${tex.inline(String.raw`\log_2 x`)} の定義域の外なので、<b>不適解</b>です。解は <i>x</i> = 4 だけです。解は必ず元の方程式で確かめましょう。</p>
      <p>同じ手順で逆関数も求められます：${tex.inline(`y = ${M.A13} \\cdot 2^x`)} の逆関数は ${tex.inline(String.raw`f^{-1}(x) = \log_2 \tfrac{x}{3}`)} です。</p>`,
    cam: cam('solve', 14.5, { az: -8 }), lit: 'solveRoot', look: {}, scene: 'solve',
    fig: "3 · 2ˣ が各水準と交わる場所",
  },
  {
    kicker: '2.14', title: "対数モデル", sub: "最初は速く伸び、やがてゆるやかに",
    body: `
      <p class="lede">対数モデル ${tex.inline(String.raw`y = a + b\ln x`)} は、最初は急に増え、そのあとだんだんゆるやかになる量や、入力の等しい<b>比</b>が出力の等しい<b>差</b>になる量に当てはまります。</p>
      <p>データは架空のものです。ある人のタイピング速度（1分あたりの語数）を、練習の週ごとに記録しました。対数回帰の結果は</p>
      <div class="eq">${tex(String.raw`\hat y = ${f(M.LOG14.a)} + ${f(M.LOG14.b)}\ln x`)}</div>
      <p>週の数が2倍になるたびに、1分あたり ${tex.inline(String.raw`${f(M.LOG14.b)} \ln 2 \approx ${f(M.LOG14.b * ln(2))}`)} 語増えます。1週目から2週目の増加は、4週目から8週目の増加と同じです。10週目の予測値 ${tex.inline(`\\hat y \\approx ${f(M.logHat(10), 1)}`)} は、データの範囲を超えた<b>外挿</b>なので、信頼度はそれだけ下がります。</p>
      <p>対数目盛は、値が10の何乗にもわたって広がるので、現実の多くの量を測るのに使われます：</p>
      <ul class="rules">
        <li><b>音の大きさ</b>（デシベル）：${tex.inline(String.raw`L = 10 \log_{10} \tfrac{I}{I_0}`)}。強さが2倍になると ${tex.inline(String.raw`10\log_{10} 2 \approx ${f(M.DB14)}`)} dB 増え、10倍になると 10 dB 増えます。</li>
        <li><b>酸性度</b>：${tex.inline(String.raw`\text{pH} = -\log_{10}[\text{H}^+]`)}。${tex.inline("[\\text{H}^+] = 10^{-3}")} の溶液は pH 3 です。濃度が10倍になると pH は 1 下がります。</li>
      </ul>
      <p>対数モデルと指数モデルは互いに逆です。<i>y</i> が <i>x</i> に対して指数的に増えるなら、<i>x</i> は <i>y</i> に対して対数的に増えます。</p>`,
    cam: cam('lmodel', 15.5, { az: 8 }), lit: 'lmFit', look: {}, scene: 'lmodel',
    fig: "練習の週数に対するタイピング速度",
  },
  {
    kicker: '2.15', title: "片対数グラフ", sub: "指数的なデータを、直線に",
    body: `
      <p class="lede"><b>片対数グラフ</b>は、<i>x</i> 軸は線形のままにして、<i>y</i> を対数目盛にします。そこでは、指数的なデータが直線上に並びます。</p>
      <p>指数モデル ${tex.inline("y = a b^x")} の対数をとります：</p>
      <div class="eq">${tex(String.raw`\log_{10} y = \log_{10} a + x \log_{10} b`)}</div>
      <p>これは ${tex.inline(String.raw`\log_{10} y`)} の直線で、傾きは ${tex.inline(String.raw`\log_{10} b`)}、縦軸の切片は ${tex.inline(String.raw`\log_{10} a`)} です。1より大きい底 <i>n</i> ならどれでも、同じようにできます。</p>
      <p>2.6 の細菌の個数（架空）は、ふつうの方眼紙では上に曲がりますが、片対数グラフでは一直線に並びます。最もよく合う直線は ${tex.inline(String.raw`\log_{10}\hat y = ${f(X.la, 4)} + ${f(X.lb, 4)}x`)} なので、</p>
      <div class="eq">${tex(String.raw`\begin{aligned} a &= 10^{${f(X.la, 4)}} \approx ${f(X.a)} \\ b &= 10^{${f(X.lb, 4)}} \approx ${f(X.b, 3)} \end{aligned}`)}</div>
      <p>モデルは ${tex.inline(`\\hat y = ${f(X.a)}(${f(X.b, 3)})^x`)} で、1時間ごとに細菌が約 ${f((X.b - 1) * 100, 0)}% 増えます。</p>
      <p>片対数グラフは道具であるだけでなく、判定にもなります。直線に並ぶデータは指数的です。まだ曲がっているデータは指数的ではなく、別のモデルが必要です。</p>`,
    cam: cam('semi', 18, { az: -6 }), lit: 'semiLine', look: {}, scene: 'semi',
    fig: "同じ個数を2種類の方眼紙で",
  },
];

const s = (st, key) => M.clk(st, key);
export const PLATES = {
  // opener
  openExp: { text: "y = 2ˣ：すべての x で正、x = 0 で 1、右へ1進むごとに2倍になる。", facts: () => [['2⁻²', g(M.exp2(-2))], ['2³', `${M.exp2(3)}`]] },
  openLog: { text: "y = log₂ x：x になる 2 のべき乗。x > 0 でのみ定義され、(1, 0) と (2, 1) を通る。", facts: () => [["log₂ 8", `${Math.log2(8)}`], ["log₂ 1", '0']] },
  openMirror: { text: "y = x に関して折り返すと、すべての点の座標が入れ替わるので、関数のグラフが逆関数のグラフになる。", facts: () => [["(a, b)", "→ (b, a)"]] },
  openPair: { text: "y = 2ˣ 上の点と、y = log₂ x 上のその鏡像。灰色の線は y = x と直角に交わる。", facts: st => { const u = M.open(s(st, 'open')); return [["2ˣ 上", `(${g(u, 2)}, ${g(M.exp2(u), 2)})`], ["log₂ x 上", `(${g(M.exp2(u), 2)}, ${g(u, 2)})`]]; } },
  // 2.1
  seqArith: { text: `等差数列：${M.A0} から始めて ${M.D} ずつ足す。点は1本の直線上に並ぶ。`, facts: () => [['a₀', `${M.A0}`], ['d', `${M.D}`], ['a₆', `${M.arith(M.NSEQ)}`]] },
  seqGeom: { text: `等比数列：${M.G0} から始めて ${M.R} ずつ掛ける。どの増加量も、前の増加量の ${M.R} 倍。`, facts: () => [['g₀', `${M.G0}`], ['r', `${M.R}`], ['g₆', g(M.geom(M.NSEQ), 2)]] },
  seqStep: { text: "n から n + 1 への1歩。青の増加量はいつも同じ。赤の増加量は大きくなるが、いつも同じ倍率で大きくなる。", facts: st => { const { k } = M.seqStep(s(st, 'seq')); return [['n', `${k} → ${k + 1}`], ['a', `+${M.arith(k + 1) - M.arith(k)}`], ['g', `${g(M.geom(k), 3)} → ${g(M.geom(k + 1), 3)}`]]; } },
  // 2.2
  linLine: { text: `f(x) = ${M.A0} + ${M.D}x：一定の変化率で、1単位あたり ${M.D}。`, facts: () => [['slope', `${M.D}`], ['f(0)', `${M.A0}`]] },
  linExp: { text: `g(x) = ${M.G0} · ${M.R}ˣ：一定の比で、1単位あたり ×${M.R}。変化率は大きくなり続ける。`, facts: () => [["1単位あたりの比", `${M.R}`], ['g(0)', `${M.G0}`]] },
  linWin: { text: "幅1の区間をスライドさせる。どこにあっても、直線は同じ量だけ上がり、指数関数は同じ倍率で増える。", facts: st => { const x = M.win(s(st, 'lin')); return [["f の変化", `+${f(M.lin(x + 1) - M.lin(x))}`], ["g の変化", `+${f(M.expo(x + 1) - M.expo(x))}`], ["g の比", f(M.expo(x + 1) / M.expo(x))]]; } },
  // 2.3
  expGhosts: { text: "y = 2ˣ と y = (1/2)ˣ = 2⁻ˣ：増加と減衰で、互いに y 軸に関する鏡像。", facts: () => [["x = 3 での 2ˣ", '8'], ["x = 3 での (1/2)ˣ", '0.125']] },
  expLive: { text: "b を変えたときの y = bˣ。1より大きければ増加、1より小さければ減衰し、ちょうど1なら定数 1 になる。", facts: st => { const b = M.b3(s(st, 'exp')); return [['b', f(b)], ['kind', b > 1.005 ? 'growth' : b < 0.995 ? 'decay' : 'constant']]; } },
  expIntercept: { text: "bˣ はどれも x = 0 で 1 になる（b⁰ = 1 だから）。a · bˣ では切片が a になる。", facts: () => [['b⁰', '1']] },
  // 2.4
  shiftBase: { text: "点 (1, 2) を通る y = 2ˣ。", facts: () => [["x = 1 で", `${2 ** M.X4}`]] },
  shiftLive: { text: "y = 2ˣ⁺ᵏ。積の法則により 2ᵏ · 2ˣ に等しい。", facts: st => { const k = M.k4(s(st, 'shift')); return [['k', f(k)], ['2ᵏ', f(2 ** k)]]; } },
  shiftMoves: { text: "青は左へ k だけ動かし、赤は 2ᵏ 倍に縦へ伸ばす。どちらも同じ新しい曲線に着く。", facts: st => { const k = M.k4(s(st, 'shift')); return [['left', f(k)], ["上へ ×", f(2 ** k)]]; } },
  // 2.5
  decayCurve: { text: `C(t) = ${M.C0}(1/2)^(t/${M.HALF})：t 年後に残る炭素14の割合（%）。`, facts: () => [['C(0)', `${M.C0}%`], ["1年あたりの係数", f(0.5 ** (1 / M.HALF), 6)]] },
  decayHalves: { text: `半減期が1回、2回、3回（${M.HALF}、${2 * M.HALF}、${3 * M.HALF} 年）過ぎると、50%、25%、12.5% が残る。`, facts: () => [['half-life', `${M.HALF.toLocaleString('en-US')} yr`]] },
  decayNow: { text: "年月とともに古くなる試料。残っている割合を測って C(t) を t について解くと、年代がわかる。", facts: st => { const a = M.age5(s(st, 'decay')); return [['age', `${Math.round(a).toLocaleString('en-US')} yr`], ['left', `${f(M.c14(a), 1)}%`]]; } },
  // 2.6
  residData: { text: "細菌の培養液の架空の個数。6時間、1時間ごとに数えた。", facts: () => [["0時間目", `${M.COUNTS[0]}`], ["6時間目", `${M.COUNTS[6]}`]] },
  residLin: { text: `最小二乗直線 ŷ = ${f(L.a)} + ${f(L.b)}x。データの曲がりを捉えられない。`, facts: () => [['slope', f(L.b)], ['intercept', f(L.a)]] },
  residExp: { text: `指数回帰 ŷ = ${f(X.a)}(${f(X.b, 3)})ˣ。`, facts: () => [['a', f(X.a)], ['b', f(X.b, 3)]] },
  residPlotLin: { text: "直線の残差：両端で正、中央で負。パターンがあるのは、もっと良いモデルがあるしるし。", facts: () => [["3時間目", f(M.RES_LIN[3], 1)], ["6時間目", f(M.RES_LIN[6], 1)]] },
  residPlotExp: { text: "指数モデルの残差。目盛は10倍細かい：小さく、パターンがない。このモデルは適切。", facts: () => [['largest', f(Math.max(...M.RES_EXP.map(Math.abs)), 1)]] },
  // 2.7
  compX: { text: "入力は上の直線上にある。", facts: st => [['x', f(M.x7(s(st, 'comp')))]] },
  compG: { text: "g(x) = x − 1 を最初に適用：どの入力も左へ1動く。", facts: st => { const x = M.x7(s(st, 'comp')); return [['g(x)', f(M.g7(x))]]; } },
  compF: { text: "g の出力に f(u) = 2^u を適用。合わせて f(g(x)) = 2^(x − 1)。", facts: st => { const x = M.x7(s(st, 'comp')); return [['f(g(x))', f(M.f7(M.g7(x)))], ['g(f(x))', f(M.g7(M.f7(x)))]]; } },
  // 2.8
  invF: { text: "定義域を x ≥ 0 に制限した f(x) = x²：どの出力も1つの入力から出てくる。", facts: () => [['domain', "x ≥ 0"], ['range', "y ≥ 0"]] },
  invLeft: { text: "放物線の左半分。これがあると、正の高さごとに2つの入力 x と −x があり、逆関数はない。", facts: () => [['(−2)²', '4'], ['2²', '4']] },
  invInv: { text: "f⁻¹(x) = √x：制限した放物線を y = x に関して折り返したもの。", facts: () => [['domain', "x ≥ 0"], ['range', "y ≥ 0"]] },
  invLine: { text: "水平線 y = c は y = x² と x = ±√c で交わる：入力は2つ、出力は1つ。", facts: st => { const c = M.c8(s(st, 'inv')); return [['c', f(c)], ['x', `±${f(Math.sqrt(c))}`]]; } },
  invMirror: { text: "y = x と、f 上の (√c, c) から f⁻¹ 上の (c, √c) への線：座標を入れ替えた同じ組。", facts: st => { const c = M.c8(s(st, 'inv')); return [["f 上", `(${f(Math.sqrt(c))}, ${f(c)})`], ["f⁻¹ 上", `(${f(c)}, ${f(Math.sqrt(c))})`]]; } },
  // 2.9
  scaleExp: { text: "指数の直線：log₁₀ c、0 から 3 まで、等間隔。", facts: () => [["log₁₀ 1", '0'], ["log₁₀ 1000", '3']] },
  scaleLog: { text: "対数目盛：1から10、10から100、100から1000は同じ長さで、2 は log₁₀ 2 ≈ 0.301 の位置にある。", facts: () => [["log₁₀ 2", f(Math.log10(2), 3)], ["log₁₀ 5", f(Math.log10(5), 3)]] },
  scaleMark: { text: "対数目盛上の値 c と、その真上の指数：c = 10^u となるのは u = log₁₀ c のときちょうど。", facts: st => { const u = M.u9(s(st, 'scale')); return [['u', f(u, 3)], ["c = 10^u", f(10 ** u)]]; } },
  // 2.10
  swapExp: { text: "y = 2ˣ。水平漸近線 y = 0 が、逆関数の垂直漸近線 x = 0 になる。", facts: () => [['domain', "すべての実数"], ['range', "y > 0"]] },
  swapLog: { text: "y = log₂ x、2ˣ の逆関数。", facts: () => [['domain', "x > 0"], ['range', "すべての実数"]] },
  swapMirror: { text: "x と y を入れ替えると、すべての点が y = x に関して折り返される。", facts: () => [['(3, 8)', '→ (8, 3)']] },
  swapPts: { text: "2ˣ の表の各行。各組を入れ替えると、点が y = log₂ x 上に移る。", facts: st => { const w = M.w10(s(st, 'swap')); return [['progress', `${Math.round(w * 100)}%`]]; } },
  // 2.11
  logCurve: { text: "y = log₂ x：増加し、上に凸で、上に有界でないが、とてもゆっくり。", facts: () => [["log₂ 1", '0'], ["log₂ 1024", '10']] },
  logAsym: { text: "y 軸、x = 0。x → 0⁺ のとき log₂ x → −∞。関数は x ≤ 0 では定義されない。", facts: () => [["log₂ 0.25", '−2']] },
  logSteps: { text: "入力が1から16まで2倍になるたびに出力は1上がる：入力は掛け算的な変化、出力は足し算的な変化。", facts: () => [["入力の比", '× 2'], ["出力の差", '+ 1']] },
  logDot: { text: "x = 2^u の点：その高さは u。", facts: st => { const u = M.u11(s(st, 'log')); return [['x', f(2 ** u)], ["log₂ x", f(u)]]; } },
  // 2.12
  lshiftBase: { text: "(2, 1) を通る y = log₂ x。", facts: () => [["log₂ 2", '1']] },
  lshiftLive: { text: "y = log₂(kx) = log₂ k + log₂ x（積の法則による）。", facts: st => { const k = M.k12(s(st, 'lshift')); return [['k', f(k)], ["log₂ k", f(Math.log2(k))]]; } },
  lshiftMoves: { text: "青は y 軸に向けて 1/k に縮め、赤は log₂ k だけ持ち上げる。どちらも新しい曲線に着く。", facts: st => { const k = M.k12(s(st, 'lshift')); return [["縮める", `x = ${f(M.X12 / k)}`], ["上げる", f(Math.log2(k))]]; } },
  // 2.13
  solveCurve: { text: `y = ${M.A13} · 2ˣ：つねに増加するので、正の水準はどれもちょうど1回ずつ到達される。`, facts: () => [["x = 0 での y", `${M.A13}`]] },
  solveLevel: { text: "水準 y = c：方程式の右辺。", facts: st => [['c', f(M.c13(s(st, 'solve')))]] },
  solveRoot: { text: `交点：3 · 2ˣ = c となるのは x = log₂(c/3) のときちょうど。`, facts: st => { const c = M.c13(s(st, 'solve')); return [['c', f(c)], ['x', f(M.solve13(c), 3)]]; } },
  solveSet: { text: "曲線が水準より上にある部分：3 · 2ˣ > c の解の集合で、交点より右側の区間。", facts: st => [["x >", f(M.solve13(M.c13(s(st, 'solve'))), 3)]] },
  // 2.14
  lmData: { text: "架空のデータ：ある人のタイピング速度を、練習の8週間、各週ごとに記録した。", facts: () => [["1週目", `${M.WPM[0]} wpm`], ["8週目", `${M.WPM[7]} wpm`]] },
  lmFit: { text: `対数回帰：ŷ = ${f(M.LOG14.a)} + ${f(M.LOG14.b)} ln x。x が2倍になるたびに、同じ量だけ増える。`, facts: () => [['a', f(M.LOG14.a)], ['b', f(M.LOG14.b)]] },
  lmPredict: { text: "x 週目でのモデルの予測値。", facts: st => { const x = M.x14(s(st, 'lmodel')); return [['week', f(x, 1)], ['ŷ', `${f(M.logHat(x), 1)} wpm`]]; } },
  // 2.15
  semiLinear: { text: "ふつうの軸に描いた個数と指数モデル：上に曲がる曲線。", facts: () => [['a', f(X.a)], ['b', f(X.b, 3)]] },
  semiLog: { text: "同じ個数を、縦軸を対数目盛にして描いたもの：10、100、1000 が等間隔。", facts: () => [["log₁₀ 52", f(Math.log10(M.COUNTS[0]), 3)], ["log₁₀ 834", f(Math.log10(M.COUNTS[6]), 3)]] },
  semiLine: { text: "片対数グラフ上では、モデルは直線になる：傾きは log₁₀ b、切片は log₁₀ a。", facts: () => [['slope', f(X.lb, 4)], ['intercept', f(X.la, 4)]] },
  semiDot: { text: "モデルのある瞬間を、2つのグラフの両方に描いた。", facts: st => { const x = M.x15(s(st, 'semi')), y = M.expHat(x); return [['x', f(x)], ['ŷ', f(y, 1)], ["log₁₀ ŷ", f(Math.log10(y), 3)]]; } },
};
