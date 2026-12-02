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
const resTable = ['oil', 'gas', 'coal'].map(f => `<tr><td>${f === 'gas' ? "gas asli" : f}</td>${M.RESERVES[f].slice(0, 3).map(([n, s]) => `<td>${n} ${F(s)}%</td>`).join('')}</tr>`).join('');
const rankRows = M.RANKS.slice(1).map(r => `<tr><td>${r.name}</td><td>${r.c ? `${r.c[0]}–${r.c[1]}%` : "lebih rendah daripada arang batu"}</td><td>${r.note}</td></tr>`).join('');
const incKwh = M.kwhYear(B.inc), ledKwh = M.kwhYear(B.led);

export const PAGES = [
  {
    kicker: "Bab 6", title: "Sumber tenaga dan penggunaan", sub: "dari mana datangnya tenaga kita, dan berapa kosnya",
    body: `
      <p class="lede">Hampir segala-galanya yang dilakukan manusia bergantung pada tenaga: haba untuk rumah, bahan api untuk kenderaan, elektrik untuk lampu dan mesin. Unit ini bertanya dari mana datangnya tenaga itu dan apa yang dilakukan penggunaannya terhadap alam sekitar.</p>
      <p>Lajur dalam rajah ialah tenaga primer dunia pada 2023, ${M.MIX_TOTAL} EJ, mengikut skala. Minyak, arang batu dan gas asli, blok gelap, membekalkan kira-kira ${pct(M.FOSSIL_SHARE)} daripadanya. Bar menunjukkan betapa tidak samanya ia dikongsi: seorang di Amerika Syarikat menggunakan kira-kira ${Math.round(P[0].y1 / P[3].y1)} kali ganda lebih banyak daripada seorang di India.</p>
      <p>Bab ini bermula dengan perbezaan antara sumber tidak boleh baharu dengan boleh baharu dan bagaimana dunia menggunakannya. Kemudian ia mengikuti setiap sumber secara bergilir: bahan api fosil dan bagaimana ia diekstrak dan dibakar, pembelahan nukleus, biojisim, suria, hidroelektrik, geoterma, sel bahan api hidrogen dan angin, masing-masing dengan pertukaran untung rugi. Ia berakhir dengan sumber termurah sekali: tenaga yang tidak digunakan.</p>`,
    cam: { target: [ST.use - 0.3, 0.2, 0], az: 0, el: 4, dist: 40 }, lit: 'mix', look: {}, scene: 'use',
    fig: "Tenaga dunia",
  },
  {
    kicker: '6.1', title: "Sumber boleh baharu dan tidak boleh baharu", sub: "stok tetap, atau aliran yang diisi semula",
    body: `
      <p class="lede">Sumber tenaga <b>tidak boleh baharu</b> jika ia wujud dalam jumlah tetap dan tidak dapat diganti dalam skala masa manusia. Ia <b>boleh baharu</b> jika proses semula jadi mengisinya semula pada kadar atau hampir kadar kita menggunakannya.</p>
      <p><b>Tidak boleh baharu.</b> Arang batu, minyak dan gas asli terbentuk daripada organisma yang tertimbus berjuta-juta tahun; uranium dihasilkan dalam bintang sebelum Bumi terbentuk. Sebaik dibakar atau dibelah, tenaga yang dikandungnya hilang, diubah menjadi haba dan bahan buangan. Dalam rajah ${M.STOCK.mined} daripada ${M.STOCK.blocks} blok arang batu lapisan itu dilombong dalam satu gelung: lapisan itu hanya mengecil.</p>
      <p><b>Boleh baharu.</b> Sesetengah sumber boleh baharu <b>tidak boleh habis</b>: cahaya matahari, angin, air bergerak, pasang surut dan haba dalam Bumi wujud sama ada kita menggunakannya atau tidak. Yang lain <b>boleh habis</b>: kayu dan biojisim lain tumbuh semula, tetapi hanya jika kita menuainya tidak lebih pantas daripada pertumbuhan semula. Hutan kecil dalam rajah kehilangan satu pokok pada satu masa dan menumbuhkannya semula sebelum yang seterusnya ditebang, maka ia kekal stabil. Jika ditebang lebih pantas daripada pertumbuhan semula, ia akan susut seperti arang batu.</p>
      <table class="data">
        <tr><th>jenis</th><th>contoh</th><th>apa yang menghadkannya</th></tr>
        <tr><td>tidak boleh baharu</td><td>arang batu, minyak, gas asli, uranium</td><td>jumlah tetap dalam bumi</td></tr>
        <tr><td>boleh baharu, boleh habis</td><td>kayu, tanaman untuk etanol, biojisim lain</td><td>kadar pertumbuhan semula</td></tr>
        <tr><td>boleh baharu, tidak boleh habis</td><td>suria, angin, hidroelektrik, pasang surut, geoterma</td><td>di mana dan bila ia tersedia</td></tr>
      </table>
      <p>Kuasa nuklear dikira tidak boleh baharu kerana bahan api uraniumnya dilombong daripada bekalan tetap.</p>`,
    cam: { target: [ST.stock, 0.4, 0], az: 10, el: 12, dist: 42 }, lit: 'mined', look: {}, scene: 'stock',
    fig: "Stok dan aliran",
  },
  {
    kicker: '6.2', title: "Penggunaan tenaga global", sub: "siapa menggunakan berapa banyak, dan apa",
    body: `
      <p class="lede">Penggunaan tenaga tidak dikongsi sama rata. Orang di negara maju menggunakan tenaga berkali ganda lebih banyak seorang daripada orang di negara membangun, dan kebanyakan tenaga dunia masih datang daripada bahan api fosil.</p>
      <table class="data">
        <tr><th>tenaga primer per orang</th><th>${M.YEARS[0]}</th><th>${M.YEARS[1]}</th></tr>
        ${P.map(p => `<tr><td>${p.name}</td><td>${GJ(p.y0)} GJ</td><td>${GJ(p.y1)} GJ</td></tr>`).join('')}
      </table>
      <p>(Our World in Data, daripada Energy Institute Statistical Review.) Pada ${M.YEARS[1]} seorang Amerika menggunakan kira-kira ${Math.round(P[0].y1 / P[3].y1)} kali ganda lebih banyak tenaga daripada seorang di India. Penggunaan per orang menurun di Amerika Syarikat dan Jerman apabila ekonomi mereka beralih kepada perkhidmatan dan menjadi lebih cekap. Di China ia meningkat kira-kira ${F(P[2].y1 / P[2].y0, 1)} kali ganda, hampir ke tahap Jerman.</p>
      <p><b>Pembangunan meningkatkan permintaan.</b> Apabila negara membangun berindustri, mereka membina kilang, grid kuasa dan jalan raya serta membeli kereta dan perkakas, dan penggunaan tenaga mereka, kebanyakannya bahan api fosil, meningkat. Apabila dunia berindustri, jumlah permintaan meningkat: tenaga primer dunia mencapai rekod ${M.MIX_TOTAL} EJ (eksajoule, 10<sup>18</sup> J) pada 2023, kira-kira ${M.WORLD_GJ} GJ per orang.</p>
      <table class="data">
        <tr><th>dunia, 2023</th><th>EJ</th><th>bahagian</th></tr>${mixRow}
      </table>
      <p>Minyak, arang batu dan gas asli bersama-sama membekalkan kira-kira ${pct(M.FOSSIL_SHARE)} (Energy Institute, 2024).</p>
      <p><b>Apa yang dipilih orang.</b> Sumber mana yang digunakan sesebuah negara, dan bagaimana, bergantung pada <b>ketersediaan</b> (arang batu di China dan India, kuasa hidroelektrik di Norway dan Brazil), <b>harga</b>, dan <b>peraturan kerajaan</b>: subsidi, cukai, piawaian kecekapan dan had pencemaran.</p>`,
    cam: { target: [ST.use - 0.3, 0.2, 0], az: 0, el: 4, dist: 40 }, lit: 'developing', look: {}, scene: 'use',
    fig: "Penggunaan tenaga per orang",
  },
  {
    kicker: '6.3', title: "Jenis dan kegunaan bahan api", sub: "kayu, gambut, arang batu, minyak dan gas",
    body: `
      <p class="lede">Bahan api menyimpan tenaga kimia yang dibebaskan sebagai haba apabila ia terbakar. Bahan api yang digunakan orang bergantung pada apa yang ada, berapa kosnya, dan untuk apa ia digunakan.</p>
      <p><b>Kayu</b> dibakar sebagai kayu api atau sebagai <b>arang kayu</b> (kayu yang dipanaskan dengan sedikit udara, maka kebanyakan yang tinggal ialah karbon). Ia digunakan secara meluas di negara membangun kerana mudah didapati, sering percuma untuk dikutip.</p>
      <p><b>Gambut</b> ialah bahan tumbuhan yang terurai sebahagian daripada paya tepu air, tempat oksigen yang terlalu sedikit menghalangnya reput sepenuhnya. Apabila dikeringkan, ia terbakar.</p>
      <p><b>Arang batu.</b> Tertimbus lebih dalam di bawah lebih banyak sedimen, gambut dihimpit dan dipanaskan. Air dan sebatian lain disingkirkan dan karbon menjadi pekat: lignit, kemudian arang batu sub-bitumen dan bitumen, kemudian antrasit. Haba, tekanan dan kedalaman pembenaman menentukan jenisnya. Arang batu bertaraf lebih tinggi mengandungi lebih banyak karbon dan membebaskan lebih banyak haba per kilogram.</p>
      <table class="data">
        <tr><th>peringkat</th><th>karbon (EIA)</th><th></th></tr>${rankRows}
      </table>
      <p><b>Gas asli</b> kebanyakannya metana (CH<sub>4</sub>). Ia bahan api fosil yang paling bersih terbakar: ia mengeluarkan kurang CO<sub>2</sub> per unit tenaga berbanding arang batu atau minyak, dan hampir tiada sulfur atau zarah.</p>
      <p><b>Minyak mentah</b> ditapis menjadi bahan api untuk kegunaan tertentu: petrol dan diesel untuk kenderaan, bahan api jet, minyak pemanas, dan asfalt. Ia juga boleh diperoleh daripada <b>pasir tar</b>, campuran tanah liat, pasir, air dan <b>bitumen</b> (minyak berat seperti tar), seperti di Alberta, Kanada; mengekstraknya memerlukan banyak tenaga dan air serta mengupas tanah.</p>
      <p><b>Penjanaan bersama</b> menggunakan satu bahan api untuk menghasilkan elektrik dan haba berguna: haba buangan loji kuasa memanaskan bangunan berdekatan atau sebuah kilang dan bukannya dibuang.</p>`,
    cam: { target: [ST.coal + 0.2, 0.4, 0], az: -6, el: 8, dist: 36 }, lit: 'burial', look: {}, scene: 'coal',
    fig: "Arang batu daripada bahan tumbuhan",
  },
  {
    kicker: '6.4', title: "Taburan sumber tenaga semula jadi", sub: "mengapa minyak, gas dan arang batu berada di tempat mereka berada",
    body: `
      <p class="lede">Arang batu, minyak mentah, gas asli dan bijih logam tidak tersebar sekata di Bumi. Tempat ia terdapat bergantung pada <b>sejarah geologi</b> setiap wilayah.</p>
      <p><b>Minyak dan gas</b> terbentuk daripada plankton yang tertimbus dalam lumpur dasar laut. Selama berjuta-juta tahun, haba di kedalaman “memasak” bahan organik dalam <b>batuan sumber</b> ini menjadi minyak dan gas. Lebih ringan daripada air, ia <b>berhijrah</b> ke atas melalui batuan berliang sehingga ada sesuatu yang menghentikannya. Dalam rajah minyak (merah) naik keluar dari syal, ke dalam batu pasir berliang, dan ke atas lipatan hingga ke puncaknya, ditahan di situ oleh <b>batuan penutup</b> yang tidak telap: satu <b>perangkap</b>. Gas terkumpul di atas, kemudian minyak, kemudian air.</p>
      <p>Maka minyak hanya ditemui di tempat empat perkara bertemu: laut purba yang kaya hidupan, pembenaman cukup dalam untuk memasaknya, batuan berliang untuk menyimpannya, dan pengedap di atas. Arang batu memerlukan paya purba yang tertimbus dalam. Bijih terbentuk di tempat magma atau air panas yang beredar memekatkan logam.</p>
      <table class="data">
        <tr><th>rizab terbukti, akhir 2020</th><th colspan="3">bahagian terbesar dunia</th></tr>${resTable}
      </table>
      <p>(BP Statistical Review of World Energy, 2021.) Timur Tengah sahaja memegang ${F(M.MIDEAST_OIL)}% minyak terbukti dunia. Taburan yang tidak sekata membentuk perdagangan dan politik: negara tanpa rizab mesti mengimport, dan harga berayun mengikut peristiwa di negara pengeksport.</p>`,
    cam: { target: [ST.trap + 1.6, -0.8, 0], az: 10, el: 8, dist: 40 }, lit: 'migrate', look: {}, scene: 'trap',
    fig: "Perangkap minyak dan gas",
  },
  {
    kicker: '6.5', title: "Bahan api fosil", sub: "pengekstrakan, pembakaran dan elektrik",
    body: `
      <p class="lede">Membakar bahan api fosil ialah tindak balas kimia dengan oksigen yang membebaskan tenaga dan menghasilkan karbon dioksida dan air. Bagi metana:</p>
      <div class="eq">${tex(String.raw`\mathrm{CH_4 + 2\,O_2 \rightarrow CO_2 + 2\,H_2O}`)}</div>
      <p>Setiap mol metana yang dibakar membebaskan ${M.CH4_KJ} kJ.</p>
      <p><b>Elektrik daripada haba.</b> Dalam loji kuasa bahan api dibakar di bawah dandang. Haba menukar air menjadi wap bertekanan tinggi, wap memutarkan <b>turbin</b>, dan turbin memutarkan <b>penjana</b> yang menghasilkan elektrik. Wap kemudian disejukkan semula menjadi air dalam kondenser dan dipam semula. Kebanyakan tenaga bahan api keluar sebagai haba buangan: loji dengan kadar haba ${k(M.HEAT_RATE)} Btu per kWh menukarkan ${k(M.BTU_KWH)} ÷ ${k(M.HEAT_RATE)} = ${pct(M.PLANT_EFF)} daripadanya.</p>
      <p><b>Pengekstrakan.</b> Arang batu digali daripada lombong bawah tanah atau melalui perlombongan permukaan, yang mengupas tanah di atas lapisan itu. Minyak dan gas dipam dari telaga.</p>
      <p><b>Rekahan hidraulik (fracking)</b> membebaskan gas asli, dan minyak, daripada syal, yang liangnya terlalu rapat untuk gas mengalir. Telaga digerudi ke bawah dan kemudian ke sisi di sepanjang syal. Bendalir, kira-kira ${M.FLUID.water}% air, ${M.FLUID.sand}% pasir dan ${M.FLUID.chem}% bahan kimia (US DOE), dipam ke bawah pada tekanan tinggi untuk memecahkan batuan; pasir menyokong retakan supaya terbuka, dan gas mengalir naik di telaga. Sebuah telaga menggunakan median kira-kira ${F(M.FLUID.gallons / 1e6)} juta gelen air (EPA, 2016).</p>
      <p><b>Risikonya.</b> Rekahan hidraulik boleh menyebabkan <b>pencemaran air bawah tanah</b>: sarung telaga yang rosak atau tumpahan di permukaan membenarkan metana, bendalir rekahan atau air kumbahan masin yang sarat logam masuk ke dalam akuifer. Ia juga membebaskan <b>sebatian organik meruap</b> (VOC) ke udara daripada telaga, peralatan dan air alir balik yang disimpan di permukaan, menambah asap kabus. Air kumbahannya, yang disuntik jauh di bawah tanah, juga mencetuskan gempa bumi kecil.</p>`,
    cam: { target: [ST.frack - 0.6, 0.6, 0], az: 10, el: 8, dist: 40 }, lit: 'risks', look: {}, scene: 'frack',
    fig: "Rekahan hidraulik dan sebuah loji kuasa",
  },
  {
    kicker: '6.6', title: "Kuasa nuklear", sub: "pembelahan nukleus, radioaktiviti dan separuh hayat",
    body: `
      <p class="lede">Loji kuasa nuklear menghasilkan wap daripada haba <b>pembelahan nukleus</b>: atom uranium-235 terbelah.</p>
      <p>Bahan apinya ialah pelet uranium oksida yang disusun dalam <b>rod bahan api</b>. Apabila neutron menghentam nukleus U-235, nukleus terbelah menjadi dua nukleus yang lebih kecil (serpihan pembelahan), membebaskan kira-kira ${M.FISSION.mev} MeV tenaga sebagai haba, dan melontarkan dua atau tiga neutron yang boleh membelah lebih banyak nukleus: <b>tindak balas berantai</b>. <b>Rod kawalan</b> menyerap neutron; menurunkannya memperlahankan tindak balas. Air membawa haba pergi untuk menghasilkan wap, yang memutarkan turbin dan penjana seperti dalam loji bahan api fosil.</p>
      <p><b>Radioaktiviti.</b> Nukleus tidak stabil (radioaktif) kehilangan tenaga dengan memancarkan sinaran. Serpihan itu sangat radioaktif, dan U-235 sendiri mereput perlahan (separuh hayat ${k(M.HALF.u235 / 1e6)} juta tahun), maka bahan api terpakai kekal berbahaya selama beribu tahun dan mesti disimpan dan diasingkan; belum ada negara yang menggunakan repositori kekal untuknya.</p>
      <p><b>Separuh hayat</b> ialah masa untuk separuh sampel radioaktif mereput. Selepas <i>n</i> separuh hayat pecahan yang tinggal ialah (½)<sup><i>n</i></sup>. Sesium-137, hasil pembelahan, mempunyai separuh hayat ${M.HALF.cs137} tahun:</p>
      <div class="eq">${tex(String.raw`\frac{${F(3 * M.HALF.cs137, 2)}\ \text{yr}}{${M.HALF.cs137}\ \text{yr}} = 3 \text{ half-lives}`)}</div>
      <div class="eq">${tex(String.raw`\left(\tfrac12\right)^3 = \tfrac18 = ${F(100 * M.remaining(3 * M.HALF.cs137))}\%\ \text{left}`)}</div>
      <p><b>Pertukaran untung rugi.</b> Kuasa nuklear tidak boleh baharu (uranium dilombong), tetapi ia tidak mengeluarkan bahan cemar udara atau CO<sub>2</sub> semasa beroperasi. Ia membebaskan <b>pencemaran terma</b>, air hangat yang dikembalikan ke sungai, dan menghasilkan sisa pepejal berbahaya. Ia menghasilkan ${M.US_ELEC.nuclear}% elektrik A.S. pada 2023 (EIA).</p>
      <table class="data">
        <tr><th>kemalangan</th><th>di mana</th><th>tahun</th></tr>
        ${M.ACCIDENTS.map(([n, w, y]) => `<tr><td>${n}</td><td>${w}</td><td>${y}</td></tr>`).join('')}
      </table>
      <p>Di Three Mile Island lebur separa membebaskan sedikit gas radioaktif. Di Chernobyl sebuah reaktor meletup dan terbakar, menyebarkan kejatuhan radioaktif ke atas Eropah; zon di sekelilingnya masih ditutup. Di Fukushima gempa bumi dan tsunami melumpuhkan penyejukan, tiga teras melebur, dan bahan radioaktif sampai ke udara dan Pasifik.</p>`,
    cam: { target: [ST.nuke - 0.4, 0, 0], az: 6, el: 8, dist: 40 }, lit: 'fission', look: {}, scene: 'nuke',
    fig: "Sebuah reaktor dan tindak balas berantai",
  },
  {
    kicker: '6.7', title: "Tenaga daripada biojisim", sub: "kayu, arang kayu, baja kandang dan etanol",
    body: `
      <p class="lede"><b>Biojisim</b> ialah bahan api daripada benda hidup atau yang baru hidup: kayu, arang kayu, sisa tanaman, baja kandang kering, dan bahan api cecair daripada tanaman.</p>
      <p><b>Membakar biojisim</b> memberi haba pada kos rendah, dan di banyak negara membangun ia bahan api utama untuk memasak dan memanaskan. Tetapi ia membebaskan <b>karbon dioksida, karbon monoksida, nitrogen oksida, zarah dan sebatian organik meruap</b>. Dibakar di dalam rumah pada api terbuka, ia punca utama pencemaran udara dalam bangunan. Menebang pokok untuk bahan api lebih pantas daripada pertumbuhan semulanya menyebabkan <b>penebangan hutan</b>.</p>
      <p><b>Etanol</b> dibuat dengan menapai gula dalam jagung atau tebu, kemudian menyuling. Ia boleh menggantikan petrol atau dicampur dengannya. Karbon dalam etanol diambil daripada udara oleh tanaman hanya beberapa bulan sebelumnya, maka membakarnya tidak menambah karbon baharu ke atmosfera: karbon dalam rajah (hitam) berpusing dalam gelung tertutup daripada udara ke jagung ke kereta dan kembali.</p>
      <p>Masalahnya ialah <b>pulangan tenaga ke atas pelaburan tenaga</b>. Menanam, membaja, menuai dan menyuling jagung memerlukan tenaga fosil (merah), dan tenaga itu menambah karbon. Satu kajian mendapati etanol jagung mengandungi ${M.EROI} unit tenaga bagi setiap unit tenaga fosil yang digunakan untuk membuatnya (USDA, 2002), keuntungan bersih hanya ${Math.round(100 * (M.EROI - 1))}%. Etanol daripada tebu jauh lebih baik, kerana tebu lebih kaya gula dan sisanya menjadi bahan api penyulingan. Menanam tanaman bahan api juga mengambil tanah, air dan baja daripada makanan.</p>
      <div class="eq">${tex(String.raw`\text{net energy} = \text{energy out} - \text{energy in};\qquad \text{EROI} = \frac{\text{energy out}}{\text{energy in}}`)}</div>`,
    cam: { target: [ST.bio + 0.6, 1.4, 0], az: 4, el: 8, dist: 42 }, lit: 'fossil7', look: {}, scene: 'bio',
    fig: "Etanol jagung",
  },
  {
    kicker: '6.8', title: "Tenaga solar", sub: "sel fotovolta, solar aktif dan pasif",
    body: `
      <p class="lede">Cahaya matahari boleh ditukar terus menjadi elektrik, atau ditangkap sebagai haba.</p>
      <p><b>Sel fotovolta (PV)</b> menukar cahaya terus menjadi elektrik. Satu sel ialah dua lapisan silikon yang dirawat dengan bendasing berbeza (jenis-n dan jenis-p). Cahaya yang mengenainya melepaskan elektron pada simpang di antara kedua-duanya, dan simpang itu menolak elektron ke satu arah: mengelilingi litar luar, melalui apa sahaja yang dikuasakannya, dan kembali. Modul yang baik menukar kira-kira ${pct(M.PV.eff)} cahaya: di bawah matahari penuh, ${k(M.PV.sun)} W setiap m², itu kira-kira ${Math.round(M.PV.eff * M.PV.sun)} W daripada setiap meter persegi. PV hanya berfungsi semasa matahari bersinar, jadi outputnya bergantung pada latitud, musim, cuaca dan waktu dalam hari.</p>
      <p><b>Solar aktif</b> menggunakan peralatan mekanikal atau elektrik, seperti pam dan kipas, untuk mengumpul dan menggerakkan haba matahari: pengumpul di bumbung yang memanaskan air, atau loji <b>kuasa solar tertumpu</b> yang cerminnya memfokuskan cahaya matahari untuk menghasilkan wap.</p>
      <p>Reka bentuk <b>solar pasif</b> menangkap haba tanpa sebarang peralatan. Rumah dalam rajah, pada ${M.LAT}° U, mempunyai tingkap besar menghadap selatan, lantai tumpat yang menyerap haba pada waktu siang dan membebaskannya pada waktu malam (jisim terma), dan teritisan. Matahari tengah hari berada ${F(M.NOON.winter)}° di atas ufuk pada solstis musim sejuk dan ${F(M.NOON.summer)}° pada solstis musim panas (${M.LAT}° ∓ ${M.TILT}° dari tegak di atas kepala):</p>
      <div class="eq">${tex(String.raw`90^\circ - ${M.LAT}^\circ - ${M.TILT}^\circ = ${F(M.NOON.winter, 2)}^\circ \qquad 90^\circ - ${M.LAT}^\circ + ${M.TILT}^\circ = ${F(M.NOON.summer, 2)}^\circ`)}</div>
      <p>Teritisan ini menaungi tingkap daripada sebarang matahari yang lebih tinggi daripada ${Math.round(M.SHADE_ELEV)}°: matahari musim sejuk yang rendah sampai ke lantai; matahari musim panas yang tinggi tidak.</p>
      <p><b>Pertukaran.</b> Tenaga solar tidak menghasilkan pencemaran udara atau CO<sub>2</sub> semasa beroperasi dan mempunyai kesan alam sekitar yang rendah, tetapi panel memerlukan kos, perlombongan logamnya mempunyai kesan, dan ladang solar yang besar boleh mengganggu ekosistem gurun.</p>`,
    cam: { target: [ST.solar - 0.2, 1.2, 0], az: 8, el: 8, dist: 36 }, lit: 'sun8', look: {}, scene: 'solar',
    fig: "Sel solar dan rumah pasif",
  },
  {
    kicker: '6.9', title: "Kuasa hidroelektrik", sub: "empangan, aliran sungai dan pasang surut",
    body: `
      <p class="lede">Kuasa hidroelektrik menukar tenaga air yang bergerak menjadi elektrik: air memutar turbin, dan turbin memutar penjana.</p>
      <p><b>Empangan.</b> Empangan merentasi sungai membendung sebuah takungan. Air jatuh dari takungan melalui paip, iaitu <b>penstok</b>, ke turbin di dasar empangan: tenaga keupayaannya menjadi tenaga kinetik, kemudian elektrik. Ketinggian jatuhannya ialah <b>turus</b>. Setiap meter padu air (${k(D.rho)} kg) yang jatuh ${D.h} m melepaskan</p>
      <div class="eq">${tex(String.raw`mgh = ${k(D.rho)} \times ${D.g} \times ${D.h}`)}</div>
      <div class="eq">${tex(String.raw`= ${k(M.J_PER_M3)}\ \text{J} \approx ${F(M.J_PER_M3 / M.KWH_MJ / 1e6, 2)}\ \text{kWh}`)}</div>
      <p>Empangan model dalam rajah mengalirkan ${D.Q} m³ air sesaat melalui turbin yang ${pct(D.eff)} cekap: ${pct(D.eff)} × ${k(M.J_PER_M3)} J × ${D.Q} sesaat ≈ ${Math.round(M.DAM_MW)} MW. Empangan Tiga Gorge di China, yang terbesar, mempunyai turbin ${k(M.THREE_GORGES_MW)} MW.</p>
      <p>Loji <b>aliran sungai</b> meletakkan turbin dalam aliran sungai itu sendiri dengan sedikit atau tanpa takungan. Kuasa <b>pasang surut</b> menggunakan aliran pasang surut, masuk dan keluar sebuah teluk atau muara, untuk memutar turbin.</p>
      <p><b>Pertukaran.</b> Loji hidroelektrik tidak menghasilkan pencemaran udara atau sisa semasa beroperasi dan boleh mengikuti permintaan dengan mengubah aliran. Tetapi empangan mahal untuk dibina. Takungan membanjiri tanah, lembah dan pekan; habitat hilang atau berubah; empangan menyekat ikan yang berhijrah seperti salmon; dan mendapan yang dahulu menyuburkan sungai di hilir termendap di belakangnya.</p>`,
    cam: { target: [ST.hydro + 0.2, 0.2, 0], az: 24, el: 12, dist: 34 }, lit: 'penstock', look: {}, scene: 'hydro',
    fig: "Empangan hidroelektrik",
  },
  {
    kicker: '6.10', title: "Tenaga geoterma", sub: "haba dari dalam Bumi",
    body: `
      <p class="lede">Bahagian dalam Bumi panas, dipanaskan oleh reputan unsur radioaktif dan oleh haba yang tertinggal daripada pembentukan planet. Tenaga geoterma memanfaatkan haba itu.</p>
      <p><b>Loji kuasa geoterma</b> menarik air yang dipanaskan oleh batuan panas ke atas melalui telaga pengeluaran. Di permukaan ia menjadi wap serta-merta, yang memutar turbin dan penjana. Air yang disejukkan dipam kembali ke bawah melalui telaga suntikan untuk dipanaskan semula, jadi gelung dalam rajah ialah gelung tertutup. Di tempat batuan panas cetek, habanya juga boleh memanaskan bangunan secara langsung.</p>
      <p><b>Di mana ia berfungsi.</b> Batuan panas terletak berhampiran permukaan kebanyakannya di sempadan plat dan titik panas: Iceland, New Zealand, barat Amerika Syarikat, Kenya, Indonesia. Iceland, di Rabung Mid-Atlantik, memperoleh kira-kira ${M.ICELAND.elec}% elektriknya dan kira-kira ${M.ICELAND.heat}% pemanasan rumahnya daripada tenaga geoterma (Pihak Berkuasa Tenaga Kebangsaan Iceland, 2020).</p>
      <p><b>Pertukaran.</b> Tenaga geoterma boleh baharu selagi air disuntik semula dan batuan tidak disejukkan lebih cepat daripada ia dipanaskan semula. Sebuah loji memancarkan jauh kurang CO<sub>2</sub> berbanding loji bahan api fosil dan beroperasi siang malam. Tetapi penggerudian dalam adalah mahal, dan di kebanyakan dunia haba terlalu dalam untuk dicapai dengan murah. Air panas boleh membebaskan <b>hidrogen sulfida</b> (H<sub>2</sub>S), gas toksik yang berbau telur busuk.</p>`,
    cam: { target: [ST.geo, 0.4, 0], az: 10, el: 8, dist: 36 }, lit: 'geowells', look: {}, scene: 'geo',
    fig: "Loji kuasa geoterma",
  },
  {
    kicker: '6.11', title: "Sel bahan api hidrogen", sub: "hidrogen dan oksigen menjadi air dan elektrik",
    body: `
      <p class="lede">Sel bahan api menggabungkan hidrogen dengan oksigen daripada udara untuk menghasilkan air, dan membebaskan tenaga sebagai elektrik dan bukannya nyalaan api.</p>
      <div class="eq">${tex(String.raw`\mathrm{2\,H_2 + O_2 \rightarrow 2\,H_2O}`)}</div>
      <p><b>Cara ia berfungsi.</b> Di <b>anod</b>, mangkin memecahkan setiap H<sub>2</sub> menjadi dua proton (H<sup>+</sup>) dan dua elektron. <b>Membran</b> di antara elektrod hanya membenarkan proton melaluinya, jadi elektron mesti bergerak mengelilingi litar luar, melalui motor atau lampu: itulah arus elektrik. Di <b>katod</b>, elektron, proton dan oksigen bergabung menjadi air. Satu sel memberikan kira-kira ${M.CELL.volts} V; timbunan sel secara siri menguasakan kereta atau bangunan.</p>
      <p><b>Pertukaran.</b> Satu-satunya pelepasan ialah air: tiada CO<sub>2</sub> atau bahan pencemar udara di tempat penggunaan. Tetapi hidrogen bukan sumber tenaga; ia pembawa, dan penghasilannya memerlukan tenaga. Kira-kira ${M.H2_FROM_GAS}% hidrogen AS dibuat daripada gas asli, yang membebaskan CO<sub>2</sub> (DOE AS). Hidrogen yang dibuat dengan memecahkan air menggunakan elektrik daripada angin atau solar adalah bersih, tetapi lebih mahal. Sel bahan api dan mangkinnya mahal, dan hidrogen sukar disimpan dan dipindahkan.</p>`,
    cam: { target: [ST.cell, 0.8, 0], az: 8, el: 8, dist: 26 }, lit: 'protons', look: {}, scene: 'cell',
    fig: "Sel bahan api hidrogen",
  },
  {
    kicker: '6.12', title: "Tenaga angin", sub: "udara bergerak memutar turbin",
    body: `
      <p class="lede">Turbin angin menukar tenaga kinetik udara yang bergerak menjadi elektrik. Angin memutar bilah; rotor memutar syaf, biasanya melalui kotak gear, dan penjana dalam <b>nasel</b> menukar tenaga mekanikal itu kepada tenaga elektrik.</p>
      <p><b>Lengkung kuasa.</b> Di bawah kelajuan <b>masuk</b> (${M.TURB.cutIn} m/s bagi turbin model ${M.TURB.P} MW dalam rajah) turbin tidak menghasilkan apa-apa. Outputnya kemudian meningkat curam, kerana kuasa dalam angin bertambah mengikut kuasa tiga kelajuannya: kelajuan angin dua kali ganda membawa 2<sup>3</sup> = 8 kali ganda kuasa. Pada kelajuan <b>terkadar</b> (${M.TURB.rated} m/s) ia mencapai kuasa penuh dan kekal di situ. Melebihi kelajuan <b>keluar</b> (${M.TURB.cutOut} m/s) ia berhenti untuk melindungi dirinya.</p>
      <p>Turbin diletakkan di tempat angin kuat dan stabil: dataran terbuka, rabung dan di luar pesisir. Angin menghasilkan ${M.US_WIND}% elektrik AS pada 2023 (EIA).</p>
      <p><b>Pertukaran.</b> Angin boleh baharu dan bersih: tiada bahan api, tiada pencemaran udara, tiada CO<sub>2</sub> semasa beroperasi, dan tanah ladang di bawah turbin masih boleh diusahakan. Tetapi ia tidak berterusan, ia memerlukan tanah dan talian penghantaran, dan burung serta kelawar terbunuh apabila terbang ke dalam bilah yang berputar. Sesetengah orang membantah bunyi bising dan pemandangan.</p>`,
    cam: { target: [ST.wind - 0.6, 0.4, 0], az: 16, el: 6, dist: 38 }, lit: 'rotor', look: {}, scene: 'wind',
    fig: "Turbin angin dan lengkung kuasanya",
  },
  {
    kicker: '6.13', title: "Pemuliharaan tenaga", sub: "tenaga termurah ialah tenaga yang tidak digunakan",
    body: `
      <p class="lede">Menggunakan kurang tenaga untuk hasil yang sama menjimatkan wang dan mengurangkan pencemaran daripada setiap sumber sekali gus.</p>
      <p><b>Di rumah.</b> Rumah kehilangan haba melalui dinding, bumbung dan tingkapnya pada kadar berkadar dengan perbezaan antara suhu dalam dan luar. Merendahkan termostat, terutamanya pada waktu malam atau semasa tiada di rumah, mengecilkan perbezaan itu (anak panah merah dalam rajah). Dalam rumah model, dengan ${H.out} °C di luar, menurunkan termostat daripada ${H.day} °C kepada ${H.night} °C selama ${H.hours} jam menjimatkan</p>
      <div class="eq">${tex(String.raw`\frac{${H.hours}\ \text{h} \times (${H.day} - ${H.night})\,{}^\circ\text{C}}{24\ \text{h} \times (${H.day} - ${H.out})\,{}^\circ\text{C}} \approx ${F(100 * M.SAVE_FRAC)}\%`)}</div>
      <p>daripada tenaga yang digunakan untuk pemanasan.</p>
      <p>Langkah lain: penebat dan tingkap yang dimeterai, menggunakan kurang air panas, perkakas cekap tenaga, dan landskap pemuliharaan (pokok teduhan di sebelah yang cerah, penahan angin di sebelah yang berangin).</p>
      <p><b>Pencahayaan.</b> Mentol pijar menukar kira-kira ${pct(M.INC_HEAT)} tenaganya menjadi haba. LED memberikan cahaya yang sama daripada ${B.led} W dan bukannya ${B.inc} W. Digunakan ${B.hours} jam sehari selama setahun:</p>
      <div class="eq">${tex(String.raw`${B.inc}\ \text{W} \times ${B.hours}\ \text{h} \times ${B.days} = ${k(B.inc * B.hours * B.days)}\ \text{Wh} = ${F(incKwh)}\ \text{kWh}`)}</div>
      <div class="eq">${tex(String.raw`${B.led}\ \text{W} \times ${B.hours}\ \text{h} \times ${B.days} = ${F(ledKwh)}\ \text{kWh}`)}</div>
      <p>Pada $${F(B.price, 2)} setiap kWh (purata AS, 2023, EIA) itu ialah $${F(incKwh * B.price, 2)} berbanding $${F(ledKwh * B.price, 2)} setahun untuk satu mentol.</p>
      <p><b>Pada skala besar.</b> Tingkatkan ekonomi bahan api kenderaan; beralih kepada kenderaan elektrik bateri dan hibrid; kembangkan pengangkutan awam; dan bina bangunan hijau, dengan penebat yang baik, reka bentuk solar pasif, pemanasan dan penyejukan yang cekap, serta bumbung hijau.</p>`,
    cam: { target: [ST.save + 0.4, 0, 0], az: 10, el: 10, dist: 34 }, lit: 'heatloss', look: {}, scene: 'save',
    fig: "Menjimatkan haba dan cahaya",
  },
];

