// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });

export const PAGES = [
  {
    kicker: "第2章", title: "自励方程式とモデル", sub: "量が落ち着く先",
    body: `
      <p class="lede">変化率がその量だけで決まるとき、${t(String.raw`y' = f(y)`)}、その方程式は<b>自励</b>です。解かなくても、長期的な振る舞いを読み取れます。</p>
      <div class="eq">${tex(String.raw`y' = -${M.KA}\,y\,(y - 2)(y - 6)`)}</div>
      <p><i>f</i>(<i>y</i>) = 0 となる所（<i>y</i> = 0、2、6）では変化率がゼロで、そこから始まった解はそこにとどまります。それらの間では、<i>f</i> の符号が <i>y</i> の増減を示します。左にある矢印の列、<b>位相直線</b>がそのすべてを表しています。2 より下から始めれば 0 に、2 より上から始めれば 6 に行き着きます。</p>
      <p>この章では、変化率からモデルを作り（2.1）、位相直線を読み（2.2）、安定性を調べ（2.3）、パラメータが変わると平衡点が消えるのを観察し（2.4）、1つの非線形モデルを厳密に解きます（2.5）。</p>`,
    cam: cam('cover', 24, { az: 18, el: 9, dx: -0.6 }), lit: 'coverSols', look: {}, scene: 'cover',
    fig: "解とその位相直線",
  },
  {
    kicker: '2.1', title: "モデルを作る", sub: "流入率から流出率を引く",
    body: `
      <p class="lede">多くのモデルは1つの収支から生まれます。量の変化率は、入ってくる率から出ていく率を引いたものに等しい、というものです。</p>
      <p>タンクに水が ${M.VOL} L 入っています。1リットルあたり ${M.CIN} kg の塩を含む食塩水が ${M.FLOW} L/min で流れ込み、かき混ぜた混合液が ${M.FLOW} L/min で排出されます。タンクの中の塩を <i>Q</i>(<i>t</i>) kg とすると、</p>
      <ul>
        <li>流入：${M.FLOW} L/min × ${M.CIN} kg/L = ${M.RATE_IN} kg/min</li>
        <li>流出：${M.FLOW} L/min × <i>Q</i>/${M.VOL} kg/L = <i>Q</i>/${M.TAU} kg/min</li>
      </ul>
      <div class="eq">${tex(String.raw`\frac{dQ}{dt} = ${M.RATE_IN} - \frac{Q}{${M.TAU}}, \qquad Q(0) = 0`)}</div>
      <p>この方程式は線形かつ変数分離形で、解は ${t(String.raw`Q = ${M.QMAX}\left(1 - e^{-t/${M.TAU}}\right)`)} です。${M.T_CHECK} min 後にタンクには ${f(M.Q_CHECK)} kg の塩があり、限界の ${M.QMAX} kg の半分に達するのは ${t(String.raw`t = ${M.TAU}\ln 2`)} ≈ ${f(M.T_HALF)} min のときです。</p>
      <p>限界は解かなくてもわかります。流入と流出が等しくなると塩はそれ以上たまらず、${t(String.raw`Q/${M.TAU} = ${M.RATE_IN}`)} です。それは、流れ込む濃度 ${M.CIN} kg/L に ${M.VOL} L を掛けたものです。</p>`,
    cam: cam('tank', 29, { az: -6, dx: -2.6 }), lit: 'now', look: {}, scene: 'tank',
    fig: "Q′ = 1 − Q/20",
  },
  {
    kicker: '2.2', title: "平衡点と位相直線", sub: "f の符号が向きを教えてくれる",
    body: `
      <p class="lede">${t(String.raw`y' = f(y)`)} について、<i>f</i> を <i>y</i> に対してグラフにします。その零点が<b>平衡解</b>、つまり <i>f</i>(<i>y</i>*) = 0 となる定数 <i>y</i>* です。</p>
      <p>軸より上では <i>f</i> &gt; 0 なので <i>y</i> は増加し、軸上の矢印は右を向きます。下では <i>y</i> は減少し、矢印は左を向きます。矢印と平衡点をつけたこの軸が位相直線です。</p>
      <table class="data">
        <tr><th><i>y</i></th><td>&lt; 0</td><td>0 から 2</td><td>2 から 6</td><td>&gt; 6</td></tr>
        <tr><th><i>f</i> の符号</th>${[-0.5, 1, 4, 7].map(y => `<td>${M.f(y) > 0 ? '+' : '−'}</td>`).join('')}</tr>
        <tr><th><i>y</i> の動き</th>${[-0.5, 1, 4, 7].map(y => `<td>${M.f(y) > 0 ? 'up' : 'down'}</td>`).join('')}</tr>
      </table>
      <p>解は直線に沿って平衡点に近づきますが、平衡点に到達することも横切ることもありません。平衡点自身が解なので、一意性がそれを許さないのです。赤い点は 2.05 から始まる解で、6 に向かって上がっていきます。|<i>f</i>| が最大の所で最も速く動きます。</p>
      <p><i>f</i> に <i>t</i> が含まれないので、解を時間方向にずらしても別の解になります。だから方向場のどの列も同じなのです。</p>`,
    cam: cam('phase', 24), lit: 'phaseNow', look: { tan: 0 }, scene: 'phase',
    fig: "f(y) と位相直線",
  },
  {
    kicker: '2.3', title: "安定性 ", sub: "平衡点での f の傾き",
    body: `
      <p class="lede">平衡点の近くから始まった解がその近くにとどまって近づくとき、その平衡点は<b>安定</b>、遠ざかるとき<b>不安定</b>です。</p>
      <p><i>y</i>* の近くでは、<i>f</i> をその接線で置き換えます：${t(String.raw`f(y) \approx f'(y^*)(y - y^*)`)}。すると、平衡点からの距離は次を満たします。</p>
      <div class="eq">${tex(String.raw`(y - y^*)' \approx f'(y^*)\,(y - y^*) \;\Rightarrow\; y - y^* \approx Ce^{f'(y^*)\,t}`)}</div>
      <p>${t(String.raw`f'(y^*) < 0`)} なら縮み、${t(String.raw`f'(y^*) > 0`)} なら大きくなります。ここでは ${t(String.raw`f'(y) = -${M.KA}(3y^2 - 16y + 12)`)} です。</p>
      <table class="data">
        <tr><th><i>y</i>*</th>${M.EQ.map(y => `<td>${y}</td>`).join('')}</tr>
        <tr><th><i>f</i>′(<i>y</i>*)</th>${M.EQ.map(y => `<td>${f(M.df(y), 1)}</td>`).join('')}</tr>
        <tr><th></th>${M.STABLE.map(s => `<td>${s ? 'stable' : 'unstable'}</td>`).join('')}</tr>
      </table>
      <p>6 の近くでは、差は ${t('e^{-1.2t}')} のように縮み、${f(Math.LN2 / 1.2)} 時間単位ごとに半分になります。2 の近くでは、差は ${f(Math.LN2 / 0.4)} ごとに2倍になります。</p>
      <p>${t(String.raw`f'(y^*) = 0`)} のときは、この判定では何もわかりません。${t(String.raw`y' = (y - 1)^2`)} では、<i>y</i> は 1 の両側で増加します。<b>半安定</b>で、下からは引きつけ、上からは遠ざけます。</p>`,
    cam: cam('phase', 24, { az: 5 }), lit: 'tangents', look: { tan: 1 }, scene: 'stab',
    fig: "傾き f′(y*)",
  },
  {
    kicker: '2.4', title: "分岐", sub: "個体群を収穫する",
    body: `
      <p class="lede">魚の個体数がロジスティックに増え、漁業が年に <i>H</i> 匹を獲ります。</p>
      <div class="eq">${tex(String.raw`P' = ${M.R_H}\,P\left(1 - \frac{P}{${M.K_H}}\right) - H`)}</div>
      <p>平衡点は ${t(String.raw`${M.R_H}P(1 - P/${M.K_H}) = H`)} の解です。2次方程式の解の公式から、</p>
      <div class="eq">${tex(String.raw`P^* = 500\left(1 \pm \sqrt{1 - H/${M.HMAX}}\right)`)}</div>
      <p><i>H</i> = ${M.H_ROUND} のとき、それらは ${f(M.EQ_ROUND[0], 0)} と ${f(M.EQ_ROUND[1], 0)} です。上のほうは安定で、漁業の定常状態です。下のほうは不安定で、それより下に押された個体群は崩壊します。</p>
      <p><i>H</i> が増えると2つは近づき、増加率のピークである ${t(String.raw`H = rK/4 = ${M.HMAX}`)} で出会って消えます。それより大きい収穫では、どの <i>P</i> でも <i>P</i>′ &lt; 0 となり、個体群は最初にどれだけ大きくても絶滅します。</p>
      <p>パラメータがある値を通過するとき平衡点が突然変わることを<b>分岐</b>といい、このように2つの平衡点が合体して消える種類は、サドルノード分岐といいます。図は、<i>H</i> に対する平衡点をプロットします。安定な枝は実線、不安定な枝は破線です。</p>`,
    cam: cam('harvest', 25, { az: -5 }), lit: 'harvestNow', look: {}, scene: 'harvest',
    fig: "収穫 H に対する平衡点",
  },
  {
    kicker: '2.5', title: "非線形モデル", sub: "2次の抵抗を受けて落下する",
    body: `
      <p class="lede">スカイダイバーの速さでは、空気抵抗は速さの2乗に比例して大きくなります。質量 <i>m</i> = ${M.MASS} kg、抵抗係数 <i>c</i> = ${M.CD} kg/m のとき、</p>
      <div class="eq">${tex(String.raw`\frac{dv}{dt} = g - \frac{c}{m}v^2 = ${M.G} - \frac{v^2}{320}`)}</div>
      <p>これは自励で、その位相直線には <i>v</i> &gt; 0 に平衡点が1つあります：${t(String.raw`v_T = \sqrt{mg/c} = \sqrt{3136} = ${M.VT}`)} m/s で、安定です。</p>
      <p>変数分離形でもあります。部分分数分解を使うと、${t(String.raw`\int \frac{dv}{g - kv^2}`)} から次が得られます。</p>
      <div class="eq">${tex(String.raw`v(t) = v_T \tanh\!\left(\frac{g\,t}{v_T}\right) = ${M.VT}\tanh(${+(M.G / M.VT).toFixed(3)}\,t)`)}</div>
      <p><i>t</i> が小さいとき tanh <i>x</i> ≈ <i>x</i> なので <i>v</i> ≈ <i>gt</i> となり、最初は自由落下です（破線）。スカイダイバーが終端速度の 90% に達するのは ${t(String.raw`\tanh x = 0.9`)} のとき、つまり <i>t</i> ≈ ${f(M.T90)} s です。</p>`,
    cam: cam('drag', 25, { az: 5 }), lit: 'dragNow', look: {}, scene: 'drag',
    fig: "v′ = g − (c/m)v²",
  },
];

const ff = (x, n = 2) => f(x, n);
export const PLATES = {
  coverField: { text: "傾きは y だけで決まるので、線分のどの列も同じです。", facts: () => [['f(y)', "−0.05y(y − 2)(y − 6)"]] },
  coverEq: { text: "定数解 y = 0、2、6。そこでは傾きがゼロです。", facts: () => [['equilibria', M.EQ.join(', ')]] },
  coverSols: { text: "6つの解。2 より下から始まるものは 0 に沈み、上から始まるものは 6 へ上がるか下がります。平衡点を横切るものはありません。",
    facts: s => { const tc = M.grow(M.clk(s, 'cover'), M.T_END); return [['t', ff(tc, 1)], ...M.Y0S.map((y0, i) => [`from ${f(y0)}`, ff(M.sol(i, tc))])]; } },
  coverLine: { text: "位相直線：f の符号を示す矢印をつけた y 軸。塗りつぶした点は安定な平衡点、白抜きは不安定な平衡点です。",
    facts: () => [['stable', '0, 6'], ['unstable', '2']] },
  tank: { text: `よくかき混ぜた ${M.VOL} L のタンク。流入と流出が等しいので、体積は変わりません。`, facts: () => [['volume', `${M.VOL} L`]] },
  flows: { text: `${M.CIN} kg/L の食塩水が ${M.FLOW} L/min で流れ込み、混合液はタンクの濃度 Q/${M.VOL} で ${M.FLOW} L/min で出ていきます。`,
    facts: () => [["流入する塩", `${M.RATE_IN} kg/min`], ["流出する塩", `Q/${M.TAU} kg/min`]] },
  salt: { text: "タンクに溶けた塩。流入する濃度に向かって増えていきます。",
    facts: s => { const Q = M.tank(M.grow(M.clk(s, 'tank'), M.TANK_T)); return [['Q', `${ff(Q)} kg`], ['concentration', `${ff(Q / M.VOL, 3)} kg/L`]]; } },
  amount: { text: `解 Q = ${M.QMAX}(1 − e^(−t/${M.TAU}))。`, facts: () => [[`Q(${M.T_CHECK})`, `${ff(M.Q_CHECK)} kg`], ["限界の半分になるのは", `${ff(M.T_HALF)} min`]] },
  now: { text: "接線の傾きは方程式が与える変化率 1 − Q/20 kg/min で、タンクが満たされるほど小さくなります。",
    facts: s => { const t = M.grow(M.clk(s, 'tank'), M.TANK_T), Q = M.tank(t); return [['t', `${ff(t, 1)} min`], ['Q', `${ff(Q)} kg`], ['Q′', `${ff(M.tankRate(Q), 3)} kg/min`]]; } },
  tankLimit: { text: `Q/${M.TAU} = ${M.RATE_IN} のとき、流入と流出が等しくなり、そのときの塩は ${M.QMAX} kg です。`, facts: () => [['limit', `${M.QMAX} kg`]] },
  fGraph: { text: "方程式の右辺 f(y) = −0.05y(y − 2)(y − 6) を y の関数として表したもの。その零点が平衡点です。",
    facts: () => [['zeros', '0, 2, 6']] },
  phaseLine: { text: "y 軸上の矢印：グラフが軸より上の所では右向き（y が増加）、下の所では左向き。", facts: () => [["上向きになる範囲", '(−∞, 0), (2, 6)'], ["下向きになる範囲", '(0, 2), (6, ∞)']] },
  phaseEq: { text: "塗りつぶし：安定（矢印が両側から向かってくる）。白抜き：不安定（矢印が遠ざかる）。", facts: () => [['0', 'stable'], ['2', 'unstable'], ['6', 'stable']] },
  phaseNow: { text: "y = 2.05 から始まる解：軸上のその値と、その上に f(y) で表した変化率。",
    facts: s => { const y = M.sol(M.PHASE_I, M.grow(M.clk(s, 'phase'), M.T_END)); return [['y', ff(y)], ['f(y)', ff(M.f(y), 3)]]; } },
  tangents: { text: "f の零点での接線。右下がりは安定、右上がりは不安定を意味します。", facts: () => M.EQ.map(y => [`f′(${y})`, ff(M.df(y), 1)]) },
  upper: { text: "上の平衡点 500(1 + √(1 − H/125))：安定で、個体数が落ち着く先です。", facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['P*', e.length ? ff(e[1], 0) : 'none']]; } },
  lower: { text: "下の平衡点 500(1 − √(1 − H/125))：不安定で、しきい値です。", facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['P*', e.length ? ff(e[0], 0) : 'none']]; } },
  fold: { text: `H = ${M.HMAX} で2つの平衡点が P = ${M.K_H / 2} で出会い、それを超えると平衡点はなくなります。`, facts: () => [['H', `${M.HMAX}`], ['P', `${M.K_H / 2}`]] },
  harvestNow: { text: "いまの収穫での位相直線を縦に描いたもの：平衡点の間では上向き、外側では下向き。",
    facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['equilibria', e.length ? e.map(p => ff(p, 0)).join(', ') : "なし：崩壊"]]; } },
  dragCurve: { text: `静止状態からの v = ${M.VT} tanh(gt/${M.VT})。`, facts: s => { const t = M.grow(M.clk(s, 'drag'), M.DRAG_T); return [['t', `${ff(t, 1)} s`], ['v', `${ff(M.drag(t), 1)} m/s`]]; } },
  freeFall: { text: "空気がなければ v = gt です。最初の1、2秒は、スカイダイバーはこれにほぼ従います。", facts: () => [['slope', `${M.G} m/s²`]] },
  dragTerminal: { text: `重さと抵抗は v = √(mg/c) でつり合います。点はその 90%、${ff(0.9 * M.VT, 1)} m/s です。`, facts: () => [['terminal', `${M.VT} m/s`], ["90% になるのは", `${ff(M.T90)} s`]] },
  dragNow: { text: "加速度 9.8 − v²/320、つまり曲線の傾き。", facts: s => { const v = M.drag(M.grow(M.clk(s, 'drag'), M.DRAG_T)); return [['v', `${ff(v, 1)} m/s`], ['v′', `${ff(M.dragRate(v))} m/s²`]]; } },
};
