// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const dH = k => M.HYDRO.find(h => h.key === k).dH;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Alkena dan alkuna", sub: "adisi pada ikatan π",
    body: `
      <p class="lede">Ikatan rangkap dua C=C adalah ikatan σ ditambah ikatan π, dan elektron π berada di atas dan di bawah bidang, terbuka. Elektrofil, yaitu zat yang menginginkan elektron, menyerangnya. Ikatan π putus dan dua ikatan σ baru terbentuk: sebuah <b>adisi</b>.</p>
      <p>Gambar memperlihatkan HBr beradisi ke propena. H menuju satu karbon, Br menuju karbon lainnya, dan siapa menuju ke mana bukan soal untung-untungan.</p>
      <p>Bab ini membahas kestabilan alkena, adisi HX dan air (serta mengapa H menuju tempat tertentu), adisi halogen, adisi dari satu sisi, pemutusan ikatan rangkap dua, dan ikatan rangkap tiga pada alkuna.</p>`,
    cam: { target: [ST.hbr, -0.6, 0], az: 0, el: 24, dist: 34 }, lit: 'arrows', look: {}, scene: 'hbr',
    fig: "HBr beradisi ke propena",
  },
  {
    kicker: '6.1', title: "Kestabilan alkena", sub: "kalor hidrogenasi",
    body: `
      <p class="lede">Adisi H<sub>2</sub> ke C=C melepaskan kalor. Setiap alkena yang terhidrogenasi menjadi alkana yang sama berakhir pada energi yang sama, sehingga kalor yang dilepaskan membandingkan kestabilan alkena-alkena itu: <b>kalor lebih sedikit, lebih stabil</b>.</p>
      <p>Batang-batangnya, dalam kJ/mol: etilena ${dH('ethene')}, propena ${dH('propene')}, cis-2-butena ${dH('cisbutene')}, trans-2-butena ${dH('transbutene')}, alkena tersubstitusi tri ${dH('trisub')}, alkena tersubstitusi tetra ${dH('tetrasub')}.</p>
      <p><b>Makin banyak gugus alkil pada C=C, makin stabil.</b> Gugus alkil menyumbangkan rapatan elektron ke karbon sp² (hiperkonjugasi), dan ikatan sp²–sp³ lebih kuat daripada ikatan sp³–sp³.</p>
      <p><b>Trans mengalahkan cis</b> sekitar ${M.cisTrans()} kJ/mol untuk 2-butena: pada isomer cis kedua metil saling berdesakan di sisi yang sama.</p>
      <p>Dengan menghitung gugus alkil pada ikatan rangkap dua, urutannya adalah</p>
      <div class="eq">${tex(String.raw`\text{tetra} > \text{tri} > \text{di} > \text{mono} > \text{unsubstituted}`)}</div>`,
    cam: { target: [ST.heat, -0.4, 0], az: 0, el: 6, dist: 34 }, lit: 'this', look: {}, scene: 'heat',
    fig: "Kalor hidrogenasi",
  },
  {
    kicker: '6.2', title: "Adisi HX", sub: "Aturan Markovnikov",
    body: `
      <p class="lede">HBr, HCl, dan HI beradisi dalam dua langkah. Elektron π mengambil H<sup>+</sup>, meninggalkan karbokation; halida kemudian berikatan dengannya.</p>
      <p><b>Aturan Markovnikov.</b> H menuju karbon alkena yang sudah memiliki lebih banyak H, sehingga halogen berakhir pada karbon yang lebih tersubstitusi. Propena menghasilkan 2-bromopropana, bukan 1-bromopropana.</p>
      <p><b>Mengapa.</b> Menambahkan H ke ujung CH<sub>2</sub> menyisakan karbokation <b>sekunder</b>; menambahkannya ke karbon tengah akan menyisakan karbokation <b>primer</b>. Kation sekunder lebih stabil, dan menurut postulat Hammond langkah yang membentuknya memiliki penghalang yang lebih rendah (profil energi: tinta, dibandingkan biru).</p>
      <p>Pernyataan modernnya: elektrofil beradisi sedemikian rupa sehingga terbentuk karbokation yang lebih stabil.</p>
      <p><b>Penataan ulang</b> terjadi di sini seperti pada SN1: jika pergeseran hidrida atau metil mengubah kation pertama menjadi yang lebih stabil, sebagian produk berasal dari kation yang bergeser.</p>
      <p><b>Pengecualian.</b> HBr dengan peroksida beradisi ke arah sebaliknya (anti-Markovnikov) melalui rantai radikal, karena di sana atom Br beradisi lebih dulu.</p>`,
    cam: { target: [ST.hbr, -0.8, 0], az: 0, el: 24, dist: 34 }, lit: 'paths', look: {}, scene: 'hbr',
    fig: "Adisi Markovnikov HBr",
  },
  {
    kicker: '6.3', title: "Adisi air", sub: "tiga jalur menuju alkohol",
    body: `
      <p class="lede">Alkena ditambah air menghasilkan alkohol, melalui tiga jalur baku yang berbeda dalam tempat OH berakhir dan apakah kerangka karbon dapat menata ulang.</p>
      <ul>
        <li><b>Hidrasi berkatalis asam</b> (H<sub>2</sub>O, H<sub>2</sub>SO<sub>4</sub>): melalui karbokation, sehingga Markovnikov, dan penataan ulang dapat terjadi.</li>
        <li><b>Oksimerkurasi–demerkurasi</b> (Hg(OAc)<sub>2</sub>, H<sub>2</sub>O, lalu NaBH<sub>4</sub>): ion merkurinium berjembatan, bukan karbokation bebas. Markovnikov, tanpa penataan ulang.</li>
        <li><b>Hidroborasi–oksidasi</b> (BH<sub>3</sub>, lalu H<sub>2</sub>O<sub>2</sub>, NaOH): B dan H beradisi bersama dari satu sisi (<b>syn</b>), B ke karbon yang kurang terhalang. Oksidasi menempatkan OH di tempat B berada, dengan geometri yang sama: <b>non-Markovnikov</b>.</li>
      </ul>
      <p>Dari propena, dua jalur pertama menghasilkan 2-propanol dan hidroborasi menghasilkan 1-propanol.</p>`,
    cam: { target: [ST.hyd, 0, 0], az: 0, el: 6, dist: 37 }, lit: 'routes', look: {}, scene: 'hyd',
    fig: "Markovnikov atau bukan",
  },
  {
    kicker: '6.4', title: "Adisi halogen", sub: "ion bromonium, dan adisi anti",
    body: `
      <p class="lede">Br<sub>2</sub> dan Cl<sub>2</sub> beradisi ke C=C menghasilkan 1,2-dihalida. Saat Br<sub>2</sub> mendekat, elektron π mendorong ke arahnya, satu Br berikatan dan yang lain pergi sebagai Br<sup>−</sup>.</p>
      <p>Bromin yang berikatan menjembatani kedua karbon: <b>ion bromonium</b> beranggota tiga, bukan karbokation terbuka. Ia menutupi satu sisi bekas ikatan rangkap dua.</p>
      <p>Bromida kemudian menyerang sebuah karbon dari <b>sisi seberang</b>, seperti pada SN2, membuka cincin itu. Kedua Br berakhir pada sisi yang berlawanan: <b>adisi anti</b>. Sikloheksena hanya menghasilkan trans-1,2-dibromosikloheksana.</p>
      <p><b>Dalam air</b> pelarut, yang jumlahnya sangat berlebih, membuka ion bromonium menggantikan bromida: terbentuk <b>halohidrin</b>, Br dan OH anti, dengan OH pada karbon yang lebih tersubstitusi (karbon itu menanggung lebih banyak muatan positif).</p>`,
    cam: { target: [ST.br2, 1.0, 0], az: 24, el: 14, dist: 31 }, lit: 'ethylene', look: {}, scene: 'br2',
    fig: "Adisi anti Br₂",
  },
  {
    kicker: '6.5', title: "Adisi syn dan pemutusan", sub: "hidrogenasi, epoksida, diol, ozonolisis",
    body: `
      <p class="lede">Beberapa pereaksi memasukkan kedua gugus baru dari sisi yang sama: <b>adisi syn</b>.</p>
      <ul>
        <li><b>Hidrogenasi</b> (H<sub>2</sub> dengan Pd, Pt, atau Ni). Logam memecah H<sub>2</sub> menjadi atom H pada permukaannya; alkena berbaring datar di atasnya dan mengambil keduanya dari bawah.</li>
        <li><b>Epoksidasi</b> (peroksiasam seperti mCPBA): satu O beradisi ke C=C, membentuk cincin beranggota tiga. Membuka epoksida dengan air dan asam menghasilkan diol anti.</li>
        <li><b>Dihidroksilasi</b> (OsO<sub>4</sub>, lalu NaHSO<sub>3</sub>): dua OH, syn, melalui osmat siklik.</li>
      </ul>
      <p><b>Ozonolisis</b> memotong ikatan rangkap dua seluruhnya. O<sub>3</sub>, lalu pereduksi lemah (Zn atau (CH<sub>3</sub>)<sub>2</sub>S), mengubah setiap karbon alkena menjadi C=O: 2-metil-2-butena menghasilkan aseton dan asetaldehida. Membaca balik potongan-potongan karbonilnya memberi tahu di mana ikatan rangkap dua itu berada.</p>`,
    cam: { target: [ST.h2, 0.6, 0], az: 20, el: 16, dist: 28 }, lit: 'metal', look: {}, scene: 'h2',
    fig: "Hidrogenasi pada permukaan logam",
  },
  {
    kicker: '6.6', title: "Alkuna", sub: "dua ikatan π, dan satu H yang bersifat asam",
    body: `
      <p class="lede">Ikatan rangkap tiga C≡C terdiri dari satu ikatan σ dan dua ikatan π, dengan kedua karbon berhibridisasi sp dan linear. Alkuna menjalani sebagian besar adisi yang dijalani alkena, sering kali dua kali.</p>
      <p><b>Reduksi, berhenti di tengah jalan.</b> H<sub>2</sub> dengan <b>katalis Lindlar</b> (Pd yang diracuni timbal dan kuinolin) menambahkan satu H<sub>2</sub>, syn: alkena <b>cis</b>. <b>Natrium dalam amonia cair</b> menambahkan elektron, proton, elektron, proton; zat antara menata diri dengan gugus-gugusnya berjauhan: alkena <b>trans</b>. Pd dan H<sub>2</sub> biasa berjalan sampai alkana.</p>
      <p><b>Hidrasi</b> (H<sub>2</sub>O, H<sub>2</sub>SO<sub>4</sub>, HgSO<sub>4</sub>) menghasilkan enol, yang menjadi keton; alkuna terminal menghasilkan metil keton.</p>
      <p><b>Alkuna terminal bersifat asam.</b> ≡C–H memiliki pKa sekitar ${M.ALKYNE.pKa.ethyne}, dibandingkan ${M.ALKYNE.pKa.ethene} untuk C–H alkena: orbital sp yang menampung pasangan elektron separuhnya orbital s, dekat dengan inti. NaNH<sub>2</sub> (pKa amonia adalah ${M.ALKYNE.pKa.ammonia}) melepaskannya, dan anion asetilida adalah nukleofil yang membentuk ikatan C–C baru dengan alkil halida primer melalui SN2.</p>`,
    cam: { target: [ST.alkyne, 0, 0], az: 0, el: 6, dist: 37 }, lit: 'reduce', look: {}, scene: 'alkyne',
    fig: "Alkuna menjadi alkena cis atau trans",
  },
];