const c = (s, key) => M.clk(s, key);
const rk = M.RANKS;
export const PLATES = {
  ground1: { text: "Batuan di atas lapisan arang batu, dicapai melalui syaf lombong.", facts: () => [] },
  seam: { text: "Arang batu: stok tetap yang mengambil masa berjuta-juta tahun untuk terbentuk. Setiap blok yang dilombong meninggalkan kurang.", facts: s => [["blok tinggal", `${M.blocksLeft(c(s, 'stock'))} of ${M.STOCK.blocks}`]] },
  mined: { text: "Arang batu dalam perjalanan naik syaf, untuk dibakar dalam beberapa dekad. Ia tidak akan diganti dalam sebarang skala masa manusia: tidak boleh baharu.", facts: s => [["dilombong dalam gelung ini", `${M.STOCK.blocks - M.blocksLeft(c(s, 'stock'))}`]] },
  forest: { text: "Hutan kayu boleh baharu tetapi boleh susut: ia kekal hanya jika pokok ditebang tidak lebih cepat daripada ia tumbuh semula. Di sini sebatang ditebang setiap kali sebatang lagi telah tumbuh semula.", facts: s => [["pokok sudah matang", `${M.treesStanding(c(s, 'stock'))} of ${M.STOCK.trees}`]] },
  sun1: { text: "Cahaya matahari tidak boleh habis: panel solar yang menggunakannya tidak meninggalkan kurang untuk orang lain, atau untuk esok.", facts: () => [] },
  developed: { text: "Amerika Syarikat dan Jerman menggunakan jauh lebih banyak tenaga setiap orang daripada negara membangun, walaupun penggunaannya telah menurun sejak 2000.", facts: s => { const w = M.yearW(c(s, 'use')); return P.filter(p => p.dev).map(p => [p.name, `${GJ(M.perCap(p, w))} GJ`]); } },
  developing: { text: "China dan India: apabila ia diindustrialkan, penggunaan tenaga setiap orang meningkat, kebanyakannya daripada arang batu.", facts: s => { const w = M.yearW(c(s, 'use')); return P.filter(p => !p.dev).map(p => [p.name, `${GJ(M.perCap(p, w))} GJ`]); } },
  worldavg: { text: "Purata dunia pada 2023: jumlah tenaga primer dibahagikan dengan semua yang hidup.", facts: () => [["setiap orang", `${M.WORLD_GJ} GJ`]] },
  mix: { text: "Tenaga primer dunia pada 2023, mengikut sumber, mengikut skala. Minyak, arang batu dan gas (blok gelap) mendominasi.", facts: () => [['total', `${M.MIX_TOTAL} EJ`], ["bahan api fosil", pct(M.FOSSIL_SHARE)]] },
  ...Object.fromEntries(rk.map(r => [r.key, { text: { plant: "Tumbuhan mati yang bertimbun dalam paya, tempat lumpur bertakung air menghalang oksigen.", peat: "Gambut: bahan tumbuhan yang separa mereput. Ia boleh dipotong, dikeringkan dan dibakar.", lignite: "Lignit: arang batu perang yang lembut, masih basah; pangkat terendah dan haba paling sedikit setiap kilogram.", sub: "Arang batu subbituminus: lebih banyak karbon, kurang air daripada lignit.", bit: "Arang batu bituminus: tertimbus lebih dalam dan lebih panas; banyak elektrik dunia datang daripadanya.", anth: "Antrasit: arang batu paling keras, paling banyak karbon, paling banyak haba setiap kilogram, dan paling jarang." }[r.key], facts: () => r.c ? [['carbon', `${r.c[0]}–${r.c[1]}%`]] : [['carbon', "belum arang batu"]] }])),
  burial: { text: "Penimbusan lebih dalam bermakna lebih banyak haba (merah) dan lebih banyak berat batuan di atas (kelabu). Bersama-sama ia menyingkirkan air dan memekatkan karbon.", facts: s => [["lapisan ini", rk[Math.min(Math.floor(M.U(c(s, 'coal'), 'coal') * rk.length), rk.length - 1)].name]] },
  carbon: { text: "Kandungan karbon setiap arang batu seperti yang dilombong, peratus mengikut jisim (EIA). Julatnya sedikit bertindih: pangkat mengikut karbon.", facts: () => rk.filter(r => r.c).map(r => [r.name, `${r.c[0]}–${r.c[1]}%`]) },
  basement: { text: "Batuan hablur tua di bawah mendapan: tiada minyak terbentuk di dalamnya.", facts: () => [] },
  source: { text: "Syal yang kaya dengan plankton tertimbus. Dimasak jauh di dalam bumi selama berjuta-juta tahun, bahan organiknya menjadi minyak dan gas.", facts: () => [] },
  reservoir: { text: "Batu pasir dengan liang bersambung, seperti span: minyak dan gas boleh bergerak melaluinya dan terkumpul di dalamnya.", facts: () => [] },
  cap: { text: "Lapisan kedap tak telap (syal atau garam) yang menutup takungan. Tanpanya minyak akan naik ke permukaan dan hilang.", facts: () => [] },
  over: { text: "Batuan yang lebih muda yang termendap di atas, kemudian dilipat bersama lapisan di bawahnya menjadi gerbang: antiklin.", facts: () => [] },
  pool: { text: "Perangkap: minyak dan gas yang tertahan di bawah batuan penutup di puncak lipatan, terapung di atas air, gas di atas minyak.", facts: () => [['oil', `rizab terbukti terbesar dunia: ${M.RESERVES.oil[0][0]} ${F(M.RESERVES.oil[0][1])}%`]] },
  well1: { text: "Telaga yang digerudi ke puncak perangkap sampai ke gas dan minyak.", facts: () => [] },
  migrate: { text: "Minyak dan gas lebih ringan daripada air dalam liang batuan, jadi ia naik, melalui batu pasir dan sepanjang lipatan ke titik tertingginya.", facts: () => [] },
  soil5: { text: "Tanah dan batuan longgar di permukaan.", facts: () => [] },
  aquifer: { text: "Akuifer: batuan yang menyimpan air bumi, sering air minuman sesebuah pekan. Selongsong telaga melaluinya.", facts: () => [] },
  rock5: { text: "Dalam medan gas sebenar, syal terletak beribu-ribu meter di bawah, jauh di bawah akuifer.", facts: () => [] },
  shale: { text: "Syal menyimpan gas dalam liang kecil yang tidak bersambung, jadi gas tidak dapat mengalir ke telaga biasa.", facts: () => [] },
  frackwell: { text: "Telaga bertukar dari menegak ke mendatar untuk memanjang sejauh beberapa kilometer di sepanjang lapisan syal yang nipis. Bendalir dipam turun melaluinya di bawah tekanan tinggi.", facts: s => [['pumping', pct(M.frackPhase(c(s, 'frack')).pump)]] },
  fractures: { text: "Tekanan merekahkan syal; pasir dalam bendalir menyokong rekahan terbuka supaya gas boleh mengalir keluar.", facts: () => [['fluid', `${M.FLUID.water}% air, ${M.FLUID.sand}% pasir, ${M.FLUID.chem}% bahan kimia`]] },
  gasflow: { text: "Gas asli (metana) mengalir naik telaga dan sepanjang saluran paip untuk dibakar.", facts: s => [['flowing', pct(M.frackPhase(c(s, 'frack')).gas)]] },
  risks: { text: "Pencemaran air bumi apabila selongsong bocor ke dalam akuifer; sebatian organik meruap terlepas daripada telaga dan daripada air aliran balik yang disimpan di permukaan.", facts: () => [] },
  plant5: { text: "Gas terbakar di bawah dandang; wap memutar turbin dan penjana; wap dipeluwap dan dipam kembali. Kira-kira dua pertiga tenaga bahan api keluar sebagai haba buangan.", facts: () => [['efficiency', pct(M.PLANT_EFF)]] },
  vessel: { text: "Bejana reaktor keluli. Air yang mengalir melalui teras membawa haba keluar untuk menghasilkan wap, dan memperlahankan neutron supaya ia membelah U-235 dengan lebih mudah.", facts: () => [] },
  fuel: { text: "Rod bahan api: timbunan pelet uranium oksida, diperkaya kepada beberapa peratus U-235.", facts: () => [["separuh hayat U-235", `${k(M.HALF.u235 / 1e6)} juta thn`]] },
  control: { text: "Rod kawalan menyerap neutron. Apabila diturunkan ke dalam teras ia memperlahankan tindak balas berantai; apabila dinaikkan, ia membenarkannya bertambah laju.", facts: () => [] },
  fission: { text: "Satu neutron mengenai U-235; nukleus terbelah menjadi dua serpihan dan membebaskan tenaga dan neutron.", facts: () => [["tenaga setiap pembelahan", `kira-kira ${M.FISSION.mev} MeV`], ["neutron dibebaskan", "2 atau 3"]] },
  neutrons: { text: "Setiap pembelahan membebaskan dua atau tiga neutron. Satu terus membelah nukleus lain; yang lain diserap, di sini oleh rod kawalan, atau terlepas.", facts: () => [] },
  decay: { text: `Cesium-137 daripada bahan api terpakai: separuhnya mereput setiap ${M.HALF.cs137} tahun.`, facts: s => { const t = M.decayT(c(s, 'nuke')); return [['years', F(t, 0)], ['left', `${F(100 * M.remaining(t))}%`]]; } },
  farm: { text: "Jagung mengambil CO₂ melalui fotosintesis semasa ia tumbuh.", facts: () => [] },
  ethanol: { text: "Yis menapai gula jagung menjadi etanol; penyulingan, yang memerlukan banyak haba, memisahkannya daripada air.", facts: () => [] },
  car: { text: "Enjin yang membakar etanol memulangkan CO₂ ke udara, karbon yang sama yang diambil jagung.", facts: () => [] },
  air7: { text: "Atmosfera: karbon meninggalkannya untuk jagung dan kembali daripada kereta.", facts: () => [] },
  cloop: { text: "Karbon dalam etanol mengelilingi gelung tertutup, jadi pembakarannya tidak menambah karbon baharu ke udara.", facts: () => [] },
  fossil7: { text: "Tenaga fosil yang digunakan untuk bertani dan menyuling: diesel, baja yang dibuat daripada gas asli, haba untuk penyuling. Karbon ini baharu kepada udara.", facts: () => [["tenaga keluar bagi setiap unit masuk", `${M.EROI}`]] },
  eroi: { text: "Pulangan tenaga ke atas pelaburan tenaga bagi etanol jagung (USDA, 2002): rendah, jadi keuntungan bersih kecil.", facts: () => [['in', '1.00'], ['out', `${M.EROI}`]] },
  pvcell: { text: "Dua lapisan silikon, jenis-n di atas jenis-p. Cahaya membebaskan elektron pada simpang di antara keduanya dan simpang itu menolaknya keluar ke dalam litar.", facts: () => [['efficiency', pct(M.PV.eff)], ["matahari penuh", `${k(M.PV.sun)} W/m²`]] },
  photons: { text: "Cahaya matahari tiba sebagai foton. Setiap satu yang diserap boleh membebaskan satu elektron.", facts: () => [] },
  current: { text: "Elektron dipacu mengelilingi litar, melalui lampu, dan kembali ke dalam sel: arus terus.", facts: () => [] },
  house8: { text: "Rumah solar pasif: kaca menghadap selatan, lantai tumpat yang menyimpan haba, dan tiada pam atau kipas.", facts: s => [["cahaya matahari pada lantai", M.sunElev(c(s, 'solar')) > M.SHADE_ELEV ? "tidak, ternaung" : 'yes']] },
  overhang: { text: "Dibuat dengan saiz sedemikian supaya matahari musim panas yang tinggi tidak mengenai tingkap manakala matahari musim sejuk yang rendah bersinar masuk di bawahnya.", facts: () => [["menaungi matahari di atas", `${Math.round(M.SHADE_ELEV)}°`]] },
  sun8: { text: `Matahari tengah hari pada ${M.LAT}° U bergerak antara ${F(M.NOON.winter)}° di atas ufuk pada solstis musim sejuk dan ${F(M.NOON.summer)}° pada solstis musim panas.`, facts: s => [["ketinggian tengah hari", `${F(M.sunElev(c(s, 'solar')))}°`]] },
  dam: { text: "Empangan konkrit menahan sungai dan menaikkan paras air, jadi air mempunyai jarak jatuh yang lebih jauh.", facts: () => [['head', `${D.h} m`]] },
  lake9: { text: "Takungan membanjiri lembah di belakang empangan: habitat hilang, penghijrahan ikan tersekat, mendapan terperangkap.", facts: () => [] },
  hturb: { text: "Air yang jatuh memutar turbin; syafnya memutar penjana di atas.", facts: () => [['flow', `${D.Q} m³/s`], ['power', `${Math.round(M.DAM_MW)} MW`]] },
  penstock: { text: "Penstok membawa air dari takungan ke bawah melalui empangan. Tenaga keupayaannya menjadi tenaga kinetik.", facts: () => [["tenaga setiap m³", `${k(M.J_PER_M3)} J`]] },
  crust10: { text: "Kerak di atas zon panas.", facts: () => [] },
  hot: { text: "Batuan panas yang dipanaskan dari bawah oleh magma, berhampiran sempadan plat atau titik panas.", facts: () => [] },
  geowells: { text: "Air sejuk (biru) turun melalui telaga suntikan, dipanaskan dalam batuan panas, dan naik melalui telaga pengeluaran sebagai wap dan air panas (merah).", facts: () => [] },
  geoplant: { text: "Wap memutar turbin dan penjana; ia kemudian disejukkan dan dipam kembali ke bawah.", facts: () => [["Elektrik Iceland daripada geoterma", `kira-kira ${M.ICELAND.elec}%`]] },
  h2s: { text: "Hidrogen sulfida daripada air dalam: toksik, dan berbau telur busuk.", facts: () => [] },
  anode: { text: "Di anod, mangkin memecahkan H₂ menjadi proton dan elektron.", facts: () => [] },
  cathode: { text: "Di katod, oksigen, proton dan elektron bergabung menjadi air.", facts: () => [] },
  membrane: { text: "Membran pertukaran proton melepaskan proton tetapi bukan elektron, memaksa elektron mengelilingi litar luar.", facts: () => [] },
  circuit: { text: "Litar luar: elektron yang mengalir dari anod ke katod melalui beban ialah elektrik.", facts: () => [["setiap sel", `kira-kira ${M.CELL.volts} V`]] },
  h2: { text: "Gas hidrogen, bahan api. Kebanyakannya hari ini dibuat daripada gas asli.", facts: () => [["hidrogen AS daripada gas asli", `kira-kira ${M.H2_FROM_GAS}%`]] },
  o2: { text: "Oksigen daripada udara.", facts: () => [] },
  protons: { text: "Proton (H⁺) merentasi membran dari anod ke katod.", facts: () => [['product', "air sahaja"]] },
  tower: { text: "Menara tinggi mengangkat rotor ke dalam angin yang lebih laju dan lebih stabil.", facts: () => [] },
  nacelle: { text: "Nasel menempatkan kotak gear, yang mempercepat pemutar yang perlahan, dan penjana, yang menukar putaran kepada elektrik.", facts: () => [] },
  rotor: { text: "Bilah menangkap tenaga kinetik angin dan memutarkan pemutar.", facts: s => { const v = M.windV(c(s, 'wind')); return [['wind', `${F(v)} m/s`], ['power', `${F(M.power(v), 2)} MW`]]; } },
  wind12: { text: "Udara yang bergerak. Kuasa yang dibawanya bertambah sebagai kuasa tiga lajunya.", facts: s => [['wind', `${F(M.windV(c(s, 'wind')))} m/s`]] },
  pcurve: { text: "Keluaran melawan laju angin bagi turbin model 3 MW: tiada di bawah laju masuk, kenaikan kubik yang curam, mendatar pada kuasa terkadar, mati di atas laju keluar.", facts: () => [['cut-in', `${M.TURB.cutIn} m/s`], ['rated', `${M.TURB.rated} m/s`], ['cut-out', `${M.TURB.cutOut} m/s`]] },
  house13: { text: "Sebuah rumah pada musim sejuk. Setiap watt haba yang bocor keluar mesti digantikan oleh pemanas.", facts: () => [['outside', `${H.out} °C`]] },
  furnace: { text: "Relau membakar bahan api (atau pam haba menggunakan elektrik) untuk menggantikan haba yang hilang.", facts: () => [] },
  thermostat: { text: `Ditetapkan pada ${H.day} °C pada siang hari dan ${H.night} °C selama ${H.hours} jam pada waktu malam.`, facts: s => [["ditetapkan pada", `${F(M.thermo(c(s, 'save')))} °C`]] },
  heatloss: { text: "Haba mengalir keluar melalui dinding, bumbung dan tingkap berkadar dengan beza antara dalam dan luar. Tetapan yang lebih rendah bermakna anak panah yang lebih pendek.", facts: s => [["kehilangan berbanding siang hari", pct((M.thermo(c(s, 'save')) - H.out) / (H.day - H.out))]] },
  bulbs: { text: "Dua mentol yang memberikan cahaya yang sama. LED menggunakan sebahagian kecil kuasa.", facts: () => [["mentol pijar, setahun", `${F(incKwh)} kWh`], ["LED, setahun", `${F(ledKwh)} kWh`]] },
  bulbheat: { text: "Kebanyakan tenaga mentol pijar keluar sebagai haba, bukan cahaya.", facts: () => [["sebagai haba", `about ${pct(M.INC_HEAT)}`]] },
};
