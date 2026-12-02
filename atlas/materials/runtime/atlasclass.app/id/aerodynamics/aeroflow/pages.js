// Chapter 1, page by page: air in flight. Text on the left page; on the right, the camera, the lit scene and what is
// shown. Fluid basics (pressure, continuity, Bernoulli) are the Fluids book's; this chapter starts where air meets a
// wing. Every number from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');   // 101 325
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const A0 = M.isa(0), A11 = M.isa(11000);

export const PAGES = [
  {
    kicker: "Bab 1", title: "Udara dalam penerbangan", sub: "angin relatif",
    body: `
      <p class="lede"><b>Aerodinamika</b> adalah ilmu tentang gaya yang dibuat udara pada benda yang bergerak di dalamnya: gaya angkat yang menahan pesawat di udara, dan gaya hambat yang menahannya.</p>
      <p>Hanya gerak <i>relatif</i> yang penting. Sayap yang terbang pada ${M.AIRSPEED} m/s di udara diam merasakan gaya yang persis sama dengan sayap diam yang dilewati udara pada ${M.AIRSPEED} m/s. Karena itu ahli aerodinamika duduk di atas sayap dan mengamati udara lewat: udara yang datang adalah <b>angin relatif</b>, atau <b>aliran bebas</b>, dengan kecepatan <i>V</i><sub>∞</sub>. Terowongan angin adalah gagasan ini yang dibangun dari baja.</p>
      <p>Alat-alatnya sama dengan yang ada di <a href="/atlas/atlas/id/physics/fluids/">Fluida</a>: tekanan, kontinuitas, dan persamaan Bernoulli sepanjang garis arus. Buku ini menerapkannya pada sayap, dan menambahkan hal yang dilakukan udara tetapi hampir tidak dilakukan air: massa jenisnya berubah menurut ketinggian, dan di dekat kecepatan bunyi udara termampatkan.</p>
      <p>Penampang sayap digambar dengan <b>garis chord</b> dari hidung ke ekor; sudut antara chord dan angin relatif adalah <b>sudut serang</b> α, di sini ${f(M.WIND.alpha * 180 / Math.PI, 0)}°.</p>
      <p class="hintline">Setiap titik biru adalah segumpal udara yang bergerak sepanjang garis arus yang tepat. Klik penampang untuk melihat apa itu.</p>`,
    cam: { target: at('wind', 0, 1.6), az: 0, el: 6, dist: 21 }, lit: 'wing', scene: 'wind', look: {},
    fig: "Penampang sayap dalam angin",
  },
  {
    kicker: '1.1', title: "Atmosfer standar ", sub: "makin tipis dan dingin dengan ketinggian",
    body: `
      <p class="lede">Gaya pada pesawat sebanding dengan massa jenis udara tempatnya terbang, dan massa jenis itu turun lebih dari separuh dalam perjalanan ke ketinggian jelajah. Para insinyur merancang dengan rata-rata yang disepakati: <b>atmosfer standar</b> (U.S. Standard Atmosphere, 1976).</p>
      <p>Udara adalah gas ideal, dan setiap lapisan menahan berat udara di atasnya:</p>
      <div class="eq">${tex(String.raw`p = \rho R T, \qquad \frac{dp}{dh} = -\rho g`)}</div>
      <p>dengan <i>R</i> = ${f(M.R_AIR, 1)} J/(kg·K) untuk udara. Di <b>troposfer</b>, suhu turun ${f(M.LAPSE * 1000, 1)} K per km sampai tropopause pada ${M.TROPO / 1000} km; di atasnya, sampai 20 km, suhu tetap ${f(M.T11, 2)} K.</p>
      <table class="data">
        <tr><th><i>h</i></th><th><i>T</i></th><th><i>p</i></th><th>ρ</th></tr>
        ${M.ALTS.map(h => { const a = M.isa(h); return `<tr><td>${h / 1000} km</td><td>${f(a.T, 2)} K</td><td>${g(a.p)} Pa</td><td>${f(a.rho, 4)} kg/m³</td></tr>`; }).join('')}
      </table>
      <p>Massa jenis menjadi separuh pada sekitar ${f(M.RHO_HALF / 1000, 1)} km. Pada 11 km, sayap pesawat penumpang bertemu udara yang massa jenisnya ${f(A11.rho / A0.rho * 100, 0)}% dari massa jenis di landasan, sehingga harus terbang lebih cepat untuk gaya angkat yang sama.</p>
      <p class="hintline">Kiri: suhu. Kanan: massa jenis (biru) dan tekanan (abu-abu), sebagai pecahan dari nilai di permukaan laut.</p>`,
    cam: { target: at('isa', 0, 2.6), az: -8, el: 6, dist: 32 }, lit: 'isa', scene: 'isa', look: {},
    fig: "Atmosfer standar sampai 20 km",
  },
  {
    kicker: '1.2', title: "Tekanan dinamik", sub: "yang diukur tabung pitot",
    body: `
      <p class="lede">Hentikan udara dan tekanannya naik sebesar ½ρ<i>V</i>². Besaran itu punya nama, <b>tekanan dinamik</b>, dan hampir setiap gaya aerodinamika ditulis sebagai koefisien dikali besaran ini:</p>
      <div class="eq">${tex(String.raw`q_\infty = \tfrac12 \rho_\infty V_\infty^2, \qquad p_0 = p + q`)}</div>
      <p><b>Tabung pitot-statik</b> membacanya langsung. Lubang di hidungnya menghadap angin: udara di sana berhenti (<b>titik stagnasi</b>) dan lubang itu merasakan <b>tekanan total</b> <i>p</i><sub>0</sub>. Lubang di sisinya merasakan <b>tekanan statik</b> <i>p</i> yang tak terganggu. Selisihnya adalah <i>q</i>, sehingga (pada kecepatan rendah)</p>
      <div class="eq">${tex(String.raw`V = \sqrt{\frac{2(p_0 - p)}{\rho}}`)}</div>
      <p>Di permukaan laut, ${M.PITOT.vMin} m/s memberi <i>q</i> = ${g(M.qAt(M.PITOT.vMin))} Pa (${f(M.dhWater(M.qAt(M.PITOT.vMin)) * 100, 1)} cm air); ${M.PITOT.vMax} m/s memberi ${g(M.qAt(M.PITOT.vMax))} Pa (${f(M.dhWater(M.qAt(M.PITOT.vMax)) * 100, 1)} cm). Kecepatan empat kali lipat, tekanan enam belas kali lipat.</p>
      <p>Indikator kecepatan udara mengubah <i>q</i> menjadi kecepatan dengan massa jenis di permukaan laut. Di ketinggian, bacaannya rendah: kecepatan terbaca ${M.EAS} m/s pada 10 km sebenarnya ${f(M.tasFor(M.EAS, 10000), 0)} m/s. Tetapi yang dirasakan sayap adalah <i>q</i>, itulah sebabnya pilot terbang berdasarkan bacaan itu.</p>
      <p class="hintline">Kaki tekanan total terdorong turun, kaki statik naik. Klik tabung untuk melihat bacaannya.</p>`,
    cam: { target: at('pitot', -0.3, 1.25), az: -10, el: 10, dist: 12.5 }, lit: 'pitot', scene: 'pitot', look: {},
    fig: "Tabung pitot-statik dan manometernya",
  },
  {
    kicker: '1.3', title: "Bilangan Mach", sub: "kecepatan dibandingkan kecepatan bunyi",
    body: `
      <p class="lede">Udara dapat dimampatkan, dan seberapa besar aliran memampatkannya bergantung pada perbandingan kecepatannya dengan kecepatan merambatnya kabar tekanan: <b>kecepatan bunyi</b>,</p>
      <div class="eq">${tex(String.raw`a = \sqrt{\gamma R T}, \qquad M = \frac{V}{a}`)}</div>
      <p>dengan γ = ${M.GAMMA} untuk udara. Nilainya hanya bergantung pada suhu: ${f(A0.a, 1)} m/s di permukaan laut, ${f(A11.a, 1)} m/s di udara dingin di atas 11 km.</p>
      <p>Jadi kecepatan yang sama berarti <b>bilangan Mach</b> yang lebih tinggi di ketinggian. Jet yang menjaga ${M.MACH.V} m/s naik dari <i>M</i> = ${f(M.machAt(M.MACH.V, 0), 3)} di landasan menjadi <i>M</i> = ${f(M.machAt(M.MACH.V, 11000), 3)} di atas tropopause.</p>
      <table class="data">
        <tr><th>rezim</th><th><i>M</i></th></tr>
        <tr><td>hampir tak termampatkan</td><td>di bawah 0.3</td></tr>
        <tr><td>subsonik</td><td>0.3 sampai sekitar 0.8</td></tr>
        <tr><td>transonik</td><td>sekitar 0.8 sampai 1.2</td></tr>
        <tr><td>supersonik</td><td>1.2 sampai 5</td></tr>
        <tr><td>hipersonik</td><td>di atas sekitar 5</td></tr>
      </table>
      <p>Bab 5 membahas apa yang terjadi di atas <i>M</i> = 1.</p>`,
    cam: { target: at('mach', 0.9, 2.3), az: -6, el: 5, dist: 19 }, lit: 'mach', scene: 'mach', look: {},
    fig: "Kecepatan bunyi menurun terhadap ketinggian",
  },
  {
    kicker: '1.4', title: "bilangan Reynolds", sub: "mengapa model bukan pesawat kecil",
    body: `
      <p class="lede">Udara juga sedikit lengket. Seberapa penting kelengketan itu diukur oleh <b>bilangan Reynolds</b>, perbandingan inersia udara dengan gaya kentalnya:</p>
      <div class="eq">${tex(String.raw`Re = \frac{\rho V L}{\mu}`)}</div>
      <p>Untuk sayap, <i>L</i> adalah chord. Di permukaan laut viskositasnya μ = ${f(M.MU0 * 1e5, 3)} × 10⁻⁵ Pa·s, sehingga chord ${M.RE.chord} m pada ${M.RE.V} m/s memiliki <i>Re</i> = ${f(M.RE_FULL / 1e6, 2)} juta. Dua aliran dengan bentuk yang sama, <i>Re</i> yang sama, dan <i>M</i> yang sama adalah aliran yang sama dengan skala berbeda: itulah yang membuat terowongan angin bekerja.</p>
      <p>Masalahnya: model 1:10 pada kecepatan yang sama memiliki <i>Re</i> = ${f(M.RE_MODEL / 1e6, 3)} juta, sepuluh kali terlalu kecil, dan lapisan udara tipis di permukaannya berperilaku berbeda (Bab 3). Menyamakan <i>Re</i> dengan kecepatan berarti ${M.V_MATCH} m/s, Mach ${f(M.M_MATCH, 2)}: bilangan Mach salah. Jalan keluarnya adalah udara yang lebih rapat: pada ${M.P_MATCH} atmosfer (suhu sama) ρ menjadi ${M.P_MATCH} kali lebih besar dan <i>Re</i> sama. Terowongan penelitian besar menekan udaranya atau mendinginkannya untuk menaikkan massa jenisnya.</p>
      <p class="hintline">Udara model (kanan) mengalir sepuluh kali lebih cepat di sekitar benda yang sepuluh kali lebih kecil: pola sama, tetapi aliran kentalnya tidak sama.</p>`,
    cam: { target: at('re', 0.6, 1.5), az: -12, el: 8, dist: 18 }, lit: 're', scene: 're', look: {},
    fig: "Sayap dan modelnya berskala 1:10",
  },
];

