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
    kicker: "Bab 7", title: "Geseran", sub: "daya yang hanya menolak balik sekuat yang perlu",
    body: `
      <p class="lede">Letakkan blok pada papan dan condongkan papan itu. Seketika tiada apa-apa berlaku: permukaan menolak balik sepanjang cerun cukup kuat untuk menahan blok. Kemudian, tiba-tiba, ia tergelincir.</p>
      <p>Itulah <b>geseran kering</b>. Selagi blok bertahan, daya geseran <i>F</i> ialah apa sahaja yang diperlukan oleh keseimbangan, sehingga had yang ditetapkan oleh daya normal <i>N</i>:</p>
      <div class="eq">${tex(String.raw`F \le \mu_s N \quad\text{(holding)}, \qquad F = \mu_k N \quad\text{(sliding)}`)}</div>
      <p><i>μ</i><sub>s</sub> ialah <b>pekali geseran statik</b>; <i>μ</i><sub>k</sub>, bagi permukaan yang sudah menggelongsor, biasanya kira-kira suku lebih kecil. Kedua-duanya tidak bergantung pada luas yang bersentuhan. Kayu pada kayu kira-kira 0.3 hingga 0.7.</p>
      <p>Pada satah itu, <i>F</i> = <i>W</i> sin <i>θ</i> dan <i>N</i> = <i>W</i> cos <i>θ</i>. Gelinciran bermula apabila <i>F</i> = <i>μ</i><sub>s</sub><i>N</i>, pada <b>sudut geseran statik</b>:</p>
      <div class="eq">${tex(String.raw`\tan\phi_s = \mu_s`)}</div>
      <p>Blok ${TI.m} kg ini (<i>W</i> = ${f(TI.W)} N) mempunyai <i>μ</i><sub>s</sub> = ${TI.mus}, maka ia tergelincir pada ${f(TI.phi, 1)}°, walau berapa pun beratnya. Di situ <i>N</i> = ${f(TI.W * Math.cos(M.rad(TI.phi)))} N dan <i>F</i> = ${f(TI.W * Math.sin(M.rad(TI.phi)))} N, tepat pada had.</p>`,
    cam: cam('tilt', 1.5, { dist: 13.5 }), lit: 'tilt', scene: 'tilt', look: {},
    fig: "Blok pada satah yang dicondongkan sehingga sudut geseran",
  },
  {
    kicker: '7.1', title: "Tergelincir atau terguling", sub: "dua cara kehilangan keseimbangan",
    body: `
      <p class="lede">Tolak peti dari sisi dan ia boleh gagal dalam dua cara: ia boleh <b>menggelongsor</b>, atau ia boleh <b>terguling</b> pada penjuru hadapannya. Cari tolakan bagi setiap satu, dan yang lebih kecil itulah yang berlaku.</p>
      <p>Peti ini beratnya ${TP.W} N, selebar ${TP.b} m, dan ditolak ${TP.h} m ke atas sisinya, dengan <i>μ</i><sub>s</sub> = ${TP.mus}.</p>
      <p><b>Tergelincir:</b> <i>N</i> = <i>W</i>, dan geseran mencapai had apabila</p>
      <div class="eq">${tex(String.raw`P = \mu_s W = 0.4(500) = 200\ \text{N}`)}</div>
      <p><b>Terguling:</b> pada ambang terguling, lantai hanya menyentuh pada penjuru hadapan, jadi <i>N</i> dan <i>F</i> bertindak di situ. Momen pada penjuru itu:</p>
      <div class="eq">${tex(String.raw`P(0.8) = 500(0.5) \;\Rightarrow\; P = 312.5\ \text{N}`)}</div>
      <p>200 N tiba dahulu, maka peti itu menggelongsor. Perhatikan <i>N</i>: apabila tolakan bertambah, garis tindakannya bergerak ke hadapan sebanyak <i>x</i> = <i>Ph</i>/<i>W</i>, mencapai ${f(TP.Pslip * TP.h / TP.W, 2)} m pada 200 N, masih di dalam separuh lebar 0.5 m.</p>
      <p>Tolak lebih tinggi daripada ${TP.hEq} m dan tolakan untuk terguling jatuh di bawah 200 N: maka ia terguling dahulu. Itulah sebabnya kotak tinggi ditolak pada bahagian bawah.</p>`,
    cam: cam('tip', 1.1, { dist: 13 }), lit: 'tip', scene: 'tip', look: {},
    fig: "Peti yang ditolak dari sisi",
  },
  {
    kicker: '7.2', title: "Tangga yang bersandar", sub: "sejauh mana ia boleh landai sebelum tergelincir?",
    body: `
      <p class="lede">Tangga ${LA.L} m yang beratnya ${LA.W} N bersandar pada dinding licin. Dinding hanya boleh menolak lurus ke luar, jadi geseran lantai sahaja menghalang kaki tangga daripada tergelincir keluar.</p>
      <p>Tiga persamaan, tiga anu: <i>N</i><sub>A</sub> dan <i>F</i><sub>A</sub> pada kaki, <i>N</i><sub>B</sub> pada dinding.</p>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ N_A = 150\ \text{N}, \qquad \Sigma M_A = 0:\ N_B\,L\sin\theta = W\,\tfrac{L}{2}\cos\theta`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ F_A = N_B = \frac{W}{2\tan\theta}`)}</div>
      <p>Pada 75° kaki tangga hanya memerlukan ${f(at75.F)} N daripada ${f(at75.Fmax, 0)} N yang boleh diberikan oleh lantai (<i>μ</i> = ${LA.mu}). Landaikan lagi dan keperluan itu bertambah. Ia sama dengan had apabila</p>
      <div class="eq">${tex(String.raw`\tan\theta = \frac{1}{2\mu} \;\Rightarrow\; \theta_\text{min} = 59.0^\circ`)}</div>
      <p>Panjang dan berat saling membatalkan: hanya <i>μ</i> yang menentukan sudut. Tangga sebenar diletakkan hampir 75° (naik 4 untuk setiap 1 larian), jauh daripada had itu.</p>`,
    cam: cam('ladder', 2.2, { dist: 20 }), lit: 'ladder', scene: 'ladder', look: {},
    fig: "Tangga yang dilandaikan sehingga tergelincir",
  },
  {
    kicker: '7.3', title: "Baji", sub: "tolakan kecil, angkatan besar",
    body: `
      <p class="lede"><b>Baji</b> menukar tolakan sisi menjadi angkatan yang besar. Di sini baji ${WE.a}° dipacu di bawah blok ${WE.W} kN yang ditahan dalam pemandu mencancang yang licin, dengan <i>μ</i><sub>s</sub> = ${WE.mu} pada kedua-dua permukaan baji.</p>
      <p>Lukis blok dan baji secara berasingan. Geseran pada setiap permukaan menentang gelinciran yang bakal berlaku. Blok sahaja, secara mencancang:</p>
      <div class="eq">${tex(String.raw`N_2\cos 10^\circ - 0.25\,N_2\sin 10^\circ = 8 \;\Rightarrow\; N_2 = 8.50\ \text{kN}`)}</div>
      <p>Baji, secara mencancang, memberikan <i>N</i><sub>3</sub> lantai = ${f(WE.N3, 0)} kN; secara mengufuk, tolakan yang diterimanya:</p>
      <div class="eq">${tex(String.raw`P = N_2(\sin 10^\circ + 0.25\cos 10^\circ) + 0.25\,N_3 = 5.57\ \text{kN}`)}</div>
      <p>Dengan permukaan licin, hanya ${f(WE.P0, 2)} kN diperlukan; geseran memakan kebanyakan usaha. Tetapi ia membayarnya balik: tarik tolakan itu dan baji kekal di tempatnya. Untuk mengeluarkannya, diperlukan tarikan ${f(-WE.Pout, 2)} kN. Baji itu <b>mengunci sendiri</b>, itulah sebabnya penahan pintu berfungsi.</p>`,
    cam: cam('wedge', 1.5, { dist: 15 }), lit: 'wedge', scene: 'wedge', look: {},
    fig: "Baji yang dipacu di bawah blok dalam pemandu",
  },
  {
    kicker: '7.4', title: "Geseran tali sawat", sub: "setiap lilitan menggandakan cengkaman",
    body: `
      <p class="lede">Lilitkan tali pada tiang dan tarik. Tegangan berubah sepanjang lilitan, kerana geseran menahan sedikit pada setiap titik. Menjumlahkan bahagian-bahagian itu memberikan</p>
      <div class="eq">${tex(String.raw`T_2 = T_1\,e^{\mu\beta}`)}</div>
      <p><i>T</i><sub>2</sub> ialah tegangan yang lebih besar, pada sisi yang ke arahnya tali akan tergelincir, dan <i>β</i> ialah sudut lilitan <b>dalam radian</b>. Jejari tiang tidak muncul.</p>
      ${tbl(['wrap', "<i>β</i>", "menahan <i>T</i><sub>1</sub>"], [["setengah lilitan", 'π', `${f(M.holdOf(Math.PI))} N`], ["satu pusingan", '2π', `${f(M.BELT_1)} N`], ["satu setengah", '3π', `${f(M.BELT_15)} N`]])}
      <p>Dengan beban ${BE.T2} N dan <i>μ</i> = ${BE.mu}, setiap setengah lilitan membahagi daya penahan dengan <i>e</i><sup>0.3π</sup> = ${f(Math.exp(BE.mu * Math.PI), 2)}. Beberapa lilitan dan sebelah tangan boleh menahan sebuah kapal: begitulah cara kerja pengikat tali pelaut atau bolard dermaga. Hukum yang sama menentukan sekuat mana tali sawat boleh memacu takal sebelum tergelincir.</p>`,
    cam: cam('belt', 1.8, { dist: 11 }), lit: 'belt', scene: 'belt', look: {},
    fig: "Tali yang dililit pada tiang",
  },
];

