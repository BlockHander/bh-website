// Chapter 5, page by page: the control volume, and the three conservation laws written for it: mass, momentum
// and energy. Text on the left page; on the right, the camera, the one lit thing and the readout. Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 10 });
const ph = (k, s) => M.phase(k, s);
const T = M.TANK, J = M.JET, N = M.NOZ, P = M.PUMP, TU = M.TURB;
const kW = (w, n = 1) => `${f(w / 1000, n)} kW`;

export const PAGES = [
  {
    kicker: "第5章", title: "検査体積 ", sub: "流れる流体の保存則 ",
    body: `
      <p class="lede">ニュートンの法則は<b>系</b>、つまり決まった物質のかたまりについて書かれています。ところが水はじっとしていません。ポンプ、ノズル、ジェットエンジンでは流体が出入りしていて、技術者が知りたいのは機器にはたらく力や必要な動力です。</p>
      <p>そこで<b>検査体積</b>を描きます。機器を中に含む、空間に固定された領域です。中の水は刻々と入れ替わります。<b>レイノルズの輸送定理</b>は、系についての法則を検査体積についての法則に変換します。流体が運ぶ任意の量 <i>B</i> について、<i>b</i> = 単位質量あたりの <i>B</i> として、</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{dB_\text{sys}}{dt} &= \frac{\partial}{\partial t}\int_\text{CV} \rho\, b\, dV \\ &\quad + \int_\text{CS} \rho\, b\, \mathbf V\cdot\hat{\mathbf n}\, dA\end{aligned}`)}</div>
      <p>系の変化量は、箱の中にたまる変化量に、表面を通って運び出される正味の量を加えたものに等しくなります。図では、赤い水(系)は最初は箱をちょうど満たしています。少し後には、その一部が右の面から出ていき、左の面から新しい水が入ってきています。</p>
      <p><i>B</i> を質量、運動量、エネルギーとすると、この章の3つの式が得られます。</p> `,
    cam: cam('rtt', 1.6, { dy: 0.9, el: 10, az: -16 }), lit: 'system', look: {}, scene: 'rtt',
    fig: "系と検査体積 ",
  },
  {
    kicker: '5.1', title: "質量保存 ", sub: "入るもの、とどまるもの、出るもの ",
    body: `
      <p class="lede"><i>B</i> = 質量のとき、<i>dm</i><sub>sys</sub>/<i>dt</i> = 0 なので、定理は次のことを表します。検査体積の中にたまる質量は、表面を横切るものの分だけ変わります。</p>
      <div class="eq">${tex(String.raw`\frac{d}{dt}\int_\text{CV}\rho\,dV = \sum \dot m_\text{in} - \sum \dot m_\text{out}`)}</div>
      <p>第4章のノズルは定常の場合でした。たまるものがないので、流入 = 流出です。満たされていくタンクは非定常の場合です。検査体積はタンクで、${f(T.Qin * 1000, 0)} L/s が流れ込み、${f(T.Qout * 1000, 0)} L/s が流れ出し、床面積は ${T.A} m² です。</p>
      <div class="eq">${tex(String.raw`A\frac{dh}{dt} = Q_\text{in} - Q_\text{out}`)}</div>
      <div class="eq">${tex(String.raw`\frac{dh}{dt} = \frac{${f(T.Qin, 3)} - ${f(T.Qout, 3)}}{${T.A}} = ${f(M.dhdt() * 100, 1)}\ \text{cm/s}`)}</div>
      <p>${T.T} s で水位は ${f(M.dhdt() * T.T, 2)} m 上がり、${f(T.h0, 1)} から ${f(M.tankH(1), 1)} m になります。数値を入れ替えればタンクは空になり、等しくすれば、いくら流れ通っても水位は変わりません。</p> `,
    cam: cam('tank', 1.15, { dx: 0.05, dy: 0.95, el: 10, az: -16 }), lit: 'tankc', look: {}, scene: 'tank',
    fig: "満たされていくタンク ",
  },
  {
    kicker: '5.2', title: "運動量の式 ", sub: "運動量の流れの変化から力を求める ",
    body: `
      <p class="lede"><i>B</i> = 運動量のとき、ニュートンの第2法則は次のようになります。検査体積の中のものにはたらく力は、運動量が出ていく割合から入ってくる割合を引いたもの(さらに、たまる分の変化があればそれを加えたもの。定常流では0)に等しい。</p>
      <div class="eq">${tex(String.raw`\sum \mathbf F = \sum \dot m\,\mathbf V_\text{out} - \sum \dot m\,\mathbf V_\text{in}`)}</div>
      <p>力には、表面にはたらく圧力と、表面が切る固体の押す力が含まれます。これはベクトルの式なので、1方向ずつ計算します。</p>
      <p>直径 ${f(J.D * 100, 0)} cm、速さ ${J.V} m/s の噴流は、ṁ = ρ<i>AV</i> = ${f(M.jetMdot(), 1)} kg/s を運びます。これが平板に垂直に当たり、横へ広がって、<i>x</i> 方向の速度をまったく持たずに離れます。自由噴流は至るところで大気圧なので、水にはたらく <i>x</i> 方向の力は板からの力だけです。</p>
      <div class="eq">${tex(String.raw`F = \dot m V = \rho A V^2 = ${f(M.plateF(), 0)}\ \text{N}`)}</div>
      <p>力は <i>V</i>² に比例します。図の噴流が 6 から 12 m/s に速くなると、力は ${f(M.plateF(6), 0)} から ${f(M.plateF(12), 0)} N に増えます。</p> `,
    cam: cam('plate', 1.35, { dx: -0.2, dy: 0.9, el: 8, az: -24 }), lit: 'plate', look: {}, scene: 'plate',
    fig: "平板に当たる噴流 ",
  },
  {
    kicker: '5.3', title: "噴流を曲げる ", sub: "羽根とブレード ",
    body: `
      <p class="lede">なめらかに曲がった羽根は、噴流を減速させずに曲げます(摩擦を除けば、大気圧でのベルヌーイの式により速さは保たれます)。変わるのは向きだけですが、それには力が必要です。</p>
      <p>噴流は <i>x</i> に沿って入り、角度 θ で出ていきます。各方向の運動量の式から、羽根にはたらく力が求まります。</p>
      <div class="eq">${tex(String.raw`F_x = \dot m V(1 - \cos\theta)`)}</div>
      <div class="eq">${tex(String.raw`F_y = \dot m V\sin\theta`)}</div>
      ${rows(['θ', 'F_x', 'F_y', 'total'], [60, 90, 180].map(t => [`${t}°`, `${f(M.vaneFx(t), 0)} N`, `${f(M.vaneFy(t), 0)} N`, `${f(M.vaneF(t), 0)} N`]))}
      <p>噴流をまっすぐ後ろへ曲げる(θ = 180°)と、平板の力の2倍になります。運動量は止められるだけでなく、逆向きになるからです。これはすべての水車の羽根の考え方で、ペルトン水車の二又のバケットの考え方でもあります。</p> `,
    cam: cam('vane', 1.3, { dx: -0.2, dy: 0.95, el: 8, az: -14 }), lit: 'vane', look: {}, scene: 'vane',
    fig: "羽根で曲げられる噴流 ",
  },
  {
    kicker: '5.4', title: "動く羽根 ", sub: "噴流から得る動力 ",
    body: `
      <p class="lede">噴流から動力を取り出すには、羽根が動かなければなりません。静止しているものにはたらく力は仕事をしないからです。羽根を、噴流から速さ <i>U</i> で遠ざかる台車に載せ、流れが定常に見える台車の座標系で考えます。</p>
      <p>台車から見ると、水は <i>V</i> − <i>U</i> で近づき、毎秒羽根に当たる量も減って ρ<i>A</i>(<i>V</i> − <i>U</i>) になります。したがって</p>
      <div class="eq">${tex(String.raw`F = \rho A (V - U)^2 (1 - \cos\theta)`)}</div>
      <div class="eq">${tex(String.raw`P = FU`)}</div>
      <p><i>U</i> = 0 では力はあっても動力は0です。<i>U</i> = <i>V</i> では噴流は追いつけません。その間で <i>dP</i>/<i>dU</i> = 0 とすると最適な速さが得られ、<i>U</i> = <i>V</i>/3 = ${f(M.MOV_U, 2)} m/s のとき、${f(M.movF(M.MOV_U), 0)} N、${f(M.movP(M.MOV_U), 0)} W となり、噴流の ${f(M.jetPower(), 0)} W の ${f(M.movP(M.MOV_U) / M.jetPower() * 100, 0)}% です。</p>
      <div class="charts">${chart({ x0: 0, x1: J.V, y0: 0, y1: 1000, xlabel: "U (m/s) ", ylabel: "動力 (W) ", label: "羽根の速さに対する動力:羽根が1枚なら噴流の速さの3分の1で最大、バケットの輪なら2分の1で最大", h: 150,
        series: [{ pts: sample(U => M.movP(U), 0, J.V), tag: [1.2, M.movP(1.2) + 20, "羽根1枚 "] }, { pts: sample(U => M.peltonP(U), 0, J.V), cls: 'trend', tag: [6.8, M.peltonP(6.8) + 40, "水車 "] }],
        marks: [[M.MOV_U, M.movP(M.MOV_U), 'V/3'], [J.V / 2, M.peltonP(J.V / 2), 'V/2', 6, 16]], ticksX: [[0, '0'], [5, '5'], [10, '10']], ticksY: [[500, '500'], [1000, '1000']] })}</div>
      <p><b>ペルトン水車</b>はもっと効率的です。次々とバケットが噴流を受けるので、噴流はすべて受け止められ、ṁ = ρ<i>AV</i> となります。最適な速さは <i>V</i>/2 で、このとき水はバケットから静止して出ていき、${f(M.jetPower(), 0)} W のすべてが取り出されます(摩擦を除く)。</p> `,
    cam: cam('moving', 1.45, { dx: -0.4, dy: 0.8, el: 8, az: -14 }), lit: 'cart', look: {}, scene: 'moving',
    fig: "台車の上の羽根 ",
  },
  {
    kicker: '5.5', title: "管とノズルにはたらく力 ", sub: "圧力も効く ",
    body: `
      <p class="lede">管の先のノズルは水を加速するので、水は前へ押されなければなりません。ノズル内の水のまわりに検査体積をとり、<i>x</i> 方向の力を足し合わせます。入口面の圧力 <i>p</i><sub>1</sub>、ノズルが押す力 <i>F<sub>x</sub></i>、出口での大気圧(ゲージ圧0)です。</p>
      <div class="eq">${tex(String.raw`p_1A_1 + F_x = \dot m\,(V_2 - V_1)`)}</div>
      <p>第4章のノズル(${f(N.D1 * 100, 0)} から ${f(N.D2 * 100, 0)} cm、${f(N.V1, 0)} から ${f(M.nozV2(), 0)} m/s)で、自由噴流までベルヌーイの式を使うと <i>p</i><sub>1</sub> = ½ρ(<i>V</i><sub>2</sub>² − <i>V</i><sub>1</sub>²) = ${f(M.nozP1() / 1000, 2)} kPa です。運動量の変化は ṁ(<i>V</i><sub>2</sub> − <i>V</i><sub>1</sub>) = ${f(M.nozMdot(), 2)} × ${f(M.nozV2() - N.V1, 0)} N、圧力による力は <i>p</i><sub>1</sub><i>A</i><sub>1</sub> = ${big(M.nozP1())} × ${f(M.area(N.D1), 5)} N なので、</p>
      <div class="eq">${tex(String.raw`F_x = ${f(M.nozMdot() * (M.nozV2() - N.V1), 1)} - ${f(M.nozP1() * M.area(N.D1), 1)} = ${f(M.nozFonWater(), 1)}\ \text{N}`)}</div>
      <p>意外なのは符号です。ノズルは水を<i>後ろ向きに</i>押しています。水の後ろの圧力は、水を加速するのに必要な分より大きいのです。その代わり、水はノズルを ${f(M.nozBolts(), 0)} N の力で下流へ押し、フランジのボルトはこれを引張りで支えなければなりません。消防ホースが暴れるのも同じ理由です。</p> `,
    cam: cam('nozzle', 1.45, { dx: -0.3, dy: 1.0, el: 10, az: -16 }), lit: 'bolts', look: {}, scene: 'nozzle',
    fig: "管にボルトで固定されたノズル ",
  },
  {
    kicker: '5.6', title: "エネルギーの式 ", sub: "ポンプと損失水頭 ",
    body: `
      <p class="lede"><i>B</i> = エネルギーのとき、入口1と出口2の間の定常流に対する熱力学の第1法則は、水頭で書くと、ベルヌーイの式に2つの新しい項を加えたものになります。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\frac{p_1}{\gamma} + \frac{V_1^2}{2g} + z_1 + h_p \\ &\quad = \frac{p_2}{\gamma} + \frac{V_2^2}{2g} + z_2 + h_T + h_L\end{aligned}`)}</div>
      <p><i>h<sub>p</sub></i> はポンプが加える水頭、<i>h<sub>T</sub></i> は水車が取る水頭、<i>h<sub>L</sub></i> は摩擦で失われて熱になる水頭(損失水頭)です。<i>h<sub>L</sub></i> は第6章で計算します。</p>
      <p>${P.dz} m 離れた2つの貯水池の間で ${f(P.Q * 1000, 0)} L/s をポンプで送り、摩擦で ${P.hL} m を失うとします。水面から水面までは <i>p</i> = 0、<i>V</i> ≈ 0 なので、</p>
      <div class="eq">${tex(String.raw`h_p = (z_2 - z_1) + h_L = ${M.pumpHead()}\ \text{m}`)}</div>
      <div class="eq">${tex(String.raw`\dot W = \gamma Q h_p = ${f(M.pumpPower() / 1000, 2)}\ \text{kW}`)}</div>
      <p>これが水の受け取る動力です。効率が ${f(P.eta * 100, 0)}% なら、モーターは ${kW(M.pumpShaft(), 1)} を供給しなければなりません。エネルギー線(EGL)がこの収支を示しています。貯水池では水平で、ポンプで <i>h<sub>p</sub></i> だけ跳ね上がり、その後は摩擦が ${P.hL} m を奪うぶん下り坂になります。</p> `,
    cam: cam('pump', 1.75, { dx: 0.1, dy: 1.15, el: 8, az: -12 }), lit: 'pline', look: {}, scene: 'pump',
    fig: "水を高所へ持ち上げるポンプ ",
  },
  {
    kicker: '5.7', title: "水車 ", sub: "落ちる水から動力を取り出す ",
    body: `
      <p class="lede">水車はエネルギーの式を逆向きに使います。水が水頭を手放し、水車がそれを軸仕事に変えます。</p>
      <p>水がダムの貯水池から下の川まで ${TU.dz} m 落下します。流量は ${f(TU.Q, 0)} m³/s で、導水管の摩擦で ${TU.hL} m を失います。水面から水面まで考えると、</p>
      <div class="eq">${tex(String.raw`h_T = (z_1 - z_2) - h_L = ${M.turbHead()}\ \text{m}`)}</div>
      <div class="eq">${tex(String.raw`\dot W = \gamma Q h_T = ${f(M.turbPower() / 1000, 0)}\ \text{kW}`)}</div>
      ${rows(['', 'power'], [["損失がなければ:γQ Δz ", kW(M.turbIdeal(), 0)], ["水車へ:γQ h_T ", kW(M.turbPower(), 0)], [`軸へ (η = ${TU.eta}) `, kW(M.turbShaft(), 0)]])}
      <p>動力は γ<i>Q</i> に水頭をかけたものなので、水力発電所には大量の水か大きな落差が必要です。大河の流れ込み式発電所か、落差の大きい山の発電所です。大型発電所の水車の効率は 90% を超え、あらゆる機械の中でも最高クラスです。</p> `,
    cam: cam('turbine', 1.75, { dx: 0.1, dy: 1.2, el: 8, az: -12 }), lit: 'turb', look: {}, scene: 'turbine',
    fig: "ダム下の水車 ",
  },
];

