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
    kicker: "Bab 2", title: "Tekanan dan statik bendalir", sub: "tolakan yang sama ke setiap arah",
    body: `
      <p class="lede">Bendalir pegun tidak boleh menanggung tegasan ricih (Bab 1), jadi satu-satunya daya yang boleh dikenakan satu bahagiannya pada bahagian lain ialah tolakan lurus ke atas permukaan di antaranya: <b>tekanan</b>, daya setiap luas, dalam pascal (1 Pa = 1 N/m²).</p>
      <p>Potong baji kecil daripada air tenang. Tiga mukanya menanggung tekanan <i>p<sub>x</sub></i>, <i>p<sub>z</sub></i> dan <i>p<sub>s</sub></i>. Beratnya berkadar dengan isi padunya, δ<i>x</i> δ<i>z</i>, manakala daya tekanan berkadar dengan luas mukanya, δ<i>x</i> dan δ<i>z</i>, jadi apabila baji mengecil menjadi satu titik berat itu tersingkir dan imbangan daya meninggalkan</p>
      <div class="eq">${tex(String.raw`p_x = p_z = p_s`)}</div>
      <p>untuk sebarang sudut θ muka condong. <b>Tekanan pada satu titik adalah sama ke setiap arah</b> (hukum Pascal). Ia ialah skalar: satu nombor pada setiap titik, yang ditemui bab ini di mana-mana dalam bendalir pegun.</p>
      <p class="hintline">Setiap anak panah sama panjang: tekanan sama pada setiap muka, apa pun sudutnya.</p>`,
    cam: cam('wedge', 3.6, { dy: 0.6, dx: 0.1, el: 8 }), lit: 'wedge', look: {}, scene: 'wedge',
    fig: "Baji air tenang",
  },
  {
    kicker: '2.1', title: "Tekanan bertambah dengan kedalaman", sub: "persamaan asas statik bendalir",
    body: `
      <p class="lede">Ikuti kubus kecil air, ${f(M.ELEM.d * 100, 0)} cm bagi setiap sisi, apabila ia tenggelam. Ia kekal seimbang, jadi tolakan ke atas pada muka bawahnya mesti mengatasi tolakan ke bawah pada muka atasnya dengan tepat sebanyak beratnya.</p>
      <p>Tulis itu untuk kepingan setebal <i>dz</i> dan luas <i>A</i>, dengan <i>z</i> ke atas: <i>p A</i> − (<i>p</i> + <i>dp</i>)<i>A</i> − γ<i>A dz</i> = 0, jadi</p>
      <div class="eq">${tex(String.raw`\frac{dp}{dz} = -\gamma`)}</div>
      <p>Tekanan jatuh apabila naik, pada kadar yang sama dengan berat tentu. Ke sisi ia tidak berubah langsung: daya mengufuk pada bendalir pegun tiada apa untuk diimbangi selain satu sama lain, jadi <b>titik pada kedalaman yang sama dalam bendalir bersambung yang sama mempunyai tekanan yang sama</b>.</p>
      ${rows(['depth', "tolakan ke bawah pada atas", "tolakan ke atas pada bawah", 'weight'], [1, 2, 4].map(h => { const F = M.elemForces(h); return [`${h} m`, `${f(F.top, 1)} N`, `${f(F.bot, 1)} N`, `${f(F.W, 2)} N`]; }))}
      <p>Pada setiap kedalaman perbezaannya ialah berat kubus, ${f(M.elemForces(1).W, 2)} N, walaupun kedua-dua tolakan bertambah.</p>
      <p class="hintline">Tekanan tolok, air pada 20 °C (γ = ${big(M.GAMMA_W)} N/m³).</p>`,
    cam: cam('element', 5.2, { dy: 2.6, el: 6 }), lit: 'elem', look: {}, scene: 'element',
    fig: "Kubus air yang turun",
  },
  {
    kicker: '2.2', title: "Tekanan hidrostatik", sub: "hanya kedalaman yang penting",
    body: `
      <p class="lede">Untuk cecair, γ malar, dan mengamirkan <i>dp</i>/<i>dz</i> = −γ turun sedalam <i>h</i> dari permukaan bebas pada tekanan <i>p</i><sub>0</sub> memberikan</p>
      <div class="eq">${tex(String.raw`p = \gamma h + p_0`)}</div>
      <p>Tiada apa tentang bekas itu muncul. Ketiga-tiga bekas memuatkan jumlah air yang sangat berbeza, tetapi berkongsi satu saluran, jadi airnya berdiri pada satu paras, dan di dasar setiap satu, ${f(M.VESSELS.h0 + M.VESSELS.base, 2)} m ke bawah, tekanannya sama ${kPa(M.pBottom(M.VESSELS.h0 + M.VESSELS.base), 2)} tolok. Ini mengejutkan orang sehingga dinamakan <b>paradoks hidrostatik</b>.</p>
      <p>Petua untuk air: kira-kira ${f(M.GAMMA_W / 1000, 1)} kPa bagi setiap meter kedalaman, atau satu atmosfera tambahan setiap ${f(M.P_ATM / M.GAMMA_W, 1)} m.</p>
      <p>Idea yang sama menjadikan <b>jek hidraulik</b> berfungsi: tolakan pada omboh kecil menaikkan tekanan di mana-mana dalam bendalir bersambung, dan omboh berluas 100 kali ganda merasai daya 100 kali ganda.</p>`,
    cam: cam('paradox', 4.0, { dy: 0.6, el: 9 }), lit: 'vessels', look: {}, scene: 'paradox',
    fig: "Tiga bekas, satu paras",
  },
  {
    kicker: '2.3', title: "Mutlak, tolok dan vakum", sub: "sifar mana yang digunakan untuk mengukur tekanan",
    body: `
      <p class="lede"><b>Tekanan mutlak</b> diukur dari vakum sempurna. Kebanyakan tolok membaca perbezaan daripada atmosfera sekelilingnya: <b>tekanan tolok</b>. Di bawah atmosfera, kekurangan itu sering dipanggil <b>vakum</b>.</p>
      <div class="eq">${tex(String.raw`p_\text{gauge} = p_\text{abs} - p_\text{atm}`)}</div>
      <p>Dengan atmosfera piawai, ${big(M.P_ATM)} Pa:</p>
      ${rows(['', 'absolute', 'gauge'], [['A', kPa(M.PT_A, 0), kPa(M.gauge(M.PT_A))], ['B', kPa(M.PT_B, 0), `${kPa(M.gauge(M.PT_B))} (vakum ${kPa(-M.gauge(M.PT_B))})`]])}
      <p>Tayar pada "32 psi" ialah 32 psi tolok, kira-kira 47 psi mutlak. Tekanan mutlak tidak boleh negatif; tekanan tolok boleh, hingga −${f(M.P_ATM / 1000, 1)} kPa pada aras laut.</p>
      <p>Yang mana satu untuk digunakan? Hukum gas unggul dan tekanan wap memerlukan tekanan mutlak. Daya pada dinding dengan udara di sebelah lagi memerlukan tekanan tolok, kerana atmosfera menolak kedua-dua sisi dan saling membatalkan.</p>`,
    cam: flat('scales', 5.4), lit: 'gauge', look: {}, scene: 'scales',
    fig: "Satu tekanan, diukur dari dua sifar",
  },
  {
    kicker: '2.4', title: "Barometer", sub: "menimbang atmosfera",
    body: `
      <p class="lede">Isi tiub dengan merkuri, tutup satu hujung dan dirikan terbalik dalam pinggan. Merkuri jatuh sehingga turus yang tinggal dalam tiub ialah apa yang boleh ditahan atmosfera. Di atasnya hampir vakum, hanya diisi dengan wap merkuri pada kira-kira 0.16 Pa. Evangelista Torricelli melakukannya pada 1643.</p>
      <div class="eq">${tex(String.raw`p_\text{atm} = \gamma h + p_\text{vapor}`)}</div>
      <p>Pada 20 °C (γ = ${big(M.GAMMA_HG)} N/m³), tekanan piawai menahan ${f(M.baroHg() * 1000, 0)} mm. Piawai 760 mm adalah untuk merkuri pada 0 °C, yang sedikit lebih tumpat.</p>
      <p>Barometer air memerlukan ${f(M.baroW(), 2)} m, dan tekanan wapnya tidak lagi boleh diabaikan: ${f(M.PV_W / 1000, 2)} kPa pada 20 °C mengurangkan ${f(M.PV_W / M.GAMMA_W * 100, 0)} cm daripada turus.</p>
      <p>Apabila sistem cuaca lalu, tekanan atmosfera berayun beberapa kilopascal, dan merkuri mengikutinya: turus yang jatuh bermakna tekanan rendah akan tiba.</p>`,
    cam: cam('baro', 2.4, { dy: 0.65, el: 8 }), lit: 'hgbaro', look: {}, scene: 'baro',
    fig: "Barometer merkuri dan air",
  },
  {
    kicker: '2.5', title: "Manometer tiub-U", sub: "tekanan daripada turus cecair",
    body: `
      <p class="lede">Tiub-U berisi cecair berat membaca tekanan tanpa sebarang bahagian bergerak. Petuanya: mulakan di satu hujung, <b>tambah γ<i>h</i> apabila turun, tolak apabila naik</b>, dan selesai di hujung yang lain.</p>
      <p>Dari paip pada A, turun melalui air ke merkuri, kemudian naik melalui merkuri ke hujung terbuka pada tekanan atmosfera (sifar tolok):</p>
      <div class="eq">${tex(String.raw`p_A + \gamma_w h_1 - \gamma_\text{Hg} h_2 = 0`)}</div>
      <p>Dengan <i>h</i><sub>1</sub> = ${f(EX.h1 * 100, 0)} cm dan <i>h</i><sub>2</sub> = ${f(EX.h2 * 100, 0)} cm:</p>
      <div class="eq">${tex(String.raw`p_A = ${big(M.GAMMA_HG)}(${EX.h2}) - ${big(M.GAMMA_W)}(${EX.h1}) = ${big(PA_EX)}\ \text{Pa}`)}</div>
      <p>kira-kira ${kPa(PA_EX)} tolok. Merkuri digunakan kerana ia sangat tumpat: ${f(M.GAMMA_HG / M.GAMMA_W, 1)} kali air, jadi tekanan besar muat dalam tiub pendek. Untuk tekanan kecil cecair yang lebih ringan memberikan turus yang lebih panjang dan lebih mudah dibaca.</p>`,
    cam: cam('manometer', 2.6, { dy: 0.95, dx: -0.3, el: 6 }), lit: 'utube', look: {}, scene: 'manometer',
    fig: "Manometer tiub-U pada paip air",
  },
  {
    kicker: '2.6', title: "Manometer condong", sub: "meregangkan bacaan kecil",
    body: `
      <p class="lede">Perbezaan tekanan ${M.inclDp(0.5)} Pa, lazim bagi saluran udara dan terowong angin laju rendah, hanya menaikkan air ${f(M.inclDp(0.5) / M.GAMMA_W * 1000, 1)} mm: sukar dibaca. Condongkan tiub ke sudut kecil θ dan cecair mesti mengalir sepanjang ℓ di dalamnya untuk naik ketinggian yang sama:</p>
      <div class="eq">${tex(String.raw`\Delta p = \gamma\,\ell\sin\theta \quad\Rightarrow\quad \ell = \frac{\Delta p}{\gamma \sin\theta}`)}</div>
      <p>Pada θ = ${M.INCL.theta}°, bacaan diregangkan sebanyak 1/sin θ = ${f(1 / Math.sin(M.INCL.theta * Math.PI / 180), 2)} kali: ${M.inclDp(0.5)} Pa dibaca sebagai ${f(M.inclLength(M.inclDp(0.5)) * 1000, 0)} mm sepanjang tiub.</p>
      <p>Takungan dibuat jauh lebih lebar daripada tiub, jadi parasnya sendiri hampir tidak jatuh dan bacaan diambil daripada tiub sahaja.</p>
      <p class="hintline">Air dalam tiub. Bacaan dilukis 10 kali saiznya.</p>`,
    cam: cam('inclined', 2.2, { dy: 0.55, el: 8 }), lit: 'incl', look: {}, scene: 'inclined',
    fig: "Manometer tiub condong",
  },
  {
    kicker: '2.7', title: "Atmosfera piawai", sub: "apabila bendalir itu sendiri termampat",
    body: `
      <p class="lede">Ketumpatan udara jatuh dengan ketinggian, jadi γ dalam <i>dp</i>/<i>dz</i> = −γ tidak malar. Masukkan ρ = <i>p</i>/(<i>RT</i>) ke dalamnya:</p>
      <div class="eq">${tex(String.raw`\frac{dp}{dz} = -\frac{g\,p}{R\,T(z)}`)}</div>
      <p><b>Atmosfera Piawai A.S.</b> menetapkan <i>T</i>(<i>z</i>): ${f(M.ATM.T0 - 273.15, 0)} °C dan ${big(M.P_ATM)} Pa pada aras laut, menyejuk ${M.ATM.beta * 1000} K setiap km melalui troposfera hingga 11 km. Pengamiran memberikan</p>
      <div class="eq">${tex(String.raw`p = p_0\left(1 - \frac{\beta z}{T_0}\right)^{g/(R\beta)}, \qquad \frac{g}{R\beta} = ${f(M.EXP, 2)}`)}</div>
      ${rows(['z', 'T', 'p', 'ρ'], [0, 1600, 5000, 11000].map(z => [`${f(z / 1000, 1)} km`, `${f(M.tAt(z) - 273.15, 1)} °C`, kPa(M.pStd(z)), `${f(M.rhoStd(z), 3)} kg/m³`]))}
      <p>Menganggap udara tak boleh mampat, pada ketumpatan aras laut, atmosfera akan habis pada ${f(M.ZTOP / 1000, 1)} km. Namun sepanjang beberapa ratus meter ketumpatan hampir tidak berubah, itulah sebabnya γ malar adalah memadai untuk bangunan atau belon.</p>`,
    cam: flat('atmos', 5.4), lit: 'std', look: {}, scene: 'atmos',
    fig: "Tekanan melawan altitud",
  },
];

