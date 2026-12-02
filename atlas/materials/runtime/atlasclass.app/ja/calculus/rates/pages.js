// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const T10 = M.COFFEE.at, TAB = M.TAB;
const vAt = [0, 1, 2, 3, 4];

export const PAGES = [
  {
    kicker: "第4章", title: "文脈の中の導関数", sub: "意味をもつ変化率",
    body: `
      <p class="lede">導関数は変化率です。ある量が、別の量の変化に応じてどれだけ速く変わるかを表します。現実の場面では単位と符号をもち、さまざまな問いに答えてくれます。</p>
      <p>この円錐には水が毎分 ${f(M.CONE.q, 1)} m³ の一定の割合で注がれますが、水面の上昇はだんだん遅くなります。深さ ${M.CONE.at} m のとき、水面は毎分 ${f(M.CONE_DH, 3)} m で上がります。導関数は、その速さと、遅くなる理由を正確に示します。</p>
      <p>この章では、導関数を動く粒子の速度として、また冷却・成長・充填の変化率として読み取ります。あわせて変化する量どうしを結ぶ変化率（<b>関連する変化率</b>）、接線による値の推定（<b>線形近似</b>）、0/0 型や ∞/∞ 型の極限を導関数で求める方法（<b>ロピタルの定理</b>）を扱います。</p>`,
    cam: { target: [180, 3.2, 0], az: 24, el: 18, dist: 25 }, lit: 'water', look: {}, scene: 'cone',
    fig: "円錐形のタンクに水を入れる",
  },
  {
    kicker: '4.1', title: "文脈の中の導関数", sub: "単位と符号",
    body: `
      <p class="lede"><i>y</i> = <i>f</i>(<i>x</i>) のとき、<i>f</i> ′(<i>x</i>) は <i>x</i> に対する <i>y</i> の変化率です。単位は <i>x</i> の単位あたりの <i>y</i> の単位で、符号は <i>y</i> が増えているか減っているかを表します。</p>
      <p>${M.COFFEE.T0} °C で注いだコーヒーが ${M.COFFEE.room} °C の部屋で冷めていきます：${tex.inline(String.raw`T(t) = 20 + 70e^{-0.08t}`)}（<i>t</i> は分）。赤い接線の傾きは</p>
      <div class="eq">${tex(String.raw`T'(t) = -5.6e^{-0.08t}`)}</div>
      <div class="eq">${tex(String.raw`T'(${T10}) = ${f(M.DT_AT)}\ {}^\circ\text{C/min}`)}</div>
      <p><b>意味：</b><i>t</i> = ${T10} 分のとき、コーヒーの温度は毎分 ${f(-M.DT_AT)} °C の割合で<i>下がっています</i>。完全な答えには、量、時刻、向き、単位を述べます。</p>
      <p>これは、最初の ${T10} 分間にコーヒーが ${f(-M.DT_AT)} °C 下がったという意味ではありません。その平均変化率は (${f(M.T_AT)} − ${M.COFFEE.T0})/${T10} = ${f(M.AVG10)} °C/分 です。そして ${tex.inline(String.raw`T''(${T10}) = ${f(M.d2temp(T10), 3)}\ {}^\circ\text{C/min}^2 > 0`)} なので、冷却そのものも遅くなっています。</p>`,
    cam: { target: [0.4, 3.1, 0], az: -8, el: 6, dist: 27 }, lit: 'tangent', look: {}, scene: 'coffee',
    fig: "冷めていくコーヒー",
  },
  {
    kicker: '4.2', title: "位置、速度、加速度", sub: "直線上の運動",
    body: `
      <p class="lede">直線上を動く粒子の位置を <i>x</i>(<i>t</i>) とすると、速度は <i>v</i> = <i>x</i>′、加速度は <i>a</i> = <i>v</i>′ = <i>x</i>″ です。</p>
      <div class="eq">${tex(String.raw`x(t) = t^3 - 6t^2 + 9t`)}</div>
      <p>よって <i>v</i> = 3<i>t</i>² − 12<i>t</i> + 9 = 3(<i>t</i> − 1)(<i>t</i> − 3)、<i>a</i> = 6<i>t</i> − 12 です。粒子が<b>静止する</b>のは <i>v</i> = 0 のとき、つまり <i>t</i> = 1 と <i>t</i> = 3 です。<b>向きを変える</b>のは <i>v</i> の符号が変わるところだけで、これは両方で起こります。粒子は 0 &lt; <i>t</i> &lt; 1 と <i>t</i> &gt; 3 で右へ（<i>v</i> &gt; 0）、1 &lt; <i>t</i> &lt; 3 で左へ動きます。直線の横の軌跡は、各区間を別々の列に示しています。</p>
      <table class="data">
        <tr><th><i>t</i> (s)</th>${vAt.map(t => `<td>${t}</td>`).join('')}</tr>
        <tr><th><i>x</i> (m)</th>${vAt.map(t => `<td>${f(M.px(t), 0)}</td>`).join('')}</tr>
        <tr><th><i>v</i> (m/s)</th>${vAt.map(t => `<td>${f(M.pv(t), 0)}</td>`).join('')}</tr>
        <tr><th><i>a</i> (m/s²)</th>${vAt.map(t => `<td>${f(M.pa(t), 0)}</td>`).join('')}</tr>
      </table>
      <p>0 から 4 s までの変位は ${f(M.px(4), 0)} m ですが、移動した道のりは ${f(M.pdist(4), 0)} m です。行って、戻って、また行くからです。</p>`,
    cam: { target: [28.2, 3.5, 0], az: -4, el: 11, dist: 29 }, lit: 'vGraph', look: { rest: 1 }, scene: 'part',
    fig: "粒子とそのグラフ",
  },
  {
    kicker: '4.3', title: "加速か減速か", sub: "v と a の符号を比べる",
    body: `
      <p class="lede">速さは |<i>v</i>| です。<i>v</i> と <i>a</i> の符号が同じとき粒子は<b>加速</b>し、符号が逆のとき<b>減速</b>します。</p>
      <p>加速度が負というだけでは減速とは限りません。1 &lt; <i>t</i> &lt; 2 では両方とも負なので、粒子は左へどんどん速く動きます。色のついた帯は加速している区間を示します。</p>
      <table class="data">
        <tr><th>区間</th><th><i>v</i></th><th><i>a</i></th><th>速さ</th></tr>
        <tr><td>0 &lt; <i>t</i> &lt; 1</td><td>+</td><td>−</td><td>減速</td></tr>
        <tr><td>1 &lt; <i>t</i> &lt; 2</td><td>−</td><td>−</td><td>加速</td></tr>
        <tr><td>2 &lt; <i>t</i> &lt; 3</td><td>−</td><td>+</td><td>減速</td></tr>
        <tr><td>3 &lt; <i>t</i> &lt; 4</td><td>+</td><td>+</td><td>加速</td></tr>
      </table>
      <p><i>t</i> = 2 では <i>a</i> = 0 で、左向きの速さは最大の ${f(-M.pv(2), 0)} m/s になります。速度のグラフでは、この規則が一目でわかります。グラフが <i>t</i> 軸から離れていくところで、粒子は加速しています。</p>`,
    cam: { target: [34, 3.5, 0], az: 4, el: 11, dist: 30 }, lit: 'aGraph', look: { speed: 1 }, scene: 'part',
    fig: "符号が同じか、逆か",
  },
  {
    kicker: '4.4', title: "ほかの文脈での変化率", sub: "何に対する変化でも",
    body: `
      <p class="lede">変化率は、時間に対するものとは限りません。ある量を別の量で微分したものの単位は、前者の単位を後者の単位で割ったものです。</p>
      <p>風船の体積は半径で決まります：${tex.inline(String.raw`V = \tfrac43\pi r^3`)}（体積は cm³、<i>r</i> は cm）。</p>
      <div class="eq">${tex(String.raw`\frac{dV}{dr} = 4\pi r^2 = 4\pi(${M.BAL.at})^2 = 36\pi \approx ${f(M.DV_AT, 1)}`)}</div>
      <p><b>意味：</b>半径が ${M.BAL.at} cm のとき、体積は半径 1 センチメートルあたり約 ${f(M.DV_AT, 1)} cm³ の割合で増えています。</p>
      <p>4π<i>r</i>² は風船の表面積で、赤い殻がその理由を示しています。厚さ Δ<i>r</i> の薄い層には、およそ（表面積）·Δ<i>r</i> が入ります。Δ<i>r</i> = ${M.BAL.dr} のとき、それは ${f(M.bdvol(3) * M.BAL.dr)} cm³ で、実際の増加量は ${f(M.SHELL)} cm³ です。</p>
      <p>経済学でも同じように読みます。<i>C</i>(<i>x</i>) が <i>x</i> 個を作る費用（ドル）なら、<i>C</i>′(<i>x</i>)（ドル/個）は、もう 1 個作る費用のおよその値です。</p>`,
    cam: { target: [61.4, 3.0, 0], az: -6, el: 7, dist: 29 }, lit: 'volTangent', look: {}, scene: 'balloon',
    fig: "風船の体積と半径",
  },
  {
    kicker: '4.5', title: "表から求める変化率", sub: "データから導関数を見積もる",
    body: `
      <p class="lede">ある量が数個の時刻でしかわからないとき、その点を含む最も近い区間での差分商を使って導関数を見積もる。</p>
      <table class="data">
        <tr><th><i>t</i>（時間）</th>${TAB.t.map(t => `<td>${t}</td>`).join('')}</tr>
        <tr><th><i>W</i>(<i>t</i>)（ガロン）</th>${TAB.W.map(w => `<td>${w}</td>`).join('')}</tr>
      </table>
      <p><i>W</i> ′(${TAB.at}) を見積もるには、これをはさむ <i>t</i> = 5 と <i>t</i> = 9 を使う：</p>
      <div class="eq">${tex(String.raw`W'(${TAB.at}) \approx \frac{W(9) - W(5)}{9 - 5} = \frac{31}{4}`)}</div>
      <p>つまり ${f(M.TAB_EST)} gal/h である。</p>
      <p><b>意味：</b><i>t</i> = ${TAB.at} 時間のとき、水の量は毎時約 ${f(M.TAB_EST)} ガロンの割合で増えている。割線の傾きは [5, 9] での<b>平均</b>変化率で、瞬間変化率の最良の代わりになる。</p>
      <p>12時間全体の平均変化率は (248 − 120)/12 = ${f(M.TAB_AVG)} gal/h である。傾きは区間ごとに小さくなり (20, 15, 7.75, 4)、タンクはだんだんゆっくり満たされていく。</p>
    `,
    cam: { target: [90.3, 3.1, 0], az: -6, el: 6, dist: 30 }, lit: 'secant', look: {}, scene: 'table',
    fig: "データを通る割線",
  },
  {
    kicker: '4.6', title: "関連する変化率", sub: "一緒に変化する量",
    body: `
      <p class="lede">2つの量が式で結ばれ、どちらも時間とともに変化するとき、その式を <i>t</i> で微分すると、2つの変化率が結びつく。</p>
      <p>池に石を落とすと、波紋の半径が ${M.POND.drdt} m/s で広がる。内側の面積は <i>A</i> = π<i>r</i>² である。<i>A</i> も <i>r</i> も <i>t</i> の関数なので、連鎖律より</p>
      <div class="eq">${tex(String.raw`\frac{dA}{dt} = 2\pi r\,\frac{dr}{dt}`)}</div>
      <p><i>r</i> = ${M.POND.at} m のとき、${tex.inline(String.raw`\frac{dA}{dt} = 2\pi(${M.POND.at})(${M.POND.drdt}) = 4\pi \approx ${f(M.DA_AT)}\ \text{m}^2/\text{s}`)}。</p>
      <p>半径は一定の割合で増えるが、面積はどんどん速く増える。各瞬間に、円周 2π<i>r</i> の長さをもつ帯状の部分（濃い赤の輪）が加わるからだ。</p>
      <p><i>r</i> = ${M.POND.at} を代入するのは微分した<b>あと</b>にする。先に代入すると <i>A</i> = 16π は定数になり、その導関数は 0 になってしまう。</p>
    `,
    cam: { target: [120.3, 0, 0.4], az: 0, el: 42, dist: 31 }, lit: 'ripple', look: {}, scene: 'pond',
    fig: "広がる波紋",
  },
  {
    kicker: '4.7', title: "滑りおちるはしご", sub: "関連する変化率の問題を解く",
    body: `
      <p class="lede">手順：図を描き、変化する量に名前をつけ、それらを結ぶ式を書き、<i>t</i> で微分し、最後にその瞬間の値を代入する。</p>
      <p>長さ ${M.LAD.L} m のはしごが壁に立てかけてある。足元を ${M.LAD.dxdt} m/s で引き出す。足元が壁から ${M.LAD.at} m のとき、上端はどれだけの速さで滑り落ちるか。</p>
      <div class="eq">${tex(String.raw`x^2 + y^2 = 25`)}</div>
      <div class="eq">${tex(String.raw`2x\frac{dx}{dt} + 2y\frac{dy}{dt} = 0`)}</div>
      <p>よって d<i>y</i>/d<i>t</i> = −(<i>x</i>/<i>y</i>)(d<i>x</i>/d<i>t</i>) となる。<i>x</i> = ${M.LAD.at}、<i>y</i> = √(25 − 9) = ${f(M.LAD_Y, 0)} のとき：</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dt} = -\frac{3}{4}(${M.LAD.dxdt}) = ${f(M.LAD_DY, 1)}\ \text{m/s}`)}</div>
      <p>上端は ${f(-M.LAD_DY, 1)} m/s で滑り落ちる。マイナス符号が「下向き」を表す。足元は一定の速さで動くが、<i>x</i>/<i>y</i> が大きくなるので上端は落ちるにつれて速くなる。<i>x</i> = ${M.LAD.x1} ではすでに ${f(-M.ladDY(M.LAD.x1))} m/s である。</p>
    `,
    cam: { target: [150.2, 2.7, 0], az: 28, el: 12, dist: 25 }, lit: 'topRate', look: {}, scene: 'ladder',
    fig: "壁をずり落ちるはしご",
  },
  {
    kicker: '4.8', title: "水が満ちていく円錐", sub: "余分な変数を消す",
    body: `
      <p class="lede">式に変数が1つ多いときは、別の関係（たいていは相似な三角形）を見つけ、変化率のわからない変数を消去する。</p>
      <p>半径 ${M.CONE.R} m、深さ ${M.CONE.H} m の逆円錐形の容器に、毎分 ${M.CONE.q} m³ で水を入れる。水の深さが ${M.CONE.at} m のとき、水面はどれだけの速さで上がるか。</p>
      <p>水も円錐になる：${tex.inline(String.raw`V = \tfrac13\pi r^2h`)}。相似な三角形より <i>r</i>/<i>h</i> = 2/4、つまり <i>r</i> = <i>h</i>/2 なので</p>
      <div class="eq">${tex(String.raw`V = \frac{\pi h^3}{12} \;\Rightarrow\; \frac{dV}{dt} = \frac{\pi h^2}{4}\frac{dh}{dt}`)}</div>
      <p><i>h</i> = ${M.CONE.at} のとき：${tex.inline(String.raw`${M.CONE.q} = \frac{9\pi}{4}\frac{dh}{dt}`)}、よって</p>
      <div class="eq">${tex(String.raw`\frac{dh}{dt} = \frac{6}{9\pi} \approx ${f(M.CONE_DH, 3)}\ \text{m/min}`)}</div>
      <p>π<i>h</i>²/4 は水面の面積 π<i>r</i>² である。同じ流入量がどんどん広い水面に広がるので、水面の上昇はだんだん遅くなる。</p>
    `,
    cam: { target: [180, 3.0, 0], az: 14, el: 12, dist: 23 }, lit: 'rise', look: {}, scene: 'cone',
    fig: "水が入っていく逆円錐",
  },
  {
    kicker: '4.9', title: "伸びていく影", sub: "再び相似な三角形",
    body: `
      <p class="lede">光は直進するので、街灯、人、影の先端は相似な三角形をつくる。</p>
      <p>身長 ${M.SHA.tall} m の人が、高さ ${M.SHA.lamp} m の街灯から ${M.SHA.v} m/s で遠ざかる。<i>x</i> を柱からの距離、<i>s</i> を影の長さとする。大きい三角形（街灯）と小さい三角形（人）は、先端の角を共有する：</p>
      <div class="eq">${tex(String.raw`\frac{s}{1.8} = \frac{x+s}{6}`)}</div>
      <p>よって 6<i>s</i> = 1.8<i>x</i> + 1.8<i>s</i>、4.2<i>s</i> = 1.8<i>x</i>、<i>s</i> = (3/7)<i>x</i> となる。微分すると：</p>
      <div class="eq">${tex(String.raw`\frac{ds}{dt} = \tfrac37\frac{dx}{dt} = \tfrac37(${M.SHA.v}) \approx ${f(M.SHA_DS, 3)}\ \text{m/s}`)}</div>
      <p>影は、歩く人がどこにいても ${f(M.SHA_DS, 3)} m/s で伸びる。この変化率は <i>x</i> によらない。影の先端は ${tex.inline(String.raw`\frac{d(x+s)}{dt} = \tfrac{10}{7}(${M.SHA.v}) \approx ${f(M.SHA_TIP, 3)}`)} m/s で動き、歩く人より速い。問題文をよく読もう。「影の長さ」と「影の先端」は別の変化率である。</p>
    `,
    cam: { target: [208.6, 2.8, 0], az: 12, el: 9, dist: 31 }, lit: 'shadowLen', look: {}, scene: 'shadow',
    fig: "街灯から遠ざかる歩行",
  },
  {
    kicker: '4.10', title: "局所線形性", sub: "推定値としての接線",
    body: `
      <p class="lede">微分可能な関数を十分に拡大すると、グラフは直線に見えます。ほとんど自分の接線と同じです。</p>
      <p>そこで <i>x</i> = <i>a</i> の近くでは、接線、つまり<b>線形近似</b>で関数を近似できます。</p>
      <div class="eq">${tex(String.raw`L(x) = f(a) + f'(a)(x - a)`)}</div>
      <p><i>a</i> = 4 での ${tex.inline(String.raw`f(x) = \sqrt{x}`)} では、<i>f</i>(4) = 2 で ${tex.inline(String.raw`f'(x) = \frac{1}{2\sqrt x}`)} なので、<i>f</i> ′(4) = 1/4 となり、</p>
      <div class="eq">${tex(String.raw`\sqrt{${M.LIN.x}} \approx L(${M.LIN.x}) = 2 + \tfrac14(0.2) = ${f(M.LIN_EST)}`)}</div>
      <p>真の値は ${f(M.LIN_TRUE, 5)} で、差は ${f(M.LIN_EST - M.LIN_TRUE, 5)} です。図は (4, 2) のまわりの窓を百倍に拡大していて、曲線が赤い線に重なるようにまっすぐになります。<i>a</i> から離れると推定は悪くなるので、求めたい点に近くて値がわかっている点を使いましょう。</p>
      `,
    cam: { target: [240, 3.8, 0], az: -5, el: 4, dist: 25 }, lit: 'zoom', look: {}, scene: 'lin',
    fig: "√x を拡大する",
  },
  {
    kicker: '4.11', title: "過大か、過小か", sub: "凹凸で決まる",
    body: `
      <p class="lede">接線による見積もりが大きすぎるか小さすぎるかは、接線が曲線のどちら側にあるかで決まる。それが凹凸である。</p>
      <p><i>a</i> の近くで <i>f</i> ″ &lt; 0（上に凸）なら、曲線は接線の下に曲がる：<i>L</i>(<i>x</i>) は<b>過大評価</b>である。<i>f</i> ″ &gt; 0（下に凸）なら、曲線は接線の上に曲がる：<b>過小評価</b>である。</p>
      <p>√<i>x</i> では ${tex.inline(String.raw`f''(x) = -\tfrac14 x^{-3/2} < 0`)} なので、${tex.inline(String.raw`\sqrt{${M.LIN.x}} \approx ${f(M.LIN_EST)}`)} は過大評価である（赤い隙間）。</p>
      <p>e<sup><i>x</i></sup> の 0 での接線は <i>L</i>(<i>x</i>) = 1 + <i>x</i> で、${tex.inline(String.raw`(e^x)'' = e^x > 0`)} なので</p>
      <div class="eq">${tex(String.raw`e^{${M.EX_AT}} \approx 1 + (${M.EX_AT}) = ${f(M.EX_EST, 1)}`)}</div>
      <p>は過小評価である。真の値は ${f(M.EX_TRUE, 4)} である（青い隙間）。AP 試験では、<i>a</i> と <i>x</i> の間の区間での <i>f</i> ″ の符号を根拠に説明する。</p>
    `,
    cam: { target: [272, 3.9, 0], az: -5, el: 4, dist: 25 }, lit: 'gapDown', look: {}, scene: 'over',
    fig: "上にある接線、下にある接線",
  },
  {
    kicker: '4.12', title: "ロピタルの定理", sub: "0/0 の形",
    body: `
      <p class="lede"><i>x</i> → <i>a</i> のとき <i>f</i>(<i>x</i>) と <i>g</i>(<i>x</i>) がどちらも 0 に近づく（またはどちらも ±∞ に近づく）なら、<i>f</i>/<i>g</i> の極限は、存在すれば <i>f</i> ′/<i>g</i> ′ の極限に等しい。</p>
      <div class="eq">${tex(String.raw`\lim_{x\to a}\frac{f(x)}{g(x)} = \lim_{x\to a}\frac{f'(x)}{g'(x)}`)}</div>
      <p><i>x</i> = 1 では ln <i>x</i>/(<i>x</i>² − 1) は 0/0 の形である。分子と分母を<b>別々に</b>微分する（商の微分法ではない）：</p>
      <div class="eq">${tex(String.raw`\lim_{x\to1}\frac{\ln x}{x^2-1} = \lim_{x\to1}\frac{1/x}{2x} = \frac12`)}</div>
      <p>なぜ成り立つか：<i>a</i> の近くでは両方の関数がほぼ接線になり、<i>f</i> ≈ <i>f</i> ′(<i>a</i>)(<i>x</i> − <i>a</i>)、<i>g</i> ≈ <i>g</i> ′(<i>a</i>)(<i>x</i> − <i>a</i>) で、(<i>x</i> − <i>a</i>) が約分される。図では両方の高さが 0 に縮むが、その比は傾きの比である 1 対 2 に落ち着く。</p>
      <p>まず形を確かめよう。0/0 でも ∞/∞ でもなければ、この法則は使えない。</p>
    `,
    cam: { target: [303.6, 3.3, 0], az: -6, el: 4, dist: 25 }, lit: 'heights', look: {}, scene: 'lh',
    fig: "同時に 0 に向かう2つの関数",
  },
  {
    kicker: '4.13', title: "無限大でのロピタルの定理", sub: "∞/∞ の形、2回使う",
    body: `
      <p class="lede">この法則は ∞/∞ でも同じように使え、結果がまだ不定形なら何度でも使える。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lim_{x\to\infty}\frac{x^2}{e^x} &= \lim_{x\to\infty}\frac{2x}{e^x} \\ &= \lim_{x\to\infty}\frac{2}{e^x} = 0\end{aligned}`)}</div>
      <p>どちらのステップも ∞/∞ から始まる。各ステップで関数は変わるが極限は変わらない。3つの曲線は違っていても、すべて一緒に 0 へ下がっていく。</p>
      <table class="data">
        <tr><th><i>x</i></th><th><i>x</i>²/e<sup><i>x</i></sup></th><th>2<i>x</i>/e<sup><i>x</i></sup></th><th>2/e<sup><i>x</i></sup></th></tr>
        ${[5, 10].map(x => `<tr><td>${x}</td><td>${M.r0(x).toPrecision(3)}</td><td>${M.r1(x).toPrecision(3)}</td><td>${M.r2(x).toPrecision(3)}</td></tr>`).join('')}
      </table>
      <p>不定形でなくなったら止める。2/e<sup><i>x</i></sup> は 2/∞ で、明らかに 0 である。同じ手順を繰り返すと、e<sup><i>x</i></sup> は <i>x</i> のどんな冪よりも速く増えることがわかる。</p>
    `,
    cam: { target: [334, 3.2, 0], az: -6, el: 4, dist: 23 }, lit: 'ratio0', look: {}, scene: 'inf',
    fig: "3つの比、1つの極限",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  // 4.1
  tempGraph: { text: "コーヒーの温度 T(t) = 20 + 70e^(−0.08t)。最初は速く下がり、やがて室温の 20 °C に近づいて落ち着く。", facts: s => [['t', `${r(s.coffee.t, 1)} min`], ['T(t)', `${r(M.temp(s.coffee.t))} °C`]] },
  tangent: { text: "接線の傾きは瞬間変化率 T′(t) である。単位は、グラフの縦の単位を横の単位で割ったもの：°C/分。", facts: s => [['T′(t)', `${r(M.dtemp(s.coffee.t))} °C/min`], ['T″(t)', `${r(M.d2temp(s.coffee.t), 3)} °C/min²`], ['meaning', M.dtemp(s.coffee.t) < 0 ? 'cooling' : 'warming']] },
  cup: { text: "温度計はグラフの高さの目盛りに合わせて描かれている。赤い柱は、動く点と同じ高さにある。", facts: s => [['temperature', `${r(M.temp(s.coffee.t), 1)} °C`], ['room', `${M.COFFEE.room} °C`]] },
  // 4.2–4.3
  xGraph: { text: "時間に対する位置。傾きは速度である。接線が水平な点（t = 1 と t = 3）では、粒子は一瞬静止している。", facts: s => [['x(t)', `${r(M.px(s.part.t))} m`], ["傾き = v", `${r(M.pv(s.part.t))} m/s`]] },
  vGraph: { text: "時間に対する速度。符号は向き、傾きは加速度、軸からの距離は速さを表す。", facts: s => [['v(t)', `${r(M.pv(s.part.t))} m/s`], ['speed', `${r(Math.abs(M.pv(s.part.t)))} m/s`], ["傾き = a", `${r(M.pa(s.part.t))} m/s²`]] },
  aGraph: { text: "時間に対する加速度：a = 6t − 12、t = 2 で 0。符号を速度の符号と比べると、加速しているか減速しているかがわかる。", facts: s => [['a(t)', `${r(M.pa(s.part.t))} m/s²`], ['v·a', M.speedingUp(s.part.t) ? "> 0：加速している" : "< 0：減速中"]] },
  line: { text: "粒子が動く数直線。軌跡は区間ごとの帯に分けてある：t = 1 まで右向き、t = 3 まで左向き、そのあと再び右向き。", facts: s => [['position', `${r(M.px(s.part.t))} m`], ["ここまでの道のり", `${r(M.pdist(s.part.t))} m`]] },
  particle: { text: "黒い矢印は速度、赤い矢印は加速度。同じ向きのとき、粒子は加速している。", facts: s => [['t', `${r(s.part.t)} s`], ['v', `${r(M.pv(s.part.t))} m/s`], ['a', `${r(M.pa(s.part.t))} m/s²`]] },
  // 4.4
  volGraph: { text: "半径に対する体積 V = (4/3)πr³。どちらの軸も時間ではない。傾きは、半径1単位あたりの体積の変化率である。", facts: s => [['r', `${r(M.balR(s.balloon.t))} cm`], ['V', `${r(M.bvol(M.balR(s.balloon.t)), 1)} cm³`]] },
  volTangent: { text: "傾き dV/dr = 4πr² は表面積である。r とともに大きくなる。半径が 1 cm 増えるたびに、前より多くの体積が加わる。", facts: s => [['dV/dr', `${r(M.bdvol(M.balR(s.balloon.t)), 1)} cm³/cm`]] },
  balloon: { text: "半径 r の球が大きくなっていく。", facts: s => [['r', `${r(M.balR(s.balloon.t))} cm`], ['V', `${r(M.bvol(M.balR(s.balloon.t)), 1)} cm³`]] },
  shell: { text: `厚さ ${M.BAL.dr} cm の殻。その体積はおよそ表面積×厚さ：ΔV ≈ 4πr²·Δr。`, facts: s => { const q = M.balR(s.balloon.t); return [['estimate', `${r(M.bdvol(q) * M.BAL.dr, 1)} cm³`], ['exact', `${r(M.bvol(q + M.BAL.dr) - M.bvol(q), 1)} cm³`]]; } },
  // 4.5
  data: { text: "W(t) の5つの測定値。測定と測定の間は確かなことはわからない。灰色の線分は点をつないでいるだけである。", facts: () => M.TAB.t.map((t, i) => [`W(${t})`, `${M.TAB.W[i]} gal`]) },
  secant: { text: "隣り合う2つの測定値を通る割線。その傾き ΔW/Δt はその区間の平均変化率で、区間内の W′ の見積もりになる。", facts: s => { let i = 0; while (i < 3 && s.table.t > M.TAB.t[i + 1]) i++; return [['interval', `[${M.TAB.t[i]}, ${M.TAB.t[i + 1]}] 時間`], ['slope', `${r(M.tabSlope(i))} gal/h`]]; } },
  waterTank: { text: "測定値の元になったタンク。時間がたつにつれて、満たされる速さが遅くなる。", facts: s => [['t', `${r(s.table.t, 1)} h`], ["W（つなげたもの）", `${r(M.tabW(s.table.t), 0)} gal`]] },
  // 4.6
  pond: { text: "静かな水面。石が中心に落ちたところ。", facts: () => [['dr/dt', `${M.POND.drdt} m/s`]] },
  ripple: { text: "波紋と、その内側の面積。濃い輪は、次の4分の1秒で増える面積で、およそ円周 × 半径の増加分。", facts: s => { const q = M.pondR(s.pond.t); return [['r', `${r(q)} m`], ['A', `${r(M.pondA(q))} m²`], ["dA/dt = 2πr·dr/dt", `${r(M.pondDA(q))} m²/s`]]; } },
  radius: { text: "半径は一定の 0.5 m/s で増える。この変化率は与えられており、求めるのは面積の変化率である。", facts: s => [['r', `${r(M.pondR(s.pond.t))} m`], ['dr/dt', `${M.POND.drdt} m/s`]] },
  // 4.7
  wall: { text: "壁と床は直角に交わるので、どの瞬間でも x² + y² = 5² が成り立つ。", facts: () => [['ladder', `${M.LAD.L} m`]] },
  ladder: { text: "両端は動くが、長さは変わらない。この一定の長さが dx/dt と dy/dt を結びつける。", facts: s => { const x = M.ladX(s.ladder.t); return [['x', `${r(x)} m`], ['y', `${r(M.ladY(x))} m`], ["x² + y²", `${r(x * x + M.ladY(x) ** 2)} m²`]]; } },
  footRate: { text: "足もとは一定の速さで引き出される。", facts: () => [['dx/dt', `+${r(M.LAD.dxdt)} m/s`]] },
  topRate: { text: "上端の速度は dy/dt = −(x/y)·dx/dt。はしごが寝るにつれて x/y は大きくなり、上端はより速く落ちる。", facts: s => { const x = M.ladX(s.ladder.t); return [['x/y', `${r(x / M.ladY(x))}`], ['dy/dt', `${r(M.ladDY(x))} m/s`], ['dθ/dt', `${r(M.ladDTH(x), 3)} rad/s`]]; } },
  // 4.8
  tank: { text: `逆円錐形の容器。上面の幅（半径）は ${M.CONE.R} m、深さは ${M.CONE.H} m。水平な断面はどれも円で、その半径は先端からの高さの半分である。`, facts: () => [["満杯のときの体積", `${r(M.coneV(M.CONE.H))} m³`]] },
  water: { text: "水は容器と相似な円錐になる：r = h/2 なので、V = πh³/12 は h だけで決まる。", facts: s => { const h = M.coneHt(s.cone.t); return [['h', `${r(h)} m`], ['r', `${r(h / 2)} m`], ['V', `${r(M.coneV(h))} m³`]]; } },
  rise: { text: "水位の変化率は dh/dt = 1.5 / (πr²)：流入量を水面の面積で割ったものである。", facts: s => { const h = M.coneHt(s.cone.t); return [["表面積", `${r(Math.PI * (h / 2) ** 2)} m²`], ['dh/dt', `${r(M.coneDH(h), 3)} m/min`]]; } },
  // 4.9
  lamp: { text: "高さ 6 m にある光源。そこから出る赤い光線は歩く人の頭すれすれを通り、影の先端に届く。", facts: () => [['height', `${M.SHA.lamp} m`]] },
  person: { text: "街灯から一定の速さで遠ざかる歩行者。", facts: s => [['x', `${r(M.shaX(s.shadow.t))} m`], ['dx/dt', `${r(M.SHA.v, 1)} m/s`]] },
  shadowLen: { text: "影の長さ s = (3/7)x。影の長さは毎秒 (3/7)(1.2) m の一定の割合で伸び、先端は毎秒 (10/7)(1.2) m で動く。", facts: s => { const x = M.shaX(s.shadow.t); return [['s', `${r(M.shaS(x))} m`], ['ds/dt', `${r(M.SHA_DS, 3)} m/s`], ["先端の速さ", `${r(M.SHA_TIP, 3)} m/s`]]; } },
  // 4.10
  overview: { text: "√x のグラフ全体。赤い枠は右側に拡大して表示される範囲で、(4, 2) に迫っていく。", facts: s => { const k = M.zoomK(s.lin.t); return [['window', `${r(4 - 2 * k)} ≤ x ≤ ${r(4 + 2 * k)}`]]; } },
  zoom: { text: "(4, 2) のまわりの範囲を、常に同じ大きさの正方形に収まるよう拡大したもの。範囲が小さくなるほど、曲線は接線と見分けがつかなくなる。", facts: s => { const k = M.zoomK(s.lin.t); return [['magnification', `×${Math.round(M.ZOOM0 / k)}`], ["窓の端での √x", `${r(M.sq(4 + 2 * k), 4)}`], ["そこでの L(x)", `${r(M.sqL(4 + 2 * k), 4)}`]]; } },
  tangentLine: { text: "x = 4 での接線 L(x) = 2 + (x − 4)/4。", facts: () => [['L(4.2)', r(M.LIN_EST, 4)], ['√4.2', r(M.LIN_TRUE, 4)]] },
  // 4.11
  concDown: { text: "√x は上に凸：f″(x) = −x^(−3/2)/4 < 0。接線より下側に離れていく。", facts: s => [['x', r(M.ovrX(s.over.t))], ['f″(x)', r(-0.25 * M.ovrX(s.over.t) ** -1.5, 4)]] },
  concUp: { text: "eˣ は下に凸：第2次導関数は eˣ > 0。接線より上側に離れていく。", facts: s => [['x', r(M.ovrU(s.over.t))], ['f″(x)', r(Math.exp(M.ovrU(s.over.t)), 4)]] },
  gapDown: { text: "誤差 L(x) − √x は正：接線による推定値は大きすぎる。", facts: s => { const x = M.ovrX(s.over.t); return [['L(x)', r(M.sqL(x), 4)], ['√x', r(M.sq(x), 4)], ["L − f", r(M.sqL(x) - M.sq(x), 4)]]; } },
  gapUp: { text: "誤差 L(x) − eˣ は負：接線による推定値は小さすぎる。", facts: s => { const u = M.ovrU(s.over.t); return [['L(x)', r(M.exL(u), 4)], ['eˣ', r(Math.exp(u), 4)], ["L − f", r(M.exL(u) - Math.exp(u), 4)]]; } },
  // 4.12
  numer: { text: "分子の ln x。(1, 0) を通り、傾きは 1。", facts: s => [['f(x)', r(M.lhF(M.lhX(s.lh.t)), 4)], ["f′(x) = 1/x", r(M.lhDF(M.lhX(s.lh.t)), 4)]] },
  denom: { text: "分母の x² − 1。(1, 0) を通り、傾きは 2。", facts: s => [['g(x)', r(M.lhG(M.lhX(s.lh.t)), 4)], ["g′(x) = 2x", r(M.lhDG(M.lhX(s.lh.t)), 4)]] },
  tangents: { text: "x = 1 での2本の接線 y = x − 1 と y = 2(x − 1)。1 の近くでは曲線は接線にぴったり沿うので、f/g ≈ (x − 1)/(2(x − 1)) = 1/2。", facts: () => [['f′(1)/g′(1)', '1/2']] },
  heights: { text: "動く x での f(x) と g(x) を高さで表したもの。どちらも 0 に近づくが、一方は常にもう一方の約半分である。", facts: s => { const x = M.lhX(s.lh.t); return [['x', r(x, 4)], ['f/g', r(M.lhF(x) / M.lhG(x), 4)], ['f′/g′', r(M.lhDF(x) / M.lhDG(x), 4)]]; } },
  // 4.13
  ratio0: { text: "x²/eˣ：分子も分母も限りなく大きくなる。∞/∞ の形である。", facts: s => { const x = M.infX(s.inf.t); return [['x', r(x)], ['x²/eˣ', M.r0(x).toPrecision(3)]]; } },
  ratio1: { text: "1回適用すると 2x/eˣ。まだ ∞/∞ なので、もう一度ロピタルの定理を使う。", facts: s => { const x = M.infX(s.inf.t); return [['x', r(x)], ['2x/eˣ', M.r1(x).toPrecision(3)]]; } },
  ratio2: { text: "2回適用すると 2/eˣ：分子は定数、分母は限りなく大きくなるので、極限は 0 である。", facts: s => { const x = M.infX(s.inf.t); return [['x', r(x)], ['2/eˣ', M.r2(x).toPrecision(3)]]; } },
};
