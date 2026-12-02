// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const p = M.piStr;
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { PI } = M, W = M.WHEEL, R2 = M.RAD.R, X2 = M.RAD.EX;

export const PAGES = [
  {
    kicker: "第3章", title: "三角関数と極座標の関数", sub: "回って、また回って",
    body: `
      <p class="lede">点が円を回ります。その高さは上がり、下がり、また上がり、永遠に繰り返します。その高さと幅を表す関数が<b>正弦</b>（サイン）と<b>余弦</b>（コサイン）で、この章のすべてはここから育ちます。</p>
      <p>図は点を<b>単位円</b>（半径1）のまわりに回します。その高さを右へ運ぶと、角 θ に対する ${tex.inline(String.raw`y = \sin\theta`)} のグラフが描かれます。4分の1回転で 1 まで上がり、半回転で 0 に戻り、−1 まで下がり、ちょうど1回転、θ = 2π で出発点に戻ります。</p>
      <p>この章は、円から三角関数をつくり（3.1–3.4）、潮の満ち引き、車輪、季節をモデル化する<b>正弦波</b>に仕立て（3.5–3.7）、正接、逆関数、逆数を加え（3.8–3.11）、それらを結ぶ恒等式（3.12）へと進みます。最後は<b>極座標</b>で、点を距離と角で表し、それが描く曲線を扱います（3.13–3.15）。</p>
      <p>AP Precalculus の Unit 3 で、試験の約 30–35% です。</p>`,
    cam: cam('open', 21, { az: -8, el: 5 }), lit: 'oPoint', look: {}, scene: 'open',
    fig: "単位円と正弦曲線",
  },
  {
    kicker: '3.1', title: "周期的な現象", sub: "同じパターンが、何度も",
    body: `
      <p class="lede">出力が一定の間隔で繰り返されるとき、関数は<b>周期的</b>であるといいます。すべての <i>x</i> について <i>f</i>(<i>x</i> + <i>k</i>) = <i>f</i>(<i>x</i>) となる正の数 <i>k</i> があるということです。そのような最小の <i>k</i> が<b>周期</b>です。</p>
      <p>潮の満ち引き、日照時間、心拍、回る車輪は、どれも周期的です。グラフの1周期分、つまり<b>1サイクル</b>が関数全体を決めます。ほかのサイクルはどれも、周期の整数倍だけずらしたコピーです。</p>
      <p>図は、周期 ${M.PER.P} の ${tex.inline(String.raw`g(x) = 2\sin\left(\tfrac{\pi x}{2}\right) + \sin(\pi x)`)} をグラフにしたものです。赤い部分が1サイクルで、${M.PER.P} 離れた2つの赤い点は、いつも同じ高さにあります：</p>
      <div class="eq">${tex(String.raw`\begin{gathered} g(x + ${M.PER.P}) = g(x) \\ g(13) = g(9) = g(5) = g(1) = ${g(M.g1(1))} \end{gathered}`)}</div>
      <p>1サイクルで起こることは、どのサイクルでも起こります。<i>g</i> は <i>x</i> = 2/3 で最大値 ${g(M.G1MAX)} をとり、したがってすべての整数 <i>k</i> について 2/3 + 4<i>k</i> でもとります。増加・減少する区間や、上に凸・下に凸になる区間も、同じように繰り返します。平均変化率も同じで、ちょうど1周期の区間では、関数は出発した値に戻るので 0 になります。</p>`,
    cam: cam('per', 19, { az: -8 }), lit: 'perCycle', look: {}, scene: 'per',
    fig: "1サイクルを繰り返す",
  },
  {
    kicker: '3.2', title: "正弦、余弦、正接", sub: "半径を単位にして測った角",
    body: `
      <p class="lede"><b>標準位置</b>にある角は、<i>x</i> 軸の正の部分から始まり、反時計回りに（負の角なら時計回りに）<b>動径</b>まで回ります。その大きさを<b>ラジアン</b>で表すと、切り取る弧の長さを半径を単位にして測った値になります。</p>
      <div class="eq">${tex(String.raw`\theta = \frac{s}{r}, \qquad 2\pi \text{ rad} = 360^\circ`)}</div>
      <p>単位円では青い弧の長さが θ そのものです。半径 ${R2} の円では、赤い弧は ${R2} 倍の長さになります。<b>θ = ${X2}</b> ラジアンのとき、赤い弧は ${g(M.arc(R2, X2))} で、${X2} rad = ${X2} · 180°/π ≈ ${f(M.deg(X2), 2)}° です。</p>
      <p>動径が半径 <i>r</i> の円と交わる点 (<i>x</i>, <i>y</i>) では、三角形が相似なので、3つの比は <i>r</i> によりません：</p>
      <div class="eq">${tex(String.raw`\sin\theta = \frac{y}{r}, \quad \cos\theta = \frac{x}{r}, \quad \tan\theta = \frac{y}{x}`)}</div>
      <p>半径 ${R2} の円で θ = ${X2} のとき、点は (${f(R2 * Math.cos(X2), 3)}, ${f(R2 * Math.sin(X2), 3)}) なので、sin ${X2} = ${f(R2 * Math.sin(X2), 3)}/${R2} = ${f(Math.sin(X2), 3)}、cos ${X2} = ${f(Math.cos(X2), 3)} です。単位円では <i>r</i> = 1 で、点はそのまま (cos θ, sin θ) です。正接は動径の傾きです。</p>
      <p>整数回転ぶん違う角 θ と θ + 2π<i>k</i> は動径が同じなので、正弦、余弦、正接も同じです。</p>`,
    cam: cam('rad', 14.5, { az: 6 }), lit: 'radArc', look: {}, scene: 'rad',
    fig: "弧としての角、半径を単位にして",
  },
  {
    kicker: '3.3', title: "正弦と余弦の関数の値", sub: "特別な角と、その符号",
    body: `
      <p class="lede">いくつかの角の正確な値は、2つの三角形から求まります。単位円の中に斜辺1で描いた、45°–45°–90° の三角形（辺は 1、1、√2）と、30°–60°–90° の三角形（辺は 1、√3、2）です。</p>
      ${rows(['θ', '0', 'π/6', 'π/4', 'π/3', 'π/2'], [["sin θ", '0', '1/2', '√2/2', '√3/2', '1'], ["cos θ", '1', '√3/2', '√2/2', '1/2', '0'], ["tan θ", '0', '√3/3', '1', '√3', 'undefined']])}
      <p>ほかの特別な角は、すべてこれらの数を使い回します。<b>参照角</b>とは、動径と <i>x</i> 軸のあいだの鋭角です。値の大きさはその角のもので、符号は点の座標の符号を、その象限で決めたものです。</p>
      <p><b>例。</b>θ = ${p(M.VAL_EX)} は第II象限にあり、参照角は ${p(M.refAngle(M.VAL_EX))} です。そこでは <i>x</i> &lt; 0、<i>y</i> &gt; 0 です：</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \cos\tfrac{5\pi}{6} = -\tfrac{\sqrt3}{2}, \quad \sin\tfrac{5\pi}{6} = \tfrac12 \\ \tan\tfrac{5\pi}{6} = -\tfrac{\sqrt3}{3} \end{gathered}`)}</div>
      <p>象限ごとの符号：第I象限では3つとも正、第II象限では正弦だけ、第III象限では正接だけ、第IV象限では余弦だけが正です。また、点は単位円上にあるので、どの角でも ${tex.inline(String.raw`\cos^2\theta + \sin^2\theta = 1`)} が成り立ち、2つの値はどちらも [−1, 1] に入ります。</p>`,
    cam: cam('val', 14, { az: -6 }), lit: 'valLegs', look: {}, scene: 'val',
    fig: "単位円の特別な点",
  },
  {
    kicker: '3.4', title: "正弦関数と余弦関数のグラフ", sub: "円を、ほどいたもの",
    body: `
      <p class="lede">θ が増えるにつれて、単位円上の点はぐるぐる回ります。θ に対してその <i>y</i> 座標をグラフにしたものが正弦曲線、<i>x</i> 座標が余弦曲線です。</p>
      <p>どちらの関数も、すべての実数を入力にとり、出力は [−1, 1] に入ります。どちらも周期は 2π です。違いは、1サイクルがどこから始まるかです：</p>
      ${rows(["<i>x</i>", '0', 'π/2', 'π', '3π/2', '2π'], [["sin <i>x</i>", '0', '1', '0', '−1', '0'], ["cos <i>x</i>", '1', '0', '−1', '0', '1']])}
      <p>図の切り口を、任意の <i>x</i> で読んでみましょう。赤い点が sin <i>x</i>、青い点が cos <i>x</i> です。一方が最大か最小のとき、他方は 0 です。</p>
      <ul class="rules">
        <li><b>正弦は奇関数</b>：sin(−<i>x</i>) = −sin <i>x</i> で、グラフは原点に関して対称です。</li>
        <li><b>余弦は偶関数</b>：cos(−<i>x</i>) = cos <i>x</i> で、グラフは <i>y</i> 軸に関して対称です。</li>
        <li>正弦は、点が円の右側を上がる (−π/2, π/2) で増加し、(π/2, 3π/2) で減少します。余弦は (0, π) で減少し、(π, 2π) で増加します。</li>
      </ul>
      <p>どちらも周期的です。正弦の零点は <i>k</i>π、最大値は π/2 + 2<i>k</i>π にあり、余弦の零点は π/2 + <i>k</i>π、最大値は 2<i>k</i>π にあります。</p>`,
    cam: cam('graph', 19, { az: 6 }), lit: 'gSlice', look: {}, scene: 'graph',
    fig: "sin x と cos x を並べて",
  },
  {
    kicker: '3.5', title: "正弦波関数", sub: "振幅、中心線、周期",
    body: `
      <p class="lede"><b>正弦波関数</b>とは、正弦を変換したものすべてです。余弦もその1つで、正弦を左へ π/2 ずらしたものです：${tex.inline(String.raw`\cos\theta = \sin\left(\theta + \tfrac{\pi}{2}\right)`)}。</p>
      <p>正弦波は、どれも最大値と最小値のあいだを振動します。その特徴は：</p>
      <ul class="rules">
        <li><b>中心線</b>：その中間にある水平線、${tex.inline(String.raw`y = \tfrac{\max + \min}{2}`)}。</li>
        <li><b>振幅</b>：中心線から最大値までの距離、${tex.inline(String.raw`\tfrac{\max - \min}{2}`)}。</li>
        <li><b>周期</b>：1サイクルの長さ。<b>振動数</b>は 1/周期で、入力1単位あたりのサイクル数です。</li>
      </ul>
      <p><b>例。</b>図の正弦波は、最大値が ${M.SIN5.max}、最小値が ${M.SIN5.min} で、${M.SIN5.P} ごとに繰り返します。したがって中心線は <i>y</i> = (${M.SIN5.max} + ${M.SIN5.min})/2 = ${M.SIN5.D}、振幅は (${M.SIN5.max} − ${M.SIN5.min})/2 = ${M.SIN5.A}、振動数は 1/${M.SIN5.P} で、</p>
      <div class="eq">${tex(String.raw`y = ${M.SIN5.A}\sin\left(\tfrac{2\pi}{${M.SIN5.P}}x\right) + ${M.SIN5.D} = ${M.SIN5.A}\sin\tfrac{\pi x}{3} + ${M.SIN5.D}`)}</div>
      <p>赤い接線を追ってみましょう。中心線より上ではグラフは上に凸、下では下に凸です。中心線を横切るたびに凹凸が変わる<b>変曲点</b>になり、そこが最も急なところでもあります。</p>`,
    cam: cam('sinu', 19, { az: -6 }), lit: 'sTan', look: {}, scene: 'sinu',
    fig: "正弦波の中心線、振幅、周期",
  },
  {
    kicker: '3.6', title: "正弦波関数の変換", sub: "4つの数が、どの波も決める",
    body: `
      <p class="lede">正弦波はどれも ${tex.inline(String.raw`f(x) = a\sin\big(b(x - h)\big) + d`)}（または余弦で同じ形）と書けます。それぞれの数が1つの役割をもちます：</p>
      <ul class="rules">
        <li><b>|<i>a</i>|</b> は振幅で、縦方向の拡大です。<i>a</i> &lt; 0 なら中心線に関して折り返しもします。</li>
        <li><b><i>b</i></b> は横方向の縮小です。周期は ${tex.inline(String.raw`\tfrac{2\pi}{|b|}`)} になります。</li>
        <li><b><i>h</i></b> は位相のずれです。0 から始まっていたサイクルが <i>x</i> = <i>h</i> から始まります。</li>
        <li><b><i>d</i></b> は縦方向のずれです。中心線は <i>y</i> = <i>d</i> になります。</li>
      </ul>
      <p>CED では、同じものを <i>c</i> = −<i>h</i> として ${tex.inline(String.raw`a\sin\big(b(\theta + c)\big) + d`)} と書きます。図は、灰色の ${tex.inline(String.raw`\sin x`)} を1つずつ数を変えて赤い曲線にします：</p>
      <div class="eq">${tex(String.raw`f(x) = ${M.EX6.a}\sin\Big(${M.EX6.b}\big(x - \tfrac{\pi}{4}\big)\Big) + ${M.EX6.d}`)}</div>
      <p>振幅 ${M.EX6.a}、周期 2π/${M.EX6.b} = ${p(2 * PI / M.EX6.b)}、位相のずれは右へ ${p(M.EX6.c)}、中心線は <i>y</i> = ${M.EX6.d}。したがって値域は [${M.EX6.d - M.EX6.a}, ${M.EX6.d + M.EX6.a}]、サイクルは (${p(M.EX6.c)}, ${M.EX6.d}) から始まり、最初の最大値は4分の1周期あとの <i>x</i> = ${p(M.EX6.c + PI / M.EX6.b / 2)} にあります：<i>f</i>(${p(M.EX6.c + PI / M.EX6.b / 2)}) = ${g(M.f6(M.EX6, M.EX6.c + PI / M.EX6.b / 2))}。</p>
      <p>かっこの中の順序に注意しましょう：${tex.inline(String.raw`\sin(2x - \tfrac{\pi}{2})`)} = ${tex.inline(String.raw`\sin\big(2(x - \tfrac{\pi}{4})\big)`)} は π/2 ではなく π/4 だけずれます。まず <i>b</i> をくくり出します。</p>`,
    cam: cam('trans', 18, { az: 6 }), lit: 'tCurve', look: {}, scene: 'trans',
    fig: "sin x を、伸ばし、縮め、ずらし、持ち上げる",
  },
  {
    kicker: '3.7', title: "正弦波と、場面・データのモデル化", sub: "車輪を関数として書く",
    body: `
      <p class="lede">なめらかに繰り返すものなら何でも、正弦波でモデル化できます。最大値、最小値、周期、サイクルの始まる位置を読み取れば、4つの数が決まります。</p>
      <p><b>例。</b>半径 ${W.R} m の観覧車の中心が地面から ${W.C} m の高さにあり、${W.P} 分で1回転します。乗客は <i>t</i> = 0 に一番下で乗り込みます。</p>
      <ul class="rules">
        <li>最も低いところが ${W.C - W.R} m、最も高いところが ${W.C + W.R} m：中心線は ${W.C}、振幅は ${W.R}。</li>
        <li>周期は ${W.P} 分なので、<i>b</i> = 2π/${W.P} = ${p(2 * PI / W.P)}。</li>
        <li>乗り込みは最小値から始まります。−cos の形なので、位相のずれは要りません。</li>
      </ul>
      <div class="eq">${tex(String.raw`h(t) = ${W.C} - ${W.R}\cos\left(\tfrac{2\pi t}{${W.P}}\right)`)}</div>
      <p>${W.EX} 分後、<i>h</i>(${W.EX}) = ${W.C} − ${W.R} cos(3π/4) ≈ ${f(M.h7(W.EX), 2)} m です。乗客が ${W.LEVEL} m より上にいるのは ${tex.inline(String.raw`\cos\left(\tfrac{2\pi t}{8}\right) < -\tfrac12`)} のときで、<i>t</i> = ${g(M.ABOVE7[0])} から ${g(M.ABOVE7[1])} 分まで、1回転のうち ${g(M.ABOVE7[1] - M.ABOVE7[0])} 分間です。</p>
      <p><b>データ</b>からは、同じ数を表から読み取ります。最高値と最低値の差の半分が振幅、2つの平均が中心線、2つの山のあいだの時間が周期です。電卓の正弦波回帰は、最小二乗法でこれらを当てはめます。</p>`,
    cam: cam('model', 22, { dx: 0, az: -5 }), lit: 'rider', look: {}, scene: 'model',
    fig: "乗客の高さと時間",
  },
  {
    kicker: '3.8', title: "正接関数", sub: "傾きが無限大へ走り去る",
    body: `
      <p class="lede">${tex.inline(String.raw`\tan\theta = \dfrac{\sin\theta}{\cos\theta}`)} は動径の傾きです。動径を延ばして垂直な直線 <i>x</i> = 1 と交わらせると、交わる高さが tan θ です。</p>
      <p>θ が π/2 に近づくと動径は立ち上がり、交点は限りなく上がり、グラフには<b>垂直漸近線</b>ができます。cos θ = 0 となる θ = π/2 + <i>k</i>π では、正接は定義されません。</p>
      <ul class="rules">
        <li>周期は 2π ではなく π です。θ と θ + π は原点を通る同じ直線上にあるので、傾きが同じです。</li>
        <li>零点は sin θ = 0 となる <i>k</i>π で、値域はすべての実数です。</li>
        <li>漸近線のあいだのどの区間でも増加します。正弦と同じく奇関数です。</li>
      </ul>
      <p><b>例。</b>${tex.inline(String.raw`\tan\tfrac{\pi}{3} = \dfrac{\sqrt3/2}{1/2} = \sqrt3 \approx`)} ${f(Math.tan(M.TAN_EX), 3)}。</p>
      <p>正接も正弦と同じように変換されます：${tex.inline(String.raw`f(x) = a\tan\big(b(x - h)\big) + d`)} の周期は ${tex.inline(String.raw`\tfrac{\pi}{|b|}`)} です。したがって ${tex.inline(String.raw`y = 2\tan(3x)`)} の周期は π/3 で、漸近線は <i>x</i> = π/6 + <i>k</i>π/3 にあります。</p>`,
    cam: cam('tan', 21, { az: -6 }), lit: 'tanRay', look: {}, scene: 'tan',
    fig: "動径は x = 1 と tan θ で交わる",
  },
  {
    kicker: '3.9', title: "逆三角関数", sub: "値から、角へ戻る",
    body: `
      <p class="lede">正弦は [−1, 1] のどの値も無限に何度もとるので、このままでは逆関数がありません。各値を1回ずつとる一部分だけを残せば、その部分は逆にできます。</p>
      ${rows(['', "制限した定義域", 'inverse', "その定義域", "その値域"], [['sin', "[−π/2, π/2]", 'arcsin', '[−1, 1]', "[−π/2, π/2]"], ['cos', "[0, π]", 'arccos', '[−1, 1]', "[0, π]"], ['tan', "(−π/2, π/2)", 'arctan', "すべての実数", "(−π/2, π/2)"]])}
      <p>${tex.inline(String.raw`\arcsin x`)}（${tex.inline(String.raw`\sin^{-1}x`)} とも書きます）は、正弦が <i>x</i> になる [−π/2, π/2] の角です。そのグラフは、残した正弦の部分を <i>y</i> = <i>x</i> に関して折り返したものです。図では、黒い点 (θ, sin θ) のそれぞれに、赤い双子の点 (sin θ, θ) があります。</p>
      <p><b>例。</b></p>
      <div class="eq">${tex(String.raw`\begin{gathered} \arcsin\tfrac12 = \tfrac{\pi}{6}, \quad \arccos\left(-\tfrac12\right) = \tfrac{2\pi}{3} \\ \arctan 1 = \tfrac{\pi}{4} \end{gathered}`)}</div>
      <p>逆関数が元に戻すのは、自分の値域だけです。[−1, 1] のすべての <i>x</i> について ${tex.inline(String.raw`\sin(\arcsin x) = x`)} ですが、${tex.inline(String.raw`\arcsin\left(\sin\tfrac{5\pi}{6}\right) = \arcsin\tfrac12 = \tfrac{\pi}{6}`)} であって、5π/6 ではありません。</p>`,
    cam: cam('inv', 13.5, { az: 6 }), lit: 'iPair', look: {}, scene: 'inv',
    fig: "arcsin は、正弦の一部分を折り返したもの",
  },
  {
    kicker: '3.10', title: "三角方程式と三角不等式", sub: "成り立つすべての角",
    body: `
      <p class="lede">sin <i>x</i> = <i>k</i> のような方程式は、曲線が水準 <i>y</i> = <i>k</i> と交わるところを問います。1周期のあいだに答えはふつう2つ、すべての実数では無限にあります。</p>
      <p><b>例。</b>[0, 2π) で ${tex.inline(String.raw`2\sin x - 1 = 0`)} を解きます。すると sin <i>x</i> = ${M.EQ.EX} です。逆関数が1つの答え arcsin ${M.EQ.EX} = ${p(Math.asin(M.EQ.EX))} を与え、円の対称性がもう1つの答え π − π/6 を与えます：</p>
      <div class="eq">${tex(String.raw`x = \tfrac{\pi}{6} \quad\text{or}\quad x = \tfrac{5\pi}{6}`)}</div>
      <p>すべての実数では、整数回転を足して、すべての整数 <i>k</i> について ${tex.inline(String.raw`x = \tfrac{\pi}{6} + 2\pi k`)} または ${tex.inline(String.raw`x = \tfrac{5\pi}{6} + 2\pi k`)} です。</p>
      <p><b>不等式</b>は、曲線が水準より上か下かのところを問います。2つの交点のあいだでは正弦が ${M.EQ.EX} より上にあるので、[0, 2π) では</p>
      <div class="eq">${tex(String.raw`\sin x \ge \tfrac12 \iff \tfrac{\pi}{6} \le x \le \tfrac{5\pi}{6}`)}</div>
      <p>図では水準が動きます。赤い点が sin <i>x</i> = <i>k</i> の解、青い帯が sin <i>x</i> ≥ <i>k</i> の解です。</p>
      <p>正弦についての2次方程式は、ふつうの2次式と同じように因数分解します：${tex.inline(String.raw`2\sin^2 x - \sin x - 1 = (2\sin x + 1)(\sin x - 1) = 0`)} なので、sin <i>x</i> = 1（<i>x</i> = π/2）または sin <i>x</i> = −1/2（<i>x</i> = 7π/6, 11π/6）で、[0, 2π) に解は3つあります。</p>`,
    cam: cam('eqn', 17.5, { az: -6 }), lit: 'eLevel', look: {}, scene: 'eqn',
    fig: "sin x = k と、sin x ≥ k",
  },
  {
    kicker: '3.11', title: "正割、余割、余接関数", sub: "それぞれの逆数",
    body: `
      <p class="lede">3つの関数の逆数で、そろいます：</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sec\theta = \frac{1}{\cos\theta}, \quad \csc\theta = \frac{1}{\sin\theta} \\ \cot\theta = \frac{\cos\theta}{\sin\theta} = \frac{1}{\tan\theta} \end{gathered}`)}</div>
      <p>逆数は、もとの関数が 0 のところで定義されず、もとの関数が小さいところで大きくなります。そのため、正割は cos θ = 0 のところに垂直漸近線をもち、cos θ = ±1 のところで2つのグラフは接します。|cos θ| ≤ 1 なので |sec θ| ≥ 1 です。正割は −1 と 1 のあいだの値を厳密にはとりません。</p>
      ${rows(['', "定義されない点", 'range', 'period'], [['sec', "π/2 + <i>k</i>π", '(−∞, −1] ∪ [1, ∞)', '2π'], ['csc', "<i>k</i>π", '(−∞, −1] ∪ [1, ∞)', '2π'], ['cot', "<i>k</i>π", "すべての実数", 'π']])}
      <p><b>例。</b>${tex.inline(String.raw`\sec\tfrac{\pi}{3} = \dfrac{1}{1/2} = 2`)}、${tex.inline(String.raw`\csc\tfrac{\pi}{6} = 2`)}、${tex.inline(String.raw`\cot\tfrac{\pi}{4} = 1`)}。そして ${tex.inline(String.raw`\sec\theta = 2`)} の解は cos θ = 1/2 の解と同じで、θ = π/3 + 2π<i>k</i> または 5π/3 + 2π<i>k</i> です。</p>
      <p>余割は、正弦が余弦をずらしたものであるのと同じように、正割を π/2 ずらしたものです。余接は漸近線のあいだのどの区間でも減少し、正接とは逆です。</p>`,
    cam: cam('recip', 18.5, { az: 6 }), lit: 'rSec', look: {}, scene: 'recip',
    fig: "sec x = 1/cos x",
  },
  {
    kicker: '3.12', title: "三角関数の同値な表現", sub: "恒等式：同じ関数を、書き直したもの",
    body: `
      <p class="lede"><b>恒等式</b>とは、両辺が定義されるすべての入力で成り立つ等式です。最初のものは単位円からそのまま出てきます。点 (cos θ, sin θ) は原点から距離 1 のところにあります。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sin^2\theta + \cos^2\theta = 1 \\ 1 + \tan^2\theta = \sec^2\theta, \quad 1 + \cot^2\theta = \csc^2\theta \end{gathered}`)}</div>
      <p>（最初の式を cos² θ や sin² θ で割ると、あとの2つになります。）図では、赤い sin² <i>x</i> と青い cos² <i>x</i> が入れ替わりますが、積み上げた棒はいつもちょうど 1 に届きます。</p>
      <p><b>加法定理</b>と、そこから導かれる<b>2倍角の公式</b>：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \sin(\alpha + \beta) &= \sin\alpha\cos\beta + \cos\alpha\sin\beta \\ \cos(\alpha + \beta) &= \cos\alpha\cos\beta - \sin\alpha\sin\beta \\ \sin 2\theta &= 2\sin\theta\cos\theta \\ \cos 2\theta &= \cos^2\theta - \sin^2\theta = 1 - 2\sin^2\theta = 2\cos^2\theta - 1 \end{aligned}`)}</div>
      <p><b>例。</b>θ が第II象限にあり、sin θ = 3/5 とします。すると cos² θ = 1 − 9/25 = 16/25 で、そこでは余弦は負なので cos θ = ${g(M.ID.c)} = −4/5 です。したがって sin 2θ = 2(3/5)(−4/5) = −24/25 = ${g(M.ID.s2)}、cos 2θ = 1 − 2(9/25) = 7/25 = ${g(M.ID.c2)} です。</p>
      <p>また sin 75° = sin(45° + 30°) = (√2/2)(√3/2) + (√2/2)(1/2) = (√6 + √2)/4 ≈ ${f(M.SIN75, 4)} です。恒等式は、方程式を解ける形に書き直すのにも使えます：${tex.inline(String.raw`\cos 2x = \sin x`)} は ${tex.inline(String.raw`1 - 2\sin^2 x = \sin x`)} になり、sin <i>x</i> についての2次方程式です。</p>`,
    cam: cam('ident', 17, { az: -6 }), lit: 'idSlice', look: {}, scene: 'ident',
    fig: "sin² x + cos² x = 1",
  },
  {
    kicker: '3.13', title: "三角関数と極座標", sub: "距離と、角",
    body: `
      <p class="lede">点は、原点（<b>極</b>）からの距離と、その動径の角で表せます。これが<b>極座標</b> (<i>r</i>, θ) です。3.2 の三角関数で、2つの座標系を行き来できます。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x = r\cos\theta, \quad y = r\sin\theta \\ r^2 = x^2 + y^2, \quad \tan\theta = \frac{y}{x} \end{gathered}`)}</div>
      <p><b>極座標から直交座標へ。</b>(3, ${p(M.POL.EX)}) は (3 cos ${p(M.POL.EX)}, 3 sin ${p(M.POL.EX)}) = (−3/2, 3√3/2) ≈ (${f(M.toXY(M.POL.R, M.POL.EX)[0])}, ${f(M.toXY(M.POL.R, M.POL.EX)[1], 3)}) です。</p>
      <p><b>直交座標から極座標へ。</b>(${M.RECT13[0]}, ${M.RECT13[1]})：<i>r</i> = √(4 + 4) = 2√2 ≈ ${f(M.toPolar(...M.RECT13)[0], 3)}。tan θ = −1 で、点は第II象限にあるので、θ = ${p(M.toPolar(...M.RECT13)[1])} であって、−π/4 ではありません。象限は必ず確かめましょう。</p>
      <p>点にはたくさんの表し方があります。(<i>r</i>, θ + 2π<i>k</i>) は同じ点で、(−<i>r</i>, θ + π) も同じ点です。<b>負の <i>r</i></b> は後ろ向きに進むこと、つまり θ の反対側の動径の上に出ることを意味します。図では、青い点 (${M.POL.NEG}, θ) は、いつも赤い点と極をはさんで反対側にあります。</p>
      <p><b>複素数。</b><i>a</i> + <i>bi</i> は複素平面上の点 (<i>a</i>, <i>b</i>) なので、極形式でも表せます：${tex.inline(String.raw`r(\cos\theta + i\sin\theta)`)}。たとえば ${tex.inline(String.raw`1 + i\sqrt3 = 2\left(\cos\tfrac{\pi}{3} + i\sin\tfrac{\pi}{3}\right)`)}：<i>r</i> = √(1 + 3) = 2、θ = arctan √3 = π/3 です。</p>`,
    cam: cam('coord', 14.5, { az: 6 }), lit: 'cPt', look: {}, scene: 'coord',
    fig: "点 (3, θ) と (−2, θ)",
  },
  {
    kicker: '3.14', title: "極座標の関数のグラフ", sub: "θ の関数としての r",
    body: `
      <p class="lede">極座標の関数 <i>r</i> = <i>f</i>(θ) は、各角に対して距離を与えます。グラフは、θ を回しながら各動径に沿って <i>r</i> だけ進んで描くか、そばにある <i>r</i> と θ のふつうのグラフから読み取ります。</p>
      <p><b>例。</b>${tex.inline(String.raw`r = 3\sin 2\theta`)}：</p>
      ${rows(['θ', ...M.ROSE_TH.map(p)], [["<i>r</i>", ...M.ROSE_TH.map(th => g(M.rRose(th)))]])}
      <p>θ = 0 から π/2 まで、<i>r</i> は 0 から 3（θ = π/4 のとき）まで大きくなり、また縮んで戻ります。第I象限に花びらが1枚できます。π/2 から π までは <i>r</i> が負なので、どの点も反対側の動径の上に出ます。2枚目の花びらは第II象限ではなく、第IV象限にあります。0 から 2π までで、花びらは全部で4枚です。</p>
      <p>知っておきたい曲線の仲間：</p>
      <ul class="rules">
        <li><b>円</b>：<i>r</i> = <i>a</i>（極を中心とする）、<i>r</i> = <i>a</i> cos θ または <i>a</i> sin θ（極を通る）。</li>
        <li><b>正葉曲線</b>：<i>r</i> = <i>a</i> sin <i>n</i>θ または <i>a</i> cos <i>n</i>θ で、花びらの長さは |<i>a</i>|。<i>n</i> が奇数なら花びらは <i>n</i> 枚、<i>n</i> が偶数なら 2<i>n</i> 枚です。</li>
        <li><b>リマソン</b>：<i>r</i> = <i>a</i> + <i>b</i> cos θ。|<i>a</i>| &gt; |<i>b</i>| ならくぼみのある形か卵形、|<i>a</i>| = |<i>b</i>| ならカージオイド（心臓形）、|<i>a</i>| &lt; |<i>b</i>| なら内側にループができます（3.15）。</li>
      </ul>`,
    cam: cam('rose', 22, { dy: 0.1, az: -5 }), lit: 'roseTrace', look: {}, scene: 'rose',
    fig: "正葉曲線 r = 3 sin 2θ",
  },
  {
    kicker: '3.15', title: "極座標の関数の変化率", sub: "極に向かうか、極から離れるか",
    body: `
      <p class="lede"><i>r</i> = <i>f</i>(θ) では、<i>r</i> の符号と変化の向きから、点が極に向かっているか、極から離れているかがわかります。</p>
      <ul class="rules">
        <li><i>r</i> が正で増加、または負で減少：極からの距離 |<i>r</i>| は<b>増加</b>しています。</li>
        <li><i>r</i> が正で減少、または負で増加：距離は<b>減少</b>しています。</li>
      </ul>
      <p>図の赤い矢印がそれを示します。距離が大きくなるときは外向き、縮むときは内向きです。<i>r</i> が極大（正）または極小（負）になるところでは、点は相対的にいちばん遠い距離にあります。</p>
      <p>[<i>a</i>, <i>b</i>] での <i>r</i> の<b>平均変化率</b>は、<i>r</i>–θ グラフ上の割線の傾きで、単位は1ラジアンあたりの <i>r</i> です。${tex.inline(String.raw`r = 1 + 2\cos\theta`)} では：</p>
      <div class="eq">${tex(String.raw`\frac{r(\pi/2) - r(0)}{\pi/2 - 0} = \frac{${M.rLim(M.PR_IV[1]).toFixed(0)} - ${M.rLim(M.PR_IV[0])}}{\pi/2} = -\frac{4}{\pi}`)}</div>
      <p>1ラジアンあたり約 ${f(M.avgRate(M.rLim, ...M.PR_IV), 3)} です。[0, π/2] では、<i>r</i> は正で減少しています。点は極に向かって動きます。[2π/3, π] では、<i>r</i> は 0 から −1 まで下がり、平均変化率は −3/π ≈ ${f(M.avgRate(M.rLim, ...M.PR_IV2), 3)} です。負で減少しているので、点は極から<i>離れ</i>て、内側のループを描きます。</p>
      <p>平均変化率は値の見積もりにも使えます。θ = 0 の近くでは、その区間で <i>r</i> は1ラジアンあたり約 −4/π ずつ変化するので、<i>r</i>(π/4) ≈ 3 − (4/π)(π/4) = 2 です。（本当の値は 1 + √2 ≈ ${f(M.rLim(PI / 4), 3)} で、変化率は一定ではありません。）</p>`,
    cam: cam('prate', 22, { dy: 0.25, az: 5 }), lit: 'lPt', look: {}, scene: 'prate',
    fig: "r = 1 + 2 cos θ：極に向かうか、極から離れるか",
  },
];

const ang = th => `${f(th)} rad`;
export const PLATES = {
  // opener
  oCircle: { text: "単位円：その上のどの点も原点から距離 1 なので、x² + y² = 1。円周は 2π なので、ラジアンで表した角は、それが切り取る弧の長さ。", facts: () => [['radius', '1'], ['circumference', '2π']] },
  oPoint: { text: "単位円上の角 θ の点は (cos θ, sin θ)。赤い線分がその高さ sin θ。", facts: s => [['θ', ang(s.open)], ["cos θ", f(Math.cos(s.open), 3)], ["sin θ", f(Math.sin(s.open), 3)]] },
  oSine: { text: "正弦関数：角が入り、高さが出る。点がちょうど1回転する 2π が、グラフの1サイクル。", facts: () => [['period', '2π'], ['range', '[−1, 1]']] },
  oCarry: { text: "灰色の線が点の高さを運ぶ：グラフ上の赤い点は (θ, sin θ) にある。", facts: s => [['θ', ang(s.open)], ["sin θ", f(Math.sin(s.open), 3)]] },
  // 3.1
  perCurve: { text: "g(x) = 2 sin(πx/2) + sin(πx)：単純な正弦波ではないが、周期的。4ごとにぴったり繰り返す。", facts: () => [['period', `${M.PER.P}`], ['maximum', g(M.G1MAX)], ['minimum', g(-M.G1MAX)]] },
  perCycle: { text: "1サイクル：長さ4の任意の区間でのグラフ。2つの赤い点は4離れているので、いつも同じ高さにある。", facts: s => [['x', f(s.per)], ['g(x)', f(M.g1(s.per), 3)], ['g(x + 4)', f(M.g1(s.per + M.PER.P), 3)]] },
  perSpan: { text: "周期は、すべての x で g(x + k) = g(x) となる最小の k。ここでは k = 4：グラフを4ずらすと、自分自身に重なる。", facts: () => [['period', `${M.PER.P}`], ["1周期での平均変化率", '0']] },
  // 3.2
  radCircles: { text: "同じ中心をもつ半径1と2.5の円。1つの角は、半径に比例した長さの弧を切り取る。", facts: () => [['radii', `1 と ${R2}`]] },
  radRay: { text: "角の動径。半径 r の円と交わるところで、点 (x, y) から sin θ = y/r、cos θ = x/r、tan θ = y/x が得られる。", facts: s => [['θ', ang(s.rad)], ["(x, y)", `(${f(R2 * Math.cos(s.rad))}, ${f(R2 * Math.sin(s.rad))})`]] },
  radArc: { text: "角が切り取る弧。単位円（青）では弧の長さは θ、半径2.5（赤）では 2.5θ。ラジアンは角を半径を単位にして測る：θ = s/r。", facts: s => [['θ', ang(s.rad)], ["度で", `${f(M.deg(s.rad), 1)}°`], ["赤い弧", f(M.arc(R2, s.rad))]] },
  radTri: { text: "点の下にある直角三角形：辺は |x| と |y|、斜辺は r。どの半径でも相似なので、比は θ だけで決まる。", facts: s => [["y/r = sin θ", f(Math.sin(s.rad), 3)], ["x/r = cos θ", f(Math.cos(s.rad), 3)]] },
  // 3.3
  valCircle: { text: "単位円。その上の角 θ の点は (cos θ, sin θ) で、だから2つの値はどちらも [−1, 1] に入る。", facts: () => [['equation', "x² + y² = 1"]] },
  valSpecial: { text: "16個の特別な角：π/6 と π/4 の倍数。座標は 1/2、√2/2、√3/2 でつくられ、符号は象限で決まる。", facts: () => [['count', `${M.SPECIAL.length}`], ["第I象限", "π/6, π/4, π/3"]] },
  valPt: { text: "角 θ の点。その参照角、つまり動径が x 軸となす鋭角が、座標の大きさを決める。", facts: s => [['θ', ang(s.val)], ["参照角", ang(M.refAngle(s.val))]] },
  valLegs: { text: "cos θ は点の x（青）、sin θ は y（赤）。線分が左か下を向くとき、それぞれ負になる。", facts: s => [["cos θ", f(Math.cos(s.val), 3)], ["sin θ", f(Math.sin(s.val), 3)]] },
  // 3.4
  gSin: { text: "y = sin x：零点は kπ、最大値 1 は π/2 + 2kπ、最小値 −1 は 3π/2 + 2kπ。奇関数：原点に関して対称。", facts: () => [['period', '2π'], ['sin(π/2)', '1']] },
  gCos: { text: "y = cos x：正弦曲線を π/2 左へずらしたもの。最大値 1 は 2kπ、零点は π/2 + kπ。偶関数：y 軸に関して対称。", facts: () => [['period', '2π'], ["cos 0", '1']] },
  gSlice: { text: "1つの入力での縦の切り口：赤い点が sin x、青い点が cos x。2乗するとつねに足して 1。", facts: s => [['x', f(s.graph)], ["sin x", f(Math.sin(s.graph), 3)], ["cos x", f(Math.cos(s.graph), 3)]] },
  // 3.5
  sCurve: { text: "y = 3 sin(πx/3) + 4、最大値 7、最小値 1、周期 6 の正弦波。", facts: () => [['max', `${M.SIN5.max}`], ['min', `${M.SIN5.min}`], ['frequency', `1/${M.SIN5.P}`]] },
  sMid: { text: "中心線 y = 4、7 と 1 のちょうど中間。グラフは半周期ごとにこれを横切る。そこが変曲点で、最も急なところ。", facts: () => [['midline', `y = ${M.SIN5.D}`], ["変曲点", "x = 0, 3, 6, 9, 12"]] },
  sSpans: { text: "振幅は中心線から最大値までの距離で 3。周期は1サイクルの長さで 6。", facts: () => [['amplitude', `${M.SIN5.A}`], ['period', `${M.SIN5.P}`]] },
  sTan: { text: "接線は曲線に沿って動く。中心線より上では曲線の上にある（上に凸）。下では曲線の下にある（下に凸）。", facts: s => [['x', f(s.sinu)], ['y', f(M.s5(s.sinu), 3)], ['concave', M.s5(s.sinu) > M.SIN5.D + 1e-9 ? 'down' : M.s5(s.sinu) < M.SIN5.D - 1e-9 ? 'up' : 'neither']] },
  // 3.6
  tGhost: { text: "y = sin x、もとの関数：振幅 1、周期 2π、中心線 y = 0、サイクルは 0 から始まる。", facts: () => [["a, b, h, d", '1, 1, 0, 0']] },
  tCurve: { text: "変換した正弦波。a が振幅、b が周期 2π/b、h がサイクルの始まる位置、d が中心線を決める。", facts: s => { const q = M.trans6(s.trans); return [['a', f(q.a)], ['b', f(q.b)], ['h', f(q.c)], ['d', f(q.d)], ['period', f(2 * PI / q.b)]]; } },
  tMid: { text: "中心線 y = d と、サイクルが始まる点 (h, d)：中心線上で、上向き（a > 0 のとき）。", facts: s => { const q = M.trans6(s.trans); return [["(h, d)", `(${f(q.c)}, ${f(q.d)})`]]; } },
  // 3.7
  wheel: { text: "半径20 m の車輪、中心は地面から22 m の高さで、8分に1回転する。乗客の高さは、時間の正弦波。", facts: () => [['radius', `${W.R} m`], ['centre', `${W.C} m`], ['period', `${W.P} min`]] },
  rider: { text: "一番下で乗り込む乗客。赤い棒が高さ h(t) で、グラフに運ばれる。", facts: s => [['t', `${f(s.model)} min`], ['h', `${f(M.h7(s.model), 1)} m`]] },
  hCurve: { text: "h(t) = 22 − 20 cos(2πt/8)：中心線 22、振幅 20、周期 8。乗り込みが最小値から始まるので、マイナスの余弦。", facts: () => [['h(0)', `${W.C - W.R} m`], ['h(4)', `${W.C + W.R} m`], [`h(${W.EX})`, `${f(M.h7(W.EX), 2)} m`]] },
  hKey: { text: "モデルを決める点：最小値と最大値から中心線と振幅が、2つの最小値から周期が決まる。", facts: () => [['midline', `${W.C} m`], ['amplitude', `${W.R} m`], ['period', `${W.P} min`]] },
  // 3.8
  tanCircle: { text: "単位円と垂直な直線 x = 1。(1, 0) で円に接していて、正接の名の由来になった直線。", facts: () => [['line', "x = 1"]] },
  tanRay: { text: "x = 1 と交わるまで延ばした動径。その傾き、また直線と交わる高さが tan θ = sin θ / cos θ。", facts: s => [['θ', ang(s.tan)], ["tan θ", f(Math.tan(s.tan), 3)]] },
  tanCurve: { text: "y = tan x：周期 π、零点は kπ、各枝で増加し、各枝でどの実数もちょうど1回とる。", facts: () => [['period', 'π'], ['tan(π/3)', f(Math.tan(M.TAN_EX), 3)]] },
  tanAsym: { text: "cos x = 0 のところに垂直漸近線：x = ±π/2, ±3π/2, …。そこでは動径が垂直で、x = 1 と交わらない。", facts: () => [['asymptotes', "x = π/2 + kπ"]] },
  // 3.9
  iSin: { text: "[−π/2, π/2] に制限した正弦（黒）は、[−1, 1] の各値をちょうど1回とるので、逆関数をもつ。残り（灰色）は除いてある。", facts: () => [['domain', "[−π/2, π/2]"], ['range', '[−1, 1]']] },
  iArc: { text: "y = arcsin x：正弦が x になる [−π/2, π/2] の角。残した正弦の部分を y = x に関して折り返したもの。", facts: () => [['arcsin(1/2)', p(Math.asin(M.INV_EX))], ['arcsin(1)', 'π/2']] },
  iMirror: { text: "直線 y = x。各点の座標を入れ替えると、この直線に関して折り返される：関数の逆をとると、グラフにこうなる。", facts: () => [['line', "y = x"]] },
  iPair: { text: "正弦の点 (θ, sin θ) と、arcsin 上のその双子の点 (sin θ, θ)。y = x に関して互いの鏡像。", facts: s => [['θ', f(s.inv, 3)], ["sin θ", f(Math.sin(s.inv), 3)], ['arcsin(sin θ)', f(Math.asin(Math.sin(s.inv)), 3)]] },
  // 3.10
  eCurve: { text: "正弦の1周期 [0, 2π]。−1 と 1 のあいだの水準は、この周期のあいだに2回これを横切る。", facts: () => [['period', '2π']] },
  eLevel: { text: "水準 y = k と、sin x = k の解：arcsin k と π − arcsin k を [0, 2π) に収めたもの。", facts: s => { const [a, b] = M.solve10(s.eqn); return [['k', f(s.eqn, 3)], ['solutions', `${f(a, 3)}, ${f(b, 3)}`]]; } },
  eSet: { text: "sin x ≥ k の解：曲線が水準上か水準より上にある入力で、x 軸上の青い区間として示す。", facts: s => [['k', f(s.eqn, 3)], ['intervals', M.above10(s.eqn).map(([a, b]) => `[${f(a)}, ${f(b)}]`).join(' ∪ ')]] },
  // 3.11
  rCos: { text: "y = cos x、−1 と 1 のあいだ。その零点が正割の漸近線になり、山と谷が2つのグラフの接するところ。", facts: () => [['range', '[−1, 1]']] },
  rSec: { text: "y = sec x = 1/cos x。cos x が小さいところで sec x は大きく、−1 と 1 のあいだの値は厳密にはとらない。", facts: () => [['sec(π/3)', g(M.sec(M.REC_EX))], ['range', "|y| ≥ 1"]] },
  rAsym: { text: "x = π/2 + kπ に垂直漸近線。そこで cos x = 0 となり、1/cos x は定義されない。", facts: () => [['asymptotes', "x = π/2 + kπ"]] },
  rPair: { text: "1つの入力での cos x（青）とその逆数 sec x（赤）。2つの積はつねに 1。", facts: s => [['x', f(s.recip)], ["cos x", f(Math.cos(s.recip), 3)], ["sec x", f(M.sec(s.recip), 3)]] },
  // 3.12
  idSin2: { text: "y = sin² x：つねに 0 と 1 のあいだで、周期は π。山は π/2 + kπ にある。", facts: s => [["sin² x", f(Math.sin(s.ident) ** 2, 3)]] },
  idCos2: { text: "y = cos² x：sin² x を π/2 ずらしたもの。一方が 1 のとき、他方は 0。", facts: s => [["cos² x", f(Math.cos(s.ident) ** 2, 3)]] },
  idOne: { text: "y = 1：すべての x での和 sin² x + cos² x。これは単位円 x² + y² = 1 の姿を変えたもの。", facts: () => [['sum', '1']] },
  idSlice: { text: "cos² x（青）の上に sin² x（赤）を積んだもの：棒はいつもちょうど 1 に届く。", facts: s => [['x', f(s.ident)], ["cos² x", f(Math.cos(s.ident) ** 2, 3)], ["sin² x", f(Math.sin(s.ident) ** 2, 3)]] },
  // 3.13
  cPt: { text: "点 (3, θ)：角 θ の動径に沿って 3 進んだところ。直交座標では (3 cos θ, 3 sin θ)。", facts: s => { const [x, y] = M.toXY(M.POL.R, s.coord); return [['θ', ang(s.coord)], ["(x, y)", `(${f(x)}, ${f(y)})`]]; } },
  cNeg: { text: "点 (−2, θ)：負の r は後ろ向きに進み、θ の反対側の動径の上に出る。(2, θ + π) と同じ点。", facts: s => { const [x, y] = M.toXY(M.POL.NEG, s.coord); return [['θ', ang(s.coord)], ["(x, y)", `(${f(x)}, ${f(y)})`]]; } },
  cAngle: { text: "角 θ は極軸（x 軸の正の部分）から反時計回りに測る。2π を足しても同じ動径を表す。", facts: s => [['θ', ang(s.coord)], ["度で", `${f(M.deg(s.coord), 1)}°`]] },
  // 3.14
  roseCurve: { text: "r = 3 sin 2θ：長さ3の花びらが4枚の正葉曲線。θ が 0 から 2π まで動くと、1回描かれる。", facts: () => [['petals', '4'], ["最大の r", `θ = π/4 で ${M.ROSE.A}`]] },
  roseTrace: { text: "角 θ の点と、いま描いた軌跡。r が負のときは、θ の反対側の動径の上にある（灰色）。", facts: s => [['θ', ang(s.rose)], ['r', f(M.rRose(s.rose), 3)]] },
  roseGraph: { text: "ふつうの軸に描いた r と θ：周期 π の正弦波。軸より上のそれぞれの山は、その動径上の花びら、下のそれぞれの谷は、反対側の花びら。", facts: s => [['θ', ang(s.rose)], ['r', f(M.rRose(s.rose), 3)]] },
  // 3.15
  lCurve: { text: "r = 1 + 2 cos θ、リマソン。θ = 0 で r = 3、θ = 2π/3 と 4π/3 で r = 0、その間は r が負で、内側のループを描く。", facts: () => [['r(0)', `${M.rLim(0)}`], ['r(π)', `${M.rLim(PI)}`]] },
  lPt: { text: "点と、極からの距離 |r|。|r| が大きくなるときは赤い矢印が外向き、縮むときは内向き。", facts: s => [['θ', ang(s.prate)], ['r', f(M.rLim(s.prate), 3)], ['distance', M.away(s.prate) > 0 ? 'increasing' : 'decreasing']] },
  lGraph: { text: "θ に対する r = 1 + 2 cos θ。軸より上で上昇中、または下で下降中のとき、点は極から離れる。", facts: s => [['θ', ang(s.prate)], ['r', f(M.rLim(s.prate), 3)]] },
  lChord: { text: "θ = 0 から π/2 までの割線：r は 3 から 1 になるので、平均変化率は −2/(π/2) = 1ラジアンあたり −4/π。", facts: () => [["平均変化率", f(M.avgRate(M.rLim, ...M.PR_IV), 3)]] },
};
