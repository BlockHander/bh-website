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
    kicker: "Bab 6", title: "Gaya dalam", sub: "apa yang menyatukan balok dari dalam",
    body: `
      <p class="lede">Reaksi tumpuan menjaga balok tetap di tempat. Untuk merancangnya, kita perlu tahu apa yang dilakukan tiap bagian balok pada bagian berikutnya: <b>pembebanan dalam</b>.</p>
      <p>Potong balok pada penampang mana pun. Setiap segmen adalah benda dalam kesetimbangan, sehingga muka potongan harus menanggung apa pun yang menyeimbangkannya: <b>gaya normal</b> <i>N</i> sepanjang balok, <b>gaya geser</b> <i>V</i> melintangnya, dan <b>momen lentur</b> <i>M</i>. Pada muka lainnya besarnya sama dan berlawanan arah (hukum ketiga Newton).</p>
      <p>Ini balok dari bab 4: ${PB.P} kN pada ${PB.a} m, jadi <i>A</i><sub>y</sub> = ${f(PB.Ay, 0)} kN dan <i>B</i><sub>y</sub> = ${f(PB.By, 0)} kN. Potong pada <i>x</i> di kiri beban, dan segmen kiri memberikan</p>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ 8 - V = 0, \qquad \Sigma M_\text{cut} = 0:\ M - 8x = 0`)}</div>
      <p>Tidak ada beban horizontal, jadi <i>N</i> = 0. <b>Konvensi tanda</b> yang lazim: pada muka kanan segmen kiri, <i>V</i> positif mengarah ke bawah dan <i>M</i> positif berputar berlawanan arah jarum jam. Momen positif melenturkan balok ke bawah (melengkung cekung ke atas), menekan sisi atasnya dan menarik sisi bawahnya.</p>`,
    cam: cam('cut', 1.6, { dist: 19 }), lit: 'cut', scene: 'cut', look: {},
    fig: "Balok yang dipotong pada penampang yang bergerak",
  },
  {
    kicker: '6.1', title: "Diagram gaya geser dan momen", sub: "V(x) dan M(x), digambar",
    body: `
      <p class="lede">Ulangi pemotongan pada setiap <i>x</i> dan gambarkan jawabannya. <b>Diagram gaya geser</b> dan <b>diagram momen</b> memperlihatkan sekilas di mana balok bekerja paling berat.</p>
      ${tbl(['region', "<i>V</i> (kN)", "<i>M</i> (kN·m)"], [["0 < <i>x</i> < 2 m", f(PB.Ay, 0), `${f(PB.Ay, 0)}<i>x</i>`], ["2 < <i>x</i> < 6 m", f(PB.Ay - PB.P, 0), `${f(PB.Ay, 0)}<i>x</i> − ${PB.P}(<i>x</i> − ${PB.a}) = 24 − 4<i>x</i>`]])}
      <p>Beban titik membuat gaya geser <b>melompat</b> sebesar beban itu: dari +${f(PB.Ay, 0)} ke ${f(PB.Ay - PB.P, 0)} kN. Momen naik dalam garis lurus ke puncaknya, ${f(PB.Mmax, 0)} kN·m, tepat di bawah beban, dan turun kembali ke nol di rol.</p>
      <p>Puncaknya berada di tempat gaya geser berganti tanda. Itu bukan kebetulan; halaman berikutnya menunjukkan alasannya.</p>`,
    cam: cam('diagram', 2.4, { dist: 23 }), lit: 'diagram', scene: 'diagram', look: {},
    fig: "Balok di atas diagram V dan M-nya",
  },
  {
    kicker: '6.2', title: "Beban, gaya geser, dan momen", sub: "setiap diagram adalah kemiringan diagram berikutnya",
    body: `
      <p class="lede">Setimbangkan irisan tipis d<i>x</i> dari balok di bawah beban terdistribusi <i>w</i> (ke bawah positif) dan dua hubungan muncul:</p>
      <div class="eq">${tex(String.raw`\frac{dV}{dx} = -w(x), \qquad \frac{dM}{dx} = V(x)`)}</div>
      <p>Kemiringan diagram gaya geser adalah negatif dari beban; kemiringan diagram momen adalah gaya geser. Diintegralkan: perubahan <i>M</i> antara dua titik adalah luas di bawah diagram <i>V</i> di antara keduanya.</p>
      <p>Beban ${UB.w} kN/m pada balok ${UB.L} m: tiap tumpuan menanggung ${f(UB.R, 0)} kN, dan</p>
      <div class="eq">${tex(String.raw`V = 12 - 4x, \qquad M = 12x - 2x^2`)}</div>
      <p>Gaya geser turun dalam garis lurus dan memotong nol di tengah bentang, sehingga di sana kemiringan momen nol: puncaknya, <i>wL</i>²/8 = ${f(UB.Mmax, 0)} kN·m. Periksa dengan luas: segitiga <i>V</i> dari 0 sampai 3 m adalah ½(12)(3) = 18. Beban merata menghasilkan diagram momen berbentuk parabola.</p>`,
    cam: cam('udl', 2.4, { dist: 23 }), lit: 'udl', scene: 'udl', look: {},
    fig: "Balok dengan beban merata dan diagramnya",
  },
  {
    kicker: '6.3', title: "Kantilever", sub: "melengkung ke atas, dan ujung jepit",
    body: `
      <p class="lede"><b>Kantilever</b> hanya ditahan pada satu ujung, oleh tumpuan jepit (4.1). Papan loncat, balkon, dan sayap pesawat adalah kantilever.</p>
      <p>Potong kantilever ${CB.L} m ini pada <i>x</i> dan ambil segmen <i>kanan</i>: maka reaksi dinding tidak pernah ikut. Hanya beban ujung ${CB.P} kN yang bekerja padanya:</p>
      <div class="eq">${tex(String.raw`V = 5\ \text{kN}, \qquad M = -5(3 - x)\ \text{kN}\cdot\text{m}`)}</div>
      <p>Momennya negatif di seluruh panjang: balok <b>melengkung ke atas</b>, menarik sisi atasnya. Momen terbesar di dinding, ${f(-CB.MA, 0)} kN·m, yang persis momen yang harus diberikan dinding, dan nol di ujung bebas.</p>
      <p>Itulah sebabnya kantilever paling tinggi di pangkalnya, dan sayap paling tebal di tempat bertemu badan pesawat.</p>`,
    cam: cam('cantilever', 2.4, { dist: 22 }), lit: 'cantilever', scene: 'cantilever', look: {},
    fig: "Kantilever dan diagramnya",
  },
  {
    kicker: '6.4', title: "Kabel", sub: "hanya tarik, sehingga bentuknya yang menopang beban",
    body: `
      <p class="lede">Kabel tidak dapat menanggung gaya geser atau momen. Ia mengambil bentuk apa pun yang memungkinkan tarikan murni menyeimbangkan beban. Di bawah beban yang tersebar merata sepanjang bentang, bentuk itu adalah <b>parabola</b>.</p>
      <p>Potong kabel di titik terendahnya: tegangan di sana horizontal, <i>T</i><sub>0</sub>. Momen terhadap sebuah menara untuk setengah bentang memberikan</p>
      <div class="eq">${tex(String.raw`T_0 = \frac{wL^2}{8h}`)}</div>
      <p>Bagian horizontal tegangan sama di sepanjang kabel; bagian vertikalnya bertambah ke arah menara, tempat masing-masing menanggung setengah lantai jembatan.</p>
      ${tbl(['', 'value'], [["bentang <i>L</i>, lendutan <i>h</i>", `${CL.L} m, ${CL.h} m`], ["beban lantai jembatan <i>w</i>", `${CL.w} kN/m`], ["<i>T</i><sub>0</sub> = 20(60²)/(8·6)", `${f(CL.T0, 0)} kN`], ["vertikal di tiap menara, <i>wL</i>/2", `${f(CL.V, 0)} kN`], ["<i>T</i><sub>max</sub> = √(1500² + 600²)", `${f(CL.Tmax)} kN`]])}
      <p>Kurangi lendutan setengahnya dan tarikan horizontal menjadi dua kali lipat: kabel yang ditarik hampir lurus membutuhkan tegangan yang sangat besar, seperti ditunjukkan cincin di bab 2.</p>`,
    cam: cam('cable', 2.4, { dist: 19 }), lit: 'cable', scene: 'cable', look: {},
    fig: "Kabel gantung yang menopang lantai jembatan",
  },
];

export const PLATES = {
  cut: { text: "Kedua segmen serta gaya geser dan momen pada muka potongannya: sama besar dan berlawanan arah.",
    facts: s => { const x = M.cutX(M.T(s, 'cut'), M.RUN.cut, PB.L), v = M.pointVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`]]; } },
  diagram: { text: "Gaya geser melompat pada beban titik; momen mencapai puncak di sana.",
    facts: s => { const x = M.cutX(M.T(s, 'diagram'), M.RUN.diagram, PB.L, 0.02), v = M.pointVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`], ["<i>M</i> terbesar", `${f(PB.Mmax, 0)} kN·m`]]; } },
  udl: { text: "Garis geser lurus dan momen parabola, mencapai puncak di tempat gaya geser nol.",
    facts: s => { const x = M.cutX(M.T(s, 'udl'), M.RUN.udl, UB.L, 0.02), v = M.udlVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`], ["<i>M</i> terbesar", `${f(UB.Mmax, 0)} kN·m`]]; } },
  cantilever: { text: "Gaya geser tetap; momen yang bertambah dari ujung ke dinding.",
    facts: s => { const x = M.cutX(M.T(s, 'cantilever'), M.RUN.cantilever, CB.L, 0.02), v = M.cantVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`]]; } },
  cable: { text: "Kabel utama, penggantung, dan lantai jembatan. Tarikan horizontal sama di mana pun sepanjang kabel.",
    facts: () => [["<i>T</i><sub>0</sub>", `${f(CL.T0, 0)} kN`], ["<i>T</i><sub>max</sub>", `${f(CL.Tmax)} kN`], ["sudut di menara", `${f(CL.ang)}°`]] },
};
