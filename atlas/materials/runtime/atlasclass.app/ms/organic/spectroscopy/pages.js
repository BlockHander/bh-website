// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const [sA, sB, sC] = M.SIGNALS;
const ir = n => M.IR.find(x => x.name.startsWith(n));

export const PAGES = [
  {
    kicker: "Bab 7", title: "Spektroskopi", sub: "cara ahli kimia melihat struktur",
    body: `
      <p class="lede">Tiada sesiapa yang pernah memandang etil asetat dan melihat atomnya. Strukturnya diketahui kerana ia bertindak balas terhadap cahaya, magnet dan alur elektron dengan cara yang hanya boleh dilakukan oleh struktur itu.</p>
      <p>Rajah ialah spektrum NMR protonnya: tiga isyarat, satu bagi setiap jenis hidrogen, dengan ketinggian dalam nisbah 3 : 2 : 3 dan bentuk yang melaporkan jiran setiap set.</p>
      <p>Bab ini merangkumi empat alat piawai: <b>spektrometri jisim</b> (jisim molekul dan serpihannya), <b>inframerah</b> (ikatan apa yang ada padanya), dan <b>NMR ¹H</b> serta <b>¹³C</b> (cara hidrogen dan karbonnya bersambung).</p>`,
    cam: { target: [ST.nmr, -1, 0], az: 0, el: 6, dist: 32 }, lit: 'spectrum', look: {}, scene: 'nmr',
    fig: "Spektrum NMR ¹H etil asetat",
  },
  {
    kicker: '7.1', title: "Spektrometri jisim", sub: "jisim, dan isotop",
    body: `
      <p class="lede">Spektrometer jisim menyingkirkan satu elektron daripada setiap molekul, menghasilkan kation radikal, <b>ion molekul</b> M<sup>+</sup>. Ion diasingkan mengikut nisbah jisim-kepada-cas, <i>m/z</i>; dengan cas 1, itulah jisimnya.</p>
      <p>Banyak ion molekul berpecah, dan serpihannya turut direkodkan. Puncak tertinggi ialah <b>puncak asas</b>, ditetapkan kepada 100. 2,2-Dimetilpropana tidak menunjukkan M<sup>+</sup> langsung: ia terus pecah menjadi kation tert-butil, <i>m/z</i> 57.</p>
      <p><b>Isotop meninggalkan cap jari.</b> Klorin ialah ${M.ISO.Cl[0][1]}% ³⁵Cl dan ${M.ISO.Cl[1][1]}% ³⁷Cl, jadi sebatian dengan satu Cl menunjukkan M dan M+2 kira-kira 3 : 1 (CH<sub>3</sub>Cl: 50 dan 52). Bromin kira-kira separuh ⁷⁹Br dan separuh ⁸¹Br: M dan M+2 hampir 1 : 1 (CH<sub>3</sub>Br: 94 dan 96). Karbon ialah 1.1% ¹³C, yang menambah M+1 yang kecil.</p>
      <p>Instrumen <b>resolusi tinggi</b> mengukur jisim hingga empat tempat perpuluhan, cukup untuk membezakan formula yang berkongsi jisim nombor bulat yang sama.</p>`,
    cam: { target: [ST.ms, -0.6, 0], az: 0, el: 6, dist: 30 }, lit: 'clpeaks', look: {}, scene: 'ms',
    fig: "Ion molekul CH₃Cl dan CH₃Br",
  },
  {
    kicker: '7.2', title: "Spektroskopi inframerah", sub: "ikatan apa yang ada",
    body: `
      <p class="lede">Ikatan bergetar, dan setiap satu meregang pada frekuensi yang ditentukan oleh kekuatan ikatan dan jisim yang disambungnya, seperti spring antara dua pemberat. Cahaya inframerah pada frekuensi itu diserap.</p>
      <p>Spektrum IR diplot melawan <b>nombor gelombang</b>, 1/λ dalam cm<sup>−1</sup>, yang berkadar dengan frekuensi. Ikatan yang lebih kuat dan atom yang lebih ringan bergetar lebih cepat: nombor gelombang lebih tinggi.</p>
      <ul>
        <li><b>${ir('O–H').name}</b>: ${ir('O–H').lo}–${ir('O–H').hi} cm<sup>−1</sup>, lebar disebabkan ikatan hidrogen.</li>
        <li><b>${ir('C–H').name}</b>: ${ir('C–H').lo}–${ir('C–H').hi}, dalam hampir setiap sebatian organik.</li>
        <li><b>C=O</b>: jalur kuat dan tajam dari 1670 hingga 1780; keton hampir ${ir('C=O').at}, ester hampir 1735, aldehid tepu hampir 1730.</li>
        <li><b>C≡C</b>: 2100–2260; <b>N–H</b>: 3300–3500, lebih tajam daripada O–H.</li>
      </ul>
      <p>Jadi satu pandangan menjawab: adakah ada C=O? Adakah ada O–H? Di bawah 1500 cm<sup>−1</sup> terletak <b>kawasan cap jari</b> yang sesak, unik bagi setiap sebatian tetapi sukar dibaca jalur demi jalur.</p>`,
    cam: { target: [ST.ir, -0.4, 0], az: 0, el: 6, dist: 32 }, lit: 'band', look: {}, scene: 'ir',
    fig: "Ikatan regangan dan jalurnya",
  },
  {
    kicker: '7.3', title: "NMR ¹H: anjakan kimia", sub: "di mana setiap jenis H muncul",
    body: `
      <p class="lede">Dalam medan magnet yang kuat, setiap nukleus ¹H boleh sejajar dengan atau melawan medan, dan gelombang radio pada frekuensi yang betul membalikkannya. Elektron di sekeliling setiap H melindunginya sedikit, jadi H dalam persekitaran yang berbeza menyerap pada frekuensi yang sedikit berbeza.</p>
      <p><b>Anjakan kimia</b> δ, dalam ppm daripada rujukan tetrametilsilana (δ 0), menyatakan kedudukannya. Atom elektronegatif dan ikatan π di sekitar menarik ketumpatan elektron: H <b>ternyahlindung</b>, dan muncul lebih ke kiri (δ lebih tinggi).</p>
      <p>Etil asetat mempunyai tiga jenis H:</p>
      <ul>
        <li>${sC.name}: δ ${sC.d}, ${sC.why} (CH<sub>3</sub> alkil, 0.7–1.3).</li>
        <li>${sA.name}: δ ${sA.d}, ${sA.why} (2.0–2.4).</li>
        <li>${sB.name}: δ ${sB.d}, ${sB.why} (3.3–4.5).</li>
      </ul>
      <p><b>H setara</b> memberikan satu isyarat. <b>Luas</b> di bawah setiap isyarat berkadar dengan bilangan H-nya: di sini 3 : 2 : 3. Lebih jauh: H vinil 4.5–6.5, aromatik 6.5–8.0, aldehid 9.7–10.0, asid karboksilik 11–12.</p>`,
    cam: { target: [ST.nmr, -1, 0], az: 0, el: 6, dist: 32 }, lit: 'signal', look: {}, scene: 'nmr',
    fig: "Tiga jenis H, tiga isyarat",
  },
  {
    kicker: '7.4', title: "NMR ¹H: pemisahan", sub: "mengira jiran",
    body: `
      <p class="lede">Setiap H juga merasai magnet kecil H pada karbon seterusnya, yang boleh menghala bersama atau melawan medan. Isyaratnya berpecah menjadi garisan.</p>
      <p><b>Petua n + 1.</b> Satu set H dengan <i>n</i> jiran setara pada karbon bersebelahan memberikan <i>n</i> + 1 garisan, dengan keamatan daripada segi tiga Pascal:</p>
      <table class="data"><tr><th>jiran <i>n</i></th><th>0</th><th>1</th><th>2</th><th>3</th></tr><tr><td>garisan</td><td>1</td><td>1 : 1</td><td>1 : 2 : 1</td><td>1 : 3 : 3 : 1</td></tr><tr><td>nama</td><td>singlet</td><td>dublet</td><td>triplet</td><td>kuartet</td></tr></table>
      <p>O–CH<sub>2</sub> etil asetat mempunyai tiga jiran (CH<sub>3</sub>): <b>kuartet</b>. CH<sub>3</sub> itu mempunyai dua jiran (CH<sub>2</sub>): <b>triplet</b>. CH<sub>3</sub> asetil tidak mempunyai H pada karbon seterusnya: <b>singlet</b>. Kuartet ditambah triplet dengan luas 2 : 3 ialah tanda kumpulan etil.</p>
      <p>Jarak antara garisan ialah <b>pemalar gandingan</b> <i>J</i>, di sini ${M.J} Hz, dan dua set yang saling memisahkan berkongsi <i>J</i> yang sama. Ia sama pada sebarang kekuatan medan, jadi dalam ppm garisan menjadi rapat pada magnet yang lebih kuat: ${M.J} Hz ialah ${(M.J / M.MHZ).toFixed(2)} ppm pada ${M.MHZ} MHz.</p>
      <p>H pada O atau N biasanya bertukar dengan cepat dan tidak memisahkan mahupun dipisahkan.</p>`,
    cam: { target: [ST.split, -0.6, 0], az: 0, el: 6, dist: 32 }, lit: 'quartet', look: {}, scene: 'split',
    fig: "Satu kuartet dan satu triplet",
  },
  {
    kicker: '7.5', title: "NMR ¹³C", sub: "satu garisan bagi setiap jenis karbon",
    body: `
      <p class="lede">Hanya 1.1% karbon ialah ¹³C, yang mempunyai spin nukleus seperti ¹H. Spektrum biasanya dijalankan supaya setiap jenis karbon memberikan satu garisan, tanpa pemisahan.</p>
      <p>Julatnya lebih luas, 0 hingga 220 ppm. Karbon sp³ jatuh dari 0 hingga 90; karbon sp² dari 110 hingga 220; karbon karbonil di sebelah kiri sekali, 160 hingga 220. Etil asetat: ${M.C13.map(l => `${l.name} ${l.d}`).join(', ')}.</p>
      <p><b>Mengira garisan mengira jenis karbon.</b> Simetri menjadikan karbon setara: benzena memberikan satu garisan, dan rantai enam karbon heksana hanya tiga.</p>
      <p>Ketinggian garisan tidak berkadar dengan bilangan karbon, seperti luas ¹H; karbon tanpa H, seperti C=O, biasanya lemah.</p>`,
    cam: { target: [ST.c13, -1, 0], az: 0, el: 6, dist: 32 }, lit: 'cline', look: {}, scene: 'c13',
    fig: "Spektrum ¹³C etil asetat",
  },
];

