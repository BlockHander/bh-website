// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const n = (x, d = 3) => String(+x.toFixed(d) || 0);                                              // a number inside LaTeX
const vec = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const NL = String.raw` \\ `;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const aug = A => String.raw`\left[\begin{array}{rr|r} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{array}\right]`;
// the camera: aimed at a page's sheet (dx, dy from its center), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);

export const PAGES = [
  {
    kicker: "第1章", title: "線形方程式", sub: "直線と平面、そしてその交わり",
    body: `
      <p class="lede">一次方程式とは、未知数にそれぞれ数を掛けて足し、その合計をある数に等しいとおいたものである：${tex.inline(String.raw`2x_1 - x_2 + 5x_3 = 7`)}。二乗も、未知数どうしの積も、平方根もない。<b>連立方程式</b>とは、同時に成り立たなければならない、そのような方程式のいくつかの組である。</p>
      <p>未知数が3つの方程式は、それぞれ空間内の平面である。図は3つを示す。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x_1 + x_2 + x_3 &= ${M.B3[0]} \\ x_1 - x_2 + 2x_3 &= ${M.B3[1]} \\ 2x_1 + x_2 - x_3 &= ${M.B3[2]} \end{aligned}`)}</div>
      <p>右辺が変わると、平面は向きを変えずに滑り、3つが交わる点もそれとともに動く。平面が方程式の指定する位置に落ち着くと、ちょうど1点 ${tex.inline(String.raw`(${M.X3.map(x => n(x)).join(', ')})`)} で交わる。この点が3つの式すべてを満たすことを確かめてみよう。</p>
      <p>線形代数は、このような連立方程式と、それを表すベクトルや行列を研究する学問である。コンピュータグラフィックス、データへのあてはめ、検索エンジン、機械学習、回路、量子力学の底で働いている。多くの問題が、線形であるか、線形なもので近似して解かれるからである。</p>`,
    cam: cam('open', 13, { az: -28, el: 18, dy: 0.6 }), lit: 'oPoint', look: {}, scene: 'open',
    fig: "3つの平面、1つの点",
  },
  {
    kicker: '1.1', title: "連立一次方程式", sub: "解は1つ、なし、または無数",
    body: `
      <p class="lede">連立方程式の<b>解</b>とは、すべての方程式を同時に真にする数の組である。<b>解集合</b>はそのすべてである。2つの連立方程式は、解集合が同じとき<b>同値</b>であるという。</p>
      <p>未知数が2つなら、各方程式は直線で、解はすべての直線上にある点である。2本の直線の交わり方は3通りしかなく、図では左から右へ示している。</p>
      <ul>
        <li><b>1回だけ。</b>${tex.inline("x + y = 3")} と ${tex.inline("x - y = 1")} は ${tex.inline(String.raw`(${M.CASE_X.join(', ')})`)} で交わる。解はちょうど1つ。</li>
        <li><b>決して交わらない。</b>${tex.inline("x + y = 3")} と ${tex.inline("x + y = 1")} は平行である。和が3でありかつ1である点はない。解なし。この連立方程式は<b>矛盾している</b>。</li>
        <li><b>どこでも。</b>${tex.inline("2x + 2y = 6")} は最初の方程式の2倍で、同じ直線である。その上のすべての点が解になる。無数にある。</li>
      </ul>
      <p>灰色の点は最初の直線の上を動く。それが連立方程式の解になるのは、青い直線の上にもあるときだけである。</p>
      <p>方程式と未知数がいくつでも、同じ3通りの結果になる。連立一次方程式の解は、<b>なし、ちょうど1つ、または無数</b>のいずれかで、ちょうど2つということはない。もし2つあれば、それを通る直線上のすべての点も解になってしまうからである。</p>`,
    cam: cam('cases', 22, { az: 4 }), lit: 'c0Sol', look: {}, scene: 'cases',
    fig: "2本の直線は、1回、交わらず、またはすべてで重なる",
  },
  {
    kicker: '1.2', title: "行の簡約と階段形", sub: "式を簡単にして、解は保つ",
    body: `
      <p class="lede">連立方程式は、<b>拡大係数行列</b>として記憶される。係数、縦線、右辺の順に並べたものである。3つの<b>行基本変形</b>は、それを同値な連立方程式に変える。ある行を、それ自身に別の行の定数倍を加えたものに置き換える（<b>置換</b>）、2つの行を入れ替える（<b>入れ替え</b>）、ある行を零でない数倍する（<b>スカラー倍</b>）。</p>
      <p>どれも元に戻せて、どの解も保つので、簡単にするために自由に使える。${tex.inline("x + 2y = 5")}、${tex.inline("3x - y = 1")} を考える。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} &${aug(M.AUG)} \\ \xrightarrow{R_2 - 3R_1} &${aug(M.STEP1)} \\ \xrightarrow{-\frac{1}{7}R_2} &${aug(M.STEP2)} \\ \xrightarrow{R_1 - 2R_2} &${aug(M.STEP3)} \end{aligned}`)}</div>
      <p>最後の行列は ${tex.inline(String.raw`x = ${n(M.ROWX[0])},\ y = ${n(M.ROWX[1])}`)} と読める。図では、各操作が直線を回すが、いつも同じ点 (1, 2) のまわりである。新しい行は、(1, 2) がすでに満たしている行の組み合わせだからである。</p>
      <p>行列が<b>階段形</b>であるとは、零ばかりの行があればすべて下にあり、各行の最初の零でない成分（その<b>ピボット</b>）が、1つ上の行のピボットより右にあることをいう。<b>簡約階段形</b>では、すべてのピボットが1で、その列の中で唯一の零でない成分である。どの行列も、行の簡約によってただ1つの簡約階段形になる。</p>
      <p>ピボットのある列は<b>基本変数</b>に対応し、残りは<b>自由変数</b>で、どんな値でもとれる。連立方程式が解をもつのは、${tex.inline(String.raw`c \ne 0`)} のとき ${tex.inline(String.raw`[\,0 \ \cdots \ 0 \mid c\,]`)} に簡約される行がないときに限る。そのとき、自由変数がなければ解は1つ、1つ以上あれば無数にある。この手順は<b>ガウスの消去法</b>だが、中国の数学者は約2千年前に、算木の盤の上で『<i>九章算術</i>』にこれを使っていた。</p>`,
    cam: cam('rows', 12.5, { az: -6, dy: 0.4 }), lit: 'rSol', look: {}, scene: 'rows',
    fig: "行の操作は直線を回すが、解は変えない",
  },
  {
    kicker: '1.3', title: "ベクトル方程式", sub: "同じ連立方程式を、列に沿って読む",
    body: `
      <p class="lede">${tex.inline(String.raw`\mathbb{R}^n`)} の<b>ベクトル</b>は、<i>n</i>個の数の組で、列として書く。ベクトルは成分ごとに足し算でき、成分ごとにスカラー倍できる。${tex.inline(String.raw`\mathbf{v}_1, \dots, \mathbf{v}_p`)} の<b>一次結合</b>とは、ある係数 ${tex.inline('c_i')} を用いた ${tex.inline(String.raw`c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p`)} である。</p>
      <p>前のページの連立方程式は、その列に対する係数を求めている。</p>
      <div class="eq">${tex(String.raw`x_1${cv(M.A1)} + x_2${cv(M.A2)} = ${cv(M.BV)}`)}</div>
      <p>横に読めば、これはまた2つの方程式である。ベクトルとして読めば、問いはこうなる。${tex.inline(String.raw`\mathbf{a}_1 = ${cv(M.A1)}`)} をどれだけと ${tex.inline(String.raw`\mathbf{a}_2 = ${cv(M.A2)}`)} をどれだけ足せば<b>b</b>になるか。図は ${tex.inline(String.raw`x_1\mathbf{a}_1`)} と ${tex.inline(String.raw`x_2\mathbf{a}_2`)} を先端から先端へつなぐ。行の簡約で得られた係数 ${tex.inline(String.raw`x_1 = ${n(M.W[0])}`)} と ${tex.inline(String.raw`x_2 = ${n(M.W[1])}`)} を使うと、ちょうど<b>b</b>に着く。</p>
      <div class="eq">${tex(String.raw`${n(M.W[0])}${cv(M.A1)} + ${n(M.W[1])}${cv(M.A2)} = ${cv(M.add(M.A1, M.scale(2, M.A2)))}`)}</div>
      <p>1つの問題の2つの見方：<b>行の見方</b>（直線が交わる）と<b>列の見方</b>（矢印が合成される）である。ベクトル方程式 ${tex.inline(String.raw`x_1\mathbf{a}_1 + \cdots + x_n\mathbf{a}_n = \mathbf{b}`)} の解は、拡大係数行列が ${tex.inline(String.raw`[\,\mathbf{a}_1 \ \cdots \ \mathbf{a}_n \mid \mathbf{b}\,]`)} である連立方程式の解と同じである。</p>`,
    cam: cam('cols', 12.5, { az: 6, dy: 0.3 }), lit: 'vX1', look: {}, scene: 'cols',
    fig: "x₁a₁ + x₂a₂ = b、先端から先端へ",
  },
  {
    kicker: '1.4', title: "行列方程式 Ax = b", sub: "と、列の張る空間",
    body: `
      <p class="lede">列が ${tex.inline(String.raw`\mathbf{a}_1, \dots, \mathbf{a}_n`)} である行列<i>A</i>と、${tex.inline(String.raw`\mathbb{R}^n`)} のベクトル<b>x</b>の積は、<b>x</b>の成分を係数とする列の一次結合である：${tex.inline(String.raw`A\mathbf{x} = x_1\mathbf{a}_1 + \cdots + x_n\mathbf{a}_n`)}。したがって、連立方程式、ベクトル方程式、<b>行列方程式</b> ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} は、1つの問題の3通りの書き方である。</p>
      <p>ベクトルの集合の<b>張る空間</b>（スパン）は、それらのすべての一次結合である。${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} が解をもつのは、<b>b</b>が<i>A</i>の列の張る空間にあるときに限る。</p>
      <p>図では、${tex.inline(String.raw`\mathbf{a}_1 = ${cv(M.S1)}`)} と ${tex.inline(String.raw`\mathbf{a}_2 = ${cv(M.S2)}`)} が、原点を通る平面 ${tex.inline("x_3 = x_1 + x_2")} を張る。赤い矢印は係数が動き回る一次結合で、平面から出ることはない。ベクトル ${tex.inline(String.raw`${cv(M.BIN)} = \mathbf{a}_1 + \mathbf{a}_2`)} はその上にある。ベクトル ${tex.inline(cv(M.BOUT))} は、${tex.inline(`${M.BOUT[0]} + ${M.BOUT[1]} \\ne ${M.BOUT[2]}`)} なので、その上にない。行の簡約も同じことを示す。</p>
      <div class="eq">${tex(String.raw`\left[\begin{array}{rr|r} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 0 \end{array}\right] \xrightarrow{R_3 - R_1 - R_2} \left[\begin{array}{rr|r} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & ${n(M.offBy(M.BOUT))} \end{array}\right]`)}</div>
      <p>最後の行は ${tex.inline(`0 = ${n(M.offBy(M.BOUT))}`)} を表し、解なしである。<i>m</i> × <i>n</i>行列では、次の条件はすべて真かすべて偽かのどちらかである。${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} がすべての<b>b</b>について解をもつ。列が ${tex.inline(String.raw`\mathbb{R}^m`)} を張る。<i>A</i>のすべての行にピボットがある。2つの列では ${tex.inline(String.raw`\mathbb{R}^3`)} を張ることはできない。3つの行に対してピボットは高々2つだからである。</p>`,
    cam: cam('span', 11.5, { az: -32, el: 20, dy: 0.2 }), lit: 'sComb', look: {}, scene: 'span',
    fig: "2つのベクトルがR³の平面を張る",
  },
  {
    kicker: '1.5', title: "連立一次方程式の解集合", sub: "特殊解と斉次方程式の解の和",
    body: `
      <p class="lede">${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} の形の連立方程式は<b>斉次</b>である。常に<b>自明な解</b> ${tex.inline(String.raw`\mathbf{x} = \mathbf{0}`)} をもち、ほかの解をもつのは自由変数があるときに限る。</p>
      <p>1つの方程式 ${tex.inline("x_1 + 2x_2 = 0")} を考える。${tex.inline("x_2 = t")} を自由とすると ${tex.inline("x_1 = -2t")} となり、すべての解は</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = t${cv(M.NULLV)}`)}</div>
      <p>である。これが<b>パラメータつきベクトル形</b>で、図の青い、原点を通る直線である。次に右辺を ${M.EQ[2]} に変える：${tex.inline(`x_1 + 2x_2 = ${M.EQ[2]}`)}。1つの解は ${tex.inline(String.raw`\mathbf{p} = ${cv(M.PART)}`)} で、${tex.inline(`${M.PART[0]} + 2(${M.PART[1]}) = ${M.EQ[2]}`)} だからである。すべての解は</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = \mathbf{p} + t\mathbf{v} = ${cv(M.PART)} + t${cv(M.NULLV)}`)}</div>
      <p>となり、赤い直線になる。青い直線を<b>p</b>だけ平行移動したものである。図は<i>t</i>を動かす。青い矢印 ${tex.inline(String.raw`t\mathbf{v}`)} は斉次方程式の解で、同じ矢印を<b>p</b>の先端から引くと、先端は赤い直線上に来る。</p>
      <p>これは、解をもつすべての連立方程式について成り立つ。${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} <b>の解は、1つの特殊解に、</b>${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} <b>のすべての解を足したものである</b>。理由は1行で済む。${tex.inline(String.raw`A\mathbf{p} = \mathbf{b}`)} かつ ${tex.inline(String.raw`A\mathbf{v} = \mathbf{0}`)} なら、${tex.inline(String.raw`A(\mathbf{p} + \mathbf{v}) = \mathbf{b} + \mathbf{0} = \mathbf{b}`)}。</p>`,
    cam: cam('sols', 14.5, { az: 5, dy: 0.2 }), lit: 'xT', look: {}, scene: 'sols',
    fig: "x = p + tv、x = tv と並べて",
  },
  {
    kicker: '1.6', title: "一次独立", sub: "無駄なベクトルがないとき",
    body: `
      <p class="lede">ベクトル ${tex.inline(String.raw`\mathbf{v}_1, \dots, \mathbf{v}_p`)} が<b>一次独立</b>であるとは、${tex.inline(String.raw`c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p = \mathbf{0}`)} となる係数がすべて0のものしかないことをいう。係数がすべて0ではないのに和が零になるなら、ベクトルは<b>一次従属</b>であり、その式を<b>従属関係</b>という。</p>
      <p>${tex.inline(String.raw`\mathbf{v}_1 = ${cv(M.V1)},\ \mathbf{v}_2 = ${cv(M.V2)},\ \mathbf{v}_3 = ${cv(M.V3)}`)} を考える。${tex.inline(String.raw`\mathbf{v}_3 = \mathbf{v}_1 + \mathbf{v}_2`)} なので、</p>
      <div class="eq">${tex(String.raw`\mathbf{v}_1 + \mathbf{v}_2 - \mathbf{v}_3 = \mathbf{0}`)}</div>
      <p>図では、係数をつけた3つのベクトルを先端から先端へつなぐと、輪になって閉じ、出発点に戻る。これが従属の姿である。ベクトルの1つが他の一次結合になっていて、張る空間には何も加えない。ここでは ${tex.inline(String.raw`\mathbf{v}_1`)} と ${tex.inline(String.raw`\mathbf{v}_2`)} だけですでに ${tex.inline(String.raw`\mathbb{R}^2`)} 全体を張っている。</p>
      <p>調べるには行の簡約を使う。<i>A</i>の列が一次独立であるのは、${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} が自明な解しかもたないときで、それはすべての列にピボットがあるときと同じである。いくつかの近道がある。</p>
      <ul>
        <li>2つのベクトルが従属なのは、一方が他方の定数倍であるときに限る。</li>
        <li><b>0</b>を含む集合は従属である。</li>
        <li>成分の数より多いベクトルは、必ず従属である。${tex.inline("p > n")} のとき ${tex.inline(String.raw`\mathbb{R}^n`)} の<i>p</i>個のベクトルは、行が<i>n</i>個しかないので、すべてにピボットをもつことはできない。ここにあるような ${tex.inline(String.raw`\mathbb{R}^2`)} の3つのベクトルは、計算するまでもなく従属である。</li>
      </ul>`,
    cam: cam('indep', 11.5, { az: -6, dy: 0.3 }), lit: 'iL3', look: {}, scene: 'indep',
    fig: "従属関係：輪になって閉じる",
  },
];

