// The chapter, page by page (AP Calculus AB/BC Unit 8): text on the left; for the figure on the right the camera, the
// lit thing and the scene. Every number comes from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 3) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 3) => +x.toFixed(n);   // plain, for inside tex
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "第8章", title: "積分の応用", sub: "薄片を足し合わせる",
    body: `
      <p class="lede">定積分は薄い切片を足し合わせる。切片の意味を変えれば、同じ積分で平均、正味の変化、面積、体積、長さを測れる。</p>
      <p>この図は、${tex.inline(String.raw`y = \sqrt{x}`)} と ${tex.inline(String.raw`y = x/2`)} にはさまれた領域を直線 <i>y</i> = −1 のまわりに回転させる。立体の各切片は<b>ワッシャー</b>、つまり穴のある円板で、厚さは ${tex.inline('dx')}、外半径は ${tex.inline(String.raw`R = \sqrt{x} + 1`)}、内半径は ${tex.inline(String.raw`r = \tfrac{x}{2} + 1`)} だ。すべてを足し合わせると：</p>
      <div class="eq">${tex(String.raw`V = \pi\int_0^4 (R^2 - r^2)\,dx = \frac{16\pi}{3}`)}</div>
      <p>この章のどのページも、同じ3つの手順で進む：</p>
      <ul class="rules">
        <li>切片を1つ描き、その大きさを <i>x</i>（または <i>y</i>）で表す</li>
        <li>切片の始まりと終わりを求める</li>
        <li>その範囲で切片の大きさを積分する</li>
      </ul>`,
    cam: { target: [ST.washo + 2, -0.9, 0], az: 26, el: 26, dist: 25 }, lit: 'woSolid', scene: 'washo', look: {},
    fig: "領域が立体になる",
  },
  {
    kicker: '8.1', title: "平均値", sub: "面積が同じになる高さ",
    body: `
      <p class="lede"><i>f</i> の [<i>a</i>, <i>b</i>] での<b>平均値</b>は、<i>f</i> の下の領域と同じ面積をもつ、[<i>a</i>, <i>b</i>] 上の長方形の高さだ：</p>
      <div class="eq">${tex(String.raw`f_\text{avg} = \frac{1}{b - a}\int_a^b f(x)\,dx`)}</div>
      <p>[0, 3] 上の ${tex.inline(String.raw`f(x) = \tfrac{x^2}{2} + 1`)} では：${tex.inline(String.raw`\int_0^3 f\,dx = \left[\tfrac{x^3}{6} + x\right]_0^3 = ${g(M.AV.int)}`)}、よって ${tex.inline(String.raw`f_\text{avg} = ${g(M.AV.int)}/3 = ${g(M.AV.avg)}`)}。</p>
      <p>理由：<i>n</i> 等分した各区間の中央で <i>f</i> の値を取り、平均する。この平均はリーマン和を <i>b</i> − <i>a</i> で割ったもので、積分の式に近づく：</p>
      <table class="data"><tr><th><i>n</i></th>${[1, 4, 32].map(n => `<td>${n}</td>`).join('')}</tr><tr><th>平均</th>${[1, 4, 32].map(n => `<td>${f(M.sampleMean(n), 4)}</td>`).join('')}</tr></table>
      <p><i>f</i> は連続なので、どこかで平均値をとる（積分の平均値の定理）：${tex.inline(String.raw`f(c) = ${g(M.AV.avg)}`)}（${tex.inline(String.raw`c = \sqrt3 \approx ${g(M.AV.c)}`)} のとき）。平均<i>変化率</i> ${tex.inline(String.raw`\frac{f(3) - f(0)}{3} = ${g((M.AV.f(3) - M.AV.f(0)) / 3)}`)} と混同しないこと。</p>`,
    cam: { target: [ST.avg + 1.55, 2.75, 0], az: -10, el: 5, dist: 25 }, lit: 'avgLevel', scene: 'avg', look: {},
    fig: "標本をどんどん増やして平均する",
  },
  {
    kicker: '8.2', title: "直線上の運動", sub: "変位と総移動距離",
    body: `
      <p class="lede">速度を積分すると位置の変化が得られる。速さ |<i>v</i>| を積分すると、移動した距離が得られる。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x(t) &= x(0) + \int_0^t v(u)\,du \\ \text{distance} &= \int_a^b |v(t)|\,dt\end{aligned}`)}</div>
      <p>ある粒子は 0 ≤ <i>t</i> ≤ 4 で ${tex.inline(String.raw`v(t) = t^2 - 4t + 3`)} m/s、<i>x</i> = 0 から出発する。<i>t</i> = 1 と <i>t</i> = 3 で速度は 0 になり、粒子は向きを変える。そこで分けよう：</p>
      <table class="data">
        <tr><th>区間</th><th>${tex.inline(String.raw`\int v\,dt`)}</th><th>動き</th></tr>
        ${row('0 → 1', `+${f(M.px(1) - M.px(0))} m`, 'forward')}
        ${row('1 → 3', `${f(M.px(3) - M.px(1))} m`, 'backward')}
        ${row('3 → 4', `+${f(M.px(4) - M.px(3))} m`, 'forward')}
      </table>
      <p><b>変位</b>は ${tex.inline(String.raw`\int_0^4 v\,dt = ${g(M.PV_DISP)}`)} m：後ろ向きの区間が前向きの区間の1つを打ち消す。<b>道のり</b>は ${tex.inline(String.raw`\int_0^4 |v|\,dt = ${g(M.PV_DIST)}`)} m：すべての区間を数える。粒子は最後に <i>x</i> = ${f(M.px(4))} にいる。</p>
      <p>1段階下でも同じことが成り立つ：${tex.inline(String.raw`v(t) = v(0) + \int_0^t a(u)\,du`)}。</p>`,
    cam: { target: [ST.pva + 2, 1.7, 0], az: 8, el: 5, dist: 24 }, lit: 'vArea', scene: 'pva', look: {},
    fig: "v(t) の下の符号つき面積",
  },
  {
    kicker: '8.3', title: "文脈の中の累積", sub: "流入量と流出量",
    body: `
      <p class="lede">既知の値から始まり、既知の割合で変化する量は、初期値に変化率の積分を足したものになる。</p>
      <p>タンクには <i>t</i> = 0 で ${M.TK.A0} L の水がある。水は ${tex.inline(String.raw`R(t) = 5 + 3\sin(\pi t/4)`)} で流入し、${tex.inline(String.raw`D(t) = 1 + t`)} で排出される。どちらも毎分のリットルで、0 ≤ <i>t</i> ≤ ${M.TK.T} とする。</p>
      <div class="eq">${tex(String.raw`A(t) = ${M.TK.A0} + \int_0^t \big(R(s) - D(s)\big)\,ds`)}</div>
      <p>単位の確認：L/min × min = L。<i>t</i> = ${M.TK.T} では：${tex.inline(String.raw`A(${M.TK.T}) = ${M.TK.A0} + 6 + \tfrac{12}{\pi} \approx ${g(M.TK_END, 2)}`)} L。</p>
      <p><b>タンクが最も満ちるのはいつ？</b> ${tex.inline(String.raw`A'(t) = R(t) - D(t)`)} は <i>t</i> = ${M.TK_TMAX} で 0 になり、+ から − に変わる。両端と比べよう：</p>
      <table class="data"><tr><th><i>t</i></th><td>0</td><td>${M.TK_TMAX}</td><td>${M.TK.T}</td></tr><tr><th><i>A</i> (L)</th><td>${f(M.tA(0), 2)}</td><td><b>${f(M.TK_MAX, 2)}</b></td><td>${f(M.TK_END, 2)}</td></tr></table>
      <p>青い面積（流入が流出を上回る分）は水を増やし、赤い面積は水を減らす。</p>`,
    cam: { target: [ST.tank + 3.0, 2.8, 0], az: -6, el: 6, dist: 24 }, lit: 'net', scene: 'tank', look: {},
    fig: "水が入り、排出されるタンク",
  },
  {
    kicker: '8.4', title: "曲線間の面積", sub: "x で、上 − 下",
    body: `
      <p class="lede">領域を縦の短冊に切ります。各短冊の高さは（上 − 下）、幅は ${tex.inline('dx')} で、それらを足し合わせます。</p>
      <div class="eq">${tex(String.raw`A = \int_a^b \big(\text{top}(x) - \text{bottom}(x)\big)\,dx`)}</div>
      <p>${tex.inline(String.raw`y = 4x - x^2`)} と ${tex.inline(String.raw`y = x^2`)} は ${tex.inline(String.raw`4x - x^2 = x^2`)} のところで交わります。つまり <i>x</i> = 0 と <i>x</i> = 2 です。その間の <i>x</i> = 1 で調べると、3 と 1 なので、${tex.inline(String.raw`4x - x^2`)} が上です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= \int_0^2 \big[(4x - x^2) - x^2\big]\,dx \\ &= \Big[2x^2 - \tfrac{2}{3}x^3\Big]_0^2 = \frac{8}{3}\end{aligned}`)}</div>
      <p>上 − 下は負にならないので、領域が <i>x</i> 軸より下にもぐる部分でも、面積は負になりません。積分の範囲は、曲線が軸と交わる点ではなく、曲線どうしが交わる点で決まります。</p>
      `,
    cam: { target: [ST.areax + 1.0, 2.0, 0], az: -8, el: 5, dist: 21 }, lit: 'axStrip', scene: 'areax', look: {},
    fig: "掃引する短冊",
  },
  {
    kicker: '8.5', title: "y で求める面積", sub: "右 − 左",
    body: `
      <p class="lede">曲線が <i>y</i> の関数として <i>x</i> を与えるときは、横に切る。長さは（右 − 左）、厚さは ${tex.inline('dy')}。</p>
      <div class="eq">${tex(String.raw`A = \int_c^d \big(\text{right}(y) - \text{left}(y)\big)\,dy`)}</div>
      <p>${tex.inline(String.raw`x = y^2`)} と ${tex.inline(String.raw`x = y + 2`)} は ${tex.inline(String.raw`y^2 = y + 2`)} のところ、つまり <i>y</i> = −1 と <i>y</i> = 2 で交わる。直線が右側にある。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= \int_{-1}^{2} (y + 2 - y^2)\,dy \\ &= \Big[\tfrac{y^2}{2} + 2y - \tfrac{y^3}{3}\Big]_{-1}^{2} = \frac{9}{2}\end{aligned}`)}</div>
      <p><i>x</i> で積分すると、<i>x</i> = 1 で下の境界が変わる（${tex.inline(String.raw`-\sqrt{x}`)} から直線へ）ので、積分が2つ必要になる：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\int_0^1 2\sqrt{x}\,dx + \int_1^4 \big(\sqrt{x} - x + 2\big)\,dx \\ &= \tfrac{4}{3} + \tfrac{19}{6} = \tfrac{9}{2}\end{aligned}`)}</div>
      <p>短冊がいつも同じ2本の曲線の間を通る変数を選ぼう。</p>`,
    cam: { target: [ST.areay + 2.0, 0.5, 0], az: 8, el: 5, dist: 21 }, lit: 'ayStrip', scene: 'areay', look: {},
    fig: "y 方向の短冊",
  },
  {
    kicker: '8.6', title: "交点が3つ以上のとき", sub: "曲線が交わるところで分ける",
    body: `
      <p class="lede">区間の内側で曲線が交わると、そこで上下が入れ替わる。交点ごとに分けるか、|<i>f</i> − <i>g</i>| を積分する。</p>
      <p>${tex.inline(String.raw`f(x) = x^3 - 3x`)} と ${tex.inline(String.raw`g(x) = x`)} は ${tex.inline(String.raw`x^3 - 4x = 0`)} のところ、つまり <i>x</i> = −2, 0, 2 で交わる。[−2, 0] では <i>f</i> が上（<i>x</i> = −1 で 2 と −1）、[0, 2] では <i>g</i> が上だ。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= \int_{-2}^{0} (x^3 - 4x)\,dx \\ &\quad + \int_0^2 (4x - x^3)\,dx \\ &= ${M.MX.left} + ${M.MX.right} = ${M.MX.area}\end{aligned}`)}</div>
      <p>分けないと、2つの部分が打ち消し合う：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\int_{-2}^{2} \big(f - g\big)\,dx &= ${M.MX.signed} \\ \int_{-2}^{2} |f - g|\,dx &= ${M.MX.area}\end{aligned}`)}</div>
      <p>電卓では絶対値を積分する。手計算では、まずすべての交点を求めよう。</p>`,
    cam: { target: [ST.multi, 0, 0], az: -6, el: 5, dist: 23 }, lit: 'mRegions', scene: 'multi', look: {},
    fig: "打ち消し合う2つの部分",
  },
  {
    kicker: '8.7', title: "断面：正方形と長方形", sub: "底面に立つ板",
    body: `
      <p class="lede">切り口の面積 <i>A</i>(<i>x</i>) がわかっている立体の体積は ${tex.inline(String.raw`V = \int_a^b A(x)\,dx`)}：各板は面積 × 厚さだ。</p>
      <p>底面は ${tex.inline(String.raw`y = 2 - \tfrac{x^2}{2}`)} の下、<i>x</i> 軸の上の領域だ。<i>x</i> 軸に垂直な切り口は、底面の上に立つ<b>正方形</b>なので、一辺はそこでの底面の幅 ${tex.inline(String.raw`s(x) = 2 - \tfrac{x^2}{2}`)} になる。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \int_{-2}^{2} \Big(2 - \frac{x^2}{2}\Big)^2 dx \\ &= \frac{128}{15} \approx ${g(M.CS.square)}\end{aligned}`)}</div>
      <p>高さが底面の半分の<b>長方形</b>では、${tex.inline(String.raw`A = s \cdot \tfrac{s}{2}`)} と ${tex.inline(String.raw`V = \tfrac{64}{15} \approx ${g(M.CS.rect)}`)}。</p>
      <p>一辺は底面を横切る距離（上 − 下）であり、床からの高さではない。</p>`,
    cam: { target: [ST.squares, 0.9, -1.0], az: 28, el: 26, dist: 21 }, lit: 'sqSlabs', scene: 'squares', look: {},
    fig: "底面に立つ正方形の板",
  },
  {
    kicker: '8.8', title: "切り口：三角形と半円", sub: "同じ底面、ほかの形",
    body: `
      <p class="lede">変わるのは面積の公式だけだ。底面を横切る辺 <i>s</i>(<i>x</i>) で面積を表し、積分する。</p>
      <table class="data">
        <tr><th>切り口</th><th>面積</th><th>この底面での <i>V</i></th></tr>
        ${row("正方形、一辺 <i>s</i>", tex.inline('s^2'), f(M.CS.square))}
        ${row("正三角形、一辺 <i>s</i>", tex.inline(String.raw`\tfrac{\sqrt3}{4}s^2`), f(M.CS.tri))}
        ${row("直角二等辺三角形、直角をはさむ辺 <i>s</i>", tex.inline(String.raw`\tfrac12 s^2`), f(M.CS.isoRight))}
        ${row("半円、直径 <i>s</i>", tex.inline(String.raw`\tfrac{\pi}{8}s^2`), f(M.CS.semi))}
      </table>
      <p>底面は先ほどと同じ ${tex.inline(String.raw`s(x) = 2 - \tfrac{x^2}{2}`)} なので、各体積は ${tex.inline(String.raw`\int_{-2}^{2} s^2\,dx = \tfrac{128}{15}`)} に係数を掛けたものだ：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V_\triangle &= \frac{\sqrt3}{4}\cdot\frac{128}{15} \approx ${g(M.CS.tri)} \\ V_\text{semi} &= \frac{\pi}{8}\cdot\frac{128}{15} = \frac{16\pi}{15} \approx ${g(M.CS.semi)}\end{aligned}`)}</div>
      <p>直径 <i>s</i> の半円の半径は <i>s</i>/2 なので、面積は ${tex.inline(String.raw`\tfrac12\pi(s/2)^2`)}。<i>s</i> を半径と取り違えるのがよくあるミスだ。</p>`,
    cam: { target: [ST.tri, 0.7, -1.8], az: 70, el: 22, dist: 27 }, lit: 'triSlice', scene: 'tri', look: {},
    fig: "三角形と半円",
  },
  {
    kicker: '8.9', title: "円板法", sub: "領域を軸のまわりに回す",
    body: `
      <p class="lede">領域を、その全長で接している軸のまわりに回転させる。軸に垂直な切片はどれも面積 ${tex.inline(String.raw`\pi R^2`)} の<b>円板</b>になる。</p>
      <div class="eq">${tex(String.raw`V = \pi\int_a^b R(x)^2\,dx`)}</div>
      <p>${tex.inline(String.raw`y = \sqrt{x}`)}、0 ≤ <i>x</i> ≤ 4 の下の領域を <i>x</i> 軸のまわりに回転させる。<i>x</i> での半径は曲線の高さ ${tex.inline(String.raw`R = \sqrt{x}`)} だ。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \pi\int_0^4 (\sqrt{x})^2\,dx = \pi\int_0^4 x\,dx \\ &= 8\pi \approx ${g(M.DX.vol)}\end{aligned}`)}</div>
      <p><b><i>y</i> 軸のまわり</b>では、横に切って <i>y</i> で積分する。${tex.inline(String.raw`x = y^2`)} と <i>y</i> 軸の間の領域、0 ≤ <i>y</i> ≤ 2 からは、半径 ${tex.inline('y^2')} の円板ができる：${tex.inline(String.raw`\pi\int_0^2 y^4\,dy = \tfrac{32\pi}{5} \approx ${g(M.DX.yAxis)}`)}。</p>
      <p>切片は常に軸に垂直なので、軸に沿って積分する。</p>`,
    cam: { target: [ST.discx + 2.0, 0, 0], az: 32, el: 18, dist: 22 }, lit: 'dxSolid', scene: 'discx', look: {},
    fig: "x 軸のまわりの円板",
  },
  {
    kicker: '8.10', title: "ほかの軸のまわりの円板", sub: "半径は軸までの距離",
    body: `
      <p class="lede">どの軸でも、半径は軸から曲線までの距離です。直線 <i>y</i> = <i>k</i> では ${tex.inline(String.raw`|f(x) - k|`)}、<i>x</i> = <i>h</i> では ${tex.inline(String.raw`|h - x(y)|`)} です。</p>
      <p>同じ領域（${tex.inline(String.raw`y = \sqrt{x}`)} の下、0 ≤ <i>x</i> ≤ 4）を、鉛直線 <i>x</i> = 4 のまわりに回転させます。切片は水平なので、<i>y</i> について 0 から 2 まで積分します。高さ <i>y</i> では、領域は曲線 ${tex.inline(String.raw`x = y^2`)} から軸 <i>x</i> = 4 まで広がっています。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}R(y) &= 4 - y^2 \\ V &= \pi\int_0^2 (4 - y^2)^2\,dy = \frac{256\pi}{15}\end{aligned}`)}</div>
      <p>領域は縁全体（<i>x</i> = 4、0 ≤ <i>y</i> ≤ 2）で軸に接しているので、穴はありません。ワッシャーではなく円板です。</p>
      <p>半径は（遠い方）−（近い方）と書くと正の値になります。2乗すると符号の誤りは隠れますが、距離の誤りは隠れません。</p>`,
    cam: { target: [ST.discv, 1.0, 0], az: 24, el: 22, dist: 24 }, lit: 'dvSolid', scene: 'discv', look: {},
    fig: "x = 4 のまわりの円板",
  },
  {
    kicker: '8.11', title: "ワッシャー法", sub: "穴のあいた円板",
    body: `
      <p class="lede">領域が軸に接していないとき、各切片は<b>ワッシャー</b>（外側の円板から内側の円板を引いたもの）になります。</p>
      <div class="eq">${tex(String.raw`V = \pi\int_a^b \big(R(x)^2 - r(x)^2\big)\,dx`)}</div>
      <p>${tex.inline(String.raw`y = \sqrt{x}`)} と ${tex.inline(String.raw`y = x/2`)} の間の領域（<i>x</i> = 0 と 4 で交わる）を、<i>x</i> 軸のまわりに回転させます。外半径は遠い方の曲線 ${tex.inline(String.raw`R = \sqrt{x}`)}、内半径は近い方の ${tex.inline(String.raw`r = x/2`)} です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \pi\int_0^4 \Big(x - \frac{x^2}{4}\Big)dx \\ &= \pi\Big(8 - \frac{16}{3}\Big) = \frac{8\pi}{3}\end{aligned}`)}</div>
      <p>各半径を2乗してから引きます。${tex.inline(String.raw`\pi\int (R - r)^2\,dx`)} は ${f(M.WX.minusSquared)} になり、これは別の立体の体積です。</p>`,
    cam: { target: [ST.washx + 2.0, 0, 0], az: 30, el: 16, dist: 22 }, lit: 'wxWasher', scene: 'washx', look: {},
    fig: "x 軸のまわりのワッシャー",
  },
  {
    kicker: '8.12', title: "ほかの軸のまわりのワッシャー", sub: "すべての半径を軸から測る",
    body: `
      <p class="lede">両方の半径を、<i>x</i> 軸ではなく回転軸から測ります。</p>
      <p>同じ領域を <i>y</i> = −1 のまわりに回転させます。直線は領域の下にあるので、各高さに 1 を足します。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}R &= \sqrt{x} - (-1) = \sqrt{x} + 1 \\ r &= \tfrac{x}{2} + 1\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \pi\int_0^4 \big[R^2 - r^2\big]\,dx \\ &= \pi\int_0^4 \Big(2\sqrt{x} - \frac{x^2}{4}\Big)dx = \frac{16\pi}{3}\end{aligned}`)}</div>
      <p><i>x</i> 軸のまわりのワッシャーの体積の2倍です。穴もリングも大きくなりました。</p>
      <p>領域の上にある <i>y</i> = 2 のまわりでは、役割が入れ替わります。直線 <i>y</i> = <i>x</i>/2 の方が遠くなります。${tex.inline(String.raw`R = 2 - \tfrac{x}{2}`)}、${tex.inline(String.raw`r = 2 - \sqrt{x}`)}、そして ${tex.inline(String.raw`V = \tfrac{8\pi}{3}`)} です。</p>`,
    cam: { target: [ST.washo + 2.0, -1.0, 0], az: 30, el: 14, dist: 27 }, lit: 'woSolid', scene: 'washo', look: {},
    fig: "y = −1 のまわりのワッシャー",
  },
  {
    kicker: "8.13 · BC", title: "弧の長さ", sub: "と移動距離",
    body: `
      <p class="lede">曲線の短い一片はほぼ直線です。${tex.inline(String.raw`\sqrt{dx^2 + dy^2} = \sqrt{1 + f'(x)^2}\,dx`)}。それらを足し合わせます。</p>
      <div class="eq">${tex(String.raw`L = \int_a^b \sqrt{1 + \big(f'(x)\big)^2}\,dx`)}</div>
      <p>[0, 3] 上の ${tex.inline(String.raw`y = \tfrac23 x^{3/2}`)} では、${tex.inline(String.raw`f'(x) = \sqrt{x}`)} です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}L &= \int_0^3 \sqrt{1 + x}\,dx \\ &= \tfrac23 (1 + x)^{3/2}\Big|_0^3 = \frac{14}{3} \approx ${g(M.AL.len)}\end{aligned}`)}</div>
      <p>下からの弦：どの折れ線も曲線より短く、曲線に近づいていきます。</p>
      <table class="data"><tr><th>弦</th>${[1, 4, 16].map(n => `<td>${n}</td>`).join('')}</tr><tr><th>長さ</th>${[1, 4, 16].map(n => `<td>${f(M.chordLen(n))}</td>`).join('')}</tr></table>
      <p>${tex.inline(String.raw`(x(t), y(t))`)} にある粒子が進む距離は ${tex.inline(String.raw`\int_a^b \sqrt{x'(t)^2 + y'(t)^2}\,dt`)}、つまり速さの積分です。<i>x</i> = <i>t</i>、${tex.inline(String.raw`y = \tfrac23 t^{3/2}`)} のとき、速さは ${tex.inline(String.raw`\sqrt{1 + t}`)} で、<i>t</i> = 3 までに同じ ${g(M.AL.len)} を進みます。</p>`,
    cam: { target: [ST.arc + 1.5, 1.8, 0], az: -8, el: 5, dist: 21 }, lit: 'arcChords', scene: 'arc', look: {},
    fig: "曲線に近づく弦",
  },
];

