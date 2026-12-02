// The chapter, page by page: text on the left, and for the figure on the right the camera,
// the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, RAIN_V, RIV, PULLS } from './world.js';
import { tex } from '../engine/tex.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const tau = M.STROBE;
const deg = r => (r * 180 / Math.PI).toFixed(1);

// ---------- small SVG charts for pages 1.7–1.10 (live parts are updated in main.js) ----------
const CW = 420, CH = 86, CP = { l: 40, r: 12, t: 9, b: 19 };
export const KR = {
  rain: { x0: 0, x1: 30, y0: 0, y1: 90 },
  map: { x0: -2, x1: 16, y0: 0, y1: 24 },
  pa: { x0: 0, x1: 5, y0: 0, y1: 6 }, pv: { x0: 0, x1: 5, y0: 0, y1: 12 }, px: { x0: 0, x1: 5, y0: 0, y1: 45 },
  cx: { x0: 0, x1: 2, y0: -3, y1: 3 }, cv: { x0: 0, x1: 2, y0: -3, y1: 9 }, ca: { x0: 0, x1: 2, y0: 0, y1: 12 },
};
export const KC = {
  sx: (x, R) => CP.l + (x - R.x0) / (R.x1 - R.x0) * (CW - CP.l - CP.r),
  sy: (y, R) => CP.t + (1 - (y - R.y0) / (R.y1 - R.y0)) * (CH - CP.t - CP.b),
};
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
function kchart(R, { series, xlabel, ylabel, label, live = '', marks = [] }) {
  const sx = x => KC.sx(x, R), sy = y => KC.sy(y, R);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = R.y0 < 0 ? `<line class="zero" x1="${CP.l}" x2="${CW - CP.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  const fmt = v => (v < 0 ? '−' : '') + Math.abs(v);
  return `<svg class="chart" viewBox="0 0 ${CW} ${CH}" role="img" aria-label="${label}">
    <rect class="frame" x="${CP.l}" y="${CP.t}" width="${CW - CP.l - CP.r}" height="${CH - CP.t - CP.b}"/>${zero}${live}${paths}${mk}
    <text class="ax" x="${CP.l - 6}" y="${sy(R.y1) + 4}" text-anchor="end">${fmt(R.y1)}</text><text class="ax" x="${CP.l - 6}" y="${sy(R.y0) + 4}" text-anchor="end">${fmt(R.y0)}</text>
    <text class="ax" x="${CP.l}" y="${CH - 7}">${R.x0}</text><text class="ax" x="${CW - CP.r}" y="${CH - 7}" text-anchor="end">${R.x1}</text>
    <text class="lab" x="${CP.l + 6}" y="${CP.t + 13}">${ylabel}</text><text class="ax" x="${(CP.l + CW - CP.r) / 2}" y="${CH - 7}" text-anchor="middle">${xlabel}</text>
  </svg>`;
}
// live pieces: a shaded area (filled by main.js), a red tangent, a cursor
const AREA = k => `<path data-area="${k}" style="fill:rgba(229,72,77,.18);stroke:none"/>`;
const TAN = k => `<line data-tan="${k}" style="stroke:${COLOR.red};stroke-width:1.4"/>`;
const CUR = k => `<circle class="cursor" r="4.5" data-cursor="${k}"/>`;

export const PAGES = [
  {
    kicker: "第1章", title: "運動学", sub: "運動の表し方",
    body: `
      <p class="lede">運動学は、物体がどこにあるか、どれだけ速く動いているか、それがどう変化しているか、の3つの量で運動を表します。なぜ動くかは問いません。</p>
      <p>この章の内容はすべて、${f(M.VY0)} m/s で真上に投げた1個のボールから始まります。手を離れたあと、ボールにはたらくのは重力だけなので、<b>自由落下</b>しています。これは上昇中も下降中も同じです。</p>
      <p>ボールは ${f(M.T / 2)} s 上昇し、${f(M.H)} m の高さで止まり、投げてから ${f(M.T)} s 後に着地します。図は半分の速さで動きます。</p>`,
    cam: { target: [-1.0, 2.7, 0], az: 22, el: 7, dist: 21 }, lit: 'ball', look: { strobe: 1, level: 1 },
    fig: "真上に投げたボール",
  },
  {
    kicker: '1.1', title: "位置", sub: "変位と道のり",
    body: `
      <p class="lede"><b>位置</b> <i>y</i> は、原点から測ったボールの場所です。ここでは投げた点を原点とし、上向きを正とします。</p>
      <p><b>変位</b> Δ<i>y</i> = <i>y</i><sub>f</sub> − <i>y</i><sub>0</sub> は位置の正味の変化です。変位はベクトルで、大きさと向きをもちます（軸の横の黒い矢印）。</p>
      <p><b>道のり</b>は経路の全長です。スカラーで、負になることはありません。</p>
      <table class="data">
        <tr><th></th><th>変位</th><th>道のり</th></tr>
        <tr><td>投げた点 → 最高点</td><td>+${f(M.H)} m</td><td>${f(M.H)} m</td></tr>
        <tr><td>投げた点 → 着地</td><td>0.00 m</td><td>${f(2 * M.H)} m</td></tr>
      </table>`,
    cam: { target: [-0.3, 2.9, 0], az: -16, el: 6, dist: 15 }, lit: 'staff', look: { disp: 1 },
    fig: "位置の軸",
  },
  {
    kicker: '1.2', title: "速度", sub: "そして速さ（速度とは別もの）",
    body: `
      <p class="lede"><b>速度</b> ${tex.inline(String.raw`v = \frac{\Delta y}{\Delta t}`)} は、位置が変わる速さに向きを加えたものです。<b>速さ</b>はその大きさで、向きはありません。</p>
      <p>矢印が速度です。+${f(M.VY0)} m/s から始まり、最高点で 0 まで縮み、その後下向きに伸びて着地時に −${f(M.VY0)} m/s になります。投げ上げたときと着地時の速さは同じですが、速度は違います。</p>
      <p>飛行全体の平均にも同じ区別があります：</p>
      <table class="data">
        <tr><td>平均の速度</td><td>${tex.inline(String.raw`\Delta y/\Delta t = 0 / ${f(M.T)} = 0\ \text{m/s}`)}</td></tr>
        <tr><td>平均の速さ</td><td>${tex.inline(String.raw`\text{distance}/\Delta t = ${f(2 * M.H)} / ${f(M.T)} = ${f(2 * M.H / M.T)}\ \text{m/s}`)}</td></tr>
      </table>
`,
    cam: { target: [0.1, 3.0, 0.2], az: 24, el: 8, dist: 18 }, lit: 'vArrow', look: {},
    fig: "速度",
  },
  {
    kicker: '1.3', title: "加速度", sub: "速度が変化する割合",
    body: `
      <p class="lede"><b>加速度</b> ${tex.inline(String.raw`a = \frac{\Delta v}{\Delta t}`)}。このボールでは、上昇中も最高点でも下降中も、ずっと −${f(M.G)} m/s² です。赤い矢印は変わりません。</p>
      <p>薄いボールはストロボ写真で、${f(tau, 1)} s ごとに1枚です。上昇中は間隔が毎回 <i>g</i>τ² = ${f(M.G * tau * tau)} m ずつ縮みます。下降中は、まったく同じ高さに像が並びます。</p>
      <p><b>速くなる？遅くなる？</b> 符号を比べましょう。<i>v</i> と <i>a</i> の符号が逆ならボールは遅くなり（上昇中）、同じなら速くなります（下降中）。どちらも加速度です。別に「減速度」というものはありません。</p>
      <p class="live" id="live-sign"></p>`,
    cam: { target: [0.1, 2.75, 0], az: -6, el: 5, dist: 15.5 }, lit: 'aArrow', look: { strobe: 1 },
    fig: "ストロボ、間隔 " + tau.toFixed(1) + ' s',
  },
  {
    kicker: '1.4', title: "運動のグラフ", sub: "傾きと面積",
    body: `
      <p class="lede">3つのグラフは同じ運動を表しています。位置のグラフは実際の縮尺で、高さはボールの実際の高さです。</p>
      <ul class="rules">
        <li><i>x</i>–<i>t</i> の傾き = 速度</li>
        <li><i>v</i>–<i>t</i> の傾き = 加速度</li>
        <li><i>v</i>–<i>t</i> の面積 = 変位</li>
        <li><i>a</i>–<i>t</i> の面積 = 速度の変化</li>
      </ul>
      <p>加速度が一定なら、<i>a</i>–<i>t</i> は水平な直線、<i>v</i>–<i>t</i> は傾いた直線、<i>x</i>–<i>t</i> は放物線になります。下のグラフは上のグラフより「次数」が1つ低くなっています。</p>
      <p class="hintline">グラフをクリックすると、傾きと面積が見られます。</p>`,
    cam: { target: [-7.6, 3.0, -1.0], az: 0, el: 3, dist: 40 }, lit: 'boardX', look: { level: 1 },
    fig: "位置・速度・加速度と時間の関係",
  },
  {
    kicker: '1.5', title: "等加速度運動の式", sub: "加速度が一定のときだけ",
    body: `
      <p class="lede">この運動は 5 つの量で表されます：Δ<i>y</i>、<i>v</i><sub>0</sub>、<i>v</i>、<i>a</i>、<i>t</i>。各式はそのうち 1 つを含まないので、わからず、しかも必要のない量を含まない式を選びましょう。</p>
      <table class="data eqs">
        <tr><th>式</th><th>含まない量</th></tr>
        <tr><td>${tex.inline(String.raw`v = v_0 + at`)}</td><td>Δ<i>y</i></td></tr>
        <tr><td>${tex.inline(String.raw`\Delta y = v_0 t + \tfrac12 at^2`)}</td><td><i>v</i></td></tr>
        <tr><td>${tex.inline(String.raw`v^2 = v_0^2 + 2a\Delta y`)}</td><td><i>t</i></td></tr>
        <tr><td>${tex.inline(String.raw`\Delta y = \tfrac12(v_0 + v)t`)}</td><td><i>a</i></td></tr>
        <tr><td>${tex.inline(String.raw`\Delta y = vt - \tfrac12 at^2`)}</td><td><i>v</i><sub>0</sub></td></tr>
      </table>
      <p>どこまで高く上がるでしょうか？最高点では <i>v</i> = 0 で、<i>t</i> は必要ありません：0 = ${f(M.VY0)}² + 2(−${f(M.G)})Δ<i>y</i>、よって Δ<i>y</i> = ${f(M.H)} m です。</p>`,
    cam: { target: [-3.2, 3.1, -0.4], az: 20, el: 15, dist: 34 }, lit: 'ball', look: { level: 1 },
    fig: "1回の飛行、5つの量",
  },
  {
    kicker: '1.6', title: "放物運動", sub: "同時に起こる2つの運動",
    body: `
      <p class="lede">2 つ目の球を同時に、同じ上向き ${f(M.VY0)} m/s に加えて横向き ${f(M.VX)} m/s で投げます。</p>
      <p>この球はずっと 1 つ目の球と同じ高さにあり、同時に着地します。鉛直方向の運動は自由落下で、横向きの速さはそれを変えません。床に映る影は ${f(M.VX * tau)} m ずつ等間隔に進みます：水平方向の運動は等速です。</p>
      <table class="data cols">
        <tr><th>水平 · 等速</th><th>鉛直 · 自由落下</th></tr>
        <tr><td><i>v</i><sub>x</sub> = ${f(M.VX)} m/s</td><td><i>v</i><sub>0</sub> = ${f(M.VY0)} m/s、<i>v</i> = −${f(M.VY0)} m/s</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta x = v_x t = ${f(M.RANGE, 1)}\ \text{m}`)}</td><td><i>a</i> = −${f(M.G)} m/s²、Δ<i>y</i> = 0</td></tr>
        <tr><td><i>t</i> = ${f(M.T)} s</td><td><i>t</i> = ${f(M.T)} s</td></tr>
      </table>
      <p>最高点で 0 になるのは鉛直成分 <i>v</i><sub>y</sub> だけです。球はまだ横向きに ${f(M.VX)} m/s で動いています。</p>
`,
    cam: { target: [4.6, 2.7, 0.6], az: -16, el: 13, dist: 33 }, lit: 'projV', look: { proj: 1, comp: 1 },
    fig: "どの瞬間も同じ高さ",
  },
  {
    kicker: '1.7', title: "座標系", sub: "速度は見る人によって変わる",
    body: `
      <p class="lede">速度はすべて、何かに対して測られます。雨は道路に対して真下に ${f(M.RAIN.vr, 1)} m/s で落ちていますが、${f(M.RAIN.vc, 1)} m/s で走る車から見ると ${f(M.vlen(M.V_RC))} m/s で斜めに降ります。</p>
      <p>「B に対する A」を <i>v</i><sub>AB</sub> と書きます（R は雨、C は車、G は地面）。速度は内側の文字をそろえてつなげられます：</p>
      <div class="eq">${tex(String.raw`v_\text{AC} = v_\text{AB} + v_\text{BC}`)}</div>
      <p>よって <i>v</i><sub>RC</sub> = <i>v</i><sub>RG</sub> + <i>v</i><sub>GC</sub> で、矢印の先端に次の矢印の始点をつないで足します。文字を入れかえると矢印が逆向きになります：車から見ると道路は後ろへ動き、<i>v</i><sub>GC</sub> = −<i>v</i><sub>CG</sub> です。2 つの成分は直角なので ${tex.inline(String.raw`|v_\text{RC}| = \sqrt{${f(M.RAIN.vc, 1)}^2 + ${f(M.RAIN.vr, 1)}^2} = ${f(M.vlen(M.V_RC))}\ \text{m/s}`)}、${tex.inline(String.raw`\tan\theta = \frac{${f(M.RAIN.vc, 1)}}{${f(M.RAIN.vr, 1)}}`)} で、鉛直から θ = ${f(M.RAIN_ANGLE, 1)}° です。車が速いほど傾きは大きくなります：</p>
      <div class="charts">${kchart(KR.rain, { xlabel: "車の速さ（m/s）", ylabel: "鉛直からの傾き θ（°）", label: "車から見た雨の傾きと車の速さ",
        series: [{ pts: samples(60, 0, 30, M.rainAngleAt) }], marks: [[M.RAIN.vc, M.RAIN_ANGLE, `${f(M.RAIN_ANGLE, 1)}°`, 8, 16]] })}</div>
      <p class="hintline">実寸 1:1 で表示。矢印は 1 m/s あたり ${(RAIN_V * 100).toFixed(0)} cm。速度 ¼。三角形をクリックすると角度が表示されます。</p>`,
    cam: { target: [ST.rain + 11, 2.3, 0], az: -8, el: 10, dist: 60 }, lit: 'rainSum', look: {}, scene: 'rain',
    fig: "同じ雨、2つの座標系",
  },
  {
    kicker: '1.8', title: "川を渡る", sub: "2つの速度を矢印をつないで合成",
    body: `
      <p class="lede">岸に対するボートの速度は、水に対するボートの速度と、岸に対する水の速度の和です：</p>
      <div class="eq">${tex(String.raw`v_\text{BS} = v_\text{BW} + v_\text{WS}`)}</div>
      <p>どちらのボートも、${f(M.RIVER.vw, 1)} m/s で流れる水に対して ${f(M.RIVER.vb, 1)} m/s で進み、幅 ${M.RIVER.w} m の川を渡ります。</p>
      <table class="data">
        <tr><th>m/s、s、m</th><th>真横に向ける</th><th>上流へ ${deg(M.AIM_UP)}° 向ける</th></tr>
        <tr><td>速さ</td><td>${tex.inline(String.raw`\sqrt{${f(M.RIVER.vb, 1)}^2 + ${f(M.RIVER.vw, 1)}^2} = ${f(M.vlen(M.vBS(0)))}`)}</td><td>${tex.inline(String.raw`\sqrt{${f(M.RIVER.vb, 1)}^2 - ${f(M.RIVER.vw, 1)}^2} = ${f(M.vlen(M.vBS(M.AIM_UP)))}`)}</td></tr>
        <tr><td>時間</td><td>${tex.inline(String.raw`${M.RIVER.w}/${f(M.RIVER.vb, 1)} = ${f(M.crossTime(0), 1)}\ \text{s}`)}</td><td>${tex.inline(String.raw`${M.RIVER.w}/${f(M.vBS(M.AIM_UP)[1], 1)} = ${f(M.crossTime(M.AIM_UP), 1)}\ \text{s}`)}</td></tr>
        <tr><td>流される距離</td><td>${tex.inline(String.raw`${f(M.RIVER.vw, 1)} \times ${f(M.crossTime(0), 1)} = ${f(M.drift(0), 1)}\ \text{m}`)}</td><td>0 m</td></tr>
      </table>
      <p>ボートを向こう岸へ運ぶのは横切る方向の成分だけなので、真横に向けるのが最も速く渡れます。流れはボートを下流へ運ぶだけです。真正面に着くには、${tex.inline(String.raw`\sin\theta = \frac{${f(M.RIVER.vw, 1)}}{${f(M.RIVER.vb, 1)}}`)} となるまで上流側へ向けます。</p>
      <div class="charts">${kchart(KR.map, { xlabel: "下流方向（m）", ylabel: "対岸方向（m）", label: "上から見た2隻のボートの経路",
        live: CUR('boatA') + CUR('boatB'), series: [{ pts: [[0, 0], [M.drift(0), M.RIVER.w]], tag: [8.6, 12.5, "まっすぐ対岸へ"] }, { pts: [[0, 0], [0, M.RIVER.w]], tag: [0.3, 3, 'upstream'] }] })}</div>
      <p class="hintline">1 m = ${(RIV.s * 100).toFixed(0)} cm で表示。矢印は 1 m/s あたり ${(RIV.v * 100).toFixed(0)} cm。${M.RIVER.rate} 倍速で表示。</p>`,
    cam: { target: [ST.river - 1.7, 0, 0.3], az: -4, el: 44, dist: 40 }, lit: 'boatA', look: {}, scene: 'river',
    fig: "向けた方向と進む方向は違う",
  },
  {
    kicker: "1.9 · AP Physics C", title: "微積分による運動学", sub: "加速度が変化するとき",
    body: `
      <p class="lede">1.5 の式は <i>a</i> が一定のときに使えます。この車の <i>a</i> = ${f(M.PULL.a0, 1)} − ${f(M.PULL.k, 1)}<i>t</i> m/s² は <i>t</i><sub>1</sub> = ${f(M.T1)} s で 0 まで小さくなるので、代わりに積分します。車は線の位置から静止して出発します：<i>v</i><sub>0</sub> = 0、<i>x</i><sub>0</sub> = 0。</p>
      <div class="eq">${tex(String.raw`v = v_0 + \int a\,dt = ${f(M.PULL.a0, 1)}t - ${f(M.PULL.k / 2)}t^2 \quad\rightarrow\quad ${f(M.V1, 1)}\ \text{m/s}`)}</div>
      <div class="eq">${tex(String.raw`x = x_0 + \int v\,dt = ${f(M.PULL.a0 / 2, 1)}t^2 - ${f(M.PULL.k / 6)}t^3 \quad\rightarrow\quad ${f(M.X1, 1)}\ \text{m}`)}</div>
      <div class="charts">
        ${kchart(KR.pa, { xlabel: "t (s)", ylabel: "a（m/s²）· 面積 = Δv", label: "加速度–時間グラフ、面積に色付け", live: AREA('pa') + CUR('pa'), series: [{ pts: samples(100, 0, 5, M.pa) }] })}
        ${kchart(KR.pv, { xlabel: "t (s)", ylabel: "v（m/s）· 面積 = Δx、傾き = a", label: "速度–時間グラフ、面積に色付け", live: AREA('pv') + TAN('pv') + CUR('pv'), series: [{ pts: samples(100, 0, 5, M.pv) }] })}
        ${kchart(KR.px, { xlabel: "t (s)", ylabel: "x（m）· 傾き = v", label: "位置–時間グラフと接線", live: TAN('px') + CUR('px'), series: [{ pts: samples(100, 0, 5, M.px) }] })}
      </div>
      <p class="hintline">網かけ = 積分、赤 = 微分。1 m を ${(PULLS.s * 100).toFixed(0)} cm で表示。</p>
`,
    cam: { target: [ST.pull + 4.4, 0.3, 0], az: -8, el: 24, dist: 22 }, lit: 'pull', look: {}, scene: 'pull',
    fig: "a = " + M.PULL.a0.toFixed(1) + ' − ' + M.PULL.k.toFixed(1) + 't',
  },
  {
    kicker: "1.10 · AP Physics C", title: "x(t) から運動を求める", sub: "微分で下へ、積分で上へ",
    body: `
      <p class="lede"><i>x</i>(<i>t</i>) が与えられたら微分します。<i>x</i> = <i>t</i>³ − 3<i>t</i> の場合：</p>
      <div class="eq">${tex(String.raw`v = 3t^2 - 3 \qquad a = 6t`)}</div>
      <p>はじめ ${f(-M.cv(0))} m/s で左へ動き、<i>t</i> = ${f(M.T_TURN)} s、<i>x</i> = ${f(M.cx(M.T_TURN))} m で向きを変えます。2 s 間で、変位は ${f(M.cx(2))} m、道のりは ${f(M.cdist(2))} m。</p>
      <p><b>逆にたどる</b>には初期条件が必要です：<i>a</i> = 6<i>t</i> から、<i>v</i> = 3<i>t</i>² + <i>C</i><sub>1</sub>、<i>x</i> = <i>t</i>³ + <i>C</i><sub>1</sub><i>t</i> + <i>C</i><sub>2</sub>。<i>v</i>(0) = −3、<i>x</i>(0) = 0 より <i>C</i><sub>1</sub> = −3、<i>C</i><sub>2</sub> = 0。</p>
      <div class="charts">
        ${kchart(KR.cx, { xlabel: "t (s)", ylabel: "x（m）· 傾き = v", label: "位置–時間グラフ", live: TAN('cx') + CUR('cx'), series: [{ pts: samples(100, 0, 2, M.cx) }] })}
        ${kchart(KR.cv, { xlabel: "t (s)", ylabel: "v（m/s）· 面積 = Δx", label: "速度と時間、符号つき面積を塗りつぶし", live: AREA('cv') + CUR('cv'), series: [{ pts: samples(100, 0, 2, M.cv) }] })}
        ${kchart(KR.ca, { xlabel: "t (s)", ylabel: "a（m/s²）· 面積 = Δv", label: "加速度–時間グラフ、面積に色付け", live: AREA('ca') + CUR('ca'), series: [{ pts: samples(100, 0, 2, M.ca) }] })}
      </div>
      <p class="hintline">0.2 s ごと。戻りの経路は手前に描いています。</p>`,
    cam: { target: [ST.cube + 0.25, 0.25, 0], az: -6, el: 28, dist: 19.5 }, lit: 'bead', look: {}, scene: 'cube',
    fig: "x = t³ − 3t",
  },
];

