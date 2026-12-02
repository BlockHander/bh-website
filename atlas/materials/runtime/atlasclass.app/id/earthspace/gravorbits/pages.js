// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
// by position, not by name: the translated build renames the planets
const [MERCURY, VENUS, EARTH, MARS] = M.PLANETS;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Orbit dan gravitasi", sub: "bagaimana planet, bulan, dan satelit bergerak, dan mengapa",
    body: `
      <p class="lede">Planet tidak bergerak dalam lingkaran dengan laju tetap. Pada awal 1600-an Johannes Kepler, bekerja dari pengamatan cermat Tycho Brahe terhadap Mars, menemukan tiga aturan yang diikuti setiap planet. Beberapa dekade kemudian Isaac Newton menunjukkan bahwa ketiganya berasal dari satu sebab: gravitasi.</p>
      <p>Gambar memperlihatkan planet pada orbit yang memanjang. Ia melesat melewati Matahari dan merayap di ujung yang jauh, namun garis dari Matahari ke planet menyapu luas yang sama dalam setiap selang waktu yang sama: juring merah dekat Matahari dan juring biru yang jauh masing-masing disapu dalam sepersepuluh orbit.</p>
      <p>Hukum yang sama yang mengatur tata surya menempatkan Bulan pada orbitnya dan menjaga satelit tetap di atas, dan dengannya kita dapat menimbang Matahari.</p>`,
    cam: { target: [ST.areas + 1, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'near', look: {}, scene: 'areas',
    fig: "Luas yang sama dalam waktu yang sama",
  },
  {
    kicker: '3.1', title: "Hukum pertama Kepler", sub: "setiap orbit adalah elips dengan Matahari di salah satu fokus",
    body: `
      <p class="lede"><b>Elips</b> adalah bentuk yang kamu gambar dengan lingkaran tali di sekeliling dua pin: jumlah jarak ke kedua pin (<b>fokus</b>) tetap sama, ${tex.inline(String.raw`r_1 + r_2 = 2a`)}, dengan <i>a</i> adalah <b>sumbu semimayor</b>, setengah lebar terpanjang.</p>
      <p><b>Hukum pertama Kepler:</b> setiap planet bergerak pada elips dengan Matahari di salah satu fokus. Fokus yang lain kosong. Titik terdekat adalah <b>perihelion</b>, pada jarak ${tex.inline(String.raw`a(1-e)`)}; yang terjauh adalah <b>aphelion</b>, pada ${tex.inline(String.raw`a(1+e)`)}.</p>
      <p><b>Eksentrisitas</b> <i>e</i> mengukur seberapa lonjong elips itu, dari 0 (lingkaran) mendekati 1. Orbit pada gambar memiliki <i>e</i> = ${M.ELL.e}. Orbit planet sebenarnya hampir lingkaran:</p>
      <table class="data">
        <tr><th>orbit</th><th>eksentrisitas</th></tr>
        ${[VENUS, EARTH, MARS, MERCURY].map(p => `<tr><td>${p[0]}</td><td>${p[3]}</td></tr>`).join('')}
        <tr><td>Komet Halley</td><td>${M.HALLEY.e}</td></tr>
      </table>
      <p><b>Contoh.</b> Orbit Bumi memiliki <i>a</i> = 1 SA (${sci(M.AU, 3)} m) dan <i>e</i> = ${EARTH[3]}. Pada perihelion, awal Januari, jaraknya ${F(M.EARTH_PERI, 3)} SA, sekitar ${F(M.PERI_KM)} juta km dari Matahari; pada aphelion, awal Juli, ${F(M.EARTH_APH, 3)} SA, sekitar ${F(M.APH_KM)} juta km. Perbedaan sekitar 3% itu bukan penyebab musim: Bumi paling dekat dengan Matahari pada musim dingin Belahan Bumi Utara. Musim berasal dari kemiringan sumbu Bumi.</p>`,
    cam: { target: [ST.ellipse - 0.5, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'string', look: {}, scene: 'ellipse',
    fig: "Elips dan fokusnya",
  },
  {
    kicker: '3.2', title: "Hukum kedua Kepler", sub: "luas sapuan sama dalam waktu yang sama",
    body: `
      <p class="lede"><b>Hukum kedua Kepler:</b> garis dari Matahari ke planet menyapu luas yang sama dalam selang waktu yang sama.</p>
      <p><b>Gambar.</b> Kedua juring adalah yang disapu garis dalam sepersepuluh orbit. Dekat Matahari garis itu pendek, sehingga planet harus menempuh bagian orbit yang panjang untuk menyapu luas itu; di kejauhan garis itu panjang, sehingga bagian yang pendek sudah cukup. Jadi planet bergerak paling cepat di perihelion dan paling lambat di aphelion (panah menunjukkan lajunya).</p>
      <p>Perbandingan laju tercepat terhadap terlambatnya adalah</p>
      <div class="eq">${tex(String.raw`\frac{v_{\text{perihelion}}}{v_{\text{aphelion}}} = \frac{r_{\text{aphelion}}}{r_{\text{perihelion}}} = \frac{1 + e}{1 - e}`)}</div>
      <p>Untuk orbit pada gambar (<i>e</i> = ${M.AREA.e}) nilainya ${F(M.SPEED_RATIO(M.AREA.e))}: empat kali lebih cepat dekat Matahari. Untuk Bumi hanya ${F(M.EARTH_V_RATIO, 3)}, perbedaan sekitar ${Math.round(100 * (M.EARTH_V_RATIO - 1))}%. Komet pada elips panjang berputar mengitari Matahari dalam hitungan minggu dan menghabiskan puluhan tahun di kejauhan.</p>
      <p><b>Mengapa.</b> Tarikan Matahari selalu mengarah lurus ke Matahari, sehingga dapat mempercepat atau memperlambat planet tetapi tidak dapat memutarnya mengelilingi Matahari. Akibatnya momentum sudut planet tetap sama, dan itulah luas yang sama dalam waktu yang sama. Planet yang jatuh ke dalam menuju perihelion bertambah cepat, sama seperti bola yang menggelinding menuruni bukit.</p>`,
    cam: { target: [ST.areas + 1, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'planet2', look: {}, scene: 'areas',
    fig: "Luas yang sama dalam waktu yang sama",
  },
  {
    kicker: '3.3', title: "Hukum ketiga Kepler", sub: "orbit yang lebih besar memerlukan waktu lebih lama, menurut sebuah aturan",
    body: `
      <p class="lede"><b>Hukum ketiga Kepler:</b> kuadrat periode orbit planet sebanding dengan pangkat tiga sumbu semimayornya. Dengan <i>T</i> dalam tahun dan <i>a</i> dalam SA, untuk apa pun yang mengorbit Matahari,</p>
      <div class="eq">${tex(String.raw`T^2 = a^3`)}</div>
      <table class="data">
        <tr><th>planet</th><th><i>a</i> (SA)</th><th><i>T</i> (tahun)</th><th><i>T</i>² ÷ <i>a</i>³</th></tr>
        ${M.PLANETS.map(([n, a, T]) => `<tr><td>${n}</td><td>${a}</td><td>${T}</td><td>${F(T * T / a ** 3, 3)}</td></tr>`).join('')}
      </table>
      <p><b>Gambar</b> memplot ini pada kertas log-log, tempat hukum itu menjadi garis lurus dengan kemiringan 3/2 (karena log <i>T</i> = 1.5 log <i>a</i>). Setiap planet berada di atasnya.</p>
      <p><b>Contoh.</b> Orbit Mars selebar ${MARS[1]} SA (sumbu semimayornya), sehingga tahunnya ${tex.inline(String.raw`${MARS[1]}^{3/2} \approx ${F(M.third(MARS[1]), 2)}`)} tahun Bumi, sangat dekat dengan yang terukur ${MARS[2]}. Asteroid yang mengorbit pada ${M.EX3.a} SA memerlukan ${tex.inline(String.raw`${M.EX3.a}^{3/2} = ${M.third(M.EX3.a)}`)} tahun.</p>
      <p>Aturan ini berlaku untuk apa pun yang mengorbit benda pusat yang sama: bulan-bulan Yupiter mengikuti <i>T</i>² ∝ <i>a</i>³ mereka sendiri, dengan tetapan berbeda, karena tetapan bergantung pada massa benda pusat (halaman 3.4).</p>`,
    cam: { target: [ST.third, 0.3, 0], az: 0, el: 4, dist: 29 }, lit: 'law', look: {}, scene: 'third',
    fig: "Hukum ketiga Kepler",
  },
  {
    kicker: '3.4', title: "Hukum gravitasi Newton", sub: "satu gaya di balik ketiga hukum",
    body: `
      <p class="lede">Newton mengusulkan bahwa setiap massa menarik setiap massa lain dengan gaya yang sebanding dengan kedua massa dan berbanding terbalik dengan kuadrat jarak antara pusat-pusatnya:</p>
      <div class="eq">${tex(String.raw`F = \frac{G M m}{r^2}, \qquad G = ${sciT(M.G, 3)}\ \text{N}\,\text{m}^2/\text{kg}^2`)}</div>
      <p><b>Gambar.</b> Kedua massa saling menarik dengan gaya yang sama besar dan berlawanan arah (hukum ketiga Newton). Saat keduanya menjauh, gaya turun dengan cepat: pada dua kali jarak gaya menjadi seperempat, pada tiga kali menjadi sepersembilan, kurva di bawah.</p>
      <p><b>Contoh.</b> Matahari (${sci(M.M_SUN, 3)} kg) dan Bumi (${sci(M.M_EARTH, 3)} kg), terpisah ${sci(M.AU, 3)} m, saling menarik dengan gaya sekitar ${sci(M.F_SUN_EARTH)} N. Siswa bermassa ${M.W_EX.kg} kg di permukaan Bumi, ${k(M.R_E)} km dari pusatnya, ditarik dengan ${k(M.WEIGHT)} N: berat badannya.</p>
      <p><b>Dari Newton ke Kepler.</b> Untuk orbit lingkaran, gravitasi menyediakan gaya sentripetal, ${tex.inline(String.raw`GMm/r^2 = m v^2/r`)}, dan lajunya adalah keliling dibagi periode, ${tex.inline(String.raw`v = 2\pi r/T`)}. Bersama-sama keduanya memberikan</p>
      <div class="eq">${tex(String.raw`T^2 = \frac{4\pi^2}{GM}\, r^3`)}</div>
      <p>yang merupakan hukum ketiga Kepler, dengan tetapan yang ditentukan massa pusat <i>M</i>. Dibalik, setiap orbit menimbang apa yang dikelilinginya. Orbit Bumi (<i>r</i> = 1 SA, <i>T</i> = 1 tahun = ${sci(M.YEAR, 3)} s) memberikan massa Matahari:</p>
      <div class="eq">${tex(String.raw`M = \frac{4\pi^2 r^3}{G T^2} \approx ${sciT(M.M_SUN_CALC)}\ \text{kg}`)}</div>`,
    cam: { target: [ST.newton, -0.6, 0], az: 0, el: 4, dist: 26 }, lit: 'forces', look: {}, scene: 'newton',
    fig: "Gravitasi antara dua massa",
  },
  {
    kicker: '3.5', title: "Satelit dan bulan", sub: "jatuh mengelilingi Bumi",
    body: `
      <p class="lede">Satelit selalu jatuh ke arah Bumi, tetapi ia bergerak ke samping begitu cepat sehingga permukaan Bumi melengkung menjauh di bawahnya secepat ia jatuh. Untuk orbit lingkaran berjari-jari <i>r</i> (diukur dari pusat Bumi), gravitasi menentukan laju dan periode:</p>
      <div class="eq">${tex(String.raw`v = \sqrt{\frac{GM}{r}}, \qquad T = \frac{2\pi r}{v}`)}</div>
      <p>Untuk Bumi, <i>GM</i> = ${sci(M.GM_E, 3)} m³/s².</p>
      <p><b>Orbit rendah.</b> Stasiun Luar Angkasa Internasional terbang sekitar ${M.ISS.alt} km di atas, jadi <i>r</i> = ${k(M.R_E)} + ${M.ISS.alt} = ${k(M.ISS_R)} km. Ia bergerak dengan ${F(M.ISS_V / 1000, 2)} km/s dan mengelilingi dalam ${F(M.ISS_T / 60)} menit, sekitar ${F(M.SIDEREAL_DAY / M.ISS_T)} kali sehari.</p>
      <p><b>Orbit geostasioner.</b> Satelit yang mengelilingi sekali per hari sideris (${k(M.SIDEREAL_DAY)} s), di atas khatulistiwa dan searah putaran Bumi, tetap berada di atas satu tempat. Hukum ketiga Kepler menentukan jari-jarinya:</p>
      <div class="eq">${tex(String.raw`r = \left(\frac{GM\,T^2}{4\pi^2}\right)^{1/3} \approx ${k(M.GEO_R)}\ \text{km}`)}</div>
      <p>sekitar ${k(M.GEO_ALT)} km di atas permukaan. Satelit cuaca dan televisi berada di sana, bergerak hanya ${F(M.GEO_V / 1000, 2)} km/s. <b>Gambar</b> sesuai skala: stasiun meluncur tepat di atas Bumi sementara satelit geostasioner berputar bersama titik biru di khatulistiwa.</p>
      <p>Bulan mengikuti hukum yang sama, ${k(M.MOON.a)} km jauhnya, sekali setiap ${M.MOON.T} hari. Orbit yang lebih tinggi selalu lebih lambat dan memerlukan waktu lebih lama.</p>`,
    cam: { target: [ST.sats, 0, 0], az: 0, el: 8, dist: 46 }, lit: 'geo', look: {}, scene: 'sats',
    fig: "Dua orbit mengelilingi Bumi, sesuai skala",
  },
];

export const PLATES = {
  // 3.1
  orbit: { text: "Sebuah elips, digambar jauh lebih lonjong daripada orbit planet agar bentuknya terlihat.", facts: () => [['eccentricity', `${M.ELL.e}`]] },
  sun: { text: "Matahari berada di salah satu fokus elips. Fokus yang lain hanyalah titik di ruang.", facts: () => [] },
  planet: { text: "Planet. Jaraknya ke kedua fokus selalu berjumlah sama, 2a.", facts: s => { const p = M.kepler(M.frac(s.c / M.ELL.run), M.ELL.e), r1 = Math.hypot(p.x, p.y), r2 = Math.hypot(p.x + 2 * M.ELL.e, p.y); return [['r₁', `${F(r1, 2)} a`], ['r₂', `${F(r2, 2)} a`], ["r₁ + r₂", `${F(r1 + r2, 2)} a`]]; } },
  string: { text: "Lingkaran tali di sekeliling dua pin menggambar bentuk ini persis: panjang tali tidak pernah berubah.", facts: () => [] },
  // 3.2
  orbit2: { text: "Orbit dengan eksentrisitas 0.6, kira-kira bentuk orbit beberapa komet.", facts: () => [] },
  near: { text: "Luas yang disapu dalam sepersepuluh orbit di dekat perihelion: jari-jari pendek, busur panjang.", facts: () => [['time', "1/10 periode"]] },
  far: { text: "Luas yang disapu dalam sepersepuluh orbit di dekat aphelion: jari-jari panjang, busur pendek. Luasnya sama.", facts: () => [['time', "1/10 periode"]] },
  planet2: { text: "Planet bertambah cepat saat jatuh ke arah Matahari dan melambat saat menjauh.", facts: s => { const r = M.rAt(M.frac(s.c / M.AREA.run), M.AREA.e); return [['distance', `${F(r, 2)} a`], ['speed', `${F(M.speed(r), 2)} × rata-rata`]]; } },
  // 3.3
  law: { text: "T² = a³ (tahun, SA). Pada kertas log-log berupa garis lurus berkemiringan 3/2.", facts: () => [] },
  planets: { text: "Delapan planet, masing-masing tepat pada garis.", facts: () => M.PLANETS.map(([n, a, T]) => [n, `${a} SA, ${T} tahun`]) },
  probe3: { text: "Benda apa pun yang mengorbit Matahari, dari asteroid dekat Bumi hingga komet jauh.", facts: s => { const a = M.probeA(s.c); return [['a', `${F(a, 2)} AU`], ['T', `${F(M.third(a), 2)} yr`]]; } },
  // 3.4
  masses: { text: "Dua massa mana pun. Masing-masing merasakan tarikan sama besar, menuju yang lain.", facts: s => [['separation', `${F(M.rNow(s.c), 2)} × awal`]] },
  forces: { text: "Gaya gravitasi: sama besar, berlawanan arah, berkurang menurut 1/r².", facts: s => [['force', `${F(1 / M.rNow(s.c) ** 2, 2)} × awal`]] },
  curve: { text: "F terhadap r: kurva kuadrat terbalik.", facts: () => [["pada 2r", '1/4'], ["pada 3r", '1/9']] },
  // 3.5
  earth: { text: "Bumi, digambar sesuai skala dengan kedua orbit.", facts: () => [['radius', `${k(M.R_E)} km`], ['GM', `${sci(M.GM_E, 3)} m³/s²`]] },
  iss: { text: "Stasiun Luar Angkasa Internasional, di orbit rendah Bumi.", facts: () => [['altitude', `sekitar ${M.ISS.alt} km`], ['speed', `${F(M.ISS_V / 1000, 2)} km/s`], ['period', `${F(M.ISS_T / 60)} min`]] },
  geo: { text: "Satelit geostasioner: satu orbit per hari sideris, sehingga ia menggantung di atas satu titik di khatulistiwa. (Gambar memperlihatkan stasiun membuat " + M.ISS_LAPS + " putaran per hari; angka sebenarnya sekitar " + F(M.SIDEREAL_DAY / M.ISS_T) + '.)', facts: () => [['radius', `${k(M.GEO_R)} km`], ['altitude', `${k(M.GEO_ALT)} km`], ['speed', `${F(M.GEO_V / 1000, 2)} km/s`]] },
};
