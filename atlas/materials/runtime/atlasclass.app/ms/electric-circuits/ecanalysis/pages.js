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
    kicker: "Bab 3", title: "Analisis nod dan mesh", sub: "dua cara sistematik untuk menyelesaikan mana-mana litar",
    body: `
      <p class="lede">Penyederhanaan siri–selari cepat menemui jalan buntu. Analisis voltan nod dan arus mesh sentiasa berkesan: setiap satu menukar litar kepada set persamaan linear, satu bagi setiap yang tak diketahui, yang boleh diselesaikan dengan tangan atau komputer.</p>
      <ul class="rules">
        <li><b>Analisis voltan nod (nod)</b> memilih satu nod rujukan dan menyelesaikan voltan setiap nod lain, menggunakan KCL pada setiap nod.</li>
        <li><b>Analisis arus mesh</b> memberi setiap tingkap litar satah satu arus beredar dan menyelesaikannya, menggunakan KVL mengelilingi setiap satu.</li>
      </ul>
      <p>Litar dalam rajah mempunyai satu nod tak diketahui (merah, ${g(M.MEV)} V) dan dua mesh (biru, ${g(M.MEI[0])} A dan ${g(M.MEI[1])} A). Mana-mana set yang tak diketahui itu memberikan setiap voltan dan arus lain dalam litar melalui hukum Ohm. Bab ini membincangkan setiap kaedah, kes khasnya (sumber yang terletak janggal antara dua yang tak diketahui, dan sumber bersandar), serta cara memilih antara keduanya.</p>
      <p>Simulator litar seperti SPICE menggunakan satu bentuk analisis nod (analisis nod terubah suai) untuk menyelesaikan litar dengan beribu-ribu nod.</p>`,
    cam: cam('open', 16, { az: -8, el: 4 }), lit: 'opCircuitNode', look: {}, scene: 'open',
    fig: "Satu nod, atau dua mesh",
  },
  {
    kicker: '3.1', title: "Kaedah voltan nod", sub: "KCL pada setiap nod kecuali satu",
    body: `
      <p class="lede">Langkahnya:</p>
      <ol class="rules">
        <li>Pilih satu <b>nod rujukan</b> (bumi, 0 V), biasanya yang mempunyai cabang paling banyak.</li>
        <li>Namakan voltan setiap nod lain relatif kepadanya: <i>v</i><sub>1</sub>, <i>v</i><sub>2</sub>, ….</li>
        <li>Pada setiap nod itu tulis KCL, ungkapkan arus setiap perintang dengan voltan nod: dari nod <i>j</i> ke nod <i>k</i> melalui <i>R</i> mengalir (<i>v<sub>j</sub></i> − <i>v<sub>k</sub></i>)/<i>R</i>.</li>
        <li>Selesaikan persamaan itu.</li>
      </ol>
      <p>Dalam rajah, arus yang meninggalkan setiap nod melalui perintangnya sama dengan arus sumber yang memasukinya:</p>
      <div class="eq">${tex(String.raw`\text{node 1: } \frac{v_1}{${N1.R1}} + \frac{v_1 - v_2}{${N1.R2}} = ${N1.Ia} \qquad \text{node 2: } \frac{v_2 - v_1}{${N1.R2}} + \frac{v_2}{${N1.R3}} = ${N1.Ib}`)}</div>
      <p>Apabila dikumpulkan, persamaan itu mempunyai corak yang patut diketahui: pada pepenjuru, jumlah konduktans pada setiap nod; di luarnya, negatif konduktans yang menyambung dua nod; di sebelah kanan, arus sumber ke dalam setiap nod.</p>
      <div class="eq">${tex(String.raw`\begin{bmatrix} \tfrac{1}{${N1.R1}} + \tfrac{1}{${N1.R2}} & -\tfrac{1}{${N1.R2}} \\ -\tfrac{1}{${N1.R2}} & \tfrac{1}{${N1.R2}} + \tfrac{1}{${N1.R3}} \end{bmatrix}\begin{bmatrix} v_1 \\ v_2 \end{bmatrix} = \begin{bmatrix} ${N1.Ia} \\ ${N1.Ib} \end{bmatrix}`)}</div>
      <p>Penyelesaian memberikan <i>v</i><sub>1</sub> = <b>${g(M.N1V[0])} V</b> dan <i>v</i><sub>2</sub> = <b>${g(M.N1V[1])} V</b>. Semak pada nod 1: ${g(M.N1V[0])}/${N1.R1} + (${g(M.N1V[0])} − ${g(M.N1V[1])})/${N1.R2} = ${g(M.N1V[0] / N1.R1)} − ${g((M.N1V[1] - M.N1V[0]) / N1.R2)} = ${N1.Ia} A. Arus dalam perintang ${N1.R2} Ω ialah ${g((M.N1V[1] - M.N1V[0]) / N1.R2)} A, mengalir dari nod 2 ke nod 1.</p>`,
    cam: cam('nodal', 16, { az: 6 }), lit: 'ndNodes', look: {}, scene: 'nodal',
    fig: "Dua nod tak diketahui",
  },
  {
    kicker: '3.2', title: "Sumber voltan dan supernod", sub: "apabila sumber menyambung dua nod tak diketahui",
    body: `
      <p class="lede">Sumber voltan yang disambung ke nod rujukan hanya menetapkan voltan nod itu, menghapuskan satu yang tak diketahui. Sumber voltan <b>antara dua nod bukan rujukan</b> lebih sukar: arus melaluinya tidak boleh ditulis dengan hukum Ohm, maka KCL pada salah satu nod sahaja mempunyai satu lagi yang tak diketahui.</p>
      <p>Penyelesaiannya ialah <b>supernod</b>: lukis sempadan mengelilingi kedua-dua nod dan sumber itu, dan tulis KCL untuk seluruh kawasan (arus sumber kekal di dalamnya). Sumber itu kemudian memberikan persamaan kedua:</p>
      <div class="eq">${tex(String.raw`\text{supernode: } \frac{v_1}{${N2.R1}} + \frac{v_2}{${N2.R2}} = ${N2.I} \qquad \text{source: } v_2 - v_1 = ${N2.Vs}`)}</div>
      <p>Menggantikan <i>v</i><sub>2</sub> = <i>v</i><sub>1</sub> + ${N2.Vs}:</p>
      <div class="eq">${tex(String.raw`\frac{v_1}{${N2.R1}} + \frac{v_1 + ${N2.Vs}}{${N2.R2}} = ${N2.I} \;\Rightarrow\; v_1 = ${g(M.N2V[0])}\ \text{V},\quad v_2 = ${g(M.N2V[1])}\ \text{V}`)}</div>
      <p>Arus sumber itu kini mudah: ${g(M.N2V[1])}/${N2.R2} = ${g(-M.N2IS)} A meninggalkan terminal + nya melalui ${N2.R2} Ω, jadi ia membekalkan ${g(N2.Vs * -M.N2IS)} W. Arus ${N2.I} A daripada sumber ${N2.I} A itu berpecah: ${g(M.N2V[0] / N2.R1)} A ke dalam ${N2.R1} Ω dan ${g(-M.N2IS)} A terus melalui sumber voltan.</p>`,
    cam: cam('supernode', 16, { az: -6 }), lit: 'snBoundary', look: {}, scene: 'supernode',
    fig: "Satu supernod",
  },
  {
    kicker: '3.3', title: "Sumber bersandar", sub: "satu lagi persamaan: pemboleh ubah kawalan",
    body: `
      <p class="lede">Sumber bersandar ditulis dalam persamaan nod seperti sumber tak bersandar, menggunakan simbolnya (di sini ${N3.beta}<i>i<sub>x</sub></i>). Kemudian satu persamaan tambahan menyatakan pemboleh ubah kawalan dalam voltan nod.</p>
      <p>Dalam rajah, sumber arus dikawal arus menolak ${N3.beta}<i>i<sub>x</sub></i> ke dalam nod 2, dengan <i>i<sub>x</sub></i> ialah arus dalam perintang ${N3.R1} Ω yang pertama:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{node 1: }&\ \frac{v_1 - ${N3.Vs}}{${N3.R1}} + \frac{v_1 - v_2}{${N3.R2}} = 0 \\ \text{node 2: }&\ \frac{v_2 - v_1}{${N3.R2}} + \frac{v_2}{${N3.R3}} = ${N3.beta}i_x \\ \text{control: }&\ i_x = \frac{${N3.Vs} - v_1}{${N3.R1}} \end{aligned}`)}</div>
      <p>Menggantikan persamaan kawalan dan menyelesaikan: <i>v</i><sub>1</sub> = <b>${g(M.N3V[0])} V</b>, <i>v</i><sub>2</sub> = <b>${g(M.N3V[1])} V</b>, <i>i<sub>x</sub></i> = ${g(M.N3IX)} A, maka sumber bersandar membekalkan ${g(N3.beta * M.N3IX)} A.</p>
      <p>Semak nod 2: ${g((M.N3V[1] - M.N3V[0]) / N3.R2)} + ${g(M.N3V[1] / N3.R3)} = ${g(N3.beta * M.N3IX)}. Satu perkara berubah dengan sumber bersandar: matriks pekali tidak lagi simetri, dan corak “jumlah konduktans” yang kemas dalam 3.1 tidak lagi berlaku.</p>`,
    cam: cam('dependent', 16, { az: 6 }), lit: 'dpSource', look: {}, scene: 'dependent',
    fig: "Sumber bersandar dalam analisis nod",
  },
  {
    kicker: '3.4', title: "Kaedah arus mesh", sub: "KVL mengelilingi setiap tingkap",
    body: `
      <p class="lede"><b>Mesh</b> ialah gelung yang tiada gelung lain di dalamnya: satu tingkap pada lukisan satah. Beri setiap mesh satu arus yang beredar mengelilinginya (lazimnya ikut arah jam). Cabang yang dikongsi oleh dua mesh membawa beza arus kedua-duanya.</p>
      <ol class="rules">
        <li>Tetapkan arus mesh <i>i</i><sub>1</sub>, <i>i</i><sub>2</sub>, ….</li>
        <li>Tulis KVL mengelilingi setiap mesh, dengan voltan setiap perintang ialah <i>R</i> darab arus bersih melaluinya.</li>
        <li>Selesaikan.</li>
      </ol>
      <p>Ikut arah jam mengelilingi mesh 1, sumber ${ME.V1} V ialah kenaikan; mengelilingi mesh 2 sumber ${ME.V2} V dimasuki pada − dan ditinggalkan pada +, juga kenaikan:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{mesh 1: }&\ ${ME.R1}i_1 + ${ME.R2}(i_1 - i_2) = ${ME.V1} \\ \text{mesh 2: }&\ ${ME.R2}(i_2 - i_1) + ${ME.R3}i_2 = ${ME.V2} \end{aligned}`)}</div>
      <p>Cerminan corak nod: pada pepenjuru, jumlah rintangan mengelilingi setiap mesh (${ME.R1 + ME.R2} dan ${ME.R2 + ME.R3} Ω); di luarnya, negatif rintangan yang dikongsi (${ME.R2} Ω). Penyelesaian memberikan <i>i</i><sub>1</sub> = <b>${g(M.MEI[0])} A</b>, <i>i</i><sub>2</sub> = <b>${g(M.MEI[1])} A</b>.</p>
      <p>Perintang ${ME.R2} Ω yang dikongsi membawa <i>i</i><sub>1</sub> − <i>i</i><sub>2</sub> = ${g(M.MER2)} A ke bawah, jadi nod di atasnya berada pada ${ME.R2} × ${g(M.MER2)} = ${g(M.MEV)} V. Dalam rajah, aliran cas dalam bergerak dua kali lebih laju daripada yang luar: ${g(M.MEI[0])} A berbanding ${g(M.MEI[1])} A.</p>
      <p>Analisis mesh memerlukan litar satah, iaitu litar yang boleh dilukis tanpa wayar bersilang; analisis nod boleh digunakan untuk mana-mana litar.</p>`,
    cam: cam('mesh', 16, { az: -6 }), lit: 'meCircuitLoops', look: {}, scene: 'mesh',
    fig: "Dua arus mesh",
  },
  {
    kicker: '3.5', title: "Sumber arus dan supermesh", sub: "apabila sumber terletak antara dua mesh",
    body: `
      <p class="lede">Sumber arus di tepi luar sesuatu mesh menetapkan arus mesh itu. Sumber arus yang <b>dikongsi oleh dua mesh</b> mempunyai voltan tak diketahui merentasinya, maka KVL mengelilingi mana-mana mesh mempunyai satu lagi yang tak diketahui.</p>
      <p>Cerminan supernod ialah <b>supermesh</b>: pergi mengelilingi kedua-dua mesh bersama, melangkau cabang yang dikongsi, dan biarkan sumber itu memberikan persamaan yang lain.</p>
      <div class="eq">${tex(String.raw`\text{supermesh: } ${SM.R1}i_1 + ${SM.R2}i_2 + ${SM.R3}i_2 = ${SM.V} \qquad \text{source: } i_2 - i_1 = ${SM.Is}`)}</div>
      <p>Sumber itu menghala ke atas, searah <i>i</i><sub>2</sub> dan bertentangan dengan <i>i</i><sub>1</sub>, maka <i>i</i><sub>2</sub> − <i>i</i><sub>1</sub>. Menggantikan <i>i</i><sub>2</sub> = <i>i</i><sub>1</sub> + ${SM.Is}:</p>
      <div class="eq">${tex(String.raw`${SM.R1}i_1 + ${SM.R2 + SM.R3}(i_1 + ${SM.Is}) = ${SM.V} \;\Rightarrow\; i_1 = ${g(M.SMI[0])}\ \text{A},\quad i_2 = ${g(M.SMI[1])}\ \text{A}`)}</div>
      <p>Maka voltan nod atas ialah ${g(SM.V)} − ${SM.R1}(${g(M.SMI[0])}) = ${g(M.SMV[0])} V dan ${SM.R3}(${g(M.SMI[1])}) = ${g(M.SMV[1])} V, dan voltan sumber arus itu sendiri ialah ${g(M.SMV[0])} V.</p>`,
    cam: cam('supermesh', 16, { az: 6 }), lit: 'smBoundary', look: {}, scene: 'supermesh',
    fig: "Satu supermesh",
  },
  {
    kicker: '3.6', title: "Memilih kaedah", sub: "kira persamaan dahulu",
    body: `
      <p class="lede">Kedua-dua kaedah sentiasa memberikan jawapan yang sama. Pilih yang mempunyai persamaan lebih sedikit.</p>
      <ul class="rules">
        <li><b>Nod:</b> satu persamaan bagi setiap nod bukan rujukan, tolak satu bagi setiap sumber voltan (setiap satu menetapkan satu nod atau mengikat dua nod bersama).</li>
        <li><b>Mesh:</b> satu persamaan bagi setiap mesh, tolak satu bagi setiap sumber arus.</li>
      </ul>
      <p>Litar dalam 3.4 mempunyai dua mesh, tetapi hanya satu nod tak diketahui: dengan wayar bawah sebagai bumi, sumber ${ME.V1} V menetapkan nod kiri pada ${ME.V1} V dan sumber ${ME.V2} V (+ di bawah) menetapkan nod kanan pada ${g(M.MEV3)} V. Maka analisis nod memerlukan satu persamaan sahaja, untuk nod tengah <i>v</i>:</p>
      <div class="eq">${tex(String.raw`\frac{v - ${ME.V1}}{${ME.R1}} + \frac{v}{${ME.R2}} + \frac{v - (${t(M.MEV3)})}{${ME.R3}} = 0 \;\Rightarrow\; v = ${g(M.MEV)}\ \text{V}`)}</div>
      <p>Ia selaras dengan hasil mesh: ${ME.R2} Ω × (${g(M.MEI[0])} − ${g(M.MEI[1])}) A = ${g(M.MEV)} V. Panduan umum: litar dengan banyak sumber voltan, atau banyak cabang selari, sesuai dengan analisis nod; litar dengan banyak sumber arus dalam laluan siri, atau banyak unsur siri, sesuai dengan analisis mesh. Apabila soalan meminta voltan nod, analisis nod terus sampai kepadanya; apabila soalan meminta arus cabang, analisis mesh selalunya lebih sesuai.</p>`,
    cam: cam('choose', 21, { az: -4 }), lit: 'chNodalNode', look: {}, scene: 'choose',
    fig: "Litar yang sama, dua cara",
  },
];

