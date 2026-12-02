// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const B = M.BUTANE, me = M.share(M.AVAL.Me), tb = M.share(M.AVAL.tBu);
const kj = kcal => (kcal * M.KCAL).toFixed(1);

export const PAGES = [
  {
    kicker: "Bab 3", title: "Alkana dan sikloalkana", sub: "rantai, cincin, dan konformasi kursi",
    body: `
      <p class="lede">Alkana adalah karbon dan hidrogen yang hanya dihubungkan oleh ikatan tunggal. Alkana nyaris tidak bereaksi dengan apa pun, sehingga menjadi kerangka tempat setiap gugus fungsi bergantung. Namun bentuknya sangat menentukan banyak hal.</p>
      <p>Ikatan tunggal berputar, jadi rantai tak pernah diam; cincin enam karbon melipat menjadi <b>kursi</b> dan berbalik di antara dua kursi sekitar seratus ribu kali per detik pada suhu kamar. Gambar membalikkan satu: setiap ikatan merah (aksial) menjadi ekuatorial, dan setiap ikatan biru menjadi aksial.</p>
      <p>Bab ini membahas penamaan alkana, konformasi rantai yang dilihat sepanjang satu ikatan (proyeksi Newman), regangan cincin kecil, kursi sikloheksana, dan mengapa gugus besar berada di posisi ekuatorial.</p>`,
    cam: { target: [ST.chair, 0, 0], az: 20, el: 22, dist: 30 }, lit: 'axial', look: {}, scene: 'chair',
    fig: "Sikloheksana berbalik di antara dua konformasi kursi",
  },
  {
    kicker: '3.1', title: "Penamaan alkana", sub: "aturan IUPAC, dalam empat langkah",
    body: `
      <p class="lede">Nama sistematis memungkinkan ahli kimia mana pun menggambar molekulnya. Untuk alkana, ada empat langkah.</p>
      <ol>
        <li><b>Tentukan rantai induk</b>: rantai karbon bersambung yang terpanjang. Panjangnya memberi akar nama: ${M.PREFIX.map((p, k) => `${p}- (${k + 1})`).join(', ')}, lalu -ana. Jika dua rantai sama panjang, ambil yang cabangnya lebih banyak.</li>
        <li><b>Beri nomor</b> dari ujung yang memberi cabang pertama nomor lebih kecil.</li>
        <li><b>Namai cabangnya</b> (gugus alkil: metil, etil, propil …), masing-masing dengan nomor karbonnya. Dua yang sama: di-, tiga: tri-.</li>
        <li><b>Rangkai</b>: cabang menurut urutan abjad (di- dan tri- diabaikan), angka ke huruf dengan tanda hubung, angka ke angka dengan koma.</li>
      </ol>
      <p>Molekul pada gambar, ${M.NAMED.formula}: rantai terpanjangnya enam karbon (heksana). Dari ujung kiri, cabangnya berada di 2 dan 4; dari kanan, di 3 dan 5. Rangkaian yang lebih kecil menang: <b>${M.NAMED.name}</b>. Etil sebelum metil, menurut abjad.</p>
      <p>Gugus bercabang yang umum memiliki nama sendiri: isopropil, (CH<sub>3</sub>)<sub>2</sub>CH–; <i>tert</i>-butil, (CH<sub>3</sub>)<sub>3</sub>C–. Cincin dinamai dengan awalan siklo-: sikloheksana, metilsikloheksana.</p>`,
    cam: { target: [ST.name, 0.3, 0], az: 0, el: 10, dist: 34 }, lit: 'chain', look: {}, scene: 'name',
    fig: "4-Etil-2-metilheksana",
  },
  {
    kicker: '3.2', title: "Konformasi", sub: "butana, dilihat sepanjang satu ikatan",
    body: `
      <p class="lede">Berputar pada ikatan tunggal tidak menghasilkan senyawa baru, tetapi mengubah energinya. Bentuk-bentuk yang berbeda itu disebut <b>konformasi</b>.</p>
      <p><b>Proyeksi Newman</b> memandang lurus sepanjang satu ikatan C–C. Tiga ikatan karbon depan bertemu di pusat; karbon belakang adalah lingkarannya, dengan ikatan-ikatannya muncul dari balik lingkaran.</p>
      <p>Pada etana, konformasi <b>berselang-seling</b> (ikatan belakang di antara ikatan depan) lebih rendah ${M.ETHANE} kJ/mol daripada konformasi <b>eklips</b> (ikatan belakang tepat di balik ikatan depan): harga dari tiga pasang ikatan yang eklips, yaitu regangan torsi.</p>
      <p>Butana, yang diputar pada C2–C3, punya lebih banyak cerita. φ adalah sudut antara kedua gugus metil:</p>
      <table class="data">
        <tr><th>φ</th><th>konformasi</th><th>energi (kJ/mol)</th></tr>
        <tr><td>180°</td><td>anti</td><td>${B.anti}</td></tr>
        <tr><td>60°, 300°</td><td>gauche: metil terpisah 60°</td><td>${B.gauche}</td></tr>
        <tr><td>120°, 240°</td><td>eklips, CH<sub>3</sub> di balik H</td><td>${B.eclH}</td></tr>
        <tr><td>0°</td><td>eklips, CH<sub>3</sub> di balik CH<sub>3</sub></td><td>${B.eclMe}</td></tr>
      </table>
      <p>Penalti gauche adalah <b>regangan sterik</b>: dua metil terlalu dekat. Pada 25 °C butana sekitar ${(100 * M.antiShare()).toFixed(0)}% anti dan ${(100 * (1 - M.antiShare())).toFixed(0)}% gauche, dari ${tex.inline(String.raw`e^{-\Delta E/RT}`)} dengan dua bentuk gauche. Penghalangnya cukup rendah sehingga rotasi tidak pernah berhenti.</p>`,
    cam: { target: [ST.newman, 0, 0], az: 8, el: 8, dist: 30 }, lit: 'now', look: {}, scene: 'newman',
    fig: "Butana sepanjang C2–C3, dan energinya",
  },
  {
    kicker: '3.3', title: "Regangan cincin", sub: "mengapa cincin beranggota tiga dan empat tegang",
    body: `
      <p class="lede">Karbon sp³ menginginkan 109.5° di antara ikatan-ikatannya. Cincin beranggota tiga yang datar memaksa 60°, cincin beranggota empat 90°.</p>
      <table class="data">
        <tr><th>cincin</th><th>sudut cincin datar</th><th>regangan (kJ/mol)</th></tr>
        ${M.RINGS.map(r => `<tr><td>${r.name}</td><td>${M.planarAngle(r.n)}°</td><td>${kj(r.kcal)}</td></tr>`).join('')}
      </table>
      <p>Regangan diukur dengan pembakaran: setiap CH<sub>2</sub> pada cincin yang meregang melepaskan lebih banyak kalor daripada CH<sub>2</sub> pada rantai panjang, dan kelebihannya, dijumlahkan sepanjang cincin, adalah energi regangannya.</p>
      <p>Tiga sumber yang menjumlah:</p>
      <ul>
        <li><b>Regangan sudut</b>, sudut ikatan terhimpit dari 109.5°. Ikatan siklopropana adalah ikatan “pisang” yang melengkung.</li>
        <li><b>Regangan torsi</b>, ikatan C–H yang eklips pada karbon bertetangga. Siklopropana harus datar, sehingga semuanya eklips; siklobutana dan siklopentana mengerut untuk mengurangi sebagian.</li>
        <li><b>Regangan sterik</b>, atom yang terpaksa terlalu dekat di seberang cincin.</li>
      </ul>
      <p>Sikloheksana lolos dari ketiganya dengan melipat menjadi kursi (3.4). Cincin beranggota enam ada di mana-mana di alam, dari glukosa hingga steroid, karena alasan itu.</p>`,
    cam: { target: [ST.rings, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'strain', look: {}, scene: 'rings',
    fig: "Regangan pada cincin tiga sampai enam karbon",
  },
  {
    kicker: '3.4', title: "Kursi", sub: "aksial dan ekuatorial",
    body: `
      <p class="lede">Sikloheksana tidak datar. Karbon-karbonnya bergantian naik dan turun membentuk <b>kursi</b>, yang menjaga setiap sudut mendekati 109.5° dan setiap ikatan C–H berselang-seling: pada dasarnya bebas regangan.</p>
      <p>Setiap karbon memiliki dua hidrogen dari dua jenis:</p>
      <ul>
        <li><b>Aksial</b> (merah): lurus ke atas atau ke bawah, sejajar sumbu cincin, bergantian naik dan turun mengelilingi cincin;</li>
        <li><b>Ekuatorial</b> (biru): mengarah keluar mengelilingi tepi cincin, sedikit miring ke atas atau ke bawah.</li>
      </ul>
      <p>Cincin <b>berbalik</b>: karbon yang di atas turun dan yang di bawah naik, melalui bentuk berenergi lebih tinggi (setengah-kursi dan perahu-terpuntir), melewati penghalang sekitar ${M.FLIP.barrier} kJ/mol. Pada suhu kamar ini terjadi terus-menerus. Setiap posisi aksial menjadi ekuatorial dan setiap posisi ekuatorial menjadi aksial, tetapi atas tetap atas: hidrogen yang mengarah ke atas, aksial, menjadi hidrogen yang mengarah sedikit ke atas, ekuatorial.</p>
      <p><b>Menggambar kursi.</b> Dua garis sejajar yang bergeser seperti kursi santai, lalu kepala dan kakinya. Ikatan aksial vertikal, bergantian; setiap ikatan ekuatorial sejajar dengan ikatan cincin yang berjarak satu darinya.</p>`,
    cam: { target: [ST.chair, 0, 0], az: 12, el: 18, dist: 28 }, lit: 'axial', look: {}, scene: 'chair',
    fig: "Aksial dan ekuatorial, bertukar oleh pembalikan",
  },
  {
    kicker: '3.5', title: "Sikloheksana tersubstitusi", sub: "gugus besar menempati posisi ekuatorial",
    body: `
      <p class="lede">Pasang gugus metil pada sikloheksana dan kedua kursi tidak lagi setara. Dalam posisi aksial, metil berada di atas hidrogen aksial pada karbon 3 dan 5, pada sisi yang sama: dua <b>interaksi 1,3-diaksial</b>.</p>
      <p>Masing-masing sama dengan desakan pada butana gauche, sekitar ${B.gauche} kJ/mol, sehingga kursi aksial sekitar ${M.DIAXIAL} × ${B.gauche} = ${(M.DIAXIAL * B.gauche).toFixed(1)} kJ/mol lebih tinggi. Terukur: ${kj(M.AVAL.Me)} kJ/mol (${M.AVAL.Me} kkal/mol), yaitu <b>nilai A</b> gugus metil.</p>
      <div class="eq">${tex(String.raw`K = \frac{[\text{equatorial}]}{[\text{axial}]} = e^{\Delta G/RT} = e^{${kj(M.AVAL.Me)}/(0.008314 \times 298)} = ${me.K.toFixed(0)}`)}</div>
      <p>Jadi ${(100 * me.eq).toFixed(0)}% metilsikloheksana memiliki metil ekuatorial pada 25 °C. Gugus <i>tert</i>-butil (nilai A sekitar ${M.AVAL.tBu} kkal/mol) ekuatorial ${(100 * tb.eq).toFixed(2)}% dari waktu: ia mengunci cincin.</p>
      <p><b>Dua substituen.</b> <i>Cis</i> berarti pada sisi cincin yang sama (keduanya ke atas), <i>trans</i> pada sisi yang berlawanan. Untuk setiap isomer, gambar kedua kursi dan pilih yang gugus lebih besarnya, atau lebih banyak gugusnya, ekuatorial. <i>trans</i>-1,4-Dimetilsikloheksana dapat memiliki keduanya ekuatorial; isomer <i>cis</i> selalu memiliki satu aksial.</p>`,
    cam: { target: [ST.methyl, 0, 0], az: 16, el: 18, dist: 30 }, lit: 'diaxial', look: {}, scene: 'methyl',
    fig: "Metilsikloheksana, ekuatorial dan aksial",
  },
];

export const PLATES = {
  alkane: { text: "Alkana bercabang, C₉H₂₀. Setiap karbon sp³; hanya ikatan C–C dan C–H.", facts: () => [['name', M.NAMED.name], ['formula', M.NAMED.formula]] },
  chain: { text: "Rantai bersambung terpanjang: enam karbon, jadi induknya adalah heksana. Diberi nomor dari ujung yang lebih dekat ke cabang pertama.", facts: () => [['parent', 'hexane'], ['locants', "2 (metil), 4 (etil)"], ["arah sebaliknya", "3, 5: lebih besar, jadi salah"]] },
  subs: { text: "Cabang-cabangnya: metil pada C2 dan etil pada C4, disebut menurut abjad dalam nama.", facts: () => [['methyl', 'C2'], ['ethyl', 'C4']] },
  front: { text: "Karbon depan (C2) butana: tiga ikatannya bertemu di pusat proyeksi. Gugus metilnya berwarna biru.", facts: () => [['substituents', "CH₃, H, H"]] },
  back: { text: "Karbon belakang (C3), tersembunyi di balik lingkaran; ikatan-ikatannya muncul dari tepi lingkaran. Ia berputar, membawa metil merah berkeliling.", facts: s => { const p = M.phiAt(M.tOf(s, 'newman')); return [['φ', `${p.toFixed(0)}°`], ['conformation', M.confName(p)]]; } },
  curve: { text: "Energi terhadap φ: minimum pada anti (180°) dan gauche (60°, 300°), maksimum saat ikatan eklips.", facts: () => [['anti', `${B.anti}`], ['gauche', `${B.gauche} kJ/mol`], ["CH₃/H eklips", `${B.eclH} kJ/mol`], ["CH₃/CH₃ eklips", `${B.eclMe} kJ/mol`]] },
  now: { text: "Konformasi saat ini pada kurva.", facts: s => { const p = M.phiAt(M.tOf(s, 'newman')); return [['φ', `${p.toFixed(0)}°`], ['E', `${M.butaneE(p).toFixed(1)} kJ/mol`]]; } },
  strain: { text: "Energi regangan setiap cincin: kalor pembakaran tambahan dibandingkan rantai tanpa regangan dengan jumlah gugus CH₂ yang sama.", facts: () => M.RINGS.map(r => [r.name, `${kj(r.kcal)} kJ/mol`]) },
  ...Object.fromEntries(M.RINGS.map(r => [r.key, { text: `${r.name[0].toUpperCase() + r.name.slice(1)}, (CH₂)${String.fromCharCode(0x2080 + r.n)}.`, facts: () => [["sudut cincin datar", `${M.planarAngle(r.n)}°`], ['strain', `${kj(r.kcal)} kJ/mol`]] }])),
  ring: { text: "Sikloheksana dalam konformasi kursi: tiga karbon naik, tiga turun, bergantian. Semua ikatan C–C berselang-seling.", facts: s => [['now', M.flipU(M.tOf(s, 'chair')) < 0.5 ? "kursi pertama" : "kursi terbalik"]] },
  axial: { text: "Enam hidrogen yang semula aksial: tiga naik, tiga turun, bergantian. Setelah pembalikan, mereka ekuatorial, tetap pada sisi yang sama.", facts: () => [['count', '6'], ['direction', "sejajar sumbu cincin"]] },
  equatorial: { text: "Enam yang semula ekuatorial, keluar mengelilingi tepi. Setelah pembalikan, mereka aksial.", facts: () => [['count', '6']] },
  mecy: { text: "Metilsikloheksana berbalik di antara dua kursinya: metil ekuatorial, lalu metil aksial.", facts: () => [["ΔG (nilai A)", `${kj(M.AVAL.Me)} kJ/mol`], ["K pada 25 °C", `${me.K.toFixed(0)}`], ['equatorial', `${(100 * me.eq).toFixed(0)}%`]] },
  diaxial: { text: "Dengan metil aksial, hidrogen aksial pada C3 dan C5, di sisi yang sama, terdesak olehnya: dua interaksi seperti pada butana gauche.", facts: () => [['interactions', `${M.DIAXIAL}`], ["masing-masing sekitar", `${B.gauche} kJ/mol`]] },
};
