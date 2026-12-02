// Chapter 1, page by page: open-channel flow (rivers, canals, spillways). Text and charts on the left page; on the
// right, the camera, the lit thing and the scene. It builds on Fluids (Bernoulli, the momentum equation) and does not
// repeat them. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample } from '../flow.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const [SL, FA] = M.STREAMS, G = M.GATE, J = M.JUMP, C = M.CH, Wr = M.WEIR;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Saluran terbuka", sub: "air dengan permukaan bebas",
    body: `
      <p class="lede">Dalam pipa, air memenuhi penampang dan tekananlah yang mendorongnya. Di sungai, kanal, atau pelimpah, bagian atasnya terbuka ke udara: <b>gravitasi</b> yang menggerakkan aliran, dan kedalamannya bebas berubah.</p>
      <p>Kebebasan itulah yang membuat saluran menarik. Debit yang sama dapat mengalir cepat dan dangkal atau lambat dan dalam, dan peralihan dari yang satu ke yang lain bisa sangat dahsyat. Pada gambar, air datang sedalam ${f(J.y1, 1)} m dengan kecepatan ${f(J.V1, 0)} m/s, lalu tiba-tiba berdiri menjadi pusaran turbulen sedalam ${f(J.y2)} m: sebuah <b>loncatan hidrolik</b>.</p>
      <p>Bab ini memakai dua alat dari Fluida, yaitu energi sepanjang aliran (Bernoulli) dan neraca momentum pada volume atur, ditambah satu bilangan baru: <b>bilangan Froude</b>, yang membandingkan kecepatan aliran dengan kecepatan gelombang permukaan.</p>
      <p class="hintline">Ditampilkan pada seperempat kecepatan sebenarnya, dengan kedalaman tiga kali lebih tinggi daripada aslinya. Klik air untuk melihat angkanya.</p>`,
    cam: cam('jump', 24, { az: -14, el: 10 }), lit: 'jump', look: {}, scene: 'jump',
    fig: "Cepat dan dangkal, lalu lambat dan dalam",
  },
  {
    kicker: '1.1', title: "Bilangan Froude", sub: "bisakah riak merambat ke hulu?",
    body: `
      <p class="lede">Jatuhkan kerikil ke air tenang sedalam <i>y</i> dan riaknya menyebar dengan kecepatan gelombang air dangkal ${tex.inline(String.raw`c = \sqrt{gy}`)}. Di sungai, riak itu juga terbawa dengan kecepatan aliran <i>V</i>. Perbandingan keduanya adalah <b>bilangan Froude</b>:</p>
      <div class="eq">${tex(String.raw`\mathrm{Fr} = \frac{V}{\sqrt{g y}}`)}</div>
      <table class="data">
        <tr><th></th><th><i>V</i></th><th><i>y</i></th><th><i>c</i></th><th>Fr</th></tr>
        ${M.STREAMS.map(s => `<tr><td>${s.name}</td><td>${f(s.V, 1)} m/s</td><td>${f(s.y, 1)} m</td><td>${f(s.c)} m/s</td><td>${f(s.Fr)}</td></tr>`).join('')}
      </table>
      <p>Pada sungai yang lambat (Fr &lt; 1, <b>subkritis</b>), tepi hulu setiap cincin masih merayap ke hulu dengan kecepatan ${f(-SL.up)} m/s: apa yang terjadi di hilir dapat dirasakan di hulu. Pada sungai yang cepat (Fr &gt; 1, <b>superkritis</b>), setiap cincin tersapu; cincin-cincin itu mengisi sebuah baji dengan setengah sudut ${tex.inline(String.raw`\sin^{-1}(1/\mathrm{Fr})`)} = ${f(FA.wedge * 180 / Math.PI, 1)}°, seperti kerucut dentuman sonik.</p>
      <p>Jadi aliran subkritis dikendalikan dari hilir (bendungan, pintu), sedangkan aliran superkritis dikendalikan dari hulu.</p>`,
    cam: cam('froude', 22, { el: 28 }), lit: 'fast', look: {}, scene: 'froude',
    fig: "Riak pada sungai lambat dan sungai cepat",
  },
  {
    kicker: '1.2', title: "Energi spesifik", sub: "satu debit, dua kedalaman",
    body: `
      <p class="lede">Diukur dari dasar saluran, energi per satuan berat aliran adalah kedalamannya ditambah tinggi kecepatannya. Dengan debit <i>q</i> per meter lebar, <i>V</i> = <i>q</i>/<i>y</i>:</p>
      <div class="eq">${tex(String.raw`E = y + \frac{V^2}{2g} = y + \frac{q^2}{2 g y^2}`)}</div>
      <p>Untuk <i>q</i> = ${f(M.Q1, 1)} m²/s, kurva itu memiliki nilai terkecil. Menetapkan <i>dE</i>/<i>dy</i> = 0 memberikan <b>kedalaman kritis</b>, tempat Fr = 1:</p>
      <div class="eq">${tex(String.raw`y_c = \left(\frac{q^2}{g}\right)^{1/3} = ${f(M.YC, 3)}\text{ m}, \qquad E_\text{min} = \tfrac32 y_c = ${f(M.EMIN, 3)}\text{ m}`)}</div>
      <p>Setiap <i>E</i> yang lebih besar dapat dialirkan pada dua <b>kedalaman alternatif</b>, satu subkritis dan satu superkritis. Pintu sorong menukar yang satu dengan yang lain dengan hampir tanpa kehilangan: ${f(G.y1, 3)} m pada ${f(G.V1)} m/s di hulu (Fr ${f(G.Fr1)}), ${f(G.y2, 3)} m pada ${f(G.V2)} m/s di bawah pintu (Fr ${f(G.Fr2)}), keduanya dengan <i>E</i> = ${f(G.E, 1)} m.</p>
      <p>Pancaran yang keluar dari pintu menyempit menjadi sekitar ${G.Cc} dari bukaannya, sehingga pintu berdiri ${f(G.a, 2)} m di atas dasar.</p>`,
    cam: cam('curve', 31, { dx: 4.0, az: -6 }), lit: 'alternate', look: {}, scene: 'energy',
    fig: "Kurva energi spesifik, dan sebuah pintu sorong",
  },
  {
    kicker: '1.3', title: "Loncatan hidrolik", sub: "momentum yang menentukan, energi yang hilang",
    body: `
      <p class="lede">Ketika aliran cepat dan dangkal bertemu air yang lebih lambat di hilir, ia tidak bisa menyatu dengan mulus. Ia melompat. Energi tidak kekal melalui pusaran, tetapi neraca momentum dari Fluida tetap berlaku: per meter lebar, dorongan hidrostatis pada kedua ujung mengubah fluks momentum. Itu memberikan <b>kedalaman konjugasi</b>:</p>
      <div class="eq">${tex(String.raw`\frac{y_2}{y_1} = \tfrac12\left(\sqrt{1 + 8\,\mathrm{Fr}_1^2} - 1\right)`)}</div>
      <p>Di sini <i>y</i><sub>1</sub> = ${f(J.y1, 1)} m pada ${f(J.V1, 0)} m/s, sehingga Fr<sub>1</sub> = ${f(J.Fr1)} dan <i>y</i><sub>2</sub> = ${f(J.y2, 3)} m, mengalir pada ${f(J.V2)} m/s (Fr<sub>2</sub> = ${f(J.Fr2)}).</p>
      <p>Garis energi turun dari ${f(J.E1, 3)} m menjadi ${f(J.E2, 3)} m. Tinggi tekan yang hilang adalah</p>
      <div class="eq">${tex(String.raw`h_L = \frac{(y_2 - y_1)^3}{4\,y_1 y_2} = ${f(J.loss, 3)}\text{ m}`)}</div>
      <p>${f(J.frac * 100, 0)}% dari energi yang masuk, sekitar ${f(J.power / 1000, 1)} kW untuk setiap meter lebar, berubah menjadi turbulensi dan panas. Itulah sebabnya pelimpah berakhir pada kolam olak: loncatan adalah tempat paling aman untuk membuang energi.</p>`,
    cam: cam('jump', 22, { az: -6, el: 5 }), lit: 'eline', look: {}, scene: 'jump',
    fig: "Garis energi turun melintasi loncatan",
  },
  {
    kicker: '1.4', title: "Aliran seragam", sub: "Persamaan Manning",
    body: `
      <p class="lede">Jauh dari pintu dan loncatan, saluran yang panjang menetap pada kedalaman tetap, yaitu <b>kedalaman normal</b>, tempat tarikan gravitasi sepanjang kemiringan <i>S</i> tepat diimbangi gesekan pada dinding basah. Para insinyur menentukan ukuran saluran dengan rumus empiris Manning (satuan SI):</p>
      <div class="eq">${tex(String.raw`V = \frac{1}{n} R_h^{2/3} S^{1/2}, \qquad R_h = \frac{A}{P}`)}</div>
      <p><b>Jari-jari hidrolis</b> <i>R</i><sub>h</sub> adalah luas aliran dibagi <b>keliling basah</b>. Untuk saluran beton ini (<i>n</i> = ${C.n}), lebar ${f(C.b, 1)} m, dalam ${f(C.y, 1)} m, turun ${f(C.S * 1000, 0)} m per km: <i>A</i> = ${f(C.A, 1)} m², <i>P</i> = ${f(C.P, 1)} m, <i>R</i><sub>h</sub> = ${f(C.R, 3)} m, sehingga <i>V</i> = ${f(C.V)} m/s dan <i>Q</i> = ${f(C.Q)} m³/s, subkritis (Fr = ${f(C.Fr)}).</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 3.5, xlabel: "kedalaman y (m)", ylabel: "debit Q (m³/s)", cursors: ['manning'], label: "Debit terhadap kedalaman di saluran: Q naik lebih cepat daripada y", h: 150,
        series: [{ pts: sample(y => M.manning(C.b, y).Q, 0.01, 1) }], marks: [[C.y, C.Q, `${f(C.Q)} m³/s`]] })}</div>
      <p class="hintline">Kedalaman naik dan turun; angka bacaan mengikutinya.</p>`,
    cam: cam('manning', 13, { az: -8, el: 5 }), lit: 'perimeter', look: {}, scene: 'manning',
    fig: "Luas aliran dan keliling basah",
  },
  {
    kicker: '1.5', title: "Mengukur aliran", sub: "bendung ambang tajam",
    body: `
      <p class="lede">Untuk mengukur debit saluran, buat air tercurah di atas pelat tipis. Air di hulu hampir diam; di atas mercu air dipercepat, seperti kata Bernoulli, dan mengintegrasikan kecepatan √(2<i>gh</i>) sepanjang kedalaman limpasan memberikan <b>persamaan bendung</b>:</p>
      <div class="eq">${tex(String.raw`Q = C_d\,\tfrac23\sqrt{2g}\;b\,H^{3/2}`)}</div>
      <p><i>H</i> adalah tinggi tekan di atas mercu, dibaca setidaknya 4<i>H</i> di hulu, sebelum permukaan air mulai turun. <i>C</i><sub>d</sub> ≈ ${Wr.Cd} memperhitungkan penyempitan lembaran air yang jatuh (<b>nappe</b>). Untuk mercu selebar ${f(Wr.b, 1)} m dan <i>H</i> = ${f(Wr.H, 1)} m, <i>Q</i> = ${f(Wr.Q, 3)} m³/s.</p>
      <p>Karena <i>Q</i> bertambah sebagai <i>H</i><sup>3/2</sup>, pembacaan alat ukur yang meleset satu sentimeter pada tinggi kecil berpengaruh: menggandakan tinggi tekan mengalikan debit dengan 2<sup>3/2</sup> = ${f(2 ** 1.5)}.</p>
      <div class="charts">${chart({ x0: 0, x1: 0.5, y0: 0, y1: 0.7, xlabel: "tinggi tekan H (m)", ylabel: "debit Q (m³/s)", cursors: ['weir'], label: "Debit bendung terhadap tinggi tekan: Q bertambah sebagai H pangkat tiga perdua", h: 150,
        series: [{ pts: sample(H => M.weirQ(H), 0, 0.5) }] })}</div>`,
    cam: cam('weir', 21, { az: -8, el: 5 }), lit: 'head', look: {}, scene: 'weir',
    fig: "Air di atas bendung ambang tajam",
  },
];

