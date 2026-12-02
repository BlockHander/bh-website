// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const [CY, AC] = M.ENOL;
// by position in M.PKA (0 2,4-pentanedione, 1 ethyl acetoacetate, 2 diethyl malonate, 3 acetaldehyde, 4 acetone,
// 5 ethyl acetate), not by name: the names are translated on the localized pages
const pk = i => M.PKA[i].pKa;
const B = M.BASES;

export const PAGES = [
  {
    kicker: "Bab 11", title: "Enol dan enolat", sub: "karbon bersebelahan C=O",
    body: `
      <p class="lede">Setakat ini karbon karbonil menjadi sasaran. Bab ini tentang jirannya, <b>karbon α</b>: H di situ bersifat asid yang lemah, dan membuangnya menjadikan karbon α nukleofil.</p>
      <p>Rajah menunjukkan hasil yang paling terkenal, tindak balas aldol: satu asetaldehid, sebagai enolatnya, menambah kepada yang lain. Dua molekul kecil menjadi satu yang lebih besar, dengan ikatan C–C baharu.</p>
      <p>Bab ini merangkumi enol, keasidan hidrogen α, pengalkilan, tindak balas aldol, dan pemeluwapan Claisen dengan sebatian 1,3-dikarbonil yang dihasilkannya.</p>`,
    cam: { target: [ST.aldol, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'aldol', look: {}, scene: 'aldol',
    fig: "Dua aldehid menjadi satu",
  },
  {
    kicker: '11.1', title: "Tautomerisme keto–enol", sub: "satu H berpindah, C=O menjadi C=C",
    body: `
      <p class="lede">Sebatian karbonil dengan hidrogen α berada dalam keseimbangan dengan <b>enol</b>nya: H telah berpindah ke oksigen, dan C=O telah menjadi C=C dengan OH padanya.</p>
      <p>Kedua-dua bentuk ialah <b>tautomer</b>, isomer struktur yang saling bertukar dengan cepat. Ia bukan bentuk resonans: satu atom benar-benar berpindah. Asid atau bes memangkinkan perubahan itu.</p>
      <p>Bagi keton ringkas, bentuk keto menang dengan jauh: sikloheksanon hanya kira-kira ${CY.pct}% enol. 1,3-Dikarbonil berbeza: 2,4-pentanadion ialah ${AC.pct}% enol, kerana C=C terkonjugat dengan C=O yang lain dan hidrogen OH berikat hidrogen dengannya.</p>
      <p>Walaupun enol yang sedikit itu penting, kerana C=C enol kaya dengan elektron: ia bertindak balas dengan elektrofil pada karbon α. Penghalogenan α bermangkin asid (Br<sub>2</sub> dalam asid asetik) berlaku dengan cara ini.</p>`,
    cam: { target: [ST.taut, 0.2, 0], az: 0, el: 6, dist: 26 }, lit: 'shift', look: {}, scene: 'taut',
    fig: "Aseton dan enolnya",
  },
  {
    kicker: '11.2', title: "Keasidan hidrogen α", sub: "ion enolat",
    body: `
      <p class="lede">Membuang hidrogen α menghasilkan <b>enolat</b>. Cas negatifnya dikongsi antara karbon α dan oksigen melalui resonans, itulah sebabnya C–H itu berasid.</p>
      <p>Hidrogen α asetaldehid mempunyai pKa kira-kira ${pk(3)}, aseton ${pk(4)}, ester kira-kira ${pk(5)}. H di antara dua kumpulan C=O jauh lebih berasid: 2,4-pentanadion ${pk(0)}, etil asetoasetat ${pk(1)}, dietil malonat ${pk(2)}. Di situ cas tersebar pada dua oksigen.</p>
      <p>Bes yang mana untuk digunakan? Hidroksida (air, pKa ${B.water}) atau etoksida (etanol, ${B.ethanol}) hanya menghasilkan sedikit enolat keton ringkas. Litium diisopropilamida, <b>LDA</b>, yang asidnya mempunyai pKa ${B.diisopropylamine}, membuangnya sepenuhnya:</p>
      <div class="eq">${tex(String.raw`K = 10^{\,\text{p}K_a(\text{base's acid}) - \text{p}K_a(\text{C–H})}`)}</div>`,
    cam: { target: [ST.acid, -1.4, 0], az: 0, el: 6, dist: 44 }, lit: 'thisone', look: {}, scene: 'acid',
    fig: "Seberapa berasid H α?",
  },
  {
    kicker: '11.3', title: "Mengalkilkan enolat", sub: "ikatan C–C baharu melalui SN2",
    body: `
      <p class="lede">Enolat mempunyai dua hujung nukleofilik, C dan O. Dengan alkil halida ia hampir selalu berikat melalui karbon, dalam tindak balas SN2.</p>
      <p>Resipi biasa: LDA dalam THF untuk menghasilkan enolat sepenuhnya, kemudian metil atau alkil halida primer. Halida sekunder dan tertier gagal, seperti dalam mana-mana SN2: enolat ialah bes yang kuat dan menyingkirkan sebaliknya.</p>
      <p>Dengan keton tak simetri, LDA membuang H daripada sisi yang kurang terganti dan kurang terhalang dengan paling cepat.</p>
      <p>Dalam bes, halogen menambah pada karbon α berulang kali, kerana setiap halogen menjadikan H seterusnya lebih berasid. Metil keton dengan halogen berlebihan dan NaOH berjalan sampai habis: <b>tindak balas haloform</b> menghasilkan karboksilat dan CHX<sub>3</sub>.</p>`,
    cam: { target: [ST.acid - 5.6, 0.6, 0], az: 0, el: 6, dist: 18 }, lit: 'ends', look: {}, scene: 'acid',
    fig: "Dua hujung enolat",
  },
  {
    kicker: '11.4', title: "Tindak balas aldol", sub: "enolat menambah kepada karbonil",
    body: `
      <p class="lede">Dengan sedikit bes, sebahagian aldehid menjadi enolatnya, dan enolat itu menambah kepada C=O molekul yang masih aldehid. Hasilnya mempunyai OH pada karbon β: aldehid β-hidroksi, atau <b>aldol</b>.</p>
      <p>Asetaldehid menghasilkan 3-hidroksibutanal. Ikatan baharu menyambung karbon α satu molekul kepada karbon karbonil molekul yang satu lagi.</p>
      <p>Penambahan itu berbalik. Bagi kebanyakan aldehid aldol lebih digemari; bagi kebanyakan keton, keton asal yang lebih digemari, kerana C=O keton lebih sesak.</p>
      <p>Pemanasan, dengan asid atau bes, membuang air untuk menghasilkan karbonil tak tepu α,β, di sini but-2-enal. C=C-nya terkonjugat dengan C=O, jadi penyahhidratan menarik walaupun aldol yang tidak digemari ke hadapan. Aldol ditambah penyahhidratan ialah <b>pemeluwapan aldol</b>.</p>`,
    cam: { target: [ST.aldol, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'aldol', look: {}, scene: 'aldol',
    fig: "Aldol, kemudian air meninggalkan",
  },
  {
    kicker: '11.5', title: "Pemeluwapan Claisen", sub: "dan 1,3-dikarbonil",
    body: `
      <p class="lede">Versi ester bagi aldol: enolat ester menambah kepada C=O ester kedua, dan perantaraan tetrahedral menyingkirkan alkoksida. Dua etil asetat dengan natrium etoksida menghasilkan <b>etil asetoasetat</b>, β-keto ester.</p>
      <p>CH<sub>2</sub> hasil itu terletak di antara dua kumpulan C=O (pKa ${pk(1)}), jadi etoksida (etanol, ${B.ethanol}) membuang H itu hampir sepenuhnya. Langkah terakhir itu menarik seluruh keseimbangan ke hadapan; pemprosesan asid memulangkan hasil neutral.</p>
      <p>CH<sub>2</sub> berasid itulah yang menjadikan 1,3-dikarbonil berguna. Dalam <b>sintesis ester asetoasetik</b>, etoksida membentuk enolat, alkil halida menambah pada C, dan kemudian hidrolisis serta pemanasan melepaskan CO<sub>2</sub>: hasilnya ialah metil keton. <b>Sintesis ester malonik</b> melakukan perkara yang sama daripada dietil malonat dan menghasilkan asid karboksilik.</p>`,
    cam: { target: [ST.claisen, 0, 0], az: 0, el: 6, dist: 24 }, lit: 'spread', look: {}, scene: 'claisen',
    fig: "Etil asetoasetat",
  },
];

export const PLATES = {
  acetone: { text: "Aseton bertukar menjadi enolnya dan kembali.", facts: s => [['now', M.TA.states[M.taAt(M.tOf(s, 'taut')) < 0.5 ? 0 : 1]]] },
  shift: { text: "H (merah) berpindah dari karbon α (biru) ke oksigen.", facts: () => M.ENOL.map(e => [e.name, `${e.pct}% enol`]) },
  enolate: { text: "Enolat aseton, CH₂=C(O⁻)CH₃.", facts: () => [["pKa α-H aseton", `${pk(4)}`]] },
  ends: { text: "Casnya, dikongsi oleh karbon α (merah) dan oksigen (biru).", facts: () => [["mengalkil pada", 'carbon']] },
  pkas: { text: "pKa hidrogen α yang paling berasid dalam enam sebatian.", facts: () => M.PKA.map(p => [p.name, `${p.pKa}`]) },
  thisone: { text: "Sebatian yang dinamakan di atas.", facts: s => { const { i, j, u } = M.pkAt(M.tOf(s, 'acid')), p = M.PKA[u < 0.5 ? i : j]; return [['compound', p.name], ['pKa', `${p.pKa}`]]; } },
  bases: { text: "pKa asid konjugat setiap bes. Bes membuang H sepenuhnya hanya daripada sebatian di bawah garisnya.", facts: () => [['ethanol', `${B.ethanol}`], ['diisopropylamine', `${B.diisopropylamine}`]] },
  donor: { text: "Asetaldehid sebagai nukleofil: karbon α-nya (merah).", facts: () => [["pKa α-H", `${pk(3)}`]] },
  acceptor: { text: "Asetaldehid sebagai elektrofil: karbon karbonilnya (biru).", facts: () => [] },
  aldol: { text: "3-Hidroksibutanal: ikatan C–C baharu menyambung merah kepada biru.", facts: () => [['type', "aldehid β-hidroksi"]] },
  enal: { text: "But-2-enal, selepas aldol kehilangan air.", facts: () => [['type', "aldehid tak tepu α,β"]] },
  ketoester: { text: "Etil asetoasetat, dihasilkan melalui pemeluwapan Claisen. Dua H berasidnya berwarna merah.", facts: () => [['pKa', `${pk(1)}`]] },
  spread: { text: "Cas enolat, dikongsi oleh karbon α (merah) dan kedua-dua oksigen (biru).", facts: () => [] },
};
