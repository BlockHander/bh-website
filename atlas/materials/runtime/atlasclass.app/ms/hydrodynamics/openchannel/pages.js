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
      <p class="lede">Dalam paip, air memenuhi keratan rentas dan tekanan yang menggerakkannya. Dalam sungai, terusan atau pelimpah, bahagian atasnya terbuka kepada udara: <b>graviti</b> yang menggerakkan aliran, dan kedalamannya bebas berubah.</p>
      <p>Kebebasan itulah yang menjadikan saluran menarik. Luahan yang sama boleh mengalir laju dan cetek atau perlahan dan dalam, dan peralihan daripada satu kepada yang lain boleh menjadi ganas. Dalam rajah, air masuk sedalam ${f(J.y1, 1)} m pada ${f(J.V1, 0)} m/s, lalu tiba-tiba menaik menjadi gulungan bergelora sedalam ${f(J.y2)} m: <b>lompatan hidraulik</b>.</p>
      <p>Bab ini menggunakan dua alat daripada Bendalir, tenaga di sepanjang aliran (Bernoulli) dan imbangan momentum pada isi padu kawalan, serta satu nombor baharu: <b>nombor Froude</b>, yang membandingkan laju aliran dengan laju gelombang permukaan.</p>
      <p class="hintline">Ditunjukkan pada suku laju sebenar, kedalaman tiga kali lebih tinggi daripada sebenarnya. Klik air untuk melihat nombornya.</p>
`,
    cam: cam('jump', 24, { az: -14, el: 10 }), lit: 'jump', look: {}, scene: 'jump',
    fig: "Laju dan cetek, kemudian perlahan dan dalam",
  },
  {
    kicker: '1.1', title: "Nombor Froude", sub: "bolehkah riak merambat ke hulu?",
    body: `
      <p class="lede">Jatuhkan seketul batu kecil ke dalam air tenang sedalam <i>y</i> dan riak merebak pada laju gelombang air cetek ${tex.inline(String.raw`c = \sqrt{gy}`)}. Dalam arus, ia juga dibawa bersama pada laju aliran <i>V</i>. Nisbah keduanya ialah <b>nombor Froude</b>:</p>
      <div class="eq">${tex(String.raw`\mathrm{Fr} = \frac{V}{\sqrt{g y}}`)}</div>
      <table class="data">
        <tr><th></th><th><i>V</i></th><th><i>y</i></th><th><i>c</i></th><th>Fr</th></tr>
        ${M.STREAMS.map(s => `<tr><td>${s.name}</td><td>${f(s.V, 1)} m/s</td><td>${f(s.y, 1)} m</td><td>${f(s.c)} m/s</td><td>${f(s.Fr)}</td></tr>`).join('')}
      </table>
      <p>Pada arus perlahan (Fr &lt; 1, <b>subgenting</b>), tepi hulu setiap cincin masih merayap ke hulu pada ${f(-SL.up)} m/s: apa yang berlaku di hilir boleh dirasai di hulu. Pada arus laju (Fr &gt; 1, <b>supergenting</b>), setiap cincin tersapu pergi; cincin-cincin itu memenuhi baji bersetengah sudut ${tex.inline(String.raw`\sin^{-1}(1/\mathrm{Fr})`)} = ${f(FA.wedge * 180 / Math.PI, 1)}°, seperti kon dentuman sonik.</p>
      <p>Jadi aliran subgenting dikawal dari hilir (empangan, pintu), manakala aliran supergenting dikawal dari hulu.</p>
`,
    cam: cam('froude', 22, { el: 28 }), lit: 'fast', look: {}, scene: 'froude',
    fig: "Riak pada arus perlahan dan arus laju",
  },
  {
    kicker: '1.2', title: "Tenaga tentu", sub: "satu luahan, dua kedalaman",
    body: `
      <p class="lede">Diukur dari dasar saluran, tenaga per unit berat aliran ialah kedalamannya ditambah turus halajunya. Dengan luahan <i>q</i> per meter lebar, <i>V</i> = <i>q</i>/<i>y</i>:</p>
      <div class="eq">${tex(String.raw`E = y + \frac{V^2}{2g} = y + \frac{q^2}{2 g y^2}`)}</div>
      <p>Bagi <i>q</i> = ${f(M.Q1, 1)} m²/s, lengkung itu mempunyai nilai terkecil. Menetapkan <i>dE</i>/<i>dy</i> = 0 memberikan <b>kedalaman genting</b>, tempat Fr = 1:</p>
      <div class="eq">${tex(String.raw`y_c = \left(\frac{q^2}{g}\right)^{1/3} = ${f(M.YC, 3)}\text{ m}, \qquad E_\text{min} = \tfrac32 y_c = ${f(M.EMIN, 3)}\text{ m}`)}</div>
      <p>Sebarang <i>E</i> yang lebih besar boleh dibawa pada dua <b>kedalaman alternatif</b>, satu subgenting dan satu supergenting. Pintu sorong menukar satu kepada yang lain dengan hampir tiada kehilangan: ${f(G.y1, 3)} m pada ${f(G.V1)} m/s di hulu (Fr ${f(G.Fr1)}), ${f(G.y2, 3)} m pada ${f(G.V2)} m/s di bawah pintu (Fr ${f(G.Fr2)}), kedua-duanya dengan <i>E</i> = ${f(G.E, 1)} m.</p>
      <p>Pancutan yang meninggalkan pintu mengecut kepada kira-kira ${G.Cc} daripada bukaan, jadi pintu berdiri ${f(G.a, 2)} m di atas dasar.</p>
