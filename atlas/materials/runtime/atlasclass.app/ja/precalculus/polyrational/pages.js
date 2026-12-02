// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sign = v => v > 0 ? '+' : '−';
const [X6, Y6] = M.WIN6;
const FIN = M.FIN12, DOMF = M.dom12(FIN), RANF = M.range12(FIN);

export const PAGES = [
  {
    kicker: "第1章", title: "多項式関数と有理関数", sub: "入力に応じて出力がどう変わるか",
    body: `
      <p class="lede">関数は、すべての入力に1つの出力を対応させます。プレカルキュラスでは、入力が変わるとき出力がどう<b>変化</b>するかを調べます。どこで増減するか、どれだけ速いか、はるか遠くで何が起こるか、です。</p>
      <p>グラフは3次関数 ${tex.inline(String.raw`p(x) = \tfrac{1}{2}(x + 2)(x - 1)(x - 3)`)} です。因数から<b>零点</b> ${M.ZEROS0.map(z => g(z)).join(', ')} がわかります。そこでグラフは <i>x</i> 軸と交わります。赤い<b>割線</b>が曲線に沿って動きます。その傾きが、区間での<b>平均変化率</b>です。[${M.EX0[0]}, ${M.EX0[1]}] では：</p>
      <div class="eq">${tex(String.raw`\frac{p(${M.EX0[1]}) - p(${M.EX0[0]})}{${M.EX0[1]} - ${M.EX0[0]}} = \frac{${g(M.p0(M.EX0[1]))} - ${g(M.p0(M.EX0[0]))}}{${M.EX0[1] - M.EX0[0]}} = ${g(M.aroc(M.p0, ...M.EX0))}`)}</div>
      <p>この章は AP Precalculus の Unit 1 で、試験で最も大きな単元です（約 30–40%）。<b>多項式</b>関数（<i>x</i> のべきの和）と<b>有理</b>関数（多項式を多項式で割ったもの）を扱う道具をつくります。変化率、零点、端での振る舞い、漸近線と穴、変換、そして最後に、実際のデータをモデル化する関数を選んでつくることです。</p>`,
    cam: cam('open', 15, { az: -10, el: 5 }), lit: 'sec0', look: {}, scene: 'open',
    fig: "3次関数、その零点、そして割線",
  },
  {
    kicker: '1.1', title: "連動する変化", sub: "入力と出力が、ともに変わる",
    body: `
      <p class="lede">関数 <i>f</i> は、入力 <i>x</i> を1つの出力 <i>f</i>(<i>x</i>) に送ります。入力が変わると、出力もそれにつれて連動して変わります。グラフは両方を同時に見せます。入力は <i>x</i> 軸に沿って、出力は高さとして表されます。</p>
      <p><i>x</i> が動くのにつれて、${tex.inline("f(x) = x^3 - 3x")} 上の点を追ってみましょう。灰色の補助線が、入力を <i>x</i> 軸へ、出力を <i>y</i> 軸へ運びます。</p>
      ${rows(["<i>x</i>", ...M.TABLE1.map(x => g(x))], [["<i>f</i>(<i>x</i>)", ...M.TABLE1.map(x => g(M.f1(x)))]])}
      <p>ある区間で入力が増えるにつれて出力がつねに増えるとき、<i>f</i> はその区間で<b>増加</b>しているといいます。区間内のすべての <i>a</i> &lt; <i>b</i> について <i>f</i>(<i>a</i>) &lt; <i>f</i>(<i>b</i>) が成り立つことです。出力がつねに減るなら<b>減少</b>しています。ここでは <i>f</i> は <i>x</i> &lt; ${M.TURN1[0]} で増加（赤）し、${M.TURN1[0]} と ${M.TURN1[1]} のあいだで減少（青）し、${M.TURN1[1]} より後でまた増加します。</p>
      <p>出力は、グラフが <i>x</i> 軸の上にあるところで<b>正</b>、下にあるところで<b>負</b>です。<b>零点</b>、つまり <i>f</i>(<i>x</i>) = 0 となる入力で符号が変わります。ここでは 0 と ±√3 ≈ ±${f(M.ZERO1)} です。</p>
      <p>身近な場面でも同じ言葉が使えます。花びんに一定の速さで水を注ぐと、水の深さは増えますが、細いところでは速く、太いところではゆっくり増えます。体積に対する深さのグラフは、2つの量がいっしょにどう変わるかを描いた絵です。</p>`,
    cam: cam('tandem', 14.5, { az: 8 }), lit: 'tdPt', look: {}, scene: 'tandem',
    fig: "入力と、その出力",
  },
  {
    kicker: '1.2', title: "変化率", sub: "割線の傾きと、1点での傾き",
    body: `
      <p class="lede">[<i>a</i>, <i>b</i>] での <i>f</i> の<b>平均変化率</b>は、入力の変化に対する出力の変化の比で、(<i>a</i>, <i>f</i>(<i>a</i>)) から (<i>b</i>, <i>f</i>(<i>b</i>)) への割線の傾きです。</p>
      <div class="eq">${tex(String.raw`\frac{f(b) - f(a)}{b - a}`)}</div>
      <p><b>1点での変化率</b>は、その点のまわりのどんどん小さくなる区間での平均変化率で近似できます。<i>x</i> = ${M.A2} での ${tex.inline(String.raw`f(x) = \tfrac{1}{2}x^2`)} について、[${M.A2} − <i>h</i>, ${M.A2}]（青）と [${M.A2}, ${M.A2} + <i>h</i>]（赤）での割線を考えます：</p>
      ${rows(["<i>h</i>", ...M.HS2.map(h => g(h))], [['left', ...M.HS2.map(h => g(M.aroc(M.f2, M.A2 - h, M.A2), 4))], ['right', ...M.HS2.map(h => g(M.aroc(M.f2, M.A2, M.A2 + h), 4))]])}
      <p>2つの列は、両側から ${M.RATE2} に迫ります。<i>x</i> = ${M.A2} での変化率は ${M.RATE2} で、破線の接線の傾きです。<i>x</i> = ${M.B2} でも同じ計算をすると ${M.RATE2B} になります。</p>
      <p>2つを比べると、${M.A2} での変化率は ${M.B2} での変化率より大きいので、<i>x</i> が大きくなるにつれてグラフは急になります。覚えておきたい関係が2つあります。</p>
      <ul class="rules">
        <li>変化率が正なら、そこで <i>f</i> は増加しています。負なら減少しています。</li>
        <li>変化率が増加しているところでは、グラフは<b>下に凸</b>（このグラフのように上向きに曲がる）です。変化率が減少しているところでは、<b>上に凸</b>です。</li>
      </ul>`,
    cam: cam('rates', 14.5, { az: -8 }), lit: 'rtSec', look: {}, scene: 'rates',
    fig: "両側から迫る割線",
  },
  {
    kicker: '1.3', title: "1次関数と2次関数の変化率", sub: "一定の変化と、一定の割合で変わる変化",
    body: `
      <p class="lede">入力を等しい幅ずつ動かして、出力を見ましょう。変化のパターンから、1次関数と2次関数を見分けられます。</p>
      ${rows(["<i>x</i>", ...M.XS3.map(String)], [["2<i>x</i> + 1", ...M.XS3.map(x => g(M.L3(x)))], ['change', ...M.D1L.map(d => sign(d) + Math.abs(d))], ["<i>x</i>² − 4<i>x</i> + 5", ...M.XS3.map(x => g(M.Q3(x)))], ['change', ...M.D1Q.map(d => sign(d) + Math.abs(d))], ["変化の変化", ...M.D2Q.map(d => sign(d) + Math.abs(d))]])}
      <p><b>1次</b>：平均変化率はどの区間でも同じで、傾き ${M.D1L[0]} です。入力の歩みが等しければ、出力の変化も等しくなります。</p>
      <p><b>2次</b>：長さの等しい連続した区間での平均変化率は ${M.D1Q.map(d => g(d)).join(', ')} です。一定ではありませんが、1歩あたり ${M.D2Q[0]} という一定の割合で変わります。${tex.inline("ax^2 + bx + c")} で歩みが1のとき、その一定の値は 2<i>a</i> です。</p>
      <p>変化率から頂点の位置もわかります。変化率は <i>x</i> = 2 まで負（関数は減少）で、それ以降は正（増加）なので、最小値は <i>x</i> = 2 にあります。変化率が増えているので放物線は下に凸です。<i>a</i> &lt; 0 なら変化率は減少し、上に凸になります。</p>`,
    cam: cam('linquad', 18.5, { az: 6, dy: 0.2 }), lit: 'lqQSteps', look: {}, scene: 'linquad',
    fig: "等しい歩み、2つのパターン",
  },
  {
    kicker: '1.4', title: "多項式関数と変化率", sub: "折り返し点、変曲点、全体での最大・最小",
    body: `
      <p class="lede"><b>多項式関数</b>は ${tex.inline(String.raw`p(x) = a_n x^n + a_{n-1}x^{n-1} + \dots + a_1 x + a_0`)} で、係数は実数、<i>a<sub>n</sub></i> ≠ 0 です。その<b>次数</b>は <i>n</i>、<i>a<sub>n</sub></i> は<b>最高次の係数</b>です。0 でない定数は次数 0 の多項式です。</p>
      <p>グラフは ${tex.inline(String.raw`p(x) = \tfrac{1}{4}x^4 - 2x^2 + 1`)} です。赤い線は曲線の傾き、つまり変化率に合わせて動きます：</p>
      <ul class="rules">
        <li><b>極大</b>は、変化率が正から負に変わるところ：(${M.MAX4}, ${g(M.VMAX4)})。</li>
        <li><b>極小</b>は、負から正に変わるところ：(${g(M.MIN4[0])}, ${g(M.VMIN4)}) と (${M.MIN4[1]}, ${g(M.VMIN4)})。</li>
        <li><b>変曲点</b>は、変化率が増加から減少へ、またはその逆に変わるところで、凹凸が変わります：<i>x</i> = ±2/√3 ≈ ±${f(M.INF4)} です。</li>
      </ul>
      <p>関数がとる最も小さい値 ${g(M.VMIN4)} が<b>最小値</b>（全体での最小）です。偶数次の多項式には、必ず最大値か最小値のどちらかがあります（ここのように <i>a<sub>n</sub></i> &gt; 0 なら最小値）。奇数次の多項式にはどちらもありません。出力が ∞ と −∞ の両方へ伸びるからです。</p>
      <p>零点は ±(√3 − 1) ≈ ±${f(M.ZEROS4[2])} と ±(√3 + 1) ≈ ±${f(M.ZEROS4[3])} です。定数でない多項式の相異なる2つの実数の零点のあいだには、必ず極大か極小があります。ここでは ${g(M.MIN4[0])} に極小、${M.MAX4} に極大、${M.MIN4[1]} に極小があります。</p>`,
    cam: cam('polyrate', 15, { az: -6 }), lit: 'p4Tan', look: {}, scene: 'polyrate',
    fig: "4次関数の折り返し点",
  },
  {
    kicker: '1.5', title: "多項式関数と複素数の零点", sub: "次数 n なら n 個の零点（重複度を数えて）",
    body: `
      <p class="lede">次数 <i>n</i> の多項式には、重複度を数えてちょうど <i>n</i> 個の複素数の零点があります。実数のものも、そうでないものもあります。</p>
      <p>次数が 2 + 1 + 2 = ${M.DEG5} の ${tex.inline(String.raw`p(x) = \tfrac{1}{10}(x + 2)^2(x - 1)(x^2 + 1)`)} を考えます。その零点は：</p>
      ${rows(['zero', 'multiplicity', "グラフ上"], [['−2', '2', "<i>x</i> 軸に触れるが、横切らない"], ['1', '1', "<i>x</i> 軸を横切る"], ["<i>i</i>, −<i>i</i>", "各1", "<i>x</i> 切片なし：実数ではない"]])}
      <ul class="rules">
        <li><i>a</i> が <i>p</i> の零点であることと、(<i>x</i> − <i>a</i>) が <i>p</i>(<i>x</i>) の因数であることは同値です。<i>a</i> が実数なら、(<i>a</i>, 0) は <i>x</i> 切片です。</li>
        <li>(<i>x</i> − <i>a</i>) が <i>k</i> 回現れるとき、<i>a</i> の<b>重複度</b>は <i>k</i> です。重複度が偶数の実数の零点では、グラフは軸に触れて戻ります。奇数なら軸を横切ります。</li>
        <li>係数が実数のとき、実数でない零点は<b>共役な組</b>で現れます。<i>a</i> + <i>bi</i> が零点なら、<i>a</i> − <i>bi</i> も零点です。</li>
      </ul>
      <p>図は最後の因数を ${tex.inline("x^2 + q")} に取り替えて、<i>q</i> を動かします。<i>q</i> &lt; 0 のとき零点 ±√(−<i>q</i>) は実数で、2つの赤い <i>x</i> 切片になります。<i>q</i> = 0 で重なり、そのあと2つそろって実軸を離れ、虚軸の上と下へ ±<i>i</i>√<i>q</i> として動きます。次数も、零点の個数も、変わりません。</p>
      <p><b>偶関数と奇関数。</b>すべての <i>x</i> について <i>f</i>(−<i>x</i>) = <i>f</i>(<i>x</i>) なら <i>f</i> は<b>偶関数</b>（<i>y</i> 軸に関して対称）で、1.4 の ${tex.inline(String.raw`\tfrac{1}{4}x^4 - 2x^2 + 1`)} がそうです。<i>f</i>(−<i>x</i>) = −<i>f</i>(<i>x</i>) なら<b>奇関数</b>（原点に関して対称）で、1.1 の ${tex.inline("x^3 - 3x")} がそうです。偶数次の項だけの多項式は偶関数、奇数次の項だけなら奇関数です。</p>`,
    cam: cam('complex', 20, { az: 6, dx: 0.3 }), lit: 'cxPair', look: {}, scene: 'complex',
    fig: "実数の零点と共役な組",
  },
  {
    kicker: '1.6', title: "多項式関数と端での振る舞い", sub: "はるか遠くでは、最高次の項がすべてを決める",
    body: `
      <p class="lede">関数の<b>端での振る舞い</b>とは、<i>x</i> → ∞ と <i>x</i> → −∞ のときの出力の動きです。多項式では、最高次の項だけで決まります。</p>
      <p>赤い曲線は ${tex.inline('p(x) = -x^3 + 3x^2 + x - 3 = -(x + 1)(x - 1)(x - 3)')} です。それを囲む表示範囲は、${M.ZOOM6} 倍の大きさまで広がって元に戻ります。軸の数字を見てください。縮小して見ると、零点は原点に集まり、波打ちは消えて、曲線は最高次の項 ${tex.inline('-x^3')}（青）に重なります。<i>x</i> = ${X6 * M.ZOOM6} では、<i>p</i>(<i>x</i>) は −<i>x</i>³ の ${f(M.p6(X6 * M.ZOOM6) / M.lead6(X6 * M.ZOOM6), 3)} 倍です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \lim_{x\to\infty} p(x) &= -\infty \\ \lim_{x\to -\infty} p(x) &= \infty \end{aligned}`)}</div>
      ${rows(['', "<i>a<sub>n</sub></i> &gt; 0", "<i>a<sub>n</sub></i> &lt; 0"], [["<i>n</i> が偶数", "両端とも上向き", "両端とも下向き"], ["<i>n</i> が奇数", "左は下向き、右は上向き", "左は上向き、右は下向き"]])}
      <p>理由は、${tex.inline(String.raw`p(x) = -x^3\left(1 - \tfrac{3}{x} - \tfrac{1}{x^2} + \tfrac{3}{x^3}\right)`)} で、|<i>x</i>| が大きくなるにつれて、かっこの中の 1 より後の項はすべて 0 に縮むからです。極限の記法は、「<i>x</i> が限りなく増えるとき、<i>p</i>(<i>x</i>) は限りなく減る」と読みます。</p>`,
    cam: cam('endpoly', 14.5, { az: -6 }), lit: 'endP', look: {}, scene: 'endpoly',
    fig: "最高次の項までズームアウト",
  },
  {
    kicker: '1.7', title: "有理関数と端での振る舞い", sub: "最高次の項の比",
    body: `
      <p class="lede"><b>有理関数</b>は多項式の比 ${tex.inline(String.raw`r(x) = \dfrac{p(x)}{q(x)}`)} で、<i>q</i> は 0 でない多項式です。はるか遠くでは、どちらの多項式も最高次の項のように振る舞うので、<i>r</i> は2つの最高次の項の比のように振る舞います。</p>
      ${rows(['degrees', "水平漸近線", "はるか遠く"], [["分子 &lt; 分母", "<i>y</i> = 0", "3<i>x</i>/(<i>x</i>² + 1) ≈ 3/<i>x</i> → 0"], ["分子 = 分母", "<i>y</i> = 最高次の係数の比", "(2<i>x</i>² − 1)/(<i>x</i>² + 2) ≈ 2<i>x</i>²/<i>x</i>² = 2"], ["分子 &gt; 分母", "なし；多項式のように振る舞う", "(<i>x</i>² + <i>x</i> + 1)/(<i>x</i> − 1) ≈ <i>x</i>²/<i>x</i> = <i>x</i>"]])}
      <p>どのシートでも、赤と青の点が −∞ と ∞ に向かって走り、赤い破線に沿って落ち着きます。次数が等しいとき、${tex.inline(String.raw`r(100) = ${g(M.r7b(100), 4)}`)}：2 に近づきますが、下からは決して 2 に届きません。</p>
      <div class="eq">${tex(String.raw`\lim_{x\to\pm\infty} \frac{2x^2 - 1}{x^2 + 2} = 2`)}</div>
      <p>分子の次数が分母の次数よりちょうど1大きいとき、グラフは<b>斜め漸近線</b>、つまり割り算（1.11）で求まる直線 <i>y</i> = <i>mx</i> + <i>b</i> に近づきます。ここでは <i>y</i> = <i>x</i> + ${M.SLANT7[1]} です。グラフは水平漸近線や斜め漸近線を横切ることがあります。漸近線が表すのは両端の様子だけです。</p>`,
    cam: cam('endrat', 19.5, { az: 6, dy: 0.1 }), lit: 'erEq', look: {}, scene: 'endrat',
    fig: "次数の3つの場合",
  },
  {
    kicker: '1.8', title: "有理関数と零点", sub: "分子が 0 で、分母が 0 でないところ",
    body: `
      <p class="lede">${tex.inline(String.raw`r(x) = \dfrac{p(x)}{q(x)}`)} の実数の零点とは、分子 <i>p</i> の実数の零点のうち <i>r</i> の定義域に入るもの、つまり <i>p</i> が 0 で <i>q</i> が 0 でない入力です。</p>
      <p>${tex.inline(String.raw`r(x) = \dfrac{(x + 2)(x - 1)}{(x + 1)(x - 3)}`)} の零点は ${M.ZEROS8.map(z => g(z)).join(' and ')} です。入力 ${M.VA8.map(z => g(z)).join(' and ')} は定義域に入りません。そこでは分母が 0 になり、グラフには垂直漸近線があります（1.9）。</p>
      <p>出力の符号が変われるのは、零点か、<i>r</i> が定義されないところだけです。そこで、この4つの入力が数直線を区間に切り分け、各区間で1つ試しの入力を選べば、その区間全体の符号がわかります：</p>
      ${rows(['interval', "<i>x</i> &lt; −2", "−2 &lt; <i>x</i> &lt; −1", "−1 &lt; <i>x</i> &lt; 1", "1 &lt; <i>x</i> &lt; 3", "<i>x</i> &gt; 3"], [["試しの <i>x</i>", ...M.TEST8.map(x => g(x))], ["<i>r</i>(<i>x</i>)", ...M.TEST8.map(x => g(M.r8(x), 2))], ['sign', ...M.TEST8.map(x => sign(M.r8(x)))]])}
      <p>これで不等式が解けます。${tex.inline(String.raw`r(x) \ge 0`)} となるのは、グラフが軸上か軸より上にある赤い部分で、<i>x</i> ≤ −2、または −1 &lt; <i>x</i> ≤ 1、または <i>x</i> &gt; 3 です。零点は含まれ（そこでは <i>r</i> = 0）、漸近線は決して含まれません。</p>
      <p>分子の零点が分母の零点でもあるとき、それは <i>r</i> の零点ではありません。穴か漸近線になります（1.10）。</p>`,
    cam: cam('ratzero', 16, { az: -6 }), lit: 'r8Zeros', look: {}, scene: 'ratzero',
    fig: "零点と符号表",
  },
  {
    kicker: '1.9', title: "有理関数と垂直漸近線", sub: "分母が 0 で、そのままのところ",
    body: `
      <p class="lede"><i>a</i> が分母の実数の零点で分子の零点ではないとき、または分母の零点で重複度が分子より高いとき、直線 <i>x</i> = <i>a</i> は <i>r</i> の<b>垂直漸近線</b>です。その近くで出力は限りなく大きくなります。</p>
      <p>${tex.inline(String.raw`r(x) = \dfrac{4}{(x + 1)(x - 2)^2}`)} では、分母は ${M.VA9.map(z => g(z)).join(' and ')} で 0 になり、分子は決して 0 になりません：</p>
      ${rows(["<i>x</i>", '−1.01', '−0.99', '1.99', '2.01'], [["<i>r</i>(<i>x</i>)", ...[-1.01, -0.99, 1.99, 2.01].map(x => g(M.r9(x), 0))]])}
      <div class="eq">${tex(String.raw`\begin{aligned} \lim_{x\to -1^-} r(x) &= -\infty \\ \lim_{x\to -1^+} r(x) &= \infty \\ \lim_{x\to 2^\pm} r(x) &= \infty \end{aligned}`)}</div>
      <p>両側の符号は因数からわかります。<i>x</i> = −1 の近くでは因数 <i>x</i> + 1 の符号が変わるので、両側は反対向きに行きます。<i>x</i> = 2 の近くでは因数が2乗で両側とも正なので、両側とも上に向かいます。重複度が奇数なら反対向き、偶数なら同じ向きです。</p>
      <p>${tex.inline(String.raw`\lim_{x\to a^+}`)} は <i>x</i> が <i>a</i> より大きい値を通って右から <i>a</i> に近づくことを意味します。${tex.inline(String.raw`\lim_{x\to a^-}`)} は左から近づくことです。</p>`,
    cam: cam('vasym', 15, { az: 8 }), lit: 'vaEven', look: {}, scene: 'vasym',
    fig: "奇数と偶数の漸近線",
  },
  {
    kicker: '1.10', title: "有理関数と穴", sub: "約分される因数",
    body: `
      <p class="lede"><i>a</i> が分子と分母の両方の零点で、分子の重複度が分母の重複度以上のとき、グラフは <i>x</i> = <i>a</i> に<b>穴</b>をもちます。1点だけが抜けています。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} r(x) &= \frac{x^2 + x - 6}{x^2 - x - 2} \\ &= \frac{(x - 2)(x + 3)}{(x - 2)(x + 1)} \\ &= \frac{x + 3}{x + 1}, \quad x \ne 2 \end{aligned}`)}</div>
      <p>因数 <i>x</i> − 2 は分子と分母に1回ずつあるので約分され、<i>x</i> = ${M.HOLE10[0]} は穴です。その高さは、約分した式がそこで与える値で、両側から近づく極限でもあります：</p>
      <div class="eq">${tex(String.raw`\lim_{x\to 2} r(x) = \frac{2 + 3}{2 + 1} = \frac{5}{3}`)}</div>
      <p>因数 <i>x</i> + 1 は約分されないので、<i>x</i> = ${M.VA10} は垂直漸近線です。<i>x</i> + 3 が分子に残るので、<i>x</i> = ${M.ZERO10} が唯一の零点です。2 は分子を 0 にしますが、零点ではないことに注意しましょう。</p>
      <p>分母の重複度のほうが高いと、約分しても分母に因数が残り、結果は穴ではなく漸近線になります：${tex.inline(String.raw`\dfrac{x - 2}{(x - 2)^2} = \dfrac{1}{x - 2}`)} は <i>x</i> = 2 に垂直漸近線をもちます。</p>`,
    cam: cam('holes', 15.5, { az: -8 }), lit: 'hlHole', look: {}, scene: 'holes',
    fig: "(2, 5/3) の穴",
  },
  {
    kicker: '1.11', title: "多項式と有理式の同値な表現", sub: "因数分解、標準形、割り算、展開",
    body: `
      <p class="lede">同じ関数も、いくつかの書き方ができます。それぞれの形が、ほかの形では隠れていることを見せてくれます。</p>
      <ul class="rules">
        <li><b>標準形</b> ${tex.inline("x^3 - 2x^2 - 5x + 6")} は、最高次の項（端での振る舞い）と <i>y</i> 切片 6 を示します。</li>
        <li><b>因数分解した形</b> ${tex.inline("(x + 2)(x - 1)(x - 3)")} は、零点を示し、有理関数では漸近線と穴も示します。</li>
      </ul>
      <p><b>多項式の割り算</b>（筆算）は、有理関数を多項式と余りの分数の和に書き直します。${tex.inline("x^2 + x + 1")} を ${tex.inline("x - 1")} で割ります。<i>x</i>(<i>x</i> − 1) が <i>x</i>² − <i>x</i> を取り去って 2<i>x</i> + 1 が残り、2(<i>x</i> − 1) が 2<i>x</i> − 2 を取り去って ${M.REM11} が残ります。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x^2 + x + 1 = (x - 1)(x + ${M.Q11[1]}) + ${M.REM11} \\ \frac{x^2 + x + 1}{x - 1} = x + ${M.Q11[1]} + \frac{${M.REM11}}{x - 1} \end{gathered}`)}</div>
      <p>|<i>x</i>| が大きくなるにつれて余りの項（青いすきま）は 0 に縮むので、商 <i>y</i> = <i>x</i> + ${M.Q11[1]} が斜め漸近線です。一般に、<i>p</i> = <i>q</i>·<i>s</i> + <i>t</i> ならば <i>p</i>/<i>q</i> = <i>s</i> + <i>t</i>/<i>q</i> です。余りが 0 なら、割る式は因数です。</p>
      <p><b>二項定理</b>は、パスカルの三角形の第 <i>n</i> 行の数（それぞれ上の2つの数の和）を使って ${tex.inline("(a + b)^n")} を展開します：</p>
      <div class="eq">${tex(String.raw`(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k`)}</div>
      <p>第 ${M.BIN11} 行は ${M.PASCAL[M.BIN11].join(', ')} なので、${tex.inline(String.raw`(x + ${M.B11})^${M.BIN11} = x^3 + 3x^2(${M.B11}) + 3x(${M.B11})^2 + ${M.B11}^3 = x^3 + ${M.binTerms(M.BIN11, M.B11)[1]}x^2 + ${M.binTerms(M.BIN11, M.B11)[2]}x + ${M.binTerms(M.BIN11, M.B11)[3]}`)} です。</p>`,
    cam: cam('equiv', 21, { az: 6, dx: 0.1 }), lit: 'eqGap', look: {}, scene: 'equiv',
    fig: "割り算とパスカルの三角形",
  },
  {
    kicker: '1.12', title: "関数の変換", sub: "平行移動、拡大縮小、折り返し",
    body: `
      <p class="lede">もとになる関数 <i>f</i> のグラフを移動したり伸ばしたりして、新しい関数をつくれます。赤いグラフは ${tex.inline(String.raw`g(x) = a\,f\big(b(x - h)\big) + k`)} で、[−2, 2] の灰色の ${tex.inline("f(x) = x^3 - 3x")} からつくります。図は <i>h</i>、<i>k</i>、<i>a</i>、<i>b</i> を1つずつ変えます。</p>
      ${rows(['form', "<i>f</i> のグラフは"], [["<i>f</i>(<i>x</i>) + <i>k</i>", "縦方向に <i>k</i> だけ平行移動（<i>k</i> &gt; 0 なら上へ）"], ["<i>f</i>(<i>x</i> − <i>h</i>)", "横方向に <i>h</i> だけ平行移動（<i>h</i> &gt; 0 なら右へ）。<i>f</i>(<i>x</i> + <i>h</i>) は左へ動かす"], ["<i>a</i>·<i>f</i>(<i>x</i>)", "縦方向に |<i>a</i>| 倍に拡大。<i>a</i> &lt; 0 なら <i>x</i> 軸に関して折り返す"], ["<i>f</i>(<i>bx</i>)", "横方向に 1/|<i>b</i>| 倍に拡大。<i>b</i> &lt; 0 なら <i>y</i> 軸に関して折り返す"]])}
      <p>足し算による変化は平行移動、掛け算による変化は拡大縮小です。<i>f</i> の外側の変化は出力に作用し、見た目どおりに動きます。内側の変化は入力に作用し、逆に動きます。<i>x</i> − ${FIN.h} は右へ動かし、<i>b</i> = ${FIN.b} はグラフの幅を半分に縮めます。</p>
      <p>定義域と値域もグラフとともに動きます。図の最後では、<i>h</i> = ${FIN.h}、<i>k</i> = ${FIN.k}、<i>a</i> = ${FIN.a}、<i>b</i> = ${FIN.b} です：</p>
      <div class="eq">${tex(String.raw`g(x) = ${FIN.a}\,f\big(${FIN.b}(x - ${FIN.h})\big) + ${FIN.k}`)}</div>
      <p>定義域 [−2, 2] は 1/${FIN.b} に縮められ、${FIN.h} だけずれて [${g(DOMF[0])}, ${g(DOMF[1])}] になります。値域 [−2, 2] は ${FIN.a} 倍に伸ばされ、上へ ${FIN.k} ずれて [${g(RANF[0])}, ${g(RANF[1])}] になります。軸上の青い帯が両方を示しています。</p>`,
    cam: cam('transform', 15, { az: -6, dy: 0.2 }), lit: 'tfLive', look: {}, scene: 'transform',
    fig: "g(x) = a·f(b(x − h)) + k",
  },
  {
    kicker: '1.13', title: "関数モデルの選択と前提の明示", sub: "どの種類の関数が合うか、どの定義域で",
    body: `
      <p class="lede">データをモデル化するには、変化のパターンがデータと一致する種類の関数を選び、そのうえでモデルが意味をもつ前提と定義域を述べます。</p>
      <p>ボールを真上に投げ上げ、1秒ごとに高さを測ります（架空のデータ）：</p>
      ${rows(["<i>t</i> (s)", ...M.T13.map(String)], [["<i>h</i> (m)", ...M.H13.map(h => g(h))], ['change', ...M.D1_13.map(d => g(d))], ["変化の変化", ...M.D2_13.map(d => g(d))]])}
      <p>1階の差は一定ではないので、1次のモデルは誤りです。最初の2点を通る破線は、<i>t</i> = 4 で ${g(M.lin13(4))} m と予測しますが、測定値は ${g(M.H13[4])} m です。2階の差は一定で ${g(M.D2_13[0])} なので、2次関数がぴったり合います：</p>
      <div class="eq">${tex(String.raw`h(t) = -5t^2 + 20t + 1`)}</div>
      <ul class="rules">
        <li><b>1次</b>：変化率がほぼ一定。</li>
        <li><b>2次</b>：変化率がほぼ一定の割合で変わる、またはデータが上がってから下がり、1つの極値に関してほぼ対称。</li>
        <li><b>3次</b>以上：折り返しがもっと多い、または変化率そのものの変化率が変わる。</li>
        <li><b>区分的</b>：入力の区間ごとにパターンが違う。</li>
        <li><b>有理</b>：反比例する量、またはある値に近づいて落ち着く量。</li>
      </ul>
      <p><b>前提。</b>このモデルは空気抵抗を無視し、ボールが空中にあるあいだ、つまり投げた時から <i>h</i>(<i>t</i>) = 0 になるまでの 0 ≤ <i>t</i> ≤ ${f(M.LAND13)} でのみ成り立ちます。この定義域の外では、出力（負の高さ）は意味をもちません。</p>`,
    cam: cam('select', 14.5, { az: 6 }), lit: 'selModel', look: {}, scene: 'select',
    fig: "合わない直線と、合う放物線",
  },
  {
    kicker: '1.14', title: "関数モデルの構成と応用", sub: "状況から関数へ、そして状況へ戻る",
    body: `
      <p class="lede">モデルをつくるとは、入力に名前をつけ、状況の図形やルールから出力を入力で表し、状況が許す定義域を見つけることです。そのうえで、モデルが問いに答えてくれます。</p>
      <p>${M.L14} × ${M.W14} インチの紙の四隅から <i>x</i> × <i>x</i> の正方形を切り取り、側面を折り上げます。箱の深さは <i>x</i>、長さは ${M.L14} − 2<i>x</i>、幅は ${M.W14} − 2<i>x</i> です：</p>
      <div class="eq">${tex(String.raw`\begin{gathered} V(x) = x(${M.L14} - 2x)(${M.W14} - 2x) \\ ${M.DOM14[0]} < x < ${M.DOM14[1]} \end{gathered}`)}</div>
      <p>定義域は状況から決まります。切り取りの大きさは正でなければならず、${M.W14} インチの辺は <i>x</i> = ${M.DOM14[1]} でなくなります。3次関数のそれ以外の振る舞い（その先の負の体積）は、モデルの外です。</p>
      <ul class="rules">
        <li><b>最大の箱</b>：グラフ（または電卓）から、最大は <i>x</i> ≈ ${f(M.XMAX14)} in、<i>V</i> ≈ ${f(M.VMAX14, 1)} in³ にあります。</li>
        <li><b>${M.GOAL14} in³ の箱</b>：<i>V</i>(<i>x</i>) = ${M.GOAL14} を解きます。解の1つは正確に <i>x</i> = ${g(M.SOL14[0])}：${g(M.SOL14[0])} · ${M.L14 - 2 * M.SOL14[0]} · ${M.W14 - 2 * M.SOL14[0]} = ${M.GOAL14}。もう1つは <i>x</i> ≈ ${f(M.SOL14[1])} です。</li>
      </ul>
      <p>ほかのモデルも同じようにつくります。次数 <i>n</i> の多項式は、入力がすべて異なる <i>n</i> + 1 個の点を通るように当てはめられます。有理モデルは、1個あたりの平均費用 ${tex.inline(String.raw`C(n) = \dfrac{500 + 3n}{n}`)} ドルのような比に向いていて、その水平漸近線 3 は、固定費の $500 が薄まったあとの1個あたりの費用です。答えは必ず状況の単位で述べ、状況の限界に照らして確かめましょう。</p>`,
    cam: cam('model', 18.5, { az: -6, dx: 0.5 }), lit: 'mdBox', look: {}, scene: 'model',
    fig: "口の開いた箱と、その体積",
  },
];

const r = (x, n = 3) => g(x, n);
const sw = s => s.c;
export const PLATES = {
  // opener
  cubic0: { text: "3次の多項式：3つの1次の因数があるので、零点は3つ。極大まで上がり、極小まで下がり、そのあとはずっと上がり続ける。", facts: () => [['p(0)', r(M.p0(0))], ['degree', '3']] },
  zeros0: { text: "因数 x − a はそれぞれ x = a に零点をつくる。どれも重複度が1なので、グラフはそれぞれで x 軸を横切る。", facts: () => M.ZEROS0.map(z => [`p(${g(z)})`, '0']) },
  sec0: { text: "区間の両端で曲線を通る直線。その傾き、つまり入力の変化に対する出力の変化が、そこでの平均変化率。", facts: s => { const a = M.sec0(sw(s)), b = a + M.W0; return [['interval', `[${r(a, 2)}, ${r(b, 2)}]`], ['slope', r(M.aroc(M.p0, a, b), 2)]]; } },
  // 1.1
  tdUp: { text: "f が増加しているところ：入力が大きいほど、出力はつねに大きい。", facts: () => [['increasing', `x < ${M.TURN1[0]}, x > ${M.TURN1[1]}`]] },
  tdDown: { text: "f が減少しているところ：(−1, 2) から (1, −2) まで、入力が大きいほど出力は小さい。", facts: () => [['decreasing', `${M.TURN1[0]} < x < ${M.TURN1[1]}`]] },
  tdPt: { text: "1つの入力とその出力。入力が右へ動くとき、出力が上がるか下がるかを見る。", facts: s => { const x = M.pt1(sw(s)); return [['x', r(x, 2)], ['f(x)', r(M.f1(x), 2)]]; } },
  // 1.2
  rtCurve: { text: "f(x) = x²/2。任意の x での変化率は x そのものなので、右へ行くほど急になる。", facts: () => [[`f(${M.A2})`, r(M.f2(M.A2))]] },
  rtPoint: { text: "変化率を知りたい点。1点だけでは変化はわからず、近くの点があってわかる。", facts: () => [['point', `(${M.A2}, ${r(M.f2(M.A2))})`]] },
  rtSec: { text: "[2 − h, 2] と [2, 2 + h] での割線。左側の傾きは 2 での変化率より少し小さく、右側は少し大きい。h が小さくなると、どちらも迫ってくる。", facts: s => { const h = M.h2(sw(s)); return [['h', r(h)], ["左側の傾き", r(M.aroc(M.f2, M.A2 - h, M.A2))], ["右側の傾き", r(M.aroc(M.f2, M.A2, M.A2 + h))]]; } },
  rtTan: { text: "(2, 2) での接線 y = 2x − 2。その傾きが x = 2 での変化率。", facts: () => [['slope', `${M.RATE2}`]] },
  // 1.3
  lqLine: { text: "y = 2x + 1。グラフは直線で、どこでも変化率は同じ 2。", facts: () => [['slope', `${M.D1L[0]}`]] },
  lqQuad: { text: "y = x² − 4x + 5 = (x − 2)² + 1。頂点 (2, 1) は、変化が負から正に変わるところ。", facts: () => [['vertex', '(2, 1)']] },
  lqLSteps: { text: "灰色の横の幅はどれも1、赤い縦の増加は出力の変化。直線ではすべて等しい。", facts: () => [['changes', M.D1L.join(', ')]] },
  lqQSteps: { text: "放物線では、増加量が1歩ごとに同じ量だけ大きくなる：2階の差は一定。", facts: () => [['changes', M.D1Q.map(d => g(d)).join(', ')], ["変化の変化", `${M.D2Q[0]}`]] },
  // 1.4
  p4Curve: { text: "x⁴/4 − 2x² + 1、次数4の偶関数。両端とも上がるので、最小値はあるが最大値はない。", facts: () => [['degree', '4'], ["最高次の係数", '1/4']] },
  p4Ext: { text: "折り返し点。それぞれで変化率の符号が変わる：極大では正から負へ、極小では負から正へ。", facts: () => [["極大", `(${M.MAX4}, ${g(M.VMAX4)})`], ["最小値", `(±2, ${g(M.VMIN4)})`]] },
  p4Inf: { text: "変曲点。変化率が減少から増加へ（またはその逆に）変わるので、グラフは上に凸から下に凸へ変わる。", facts: () => [['x', `±${r(M.INF4)}`], ['y', r(M.p4(M.INF4))]] },
  p4Tan: { text: "動く点での傾き：p が増加するところで正、減少するところで負、折り返し点ごとに 0。", facts: s => { const x = M.x4(sw(s)); return [['x', r(x, 2)], ["変化率", r(M.r4(x), 2)]]; } },
  // 1.5
  cxCurve: { text: "最後の因数が x² + q の5次多項式。q = 1 のときがこのページの例で、グラフは −2 で軸に触れ、1 で横切る。", facts: s => [['q', r(M.q5(sw(s)), 2)], ['degree', `${M.DEG5}`]] },
  cxReal: { text: "動かない零点：2乗の因数による −2（触れる）と、1（横切る）。複素平面の実軸上にもある。", facts: () => M.REAL5.map(([z, k]) => [`x = ${g(z)}`, `multiplicity ${k}`]) },
  cxPair: { text: "x² + q の零点。q < 0 では実数で、グラフはそこで軸を横切る。q > 0 では共役な組 ±i√q で、グラフはそこに届かない。", facts: s => { const q = M.q5(sw(s)), { real, v } = M.pair5(q); return [['q', r(q, 2)], ['zeros', real ? `±${r(v, 2)}` : `±${r(v, 2)}i`]]; } },
  // 1.6
  endLead: { text: "最高次の項 −x³。s 倍にズームアウトすると −x³ は −(sx)³/s³ = −x³ になる：どの縮尺でも同じに見える。", facts: () => [["x → ∞", '−∞'], ["x → −∞", '∞']] },
  endP: { text: "現在のズームでの多項式。低い次数の項は x³ よりゆっくり増えるので、十分にズームアウトすると最高次の項に溶け込む。", facts: s => { const z = M.zoom6(sw(s)); return [['window', `|x| ≤ ${r(X6 * z, 1)}`], ["端での p(x)/(−x³)", r(M.p6(X6 * z) / M.lead6(X6 * z), 3)]]; } },
  // 1.7
  erLow: { text: "3x/(x² + 1)：分母のほうが速く大きくなるので、出力は両端で 0 に縮む。", facts: s => { const x = M.far7(sw(s)); return [['x', `±${r(x, 2)}`], ['r(x)', r(M.r7a(x))]]; } },
  erEq: { text: "(2x² − 1)/(x² + 2)：分子と分母が同じ速さで大きくなるので、出力は最高次の係数の比 2 に近づく。", facts: s => { const x = M.far7(sw(s)); return [['x', `±${r(x, 2)}`], ['r(x)', r(M.r7b(x))]]; } },
  erSlant: { text: "(x² + x + 1)/(x − 1)：分子の次数が1高いので、グラフは直線 y = x + 2 に沿う。x = 1 に垂直漸近線もある。", facts: s => { const x = M.far7(sw(s)); return [['r(x) − (x + 2)', r(M.r7c(x) - M.slant11(x))]]; } },
  // 1.8
  r8Sign: { text: "グラフが x 軸より上のところは赤、下のところは青。色が変わるのは零点か漸近線のところだけ。", facts: () => [["r(x) ≥ 0", "x ≤ −2, −1 < x ≤ 1, x > 3"]] },
  r8Curve: { text: "有理関数。因数分解すると、零点と漸近線がそのまま読み取れる。", facts: () => [['zeros', M.ZEROS8.map(z => g(z)).join(', ')], ["定義域に入らない", M.VA8.map(z => g(z)).join(', ')]] },
  r8VA: { text: "x = −1 と x = 3 は分母を 0 にし、分子は 0 にしない：垂直漸近線。次数が等しいので、水平漸近線は y = 1。", facts: () => [['vertical', "x = −1, x = 3"], ['horizontal', `y = ${M.HA8}`]] },
  r8Zeros: { text: "分子が 0 で分母が 0 でない零点。どれも重複度が1なので、グラフはそこで軸を横切る。", facts: () => M.ZEROS8.map(z => [`r(${g(z)})`, '0']) },
  r8Probe: { text: "試しの入力が動いていく。その出力は、入力がある区間全体の符号をもつ。", facts: s => { const x = M.x8(sw(s)), y = M.r8(x); return [['x', r(x, 2)], ['r(x)', Number.isFinite(y) ? r(y, 2) : 'undefined']]; } },
  // 1.9
  vaCurve: { text: "4/((x + 1)(x − 2)²)：分子が 4 なので決して 0 にならない。両端では 0 に向かう。", facts: () => [['r(0)', r(M.r9(0))], ['r(3)', r(M.r9(3))]] },
  vaOdd: { text: "x + 1 は −1 で符号が変わるので、出力は左側で −∞ へ落ち込み、右側で ∞ へ上っていく。", facts: s => { const h = M.h9(sw(s)); return [['r(−1 − h)', r(M.r9(-1 - h), 1)], ['r(−1 + h)', r(M.r9(-1 + h), 1)]]; } },
  vaEven: { text: "(x − 2)² は 2 の両側で正なので、出力は両側で ∞ へ上っていく。", facts: s => { const h = M.h9(sw(s)); return [['r(2 − h)', r(M.r9(2 - h), 1)], ['r(2 + h)', r(M.r9(2 + h), 1)]]; } },
  // 1.10
  hlCurve: { text: "(x + 3)/(x + 1) と同じグラフで、x = 2 の1点だけ取り除いたもの。", facts: () => [['simplified', "(x + 3)/(x + 1)"]] },
  hlHole: { text: "x − 2 は分子にも分母にも1回ずつある因数なので、約分される。点 (2, 5/3) が抜けている：r(2) は定義されないが、そこでの極限は 5/3。", facts: () => [['r(2)', 'undefined'], ['limit', r(M.HOLE10[1])]] },
  hlVA: { text: "x + 1 は約分されない：x = −1 に垂直漸近線。次数が等しいので、y = 1 に水平漸近線。", facts: () => [['vertical', `x = ${M.VA10}`], ['horizontal', `y = ${M.HA10}`]] },
  hlZero: { text: "唯一の零点 −3。分子に残った因数 x + 3 による。", facts: () => [[`r(${M.ZERO10})`, '0']] },
  hlPts: { text: "x = 2 に両側から迫る点。どちらの高さも、穴の高さ 5/3 に向かう。", facts: s => { const h = M.h10(sw(s)); return [['left', r(M.r10(2 - h))], ['right', r(M.r10(2 + h))]]; } },
  // 1.11
  eqCurve: { text: "有理関数と、その割り算した形：x + 2 に、両端で薄れていく余りの分数を足したもの。", facts: () => [['quotient', "x + 2"], ['remainder', `${M.REM11}`]] },
  eqSlant: { text: "商 y = x + 2。x = 1 から遠いところでは、グラフはこれに沿って走る：斜め漸近線。", facts: () => [['slope', `${M.Q11[0]}`], ['intercept', `${M.Q11[1]}`]] },
  eqGap: { text: "動く x での曲線と直線のすきま：ちょうど余りの項 3/(x − 1) で、x が大きくなると縮む。", facts: s => { const x = M.x11(sw(s)); return [['x', r(x, 2)], ["3/(x − 1)", r(M.REM11 / (x - M.D11))]]; } },
  pascal: { text: "どの数も、上の2つの数の和。第 n 行は (a + b)ⁿ の係数を与え、赤の第3行は (x + 2)³ を与える。", facts: () => [["第3行", M.PASCAL[3].join(' ')], ["第4行", M.PASCAL[4].join(' ')]] },
  // 1.12
  tfParent: { text: "もとの関数 x³ − 3x を [−2, 2] に限ったもの。その定義域での値域は [−2, 2]。", facts: () => [['domain', '[−2, 2]'], ['range', '[−2, 2]']] },
  tfLive: { text: "g(x) = a·f(b(x − h)) + k。h（右へ）、k（上へ）、a（縦に高く）、b（横に狭く）の順に変えてから、元に戻す。", facts: s => { const p = M.tf12(sw(s)); return [['h', r(p.h, 2)], ['k', r(p.k, 2)], ['a', r(p.a, 2)], ['b', r(p.b, 2)]]; } },
  tfSpans: { text: "g の定義域は x 軸に沿って、値域は y 軸に沿って示される。h と b は定義域を動かし、k と a は値域を動かす。", facts: s => { const p = M.tf12(sw(s)), d = M.dom12(p), q = M.range12(p); return [['domain', `[${r(d[0], 2)}, ${r(d[1], 2)}]`], ['range', `[${r(q[0], 2)}, ${r(q[1], 2)}]`]]; } },
  // 1.13
  selLine: { text: "h = 15t + 1、最初の2つのデータ点を通る。一定の変化率を仮定しているが、データはそうではない。", facts: () => [["h(4) の予測値", `${g(M.lin13(4))} m`], ['measured', `${g(M.H13[4])} m`]] },
  selModel: { text: "h = −5t² + 20t + 1 はすべてのデータ点を通る：2階の差は一定で −10。", facts: () => [['peak', `(2, ${g(M.m13(2))})`], ['lands', `t ≈ ${r(M.LAND13, 2)} s`]] },
  selData: { text: "1秒ごとに測った高さ（架空のデータ）。t = 2 に関して対称で、最大値が1つ：2次関数のしるし。", facts: () => M.T13.map((t, i) => [`t = ${t}`, `${g(M.H13[i])} m`]) },
  selDomain: { text: "モデルが意味をもつ入力：投げた時 t = 0 から、h = 0 になる着地まで。", facts: () => [['domain', `0 ≤ t ≤ ${r(M.LAND13, 2)}`]] },
  selBall: { text: "動く時刻でのモデルによるボールの高さ。", facts: s => { const t = M.t13(sw(s)); return [['t', `${r(t, 2)} s`], ['h', `${r(M.m13(t), 2)} m`]]; } },
  // 1.14
  mdCurve: { text: "V(x) = x(12 − 2x)(8 − 2x)、3次関数で、箱が許す定義域 0 < x < 4 に限る。", facts: () => [['V(1)', `${g(M.V14(1))} in³`], ['V(2)', `${g(M.V14(2))} in³`]] },
  mdMax: { text: "最大の体積はグラフから読み取る：V の変化率が正から負に変わるところ。", facts: () => [['x', `≈ ${r(M.XMAX14, 2)} in`], ['V', `≈ ${r(M.VMAX14, 1)} in³`]] },
  mdGoal: { text: `水準 V = ${M.GOAL14}。定義域の中でグラフと2回交わる：2つの異なる箱が ${M.GOAL14} in³ を容れる。`, facts: () => M.SOL14.map(x => ['x', `${r(x, 2)} in`]) },
  mdPt: { text: "現在の切り取りと、それでできる箱の体積。", facts: s => { const x = M.x14(sw(s)); return [['x', `${r(x, 2)} in`], ['V(x)', `${r(M.V14(x), 1)} in³`]]; } },
  mdBox: { text: "現在の切り取りでできる箱：深さ x、長さ 12 − 2x、幅 8 − 2x。灰色の輪郭が元の紙で、四隅が切り取った部分。", facts: s => { const x = M.x14(sw(s)); return [['depth', `${r(x, 2)} in`], ['base', `${r(M.L14 - 2 * x, 2)} × ${r(M.W14 - 2 * x, 2)} in`], ['volume', `${r(M.V14(x), 1)} in³`]]; } },
};
