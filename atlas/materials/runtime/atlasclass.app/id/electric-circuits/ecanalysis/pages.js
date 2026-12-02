// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const t = x => g(x).replace('−', '-');   // inside tex
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const { N1, N2, N3, ME, SM } = M;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Analisis simpul dan mesh", sub: "dua cara sistematis untuk menyelesaikan rangkaian apa pun",
    body: `
      <p class="lede">Reduksi seri–paralel cepat menemui jalan buntu. Analisis tegangan simpul dan arus mesh selalu berhasil: masing-masing mengubah rangkaian menjadi sekumpulan persamaan linear, satu untuk tiap besaran yang tak diketahui, yang bisa diselesaikan dengan tangan maupun komputer.</p>
      <ul class="rules">
        <li><b>Analisis tegangan simpul (nodal)</b> memilih satu simpul acuan dan mencari tegangan setiap simpul lainnya, dengan KCL di tiap simpul.</li>
        <li><b>Analisis arus mesh</b> memberi tiap jendela pada rangkaian planar sebuah arus yang bersirkulasi, lalu mencari arus-arus itu, dengan KVL mengelilingi tiap mesh.</li>
      </ul>
      <p>Rangkaian pada gambar punya satu simpul tak diketahui (merah, ${g(M.MEV)} V) dan dua mesh (biru, ${g(M.MEI[0])} A dan ${g(M.MEI[1])} A). Salah satu himpunan besaran itu sudah cukup untuk mendapatkan semua tegangan dan arus lain di dalamnya lewat hukum Ohm. Bab ini membahas tiap metode, kasus khususnya (sumber yang terletak canggung di antara dua besaran tak diketahui, dan sumber tak bebas), serta cara memilih di antara keduanya.</p>
      <p>Simulator rangkaian seperti SPICE memakai bentuk analisis nodal (analisis nodal termodifikasi) untuk menyelesaikan rangkaian dengan ribuan simpul.</p>`,
    cam: cam('open', 16, { az: -8, el: 4 }), lit: 'opCircuitNode', look: {}, scene: 'open',
    fig: "Satu simpul, atau dua mesh",
  },
  {
    kicker: '3.1', title: "Metode tegangan simpul", sub: "KCL di setiap simpul kecuali satu",
    body: `
      <p class="lede">Langkah-langkahnya:</p>
      <ol class="rules">
        <li>Pilih sebuah <b>simpul acuan</b> (ground, 0 V), biasanya simpul dengan cabang terbanyak.</li>
        <li>Namai tegangan setiap simpul lain terhadap simpul acuan: <i>v</i><sub>1</sub>, <i>v</i><sub>2</sub>, ….</li>
        <li>Di tiap simpul itu tuliskan KCL, dengan arus tiap resistor dinyatakan memakai tegangan simpul: dari simpul <i>j</i> ke simpul <i>k</i> melalui <i>R</i> mengalir (<i>v<sub>j</sub></i> − <i>v<sub>k</sub></i>)/<i>R</i>.</li>
        <li>Selesaikan persamaannya.</li>
      </ol>
      <p>Pada gambar, arus yang meninggalkan tiap simpul melalui resistornya sama dengan arus sumber yang masuk ke simpul itu:</p>
      <div class="eq">${tex(String.raw`\text{node 1: } \frac{v_1}{${N1.R1}} + \frac{v_1 - v_2}{${N1.R2}} = ${N1.Ia} \qquad \text{node 2: } \frac{v_2 - v_1}{${N1.R2}} + \frac{v_2}{${N1.R3}} = ${N1.Ib}`)}</div>
      <p>Jika dikumpulkan, persamaan-persamaan ini punya pola yang perlu diketahui: pada diagonal, jumlah konduktansi di tiap simpul; di luar diagonal, negatif konduktansi yang menghubungkan dua simpul; di ruas kanan, arus sumber yang masuk ke tiap simpul.</p>
      <div class="eq">${tex(String.raw`\begin{bmatrix} \tfrac{1}{${N1.R1}} + \tfrac{1}{${N1.R2}} & -\tfrac{1}{${N1.R2}} \\ -\tfrac{1}{${N1.R2}} & \tfrac{1}{${N1.R2}} + \tfrac{1}{${N1.R3}} \end{bmatrix}\begin{bmatrix} v_1 \\ v_2 \end{bmatrix} = \begin{bmatrix} ${N1.Ia} \\ ${N1.Ib} \end{bmatrix}`)}</div>
      <p>Penyelesaiannya memberi <i>v</i><sub>1</sub> = <b>${g(M.N1V[0])} V</b> dan <i>v</i><sub>2</sub> = <b>${g(M.N1V[1])} V</b>. Periksa di simpul 1: ${g(M.N1V[0])}/${N1.R1} + (${g(M.N1V[0])} − ${g(M.N1V[1])})/${N1.R2} = ${g(M.N1V[0] / N1.R1)} − ${g((M.N1V[1] - M.N1V[0]) / N1.R2)} = ${N1.Ia} A. Arus pada resistor ${N1.R2} Ω adalah ${g((M.N1V[1] - M.N1V[0]) / N1.R2)} A, mengalir dari simpul 2 ke simpul 1.</p>`,
    cam: cam('nodal', 16, { az: 6 }), lit: 'ndNodes', look: {}, scene: 'nodal',
    fig: "Dua simpul tak diketahui",
  },
  {
    kicker: '3.2', title: "Sumber tegangan dan supersimpul", sub: "saat sebuah sumber menghubungkan dua simpul tak diketahui",
    body: `
      <p class="lede">Sumber tegangan yang terhubung ke simpul acuan cukup menetapkan tegangan simpul itu, sehingga satu besaran tak diketahui hilang. Sumber tegangan <b>di antara dua simpul bukan acuan</b> lebih sulit: arus yang melaluinya tidak bisa ditulis dengan hukum Ohm, sehingga KCL di salah satu simpul saja punya satu besaran tak diketahui tambahan.</p>
      <p>Solusinya adalah <b>supersimpul</b>: gambar batas yang melingkupi kedua simpul dan sumber itu, lalu tulis KCL untuk seluruh daerah tersebut (arus sumber tetap berada di dalamnya). Sumber itu kemudian memberi persamaan kedua:</p>
      <div class="eq">${tex(String.raw`\text{supernode: } \frac{v_1}{${N2.R1}} + \frac{v_2}{${N2.R2}} = ${N2.I} \qquad \text{source: } v_2 - v_1 = ${N2.Vs}`)}</div>
      <p>Substitusi <i>v</i><sub>2</sub> = <i>v</i><sub>1</sub> + ${N2.Vs}:</p>
      <div class="eq">${tex(String.raw`\frac{v_1}{${N2.R1}} + \frac{v_1 + ${N2.Vs}}{${N2.R2}} = ${N2.I} \;\Rightarrow\; v_1 = ${g(M.N2V[0])}\ \text{V},\quad v_2 = ${g(M.N2V[1])}\ \text{V}`)}</div>
      <p>Arus sumber kini mudah dicari: ${g(M.N2V[1])}/${N2.R2} = ${g(-M.N2IS)} A meninggalkan terminal + melalui ${N2.R2} Ω, sehingga sumber itu menyalurkan ${g(N2.Vs * -M.N2IS)} W. Arus ${N2.I} A dari sumber ${N2.I} A terbagi: ${g(M.N2V[0] / N2.R1)} A ke ${N2.R1} Ω dan ${g(-M.N2IS)} A terus melalui sumber tegangan.</p>`,
    cam: cam('supernode', 16, { az: -6 }), lit: 'snBoundary', look: {}, scene: 'supernode',
    fig: "Sebuah supersimpul",
  },
  {
    kicker: '3.3', title: "Sumber tak bebas", sub: "satu persamaan lagi: variabel pengendali",
    body: `
      <p class="lede">Sumber tak bebas ditulis ke dalam persamaan simpul seperti sumber bebas, memakai simbolnya (di sini ${N3.beta}<i>i<sub>x</sub></i>). Lalu satu persamaan tambahan menyatakan variabel pengendali dalam tegangan simpul.</p>
      <p>Pada gambar, sumber arus yang dikendalikan arus mendorong ${N3.beta}<i>i<sub>x</sub></i> ke simpul 2, dengan <i>i<sub>x</sub></i> adalah arus pada resistor ${N3.R1} Ω pertama:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{node 1: }&\ \frac{v_1 - ${N3.Vs}}{${N3.R1}} + \frac{v_1 - v_2}{${N3.R2}} = 0 \\ \text{node 2: }&\ \frac{v_2 - v_1}{${N3.R2}} + \frac{v_2}{${N3.R3}} = ${N3.beta}i_x \\ \text{control: }&\ i_x = \frac{${N3.Vs} - v_1}{${N3.R1}} \end{aligned}`)}</div>
      <p>Dengan mensubstitusi persamaan pengendali dan menyelesaikannya: <i>v</i><sub>1</sub> = <b>${g(M.N3V[0])} V</b>, <i>v</i><sub>2</sub> = <b>${g(M.N3V[1])} V</b>, <i>i<sub>x</sub></i> = ${g(M.N3IX)} A, sehingga sumber tak bebas itu menyalurkan ${g(N3.beta * M.N3IX)} A.</p>
      <p>Periksa simpul 2: ${g((M.N3V[1] - M.N3V[0]) / N3.R2)} + ${g(M.N3V[1] / N3.R3)} = ${g(N3.beta * M.N3IX)}. Satu hal berubah pada sumber tak bebas: matriks koefisiennya tidak lagi simetris, dan pola rapi “jumlah konduktansi” di 3.1 tidak lagi berlaku.</p>`,
    cam: cam('dependent', 16, { az: 6 }), lit: 'dpSource', look: {}, scene: 'dependent',
    fig: "Sumber tak bebas dalam analisis nodal",
  },
  {
    kicker: '3.4', title: "Metode arus mesh", sub: "KVL mengelilingi setiap jendela",
    body: `
      <p class="lede"><b>Mesh</b> adalah loop yang tidak memuat loop lain di dalamnya: sebuah jendela pada gambar rangkaian planar. Beri tiap mesh sebuah arus yang bersirkulasi mengelilinginya (menurut kebiasaan, searah jarum jam). Cabang yang dipakai bersama oleh dua mesh membawa selisih kedua arusnya.</p>
      <ol class="rules">
        <li>Tetapkan arus mesh <i>i</i><sub>1</sub>, <i>i</i><sub>2</sub>, ….</li>
        <li>Tulis KVL mengelilingi tiap mesh, dengan tegangan tiap resistor sebagai <i>R</i> kali arus netto yang melaluinya.</li>
        <li>Selesaikan.</li>
      </ol>
      <p>Searah jarum jam mengelilingi mesh 1, sumber ${ME.V1} V merupakan kenaikan tegangan; mengelilingi mesh 2, sumber ${ME.V2} V dimasuki dari − dan keluar di +, juga berupa kenaikan:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{mesh 1: }&\ ${ME.R1}i_1 + ${ME.R2}(i_1 - i_2) = ${ME.V1} \\ \text{mesh 2: }&\ ${ME.R2}(i_2 - i_1) + ${ME.R3}i_2 = ${ME.V2} \end{aligned}`)}</div>
      <p>Ini cermin dari pola nodal: pada diagonal, hambatan total di sekeliling tiap mesh (${ME.R1 + ME.R2} dan ${ME.R2 + ME.R3} Ω); di luar diagonal, negatif hambatan bersama (${ME.R2} Ω). Penyelesaiannya memberi <i>i</i><sub>1</sub> = <b>${g(M.MEI[0])} A</b>, <i>i</i><sub>2</sub> = <b>${g(M.MEI[1])} A</b>.</p>
      <p>Resistor ${ME.R2} Ω yang dipakai bersama membawa <i>i</i><sub>1</sub> − <i>i</i><sub>2</sub> = ${g(M.MER2)} A ke bawah, sehingga simpul di atasnya berada pada ${ME.R2} × ${g(M.MER2)} = ${g(M.MEV)} V. Pada gambar, aliran muatan bagian dalam bergerak dua kali lebih cepat daripada yang luar: ${g(M.MEI[0])} A dibandingkan ${g(M.MEI[1])} A.</p>
      <p>Analisis mesh memerlukan rangkaian planar, yaitu rangkaian yang bisa digambar tanpa kabel yang saling bersilangan; analisis nodal berlaku untuk rangkaian apa pun.</p>`,
    cam: cam('mesh', 16, { az: -6 }), lit: 'meCircuitLoops', look: {}, scene: 'mesh',
    fig: "Dua arus mesh",
  },
  {
    kicker: '3.5', title: "Sumber arus dan supermesh", sub: "saat sebuah sumber terletak di antara dua mesh",
    body: `
      <p class="lede">Sumber arus di tepi luar sebuah mesh menetapkan arus mesh itu. Sumber arus yang <b>dipakai bersama oleh dua mesh</b> memiliki tegangan yang tidak diketahui di kedua ujungnya, sehingga KVL mengelilingi salah satu mesh punya satu besaran tak diketahui tambahan.</p>
      <p>Cermin dari supersimpul adalah <b>supermesh</b>: telusuri kedua mesh sekaligus, lewati cabang bersama, dan biarkan sumber itu memberi persamaan lainnya.</p>
      <div class="eq">${tex(String.raw`\text{supermesh: } ${SM.R1}i_1 + ${SM.R2}i_2 + ${SM.R3}i_2 = ${SM.V} \qquad \text{source: } i_2 - i_1 = ${SM.Is}`)}</div>
      <p>Sumber itu mengarah ke atas, searah <i>i</i><sub>2</sub> dan berlawanan dengan <i>i</i><sub>1</sub>, sehingga <i>i</i><sub>2</sub> − <i>i</i><sub>1</sub>. Substitusi <i>i</i><sub>2</sub> = <i>i</i><sub>1</sub> + ${SM.Is}:</p>
      <div class="eq">${tex(String.raw`${SM.R1}i_1 + ${SM.R2 + SM.R3}(i_1 + ${SM.Is}) = ${SM.V} \;\Rightarrow\; i_1 = ${g(M.SMI[0])}\ \text{A},\quad i_2 = ${g(M.SMI[1])}\ \text{A}`)}</div>
      <p>Maka tegangan simpul atas adalah ${g(SM.V)} − ${SM.R1}(${g(M.SMI[0])}) = ${g(M.SMV[0])} V dan ${SM.R3}(${g(M.SMI[1])}) = ${g(M.SMV[1])} V, dan tegangan pada sumber arus itu sendiri adalah ${g(M.SMV[0])} V.</p>`,
    cam: cam('supermesh', 16, { az: 6 }), lit: 'smBoundary', look: {}, scene: 'supermesh',
    fig: "Sebuah supermesh",
  },
  {
    kicker: '3.6', title: "Memilih metode", sub: "hitung dulu jumlah persamaannya",
    body: `
      <p class="lede">Kedua metode selalu memberi jawaban yang sama. Pilih yang persamaannya lebih sedikit.</p>
      <ul class="rules">
        <li><b>Nodal:</b> satu persamaan untuk tiap simpul bukan acuan, dikurangi satu untuk tiap sumber tegangan (masing-masing menetapkan satu simpul atau mengikat dua simpul).</li>
        <li><b>Mesh:</b> satu persamaan untuk tiap mesh, dikurangi satu untuk tiap sumber arus.</li>
      </ul>
      <p>Rangkaian pada 3.4 punya dua mesh, tetapi hanya satu simpul tak diketahui: dengan kabel bawah sebagai ground, sumber ${ME.V1} V menetapkan simpul kiri pada ${ME.V1} V dan sumber ${ME.V2} V (+ di bawah) menetapkan simpul kanan pada ${g(M.MEV3)} V. Jadi analisis nodal hanya memerlukan satu persamaan, untuk simpul tengah <i>v</i>:</p>
      <div class="eq">${tex(String.raw`\frac{v - ${ME.V1}}{${ME.R1}} + \frac{v}{${ME.R2}} + \frac{v - (${t(M.MEV3)})}{${ME.R3}} = 0 \;\Rightarrow\; v = ${g(M.MEV)}\ \text{V}`)}</div>
      <p>Hasilnya sesuai dengan hasil mesh: ${ME.R2} Ω × (${g(M.MEI[0])} − ${g(M.MEI[1])}) A = ${g(M.MEV)} V. Pedoman praktis: rangkaian dengan banyak sumber tegangan, atau banyak cabang paralel, lebih cocok dengan nodal; rangkaian dengan banyak sumber arus pada jalur seri, atau banyak elemen seri, lebih cocok dengan mesh. Jika soal menanyakan tegangan simpul, nodal langsung sampai ke jawabannya; jika soal menanyakan arus cabang, mesh sering lebih cepat.</p>`,
    cam: cam('choose', 21, { az: -4 }), lit: 'chNodalNode', look: {}, scene: 'choose',
    fig: "Rangkaian yang sama, dua cara",
  },
];

