// Chapter 2, page by page (after the AP Physics 1 organizer, Unit 3). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, KN_SCALE, F_SCALE, TUG_SCALE, DRAG_SCALE, HONEY_SCALE } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dy = 0.5) => [STATIONS[k], dy, 0];
const TG = M.TUG, BD = M.BOARD, DR = M.DRAG, HN = M.HONEY;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursor, label }) {
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + 6}" y="${sy(y) + 14}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${String(y0).replace('-', '−')}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursor ? `<circle class="cursor" r="4.5" data-cursor="${cursor}"/>` : ''}
  </svg>`;
}
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };

const frictionChart = chart({
  x0: 0, x1: 12, y0: 0, y1: 12, xlabel: "加えた力 (N)", ylabel: "摩擦力 (N)", cursor: 'friction', label: "加えた力と摩擦力",
  series: [{ pts: [[0, 0], [M.F_SMAX, M.F_SMAX]], tag: [2.2, 2.2, "静止摩擦: f = F"] }, { pts: [[M.F_SMAX, M.F_K], [12, M.F_K]], tag: [5.6, M.F_K - 1.6, "動摩擦: μk·FN →"] }, { cls: 'trend', pts: [[M.F_SMAX, M.F_SMAX], [M.F_SMAX, M.F_K]] }],
  marks: [[M.F_SMAX, M.F_SMAX, `${f(M.F_SMAX)} N`]],
});

export const PAGES = [
  {
    kicker: "第2章", title: "ニュートンの運動の法則", sub: "運動を変えるもの",
    body: `
      <p class="lede">運動学は運動を記述しました。力学は運動を説明します。<b>力</b>とは押したり引いたりするはたらきで、運動を変えるのは力です。</p>
      <p>力はベクトルで、物体の中心から引いた矢印で表します。1 N は、1 kg の物体に 1 m/s² の加速度を生じさせる力です。この ${f(M.M1, 1)} kg のブロックには2つの力がはたらいています。</p>
      <table class="data">
        <tr><th>力</th><th>記号</th><th>この場合</th></tr>
        <tr><td>重力</td><td>${tex.inline(String.raw`F_\text{g} = mg`)}</td><td>下向きに ${f(M.W1, 1)} N</td></tr>
        <tr><td>垂直抗力（面から）</td><td><i>F</i><sub>N</sub></td><td>上向きに ${f(M.FN, 1)} N</td></tr>
        <tr><td>張力（糸から）</td><td><i>T</i></td><td>—</td></tr>
        <tr><td>摩擦力</td><td><i>f</i></td><td>—</td></tr>
        <tr><td>抗力（空気から）</td><td><i>F</i><sub>d</sub></td><td>—</td></tr>
      </table>
      <p>まず<b>力の図（フリーボディダイアグラム）</b>をかきましょう。物体を点で表し、はたらくすべての力を矢印でかきます。ブロックをクリックすると表示されます。</p>
`,
    cam: { target: at('rest', 0.45), az: -30, el: 12, dist: 9 }, lit: 'rest', scene: 'rest', look: {},
    fig: "静止している物体",
  },
  {
    kicker: '2.1', title: "張力", sub: "糸は引くことしかできない",
    body: `
      <p class="lede"><b>張力</b> <i>T</i> は、糸やロープが糸の方向に引く力です。糸は引くことはできても、押すことはできません。</p>
      <p>左では ${f(M.M1, 1)} kg のブロックが1本の糸でつり下げられています。つり合っているので、<i>T</i> = <i>mg</i> = ${f(M.W1, 1)} N です。</p>
      <p>右では2本の糸が重さを分け合っています。ブロックを支えるのは鉛直成分だけなので、2<i>T</i> sin θ = <i>mg</i> となり、</p>
      <div class="eq">${tex(String.raw`T = \frac{mg}{2\sin\theta}`)}</div>
      <p>糸が水平に近づくと θ が小さくなり、張力は大きくなります。70° で ${f(M.tension2(70), 1)} N、30° で ${f(M.tension2(30), 1)} N、20° で ${f(M.tension2(20), 1)} N です。だから物干しロープは完全にまっすぐには張れません。水平成分どうしは打ち消し合います。</p>
      <div class="charts">${chart({ x0: 10, x1: 90, y0: 0, y1: 60, xlabel: "糸の角度 θ (°)", ylabel: "各糸の張力 (N)", cursor: 'tension', label: "糸の角度と張力",
        series: [{ pts: Array.from({ length: 41 }, (_, i) => { const d = 12 + i * 1.95; return [d, Math.min(M.tension2(d), 60)]; }) }] })}</div>
      <p class="hintline">糸をクリックすると、それぞれの張力が成分に分解されます。</p>
