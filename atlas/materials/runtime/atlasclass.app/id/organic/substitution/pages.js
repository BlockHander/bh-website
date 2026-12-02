// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const n = x => x.toLocaleString('en-US');
const ho = M.NUC.find(x => x.name === 'HO⁻').rate, iod = M.NUC.find(x => x.name === 'I⁻').rate, cl = M.NUC.find(x => x.name === 'Cl⁻').rate;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Substitusi dan eliminasi", sub: "apa yang terjadi pada karbon yang membawa gugus pergi",
    body: `
      <p class="lede">Karbon yang terikat pada halogen sedikit positif, dan halida dapat pergi membawa elektron ikatan. Dua hal dapat terjadi selanjutnya: <b>nukleofil</b> mengambil tempat halida (substitusi), atau <b>basa</b> menarik lepas H tetangga dan terbentuk ikatan rangkap dua (eliminasi).</p>
      <p>Gambar memperlihatkan kasus paling sederhana: hidroksida menggantikan bromida pada bromometana, dalam satu langkah yang mulus.</p>
      <p>Setiap jenis hadir dalam dua mekanisme, dinamai menurut apa yang terlibat dalam langkah lambat: <b>SN2</b> dan <b>E2</b> (dua spesi, satu langkah), <b>SN1</b> dan <b>E1</b> (satu spesi, melalui karbokation). Bab ini membahas masing-masing, apa yang menentukan lajunya, dan bagaimana mengetahui mana yang akan ditempuh oleh substrat dan pereaksi tertentu.</p>`,
    cam: { target: [ST.sn2, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'nu', look: {}, scene: 'sn2',
    fig: "Reaksi SN2",
  },
  {
    kicker: '5.1', title: "Reaksi SN2", sub: "satu langkah, dari belakang",
    body: `
      <p class="lede"><b>SN2</b> berarti substitusi, nukleofilik, bimolekuler. Pasangan elektron bebas nukleofil menyerang karbon saat gugus pergi berangkat, semuanya dalam satu langkah.</p>
      <div class="eq">${tex(String.raw`\text{HO}^- + \text{CH}_3\text{Br} \longrightarrow \text{CH}_3\text{OH} + \text{Br}^-`)}</div>
      <p><b>Serangan dari belakang.</b> Nukleofil datang dari sisi yang berlawanan dengan gugus pergi, menuju orbital antiikatan C–Br. Pada <b>keadaan transisi</b> karbon sebagian terikat pada keduanya, dengan tiga gugus lainnya datar di antara keduanya.</p>
      <p><b>Inversi.</b> Ketiga gugus terbalik seperti payung tertiup angin. Pada stereosenter, konfigurasi terbalik (<b>inversi Walden</b>): (R)-2-bromobutana dan hidroksida menghasilkan (S)-2-butanol.</p>
      <p><b>Kinetika.</b> Kedua spesi berada dalam satu keadaan transisi, sehingga laju bergantung pada keduanya:</p>
      <div class="eq">${tex(String.raw`\text{rate} = k\,[\text{RX}]\,[\text{Nu}^-]`)}</div>
      <p>Gandakan salah satu konsentrasi dan laju menjadi dua kali lipat. Profil energinya berpuncak satu dan tanpa zat antara.</p>`,
    cam: { target: [ST.sn2, -0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'substrate', look: {}, scene: 'sn2',
    fig: "SN2: serangan dari belakang dan inversi",
  },
  {
    kicker: '5.2', title: "Apa yang membuat SN2 cepat", sub: "substrat, nukleofil, gugus pergi, pelarut",
    body: `
      <p class="lede">Empat hal menentukan laju SN2.</p>
      <p><b>Substrat.</b> Nukleofil harus mencapai bagian belakang karbon. Setiap gugus alkil di sana menghalangi: metil &gt; primer &gt; sekunder, dan halida tersier sama sekali tidak bereaksi melalui SN2. Halida vinil dan aril juga tidak.</p>
      <p><b>Nukleofil.</b> Dengan CH<sub>3</sub>Br, relatif terhadap air (batang, skala log): hidroksida ${n(ho)}, klorida ${n(cl)}, iodida ${n(iod)}. Anion mengalahkan asam konjugatnya yang netral (HO<sup>−</sup> di atas H<sub>2</sub>O), dan dalam air atau alkohol atom yang lebih besar dan lebih mudah terpolarisasi menang (I<sup>−</sup> di atas Cl<sup>−</sup>).</p>
      <p><b>Gugus pergi.</b> Gugus pergi yang baik adalah basa lemah, stabil dengan sendirinya: TsO<sup>−</sup> (tosilat) &gt; I<sup>−</sup> &gt; Br<sup>−</sup> &gt; Cl<sup>−</sup>. F<sup>−</sup>, HO<sup>−</sup>, RO<sup>−</sup>, dan NH<sub>2</sub><sup>−</sup> terlalu basa untuk pergi; alkohol baru bereaksi setelah OH-nya diprotonasi atau diubah menjadi tosilat.</p>
      <p><b>Pelarut.</b> Air dan alkohol membentuk ikatan hidrogen dengan nukleofil anionik dan memperlambatnya. Pelarut aprotik polar (DMSO, DMF, asetonitril) melarutkan garam tanpa mengurung anionnya: azida dengan 1-bromobutana berjalan ${n(M.SOLVENT.aprotic)} kali lebih cepat dalam HMPA daripada dalam metanol.</p>`,
    cam: { target: [ST.steric, -0.6, 0], az: 0, el: 6, dist: 44 }, lit: 'tbu', look: {}, scene: 'steric',
    fig: "Desakan dan nukleofil",
  },
  {
    kicker: '5.3', title: "Reaksi SN1", sub: "dua langkah, melalui karbokation",
    body: `
      <p class="lede"><b>SN1</b>: substitusi, nukleofilik, unimolekuler. Gugus pergi pergi lebih dulu, dengan sendirinya; nukleofil beradisi ke karbokation sesudahnya.</p>
      <ol>
        <li><b>Ionisasi</b> (lambat): (CH<sub>3</sub>)<sub>3</sub>C–Br → (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup> + Br<sup>−</sup>.</li>
        <li><b>Penangkapan</b> (cepat): air beradisi ke karbokation, lalu melepas proton menghasilkan alkohol.</li>
      </ol>
      <p>Hanya substrat yang ada pada langkah lambat, sehingga</p>
      <div class="eq">${tex(String.raw`\text{rate} = k\,[\text{RX}]`)}</div>
      <p>dan konsentrasi nukleofil tidak berpengaruh. Profilnya memiliki dua puncak dengan karbokation di lembah di antaranya.</p>
      <p><b>Stereokimia.</b> Karbokation datar, sehingga nukleofil dapat beradisi ke kedua sisi: stereosenter menghasilkan campuran kedua konfigurasi, mendekati rasemat, sering dengan sedikit kelebihan inversi karena halida yang pergi masih melindungi sisi depan.</p>
      <p><b>Apa yang mendukung SN1</b> kebalikan dari SN2: substrat tersier (dengan air, tert-butil bromida bereaksi lebih dari ${n(M.SN1_FACTOR.vsMethyl)} kali lebih cepat daripada CH<sub>3</sub>Br), nukleofil lemah seperti air dan alkohol, dan pelarut protik polar yang menstabilkan ion: tert-butil klorida terionisasi ${n(M.SN1_FACTOR.solvent)} kali lebih cepat dalam air daripada dalam etanol.</p>`,
    cam: { target: [ST.sn1, -0.6, 0], az: 0, el: 8, dist: 32 }, lit: 'cation', look: {}, scene: 'sn1',
    fig: "SN1: ionisasi, lalu penangkapan",
  },
  {
    kicker: '5.4', title: "Karbokation", sub: "kestabilan dan penataan ulang",
    body: `
      <p class="lede">Karbon karbokation adalah sp², datar, dengan <b>orbital p kosong</b>. Apa pun yang menyuplai rapatan elektron kepadanya menstabilkan kation itu:</p>
      <div class="eq">${tex(String.raw`3^\circ > 2^\circ > 1^\circ > \text{methyl}`)}</div>
      <p><b>Hiperkonjugasi.</b> Ikatan C–H pada karbon tetangga, sejajar dengan orbital kosong, membagi sedikit pasangan elektronnya dengannya. Setiap metil menawarkan tiga ikatan seperti itu: kation tersier memiliki ${M.neighborCH(3)}, kation metil tidak ada (batang). Gugus alkil juga mendorong rapatan masuk melalui ikatan σ (induksi).</p>
      <p><b>Resonansi</b> membantu paling besar. Kation alilik atau benzilik menyebarkan muatannya ke beberapa karbon: kation alilik primer kira-kira sama stabilnya dengan kation alkil sekunder.</p>
      <p><b>Postulat Hammond.</b> Keadaan transisi suatu langkah menanjak menyerupai produk berenergi tinggi. Jadi apa yang menstabilkan karbokation juga menurunkan penghalang untuk membentuknya: makin stabil kation, makin cepat SN1 dan E1.</p>
      <p><b>Penataan ulang.</b> Karbokation di samping karbon yang dapat menampung muatan lebih baik dapat menggeser hidrogen (bersama pasangan elektronnya, <b>pergeseran hidrida</b>) atau metil ke seberang: kation sekunder di samping C–H tersier menjadi kation tersier. Produk SN1 dan E1 sering berasal dari kation yang telah menata ulang.</p>`,
    cam: { target: [ST.cation, -0.6, 0], az: 0, el: 8, dist: 44 }, lit: 'p', look: {}, scene: 'cation',
    fig: "Karbokation dari metil sampai tersier",
  },
  {
    kicker: '5.5', title: "Reaksi E2", sub: "satu langkah, dan aturan Zaitsev",
    body: `
      <p class="lede">Pada <b>E2</b> (eliminasi, bimolekuler) basa melepas proton dari karbon di samping gugus pergi sementara C=C terbentuk dan gugus pergi berangkat, semuanya sekaligus.</p>
      <div class="eq">${tex(String.raw`\text{rate} = k\,[\text{RX}]\,[\text{base}]`)}</div>
      <p><b>Anti-periplanar.</b> H dan gugus pergi berada pada satu bidang di sisi berlawanan dari ikatan C–C. Dengan begitu orbital C–H sejajar untuk mengalir ke orbital antiikatan C–Br, dan kedua orbital yang tersisa menjadi ikatan π. Pada sikloheksana keduanya harus aksial.</p>
      <p><b>Ikatan C–H putus pada langkah lambat.</b> Mengganti H itu dengan deuterium memperlambat reaksi ${M.E2.kie} kali (efek isotop deuterium).</p>
      <p><b>Aturan Zaitsev.</b> Ketika basa dapat mengambil H dari lebih dari satu karbon, alkena yang lebih tersubstitusi (lebih stabil) biasanya menang. 2-Bromo-2-metilbutana dengan natrium etoksida menghasilkan ${M.ZAITSEV.ethoxide.more}% 2-metil-2-butena dan ${M.ZAITSEV.ethoxide.less}% 2-metil-1-butena.</p>
      <p>Basa yang besar, kalium tert-butoksida, lebih mudah menjangkau CH<sub>3</sub> yang lebih terbuka dan membalikkannya: ${M.ZAITSEV.tbutoxide.less}% alkena yang kurang tersubstitusi (produk Hofmann).</p>`,
    cam: { target: [ST.e2, -1.2, 0], az: 0, el: 8, dist: 32 }, lit: 'anti', look: {}, scene: 'e2',
    fig: "E2: eliminasi anti-periplanar",
  },
  {
    kicker: '5.6', title: "E1, dan memilih jalur", sub: "apa yang ditentukan oleh substrat dan pereaksi",
    body: `
      <p class="lede"><b>E1</b> dimulai seperti SN1: gugus pergi terionisasi pada langkah lambat (laju = <i>k</i>[RX]). Lalu basa lemah, sering pelarutnya, mengambil proton di samping karbokation dan ikatan π terbentuk. Ia mengikuti aturan Zaitsev, dan bersaing dengan SN1, makin unggul pada suhu lebih tinggi.</p>
      <p><b>Mekanisme yang mana?</b> Mulailah dari substrat, lalu pereaksi:</p>
      <table class="data">
        <tr><th>substrat</th><th>basa kuat (HO<sup>−</sup>, RO<sup>−</sup>)</th><th>nukleofil baik, basa lemah (I<sup>−</sup>, CN<sup>−</sup>, RS<sup>−</sup>)</th><th>lemah (H<sub>2</sub>O, ROH)</th></tr>
        <tr><td>metil</td><td>SN2</td><td>SN2</td><td>lambat atau tidak ada</td></tr>
        <tr><td>primer</td><td>SN2 (E2 dengan basa besar)</td><td>SN2</td><td>lambat atau tidak ada</td></tr>
        <tr><td>sekunder</td><td>kebanyakan E2</td><td>SN2</td><td>SN1 dan E1, lambat</td></tr>
        <tr><td>tersier</td><td>E2</td><td>SN1 dan E1</td><td>SN1 dan E1</td></tr>
      </table>
      <p>Panas mendukung eliminasi dibandingkan substitusi, karena eliminasi menghasilkan lebih banyak molekul daripada yang dipakainya.</p>`,
    cam: { target: [ST.e1, 0.2, 0], az: 30, el: 22, dist: 26 }, lit: 'proton', look: {}, scene: 'e1',
    fig: "E1: proton lepas dari karbokation",
  },
];

const sn2u = s => M.sn2At(M.tOf(s, 'sn2')).u, sn1u = s => M.sn1At(M.tOf(s, 'sn1')).u;
export const PLATES = {
  substrate: { text: "Bromometana (C dengan tiga H dan Br, biru) dengan hidroksida (O, merah) datang dari belakang.", facts: s => [['now', M.SN2.states[Math.round(sn2u(s))]], ["hukum laju", 'k[RX][Nu⁻]']] },
  nu: { text: "Panah lengkung: pasangan elektron bebas O membentuk ikatan C–O; pasangan C–Br pergi bersama bromida.", facts: () => [['arrows', '2'], ['steps', '1']] },
  sn2e: { text: "Energi sepanjang reaksi: satu keadaan transisi, tanpa zat antara.", facts: s => [['progress', `${(50 * sn2u(s)).toFixed(0)}%`]] },
  sub0: { text: "Bromometana: tak ada yang menghalangi bagian belakang karbon.", facts: () => [['SN2', 'fastest']] },
  sub1: { text: "Bromoetana, halida primer: satu metil di dekat bagian belakang, tetap cepat.", facts: () => [['SN2', 'fast']] },
  sub2: { text: "2-Bromopropana, halida sekunder: dua metil mendesak bagian belakang.", facts: () => [['SN2', 'slow']] },
  tbu: { text: "tert-Butil bromida: tiga metil menutup bagian belakang karbon. Tidak ada SN2.", facts: () => [['SN2', 'none'], ['SN1', 'fast']] },
  nucleophiles: { text: "Seberapa cepat setiap nukleofil menggantikan bromida dari CH₃Br, relatif terhadap air, pada skala log.", facts: () => M.NUC.filter((_, k) => k % 2 === 0).map(x => [x.name, n(x.rate)]) },
  hydroxide: { text: "Hidroksida: anion, jauh lebih kuat sebagai nukleofil daripada air.", facts: () => [["laju relatif", n(ho)]] },
  tbubr: { text: "tert-Butil bromida dalam air. Pertama ikatan C–Br putus dengan sendirinya; lalu molekul air beradisi ke kation.", facts: s => [['now', M.SN1.states[Math.round(sn1u(s))]], ["hukum laju", 'k[RX]']] },
  cation: { text: "Kation tert-butil: datar, sp², dengan orbital p kosong yang terbuka di atas dan di bawah.", facts: () => [['charge', "+1 pada C"], ['faces', "2, sama-sama terbuka"]] },
  sn1e: { text: "Energi sepanjang reaksi: puncak pertama, ionisasi, adalah yang tertinggi; karbokation berada di lembah.", facts: () => [["langkah lambat", 'ionization']] },
  methyl: { text: "Kation metil: tak ada ikatan C–H tetangga yang membantu. Terlalu tidak stabil untuk terbentuk dalam larutan.", facts: () => [["C–H di samping C⁺", '0']] },
  primary: { text: "Kation etil, primer: satu gugus metil, tiga ikatan C–H di sebelahnya.", facts: () => [["C–H di samping C⁺", '3']] },
  secondary: { text: "Kation isopropil, sekunder: enam ikatan C–H tetangga.", facts: () => [["C–H di samping C⁺", '6']] },
  tertiary: { text: "Kation tert-butil, tersier: sembilan ikatan C–H tetangga, yang paling stabil dari keempatnya.", facts: () => [["C–H di samping C⁺", '9']] },
  p0: { text: "Orbital p kosong pada kation metil.", facts: () => [] },
  p1: { text: "Orbital p kosong pada kation etil.", facts: () => [] },
  p2: { text: "Orbital p kosong pada kation isopropil.", facts: () => [] },
  p: { text: "Orbital p kosong pada kation tert-butil: ikatan C–H pada ketiga metil menyalurkan rapatan elektron ke dalamnya.", facts: () => [] },
  count: { text: "Ikatan C–H pada karbon di samping karbon kationik, tiga per gugus alkil.", facts: () => M.CATIONS.map(c => [c.name, `${M.neighborCH(c.alkyls)}`]) },
  bromoethane: { text: "Bromoetana dengan hidroksida. H yang diambil basa (biru) anti-periplanar terhadap Br.", facts: () => [["dihedral H–C–C–Br", '180°'], ["hukum laju", 'k[RX][base]']] },
  anti: { text: "Tiga panah dalam satu langkah: basa mengambil H, pasangan C–H menjadi ikatan π, pasangan C–Br pergi bersama Br.", facts: () => [["efek isotop", `${M.E2.kie}`]] },
  e2e: { text: "Energi sepanjang reaksi: satu langkah, seperti SN2.", facts: () => [] },
  tbucation: { text: "Kation tert-butil dan molekul air yang bertindak sebagai basa.", facts: () => [['product', '2-methylpropene']] },
  proton: { text: "Orbital p kosong. Ikatan C–H yang sejajar dengannya melepaskan pasangan elektronnya untuk membentuk ikatan π.", facts: () => [] },
  arrows: { text: "Dua panah: pasangan elektron bebas air mengambil proton; pasangan C–H membentuk C=C.", facts: () => [["hukum laju", "k[RX]: ionisasi sebelumnya lambat"]] },
};
