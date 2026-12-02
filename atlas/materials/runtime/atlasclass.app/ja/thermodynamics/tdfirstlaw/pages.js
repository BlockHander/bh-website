// The chapter, page by page (engineering thermodynamics, chapter 3: energy and the first law for closed systems): text
// on the left, and for the figure on the right the camera, the one lit thing and what is shown. Every number comes
// from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const P = M.PIST, A = M.AIR, [P0, P1, P13] = M.POLY;

export const PAGES = [
  {
    kicker: "第3章", title: "エネルギーと熱力学第1法則", sub: "熱、仕事、閉じた系",
    body: `
      <p class="lede">エネルギーは、生み出すことも消すこともできず、移動し、形を変えるだけです。系について言えば、これは帳簿をつけることにあたります。入ってきたエネルギーから出ていったエネルギーを引いたものが、系の増加分です。これが<b>熱力学第一法則</b>です。</p>
      <p>シリンダーの中で、${f(P.m, 3)} kg の空気が、おもりをのせたピストンの下で ${P.T1} K から ${P.T2} K まで加熱されます。ピストンは圧力を ${P.P} kPa に保ちます。${f(M.Q12, 1)} kJ の熱が入り、そのうち ${f(M.DU12, 1)} kJ は、分子が速くなることで空気の内部エネルギーが増える形で残ります。残りの ${f(M.W12, 1)} kJ は、ピストンを持ち上げる仕事として再び出ていきます。<i>P</i>–<i>V</i> 線図では、この仕事は経路の下の面積です。</p>
      <p>この章では、<b>閉じた系</b>（質量が一定の系）の帳簿を組み立てます。エネルギーの形、境界を横切る二通りの仕方、境界仕事の計算、そして温度変化をエネルギー変化に変える比熱です。</p>`,
    cam: { target: [ST.piston - 0.6, -0.2, 0], az: 4, el: 6, dist: 42 }, lit: 'bars', look: {}, scene: 'piston',
    fig: "熱が入り、仕事が出て、エネルギーが蓄えられる",
  },
  {
    kicker: '3.1', title: "エネルギーの形", sub: "運動エネルギー、位置エネルギー、内部エネルギー",
    body: `
      <p class="lede">系の全エネルギー <i>E</i> には、目に見える部分、つまり系全体の運動と高さによる部分と、見えない部分、つまり分子のエネルギーがあります。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= U + KE + PE \\ &= U + \frac{mV^2}{2} + mgz\end{aligned}`)}</div>
      <p><b>内部エネルギー</b> <i>U</i> は、微視的なあらゆる形の和です。分子の並進、回転、振動（顕熱）、相変化で打ち破られる分子間の力（潜熱）、そして化学結合や核の結合のエネルギーです。単位質量あたりでは <i>e</i> = <i>u</i> + <i>V</i>²/2 + <i>gz</i> です。（この本では、運動エネルギーの項の <i>V</i> は速度、それ以外では体積を表します。どちらかは文脈で分かります。）</p>
      <p><b>例。</b>${f(M.FORM.m, 1)} kg の水に起こる三つの変化を比べます。</p>
      <ul><li>${M.FORM.V} m/s まで加速する：KE = ½(${M.FORM.m})(${M.FORM.V})² = ${f(M.KE * 1000, 0)} J = ${f(M.KE, 2)} kJ</li>
      <li>${M.FORM.z} m 持ち上げる：PE = (${M.FORM.m})(${M.G})(${M.FORM.z}) = ${f(M.PE * 1000, 0)} J = ${f(M.PE, 2)} kJ</li>
      <li>${M.FORM.dT} K 温める：Δ<i>U</i> = <i>mc</i>Δ<i>T</i> = (${M.FORM.m})(${M.C_WATER})(${M.FORM.dT}) = ${f(M.DU_W, 1)} kJ</li></ul>
      <p>レーシングカー並みの ${M.FORM.V} m/s で動いても、水が持つエネルギーは、${f(M.KE_dT, 1)} K 温めたときに加わる分と同じ程度でしかありません。そのため、工学の解析では、運動エネルギーと位置エネルギーの変化は、ふつう無視されます。ノズルやジェットエンジンのように速さが大きい場合は別です（第4章）。</p>`,
    cam: { target: [ST.forms - 2.2, -0.4, 0], az: 0, el: 6, dist: 35 }, lit: 'forms', look: {}, scene: 'forms',
    fig: "三つのエネルギーの大きさ",
  },
  {
    kicker: '3.2', title: "熱と仕事", sub: "閉じた境界をエネルギーが横切る唯一の方法",
    body: `
      <p class="lede">閉じた系では、エネルギーが境界を横切る方法は、ちょうど二つです。<b>熱</b> <i>Q</i> は、温度差のために移るエネルギーです。<b>仕事</b> <i>W</i> は、それ以外のあらゆる移動です。距離にわたって働く力、回る軸、電流などがそうです。</p>
      <p>どちらも<b>境界での現象</b>で、横切っている間だけ存在します。系が持っているのはエネルギーであって、「熱」や「仕事」ではありません。どちらも<b>経路関数</b>でもあります。移動する量は、始めと終わりの状態だけでなく過程によって決まるので、微小量は d<i>Q</i>、d<i>W</i> ではなく δ<i>Q</i>、δ<i>W</i> と書きます。</p>
      <p>ここで使う符号の約束は、多くの工学の教科書と同じです。<i>Q</i> は系に<i>入る</i>とき正、<i>W</i> は系が<i>する</i>とき正です。（物理の授業では、<i>W</i> を系に<i>された</i>仕事とすることがよくありますが、物理としては同じです。）実際には、移動ごとに向きをつけて <i>Q</i><sub>in</sub>、<i>W</i><sub>out</sub> と書き、どちらも正の量として扱うのがいちばん簡単です。</p>
      <p>仕事のよくある形：境界仕事（次のページ）、トルク <i>T</i> で <i>n</i> 回転したときの軸仕事 <i>W</i><sub>sh</sub> = 2π<i>nT</i>、電気仕事 <i>W</i><sub>e</sub> = <i>VI</i>Δ<i>t</i>。タンクの中のヒーターは、系に電気仕事をします。ヒーターが境界の外にあるときにだけ、熱として数えます。</p>
      <p><b>例。</b>空気の入った剛体のタンクに、${M.TANK.heater} kW の電気ヒーターと、${M.TANK.paddle * 1000} W で駆動されるパドルがあります。${M.TANK.t} 分間では、</p>
      <div class="eq">${tex(String.raw`\begin{aligned}W_{e,\text{in}} &= (${M.TANK.heater})(${M.TANK.t * 60}) = ${M.W_ELEC}\ \text{kJ} \\ W_{sh,\text{in}} &= (${M.TANK.paddle})(${M.TANK.t * 60}) = ${M.W_SHAFT}\ \text{kJ}\end{aligned}`)}</div>
      <p>その間に、内部の空気が室温より温かくなるので、壁を通して ${M.TANK.Qout} kJ の熱が漏れ出ます。壁は動かないので、境界仕事はありません。</p>`,
    cam: { target: [ST.tank - 0.6, -0.2, 0], az: 8, el: 8, dist: 30 }, lit: 'works', look: {}, scene: 'tank',
    fig: "境界を横切る熱と仕事",
  },
  {
    kicker: '3.3', title: "境界仕事", sub: "過程の曲線の下の面積",
    body: `
      <p class="lede">気体が圧力 <i>P</i> に逆らってピストンを d<i>V</i> だけ押し出すとき、δ<i>W</i><sub>b</sub> = <i>P</i> d<i>V</i> の仕事をします。準平衡過程全体では、</p>
      <div class="eq">${tex(String.raw`W_b = \int_1^2 P\,dV`)}</div>
      <p>となり、これは <i>P</i>–<i>V</i> 線図上の過程の曲線の下の面積です。膨張（気体がする仕事）では正、圧縮では負になります。同じ二つの状態の間でも、経路が違えば囲む面積が違うので、仕事は経路関数なのです。</p>
      <p>実際の膨張や圧縮の多くは<b>ポリトロープ</b>過程 <i>PV</i><sup><i>n</i></sup> = 一定 に従い、その積分は一度解いておけば済みます。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n = 0:&\quad W_b = P(V_2 - V_1) \\ n = 1:&\quad W_b = P_1V_1\ln\frac{V_2}{V_1} \\ n \ne 1:&\quad W_b = \frac{P_2V_2 - P_1V_1}{1 - n}\end{aligned}`)}</div>
      <p><i>n</i> = 1 は、温度一定の理想気体です（<i>PV</i> = <i>mRT</i>）。</p>
      <p><b>例。</b>${M.BW.P1} kPa、${f(M.BW.V1, 2)} m³ の気体が ${f(M.BW.V2, 2)} m³ まで膨張します。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n = 0:&\quad W_b = (${M.BW.P1})(${f(M.BW.V2 - M.BW.V1, 2)}) \\ &\quad\phantom{W_b} = ${f(P0.W, 1)}\ \text{kJ} \\ n = 1:&\quad W_b = (${M.BW.P1})(${f(M.BW.V1, 2)})\ln 3 \\ &\quad\phantom{W_b} = ${f(P1.W, 1)}\ \text{kJ} \\ n = 1.3:&\quad P_2 = ${M.BW.P1}\,(1/3)^{1.3} \\ &\quad\phantom{P_2} = ${f(P13.P2, 1)}\ \text{kPa} \\ &\quad W_b = \frac{${f(P13.P2 * M.BW.V2, 2)} - ${f(M.BW.P1 * M.BW.V1, 1)}}{1 - 1.3} \\ &\quad\phantom{W_b} = ${f(P13.W, 1)}\ \text{kJ}\end{aligned}`)}</div>
      <p>出発点も最終の体積も同じなら、経路が平らなほど仕事は大きくなります。（kPa·m³ = kJ。）</p>`,
    cam: { target: [ST.bw - 0.3, -0.3, 0], az: 0, el: 4, dist: 24 }, lit: 'bwNow', look: {}, scene: 'bw',
    fig: "三つの経路、三つの面積",
  },
  {
    kicker: '3.4', title: "閉じた系の熱力学第一法則", sub: "Q − W = ΔE",
    body: `
      <p class="lede">境界を横切る正味のエネルギーは、系のエネルギーの変化に等しくなります。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E_\text{in} - E_\text{out} &= \Delta E_\text{system} \\ Q - W &= \Delta U + \Delta KE + \Delta PE\end{aligned}`)}</div>
      <p>ここで <i>Q</i> は入る正味の熱、<i>W</i> は出る正味の仕事です。静止している系では ΔKE = ΔPE = 0 なので、法則は <i>Q</i> − <i>W</i> = Δ<i>U</i> となります。サイクルでは系は始めの状態に戻るので、Δ<i>E</i> = 0 で、<i>Q</i><sub>net</sub> = <i>W</i><sub>net</sub> です。</p>
      <p><b>例 1。</b>前のページのタンク：仕事が ${M.W_ELEC} + ${M.W_SHAFT} kJ 入り、熱が ${M.TANK.Qout} kJ 出るので、Δ<i>U</i> = ${M.W_ELEC} + ${M.W_SHAFT} − ${M.TANK.Qout} = ${M.DU_TANK} kJ です。</p>
      <p><b>例 2。</b>シリンダー：${f(P.m, 3)} kg の空気が、一定の ${P.P} kPa で ${P.T1} K → ${P.T2} K、<i>c</i><sub>v</sub> = ${A.cv} kJ/(kg·K)、<i>R</i> = ${A.R}。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V_1 &= \frac{mRT_1}{P} = ${f(M.V1, 4)}\ \text{m}^3 \\ V_2 &= ${f(M.V2, 4)}\ \text{m}^3 \\ W_b &= P(V_2 - V_1) = ${f(M.W12, 1)}\ \text{kJ} \\ \Delta U &= mc_v\Delta T \\ &= (${P.m})(${A.cv})(${P.T2 - P.T1}) = ${f(M.DU12, 1)}\ \text{kJ} \\ Q &= \Delta U + W_b = ${f(M.Q12, 1)}\ \text{kJ}\end{aligned}`)}</div>
      <p>圧力一定のとき、Δ<i>U</i> + <i>W</i><sub>b</sub> = Δ<i>U</i> + <i>P</i>Δ<i>V</i> = Δ<i>H</i> で、これが<b>エンタルピー</b> <i>H</i> = <i>U</i> + <i>PV</i> の変化です。したがって熱は、<i>m</i>Δ<i>h</i> = <i>mc</i><sub>p</sub>Δ<i>T</i> = (${P.m})(${A.cp})(${P.T2 - P.T1}) = ${f(M.Q12_CP, 1)} kJ となり、一段階で同じ答えが得られます。</p>`,
    cam: { target: [ST.piston - 0.6, -0.2, 0], az: 0, el: 4, dist: 40 }, lit: 'area', look: {}, scene: 'piston',
    fig: "一つの過程の収支表",
  },
  {
    kicker: '3.5', title: "比熱", sub: "c_v、c_p、そして理想気体の u と h",
    body: `
      <p class="lede"><b>比熱</b>とは、1 kg の温度を 1 K 上げるのに必要なエネルギーで、加熱の仕方によって変わります。体積一定では、エネルギーはすべて物質の中に残り、<i>c</i><sub>v</sub> = (∂<i>u</i>/∂<i>T</i>)<sub>v</sub> です。圧力一定では、物質は膨張して仕事もするので、より多く必要になり、<i>c</i><sub>p</sub> = (∂<i>h</i>/∂<i>T</i>)<sub>P</sub> です。</p>
      <p><b>理想気体</b>では、<i>u</i> と <i>h</i> は温度だけで決まり、</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta u &= c_v\,\Delta T, \quad \Delta h = c_p\,\Delta T \\ c_p &= c_v + R, \quad k = \frac{c_p}{c_v}\end{aligned}`)}</div>
      <p>となります（比熱が変化する場合は、平均の温度での比熱を使います）。300 K での値を kJ/(kg·K) で示します。</p>
      <table class="data"><tr><th>気体</th><th><i>R</i></th><th><i>c</i><sub>p</sub></th><th><i>c</i><sub>v</sub></th><th><i>k</i></th></tr>
      ${Object.values(M.GAS).map(g => `<tr><td>${g.name}</td><td>${g.R}</td><td>${g.cp}</td><td>${g.cv}</td><td>${g.k}</td></tr>`).join('')}</table>
      <p>同じ ${f(P.m, 3)} kg の空気を ${P.T1} K から ${P.T2} K まで、どちらの方法でも温めてみましょう。剛体のタンクでは <i>mc</i><sub>v</sub>Δ<i>T</i> = ${f(M.QV, 1)} kJ、シリンダーでは <i>mc</i><sub>p</sub>Δ<i>T</i> = ${f(M.QP, 1)} kJ 必要です。その差の ${f(M.QP - M.QV, 1)} kJ = <i>mR</i>Δ<i>T</i> が境界仕事です。<i>u</i> は <i>T</i> だけで決まるので、どちらも最後の Δ<i>U</i> は同じです。</p>
      <p>単原子分子のヘリウムは、エネルギーを並進運動としてしか蓄えられないので、<i>k</i> は 5/3 です。空気の分子は回転もするので、<i>k</i> は 1.4 です。</p>
      <p><b>液体と固体</b>はほとんど<b>非圧縮性</b>です。<i>c</i><sub>p</sub> = <i>c</i><sub>v</sub> = <i>c</i>、Δ<i>u</i> = <i>c</i>Δ<i>T</i>、Δ<i>h</i> = <i>c</i>Δ<i>T</i> + <i>v</i>Δ<i>P</i> です。水の <i>c</i> は ${M.C_WATER} kJ/(kg·K) です。</p>`,
    cam: { target: [ST.cv - 2.0, -0.3, 0], az: 4, el: 6, dist: 27 }, lit: 'qbars', look: {}, scene: 'cv',
    fig: "体積一定と圧力一定の比較",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const kJ = x => `${f(x, 1)} kJ`;
