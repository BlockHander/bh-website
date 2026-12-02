// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const row = (name, pts) => `<tr><th>${name}</th>${pts.map(([, y]) => `<td>${y.toFixed(4)}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "第1章", title: "1階方程式", sub: "いまの位置で決まる変化率",
    body: `
      <p class="lede">微分方程式は、ある量がその量自身を使ってどのように変化するかを表します。解くとは、そのように変化するすべての関数を見つけることです。</p>
      <p>図は空気中を落ちるボールです。重力は速さを増し、速さとともに大きくなる空気抵抗は速さを減らします。</p>
      <div class="eq">${tex(String.raw`\frac{dv}{dt} = ${M.G} - ${M.KF}\,v`)}</div>
      <p>短い線分はそれぞれ、その点で方程式が与える傾きをもっています。静止状態から落としたボールや、${M.COVER_V0[1]} m/s で下向きに投げたボールは加速し、${M.COVER_V0[2]} m/s や ${M.COVER_V0[3]} m/s で投げたボールは減速します。どれも最終的に ${M.VT} m/s に近づき、解く前からそれが見えます。</p>
      <p>この章では、手で解ける1階方程式（変数分離形、線形、完全微分形）を解き、解が存在してただ1つに定まるのはいつかを考え、解けない方程式を数値的に計算します。</p>`,
    cam: cam('cover', 25, { az: 20, el: 10 }), lit: 'coverSols', look: {}, scene: 'cover',
    fig: "4つの出発点からの速さ",
  },
  {
    kicker: '1.1', title: "微分方程式とその解", sub: "階数、線形性、初期値",
    body: `
      <p class="lede">ニュートンの運動方程式は、力についての文を変化率の方程式に変えます。ボールの質量は ${M.MASS} kg、重さは下向きに <i>mg</i> = ${f(M.MASS * M.G, 0)} N で、空気は γ<i>v</i> の大きさで押し返します。ただし γ = ${M.GAMMA} kg/s です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} m\frac{dv}{dt} &= mg - \gamma v \\ \frac{dv}{dt} &= ${M.G} - ${M.KF}\,v \end{aligned}`)}</div>
      <p>方程式はいくつかの問いで分類されます。</p>
      <ul>
        <li><b>常微分か偏微分か。</b>独立変数が1つ（ここでは <i>t</i>）なら常微分方程式（ODE）です。熱方程式 ${t(String.raw`u_t = u_{xx}`)} のように複数あれば偏微分方程式（PDE）です。</li>
        <li><b>階数：</b>現れる最も高い階の導関数です。これは1階で、${t(String.raw`my'' + ky = 0`)} は2階です。</li>
        <li><b>線形か。</b>未知関数とその導関数が1乗でしか現れず、<i>t</i> だけの関数が掛かっているとき線形です。${t(String.raw`y' = y^2`)} と ${t(String.raw`y'' + \sin y = 0`)} は非線形です。</li>
      </ul>
      <p><b>解</b>とは、ある区間で方程式を成り立たせる関数です。${t(String.raw`v = ${M.VT}(1 - e^{-${M.KF}t})`)} を確かめましょう。その導関数は ${t(String.raw`${f(M.VT * M.KF, 1)}e^{-${M.KF}t}`)} で、${t(String.raw`${M.G} - ${M.KF}v`)} も同じです。<b>初期条件</b>、ここでは <i>v</i>(0) = 0 が、解の族から1つの解を選びます。${M.T_CHECK} s 後、ボールの速さは ${f(M.V_CHECK)} m/s です。</p>`,
    cam: cam('fall', 27, { az: -4, dx: -1.2 }), lit: 'net', look: {}, scene: 'fall',
    fig: "m dv/dt = mg − γv",
  },
  {
    kicker: '1.2', title: "変数分離形", sub: "y は片側に、x はもう片側に",
    body: `
      <p class="lede">右辺が <i>x</i> の関数と <i>y</i> の関数の積のとき、<i>y</i> をすべて片側に寄せて両辺を積分します。</p>
      <p>${t(String.raw`\frac{dy}{dx} = -\frac{x}{y}`)} を考えます。</p>
      <div class="eq">${tex(String.raw`y\,dy = -x\,dx \;\Rightarrow\; \frac{y^2}{2} = -\frac{x^2}{2} + C \;\Rightarrow\; x^2 + y^2 = r^2`)}</div>
      <p>答えは<b>陰関数</b>の形です。<i>y</i> の公式ではなく、<i>x</i> と <i>y</i> の間の関係式です。曲線は円で、方向場を見れば理由がわかります。どの線分も原点からの線に垂直です。</p>
      <p>解は関数でなければならないので、1つの円に解が2つあります。(0, ${M.R_SEP}) を通る解は上半分の ${t(String.raw`y = \sqrt{4 - x^2}`)} で、−2 &lt; <i>x</i> &lt; 2 の範囲だけで存在します。(±2, 0) では傾き −<i>x</i>/<i>y</i> が発散し、解はそこで終わります。</p>
      <p><i>y</i> の因子で割ると解を失うことがあります。${t(String.raw`y' = 2xy`)} では定数 <i>y</i> = 0 が解ですが、${t(String.raw`\int dy/y`)} はそれを取りこぼします。<i>y</i> の因子の零点は別に調べましょう。</p>`,
    cam: cam('sep', 22, { az: 6 }), lit: 'upper', look: {}, scene: 'sep',
    fig: "dy/dx = −x/y",
  },
  {
    kicker: '1.3', title: "線形方程式", sub: "積分因子",
    body: `
      <p class="lede">1階線形方程式は ${t(String.raw`y' + p(t)\,y = g(t)`)} の形に書けます。両辺に ${t(String.raw`\mu(t) = e^{\int p\,dt}`)} を掛けると、左辺が1つの積の導関数になります。</p>
      <p>${t(String.raw`y' + \tfrac12 y = \tfrac12 e^{t/3}`)} を考えます。ここでは <i>p</i> = ½ なので ${t(String.raw`\mu = e^{t/2}`)} です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} e^{t/2}y' + \tfrac12 e^{t/2}y &= \tfrac12 e^{5t/6} \\ \left(e^{t/2}y\right)' &= \tfrac12 e^{5t/6} \\ e^{t/2}y &= \tfrac35 e^{5t/6} + C \\ y &= \tfrac35 e^{t/3} + Ce^{-t/2} \end{aligned}`)}</div>
      <p>2行目は積の微分法を逆に使ったもので、これがしくみのすべてです。あとは1回積分すれば、定数 <i>C</i> を1つ含むすべての解が得られます。</p>
      <p>初期条件 <i>y</i>(0) = ${M.LIN_Y0} から ${t(String.raw`\tfrac35 + C = 1`)} となり、<i>C</i> = ${f(M.LIN_C0, 1)} です。<i>C</i> がいくつでも ${t(String.raw`Ce^{-t/2}`)} は消えていき、すべての解は青い曲線 ${t(String.raw`\tfrac35 e^{t/3}`)} に近づきます。</p>`,
    cam: cam('linear', 22, { az: -6 }), lit: 'linLive', look: {}, scene: 'linear',
    fig: "y′ + y/2 = ½e^(t/3)",
  },
  {
    kicker: '1.4', title: "完全微分形", sub: "等高線としての解",
    body: `
      <p class="lede">方程式を ${t(String.raw`M(x, y) + N(x, y)\,y' = 0`)} と書きます。${t(String.raw`\psi_x = M`)} かつ ${t(String.raw`\psi_y = N`)} となる関数 ψ があれば、方程式は ${t(String.raw`\tfrac{d}{dx}\psi(x, y(x)) = 0`)} を意味するので、解は等高線 ψ = <i>C</i> です。</p>
      <p>そのような ψ が存在するのは、${t(String.raw`M_y = N_x`)} のときちょうどです（両方が連続な長方形の上で）。</p>
      <div class="eq">${tex(String.raw`(2xy + 3) + (x^2 - 1)\,y' = 0`)}</div>
      <p>の場合、${t(String.raw`M_y = 2x`)} かつ ${t(String.raw`N_x = 2x`)} なので完全です。<i>M</i> を <i>x</i> で積分すると ${t(String.raw`\psi = x^2y + 3x + h(y)`)} になります。すると ${t(String.raw`\psi_y = x^2 + h'(y)`)} は ${t(String.raw`x^2 - 1`)} に等しくなければならず、<i>h</i> = −<i>y</i> です。</p>
      <div class="eq">${tex(String.raw`x^2y + 3x - y = C \quad\Rightarrow\quad y = \frac{C - 3x}{x^2 - 1}`)}</div>
      <p>(2, 1) を通る場合：ψ = 4 + 6 − 1 = ${M.EX_C0} です。この解は <i>x</i> &gt; 1 でのみ続きます。<i>N</i> = 0 となる <i>x</i> = ±1 で式が破綻するからです。</p>
      <p>${t(String.raw`M_y \ne N_x`)} のとき、<i>x</i> だけ、または <i>y</i> だけの積分因子で方程式を完全にできることがあります。</p>`,
    cam: cam('exact', 22, { az: 6 }), lit: 'exFamily', look: {}, scene: 'exact',
    fig: "ψ = x²y + 3x − y",
  },
  {
    kicker: '1.5', title: "存在と一意性", sub: "解がちょうど1つになるとき",
    body: `
      <p class="lede">初期値問題 ${t(String.raw`y' = f(t, y),\ y(t_0) = y_0`)} は、<i>f</i> と ${t(String.raw`\partial f/\partial y`)} が ${t(String.raw`(t_0, y_0)`)} を囲む長方形の上で連続ならば、${t('t_0')} の近くでちょうど1つの解をもちます。</p>
      <p>定理が保証するのは、ある区間での解だけです。${t(String.raw`y' = y^2,\ y(0) = 1`)} の解 ${t(String.raw`1/(1 - t)`)} は <i>t</i> = 1 で発散しますが、${t('y^2')} はこれ以上なく滑らかです。線形方程式ではもっとよい結果があり、<i>p</i> と <i>g</i> が区間で連続なら、解はその区間全体で存在します。</p>
      <p>条件が満たされないと、一意性が崩れることがあります。</p>
      <div class="eq">${tex(String.raw`y' = 3y^{2/3}, \qquad y(0) = 0`)}</div>
      <p>の場合、${t(String.raw`\partial f/\partial y = 2y^{-1/3}`)} は <i>y</i> = 0 で定義されません。<i>y</i> = 0 も <i>y</i> = <i>t</i>³ もこれを満たします：${t(String.raw`(t^3)' = 3t^2 = 3(t^3)^{2/3}`)}。ある <i>t</i> = <i>a</i> まで 0 にとどまり、そのあと ${t(String.raw`(t - a)^3`)} に沿う曲線もすべて解です。1点を通る解が無限にあるのです。</p>
      <p>一意性には図での見え方があります。それが成り立つところでは、2本の解曲線は交わることも接することもありません。</p>`,
    cam: cam('unique', 22, { az: -6 }), lit: 'uniLive', look: {}, scene: 'unique',
    fig: "(0, 0) を通る無限に多くの解",
  },
  {
    kicker: '1.6', title: "数値解法", sub: "オイラー法、改良オイラー法、ルンゲ・クッタ法",
    body: `
      <p class="lede">ほとんどの方程式には、解の公式がありません。数値解法では、代わりに大きさ <i>h</i> の刻みで解に沿って進みます。</p>
      <p><b>オイラー法</b>は、各刻みの始点での傾きに従って進みます：${t(String.raw`y_{n+1} = y_n + h\,f(t_n, y_n)`)}。<b>改良オイラー法</b>（ホイン法）は、オイラー法が着く点での傾きも求め、2つを平均します。<b>RK4</b> は4つの傾きを、重み 1、2、2、1 で平均します。</p>
      <p>${t(String.raw`y' = y,\ y(0) = 1`)} では、各刻みで <i>y</i> に一定の倍率が掛かり、これは ${t(String.raw`e^h = 1 + h + \tfrac{h^2}{2} + \tfrac{h^3}{6} + \tfrac{h^4}{24} + \cdots`)} の最初の数項に一致します。<i>h</i> = ${M.NUM_H} の4刻みで <i>t</i> = 1 に届きます。</p>
      <table class="data">
        <tr><th><i>t</i></th>${M.EULER.map(([x]) => `<td>${x}</td>`).join('')}</tr>
        ${row("オイラー法", M.EULER)}${row("改良", M.HEUN)}${row('RK4', M.RK)}
      </table>
      <p>真の値は <i>e</i> ≈ ${f(M.EXACT_1, 5)} です。誤差は ${f(M.ERR.euler, 4)}、${f(M.ERR.heun, 4)}、${f(M.ERR.rk4, 6)} です。<i>h</i> を半分にすると、オイラー法の誤差はおよそ半分（1次）、ホイン法は4分の1（2次）、RK4 は約16分の1（4次）になります。</p>`,
    cam: cam('numeric', 22, { az: 6 }), lit: 'euler', look: {}, scene: 'numeric',
    fig: "3つの解法、h = 0.25",
  },
];

const ff = (x, n = 2) => f(x, n);
const fallAt = s => { const t = M.fallT(M.clk(s, 'fall')); return { t, v: M.fall(t) }; };
export const PLATES = {
  coverField: { text: `各点 (t, v) に、傾き ${M.G} − ${M.KF}v の線分があります。${M.VT} m/s より下では上向き、上では下向き、その線上では水平です。`,
    facts: () => [['equation', `dv/dt = ${M.G} − ${M.KF}v`], ["水平になる所", `v = ${M.VT}`]] },
  coverSols: { text: "4つの初速度と、線分に沿う解。解は交わらず、どれも同じ速さに近づきます。",
    facts: s => { const t = M.fallT(M.clk(s, 'cover')); return [['t', `${ff(t, 1)} s`], ...M.COVER_V0.map(v0 => [`${v0} m/s から`, `${ff(M.fall(t, v0), 1)} m/s`])]; } },
  coverTerminal: { text: `定数解 v = ${M.VT}：そこでは dv/dt = 0 なので、ちょうどこの速さで落ちるボールはその速さを保ちます。`,
    facts: () => [["終端速度", `${M.VT} m/s`], ["= mg/γ", `${f(M.MASS * M.G, 0)}/${M.GAMMA}`]] },
  ball: { text: `質量 ${M.MASS} kg のボール。空気は速さに比例して押し返し、γv、γ = ${M.GAMMA} kg/s です。`,
    facts: s => [['speed', `${ff(fallAt(s).v, 1)} m/s`]] },
  weight: { text: "重力は mg で引き、どの速さでも同じです。", facts: () => [['mg', `${f(M.MASS * M.G, 0)} N`]] },
  drag: { text: "空気抵抗 γv は上向きで、ボールが速くなると大きくなります。", facts: s => [['γv', `${ff(M.GAMMA * fallAt(s).v, 1)} N`]] },
  net: { text: "残った mg − γv がボールを加速します。抵抗が重さに追いつくにつれ、ゼロに近づきます。",
    facts: s => { const { v } = fallAt(s); return [["合力", `${ff(M.MASS * M.G - M.GAMMA * v, 1)} N`], ['dv/dt', `${ff(M.fallRate(v))} m/s²`]]; } },
  speed: { text: `静止からの解：v = ${M.VT}(1 − e^(−${M.KF}t))。`, facts: s => { const { t, v } = fallAt(s); return [['t', `${ff(t, 1)} s`], ['v', `${ff(v, 1)} m/s`]]; } },
  tangent: { text: "速さの曲線の傾きが加速度で、方程式は速さだけからそれを与えます。",
    facts: s => [['dv/dt', `${ff(M.fallRate(fallAt(s).v))} m/s²`]] },
  limit: { text: `重さと抵抗は γv = mg でつり合い、v = ${M.VT} m/s です。`, facts: () => [['v', `${M.VT} m/s`]] },
  sepField: { text: "−x/y の各線分は、原点からその点への線に垂直です。方向場がすでに円を描いています。",
    facts: () => [['equation', "dy/dx = −x/y"], ["定義されない所", "y = 0"]] },
  circles: { text: "陰関数の解 x² + y² = r²（r = 1, 2, 3）。どの円にも2つの解、上半分と下半分があります。",
    facts: () => [['r', M.RADII.join(', ')]] },
  upper: { text: "(0, 2) を通る解：半径 2 の円の上半分で、−2 < x < 2 で定義されます。",
    facts: s => { const x = M.sepX(M.clk(s, 'sep')); return [['x', ff(x)], ['y', ff(M.sepUpper(x))]]; } },
  sepTangent: { text: "動く点での方程式の傾き −x/y。円の接線と一致します。",
    facts: s => { const x = M.sepX(M.clk(s, 'sep')), y = M.sepUpper(x); return [['−x/y', ff(M.SEP(x, y))]]; } },
  sepEnds: { text: "(±2, 0) では接線が垂直になり、−x/y は定義されません。解は関数としてその先へ延長できません。",
    facts: () => [['ends', '(−2, 0), (2, 0)']] },
  linField: { text: "y′ = ½e^(t/3) − y/2 の方向場。", facts: () => [['p(t)', '½'], ['g(t)', '½e^(t/3)']] },
  linFamily: { text: "C = ±1, ±2, ±3 の一般解。Ce^(−t/2) の項は、t が 2 ln 2 ≈ 1.39 進むごとに半分になります。",
    facts: () => [['C', '±1, ±2, ±3']] },
  linPart: { text: "C = 0：特殊解 (3/5)e^(t/3)。すべての解の長期的な振る舞いです。", facts: () => [["t = 6 で", ff(M.linPart(6), 3)]] },
  linLive: { text: "族の1つ。出発点は y(0) = 3/5 + C です。",
    facts: s => { const C = M.linC(M.clk(s, 'linear')); return [['C', ff(C)], ['y(0)', ff(0.6 + C)]]; } },
  exField: { text: "−(2xy + 3)/(x² − 1) の方向場。N = 0 となる x = ±1 に沿って垂直です。", facts: () => [['M', "2xy + 3"], ['N', "x² − 1"]] },
  exFamily: { text: "C = −6, −3, 0, 3, 6 での ψ = x²y + 3x − y の等高線。C = ±3 では切れ目の1つが打ち消されます：C = 3 では y = −3/(x + 1) です。",
    facts: () => [['M_y', '2x'], ['N_x', '2x']] },
  exAsym: { text: "x² − 1 = 0 の所では、方程式を y′ について解けません。解はこれらの線のあいだにあります。", facts: () => [['x', '−1, 1']] },
  exPoint: { text: `(2, 1) を通る解は、x > 1 での等高線 ψ = ${M.EX_C0} です。`, facts: () => [["ψ(2, 1)", `${M.EX_C0}`], ['y', "(9 − 3x)/(x² − 1)"]] },
  exLive: { text: "1本の等高線。C がその値を順にとります。", facts: s => [['C', ff(M.exC(M.clk(s, 'exact')))]] },
  uniField: { text: "y′ = 3y^(2/3) の方向場。y = 0 に沿って水平で、その上では次第に急になります。", facts: () => [['∂f/∂y', '2y^(−1/3)'], ["y = 0 で", 'undefined']] },
  uniZero: { text: "定数解 y = 0。方程式と初期条件を満たします。", facts: () => [['y′', '0'], ['3y^(2/3)', '0']] },
  uniFamily: { text: "t = a まで 0 にとどまり、そのあと (t − a)³ に従う解（a = 0, 0.75, 1.5）。t = a で傾き 0 となり、y = 0 となめらかにつながります。",
    facts: () => [['a', M.UNI_A.join(', ')]] },
  uniLive: { text: "もう1つ、a を動かした解。どれも (0, 0) を通るので、この初期値問題には無限に多くの解があります。",
    facts: s => [['a', ff(M.uniA(M.clk(s, 'unique')))]] },
  numExact: { text: "y′ = y, y(0) = 1 の真の解。", facts: () => [["y(1) = e", ff(M.EXACT_1, 6)]] },
  euler: { text: "オイラー法：1刻みにつき傾き1つ、始点のもの。y′ = y では各刻みで y が 1 + h = 1.25 倍になります。e^t は上に曲がるので、遅れていきます。",
    facts: () => [['y(1)', ff(M.EULER[4][1], 5)], ['error', ff(M.ERR.euler, 5)]] },
  heun: { text: "改良オイラー法：始点と、オイラー法の到達点での傾きの平均。各刻みで 1 + h + h²/2 倍になります。",
    facts: () => [['y(1)', ff(M.HEUN[4][1], 5)], ['error', ff(M.ERR.heun, 5)]] },
  rk4: { text: "RK4：1刻みにつき4つの傾きを、重み 1、2、2、1 で。各刻みで 1 + h + h²/2 + h³/6 + h⁴/24 倍になり、e^h にほぼ等しくなります。",
    facts: () => [['y(1)', ff(M.RK[4][1], 6)], ['error', ff(M.ERR.rk4, 7)]] },
};
