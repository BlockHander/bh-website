// Chapter 6 of Statics, page by page: internal forces (internal loadings at a section, shear and bending-moment
// equations and diagrams, the relations between load, shear and moment, the cantilever, and cables). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const PB = M.PB, UB = M.UB, CB = M.CB, CL = M.CBL;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -6, el: o.el ?? 6, dist: o.dist ?? 18 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Daya dalaman", sub: "apa yang memegang rasuk bersama di dalam",
    body: `
      <p class="lede">Tindak balas penyokong mengekalkan rasuk di tempatnya. Untuk mereka bentuknya, kita perlu tahu apa yang dilakukan oleh setiap bahagian rasuk kepada bahagian berikutnya: <b>pembebanan dalaman</b>.</p>
      <p>Potong rasuk pada mana-mana keratan. Setiap tembereng ialah jasad dalam keseimbangan, jadi muka potongan mesti menanggung apa sahaja yang mengimbanginya: <b>daya normal</b> <i>N</i> sepanjang rasuk, <b>daya ricih</b> <i>V</i> melintanginya, dan <b>momen lentur</b> <i>M</i>. Pada muka yang satu lagi, ia sama dan bertentangan (hukum ketiga Newton).</p>
      <p>Ini ialah rasuk bab 4: ${PB.P} kN pada ${PB.a} m, jadi <i>A</i><sub>y</sub> = ${f(PB.Ay, 0)} kN dan <i>B</i><sub>y</sub> = ${f(PB.By, 0)} kN. Potong pada <i>x</i> di sebelah kiri beban, dan tembereng kiri memberikan</p>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ 8 - V = 0, \qquad \Sigma M_\text{cut} = 0:\ M - 8x = 0`)}</div>
      <p>Tiada beban mengufuk, jadi <i>N</i> = 0. <b>Sistem tanda</b> yang lazim: pada muka kanan tembereng kiri, <i>V</i> positif menuju ke bawah dan <i>M</i> positif berputar lawan arah jam. Momen positif melendutkan rasuk ke bawah, memampatkan bahagian atas dan meregangkan bahagian bawahnya.</p>`,
    cam: cam('cut', 1.6, { dist: 19 }), lit: 'cut', scene: 'cut', look: {},
    fig: "Rasuk dipotong pada keratan yang bergerak",
  },
  {
    kicker: '6.1', title: "Gambar rajah daya ricih dan momen", sub: "V(x) dan M(x), dilukis",
    body: `
      <p class="lede">Ulangi potongan pada setiap <i>x</i> dan plotkan jawapannya. <b>Gambar rajah daya ricih</b> dan <b>gambar rajah momen</b> menunjukkan sekali pandang di mana rasuk bekerja paling kuat.</p>
      ${tbl(['region', "<i>V</i> (kN)", "<i>M</i> (kN·m)"], [["0 < <i>x</i> < 2 m", f(PB.Ay, 0), `${f(PB.Ay, 0)}<i>x</i>`], ["2 < <i>x</i> < 6 m", f(PB.Ay - PB.P, 0), `${f(PB.Ay, 0)}<i>x</i> − ${PB.P}(<i>x</i> − ${PB.a}) = 24 − 4<i>x</i>`]])}
      <p>Beban titik menyebabkan daya ricih <b>melonjak</b> sebanyak beban itu: daripada +${f(PB.Ay, 0)} kepada ${f(PB.Ay - PB.P, 0)} kN. Momen naik dalam garis lurus ke puncaknya, ${f(PB.Mmax, 0)} kN·m, tepat di bawah beban, dan jatuh semula ke sifar pada penggelek.</p>
      <p>Puncak berada di tempat daya ricih bertukar tanda. Itu bukan kebetulan; halaman seterusnya menunjukkan sebabnya.</p>`,
    cam: cam('diagram', 2.4, { dist: 23 }), lit: 'diagram', scene: 'diagram', look: {},
    fig: "Rasuk di atas gambar rajah V dan M-nya",
  },
  {
    kicker: '6.2', title: "Beban, daya ricih dan momen", sub: "setiap gambar rajah ialah kecerunan yang seterusnya",
    body: `
      <p class="lede">Seimbangkan hirisan nipis d<i>x</i> rasuk di bawah beban teragih <i>w</i> (positif ke bawah) dan dua hubungan terhasil:</p>
      <div class="eq">${tex(String.raw`\frac{dV}{dx} = -w(x), \qquad \frac{dM}{dx} = V(x)`)}</div>
      <p>Kecerunan gambar rajah daya ricih ialah tolak beban; kecerunan gambar rajah momen ialah daya ricih. Dikamirkan: perubahan <i>M</i> antara dua titik ialah luas di bawah gambar rajah <i>V</i> antara kedua-duanya.</p>
      <p>Beban ${UB.w} kN/m pada rasuk ${UB.L} m: setiap penyokong menanggung ${f(UB.R, 0)} kN, dan</p>
      <div class="eq">${tex(String.raw`V = 12 - 4x, \qquad M = 12x - 2x^2`)}</div>
      <p>Daya ricih jatuh dalam garis lurus dan melalui sifar di tengah rentang, jadi di situ kecerunan momen ialah sifar: puncaknya, <i>wL</i>²/8 = ${f(UB.Mmax, 0)} kN·m. Semak dengan luas: segi tiga <i>V</i> dari 0 hingga 3 m ialah ½(12)(3) = 18. Beban seragam menghasilkan gambar rajah momen parabola.</p>`,
    cam: cam('udl', 2.4, { dist: 23 }), lit: 'udl', scene: 'udl', look: {},
    fig: "Rasuk dengan beban seragam dan gambar rajahnya",
  },
  {
    kicker: '6.3', title: "Julur", sub: "melengkung ke atas, dan hujung tetap",
    body: `
      <p class="lede"><b>Julur</b> hanya dipegang pada satu hujung, oleh penyokong tetap (4.1). Papan anjal kolam, balkoni dan sayap kapal terbang ialah julur.</p>
      <p>Potong julur ${CB.L} m ini pada <i>x</i> dan simpan tembereng <i>kanan</i>: maka tindak balas dinding tidak terlibat. Hanya beban hujung ${CB.P} kN yang bertindak padanya:</p>
      <div class="eq">${tex(String.raw`V = 5\ \text{kN}, \qquad M = -5(3 - x)\ \text{kN}\cdot\text{m}`)}</div>
      <p>Momen negatif sepanjangnya: rasuk <b>melengkung ke atas</b> (hogging), meregangkan bahagian atasnya. Ia terbesar pada dinding, ${f(-CB.MA, 0)} kN·m, iaitu tepat momen yang mesti dibekalkan oleh dinding, dan sifar pada hujung bebas.</p>
      <p>Itulah sebabnya julur paling dalam pada pangkalnya, dan sebabnya sayap paling tebal di tempat ia bertemu badan.</p>`,
    cam: cam('cantilever', 2.4, { dist: 22 }), lit: 'cantilever', scene: 'cantilever', look: {},
    fig: "Julur dan gambar rajahnya",
  },
  {
    kicker: '6.4', title: "Kabel", sub: "hanya tegangan, jadi bentuknya menanggung beban",
    body: `
      <p class="lede">Kabel tidak dapat menanggung daya ricih atau momen. Ia mengambil apa sahaja bentuk yang membolehkan tegangan tulen mengimbangi beban. Di bawah beban yang tersebar sekata sepanjang rentang, bentuk itu ialah <b>parabola</b>.</p>
      <p>Potong kabel pada titik terendahnya: tegangan di situ mengufuk, <i>T</i><sub>0</sub>. Momen pada menara bagi separuh rentang memberikan</p>
      <div class="eq">${tex(String.raw`T_0 = \frac{wL^2}{8h}`)}</div>
      <p>Bahagian mengufuk tegangan adalah sama sepanjang kabel; bahagian mencancang bertambah ke arah menara, di mana ia menanggung separuh dek setiap satu.</p>
      ${tbl(['', 'value'], [["rentang <i>L</i>, lendutan <i>h</i>", `${CL.L} m, ${CL.h} m`], ["beban dek <i>w</i>", `${CL.w} kN/m`], ["<i>T</i><sub>0</sub> = 20(60²)/(8·6)", `${f(CL.T0, 0)} kN`], ["mencancang pada setiap menara, <i>wL</i>/2", `${f(CL.V, 0)} kN`], ["<i>T</i><sub>max</sub> = √(1500² + 600²)", `${f(CL.Tmax)} kN`]])}
      <p>Separuhkan lendutan dan tarikan mengufuk menjadi dua kali ganda: kabel yang ditarik hampir lurus memerlukan tegangan yang sangat besar, seperti yang ditunjukkan oleh gelang dalam bab 2.</p>`,
    cam: cam('cable', 2.4, { dist: 19 }), lit: 'cable', scene: 'cable', look: {},
    fig: "Kabel gantung yang menanggung dek",
  },
];

export const PLATES = {
  cut: { text: "Dua tembereng dan daya ricih serta momen pada muka potongannya: sama dan bertentangan.",
    facts: s => { const x = M.cutX(M.T(s, 'cut'), M.RUN.cut, PB.L), v = M.pointVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`]]; } },
  diagram: { text: "Daya ricih melonjak pada beban titik; momen memuncak di situ.",
    facts: s => { const x = M.cutX(M.T(s, 'diagram'), M.RUN.diagram, PB.L, 0.02), v = M.pointVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`], ["<i>M</i> terbesar", `${f(PB.Mmax, 0)} kN·m`]]; } },
  udl: { text: "Garis daya ricih lurus dan momen parabola, memuncak di tempat daya ricih ialah sifar.",
    facts: s => { const x = M.cutX(M.T(s, 'udl'), M.RUN.udl, UB.L, 0.02), v = M.udlVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`], ["<i>M</i> terbesar", `${f(UB.Mmax, 0)} kN·m`]]; } },
  cantilever: { text: "Daya ricih malar; momen yang bertambah dari hujung ke dinding.",
    facts: s => { const x = M.cutX(M.T(s, 'cantilever'), M.RUN.cantilever, CB.L, 0.02), v = M.cantVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`]]; } },
  cable: { text: "Kabel utama, penggantung dan dek. Tarikan mengufuk sama di mana-mana sepanjang kabel.",
    facts: () => [["<i>T</i><sub>0</sub>", `${f(CL.T0, 0)} kN`], ["<i>T</i><sub>max</sub>", `${f(CL.Tmax)} kN`], ["sudut pada menara", `${f(CL.ang)}°`]] },
};
