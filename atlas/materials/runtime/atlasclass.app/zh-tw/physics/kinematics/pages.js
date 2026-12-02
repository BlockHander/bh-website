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
    kicker: "第 1 章", title: "運動學", sub: "運動的描述",
    body: `
      <p class="lede">運動學用三個量來描述運動:物體在哪裡、移動得多快,以及這些量如何變化。它不問原因。</p>
      <p>本章所有內容都來自一顆以 ${f(M.VY0)} m/s 垂直向上拋出的球。球離開手之後,唯一作用在它身上的是重力,所以它處於<b>自由落體</b>。上升和下降時都是如此。</p>
      <p>它上升 ${f(M.T / 2)} s,在 ${f(M.H)} m 高處停住,並在拋出後 ${f(M.T)} s 落地。圖以一半的速度播放。</p>`,
    cam: { target: [-1.0, 2.7, 0], az: 22, el: 7, dist: 21 }, lit: 'ball', look: { strobe: 1, level: 1 },
    fig: "向上直拋的球",
  },
  {
    kicker: '1.1', title: "位置", sub: "位移與路徑長",
    body: `
      <p class="lede"><b>位置</b> <i>y</i> 是球相對於原點所在的位置。這裡的原點是拋出點,向上為正。</p>
      <p><b>位移</b> Δ<i>y</i> = <i>y</i><sub>f</sub> − <i>y</i><sub>0</sub> 是位置的淨變化。它是向量:有大小也有方向(座標軸旁的黑色箭頭)。</p>
      <p><b>路徑長</b>是路徑的總長度。它是純量,絕不為負。</p>
      <table class="data">
        <tr><th></th><th>位移</th><th>路徑長</th></tr>
        <tr><td>拋出 → 最高點</td><td>+${f(M.H)} m</td><td>${f(M.H)} m</td></tr>
        <tr><td>拋出 → 落地</td><td>0.00 m</td><td>${f(2 * M.H)} m</td></tr>
      </table>`,
    cam: { target: [-0.3, 2.9, 0], az: -16, el: 6, dist: 15 }, lit: 'staff', look: { disp: 1 },
    fig: "位置軸",
  },
  {
    kicker: '1.2', title: "速度", sub: "以及速率,兩者並不相同",
    body: `
      <p class="lede"><b>速度</b> ${tex.inline(String.raw`v = \frac{\Delta y}{\Delta t}`)} 表示位置變化的快慢,並帶有方向。<b>速率</b>是它的大小,沒有方向。</p>
      <p>箭頭代表速度。它從 +${f(M.VY0)} m/s 開始,在最高點縮小為零,然後方向向下並逐漸變大,落地時為 −${f(M.VY0)} m/s。拋出與落地時的速率相同,速度卻不同。</p>
      <p>整段飛行的平均值也有同樣的區別:</p>
      <table class="data">
        <tr><td>平均速度</td><td>${tex.inline(String.raw`\Delta y/\Delta t = 0 / ${f(M.T)} = 0\ \text{m/s}`)}</td></tr>
        <tr><td>平均速率</td><td>${tex.inline(String.raw`\text{distance}/\Delta t = ${f(2 * M.H)} / ${f(M.T)} = ${f(2 * M.H / M.T)}\ \text{m/s}`)}</td></tr>
      </table>`,
    cam: { target: [0.1, 3.0, 0.2], az: 24, el: 8, dist: 18 }, lit: 'vArrow', look: {},
    fig: "速度",
  },
  {
    kicker: '1.3', title: "加速度", sub: "速度的變化率",
    body: `
      <p class="lede"><b>加速度</b> ${tex.inline(String.raw`a = \frac{\Delta v}{\Delta t}`)}。這顆球的加速度自始至終都是 −${f(M.G)} m/s²:上升時、最高點、下降時皆然。紅色箭頭從不改變。</p>
      <p>淡色的球是頻閃照片,每隔 ${f(tau, 1)} s 一張。上升時,間隔每次縮小 <i>g</i>τ² = ${f(M.G * tau * tau)} m。下降時,影像落在完全相同的高度。</p>
      <p><b>是加速還是減速?</b>比較正負號。當 <i>v</i> 與 <i>a</i> 的正負號相反時,球減速(上升時)。當正負號相同時,球加速(下降時)。兩者都是加速度。沒有另外的「減速度」。</p>
      <p class="live" id="live-sign"></p>`,
    cam: { target: [0.1, 2.75, 0], az: -6, el: 5, dist: 15.5 }, lit: 'aArrow', look: { strobe: 1 },
    fig: "頻閃,每 " + tau.toFixed(1) + ' s',
  },
  {
    kicker: '1.4', title: "運動圖形", sub: "斜率與面積",
    body: `
      <p class="lede">這三張圖畫的是同一次飛行。位置圖按比例繪製:圖中的高度就是球的實際高度。</p>
      <ul class="rules">
        <li><i>x</i>–<i>t</i> 圖的斜率 = 速度</li>
        <li><i>v</i>–<i>t</i> 圖的斜率 = 加速度</li>
        <li><i>v</i>–<i>t</i> 圖下的面積 = 位移</li>
        <li><i>a</i>–<i>t</i> 圖下的面積 = 速度變化量</li>
      </ul>
      <p>等加速度會使 <i>a</i>–<i>t</i> 圖是一條水平線,<i>v</i>–<i>t</i> 圖是一條直線,<i>x</i>–<i>t</i> 圖是一條拋物線。每張圖都比上一張低一次方。</p>
      <p class="hintline">點選圖形,查看它的斜率與面積。</p>
    `,
    cam: { target: [-7.6, 3.0, -1.0], az: 0, el: 3, dist: 40 }, lit: 'boardX', look: { level: 1 },
    fig: "位置、速度與加速度對時間的關係",
  },
  {
    kicker: '1.5', title: "運動學方程式", sub: "僅適用於等加速度",
    body: `
      <p class="lede">五個量描述這個運動:Δ<i>y</i>、<i>v</i><sub>0</sub>、<i>v</i>、<i>a</i>、<i>t</i>。每個方程式都少了其中一個量,所以請選擇不含「你不知道、也不需要」的那個量的方程式。</p>
      <table class="data eqs">
        <tr><th>方程式</th><th>不含</th></tr>
        <tr><td>${tex.inline(String.raw`v = v_0 + at`)}</td><td>Δ<i>y</i></td></tr>
        <tr><td>${tex.inline(String.raw`\Delta y = v_0 t + \tfrac12 at^2`)}</td><td><i>v</i></td></tr>
        <tr><td>${tex.inline(String.raw`v^2 = v_0^2 + 2a\Delta y`)}</td><td><i>t</i></td></tr>
        <tr><td>${tex.inline(String.raw`\Delta y = \tfrac12(v_0 + v)t`)}</td><td><i>a</i></td></tr>
        <tr><td>${tex.inline(String.raw`\Delta y = vt - \tfrac12 at^2`)}</td><td><i>v</i><sub>0</sub></td></tr>
      </table>
      <p>它能上升多高?在最高點 <i>v</i> = 0,而且不需要 <i>t</i>:0 = ${f(M.VY0)}² + 2(−${f(M.G)})Δ<i>y</i>,所以 Δ<i>y</i> = ${f(M.H)} m。</p>
    `,
    cam: { target: [-3.2, 3.1, -0.4], az: 20, el: 15, dist: 34 }, lit: 'ball', look: { level: 1 },
    fig: "一次飛行,五個物理量",
  },
  {
    kicker: '1.6', title: "拋體運動", sub: "兩個運動同時進行",
    body: `
      <p class="lede">同時丟出第二顆球,向上的初速同樣是 ${f(M.VY0)} m/s,另外再加上 ${f(M.VX)} m/s 的水平速度。</p>
      <p>它全程與第一顆球保持同高,並在同一時刻落地。垂直運動是自由落體,水平速度不會改變它。它在地面上的影子每次移動相等的 ${f(M.VX * tau)} m:水平運動是等速運動。</p>
      <table class="data cols">
        <tr><th>水平 · 等速</th><th>垂直 · 自由落體</th></tr>
        <tr><td><i>v</i><sub>x</sub> = ${f(M.VX)} m/s</td><td><i>v</i><sub>0</sub> = ${f(M.VY0)} m/s,<i>v</i> = −${f(M.VY0)} m/s</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta x = v_x t = ${f(M.RANGE, 1)}\ \text{m}`)}</td><td><i>a</i> = −${f(M.G)} m/s²,Δ<i>y</i> = 0</td></tr>
        <tr><td><i>t</i> = ${f(M.T)} s</td><td><i>t</i> = ${f(M.T)} s</td></tr>
      </table>
      <p>在最高點,只有垂直分量 <i>v</i><sub>y</sub> 為零。球仍以 ${f(M.VX)} m/s 向側面移動。</p>
    `,
    cam: { target: [4.6, 2.7, 0.6], az: -16, el: 13, dist: 33 }, lit: 'projV', look: { proj: 1, comp: 1 },
    fig: "每個瞬間高度都相同",
  },
  {
    kicker: '1.7', title: "參考座標系", sub: "速度取決於觀察者",
    body: `
      <p class="lede">每個速度都是相對於某個東西而測得的。雨相對於路面以 ${f(M.RAIN.vr, 1)} m/s 垂直落下;從時速 ${f(M.RAIN.vc, 1)} m/s 的車上看,雨以 ${f(M.vlen(M.V_RC))} m/s 斜著落下。</p>
      <p>用 <i>v</i><sub>AB</sub> 表示「A 相對於 B」(R 為雨,C 為車,G 為地面)。速度可以連鎖相加,內側的字母要對應:</p>
      <div class="eq">${tex(String.raw`v_\text{AC} = v_\text{AB} + v_\text{BC}`)}</div>
      <p>所以 <i>v</i><sub>RC</sub> = <i>v</i><sub>RG</sub> + <i>v</i><sub>GC</sub>,以首尾相接的方式相加。字母對調,箭頭就反向:從車上看,路面向後移動,<i>v</i><sub>GC</sub> = −<i>v</i><sub>CG</sub>。這兩個分量互相垂直,因此 ${tex.inline(String.raw`|v_\text{RC}| = \sqrt{${f(M.RAIN.vc, 1)}^2 + ${f(M.RAIN.vr, 1)}^2} = ${f(M.vlen(M.V_RC))}\ \text{m/s}`)},為 ${tex.inline(String.raw`\tan\theta = \frac{${f(M.RAIN.vc, 1)}}{${f(M.RAIN.vr, 1)}}`)},與垂直方向夾角 θ = ${f(M.RAIN_ANGLE, 1)}°。車越快,雨越斜:</p>
      <div class="charts">${kchart(KR.rain, { xlabel: "車速(m/s)", ylabel: "與鉛直方向的傾角 θ(°)", label: "從車上看到的雨的傾斜程度與車速的關係",
        series: [{ pts: samples(60, 0, 30, M.rainAngleAt) }], marks: [[M.RAIN.vc, M.RAIN_ANGLE, `${f(M.RAIN_ANGLE, 1)}°`, 8, 16]] })}</div>
      <p class="hintline">按 1:1 繪製。箭頭:每 m/s 為 ${(RAIN_V * 100).toFixed(0)} cm。速度為 ¼ 倍。點選三角形可查看角度。</p>
    `,
    cam: { target: [ST.rain + 11, 2.3, 0], az: -8, el: 10, dist: 60 }, lit: 'rainSum', look: {}, scene: 'rain',
    fig: "同一場雨,兩個參考系",
  },
  {
    kicker: '1.8', title: "渡河", sub: "兩個速度,首尾相接相加",
    body: `
      <p class="lede">船相對於岸的速度,等於船相對於水的速度加上水相對於岸的速度:</p>
      <div class="eq">${tex(String.raw`v_\text{BS} = v_\text{BW} + v_\text{WS}`)}</div>
      <p>兩艘船在水中的速率都是 ${f(M.RIVER.vb, 1)} m/s,水流速率為 ${f(M.RIVER.vw, 1)} m/s,河寬 ${M.RIVER.w} m。</p>
      <table class="data">
        <tr><th>m/s、s、m</th><th>船頭正對對岸</th><th>船頭向上游偏 ${deg(M.AIM_UP)}°</th></tr>
        <tr><td>速率</td><td>${tex.inline(String.raw`\sqrt{${f(M.RIVER.vb, 1)}^2 + ${f(M.RIVER.vw, 1)}^2} = ${f(M.vlen(M.vBS(0)))}`)}</td><td>${tex.inline(String.raw`\sqrt{${f(M.RIVER.vb, 1)}^2 - ${f(M.RIVER.vw, 1)}^2} = ${f(M.vlen(M.vBS(M.AIM_UP)))}`)}</td></tr>
        <tr><td>時間</td><td>${tex.inline(String.raw`${M.RIVER.w}/${f(M.RIVER.vb, 1)} = ${f(M.crossTime(0), 1)}\ \text{s}`)}</td><td>${tex.inline(String.raw`${M.RIVER.w}/${f(M.vBS(M.AIM_UP)[1], 1)} = ${f(M.crossTime(M.AIM_UP), 1)}\ \text{s}`)}</td></tr>
        <tr><td>漂移</td><td>${tex.inline(String.raw`${f(M.RIVER.vw, 1)} \times ${f(M.crossTime(0), 1)} = ${f(M.drift(0), 1)}\ \text{m}`)}</td><td>0 m</td></tr>
      </table>
      <p>只有垂直於河岸的分量能讓船過河,所以船頭正對對岸最快;水流只是把船帶往下游。要正好到達正對岸,就要把船頭轉向上游,直到 ${tex.inline(String.raw`\sin\theta = \frac{${f(M.RIVER.vw, 1)}}{${f(M.RIVER.vb, 1)}}`)}。</p>
      <div class="charts">${kchart(KR.map, { xlabel: "順流方向(m)", ylabel: "橫越方向(m)", label: "從上方看兩艘船的路徑",
        live: CUR('boatA') + CUR('boatB'), series: [{ pts: [[0, 0], [M.drift(0), M.RIVER.w]], tag: [8.6, 12.5, "直接橫渡"] }, { pts: [[0, 0], [0, M.RIVER.w]], tag: [0.3, 3, 'upstream'] }] })}</div>
      <p class="hintline">按 1 m = ${(RIV.s * 100).toFixed(0)} cm 繪製。箭頭:每 m/s 為 ${(RIV.v * 100).toFixed(0)} cm。以 ${M.RIVER.rate}× 速度顯示。</p>
    `,
    cam: { target: [ST.river - 1.7, 0, 0.3], az: -4, el: 44, dist: 40 }, lit: 'boatA', look: {}, scene: 'river',
    fig: "船頭朝一個方向,卻被水沖向另一方向",
  },
  {
    kicker: "1.9 · AP Physics C", title: "微積分運動學", sub: "當加速度改變時",
    body: `
      <p class="lede">1.5 節的方程式需要等加速度 <i>a</i>。這輛車的 <i>a</i> = ${f(M.PULL.a0, 1)} − ${f(M.PULL.k, 1)}<i>t</i> m/s² 會在 <i>t</i><sub>1</sub> = ${f(M.T1)} s 時減為零,所以要改用積分。它從起跑線由靜止出發:<i>v</i><sub>0</sub> = 0,<i>x</i><sub>0</sub> = 0。</p>
      <div class="eq">${tex(String.raw`v = v_0 + \int a\,dt = ${f(M.PULL.a0, 1)}t - ${f(M.PULL.k / 2)}t^2 \quad\rightarrow\quad ${f(M.V1, 1)}\ \text{m/s}`)}</div>
      <div class="eq">${tex(String.raw`x = x_0 + \int v\,dt = ${f(M.PULL.a0 / 2, 1)}t^2 - ${f(M.PULL.k / 6)}t^3 \quad\rightarrow\quad ${f(M.X1, 1)}\ \text{m}`)}</div>
      <div class="charts">
        ${kchart(KR.pa, { xlabel: "t (s)", ylabel: "a(m/s²)· 面積 = Δv", label: "加速度對時間圖,面積已著色", live: AREA('pa') + CUR('pa'), series: [{ pts: samples(100, 0, 5, M.pa) }] })}
        ${kchart(KR.pv, { xlabel: "t (s)", ylabel: "v(m/s)· 面積 = Δx,斜率 = a", label: "速度對時間圖,面積已著色", live: AREA('pv') + TAN('pv') + CUR('pv'), series: [{ pts: samples(100, 0, 5, M.pv) }] })}
        ${kchart(KR.px, { xlabel: "t (s)", ylabel: "x(m)· 斜率 = v", label: "位置對時間圖及其切線", live: TAN('px') + CUR('px'), series: [{ pts: samples(100, 0, 5, M.px) }] })}
      </div>
      <p class="hintline">陰影 = 積分,紅線 = 導數。1 m 畫成 ${(PULLS.s * 100).toFixed(0)} cm。</p>
    `,
    cam: { target: [ST.pull + 4.4, 0.3, 0], az: -8, el: 24, dist: 22 }, lit: 'pull', look: {}, scene: 'pull',
    fig: "a = " + M.PULL.a0.toFixed(1) + ' − ' + M.PULL.k.toFixed(1) + 't',
  },
  {
    kicker: "1.10 · AP Physics C", title: "由 x(t) 求運動", sub: "向下微分,向上積分",
    body: `
      <p class="lede">已知 <i>x</i>(<i>t</i>),就用微分。對於 <i>x</i> = <i>t</i>³ − 3<i>t</i>:</p>
      <div class="eq">${tex(String.raw`v = 3t^2 - 3 \qquad a = 6t`)}</div>
      <p>它一開始以 ${f(-M.cv(0))} m/s 向左運動,並在 <i>t</i> = ${f(M.T_TURN)} s、<i>x</i> = ${f(M.cx(M.T_TURN))} m 時轉向。在 2 s 內:位移為 ${f(M.cx(2))} m,路程為 ${f(M.cdist(2))} m。</p>
      <p><b>反過來求</b>則需要初始條件:由 <i>a</i> = 6<i>t</i> 得 <i>v</i> = 3<i>t</i>² + <i>C</i><sub>1</sub>,以及 <i>x</i> = <i>t</i>³ + <i>C</i><sub>1</sub><i>t</i> + <i>C</i><sub>2</sub>;由 <i>v</i>(0) = −3 與 <i>x</i>(0) = 0 得 <i>C</i><sub>1</sub> = −3,<i>C</i><sub>2</sub> = 0。</p>
      <div class="charts">
        ${kchart(KR.cx, { xlabel: "t (s)", ylabel: "x(m)· 斜率 = v", label: "位置對時間圖", live: TAN('cx') + CUR('cx'), series: [{ pts: samples(100, 0, 2, M.cx) }] })}
        ${kchart(KR.cv, { xlabel: "t (s)", ylabel: "v(m/s)· 面積 = Δx", label: "速度對時間的關係,有正負號的面積加上陰影", live: AREA('cv') + CUR('cv'), series: [{ pts: samples(100, 0, 2, M.cv) }] })}
        ${kchart(KR.ca, { xlabel: "t (s)", ylabel: "a(m/s²)· 面積 = Δv", label: "加速度對時間圖,面積已著色", live: AREA('ca') + CUR('ca'), series: [{ pts: samples(100, 0, 2, M.ca) }] })}
      </div>
      <p class="hintline">每 0.2 s 一格;返回的路程畫在前面。</p>
    `,
    cam: { target: [ST.cube + 0.25, 0.25, 0], az: -6, el: 28, dist: 19.5 }, lit: 'bead', look: {}, scene: 'cube',
    fig: "x = t³ − 3t",
  },
];

// ---------- click a concept: what it breaks into ----------
const sign = v => v > 1e-9 ? '+' : v < -1e-9 ? '−' : '';
export const PLATES = {
  ball: { text: `自由落體的球。發射後沒有任何東西把它向上推;它會上升,只是因為它仍然在向上運動,而重力每秒使這個速度改變 ${M.G.toFixed(2)} m/s。`,
    facts: t => [['time', `${t.toFixed(2)} s`], ["位置 y", `${M.y(t).toFixed(2)} m`], ["速度 v", `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ["加速度 a", `−${M.G.toFixed(2)} m/s²`]] },
  staff: { text: `垂直線是位置軸,零點是發射點。短標記跟著球的高度移動;黑色箭頭是從零點算起的位移,球落地時位移回到零,但球實際走過的路程是 ${(2 * M.H).toFixed(2)} m。`,
    facts: t => [["位置 y", `${M.y(t).toFixed(2)} m`], ['displacement', `${sign(M.y(t))}${Math.abs(M.y(t)).toFixed(2)} m`], ["目前路徑長", `${M.distance(t).toFixed(2)} m`]] },
  vArrow: { text: `箭頭的長度是速率,方向是速度的正負號。它按固定比例繪製,所以速率快一倍,箭頭就長一倍。`,
    facts: t => [['velocity', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ['speed', `${Math.abs(M.vy(t)).toFixed(2)} m/s`], ['direction', M.vy(t) > 1e-9 ? 'up' : M.vy(t) < -1e-9 ? 'down' : "無,僅在瞬間"]] },
  aArrow: { text: `加速度在每一瞬間都相同,所以這個箭頭從不改變。球是加速還是減速,則取決於速度的正負號與它的關係。`,
    facts: t => [['acceleration', `−${M.G.toFixed(2)} m/s²`], ['velocity', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ["所以球正在", M.vy(t) > 1e-9 ? "減速" : M.vy(t) < -1e-9 ? "加速" : "在最高點"]] },
  boardX: { text: `紅線是此刻的切線。它的斜率(垂直變化量除以水平變化量)就是速度:發射時很陡,最高點是平的,落地時往另一個方向變陡。`,
    facts: t => [["斜率 = v", `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`]] },
  boardV: { text: `這是一條直線,所以斜率(加速度)是定值。直線與零線之間的陰影面積是到目前為止的位移。零線以下的面積算負值,所以到落地時,兩部分互相抵消。`,
    facts: t => [["斜率 = a", `−${M.G.toFixed(2)} m/s²`], ["面積 = Δy", `${sign(M.areaUnderV(t))}${Math.abs(M.areaUnderV(t)).toFixed(2)} m`]] },
  boardA: { text: `一條水平線:等加速度。陰影面積是到目前為止的速度變化量 a·t。`,
    facts: t => [["面積 = Δv", `${t > 0 ? '−' : ''}${(M.G * t).toFixed(2)} m/s`], ["v = v₀ + Δv", `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`]] },
  proj: { text: `同時有兩個互相獨立的運動:水平方向是等速運動,上下方向是自由落體。每個運動都是各自有方程式的一維問題,它們只共用時間。`,
    facts: t => [['x', `${M.x(t).toFixed(2)} m`], ['y', `${M.y(t).toFixed(2)} m`], ['time', `${t.toFixed(2)} s`]] },
  projV: { text: `速度箭頭可以分成永遠不變的水平分量,以及與第一顆球的速度完全相同的垂直分量。把它們首尾相接相加,就能得到原本的箭頭。`,
    facts: t => [['vₓ', `${M.VX.toFixed(2)} m/s`], ['v_y', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ["速率 √(vₓ² + v_y²)", `${Math.hypot(M.VX, M.vy(t)).toFixed(2)} m/s`]] },
  shadow: { text: `從正上方照下來的光,把運動壓平到地面上。剩下的是水平運動:相等時間內走相等的距離,因為水平方向沒有任何作用。`,
    facts: t => [["目前 Δx", `${M.x(t).toFixed(2)} m`], ["每步 " + M.STROBE.toFixed(1) + ' s', `${(M.VX * M.STROBE).toFixed(2)} m`]] },
  rainRoad: { text: `從路面上看,每一滴雨都以 ${M.RAIN.vr.toFixed(1)} m/s 垂直落下,車子以 ${M.RAIN.vc.toFixed(1)} m/s 從雨滴下方駛過。這裡沒有任何斜線。`,
    facts: () => [["車,v_CG", `向前 ${M.RAIN.vc.toFixed(2)} m/s`], ["雨,v_RG", `向下 ${M.RAIN.vr.toFixed(2)} m/s`], ["一滴雨的路徑", 'vertical']] },
  rainCar: { text: `從車上看,車是靜止的。路面以 ${M.RAIN.vc.toFixed(1)} m/s 向後流動,每一滴雨保持向下的運動,同時也隨著路面向後移動,所以它的軌跡是斜的。`,
    facts: () => [["雨,v_RC", `${M.vlen(M.V_RC).toFixed(2)} m/s`], ["與鉛直方向的傾角", `${M.RAIN_ANGLE.toFixed(1)}°`], ["路面,v_GC", `向後 ${M.RAIN.vc.toFixed(2)} m/s`], ['car', "0 m/s"]] },
  rainSum: { text: `首尾相接:先畫雨相對於地面的速度,再加上地面相對於車的速度。從第一個箭尾到最後一個箭頭的箭頭,就是從車上看到的雨。`,
    facts: () => [["向前的分量", `${M.V_RC[0].toFixed(2).replace('-', '−')} m/s`], ["向上的分量", `${M.V_RC[1].toFixed(2).replace('-', '−')} m/s`], ['|v_RC|', `${M.vlen(M.V_RC).toFixed(2)} m/s`], ["tan θ = 10.0 / 7.0", `θ = ${M.RAIN_ANGLE.toFixed(1)}°`]] },
  river: { text: `水相對於岸以 ${M.RIVER.vw.toFixed(1)} m/s 移動。任何漂浮的東西,像這些葉子或一艘船,除了自己在水中的運動之外,還會以這個速率被水帶著走。`,
    facts: (t, s) => [["水流,v_WS", `順流 ${M.RIVER.vw.toFixed(2)} m/s`], ['width', `${M.RIVER.w} m`], ['time', `${s.river.t.toFixed(1)} s`]] },
  boatA: { text: `船頭正對對岸時,它花 w/v_b = ${M.crossTime(0).toFixed(1)} s 到達對岸,這是最快的,但水流把它帶往下游 ${M.drift(0).toFixed(1)} m。船頭指向一個方向,卻朝另一個方向移動。`,
    facts: (t, s) => boatFacts(0, s.river.t) },
  boatB: { text: `向上游偏 ${deg(M.AIM_UP)}° 時,它的上游分量(${M.RIVER.vb.toFixed(1)} sin θ = ${M.RIVER.vw.toFixed(1)} m/s)抵消水流。它會正好到達正對岸,但只剩 ${M.vBS(M.AIM_UP)[1].toFixed(1)} m/s 用來過河,所以要花 ${M.crossTime(M.AIM_UP).toFixed(1)} s。`,
    facts: (t, s) => boatFacts(M.AIM_UP, s.river.t) },
  pull: { text: `它的加速度不是定值,所以 1.5 節的運動學方程式不適用。它的速度是到目前為止 a–t 圖下的面積,位置則是 v–t 圖下的面積。輪廓之間的間隔會持續增大,但每次增加得越來越少,直到 a = 0 之後間隔相等。`,
    facts: (t, s) => { const u = s.pull.t; return [['time', `${u.toFixed(2)} s`], ["x = ∫v dt", `${M.px(u).toFixed(2)} m`], ["v = ∫a dt", `${M.pv(u).toFixed(2)} m/s`], ['a', `${M.pa(u).toFixed(2)} m/s²`]]; } },
  pullA: { text: `a = ${M.PULL.a0.toFixed(1)} − ${M.PULL.k.toFixed(1)}t:這是 v–t 圖的斜率,穩定地減小,在 t₁ = ${M.T1.toFixed(2)} s 時減為零。它的變化率 da/dt = −${M.PULL.k.toFixed(1)} m/s³ 稱為急跳度(jerk)。`,
    facts: (t, s) => { const u = s.pull.t; return [["a = dv/dt", `${M.pa(u).toFixed(2)} m/s²`], ['da/dt', u < M.T1 ? `−${M.PULL.k.toFixed(2)} m/s³` : '0'], ["目前面積 = v", `${M.pv(u).toFixed(2)} m/s`]]; } },
  bead: { text: `x = t³ − 3t。微分一次得到速度,微分兩次得到加速度。在轉向時,v = 0,但 a = ${M.ca(M.T_TURN).toFixed(1)} m/s²:速度為零並不表示加速度為零。`,
    facts: (t, s) => { const u = s.cube.t, v = M.cv(u), a = M.ca(u); return [['time', `${u.toFixed(2)} s`], ['x', `${f(M.cx(u))} m`], ["v = 3t² − 3", `${f(v)} m/s`], ["a = 6t", `${f(a)} m/s²`], ["所以它正在", Math.abs(v) < 0.02 ? "轉向" : v * a > 0 ? "加速" : a === 0 ? "a = 0,僅在瞬間" : "減速"]]; } },
  cubeLine: { text: `黑色箭頭是從起點算起的位移。粒子先向左走 2 m,再向右走 4 m:2 s 時的位移是 +2 m,但走過的路程是 6 m。`,
    facts: (t, s) => { const u = s.cube.t; return [["位置 x", `${f(M.cx(u))} m`], ['displacement', `${f(M.cx(u))} m`], ["目前路徑長", `${M.cdist(u).toFixed(2)} m`]]; } },
};
function boatFacts(phi, t) {
  const tt = Math.min(t, M.crossTime(phi)), [dx, dy] = M.boatPos(phi, t);
  return [['time', `${tt.toFixed(1)} s`], ['across', `${dy.toFixed(1)} / ${M.RIVER.w} m`], ['downstream', `${Math.abs(dx) < 0.05 ? '0.0' : dx.toFixed(1)} m`], ["速率 |v_BS|", `${M.vlen(M.vBS(phi)).toFixed(2)} m/s`], ['lands', `${M.crossTime(phi).toFixed(1)} s,向下 ${Math.abs(M.drift(phi)) < 0.05 ? '0.0' : M.drift(phi).toFixed(1)} m`]];
}

