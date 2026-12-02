// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { RC, RLC } = M;
const [W1, W2] = M.w12(RLC.R), [V1, V2] = M.w12(RLC.R2);

export const PAGES = [
  {
    kicker: "Bab 9", title: "Respons frekuensi", sub: "filter, diagram Bode, dan resonansi",
    body: `
      <p class="lede">Impedansi induktor membesar seiring frekuensi, sedangkan impedansi kapasitor mengecil, sehingga rangkaian yang memuat keduanya memperlakukan frekuensi yang berbeda secara berbeda. Itulah <b>filter</b>: ia meloloskan sebagian frekuensi dan menahan yang lain.</p>
      <p>Gambar ini memberi masukan sinus 1 V ke sebuah resistor dan kapasitor, lalu menyapu frekuensinya sepanjang dua dekade, dari sepersepuluh ω<sub><i>c</i></sub> = ${g(M.WC / 1000)} krad/s sampai sepuluh kali lipatnya. Pada frekuensi rendah keluaran (merah) sama dengan masukan; pada frekuensi tinggi keluaran mengecil dan tertinggal. Grafik di sebelah kanan menceritakan seluruh kisah filter ini: penguatannya pada setiap frekuensi.</p>
      <p>Filter ada di mana-mana: pengatur nada pada speaker, crossover yang mengirim bass ke woofer, tuner yang memilih satu stasiun, filter anti-aliasing di depan setiap pengubah analog-ke-digital. Bab ini membahas:</p>
      <ul class="rules">
        <li><b>fungsi alih</b> dan <b>frekuensi potong</b>;</li>
        <li><b>desibel</b> dan <b>diagram Bode</b>;</li>
        <li>filter RC <b>lolos rendah</b> dan <b>lolos tinggi</b>;</li>
        <li><b>resonansi</b> seri, <b>lebar pita</b>, dan <b>faktor kualitas</b>, serta filter <b>lolos pita</b> dan <b>tolak pita</b>.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: 0.1 }), lit: 'opBode', look: {}, scene: 'open',
    fig: "Filter lolos rendah yang disapu frekuensinya",
  },
  {
    kicker: '9.1', title: "Fungsi alih", sub: "H(jω) = V_out/V_in",
    body: `
      <p class="lede"><b>Fungsi alih</b> sebuah filter adalah rasio fasor keluaran terhadap fasor masukan, sebagai fungsi frekuensi. Magnitudonya adalah penguatan; sudutnya adalah pergeseran fase.</p>
      <p>Untuk rangkaian RC, dengan keluaran diambil di kapasitor, aturan pembagi tegangan dengan impedansi memberi</p>
      <div class="eq">${tex(String.raw`H(j\omega) = \frac{1/j\omega C}{R + 1/j\omega C} = \frac{1}{1 + j\omega RC} = \frac{1}{1 + j\omega/\omega_c}`)}</div>
      <p>dengan <b>frekuensi potong</b></p>
      <div class="eq">${tex(String.raw`\omega_c = \frac{1}{RC} = \frac{1}{${RC.R}\times${RC.C * 1e9}\times10^{-9}} = ${g(M.WC)}\ \text{rad/s} \quad (f_c = ${g(M.FC, 1)}\ \text{Hz})`)}</div>
      <p>Magnitudonya, |<i>H</i>| = 1/√(1 + (ω/ω<sub><i>c</i></sub>)²), bernilai 1 pada dc, saat kapasitor terbuka, dan turun menuju 0 ketika kapasitor menghubungsingkatkan keluaran. Frekuensi rendah lolos: <b>filter lolos rendah</b>.</p>
      <p>Pada ω = ω<sub><i>c</i></sub>, |<i>H</i>| = 1/√2 = ${g(M.lpMag(1), 3)}. Karena daya sebanding dengan kuadrat tegangan, setengah daya yang lolos: ω<sub><i>c</i></sub> juga disebut <b>frekuensi setengah daya</b>, batas konvensional dari pita lolos.</p>
      ${rows(["ω/ω<sub><i>c</i></sub>", '0.1', '0.5', '1', '2', '10'], [["|<i>H</i>|", ...[0.1, 0.5, 1, 2, 10].map(u => g(M.lpMag(u), 3))], ['phase', ...[0.1, 0.5, 1, 2, 10].map(u => `${g(M.lpPh(u), 1)}°`)]])}`,
    cam: cam('transfer', 25, { az: 6, dx: -0.2 }), lit: 'tfHalf', look: {}, scene: 'transfer',
    fig: "Filter lolos rendah RC dan penguatannya",
  },
  {
    kicker: '9.2', title: "Desibel dan diagram Bode", sub: "−20 dB per dekade",
    body: `
      <p class="lede">Penguatan mencakup banyak pangkat sepuluh, sehingga para insinyur memplotnya pada skala logaritmik. Penguatan dalam <b>desibel</b> adalah</p>
      <div class="eq">${tex(String.raw`|H|_{\text{dB}} = 20\log_{10}|H|`)}</div>
      ${rows(["|<i>H</i>|", '10', '2', '1', '1/√2', '1/2', '1/10', '1/100'], [['dB', ...[10, 2, 1, Math.SQRT1_2, 0.5, 0.1, 0.01].map(m => g(M.dB(m), 1))]])}
      <p><b>Diagram Bode</b> menggambar penguatan dalam dB, dan fase, terhadap frekuensi pada skala log, tiap langkah sumbu adalah satu <b>dekade</b> (faktor 10). Penguatan yang dikalikan dalam rangkaian bertingkat cukup dijumlahkan dalam dB.</p>
      <p>Pada diagram Bode, filter lolos rendah hampir berupa dua garis lurus (biru). Jauh di bawah ω<sub><i>c</i></sub>, |<i>H</i>| ≈ 1: 0 dB. Jauh di atasnya, |<i>H</i>| ≈ ω<sub><i>c</i></sub>/ω: setiap dekade frekuensi membagi penguatan dengan 10, turun <b>20 dB per dekade</b>. Kedua garis bertemu di ω<sub><i>c</i></sub>, tempat kurva sebenarnya berada ${g(-M.dB(M.lpMag(1)), 2)} dB di bawah garis-garis itu: <b>titik −3 dB</b>.</p>
      <p>Fasenya turun dari 0° ke −90°, melewati −45° di ω<sub><i>c</i></sub>. Membuat sketsa dari asimtot adalah cara para insinyur membaca respons rangkaian sekilas; filter dengan <i>n</i> kapasitor dan induktor bisa turun securam 20<i>n</i> dB per dekade.</p>`,
    cam: cam('bode', 25, { az: -6, dx: 0.1 }), lit: 'bdMag', look: {}, scene: 'bode',
    fig: "Diagram Bode filter lolos rendah",
  },
  {
    kicker: '9.3', title: "Filter lolos tinggi", sub: "tukar R dan C",
    body: `
      <p class="lede">Tukar resistor dan kapasitor sehingga keluaran diambil di resistor. Sekarang kapasitor menahan frekuensi rendah dan meloloskan frekuensi tinggi:</p>
      <div class="eq">${tex(String.raw`H(j\omega) = \frac{R}{R + 1/j\omega C} = \frac{j\omega/\omega_c}{1 + j\omega/\omega_c}`)}</div>
      <p>Frekuensi potongnya sama, ω<sub><i>c</i></sub> = 1/<i>RC</i> = ${g(M.WC)} rad/s. Di bawahnya penguatan naik <b>+20 dB per dekade</b>; di atasnya, penguatan 0 dB. Diagram Bode-nya merupakan bayangan cermin filter lolos rendah terhadap ω<sub><i>c</i></sub>, dan fasenya berjalan dari +90° turun ke 0°, melewati +45° di ω<sub><i>c</i></sub>.</p>
      <p>Pada setiap frekuensi, kedua keluaran adalah dua bagian dari satu pembagi tegangan, sehingga fasornya menjumlah menjadi masukan. Magnitudonya tidak sekadar dijumlahkan, tetapi dayanya ya: |<i>H</i><sub>LP</sub>|² + |<i>H</i><sub>HP</sub>|² = 1.</p>
      ${rows(["ω/ω<sub><i>c</i></sub>", '0.01', '0.1', '1', '10', '100'], [["lolos rendah (dB)", ...[0.01, 0.1, 1, 10, 100].map(u => g(M.dB(M.lpMag(u)), 1))], ["lolos tinggi (dB)", ...[0.01, 0.1, 1, 10, 100].map(u => g(M.dB(M.hpMag(u)), 1))]])}
      <p>Filter lolos tinggi pada beberapa hertz adalah <b>kapasitor kopling</b> di antara tingkat penguat: ia mencegah level dc satu tingkat mengganggu tingkat berikutnya, sambil meloloskan sinyalnya.</p>`,
    cam: cam('highpass', 25, { az: 6, dx: -0.2 }), lit: 'hpCurve', look: {}, scene: 'highpass',
    fig: "Filter lolos tinggi RC",
  },
  {
    kicker: '9.4', title: "Resonansi seri", sub: "ω₀ = 1/√(LC)",
    body: `
      <p class="lede">Pada rangkaian RLC seri, impedansinya adalah</p>
      <div class="eq">${tex(String.raw`Z = R + j\Big(\omega L - \frac{1}{\omega C}\Big)`)}</div>
      <p>Reaktansi induktor membesar seiring ω, sedangkan reaktansi kapasitor mengecil. Pada satu frekuensi keduanya sama besar dan saling meniadakan, menyisakan <i>Z</i> = <i>R</i>, nilainya yang terkecil. Itulah <b>resonansi</b>:</p>
      <div class="eq">${tex(String.raw`\omega_0 L = \frac{1}{\omega_0 C} \quad\Rightarrow\quad \omega_0 = \frac{1}{\sqrt{LC}} = \frac{1}{\sqrt{${RLC.L}\times${RLC.C * 1e6}\times10^{-6}}} = ${g(M.W0)}\ \text{rad/s}`)}</div>
      <p>(<i>f</i><sub>0</sub> = ${g(M.F0, 1)} Hz.) ω₀ yang sama menentukan osilasi teredam di Bab 7: rangkaian merespons paling kuat pada frekuensi tempat ia berosilasi secara alami.</p>
      <p>Saat digerakkan dengan ${RLC.V} V puncak, arus mencapai puncaknya saat resonansi, sebesar <i>V</i>/<i>R</i> = ${RLC.V}/${RLC.R} = ${g(M.iPk(RLC.R, 1))} A, dan sefase dengan sumber. Di luar resonansi reaktansi muncul kembali dan arus turun: pada 0.5ω₀ besarnya ${g(M.iPk(RLC.R, 0.5), 3)} A.</p>
      <p>Saat resonansi, tegangan kapasitor adalah <i>I</i>/(ω₀<i>C</i>) = ${g(M.VC_RES)} V puncak, ${g(M.Q)} kali tegangan sumber sebesar ${RLC.V} V. Tegangan induktor sama besar dan berlawanan, sehingga keduanya saling meniadakan dalam loop. Rangkaian resonansi memperbesar tegangan, yang berguna pada radio dan berbahaya pada sistem tenaga listrik.</p>`,
    cam: cam('resonance', 25, { az: -6, dx: -0.2 }), lit: 'rsCurve', look: {}, scene: 'resonance',
    fig: "Arus mencapai puncak saat resonansi",
  },
  {
    kicker: '9.5', title: "Lebar pita dan Q", sub: "B = R/L, Q = ω₀/B",
    body: `
      <p class="lede">Ambil keluaran di resistor: <i>H</i> = <i>R</i>/<i>Z</i>, yang bernilai 1 pada ω₀ dan turun di kedua sisinya. Itulah <b>filter lolos pita</b>. Seberapa sempit pitanya bergantung pada <i>R</i>.</p>
      <p><b>Frekuensi setengah daya</b> ω<sub>1</sub> dan ω<sub>2</sub>, tempat |<i>H</i>| = 1/√2, menandai tepi-tepinya. Selisihnya adalah <b>lebar pita</b>, dan rasio ω₀ terhadapnya adalah <b>faktor kualitas</b>:</p>
      <div class="eq">${tex(String.raw`B = \omega_2 - \omega_1 = \frac{R}{L}, \qquad Q = \frac{\omega_0}{B} = \frac{\omega_0 L}{R}`)}</div>
      ${rows(["<i>R</i>", "<i>B</i> (rad/s)", "<i>Q</i>", "ω<sub>1</sub> (rad/s)", "ω<sub>2</sub> (rad/s)"], [[`${RLC.R} Ω`, g(M.bw(RLC.R)), g(M.Q), g(W1, 0), g(W2, 0)], [`${RLC.R2} Ω`, g(M.bw(RLC.R2)), g(M.Q2), g(V1, 0), g(V2, 0)]])}
      <p>Hambatan lebih kecil, <i>Q</i> lebih tinggi, puncak lebih tajam. Untuk <i>Q</i> tinggi, pita hampir berpusat di ω₀: ω<sub>1,2</sub> ≈ ω₀ ∓ <i>B</i>/2. Tepatnya, ω₀ = √(ω<sub>1</sub>ω<sub>2</sub>), rata-rata geometrik.</p>
      <p><i>Q</i> adalah bilangan yang sama yang dilihat dengan tiga cara: ketajaman puncak; pembesaran tegangan saat resonansi (tegangan kapasitor ${g(M.VC_RES)} V adalah <i>Q</i> = ${g(M.Q)} kali tegangan sumber); dan, dari Bab 7, seberapa lambat osilasi bebas meredam. Radio AM memerlukan <i>Q</i> yang cukup tinggi untuk meloloskan satu kanal stasiun selebar 10 kHz dan menolak kanal tetangganya; kristal kuarsa mencapai <i>Q</i> puluhan ribu.</p>`,
    cam: cam('quality', 16, { az: 5 }), lit: 'qHigh', look: {}, scene: 'quality',
    fig: "Dua respons lolos pita, Q = 5 dan Q = 1",
  },
  {
    kicker: '9.6', title: "Filter tolak pita", sub: "sebuah takik pada ω₀",
    body: `
      <p class="lede">Sebaliknya, ambil keluaran di induktor dan kapasitor sekaligus. Saat resonansi impedansi keduanya saling meniadakan, keduanya berperilaku seperti hubungan singkat, dan keluarannya nol. Jauh dari ω₀ reaktansi gabungannya besar dan sebagian besar masukan muncul di keduanya. Itulah <b>filter tolak pita</b> atau <b>filter notch</b>:</p>
      <div class="eq">${tex(String.raw`H(j\omega) = \frac{j(\omega L - 1/\omega C)}{R + j(\omega L - 1/\omega C)}`)}</div>
      <p>Keluaran lolos pita dan tolak pita adalah dua bagian dari satu pembagi, sehingga fasornya menjumlah menjadi masukan: <i>H</i><sub>BP</sub> + <i>H</i><sub>BS</sub> = 1. Filter notch memiliki ω₀, lebar pita, dan <i>Q</i> yang sama dengan filter lolos pita: di sini ω₀ = ${g(M.W0)} rad/s, <i>B</i> = ${g(M.bw(RLC.R))} rad/s, <i>Q</i> = ${g(M.Q)}.</p>
      <p>Filter notch menghilangkan satu frekuensi yang tidak diinginkan sambil membiarkan sisanya: dengung 60 Hz yang diinduksikan saluran listrik pada peralatan EKG dan audio, atau satu stasiun pengganggu yang kuat.</p>
      ${rows(['filter', 'passes', "keluaran di", "pada ω₀"], [["lolos rendah (RC)", "di bawah ω<sub><i>c</i></sub>", "<i>C</i>", '—'], ["lolos tinggi (RC)", "di atas ω<sub><i>c</i></sub>", "<i>R</i>", '—'], ["lolos pita (RLC)", "dekat ω₀", "<i>R</i>", "|<i>H</i>| = 1"], ["tolak pita (RLC)", "jauh dari ω₀", "<i>L</i> dan <i>C</i>", "|<i>H</i>| = 0"]])}
      <p>Filter pasif ini hanya bisa kehilangan sinyal. Tambahkan op amp (Bab 5) dan gagasan yang sama menghasilkan <b>filter aktif</b> dengan penguatan dan kemiringan yang lebih curam, yang menjadi pokok bahasan mata kuliah elektronika atau sinyal dan sistem.</p>`,
    cam: cam('bandstop', 25, { az: 6, dx: -0.2 }), lit: 'bsCurve', look: {}, scene: 'bandstop',
    fig: "Filter notch",
  },
];

const r = (x, n = 2) => f(x, n);
const lpFacts = s => { const u = M.ux(s.c); return [['ω/ω_c', r(u)], ['|H|', r(M.lpMag(u), 3)], ['dB', r(M.dB(M.lpMag(u)), 1)], ['phase', `${r(M.lpPh(u), 1)}°`]]; };
const rsFacts = (fn, R = RLC.R) => s => { const u = M.ur(s.c); return [['ω/ω₀', r(u)], ['|H|', r(fn(R, u), 3)]]; };
export const PLATES = {
  opScope: { text: "Masukan (biru) dan keluaran (merah) filter lolos rendah pada frekuensi saat ini.", facts: lpFacts },
  opBode: { text: "Penguatan filter pada setiap frekuensi, dalam desibel.", facts: lpFacts },
  tfCircuit: { text: "Filter lolos rendah RC: R seri, C di keluaran.", facts: () => [['ω_c', `${r(M.WC, 0)} rad/s`], ['f_c', `${r(M.FC, 1)} Hz`]] },
  tfHalf: { text: "Frekuensi potong: penguatannya 1/√2, setengah daya.", facts: () => [['|H(ω_c)|', r(M.lpMag(1), 3)]] },
  tfCurve: { text: "Penguatan terhadap frekuensi, pada sumbu biasa.", facts: lpFacts },
  bdAsymptotes: { text: "Pendekatan garis lurus: datar, lalu −20 dB per dekade.", facts: () => [['slope', "−20 dB/dekade"]] },
  bdMag: { text: "Magnitudo dalam desibel pada sumbu frekuensi logaritmik.", facts: lpFacts },
  bdPhase: { text: "Fase: 0° sampai −90°.", facts: lpFacts },
  hpCircuit: { text: "Filter lolos tinggi RC: C seri, R di keluaran.", facts: () => [['ω_c', `${r(M.WC, 0)} rad/s`]] },
  hpLow: { text: "Respons lolos rendah dari komponen yang sama.", facts: () => [] },
  hpCurve: { text: "Respons lolos tinggi.", facts: s => { const u = M.ux(s.c); return [['ω/ω_c', r(u)], ['dB', r(M.dB(M.hpMag(u)), 1)], ['phase', `${r(M.hpPh(u), 1)}°`]]; } },
  rsCircuit: { text: "Rangkaian RLC seri, keluaran di R.", facts: () => [['ω₀', `${r(M.W0, 0)} rad/s`], ['f₀', `${r(M.F0, 1)} Hz`]] },
  rsCurve: { text: "Arus terhadap frekuensi: puncak saat resonansi.", facts: s => { const u = M.ur(s.c); return [['ω/ω₀', r(u)], ['I', `${r(M.iPk(RLC.R, u), 3)} A`], ['|Z|', `${r(M.zMag(RLC.R, u), 1)} Ω`]]; } },
  qLow: { text: "R = 100 Ω: Q = 1, respons lebar.", facts: rsFacts(M.bpMag, RLC.R2) },
  qHalf: { text: "Level setengah daya, 1/√2.", facts: () => [['|H|', r(Math.SQRT1_2, 3)]] },
  qHigh: { text: "R = 20 Ω: Q = 5, respons tajam. Frekuensi potongnya ditandai.", facts: () => [['B', `${r(M.bw(RLC.R), 0)} rad/s`], ['Q', r(M.Q, 0)], ["ω₁, ω₂", `${r(W1, 0)}, ${r(W2, 0)} rad/s`]] },
  bsCircuit: { text: "Filter notch: keluaran di L dan C.", facts: () => [['ω₀', `${r(M.W0, 0)} rad/s`]] },
  bsPass: { text: "Respons lolos pita dari rangkaian yang sama.", facts: () => [] },
  bsCurve: { text: "Notch: keluaran lenyap pada ω₀.", facts: rsFacts(M.bsMag) },
};