export const PLATES = {
  opCircuit: { text: "Sumber 8 V dan sumber 2 V, tiga resistor, dua jendela.", facts: () => [['node', `${g(M.MEV)} V`], ["i₁, i₂", `${g(M.MEI[0])}, ${g(M.MEI[1])} A`]] },
  opCircuitLoops: { text: "Arus mesh bersirkulasi mengelilingi tiap jendela.", facts: () => [['i₁', `${g(M.MEI[0])} A`], ['i₂', `${g(M.MEI[1])} A`]] },
  opCircuitNode: { text: "Satu-satunya simpul yang tegangannya tidak ditetapkan oleh sumber.", facts: () => [['v', `${g(M.MEV)} V`]] },
  ndCircuit: { text: "Dua sumber arus mengalirkan arus ke dua simpul yang dihubungkan melalui 4 Ω.", facts: () => [['sources', `${N1.Ia} A, ${N1.Ib} A`]] },
  ndNodes: { text: "Dua tegangan simpul yang tak diketahui, masing-masing diukur dari ground.", facts: () => [['v₁', `${g(M.N1V[0])} V`], ['v₂', `${g(M.N1V[1])} V`], ["arus 2 → 1", `${g((M.N1V[1] - M.N1V[0]) / N1.R2)} A`]] },
  ndGround: { text: "Simpul acuan. Setiap tegangan simpul diukur darinya.", facts: () => [['v', "0 V"]] },
  snCircuit: { text: "Sumber 8 V di antara dua simpul bukan acuan.", facts: () => [["v₂ − v₁", `${N2.Vs} V`]] },
  snBoundary: { text: "Supersimpul: KCL untuk daerah di dalamnya, tempat arus sumber itu sendiri saling meniadakan.", facts: () => [['leaving', `${g(M.N2V[0] / N2.R1)} + ${g(M.N2V[1] / N2.R2)} A`], ['entering', `${N2.I} A`]] },
  dpCircuit: { text: "Sumber 16 V, tiga resistor, dan sumber arus yang dikendalikan arus.", facts: () => [['v₁', `${g(M.N3V[0])} V`], ['v₂', `${g(M.N3V[1])} V`]] },
  dpSource: { text: `CCCS: ${N3.beta} kali arus i_x.`, facts: () => [['β', `${N3.beta}`], ['delivers', `${g(N3.beta * M.N3IX)} A`]] },
  dpIx: { text: "Arus pengendali, dinyatakan dalam tegangan simpul.", facts: () => [['i_x', `${g(M.N3IX)} A`]] },
  meCircuit: { text: "Rangkaian dua mesh.", facts: () => [["arus R₂", `${g(M.MER2)} A ke bawah`]] },
  meCircuitLoops: { text: "Arus mesh searah jarum jam. Resistor 4 Ω bersama membawa selisihnya.", facts: () => [['i₁', `${g(M.MEI[0])} A`], ['i₂', `${g(M.MEI[1])} A`], ["i₁ − i₂", `${g(M.MER2)} A`]] },
  smCircuit: { text: "Sumber 2 A pada cabang yang dipakai bersama oleh kedua mesh.", facts: () => [["i₂ − i₁", `${SM.Is} A`]] },
  smLoops: { text: "Arus-arus mesh.", facts: () => [['i₁', `${g(M.SMI[0])} A`], ['i₂', `${g(M.SMI[1])} A`]] },
  smBoundary: { text: "Supermesh: KVL mengelilingi sisi luar, melewati sumber arus.", facts: () => [['drops', `${g(SM.R1 * M.SMI[0])} + ${g((SM.R2 + SM.R3) * M.SMI[1])} V`], ['source', `${SM.V} V`]] },
  chNodal: { text: "Tampilan nodal: simpul-simpul luar ditetapkan oleh sumber.", facts: () => [['equations', `${M.COUNT.nodal}`]] },
  chNodalNode: { text: "Satu-satunya besaran tak diketahui.", facts: () => [['v', `${g(M.MEV)} V`]] },
  chMesh: { text: "Tampilan mesh: dua jendela.", facts: () => [['equations', `${M.COUNT.mesh}`]] },
  chMeshLoops: { text: "Dua arus mesh, dua persamaan.", facts: () => [['i₁', `${g(M.MEI[0])} A`], ['i₂', `${g(M.MEI[1])} A`]] },
};
