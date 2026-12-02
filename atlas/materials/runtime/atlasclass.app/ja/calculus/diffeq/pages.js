// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const E5 = M.EULER, eu = h => M.euler(h).at(-1)[1];
const eRow = i => { const [x, y] = E5[i], s = M.F(x, y); return `<tr><td>${f(x, 1)}</td><td>${f(y, 3)}</td><td>${f(s, 3)}</td><td>${f(M.H * s, 3)}</td></tr>`; };

export const PAGES = [
  {
    kicker: "第7章", title: "微分方程式", sub: "変化率が関数を決めるしくみ",
    body: `
      <p class="lede">微分方程式は、ある量の変化の速さを、その量自身を使って表します。それを解くとは、そのように変化する関数を見つけることです。</p>
      <p>この図は、湖の魚の個体数についての方程式です：</p>
      <div class="eq">${tex(String.raw`\frac{dP}{dt} = ${M.KL}\,P\left(1 - \frac{P}{${M.L}}\right)`)}</div>
      <p>各点 (<i>t</i>, <i>P</i>) で傾きが決まり、短い線分として描かれています。どの解もこの線分に沿って進みます。${M.COVER_P0.slice(0, 3).join(', ')} 匹や ${M.COVER_P0[3]} 匹の魚を放流した湖も、だれも方程式を解かなくても、最後は同じ大きさ ${M.L} になります。</p>
      <p>この章では、言葉から方程式を立て（7.1）、解の候補を確かめ（7.2）、図に表し（7.3、7.4）、それに沿って少しずつ進み（7.5）、厳密に解き（7.6、7.7）、最も重要な2つのモデルである指数的成長とロジスティック成長を学びます（7.8、7.9）。</p>`,
    cam: cam('cover', 19, { az: 24, el: 13, dx: 0.4 }), lit: 'coverSols', look: {}, scene: 'cover',
    fig: "傾きの場に沿う解",
  },
  {
    kicker: '7.1', title: "微分方程式によるモデル化", sub: "変化率についての文を、方程式に",
    body: `
      <p class="lede">「コーヒーは、室温との温度差に比例する速さで冷める。」この文は微分方程式です。</p>
      <p>速さは <i>dT</i>/<i>dt</i>、温度差は <i>T</i> − ${M.ROOM}、比例とは定数倍のことで、熱いコーヒーは冷めるので負になります：</p>
      <div class="eq">${tex(String.raw`\frac{dT}{dt} = -k\,(T - ${M.ROOM})`)}</div>
      <p><i>k</i> = ${M.KC}（毎分）なら、<i>T</i>(<i>t</i>) を知らなくても、どの温度でも変化の速さがわかります。赤い接線の傾きは、いつも青い差の −${M.KC} 倍です。</p>
      <table class="data">
        <tr><th><i>T</i> (°C)</th>${[90, 55, 30, 20].map(T => `<td>${T}</td>`).join('')}</tr>
        <tr><th><i>dT</i>/<i>dt</i> (°C/min)</th>${[90, 55, 30, 20].map(T => `<td>${f(M.coffeeRate(T), 1)}</td>`).join('')}</tr>
      </table>
      <p>同様に、「√<i>y</i> に比例する」は <i>dy</i>/<i>dt</i> = <i>k</i>√<i>y</i>、「<i>y</i> と 100 − <i>y</i> の両方に比例する」は <i>ky</i>(100 − <i>y</i>) です。</p>`,
    cam: cam('coffee', 19, { az: -8 }), lit: 'tangent', look: {}, scene: 'coffee',
    fig: "dT/dt = −0.1(T − 20)",
  },
  {
    kicker: '7.2', title: "解の検証", sub: "代入して、両辺が一致しなければならない",
    body: `
      <p class="lede">ある関数を方程式に代入したとき、区間内のすべての <i>x</i> で両辺が等しくなれば、その関数は解です。1点だけでは足りません。</p>
      <p><i>dy</i>/<i>dx</i> = <i>x</i> − <i>y</i> に <i>y</i> = <i>x</i> − 1 + 2<i>e</i><sup>−<i>x</i></sup> を代入して確かめます：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \frac{dy}{dx} &= 1 - 2e^{-x} \\ x - y &= x - (x - 1 + 2e^{-x}) \\ &= 1 - 2e^{-x} \end{aligned}`)}</div>
      <p>両辺が一致するので解であり、<i>y</i>(0) = ${M.Y0} でこの解が1つに決まります。次に <i>y</i> = <i>x</i> + 2<i>e</i><sup>−<i>x</i></sup> を調べます。導関数は同じ 1 − 2<i>e</i><sup>−<i>x</i></sup> ですが、<i>x</i> − <i>y</i> = −2<i>e</i><sup>−<i>x</i></sup> です。両者はどこでも 1 だけ違うので、解ではありません。</p>
      <p>図では、各曲線に接線（赤、実際の傾き）と、傾き <i>x</i> − <i>y</i> の線分（青、方程式が要求する傾き）がついています。解の上では2つが重なります。</p>
      <p>2階導関数も同じです。<i>y</i> = sin 2<i>x</i> からは <i>y</i>″ = −4 sin 2<i>x</i> = −4<i>y</i> となるので、<i>y</i>″ = −4<i>y</i> の解です。</p>`,
    cam: cam('verify', 17.5, { az: -6 }), lit: 'deSlopes', look: {}, scene: 'verify',
    fig: "傾きは x − y と一致するか？",
  },
  {
    kicker: '7.3', title: "傾きの場のスケッチ", sub: "方程式を、点ごとに描く",
    body: `
      <p class="lede">微分方程式は、各点での傾きを与える。格子の各点に、その傾きをもつ短い線分を描こう。これが傾きの場（方向場）だ。</p>
      <p><i>dy</i>/<i>dx</i> = <i>x</i> − <i>y</i> について、各点で値を求めよう：</p>
      <table class="data">
        <tr><th>(<i>x</i>, <i>y</i>)</th>${[[0, 0], [1, 0], [0, 1], [2, -1], [-1, 2]].map(([x, y]) => `<td>(${f(x, 0)}, ${f(y, 0)})</td>`).join('')}</tr>
        <tr><th>傾き</th>${[[0, 0], [1, 0], [0, 1], [2, -1], [-1, 2]].map(([x, y]) => `<td>${f(M.F(x, y), 0)}</td>`).join('')}</tr>
      </table>
      <p>近道を使えば手間が省ける。直線 <i>x</i> − <i>y</i> = <i>c</i> の上では、傾きはどこでも同じだ。<i>y</i> = <i>x</i> の上ではすべての線分が水平（破線）。その1つ右、<i>y</i> = <i>x</i> − 1 の上では、傾きはすべて1になる。右へ進むと傾きは大きくなり、上へ進むと小さくなる。だから左上は急な下り坂、右下は急な上り坂になる。</p>
      <p>式が <i>x</i> だけを含むなら、各列の線分は平行になる。<i>y</i> だけなら、各行が平行になる。</p>
    `,
    cam: cam('field', 17.5, { az: 8 }), lit: 'field', look: { trace: 0 }, scene: 'field',
    fig: "dy/dx = x − y の傾きの場",
  },
  {
    kicker: '7.4', title: "傾きの場を使った推論", sub: "線分をたどる",
    body: `
      <p class="lede">解曲線は、通るすべての点で方向場に接する。ある点から出発して、線分をたどろう。</p>
      <p>(0, ${M.Y0}) では傾きが −1 なので、曲線は下がる。<i>y</i> = <i>x</i> と交わる点 (ln 2, ln 2) ≈ (${f(M.XMIN)}, ${f(M.YMIN)}) で水平になり、ここが最低点で、その後は上昇する。</p>
      <p>凹凸も式からわかる。両辺を <i>x</i> で微分しよう。ただし <i>y</i> は <i>x</i> の関数であることに注意する：</p>
      <div class="eq">${tex(String.raw`\frac{d^2y}{dx^2} = 1 - \frac{dy}{dx} = 1 - x + y`)}</div>
      <p>(0, ${M.Y0}) では ${f(1 - 0 + M.Y0, 0)} &gt; 0 なので、下に凸だ。直線 <i>y</i> = <i>x</i> − 1 より上のすべての点でこれは正になる。だからこの直線より上の解はすべて下に凸、下の解はすべて上に凸になる。</p>
      <p>この直線（青）自身も解だ。そして <i>x</i> が大きくなると、ほかのすべての解 <i>y</i> = <i>x</i> − 1 + <i>Ce</i><sup>−<i>x</i></sup> がこれに近づく。</p>
    `,
    cam: cam('field', 17.5, { az: -8 }), lit: 'solution', look: { trace: 1 }, scene: 'trace',
    fig: "場に沿ってたどった解",
  },
  {
    kicker: "7.5 · BC", title: "オイラー法", sub: "接線に沿って進む",
    body: `
      <p class="lede">解を厳密に求められないときは、少しずつ進んでいく。既知の点から接線に沿って短い距離 <i>h</i> だけ進み、着いた点でもう一度傾きを求める。<i>x</i><sub><i>n</i>+1</sub> = <i>x</i><sub><i>n</i></sub> + <i>h</i> として：</p>
      <div class="eq">${tex(String.raw`y_{n+1} = y_n + h \cdot f(x_n, y_n)`)}</div>
      <p>(0, ${M.Y0}) から出発し、<i>h</i> = ${M.H} として <i>dy</i>/<i>dx</i> = <i>x</i> − <i>y</i> を計算する：</p>
      <table class="data">
        <tr><th><i>x</i></th><th><i>y</i></th><th>傾き <i>x</i> − <i>y</i></th><th><i>h</i> · 傾き</th></tr>
        ${[0, 1, 2, 3].map(eRow).join('')}
        <tr><td>${f(E5[4][0], 1)}</td><td>${f(E5[4][1], 3)}</td><td></td><td></td></tr>
      </table>
      <p>よって <i>y</i>(2) ≈ ${f(E5[4][1], 3)}。真の値は 1 + 2<i>e</i><sup>−2</sup> = ${f(M.EXACT_E, 3)} だ。解は下に凸（7.4）なので、どの接線も曲線の下にある。そのため推定値は真の値より低くなる。</p>
      <p>刻み幅を半分の ${M.HS[1]} にすると ${f(eu(M.HS[1]), 3)}、${M.HS[2]} にすると ${f(eu(M.HS[2]), 3)} になる。刻みを半分にするたびに、誤差（青）はおよそ半分になる。</p>
    `,
    cam: cam('euler', 17, { az: 6 }), lit: 'euler', look: {}, scene: 'euler',
    fig: "オイラー法、h = 0.5, 0.25, 0.125",
  },
  {
    kicker: '7.6', title: "変数分離", sub: "一般解",
    body: `
      <p class="lede"><i>dy</i>/<i>dx</i> が <i>x</i> の関数と <i>y</i> の関数の積なら、<i>y</i> を含む項を <i>dy</i> とともに一方の辺に、<i>x</i> を含む項を <i>dx</i> とともにもう一方の辺に集め、両辺を積分する。</p>
      <p><i>dy</i>/<i>dx</i> = <i>y</i> cos <i>x</i> を解こう：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \int \frac{dy}{y} &= \int \cos x\,dx \\ \ln|y| &= \sin x + C \\ y &= Ae^{\sin x} \end{aligned}`)}</div>
      <p>定数は1つで十分だ。両辺の定数は1つにまとめられる。指数をとると |<i>y</i>| = <i>e</i><sup><i>C</i></sup><i>e</i><sup>sin <i>x</i></sup> となり、± と <i>e</i><sup><i>C</i></sup> は1つの定数 <i>A</i> にまとめられる。</p>
      <p><i>y</i> で割るとき <i>y</i> ≠ 0 と仮定したので、<i>y</i> = 0 は別に確かめよう。これも解だ（<i>A</i> = 0）。</p>
      <p>微分して確かめる：<i>Ae</i><sup>sin <i>x</i></sup> · cos <i>x</i> = <i>y</i> cos <i>x</i>。これが<b>一般解</b>で、<i>A</i> ごとに1本ずつの曲線の族になる。ここでは sin 0 = 0 なので、<i>A</i> = <i>y</i>(0) だ。</p>
    `,
    cam: cam('sep', 18, { az: -6 }), lit: 'sepLive', look: {}, scene: 'sep',
    fig: "y = Ae^(sin x)、さまざまな A",
  },
  {
    kicker: '7.7', title: "特殊解", sub: "1本の曲線と、その定義域",
    body: `
      <p class="lede">初期条件は、曲線の族から1本を選ぶ。積分した直後、<i>y</i> について解く前に定数を求めよう。</p>
      <p><i>y</i>(0) = 1 のもとで <i>dy</i>/<i>dx</i> = 2<i>xy</i>² を解く：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \int y^{-2}\,dy &= \int 2x\,dx \\ -\frac{1}{y} &= x^2 + C \end{aligned}`)}</div>
      <p><i>x</i> = 0 のとき <i>y</i> = 1 なので、−1 = 0 + <i>C</i>、よって <i>C</i> = ${M.DOM_C}。すると −1/<i>y</i> = <i>x</i>² − 1 となり、</p>
      <div class="eq">${tex(String.raw`y = \frac{1}{1 - x^2}, \qquad -1 < x < 1`)}</div>
      <p>定義域が大切だ。解は、初期点を含む<b>区間</b>で微分可能でなければならない。この式は <i>x</i> = ±1 で破綻するので、特殊解は真ん中の部分だけだ。灰色の部分も方程式を満たすが、漸近線によって (0, 1) から切り離されている。</p>
    `,
    cam: cam('dom', 19.5, { az: 6 }), lit: 'domSol', look: {}, scene: 'dom',
    fig: "y = 1/(1 − x²)、−1 < x < 1 のとき",
  },
  {
    kicker: '7.8', title: "指数モデル", sub: "dy/dt = ky",
    body: `
      <p class="lede">ある量の変化率がその量自身に比例するとき、解は必ず指数関数になる：</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dt} = ky \quad\Rightarrow\quad y = y_0\,e^{kt}`)}</div>
      <p>（変数分離すると ∫ <i>dy</i>/<i>y</i> = ∫ <i>k dt</i>、よって ln|<i>y</i>| = <i>kt</i> + <i>C</i>。）<i>k</i> &gt; 0 なら増加、<i>k</i> &lt; 0 なら減衰だ。${M.P0} 個の細菌の培養が ${M.TD} 時間ごとに2倍になるとする：</p>
      <div class="eq">${tex(String.raw`e^{${M.TD}k} = 2 \;\Rightarrow\; k = \frac{\ln 2}{${M.TD}} \approx ${f(M.KG, 4)}`)}</div>
      <p>10時間後は <i>P</i> = ${M.P0}<i>e</i><sup>10<i>k</i></sup> = ${M.P0} · 2<sup>2.5</sup> ≈ ${Math.round(M.grow(10))}。<i>P</i> = ${4 * M.P0} のとき、増える速さは <i>kP</i> = 毎時 ${f(M.KG * 4 * M.P0, 1)} 個だ。数が多いほど、速く増える。</p>
      <p>7.1 のコーヒーもこれに当てはまる。温度差 <i>D</i> = <i>T</i> − ${M.ROOM} は <i>dD</i>/<i>dt</i> = −${M.KC}<i>D</i> に従うので、<i>T</i> = ${M.ROOM} + ${M.T0 - M.ROOM}<i>e</i><sup>−${M.KC}<i>t</i></sup> となり、10分後は ${f(M.coffee(10), 1)} °C だ。</p>
    `,
    cam: cam('exp', 18.5, { az: -6 }), lit: 'growTangent', look: {}, scene: 'exp',
    fig: "P = 500e^(kt)、4 h ごとに倍増",
  },
  {
    kicker: "7.9 · BC", title: "ロジスティックモデル", sub: "上限のある成長",
    body: `
      <p class="lede">現実の個体数は、いつまでも指数的に増え続けることはできない。ロジスティック方程式では、<i>P</i> が環境収容力 <i>L</i> に近づくと成長が遅くなる：</p>
      <div class="eq">${tex(String.raw`\frac{dP}{dt} = kP\left(1 - \frac{P}{L}\right)`)}</div>
      <p>解かずに読み取ろう。<i>P</i> が小さいときはほぼ <i>kP</i> で、指数的に増える。<i>P</i> → <i>L</i> では変化率 → 0 になる。<i>L</i> を超えると変化率は負になるので、<i>P</i> は減って戻る。<i>P</i> = 0 と <i>P</i> = <i>L</i> は定数解で、<i>P</i>(0) &gt; 0 ならどんな値でも <i>P</i> → <i>L</i> となる。</p>
      <p>変化率を <i>P</i> の関数と見ると放物線になり（下）、2つの零点のちょうど中間で最大になる。だから成長が最も速いのは <b><i>P</i> = <i>L</i>/2</b> のときで、そこが <i>P</i>(<i>t</i>) の変曲点だ。</p>
      <p>ある湖には最大 <i>L</i> = ${M.L} 匹の魚がすめる。<i>k</i> = 年あたり ${M.KL} で、最初に ${M.PL0} 匹放流する。最も速く増えるのは ${M.L / 2} 匹のときで、その速さは ${f(M.KL)} · ${M.L / 2}(1 − ½) = 年あたり ${M.RMAX} 匹だ。解 <i>P</i> = ${M.L}/(1 + ${M.AL}<i>e</i><sup>−${M.KL}<i>t</i></sup>) では、それは <i>t</i> = ln ${M.AL}/${M.KL} ≈ ${f(M.TH)} 年のときに起こる。</p>
    `,
    cam: cam('logiP', 29, { az: -6, dy: -2.2 }), lit: 'rateNow', look: {}, scene: 'logi',
    fig: "dP/dt = 0.6P(1 − P/1200)",
  },
];

