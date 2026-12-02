// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const dH = k => M.HYDRO.find(h => h.key === k).dH;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Alkena dan alkuna", sub: "penambahan merentasi ikatan π",
    body: `
      <p class="lede">Ikatan ganda dua C=C ialah ikatan σ ditambah ikatan π, dan elektron π berada di atas dan di bawah satah, terdedah. Elektrofil, iaitu bahan yang inginkan elektron, menyerangnya. Ikatan π putus dan dua ikatan σ baharu terbentuk: satu <b>penambahan</b>.</p>
      <p>Rajah menunjukkan HBr menambah kepada propena. H pergi ke satu karbon, Br ke karbon yang satu lagi, dan ke mana ia pergi bukan perkara untung-untungan.</p>
      <p>Bab ini merangkumi kestabilan alkena, penambahan HX dan air (dan sebab H pergi ke tempat yang ditujunya), penambahan halogen, penambahan dari satu muka, pemotongan ikatan ganda dua, dan ikatan ganda tiga alkuna.</p>`,
    cam: { target: [ST.hbr, -0.6, 0], az: 0, el: 24, dist: 34 }, lit: 'arrows', look: {}, scene: 'hbr',
    fig: "HBr menambah kepada propena",
  },
  {
    kicker: '6.1', title: "Kestabilan alkena", sub: "haba penghidrogenan",
    body: `
      <p class="lede">Penambahan H<sub>2</sub> merentasi C=C membebaskan haba. Setiap alkena yang dihidrogenkan kepada alkana yang sama berakhir pada tenaga yang sama, jadi haba yang dibebaskan membandingkan kestabilan alkena itu: <b>haba kurang, lebih stabil</b>.</p>
      <p>Bar, dalam kJ/mol: etilena ${dH('ethene')}, propena ${dH('propene')}, cis-but-2-ena ${dH('cisbutene')}, trans-but-2-ena ${dH('transbutene')}, alkena teraganti tiga ${dH('trisub')}, alkena teraganti empat ${dH('tetrasub')}.</p>
      <p><b>Lebih banyak kumpulan alkil pada C=C, lebih stabil.</b> Kumpulan alkil menderma ketumpatan elektron kepada karbon sp² (hiperkonjugasi), dan ikatan sp²–sp³ lebih kuat daripada ikatan sp³–sp³.</p>
      <p><b>Trans mengatasi cis</b> sebanyak kira-kira ${M.cisTrans()} kJ/mol bagi but-2-ena: dalam isomer cis, dua metil bersesak pada sisi yang sama.</p>
      <p>Dengan mengira kumpulan alkil pada ikatan ganda dua, tertibnya ialah</p>
      <div class="eq">${tex(String.raw`\text{tetra} > \text{tri} > \text{di} > \text{mono} > \text{unsubstituted}`)}</div>`,
    cam: { target: [ST.heat, -0.4, 0], az: 0, el: 6, dist: 34 }, lit: 'this', look: {}, scene: 'heat',
    fig: "Haba penghidrogenan",
  },
  {
    kicker: '6.2', title: "Penambahan HX", sub: "Petua Markovnikov",
    body: `
      <p class="lede">HBr, HCl dan HI menambah dalam dua langkah. Elektron π mengambil H<sup>+</sup>, meninggalkan karbokation; halida kemudian berikat dengannya.</p>
      <p><b>Petua Markovnikov.</b> H pergi ke karbon alkena yang sudah mempunyai lebih banyak H, jadi halogen berakhir pada karbon yang lebih terganti. Propena menghasilkan 2-bromopropana, bukan 1-bromopropana.</p>
      <p><b>Sebabnya.</b> Menambah H pada hujung CH<sub>2</sub> meninggalkan karbokation <b>sekunder</b>; menambahnya pada karbon tengah akan meninggalkan karbokation <b>primer</b>. Kation sekunder lebih stabil, dan menurut postulat Hammond langkah yang menghasilkannya mempunyai halangan yang lebih rendah (profil tenaga: dakwat, berbanding biru).</p>
      <p>Pernyataan moden: elektrofil menambah supaya membentuk karbokation yang lebih stabil.</p>
      <p><b>Penyusunan semula</b> berlaku di sini seperti dalam SN1: jika anjakan hidrida atau metil menukarkan kation pertama kepada yang lebih stabil, sebahagian hasil datang daripada kation yang beralih itu.</p>
      <p><b>Pengecualian.</b> HBr dengan peroksida menambah dengan cara sebaliknya (anti-Markovnikov) melalui rantai radikal, kerana di situ atom Br menambah dahulu.</p>`,
    cam: { target: [ST.hbr, -0.8, 0], az: 0, el: 24, dist: 34 }, lit: 'paths', look: {}, scene: 'hbr',
    fig: "Penambahan HBr secara Markovnikov",
  },
  {
    kicker: '6.3', title: "Penambahan air", sub: "tiga laluan kepada alkohol",
    body: `
      <p class="lede">Alkena ditambah air menghasilkan alkohol, melalui tiga laluan piawai yang berbeza dari segi kedudukan akhir OH dan sama ada rangka karbon boleh disusun semula.</p>
      <ul>
        <li><b>Penghidratan bermangkin asid</b> (H<sub>2</sub>O, H<sub>2</sub>SO<sub>4</sub>): melalui karbokation, jadi Markovnikov, dan penyusunan semula boleh berlaku.</li>
        <li><b>Oksimerkurasi–demerkurasi</b> (Hg(OAc)<sub>2</sub>, H<sub>2</sub>O, kemudian NaBH<sub>4</sub>): ion merkuronium berjambatan sebagai ganti karbokation bebas. Markovnikov, tanpa penyusunan semula.</li>
        <li><b>Hidroborasi–pengoksidaan</b> (BH<sub>3</sub>, kemudian H<sub>2</sub>O<sub>2</sub>, NaOH): B dan H menambah bersama, dari satu muka (<b>sin</b>), B ke karbon yang kurang terhalang. Pengoksidaan meletakkan OH di tempat B tadi, dengan geometri yang sama: <b>bukan Markovnikov</b>.</li>
      </ul>
      <p>Daripada propena, dua laluan pertama menghasilkan propan-2-ol dan hidroborasi menghasilkan propan-1-ol.</p>`,
    cam: { target: [ST.hyd, 0, 0], az: 0, el: 6, dist: 37 }, lit: 'routes', look: {}, scene: 'hyd',
    fig: "Markovnikov atau bukan",
  },
  {
    kicker: '6.4', title: "Penambahan halogen", sub: "ion bromonium, dan penambahan anti",
    body: `
      <p class="lede">Br<sub>2</sub> dan Cl<sub>2</sub> menambah merentasi C=C untuk menghasilkan 1,2-dihalida. Apabila Br<sub>2</sub> menghampiri, elektron π menolak ke arahnya, satu Br berikat dan yang satu lagi meninggalkan sebagai Br<sup>−</sup>.</p>
      <p>Bromin yang berikat menjambatani kedua-dua karbon: <b>ion bromonium</b> tiga ahli, bukan karbokation terbuka. Ia menutup satu muka bekas ikatan ganda dua itu.</p>
      <p>Bromida kemudian menyerang satu karbon dari <b>muka yang lain</b>, seperti dalam SN2, membuka gelang itu. Dua atom Br berakhir pada muka yang bertentangan: <b>penambahan anti</b>. Sikloheksena hanya menghasilkan trans-1,2-dibromosikloheksana.</p>
      <p><b>Dalam air</b> pelarut, yang hadir dalam lebihan yang sangat banyak, membuka ion bromonium sebagai ganti bromida: <b>halohidrin</b>, Br dan OH anti, dengan OH pada karbon yang lebih terganti (karbon itu membawa lebih banyak cas positif).</p>`,
    cam: { target: [ST.br2, 1.0, 0], az: 24, el: 14, dist: 31 }, lit: 'ethylene', look: {}, scene: 'br2',
    fig: "Penambahan anti Br₂",
  },
  {
    kicker: '6.5', title: "Penambahan sin dan pembelahan", sub: "penghidrogenan, epoksida, diol, ozonolisis",
    body: `
      <p class="lede">Sesetengah reagen menyampaikan kedua-dua kumpulan baharu dari muka yang sama: <b>penambahan sin</b>.</p>
      <ul>
        <li><b>Penghidrogenan</b> (H<sub>2</sub> dengan Pd, Pt atau Ni). Logam memecahkan H<sub>2</sub> kepada atom H pada permukaannya; alkena terbaring rata di atasnya dan mengambil kedua-duanya dari bawah.</li>
        <li><b>Pengepoksidaan</b> (peroksiasid seperti mCPBA): satu O ditambah merentasi C=C, membentuk gelang tiga ahli. Membuka epoksida dengan air dan asid menghasilkan diol anti.</li>
        <li><b>Pendihidroksilan</b> (OsO<sub>4</sub>, kemudian NaHSO<sub>3</sub>): dua OH, sin, melalui osmat berkitar.</li>
      </ul>
      <p><b>Ozonolisis</b> memotong ikatan ganda dua sepenuhnya. O<sub>3</sub>, kemudian agen penurun yang lembut (Zn atau (CH<sub>3</sub>)<sub>2</sub>S), menukarkan setiap karbon alkena kepada C=O: 2-metilbut-2-ena menghasilkan aseton dan asetaldehid. Membaca semula cebisan karbonil memberitahu anda di mana ikatan ganda dua itu dahulu.</p>`,
    cam: { target: [ST.h2, 0.6, 0], az: 20, el: 16, dist: 28 }, lit: 'metal', look: {}, scene: 'h2',
    fig: "Penghidrogenan pada permukaan logam",
  },
  {
    kicker: '6.6', title: "Alkuna", sub: "dua ikatan π, dan satu H berasid",
    body: `
      <p class="lede">Ikatan ganda tiga C≡C ialah satu ikatan σ dan dua ikatan π, dengan kedua-dua karbon sp dan lurus. Alkuna menambah kebanyakan perkara yang ditambah oleh alkena, selalunya dua kali.</p>
      <p><b>Penurunan, berhenti separuh jalan.</b> H<sub>2</sub> pada <b>mangkin Lindlar</b> (Pd diracunkan dengan plumbum dan kuinolina) menambah satu H<sub>2</sub>, sin: alkena <b>cis</b>. <b>Natrium dalam ammonia cecair</b> menambah satu elektron, satu proton, satu elektron, satu proton; perantaraan itu menetap dengan kumpulannya berjauhan: alkena <b>trans</b>. Pd dan H<sub>2</sub> biasa berjalan sampai ke alkana.</p>
      <p><b>Penghidratan</b> (H<sub>2</sub>O, H<sub>2</sub>SO<sub>4</sub>, HgSO<sub>4</sub>) menghasilkan enol, yang menjadi keton; alkuna terminal menghasilkan metil keton.</p>
      <p><b>Alkuna terminal ialah asid.</b> ≡C–H mempunyai pKa kira-kira ${M.ALKYNE.pKa.ethyne}, berbanding ${M.ALKYNE.pKa.ethene} bagi C–H alkena: orbital sp yang memegang pasangan itu separuh s, dekat dengan nukleus. NaNH<sub>2</sub> (pKa ammonia ialah ${M.ALKYNE.pKa.ammonia}) menyingkirkannya, dan anion asetilida ialah nukleofil yang membentuk ikatan C–C baharu dengan alkil halida primer melalui SN2.</p>`,
    cam: { target: [ST.alkyne, 0, 0], az: 0, el: 6, dist: 37 }, lit: 'reduce', look: {}, scene: 'alkyne',
    fig: "Alkuna kepada alkena cis atau trans",
  },
];

