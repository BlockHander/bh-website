// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const sgn = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const Y = M.YIELD, P = M.PO;
const CYC = { target: [ST.cycle, 0, 0], az: 0, el: 4, dist: 36 };

export const PAGES = [
  {
    kicker: "Bab 5", title: "Siklus asam sitrat", sub: "dua karbon masuk, dua CO₂ keluar",
    body: `
      <p class="lede">Glikolisis menyisakan sebagian besar energi glukosa dalam piruvat. Siklus asam sitrat, di matriks mitokondria, menyelesaikan tugas itu: ia mengoksidasi gugus asetil berkarbon dua menjadi dua CO<sub>2</sub> dan memuat elektron ke pembawa.</p>
      <p>Gambar ini adalah siklusnya. Gugus asetil (karbon merah) bergabung dengan <b>oksaloasetat</b> berkarbon empat membentuk sitrat berkarbon enam. Delapan langkah kemudian, dua karbon telah pergi sebagai CO<sub>2</sub> dan oksaloasetat kembali, siap untuk asetil berikutnya. Sepanjang jalan, siklus ini menghasilkan ${Y.nadh} NADH, ${Y.fadh2} FADH<sub>2</sub>, dan ${Y.gtp} GTP.</p>
      <p>Siklus ini disebut <b>siklus Krebs</b> menurut Hans Krebs, yang menguraikannya pada 1937, dan <b>siklus asam trikarboksilat (TCA)</b> menurut tiga gugus karboksil pada sitrat.</p>
      <p>Bab ini bergerak dari piruvat ke asetil-KoA, mengelilingi delapan langkah, melalui perhitungan energi dan pengendalian siklus, dan berakhir dengan lemak: bahan bakar lain yang menyuplai siklus, dua karbon setiap kali.</p>`,
    cam: CYC, lit: 'carbons', look: { ctl: 0 }, scene: 'cycle',
    fig: "Siklus, satu putaran",
  },
  {
    kicker: '5.1', title: "Dari piruvat ke asetil-KoA", sub: "kompleks piruvat dehidrogenase",
    body: `
      <p class="lede">Piruvat masuk ke dalam mitokondrion dan dioksidasi: gugus karboksilnya pergi sebagai CO<sub>2</sub>, dan dua karbon yang tersisa dipasang pada koenzim A.</p>
      <div class="eq">${tex(String.raw`\text{pyruvate} + \text{CoA-SH} + \mathrm{NAD^+} \rightarrow \text{acetyl-CoA} + \mathrm{CO_2} + \mathrm{NADH}, \quad \Delta G'^\circ = ${M.PDH.dG0}\ \text{kJ/mol}`)}</div>
      <p><b>Kompleks piruvat dehidrogenase</b> terdiri dari tiga enzim, masing-masing dalam banyak salinan, yang dirakit menjadi satu partikel: E1 melepas CO<sub>2</sub>, E2 memindahkan gugus asetil ke KoA, E3 meneruskan elektron ke NAD<sup>+</sup>. Zat antaranya tidak pernah meninggalkan kompleks; lengan lipoil yang panjang dan fleksibel pada E2 mengayunkannya dari satu sisi aktif ke sisi aktif berikutnya.</p>
      <table class="data">
        <tr><th>kofaktor</th><th>dari vitamin</th><th>dipakai oleh</th></tr>
        ${M.COFACTORS.map(([c, v, e]) => `<tr><td>${c}</td><td>${v || '—'}</td><td>${e}</td></tr>`).join('')}
      </table>
      <p>Kekurangan tiamin (vitamin B<sub>1</sub>) melumpuhkan langkah ini. Penyakit yang timbul, <b>beriberi</b>, menyerang saraf dan jantung lebih dulu, karena otak hampir seluruhnya bekerja dengan glukosa.</p>
      <p>Langkah ini tidak dapat dibalik. Hewan tidak dapat mengubah asetil-KoA kembali menjadi piruvat, sehingga mereka tidak dapat membuat glukosa dari asam lemak, yang karbonnya semua tiba sebagai asetil-KoA.</p>`,
    cam: { target: [ST.pdh + 0.6, 0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'complex', look: { ctl: 0 }, scene: 'pdh',
    fig: "Piruvat kehilangan satu karbon",
  },
  {
    kicker: '5.2', title: "Delapan langkah", sub: "mengembun, menyusun ulang, mengoksidasi, meregenerasi",
    body: `
      <p class="lede">Siklus ini punya rencana sederhana: membangun asam berkarbon enam, melepas dua karbon sebagai CO<sub>2</sub> dengan dua oksidasi, lalu membangun kembali oksaloasetat dari sisa berkarbon empat dengan dua oksidasi lagi.</p>
      <table class="data">
        <tr><th>langkah</th><th>enzim</th><th>produk</th><th>melepaskan</th></tr>
        ${M.CYCLE.map((s, k) => `<tr><td>${k + 1}</td><td>${s[2]}</td><td>${M.CYCLE[(k + 1) % M.CYCLE.length][0]}</td><td>${/acetyl/.test(s[4]) ? '' : s[4]}</td></tr>`).join('')}
      </table>
      <ul>
        <li><b>Langkah 1</b> mengondensasi asetil-KoA dengan oksaloasetat; hidrolisis tioester membuatnya sangat menguntungkan.</li>
        <li><b>Langkah 2</b> memindahkan gugus hidroksil ke karbon yang dapat dioksidasi.</li>
        <li><b>Langkah 3 dan 4</b> adalah <b>dekarboksilasi oksidatif</b>: masing-masing melepas CO<sub>2</sub> dan NADH. α-Ketoglutarat dehidrogenase bekerja persis seperti kompleks piruvat dehidrogenase, dengan kofaktor yang sama.</li>
        <li><b>Langkah 5</b> memakai energi tioester suksinil-KoA untuk membuat GTP (atau ATP), fosforilasi tingkat substrat.</li>
        <li><b>Langkah 6 sampai 8</b> mengubah suksinat kembali menjadi oksaloasetat: oksidasi yang menghasilkan FADH<sub>2</sub>, hidrasi, dan oksidasi yang menghasilkan NADH. Suksinat dehidrogenase adalah satu-satunya enzim siklus yang terikat pada membran dalam; ia juga merupakan Kompleks II rantai respirasi.</li>
      </ul>`,
    cam: CYC, lit: 'outputs', look: { ctl: 0 }, scene: 'cycle',
    fig: "Mengelilingi delapan langkah",
  },
  {
    kicker: '5.3', title: "Apa yang dihasilkan satu putaran", sub: "dan ke mana karbon pergi",
    body: `
      <p class="lede">Siklus itu sendiri hampir tidak menghasilkan ATP. Produknya adalah elektron, yang dibawa oleh NADH dan FADH<sub>2</sub> ke rantai respirasi, tempat elektron itu bernilai sebagian besar ATP yang dibuat sel.</p>
      <div class="eq">${tex(String.raw`\text{acetyl-CoA} + 3\,\mathrm{NAD^+} + \mathrm{FAD} + \mathrm{GDP} + \mathrm{P_i} + 2\,\mathrm{H_2O} \rightarrow 2\,\mathrm{CO_2} + \text{CoA} + 3\,\mathrm{NADH} + \mathrm{FADH_2} + \mathrm{GTP} + 3\,\mathrm{H^+}`)}</div>
      <p><b>Contoh soal.</b> Setiap NADH bernilai sekitar ${P.nadh} ATP dalam fosforilasi oksidatif, setiap FADH<sub>2</sub> sekitar ${P.fadh2} (Bab 6). Satu putaran bernilai ${Y.nadh} × ${P.nadh} + ${Y.fadh2} × ${P.fadh2} + ${Y.gtp} = ${M.atpPerAcetyl} ATP. Satu glukosa menghasilkan dua asetil-KoA, sehingga siklus ini bernilai ${2 * M.atpPerAcetyl} ATP per glukosa, dibandingkan 2 dari glikolisis.</p>
      <p><b>Mengikuti karbon.</b> Dua karbon yang pergi sebagai CO<sub>2</sub> pada langkah 3 dan 4 bukanlah dua karbon yang baru masuk. Pada gambar, karbon asetil (merah) bertahan melewati putaran; CO<sub>2</sub> berasal dari karbon oksaloasetat (tinta). Karbon asetil baru hilang pada putaran berikutnya. Sepanjang banyak putaran, setiap karbon asetil-KoA dioksidasi, tetapi tidak ada satu putaran pun yang membuat oksaloasetat dari asetil-KoA.</p>
      <p>Karena siklus mengembalikan oksaloasetatnya, sedikit oksaloasetat dapat memproses asetil-KoA dalam jumlah berapa pun: siklus ini bersifat <b>katalitik</b>. Zat antara yang diambil untuk biosintesis (α-ketoglutarat menjadi glutamat, oksaloasetat menjadi aspartat, suksinil-KoA menjadi heme) harus diganti, halaman 5.5.</p>`,
    cam: CYC, lit: 'carbons', look: { ctl: 0 }, scene: 'cycle',
    fig: "Karbon asetil bertahan melewati putaran",
  },
  {
    kicker: '5.4', title: "Perhitungan energi siklus", sub: "satu langkah menanjak, ditarik oleh langkah berikutnya",
    body: `
      <p class="lede">Sebagian besar langkah berjalan menuruni gradien, tetapi yang terakhir, malat menjadi oksaloasetat, sangat menanjak pada kondisi standar. Siklus tetap berputar.</p>
      <table class="data">
        <tr><th>langkah</th><th>enzim</th><th>Δ<i>G</i>′° (kJ/mol)</th></tr>
        ${M.CYCLE.map((s, k) => `<tr><td>${k + 1}</td><td>${s[2]}</td><td>${sgn(s[3])}</td></tr>`).join('')}
      </table>
      <p>Langkah 8, malat dehidrogenase, memiliki Δ<i>G</i>′° = ${sgn(M.CYCLE[7][3])} kJ/mol. Di dalam sel, langkah ini berjalan maju karena sitrat sintase, langkah 1, menyingkirkan oksaloasetat secepat pembentukannya, dengan Δ<i>G</i>′° = ${sgn(M.CYCLE[0][3])} kJ/mol. Konsentrasi oksaloasetat di mitokondrion tetap di bawah satu mikromolar, yang membuat <i>RT</i> ln <i>Q</i> untuk langkah 8 besar dan negatif.</p>
      <p>Itulah aturan umumnya: setiap langkah dalam suatu lintasan tidak harus menguntungkan, yang perlu hanya Δ<i>G</i> sebenarnya setiap langkah di dalam sel, dan itu dapat diatur dengan menarik produk menjauh.</p>
      <p>Untuk satu putaran, nilai Δ<i>G</i>′° berjumlah ${f1(M.sumDG0)} kJ/mol (dua langkah parsial akonitase dihitung bersama sebagai langkah 2). Pelepasan besar terjadi pada tiga langkah yang praktis tidak dapat dibalik, dan di situlah siklus dikendalikan.</p>`,
    cam: { target: [ST.dg, 0.6, 0], az: 0, el: 4, dist: 36 }, lit: 'pair', look: { ctl: 0 }, scene: 'dg',
    fig: "ΔG°′ setiap langkah",
  },
  {
    kicker: '5.5', title: "Pengendalian dan pengisian ulang", sub: "langkah-langkah yang diatur dan reaksi anaplerotik",
    body: `
      <p class="lede">Siklus hanya berjalan secepat rantai respirasi dapat menerima NADH-nya. Siklus ini dikekang pada langkah-langkahnya yang tidak dapat dibalik, dan diisi ulang ketika zat antaranya diambil.</p>
      <ul>
        <li><b>Piruvat dehidrogenase</b> (gerbang masuk siklus) dihambat oleh produknya, asetil-KoA dan NADH, serta oleh ATP. Ia juga dimatikan oleh fosforilasi oleh PDH kinase, yang diaktifkan oleh sinyal-sinyal yang sama; PDH fosfatase, yang diaktifkan oleh Ca<sup>2+</sup> pada otot yang bekerja, menyalakannya kembali.</li>
        <li><b>Sitrat sintase</b> dihambat oleh NADH, suksinil-KoA, dan sitrat itu sendiri.</li>
        <li><b>Isositrat dehidrogenase</b> diaktifkan oleh ADP dan Ca<sup>2+</sup>, dihambat oleh ATP.</li>
        <li><b>α-Ketoglutarat dehidrogenase</b> dihambat oleh produknya, suksinil-KoA dan NADH, dan diaktifkan oleh Ca<sup>2+</sup>.</li>
      </ul>
      <p>Logikanya: rasio NADH/NAD<sup>+</sup> atau ATP/ADP yang tinggi berarti sel memiliki energi, dan siklus melambat; Ca<sup>2+</sup>, sinyal untuk kontraksi otot, mempercepatnya sebelum ATP sempat turun.</p>
      <p><b>Anaplerosis</b> (“pengisian”). Reaksi pengisian ulang terpenting adalah <b>piruvat karboksilase</b>: piruvat + CO<sub>2</sub> + ATP → oksaloasetat. Asetil-KoA mengaktifkannya, sehingga ketika gugus asetil menumpuk karena kekurangan oksaloasetat untuk bergabung, sel membuat lebih banyak oksaloasetat.</p>`,
    cam: CYC, lit: 'control', look: { ctl: 1 }, scene: 'cycle',
    fig: "Langkah-langkah yang diatur",
  },
  {
    kicker: '5.6', title: "Lemak menyuplai siklus", sub: "β-oksidasi, dua karbon setiap kali",
    body: `
      <p class="lede">Asam lemak adalah bahan bakar terkaya tubuh. Di mitokondrion, asam lemak dipotong menjadi asetil-KoA, dua karbon setiap kali, dan setiap putaran juga menghasilkan satu FADH<sub>2</sub> dan satu NADH.</p>
      <p>Asam lemak pertama-tama <b>diaktifkan</b> menjadi tioester KoA-nya di sitosol, dengan biaya dua ikatan fosfoanhidrida (ATP → AMP + PP<sub>i</sub>), dan dibawa ke matriks oleh pengangkut karnitin. Kemudian setiap putaran <b>β-oksidasi</b> terdiri dari empat langkah: oksidasi (FADH<sub>2</sub>), hidrasi, oksidasi kedua (NADH), dan tiolisis oleh KoA, yang memotong asetil-KoA dan menyisakan rantai yang lebih pendek dua karbon.</p>
      <p><b>Contoh soal: palmitat</b> (${M.PALM.n} karbon). ${M.rounds} putaran memotongnya menjadi ${M.rounds + 1} asetil-KoA (putaran terakhir menyisakan dua):</p>
      <table class="data">
        <tr><th></th><th>jumlah</th><th>ATP per unit</th><th>ATP</th></tr>
        <tr><td>FADH<sub>2</sub></td><td>${M.rounds}</td><td>${P.fadh2}</td><td>${M.rounds * P.fadh2}</td></tr>
        <tr><td>NADH</td><td>${M.rounds}</td><td>${P.nadh}</td><td>${M.rounds * P.nadh}</td></tr>
        <tr><td>asetil-KoA, melalui siklus</td><td>${M.rounds + 1}</td><td>${M.atpPerAcetyl}</td><td>${(M.rounds + 1) * M.atpPerAcetyl}</td></tr>
        <tr><td>aktivasi</td><td></td><td></td><td>−${M.ACTIVATION}</td></tr>
        <tr><th>total</th><td></td><td></td><th>${M.palmATP}</th></tr>
      </table>
      <p>Palmitat (massa molar 256 g/mol) menghasilkan ${M.palmATP} ATP; glukosa (180 g/mol) menghasilkan sekitar 32. Per gram, lemak menghasilkan sekitar ${f1((M.palmATP / 256) / (32 / 180))} kali lebih banyak ATP daripada gula, dan disimpan tanpa air.</p>`,
    cam: { target: [ST.beta, 0, 0], az: 0, el: 6, dist: 32 }, lit: 'acetylcoa', look: { ctl: 0 }, scene: 'beta',
    fig: "Palmitat, dipotong menjadi delapan",
  },
];

export const PLATES = {
  pyruvate: { text: "Piruvat, dari glikolisis. Karbon karboksilnya pergi sebagai CO₂; dua lainnya menjadi gugus asetil (merah).", facts: () => [['carbons', '3']] },
  coa: { text: "Koenzim A: pembawa panjang yang berujung pada tiol. Gugus asetil menumpang padanya sebagai tioester berenergi tinggi.", facts: () => [["dari vitamin", "pantotenat (B₅)"]] },
  complex: { text: "Kompleks piruvat dehidrogenase: E1, E2, dan E3, dengan lima kofaktor, meneruskan zat antara dari sisi ke sisi.", facts: () => [['ΔG°′', `${M.PDH.dG0} kJ/mol`]] },
  nad: { text: "NAD⁺ menerima dua elektron yang dilepas dari piruvat dan menjadi NADH.", facts: () => [] },
  co2: { text: "Karbon pertama dari pemecahan glukosa yang teroksidasi sepenuhnya.", facts: () => [] },
  stations: { text: "Delapan zat antara. Oksaloasetat, yang dipakai pada langkah 1, dibuat lagi pada langkah 8.", facts: () => M.CYCLE.map(s => [s[0], `${s[1]} C`]) },
  carbons: { text: "Rangka karbon yang berputar. Merah: dua karbon dari asetil-KoA putaran ini. Tinta: empat karbon oksaloasetat, dua di antaranya pergi sebagai CO₂.", facts: s => { const k = Math.min(Math.floor(M.cycAt(s.c)), 7); return [['now', M.CYCLE[k][0]], ["langkah berikutnya", M.CYCLE[k][2]]]; } },
  outputs: { text: "Per putaran: 2 CO₂ (langkah 3, 4), 3 NADH (langkah 3, 4, 8), 1 FADH₂ (langkah 6), 1 GTP (langkah 5).", facts: () => [['worth', `${M.atpPerAcetyl} ATP`]] },
  control: { text: "Tiga langkah yang jauh dari kesetimbangan di dalam siklus, masing-masing diatur oleh keadaan energi sel.", facts: () => M.CONTROL.map(k => [`step ${k + 1}`, M.CYCLE[k][2]]) },
  pair: { text: "Sitrat sintase (langkah 1) dan malat dehidrogenase (langkah 8). Penurunan besar yang pertama menarik yang kedua yang menanjak.", facts: () => [["tahap 1", `${M.CYCLE[0][3]} kJ/mol`], ["langkah 8", `+${M.CYCLE[7][3]} kJ/mol`]] },
  steps: { text: "Langkah-langkah lainnya, dengan perubahan energi bebas standarnya.", facts: () => [["jumlah kedelapan-nya", `${f1(M.sumDG0)} kJ/mol`]] },
  chain: { text: "Palmitoil-KoA, memendek dua karbon setiap putaran dari ujung KoA-nya.", facts: s => [["putaran selesai", `${M.palmDone(s.c)} of ${M.rounds}`], ["karbon tersisa", `${Math.max(M.PALM.n - 2 * M.palmDone(s.c), 0)}`]] },
  acetylcoa: { text: "Asetil-KoA yang terpotong, masing-masing akan berputar dalam siklus asam sitrat.", facts: () => [["dari palmitat", `${M.rounds + 1}`]] },
  carriers: { text: "Satu FADH₂ dan satu NADH per putaran, untuk rantai respirasi.", facts: () => [["per palmitat", `${M.rounds} each`], ["total ATP", `${M.palmATP}`]] },
};
