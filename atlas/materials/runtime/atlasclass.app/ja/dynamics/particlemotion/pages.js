// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const n = (x, d = 3) => String(+x.toFixed(d));                                                    // a number inside LaTeX
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

export const PAGES = [
  {
    kicker: "第1章", title: "質点の運動学", sub: "どこにあり、どれだけ速く、どちらへ向かうか",
    body: `
      <p class="lede">動力学は、加速する物体を扱う力学の一部門である。それは二つに分かれる。<b>運動学</b>は運動の幾何学 (位置、速度、加速度で、その原因は問わない) で、<b>運動力学</b>はその運動を、原因となる力と結びつける。この章は<b>質点</b>の運動学である。質点とは、問題にとって大きさと回転が問題にならない物体のことである。</p>
      <p>質点の位置は位置ベクトル <b>r</b>(<i>t</i>) で表される。速度はそれが変化する速さで、加速度は速度が変化する速さである。</p>
      <div class="eq">${tex(String.raw`\mathbf v = \frac{d\mathbf r}{dt} \qquad \mathbf a = \frac{d\mathbf v}{dt} = \frac{d^2\mathbf r}{dt^2}`)}</div>
      <p>図の質点は楕円を回っている。速度 (青) は常に経路に沿う。加速度 (赤) はそうではなく、ここでは一周を通して楕円の中心に向かうので、一周のうち二つの区間では質点を加速させ、他の二つの区間では減速させながら、向きも変える。</p>
      <p>この章では、その運動を、問題に合った座標で記述する。直線に沿って、<i>x</i> と <i>y</i> で、経路に沿う方向と直交する方向で、あるいは回転する中心から外向きの方向で。その後、ひもで質点をつなぎ、動く二人の観測者を比べる。</p>`,
    cam: cam('open', 16.5, { az: -8, el: 6 }), lit: 'oAcc', look: {}, scene: 'open',
    fig: "速度は経路に沿い、加速度は沿わない",
  },
  {
    kicker: '1.1', title: "直線運動", sub: "直線上の位置、速度、加速度",
    body: `
      <p class="lede">直線上では、位置は固定された原点 O から測った一つの数 <i>s</i> で表され、速度と加速度も同様である。その符号が向きを表す。</p>
      <div class="eq">${tex(String.raw`v = \frac{ds}{dt} \qquad a = \frac{dv}{dt} \qquad a\,ds = v\,dv`)}</div>
      <p>三つ目の関係は、最初の二つから <i>dt</i> を消去して得られる。<i>a</i> が位置の関数として分かっているときに使う式である。</p>
      <p>ここでの質点は、${tex.inline(String.raw`0 \le t \le ${M.T1}`)} の間 ${tex.inline(String.raw`s = t^3 - 9t^2 + 15t`)} (m、<i>t</i> は s) で動く。微分すると、</p>
      <div class="eq">${tex(String.raw`v = 3t^2 - 18t + 15 = 3(t-1)(t-5) \qquad a = 6t - 18`)}</div>
      ${rows(["<i>t</i> (s)", '0', '1', '3', '5', '6'], [["<i>s</i> (m)", ...[0, 1, 3, 5, 6].map(t => g(M.s1(t)))], ["<i>v</i> (m/s)", ...[0, 1, 3, 5, 6].map(t => g(M.v1(t)))], ["<i>a</i> (m/s²)", ...[0, 1, 3, 5, 6].map(t => g(M.a1(t)))]])}
      <p>速度は <i>t</i> = ${M.STOPS1[0]} s と ${M.STOPS1[1]} s でゼロになる。質点は止まって引き返す。したがって 6 s の間の<b>変位</b> ${tex.inline(String.raw`s(6) - s(0) = ${n(M.DISP1)}\text{ m}`)} は<b>移動距離</b>とは異なり、移動距離は各区間を符号なしで足したものである。</p>
      <div class="eq">${tex(String.raw`|${n(M.s1(1))} - 0| + |${n(M.s1(5))} - ${n(M.s1(1))}| + |${n(M.s1(6))} - (${n(M.s1(5))})| = ${n(M.DIST1)}\text{ m}`)}</div>
      <p>速度と加速度の符号は一致するとは限らない。1 &lt; <i>t</i> &lt; 3 s では <i>v</i> &lt; 0 かつ <i>a</i> &lt; 0 で、質点は −<i>s</i> 方向に動いて加速する。3 &lt; <i>t</i> &lt; 5 s では、<i>v</i> &lt; 0 に対して <i>a</i> &gt; 0 なので、減速する。</p>`,
    cam: cam('rect', 22, { az: -4, dy: 0.6 }), lit: 'rV', look: {}, scene: 'rect',
    fig: "一つの質点の s、v、a",
  },
  {
    kicker: '1.2', title: "等加速度運動", sub: "三つの式、一つの制動距離",
    body: `
      <p class="lede"><i>a</i> が定数 <i>a</i><sub>c</sub> のとき、三つの関係は、<i>t</i> = 0 で <i>s</i> = <i>s</i>₀、<i>v</i> = <i>v</i>₀ として、閉じた形に積分できる。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v = v_0 + a_c t \\ s = s_0 + v_0 t + \tfrac12 a_c t^2 \\ v^2 = v_0^2 + 2a_c(s - s_0) \end{gathered}`)}</div>
      <p>三つ目は ${tex.inline(String.raw`v\,dv = a_c\,ds`)} から得られ、時間をまったく必要としない。これらは <i>a</i> が一定の間だけ成り立つ。地表付近の重力や、一定のブレーキである。ばね、抗力、ロケットには当てはまらない。</p>
      <p>${M.BRAKE.v0} m/s の車が、一定の ${-M.BRAKE.a} m/s² で制動する。<i>v</i> = 0 とおくと、</p>
      <div class="eq">${tex(String.raw`t = \frac{v_0}{|a_c|} = \frac{${M.BRAKE.v0}}{${-M.BRAKE.a}} = ${n(M.T_STOP)}\text{ s} \qquad s - s_0 = \frac{v_0^2}{2|a_c|} = \frac{${M.BRAKE.v0 ** 2}}{${-2 * M.BRAKE.a}} = ${n(M.S_STOP)}\text{ m}`)}</div>
      <p><i>v</i> と <i>s</i> のグラフは、横向きの放物線である。車の速さが半分になるのは ${g(M.S_HALF, 1)} m 進んだときで、これは制動距離の 4 分の 3 にあたる。運動エネルギーは <i>v</i>² に比例するので、速さの前半の半分で制動距離の 4 分の 3 を使う。速さが 2 倍になると、制動距離は 4 倍になる。</p>`,
    cam: cam('brake', 21.5, { az: 6 }), lit: 'bCurve', look: {}, scene: 'brake',
    fig: "制動: v と s の関係",
  },
  {
    kicker: '1.3', title: "グラフから読む運動", sub: "傾きと面積",
    body: `
      <p class="lede">運動が段階的に変わる (加速、巡航、制動) ときは、一つの式では表せない。グラフなら表せる。読み方は二つの事実による。</p>
      <ul>
        <li><i>s</i>–<i>t</i> グラフの<b>傾き</b>が <i>v</i>、<i>v</i>–<i>t</i> グラフの傾きが <i>a</i> である。</li>
        <li><i>a</i>–<i>t</i> グラフの下の<b>面積</b>が <i>v</i> の変化、<i>v</i>–<i>t</i> グラフの下の面積が <i>s</i> の変化である。</li>
      </ul>
      <p>ここでの列車は、10 s で 20 m/s に達し、20 s その速さを保ち、5 s で止まる。その加速度は三つの傾き、2、0、−4 m/s² である。移動距離は <i>v</i> の下の面積で、三角形、長方形、三角形の和になる。</p>
      <div class="eq">${tex(String.raw`\Delta s = \tfrac12(10)(20) + (20)(20) + \tfrac12(5)(20) = 100 + 400 + 50 = ${n(M.S_ER)}\text{ m}`)}</div>
      <p>下では、面積が積み上がって <i>s</i>(<i>t</i>) になる様子が描かれている。<i>v</i> が増える部分では <i>s</i> は上向きに曲がる (放物線)、<i>v</i> が一定の部分では <i>s</i> は直線になり、制動の間は曲がって ${g(M.S_ER)} m で平らになる。そこでは傾き、つまり速さがゼロになる。</p>
      <p>同じ読み方は逆にも使える。<i>a</i>–<i>s</i> グラフからは ${tex.inline(String.raw`\tfrac12(v_2^2 - v_1^2) = \int a\,ds`)} を通して <i>v</i> が得られる。その下の面積は <i>v</i>² の変化の半分である。</p>`,
    cam: cam('erratic', 20, { az: 0, dy: 0 }), lit: 'eArea', look: {}, scene: 'erratic',
    fig: "v の下の面積が s",
  },
  {
    kicker: '1.4', title: "曲線運動: x と y", sub: "二つの直線運動の問題を同時に",
    body: `
      <p class="lede">平面では ${tex.inline(String.raw`\mathbf r = x\,\mathbf i + y\,\mathbf j`)} であり、<b>i</b> と <b>j</b> は変化しないので、各成分は別々に微分できる。${tex.inline(String.raw`v_x = \dot x,\ a_x = \ddot x`)} で、<i>y</i> も同様である。曲線運動は、同じ時計を共有する二つの直線運動になる。</p>
      <p>投射体が典型的な例である。空気を無視すると、${tex.inline(String.raw`a_x = 0`)} と ${tex.inline(String.raw`a_y = -g`)} である。ボールが水平な地面から、水平より ${M.PROJ.deg}° 上向きに ${M.PROJ.v0} m/s で飛び出す。</p>
      <div class="eq">${tex(String.raw`v_{x} = ${M.PROJ.v0}\cos ${M.PROJ.deg}^\circ = ${n(M.VX0, 2)}\text{ m/s} \qquad v_{y0} = ${M.PROJ.v0}\sin ${M.PROJ.deg}^\circ = ${n(M.VY0, 2)}\text{ m/s}`)}</div>
      <p>鉛直方向は等加速度の問題である。<i>y</i> = 0 に戻るまで空中にあり、${tex.inline(String.raw`t = 2v_{y0}/g = ${n(M.T_FLIGHT, 3)}\text{ s}`)} で、${tex.inline(String.raw`h = v_{y0}^2/2g = ${n(M.H_MAX, 2)}\text{ m}`)} まで上がる。水平方向は等速なので、着地する位置は</p>
      <div class="eq">${tex(String.raw`R = v_x\,t = ${n(M.VX0, 2)}(${n(M.T_FLIGHT, 3)}) = ${n(M.RANGE, 1)}\text{ m}`)}</div>
      <p>離れたところになる。<i>t</i> を消去すると経路 ${tex.inline(String.raw`y = x\tan\theta_0 - \dfrac{g x^2}{2 v_0^2\cos^2\theta_0}`)} が得られ、放物線である。頂点では <i>v<sub>y</sub></i> = 0 だが速さはゼロではなく、<i>v<sub>x</sub></i>、すなわち ${g(M.VX0, 2)} m/s で、加速度はなお <i>g</i> で真下向きである。</p>`,
    cam: cam('proj', 21, { az: 5 }), lit: 'pVel', look: {}, scene: 'proj',
    fig: "x 方向と y 方向の投射体",
  },
  {
    kicker: '1.5', title: "法線成分と接線成分", sub: "経路に沿う方向と、その中心に向かう方向",
    body: `
      <p class="lede">経路が分かっている (道路、軌道) ときは、経路に沿って測るのが最も簡単なことが多い。<b>u</b><sub>t</sub> を質点の進む向き、<b>u</b><sub>n</sub> を曲率中心に向かう向きとする。すると</p>
      <div class="eq">${tex(String.raw`\mathbf v = v\,\mathbf u_t \qquad \mathbf a = \dot v\,\mathbf u_t + \frac{v^2}{\rho}\,\mathbf u_n`)}</div>
      <p>ここで ρ はその点での経路の<b>曲率半径</b>である。二つの成分は別の役割をもつ。<i>a<sub>t</sub></i> = <i>dv</i>/<i>dt</i> は速さを変え、<i>a<sub>n</sub></i> = <i>v</i>²/ρ は向きを変える。直線の道路では ρ は無限大で <i>a<sub>n</sub></i> = 0 であり、等速のときは <i>a<sub>t</sub></i> = 0 だが、曲がる質点はそれでも加速している。</p>
      <p>半径 ${M.NT.rho} m のカーブを走る車が、${M.NT.v} m/s で、${M.NT.at} m/s² で加速している。</p>
      <div class="eq">${tex(String.raw`a_n = \frac{v^2}{\rho} = \frac{${M.NT.v}^2}{${M.NT.rho}} = ${n(M.AN)}\text{ m/s}^2 \qquad a = \sqrt{${M.NT.at}^2 + ${n(M.AN)}^2} = ${n(M.A_NT, 2)}\text{ m/s}^2`)}</div>
      <p><i>y</i>(<i>x</i>) で与えられる経路では、曲率半径は</p>
      <div class="eq">${tex(String.raw`\rho = \frac{\left[1 + (dy/dx)^2\right]^{3/2}}{\left|d^2y/dx^2\right|}`)}</div>
      <p>図では、車は一周の半分で加速し、残りの半分で減速する。<i>a<sub>t</sub></i> が向きを変える一方で、<i>a<sub>n</sub></i> は常に内向きで、車が最も速いところで最も長くなる様子を見よう。</p>`,
    cam: cam('nt', 16.5, { az: -6 }), lit: 'nA', look: {}, scene: 'nt',
    fig: "aₜ は速さを、aₙ は向きを変える",
  },
  {
    kicker: '1.6', title: "極座標", sub: "中心から外向きの方向と、その周りの方向",
    body: `
      <p class="lede">質点の位置が、ある点からの距離 <i>r</i> と角 θ (レーダー、回転するアーム、惑星) で決まるときは、外向きの <b>u</b><sub>r</sub> と、それに直角で θ が増える向きの <b>u</b><sub>θ</sub> を使う。どちらも θ とともに回転し、その回転が項を加える。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v = \dot r\,\mathbf u_r + r\dot\theta\,\mathbf u_\theta \\ \mathbf a = (\ddot r - r\dot\theta^2)\,\mathbf u_r + (r\ddot\theta + 2\dot r\dot\theta)\,\mathbf u_\theta \end{gathered}`)}</div>
      <p>${tex.inline(String.raw`-r\dot\theta^2`)} は向心成分で、内向きである。${tex.inline(String.raw`2\dot r\dot\theta`)} は<b>コリオリ</b>成分である。回転するアームに沿って外向きに滑るカラーは横方向に押される必要がある。外側ほどアームの動きが速いからである。</p>
      <p>ある瞬間に、カラーが <i>r</i> = ${M.PO.r} m にあり、${M.PO.rd} m/s で外向きに滑り、${M.PO.rdd} m/s² で加速している。アームは一定の ${M.PO.thd} rad/s で回っている。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_r = ${n(M.VR)},\ v_\theta = (${M.PO.r})(${M.PO.thd}) = ${n(M.VTH)} \text{ m/s} \\ a_r = ${M.PO.rdd} - (${M.PO.r})(${M.PO.thd})^2 = ${n(M.AR)}\text{ m/s}^2 \\ a_\theta = 0 + 2(${M.PO.rd})(${M.PO.thd}) = ${n(M.ATH)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>したがって、カラーは ${g(M.V_PO, 2)} m/s で動き、${g(M.A_PO, 2)} m/s² で加速する。アームに沿って外向きに加速していても、加速度は主に内向きである。</p>`,
    cam: cam('polar', 15.5, { az: 5 }), lit: 'cAcc', look: {}, scene: 'polar',
    fig: "回転するアーム上のカラー",
  },
  {
    kicker: '1.7', title: "従属運動", sub: "一本のひも、二つのブロック",
    body: `
      <p class="lede">伸びないひもでつながれた質点は自由には動けない。ひもの長さが、それらの位置の関係を決める。各位置を固定した基準から測り、ひもの各区間を足し合わせ、合計を定数とおく。</p>
      <p>ここでは、ひもは天井に結ばれ、下へ降りてブロック B を支える滑車を回り、固定滑車の上を越えて、ブロック A に下りている。<i>s<sub>A</sub></i> と <i>s<sub>B</sub></i> を天井から下向きに測ると、B には二本、A には一本が下がっている。</p>
      <div class="eq">${tex(String.raw`\begin{gathered} 2s_B + s_A = L \\ 2v_B + v_A = 0 \qquad 2a_B + a_A = 0 \end{gathered}`)}</div>
      <p>滑車に巻きついたひもの長さは一定なので、微分すると消える。A が ${M.PU.vA} m/s で引き下げられると、${tex.inline(String.raw`v_B = -v_A/2 = ${n(M.VB)}\text{ m/s}`)} となり、B は ${g(-M.VB)} m/s で上がる。B が 1 m 上がると両方の本からひもが取られるので、B の動きは半分になる。</p>
      <p>この方法はどんな装置にも使える。ひも一本につき式が一つで、ひもの数だけ必要になる。<i>n</i> 本のひもで滑車に吊られたブロックは、自由端の 1/<i>n</i> の速さで動く。巻き上げ機が距離と力を交換するのはこのためである。</p>`,
    cam: cam('pulley', 15, { az: -5 }), lit: 'dCord', look: {}, scene: 'pulley',
    fig: "2s_B + s_A = L",
  },
  {
    kicker: '1.8', title: "相対運動", sub: "動く観測者から見えるもの",
    body: `
      <p class="lede">A から見た B の位置は ${tex.inline(String.raw`\mathbf r_{B/A} = \mathbf r_B - \mathbf r_A`)} である。回転せずに動く観測者について微分すると、</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v_B = \mathbf v_A + \mathbf v_{B/A} \\ \mathbf a_B = \mathbf a_A + \mathbf a_{B/A} \end{gathered}`)}</div>
      <p>車 A が東へ ${M.REL.vA[0]} m/s、車 B が北へ ${M.REL.vB[1]} m/s で走る。A の乗客にとって、B の速度は</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v_{B/A} = \mathbf v_B - \mathbf v_A = \langle ${M.VBA[0]}, ${M.VBA[1]} \rangle\text{ m/s} \\ |\mathbf v_{B/A}| = \sqrt{${-M.VBA[0]}^2 + ${M.VBA[1]}^2} = ${n(M.VBA_MAG)}\text{ m/s} \end{gathered}`)}</div>
      <p>西から北へ ${tex.inline(String.raw`\tan^{-1}(${M.VBA[1]}/${-M.VBA[0]}) = ${n(M.VBA_DEG, 1)}^\circ`)} の向きである。乗客には B が後ろ向きかつ横向きに ${g(M.VBA_MAG)} m/s で滑って見えるが、どちらの車もそんな速さでは走っていない。</p>
      <p>右のベクトル三角形は、この式を図にしたものである。<b>v</b><sub>A</sub> の先に <b>v</b><sub>B/A</sub> をつなぐと <b>v</b><sub>B</sub> になる。動く車の窓の雨、風の中を飛ぶ飛行機、流れを横切る船も、同じ三角形である。観測者も<i>回転</i>するとき (回転する台)、追加の項が現れる。剛体についてはそれらを 5 章で扱う。</p>`,
    cam: cam('rel', 22, { az: 4, dx: 0.9 }), lit: 'lTri', look: {}, scene: 'rel',
    fig: "v_B = v_A + v_B/A",
  },
];

