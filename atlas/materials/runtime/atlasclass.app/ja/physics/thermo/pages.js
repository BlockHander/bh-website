// The chapter, page by page (AP Physics 2, Unit 9: thermodynamics): text on the left, and for the figure on the
// right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
const sg = (x, n = 0) => (x > 1e-9 ? '+' : '') + f(x, n);                           // with its sign either way
const exp10 = x => Math.floor(Math.log10(Math.abs(x)));
// 5.74 × 10⁻²³ as HTML, and as tex
const sci = (x, n = 2) => { const e = exp10(x); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const tsci = (x, n = 2) => { const e = exp10(x); return String.raw`${(x / 10 ** e).toFixed(n)} \times 10^{${e}}`; };
const L = x => `${x.toFixed(1)} L`;
const P = M.PIST, PR = Object.fromEntries(M.PROC.map(p => [p.key, p]));

export const PAGES = [
  {
    kicker: "第16章", title: "熱力学", sub: "気体、熱、エントロピー",
    body: `
      <p class="lede">気体は、直線に沿って飛び回り、互いに、そして壁とぶつかってはね返る原子の集団です。ピストンを押す力から、温まったり冷えたりするようすまで、気体のふるまいはすべてこの運動から生じます。</p>
      <p>シリンダーの中では、重りをのせたピストンの下の気体に熱が流れ込みます。原子は速くなり、気体は膨張して重りを持ち上げ、グラフでは状態が圧力一定の線に沿って動きます。熱の一部は原子の運動になり、残りはピストンを持ち上げる仕事として再び出ていきました。</p>
      <p>この章では、熱力学を原子からつくり上げます。圧力と温度がどこから生じるか、理想気体の状態方程式、熱がどう流れるか、熱と仕事を勘定する熱力学第一法則、比熱と熱伝導、そして熱がなぜ一方向にしか流れないのかです。</p>`,
    cam: { target: [ST.piston - 0.6, 0.3, 0], az: 10, el: 9, dist: 42 }, lit: 'pvPath', look: {}, scene: 'piston',
    fig: "熱が入り、仕事が出る",
  },
  {
    kicker: '16.1', title: "圧力の分子運動論", sub: "衝突のたびに押される",
    body: `
      <p class="lede">気体の原子は、同時にあらゆる向きに動いています。原子が壁に当たるたびにはね返り、壁は小さな力で押されます。気体の圧力は、そのような押しが、どの瞬間にも何十億回と重なったものです。</p>
      <p>質量 <i>m</i> の原子が、壁に速さ <i>v</i><sub><i>x</i></sub> で正面衝突し、まっすぐはね返るとします（弾性衝突）。壁に垂直な運動量は、+<i>mv</i><sub><i>x</i></sub> から −<i>mv</i><sub><i>x</i></sub> へ逆向きになります。運動量は保存されるので、壁は原子が失った分を受け取ります。</p>
      <div class="eq">${tex(String.raw`\Delta p_\text{wall} = 2mv_x`)}</div>
      <p>壁にはたらく力は、壁に当たるすべての原子について足し合わせた、単位時間あたりに壁が受け取る運動量です。これを壁の面積で割ったものが圧力です。</p>
      <div class="eq">${tex(String.raw`P = \frac{F_\perp}{A}`)}</div>
      <p>原子が速いと、1回の押しの運動量が大きく、<i>しかも</i>当たる回数も増えるので、圧力は速さとともに高くなります。箱の中の原子が多いと、当たる回数が増えるので、これも圧力を高めます。</p>
      <p>圧力があるのは壁だけではありません。気体の中のどこに面を置いても両側から当たられるので、圧力は気体全体に存在します。</p>
      <p><b>例。</b>アルゴン原子（<i>m</i> = ${sci(M.M_AR)} kg）が速さ ${f(M.V_KIN, 0)} m/s で壁に正面衝突します。壁に与える運動量は次のとおりです。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta p &= 2(${tsci(M.M_AR)})(${f(M.V_KIN, 0)}) \\ &= ${tsci(M.DP_KIN)}\ \text{kg}\cdot\text{m/s}\end{aligned}`)}</div>
      <p>図で追跡している原子は、1周ごとに右の壁に ${M.KIN_HITS} 回当たります。ほかの原子もそれぞれの押しを加え、遅い原子ほど押しは小さくなります。</p>`,
    cam: { target: [ST.kin - 1.0, -0.1, 0], az: 18, el: 12, dist: 25 }, lit: 'wall', look: {}, scene: 'kin',
    fig: "壁に当たる原子",
  },
  {
    kicker: '16.2', title: "温度の分子運動論", sub: "原子の平均運動エネルギー",
    body: `
      <p class="lede">温度は、気体の原子がどれだけ速く動いているかを表す量です。より正確には、絶対温度 <i>T</i> は原子の平均運動エネルギーに比例します。</p>
      <div class="eq">${tex(String.raw`K_\text{avg} = \tfrac{3}{2}k_BT = \tfrac{1}{2}mv_\text{rms}^2`)}</div>
      <p><i>k</i><sub>B</sub> = ${sci(M.KB)} J/K はボルツマン定数で、<i>T</i> はケルビンで表します。<i>v</i><sub>rms</sub> は<b>二乗平均平方根速度</b>で、<i>v</i><sup>2</sup> の平均の平方根です。平均運動エネルギーをもつ原子の速さにあたります。</p>
      <p><b>例。</b>${M.MB.T1} K のアルゴンです。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_\text{avg} &= \tfrac{3}{2}(${tsci(M.KB)})(${M.MB.T1}) \\ &= ${tsci(M.kAvg(M.MB.T1))}\ \text{J} \\ v_\text{rms} &= \sqrt{\frac{2K_\text{avg}}{m}} \\ &= \sqrt{\frac{2(${tsci(M.kAvg(M.MB.T1))})}{${tsci(M.M_AR)}}} \\ &= ${f(M.vrms(M.MB.T1), 0)}\ \text{m/s}\end{aligned}`)}</div>
      <p>どの原子も、1つの速さを長く保つことはありません。衝突のたびに、すべての原子の間でエネルギーのやりとりがあるからです。ある瞬間の速さは<b>マクスウェル–ボルツマン分布</b>に広がります。ほとんど止まっている原子が少しあり、大部分は中ほどの速さで、速い原子が長い裾を引いています。</p>
      <p>気体を温めると、曲線全体が速いほうへずれます。ピークは右へ動いて低くなり、曲線は広がります。曲線の下の面積、つまり原子の数は変わりません。${M.MB.T1} K の3倍の ${M.MB.hi} K では、<i>v</i><sub>rms</sub> は √3 倍の ${f(M.vrms(M.MB.hi), 0)} m/s になります。</p>
      <p>同じ温度ではどの気体も <i>K</i><sub>avg</sub> が同じなので、軽い原子ほど速く動きます。アルゴンの原子はヘリウムの10倍重いので、ヘリウムの <i>v</i><sub>rms</sub> はアルゴンの ${f(M.RMS_HE, 2)} 倍です。</p>`,
    cam: { target: [ST.mb - 0.5, -0.3, 0], az: 0, el: 4, dist: 29 }, lit: 'mbHot', look: {}, scene: 'mb',
    fig: "速さの広がり",
  },
  {
    kicker: '16.3', title: "理想気体の状態方程式", sub: "PV = nRT",
    body: `
      <p class="lede"><b>理想気体</b>は、気体のもっとも単純なモデルです。非常に密度が高い場合や、凝縮するほど冷たい場合を除けば、実在の気体はこのモデルによくあてはまります。このモデルは次のことを仮定します。</p>
      <ul><li>原子は、さまざまな速さで、ランダムな向きに動く。</li><li>原子自身の体積は、気体の体積に比べて無視できる。</li><li>原子どうしの衝突も、壁との衝突も、弾性衝突である。</li><li>原子が互いに力をおよぼすのは、衝突している間だけである。</li></ul>
      <p>このような気体では、圧力、体積、温度が<b>理想気体の状態方程式</b>で結ばれます。</p>
      <div class="eq">${tex(String.raw`PV = nRT = Nk_BT`)}</div>
      <p><i>n</i> は物質量（mol）、<i>R</i> = ${M.R} J/(mol·K) です。または、<i>N</i> を原子の数、<i>k</i><sub>B</sub> をボルツマン定数とします。（<i>N</i> = <i>nN</i><sub>A</sub>、<i>R</i> = <i>N</i><sub>A</sub><i>k</i><sub>B</sub>。）<i>P</i> はパスカル、<i>V</i> は m³、<i>T</i> はケルビンで表します。</p>
      <p><b>例。</b>${f(M.LAW.n, 3)} mol の気体が、0 °C = ${M.K0} K で、固定された ${L(M.LAW.V)} の箱（${f(M.LAW.V / 1000, 4)} m³）を満たしています。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P &= \frac{nRT}{V} = \frac{(${f(M.LAW.n, 3)})(${M.R})(${M.K0})}{${f(M.LAW.V / 1000, 4)}} \\ &= ${tsci(M.lawP(0))}\ \text{Pa}\end{aligned}`)}</div>
      <p>体積を一定にして気体を温めると、圧力は絶対温度に比例して上がり、0 °C で ${f(M.lawP(0) / 1000)} kPa、100 °C で ${f(M.lawP(100) / 1000)} kPa になります。°C の <i>T</i> に対してグラフにすると、点は直線上に並びます。それを低い温度へ延ばすと、−${M.K0} °C で圧力が 0 になり、ほかのどんな量のどんな気体でも同じです。この温度が<b>絶対零度</b>、0 K で、原子の運動エネルギーが 0 になるはずの温度です。</p>`,
    cam: { target: [ST.law - 2.0, -0.3, 0], az: 6, el: 6, dist: 39 }, lit: 'zero', look: {}, scene: 'law',
    fig: "圧力と温度",
  },
  {
    kicker: '16.4', title: "熱エネルギーの移動と熱平衡", sub: "熱いほうから冷たいほうへ、温度が等しくなるまで",
    body: `
      <p class="lede">温度の異なる2つの物体が熱的に接触すると、エネルギーは熱いほうから冷たいほうへ移ります。温度差のためにこのように移るエネルギーが<b>熱</b> <i>Q</i> です。</p>
      <p>熱の伝わり方は3通りあります。</p>
      <ul><li><b>伝導：</b>接している原子どうしが衝突し、平均すると速いほうが遅いほうへエネルギーを与えます。固体の、接している面で起こります。</li><li><b>対流：</b>暖まった流体が、エネルギーを運びながら動きます。ヒーターで暖まった空気が上昇するのがその例です。</li><li><b>放射：</b>電磁波がエネルギーを運び、間に物質は必要ありません。太陽の光が地球を温めるのがその例です。</li></ul>
      <p>熱は自然に熱いほうから冷たいほうへ流れ、逆向きにはひとりでに流れません。原子は、いつも両方向にエネルギーをやりとりしています。しかし、エネルギーが均等に分け合われる場合の数は、熱いほうの物体に偏ったままでいる場合の数よりはるかに多いので、均等に分け合われた状態が圧倒的にもっとも起こりやすいのです。</p>
      <p>温度が等しくなると、2つの物体は<b>熱平衡</b>にあります。衝突を通じてエネルギーは今も行き来しますが、どちら向きにも等しいので、<i>正味の</i>移動はなく、2つの温度は変わりません。</p>
      <p><b>例。</b>同じ金属で質量も同じ2つのブロックが、${M.EQ.TA} °C と ${M.EQ.TB} °C で押し当てられています。一方が1度下がるたびに他方が1度上がるので、ちょうど中間の ${M.T_EQ} °C で落ち着きます。熱は、温度差がもっとも大きい最初に最も速く流れ、温度が近づくにつれて遅くなります。</p>`,
    cam: { target: [ST.equil + 0.4, -0.5, 0], az: 8, el: 8, dist: 34 }, lit: 'flow', look: {}, scene: 'equil',
    fig: "2つのブロックが1つの温度になる",
  },
  {
    kicker: '16.5', title: "熱力学第一法則", sub: "ΔU = Q + W",
    body: `
      <p class="lede">系の<b>内部エネルギー</b> <i>U</i> は、その原子や分子がもつ運動エネルギーと位置エネルギーの合計です。理想気体の原子は、衝突の合間に互いに力をおよぼさないので、内部の位置エネルギーはありません。単原子分子の理想気体では次のとおりです。</p>
      <div class="eq">${tex(String.raw`U = \tfrac{3}{2}nRT = \tfrac{3}{2}Nk_BT`)}</div>
      <p>気体の内部エネルギーを変える方法は2つあります。熱を加えるか、仕事をするかです。これが<b>熱力学第一法則</b>で、エネルギー保存則です。</p>
      <div class="eq">${tex(String.raw`\Delta U = Q + W`)}</div>
      <p><i>Q</i> は加熱によって気体<i>に</i>移るエネルギー（出ていくなら負）、<i>W</i> は気体<i>に</i>された仕事です。圧力が一定（または平均）なら、次のとおりです。</p>
      <div class="eq">${tex(String.raw`W = -P\,\Delta V`)}</div>
      <p>気体が膨張すると、ピストンを押し出して周囲に仕事をするので、気体にされた仕事は負になります。圧縮すると <i>W</i> は正です。</p>
      <p><b>例。</b>重りをのせたピストンの下の ${f(P.n, 3)} mol の気体が、${L(P.VA)} から ${L(P.VB)} まで加熱される間、${f(P.P / 1000, 0)} kPa のままです。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}W &= -(${tsci(P.P, 2)})(${f((P.VB - P.VA) / 1000, 4)}) = ${t(M.W_AB, 0)}\ \text{J} \\ \Delta U &= \tfrac{3}{2}nR\Delta T = \tfrac{3}{2}P\Delta V \\ &= ${t(M.DU_AB, 0)}\ \text{J} \\ Q &= \Delta U - W = ${t(M.DU_AB, 0)} + ${t(-M.W_AB, 0)} \\ &= ${t(M.Q_AB, 0)}\ \text{J}\end{aligned}`)}</div>
      <p>熱 ${f(M.Q_AB, 0)} J のうち、${f(M.DU_AB, 0)} J は速くなった原子として気体に残り（温度が ${f(M.T_A, 0)} K から ${f(M.T_B, 0)} K に上がります）、${f(-M.W_AB, 0)} J は重りを持ち上げる仕事として出ていきます。A まで冷やして戻すと、すべての項の符号が変わります。</p>`,
    cam: { target: [ST.piston - 3.7, -0.6, 0], az: 12, el: 8, dist: 25 }, lit: 'bars', look: {}, scene: 'piston',
    fig: "熱、仕事、内部エネルギー",
  },
  {
    kicker: '16.6', title: "PV図上の過程", sub: "経路の下の面積が仕事",
    body: `
      <p class="lede">気体の状態は、圧力–体積のグラフ上の1点です。過程は、ある点から別の点への経路です。仕事の大きさは経路の下の面積です。</p>
      <div class="eq">${tex(String.raw`|W| = \text{area under the } P\text{–}V \text{ curve}`)}</div>
      <p>右へ動く（膨張する）と気体にされた仕事は負、左へ動く（圧縮する）と正です。温度が一定の曲線<b>等温線</b>は双曲線で、<i>PV</i> = 一定です。原点から遠い等温線ほど高温です。単原子分子気体では <i>U</i> = (3/2)<i>PV</i> なので、ΔU は両端の点から読み取れます。</p>
      <p>状態 A（${f(M.PV.PA, 0)} kPa、${L(M.PV.VA)}）からの4つの過程です。</p>
      <table class="data">
        <tr><th>過程</th><th>一定に保つもの</th><th><i>W</i> (J)</th><th>Δ<i>U</i> (J)</th><th><i>Q</i> (J)</th></tr>
        ${M.PROC.map(p => `<tr><td>${p.name}</td><td>${{ isobaric: "<i>P</i>", isothermal: "<i>T</i>", adiabatic: "<i>Q</i> = 0", isochoric: "<i>V</i>" }[p.key]}</td><td>${f(p.W, 0)}</td><td>${f(p.dU, 0)}</td><td>${f(p.Q, 0)}</td></tr>`).join('')}
      </table>
      <ul><li><b>定圧</b>（圧力一定）：水平な経路で、<i>W</i> = −<i>P</i>Δ<i>V</i> = −(${f(M.PV.PA, 0)} kPa)(${f((M.PV.VB - M.PV.VA) / 1000, 3)} m³)。</li>
      <li><b>定積</b>（体積一定）：面積のない垂直な経路なので、<i>W</i> = 0、Δ<i>U</i> = <i>Q</i>。</li>
      <li><b>等温</b>（温度一定）：等温線に沿うので、Δ<i>U</i> = 0、<i>Q</i> = −<i>W</i>。した仕事の1ジュールごとに、熱が1ジュール入ってきます。</li>
      <li><b>断熱</b>（熱の出入りなし、<i>Q</i> = 0）：Δ<i>U</i> = <i>W</i>。膨張すると、気体は自分の内部エネルギーを使って仕事をして冷えるので、経路は等温線より急に下がります。</li></ul>
      <p>同じ始状態と終状態でも、異なる経路でつなぐと <i>W</i> と <i>Q</i> は異なりますが、Δ<i>U</i> は両端の状態だけで決まります。</p>`,
    cam: { target: [ST.pv - 0.3, -0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'pvNow', look: {}, scene: 'pv',
    fig: "1つの状態からの4つの過程",
  },
  {
    kicker: '16.7', title: "比熱と熱伝導率", sub: "温めるのに必要な熱、熱の通り抜ける速さ",
    body: `
      <p class="lede">物体の温度を変えるのに必要な熱は、質量と温度変化に比例します。</p>
      <div class="eq">${tex(String.raw`Q = mc\,\Delta T`)}</div>
      <p><b>比熱</b> <i>c</i> は、1 kg を 1 K（または 1 °C）温めるのに必要なエネルギーです。物質に固有の値で、どの試料でも同じです。ここでは、温度によって変わらないものとします。</p>
      <table class="data">
        <tr><th>物質</th>${Object.keys(M.C_SP).map(k => `<td>${k}</td>`).join('')}</tr>
        <tr><th><i>c</i> (J/(kg·K))</th>${Object.values(M.C_SP).map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <p><b>例。</b>水とアルミニウムにそれぞれ ${f(M.HEAT.m, 3)} kg ずつ ${f(M.HEAT.Q / 1000, 1)} kJ を加えると、水は Δ<i>T</i> = ${f(M.HEAT.Q, 0)}/((${f(M.HEAT.m, 3)})(${M.C_SP.water})) = ${f(M.heatDT(M.HEAT.Q, 'water'))} K、アルミニウムは ${f(M.heatDT(M.HEAT.Q, 'aluminum'))} K 上がります。水の比熱が大きいので、水はゆっくり温まり、ゆっくり冷えます。</p>
      <p>熱は、板や棒の中を、物質と形で決まる割合で伝導します。</p>
      <div class="eq">${tex(String.raw`\frac{Q}{\Delta t} = \frac{kA\,\Delta T}{L}`)}</div>
      <p><i>A</i> は断面積、<i>L</i> は熱の伝わる長さ、Δ<i>T</i> はその両端の温度差、<i>k</i> は物質の<b>熱伝導率</b>です。銅は ${M.K_TH.copper}、アルミニウムは ${M.K_TH.aluminum}、ガラスは ${f(M.K_TH.glass, 2)}、木は ${f(M.K_TH.wood, 2)} W/(m·K) です。</p>
      <p><b>例。</b><i>A</i> = ${sci(M.ROD.A, 1)} m²、<i>L</i> = ${f(M.ROD.L, 2)} m の銅の棒が、${M.ROD.TH} °C と ${M.ROD.TC} °C をつないでいます。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{Q}{\Delta t} &= \frac{(${M.ROD.k})(${tsci(M.ROD.A, 1)})(${M.ROD.TH - M.ROD.TC})}{${f(M.ROD.L, 2)}} \\ &= ${f(M.ROD_RATE)}\ \text{W}\end{aligned}`)}</div>
      <p>同じ形のガラスの棒なら、通る熱は ${f(M.ROD_GLASS, 4)} W にすぎません。面積を2倍にすると割合は2倍になり、長さを2倍にすると半分になります。</p>`,
    cam: { target: [ST.cond - 1.3, -0.4, 0], az: 6, el: 8, dist: 34 }, lit: 'rod', look: {}, scene: 'cond',
    fig: "同じ熱でも上がり方は違う、棒を伝わる熱",
  },
  {
    kicker: '16.8', title: "エントロピーと熱力学第二法則", sub: "エネルギーは広がり、広がったままでいる",
    body: `
      <p class="lede">仕切りを持ち上げると、気体は箱の空の半分へ広がります。そこへ押し込む力は何もなく、原子はただ動くだけです。${M.ENT.n} 個の原子が箱全体に広がる場合の数は、片側の半分に集まる場合の数よりはるかに多いのです。${M.ENT.n} 個すべてが同時に左半分に戻って見つかる確率は (½)<sup>${M.ENT.n}</sup>、およそ ${sci(M.ALL_LEFT, 0)} です。</p>
      <p><b>エントロピー</b>は、系のエネルギーが原子や空間にどれだけ広がっているかを測る量です。状態量であり、系の状態だけで決まり、どのようにそこへ至ったかには関係しません。放っておかれた系は、エントロピーが最大の状態、つまり平衡へ向かいます。</p>
      <p><b>熱力学第二法則</b>：孤立系の全エントロピーは減少しません。気体が広がる、熱が熱いほうから冷たいほうへ流れる、摩擦が起こるといった不可逆過程では増加します。理想的な可逆過程でだけ一定にとどまります。</p>
      <p>熱が熱いほうから冷たいほうへ自然に流れるのは、そのためです。2つの物体に広がったエネルギーのほうが、熱いほうに偏ったエネルギーよりエントロピーが大きいのです。</p>
      <p>孤立して<i>いない</i>系のエントロピーは、周囲のエントロピーが少なくともそれと同じだけ増えるなら、減ることがあります。冷凍庫で凍る水はエントロピーを失いますが、冷凍庫が台所へ出す熱は、台所のエントロピーをそれ以上に増やします。</p>`,
    cam: { target: [ST.entropy - 1.5, -0.2, 0], az: 10, el: 10, dist: 27 }, lit: 'sbar', look: {}, scene: 'entropy',
    fig: "気体が真空へ広がる",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const K = x => `${x.toFixed(0)} K`, J = x => `${f(x, 0)} J`;
export const PLATES = {
  gasbox: { text: `${M.KIN.T} K のアルゴン。各原子は、壁（実在の気体では別の原子）にぶつかるまで直線上を動き、弾性的にはね返ります。`, facts: () => [['temperature', K(M.KIN.T)], ['v_rms', `${f(M.V_KIN, 0)} m/s`], ['K_avg', `${sci(M.kAvg(M.KIN.T))} J`]] },
  tracer: { text: "追跡している1個の原子。はね返りの合間は速度（青）が一定で、壁では壁を横切る成分が逆向きになり、ほかの成分は変わりません。", facts: s => { const g = M.KIN_GAS[0], l = M.kinLaps(s.c); return [["x 方向に運動中", M.going(g, l) > 0 ? "右の壁に向かう" : "左の壁に向かう"], ["1周あたり右の壁に当たる回数", `${M.KIN_HITS}`]]; } },
  wall: { text: "はね返るたびに、原子の壁を横切る運動量が逆向きになるので、壁は 2mvₓ を受け取ります。力は、すべてのはね返りから1秒間に受け取る運動量で、圧力は単位面積あたりのその力です。", facts: () => [["正面衝突1回の押し", `${sci(M.DP_KIN)} kg·m/s`], ['P', 'F⊥/A']] },
  mbCold: { text: `${M.MB.T1} K のアルゴン原子の速さ。曲線の高さは各速さの原子の数で、曲線の下の面積は原子の総数です。`, facts: () => [["もっとも多い速さ", `${f(M.vPeak(M.MB.T1), 0)} m/s`], ['v_rms', `${f(M.vrms(M.MB.T1), 0)} m/s`]] },
  mbHot: { text: "温度が上がったり下がったりする同じ気体。熱いほど、ピークは速いほうへ動いて低くなり、曲線は広がります。面積、つまり原子の数は変わりません。", facts: s => [['T', K(M.mbT(s.c))], ['v_rms', `${f(M.vrms(M.mbT(s.c)), 0)} m/s`], ['K_avg', `${sci(M.kAvg(M.mbT(s.c)))} J`]] },
  vrms: { text: "二乗平均平方根速度：平均運動エネルギーをもつ原子の速さ。√T に比例するので、温度を4倍にすると2倍になります。", facts: s => [["現在の v_rms", `${f(M.vrms(M.mbT(s.c)), 0)} m/s`], ["300 K で", `${f(M.vrms(M.MB.T1), 0)} m/s`]] },
  rigid: { text: `気体 ${M.LAW.n.toFixed(3)} mol、${f(M.LAW_N / 1e23, 2)} × 10²³ 個の原子が、大きさの変わらない箱の中にあります。温めると原子が速くなり、壁をより強く、より頻繁に打ちます。`, facts: s => [['T', `${M.lawT(s.c).toFixed(0)} °C = ${(M.lawT(s.c) + M.K0).toFixed(0)} K`], ['P', `${f(M.lawP(M.lawT(s.c)) / 1000)} kPa`]] },
  pushes: { text: "気体が各壁におよぼす力。どの向きでも、1平方メートルあたり同じです。体積が一定なら、絶対温度に比例します。", facts: s => [['P', `${f(M.lawP(M.lawT(s.c)) / 1000)} kPa`]] },
  ptLine: { text: `${L(M.LAW.V)} の箱の中の ${M.LAW.n.toFixed(3)} mol の、0 °C から 100 °C の間で測った圧力と温度のグラフ。直線になります。`, facts: () => [["0 °C で", `${f(M.lawP(0) / 1000)} kPa`], ["100 °C で", `${f(M.lawP(100) / 1000)} kPa`]] },
  ptLine2: { text: `同じ箱の中の気体が半分：どの温度でも圧力は半分。傾きは異なりますが、0 になる点は同じです。`, facts: () => [["0 °C で", `${f(M.lawP(0, M.LAW.n2) / 1000)} kPa`], ["100 °C で", `${f(M.lawP(100, M.LAW.n2) / 1000)} kPa`]] },
  zero: { text: "2本の直線は、延ばすとどちらも同じ温度 −273 °C で圧力が 0 になります。どんな気体でもそうです。これが絶対零度、0 K で、ケルビンの目盛りの 0 です。", facts: () => [["絶対零度", `−${M.K0} °C = 0 K`]] },
  blockA: { text: `熱いほうのブロック。原子は決まった位置のまわりで振動していて、ブロック B よりも激しく、接触面では B の原子にエネルギーを渡します。`, facts: s => [['temperature', `${f(M.tA(s.c))} °C`]] },
  blockB: { text: "冷たいほうのブロックで、A と同じ金属、同じ質量。A が失うエネルギーとちょうど同じだけを受け取ります。", facts: s => [['temperature', `${f(M.tB(s.c))} °C`]] },
  flow: { text: "熱いほうから冷たいほうへの、エネルギーの正味の流れ。温度差が最大のときにもっとも大きく、温度が等しくなると止まります。これが熱平衡です。", facts: s => [["A − B", `${f(M.tA(s.c) - M.tB(s.c))} °C`], ["正味の流れ", M.tA(s.c) - M.tB(s.c) > 0.5 ? "A → B" : "なし：平衡"]] },
  tgraph: { text: "2つの温度と時間のグラフ。最初は速く、そのあとゆっくりと、同じ最終温度に近づきます。", facts: s => [['A', `${f(M.tA(s.c))} °C`], ['B', `${f(M.tB(s.c))} °C`], ['final', `${M.T_EQ} °C`]] },
  cylinder: { text: `単原子分子の理想気体 ${P.n.toFixed(3)} mol。内部エネルギーは原子の運動エネルギーだけで U = (3/2)nRT なので、温度とともに上がったり下がったりします。`, facts: s => [['V', L(M.pistV(s.c))], ['T', K(M.pistT(s.c))], ['U', J(1.5 * P.n * M.R * M.pistT(s.c))]] },
  piston: { text: `重りをのせた自由に動くピストン。気体がどうなっても、重りが圧力を ${f(P.P / 1000, 0)} kPa に保ちます。この過程は定圧です。`, facts: s => [['P', `${f(P.P / 1000, 0)} kPa`], ['V', L(M.pistV(s.c))]] },
  heatQ: { text: "A から B へ膨張する間は気体に熱が入り、圧縮されて戻る間は熱が出ていきます。", facts: s => [["A からの Q", J(M.pistQ(M.pistV(s.c)))]] },
  bars: { text: "状態 A からの熱力学第一法則：入ってくる熱（Q）と気体にされた仕事（W）の和が、内部エネルギーの変化（ΔU）です。膨張するとき W は負で、気体は重りを持ち上げる仕事をします。", facts: s => { const v = M.pistV(s.c); return [['Q', J(M.pistQ(v))], ['W', J(M.pistW(v))], ["ΔU = Q + W", J(M.pistDU(v))]]; } },
  pvPath: { text: "気体の状態を、圧力–体積のグラフ上に表したもの。圧力が一定なら、水平な線に沿って動き、膨張するにつれてより高温の等温線を横切ります。", facts: s => [['P', `${f(P.P / 1000, 0)} kPa`], ['V', L(M.pistV(s.c))], ['T', K(M.pistT(s.c))]] },
  work: { text: "経路の下の面積：仕事の大きさ PΔV。膨張するとき、気体にされた仕事は負です。", facts: s => [['W', J(M.pistW(M.pistV(s.c)))]] },
  isobaric: { text: "圧力一定。気体は膨張して温まります。入る熱は、U の増加と気体がする仕事の和です。", facts: () => [['W', J(PR.isobaric.W)], ['ΔU', J(PR.isobaric.dU)], ['Q', J(PR.isobaric.Q)]] },
  isothermal: { text: "温度一定で、等温線 PV = 一定に沿います。U は変わらないので、入る熱は気体がする仕事に等しくなります。", facts: () => [['W', J(PR.isothermal.W)], ['ΔU', "0 J"], ['Q', J(PR.isothermal.Q)]] },
  adiabatic: { text: "熱の出入りはありません。気体は自分の内部エネルギーを使って仕事をするので冷え、経路は等温線の下へ下がります。", facts: () => [['W', J(PR.adiabatic.W)], ['ΔU', J(PR.adiabatic.dU)], ['Q', "0 J"]] },
  isochoric: { text: "体積一定：垂直な経路で、面積がなく、仕事もありません。熱はすべて U に出入りします。", facts: () => [['W', "0 J"], ["ΔU = Q", J(PR.isochoric.dU)]] },
  pvNow: { text: "今実行している過程と、その経路の下の面積、つまり仕事の大きさ。A から出ていき、同じ経路を戻る逆過程では、すべての符号が変わります。", facts: s => { const p = M.PROC[M.pvStage(s.c)], u = M.pvU(s.c); return [['process', p.name], ["ここまでの W", J(M.pvWork(p, u))], ["合計の W", J(p.W)]]; } },
  water: { text: `水 ${M.HEAT.m.toFixed(3)} kg。比熱が大きいので、同じ熱でもっとも温度が上がりません。`, facts: s => [["入る Q", `${f(M.heatQ(s.c) / 1000, 2)} kJ`], ['ΔT', `${f(M.heatDT(M.heatQ(s.c), 'water'))} K`], ['c', `${M.C_SP.water} J/(kg·K)`]] },
  alum: { text: `アルミニウム ${M.HEAT.m.toFixed(3)} kg。水と同じ熱で、水の ${f(M.C_SP.water / M.C_SP.aluminum, 2)} 倍も温度が上がります。`, facts: s => [["入る Q", `${f(M.heatQ(s.c) / 1000, 2)} kJ`], ['ΔT', `${f(M.heatDT(M.heatQ(s.c), 'aluminum'))} K`], ['c', `${M.C_SP.aluminum} J/(kg·K)`]] },
  hot: { text: `${M.ROD.TH} °C に保たれた熱源：冷えることなく熱を供給します。`, facts: () => [['T', `${M.ROD.TH} °C`]] },
  cold: { text: `${M.ROD.TC} °C に保たれた熱源：温まることなく熱を吸収します。`, facts: () => [['T', `${M.ROD.TC} °C`]] },
  rod: { text: "熱は棒に沿って、原子から原子へと、熱い端から冷たい端へ伝導します。定常状態では、毎秒どの断面にも同じエネルギーが通ります。", facts: () => [["Q/Δt = kAΔT/L", `${f(M.ROD_RATE)} W`], ["k（銅）", `${M.ROD.k} W/(m·K)`], ["代わりにガラスなら", `${f(M.ROD_GLASS, 4)} W`]] },
  gradient: { text: "棒に沿った温度は、熱いほうから冷たいほうへ直線的に下がります。傾きが急なほど（ΔT が大きく、L が短いほど）、熱は速く流れます。", facts: () => [['ΔT/L', `${f((M.ROD.TH - M.ROD.TC) / M.ROD.L, 0)} K/m`]] },
  expand: { text: `原子 ${M.ENT.n} 個。仕切りがなくなると、行き来を妨げるものはなく、原子は箱全体に広がり、広がったままです。`, facts: s => [["左半分", `${M.entLeft(s.c)}`], ["右半分", `${M.ENT.n - M.entLeft(s.c)}`]] },
  partition: { text: "仕切りを持ち上げても、気体に仕事をせず、熱も加えません。広がりはひとりでに起こります。不可逆過程です。", facts: () => [] },
  sbar: { text: "気体のエントロピーは広がるにつれて増え、最大値、つまり平衡にとどまります。箱は孤立しているので、もう減ることはありません。", facts: s => [['spread', `${(100 * M.entSpread(s.c)).toFixed(0)}%`], ["すべてが左に戻る確率", `${sci(M.ALL_LEFT, 0)}`]] },
};
