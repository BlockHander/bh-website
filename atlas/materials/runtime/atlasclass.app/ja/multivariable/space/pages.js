// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const v3 = (a, n = 3) => `⟨${a.map(x => g(x, n)).join(', ')}⟩`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 125, el = 20, dist = 15) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "第1章", title: "ベクトルと空間", sub: "点ごとに3つの数",
    body: `
      <p class="lede">1変数の微積分は、直線と平面の上にある。多変数微積分は空間に進み、そこでは点に3つの数が、向きにはベクトルが必要になる。</p>
      <p>この章では、本書のこれ以降を書き表す言葉を作る。3次元の座標、ベクトルとその2通りの掛け算、そして空間のいちばん単純な対象である直線と平面、曲がった2次曲面である。</p>
      <p>図は、原点から点 (3, 2, 4) まで、軸を1本ずつたどり、そのあと真っすぐな道で進む。その長さ √29 は、ピタゴラスの定理を2回使って求まる。</p>
      <p>このあとのすべてが、これらの道具の上に築かれる。接平面には法線ベクトルが必要で(第3章)、勾配はベクトルであり(第4章)、流束には外積が必要である(第7章)。</p>`,
    cam: cam('coords', [1.5, 1.5, 1.8], 128, 22, 21), lit: 'diag', look: {}, scene: 'coords',
    fig: "3歩か、1歩か",
  },
  {
    kicker: '1.1', title: "3次元の座標", sub: "x, y, z と、点どうしの距離",
    body: `
      <p class="lede">互いに垂直な3本の軸が、原点 <i>O</i> で交わる。右手の指を <i>x</i> 軸の正の向きに伸ばし、<i>y</i> 軸の正の向きへ曲げると、親指は <i>z</i> 軸の正の向きを指す。これが<b>右手系</b>で、どの教科書もこれを使う。</p>
      <p>点 <i>P</i>(3, 2, 4) は、<i>O</i> を反対側の頂点とする 3 × 2 × 4 の箱の角である。<i>O</i> からの距離は、箱の長い対角線の長さである。床の対角線は √(3² + 2²) で、これが直角三角形の1辺であり、もう1辺は高さ 4 である。</p>
      <div class="eq">${tex(String.raw`|OP| = \sqrt{3^2 + 2^2 + 4^2} = \sqrt{29} \approx ${f(M.DIST0, 3)}`)}</div>
      <p>どの2点の間でも、同じ考えから<b>距離の公式</b>が得られる。</p>
      <div class="eq">${tex(String.raw`d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}`)}</div>
      <p>(1, −1, 1) から (3, 2, 4) までは、差が 2、3、3 なので、<i>d</i> = √22 ≈ ${f(M.D12, 3)} である。</p>
      <p>中心 (<i>a</i>, <i>b</i>, <i>c</i>) から一定の距離 <i>r</i> にある点は<b>球面</b>をなす。(<i>x</i> − <i>a</i>)² + (<i>y</i> − <i>b</i>)² + (<i>z</i> − <i>c</i>)² = <i>r</i>² である。空間では、方程式 <i>z</i> = 4 は直線ではなく、床と平行な平面全体である。</p>`,
    cam: cam('coords', [1.5, 1.5, 1.8], 118, 18, 19), lit: 'pt', look: {}, scene: 'coords',
    fig: "点 (3, 2, 4)",
  },
  {
    kicker: '1.2', title: "ベクトル", sub: "長さと、向き",
    body: `
      <p class="lede"><b>ベクトル</b>には長さと向きがあるが、決まった位置はない。成分は、各軸に沿ってどれだけ進むかである。<b>u</b> = ⟨2, 1, 2⟩ = 2<b>i</b> + <b>j</b> + 2<b>k</b> で、<b>i</b>、<b>j</b>、<b>k</b> は各軸に沿った単位ベクトルである。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} |\mathbf u| &= \sqrt{2^2 + 1^2 + 2^2} = 3 \\ |\mathbf v| &= \sqrt{1^2 + 3^2 + 0^2} = \sqrt{10} \end{aligned}`)}</div>
      <p><b>足し算</b>は成分ごとに行い、矢の先と根元をつないで描く。<b>v</b> を、<b>u</b> が終わるところから始まるようにずらすと、和は <b>u</b> の始点から <b>v</b> の終点までになる。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf u + \mathbf v &= \langle 2 + 1,\ 1 + 3,\ 2 + 0\rangle \\ &= \langle 3, 4, 2\rangle \end{aligned}`)}</div>
      <p>和は、2つのベクトルが張る平行四辺形の対角線であり、<b>u</b> + <b>v</b> = <b>v</b> + <b>u</b> である。</p>
      <p><b>定数倍</b>はすべての成分にかける。2<b>u</b> = ⟨4, 2, 4⟩ は2倍の長さで、−<b>u</b> は逆向きになる。ベクトルをその長さで割ると、その向きの<b>単位ベクトル</b>になる。</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf u} = \frac{\mathbf u}{|\mathbf u|} = \left\langle \tfrac23, \tfrac13, \tfrac23 \right\rangle`)}</div>`,
    cam: cam('vectors', [1.4, 1.6, 0.9], 150, 24, 17), lit: 'sum', look: {}, scene: 'vectors',
    fig: "頭と尾をつないだ u + v",
  },
  {
    kicker: '1.3', title: "内積", sub: "2つのベクトルがどれだけ同じ向きか",
    body: `
      <p class="lede"><b>内積</b>は、対応する成分どうしをかけて足す。答えはベクトルではなく数である。</p>
      <div class="eq">${tex(String.raw`\mathbf u \cdot \mathbf v = 2(1) + 1(3) + 2(0) = ${M.DOT}`)}</div>
      <p>内積は、余弦定理により、ベクトルの間の角 θ も測る。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf u \cdot \mathbf v &= |\mathbf u|\,|\mathbf v| \cos\theta \\ \cos\theta &= \frac{5}{3\sqrt{10}} \approx ${f(M.COS, 3)} \\ \theta &\approx ${f(M.deg(M.ANG), 1)}^\circ \end{aligned}`)}</div>
      <p>符号がすべてを語る。正なら角は鋭角、0 ならベクトルは<b>垂直</b>(直交)、負なら鈍角である。図では、<b>v</b> が長さを保ったまま回り、読み取り値は <b>u</b> · <b>v</b> が |<b>u</b>||<b>v</b>| cos θ に従うことを示す。</p>
      <p><b>u</b> への <b>v</b> の<b>射影</b>は、<b>v</b> が <b>u</b> の直線の上に落とす影である。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \operatorname{proj}_{\mathbf u}\mathbf v &= \frac{\mathbf u \cdot \mathbf v}{|\mathbf u|^2}\,\mathbf u = \frac59\langle 2, 1, 2\rangle \\ \operatorname{comp}_{\mathbf u}\mathbf v &= \frac{\mathbf u \cdot \mathbf v}{|\mathbf u|} = \frac53 \end{aligned}`)}</div>
      <p>力 <b>F</b> が変位 <b>D</b> に対してする仕事は <b>F</b> · <b>D</b> である。動きに沿った力の成分だけが数えられる。</p>`,
    cam: cam('dot', [1.2, 1.4, 1.1], 150, 24, 17), lit: 'dProj', look: {}, scene: 'dot',
    fig: "u の上の v の影",
  },
  {
    kicker: '1.4', title: "外積", sub: "両方に垂直なベクトル",
    body: `
      <p class="lede">空間の2つのベクトルの<b>外積</b>は、両方に垂直な3つ目のベクトルである。行列式として計算するのがいちばん簡単である。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf u \times \mathbf v &= \begin{vmatrix} \mathbf i & \mathbf j & \mathbf k \\ 2 & 1 & 2 \\ 1 & 3 & 0 \end{vmatrix} \\ &= \langle 0 - 6,\ 2 - 0,\ 6 - 1\rangle \\ &= \langle ${M.CROSS.join(', ').replace(/-/g, '−')}\rangle \end{aligned}`)}</div>
      <p>両方に垂直であることを確かめる。⟨−6, 2, 5⟩ · ⟨2, 1, 2⟩ = −12 + 2 + 10 = 0、そして ⟨−6, 2, 5⟩ · ⟨1, 3, 0⟩ = −6 + 6 + 0 = 0 である。</p>
      <p>その<b>長さ</b>は、<b>u</b> と <b>v</b> が張る平行四辺形の面積に等しい。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} |\mathbf u \times \mathbf v| &= |\mathbf u|\,|\mathbf v| \sin\theta \\ &= \sqrt{36 + 4 + 25} = \sqrt{65} \approx ${f(M.AREA, 3)} \end{aligned}`)}</div>
      <p>向きは<b>右手の法則</b>に従う。指を <b>u</b> から <b>v</b> のほうへ曲げると、親指が <b>u</b> × <b>v</b> の向きを指す。順序を入れ替えると向きが逆になり、<b>v</b> × <b>u</b> = −(<b>u</b> × <b>v</b>) である。平行なベクトルは面積を張らないので、その外積は <b>0</b> である。図で <b>v</b> が回るとき、角が 90° のとき矢印がいちばん長い。</p>
      <p>3つ目のベクトル <b>w</b> を加えると、<b>スカラー三重積</b> |<b>w</b> · (<b>u</b> × <b>v</b>)| は、3つのベクトルが張る斜めの箱の体積になる。</p>`,
    cam: cam('cross', [0.6, 1.2, 1.6], 150, 16, 20), lit: 'xC', look: {}, scene: 'cross',
    fig: "平行四辺形の上に立つ u × v",
  },
  {
    kicker: '1.5', title: "空間の直線", sub: "1つの点と1つの向き",
    body: `
      <p class="lede">空間の直線は、その上の1点 <b>r</b><sub>0</sub> と方向ベクトル <b>d</b> で決まる。直線上のどの点も、<b>r</b><sub>0</sub> に <b>d</b> の何倍かを足したものである。</p>
      <div class="eq">${tex(String.raw`\mathbf r(t) = \mathbf r_0 + t\,\mathbf d = \langle 1, 0, 3\rangle + t\langle 2, 1, -1\rangle`)}</div>
      <p>座標ごとに書くと、これは<b>媒介変数表示</b> <i>x</i> = 1 + 2<i>t</i>、<i>y</i> = <i>t</i>、<i>z</i> = 3 − <i>t</i> である。それぞれを <i>t</i> について解くと<b>対称形の式</b>が得られる。</p>
      <div class="eq">${tex(String.raw`\frac{x - 1}{2} = \frac{y}{1} = \frac{z - 3}{-1}`)}</div>
      <p>平面では、2本の直線は交わるか平行かのどちらかである。空間にはもう1つの場合がある。青い直線 ⟨0, 3, 1⟩ + <i>s</i>⟨1, −1, 1⟩ は、向きが ⟨2, 1, −1⟩ の何倍でもないので1本目と平行ではないが、2本は決して交わらない。これを<b>ねじれの位置</b>にあるという。</p>
      <p>2本の間の最短距離は <b>d</b><sub>1</sub> × <b>d</b><sub>2</sub> = ⟨0, −3, −3⟩ の向きにとる。これは両方の直線に垂直である。2本の基準点を結ぶベクトルをそこへ射影すると、|⟨−1, 3, −2⟩ · ⟨0, −3, −3⟩| / √18 = 3/√18 ≈ ${f(M.SKEW, 3)} になる。</p>`,
    cam: cam('line', [0.5, 1.2, 1.8], 140, 16, 21), lit: 'lTd', look: {}, scene: 'line',
    fig: "r₀ + t d",
  },
  {
    kicker: '1.6', title: "平面", sub: "1つの点と1つの法線",
    body: `
      <p class="lede">平面は、その上の1点 <b>r</b><sub>0</sub> と、それに垂直な<b>法線ベクトル</b> <b>n</b> で決まる。点 <b>r</b> が平面上にあるのは、<b>r</b><sub>0</sub> から <b>r</b> への矢印が <b>n</b> に垂直であるとき、またそのときに限る。</p>
      <div class="eq">${tex(String.raw`\mathbf n \cdot (\mathbf r - \mathbf r_0) = 0`)}</div>
      <p><b>n</b> = ⟨1, 2, 2⟩、<b>r</b><sub>0</sub> = (1, 1, 1) なら、1(<i>x</i> − 1) + 2(<i>y</i> − 1) + 2(<i>z</i> − 1) = 0、つまり次のようになる。</p>
      <div class="eq">${tex(String.raw`x + 2y + 2z = 5`)}</div>
      <p><i>x</i>、<i>y</i>、<i>z</i> の係数が法線なので、法線は平面の方程式からそのまま読み取れる。点 (<i>x</i><sub>0</sub>, <i>y</i><sub>0</sub>, <i>z</i><sub>0</sub>) から平面 <i>ax</i> + <i>by</i> + <i>cz</i> = <i>d</i> までの距離は下のとおりで、原点からは |0 − 5|/√9 = 5/3 である。</p>
      <div class="eq">${tex(String.raw`D = \frac{|a x_0 + b y_0 + c z_0 - d|}{\sqrt{a^2 + b^2 + c^2}}`)}</div>
      <p>直線が平面と交わる点を求めるには、直線の式を代入する。1.5 の直線では、(1 + 2<i>t</i>) + 2<i>t</i> + 2(3 − <i>t</i>) = 5 から 7 + 2<i>t</i> = 5 となり、<i>t</i> = ${M.TMEET}、点は (${M.MEET.join(', ').replace(/-/g, '−')}) である。</p>`,
    cam: cam('plane', [1, 1, 1.2], 130, 22, 20), lit: 'pNormal', look: {}, scene: 'plane',
    fig: "x + 2y + 2z = 5 とその法線",
  },
  {
    kicker: '1.7', title: "2次曲面", sub: "2次方程式を、その切り口から見る",
    body: `
      <p class="lede"><i>x</i>、<i>y</i>、<i>z</i> の1次方程式は平面である。2次方程式は<b>2次曲面</b>である。6つの形で、ほぼすべての場合がまかなえ、それぞれ<b>切り口</b>、つまり平面 <i>x</i> = <i>k</i>、<i>y</i> = <i>k</i>、<i>z</i> = <i>k</i> と交わる曲線で見分けられる。</p>
      ${rows(['surface', 'equation', 'traces'], [
        ['ellipsoid', "<i>x</i>²/4 + <i>y</i>²/4 + <i>z</i>² = 1", "すべて楕円"],
        ["楕円放物面", "<i>z</i> = <i>x</i>² + <i>y</i>²", "横に円、縦に放物線"],
        ["双曲放物面", "<i>z</i> = <i>x</i>² − <i>y</i>²", "横に双曲線、縦に放物線"],
        ['cone', "<i>z</i>² = <i>x</i>² + <i>y</i>²", "横に円。軸を通る2本の交わる直線"],
        ["一葉双曲面", "<i>x</i>² + <i>y</i>² − <i>z</i>² = 1", "横に円、縦に双曲線"],
        ["二葉双曲面", "<i>z</i>² − <i>x</i>² − <i>y</i>² = 1", "|<i>z</i>| &gt; 1 では円、その間は何もない"]])}
      <p><b>鞍形</b> <i>z</i> = <i>x</i>² − <i>y</i>² は、<i>x</i> 軸に沿って上がり、<i>y</i> 軸に沿って下がるので、原点は一方の向きでは最小、もう一方では最大である。第4章では、このような点を鞍点と呼ぶ。</p>
      <p>図は、1つの曲面を次の曲面へ変えていく。マイナス符号を数える。0個なら曲面は閉じている(楕円面)。1個なら一葉双曲面。2個なら二葉双曲面である。ある変数が1乗でしか現れないときは、放物面になる。</p>`,
    cam: cam('quadric', [0, 0, 0.5], 128, 20, 19), lit: 'quad', look: {}, scene: 'quadric',
    fig: "2次曲面を5つ、次々と",
  },
];

const q = s => M.quadricAt(s.quadric);
export const PLATES = {
  box: { text: "1つの角が原点、反対の角が P の箱。辺は軸に沿い、長さは 3、2、4。", facts: () => [['edges', '3, 2, 4'], ["床の対角線", `√13 ≈ ${f(Math.sqrt(13), 3)}`]] },
  walk: { text: "座標が表す3歩: x に沿って 3、y に沿って 2、z に沿って上へ 4。順序は関係なく、どの経路も同じ角に着く。", facts: () => [['x', '3'], ['y', '2'], ['z', '4']] },
  diag: { text: "O から P への真っすぐな道、箱の長い対角線。ピタゴラスの定理を2回使うと、その長さが求まる。", facts: () => [['|OP|²', '9 + 4 + 16 = 29'], ['|OP|', `√29 ≈ ${f(M.DIST0, 3)}`]] },
  pt: { text: "点 P(3, 2, 4)。どの点からも、床まで下ろし、そこから各軸まで歩くと、座標が読み取れる。", facts: () => [["(x, y, z)", '(3, 2, 4)'], ["O からの距離", f(M.DIST0, 3)]] },
  u: { text: "原点から描いたベクトル u = ⟨2, 1, 2⟩。ほかの場所に描いた同じ矢印も、同じベクトルである。", facts: () => [['components', '⟨2, 1, 2⟩'], ['length', '3']] },
  v: { text: "ベクトル v = ⟨1, 3, 0⟩。z 成分が 0 なので、平らに寝ている。コピーを u の先端へずらして足し合わせる。", facts: () => [['components', '⟨1, 3, 0⟩'], ['length', `√10 ≈ ${f(M.LW, 3)}`]] },
  sum: { text: "u + v。u の始点から、ずらした v の終点まで: 2つのベクトルが張る平行四辺形の対角線。", facts: () => [["u + v", '⟨3, 4, 2⟩'], ['length', `√29 ≈ ${f(M.len(M.SUM), 3)}`]] },
  hat: { text: "単位ベクトル û = u/|u|: u の向きで、長さ 1。", facts: () => [['û', '⟨2/3, 1/3, 2/3⟩'], ['length', '1']] },
  dU: { text: "固定したベクトル u = ⟨2, 1, 2⟩ と、それを通る直線全体。この上に v の影が落ちる。", facts: () => [['u', '⟨2, 1, 2⟩'], ['|u|', '3']] },
  dV: { text: "v は長さ √10 を保ったまま、u との角が変わる。u との内積は |u||v| cos θ。", facts: s => [['θ', `${f(M.deg(s.dot), 1)}°`], ["u · v", f(M.LU * M.LW * Math.cos(s.dot))]] },
  dProj: { text: "u 上への v の射影: v の先端から u の直線へ下ろした垂線の足。θ < 90° なら u の向き、θ > 90° なら u と逆向きになる。", facts: s => [["スカラー成分", f(M.LW * Math.cos(s.dot))], ['projection', v3(M.mul(M.LW * Math.cos(s.dot) / 3, M.UHAT), 2)]] },
  xU: { text: "u = ⟨2, 1, 2⟩、平行四辺形の1辺。", facts: () => [['u', '⟨2, 1, 2⟩']] },
  xV: { text: "v、もう1辺。u に近づいたり離れたりして揺れる。長さは √10 のまま。", facts: s => [['θ', `${f(M.deg(s.cross), 1)}°`], ['v', v3(M.swing(s.cross), 2)]] },
  xPar: { text: "u と v が張る平行四辺形。面積は底辺かける高さ: |u| · |v| sin θ。", facts: s => [['area', f(M.LU * M.LW * Math.sin(s.cross), 3)]] },
  xC: { text: "平行四辺形に垂直な u × v を、長さ 0.4 倍で描いた。右手の法則で向きが決まる。", facts: s => { const c = M.cross(M.U, M.swing(s.cross)); return [["u × v", v3(c, 2)], ["|u × v|", f(M.len(c), 3)], ["(u × v) · u", f(M.dot(c, M.U))]]; } },
  lLine: { text: "直線 r(t) = ⟨1, 0, 3⟩ + t⟨2, 1, −1⟩ を −2.6 ≤ t ≤ 1.6 で描いた。両方向に果てしなく続く。", facts: () => [['parametric', "x = 1 + 2t, y = t, z = 3 − t"]] },
  lR0: { text: "基準点 r₀ = ⟨1, 0, 3⟩(t = 0 のとき)。直線上のほかのどの点でも基準点にできる。", facts: () => [['r₀', '⟨1, 0, 3⟩']] },
  lTd: { text: "方向ベクトルの t 倍を r₀ に足したもの。t が動くと、先端は直線全体をなぞる。", facts: s => [['t', f(s.line)], ['r(t)', v3(M.LINE(s.line), 2)]] },
  lSkew: { text: "2本目の直線 ⟨0, 3, 1⟩ + s⟨1, −1, 1⟩。1本目と平行でなく、交わりもしない。ねじれの位置は3次元以上でしか存在しない。", facts: () => [["d₁ × d₂", '⟨0, −3, −3⟩'], ["最短距離", `1/√2 ≈ ${f(M.SKEW, 3)}`]] },
  pPlane: { text: "平面 x + 2y + 2z = 5。切片は x = 5、y = 5/2、z = 5/2。", facts: () => [['equation', "x + 2y + 2z = 5"], ['through', '(1, 1, 1)']] },
  pNormal: { text: "r₀ = (1, 1, 1) での法線ベクトル n = ⟨1, 2, 2⟩ を、長さ 0.6 倍で描いた。その成分は方程式の係数である。", facts: () => [['n', '⟨1, 2, 2⟩'], ['|n|', '3']] },
  pMove: { text: "平面内で r₀ の周りを回る点 r と、r₀ からそこへのベクトル r − r₀。常に n に垂直なままである。", facts: s => { const a = s.plane; return [["n · (r − r₀)", '0'], ["r₀ の周りの角", `${f(M.deg(a % (2 * Math.PI)), 0)}°`]]; } },
  pFoot: { text: "原点から平面までの最短の線分は n に沿い、(5/9)⟨1, 2, 2⟩ で平面に達する。", facts: () => [['foot', v3(M.FOOT, 3)], ['distance', `5/3 ≈ ${f(M.PDIST, 3)}`]] },
  pMeet: { text: "1.5 の直線は、座標が x + 2y + 2z = 5 を満たす t = −1 で平面と交わる。", facts: () => [['t', `${M.TMEET}`], ['point', '(−1, −1, 4)']] },
  quad: { text: "1枚の面が、各2次曲面から次へと変わっていく。どれも、座標平面に平行な切り口はすべて円錐曲線(楕円、放物線、双曲線)である。", facts: s => { const Q = M.QUADRICS[q(s).e < 0.5 ? q(s).k : q(s).next]; return [['surface', Q.name], ['equation', Q.eq]]; } },
};
