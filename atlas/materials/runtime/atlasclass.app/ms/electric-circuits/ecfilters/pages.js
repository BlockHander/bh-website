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
    kicker: "Bab 9", title: "Sambutan frekuensi", sub: "penapis, plot Bode dan resonans",
    body: `
      <p class="lede">Impedans pearuh bertambah dengan frekuensi dan impedans kapasitor berkurang, maka litar yang mengandungi kedua-duanya melayan frekuensi yang berbeza secara berbeza. Itulah <b>penapis</b>: ia melepaskan sesetengah frekuensi dan menyekat yang lain.</p>
      <p>Rajah menyuap sinus 1 V ke dalam perintang dan kapasitor dan menyapu frekuensinya merentasi dua dekad, daripada satu persepuluh ω<sub><i>c</i></sub> = ${g(M.WC / 1000)} krad/s hingga sepuluh kali ganda. Pada frekuensi rendah output (merah) sepadan dengan input; pada frekuensi tinggi ia mengecil dan ketinggalan. Graf sebelah kanan ialah keseluruhan kisah penapis itu: gainnya pada setiap frekuensi.</p>
      <p>Penapis ada di mana-mana: kawalan nada pada pembesar suara, krosover yang menghantar bes ke woofer, penala yang memilih satu stesen, penapis anti-alias di hadapan setiap penukar analog-ke-digital. Bab ini merangkumi:</p>
      <ul class="rules">
        <li><b>fungsi pindah</b> dan <b>frekuensi potongan</b>;</li>
        <li><b>desibel</b> dan <b>plot Bode</b>;</li>
        <li>penapis RC <b>laluan rendah</b> dan <b>laluan tinggi</b>;</li>
        <li><b>resonans</b> siri, <b>lebar jalur</b> dan <b>faktor kualiti</b>, serta penapis <b>laluan jalur</b> dan <b>sekat jalur</b>.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: 0.1 }), lit: 'opBode', look: {}, scene: 'open',
    fig: "Penapis laluan rendah disapu mengikut frekuensi",
  },
  {
    kicker: '9.1', title: "Fungsi pindah", sub: "H(jω) = V_out/V_in",
    body: `
      <p class="lede"><b>Fungsi pindah</b> penapis ialah nisbah fasor output kepada fasor input, sebagai fungsi frekuensi. Magnitudnya ialah gain; sudutnya ialah anjakan fasa.</p>
      <p>Bagi litar RC, dengan output merentasi kapasitor, petua pembahagi voltan dengan impedans memberikan</p>
      <div class="eq">${tex(String.raw`H(j\omega) = \frac{1/j\omega C}{R + 1/j\omega C} = \frac{1}{1 + j\omega RC} = \frac{1}{1 + j\omega/\omega_c}`)}</div>
      <p>dengan <b>frekuensi potongan</b></p>
      <div class="eq">${tex(String.raw`\omega_c = \frac{1}{RC} = \frac{1}{${RC.R}\times${RC.C * 1e9}\times10^{-9}} = ${g(M.WC)}\ \text{rad/s} \quad (f_c = ${g(M.FC, 1)}\ \text{Hz})`)}</div>
      <p>Magnitud, |<i>H</i>| = 1/√(1 + (ω/ω<sub><i>c</i></sub>)²), ialah 1 pada dc, apabila kapasitor terbuka, dan jatuh menuju 0 apabila kapasitor memintaskan output. Frekuensi rendah dilepaskan: <b>penapis laluan rendah</b>.</p>
      <p>Pada ω = ω<sub><i>c</i></sub>, |<i>H</i>| = 1/√2 = ${g(M.lpMag(1), 3)}. Oleh sebab kuasa berkadar dengan kuasa dua voltan, separuh kuasa dilepaskan: ω<sub><i>c</i></sub> juga dipanggil <b>frekuensi separuh kuasa</b>, tepi lazim jalur laluan.</p>
      ${rows(["ω/ω<sub><i>c</i></sub>", '0.1', '0.5', '1', '2', '10'], [["|<i>H</i>|", ...[0.1, 0.5, 1, 2, 10].map(u => g(M.lpMag(u), 3))], ['phase', ...[0.1, 0.5, 1, 2, 10].map(u => `${g(M.lpPh(u), 1)}°`)]])}`,
    cam: cam('transfer', 25, { az: 6, dx: -0.2 }), lit: 'tfHalf', look: {}, scene: 'transfer',
    fig: "Penapis laluan rendah RC dan gainnya",
  },
  {
    kicker: '9.2', title: "Desibel dan plot Bode", sub: "−20 dB per dekad",
    body: `
      <p class="lede">Gain merangkumi banyak kuasa sepuluh, maka jurutera memplotkannya pada skala logaritma. Gain dalam <b>desibel</b> ialah</p>
      <div class="eq">${tex(String.raw`|H|_{\text{dB}} = 20\log_{10}|H|`)}</div>
      ${rows(["|<i>H</i>|", '10', '2', '1', '1/√2', '1/2', '1/10', '1/100'], [['dB', ...[10, 2, 1, Math.SQRT1_2, 0.5, 0.1, 0.01].map(m => g(M.dB(m), 1))]])}
      <p><b>Plot Bode</b> melukis gain dalam dB, dan fasa, terhadap frekuensi pada skala log, setiap langkah paksi ialah satu <b>dekad</b> (faktor 10). Gain yang bergandaan dalam rantaian peringkat hanya perlu ditambah dalam dB.</p>
      <p>Pada plot Bode, penapis laluan rendah hampir menjadi dua garis lurus (biru). Jauh di bawah ω<sub><i>c</i></sub>, |<i>H</i>| ≈ 1: 0 dB. Jauh di atas, |<i>H</i>| ≈ ω<sub><i>c</i></sub>/ω: setiap dekad frekuensi membahagi gain dengan 10, penurunan <b>20 dB per dekad</b>. Kedua-dua garis bertemu pada ω<sub><i>c</i></sub>, tempat lengkung sebenar berada ${g(-M.dB(M.lpMag(1)), 2)} dB di bawahnya: <b>titik −3 dB</b>.</p>
      <p>Fasa jatuh daripada 0° ke −90°, melalui −45° pada ω<sub><i>c</i></sub>. Melakar daripada asimptot ialah cara jurutera membaca sambutan litar sepintas lalu; penapis dengan <i>n</i> kapasitor dan pearuh boleh jatuh sepantas 20<i>n</i> dB per dekad.</p>`,
    cam: cam('bode', 25, { az: -6, dx: 0.1 }), lit: 'bdMag', look: {}, scene: 'bode',
    fig: "Plot Bode penapis laluan rendah",
  },
  {
    kicker: '9.3', title: "Penapis laluan tinggi", sub: "tukar R dan C",
    body: `
      <p class="lede">Tukar tempat perintang dan kapasitor supaya output diambil merentasi perintang. Kini kapasitor menyekat frekuensi rendah dan melepaskan frekuensi tinggi:</p>
      <div class="eq">${tex(String.raw`H(j\omega) = \frac{R}{R + 1/j\omega C} = \frac{j\omega/\omega_c}{1 + j\omega/\omega_c}`)}</div>
      <p>Frekuensi potongan sama, ω<sub><i>c</i></sub> = 1/<i>RC</i> = ${g(M.WC)} rad/s. Di bawahnya gain naik pada <b>+20 dB per dekad</b>; di atasnya, gain ialah 0 dB. Plot Bode ialah imej cermin penapis laluan rendah pada ω<sub><i>c</i></sub>, dan fasa bergerak daripada +90° turun ke 0°, melalui +45° pada ω<sub><i>c</i></sub>.</p>
      <p>Pada setiap frekuensi, kedua-dua output ialah dua bahagian satu pembahagi voltan, maka fasornya menjumlahkan input. Magnitudnya tidak hanya ditambah, tetapi kuasanya ditambah: |<i>H</i><sub>LP</sub>|² + |<i>H</i><sub>HP</sub>|² = 1.</p>
      ${rows(["ω/ω<sub><i>c</i></sub>", '0.01', '0.1', '1', '10', '100'], [["laluan rendah (dB)", ...[0.01, 0.1, 1, 10, 100].map(u => g(M.dB(M.lpMag(u)), 1))], ["laluan tinggi (dB)", ...[0.01, 0.1, 1, 10, 100].map(u => g(M.dB(M.hpMag(u)), 1))]])}
      <p>Penapis laluan tinggi pada beberapa hertz ialah <b>kapasitor gandingan</b> antara peringkat penguat: ia menghalang aras dc satu peringkat daripada mengganggu peringkat seterusnya sambil melepaskan isyarat.</p>`,
    cam: cam('highpass', 25, { az: 6, dx: -0.2 }), lit: 'hpCurve', look: {}, scene: 'highpass',
    fig: "Penapis laluan tinggi RC",
  },
  {
    kicker: '9.4', title: "Resonans siri", sub: "ω₀ = 1/√(LC)",
    body: `
      <p class="lede">Dalam litar RLC siri, impedansnya ialah</p>
      <div class="eq">${tex(String.raw`Z = R + j\Big(\omega L - \frac{1}{\omega C}\Big)`)}</div>
      <p>Regangan pearuh bertambah dengan ω dan regangan kapasitor berkurang. Pada satu frekuensi keduanya sama dan saling membatalkan, meninggalkan <i>Z</i> = <i>R</i>, iaitu nilai terkecilnya. Itulah <b>resonans</b>:</p>
      <div class="eq">${tex(String.raw`\omega_0 L = \frac{1}{\omega_0 C} \quad\Rightarrow\quad \omega_0 = \frac{1}{\sqrt{LC}} = \frac{1}{\sqrt{${RLC.L}\times${RLC.C * 1e6}\times10^{-6}}} = ${g(M.W0)}\ \text{rad/s}`)}</div>
      <p>(<i>f</i><sub>0</sub> = ${g(M.F0, 1)} Hz.) ω₀ yang sama menetapkan ayunan dalam Bab 7: litar bersambut paling kuat pada frekuensi ia berayun secara semula jadi.</p>
      <p>Dipacu pada ${RLC.V} V puncak, arus memuncak pada resonans iaitu <i>V</i>/<i>R</i> = ${RLC.V}/${RLC.R} = ${g(M.iPk(RLC.R, 1))} A dan sefasa dengan sumber. Di luar resonans regangan kembali dan arus jatuh: pada 0.5ω₀ ia ialah ${g(M.iPk(RLC.R, 0.5), 3)} A.</p>
      <p>Pada resonans voltan kapasitor ialah <i>I</i>/(ω₀<i>C</i>) = ${g(M.VC_RES)} V puncak, ${g(M.Q)} kali ganda ${RLC.V} V sumber. Voltan pearuh sama tetapi bertentangan, maka keduanya saling membatalkan dalam gelung. Litar resonans membesarkan voltan, yang berguna dalam radio dan berbahaya dalam sistem kuasa.</p>`,
    cam: cam('resonance', 25, { az: -6, dx: -0.2 }), lit: 'rsCurve', look: {}, scene: 'resonance',
    fig: "Arus memuncak pada resonans",
  },
  {
    kicker: '9.5', title: "Lebar jalur dan Q", sub: "B = R/L, Q = ω₀/B",
    body: `
      <p class="lede">Ambil output merentasi perintang: <i>H</i> = <i>R</i>/<i>Z</i>, yang ialah 1 pada ω₀ dan jatuh pada kedua-dua belah. Itulah <b>penapis laluan jalur</b>. Sempit mana jalurnya bergantung pada <i>R</i>.</p>
      <p><b>Frekuensi separuh kuasa</b> ω<sub>1</sub> dan ω<sub>2</sub>, tempat |<i>H</i>| = 1/√2, menandakan tepinya. Bezanya ialah <b>lebar jalur</b>, dan nisbah ω₀ kepadanya ialah <b>faktor kualiti</b>:</p>
      <div class="eq">${tex(String.raw`B = \omega_2 - \omega_1 = \frac{R}{L}, \qquad Q = \frac{\omega_0}{B} = \frac{\omega_0 L}{R}`)}</div>
      ${rows(["<i>R</i>", "<i>B</i> (rad/s)", "<i>Q</i>", "ω<sub>1</sub> (rad/s)", "ω<sub>2</sub> (rad/s)"], [[`${RLC.R} Ω`, g(M.bw(RLC.R)), g(M.Q), g(W1, 0), g(W2, 0)], [`${RLC.R2} Ω`, g(M.bw(RLC.R2)), g(M.Q2), g(V1, 0), g(V2, 0)]])}
      <p>Rintangan lebih kecil, <i>Q</i> lebih tinggi, puncak lebih tajam. Bagi <i>Q</i> tinggi jalur hampir berpusat pada ω₀: ω<sub>1,2</sub> ≈ ω₀ ∓ <i>B</i>/2. Tepatnya, ω₀ = √(ω<sub>1</sub>ω<sub>2</sub>), min geometri.</p>
      <p><i>Q</i> ialah nombor yang sama dilihat dengan tiga cara: ketajaman puncak; pembesaran voltan pada resonans (${g(M.VC_RES)} V kapasitor ialah <i>Q</i> = ${g(M.Q)} kali ganda sumber); dan, daripada Bab 7, betapa perlahannya ayunan bebas mereda. Radio AM memerlukan <i>Q</i> yang cukup tinggi untuk melepaskan saluran 10 kHz satu stesen dan menolak stesen jirannya; hablur kuarza mencapai <i>Q</i> berpuluh ribu.</p>`,
    cam: cam('quality', 16, { az: 5 }), lit: 'qHigh', look: {}, scene: 'quality',
    fig: "Dua sambutan laluan jalur, Q = 5 dan Q = 1",
  },
  {
    kicker: '9.6', title: "Penapis sekat jalur", sub: "takuk pada ω₀",
    body: `
      <p class="lede">Sebaliknya, ambil output merentasi pearuh dan kapasitor bersama. Pada resonans impedans keduanya saling membatalkan, bertindak sebagai litar pintas, dan outputnya sifar. Jauh daripada ω₀ regangan gabungannya besar dan kebanyakan input muncul merentasinya. Itulah <b>penapis sekat jalur</b> atau <b>penapis takuk</b>:</p>
      <div class="eq">${tex(String.raw`H(j\omega) = \frac{j(\omega L - 1/\omega C)}{R + j(\omega L - 1/\omega C)}`)}</div>
      <p>Output laluan jalur dan sekat jalur ialah dua bahagian satu pembahagi, maka fasornya menjumlahkan input: <i>H</i><sub>BP</sub> + <i>H</i><sub>BS</sub> = 1. Takuk itu mempunyai ω₀, lebar jalur dan <i>Q</i> yang sama dengan laluan jalur: di sini ω₀ = ${g(M.W0)} rad/s, <i>B</i> = ${g(M.bw(RLC.R))} rad/s, <i>Q</i> = ${g(M.Q)}.</p>
      <p>Penapis takuk membuang satu frekuensi yang tidak diingini sambil membiarkan yang lain: dengung 60 Hz yang diaruhkan oleh talian kuasa pada peralatan ECG dan audio, atau satu stesen pengganggu yang kuat.</p>
      ${rows(['filter', 'passes', "output merentasi", "pada ω₀"], [["laluan rendah (RC)", "di bawah ω<sub><i>c</i></sub>", "<i>C</i>", '—'], ["laluan tinggi (RC)", "di atas ω<sub><i>c</i></sub>", "<i>R</i>", '—'], ["laluan jalur (RLC)", "berhampiran ω₀", "<i>R</i>", "|<i>H</i>| = 1"], ["sekat jalur (RLC)", "jauh daripada ω₀", "<i>L</i> dan <i>C</i>", "|<i>H</i>| = 0"]])}
      <p>Penapis pasif ini hanya boleh kehilangan isyarat. Tambah op amp (Bab 5) dan idea yang sama menghasilkan <b>penapis aktif</b> dengan gain dan cerun yang lebih curam, subjek kursus elektronik atau isyarat dan sistem.</p>`,
    cam: cam('bandstop', 25, { az: 6, dx: -0.2 }), lit: 'bsCurve', look: {}, scene: 'bandstop',
    fig: "Penapis takuk",
  },
];

const r = (x, n = 2) => f(x, n);
const lpFacts = s => { const u = M.ux(s.c); return [['ω/ω_c', r(u)], ['|H|', r(M.lpMag(u), 3)], ['dB', r(M.dB(M.lpMag(u)), 1)], ['phase', `${r(M.lpPh(u), 1)}°`]]; };
const rsFacts = (fn, R = RLC.R) => s => { const u = M.ur(s.c); return [['ω/ω₀', r(u)], ['|H|', r(fn(R, u), 3)]]; };
export const PLATES = {
  opScope: { text: "Input (biru) dan output (merah) penapis laluan rendah pada frekuensi semasa.", facts: lpFacts },
  opBode: { text: "Gain penapis pada setiap frekuensi, dalam desibel.", facts: lpFacts },
  tfCircuit: { text: "Penapis laluan rendah RC: R secara siri, C merentasi output.", facts: () => [['ω_c', `${r(M.WC, 0)} rad/s`], ['f_c', `${r(M.FC, 1)} Hz`]] },
  tfHalf: { text: "Frekuensi potongan: gainnya 1/√2, separuh kuasa.", facts: () => [['|H(ω_c)|', r(M.lpMag(1), 3)]] },
  tfCurve: { text: "Gain terhadap frekuensi, pada paksi biasa.", facts: lpFacts },
  bdAsymptotes: { text: "Hampiran garis lurus: mendatar, kemudian −20 dB per dekad.", facts: () => [['slope', "−20 dB/dekad"]] },
  bdMag: { text: "Magnitud dalam desibel pada paksi frekuensi log.", facts: lpFacts },
  bdPhase: { text: "Fasa: 0° ke −90°.", facts: lpFacts },
  hpCircuit: { text: "Penapis laluan tinggi RC: C secara siri, R merentasi output.", facts: () => [['ω_c', `${r(M.WC, 0)} rad/s`]] },
  hpLow: { text: "Sambutan laluan rendah bagi komponen yang sama.", facts: () => [] },
  hpCurve: { text: "Sambutan laluan tinggi.", facts: s => { const u = M.ux(s.c); return [['ω/ω_c', r(u)], ['dB', r(M.dB(M.hpMag(u)), 1)], ['phase', `${r(M.hpPh(u), 1)}°`]]; } },
  rsCircuit: { text: "Litar RLC siri, output merentasi R.", facts: () => [['ω₀', `${r(M.W0, 0)} rad/s`], ['f₀', `${r(M.F0, 1)} Hz`]] },
  rsCurve: { text: "Arus terhadap frekuensi: puncak pada resonans.", facts: s => { const u = M.ur(s.c); return [['ω/ω₀', r(u)], ['I', `${r(M.iPk(RLC.R, u), 3)} A`], ['|Z|', `${r(M.zMag(RLC.R, u), 1)} Ω`]]; } },
  qLow: { text: "R = 100 Ω: Q = 1, sambutan lebar.", facts: rsFacts(M.bpMag, RLC.R2) },
  qHalf: { text: "Aras separuh kuasa, 1/√2.", facts: () => [['|H|', r(Math.SQRT1_2, 3)]] },
  qHigh: { text: "R = 20 Ω: Q = 5, sambutan tajam. Frekuensi potongannya ditandakan.", facts: () => [['B', `${r(M.bw(RLC.R), 0)} rad/s`], ['Q', r(M.Q, 0)], ["ω₁, ω₂", `${r(W1, 0)}, ${r(W2, 0)} rad/s`]] },
  bsCircuit: { text: "Penapis takuk: output merentasi L dan C.", facts: () => [['ω₀', `${r(M.W0, 0)} rad/s`]] },
  bsPass: { text: "Sambutan laluan jalur bagi litar yang sama.", facts: () => [] },
  bsCurve: { text: "Takuk: output lenyap pada ω₀.", facts: rsFacts(M.bsMag) },
};