export const PLATES = {
  air: { text: `${f(P.m, 3)} kg の空気：閉じた系。内部エネルギーは温度だけで決まります。`, facts: s => { const T = M.pistT(s.c); return [['T', `${T.toFixed(0)} K`], ['V', `${f(M.pistV(T), 4)} m³`], ["U − U₁", kJ(M.pistDU(T))]]; } },
  piston: { text: `おもりをのせたピストンが、空気を ${P.P} kPa に保ちます。空気が膨張するとピストンを持ち上げます：仕事が出ていきます。`, facts: () => [['P', `${P.P} kPa`]] },
  heat: { text: "バーナーのほうが空気より高温なので、熱がシリンダーの底を通って入ります（戻るときは、低温なので逆向きです）。", facts: s => [["ここまでの Q", kJ(M.pistQ(M.pistT(s.c)))]] },
  bars: { text: "状態 1 から見た空気の第一法則：入る熱から出る仕事を引いたものが、内部エネルギーの変化です。", facts: s => { const T = M.pistT(s.c); return [['Q', kJ(M.pistQ(T))], ['W', kJ(M.pistW(T))], ["ΔU = Q − W", kJ(M.pistDU(T))]]; } },
  pv: { text: "圧力一定：平らな経路。空気は膨張して温まりながら、状態が右へ進みます。", facts: s => [['P', `${P.P} kPa`], ['V', `${f(M.pistV(M.pistT(s.c)), 4)} m³`]] },
  area: { text: "経路の下の面積が境界仕事で、ここでは P(V − V₁) です。", facts: s => [['W_b', kJ(M.pistW(M.pistT(s.c)))]] },
  kilo: { text: `${M.FORM.V} m/s で動く一キログラムの水。`, facts: () => [['KE', `${f(M.KE, 2)} kJ`]] },
  forms: { text: "質量全体の運動エネルギーと位置エネルギーは、加熱による内部エネルギーの変化に比べるとごくわずかです。", facts: () => [["100 m/s のときの KE", `${f(M.KE, 2)} kJ`], ["100 m 上げたときの PE", `${f(M.PE, 2)} kJ`], ["10 K 分の ΔU", `${f(M.DU_W, 1)} kJ`]] },
  tank: { text: "空気の入った剛体のタンク。壁は動かないので境界仕事はありませんが、軸や電線を通して仕事が入ることはあります。", facts: () => [["10 分間の ΔU", `${M.DU_TANK} kJ`]] },
  paddle: { text: "空気をかき混ぜるパドル：軸仕事が入り、摩擦によって内部エネルギーになります。", facts: () => [['power', `${M.TANK.paddle * 1000} W`], ["10 分間で", `${M.W_SHAFT} kJ`]] },
  heater: { text: "境界の内側にある抵抗ヒーター：境界を横切る電流は、熱ではなく電気仕事です。", facts: () => [['power', `${M.TANK.heater} kW`], ["10 分間で", `${M.W_ELEC} kJ`]] },
  works: { text: "どちらの矢印も、境界を横切って系に入る仕事です。", facts: () => [['electrical', `${M.W_ELEC} kJ`], ['shaft', `${M.W_SHAFT} kJ`]] },
  loss: { text: "壁を通って、より冷たい部屋へ出ていく熱。", facts: () => [['Q_out', `${M.TANK.Qout} kJ`]] },
  ledger: { text: "十分間の、入るエネルギーから出るエネルギーを引いたもの：空気の内部エネルギーの変化。", facts: () => [['in', `${M.W_ELEC + M.W_SHAFT} kJ`], ['out', `${M.TANK.Qout} kJ`], ['ΔU', `${M.DU_TANK} kJ`]] },
  paths: { text: "同じ状態から同じ最終体積までの三つの膨張：n = 0（平ら）、n = 1、n = 1.3（より急）。最終の圧力はそれぞれ異なります。", facts: () => M.POLY.map(p => [`n = ${p.n}`, `W_b = ${f(p.W, 1)} kJ`]) },
  bwNow: { text: "たどっている経路と、ここまでのその下の面積。", facts: s => { const p = M.POLY[M.bwStage(s.c)]; return [['path', p.name], ["ここまでの W_b", kJ(M.bwWork(p, M.bwU(s.c)))], ["W_b の合計", kJ(p.W)]]; } },
  rigid: { text: "剛体のタンクで温められる空気：仕事はないので、熱はすべて内部エネルギーになります。", facts: s => [['Q', kJ(P.m * A.cv * (M.pistT(s.c) - 300))]] },
  free: { text: "自由に動くピストンの下で温められる空気：内部エネルギーの上昇は同じで、さらにピストンを押し上げる仕事が加わります。", facts: s => [['Q', kJ(P.m * A.cp * (M.pistT(s.c) - 300))], ['W', kJ(M.pistW(M.pistT(s.c)))]] },
  piston2: { text: "おもりが圧力を一定に保ちます。", facts: () => [['P', `${P.P} kPa`]] },
  heat2: { text: "それぞれに入る熱。どちらも 300 K から同じ温度まで上げるのに必要な量です。", facts: s => [['T', `${M.pistT(s.c).toFixed(0)} K`]] },
  qbars: { text: "それぞれに必要な熱。等圧の棒は、した仕事 mRΔT の分だけ高くなります。", facts: () => [['Q_v', kJ(M.QV)], ['Q_p', kJ(M.QP)], ["c_p − c_v = R", `${f(A.cp - A.cv, 3)} kJ/(kg·K)`]] },
};
