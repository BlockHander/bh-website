// Chapter 2, page by page: water waves (linear wave theory). Text and charts on the left page; on the right, the
// camera, the lit thing and the scene. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample } from '../flow.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const W = M.SWELL, SH = M.SHALLOW, GR = M.GROUP, SO = M.SHOAL, TS = M.TSUNAMI;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Gelombang air", sub: "energi bergerak, air tetap",
    body: `
      <p class="lede">Gelombang alun menyeberangi samudra, tetapi air di dalamnya tidak. Setiap partikel air mengikuti lingkaran kecil dan kembali ke tempat semula; hanya <b>bentuk</b> dan <b>energi</b> yang terus merambat.</p>
      <p>Gambarnya adalah gelombang alun ${W.H} m dengan periode ${W.T} s: puncak-puncak berjarak ${f(W.L, 0)} m, bergerak dengan kecepatan ${f(W.c, 1)} m/s. Setiap titik adalah partikel air, berputar satu kali per gelombang. Yang merah ada di permukaan.</p>
      <p>Bab ini memakai <b>teori gelombang linear (Airy)</b>: gelombang kecil, sehingga kemiringan permukaan kecil, pada air yang selebihnya diam. Teori ini menjelaskan mengapa gelombang panjang menyalip gelombang pendek, mengapa tsunami menyeberangi samudra secepat pesawat jet, dan mengapa gelombang mencuram lalu pecah di pantai.</p>
      <p class="hintline">Gerakan digambar ${M.DRAW}× lebih besar daripada aslinya.</p>`,
    cam: cam('orbits', 23, { az: -12, el: 8 }), lit: 'swell', look: {}, scene: 'orbits',
    fig: "Partikel yang berputar di bawah gelombang alun",
  },
  {
    kicker: '2.1', title: "Menguraikan gelombang", sub: "tinggi, panjang, periode, kecepatan",
    body: `
      <p class="lede">Permukaan gelombang kecil adalah kosinus yang merambat:</p>
      <div class="eq">${tex(String.raw`\eta(x, t) = \frac{H}{2}\cos(kx - \omega t), \qquad k = \frac{2\pi}{\lambda},\quad \omega = \frac{2\pi}{T}`)}</div>
      <p><b>Tinggi</b> <i>H</i> diukur dari puncak ke lembah (${W.H} m), <b>panjang gelombang</b> λ dari puncak ke puncak (${f(W.L, 1)} m), dan <b>periode</b> <i>T</i> adalah waktu antara dua puncak yang melewati satu titik (${W.T} s). Puncak bergerak satu panjang gelombang setiap periode, sehingga kecepatannya, yaitu <b>kecepatan fase</b> atau cepat rambat, adalah</p>
      <div class="eq">${tex(String.raw`c = \frac{\lambda}{T} = \frac{\omega}{k} = ${f(W.c, 1)}\text{ m/s}`)}</div>
      <p><b>Kecuraman</b> <i>H</i>/λ = ${f(W.steep, 3)} adalah arti "kecil" di sini: teori linear berlaku selama nilainya beberapa persen.</p>
      <p class="hintline">Tinggi digambar sekitar 9× lebih besar daripada panjang.</p>`,
    cam: cam('anatomy', 23, { az: -6, el: 5 }), lit: 'crest', look: {}, scene: 'anatomy',
    fig: "Tinggi, panjang gelombang, dan puncak yang bergerak",
  },
  {
    kicker: '2.2', title: "Hubungan dispersi", sub: "gelombang panjang merambat lebih cepat",
    body: `
      <p class="lede">Gravitasi menarik puncak yang terangkat kembali ke bawah; kelembaman air membawanya melewati tinggi datar. Menyelesaikan persamaan Laplace untuk aliran di bawahnya, dengan keseimbangan itu di permukaan, mengaitkan frekuensi dengan bilangan gelombang dan kedalaman <i>h</i>:</p>
      <div class="eq">${tex(String.raw`\omega^2 = g k \tanh(kh)`)}</div>
      <p>Jadi kecepatan <i>c</i> = ω/<i>k</i> bergantung pada panjang gelombang: gelombang air bersifat <b>dispersif</b>. Dua batasnya:</p>
      <div class="eq">${tex(String.raw`kh \gg 1:\; c = \sqrt{\frac{g\lambda}{2\pi}} \qquad\quad kh \ll 1:\; c = \sqrt{g h}`)}</div>
      <p>Air dalam (<i>h</i> &gt; λ/2) tidak merasakan dasar: gelombang yang lebih panjang lebih cepat. Air dangkal (<i>h</i> &lt; λ/20) memperlambat setiap gelombang ke √(<i>gh</i>) yang sama. Pada papan ini, <i>h</i> = ${M.DISP_H} m: gelombang pendek mengikuti kurva air dalam, yang panjang mendatar di ${f(M.cShallow(M.DISP_H))} m/s. Gelombang alun ${W.T} s yang tiba di sini telah melambat menjadi ${f(M.DISP.swell)} m/s dan memendek menjadi ${f(M.DISP.swellL, 1)} m; periodenya tidak berubah.</p>`,
    cam: cam('disp', 25, { az: -6, el: 5, dx: 0.4 }), lit: 'disp', look: {}, scene: 'disp',
    fig: "Kecepatan gelombang terhadap panjang gelombang, kedalaman 10 m",
  },
  {
    kicker: '2.3', title: "Air dalam", sub: "lingkaran yang memudar seiring kedalaman",
    body: `
      <p class="lede">Di bawah gelombang air dalam, setiap partikel bergerak dalam lingkaran. Di permukaan, jari-jarinya <i>H</i>/2 = ${f(W.a, 1)} m dan kecepatannya ${tex.inline(String.raw`a\omega`)} = ${f(W.u)} m/s, jauh lebih kecil daripada ${f(W.c, 1)} m/s milik puncak. Di bawahnya, lingkaran mengecil secara eksponensial:</p>
      <div class="eq">${tex(String.raw`r(z) = \frac{H}{2}\,e^{kz} \qquad (z \le 0)`)}</div>
      <p>Setengah panjang gelombang ke bawah (${f(W.L / 2, 0)} m), orbitnya <i>e</i><sup>−π</sup> = ${f(100 * W.half, 1)}% dari orbit di permukaan: kapal selam di sana hampir tidak merasakan badai. Itu juga sebabnya "dalam" berarti <i>h</i> &gt; λ/2: dasar tidak terjangkau.</p>
      <p>Di air dalam <i>c</i> = <i>gT</i>/2π dan λ = <i>gT</i>²/2π, sehingga gelombang alun ${W.T} s panjangnya ${f(W.L, 0)} m. Ukur periode gelombang di pantai dan Anda tahu seberapa jauh dan secepat apa gelombang itu datang.</p>
      <div class="charts">${chart({ x0: 0, x1: 80, y0: 0, y1: 100, xlabel: "kedalaman di bawah permukaan (m)", ylabel: "ukuran orbit, % dari orbit permukaan", label: "Ukuran orbit terhadap kedalaman: penurunan eksponensial hingga 4 persen pada setengah panjang gelombang", h: 140,
        series: [{ pts: sample(d => 100 * M.decay(-d), 0, 80) }], marks: [[W.L / 2, 100 * W.half, 'λ/2', -10, -10]] })}</div>`,
    cam: cam('orbits', 20, { az: -4, el: 3 }), lit: 'decay', look: {}, scene: 'orbits',
    fig: "Orbit yang mengecil seiring kedalaman",
  },
  {
    kicker: '2.4', title: "Air dangkal dan tsunami", sub: "setiap gelombang pada √(gh)",
    body: `
      <p class="lede">Ketika gelombang jauh lebih panjang daripada kedalaman air, orbit mendatar menjadi <b>elips</b>. Air berayun bolak-balik hampir sama banyak di dasar seperti di atas, dan kecepatannya tidak lagi bergantung pada panjang gelombang. Pada paparan ${SH.h} m ini, gelombang ${SH.T} s panjangnya ${f(SH.L, 0)} m (<i>h</i>/λ = ${f(SH.ratio, 3)}) dan bergerak dengan ${f(SH.c, 2)} m/s; √(<i>gh</i>) memberi ${f(SH.cs, 2)} m/s.</p>
      <p><b>Tsunami</b>, yang dipicu gempa yang mengangkat dasar laut, dapat sepanjang seratus kilometer, sehingga samudra yang dalam pun tergolong dangkal baginya:</p>
      <table class="data"><tr><th></th><th>kedalaman</th><th><i>c</i> = √(<i>gh</i>)</th></tr>
        ${TS.map(t => `<tr><td>${t.where}</td><td>${t.h.toLocaleString('en-US')} m</td><td>${f(t.c, 0)} m/s = ${f(t.kmh, 0)} km/h</td></tr>`).join('')}</table>
      <p>Saat mencapai air dangkal, kecepatannya turun dari kecepatan pesawat penumpang menjadi kecepatan orang berlari. Bagian belakang menyusul bagian depan, gelombang memendek, dan energinya menumpuk menjadi ketinggian.</p>
      <p class="hintline">Gerakan menyamping digambar ${M.XDRAW}× lebih besar daripada aslinya.</p>`,
    cam: cam('shallow', 22, { az: -6, el: 4 }), lit: 'ellipses', look: {}, scene: 'shallow',
    fig: "Orbit pipih di paparan dangkal",
  },
  {
    kicker: '2.5', title: "Kecepatan grup", sub: "energi merambat dengan kecepatannya sendiri",
    body: `
      <p class="lede">Jumlahkan dua gelombang yang panjangnya sedikit berbeda dan keduanya berpelayangan: puncak-puncaknya terkelompok di bawah sebuah <b>selubung</b>. Setiap puncak merambat dengan kecepatan fase, tetapi selubung, dan bersamanya energi, merambat dengan <b>kecepatan grup</b>:</p>
      <div class="eq">${tex(String.raw`c_g = \frac{d\omega}{dk} = \frac{c}{2}\left(1 + \frac{2kh}{\sinh 2kh}\right)`)}</div>
      <p>Di air dalam <i>c</i><sub>g</sub> = <i>c</i>/2; di air dangkal <i>c</i><sub>g</sub> = <i>c</i>. Di sini, dua gelombang air dalam sepanjang ${f(GR.L1, 1)} m dan ${f(GR.L2, 1)} m: puncak bergerak dengan ${f(GR.c, 2)} m/s, selubung dengan ${f(GR.cg, 2)} m/s.</p>
      <p>Ikuti puncak merah: ia lahir di belakang sebuah grup, membesar saat melewati tengah, dan lenyap di depan. Gelombang alun dari badai yang jauh tiba sebagai grup semacam itu ("set"), dan energinya telah menyeberangi samudra dengan <i>c</i><sub>g</sub>, bukan <i>c</i>.</p>
      <p class="hintline">Ditampilkan ${GR.speed}× lebih cepat daripada aslinya; tinggi tidak sesuai skala.</p>`,
    cam: cam('group', 22, { az: -6, el: 4 }), lit: 'envelope', look: {}, scene: 'group',
    fig: "Puncak-puncak yang berlari melalui selubung yang lebih lambat",
  },
  {
    kicker: '2.6', title: "Pendangkalan dan pecahnya gelombang", sub: "lebih lambat, lebih pendek, lebih tinggi, lalu pecah",
    body: `
      <p class="lede">Saat mendekati pantai, gelombang mempertahankan periodenya tetapi melambat, sehingga memendek: gelombang ${SO.T} s ini panjangnya ${f(SO.L0, 0)} m di air sedalam ${SO.h0} m dan ${f(SO.Lb, 0)} m di tempat ia pecah. Fluks energinya, energi per luas dikali <i>c</i><sub>g</sub>, tidak punya tempat lain untuk pergi, sehingga saat <i>c</i><sub>g</sub> turun, tinggi gelombang naik:</p>
      <div class="eq">${tex(String.raw`H\sqrt{c_g} = \text{constant} \quad\Rightarrow\quad \frac{H}{H_0} = \sqrt{\frac{c_{g0}}{c_g}}`)}</div>
      <p>Gelombang pecah ketika ia tidak lagi sanggup menopang puncaknya. Di air dangkal itu terjadi ketika <i>H</i> ≈ ${SO.gamma}<i>h</i> (batas McCowan); di air dalam ketika kecuramannya melewati sekitar 1/7. Gelombang ${SO.H0} m ini tumbuh menjadi ${f(SO.Hb)} m dan pecah di air sedalam ${f(SO.hb)} m, ${f(SO.len - SO.xb, 0)} m dari garis pantai.</p>
      <div class="charts">${chart({ x0: 0, x1: SO.h0, y0: 0, y1: 2, xlabel: "kedalaman h (m)", ylabel: "tinggi gelombang H (m)", label: "Tinggi gelombang terhadap kedalaman saat mendangkal, dan garis pecah H = 0.78h", h: 140, xlabels: [0, SO.h0],
        series: [{ pts: sample(h => M.heightAt(h), SO.hb, SO.h0) }, { cls: 'trend', pts: [[0, 0], [2 / SO.gamma, 2]], tag: [1.5, SO.gamma * 1.5, "H = 0.78h"] }], marks: [[SO.hb, SO.Hb, 'breaks', 8, 4]] })}</div>`,
    cam: cam('shoal', 22, { az: -8, el: 4 }), lit: 'break', look: {}, scene: 'shoal',
    fig: "Gelombang yang mendangkal dan pecah di pantai",
  },
];