export const PLATES = {
  wing: { text: `Penampang ini adalah airfoil Joukowski, bentuk yang aliran idealnya dapat ditulis secara eksak; udaranya digambar dari solusi eksak itu. Jauh di depan, udara bergerak dengan <i>V</i><sub>∞</sub> dalam garis lurus; di dekat penampang, garis arus membengkok dan merapat. Gaya berasal dari perubahan tekanan di tempat yang sama.`,
    facts: () => [["kecepatan aliran bebas", `${M.AIRSPEED} m/s`], ["sudut serang", `${f(M.WIND.alpha * 180 / Math.PI, 0)}°`], ['frame', "kerangka sayap: udara bergerak, sayap diam"]] },
  isa: { text: `Suhu turun secara linear di troposfer dan tetap di atas 11 km. Tekanan turun karena setiap lapisan menahan berat udara di atasnya; massa jenis mengikuti dari <i>p</i> = ρ<i>RT</i>.`,
    facts: s => { const a = M.isa(M.climbH(s.c)); return [['altitude', `${f(a.h / 1000, 2)} km`], ['T', `${f(a.T, 2)} K`], ['p', `${g(a.p)} Pa `], ['ρ', `${f(a.rho, 4)} kg/m³ = ${f(a.rho / M.SL.rho * 100, 1)}% dari permukaan laut`]]; } },
  pitot: { text: `Lubang hidung merasakan udara yang dihentikan: tekanan total. Lubang samping merasakan tekanan aliran itu sendiri. Manometer di antaranya menahan kolom air yang beratnya mengimbangi selisihnya, ½ρ<i>V</i>².`,
    facts: s => { const v = M.pitotV(s.c), qq = M.qAt(v); return [["kecepatan udara V", `${f(v, 1)} m/s`], ["q = ½ρV²", `${g(qq)} Pa `], ["kolom air Δh = q/(ρ_w g)", `${f(M.dhWater(qq) * 100, 2)} cm`], ["kembali ke kecepatan √(2q/ρ)", `${f(M.vFromQ(qq), 1)} m/s`]]; } },
  mach: { text: `Kecepatan bunyi mengikuti suhu: menurun bersamanya di troposfer dan tetap di atasnya. Kecepatan jet tetap, sehingga bilangan Mach-nya naik.`,
    facts: s => { const h = M.machH(s.c), a = M.isa(h); return [['altitude', `${f(h / 1000, 2)} km`], ['T', `${f(a.T, 2)} K`], ["a = √(γRT)", `${f(a.a, 1)} m/s`], ["M = V/a", f(M.MACH.V / a.a, 3)]]; } },
  re: { text: `Bentuk sama, udara sama, kecepatan sama; hanya ukurannya yang berbeda, sehingga <i>Re</i> berbeda sepuluh kali lipat. Agar aliran model benar-benar seperti aliran sayap, naikkan ρ (atau turunkan μ) sepuluh kali lipat, bukan kecepatannya, karena itu mengubah bilangan Mach.`,
    facts: () => [["ukuran penuh: ρVc/μ", `${f(M.RE_FULL / 1e6, 2)} × 10⁶`], ["model: ρVc/μ", `${f(M.RE_MODEL / 1e6, 3)} × 10⁶`], ["kecepatan agar sama", `${M.V_MATCH} m/s (M ${f(M.M_MATCH, 2)})`], ["massa jenis agar sama", `${M.P_MATCH} × permukaan laut`]] },
};
