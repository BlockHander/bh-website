// Chapter 6, page by page: dimensionless groups, models, and flow in pipes, laminar and turbulent, with the losses
// an engineer designs around. Text on the left page; on the right, the camera, the one lit thing and the readout.
// Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, sci, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 10 });
const ph = (k, s) => M.phase(k, s);
const S = M.SHIP, P = M.POI, T = M.TURB, N = M.MINOR;

export const PAGES = [
  {
    kicker: "第6章", title: "次元解析と管内流れ ", sub: "層流か乱流か ",
    body: `
      <p class="lede">1883年、オズボーン・レイノルズは、タンクからガラス管に水を流し、そこへ細い染料の筋を注入しました。低速では、筋は糸のように管をまっすぐ進みました。速くすると揺れ、さらに速くすると崩れて、管全体が色づきました。</p>
      <p>彼は、それを決めるのは速さだけではなく、現在<b>レイノルズ数</b>と呼ばれる1つの無次元数だと発見しました。</p>
      <div class="eq">${tex(String.raw`\text{Re} = \frac{\rho V D}{\mu} = \frac{VD}{\nu}`)}</div>
      <p>これは慣性力と粘性力の比です。円管では、流れはふつう次のようになります。</p>
      <ul>
        <li>Re ≈ ${big(M.DYE.lam)} より小さいと<b>層流</b>:なめらかな層が互いにすべり合う。</li>
        <li>${big(M.DYE.lam)} から ${big(M.DYE.turb)} までは<b>遷移域</b>:乱れの塊が現れたり消えたりする。</li>
        <li>Re ≈ ${big(M.DYE.turb)} より大きいと<b>乱流</b>:あらゆるものを混ぜるでたらめな渦。</li>
      </ul>
      <p>直径 ${f(M.DYE.D * 100, 0)} cm のこの管の水では、わずか ${f(M.dyeV(M.DYE.lam) * 100, 1)} cm/s で Re = ${big(M.DYE.lam)} です。工学でのほとんどすべての水と空気の流れは乱流です。</p> `,
    cam: cam('reynolds', 1.7, { dx: -0.3, dy: 0.9, el: 8, az: -16 }), lit: 'dye', look: {}, scene: 'reynolds',
    fig: "レイノルズの染料実験 ",
  },
  {
    kicker: '6.1', title: "次元解析 ", sub: "バッキンガムのπ定理 ",
    body: `
      <p class="lede">管に沿った圧力降下は、6つの量に依存します。直径 <i>D</i>、長さ ℓ、壁面粗さ ε、平均速さ <i>V</i>、そして流体の ρ と μ です。Δ<i>p</i> をこの6つすべてに対して実験で調べようとすれば、数百万回の実験が必要になります。</p>
      <p><b>バッキンガムのπ定理</b>はそれを減らします。<i>r</i> 個の基本次元でできた <i>k</i> 個の変数の間の式は、<i>k</i> − <i>r</i> 個の無次元群の間の式に書き直せます。ここでは <i>k</i> = ${M.PI.vars}(Δ<i>p</i> とその6つ)、<i>r</i> = ${M.PI.dims}(質量、長さ、時間)なので、${M.piGroups()} 個の群ができます。</p>
      <div class="eq">${tex(String.raw`\frac{\Delta p}{\rho V^2} = \phi\!\left(\frac{\rho V D}{\mu},\ \frac{\ell}{D},\ \frac{\varepsilon}{D}\right)`)}</div>
      ${rows(['variable', 'dimensions'], [["Δp", "M L⁻¹ T⁻² "], ["D, ℓ, ε ", 'L'], ['V', "L T⁻¹ "], ['ρ', "M L⁻³ "], ['μ', "M L⁻¹ T⁻¹ "]])}
      <p>群を見つけるには、<i>r</i> 個の繰り返し変数(ここでは ρ、<i>V</i>、<i>D</i>)を選び、他の各変数にそれらのべきをかけて、すべての次元が消えるようにします。Δ<i>p</i> は Δ<i>p</i>/ρ<i>V</i>² になり、μ は Re になり、長さは比になります。さらに、長い管では Δ<i>p</i> が ℓ に比例して増えなければならないので、これは2つの群の1つの関数、摩擦係数 <i>f</i>(Re, ε/<i>D</i>) にまとまります。この章の残りでそれを求めます。</p> `,
    cam: cam('pi', 1.45, { dy: 1.1, el: 8, az: -14 }), lit: 'vars', look: {}, scene: 'pi',
    fig: "管と、Δp が依存するもの ",
  },
  {
    kicker: '6.2', title: "模型と相似則 ", sub: "水槽で船を試験する ",
    body: `
      <p class="lede">群があるから、模型試験ができます。模型のすべてのπ群が実物と等しければ、その結果は正確に拡大できます。これが<b>相似則</b>です。そのためには、同じ形(幾何学的相似)と同じ無次元数が必要です。</p>
      <p>船では、船がつくる波がいちばん重要で、波は<b>フルード数</b>、つまり慣性力と重力の比で決まります。</p>
      <div class="eq">${tex(String.raw`\text{Fr} = \frac{V}{\sqrt{g\ell}}`)}</div>
      <p>長さ ${S.L} m の船が ${S.V} m/s で進むと、Fr = ${f(M.Fr(S.V, S.L), 3)} です。1:${S.scale} の模型は長さ ${f(M.modelL(), 0)} m で、<i>V</i> = ${S.V}/√${S.scale} = ${f(M.modelVFr(), 2)} m/s のときにそれと一致します。同じ大きさに描くと、2つは同じ波のパターンをつくります。波の長さは ${f(M.waveL(S.V), 0)} m と ${f(M.waveL(M.modelVFr()), 1)} m で、同じ比 1:${S.scale} です。</p>
      <p>しかし、レイノルズ数は一致しません。船は ${sci(M.shipRe(), 1)}、模型は ${sci(M.modelRe(), 1)} です。水中で Re を合わせるには、模型を ${f(M.modelVRe(), 0)} m/s にする必要があります。両方を同時に満たすことはできないので、造船技術者は Fr を合わせ、摩擦抵抗は別に補正します。ほとんどの模型試験は、こうした妥協とともにあります。</p> `,
    cam: cam('model', 1.55, { dy: 0.8, el: 22, az: -22 }), lit: 'shipmodel', look: {}, scene: 'model',
    fig: "同じ大きさに描いた船とその模型 ",
  },
  {
    kicker: '6.3', title: "入口領域 ", sub: "流れが十分に発達するまで ",
    body: `
      <p class="lede">水はタンクから、全体でほぼ同じ速さで管に入ります。壁では止まらなければならない(滑りなし)ので、遅くなった流体の<b>境界層</b>が壁から内側へ成長します。<i>Q</i> を同じに保つため、中心部は加速します。</p>
      <p>境界層が中央で出会うと、速度分布はそれ以上変わらなくなります。流れは<b>十分に発達</b>します。それに必要な距離、<b>助走距離</b>は、Re に依存します。</p>
      <div class="eq">${tex(String.raw`\text{laminar:}\ \ \frac{\ell_e}{D} \approx 0.06\,\text{Re}`)}</div>
      <div class="eq">${tex(String.raw`\text{turbulent:}\ \ \frac{\ell_e}{D} \approx 4.4\,\text{Re}^{1/6}`)}</div>
      ${rows(["Re ", 'flow', "ℓ_e / D "], [[1000, 'laminar'], [2000, 'laminar'], [1e4, 'turbulent'], [1e5, 'turbulent'], [1e6, 'turbulent']].map(([r, k]) => [big(r), k, f(k === 'laminar' ? M.entLam(r) : M.entTurb(r), 0)]))}
      <p>層流の助走距離は、直径の何倍も、ときには何百倍にもなります。乱流では直径の20から45倍で、Re が増えてもほとんど延びません。その先の直線の管では、速度分布と圧力勾配は変わりません。次のページで扱うのはこの場合です。</p> `,
    cam: cam('entrance', 1.5, { dx: -0.1, dy: 1.0, el: 6, az: -10 }), lit: 'profiles', look: {}, scene: 'entrance',
    fig: "管の入口から発達する流れ ",
  },
  {
    kicker: '6.4', title: "層流の管内流れ ", sub: "ハーゲン・ポアズイユ ",
    body: `
      <p class="lede">十分に発達した層流では、どの層もそれぞれ一定の速さで滑っていきます。流体の円柱にはたらく圧力を、その側面のせん断力とつり合わせると、速度分布は放物線になります。</p>
      <div class="eq">${tex(String.raw`u(r) = 2V\left(1 - \frac{r^2}{R^2}\right)`)}</div>
      <p>中心は平均の2倍の速さで動きます。積分すると流量が得られます。これが<b>ハーゲン・ポアズイユ</b>の法則で、摩擦係数も求まります。</p>
      <div class="eq">${tex(String.raw`Q = \frac{\pi D^4\,\Delta p}{128\,\mu\,\ell}`)}</div>
      <div class="eq">${tex(String.raw`f = \frac{64}{\text{Re}}`)}</div>
      <p><i>Q</i> は <i>D</i>⁴ に比例します。管の直径を半分にすると、同じ圧力降下では流れる量は16分の1になります。細くなった動脈が大きな問題になるのはそのためです。</p>
      <p>SAE 30 のオイルが、直径 ${f(P.D * 100, 0)} cm、長さ ${P.L} m の管を ${P.V} m/s で流れます。Re = ${f(M.poiRe(), 1)} で層流です。したがって <i>f</i> = 64/Re = ${f(M.poiF(), 3)}、Δ<i>p</i> = 32μℓ<i>V</i>/<i>D</i>² = ${f(M.poiDp() / 1000, 0)} kPa で、損失水頭はオイルで ${f(M.poiHL(), 1)} m です。</p> `,
    cam: cam('poiseuille', 1.45, { dy: 1.0, el: 8, az: -16 }), lit: 'sheet', look: {}, scene: 'poiseuille',
    fig: "管の中の層流 ",
  },
  {
    kicker: '6.5', title: "乱流の管内流れ ", sub: "ダルシー・ワイスバッハの式 ",
    body: `
      <p class="lede">乱流では、渦が速い流体を壁へ、遅い流体を壁から遠ざけるように運びます。時間平均すると、速度分布は放物線よりずっと平らで、壁の薄い層で急に落ち込みます。よく合うのは7分の1乗則 <i>u</i> ∝ (1 − <i>r</i>/<i>R</i>)<sup>1/7</sup> で、中心の速さは <i>V</i> の ${f(M.uTurb(0), 2)} 倍にすぎません。</p>
      <p>壁での急な勾配は、大きなせん断と大きな損失を意味します。どんな流れの状態でも、直管の損失水頭は<b>ダルシーの摩擦係数</b> <i>f</i> を使って書かれます。</p>
      <div class="eq">${tex(String.raw`h_L = f\,\frac{\ell}{D}\,\frac{V^2}{2g}`)}</div>
      <p>直径 ${f(T.D * 100, 0)} cm の市販の鋼管(ε = ${f(T.eps * 1000, 3)} mm)を ${T.V} m/s で流れる水では、Re = ${big(M.turbRe(), 0)}、ε/<i>D</i> = ${sci(T.eps / T.D, 1)} で、コールブルックの式(次のページ)から <i>f</i> = ${f(M.turbF(), 4)} です。${T.L} m にわたって、</p>
      <div class="eq">${tex(String.raw`h_L = ${f(M.turbF(), 4)}\cdot\frac{${T.L}}{${T.D}}\cdot\frac{${T.V}^2}{2(9.81)} = ${f(M.turbHL(), 2)}\ \text{m}`)}</div>
      <p>圧力降下は ${f(M.turbDp() / 1000, 1)} kPa です。乱流では <i>h<sub>L</sub></i> はほぼ <i>V</i>² に比例して増え、層流では <i>V</i> にだけ比例します。</p> `,
    cam: cam('turbulent', 1.45, { dy: 1.0, el: 8, az: -16 }), lit: 'tprof', look: {}, scene: 'turbulent',
    fig: "管の中の乱流 ",
  },
  {
    kicker: '6.6', title: "ムーディ線図 ", sub: "Re と粗さから求める摩擦係数 ",
    body: `
      <p class="lede">乱流には、<i>f</i> の厳密な式はありません。実験によく合う標準的な式は、コールブルック(1939年)による次のものです。</p>
      <div class="eq">${tex(String.raw`\frac{1}{\sqrt f} = -2.0\log_{10}\!\left(\frac{\varepsilon/D}{3.7} + \frac{2.51}{\text{Re}\sqrt f}\right)`)}</div>
      <p>両辺に <i>f</i> があるので、反復で解くか、そのグラフである<b>ムーディ線図</b>(1944年)から読み取ります。ハーランドの式は約 2% 以内で <i>f</i> を直接与えます。6.5 の鋼管では、${f(M.turbF(), 4)} に対して ${f(M.haaland(M.turbRe(), T.eps / T.D), 4)} が得られます。</p>
      <p>線図からは3つのことが分かります。Re が低いところでは、層流の直線 <i>f</i> = 64/Re です。乱流では、壁の凹凸が薄い粘性層に埋もれているあいだ、すべての曲線が Re とともに下がります。Re が高くなると、その層が凹凸より薄くなり、<i>f</i> は ε/<i>D</i> だけで決まる一定値に落ち着きます。これが<b>完全粗面</b>流れです。</p>
      ${rows(['pipe', "ε (mm) "], M.ROUGH.map(([n, e]) => [n, f(e * 1000, 4).replace(/0+$/, '').replace(/\.$/, '')]))} `,
    cam: cam('moody', 1.75, { dx: 0.2, dy: 2.0, el: 2, az: -4 }), lit: 'curves', look: {}, scene: 'moody',
    fig: "ムーディ線図 ",
  },
  {
    kicker: '6.7', title: "局所損失 ", sub: "入口、曲がり、弁、出口 ",
    body: `
      <p class="lede">すべての継手は流れをかき乱し、エネルギーをいくらか浪費します。それは、速度水頭に<b>損失係数</b> <i>K</i> をかけたものとして書かれます。</p>
      <div class="eq">${tex(String.raw`h_L = K\,\frac{V^2}{2g}`)}</div>
      ${rows(['fitting', 'K'], N.K.filter(([n], i) => N.K.findIndex(x => x[0] === n) === i).map(([n, k]) => [n, f(k, 2)]))}
      <p>出口は速度水頭をまるごと失います。噴流の運動エネルギーがタンクの中でかき乱されて消えるのです。${N.V} m/s の水(<i>V</i>²/2<i>g</i> = ${f(M.minorVh(), 3)} m)が、直径 ${f(N.D * 100, 0)} cm、長さ ${N.L} m の鋼管(<i>f</i> = ${f(M.minorF(), 4)})を通ります。</p>
      <div class="eq">${tex(String.raw`h_L = \left(f\frac{\ell}{D} + \sum K\right)\frac{V^2}{2g}`)}</div>
      <div class="eq">${tex(String.raw`h_L = (${f(M.minorF() * N.L / N.D, 2)} + ${f(M.minorK(), 2)})(${f(M.minorVh(), 3)}) = ${f(M.minorTotal(), 2)}\ \text{m}`)}</div>
      <p>継手は ${f(M.minorMinor(), 2)} m、全体の ${f(M.minorMinor() / M.minorTotal() * 100, 0)}% を占めます。「局所」損失が小さいのは長い管の場合だけで、建物のように継手の多い短い配管では、支配的になることもあります。ここで重力により ${f(M.minorQ() * 1000, 1)} L/s を流すには、上のタンクの水面が下のタンクの水面より ${f(M.minorTotal(), 2)} m 高くなければなりません。</p> `,
    cam: cam('minor', 1.7, { dy: 1.2, el: 6, az: -10 }), lit: 'egl6', look: {}, scene: 'minor',
    fig: "2つのタンクの間の管 ",
  },
];