const P = (scene, s) => M.phase(scene, s);
export const PLATES = {
  oPath: { text: "楕円 x = 4 cos θ, y = 2.2 sin θ、θ は一定の割合で増える。", facts: () => [['half-widths', `${M.OPEN.a} and ${M.OPEN.b}`]] },
  oParticle: { text: "質点。位置ベクトルは中心からそこへ向かう。", facts: s => { const [x, y] = M.opos(2 * Math.PI * P('open', s)); return [['x', g(x, 2)], ['y', g(y, 2)]]; } },
  oVel: { text: "速度はどの点でも経路に接する。質点は向かっている方向へ進む。", facts: s => { const v = M.ovel(2 * Math.PI * P('open', s)); return [["速さ (θ̇ あたり)", g(Math.hypot(...v), 2)]]; } },
  oAcc: { text: "加速度は中心に向かう。速度に沿う成分は速さを変え、直交する成分は質点を曲げる。", facts: s => { const th = 2 * Math.PI * P('open', s), v = M.ovel(th), a = M.oacc(th), along = (v[0] * a[0] + v[1] * a[1]) / Math.hypot(...v); return [["経路に沿って", g(along, 2)], [along > 1e-3 ? "加速中" : along < -1e-3 ? "減速中" : 'steady', '']]; } },
  rParticle: { text: "直線上の質点。青い矢印は速度で、t = 1 s と 5 s で反転する。", facts: s => { const t = M.t1(P('rect', s)); return [['t', `${g(t, 2)} s`], ['s', `${g(M.s1(t), 2)} m`], ['v', `${g(M.v1(t), 2)} m/s`]]; } },
  rS: { text: "s(t) = t³ − 9t² + 15t。最高点は t = 1 s、最低点は t = 5 s。", facts: () => [['s(1)', `${g(M.s1(1))} m`], ['s(5)', `${g(M.s1(5))} m`], ['s(6)', `${g(M.s1(6))} m`]] },
  rV: { text: "v(t) = 3t² − 18t + 15、s の傾き。その零点で質点は折り返す。", facts: s => { const t = M.t1(P('rect', s)); return [['v', `${g(M.v1(t), 2)} m/s`], ["距離、0 から 6 s", `${M.DIST1} m`]]; } },
  rA: { text: "a(t) = 6t − 18、v の傾き。t = 3 s より前は負、後は正。", facts: s => { const t = M.t1(P('rect', s)); return [['a', `${g(M.a1(t), 2)} m/s²`]]; } },
  bCar: { text: `${M.BRAKE.v0} m/s から一定の ${-M.BRAKE.a} m/s² で制動する車。`, facts: s => { const t = M.tb(P('brake', s)); return [['t', `${g(Math.min(t, M.T_STOP), 2)} s`], ['v', `${g(M.bv(t), 2)} m/s`], ['s', `${g(M.bs(t), 1)} m`]]; } },
  bCurve: { text: "距離と速さの関係: v = √(v₀² + 2as)。終わりに近づくほど急で、最後の数 m で最も速さを失う。", facts: () => [["s = 31.25 m での v", `${g(M.vOfS(M.S_STOP / 2), 2)} m/s`], ["v が半分になる位置", `${g(M.S_HALF, 2)} m`]] },
  bStop: { text: "車が止まる位置: v₀²/(2|a|)。", facts: () => [['distance', `${M.S_STOP} m`], ['time', `${M.T_STOP} s`]] },
  eV: { text: "三つの直線部分からなる速度。それぞれの傾きが加速度である。", facts: () => [["0–10 s", "2 m/s²"], ["10–30 s", '0'], ["30–35 s", "−4 m/s²"]] },
  eArea: { text: "0 から t までの v の下の面積が、列車が進んだ距離である。", facts: s => { const t = M.te(P('erratic', s)); return [['t', `${g(t, 1)} s`], ['area', `${g(M.se(t), 1)} m`]]; } },
  eS: { text: "面積から作った s(t)。各時刻での傾きが v である。", facts: () => [['total', `${M.S_ER} m`]] },
  pPath: { text: "空気抵抗がないときにボールがたどる放物線。", facts: () => [["滞空時間", `${g(M.T_FLIGHT, 3)} s`], ['range', `${g(M.RANGE, 2)} m`], ['top', `${g(M.H_MAX, 3)} m`]] },
  pBall: { text: `水平な地面から、${M.PROJ.v0} m/s、${M.PROJ.deg}° で打ち出されたボール。`, facts: s => { const t = M.tp(P('proj', s)); return [['t', `${g(t, 2)} s`], ['x', `${g(M.px(t), 2)} m`], ['y', `${g(M.py(t), 2)} m`]]; } },
  pVel: { text: "速度とその成分。vₓ は変わらず、v_y は頂点でゼロまで縮み、その後は下向きに増える。", facts: s => { const t = M.tp(P('proj', s)); return [['vₓ', `${g(M.VX0, 2)} m/s`], ['v_y', `${g(M.pvy(t), 2)} m/s`]]; } },
  pAcc: { text: "重力: 唯一の加速度で、飛行中のどの点でも同じ。", facts: () => [['g', `${M.G} m/s²`]] },
  nPath: { text: "円形の道路: 曲率半径はどこでも同じ。", facts: () => [['ρ', `${M.NT_R} m`]] },
  nCar: { text: `平均して ${M.NT_LAP} s で一周する車。一周のうち、片側のほうがもう片側より速い。`, facts: s => { const u = P('nt', s); return [['speed', `${g(M.ntV(u), 2)} m/s`]]; } },
  nVel: { text: "uₜ に沿う速度、進行方向。", facts: s => [['v', `${g(M.ntV(P('nt', s)), 2)} m/s`]] },
  nAt: { text: "aₜ = dv/dt、経路に沿う。車が加速している間は前向き、減速している間は後ろ向き。", facts: s => [['aₜ', `${g(M.ntAt(P('nt', s)), 2)} m/s²`]] },
  nAn: { text: "aₙ = v²/ρ、中心に向かう。カーブでは、等速でもなくならない。", facts: s => [['aₙ', `${g(M.ntAn(P('nt', s)), 2)} m/s²`]] },
  nA: { text: "全加速度: 二つの成分の和。カーブの内側を向き、半径の前または後ろにずれる。", facts: s => { const u = P('nt', s); return [['a', `${g(Math.hypot(M.ntAt(u), M.ntAn(u)), 2)} m/s²`]]; } },
  cArm: { text: `アームは O まわりに一定の割合で、${M.PO_RUN} s で一回転する。`, facts: s => [['θ̇', `${g(M.poRates(P('polar', s)).thd, 3)} rad/s`]] },
  cCollar: { text: "カラーは回転しながら、アームに沿って出入りして滑る。", facts: s => { const q = M.poRates(P('polar', s)); return [['r', `${g(q.r, 2)} m`], ['ṙ', `${g(q.rd, 2)} m/s`]]; } },
  cVel: { text: "動径成分 ṙ (アームに沿う) と横方向成分 rθ̇ (アームに直交する)。", facts: s => { const q = M.poRates(P('polar', s)); return [['v_r', `${g(q.vr, 2)} m/s`], ['v_θ', `${g(q.vth, 2)} m/s`]]; } },
  cAcc: { text: "a_r = r̈ − rθ̇²、a_θ = rθ̈ + 2ṙθ̇。2ṙθ̇ の項がコリオリ加速度である。", facts: s => { const q = M.poRates(P('polar', s)); return [['a_r', `${g(q.ar, 2)} m/s²`], ['a_θ', `${g(q.ath, 2)} m/s²`]]; } },
  dFixed: { text: "固定滑車は、ひもを角で曲げるだけである。", facts: () => [] },
  dCord: { text: "ひも。長さは一定なので、A と B の位置は結びついている: 2s_B + s_A = L。", facts: () => [['v_B', "−v_A / 2"]] },
  dB: { text: "ブロック B は二本のひもで吊られる。A の半分の速さで、反対向きに動く。", facts: () => [["v_A = 2 m/s で下向きのとき", `B は ${g(-M.VB)} m/s で上がる`]] },
  dA: { text: "ひもの自由端にあるブロック A。", facts: s => [["A の移動量", `下へ ${g(M.puA(P('pulley', s)), 2)} m`], ["B の移動量", `下へ ${g(-M.puB(P('pulley', s)), 2)} m`]] },
  lRoads: { text: "直角に交わる二つの道路。二台の車が同時に交差点を通る。", facts: () => [] },
  lA: { text: "東へ走る車 A。", facts: () => [['v_A', `東へ ${M.REL.vA[0]} m/s`]] },
  lB: { text: "北へ走る車 B。", facts: () => [['v_B', `北へ ${M.REL.vB[1]} m/s`]] },
  lTri: { text: "式 v_B = v_A + v_B/A を、先端と末端をつないで描いたもの。", facts: () => [['v_B/A', `⟨${g(M.VBA[0])}, ${g(M.VBA[1])}⟩ m/s`]] },
  lSeen: { text: "A の乗客から見た B の速度: 後ろ向き (西) と北向き。", facts: () => [['speed', `${M.VBA_MAG} m/s`], ['direction', `西から北へ ${g(M.VBA_DEG, 1)}°`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/particlemotion.mjs
