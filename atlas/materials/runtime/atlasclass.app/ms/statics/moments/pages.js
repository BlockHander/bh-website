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
    kicker: "Bab 3", title: "Momen", sub: "kesan pemutaran suatu daya",
    body: `
      <p class="lede">Daya boleh menolak jasad ke hadapan, dan ia juga boleh memutarkannya. Kecenderungannya untuk memutarkan jasad pada titik O ialah <b>momen</b>nya pada O.</p>
      <div class="eq">${tex(String.raw`M_O = F\,d`)}</div>
      <p><i>d</i> ialah <b>lengan momen</b>: jarak berserenjang dari O ke <i>garis tindakan</i> daya, bukan jarak ke tempat daya dikenakan. Momen dalam N·m, dan statik menganggap lawan arah jam sebagai positif.</p>
      <p>Tarikan ${M.WR.F} N pada sepana ${M.WR.r} m dari bolt memberikan ${f(M.WR.M90, 0)} N·m apabila ia berserenjang dengan pemegang. Apabila diputar kepada 30° daripada pemegang, garis tindakannya melalui lebih dekat dengan bolt: <i>d</i> = ${M.WR.r} sin 30° = ${f(M.WR.r * 0.5, 3)} m dan <i>M</i> = ${f(M.WR.F * M.WR.r * 0.5, 0)} N·m.</p>
      <p>Daya yang garisnya melalui O tidak mempunyai momen pada O langsung, sebesar mana pun daya itu.</p>`,
    cam: cam('wrench', 1.7, { dx: 0.2, dist: 14 }), lit: 'wrench', scene: 'wrench', look: {},
    fig: "Daya pada sepana dan lengan momennya",
  },
  {
    kicker: '3.1', title: "Teorem Varignon", sub: "momen mengikut komponen",
    body: `
      <p class="lede">Momen suatu daya pada satu titik sama dengan hasil tambah momen komponennya pada titik itu. Mencari <i>d</i> sering sukar; mencari komponen jarang sukar.</p>
      <p>Daya ${VR.F} N bertindak pada pendakap di A, ${VR.x} m ke kanan dan ${VR.y} m di atas pin O, sepanjang cerun 3-4-5: <i>F</i><sub>x</sub> = ${f(VR.Fx, 0)} N, <i>F</i><sub>y</sub> = ${f(VR.Fy, 0)} N.</p>
      <div class="eq">${tex(String.raw`M_O = xF_y - yF_x`)}</div>
      ${tbl(['component', 'arm', 'moment'], [["<i>F</i><sub>y</sub> = 300 N ke atas", `${VR.x} m`, `+${f(VR.MFy, 0)} N·m`], ["<i>F</i><sub>x</sub> = 400 N ke kanan", `${VR.y} m`, `${f(VR.MFx, 0)} N·m`], ["<b>jumlah</b>", '', `<b>+${f(VR.M, 0)} N·m</b>`]])}
      <p>Bahagian ke atas memutarkan pendakap lawan arah jam, bahagian ke kanan ikut arah jam. Jumlahnya ialah ${f(VR.M, 0)} N·m lawan arah jam, jadi lengan momen daya itu sendiri mestilah ${f(VR.M, 0)}/${VR.F} = ${f(VR.d, 1)} m.</p>`,
    cam: cam('varignon', 1.4, { dx: -0.2, dist: 14 }), lit: 'varignon', scene: 'varignon', look: {},
    fig: "Daya pada pendakap dan dua komponennya",
  },
  {
    kicker: '3.2', title: "Hasil darab silang", sub: "M = r × F dalam tiga dimensi",
    body: `
      <p class="lede">Dalam 3D momen ialah vektor: <b>M</b><sub>O</sub> = <b>r</b> × <b>F</b>, dengan <b>r</b> bermula dari O ke mana-mana titik pada garis daya. Ia menuju sepanjang paksi yang cenderung diputar oleh daya pada jasad, mengikut petua tangan kanan.</p>
      <div class="eq">${tex(String.raw`\mathbf M_O = \begin{vmatrix}\mathbf i & \mathbf j & \mathbf k\\ r_x & r_y & r_z\\ F_x & F_y & F_z\end{vmatrix}`)}</div>
      <p>Daya <b>F</b> = ${vec(CR.F)} N bertindak di hujung paip bengkok, <b>r</b> = (${CR.r.join(', ')}) m dari dinding di O:</p>
      ${tbl(['', 'expansion', 'N·m'], [["<i>M</i><sub>x</sub>", "<i>r</i><sub>y</sub><i>F</i><sub>z</sub> − <i>r</i><sub>z</sub><i>F</i><sub>y</sub>", f(CR.M[0], 0)], ["<i>M</i><sub>y</sub>", "<i>r</i><sub>z</sub><i>F</i><sub>x</sub> − <i>r</i><sub>x</sub><i>F</i><sub>z</sub>", f(CR.M[1], 0)], ["<i>M</i><sub>z</sub>", "<i>r</i><sub>x</sub><i>F</i><sub>y</sub> − <i>r</i><sub>y</sub><i>F</i><sub>x</sub>", f(CR.M[2], 0)]])}
      <p>Jadi <b>M</b><sub>O</sub> = {${CR.M.map(c => f(c, 0)).join(', ')}} N·m, dengan magnitud ${f(CR.Mm)} N·m. Dinding mesti menahan momen itu: ia memulas paip pada <i>x</i> dan membengkokkannya pada <i>y</i> dan <i>z</i>. Susunan penting: <b>F</b> × <b>r</b> memberikan vektor yang bertentangan.</p>`,
    cam: cam('cross', 1.5, { az: -34, el: 16, dist: 14 }), lit: 'cross', scene: 'cross', look: {},
    fig: "Daya pada paip bengkok dan momennya r × F",
  },
  {
    kicker: '3.3', title: "Momen pada suatu paksi", sub: "M_a = u · (r × F)",
    body: `
      <p class="lede">Pintu hanya boleh berputar pada garis engselnya. Yang penting bukan seluruh momen pada satu titik, tetapi bahagiannya sepanjang paksi itu.</p>
      <div class="eq">${tex(String.raw`M_a = \mathbf u_a\cdot(\mathbf r\times\mathbf F)`)}</div>
      <p>Tolakan <b>F</b> = ${vec(AX.F)} N bertindak pada tombol di <b>r</b> = (${AX.r.join(', ')}) m dari engsel bawah; garis engsel ialah paksi <i>z</i>, <b>u</b> = <b>k</b>. Momen penuh pada titik engsel ialah <b>r</b> × <b>F</b> = ${vec(AX.MO)} N·m, tetapi hanya bahagian <i>z</i>nya yang memutarkan pintu:</p>
      <div class="eq">${tex(String.raw`M_z = r_xF_y - r_yF_x = 0.9(-200) - 0(100) = -180\ \text{N}\cdot\text{m}`)}</div>
      <p>Itulah bahagian <i>F</i><sub>y</sub> tolakan, melintang pintu, didarab 0.9 m tombol dari engsel. <i>F</i><sub>x</sub> menuju lurus ke garis engsel dan <i>F</i><sub>z</sub> selari dengannya: kedua-duanya tidak dapat memutarkan pintu. Dua bahagian lain <b>r</b> × <b>F</b> hanya membebani engsel.</p>`,
    cam: cam('axis', 1.8, { az: -40, el: 14, dist: 13 }), lit: 'axis', scene: 'axis', look: {},
    fig: "Tolakan pada pintu dan momennya pada engsel",
  },
  {
    kicker: '3.4', title: "Pasangan daya", sub: "kesan pemutaran tulen",
    body: `
      <p class="lede"><b>Pasangan daya</b> ialah dua daya yang sama saiz, arah bertentangan dan garis selari, berjarak <i>d</i>. Hasil tambahnya ialah daya sifar, jadi pasangan daya tidak dapat menolak jasad ke hadapan; ia hanya boleh memutarkannya.</p>
      <div class="eq">${tex(String.raw`M = F\,d`)}</div>
      <p>Dua tangan menolak ${M.CPL.F} N setiap satu, berlawanan arah, pada stereng selebar ${M.CPL.D} m: <i>M</i> = ${M.CPL.F} × ${M.CPL.D} = ${f(M.CPL.M)} N·m.</p>
      <p>Ambil momen pada mana-mana titik dan jawapannya sama: momen pasangan daya tidak bergantung pada tempat anda mengukurnya. Ia ialah <b>vektor bebas</b>. Dalam rajah, tangan bergerak mengelilingi seluruh bibir stereng, dan momen tidak pernah berubah.</p>
      <p>Itulah sebabnya pasangan daya boleh dialihkan ke mana-mana pada jasad tanpa mengubah kesannya, yang digunakan oleh halaman seterusnya.</p>`,
    cam: cam('couple', 1.6), lit: 'couple', scene: 'couple', look: {},
    fig: "Dua tangan pada stereng: pasangan daya",
  },
  {
    kicker: '3.5', title: "Sistem setara", sub: "banyak daya, satu paduan",
    body: `
      <p class="lede">Sebarang set daya pada jasad boleh digantikan dengan satu daya <b>F</b><sub>R</sub> pada titik O ditambah satu pasangan daya <b>M</b><sub>O</sub>, tanpa mengubah apa yang dirasai jasad:</p>
      <div class="eq">${tex(String.raw`F_R = \Sigma F, \qquad M_O = \Sigma M_O`)}</div>
      ${tbl(['load', 'at', "momen pada O"], [...EQ.loads.map(l => [`${f(Math.abs(l.P), 0)} kN ${l.P < 0 ? 'down' : 'up'}`, `${l.x} m`, `${f(l.x * l.P)} kN·m`]), ["<b>jumlah</b>", '', `<b>${f(EQ.MO)} kN·m</b>`]])}
      <p>Jadi <i>F</i><sub>R</sub> = −4 − 6 + 2 = ${f(EQ.FR, 0)} kN (${f(-EQ.FR, 0)} kN ke bawah) dan <i>M</i><sub>O</sub> = ${f(EQ.MO, 0)} kN·m (ikut arah jam).</p>
      <p>Bagi daya selari, pasangan daya boleh dihapuskan: gelongsorkan <b>F</b><sub>R</sub> sepanjang rasuk sehingga momennya sendiri pada O sama dengan <i>M</i><sub>O</sub>. Itu berlaku pada <i>d</i> = ${f(-EQ.MO, 0)}/${f(-EQ.FR, 0)} = ${f(EQ.d, 3)} m dari O. Satu daya ${f(-EQ.FR, 0)} kN di situ melakukan tepat apa yang dilakukan oleh ketiga-tiga beban.</p>`,
    cam: cam('equiv', 1.3, { dist: 17 }), lit: 'equiv', scene: 'equiv', look: {},
    fig: "Tiga beban dikurangkan kepada satu daya",
  },
  {
    kicker: '3.6', title: "Beban teragih", sub: "luas dan sentroid",
    body: `
      <p class="lede">Salji di atas bumbung, air pada empangan, berat lantai itu sendiri: beban yang tersebar sepanjang rasuk, diperihalkan oleh keamatan <i>w</i>(<i>x</i>) dalam kN/m.</p>
      <p>Paduannya ialah jumlah beban, iaitu <b>luas</b> di bawah lengkung beban, dan ia bertindak melalui <b>sentroid</b> luas itu:</p>
      <div class="eq">${tex(String.raw`F_R = \int_0^L w\,dx, \qquad \bar x = \frac{\int_0^L x\,w\,dx}{\int_0^L w\,dx}`)}</div>
      <p>Beban ini meningkat daripada sifar kepada <i>w</i><sub>0</sub> = ${DL.w0} kN/m sepanjang rasuk ${DL.L} m: sebuah segi tiga. Luasnya ialah ½(${DL.w0})(${DL.L}) = ${f(DL.F)} kN, dan sentroid segi tiga terletak dua pertiga jalan ke arah hujungnya yang tinggi, pada ${f(DL.xbar, 0)} m.</p>
      <p>Untuk mencari tindak balas penyokong, satu daya ${f(DL.F)} kN itu sahaja yang anda perlukan. (Untuk apa yang berlaku di dalam rasuk, bab 6 mengekalkan beban itu tersebar.)</p>`,
    cam: cam('distributed', 1.4, { dist: 15 }), lit: 'distributed', scene: 'distributed', look: {},
    fig: "Beban segi tiga dan paduannya",
  },
];

