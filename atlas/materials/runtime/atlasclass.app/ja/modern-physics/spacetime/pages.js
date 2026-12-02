// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);
const us = x => (x * 1e6).toFixed(2);
const fx = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

export const PAGES = [
  {
    kicker: "第2章", title: "時空", sub: "出来事、世界線、ローレンツ変換",
    body: `
      <p class="lede">あらゆる出来事には場所と時刻があり、これを<b>事象</b>とよびます。第1章では、相対的に動く観測者が、その両方について意見が食い違うことを見ました。この章では、ある観測者の座標を別の観測者の座標に変換する正確な規則と、全員が一致する唯一のものを見つけます。</p>
      <p>この図は<b>時空図</b>で、横に位置 <i>x</i>、縦に時間をとり、時間は <i>ct</i> で測ってどちらも km にそろえ、光は 45° で走ります。赤い点が1つの事象です。第2の座標系が ${M.EV.beta}<i>c</i> まで速くなると、その軸(青)は閉じていくはさみのように光の線に向かって傾き、事象はその座標系で新しい座標をもちます。</p>
      <p>この1枚の図から、ローレンツ変換、不変な間隔、<i>c</i> を超えない速度の合成、光のドップラー効果、そして双子のパラドックスの解決が導かれます。</p>`,
    cam: { target: [ST.diagram + 0.2, -0.3, 0], az: 0, el: 4, dist: 30 }, lit: 'primed', look: {}, scene: 'diagram',
    fig: "2つの座標系での事象",
  },
  {
    kicker: '2.1', title: "ローレンツ変換", sub: "ある座標系の座標から別の座標系の座標へ",
    body: `
      <p class="lede">座標系 S′ は、座標系 S の <i>x</i> 軸に沿って速度 <i>v</i> で動き、<i>t</i> = <i>t</i>′ = 0 で原点が一致しています。S で (<i>x</i>, <i>t</i>) にある事象は、S′ では次の座標になります。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x' &= \gamma\,(x - vt) \\ t' &= \gamma\left(t - \frac{vx}{c^2}\right)\end{aligned}`)}</div>
      <p>そして <i>y</i>′ = <i>y</i>、<i>z</i>′ = <i>z</i> です。逆に変換するには、プライムを入れ替えて <i>v</i> の符号を変えます。低速では γ ≈ 1 で <i>vx</i>/<i>c</i><sup>2</sup> はごく小さく、ガリレイの <i>x</i>′ = <i>x</i> − <i>vt</i>、<i>t</i>′ = <i>t</i> が残ります。</p>
      <p>時間の遅れ、長さの収縮、同時性の相対性は、この2つの式からすべて出てきます。項 <i>vx</i>/<i>c</i><sup>2</sup> が同時性にあたります。同じ <i>t</i> で異なる <i>x</i> の事象は、異なる <i>t</i>′ になります。</p>
      <p><b>例。</b>S で、ある事象が <i>x</i> = ${M.EV.x} m、<i>t</i> = ${f(M.EV.t * 1e6, 2)} μs に起こります。S′ は ${M.EV.beta}<i>c</i> で動くので、γ = ${f(M.EV_G, 2)} です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x' &= ${M.EV_G.toFixed(2)}\left[${M.EV.x} - (${M.EV.beta})(${(M.C / 1e8).toFixed(3)}\times 10^8)(${t(M.EV.t * 1e6, 2)}\times 10^{-6})\right] \\ &= ${M.EV_XP.toFixed(0)}\ \text{m} \\ t' &= ${M.EV_G.toFixed(2)}\left[${t(M.EV.t * 1e6, 2)}\times 10^{-6} - \frac{(${M.EV.beta})(${M.EV.x})}{${(M.C / 1e8).toFixed(3)}\times 10^8}\right] \\ &= ${us(M.EV_TP)}\ \mu\text{s}\end{aligned}`)}</div>
      <p>図では、事象の S での座標は格子(灰色)に平行に読み取り、S′ での座標は傾いた軸(青)に平行に読み取ります。</p>`,
    cam: { target: [ST.diagram + 0.2, -0.3, 0], az: 0, el: 4, dist: 30 }, lit: 'event', look: {}, scene: 'diagram',
    fig: "S と S′ での事象の座標",
  },
  {
    kicker: '2.2', title: "時空図", sub: "世界線、光の線、傾いた軸",
    body: `
      <p class="lede">時空図では、物体は<b>世界線</b>を描きます。静止した物体は鉛直な線、一定の速さで動く物体は鉛直から傾いた直線、光は 45° の線です。光より速く動くものはないので、すべての世界線は 45° より急になります。</p>
      <p>動く座標系の時間軸(<i>ct</i>′、<i>x</i>′ = 0 の所)は、その原点の世界線です。直線 <i>x</i> = <i>vt</i> で、鉛直から、正接が β = <i>v</i>/<i>c</i> となる角度だけ傾いています。空間軸(<i>x</i>′、<i>t</i>′ = 0 の所)は直線 <i>ct</i> = β<i>x</i> で、水平から同じ角度だけ傾いています。どちらも光の線に近づいていきますが、光の線はどの座標系でも 45° のままです。これが第2の原理を図にしたものです。</p>
      <p><i>x</i>′ 軸に平行な線は、S′ の「いま」の線です。それらは水平ではなく、これが図で見る同時性の相対性です。1本の水平線上の事象(S で同時)は、S′ では異なる「いま」の線の上にあります。</p>
      <p>プライムのついた軸の目盛りは引き伸ばされています。ビーズは <i>ct</i>′ と <i>x</i>′ の 0.5 km と 1 km を示し、(<i>x</i>, <i>ct</i>) = (γβ, γ) × 0.5 km、などになります。紙の上の長さは2つの座標系の間で直接比べることはできず、比べられるのは事象だけです。</p>`,
    cam: { target: [ST.diagram + 0.2, -0.3, 0], az: 0, el: 4, dist: 30 }, lit: 'primed', look: {}, scene: 'diagram',
    fig: "動く座標系の軸が、光の線に向かって閉じていく",
  },
  {
    kicker: '2.3', title: "時空間隔", sub: "どの座標系でも一致する、唯一の隔たり",
    body: `
      <p class="lede">観測者は、2つの事象の間の Δ<i>x</i> と Δ<i>t</i> については意見が食い違いますが、<b>時空間隔</b>についてはすべて一致します。</p>
      <div class="eq">${tex(String.raw`s^2 = (c\,\Delta t)^2 - (\Delta x)^2`)}</div>
      <p>(3次元では −Δ<i>y</i><sup>2</sup> − Δ<i>z</i><sup>2</sup> が加わります。)ローレンツ変換を代入すると、変わらずに残ります。</p>
      <p><b>例。</b>原点と2.1節の事象については、</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{in S:}\quad s^2 &= ${M.EV_CT.toFixed(0)}^2 - ${M.EV.x}^2 = ${(M.S2 / 1e5).toFixed(2)}\times 10^{5}\ \text{m}^2 \\ \text{in S}':\quad s^2 &= ${M.EV_CTP.toFixed(0)}^2 - ${M.EV_XP.toFixed(0)}^2 = ${(M.S2P / 1e5).toFixed(2)}\times 10^{5}\ \text{m}^2\end{aligned}`)}</div>
      <p>間隔によって、事象の組は3種類に分けられます。</p>
      <ul>
        <li><b>時間的</b>(<i>s</i><sup>2</sup> &gt; 0)：一方の事象が、もう一方の光円錐の内側にある。物体が両方に居合わせることができるので、順序はどの座標系でも一致し、その間を運ばれる時計は固有時 <i>s</i>/<i>c</i> を示す。ここでは ${us(M.TAU_EV)} μs で、2つが同じ場所で起こる、${(M.REST_B).toFixed(3)}<i>c</i> で動く座標系での値。</li>
        <li><b>光的</b>(<i>s</i><sup>2</sup> = 0)：光だけが結べる。</li>
        <li><b>空間的</b>(<i>s</i><sup>2</sup> &lt; 0)：どんな信号も届かないほど離れている。${M.SP.x} m、${f(M.SP.t * 1e6, 2)} μs 離れた事象は空間的で、その時間に光は ${(M.C * M.SP.t).toFixed(0)} m しか進まない。座標系によってどちらの順序にも見えるので、一方が他方の原因にはなりえない。</li>
      </ul>
      <p>図では、座標系の速さが ${f(M.INT.lo)}<i>c</i> から ${M.INT.hi}<i>c</i> まで変わるにつれて、事象は双曲線 (<i>ct</i>)<sup>2</sup> − <i>x</i><sup>2</sup> = <i>s</i><sup>2</sup> に沿って動き、そこから離れることはありません。</p>`,
    cam: { target: [ST.interval - 3.2, 0.2, 0], az: 0, el: 4, dist: 30 }, lit: 'hyper', look: {}, scene: 'interval',
    fig: "どの座標系でも、事象は同じ双曲線上にある",
  },
  {
    kicker: '2.4', title: "速度の合成", sub: "光の速さを超えるものはない",
    body: `
      <p class="lede">ロケットが地面に対して <i>v</i> で動き、ロケットに対して <i>u</i>′ で探査機を前方に撃ち出します。ガリレイなら足し算をします。<i>u</i> = <i>u</i>′ + <i>v</i>。ローレンツ変換では、代わりに次のようになります。</p>
      <div class="eq">${tex(String.raw`u = \frac{u' + v}{1 + u'v/c^2}`)}</div>
      <p><b>例。</b><i>v</i> = <i>u</i>′ = ${M.ADD.v}<i>c</i> のとき、</p>
      <div class="eq">${tex(String.raw`u = \frac{${M.ADD.u}c + ${M.ADD.v}c}{1 + (${M.ADD.u})(${M.ADD.v})} = \frac{1.2c}{1.36} = ${M.ADD_U.toFixed(3)}c`)}</div>
      <p>1.2<i>c</i> ではありません。${M.EX4.u}<i>c</i> と ${M.EX4.v}<i>c</i> を足しても、和は ${M.EX4_U.toFixed(4)}<i>c</i> です。探査機が光のパルスで <i>u</i>′ = <i>c</i> なら、</p>
      <div class="eq">${tex(String.raw`u = \frac{c + v}{1 + v/c} = c`)}</div>
      <p>となり、どんな <i>v</i> でも同じです。ここでも第2の原理が成り立ちます。日常の速さでは、分母は 1 にとても近いので、ガリレイの足し算は小数点以下の何桁も正しい値になります。</p>
      <p>図では、探査機(赤)は、一緒に撃ち出された光のパルスのすぐ後ろを、地面に対して ${M.ADD_U.toFixed(3)}<i>c</i> で出ていきます。ガリレイの 1.2<i>c</i>(灰色)の探査機なら、光を追い越してしまいます。グラフは、すべての <i>u</i>′ について合成した速度を示していて、曲がっていき、<i>c</i> を決して超えません。</p>`,
    cam: { target: [ST.addition - 0.4, -0.6, 0], az: 0, el: 4, dist: 31 }, lit: 'addcurve', look: {}, scene: 'addition',
    fig: "0.6c たす 0.6c は 0.882c",
  },
  {
    kicker: '2.5', title: "相対論的ドップラー効果", sub: "動く波源の光は、振動数がずれる",
    body: `
      <p class="lede">波源が観測者に向かって速さ <i>v</i> で動き、自分の座標系で振動数 <i>f</i><sub>s</sub> の光を出しています。2つの効果が重なります。波の山は1つ前の山より観測者に近い所で出されるので山が詰まることと、波源の時計が γ だけ遅れることです。合わせると、</p>
      <div class="eq">${tex(String.raw`f_\text{obs} = f_s\sqrt{\frac{1 + \beta}{1 - \beta}} \qquad (\beta = v/c,\ \text{approaching})`)}</div>
      <p>遠ざかる波源では、β の符号を変えます。音とは違い、結果は相対速度だけで決まります。静止の基準になる媒質がないからです。</p>
      <p>図では、波源は ${M.DOP.beta}<i>c</i> で動いています。前方では振動数が √(1.5/0.5) = ${M.DOP_UP.toFixed(2)} 倍になり(<b>青方偏移</b>)、後方では ${M.DOP_DN.toFixed(3)} 倍になります(<b>赤方偏移</b>)。</p>
      <p><b>例。</b>水素の赤い線は ${M.HA.lam} nm です。${M.HA.beta.toFixed(3)}<i>c</i> で遠ざかる銀河では、それが、</p>
      <div class="eq">${tex(String.raw`\lambda_\text{obs} = \lambda_s\sqrt{\frac{1 + \beta}{1 - \beta}} = (${M.HA.lam})\sqrt{\frac{1.100}{0.900}} = ${M.HA_OBS.toFixed(1)}\ \text{nm}`)}</div>
      <p>に見えます(波長は 1/<i>f</i> に比例するので、因子が逆になります)。低速では、ずれは β に近く、λ(1 + β) = ${M.HA_CLASS.toFixed(1)} nm です。銀河の赤方偏移の測定によって、宇宙の膨張が発見されました。</p>`,
    cam: { target: [ST.doppler, 0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'crests', look: {}, scene: 'doppler',
    fig: "動く波源の前方で、波の山が詰まる",
  },
  {
    kicker: '2.6', title: "双子のパラドックス", sub: "旅をした双子は、若くして帰ってくる",
    body: `
      <p class="lede">双子の一方は地球に残ります。もう一方は ${M.TW.d} 光年先の星へ ${M.TW.beta}<i>c</i>(γ = ${f(M.TW_G, 3)})で飛び、まっすぐ戻ってきます。</p>
      <p>地球の時計では、旅は 2 × ${M.TW.d}/${M.TW.beta} = ${f(M.TW_EARTH)} 年かかります。旅人の時計は γ だけ遅く進むので、彼女は ${f(M.TW_EARTH)}/${f(M.TW_G, 3)} = ${f(M.TW_TRIP)} 年だけ歳をとります。彼女の座標系では、距離は片道 ${f(M.TW_LC)} 光年に縮み、${M.TW.beta}<i>c</i> では ${f(M.TW_TRIP / 2)} 年かかります。同じ答えです。</p>
      <p>パラドックスは、飛行中はそれぞれの双子が相手の時計が遅いと見ることです。なぜ状況は対称ではないのでしょうか。旅人が向きを変えるからです。地球の双子は1つの慣性系にとどまりますが、旅人は2つを使い、その間を乗り換えます。図にその効果が表れています。行きの彼女の「いま」の線は、折り返しの時点で地球の世界線と ${f(M.TW_OUT)} 年で交わり、帰りでは ${f(M.TW_IN)} 年で交わります。その間の ${f(M.TW_IN - M.TW_OUT)} 年が、座標系を乗り換えることで彼女が飛ばす地球の年です。</p>
      <p>時空図では、世界線に沿った固有時は、まっすぐな線で最も長くなります。2つの事象の間の加速のない運動は、歳をとる量を最大にします。旅客機で世界を一周させた時計(ハーフェルとキーティング、1971年)や、GPS 衛星の時計が、この効果を裏づけています。</p>`,
    cam: { target: [ST.twins, 0.4, 0], az: 0, el: 4, dist: 32 }, lit: 'traveler', look: {}, scene: 'twins',
    fig: "一方の双子は10年、もう一方は6年",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  light: { text: "光の世界線：x = ±ct。光の速さがどの座標系でも同じなので、どの座標系の図でも 45° になる。", facts: () => [['slope', '1 (45°)']] },
  primed: { text: "βc で動く座標系 S′ の軸。時間軸は原点の世界線で、空間軸は t′ = 0 での「いま」の線。どちらも、正接が β となる角度だけ光の線に向かって傾く。", facts: s => { const b = M.diaBeta(s.c); return [['β', b.toFixed(2)], ['tilt', `${(Math.atan(b) * 180 / Math.PI).toFixed(1)}°`], ['γ', M.gamma(b).toFixed(3)]]; } },
  event: { text: "1つの事象と、各座標系での座標。", facts: s => { const b = M.diaBeta(s.c), [x, ct] = M.boost(b, M.EV.x, M.EV_CT); return [["S での x、t", `${M.EV.x} m、${us(M.EV.t)} μs`], ["S′ の β", b.toFixed(2)], ['x′', `${x.toFixed(0)} m`], ['t′', `${us(ct / M.C)} μs`]]; } },
  cone: { text: "原点の事象の光円錐。その内側(赤みがかった部分)には、光より遅いもので原点から到達できる。外側には何も到達できない。", facts: () => [] },
  hyper: { text: "(ct)² − x² がこの事象の s² に等しいすべての点。どの座標系を使っても、事象の座標はこの上にある。", facts: () => [['s', `${M.S.toFixed(0)} m`], ["固有時 s/c", `${us(M.TAU_EV)} μs`]] },
  evframe: { text: "β で動く座標系での座標とともに描いた事象。x と ct は座標系によって変わるが、原点からの間隔は変わらない。", facts: s => { const b = M.intBeta(s.c), [x, ct] = M.intAt(b); return [['β', fx(b)], ['x′', `${(x * 1000).toFixed(0)} m`], ['ct′', `${(ct * 1000).toFixed(0)} m`], ["(ct′)² − x′²", `${((ct * ct - x * x) * 1e6 / 1e5).toFixed(2)} × 10⁵ m²`]]; } },
  spacelike: { text: "原点の光円錐の外にある事象：Δx が cΔt より大きい。このような事象の順序は座標系によって異なるので、一方が他方の原因にはなりえない。", facts: () => [["Δx", `${M.SP.x} m`], ['cΔt', `${(M.C * M.SP.t).toFixed(0)} m`], ['s²', `${(M.SP_S2 / 1e6).toFixed(2)} km²(負)`]] },
  rocket: { text: "地面に対して 0.6c で動くロケット。", facts: () => [['v', `${M.ADD.v}c`]] },
  probe: { text: "ロケットに対して 0.6c で前方に撃ち出された探査機。地面に対しては c の (0.6 + 0.6)/(1 + 0.36) の速さで動く。", facts: () => [['u′', `${M.ADD.u}c`], ['u', `${M.ADD_U.toFixed(3)}c`]] },
  galileo: { text: "速さが単純に足し算になるとした場合の探査機の位置：1.2c、光より前。こうなるものはない。", facts: () => [["u′ + v", `${M.ADD_GAL.toFixed(1)}c`]] },
  lightp: { text: "ロケットから前方に撃ち出された光のパルス。ロケットに対しても地面に対しても c で動く。", facts: () => [['u', 'c']] },
  addcurve: { text: "0.6c で動くロケットからの発射速度 u′ ごとの、地面に対する速さ u：相対論的な和(黒)は曲がって u′ = c で c に達し、ガリレイの直線(灰色)はそれを超える。", facts: () => [["u′ = 0.6c のとき", `${M.ADD_U.toFixed(3)}c`], ["u′ = c のとき", 'c']] },
  source: { text: "0.5c で動く光源。自身の(遅れた)時間で等間隔に波の山を出している。", facts: () => [['β', `${M.DOP.beta}`], ['γ', M.gamma(M.DOP.beta).toFixed(3)]] },
  crests: { text: "それぞれの山は、出たときの波源の位置から c で広がる。前方では詰まり、後方では広がる。", facts: () => [['ahead', `f × ${M.DOP_UP.toFixed(2)}`], ['behind', `f × ${M.DOP_DN.toFixed(3)}`]] },
  observers: { text: "前方の観測者には高い振動数(青方偏移)、後方の観測者には低い振動数(赤方偏移)が見える。", facts: () => [['√((1+β)/(1−β))', M.DOP_UP.toFixed(3)]] },
  earthtwin: { text: "地球にいる双子：ずっと1つの慣性系で、まっすぐな世界線。灰色のビーズ1つが、彼女の時計で1年。", facts: s => [["地球の年", M.twT(s.c).toFixed(1)]] },
  traveler: { text: `旅する双子：${M.TW.beta}c で出発し、折り返して、${M.TW.beta}c で帰る。青いビーズ1つが彼女の時計で1年で、地球の γ = ${M.TW_G.toFixed(3)} 年ごとに並ぶ。`, facts: s => [["彼女の年", M.twTau(M.twT(s.c)).toFixed(1)], ['trip', `${M.TW_TRIP.toFixed(1)} yr`]] },
  nows: { text: "折り返す直前と直後の、旅人の同時刻の線。座標系を乗り換えるとそれらが振れて、その間の地球の年が飛ばされる。", facts: () => [["地球での行きの「いま」", `${M.TW_OUT.toFixed(1)} yr`], ['inbound', `${M.TW_IN.toFixed(1)} yr`]] },
};
