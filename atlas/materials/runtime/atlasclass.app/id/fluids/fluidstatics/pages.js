// Chapter 2, page by page: pressure in a fluid at rest. Text on the left page; on the right, the camera, the one lit
// thing and which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 3.6 });
const flat = (k, dist, dy = 1.9) => ({ target: [SPOT[k], dy, 0], az: 0, el: 3, dist: dist * 3.6 });
const kPa = (p, n = 1) => `${f(p / 1000, n)} kPa`;
const ph = (k, s) => M.phase(k, s);
const EX = M.MANO_EX, PA_EX = M.manoPA(EX.h1, EX.h2);

export const PAGES = [
  {
    kicker: "Bab 2", title: "Tekanan dan statika fluida ", sub: "dorongan yang sama ke segala arah ",
    body: `
      <p class="lede">Fluida yang diam tidak dapat menanggung tegangan geser (Bab 1), sehingga satu-satunya gaya yang dapat diberikan satu bagian padanya ke bagian lain adalah dorongan tegak lurus pada permukaan di antara keduanya: <b>tekanan</b>, gaya per luas, dalam pascal (1 Pa = 1 N/m²).</p>
      <p>Potong sebuah baji kecil dari air yang diam. Tiga sisinya menanggung tekanan <i>p<sub>x</sub></i>, <i>p<sub>z</sub></i>, dan <i>p<sub>s</sub></i>. Beratnya sebanding dengan volumenya, δ<i>x</i> δ<i>z</i>, sedangkan gaya tekanan sebanding dengan luas sisinya, δ<i>x</i> dan δ<i>z</i>, sehingga saat baji mengecil menjadi satu titik, berat itu hilang dan keseimbangan gaya menyisakan</p>
      <div class="eq">${tex(String.raw`p_x = p_z = p_s`)}</div>
      <p>untuk sudut θ mana pun pada sisi miring. <b>Tekanan di satu titik sama ke segala arah</b> (hukum Pascal). Tekanan adalah skalar: satu bilangan di setiap titik, yang dicari bab ini di mana pun dalam fluida diam.</p>
      <p class="hintline">Setiap panah sama panjang: tekanan sama pada setiap sisi, berapa pun sudutnya.</p> `,
    cam: cam('wedge', 3.6, { dy: 0.6, dx: 0.1, el: 8 }), lit: 'wedge', look: {}, scene: 'wedge',
    fig: "Baji air diam ",
  },
  {
    kicker: '2.1', title: "Tekanan bertambah dengan kedalaman ", sub: "persamaan dasar statika fluida ",
    body: `
      <p class="lede">Ikuti kubus air kecil, sisinya ${f(M.ELEM.d * 100, 0)} cm, saat ia tenggelam. Kubus itu tetap seimbang, sehingga dorongan ke atas pada sisi bawahnya harus melebihi dorongan ke bawah pada sisi atasnya tepat sebesar beratnya.</p>
      <p>Tuliskan itu untuk lempengan setebal <i>dz</i> dan luas <i>A</i>, dengan <i>z</i> ke atas: <i>p A</i> − (<i>p</i> + <i>dp</i>)<i>A</i> − γ<i>A dz</i> = 0, sehingga</p>
      <div class="eq">${tex(String.raw`\frac{dp}{dz} = -\gamma`)}</div>
      <p>Tekanan menurun ke arah atas, dengan laju sama dengan berat jenis. Ke samping tekanan tidak berubah sama sekali: gaya-gaya horizontal pada fluida diam tidak punya apa pun untuk diseimbangkan selain satu sama lain, sehingga <b>titik-titik pada kedalaman yang sama dalam fluida bersambung yang sama memiliki tekanan yang sama</b>.</p>
      ${rows(['depth', "dorongan ke bawah di atas ", "dorongan ke atas di bawah ", 'weight'], [1, 2, 4].map(h => { const F = M.elemForces(h); return [`${h} m`, `${f(F.top, 1)} N`, `${f(F.bot, 1)} N`, `${f(F.W, 2)} N`]; }))}
      <p>Pada setiap kedalaman selisihnya adalah berat kubus, ${f(M.elemForces(1).W, 2)} N, meskipun kedua dorongan bertambah.</p>
      <p class="hintline">Tekanan terukur, air pada 20 °C (γ = ${big(M.GAMMA_W)} N/m³).</p> `,
    cam: cam('element', 5.2, { dy: 2.6, el: 6 }), lit: 'elem', look: {}, scene: 'element',
    fig: "Kubus air yang turun ",
  },
  {
    kicker: '2.2', title: "Tekanan hidrostatis ", sub: "hanya kedalaman yang penting ",
    body: `
      <p class="lede">Untuk zat cair, γ konstan, dan pengintegralan <i>dp</i>/<i>dz</i> = −γ sampai kedalaman <i>h</i> dari permukaan bebas bertekanan <i>p</i><sub>0</sub> memberikan</p>
      <div class="eq">${tex(String.raw`p = \gamma h + p_0`)}</div>
      <p>Tidak ada apa pun tentang wadah yang muncul. Ketiga bejana memuat jumlah air yang sangat berbeda, tetapi berbagi satu saluran, sehingga airnya berdiri pada satu tinggi, dan di dasar masing-masing, ${f(M.VESSELS.h0 + M.VESSELS.base, 2)} m ke bawah, tekanannya sama, ${kPa(M.pBottom(M.VESSELS.h0 + M.VESSELS.base), 2)} terukur. Ini mengejutkan orang cukup hebat sehingga dinamai <b>paradoks hidrostatis</b>.</p>
      <p>Patokan untuk air: sekitar ${f(M.GAMMA_W / 1000, 1)} kPa per meter kedalaman, atau satu atmosfer tambahan setiap ${f(M.P_ATM / M.GAMMA_W, 1)} m.</p>
      <p>Gagasan yang sama membuat <b>dongkrak hidraulik</b> bekerja: dorongan pada piston kecil menaikkan tekanan di mana pun dalam fluida yang bersambung, dan piston dengan luas 100 kali lipat merasakan gaya 100 kali lipat.</p> `,
    cam: cam('paradox', 4.0, { dy: 0.6, el: 9 }), lit: 'vessels', look: {}, scene: 'paradox',
    fig: "Tiga bejana, satu tinggi ",
  },
  {
    kicker: '2.3', title: "Mutlak, terukur, dan vakum ", sub: "dari nol yang mana tekanan diukur ",
    body: `
      <p class="lede"><b>Tekanan mutlak</b> diukur dari vakum sempurna. Kebanyakan alat ukur membaca selisih terhadap atmosfer di sekitarnya: <b>tekanan terukur</b> (gauge). Di bawah tekanan atmosfer, kekurangannya sering disebut <b>vakum</b>.</p>
      <div class="eq">${tex(String.raw`p_\text{gauge} = p_\text{abs} - p_\text{atm}`)}</div>
      <p>Dengan atmosfer standar, ${big(M.P_ATM)} Pa:</p>
      ${rows(['', 'absolute', 'gauge'], [['A', kPa(M.PT_A, 0), kPa(M.gauge(M.PT_A))], ['B', kPa(M.PT_B, 0), `${kPa(M.gauge(M.PT_B))} (vakum sebesar ${kPa(-M.gauge(M.PT_B))}) `]])}
      <p>Ban pada “32 psi” bertekanan 32 psi terukur, sekitar 47 psi mutlak. Tekanan mutlak tidak pernah negatif; tekanan terukur bisa, sampai −${f(M.P_ATM / 1000, 1)} kPa pada permukaan laut.</p>
      <p>Mana yang dipakai? Hukum gas ideal dan tekanan uap memerlukan tekanan mutlak. Gaya pada dinding dengan udara di sisi lainnya memerlukan tekanan terukur, karena atmosfer mendorong kedua sisi dan saling meniadakan.</p> `,
    cam: flat('scales', 5.4), lit: 'gauge', look: {}, scene: 'scales',
    fig: "Satu tekanan, diukur dari dua nol ",
  },
  {
    kicker: '2.4', title: "Barometer ", sub: "menimbang atmosfer ",
    body: `
      <p class="lede">Isi tabung dengan raksa, tutup satu ujungnya dan tegakkan terbalik dalam sebuah cawan. Raksa turun sampai kolom yang tersisa dalam tabung sebesar yang dapat ditahan atmosfer. Di atasnya hampir vakum, hanya berisi uap raksa sekitar 0.16 Pa. Evangelista Torricelli melakukan ini pada 1643.</p>
      <div class="eq">${tex(String.raw`p_\text{atm} = \gamma h + p_\text{vapor}`)}</div>
      <p>Pada 20 °C (γ = ${big(M.GAMMA_HG)} N/m³), tekanan standar menahan ${f(M.baroHg() * 1000, 0)} mm. Angka standar 760 mm berlaku untuk raksa pada 0 °C, yang sedikit lebih rapat.</p>
      <p>Barometer air memerlukan ${f(M.baroW(), 2)} m, dan tekanan uapnya tidak lagi dapat diabaikan: ${f(M.PV_W / 1000, 2)} kPa pada 20 °C mengurangi kolom sebesar ${f(M.PV_W / M.GAMMA_W * 100, 0)} cm.</p>
      <p>Saat sistem cuaca lewat, tekanan atmosfer berayun beberapa kilopascal, dan raksa mengikutinya: kolom yang turun berarti tekanan rendah akan datang.</p> `,
    cam: cam('baro', 2.4, { dy: 0.65, el: 8 }), lit: 'hgbaro', look: {}, scene: 'baro',
    fig: "Barometer raksa dan air ",
  },
  {
    kicker: '2.5', title: "Manometer pipa-U ", sub: "tekanan dari kolom zat cair ",
    body: `
      <p class="lede">Pipa-U berisi zat cair berat membaca tekanan tanpa bagian yang bergerak. Aturannya: mulai dari satu ujung, <b>tambahkan γ<i>h</i> saat turun, kurangkan saat naik</b>, dan akhiri di ujung lainnya.</p>
      <p>Dari pipa di A, turun melalui air sampai raksa, lalu naik sepanjang raksa sampai ujung terbuka bertekanan atmosfer (nol terukur):</p>
      <div class="eq">${tex(String.raw`p_A + \gamma_w h_1 - \gamma_\text{Hg} h_2 = 0`)}</div>
      <p>Dengan <i>h</i><sub>1</sub> = ${f(EX.h1 * 100, 0)} cm dan <i>h</i><sub>2</sub> = ${f(EX.h2 * 100, 0)} cm:</p>
      <div class="eq">${tex(String.raw`p_A = ${big(M.GAMMA_HG)}(${EX.h2}) - ${big(M.GAMMA_W)}(${EX.h1}) = ${big(PA_EX)}\ \text{Pa}`)}</div>
      <p>sekitar ${kPa(PA_EX)} terukur. Raksa dipakai karena sangat rapat: ${f(M.GAMMA_HG / M.GAMMA_W, 1)} kali air, sehingga tekanan besar muat dalam tabung pendek. Untuk tekanan kecil, zat cair yang lebih ringan memberi kolom yang lebih panjang dan lebih mudah dibaca.</p> `,
    cam: cam('manometer', 2.6, { dy: 0.95, dx: -0.3, el: 6 }), lit: 'utube', look: {}, scene: 'manometer',
    fig: "Manometer pipa-U pada pipa air ",
  },
  {
    kicker: '2.6', title: "Manometer miring ", sub: "memperpanjang pembacaan yang kecil ",
    body: `
      <p class="lede">Beda tekanan ${M.inclDp(0.5)} Pa, yang lazim pada saluran udara dan terowongan angin berkelajuan rendah, hanya menaikkan air ${f(M.inclDp(0.5) / M.GAMMA_W * 1000, 1)} mm: sulit dibaca. Miringkan tabung pada sudut kecil θ dan zat cair harus menempuh panjang ℓ sepanjang tabung untuk naik setinggi yang sama:</p>
      <div class="eq">${tex(String.raw`\Delta p = \gamma\,\ell\sin\theta \quad\Rightarrow\quad \ell = \frac{\Delta p}{\gamma \sin\theta}`)}</div>
      <p>Pada θ = ${M.INCL.theta}°, pembacaan diperpanjang 1/sin θ = ${f(1 / Math.sin(M.INCL.theta * Math.PI / 180), 2)} kali: ${M.inclDp(0.5)} Pa terbaca sebagai ${f(M.inclLength(M.inclDp(0.5)) * 1000, 0)} mm sepanjang tabung.</p>
      <p>Bejana penampung dibuat jauh lebih lebar daripada tabung, sehingga permukaannya sendiri nyaris tidak turun dan pembacaan diambil dari tabung saja.</p>
      <p class="hintline">Air dalam tabung. Pembacaan digambar 10 kali ukurannya.</p> `,
    cam: cam('inclined', 2.2, { dy: 0.55, el: 8 }), lit: 'incl', look: {}, scene: 'inclined',
    fig: "Manometer tabung miring ",
  },
  {
    kicker: '2.7', title: "Atmosfer standar ", sub: "saat fluidanya sendiri termampatkan ",
    body: `
      <p class="lede">Massa jenis udara turun terhadap ketinggian, sehingga γ dalam <i>dp</i>/<i>dz</i> = −γ tidak konstan. Masukkan ρ = <i>p</i>/(<i>RT</i>) ke dalamnya:</p>
      <div class="eq">${tex(String.raw`\frac{dp}{dz} = -\frac{g\,p}{R\,T(z)}`)}</div>
      <p><b>Atmosfer Standar AS</b> menetapkan <i>T</i>(<i>z</i>): ${f(M.ATM.T0 - 273.15, 0)} °C dan ${big(M.P_ATM)} Pa pada permukaan laut, mendingin ${M.ATM.beta * 1000} K per km sepanjang troposfer sampai 11 km. Pengintegralan memberikan</p>
      <div class="eq">${tex(String.raw`p = p_0\left(1 - \frac{\beta z}{T_0}\right)^{g/(R\beta)}, \qquad \frac{g}{R\beta} = ${f(M.EXP, 2)}`)}</div>
      ${rows(['z', 'T', 'p', 'ρ'], [0, 1600, 5000, 11000].map(z => [`${f(z / 1000, 1)} km`, `${f(M.tAt(z) - 273.15, 1)} °C`, kPa(M.pStd(z)), `${f(M.rhoStd(z), 3)} kg/m³`]))}
      <p>Jika udara dianggap tak termampatkan, pada massa jenis permukaan laut, atmosfer akan habis pada ${f(M.ZTOP / 1000, 1)} km. Namun, dalam beberapa ratus meter massa jenisnya nyaris tidak berubah, itulah sebabnya γ konstan cukup baik untuk gedung atau balon.</p> `,
    cam: flat('atmos', 5.4), lit: 'std', look: {}, scene: 'atmos',
    fig: "Tekanan terhadap ketinggian ",
  },
];

