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
    kicker: "Bab 6", title: "Fosforilasi oksidatif", sub: "elektron ke oksigen, proton menyeberang, ATP terbentuk",
    body: `
      <p class="lede">Glikolisis dan siklus asam sitrat mengoksidasi glukosa sepenuhnya, tetapi hanya menghasilkan 4 ATP. Hampir seluruh sisa energinya ada pada elektron yang dimuat ke NADH dan FADH<sub>2</sub>. Fosforilasi oksidatif mengubah elektron-elektron itu menjadi ATP.</p>
      <p>Prosesnya berlangsung dalam dua bagian yang berpasangan, keduanya di membran dalam mitokondria. <b>Rantai respirasi</b> mengalirkan elektron dari NADH ke O<sub>2</sub> dan memakai energinya untuk memompa proton keluar dari matriks. <b>ATP sintase</b> membiarkan proton mengalir kembali dan memakai energinya untuk membuat ATP.</p>
      <p>Penghubung keduanya bukan zat antara kimia, melainkan gradien proton di seberang membran. Peter Mitchell mengusulkan gagasan <b>kemiosmotik</b> ini pada 1961, di tengah penolakan keras, dan memenangkan Hadiah Nobel 1978 untuknya.</p>
      <p>Bab ini mengikuti elektron menuruni tangga redoks, melewati rantai, masuk ke gradien, dan melalui turbin yang membuat ATP; lalu menjumlahkan ATP per glukosa dan menunjukkan apa yang dilakukan racun.</p>`,
    cam: CHN, lit: 'electrons', look: { block: 0 }, scene: 'chain',
    fig: "Rantai respirasi",
  },
  {
    kicker: '6.1', title: "Elektron jatuh menuruni bukit", sub: "potensial reduksi dan energi bebas",
    body: `
      <p class="lede">Setiap pembawa elektron punya <b>potensial reduksi standar</b> <i>E</i>°′: seberapa kuat ia menahan elektron. Elektron mengalir dengan sendirinya dari pembawa ber-<i>E</i>°′ lebih rendah ke yang ber-<i>E</i>°′ lebih tinggi, dan melepaskan energi bebas.</p>
      <div class="eq">${tex(String.raw`\Delta G'^\circ = -nF\,\Delta E'^\circ`)}</div>
      <p>Di sini <i>n</i> adalah jumlah elektron dan <i>F</i> = ${M.F} kJ/(V·mol), tetapan Faraday.</p>
      <table class="data">
        <tr><th>pasangan redoks</th><th><i>E</i>°′ (V)</th></tr>
        ${L.map(([cp, e]) => `<tr><td>${cp}</td><td>${v3(e)}</td></tr>`).join('')}
      </table>
      <p><b>Contoh soal.</b> Dua elektron dari NADH ke oksigen: Δ<i>E</i>°′ = ${v3(L[3][1])} − (${v3(L[0][1])}) = ${(L[3][1] - L[0][1]).toFixed(3)} V. Maka Δ<i>G</i>′° = −2 × ${M.F} × ${(L[3][1] - L[0][1]).toFixed(3)} = ${f1(M.dGtotal)} kJ/mol, lebih dari cukup untuk beberapa ATP pada sekitar 50 kJ/mol per ATP dalam sel.</p>
      <p>Rantai melepaskan energi ini bertahap, tidak sekaligus, sehingga bagian setiap langkah dapat ditangkap.</p>`,
    cam: { target: [ST.ladder + 0.4, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'pair', look: { block: 0 }, scene: 'ladder',
    fig: "Menuruni tangga",
  },
  {
    kicker: '6.2', title: "Rantai respirasi", sub: "empat kompleks dan dua pembawa bergerak",
    body: `
      <p class="lede">Rantai ini terdiri dari empat kompleks protein besar di membran dalam, dihubungkan oleh dua pembawa kecil yang bergerak: ubikuinon (Q) di dalam membran dan sitokrom <i>c</i> di sisi luarnya.</p>
      <table class="data">
        <tr><th>kompleks</th><th>fungsi</th><th>H<sup>+</sup> keluar per 2 e<sup>−</sup></th></tr>
        <tr><td>I, NADH dehidrogenase</td><td>NADH → Q</td><td>${M.COMPLEX[0][1]}</td></tr>
        <tr><td>II, suksinat dehidrogenase</td><td>suksinat → Q (melalui FADH<sub>2</sub>)</td><td>${M.COMPLEX[1][1]}</td></tr>
        <tr><td>III, sitokrom <i>bc</i><sub>1</sub></td><td>QH<sub>2</sub> → sit <i>c</i></td><td>${M.COMPLEX[2][1]}</td></tr>
        <tr><td>IV, sitokrom oksidase</td><td>sit <i>c</i> → O<sub>2</sub></td><td>${M.COMPLEX[3][1]}</td></tr>
      </table>
      <p>Elektron dari NADH melewati I, III, dan IV: ${M.COMPLEX[0][1]} + ${M.COMPLEX[2][1]} + ${M.COMPLEX[3][1]} = <b>${M.H_NADH} H<sup>+</sup></b> dipompa. Elektron dari suksinat masuk di Kompleks II, suksinat dehidrogenase milik siklus asam sitrat sendiri, dan melewati Kompleks I: <b>${M.H_SUCC} H<sup>+</sup></b>. Itulah sebabnya FADH<sub>2</sub> bernilai lebih kecil daripada NADH.</p>
      <p>Kompleks IV menyerahkan empat elektron kepada satu O<sub>2</sub>, membentuk dua H<sub>2</sub>O. Oksigen adalah akseptor elektron terakhir; tanpanya seluruh rantai berhenti, dan NADH tidak dapat lagi dioksidasi ulang di sini.</p>`,
    cam: CHN, lit: 'protons', look: { block: 0 }, scene: 'chain',
    fig: "Elektron lewat, proton keluar",
  },
  {
    kicker: '6.3', title: "Gaya gerak proton", sub: "baterai di seberang membran",
    body: `
      <p class="lede">Memompa proton keluar dari matriks membangun dua gradien sekaligus: gradien konsentrasi (matriks menjadi lebih basa) dan gradien listrik (bagian luar menjadi positif).</p>
      <div class="eq">${tex(String.raw`\Delta G = 2.303\,RT\,\Delta\mathrm{pH} + F\,\Delta\psi`)}</div>
      <p><b>Contoh soal.</b> Pada mitokondria yang sedang respirasi, ΔpH sekitar ${M.PMF.dpH} dan Δψ sekitar ${M.PMF.dpsi} V. Pada 37 °C bagian kimianya adalah 2.303 × ${M.RT.toFixed(3)} × ${M.PMF.dpH} = ${M.dGchem.toFixed(1)} kJ/mol dan bagian listriknya adalah ${M.F} × ${M.PMF.dpsi} = ${M.dGelec.toFixed(1)} kJ/mol. Setiap proton yang dipompa keluar menyimpan sekitar <b>${M.dGH.toFixed(0)} kJ/mol</b>, sebagian besar sebagai tegangan.</p>
      <p>Untuk satu NADH, ${M.H_NADH} proton menyimpan sekitar ${M.H_NADH} × ${M.dGH.toFixed(1)} = ${M.captured.toFixed(0)} kJ/mol dari ${Math.abs(M.dGtotal).toFixed(0)} yang dilepaskan oleh elektron.</p>
      <p>Membran dalam hampir tak tembus proton, sehingga gradien bertahan sampai proton kembali melalui ATP sintase. Δψ yang terukur berkisar dari sekitar 0.15 hingga 0.20 V; di seberang membran setebal sekitar 5 nm, itu berarti medan listrik beberapa ratus ribu volt per sentimeter.</p>`,
    cam: { target: [ST.pmf + 0.4, 0.2, 0], az: 0, el: 4, dist: 30 }, lit: 'pmfparts', look: { block: 0 }, scene: 'pmf',
    fig: "Muatan dan pH di seberang membran",
  },
  {
    kicker: '6.4', title: "ATP sintase", sub: "motor putar yang dijalankan terbalik",
    body: `
      <p class="lede">ATP sintase adalah sebuah turbin. Proton yang mengalir kembali ke matriks melalui bagian membrannya, F<sub>o</sub>, memutar cincin subunit c dan poros γ yang melekat padanya. Poros itu berputar di dalam F<sub>1</sub>, tempat ATP dibuat.</p>
      <p><b>Mekanisme perubahan pengikatan</b> (Paul Boyer). F<sub>1</sub> punya tiga subunit β katalitik. Poros γ yang asimetris memaksa masing-masing berada dalam bentuk berbeda pada setiap saat:</p>
      <ul>
        <li><b>longgar</b> (L): mengikat ADP dan P<sub>i</sub>;</li>
        <li><b>erat</b> (T): membuat ATP, yang di dalam situs hampir setimbang dengan ADP + P<sub>i</sub>;</li>
        <li><b>terbuka</b> (O): melepaskan ATP yang sudah jadi.</li>
      </ul>
      <p>Setiap putaran γ sebesar 120° memajukan setiap situs satu langkah, sehingga <b>${M.SYN.perTurn} ATP per putaran penuh</b>. Energinya tidak dipakai untuk membentuk ikatan, tetapi untuk melepaskan ATP yang terikat erat. Pada 1997 Noji dan rekan-rekannya merekatkan filamen aktin berpendar pada γ dan mengamatinya berputar di bawah mikroskop.</p>
      <p><b>Proton per ATP.</b> Cincin c mamalia punya ${M.SYN.c} subunit, sehingga satu putaran penuh memerlukan ${M.SYN.c} proton untuk ${M.SYN.perTurn} ATP: masing-masing ${(M.SYN.c / M.SYN.perTurn).toFixed(2)}. Membawa P<sub>i</sub> ke dalam matriks memerlukan satu lagi, jadi sekitar ${M.hPerATP.toFixed(1)}, biasanya dibulatkan menjadi <b>4</b>.</p>`,
    cam: { target: [ST.synthase, -0.6, 0], az: 0.35, el: 24, dist: 30 }, lit: 'rotor', look: { block: 0 }, scene: 'synthase',
    fig: "Turbin berputar",
  },
  {
    kicker: '6.5', title: "Jumlah ATP", sub: "berapa ATP yang dihasilkan satu glukosa",
    body: `
      <p class="lede">Pada sekitar 4 proton per ATP, NADH (${M.H_NADH} proton) bernilai ${M.PO.nadh} ATP dan FADH<sub>2</sub> (${M.H_SUCC}) bernilai ${M.PO.fadh2}. Inilah <b>rasio P/O</b>, yaitu ATP yang dibuat per pasang elektron ke oksigen.</p>
      <table class="data">
        <tr><th>sumber, per glukosa</th><th>ATP</th></tr>
        ${M.TALLY.map(r => `<tr><td>${r[0].replace('FADH₂', 'FADH<sub>2</sub>')}</td><td>${r[1] === r[2] ? r[1] : `${r[1]} or ${r[2]}`}</td></tr>`).join('')}
        <tr><th>total</th><th>${M.total(1)} atau ${M.total(2)}</th></tr>
      </table>
      <p>NADH yang dibuat oleh glikolisis berada di sitosol, dan membran dalam tidak punya pembawa untuknya. Elektronnya masuk melalui sebuah ulang-alik. <b>Ulang-alik malat–aspartat</b> (hati, jantung) menyerahkannya ke NAD<sup>+</sup> matriks, masing-masing bernilai ${M.PO.nadh} ATP. <b>Ulang-alik gliserol 3-fosfat</b> (otot rangka, otak) menyerahkannya ke FAD, lalu Q, yang bernilai hanya ${M.PO.fadh2}.</p>
      <p>Dari ${M.total(1)} itu, hanya 4 yang berasal dari fosforilasi tingkat substrat (2 di glikolisis, 2 GTP di siklus). Sisanya, ${M.total(1) - 4}, hampir 90%, dibuat oleh ATP sintase.</p>`,
    cam: { target: [ST.tally, -0.2, 0], az: 0, el: 3, dist: 34 }, lit: 'sources', look: { block: 0 }, scene: 'tally',
    fig: "ATP per glukosa",
  },
  {
    kicker: '6.6', title: "Racun dan pengurai kopling", sub: "menghalangi aliran, atau menghubung-singkatkannya",
    body: `
      <p class="lede">Karena rantai dan sintase berpasangan, menghalangi salah satunya menghentikan keduanya, dan memutus kopling membuat rantai berjalan tanpa membuat ATP.</p>
      <p><b>Inhibitor rantai</b> menghentikan aliran elektron pada satu kompleks. Semua yang ada di hulu tetap tereduksi, tidak ada yang dipompa, dan sintesis ATP berhenti:</p>
      <table class="data">
        <tr><th>menghalangi</th><th>inhibitor</th></tr>
        ${M.COMPLEX.map(([n, , inh]) => `<tr><td>${n}</td><td>${inh}</td></tr>`).join('')}
        <tr><td>ATP sintase (F<sub>o</sub>)</td><td>oligomisin</td></tr>
      </table>
      <p>Sianida mengikat besi pada heme <i>a</i><sub>3</sub> Kompleks IV, tempat oksigen seharusnya terikat, itulah sebabnya ia membunuh dalam hitungan menit. Oligomisin menghalangi kanal proton ATP sintase; tanpa jalan kembali bagi proton, gradien terus menumpuk sampai pompa tak sanggup mendorong melawannya, dan aliran elektron pun berhenti.</p>
      <p><b>Pengurai kopling</b> membiarkan proton kembali menyeberangi membran tanpa melewati ATP sintase. 2,4-Dinitrofenol (DNP), asam lemah yang larut dalam membran, membawanya menyeberang; zat ini dijual sebagai obat diet pada 1930-an, dan membunuh orang karena membuat mereka kepanasan. Lemak cokelat melakukan hal yang sama dengan sengaja: <b>UCP1</b> (termogenin) membuka kebocoran proton, dan energinya keluar sebagai panas, yang menjaga bayi baru lahir dan hewan berhibernasi tetap hangat.</p>`,
    cam: CHN, lit: 'poison', look: { block: 1 }, scene: 'chain',
    fig: "Sianida menghentikan rantai",
  },
];

export const PLATES = {
  rungs: { text: "Pembawa diurutkan menurut potensial reduksi standar. Elektron jatuh dari atas (E°′ rendah) ke bawah (E°′ tinggi).", facts: () => L.map(([cp, e]) => [cp, `${v3(e)} V`]) },
  pair: { text: "Dua elektron dari satu NADH, dilepaskan bertahap dalam perjalanan ke oksigen.", facts: () => [["NADH → O₂", `${f1(M.dGtotal)} kJ/mol`]] },
  membrane: { text: "Membran dalam mitokondria, berlipat menjadi krista pada mitokondria sebenarnya dan hampir tak tembus proton.", facts: () => [] },
  complexes: { text: "Kompleks I sampai IV. I, III, dan IV adalah pompa proton; II menyalurkan elektron suksinat ke Q.", facts: () => M.COMPLEX.map(([n, h]) => [n, `${h} H⁺`]) },
  carriers: { text: "Ubikuinon mengangkut elektron di dalam membran dari I dan II ke III; sitokrom c membawanya dari III ke IV di sisi luar.", facts: () => [] },
  electrons: { text: "Pasangan elektron dari satu NADH, berpindah dari pembawa ke pembawa.", facts: s => [['stage', ['NADH', "Kompleks I", 'Q', "Kompleks III", "sit c", "Kompleks IV", 'O₂'][Math.min(Math.round(Math.min(M.chainAt(s.c) / 4, 1) * 6), 6)]]] },
  protons: { text: "Proton yang dipompa setiap kompleks dari matriks ke ruang antarmembran saat pasangan elektron lewat.", facts: () => [["per NADH", `${M.H_NADH}`], ["per suksinat", `${M.H_SUCC}`]] },
  poison: { text: "Sianida menahan Kompleks IV. Elektron menunggu di sitokrom c, dan tak ada proton yang dipompa di mana pun.", facts: () => [] },
  gradient: { text: "Lebih banyak proton di luar daripada di dalam, dan bagian luar positif: keduanya mendorong proton kembali ke matriks.", facts: () => [['ΔpH', `${M.PMF.dpH}`], ["Δψ", `${M.PMF.dpsi} V`]] },
  pmfparts: { text: "Energi bebas untuk memindahkan satu proton kembali ke dalam, dipisah menjadi bagian konsentrasi dan bagian tegangan.", facts: () => [["bagian ΔpH", `${M.dGchem.toFixed(1)} kJ/mol`], ["bagian Δψ", `${M.dGelec.toFixed(1)} kJ/mol`], ['total', `${M.dGH.toFixed(1)} kJ/mol`]] },
  synmembrane: { text: "Membran dalam, dengan Fo, kanal proton, tertanam di dalamnya.", facts: () => [] },
  rotor: { text: "Cincin c dan poros γ berputar bersama. Tekukan γ mendorong setiap situs β ke bentuk berikutnya.", facts: () => [["subunit c", `${M.SYN.c}`], ["H⁺ per putaran", `${M.SYN.c}`]] },
  f1: { text: "Kepala F₁: tiga subunit α dan tiga subunit β. Pucat: terbuka; biru muda: longgar, memegang ADP + Pᵢ; biru tua: erat, membuat ATP.", facts: () => [["ATP per putaran", `${M.SYN.perTurn}`]] },
  hplus: { text: "Proton mengalir kembali menuruni gradiennya, masing-masing memutar cincin satu subunit c.", facts: () => [["per ATP", `about ${M.hPerATP.toFixed(1)}`]] },
  atp: { text: "ATP dilepaskan dari situs terbuka.", facts: () => [] },
  sources: { text: "Setiap ATP dari satu glukosa, menurut sumbernya, dengan ulang-alik malat–aspartat.", facts: () => [['total', `${M.total(1)} (${M.total(2)} dengan ulang-alik gliserol 3-fosfat)`]] },
};
