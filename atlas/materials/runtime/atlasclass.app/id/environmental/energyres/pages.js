// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');
const pct = x => `${Math.round(x * 100)}%`;
const GJ = x => Math.round(M.GJ(x));
const P = M.PERCAP, D = M.DAM, B = M.BULB, H = M.HEAT;
const mixRow = M.MIX.map(m => `<tr><td>${m.name}</td><td>${m.ej}</td><td>${F(100 * m.ej / M.MIX_TOTAL)}%</td></tr>`).join('');
const resTable = ['oil', 'gas', 'coal'].map(f => `<tr><td>${f === 'gas' ? "gas alam" : f}</td>${M.RESERVES[f].slice(0, 3).map(([n, s]) => `<td>${n} ${F(s)}%</td>`).join('')}</tr>`).join('');
const rankRows = M.RANKS.slice(1).map(r => `<tr><td>${r.name}</td><td>${r.c ? `${r.c[0]}–${r.c[1]}%` : "lebih rendah daripada batu bara"}</td><td>${r.note}</td></tr>`).join('');
const incKwh = M.kwhYear(B.inc), ledKwh = M.kwhYear(B.led);

export const PAGES = [
  {
    kicker: "Bab 6", title: "Sumber daya energi dan konsumsi", sub: "dari mana energi kita berasal, dan berapa biayanya",
    body: `
      <p class="lede">Hampir semua yang dilakukan manusia berjalan dengan energi: panas untuk rumah, bahan bakar untuk kendaraan, listrik untuk lampu dan mesin. Unit ini menanyakan dari mana energi itu berasal dan apa akibat pemakaiannya bagi lingkungan.</p>
      <p>Kolom pada gambar adalah energi primer dunia pada 2023, ${M.MIX_TOTAL} EJ, dalam skala. Minyak, batu bara, dan gas alam, blok-blok gelap, menyediakan sekitar ${pct(M.FOSSIL_SHARE)} darinya. Batang-batangnya menunjukkan betapa tidak meratanya pembagian itu: seorang warga Amerika Serikat memakai sekitar ${Math.round(P[0].y1 / P[3].y1)} kali energi seorang warga India.</p>
      <p>Bab ini dimulai dengan perbedaan antara sumber daya tak terbarukan dan terbarukan serta cara dunia memakainya. Kemudian bab ini mengikuti tiap sumber secara bergiliran: bahan bakar fosil serta cara diekstraksi dan dibakar, fisi nuklir, biomassa, surya, tenaga air, panas bumi, sel bahan bakar hidrogen, dan angin, masing-masing dengan untung ruginya. Bab ini diakhiri dengan sumber termurah dari semuanya: energi yang tidak dipakai.</p>`,
    cam: { target: [ST.use - 0.3, 0.2, 0], az: 0, el: 4, dist: 40 }, lit: 'mix', look: {}, scene: 'use',
    fig: "Energi dunia",
  },
  {
    kicker: '6.1', title: "Sumber daya terbarukan dan tak terbarukan", sub: "persediaan tetap, atau aliran yang terus diisi ulang",
    body: `
      <p class="lede">Sumber daya energi bersifat <b>tak terbarukan</b> jika ada dalam jumlah tetap dan tidak dapat diganti dalam skala waktu manusia. Sumber daya itu <b>terbarukan</b> jika proses alam mengisinya kembali pada laju yang sama atau mendekati laju pemakaian kita.</p>
      <p><b>Tak terbarukan.</b> Batu bara, minyak, dan gas alam terbentuk dari organisme yang terkubur selama jutaan tahun; uranium dibuat di bintang sebelum Bumi terbentuk. Setelah dibakar atau dibelah, energi yang dikandungnya hilang, berubah menjadi panas dan limbah. Pada gambar, ${M.STOCK.mined} dari ${M.STOCK.blocks} blok batu bara di lapisan itu ditambang habis dalam satu putaran: lapisannya hanya menyusut.</p>
      <p><b>Terbarukan.</b> Sebagian sumber daya terbarukan <b>tidak dapat habis</b>: sinar matahari, angin, air yang bergerak, pasang surut, dan panas dalam Bumi ada baik kita pakai maupun tidak. Yang lain <b>dapat habis</b>: kayu dan biomassa lain tumbuh kembali, tetapi hanya jika kita memanennya tidak lebih cepat daripada pertumbuhannya kembali. Hutan kayu pada gambar kehilangan satu pohon pada satu waktu dan menumbuhkannya kembali sebelum pohon berikutnya ditebang, sehingga jumlahnya tetap. Jika ditebang lebih cepat daripada pertumbuhannya, hutan itu akan menyusut seperti batu bara.</p>
      <table class="data">
        <tr><th>jenis</th><th>contoh</th><th>apa yang membatasinya</th></tr>
        <tr><td>tak terbarukan</td><td>batu bara, minyak, gas alam, uranium</td><td>jumlah tetap di dalam tanah</td></tr>
        <tr><td>terbarukan, dapat habis</td><td>kayu, tanaman untuk etanol, biomassa lain</td><td>laju pertumbuhan kembali</td></tr>
        <tr><td>terbarukan, tidak dapat habis</td><td>surya, angin, tenaga air, pasang surut, panas bumi</td><td>di mana dan kapan tersedia</td></tr>
      </table>
      <p>Tenaga nuklir dihitung sebagai tak terbarukan karena bahan bakar uraniumnya ditambang dari persediaan yang tetap.</p>`,
    cam: { target: [ST.stock, 0.4, 0], az: 10, el: 12, dist: 42 }, lit: 'mined', look: {}, scene: 'stock',
    fig: "Persediaan dan aliran",
  },
  {
    kicker: '6.2', title: "Konsumsi energi global", sub: "siapa memakai berapa banyak, dan dari apa",
    body: `
      <p class="lede">Pemakaian energi tidak terbagi merata. Orang di negara maju memakai energi berkali-kali lipat lebih banyak per orang daripada orang di negara berkembang, dan sebagian besar energi dunia masih berasal dari bahan bakar fosil.</p>
      <table class="data">
        <tr><th>energi primer per orang</th><th>${M.YEARS[0]}</th><th>${M.YEARS[1]}</th></tr>
        ${P.map(p => `<tr><td>${p.name}</td><td>${GJ(p.y0)} GJ</td><td>${GJ(p.y1)} GJ</td></tr>`).join('')}
      </table>
      <p>(Our World in Data, dari Energy Institute Statistical Review.) Pada ${M.YEARS[1]} seorang warga Amerika memakai sekitar ${Math.round(P[0].y1 / P[3].y1)} kali energi seorang warga India. Pemakaian per orang turun di Amerika Serikat dan Jerman saat perekonomian mereka beralih ke jasa dan menjadi lebih efisien. Di Tiongkok pemakaiannya naik sekitar ${F(P[2].y1 / P[2].y0, 1)} kali lipat, hampir mencapai tingkat Jerman.</p>
      <p><b>Pembangunan menaikkan permintaan.</b> Saat negara berkembang mengindustri, mereka membangun pabrik, jaringan listrik, dan jalan serta membeli mobil dan peralatan, dan pemakaian energi mereka, sebagian besar bahan bakar fosil, naik. Seiring industrialisasi dunia, total permintaan naik: energi primer dunia mencapai rekor ${M.MIX_TOTAL} EJ (eksajoule, 10<sup>18</sup> J) pada 2023, sekitar ${M.WORLD_GJ} GJ per orang.</p>
      <table class="data">
        <tr><th>dunia, 2023</th><th>EJ</th><th>bagian</th></tr>${mixRow}
      </table>
      <p>Minyak, batu bara, dan gas alam bersama-sama menyediakan sekitar ${pct(M.FOSSIL_SHARE)} (Energy Institute, 2024).</p>
      <p><b>Apa yang dipilih orang.</b> Sumber mana yang dipakai suatu negara, dan bagaimana, bergantung pada <b>ketersediaan</b> (batu bara di Tiongkok dan India, tenaga air di Norwegia dan Brasil), <b>harga</b>, dan <b>regulasi pemerintah</b>: subsidi, pajak, standar efisiensi, dan batas pencemaran.</p>`,
    cam: { target: [ST.use - 0.3, 0.2, 0], az: 0, el: 4, dist: 40 }, lit: 'developing', look: {}, scene: 'use',
    fig: "Pemakaian energi per orang",
  },
  {
    kicker: '6.3', title: "Jenis dan kegunaan bahan bakar", sub: "kayu, gambut, batu bara, minyak, dan gas",
    body: `
      <p class="lede">Bahan bakar menyimpan energi kimia yang dilepaskan sebagai panas ketika dibakar. Bahan bakar mana yang dipakai orang bergantung pada apa yang tersedia, berapa harganya, dan untuk apa dipakai.</p>
      <p><b>Kayu</b> dibakar sebagai kayu bakar atau sebagai <b>arang</b> (kayu yang dipanaskan dengan sedikit udara, sehingga sebagian besar sisanya adalah karbon). Kayu banyak dipakai di negara berkembang karena mudah didapat, sering gratis untuk dikumpulkan.</p>
      <p><b>Gambut</b> adalah materi tumbuhan yang terurai sebagian dari rawa tergenang, tempat oksigen yang terlalu sedikit mencegahnya membusuk sepenuhnya. Setelah dikeringkan, gambut dapat dibakar.</p>
      <p><b>Batu bara.</b> Terkubur lebih dalam di bawah lebih banyak sedimen, gambut ditekan dan dipanaskan. Air dan senyawa lain terusir dan karbon terkonsentrasi: lignit, lalu batu bara subbituminus dan bituminus, lalu antrasit. Panas, tekanan, dan kedalaman penguburan menentukan jenisnya. Batu bara berperingkat lebih tinggi mengandung lebih banyak karbon dan melepaskan lebih banyak panas per kilogram.</p>
      <table class="data">
        <tr><th>tahap</th><th>karbon (EIA)</th><th></th></tr>${rankRows}
      </table>
      <p><b>Gas alam</b> sebagian besar adalah metana (CH<sub>4</sub>). Gas alam adalah bahan bakar fosil yang pembakarannya paling bersih: ia melepaskan lebih sedikit CO<sub>2</sub> per satuan energi daripada batu bara atau minyak, dan hampir tidak ada belerang atau partikulat.</p>
      <p><b>Minyak mentah</b> disuling menjadi bahan bakar untuk kegunaan tertentu: bensin dan solar untuk kendaraan, bahan bakar jet, minyak pemanas, dan aspal. Minyak juga dapat diperoleh dari <b>pasir tar</b>, campuran lempung, pasir, air, dan <b>bitumen</b> (minyak berat seperti tar), seperti di Alberta, Kanada; mengekstraksinya membutuhkan banyak energi dan air serta mengupas lahan.</p>
      <p><b>Kogenerasi</b> memakai satu bahan bakar untuk menghasilkan listrik sekaligus panas yang berguna: panas buangan pembangkit menghangatkan gedung di dekatnya atau sebuah pabrik, bukan dibuang begitu saja.</p>`,
    cam: { target: [ST.coal + 0.2, 0.4, 0], az: -6, el: 8, dist: 36 }, lit: 'burial', look: {}, scene: 'coal',
    fig: "Batu bara dari materi tumbuhan",
  },
  {
    kicker: '6.4', title: "Sebaran sumber daya energi alam", sub: "mengapa minyak, gas, dan batu bara berada di tempatnya",
    body: `
      <p class="lede">Batu bara, minyak mentah, gas alam, dan bijih logam tidak tersebar merata di Bumi. Tempat keberadaannya bergantung pada <b>sejarah geologi</b> setiap wilayah.</p>
      <p><b>Minyak dan gas</b> terbentuk dari plankton yang terkubur dalam lumpur dasar laut. Selama jutaan tahun, panas di kedalaman “memasak” bahan organik dalam <b>batuan induk</b> ini menjadi minyak dan gas. Karena lebih ringan daripada air, keduanya <b>bermigrasi</b> ke atas melalui batuan berpori sampai ada sesuatu yang menghentikannya. Pada gambar, minyak (merah) naik keluar dari serpih, masuk ke batu pasir berpori, dan naik di sepanjang lipatan sampai puncaknya, tertahan di sana oleh <b>batuan penutup</b> yang kedap: sebuah <b>perangkap</b>. Gas terkumpul di atas, lalu minyak, lalu air.</p>
      <p>Jadi minyak hanya ditemukan di tempat empat hal bertemu: laut purba yang kaya kehidupan, penguburan yang cukup dalam untuk memasaknya, batuan berpori untuk menampungnya, dan penyegel di atasnya. Batu bara membutuhkan rawa purba yang terkubur dalam. Bijih terbentuk di tempat magma atau air panas yang bersirkulasi memusatkan logam.</p>
      <table class="data">
        <tr><th>cadangan terbukti, akhir 2020</th><th colspan="3">bagian terbesar dari dunia</th></tr>${resTable}
      </table>
      <p>(BP Statistical Review of World Energy, 2021.) Timur Tengah sendiri memiliki ${F(M.MIDEAST_OIL)}% minyak terbukti dunia. Sebaran yang tidak merata membentuk perdagangan dan politik: negara tanpa cadangan harus mengimpor, dan harga berayun mengikuti peristiwa di negara-negara pengekspor.</p>`,
    cam: { target: [ST.trap + 1.6, -0.8, 0], az: 10, el: 8, dist: 40 }, lit: 'migrate', look: {}, scene: 'trap',
    fig: "Perangkap minyak dan gas",
  },
  {
    kicker: '6.5', title: "Bahan bakar fosil", sub: "ekstraksi, pembakaran, dan listrik",
    body: `
      <p class="lede">Membakar bahan bakar fosil adalah reaksi kimia dengan oksigen yang melepaskan energi dan menghasilkan karbon dioksida dan air. Untuk metana:</p>
      <div class="eq">${tex(String.raw`\mathrm{CH_4 + 2\,O_2 \rightarrow CO_2 + 2\,H_2O}`)}</div>
      <p>Setiap mol metana yang dibakar melepaskan ${M.CH4_KJ} kJ.</p>
      <p><b>Listrik dari panas.</b> Di pembangkit, bahan bakar dibakar di bawah ketel uap. Panas mengubah air menjadi uap bertekanan tinggi, uap memutar <b>turbin</b>, dan turbin memutar <b>generator</b> yang menghasilkan listrik. Uap kemudian didinginkan kembali menjadi air di kondensor dan dipompa berputar lagi. Sebagian besar energi bahan bakar keluar sebagai panas buangan: pembangkit dengan laju kalor ${k(M.HEAT_RATE)} Btu per kWh mengubah ${k(M.BTU_KWH)} ÷ ${k(M.HEAT_RATE)} = ${pct(M.PLANT_EFF)} darinya.</p>
      <p><b>Ekstraksi.</b> Batu bara digali dari tambang bawah tanah atau dengan penambangan permukaan, yang mengupas lahan di atas lapisannya. Minyak dan gas dipompa dari sumur.</p>
      <p><b>Perekahan hidrolik (fracking)</b> membebaskan gas alam, dan minyak, dari serpih, yang porinya terlalu rapat bagi gas untuk mengalir. Sumur dibor ke bawah lalu ke samping sepanjang serpih. Cairan, sekitar ${M.FLUID.water}% air, ${M.FLUID.sand}% pasir, dan ${M.FLUID.chem}% bahan kimia (US DOE), dipompa turun dengan tekanan tinggi untuk memecah batuan; pasir menyangga retakan tetap terbuka, dan gas mengalir naik melalui sumur. Sebuah sumur memakai median sekitar ${F(M.FLUID.gallons / 1e6)} juta galon air (EPA, 2016).</p>
      <p><b>Risikonya.</b> Perekahan hidrolik dapat menyebabkan <b>pencemaran air tanah</b>: selubung sumur yang rusak atau tumpahan di permukaan membuat metana, cairan rekah, atau air limbah asin yang sarat logam masuk ke akuifer. Perekahan juga melepaskan <b>senyawa organik yang mudah menguap</b> (VOC) ke udara dari sumur, peralatan, dan air balik yang disimpan di permukaan, menambah smog. Air limbahnya, yang disuntikkan jauh ke bawah tanah, juga memicu gempa kecil.</p>`,
    cam: { target: [ST.frack - 0.6, 0.6, 0], az: 10, el: 8, dist: 40 }, lit: 'risks', look: {}, scene: 'frack',
    fig: "Fracking dan sebuah pembangkit",
  },
  {
    kicker: '6.6', title: "Tenaga nuklir", sub: "fisi, radioaktivitas, dan waktu paruh",
    body: `
      <p class="lede">Pembangkit listrik tenaga nuklir menghasilkan uap dari panas <b>fisi</b>: atom uranium-235 yang terbelah.</p>
      <p>Bahan bakarnya adalah pelet uranium oksida yang ditumpuk dalam <b>batang bahan bakar</b>. Ketika neutron menumbuk inti U-235, inti itu terbelah menjadi dua inti yang lebih kecil (pecahan fisi), melepaskan sekitar ${M.FISSION.mev} MeV energi sebagai panas, dan melontarkan dua atau tiga neutron yang dapat membelah lebih banyak inti: <b>reaksi berantai</b>. <b>Batang kendali</b> menyerap neutron; menurunkannya memperlambat reaksi. Air membawa panas pergi untuk membuat uap, yang memutar turbin dan generator seperti di pembangkit berbahan bakar fosil.</p>
      <p><b>Radioaktivitas.</b> Inti yang tidak stabil (radioaktif) kehilangan energi dengan memancarkan radiasi. Pecahan fisi sangat radioaktif, dan U-235 sendiri meluruh perlahan (waktu paruh ${k(M.HALF.u235 / 1e6)} juta tahun), sehingga bahan bakar bekas tetap berbahaya selama ribuan tahun dan harus disimpan dan diisolasi; belum ada negara yang memiliki tempat penyimpanan permanen untuknya yang sudah dipakai.</p>
      <p><b>Waktu paruh</b> adalah waktu bagi separuh sampel radioaktif untuk meluruh. Setelah <i>n</i> waktu paruh, bagian yang tersisa adalah (½)<sup><i>n</i></sup>. Sesium-137, produk fisi, memiliki waktu paruh ${M.HALF.cs137} tahun:</p>
      <div class="eq">${tex(String.raw`\frac{${F(3 * M.HALF.cs137, 2)}\ \text{yr}}{${M.HALF.cs137}\ \text{yr}} = 3 \text{ half-lives}`)}</div>
      <div class="eq">${tex(String.raw`\left(\tfrac12\right)^3 = \tfrac18 = ${F(100 * M.remaining(3 * M.HALF.cs137))}\%\ \text{left}`)}</div>
      <p><b>Untung rugi.</b> Tenaga nuklir tak terbarukan (uranium ditambang), tetapi tidak mengeluarkan polutan udara atau CO<sub>2</sub> saat beroperasi. Tenaga nuklir melepaskan <b>pencemaran termal</b>, air hangat yang dikembalikan ke sungai, dan menghasilkan limbah padat yang berbahaya. Pada 2023 tenaga nuklir menghasilkan ${M.US_ELEC.nuclear}% listrik AS (EIA).</p>
      <table class="data">
        <tr><th>kecelakaan</th><th>di mana</th><th>tahun</th></tr>
        ${M.ACCIDENTS.map(([n, w, y]) => `<tr><td>${n}</td><td>${w}</td><td>${y}</td></tr>`).join('')}
      </table>
      <p>Di Three Mile Island, peleburan sebagian melepaskan sedikit gas radioaktif. Di Chernobyl, sebuah reaktor meledak dan terbakar, menyebarkan abu radioaktif ke seluruh Eropa; zona di sekelilingnya masih ditutup. Di Fukushima, gempa bumi dan tsunami melumpuhkan pendinginan, tiga teras meleleh, dan bahan radioaktif mencapai udara dan Pasifik.</p>`,
    cam: { target: [ST.nuke - 0.4, 0, 0], az: 6, el: 8, dist: 40 }, lit: 'fission', look: {}, scene: 'nuke',
    fig: "Sebuah reaktor dan reaksi berantai",
  },
  {
    kicker: '6.7', title: "Energi dari biomassa", sub: "kayu, arang, pupuk kandang, dan etanol",
    body: `
      <p class="lede"><b>Biomassa</b> adalah bahan bakar dari makhluk hidup atau yang baru saja hidup: kayu, arang, sisa tanaman, pupuk kandang kering, dan bahan bakar cair yang dibuat dari tanaman.</p>
      <p><b>Membakar biomassa</b> memberi panas dengan biaya rendah, dan di banyak negara berkembang itu adalah bahan bakar utama untuk memasak dan menghangatkan ruangan. Namun pembakarannya melepaskan <b>karbon dioksida, karbon monoksida, nitrogen oksida, partikulat, dan senyawa organik yang mudah menguap</b>. Dibakar di dalam ruangan pada api terbuka, biomassa adalah penyebab utama pencemaran udara dalam ruangan. Menebang pohon untuk bahan bakar lebih cepat daripada pertumbuhannya kembali menyebabkan <b>deforestasi</b>.</p>
      <p><b>Etanol</b> dibuat dengan memfermentasi gula dalam jagung atau tebu, lalu menyulingnya. Etanol dapat menggantikan bensin atau dicampurkan dengannya. Karbon dalam etanol diambil dari udara oleh tanaman hanya beberapa bulan sebelumnya, sehingga membakarnya tidak menambah karbon baru ke atmosfer: karbon pada gambar (hitam) berputar dalam lingkaran tertutup dari udara ke jagung ke mobil dan kembali.</p>
      <p>Masalahnya adalah <b>laju pengembalian energi atas investasi energi</b>. Menanam, memupuk, memanen, dan menyuling jagung membutuhkan energi fosil (merah), dan energi itu memang menambah karbon. Satu studi menemukan etanol jagung mengandung ${M.EROI} satuan energi untuk setiap satuan energi fosil yang dipakai membuatnya (USDA, 2002), keuntungan bersih hanya ${Math.round(100 * (M.EROI - 1))}%. Etanol dari tebu jauh lebih baik, karena tebu lebih kaya gula dan limbahnya menjadi bahan bakar penyulingan. Menanam tanaman bahan bakar juga mengambil lahan, air, dan pupuk dari pangan.</p>
      <div class="eq">${tex(String.raw`\text{net energy} = \text{energy out} - \text{energy in};\qquad \text{EROI} = \frac{\text{energy out}}{\text{energy in}}`)}</div>`,
    cam: { target: [ST.bio + 0.6, 1.4, 0], az: 4, el: 8, dist: 42 }, lit: 'fossil7', look: {}, scene: 'bio',
    fig: "Etanol jagung",
  },
  {
    kicker: '6.8', title: "Energi surya", sub: "sel fotovoltaik, surya aktif dan pasif",
    body: `
      <p class="lede">Sinar matahari dapat diubah langsung menjadi listrik, atau ditangkap sebagai panas.</p>
      <p><b>Sel fotovoltaik (PV)</b> mengubah cahaya langsung menjadi listrik. Sel terdiri dari dua lapisan silikon yang diberi pengotor berbeda (tipe-n dan tipe-p). Cahaya yang mengenainya melepaskan elektron pada sambungan di antara keduanya, dan sambungan itu mendorongnya ke satu arah: mengitari rangkaian luar, melalui apa pun yang dayainya, lalu kembali. Modul yang baik mengubah sekitar ${pct(M.PV.eff)} cahaya: di bawah matahari penuh, ${k(M.PV.sun)} W per m², yaitu sekitar ${Math.round(M.PV.eff * M.PV.sun)} W dari setiap meter persegi. PV hanya bekerja selama matahari bersinar, sehingga keluarannya bergantung pada lintang, musim, cuaca, dan waktu dalam sehari.</p>
      <p>Sistem <b>surya aktif</b> memakai peralatan mekanis atau listrik, seperti pompa dan kipas, untuk mengumpulkan dan memindahkan panas matahari: kolektor atap yang menghangatkan air, atau pembangkit <b>tenaga surya terkonsentrasi</b> yang cerminnya memusatkan sinar matahari untuk membuat uap.</p>
      <p>Desain <b>surya pasif</b> menangkap panas tanpa peralatan apa pun. Rumah pada gambar, di ${M.LAT}° LU, memiliki jendela besar menghadap selatan, lantai padat yang menyerap panas pada siang hari dan melepaskannya pada malam hari (massa termal), dan sebuah tritisan. Matahari tengah hari berada ${F(M.NOON.winter)}° di atas cakrawala saat titik balik Matahari musim dingin dan ${F(M.NOON.summer)}° saat titik balik musim panas (${M.LAT}° ∓ ${M.TILT}° dari atas kepala):</p>
      <div class="eq">${tex(String.raw`90^\circ - ${M.LAT}^\circ - ${M.TILT}^\circ = ${F(M.NOON.winter, 2)}^\circ \qquad 90^\circ - ${M.LAT}^\circ + ${M.TILT}^\circ = ${F(M.NOON.summer, 2)}^\circ`)}</div>
      <p>Tritisan ini menaungi jendela dari matahari yang lebih tinggi dari ${Math.round(M.SHADE_ELEV)}°: matahari musim dingin yang rendah mencapai lantai; matahari musim panas yang tinggi tidak.</p>
      <p><b>Untung rugi.</b> Energi surya tidak menghasilkan pencemaran udara atau CO<sub>2</sub> saat beroperasi dan berdampak rendah pada lingkungan, tetapi panel membutuhkan biaya, penambangan logamnya berdampak, dan ladang surya besar dapat mengganggu ekosistem gurun.</p>`,
    cam: { target: [ST.solar - 0.2, 1.2, 0], az: 8, el: 8, dist: 36 }, lit: 'sun8', look: {}, scene: 'solar',
    fig: "Sebuah sel surya dan rumah pasif",
  },
  {
    kicker: '6.9', title: "Tenaga air", sub: "bendungan, aliran sungai, dan pasang surut",
    body: `
      <p class="lede">Tenaga air mengubah energi air yang bergerak menjadi listrik: air memutar turbin, dan turbin memutar generator.</p>
      <p><b>Bendungan.</b> Bendungan di sepanjang sungai membendung waduk. Air jatuh dari waduk melalui pipa, yaitu <b>pipa pesat</b>, ke turbin di dasar bendungan: energi potensialnya menjadi energi kinetik, lalu listrik. Ketinggian jatuhnya adalah <b>tinggi jatuh</b> (head). Setiap meter kubik air (${k(D.rho)} kg) yang jatuh ${D.h} m melepaskan</p>
      <div class="eq">${tex(String.raw`mgh = ${k(D.rho)} \times ${D.g} \times ${D.h}`)}</div>
      <div class="eq">${tex(String.raw`= ${k(M.J_PER_M3)}\ \text{J} \approx ${F(M.J_PER_M3 / M.KWH_MJ / 1e6, 2)}\ \text{kWh}`)}</div>
      <p>Bendungan model pada gambar mengalirkan ${D.Q} m³ air per detik melalui turbin dengan efisiensi ${pct(D.eff)}: ${pct(D.eff)} × ${k(M.J_PER_M3)} J × ${D.Q} per detik ≈ ${Math.round(M.DAM_MW)} MW. Bendungan Tiga Ngarai di Tiongkok, yang terbesar, memiliki turbin ${k(M.THREE_GORGES_MW)} MW.</p>
      <p>Pembangkit <b>aliran sungai</b> menempatkan turbin pada aliran sungai itu sendiri dengan sedikit atau tanpa waduk. Tenaga <b>pasang surut</b> memakai aliran pasang surut, masuk dan keluar teluk atau estuari, untuk memutar turbin.</p>
      <p><b>Untung rugi.</b> Pembangkit listrik tenaga air tidak menghasilkan polusi udara atau limbah saat beroperasi dan dapat menyesuaikan permintaan dengan mengubah aliran. Tetapi bendungan mahal untuk dibangun. Waduk menggenangi lahan, lembah, dan kota; habitat hilang atau berubah; bendungan menghalangi ikan yang bermigrasi seperti salmon; dan sedimen yang dulu menyuburkan sungai di hilir mengendap di belakangnya.</p>`,
    cam: { target: [ST.hydro + 0.2, 0.2, 0], az: 24, el: 12, dist: 34 }, lit: 'penstock', look: {}, scene: 'hydro',
    fig: "Bendungan pembangkit listrik tenaga air",
  },
  {
    kicker: '6.10', title: "Energi panas bumi", sub: "panas dari bagian dalam Bumi",
    body: `
      <p class="lede">Bagian dalam Bumi panas, dipanaskan oleh peluruhan unsur radioaktif dan oleh panas sisa pembentukan planet. Energi panas bumi memanfaatkan panas itu.</p>
      <p><b>Pembangkit listrik tenaga panas bumi</b> menarik air yang dipanaskan batuan panas naik melalui sumur produksi. Di permukaan air itu menguap seketika menjadi uap, yang memutar turbin dan generator. Air yang telah dingin dipompa kembali turun melalui sumur injeksi untuk dipanaskan lagi, sehingga lingkar pada gambar bersifat tertutup. Bila batuan panas dangkal, panasnya juga dapat langsung menghangatkan bangunan.</p>
      <p><b>Di mana ia bekerja.</b> Batuan panas berada dekat permukaan terutama di batas lempeng dan titik panas: Islandia, Selandia Baru, Amerika Serikat bagian barat, Kenya, Indonesia. Islandia, yang berada di Punggungan Tengah Atlantik, memperoleh sekitar ${M.ICELAND.elec}% listriknya dan sekitar ${M.ICELAND.heat}% pemanas rumahnya dari energi panas bumi (Otoritas Energi Nasional Islandia, 2020).</p>
      <p><b>Untung rugi.</b> Energi panas bumi terbarukan selama air disuntikkan kembali dan batuan tidak didinginkan lebih cepat daripada pemanasan ulangnya. Pembangkit ini memancarkan CO<sub>2</sub> jauh lebih sedikit daripada pembangkit bahan bakar fosil dan beroperasi siang malam. Tetapi pengeboran dalam mahal, dan di sebagian besar dunia panasnya terlalu dalam untuk dijangkau dengan murah. Air panas dapat melepaskan <b>hidrogen sulfida</b> (H<sub>2</sub>S), gas beracun yang berbau telur busuk.</p>`,
    cam: { target: [ST.geo, 0.4, 0], az: 10, el: 8, dist: 36 }, lit: 'geowells', look: {}, scene: 'geo',
    fig: "Pembangkit listrik tenaga panas bumi",
  },
  {
    kicker: '6.11', title: "Sel bahan bakar hidrogen", sub: "hidrogen dan oksigen menjadi air dan listrik",
    body: `
      <p class="lede">Sel bahan bakar menggabungkan hidrogen dengan oksigen dari udara untuk membuat air, dan melepaskan energinya sebagai listrik, bukan sebagai nyala api.</p>
      <div class="eq">${tex(String.raw`\mathrm{2\,H_2 + O_2 \rightarrow 2\,H_2O}`)}</div>
      <p><b>Cara kerjanya.</b> Di <b>anode</b>, katalis memecah setiap H<sub>2</sub> menjadi dua proton (H<sup>+</sup>) dan dua elektron. <b>Membran</b> di antara elektrode hanya meloloskan proton, sehingga elektron harus menempuh rangkaian luar, melalui motor atau lampu: itulah arus listrik. Di <b>katode</b>, elektron, proton, dan oksigen bergabung menjadi air. Satu sel menghasilkan sekitar ${M.CELL.volts} V; tumpukan sel yang dirangkai seri menggerakkan mobil atau gedung.</p>
      <p><b>Untung rugi.</b> Satu-satunya emisi adalah air: tidak ada CO<sub>2</sub> atau polutan udara di titik pemakaian. Tetapi hidrogen bukan sumber energi; ia pembawa, dan membuatnya butuh energi. Sekitar ${M.H2_FROM_GAS}% hidrogen AS dibuat dari gas alam, yang melepaskan CO<sub>2</sub> (DOE AS). Hidrogen yang dibuat dengan memecah air memakai listrik dari angin atau surya bersih, tetapi lebih mahal. Sel bahan bakar dan katalisnya mahal, dan hidrogen sulit disimpan dan dipindahkan.</p>`,
    cam: { target: [ST.cell, 0.8, 0], az: 8, el: 8, dist: 26 }, lit: 'protons', look: {}, scene: 'cell',
    fig: "Sel bahan bakar hidrogen",
  },
  {
    kicker: '6.12', title: "Energi angin", sub: "udara bergerak memutar turbin",
    body: `
      <p class="lede">Turbin angin mengubah energi kinetik udara bergerak menjadi listrik. Angin memutar bilah; rotor memutar poros, biasanya melalui kotak roda gigi, dan generator di dalam <b>nasel</b> mengubah energi mekanik itu menjadi energi listrik.</p>
      <p><b>Kurva daya.</b> Di bawah kecepatan <b>cut-in</b> (${M.TURB.cutIn} m/s untuk turbin model ${M.TURB.P} MW pada gambar), turbin tidak menghasilkan apa-apa. Keluarannya kemudian naik curam, karena daya dalam angin bertambah sebagai pangkat tiga kecepatannya: kecepatan angin dua kali lipat membawa daya 2<sup>3</sup> = 8 kali lipat. Pada kecepatan <b>terukur</b> (${M.TURB.rated} m/s) turbin mencapai daya penuh dan bertahan di sana. Di atas <b>cut-out</b> (${M.TURB.cutOut} m/s) turbin berhenti untuk melindungi dirinya.</p>
      <p>Turbin dipasang di tempat angin kuat dan stabil: dataran terbuka, punggung bukit, dan lepas pantai. Angin menghasilkan ${M.US_WIND}% listrik AS pada 2023 (EIA).</p>
      <p><b>Untung rugi.</b> Angin terbarukan dan bersih: tanpa bahan bakar, tanpa polusi udara, tanpa CO<sub>2</sub> saat beroperasi, dan lahan pertanian di bawah turbin tetap dapat ditanami. Tetapi angin bersifat berselang-seling, membutuhkan lahan dan jaringan transmisi, dan burung serta kelelawar mati bila terbang menabrak bilah yang berputar. Sebagian orang keberatan dengan kebisingan dan pemandangannya.</p>`,
    cam: { target: [ST.wind - 0.6, 0.4, 0], az: 16, el: 6, dist: 38 }, lit: 'rotor', look: {}, scene: 'wind',
    fig: "Turbin angin dan kurva dayanya",
  },
  {
    kicker: '6.13', title: "Konservasi energi", sub: "energi termurah adalah energi yang tidak dipakai",
    body: `
      <p class="lede">Memakai lebih sedikit energi untuk hasil yang sama menghemat uang dan mengurangi polusi dari semua sumber sekaligus.</p>
      <p><b>Di rumah.</b> Rumah kehilangan panas melalui dinding, atap, dan jendela dengan laju sebanding dengan selisih suhu di dalam dan di luar. Menurunkan termostat, terutama pada malam hari atau saat bepergian, memperkecil selisih itu (panah merah pada gambar). Pada rumah model, dengan suhu luar ${H.out} °C, menurunkan termostat dari ${H.day} °C ke ${H.night} °C selama ${H.hours} jam menghemat</p>
      <div class="eq">${tex(String.raw`\frac{${H.hours}\ \text{h} \times (${H.day} - ${H.night})\,{}^\circ\text{C}}{24\ \text{h} \times (${H.day} - ${H.out})\,{}^\circ\text{C}} \approx ${F(100 * M.SAVE_FRAC)}\%`)}</div>
      <p>dari energi yang dipakai untuk pemanasan.</p>
      <p>Langkah lain: insulasi dan jendela yang tertutup rapat, memakai lebih sedikit air panas, peralatan hemat energi, dan lanskap konservasi (pohon peneduh di sisi yang terkena matahari, penahan angin di sisi yang berangin).</p>
      <p><b>Penerangan.</b> Bola lampu pijar mengubah sekitar ${pct(M.INC_HEAT)} energinya menjadi panas. LED memberi cahaya yang sama dari ${B.led} W alih-alih ${B.inc} W. Dipakai ${B.hours} jam sehari selama setahun:</p>
      <div class="eq">${tex(String.raw`${B.inc}\ \text{W} \times ${B.hours}\ \text{h} \times ${B.days} = ${k(B.inc * B.hours * B.days)}\ \text{Wh} = ${F(incKwh)}\ \text{kWh}`)}</div>
      <div class="eq">${tex(String.raw`${B.led}\ \text{W} \times ${B.hours}\ \text{h} \times ${B.days} = ${F(ledKwh)}\ \text{kWh}`)}</div>
      <p>Pada $${F(B.price, 2)} per kWh (rata-rata AS, 2023, EIA), itu $${F(incKwh * B.price, 2)} dibandingkan $${F(ledKwh * B.price, 2)} setahun untuk satu bola lampu.</p>
      <p><b>Dalam skala besar.</b> Tingkatkan ekonomi bahan bakar kendaraan; beralih ke kendaraan listrik baterai dan hibrida; perluas transportasi umum; dan bangun bangunan hijau, dengan insulasi yang baik, desain surya pasif, pemanasan dan pendinginan yang efisien, serta atap hijau.</p>`,
    cam: { target: [ST.save + 0.4, 0, 0], az: 10, el: 10, dist: 34 }, lit: 'heatloss', look: {}, scene: 'save',
    fig: "Menghemat panas dan cahaya",
  },
];