export const PLATES = {
  wedge: { text: "Gaya-gaya pada baji, per meter kedalaman. Secara horizontal p_x δz menyeimbangkan bagian sisi miring p_s δs sin θ; secara vertikal p_z δx menyeimbangkan p_s δs cos θ. Karena δz = δs sin θ dan δx = δs cos θ, tekanan-tekanannya sama. ", facts: s => { const th = M.wedgeAngle(ph('wedge', s)), w = M.wedgeForces(th, 0.01); return [['θ', `${f(th * 180 / Math.PI, 0)}°`], ["p_x = p_z ", kPa(M.WEDGE.p, 0)], ['p_s', kPa(w.ps, 0)]]; } },
  elem: { text: "Kubus dalam keseimbangan: dorongan dari bawah melebihi dorongan dari atas tepat sebesar beratnya, pada setiap kedalaman. ", facts: s => { const h = M.elemDepth(ph('element', s)), F = M.elemForces(h); return [["kedalaman (pusat) ", `${f(h, 2)} m`], ["dari atas ", `${f(F.top, 1)} N`], ["dari bawah", `${f(F.bot, 1)} N`], ['difference', `${f(F.bot - F.top, 2)} N`], ['weight', `${f(F.W, 2)} N`]]; } },
  column: { text: "Kolom air di atas sisi atas kubus. Beratnya, ditambah atmosfer di atasnya, adalah dorongan pada sisi itu. ", facts: s => { const h = M.elemDepth(ph('element', s)) - M.ELEM.d / 2; return [['height', `${f(h, 2)} m`], ["berat per m² ", `${f(M.GAMMA_W * h / 1000, 2)} kN`], ["p terukur ", kPa(M.GAMMA_W * h, 2)]]; } },
  vessels: { text: "Bejana-bejana berbagi satu badan air, sehingga permukaan bebasnya sama tinggi dan tekanan pada setiap dasar adalah γh, apa pun isi bejana. ", facts: s => { const h = M.vesselLevel(ph('paradox', s)) + M.VESSELS.base; return [["kedalaman h", `${f(h, 2)} m`], ["p = γh ", kPa(M.pBottom(h), 2)], ['absolute', kPa(M.pBottom(h) + M.P_ATM)]]; } },
  abs: { text: "Tekanan mutlak dihitung dari nol, vakum sempurna. Atmosfer setempat adalah satu titik pada skala itu. ", facts: () => [["atmosfer standar ", `${big(M.P_ATM)} Pa `], ['A', kPa(M.PT_A, 0)], ['B', kPa(M.PT_B, 0)]] },
  gauge: { text: "Tekanan terukur dihitung dari atmosfer: positif di atasnya, vakum di bawahnya. ", facts: s => { const p = M.scaleAt(ph('scales', s)); return [["pembacaan, mutlak ", kPa(p)], ['gauge', kPa(M.gauge(p))]]; } },
  hgbaro: { text: "Kolom raksa. Beratnya per luas adalah apa yang didorongkan atmosfer pada cawan, dan kolom itu naik turun mengikuti cuaca. ", facts: s => { const p = M.weather(ph('baro', s)); return [['p_atm', kPa(p, 2)], ["h = p/γ ", `${f(M.baroHg(p) * 1000, 0)} mm`]]; } },
  wbaro: { text: "Air, digambar sepersepuluh tingginya. Tekanan uapnya mengisi bagian atas dan mengurangi kolom sekitar 24 cm. ", facts: s => { const p = M.weather(ph('baro', s)); return [["h = (p − p_v)/γ ", `${f(M.baroW(p), 2)} m`], ["p_v pada 20 °C ", `${M.PV_W} Pa `]]; } },
  utube: { text: "Telusuri sekeliling tabung: dari A tambahkan γ_w h₁ ke bawah sampai antarmuka, kurangkan γ_Hg h₂ ke atas sampai permukaan terbuka, dan totalnya nol terukur. ", facts: s => { const p = M.pAAt(ph('manometer', s)), x = M.manoX(p); return [['h₁', `${f((M.MANO.H1 + x) * 100, 1)} cm`], ['h₂', `${f(2 * x * 100, 1)} cm`], ["γ_Hg h₂ − γ_w h₁ ", kPa(M.manoPA(M.MANO.H1 + x, 2 * x), 2)]]; } },
  pipeA: { text: "Pipa air. Tekanannya di A mendorong air turun di kaki kiri sampai tinggi raksa yang berlebih menyeimbangkannya. ", facts: s => [["p_A terukur ", kPa(M.pAAt(ph('manometer', s)), 1)]] },
  incl: { text: "Tabung dimiringkan 10°. Zat cair naik setinggi Δh = Δp/γ, tetapi menempuh panjang ℓ = Δh/sin θ sepanjang tabung, dan itulah yang dibaca. ", facts: s => { const dp = M.inclDp(ph('inclined', s)), l = M.inclLength(dp); return [["Δp", `${f(dp, 0)} Pa `], ["Δh ", `${f(l * Math.sin(M.INCL.theta * Math.PI / 180) * 1000, 2)} mm`], ['ℓ', `${f(l * 1000, 1)} mm`]]; } },
  std: { text: "Atmosfer standar: model atmosfer rata-rata, dipakai untuk menilai pesawat terbang dan mengkalibrasi altimeter. ", facts: s => { const z = M.altAt(ph('atmos', s)); return [['z', `${f(z / 1000, 2)} km`], ['T', `${f(M.tAt(z) - 273.15, 1)} °C`], ['p', kPa(M.pStd(z))], ['ρ', `${f(M.rhoStd(z), 3)} kg/m³`]]; } },
  incomp: { text: "Dua atmosfer yang lebih sederhana sebagai pembanding. Pada massa jenis konstan tekanan turun menurut garis lurus; pada suhu konstan tekanan turun secara eksponensial, p = p₀e^(−gz/RT). ", facts: () => [["massa jenis konstan: habis pada ", `${f(M.ZTOP / 1000, 2)} km`], ["15 °C konstan: p pada 11 km ", kPa(M.pIsoT(11000))], ["standar: p pada 11 km ", kPa(M.pStd(11000))]] },
};