export const PLATES = {
  opCircuit: { text: "Sumber 8 V dan 2 V, tiga perintang, dua tingkap.", facts: () => [['node', `${g(M.MEV)} V`], ["i₁, i₂", `${g(M.MEI[0])}, ${g(M.MEI[1])} A`]] },
  opCircuitLoops: { text: "Arus mesh beredar mengelilingi setiap tingkap.", facts: () => [['i₁', `${g(M.MEI[0])} A`], ['i₂', `${g(M.MEI[1])} A`]] },
  opCircuitNode: { text: "Satu-satunya nod yang voltannya tidak ditetapkan oleh sumber.", facts: () => [['v', `${g(M.MEV)} V`]] },
  ndCircuit: { text: "Dua sumber arus membekalkan dua nod yang disambung melalui 4 Ω.", facts: () => [['sources', `${N1.Ia} A, ${N1.Ib} A`]] },
  ndNodes: { text: "Dua voltan nod tak diketahui, masing-masing diukur dari bumi.", facts: () => [['v₁', `${g(M.N1V[0])} V`], ['v₂', `${g(M.N1V[1])} V`], ["arus 2 → 1", `${g((M.N1V[1] - M.N1V[0]) / N1.R2)} A`]] },
  ndGround: { text: "Nod rujukan. Setiap voltan nod diukur daripadanya.", facts: () => [['v', "0 V"]] },
  snCircuit: { text: "Sumber 8 V antara dua nod bukan rujukan.", facts: () => [["v₂ − v₁", `${N2.Vs} V`]] },
  snBoundary: { text: "Supernod: KCL untuk kawasan di dalamnya, tempat arus sumber itu sendiri terbatal.", facts: () => [['leaving', `${g(M.N2V[0] / N2.R1)} + ${g(M.N2V[1] / N2.R2)} A`], ['entering', `${N2.I} A`]] },
  dpCircuit: { text: "Sumber 16 V, tiga perintang dan satu sumber arus dikawal arus.", facts: () => [['v₁', `${g(M.N3V[0])} V`], ['v₂', `${g(M.N3V[1])} V`]] },
  dpSource: { text: `CCCS: ${N3.beta} kali arus i_x.`, facts: () => [['β', `${N3.beta}`], ['delivers', `${g(N3.beta * M.N3IX)} A`]] },
  dpIx: { text: "Arus kawalan, dinyatakan dalam voltan nod.", facts: () => [['i_x', `${g(M.N3IX)} A`]] },
  meCircuit: { text: "Litar dua mesh.", facts: () => [["arus R₂", `${g(M.MER2)} A ke bawah`]] },
  meCircuitLoops: { text: "Arus mesh ikut arah jam. Perintang 4 Ω yang dikongsi membawa beza keduanya.", facts: () => [['i₁', `${g(M.MEI[0])} A`], ['i₂', `${g(M.MEI[1])} A`], ["i₁ − i₂", `${g(M.MER2)} A`]] },
  smCircuit: { text: "Sumber 2 A pada cabang yang dikongsi oleh kedua-dua mesh.", facts: () => [["i₂ − i₁", `${SM.Is} A`]] },
  smLoops: { text: "Arus mesh.", facts: () => [['i₁', `${g(M.SMI[0])} A`], ['i₂', `${g(M.SMI[1])} A`]] },
  smBoundary: { text: "Supermesh: KVL mengelilingi bahagian luar, melangkau sumber arus.", facts: () => [['drops', `${g(SM.R1 * M.SMI[0])} + ${g((SM.R2 + SM.R3) * M.SMI[1])} V`], ['source', `${SM.V} V`]] },
  chNodal: { text: "Pandangan nod: nod luar ditetapkan oleh sumber.", facts: () => [['equations', `${M.COUNT.nodal}`]] },
  chNodalNode: { text: "Satu-satunya yang tak diketahui.", facts: () => [['v', `${g(M.MEV)} V`]] },
  chMesh: { text: "Pandangan mesh: dua tingkap.", facts: () => [['equations', `${M.COUNT.mesh}`]] },
  chMeshLoops: { text: "Dua arus mesh, dua persamaan.", facts: () => [['i₁', `${g(M.MEI[0])} A`], ['i₂', `${g(M.MEI[1])} A`]] },
};