const c = (s, key) => M.clk(s, key);
const rk = M.RANKS;
export const PLATES = {
  ground1: { text: "Batuan di atas lapisan batu bara, dicapai melalui sumur tambang.", facts: () => [] },
  seam: { text: "Batu bara: persediaan tetap yang butuh jutaan tahun untuk terbentuk. Setiap blok yang ditambang menyisakan lebih sedikit.", facts: s => [["blok tersisa", `${M.blocksLeft(c(s, 'stock'))} of ${M.STOCK.blocks}`]] },
  mined: { text: "Batu bara dalam perjalanan naik melalui sumur, untuk dibakar dalam beberapa dekade. Ia tidak akan tergantikan dalam skala waktu manusia mana pun: tak terbarukan.", facts: s => [["ditambang pada putaran ini", `${M.STOCK.blocks - M.blocksLeft(c(s, 'stock'))}`]] },
  forest: { text: "Hutan tanaman terbarukan tetapi dapat habis: bertahan hanya jika pohon ditebang tidak lebih cepat daripada tumbuh kembali. Di sini satu pohon ditebang setiap kali pohon lain telah tumbuh kembali.", facts: s => [["pohon tumbuh penuh", `${M.treesStanding(c(s, 'stock'))} of ${M.STOCK.trees}`]] },
  sun1: { text: "Sinar matahari tidak dapat habis: panel surya yang memakainya tidak mengurangi bagi siapa pun, atau bagi hari esok.", facts: () => [] },
  developed: { text: "Amerika Serikat dan Jerman memakai energi per orang jauh lebih banyak daripada negara berkembang, meskipun pemakaiannya telah turun sejak 2000.", facts: s => { const w = M.yearW(c(s, 'use')); return P.filter(p => p.dev).map(p => [p.name, `${GJ(M.perCap(p, w))} GJ`]); } },
  developing: { text: "Tiongkok dan India: seiring industrialisasi, pemakaian energi per orang naik, sebagian besar dari batu bara.", facts: s => { const w = M.yearW(c(s, 'use')); return P.filter(p => !p.dev).map(p => [p.name, `${GJ(M.perCap(p, w))} GJ`]); } },
  worldavg: { text: "Rata-rata dunia pada 2023: total energi primer dibagi seluruh penduduk yang hidup.", facts: () => [["per orang", `${M.WORLD_GJ} GJ`]] },
  mix: { text: "Energi primer dunia pada 2023, menurut sumber, sesuai skala. Minyak, batu bara, dan gas (blok gelap) mendominasi.", facts: () => [['total', `${M.MIX_TOTAL} EJ`], ["bahan bakar fosil", pct(M.FOSSIL_SHARE)]] },
  ...Object.fromEntries(rk.map(r => [r.key, { text: { plant: "Tumbuhan mati menumpuk di rawa, tempat lumpur yang tergenang air menghalangi oksigen.", peat: "Gambut: sisa tumbuhan yang sebagian terurai. Ia dapat dipotong, dikeringkan, dan dibakar.", lignite: "Lignit: batu bara cokelat lunak, masih basah; peringkat terendah dan kalor per kilogram paling sedikit.", sub: "Batu bara sub-bituminus: lebih banyak karbon, lebih sedikit air daripada lignit.", bit: "Batu bara bituminus: terkubur lebih dalam dan lebih panas; sebagian besar listrik dunia berasal darinya.", anth: "Antrasit: batu bara terkeras, paling banyak karbon, kalor per kilogram paling besar, dan paling langka." }[r.key], facts: () => r.c ? [['carbon', `${r.c[0]}–${r.c[1]}%`]] : [['carbon', "belum menjadi batu bara"]] }])),
  burial: { text: "Penguburan yang lebih dalam berarti lebih banyak panas (merah) dan lebih banyak berat batuan di atas (abu-abu). Bersama-sama keduanya mengusir air dan memekatkan karbon.", facts: s => [["lapisan ini", rk[Math.min(Math.floor(M.U(c(s, 'coal'), 'coal') * rk.length), rk.length - 1)].name]] },
  carbon: { text: "Kandungan karbon tiap batu bara saat ditambang, persen massa (EIA). Rentangnya hampir tidak tumpang tindih: peringkat mengikuti karbon.", facts: () => rk.filter(r => r.c).map(r => [r.name, `${r.c[0]}–${r.c[1]}%`]) },
  basement: { text: "Batuan kristalin tua di bawah sedimen: tidak ada minyak yang terbentuk di dalamnya.", facts: () => [] },
  source: { text: "Serpih kaya plankton terkubur. Dimasak di kedalaman selama jutaan tahun, bahan organiknya menjadi minyak dan gas.", facts: () => [] },
  reservoir: { text: "Batu pasir dengan pori-pori terhubung, seperti spons: minyak dan gas dapat bergerak melaluinya dan berkumpul di dalamnya.", facts: () => [] },
  cap: { text: "Lapisan kedap (serpih atau garam) yang menyegel reservoir. Tanpanya minyak akan naik ke permukaan dan hilang.", facts: () => [] },
  over: { text: "Batuan yang lebih muda diendapkan di atasnya, kemudian terlipat bersama lapisan di bawahnya menjadi lengkungan: antiklin.", facts: () => [] },
  pool: { text: "Perangkap: minyak dan gas yang tertahan di bawah batuan penutup di puncak lipatan, mengapung di atas air, gas di atas minyak.", facts: () => [['oil', `cadangan terbukti terbesar di dunia: ${M.RESERVES.oil[0][0]} ${F(M.RESERVES.oil[0][1])}%`]] },
  well1: { text: "Sumur yang dibor ke puncak perangkap mencapai gas dan minyak.", facts: () => [] },
  migrate: { text: "Minyak dan gas lebih ringan daripada air di pori-pori batuan, sehingga naik, melalui batu pasir dan sepanjang lipatan hingga titik tertingginya.", facts: () => [] },
  soil5: { text: "Tanah dan batuan lepas di permukaan.", facts: () => [] },
  aquifer: { text: "Akuifer: batuan yang menyimpan air tanah, sering menjadi air minum kota. Selubung sumur melewatinya.", facts: () => [] },
  rock5: { text: "Di ladang gas sungguhan, serpih berada ribuan meter di bawah, jauh di bawah akuifer.", facts: () => [] },
  shale: { text: "Serpih menyimpan gas dalam pori-pori kecil yang tidak terhubung, sehingga gas tidak dapat mengalir ke sumur biasa.", facts: () => [] },
  frackwell: { text: "Sumur berbelok dari vertikal ke horizontal untuk berjalan sejauh berkilo-kilometer sepanjang lapisan serpih yang tipis. Fluida dipompa turun melaluinya di bawah tekanan tinggi.", facts: s => [['pumping', pct(M.frackPhase(c(s, 'frack')).pump)]] },
  fractures: { text: "Tekanan memecah serpih; pasir dalam fluida mengganjal retakan agar tetap terbuka sehingga gas dapat mengalir keluar.", facts: () => [['fluid', `${M.FLUID.water}% air, ${M.FLUID.sand}% pasir, ${M.FLUID.chem}% bahan kimia`]] },
  gasflow: { text: "Gas alam (metana) mengalir naik di sumur dan sepanjang pipa untuk dibakar.", facts: s => [['flowing', pct(M.frackPhase(c(s, 'frack')).gas)]] },
  risks: { text: "Pencemaran air tanah ketika selubung bocor ke akuifer; senyawa organik volatil lepas dari sumur dan dari air aliran balik yang disimpan di permukaan.", facts: () => [] },
  plant5: { text: "Gas terbakar di bawah boiler; uap memutar turbin dan generator; uap dikondensasi dan dipompa kembali. Sekitar dua pertiga energi bahan bakar keluar sebagai panas buangan.", facts: () => [['efficiency', pct(M.PLANT_EFF)]] },
  vessel: { text: "Bejana reaktor baja. Air yang mengalir melalui teras membawa panas keluar untuk membuat uap, dan memperlambat neutron sehingga lebih mudah membelah U-235.", facts: () => [] },
  fuel: { text: "Batang bahan bakar: tumpukan pelet uranium oksida, diperkaya hingga beberapa persen U-235.", facts: () => [["waktu paruh U-235", `${k(M.HALF.u235 / 1e6)} juta thn`]] },
  control: { text: "Batang kendali menyerap neutron. Diturunkan ke dalam teras, batang itu memperlambat reaksi berantai; dinaikkan, membiarkannya mempercepat.", facts: () => [] },
  fission: { text: "Sebuah neutron menumbuk U-235; inti terbelah menjadi dua fragmen dan melepaskan energi dan neutron.", facts: () => [["energi per fisi", `sekitar ${M.FISSION.mev} MeV`], ["neutron yang dilepaskan", "2 atau 3"]] },
  neutrons: { text: "Setiap fisi membebaskan dua atau tiga neutron. Satu melanjutkan membelah inti lain; yang lain diserap, di sini oleh batang kendali, atau lolos.", facts: () => [] },
  decay: { text: `Cesium-137 dari bahan bakar bekas: separuhnya meluruh setiap ${M.HALF.cs137} tahun.`, facts: s => { const t = M.decayT(c(s, 'nuke')); return [['years', F(t, 0)], ['left', `${F(100 * M.remaining(t))}%`]]; } },
  farm: { text: "Jagung menyerap CO₂ melalui fotosintesis saat tumbuh.", facts: () => [] },
  ethanol: { text: "Ragi memfermentasi gula jagung menjadi etanol; distilasi, yang memerlukan banyak panas, memisahkannya dari air.", facts: () => [] },
  car: { text: "Mesin yang membakar etanol mengembalikan CO₂ ke udara, karbon yang sama dengan yang diserap jagung.", facts: () => [] },
  air7: { text: "Atmosfer: karbon meninggalkannya menuju jagung dan kembali dari mobil.", facts: () => [] },
  cloop: { text: "Karbon dalam etanol berputar dalam lingkaran tertutup, sehingga membakarnya tidak menambah karbon baru ke udara.", facts: () => [] },
  fossil7: { text: "Energi fosil yang dipakai untuk bertani dan distilasi: solar, pupuk dari gas alam, panas untuk alat distilasi. Karbon ini baru bagi udara.", facts: () => [["energi keluar per satuan masuk", `${M.EROI}`]] },
  eroi: { text: "Imbal energi atas investasi energi untuk etanol jagung (USDA, 2002): rendah, sehingga keuntungan bersihnya kecil.", facts: () => [['in', '1.00'], ['out', `${M.EROI}`]] },
  pvcell: { text: "Dua lapisan silikon, tipe-n di atas tipe-p. Cahaya membebaskan elektron di sambungan di antara keduanya dan sambungan itu mendorongnya keluar ke rangkaian.", facts: () => [['efficiency', pct(M.PV.eff)], ["sinar matahari penuh", `${k(M.PV.sun)} W/m²`]] },
  photons: { text: "Sinar matahari tiba sebagai foton. Setiap foton yang diserap dapat membebaskan satu elektron.", facts: () => [] },
  current: { text: "Elektron didorong mengitari rangkaian, melalui lampu, dan kembali ke sel: arus searah.", facts: () => [] },
  house8: { text: "Rumah surya pasif: kaca menghadap selatan, lantai padat yang menyimpan panas, dan tanpa pompa atau kipas.", facts: s => [["sinar matahari di lantai", M.sunElev(c(s, 'solar')) > M.SHADE_ELEV ? "tidak, ternaungi" : 'yes']] },
  overhang: { text: "Ukurannya dibuat agar matahari musim panas yang tinggi tidak mengenai jendela sedangkan matahari musim dingin yang rendah bersinar masuk di bawahnya.", facts: () => [["menaungi matahari di atas", `${Math.round(M.SHADE_ELEV)}°`]] },
  sun8: { text: `Matahari tengah hari di ${M.LAT}° LU bergerak antara ${F(M.NOON.winter)}° di atas cakrawala pada titik balik matahari musim dingin dan ${F(M.NOON.summer)}° pada titik balik matahari musim panas.`, facts: s => [["elevasi tengah hari", `${F(M.sunElev(c(s, 'solar')))}°`]] },
  dam: { text: "Bendungan beton menahan sungai dan menaikkan permukaan air, sehingga air memiliki jarak jatuh yang lebih jauh.", facts: () => [['head', `${D.h} m`]] },
  lake9: { text: "Waduk membanjiri lembah di belakang bendungan: habitat hilang, migrasi ikan terhalang, sedimen terperangkap.", facts: () => [] },
  hturb: { text: "Air yang jatuh memutar turbin; porosnya memutar generator di atasnya.", facts: () => [['flow', `${D.Q} m³/s`], ['power', `${Math.round(M.DAM_MW)} MW`]] },
  penstock: { text: "Pipa pesat membawa air dari waduk turun melalui bendungan. Energi potensialnya menjadi energi kinetik.", facts: () => [["energi per m³", `${k(M.J_PER_M3)} J`]] },
  crust10: { text: "Kerak di atas zona panas.", facts: () => [] },
  hot: { text: "Batuan panas yang dipanaskan dari bawah oleh magma, dekat batas lempeng atau titik panas.", facts: () => [] },
  geowells: { text: "Air dingin (biru) turun melalui sumur injeksi, dipanaskan di batuan panas, dan naik melalui sumur produksi sebagai uap dan air panas (merah).", facts: () => [] },
  geoplant: { text: "Uap memutar turbin dan generator; kemudian didinginkan dan dipompa kembali turun.", facts: () => [["Listrik Islandia dari panas bumi", `sekitar ${M.ICELAND.elec}%`]] },
  h2s: { text: "Hidrogen sulfida dari air dalam: beracun, dan berbau telur busuk.", facts: () => [] },
  anode: { text: "Di anode, katalis memecah H₂ menjadi proton dan elektron.", facts: () => [] },
  cathode: { text: "Di katode, oksigen, proton, dan elektron bergabung menjadi air.", facts: () => [] },
  membrane: { text: "Membran pertukaran proton meloloskan proton tetapi tidak elektron, memaksa elektron mengitari rangkaian luar.", facts: () => [] },
  circuit: { text: "Rangkaian luar: elektron yang mengalir dari anode ke katode melalui beban adalah listriknya.", facts: () => [["per sel", `sekitar ${M.CELL.volts} V`]] },
  h2: { text: "Gas hidrogen, bahan bakarnya. Sebagian besar saat ini dibuat dari gas alam.", facts: () => [["hidrogen AS dari gas alam", `sekitar ${M.H2_FROM_GAS}%`]] },
  o2: { text: "Oksigen dari udara.", facts: () => [] },
  protons: { text: "Proton (H⁺) menyeberangi membran dari anode ke katode.", facts: () => [['product', "hanya air"]] },
  tower: { text: "Menara yang tinggi mengangkat rotor ke angin yang lebih cepat dan lebih stabil.", facts: () => [] },
  nacelle: { text: "Nasel menampung kotak roda gigi, yang mempercepat rotor yang lambat, dan generator, yang mengubah putaran menjadi listrik.", facts: () => [] },
  rotor: { text: "Bilah menangkap energi kinetik angin dan memutar rotor.", facts: s => { const v = M.windV(c(s, 'wind')); return [['wind', `${F(v)} m/s`], ['power', `${F(M.power(v), 2)} MW`]]; } },
  wind12: { text: "Udara bergerak. Daya yang dibawanya bertambah sebagai pangkat tiga kecepatannya.", facts: s => [['wind', `${F(M.windV(c(s, 'wind')))} m/s`]] },
  pcurve: { text: "Keluaran terhadap kecepatan angin untuk model turbin 3 MW: nol di bawah cut-in, kenaikan pangkat tiga yang curam, datar pada daya terukur, mati di atas cut-out.", facts: () => [['cut-in', `${M.TURB.cutIn} m/s`], ['rated', `${M.TURB.rated} m/s`], ['cut-out', `${M.TURB.cutOut} m/s`]] },
  house13: { text: "Sebuah rumah pada musim dingin. Setiap watt panas yang bocor keluar harus diganti oleh pemanas.", facts: () => [['outside', `${H.out} °C`]] },
  furnace: { text: "Tungku membakar bahan bakar (atau pompa kalor memakai listrik) untuk mengganti panas yang hilang.", facts: () => [] },
  thermostat: { text: `Diatur ke ${H.day} °C pada siang hari dan ${H.night} °C selama ${H.hours} jam pada malam hari.`, facts: s => [["diatur ke", `${F(M.thermo(c(s, 'save')))} °C`]] },
  heatloss: { text: "Panas mengalir keluar melalui dinding, atap, dan jendela sebanding dengan selisih suhu dalam dan luar. Pengaturan yang lebih rendah berarti panah yang lebih pendek.", facts: s => [["kehilangan dibanding siang hari", pct((M.thermo(c(s, 'save')) - H.out) / (H.day - H.out))]] },
  bulbs: { text: "Dua bohlam yang memberikan cahaya sama. LED memakai sebagian kecil dayanya.", facts: () => [["bohlam pijar, setahun", `${F(incKwh)} kWh`], ["LED, setahun", `${F(ledKwh)} kWh`]] },
  bulbheat: { text: "Sebagian besar energi bohlam pijar keluar sebagai panas, bukan cahaya.", facts: () => [["sebagai panas", `about ${pct(M.INC_HEAT)}`]] },
};
