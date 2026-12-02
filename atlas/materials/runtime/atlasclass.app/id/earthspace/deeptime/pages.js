// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const A = Object.fromEntries(M.AGES.map(a => [a.key, a]));
const EV = Object.fromEntries(M.EVENTS);

export const PAGES = [
  {
    kicker: "Bab 4", title: "Sejarah Bumi", sub: "membaca umur batuan, dan 4.5 miliar tahun perubahan",
    body: `
      <p class="lede">Bumi berumur sekitar ${M.EARTH_AGE} miliar tahun. Tidak ada yang menyaksikan pembentukannya, jadi bagaimana kita tahu? Batuan menyimpan waktu: sebagian atom yang terkunci di dalamnya meluruh pada laju yang tetap dan diketahui, seperti pasir yang mengalir dalam jam pasir.</p>
      <p>Gambar memperlihatkan jam itu. Sebuah baki memuat 100 atom “induk” radioaktif (merah). Masing-masing meluruh menjadi atom “anak” (biru) pada saat yang acak, tetapi rata-rata separuhnya hilang setelah satu <b>waktu paruh</b>, separuh dari sisanya setelah berikutnya, dan seterusnya. Hitung induk dan anak dalam sebuah batuan dan kamu dapat membaca berapa lama lalu batuan itu terbentuk.</p>
      <p>Bab ini memakai jam itu untuk menanggali Bumi dan tata surya, menunjukkan bahwa dasar laut itu muda sementara sebagian benua sangat purba, menyusun skala waktu geologi, dan menelusuri bagaimana kehidupan dan planet saling mengubah.</p>`,
    cam: { target: [ST.decay - 0.6, -0.6, 0], az: 0, el: 22, dist: 36 }, lit: 'parent', look: {}, scene: 'decay',
    fig: "Atom yang meluruh",
  },
  {
    kicker: '4.1', title: "Penanggalan radiometrik", sub: "peluruhan radioaktif sebagai jam",
    body: `
      <p class="lede">Isotop <b>induk</b> radioaktif meluruh menjadi isotop <b>anak</b> yang stabil. Tidak ada yang bisa mengatakan kapan satu atom akan meluruh, tetapi sejumlah besar atom meluruh dengan laju tetap yang dapat diprediksi, ditentukan oleh <b>waktu paruh</b>: waktu yang diperlukan separuh atom induk untuk meluruh. Panas, tekanan, dan kimia tidak mengubahnya.</p>
      <table class="data">
        <tr><th>induk</th><th>anak</th><th>waktu paruh</th></tr>
        ${M.ISOTOPES.map(([p, d, t, u]) => `<tr><td>${p}</td><td>${d}</td><td>${t.toLocaleString('en-US')} ${u}</td></tr>`).join('')}
      </table>
      <p>Setelah <i>n</i> waktu paruh, bagian induk yang tersisa adalah ${tex.inline(String.raw`(1/2)^n`)}: separuh, seperempat, seperdelapan. <b>Gambar</b> menjalankan ${M.DECAY.halves} waktu paruh pada ${M.DECAY.n} atom; jumlahnya bergoyang di sekitar kurva mulus karena setiap atom meluruh secara acak.</p>
      <p><b>Membaca jam.</b> Ketika mineral mengkristal, ia memerangkap atom induk tetapi (untuk mineral yang tepat) tidak ada anak. Sejak saat itu, setiap atom anak di dalamnya dulunya adalah induk. Jika sebuah batuan memiliki 3 atom anak untuk setiap induk, seperempat induk asli tersisa: ${tex.inline(String.raw`(1/2)^2`)}, sehingga ${EX1n()} waktu paruh telah berlalu. Secara umum</p>
      <div class="eq">${tex(String.raw`t = T_{1/2} \times \log_2\!\left(1 + \frac{D}{P}\right)`)}</div>
      <p><b>Contoh</b> (hipotetis). Sebuah zirkon memiliki 1 atom timbal-206 untuk setiap 7 uranium-238: ${tex.inline(String.raw`t = ${M.EX2.T} \times \log_2(8/7) \approx ${F(M.EX2_AGE, 2)}`)} miliar tahun.</p>
      <p>Setiap isotop cocok untuk rentang umur tertentu: uranium untuk batuan tertua, kalium–argon untuk lapisan vulkanik, dan karbon-14 untuk makhluk yang dulu hidup hingga berumur sekitar 50,000 tahun. Para ahli geologi memeriksa satu metode terhadap metode lain dan terhadap urutan lapisan batuan.</p>`,
    cam: { target: [ST.decay - 0.6, -0.6, 0], az: 0, el: 22, dist: 36 }, lit: 'halving', look: {}, scene: 'decay',
    fig: "Waktu paruh",
  },
  {
    kicker: '4.2', title: "Umur Bumi", sub: "ditanggali dari meteorit, Bulan, dan kristal purba",
    body: `
      <p class="lede">Permukaan Bumi terus-menerus dibentuk ulang, sehingga tidak ada batuan yang bertahan dari kelahirannya. Umurnya berasal dari bagian tata surya lainnya, yang terbentuk pada waktu yang sama, dan dari bagian Bumi tertua yang masih tersisa.</p>
      <p><b>Gambar</b> memperlihatkan benda tertua yang telah ditanggali dari tiap tempat (miliar tahun):</p>
      <table class="data">
        ${M.AGES.map(a => `<tr><td>${a.what}</td><td>${a.age}</td></tr>`).join('')}
      </table>
      <p><b>Meteorit</b> adalah puing sisa kelahiran tata surya, tidak pernah meleleh atau didaur ulang. Butiran tertuanya berumur ${A.cai.age} miliar tahun, dan isotop timbal pada meteorit dan batuan Bumi memberikan umur Bumi: ${M.EARTH_AGE} ± ${M.EARTH_ERR} miliar tahun. Clair Patterson pertama kali memperoleh angka ini pada 1956.</p>
      <p><b>Bulan dan Mars</b> tidak memiliki tektonik lempeng dan Bulan tidak memiliki cuaca, sehingga permukaannya menyimpan batuan purba dan kawah dari tata surya awal, ketika tumbukan jauh lebih sering. Sampel Apollo mencapai ${A.moon.age} miliar tahun.</p>
      <p><b>Di Bumi</b> batuan tertua, Gneiss Acasta, berumur ${A.acasta.age} miliar tahun, tetapi kristal zirkon kecil dalam batuan yang lebih muda di Australia berumur ${A.zircon.age} miliar tahun. Kimianya mengisyaratkan bahwa air cair sudah ada saat itu.</p>
      <p><b>Mengapa begitu sedikit Bumi yang setua itu:</b> tektonik lempeng membawa dasar laut turun ke mantel, dan pelapukan serta erosi menggerus batuan dan membangunnya kembali, sehingga sebagian besar permukaan Bumi jauh lebih muda daripada planetnya. Dasar laut tidak pernah lebih tua dari sekitar ${M.OLDEST_FLOOR} juta tahun (halaman 4.3).</p>`,
    cam: { target: [ST.age, 0.4, 0], az: 0, el: 6, dist: 34 }, lit: 'earth', look: {}, scene: 'age',
    fig: "Benda-benda tertua, ditanggali",
  },
  {
    kicker: '4.3', title: "Dasar laut muda, benua tua", sub: "umur batuan sebagai bukti tektonik lempeng",
    body: `
      <p class="lede">Menanggali batuan di seluruh dunia menunjukkan sebuah pola. Dasar laut paling muda di punggungan tengah samudra dan makin tua secara bertahap, dengan cara yang sama di kedua sisi, ke arah benua. Tidak ada yang lebih tua dari sekitar ${M.OLDEST_FLOOR} juta tahun. Benua, sebaliknya, menyimpan batuan hingga berumur 4 miliar tahun.</p>
      <p><b>Gambar.</b> Kerak baru terbentuk di punggungan (merah) dan terbawa menjauh ke kedua sisi, seperti dua sabuk pengantar. Umur inti bor bertambah seiring jaraknya dari punggungan. Pada laju pemekaran ${M.FLOOR.halfRate} cm per tahun di setiap sisi (hipotetis),</p>
      <div class="eq">${tex(String.raw`t = \frac{d}{v} = \frac{${k(M.EDGE_KM)}\ \text{km} \times 10^5\ \text{cm/km}}{${M.FLOOR.halfRate}\ \text{cm/yr}} \approx ${F(M.EDGE_AGE)}\ \text{million years}`)}</div>
      <p>untuk kerak yang berjarak ${k(M.EDGE_KM)} km dari punggungan. Umur yang naik merata menurut jarak berarti dasar laut memekar dengan laju tetap.</p>
      <p><b>Mengapa berbeda?</b> Kerak samudra adalah basalt yang padat. Di tempat ia bertemu lempeng lain, ia tenggelam kembali ke mantel di zona subduksi, sehingga dasar laut tua selalu dihancurkan. Kerak benua lebih tebal dan lebih ringan, terlalu mengapung untuk tenggelam, sehingga bertahan, dan bagian kerak yang sangat tua (kraton) berada di jantung benua.</p>
      <p>Bersama dengan garis-garis magnetik cermin di setiap sisi punggungan, dan sedimen yang makin tebal menjauhi punggungan, umur-umur ini menjadi bukti kunci tektonik lempeng pada 1960-an (bab 5).</p>`,
    cam: { target: [ST.seafloor + 0.8, 0, 0], az: 14, el: 16, dist: 33 }, lit: 'drill', look: {}, scene: 'seafloor',
    fig: "Dasar laut menua menjauhi punggungan",
  },
  {
    kicker: '4.4', title: "Waktu yang dalam", sub: "skala waktu geologi pada jam 24 jam",
    body: `
      <p class="lede">Para ahli geologi membagi sejarah Bumi menjadi <b>eon</b>, lalu era, periode, dan kala, yang sebagian besar ditandai oleh perubahan pada batuan dan fosil di dalamnya, serta ditanggali dengan metode radiometrik.</p>
      <table class="data">
        <tr><th>eon</th><th>miliar tahun lalu</th></tr>
        ${M.EONS.map(e => `<tr><td>${e.name}</td><td>${e.from}–${e.to}</td></tr>`).join('')}
      </table>
      <p><b>Gambar</b> memampatkan seluruh ${M.EARTH_AGE} miliar tahun ke dalam satu hari, sehingga setiap jam sekitar ${k(M.MYR_PER_HOUR)} juta tahun:</p>
      <table class="data">
        <tr><th>peristiwa</th><th>waktu pada jam</th></tr>
        ${M.EVENTS.slice(1).map(([n, ga]) => `<tr><td>${n}</td><td>${M.hm(M.clockH(ga))}</td></tr>`).join('')}
      </table>
      <p>Hampir sepanjang hari kehidupan hanyalah sel tunggal. Hewan baru muncul sekitar jam 9 malam, dinosaurus punah sekitar ${Math.round(60 * (24 - M.clockH(EV['dinosaurs die out'])))} menit sebelum tengah malam, dan spesies kita tiba dalam ${F(M.HUMAN_S)} detik terakhir.</p>
      <p>Fanerozoikum (“kehidupan yang tampak”) dipisahkan oleh kepunahan massal, seperti akhir Perm, ${EV['end-Permian extinction'] * 1000} juta tahun lalu, ketika sebagian besar spesies di laut punah, dan tumbukan asteroid ${EV['dinosaurs die out'] * 1000} juta tahun lalu yang mengakhiri dinosaurus.</p>`,
    cam: { target: [ST.clock, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'hand', look: {}, scene: 'clock',
    fig: "Sejarah Bumi dalam sehari",
  },
  {
    kicker: '4.5', title: "Kehidupan dan Bumi berubah bersama", sub: "bagaimana makhluk hidup membentuk ulang udara, lautan, dan daratan",
    body: `
      <p class="lede">Kehidupan tidak hanya beradaptasi dengan Bumi; ia mengubahnya, dan perubahan itu membentuk apa yang datang berikutnya. Para ahli geologi menyebut ini <b>koevolusi</b> sistem Bumi dan kehidupan.</p>
      <p><b>Oksigen.</b> Udara Bumi awal hampir tidak mengandung oksigen bebas. Sianobakteri, sel tunggal yang berfotosintesis, sudah melepaskan oksigen setidaknya ${M.GOE[0]} miliar tahun lalu, dan tikar berlapis mereka meninggalkan fosil yang disebut <b>stromatolit</b>, sebagian berumur sekitar ${M.STROMATOLITE} miliar tahun. Mula-mula oksigen habis dipakai untuk mengaratkan besi terlarut, yang mengendap sebagai <b>formasi besi berpita</b>. Antara sekitar ${M.GOE[0]} dan ${M.GOE[1]} miliar tahun lalu oksigen mulai menumpuk di udara: <b>Peristiwa Oksidasi Besar</b>. <b>Gambar</b> menelusuri kenaikannya (skematis: kadar pastinya masih diperdebatkan); hari ini udara mengandung ${M.O2_NOW}% oksigen.</p>
      <p><b>Apa yang menyusul.</b> Oksigen memungkinkan ozon terbentuk tinggi di atmosfer, melindungi permukaan dari sinar ultraviolet; ia memungkinkan sel hewan yang haus energi, yang beragam dengan cepat dalam ledakan Kambrium sekitar ${EV['Cambrian explosion'] * 1000} juta tahun lalu.</p>
      <p><b>Tumbuhan di darat</b>, sejak sekitar ${EV['plants on land'] * 1000} juta tahun lalu, mengubah daratan itu sendiri: akar memecah batuan menjadi <b>tanah</b>, memperlambat erosi, dan mengubah aliran sungai, dan menyebarnya hutan menarik karbon dioksida dari udara, mendinginkan iklim. Sisa-sisanya yang terkubur menjadi batu bara.</p>
      <p>Umpan balik itu berjalan dua arah hingga kini: terumbu batu gamping yang dibangun karang, karbon yang tersimpan di tanah, dan oksigen yang kita hirup semuanya dibuat oleh kehidupan, dan perubahan iklim serta kimia laut pada gilirannya menentukan makhluk hidup mana yang berkembang.</p>`,
    cam: { target: [ST.oxygen, -0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'o2', look: {}, scene: 'oxygen',
    fig: "Oksigen di udara sepanjang waktu",
  },
];
function EX1n() { return Math.round(Math.log2(1 + M.EX1.dp)); }

export const PLATES = {
  // 4.1
  tray: { text: "Seratus atom isotop radioaktif. Gambar berjalan melalui empat waktu paruh, lalu mulai lagi.", facts: s => { const n = M.halvesAt(s.c); return [['half-lives', F(n, 2)], ["induk tersisa", `${M.parentsAt(n)}`]]; } },
  parent: { text: "Atom induk: inti tidak stabil yang akan meluruh. Masing-masing punya peluang meluruh yang sama pada setiap saat.", facts: s => [['left', `${M.parentsAt(M.halvesAt(s.c))} of ${M.DECAY.n}`]] },
  daughter: { text: "Atom anak: hasil yang stabil. Dalam batuan tertutup, jumlahnya menumpuk saat induk menghilang.", facts: s => [['made', `${M.DECAY.n - M.parentsAt(M.halvesAt(s.c))}`]] },
  halving: { text: "Bagian induk yang tersisa berkurang separuh setiap waktu paruh: (1/2)ⁿ.", facts: () => [['1', '50%'], ['2', '25%'], ['3', '12.5%'], ['4', '6.25%']].map(([n, p]) => [`after ${n}`, p]) },
  // 4.2
  ...Object.fromEntries(M.AGES.map(a => [a.key, { text: `${a.what[0].toUpperCase() + a.what.slice(1)}.`, facts: () => [['age', `${a.age} miliar tahun`], ['from', a.where]] }])),
  // 4.3
  crust: { text: "Kerak samudra, terbawa menjauh dari punggungan ke kedua sisi. Garis-garisnya adalah langkah umur yang sama.", facts: () => [['spreading', `${M.FLOOR.halfRate} cm/tahun tiap sisi`]] },
  ridge: { text: "Punggungan tengah samudra, tempat kerak baru terbentuk: dasar laut termuda.", facts: () => [['age', '0']] },
  sea: { text: "Laut di atasnya. Kerak yang lebih tua telah mendingin dan menyusut, sehingga laut lebih dalam di atasnya.", facts: () => [] },
  cont: { text: "Kerak benua: granit tebal dan ringan yang mengapung tinggi dan menahan subduksi.", facts: () => [["batuan tertua", `${A.acasta.age} miliar tahun`]] },
  drill: { text: "Inti bor dari dasar laut. Basalt di dasarnya memberikan umur kerak.", facts: s => { const km = M.probeKm(s.c); return [["dari punggungan", `${k(km)} km`], ['age', `${F(M.ageAt(km))} juta tahun`]]; } },
  // 4.4
  ...Object.fromEntries(M.EONS.map(e => [e.key, { text: `Eon ${e.name}.`, facts: () => [['from', `${e.from} miliar tahun lalu`], ['to', `${e.to || 'today'}${e.to ? " miliar tahun lalu" : ''}`], ["pada jam", `${M.hm(M.clockH(e.from))} to ${M.hm(M.clockH(e.to))}`]] }])),
  events: { text: "Tonggak sejarah Bumi, ditempatkan menurut umurnya.", facts: () => M.EVENTS.slice(1).map(([n, ga]) => [n, M.hm(M.clockH(ga))]) },
  hand: { text: "Jarum menyapu dari pembentukan Bumi pada tengah malam hingga hari ini pada tengah malam berikutnya.", facts: s => { const h = M.clockNow(s.c); return [['time', M.hm(h)], ["miliar tahun lalu", F(M.EARTH_AGE * (1 - h / 24), 2)]]; } },
  // 4.5
  o2: { text: "Oksigen di atmosfer, sebagai bagian dari 20.95% hari ini. Skematis: rekonstruksi yang diterbitkan berbeda-beda, terutama antara 2 dan 0.6 miliar tahun lalu.", facts: s => { const g = M.oxyGa(s.c); return [["miliar tahun lalu", F(g, 2)], ['oxygen', `${Math.round(100 * M.o2At(g))}% dari hari ini`]]; } },
  goe: { text: "Peristiwa Oksidasi Besar: oksigen yang dibuat sianobakteri akhirnya melampaui yang dapat diserap batuan dan besi terlarut.", facts: () => [['when', `${M.GOE[0]}–${M.GOE[1]} miliar tahun lalu`]] },
  life: { text: "Tonggak sejarah kehidupan yang mengubah planet.", facts: () => [['stromatolites', `${M.STROMATOLITE} miliar tahun lalu`], ['plants on land', `${EV['plants on land'] * 1000} juta tahun lalu`]] },
};
