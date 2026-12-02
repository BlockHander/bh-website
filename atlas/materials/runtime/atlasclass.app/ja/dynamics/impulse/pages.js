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
    kicker: "第4章", title: "力積と運動量", sub: "力が時間にわたってなす作用",
    body: `
      <p class="lede">第 3 章では、ニュートンの法則を経路に沿って積分して、仕事とエネルギーを得た。これを時間で積分すると、力学のもう一つの大きな収支の規則が得られる。力の<b>力積</b>は、その力がはたらく物体の<b>運動量</b>を変える。</p>
      <div class="eq">${tex(String.raw`\int_{t_1}^{t_2}\mathbf F\,dt = m\mathbf v_2 - m\mathbf v_1`)}</div>
      <p>力が非常に大きく、しかも非常に短い時間だけはたらき、瞬間ごとには測れないときに、自然に使える道具である。バットが、${M.BAT.u} m/s で飛んでくる質量 ${M.BAT.m} kg の野球ボールをとらえ、${M.BAT.v} m/s で打ち返す。外向きを正にとると、力積は</p>
      <div class="eq">${tex(String.raw`\begin{gathered} J = m(v_2 - v_1) \\ = ${M.BAT.m}\,(${M.BAT.v} - (-${M.BAT.u})) = ${n(M.J_BAT, 2)}\text{ N}\cdot\text{s} \end{gathered}`)}</div>
      <p>約 ${M.BAT.tau * 1000} ms の接触時間では、平均の力は ${tex.inline(String.raw`J/\Delta t \approx ${n(M.F_AVG / 1000, 1)}\text{ kN}`)} で、小型車の重さに近い。実際の力は増減する。ここでは同じ面積をもつ滑らかなパルスとして描いてあり、ピークは ${n(M.F_PK / 1000, 1)} kN 付近になる。ボールにとって重要なのは面積だけである。</p>`,
    cam: cam('open', 19, { az: -3, el: 4 }), lit: 'bPulse', look: {}, scene: 'open',
    fig: "パルスの下の面積",
  },
  {
    kicker: '4.1', title: "線形の力積と運動量", sub: "mv₁ + Σ∫F dt = mv₂",
    body: `
      <p class="lede">質点の<b>線運動量</b>は ${tex.inline(String.raw`\mathbf L = m\mathbf v`)} で、速度と同じ向きのベクトルであり、単位は kg·m/s (N·s と同じ) である。ΣF = <i>m</i> d<b>v</b>/d<i>t</i> と書いて積分すると、</p>
      <div class="eq">${tex(String.raw`m\mathbf v_1 + \sum\int_{t_1}^{t_2}\mathbf F\,dt = m\mathbf v_2`)}</div>
      <p>これはベクトル方程式なので、各方向ごとに成り立つ。力が位置の関数として与えられるときに仕事とエネルギーが適しているように、力が<b>時間</b>の関数として与えられるときに適した道具である。</p>
      <p>質量 ${M.CR.m} kg の木箱が、μ = ${M.CR.mu} の床の上で静止している。押す力 ${tex.inline(String.raw`P = ${M.CR.k}t`)} N が ${M.CR.T} s の間はたらく。摩擦力は最大 ${tex.inline(String.raw`\mu mg = ${n(M.F_FR, 2)}\text{ N}`)} まで耐えられるので、木箱は ${tex.inline(String.raw`t_0 = ${n(M.F_FR, 2)}/${M.CR.k} = ${n(M.T0, 3)}\text{ s}`)} になってはじめて滑りだす。それ以降、水平方向では次のようになる。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${M.CR.m}\,v_2 &= \int_{t_0}^{4} ${M.CR.k}t\,dt - ${n(M.F_FR, 2)}\,(4 - t_0) \\ v_2 &= ${n(M.V_CR, 1)}\text{ m/s} \end{aligned}`)}</div>
      <p>押す力だけでは ${tex.inline(String.raw`\int_0^4 ${M.CR.k}t\,dt = ${M.J_P}\text{ N}\cdot\text{s}`)} が与えられるが、<i>t</i><sub>0</sub> より前の部分は静止摩擦と釣り合うだけで、その後は摩擦力がその分を受け持つ。グラフでは、木箱の運動量は押す力と摩擦力の間の面積である。</p>`,
    cam: cam('crate', 21.5, { az: 2 }), lit: 'kImp', look: {}, scene: 'crate',
    fig: "運動量は P と f の間の面積",
  },
  {
    kicker: '4.2', title: "線運動量保存則", sub: "外力の力積がゼロのとき",
    body: `
      <p class="lede">二つの物体が互いに押し合うとき、その力は大きさが等しく向きが反対で、同じ時間だけはたらくので、力積は打ち消し合う。ある方向に、その対の外からの力積がなければ、その方向の運動量の合計は変わらない。</p>
      <div class="eq">${tex(String.raw`\sum m\mathbf v_1 = \sum m\mathbf v_2`)}</div>
      <p>水平な地面での重力と垂直抗力は鉛直なので、水平方向の運動量は保存される。小さく、短い衝突の間だけはたらく力 (ここでは転がり抵抗) の力積も無視できる。</p>
      <p>${M.CPL.u1} m/s で転がる質量 ${M.CPL.m1} kg の貨車が、静止している質量 ${M.CPL.m2} kg の貨車に衝突し、連結される。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} ${M.CPL.m1}(${M.CPL.u1}) + 0 = (${M.CPL.m1} + ${M.CPL.m2})\,v \\ v = ${n(M.V_CPL, 3)}\text{ m/s} \end{gathered}`)}</div>
      <p>運動量は保存されるが、エネルギーは保存されない。運動エネルギーは ${g(M.KE1 / 1000, 1)} kJ から ${g(M.KE2 / 1000, 2)} kJ に減り、${g(M.KE_LOST, 0)} J (${g(M.KE_LOST / M.KE1 * 100, 0)}%) が連結器、音、熱に変わる。ここでは仕事とエネルギーでは答えが出ない。連結力のする仕事が誰にも分からないからである。運動量ならそれは不要である。</p>`,
    cam: cam('couple', 24, { az: -2, dx: 0.6, dy: -0.4 }), lit: 'uBars', look: {}, scene: 'couple',
    fig: "総量は変わらない",
  },
  {
    kicker: '4.3', title: "衝突", sub: "反発係数",
    body: `
      <p class="lede"><b>中心衝突</b>では、二つの物体は重心を結ぶ線に沿って動く。衝突の間も運動量は保存されるが、それは未知の衝突後の速さ二つに対して式が一つしかない。もう一つの式は、接触がどれだけ弾むかから得られる。</p>
      <p><b>反発係数</b>は、離れていく速さを近づく速さと比べたものである。</p>
      <div class="eq">${tex(String.raw`e = \frac{v'_B - v'_A}{u_A - u_B}`)}</div>
      <p>材料と衝突速度によって決まり、1 (完全<b>弾性</b>: エネルギーを失わない) から 0 (完全<b>塑性</b>: 貨車のように一体になる) までの値をとる。</p>
      <p>球 A (質量 ${M.CI.mA} kg、速さ ${M.CI.uA} m/s) が、静止している球 B (質量 ${M.CI.mB} kg) に e = ${M.CI.e} で衝突する。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${M.CI.mA}(${M.CI.uA}) + 0 &= ${M.CI.mA}\,v'_A + ${M.CI.mB}\,v'_B \\ v'_B - v'_A &= ${M.CI.e}\,(${M.CI.uA}) = ${M.CI.e * M.CI.uA} \end{aligned}`)}</div>
      <p>よって ${tex.inline(String.raw`v'_A = ${g(M.CI_OUT.v1)}`)}、${tex.inline(String.raw`v'_B = ${g(M.CI_OUT.v2)}\text{ m/s}`)} となり、A はぴたりと止まる。運動エネルギーは ${g(M.CI_KE[0])} J から ${g(M.CI_KE[1])} J に減る。e = 1 なら A は ${g(-M.CI_EL.v1)} m/s で跳ね返り、B は ${g(M.CI_EL.v2)} で離れていく。e = 0 なら両方とも ${g(M.CI_PL.v1)} で進む。グラフはその間のすべての場合を示す。</p>`,
    cam: cam('central', 20, { az: 2, dy: 0.3 }), lit: 'eGraph', look: {}, scene: 'central',
    fig: "e で決まる跳ね返り",
  },
  {
    kicker: '4.4', title: "斜め衝突", sub: "衝突線方向と、それに直交する方向",
    body: `
      <p class="lede">速度が中心を結ぶ線の方向にないときは、それぞれを<b>衝突線</b> <i>n</i> (接触時に両方の中心を通る線) に沿う成分と、それに直交する成分 <i>t</i> に分ける。</p>
      <ul>
        <li><b>n 方向</b>では衝突がはたらく。対としての運動量が保存され、反発の規則が、中心衝突と同じように成り立つ。</li>
        <li><b>t 方向</b>では、滑らかな面は <i>n</i> に沿ってしか押さないので、各物体自身の運動量と速度は変わらない。</li>
      </ul>
      <p>質量の等しい滑らかな二つの円板がある。A が ${M.OB.u} m/s で動いて静止している B に衝突する。衝突線は A の経路から ${M.OB.deg}° の向きで、e = ${M.OB.e} である。A の速度は、<i>n</i> 方向に ${tex.inline(String.raw`${M.OB.u}\cos ${M.OB.deg}° = ${n(M.UN, 2)}`)}、それに直交する方向に ${tex.inline(String.raw`${M.OB.u}\sin ${M.OB.deg}° = ${n(M.UT, 2)}`)} をもつ。質量が等しいので、<i>n</i> 方向では次のようになる。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v'_{An} + v'_{Bn} = ${n(M.UN, 2)} \\ v'_{Bn} - v'_{An} = ${M.OB.e}\,(${n(M.UN, 2)}) \\ v'_{An} = ${n(M.VAN, 3)}, \quad v'_{Bn} = ${n(M.VBN, 3)}\text{ m/s} \end{gathered}`)}</div>
      <p>B は <i>n</i> 方向に ${g(M.VB_OB, 2)} m/s で離れていく。A は線に直交する方向の ${n(M.UT, 2)} m/s をそのまま保つので、${tex.inline(String.raw`\sqrt{${n(M.VAN, 3)}^2 + ${n(M.UT, 2)}^2} = ${n(M.VA_OB, 2)}\text{ m/s}`)} で離れ、B から逸れる向きに振れる。(e = 1 なら、ビリヤードをする人が知っているように、二つはちょうど直角に離れていく。)</p>`,
    cam: cam('oblique', 19, { el: 6 }), lit: 'qComp', look: {}, scene: 'oblique',
    fig: "二つの成分、二つの法則",
  },
  {
    kicker: '4.5', title: "角運動量", sub: "運動量のモーメント",
    body: `
      <p class="lede">点 O まわりの質点の<b>角運動量</b>は、その線運動量の O まわりのモーメントである。</p>
      <div class="eq">${tex(String.raw`\mathbf H_O = \mathbf r\times m\mathbf v, \qquad \sum\mathbf M_O = \dot{\mathbf H}_O`)}</div>
      <p>平面内では、その大きさは <i>m v d</i> で、<i>d</i> は O から速度の作用線までの垂直距離であり、単位は kg·m²/s である。時間で積分すると、モーメントの角力積がこれを変える。したがって、力が O まわりに<b>モーメントをもたない</b>なら、H<sub>O</sub> は保存される。</p>
      <p>質量 ${M.ST.m} kg のボールが、滑らかな机の上で半径 ${M.ST.r1} m、速さ ${M.ST.v1} m/s の円を描いて滑り、穴を通したひもで支えられている。ひもを、半径が ${M.ST.r2} m になるまで下に引く。ひもの引く力は常に穴に向かうので、穴まわりのモーメントをもたない。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} m r_1 v_1 = m r_2 v_2 \\ v_2 = \frac{${M.ST.r1}\,(${M.ST.v1})}{${M.ST.r2}} = ${g(M.V2_ST)}\text{ m/s} \end{gathered}`)}</div>
      <p>半径を半分にすると速さは 2 倍になり、一周の時間は 4 分の 1 になる。エネルギーは保存されない。ひもを引く手が ${tex.inline(String.raw`\tfrac12(${M.ST.m})(${g(M.V2_ST)}^2 - ${M.ST.v1}^2) = ${n(M.W_ST, 2)}\text{ J}`)} の仕事をする。惑星も同じように太陽まわりの角運動量を一定に保つ。これがケプラーの第 2 法則である。</p>`,
    cam: cam('string', 15, { el: 8 }), lit: 'sVel', look: {}, scene: 'string',
    fig: "引き寄せると速くなる",
  },
  {
    kicker: '4.6', title: "質量が変化する系", sub: "ロケットの方程式",
    body: `
      <p class="lede">ロケットは排気を押し、排気はロケットを押し返す。短い時間 d<i>t</i> の間に、ロケットに対する相対速さ <i>u</i> で質量 d<i>m</i> を噴き出す。外力がないとき、ロケットと排気を合わせた運動量から次の式が得られる。</p>
      <div class="eq">${tex(String.raw`m\,\frac{dv}{dt} = \dot m_e\,u`)}</div>
      <p>ここで ${tex.inline(String.raw`\dot m_e`)} は排気が出ていく割合である。右辺が<b>推力</b>で、ロケットの外から何も供給されないのに、力のようにはたらく。${tex.inline(String.raw`\dot m_e = -dm/dt`)} なので、変数を分離して、全質量 <i>m</i><sub>0</sub> から燃焼終了時の質量 <i>m</i><sub>f</sub> まで積分すると、</p>
      <div class="eq">${tex(String.raw`\Delta v = u\ln\frac{m_0}{m_f}`)}</div>
      <p>排気速度が ${M.RK.u} m/s で、出発時の質量の 4 分の 3 が燃料 (質量比 ${M.RK.ratio}) のとき、${tex.inline(String.raw`\Delta v = ${M.RK.u}\ln ${M.RK.ratio} = ${n(M.DV_RK, 0)}\text{ m/s}`)} となる。重力も抗力もない宇宙空間での値である。対数が宇宙飛行の難所である。速さを <i>u</i> だけ増やすたびに、質量比をさらに <i>e</i> ≈ 2.72 倍にしなければならず、そのためロケットは空になった段を切り離す。ロケットは自分の排気より速くなれる。ここでは、出発時の質量の ${g((1 - Math.exp(-1)) * 100, 0)}% がなくなった時点で ${M.RK.u} m/s を超える。</p>`,
    cam: cam('rocket', 20, { el: 3, dy: 0.3 }), lit: 'tCurve', look: {}, scene: 'rocket',
    fig: "対数で表される速さ",
  },
];

const P = (scene, s) => M.phase(scene, s);
const bt = s => M.batT(P('open', s));
const ct = s => (P('couple', s) - M.TC) * 3.2;
const it = s => P('central', s) - 0.45;
const it4 = s => P('oblique', s) - 0.42;

export const PLATES = {
  bBat: { text: "バットはここでは固定してある。力積によって運動が変わるのはボールである。", facts: () => [['contact', `${M.BAT.tau * 1000} ms`]] },
  bBall: { text: `質量 ${M.BAT.m} kg の野球ボール。`, facts: s => [['v', `${g(M.batV(bt(s)), 1)} m/s`], ['mv', `${g(M.BAT.m * M.batV(bt(s)), 2)} kg·m/s`]] },
  bPulse: { text: "ボールにはたらくバットの力と時間の関係。その下の面積が力積である。", facts: s => [["現在の F", `${g(M.batF(bt(s)) / 1000, 1)} kN`], ["ここまでの面積", `${g(M.batJ(bt(s)), 2)} N·s`], ['average', `${g(M.F_AVG / 1000, 2)} kN`]] },
  bVel: { text: "ボールの速度。面積が増えるにつれて J/m ずつ増える。", facts: () => [["Δv", `${M.BAT.u + M.BAT.v} m/s`]] },
  kCrate: { text: `μ = ${M.CR.mu} の床の上の質量 ${M.CR.m} kg の木箱。`, facts: s => [['t', `${g(M.crT(P('crate', s)), 2)} s`], ['v', `${g(M.crV(M.crT(P('crate', s))), 2)} m/s`]] },
  kPush: { text: "1 秒ごとに 100 N ずつ増える押す力。", facts: s => [['P', `${g(M.CR.k * M.crT(P('crate', s)), 0)} N`]] },
  kFric: { text: "摩擦力: μmg に達するまで押す力と等しく、木箱が滑りだすと μmg で一定になる。", facts: () => [['μmg', `${g(M.F_FR, 2)} N`], ["から滑る", `${g(M.T0, 3)} s`]] },
  kImp: { text: "押す力と摩擦力の間の面積: 正味の力積で、木箱の運動量に等しい。", facts: s => { const t = M.crT(P('crate', s)); return [['area', `${g(M.CR.m * M.crV(t), 1)} N·s`]]; } },
  uCar1: { text: `質量 ${M.CPL.m1} kg の貨車。`, facts: s => [['v', `${g(ct(s) < 0 ? M.CPL.u1 : M.V_CPL, 3)} m/s`]] },
  uCar2: { text: `質量 ${M.CPL.m2} kg の貨車。衝突されるまで静止している。`, facts: s => [['v', `${g(ct(s) < 0 ? 0 : M.V_CPL, 3)} m/s`]] },
  uBars: { text: "各貨車の運動量と合計。連結によって運動量は一方の貨車からもう一方へ移るが、合計は変わらない。", facts: () => [['total', `${M.CPL.m1 * M.CPL.u1} kg·m/s`]] },
  uKE: { text: "衝突前後の運動エネルギー: 連結では保存されない。", facts: () => [['before', `${g(M.KE1, 0)} J`], ['after', `${g(M.KE2, 0)} J`]] },
  eA: { text: `球 A、質量 ${M.CI.mA} kg。`, facts: s => [['v', `${g(it(s) < 0 ? M.CI.uA : M.CI_OUT.v1, 2)} m/s`]] },
  eB: { text: `球 B、質量 ${M.CI.mB} kg。`, facts: s => [['v', `${g(it(s) < 0 ? 0 : M.CI_OUT.v2, 2)} m/s`]] },
  eGraph: { text: "e が 0 (塑性) から 1 (弾性) までのすべての場合の、衝突後の両方の速さ。点は e = 0.5 を示す。", facts: () => [["e = 0", `${g(M.CI_PL.v1)}, ${g(M.CI_PL.v2)} m/s`], ["e = 1", `${g(M.CI_EL.v1)}, ${g(M.CI_EL.v2)} m/s`]] },
  qLine: { text: "衝突線 n: 接触時に両方の中心を通る。接触力はこれに沿ってのみはたらく。", facts: () => [["A の経路とのなす角", `${M.OB.deg}°`]] },
  qA: { text: "円板 A: その t 成分は変わらず、n 成分は衝突で減る。", facts: s => [['speed', `${g(it4(s) < 0 ? M.OB.u : M.VA_OB, 3)} m/s`]] },
  qB: { text: "円板 B は n 方向に離れていく。n 方向の力しか受けなかったからである。", facts: s => [['speed', `${g(it4(s) < 0 ? 0 : M.VB_OB, 3)} m/s`]] },
  qComp: { text: "衝突線に沿う成分と直交する成分に分けた A の速度。", facts: s => it4(s) < 0 ? [['n', `${g(M.UN, 2)} m/s`], ['t', `${g(M.UT, 2)} m/s`]] : [['n', `${g(M.VAN, 3)} m/s`], ['t', `${g(M.UT, 2)} m/s`]] },
  sHole: { text: "穴 O。ひもは穴に向かって引くので、ひもは穴まわりにモーメントをもたない。", facts: () => [['H_O', `${g(M.H_ST, 2)} kg·m²/s`]] },
  sBall: { text: `滑らかな机の上を滑る質量 ${M.ST.m} kg のボール。`, facts: s => { const r = M.stR(P('string', s)); return [['r', `${g(r, 3)} m`], ["m r v", `${g(M.H_ST, 2)} kg·m²/s`]]; } },
  sVel: { text: "速度は、ここでは常にひもに直交する。r v は一定なので、r が小さくなると v は大きくなる。", facts: s => { const r = M.stR(P('string', s)); return [['v', `${g(M.H_ST / (M.ST.m * r), 2)} m/s`]]; } },
  sPull: { text: "ひもの張力、穴に向かって mv²/r。ひもを引き込むときに仕事をする。", facts: s => { const r = M.stR(P('string', s)), v = M.H_ST / (M.ST.m * r); return [['T', `${g(M.ST.m * v * v / r, 2)} N`]]; } },
  tRocket: { text: `排気がロケットに対して ${M.RK.u} m/s で出ていくロケット。出発時の質量の 4 分の 3 が燃料である。`, facts: s => [["残りの質量", `${g(M.rkM(M.rkF(P('rocket', s))) * 100, 0)}%`]] },
  tThrust: { text: "推力: 排気が出ていく割合に、その相対速さを掛けたもの。", facts: () => [['u', `${M.RK.u} m/s`]] },
  tCurve: { text: "燃焼した燃料と速さの関係: v = u ln(m₀/m)。ロケットが軽くなるほど速く増える。", facts: s => [['v', `${g(M.rkV(M.rkF(P('rocket', s))), 0)} m/s`], ["燃焼終了時", `${g(M.DV_RK, 0)} m/s`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/impulse.mjs
