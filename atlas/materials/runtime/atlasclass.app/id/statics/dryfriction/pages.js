// Chapter 7 of Statics, page by page: dry friction (the Coulomb model and the angle of friction, slipping or tipping,
// a ladder, wedges, and a rope wrapped round a post). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const TI = M.TILT, TP = M.TIP, LA = M.LAD, WE = M.WED, BE = M.BELT;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 14 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const at75 = M.ladderNeeds(75);

export const PAGES = [
  {
    kicker: "Bab 7", title: "Gaya gesek", sub: "gaya yang melawan hanya sekuat yang diperlukan",
    body: `
      <p class="lede">Letakkan sebuah balok pada papan lalu miringkan papan itu. Untuk sementara tidak terjadi apa-apa: permukaan mendorong balik sepanjang lereng cukup kuat untuk menahan balok. Lalu, tiba-tiba, balok tergelincir.</p>
      <p>Itulah <b>gesekan kering</b>. Selama balok bertahan, gaya gesek <i>F</i> sebesar yang diperlukan kesetimbangan, sampai batas yang ditentukan oleh gaya normal <i>N</i>:</p>
      <div class="eq">${tex(String.raw`F \le \mu_s N \quad\text{(holding)}, \qquad F = \mu_k N \quad\text{(sliding)}`)}</div>
      <p><i>μ</i><sub>s</sub> adalah <b>koefisien gesekan statis</b>; <i>μ</i><sub>k</sub>, untuk permukaan yang sudah bergeser, biasanya sekitar seperempat lebih kecil. Keduanya tidak bergantung pada seberapa luas bidang yang bersentuhan. Kayu pada kayu sekitar 0.3 sampai 0.7.</p>
      <p>Pada bidang miring, <i>F</i> = <i>W</i> sin <i>θ</i> dan <i>N</i> = <i>W</i> cos <i>θ</i>. Selip dimulai ketika <i>F</i> = <i>μ</i><sub>s</sub><i>N</i>, pada <b>sudut gesekan statis</b>:</p>
      <div class="eq">${tex(String.raw`\tan\phi_s = \mu_s`)}</div>
      <p>Balok ${TI.m} kg ini (<i>W</i> = ${f(TI.W)} N) memiliki <i>μ</i><sub>s</sub> = ${TI.mus}, sehingga tergelincir pada ${f(TI.phi, 1)}°, berapa pun beratnya. Di sana <i>N</i> = ${f(TI.W * Math.cos(M.rad(TI.phi)))} N dan <i>F</i> = ${f(TI.W * Math.sin(M.rad(TI.phi)))} N, tepat sebesar batasnya.</p>`,
    cam: cam('tilt', 1.5, { dist: 13.5 }), lit: 'tilt', scene: 'tilt', look: {},
    fig: "Balok pada bidang miring yang dimiringkan sampai sudut gesekan",
  },
  {
    kicker: '7.1', title: "Tergelincir atau terguling", sub: "dua cara kehilangan kesetimbangan",
    body: `
      <p class="lede">Dorong peti dari samping dan peti bisa gagal dengan dua cara: peti bisa <b>meluncur</b>, atau <b>terguling</b> pada sudut depannya. Cari dorongan untuk masing-masing, dan yang lebih kecil yang terjadi.</p>
      <p>Peti ini beratnya ${TP.W} N, lebarnya ${TP.b} m, dan didorong pada ketinggian ${TP.h} m dari lantai di sisinya, dengan <i>μ</i><sub>s</sub> = ${TP.mus}.</p>
      <p><b>Tergelincir:</b> <i>N</i> = <i>W</i>, dan gesekan mencapai batasnya ketika</p>
      <div class="eq">${tex(String.raw`P = \mu_s W = 0.4(500) = 200\ \text{N}`)}</div>
      <p><b>Terguling:</b> tepat saat akan terguling, lantai hanya menyentuh di sudut depan, sehingga <i>N</i> dan <i>F</i> bekerja di sana. Momen terhadap sudut itu:</p>
      <div class="eq">${tex(String.raw`P(0.8) = 500(0.5) \;\Rightarrow\; P = 312.5\ \text{N}`)}</div>
      <p>200 N datang lebih dulu, jadi peti meluncur. Perhatikan <i>N</i>: saat dorongan membesar, garis kerjanya bergeser ke depan sejauh <i>x</i> = <i>Ph</i>/<i>W</i>, mencapai ${f(TP.Pslip * TP.h / TP.W, 2)} m pada 200 N, masih di dalam setengah lebar 0.5 m.</p>
      <p>Dorong lebih tinggi dari ${TP.hEq} m dan dorongan guling turun di bawah 200 N: peti terguling lebih dulu. Itulah sebabnya kotak yang tinggi didorong di bagian bawah.</p>`,
    cam: cam('tip', 1.1, { dist: 13 }), lit: 'tip', scene: 'tip', look: {},
    fig: "Peti yang didorong dari samping",
  },
  {
    kicker: '7.2', title: "Tangga yang bersandar", sub: "seberapa landai sebelum tergelincir?",
    body: `
      <p class="lede">Tangga ${LA.L} m dengan berat ${LA.W} N bersandar pada dinding licin. Dinding hanya bisa mendorong lurus ke luar, sehingga hanya gesekan lantai yang menahan kaki tangga agar tidak meluncur keluar.</p>
      <p>Tiga persamaan, tiga bilangan tak diketahui: <i>N</i><sub>A</sub> dan <i>F</i><sub>A</sub> di kaki, <i>N</i><sub>B</sub> di dinding.</p>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ N_A = 150\ \text{N}, \qquad \Sigma M_A = 0:\ N_B\,L\sin\theta = W\,\tfrac{L}{2}\cos\theta`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ F_A = N_B = \frac{W}{2\tan\theta}`)}</div>
      <p>Pada 75° kaki tangga hanya membutuhkan ${f(at75.F)} N dari ${f(at75.Fmax, 0)} N yang dapat diberikan lantai (<i>μ</i> = ${LA.mu}). Landaikan tangga dan kebutuhannya bertambah. Kebutuhan itu sama dengan batasnya ketika</p>
      <div class="eq">${tex(String.raw`\tan\theta = \frac{1}{2\mu} \;\Rightarrow\; \theta_\text{min} = 59.0^\circ`)}</div>
      <p>Panjang dan berat saling meniadakan: hanya <i>μ</i> yang menentukan sudutnya. Tangga sungguhan dipasang mendekati 75° (naik 4 untuk 1 mendatar), jauh dari batas itu.</p>`,
    cam: cam('ladder', 2.2, { dist: 20 }), lit: 'ladder', scene: 'ladder', look: {},
    fig: "Tangga yang dilandaikan sampai tergelincir",
  },
  {
    kicker: '7.3', title: "Baji", sub: "dorongan kecil, angkatan besar",
    body: `
      <p class="lede"><b>Baji</b> mengubah dorongan ke samping menjadi angkatan yang besar. Di sini baji ${WE.a}° didorong ke bawah balok ${WE.W} kN yang ditahan dalam pemandu vertikal yang licin, dengan <i>μ</i><sub>s</sub> = ${WE.mu} pada kedua sisi baji.</p>
      <p>Gambarkan balok dan baji secara terpisah. Gesekan pada tiap sisi melawan gelincir yang akan terjadi. Balok saja, secara vertikal:</p>
      <div class="eq">${tex(String.raw`N_2\cos 10^\circ - 0.25\,N_2\sin 10^\circ = 8 \;\Rightarrow\; N_2 = 8.50\ \text{kN}`)}</div>
      <p>Baji, secara vertikal, memberikan <i>N</i><sub>3</sub> lantai = ${f(WE.N3, 0)} kN; secara horizontal, dorongan yang diterimanya:</p>
      <div class="eq">${tex(String.raw`P = N_2(\sin 10^\circ + 0.25\cos 10^\circ) + 0.25\,N_3 = 5.57\ \text{kN}`)}</div>
      <p>Dengan sisi licin, dorongan yang dibutuhkan hanya ${f(WE.P0, 2)} kN; gesekan memakan sebagian besar usaha. Namun gesekan membayarnya kembali: lepaskan dorongan dan baji tetap di tempat. Untuk mengeluarkannya diperlukan tarikan ${f(-WE.Pout, 2)} kN. Baji bersifat <b>mengunci sendiri</b>, itulah sebabnya pengganjal pintu berfungsi.</p>`,
    cam: cam('wedge', 1.5, { dist: 15 }), lit: 'wedge', scene: 'wedge', look: {},
    fig: "Baji yang didorong ke bawah balok dalam pemandu",
  },
  {
    kicker: '7.4', title: "Gesekan sabuk", sub: "setiap lilitan melipatgandakan cengkeraman",
    body: `
      <p class="lede">Lilitkan tali pada tiang lalu tarik. Tegangan berubah sepanjang lilitan, karena gesekan menahan sedikit di setiap titik. Menjumlahkan bagian-bagian itu memberikan</p>
      <div class="eq">${tex(String.raw`T_2 = T_1\,e^{\mu\beta}`)}</div>
      <p><i>T</i><sub>2</sub> adalah tegangan yang lebih besar, pada sisi yang akan dituju gelincir tali, dan <i>β</i> adalah sudut lilitan <b>dalam radian</b>. Jari-jari tiang tidak muncul.</p>
      ${tbl(['wrap', "<i>β</i>", "menahan <i>T</i><sub>1</sub>"], [["setengah lilitan", 'π', `${f(M.holdOf(Math.PI))} N`], ["satu putaran", '2π', `${f(M.BELT_1)} N`], ["satu setengah", '3π', `${f(M.BELT_15)} N`]])}
      <p>Dengan beban ${BE.T2} N dan <i>μ</i> = ${BE.mu}, setiap setengah lilitan membagi gaya penahan dengan <i>e</i><sup>0.3π</sup> = ${f(Math.exp(BE.mu * Math.PI), 2)}. Beberapa lilitan dan satu tangan dapat menahan sebuah kapal: begitulah cara kerja cleat pelaut atau bolder di dermaga. Hukum yang sama menentukan seberapa kuat sabuk dapat memutar puli sebelum tergelincir.</p>`,
    cam: cam('belt', 1.8, { dist: 11 }), lit: 'belt', scene: 'belt', look: {},
    fig: "Tali yang dililitkan pada tiang",
  },
];