// ---------- click a concept: what it breaks into ----------
const sign = v => v > 1e-9 ? '+' : v < -1e-9 ? '−' : '';
export const PLATES = {
  ball: { text: `自由落下するボール。投げた後は何も上へ押していません。上昇するのはまだ上向きに動いているからで、重力がその速度を毎秒 ${M.G.toFixed(2)} m/s ずつ変えます。`,
    facts: t => [['time', `${t.toFixed(2)} s`], ["位置 y", `${M.y(t).toFixed(2)} m`], ["速度 v", `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ["加速度 a", `−${M.G.toFixed(2)} m/s²`]] },
  staff: { text: `縦の線は位置の軸で、0 は投げ上げた点です。短い目盛りは球の高さに合わせて動き、黒い矢印は 0 からの変位です。球は ${(2 * M.H).toFixed(2)} m 移動しますが、着地すると変位は 0 に戻ります。`,
    facts: t => [["位置 y", `${M.y(t).toFixed(2)} m`], ['displacement', `${sign(M.y(t))}${Math.abs(M.y(t)).toFixed(2)} m`], ["ここまでの道のり", `${M.distance(t).toFixed(2)} m`]] },
  vArrow: { text: `矢印の長さは速さを、向きは速度の符号を表します。一定の縮尺で描いているので、2 倍の速さなら長さも 2 倍です。`,
    facts: t => [['velocity', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ['speed', `${Math.abs(M.vy(t)).toFixed(2)} m/s`], ['direction', M.vy(t) > 1e-9 ? 'up' : M.vy(t) < -1e-9 ? 'down' : "一瞬だけゼロ"]] },
  aArrow: { text: `加速度はどの瞬間も同じなので、この矢印は変わりません。ボールが速くなるか遅くなるかは、速度の符号が加速度と同じか逆かで決まります。`,
    facts: t => [['acceleration', `−${M.G.toFixed(2)} m/s²`], ['velocity', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ["つまりボールは", M.vy(t) > 1e-9 ? "減速中" : M.vy(t) < -1e-9 ? "加速中" : "最高点"]] },
  boardX: { text: `赤い線はこの瞬間の接線です。その傾きが速度です：投げた瞬間は急、最高点で水平、着地時は逆向きに急になります。`,
    facts: t => [["傾き = v", `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`]] },
  boardV: { text: `直線なので、傾き（加速度）は一定です。直線と 0 の間の網かけ部分の面積が、それまでの変位です。0 より下の面積は負と数えるので、着地までに 2 つの部分は打ち消し合います。`,
    facts: t => [["傾き = a", `−${M.G.toFixed(2)} m/s²`], ["面積 = Δy", `${sign(M.areaUnderV(t))}${Math.abs(M.areaUnderV(t)).toFixed(2)} m`]] },
  boardA: { text: `水平な直線：加速度は一定です。塗りつぶした面積は、ここまでの速度の変化 a·t です。`,
    facts: t => [["面積 = Δv", `${t > 0 ? '−' : ''}${(M.G * t).toFixed(2)} m/s`], ["v = v₀ + Δv", `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`]] },
  proj: { text: `2 つの独立した運動が同時に起きています：横方向は等速、上下方向は自由落下です。それぞれが独自の式をもつ 1 次元の問題です。共通なのは時間だけです。`,
    facts: t => [['x', `${M.x(t).toFixed(2)} m`], ['y', `${M.y(t).toFixed(2)} m`], ['time', `${t.toFixed(2)} s`]] },
  projV: { text: `速度の矢印は、決して変わらない水平成分と、1 つ目のボールの速度とまったく同じようにふるまう鉛直成分に分けられます。先端に始点をつないで足すと、元の矢印に戻ります。`,
    facts: t => [['vₓ', `${M.VX.toFixed(2)} m/s`], ['v_y', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ["速さ √(vₓ² + v_y²)", `${Math.hypot(M.VX, M.vy(t)).toFixed(2)} m/s`]] },
  shadow: { text: `真上からの光が運動を床に映します。残るのは水平方向の運動です：横には何も力がはたらかないので、等しい時間に等しい距離だけ進みます。`,
    facts: t => [["ここまでの Δx", `${M.x(t).toFixed(2)} m`], ["刻み幅 " + M.STROBE.toFixed(1) + ' s', `${(M.VX * M.STROBE).toFixed(2)} m`]] },
  rainRoad: { text: `道路から見ると、雨粒はそれぞれ ${M.RAIN.vr.toFixed(1)} m/s で真下に落ち、車はその下を ${M.RAIN.vc.toFixed(1)} m/s で走ります。ここには斜めのものはありません。`,
    facts: () => [["車、v_CG", `前向き ${M.RAIN.vc.toFixed(2)} m/s`], ["雨、v_RG", `下向き ${M.RAIN.vr.toFixed(2)} m/s`], ["雨粒の経路", 'vertical']] },
  rainCar: { text: `車から見ると、車は静止しています。道路は ${M.RAIN.vc.toFixed(1)} m/s で後ろへ流れ、雨粒は下向きの運動を保ったまま道路とともに後ろへも動くので、その軌跡は斜めになります。`,
    facts: () => [["雨、v_RC", `${M.vlen(M.V_RC).toFixed(2)} m/s`], ["鉛直からの傾き", `${M.RAIN_ANGLE.toFixed(1)}°`], ["道路、v_GC", `後ろ向き ${M.RAIN.vc.toFixed(2)} m/s`], ['car', "0 m/s"]] },
  rainSum: { text: `矢印をつなぐ：まず地面に対する雨の速度をとり、次に車に対する地面の速度を足します。最初の始点から最後の終点への矢印が、車から見た雨の速度です。`,
    facts: () => [["前向き成分", `${M.V_RC[0].toFixed(2).replace('-', '−')} m/s`], ["上向き成分", `${M.V_RC[1].toFixed(2).replace('-', '−')} m/s`], ['|v_RC|', `${M.vlen(M.V_RC).toFixed(2)} m/s`], ["tan θ = 10.0 / 7.0", `θ = ${M.RAIN_ANGLE.toFixed(1)}°`]] },
  river: { text: `水は岸に対して ${M.RIVER.vw.toFixed(1)} m/s で流れています。この葉やボートのように浮かんでいるものは、水に対する自身の運動に加えて、その速さで運ばれます。`,
    facts: (t, s) => [["流れ、v_WS", `下流へ ${M.RIVER.vw.toFixed(2)} m/s`], ['width', `${M.RIVER.w} m`], ['time', `${s.river.t.toFixed(1)} s`]] },
  boatA: { text: `真横に向けると、w/v_b = ${M.crossTime(0).toFixed(1)} s で対岸に着き、これが最短ですが、流れによって ${M.drift(0).toFixed(1)} m 下流へ流されます。ボートの向きと進む方向は異なります。`,
    facts: (t, s) => boatFacts(0, s.river.t) },
  boatB: { text: `上流へ ${deg(M.AIM_UP)}° 向けると、上流向きの成分（${M.RIVER.vb.toFixed(1)} sin θ = ${M.RIVER.vw.toFixed(1)} m/s）が流れを打ち消します。真向かいに着きますが、横切るのに使えるのは ${M.vBS(M.AIM_UP)[1].toFixed(1)} m/s だけなので、${M.crossTime(M.AIM_UP).toFixed(1)} s かかります。`,
    facts: (t, s) => boatFacts(M.AIM_UP, s.river.t) },
  pull: { text: `加速度が一定でないので、1.5 の運動の式は使えません。速度はここまでの a–t の面積、位置は v–t の面積です。輪郭どうしの間隔は広がり続けますが、増え方は小さくなり、a = 0 になると等しくなります。`,
    facts: (t, s) => { const u = s.pull.t; return [['time', `${u.toFixed(2)} s`], ["x = ∫v dt", `${M.px(u).toFixed(2)} m`], ["v = ∫a dt", `${M.pv(u).toFixed(2)} m/s`], ['a', `${M.pa(u).toFixed(2)} m/s²`]]; } },
  pullA: { text: `a = ${M.PULL.a0.toFixed(1)} − ${M.PULL.k.toFixed(1)}t：v–t グラフの傾きで、t₁ = ${M.T1.toFixed(2)} s で 0 まで一定の割合で減ります。その変化率 da/dt = −${M.PULL.k.toFixed(1)} m/s³ を躍度（ジャーク）といいます。`,
    facts: (t, s) => { const u = s.pull.t; return [["a = dv/dt", `${M.pa(u).toFixed(2)} m/s²`], ['da/dt', u < M.T1 ? `−${M.PULL.k.toFixed(2)} m/s³` : '0'], ["ここまでの面積 = v", `${M.pv(u).toFixed(2)} m/s`]]; } },
  bead: { text: `x = t³ − 3t。1 回微分すると速度、2 回微分すると加速度です。向きが変わる点で v = 0 ですが、a = ${M.ca(M.T_TURN).toFixed(1)} m/s² です：速度が 0 でも加速度が 0 とは限りません。`,
    facts: (t, s) => { const u = s.cube.t, v = M.cv(u), a = M.ca(u); return [['time', `${u.toFixed(2)} s`], ['x', `${f(M.cx(u))} m`], ["v = 3t² − 3", `${f(v)} m/s`], ["a = 6t", `${f(a)} m/s²`], ["つまり物体は", Math.abs(v) < 0.02 ? "向きを変えている" : v * a > 0 ? "加速中" : a === 0 ? "一瞬だけ a = 0" : "減速中"]]; } },
  cubeLine: { text: `黒い矢印は出発点からの変位です。物体は左へ 2 m 進み、次に右へ 4 m 進みます。2 s での変位は +2 m ですが、移動距離は 6 m です。`,
    facts: (t, s) => { const u = s.cube.t; return [["位置 x", `${f(M.cx(u))} m`], ['displacement', `${f(M.cx(u))} m`], ["ここまでの道のり", `${M.cdist(u).toFixed(2)} m`]]; } },
};
function boatFacts(phi, t) {
  const tt = Math.min(t, M.crossTime(phi)), [dx, dy] = M.boatPos(phi, t);
  return [['time', `${tt.toFixed(1)} s`], ['across', `${dy.toFixed(1)} / ${M.RIVER.w} m`], ['downstream', `${Math.abs(dx) < 0.05 ? '0.0' : dx.toFixed(1)} m`], ["速さ |v_BS|", `${M.vlen(M.vBS(phi)).toFixed(2)} m/s`], ['lands', `${M.crossTime(phi).toFixed(1)} s、${Math.abs(M.drift(phi)) < 0.05 ? '0.0' : M.drift(phi).toFixed(1)} m 下`]];
}

