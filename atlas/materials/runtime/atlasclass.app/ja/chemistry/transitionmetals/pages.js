// The chapter, page by page (IB Chemistry Structure 3.1, HL: transition elements): text on the left, and for the figure
// on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 0) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const P = el => M.P3.find(p => p.el === el), D = el => M.DROW.find(d => d.el === el);
const H2O = M.CR[1], NH3 = M.CR[2];
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} \\times 10^{${e}}`; };
const E575 = M.H_PLANCK * M.C_LIGHT / (H2O.nm * 1e-9);

export const PAGES = [
  {
    kicker: "第12章", title: "遷移元素", sub: "副準位、錯体、色",
    body: `
      <p class="lede">遷移元素とは、原子またはイオンのd副殻が部分的にしか満たされていないdブロックの金属です。この一つの特徴が、複数の酸化数をとること、錯イオンをつくること、有色の化合物をつくること、そしてしばしば磁性をもつことを説明します。</p>
      <p>図では、銅(II)イオンが六つの水分子を集め、それぞれが電子対を一組ずつ与えます。次に四つの塩化物イオンが入れ替わり、さらに銀イオンが二つのアンモニア分子を抱えます。三つの錯イオン、三つの形です。</p>
      <p>この章はIB化学のHLの内容で、まず第一イオン化エネルギーに見られる副殻の証拠から始め、続いてdブロック第一列の電子配置、酸化数、錯イオン、その錯体が色をもつ理由、そして一部が磁場に引き寄せられる理由を追います。</p>`,
    cam: { target: [ST.cplx, 0.1, 0], az: 24, el: 14, dist: 19 }, lit: 'coordBonds', look: {}, scene: 'cplx',
    fig: "3つの錯イオン",
  },
  {
    kicker: "構造 3.1 · IB 化学 HL", title: "イオン化エネルギーの落ち込み", sub: "副準位の証拠",
    body: `
      <p class="lede">第3周期では、核電荷が増える一方で取り去る電子が同じ殻にあるため、第一イオン化エネルギーは増加します。しかし二度下がります。マグネシウムからアルミニウムへ、そしてリンから硫黄へです。</p>
      <p><b>Mg → Al</b>（${P("Mg").ie} → ${P('Al').ie} kJ mol<sup>−1</sup>、${M.DIPS.Al} の低下）。マグネシウムの外側の電子は3s<sup>2</sup>で、アルミニウムで最初に取り去られる電子は3p<sup>1</sup>です。3p副殻は3sよりエネルギーが高く、3p電子は3s電子に部分的に遮蔽されるため、取り去りやすくなります。</p>
      <p><b>P → S</b>（${P('P').ie} → ${P('S').ie} kJ mol<sup>−1</sup>、${M.DIPS.S} の低下）。リンは3p<sup>3</sup>で、三つの3p軌道に一つずつ電子があります。硫黄の4番目の3p電子は、すでに電子が入っている軌道で対をつくらなければなりません。対になった電子どうしの反発により、取り去りやすくなります。</p>
      <p>殻が単一のエネルギー準位であれば、どちらの落ち込みも起こりません。これらは、各殻が<b>副殻</b>（s、p、d…）に分かれ、各副殻が二個ずつ電子を収める軌道の集まりであることの証拠です。同じパターンは第2周期のBeからB、NからOでも現れます。</p>`,
    cam: { target: [ST.ie, 0.2, 0], az: 0, el: 6, dist: 28 }, lit: 'dips', look: {}, scene: 'ie',
    fig: "第3周期：上昇し、2か所で落ち込む",
  },
  {
    kicker: "構造 3.1 · IB 化学 HL", title: "d ブロックの第1列", sub: "4s のあとに 3d が満たされる",
    body: `
      <p class="lede">スカンジウム（<i>Z</i> = 21）から亜鉛（<i>Z</i> = 30）まででは、4sが満たされた後に電子が3d副殻に入ります。Scの[Ar] 3d<sup>1</sup> 4s<sup>2</sup>から、Znの[Ar] 3d<sup>10</sup> 4s<sup>2</sup>までです。</p>
      <p>二つの原子はこの規則から外れます。クロムは3d<sup>4</sup> 4s<sup>2</sup>ではなく${M.config(D("Cr"))}であり、銅は3d<sup>9</sup> 4s<sup>2</sup>ではなく${M.config(D("Cu"))}です。3dと4sのエネルギーが非常に近いため、3d副殻が半分または全部満たされた配置のほうがエネルギーが低くなります。</p>
      <p>これらの原子がイオンになるとき、<b>4s電子が先に失われます</b>。3dが占有されると、4sのほうがエネルギーの高い外側の副殻になるからです。</p>
      <div class="eq">${tex(String.raw`\text{Fe: [Ar]}\,3d^6\,4s^2 \;\rightarrow\; \text{Fe}^{2+}\text{: [Ar]}\,3d^6 \;\rightarrow\; \text{Fe}^{3+}\text{: [Ar]}\,3d^5`)}</div>
      <p>つまり、第一列のイオンの違いは3d電子の数だけで、その数d<sup><i>n</i></sup>が色と磁性を決めます。</p>`,
    cam: { target: [ST.dblock, -0.4, 0], az: 0, el: 6, dist: 24 }, lit: 'dBoxes', look: {}, scene: 'dblock',
    fig: "スカンジウムから亜鉛まで",
  },
  {
    kicker: "構造 3.1 · IB 化学 HL", title: "遷移元素とは何か", sub: "d 副準位が満たされていないこと",
    body: `
      <p class="lede"><b>遷移元素</b>とは、原子またはよく見られるイオンの一つにd副殻が不完全なものをもつ元素です。</p>
      <p>スカンジウム（3d<sup>1</sup>）は、唯一のイオンSc<sup>3+</sup>にd電子がなくても、原子によって遷移元素の条件を満たします。亜鉛は満たしません。原子は3d<sup>10</sup> 4s<sup>2</sup>で、唯一のイオンZn<sup>2+</sup>は3d<sup>10</sup>だからです。亜鉛の化合物は白く、亜鉛の酸化数は一つだけです。</p>
      <p>不完全なd副殻が、次のような特徴的な性質を生みます。</p>
      <ul><li><b>可変の酸化数</b>（次のページ）</li>
      <li><b>錯イオン</b>：配位子が金属イオンに結合したもの</li>
      <li><b>有色の化合物</b>：分裂したd軌道間の電子遷移によるもの</li>
      <li><b>触媒作用</b>：ハーバー法のFe、接触法のV<sub>2</sub>O<sub>5</sub>、水素化のNi、H<sub>2</sub>O<sub>2</sub>を分解するMnO<sub>2</sub></li>
      <li><b>磁性</b>：不対のd電子によるもの</li></ul>
      <p>ほかの金属と同じく、密度が大きく、硬く、融点も高く、4sと3dの両方からの非局在化した電子をもちます。</p>`,
    cam: { target: [ST.dblock + 1.0, -0.8, 0], az: 0, el: 6, dist: 20 }, lit: 'zinc', look: {}, scene: 'dblock',
    fig: "例外の亜鉛",
  },
  {
    kicker: "構造 3.1 · IB 化学 HL", title: "変化する酸化数", sub: "エネルギーが近い 4s 電子と 3d 電子",
    body: `
      <p class="lede">4sと3dの副殻はエネルギーが近いため、遷移元素は異なる数の電子を失って安定なイオンや化合物をつくることができます。つまり、複数の酸化数をもちます。</p>
      <p>すべての遷移元素が、二つの4s電子を失って+2を示します（常に+3であるスカンジウムを除く）。スカンジウムからマンガンまででは、最高の酸化数は4sと3dの電子の合計に等しくなります。Sc +3、Ti +4、V +5、Cr +6、Mn +7です。マンガンより後では、増える核電荷が3d電子をより強く引きつけるため、よく見られる最高の酸化数は下がります。</p>
      <p>高い酸化数は、金属が酸素と結合している酸化物やオキソ酸イオンに多く見られます。MnO<sub>4</sub><sup>−</sup>ではMnが+7、Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup>ではCrが+6です。</p>
      <p><b>例。</b>KMnO<sub>4</sub>では、Kは+1、各Oは−2なので、</p>
      <div class="eq">${tex(String.raw`+1 + x + 4(-2) = 0 \quad\Rightarrow\quad x = +7`)}</div>`,
    cam: { target: [ST.ox, 0, 0], az: 0, el: 6, dist: 27 }, lit: 'oxMarker', look: {}, scene: 'ox',
    fig: "酸化数、Sc から Zn",
  },
  {
    kicker: "構造 3.1 · IB 化学 HL", title: "錯イオン", sub: "配位子と配位結合",
    body: `
      <p class="lede"><b>錯イオン</b>とは、中心の金属イオンが、<b>配位子</b>と呼ばれる周囲の分子やイオンと結合したものです。各配位子は非共有電子対をもち、それを金属イオンの空の軌道に与えて<b>配位結合</b>（供与結合）をつくります。</p>
      <p>配位子はルイス塩基、金属イオンはルイス酸です。よく見られる配位子は、H<sub>2</sub>O、NH<sub>3</sub>、Cl<sup>−</sup>、OH<sup>−</sup>、CN<sup>−</sup>です。</p>
      <p><b>配位数</b>とは、金属イオンへの配位結合の数です。これが形を決めます。6は八面体で、[Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>がその例です。4は四面体または平面四角形で、[CuCl<sub>4</sub>]<sup>2−</sup>がその例です。2は直線形で、[Ag(NH<sub>3</sub>)<sub>2</sub>]<sup>+</sup>がその例です。</p>
      <p>錯体の電荷は、金属イオンの電荷と配位子の電荷の和です。<b>例。</b>[Fe(CN)<sub>6</sub>]<sup>3−</sup>：</p>
      <div class="eq">${tex(String.raw`x + 6(-1) = -3 \quad\Rightarrow\quad x = +3`)}</div>
      <p>したがって鉄(III)を含みます。[CuCl<sub>4</sub>]<sup>2−</sup>では${M.CPLX[1].charge} = <i>x</i> + 4(−1)なので、銅は+${M.oxOf(M.CPLX[1])}です。水配位子が中性の[Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>でも同じです。</p>`,
    cam: { target: [ST.cplx, 0.1, 0], az: 24, el: 14, dist: 19 }, lit: 'metalIon', look: {}, scene: 'cplx',
    fig: "配位子が入り、配位子が出る",
  },
  {
    kicker: "構造 3.1 · IB 化学 HL", title: "d 軌道の分裂", sub: "配位子が2つのエネルギー準位をつくる",
    body: `
      <p class="lede">自由なイオンでは、五つのd軌道は同じエネルギーをもちます。錯体では、配位子の電子対がd電子と反発し、軌道によって反発の強さが違うため、d軌道は二つの準位に<b>分裂</b>します。</p>
      <p>八面体錯体では、二つの軌道が配位子に真正面から向かってエネルギーが上がり、三つの軌道は配位子の間を向いて下がります。準位の間の差が分裂エネルギーΔ<sub>o</sub>です。</p>
      <p>下の準位に電子があり、上の準位に空きがあれば、この差に等しいエネルギーの光子を吸収して電子が昇位できます。<i>E</i> = <i>hc</i>/λです。図はCr<sup>3+</sup>（d<sup>3</sup>）を示しています。</p>
      <p><b>例。</b>[Cr(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup>は約${f(H2O.nm)} nmで最も強く吸収します。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= \frac{(6.63\times10^{-34})(3.00\times10^{8})}{${f(H2O.nm)}\times10^{-9}} = ${sci(E575)}\ \text{J} \\ \Delta_o &= ${sci(E575)} \times 6.02\times10^{23} = ${f(M.kJ(H2O.nm))}\ \text{kJ mol}^{-1}\end{aligned}`)}</div>
      <p>d電子のないイオン（Sc<sup>3+</sup>、d<sup>0</sup>）や、d副殻が満たされたイオン（Zn<sup>2+</sup>、Cu<sup>+</sup>、d<sup>10</sup>）はこの遷移ができないので、その化合物は無色または白色です。</p>`,
    cam: { target: [ST.split - 3.2, 0, 0], az: 0, el: 6, dist: 18 }, lit: 'gap', look: {}, scene: 'split',
    fig: "5つの軌道が2つの準位になる",
  },
  {
    kicker: "構造 3.1 · IB 化学 HL", title: "錯体の色", sub: "吸収される色と、見える色",
    body: `
      <p class="lede">錯体は、エネルギーがΔ<sub>o</sub>に等しい波長の光を吸収します。私たちに見える色は残った光で、吸収された色の<b>補色</b>、つまり色相環で反対側にある色です。</p>
      <p>[Cr(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup>は${f(H2O.nm)} nm付近の黄色を吸収するので、溶液は紫に見えます。[Cr(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup>は${f(NH3.nm)} nm付近の青を吸収するので、橙黄色に見えます。[Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>は橙と赤を吸収するため、銅(II)の溶液は青いのです。</p>
      <p>色相環での組は、赤と緑、橙と青、黄と紫です。分裂が大きいほど、吸収される光子のエネルギーは高く、波長は短くなり、見える色は赤・橙・黄の側へ寄ります。</p>
      <p>色に関係するのは、約400〜700 nmの可視光だけです。[Cr(CN)<sub>6</sub>]<sup>3−</sup>の約${f(M.CR[3].nm)} nmのように、分裂が大きすぎて吸収が紫外線に移ると、紫の端だけが吸収され、化合物は淡黄色に見えます。</p>`,
    cam: { target: [ST.split + 2.5, -0.5, 0], az: 0, el: 6, dist: 18 }, lit: 'wheel', look: {}, scene: 'split',
    fig: "吸収される色と見える色",
  },
  {
    kicker: "構造 3.1 · IB 化学 HL", title: "分光化学系列", sub: "分裂の大きさを決めるもの",
    body: `
      <p class="lede">分裂エネルギー、したがって色は、金属、その酸化数、配位子の三つに左右されます。</p>
      <ul><li><b>金属：</b>核電荷とd軌道の大きさが違えば、分裂も異なります。</li>
      <li><b>酸化数：</b>電荷が高いほど配位子をより近くに引き寄せるので、配位子がd電子をより強く反発し、分裂が大きくなります。同じ配位子なら、Fe<sup>3+</sup>の錯体はFe<sup>2+</sup>の錯体より大きく分裂します。</li>
      <li><b>配位子：</b>電荷密度が高い配位子や、d軌道とより強く相互作用できる配位子ほど、d軌道を大きく分裂させます。</li></ul>
      <p><b>分光化学系列</b>は、配位子を弱い配位場（小さいΔ）から強い配位場（大きいΔ）の順に並べたものです。</p>
      <div class="eq">${tex(String.raw`\text{I}^- < \text{Br}^- < \text{S}^{2-} < \text{Cl}^- < \text{F}^- < \text{OH}^- < \text{H}_2\text{O} < \text{SCN}^- < \text{NH}_3 < \text{CN}^- < \text{CO}`)}</div>
      <p>図では、Cr<sup>3+</sup>に各配位子を六つずつ、系列に沿ってF<sup>−</sup>、H<sub>2</sub>O、NH<sub>3</sub>、CN<sup>−</sup>の順に与えます。Δ<sub>o</sub>は${f(M.kJ(M.CR[0].nm))}から${f(M.kJ(M.CR[3].nm))} kJ mol<sup>−1</sup>へ増し、吸収される波長は約${f(M.CR[0].nm)} nmから${f(M.CR[3].nm)} nmへ短くなります。</p>
      <p>配位子を取り替えると色が変わります。青い[Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>にアンモニアを加えると、NH<sub>3</sub>のほうがH<sub>2</sub>Oよりd軌道を大きく分裂させるため、濃い青紫の[Cu(NH<sub>3</sub>)<sub>4</sub>(H<sub>2</sub>O)<sub>2</sub>]<sup>2+</sup>になります。</p>`,
    cam: { target: [ST.split - 1.3, -0.1, 0], az: 0, el: 6, dist: 29 }, lit: 'levels', look: {}, scene: 'split',
    fig: "配位子ごとに",
  },
  {
    kicker: "構造 3.1 · IB 化学 HL", title: "磁気", sub: "不対電子",
    body: `
      <p class="lede">電子はそれぞれ小さな磁石のようにふるまいます。対になった電子ではスピンが逆向きで打ち消し合います。<b>不対</b>電子をもつ原子やイオンは、正味の磁気モーメントをもちます。</p>
      <p><b>常磁性</b>の物質は不対電子をもち、磁場に引き寄せられます。不対電子が多いほど、引く力は強くなります。<b>反磁性</b>の物質は電子がすべて対になっていて、磁場からわずかに押し出されます。</p>
      <p>不対のd電子を数えるには、五つのd軌道にまず一つずつ電子を入れ、それから対をつくります（フントの規則。ここで扱う高スピン錯体の場合）。Mn<sup>2+</sup>（d<sup>5</sup>）は不対電子が5個で、最大です。Fe<sup>2+</sup>（d<sup>6</sup>）は4個、Cu<sup>2+</sup>（d<sup>9</sup>）は1個です。Sc<sup>3+</sup>（d<sup>0</sup>）とZn<sup>2+</sup>（d<sup>10</sup>）は不対電子がなく、反磁性です。</p>
      <p>鉄、コバルト、ニッケルは<b>強磁性</b>です。隣り合う原子の不対電子が、磁区と呼ばれる領域の中でそろって並ぶため、これらの金属は永久に磁化されることがあります。強磁性は固体がもつ性質で、常磁性は個々の原子やイオンがもつ性質です。</p>`,
    cam: { target: [ST.magnet - 0.2, 0.4, 0], az: 0, el: 6, dist: 25 }, lit: 'sample', look: {}, scene: 'magnet',
    fig: "不対電子に引かれる",
  },
];

const tn = (s, k) => M.tOf(s, k);
export const PLATES = {
  ieGraph: { text: "第3周期の元素の第一イオン化エネルギー。データ集の値です。", facts: () => M.P3.map(p => [p.el, `${p.ie} kJ/mol`]) },
  dips: { text: "二つの落ち込み。3p電子は3sよりエネルギーが高い（Mg → Al）。対になった3p電子は相手との反発を受ける（P → S）。", facts: () => [["Mg → Al", `−${M.DIPS.Al} kJ/mol`], ["P → S", `−${M.DIPS.S} kJ/mol`]] },
  ieMarker: { text: "マーカーがいま置かれている元素。", facts: s => { const p = M.P3[M.ieNow(tn(s, 'ie'))]; return [['element', p.el], ["第一イオン化エネルギー", `${p.ie} kJ/mol`], ["最外殻電子", `3s${p.s > 1 ? '²' : '¹'}${p.p ? ` 3p${'¹²³⁴⁵⁶'[p.p - 1]}` : ''}`]]; } },
  ieBoxes: { text: "その元素の3s軌道と3p軌道。赤い電子は、第一イオン化で取り去られる電子です。", facts: () => [['3s', "1つの軌道"], ['3p', "3つの軌道、まず1つずつ満たされる"]] },
  tiles: { text: "dブロックの第一列、スカンジウムから亜鉛まで。", facts: () => [['Z', "21 から 30"]] },
  dMarker: { text: "マーカーがいま置かれている元素。", facts: s => { const d = M.DROW[M.dNow(tn(s, 'dblock'))]; return [['element', `${d.el}、Z = ${d.Z}`], ['configuration', M.config(d)]]; } },
  dBoxes: { text: "原子の4s軌道と3d軌道。クロムと銅では、4s電子が一つ（赤）3dへ移っています。", facts: s => { const d = M.DROW[M.dNow(tn(s, 'dblock'))]; return [['4s', String(d.s)], ['3d', String(d.d)]]; } },
  zinc: { text: "亜鉛：原子でもZn²⁺でも3d¹⁰。不完全なd副殻がないので、遷移元素ではありません。", facts: () => [['Zn²⁺', "[Ar] 3d¹⁰"], ['compounds', 'white']] },
  oxStates: { text: "各元素のよく見られる正の酸化数。", facts: () => M.DROW.map(d => [d.el, M.OX[d.el].map(o => `+${o}`).join(', ')]) },
  oxMax: { text: "よく見られる最高の酸化数：マンガンの+7まで一段ずつ上がり、これは七つの4s電子と3d電子をすべて使います。その後は下がります。", facts: () => [["Mn", "MnO₄⁻ では +7"]] },
  oxMarker: { text: "いまの元素。その酸化数を赤で表示。", facts: s => { const d = M.DROW[M.dNow(tn(s, 'ox'))]; return [['element', d.el], ['states', M.OX[d.el].map(o => `+${o}`).join(', ')]]; } },
  metalIon: { text: "中心の金属イオン。空の軌道に電子対を受け取ります。ルイス酸です。", facts: s => { const C = M.CPLX[M.cxNow(tn(s, 'cplx'))]; return [['ion', `${C.metal}, +${M.oxOf(C)}`]]; } },
  coordBonds: { text: "配位結合（供与結合）：各結合の二つの電子は、どちらも配位子の非共有電子対に由来します。", facts: s => { const C = M.CPLX[M.cxNow(tn(s, 'cplx'))]; return [["いまの結合", String(C.n)]]; } },
  lig_oct: { text: "六つの水配位子、八面体：[Cu(H₂O)₆]²⁺。", facts: () => [["配位数", '6'], ['charge', "2+（水は中性）"]] },
  lig_tet: { text: "四つの塩化物配位子、四面体：[CuCl₄]²⁻。", facts: () => [["配位数", '4'], ['charge', '+2 + 4(−1) = 2−']] },
  lig_lin: { text: "二つのアンモニア配位子、直線形：[Ag(NH₃)₂]⁺。", facts: () => [["配位数", '2'], ['charge', '1+']] },
  freeIon: { text: "自由なイオンでは、五つのd軌道は同じエネルギーをもちます。", facts: () => [] },
  levels: { text: "八面体錯体では、低い軌道が三つ（t₂g）、高い軌道が二つ（e_g）。", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [['complex', R.html.replace(/<[^>]+>/g, '')], ['ligand', R.lig]]; } },
  gap: { text: "分裂エネルギーΔo。配位子によって決まります。", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [["Δo", `${M.kJ(R.nm).toFixed(0)} kJ/mol`], ['wavenumber', `${R.wn} cm⁻¹`]]; } },
  dElectrons: { text: "Cr³⁺には三つのd電子があり、t₂gの各軌道に一つずつ入っています。光子を吸収すると、一つがe_gへ昇位します。", facts: () => [['Cr³⁺', "[Ar] 3d³"]] },
  photon: { text: "吸収される光：エネルギーがΔoに等しい光子。", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [['wavelength', `≈ ${R.nm.toFixed(0)} nm`], ['band', M.WHEEL[M.band(R.nm)].hue]]; } },
  wheel: { text: "色相環：見える色は、吸収された色の反対側にあります。", facts: () => M.WHEEL.map(b => [b.hue, `${b.lo}–${b.hi} nm`]) },
  solution: { text: "溶液は、吸収された光の補色に見えます。", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [['absorbed', M.WHEEL[M.band(R.nm)].hue], ['seen', M.WHEEL[M.opposite(M.band(R.nm))].hue]]; } },
  magnetPoles: { text: "強力な磁石。常磁性の試料は、両極の間の磁場に引き寄せられます。", facts: () => [] },
  sample: { text: "糸で吊るした、そのイオンの化合物の試料。不対電子が多いほど、引く力は強くなります。", facts: s => { const I = M.IONS[M.mgNow(tn(s, 'magnet'))]; return [['ion', I.ion], ['unpaired', String(M.unpaired(I.d))]]; } },
  magBoxes: { text: "このイオンの五つの3d軌道。対をつくる前に、まず一つずつ満たされます。", facts: s => { const I = M.IONS[M.mgNow(tn(s, 'magnet'))]; return [["d 電子", String(I.d)], ['unpaired', String(M.unpaired(I.d))]]; } },
};