const hbrU = s => M.hbrAt(M.tOf(s, 'hbr')).u;
export const PLATES = {
  bars: { text: "Haba yang dibebaskan apabila H₂ menambah kepada setiap alkena. Semuanya berakhir sebagai alkana, jadi haba yang kurang bermakna alkena itu bermula lebih rendah: lebih stabil.", facts: () => M.HYDRO.filter((_, k) => k % 2 === 0).map(h => [h.name, `${h.dH} kJ/mol`]) },
  this: { text: "Alkena yang ditunjukkan di atas, dan haba penghidrogenannya.", facts: s => { const k = M.heatAt(M.tOf(s, 'heat')).i; return [['alkene', M.HYDRO[k].name], ['ΔH', `${M.HYDRO[k].dH} kJ/mol`]]; } },
  ...Object.fromEntries(M.HYDRO.map(h => [h.key, { text: `${h.name[0].toUpperCase() + h.name.slice(1)}, dengan bilangan kumpulan alkil pada ikatan ganda dua (karbon berwarna merah): ${h.subs}.`, facts: () => [["haba penghidrogenan", `${h.dH} kJ/mol`]] }])),
  hbr: { text: "Propena dan HBr. H (merah) menambah pada hujung CH₂; Br (biru) berakhir pada karbon tengah.", facts: s => [['now', M.HBR.states[Math.round(hbrU(s))]], ['product', '2-bromopropane']] },
  cation: { text: "Karbokation sekunder dan orbital p kosongnya. Dua kumpulan alkil menstabilkannya.", facts: () => [['type', "sekunder (2°)"]] },
  arrows: { text: "Anak panah pertama: pasangan π mengambil proton daripada HBr. Kedua: pasangan bromida berikat dengan kation.", facts: () => [['steps', '2']] },
  paths: { text: "Tenaga bagi dua laluan yang mungkin: melalui kation sekunder (dakwat) atau kation primer (biru). Laluan yang lebih rendah menang.", facts: () => [["laluan lebih cepat", "melalui kation 2°"]] },
  alkene: { text: "Propena: ikatan ganda dua (biru) tempat air menambah.", facts: () => [] },
  markov: { text: "Propan-2-ol: OH pada karbon yang lebih terganti. Daripada penghidratan bermangkin asid atau oksimerkurasi.", facts: () => [['rule', "Markovnikov"]] },
  boron: { text: "Propan-1-ol: OH pada karbon hujung. Daripada hidroborasi–pengoksidaan.", facts: () => [['rule', 'non-Markovnikov'], ['stereo', 'syn']] },
  routes: { text: "Laluan mana menghasilkan alkohol mana. Anak panah menunjukkan laluan yang dinamakan di atas.", facts: s => { const k = M.hydAt(M.tOf(s, 'hyd')).i, h = M.HYDRATION[k]; return [['route', h.name], ['reagents', h.reagent], ['rearranges', h.rearranges ? 'can' : 'no']]; } },
  ethylene: { text: "Etilena dan Br₂. Br pertama (merah) menjambatani kedua-dua karbon; yang kedua meninggalkan sebagai bromida (biru) dan kembali dari bawah.", facts: s => [['now', M.BR2.states[Math.round(M.br2At(M.tOf(s, 'br2')).u)]]] },
  attack: { text: "Bromida menyerang satu karbon dari muka bertentangan dengan Br penjambat, membuka gelang itu.", facts: () => [['addition', 'anti']] },
  metal: { text: "Permukaan mangkin, memegang atom H yang dipecahkan daripada H₂.", facts: () => [['metals', "Pd, Pt, Ni"]] },
  ethane: { text: "Etilena mendarat rata, mengambil dua H (merah) dari sisi logam, dan meninggalkan sebagai etana.", facts: s => [['now', M.H2.states[Math.round(M.h2At(M.tOf(s, 'h2')).u)]], ['addition', 'syn']] },
  yne: { text: "But-2-una. Dua karbon sp (merah) dan jirannya terletak pada satu garis lurus.", facts: () => [['bonds', "1 σ + 2 π"]] },
  lindlar: { text: "cis-But-2-ena, daripada H₂ pada mangkin Lindlar: kedua-dua H ditambah dari satu muka.", facts: () => [['E/Z', 'Z']] },
  dissolving: { text: "trans-But-2-ena, daripada natrium dalam ammonia cecair.", facts: () => [['E/Z', 'E']] },
  reduce: { text: "Dua penurunan bagi alkuna yang sama, kepada alkena cis dan trans.", facts: () => [] },
};
