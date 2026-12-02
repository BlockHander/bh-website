// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const C = M.SC60;

export const PAGES = [
  {
    kicker: "第5章", title: "剛体の平面運動学", sub: "物体のすべての点がどう動くか",
    body: `
      <p class="lede">質点には速度が一つしかない。剛体はすべての点で異なる速度をもち、この章の仕事は、少数の量、つまり一点の運動と物体の回転の速さから、そのすべてを求めることである。</p>
      <p>平面内を動く物体は、次の三つのうちのどれかをする。</p>
      <ul>
        <li><b>並進</b>: 物体内のどの線も向きを保つので、どの点も同じ速度と加速度をもつ。直線や曲線に沿って動くことがある (観覧車のゴンドラ)。</li>
        <li><b>固定軸まわりの回転</b>: どの点も軸のまわりの円周上を動く (はずみ車、ドア)。</li>
        <li><b>一般平面運動</b>: 両方を同時に行う (転がる車輪、連接棒)。</li>
      </ul>
      <p>半径 ${M.WH.r} m の車輪が、滑らずに ${M.WH.v} m/s で転がるので、${tex.inline(String.raw`\omega = v/r = ${M.W_WH}\text{ rad/s}`)} で回る。その接触点は、その瞬間は静止している。他のすべての点は、車輪が接触点のまわりに回っているかのように動く。中心は ${M.WH.v} m/s、上端は ${g(M.V_TOP)} m/s で車輪の速さの 2 倍、車軸と同じ高さの点は、下向きまたは上向きに 45° の向きに ${g(M.V_SIDE, 2)} m/s である。リム上の一点はサイクロイドを描き、道路に触れるたびに静止する。</p>`,
    cam: cam('open', 20, { az: -3, el: 4 }), lit: 'wVel', look: {}, scene: 'open',
    fig: "上端は 2 倍の速さで動く",
  },
  {
    kicker: '5.1', title: "固定軸まわりの回転", sub: "θ、ω、α と、それらが運ぶ点",
    body: `
      <p class="lede">固定軸まわりに回る物体は、直線上の質点が一つの位置で表されるのと同じように、一つの角 θ で表される。その<b>角速度</b>と<b>角加速度</b>は</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \omega = \frac{d\theta}{dt}, \qquad \alpha = \frac{d\omega}{dt} \\ \alpha\,d\theta = \omega\,d\omega \end{gathered}`)}</div>
      <p>であり、α が一定なら、1 章の式がそのまま使える。${tex.inline(String.raw`\omega = \omega_0 + \alpha t`)}、${tex.inline(String.raw`\theta = \omega_0 t + \tfrac12\alpha t^2`)}、${tex.inline(String.raw`\omega^2 = \omega_0^2 + 2\alpha\theta`)}。</p>
      <p>半径 <i>r</i> の点は円周上を動くので、1 章の法線成分と接線成分でその運動が表される。</p>
      <div class="eq">${tex(String.raw`v = \omega r, \qquad a_t = \alpha r, \qquad a_n = \omega^2 r`)}</div>
      <p>半径 ${M.FW.r} m のはずみ車が、α = ${M.FW.al} rad/s² で静止から始まる。${M.FW.T} s 後には、${tex.inline(String.raw`\omega = ${M.W_FW}\text{ rad/s}`)} で、${tex.inline(String.raw`\theta = \tfrac12(${M.FW.al})(${M.FW.T})^2 = ${M.TH_FW}\text{ rad}`)} 回っていて、1 回転にわずかに届かない。そのリム上の点は ${g(M.VR_FW, 2)} m/s で動き、</p>
      <div class="eq">${tex(String.raw`\begin{gathered} a_t = ${n(M.AT_FW, 2)}, \quad a_n = ${M.W_FW}^2(${M.FW.r}) = ${n(M.AN_FW, 2)} \\ a = \sqrt{a_t^2 + a_n^2} = ${n(M.A_FW, 2)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>そのほとんどが軸に向かう成分である。図ではその後、惰性で回らせて静止させる。ω と <i>t</i> のグラフでは、傾きが α、面積が回った角である。</p>`,
    cam: cam('spin', 23, { az: 2, el: 4, dx: 0.4 }), lit: 'fAcc', look: {}, scene: 'spin',
    fig: "傾き α、面積 θ",
  },
  {
    kicker: '5.2', title: "歯車とベルト", sub: "接する点では同じ速さ",
    body: `
      <p class="lede">噛み合う二つの歯車や、滑らないベルトでつながれた二つのプーリは、一つの速さを共有する。接触点での歯 (またはベルト) は一緒に動く。この一つの事実が、それらの回転を結びつける。</p>
      <div class="eq">${tex(String.raw`v = \omega_A r_A = \omega_B r_B \qquad \frac{\omega_B}{\omega_A} = \frac{r_A}{r_B}`)}</div>
      <p>半径 ${M.GR.rA} m の歯車 A が ${M.GR.wA} rad/s で回り、半径 ${M.GR.rB} m の歯車 B を駆動する。歯が噛み合う点では、両方のリムは ${tex.inline(String.raw`${M.GR.wA}(${M.GR.rA}) = ${g(M.V_PITCH)}\text{ m/s}`)} で動くので、</p>
      <div class="eq">${tex(String.raw`\omega_B = \frac{${g(M.V_PITCH)}}{${M.GR.rB}} = ${g(M.W_B)}\text{ rad/s}`)}</div>
      <p>逆向きである。大きい歯車は ${M.GR.rB / M.GR.rA} 倍遅く回る。歯の数も同じ比 (ここでは 8 対 20) になる。歯は両方のリムで等間隔に並ぶからである。ベルトは、交差させない限り、向きを反転させず保つ。</p>`,
    cam: cam('gears', 18, { az: 2, el: 6 }), lit: 'gV', look: {}, scene: 'gears',
    fig: "リムの速さは同じで、回転は異なる",
  },
  {
    kicker: '5.3', title: "相対速度", sub: "A の速度から求める B の速度",
    body: `
      <p class="lede">物体上の点 A から見ると、他のどの点 B も、距離が一定なので A のまわりの円周上しか動けない。したがって、B の速度は A の速度に A まわりの回転を加えたものである。</p>
      <div class="eq">${tex(String.raw`\mathbf v_B = \mathbf v_A + \boldsymbol\omega\times\mathbf r_{B/A}`)}</div>
      <p>平面では ${tex.inline(String.raw`\omega\,\mathbf k\times(x\,\mathbf i + y\,\mathbf j) = \omega(-y\,\mathbf i + x\,\mathbf j)`)} となり、相対成分は ω に距離を掛けたもので、AB に直交する方向である。</p>
      <p>スライダクランク機構: クランク OA (長さ ${M.SC.r} m) が一定の ${M.SC.w} rad/s で反時計回りに回り、棒 AB (長さ ${M.SC.l} m) が、O を通る線に沿ってスライダ B を駆動する。θ = ${M.SC.deg}° のとき、A はクランクに直交して ${tex.inline(String.raw`\omega r = ${g(Math.hypot(...C.vA))}\text{ m/s}`)} で動き、${tex.inline(String.raw`\mathbf v_A = (${n(C.vA[0], 3)},\ ${n(C.vA[1], 3)})`)}、そして ${tex.inline(String.raw`\mathbf r_{B/A} = (${n(C.rBA[0], 4)},\ ${n(C.rBA[1], 4)})`)} m である。B は <i>x</i> 方向にしか動かない。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf j: \quad 0 &= ${n(C.vA[1], 3)} + ${n(C.rBA[0], 4)}\,\omega_{AB} \\ \mathbf i: \quad v_B &= ${n(C.vA[0], 3)} + ${n(-C.rBA[1], 4)}\,\omega_{AB} \end{aligned}`)}</div>
      <p>よって ${tex.inline(String.raw`\omega_{AB} = ${n(C.wAB, 2)}\text{ rad/s}`)} (時計回り) で ${tex.inline(String.raw`v_B = ${n(C.vB, 2)}\text{ m/s}`)} となり、スライダは O に向かって ${g(-C.vB, 2)} m/s で動く。B の細い矢印は二つの成分を足したものである。グラフは一回転を通した v<sub>B</sub> を示す。クランクと棒が一直線に並ぶ二つの死点でゼロになる。</p>`,
    cam: cam('crank', 19, { az: -2 }), lit: 'cRel', look: {}, scene: 'crank',
    fig: "B の速度を作る二つの項",
  },
  {
    kicker: '5.4', title: "瞬間中心", sub: "いまこの瞬間に物体が回転する中心の点",
    body: `
      <p class="lede">平面運動をしている物体 (並進ではない) には、どの瞬間にも、物体の外にあることもある、速度がゼロの点が一つある。<b>瞬間中心</b> (IC) である。その瞬間は、どの点も物体が IC のまわりに回っているかのように動く。</p>
      <div class="eq">${tex(String.raw`v = \omega\,r_{/IC}`)}</div>
      <p>方向は IC からの線に直角である。IC を見つけるには、二点の速度に垂直な線を引く。それらは IC で交わる。転がる車輪の IC は、冒頭で示したように、その接触点である。</p>
      <p>長さ ${M.LD.L} m のはしごが、上端 A を壁に、下端 B を床に接して滑る。B は ${M.LD.vB} m/s で引き出される。はしごが床と ${M.LD.deg}° の角をなすとき、v<sub>B</sub> に垂直な線は B を通る鉛直線、v<sub>A</sub> に垂直な線は A を通る水平線になるので、IC は B の ${n(M.LD.L * Math.sin(M.LD.deg * Math.PI / 180), 2)} m 上、A から ${n(M.LD.L * Math.cos(M.LD.deg * Math.PI / 180), 2)} m 外側にある。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \omega = \frac{${M.LD.vB}}{${n(M.LD.L * Math.sin(M.LD.deg * Math.PI / 180), 2)}} = ${n(M.W_LD, 2)}\text{ rad/s} \\ v_A = ${n(M.W_LD, 2)}\,(${n(M.LD.L * Math.cos(M.LD.deg * Math.PI / 180), 3)}) = ${n(M.VA_LD, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>下向きである。中点 G は、常に IC から ${M.LD.L / 2} m (隅と作る長方形の対角線の半分) の距離にあるので、${tex.inline(String.raw`v_G = ${n(M.W_LD, 2)}(${M.LD.L / 2}) = ${n(M.VG_LD, 2)}\text{ m/s}`)} となり、G は隅のまわりの円周上を動く。IC ははしごが滑るにつれて動く。それは速度の中心にすぎず、加速度の中心ではない。</p>`,
    cam: cam('ladder', 17, { az: 2, el: 4 }), lit: 'lIC', look: {}, scene: 'ladder',
    fig: "動く点のまわりの回転",
  },
  {
    kicker: '5.5', title: "相対加速度", sub: "A の加速度から求める B の加速度",
    body: `
      <p class="lede">速度の規則を微分すると、加速度の規則が得られる。A から見ると、B は A のまわりの円周上を動くので、その相対加速度には接線成分と法線成分がある。</p>
      <div class="eq">${tex(String.raw`\mathbf a_B = \mathbf a_A + \boldsymbol\alpha\times\mathbf r_{B/A} - \omega^2\,\mathbf r_{B/A}`)}</div>
      <p>まず速度から ω を求める。ω は 2 乗で入る。ここでは IC は役に立たない。IC 自身の加速度がゼロではないからである。</p>
      <p>同じスライダクランク機構で θ = ${M.SC.deg}° のとき。クランクは一定の速さで回るので、A の加速度はすべて O に向かい、${tex.inline(String.raw`\omega^2 r = ${g(Math.hypot(...C.aA))}\text{ m/s}^2`)}: ${tex.inline(String.raw`\mathbf a_A = (${n(C.aA[0], 2)},\ ${n(C.aA[1], 2)})`)}。5.3 ページの ${tex.inline(String.raw`\omega_{AB}^2 = ${n(C.wAB ** 2, 3)}`)} から、法線成分は ${tex.inline(String.raw`-\omega_{AB}^2\,\mathbf r_{B/A} = (${n(-(C.wAB ** 2) * C.rBA[0], 3)},\ ${n(-(C.wAB ** 2) * C.rBA[1], 3)})`)} である。B の加速度は <i>x</i> 方向だけなので、</p>
      <div class="eq">${tex(String.raw`\begin{aligned} 0 &= ${n(C.aA[1], 2)} + ${n(C.rBA[0], 4)}\,\alpha_{AB} + ${n(-(C.wAB ** 2) * C.rBA[1], 3)} \\ a_B &= ${n(C.aA[0], 2)} + ${n(-C.rBA[1], 4)}\,\alpha_{AB} ${n(-(C.wAB ** 2) * C.rBA[0], 3)} \end{aligned}`)}</div>
      <p>よって ${tex.inline(String.raw`\alpha_{AB} = ${n(C.aAB, 2)}\text{ rad/s}^2`)} (反時計回り) と ${tex.inline(String.raw`a_B = ${n(C.aB, 2)}\text{ m/s}^2`)} が得られる。グラフは一回転を通した a<sub>B</sub> を示す。外側の死点で最大の ${tex.inline(String.raw`r\omega^2(1 + r/l)`)} = ${g(-M.crank(0).aB, 2)} m/s² で O に向かい、内側の死点ではより小さい ${g(M.crank(Math.PI).aB, 2)} m/s² である。ピストンエンジンが振動するのは、まさにこの不均一さによる。</p>`,
    cam: cam('crankacc', 19, { az: 2 }), lit: 'xRel', look: {}, scene: 'crankacc',
    fig: "B の加速度を作る三つの項",
  },
  {
    kicker: '5.6', title: "滑らない転がり", sub: "中心の速度と回転の結びつき",
    body: `
      <p class="lede">滑らずに転がる車輪は、進んだ円周の長さごとに一回転するので、その中心の速度と回転は結びついている。</p>
      <div class="eq">${tex(String.raw`v_G = \omega r, \qquad a_G = \alpha r`)}</div>
      <p>接触点の速度はゼロだが、加速度はゼロではない。G から、真下に距離 <i>r</i> にある接触点 C へ、相対加速度の規則を適用する。α の項は後ろ向きに ${tex.inline(String.raw`\alpha r`)} で、${tex.inline(String.raw`a_G`)} をちょうど打ち消し、残るのは</p>
      <div class="eq">${tex(String.raw`a_C = \omega^2 r \quad\text{straight up}`)}</div>
      <p>半径 ${M.RL.r} m の円板が ${M.RL.v} m/s で転がり、${M.RL.a} m/s² で加速している。したがって ω = ${M.W_RL} rad/s、α = ${M.AL_RL} rad/s² である。その接触点は上向きに ${tex.inline(String.raw`${M.W_RL}^2(${M.RL.r}) = ${g(M.A_CONTACT[1])}\text{ m/s}^2`)} で加速する。次の点が降りてくるとき、地面から持ち上げられているのである。上端の点は、前向きに ${tex.inline(String.raw`a_G + \alpha r = ${g(M.A_TOP[0])}`)} m/s²、下向きに ${g(-M.A_TOP[1])} m/s² で、合わせて ${g(Math.hypot(...M.A_TOP), 2)} m/s² である。図で速さが増すにつれて、ω² の項は速さの 2 乗で大きくなるが、a<sub>G</sub> は変わらない。</p>`,
    cam: cam('roll', 20, { az: -2, el: 4 }), lit: 'rContact', look: {}, scene: 'roll',
    fig: "静止していても加速している",
  },
];

const P = (scene, s) => M.phase(scene, s);
const deg = r => ((r * 180 / Math.PI) % 360 + 360) % 360;
const ck = (k, s) => M.crank(M.scTh(P(k, s)));
const lad = s => { const u = P('ladder', s), th = M.ldTh(u), vb = M.ldVB(u); return { th, vb, w: vb / (M.LD.L * Math.sin(th)) }; };

export const PLATES = {
  wWheel: { text: `半径 ${M.WH.r} m の車輪が、滑らずに ${M.WH.v} m/s で転がる。`, facts: () => [['ω', `${M.W_WH} rad/s`]] },
  wVel: { text: "鉛直線上と、車軸と同じ高さにある点の速度。それぞれ ω に、地面の接触点からの距離を掛けたもので、その線に直交する。", facts: () => [['top', `${g(M.V_TOP)} m/s`], ['center', `${M.WH.v} m/s`], ["車軸と同じ高さ", `${g(M.V_SIDE, 2)} m/s`]] },
  wIC: { text: "接触点: この瞬間は静止している。矢印の先を通る破線がここで交わる。", facts: () => [['v', '0']] },
  wCyc: { text: "リム上の一点。その軌跡はサイクロイドで、接地するたびに尖点ができる。", facts: s => [['rolled', `${g(M.whX(P('open', s)), 2)} m`]] },
  fWheel: { text: `固定された車軸にあるはずみ車、半径 ${M.FW.r} m。`, facts: s => { const f = M.fw(M.fwT(P('spin', s))); return [['ω', `${g(f.w, 2)} rad/s`], ['α', `${g(f.al)} rad/s²`], ['θ', `${g(f.th, 2)} rad`]]; } },
  fPoint: { text: "リム上の点。その速度は ωr で、リムに沿う。", facts: s => [['v', `${g(M.fw(M.fwT(P('spin', s))).w * M.FW.r, 2)} m/s`]] },
  fAcc: { text: "リム上の点の加速度: リムに沿って αr、車軸に向かって ω²r。", facts: s => { const f = M.fw(M.fwT(P('spin', s))); return [['aₜ', `${g(f.al * M.FW.r, 2)} m/s²`], ['aₙ', `${g(f.w * f.w * M.FW.r, 2)} m/s²`]]; } },
  fGraph: { text: "ω と t の関係: 3 rad/s² で上がり、一定になり、3 rad/s² で下がる。影の面積が回った角である。", facts: () => [["全行程", `${g(6 * Math.PI, 2)} rad (3 回転)`]] },
  gA: { text: `歯車 A、半径 ${M.GR.rA} m、歯数 8。`, facts: () => [['ω', `${M.GR.wA} rad/s`]] },
  gB: { text: `歯車 B、半径 ${M.GR.rB} m、歯数 20。`, facts: () => [['ω', `${g(M.W_B)} rad/s、逆向き`]] },
  gV: { text: "歯が噛み合う点では、両方のリムは一緒に動く。", facts: () => [['v', `${g(M.V_PITCH)} m/s`]] },
  cCrank: { text: `クランク、${M.SC.r} m、O まわりに一定の ${M.SC.w} rad/s で回る。`, facts: s => [['θ', `${g(deg(M.scTh(P('crank', s))), 0)}°`]] },
  cMain: { text: "A の速度はクランクに直交し、B の速度はガイドに沿う。", facts: s => { const c = ck('crank', s); return [['v_A', `${g(Math.hypot(...c.vA), 2)} m/s`], ['v_B', `${g(c.vB, 2)} m/s`]]; } },
  cRel: { text: "B では: v_A のコピー、次にその先から ω_AB × r_B/A。それらを足すと v_B になる。", facts: s => { const c = ck('crank', s); return [['ω_AB', `${g(c.wAB, 2)} rad/s`]]; } },
  cGraph: { text: "すべてのクランク角に対するスライダの速度。二つの死点でゼロである。", facts: () => [["60° のとき", `${g(C.vB, 2)} m/s`]] },
  lLadder: { text: `長さ ${M.LD.L} m のはしご。その下端が ${M.LD.vB} m/s で引き出され、その後押し戻される。`, facts: s => [['angle', `${g(lad(s).th * 180 / Math.PI, 1)}°`]] },
  lIC: { text: "瞬間中心: A と B の速度に垂直な線の交点。はしごが滑るにつれて動く。", facts: s => [['ω', `${g(lad(s).w, 2)} rad/s`]] },
  lVel: { text: "両端の速度。それぞれ ω に IC からの距離を掛けたもの。", facts: s => { const { th, vb, w } = lad(s); return [['v_B', `${g(vb, 2)} m/s`], ['v_A', `${g(Math.abs(w) * M.LD.L * Math.cos(th), 2)} m/s`]]; } },
  lG: { text: "はしごの中点: 常に隅から L/2 の距離にあるので、円周上を動く。", facts: s => [['v_G', `${g(Math.abs(lad(s).w) * M.LD.L / 2, 2)} m/s`]] },
  xCrank: { text: "5.3 ページのスライダクランク機構。", facts: s => [['θ', `${g(deg(M.scTh(P('crankacc', s))), 0)}°`]] },
  xMain: { text: "A の加速度 (O に向かう) と B の加速度 (ガイドに沿う)。", facts: s => { const c = ck('crankacc', s); return [['a_A', `${g(Math.hypot(...c.aA), 1)} m/s²`], ['a_B', `${g(c.aB, 2)} m/s²`]]; } },
  xRel: { text: "B では: a_A のコピー、次に α_AB × r_B/A、次に −ω_AB² r_B/A。それらを足すと a_B になる。", facts: s => { const c = ck('crankacc', s); return [['α_AB', `${g(c.aAB, 2)} rad/s²`], ['ω_AB²', `${g(c.wAB ** 2, 2)} rad²/s²`]]; } },
  xGraph: { text: "すべてのクランク角に対するスライダの加速度。", facts: () => [["60° のとき", `${g(C.aB, 2)} m/s²`], ["0° のとき", `${g(M.crank(0).aB, 2)} m/s²`]] },
  rDisk: { text: `半径 ${M.RL.r} m の円板が、${M.RL.a} m/s² で加速しながら転がる。`, facts: s => [['v_G', `${g(M.rlV(M.rlT(P('roll', s))), 2)} m/s`], ['α', `${M.AL_RL} rad/s²`]] },
  rAG: { text: "中心の加速度は床に沿い、その速度も床に沿う。", facts: () => [['a_G', `${M.RL.a} m/s²`]] },
  rContact: { text: "接触点: その瞬間は静止しているが、ω²r で真上に加速する。", facts: s => { const v = M.rlV(M.rlT(P('roll', s))); return [['a', `${g(v * v / M.RL.r, 2)} m/s²`]]; } },
  rRim: { text: "上端と、中心と同じ高さの二点。それぞれ a_G + α × r − ω² r。", facts: s => { const v = M.rlV(M.rlT(P('roll', s))); return [['top', `${g(Math.hypot(...M.rollA(Math.PI / 2, v)), 2)} m/s²`]]; } },
};
export const PRACTICE = {};   // the paid questions are in problems/rigidkinematics.mjs