// ---------- click a thing: what it breaks into ----------
export const PLATES = {
  jump: { text: `Loncatan hidrolik mengubah aliran cepat dan dangkal menjadi aliran lambat dan dalam dalam jarak beberapa kali kedalaman saluran. Debitnya sama di kedua sisi; neraca momentum menentukan kedalamannya, dan pusaran menghamburkan selisih energinya.`,
    facts: () => [["q = y₁V₁ = y₂V₂", `${f(J.q, 2)} m²/s`], ['Fr₁', f(J.Fr1)], ['y₂', `${f(J.y2, 3)} m`], ['Fr₂', f(J.Fr2)], ["tinggi tekan hilang", `${f(J.loss, 3)} m`]] },
  eline: { text: `Garis energi berada setinggi satu tinggi kecepatan V²/2g di atas permukaan air. Melintasi loncatan, garis itu turun: energinya masuk ke pusaran turbulen.`,
    facts: () => [["E₁ = y₁ + V₁²/2g", `${f(J.y1, 2)} + ${f(J.V1 ** 2 / (2 * M.G), 3)} = ${f(J.E1, 3)} m`], ["E₂ = y₂ + V₂²/2g", `${f(J.y2, 3)} + ${f(J.V2 ** 2 / (2 * M.G), 3)} = ${f(J.E2, 3)} m`], ["E₁ − E₂", `${f(J.E1 - J.E2, 3)} m`], ["(y₂ − y₁)³ / 4y₁y₂", `${f(J.loss, 3)} m`]] },
  slow: { text: `Subkritis: gelombang mendahului aliran, sehingga gangguan sampai ke hulu. Cincin-cincinnya tidak simetris tetapi tetap melingkupi kerikil.`,
    facts: () => [["c = √(gy)", `${f(SL.c)} m/s`], ['V', `${f(SL.V, 1)} m/s`], ["tepi hulu bergerak", `${f(-SL.up)} m/s ke hulu`], ["Fr ", f(SL.Fr)]] },
  fast: { text: `Superkritis: aliran mendahului gelombang, sehingga setiap cincin terbawa ke hilir dan tidak ada yang sampai ke hulu. Cincin-cincin itu tetap berada di dalam sebuah baji.`,
    facts: () => [["c = √(gy)", `${f(FA.c)} m/s`], ['V', `${f(FA.V, 1)} m/s`], ["Fr ", f(FA.Fr)], ["setengah sudut baji sin⁻¹(1/Fr)", `${f(FA.wedge * 180 / Math.PI, 1)}°`]] },
  ecurve: { text: `Kurva E(y) untuk satu debit. Cabang atas subkritis (sebagian besar kedalaman), cabang bawah superkritis (sebagian besar tinggi kecepatan). Keduanya bertemu di kedalaman kritis, energi terkecil yang dapat mengalirkan q.`,
    facts: () => [['q', `${f(M.Q1, 1)} m²/s`], ["y_c = (q²/g)^(1/3)", `${f(M.YC, 3)} m`], ["E_min = 1.5 y_c", `${f(M.EMIN, 3)} m`], ["V pada y_c = √(g y_c)", `${f(M.Q1 / M.YC, 3)} m/s`]] },
  alternate: { text: `Garis vertikal pada satu energi memotong kurva dua kali: dua kedalaman alternatif. Tanpa kehilangan, pintu atau penurunan yang mulus dapat mengubah aliran dari yang satu ke yang lain.`,
    facts: () => [['E', `${f(G.E, 1)} m`], ["dalam: y, V, Fr", `${f(G.y1, 3)} m, ${f(G.V1)} m/s, ${f(G.Fr1)}`], ["dangkal: y, V, Fr", `${f(G.y2, 3)} m, ${f(G.V2)} m/s, ${f(G.Fr2)}`]] },
  gate: { text: `Air menumpuk di belakang pintu (subkritis) dan melesat keluar dari bawahnya (superkritis). Garis energi tetap mendatar: pintu yang dibuat baik hampir tidak kehilangan energi.`,
    facts: () => [['upstream', `${f(G.y1, 3)} m pada ${f(G.V1)} m/s`], ['downstream', `${f(G.y2, 3)} m pada ${f(G.V2)} m/s`], ["kontraksi C_c", G.Cc], ["bukaan y₂ / C_c", `${f(G.a, 3)} m`]] },
  section: { text: `Luas aliran adalah penampang air. Untuk saluran persegi panjang, luasnya b·y.`,
    facts: () => [['b', `${f(C.b, 1)} m`], ["y (kedalaman normal)", `${f(C.y, 1)} m`], ["A = by", `${f(C.A, 2)} m²`], ['V', `${f(C.V, 3)} m/s`], ["Q = VA", `${f(C.Q, 3)} m³/s`]] },
  perimeter: { text: `Gesekan bekerja di tempat air menyentuh saluran: dasar dan kedua dinding, b + 2y. Permukaan bebas hanya bergesekan dengan udara dan tidak dihitung.`,
    facts: () => [["P = b + 2y", `${f(C.P, 1)} m`], ["R_h = A/P", `${f(C.R, 3)} m`], ['R_h^(2/3)', f(C.R ** (2 / 3), 4)], ['S^(1/2)', f(Math.sqrt(C.S), 4)], ["V = R^(2/3)S^(1/2)/n", `${f(C.V, 3)} m/s`]] },
  weir: { text: `Bendung membuat aliran melewati kedalaman kritis di tempat yang diketahui, sehingga debit hanya bergantung pada tinggi tekan di atas mercu.`,
    facts: () => [['b', `${f(Wr.b, 1)} m`], ['H', `${f(Wr.H, 2)} m`], ['C_d', Wr.Cd], ['Q', `${f(Wr.Q, 3)} m³/s`]] },
  head: { text: `Tinggi tekan diukur dari ketinggian mercu hingga permukaan air yang tidak terganggu, cukup jauh di hulu sehingga permukaan belum mulai turun ke arah mercu.`,
    facts: () => [['H', `${f(Wr.H, 2)} m`], ['H^(3/2)', f(Wr.H ** 1.5, 4)], ['(2/3)√(2g)', f(2 / 3 * Math.sqrt(2 * M.G), 3)], ["alat ukur minimal", `${f(Wr.gauge, 1)} m di hulu`]] },
};