const sol = s => M.solve(M.P3, M.openB(P('open', s)));
const at = v => `(${v.map(x => g(x, 2)).join(', ')})`;
export const PLATES = {
  // opener
  oPlane0: { text: "x₁ + x₂ + x₃ = 6：座標の和が6であるすべての点。その法線 ⟨1, 1, 1⟩ は係数の行である。", facts: () => [['normal', '⟨1, 1, 1⟩'], ["右辺", `${M.B3[0]}`]] },
  oPlane1: { text: "x₁ − x₂ + 2x₃ = 5。右辺を変えると、平面は向きを変えずに、法線 ⟨1, −1, 2⟩ に沿って滑る。", facts: s => [['normal', '⟨1, −1, 2⟩'], ["現在の右辺", g(M.openB(P('open', s))[1], 2)]] },
  oPlane2: { text: "2x₁ + x₂ − x₃ = 1、第3の平面。どの2つの平面も直線で交わり、第3の平面がその直線を1点で切る。", facts: s => [['normal', '⟨2, 1, −1⟩'], ["現在の右辺", g(M.openB(P('open', s))[2], 2)]] },
  oPoint: { text: "3つの平面すべての上にある1点。どの平面の法線も他の2つの一次結合ではないので、平面がどこへ滑っても、必ずちょうど1点がある。", facts: s => [["(x₁, x₂, x₃)", at(sol(s))], ["静止", '(1, 2, 3)']] },
  // 1.1
  c0L1: { text: "x + y = 3：座標の和が3であるすべての点。", facts: () => [['slope', '−1'], ['y-intercept', '3']] },
  c0L2: { text: "x − y = 1、傾き1。傾きが違うので、2本の直線はちょうど1回交わる。", facts: () => [['slope', '1'], ['y-intercept', '−1']] },
  c0Sol: { text: "両方の直線上にある1点：2 + 1 = 3 かつ 2 − 1 = 1。", facts: () => [["(x, y)", '(2, 1)']] },
  c0Ride: { text: "x + y = 3 に沿って動く点。連立方程式の解になるのは (2, 1) だけ。", facts: s => { const x = M.rideX(P('cases', s)); return [["(x, y)", at([x, 3 - x])], ["x − y", g(2 * x - 3, 2)]]; } },
  c1L1: { text: "x + y = 3。", facts: () => [['slope', '−1']] },
  c1L2: { text: "x + y = 1：傾きは同じで、切片が違う。平行な直線は決して交わらない。", facts: () => [['slope', '−1'], ['y-intercept', '1']] },
  c1Ride: { text: "最初の直線上のどの点も x + y = 3 で、1にはならない：この連立方程式は矛盾している。", facts: s => { const x = M.rideX(P('cases', s)); return [["x + y", '3'], ['needed', '1']]; } },
  c2L1: { text: "x + y = 3。", facts: () => [['slope', '−1']] },
  c2L2: { text: "2x + 2y = 6 は x + y = 3 の2倍：同じ点、同じ直線。", facts: () => [['slope', '−1'], ['y-intercept', '3']] },
  c2Ride: { text: "直線上のすべての点が両方の方程式の解になる：xごとに1つの、無数の解。", facts: s => { const x = M.rideX(P('cases', s)); return [["(x, y)", at([x, 3 - x])], ["2x + 2y", '6']]; } },
  // 1.2
  rR1: { text: "第1行。最後の手順で、第2行の2倍を引くと x = 1 が残る：垂直な直線。", facts: s => [['row', `[${M.rowsAt(P('rows', s))[0].map(x => g(x, 2)).join(', ')}]`]] },
  rR2: { text: "第2行。第1行の3倍を引くとxが消えて −7y = −14 が残る：水平な直線 y = 2。", facts: s => [['row', `[${M.rowsAt(P('rows', s))[1].map(x => g(x, 2)).join(', ')}]`], ['step', M.rowStage(P('rows', s))]] },
  rSol: { text: "解。行の各操作は、ある行を行の組み合わせに置き換えるが、(1, 2) が満たす方程式の組み合わせは、すべて (1, 2) が満たす。", facts: () => [['x', '1'], ['y', '2']] },
  // 1.3
  vCols: { text: "係数行列の列 a₁ = ⟨1, 3⟩ と a₂ = ⟨2, −1⟩：xの係数とyの係数。", facts: () => [['a₁', vec(M.A1)], ['a₂', vec(M.A2)]] },
  vX1: { text: "a₁のx₁個分。x₁を大きくすると、a₁を通る直線に沿って進む。", facts: s => [['x₁', g(M.wts(P('cols', s))[0], 2)], ['x₁a₁', vec(M.scale(M.wts(P('cols', s))[0], M.A1).map(v => +v.toFixed(2)))]] },
  vX2: { text: "a₂のx₂個分、x₁a₁が終わるところから出発する。x₁ = 1、x₂ = 2 のとき、2つを合わせてbに届く。", facts: s => [['x₂', g(M.wts(P('cols', s))[1], 2)], ['x₂a₂', vec(M.scale(M.wts(P('cols', s))[1], M.A2).map(v => +v.toFixed(2)))]] },
  vB: { text: "ベクトルとしての右辺 b = ⟨5, 1⟩。", facts: () => [["1·a₁ + 2·a₂", vec(M.add(M.A1, M.scale(2, M.A2)))]] },
  // 1.4
  sPlane: { text: "a₁とa₂のすべての一次結合。どの点も、両方の列がそうなので、x₃ = x₁ + x₂ を満たす。原点を通る（両方の係数が0）。", facts: () => [['equation', "x₃ = x₁ + x₂"], ['dimension', '2']] },
  sVecs: { text: "2つの列。どちらも他方の定数倍ではないので、合わせて直線ではなく平面を張る。", facts: () => [['a₁', vec(M.S1)], ['a₂', vec(M.S2)]] },
  sComb: { text: "sとtが動く一次結合 s·a₁ + t·a₂。係数がどう変わっても、先端は平面上にとどまる。", facts: s => { const [a, b] = M.comb(P('span', s)); return [['s', g(a, 2)], ['t', g(b, 2)], ['sum', vec(M.add(M.scale(a, M.S1), M.scale(b, M.S2)).map(v => +v.toFixed(2)))]]; } },
  sIn: { text: "⟨1, 1, 2⟩ = a₁ + a₂。張る空間にあるので、Ax = b には解 x = ⟨1, 1⟩ がある。", facts: () => [["x₁ + x₂", '2'], ['x₃', '2']] },
  sOut: { text: "⟨1, 1, 0⟩ は平面から外れている：その真上で平面の高さは2で、⟨1, 1, 2⟩ がそこにあり、こちらは高さ0である。どんな係数でも届かない。", facts: () => [["x₁ + x₂", '2'], ['x₃', '0']] },
  // 1.5
  xHom: { text: "x₁ + 2x₂ = 0 の解：原点を通り、方向 v = ⟨−2, 1⟩ の直線。", facts: () => [['v', vec(M.NULLV)], ['through', '(0, 0)']] },
  xSol: { text: "x₁ + 2x₂ = 4 の解：同じ方向で、pを通る。斉次方程式の直線に平行で、原点は通らない。", facts: s => [['x', at(M.solAt(M.tSol(P('sols', s))))], ["x₁ + 2x₂", '4']] },
  xP: { text: "1つの特殊解 p = ⟨2, 1⟩。他のどれでもよい：⟨4, 0⟩ でも同じ直線になる。", facts: () => [['p', vec(M.PART)]] },
  xT: { text: "t·v、斉次方程式の解。原点からと、pからの両方に描く。", facts: s => [['t', g(M.tSol(P('sols', s)), 2)], ['t·v', at(M.homAt(M.tSol(P('sols', s))))]] },
  // 1.6
  iVecs: { text: "R²の3つのベクトル。成分が2つずつなのでピボットは高々2つ：必ず従属である。", facts: () => [['v₁', vec(M.V1)], ['v₂', vec(M.V2)], ['v₃', vec(M.V3)]] },
  iL1: { text: "最初の区間、v₁の係数1。", facts: () => [['weight', '1']] },
  iL2: { text: "2番目の区間、v₂の係数1、v₁の先端から。合わせて ⟨3, 3⟩ = v₃ に届く。", facts: () => [['weight', '1'], ["ここまで", vec(M.V3)]] },
  iL3: { text: "v₃の係数−1で経路は出発点に戻る：v₁ + v₂ − v₃ = 0、従属関係。", facts: () => [['weight', '−1'], ['total', '⟨0, 0⟩']] },
};