export const PLATES = {
  tilt: { text: "Gaya gesek (merah) membesar seiring kemiringan sampai mencapai batasnya μsN, pada sudut gesekan.",
    facts: s => { const p = M.tiltAt(M.T(s, 'tilt')); return [["<i>θ</i>", `${f(p.th)}°`], ["<i>F</i> yang dibutuhkan", `${f(p.F)} N`], ["<i>μ</i><sub>s</sub><i>N</i>", `${f(p.Fmax)} N`], ["tergelincir pada", `${f(TI.phi)}°`]]; } },
  tip: { text: "Saat dorongan membesar, gaya normal bergeser ke sudut depan. Gesekan habis lebih dulu.",
    facts: s => { const p = M.tipAt(M.T(s, 'tip')); return [["<i>P</i>", `${f(p.P)} N`], ["<i>x</i>", `${f(p.x, 2)} m`], ["tergelincir pada", `${f(TP.Pslip, 0)} N`], ["terguling pada", `${f(TP.Ptip)} N`]]; } },
  ladder: { text: "Gesekan yang dibutuhkan kaki tangga (merah) terhadap batas μN (tanda). Keduanya bertemu pada 59°.",
    facts: s => { const th = M.ladderAt(M.T(s, 'ladder')), r = M.ladderNeeds(th); return [["<i>θ</i>", `${f(th)}°`], ["<i>F</i><sub>A</sub> yang dibutuhkan", `${f(r.F)} N`], ["<i>μN</i><sub>A</sub>", `${f(r.Fmax, 0)} N`], ["<i>θ</i><sub>min</sub>", `${f(LA.thMin)}°`]]; } },
  wedge: { text: "Balok dan baji, dengan gesekan pada ketiga permukaan geser yang melawan gerakan.",
    facts: () => [["<i>N</i><sub>2</sub>", `${f(WE.N2, 2)} kN`], ["<i>P</i>", `${f(WE.P, 2)} kN`], ['smooth', `${f(WE.P0, 2)} kN`], ["untuk menarik keluar", `${f(-WE.Pout, 2)} kN`]] },
  belt: { text: "Tali, tiang, dan beban. Setiap radian lilitan memotong gaya penahan sebesar e^(−0.3).",
    facts: s => { const b = M.beltAt(M.T(s, 'belt')); return [["<i>β</i>", `${f(b / Math.PI, 2)}π`], ["<i>T</i><sub>2</sub>", `${BE.T2} N`], ["<i>T</i><sub>1</sub>", `${f(M.holdOf(b))} N`]]; } },
};
