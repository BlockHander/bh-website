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
    kicker: "Bab 2", title: "Gelombang air", sub: "tenaga bergerak, air kekal",
    body: `
      <p class="lede">Alun merentasi lautan, tetapi air di dalamnya tidak. Setiap bungkal bergerak dalam gelung kecil dan kembali ke tempat asalnya; hanya <b>bentuk</b> dan <b>tenaga</b> yang terus merambat.</p>
      <p>Rajah ini ialah alun ${W.H} m dengan tempoh ${W.T} s: puncak berjarak ${f(W.L, 0)} m, bergerak pada ${f(W.c, 1)} m/s. Setiap titik ialah bungkal air, berpusing sekali bagi setiap gelombang. Titik merah berada di permukaan.</p>
      <p>Bab ini menggunakan <b>teori gelombang linear (Airy)</b>: gelombang kecil, jadi cerun permukaan kecil, pada air yang selainnya tenang. Ia menerangkan mengapa gelombang panjang memintas gelombang pendek, mengapa tsunami merentasi lautan pada laju jet, dan mengapa gelombang mencuram dan pecah di pantai.</p>
      <p class="hintline">Gerakan dilukis ${M.DRAW}× lebih besar daripada sebenarnya.</p>
`,
    cam: cam('orbits', 23, { az: -12, el: 8 }), lit: 'swell', look: {}, scene: 'orbits',
    fig: "Bungkal berpusing di bawah alun",
  },
  {
    kicker: '2.1', title: "Memerihalkan gelombang", sub: "tinggi, panjang, tempoh, laju",
    body: `
      <p class="lede">Permukaan gelombang kecil ialah kosinus yang bergerak:</p>
      <div class="eq">${tex(String.raw`\eta(x, t) = \frac{H}{2}\cos(kx - \omega t), \qquad k = \frac{2\pi}{\lambda},\quad \omega = \frac{2\pi}{T}`)}</div>
      <p><b>Tinggi</b> <i>H</i> ialah dari puncak ke lembangan (${W.H} m), <b>panjang gelombang</b> λ dari puncak ke puncak (${f(W.L, 1)} m), <b>tempoh</b> <i>T</i> ialah masa antara puncak yang melalui satu titik (${W.T} s). Puncak bergerak satu panjang gelombang setiap tempoh, jadi lajunya, <b>laju fasa</b> atau celerity, ialah</p>
      <div class="eq">${tex(String.raw`c = \frac{\lambda}{T} = \frac{\omega}{k} = ${f(W.c, 1)}\text{ m/s}`)}</div>
      <p><b>Kecuraman</b> <i>H</i>/λ = ${f(W.steep, 3)} ialah maksud “kecil” di sini: teori linear berlaku selagi ia beberapa peratus.</p>
      <p class="hintline">Tinggi dilukis kira-kira 9× lebih tinggi daripada panjang.</p>
`,
    cam: cam('anatomy', 23, { az: -6, el: 5 }), lit: 'crest', look: {}, scene: 'anatomy',
    fig: "Tinggi, panjang gelombang dan puncak yang bergerak",
  },
  {
    kicker: '2.2', title: "Hubungan serakan", sub: "gelombang panjang bergerak lebih laju",
    body: `
      <p class="lede">Graviti menarik puncak yang terangkat kembali ke bawah; inersia air membawanya melepasi aras. Menyelesaikan persamaan Laplace untuk aliran di bawahnya, dengan imbangan itu di permukaan, mengaitkan frekuensi dengan nombor gelombang dan kedalaman <i>h</i>:</p>
      <div class="eq">${tex(String.raw`\omega^2 = g k \tanh(kh)`)}</div>
      <p>Jadi laju <i>c</i> = ω/<i>k</i> bergantung pada panjang gelombang: gelombang air bersifat <b>serakan</b>. Dua had:</p>
      <div class="eq">${tex(String.raw`kh \gg 1:\; c = \sqrt{\frac{g\lambda}{2\pi}} \qquad\quad kh \ll 1:\; c = \sqrt{g h}`)}</div>
      <p>Air dalam (<i>h</i> &gt; λ/2) tidak merasai dasar: gelombang yang lebih panjang lebih laju. Air cetek (<i>h</i> &lt; λ/20) memperlahankan setiap gelombang kepada √(<i>gh</i>) yang sama. Pada papan, <i>h</i> = ${M.DISP_H} m: gelombang pendek mengikuti lengkung dalam, yang panjang mendatar pada ${f(M.cShallow(M.DISP_H))} m/s. Alun ${W.T} s yang tiba di sini telah memperlahan kepada ${f(M.DISP.swell)} m/s dan memendek kepada ${f(M.DISP.swellL, 1)} m; tempohnya tidak berubah.</p>
`,
    cam: cam('disp', 25, { az: -6, el: 5, dx: 0.4 }), lit: 'disp', look: {}, scene: 'disp',
    fig: "Laju gelombang melawan panjang gelombang, sedalam 10 m",
  },
  {
    kicker: '2.3', title: "Air dalam", sub: "bulatan yang pudar mengikut kedalaman",
    body: `
      <p class="lede">Di bawah gelombang air dalam, setiap bungkal bergerak dalam bulatan. Di permukaan, jejarinya ialah <i>H</i>/2 = ${f(W.a, 1)} m dan lajunya ${tex.inline(String.raw`a\omega`)} = ${f(W.u)} m/s, jauh lebih kecil daripada ${f(W.c, 1)} m/s bagi puncak. Ke bawah, bulatan mengecil secara eksponen:</p>
      <div class="eq">${tex(String.raw`r(z) = \frac{H}{2}\,e^{kz} \qquad (z \le 0)`)}</div>
      <p>Setengah panjang gelombang ke bawah (${f(W.L / 2, 0)} m), orbitnya ialah <i>e</i><sup>−π</sup> = ${f(100 * W.half, 1)}% daripada orbit permukaan: kapal selam di situ hampir tidak merasai ribut. Itu juga sebabnya “dalam” bermaksud <i>h</i> &gt; λ/2: dasar di luar jangkauan.</p>
      <p>Dalam air dalam, <i>c</i> = <i>gT</i>/2π dan λ = <i>gT</i>²/2π, jadi alun ${W.T} s sepanjang ${f(W.L, 0)} m. Ukur tempoh gelombang di pantai dan anda tahu sejauh mana dan sepantas mana ia telah datang.</p>
      <div class="charts">${chart({ x0: 0, x1: 80, y0: 0, y1: 100, xlabel: "kedalaman di bawah permukaan (m)", ylabel: "saiz orbit, % daripada saiz permukaan", label: "Saiz orbit melawan kedalaman: kejatuhan eksponen kepada 4 peratus pada setengah panjang gelombang", h: 140,
        series: [{ pts: sample(d => 100 * M.decay(-d), 0, 80) }], marks: [[W.L / 2, 100 * W.half, 'λ/2', -10, -10]] })}</div>
`,
    cam: cam('orbits', 20, { az: -4, el: 3 }), lit: 'decay', look: {}, scene: 'orbits',
    fig: "Orbit mengecil mengikut kedalaman",
  },
  {
    kicker: '2.4', title: "Air cetek dan tsunami", sub: "setiap gelombang pada √(gh)",
    body: `
      <p class="lede">Apabila gelombang jauh lebih panjang daripada kedalaman air, orbit menjadi pipih menjadi <b>elips</b>. Air berayun ke depan dan ke belakang hampir sama banyak di dasar seperti di atas, dan laju tidak lagi bergantung pada panjang gelombang. Pada pentas ${SH.h} m ini, gelombang ${SH.T} s sepanjang ${f(SH.L, 0)} m (<i>h</i>/λ = ${f(SH.ratio, 3)}) dan bergerak pada ${f(SH.c, 2)} m/s; √(<i>gh</i>) memberikan ${f(SH.cs, 2)} m/s.</p>
      <p><b>Tsunami</b>, yang dicetuskan oleh gempa bumi yang mengangkat dasar laut, boleh sepanjang seratus kilometer, jadi lautan dalam pun cetek baginya:</p>
      <table class="data"><tr><th></th><th>kedalaman</th><th><i>c</i> = √(<i>gh</i>)</th></tr>
        ${TS.map(t => `<tr><td>${t.where}</td><td>${t.h.toLocaleString('en-US')} m</td><td>${f(t.c, 0)} m/s = ${f(t.kmh, 0)} km/j</td></tr>`).join('')}</table>
      <p>Apabila ia sampai ke air cetek, ia memperlahan daripada laju kapal terbang penumpang kepada laju orang berlari. Bahagian belakang mengejar bahagian hadapan, gelombang memendek, dan tenaganya menimbun menjadi ketinggian.</p>
      <p class="hintline">Gerakan sisi dilukis ${M.XDRAW}× lebih besar daripada sebenarnya.</p>
`,
    cam: cam('shallow', 22, { az: -6, el: 4 }), lit: 'ellipses', look: {}, scene: 'shallow',
    fig: "Orbit pipih pada pentas cetek",
  },
  {
    kicker: '2.5', title: "Halaju kumpulan", sub: "tenaga bergerak pada lajunya sendiri",
    body: `
      <p class="lede">Tambahkan dua gelombang yang panjangnya sedikit berbeza dan ia berdenyut: puncak berkumpul di bawah <b>sampul</b>. Setiap puncak bergerak pada laju fasa, tetapi sampul, dan bersamanya tenaga, bergerak pada <b>halaju kumpulan</b>:</p>
      <div class="eq">${tex(String.raw`c_g = \frac{d\omega}{dk} = \frac{c}{2}\left(1 + \frac{2kh}{\sinh 2kh}\right)`)}</div>
      <p>Dalam air dalam, <i>c</i><sub>g</sub> = <i>c</i>/2; dalam air cetek, <i>c</i><sub>g</sub> = <i>c</i>. Di sini, dua gelombang air dalam sepanjang ${f(GR.L1, 1)} m dan ${f(GR.L2, 1)} m: puncak bergerak pada ${f(GR.c, 2)} m/s, sampul pada ${f(GR.cg, 2)} m/s.</p>
      <p>Ikuti puncak merah: ia lahir di belakang kumpulan, membesar apabila melepasi bahagian tengah dan lenyap di hadapan. Alun daripada ribut yang jauh tiba sebagai kumpulan sedemikian (“set”), dan tenaganya telah merentasi lautan pada <i>c</i><sub>g</sub>, bukan <i>c</i>.</p>
      <p class="hintline">Ditunjukkan ${GR.speed}× lebih laju daripada sebenar; tinggi tidak mengikut skala.</p>
`,
    cam: cam('group', 22, { az: -6, el: 4 }), lit: 'envelope', look: {}, scene: 'group',
    fig: "Puncak berlari melalui sampul yang lebih perlahan",
  },
  {
    kicker: '2.6', title: "Pendangkalan dan pemecahan", sub: "lebih perlahan, lebih pendek, lebih tinggi, lalu pecah",
    body: `
      <p class="lede">Apabila menghampiri pantai, gelombang mengekalkan tempohnya tetapi memperlahan, jadi ia memendek: gelombang ${SO.T} s ini sepanjang ${f(SO.L0, 0)} m dalam air ${SO.h0} m dan sepanjang ${f(SO.Lb, 0)} m di tempat ia pecah. Fluks tenaganya, tenaga per luas darab <i>c</i><sub>g</sub>, tiada tempat untuk pergi, jadi apabila <i>c</i><sub>g</sub> menurun, tingginya meningkat:</p>
      <div class="eq">${tex(String.raw`H\sqrt{c_g} = \text{constant} \quad\Rightarrow\quad \frac{H}{H_0} = \sqrt{\frac{c_{g0}}{c_g}}`)}</div>
      <p>Gelombang pecah apabila ia tidak lagi dapat menyokong puncaknya. Dalam air cetek itu berlaku apabila <i>H</i> ≈ ${SO.gamma}<i>h</i> (had McCowan); dalam air dalam apabila kecuraman melepasi kira-kira 1/7. Gelombang ${SO.H0} m ini membesar kepada ${f(SO.Hb)} m dan pecah dalam air ${f(SO.hb)} m, ${f(SO.len - SO.xb, 0)} m dari garis pantai.</p>
      <div class="charts">${chart({ x0: 0, x1: SO.h0, y0: 0, y1: 2, xlabel: "kedalaman h (m)", ylabel: "tinggi gelombang H (m)", label: "Tinggi gelombang melawan kedalaman ketika mendangkal, dan garis pemecahan H = 0.78h", h: 140, xlabels: [0, SO.h0],
        series: [{ pts: sample(h => M.heightAt(h), SO.hb, SO.h0) }, { cls: 'trend', pts: [[0, 0], [2 / SO.gamma, 2]], tag: [1.5, SO.gamma * 1.5, "H = 0.78h"] }], marks: [[SO.hb, SO.Hb, 'breaks', 8, 4]] })}</div>
`,
    cam: cam('shoal', 22, { az: -8, el: 4 }), lit: 'break', look: {}, scene: 'shoal',
    fig: "Gelombang mendangkal dan pecah di pantai",
  },
];