`,
    cam: cam('curve', 31, { dx: 4.0, az: -6 }), lit: 'alternate', look: {}, scene: 'energy',
    fig: "Lengkung tenaga tentu, dan pintu sorong",
  },
  {
    kicker: '1.3', title: "Lompatan hidraulik", sub: "momentum yang menentukan, tenaga yang hilang",
    body: `
      <p class="lede">Apabila aliran laju yang cetek bertemu air yang lebih perlahan di hilir, ia tidak dapat beralih dengannya secara perlahan. Ia melompat. Tenaga tidak terabadi melalui gulungan itu, tetapi imbangan momentum daripada Bendalir masih berlaku: per meter lebar, tolakan hidrostatik pada kedua-dua hujung mengubah fluks momentum. Itu memberikan <b>kedalaman konjugat</b>:</p>
      <div class="eq">${tex(String.raw`\frac{y_2}{y_1} = \tfrac12\left(\sqrt{1 + 8\,\mathrm{Fr}_1^2} - 1\right)`)}</div>
      <p>Di sini <i>y</i><sub>1</sub> = ${f(J.y1, 1)} m pada ${f(J.V1, 0)} m/s, jadi Fr<sub>1</sub> = ${f(J.Fr1)} dan <i>y</i><sub>2</sub> = ${f(J.y2, 3)} m, mengalir pada ${f(J.V2)} m/s (Fr<sub>2</sub> = ${f(J.Fr2)}).</p>
      <p>Garis tenaga menurun daripada ${f(J.E1, 3)} m kepada ${f(J.E2, 3)} m. Turus yang hilang ialah</p>
      <div class="eq">${tex(String.raw`h_L = \frac{(y_2 - y_1)^3}{4\,y_1 y_2} = ${f(J.loss, 3)}\text{ m}`)}</div>
      <p>${f(J.frac * 100, 0)}% daripada tenaga yang masuk, kira-kira ${f(J.power / 1000, 1)} kW bagi setiap meter lebar, bertukar menjadi pergolakan dan haba. Itulah sebabnya pelimpah berakhir dengan kolam penenang: lompatan ialah tempat paling selamat untuk membuang tenaga.</p>
`,
    cam: cam('jump', 22, { az: -6, el: 5 }), lit: 'eline', look: {}, scene: 'jump',
    fig: "Garis tenaga menurun merentasi lompatan",
  },
  {
    kicker: '1.4', title: "Aliran seragam", sub: "Persamaan Manning",
    body: `
      <p class="lede">Jauh daripada pintu dan lompatan, saluran yang panjang menetap pada kedalaman tetap, iaitu <b>kedalaman normal</b>, tempat tarikan graviti menuruni cerun <i>S</i> tepat mengimbangi geseran pada dinding basah. Jurutera menentukan saiz saluran dengan formula empirik Manning (unit SI):</p>
      <div class="eq">${tex(String.raw`V = \frac{1}{n} R_h^{2/3} S^{1/2}, \qquad R_h = \frac{A}{P}`)}</div>
      <p><b>Jejari hidraulik</b> <i>R</i><sub>h</sub> ialah luas aliran dibahagi <b>perimeter basah</b>. Bagi saluran konkrit ini (<i>n</i> = ${C.n}), lebar ${f(C.b, 1)} m, dalam ${f(C.y, 1)} m, menurun ${f(C.S * 1000, 0)} m per km: <i>A</i> = ${f(C.A, 1)} m², <i>P</i> = ${f(C.P, 1)} m, <i>R</i><sub>h</sub> = ${f(C.R, 3)} m, jadi <i>V</i> = ${f(C.V)} m/s dan <i>Q</i> = ${f(C.Q)} m³/s, subgenting (Fr = ${f(C.Fr)}).</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 3.5, xlabel: "kedalaman y (m)", ylabel: "luahan Q (m³/s)", cursors: ['manning'], label: "Luahan melawan kedalaman dalam saluran: Q meningkat lebih pantas daripada y", h: 150,
        series: [{ pts: sample(y => M.manning(C.b, y).Q, 0.01, 1) }], marks: [[C.y, C.Q, `${f(C.Q)} m³/s`]] })}</div>
      <p class="hintline">Kedalaman naik dan turun; paparan mengikutinya.</p>
