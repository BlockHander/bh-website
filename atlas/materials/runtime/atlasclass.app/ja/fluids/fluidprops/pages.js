// Chapter 1, page by page: what a fluid is and the properties that describe one. Text and charts on the left page;
// on the right, the camera, the one lit thing and which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, sci, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 3.0 });
const flat = (k, dist, dy = 1.7) => ({ target: [SPOT[k], dy, 0], az: 0, el: 3, dist: dist * 3.0 });
const C = M.COUETTE, W20 = M.muWater(20), A20 = M.muAir(20);
const ph = (k, s) => M.phase(k, s);

export const PAGES = [
  {
    kicker: "第1章", title: "流体の性質 ", sub: "流体を流体たらしめるもの ",
    body: `
      <p class="lede">ゲルのブロックの上面を横に押すと、ある角度まで傾いて止まります。同じように水の層を押すと、止まりません。押している限り変形し続けます。これが定義です。<b>流体</b>とは、どんなに小さくてもせん断応力を受けると連続的に変形する物質です。</p>
      <p>液体も気体も流体です。液体は体積を保ち、自由表面をつくります。気体は広がって容器を満たします。どちらも、じっとしたままではせん断に抵抗できません。そのため、静止した流体の中にはせん断応力がまったくなく、あるのは圧力だけです。</p>
      <p>流体力学では、流体を<b>連続体</b>として扱います。流体は分子でできていますが、密度、圧力、速度のなめらかな場がすべての点で定義されているものとみなします。空気 1 立方マイクロメートルには約 2.5 × 10<sup>7</sup> 個の分子があるので、技術者が気にするどんなスケールでも、平均は安定しています。</p>
      <p>この章は流体のデータシートです。どれだけ重いか(密度)、どれだけせん断されにくいか(粘性)、どれだけ圧縮されにくいか(体積弾性率)、表面がどう引っ張るか(表面張力)、いつ沸騰するか(蒸気圧)を扱います。</p> `,
    cam: cam('shear', 3.4, { dy: 0.25, el: 12 }), lit: 'fluid', look: {}, scene: 'shear',
    fig: "固体と流体への同じせん断 ",
  },
  {
    kicker: '1.1', title: "密度と比重量 ", sub: "体積あたりの質量と重さ ",
    body: `
      <p class="lede">流体の<b>密度</b>は体積あたりの質量で、ρ = <i>m</i>/<i>V</i> です。<b>比重量</b>は体積あたりの重さ、<b>比重</b>は 4 °C の水の密度との比較です。</p>
      <div class="eq">${tex(String.raw`\gamma = \rho g \qquad SG = \frac{\rho}{\rho_{\text{water, 4 °C}}}`)}</div>
      ${rows(["20 °C ", "ρ (kg/m³) ", "γ (N/m³) ", 'SG'], M.FLUIDS.map(x => [x.name, big(x.rho, x.rho < 10 ? 3 : 0), big(x.gamma, x.gamma < 100 ? 1 : 0), f(x.SG, x.SG < 0.01 ? 4 : 3)]))}
      <p>水銀 1 リットルの質量は ${f(M.fluid('mercury').mass, 2)} kg、空気 1 リットルは ${f(M.fluid('air').mass * 1000, 2)} g です。液体は圧力によって密度がほとんど変わらないので、ほとんどの液体の問題では ρ は定数です。気体の密度は理想気体の状態方程式 ρ = <i>p</i>/(<i>RT</i>) に従い、空気では <i>R</i> = ${M.R_AIR} J/(kg·K) です。</p>
      <p>比重量は流体静力学の土台となる量です。流体の柱の下の圧力は、深さ 1 m ごとに γ ずつ増えます。</p> `,
    cam: cam('density', 1.3, { dy: 0.12, el: 14 }), lit: 'cubes', look: {}, scene: 'density',
    fig: "6種類の流体の1リットルずつ ",
  },
  {
    kicker: '1.2', title: "粘性 ", sub: "せん断されることへの抵抗 ",
    body: `
      <p class="lede">オイルが、固定された板と <i>U</i> = ${f(C.U, 1)} m/s で引かれる板の間の ${f(C.h * 1000, 0)} mm の隙間を満たしています。それぞれの板に接するオイルは板と一緒に動き(<b>滑りなし条件</b>)、その間では速さが直線的に増えて、<i>u</i> = <i>Uy</i>/<i>h</i> となります。</p>
      <p>必要な力は、オイルがせん断される割合 <i>du</i>/<i>dy</i> に比例します。その比例定数が<b>粘性係数</b> μ(Pa·s)です。</p>
      <div class="eq">${tex(String.raw`\tau = \mu \frac{du}{dy} = \mu \frac{U}{h}`)}</div>
      <p>20 °C の SAE 30 オイルでは μ = ${f(C.mu, 2)} Pa·s なので、τ = ${f(C.mu, 2)} × ${f(C.U, 1)} / ${f(C.h, 3)} = ${f(M.couetteTau(), 0)} Pa です。面積 ${f(C.A, 1)} m² の板では力は ${f(M.couetteF(), 1)} N で、${f(C.U, 1)} m/s で引くと、${f(M.couettePower(), 0)} W がオイルの中で熱になります。</p>
      <p>隙間をまっすぐ横切るように描いた赤い染料の線は、傾き、傾き続けます。オイルの角度は毎秒 <i>U</i>/<i>h</i> ずつ増えます。粘性が決めるのは、変形の量ではなく、変形の速さに対する応力です。</p> `,
    cam: cam('couette', 4.0, { dy: 0.45, el: 12 }), lit: 'profile', look: {}, scene: 'couette',
    fig: "2枚の板の間でせん断されるオイル ",
  },
  {
    kicker: '1.3', title: "粘性と温度 ", sub: "液体はさらさらに、気体はねばくなる ",
    body: `
      <p class="lede">水を 0 から 100 °C に加熱すると、粘性は ${f(M.muWater(0) / M.muWater(100), 1)} 分の1に下がります。空気を同じように加熱すると、粘性は ${f((M.muAir(100) / M.muAir(0) - 1) * 100, 0)}% 上がります。この2つは原因が異なります。</p>
      <p>液体では、分子が密に詰まっていて、分子間の凝集力が滑りに抵抗します。熱はそれをゆるめます。気体では、抵抗は分子が運動量を1つの層から次の層へ運ぶことから生じます。熱は分子を速く動かし、より多く運ばせます。</p>
      ${rows(["T (°C) ", "水の μ (Pa·s) ", "空気の μ (Pa·s) ", "水の ν (m²/s) ", "空気の ν (m²/s) "], [0, 20, 60, 100].map(T => [T, sci(M.muWater(T)), sci(M.muAir(T)), sci(M.nuWater(T)), sci(M.nuAir(T))]))}
      <p>比 μ/ρ はよく出てくるので、独自の名前があります。<b>動粘性係数</b> ν(m²/s)です。空気の μ は水の約 55 分の1ですが、密度は約 830 分の1なので、空気の ν は約 15 倍<i>大きく</i>なります。</p>
      <p class="hintline">水はフォーゲルの式、空気はサザーランドの法則によるもので、どちらも表の値と約 2% 以内で一致します。</p> `,
    cam: flat('temp', 6.0), lit: 'muW', look: {}, scene: 'temp',
    fig: "温度に対する μ(20 °C を基準に規格化) ",
  },
  {
    kicker: '1.4', title: "ニュートン流体と非ニュートン流体 ", sub: "粘性が一定でないとき ",
    body: `
      <p class="lede"><b>ニュートン流体</b>は粘性が1つの値です。せん断の割合が2倍になれば、応力も2倍になります。水、空気、ガソリン、オイルはニュートン流体で、この本のすべての結果はそれを前提にしています。</p>
      <p>日常の流体の多くはそうではありません。<b>見かけの粘性</b>、つまり τ を <i>du</i>/<i>dy</i> で割った値(原点から引いた赤い線の傾き)は、せん断の割合によって変わります。</p>
      <ul>
        <li><b>シアシンニング(せん断減粘)</b>:速くせん断するほどさらさらになる。絵の具、ケチャップ、血液。</li>
        <li><b>シアシックニング(せん断増粘)</b>:速くせん断するほどねばくなる。水に溶いたコーンスターチ。</li>
        <li><b>ビンガム塑性体</b>:応力が降伏応力 τ<sub>y</sub> を超えるまでまったく流れず、その後はニュートン流体のように流れる。歯みがき粉、マヨネーズ。</li>
      </ul>
      <p>最初の2つによく使われるモデルは、べき乗則 τ = <i>K</i>(<i>du</i>/<i>dy</i>)<sup><i>n</i></sup> です。<i>n</i> &lt; 1 ならさらさらに、<i>n</i> &gt; 1 ならねばくなり、<i>n</i> = 1 は μ = <i>K</i> のニュートン流体です。</p>
      <p class="hintline">4本の曲線は仮のもので、定数はきりのよい数にしています。</p> `,
    cam: flat('rheo', 6.0), lit: 'nonnewton', look: {}, scene: 'rheo',
    fig: "せん断の割合に対するせん断応力 ",
  },
  {
    kicker: '1.5', title: "圧縮性 ", sub: "圧縮されにくさ ",
    body: `
      <p class="lede">流体の柱を余分な圧力 <i>dp</i> で押し下げると、体積が <i>dV</i> だけ縮みます。<b>体積弾性率</b>は、体積の変化の割合に対して必要な圧力です。</p>
      <div class="eq">${tex(String.raw`E_v = -\frac{dp}{dV/V}`)}</div>
      <p>水の体積弾性率は ${f(M.EV_WATER / 1e9, 1)} GPa です。余分に1気圧(${f(M.BULK.dp / 1000, 1)} kPa)を加えると、${f(M.waterStrain() * 1e6, 0)} ppm(百万分率)縮みます。同じ力で空気を押す(温度一定)と体積は半分になります。温度一定の理想気体では <i>E<sub>v</sub></i> = <i>p</i> です。</p>
      <p>液体が<b>非圧縮性</b>として扱われるのはそのためです。気体も、音に比べてゆっくり動くかぎりそうみなせます。マッハ数が約 0.3 より小さければ、密度の変化は約 5% 未満です。</p>
      <p>体積弾性率は音速も決めます。${tex.inline(String.raw`c = \sqrt{E_v/\rho}`)}:水中では ${f(M.cWater(), 0)} m/s です。理想気体では ${tex.inline(String.raw`c = \sqrt{kRT}`)} で、20 °C の空気中では ${f(M.cAir(20), 0)} m/s です(<i>k</i> = ${M.K_AIR})。</p> `,
    cam: cam('bulk', 2.8, { dy: 0.6, el: 10 }), lit: 'acol', look: {}, scene: 'bulk',
    fig: "水と空気への同じ力 ",
  },
  {
    kicker: '1.6', title: "表面張力 ", sub: "液体の表面に沿った引く力 ",
    body: `
      <p class="lede">液体の表面の分子は、片側にしか隣の分子がないので、表面は張った膜のようにふるまいます。それに沿って、縁の単位長さあたりにはたらく引く力が<b>表面張力</b> σ(N/m)で、20 °C の水と空気の間では ${M.SIGMA_W} N/m です。</p>
      <p>表面張力は、水滴の内部の圧力を Δ<i>p</i> = 2σ/<i>R</i> だけ高め(半径 1 mm の雨粒で ${f(M.dropDp(0.001), 0)} Pa)、細いガラス管の中で水を持ち上げます。縁のまわりの表面の引く力 2π<i>R</i>σ cos θ を、持ち上がった水柱の重さ γπ<i>R</i>²<i>h</i> とつり合わせると、</p>
      <div class="eq">${tex(String.raw`h = \frac{2\sigma\cos\theta}{\gamma R}`)}</div>
      ${rows(["管の半径 ", "0.5 mm ", "1 mm ", "2 mm "], [["水が上がる ", ...M.RADII.map(R => `${f(M.rise(R) * 1000, 1)} mm`)]])}
      <p>半径を半分にすると、上昇は2倍になります。水は清浄なガラスをぬらします(接触角 θ ≈ 0°)。水銀はぬらさず(θ ≈ ${M.THETA_HG}°)、cos θ は負なので、水銀は直径 1 mm の管で ${f(-M.hgRise(0.001) * 1000, 1)} mm <i>下に</i>押されます。</p>
      <p class="hintline">縮尺は正確ではありません。半径は60倍、高さは40倍で描いています。</p> `,
    cam: cam('capillary', 3.2, { dy: 0.9, dx: -0.1, el: 8 }), lit: 'tubes', look: {}, scene: 'capillary',
    fig: "3本の管での毛管上昇",
  },
  {
    kicker: '1.7', title: "蒸気圧 ", sub: "沸騰とキャビテーション ",
    body: `
      <p class="lede">分子は、上の蒸気が飛び出す分と同じ強さで押し返すようになるまで、液体の表面から逃げ出します。その圧力が<b>蒸気圧</b> <i>p<sub>v</sub></i> で、温度とともに急に上がります。水では、20 °C で ${f(M.pVap(20) / 1000, 2)} kPa、60 °C で ${f(M.pVap(60) / 1000, 1)} kPa、100 °C で ${f(M.pVap(100) / 1000, 1)} kPa です。</p>
      <p>液体は、かかる圧力が蒸気圧まで下がると<b>沸騰</b>します。海面では 100 °C です。約 1600 m の高さでは気圧が約 ${f(M.DENVER / 1000, 0)} kPa なので、水は ${f(M.boilAt(M.DENVER), 0)} °C で沸騰します。</p>
      <p>沸騰に必要なのは熱ではなく、低い圧力です。速い流れでは圧力が <i>p<sub>v</sub></i> より下がることがあり(第4章でその理由を示します)、冷たい水の中にも蒸気の泡ができ、圧力が回復するところで激しくつぶれます。これが<b>キャビテーション</b>で、船のプロペラやポンプのインペラに穴を開け、液体の流れの圧力がどこまで下がれるかに上限を与えます。</p>
      <div class="charts">${chart({ x0: 0, x1: 100, y0: 0.5, y1: 120, logy: true, xlabel: "T (°C) ", ylabel: "p_v (kPa)、対数目盛 ", label: "対数目盛で見た、温度に対する水の蒸気圧:ほぼ直線 ", h: 140,
        series: [{ pts: sample(T => M.pVap(T) / 1000, 0, 100) }], ticksY: [[1, '1'], [10, '10'], [100, '100']], ticksX: [[0, '0'], [50, '50'], [100, '100']] })}</div>
      <p class="hintline">水についてのアントワンの式によるもので、1 から 100 °C の蒸気表と約 0.5% 以内で一致します。</p> `,
    cam: flat('vapor', 6.0), lit: 'pv', look: {}, scene: 'vapor',
    fig: "温度に対する水の蒸気圧 ",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  solid: { text: "2枚の板に接着された軟らかいゲルのブロック。せん断応力 τ が、これを γ = τ/G の角度まで傾けて止めます。G はそのせん断弾性率です。押すのをやめると元に戻ります。", facts: () => [["せん断応力 τ ", `${M.SHEAR.tau} Pa `], ["せん断弾性率 G ", `${M.SHEAR.Gs} Pa `], ['angle', `${f(M.solidAngle() * 180 / Math.PI, 1)}°、保持 `]] },
  fluid: { text: "同じ応力を受ける流体の層。板は動き続け、染料の線も傾き続けます。流体は量ではなく速さで変形します。押すのをやめても、染料は到達した位置のままです。", facts: s => { const t = M.shearTime(ph('shear', s)); return [["せん断された時間 ", `${f(t, 1)} s`], ["上の板の移動 ", `${f(M.SHEAR.U * t * 100, 0)} cm`], ['angle', `${f(M.fluidAngle(t) * 180 / Math.PI, 0)}°、増加中 `]]; } },
  cubes: { text: "立方体はどれも1リットルで、1辺が 10 cm です。キログラムで表した質量は、kg/m³ で表した密度を 1000 で割ったもの、重さは γ × 0.001 m³ です。", facts: () => M.FLUIDS.map(x => [x.name, `${x.mass < 0.01 ? `${f(x.mass * 1000, 2)} g` : `${f(x.mass, 3)} kg`} · ${f(x.mass * M.G, 2)} N `]) },
  plates: { text: "板。どちらの板もオイルを引きずり、オイルは τ = μU/h で板を引き戻します。上の板を引く力 F がその抵抗とつり合うので、板は一定の速さで動きます。", facts: () => [['U', `${f(C.U, 1)} m/s`], ["隙間 h ", `${f(C.h * 1000, 0)} mm`], ["τ = μU/h ", `${f(M.couetteTau(), 0)} Pa `], ["F = τA ", `${f(M.couetteF(), 1)} N`]] },
  profile: { text: "オイル。どちらの板でも滑りがないので、速さは下の0から上の U まで直線的に増えます。どの層も同じ割合 du/dy = U/h でせん断されます。", facts: () => [["du/dy = U/h ", `${f(C.U / C.h, 0)} s⁻¹`], ["μ(SAE 30、20 °C) ", `${C.mu} Pa·s`], ["隙間の中央での u ", `${f(M.couetteU(C.h / 2), 1)} m/s`]] },
  muW: { text: "水の粘性は、室温付近では 1 度ごとに約 2% 下がり、凝固点から沸点までで 6 分の1 になります。", facts: s => { const T = M.tempAt(ph('temp', s)); return [['T', `${f(T, 0)} °C`], ['μ', `${sci(M.muWater(T))} Pa·s`], ["μ/μ(20 °C) ", f(M.muWater(T) / W20, 2)]]; } },
  muA: { text: "空気の粘性は温度とともに上がり、高温では絶対温度の平方根にほぼ比例します(サザーランドの法則)。", facts: s => { const T = M.tempAt(ph('temp', s)); return [['T', `${f(T, 0)} °C`], ['μ', `${sci(M.muAir(T))} Pa·s`], ["μ/μ(20 °C) ", f(M.muAir(T) / A20, 2)]]; } },
  newton: { text: "ニュートン流体:原点を通る直線。その傾きが粘性で、せん断の割合によらず同じです。", facts: s => { const r = M.rateAt(ph('rheo', s)); return [['du/dy', `${f(r, 1)} s⁻¹`], ['τ', `${f(M.tauNewton(r), 1)} Pa `], ['μ', `${M.RHEO.newton} Pa·s`]]; } },
  nonnewton: { text: "非ニュートン流体の曲線。原点からシアシンニングの点まで引いた赤い線の傾きが見かけの粘性です。割合が増えるにつれて下がるのを見てください。", facts: s => { const r = Math.max(M.rateAt(ph('rheo', s)), 0.1); return [['du/dy', `${f(r, 1)} s⁻¹`], ["シンニング:τ/(du/dy) ", `${f(M.apparent(M.tauThin, r), 2)} Pa·s`], ["シックニング:τ/(du/dy) ", `${f(M.apparent(M.tauThick, r), 2)} Pa·s`], ["ビンガム降伏応力 τ_y ", `${M.RHEO.bingham.ty} Pa `]]; } },
  wcol: { text: "1 m の水。余分な圧力により、ΔV/V = Δp/E_v だけ縮みますが、それは数百分の 1 mm で、とても小さく見えません。", facts: s => { const p = M.pushAt(ph('bulk', s)); return [["余分な圧力 ", `${f(p / 1000, 1)} kPa`], ['ΔV/V', `${f(M.waterStrain(p) * 1e6, 1)} × 10⁻⁶`], ["縮み ", `${f(M.waterStrain(p) * 1000, 3)} mm`]]; } },
  acol: { text: "1 atm の空気 1 m。温度一定なら pV が一定なので、圧力を2倍にすると体積は半分になります。", facts: s => { const p = M.pushAt(ph('bulk', s)); return [["余分な圧力 ", `${f(p / 1000, 1)} kPa`], ["V/V₀ = p₀/p ", f(M.airRatio(p), 3)], ["E_v = p ", `${f((M.P_ATM + p) / 1000, 0)} kPa`]]; } },
  tubes: { text: "水の中の3本の清浄なガラス管。表面は縁のまわりで 2πRσ で引き上げ、水柱は重さ γπR²h がそれとつり合うところで止まるので、h ∝ 1/R です。", facts: () => M.RADII.map(R => [`R = ${f(R * 1000, 1)} mm `, `${f(M.rise(R) * 1000, 1)} mm`]) },
  hg: { text: `直径 1 mm のガラス管の中の水銀。接触角は約 ${M.THETA_HG}° なので、表面は下へ引かれ、水柱は外の水位より下にあります。`, facts: () => [['σ', `${M.SIGMA_HG} N/m`], ['γ', `${big(M.RHO_HG * M.G)} N/m³`], ['h', `${f(M.hgRise(0.001) * 1000, 1)} mm`]] },
  pv: { text: "曲線は、水とその蒸気が共存する所です。その下(圧力が高い側)では水は液体のままです。圧力を曲線まで下げると沸騰します。", facts: s => { const T = M.vapTempAt(ph('vapor', s)); return [['T', `${f(T, 0)} °C`], ['p_v', `${f(M.pVap(T) / 1000, 2)} kPa`], ["84 kPa で沸騰 ", `${f(M.boilAt(M.DENVER), 1)} °C`]]; } },
};
