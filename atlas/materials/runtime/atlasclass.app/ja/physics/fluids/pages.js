// Chapter 8, page by page (AP Physics 1, Unit 8: fluids). Text and charts on the left page; on the
// right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS, SC, PY6, PY7 } from './world.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const kPa = (p, n = 1) => `${f(p / 1000, n)} kPa`;

// ---------- small SVG charts for the left page, with live cursors ----------
const W = 420, P = { l: 44, r: 14, t: 16, b: 30 };
export const CURSORS = {};       // key → (x, y) → [cx, cy]
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, h = 170, ylabels, xlabels }) {
  const H = h;
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  for (const c of cursors) CURSORS[c] = (x, y) => [sx(x), sy(y)];
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const [yt, yb] = ylabels || [y1, y0], [xl, xr] = xlabels || [x0, x1];
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${yt}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${yb}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${xl}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${xr}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('')}
  </svg>`;
}
const sample = (fn, a, b, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// Bernoulli's energy per volume at the three points, as stacked bars
function bernBars() {
  const H = 150, top = 85, sy = v => P.t + (1 - v / top) * (H - P.t - P.b), bw = 60;
  const cols = M.BERN.pts.map((p, k) => {
    const x = P.l + 40 + k * 120; let y0 = 0, out = '';
    for (const [val, fill] of [[p.P, COLOR.grid], [p.K / 1000 * 1000, COLOR.blueLo], [p.U, COLOR.mid]]) {
      const v = val / 1000; if (v > 0.01) out += `<rect x="${x}" y="${sy(y0 + v)}" width="${bw}" height="${sy(y0) - sy(y0 + v)}" fill="${fill}" stroke="${COLOR.mid}" stroke-width=".8"/>`; y0 += v;
    }
    return out + `<text class="lab" x="${x + bw / 2}" y="${H - 9}" text-anchor="middle">点 ${k + 1}</text>`;
  }).join('');
  const tot = sy(M.BERN.E / 1000);
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="3点での単位体積あたりのエネルギー：圧力、運動、位置の各項の和は常に同じ">
    <line class="grid" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>${cols}
    <line class="trend" x1="${P.l}" x2="${W - P.r}" y1="${tot}" y2="${tot}"/><text class="lab" x="${W - P.r}" y="${tot - 6}" text-anchor="end">合計 ${f(M.BERN.E / 1000, 0)} kPa</text>
    <text class="ax" x="${P.l - 6}" y="${sy(top) + 4}" text-anchor="end">${top}</text><text class="ax" x="${P.l - 6}" y="${sy(0) + 4}" text-anchor="end">0</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">kPa = kJ/m³: P（薄色）+ ½ρv²（青）+ ρgy（灰色）</text>
  </svg>`;
}

const at = (k, dx = 0, dy = 0.5, dz = 0) => [STATIONS[k] + dx, dy, dz];
const Bp = M.BERN.pts;