`,
    cam: cam('manning', 13, { az: -8, el: 5 }), lit: 'perimeter', look: {}, scene: 'manning',
    fig: "Luas aliran dan perimeter basah",
  },
  {
    kicker: '1.5', title: "Mengukur aliran", sub: "empang limpah puncak tajam",
    body: `
      <p class="lede">Untuk mengukur luahan saluran, buat ia mencurah melepasi plat nipis. Air di hulu hampir tidak bergerak; di atas puncak ia memecut, seperti kata Bernoulli, dan mengamirkan laju √(2<i>gh</i>) sepanjang kedalaman limpahan memberikan <b>persamaan empang limpah</b>:</p>
      <div class="eq">${tex(String.raw`Q = C_d\,\tfrac23\sqrt{2g}\;b\,H^{3/2}`)}</div>
      <p><i>H</i> ialah turus di atas puncak, dibaca sekurang-kurangnya 4<i>H</i> di hulu, sebelum permukaan menurun. <i>C</i><sub>d</sub> ≈ ${Wr.Cd} mengambil kira pengecutan helaian air yang jatuh (<b>nappe</b>). Bagi puncak selebar ${f(Wr.b, 1)} m dan <i>H</i> = ${f(Wr.H, 1)} m, <i>Q</i> = ${f(Wr.Q, 3)} m³/s.</p>
      <p>Oleh sebab <i>Q</i> meningkat sebagai <i>H</i><sup>3/2</sup>, tolok yang salah bacaannya satu sentimeter pada turus kecil memberi kesan: menggandakan turus mendarabkan luahan dengan 2<sup>3/2</sup> = ${f(2 ** 1.5)}.</p>
      <div class="charts">${chart({ x0: 0, x1: 0.5, y0: 0, y1: 0.7, xlabel: "turus H (m)", ylabel: "luahan Q (m³/s)", cursors: ['weir'], label: "Luahan empang limpah melawan turus: Q meningkat sebagai H kuasa tiga perdua", h: 150,
        series: [{ pts: sample(H => M.weirQ(H), 0, 0.5) }] })}</div>