const hbrU = s => M.hbrAt(M.tOf(s, 'hbr')).u;
export const PLATES = {
  bars: { text: "Kalor yang dilepaskan saat H₂ beradisi ke setiap alkena. Semuanya berakhir sebagai alkana, jadi kalor yang lebih sedikit berarti alkena itu mulai dari tingkat yang lebih rendah: lebih stabil.", facts: () => M.HYDRO.filter((_, k) => k % 2 === 0).map(h => [h.name, `${h.dH} kJ/mol`]) },
  this: { text: "Alkena yang ditampilkan di atas, dan kalor hidrogenasinya.", facts: s => { const k = M.heatAt(M.tOf(s, 'heat')).i; return [['alkene', M.HYDRO[k].name], ['ΔH', `${M.HYDRO[k].dH} kJ/mol`]]; } },
  ...Object.fromEntries(M.HYDRO.map(h => [h.key, { text: `${h.name[0].toUpperCase() + h.name.slice(1)}, dengan jumlah gugus alkil pada ikatan rangkap (karbon berwarna merah): ${h.subs}.`, facts: () => [["kalor hidrogenasi", `${h.dH} kJ/mol`]] }])),
  hbr: { text: "Propena dan HBr. H (merah) beradisi ke ujung CH₂; Br (biru) berakhir pada karbon tengah.", facts: s => [['now', M.HBR.states[Math.round(hbrU(s))]], ['product', '2-bromopropane']] },
  cation: { text: "Karbokation sekunder dan orbital p-nya yang kosong. Dua gugus alkil menstabilkannya.", facts: () => [['type', "sekunder (2°)"]] },
  arrows: { text: "Panah pertama: pasangan π mengambil proton dari HBr. Kedua: pasangan elektron bromida berikatan dengan kation.", facts: () => [['steps', '2']] },
  paths: { text: "Energi kedua jalur yang mungkin: melalui kation sekunder (tinta) atau yang primer (biru). Jalur yang lebih rendah menang.", facts: () => [["jalur lebih cepat", "melalui kation 2°"]] },
  alkene: { text: "Propena: ikatan rangkap dua (biru) tempat air beradisi.", facts: () => [] },
  markov: { text: "2-Propanol: OH pada karbon yang lebih tersubstitusi. Dari hidrasi berkatalis asam atau oksimerkurasi.", facts: () => [['rule', "Markovnikov"]] },
  boron: { text: "1-Propanol: OH pada karbon ujung. Dari hidroborasi–oksidasi.", facts: () => [['rule', 'non-Markovnikov'], ['stereo', 'syn']] },
  routes: { text: "Jalur mana yang menghasilkan alkohol mana. Panah menunjukkan jalur yang disebut di atas.", facts: s => { const k = M.hydAt(M.tOf(s, 'hyd')).i, h = M.HYDRATION[k]; return [['route', h.name], ['reagents', h.reagent], ['rearranges', h.rearranges ? 'can' : 'no']]; } },
  ethylene: { text: "Etilena dan Br₂. Br pertama (merah) menjembatani kedua karbon; yang kedua pergi sebagai bromida (biru) dan kembali dari bawah.", facts: s => [['now', M.BR2.states[Math.round(M.br2At(M.tOf(s, 'br2')).u)]]] },
  attack: { text: "Bromida menyerang sebuah karbon dari sisi yang berlawanan dengan Br penjembatan, membuka cincin.", facts: () => [['addition', 'anti']] },
  metal: { text: "Permukaan katalis, menampung atom H hasil pemecahan H₂.", facts: () => [['metals', "Pd, Pt, Ni"]] },
  ethane: { text: "Etilena mendarat datar, mengambil dua H (merah) dari sisi logam, dan pergi sebagai etana.", facts: s => [['now', M.H2.states[Math.round(M.h2At(M.tOf(s, 'h2')).u)]], ['addition', 'syn']] },
  yne: { text: "2-Butuna. Kedua karbon sp (merah) dan tetangganya terletak pada satu garis lurus.", facts: () => [['bonds', "1 σ + 2 π"]] },
  lindlar: { text: "cis-2-Butena, dari H₂ dengan katalis Lindlar: kedua H beradisi dari satu sisi.", facts: () => [['E/Z', 'Z']] },
  dissolving: { text: "trans-2-Butena, dari natrium dalam amonia cair.", facts: () => [['E/Z', 'E']] },
  reduce: { text: "Dua reduksi dari alkuna yang sama, menjadi alkena cis dan trans.", facts: () => [] },
};