`,
    cam: { target: [STATIONS.tension, 1.5, 0], az: -10, el: 5, dist: 11 }, lit: 'tension', scene: 'tension', look: {},
    fig: "糸1本、次に2本",
  },
  {
    kicker: '2.2', title: "運動の第1法則", sub: "inertia",
    body: `
      <p class="lede">ゼロでない<b>合力</b>がはたらかない限り、静止している物体は静止し続け、直線上を動く物体は同じ速度で動き続けます。</p>
      <p>このブロックは摩擦のない面を ${f(M.V_GLIDE, 1)} m/s ですべっています。重力と垂直抗力がつり合うので Σ<i>F</i> = 0 となり、運動を変えるものは何もありません。ストロボ像は等間隔です。</p>
      <p><b>つり合い</b>とは Σ<i>F</i> = 0 のことです。静止しているだけでなく、等速度で動く場合も含みます。動き<i>続ける</i>ために何かが必要なわけではありません。</p>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 3.6, xlabel: "時間 (s)", ylabel: "位置 (m)", label: "位置と時間：直線のグラフ", series: [{ pts: [[0, 0], [2.4, 3.6]] }] })}</div>`,
    cam: { target: at('glide', 0.45), az: -18, el: 14, dist: 12 }, lit: 'glide', scene: 'glide', look: {},
    fig: "等速度、合力ゼロ",
  },
  {
    kicker: '2.3', title: "水平飛行", sub: "動いているが、つりあっている",
    body: `
      <p class="lede">${M.PLANE.m} kg の飛行機が、水平な直線上を一定の ${M.PLANE.v} m/s で巡航しています。速度は変化していないので、第1法則により合力はゼロです。</p>
      <table class="data">
        <tr><td>揚力（上向き、翼から）</td><td>${(M.PLANE.L / 1000).toFixed(2)} kN</td></tr>
        <tr><td>重力（下向き）</td><td>${(M.PLANE.W / 1000).toFixed(2)} kN</td></tr>
        <tr><td>推力（前向き、プロペラから）</td><td>${(M.PLANE.T / 1000).toFixed(2)} kN</td></tr>
        <tr><td><b>抗力</b>（後ろ向き、空気から）</td><td>${(M.PLANE.D / 1000).toFixed(2)} kN</td></tr>
      </table>
      <p><b>抗力</b>とは、流体中を動く物体に流体が運動と逆向きに及ぼす力です。速さとともに大きくなり、おおよそ ${tex.inline(String.raw`F_\text{d} = \tfrac12 D\rho Av^2`)} です（<i>D</i> は抗力係数、<i>A</i> は流れに面した面積）。エンジンは飛行機を動かし続けるためではなく、抗力を打ち消すために必要なのです。</p>
      <p class="hintline">ここでは矢印は 1 kN あたり ${(KN_SCALE * 100).toFixed(0)} cm で描いています。</p>`,
    cam: { target: [STATIONS.plane, 3.0, 0], az: -26, el: 9, dist: 34 }, lit: 'plane', scene: 'plane', look: {},
    fig: "揚力 = 重力、推力 = 抗力",
  },
  {
    kicker: '2.4', title: "運動の第2法則", sub: "ΣF = ma",
    body: `
      <p class="lede">合力は、その向きに大きさ ${tex.inline(String.raw`\frac{\Sigma F}{m}`)} の加速度を生じさせます。</p>
      <p>摩擦のない面の上で、どちらのブロックも同じ ${f(M.PUSH, 1)} N で押されます。${f(M.M1, 1)} kg のブロックの加速度は ${f(M.A1, 1)} m/s² です。質量が2倍の ${f(M.M2, 1)} kg のブロックは半分の ${f(M.A2, 1)} m/s² になります。</p>
      <p>力が大きいほど加速度は大きく、質量が大きいほど加速度は小さくなります。</p>
      <div class="charts">${chart({ x0: 0, x1: 12, y0: 0, y1: 6, xlabel: "合力 (N)", ylabel: "加速度 (m/s²)", label: "2 kg と 4 kg の物体の合力と加速度", series: [{ pts: [[0, 0], [12, 6]], tag: [9, 4.5, "2 kg"] }, { pts: [[0, 0], [12, 3]], tag: [9.6, 2.4, "4 kg"] }], marks: [[M.PUSH, M.A1, '3.0'], [M.PUSH, M.A2, '1.5']] })}</div>
