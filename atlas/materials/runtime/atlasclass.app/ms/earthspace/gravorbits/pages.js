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
    kicker: "Bab 3", title: "Orbit dan graviti", sub: "bagaimana planet, bulan dan satelit bergerak, dan mengapa",
    body: `
      <p class="lede">Planet tidak bergerak dalam bulatan pada laju yang tetap. Pada awal 1600-an Johannes Kepler, berdasarkan pemerhatian teliti Tycho Brahe terhadap Marikh, menemui tiga peraturan yang diikuti oleh setiap planet. Beberapa dekad kemudian Isaac Newton menunjukkan bahawa ketiga-tiganya datang daripada satu punca: graviti.</p>
      <p>Rajah menunjukkan planet pada orbit yang memanjang. Ia memecut melepasi Matahari dan merangkak di hujung jauh, namun garis dari Matahari ke planet menyapu luas yang sama dalam setiap tempoh masa yang sama: baji merah berhampiran Matahari dan baji biru yang jauh masing-masing disapu dalam satu persepuluh orbit.</p>
      <p>Hukum yang sama yang menggerakkan sistem suria meletakkan Bulan dalam orbitnya dan memastikan satelit di atas kepala, dan dengannya kita boleh menimbang Matahari.</p>`,
    cam: { target: [ST.areas + 1, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'near', look: {}, scene: 'areas',
    fig: "Luas sama dalam masa sama",
  },
  {
    kicker: '3.1', title: "Hukum pertama Kepler", sub: "setiap orbit ialah elips dengan Matahari pada satu fokus",
    body: `
      <p class="lede"><b>Elips</b> ialah bentuk yang anda lukis dengan gelung tali di sekeliling dua pin: jumlah jarak ke kedua-dua pin (<b>fokus</b>) kekal sama, ${tex.inline(String.raw`r_1 + r_2 = 2a`)}, dengan <i>a</i> ialah <b>separuh paksi major</b>, separuh daripada lebar terpanjang.</p>
      <p><b>Hukum pertama Kepler:</b> setiap planet bergerak pada elips dengan Matahari pada satu fokus. Fokus yang satu lagi kosong. Titik terdekat ialah <b>perihelion</b>, pada jarak ${tex.inline(String.raw`a(1-e)`)}; yang terjauh ialah <b>aphelion</b>, pada ${tex.inline(String.raw`a(1+e)`)}.</p>
      <p><b>Kesipian</b> <i>e</i> mengukur betapa memanjangnya elips, dari 0 (bulatan) ke arah 1. Orbit dalam rajah mempunyai <i>e</i> = ${M.ELL.e}. Orbit planet sebenar hampir bulatan:</p>
      <table class="data">
        <tr><th>orbit</th><th>kesipian</th></tr>
        ${[VENUS, EARTH, MARS, MERCURY].map(p => `<tr><td>${p[0]}</td><td>${p[3]}</td></tr>`).join('')}
        <tr><td>Komet Halley</td><td>${M.HALLEY.e}</td></tr>
      </table>
      <p><b>Contoh.</b> Orbit Bumi mempunyai <i>a</i> = 1 AU (${sci(M.AU, 3)} m) dan <i>e</i> = ${EARTH[3]}. Pada perihelion, awal Januari, ia berjarak ${F(M.EARTH_PERI, 3)} AU, kira-kira ${F(M.PERI_KM)} juta km dari Matahari; pada aphelion, awal Julai, ${F(M.EARTH_APH, 3)} AU, kira-kira ${F(M.APH_KM)} juta km. Perbezaan kira-kira 3% itu bukan punca musim: Bumi paling dekat dengan Matahari pada musim sejuk Hemisfera Utara. Musim datang daripada kecondongan paksi Bumi.</p>`,
    cam: { target: [ST.ellipse - 0.5, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'string', look: {}, scene: 'ellipse',
    fig: "Elips dan fokusnya",
  },
  {
    kicker: '3.2', title: "Hukum kedua Kepler", sub: "luas sama dalam masa yang sama",
    body: `
      <p class="lede"><b>Hukum kedua Kepler:</b> garis dari Matahari ke planet menyapu luas yang sama dalam sela masa yang sama.</p>
      <p><b>Rajah.</b> Kedua-dua baji ialah apa yang disapu garis itu dalam satu persepuluh orbit. Berhampiran Matahari garisnya pendek, jadi planet mesti menempuh bahagian orbit yang panjang untuk menyapu luas itu; jauh dari Matahari garisnya panjang, jadi bahagian yang pendek sudah memadai. Maka planet bergerak paling laju pada perihelion dan paling perlahan pada aphelion (anak panah menunjukkan lajunya).</p>
      <p>Nisbah laju terpantas kepada terperlahannya ialah</p>
      <div class="eq">${tex(String.raw`\frac{v_{\text{perihelion}}}{v_{\text{aphelion}}} = \frac{r_{\text{aphelion}}}{r_{\text{perihelion}}} = \frac{1 + e}{1 - e}`)}</div>
      <p>Bagi orbit dalam rajah (<i>e</i> = ${M.AREA.e}) ia ialah ${F(M.SPEED_RATIO(M.AREA.e))}: empat kali lebih laju berhampiran Matahari. Bagi Bumi ia hanya ${F(M.EARTH_V_RATIO, 3)}, perbezaan kira-kira ${Math.round(100 * (M.EARTH_V_RATIO - 1))}%. Komet pada elips panjang berpusing mengelilingi Matahari dalam beberapa minggu dan menghabiskan beberapa dekad jauh di luar.</p>
      <p><b>Mengapa.</b> Tarikan Matahari sentiasa menuju terus ke Matahari, jadi ia boleh mempercepat atau memperlahankan planet tetapi tidak boleh memusingkannya mengelilingi Matahari. Akibatnya momentum sudut planet kekal sama, dan itulah luas sama dalam masa sama. Planet yang jatuh ke dalam menuju perihelion memecut, sama seperti bola yang bergolek menuruni bukit.</p>`,
    cam: { target: [ST.areas + 1, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'planet2', look: {}, scene: 'areas',
    fig: "Luas sama dalam masa sama",
  },
  {
    kicker: '3.3', title: "Hukum ketiga Kepler", sub: "orbit lebih besar mengambil masa lebih lama, mengikut satu peraturan",
    body: `
      <p class="lede"><b>Hukum ketiga Kepler:</b> kuasa dua tempoh orbit planet berkadar dengan kuasa tiga separuh paksi majornya. Dengan <i>T</i> dalam tahun dan <i>a</i> dalam AU, bagi apa-apa yang mengorbit Matahari,</p>
      <div class="eq">${tex(String.raw`T^2 = a^3`)}</div>
      <table class="data">
        <tr><th>planet</th><th><i>a</i> (AU)</th><th><i>T</i> (tahun)</th><th><i>T</i>² ÷ <i>a</i>³</th></tr>
        ${M.PLANETS.map(([n, a, T]) => `<tr><td>${n}</td><td>${a}</td><td>${T}</td><td>${F(T * T / a ** 3, 3)}</td></tr>`).join('')}
      </table>
      <p><b>Rajah</b> memplot ini pada kertas log-log, tempat hukum itu menjadi garis lurus berkecerunan 3/2 (kerana log <i>T</i> = 1.5 log <i>a</i>). Setiap planet berada padanya.</p>
      <p><b>Contoh.</b> Orbit Marikh selebar ${MARS[1]} AU (separuh paksi majornya), jadi tahunnya ialah ${tex.inline(String.raw`${MARS[1]}^{3/2} \approx ${F(M.third(MARS[1]), 2)}`)} tahun Bumi, sangat hampir dengan ${MARS[2]} yang diukur. Asteroid yang mengorbit pada ${M.EX3.a} AU mengambil masa ${tex.inline(String.raw`${M.EX3.a}^{3/2} = ${M.third(M.EX3.a)}`)} tahun.</p>
      <p>Peraturan itu berlaku bagi apa-apa yang mengorbit jasad pusat yang sama: bulan Musytari mengikut <i>T</i>² ∝ <i>a</i>³ mereka sendiri, dengan pemalar yang berbeza, kerana pemalar bergantung pada jisim jasad pusat (halaman 3.4).</p>`,
    cam: { target: [ST.third, 0.3, 0], az: 0, el: 4, dist: 29 }, lit: 'law', look: {}, scene: 'third',
    fig: "Hukum ketiga Kepler",
  },
  {
    kicker: '3.4', title: "Hukum graviti Newton", sub: "satu daya di sebalik ketiga-tiga hukum",
    body: `
      <p class="lede">Newton mencadangkan bahawa setiap jisim menarik setiap jisim lain dengan daya yang berkadar dengan kedua-dua jisim dan berkadar songsang dengan kuasa dua jarak antara pusatnya:</p>
      <div class="eq">${tex(String.raw`F = \frac{G M m}{r^2}, \qquad G = ${sciT(M.G, 3)}\ \text{N}\,\text{m}^2/\text{kg}^2`)}</div>
      <p><b>Rajah.</b> Kedua-dua jisim saling menarik dengan daya yang sama dan bertentangan (hukum ketiga Newton). Apabila ia menjauh daya berkurang dengan cepat: pada jarak dua kali ganda ia suku sekuat, pada tiga kali ganda satu persembilan, lengkung di bawah.</p>
      <p><b>Contoh.</b> Matahari (${sci(M.M_SUN, 3)} kg) dan Bumi (${sci(M.M_EARTH, 3)} kg), berjarak ${sci(M.AU, 3)} m, saling menarik dengan kira-kira ${sci(M.F_SUN_EARTH)} N. Pelajar ${M.W_EX.kg} kg di permukaan Bumi, ${k(M.R_E)} km dari pusatnya, ditarik dengan ${k(M.WEIGHT)} N: beratnya.</p>
      <p><b>Dari Newton ke Kepler.</b> Bagi orbit bulatan, graviti membekalkan daya memusat, ${tex.inline(String.raw`GMm/r^2 = m v^2/r`)}, dan lajunya ialah lilitan dibahagi tempoh, ${tex.inline(String.raw`v = 2\pi r/T`)}. Bersama-sama ia memberikan</p>
      <div class="eq">${tex(String.raw`T^2 = \frac{4\pi^2}{GM}\, r^3`)}</div>
      <p>iaitu hukum ketiga Kepler, dengan pemalar ditentukan oleh jisim pusat <i>M</i>. Dibalikkan, mana-mana orbit menimbang apa yang dikelilinginya. Orbit Bumi (<i>r</i> = 1 AU, <i>T</i> = 1 tahun = ${sci(M.YEAR, 3)} s) memberikan jisim Matahari:</p>
      <div class="eq">${tex(String.raw`M = \frac{4\pi^2 r^3}{G T^2} \approx ${sciT(M.M_SUN_CALC)}\ \text{kg}`)}</div>`,
    cam: { target: [ST.newton, -0.6, 0], az: 0, el: 4, dist: 26 }, lit: 'forces', look: {}, scene: 'newton',
    fig: "Graviti antara dua jisim",
  },
  {
    kicker: '3.5', title: "Satelit dan bulan", sub: "jatuh mengelilingi Bumi",
    body: `
      <p class="lede">Satelit sentiasa jatuh ke arah Bumi, tetapi ia bergerak ke sisi begitu laju sehingga permukaan Bumi melengkung menjauh di bawahnya secepat ia jatuh. Bagi orbit bulatan berjejari <i>r</i> (diukur dari pusat Bumi), graviti memberikan laju dan tempoh:</p>
      <div class="eq">${tex(String.raw`v = \sqrt{\frac{GM}{r}}, \qquad T = \frac{2\pi r}{v}`)}</div>
      <p>Bagi Bumi, <i>GM</i> = ${sci(M.GM_E, 3)} m³/s².</p>
      <p><b>Orbit rendah.</b> Stesen Angkasa Antarabangsa terbang kira-kira ${M.ISS.alt} km ke atas, jadi <i>r</i> = ${k(M.R_E)} + ${M.ISS.alt} = ${k(M.ISS_R)} km. Ia bergerak pada ${F(M.ISS_V / 1000, 2)} km/s dan mengelilingi dalam ${F(M.ISS_T / 60)} minit, kira-kira ${F(M.SIDEREAL_DAY / M.ISS_T)} kali sehari.</p>
      <p><b>Orbit geopegun.</b> Satelit yang mengelilingi sekali setiap hari sidereal (${k(M.SIDEREAL_DAY)} s), di atas khatulistiwa dan dalam arah Bumi berputar, kekal di atas satu tempat. Hukum ketiga Kepler menentukan jejarinya:</p>
      <div class="eq">${tex(String.raw`r = \left(\frac{GM\,T^2}{4\pi^2}\right)^{1/3} \approx ${k(M.GEO_R)}\ \text{km}`)}</div>
      <p>kira-kira ${k(M.GEO_ALT)} km di atas permukaan. Satelit cuaca dan TV berada di situ, bergerak pada hanya ${F(M.GEO_V / 1000, 2)} km/s. <b>Rajah</b> mengikut skala: stesen melintas tepat di atas Bumi manakala satelit geopegun berputar bersama titik biru di khatulistiwa.</p>
      <p>Bulan mengikut hukum yang sama, ${k(M.MOON.a)} km jauhnya, sekali setiap ${M.MOON.T} hari. Orbit yang lebih tinggi sentiasa lebih perlahan dan mengambil masa lebih lama.</p>`,
    cam: { target: [ST.sats, 0, 0], az: 0, el: 8, dist: 46 }, lit: 'geo', look: {}, scene: 'sats',
    fig: "Dua orbit mengelilingi Bumi, mengikut skala",
  },
];

export const PLATES = {
  // 3.1
  orbit: { text: "Elips, dilukis jauh lebih memanjang daripada planet supaya bentuknya kelihatan.", facts: () => [['eccentricity', `${M.ELL.e}`]] },
  sun: { text: "Matahari berada pada satu fokus elips. Fokus yang satu lagi hanyalah satu titik dalam ruang.", facts: () => [] },
  planet: { text: "Planet. Jaraknya ke kedua-dua fokus sentiasa berjumlah panjang yang sama, 2a.", facts: s => { const p = M.kepler(M.frac(s.c / M.ELL.run), M.ELL.e), r1 = Math.hypot(p.x, p.y), r2 = Math.hypot(p.x + 2 * M.ELL.e, p.y); return [['r₁', `${F(r1, 2)} a`], ['r₂', `${F(r2, 2)} a`], ["r₁ + r₂", `${F(r1 + r2, 2)} a`]]; } },
  string: { text: "Gelung tali di sekeliling dua pin melukis bentuk ini dengan tepat: panjang tali tidak pernah berubah.", facts: () => [] },
  // 3.2
  orbit2: { text: "Orbit berkesipian 0.6, kira-kira bentuk orbit sesetengah komet.", facts: () => [] },
  near: { text: "Luas yang disapu dalam satu persepuluh orbit berhampiran perihelion: jejari pendek, lengkok panjang.", facts: () => [['time', "1/10 tempoh"]] },
  far: { text: "Luas yang disapu dalam satu persepuluh orbit berhampiran aphelion: jejari panjang, lengkok pendek. Luas sama.", facts: () => [['time', "1/10 tempoh"]] },
  planet2: { text: "Planet memecut apabila jatuh ke arah Matahari dan memperlahan apabila mendaki menjauh.", facts: s => { const r = M.rAt(M.frac(s.c / M.AREA.run), M.AREA.e); return [['distance', `${F(r, 2)} a`], ['speed', `${F(M.speed(r), 2)} × purata`]]; } },
  // 3.3
  law: { text: "T² = a³ (tahun, AU). Pada kertas log-log ia ialah garis lurus berkecerunan 3/2.", facts: () => [] },
  planets: { text: "Lapan planet, masing-masing tepat pada garis.", facts: () => M.PLANETS.map(([n, a, T]) => [n, `${a} AU, ${T} thn`]) },
  probe3: { text: "Mana-mana jasad yang mengorbit Matahari, daripada asteroid hampir Bumi hingga komet yang jauh.", facts: s => { const a = M.probeA(s.c); return [['a', `${F(a, 2)} AU`], ['T', `${F(M.third(a), 2)} yr`]]; } },
  // 3.4
  masses: { text: "Mana-mana dua jisim. Setiap satu merasai tarikan sama besar, ke arah yang satu lagi.", facts: s => [['separation', `${F(M.rNow(s.c), 2)} × permulaan`]] },
  forces: { text: "Daya graviti: sama besar, berlawanan arah, berkurang sebagai 1/r².", facts: s => [['force', `${F(1 / M.rNow(s.c) ** 2, 2)} × permulaan`]] },
  curve: { text: "F melawan r: lengkung songsang kuasa dua.", facts: () => [["pada 2r", '1/4'], ["pada 3r", '1/9']] },
  // 3.5
  earth: { text: "Bumi, dilukis mengikut skala dengan kedua-dua orbit.", facts: () => [['radius', `${k(M.R_E)} km`], ['GM', `${sci(M.GM_E, 3)} m³/s²`]] },
  iss: { text: "Stesen Angkasa Antarabangsa, dalam orbit rendah Bumi.", facts: () => [['altitude', `kira-kira ${M.ISS.alt} km`], ['speed', `${F(M.ISS_V / 1000, 2)} km/s`], ['period', `${F(M.ISS_T / 60)} min`]] },
  geo: { text: "Satelit geopegun: satu orbit setiap hari sidereal, jadi ia tergantung di atas satu titik di khatulistiwa. (Rajah menunjukkan stesen membuat " + M.ISS_LAPS + " pusingan sehari; angka sebenar ialah kira-kira " + F(M.SIDEREAL_DAY / M.ISS_T) + '.)', facts: () => [['radius', `${k(M.GEO_R)} km`], ['altitude', `${k(M.GEO_ALT)} km`], ['speed', `${F(M.GEO_V / 1000, 2)} km/s`]] },
};
