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
    kicker: "Bab 1", title: "Kinematik", sub: "huraian gerakan",
    body: `
      <p class="lede">Kinematik menghuraikan gerakan dengan tiga kuantiti: di mana sesuatu berada, betapa lajunya bergerak, dan bagaimana ia berubah. Ia tidak bertanya mengapa.</p>
      <p>Segala-galanya dalam bab ini datang daripada sebiji bola yang dibaling lurus ke atas pada ${f(M.VY0)} m/s. Sebaik sahaja ia meninggalkan tangan, satu-satunya perkara yang bertindak ke atasnya ialah graviti, jadi ia berada dalam <b>jatuh bebas</b>. Itu benar semasa naik dan juga semasa turun.</p>
      <p>Ia naik selama ${f(M.T / 2)} s, berhenti ${f(M.H)} m ke atas, dan mendarat ${f(M.T)} s selepas dilancarkan. Rajah berjalan pada separuh laju.</p>`,
    cam: { target: [-1.0, 2.7, 0], az: 22, el: 7, dist: 21 }, lit: 'ball', look: { strobe: 1, level: 1 },
    fig: "Bola dilempar lurus ke atas",
  },
  {
    kicker: '1.1', title: "Kedudukan", sub: "sesaran dan jarak",
    body: `
      <p class="lede"><b>Kedudukan</b> <i>y</i> ialah tempat bola berada, diukur dari satu asalan. Di sini asalan ialah titik lancaran, dan ke atas adalah positif.</p>
      <p><b>Sesaran</b> Δ<i>y</i> = <i>y</i><sub>f</sub> − <i>y</i><sub>0</sub> ialah perubahan bersih kedudukan. Ia ialah vektor: ia mempunyai magnitud dan arah (anak panah hitam di sebelah paksi).</p>
      <p><b>Jarak</b> ialah jumlah panjang lintasan. Ia ialah skalar dan tidak pernah negatif.</p>
      <table class="data">
        <tr><th></th><th>sesaran</th><th>jarak</th></tr>
        <tr><td>lancaran → puncak</td><td>+${f(M.H)} m</td><td>${f(M.H)} m</td></tr>
        <tr><td>lancaran → mendarat</td><td>0.00 m</td><td>${f(2 * M.H)} m</td></tr>
      </table>`,
    cam: { target: [-0.3, 2.9, 0], az: -16, el: 6, dist: 15 }, lit: 'staff', look: { disp: 1 },
    fig: "Paksi kedudukan",
  },
  {
    kicker: '1.2', title: "Halaju", sub: "dan laju, yang tidak sama",
    body: `
      <p class="lede"><b>Halaju</b> ${tex.inline(String.raw`v = \frac{\Delta y}{\Delta t}`)} ialah betapa cepat kedudukan berubah, dengan arah. <b>Laju</b> ialah magnitudnya, tanpa arah.</p>
      <p>Anak panah itu ialah halaju. Ia bermula pada +${f(M.VY0)} m/s, mengecil kepada sifar di puncak, kemudian membesar menghala ke bawah sehingga −${f(M.VY0)} m/s ketika mendarat. Laju semasa lancaran dan pendaratan adalah sama; halajunya tidak.</p>
      <p>Pembezaan yang sama terpakai pada purata sepanjang keseluruhan penerbangan:</p>
      <table class="data">
        <tr><td>halaju purata</td><td>${tex.inline(String.raw`\Delta y/\Delta t = 0 / ${f(M.T)} = 0\ \text{m/s}`)}</td></tr>
        <tr><td>laju purata</td><td>${tex.inline(String.raw`\text{distance}/\Delta t = ${f(2 * M.H)} / ${f(M.T)} = ${f(2 * M.H / M.T)}\ \text{m/s}`)}</td></tr>
      </table>`,
    cam: { target: [0.1, 3.0, 0.2], az: 24, el: 8, dist: 18 }, lit: 'vArrow', look: {},
    fig: "Halaju",
  },
  {
    kicker: '1.3', title: "Pecutan", sub: "kadar perubahan halaju",
    body: `
      <p class="lede"><b>Pecutan</b> ${tex.inline(String.raw`a = \frac{\Delta v}{\Delta t}`)}. Bagi bola ini ia ialah −${f(M.G)} m/s² sepanjang masa: semasa naik, di puncak, dan semasa turun. Anak panah merah tidak pernah berubah.</p>
      <p>Bola-bola samar ialah gambar strob, satu setiap ${f(tau, 1)} s. Semasa naik, jurangnya mengecil sebanyak <i>g</i>τ² = ${f(M.G * tau * tau)} m setiap kali. Semasa turun, imej-imej mendarat pada ketinggian yang betul-betul sama.</p>
      <p><b>Memecut atau memperlahan?</b> Bandingkan tanda. Apabila <i>v</i> dan <i>a</i> mempunyai tanda bertentangan, bola memperlahan (semasa naik). Apabila tandanya sama, ia memecut (semasa turun). Kedua-duanya ialah pecutan. Tiada “nyahpecutan” yang berasingan.</p>
      <p class="live" id="live-sign"></p>`,
    cam: { target: [0.1, 2.75, 0], az: -6, el: 5, dist: 15.5 }, lit: 'aArrow', look: { strobe: 1 },
    fig: "Strob, setiap " + tau.toFixed(1) + ' s',
  },
  {
    kicker: '1.4', title: "Graf gerakan", sub: "kecerunan dan luas",
    body: `
      <p class="lede">Ketiga-tiga graf memplot penerbangan yang sama. Graf kedudukan dilukis mengikut skala: ketinggiannya ialah ketinggian sebenar bola.</p>
      <ul class="rules">
        <li>kecerunan <i>x</i>–<i>t</i> = halaju</li>
        <li>kecerunan <i>v</i>–<i>t</i> = pecutan</li>
        <li>luas di bawah <i>v</i>–<i>t</i> = sesaran</li>
        <li>luas di bawah <i>a</i>–<i>t</i> = perubahan halaju</li>
      </ul>
      <p>Pecutan malar memberikan garis <i>a</i>–<i>t</i> yang mendatar, garis <i>v</i>–<i>t</i> yang lurus dan parabola bagi <i>x</i>–<i>t</i>. Setiap graf lebih rendah satu "kuasa" daripada graf di atasnya.</p>
      <p class="hintline">Klik satu graf untuk melihat kecerunan dan luasnya.</p>`,
    cam: { target: [-7.6, 3.0, -1.0], az: 0, el: 3, dist: 40 }, lit: 'boardX', look: { level: 1 },
    fig: "Kedudukan, halaju dan pecutan melawan masa",
  },
  {
    kicker: '1.5', title: "Persamaan kinematik", sub: "untuk pecutan malar sahaja",
    body: `
      <p class="lede">Lima kuantiti menerangkan gerakan ini: Δ<i>y</i>, <i>v</i><sub>0</sub>, <i>v</i>, <i>a</i>, <i>t</i>. Setiap persamaan tidak mengandungi satu kuantiti, jadi pilih persamaan yang tiada kuantiti yang anda tidak tahu dan tidak perlukan.</p>
      <table class="data eqs">
        <tr><th>persamaan</th><th>tidak mengandungi</th></tr>
        <tr><td>${tex.inline(String.raw`v = v_0 + at`)}</td><td>Δ<i>y</i></td></tr>
        <tr><td>${tex.inline(String.raw`\Delta y = v_0 t + \tfrac12 at^2`)}</td><td><i>v</i></td></tr>
        <tr><td>${tex.inline(String.raw`v^2 = v_0^2 + 2a\Delta y`)}</td><td><i>t</i></td></tr>
        <tr><td>${tex.inline(String.raw`\Delta y = \tfrac12(v_0 + v)t`)}</td><td><i>a</i></td></tr>
        <tr><td>${tex.inline(String.raw`\Delta y = vt - \tfrac12 at^2`)}</td><td><i>v</i><sub>0</sub></td></tr>
      </table>
      <p>Setinggi mana ia naik? Di puncak <i>v</i> = 0, dan <i>t</i> tidak diperlukan: 0 = ${f(M.VY0)}² + 2(−${f(M.G)})Δ<i>y</i>, jadi Δ<i>y</i> = ${f(M.H)} m.</p>`,
    cam: { target: [-3.2, 3.1, -0.4], az: 20, el: 15, dist: 34 }, lit: 'ball', look: { level: 1 },
    fig: "Satu penerbangan, lima kuantiti",
  },
  {
    kicker: '1.6', title: "Gerakan proyektil", sub: "dua gerakan serentak",
    body: `
      <p class="lede">Bola kedua dilontar pada masa yang sama dengan ${f(M.VY0)} m/s ke atas yang sama, ditambah ${f(M.VX)} m/s ke sisi.</p>
      <p>Ia kekal sama aras dengan bola pertama sepanjang masa dan mendarat pada saat yang sama. Gerakan mencancang ialah jatuh bebas, dan laju sisi tidak mengubahnya. Bayangnya di lantai bergerak dalam langkah sama ${f(M.VX * tau)} m: gerakan mengufuk adalah seragam.</p>
      <table class="data cols">
        <tr><th>mengufuk · seragam</th><th>mencancang · jatuh bebas</th></tr>
        <tr><td><i>v</i><sub>x</sub> = ${f(M.VX)} m/s</td><td><i>v</i><sub>0</sub> = ${f(M.VY0)} m/s, <i>v</i> = −${f(M.VY0)} m/s</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta x = v_x t = ${f(M.RANGE, 1)}\ \text{m}`)}</td><td><i>a</i> = −${f(M.G)} m/s², Δ<i>y</i> = 0</td></tr>
        <tr><td><i>t</i> = ${f(M.T)} s</td><td><i>t</i> = ${f(M.T)} s</td></tr>
      </table>
      <p>Di puncak, hanya bahagian mencancang <i>v</i><sub>y</sub> ialah sifar. Bola masih bergerak ke sisi pada ${f(M.VX)} m/s.</p>`,
    cam: { target: [4.6, 2.7, 0.6], az: -16, el: 13, dist: 33 }, lit: 'projV', look: { proj: 1, comp: 1 },
    fig: "Ketinggian sama, setiap saat",
  },
  {
    kicker: '1.7', title: "Kerangka rujukan", sub: "halaju bergantung pada pemerhati",
    body: `
      <p class="lede">Setiap halaju diukur relatif kepada sesuatu. Hujan jatuh ${f(M.RAIN.vr, 1)} m/s tegak ke bawah relatif kepada jalan; dari kereta yang bergerak ${f(M.RAIN.vc, 1)} m/s, ia condong pada ${f(M.vlen(M.V_RC))} m/s.</p>
      <p>Tulis <i>v</i><sub>AB</sub> untuk "A relatif kepada B" (R hujan, C kereta, G tanah). Halaju berangkai, huruf dalam sepadan:</p>
      <div class="eq">${tex(String.raw`v_\text{AC} = v_\text{AB} + v_\text{BC}`)}</div>
      <p>Jadi <i>v</i><sub>RC</sub> = <i>v</i><sub>RG</sub> + <i>v</i><sub>GC</sub>, ditambah hujung ke pangkal. Menukar huruf membalikkan anak panah: dari kereta, jalan bergerak ke belakang, <i>v</i><sub>GC</sub> = −<i>v</i><sub>CG</sub>. Kedua-dua bahagian berserenjang, jadi ${tex.inline(String.raw`|v_\text{RC}| = \sqrt{${f(M.RAIN.vc, 1)}^2 + ${f(M.RAIN.vr, 1)}^2} = ${f(M.vlen(M.V_RC))}\ \text{m/s}`)}, pada ${tex.inline(String.raw`\tan\theta = \frac{${f(M.RAIN.vc, 1)}}{${f(M.RAIN.vr, 1)}}`)}, θ = ${f(M.RAIN_ANGLE, 1)}° dari garis tegak. Kereta lebih laju, lebih condong:</p>
      <div class="charts">${kchart(KR.rain, { xlabel: "laju kereta (m/s)", ylabel: "condong θ daripada garis tegak (°)", label: "Kecondongan hujan, dilihat dari kereta, melawan laju kereta",
        series: [{ pts: samples(60, 0, 30, M.rainAngleAt) }], marks: [[M.RAIN.vc, M.RAIN_ANGLE, `${f(M.RAIN_ANGLE, 1)}°`, 8, 16]] })}</div>
      <p class="hintline">Dilukis 1:1. Anak panah ${(RAIN_V * 100).toFixed(0)} cm setiap m/s. ¼ laju. Klik segi tiga untuk melihat sudut.</p>`,
    cam: { target: [ST.rain + 11, 2.3, 0], az: -8, el: 10, dist: 60 }, lit: 'rainSum', look: {}, scene: 'rain',
    fig: "Hujan yang sama, dua kerangka",
  },
  {
    kicker: '1.8', title: "Menyeberangi sungai", sub: "dua halaju, ditambah hujung ke pangkal",
    body: `
      <p class="lede">Halaju bot relatif kepada tebing ialah halajunya melalui air ditambah halaju air relatif kepada tebing:</p>
      <div class="eq">${tex(String.raw`v_\text{BS} = v_\text{BW} + v_\text{WS}`)}</div>
      <p>Kedua-dua bot bergerak ${f(M.RIVER.vb, 1)} m/s melalui air yang mengalir pada ${f(M.RIVER.vw, 1)} m/s, merentasi ${M.RIVER.w} m.</p>
      <table class="data">
        <tr><th>m/s, s, m</th><th>dihalakan lurus melintang</th><th>dihalakan ${deg(M.AIM_UP)}° ke hulu</th></tr>
        <tr><td>laju</td><td>${tex.inline(String.raw`\sqrt{${f(M.RIVER.vb, 1)}^2 + ${f(M.RIVER.vw, 1)}^2} = ${f(M.vlen(M.vBS(0)))}`)}</td><td>${tex.inline(String.raw`\sqrt{${f(M.RIVER.vb, 1)}^2 - ${f(M.RIVER.vw, 1)}^2} = ${f(M.vlen(M.vBS(M.AIM_UP)))}`)}</td></tr>
        <tr><td>masa</td><td>${tex.inline(String.raw`${M.RIVER.w}/${f(M.RIVER.vb, 1)} = ${f(M.crossTime(0), 1)}\ \text{s}`)}</td><td>${tex.inline(String.raw`${M.RIVER.w}/${f(M.vBS(M.AIM_UP)[1], 1)} = ${f(M.crossTime(M.AIM_UP), 1)}\ \text{s}`)}</td></tr>
        <tr><td>hanyut</td><td>${tex.inline(String.raw`${f(M.RIVER.vw, 1)} \times ${f(M.crossTime(0), 1)} = ${f(M.drift(0), 1)}\ \text{m}`)}</td><td>0 m</td></tr>
      </table>
      <p>Hanya bahagian melintang yang membawa bot ke seberang, jadi lurus melintang adalah paling cepat; arus hanya membawanya ke hilir. Untuk mendarat bertentangan, pusing ke hulu sehingga ${tex.inline(String.raw`\sin\theta = \frac{${f(M.RIVER.vw, 1)}}{${f(M.RIVER.vb, 1)}}`)}.</p>
      <div class="charts">${kchart(KR.map, { xlabel: "hilir sungai (m)", ylabel: "seberang (m)", label: "Lintasan kedua-dua bot dilihat dari atas",
        live: CUR('boatA') + CUR('boatB'), series: [{ pts: [[0, 0], [M.drift(0), M.RIVER.w]], tag: [8.6, 12.5, "lurus ke seberang"] }, { pts: [[0, 0], [0, M.RIVER.w]], tag: [0.3, 3, 'upstream'] }] })}</div>
      <p class="hintline">Dilukis 1 m = ${(RIV.s * 100).toFixed(0)} cm. Anak panah ${(RIV.v * 100).toFixed(0)} cm setiap m/s. Ditunjukkan pada laju ${M.RIVER.rate}×.</p>`,
    cam: { target: [ST.river - 1.7, 0, 0.3], az: -4, el: 44, dist: 40 }, lit: 'boatA', look: {}, scene: 'river',
    fig: "Dihalakan ke satu arah, dibawa ke arah lain",
  },
  {
    kicker: "1.9 · AP Physics C", title: "Kinematik kalkulus", sub: "apabila pecutan berubah",
    body: `
      <p class="lede">Persamaan dalam 1.5 memerlukan <i>a</i> malar. <i>a</i> kereta ini = ${f(M.PULL.a0, 1)} − ${f(M.PULL.k, 1)}<i>t</i> m/s² susut kepada sifar pada <i>t</i><sub>1</sub> = ${f(M.T1)} s, jadi kita mengamir. Ia bermula dari rehat di garisan: <i>v</i><sub>0</sub> = 0, <i>x</i><sub>0</sub> = 0.</p>
      <div class="eq">${tex(String.raw`v = v_0 + \int a\,dt = ${f(M.PULL.a0, 1)}t - ${f(M.PULL.k / 2)}t^2 \quad\rightarrow\quad ${f(M.V1, 1)}\ \text{m/s}`)}</div>
      <div class="eq">${tex(String.raw`x = x_0 + \int v\,dt = ${f(M.PULL.a0 / 2, 1)}t^2 - ${f(M.PULL.k / 6)}t^3 \quad\rightarrow\quad ${f(M.X1, 1)}\ \text{m}`)}</div>
      <div class="charts">
        ${kchart(KR.pa, { xlabel: "t (s)", ylabel: "a (m/s²) · luas = Δv", label: "Pecutan melawan masa, luas berlorek", live: AREA('pa') + CUR('pa'), series: [{ pts: samples(100, 0, 5, M.pa) }] })}
        ${kchart(KR.pv, { xlabel: "t (s)", ylabel: "v (m/s) · luas = Δx, kecerunan = a", label: "Halaju melawan masa, luas berlorek", live: AREA('pv') + TAN('pv') + CUR('pv'), series: [{ pts: samples(100, 0, 5, M.pv) }] })}
        ${kchart(KR.px, { xlabel: "t (s)", ylabel: "x (m) · kecerunan = v", label: "Kedudukan melawan masa beserta tangennya", live: TAN('px') + CUR('px'), series: [{ pts: samples(100, 0, 5, M.px) }] })}
      </div>
      <p class="hintline">Berlorek = kamiran, merah = terbitan. 1 m dilukis sebagai ${(PULLS.s * 100).toFixed(0)} cm.</p>`,
    cam: { target: [ST.pull + 4.4, 0.3, 0], az: -8, el: 24, dist: 22 }, lit: 'pull', look: {}, scene: 'pull',
    fig: "a = " + M.PULL.a0.toFixed(1) + ' − ' + M.PULL.k.toFixed(1) + 't',
  },
  {
    kicker: "1.10 · AP Physics C", title: "Gerakan daripada x(t)", sub: "menerbit ke bawah, mengamir ke atas",
    body: `
      <p class="lede">Diberi <i>x</i>(<i>t</i>), bezakan. Bagi <i>x</i> = <i>t</i>³ − 3<i>t</i>:</p>
      <div class="eq">${tex(String.raw`v = 3t^2 - 3 \qquad a = 6t`)}</div>
      <p>Ia bermula ke kiri pada ${f(-M.cv(0))} m/s dan berpatah balik pada <i>t</i> = ${f(M.T_TURN)} s, <i>x</i> = ${f(M.cx(M.T_TURN))} m. Dalam 2 s: sesaran ${f(M.cx(2))} m, jarak ${f(M.cdist(2))} m.</p>
      <p><b>Untuk kembali</b> memerlukan syarat awal: daripada <i>a</i> = 6<i>t</i>, <i>v</i> = 3<i>t</i>² + <i>C</i><sub>1</sub> dan <i>x</i> = <i>t</i>³ + <i>C</i><sub>1</sub><i>t</i> + <i>C</i><sub>2</sub>; <i>v</i>(0) = −3 dan <i>x</i>(0) = 0 memberikan <i>C</i><sub>1</sub> = −3, <i>C</i><sub>2</sub> = 0.</p>
      <div class="charts">
        ${kchart(KR.cx, { xlabel: "t (s)", ylabel: "x (m) · kecerunan = v", label: "Kedudukan melawan masa", live: TAN('cx') + CUR('cx'), series: [{ pts: samples(100, 0, 2, M.cx) }] })}
        ${kchart(KR.cv, { xlabel: "t (s)", ylabel: "v (m/s) · luas = Δx", label: "Halaju melawan masa, luas bertanda berlorek", live: AREA('cv') + CUR('cv'), series: [{ pts: samples(100, 0, 2, M.cv) }] })}
        ${kchart(KR.ca, { xlabel: "t (s)", ylabel: "a (m/s²) · luas = Δv", label: "Pecutan melawan masa, luas berlorek", live: AREA('ca') + CUR('ca'), series: [{ pts: samples(100, 0, 2, M.ca) }] })}
      </div>
      <p class="hintline">Setiap 0.2 s; perjalanan pulang dilukis di hadapan.</p>`,
    cam: { target: [ST.cube + 0.25, 0.25, 0], az: -6, el: 28, dist: 19.5 }, lit: 'bead', look: {}, scene: 'cube',
    fig: "x = t³ − 3t",
  },
];

// ---------- click a concept: what it breaks into ----------
const sign = v => v > 1e-9 ? '+' : v < -1e-9 ? '−' : '';
export const PLATES = {
  ball: { text: `Bola dalam jatuh bebas. Tiada apa menolaknya ke atas selepas dilancarkan; ia naik kerana masih bergerak ke atas, dan graviti mengubah halaju itu sebanyak ${M.G.toFixed(2)} m/s setiap saat.`,
    facts: t => [['time', `${t.toFixed(2)} s`], ["kedudukan y", `${M.y(t).toFixed(2)} m`], ["halaju v", `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ["pecutan a", `−${M.G.toFixed(2)} m/s²`]] },
  staff: { text: `Garis tegak ialah paksi kedudukan. Sifarnya ialah titik pelancaran. Tanda pendek berada pada ketinggian bola; anak panah hitam ialah sesaran dari sifar, dan ia kembali kepada sifar apabila bola mendarat, walaupun bola telah bergerak sejauh ${(2 * M.H).toFixed(2)} m.`,
    facts: t => [["kedudukan y", `${M.y(t).toFixed(2)} m`], ['displacement', `${sign(M.y(t))}${Math.abs(M.y(t)).toFixed(2)} m`], ["jarak setakat ini", `${M.distance(t).toFixed(2)} m`]] },
  vArrow: { text: `Panjang anak panah ialah laju dan arahnya ialah tanda halaju. Ia dilukis pada skala tetap, jadi dua kali lebih laju bermakna dua kali lebih panjang.`,
    facts: t => [['velocity', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ['speed', `${Math.abs(M.vy(t)).toFixed(2)} m/s`], ['direction', M.vy(t) > 1e-9 ? 'up' : M.vy(t) < -1e-9 ? 'down' : "tiada, seketika"]] },
  aArrow: { text: `Pecutan sama pada setiap saat, jadi anak panah ini tidak pernah berubah. Sama ada bola bertambah laju atau perlahan bergantung pada tanda halaju berbanding pecutan ini.`,
    facts: t => [['acceleration', `−${M.G.toFixed(2)} m/s²`], ['velocity', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ["jadi bola itu", M.vy(t) > 1e-9 ? "menyahpecut" : M.vy(t) < -1e-9 ? "memecut" : "di titik tertinggi"]] },
  boardX: { text: `Garis merah ialah tangen pada saat ini. Kecerunannya (tinggi per larian) ialah halaju: curam semasa pelancaran, mendatar di puncak, curam ke arah sebaliknya semasa mendarat.`,
    facts: t => [["kecerunan = v", `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`]] },
  boardV: { text: `Garis lurus, jadi kecerunan (pecutan) adalah malar. Luas berlorek antara garis dan sifar ialah sesaran setakat ini. Luas di bawah sifar dikira negatif, jadi semasa mendarat kedua-dua separuh saling membatalkan.`,
    facts: t => [["kecerunan = a", `−${M.G.toFixed(2)} m/s²`], ["luas = Δy", `${sign(M.areaUnderV(t))}${Math.abs(M.areaUnderV(t)).toFixed(2)} m`]] },
  boardA: { text: `Garis mendatar: pecutan malar. Luas berlorek ialah perubahan halaju setakat ini, a·t.`,
    facts: t => [["luas = Δv", `${t > 0 ? '−' : ''}${(M.G * t).toFixed(2)} m/s`], ["v = v₀ + Δv", `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`]] },
  proj: { text: `Dua gerakan bebas serentak: seragam ke sisi, jatuh bebas ke atas dan ke bawah. Setiap satu ialah masalah satu dimensi dengan persamaannya sendiri. Keduanya hanya berkongsi masa.`,
    facts: t => [['x', `${M.x(t).toFixed(2)} m`], ['y', `${M.y(t).toFixed(2)} m`], ['time', `${t.toFixed(2)} s`]] },
  projV: { text: `Anak panah halaju terurai kepada bahagian mengufuk yang tidak pernah berubah dan bahagian mencancang yang berkelakuan tepat seperti halaju bola pertama. Tambahkan hujung ke pangkal dan anda mendapat semula anak panah itu.`,
    facts: t => [['vₓ', `${M.VX.toFixed(2)} m/s`], ['v_y', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ["laju √(vₓ² + v_y²)", `${Math.hypot(M.VX, M.vy(t)).toFixed(2)} m/s`]] },
  shadow: { text: `Cahaya dari tepat di atas meratakan gerakan ke lantai. Yang tinggal ialah gerakan mengufuk: langkah sama dalam masa sama, kerana tiada apa bertindak ke sisi.`,
    facts: t => [["Δx setakat ini", `${M.x(t).toFixed(2)} m`], ["langkah setiap " + M.STROBE.toFixed(1) + ' s', `${(M.VX * M.STROBE).toFixed(2)} m`]] },
  rainRoad: { text: `Dari jalan, setiap titisan jatuh tegak ke bawah pada ${M.RAIN.vr.toFixed(1)} m/s dan kereta memandu di bawahnya pada ${M.RAIN.vc.toFixed(1)} m/s. Tiada apa yang condong di sini.`,
    facts: () => [["kereta, v_CG", `${M.RAIN.vc.toFixed(2)} m/s ke hadapan`], ["hujan, v_RG", `${M.RAIN.vr.toFixed(2)} m/s ke bawah`], ["lintasan titisan hujan", 'vertical']] },
  rainCar: { text: `Dari kereta, kereta itu pegun. Jalan mengalir ke belakang pada ${M.RAIN.vc.toFixed(1)} m/s, dan setiap titisan mengekalkan gerakan ke bawah sambil bergerak ke belakang bersama jalan, jadi jejaknya condong.`,
    facts: () => [["hujan, v_RC", `${M.vlen(M.V_RC).toFixed(2)} m/s`], ["condong daripada garis tegak", `${M.RAIN_ANGLE.toFixed(1)}°`], ["jalan, v_GC", `${M.RAIN.vc.toFixed(2)} m/s ke belakang`], ['car', "0 m/s"]] },
  rainSum: { text: `Hujung ke pangkal: mulakan dengan halaju hujan terhadap tanah, kemudian tambah halaju tanah relatif kepada kereta. Anak panah dari pangkal pertama ke hujung terakhir ialah hujan seperti dilihat dari kereta.`,
    facts: () => [["komponen ke depan", `${M.V_RC[0].toFixed(2).replace('-', '−')} m/s`], ["komponen ke atas", `${M.V_RC[1].toFixed(2).replace('-', '−')} m/s`], ['|v_RC|', `${M.vlen(M.V_RC).toFixed(2)} m/s`], ["tan θ = 10.0 / 7.0", `θ = ${M.RAIN_ANGLE.toFixed(1)}°`]] },
  river: { text: `Air bergerak pada ${M.RIVER.vw.toFixed(1)} m/s relatif kepada tebing. Apa-apa yang terapung, seperti daun ini atau sebuah bot, dibawa pada laju itu di atas gerakannya sendiri melalui air.`,
    facts: (t, s) => [["arus air, v_WS", `${M.RIVER.vw.toFixed(2)} m/s ke hilir`], ['width', `${M.RIVER.w} m`], ['time', `${s.river.t.toFixed(1)} s`]] },
  boatA: { text: `Dihalakan lurus melintang, ia sampai ke seberang dalam w/v_b = ${M.crossTime(0).toFixed(1)} s, yang paling cepat, tetapi arus membawanya ${M.drift(0).toFixed(1)} m ke hilir. Bot menghala ke satu arah dan bergerak ke arah lain.`,
    facts: (t, s) => boatFacts(0, s.river.t) },
  boatB: { text: `Dipusing ${deg(M.AIM_UP)}° ke hulu, bahagian hulunya (${M.RIVER.vb.toFixed(1)} sin θ = ${M.RIVER.vw.toFixed(1)} m/s) membatalkan arus. Ia mendarat lurus melintang, tetapi hanya ${M.vBS(M.AIM_UP)[1].toFixed(1)} m/s yang tinggal untuk merentas, jadi ia mengambil masa ${M.crossTime(M.AIM_UP).toFixed(1)} s.`,
    facts: (t, s) => boatFacts(M.AIM_UP, s.river.t) },
  pull: { text: `Pecutannya tidak malar, jadi persamaan kinematik dalam 1.5 tidak terpakai. Halajunya ialah luas di bawah a–t setakat ini, dan kedudukannya luas di bawah v–t. Jurang antara garis bentuk terus membesar, tetapi semakin kurang setiap kali, sehingga sama apabila a = 0.`,
    facts: (t, s) => { const u = s.pull.t; return [['time', `${u.toFixed(2)} s`], ["x = ∫v dt", `${M.px(u).toFixed(2)} m`], ["v = ∫a dt", `${M.pv(u).toFixed(2)} m/s`], ['a', `${M.pa(u).toFixed(2)} m/s²`]]; } },
  pullA: { text: `a = ${M.PULL.a0.toFixed(1)} − ${M.PULL.k.toFixed(1)}t: kecerunan graf v–t, menurun dengan sekata kepada sifar pada t₁ = ${M.T1.toFixed(2)} s. Kadar perubahannya, da/dt = −${M.PULL.k.toFixed(1)} m/s³, dipanggil sentakan.`,
    facts: (t, s) => { const u = s.pull.t; return [["a = dv/dt", `${M.pa(u).toFixed(2)} m/s²`], ['da/dt', u < M.T1 ? `−${M.PULL.k.toFixed(2)} m/s³` : '0'], ["luas setakat ini = v", `${M.pv(u).toFixed(2)} m/s`]]; } },
  bead: { text: `x = t³ − 3t. Bezakan sekali untuk halaju, dua kali untuk pecutan. Pada titik patah balik, v = 0 tetapi a = ${M.ca(M.T_TURN).toFixed(1)} m/s²: halaju sifar tidak bermaksud pecutan sifar.`,
    facts: (t, s) => { const u = s.cube.t, v = M.cv(u), a = M.ca(u); return [['time', `${u.toFixed(2)} s`], ['x', `${f(M.cx(u))} m`], ["v = 3t² − 3", `${f(v)} m/s`], ["a = 6t", `${f(a)} m/s²`], ["jadi ia", Math.abs(v) < 0.02 ? "berpatah balik" : v * a > 0 ? "memecut" : a === 0 ? "a = 0, seketika" : "menyahpecut"]]; } },
  cubeLine: { text: `Anak panah hitam ialah sesaran dari permulaan. Zarah bergerak 2 m ke kiri kemudian 4 m ke kanan: sesaran pada 2 s ialah +2 m, tetapi jarak yang dilalui ialah 6 m.`,
    facts: (t, s) => { const u = s.cube.t; return [["kedudukan x", `${f(M.cx(u))} m`], ['displacement', `${f(M.cx(u))} m`], ["jarak setakat ini", `${M.cdist(u).toFixed(2)} m`]]; } },
};
function boatFacts(phi, t) {
  const tt = Math.min(t, M.crossTime(phi)), [dx, dy] = M.boatPos(phi, t);
  return [['time', `${tt.toFixed(1)} s`], ['across', `${dy.toFixed(1)} daripada ${M.RIVER.w} m`], ['downstream', `${Math.abs(dx) < 0.05 ? '0.0' : dx.toFixed(1)} m`], ["laju |v_BS|", `${M.vlen(M.vBS(phi)).toFixed(2)} m/s`], ['lands', `${M.crossTime(phi).toFixed(1)} s, ${Math.abs(M.drift(phi)) < 0.05 ? '0.0' : M.drift(phi).toFixed(1)} m ke bawah`]];
}