const ff = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = s => {
  const ep = M.eulerPhase(s.c), pts = M.euler(ep.h);
  return { ep, pts, x: M.verifyX(s.c), xt: M.traceX(s.c), tc: M.coffeeT(s.c), tg: M.growT(s.c), tl: M.logiT(s.c) };
};
export const PLATES = {
  coverField: { text: `各線分は、その点での傾き dP/dt を表す。傾きは P だけで決まるので、各行の線分は平行だ。P = 0 と P = ${M.L} では水平、P = ${M.L / 2} で最も急になり、${M.L} を超えると下向きになる。`,
    facts: () => [['equation', `dP/dt = ${M.KL}P(1 − P/${M.L})`], ["P = 600 での傾き", `t の単位あたり ${M.RMAX}`], ["P = 1400 での傾き", ff(M.logiRate(1400), 1)]] },
  coverSols: { text: "4つの解で、初期の大きさがそれぞれ異なる。どの解も互いに交わらない。各点を通る解はちょうど1つだ。どれも最終的に環境収容力で一定になる。",
    facts: s => { const t = M.coverT(s.c); return [['t', ff(t)], ...M.COVER_P0.map(p => [`P(0) = ${p} から`, ff(M.logi(t, p), 0)])]; } },
  coverL: { text: `直線 P = ${M.L} 上では傾きが0なので、ちょうど ${M.L} の個体数はそのまま変わらない。これが平衡解だ。それより少ない個体数は増えてそこへ近づき、多い個体数は減ってそこへ近づく。`,
    facts: () => [["P = L での dP/dt", '0']] },
  coffeeCurve: { text: `半時間のコーヒーの温度。7.8 で求めた T = ${M.ROOM} + ${M.T0 - M.ROOM}e^(−${M.KC}t)。はじめは速く冷め、室温に近づくにつれてゆるやかになる。`,
    facts: s => { const t = at(s).tc; return [['t', `${ff(t, 1)} min`], ['T', `${ff(M.coffee(t), 1)} °C`]]; } },
  room: { text: `T = ${M.ROOM} のとき、モデルでは dT/dt = 0 になる。室温のコーヒーはそのままだ。曲線はこの直線に近づくが、決して届かない。`,
    facts: () => [['T', `${M.ROOM} °C`], ['dT/dt', '0']] },
  gap: { text: "T − 20 は、室温よりどれだけ熱いかを表す。モデルによれば、冷める速さはこれの0.1倍だ。だから差が縮むほど、冷め方は遅くなる。",
    facts: s => { const T = M.coffee(at(s).tc); return [["T − 20", `${ff(T - M.ROOM, 1)} °C`], ["× −0.1 = dT/dt", `${ff(M.coffeeRate(T))} °C/min`]]; } },
  tangent: { text: "現在の瞬間での接線。傾きは dT/dt で、微分方程式は温度だけからこれを与える。",
    facts: s => { const t = at(s).tc, T = M.coffee(t); return [['t', `${ff(t, 1)} min`], ['T', `${ff(T, 1)} °C`], ["dT/dt = −0.1(T − 20)", `${ff(M.coffeeRate(T))} °C/min`]]; } },
  good: { text: "この曲線の傾きは、曲線上のどの点でも x − y に等しいので、解だ。(0, 1) も通る。",
    facts: s => { const x = at(s).x, y = M.sol(x); return [['x', ff(x)], ['y', ff(y)], ['dy/dx', ff(M.dsol(x))], ["x − y", ff(M.F(x, y))]]; } },
  bad: { text: "形は同じで、1だけ上にある。傾きは解と同じだが、y が1大きいので x − y は1小さくなる。両辺は決して一致しない。",
    facts: s => { const x = at(s).x, y = M.wrong(x); return [['x', ff(x)], ['y', ff(y)], ['dy/dx', ff(M.dsol(x))], ["x − y", ff(M.F(x, y))], ['difference', "常に 1"]]; } },
  tangents: { text: "赤：各曲線の接線で、実際の傾きを表す。2本の曲線は平行なので、2本の接線の傾きは同じで、1 − 2e^(−x) だ。",
    facts: s => { const x = at(s).x; return [['x', ff(x)], ["両方の傾き", ff(M.dsol(x))]]; } },
  deSlopes: { text: "青：同じ点で方程式が要求するもの、つまり傾き x − y。解の上では赤い接線に隠れ、もう一方の曲線の上では間違った向きを指す。",
    facts: s => { const x = at(s).x; return [["解上で", ff(M.F(x, M.sol(x)))], ["候補の関数上で", ff(M.F(x, M.wrong(x)))], ["接線の傾き", ff(M.dsol(x))]]; } },
  field: { text: "−3 から 3 までの各整数点に1本ずつ、計四十九本の線分。どれも傾きは x − y。対角線 x − y = c に沿って並ぶものは、すべて平行。",
    facts: s => { const n = M.sketchCount(s.c), i = Math.min(n, M.SKETCH_N - 1), x = M.GRID[i % 7], y = M.GRID[6 - Math.floor(i / 7)]; return [['drawn', `${n} of ${M.SKETCH_N}`], ['at', `(${ff(x, 0)}, ${ff(y, 0)})`], ["傾き x − y", ff(M.F(x, y), 0)]]; } },
  isocline: { text: "y = x のすべての点で傾きは x − y = 0 なので、解がこの直線と交わるのは水平になるところだけだ。つまり解の最低点になる。",
    facts: () => [["その上での傾き", '0']] },
  straight: { text: "y = x − 1 の上では方向場の傾きは x − (x − 1) = 1 で、直線自身の傾きも1だ。だからこの直線は、C = 0 に対応する解であり、ほかのすべての解がこれに近づく。",
    facts: () => [['C', '0'], ['slope', "どこでも 1"], ['d²y/dx²', '0']] },
  family: { text: "ほかの出発点からの解：C = 4 と C = −1 の y = x − 1 + Ce^(−x)。青い直線より上の曲線は下に凸、下の曲線は上に凸だ。",
    facts: () => [["C = 4", "y(0) = 3"], ["C = −1", "y(0) = −2"]] },
  solution: { text: "(0, 1) を通る解をたどったもの。出会うすべての線分に接する。下がり、y = x 上で水平になり、y = x − 1 に向かって上がっていく。",
    facts: s => { const x = at(s).xt, y = M.sol(x); return [['x', ff(x)], ['y', ff(y)], ["dy/dx = x − y", ff(M.F(x, y))], ["d²y/dx² = 1 − x + y", ff(1 - x + y)]]; } },
  lowest: { text: "解が y = x と交わる点では、傾きは0だ。そこでの2階微分は 1 − 0 = 1 > 0 なので、極小になる。",
    facts: () => [["x = ln 2", ff(M.XMIN, 4)], ['y', ff(M.YMIN, 4)], ['dy/dx', '0'], ['d²y/dx²', '1']] },
  eField: { text: "7.3 と同じ方向場を、薄く表示している。オイラー法は、各ステップで到達した点の線分を1本ずつ読み取る。",
    facts: () => [['equation', "dy/dx = x − y"]] },
  exact: { text: `真の解 y = x − 1 + 2e^(−x)。区間全体で下に凸なので、接線で進む各ステップは解の下に外れる。`,
    facts: () => [['y(2)', ff(M.EXACT_E, 4)]] },
  euler: { text: "赤い各ステップは、始点での接線に沿って幅 h だけ進み、そこで新しい傾きを読み取る。ステップを小さくするほど、曲線によく沿う。",
    facts: s => { const { ep, pts } = at(s), k = Math.min(Math.floor(ep.shown), ep.n), [x, y] = pts[k]; return [['h', `${ep.h}`], ["描いたステップ", `${k} of ${ep.n}`], ['at', `(${ff(x, 3)}, ${ff(y, 3)})`], ["y(2) の推定値", ff(pts[ep.n][1], 4)]]; } },
  table: { text: "表の4ステップ（h = 0.5）を灰色で残した。その頂点が表の各行にあたる：(0, 1), (0.5, 0.5), (1, 0.5), (1.5, 0.75), (2, 1.125)。",
    facts: () => M.EULER.map(([x, y]) => [`x = ${x}`, `y ≈ ${y}`]) },
  error: { text: "x = 2 における真の値と推定値の差。h を半分にするたびに、ほぼ半分になる。",
    facts: s => { const { ep, pts } = at(s); return [['h', `${ep.h}`], ['estimate', ff(pts[ep.n][1], 4)], ['true', ff(M.EXACT_E, 4)], ['error', ff(M.EXACT_E - pts[ep.n][1], 4)]]; } },
  sepField: { text: "dy/dx = y cos x の傾き場。x 軸上（y = 0）と、cos x = 0 となる x = ±π/2, 3π/2, … では水平になる。",
    facts: () => [["傾きが 0 になるのは", "y = 0、x = π/2 + nπ"]] },
  sepFamily: { text: "一般解 y = Ae^(sin x) を A = ±0.5, ±1, ±1.5 について描いた。どれも同じ波形の A 倍で、互いに交わらない。",
    facts: () => [['A', '±0.5, ±1, ±1.5'], ['period', '2π']] },
  sepLive: { text: "解の族の1つを、A を動かしながら示す。y 軸と交わる点では sin 0 = 0 なので y = A。A = 0 のとき解は y = 0。",
    facts: s => { const A = M.sepC(s.c); return [["A = y(0)", ff(A)], ['highest', `x = π/2 での ${ff(A * Math.E)}`], ['lowest', `x = −π/2 での ${ff(A / Math.E)}`]]; } },
  domSol: { text: "特殊解：(0, 1) を通る y = 1/(1 − x²) の部分。x が ±1 に近づくと限りなく大きくなるので、そこから先へは延長できない。",
    facts: s => { const x = M.domX(s.c), y = M.domSol(x); return [['x', ff(x)], ['y', ff(y)], ["dy/dx = 2xy²", ff(2 * x * y * y)]]; } },
  outside: { text: "|x| > 1 でも同じ式は dy/dx = 2xy² を満たすが、これらの部分は初期点とつながっていないので、この解には含まれない。",
    facts: () => [["x = 2 での y", ff(M.domSol(2), 3)], ["解の一部か？", 'no']] },
  asymptotes: { text: "1 − x² = 0 となる所では解は定義されない。特殊解の区間は、x = 0 の両側で最初に途切れる所までである。",
    facts: () => [['at', "x = −1 と x = 1"], ['domain', "−1 < x < 1"]] },
  start: { text: "初期条件 y(0) = 1 から定数が決まる：−1/1 = 0² + C より C = −1。",
    facts: () => [['x', '0'], ['y', '1'], ['C', `${M.DOM_C}`.replace('-', '−')]] },
  growCurve: { text: `P = ${M.P0}e^(kt)、k = ln 2/${M.TD}。指数関数的で、等しい時間ごとに同じ倍率で増える。`,
    facts: s => { const t = at(s).tg; return [['t', `${ff(t, 1)} h`], ['P', ff(M.grow(t), 0)]]; } },
  doubling: { text: `${M.TD} 時間ごとに、大きさにかかわらず P は2倍になる：${M.P0}, ${2 * M.P0}, ${4 * M.P0}, ${8 * M.P0}。倍加時間は ln 2/k。`,
    facts: () => [["倍加時間", `${M.TD} h`], ["k = ln 2/4", ff(M.KG, 4)]] },
  growTangent: { text: "接線の傾きは dP/dt = kP で、点の高さに比例する。そのため曲線は上がるほど急になる。",
    facts: s => { const t = at(s).tg, P = M.grow(t); return [['P', ff(P, 0)], ["dP/dt = kP", `1時間あたり ${ff(M.KG * P, 1)}`]]; } },
  logiCurve: { text: `ロジスティック曲線：最初はゆっくりで、P = ${M.L / 2} で最も速く、その後 ${M.L} に近づいて落ち着く。S字形で、変曲点は中間の高さにある。`,
    facts: s => { const t = at(s).tl; return [['t', `${ff(t)} years`], ['P', ff(M.logi(t), 0)]]; } },
  carrying: { text: `環境収容力。P = ${M.L} のとき dP/dt = 0 なので、t → ∞ で P はこの線に近づく。`,
    facts: () => [['L', `${M.L}`], ["lim P(t)", `${M.L}`]] },
  half: { text: `環境収容力の半分、魚 ${M.L / 2} 匹。曲線は最も急な点（青）でここを通り、そのとき t = ln ${M.AL}/${M.KL}。`,
    facts: () => [['P', `${M.L / 2}`], ['t', `${ff(M.TH, 3)} years`], ['dP/dt', `${M.RMAX} fish/year`]] },
  logiTangent: { text: "現在の時点での接線。その傾き kP(1 − P/L) は両端で小さく、L/2 で最大になる。",
    facts: s => { const P = M.logi(at(s).tl); return [['P', ff(P, 0)], ['dP/dt', `${ff(M.logiRate(P), 1)} fish/year`]]; } },
  rateCurve: { text: `P に対する dP/dt：放物線 0.6P(1 − P/1200) で、P = 0 と P = ${M.L} で0、中点 P = ${M.L / 2} で最大。`,
    facts: () => [['zeros', `P = 0, ${M.L}`], ['max', `P = ${M.L / 2} での ${M.RMAX}`]] },
  rateNow: { text: "赤い点は現在の個体数を、変化率の放物線上に読み取ったもの。P が増えると右へ動く。P < 600 では放物線を上り、その後は下る。",
    facts: s => { const P = M.logi(at(s).tl); return [['P', ff(P, 0)], ['dP/dt', `${ff(M.logiRate(P), 1)} fish/year`], ["成長は", P < M.L / 2 ? "加速中" : "減速中"]]; } },
};