export const PLATES = {
  wrench: { text: "Lengan momen diukur berserenjang dengan garis tindakan daya. Apabila daya berputar ke arah pemegang, lengan dan momen mengecil.",
    facts: s => { const w = M.wrenchAt(M.T(s, 'wrench')); return [['force', `${M.WR.F} N`], ["sudut kepada pemegang", `${f(w.th, 0)}°`], ["lengan <i>d</i>", `${f(w.d, 3)} m`], ["<i>M</i><sub>O</sub>", `${f(w.M)} N·m`]]; } },
  varignon: { text: "Daya dan dua komponennya. Lengan momen setiap komponen ialah koordinat biasa bagi A.",
    facts: () => [["<i>xF</i><sub>y</sub>", `${f(VR.MFy, 0)} N·m`], ["−<i>yF</i><sub>x</sub>", `${f(VR.MFx, 0)} N·m`], ["<i>M</i><sub>O</sub>", `${f(VR.M, 0)} N·m`]] },
  cross: { text: "Vektor momen berserenjang dengan r dan F, sepanjang paksi yang cenderung diputar oleh daya pada paip.",
    facts: () => [["<b>r</b>", `(${CR.r.join(', ')}) m`], ["<b>F</b>", `${vec(CR.F)} N`], ["<b>M</b><sub>O</sub>", `${vec(CR.M)} N·m`], ["|<b>M</b><sub>O</sub>|", `${f(CR.Mm)} N·m`]] },
  axis: { text: "Hanya bahagian tolakan melintang pintu, pada jarak dari garis engsel, yang memutarkan pintu.",
    facts: () => [["<b>r</b> × <b>F</b>", `${vec(AX.MO)} N·m`], ["pada garis engsel", `${f(AX.Ma, 0)} N·m`]] },
  couple: { text: "Daya yang sama dan bertentangan dengan garis selari. Di mana-mana tangan berada, momen ialah F didarab jarak antara kedua-duanya.",
    facts: () => [["setiap tangan", `${M.CPL.F} N`], ["<i>d</i>", `${M.CPL.D} m`], ["<i>M</i>", `${f(M.CPL.M)} N·m`]] },
  equiv: { text: "Tiga beban, satu paduan: jumlah daya yang sama dan momen yang sama pada O.",
    facts: () => [["<i>F</i><sub>R</sub>", `${f(-EQ.FR, 0)} kN ke bawah`], ["<i>M</i><sub>O</sub>", `${f(EQ.MO, 0)} kN·m`], ["bertindak pada", `${f(EQ.d, 3)} m`]] },
  distributed: { text: "Beban yang tersebar sepanjang rasuk. Paduannya ialah luas di bawahnya, melalui sentroid luas itu.",
    facts: () => [["<i>w</i><sub>0</sub>", `${DL.w0} kN/m`], ["<i>F</i><sub>R</sub> = ½<i>w</i><sub>0</sub><i>L</i>", `${f(DL.F)} kN`], ["<i>x̄</i> = ⅔<i>L</i>", `${f(DL.xbar, 0)} m`]] },
};
