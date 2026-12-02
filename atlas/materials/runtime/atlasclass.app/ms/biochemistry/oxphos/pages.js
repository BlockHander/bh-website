// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const v3 = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x).toFixed(3);
const CHN = { target: [ST.chain, 0, 0], az: 0, el: 6, dist: 42 };
const L = M.LADDER;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Fosforilasi oksidatif", sub: "elektron kepada oksigen, proton merentasi membran, ATP dihasilkan",
    body: `
      <p class="lede">Glikolisis dan kitar asid sitrik mengoksidakan glukosa sepenuhnya, tetapi hanya menghasilkan 4 ATP. Hampir semua tenaga selebihnya berada dalam elektron yang dimuatkan pada NADH dan FADH<sub>2</sub>. Fosforilasi oksidatif menukarkan elektron itu kepada ATP.</p>
      <p>Ia berlaku dalam dua bahagian yang berganding, kedua-duanya dalam membran dalam mitokondria. <b>Rantai respirasi</b> menyalurkan elektron daripada NADH kepada O<sub>2</sub> dan menggunakan tenaganya untuk mengepam proton keluar daripada matriks. <b>ATP sintase</b> membiarkan proton mengalir kembali dan menggunakan tenaganya untuk menghasilkan ATP.</p>
      <p>Pautan antara kedua-duanya bukan perantaraan kimia, tetapi kecerunan proton merentasi membran. Peter Mitchell mencadangkan idea <b>kemiosmotik</b> ini pada 1961, walaupun mendapat tentangan hebat, dan memenangi Hadiah Nobel 1978 kerananya.</p>
      <p>Bab ini mengikuti elektron menuruni tangga redoks, melalui rantai, masuk ke dalam kecerunan, dan melalui turbin yang menghasilkan ATP; kemudian ia menjumlahkan ATP bagi setiap glukosa dan menunjukkan kesan racun.</p>`,
    cam: CHN, lit: 'electrons', look: { block: 0 }, scene: 'chain',
    fig: "Rantai respirasi",
  },
  {
    kicker: '6.1', title: "Elektron jatuh menuruni cerun", sub: "keupayaan penurunan dan tenaga bebas",
    body: `
      <p class="lede">Setiap pembawa elektron mempunyai <b>keupayaan penurunan piawai</b> <i>E</i>°′: sekuat mana ia memegang elektron. Elektron mengalir dengan sendirinya daripada pembawa yang <i>E</i>°′ lebih rendah kepada yang <i>E</i>°′ lebih tinggi, sambil membebaskan tenaga bebas.</p>
      <div class="eq">${tex(String.raw`\Delta G'^\circ = -nF\,\Delta E'^\circ`)}</div>
      <p>Di sini <i>n</i> ialah bilangan elektron dan <i>F</i> = ${M.F} kJ/(V·mol), pemalar Faraday.</p>
      <table class="data">
        <tr><th>pasangan</th><th><i>E</i>°′ (V)</th></tr>
        ${L.map(([cp, e]) => `<tr><td>${cp}</td><td>${v3(e)}</td></tr>`).join('')}
      </table>
      <p><b>Contoh terpakai.</b> Dua elektron daripada NADH kepada oksigen: Δ<i>E</i>°′ = ${v3(L[3][1])} − (${v3(L[0][1])}) = ${(L[3][1] - L[0][1]).toFixed(3)} V. Maka Δ<i>G</i>′° = −2 × ${M.F} × ${(L[3][1] - L[0][1]).toFixed(3)} = ${f1(M.dGtotal)} kJ/mol, lebih daripada mencukupi untuk beberapa ATP pada kira-kira 50 kJ/mol setiap satu dalam sel.</p>
      <p>Rantai membebaskan tenaga ini secara berperingkat, bukan sekali gus, supaya bahagian setiap peringkat dapat ditangkap.</p>`,
    cam: { target: [ST.ladder + 0.4, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'pair', look: { block: 0 }, scene: 'ladder',
    fig: "Menuruni tangga",
  },
  {
    kicker: '6.2', title: "Rantai respirasi", sub: "empat kompleks dan dua pembawa bergerak",
    body: `
      <p class="lede">Rantai ini terdiri daripada empat kompleks protein besar dalam membran dalam, dihubungkan oleh dua pembawa kecil yang bergerak: ubikuinon (Q) di dalam membran dan sitokrom <i>c</i> pada permukaan luarnya.</p>
      <table class="data">
        <tr><th>kompleks</th><th>fungsi</th><th>H<sup>+</sup> keluar bagi setiap 2 e<sup>−</sup></th></tr>
        <tr><td>I, NADH dehidrogenase</td><td>NADH → Q</td><td>${M.COMPLEX[0][1]}</td></tr>
        <tr><td>II, suksinat dehidrogenase</td><td>suksinat → Q (melalui FADH<sub>2</sub>)</td><td>${M.COMPLEX[1][1]}</td></tr>
        <tr><td>III, sitokrom <i>bc</i><sub>1</sub></td><td>QH<sub>2</sub> → sit <i>c</i></td><td>${M.COMPLEX[2][1]}</td></tr>
        <tr><td>IV, sitokrom oksidase</td><td>sit <i>c</i> → O<sub>2</sub></td><td>${M.COMPLEX[3][1]}</td></tr>
      </table>
      <p>Elektron daripada NADH melalui I, III dan IV: ${M.COMPLEX[0][1]} + ${M.COMPLEX[2][1]} + ${M.COMPLEX[3][1]} = <b>${M.H_NADH} H<sup>+</sup></b> dipam. Elektron daripada suksinat masuk pada Kompleks II, suksinat dehidrogenase milik kitar asid sitrik sendiri, dan melangkau Kompleks I: <b>${M.H_SUCC} H<sup>+</sup></b>. Itulah sebabnya FADH<sub>2</sub> bernilai kurang daripada NADH.</p>
      <p>Kompleks IV menyerahkan empat elektron kepada satu O<sub>2</sub>, menghasilkan dua H<sub>2</sub>O. Oksigen ialah penerima elektron akhir; tanpanya seluruh rantai berhenti, dan NADH tidak lagi dapat dioksidakan semula di sini.</p>`,
    cam: CHN, lit: 'protons', look: { block: 0 }, scene: 'chain',
    fig: "Elektron melalui, proton keluar",
  },
  {
    kicker: '6.3', title: "Daya gerak proton", sub: "bateri merentasi membran",
    body: `
      <p class="lede">Mengepam proton keluar daripada matriks membina dua kecerunan serentak: kecerunan kepekatan (matriks menjadi lebih beralkali) dan kecerunan elektrik (bahagian luar menjadi positif).</p>
      <div class="eq">${tex(String.raw`\Delta G = 2.303\,RT\,\Delta\mathrm{pH} + F\,\Delta\psi`)}</div>
      <p><b>Contoh terpakai.</b> Dalam mitokondria yang sedang bernafas, ΔpH ialah kira-kira ${M.PMF.dpH} dan Δψ kira-kira ${M.PMF.dpsi} V. Pada 37 °C bahagian kimia ialah 2.303 × ${M.RT.toFixed(3)} × ${M.PMF.dpH} = ${M.dGchem.toFixed(1)} kJ/mol dan bahagian elektrik ialah ${M.F} × ${M.PMF.dpsi} = ${M.dGelec.toFixed(1)} kJ/mol. Setiap proton yang dipam keluar menyimpan kira-kira <b>${M.dGH.toFixed(0)} kJ/mol</b>, kebanyakannya sebagai voltan.</p>
      <p>Bagi satu NADH, ${M.H_NADH} proton menyimpan kira-kira ${M.H_NADH} × ${M.dGH.toFixed(1)} = ${M.captured.toFixed(0)} kJ/mol daripada ${Math.abs(M.dGtotal).toFixed(0)} yang dibebaskan oleh elektron.</p>
      <p>Membran dalam hampir tidak telap kepada proton, maka kecerunan bertahan sehingga proton kembali melalui ATP sintase. Δψ yang diukur berjulat daripada kira-kira 0.15 hingga 0.20 V; merentasi membran setebal kira-kira 5 nm sahaja, itu ialah medan elektrik beberapa ratus ribu volt per sentimeter.</p>`,
    cam: { target: [ST.pmf + 0.4, 0.2, 0], az: 0, el: 4, dist: 30 }, lit: 'pmfparts', look: { block: 0 }, scene: 'pmf',
    fig: "Cas dan pH merentasi membran",
  },
  {
    kicker: '6.4', title: "ATP sintase", sub: "motor berputar yang berjalan terbalik",
    body: `
      <p class="lede">ATP sintase ialah sebuah turbin. Proton yang mengalir kembali ke dalam matriks melalui bahagian membrannya, F<sub>o</sub>, memutar cincin subunit c dan syaf γ yang melekat padanya. Syaf itu berputar di dalam F<sub>1</sub>, tempat ATP dihasilkan.</p>
      <p><b>Mekanisme perubahan pengikatan</b> (Paul Boyer). F<sub>1</sub> mempunyai tiga subunit β pemangkin. Syaf γ yang tidak simetri memaksa setiap satu mengambil bentuk yang berbeza pada setiap masa:</p>
      <ul>
        <li><b>longgar</b> (L): mengikat ADP dan P<sub>i</sub>;</li>
        <li><b>ketat</b> (T): menghasilkan ATP, yang di dalam tapak hampir berkeseimbangan dengan ADP + P<sub>i</sub>;</li>
        <li><b>terbuka</b> (O): melepaskan ATP yang telah siap.</li>
      </ul>
      <p>Setiap putaran γ sebanyak 120° menggerakkan setiap tapak satu langkah ke hadapan, maka <b>${M.SYN.perTurn} ATP bagi setiap putaran penuh</b>. Tenaga itu tidak digunakan untuk membentuk ikatan, tetapi untuk melepaskan ATP yang terikat ketat. Pada 1997 Noji dan rakan-rakannya melekatkan filamen aktin berpendarfluor pada γ dan memerhatikannya berputar di bawah mikroskop.</p>
      <p><b>Proton bagi setiap ATP.</b> Cincin c mamalia mempunyai ${M.SYN.c} subunit, maka satu putaran penuh memerlukan ${M.SYN.c} proton untuk ${M.SYN.perTurn} ATP: ${(M.SYN.c / M.SYN.perTurn).toFixed(2)} setiap satu. Membawa P<sub>i</sub> masuk ke dalam matriks memerlukan satu lagi, jadi kira-kira ${M.hPerATP.toFixed(1)}, lazimnya dibundarkan kepada <b>4</b>.</p>`,
    cam: { target: [ST.synthase, -0.6, 0], az: 0.35, el: 24, dist: 30 }, lit: 'rotor', look: { block: 0 }, scene: 'synthase',
    fig: "Turbin berputar",
  },
  {
    kicker: '6.5', title: "Jumlah ATP", sub: "berapa banyak ATP yang dihasilkan oleh satu glukosa",
    body: `
      <p class="lede">Pada kira-kira 4 proton bagi setiap ATP, NADH (${M.H_NADH} proton) bernilai ${M.PO.nadh} ATP dan FADH<sub>2</sub> (${M.H_SUCC}) bernilai ${M.PO.fadh2}. Ini ialah <b>nisbah P/O</b>, iaitu ATP yang dihasilkan bagi setiap pasangan elektron kepada oksigen.</p>
      <table class="data">
        <tr><th>sumber, bagi setiap glukosa</th><th>ATP</th></tr>
        ${M.TALLY.map(r => `<tr><td>${r[0].replace('FADH₂', 'FADH<sub>2</sub>')}</td><td>${r[1] === r[2] ? r[1] : `${r[1]} or ${r[2]}`}</td></tr>`).join('')}
        <tr><th>jumlah</th><th>${M.total(1)} atau ${M.total(2)}</th></tr>
      </table>
      <p>NADH yang dihasilkan oleh glikolisis berada dalam sitosol, dan membran dalam tidak mempunyai pembawa untuknya. Elektronnya masuk melalui ulang-alik. <b>Ulang-alik malat–aspartat</b> (hati, jantung) menghantarnya kepada NAD<sup>+</sup> matriks, bernilai ${M.PO.nadh} ATP setiap satu. <b>Ulang-alik gliserol 3-fosfat</b> (otot rangka, otak) menghantarnya kepada FAD, kemudian Q, bernilai hanya ${M.PO.fadh2}.</p>
      <p>Daripada ${M.total(1)}, hanya 4 datang daripada fosforilasi peringkat substrat (2 dalam glikolisis, 2 GTP dalam kitar). Selebihnya ${M.total(1) - 4}, hampir 90%, dihasilkan oleh ATP sintase.</p>`,
    cam: { target: [ST.tally, -0.2, 0], az: 0, el: 3, dist: 34 }, lit: 'sources', look: { block: 0 }, scene: 'tally',
    fig: "ATP bagi setiap glukosa",
  },
  {
    kicker: '6.6', title: "Racun dan penceraian gandingan", sub: "menyekat aliran, atau membuat litar pintas",
    body: `
      <p class="lede">Oleh sebab rantai dan sintase berganding, menyekat salah satu menghentikan kedua-duanya, dan memutuskan gandingan membolehkan rantai berjalan tanpa menghasilkan ATP.</p>
      <p><b>Perencat rantai</b> menghentikan aliran elektron pada satu kompleks. Semua yang berada di hulu kekal terturun, tiada apa dipam, dan sintesis ATP berhenti:</p>
      <table class="data">
        <tr><th>menyekat</th><th>perencat</th></tr>
        ${M.COMPLEX.map(([n, , inh]) => `<tr><td>${n}</td><td>${inh}</td></tr>`).join('')}
        <tr><td>ATP sintase (F<sub>o</sub>)</td><td>oligomisin</td></tr>
      </table>
      <p>Sianida terikat pada besi heme <i>a</i><sub>3</sub> Kompleks IV, tempat oksigen sepatutnya terikat, itulah sebabnya ia membunuh dalam beberapa minit. Oligomisin menyekat saluran proton ATP sintase; tanpa jalan pulang bagi proton, kecerunan terbina sehingga pam tidak dapat menolak melawannya, dan aliran elektron turut berhenti.</p>
      <p><b>Penceraian gandingan</b> membiarkan proton kembali merentasi membran tanpa melalui ATP sintase. 2,4-Dinitrofenol (DNP), asid lemah yang larut dalam membran, membawanya merentasi; ia pernah dijual sebagai ubat diet pada 1930-an, dan membunuh orang dengan memanaskan badan mereka secara berlebihan. Lemak perang melakukan perkara yang sama dengan sengaja: <b>UCP1</b> (termogenin) membuka kebocoran proton, dan tenaganya keluar sebagai haba, yang memanaskan bayi baru lahir dan haiwan yang berhibernasi.</p>`,
    cam: CHN, lit: 'poison', look: { block: 1 }, scene: 'chain',
    fig: "Sianida menghentikan rantai",
  },
];

export const PLATES = {
  rungs: { text: "Pembawa disusun mengikut keupayaan penurunan piawai. Elektron jatuh dari atas (E°′ rendah) ke bawah (E°′ tinggi).", facts: () => L.map(([cp, e]) => [cp, `${v3(e)} V`]) },
  pair: { text: "Dua elektron daripada satu NADH, dibebaskan langkah demi langkah dalam perjalanan ke oksigen.", facts: () => [["NADH → O₂", `${f1(M.dGtotal)} kJ/mol`]] },
  membrane: { text: "Membran dalam mitokondria, berlipat menjadi krista dalam mitokondrion sebenar dan hampir tidak telap kepada proton.", facts: () => [] },
  complexes: { text: "Kompleks I hingga IV. I, III dan IV ialah pam proton; II menyalurkan elektron suksinat ke dalam Q.", facts: () => M.COMPLEX.map(([n, h]) => [n, `${h} H⁺`]) },
  carriers: { text: "Ubikuinon mengulang-alik elektron di dalam membran daripada I dan II kepada III; sitokrom c membawanya daripada III kepada IV pada permukaan luar.", facts: () => [] },
  electrons: { text: "Pasangan elektron daripada satu NADH, bergerak dari pembawa ke pembawa.", facts: s => [['stage', ['NADH', "Kompleks I", 'Q', "Kompleks III", "sit c", "Kompleks IV", 'O₂'][Math.min(Math.round(Math.min(M.chainAt(s.c) / 4, 1) * 6), 6)]]] },
  protons: { text: "Proton yang dipam oleh setiap kompleks daripada matriks ke ruang antara membran semasa pasangan itu melalui.", facts: () => [["bagi setiap NADH", `${M.H_NADH}`], ["bagi setiap suksinat", `${M.H_SUCC}`]] },
  poison: { text: "Sianida menahan Kompleks IV. Elektron menunggu pada sitokrom c, dan tiada proton dipam di mana-mana.", facts: () => [] },
  gradient: { text: "Lebih banyak proton di luar daripada di dalam, dan bahagian luar positif: kedua-duanya menolak proton kembali ke dalam matriks.", facts: () => [['ΔpH', `${M.PMF.dpH}`], ["Δψ", `${M.PMF.dpsi} V`]] },
  pmfparts: { text: "Tenaga bebas untuk menggerakkan satu proton kembali ke dalam, dipecahkan kepada bahagian kepekatan dan bahagian voltan.", facts: () => [["bahagian ΔpH", `${M.dGchem.toFixed(1)} kJ/mol`], ["bahagian Δψ", `${M.dGelec.toFixed(1)} kJ/mol`], ['total', `${M.dGH.toFixed(1)} kJ/mol`]] },
  synmembrane: { text: "Membran dalam, dengan Fo, saluran proton, terletak di dalamnya.", facts: () => [] },
  rotor: { text: "Cincin c dan syaf γ berputar bersama. Lenturan γ menolak setiap tapak β ke bentuk seterusnya.", facts: () => [["subunit c", `${M.SYN.c}`], ["H⁺ bagi setiap putaran", `${M.SYN.c}`]] },
  f1: { text: "Kepala F₁: tiga subunit α dan tiga subunit β. Pucat: terbuka; biru muda: longgar, memegang ADP + Pᵢ; biru tua: ketat, menghasilkan ATP.", facts: () => [["ATP bagi setiap putaran", `${M.SYN.perTurn}`]] },
  hplus: { text: "Proton mengalir kembali menuruni kecerunannya, masing-masing memutar cincin satu subunit c ke hadapan.", facts: () => [["bagi setiap ATP", `about ${M.hPerATP.toFixed(1)}`]] },
  atp: { text: "ATP dilepaskan daripada tapak terbuka.", facts: () => [] },
  sources: { text: "Setiap ATP daripada satu glukosa, mengikut sumber, dengan ulang-alik malat–aspartat.", facts: () => [['total', `${M.total(1)} (${M.total(2)} dengan ulang-alik gliserol 3-fosfat)`]] },
};