`,
    cam: { target: [STATIONS.second + 1.2, 0.4, 0], az: -22, el: 20, dist: 12 }, lit: 'second', scene: 'second', look: {},
    fig: "2 kg と 4 kg に同じ 6.0 N",
  },
  {
    kicker: '2.5', title: "車を押すのは何か？", sub: "路面が押す",
    body: `
      <p class="lede">エンジンは車輪を回しますが、エンジンは車の一部であり、自分で自分を押すことはできません。車を前に進める力は<b>路面</b>から、つまりタイヤにはたらく静止摩擦力から来ています。</p>
      <p>タイヤは路面を後ろに押します。第3法則により、路面はタイヤを前に押します。ここでは ${f(M.CAR.F / 1000, 1)} kN です。タイヤは滑っていないので、車が動いていても、これは<i>静止</i>摩擦力です。</p>
      <p>空気の抗力は後ろ向きにはたらき、<i>v</i>² に比例して大きくなります。${f(M.car(M.CAR.run).v, 1)} m/s ではわずか ${f(M.car(M.CAR.run).D, 0)} N ですが、高速道路の速さ（30 m/s）では ${f(M.CAR.k * 30 * 30, 0)} N です。車が速くなるにつれて、合力、したがって加速度は小さくなります。</p>
      <div class="charts">${chart({ x0: 0, x1: 3.2, y0: 0, y1: 10, xlabel: "時間 (s)", ylabel: "速さ (m/s)", cursor: 'car', label: "車の速さと時間",
        series: [{ pts: Array.from({ length: 33 }, (_, i) => [i * 0.1, M.car(i * 0.1).v]) }] })}</div>
      <p class="hintline">矢印：1 kN あたり ${(KN_SCALE * 100).toFixed(0)} cm。</p>
`,
    cam: { target: [STATIONS.car + 0.5, 1.2, 0], az: -20, el: 14, dist: 36 }, lit: 'car', scene: 'car', look: {},
    fig: "摩擦力は前向き、抗力は後ろ向き",
  },
  {
    kicker: '2.6', title: "摩擦力", sub: "静止摩擦、そして動摩擦",
    body: `
      <p class="lede">粗い床の上で、押す力を毎秒 ${f(M.RAMP, 1)} N ずつ一定に増やしていきます。はじめ物体は動きません。<b>静止摩擦力</b>が押す力とちょうどつり合うからです。</p>
      <p>静止摩擦力には上限（最大摩擦力）があり、μ<sub>s</sub><i>F</i><sub>N</sub> = ${f(M.MU_S)} × ${f(M.FN, 1)} = ${f(M.F_SMAX)} N です。それより強く押すと物体は動き出します。その後は押す力に関係なく、より小さく一定の<b>動摩擦力</b> μ<sub>k</sub><i>F</i><sub>N</sub> = ${f(M.F_K)} N がはたらきます。合力を表す赤い矢印は、押す力が上回ったときにだけ現れます。</p>
      <div class="charts">${frictionChart}</div>`,
    cam: { target: [STATIONS.friction + 0.4, 0.45, 0], az: -26, el: 13, dist: 9 }, lit: 'friction', scene: 'friction', look: {},
    fig: "粗い床の上で強くなっていく押す力",
  },
  {
    kicker: '2.7', title: "運動の第3法則", sub: "力は対になってはたらく",
    body: `
      <p class="lede">A が B を押すと、B は同時に、同じ大きさで逆向きの力で A を押し返します。</p>
      <p>${f(M.PUSH, 1)} N で押すと、2つのブロックは一緒に ${f(M.A_PAIR, 1)} m/s² で動きます。B（${f(M.M2, 1)} kg）にこの加速度を与えるには、A は B を ${f(M.CONTACT, 1)} N で押す必要があります。B は A を ${f(M.CONTACT, 1)} N で押し返すので、A にはたらく合力は ${f(M.PUSH - M.CONTACT, 1)} N で、ちょうど ${f(M.M1, 1)} kg × ${f(M.A_PAIR, 1)} m/s² に等しくなります。</p>
      <p>作用・反作用の2つの力は<b>別々の物体</b>にはたらくので、決して打ち消し合いません。重力と垂直抗力は作用・反作用の組では<i>ありません</i>。どちらも同じブロックにはたらいているからです。ブロックの重力の相手は、ブロックが地球を上向きに引く力です。</p>
