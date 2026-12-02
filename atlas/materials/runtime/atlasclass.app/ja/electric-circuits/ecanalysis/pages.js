// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const t = x => g(x).replace('−', '-');   // inside tex
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const { N1, N2, N3, ME, SM } = M;

export const PAGES = [
  {
    kicker: "第3章", title: "節点解析とメッシュ解析", sub: "どんな回路も解ける、二つの体系的な方法",
    body: `
      <p class="lede">直列・並列の簡約は、すぐに限界がきます。節点電圧法とメッシュ電流法はいつでも使えます。どちらも回路を未知数一つにつき一本の連立一次方程式にして、手計算でもコンピューターでも解けるようにします。</p>
      <ul class="rules">
        <li><b>節点電圧法（節点解析）</b>は基準節点を決め、各節点で KCL を使って、ほかのすべての節点の電圧を求めます。</li>
        <li><b>メッシュ電流法</b>は平面回路の各窓に循環電流を割り当て、各メッシュで KVL を使ってそれらを求めます。</li>
      </ul>
      <p>図の回路には、未知の節点が一つ（赤、${g(M.MEV)} V）と、メッシュが二つ（青、${g(M.MEI[0])} A と ${g(M.MEI[1])} A）あります。どちらの未知数でも、ほかのすべての電圧と電流をオームの法則で求められます。この章では各方法と、その特殊な場合（二つの未知節点の間に挟まった電源や、従属電源）、そして二つの方法の使い分けを学びます。</p>
      <p>SPICE などの回路シミュレーターは、節点解析の一種（修正節点解析）を使って、数千の節点をもつ回路を解きます。</p>`,
    cam: cam('open', 16, { az: -8, el: 4 }), lit: 'opCircuitNode', look: {}, scene: 'open',
    fig: "節点一つか、メッシュ二つか",
  },
  {
    kicker: '3.1', title: "節点電圧法", sub: "一つを除くすべての節点で KCL",
    body: `
      <p class="lede">手順：</p>
      <ol class="rules">
        <li><b>基準節点</b>（接地、0 V）を選びます。たいていは枝が最も多い節点です。</li>
        <li>それ以外の各節点の電圧を、基準に対する値として <i>v</i><sub>1</sub>, <i>v</i><sub>2</sub>, … と置きます。</li>
        <li>それらの節点で KCL を書き、各抵抗の電流を節点電圧で表します。節点 <i>j</i> から節点 <i>k</i> へ抵抗 <i>R</i> を通って流れる電流は (<i>v<sub>j</sub></i> − <i>v<sub>k</sub></i>)/<i>R</i> です。</li>
        <li>方程式を解きます。</li>
      </ol>
      <p>図では、各節点から抵抗を通って出ていく電流の合計が、その節点に入る電源電流に等しくなります。</p>
      <div class="eq">${tex(String.raw`\text{node 1: } \frac{v_1}{${N1.R1}} + \frac{v_1 - v_2}{${N1.R2}} = ${N1.Ia} \qquad \text{node 2: } \frac{v_2 - v_1}{${N1.R2}} + \frac{v_2}{${N1.R3}} = ${N1.Ib}`)}</div>
      <p>まとめると、方程式には覚えておく価値のあるパターンがあります。対角成分には各節点につながるコンダクタンスの和、非対角成分には二つの節点をつなぐコンダクタンスにマイナスをつけたもの、右辺には各節点に入る電源電流が並びます。</p>
      <div class="eq">${tex(String.raw`\begin{bmatrix} \tfrac{1}{${N1.R1}} + \tfrac{1}{${N1.R2}} & -\tfrac{1}{${N1.R2}} \\ -\tfrac{1}{${N1.R2}} & \tfrac{1}{${N1.R2}} + \tfrac{1}{${N1.R3}} \end{bmatrix}\begin{bmatrix} v_1 \\ v_2 \end{bmatrix} = \begin{bmatrix} ${N1.Ia} \\ ${N1.Ib} \end{bmatrix}`)}</div>
      <p>解くと <i>v</i><sub>1</sub> = <b>${g(M.N1V[0])} V</b>、<i>v</i><sub>2</sub> = <b>${g(M.N1V[1])} V</b> です。節点1で確かめましょう。${g(M.N1V[0])}/${N1.R1} + (${g(M.N1V[0])} − ${g(M.N1V[1])})/${N1.R2} = ${g(M.N1V[0] / N1.R1)} − ${g((M.N1V[1] - M.N1V[0]) / N1.R2)} = ${N1.Ia} A。${N1.R2} Ω の抵抗を流れる電流は ${g((M.N1V[1] - M.N1V[0]) / N1.R2)} A で、節点2から節点1へ流れます。</p>`,
    cam: cam('nodal', 16, { az: 6 }), lit: 'ndNodes', look: {}, scene: 'nodal',
    fig: "未知の節点が二つ",
  },
  {
    kicker: '3.2', title: "電圧源とスーパーノード", sub: "電源が二つの未知節点をつなぐとき",
    body: `
      <p class="lede">基準節点につながった電圧源は、その節点の電圧を決めるだけで、未知数が一つ減ります。<b>基準でない二つの節点の間</b>にある電圧源は厄介です。その電流をオームの法則では書けないので、どちらか一方の節点だけで KCL を書くと未知数が一つ余分になります。</p>
      <p>解決策は<b>スーパーノード</b>です。二つの節点と電源をまとめて境界で囲み、その領域全体で KCL を書きます（電源の電流は領域の内側にとどまります）。そして電源が二本目の式を与えます。</p>
      <div class="eq">${tex(String.raw`\text{supernode: } \frac{v_1}{${N2.R1}} + \frac{v_2}{${N2.R2}} = ${N2.I} \qquad \text{source: } v_2 - v_1 = ${N2.Vs}`)}</div>
      <p><i>v</i><sub>2</sub> = <i>v</i><sub>1</sub> + ${N2.Vs} を代入すると：</p>
      <div class="eq">${tex(String.raw`\frac{v_1}{${N2.R1}} + \frac{v_1 + ${N2.Vs}}{${N2.R2}} = ${N2.I} \;\Rightarrow\; v_1 = ${g(M.N2V[0])}\ \text{V},\quad v_2 = ${g(M.N2V[1])}\ \text{V}`)}</div>
      <p>これで電源の電流は簡単に求まります。${g(M.N2V[1])}/${N2.R2} = ${g(-M.N2IS)} A が + 端子から ${N2.R2} Ω を通って出ていくので、電源は ${g(N2.Vs * -M.N2IS)} W を供給します。${N2.I} A の電流源の ${N2.I} A は、${g(M.N2V[0] / N2.R1)} A が ${N2.R1} Ω へ、${g(-M.N2IS)} A が電圧源へと分かれて流れます。</p>`,
    cam: cam('supernode', 16, { az: -6 }), lit: 'snBoundary', look: {}, scene: 'supernode',
    fig: "スーパーノード",
  },
  {
    kicker: '3.3', title: "従属電源", sub: "もう一本の式：制御変数",
    body: `
      <p class="lede">従属電源は、独立電源と同じように、その記号（ここでは ${N3.beta}<i>i<sub>x</sub></i>）を使って節点方程式に書き入れます。そのうえで、制御変数を節点電圧で表す式をもう一本加えます。</p>
      <p>図では、電流制御電流源が ${N3.beta}<i>i<sub>x</sub></i> を節点2に流し込みます。<i>i<sub>x</sub></i> は最初の ${N3.R1} Ω の抵抗を流れる電流です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{node 1: }&\ \frac{v_1 - ${N3.Vs}}{${N3.R1}} + \frac{v_1 - v_2}{${N3.R2}} = 0 \\ \text{node 2: }&\ \frac{v_2 - v_1}{${N3.R2}} + \frac{v_2}{${N3.R3}} = ${N3.beta}i_x \\ \text{control: }&\ i_x = \frac{${N3.Vs} - v_1}{${N3.R1}} \end{aligned}`)}</div>
      <p>制御の式を代入して解くと、<i>v</i><sub>1</sub> = <b>${g(M.N3V[0])} V</b>、<i>v</i><sub>2</sub> = <b>${g(M.N3V[1])} V</b>、<i>i<sub>x</sub></i> = ${g(M.N3IX)} A なので、従属電源は ${g(N3.beta * M.N3IX)} A を供給します。</p>
      <p>節点2で確かめましょう。${g((M.N3V[1] - M.N3V[0]) / N3.R2)} + ${g(M.N3V[1] / N3.R3)} = ${g(N3.beta * M.N3IX)}。従属電源があると一つ変わる点があります。係数行列がもう対称ではなくなり、3.1 のきれいな「コンダクタンスの和」のパターンは成り立たなくなります。</p>`,
    cam: cam('dependent', 16, { az: 6 }), lit: 'dpSource', look: {}, scene: 'dependent',
    fig: "節点解析での従属電源",
  },
  {
    kicker: '3.4', title: "メッシュ電流法", sub: "すべての窓で KVL",
    body: `
      <p class="lede"><b>メッシュ</b>とは、内側にほかの閉路を含まない閉路、つまり平面的な回路図の窓のことです。各メッシュに、そのまわりを回る電流を割り当てます（慣例では時計回り）。二つのメッシュに共有される枝には、それぞれの電流の差が流れます。</p>
      <ol class="rules">
        <li>メッシュ電流 <i>i</i><sub>1</sub>, <i>i</i><sub>2</sub>, … を割り当てます。</li>
        <li>各メッシュを一周して KVL を書きます。各抵抗の電圧は、<i>R</i> に正味の電流をかけたものです。</li>
        <li>解きます。</li>
      </ol>
      <p>メッシュ1を時計回りにたどると ${ME.V1} V の電源は電圧の上昇です。メッシュ2では ${ME.V2} V の電源を − から入って + から出るので、これも上昇です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{mesh 1: }&\ ${ME.R1}i_1 + ${ME.R2}(i_1 - i_2) = ${ME.V1} \\ \text{mesh 2: }&\ ${ME.R2}(i_2 - i_1) + ${ME.R3}i_2 = ${ME.V2} \end{aligned}`)}</div>
      <p>節点法のパターンの鏡写しです。対角成分には各メッシュ一周の抵抗の合計（${ME.R1 + ME.R2} Ω と ${ME.R2 + ME.R3} Ω）、非対角成分には共有される抵抗（${ME.R2} Ω）にマイナスをつけたものが並びます。解くと <i>i</i><sub>1</sub> = <b>${g(M.MEI[0])} A</b>、<i>i</i><sub>2</sub> = <b>${g(M.MEI[1])} A</b> です。</p>
      <p>共有された ${ME.R2} Ω には <i>i</i><sub>1</sub> − <i>i</i><sub>2</sub> = ${g(M.MER2)} A が下向きに流れるので、その上の節点は ${ME.R2} × ${g(M.MER2)} = ${g(M.MEV)} V です。図では、内側の電荷の流れは外側の二倍の速さで動きます。${g(M.MEI[0])} A に対して ${g(M.MEI[1])} A です。</p>
      <p>メッシュ解析には平面回路、つまり配線が交差しないように描ける回路が必要です。節点解析はどんな回路にも使えます。</p>`,
    cam: cam('mesh', 16, { az: -6 }), lit: 'meCircuitLoops', look: {}, scene: 'mesh',
    fig: "二つのメッシュ電流",
  },
  {
    kicker: '3.5', title: "電流源とスーパーメッシュ", sub: "電源が二つのメッシュの間にあるとき",
    body: `
      <p class="lede">メッシュの外側の辺にある電流源は、そのメッシュ電流を決めてしまいます。<b>二つのメッシュに共有された</b>電流源は両端の電圧が未知なので、どちらかのメッシュで KVL を書くと未知数が一つ余分になります。</p>
      <p>スーパーノードの鏡写しが<b>スーパーメッシュ</b>です。共有された枝を飛ばして二つのメッシュをまとめて一周し、もう一本の式は電流源から得ます。</p>
      <div class="eq">${tex(String.raw`\text{supermesh: } ${SM.R1}i_1 + ${SM.R2}i_2 + ${SM.R3}i_2 = ${SM.V} \qquad \text{source: } i_2 - i_1 = ${SM.Is}`)}</div>
      <p>電流源は上向きで、<i>i</i><sub>2</sub> の向きと同じ、<i>i</i><sub>1</sub> とは逆なので、<i>i</i><sub>2</sub> − <i>i</i><sub>1</sub> となります。<i>i</i><sub>2</sub> = <i>i</i><sub>1</sub> + ${SM.Is} を代入すると：</p>
      <div class="eq">${tex(String.raw`${SM.R1}i_1 + ${SM.R2 + SM.R3}(i_1 + ${SM.Is}) = ${SM.V} \;\Rightarrow\; i_1 = ${g(M.SMI[0])}\ \text{A},\quad i_2 = ${g(M.SMI[1])}\ \text{A}`)}</div>
      <p>すると上側の節点電圧は ${g(SM.V)} − ${SM.R1}(${g(M.SMI[0])}) = ${g(M.SMV[0])} V と ${SM.R3}(${g(M.SMI[1])}) = ${g(M.SMV[1])} V で、電流源自身の電圧は ${g(M.SMV[0])} V です。</p>`,
    cam: cam('supermesh', 16, { az: 6 }), lit: 'smBoundary', look: {}, scene: 'supermesh',
    fig: "スーパーメッシュ",
  },
  {
    kicker: '3.6', title: "方法の選び方", sub: "まず式の数を数える",
    body: `
      <p class="lede">どちらの方法でも、答えはいつも同じです。式の数が少ないほうを選びましょう。</p>
      <ul class="rules">
        <li><b>節点法：</b>基準でない節点一つにつき一本の式。ただし電圧源一つにつき一本減ります（節点の電圧が決まるか、二つの節点が結ばれるため）。</li>
        <li><b>メッシュ法：</b>メッシュ一つにつき一本の式。ただし電流源一つにつき一本減ります。</li>
      </ul>
      <p>3.4 の回路にはメッシュが二つありますが、未知の節点は一つだけです。下側の配線を接地にすると、${ME.V1} V の電源が左の節点を ${ME.V1} V に、${ME.V2} V の電源（+ が下側）が右の節点を ${g(M.MEV3)} V に決めます。そのため節点法では、中央の節点 <i>v</i> について一本の式で済みます。</p>
      <div class="eq">${tex(String.raw`\frac{v - ${ME.V1}}{${ME.R1}} + \frac{v}{${ME.R2}} + \frac{v - (${t(M.MEV3)})}{${ME.R3}} = 0 \;\Rightarrow\; v = ${g(M.MEV)}\ \text{V}`)}</div>
      <p>メッシュ法の結果と一致します。${ME.R2} Ω × (${g(M.MEI[0])} − ${g(M.MEI[1])}) A = ${g(M.MEV)} V。目安として、電圧源が多い回路や並列の枝が多い回路は節点法に向き、直列の経路に電流源が多い回路や直列素子が多い回路はメッシュ法に向きます。節点電圧を問われたら節点法が直接求められ、枝の電流を問われたらメッシュ法のほうが早いことが多いです。</p>`,
    cam: cam('choose', 21, { az: -4 }), lit: 'chNodalNode', look: {}, scene: 'choose',
    fig: "同じ回路を、両方の方法で",
  },
];