export const PLATES = {
  wedge: { text: "Daya pada baji, bagi setiap meter kedalaman. Secara mengufuk p_x δz mengimbangi bahagian muka condong p_s δs sin θ; secara menegak p_z δx mengimbangi p_s δs cos θ. Memandangkan δz = δs sin θ dan δx = δs cos θ, tekanannya sama.", facts: s => { const th = M.wedgeAngle(ph('wedge', s)), w = M.wedgeForces(th, 0.01); return [['θ', `${f(th * 180 / Math.PI, 0)}°`], ["p_x = p_z", kPa(M.WEDGE.p, 0)], ['p_s', kPa(w.ps, 0)]]; } },
  elem: { text: "Kubus dalam keseimbangan: tolakan dari bawah mengatasi tolakan dari atas dengan tepat sebanyak beratnya, pada setiap kedalaman.", facts: s => { const h = M.elemDepth(ph('element', s)), F = M.elemForces(h); return [["kedalaman (tengah)", `${f(h, 2)} m`], ["dari atas", `${f(F.top, 1)} N`], ["dari bawah", `${f(F.bot, 1)} N`], ['difference', `${f(F.bot - F.top, 2)} N`], ['weight', `${f(F.W, 2)} N`]]; } },
  column: { text: "Turus air di atas muka atas kubus. Beratnya, ditambah atmosfera di atas, ialah tolakan pada muka itu.", facts: s => { const h = M.elemDepth(ph('element', s)) - M.ELEM.d / 2; return [['height', `${f(h, 2)} m`], ["berat setiap m²", `${f(M.GAMMA_W * h / 1000, 2)} kN`], ["p tolok", kPa(M.GAMMA_W * h, 2)]]; } },
  vessels: { text: "Bekas-bekas berkongsi satu badan air, jadi permukaan bebas berada pada satu paras dan tekanan pada setiap lantai ialah γh, apa pun yang dimuatkan bekas itu.", facts: s => { const h = M.vesselLevel(ph('paradox', s)) + M.VESSELS.base; return [["kedalaman h", `${f(h, 2)} m`], ["p = γh", kPa(M.pBottom(h), 2)], ['absolute', kPa(M.pBottom(h) + M.P_ATM)]]; } },
  abs: { text: "Tekanan mutlak dikira dari sifar, vakum sempurna. Atmosfera setempat ialah satu titik pada skala itu.", facts: () => [["atmosfera piawai", `${big(M.P_ATM)} Pa`], ['A', kPa(M.PT_A, 0)], ['B', kPa(M.PT_B, 0)]] },
  gauge: { text: "Tekanan tolok dikira dari atmosfera: positif di atasnya, vakum di bawahnya.", facts: s => { const p = M.scaleAt(ph('scales', s)); return [["bacaan, mutlak", kPa(p)], ['gauge', kPa(M.gauge(p))]]; } },
  hgbaro: { text: "Turus merkuri. Beratnya setiap luas ialah apa yang ditolak atmosfera ke dalam pinggan, dan ia naik turun mengikut cuaca.", facts: s => { const p = M.weather(ph('baro', s)); return [['p_atm', kPa(p, 2)], ["h = p/γ", `${f(M.baroHg(p) * 1000, 0)} mm`]]; } },
  wbaro: { text: "Air, dilukis pada sepersepuluh ketinggiannya. Tekanan wapnya memenuhi bahagian atas dan mengurangkan kira-kira 24 cm daripada turus.", facts: s => { const p = M.weather(ph('baro', s)); return [["h = (p − p_v)/γ", `${f(M.baroW(p), 2)} m`], ["p_v pada 20 °C", `${M.PV_W} Pa`]]; } },
  utube: { text: "Bergerak mengelilingi tiub: dari A tambah γ_w h₁ ke bawah hingga antara muka, tolak γ_Hg h₂ ke atas hingga permukaan terbuka, dan jumlahnya ialah sifar tolok.", facts: s => { const p = M.pAAt(ph('manometer', s)), x = M.manoX(p); return [['h₁', `${f((M.MANO.H1 + x) * 100, 1)} cm`], ['h₂', `${f(2 * x * 100, 1)} cm`], ["γ_Hg h₂ − γ_w h₁", kPa(M.manoPA(M.MANO.H1 + x, 2 * x), 2)]]; } },
  pipeA: { text: "Paip air. Tekanannya pada A menolak air ke bawah kaki kiri sehingga ketinggian lebih merkuri mengimbanginya.", facts: s => [["p_A tolok", kPa(M.pAAt(ph('manometer', s)), 1)]] },
  incl: { text: "Tiub dicondongkan pada 10°. Cecair naik setinggi Δh = Δp/γ, tetapi mengalir sepanjang ℓ = Δh/sin θ di dalam tiub, iaitu yang dibaca.", facts: s => { const dp = M.inclDp(ph('inclined', s)), l = M.inclLength(dp); return [["Δp", `${f(dp, 0)} Pa`], ["Δh", `${f(l * Math.sin(M.INCL.theta * Math.PI / 180) * 1000, 2)} mm`], ['ℓ', `${f(l * 1000, 1)} mm`]]; } },
  std: { text: "Atmosfera piawai: model atmosfera purata, digunakan untuk menilai pesawat dan menentukur altimeter.", facts: s => { const z = M.altAt(ph('atmos', s)); return [['z', `${f(z / 1000, 2)} km`], ['T', `${f(M.tAt(z) - 273.15, 1)} °C`], ['p', kPa(M.pStd(z))], ['ρ', `${f(M.rhoStd(z), 3)} kg/m³`]]; } },
  incomp: { text: "Dua atmosfera yang lebih ringkas sebagai perbandingan. Pada ketumpatan malar tekanan jatuh secara garis lurus; pada suhu malar ia jatuh secara eksponen, p = p₀e^(−gz/RT).", facts: () => [["ketumpatan malar: habis pada", `${f(M.ZTOP / 1000, 2)} km`], ["15 °C malar: p pada 11 km", kPa(M.pIsoT(11000))], ["piawai: p pada 11 km", kPa(M.pStd(11000))]] },
};