`,
    cam: { target: [STATIONS.third + 0.9, 0.45, 0], az: -24, el: 12, dist: 9 }, lit: 'third', scene: 'third', look: {},
    fig: "AがBを押し、BがAを押す",
  },

  {
    kicker: '2.8', title: "物体系の選び方", sub: "内力は打ち消しあう",
    body: `
      <p class="lede">好きな物体のまわりに境界を引き、それを<b>系</b>と呼びます。系の内部の物体どうしの力は<b>内力</b>、外部からの力は<b>外力</b>です。</p>
      <p>スケーター A（${TG.mA} kg）と B（${TG.mB} kg）が摩擦のない氷の上に立ち、軽いロープをたぐり寄せます。ロープはそれぞれを ${TG.T} N で引くので、A は ${f(TG.aA, 1)} m/s²、B は ${f(TG.aB, 1)} m/s² で互いに向かって加速します。</p>
      <p>スケーター＋ロープを系とします。張力は内力で、大きさが等しく逆向きの対になるので和はゼロです。重力と垂直抗力は外力ですが、つり合っています。系全体としては加速できません。その<b>重心</b>は動きません。</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{\Sigma m x}{\Sigma m}`)}</div>
      <div class="eq">${tex(String.raw`= \frac{m_\text{A} x_\text{A} + m_\text{B} x_\text{B}}{m_\text{A} + m_\text{B}}`)}</div>
      <table class="data">
        <tr><th></th><th><i>x</i><sub>A</sub></th><th><i>x</i><sub>B</sub></th><th><i>x</i><sub>cm</sub></th></tr>
        <tr><td>はじめ</td><td>${f(M.tug(0).xA)} m</td><td>${f(M.tug(0).xB)} m</td><td>0.00 m</td></tr>
        <tr><td>${f(TG.run, 2)} s 後</td><td>${f(M.tug(TG.run).xA)} m</td><td>${f(M.tug(TG.run).xB)} m</td><td>0.00 m</td></tr>
      </table>
      <p>軽いスケーターのほうが長い距離（${f(M.tug(TG.run).xA - TG.xA0, 1)} m 対 ${f(TG.xB0 - M.tug(TG.run).xB, 1)} m）を進み、その比はちょうど <i>x</i><sub>cm</sub> を一定に保つ比です。もし2人が一緒にすべっていたなら、<i>x</i><sub>cm</sub> は同じ速度ですべり続けます。</p>
      <div class="charts">${chart({ x0: 0, x1: 1.7, y0: -3, y1: 2, xlabel: "時間 (s)", ylabel: "位置 (m)", cursor: 'tug', label: "2人のスケーターと重心の位置の時間変化",
        series: [{ pts: Array.from({ length: 21 }, (_, i) => [i * TG.run / 20, M.tug(i * TG.run / 20).xA]), tag: [0.15, TG.xA0 + 0.25, 'A'] }, { pts: Array.from({ length: 21 }, (_, i) => [i * TG.run / 20, M.tug(i * TG.run / 20).xB]), tag: [0.75, M.tug(0.75).xB - 0.75, 'B'] }, { cls: 'curve total', pts: [[0, 0], [TG.run, 0]], tag: [1.2, 0.1, "x<tspan dy=\"3\" font-size=\"8\">cm</tspan>"] }] })}</div>
      <p class="hintline">矢印：1 N あたり ${(TUG_SCALE * 100).toFixed(1)} cm。スケーターをクリックすると系の境界が表示されます。</p>`,
    cam: { target: [STATIONS.tug - 0.45, 0.95, 0], az: -8, el: 9, dist: 18 }, lit: 'tug', scene: 'tug', look: {},
    fig: "氷上でロープをたぐり寄せる",
  },
  {
    kicker: '2.9', title: "重心が加速する", sub: "ΣF_ext = M a_cm",
    body: `
      <p class="lede">系のすべての部分について <i>F</i> = <i>ma</i> を書き、足し合わせます。内力は組ごとに打ち消し合い、残るのは系全体についての第2法則です。</p>
      <div class="eq">${tex(String.raw`\Sigma F_\text{ext} = M a_\text{cm}, \quad M = \Sigma m`)}</div>
      <p>氷の上の ${f(BD.Mb, 1)} kg の板に ${f(BD.m, 1)} kg のブロックが載っていて、ロープが板を ${BD.F} N で引きます。これは静止摩擦力で分け合える限界（μ<sub>s</sub><i>Mg</i> = ${f(BD.Fslip)} N）を超えるので、ブロックは滑ります。動摩擦力 ${f(BD.f)} N がブロックを前に、板を後ろに引きます。</p>
      <table class="data">
        <tr><td>ブロック：${tex.inline(String.raw`f/m`)}</td><td>${f(BD.aBlock)} m/s²</td></tr>
        <tr><td>板：${tex.inline(String.raw`(F - f)/M_\text{board}`)}</td><td>${f(BD.aBoard)} m/s²</td></tr>
        <tr><td><b>系</b>：${tex.inline(String.raw`F/(m + M_\text{board})`)}</td><td>${f(BD.aCm)} m/s²</td></tr>
      </table>
      <p>確認：${tex.inline(String.raw`\frac{${f(BD.m, 1)} \times ${f(BD.aBlock)} + ${f(BD.Mb, 1)} \times ${f(BD.aBoard)}}{${f(BD.M, 1)}} = ${f(BD.aCm)}\ \text{m/s}^2`)}。摩擦力は <i>a</i><sub>cm</sub> にはまったく影響しませんでした。食器の下からテーブルクロスを引き抜いても同じことが起こります。食器を引くのは摩擦力だけで、食器に与えられる加速度は μ<i>g</i> までです。</p>
      <div class="charts">${chart({ x0: 0, x1: 1.1, y0: 0, y1: 4.5, xlabel: "時間 (s)", ylabel: "速度 (m/s)", cursor: 'board', label: "物体、板、重心の速度の時間変化",
        series: [{ pts: [[0, 0], [1.1, BD.aBoard * 1.1]], tag: [0.86, BD.aBoard * 0.86 + 0.2, 'board'] }, { cls: 'curve total', pts: [[0, 0], [1.1, BD.aCm * 1.1]], tag: [0.92, BD.aCm * 0.92 - 0.95, 'cm'] }, { pts: [[0, 0], [1.1, BD.aBlock * 1.1]], tag: [0.8, BD.aBlock * 0.8 - 0.75, 'block'] }] })}</div>
      <p class="hintline">矢印：1 N あたり ${(F_SCALE * 100).toFixed(0)} cm。クリックするとブロックが持ち上がり、摩擦力の組が表示されます。</p>
`,
    cam: { target: [STATIONS.board + 0.4, 0.5, 0], az: -16, el: 15, dist: 13.5 }, lit: 'board', scene: 'board', look: {},
    fig: "物体の下から板を引き抜く",
  },
  {
    kicker: '2.10', title: "斜面", sub: "座標軸を傾ける",
    body: `
      <p class="lede">斜面では、斜面に平行な方向と垂直な方向に分けて考えます。すると重力は2つの成分に分かれます。</p>
      <table class="data">
        <tr><td>斜面に平行</td><td>${tex.inline(String.raw`mg\sin\theta = ${f(M.W_PAR)}\ \text{N}`)}</td></tr>
        <tr><td>斜面に垂直</td><td>${tex.inline(String.raw`mg\cos\theta = ${f(M.W_PERP)}\ \text{N}`)}</td></tr>
      </table>
      <p>斜面に垂直な方向には加速しないので、垂直抗力が2つ目の成分を打ち消します：<i>F</i><sub>N</sub> = <i>mg</i> cos θ = ${f(M.FN_INC)} N。残るのは斜面に平行な成分だけです：<i>a</i> = <i>g</i> sin θ = ${f(M.A_INC)} m/s²。</p>
      <p>摩擦を加えると、tan θ = μ<sub>k</sub> のときブロックは等速で滑ります。μ<sub>k</sub> = ${f(M.MU_K)} なら ${f(M.critical(M.MU_K), 1)}° です。</p>
      <p class="hintline">ブロックをクリックすると重力が分解されます。</p>
`,
    cam: { target: [STATIONS.incline - 0.2, 1.0, 0], az: -8, el: 12, dist: 12 }, lit: 'incline', scene: 'incline', look: {},
    fig: `${M.THETA_DEG}° の斜面`,
  },
  {
    kicker: "2.11 · AP Physics C", title: "v に比例する抵抗力", sub: "終端速度",
    body: `
      <p class="lede">抗力は速度と逆向きで、速さとともに大きくなります。粘性の大きい流体中の小さくて遅い物体では、単純に速さに比例します：<i>F</i><sub>d</sub> = −<i>bv</i>。</p>
      <p><i>b</i> = ${f(DR.b)} kg/s の ${f(DR.m, 2)} kg の球を静かにはなします。下向きを正とします：</p>
      <div class="eq">${tex(String.raw`m\frac{dv}{dt} = mg - bv`)}</div>
      <p>最初は <i>v</i> = 0 で <i>a</i> = <i>g</i> です。速くなるにつれて抗力が大きくなり、合力は小さくなります。<i>bv</i> = <i>mg</i> で合力はゼロになります。これが<b>終端速度</b> ${tex.inline(String.raw`v_\text{t} = \frac{mg}{b} = ${f(DR.vt)}\ \text{m/s}`)} です。${tex.inline(String.raw`\tau = \frac{m}{b}`)} として変数分離します：</p>
      <div class="eq">${tex(String.raw`\frac{dv}{v_\text{t} - v} = \frac{dt}{\tau}`)}</div>
      <div class="eq">${tex(String.raw`\int_0^v \frac{dv'}{v_\text{t} - v'} = \int_0^t \frac{dt'}{\tau}`)}</div>
      <div class="eq">${tex(String.raw`-\ln\left(1 - \frac{v}{v_\text{t}}\right) = \frac{t}{\tau}`)}</div>
      <div class="eq">${tex(String.raw`v(t) = v_\text{t}\left(1 - e^{-t/\tau}\right)`)}</div>
      <p>ここでは τ = ${f(DR.tau)} s です。τ 後に球は <i>v</i><sub>t</sub> の ${tex.inline(String.raw`1 - \frac{1}{e}`)} = 63.2%、3τ 後に 95%、5τ 後に 99.3% に達します。完全には到達しません。</p>
      <div class="charts">${chart({ x0: 0, x1: 2, y0: 0, y1: 4.5, xlabel: "時間 (s)", ylabel: "速さ (m/s)", cursor: 'drag', label: "終端速度に近づく速さと時間の関係",
        series: [{ cls: 'trend', pts: [[0, DR.vt], [2, DR.vt]], tag: [1.62, DR.vt, "v<tspan dy=\"3\" font-size=\"8\">t</tspan>"] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).v]) }, { cls: 'trend', pts: [[DR.tau, 0], [DR.tau, M.linDrag(DR.tau).v]] }],
        marks: [[DR.tau, M.linDrag(DR.tau).v, `τ = ${f(DR.tau, 1)} s で 63.2%`]] })}
        ${chart({ x0: 0, x1: 2, y0: 0, y1: 6, xlabel: "時間 (s)", ylabel: "力 (N)", cursor: 'dragF', label: "抵抗力と重力の時間変化",
        series: [{ cls: 'trend', pts: [[0, DR.W], [2, DR.W]], tag: [1.2, DR.W, "重力 <tspan font-style=\"italic\">mg</tspan>"] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).D]), tag: [0.5, M.linDrag(0.5).D - 2.2, "抵抗力 <tspan font-style=\"italic\">bv</tspan>"] }] })}</div>
      <p class="hintline">矢印：1 N あたり ${(DRAG_SCALE * 100).toFixed(0)} cm。球をクリックするとリアルタイムの力の図が表示されます。</p>`,
    cam: { target: [STATIONS.drag, 2.8, 0], az: -10, el: 5, dist: 23 }, lit: 'drag', scene: 'drag', look: {},
    fig: "抵抗力 −bv を受けて落下する球",
  },
  {
    kicker: "2.12 · AP Physics C", title: "実際の流体", sub: "位置と抵抗力の法則",
    body: `
      <p class="lede">もう一度積分すると、落下距離が求まります：</p>
      <div class="eq">${tex(String.raw`x(t) = \int_0^t v\,dt' = v_\text{t}\left[t - \tau\left(1 - e^{-t/\tau}\right)\right]`)}</div>
      <p>τ の数倍たつと、これは <i>v</i><sub>t</sub>(<i>t</i> − τ) になります。球は、はじめから <i>v</i><sub>t</sub> で動いていて τ だけ遅れて出発したかのように落ちます（下の破線）。</p>
      <p>線形の抵抗力が成り立つのは、粘性の大きい流体中の小さくゆっくりした物体です。大きい物体や速い物体は流体を押しのけるので、2.5ページの自動車のように抵抗力は <i>kv</i>² で大きくなります。このとき ${tex.inline(String.raw`v_\text{t} = \sqrt{mg/k}`)} です。</p>
      <table class="data">
        <tr><th>落下する物体</th><th><i>v</i><sub>t</sub></th><th>τ</th><th>抵抗力</th></tr>
        <tr><td>霧の粒、20 µm</td><td>${f(M.drop(1e-5).vLin * 100, 1)} cm/s</td><td>${f(M.drop(1e-5).tau * 1000, 1)} ms</td><td>${tex.inline(String.raw`bv`)}</td></tr>
        <tr><td>はちみつ中の鋼球、10 mm</td><td>${f(HN.vt * 100, 1)} cm/s</td><td>${f(HN.tau * 1000, 1)} ms</td><td>${tex.inline(String.raw`bv`)}</td></tr>
        <tr><td>雨粒、2 mm</td><td>${f(M.drop(1e-3).vQuad, 1)} m/s</td><td>—</td><td>${tex.inline(String.raw`kv^2`)}</td></tr>
      </table>
      <p>雨粒の場合、<i>bv</i> では ${f(M.drop(1e-3).vLin, 0)} m/s と予想されます。実際には約 6.5 m/s で落ち、<i>kv</i>² の予想と一致します。</p>
      <p>はちみつ中の鋼球（実物の10倍で描画）には浮力 <i>B</i> もはたらくので、<i>mg</i> は <i>mg</i> − <i>B</i> となり ${tex.inline(String.raw`v_\text{t} = \frac{mg - B}{b}`)} です。τ はわずか ${f(HN.tau * 1000, 1)} ms なので、1 mm にも満たないうちに終端速度に達し、はじめから一定の速さで沈むように見えます。</p>
      <div class="charts">${chart({ x0: 0, x1: 2, y0: 0, y1: 7, xlabel: "時間 (s)", ylabel: "落下距離 (m)", label: "落下距離と時間の関係と、その漸近線",
        series: [{ cls: 'trend', pts: [[DR.tau, 0], [2, DR.vt * (2 - DR.tau)]], tag: [1.25, DR.vt * 0.85 - 0.4, "v<tspan dy=\"3\" font-size=\"8\">t</tspan><tspan dy=\"-3\">(t − τ)</tspan>"] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).x]) }] })}
        ${chart({ x0: 0, x1: 2, y0: 0, y1: 4.5, xlabel: "時間 (s)", ylabel: "速さ (m/s)、v_t は同じ", label: "線形と2乗の抵抗力、同じ終端速度",
        series: [{ cls: 'trend', pts: [[0, DR.vt], [2, DR.vt]] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.quadV(i * 0.05)]), tag: [0.18, M.quadV(0.3), 'kv²'] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).v]), tag: [0.5, M.linDrag(0.4).v - 1.3, 'bv'] }] })}</div>
      <p><i>v</i><sub>t</sub> より遅いとき <i>kv</i>² は <i>bv</i> より弱いので、同じ <i>v</i><sub>t</sub> でもより早く近づきます：<i>t</i> = τ で 63% ではなく ${(100 * M.quadV(DR.tau) / DR.vt).toFixed(0)}% です。</p>
      <p class="hintline">矢印：1 N あたり ${HONEY_SCALE} m。球をクリックすると力が表示されます。</p>`,
    cam: { target: [STATIONS.honey, 0.68, 0], az: -12, el: 8, dist: 5.6 }, lit: 'honey', scene: 'honey', look: {},
    fig: "はちみつの中を沈む鋼球",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  tug: { text: `薄い枠が系で、2人のスケーターとロープを含みます。A にはたらく張力と B にはたらく張力は内力で、大きさが等しく逆向きなので和はゼロです。各スケーターの重力は氷からの垂直抗力とつり合います。外力の合力がないので、重心（四分割された円）は動けません。`,
    facts: s => { const r = M.tug(s.tug.t), xc = M.xcm([TG.mA, TG.mB], [r.xA, r.xB]); return [["x<sub>A</sub>, v<sub>A</sub>", `${f(r.xA)} m, ${f(r.vA)} m/s`], ["x<sub>B</sub>, v<sub>B</sub>", `${f(r.xB)} m, ${f(r.vB)} m/s`], ["x<sub>cm</sub> = Σmx/Σm", `${f(Math.abs(xc) < 5e-3 ? 0 : xc)} m`], ["内力：A にはたらく T + B にはたらく T", `${TG.T} − ${TG.T} = 0 N`], ["外力:ΣF<sub>ext</sub>", "0 N"]]; } },
  board: { text: `離して見ると摩擦力の対がわかります:板は物体を前へ、物体は板を後ろへ、それぞれ ${f(BD.f)} N で引きずります。物体 + 板の系の中ではこれらは打ち消し合います。外力は引く力 F だけなので、重心は F/M で加速し、その値は物体と板の加速度の間になります。`,
    facts: s => { const t = s.board.t, r = M.board(t); return [["ΣF<sub>ext</sub> = F", `${BD.F} N`], ["M = m + M<sub>board</sub>", `${f(BD.M, 1)} kg`], ["a<sub>cm</sub> = ΣF<sub>ext</sub>/M", `${f(BD.aCm)} m/s²`], ["v<sub>block</sub>, v<sub>board</sub>", `${f(r.vBlock)}, ${f(r.vBoard)} m/s`], ["v<sub>cm</sub>", `${f(M.xcm([BD.m, BD.Mb], [r.vBlock, r.vBoard]))} m/s`]]; } },
  drag: { text: `球が縮んで力の図になります：下向きの重力と上向きの抗力。抗力は bv なので、速さとともに大きくなって重力と等しくなり、合力（赤）は消えていきます。加速度は g e<sup>−t/τ</sup> で、最初が最大、終端速度でゼロです。`,
    facts: s => { const r = M.linDrag(s.drag.t); return [['time', `${f(s.drag.t)} s = ${f(s.drag.t / DR.tau, 1)} τ`], ["速さ v", `${f(r.v)} m/s = v<sub>t</sub> の ${(100 * r.v / DR.vt).toFixed(1)}%`], ["抵抗力 bv", `${f(r.D)} N`], ["重力 mg", `${f(DR.W)} N`], ["合力、a", `${f(DR.W - r.D)} N, ${f(r.a)} m/s²`]]; } },
  honey: { text: `3つの力はすでにつり合っています：下向きに重力、上向きに抵抗力と浮力。球は終端速度なので、ストロボ像は等間隔です。ここで抵抗力が線形なのは、流体を押しのける効果と粘性を比べるレイノルズ数 ρvd/η が 1 よりはるかに小さいからです。`,
    facts: () => [["重力 mg", `${f(HN.W * 1000, 1)} mN`], ["浮力 B", `${f(HN.B * 1000, 1)} mN`], ["抵抗力 bv<sub>t</sub> (b = 6πηr)", `${f(HN.b * HN.vt * 1000, 1)} mN`], ["合力", "0 N"], ["v<sub>t</sub>, τ", `${f(HN.vt * 100, 2)} cm/s, ${f(HN.tau * 1000, 1)} ms`], ["レイノルズ数", f(HN.Re, 3)]] },
  tension: { text: `それぞれの張力を水平成分と鉛直成分（灰色）に分けます。水平成分は大きさが等しく逆向きなので打ち消し合います。2つの鉛直成分の和が重力と等しくなります。糸が水平に近いほど各鉛直成分は小さくなるので、張力は大きくならなければなりません。`,
    facts: s => { const th = M.hangAngle(s.clock * M.SLOW), T = M.tension2(th), r = th * Math.PI / 180; return [["角度 θ", `${th.toFixed(1)}°`], ["各張力 T", `${f(T)} N`], ["鉛直成分 T sin θ", `${f(T * Math.sin(r))} N × 2 = ${f(2 * T * Math.sin(r))} N`], ["水平成分 T cos θ", `${f(T * Math.cos(r))} N、打ち消し合う`]]; } },
  plane: { text: `4つの力、2組のつり合い。これらは作用・反作用の組ではないことに注意しましょう：4つとも飛行機にはたらいています。上昇も下降もしていないので揚力と重力がつり合い、速さが変わらないので推力と抗力がつり合います。`,
    facts: () => [["揚力 − 重力", "0 N"], ["推力 − 抗力", "0 N"], ['acceleration', "0 m/s²"], ['speed', `${M.PLANE.v} m/s、一定`]] },
  car: { text: `重力と垂直抗力は打ち消し合います。水平方向には2つの力があります：路面からの前向きの静止摩擦力と、後ろ向きの空気抵抗。その差が合力（赤）です。`,
    facts: s => { const c = M.car(s.car.t); return [["路面からの摩擦力（前向き）", `${f(M.CAR.F)} N`], ["空気抵抗（後ろ向き）", `${f(c.D)} N`], ["合力", `${f(M.CAR.F - c.D)} N`], ['acceleration', `${f(c.a)} m/s²`], ['speed', `${f(c.v)} m/s`]]; } },
  rest: { text: `ブロックが点に縮み、はたらく力だけが残ります。これが力の図です。大きさが等しく逆向きの2つの力なので、合力はゼロで、静止し続けます。`,
    facts: () => [["重力 F<sub>g</sub>", `下向き ${f(M.W1)} N`], ["垂直抗力 F<sub>N</sub>", `上向き ${f(M.FN)} N`], ["合力", "0 N"]] },
  glide: { text: `力の図は静止している物体と同じです。Σ<i>F</i> = 0 は「動いていない」という意味ではありません。「速度が変わらない」という意味です。`,
    facts: s => [['velocity', `${f(M.V_GLIDE)} m/s、一定`], ["合力", "0 N"], ['acceleration', "0 m/s²"]] },
  second: { text: `赤い矢印は各物体にはたらく合力で、どれも同じ 6.0 N です。それぞれの質量で割ると加速度が求まります。`,
    facts: s => [["2.0 kg: a = 6.0/2.0", `${f(M.A1)} m/s²`], ["4.0 kg: a = 6.0/4.0", `${f(M.A2)} m/s²`], ['time', `${f(s.second.t)} s`]] },
  friction: { text: `物体にはたらく4つの力（リアルタイム）。上下の力は打ち消し合います。水平方向では、押す力が ${f(M.F_SMAX)} N を超えるまで摩擦力が押す力とつり合います。その後、摩擦力は ${f(M.F_K)} N に下がり、その差が物体を加速させます。`,
    facts: s => { const r = M.friction(s.friction.t); return [["押す力 F<sub>app</sub>", `${f(r.F)} N`], [`摩擦力 (${r.kind})`, `${f(r.f)} N`], ["合力", `${f(r.F - r.f)} N`], ['acceleration', `${f(r.a)} m/s²`]]; } },
  third: { text: `少し離して見ると対がよくわかります:A は B を ${f(M.CONTACT, 1)} N で前へ押し、B は A を ${f(M.CONTACT, 1)} N で後ろへ押します。大きさは同じ、向きは逆、はたらく物体は別々です。`,
    facts: () => [["A にはたらく F（外から押す力）", `${f(M.PUSH, 1)} N →`], ["F<sub>B on A</sub>", `${f(M.CONTACT, 1)} N ←`], ["F<sub>A on B</sub>", `${f(M.CONTACT, 1)} N →`], ["両方とも加速度", `${f(M.A_PAIR, 1)} m/s²`]] },
  incline: { text: `鉛直下向きの重力を、傾いた軸に沿った2つの成分に置き換えます。垂直抗力は斜面に垂直な成分を打ち消します。斜面に沿った成分が合力なので、物体は斜面を下りながら速くなります。`,
    facts: () => [["mg sin θ", `${f(M.W_PAR)} N`], ["mg cos θ = F<sub>N</sub>", `${f(M.W_PERP)} N`], ["a = g sin θ", `${f(M.A_INC)} m/s²`]] },
};
