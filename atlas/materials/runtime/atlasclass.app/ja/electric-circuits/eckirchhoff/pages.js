// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const L = M.LAD;

export const PAGES = [
  {
    kicker: "第2章", title: "キルヒホッフの法則", sub: "節点での電流、閉路での電圧",
    body: `
      <p class="lede">オームの法則は一つの素子を表します。1845年にグスタフ・キルヒホッフが示した二つの法則は、素子のつながり方を表します。接合点に電荷はたまらないこと、そして閉じた経路を一周してもエネルギーは増えないことです。</p>
      <p>図は、この章で何度も戻ってくる回路、<b>はしご形回路</b>です。${L.V} V の電源から、直列に ${L.R1} Ω、接地へ ${L.R2} Ω、横に ${L.R3} Ω、接地へ ${L.R4} Ω がつながっています。青で示した節点電圧は ${g(M.V1)}、${g(M.V2)}、${g(M.V3)} V です。これらの求め方を、この章で順に見ていきます。</p>
      <ul class="rules">
        <li><b>節点、枝、閉路</b>：基本の用語</li>
        <li><b>キルヒホッフの電流則</b> (KCL) と<b>電圧則</b> (KVL)</li>
        <li><b>直列</b>と<b>並列</b>の抵抗、そして<b>分圧</b>と<b>分流</b></li>
        <li>回路網を一つの<b>合成抵抗</b>にまとめる方法と、直列でも並列でもない回路網のための <b>Δ–Y</b> 変換</li>
      </ul>`,
    cam: cam('open', 15, { az: -8, el: 4 }), lit: 'opLadder', look: {}, scene: 'open',
    fig: "はしご形回路",
  },
  {
    kicker: '2.1', title: "節点、枝、閉路", sub: "回路のつながり方を表す言葉",
    body: `
      <p class="lede"><b>枝</b>とは、端子が二つの一つの素子です。<b>節点</b>とは枝がつながる点で、理想的な導線でつながれたものは、どれだけ長くても一つの節点です。<b>閉路</b>とは、同じ節点を二度通らない閉じた経路です。</p>
      <p>はしご形回路には、<i>b</i> = ${M.COUNT.b} 本の枝（電源一つと抵抗四つ）と、<i>n</i> = ${M.COUNT.n} 個の節点があります。節点 1、2、3 と、すべて一つの節点である下側の配線です。下側の節点を<b>接地</b>、つまり 0 V の基準に選びます。</p>
      <p>すべての閉路が新しい情報をくれるわけではありません。<b>独立な</b>閉路の数は</p>
      <div class="eq">${tex(String.raw`l = b - n + 1 = ${M.COUNT.b} - ${M.COUNT.n} + 1 = ${M.LOOPS}`)}</div>
      <p>平面回路（配線が交差しないように描いた回路）では、独立な閉路を<b>メッシュ</b>、つまり図の中の空の窓にとれます。ここでは二つの青い閉路です。はしご全体を回る外側の閉路は三つ目の閉路ですが、二つのメッシュの和です。</p>
      <p>したがってはしご形回路には、独立な節点方程式が ${M.COUNT.n - 1} 本（基準を除く節点ごとに一本）、独立な閉路方程式が ${M.LOOPS} 本あり、合わせて ${M.COUNT.b} 本。未知の枝電流 ${M.COUNT.b} 個にそれぞれ一本ずつです。</p>`,
    cam: cam('nodes', 15, { az: 6 }), lit: 'ndNodes', look: {}, scene: 'nodes',
    fig: "節点、枝、メッシュ",
  },
  {
    kicker: '2.2', title: "キルヒホッフの電流則", sub: "節点に流れ込むものは流れ出る",
    body: `
      <p class="lede"><b>KCL：</b>どの節点でも、出ていく電流の代数和はゼロです。言い換えると、流入する電流は流出する電流に等しくなります。</p>
      <div class="eq">${tex(String.raw`\sum_{k} i_k = 0`)}</div>
      <p>電荷は保存され、節点にはためておけないので、これが成り立ちます。出ていく電流を正、入る電流を負として数えると、はしご形回路の節点2では：</p>
      <div class="eq">${tex(String.raw`-${g(M.I1)} + ${g(M.I2)} + ${g(M.I3)} = 0`)}</div>
      <p>${L.R1} Ω を通ってきた ${g(M.I1)} A は分かれます。${L.R2} Ω を下って ${g(M.I2)} A、${L.R3} Ω を通って先へ ${g(M.I3)} A です。図では、内側の電荷の流れは ${L.R2} Ω を通り、外側の流れは ${L.R3} Ω と ${L.R4} Ω を通ります。どちらも電源と ${L.R1} Ω を共有しています。</p>
      <p>KCL は、回路の一部を囲んだ任意の閉曲面（<b>スーパーノード</b>）でも成り立ちます。境界を横切るものの和はゼロです。節点2と3をまとめて囲むと、${g(M.I1)} A が入り、${L.R2} Ω と ${L.R4} Ω を通って ${g(M.I2)} + ${g(M.I3)} A が出ていきます。</p>
      <p>ここから二つのことがわかります。<b>直列</b>の素子（途中の節点に何もつながずに続くもの）には同じ電流が流れること。そして、電流源は開放回路と直列にはできないことです。</p>`,
    cam: cam('kcl', 15, { az: -6 }), lit: 'kclNode', look: {}, scene: 'kcl',
    fig: "節点2に集まる電流",
  },
  {
    kicker: '2.3', title: "キルヒホッフの電圧則", sub: "どの閉路でも、電圧の和はゼロ",
    body: `
      <p class="lede"><b>KVL：</b>どの閉じた閉路でも、電圧の代数和はゼロです。</p>
      <div class="eq">${tex(String.raw`\sum_{k} v_k = 0`)}</div>
      <p>電圧は電位の差なので、これが成り立ちます。閉路を一周すれば、出発点、つまり同じ電位に戻ります。グラフは、青い歩行者が外側の閉路を時計回りに進むときの電位を追っています。電源で ${L.V} V 上がり、そのあと各抵抗で下がります。</p>
      <div class="eq">${tex(String.raw`-${L.V} + ${g(M.V1 - M.V2)} + ${g(M.V2 - M.V3)} + ${g(M.V3)} = 0`)}</div>
      <p>各抵抗の電圧降下は <i>iR</i> です。${g(M.I1)} A × ${L.R1} Ω = ${g(M.V1 - M.V2)} V、${g(M.I3)} A × ${L.R3} Ω = ${g(M.V2 - M.V3)} V、${g(M.I3)} A × ${L.R4} Ω = ${g(M.V3)} V。理想的な導線では何も変わらず、グラフは水平のままです。</p>
      <p>符号の約束を守れば、和は正しくなります。一周するとき、電圧の − 端子から入って + 端子から出るなら足し（上昇）、+ から入るなら引きます（降下）。閉路をどちら向きにたどっても、同じ式の符号が反転するだけです。</p>
      <p>ここから二つのことがわかります。<b>並列</b>の素子（同じ二つの節点の間につながれたもの）は電圧が同じであること。そして、電圧源は短絡にはつなげないことです。</p>`,
    cam: cam('kvl', 24, { az: 6, dx: -0.2 }), lit: 'kvlCurve', look: {}, scene: 'kvl',
    fig: "外側の閉路をたどる",
  },
  {
    kicker: '2.4', title: "直列抵抗と分圧", sub: "電流は共通、電圧は分け合う",
    body: `
      <p class="lede">直列の抵抗には同じ電流 <i>i</i> が流れるので、KVL から <i>v</i> = <i>iR</i><sub>1</sub> + <i>iR</i><sub>2</sub> + ⋯ となり、次の一つの抵抗として働きます。</p>
      <div class="eq">${tex(String.raw`R_{\text{eq}} = R_1 + R_2 + \cdots + R_N`)}</div>
      <p>電源電圧は、抵抗に比例して分けられます。<i>R</i><sub>2</sub> の両端では：</p>
      <div class="eq">${tex(String.raw`v_{\text{out}} = \frac{R_2}{R_1 + R_2}\,v_s`)}</div>
      <p>これが<b>分圧</b>で、電子回路で最もよく使う結果の一つです。<i>v<sub>s</sub></i> = ${M.DIV.V} V、<i>R</i><sub>1</sub> = ${M.DIV.R1} kΩ、<i>R</i><sub>2</sub> = ${M.DIV.R2} kΩ のとき：</p>
      <div class="eq">${tex(String.raw`v_{\text{out}} = \frac{${M.DIV.R2}}{${M.DIV.R1} + ${M.DIV.R2}}(${M.DIV.V}) = ${g(M.VOUT)}\ \text{V}`)}</div>
      <p>図では <i>R</i><sub>2</sub> を ${g(0.25)} から 10 kΩ まで動かしています。<i>R</i><sub>2</sub> = <i>R</i><sub>1</sub> のとき <i>v</i><sub>out</sub> は電源の半分で、<i>R</i><sub>2</sub> が大きくなるにつれて電源電圧に近づきます。ポテンショメーター（滑り接点をもつ抵抗）は、比を手で決める分圧器です。</p>
      <p>この式は、出力から電流が引き出されないことを前提にしています。<i>R</i><sub>2</sub> の両端に負荷をつなぐと、それは並列になり、<i>v</i><sub>out</sub> が下がります。その扱い方は第4章で学びます。</p>`,
    cam: cam('divider', 23, { az: -6 }), lit: 'dvCurve', look: {}, scene: 'divider',
    fig: "分圧器とその出力",
  },
  {
    kicker: '2.5', title: "並列抵抗と分流", sub: "電圧は共通、電流は分け合う",
    body: `
      <p class="lede">並列の抵抗は電圧 <i>v</i> が共通なので、KCL から <i>i</i> = <i>v</i>/<i>R</i><sub>1</sub> + <i>v</i>/<i>R</i><sub>2</sub> + ⋯ となります。コンダクタンスは足し算です。</p>
      <div class="eq">${tex(String.raw`\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots \qquad R_1 \parallel R_2 = \frac{R_1R_2}{R_1 + R_2}`)}</div>
      <p>合成抵抗は、そのグループの最も小さい抵抗よりいつも小さくなります。入ってくる電流は<b>コンダクタンス</b>に比例して分けられるので、小さい抵抗のほうが大きな割合を受け持ちます。二つの抵抗では：</p>
      <div class="eq">${tex(String.raw`i_1 = \frac{R_2}{R_1 + R_2}\,i \qquad i_2 = \frac{R_1}{R_1 + R_2}\,i`)}</div>
      <p>たすき掛けに注意しましょう。<i>i</i><sub>1</sub> の分子には <i>R</i><sub>2</sub> がきます。図では、${M.CDIV.I} A が ${M.CDIV.Ra} Ω ∥ ${M.CDIV.Rb} Ω = ${g(M.CDIV_REQ)} Ω に入るので、電圧は ${g(M.CDIV_V)} V で、</p>
      <div class="eq">${tex(String.raw`i_{${M.CDIV.Ra}\Omega} = \frac{${M.CDIV.Rb}}{${M.CDIV.Ra} + ${M.CDIV.Rb}}(${M.CDIV.I}) = ${g(M.IA)}\ \text{A} \qquad i_{${M.CDIV.Rb}\Omega} = ${g(M.IB)}\ \text{A}`)}</div>
      <p>コンダクタンスが二倍なら電流も二倍です。赤い電荷の流れは、青い流れの二倍の速さで動きます。</p>`,
    cam: cam('cdivider', 15, { az: 6 }), lit: 'cdA', look: {}, scene: 'cdivider',
    fig: "分流",
  },
  {
    kicker: '2.6', title: "合成抵抗", sub: "直並列回路網を簡約する",
    body: `
      <p class="lede">直列と並列の組み合わせだけでできた回路網は、一段階ずつたたんで、一つの抵抗にできます。電源から最も遠い端から進めましょう。</p>
      <ol class="rules">
        <li><i>R</i><sub>3</sub> と <i>R</i><sub>4</sub> は同じ電流が流れるので直列：${L.R3} + ${L.R4} = ${M.R34} Ω。</li>
        <li>その ${M.R34} Ω と <i>R</i><sub>2</sub> は節点2と接地を共有するので並列：${L.R2} ∥ ${M.R34} = ${g(M.R234)} Ω。</li>
        <li>それと <i>R</i><sub>1</sub> は直列：${L.R1} + ${g(M.R234)} = <b>${g(M.REQ)} Ω</b>。</li>
      </ol>
      <p>電源から見ると ${g(M.REQ)} Ω なので、供給する電流は ${L.V}/${g(M.REQ)} = ${g(M.I1)} A です。今度は、分圧と分流を使って元に戻していきます。</p>
      <ul class="rules">
        <li>節点2の電圧は ${g(M.I1)} × ${g(M.R234)} = ${g(M.V2)} V（分圧では ${L.V} × ${g(M.R234)}/${g(M.REQ)}）</li>
        <li>分流で ${g(M.I1)} A は、${L.R2} Ω を通る ${g(M.I2)} A と、${L.R3} Ω と ${L.R4} Ω を通る ${g(M.I3)} A に分かれる</li>
        <li>節点3の電圧は ${g(M.I3)} × ${L.R4} = ${g(M.V3)} V</li>
      </ul>
      <p>これは、前のページで KCL と KVL によって確かめた数値です。この方法で簡約できない回路網（たとえばブリッジ）には、次のページの Δ–Y 変換か、第3章の体系的な方法を使います。</p>`,
    cam: cam('reduce', 26, { az: -4 }), lit: 'rdEq', look: {}, scene: 'reduce',
    fig: "三段階で簡約したはしご形回路",
  },
  {
    kicker: '2.7', title: "デルタ–スター変換", sub: "抵抗が直列でも並列でもないとき",
    body: `
      <p class="lede">節点 a、b、c の間に三角形に結ばれた三つの抵抗（<b>Δ</b>、すなわちパイ形）は、中心の点で結ばれた三つの抵抗（<b>Y</b>、すなわちT形）に置き換えられます。これらの節点から見た回路は何も変わりません。</p>
      <p>Δ の各抵抗は、向かい合う節点の名前で呼びます。<i>R<sub>a</sub></i> は b と c の間にあります。すると Y の各腕は、その節点に隣り合う二つの Δ の抵抗の積を、三つの和で割ったものになります。</p>
      <div class="eq">${tex(String.raw`R_1 = \frac{R_bR_c}{R_a + R_b + R_c} \quad R_2 = \frac{R_cR_a}{R_a + R_b + R_c} \quad R_3 = \frac{R_aR_b}{R_a + R_b + R_c}`)}</div>
      <p>${M.DELTA.Ra}、${M.DELTA.Rb}、${M.DELTA.Rc} Ω（和は ${M.DELTA.Ra + M.DELTA.Rb + M.DELTA.Rc} Ω）の Δ では、<i>R</i><sub>1</sub> = ${g(M.Y.R1)}、<i>R</i><sub>2</sub> = ${g(M.Y.R2)}、<i>R</i><sub>3</sub> = ${g(M.Y.R3)} Ω です。</p>
      <p>a と b から確かめましょう。Δ では、<i>R<sub>c</sub></i> が <i>R<sub>a</sub></i> + <i>R<sub>b</sub></i> と並列です：${M.DELTA.Rc} ∥ ${M.DELTA.Ra + M.DELTA.Rb} = ${g(M.RAB_DELTA)} Ω。Y では <i>R</i><sub>1</sub> + <i>R</i><sub>2</sub> = ${g(M.RAB_Y)} Ω。同じです。</p>
      <p>逆の Y から Δ への変換では、割り算の向きが変わります。Δ の各抵抗は、Y の腕の二つずつの積の和を、向かい合う Y の腕で割ったもの、${tex.inline(String.raw`R_a = (R_1R_2 + R_2R_3 + R_3R_1)/R_1`)} です。釣り合った回路網が最も簡単です。等しい三つの抵抗 <i>R</i> の Δ は、<i>R</i>/3 の Y になります（${M.EQUAL.R} Ω は ${M.EQUAL.Y} Ω になる）。</p>
      <p>この変換で、未知の抵抗を測るホイートストンブリッジのようなブリッジ回路が解けます。ブリッジの中の Δ を一つ Y に置き換えると、回路網が直並列になります。</p>`,
    cam: cam('deltay', 23, { az: 5 }), lit: 'dyY', look: {}, scene: 'deltay',
    fig: "Δ とそれと等価な Y",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opLadder: { text: "電源一つと抵抗四つ。青：各節点の接地に対する電圧。", facts: () => [["節点1", `${g(M.V1)} V`], ["節点2", `${g(M.V2)} V`], ["節点3", `${g(M.V3)} V`]] },
  ndBranches: { text: "各素子が一本の枝：電源と四つの抵抗。", facts: () => [["枝 b", `${M.COUNT.b}`]] },
  ndNodes: { text: "赤い点は節点を示す。下の二つは一本の導線上にあるので一つの節点：接地。", facts: () => [["節点 n", `${M.COUNT.n}`], ["KCL の式", `${M.COUNT.n - 1}`]] },
  ndLoops: { text: "二つのメッシュ。それらの KVL の式は独立で、ほかの閉路の式はそれらの和。", facts: () => [["b − n + 1", `${M.LOOPS}`]] },
  kclLadder: { text: "電荷の二つの流れ：内側は R₂ を通り、外側は R₃ と R₄ を通る。", facts: () => [["R₁ を通る", `${g(M.I1)} A`]] },
  kclNode: { text: "節点2。R₁ を通って来たものは、R₂ と R₃ を通って出ていく。", facts: () => [['in', `${g(M.I1)} A`], ['out', `${g(M.I2)} + ${g(M.I3)} A`], ["出ていく電流の和", '0']] },
  kclArrows: { text: "節点2での三つの電流の基準の向き。", facts: () => [['i₁', `${g(M.I1)} A`], ['i₂', `${g(M.I2)} A`], ['i₃', `${g(M.I3)} A`]] },
  kvlLadder: { text: "外側の閉路：電源、R₁、R₃、R₄ を通る。", facts: () => [['drops', `${g(M.V1 - M.V2)} + ${g(M.V2 - M.V3)} + ${g(M.V3)} V`], ['source', `${L.V} V`]] },
  kvlWalker: { text: "歩行者は、一回の実行ごとに外側の閉路を時計回りに一周する。", facts: s => [["ここでの電位", `${r(M.walkV(M.walkS(s.c)))} V`]] },
  kvlCurve: { text: "歩いた距離に対する電位：電源で上がり、各抵抗で下がり、導線に沿っては平ら。出発点に戻って終わる。", facts: () => [['rise', `${L.V} V`], ["電圧降下の合計", `${g(M.V1)} V`]] },
  kvlNow: { text: "歩行者の電位（接地を基準に）。", facts: s => [['potential', `${r(M.walkV(M.walkS(s.c)))} V`]] },
  dvSrc: { text: "直列の二つの抵抗にかかる電源。", facts: () => [['v_s', `${M.DIV.V} V`]] },
  dvR1: { text: "固定抵抗。", facts: () => [['R₁', `${M.DIV.R1} kΩ`]] },
  dvR2: { text: "動かす抵抗。24 V のうちその分担は R₂/(R₁ + R₂)。", facts: s => { const x = M.r2(s.c); return [['R₂', `${r(x)} kΩ`], ['v_out', `${r(M.vout(x))} V`]]; } },
  dvOut: { text: "R₂ の両端の出力端子。何もつながっていないので、電流は引き出されない。", facts: s => [['v_out', `${r(M.vout(M.r2(s.c)))} V`]] },
  dvCurve: { text: "R₂ に対する v_out。R₂ = R₁ で電源の半分。24 V には届かない。", facts: s => { const x = M.r2(s.c); return [['R₂', `${r(x)} kΩ`], ['v_out', `${r(M.vout(x))} V`]]; } },
  cdSrc: { text: "理想的な電流源：電圧によらず 6 A。", facts: () => [['i', `${M.CDIV.I} A`], ["両端の v", `${g(M.CDIV_V)} V`]] },
  cdA: { text: "小さいほうの抵抗が、大きい割合を受け持つ。", facts: () => [['R', `${M.CDIV.Ra} Ω`], ['i', `${g(M.IA)} A`]] },
  cdB: { text: "抵抗が二倍なら、電流は半分。", facts: () => [['R', `${M.CDIV.Rb} Ω`], ['i', `${g(M.IB)} A`]] },
  cdWires: { text: "どちらの抵抗も同じ二つの節点の間にある。", facts: () => [['v', `${g(M.CDIV_V)} V`], ['R_eq', `${g(M.CDIV_REQ)} Ω`]] },
  rdFull: { text: "第1段階：元のはしご形回路。", facts: () => [["R₁ … R₄", `${L.R1}, ${L.R2}, ${L.R3}, ${L.R4} Ω`]] },
  rdSeries: { text: "第2段階：R₃ と R₄ の直列。", facts: () => [["R₃ + R₄", `${M.R34} Ω`]] },
  rdPar: { text: "第3段階：それと R₂ の並列。", facts: () => [[`${L.R2} ∥ ${M.R34}`, `${g(M.R234)} Ω`]] },
  rdEq: { text: "第4段階：一つの抵抗。電源から見ると R_eq で、V/R_eq を供給する。", facts: () => [['R_eq', `${g(M.REQ)} Ω`], ['i', `${g(M.I1)} A`]] },
  dyDelta: { text: "Δ：各抵抗は向かい側の節点の名前で呼ぶ。", facts: () => [['R_a', `${M.DELTA.Ra} Ω`], ['R_b', `${M.DELTA.Rb} Ω`], ['R_c', `${M.DELTA.Rc} Ω`]] },
  dyY: { text: "等価な Y。各腕は、その節点に隣り合う二つの Δ の抵抗の積を和で割ったもの。", facts: () => [['R₁', `${g(M.Y.R1)} Ω`], ['R₂', `${g(M.Y.R2)} Ω`], ['R₃', `${g(M.Y.R3)} Ω`]] },
  dyNodes: { text: "三つの端子。どの二つの間でも、Δ と Y は同じ値を示す。", facts: () => [["R_ab (Δ)", `${g(M.RAB_DELTA)} Ω`], ["R_ab (Y)", `${g(M.RAB_Y)} Ω`]] },
};
