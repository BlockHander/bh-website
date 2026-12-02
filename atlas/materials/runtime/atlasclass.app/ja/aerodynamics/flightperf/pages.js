// Chapter 6, page by page: airplane performance. The four forces, the drag polar and the best lift-to-drag ratio,
// drag against speed, gliding, and turns and the stall. Every number from model.js (a hypothetical light airplane).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const A = M.AC, G = M.GLIDE;
const kt = v => v * 3600 / 1852;

export const PAGES = [
  {
    kicker: "第6章", title: "飛行機の性能", sub: "4つの力",
    body: `
      <p class="lede">ここまでの内容は、飛行機全体にはたらく四つの力、つまり<b>揚力</b>、<b>重力</b>、<b>推力</b>、<b>抗力</b>に集まります。定常な水平飛行では、これらは二つずつつり合います。</p>
      <div class="eq">${tex(String.raw`L = W, \qquad T = D`)}</div>
      <p>この章では、仮の4人乗り飛行機を一機とりあげます。重さ ${f(A.W / 1000, 0)} kN で、第4章の ${A.b} m × ${f(A.S / A.b, 1)} m の翼(<i>S</i> = ${A.S} m²、<i>AR</i> = ${f(A.AR, 2)})をもちます。海面を ${A.Vcr} m/s で巡航するとき、${f(A.W / 1000, 0)} kN を支えるのに必要な推力はわずか ${f(A.Dcr, 0)} N で、揚抗比は ${f(A.W / A.Dcr, 1)} です。</p>
      <p>性能とは、これらのつり合いから何がわかるか、つまり、どこまで遅く飛べるか、どこまで滑空できるか、どれだけ小さく旋回できるかを調べることです。</p>
      <p class="hintline">推力と抗力は、揚力と重力の5倍に拡大して描いています。</p>
`,
    cam: { target: at('forces', 0, 2.2, 0), az: -24, el: 14, dist: 23 }, lit: 'forces', scene: 'forces', look: {},
    fig: "50 m/s での水平巡航",
  },
  {
    kicker: '6.1', title: "抗力極曲線", sub: "最大揚抗比",
    body: `
      <p class="lede">飛行機全体の抗力係数は、揚力に関係しない部分(摩擦抗力と圧力抗力、第3章)に、第4章の誘導抗力を加えたものです。</p>
      <div class="eq">${tex(String.raw`C_D = C_{D,0} + K C_L^2, \qquad K = \frac{1}{\pi e\, AR}`)}</div>
      <p>飛行機全体では、胴体や尾翼が揚力の分布を乱すので、効率 <i>e</i> は翼だけのときより低くなります。ここでは <i>C<sub>D</sub></i><sub>,0</sub> = ${A.CD0}、<i>e</i> = ${A.e} で、固定脚の練習機に典型的な値なので、<i>K</i> = ${f(A.K, 4)} です。</p>
      <p>原点から極曲線上の点へ引いた直線の傾きは <i>C<sub>L</sub></i>/<i>C<sub>D</sub></i> = <i>L</i>/<i>D</i> です。いちばん急な直線は曲線にちょうど接し、そこでは抗力の二つの部分が等しくなります。</p>
      <div class="eq">${tex(String.raw`C_{L} = \sqrt{\frac{C_{D,0}}{K}}, \qquad \left(\frac{L}{D}\right)_\text{max} = \frac{1}{2\sqrt{K\,C_{D,0}}}`)}</div>
      <p>この飛行機では、<i>C<sub>L</sub></i> = ${f(A.CLmd, 3)}、(<i>L</i>/<i>D</i>)<sub>max</sub> = ${f(A.LDmax, 1)} です。旅客機は 17 から 20 に達し、最高のグライダーは 50 以上になります。</p>
`,
    cam: { target: at('polar', 0, 2.4), az: 0, el: 4, dist: 17 }, lit: 'polar', scene: 'polar', look: {},
    fig: "抗力極曲線とその接線",
  },
  {
    kicker: '6.2', title: "速さに対する抗力", sub: "最小抗力の速さ",
    body: `
      <p class="lede">水平飛行では、どの速さでも揚力が重さに等しくなければなりません。遅く飛ぶと、翼はより大きな <i>C<sub>L</sub></i> が必要になるので誘導抗力が増えます。速く飛ぶと、動圧とともに有害抗力が増えます。</p>
      <div class="eq">${tex(String.raw`D = \tfrac12 \rho V^2 S\, C_{D,0} + \frac{K W^2}{\tfrac12 \rho V^2 S}`)}</div>
      <p>第1項は <i>V</i>² に比例して増え、第2項は 1/<i>V</i>² に比例して減ります。その和は、二つが等しくなる最大 <i>L</i>/<i>D</i> のところで最小になります。</p>
      <div class="eq">${tex(String.raw`V_\text{md} = \sqrt{\frac{2W}{\rho S}}\left(\frac{K}{C_{D,0}}\right)^{1/4}`)}</div>
      <p>この飛行機の海面では、<i>V</i><sub>md</sub> = ${f(A.Vmd, 1)} m/s で、そこでの抗力は ${f(A.Dmin, 0)} N、重さを ${f(A.LDmax, 1)} で割った値です。この速さより遅いと、遅く飛ぶほど推力が<i>多く</i>必要になります。これが<b>逆操縦領域</b>で、パイロットは、ゆっくりした最終進入のときにこれに出会います。</p>
      <p class="hintline">飛行機は ${f(A.Vs, 1)} m/s で失速します。これは曲線の左端です(6.4)。</p>
`,
    cam: { target: at('drag', 0, 2.4), az: 0, el: 4, dist: 17 }, lit: 'drag', scene: 'drag', look: {},
    fig: "有害抗力、誘導抗力、全抗力",
  },
  {
    kicker: '6.3', title: "滑空", sub: "エンジンを止めて、どこまで飛べるか",
    body: `
      <p class="lede">エンジンを止めると、飛行機は高さを速さと交換します。経路に沿った重力の成分が抗力とつり合い、重さの残りは揚力が支えます。</p>
      <div class="eq">${tex(String.raw`D = W\sin\gamma, \quad L = W\cos\gamma \quad\Rightarrow\quad \tan\gamma = \frac{1}{L/D}`)}</div>
      <p>滑空角は <i>L</i>/<i>D</i> だけで決まり、重さには関係しません。いちばん平らな滑空は (<i>L</i>/<i>D</i>)<sub>max</sub> のときで、γ = ${f(A.gamma / M.DEG, 1)}° です。この飛行機は高度 ${f(G.h / 1000, 0)} km から ${f(G.dist / 1000, 1)} km 滑空でき、速さは約 ${f(A.Vmd, 0)} m/s、沈下は ${f(A.sink, 1)} m/s です。</p>
      <p>重い飛行機も同じ角度で滑空しますが、速さが大きくなります。2001年には、エアバス A330 が大西洋上で燃料を使い果たし(エア・トランザット236便)、約 120 km 滑空してアゾレス諸島に着陸しました。</p>
      <p class="hintline">真の角度で描いています。抗力は5倍に拡大して描いています。</p>
`,
    cam: { target: at('glide', 0, 1.2), az: -8, el: 14, dist: 30 }, lit: 'glide', scene: 'glide', look: {},
    fig: "最大揚抗比での滑空",
  },
  {
    kicker: '6.4', title: "失速速度と旋回", sub: "急旋回で早く失速する理由",
    body: `
      <p class="lede">飛行機が飛べるいちばん遅い速さは、翼が <i>C<sub>L,</sub></i><sub>max</sub> に達するところです(第2章)。フラップなしで <i>C<sub>L,</sub></i><sub>max</sub> = ${A.CLmax} のとき、次のようになります。</p>
      <div class="eq">${tex(String.raw`V_s = \sqrt{\frac{2W}{\rho S\, C_{L,\max}}}`)}</div>
      <p>海面では ${f(A.Vs, 1)} m/s(${f(kt(A.Vs), 0)} ノット)です。フラップは <i>C<sub>L,</sub></i><sub>max</sub> を上げ、より遅い速さで着陸できるようにします。</p>
      <p>旋回するには、飛行機を φ だけ傾けます。揚力は内側に傾きますが、その鉛直成分はやはり重さを支えなければならないので、揚力は重さの <i>n</i> 倍(<b>荷重倍数</b>)になり、失速速度も一緒に大きくなります。</p>
      <div class="eq">${tex(String.raw`n = \frac{L}{W} = \frac{1}{\cos\phi}, \qquad V_{s,\text{turn}} = V_s\sqrt{n}, \qquad R = \frac{V^2}{g\tan\phi}`)}</div>
      <table class="data">
        <tr><th>バンク角 φ</th><th><i>n</i></th><th>失速速度</th><th>${M.TURN.V} m/s での旋回半径</th></tr>
        ${M.TURN_TABLE.map(r => `<tr><td>${r.d}°</td><td>${f(r.n, 2)}</td><td>${f(r.Vs, 1)} m/s</td><td>${r.d ? `${f(r.R, 0)} m` : 'straight'}</td></tr>`).join('')}
      </table>
      <p>60° では、翼は重さの2倍を支え、失速速度は ${f((Math.SQRT2 - 1) * 100, 0)}% 大きくなります。低速での急旋回が危険なのは、そのためです。</p>
`,
    cam: { target: at('turn', 0, 2.0), az: -14, el: 28, dist: 19 }, lit: 'turn', scene: 'turn', look: {},
    fig: "バンクをつけた旋回",
  },
];

