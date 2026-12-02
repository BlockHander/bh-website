// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 16) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "第6章", title: "ベクトル場と線積分", sub: "どの点にも矢印があり、その中を動く仕事を考える",
    body: `
      <p class="lede">風、川の流れ、重力、電場。どれも空間のすべての点に<b>矢印</b>を置きます。そのような関数を<b>ベクトル場</b>といいます。</p>
      <p>図は最も単純な例の1つ、<b>F</b> = ⟨−<i>y</i>, <i>x</i>⟩ です。赤い粒子はそれぞれ、その場所の矢印と同じ向きに動くので、場に運ばれて円を描きます。</p>
      <p>この章では、場を経路に沿って足し合わせます。<b>線積分</b>は、曲線に沿って動くものに力がする仕事を測ります。場の中には、経路の始点と終点だけで決まるものがあり、これを<b>保存場</b>といいます。<b>グリーンの定理</b>は、閉じた経路に沿った線積分を、その内側の領域での2重積分に置き換えます。</p>`,
    cam: cam('field', [0, 0, 0], 150, 50, 15), lit: 'fFlow', look: {}, scene: 'field',
    fig: "F = ⟨−y, x⟩ に運ばれる粒子",
  },
  {
    kicker: '6.1', title: "ベクトル場", sub: "各点に1本の矢印",
    body: `
      <p class="lede">平面上の<b>ベクトル場</b>は、各点にベクトルを1つ対応させます。</p>
      <div class="eq">${tex(String.raw`\mathbf F(x, y) = \langle P(x, y),\ Q(x, y)\rangle`)}</div>
      <p>描くには、格子状に点を選び、各点に <b>F</b> を、矢印がぶつからないよう縮めて描きます。ここでは <b>F</b> = ⟨−<i>y</i>, <i>x</i>⟩ です。(1, 0) では ⟨0, 1⟩ で、真上を向きます。(0, 2) では ⟨−2, 0⟩ で、左を向きます。</p>
      <p>図から2つのことが読み取れます。⟨−<i>y</i>, <i>x</i>⟩ · ⟨<i>x</i>, <i>y</i>⟩ = 0 なので、どの矢印も<b>原点を結ぶ直線に垂直</b>です。また |<b>F</b>| = √(<i>x</i>² + <i>y</i>²) なので、原点から離れるほど矢印は長くなります。</p>
      <p><b>流線</b>は、速度がいつも場と一致する経路、つまり <b>r</b>′(<i>t</i>) = <b>F</b>(<b>r</b>(<i>t</i>)) をみたす経路です。この場では流線は円で、1周に2π秒かかります。</p>
      <p><b>勾配場</b>は、ある関数 <i>f</i> について ∇<i>f</i> と表せる場で、第4章の勾配の矢印がその例です。ニュートンの万有引力 <b>F</b> = −<i>GMm</i> <b>r</b>/|<b>r</b>|³ もその1つで、質量の方を向き、1/<i>r</i>² に比例して弱まります。</p>`,
    cam: cam('field', [0, 0, 0], 150, 62, 14), lit: 'fArrows', look: {}, scene: 'field',
    fig: "格子上の F = ⟨−y, x⟩",
  },
  {
    kicker: '6.2', title: "関数の線積分", sub: "曲線に沿って f を足し合わせる",
    body: `
      <p class="lede">曲線 <i>C</i> に沿って関数 <i>f</i> を足し合わせるには、曲線を長さ Δ<i>s</i> の短い断片に切り、それぞれにそこでの <i>f</i> をかけて合計する。極限をとると、<i>C</i> を <i>a</i> ≤ <i>t</i> ≤ <i>b</i> で <b>r</b>(<i>t</i>) がたどるとして、次のようになる。</p>
      <div class="eq">${tex(String.raw`\int_C f\,ds = \int_a^b f(\mathbf r(t))\,|\mathbf r'(t)|\,dt`)}</div>
      <p><i>f</i> を高さとみれば、これは <i>C</i> の上に立つ<b>フェンスの面積</b>である。<i>C</i> を 4分の1円 <b>r</b> = ⟨2 cos <i>t</i>, 2 sin <i>t</i>⟩(0 ≤ <i>t</i> ≤ π/2)、<i>f</i> = 1 + <i>xy</i>/2 とする。すると |<b>r</b>′| = 2、<i>f</i> = 1 + sin 2<i>t</i> となる。</p>
      <div class="eq">${tex(String.raw`\int_0^{\pi/2} (1 + \sin 2t)\,2\,dt = \pi + 2 \approx ${f(M.FENCE_AREA, 3)}`)}</div>
      <p><i>f</i> = 1 なら答えは曲線の長さ π になる。<i>ds</i> はいつも正なので、答えは <i>C</i> のたどり方や向きによらない。</p>
      <p><i>ds</i> ではなく <i>dx</i> で積分するのは別のものである。ここでは <i>dx</i> = −2 sin <i>t dt</i> なので、∫<sub><i>C</i></sub> <i>f dx</i> = −10/3 となる。こちらは向きを逆にすると符号が変わる。</p>`,
    cam: cam('scalar', [1.1, 1.1, 0.8], 135, 22, 14), lit: 'sFence', look: {}, scene: 'scalar',
    fig: "∫ f ds はフェンスの面積",
  },
  {
    kicker: '6.3', title: "仕事とベクトル場の線積分", sub: "経路に沿った F の成分",
    body: `
      <p class="lede">力 <b>F</b> が物体を <i>C</i> に沿って動かすと、仕事をする。数えるのは経路に沿った <b>F</b> の成分、つまり <b>F</b> · <b>T</b> だけである。<b>T</b> は単位接線ベクトルである。</p>
      <div class="eq">${tex(String.raw`W = \int_C \mathbf F\cdot d\mathbf r = \int_a^b \mathbf F(\mathbf r(t))\cdot \mathbf r'(t)\,dt`)}</div>
      <p>これは ∫<sub><i>C</i></sub> <i>P dx</i> + <i>Q dy</i> とも書く。<b>F</b> = ⟨−<i>y</i>, <i>x</i>⟩ について、(2, 0) から (0, 2) まで2通りの経路で求める。</p>
      <p><b>円弧</b> ⟨2 cos <i>t</i>, 2 sin <i>t</i>⟩ では、<b>F</b> · <b>r</b>′ = 4 sin² <i>t</i> + 4 cos² <i>t</i> = 4 なので、<i>W</i> = 4 · π/2 = 2π ≈ ${f(M.WORK_ARC, 3)} となる。</p>
      <p><b>直線</b> ⟨2 − 2<i>t</i>, 2<i>t</i>⟩(0 ≤ <i>t</i> ≤ 1)では、<b>F</b> · <b>r</b>′ = 4<i>t</i> + (4 − 4<i>t</i>) = 4 なので、<i>W</i> = ${f(M.WORK_SEG, 0)} となる。</p>
      <p>始点と終点は同じなのに、仕事は違う。円弧では <b>F</b> が経路にぴったり沿っている。直線では、その一部しか沿っていない。経路を逆向きにすると、仕事の符号が変わる。</p>`,
    cam: cam('work', [1.1, 1.1, 0], 150, 55, 13), lit: 'wArc', look: {}, scene: 'work',
    fig: "円弧では 2π、直線では 4",
  },
  {
    kicker: '6.4', title: "保存場", sub: "両端だけが効く",
    body: `
      <p class="lede">ある関数 φ(<b>ポテンシャル</b>)について <b>F</b> = ∇φ となるとき、<b>F</b> は<b>保存的</b>であるという。<b>線積分の基本定理</b>は次のことを述べる。</p>
      <div class="eq">${tex(String.raw`\int_C \nabla\varphi\cdot d\mathbf r = \varphi(\text{end}) - \varphi(\text{start})`)}</div>
      <p>つまり、同じ両端をもつ<i>どの</i>経路でも仕事は等しく、閉じた経路を1周すれば0になる。</p>
      <p><b>F</b> = ⟨<i>y</i>, <i>x</i>⟩ は ∇(<i>xy</i>) である。(0, 0) から (2, 1) まで、どの経路でも φ(2, 1) − φ(0, 0) = 2 になる。</p>
      ${rows(['path', 'work'], M.PATHS.map((p, i) => [p.name, f(M.WORKS[i], 3)]))}
      <p><b>判定法。</b>⟨<i>P</i>, <i>Q</i>⟩ = ∇φ なら、<i>P<sub>y</sub></i> = φ<sub><i>xy</i></sub> = <i>Q<sub>x</sub></i> となる。穴のない開いた領域では、∂<i>P</i>/∂<i>y</i> = ∂<i>Q</i>/∂<i>x</i> であれば十分でもある。⟨<i>y</i>, <i>x</i>⟩ ではどちらも 1 である。渦 ⟨−<i>y</i>, <i>x</i>⟩ では −1 と 1 で、だから 6.3 では答えが2つ出たのである。</p>
      <p>φ を求めるには、<i>P</i> を <i>x</i> で積分する。∫ <i>y dx</i> = <i>xy</i> + <i>g</i>(<i>y</i>)。次に φ<sub><i>y</i></sub> = <i>x</i> + <i>g</i>′(<i>y</i>) が <i>Q</i> = <i>x</i> に等しくなければならないので、<i>g</i> は定数である。</p>`,
    cam: cam('cons', [1.1, 0.8, 1.1], 40, 24, 14), lit: 'cPaths', look: {}, scene: 'cons',
    fig: "3つの経路、同じ高さの上り",
  },
  {
    kicker: '6.5', title: "グリーンの定理", sub: "内側の回転から、縁へ",
    body: `
      <p class="lede"><i>C</i> を、領域 <i>D</i> を囲む単純閉曲線とし、<b>反時計回り</b>にたどる。このとき次が成り立つ。</p>
      <div class="eq">${tex(String.raw`\oint_C P\,dx + Q\,dy = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA`)}</div>
      <p>被積分関数は<b>回転</b>(カール)である。各点に置いた小さな水車がどれだけ速く回るかを表す。隣り合う小区画の回転は共有する辺で打ち消し合い、いちばん外側の縁だけが残る。</p>
      <p>渦 ⟨−<i>y</i>, <i>x</i>⟩ では、どこでも <i>Q<sub>x</sub></i> − <i>P<sub>y</sub></i> = 1 − (−1) = 2 で、どの水車も毎秒 1 ラジアンで回る。半径 2 の円板では次のようになる。</p>
      <div class="eq">${tex(String.raw`\oint_C \mathbf F\cdot d\mathbf r = 2 \cdot 4\pi = 8\pi \approx ${f(M.CIRC, 3)}`)}</div>
      <p>直接求めても、円周上で <b>F</b> · <b>r</b>′ = 4 で、これに 2π をかけて、やはり 8π になる。</p>
      <p><b>縁から求める面積。</b>回転が 1 の場、たとえば ½⟨−<i>y</i>, <i>x</i>⟩ からは、面積 = ½∮ <i>x dy</i> − <i>y dx</i> が得られる。楕円 ⟨<i>a</i> cos <i>t</i>, <i>b</i> sin <i>t</i>⟩ では被積分関数が <i>ab dt</i> になるので、面積は π<i>ab</i> である。</p>`,
    cam: cam('green', [0, 0, 0], 150, 55, 14), lit: 'gWheels', look: {}, scene: 'green',
    fig: "内側は回転、周りは循環",
  },
];

export const PLATES = {
  fArrows: { text: "F = ⟨−y, x⟩ を 0.6 間隔の点で、長さを4分の1にして描いた。どの矢印も、原点からの線と直角になっている。", facts: () => [['F(1, 0)', '⟨0, 1⟩'], ['|F|', "√(x² + y²)"]] },
  fFlow: { text: "速度 F で動く粒子。毎秒 1 ラジアンで円を描くので、近くても遠くても、1周は 2π 秒かかる。", facts: s => [['time', `${f(s.field, 1)} 秒 / ${f(2 * Math.PI, 2)}`]] },
  sCurve: { text: "C: (2, 0) から (0, 2) までの4分の1円 ⟨2 cos t, 2 sin t⟩。速さは |r′| = 2。", facts: () => [['length', `π ≈ ${f(Math.PI, 3)}`]] },
  sFence: { text: "C の上に立つ高さ f = 1 + xy/2 のフェンス。読み取り値が進むにつれて組み上がる。面積は ∫ f ds。", facts: s => { const [x, y] = M.QC(s.scalar * Math.PI / 2); return [["ここでの f", f(M.FENCE(x, y))], ["全体の面積", `π + 2 ≈ ${f(M.FENCE_AREA, 3)}`]]; } },
  wField: { text: "参考として、渦 F = ⟨−y, x⟩。", facts: () => [['curl', '2']] },
  wArc: { text: "円弧に沿って、F(青)は経路にちょうど沿い、全区間で |F| = 2。赤い矢印 F · T は F のすべてである。", facts: s => [["これまでの仕事", f(2 * Math.PI * s.work, 3)], ['total', `2π ≈ ${f(M.WORK_ARC, 3)}`]] },
  wSeg: { text: "直線に沿うと、F(青)は経路から傾いている。仕事をするのは、インク色の部分 F · T = √2 だけである。", facts: s => [["これまでの仕事", f(4 * s.work, 3)], ['total', f(M.WORK_SEG, 3)]] },
  cPhi: { text: "曲面として描いたポテンシャル φ = xy。その勾配は ⟨y, x⟩ = F。", facts: () => [['P_y', '1'], ['Q_x', '1']] },
  cPaths: { text: "(2, 1) への3つの経路を、それぞれ φ の上に持ち上げた。経路に沿った仕事は、持ち上げた像がどれだけ上るかである。", facts: () => M.PATHS.map((p, i) => [p.name, f(M.WORKS[i], 3)]) },
  cEnds: { text: "始点と終点。仕事 = φ(終点) − φ(始点)。どの経路でも同じ。", facts: () => [["φ(0, 0)", '0'], ["φ(2, 1)", f(M.DPHI, 0)]] },
  gDisk: { text: "半径 2 の円板 D。", facts: () => [['area', `4π ≈ ${f(M.AREA_G, 3)}`]] },
  gWheels: { text: "渦の中の水車。それぞれ回転の半分、毎秒 1 ラジアンで回り、どこでも同じ。", facts: () => [["Q_x − P_y", '2'], ["∬ 回転 dA", '8π']] },
  gEdge: { text: "縁を反時計回りに。ずっと F · r′ = 4 なので、循環は 4 · 2π。", facts: () => [["∮ F · dr", `8π ≈ ${f(M.CIRC, 3)}`]] },
};