export const PLATES = {
  swell: { text: `Setiap partikel berputar satu kali mengelilingi lingkarannya per periode gelombang. Kecepatannya jauh lebih kecil daripada kecepatan puncak: bentuknya yang bergerak, bukan airnya.`,
    facts: () => [['T', `${W.T} s`], ["λ = gT²/2π", `${f(W.L, 1)} m`], ["c = λ/T", `${f(W.c, 2)} m/s`], ["kecepatan orbit aω", `${f(W.u, 2)} m/s`]] },
  decay: { text: `Orbit mengecil dengan faktor e setiap λ/2π kedalaman (${f(1 / W.k, 1)} m di sini).`,
    facts: () => [['k', `${f(W.k, 4)} 1/m`], ["pada 8 m", `${f(100 * M.decay(-8), 1)}%`], ["pada 28 m", `${f(100 * M.decay(-28), 1)}%`], ["pada λ/2", `${f(100 * W.half, 1)}%`]] },
  anatomy: { text: `Permukaan gelombang kecil: sebuah kosinus yang bergerak ke kanan.`,
    facts: () => [['H', `${W.H} m`], ['λ', `${f(W.L, 1)} m`], ['T', `${W.T} s`], ['H/λ', f(W.steep, 4)]] },
  crest: { text: `Sebuah puncak bergerak satu panjang gelombang dalam satu periode.`,
    facts: () => [["k = 2π/λ", `${f(W.k, 4)} 1/m`], ["ω = 2π/T", `${f(W.w, 4)} 1/s`], ["c = ω/k", `${f(W.c, 2)} m/s`]] },
  disp: { text: `Setiap panjang gelombang memiliki kecepatannya sendiri. Pada air 10 m, gelombang pendek tidak merasakan dasar dan mengikuti kurva air dalam; yang panjang dibatasi pada √(gh).`,
    facts: () => [['h', `${M.DISP_H} m`], ["λ = 20 m", `${f(M.cOfLambda(20, M.DISP_H), 2)} m/s`], ["λ = 100 m", `${f(M.cOfLambda(100, M.DISP_H), 2)} m/s`], ["λ = 300 m", `${f(M.cOfLambda(300, M.DISP_H), 2)} m/s`], ['√(gh)', `${f(M.cShallow(M.DISP_H), 2)} m/s`]] },
  limits: { text: `Garis air dalam naik tanpa henti sebagai √λ; garis air dangkal mendatar. Kurva sebenarnya meninggalkan yang pertama dan bergabung dengan yang kedua.`,
    facts: () => [["dalam, λ = 20 m", `${f(M.cDeep(20), 2)} m/s`], ["dangkal, h = 10 m", `${f(M.cShallow(M.DISP_H), 2)} m/s`]] },
  shallow: { text: `Gelombang panjang di paparan: kecepatannya ditentukan oleh kedalaman saja.`,
    facts: () => [['h', `${SH.h} m`], ['T', `${SH.T} s`], ['λ', `${f(SH.L, 1)} m`], ['c', `${f(SH.c, 2)} m/s`], ['√(gh)', `${f(SH.cs, 2)} m/s`]] },
  ellipses: { text: `Di dekat dasar, gerak vertikal lenyap (air tidak bisa menembus dasar), tetapi ayunan menyamping hampir sebesar di atas.`,
    facts: () => [0.4, 3.4].flatMap(z => { const [A, Bv] = M.ellipse(z); return [[`${f(z, 1)} m di atas dasar: ke samping`, `${f(A, 2)} m`], [`${f(z, 1)} m di atas dasar: naik turun`, `${f(Bv, 3)} m`]]; }) },
  group: { text: `Dua gelombang dengan panjang hampir sama dijumlahkan: di tempat puncak-puncaknya sejajar, jumlahnya tinggi; setengah pelayangan kemudian, keduanya saling meniadakan.`,
    facts: () => [["λ₁, λ₂", `${f(GR.L1, 1)} m, ${f(GR.L2, 1)} m`], ["satu kelompok", `panjang ${f(GR.packet, 0)} m`], ["puncak c", `${f(GR.c, 2)} m/s`]] },
  envelope: { text: `Selubung adalah pelayangan lambat antara kedua gelombang. Ia bergerak dengan Δω/Δk, kecepatan grup.`,
    facts: () => [['Δω/Δk', `${f(GR.cg, 2)} m/s`], ["c_g / c", f(GR.cg / GR.c, 3)]] },
  beach: { text: `Gelombang melambat dan memendek saat air mendangkal, dan tingginya bertambah untuk membawa fluks energi yang sama.`,
    facts: () => [["lepas pantai: h, H, λ", `${SO.h0} m, ${SO.H0} m, ${f(SO.L0, 1)} m`], ["saat pecah: h, H, λ", `${f(SO.hb, 2)} m, ${f(SO.Hb, 2)} m, ${f(SO.Lb, 1)} m`]] },
  break: { text: `Melewati garis ini, puncak mendahului air di bawahnya lalu tumpah atau menukik; gelombang yang pecah berlari ke pantai sebagai bor, tingginya bertahan mendekati 0.78h.`,
    facts: () => [["H / h saat pecah", f(SO.Hb / SO.hb, 3)], ["jarak dari pantai", `${f(SO.len - SO.xb, 1)} m`]] },
};
