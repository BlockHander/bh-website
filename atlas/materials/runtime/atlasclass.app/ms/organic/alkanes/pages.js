// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const B = M.BUTANE, me = M.share(M.AVAL.Me), tb = M.share(M.AVAL.tBu);
const kj = kcal => (kcal * M.KCAL).toFixed(1);

export const PAGES = [
  {
    kicker: "Bab 3", title: "Alkana dan sikloalkana", sub: "rantai, gelang dan kerusi",
    body: `
      <p class="lede">Alkana ialah karbon dan hidrogen yang disambung dengan ikatan tunggal sahaja. Ia hampir tidak bertindak balas dengan apa-apa, menjadikannya rangka tempat setiap kumpulan berfungsi bergantung. Namun bentuknya banyak menentukan.</p>
      <p>Ikatan tunggal berputar, jadi rantai tidak pernah diam; gelang enam karbon melipat menjadi <b>kerusi</b> dan berbalik antara dua kerusi kira-kira seratus ribu kali sesaat pada suhu bilik. Rajah membalikkan satu: setiap ikatan merah (paksi) menjadi khatulistiwa, dan setiap ikatan biru menjadi paksi.</p>
      <p>Bab ini merangkumi penamaan alkana, konformasi rantai yang dilihat sepanjang satu ikatan (unjuran Newman), tegangan gelang kecil, kerusi sikloheksana dan sebab kumpulan besar berada di khatulistiwa.</p>`,
    cam: { target: [ST.chair, 0, 0], az: 20, el: 22, dist: 30 }, lit: 'axial', look: {}, scene: 'chair',
    fig: "Sikloheksana berbalik antara kerusi",
  },
  {
    kicker: '3.1', title: "Penamaan alkana", sub: "petua IUPAC, dalam empat langkah",
    body: `
      <p class="lede">Nama sistematik membolehkan mana-mana ahli kimia melukis molekul itu. Bagi alkana, ia memerlukan empat langkah.</p>
      <ol>
        <li><b>Cari rantai induk</b>: rantai karbon berterusan yang paling panjang. Panjangnya memberikan punca nama: ${M.PREFIX.map((p, k) => `${p}- (${k + 1})`).join(', ')}, kemudian -ana. Jika dua rantai sama panjang, pilih yang lebih banyak cabang.</li>
        <li><b>Nomborkannya</b> dari hujung yang memberikan nombor lebih rendah kepada cabang pertama.</li>
        <li><b>Namakan cabang</b> (kumpulan alkil: metil, etil, propil …), masing-masing dengan nombor karbonnya. Dua yang sama: di-, tiga: tri-.</li>
        <li><b>Himpunkan</b>: cabang mengikut susunan abjad (abaikan di- dan tri-), nombor ke huruf dengan tanda sengkang, nombor ke nombor dengan tanda koma.</li>
      </ol>
      <p>Molekul dalam rajah, ${M.NAMED.formula}: rantai terpanjang ialah enam karbon (heksana). Dari hujung kiri cabang berada pada 2 dan 4; dari kanan, pada 3 dan 5. Set yang lebih rendah menang: <b>${M.NAMED.name}</b>. Etil sebelum metil, mengikut abjad.</p>
      <p>Kumpulan bercabang yang lazim mempunyai nama sendiri: isopropil, (CH<sub>3</sub>)<sub>2</sub>CH–; <i>tert</i>-butil, (CH<sub>3</sub>)<sub>3</sub>C–. Gelang dinamakan dengan siklo-: sikloheksana, metilsikloheksana.</p>`,
    cam: { target: [ST.name, 0.3, 0], az: 0, el: 10, dist: 34 }, lit: 'chain', look: {}, scene: 'name',
    fig: "4-Etil-2-metilheksana",
  },
  {
    kicker: '3.2', title: "Konformasi", sub: "butana, dilihat sepanjang satu ikatan",
    body: `
      <p class="lede">Putaran pada ikatan tunggal tidak menghasilkan sebatian baharu, tetapi ia mengubah tenaga. Bentuk yang berbeza itu ialah <b>konformasi</b>.</p>
      <p><b>Unjuran Newman</b> memandang terus sepanjang satu ikatan C–C. Tiga ikatan karbon depan bertemu di tengah; karbon belakang ialah bulatan, dengan ikatannya datang dari belakangnya.</p>
      <p>Dalam etana, konformasi <b>berselang</b> (ikatan belakang di antara ikatan depan) lebih rendah ${M.ETHANE} kJ/mol daripada konformasi <b>eklips</b> (ikatan belakang di belakang ikatan depan): harga bagi mengeklipskan tiga pasang ikatan, iaitu tegangan kilasan.</p>
      <p>Butana, diputar pada C2–C3, mempunyai lebih banyak perkara untuk diceritakan. φ ialah sudut antara dua kumpulan metil:</p>
      <table class="data">
        <tr><th>φ</th><th>konformasi</th><th>tenaga (kJ/mol)</th></tr>
        <tr><td>180°</td><td>anti</td><td>${B.anti}</td></tr>
        <tr><td>60°, 300°</td><td>gauche: metil berjarak 60°</td><td>${B.gauche}</td></tr>
        <tr><td>120°, 240°</td><td>eklips, CH<sub>3</sub> di belakang H</td><td>${B.eclH}</td></tr>
        <tr><td>0°</td><td>eklips, CH<sub>3</sub> di belakang CH<sub>3</sub></td><td>${B.eclMe}</td></tr>
      </table>
      <p>Penalti gauche ialah <b>tegangan sterik</b>: dua metil terlalu dekat. Pada 25 °C butana kira-kira ${(100 * M.antiShare()).toFixed(0)}% anti dan ${(100 * (1 - M.antiShare())).toFixed(0)}% gauche, daripada ${tex.inline(String.raw`e^{-\Delta E/RT}`)} dengan dua bentuk gauche. Halangannya cukup rendah sehingga putaran tidak pernah berhenti.</p>`,
    cam: { target: [ST.newman, 0, 0], az: 8, el: 8, dist: 30 }, lit: 'now', look: {}, scene: 'newman',
    fig: "Butana sepanjang C2–C3, dan tenaganya",
  },
  {
    kicker: '3.3', title: "Tegangan gelang", sub: "mengapa gelang tiga dan empat ahli tegang",
    body: `
      <p class="lede">Karbon sp³ inginkan 109.5° antara ikatannya. Gelang tiga ahli yang rata memaksa 60°, gelang empat ahli 90°.</p>
      <table class="data">
        <tr><th>gelang</th><th>sudut gelang rata</th><th>tegangan (kJ/mol)</th></tr>
        ${M.RINGS.map(r => `<tr><td>${r.name}</td><td>${M.planarAngle(r.n)}°</td><td>${kj(r.kcal)}</td></tr>`).join('')}
      </table>
      <p>Tegangan diukur dengan pembakaran: setiap CH<sub>2</sub> dalam gelang yang tegang membebaskan lebih banyak haba daripada CH<sub>2</sub> dalam rantai panjang, dan lebihan itu, dijumlahkan sepanjang gelang, ialah tenaga tegangannya.</p>
      <p>Tiga punca bergabung:</p>
      <ul>
        <li><b>Tegangan sudut</b>, sudut ikatan dimampatkan daripada 109.5°. Ikatan siklopropana ialah ikatan “pisang” yang melengkung.</li>
        <li><b>Tegangan kilasan</b>, ikatan C–H yang eklips pada karbon berjiran. Siklopropana mesti rata, jadi semuanya eklips; siklobutana dan siklopentana berkedut untuk melegakan sebahagiannya.</li>
        <li><b>Tegangan sterik</b>, atom dipaksa terlalu dekat merentasi gelang.</li>
      </ul>
      <p>Sikloheksana terlepas daripada ketiga-tiganya dengan melipat menjadi kerusi (3.4). Gelang enam ahli terdapat di mana-mana dalam alam, daripada glukosa hingga steroid, kerana sebab itu.</p>`,
    cam: { target: [ST.rings, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'strain', look: {}, scene: 'rings',
    fig: "Tegangan dalam gelang tiga hingga enam karbon",
  },
  {
    kicker: '3.4', title: "Kerusi", sub: "paksi dan khatulistiwa",
    body: `
      <p class="lede">Sikloheksana tidak rata. Karbonnya berselang-seli naik dan turun dalam bentuk <b>kerusi</b>, yang mengekalkan setiap sudut hampir 109.5° dan setiap ikatan C–H berselang: pada dasarnya tanpa tegangan.</p>
      <p>Setiap karbon mempunyai dua hidrogen daripada dua jenis:</p>
      <ul>
        <li><b>Paksi</b> (merah): lurus ke atas atau ke bawah, selari dengan paksi gelang, berselang-seli ke atas dan ke bawah mengelilingi gelang;</li>
        <li><b>Khatulistiwa</b> (biru): menunjuk keluar mengelilingi pinggir gelang, condong sedikit ke atas atau ke bawah.</li>
      </ul>
      <p>Gelang itu <b>berbalik</b>: karbon yang naik menjadi turun dan yang turun menjadi naik, melalui bentuk bertenaga lebih tinggi (separuh kerusi dan bot terpiuh), melepasi halangan kira-kira ${M.FLIP.barrier} kJ/mol. Pada suhu bilik ini berlaku berterusan. Setiap kedudukan paksi menjadi khatulistiwa dan setiap kedudukan khatulistiwa menjadi paksi, tetapi atas kekal atas: hidrogen yang menghala ke atas, paksi, menjadi hidrogen yang menghala sedikit ke atas, khatulistiwa.</p>
      <p><b>Melukis kerusi.</b> Dua garis selari yang diimbangi seperti kerusi malas, kemudian kepala dan kaki. Ikatan paksi menegak, berselang-seli; setiap ikatan khatulistiwa selari dengan ikatan gelang yang berselang satu daripadanya.</p>`,
    cam: { target: [ST.chair, 0, 0], az: 12, el: 18, dist: 28 }, lit: 'axial', look: {}, scene: 'chair',
    fig: "Paksi dan khatulistiwa, bertukar melalui satu pembalikan",
  },
  {
    kicker: '3.5', title: "Sikloheksana terganti", sub: "kumpulan besar berada di khatulistiwa",
    body: `
      <p class="lede">Letakkan kumpulan metil pada sikloheksana dan dua kerusi tidak lagi sama. Pada paksi, metil berada di atas hidrogen paksi pada karbon 3 dan 5, pada sisi yang sama: dua <b>interaksi 1,3-diparaksi</b>.</p>
      <p>Setiap satu ialah kesesakan yang sama seperti butana gauche, kira-kira ${B.gauche} kJ/mol, jadi kerusi paksi lebih tinggi kira-kira ${M.DIAXIAL} × ${B.gauche} = ${(M.DIAXIAL * B.gauche).toFixed(1)} kJ/mol. Terukur: ${kj(M.AVAL.Me)} kJ/mol (${M.AVAL.Me} kcal/mol), iaitu <b>nilai-A</b> bagi kumpulan metil.</p>
      <div class="eq">${tex(String.raw`K = \frac{[\text{equatorial}]}{[\text{axial}]} = e^{\Delta G/RT} = e^{${kj(M.AVAL.Me)}/(0.008314 \times 298)} = ${me.K.toFixed(0)}`)}</div>
      <p>Jadi ${(100 * me.eq).toFixed(0)}% metilsikloheksana mempunyai metil khatulistiwa pada 25 °C. Kumpulan <i>tert</i>-butil (nilai-A kira-kira ${M.AVAL.tBu} kcal/mol) berada di khatulistiwa ${(100 * tb.eq).toFixed(2)}% daripada masa: ia mengunci gelang.</p>
      <p><b>Dua penukarganti.</b> <i>Cis</i> bermaksud sisi gelang yang sama (kedua-duanya ke atas), <i>trans</i> sisi yang bertentangan. Bagi setiap isomer, lukis kedua-dua kerusi dan pilih yang kumpulan lebih besar, atau lebih banyak kumpulan, berada di khatulistiwa. <i>trans</i>-1,4-Dimetilsikloheksana boleh mempunyai kedua-duanya di khatulistiwa; isomer <i>cis</i> sentiasa mempunyai satu di paksi.</p>`,
    cam: { target: [ST.methyl, 0, 0], az: 16, el: 18, dist: 30 }, lit: 'diaxial', look: {}, scene: 'methyl',
    fig: "Metilsikloheksana, khatulistiwa dan paksi",
  },
];

export const PLATES = {
  alkane: { text: "Alkana bercabang, C₉H₂₀. Setiap karbon sp³; hanya ikatan C–C dan C–H.", facts: () => [['name', M.NAMED.name], ['formula', M.NAMED.formula]] },
  chain: { text: "Rantai berterusan terpanjang: enam karbon, jadi induknya ialah heksana. Dinomborkan dari hujung yang lebih dekat dengan cabang pertama.", facts: () => [['parent', 'hexane'], ['locants', "2 (metil), 4 (etil)"], ["arah sebaliknya", "3, 5: lebih tinggi, jadi salah"]] },
  subs: { text: "Cabangnya: metil pada C2 dan etil pada C4, disenaraikan mengikut abjad dalam nama.", facts: () => [['methyl', 'C2'], ['ethyl', 'C4']] },
  front: { text: "Karbon depan (C2) butana: tiga ikatannya bertemu di tengah unjuran. Kumpulan metilnya berwarna biru.", facts: () => [['substituents', "CH₃, H, H"]] },
  back: { text: "Karbon belakang (C3), tersembunyi di belakang bulatan; ikatannya datang dari tepi bulatan. Ia berputar, membawa metil merah mengelilinginya.", facts: s => { const p = M.phiAt(M.tOf(s, 'newman')); return [['φ', `${p.toFixed(0)}°`], ['conformation', M.confName(p)]]; } },
  curve: { text: "Tenaga melawan φ: minimum pada anti (180°) dan gauche (60°, 300°), maksimum apabila ikatan mengeklips.", facts: () => [['anti', `${B.anti}`], ['gauche', `${B.gauche} kJ/mol`], ["CH₃/H eklips", `${B.eclH} kJ/mol`], ["CH₃/CH₃ eklips", `${B.eclMe} kJ/mol`]] },
  now: { text: "Konformasi semasa pada lengkung.", facts: s => { const p = M.phiAt(M.tOf(s, 'newman')); return [['φ', `${p.toFixed(0)}°`], ['E', `${M.butaneE(p).toFixed(1)} kJ/mol`]]; } },
  strain: { text: "Tenaga tegangan setiap gelang: haba pembakaran tambahan berbanding rantai tanpa tegangan dengan bilangan kumpulan CH₂ yang sama.", facts: () => M.RINGS.map(r => [r.name, `${kj(r.kcal)} kJ/mol`]) },
  ...Object.fromEntries(M.RINGS.map(r => [r.key, { text: `${r.name[0].toUpperCase() + r.name.slice(1)}, (CH₂)${String.fromCharCode(0x2080 + r.n)}.`, facts: () => [["sudut gelang rata", `${M.planarAngle(r.n)}°`], ['strain', `${kj(r.kcal)} kJ/mol`]] }])),
  ring: { text: "Sikloheksana dalam bentuk kerusi: tiga karbon ke atas, tiga ke bawah, berselang-seli. Semua ikatan C–C berselang.", facts: s => [['now', M.flipU(M.tOf(s, 'chair')) < 0.5 ? "kerusi pertama" : "kerusi terbalik"]] },
  axial: { text: "Enam hidrogen yang bermula sebagai paksi: tiga ke atas, tiga ke bawah, berselang-seli. Selepas pembalikan ia menjadi khatulistiwa, masih pada muka yang sama.", facts: () => [['count', '6'], ['direction', "selari dengan paksi gelang"]] },
  equatorial: { text: "Enam yang bermula sebagai khatulistiwa, keluar mengelilingi pinggir. Selepas pembalikan ia menjadi paksi.", facts: () => [['count', '6']] },
  mecy: { text: "Metilsikloheksana berbalik antara dua kerusinya: metil khatulistiwa, kemudian metil paksi.", facts: () => [["ΔG (nilai-A)", `${kj(M.AVAL.Me)} kJ/mol`], ["K pada 25 °C", `${me.K.toFixed(0)}`], ['equatorial', `${(100 * me.eq).toFixed(0)}%`]] },
  diaxial: { text: "Dengan metil paksi, hidrogen paksi pada C3 dan C5, pada muka yang sama, disesakkan olehnya: dua interaksi seperti butana gauche.", facts: () => [['interactions', `${M.DIAXIAL}`], ["masing-masing kira-kira", `${B.gauche} kJ/mol`]] },
};