export const PAGES = [
  {
    kicker: "第8章", title: "流体", sub: 'density',
    body: `
      <p class="lede"><b>流体</b>とは、流れるもの、つまり液体や気体のことです。分子が固定されていないので、容器の形になります。流体は<b>密度</b>（体積あたりの質量）で表します：</p>
      <div class="eq">${tex(String.raw`\rho = \frac{m}{V}`)}</div>
      <p>この5つの立方体はどれも一辺 10 cm、体積 1.0 L です。体積は同じでも質量は大きく異なり、コルクの ${f(M.MATERIALS[0].mass)} kg から鉄の ${f(M.MATERIALS[4].mass)} kg まであります。質量と体積のグラフでは、各物質は直線になり、その傾きが密度です。</p>
      <p>密度は物体ではなく物質で決まります。立方体を半分に切ると、<i>m</i> も <i>V</i> も半分になります。<b>完全流体</b>は圧縮されず（密度が変わらない）、摩擦なしに流れます。水はほぼ完全流体です。</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 3, xlabel: "体積 (L)", ylabel: "質量 (kg): 傾き = ρ", label: "5つの物質の質量と体積：傾きが密度となる直線", h: 150,
        series: M.MATERIALS.map(m => ({ pts: [[0, 0], [Math.min(1, 3 / m.mass), Math.min(m.mass, 3)]], tag: { cork: [0.78, 0.24, 'cork'], ice: [0.62, 0.95, "氷、水"], water: null, al: [0.66, 1.8, 'aluminium'], iron: [0.4, 2.3, 'iron'] }[m.key] })) })}</div>
      <p class="hintline">立方体をクリックすると、それぞれ8つに切り分けます。</p>`,
    cam: { target: at('density', 0, 0.06), az: -14, el: 16, dist: 3.4 }, lit: 'blocks', scene: 'density', look: {},
    fig: "1リットルの立方体5個",
  },
  {
    kicker: '8.1', title: "圧力", sub: "面にかかる力",
    body: `
      <p class="lede"><b>圧力</b>とは、面に垂直に押す力を面積で割ったものです：</p>
      <div class="eq">${tex(String.raw`P = \frac{F_\perp}{A}`)}</div>
      <p>圧力はスカラーで、単位はパスカルです：1 Pa = 1 N/m²。同じ ${M.PERSON.m} kg の人（${f(M.PERSON.W, 0)} N）が雪の上に2通りで立ちます：</p>
      <table class="data">
        <tr><th></th><th>面積</th><th>圧力</th></tr>
        <tr><td>靴</td><td>${f(M.SHOE.A, 3)} m²</td><td>${kPa(M.P_SHOE)}</td></tr>
        <tr><td>かんじき</td><td>${f(M.SNOWSHOE.A, 2)} m²</td><td>${kPa(M.P_SNOW, 2)}</td></tr>
      </table>
      <p>面積が8倍なら圧力は8分の1になるので、雪は沈みません。くぎはその逆です。1 cm² の頭を ${M.NAIL.F} N で押すと、0.5 mm² の先端は ${f(M.NAIL.F / M.NAIL.tip / 1e6, 0)} MPa で木を押します。</p>
      <div class="charts">${chart({ x0: 0, x1: 0.5, y0: 0, y1: 30, xlabel: "接触面積 (m²)", ylabel: "P = W/A (kPa)", label: "同じ重さでの圧力と接触面積：P は 1/A に比例して減る", h: 118,
        series: [{ pts: sample(A => Math.min(M.PERSON.W / A / 1000, 30), 0.0229, 0.5) }], marks: [[M.SHOE.A, M.P_SHOE / 1000, 'shoes'], [M.SNOWSHOE.A, M.P_SNOW / 1000, 'snowshoes', -40, -10]] })}</div>
      <p class="hintline">矢印：雪を押す力、125 cm² ごとに1本、1 kPa あたり ${f(SC.shoeP * 1e5, 1)} cm。クリックすると人を持ち上げます。</p>`,
    cam: { target: at('pressure', 0, 0.9), az: -18, el: 12, dist: 10.5 }, lit: 'feet', scene: 'pressure', look: {},
    fig: "同じ重さで、面積を大きく",
  },
  {
    kicker: '8.2', title: "圧力と深さ", sub: "上にある水の重さ",
    body: `
      <p class="lede">水中では、圧力は上にある水の重さから生じます。高さ <i>h</i>、面積 <i>A</i> の水柱の重さは ρ<i>Ah g</i> なので、上面の圧力に ρ<i>gh</i> が加わります：</p>
      <div class="eq">${tex(String.raw`P = P_0 + \rho g h`)}</div>
      <p><i>P</i><sub>0</sub> = ${kPa(M.P0)} は水面を押す大気圧です。<i>P</i> は<b>絶対圧</b>で、ρ<i>gh</i> だけの部分は<b>ゲージ圧</b>（大気圧を超える分）です。水深 ${f(M.P0 / (M.RHO * M.G), 1)} m ごとに約1気圧ずつ増えます。10 m ではダイバーは ${kPa(M.pAt(10), 0)} を受けます。</p>
      <p>同じ深さでは、まわりの水の形に関係なく、圧力はどの向きにも等しくなります。</p>
      <div class="charts">${chart({ x0: 0, x1: 12, y0: 0, y1: 240, xlabel: "深さ h (m)", ylabel: "圧力 (kPa)", cursors: ['depth', 'gauge'], label: "絶対圧とゲージ圧と深さ：平行な直線", h: 150,
        series: [{ pts: [[0, M.P0 / 1000], [12, M.pAt(12) / 1000]], tag: [7.4, M.pAt(7.4) / 1000 + 4, 'absolute'] }, { cls: 'trend', pts: [[0, 0], [12, M.gauge(12) / 1000]], tag: [8.6, M.gauge(8.6) / 1000 - 32, "ゲージ圧 ρgh"] }] })}</div>
      <p class="hintline">矢印は 1 kPa あたり ${f(SC.lakeP * 1e5, 1)} cm。ダイバーをクリックすると、上にある水柱が見えます。</p>`,
    cam: { target: at('depth', 0.2, 6.4), az: -12, el: 6, dist: 44 }, lit: 'diver', scene: 'depth', look: {},
    fig: "ダイバー、深さ1 mから10 mまで",
  },
  {
    kicker: '8.3', title: "パスカルの原理", sub: "どこにでも伝わる押す力",
    body: `
      <p class="lede">容器に閉じこめた液体を押すと、増えた圧力は液体のすべての部分とすべての壁に、減ることなく伝わります。これが<b>パスカルの原理</b>です。</p>
      <p>小さいピストンを ${M.PASCAL.F1} N で押すと、いたるところで ${tex.inline(String.raw`\Delta P = \frac{F_1}{A_1}`)} = ${kPa(M.PASCAL.dP, 2)} 増えます。面積が ${f(M.PASCAL.A2 / M.PASCAL.A1, 0)} 倍の大きいピストンの下では、同じ Δ<i>P</i> が ${f(M.PASCAL.F2, 0)} N の力となり、${f(M.PASCAL.load, 1)} kg を支えられます：</p>
      <div class="eq">${tex(String.raw`\frac{F_1}{A_1} = \frac{F_2}{A_2}`)}</div>
      <p>ただし得はしません。水は圧縮できないので、左で押し下げた体積が右で押し上がります：<i>A</i><sub>1</sub><i>d</i><sub>1</sub> = <i>A</i><sub>2</sub><i>d</i><sub>2</sub>。大きいピストンの移動は ${f(M.PASCAL.A2 / M.PASCAL.A1, 0)} 分の 1 なので、入力した仕事と出力される仕事は等しく、<i>F</i><sub>1</sub><i>d</i><sub>1</sub> = <i>F</i><sub>2</sub><i>d</i><sub>2</sub> です。</p>
      <table class="data">
        <tr><th></th><th>面積</th><th>力</th><th>移動距離</th></tr>
        <tr><td>小さいピストン</td><td>${f(M.PASCAL.A1 * 1e4, 0)} cm²</td><td>${M.PASCAL.F1} N</td><td>${f(M.PASCAL.stroke * 100, 0)} cm</td></tr>
        <tr><td>大きいピストン</td><td>${f(M.PASCAL.A2 * 1e4, 0)} cm²</td><td>${f(M.PASCAL.F2, 0)} N</td><td>${f(M.PASCAL.stroke * 100 * M.PASCAL.A1 / M.PASCAL.A2, 0)} cm</td></tr>
      </table>
      <p class="hintline">小さな矢印はそれぞれ ${f(M.PASCAL.A1 * 1e4, 0)} cm² の区画 1 つにはたらく Δ<i>P</i> です：小さいピストンの下に 1 つ、大きいピストンの下に十六。クリックすると、すべての壁にはたらく Δ<i>P</i> が表示されます。</p>`,
    cam: { target: at('pascal', -0.15, 0.8), az: -18, el: 14, dist: 7.2 }, lit: 'pascal', scene: 'pascal', look: {},
    fig: "同じ ΔP、面積は十六倍",
  },
  {
    kicker: '8.4', title: "浮力", sub: "アルキメデスの原理",
    body: `
      <p class="lede">水は沈んだ物体のすべての面を押し、深いところほど強く押します。横向きの力は打ち消し合い、底面を押し上げる力が上面を押し下げる力より大きくなります。その差が<b>浮力</b>です。</p>
      <p>一辺 <i>s</i> の立方体では：(<i>P</i><sub>bottom</sub> − <i>P</i><sub>top</sub>)<i>s</i>² = ρ<i>gs</i>·<i>s</i>² = ρ<i>Vg</i>。これは物体が押しのけた水の重さです：</p>
      <div class="eq">${tex(String.raw`F_b = \rho_\text{fluid} V_\text{displaced}\, g`)}</div>
      <p>浮力は立方体が水に入るにつれて大きくなり、全体が沈むとどれだけ深くても ${f(M.BUOY.Fb, 0)} N のままです。残りは糸が支えます。<b>見かけの重さ</b>は <i>T</i> = <i>W</i> − <i>F</i><sub>b</sub> = ${f(M.BUOY.W - M.BUOY.Fb, 0)} N で、${f(M.BUOY.W, 0)} N ではありません。</p>
      <div class="charts">${chart({ x0: -0.35, x1: 0.75, y0: 0, y1: 900, xlabel: "底面の深さ (m)", ylabel: "力 (N)", cursors: ['fb', 'T'], label: "立方体の深さと浮力・糸の張力", h: 140, xlabels: ['−0.35', '0.75'],
        series: [{ pts: sample(d => M.buoy(M.BUOY.L0 - d).Fb, -0.35, 0.75), tag: [0.45, M.BUOY.Fb + 10, 'F_b'] }, { pts: sample(d => M.buoy(M.BUOY.L0 - d).T, -0.35, 0.75), tag: [0.45, M.BUOY.W - M.BUOY.Fb + 10, "T = W − F_b"] }, { cls: 'trend', pts: [[-0.35, M.BUOY.W], [0.75, M.BUOY.W]], tag: [0.6, M.BUOY.W + 10, 'W'] }] })}</div>
      <p class="hintline">ゲージ圧は 1 kPa あたり ${f(SC.buoyP * 1e5, 1)} cm、力は 1 N あたり ${f(SC.buoyF * 1000, 1)} mm。クリックすると各面が受ける力の合計が見えます。</p>`,
    cam: { target: at('buoy', 0, 0.95), az: -20, el: 8, dist: 6.8 }, lit: 'cube', scene: 'buoy', look: {},
    fig: `糸につるした一辺 ${f(M.BUOY.s * 100, 0)} cm のアルミニウムの立方体`,
  },
  {
    kicker: '8.5', title: "浮くか沈むか", sub: "密度を比べる",
    body: `
      <p class="lede">水より密度が小さい物体は、押しのけた水の重さが自分の重さと等しくなるところまで沈みます：ρ<sub>fluid</sub><i>V</i><sub>under</sub><i>g</i> = ρ<sub>obj</sub><i>Vg</i>。したがって</p>
      <div class="eq">${tex(String.raw`\frac{V_\text{under}}{V} = \frac{\rho_\text{obj}}{\rho_\text{fluid}}`)}</div>
      <table class="data">
        <tr><th></th><th>ρ (kg/m³)</th><th>結果</th></tr>
        <tr><td>木片</td><td>${M.WOOD.rho}</td><td>浮く、${f(100 * M.WOOD.draft / M.WOOD.s, 0)}% が水中</td></tr>
        <tr><td>氷</td><td>${M.ICE.rho}</td><td>浮く、${f(100 * M.ICE.draft / M.ICE.s, 1)}% が水中</td></tr>
        <tr><td>鋼球</td><td>${M.BALL.rho}</td><td>沈む</td></tr>
        <tr><td>鋼の船（平均）</td><td>${f(M.SHIP.avg, 0)}</td><td>浮く、喫水 ${f(M.SHIP.draft * 100, 1)} cm</td></tr>
      </table>
      <p>海水中の氷山は ${f(100 * M.fractionUnder(917, M.RHO_SEA), 0)}% が水中にあります。鋼球の <i>F</i><sub>b</sub> = ${f(M.BALL.Fb, 0)} N は重さ ${f(M.BALL.W, 0)} N に届かず、残りは底が押し上げます。船は空気を抱えるように形づくった鋼です。</p>
      <div class="charts">${chart({ x0: 0, x1: 1.5, y0: 0, y1: 1.15, xlabel: "ρ_物体 / ρ_水", ylabel: "水中にある割合", label: "密度比と水中部分の割合:比に等しく、最大 1 で、そこから先は沈む", h: 104, ylabels: ['', '0'],
        series: [{ pts: [[0, 0], [1, 1], [1.5, 1]], tag: [1.02, 1.0, "沈む →"] }], marks: [[M.SHIP.avg / 1000, M.SHIP.avg / 1000, 'ship'], [0.6, 0.6, 'wood'], [0.917, 0.917, 'ice', -26, -8]] })}</div>
      <p class="hintline">力は 1 N あたり ${f(SC.floatF * 1000, 1)} mm。クリックすると押しのけた水を取り出します。</p>`,
    cam: { target: at('float', 0.15, 0.55), az: -10, el: 9, dist: 12.5 }, lit: 'float', scene: 'float', look: {},
    fig: "木、氷、鋼球、鋼鉄の船",
  },
  {
    kicker: '8.6', title: "連続の式", sub: "入った分だけ出ていく",
    body: `
      <p class="lede">水は圧縮できず、管からもれないので、毎秒同じ体積がどの断面も通過します。これが<b>体積流量</b> <i>Q</i> = <i>Av</i> です：</p>
      <div class="eq">${tex(String.raw`A_1 v_1 = A_2 v_2`)}</div>
      <p>管の半径が半分、面積が4分の1になるので、水の速さは4倍になります：${f(M.FLOW.v1, 1)} m/s から ${f(M.FLOW.v2, 1)} m/s へ。<i>Q</i> はどこでも ${f(M.FLOW.Q * 1000, 0)} L/s です。</p>
      <p>濃い色の水の部分を追ってみましょう。太い部分では短く太く、細い部分では同じ体積が細長くなります。ホースの口を親指でふさぐのも同じしくみです。</p>
      <div class="charts">${chart({ x0: 0, x1: 0.3, y0: 0, y1: 3, xlabel: "断面積 A (m²)", ylabel: "速さ v = Q/A (m/s)", cursors: ['flow'], label: "断面積と速さ:v は 1/A に比例して小さくなる", h: 150,
        series: [{ pts: sample(A => Math.min(M.FLOW.Q / A, 3), M.FLOW.Q / 3, 0.3) }], marks: [[M.FLOW.A1, M.FLOW.v1, 'A₁', -6, -10], [M.FLOW.A2, M.FLOW.v2, 'A₂']] })}</div>
      <p class="hintline">速度は 1 m/s あたり ${f(SC.flowV * 100, 0)} cm。管をクリックすると2つの断面を取り出します。</p>`,
    cam: { target: at('continuity', 0, PY6 + 0.1), az: -12, el: 14, dist: 14 }, lit: 'pipe', scene: 'continuity', look: {},
    fig: "面積は4分の1、速さは4倍",
  },
  {
    kicker: '8.7', title: "ベルヌーイの定理", sub: "流体のエネルギー保存",
    body: `
      <p class="lede">管の中を流れる水の一部を追いかけてみよう。速くなるところでは、何かが水を前へ押しているはずだ。つまり、後ろの圧力が前より高くなければならない。だから<b>流れが速いところほど圧力は低い</b>。</p>
      <p>流れに沿って、単位体積あたりのエネルギーは保存される（完全流体、定常流）：</p>
      <div class="eq">${tex(String.raw`P + \tfrac12\rho v^2 + \rho g y = \text{constant}`)}</div>
      <table class="data">
        <tr><th></th><th><i>v</i></th><th><i>y</i></th><th><i>P</i>（ゲージ圧）</th></tr>
        ${Bp.map((p, k) => `<tr><td>${k + 1} ${["太い・低い", "細い・低い", "太い・高い"][k]}</td><td>${f(p.v, 1)} m/s</td><td>${f(p.y, 1)} m</td><td>${kPa(p.P)}</td></tr>`).join('')}
      </table>
      <div class="charts">${bernBars()}</div>
      <p class="hintline">速さは半分の縮尺。圧力は 1 kPa あたり ${f(SC.bernP * 1e5, 1)} cm。クリックすると棒グラフが管の横に立つ。</p>`,
    cam: { target: at('bernoulli', 0.8, PY7 + 0.6), az: -12, el: 10, dist: 24.5 }, lit: 'bernoulli', scene: 'bernoulli', look: {},
    fig: "細い所で速く、高い所で遅く",
  },
  {
    kicker: '8.8', title: "トリチェリの定理", sub: "穴からの噴流",
    body: `
      <p class="lede">水面から <i>h</i> 下の穴から水が出ていく。開いた水面（大気圧、ほぼ静止）から噴流（再び大気圧）までベルヌーイの定理を使うと、圧力の項は打ち消し合い、ρ<i>gh</i> = ½ρ<i>v</i>² が残る。よって</p>
      <div class="eq">${tex(String.raw`v = \sqrt{2gh}`)}</div>
      <p>これは高さ <i>h</i> を自由落下した水滴と同じ速さだ。ここでは <i>h</i> は最初 ${f(M.TANK.h0, 1)} m なので、<i>v</i> = ${f(M.torricelli(M.TANK.h0))} m/s。水槽の水が減るにつれて、<i>h</i> と <i>v</i> はともに小さくなる。</p>
      <p>外に出ると、どの水滴も放物運動をする。水平方向に <i>v</i> で進み、${f(M.jetFlight, 3)} s で ${f(M.TANK.yh, 2)} m 落下する。到達距離は ${tex.inline(String.raw`vt = 2\sqrt{h\,y_\text{hole}}`)} で、満水のとき ${f(M.jetRange(M.TANK.h0))} m。</p>
      <div class="charts">${chart({ x0: 0, x1: 1.2, y0: 0, y1: 5, xlabel: "穴からの水面の高さ h (m)", ylabel: "噴流の速さ v (m/s)", cursors: ['tank'], label: "水の高さと噴流の速さ:2gh の平方根", h: 150,
        series: [{ pts: sample(h => M.torricelli(h), 0, 1.2) }] })}</div>
      <p class="hintline">速度は 1 m/s あたり ${f(SC.jetV * 100, 0)} cm。水槽をクリックすると水滴の速度を分解できる。</p>`,
    cam: { target: at('torricelli', -0.05, 1.15), az: -14, el: 10, dist: 10 }, lit: 'tank', scene: 'torricelli', look: {},
    fig: "穴から水が流れ出るタンク",
  },
];

