// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

export const PAGES = [
  {
    kicker: "第3章", title: "仕事とエネルギー", sub: "力が距離にわたってなす作用",
    body: `
      <p class="lede">ΣF = <i>ma</i> は、ある瞬間の加速度を与える。多くの場合、問いは、物体がある場所に着いたときにどれだけ速いか、というだけである。丘のふもとで、ばねが押し終えたときに。ニュートンの法則を経路に沿って積分すると、時間を含まずに直接その答えが得られる。</p>
      <p>法則の接線成分を ${tex.inline(String.raw`F_t = m v\,dv/ds`)} と書き、位置 1 から位置 2 まで積分する。</p>
      <div class="eq">${tex(String.raw`\int_{s_1}^{s_2} F_t\,ds = \tfrac12 m v_2^2 - \tfrac12 m v_1^2`)}</div>
      <p>左辺は力のする<b>仕事</b>で、右辺は<b>運動エネルギー</b> ${tex.inline(String.raw`T = \tfrac12 mv^2`)} の変化である。どちらもスカラーで、ジュール (1 J = 1 N·m) で測るので、分解すべき方向はない。</p>
      <p>質量 ${M.PEN.m} kg、長さ ${M.PEN.L} m の振り子を ${M.PEN.deg}° から放す。下る間に重力は ${g(M.PEN_E, 2)} J の仕事をするので、円弧の形にかかわらず、最下点では ${tex.inline(String.raw`v = \sqrt{2(${n(M.PEN_E, 2)})/${M.PEN.m}} = ${n(M.PEN_V, 2)}\text{ m/s}`)} になる。上るときには、その仕事を返す。棒グラフは、運動エネルギーと位置エネルギーの間でエネルギーが移り、合計は変わらない様子を示す。</p>`,
    cam: cam('open', 19, { az: -4, el: 5, dx: -0.2 }), lit: 'oBars', look: {}, scene: 'open',
    fig: "T と V の入れ替わり",
  },
  {
    kicker: '3.1', title: "力のする仕事", sub: "力 × 運動方向の距離",
    body: `
      <p class="lede">力 <b>F</b> は、その作用点が動くにつれて仕事 ${tex.inline(String.raw`U = \int \mathbf F\cdot d\mathbf r`)} をする。運動に沿う力の成分だけが効く。面上を滑る物体にはたらく垂直抗力のように、運動に直角な力は仕事をしない。</p>
      <ul>
        <li><b>一定の力</b>が、直線運動 Δ<i>s</i> と角 θ をなす場合: ${tex.inline(String.raw`U = F\cos\theta\,\Delta s`)}。${M.CF.deg}° の向きに ${M.CF.F} N で ${M.CF.d} m 引くと、${g(M.U_CF, 1)} J の仕事をする。</li>
        <li><b>重力</b>: ${tex.inline(String.raw`U = -W\,\Delta y`)}、上がるときは負、下りるときは正で、経路にはよらない。</li>
        <li>剛性 <i>k</i> で、自然長からの伸びが <i>s</i> の<b>ばね</b>: つながれた物体に対して ${tex.inline(String.raw`U = -\tfrac12 k(s_2^2 - s_1^2)`)}。</li>
        <li><b>動摩擦力</b>: ${tex.inline(String.raw`U = -\mu_k N\,\Delta s`)}、常に負で、経路の長さによって決まる。</li>
      </ul>
      <p>力と位置のグラフでは、仕事は曲線の下の面積である。ばねの力 <i>ks</i> は直線なので、二つの伸びの間の仕事は台形になる。${M.SPR.k} N/m のばねに逆らって、ブロックを ${M.SPR.s1} m から ${M.SPR.s2} m まで引くと、ばねは</p>
      <div class="eq">${tex(String.raw`U = -\tfrac12(${M.SPR.k})(${M.SPR.s2}^2 - ${M.SPR.s1}^2) = ${n(M.U_SPR, 2)}\text{ J}`)}</div>
      <p>の仕事をブロックにする。ブロックが外へ動くのにばねが引き戻すので、負になる。戻すときには、ばねは +${g(-M.U_SPR)} J の仕事をする。仕事は ½<i>k</i>(Δ<i>s</i>)² ではなく、それなら ${g(0.5 * M.SPR.k * (M.SPR.s2 - M.SPR.s1) ** 2)} J にしかならない。ばねはすでに伸びていたからである。</p>`,
    cam: cam('work', 20, { az: 3, dy: 0.4 }), lit: 'wArea', look: {}, scene: 'work',
    fig: "仕事は F の下の面積",
  },
  {
    kicker: '3.2', title: "仕事とエネルギーの原理", sub: "T₁ + ΣU₁₋₂ = T₂",
    body: `
      <p class="lede">質点にはたらくすべての力の仕事を足し合わせると、運動エネルギーの変化が得られる。</p>
      <div class="eq">${tex(String.raw`T_1 + \sum U_{1\to2} = T_2`)}</div>
      <p>自由物体図を描き、どの力が仕事をするかを決め、経路に沿ってそれらの仕事を足せば、速さが求まる。仕事をしない力 (ここでは垂直抗力、ピンの反力) は式に入らない。</p>
      <p>2 章の斜面を再び取り上げる。質量 ${M.RAMP.m} kg の木箱を、μ<sub>k</sub> = ${M.RAMP.mu} の ${M.RAMP.deg}° の斜面で放し、${M.RAMP.d} m 進んだとき。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} U_W &= mg\sin\theta\,d = ${n(M.U_W, 2)}\text{ J} \\ U_f &= -\mu_k mg\cos\theta\,d = ${n(M.U_F, 2)}\text{ J} \\ T_2 &= ${n(M.U_W, 2)} - ${n(-M.U_F, 2)} = ${n(M.T_END, 2)}\text{ J} \end{aligned}`)}</div>
      <p>よって ${tex.inline(String.raw`v_2 = \sqrt{2T_2/m} = ${n(M.V_END, 2)}\text{ m/s}`)} となり、加速度も時間も求めずに、ΣF = <i>ma</i> で得たのと同じ答えが得られる。棒グラフは、木箱が滑るにつれて、重力の仕事 (正)、摩擦力の仕事 (負、大きさで表示)、それらが残す運動エネルギーを集計する。</p>
      <p>この原理は質点系にも適用できるが、内力の仕事を数えなければならない。たるみのない伸びないひもでつながれた物体では、それらの内力の仕事は対ごとに打ち消し合う。</p>`,
    cam: cam('ramp', 19.5, { az: -3, dx: -0.3 }), lit: 'rBars', look: {}, scene: 'ramp',
    fig: "仕事の集計",
  },
  {
    kicker: '3.3', title: "仕事率と効率", sub: "仕事をする速さ",
    body: `
      <p class="lede"><b>仕事率</b>は、仕事をする割合である。動く質点にはたらく力については、</p>
      <div class="eq">${tex(String.raw`P = \frac{dU}{dt} = \mathbf F\cdot\mathbf v`)}</div>
      <p>単位はワット (1 W = 1 J/s) である。機械は、仕事ではなく、供給できる仕事率で評価される。同じ持ち上げをゆっくり行うなら、小さなモータで足りる。</p>
      <p>巻き上げ機が質量 ${M.HOIST.m} kg を一定の ${M.HOIST.v} m/s で持ち上げる。一定の速さではケーブルの張力は重力に等しいので、荷物に供給される仕事率は</p>
      <div class="eq">${tex(String.raw`\begin{gathered} P_{\text{out}} = Tv = mgv \\ = (${M.HOIST.m})(${M.G})(${M.HOIST.v}) = ${n(M.P_OUT, 0)}\text{ W} \end{gathered}`)}</div>
      <p>どんな機械も、受け取ったものをすべては供給できない。摩擦と電気的な損失が一部を熱に変える。<b>効率</b>は ${tex.inline(String.raw`\varepsilon = P_{\text{out}}/P_{\text{in}}`)} である。効率 ${g(M.HOIST.eff * 100)}% のモータでは ${tex.inline(String.raw`P_{\text{in}} = ${n(M.P_OUT, 0)}/${M.HOIST.eff} = ${n(M.P_IN / 1000, 2)}\text{ kW}`)} となり、${g((M.P_IN - M.P_OUT) / 1000, 2)} kW が失われる。</p>
      <p>同じ式で、車のエンジンの大きさも決まる。${M.CAR.v} m/s で、抗力と転がり抵抗 ${M.CAR.F} N に逆らって走るには、車輪で ${tex.inline(String.raw`Fv = ${n(M.P_CAR / 1000, 0)}\text{ kW}`)} が必要で、約 20 馬力である。抗力は <i>v</i>² で増えるので、巡航に必要な仕事率は <i>v</i>³ で増える。</p>`,
    cam: cam('hoist', 19.5, { az: 3, dx: -0.6 }), lit: 'hBars', look: {}, scene: 'hoist',
    fig: "入力動力、出力動力",
  },
  {
    kicker: '3.4', title: "保存力", sub: "仕事が始点と終点だけで決まる",
    body: `
      <p class="lede">二点の間の重力の仕事は、経路によらず −<i>W</i>Δ<i>y</i> である。ばねの仕事 −½<i>k</i>(<i>s</i>₂² − <i>s</i>₁²) も同様である。このような力は<b>保存力</b>で、それぞれに<b>位置エネルギー</b> <i>V</i> があり、その仕事は ${tex.inline(String.raw`U_{1\to2} = V_1 - V_2`)} となる。</p>
      <div class="eq">${tex(String.raw`V_g = Wy \qquad V_e = \tfrac12 ks^2`)}</div>
      <p>力はポテンシャルの傾きで、下り坂の向きを向く。${tex.inline(String.raw`\mathbf F = -\nabla V`)}。摩擦力と抗力は保存力ではない。その仕事は物体がどれだけ進むかによって決まり、常にエネルギーを奪う。</p>
      <p>摩擦のない二つの軌道が、${M.DROP.h} m の高さの A と、底で ${M.DROP.w} m 離れた B をつなぐ。重力はどちらでも同じ仕事をするので、ボールはどちらを通っても同じ速さで B に着く。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_B = \sqrt{2gh} \\ = \sqrt{2(${M.G})(${M.DROP.h})} = ${n(M.V_DROP, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>しかし同じ時間ではない。直線の軌道は ${g(M.LINE.T, 2)} s かかる。最初に急に下って早く速さをつける曲線の軌道は ${g(M.CYC.T, 2)} s かかる。その形はサイクロイドで、二点間の最速の経路 (最速降下線) である。エネルギーは速さを与え、時間を与えるのは運動方程式だけである。</p>`,
    cam: cam('paths', 16.5, { az: -4 }), lit: 'cSpeed', look: {}, scene: 'paths',
    fig: "同じ落差、同じ速さ、異なる時間",
  },
  {
    kicker: '3.5', title: "力学的エネルギー保存則", sub: "T₁ + V₁ = T₂ + V₂",
    body: `
      <p class="lede">仕事をするすべての力が保存力のときは、その仕事を位置エネルギーとして反対側に移すことができ、残るのは保存則である。</p>
      <div class="eq">${tex(String.raw`T_1 + V_1 = T_2 + V_2`)}</div>
      <p>発射用のばね (<i>k</i> = ${M.LAU.k} N/m) を、質量 ${M.LAU.m} kg のブロックに押しつけて ${M.LAU.x} m 縮め、上向きに曲がる滑らかな軌道に放つ。最初はすべてばねのエネルギーである。</p>
      <div class="eq">${tex(String.raw`V_e = \tfrac12(${M.LAU.k})(${M.LAU.x})^2 = ${n(M.LAU_E, 1)}\text{ J}`)}</div>
      <p>ブロックは ${tex.inline(String.raw`\sqrt{2(${n(M.LAU_E)})/${M.LAU.m}} = ${n(M.LAU_V0, 2)}\text{ m/s}`)} でばねから離れる。軌道を ${M.LAU_Y} m 上ったところでは、${g(M.LAU.m * M.G * M.LAU_Y, 2)} J が重力のエネルギーなので、</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \tfrac12(${M.LAU.m})v^2 = ${n(M.LAU_E)} - ${n(M.LAU.m * M.G * M.LAU_Y, 3)} \\ \Rightarrow\ v = ${n(M.LAU_VY, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>すべての ${g(M.LAU_E)} J が重力のエネルギーになる ${tex.inline(String.raw`h = ${n(M.LAU_E)}/(${M.LAU.m} \cdot ${M.G}) = ${n(M.LAU_H, 2)}\text{ m}`)} まで上り、その後滑り戻って、ばねを最初と同じ長さまで縮める。軌道の形は移動にかかる時間を変えるが、ブロックの到達する高さは変えない。</p>
      <p>摩擦がある場合は ${tex.inline(String.raw`T_1 + V_1 + U_{\text{nc}} = T_2 + V_2`)} と書く。ここで非保存力の仕事 <i>U</i><sub>nc</sub> は負で、熱になるエネルギーである。</p>`,
    cam: cam('launch', 21, { az: 3, dx: 0.8 }), lit: 'lBars', look: {}, scene: 'launch',
    fig: "ばね、重力、運動: 総量は一つ",
  },
  {
    kicker: '3.6', title: "エネルギーと力を合わせて: ループ", sub: "どの高さから出発するか",
    body: `
      <p class="lede">エネルギーから各点での速さが得られ、法線方向の式から、軌道が供給しなければならない力が得られる。二つを合わせると、古典的な問いに答えられる。ボールがループを回りきるには、どの高さから出発しなければならないか。</p>
      <p>半径 <i>R</i> のループの頂点では、軌道が <i>N</i> で下向きに押し、重力が <i>mg</i> で下向きに引く。合わせて <i>mv</i>²/<i>R</i> を供給しなければならない。軌道は押すことしかできないので <i>N</i> ≥ 0 であり、ボールが取りうる最も遅い速さは</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg = \frac{mv_{\text{top}}^2}{R} \\ \Rightarrow\ v_{\text{top}} = \sqrt{gR} = ${n(M.V_TOP, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>で、<i>R</i> = ${M.LOOP.R} m の場合である。放した位置 (静止、高さ <i>h</i>) から頂点 (高さ 2<i>R</i>) までのエネルギーは、</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mgh = mg(2R) + \tfrac12 m(gR) \\ \Rightarrow\ h = 2.5R = ${n(M.H_MIN)}\text{ m} \end{gathered}`)}</div>
      <p>これより低いと、ボールは頂点に達する前に軌道から離れる。最下点では ${g(M.V_BOT, 2)} m/s で、軌道は次の力で上向きに押さなければならない。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} N = mg + \frac{mv^2}{R} \\ = mg + 5mg = 6mg \end{gathered}`)}</div>
      <p>これはボールの重力の 6 倍で、どんなループでも、どんなボールでも同じである。(実際のボールは転がりもし、エネルギーの一部が回転に使われる。6 章でそれを元に戻す。)</p>`,
    cam: cam('loop', 22, { az: -2, dx: -0.4 }), lit: 'pNormal', look: {}, scene: 'loop',
    fig: "ちょうどループを回りきる",
  },
];

const P = (scene, s) => M.phase(scene, s);
const pen = s => M.penTh(P('open', s));
export const PLATES = {
  oPend: { text: `${M.PEN.L} m のひもにつるされた質量 ${M.PEN.m} kg のおもりが、${M.PEN.deg}° から揺れる。`, facts: s => [['angle', `${g(pen(s) * 180 / Math.PI, 1)}°`], ['height', `${g(M.PEN.L * (1 - Math.cos(pen(s))), 2)} m`]] },
  oVel: { text: "振り子のおもりの速度、円弧に沿って。", facts: s => [['v', `${g(Math.sqrt(2 * Math.max(M.penT(pen(s)), 0) / M.PEN.m), 2)} m/s`]] },
  oBars: { text: "運動エネルギー T、位置エネルギー V (最下点でゼロ)、およびその和。", facts: s => [['T', `${g(M.penT(pen(s)), 2)} J`], ['V', `${g(M.penV(pen(s)), 2)} J`], ["T + V", `${g(M.PEN_E, 2)} J`]] },
  wSpring: { text: `剛性 ${M.SPR.k} N/m のばね。その力は ks で、自然長に向かって戻る向き。`, facts: s => [['s', `${g(M.sprS(P('work', s)), 3)} m`], ['F', `${g(M.SPR.k * M.sprS(P('work', s)), 1)} N`]] },
  wBlock: { text: "ブロックを引き出し、滑らかな床の上で戻す。", facts: () => [] },
  wLine: { text: "力と伸び: F = ks。", facts: () => [['slope', `${M.SPR.k} N/m`]] },
  wArea: { text: "s₁ から現在の伸びまでの線の下の面積: ここまでにばねに逆らってなされた仕事。", facts: s => { const sv = Math.max(M.sprS(P('work', s)), M.SPR.s1); return [['area', `${g(0.5 * M.SPR.k * (sv * sv - M.SPR.s1 ** 2), 2)} J`]]; } },
  rCrate: { text: "木箱、その重力、垂直抗力 (仕事をしない)、摩擦力。", facts: s => [['s', `${g(M.rampS(P('ramp', s)), 2)} m`]] },
  rBars: { text: "重力の仕事 (+)、摩擦力の仕事 (−、大きさで描画)、それらが残す運動エネルギー。", facts: s => { const sd = M.rampS(P('ramp', s)), uw = M.U_W * sd / M.RAMP.d, uf = M.U_F * sd / M.RAMP.d; return [['U_W', `${g(uw, 1)} J`], ['U_f', `${g(uf, 1)} J`], ['T', `${g(uw + uf, 1)} J`]]; } },
  hMotor: { text: "モータがドラムを回してケーブルを巻き取る。", facts: () => [['P_in', `${g(M.P_IN / 1000, 2)} kW`], ['ε', `${M.HOIST.eff}`]] },
  hCrate: { text: `質量 ${M.HOIST.m} kg が等速で上がる: 張力は重力に等しい。`, facts: () => [['T', `${g(M.HOIST.m * M.G, 0)} N`], ['v', `${M.HOIST.v} m/s`]] },
  hBars: { text: "入力動力、荷物への動力、その差は熱として失われる。", facts: () => [['P_out', `${g(M.P_OUT / 1000, 2)} kW`], ['lost', `${g((M.P_IN - M.P_OUT) / 1000, 3)} kW`]] },
  cLine: { text: "A から B までの摩擦のない直線の軌道。", facts: () => [['time', `${g(M.LINE.T, 3)} s`]] },
  cCurve: { text: "A から B へのサイクロイド: 最初が急なので、早く速さが増す。", facts: () => [['time', `${g(M.CYC.T, 3)} s`]] },
  cSpeed: { text: `${M.DROP.h} m の落差は、摩擦のないどんな軌道でも、底で √(2gh) を与える。`, facts: () => [['v_B', `${g(M.V_DROP, 2)} m/s`]] },
  lTrack: { text: "滑らかな軌道: 平らで、その後 y = (x − 2.5)²/2.5 で上向きに曲がる。", facts: () => [["到達した頂点", `${g(M.LAU_H, 2)} m`]] },
  lSpring: { text: `${M.LAU.x} m 縮められた ${M.LAU.k} N/m のばね。`, facts: () => [['stored', `${g(M.LAU_E)} J`]] },
  lBlock: { text: `質量 ${M.LAU.m} kg のブロック。`, facts: s => { const [x, y] = M.lauPos(P('launch', s)); return [['height', `${g(y, 2)} m`], ['speed', `${g(M.lauV([x, y]), 2)} m/s`]]; } },
  lBars: { text: "ばねのエネルギー、重力のエネルギー、運動エネルギー。合計は常に同じ 40 J になる。", facts: s => { const [x, y] = M.lauPos(P('launch', s)), Ve = 0.5 * M.LAU.k * Math.max(-x, 0) ** 2, Vg = M.LAU.m * M.G * y; return [['V_e', `${g(Ve, 1)} J`], ['V_g', `${g(Vg, 1)} J`], ['T', `${g(Math.max(M.LAU_E - Ve - Vg, 0), 1)} J`]]; } },
  pTrack: { text: `半径 ${M.LOOP.R} m のループにつながる斜面。`, facts: () => [["最小の出発高さ", `${M.H_MIN} m`]] },
  pBall: { text: "ちょうど 2.5R から静止状態で放されたボール。", facts: s => { const [, y] = M.loopPos(P('loop', s)); return [['height', `${g(y, 2)} m`], ['speed', `${g(M.loopV([0, y]), 2)} m/s`]]; } },
  pNormal: { text: "ループ上: 軌道の押す力と重力。頂点では押す力はゼロ、最下点では 6mg。", facts: () => [["頂点での v", `${g(M.V_TOP, 2)} m/s`], ["最下点での N", `${g(M.N_BOT, 1)} N (1 kg あたり)`]] },
  pBars: { text: "途中の重力のエネルギーと運動エネルギー。", facts: () => [['total', `${g(M.LOOP.m * M.G * M.H_MIN, 2)} J`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/workenergy.mjs