export const PLATES = {
  forces: { text: `揚力と重さは、推力と抗力の約 ${f(A.W / A.Dcr, 0)} 倍です。この比 L/D が、この章の残りの話の中心になります。`,
    facts: () => [["重さ = 揚力", `${f(A.W, 0)} N`], ["50 m/s での推力 = 抗力", `${f(A.Dcr, 0)} N`], ["巡航での C_L", f(M.CLat(A.Vcr), 3)], ["巡航での L/D", f(A.W / A.Dcr, 1)]] },
  polar: { text: `曲線上の各点は、ある揚力係数での、つまりある速さでの飛行機を表します。赤い線は原点からその点まで引いたもので、傾きが L/D です。青い線は、曲線にまだ接する最も急な線です。`,
    facts: s => { const CL = M.polarCL(s.c); return [['C_L', f(CL, 3)], ['C_D', f(M.CD(CL), 4)], ['L/D', f(CL / M.CD(CL), 2)], ["最大 L/D", `${f(A.LDmax, 2)}(C_L ${f(A.CLmd, 3)} のとき)`]]; } },
  drag: { text: `有害抗力は V² に比例して増え、誘導抗力は 1/V² に比例して減ります。赤い全抗力は、二つが交わるところで最小になります。`,
    facts: s => { const v = M.dragV(s.c); return [['V', `${f(v, 1)} m/s`], ['C_L', f(M.CLat(v), 3)], ['parasite', `${f(M.Dpar(v), 0)} N`], ['induced', `${f(M.Dind(v), 0)} N`], ['total', `${f(M.Dtot(v), 0)} N`]]; } },
  glide: { text: `推力がないとき、経路に沿って傾いた重さが、抗力に逆らって飛行機を前へ引きます。`,
    facts: () => [["最大 L/D", f(A.LDmax, 2)], ["滑空角 γ", `${f(A.gamma / M.DEG, 2)}°`], ["最良滑空速度", `${f(A.Vmd, 1)} m/s`], ["沈下率", `${f(A.sink, 2)} m/s`], [`高度 ${f(G.h, 0)} m から`, `${f(G.dist / 1000, 2)} km`]] },
  turn: { text: `赤い揚力は、翼と一緒に傾きます。その鉛直成分は黒い重さとつり合い、内向きの成分(青)が飛行機を旋回させる力です。`,
    facts: s => { const phi = M.bankAt(s.c), n = M.nOf(phi); return [["バンク角 φ", `${f(phi / M.DEG, 1)}°`], ["荷重倍数 n", f(n, 3)], ["失速速度", `${f(A.Vs * Math.sqrt(n), 1)} m/s`], ["50 m/s での旋回半径", `${f(M.radius(M.TURN.V, phi), 0)} m`]]; } },
};