export const PLATES = {
  swell: { text: `Setiap bungkal bergerak sekali mengelilingi gelungnya bagi setiap tempoh gelombang. Lajunya jauh lebih kecil daripada laju puncak: bentuk itu bergerak, air tidak.`,
    facts: () => [['T', `${W.T} s`], ["λ = gT²/2π", `${f(W.L, 1)} m`], ["c = λ/T", `${f(W.c, 2)} m/s`], ["laju orbit aω", `${f(W.u, 2)} m/s`]] },
  decay: { text: `Orbit mengecil dengan faktor e bagi setiap λ/2π kedalaman (${f(1 / W.k, 1)} m di sini).`,
    facts: () => [['k', `${f(W.k, 4)} 1/m`], ["pada 8 m", `${f(100 * M.decay(-8), 1)}%`], ["pada 28 m", `${f(100 * M.decay(-28), 1)}%`], ["pada λ/2", `${f(100 * W.half, 1)}%`]] },
  anatomy: { text: `Permukaan gelombang kecil: kosinus yang bergerak ke kanan.`,
    facts: () => [['H', `${W.H} m`], ['λ', `${f(W.L, 1)} m`], ['T', `${W.T} s`], ['H/λ', f(W.steep, 4)]] },
  crest: { text: `Puncak bergerak satu panjang gelombang dalam satu tempoh.`,
    facts: () => [["k = 2π/λ", `${f(W.k, 4)} 1/m`], ["ω = 2π/T", `${f(W.w, 4)} 1/s`], ["c = ω/k", `${f(W.c, 2)} m/s`]] },
  disp: { text: `Setiap panjang gelombang mempunyai lajunya sendiri. Pada air sedalam 10 m, gelombang pendek tidak merasai dasar dan mengikut lengkung dalam; yang panjang terhad kepada √(gh).`,
    facts: () => [['h', `${M.DISP_H} m`], ["λ = 20 m", `${f(M.cOfLambda(20, M.DISP_H), 2)} m/s`], ["λ = 100 m", `${f(M.cOfLambda(100, M.DISP_H), 2)} m/s`], ["λ = 300 m", `${f(M.cOfLambda(300, M.DISP_H), 2)} m/s`], ['√(gh)', `${f(M.cShallow(M.DISP_H), 2)} m/s`]] },
  limits: { text: `Garis air dalam meningkat tanpa had sebagai √λ; garis air cetek mendatar. Lengkung sebenar meninggalkan yang pertama dan bertemu yang kedua.`,
    facts: () => [["dalam, λ = 20 m", `${f(M.cDeep(20), 2)} m/s`], ["cetek, h = 10 m", `${f(M.cShallow(M.DISP_H), 2)} m/s`]] },
  shallow: { text: `Gelombang panjang pada pentas: laju ditetapkan oleh kedalaman sahaja.`,
    facts: () => [['h', `${SH.h} m`], ['T', `${SH.T} s`], ['λ', `${f(SH.L, 1)} m`], ['c', `${f(SH.c, 2)} m/s`], ['√(gh)', `${f(SH.cs, 2)} m/s`]] },
  ellipses: { text: `Berhampiran dasar, gerakan menegak lenyap (air tidak dapat menembusi lantai), tetapi sapuan sisi hampir sebesar di atas.`,
    facts: () => [0.4, 3.4].flatMap(z => { const [A, Bv] = M.ellipse(z); return [[`${f(z, 1)} m di atas dasar: melintang`, `${f(A, 2)} m`], [`${f(z, 1)} m di atas dasar: naik turun`, `${f(Bv, 3)} m`]]; }) },
  group: { text: `Dua gelombang yang hampir sama panjang, ditambah: di tempat puncaknya sejajar, jumlahnya tinggi; setengah denyutan kemudian, keduanya saling membatalkan.`,
    facts: () => [["λ₁, λ₂", `${f(GR.L1, 1)} m, ${f(GR.L2, 1)} m`], ["satu kumpulan", `${f(GR.packet, 0)} m panjang`], ["puncak c", `${f(GR.c, 2)} m/s`]] },
  envelope: { text: `Sampul ialah denyutan perlahan antara dua gelombang. Ia bergerak pada Δω/Δk, halaju kumpulan.`,
    facts: () => [['Δω/Δk', `${f(GR.cg, 2)} m/s`], ["c_g / c", f(GR.cg / GR.c, 3)]] },
  beach: { text: `Gelombang memperlahan dan memendek apabila air mendangkal, dan tingginya bertambah untuk membawa fluks tenaga yang sama.`,
    facts: () => [["lepas pantai: h, H, λ", `${SO.h0} m, ${SO.H0} m, ${f(SO.L0, 1)} m`], ["pada pemecahan: h, H, λ", `${f(SO.hb, 2)} m, ${f(SO.Hb, 2)} m, ${f(SO.Lb, 1)} m`]] },
  break: { text: `Melepasi garis ini, puncak memintas air di bawahnya dan tumpah atau terjun; gelombang yang pecah berlari ke pantai sebagai ombak pecah, tingginya kekal hampir 0.78h.`,
    facts: () => [["H / h pada pemecahan", f(SO.Hb / SO.hb, 3)], ["jarak dari pantai", `${f(SO.len - SO.xb, 1)} m`]] },
};
