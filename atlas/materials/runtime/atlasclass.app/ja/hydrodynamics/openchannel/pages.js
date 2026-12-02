// Chapter 1, page by page: open-channel flow (rivers, canals, spillways). Text and charts on the left page; on the
// right, the camera, the lit thing and the scene. It builds on Fluids (Bernoulli, the momentum equation) and does not
// repeat them. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample } from '../flow.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const [SL, FA] = M.STREAMS, G = M.GATE, J = M.JUMP, C = M.CH, Wr = M.WEIR;

export const PAGES = [
  {
    kicker: "第1章", title: "開水路", sub: "自由表面をもつ水",
    body: `
      <p class="lede">管では水が断面いっぱいに満ち、圧力が流れを押します。川、運河、余水吐きでは上面が空気に開いていて、流れを動かすのは<b>重力</b>で、水深は自由に変わります。</p>
      <p>この自由さが水路を面白くします。同じ流量でも、速く浅くも、遅く深くも流れられ、一方から他方へ切り替わるときは激しいことがあります。図では、深さ ${f(J.y1, 1)} m、${f(J.V1, 0)} m/s で入ってきた水が、突然立ち上がって深さ ${f(J.y2)} m の乱れたローラーになります。これが<b>跳水</b>です。</p>
      <p>この章では、流体の章から二つの道具を使います。流れに沿ったエネルギー（ベルヌーイ）と、検査体積の運動量収支です。そこに新しい数をひとつ加えます。流れの速さと表面波の速さを比べる<b>フルード数</b>です。</p>
      <p class="hintline">実際の速さより遅く、水深は実際より高く誇張して表示しています。水をクリックすると数値が見られます。</p>`,
    cam: cam('jump', 24, { az: -14, el: 10 }), lit: 'jump', look: {}, scene: 'jump',
    fig: "速く浅く、そして遅く深く",
  },
  {
    kicker: '1.1', title: "フルード数", sub: "波紋は上流へ進めるか？",
    body: `
      <p class="lede">深さ <i>y</i> の静水に小石を落とすと、波紋は浅水波の速さ ${tex.inline(String.raw`c = \sqrt{gy}`)} で広がります。流れの中では、それが流速 <i>V</i> で運ばれもします。両者の比が<b>フルード数</b>です。</p>
      <div class="eq">${tex(String.raw`\mathrm{Fr} = \frac{V}{\sqrt{g y}}`)}</div>
      <table class="data">
        <tr><th></th><th><i>V</i></th><th><i>y</i></th><th><i>c</i></th><th>Fr</th></tr>
        ${M.STREAMS.map(s => `<tr><td>${s.name}</td><td>${f(s.V, 1)} m/s</td><td>${f(s.y, 1)} m</td><td>${f(s.c)} m/s</td><td>${f(s.Fr)}</td></tr>`).join('')}
      </table>
      <p>遅い流れ（Fr &lt; 1、<b>常流</b>）では、各波紋の上流側の縁は今も ${f(-SL.up)} m/s で上流へ進みます。下流で起きたことが上流に伝わるのです。速い流れ（Fr &gt; 1、<b>射流</b>）では、波紋はすべて流され、半角 ${tex.inline(String.raw`\sin^{-1}(1/\mathrm{Fr})`)} = ${f(FA.wedge * 180 / Math.PI, 1)}° のくさび形に収まります。衝撃波の円錐のようです。</p>
      <p>つまり、常流は下流（ダムや水門）から支配され、射流は上流から支配されます。</p>`,
    cam: cam('froude', 22, { el: 28 }), lit: 'fast', look: {}, scene: 'froude',
    fig: "遅い流れと速い流れの波紋",
  },
  {
    kicker: '1.2', title: "比エネルギー", sub: "ひとつの流量、ふたつの水深",
    body: `
      <p class="lede">水路床から測った、流れの単位重量あたりのエネルギーは、水深と速度水頭の和です。幅1メートルあたりの流量を <i>q</i> とすると、<i>V</i> = <i>q</i>/<i>y</i> です。</p>
      <div class="eq">${tex(String.raw`E = y + \frac{V^2}{2g} = y + \frac{q^2}{2 g y^2}`)}</div>
      <p><i>q</i> = ${f(M.Q1, 1)} m²/s のとき、この曲線には最小値があります。<i>dE</i>/<i>dy</i> = 0 とおくと、Fr = 1 となる<b>限界水深</b>が求まります。</p>
      <div class="eq">${tex(String.raw`y_c = \left(\frac{q^2}{g}\right)^{1/3} = ${f(M.YC, 3)}\text{ m}, \qquad E_\text{min} = \tfrac32 y_c = ${f(M.EMIN, 3)}\text{ m}`)}</div>
      <p>これより大きな <i>E</i> は、常流と射流のふたつの<b>交替水深</b>で運べます。水門は、ほとんど損失なくこの一方を他方に替えます。上流では ${f(G.y1, 3)} m、${f(G.V1)} m/s（Fr ${f(G.Fr1)}）、水門の下流では ${f(G.y2, 3)} m、${f(G.V2)} m/s（Fr ${f(G.Fr2)}）で、どちらも <i>E</i> = ${f(G.E, 1)} m です。</p>
      <p>水門を出る噴流は開口のおよそ ${G.Cc} に縮むので、水門は水路床から ${f(G.a, 2)} m の高さに立っています。</p>`,
    cam: cam('curve', 31, { dx: 4.0, az: -6 }), lit: 'alternate', look: {}, scene: 'energy',
    fig: "比エネルギー曲線と水門",
  },
  {
    kicker: '1.3', title: "跳水", sub: "運動量が決め、エネルギーが失われる",
    body: `
      <p class="lede">速く浅い流れが下流のゆっくりした水に出会うと、なめらかには移れません。跳びます。ローラーを通してエネルギーは保存されませんが、流体の章の運動量収支は成り立ちます。幅1メートルあたり、両端の静水圧による押す力が運動量フラックスを変えます。そこから<b>共役水深</b>が得られます。</p>
      <div class="eq">${tex(String.raw`\frac{y_2}{y_1} = \tfrac12\left(\sqrt{1 + 8\,\mathrm{Fr}_1^2} - 1\right)`)}</div>
      <p>ここでは <i>y</i><sub>1</sub> = ${f(J.y1, 1)} m、${f(J.V1, 0)} m/s なので Fr<sub>1</sub> = ${f(J.Fr1)}、<i>y</i><sub>2</sub> = ${f(J.y2, 3)} m で、${f(J.V2)} m/s で流れます（Fr<sub>2</sub> = ${f(J.Fr2)}）。</p>
      <p>エネルギー線は ${f(J.E1, 3)} m から ${f(J.E2, 3)} m へ下がります。失われた水頭は</p>
      <div class="eq">${tex(String.raw`h_L = \frac{(y_2 - y_1)^3}{4\,y_1 y_2} = ${f(J.loss, 3)}\text{ m}`)}</div>
      <p>入ってくるエネルギーの ${f(J.frac * 100, 0)}%、幅1メートルあたり約 ${f(J.power / 1000, 1)} kW が、乱れと熱に変わりました。余水吐きが減勢池で終わるのはそのためです。跳水は、エネルギーを捨てるのにいちばん安全な場所です。</p>`,
    cam: cam('jump', 22, { az: -6, el: 5 }), lit: 'eline', look: {}, scene: 'jump',
    fig: "跳水を境にエネルギー線が下がる",
  },
  {
    kicker: '1.4', title: "等流", sub: "マニングの式",
    body: `
      <p class="lede">水門や跳水から遠い長い水路では、水深が一定になります。これが<b>等流水深</b>で、斜面 <i>S</i> に沿った重力の引きが、濡れた壁の摩擦とちょうどつり合う深さです。技術者はマニングの経験式（SI 単位）で水路の大きさを決めます。</p>
      <div class="eq">${tex(String.raw`V = \frac{1}{n} R_h^{2/3} S^{1/2}, \qquad R_h = \frac{A}{P}`)}</div>
      <p><b>径深</b> <i>R</i><sub>h</sub> は、流水断面積を<b>潤辺</b>で割ったものです。このコンクリート水路（<i>n</i> = ${C.n}）は、幅 ${f(C.b, 1)} m、深さ ${f(C.y, 1)} m、1 km あたり ${f(C.S * 1000, 0)} m の落ち込みで、<i>A</i> = ${f(C.A, 1)} m²、<i>P</i> = ${f(C.P, 1)} m、<i>R</i><sub>h</sub> = ${f(C.R, 3)} m となり、<i>V</i> = ${f(C.V)} m/s、<i>Q</i> = ${f(C.Q)} m³/s、常流です（Fr = ${f(C.Fr)}）。</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 3.5, xlabel: "水深 y (m)", ylabel: "流量 Q (m³/s)", cursors: ['manning'], label: "水路の水深に対する流量：Q は y より速く増える", h: 150,
        series: [{ pts: sample(y => M.manning(C.b, y).Q, 0.01, 1) }], marks: [[C.y, C.Q, `${f(C.Q)} m³/s`]] })}</div>
      <p class="hintline">水深が上がり下がりし、読み取り値もそれに追従します。</p>`,
    cam: cam('manning', 13, { az: -8, el: 5 }), lit: 'perimeter', look: {}, scene: 'manning',
    fig: "流水断面積と潤辺",
  },
  {
    kicker: '1.5', title: "流れを測る", sub: "鋭縁堰",
    body: `
      <p class="lede">水路の流量を測るには、薄い板の上を越えて流します。上流の水はほぼ静止していて、堰の頂部の上ではベルヌーイの言うとおり加速します。速さ √(2<i>gh</i>) を越流水深にわたって積分すると、<b>堰の式</b>が得られます。</p>
      <div class="eq">${tex(String.raw`Q = C_d\,\tfrac23\sqrt{2g}\;b\,H^{3/2}`)}</div>
      <p><i>H</i> は堰頂からの水頭で、水面が下がり始める前の、少なくとも 4<i>H</i> 上流で読みます。<i>C</i><sub>d</sub> ≈ ${Wr.Cd} は、落ちる水の膜（<b>越流水脈</b>）の縮流を表します。幅 ${f(Wr.b, 1)} m の堰頂で <i>H</i> = ${f(Wr.H, 1)} m なら、<i>Q</i> = ${f(Wr.Q, 3)} m³/s です。</p>
      <p><i>Q</i> は <i>H</i><sup>3/2</sup> で増えるので、低い水頭で水位計が1センチずれていると影響が出ます。水頭を2倍にすると、流量は 2<sup>3/2</sup> = ${f(2 ** 1.5)} 倍になります。</p>
      <div class="charts">${chart({ x0: 0, x1: 0.5, y0: 0, y1: 0.7, xlabel: "水頭 H (m)", ylabel: "流量 Q (m³/s)", cursors: ['weir'], label: "水頭に対する堰の流量：Q は H の2分の3乗で増える", h: 150,
        series: [{ pts: sample(H => M.weirQ(H), 0, 0.5) }] })}</div>`,
    cam: cam('weir', 21, { az: -8, el: 5 }), lit: 'head', look: {}, scene: 'weir',
    fig: "鋭縁堰を越える水",
  },
];

