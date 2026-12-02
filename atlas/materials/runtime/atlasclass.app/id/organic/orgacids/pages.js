// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const P = M.PKA, N = M.NAME;
const m = x => (x < 0 ? '−' : '') + Math.abs(x);
const ratio = (a, b) => { const x = 10 ** (P[a] - P[b]), e = 10 ** (Math.floor(Math.log10(x)) - 1); return (Math.round(x / e) * e).toLocaleString('en-US'); };   // two significant figures

export const PAGES = [
  {
    kicker: "Bab 2", title: "Asam dan basa", sub: "ke mana proton berpindah, dan mengapa",
    body: `
      <p class="lede">Sebagian besar reaksi organik dimulai dengan proton yang berpindah atau sepasang elektron yang menjangkau sebuah atom. Kimia asam–basa adalah kasus paling sederhana dari keduanya, dan tempat belajar memprediksi ke arah mana reaksi berjalan.</p>
      <p>Gambar memperlihatkan asam asetat menyerahkan protonnya kepada hidroksida. Dua panah lengkung sudah menjelaskan semuanya: pasangan elektron bebas basa mengambil H, dan elektron ikatan O–H tetap berada pada oksigen asam sebagai muatan negatif.</p>
      <p>Bab ini membahas asam dan basa Brønsted dengan panah lengkung, skala p<i>K</i><sub>a</sub> dan cara membaca kesetimbangan darinya, empat hal yang membuat asam menjadi kuat (atom, resonansi, induksi, dan orbital), serta asam dan basa Lewis.</p>`,
    cam: { target: [ST.transfer - 3.5, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'arrows', look: {}, scene: 'transfer',
    fig: "Proton diserahkan dari asam ke basa",
  },
  {
    kicker: '2.1', title: "Asam Brønsted dan panah lengkung", sub: "pemberi, penerima, dan pasangan elektron yang berpindah",
    body: `
      <p class="lede">Asam Brønsted melepaskan proton, H<sup>+</sup>; basa Brønsted mengambilnya, dengan pasangan elektron bebas.</p>
      <div class="eq">${tex(String.raw`\mathrm{CH_3COOH + OH^- \rightleftharpoons CH_3COO^- + H_2O}`)}</div>
      <p>Asam menjadi <b>basa konjugatnya</b> (asetat), dan basa menjadi <b>asam konjugatnya</b> (air). Setiap perpindahan proton digambar dengan dua panah lengkung:</p>
      <ol>
        <li>dari pasangan elektron bebas pada basa ke H yang diambil;</li>
        <li>dari ikatan H–A ke A, yang mempertahankan kedua elektron.</li>
      </ol>
      <p>Pangkal panah selalu berada pada elektron, pasangan elektron bebas atau ikatan, tidak pernah pada atom atau proton. Kepala panah menunjuk ke mana pasangan itu pergi. Hitung muatan setelahnya: oksigen yang mempertahankan pasangan itu kini memiliki tiga pasangan elektron bebas dan satu ikatan, muatan formal −1.</p>
      <p>Molekul organik bersifat asam dan basa di banyak tempat. Oksigen karbonil, ikatan π alkena, bahkan C–H di samping karbonil dapat mengambil atau melepas proton dalam kondisi yang tepat. Panah-panahnya bekerja dengan cara yang sama setiap kali.</p>`,
    cam: { target: [ST.transfer - 3.5, 0, 0], az: 0, el: 8, dist: 27 }, lit: 'base', look: {}, scene: 'transfer',
    fig: "Asam asetat dan hidroksida",
  },
  {
    kicker: '2.2', title: "pKa dan arah kesetimbangan", sub: "menurun ke arah asam yang lebih lemah",
    body: `
      <p class="lede">Makin kuat suatu asam, makin banyak ia melepas protonnya dan makin rendah p<i>K</i><sub>a</sub>-nya:</p>
      <div class="eq">${tex(String.raw`K_a = \frac{[\mathrm{H_3O^+}][\mathrm{A^-}]}{[\mathrm{HA}]}, \qquad \mathrm{p}K_a = -\log K_a`)}</div>
      <p>Satu satuan p<i>K</i><sub>a</sub> adalah faktor sepuluh. Asam asetat (${P.acetic}) sekitar 10<sup>${Math.round(P.ethanol - P.acetic)}</sup> kali lebih kuat daripada etanol (${P.ethanol}); tangga pada gambar berjalan dari HCl (${m(P.HCl)}) sampai metana (sekitar ${P.CH4}).</p>
      <p>Setiap reaksi asam–basa memiliki asam di setiap sisi. Kesetimbangan condong ke sisi dengan <b>asam yang lebih lemah</b> (p<i>K</i><sub>a</sub> lebih tinggi), dan</p>
      <div class="eq">${tex(String.raw`K_{eq} = 10^{\,\mathrm{p}K_a(\text{right}) - \mathrm{p}K_a(\text{left})}`)}</div>
      <p>Untuk asam asetat dengan hidroksida: ${tex.inline(String.raw`K = 10^{${P.water} - ${P.acetic}} = 10^{${M.logK('acetic', 'water').toFixed(2)}}`)}, pada dasarnya tuntas. Ion amida (NH<sub>2</sub><sup>−</sup>, dari NH<sub>3</sub>, ${P.NH3}) dapat mengambil proton etuna (${P.ethyne}); hidroksida tidak bisa, karena air (${P.water}) adalah asam yang lebih kuat daripada etuna.</p>
      <p>Aturan yang sama menyatakan bahwa basa yang lebih kuat berada di sisi dengan asam yang lebih kuat: basa konjugat dari asam lemah adalah basa kuat.</p>`,
    cam: { target: [ST.scale + 1.5, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'pair', look: {}, scene: 'scale',
    fig: "Tangga pKa",
  },
  {
    kicker: '2.3', title: "Atom yang menampung muatan", sub: "keelektronegatifan sepanjang periode, ukuran menuruni golongan",
    body: `
      <p class="lede">Untuk menilai suatu asam, lihat basa konjugatnya: makin stabil A<sup>−</sup>, makin kuat HA. Hal pertama yang dilihat adalah atom yang membawa muatan negatif.</p>
      <p><b>Sepanjang periode</b>, keelektronegatifan yang menentukan. Atom yang lebih elektronegatif menahan muatan negatif lebih baik:</p>
      <table class="data"><tr><th></th>${M.ROW.map(r => `<th>${N[r.k]}</th>`).join('')}</tr><tr><td>p<i>K</i><sub>a</sub></td>${M.ROW.map(r => `<td>${m(P[r.k])}</td>`).join('')}</tr><tr><td>EN atom</td>${M.ROW.map(r => `<td>${r.EN}</td>`).join('')}</tr></table>
      <p><b>Menuruni golongan</b>, ukuran yang menentukan, dan ia mengalahkan keelektronegatifan. Ion yang lebih besar menyebarkan muatannya ke volume yang lebih besar:</p>
      <table class="data"><tr><th></th>${M.GROUP.map(r => `<th>${N[r.k]}</th>`).join('')}</tr><tr><td>p<i>K</i><sub>a</sub></td>${M.GROUP.map(r => `<td>${m(P[r.k])}</td>`).join('')}</tr><tr><td>jari-jari A<sup>−</sup> (pm)</td>${M.GROUP.map(r => `<td>${r.r}</td>`).join('')}</tr></table>
      <p>Fluorin adalah atom paling elektronegatif, namun HF (${P.HF}) adalah yang paling lemah di antara hidrogen halida: F<sup>−</sup> kecil dan muatannya terkonsentrasi. Hal yang sama berlaku untuk O dan S: tiol (RSH, p<i>K</i><sub>a</sub> mendekati 10) adalah asam yang lebih kuat daripada alkohol.</p>
      <p>Singkatan untuk keempat faktor, menurut urutan kepentingan: <b>A</b>tom, <b>R</b>esonansi, <b>I</b>nduksi, <b>O</b>rbital (ARIO).</p>`,
    cam: { target: [ST.ario + 0.3, 1.6, 0], az: 0, el: 4, dist: 36 }, lit: 'this', look: {}, scene: 'ario',
    fig: "pKa sepanjang periode 2 dan menuruni golongan 17",
  },
  {
    kicker: '2.4', title: "Resonansi", sub: "muatan yang dibagi adalah muatan yang diringankan",
    body: `
      <p class="lede">Etanol, fenol, dan asam asetat semuanya melepas proton dari O–H. p<i>K</i><sub>a</sub> mereka adalah ${P.ethanol}, ${P.phenol}, dan ${P.acetic}: rentang lebih dari ${Math.floor(P.ethanol - P.acetic)} pangkat sepuluh, hanya dari resonansi.</p>
      <ul>
        <li><b>Etoksida</b>, CH<sub>3</sub>CH<sub>2</sub>O<sup>−</sup>: tidak ada sistem π di samping oksigen. Muatan tetap pada satu atom.</li>
        <li><b>Fenoksida</b>, C<sub>6</sub>H<sub>5</sub>O<sup>−</sup>: pasangan elektron bebas oksigen mendorong ke dalam cincin. Resonansi menempatkan muatan pada oksigen dan pada dua karbon orto serta karbon para.</li>
        <li><b>Asetat</b>: muatan dibagi sama rata oleh dua oksigen (1.3). Oksigen menahan muatan negatif lebih baik daripada karbon, sehingga pembagian ini lebih bernilai daripada pembagian pada fenoksida.</li>
      </ul>
      <p>Makin banyak atom yang berbagi muatan, dan makin elektronegatif atom-atom itu, makin stabil basanya dan makin kuat asamnya. Asam asetat sekitar ${ratio('phenol', 'acetic')} kali lebih kuat daripada fenol, dan fenol sekitar ${ratio('ethanol', 'phenol')} kali lebih kuat daripada etanol.</p>
      <p>Resonansi adalah alasan asam karboksilat menjadi asam dalam kimia organik, dan alasan C–H di samping karbonil (p<i>K</i><sub>a</sub> sekitar ${P.acetone} pada aseton) bersifat asam sama sekali: basa konjugatnya menempatkan muatan pada oksigen (bab 11).</p>`,
    cam: { target: [ST.reso, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'q2', look: {}, scene: 'reso',
    fig: "Etoksida, fenoksida, dan asetat",
  },
  {
    kicker: '2.5', title: "Induksi dan orbital", sub: "tarikan melalui ikatan; sifat s",
    body: `
      <p class="lede">Atom elektronegatif di dekatnya menarik rapatan elektron melalui ikatan σ ke arahnya. Tarikan itu, <b>induksi</b>, menyebarkan muatan negatif basa konjugat sedikit lebih jauh.</p>
      <table class="data"><tr><th>asam</th><th>p<i>K</i><sub>a</sub></th></tr>${M.INDUCT.map(I => `<tr><td>${N[I.k]}</td><td>${P[I.k]}</td></tr>`).join('')}</table>
      <p>Setiap klorin membuat asam lebih kuat: asam trikloroasetat sekitar ${ratio('acetic', 'cl3acetic')} kali lebih kuat daripada asam asetat. Induksi cepat melemah dengan jarak; klorin yang berjarak tiga atau empat karbon nyaris tidak berpengaruh.</p>
      <p><b>Orbital.</b> Ketika muatan berada pada karbon, yang penting adalah orbital yang menampung pasangan elektron bebas. Orbital sp adalah 50% s, tertahan lebih dekat ke inti daripada sp² (33%) atau sp³ (25%):</p>
      <table class="data"><tr><th>asam</th><th>orbital anion</th><th>p<i>K</i><sub>a</sub></th></tr>${M.ORBITAL.map(o => `<tr><td>${N[o.k]}</td><td>${o.hyb} (${o.s}% s)</td><td>sekitar ${P[o.k]}</td></tr>`).join('')}</table>
      <p>Itulah sebabnya H pada alkuna terminal dapat dilepas oleh ion amida, NH<sub>2</sub><sup>−</sup>, sedangkan H pada alkena tidak (bab 6).</p>`,
    cam: { target: [ST.induct, -0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'pull', look: {}, scene: 'induct',
    fig: "Klorin yang menarik asam asetat",
  },
  {
    kicker: '2.6', title: "Asam dan basa Lewis", sub: "pasangan elektron, tanpa proton sama sekali",
    body: `
      <p class="lede"><b>Basa Lewis</b> mendonorkan sepasang elektron; <b>asam Lewis</b> menerimanya. Setiap basa Brønsted adalah basa Lewis, dan H<sup>+</sup> hanyalah salah satu asam Lewis di antara banyak lainnya.</p>
      <p>Boron trifluorida, BF<sub>3</sub>, hanya memiliki enam elektron valensi pada boron dan orbital p yang kosong. Pasangan elektron bebas amonia mengisinya, membentuk ikatan B–N: boron berubah dari segitiga planar menjadi tetrahedral, dengan muatan formal B −1 dan N +1.</p>
      <p>Asam Lewis yang muncul berulang kali:</p>
      <ul>
        <li>BF<sub>3</sub>, AlCl<sub>3</sub>, dan FeBr<sub>3</sub>, yang mengaktifkan halogen dan asil klorida untuk substitusi aromatik (bab 8);</li>
        <li>ion logam seperti Mg<sup>2+</sup> dalam pereaksi Grignard dan Li<sup>+</sup>, yang berkoordinasi dengan oksigen karbonil;</li>
        <li><b>karbokation</b>, karbon dengan tiga ikatan dan orbital p yang kosong (bab 5 dan 6).</li>
      </ul>
      <p>Dalam bahasa mekanisme, basa Lewis adalah <b>nukleofil</b> (“pencinta inti”, kaya elektron) dan asam Lewis adalah <b>elektrofil</b> (miskin elektron). Hampir setiap reaksi polar dalam buku ini adalah satu nukleofil menyerang satu elektrofil, digambar dengan panah lengkung dari pasangan elektron nukleofil ke elektrofil.</p>`,
    cam: { target: [ST.lewis, 0.4, 0], az: 0, el: 8, dist: 20 }, lit: 'lp', look: {}, scene: 'lewis',
    fig: "BF₃ menerima pasangan elektron bebas amonia",
  },
];

export const PLATES = {
  acid: { text: "Asam asetat, CH₃COOH. Hidrogen O–H-nya yang bersifat asam: basa konjugatnya, asetat, membagi muatannya di antara dua oksigen.", facts: () => [['pKa', `${P.acetic}`]] },
  base: { text: "Hidroksida, HO⁻: pasangan elektron bebas pada oksigen bermuatan negatif, menjangkau proton.", facts: () => [["asam konjugatnya", `air, pKa ${P.water}`]] },
  charge: { text: "Muatan negatif, pada hidroksida sebelum perpindahan dan pada oksigen asetat sesudahnya.", facts: s => [['on', M.xferU(M.tOf(s, 'transfer')).hop > 0.5 ? "O asetat" : "O hidroksida"]] },
  arrows: { text: "Panah 1: dari pasangan elektron bebas hidroksida ke H. Panah 2: dari ikatan O–H ke oksigen asam, yang mempertahankan pasangan itu.", facts: () => [['arrows', '2'], ["ikatan terbentuk", "O–H dalam air"], ["ikatan terputus", "O–H dalam asam"]] },
  ladder: { text: "Asam menurut pKa. Makin rendah makin kuat. Basa konjugatnya berlawanan: basa dari asam yang tinggi pada tangga adalah basa kuat.", facts: () => M.LADDER.map(k => [N[k], m(P[k])]) },
  pair: { text: "Asam di setiap sisi persamaan. Panah menunjuk dari asam yang lebih kuat ke yang lebih lemah: arah kesetimbangan.", facts: s => { const p = M.pairNow(M.tOf(s, 'scale')); return [["asam kiri", `${N[p.left]}, ${m(P[p.left])}`], ["asam kanan", `${N[p.right]}, ${m(P[p.right])}`], ["log K", m(+M.logK(p.left, p.right).toFixed(2))]]; } },
  bars: { text: "pKa hidrida sederhana sepanjang periode 2 (C, N, O, F) dan menuruni golongan 17 (F, Cl, Br, I).", facts: () => M.ARIO.map(a => [N[a.k], m(P[a.k])]) },
  this: { text: "Asam yang menyala, dan basa konjugatnya digambar sesuai ukuran. Menuruni golongan 17 anion membesar, muatannya menyebar, dan asamnya menguat.", facts: s => { const a = M.arioNow(M.tOf(s, 'ario')); return [['acid', N[a.k]], ["basa konjugasi", a.base], ['pKa', m(P[a.k])]]; } },
  ethoxide: { text: "Etoksida: muatan pada satu oksigen, tanpa tempat untuk pergi.", facts: () => [["pKa etanol", `${P.ethanol}`]] },
  phenoxide: { text: "Fenoksida: muatan menyebar dari oksigen ke karbon orto dan para pada cincin.", facts: () => [["pKa fenol", `${P.phenol}`]] },
  acetate: { text: "Asetat: muatan dibagi sama rata oleh dua oksigen.", facts: () => [["pKa asam asetat", `${P.acetic}`]] },
  q0: { text: "Muatan etoksida, seluruhnya pada oksigen.", facts: () => [["atom yang berbagi muatan", '1']] },
  q1: { text: "Muatan fenoksida: oksigen dan tiga karbon cincin (orto, orto, para) dalam struktur resonansi.", facts: () => [["atom yang berbagi muatan", '4']] },
  q2: { text: "Muatan asetat: setengah pada setiap oksigen.", facts: () => [["atom yang berbagi muatan", "2, kedua O"]] },
  chloro: { text: "Asam asetat dengan 0 sampai 3 klorin pada karbon di samping gugus karboksil.", facts: s => { const I = M.indNow(M.tOf(s, 'induct')); return [['acid', N[I.k]], ['pKa', `${P[I.k]}`]]; } },
  pull: { text: "Setiap ikatan C–Cl terpolarisasi ke arah klorin. Tarikan itu merambat sepanjang ikatan σ dan menarik rapatan dari karboksilat, menenangkan muatannya.", facts: s => [['chlorines', `${M.indNow(M.tOf(s, 'induct')).n}`]] },
  pka: { text: "pKa dengan 0, 1, 2, dan 3 klorin.", facts: () => M.INDUCT.map(I => [N[I.k], `${P[I.k]}`]) },
  adduct: { text: "Boron trifluorida dan amonia, sebelum dan sesudah ikatan B–N terbentuk. Boron berubah dari planar menjadi tetrahedral.", facts: () => [["B sebelum", "6 elektron valensi, sp²"], ["B sesudah", "sp³, muatan formal −1"], ["N sesudah", "empat ikatan, muatan formal +1"]] },
  lp: { text: "Pasangan elektron bebas nitrogen, elektron basa Lewis. Panah lengkung membawanya ke orbital p boron yang kosong.", facts: () => [['donor', "N (basa Lewis, nukleofil)"], ['acceptor', "B (asam Lewis, elektrofil)"]] },
};
