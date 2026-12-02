// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const n = x => x.toLocaleString('en-US');
const ho = M.NUC.find(x => x.name === 'HO⁻').rate, iod = M.NUC.find(x => x.name === 'I⁻').rate, cl = M.NUC.find(x => x.name === 'Cl⁻').rate;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Penukargantian dan penyingkiran", sub: "apa yang berlaku pada karbon yang membawa kumpulan penyingkir",
    body: `
      <p class="lede">Karbon yang terikat kepada halogen bersifat positif sedikit, dan halida boleh meninggalkan bersama elektron ikatan. Dua perkara boleh berlaku seterusnya: <b>nukleofil</b> mengambil tempat halida (penukargantian), atau <b>bes</b> menarik keluar H yang bersebelahan dan ikatan ganda dua terbentuk (penyingkiran).</p>
      <p>Rajah menunjukkan kes paling ringkas: hidroksida menggantikan bromida pada bromometana, dalam satu langkah yang licin.</p>
      <p>Setiap jenis mempunyai dua mekanisme, dinamakan mengikut apa yang terlibat dalam langkah perlahan: <b>SN2</b> dan <b>E2</b> (dua spesies, satu langkah), <b>SN1</b> dan <b>E1</b> (satu spesies, melalui karbokation). Bab ini merangkumi setiap satu, apa yang menentukan kadarnya, dan cara mengetahui yang mana satu akan diambil oleh sesuatu substrat dan reagen.</p>`,
    cam: { target: [ST.sn2, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'nu', look: {}, scene: 'sn2',
    fig: "Satu tindak balas SN2",
  },
  {
    kicker: '5.1', title: "Tindak balas SN2", sub: "satu langkah, dari belakang",
    body: `
      <p class="lede"><b>SN2</b> bermaksud penukargantian, nukleofilik, dwimolekul. Pasangan elektron tunggal nukleofil menyerang karbon ketika kumpulan penyingkir berlepas, semuanya dalam satu langkah.</p>
      <div class="eq">${tex(String.raw`\text{HO}^- + \text{CH}_3\text{Br} \longrightarrow \text{CH}_3\text{OH} + \text{Br}^-`)}</div>
      <p><b>Serangan belakang.</b> Nukleofil masuk pada sisi bertentangan dengan kumpulan penyingkir, ke dalam orbital antiikatan C–Br. Dalam <b>keadaan peralihan</b> karbon separa berikat kepada kedua-duanya, dengan tiga kumpulan lain rata di antara keduanya.</p>
      <p><b>Penyongsangan.</b> Tiga kumpulan itu terbalik seperti payung ditiup angin. Pada pusat stereo konfigurasi menyongsang (<b>penyongsangan Walden</b>): (R)-2-bromobutana dan hidroksida menghasilkan (S)-butan-2-ol.</p>
      <p><b>Kinetik.</b> Kedua-dua spesies berada dalam satu keadaan peralihan, jadi kadar bergantung pada kedua-duanya:</p>
      <div class="eq">${tex(String.raw`\text{rate} = k\,[\text{RX}]\,[\text{Nu}^-]`)}</div>
      <p>Gandakan mana-mana kepekatan dan kadar berganda. Profil tenaga mempunyai satu bonggol dan tiada perantaraan.</p>`,
    cam: { target: [ST.sn2, -0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'substrate', look: {}, scene: 'sn2',
    fig: "SN2: serangan belakang dan penyongsangan",
  },
  {
    kicker: '5.2', title: "Apa yang menjadikan SN2 cepat", sub: "substrat, nukleofil, kumpulan penyingkir, pelarut",
    body: `
      <p class="lede">Empat perkara menentukan kadar SN2.</p>
      <p><b>Substrat.</b> Nukleofil mesti mencapai belakang karbon. Setiap kumpulan alkil di situ menghalang: metil &gt; primer &gt; sekunder, dan halida tertier tidak bertindak balas secara SN2 langsung. Vinil dan aril halida juga tidak.</p>
      <p><b>Nukleofil.</b> Dengan CH<sub>3</sub>Br, relatif kepada air (bar, skala log): hidroksida ${n(ho)}, klorida ${n(cl)}, iodida ${n(iod)}. Anion mengatasi asid konjugat neutralnya (HO<sup>−</sup> melebihi H<sub>2</sub>O), dan dalam air atau alkohol atom yang lebih besar dan lebih mudah terkutub menang (I<sup>−</sup> melebihi Cl<sup>−</sup>).</p>
      <p><b>Kumpulan penyingkir.</b> Kumpulan penyingkir yang baik ialah bes yang lemah, stabil dengan sendirinya: TsO<sup>−</sup> (tosilat) &gt; I<sup>−</sup> &gt; Br<sup>−</sup> &gt; Cl<sup>−</sup>. F<sup>−</sup>, HO<sup>−</sup>, RO<sup>−</sup> dan NH<sub>2</sub><sup>−</sup> terlalu bersifat bes untuk meninggalkan; alkohol bertindak balas hanya apabila OH-nya diprotonkan atau ditukar menjadi tosilat.</p>
      <p><b>Pelarut.</b> Air dan alkohol berikat hidrogen dengan nukleofil beranion dan melambatkannya. Pelarut aprotik berkutub (DMSO, DMF, asetonitril) melarutkan garam tanpa memerangkap anion: azida dengan 1-bromobutana berjalan ${n(M.SOLVENT.aprotic)} kali lebih cepat dalam HMPA berbanding dalam metanol.</p>`,
    cam: { target: [ST.steric, -0.6, 0], az: 0, el: 6, dist: 44 }, lit: 'tbu', look: {}, scene: 'steric',
    fig: "Kesesakan dan nukleofil",
  },
  {
    kicker: '5.3', title: "Tindak balas SN1", sub: "dua langkah, melalui karbokation",
    body: `
      <p class="lede"><b>SN1</b>: penukargantian, nukleofilik, unimolekul. Kumpulan penyingkir meninggalkan dahulu, dengan sendirinya; nukleofil menambah kepada karbokation selepas itu.</p>
      <ol>
        <li><b>Pengionan</b> (perlahan): (CH<sub>3</sub>)<sub>3</sub>C–Br → (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup> + Br<sup>−</sup>.</li>
        <li><b>Penangkapan</b> (cepat): air menambah kepada karbokation, kemudian kehilangan proton untuk menghasilkan alkohol.</li>
      </ol>
      <p>Hanya substrat yang berada dalam langkah perlahan, jadi</p>
      <div class="eq">${tex(String.raw`\text{rate} = k\,[\text{RX}]`)}</div>
      <p>dan kepekatan nukleofil tidak penting. Profil mempunyai dua bonggol dengan karbokation di lembah di antaranya.</p>
      <p><b>Stereokimia.</b> Karbokation rata, jadi nukleofil boleh menambah pada mana-mana muka: pusat stereo menghasilkan campuran kedua-dua konfigurasi, hampir rasemik, selalunya dengan sedikit lebihan penyongsangan kerana halida yang berlepas masih melindungi muka hadapan.</p>
      <p><b>Apa yang menggalakkan SN1</b> adalah kebalikan SN2: substrat tertier (dengan air, tert-butil bromida bertindak balas lebih daripada ${n(M.SN1_FACTOR.vsMethyl)} kali lebih cepat daripada CH<sub>3</sub>Br), nukleofil lemah seperti air dan alkohol, dan pelarut protik berkutub yang menstabilkan ion: tert-butil klorida mengion ${n(M.SN1_FACTOR.solvent)} kali lebih cepat dalam air berbanding dalam etanol.</p>`,
    cam: { target: [ST.sn1, -0.6, 0], az: 0, el: 8, dist: 32 }, lit: 'cation', look: {}, scene: 'sn1',
    fig: "SN1: pengionan, kemudian penangkapan",
  },
  {
    kicker: '5.4', title: "Karbokation", sub: "kestabilan dan penyusunan semula",
    body: `
      <p class="lede">Karbon karbokation ialah sp², rata, dengan <b>orbital p kosong</b>. Apa-apa yang membekalkan ketumpatan elektron kepadanya menstabilkan kation itu:</p>
      <div class="eq">${tex(String.raw`3^\circ > 2^\circ > 1^\circ > \text{methyl}`)}</div>
      <p><b>Hiperkonjugasi.</b> Ikatan C–H pada karbon berjiran, sejajar dengan orbital kosong, berkongsi sedikit pasangannya dengannya. Setiap metil menawarkan tiga ikatan sedemikian: kation tertier mempunyai ${M.neighborCH(3)}, kation metil tiada (bar). Kumpulan alkil juga menolak ketumpatan masuk melalui ikatan σ (aruhan).</p>
      <p><b>Resonans</b> membantu paling banyak. Kation alilik atau benzilik menyebarkan casnya pada beberapa karbon: kation alilik primer kira-kira sama stabil dengan kation alkil sekunder.</p>
      <p><b>Postulat Hammond.</b> Keadaan peralihan bagi langkah menaik kelihatan seperti hasil bertenaga tinggi. Jadi apa yang menstabilkan karbokation juga merendahkan halangan untuk menghasilkannya: semakin stabil kation, semakin cepat SN1 dan E1.</p>
      <p><b>Penyusunan semula.</b> Karbokation di sebelah karbon yang boleh membawa cas dengan lebih baik boleh menganjakkan hidrogen (bersama pasangannya, <b>anjakan hidrida</b>) atau metil ke seberang: kation sekunder di sebelah C–H tertier menjadi kation tertier. Hasil SN1 dan E1 selalunya datang daripada kation yang disusun semula.</p>`,
    cam: { target: [ST.cation, -0.6, 0], az: 0, el: 8, dist: 44 }, lit: 'p', look: {}, scene: 'cation',
    fig: "Karbokation metil hingga tertier",
  },
  {
    kicker: '5.5', title: "Tindak balas E2", sub: "satu langkah, dan petua Zaitsev",
    body: `
      <p class="lede">Dalam <b>E2</b> (penyingkiran, dwimolekul) bes membuang proton daripada karbon di sebelah kumpulan penyingkir manakala C=C terbentuk dan kumpulan penyingkir berlepas, semuanya serentak.</p>
      <div class="eq">${tex(String.raw`\text{rate} = k\,[\text{RX}]\,[\text{base}]`)}</div>
      <p><b>Anti-periplanar.</b> H dan kumpulan penyingkir terletak dalam satu satah pada sisi bertentangan ikatan C–C. Kemudian orbital C–H sejajar untuk mengalir ke dalam orbital antiikatan C–Br, dan dua orbital yang tinggal menjadi ikatan π. Dalam sikloheksana kedua-duanya mesti paksi.</p>
      <p><b>Ikatan C–H putus dalam langkah perlahan.</b> Menukar H itu dengan deuterium melambatkan tindak balas ${M.E2.kie} kali (kesan isotop deuterium).</p>
      <p><b>Petua Zaitsev.</b> Apabila bes boleh mengambil H daripada lebih daripada satu karbon, alkena yang lebih terganti (lebih stabil) biasanya menang. 2-Bromo-2-metilbutana dengan natrium etoksida menghasilkan ${M.ZAITSEV.ethoxide.more}% 2-metilbut-2-ena dan ${M.ZAITSEV.ethoxide.less}% 2-metilbut-1-ena.</p>
      <p>Bes yang besar, kalium tert-butoksida, mencapai CH<sub>3</sub> yang lebih terdedah dengan lebih mudah dan membalikkannya: ${M.ZAITSEV.tbutoxide.less}% alkena yang kurang terganti (hasil Hofmann).</p>`,
    cam: { target: [ST.e2, -1.2, 0], az: 0, el: 8, dist: 32 }, lit: 'anti', look: {}, scene: 'e2',
    fig: "E2: penyingkiran anti-periplanar",
  },
  {
    kicker: '5.6', title: "E1, dan memilih laluan", sub: "apa yang ditentukan oleh substrat dan reagen",
    body: `
      <p class="lede"><b>E1</b> bermula seperti SN1: kumpulan penyingkir mengion dalam langkah perlahan (kadar = <i>k</i>[RX]). Kemudian bes lemah, selalunya pelarut, mengambil proton di sebelah karbokation dan ikatan π terbentuk. Ia mengikut petua Zaitsev, dan bersaing dengan SN1, bertambah pada suhu yang lebih tinggi.</p>
      <p><b>Mekanisme yang mana?</b> Mulakan daripada substrat, kemudian reagen:</p>
      <table class="data">
        <tr><th>substrat</th><th>bes kuat (HO<sup>−</sup>, RO<sup>−</sup>)</th><th>nukleofil baik, bes lemah (I<sup>−</sup>, CN<sup>−</sup>, RS<sup>−</sup>)</th><th>lemah (H<sub>2</sub>O, ROH)</th></tr>
        <tr><td>metil</td><td>SN2</td><td>SN2</td><td>perlahan atau tiada</td></tr>
        <tr><td>primer</td><td>SN2 (E2 dengan bes yang besar)</td><td>SN2</td><td>perlahan atau tiada</td></tr>
        <tr><td>sekunder</td><td>kebanyakannya E2</td><td>SN2</td><td>SN1 dan E1, perlahan</td></tr>
        <tr><td>tertier</td><td>E2</td><td>SN1 dan E1</td><td>SN1 dan E1</td></tr>
      </table>
      <p>Haba menggalakkan penyingkiran berbanding penukargantian, kerana penyingkiran menghasilkan lebih banyak molekul daripada yang digunakan.</p>`,
    cam: { target: [ST.e1, 0.2, 0], az: 30, el: 22, dist: 26 }, lit: 'proton', look: {}, scene: 'e1',
    fig: "E1: proton meninggalkan karbokation",
  },
];

const sn2u = s => M.sn2At(M.tOf(s, 'sn2')).u, sn1u = s => M.sn1At(M.tOf(s, 'sn1')).u;
export const PLATES = {
  substrate: { text: "Bromometana (C dengan tiga H dan Br, biru) dengan hidroksida (O, merah) masuk dari belakang.", facts: s => [['now', M.SN2.states[Math.round(sn2u(s))]], ["hukum kadar", 'k[RX][Nu⁻]']] },
  nu: { text: "Anak panah melengkung: pasangan elektron tunggal O membentuk ikatan C–O; pasangan C–Br meninggalkan bersama bromida.", facts: () => [['arrows', '2'], ['steps', '1']] },
  sn2e: { text: "Tenaga sepanjang tindak balas: satu keadaan peralihan, tiada perantaraan.", facts: s => [['progress', `${(50 * sn2u(s)).toFixed(0)}%`]] },
  sub0: { text: "Bromometana: tiada apa yang menghalang belakang karbon.", facts: () => [['SN2', 'fastest']] },
  sub1: { text: "Bromoetana, halida primer: satu metil berhampiran belakang, masih cepat.", facts: () => [['SN2', 'fast']] },
  sub2: { text: "2-Bromopropana, halida sekunder: dua metil menyesakkan belakang.", facts: () => [['SN2', 'slow']] },
  tbu: { text: "tert-Butil bromida: tiga metil mendinding belakang karbon. Tiada SN2.", facts: () => [['SN2', 'none'], ['SN1', 'fast']] },
  nucleophiles: { text: "Seberapa cepat setiap nukleofil menyesarkan bromida daripada CH₃Br, relatif kepada air, pada skala log.", facts: () => M.NUC.filter((_, k) => k % 2 === 0).map(x => [x.name, n(x.rate)]) },
  hydroxide: { text: "Hidroksida: anion, jauh lebih kuat sebagai nukleofil daripada air.", facts: () => [["kadar relatif", n(ho)]] },
  tbubr: { text: "tert-Butil bromida dalam air. Mula-mula ikatan C–Br putus dengan sendirinya; kemudian molekul air menambah kepada kation.", facts: s => [['now', M.SN1.states[Math.round(sn1u(s))]], ["hukum kadar", 'k[RX]']] },
  cation: { text: "Kation tert-butil: rata, sp², dengan orbital p kosong terbuka di atas dan di bawah.", facts: () => [['charge', "+1 pada C"], ['faces', "2, sama terbuka"]] },
  sn1e: { text: "Tenaga sepanjang tindak balas: bonggol pertama, pengionan, yang tertinggi; karbokation berada di lembah.", facts: () => [["langkah perlahan", 'ionization']] },
  methyl: { text: "Kation metil: tiada ikatan C–H berjiran untuk membantu. Terlalu tidak stabil untuk terbentuk dalam larutan.", facts: () => [["C–H di sebelah C⁺", '0']] },
  primary: { text: "Kation etil, primer: satu kumpulan metil, tiga ikatan C–H di sebelah.", facts: () => [["C–H di sebelah C⁺", '3']] },
  secondary: { text: "Kation isopropil, sekunder: enam ikatan C–H berjiran.", facts: () => [["C–H di sebelah C⁺", '6']] },
  tertiary: { text: "Kation tert-butil, tertier: sembilan ikatan C–H berjiran, yang paling stabil daripada keempat-empatnya.", facts: () => [["C–H di sebelah C⁺", '9']] },
  p0: { text: "Orbital p kosong kation metil.", facts: () => [] },
  p1: { text: "Orbital p kosong kation etil.", facts: () => [] },
  p2: { text: "Orbital p kosong kation isopropil.", facts: () => [] },
  p: { text: "Orbital p kosong kation tert-butil: ikatan C–H pada tiga metil menyalurkan ketumpatan elektron ke dalamnya.", facts: () => [] },
  count: { text: "Ikatan C–H pada karbon di sebelah karbon berkation, tiga bagi setiap kumpulan alkil.", facts: () => M.CATIONS.map(c => [c.name, `${M.neighborCH(c.alkyls)}`]) },
  bromoethane: { text: "Bromoetana dengan hidroksida. H yang diambil oleh bes (biru) ialah anti-periplanar kepada Br.", facts: () => [["dihedral H–C–C–Br", '180°'], ["hukum kadar", 'k[RX][base]']] },
  anti: { text: "Tiga anak panah dalam satu langkah: bes mengambil H, pasangan C–H menjadi ikatan π, pasangan C–Br meninggalkan bersama Br.", facts: () => [["kesan isotop", `${M.E2.kie}`]] },
  e2e: { text: "Tenaga sepanjang tindak balas: satu langkah, seperti SN2.", facts: () => [] },
  tbucation: { text: "Kation tert-butil dan molekul air yang bertindak sebagai bes.", facts: () => [['product', '2-methylpropene']] },
  proton: { text: "Orbital p kosong. Ikatan C–H yang sejajar dengannya melepaskan pasangannya untuk membentuk ikatan π.", facts: () => [] },
  arrows: { text: "Dua anak panah: pasangan elektron tunggal air mengambil proton; pasangan C–H membentuk C=C.", facts: () => [["hukum kadar", "k[RX]: pengionan sebelumnya yang perlahan"]] },
};