// ---------- click a thing: what it breaks into ----------
export const PLATES = {
  jump: { text: `跳水は、速く浅い流れを、水路の水深の数倍ほどの間で、遅く深い流れに変えます。流量は両側で同じです。運動量収支が水深を決め、ローラーがエネルギーの差を散逸させます。`,
    facts: () => [["q = y₁V₁ = y₂V₂", `${f(J.q, 2)} m²/s`], ['Fr₁', f(J.Fr1)], ['y₂', `${f(J.y2, 3)} m`], ['Fr₂', f(J.Fr2)], ["失われた水頭", `${f(J.loss, 3)} m`]] },
  eline: { text: `エネルギー線は、水面より速度水頭 V²/2g だけ高い所にあります。跳水を境に下がります。エネルギーは乱れたローラーに入っていきます。`,
    facts: () => [["E₁ = y₁ + V₁²/2g", `${f(J.y1, 2)} + ${f(J.V1 ** 2 / (2 * M.G), 3)} = ${f(J.E1, 3)} m`], ["E₂ = y₂ + V₂²/2g", `${f(J.y2, 3)} + ${f(J.V2 ** 2 / (2 * M.G), 3)} = ${f(J.E2, 3)} m`], ["E₁ − E₂", `${f(J.E1 - J.E2, 3)} m`], ["(y₂ − y₁)³ / 4y₁y₂", `${f(J.loss, 3)} m`]] },
  slow: { text: `常流：波が流れより速いので、乱れは上流へ届きます。波紋はいびつですが、小石を囲んだままです。`,
    facts: () => [["c = √(gy)", `${f(SL.c)} m/s`], ['V', `${f(SL.V, 1)} m/s`], ["上流側の縁の動き", `上流へ ${f(-SL.up)} m/s`], ["Fr ", f(SL.Fr)]] },
  fast: { text: `射流：流れが波より速いので、波紋はすべて下流へ運ばれ、上流には何も届きません。波紋はくさび形の内側にとどまります。`,
    facts: () => [["c = √(gy)", `${f(FA.c)} m/s`], ['V', `${f(FA.V, 1)} m/s`], ["Fr ", f(FA.Fr)], ["くさびの半角 sin⁻¹(1/Fr)", `${f(FA.wedge * 180 / Math.PI, 1)}°`]] },
  ecurve: { text: `ひとつの流量に対する曲線 E(y)。上の枝は常流（主に水深）、下の枝は射流（主に速度水頭）です。二つは限界水深で出会い、q を運べる最小のエネルギーになります。`,
    facts: () => [['q', `${f(M.Q1, 1)} m²/s`], ["y_c = (q²/g)^(1/3)", `${f(M.YC, 3)} m`], ["E_min = 1.5 y_c", `${f(M.EMIN, 3)} m`], ["y_c での V = √(g y_c)", `${f(M.Q1 / M.YC, 3)} m/s`]] },
  alternate: { text: `ひとつのエネルギーでの縦線は曲線と2回交わります。これが二つの交替水深です。損失がなければ、水門やなめらかな落差で、流れを一方から他方へ切り替えられます。`,
    facts: () => [['E', `${f(G.E, 1)} m`], ["深い側：y、V、Fr", `${f(G.y1, 3)} m、${f(G.V1)} m/s、${f(G.Fr1)}`], ["浅い側：y、V、Fr", `${f(G.y2, 3)} m、${f(G.V2)} m/s、${f(G.Fr2)}`]] },
  gate: { text: `水は水門の後ろにたまり（常流）、その下から噴き出します（射流）。エネルギー線は水平のままです。よくできた水門は、損失がごくわずかです。`,
    facts: () => [['upstream', `${f(G.y1, 3)} m、${f(G.V1)} m/s`], ['downstream', `${f(G.y2, 3)} m、${f(G.V2)} m/s`], ["縮流係数 C_c", G.Cc], ["開度 y₂ / C_c", `${f(G.a, 3)} m`]] },
  section: { text: `流水断面積は、水の断面です。長方形の水路では b·y です。`,
    facts: () => [['b', `${f(C.b, 1)} m`], ["y（等流水深）", `${f(C.y, 1)} m`], ["A = by", `${f(C.A, 2)} m²`], ['V', `${f(C.V, 3)} m/s`], ["Q = VA", `${f(C.Q, 3)} m³/s`]] },
  perimeter: { text: `摩擦は水が水路に触れる所、つまり底と両側の壁、b + 2y ではたらきます。自由表面は空気に触れるだけなので数えません。`,
    facts: () => [["P = b + 2y", `${f(C.P, 1)} m`], ["R_h = A/P", `${f(C.R, 3)} m`], ['R_h^(2/3)', f(C.R ** (2 / 3), 4)], ['S^(1/2)', f(Math.sqrt(C.S), 4)], ["V = R^(2/3)S^(1/2)/n", `${f(C.V, 3)} m/s`]] },
  weir: { text: `堰は、流れを既知の場所で限界水深を通らせるので、流量は堰頂からの水頭だけで決まります。`,
    facts: () => [['b', `${f(Wr.b, 1)} m`], ['H', `${f(Wr.H, 2)} m`], ['C_d', Wr.Cd], ['Q', `${f(Wr.Q, 3)} m³/s`]] },
  head: { text: `水頭は、堰頂の高さから、乱されていない水面までを測ります。水面が堰頂へ向けて下がり始めていない、十分上流で測ります。`,
    facts: () => [['H', `${f(Wr.H, 2)} m`], ['H^(3/2)', f(Wr.H ** 1.5, 4)], ['(2/3)√(2g)', f(2 / 3 * Math.sqrt(2 * M.G), 3)], ["水位計は少なくとも", `${f(Wr.gauge, 1)} m 上流`]] },
};