// ---------- click a scene: what it breaks into ----------
const b4 = s => s.st4;
export const PLATES = {
  blocks: { text: `それぞれの立方体が、8個の小さな立方体に分かれる。各部分の質量も体積も8分の1なので、密度は同じ。密度は物質そのものの性質で、量によらない。`,
    facts: () => M.MATERIALS.map(m => [`${m.name}: ${f(m.mass / 8, 3)} kg / 0.125 L`, `${m.rho} kg/m³`]) },
  feet: { text: `人が持ち上がり、雪の上に接地面の跡が残る。全体の力はどちらも同じ ${f(M.PERSON.W, 0)} N。スノーシューはそれを8倍の面積に広げるので、各接地面を押す強さは8分の1になる。`,
    facts: () => [["重さ W", `${f(M.PERSON.W, 0)} N`], ["靴: W / A", `${f(M.PERSON.W, 0)} / ${f(M.SHOE.A, 3)} = ${kPa(M.P_SHOE)}`], ["かんじき: W / A", `${f(M.PERSON.W, 0)} / ${f(M.SNOWSHOE.A, 2)} = ${kPa(M.P_SNOW, 2)}`], ['ratio', `${f(M.P_SHOE / M.P_SNOW, 0)}×`]] },
  diver: { text: `濃い色の柱は、ダイバーの真上にある断面積 1 m² の水です。その重さを 1 m² で割ったものがゲージ圧 ρgh です。上にある大気圧を加えると絶対圧になります。下からの矢印は上からより少し長くなっています。足は頭より深いところにあるからです。`,
    facts: s => { const d = M.diveDepth(s.clock); return [["深さ h", `${f(d, 2)} m`], ["水柱の重さ ρ(1 m²)h g", `${f(M.gauge(d) / 1000, 1)} kN`], ["ゲージ圧 ρgh", kPa(M.gauge(d))], ["絶対圧 P₀ + ρgh", kPa(M.pAt(d))], ["気圧単位で", `${f(M.pAt(d) / M.P0, 2)} atm`]]; } },
  pascal: { text: `押したことによる圧力の増加は、すべての壁と両方のピストンで同じです。違うのははたらく面積です。大きいピストンの下では面積が十六倍なので、力も十六倍になります。`,
    facts: s => { const p = M.pascal(s.clock); return [["どこでも ΔP", kPa(M.PASCAL.dP, 2)], ["F₁ = ΔP·A₁", `${M.PASCAL.F1} N`], ["F₂ = ΔP·A₂", `${f(M.PASCAL.F2, 0)} N`], ["小ピストンが d₁ 下がる", `${f(p.d1 * 100, 1)} cm`], ["大ピストンが d₂ 上がる", `${f(p.d2 * 100, 2)} cm`], ["仕事 F₁d₁ = F₂d₂", `${f(M.PASCAL.F1 * p.d1, 2)} J`]]; } },
  cube: { text: `各面の矢印が、その面全体を押す力 <i>P</i>·<i>A</i>（面の中心に作用）に置き換わる。4つの側面の力は2つずつ打ち消し合う。底面の力から上面の力を引いたものが浮力で、立方体が押しのけた水の重さに等しい。`,
    facts: s => { const b = b4(s), A = M.BUOY.s ** 2, top = M.gaugeAtY(b.yb + M.BUOY.s, b.L) * A, bot = M.gaugeAtY(b.yb, b.L) * A;
      return [["底面を上向きに押す", `${f(bot, 1)} N`], ["上面を下向きに押す", `${f(top, 1)} N`], ["F_b = 底面 − 上面", `${f(bot - top, 1)} N`], ["ρ V_under g", `${f(b.Fb, 1)} N`], ["張力 T = W − F_b", `${f(b.T, 1)} N`], ["水位の上昇", `${f((b.L - M.BUOY.L0) * 1000, 1)} mm`]]; } },
  float: { text: `青いブロックは、それぞれの物体が押しのけた水を取り出したものです。浮く物体では、その重さは物体の重さとちょうど等しくなります。鋼球は体積全部の水を押しのけても、まだ足りません。`,
    facts: () => [["木: W = F_b", `${f(M.WOOD.W, 0)} N`], ["氷: W = F_b", `${f(M.ICE.W, 0)} N`], ["鋼球: W, F_b", `${f(M.BALL.W, 0)} N, ${f(M.BALL.Fb, 0)} N`], ["船: W = F_b", `${f(M.SHIP.W, 0)} N(鋼鉄 ${f(M.SHIP.m, 1)} kg)`]] },
  pipe: { text: `2つの断面がスライドして出てくる。毎秒 ${f(M.FLOW.Q * 1000, 0)} L がどちらも通過する。${f(M.FLOW.A1, 3)} m² を ${f(M.FLOW.v1, 1)} m/s で、${f(M.FLOW.A2, 3)} m² を ${f(M.FLOW.v2, 1)} m/s で。`,
    facts: s => { const A = M.PIPE1.area(s.slab6); return [['A₁v₁', `${f(M.FLOW.A1, 4)} × ${f(M.FLOW.v1, 1)} = ${f(M.FLOW.Q, 4)} m³/s`], ['A₂v₂', `${f(M.FLOW.A2, 4)} × ${f(M.FLOW.v2, 1)} = ${f(M.FLOW.Q, 4)} m³/s`], ["濃い断面: A", `${f(A, 4)} m²`], ["その速さ Q/A", `${f(M.FLOW.Q / A, 2)} m/s`]]; } },
  bernoulli: { text: `各点の後ろに、単位体積あたりのエネルギーが立っています:圧力(淡色)、運動エネルギー ½ρv²(青)、位置エネルギー ρgy(灰色)。それぞれはやりとりしますが、積み上げた高さは常に同じです。同じしくみで翼が持ち上がります。曲がった上面を通る空気は速いので、上から押す力が下からより小さくなるのです。`,
    facts: () => Bp.map((p, k) => [`点 ${k + 1}: P + ½ρv² + ρgy`, `${f(p.P / 1000, 1)} + ${f(p.K / 1000, 1)} + ${f(p.U / 1000, 1)} = ${f((p.P + p.K + p.U) / 1000, 1)} kPa`]) },
  tank: { text: `破線は現在の速さでの軌道です。出てから 0.25 s 後の水滴は、出たときと同じ水平方向の速さ v(灰色、横向き)を持ち、下向きに g·t の速さ(灰色、下向き)を得ています。`,
    facts: s => { const h = s.h8, v = M.torricelli(h); return [['h', `${f(h)} m`], ["v = √(2gh)", `${f(v)} m/s`], ["½v² = gh", `${f(0.5 * v * v, 2)} = ${f(M.G * h, 2)} J/kg`], ["落下時間", `${f(M.jetFlight, 3)} s`], ['range', `${f(M.jetRange(h))} m`]]; } },
};