export const PLATES = {
  opCircuit: { text: "8 V と 2 V の電源、三つの抵抗、二つの窓。", facts: () => [['node', `${g(M.MEV)} V`], ["i₁, i₂", `${g(M.MEI[0])}, ${g(M.MEI[1])} A`]] },
  opCircuitLoops: { text: "メッシュ電流は各窓のまわりを循環する。", facts: () => [['i₁', `${g(M.MEI[0])} A`], ['i₂', `${g(M.MEI[1])} A`]] },
  opCircuitNode: { text: "電源で電圧が決まらない唯一の節点。", facts: () => [['v', `${g(M.MEV)} V`]] },
  ndCircuit: { text: "二つの電流源が、4 Ω でつながれた二つの節点に電流を送り込む。", facts: () => [['sources', `${N1.Ia} A, ${N1.Ib} A`]] },
  ndNodes: { text: "未知の二つの節点電圧。それぞれ接地から測る。", facts: () => [['v₁', `${g(M.N1V[0])} V`], ['v₂', `${g(M.N1V[1])} V`], ["電流 2 → 1", `${g((M.N1V[1] - M.N1V[0]) / N1.R2)} A`]] },
  ndGround: { text: "基準節点。すべての節点電圧はここから測る。", facts: () => [['v', "0 V"]] },
  snCircuit: { text: "基準でない二つの節点の間にある 8 V の電源。", facts: () => [["v₂ − v₁", `${N2.Vs} V`]] },
  snBoundary: { text: "スーパーノード：内側の領域での KCL。電源自身の電流は打ち消し合う。", facts: () => [['leaving', `${g(M.N2V[0] / N2.R1)} + ${g(M.N2V[1] / N2.R2)} A`], ['entering', `${N2.I} A`]] },
  dpCircuit: { text: "16 V の電源、三つの抵抗、電流制御電流源。", facts: () => [['v₁', `${g(M.N3V[0])} V`], ['v₂', `${g(M.N3V[1])} V`]] },
  dpSource: { text: `CCCS：電流 i_x の ${N3.beta} 倍。`, facts: () => [['β', `${N3.beta}`], ['delivers', `${g(N3.beta * M.N3IX)} A`]] },
  dpIx: { text: "制御電流を節点電圧で表したもの。", facts: () => [['i_x', `${g(M.N3IX)} A`]] },
  meCircuit: { text: "二メッシュの回路。", facts: () => [["R₂ の電流", `${g(M.MER2)} A 下向き`]] },
  meCircuitLoops: { text: "時計回りのメッシュ電流。共有された 4 Ω にはその差が流れる。", facts: () => [['i₁', `${g(M.MEI[0])} A`], ['i₂', `${g(M.MEI[1])} A`], ["i₁ − i₂", `${g(M.MER2)} A`]] },
  smCircuit: { text: "二つのメッシュが共有する枝にある 2 A の電流源。", facts: () => [["i₂ − i₁", `${SM.Is} A`]] },
  smLoops: { text: "メッシュ電流。", facts: () => [['i₁', `${g(M.SMI[0])} A`], ['i₂', `${g(M.SMI[1])} A`]] },
  smBoundary: { text: "スーパーメッシュ：電流源を飛ばして外周を一周する KVL。", facts: () => [['drops', `${g(SM.R1 * M.SMI[0])} + ${g((SM.R2 + SM.R3) * M.SMI[1])} V`], ['source', `${SM.V} V`]] },
  chNodal: { text: "節点法の見方：外側の節点は電源で決まる。", facts: () => [['equations', `${M.COUNT.nodal}`]] },
  chNodalNode: { text: "唯一の未知数。", facts: () => [['v', `${g(M.MEV)} V`]] },
  chMesh: { text: "メッシュ法の見方：窓が二つ。", facts: () => [['equations', `${M.COUNT.mesh}`]] },
  chMeshLoops: { text: "メッシュ電流が二つ、式が二本。", facts: () => [['i₁', `${g(M.MEI[0])} A`], ['i₂', `${g(M.MEI[1])} A`]] },
};
