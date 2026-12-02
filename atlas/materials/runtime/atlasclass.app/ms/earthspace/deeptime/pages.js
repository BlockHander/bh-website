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
    kicker: "Bab 4", title: "Sejarah Bumi", sub: "membaca umur batuan, dan perubahan 4.5 bilion tahun",
    body: `
      <p class="lede">Bumi berusia kira-kira ${M.EARTH_AGE} bilion tahun. Tiada sesiapa di situ melihatnya terbentuk, jadi bagaimana kita tahu? Batuan menyimpan masa: sebahagian atom yang terkunci di dalamnya mereput pada kadar yang tetap dan diketahui, seperti pasir yang mengalir dalam jam pasir.</p>
      <p>Rajah menunjukkan jam itu. Dulang memuatkan 100 atom “induk” radioaktif (merah). Setiap satu mereput menjadi atom “anak” (biru) pada saat yang rawak, tetapi secara purata separuh daripadanya hilang selepas satu <b>separuh hayat</b>, separuh daripada yang tinggal selepas yang berikutnya, dan seterusnya. Kira induk dan anak dalam batuan dan anda boleh membaca berapa lama dahulu ia terbentuk.</p>
      <p>Bab ini menggunakan jam itu untuk menarikhkan Bumi dan sistem suria, menunjukkan bahawa dasar lautan muda manakala sebahagian benua purba, menyusun skala masa geologi, dan menjejak bagaimana hidupan dan planet saling mengubah.</p>`,
    cam: { target: [ST.decay - 0.6, -0.6, 0], az: 0, el: 22, dist: 36 }, lit: 'parent', look: {}, scene: 'decay',
    fig: "Atom mereput",
  },
  {
    kicker: '4.1', title: "Penarikhan radiometrik", sub: "reputan radioaktif sebagai jam",
    body: `
      <p class="lede">Isotop <b>induk</b> radioaktif mereput menjadi isotop <b>anak</b> yang stabil. Tiada sesiapa dapat memberitahu bila satu atom akan mereput, tetapi sebilangan besar daripadanya mereput pada kadar yang tetap dan boleh diramal, ditentukan oleh <b>separuh hayat</b>: masa untuk separuh atom induk mereput. Haba, tekanan dan kimia tidak mengubahnya.</p>
      <table class="data">
        <tr><th>induk</th><th>anak</th><th>separuh hayat</th></tr>
        ${M.ISOTOPES.map(([p, d, t, u]) => `<tr><td>${p}</td><td>${d}</td><td>${t.toLocaleString('en-US')} ${u}</td></tr>`).join('')}
      </table>
      <p>Selepas <i>n</i> separuh hayat, pecahan induk yang tinggal ialah ${tex.inline(String.raw`(1/2)^n`)}: separuh, suku, satu perlapan. <b>Rajah</b> menjalankan ${M.DECAY.halves} separuh hayat pada ${M.DECAY.n} atom; bilangannya bergoyang di sekitar lengkung licin kerana setiap atom mereput secara rawak.</p>
      <p><b>Membaca jam.</b> Apabila mineral menghablur, ia memerangkap atom induk tetapi (bagi mineral yang sesuai) tiada anak. Sejak itu, setiap atom anak di dalamnya pernah menjadi induk. Jika batuan mempunyai 3 atom anak bagi setiap induk, suku daripada induk asal masih tinggal: ${tex.inline(String.raw`(1/2)^2`)}, jadi ${EX1n()} separuh hayat telah berlalu. Secara umum</p>
      <div class="eq">${tex(String.raw`t = T_{1/2} \times \log_2\!\left(1 + \frac{D}{P}\right)`)}</div>
      <p><b>Contoh</b> (hipotesis). Sebiji zirkon mempunyai 1 atom plumbum-206 bagi setiap 7 uranium-238: ${tex.inline(String.raw`t = ${M.EX2.T} \times \log_2(8/7) \approx ${F(M.EX2_AGE, 2)}`)} bilion tahun.</p>
      <p>Setiap isotop sesuai untuk julat umur: uranium untuk batuan tertua, kalium–argon untuk lapisan gunung berapi, dan karbon-14 untuk benda yang pernah hidup sehingga kira-kira 50,000 tahun. Ahli geologi menyemak satu kaedah dengan kaedah lain dan dengan susunan lapisan batuan.</p>`,
    cam: { target: [ST.decay - 0.6, -0.6, 0], az: 0, el: 22, dist: 36 }, lit: 'halving', look: {}, scene: 'decay',
    fig: "Separuh hayat",
  },
  {
    kicker: '4.2', title: "Umur Bumi", sub: "ditarikhkan daripada meteorit, Bulan dan hablur purba",
    body: `
      <p class="lede">Permukaan Bumi sentiasa dibentuk semula, jadi tiada batuan yang kekal sejak kelahirannya. Umurnya datang daripada bahagian lain sistem suria, yang terbentuk pada masa yang sama, dan daripada cebisan Bumi tertua yang masih ada.</p>
      <p><b>Rajah</b> menunjukkan benda tertua yang ditarikhkan dari setiap tempat (bilion tahun):</p>
      <table class="data">
        ${M.AGES.map(a => `<tr><td>${a.what}</td><td>${a.age}</td></tr>`).join('')}
      </table>
      <p><b>Meteorit</b> ialah serpihan sisa kelahiran sistem suria, tidak pernah dicairkan atau dikitar semula. Butiran tertuanya berusia ${A.cai.age} bilion tahun, dan isotop plumbum dalam meteorit dan dalam batuan Bumi memberikan umur Bumi: ${M.EARTH_AGE} ± ${M.EARTH_ERR} bilion tahun. Clair Patterson pertama kali memperoleh nombor ini pada 1956.</p>
      <p><b>Bulan dan Marikh</b> tiada tektonik plat dan Bulan tiada cuaca, jadi permukaannya menyimpan batuan purba dan kawah daripada sistem suria awal, ketika hentaman jauh lebih kerap. Sampel Apollo mencapai ${A.moon.age} bilion tahun.</p>
      <p><b>Di Bumi</b> batuan tertua, Gneis Acasta, berusia ${A.acasta.age} bilion tahun, tetapi hablur zirkon kecil dalam batuan lebih muda di Australia berusia ${A.zircon.age} bilion tahun. Kimianya mencadangkan bahawa air cecair sudah wujud pada masa itu.</p>
      <p><b>Mengapa sedikit sangat Bumi yang sebegitu tua:</b> tektonik plat membawa dasar lautan turun ke dalam mantel, dan luluhawa serta hakisan menghancurkan batuan dan membinanya semula, jadi kebanyakan permukaan Bumi jauh lebih muda daripada planet itu. Dasar lautan tidak pernah lebih tua daripada kira-kira ${M.OLDEST_FLOOR} juta tahun (halaman 4.3).</p>`,
    cam: { target: [ST.age, 0.4, 0], az: 0, el: 6, dist: 34 }, lit: 'earth', look: {}, scene: 'age',
    fig: "Benda tertua, ditarikhkan",
  },
  {
    kicker: '4.3', title: "Dasar lautan muda, benua tua", sub: "umur batuan sebagai bukti tektonik plat",
    body: `
      <p class="lede">Menarikhkan batuan di seluruh dunia menunjukkan satu corak. Dasar lautan paling muda di rabung tengah lautan dan semakin tua secara berterusan, dengan cara yang sama di kedua-dua sisi, ke arah benua. Tiada tempat yang lebih tua daripada kira-kira ${M.OLDEST_FLOOR} juta tahun. Namun benua menyimpan batuan hingga 4 bilion tahun.</p>
      <p><b>Rajah.</b> Kerak baharu terbentuk di rabung (merah) dan dibawa menjauh di kedua-dua sisi, seperti dua tali sawat. Umur teras gerudi bertambah dengan jaraknya dari rabung. Pada kadar pemekaran ${M.FLOOR.halfRate} cm setahun di setiap sisi (hipotesis),</p>
      <div class="eq">${tex(String.raw`t = \frac{d}{v} = \frac{${k(M.EDGE_KM)}\ \text{km} \times 10^5\ \text{cm/km}}{${M.FLOOR.halfRate}\ \text{cm/yr}} \approx ${F(M.EDGE_AGE)}\ \text{million years}`)}</div>
      <p>bagi kerak ${k(M.EDGE_KM)} km dari rabung. Umur yang meningkat sekata dengan jarak bermakna dasar laut telah mekar pada kadar yang tetap.</p>
      <p><b>Mengapa berbeza?</b> Kerak lautan ialah basalt yang tumpat. Apabila ia bertemu plat lain ia tenggelam semula ke dalam mantel di zon subduksi, jadi dasar lautan lama sentiasa dimusnahkan. Kerak benua lebih tebal dan lebih ringan, terlalu terapung untuk tenggelam, jadi ia kekal, dan cebisan kerak yang sangat tua (kraton) berada di jantung benua.</p>
      <p>Bersama jalur magnet imej cermin di setiap sisi rabung, dan mendapan yang bertambah tebal menjauhinya, umur ini ialah bukti utama bagi tektonik plat pada 1960-an (bab 5).</p>`,
    cam: { target: [ST.seafloor + 0.8, 0, 0], az: 14, el: 16, dist: 33 }, lit: 'drill', look: {}, scene: 'seafloor',
    fig: "Dasar lautan menua menjauhi rabung",
  },
  {
    kicker: '4.4', title: "Masa dalam", sub: "skala masa geologi pada jam 24 jam",
    body: `
      <p class="lede">Ahli geologi membahagikan sejarah Bumi kepada <b>eon</b>, kemudian era, kala dan epok, yang kebanyakannya ditandai oleh perubahan dalam batuan dan fosil di dalamnya, dan ditarikhkan melalui kaedah radiometrik.</p>
      <table class="data">
        <tr><th>eon</th><th>bilion tahun lalu</th></tr>
        ${M.EONS.map(e => `<tr><td>${e.name}</td><td>${e.from}–${e.to}</td></tr>`).join('')}
      </table>
      <p><b>Rajah</b> memampatkan seluruh ${M.EARTH_AGE} bilion tahun ke dalam satu hari, jadi setiap jam kira-kira ${k(M.MYR_PER_HOUR)} juta tahun:</p>
      <table class="data">
        <tr><th>peristiwa</th><th>masa pada jam</th></tr>
        ${M.EVENTS.slice(1).map(([n, ga]) => `<tr><td>${n}</td><td>${M.hm(M.clockH(ga))}</td></tr>`).join('')}
      </table>
      <p>Untuk sebahagian besar hari itu hidupan ialah sel tunggal. Haiwan muncul hanya sekitar 9 malam, dinosaur pupus kira-kira ${Math.round(60 * (24 - M.clockH(EV['dinosaurs die out'])))} minit sebelum tengah malam, dan spesies kita tiba dalam ${F(M.HUMAN_S)} saat terakhir.</p>
      <p>Fanerozoik (“hidupan yang kelihatan”) dibahagikan oleh kepupusan besar-besaran, seperti kepupusan hujung Perm, ${EV['end-Permian extinction'] * 1000} juta tahun lalu, apabila kebanyakan spesies di laut pupus, dan hentaman asteroid ${EV['dinosaurs die out'] * 1000} juta tahun lalu yang menamatkan dinosaur.</p>`,
    cam: { target: [ST.clock, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'hand', look: {}, scene: 'clock',
    fig: "Sejarah Bumi dalam sehari",
  },
  {
    kicker: '4.5', title: "Hidupan dan Bumi berubah bersama", sub: "bagaimana benda hidup membentuk semula udara, lautan dan daratan",
    body: `
      <p class="lede">Hidupan bukan sahaja menyesuaikan diri dengan Bumi; ia mengubahnya, dan perubahan itu membentuk apa yang datang seterusnya. Ahli geologi menamakan ini <b>evolusi bersama</b> sistem Bumi dan hidupan.</p>
      <p><b>Oksigen.</b> Udara Bumi awal hampir tiada oksigen bebas. Sianobakteria, sel tunggal yang berfotosintesis, telah melepaskan oksigen sekurang-kurangnya ${M.GOE[0]} bilion tahun lalu, dan hamparan berlapisnya meninggalkan fosil yang dipanggil <b>stromatolit</b>, sebahagiannya berusia kira-kira ${M.STROMATOLITE} bilion tahun. Pada mulanya oksigen habis digunakan untuk mengaratkan besi terlarut, yang mendap sebagai <b>pembentukan besi berjalur</b>. Antara kira-kira ${M.GOE[0]} dan ${M.GOE[1]} bilion tahun lalu oksigen mula terkumpul dalam udara: <b>Peristiwa Pengoksidaan Besar</b>. <b>Rajah</b> menjejak kenaikan itu (skema: paras tepat masih diperdebatkan); hari ini udara ialah ${M.O2_NOW}% oksigen.</p>
      <p><b>Apa yang menyusul.</b> Oksigen membolehkan ozon terbentuk tinggi dalam atmosfera, melindungi permukaan daripada cahaya ultraungu; ia memungkinkan sel haiwan yang rakus tenaga, yang pesat mempelbagai dalam letusan Kambria kira-kira ${EV['Cambrian explosion'] * 1000} juta tahun lalu.</p>
      <p><b>Tumbuhan di darat</b>, dari kira-kira ${EV['plants on land'] * 1000} juta tahun lalu, mengubah daratan itu sendiri: akar memecahkan batuan menjadi <b>tanah</b>, memperlahankan hakisan dan mengubah aliran sungai, dan penyebaran hutan menyerap karbon dioksida daripada udara, menyejukkan iklim. Sisa mereka yang tertimbus menjadi arang batu.</p>
      <p>Maklum balas itu berjalan dua hala hari ini: terumbu batu kapur yang dibina oleh karang, karbon yang disimpan dalam tanah dan oksigen yang kita sedut semuanya dibuat oleh hidupan, dan perubahan iklim dan kimia lautan pula menentukan benda hidup mana yang berkembang.</p>`,
    cam: { target: [ST.oxygen, -0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'o2', look: {}, scene: 'oxygen',
    fig: "Oksigen dalam udara sepanjang masa",
  },
];
function EX1n() { return Math.round(Math.log2(1 + M.EX1.dp)); }

export const PLATES = {
  // 4.1
  tray: { text: "Seratus atom isotop radioaktif. Rajah berjalan melalui empat separuh hayat, kemudian bermula semula.", facts: s => { const n = M.halvesAt(s.c); return [['half-lives', F(n, 2)], ["induk tinggal", `${M.parentsAt(n)}`]]; } },
  parent: { text: "Atom induk: nukleus tidak stabil yang akan mereput. Setiap satu mempunyai peluang yang sama untuk mereput pada bila-bila masa.", facts: s => [['left', `${M.parentsAt(M.halvesAt(s.c))} of ${M.DECAY.n}`]] },
  daughter: { text: "Atom anak: hasil yang stabil. Dalam batuan tertutup ia bertimbun apabila induk hilang.", facts: s => [['made', `${M.DECAY.n - M.parentsAt(M.halvesAt(s.c))}`]] },
  halving: { text: "Pecahan induk yang tinggal berkurang separuh setiap separuh hayat: (1/2)ⁿ.", facts: () => [['1', '50%'], ['2', '25%'], ['3', '12.5%'], ['4', '6.25%']].map(([n, p]) => [`after ${n}`, p]) },
  // 4.2
  ...Object.fromEntries(M.AGES.map(a => [a.key, { text: `${a.what[0].toUpperCase() + a.what.slice(1)}.`, facts: () => [['age', `${a.age} bilion tahun`], ['from', a.where]] }])),
  // 4.3
  crust: { text: "Kerak lautan, dibawa menjauhi rabung di kedua-dua sisi. Jalur itu ialah langkah umur yang sama.", facts: () => [['spreading', `${M.FLOOR.halfRate} cm/thn setiap sisi`]] },
  ridge: { text: "Rabung tengah lautan, tempat kerak baharu terbentuk: dasar lautan paling muda.", facts: () => [['age', '0']] },
  sea: { text: "Lautan di atas. Kerak yang lebih tua telah menyejuk dan mengecut, jadi laut lebih dalam di atasnya.", facts: () => [] },
  cont: { text: "Kerak benua: granit tebal dan ringan yang terapung tinggi dan menentang subduksi.", facts: () => [["batuan tertua", `${A.acasta.age} bilion tahun`]] },
  drill: { text: "Teras gerudi dari dasar laut. Basalt di bahagian bawahnya memberikan umur kerak.", facts: s => { const km = M.probeKm(s.c); return [["dari rabung", `${k(km)} km`], ['age', `${F(M.ageAt(km))} juta tahun`]]; } },
  // 4.4
  ...Object.fromEntries(M.EONS.map(e => [e.key, { text: `Eon ${e.name}.`, facts: () => [['from', `${e.from} bilion tahun lalu`], ['to', `${e.to || 'today'}${e.to ? " bilion tahun lalu" : ''}`], ["pada jam", `${M.hm(M.clockH(e.from))} to ${M.hm(M.clockH(e.to))}`]] }])),
  events: { text: "Peristiwa penting sejarah Bumi, diletakkan mengikut umurnya.", facts: () => M.EVENTS.slice(1).map(([n, ga]) => [n, M.hm(M.clockH(ga))]) },
  hand: { text: "Jarum menyapu dari pembentukan Bumi pada tengah malam hingga hari ini pada tengah malam berikutnya.", facts: s => { const h = M.clockNow(s.c); return [['time', M.hm(h)], ["bilion tahun lalu", F(M.EARTH_AGE * (1 - h / 24), 2)]]; } },
  // 4.5
  o2: { text: "Oksigen dalam atmosfera, sebagai bahagian daripada 20.95% hari ini. Skema: pembinaan semula yang diterbitkan tidak sepakat, terutamanya antara 2 dan 0.6 bilion tahun lalu.", facts: s => { const g = M.oxyGa(s.c); return [["bilion tahun lalu", F(g, 2)], ['oxygen', `${Math.round(100 * M.o2At(g))}% hari ini`]]; } },
  goe: { text: "Peristiwa Pengoksidaan Besar: oksigen yang dihasilkan sianobakteria akhirnya melebihi apa yang boleh diserap oleh batuan dan besi terlarut.", facts: () => [['when', `${M.GOE[0]}–${M.GOE[1]} bilion tahun lalu`]] },
  life: { text: "Peristiwa penting sejarah hidupan yang mengubah planet.", facts: () => [['stromatolites', `${M.STROMATOLITE} bilion thn lalu`], ['plants on land', `${EV['plants on land'] * 1000} juta thn lalu`]] },
};
