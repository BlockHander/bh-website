// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const Lm = M.L * 1e3, Cu = M.C * 1e6;
const OV = M.coeffs(M.R_OVER), CR = M.coeffs(M.R_CRIT), UN = M.UND;
const ipk = R => Math.max(...Array.from({ length: 2001 }, (_, k) => Math.abs(M.iNat(R, k / 1000))));

export const PAGES = [
  {
    kicker: "Bab 7", title: "Rangkaian orde kedua", sub: "Rangkaian RLC, redaman, dan osilasi",
    body: `
      <p class="lede">Taruh kapasitor dan induktor dalam satu rangkaian dan sesuatu yang baru terjadi. Energi bisa bolak-balik di antara keduanya, dari medan listrik kapasitor ke medan magnet induktor dan kembali, sehingga rangkaian bisa <b>berosilasi</b>.</p>
      <p>Pada gambar, kapasitor ${Cu} µF yang diisi sampai ${M.V0} V dihubungkan ke resistor ${M.R_UNDER} Ω dan induktor ${Lm} mH secara seri. Tegangannya tidak sekadar meluruh seperti pada rangkaian RC: ia melampaui nol, berayun kembali, dan meredam, sekitar ${g(M.F_D, 2)} siklus setiap milidetik.</p>
      <p>Dua elemen penyimpan energi menghasilkan persamaan diferensial orde kedua: <b>rangkaian orde kedua</b>. Bab ini membahas:</p>
      <ul class="rules">
        <li><b>persamaan karakteristik</b> rangkaian RLC seri, dan kedua akarnya;</li>
        <li>tiga jenis respons: <b>redaman lebih</b>, <b>redaman kritis</b>, dan <b>redaman kurang</b>;</li>
        <li><b>respons langkah</b> dan overshoot;</li>
        <li>energi yang berpindah antara kapasitor dan induktor.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: -0.2 }), lit: 'opCurve', look: {}, scene: 'open',
    fig: "Rangkaian RLC seri yang berosilasi",
  },
  {
    kicker: '7.1', title: "Persamaan karakteristik", sub: "s² + 2αs + ω₀² = 0",
    body: `
      <p class="lede">Dalam rangkaian RLC seri, satu arus <i>i</i> mengalir melalui semua komponen. KVL mengelilingi loop, dengan <i>i</i> = <i>C</i> d<i>v</i>/d<i>t</i> untuk tegangan kapasitor <i>v</i>:</p>
      <div class="eq">${tex(String.raw`LC\,\frac{d^2v}{dt^2} + RC\,\frac{dv}{dt} + v = 0`)}</div>
      <p>Coba <i>v</i> = <i>Ae<sup>st</sup></i>, seperti pada persamaan linear mana pun dengan koefisien konstan. Setiap turunan memunculkan satu <i>s</i>, dan setelah dibagi akan tersisa <b>persamaan karakteristik</b>:</p>
      <div class="eq">${tex(String.raw`s^2 + 2\alpha s + \omega_0^2 = 0, \qquad \alpha = \frac{R}{2L}, \quad \omega_0 = \frac{1}{\sqrt{LC}}`)}</div>
      <div class="eq">${tex(String.raw`s_{1,2} = -\alpha \pm \sqrt{\alpha^2 - \omega_0^2}`)}</div>
      <p><b>α</b> adalah <b>koefisien redaman</b> dan <b>ω₀</b> adalah <b>frekuensi resonansi</b>, keduanya dalam s⁻¹ (rad/s). Dengan ${Lm} mH dan ${Cu} µF, ω₀ = 1/√(${tex.inline(String.raw`10^{-8}`)}) = ${g(M.W0 * 1000)} rad/s, berapa pun nilai <i>R</i>.</p>
      <p>Gambar memplot kedua akar pada <b>bidang-s</b> saat <i>R</i> divariasikan dari 0 sampai ${M.R_MAX} Ω. Selama α &lt; ω₀, akar kuadratnya imajiner dan kedua akar membentuk pasangan kompleks pada lingkaran berjari-jari ω₀. Pada α = ω₀ keduanya bertemu di sumbu real; setelah itu, keduanya berpisah di sepanjang sumbu itu. Letak akar menentukan segalanya:</p>
      ${rows(['', 'condition', 'roots', 'here'], [['overdamped', "α &gt; ω₀", "dua akar real", `<i>R</i> &gt; ${g(M.R_CRIT)} Ω`], ["redaman kritis", "α = ω₀", "satu akar real, kembar", `<i>R</i> = ${g(M.R_CRIT)} Ω`], ['underdamped', "α &lt; ω₀", "pasangan kompleks", `<i>R</i> &lt; ${g(M.R_CRIT)} Ω`]])}
      <p>Hambatan pembatasnya adalah <i>R</i> = 2√(<i>L</i>/<i>C</i>) = ${g(M.R_CRIT)} Ω.</p>`,
    cam: cam('roots', 25, { az: 6, dx: -0.2 }), lit: 'rtRoots', look: {}, scene: 'roots',
    fig: "Akar-akar pada bidang-s saat R divariasikan",
  },
  {
    kicker: '7.2', title: "Teredam lebih", sub: "dua akar real",
    body: `
      <p class="lede">Dengan <i>R</i> = ${M.R_OVER} Ω, α = ${M.R_OVER}/(2 × ${M.L}) = ${g(M.alphaOf(M.R_OVER) * 1000)} s⁻¹, lebih besar daripada ω₀. Akar-akarnya real:</p>
      <div class="eq">${tex(String.raw`s_{1,2} = ${g((OV.s1 + OV.s2) * 500)} \pm \sqrt{${g(-(OV.s1 + OV.s2) * 500)}^2 - ${g(M.W0 * 1000)}^2} = ${g((OV.s1 + OV.s2) * 500)} \pm ${g((OV.s1 - OV.s2) * 500)}`)}</div>
      <p>sehingga <i>s</i><sub>1</sub> = ${g(OV.s1 * 1000)} s⁻¹ dan <i>s</i><sub>2</sub> = ${g(OV.s2 * 1000)} s⁻¹. Responsnya berupa dua eksponensial yang meluruh:</p>
      <div class="eq">${tex(String.raw`v(t) = A_1 e^{s_1 t} + A_2 e^{s_2 t}`)}</div>
      <p>Dua bilangan tak diketahui membutuhkan dua kondisi awal. Tegangan kapasitor tidak bisa melompat, sehingga <i>v</i>(0) = ${M.V0} V. Arus induktor juga tidak bisa melompat, dan arus itu semula nol, sehingga <i>i</i>(0) = <i>C</i> d<i>v</i>/d<i>t</i>(0) = 0:</p>
      <div class="eq">${tex(String.raw`A_1 + A_2 = ${M.V0}, \qquad s_1A_1 + s_2A_2 = 0`)}</div>
      <p>diperoleh <i>A</i><sub>1</sub> = ${g(OV.A1, 2)} V dan <i>A</i><sub>2</sub> = ${g(OV.A2, 2)} V. Suku yang cepat lenyap dalam sepersekian milidetik; suku yang lambat, dengan konstanta waktu 1/${g(-OV.s1 * 1000)} s = ${g(-1 / OV.s1)} ms, menentukan berapa lama prosesnya. Tegangan turun ke nol tanpa melewatinya. Hambatan yang lebih besar menggeser <i>s</i><sub>1</sub> mendekati nol dan membuatnya semakin lambat.</p>`,
    cam: cam('over', 25, { az: -6, dx: -0.2 }), lit: 'ovCurve', look: {}, scene: 'over',
    fig: "Respons teredam lebih",
  },
  {
    kicker: '7.3', title: "Teredam kritis", sub: "satu akar kembar",
    body: `
      <p class="lede">Dengan <i>R</i> = ${g(M.R_CRIT)} Ω tepat, α = ω₀ = ${g(M.W0 * 1000)} s⁻¹ dan akar kuadratnya lenyap: kedua akar sama dengan −α. Dua salinan dari satu eksponensial bukanlah dua solusi yang bebas, dan solusi kedua menjadi <i>te</i><sup>−α<i>t</i></sup>:</p>
      <div class="eq">${tex(String.raw`v(t) = (B_1 + B_2 t)\,e^{-\alpha t}`)}</div>
      <p>Dari <i>v</i>(0) = ${M.V0} V, diperoleh <i>B</i><sub>1</sub> = ${M.V0} V. Dari d<i>v</i>/d<i>t</i>(0) = 0, <i>B</i><sub>2</sub> − α<i>B</i><sub>1</sub> = 0, sehingga <i>B</i><sub>2</sub> = α<i>B</i><sub>1</sub> = ${g(CR.B2 * 1000)} V/s.</p>
      <p>Ini adalah kembalinya tegangan ke nol yang paling cepat tanpa melampaui nol: dengan hambatan lebih kecil tegangan akan melewati nol, dengan hambatan lebih besar sistem menjadi teredam lebih dan lebih lambat. Arus mencapai puncak ${g(ipk(M.R_CRIT), 1)} mA, pada <i>t</i> = 1/α = ${g(1 / CR.a, 2)} ms.</p>
      <p>Para perancang mengincar redaman mendekati kritis di mana pun lonjakan berbahaya tetapi kecepatan penting: jarum alat ukur yang harus tenang tanpa bergoyang, suspensi mobil (sistem orde dua mekanis), kepala hard disk yang berpindah antar trek.</p>`,
    cam: cam('critical', 25, { az: 6, dx: -0.2 }), lit: 'crCurve', look: {}, scene: 'critical',
    fig: "Respons teredam kritis",
  },
  {
    kicker: '7.4', title: "Teredam kurang", sub: "berosilasi",
    body: `
      <p class="lede">Dengan <i>R</i> = ${M.R_UNDER} Ω, α = ${g(UN.a * 1000)} s⁻¹ lebih kecil daripada ω₀, dan akar-akarnya kompleks:</p>
      <div class="eq">${tex(String.raw`s_{1,2} = -\alpha \pm j\omega_d, \qquad \omega_d = \sqrt{\omega_0^2 - \alpha^2} = \sqrt{${g(M.W0 * 1000)}^2 - ${g(UN.a * 1000)}^2} = ${g(UN.wd * 1000)}\ \text{rad/s}`)}</div>
      <p>Dengan rumus Euler, <i>e</i><sup>±<i>j</i>ω<i><sub>d</sub>t</i></sup> bergabung menjadi kosinus dan sinus. Responsnya berupa sinusoida pada <b>frekuensi teredam</b> ω<sub><i>d</i></sub>, di dalam selubung yang meluruh:</p>
      <div class="eq">${tex(String.raw`v(t) = e^{-\alpha t}\,(B_1\cos\omega_d t + B_2\sin\omega_d t)`)}</div>
      <p>Dari kondisi awal, <i>B</i><sub>1</sub> = ${M.V0} V dan <i>B</i><sub>2</sub> = α<i>B</i><sub>1</sub>/ω<sub><i>d</i></sub> = ${g(UN.B2)} V. Tegangan berosilasi dengan periode 2π/ω<sub><i>d</i></sub> = ${g(M.T_D, 3)} ms (${g(M.F_D * 1000, 0)} Hz) sementara selubungnya (biru) mengecil sebagai <i>e</i><sup>−α<i>t</i></sup>, dengan faktor <i>e</i> setiap ${g(1 / UN.a, 3)} ms.</p>
      <p>Saat <i>R</i> → 0, α → 0: osilasi tak pernah mati dan ω<sub><i>d</i></sub> → ω₀. Rangkaian LC ideal berosilasi selamanya pada ω₀, prinsip dari setiap tuner radio.</p>
      ${rows(["<i>R</i>", 'type', "akar (s⁻¹)", "puncak |<i>i</i>|"], [[`${M.R_OVER} Ω`, 'over', `${g(OV.s1 * 1000)}, ${g(OV.s2 * 1000)}`, `${g(ipk(M.R_OVER), 1)} mA`], [`${g(M.R_CRIT)} Ω`, 'critical', `${g(-CR.a * 1000)} twice`, `${g(ipk(M.R_CRIT), 1)} mA`], [`${M.R_UNDER} Ω`, 'under', `${g(-UN.a * 1000)} ± <i>j</i>${g(UN.wd * 1000)}`, `${g(ipk(M.R_UNDER), 1)} mA`]])}`,
    cam: cam('under', 25, { az: -6, dx: -0.2 }), lit: 'unEnvelope', look: {}, scene: 'under',
    fig: "Respons teredam kurang",
  },
  {
    kicker: '7.5', title: "Respons langkah", sub: "nilai akhir ditambah respons alami",
    body: `
      <p class="lede">Pada <i>t</i> = 0 sebuah sumber ${M.VS} V dihubungkan ke rangkaian RLC seri (<i>R</i> = ${M.R_UNDER} Ω) dengan kapasitor kosong dan tanpa arus yang mengalir.</p>
      <p>Jawabannya adalah <b>nilai akhir</b> ditambah respons alami dengan tiga jenis yang sama:</p>
      <div class="eq">${tex(String.raw`v(t) = v(\infty) + e^{-\alpha t}\,(B_1\cos\omega_d t + B_2\sin\omega_d t)`)}</div>
      <p>Pada keadaan tunak DC, kapasitor adalah rangkaian terbuka dan induktor adalah hubungan pendek, sehingga tidak ada arus mengalir dan <i>v</i>(∞) = ${M.VS} V. Kondisi awalnya adalah <i>v</i>(0) = 0 dan d<i>v</i>/d<i>t</i>(0) = <i>i</i>(0)/<i>C</i> = 0, sehingga <i>B</i><sub>1</sub> = −${M.VS} V dan <i>B</i><sub>2</sub> = −${g(UN.B2)} V.</p>
      <p>Tegangan <b>melampaui</b> nilai akhirnya. Puncak pertamanya muncul setengah osilasi setelah saklar ditutup, pada π/ω<sub><i>d</i></sub> = ${g(M.T_PEAK, 3)} ms, dengan nilai</p>
      <div class="eq">${tex(String.raw`v_{peak} = ${M.VS}\,\big(1 + e^{-\alpha\pi/\omega_d}\big) = ${f(M.V_PEAK)}\ \text{V}`)}</div>
      <p>yaitu lonjakan ${g(M.OVERSHOOT * 100, 1)}%. Kapasitor sesaat menyimpan tegangan lebih besar daripada tegangan sumber: induktor, yang dialiri arus, terus mendorong muatan ke kapasitor setelah tegangannya mencapai ${M.VS} V.</p>
      <p>Lonjakan dan osilasi pada masukan langkah inilah yang tampak di osiloskop saat tepi sinyal digital yang cepat menggerakkan jalur yang panjang: induktansi dan kapasitansi jalur itu membentuk rangkaian RLC teredam kurang.</p>`,
    cam: cam('step', 25, { az: 6, dx: -0.2 }), lit: 'spCurve', look: {}, scene: 'step',
    fig: "Respons langkah dengan lonjakan",
  },
  {
    kicker: '7.6', title: "Energi bolak-balik", sub: "½Cv² ⇄ ½Li²",
    body: `
      <p class="lede">Osilasi itu adalah energi yang berpindah. Kembali ke rangkaian teredam kurang pada 7.4: kapasitor mulai dengan ½<i>CV</i><sub>0</sub>² = ½ × ${tex.inline(String.raw`10^{-6}`)} × ${M.V0}² = ${g(M.W_TOTAL)} µJ dan induktor tanpa energi.</p>
      <p>Saat kapasitor melepas muatan, arus bertambah di induktor dan energi berpindah ke medan magnetnya (merah). Ketika tegangan kapasitor melewati nol, seluruh energi yang tersisa ada di induktor; arusnya terus mengalir dan mengisi kapasitor ke arah sebaliknya (biru). Dua kali setiap osilasi, energi menempuh perjalanan pulang-pergi.</p>
      <p>Pada setiap perjalanan, resistor mengambil bagiannya, ${tex.inline(String.raw`\int i^2R\,dt`)}, sehingga totalnya (hitam) hanya turun. Penurunan paling cepat terjadi saat arus terbesar dan berhenti sejenak saat arus nol.</p>
      <p>Mutu sebuah resonator sering dinyatakan dengan berapa kali ia berosilasi sebelum energinya habis. Rasio itu, yaitu <b>faktor kualitas <i>Q</i></b>, muncul lagi di Bab 9, tempat ia menentukan setajam apa rangkaian tala memilih satu frekuensi dari banyak frekuensi.</p>
      ${rows(['', 'mechanical', 'electrical'], [['inertia', "massa <i>m</i>", "induktansi <i>L</i>"], ['spring', "kekakuan <i>k</i>", "1/<i>C</i>"], ['friction', "peredam <i>b</i>", "hambatan <i>R</i>"], ["frekuensi alami", "√(<i>k</i>/<i>m</i>)", "1/√(<i>LC</i>)"]])}
      <p>Tabel itu memuat persamaan yang sama dua kali: massa pada pegas dengan gesekan adalah rangkaian RLC seri.</p>`,
    cam: cam('energy', 16, { az: 5 }), lit: 'enTotal', look: {}, scene: 'energy',
    fig: "Energi pada kapasitor dan induktor",
  },
];

const r = (x, n = 2) => f(x, n);
const tt = c => M.cursor(c, M.T_END);
const nat = (R, label) => ({
  Circuit: { text: `Kapasitor ${Cu} µF yang bermuatan, ${R} Ω dan ${Lm} mH secara seri.`, facts: () => [['type', M.kind(R)], ['α', `${g(M.alphaOf(R) * 1000)} s⁻¹`], ['ω₀', `${g(M.W0 * 1000)} rad/s`]] },
  Others: { text: "Dua hambatan lainnya, sebagai pembanding.", facts: () => [] },
  Curve: { text: label, facts: s => { const t = tt(s.c); return [['t', `${r(t, 3)} ms`], ['v', `${r(M.vNat(R, t))} V`], ['i', `${r(M.iNat(R, t), 1)} mA`]]; } },
});
const pre = (k, o) => Object.fromEntries(Object.entries(o).map(([a, b]) => [k + a, b]));
export const PLATES = {
  ...pre('op', nat(M.R_UNDER, "Tegangan kapasitor, berosilasi dan mereda.")),
  rtCircuit: { text: "Rangkaian RLC seri, dengan hambatan yang divariasikan.", facts: () => [['L', `${Lm} mH`], ['C', `${Cu} µF`]] },
  rtLocus: { text: "Lintasan akar: mengitari lingkaran berjari-jari ω₀ saat teredam kurang, lalu sepanjang sumbu real.", facts: () => [['ω₀', `${g(M.W0 * 1000)} rad/s`], ["R kritis", `${g(M.R_CRIT)} Ω`]] },
  rtRoots: { text: "Kedua akar untuk R saat ini.", facts: s => { const R = M.rSweep(s.c), k = M.roots(R); return [['R', `${r(R, 0)} Ω`], ['type', M.kind(R)], ['roots', k.im ? `${r(k.re[0] * 1000, 0)} ± j${r(k.im * 1000, 0)}` : `${r(k.re[0] * 1000, 0)}, ${r(k.re[1] * 1000, 0)}`]]; } },
  ...pre('ov', nat(M.R_OVER, "Teredam lebih: kembali ke nol dengan lambat, tanpa melewatinya.")),
  ...pre('cr', nat(M.R_CRIT, "Teredam kritis: kembali tercepat tanpa melampaui.")),
  ...pre('un', nat(M.R_UNDER, "Teredam kurang: sinusoida teredam.")),
  unEnvelope: { text: "Selubung e^(−αt) tempat osilasi itu berada di dalamnya.", facts: () => [['α', `${g(UN.a * 1000)} s⁻¹`], ['ω_d', `${g(UN.wd * 1000)} rad/s`]] },
  spCircuit: { text: "Sumber yang dihubungkan ke rangkaian RLC seri.", facts: () => [['V_s', `${M.VS} V`], ['R', `${M.R_UNDER} Ω`]] },
  spFinal: { text: "Nilai akhir tegangan: tegangan sumber.", facts: () => [['v(∞)', `${M.VS} V`]] },
  spCurve: { text: "Respons langkah: lonjakan, lalu berosilasi mereda menuju nilai akhir.", facts: s => { const t = tt(s.c); return [['t', `${r(t, 3)} ms`], ['v', `${r(M.vStep(t))} V`], ['peak', `${r(M.V_PEAK)} V`]]; } },
  enC: { text: "Energi pada medan listrik kapasitor.", facts: s => [['½Cv²', `${r(M.wC(tt(s.c)), 1)} µJ`]] },
  enL: { text: "Energi pada medan magnet induktor.", facts: s => [['½Li²', `${r(M.wL(tt(s.c)), 1)} µJ`]] },
  enTotal: { text: "Totalnya: hanya turun, karena resistor mengubah energi menjadi kalor.", facts: s => { const t = tt(s.c); return [['stored', `${r(M.wC(t) + M.wL(t), 1)} µJ`], ["kalor sejauh ini", `${r(M.W_TOTAL - M.wC(t) - M.wL(t), 1)} µJ`]]; } },
};