const sig = s => M.SIGNALS[M.nmrAt(M.tOf(s, 'nmr')).i];
export const PLATES = {
  chloromethane: { text: "Klorometana. Cl-nya (merah) sama ada ³⁵Cl atau ³⁷Cl.", facts: () => M.cluster('Cl').map(([m, h]) => [`m/z ${m}`, `${h.toFixed(0)}`]) },
  bromomethane: { text: "Bromometana. Br-nya (merah) ialah ⁷⁹Br atau ⁸¹Br, hampir sama banyak.", facts: () => M.cluster("Br").map(([m, h]) => [`m/z ${m}`, `${h.toFixed(0)}`]) },
  clpeaks: { text: "Ion molekul CH₃Cl: 50 dengan ³⁵Cl, 52 dengan ³⁷Cl, kira-kira 3 : 1.", facts: () => [["M+2 / M", `${(M.ISO.Cl[1][1] / M.ISO.Cl[0][1]).toFixed(2)}`]] },
  brpeaks: { text: "Ion molekul CH₃Br: 94 dan 96, hampir sama.", facts: () => [["M+2 / M", `${(M.ISO.Br[1][1] / M.ISO.Br[0][1]).toFixed(2)}`]] },
  ethanol: { text: "Etanol: O–H-nya meregang, menyerap hampir 3400 cm⁻¹.", facts: () => [['O–H', "3400–3650 cm⁻¹"]] },
  acetone: { text: "Aseton: regangan C=O-nya menyerap dengan kuat pada 1715 cm⁻¹; C–H-nya hampir 2900.", facts: () => [['C=O', "1715 cm⁻¹"], ['C–H', "2850–2960 cm⁻¹"]] },
  chart: { text: "Di mana ikatan lazim menyerap, nombor gelombang berkurang ke kanan seperti pada spektrum.", facts: () => M.RANGES.slice(0, 5).map(([n, lo, hi]) => [n, `${lo}–${hi}`]) },
  band: { text: "Jalur ikatan yang sedang meregang.", facts: s => { const b = M.IR[M.irAt(M.tOf(s, 'ir')).i]; return [['bond', b.name], ['range', `${b.lo}–${b.hi} cm⁻¹`]]; } },
  ester: { text: "Etil asetat. H bagi isyarat yang menyala berwarna merah.", facts: s => [['set', sig(s).name], ['H’s', `${sig(s).n}`]] },
  spectrum: { text: "Spektrum ¹H penuh: triplet pada 1.26, singlet pada 2.04, kuartet pada 4.12.", facts: () => M.SIGNALS.map(x => [x.name, `δ ${x.d}, ${x.n}H`]) },
  signal: { text: "Isyarat yang menyala dan H yang membentuknya.", facts: s => [['δ', `${sig(s).d}`], ['shape', M.MULT[sig(s).nb]], ['area', `${sig(s).n}H`]] },
  ethyl: { text: "Kumpulan etil: H yang menyala (merah) dipisahkan oleh jirannya (biru).", facts: () => [['CH₂', "3 jiran: kuartet"], ['CH₃', "2 jiran: triplet"]] },
  quartet: { text: "Isyarat O–CH₂ dari dekat: empat garisan, 1 : 3 : 3 : 1, berjarak 7.2 Hz.", facts: () => [['neighbors', '3'], ['lines', '4']] },
  triplet: { text: "Isyarat CH₃ dari dekat: tiga garisan, 1 : 2 : 1.", facts: () => [['neighbors', '2'], ['lines', '3']] },
  carbons: { text: "Empat karbon etil asetat yang berbeza; yang menyala berwarna merah.", facts: s => { const l = M.C13[M.c13At(M.tOf(s, 'c13')).i]; return [['carbon', l.name], ['δ', `${l.d}`]]; } },
  lines: { text: "Spektrum ¹³C: satu garisan bagi setiap jenis karbon.", facts: () => M.C13.map(l => [l.name, `${l.d}`]) },
  cline: { text: "Garisan karbon yang menyala pada molekul.", facts: s => { const l = M.C13[M.c13At(M.tOf(s, 'c13')).i]; return [['δ', `${l.d}`]]; } },
};
