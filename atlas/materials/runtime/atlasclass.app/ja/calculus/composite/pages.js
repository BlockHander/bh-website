// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex(s), ti = s => tex.inline(s);
const G = M.GEAR;
// worked numbers
const U0 = M.g(M.X0), GP0 = M.gp(M.X0), FP0 = M.fp(U0), HP0 = M.hp(M.X0);
const CS0 = M.circSlope(...M.P0), CY0 = M.circY2(...M.P0);
const FS0 = M.folSlope(...M.FOL_P);
const DINV = 1 / M.invp(M.IA);
const S06 = M.asinp(M.TX), T06 = M.atanp(M.TX);
const QP2 = M.qp(M.SX);
const sd = n => M.sd(n, M.HX);

export const PAGES = [
  {
    kicker: "第3章", title: "合成関数・陰関数・逆関数", sub: "連鎖律とその仲間たち",
    body: `
      <p class="lede">ほとんどの関数は、ある関数を別の関数に入れてつくられています。その導関数は1つの規則から求まります。変化率は連鎖に沿ってかけ合わされます。</p>
      <p>大きな歯車を1回転させると、中間の軸の小さな歯車は ${M.DU_DX} 回転します。その軸は、自分が1回転するごとに最後の歯車を ${M.DY_DU} 回転させます。したがって、最後の歯車は最初の歯車の ${M.DU_DX} × ${M.DY_DU} = ${M.DY_DX} 倍の速さで回ります。</p>
      <p>これが<b>連鎖律</b>です。この章の残りでは、これを使って、関数ですらない曲線の微分（<b>陰関数の微分</b>）、公式のない<b>逆関数</b>の傾き、導関数の導関数を求めます。</p>`,
    cam: { target: [ST.gears - 0.95, -0.35, 0], az: 24, el: 16, dist: 19 }, lit: 'gearX', look: {}, scene: 'gears',
    fig: "歯車の列：変化率は掛け算になる",
  },
  {
    kicker: '3.1', title: "連鎖律", sub: "変化率は掛け算",
    body: `
      <p class="lede"><i>y</i> が <i>u</i> に、<i>u</i> が <i>x</i> に依存するなら、<i>y</i> が <i>x</i> とともに変わる割合は、2つの変化率の積です。</p>
      <p>歯数を数えましょう。<i>x</i> の歯車の ${G.Nx} 枚の歯が、${G.Nu} 歯のピニオンの ${G.Nx} 枚の歯を押すので、<i>du</i>/<i>dx</i> = ${G.Nx}/${G.Nu} = ${M.DU_DX} です。<i>u</i> の軸の ${G.Nu2} 歯の歯車が ${G.Ny} 歯の <i>y</i> の歯車を駆動するので、<i>dy</i>/<i>du</i> = ${M.DY_DU} です。</p>
      <div class="eq">${t(String.raw`\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx} = ${M.DY_DU}\cdot ${M.DU_DX} = ${M.DY_DX}`)}</div>
      <p><i>y</i> = <i>f</i>(<i>g</i>(<i>x</i>)) の関数表記では：</p>
      <div class="eq">${t(String.raw`\frac{d}{dx}\,f\big(g(x)\big) = f'\big(g(x)\big)\cdot g'(x)`)}</div>
      <p>外側の導関数を<b>内側の値で評価</b>したものに、内側の導関数をかけます。例：${ti(String.raw`\frac{d}{dx}(x^2+1)^{5} = 5(x^2+1)^4\cdot 2x`)}。</p>
      <p>歯車は一定の速さで回りますが、ほとんどの連鎖はそうではありません。それでも規則は各瞬間に成り立ち、各変化率はその瞬間の連鎖の位置で求めます。</p>`,
    cam: { target: [ST.gears - 0.95, -0.4, 0], az: -8, el: 6, dist: 20 }, lit: 'gearU', look: {}, scene: 'gears',
    fig: "du/dx = 3, dy/du = 2, dy/dx = 6",
  },
  {
    kicker: '3.2', title: "グラフで見る連鎖律", sub: "2つの傾きから1つの傾き",
    body: `
      <p class="lede"><i>h</i>(<i>x</i>) = sin(<i>x</i>²) では、内側は <i>u</i> = <i>x</i>²、外側は sin <i>u</i> です。赤い点は3つのグラフ上を同時に動きます。</p>
      <div class="eq">${t(String.raw`h'(x) = \cos(x^2)\cdot 2x`)}</div>
      <p><i>x</i> = ${M.X0} のとき：</p>
      <table class="data">
        <tr><td>内側、<i>u</i> = ${M.X0}² = ${U0}</td><td><i>g</i>′(${M.X0}) = 2(${M.X0}) = ${f(GP0)}</td></tr>
        <tr><td>外側、<i>u</i> = ${U0} で</td><td><i>f</i>′(${U0}) = cos ${U0} = ${f(FP0, 3)}</td></tr>
        <tr><td>合成関数</td><td><i>h</i>′(${M.X0}) = ${f(FP0, 3)} × ${f(GP0)} = ${f(HP0, 3)}</td></tr>
      </table>
      <p>避けたい誤りは2つあります。<i>f</i>′ は <i>x</i> ではなく <i>g</i>(<i>x</i>) でとること。そして因数 2<i>x</i> を忘れると cos(<i>x</i>²) になり、これは真ん中のグラフの傾きで、正しいものではありません。</p>
      <p><i>x</i>² = π/2 のところでは真ん中のグラフは平らなので、右のグラフも平らです。<i>h</i> は <i>x</i> = √(π/2) = ${f(Math.sqrt(Math.PI / 2), 3)} で最大になります。</p>`,
    cam: { target: [ST.chain + 0.1, 0.25, 0], az: 0, el: 3, dist: 36 }, lit: 'comp', look: {}, scene: 'chain',
    fig: "u = x², y = sin u, y = sin(x²)",
  },
  {
    kicker: '3.3', title: "陰関数の微分", sub: "y について解かずに傾きを求める",
    body: `      <p class="lede">円 <i>x</i>² + <i>y</i>² = ${M.R * M.R} は1つの関数のグラフではありませんが、どの点にも接線があります。<i>y</i> を <i>x</i> の関数とみなして、両辺を <i>x</i> で微分します。</p>
      <div class="eq">${t(String.raw`2x + 2y\,\frac{dy}{dx} = 0 \quad\Rightarrow\quad \frac{dy}{dx} = -\frac{x}{y}`)}</div>
      <p><i>y</i>² の微分は 2<i>y</i> · <i>dy</i>/<i>dx</i> になります。<i>y</i> を内側の関数とする合成関数の微分です。あとは <i>dy</i>/<i>dx</i> について解きます。</p>
      <p>(${M.P0[0]}, ${M.P0[1]}) での傾きは −${M.P0[0]}/${M.P0[1]} = ${f(CS0)} で、接線は</p>
      <div class="eq">${t(String.raw`y - ${M.P0[1]} = -\tfrac{${M.P0[0]}}{${M.P0[1]}}\,(x - ${M.P0[0]})`)}</div>
      <p>この点への半径の傾きは ${M.P0[1]}/${M.P0[0]} です。幾何学のとおり、接線は半径と垂直になります。<i>y</i> = 0 となる (±${M.R}, 0) では、式の分母が 0 になります。そこでの接線は鉛直です。</p>`,
    cam: { target: [ST.circle, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'circPt', look: {}, scene: 'circle',
    fig: "x² + y² = 25",
  },
  {
    kicker: '3.4', title: "式では解けない曲線", sub: "デカルトの葉線",
    body: `      <p class="lede">曲線 <i>x</i>³ + <i>y</i>³ = ${M.FOL.k}<i>xy</i> は自分自身に戻る輪を描きます。<i>y</i> について解くのは無理ですが、陰関数微分なら定石どおりに進めます。</p>
      <div class="eq">${t(String.raw`3x^2 + 3y^2\,y' = 6y + 6x\,y'`)}</div>
      <p>6<i>xy</i> に積の微分法を使うと、2つの項が出ます。<i>y</i>′ を含む項を片側に集めて、くくり出します。</p>
      <div class="eq">${t(String.raw`y' = \frac{2y - x^2}{y^2 - 2x}`)}</div>
      <p>(${M.FOL_P[0]}, ${M.FOL_P[1]}) は 27 + 27 = 54 より曲線上の点です。<i>y</i>′ = (6 − 9)/(9 − 6) = ${f(FS0, 0)} なので、接線は <i>y</i> = −<i>x</i> + 6 です。</p>
      <p>接線が<b>水平</b>になるのは、分子が 0 で分母が 0 でないとき、つまり 2<i>y</i> = <i>x</i>² のときで、点は (${f(M.FOL_H[0])}, ${f(M.FOL_H[1])}) です。<b>鉛直</b>になるのは分母が 0 のときで、点は (${f(M.FOL_V[0])}, ${f(M.FOL_V[1])}) です。原点では分子も分母も 0 で、曲線は自分自身と交わります。</p>`,
    cam: { target: [ST.folium + 0.25, 0.25, 0], az: 0, el: 4, dist: 27 }, lit: 'folPt', look: {}, scene: 'folium',
    fig: "x³ + y³ = 6xy",
  },
  {
    kicker: '3.5', title: "逆関数の導関数", sub: "縦と横が入れ替わる",
    body: `      <p class="lede"><i>f</i>⁻¹ のグラフは、<i>f</i> のグラフを直線 <i>y</i> = <i>x</i> に関して折り返したものです。折り返すと増加量と横の変化量が入れ替わるので、傾きは逆数になります。</p>
      <p><i>f</i>(<i>a</i>) = <i>b</i> のとき、</p>
      <div class="eq">${t(String.raw`\big(f^{-1}\big)'(b) = \frac{1}{f'(a)} = \frac{1}{f'\big(f^{-1}(b)\big)}`)}</div>
      <p><i>f</i>(<i>x</i>) = <i>x</i>³ + <i>x</i> について、<i>f</i>⁻¹ の式を使わずに (<i>f</i>⁻¹)′(${M.IB}) を求めます。</p>
      <table class="data">
        <tr><td>1. <i>f</i>(<i>a</i>) = ${M.IB} となる <i>a</i> は？</td><td><i>a</i> = ${M.IA}</td></tr>
        <tr><td>2. そこでの <i>f</i> の傾き</td><td><i>f</i>′(${M.IA}) = 3(${M.IA})² + 1 = ${M.invp(M.IA)}</td></tr>
        <tr><td>3. 逆数をとる</td><td>(<i>f</i>⁻¹)′(${M.IB}) = 1/${M.invp(M.IA)} = ${f(DINV)}</td></tr>
      </table>
      <p>よくある間違いは 1/<i>f</i>′(${M.IB}) = 1/${M.invp(M.IB)} とすることです。<i>f</i>′ を求める場所は ${M.IA}、つまり (${M.IB}, ${M.IA}) に折り返される点です。<i>f</i>′(<i>a</i>) = 0 の点では、<i>f</i>⁻¹ は鉛直な接線をもちます。</p>`,
    cam: { target: [ST.inverse + 0.85, 0.85, 0.3], az: -24, el: 18, dist: 25 }, lit: 'flip', look: {}, scene: 'inverse',
    fig: "f(x) = x³ + x を y = x で折り返す",
  },
  {
    kicker: '3.6', title: "逆三角関数", sub: "三角形から傾きを求める",
    body: `      <p class="lede"><i>y</i> = arcsin <i>x</i> とします。sin <i>y</i> = <i>x</i>、−π/2 ≤ <i>y</i> ≤ π/2 です。陰関数微分をすると cos <i>y</i> · <i>dy</i>/<i>dx</i> = 1 となります。</p>
      <div class="eq">${t(String.raw`\frac{dy}{dx} = \frac{1}{\cos y} = \frac{1}{\sqrt{1-x^2}}`)}</div>
      <p>三角形を使うと cos <i>y</i> を <i>x</i> で表せます。斜辺は 1、対辺は <i>x</i>、隣辺は √(1 − <i>x</i>²) で、|<i>y</i>| ≤ π/2 なので正です。同じ手順でほかの導関数も求まります。</p>
      <table class="data">
        <tr><th>関数</th><th>導関数</th><th><i>x</i> = ${M.TX} のとき</th></tr>
        <tr><td>arcsin <i>x</i></td><td>${ti(String.raw`\frac{1}{\sqrt{1-x^2}}`)}</td><td>1/${f(Math.sqrt(1 - M.TX ** 2), 1)} = ${f(S06)}</td></tr>
        <tr><td>arccos <i>x</i></td><td>${ti(String.raw`-\frac{1}{\sqrt{1-x^2}}`)}</td><td>${f(-S06)}</td></tr>
        <tr><td>arctan <i>x</i></td><td>${ti(String.raw`\frac{1}{1+x^2}`)}</td><td>1/${f(1 + M.TX ** 2)} = ${f(T06, 3)}</td></tr>
      </table>
      <p>内側の関数があるときは、合成関数の微分法を加えます。${ti(String.raw`\frac{d}{dx}\arctan(3x) = \frac{3}{1+9x^2}`)}。</p>`,
    cam: { target: [ST.trig + 0.3, 0, 0], az: 0, el: 4, dist: 27 }, lit: 'arcsin', look: {}, scene: 'trig',
    fig: "arcsin x と arctan x",
  },
  {
    kicker: '3.7', title: "方法の選び方", sub: "いちばん外側の演算を読む",
    body: `      <p class="lede">微分する前に、関数の値を求めるとき<b>最後</b>に行う演算は何かを考えます。それが最初に使う公式を教えてくれます。</p>
      <table class="data">
        <tr><th>関数の形</th><th>使う公式</th></tr>
        <tr><td>積 <i>uv</i></td><td>積の微分法</td></tr>
        <tr><td>商 <i>u</i>/<i>v</i></td><td>商の微分法</td></tr>
        <tr><td>関数の関数</td><td>合成関数の微分法</td></tr>
      </table>
      <p>2通りの方法が使えることもあります。<i>q</i>(<i>x</i>) = <i>x</i>/(<i>x</i>² + 1) なら、商の微分法でも、<i>x</i>(<i>x</i>² + 1)<sup>−1</sup> に積の微分法を使ってもかまいません。</p>
      <div class="eq">${t(String.raw`q'(x) = \frac{(x^2+1) - 2x^2}{(x^2+1)^2}`)}</div>
      <div class="eq">${t(String.raw`q'(x) = \frac{1}{x^2+1} - \frac{2x^2}{(x^2+1)^2}`)}</div>
      <p>どちらも (1 − <i>x</i>²)/(<i>x</i>² + 1)² に整理されるので、<i>q</i>′(${M.SX}) = −3/25 = ${f(QP2)} です。青の <i>q</i>′ は赤い接線の傾きです。±1 では 0 になり、そこで <i>q</i> は向きを変えます。</p>`,
    cam: { target: [ST.select, 0, 0], az: 0, el: 4, dist: 25 }, lit: 'q', look: {}, scene: 'select',
    fig: 'q(x) = x/(x² + 1) and q′(x)',
  },
  {
    kicker: '3.8', title: "高階導関数", sub: "導関数の導関数",
    body: `      <p class="lede">導関数 <i>f</i>′ にも導関数があります。<i>f</i>″ で、<b>第2次導関数</b>とよび、<i>d</i>²<i>y</i>/<i>dx</i>² とも書きます。傾きがどれだけ速く変化するかを表します。</p>
      <p><i>f</i>(<i>x</i>) = sin 2<i>x</i> では、各ステップが合成関数の微分で、そのたびに係数 ${M.W} が出てきます。</p>
      <div class="eq">${t(String.raw`f' = 2\cos 2x,\quad f'' = -4\sin 2x`)}</div>
      <div class="eq">${t(String.raw`f''' = -8\cos 2x,\quad f^{(4)} = 16\sin 2x`)}</div>
      <p>したがって <i>f</i>″ = −4<i>f</i> で、4回微分するごとに同じ形に戻ります。2<i>x</i> = π/6 となる <i>x</i> = π/12 では次のとおりです。</p>
      <table class="data">
        <tr><td><i>f</i> = sin(π/6) = ${f(sd(0), 3)}</td><td><i>f</i>′ = 2 cos(π/6) = ${f(sd(1), 3)}</td></tr>
        <tr><td><i>f</i>″ = −4 sin(π/6) = ${f(sd(2), 3)}</td><td><i>f</i>‴ = −8 cos(π/6) = ${f(sd(3), 3)}</td></tr>
      </table>
      <p>各シートで、接線の傾きは次のシートの高さになっています。</p>`,
    cam: { target: [ST.high + 0.3, 0.2, -0.9], az: -14, el: 7, dist: 35 }, lit: 'high1', look: {}, scene: 'high',
    fig: "sin 2x と2回の微分",
  },
  {
    kicker: '3.9', title: "陰関数の2階導関数", sub: "傾きをもう一度微分する",
    body: `      <p class="lede">円では <i>dy</i>/<i>dx</i> = −<i>x</i>/<i>y</i> です。これを商の微分法で微分します。<i>y</i> が <i>x</i> に依存することに注意しましょう。</p>
      <div class="eq">${t(String.raw`\frac{d^2y}{dx^2} = -\frac{y - x\,y'}{y^2}`)}</div>
      <p><i>y</i>′ = −<i>x</i>/<i>y</i> を代入し、分子と分母に <i>y</i> を掛け、<i>x</i>² + <i>y</i>² = ${M.R * M.R} を使います。</p>
      <div class="eq">${t(String.raw`\frac{d^2y}{dx^2} = -\frac{x^2+y^2}{y^3} = -\frac{${M.R * M.R}}{y^3}`)}</div>
      <p>(${M.P0[0]}, ${M.P0[1]}) では <i>d</i>²<i>y</i>/<i>dx</i>² = −${M.R * M.R}/${M.P0[1] ** 3} = ${f(CY0, 3)} です。負なので上に凸です。</p>
      <p>符号は <i>y</i> だけで決まります。上半分（赤）は上に凸、下半分（青）は下に凸です。黒い放物線はその点で円と値・傾き・第2次導関数が等しいので、そこで円にぴったり寄り添います。両側の端に近づき <i>y</i> → 0 になると、<i>y</i>″ は限りなく大きくなり、放物線は細くなります。</p>`,
    cam: { target: [ST.circle, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'fit', look: { conc: 1 }, scene: 'circle',
    fig: "x² + y² = 25 の凹凸",
  },
];

// ---------- click a thing: what it is, and its live numbers ----------
const gearState = s => { const n = M.turns(s.c); return [n, n * M.DU_DX, n * M.DY_DX]; };
const circ = s => { const a = M.circAngle(s.c); return [M.R * Math.cos(a), M.R * Math.sin(a)]; };
const run = 0.5, rise = run * M.invp(M.IA);   // the slope triangle drawn on f (world.js)
const slopeTxt = v => Math.abs(v) > 200 ? 'vertical' : f(v, 3);
export const PLATES = {
  gearX: { text: `入力です。歯が ${G.Nx} 本あり、1回転するごとに、次の歯車とかみ合う点を ${G.Nx} 本の歯が通過します。`,
    facts: s => [["ここまでの回転数、x", f(gearState(s)[0])], ['teeth', `${G.Nx}`]] },
  gearU: { text: `1本の軸に2つの歯車があるので、一緒に回ります。歯数 ${G.Nu} のピニオンは x の歯車の ${G.Nx}/${G.Nu} = ${M.DU_DX} 倍の速さで駆動されます。歯数 ${G.Nu2} の歯車がそれを伝えます。`,
    facts: s => [["ここまでの回転数、u", f(gearState(s)[1])], ['du/dx', `${G.Nx}/${G.Nu} = ${M.DU_DX}`]] },
  gearY: { text: `出力です。u の軸が1回転するごとに、${G.Ny} 本の歯のうち ${G.Nu2} 本が押され、${M.DY_DU} 回転します。x の歯車に対しては ${M.DY_DU} × ${M.DU_DX} = ${M.DY_DX} です。`,
    facts: s => [["ここまでの回転数、y", f(gearState(s)[2])], ['dy/du', `${M.DY_DU}`], ["dy/dx = dy/du · du/dx", `${M.DY_DX}`]] },
  inner: { text: "内側の関数 u = x² です。接線の傾き g′(x) = 2x は、x が動くときに u がどれだけ速く変わるかを表します。",
    facts: s => { const x = M.chainX(s.c); return [['x', f(x, 3)], ["u = x²", f(M.g(x), 3)], ["g′(x) = 2x", f(M.gp(x), 3)]]; } },
  outer: { text: "外側の関数 y = sin u です。傾きは x ではなく u = g(x) で読みます。ここでは、点は u の現在の値にあります。",
    facts: s => { const x = M.chainX(s.c), u = M.g(x); return [['u', f(u, 3)], ["y = sin u", f(M.f(u), 3)], ["f′(u) = cos u", f(M.fp(u), 3)]]; } },
  comp: { text: "合成関数 h(x) = sin(x²) です。傾きはほかの2つの傾きの積です。u での外側の傾きに、x での内側の傾きを掛けます。",
    facts: s => { const x = M.chainX(s.c), u = M.g(x); return [['x', f(x, 3)], ["f′(g(x)) · g′(x)", `${f(M.fp(u), 3)} × ${f(M.gp(x), 3)}`], ['h′(x)', f(M.hp(x), 3)]]; } },
  circle: { text: `x² + y² = ${M.R * M.R}：すべての点が原点から ${M.R} の距離にあります。鉛直線テストを満たさないので2つの関数 y = ±√(25 − x²) になりますが、陰関数微分なら両方を一度に扱えます。`,
    facts: () => [['radius', `${M.R}`], ['dy/dx', '−x/y'], ['d²y/dx²', '−25/y³']] },
  halves: { text: "d²y/dx² = −25/y³ の符号は y の符号と反対です。上側では負（上に凸）、下側では正（下に凸）です。",
    facts: s => { const [, y] = circ(s); return [["現在の y", f(y, 3)], ['d²y/dx²', Math.abs(y) < 0.05 ? 'undefined' : f(-25 / y ** 3, 3)], ['concave', y > 0 ? 'down' : 'up']]; } },
  circPt: { text: "点が円周上を回ります。接線の傾きは −x/y で、半径の傾き y/x の負の逆数です。つまり、接線は半径と垂直です。",
    facts: s => { const [x, y] = circ(s); return [["(x, y)", `(${f(x)}, ${f(y)})`], ["半径の傾き y/x", slopeTxt(y / x)], ["dy/dx = −x/y", slopeTxt(-x / y)]]; } },
  fit: { text: "その点で円と値・傾き・第2次導関数が等しい放物線です。y″ が大きいところでは放物線は細くなり、円の両側の端には沿えません。",
    facts: s => { const [x, y] = circ(s); return [["(x, y)", `(${f(x)}, ${f(y)})`], ['y′', slopeTxt(-x / y)], ["y″ = −25/y³", Math.abs(y) < 0.05 ? 'undefined' : f(-25 / y ** 3, 3)]]; } },
  folium: { text: `x³ + y³ = 6xy。第1象限に輪があり、2本の腕が直線 x + y = −2 に近づきます。鉛直線テストは使えず、きれいな y = … の形もありませんが、陰関数の傾きは原点以外のどこでも求まります。`,
    facts: () => [['dy/dx', "(2y − x²)/(y² − 2x)"], ['asymptote', "x + y = −2"]] },
  folFlat: { text: "水平な接線：傾きの分子 2y − x² が 0 のとき。鉛直な接線：分母 y² − 2x が 0 のとき。どちらも曲線上の点でなければなりません。",
    facts: () => [["接線が水平になる点", `(${f(M.FOL_H[0], 3)}, ${f(M.FOL_H[1], 3)})`], ["接線が垂直になる点", `(${f(M.FOL_V[0], 3)}, ${f(M.FOL_V[1], 3)})`]] },
  folPt: { text: "点が輪の上を回ります。接線の傾きは、その点の x と y を陰関数の式に入れて得られます。y = … の式は不要でした。",
    facts: s => { const [x, y] = M.folAt(Math.tan(M.folTheta(s.c))); return [["(x, y)", `(${f(x)}, ${f(y)})`], ["2y − x²", f(2 * y - x * x, 3)], ["y² − 2x", f(y * y - 2 * x, 3)], ['dy/dx', slopeTxt(M.folSlope(x, y))]]; } },
  fcurve: { text: `f(x) = x³ + x は常に増加するので（f′ = 3x² + 1 > 0）、逆関数をもちます。(${M.IA}, ${M.IB}) での接線の傾きは ${M.invp(M.IA)} です。`,
    facts: () => [['f(1)', `${M.IB}`], ['f′(1)', `${M.invp(M.IA)}`]] },
  ginv: { text: `逆関数です。(${M.IB}, ${M.IA}) を通り、そこでの接線の傾きは 1/${M.invp(M.IA)} です。`,
    facts: () => [['f⁻¹(2)', `${M.IA}`], ['(f⁻¹)′(2)', `1/${M.invp(M.IA)} = ${f(DINV)}`], ['f⁻¹(0.5)', f(M.finv(0.5), 3)]] },
  mirror: { text: "y = x に関する折り返しは、すべての点 (x, y) を (y, x) に移します。この直線を軸に紙面の外へ半回転して戻る動きが、まさにそれです。",
    facts: () => [["(a, b) の移る先", "(b, a)"], ["傾き m の移る先", '1/m']] },
  flip: { text: `f のコピーとその傾きの三角形（横 ${f(run)}、縦 ${f(rise)}）が y = x を軸に回転し、f⁻¹ に重なります。横と縦が入れ替わり、傾き ${M.invp(M.IA)} は 1/${M.invp(M.IA)} になります。`,
    facts: s => [['turned', `${(M.flip(s.c) * 180 / Math.PI).toFixed(0)}°`], ["変換前：縦/横", `${f(rise)}/${f(run)} = ${M.invp(M.IA)}`], ["変換後：縦/横", `${f(run)}/${f(rise)} = ${f(DINV)}`]] },
  arcsin: { text: "y = arcsin x は [−1, 1] で定義され、値は [−π/2, π/2] にあります。傾きは 1 未満にならず、端では限りなく大きくなり、そこで接線は鉛直です。",
    facts: s => { const x = M.trigX(s.c); return [['x', f(x, 3)], ["arcsin x", f(M.asin(x), 3)], ["1/√(1 − x²)", f(M.asinp(x), 3)]]; } },
  arctan: { text: "y = arctan x はすべての x で定義され、値は −π/2 と π/2 の間にあります。傾き 1/(1 + x²) は x = 0 で最大の 1 です。",
    facts: s => { const x = M.trigX(s.c); return [['x', f(x, 3)], ["arctan x", f(M.atan(x), 3)], ["1/(1 + x²)", f(M.atanp(x), 3)]]; } },
  triangle: { text: "角 y は sin y = x で、対辺 x を斜辺 1 で割ったものです。ピタゴラスの定理で残りの辺が求まるので cos y = √(1 − x²)、そして dy/dx = 1/cos y です。",
    facts: s => { const x = M.trigX(s.c), y = M.asin(x); return [["y = arcsin x", `${f(y, 3)} rad`], ["対辺 = x", f(x, 3)], ["隣辺 = cos y", f(Math.cos(y), 3)]]; } },
  q: { text: "q(x) = x/(x² + 1) は商です。商の微分法と、(x² + 1)⁻¹ を使った積の微分法は、同じ導関数を与えます。",
    facts: s => { const x = M.selX(s.c); return [['x', f(x, 3)], ['q(x)', f(M.q(x), 3)], ["接線の傾き", f(M.qp(x), 3)]]; } },
  qp: { text: "q′(x) = (1 − x²)/(x² + 1)²。各 x での高さは、そこでの q の傾きに等しくなります。−1 と 1 の間では正で、q は増加します。",
    facts: s => { const x = M.selX(s.c); return [['x', f(x, 3)], ['q′(x)', f(M.qp(x), 3)], ["q は", M.qp(x) > 0 ? 'increasing' : 'decreasing']]; } },
  high0: { text: "f(x) = sin 2x。接線の傾きは、真ん中のシートの高さです。",
    facts: s => { const x = M.highX(s.c); return [['x', f(x, 3)], ['f(x)', f(M.sd(0, x), 3)], ['slope', f(M.sd(1, x), 3)]]; } },
  high1: { text: "f′(x) = 2 cos 2x：合成関数の微分で 2 が出てきます。その傾きは奥のシートの高さです。",
    facts: s => { const x = M.highX(s.c); return [['x', f(x, 3)], ['f′(x)', f(M.sd(1, x), 3)], ["傾き = f″(x)", f(M.sd(2, x), 3)]]; } },
  high2: { text: "f″(x) = −4 sin 2x = −4 f(x)：f が正のところでは傾きが減少し（上に凸）、負のところではその逆です。",
    facts: s => { const x = M.highX(s.c); return [['x', f(x, 3)], ['f″(x)', f(M.sd(2, x), 3)], ["−4 f(x)", f(-4 * M.sd(0, x), 3)]]; } },
};