`,
    cam: cam('weir', 21, { az: -8, el: 5 }), lit: 'head', look: {}, scene: 'weir',
    fig: "Air di atas empang limpah puncak tajam",
  },
];

// ---------- click a thing: what it breaks into ----------
export const PLATES = {
  jump: { text: `Lompatan hidraulik menukar aliran laju yang cetek menjadi aliran perlahan yang dalam dalam jarak beberapa kali kedalaman saluran. Luahan sama pada kedua-dua sisi; imbangan momentum menetapkan kedalaman, dan gulungan itu melesapkan perbezaan tenaga.`,
    facts: () => [["q = y₁V₁ = y₂V₂", `${f(J.q, 2)} m²/s`], ['Fr₁', f(J.Fr1)], ['y₂', `${f(J.y2, 3)} m`], ['Fr₂', f(J.Fr2)], ["turus hilang", `${f(J.loss, 3)} m`]] },
  eline: { text: `Garis tenaga terletak satu turus halaju V²/2g di atas permukaan air. Merentasi lompatan, ia menurun: tenaga masuk ke dalam gulungan yang bergelora.`,
    facts: () => [["E₁ = y₁ + V₁²/2g", `${f(J.y1, 2)} + ${f(J.V1 ** 2 / (2 * M.G), 3)} = ${f(J.E1, 3)} m`], ["E₂ = y₂ + V₂²/2g", `${f(J.y2, 3)} + ${f(J.V2 ** 2 / (2 * M.G), 3)} = ${f(J.E2, 3)} m`], ["E₁ − E₂", `${f(J.E1 - J.E2, 3)} m`], ["(y₂ − y₁)³ / 4y₁y₂", `${f(J.loss, 3)} m`]] },
  slow: { text: `Subgenting: gelombang memintas arus, jadi gangguan sampai ke hulu. Cincinnya senget tetapi masih mengelilingi batu kecil itu.`,
    facts: () => [["c = √(gy)", `${f(SL.c)} m/s`], ['V', `${f(SL.V, 1)} m/s`], ["tepi hulu bergerak", `${f(-SL.up)} m/s ke hulu`], ["Fr", f(SL.Fr)]] },
  fast: { text: `Supergenting: arus memintas gelombang, jadi setiap cincin dibawa ke hilir dan tiada yang sampai ke hulu. Cincin kekal di dalam baji.`,
    facts: () => [["c = √(gy)", `${f(FA.c)} m/s`], ['V', `${f(FA.V, 1)} m/s`], ["Fr", f(FA.Fr)], ["separuh sudut baji sin⁻¹(1/Fr)", `${f(FA.wedge * 180 / Math.PI, 1)}°`]] },
  ecurve: { text: `Lengkung E(y) bagi satu luahan. Cabang atas subgenting (kebanyakannya kedalaman), cabang bawah supergenting (kebanyakannya turus halaju). Kedua-duanya bertemu pada kedalaman genting, tenaga paling sedikit yang dapat membawa q.`,
    facts: () => [['q', `${f(M.Q1, 1)} m²/s`], ["y_c = (q²/g)^(1/3)", `${f(M.YC, 3)} m`], ["E_min = 1.5 y_c", `${f(M.EMIN, 3)} m`], ["V pada y_c = √(g y_c)", `${f(M.Q1 / M.YC, 3)} m/s`]] },
  alternate: { text: `Garis menegak pada satu tenaga memotong lengkung dua kali: dua kedalaman alternatif. Tanpa kehilangan, pintu atau penurunan yang licin boleh menukar aliran daripada satu kepada yang lain.`,
    facts: () => [['E', `${f(G.E, 1)} m`], ["dalam: y, V, Fr", `${f(G.y1, 3)} m, ${f(G.V1)} m/s, ${f(G.Fr1)}`], ["cetek: y, V, Fr", `${f(G.y2, 3)} m, ${f(G.V2)} m/s, ${f(G.Fr2)}`]] },
  gate: { text: `Air menimbun di belakang pintu (subgenting) dan memancut keluar di bawahnya (supergenting). Garis tenaga kekal mendatar: pintu yang dibuat dengan baik kehilangan sangat sedikit.`,
    facts: () => [['upstream', `${f(G.y1, 3)} m pada ${f(G.V1)} m/s`], ['downstream', `${f(G.y2, 3)} m pada ${f(G.V2)} m/s`], ["pengecutan C_c", G.Cc], ["bukaan y₂ / C_c", `${f(G.a, 3)} m`]] },
  section: { text: `Luas aliran ialah keratan rentas air. Bagi saluran segi empat tepat, ia ialah b·y.`,
    facts: () => [['b', `${f(C.b, 1)} m`], ["y (kedalaman normal)", `${f(C.y, 1)} m`], ["A = by", `${f(C.A, 2)} m²`], ['V', `${f(C.V, 3)} m/s`], ["Q = VA", `${f(C.Q, 3)} m³/s`]] },
  perimeter: { text: `Geseran bertindak di tempat air menyentuh saluran: dasar dan kedua-dua dinding, b + 2y. Permukaan bebas hanya bergesel dengan udara dan tidak dikira.`,
    facts: () => [["P = b + 2y", `${f(C.P, 1)} m`], ["R_h = A/P", `${f(C.R, 3)} m`], ['R_h^(2/3)', f(C.R ** (2 / 3), 4)], ['S^(1/2)', f(Math.sqrt(C.S), 4)], ["V = R^(2/3)S^(1/2)/n", `${f(C.V, 3)} m/s`]] },
  weir: { text: `Empang limpah membuat aliran melalui kedalaman genting di tempat yang diketahui, jadi luahan hanya bergantung pada turus di atas puncak.`,
    facts: () => [['b', `${f(Wr.b, 1)} m`], ['H', `${f(Wr.H, 2)} m`], ['C_d', Wr.Cd], ['Q', `${f(Wr.Q, 3)} m³/s`]] },
  head: { text: `Turus diukur dari aras puncak ke permukaan air yang tidak terganggu, cukup jauh di hulu sehingga permukaan belum mula menurun ke arah puncak.`,
    facts: () => [['H', `${f(Wr.H, 2)} m`], ['H^(3/2)', f(Wr.H ** 1.5, 4)], ['(2/3)√(2g)', f(2 / 3 * Math.sqrt(2 * M.G), 3)], ["tolok sekurang-kurangnya", `${f(Wr.gauge, 1)} m di hulu`]] },
};