export const PLATES = {
  glass: { text: "レイノルズの装置:静かなタンクからガラス管へ水を流し、速さは下流の弁で決めます。", facts: () => [['D', `${f(M.DYE.D * 100, 0)} cm`], ["ν(水、20 °C) ", `${sci(M.NU, 3)} m²/s`]] },
  dye: { text: "染料の筋が流れの状態を示します。層流では直線の糸、遷移域では揺れる筋、乱流では雲のようになります。", facts: s => { const re = M.dyeRe(ph('reynolds', s)); return [["Re ", big(re, 0)], ['V', `${f(M.dyeV(re) * 100, 1)} cm/s`], ['regime', M.regime(re)]]; } },
  vars: { text: "圧力降下が依存しうるすべて:管の D、ℓ、ε、流れの V、流体の ρ と μ。", facts: () => [["変数(Δp を含む) ", `${M.PI.vars}`], ['dimensions', `${M.PI.dims}:M, L, T `], ["π群 ", `${M.piGroups()}`]] },
  taps: { text: "ℓ だけ離れた2本のピエゾメーター:水位の差は、その間で失われた水頭です。", facts: () => [['Δp/ρV²', "φ(Re, ℓ/D, ε/D) "], ['h_L', "f (ℓ/D) V²/2g "]] },
  ship: { text: `実物大の船を 1:${f(S.L / 2.4, 0)} で描いたもの。`, facts: () => [['length', `${S.L} m`], ['speed', `${S.V} m/s`], ["Fr ", f(M.Fr(S.V, S.L), 3)], ["Re ", sci(M.shipRe(), 1)]] },
  shipmodel: { text: "模型は 1:2 で描いてあり、船の絵と合っています。Fr が同じで波も同じです。この絵では水も √20 倍の速さで通り過ぎるので、見た目を合わせるには動画を √20 倍に遅くします。", facts: () => [['length', `${f(M.modelL(), 0)} m`], ["速さ(Fr を一致) ", `${f(M.modelVFr(), 2)} m/s`], ["Re ", sci(M.modelRe(), 1)], ["Re を等しくする速さ ", `${f(M.modelVRe(), 0)} m/s`]] },
  epipe: { text: "タンクにつながれた管:流れは平らな速度分布で入り、管に沿って発達します。", facts: () => [["Re ", big(M.ENT.Re)], ['ℓ_e', `${M.entLam(M.ENT.Re)} D`]] },
  bl: { text: "境界層の縁(赤):その内側では、壁の抵抗で流れが遅くなっています。両者は助走距離で出会います。", facts: () => [["層流 ℓ_e/D ", "0.06 Re "], ["乱流 ℓ_e/D ", "4.4 Re^(1/6) "]] },
  profiles: { text: "管に沿った速度分布(模式図):入口では平ら、次に壁の近くで遅い層が成長し、そして放物線になります。", facts: () => [["入口で ", 'flat'], ["十分に発達 ", "u_max = 2V "]] },
  lpipe: { text: "直径 2 cm の管の SAE 30 オイル:十分に粘いので層流のままです。", facts: () => [["Re ", f(M.poiRe(), 1)], ['Q', `${f(M.poiQ() * 1e6, 0)} cm³/s`], ["10 m にわたる Δp ", `${f(M.poiDp() / 1000, 0)} kPa`]] },
  lprof: { text: "放物線:壁で0、中心で平均の2倍。", facts: s => { const Vm = M.poiVAt(ph('poiseuille', s)); return [['V', `${f(Vm, 2)} m/s`], ['u_max', `${f(2 * Vm, 2)} m/s`]]; } },
  sheet: { text: "放物形の速度分布に運ばれる平らな染料のシート:中心は先へ進み、縁はその場にとどまります。", facts: () => [["f = 64/Re ", f(M.poiF(), 3)], ['h_L', `オイルで ${f(M.poiHL(), 1)} m `]] },
  tpipe: { text: "直径 10 cm の市販の鋼管を 2 m/s で流れる水:はっきりと乱流です。", facts: () => [["Re ", big(M.turbRe(), 0)], ['ε/D', sci(T.eps / T.D, 1)], ['f', f(M.turbF(), 4)]] },
  tprof: { text: "時間平均した乱流の速度分布(青)。平均の速さが同じ層流の放物線(灰色)より平らです。", facts: () => [["u_max / V(1/7 乗則) ", f(M.uTurb(0), 3)], ["u_max / V(層流) ", '2']] },
  ghost: { text: "比較のための、平均の速さが同じ層流の放物線。", facts: () => [["u_max / V ", '2']] },
  tdye: { text: "乱流中の染料のシート:ほぼ平らなまま運ばれますが、管内で混ぜ合わせる渦に縁がぎざぎざに引きちぎられます。", facts: () => [["100 m にわたる h_L ", `${f(M.turbHL(), 2)} m`], ["Δp", `${f(M.turbDp() / 1000, 1)} kPa`]] },
  curves: { text: "滑らかな管と、ε/D が 0.0001 から 0.05 までの管についての、Re に対する f(対数目盛、コールブルックによる)。左に層流の線。", facts: () => [["滑らか、Re = 10⁵ ", f(M.colebrook(1e5, 0), 4)], ["ε/D = 0.001、Re = 10⁶ ", f(M.colebrook(1e6, 1e-3), 4)], ["ε/D = 0.05、完全粗面 ", f(M.colebrook(1e8, 0.05), 4)]] },
  point: { text: "ε/D = 0.001 の管:最初は層流、次に乱流になり、流れが完全粗面になるまで f が下がります。", facts: s => { const re = M.moodyRe(ph('moody', s)); return [["Re ", sci(re, 2)], ['f', f(M.colebrook(re, 1e-3), 4)]]; } },
  tanks: { text: "2つの水面の差が、その間で失われた全水頭です。", facts: () => [["Δz ", `${f(M.minorTotal(), 2)} m`], ['Q', `${f(M.minorQ() * 1000, 1)} L/s`]] },
  fittings: { text: "角のある入口(K = 0.5)、2つの曲がり(それぞれ 0.3)、全開の仕切り弁(0.15)、出口(1.0)。", facts: () => [['ΣK', f(M.minorK(), 2)], ['V²/2g', `${f(M.minorVh(), 3)} m`], ["局所損失 ", `${f(M.minorMinor(), 2)} m`]] },
  egl6: { text: "EGL は継手ごとに段状に下がり、管に沿っては摩擦で斜めに下がります(0.6 の縮尺で描画)。", facts: () => [['friction', `${f(M.minorMajor(), 2)} m`], ['fittings', `${f(M.minorMinor(), 2)} m`], ['total', `${f(M.minorTotal(), 2)} m`]] },
};