export const PLATES = {
  tilt: { text: "Geseran (merah) bertambah dengan kecondongan sehingga mencapai had μsN, pada sudut geseran.",
    facts: s => { const p = M.tiltAt(M.T(s, 'tilt')); return [["<i>θ</i>", `${f(p.th)}°`], ["<i>F</i> diperlukan", `${f(p.F)} N`], ["<i>μ</i><sub>s</sub><i>N</i>", `${f(p.Fmax)} N`], ["tergelincir pada", `${f(TI.phi)}°`]]; } },
  tip: { text: "Apabila tolakan bertambah, daya normal bergerak ke arah penjuru hadapan. Geseran habis dahulu.",
    facts: s => { const p = M.tipAt(M.T(s, 'tip')); return [["<i>P</i>", `${f(p.P)} N`], ["<i>x</i>", `${f(p.x, 2)} m`], ["tergelincir pada", `${f(TP.Pslip, 0)} N`], ["hujung pada", `${f(TP.Ptip)} N`]]; } },
  ladder: { text: "Geseran yang diperlukan oleh kaki (merah) berbanding had μN (tanda). Kedua-duanya bertemu pada 59°.",
    facts: s => { const th = M.ladderAt(M.T(s, 'ladder')), r = M.ladderNeeds(th); return [["<i>θ</i>", `${f(th)}°`], ["<i>F</i><sub>A</sub> diperlukan", `${f(r.F)} N`], ["<i>μN</i><sub>A</sub>", `${f(r.Fmax, 0)} N`], ["<i>θ</i><sub>min</sub>", `${f(LA.thMin)}°`]]; } },
  wedge: { text: "Blok dan baji, dengan geseran pada ketiga-tiga permukaan gelongsor menentang gerakan.",
    facts: () => [["<i>N</i><sub>2</sub>", `${f(WE.N2, 2)} kN`], ["<i>P</i>", `${f(WE.P, 2)} kN`], ['smooth', `${f(WE.P0, 2)} kN`], ["untuk ditarik keluar", `${f(-WE.Pout, 2)} kN`]] },
  belt: { text: "Tali, tiang dan beban. Setiap radian lilitan mengurangkan daya penahan sebanyak e^(−0.3).",
    facts: s => { const b = M.beltAt(M.T(s, 'belt')); return [["<i>β</i>", `${f(b / Math.PI, 2)}π`], ["<i>T</i><sub>2</sub>", `${BE.T2} N`], ["<i>T</i><sub>1</sub>", `${f(M.holdOf(b))} N`]]; } },
};