export const PLATES = {
  cv: { text: "検査体積:空間に固定された箱。水は左の面から入り、右の面から出ます。中身は変わりますが、箱は変わりません。", facts: () => [['length', `${f(M.RTT.cv[1] - M.RTT.cv[0], 1)} m`], ["流入 = 流出 ", "定常流 "]] },
  system: { text: "系:ある瞬間に箱を満たしていた水を、動いていくのに合わせて追ったもの。ニュートンの法則はこれに適用されます。", facts: s => [["出ていった ", `${f(M.rttShift(ph('rtt', s)), 2)} m`], ["まだ箱の中 ", `${f(M.rttInside(ph('rtt', s)) * 100, 0)}%`]] },
  tankc: { text: "検査体積はタンク全体です。中の質量は ρ(Q_in − Q_out) の割合で増えます。", facts: s => { const u = ph('tank', s); return [['t', `${f(M.tankT(u), 0)} s`], ['h', `${f(M.tankH(u), 2)} m`], ['dh/dt', `${f(M.dhdt() * 100, 1)} cm/s`]]; } },
  flows: { text: "水がタンクの表面を横切る2か所。水位に関係するのは、その差だけです。", facts: () => [['Q_in', `${f(T.Qin * 1000, 0)} L/s`], ['Q_out', `${f(T.Qout * 1000, 0)} L/s`], ['net', `${f((T.Qin - T.Qout) * 1000, 0)} L/s 流入 `]] },
  jetp: { text: "自由噴流:内部は大気圧なので、x 方向には圧力による力がはたらきません。噴流は ṁV の運動量を運びます。", facts: s => { const V = M.plateV(ph('plate', s)); return [['V', `${f(V, 1)} m/s`], ["ṁ = ρAV ", `${f(M.RHO * M.jetA() * V, 1)} kg/s`], ['ṁV', `${f(M.plateF(V), 0)} N`]]; } },
  plate: { text: "板は噴流の x 方向の運動量を止めます。板が受ける力は、それが取り除く運動量の流れ ρAV² です。", facts: s => { const V = M.plateV(ph('plate', s)); return [['F', `${f(M.plateF(V), 0)} N`], ["10 m/s のとき ", `${f(M.plateF(), 0)} N`]]; } },
  vjet: { text: "羽根に入る噴流と、羽根から出る噴流:速さは同じで、向きが新しくなります。", facts: () => [['ṁ', `${f(M.jetMdot(), 1)} kg/s`], ['V', `${J.V} m/s`]] },
  vane: { text: "羽根にはたらく力:噴流に沿って ṁV(1 − cos θ)、噴流に垂直に ṁV sin θ で、噴流が来た側へ向かいます。", facts: s => { const t = M.vaneTheta(ph('vane', s)); return [['θ', `${f(t, 0)}°`], ['F_x', `${f(M.vaneFx(t), 0)} N`], ['F_y', `${f(M.vaneFy(t), 0)} N`], ['total', `${f(M.vaneF(t), 0)} N`]]; } },
  mjet: { text: "固定されたノズル。水は台車に対して V − U で当たり、台車から見て V − U で羽根から後ろ向きに出ていきます。", facts: () => [['V', `${J.V} m/s`], ["V − U ", `${f(J.V - M.MOV_U, 2)} m/s`], ["地面から見て出ていく ", `後ろ向き ${f(J.V - 2 * M.MOV_U, 2)} m/s`]] },
  cart: { text: "羽根は水を180°曲げ、F = ρA(V − U)²(1 − cos θ) で前へ押されます。U = V/3 のとき動力 FU が最大です。", facts: () => [['U', `${f(M.MOV_U, 2)} m/s`], ['F', `${f(M.movF(M.MOV_U), 0)} N`], ["P = FU ", `${f(M.movP(M.MOV_U), 0)} W`], ["噴流の動力 ", `${f(M.jetPower(), 0)} W`]] },
  noz: { text: "検査体積はノズル内の水を含みます。圧力が入口で水を押し込み、水は出口からより速く出ていきます。", facts: () => [['p₁', `${f(M.nozP1() / 1000, 2)} kPa`], ['p₁A₁', `${f(M.nozP1() * M.area(N.D1), 1)} N`], ["ṁ(V₂ − V₁) ", `${f(M.nozMdot() * (M.nozV2() - N.V1), 1)} N`]] },
  bolts: { text: "水はノズルを下流へ押し、6本のボルトが引張りでそれを支えます。", facts: () => [["ノズルにはたらく力 ", `${f(M.nozBolts(), 1)} N`], ["ボルト1本あたり ", `${f(M.nozBolts() / 6, 1)} N`]] },
  res: { text: "どちらの水面も大気圧で、ほとんど静止しているので、水頭は高さそのものです。", facts: () => [["Δz ", `${P.dz} m`], ['Q', `${f(P.Q * 1000, 0)} L/s`]] },
  pumpu: { text: "インペラが回って水を外側へ飛ばし、圧力を高めます。その分が h_p m の水頭です。", facts: () => [['h_p', `${M.pumpHead()} m`], ["水へ ", kW(M.pumpPower(), 2)], [`軸 (η = ${P.eta}) `, kW(M.pumpShaft(), 2)]] },
  pline: { text: "EGL:下の貯水池では水平、ポンプで h_p だけ上がり、管に沿って h_L だけ下って上の貯水池の水面に至ります。", facts: () => [['h_p', `${M.pumpHead()} m`], ['h_L', `${P.hL} m`], ["Δz ", `${P.dz} m`]] },
  dam: { text: `貯水池の水面と放水路の水面は ${TU.dz} m 離れており、どちらも大気圧です。`, facts: () => [["Δz ", `${TU.dz} m`], ['Q', `${f(TU.Q, 0)} m³/s`]] },
  turb: { text: "ランナーは水が通過するときに回転し、上の発電機を駆動します。水は h_T だけ水頭を失って出ていきます。", facts: () => [['h_T', `${M.turbHead()} m`], ["タービンへ", kW(M.turbPower(), 0)], [`軸へ (η = ${TU.eta}) `, kW(M.turbShaft(), 0)]] },
  tline: { text: "EGL は導水管で h_L だけ下り、水車で h_T だけ落ちて、放水路の水面に至ります。", facts: () => [['h_L', `${TU.hL} m`], ['h_T', `${M.turbHead()} m`]] },
};
