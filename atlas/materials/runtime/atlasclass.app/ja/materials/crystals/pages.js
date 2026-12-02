// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const C = M.CELLS, [cu, al, fe, w] = M.METALS, X = M.XRD;
const aCu = M.edge('fcc', cu[2]), rhoCu = M.density('fcc', cu[2], cu[3]);

export const PAGES = [
  {
    kicker: "第1章", title: "原子と結晶", sub: "原子はどう結合し、どう積み重なるか",
    body: `
      <p class="lede">銅線、鋼のはり、シリコンチップは、どれも結晶です。原子が、あらゆる方向に何十億回もくり返すパターンで積み重なっています。材料の振る舞いの多くは、原子そのものよりも、このパターンで決まります。</p>
      <p>図は、銅の最小のくり返し部分、つまり<b>単位格子</b>です。立方体の各角に原子が1個、各面の中心に1個ずつあります（赤）。原子を点まで縮めると立方体が見え、本当の大きさに戻すと原子どうしが接します。</p>
      <p>この章は、原子をつなぎとめる結合から始まり、金属に多い結晶構造を組み立て、どれほど密に詰まっているかを数え、単位格子だけから金属の密度を予測し、結晶の中の面と方向に名前をつけ、X 線がそのすべてをどう測るかを示します。最後は実際の固体、つまり多くの結晶が合わさって育ったものや、結晶がまったくないものです。</p>
    `,
    cam: { target: [ST.fcc, 0, 0], az: 30, el: 20, dist: 30 }, lit: 'fcccell', look: {}, scene: 'fcc',
    fig: "銅の単位格子",
  },
  {
    kicker: '1.1', title: "固体の結合", sub: "引力、斥力、そして井戸の底",
    body: `
      <p class="lede">遠く離れた2つの原子は、ほとんどお互いに気づきません。近づけると引き合い、近づけすぎると電子雲が重なって反発します。2つがつり合う距離が結合の長さです。</p>
      <p>図はイオン対のモデルで、Na<sup>+</sup>（青）は固定され、Cl<sup>−</sup>（赤）が動きます。そのエネルギーは、引力と斥力の和です。</p>
      <div class="eq">${tex(String.raw`E(r) = -\frac{A}{r} + \frac{B}{r^{n}},\qquad F = -\frac{dE}{dr}`)}</div>
      <p><i>A</i> = ${M.PAIR.A} eV·nm、<i>n</i> = ${M.PAIR.n} とします。正味の力は、曲線が平らなところでゼロになります。井戸の底の <i>r</i><sub>0</sub> = ${M.PAIR.r0} nm で、そこでの <i>E</i><sub>0</sub> = ${f(M.E0)} eV です。井戸の深さが<b>結合エネルギー</b>で、深い井戸は高い融点と硬い材料を意味し、狭くて急な井戸は高い弾性率を意味します。</p>
      <table class="data">
        <tr><th>結合</th><th>しくみ</th><th>例</th><th>エネルギー、方向性</th></tr>
        ${M.BONDS.map(b => `<tr>${b.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>材料の分類ごとに、主に頼る結合が1種類あります。金属は金属結合、セラミックスはイオン結合と共有結合、高分子は各鎖に沿った共有結合と鎖のあいだの二次結合です。</p>
    `,
    cam: { target: [ST.bond, 1.6, 0], az: 0, el: 4, dist: 42 }, lit: 'pair', look: {}, scene: 'bond',
    fig: "イオン対とそのエネルギー",
  },
  {
    kicker: '1.2', title: "単位格子", sub: "ほとんどの金属をつくる3つの立方体",
    body: `
      <p class="lede"><b>結晶</b>とは、<b>格子</b>、つまり3次元でくり返すパターンの上にある原子です。<b>単位格子</b>は、面と面を合わせて積み重ねると結晶全体を再現できる最小の箱です。ほとんどの金属は、3つの単純な構造のどれかをとります。</p>
      <table class="data">
        <tr><th>構造</th><th>格子あたりの原子数</th><th>配位数</th><th>例</th></tr>
        <tr><td>単純立方（SC）</td><td>${C.sc.n}</td><td>${C.sc.cn}</td><td>ポロニウムのみ</td></tr>
        <tr><td>体心立方（BCC）</td><td>${C.bcc.n}</td><td>${C.bcc.cn}</td><td>鉄（α）、クロム、タングステン</td></tr>
        <tr><td>面心立方（FCC）</td><td>${C.fcc.n}</td><td>${C.fcc.cn}</td><td>銅、アルミニウム、ニッケル、金</td></tr>
      </table>
      <p>格子あたりの原子を数えます。角の原子は8個の格子で共有されるので <sup>1</sup>⁄<sub>8</sub> と数え、面の原子（赤）は2個で共有されるので <sup>1</sup>⁄<sub>2</sub>、体心の原子（青）は1つの格子だけに属します。</p>
      <div class="eq">${tex(String.raw`n_\text{BCC} = 8\cdot\tfrac18 + 1 = 2,\qquad n_\text{FCC} = 8\cdot\tfrac18 + 6\cdot\tfrac12 = 4`)}</div>
      <p><b>配位数</b>は、各原子が接している最近接の原子の数です。隣が多いほど、密に詰まっています。</p>
    `,
    cam: { target: [ST.cells, 0, 0], az: 18, el: 18, dist: 44 }, lit: 'fcc', look: {}, scene: 'cells',
    fig: "単純立方、体心立方、面心立方",
  },
  {
    kicker: '1.3', title: "原子はどれほど密に詰まるか", sub: "半径から求める格子の辺と、充填率",
    body: `
      <p class="lede">原子を半径 <i>R</i> の剛体球とみなします。各格子では、原子が1本の線に沿って接し、それが格子の辺 <i>a</i> を決めます。</p>
      <p>BCC では、原子は角、中心、角を通る<b>体対角線</b>（赤、左）に沿って接します。<span class="nowrap">√3 <i>a</i> = 4<i>R</i></span>。FCC では、角、面の中心、角を通る<b>面対角線</b>（右）に沿って接します。<span class="nowrap">√2 <i>a</i> = 4<i>R</i></span>。</p>
      <div class="eq">${tex(String.raw`a_\text{BCC} = \frac{4R}{\sqrt3},\qquad a_\text{FCC} = 2R\sqrt2`)}</div>
      <p><b>原子充填率</b>は、格子のうち原子が占める割合です。</p>
      <div class="eq">${tex(String.raw`\text{APF} = \frac{n\cdot\frac43\pi R^3}{a^3}`)}</div>
      <p>単純立方は ${f(M.APF('sc'))}、BCC は ${f(M.APF('bcc'))}、FCC は ${f(M.APF('fcc'))} です。同じ大きさの球を並べて ${f(M.APF('fcc'))} を超える配置はなく、FCC は<b>最密充填</b>構造です。詰まり方は幾何学にとどまらず、最密充填面は、金属が曲がるときにすべる面です（第4章）。</p>
    `,
    cam: { target: [ST.packing, 0, 0], az: 22, el: 16, dist: 38 }, lit: 'fccdiag', look: {}, scene: 'packing',
    fig: "対角線に沿って接する球",
  },
  {
    kicker: '1.4', title: "単位格子から求める密度", sub: "1つの格子の質量を、1つの格子の体積で割る",
    body: `
      <p class="lede">結晶は単位格子のくり返しなので、結晶の密度は格子の密度です。1つの格子の中の原子の質量を、格子の体積で割ります。</p>
      <div class="eq">${tex(String.raw`\rho = \frac{nA}{V_C N_A}`)}</div>
      <p>格子あたり <i>n</i> 個の原子、<i>A</i> は原子量、<i>V<sub>C</sub></i> = <i>a</i><sup>3</sup>、<i>N<sub>A</sub></i> = ${M.NA.toExponential(3).replace('e+', ' × 10<sup>')}</sup> 個/mol です。</p>
      <p><b>例：銅。</b>FCC、<i>R</i> = ${cu[2]} nm、<i>A</i> = ${cu[3]} g/mol。すると <i>a</i> = 2<i>R</i>√2 = ${aCu.toFixed(4)} nm = ${(aCu * 1e-7).toExponential(3).replace('e-', ' × 10<sup>−')}</sup> cm なので、</p>
      <div class="eq">${tex(String.raw`\rho = \frac{(4)(${cu[3]})}{(${(aCu * 1e-7).toExponential(3).replace('e-', '\\times10^{-')}})^3\,\text{cm}^3\,(6.022\times10^{23})} = ${f(rhoCu)}\ \text{g/cm}^3`)}</div>
      <p>実測の密度は ${cu[4]} g/cm<sup>3</sup> です。</p>
      <table class="data">
        <tr><th>金属</th><th>構造</th><th><i>R</i> (nm)</th><th>予測した ρ</th><th>実測の ρ</th></tr>
        ${M.METALS.map(([n, k, R, A, rho]) => `<tr><td>${n}</td><td>${k.toUpperCase()}</td><td>${R}</td><td>${f(M.density(k, R, A))}</td><td>${rho}</td></tr>`).join('')}
      </table>
      <p>わずかなずれは実在のものです。実際の結晶には空孔と不純物があり（第2章）、剛体球の半径そのものも平均値だからです。</p>
    `,
    cam: { target: [ST.block, 0, 0], az: 28, el: 22, dist: 30 }, lit: 'onecell', look: {}, scene: 'block',
    fig: "結晶は1つの格子のくり返し",
  },
  {
    kicker: '1.5', title: "最密充填の積み重ね", sub: "同じ層から生まれる HCP と FCC",
    body: `
      <p class="lede">同じ大きさの球を机の上にできるだけ密に並べると、各球は6個の球に接します。これが<b>最密充填層</b> A です。次の層 B（青）は、A のくぼみの半分の上に乗ります。3番目の層には選択肢があります。</p>
      <p>もう一度 A の上に乗せると<b>A B A B …</b>になり、<b>六方最密充填</b>（HCP）構造（左）です。六角形の格子あたり ${M.HCP.n} 個の原子があり、理想的な高さと幅の比は <i>c</i>/<i>a</i> = ${M.HCP.ca.toFixed(3)} です。マグネシウム、チタン、亜鉛、コバルトは HCP です。</p>
      <p>A が覆っていないくぼみの上に乗せると<b>A B C A B C …</b>になります（C は赤、右）。これが FCC で、体対角線の方向から見たものです。その最密充填層が {111} 面です。</p>
      <p>どちらの積み重ねも、空間を満たす割合は同じ ${f(M.HCP_APF)} で、どちらも各原子に ${M.HCP.cn} 個の隣接原子があります。違いは、最密充填層がすべれる向きの数です。FCC には最密充填面の組が4つあり、HCP には1つしかありません。これが、FCC の銅とアルミニウムが室温で曲げやすく、HCP のマグネシウムが成形しにくい大きな理由です。</p>
    `,
    cam: { target: [ST.stack, 1.6, 0], az: 16, el: 24, dist: 36 }, lit: 'fccstack', look: {}, scene: 'stack',
    fig: "最密充填層を積み重ねる",
  },
  {
    kicker: '1.6', title: "方向と面", sub: "ミラー指数",
    body: `
      <p class="lede">すべり、回折、成長は、特定の方向と特定の面の上で起こるので、結晶にはそれぞれの「住所」が必要です。その住所が<b>ミラー指数</b>で、格子の辺を単位に測ります。</p>
      <p><b>方向</b> [<i>uvw</i>]（青）：終点の座標から始点の座標を引き、分数を消します。(1, 0, 0) から (0, 1, ½) へは (−1, 1, ½) なので、方向は [2̄21] です。バーは負の指数を表します。</p>
      <p><b>面</b> (<i>hkl</i>)（赤）：面が3つの軸を切る位置を読み、逆数をとり、分数を消します。軸に平行な面は、その軸を ∞ で切るので、指数は 0 になります。</p>
      <table class="data">
        <tr><th>切片</th><th>逆数</th><th>面</th></tr>
        ${M.PLANES.map(([n, ic]) => `<tr><td>${ic.map(v => v === Infinity ? '∞' : v === 0.5 ? '½' : v).join(', ')}</td><td>${M.millerOf(ic).join(', ')}</td><td>${n}</td></tr>`).join('')}
      </table>
      <p>面が原点を通るときは、先に原点を隣の角へずらします。平行な面は同じ指数になります。(100) は、格子の辺1つ分ずつ離れたすべての面です。同等な面の族は波括弧 {111} で、同等な方向の族は山括弧 ⟨110⟩ で書きます。</p>
    `,
    cam: { target: [ST.miller, 0, 0], az: 34, el: 22, dist: 30 }, lit: 'plane', look: {}, scene: 'miller',
    fig: "立方格子の中の面と方向",
  },
  {
    kicker: '1.7', title: "X 線回折", sub: "面の間隔を測る",
    body: `
      <p class="lede">X 線の波長は原子面の間隔に近く、10分の1ナノメートルほどなので、結晶は X 線を回折格子のように散乱します。連続する面で反射した線は、特定の角度でだけ同位相で出てきます。</p>
      <p>下の線は、赤い線分の分だけ長く進みます。その長さは 2<i>d</i> sin θ です。それが波長の整数倍のとき、線は強め合い、検出器はピークを見ます。これが<b>ブラッグの法則</b>です。</p>
      <div class="eq">${tex(String.raw`n\lambda = 2d_{hkl}\sin\theta,\qquad d_{hkl} = \frac{a}{\sqrt{h^2+k^2+l^2}}\ \text{(cubic)}`)}</div>
      <p><b>例。</b>α 鉄（BCC、<i>a</i> = ${X.a} nm）、コバルトの X 線 λ = ${X.lambda} nm、(220) 面、1次：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}d_{220} &= \frac{${X.a}}{\sqrt{8}} = ${M.D220.toFixed(4)}\ \text{nm}\\ \sin\theta &= \frac{${X.lambda}}{2(${M.D220.toFixed(4)})} = ${(X.lambda / (2 * M.D220)).toFixed(4)}\\ 2\theta &= ${(2 * M.THETA).toFixed(1)}^\circ\end{aligned}`)}</div>
      <p>回折計は 2θ を走査してピークを記録します。その角度から面の間隔がわかり、そこから構造と格子の辺がわかります。すべての面が回折するわけではありません。BCC では <i>h</i> + <i>k</i> + <i>l</i> が偶数の面だけが、FCC では <i>h</i>、<i>k</i>、<i>l</i> がすべて奇数か、すべて偶数の面だけが回折します。</p>
    `,
    cam: { target: [ST.bragg + 1.6, 0, 0], az: 0, el: 2, dist: 40 }, lit: 'extra', look: {}, scene: 'bragg',
    fig: "ブラッグ反射",
  },
  {
    kicker: '1.8', title: "結晶粒とガラス", sub: "多結晶と非晶質の固体",
    body: `
      <p class="lede">金属の鋳物は、1つの結晶ではありません。固まるとき、結晶は多くの点（<b>核</b>）から始まり、それぞれ自分の向きで成長して、ぶつかり合います。できあがった各結晶が<b>結晶粒</b>で、2つが出会うところが<b>結晶粒界</b>です。</p>
      <p>工学で使う金属とセラミックスの大半は<b>多結晶</b>です。結晶粒の大きさはふつう数マイクロメートルから数ミリメートルで、その大きさが重要です。粒が小さいほど、金属は強くなります（第4章）。境界がまったくない<b>単結晶</b>は、境界が害になる場面で使われます。シリコンウエハーや、ジェットエンジンのタービンブレードです。</p>
      <p>向きがばらばらの結晶粒からなる多結晶は<b>等方性</b>で、各結晶粒は単独では<b>異方性</b>であっても、どの方向でも同じ性質を示します。</p>
      <p>結晶化しない固体もあります。十分速く冷やしたり、分子がかさ高すぎて整列できなかったりすると、液体の乱れた状態のまま残り、長距離のパターンがまったくありません（右）。これが<b>非結晶</b>、つまり<b>非晶質</b>の固体で、窓ガラス、多くの高分子の一部、金属ガラスなどです。</p>
    `,
    cam: { target: [ST.grains + 0.6, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'grain', look: {}, scene: 'grains',
    fig: "成長する結晶粒と、ガラス",
  },
];

export const PLATES = {
  fcccell: { text: "銅の単位格子：面心立方。8個の角の原子はそれぞれ8個の格子で共有され、6個の面の原子（赤）はそれぞれ2個で共有される。格子あたり4個の原子。", facts: () => [['structure', 'FCC'], ["格子の辺 a", `${aCu.toFixed(4)} nm`], ["格子あたりの原子数", `${C.fcc.n}`]] },
  ecurve: { text: "イオン対の位置エネルギーと距離の関係：遠くでは引力（−A/r）が勝ち、近くでは斥力（B/rⁿ）が勝つ。力は傾きにマイナスをつけたもの。", facts: () => [['A', `${M.PAIR.A} eV·nm`], ['n', `${M.PAIR.n}`]] },
  well: { text: "極小：正味の力がゼロで、平衡の距離。その深さが結合エネルギー。", facts: () => [['r₀', `${M.PAIR.r0} nm`], ['E₀', `${f(M.E0)} eV`]] },
  pair: { text: "Na⁺（青）は固定され、Cl⁻（赤）が動く。矢印は Cl⁻ にはたらく正味の力。引力が勝つあいだは内向き、押しつぶされたときは外向き。", facts: s => { const r = M.bondR(M.U(s, 'bond')); return [['r', `${r.toFixed(3)} nm`], ['E', `${f(M.Epair(r))} eV`], ['force', M.Fpair(r) > 0 ? 'repulsive' : 'attractive']]; } },
  sc: { text: "単純立方：角にだけ原子がある。それぞれが6個の隣に接する。ゆるく詰まっていて、ポロニウムだけがこの構造。", facts: () => [["格子あたりの原子数", `${C.sc.n}`], ['coordination', `${C.sc.cn}`], ['APF', f(M.APF('sc'))]] },
  bcc: { text: "体心立方：角に加えて、中心に原子が1個（青）あり、8つの角すべてに接する。", facts: () => [["格子あたりの原子数", `${C.bcc.n}`], ['coordination', `${C.bcc.cn}`], ['APF', f(M.APF('bcc'))]] },
  fcc: { text: "面心立方：角に加えて、各面に原子が1個（赤）ずつある。各原子が12個の隣に接する。最密充填。", facts: () => [["格子あたりの原子数", `${C.fcc.n}`], ['coordination', `${C.fcc.cn}`], ['APF', f(M.APF('fcc'))]] },
  bcchard: { text: "実寸の球の BCC：角の原子どうしは接せず、中心の原子だけが接する。", facts: () => [['a', '4R/√3'], ['APF', f(M.APF('bcc'))]] },
  bccdiag: { text: "体対角線には、角、中心、角が並ぶ。半径4つ分で、長さは √3·a。", facts: () => [['√3·a', '4R']] },
  fcchard: { text: "実寸の球の FCC：各面の原子が、その面の4つの角に接する。", facts: () => [['a', '2R√2'], ['APF', f(M.APF('fcc'))]] },
  fccdiag: { text: "面対角線には、角、面の中心、角が並ぶ。半径4つ分で、長さは √2·a。", facts: () => [['√2·a', '4R']] },
  block: { text: `銅の小さな結晶：${4 ** 3} 個の単位格子。1ミリメートル角の実際の結晶には、約 10¹⁹ 個ある。`, facts: () => [["表示している格子", `${4 ** 3}`], ["予測した ρ", `${f(rhoCu)} g/cm³`]] },
  onecell: { text: "1つの単位格子：体積 a³ の中に、原子4個分の質量。格子の辺の整数倍だけ動かすと、まったく同じ位置に重なる。それが結晶であるということ。", facts: () => [['n', '4'], ['a³', `${(aCu ** 3).toFixed(5)} nm³`]] },
  hcp: { text: "六方最密充填：A B A B …。3番目の層が1番目の真上にくる。", facts: () => [['coordination', `${M.HCP.cn}`], ['APF', f(M.HCP_APF)], ["理想的な c/a", M.HCP.ca.toFixed(3)]] },
  fccstack: { text: "同じ層を A B C（C は赤）と積み重ねたもの：面心立方を体対角線の方向から見たところ。", facts: () => [['coordination', `${C.fcc.cn}`], ['APF', f(M.APF('fcc'))], ['layers', '{111}']] },
  cube: { text: "基準の格子：原点は角、軸は辺に沿い、すべての長さは格子の辺 a を単位とする。", facts: () => [['units', 'a']] },
  plane: { text: "面：切片 → 逆数 → 分数を消す。軸に平行なら切片は ∞、指数は 0。", facts: s => { const k = M.planeAt(M.U(s, 'miller')).k; return [['plane', M.PLANES[k][0]], ['intercepts', M.PLANES[k][1].map(v => v === Infinity ? '∞' : v).join(', ')]]; } },
  dir: { text: "方向：終点引く始点を、最小の整数に直して、角括弧に入れる。", facts: s => { const k = M.planeAt(M.U(s, 'miller')).k; return [['direction', k < 3 ? M.DIRS[k][0] : '[2̄21]']]; } },
  planes: { text: "原子の平行な面。間隔は d。立方晶では、d は a と指数だけで決まる。", facts: () => [["d（立方晶）", 'a/√(h²+k²+l²)']] },
  rays: { text: "X 線は θ で入り、θ で出る。反射したかのように。各面が少しずつ送り返し、同位相でなければ打ち消し合う。", facts: s => [['θ', `${M.braggTh(M.U(s, 'bragg')).toFixed(1)}°`]] },
  extra: { text: "下の線の余分な経路、2d sin θ。波長の整数倍なら回折ピーク。", facts: s => { const th = M.braggTh(M.U(s, 'bragg')); return [["2d sin θ", `${M.pathDiff(th).toFixed(2)} λ`], ["ここでのブラッグ角", `${M.BRAGG.theta.toFixed(0)}°`]]; } },
  intensity: { text: "角度を走査するときの検出器の記録：ほとんど何もなく、ブラッグの法則が成り立つところで鋭いピーク。", facts: () => [["ピークは", `θ = ${M.BRAGG.theta.toFixed(0)}°`]] },
  grains: { text: "凝固する多結晶：結晶がそれぞれ別の核から成長し、各格子がそれぞれの向きを向いたまま、結晶粒界で出会う。", facts: () => [['grains', `${M.GRAINS}`]] },
  grain: { text: "1つの結晶粒：単結晶。その境界は、格子が隣の格子とずれて出会うところ。", facts: () => [['inside', "1つの向き"]] },
  glass: { text: "非晶質の固体：隣の原子とはほぼ適切な間隔だが、くり返すパターンはない。", facts: () => [["長距離秩序", 'none']] },
};
