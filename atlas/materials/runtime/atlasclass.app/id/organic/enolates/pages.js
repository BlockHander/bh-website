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
    kicker: "Bab 11", title: "Enol dan enolat", sub: "karbon di samping C=O",
    body: `
      <p class="lede">Sejauh ini karbon karbonil menjadi sasaran. Bab ini membahas tetangganya, <b>karbon α</b>: H di sana bersifat asam lemah, dan melepasnya mengubah karbon α menjadi nukleofil.</p>
      <p>Gambar memperlihatkan hasil yang paling terkenal, reaksi aldol: satu asetaldehida, sebagai enolatnya, beradisi ke yang lain. Dua molekul kecil menjadi satu molekul yang lebih besar, dengan ikatan C–C baru.</p>
      <p>Bab ini membahas enol, keasaman hidrogen α, alkilasi, reaksi aldol, dan kondensasi Claisen beserta senyawa 1,3-dikarbonil yang dihasilkannya.</p>`,
    cam: { target: [ST.aldol, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'aldol', look: {}, scene: 'aldol',
    fig: "Dua aldehida menjadi satu",
  },
  {
    kicker: '11.1', title: "Tautomerisme keto–enol", sub: "satu H berpindah, C=O menjadi C=C",
    body: `
      <p class="lede">Senyawa karbonil yang memiliki hidrogen α berada dalam kesetimbangan dengan <b>enol</b>-nya: H berpindah ke oksigen, dan C=O menjadi C=C dengan OH padanya.</p>
      <p>Kedua bentuk itu adalah <b>tautomer</b>, isomer konstitusi yang saling berubah dengan cepat. Mereka bukan bentuk resonansi: sebuah atom benar-benar berpindah. Asam atau basa mengkatalisis perubahan itu.</p>
      <p>Pada keton sederhana bentuk keto menang telak: sikloheksanon hanya sekitar ${CY.pct}% enol. 1,3-Dikarbonil berbeda: 2,4-pentanadion ${AC.pct}% enol, karena C=C terkonjugasi dengan C=O lainnya dan OH berikatan hidrogen dengannya.</p>
      <p>Bahkan jejak enol pun penting, karena C=C enol kaya elektron: ia bereaksi dengan elektrofil pada karbon α. Halogenasi α berkatalis asam (Br<sub>2</sub> dalam asam asetat) berlangsung dengan cara ini.</p>`,
    cam: { target: [ST.taut, 0.2, 0], az: 0, el: 6, dist: 26 }, lit: 'shift', look: {}, scene: 'taut',
    fig: "Aseton dan enolnya",
  },
  {
    kicker: '11.2', title: "Keasaman hidrogen α", sub: "ion enolat",
    body: `
      <p class="lede">Melepas hidrogen α menghasilkan <b>enolat</b>. Muatan negatifnya dibagi antara karbon α dan oksigen melalui resonansi, itulah sebabnya C–H itu bersifat asam sama sekali.</p>
      <p>Hidrogen α asetaldehida memiliki pKa sekitar ${pk(3)}, aseton ${pk(4)}, ester sekitar ${pk(5)}. H di antara dua gugus C=O jauh lebih asam: 2,4-pentanadion ${pk(0)}, etil asetoasetat ${pk(1)}, dietil malonat ${pk(2)}. Di sana muatan menyebar ke dua oksigen.</p>
      <p>Basa mana yang dipakai? Hidroksida (air, pKa ${B.water}) atau etoksida (etanol, ${B.ethanol}) hanya membentuk sedikit enolat keton sederhana. Litium diisopropilamida, <b>LDA</b>, yang asamnya memiliki pKa ${B.diisopropylamine}, melepasnya sepenuhnya:</p>
      <div class="eq">${tex(String.raw`K = 10^{\,\text{p}K_a(\text{base's acid}) - \text{p}K_a(\text{C–H})}`)}</div>`,
    cam: { target: [ST.acid, -1.4, 0], az: 0, el: 6, dist: 44 }, lit: 'thisone', look: {}, scene: 'acid',
    fig: "Seberapa asam H α?",
  },
  {
    kicker: '11.3', title: "Mengalkilasi enolat", sub: "ikatan C–C baru melalui SN2",
    body: `
      <p class="lede">Enolat memiliki dua ujung nukleofilik, C dan O. Dengan alkil halida ia hampir selalu berikatan melalui karbon, dalam reaksi SN2.</p>
      <p>Resep yang biasa: LDA dalam THF untuk membentuk enolat sepenuhnya, lalu metil atau alkil halida primer. Halida sekunder dan tersier gagal, seperti pada SN2 mana pun: enolat adalah basa kuat dan malah mengeliminasi.</p>
      <p>Pada keton tak simetris, LDA melepas H dari sisi yang kurang tersubstitusi dan kurang terhalang paling cepat.</p>
      <p>Dalam basa, halogen beradisi ke karbon α berulang kali, karena setiap halogen membuat H berikutnya lebih asam. Metil keton dengan halogen berlebih dan NaOH berjalan sampai tuntas: <b>reaksi haloform</b> menghasilkan karboksilat dan CHX<sub>3</sub>.</p>`,
    cam: { target: [ST.acid - 5.6, 0.6, 0], az: 0, el: 6, dist: 18 }, lit: 'ends', look: {}, scene: 'acid',
    fig: "Dua ujung enolat",
  },
  {
    kicker: '11.4', title: "Reaksi aldol", sub: "enolat beradisi ke karbonil",
    body: `
      <p class="lede">Dengan sedikit basa, sebagian aldehida menjadi enolatnya, dan enolat itu beradisi ke C=O molekul yang masih berupa aldehida. Produknya memiliki OH pada karbon β: aldehida β-hidroksi, atau <b>aldol</b>.</p>
      <p>Asetaldehida menghasilkan 3-hidroksibutanal. Ikatan baru menghubungkan karbon α satu molekul dengan karbon karbonil molekul lainnya.</p>
      <p>Adisinya reversibel. Untuk sebagian besar aldehida, aldol yang disukai; untuk sebagian besar keton, ketonlah yang disukai, karena C=O keton lebih berdesakan.</p>
      <p>Pemanasan, dengan asam atau basa, melepas air menghasilkan karbonil α,β-tak jenuh, di sini 2-butenal. C=C-nya terkonjugasi dengan C=O, sehingga dehidrasi menarik maju bahkan aldol yang tidak disukai. Aldol ditambah dehidrasi adalah <b>kondensasi aldol</b>.</p>`,
    cam: { target: [ST.aldol, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'aldol', look: {}, scene: 'aldol',
    fig: "Aldol, lalu air pergi",
  },
  {
    kicker: '11.5', title: "Kondensasi Claisen", sub: "dan senyawa 1,3-dikarbonil",
    body: `
      <p class="lede">Versi ester dari aldol: enolat ester beradisi ke C=O ester kedua, dan zat antara tetrahedral melepas alkoksida. Dua etil asetat dengan natrium etoksida menghasilkan <b>etil asetoasetat</b>, sebuah β-keto ester.</p>
      <p>CH<sub>2</sub> pada produk berada di antara dua gugus C=O (pKa ${pk(1)}), sehingga etoksida (etanol, ${B.ethanol}) melepas H itu hampir sepenuhnya. Langkah terakhir itu menarik seluruh kesetimbangan maju; pengolahan asam mengembalikan produk netral.</p>
      <p>CH<sub>2</sub> yang asam itulah yang membuat 1,3-dikarbonil berguna. Pada <b>sintesis ester asetoasetat</b>, etoksida membentuk enolat, alkil halida beradisi pada C, lalu hidrolisis dan pemanasan melepas CO<sub>2</sub>: hasilnya metil keton. <b>Sintesis ester malonat</b> melakukan hal yang sama dari dietil malonat dan menghasilkan asam karboksilat.</p>`,
    cam: { target: [ST.claisen, 0, 0], az: 0, el: 6, dist: 24 }, lit: 'spread', look: {}, scene: 'claisen',
    fig: "Etil asetoasetat",
  },
];

export const PLATES = {
  acetone: { text: "Aseton berubah menjadi enolnya dan kembali.", facts: s => [['now', M.TA.states[M.taAt(M.tOf(s, 'taut')) < 0.5 ? 0 : 1]]] },
  shift: { text: "H (merah) berpindah dari karbon α (biru) ke oksigen.", facts: () => M.ENOL.map(e => [e.name, `${e.pct}% enol`]) },
  enolate: { text: "Enolat aseton, CH₂=C(O⁻)CH₃.", facts: () => [["α-H pKa aseton", `${pk(4)}`]] },
  ends: { text: "Muatannya, dibagi oleh karbon α (merah) dan oksigen (biru).", facts: () => [["mengalami alkilasi pada", 'carbon']] },
  pkas: { text: "pKa hidrogen α yang paling asam pada enam senyawa.", facts: () => M.PKA.map(p => [p.name, `${p.pKa}`]) },
  thisone: { text: "Senyawa yang disebut di atas.", facts: s => { const { i, j, u } = M.pkAt(M.tOf(s, 'acid')), p = M.PKA[u < 0.5 ? i : j]; return [['compound', p.name], ['pKa', `${p.pKa}`]]; } },
  bases: { text: "pKa asam konjugat setiap basa. Basa hanya melepas H sepenuhnya dari senyawa yang berada di bawah garisnya.", facts: () => [['ethanol', `${B.ethanol}`], ['diisopropylamine', `${B.diisopropylamine}`]] },
  donor: { text: "Asetaldehida sebagai nukleofil: karbon α-nya (merah).", facts: () => [["α-H pKa", `${pk(3)}`]] },
  acceptor: { text: "Asetaldehida sebagai elektrofil: karbon karbonilnya (biru).", facts: () => [] },
  aldol: { text: "3-Hidroksibutanal: ikatan C–C baru menghubungkan merah dengan biru.", facts: () => [['type', "aldehida β-hidroksi"]] },
  enal: { text: "2-Butenal, setelah aldol melepas air.", facts: () => [['type', "aldehida α,β-tak jenuh"]] },
  ketoester: { text: "Etil asetoasetat, dibuat melalui kondensasi Claisen. Kedua H yang asam berwarna merah.", facts: () => [['pKa', `${pk(1)}`]] },
  spread: { text: "Muatan enolat, dibagi oleh karbon α (merah) dan kedua oksigen (biru).", facts: () => [] },
};
