// Chapter 3 of Statics, page by page: force system resultants (the moment of a force in scalar and vector form,
// Varignon's theorem, the moment about an axis, couples, equivalent systems and distributed loads). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const VR = M.VAR, CR = M.CR, AX = M.AX, EQ = M.EQ, DL = M.DL;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 12 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const vec = v => `(${v.map(c => f(c, 0)).join(', ')})`;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Momen", sub: "efek putar suatu gaya",
    body: `
      <p class="lede">Sebuah gaya dapat mendorong benda maju, dan juga dapat memutarnya. Kecenderungannya memutar benda terhadap titik O adalah <b>momen</b>-nya terhadap O.</p>
      <div class="eq">${tex(String.raw`M_O = F\,d`)}</div>
      <p><i>d</i> adalah <b>lengan momen</b>: jarak tegak lurus dari O ke <i>garis kerja</i> gaya, bukan jarak ke tempat gaya diberikan. Momen dinyatakan dalam N·m, dan statika menghitung arah berlawanan jarum jam sebagai positif.</p>
      <p>Tarikan ${M.WR.F} N pada kunci pas sejauh ${M.WR.r} m dari baut menghasilkan ${f(M.WR.M90, 0)} N·m ketika tegak lurus gagang. Bila diputar hingga 30° dari gagang, garis kerjanya lewat lebih dekat ke baut: <i>d</i> = ${M.WR.r} sin 30° = ${f(M.WR.r * 0.5, 3)} m dan <i>M</i> = ${f(M.WR.F * M.WR.r * 0.5, 0)} N·m.</p>
      <p>Gaya yang garisnya melalui O sama sekali tidak memiliki momen terhadap O, sebesar apa pun gaya itu.</p>`,
    cam: cam('wrench', 1.7, { dx: 0.2, dist: 14 }), lit: 'wrench', scene: 'wrench', look: {},
    fig: "Gaya pada kunci pas dan lengan momennya",
  },
  {
    kicker: '3.1', title: "Teorema Varignon", sub: "momen menurut komponen",
    body: `
      <p class="lede">Momen sebuah gaya terhadap suatu titik sama dengan jumlah momen komponen-komponennya terhadap titik itu. Mencari <i>d</i> sering sulit; mencari komponen jarang sulit.</p>
      <p>Gaya ${VR.F} N bekerja pada braket di A, ${VR.x} m di kanan dan ${VR.y} m di atas pin O, sepanjang kemiringan 3-4-5: <i>F</i><sub>x</sub> = ${f(VR.Fx, 0)} N, <i>F</i><sub>y</sub> = ${f(VR.Fy, 0)} N.</p>
      <div class="eq">${tex(String.raw`M_O = xF_y - yF_x`)}</div>
      ${tbl(['component', 'arm', 'moment'], [["<i>F</i><sub>y</sub> = 300 N ke atas", `${VR.x} m`, `+${f(VR.MFy, 0)} N·m`], ["<i>F</i><sub>x</sub> = 400 N ke kanan", `${VR.y} m`, `${f(VR.MFx, 0)} N·m`], ["<b>total</b>", '', `<b>+${f(VR.M, 0)} N·m</b>`]])}
      <p>Bagian ke atas memutar braket berlawanan arah jarum jam, bagian ke kanan searah jarum jam. Totalnya ${f(VR.M, 0)} N·m berlawanan arah jarum jam, sehingga lengan momen gaya itu sendiri haruslah ${f(VR.M, 0)}/${VR.F} = ${f(VR.d, 1)} m.</p>`,
    cam: cam('varignon', 1.4, { dx: -0.2, dist: 14 }), lit: 'varignon', scene: 'varignon', look: {},
    fig: "Gaya pada braket dan kedua komponennya",
  },
  {
    kicker: '3.2', title: "Hasil kali silang", sub: "M = r × F dalam tiga dimensi",
    body: `
      <p class="lede">Dalam 3D momen adalah sebuah vektor: <b>M</b><sub>O</sub> = <b>r</b> × <b>F</b>, dengan <b>r</b> dari O ke titik mana pun pada garis kerja gaya. Arahnya sepanjang sumbu yang cenderung diputar benda oleh gaya itu, menurut kaidah tangan kanan.</p>
      <div class="eq">${tex(String.raw`\mathbf M_O = \begin{vmatrix}\mathbf i & \mathbf j & \mathbf k\\ r_x & r_y & r_z\\ F_x & F_y & F_z\end{vmatrix}`)}</div>
      <p>Gaya <b>F</b> = ${vec(CR.F)} N bekerja di ujung pipa bengkok, <b>r</b> = (${CR.r.join(', ')}) m dari dinding di O:</p>
      ${tbl(['', 'expansion', 'N·m'], [["<i>M</i><sub>x</sub>", "<i>r</i><sub>y</sub><i>F</i><sub>z</sub> − <i>r</i><sub>z</sub><i>F</i><sub>y</sub>", f(CR.M[0], 0)], ["<i>M</i><sub>y</sub>", "<i>r</i><sub>z</sub><i>F</i><sub>x</sub> − <i>r</i><sub>x</sub><i>F</i><sub>z</sub>", f(CR.M[1], 0)], ["<i>M</i><sub>z</sub>", "<i>r</i><sub>x</sub><i>F</i><sub>y</sub> − <i>r</i><sub>y</sub><i>F</i><sub>x</sub>", f(CR.M[2], 0)]])}
      <p>Jadi <b>M</b><sub>O</sub> = {${CR.M.map(c => f(c, 0)).join(', ')}} N·m, dengan besar ${f(CR.Mm)} N·m. Dinding harus menahan momen itu: momen itu memuntir pipa terhadap <i>x</i> dan melenturkannya terhadap <i>y</i> dan <i>z</i>. Urutan penting: <b>F</b> × <b>r</b> memberikan vektor yang berlawanan.</p>`,
    cam: cam('cross', 1.5, { az: -34, el: 16, dist: 14 }), lit: 'cross', scene: 'cross', look: {},
    fig: "Gaya pada pipa bengkok dan momennya r × F",
  },
  {
    kicker: '3.3', title: "Momen terhadap sebuah sumbu", sub: "M_a = u · (r × F)",
    body: `
      <p class="lede">Pintu hanya dapat berputar terhadap garis engselnya. Yang penting bukan seluruh momen terhadap suatu titik, melainkan bagiannya sepanjang sumbu itu.</p>
      <div class="eq">${tex(String.raw`M_a = \mathbf u_a\cdot(\mathbf r\times\mathbf F)`)}</div>
      <p>Dorongan <b>F</b> = ${vec(AX.F)} N bekerja pada gagang di <b>r</b> = (${AX.r.join(', ')}) m dari engsel bawah; garis engselnya adalah sumbu <i>z</i>, <b>u</b> = <b>k</b>. Momen penuh terhadap titik engsel adalah <b>r</b> × <b>F</b> = ${vec(AX.MO)} N·m, tetapi hanya bagian <i>z</i>-nya yang memutar pintu:</p>
      <div class="eq">${tex(String.raw`M_z = r_xF_y - r_yF_x = 0.9(-200) - 0(100) = -180\ \text{N}\cdot\text{m}`)}</div>
      <p>Itu adalah bagian <i>F</i><sub>y</sub> dari dorongan, melintang pintu, dikali jarak gagang 0.9 m dari engsel. <i>F</i><sub>x</sub> mengarah lurus ke garis engsel dan <i>F</i><sub>z</sub> sejajar dengannya: keduanya tidak dapat memutar pintu. Dua bagian lain dari <b>r</b> × <b>F</b> hanya membebani engsel.</p>`,
    cam: cam('axis', 1.8, { az: -40, el: 14, dist: 13 }), lit: 'axis', scene: 'axis', look: {},
    fig: "Dorongan pada pintu dan momennya terhadap engsel",
  },
  {
    kicker: '3.4', title: "Kopel", sub: "efek putar murni",
    body: `
      <p class="lede"><b>Kopel</b> adalah dua gaya yang sama besar, berlawanan arah, dan bergaris kerja sejajar, berjarak <i>d</i>. Jumlahnya nol, sehingga kopel tidak dapat mendorong benda maju; kopel hanya dapat memutarnya.</p>
      <div class="eq">${tex(String.raw`M = F\,d`)}</div>
      <p>Dua tangan mendorong masing-masing ${M.CPL.F} N, berlawanan arah, pada kemudi selebar ${M.CPL.D} m: <i>M</i> = ${M.CPL.F} × ${M.CPL.D} = ${f(M.CPL.M)} N·m.</p>
      <p>Hitung momen terhadap titik mana pun dan jawabannya sama: momen kopel tidak bergantung pada tempat kamu mengukurnya. Kopel adalah <b>vektor bebas</b>. Pada gambar, tangan berputar mengelilingi pinggiran kemudi, dan momennya tidak pernah berubah.</p>
      <p>Itulah sebabnya kopel dapat dipindahkan ke mana saja pada benda tanpa mengubah efeknya, yang dipakai pada halaman berikutnya.</p>`,
    cam: cam('couple', 1.6), lit: 'couple', scene: 'couple', look: {},
    fig: "Dua tangan pada kemudi: sebuah kopel",
  },
  {
    kicker: '3.5', title: "Sistem ekuivalen", sub: "banyak gaya, satu resultan",
    body: `
      <p class="lede">Sekumpulan gaya pada benda dapat digantikan oleh satu gaya <b>F</b><sub>R</sub> di titik O ditambah satu kopel <b>M</b><sub>O</sub>, tanpa mengubah apa yang dirasakan benda:</p>
      <div class="eq">${tex(String.raw`F_R = \Sigma F, \qquad M_O = \Sigma M_O`)}</div>
      ${tbl(['load', 'at', "momen terhadap O"], [...EQ.loads.map(l => [`${f(Math.abs(l.P), 0)} kN ${l.P < 0 ? 'down' : 'up'}`, `${l.x} m`, `${f(l.x * l.P)} kN·m`]), ["<b>jumlah</b>", '', `<b>${f(EQ.MO)} kN·m</b>`]])}
      <p>Jadi <i>F</i><sub>R</sub> = −4 − 6 + 2 = ${f(EQ.FR, 0)} kN (${f(-EQ.FR, 0)} kN ke bawah) dan <i>M</i><sub>O</sub> = ${f(EQ.MO, 0)} kN·m (searah jarum jam).</p>
      <p>Untuk gaya-gaya sejajar kopel dapat dihilangkan: geser <b>F</b><sub>R</sub> sepanjang balok sampai momennya sendiri terhadap O sama dengan <i>M</i><sub>O</sub>. Itu terjadi pada <i>d</i> = ${f(-EQ.MO, 0)}/${f(-EQ.FR, 0)} = ${f(EQ.d, 3)} m dari O. Satu gaya ${f(-EQ.FR, 0)} kN di sana melakukan persis apa yang dilakukan ketiga beban itu.</p>`,
    cam: cam('equiv', 1.3, { dist: 17 }), lit: 'equiv', scene: 'equiv', look: {},
    fig: "Tiga beban disederhanakan menjadi satu gaya",
  },
  {
    kicker: '3.6', title: "Beban terdistribusi", sub: "luas dan sentroid",
    body: `
      <p class="lede">Salju di atap, air di bendungan, berat lantai itu sendiri: beban tersebar sepanjang balok, dinyatakan dengan intensitas <i>w</i>(<i>x</i>) dalam kN/m.</p>
      <p>Resultannya adalah beban total, yaitu <b>luas</b> di bawah kurva beban, dan bekerja melalui <b>sentroid</b> luas itu:</p>
      <div class="eq">${tex(String.raw`F_R = \int_0^L w\,dx, \qquad \bar x = \frac{\int_0^L x\,w\,dx}{\int_0^L w\,dx}`)}</div>
      <p>Beban ini naik dari nol sampai <i>w</i><sub>0</sub> = ${DL.w0} kN/m sepanjang balok ${DL.L} m: sebuah segitiga. Luasnya ½(${DL.w0})(${DL.L}) = ${f(DL.F)} kN, dan sentroid segitiga berada dua pertiga jalan menuju ujungnya yang tinggi, pada ${f(DL.xbar, 0)} m.</p>
      <p>Untuk mencari reaksi tumpuan, satu gaya ${f(DL.F)} kN itu sudah cukup. (Untuk apa yang terjadi di dalam balok, bab 6 mempertahankan beban tetap tersebar.)</p>`,
    cam: cam('distributed', 1.4, { dist: 15 }), lit: 'distributed', scene: 'distributed', look: {},
    fig: "Beban segitiga dan resultannya",
  },
];

