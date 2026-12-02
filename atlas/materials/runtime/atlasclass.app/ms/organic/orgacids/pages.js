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
    kicker: "Bab 2", title: "Asid dan bes", sub: "ke mana proton pergi, dan mengapa",
    body: `
      <p class="lede">Kebanyakan tindak balas organik bermula dengan proton berpindah atau sepasang elektron mencapai sesuatu atom. Kimia asid–bes ialah kes paling ringkas bagi kedua-duanya, dan tempat untuk belajar meramalkan arah sesuatu tindak balas.</p>
      <p>Rajah menunjukkan asid asetik menyerahkan protonnya kepada hidroksida. Dua anak panah melengkung menyatakan segalanya: pasangan elektron tunggal bes mengambil H, dan elektron ikatan O–H kekal pada oksigen asid sebagai cas negatif.</p>
      <p>Bab ini merangkumi asid dan bes Brønsted dengan anak panah melengkung, skala p<i>K</i><sub>a</sub> dan cara membaca keseimbangan daripadanya, empat perkara yang menjadikan asid kuat (atom, resonans, aruhan dan orbital), serta asid dan bes Lewis.</p>`,
    cam: { target: [ST.transfer - 3.5, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'arrows', look: {}, scene: 'transfer',
    fig: "Proton diserahkan daripada asid kepada bes",
  },
  {
    kicker: '2.1', title: "Asid Brønsted dan anak panah melengkung", sub: "penderma, penerima, dan pasangan yang berpindah",
    body: `
      <p class="lede">Asid Brønsted melepaskan proton, H<sup>+</sup>; bes Brønsted mengambil satu, dengan pasangan elektron tunggal.</p>
      <div class="eq">${tex(String.raw`\mathrm{CH_3COOH + OH^- \rightleftharpoons CH_3COO^- + H_2O}`)}</div>
      <p>Asid menjadi <b>bes konjugat</b>nya (asetat), dan bes menjadi <b>asid konjugat</b>nya (air). Setiap pemindahan proton dilukis dengan dua anak panah melengkung:</p>
      <ol>
        <li>daripada pasangan elektron tunggal pada bes kepada H yang diambil;</li>
        <li>daripada ikatan H–A kepada A, yang mengekalkan kedua-dua elektron.</li>
      </ol>
      <p>Pangkal anak panah sentiasa pada elektron, pasangan elektron tunggal atau ikatan, tidak pernah pada atom atau proton. Kepala menunjuk ke mana pasangan itu pergi. Kira cas selepas itu: oksigen yang mengekalkan pasangan kini mempunyai tiga pasangan elektron tunggal dan satu ikatan, cas formal −1.</p>
      <p>Molekul organik ialah asid dan bes pada banyak tapak. Oksigen karbonil, ikatan π alkena, malah C–H di sebelah karbonil boleh mengambil atau memberi proton dalam keadaan yang sesuai. Anak panah berfungsi dengan cara yang sama setiap kali.</p>`,
    cam: { target: [ST.transfer - 3.5, 0, 0], az: 0, el: 8, dist: 27 }, lit: 'base', look: {}, scene: 'transfer',
    fig: "Asid asetik dan hidroksida",
  },
  {
    kicker: '2.2', title: "pKa dan arah keseimbangan", sub: "menurun ke arah asid yang lebih lemah",
    body: `
      <p class="lede">Semakin kuat asid, semakin banyak ia melepaskan protonnya dan semakin rendah p<i>K</i><sub>a</sub>nya:</p>
      <div class="eq">${tex(String.raw`K_a = \frac{[\mathrm{H_3O^+}][\mathrm{A^-}]}{[\mathrm{HA}]}, \qquad \mathrm{p}K_a = -\log K_a`)}</div>
      <p>Satu unit p<i>K</i><sub>a</sub> ialah faktor sepuluh. Asid asetik (${P.acetic}) kira-kira 10<sup>${Math.round(P.ethanol - P.acetic)}</sup> kali lebih kuat daripada etanol (${P.ethanol}); tangga dalam rajah bermula daripada HCl (${m(P.HCl)}) hingga metana (kira-kira ${P.CH4}).</p>
      <p>Setiap tindak balas asid–bes mempunyai asid pada setiap sisi. Keseimbangan memihak kepada sisi dengan <b>asid yang lebih lemah</b> (p<i>K</i><sub>a</sub> lebih tinggi), dan</p>
      <div class="eq">${tex(String.raw`K_{eq} = 10^{\,\mathrm{p}K_a(\text{right}) - \mathrm{p}K_a(\text{left})}`)}</div>
      <p>Bagi asid asetik dengan hidroksida: ${tex.inline(String.raw`K = 10^{${P.water} - ${P.acetic}} = 10^{${M.logK('acetic', 'water').toFixed(2)}}`)}, pada dasarnya lengkap. Ion amida (NH<sub>2</sub><sup>−</sup>, daripada NH<sub>3</sub>, ${P.NH3}) boleh mengambil proton etuna (${P.ethyne}); hidroksida tidak boleh, kerana air (${P.water}) ialah asid yang lebih kuat daripada etuna.</p>
      <p>Petua yang sama menyatakan bes yang lebih kuat berada di sisi dengan asid yang lebih kuat: bes konjugat bagi asid lemah ialah bes yang kuat.</p>`,
    cam: { target: [ST.scale + 1.5, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'pair', look: {}, scene: 'scale',
    fig: "Tangga pKa",
  },
  {
    kicker: '2.3', title: "Atom yang memegang cas", sub: "keelektronegatifan merentasi, saiz menuruni",
    body: `
      <p class="lede">Untuk menilai asid, lihat bes konjugatnya: semakin stabil A<sup>−</sup>, semakin kuat HA. Perkara pertama yang dilihat ialah atom yang membawa cas negatif.</p>
      <p><b>Merentasi satu baris</b>, keelektronegatifan menentukan. Atom yang lebih elektronegatif memegang cas negatif dengan lebih baik:</p>
      <table class="data"><tr><th></th>${M.ROW.map(r => `<th>${N[r.k]}</th>`).join('')}</tr><tr><td>p<i>K</i><sub>a</sub></td>${M.ROW.map(r => `<td>${m(P[r.k])}</td>`).join('')}</tr><tr><td>KE atom</td>${M.ROW.map(r => `<td>${r.EN}</td>`).join('')}</tr></table>
      <p><b>Menuruni satu kumpulan</b>, saiz menentukan, dan ia mengatasi keelektronegatifan. Ion yang lebih besar menyebarkan casnya pada isi padu yang lebih besar:</p>
      <table class="data"><tr><th></th>${M.GROUP.map(r => `<th>${N[r.k]}</th>`).join('')}</tr><tr><td>p<i>K</i><sub>a</sub></td>${M.GROUP.map(r => `<td>${m(P[r.k])}</td>`).join('')}</tr><tr><td>jejari A<sup>−</sup> (pm)</td>${M.GROUP.map(r => `<td>${r.r}</td>`).join('')}</tr></table>
      <p>Fluorin ialah atom paling elektronegatif, namun HF (${P.HF}) ialah yang paling lemah antara hidrogen halida: F<sup>−</sup> kecil dan casnya tertumpu. Perkara yang sama berlaku bagi O dan S: tiol (RSH, p<i>K</i><sub>a</sub> hampir 10) ialah asid yang lebih kuat daripada alkohol.</p>
      <p>Singkatan bagi empat faktor, mengikut kepentingan: <b>A</b>tom, <b>R</b>esonans, <b>I</b>ndukasi (aruhan), <b>O</b>rbital (ARIO).</p>`,
    cam: { target: [ST.ario + 0.3, 1.6, 0], az: 0, el: 4, dist: 36 }, lit: 'this', look: {}, scene: 'ario',
    fig: "pKa merentasi baris 2 dan menuruni kumpulan 17",
  },
  {
    kicker: '2.4', title: "Resonans", sub: "cas yang dikongsi ialah cas yang dilegakan",
    body: `
      <p class="lede">Etanol, fenol dan asid asetik semuanya kehilangan proton daripada O–H. Nilai p<i>K</i><sub>a</sub> mereka ialah ${P.ethanol}, ${P.phenol} dan ${P.acetic}: julat lebih daripada ${Math.floor(P.ethanol - P.acetic)} kuasa sepuluh, daripada resonans sahaja.</p>
      <ul>
        <li><b>Etoksida</b>, CH<sub>3</sub>CH<sub>2</sub>O<sup>−</sup>: tiada sistem π di sebelah oksigen. Cas kekal pada satu atom.</li>
        <li><b>Fenoksida</b>, C<sub>6</sub>H<sub>5</sub>O<sup>−</sup>: pasangan elektron tunggal oksigen menolak masuk ke dalam gelang. Resonans meletakkan cas pada oksigen dan pada dua karbon orto serta karbon para.</li>
        <li><b>Asetat</b>: cas dikongsi sama rata oleh dua oksigen (1.3). Oksigen memegang cas negatif lebih baik daripada karbon, jadi perkongsian ini lebih bernilai daripada perkongsian fenoksida.</li>
      </ul>
      <p>Semakin banyak atom berkongsi cas, dan semakin elektronegatif atom itu, semakin stabil bes dan semakin kuat asid. Asid asetik kira-kira ${ratio('phenol', 'acetic')} kali lebih kuat daripada fenol, dan fenol kira-kira ${ratio('ethanol', 'phenol')} kali lebih kuat daripada etanol.</p>
      <p>Resonans ialah sebab asid karboksilik menjadi asid dalam kimia organik, dan sebab C–H di sebelah karbonil (p<i>K</i><sub>a</sub> kira-kira ${P.acetone} dalam aseton) berasid: bes konjugatnya meletakkan cas pada oksigen (bab 11).</p>`,
    cam: { target: [ST.reso, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'q2', look: {}, scene: 'reso',
    fig: "Etoksida, fenoksida dan asetat",
  },
  {
    kicker: '2.5', title: "Aruhan dan orbital", sub: "tarikan melalui ikatan; sifat s",
    body: `
      <p class="lede">Atom elektronegatif di sekitar menarik ketumpatan elektron melalui ikatan σ ke arahnya. Tarikan itu, <b>aruhan</b>, menyebarkan cas negatif bes konjugat sedikit lebih jauh.</p>
      <table class="data"><tr><th>asid</th><th>p<i>K</i><sub>a</sub></th></tr>${M.INDUCT.map(I => `<tr><td>${N[I.k]}</td><td>${P[I.k]}</td></tr>`).join('')}</table>
      <p>Setiap klorin menjadikan asid lebih kuat: asid trikloroasetik kira-kira ${ratio('acetic', 'cl3acetic')} kali lebih kuat daripada asid asetik. Aruhan berkurang dengan cepat mengikut jarak; klorin yang jauhnya tiga atau empat karbon hampir tidak penting.</p>
      <p><b>Orbital.</b> Apabila cas berada pada karbon, yang penting ialah orbital yang memegang pasangan elektron tunggal. Orbital sp ialah 50% s, dipegang lebih dekat dengan nukleus berbanding sp² (33%) atau sp³ (25%):</p>
      <table class="data"><tr><th>asid</th><th>orbital anion</th><th>p<i>K</i><sub>a</sub></th></tr>${M.ORBITAL.map(o => `<tr><td>${N[o.k]}</td><td>${o.hyb} (${o.s}% s)</td><td>kira-kira ${P[o.k]}</td></tr>`).join('')}</table>
      <p>Itulah sebabnya H alkuna terminal boleh dibuang oleh ion amida, NH<sub>2</sub><sup>−</sup>, dan H alkena tidak boleh (bab 6).</p>`,
    cam: { target: [ST.induct, -0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'pull', look: {}, scene: 'induct',
    fig: "Klorin menarik pada asid asetik",
  },
  {
    kicker: '2.6', title: "Asid dan bes Lewis", sub: "pasangan elektron, tanpa proton langsung",
    body: `
      <p class="lede"><b>Bes Lewis</b> menderma sepasang elektron; <b>asid Lewis</b> menerimanya. Setiap bes Brønsted ialah bes Lewis, dan H<sup>+</sup> ialah satu asid Lewis antara banyak yang lain.</p>
      <p>Boron trifluorida, BF<sub>3</sub>, hanya mempunyai enam elektron valens pada boron dan orbital p yang kosong. Pasangan elektron tunggal ammonia mengisinya, membentuk ikatan B–N: boron berubah daripada satah trigon kepada tetrahedral, dengan cas formal B −1 dan N +1.</p>
      <p>Asid Lewis yang muncul berulang kali:</p>
      <ul>
        <li>BF<sub>3</sub>, AlCl<sub>3</sub> dan FeBr<sub>3</sub>, yang mengaktifkan halogen dan asil klorida untuk penukargantian aromatik (bab 8);</li>
        <li>ion logam seperti Mg<sup>2+</sup> dalam reagen Grignard dan Li<sup>+</sup>, yang berkoordinat kepada oksigen karbonil;</li>
        <li><b>karbokation</b>, karbon dengan tiga ikatan dan orbital p kosong (bab 5 dan 6).</li>
      </ul>
      <p>Dalam bahasa mekanisme, bes Lewis ialah <b>nukleofil</b> (“suka nukleus”, kaya elektron) dan asid Lewis ialah <b>elektrofil</b> (miskin elektron). Hampir setiap tindak balas berkutub dalam buku ini ialah satu nukleofil menyerang satu elektrofil, dilukis dengan anak panah melengkung daripada pasangan nukleofil kepada elektrofil.</p>`,
    cam: { target: [ST.lewis, 0.4, 0], az: 0, el: 8, dist: 20 }, lit: 'lp', look: {}, scene: 'lewis',
    fig: "BF₃ menerima pasangan elektron tunggal ammonia",
  },
];

export const PLATES = {
  acid: { text: "Asid asetik, CH₃COOH. Hidrogen O–H-nya yang berasid: bes konjugat, asetat, berkongsi casnya antara dua oksigen.", facts: () => [['pKa', `${P.acetic}`]] },
  base: { text: "Hidroksida, HO⁻: pasangan elektron tunggal pada oksigen bercas negatif, mencapai proton.", facts: () => [["asid konjugatnya", `air, pKa ${P.water}`]] },
  charge: { text: "Cas negatif, pada hidroksida sebelum pemindahan dan pada oksigen asetat selepasnya.", facts: s => [['on', M.xferU(M.tOf(s, 'transfer')).hop > 0.5 ? "O asetat" : "O hidroksida"]] },
  arrows: { text: "Anak panah 1: daripada pasangan elektron tunggal hidroksida kepada H. Anak panah 2: daripada ikatan O–H kepada oksigen asid, yang mengekalkan pasangan itu.", facts: () => [['arrows', '2'], ["ikatan terbentuk", "O–H dalam air"], ["ikatan diputuskan", "O–H dalam asid"]] },
  ladder: { text: "Asid mengikut pKa. Lebih rendah lebih kuat. Bes konjugat berjalan sebaliknya: bes bagi asid yang tinggi pada tangga ialah bes yang kuat.", facts: () => M.LADDER.map(k => [N[k], m(P[k])]) },
  pair: { text: "Asid pada setiap sisi persamaan. Anak panah menunjuk daripada asid yang lebih kuat kepada yang lebih lemah: arah keseimbangan.", facts: s => { const p = M.pairNow(M.tOf(s, 'scale')); return [["asid kiri", `${N[p.left]}, ${m(P[p.left])}`], ["asid kanan", `${N[p.right]}, ${m(P[p.right])}`], ["log K", m(+M.logK(p.left, p.right).toFixed(2))]]; } },
  bars: { text: "pKa hidrida ringkas merentasi baris 2 (C, N, O, F) dan menuruni kumpulan 17 (F, Cl, Br, I).", facts: () => M.ARIO.map(a => [N[a.k], m(P[a.k])]) },
  this: { text: "Asid yang menyala, dan bes konjugatnya dilukis mengikut saiz. Menuruni kumpulan 17 anion membesar, casnya tersebar, dan asid bertambah kuat.", facts: s => { const a = M.arioNow(M.tOf(s, 'ario')); return [['acid', N[a.k]], ["bes konjugat", a.base], ['pKa', m(P[a.k])]]; } },
  ethoxide: { text: "Etoksida: cas pada satu oksigen, tanpa tempat untuk pergi.", facts: () => [["pKa etanol", `${P.ethanol}`]] },
  phenoxide: { text: "Fenoksida: cas tersebar daripada oksigen ke karbon orto dan para gelang.", facts: () => [["pKa fenol", `${P.phenol}`]] },
  acetate: { text: "Asetat: cas dikongsi sama rata oleh dua oksigen.", facts: () => [["pKa asid asetik", `${P.acetic}`]] },
  q0: { text: "Cas etoksida, semuanya pada oksigen.", facts: () => [["atom yang berkongsinya", '1']] },
  q1: { text: "Cas fenoksida: oksigen dan tiga karbon gelang (orto, orto, para) dalam struktur resonans.", facts: () => [["atom yang berkongsinya", '4']] },
  q2: { text: "Cas asetat: separuh pada setiap oksigen.", facts: () => [["atom yang berkongsinya", "2, kedua-dua O"]] },
  chloro: { text: "Asid asetik dengan 0 hingga 3 klorin pada karbon di sebelah kumpulan karboksil.", facts: s => { const I = M.indNow(M.tOf(s, 'induct')); return [['acid', N[I.k]], ['pKa', `${P[I.k]}`]]; } },
  pull: { text: "Setiap ikatan C–Cl terkutub ke arah klorin. Tarikan itu merambat sepanjang ikatan σ dan menarik ketumpatan daripada karboksilat, menstabilkan casnya.", facts: s => [['chlorines', `${M.indNow(M.tOf(s, 'induct')).n}`]] },
  pka: { text: "pKa dengan 0, 1, 2 dan 3 klorin.", facts: () => M.INDUCT.map(I => [N[I.k], `${P[I.k]}`]) },
  adduct: { text: "Boron trifluorida dan ammonia, sebelum dan selepas ikatan B–N terbentuk. Boron berubah daripada satah kepada tetrahedral.", facts: () => [["B sebelum", "6 elektron valens, sp²"], ["B selepas", "sp³, cas formal −1"], ["N selepas", "empat ikatan, cas formal +1"]] },
  lp: { text: "Pasangan elektron tunggal nitrogen, elektron bes Lewis. Anak panah melengkung membawanya ke dalam orbital p boron yang kosong.", facts: () => [['donor', "N (bes Lewis, nukleofil)"], ['acceptor', "B (asid Lewis, elektrofil)"]] },
};
