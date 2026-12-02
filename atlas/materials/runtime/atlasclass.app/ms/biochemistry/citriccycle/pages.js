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
    kicker: "Bab 5", title: "Kitar asid sitrik", sub: "dua karbon masuk, dua CO₂ keluar",
    body: `
      <p class="lede">Glikolisis meninggalkan kebanyakan tenaga glukosa dalam piruvat. Kitar asid sitrik, dalam matriks mitokondria, menyudahkan kerja itu: ia mengoksidakan kumpulan asetil dua karbon kepada dua CO<sub>2</sub> dan memuatkan elektron ke atas pembawa.</p>
      <p>Rajah ialah kitar itu. Kumpulan asetil (karbon merah) bercantum dengan <b>oksaloasetat</b> empat karbon untuk membentuk sitrat enam karbon. Lapan langkah kemudian, dua karbon telah keluar sebagai CO<sub>2</sub> dan oksaloasetat kembali, sedia untuk asetil seterusnya. Sepanjang jalan, kitar ini menghasilkan ${Y.nadh} NADH, ${Y.fadh2} FADH<sub>2</sub> dan ${Y.gtp} GTP.</p>
      <p>Ia dipanggil <b>kitar Krebs</b> sempena Hans Krebs, yang menyelesaikannya pada 1937, dan <b>kitar asid trikarboksilik (TCA)</b> sempena tiga kumpulan karboksil sitrat.</p>
      <p>Bab ini bermula daripada piruvat kepada asetil-CoA, mengelilingi lapan langkah, melalui akaun tenaga dan kawalan kitar itu, dan berakhir dengan lemak: bahan api lain yang menyuap kitar, dua karbon pada satu masa.</p>`,
    cam: CYC, lit: 'carbons', look: { ctl: 0 }, scene: 'cycle',
    fig: "Kitar, satu putaran",
  },
  {
    kicker: '5.1', title: "Daripada piruvat kepada asetil-CoA", sub: "kompleks piruvat dehidrogenase",
    body: `
      <p class="lede">Piruvat melintasi masuk ke dalam mitokondrion dan dioksidakan: kumpulan karboksilnya keluar sebagai CO<sub>2</sub>, dan dua karbon yang tinggal dilekatkan pada koenzim A.</p>
      <div class="eq">${tex(String.raw`\text{pyruvate} + \text{CoA-SH} + \mathrm{NAD^+} \rightarrow \text{acetyl-CoA} + \mathrm{CO_2} + \mathrm{NADH}, \quad \Delta G'^\circ = ${M.PDH.dG0}\ \text{kJ/mol}`)}</div>
      <p><b>Kompleks piruvat dehidrogenase</b> ialah tiga enzim, banyak salinan setiap satu, dihimpun menjadi satu zarah: E1 menyingkirkan CO<sub>2</sub>, E2 memindahkan kumpulan asetil kepada CoA, E3 menyerahkan elektron kepada NAD<sup>+</sup>. Perantaranya tidak pernah meninggalkan kompleks; lengan lipoil yang panjang dan fleksibel pada E2 mengayunkannya dari satu tapak aktif ke tapak aktif seterusnya.</p>
      <table class="data">
        <tr><th>kofaktor</th><th>daripada vitamin</th><th>digunakan oleh</th></tr>
        ${M.COFACTORS.map(([c, v, e]) => `<tr><td>${c}</td><td>${v || '—'}</td><td>${e}</td></tr>`).join('')}
      </table>
      <p>Kekurangan tiamina (vitamin B<sub>1</sub>) melumpuhkan langkah ini. Penyakit yang terhasil, <b>beriberi</b>, menyerang saraf dan jantung dahulu, kerana otak hampir sepenuhnya bergantung pada glukosa.</p>
      <p>Langkah ini tidak berbalik. Haiwan tidak boleh menukar asetil-CoA kembali kepada piruvat, jadi ia tidak boleh membuat glukosa daripada asid lemak, yang semua karbonnya tiba sebagai asetil-CoA.</p>`,
    cam: { target: [ST.pdh + 0.6, 0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'complex', look: { ctl: 0 }, scene: 'pdh',
    fig: "Piruvat kehilangan satu karbon",
  },
  {
    kicker: '5.2', title: "Lapan langkah", sub: "kondensasi, penyusunan semula, pengoksidaan, penjanaan semula",
    body: `
      <p class="lede">Kitar ini mempunyai pelan yang ringkas: bina asid enam karbon, tanggalkan dua karbon sebagai CO<sub>2</sub> dengan dua pengoksidaan, kemudian bina semula oksaloasetat daripada baki empat karbon dengan dua lagi.</p>
      <table class="data">
        <tr><th>langkah</th><th>enzim</th><th>hasil</th><th>membebaskan</th></tr>
        ${M.CYCLE.map((s, k) => `<tr><td>${k + 1}</td><td>${s[2]}</td><td>${M.CYCLE[(k + 1) % M.CYCLE.length][0]}</td><td>${/acetyl/.test(s[4]) ? '' : s[4]}</td></tr>`).join('')}
      </table>
      <ul>
        <li><b>Langkah 1</b> memeluwap asetil-CoA dengan oksaloasetat; hidrolisis tioester menjadikannya sangat menguntungkan.</li>
        <li><b>Langkah 2</b> memindahkan hidroksil ke karbon yang boleh dioksidakan.</li>
        <li><b>Langkah 3 dan 4</b> ialah <b>dekarboksilasi oksidatif</b>: setiap satu membebaskan CO<sub>2</sub> dan NADH. α-Ketoglutarat dehidrogenase berfungsi tepat seperti kompleks piruvat dehidrogenase, dengan kofaktor yang sama.</li>
        <li><b>Langkah 5</b> menggunakan tenaga tioester suksinil-CoA untuk menghasilkan GTP (atau ATP), fosforilasi aras substrat.</li>
        <li><b>Langkah 6 hingga 8</b> menukar suksinat kembali kepada oksaloasetat: satu pengoksidaan yang menghasilkan FADH<sub>2</sub>, satu penghidratan, dan satu pengoksidaan yang menghasilkan NADH. Suksinat dehidrogenase ialah satu-satunya enzim kitar yang terikat pada membran dalam; ia juga Kompleks II rantai respirasi.</li>
      </ul>`,
    cam: CYC, lit: 'outputs', look: { ctl: 0 }, scene: 'cycle',
    fig: "Mengelilingi lapan langkah",
  },
  {
    kicker: '5.3', title: "Apa yang dihasilkan satu putaran", sub: "dan ke mana karbon pergi",
    body: `
      <p class="lede">Kitar itu sendiri hampir tidak menghasilkan ATP. Hasilnya ialah elektron, dibawa oleh NADH dan FADH<sub>2</sub> ke rantai respirasi, yang mana ia bernilai sebahagian besar ATP yang dihasilkan sel.</p>
      <div class="eq">${tex(String.raw`\text{acetyl-CoA} + 3\,\mathrm{NAD^+} + \mathrm{FAD} + \mathrm{GDP} + \mathrm{P_i} + 2\,\mathrm{H_2O} \rightarrow 2\,\mathrm{CO_2} + \text{CoA} + 3\,\mathrm{NADH} + \mathrm{FADH_2} + \mathrm{GTP} + 3\,\mathrm{H^+}`)}</div>
      <p><b>Contoh penyelesaian.</b> Setiap NADH bernilai kira-kira ${P.nadh} ATP dalam fosforilasi oksidatif, setiap FADH<sub>2</sub> kira-kira ${P.fadh2} (Bab 6). Satu putaran bernilai ${Y.nadh} × ${P.nadh} + ${Y.fadh2} × ${P.fadh2} + ${Y.gtp} = ${M.atpPerAcetyl} ATP. Satu glukosa menghasilkan dua asetil-CoA, jadi kitar ini bernilai ${2 * M.atpPerAcetyl} ATP bagi setiap glukosa, berbanding 2 daripada glikolisis.</p>
      <p><b>Mengikuti karbon.</b> Dua karbon yang keluar sebagai CO<sub>2</sub> dalam langkah 3 dan 4 bukan dua karbon yang baru masuk. Dalam rajah, karbon asetil (merah) bertahan melalui putaran itu; CO<sub>2</sub> datang daripada karbon oksaloasetat (dakwat). Karbon asetil hilang hanya dalam putaran kemudian. Sepanjang banyak putaran, setiap karbon asetil-CoA dioksidakan, tetapi tiada satu putaran pun yang menghasilkan oksaloasetat daripada asetil-CoA.</p>
      <p>Oleh sebab kitar ini mengembalikan oksaloasetatnya, sedikit sahaja daripadanya boleh memproses sebarang jumlah asetil-CoA: ia bersifat <b>pemangkin</b>. Perantara yang disalirkan untuk biosintesis (α-ketoglutarat kepada glutamat, oksaloasetat kepada aspartat, suksinil-CoA kepada hem) mesti digantikan, halaman 5.5.</p>`,
    cam: CYC, lit: 'carbons', look: { ctl: 0 }, scene: 'cycle',
    fig: "Karbon asetil bertahan melalui putaran",
  },
  {
    kicker: '5.4', title: "Akaun tenaga kitar", sub: "satu langkah mendaki, ditarik oleh yang seterusnya",
    body: `
      <p class="lede">Kebanyakan langkah berjalan menuruni cerun, tetapi yang terakhir, malat kepada oksaloasetat, sangat mendaki dalam keadaan piawai. Kitar itu terus berputar juga.</p>
      <table class="data">
        <tr><th>langkah</th><th>enzim</th><th>Δ<i>G</i>′° (kJ/mol)</th></tr>
        ${M.CYCLE.map((s, k) => `<tr><td>${k + 1}</td><td>${s[2]}</td><td>${sgn(s[3])}</td></tr>`).join('')}
      </table>
      <p>Langkah 8, malat dehidrogenase, mempunyai Δ<i>G</i>′° = ${sgn(M.CYCLE[7][3])} kJ/mol. Dalam sel ia bergerak ke hadapan kerana sitrat sintase, langkah 1, menyingkirkan oksaloasetat secepat ia terbentuk, dengan Δ<i>G</i>′° = ${sgn(M.CYCLE[0][3])} kJ/mol. Kepekatan oksaloasetat dalam mitokondrion kekal di bawah satu mikromolar, yang menjadikan <i>RT</i> ln <i>Q</i> bagi langkah 8 besar dan negatif.</p>
      <p>Itulah peraturan am: langkah-langkah sesuatu laluan tidak perlu menguntungkan satu per satu, hanya Δ<i>G</i> sebenar setiap langkah dalam sel, dan itu boleh diatur dengan menarik hasil pergi.</p>
      <p>Bagi satu putaran, nilai Δ<i>G</i>′° berjumlah ${f1(M.sumDG0)} kJ/mol (dua langkah separa akonitase dikira bersama sebagai langkah 2). Pembebasan besar berlaku pada tiga langkah yang secara berkesan tidak berbalik, dan di situlah kitar dikawal.</p>`,
    cam: { target: [ST.dg, 0.6, 0], az: 0, el: 4, dist: 36 }, lit: 'pair', look: { ctl: 0 }, scene: 'dg',
    fig: "ΔG°′ bagi setiap langkah",
  },
  {
    kicker: '5.5', title: "Kawalan dan pengisian semula", sub: "langkah terkawal dan tindak balas anaplerotik",
    body: `
      <p class="lede">Kitar berjalan hanya sepantas rantai respirasi dapat menerima NADH-nya. Ia dikekang pada langkah tak berbaliknya, dan diisi semula apabila perantaranya diambil pergi.</p>
      <ul>
        <li><b>Piruvat dehidrogenase</b> (pintu masuk ke kitar) direncat oleh hasilnya, asetil-CoA dan NADH, dan oleh ATP. Ia juga dimatikan melalui fosforilasi oleh PDH kinase, yang diaktifkan oleh isyarat yang sama; PDH fosfatase, diaktifkan oleh Ca<sup>2+</sup> dalam otot yang bekerja, menghidupkannya semula.</li>
        <li><b>Sitrat sintase</b> direncat oleh NADH, suksinil-CoA dan sitrat itu sendiri.</li>
        <li><b>Isositrat dehidrogenase</b> diaktifkan oleh ADP dan Ca<sup>2+</sup>, direncat oleh ATP.</li>
        <li><b>α-Ketoglutarat dehidrogenase</b> direncat oleh hasilnya, suksinil-CoA dan NADH, dan diaktifkan oleh Ca<sup>2+</sup>.</li>
      </ul>
      <p>Logiknya: nisbah NADH/NAD<sup>+</sup> atau ATP/ADP yang tinggi bermakna sel mempunyai tenaga, dan kitar menjadi perlahan; Ca<sup>2+</sup>, isyarat untuk pengecutan otot, mempercepatkannya sebelum ATP sempat menurun.</p>
      <p><b>Anaplerosis</b> (“mengisi semula”). Tindak balas pengisian semula yang paling penting ialah <b>piruvat karboksilase</b>: piruvat + CO<sub>2</sub> + ATP → oksaloasetat. Asetil-CoA mengaktifkannya, jadi apabila kumpulan asetil bertimbun kerana kekurangan oksaloasetat untuk bercantum, sel menghasilkan lebih banyak oksaloasetat.</p>`,
    cam: CYC, lit: 'control', look: { ctl: 1 }, scene: 'cycle',
    fig: "Langkah terkawal",
  },
  {
    kicker: '5.6', title: "Lemak menyuap kitar", sub: "β-pengoksidaan, dua karbon pada satu masa",
    body: `
      <p class="lede">Asid lemak ialah bahan api terkaya badan. Dalam mitokondrion ia dipotong menjadi asetil-CoA, dua karbon pada satu masa, dan setiap pusingan juga menghasilkan satu FADH<sub>2</sub> dan satu NADH.</p>
      <p>Asid lemak mula-mula <b>diaktifkan</b> kepada tioester CoA-nya dalam sitosol, dengan kos dua ikatan fosfoanhidrida (ATP → AMP + PP<sub>i</sub>), dan dibawa masuk ke matriks oleh pengulang-alik karnitina. Kemudian setiap pusingan <b>β-pengoksidaan</b> mengambil empat langkah: satu pengoksidaan (FADH<sub>2</sub>), satu penghidratan, pengoksidaan kedua (NADH), dan tiolisis oleh CoA, yang memotong asetil-CoA dan meninggalkan rantai yang lebih pendek dua karbon.</p>
      <p><b>Contoh penyelesaian: palmitat</b> (${M.PALM.n} karbon). ${M.rounds} pusingan memotongnya menjadi ${M.rounds + 1} asetil-CoA (pusingan terakhir meninggalkan dua):</p>
      <table class="data">
        <tr><th></th><th>bilangan</th><th>ATP setiap satu</th><th>ATP</th></tr>
        <tr><td>FADH<sub>2</sub></td><td>${M.rounds}</td><td>${P.fadh2}</td><td>${M.rounds * P.fadh2}</td></tr>
        <tr><td>NADH</td><td>${M.rounds}</td><td>${P.nadh}</td><td>${M.rounds * P.nadh}</td></tr>
        <tr><td>asetil-CoA, melalui kitar</td><td>${M.rounds + 1}</td><td>${M.atpPerAcetyl}</td><td>${(M.rounds + 1) * M.atpPerAcetyl}</td></tr>
        <tr><td>pengaktifan</td><td></td><td></td><td>−${M.ACTIVATION}</td></tr>
        <tr><th>jumlah</th><td></td><td></td><th>${M.palmATP}</th></tr>
      </table>
      <p>Palmitat (jisim molar 256 g/mol) memberi ${M.palmATP} ATP; glukosa (180 g/mol) memberi kira-kira 32. Bagi setiap gram, lemak menghasilkan kira-kira ${f1((M.palmATP / 256) / (32 / 180))} kali ganda ATP berbanding gula, dan ia disimpan tanpa air.</p>`,
    cam: { target: [ST.beta, 0, 0], az: 0, el: 6, dist: 32 }, lit: 'acetylcoa', look: { ctl: 0 }, scene: 'beta',
    fig: "Palmitat, dipotong menjadi lapan",
  },
];

export const PLATES = {
  pyruvate: { text: "Piruvat, daripada glikolisis. Karbon karboksilnya keluar sebagai CO₂; dua yang lain menjadi kumpulan asetil (merah).", facts: () => [['carbons', '3']] },
  coa: { text: "Koenzim A: pembawa panjang yang berakhir dengan tiol. Kumpulan asetil menumpang padanya sebagai tioester bertenaga tinggi.", facts: () => [["daripada vitamin", "pantotenat (B₅)"]] },
  complex: { text: "Kompleks piruvat dehidrogenase: E1, E2 dan E3, dengan lima kofaktor, menyerahkan perantara dari tapak ke tapak.", facts: () => [['ΔG°′', `${M.PDH.dG0} kJ/mol`]] },
  nad: { text: "NAD⁺ mengambil dua elektron yang disingkirkan daripada piruvat dan menjadi NADH.", facts: () => [] },
  co2: { text: "Karbon pertama daripada pemecahan glukosa yang dioksidakan sepenuhnya.", facts: () => [] },
  stations: { text: "Lapan perantara. Oksaloasetat, yang digunakan dalam langkah 1, dihasilkan semula dalam langkah 8.", facts: () => M.CYCLE.map(s => [s[0], `${s[1]} C`]) },
  carbons: { text: "Rangka karbon mengelilingi kitar. Merah: dua karbon daripada asetil-CoA putaran ini. Dakwat: empat karbon oksaloasetat, dua daripadanya keluar sebagai CO₂.", facts: s => { const k = Math.min(Math.floor(M.cycAt(s.c)), 7); return [['now', M.CYCLE[k][0]], ["langkah seterusnya", M.CYCLE[k][2]]]; } },
  outputs: { text: "Setiap putaran: 2 CO₂ (langkah 3, 4), 3 NADH (langkah 3, 4, 8), 1 FADH₂ (langkah 6), 1 GTP (langkah 5).", facts: () => [['worth', `${M.atpPerAcetyl} ATP`]] },
  control: { text: "Tiga langkah yang jauh daripada keseimbangan dalam kitar, masing-masing dikawal oleh keadaan tenaga sel.", facts: () => M.CONTROL.map(k => [`step ${k + 1}`, M.CYCLE[k][2]]) },
  pair: { text: "Sitrat sintase (langkah 1) dan malat dehidrogenase (langkah 8). Penurunan besar yang pertama menarik yang kedua yang mendaki.", facts: () => [["langkah 1", `${M.CYCLE[0][3]} kJ/mol`], ["langkah 8", `+${M.CYCLE[7][3]} kJ/mol`]] },
  steps: { text: "Langkah-langkah lain, dengan perubahan tenaga bebas piawainya.", facts: () => [["jumlah kelapan-lapannya", `${f1(M.sumDG0)} kJ/mol`]] },
  chain: { text: "Palmitoil-CoA, memendek dua karbon setiap pusingan dari hujung CoA-nya.", facts: s => [["pusingan selesai", `${M.palmDone(s.c)} of ${M.rounds}`], ["karbon tinggal", `${Math.max(M.PALM.n - 2 * M.palmDone(s.c), 0)}`]] },
  acetylcoa: { text: "Asetil-CoA yang dipotong, masing-masing untuk mengelilingi kitar asid sitrik.", facts: () => [["daripada palmitat", `${M.rounds + 1}`]] },
  carriers: { text: "Satu FADH₂ dan satu NADH setiap pusingan, untuk rantai respirasi.", facts: () => [["bagi setiap palmitat", `${M.rounds} each`], ["jumlah ATP", `${M.palmATP}`]] },
};