export const PLATES = {
  wrench: { text: "Lengan momen diukur tegak lurus terhadap garis kerja gaya. Saat gaya berputar ke arah gagang, lengan dan momennya mengecil.",
    facts: s => { const w = M.wrenchAt(M.T(s, 'wrench')); return [['force', `${M.WR.F} N`], ["sudut terhadap gagang", `${f(w.th, 0)}°`], ["lengan <i>d</i>", `${f(w.d, 3)} m`], ["<i>M</i><sub>O</sub>", `${f(w.M)} N·m`]]; } },
  varignon: { text: "Gaya dan kedua komponennya. Lengan momen tiap komponen adalah koordinat biasa dari A.",
    facts: () => [["<i>xF</i><sub>y</sub>", `${f(VR.MFy, 0)} N·m`], ["−<i>yF</i><sub>x</sub>", `${f(VR.MFx, 0)} N·m`], ["<i>M</i><sub>O</sub>", `${f(VR.M, 0)} N·m`]] },
  cross: { text: "Vektor momen tegak lurus terhadap r dan F, sepanjang sumbu yang akan menjadi poros putaran pipa oleh gaya itu.",
    facts: () => [["<b>r</b>", `(${CR.r.join(', ')}) m`], ["<b>F</b>", `${vec(CR.F)} N`], ["<b>M</b><sub>O</sub>", `${vec(CR.M)} N·m`], ["|<b>M</b><sub>O</sub>|", `${f(CR.Mm)} N·m`]] },
  axis: { text: "Hanya bagian dorongan yang melintang pintu, pada suatu jarak dari garis engsel, yang memutar pintu.",
    facts: () => [["<b>r</b> × <b>F</b>", `${vec(AX.MO)} N·m`], ["terhadap garis engsel", `${f(AX.Ma, 0)} N·m`]] },
  couple: { text: "Gaya yang sama besar dan berlawanan arah dengan garis kerja sejajar. Di mana pun tangan berada, momennya adalah F dikali jarak di antara keduanya.",
    facts: () => [["tiap tangan", `${M.CPL.F} N`], ["<i>d</i>", `${M.CPL.D} m`], ["<i>M</i>", `${f(M.CPL.M)} N·m`]] },
  equiv: { text: "Tiga beban, satu resultan: gaya total yang sama dan momen yang sama terhadap O.",
    facts: () => [["<i>F</i><sub>R</sub>", `${f(-EQ.FR, 0)} kN ke bawah`], ["<i>M</i><sub>O</sub>", `${f(EQ.MO, 0)} kN·m`], ["bekerja pada", `${f(EQ.d, 3)} m`]] },
  distributed: { text: "Beban yang tersebar sepanjang balok. Resultannya adalah luas di bawahnya, melalui sentroid luas itu.",
    facts: () => [["<i>w</i><sub>0</sub>", `${DL.w0} kN/m`], ["<i>F</i><sub>R</sub> = ½<i>w</i><sub>0</sub><i>L</i>", `${f(DL.F)} kN`], ["<i>x̄</i> = ⅔<i>L</i>", `${f(DL.xbar, 0)} m`]] },
};
