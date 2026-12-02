// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const W1 = M.W1, W2 = M.INC.m * M.G;

export const PAGES = [
  {
    kicker: "第2章", title: "力と加速度", sub: "ΣF = ma、任意の座標系で",
    body: `
      <p class="lede">運動力学は、何が質点を加速させるかを問う。ニュートンの第 2 法則は一行で答える。質点にはたらく力のベクトル和は、その質量と加速度の積に等しい。</p>
      <div class="eq">${tex(String.raw`\sum \mathbf F = m\mathbf a`)}</div>
      <p>これは<b>慣性系</b>、すなわち加速も回転もしていない座標系で成り立つ。地上の機械や車両については、地球に固定した座標系で十分近似できる。</p>
      <p>この章のどの問題も、二つの図から始まる。<b>自由物体図</b>は質点を切り離し、それにはたらくすべての力を描く。重力と、何かが触れているところごとの力である。その隣の<b>運動図</b>には <i>m</i><b>a</b> だけを描く。法則によれば二つはベクトルとして等しいので、選んだどの方向でも成分は等しい。</p>
      <p>斜面上の木箱には三つの力がはたらき、そのどれも加速度の方向を向いていないが、合計はちょうど斜面に沿って真下向きの <i>m</i><b>a</b> になる。この和が簡単になる座標を選ぶこと (斜面に沿う方向と直交する方向、カーブの接線方向と中心に向かう方向、支点から外向きの方向) が、技術のほとんどを占める。</p>`,
    cam: cam('open', 24, { az: -3, el: 5, dx: 0.2 }), lit: 'fKin', look: {}, scene: 'open',
    fig: "自由物体図 = 運動図",
  },
  {
    kicker: '2.1', title: "運動方程式", sub: "二つの成分、二つの式",
    body: `
      <p class="lede">直交座標では、ベクトルの法則は ${tex.inline(String.raw`\sum F_x = ma_x,\ \sum F_y = ma_y,\ \sum F_z = ma_z`)} の三つのスカラーの式になり、各方向に一つずつある。質点がある方向に動けないなら、その方向の加速度はゼロであり、その式は未知の力を求めるために使われる。</p>
      <p>質量 ${M.PULL.m} kg の木箱が、水平から ${M.PULL.deg}° 上向きに ${M.PULL.P} N のロープで、μ<sub>k</sub> = ${M.PULL.mu} の床の上を引かれる。床から離れないので、<i>a<sub>y</sub></i> = 0 である。</p>
      <div class="eq">${tex(String.raw`\sum F_y = 0:\quad N + ${M.PULL.P}\sin ${M.PULL.deg}^\circ - ${n(W1, 1)} = 0 \quad\Rightarrow\quad N = ${n(M.N1, 1)}\text{ N}`)}</div>
      <p>引く力の上向きの成分が重力のうち ${g(M.PY)} N を支えるので、床が押し返す力は小さくなり、動摩擦力 ${tex.inline(String.raw`f = \mu_k N = ${n(M.F1, 2)}\text{ N}`)} は、水平に引く場合より小さくなる。床に沿う方向では、</p>
      <div class="eq">${tex(String.raw`\sum F_x = ma_x:\quad ${M.PULL.P}\cos ${M.PULL.deg}^\circ - ${n(M.F1, 2)} = ${M.PULL.m}\,a \quad\Rightarrow\quad a = ${n(M.A1, 2)}\text{ m/s}^2`)}</div>
      <p>順序が重要である。摩擦力は <i>N</i> に依存し、それはもう一つの式から得られた。重力は <i>mg</i> (<i>g</i> = ${M.G} m/s²) で、ニュートン単位の力である。キログラム単位の質量は <i>m</i><b>a</b> の側に入る。</p>`,
    cam: cam('pull', 15, { az: 5 }), lit: 'pNormal', look: {}, scene: 'pull',
    fig: "30° の向きに引かれる木箱",
  },
  {
    kicker: '2.2', title: "傾いた座標軸: 斜面", sub: "斜面に沿う方向と、斜面に垂直な方向",
    body: `
      <p class="lede">斜面上では木箱は斜面に沿ってしか動けないので、<i>x</i> を斜面に沿って下向き、<i>y</i> を斜面から外向きにとる。すると <i>a<sub>y</sub></i> = 0 で、加速度はすべて <i>x</i> 方向にある。分解が必要なのは重力だけで、斜面に沿って <i>mg</i> sin θ、斜面に垂直に <i>mg</i> cos θ である。</p>
      <p>質量 ${M.INC.m} kg の木箱を、μ<sub>k</sub> = ${M.INC.mu} の ${M.INC.deg}° の斜面で放す。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_y = 0:\quad N = mg\cos\theta = ${n(M.N2, 1)}\text{ N} \\ \sum F_x = ma:\quad mg\sin\theta - \mu_k N = ma \\ a = g(\sin\theta - \mu_k\cos\theta) = ${n(M.A2, 3)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>質量は打ち消される。同じ材料の木箱はどれも同じように滑る。<i>a</i> が一定なので、斜面を ${M.INC.d} m 進んだとき ${tex.inline(String.raw`v = \sqrt{2as} = ${n(M.V2, 2)}\text{ m/s}`)} で、放してから ${g(M.T2, 2)} s 後である。</p>
      <p>そもそも動きだすかどうかは静止摩擦の問題である。静止摩擦力は木箱を最大 μ<sub>s</sub><i>N</i> まで支えられるので、μ<sub>s</sub> ≥ tan θ の間は木箱は静止したままである。${M.INC.deg}° の斜面では、これは μ<sub>s</sub> が ${g(M.MU_TIP, 3)} 以上であることを意味する。滑りだすと動摩擦力に変わり、通常はそれより小さい。</p>`,
    cam: cam('incline', 17.5, { az: -4, dy: 0.3 }), lit: 'iWeight', look: {}, scene: 'incline',
    fig: "斜面に沿う軸と直交する軸",
  },
  {
    kicker: '2.3', title: "連結された質点", sub: "それぞれの自由物体図",
    body: `
      <p class="lede">ひもやリンクでつながれた物体には、それぞれ自由物体図を描く。ひもは (軽く、滑車に摩擦がなければ) それぞれを同じ張力 <i>T</i> で引き、ひもの運動学 (1.7 章) が加速度を結びつける。</p>
      <p>ブロック A (質量 ${M.PAIR.mA} kg) は μ<sub>k</sub> = ${M.PAIR.mu} の机の上にあり、縁の滑車にかけたひもがブロック B (質量 ${M.PAIR.mB} kg) を支える。B は A が滑るのと同じ <i>a</i> で落下する。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{A:}\quad T - \mu_k m_A g &= m_A a \\ \text{B:}\quad m_B g - T &= m_B a \end{aligned}`)}</div>
      <p>二つの式を足すと <i>T</i> が消える。</p>
      <div class="eq">${tex(String.raw`a = \frac{m_B g - \mu_k m_A g}{m_A + m_B} = \frac{${n(M.PAIR.mB * M.G, 2)} - ${n(M.PAIR.mu * M.PAIR.mA * M.G, 3)}}{${M.PAIR.mA + M.PAIR.mB}} = ${n(M.A3, 3)}\text{ m/s}^2`)}</div>
      <p>どちらの式からも ${tex.inline(String.raw`T = m_B(g - a) = ${n(M.T3, 2)}\text{ N}`)} が得られる。張力は B の重力 (${g(M.PAIR.mB * M.G, 2)} N) より小さい。そうでなければ B は下向きに加速しない。また A にはたらく摩擦力 (${g(M.PAIR.mu * M.PAIR.mA * M.G, 3)} N) より大きい。そうでなければ A は引かれる方向に加速しない。</p>
      <p>二つのブロックを一つの系として扱えば、張力はその内力なので、同じ <i>a</i> が一行で得られる。ただし張力そのものを求めるには、別々の図のどちらかが必要である。</p>`,
    cam: cam('pair', 15, { az: 4 }), lit: 'cCord', look: {}, scene: 'pair',
    fig: "一本のひも、二つの自由物体図",
  },
  {
    kicker: '2.4', title: "変化する力", sub: "抗力と終端速度",
    body: `
      <p class="lede">力が運動に依存するとき、ΣF = <i>ma</i> は微分方程式になる。日常的な速さでの空気抵抗は、速さの 2 乗に比例して増え、${tex.inline(String.raw`F_D = cv^2`)} となる。落下する物体について、<i>v</i> を下向きにとると、</p>
      <div class="eq">${tex(String.raw`m\frac{dv}{dt} = mg - cv^2`)}</div>
      <p>速さが増すにつれて加速度は小さくなり、抗力が重力と釣り合う<b>終端速度</b>でゼロになる。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} v_t &= \sqrt{\frac{mg}{c}} \\ &= \sqrt{\frac{${M.DRAG.m}(${M.G})}{${M.DRAG.c}}} = ${n(M.VT, 1)}\text{ m/s} \end{aligned}`)}</div>
      <p>これは、うつ伏せで落下する質量 ${M.DRAG.m} kg のスカイダイバーの場合である (<i>c</i> = ${M.DRAG.c} kg/m、約 194 km/h)。変数を分離して静止状態から積分すると、</p>
      <div class="eq">${tex(String.raw`v = v_t \tanh\!\left(\frac{gt}{v_t}\right)`)}</div>
      <p>速さは <i>v<sub>t</sub></i> に完全には達しないが、${tex.inline(String.raw`t = (v_t/g)\tanh^{-1}0.95 = ${n(M.T95, 1)}\text{ s}`)} 後には 5% 以内に近づく。抗力がなければ、同じ落下でそのときの速さは ${g(M.G * M.T95, 0)} m/s になっている。</p>
      <p>同じ方法は、ばねの力 −<i>kx</i> (<i>a</i> = <i>v</i> d<i>v</i>/d<i>x</i> を使う) や、時間とともに変わる推力にも使える。力を、それが依存する量の関数として書き、積分すればよい。</p>`,
    cam: cam('drag', 15, { az: -4, dx: -0.4 }), lit: 'dForces', look: {}, scene: 'drag',
    fig: "抗力は重力に等しくなるまで増える",
  },
  {
    kicker: '2.5', title: "法線・接線方向: バンクのついたカーブ", sub: "ΣFₙ = mv²/ρ",
    body: `
      <p class="lede">経路の接線方向と法線方向では、法則は ${tex.inline(String.raw`\sum F_t = m\dot v`)} と ${tex.inline(String.raw`\sum F_n = mv^2/\rho`)} になる。カーブ上の質点には、曲率中心に向かう正味の力が必要で、何かがそれを供給しなければならない。</p>
      <p>半径 ${M.BANK.R} m のカーブで、θ = ${M.BANK.deg}° にバンクのついた道路では、垂直抗力が内向きに傾き、それだけで必要な力を供給できる。摩擦がないとき、鉛直方向と内向きの式から、</p>
      <div class="eq">${tex(String.raw`\begin{gathered} N\cos\theta = mg,\quad N\sin\theta = \frac{mv^2}{R} \\ \Rightarrow\ v = \sqrt{gR\tan\theta} = ${n(M.V_DESIGN, 1)}\text{ m/s} \end{gathered}`)}</div>
      <p>これが<b>設計速度</b>で、約 ${g(M.V_DESIGN * 3.6, 0)} km/h である。それより速いと、車をカーブに沿わせるために摩擦力が斜面の下向きに必要になり、遅いと、車が内側に滑り落ちるのを止めるために斜面の上向きになる。μ<sub>s</sub> = ${M.BANK.mu} のとき、摩擦力が限界のときが安全な速さの範囲を与える。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_{\max} = \sqrt{gR\,\frac{\sin\theta + \mu_s\cos\theta}{\cos\theta - \mu_s\sin\theta}} = ${n(M.V_MAX, 1)}\text{ m/s} \\ v_{\min} = ${n(M.V_MIN, 1)}\text{ m/s} \end{gathered}`)}</div>
      <p>図では、速さが 8 から 30 m/s まで上がって戻る。摩擦力の矢印が ${g(M.V_DESIGN, 1)} m/s でゼロまで縮み、向きが反転する様子を見よう。${g(M.V_MAX, 1)} m/s を超えると、どんな摩擦力でも足りず、車は斜面の上外側へ滑る。</p>`,
    cam: cam('bank', 14, { az: 3 }), lit: 'kForces', look: {}, scene: 'bank',
    fig: "後ろから見たバンクのついたカーブ",
  },
  {
    kicker: '2.6', title: "極座標", sub: "アームは横方向にしか押せない",
    body: `
      <p class="lede">1.6 章の極座標成分を使うと、法則は次のようになる。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_r = m(\ddot r - r\dot\theta^2) \\ \sum F_\theta = m(r\ddot\theta + 2\dot r\dot\theta) \end{gathered}`)}</div>
      <p>質量 ${M.COL.m} kg のカラーが、水平面内で一定の ${M.COL.w} rad/s で回るアーム上を、摩擦なしに滑れる。アームはカラーを横方向には押せるが、アームに沿っては押せないので、${tex.inline(String.raw`\sum F_r = 0`)} である。</p>
      <div class="eq">${tex(String.raw`\ddot r = r\dot\theta^2 \quad\Rightarrow\quad r = r_0\cosh(\dot\theta t)`)}</div>
      <p><i>r</i>₀ = ${M.COL.r0} m で放されたカラーは、外向きに押すものがないのに外へ飛ばされる。回転するアームから見ると押されているように見えるが、地面から見ると、ただ直進しようとしているだけである。${M.COL.t} s 後には ${g(M.R6, 4)} m の位置で、${g(M.RD6, 3)} m/s で外向きに動いており、アームはそれを横方向に次の力で押さなければならない。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} F_\theta &= m(2\dot r\dot\theta) \\ &= ${M.COL.m}(2)(${n(M.RD6, 3)})(${M.COL.w}) = ${n(M.F6, 2)}\text{ N} \end{aligned}`)}</div>
      <p>θ̈ = 0 なので、これはすべてコリオリ項である。押す力はカラーが外向きに速くなるにつれて増え、1 m のアームの端から ${g(M.T_OFF, 3)} s 後に離れる。</p>`,
    cam: cam('collar', 16, { az: -4 }), lit: 'rForce', look: {}, scene: 'collar',
    fig: "回転するアーム上のカラーを真上から見る",
  },
  {
    kicker: '2.7', title: "中心力運動", sub: "軌道",
    body: `
      <p class="lede">人工衛星にはたらく重力のように、唯一の力が固定された中心に向かうとき、${tex.inline(String.raw`F_\theta = 0`)} となり、θ 方向の式を積分すると定数 ${tex.inline(String.raw`r^2\dot\theta = h`)} が得られる。つまり、衛星に引いた線は、等しい時間に等しい面積を掃く。衛星は地球に最も近い点で最も速い。</p>
      <p>半径 <i>r</i> の円軌道では、重力がそのまま法線方向の力のすべてである。</p>
      <div class="eq">${tex(String.raw`\frac{GMm}{r^2} = \frac{mv^2}{r} \quad\Rightarrow\quad v = \sqrt{\frac{GM}{r}}`)}</div>
      <p>地球では ${tex.inline(String.raw`GM = 3.986\times10^{14}\text{ m}^3/\text{s}^2`)} である。高度 ${M.ORB.h / 1000} km では <i>r</i> = ${M.R7 / 1000} km で、</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v = \sqrt{\frac{3.986\times10^{14}}{${n(M.R7 / 1e6, 3)}\times10^{6}}} = ${n(M.V7, 0)}\text{ m/s} \\ T = \frac{2\pi r}{v} = ${n(M.P7 / 60, 1)}\text{ min} \end{gathered}`)}</div>
      <p>これは国際宇宙ステーションの軌道とほぼ同じである。そこでの重力はなお ${g(M.G7, 2)} m/s² で、地上の値の 90% 近い。乗組員が浮いて見えるのは、彼らとステーションがともに落下しているからである。</p>
      <p>同じ高度からより速く打ち上げると、図のように地球を焦点とする楕円になる。${tex.inline(String.raw`\sqrt{2GM/r} = ${n(M.VESC / 1000, 2)}\text{ km/s}`)} では軌道は放物線に開き、衛星は脱出する。</p>`,
    cam: cam('orbit', 14, { az: 4 }), lit: 'oGrav', look: {}, scene: 'orbit',
    fig: "重力は常に中心に向かう",
  },
];