// ---------- breakdowns: the facts read the live clock (s.c) ----------
const p = M.revPhase;
const slideX = (c, a, b) => { const u = p(c).slide; return u < 0 ? null : a + u * (b - a); };
export const PLATES = {
  avgCurve: { text: "平均をとる関数と、[0, 3] での下の面積 7.5。", facts: () => [['f(x)', "x²/2 + 1"], ["∫₀³ f dx", f(M.AV.int)], ["b − a", '3']] },
  avgSamples: { text: "n 等分した各区間の中点での f の値。その平均は (1/n)Σf(xᵢ) = (1/(b − a))Σf(xᵢ)Δx で、幅で割ったリーマン和です。", facts: s => { const n = M.avgN(s.c); return [['n', `${n}`], ["Δx", f(3 / n, 4)], ["標本の平均", f(M.sampleMean(n), 4)]]; } },
  avgLevel: { text: "赤い線は標本の平均で、平均値 2.5 に落ち着きます。点は f がそれに達する位置 x = c です。", facts: s => [["現在の平均", f(M.sampleMean(M.avgN(s.c)), 4)], ['f_avg', f(M.AV.avg)], ['c', `√3 ≈ ${f(M.AV.c)}`]] },
  vGraph: { text: "v(t) = t² − 4t + 3：t = 1 より前と t = 3 より後は正（前進）、その間は負です。", facts: s => { const t = M.pvTime(s.c); return [['t', f(t, 2)], ['v(t)', `${f(M.pv(t))} m/s`], ['a(t) = v′(t)', `${f(M.pa(t))} m/s²`]]; } },
  vArea: { text: "軸より上の面積は前進、下の面積は後退を表します。符号つきなら変位、すべて正で数えれば道のりです。", facts: s => { const t = M.pvTime(s.c); return [["∫₀ᵗ v dt", `${f(M.px(t) - M.px(0))} m`], ["∫₀ᵗ |v| dt", `${f(M.pdist(t))} m`]]; } },
  particle: { text: "粒子の位置は x(0) にここまでの符号つき面積を足したものです。v = 0 のところで向きを変えます。", facts: s => { const t = M.pvTime(s.c); return [['x(t)', `${f(M.px(t))} m`], ['direction', M.pv(t) > 1e-9 ? 'forward' : M.pv(t) < -1e-9 ? 'backward' : 'turning']]; } },
  rates: { text: "リットル毎分で表した2つの変化率。交わる点（t = 4）で、量は増加から減少に変わります。", facts: s => { const t = M.tkTime(s.c); return [['t', `${f(t, 2)} min`], ['R(t)', `${f(M.tR(t))} L/min`], ['D(t)', `${f(M.tD(t))} L/min`]]; } },
  net: { text: "曲線の間の面積は水の正味の変化です。青は R > D（増加）、赤は D > R（減少）。", facts: s => { const t = M.tkTime(s.c); return [["∫₀ᵗ (R − D) ds", `${f(M.tA(t) - M.TK.A0)} L`]]; } },
  tank: { text: "量 = 初めの量 + 正味の変化。R − D が正から負に変わる t = 4 で最大になります。", facts: s => { const t = M.tkTime(s.c); return [['A(t)', `${f(M.tA(t), 2)} L`], ["A′(t) = R − D", `${f(M.tR(t) - M.tD(t))} L/min`], ['max', `t = 4 で ${f(M.TK_MAX, 2)} L`]]; } },
  axCurves: { text: "上が y = 4x − x²、下が y = x²。x = 0 と x = 2 で交わり、これが積分範囲です。", facts: () => [['meet', "x = 0, 2"], ["上 − 下", "4x − 2x²"]] },
  axRegion: { text: "ここまでの面積は、上 − 下を 0 から x まで積分したものです。", facts: s => { const x = M.axX(s.c); return [['x', f(x)], ["ここまでの面積", f(2 * x * x - 2 / 3 * x ** 3)], ['whole', `8/3 ≈ ${f(M.AX.area)}`]]; } },
  axStrip: { text: "縦の短冊1本：高さは上 − 下、幅は dx。面積は (f − g) dx です。", facts: s => { const x = M.axX(s.c); return [['x', f(x)], ['height', f(M.AX.f(x) - M.AX.g(x))]]; } },
  ayCurves: { text: "x = y² は右に開いています。直線 x = y + 2 は、y = −1 から y = 2 の間でその右側にあります。", facts: () => [['meet', '(1, −1), (4, 2)'], ["右 − 左", "y + 2 − y²"]] },
  ayRegion: { text: "y で足し合わせれば積分は1つで済みます。x で足すと、x = 1 で分けて2つ必要です。", facts: s => { const y = M.ayY(s.c), F = u => u * u / 2 + 2 * u - u ** 3 / 3; return [['y', f(y)], ["ここまでの面積", f(F(y) - F(-1))], ['whole', '9/2']]; } },
  ayStrip: { text: "横の短冊1本：長さは右 − 左、厚さは dy。", facts: s => { const y = M.ayY(s.c); return [['y', f(y)], ['length', f(M.AY.right(y) - M.AY.left(y))]]; } },
  mCurves: { text: "f(x) = x³ − 3x と g(x) = x は3回交わります：x = −2, 0, 2。", facts: () => [["f − g", "x³ − 4x"], ['crossings', '−2, 0, 2']] },
  mRegions: { text: "赤：f が上。青：g が上。f − g の符号つき積分では青が負になるので、2つは打ち消し合います。", facts: s => { const x = M.mxX(s.c); return [['x', f(x)], ["ここまでの ∫(f − g) dx", f(M.mxSigned(x))], ["ここまでの ∫|f − g| dx", f(M.mxAbs(x))]]; } },
  mStrip: { text: "短冊は、どちらであっても、常に下の曲線から上の曲線まで伸びます。", facts: s => { const x = M.mxX(s.c); return [['x', f(x)], ["上にある方", M.MX.f(x) > M.MX.g(x) ? 'f' : 'g'], ["|f − g|", f(Math.abs(M.MX.f(x) - M.MX.g(x)))]]; } },
  sqBase: { text: "底面は床の上にあり、y = 2 − x²/2 と x 軸の間の領域です。x での幅が、そこでの正方形の1辺になります。", facts: () => [['s(x)', "2 − x²/2"], ['from', "x = −2 から 2"]] },
  sqSlabs: { text: "厚さ dx、体積 s² dx の薄板。極限では、その和が積分になります。", facts: () => [["表示する板の数", `${M.CS.n}`], ["V = ∫ s² dx", `128/15 ≈ ${f(M.CS.square)}`]] },
  sqSlice: { text: "x での断面：1辺 s(x) の正方形。", facts: s => { const x = M.csX(s.c), q = M.CS.s(x); return [['x', f(x)], ['s(x)', f(q)], ["A(x) = s²", f(q * q)]]; } },
  triSolid: { text: "底面の上に立つ正三角形：面積は (√3/4)s²。", facts: () => [['V', f(M.CS.tri)]] },
  semiSolid: { text: "底面の上に立つ半円で、直径は s：半径 s/2、面積 (π/8)s²。", facts: () => [['V', `16π/15 ≈ ${f(M.CS.semi)}`]] },
  triSlice: { text: "同じ x で同じ幅 s(x) に、2つの異なる形をのせています。", facts: s => { const x = M.csX(s.c), q = M.CS.s(x); return [['s(x)', f(q)], ['triangle', f(Math.sqrt(3) / 4 * q * q)], ['semicircle', f(Math.PI / 8 * q * q)]]; } },
  dxSolid: { text: "領域を x 軸のまわりに1回転させたもの。体積は R = √x として π∫R² dx です。", facts: () => [['V', `8π ≈ ${f(M.DX.vol)}`]] },
  dxRegion: { text: "0 から 4 までの y = √x の下の領域。全長にわたって軸に接しているので、切片は完全な円板です。", facts: () => [['area', `16/3 ≈ ${f(16 / 3)}`]] },
  dxDisc: { text: "x での円板：半径 √x、面積 πx、体積 πx dx。", facts: s => { const x = slideX(s.c, 0.06, 3.94); return x === null ? [['disc', "回転が終わるのを待っています"]] : [['x', f(x)], ["R = √x", f(Math.sqrt(x))], ['πR²', f(Math.PI * x)]]; } },
  dvSolid: { text: "直線 x = 4 のまわりに回転させた領域。これに垂直な切片は水平なので、y で積分します。", facts: () => [['V', `256π/15 ≈ ${f(M.DV.vol)}`]] },
  dvRegion: { text: "同じ領域で、y = √x の下。y で表すと、x = y² から x = 4 まで広がっています。", facts: () => [['y', "0 から 2"]] },
  dvDisc: { text: "高さ y の水平な円板：半径は、軸 x = 4 から曲線 x = y² までの距離です。", facts: s => { const y = slideX(s.c, 0.05, 1.95); return y === null ? [['disc', "回転が終わるのを待っています"]] : [['y', f(y)], ["R = 4 − y²", f(4 - y * y)], ['πR²', f(Math.PI * (4 - y * y) ** 2)]]; } },
  wxSolid: { text: "√x と x/2 の間の領域を x 軸のまわりに回転させたもの：円錐をくり抜いたお椀です。", facts: () => [['V', `8π/3 ≈ ${f(M.WX.vol)}`], ["π∫(R − r)² ではない", f(M.WX.minusSquared)]] },
  wxRegion: { text: "y = √x（軸から遠い）と y = x/2（近い）の間。x = 0 と x = 4 で交わります。", facts: () => [['area', `4/3 ≈ ${f(4 / 3)}`]] },
  wxWasher: { text: "x でのワッシャー：外半径 √x、内半径 x/2。面積は π(R² − r²)。", facts: s => { const x = slideX(s.c, 0.15, 3.85); return x === null ? [['washer', "回転が終わるのを待っています"]] : [['x', f(x)], ["R, r", `${f(Math.sqrt(x))}, ${f(x / 2)}`], ["π(R² − r²)", f(Math.PI * (x - x * x / 4))]]; } },
  woSolid: { text: "同じ領域を y = −1（赤い線）のまわりに回転させます。両方の半径はその線から測ります。", facts: () => [['V', `16π/3 ≈ ${f(M.WO.vol)}`]] },
  woRegion: { text: "前のページと同じ領域で、動いたのは軸だけです。", facts: () => [['axis', "y = −1"]] },
  woWasher: { text: "x でのワッシャー：外半径 √x + 1、内半径 x/2 + 1。", facts: s => { const x = slideX(s.c, 0.15, 3.85); return x === null ? [['washer', "回転が終わるのを待っています"]] : [['x', f(x)], ["R, r", `${f(Math.sqrt(x) + 1)}, ${f(x / 2 + 1)}`], ["π(R² − r²)", f(Math.PI * ((Math.sqrt(x) + 1) ** 2 - (x / 2 + 1) ** 2))]]; } },
  arcCurve: { text: "y = (2/3)x^(3/2) なので dy/dx = √x、√(1 + (dy/dx)²) = √(1 + x) です。", facts: () => [['L', `14/3 ≈ ${f(M.AL.len)}`]] },
  arcChords: { text: "等間隔の点の間の n 本の弦。各弦は対応する弧より短いので合計も短く、14/3 に近づいていきます。", facts: s => { const n = M.alN(s.c); return [['n', `${n}`], ['chords', f(M.chordLen(n), 4)], ['curve', f(M.AL.len, 4)]]; } },
  arcParticle: { text: "x = t、y = (2/3)t^(3/2)。速さは √(x′² + y′²) = √(1 + t)。ここまでの道のりはその積分です。", facts: s => { const t = M.alT(s.c); return [['t', f(t, 2)], ['speed', f(Math.sqrt(1 + t))], ['distance', f(M.alDist(t))]]; } },
};