const P = (scene, s) => M.phase(scene, s);
export const PLATES = {
  fRamp: { text: `動摩擦係数 ${M.INC.mu} の ${M.INC.deg}° の斜面。`, facts: () => [["tan θ", g(M.MU_TIP, 3)]] },
  fCrate: { text: `斜面を滑り降りる質量 ${M.INC.m} kg の木箱。`, facts: () => [['a', `${g(M.A2, 3)} m/s²`]] },
  fFBD: { text: "その自由物体図: 重力、斜面からの垂直抗力、摩擦力。木箱の位置に、同じ縮尺で描く。", facts: () => [['W', `${g(W2, 1)} N`], ['N', `${g(M.N2, 1)} N`], ['f', `${g(M.F2, 2)} N`]] },
  fKin: { text: "運動図: 矢印は ma の一本、斜面に沿って下向き。三つの力の合計はちょうどこれになる。", facts: () => [['ma', `${g(M.INC.m * M.A2, 1)} N`]] },
  pCrate: { text: `粗い床の上の質量 ${M.PULL.m} kg の木箱。`, facts: s => [['moved', `${g(M.pullX(P('pull', s)), 2)} m`]] },
  pPull: { text: "ロープの引く力とその二つの成分。", facts: () => [["P cos 30°", `${g(M.PX, 2)} N`], ["P sin 30°", `${g(M.PY, 2)} N`]] },
  pNormal: { text: "重力は下向き、垂直抗力は上向き。引く力の上向きの成分があるので、床が支えるのは重力の全部より少ない。", facts: () => [['W', `${g(M.W1, 1)} N`], ['N', `${g(M.N1, 1)} N`]] },
  pFric: { text: "動摩擦力 μk N、運動と反対向き。", facts: () => [['f', `${g(M.F1, 2)} N`]] },
  pAcc: { text: "加速度: 前向きの正味の力を質量で割ったもの。", facts: () => [['ΣFₓ', `${g(M.PX - M.F1, 2)} N`], ['a', `${g(M.A1, 2)} m/s²`]] },
  iRamp: { text: `${M.INC.deg}° の斜面、μk = ${M.INC.mu}。`, facts: () => [] },
  iCrate: { text: `静止状態から放された質量 ${M.INC.m} kg の木箱。`, facts: s => { const t = M.T2 * M.head(P('incline', s)); return [['t', `${g(t, 2)} s`], ['v', `${g(M.A2 * t, 2)} m/s`]]; } },
  iWeight: { text: "傾いた軸に沿って分解した重力: 斜面に沿って下向きと、斜面に垂直な方向。", facts: () => [["mg sin θ", `${g(W2 * M.SIN, 2)} N`], ["mg cos θ", `${g(W2 * M.COS, 2)} N`]] },
  iNF: { text: "垂直抗力は mg cos θ と釣り合う。摩擦力はその μk 倍で、斜面の上向き。", facts: () => [['N', `${g(M.N2, 2)} N`], ['f', `${g(M.F2, 2)} N`]] },
  iAcc: { text: "加速度、斜面に沿って下向き。速度はこの割合で増える。", facts: () => [['a', `${g(M.A2, 3)} m/s²`], [`${M.INC.d} m 進んだ後の v`, `${g(M.V2, 2)} m/s`]] },
  cPulley: { text: "軽くて摩擦のない滑車: ひもの向きを変えるが、張力は変えない。", facts: () => [] },
  cA: { text: `ブロック A、${M.PAIR.mA} kg: 張力は前向き、摩擦力は後ろ向き。`, facts: () => [['f', `${g(M.PAIR.mu * M.PAIR.mA * M.G, 3)} N`]] },
  cB: { text: `ブロック B、${M.PAIR.mB} kg: 重力は下向き、張力は上向き。`, facts: () => [["m_B g", `${g(M.PAIR.mB * M.G, 2)} N`]] },
  cCord: { text: "一本のひも、一つの張力が、それぞれのブロックを滑車に向かって引く。", facts: () => [['T', `${g(M.T3, 2)} N`]] },
  cForces: { text: "張力ではない力: B の重力と、A にはたらく机の摩擦力。", facts: () => [] },
  cAcc: { text: "A と B は、ひもで決まる同じ大きさの加速度をもつ。", facts: () => [['a', `${g(M.A3, 3)} m/s²`]] },
  dBody: { text: `うつ伏せの質量 ${M.DRAG.m} kg のスカイダイバー。`, facts: s => { const t = M.dragT(P('drag', s)); return [['t', `${g(t, 1)} s`], ['v', `${g(M.dv(t), 1)} m/s`], ['fallen', `${g(M.ds(t), 0)} m`]]; } },
  dForces: { text: "重力は変わらず、抗力は v² に比例して増える。", facts: s => { const v = M.dv(M.dragT(P('drag', s))); return [['W', `${g(M.DRAG.m * M.G, 1)} N`], ['F_D', `${g(M.DRAG.c * v * v, 1)} N`]]; } },
  dAcc: { text: "正味の力を質量で割ったもの: 最初は g で、その後は次第に小さくなる。", facts: s => { const v = M.dv(M.dragT(P('drag', s))); return [['a', `${g(M.G - M.DRAG.c * v * v / M.DRAG.m, 2)} m/s²`]]; } },
  dCurve: { text: "速さは v_t に向かって増え、一定になる。", facts: () => [['v_t', `${g(M.VT, 1)} m/s`], ["95% に達するまで", `${g(M.T95, 1)} s`]] },
  kRoad: { text: `${M.BANK.deg}° にバンクがつき、半径 ${M.BANK.R} m で曲がる道路。`, facts: () => [["設計速度", `${g(M.V_DESIGN, 1)} m/s`]] },
  kCar: { text: "後ろから見た車。紙面の奥へ向かって走る。", facts: s => [['v', `${g(M.bankV(P('bank', s)), 1)} m/s`]] },
  kForces: { text: "重力、垂直抗力、摩擦力 (1 キログラムあたり)。摩擦力は設計速度でゼロになり、そこで向きが入れ替わる。", facts: s => { const v = M.bankV(P('bank', s)), F = M.bankF(v); return [['N/m', `${g(M.bankN(v), 2)} N/kg`], ['f/m', `${g(Math.abs(F), 2)} N/kg ${F > 1e-3 ? "斜面に沿って下向き" : F < -1e-3 ? "斜面に沿って上向き" : ''}`]]; } },
  kAcc: { text: "v²/R、水平、カーブの中心に向かう。斜面に沿った方向ではない。", facts: s => { const v = M.bankV(P('bank', s)); return [['aₙ', `${g(v * v / M.BANK.R, 2)} m/s²`]]; } },
  rArm: { text: `水平面内で ${M.COL.w} rad/s で回るアーム。`, facts: () => [] },
  rCollar: { text: `支点から ${M.COL.r0} m で放された質量 ${M.COL.m} kg のカラー。`, facts: s => { const t = M.colT(P('collar', s)); return [['t', `${g(t, 3)} s`], ['r', `${g(M.colR(t), 3)} m`], ['ṙ', `${g(M.colRd(t), 3)} m/s`]]; } },
  rForce: { text: "アームがカラーを押す力 F_θ = 2mṙθ̇: カラーが外向きに速くなるにつれて増える。", facts: s => [['F_θ', `${g(M.colF(M.colT(P('collar', s))), 3)} N`]] },
  rVel: { text: "カラーの速度: アームに沿って外向きと、それとともに回る方向。", facts: s => { const t = M.colT(P('collar', s)); return [['v_r', `${g(M.colRd(t), 2)} m/s`], ['v_θ', `${g(M.colR(t) * M.COL.w, 2)} m/s`]]; } },
  oEarth: { text: "地球。GM = 3.986 × 10¹⁴ m³/s²。", facts: () => [['radius', `${M.ORB.Re / 1000} km`]] },
  oPath: { text: "楕円軌道と、比較のための円軌道 (薄く表示)。", facts: () => [["離心率 (作図値)", g(M.E7, 3)]] },
  oSat: { text: "人工衛星。地球の近くでは最も速く、遠くでは最も遅く動く。", facts: () => [["円軌道、400 km", `${g(M.V7, 0)} m/s`], ['period', `${g(M.P7 / 60, 1)} min`]] },
  oGrav: { text: "重力、唯一の力: 地球の中心に向かい、1/r² で弱まる。", facts: () => [["400 km での g", `${g(M.G7, 2)} m/s²`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/particleforces.mjs
