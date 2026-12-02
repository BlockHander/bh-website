// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const f1 = x => x.toFixed(1), pc = x => `${x.toFixed(1)}%`;
const T = M.TRUE_P, E = M.MOE, PS = M.PHAT.sample, PB = M.PHAT.bias;
const miss = PS.findIndex(p => Math.abs(p - T) > E);
const trust = y => M.TRUST.find(([x]) => Math.floor(x) === y)[1];
const W = M.WORD, R = M.ROUNDS;
const moeRow = `<table class="data"><tr><th>saiz sampel <i>n</i></th>${M.MOEN.marks.map(n => `<td>${n.toLocaleString('en-US')}</td>`).join('')}</tr><tr><th>margin ralat</th>${M.MOEN.marks.map(n => `<td>±${f1(M.moe(n))}</td>`).join('')}</tr></table>`;
const splitTable = `<table class="data"><tr><th></th>${['national', 'states', 'private'].map(h => `<th>${h}</th>`).join('')}</tr>${M.SPLIT.map(s => `<tr><th>${s.name}</th>${s.n.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;
// Adam Smith, The Wealth of Nations (1776), quoted from the Project Gutenberg text (ebook 3300)
const SMITH1 = "Bukan daripada kebaikan hati penyembelih, pembuat bir, atau tukang roti kita mengharapkan makan malam kita, tetapi daripada perhatian mereka terhadap kepentingan diri mereka sendiri.";
const SMITH2 = "dia hanya berniat untuk keuntungannya sendiri; dan dia dalam hal ini, seperti dalam banyak hal lain, dipandu oleh tangan ghaib untuk menggalakkan satu tujuan yang bukan sebahagian daripada niatnya.";

export const PAGES = [
  {
    kicker: "Bab 4", title: "Ideologi dan kepercayaan politik Amerika", sub: "apa yang dipercayai orang Amerika, bagaimana mereka sampai kepada kepercayaan itu, dan bagaimana kita mengetahuinya",
    body: `
      <p class="lede">Pendapat umum ialah apa yang difikirkan orang ramai tentang kerajaan dan politik. Ideologi politik ialah set kepercayaan yang konsisten tentang apa yang patut dilakukan oleh kerajaan.</p>
      <p>Tiada sesiapa dapat bertanya kepada setiap pengundi, jadi pendapat diukur dengan bertanya kepada sebilangan kecil. Rajah ini ialah pemilih hipotetikal yang terdiri daripada ${M.N_POP.toLocaleString('en-US')} pengundi, satu bola bagi setiap orang; bola merah menyokong prestasi kerja presiden, ${pc(T)} semuanya. Seorang peninjau memilih ${M.POLL.n} daripada mereka secara rawak, mengisihnya dalam dulang, dan melaporkan peratusan yang menyokong.</p>
      <p>Setiap sampel tersasar sedikit daripada nilai sebenar, semata-mata kerana kebetulan. Apabila diambil berulang kali, anggaran itu berkumpul di sekitar ${pc(T)}, dan ${M.HITS.sample} daripada ${M.POLL.k} jatuh dalam lingkungan ±${f1(E)} mata daripadanya, iaitu jalur yang berlorek biru. ±${f1(E)} itu ialah <b>margin ralat</b> tinjauan.</p>
      <p>Bab ini bermula dengan nilai yang dikongsi kebanyakan rakyat Amerika (4.1), dan idea ekonomi Adam Smith di sebalik salah satu daripadanya. Bab ini mengikuti bagaimana orang memperoleh kepercayaan mereka (4.2 hingga 4.4), bagaimana tinjauan mengukur pendapat dan cara menilainya (4.5, 4.6), dan bagaimana ideologi liberal, konservatif dan libertarian membentuk parti serta dasar ekonomi dan sosial mereka (4.7 hingga 4.10).</p>`,
    cam: { target: [ST.sample - 1.5, -0.4, 0], az: -6, el: 20, dist: 41 }, lit: 'estimates', look: {}, scene: 'sample',
    fig: "Sampel rawak dan margin ralatnya",
  },
  {
    kicker: '4.1', title: "Sikap rakyat Amerika terhadap kerajaan", sub: "nilai teras bersama, ditafsirkan dengan cara yang berbeza",
    body: `
      <p class="lede">Kebanyakan rakyat Amerika berkongsi satu set <b>nilai teras</b>. Mereka berbeza pendapat tentang apa yang dituntut oleh nilai itu daripada kerajaan.</p>
      <p>Rangka kerja AP menamakan empat:</p>
      <ul>
        <li><b>Individualisme</b>: setiap orang boleh membentuk hidup dan nasibnya melalui pilihan yang dibuatnya.</li>
        <li><b>Kesamaan peluang</b>: semua orang diberi peluang yang sama untuk bersaing. Ini bukan kesamaan <i>hasil</i>: perlumbaan bermula dengan adil; ia tidak semestinya berakhir seri.</li>
        <li><b>Perusahaan bebas</b>: mengejar kepentingan diri, persaingan, pengagihan sumber yang cekap, dan peraturan kerajaan yang terhad ke atas pasaran, seperti yang dihujahkan oleh Adam Smith dalam <i>The Wealth of Nations</i> (halaman seterusnya).</li>
        <li><b>Kedaulatan undang-undang</b>: setiap orang, malah mereka yang berkuasa, mesti mematuhi dan bertanggungjawab kepada undang-undang yang sama. Dalam <i>United States v. Nixon</i> (1974), Mahkamah Agung sebulat suara memerintahkan presiden menyerahkan pita Watergate.</li>
      </ul>
      <p>Nilai-nilai ini bersandar pada idea <b>kerajaan terhad</b> yang terkandung dalam Perlembagaan (Bab 1): kuasa kerajaan disenaraikan, dibahagikan dan disemak.</p>
      <p><b>Tafsiran</b> yang berbeza tentang nilai yang sama membawa kepada pandangan yang berbeza tentang kerajaan. Bagi seorang warganegara, kesamaan peluang bermakna kerajaan patut membiayai sekolah dan latihan kerja supaya semua orang bermula dengan kedudukan sama; bagi yang lain, ia bermakna kerajaan hanya patut menghapuskan halangan undang-undang lalu berundur. Kedua-duanya menuntut nilai yang sama. Soalan peperiksaan sering menerangkan senario sebegini dan bertanya nilai mana yang dicerminkannya.</p>`,
    cam: { target: [ST.values, 0.2, 0], az: -10, el: 10, dist: 37 }, lit: 'free', look: {}, scene: 'values',
    fig: "Empat nilai teras",
  },
  {
    kicker: '4.1', title: "Adam Smith dan perusahaan bebas", sub: "kepentingan diri dan persaingan, dipandu oleh tangan ghaib",
    body: `
      <p class="lede">Dalam <i>The Wealth of Nations</i> (1776), ahli falsafah Scotland Adam Smith berhujah bahawa pasaran bebas, bukan arahan kerajaan, menjadikan sesebuah negara kaya.</p>
      <p>Pertukaran bergerak atas <b>kepentingan diri</b>. Daripada Buku I, Bab II:</p>
      <blockquote>“${SMITH1}”</blockquote>
      <p><b>Persaingan</b> menjaga kepentingan diri agar jujur. Dalam rajah (harga hipotetikal), Bakeri A mencuba $${M.MKT.pHigh.toFixed(2)} sebuku roti manakala Bakeri B mengenakan $${M.MKT.pB.toFixed(2)}. Pembeli pergi ke B. Untuk memenangi mereka semula, A mesti menurunkan harganya kepada $${M.MKT.pB.toFixed(2)}. Tiada pegawai menetapkan harga itu: setiap pembuat roti, yang mencari untung, akhirnya melayani pembeli dengan baik. Buruh, tepung dan ketuhar mengalir kepada sesiapa yang menggunakannya dengan terbaik: <b>pengagihan sumber yang cekap</b>.</p>
      <p>Daripada Buku IV, Bab II, tentang seorang saudagar yang melabur modalnya: “${SMITH2}”</p>
      <p>Smith tidak mahu tanpa kerajaan. Dalam Buku IV, Bab IX beliau memberikan tiga tugas kepada pemerintah: pertahanan terhadap negara lain, “pentadbiran keadilan yang tepat” (mahkamah dan kedaulatan undang-undang), dan sesetengah kerja awam serta institusi yang tidak akan dibina oleh individu persendirian. Selain itu, beliau menyokong <b>peraturan kerajaan yang terhad ke atas pasaran</b>.</p>
      <p>Prinsip Smith mentakrifkan <b>perusahaan bebas</b>, salah satu nilai teras. Golongan konservatif dan libertarian paling bersandar padanya; golongan liberal menerima pasaran tetapi lebih memihak kepada peraturan yang lebih banyak untuk membetulkan kegagalannya (4.9).</p>`,
    cam: { target: [ST.market, -0.4, 0], az: -6, el: 18, dist: 38 }, lit: 'bakeryA', look: {}, scene: 'market',
    fig: "Persaingan menentukan harga",
  },
  {
    kicker: '4.2', title: "Sosialisasi politik", sub: "bagaimana orang memperoleh kepercayaan politik mereka",
    body: `
      <p class="lede"><b>Sosialisasi politik</b> ialah proses di mana individu membentuk kepercayaan, nilai, pendapat dan tingkah laku politik.</p>
      <p>Tiada sesiapa dilahirkan dengan ideologi. Ia dipelajari daripada <b>agen sosialisasi</b> di sekeliling seseorang, iaitu gelang dalam rajah:</p>
      <ul>
        <li><b>Keluarga</b>: yang pertama dan biasanya paling kuat, terutamanya bagi pengenalan parti. Kanak-kanak sering membesar berkongsi parti ibu bapa mereka.</li>
        <li><b>Sekolah</b>: sivik, ikrar taat setia, kerajaan pelajar, dan kebiasaan dengan peraturan serta pilihan raya.</li>
        <li><b>Rakan sebaya</b>: rakan dan rakan sekerja, lebih penting semasa remaja dan dewasa.</li>
        <li><b>Media</b>: berita, hiburan dan media sosial; seseorang semakin memilih sumber yang sepadan dengan pandangannya.</li>
        <li><b>Persekitaran sosial</b>, termasuk pertubuhan sivik dan agama: gereja, pengakap, kesatuan, kelab.</li>
      </ul>
      <p>Rajah ini mengikuti seorang individu dari umur ${M.SOC.a0} hingga ${M.SOC.a1}. Saiz setiap mesej biru ialah betapa kuat agen itu bersuara pada umur tersebut: keluarga paling kuat pada awalnya, rakan sebaya dan media kemudian, dan satu letusan pada umur 20 daripada sesuatu <b>peristiwa</b> besar (4.4).</p>
      <p>Sosialisasi juga berfungsi pada skala negara. Budaya politik AS ditakrifkan oleh cita-cita, prinsip dan nilai terasnya yang demokratik, dan melalui <b>globalisasi</b> (perdagangan, pelancongan, penghijrahan, internet) ia telah mempengaruhi dan dipengaruhi oleh nilai negara lain.</p>`,
    cam: { target: [ST.social, -1.4, 0], az: -4, el: 34, dist: 38 }, lit: 'person', look: {}, scene: 'social',
    fig: "Agen sosialisasi",
  },
  {
    kicker: '4.3', title: "Perubahan dalam ideologi", sub: "kesan generasi dan kitaran hayat",
    body: `
      <p class="lede">Dua faktor sosial membentuk perkembangan ideologi seseorang: bila mereka dilahirkan, dan di mana mereka dalam kehidupan.</p>
      <ul>
        <li><b>Kesan generasi</b>: pengalaman yang dikongsi oleh orang seusia. Peristiwa yang ditempuh semasa muda boleh menandakan seluruh generasi seumur hidup. Rakyat Amerika yang meningkat dewasa semasa Kemelesetan Besar dan New Deal cenderung kepada Demokrat selama beberapa dekad selepas itu.</li>
        <li><b>Kesan kitaran hayat</b>: pengalaman yang ditempuh seseorang pada peringkat hidup yang berbeza: kerja pertama, membayar cukai, membeli rumah, membesarkan anak, bersara dengan Social Security dan Medicare. Kebimbangan berubah mengikut peringkat, apa pun generasinya.</li>
      </ul>
      <p>Rajah ini hipotetikal. Peratusan yang menggelar diri konservatif meningkat perlahan dengan usia bagi semua orang: kesan kitaran hayat. Pada ${M.COH.event} satu peristiwa besar berlaku. Bagi mereka yang lahir pada ${M.COH.A}, berusia ${M.COH.event - M.COH.A}, ia hanya penurunan seketika dan pandangan mereka pulih. Bagi mereka yang lahir pada ${M.COH.B}, berusia ${M.COH.event - M.COH.B}, ia menyebabkan lengkung merah ${M.COH.shift} mata lebih rendah sepanjang hayat mereka: kesan generasi.</p>
      <p>Untuk membezakan kedua-duanya, bandingkan kohort pada <i>usia yang sama</i>. Jika sesuatu kumpulan berbeza hanya semasa muda dan menumpu kemudian, itu kitaran hayat. Jika satu generasi kekal berbeza pada setiap usia, itu kesan generasi. Soalan data peperiksaan sering menunjukkan graf seperti ini: huraikan trend, kemudian nyatakan kesan mana yang digambarkannya.</p>`,
    cam: { target: [ST.cohort, 0, 0], az: -4, el: 4, dist: 29 }, lit: 'cohortB', look: {}, scene: 'cohort',
    fig: "Dua kohort semakin tua",
  },
  {
    kicker: '4.4', title: "Peristiwa politik dan ideologi", sub: "perang, skandal, serangan dan krisis",
    body: `
      <p class="lede">Peristiwa politik utama mempengaruhi sikap politik individu, iaitu sosialisasi politik sedang berfungsi; sosialisasi pula membentuk ideologi.</p>
      <p>Rajah ini sebenar. Sejak 1958, tinjauan telah bertanya kepada rakyat Amerika seberapa kerap mereka mempercayai kerajaan di Washington melakukan perkara yang betul. Garis merah ialah peratusan yang menjawab “hampir selalu” atau “kebanyakan masa”.</p>
      <ul>
        <li>${trust(1958)}% pada ${M.TRUST_FIRST.year}, ${M.TRUST_PEAK.v}% pada ${M.TRUST_PEAK.year}. Kemudian Perang Vietnam, pergolakan bandar dan <b>Watergate</b>: ${trust(1974)}% pada 1974, ${trust(1980)}% pada 1980.</li>
        <li>Pemulihan separa kepada ${trust(1984)}% pada 1984 dan ${trust(2000)}% pada 2000.</li>
        <li>Selepas <b>serangan 11 September</b>, berlaku perpaduan di bawah bendera: Gallup mendapati ${M.GALLUP_2001.v}% pada ${M.GALLUP_2001.when}, dan tinjauan pilihan raya 2002 ${trust(2002)}%.</li>
        <li>Menurun melalui Perang Iraq dan <b>krisis kewangan</b> 2008: ${trust(2008)}% pada 2008. Sejak 2012 ia kekal sekitar 20%; ${M.TRUST_LAST.v}% pada ${M.TRUST_LAST.when}.</li>
      </ul>
      <p>Peristiwa menjejaskan orang secara tidak sekata. Satu generasi yang meningkat dewasa semasa Watergate mempelajari ketidakpercayaan lebih awal (kesan generasi, 4.3). Skandal atau perang juga boleh menggerakkan seluruh parti: Vietnam memecahkan Demokrat pada 1968.</p>
      <p>Beringat dengan had data. Bacaan itu datang daripada organisasi yang berbeza: American National Election Studies hingga 2012 dan Pew Research Center selepas itu, yang membuat tinjauan dalam talian sejak 2020. Sumber: Pew Research Center, “Public Trust in Government: 1958–2025” (Disember 2025).</p>`,
    cam: { target: [ST.trust, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'trustline', look: {}, scene: 'trust',
    fig: "Kepercayaan terhadap kerajaan sejak 1958",
  },
  {
    kicker: '4.5', title: "Mengukur pendapat umum", sub: "tinjauan saintifik",
    body: `
      <p class="lede"><b>Tinjauan pendapat saintifik</b> mengemukakan soalan yang dirangka dengan teliti kepada sampel yang dipilih dengan teliti, dan melaporkan apa yang boleh disokongnya.</p>
      <p>Rangka kerja AP menamakan empat jenis:</p>
      <ul>
        <li><b>Tinjauan pendapat</b> mengukur pendapat tentang isu: kelulusan terhadap presiden, sokongan terhadap sesuatu rang undang-undang.</li>
        <li><b>Tinjauan penanda aras</b> mewujudkan pandangan asas tentang seorang calon, biasanya pada awal kempen.</li>
        <li><b>Tinjauan penjejakan</b> mengikuti perubahan pandangan tentang seorang calon sepanjang kempen, dengan meminta sampel baharu setiap beberapa hari.</li>
        <li><b>Tinjauan keluar</b> menyoal pengundi ketika mereka meninggalkan tempat mengundi, untuk mengetahui sebab mereka mengundi sedemikian. (Tinjauan masuk melakukan perkara yang sama semasa pengundi tiba, seperti pada kaukus Iowa.)</li>
      </ul>
      <p>Intinya ialah <b>sampel rawak</b>: setiap ahli populasi mempunyai peluang yang sama untuk dipilih, maka sampel itu <b>mewakili</b>. <b>Tinjauan massa</b> terhadap kira-kira 1,000 orang dewasa yang dipilih secara rawak boleh menggambarkan sebuah negara yang mempunyai lebih 250 juta orang dewasa. <b>Kumpulan fokus</b>, sedozen orang berbincang dengan seorang moderator, menunjukkan sebab orang berfikir sedemikian, tetapi terlalu kecil dan terlalu dipilih sendiri untuk mengukur berapa ramai yang berfikir begitu.</p>
      <p>Sampel rawak yang sempurna pun terpesong sedikit: <b>ralat pensampelan</b>. Rajah melukis ${M.POLL.k} sampel rawak berjumlah ${M.POLL.n}; ia berjulat dari ${pc(Math.min(...PS))} hingga ${pc(Math.max(...PS))} di sekitar nilai benar ${pc(T)}. Sampel ${miss + 1} (${pc(PS[miss])}) jatuh di luar jalur: kira-kira 1 sampel daripada 20 berbuat demikian.</p>`,
    cam: { target: [ST.sample - 1.4, -0.4, 0], az: 14, el: 16, dist: 46 }, lit: 'draw', look: {}, scene: 'sample',
    fig: "Setiap sampel terlepas sedikit",
  },
  {
    kicker: '4.5', title: "Margin ralat", sub: "sejauh mana sampel rawak berkemungkinan tersasar",
    body: `
      <p class="lede"><b>Margin ralat</b> menyatakan sejauh mana keputusan tinjauan berkemungkinan menyimpang daripada kebenaran disebabkan oleh pensampelan sahaja.</p>
      <p>Penyelidik tinjauan melaporkan margin 95%: dalam 95 sampel daripada 100, keputusan jatuh dalam lingkungannya. Bagi peratusan daripada sampel rawak seramai <i>n</i> orang, nilai terbesarnya ialah</p>
      <div class="eq">margin ralat = ±1.96 × √(0.25 / <i>n</i>) ≈ ±1 / √<i>n</i></div>
      ${moeRow}
      <p>Tinjauan kebangsaan seramai 1,000 orang melaporkan ±${f1(M.moe(1000))} mata. Sampel yang lebih besar membantu, tetapi perlahan: untuk menjadikan margin separuh, gandakan sampel empat kali. Dalam rajah, apabila menara sampel membesar daripada ${M.MOEN.lo} kepada ${M.MOEN.hi.toLocaleString('en-US')} responden, selang di sekitar keputusan ${M.MOEN.phat}% mengecil daripada ±${f1(M.moe(M.MOEN.lo))} kepada ±${f1(M.moe(M.MOEN.hi))}. Saiz populasi hampir tidak penting: 1,000 orang menggambarkan sebuah bandar atau sebuah negara dengan sama baik.</p>
      <p>Bacalah keputusan bersama margin itu. Jika tinjauan 1,000 orang menunjukkan Calon A 48% dan B 46%, kelebihan 2 mata lebih kecil daripada margin: persaingan itu <b>seri secara statistik</b>, terlalu rapat untuk diramal. (Margin bagi <i>jurang</i> antara dua calon lebih besar daripada margin bagi mana-mana satu bahagian.)</p>
      <p>Margin ralat hanya merangkumi ralat pensampelan. Ia tidak menyatakan apa-apa tentang sampel yang berat sebelah, soalan yang condong atau jawapan yang tidak jujur: dua halaman seterusnya.</p>`,
    cam: { target: [ST.moe - 1.4, 0, 0], az: -6, el: 6, dist: 43 }, lit: 'interval', look: {}, scene: 'moe',
    fig: "Empat kali ganda sampel, margin separuh",
  },
  {
    kicker: '4.6', title: "Menilai data tinjauan: siapa yang ditanya", sub: "sampel berat sebelah",
    body: `
      <p class="lede">Sesuatu tinjauan hanya sebaik sampelnya. Sampel yang secara sistematik mengecualikan sesetengah orang adalah <b>berat sebelah</b>, dan tiada saiz sampel yang dapat membetulkannya.</p>
      <p>Rajah ini ialah pemilih hipotetikal yang sama, ditinjau dengan cara murah: tinjauan dalam talian <b>pilih sertai</b> yang hanya dilihat dan dijawab oleh sesetengah orang, iaitu jalur biru. Pengundi itu kurang bersetuju: ${pc(M.OPTIN_P)} berbanding ${pc(T)} keseluruhan. Dua puluh sampel pilih sertai berjumlah ${M.POLL.n} berkelompok rapat di sekitar ${pc(M.OPTIN_P)}. Kesemua ${M.POLL.k} tersasar daripada nilai benar jauh melebihi margin ralat, dan ${M.HITS.bias} jatuh dalam jalur. Tepat, tetapi salah.</p>
      <p>Kes klasik ialah 1936. <i>Literary Digest</i> menghantar kira-kira 10 juta kertas undi melalui pos, kebanyakannya diambil daripada senarai pemilik kereta, pelanggan telefon dan pembacanya sendiri, dan menerima kira-kira 2.4 juta balasan. Ia meramalkan bahawa Alf Landon akan mengalahkan Franklin Roosevelt. Roosevelt menang 60.8% undi popular dan 46 daripada 48 negeri. Sampelnya besar, tetapi senarainya cenderung kepada rakyat Amerika yang lebih senang semasa Kemelesetan Besar, dan mereka yang memilih untuk menjawab tidaklah tipikal.</p>
      <p>Berwaspadalah terhadap:</p>
      <ul>
        <li><b>Sampel pilih sendiri</b>: tinjauan panggilan masuk, laman web dan media sosial hanya mendengar mereka yang memilih untuk menjawab, biasanya yang paling bermotivasi.</li>
        <li><b>Ketakbalasan</b>: jika orang yang enggan menjawab berbeza daripada yang menjawab, sampel rawak menjadi berat sebelah. Penyelidik tinjauan yang baik memberi pemberat pada keputusan mereka agar sepadan dengan komposisi populasi yang diketahui.</li>
        <li><b>Siapakah populasinya?</b> Semua orang dewasa, pengundi berdaftar dan pengundi berkemungkinan boleh memberi jawapan yang berbeza.</li>
      </ul>`,
    cam: { target: [ST.bias - 2.0, -0.6, 0], az: 4, el: 22, dist: 39 }, lit: 'reach', look: {}, scene: 'bias',
    fig: "Tinjauan pilihan sendiri terlepas pandang",
  },
  {
    kicker: '4.5–4.6', title: "Menilai data tinjauan: apa yang ditanya, dan apa yang didakwa", sub: "perkataan, kebolehpercayaan dan kebenaran",
    body: `
      <p class="lede">Tinjauan lebih tepat dengan <b>pembingkaian neutral</b>: perkataan yang khusus dan tidak berat sebelah. Perubahan kecil pada perkataan boleh menggerakkan sejumlah besar jawapan.</p>
      <p>General Social Survey sejak lama bertanya separuh sampelnya tentang perbelanjaan untuk “kebajikan” dan separuh lagi tentang “bantuan kepada golongan miskin”. Jauh lebih ramai berkata perbelanjaan untuk bantuan kepada golongan miskin terlalu sedikit. Dalam rajah (kiraan hipotetikal), ${W.yesA} daripada ${W.n} berkata terlalu sedikit bagi perkataan pertama dan ${W.yesB} bagi perkataan kedua, orang yang sama berpindah antara menara. <b>Soalan mengarah</b> (“Tidakkah anda bersetuju bahawa…?”) atau maklumat berat sebelah melakukan perkara yang sama dengan sengaja; <b>tinjauan desak</b> ialah iklan kempen yang menyamar sebagai tinjauan.</p>
      <p>Nilailah dakwaan sesuatu tinjauan melalui:</p>
      <ul>
        <li><b>Kebolehpercayaan</b>: adakah kaedah yang sama memberi keputusan yang konsisten? Semak tinjauan lain bagi soalan yang sama.</li>
        <li><b>Kebenaran</b>: adakah responden bercakap benar? Orang melaporkan berlebihan perbuatan yang diterima masyarakat seperti mengundi.</li>
        <li><b>Pelaporan yang tepat</b>: adakah tajuk berita selari dengan data, dengan margin ralat dan sampelnya dinyatakan?</li>
      </ul>
      <p>Tinjauan penting kerana pendapat ialah sumber pengaruh politik: calon menggunakannya untuk merancang, ahli Kongres untuk menilai sokongan terhadap sesuatu isu. Ia juga boleh mengelirukan. Pada 1980, tinjauan menunjukkan persaingan rapat; Ronald Reagan mengalahkan Jimmy Carter dengan kira-kira 10 mata. Pada 2016, tinjauan kebangsaan menghampiri kemenangan undi popular Hillary Clinton sebanyak 2 mata, tetapi tinjauan negeri di Michigan, Pennsylvania dan Wisconsin tersasar daripada kemenangan tipis Donald Trump di sana, dan bersama itu Kolej Pilihan Raya.</p>`,
    cam: { target: [ST.wording, 0, 0], az: -6, el: 12, dist: 28 }, lit: 'card', look: {}, scene: 'wording',
    fig: "Orang yang sama, perkataan berbeza",
  },
  {
    kicker: '4.7', title: "Ideologi parti politik", sub: "liberal, konservatif dan libertarian",
    body: `
      <p class="lede"><b>Ideologi politik</b> menjawab satu soalan berulang kali: setakat mana kerajaan patut bertindak, dan dalam bidang apa?</p>
      <p>Dua dimensi mengelompokkan kebanyakan rakyat Amerika. Melintang lantai, peranan kerajaan dalam <b>ekonomi</b>; dari depan ke belakang, peranannya dalam <b>kehidupan peribadi dan sosial</b>.</p>
      <ul>
        <li><b>Liberal</b> menyokong lebih banyak tindakan kerajaan dalam ekonomi (peraturan, program sosial, cukai ke atas berpendapatan tinggi) untuk menggalakkan kesaksamaan, dan kurang peraturan kerajaan terhadap kelakuan peribadi.</li>
        <li><b>Konservatif</b> menyokong kerajaan yang lebih kecil dalam ekonomi (cukai lebih rendah, kurang peraturan, pasaran bebas) dan lebih banyak sokongan terhadap nilai tradisional dan ketenteraman sosial.</li>
        <li><b>Libertarian</b> menyokong kerajaan yang kecil dalam kedua-duanya: pasaran bebas dan kebebasan peribadi yang maksimum, dengan kerajaan terhad kepada melindungi harta dan hak individu.</li>
      </ul>
      <p>Platform <b>Parti Demokrat</b> umumnya lebih selari dengan pendirian liberal, platform <b>Parti Republikan</b> dengan pendirian konservatif. Libertarian mempunyai parti kecil mereka sendiri, walaupun ramai yang mengundi Republikan. Platform parti membentuk perdebatan dasar: ia menggariskan isu dan penyelesaian yang akan diperjuangkan oleh setiap parti.</p>
      <p>Dalam rajah, setiap isu mengangkat pengundi yang menjawab ya. “${M.ISSUES[0].q}” mengangkat bahagian kiri, “${M.ISSUES[1].q}” bahagian belakang, “${M.ISSUES[2].q}” bahagian kanan. Liberal dan libertarian sependapat dalam sesetengah soalan sosial, konservatif dan libertarian dalam banyak soalan ekonomi. Peta ini distilisasikan; pengundi sebenar kurang kemas, dan ramai yang sederhana tanpa ideologi yang konsisten.</p>`,
    cam: { target: [ST.ideo - 0.4, -1.0, 0.3], az: -8, el: 38, dist: 34 }, lit: 'dem', look: {}, scene: 'ideo',
    fig: "Dua dimensi ideologi",
  },
  {
    kicker: '4.8', title: "Ideologi dan pembuatan dasar", sub: "siapa yang mengambil bahagian, dan kebebasan lawan ketenteraman",
    body: `
      <p class="lede">Oleh sebab AS ialah sebuah negara demokrasi dengan masyarakat yang pelbagai, dasar awam pada bila-bila masa mencerminkan sikap dan kepercayaan rakyat yang <b>memilih untuk mengambil bahagian</b>.</p>
      <p>Dalam rajah (andaian), warganegara yang lebih muda cenderung liberal dan yang lebih tua cenderung konservatif. Rakyat Amerika yang lebih tua keluar mengundi pada kadar yang jauh lebih tinggi, jadi pengundi, iaitu para atas, lebih cenderung konservatif berbanding seluruh warganegara. Dasar, iaitu penunjuk merah, mengikut para pengundi. Apabila kadar keluar mengundi golongan muda berubah antara ${Math.round(100 * M.TO.youngLo)}% dengan ${Math.round(100 * M.TO.youngHi)}%, penunjuk itu bergerak. Kumpulan yang mengundi mendapat dasar; program untuk rakyat Amerika yang lebih tua seperti Social Security sukar dipotong sebahagiannya atas sebab itu.</p>
      <p>Satu dinamik kedua wujud dalam dasar Amerika: mengimbangi <b>kebebasan individu</b> dengan usaha kerajaan untuk menggalakkan <b>kestabilan dan ketertiban</b>.</p>
      <ul>
        <li>Selepas serangan 11 September, <b>USA PATRIOT Act</b> (2001) memperluas kuasa pengawasan kerajaan atas nama keselamatan. <b>USA FREEDOM Act</b> (2015) menamatkan pengumpulan pukal rekod telefon rakyat Amerika oleh National Security Agency, mengalihkan imbangan kembali ke arah kebebasan.</li>
        <li><b>Personal Responsibility and Work Opportunity Reconciliation Act</b> (1996) menggantikan hak kebajikan dengan geran blok kepada negeri dan syarat bekerja: diluluskan oleh Kongres Republikan, ditandatangani oleh presiden Demokrat.</li>
        <li>Perdebatan tentang DREAM Act, bahasa kebangsaan rasmi, dan pelbagai budaya berbanding asimilasi bergantung pada apa yang menyatukan masyarakat yang pelbagai.</li>
      </ul>
      <p>Dasar berubah dari semasa ke semasa apabila nilai-nilai ini ditimbang secara berbeza, dan apabila warganegara yang berbeza mengambil bahagian.</p>`,
    cam: { target: [ST.turnout - 1.2, 0.4, 0], az: -6, el: 12, dist: 42 }, lit: 'policy', look: {}, scene: 'turnout',
    fig: "Dasar mengikut pengundi",
  },
  {
    kicker: '4.9', title: "Ideologi dan dasar ekonomi", sub: "peraturan, dan dasar fiskal Keynesian berbanding sisi penawaran",
    body: `
      <p class="lede">Ideologi berbeza pendapat tentang peranan kerajaan dalam <b>mengawal selia pasaran</b>: golongan liberal memihak kepada lebih banyak peraturan, golongan konservatif kepada kurang, golongan libertarian sedikit atau tiada langsung selain melindungi hak harta dan perdagangan sukarela.</p>
      <p>Gaji minimum ialah contoh biasa. Golongan liberal cenderung menyokong menaikkannya untuk membantu pekerja bergaji rendah; golongan konservatif dan libertarian cenderung menentangnya sebagai kos yang menyebabkan majikan mengambil lebih sedikit pekerja. Begitu juga cukai harta pusaka: golongan liberal mempertahankannya kerana mengehadkan ketaksamaan warisan; golongan konservatif menyebutnya “cukai kematian” ke atas simpanan dan perniagaan keluarga.</p>
      <p><b>Dasar fiskal</b>, iaitu percukaian dan perbelanjaan, dibuat oleh Kongres dan presiden. Dua pendirian:</p>
      <ul>
        <li><b>Keynesian</b> (sempena John Maynard Keynes): semasa kemelesetan, kerajaan harus menambah perbelanjaan atau mengurangkan cukai untuk merangsang permintaan, walaupun dengan meminjam. Setiap dolar yang dibelanjakan menjadi pendapatan seseorang, dan sebahagiannya dibelanjakan semula. Dalam rajah (andaian), ${f1(R[0])} perbelanjaan menjadi ${R.slice(1).map(f1).join(', then ')}: pusingannya mengecil tetapi bertambah, menghampiri ${M.FIS.inject} × ${M.MULT} = ${M.FIS.inject * M.MULT}. American Recovery and Reinvestment Act 2009, iaitu perbelanjaan dan pemotongan cukai dianggarkan $787 bilion apabila diluluskan (Congressional Budget Office kemudian menganggarkannya sekitar $830 bilion), bersifat Keynesian. Golongan liberal biasanya menyokong pendekatan ini.</li>
        <li><b>Sisi penawaran</b>: kurangkan kadar cukai, terutamanya ke atas pendapatan dan pelaburan, serta peraturan, supaya orang bekerja, menyimpan dan melabur lebih banyak; keupayaan ekonomi bertambah (tindanan merah). Penyokong berhujah pertumbuhan dapat menggantikan banyak hasil yang hilang. Economic Recovery Tax Act 1981 Ronald Reagan mengurangkan kadar cukai pendapatan tertinggi daripada 70% kepada 50%. Golongan konservatif biasanya menyokong pendekatan ini.</li>
      </ul>
      <p>Kedua-duanya dasar fiskal: perbezaannya ialah sama ada bertindak melalui <i>permintaan</i> atau melalui <i>insentif untuk mengeluarkan</i>.</p>`,
    cam: { target: [ST.fiscal, -1.0, 0.3], az: -4, el: 28, dist: 50 }, lit: 'supply', look: {}, scene: 'fiscal',
    fig: "Dua teori dasar fiskal",
  },
  {
    kicker: '4.9', title: "Dasar monetari dan Fed", sub: "kadar faedah, ditetapkan oleh agensi bebas",
    body: `
      <p class="lede"><b>Dasar monetari</b> ialah tindakan Federal Reserve untuk mempengaruhi kadar faedah, yang menjejaskan keadaan ekonomi yang lebih luas.</p>
      <p><b>Federal Reserve</b> (the Fed) ialah bank pusat negara, ditubuhkan oleh Kongres melalui Federal Reserve Act 1913. Ia ialah <b>agensi bebas</b>: tujuh gabenornya dilantik oleh presiden dan disahkan oleh Senat untuk tempoh 14 tahun, dan keputusannya tidak memerlukan kelulusan Kongres atau presiden. Mengikut undang-undang, ia mengejar <b>guna tenaga maksimum</b> dan <b>harga stabil</b> (statut itu menambah kadar faedah jangka panjang yang sederhana).</p>
      <p>Federal Open Market Committee menetapkan sasaran bagi <b>kadar dana persekutuan</b>, iaitu kadar yang dikenakan bank kepada satu sama lain semalaman; kadar faedah lain mengikutinya.</p>
      <ul>
        <li><b>Turunkan sasaran</b> (semasa kemelesetan): pinjaman untuk rumah, kereta dan mesin menjadi lebih murah, pinjaman dan perbelanjaan meningkat, begitu juga guna tenaga. Dalam rajah (andaian), sasaran jatuh daripada ${M.FED.hi}% kepada ${M.FED.lo}% dan pinjaman mengalir lebih pantas.</li>
        <li><b>Naikkan sasaran</b> (apabila inflasi terlalu tinggi): pinjaman menjadi perlahan, begitu juga perbelanjaan dan harga.</li>
      </ul>
      <p>Hari ini Fed mengemudi kadar terutamanya melalui faedah yang dibayarnya ke atas rizab bank, bersama operasi pasaran terbuka (membeli dan menjual bon kerajaan) dan kadar diskaun. Keperluan rizab, alat dalam buku teks lama, ialah 0% sejak Mac 2020.</p>
      <p>Asingkan keduanya dalam peperiksaan: dasar <b>fiskal</b> ialah Kongres dan presiden, percukaian dan perbelanjaan; dasar <b>monetari</b> ialah Fed, kadar faedah. Mengasingkan Fed daripada pilihan raya membolehkannya membuat pilihan yang tidak popular, seperti menaikkan kadar sebelum pilihan raya, tetapi pengkritik bertanya sama ada pegawai yang tidak dipilih patut memegang kuasa sebegitu besar.</p>`,
    cam: { target: [ST.fed, -0.6, 0], az: -4, el: 12, dist: 38 }, lit: 'rate', look: {}, scene: 'fed',
    fig: "Fed menggerakkan kadar; pinjaman mengikut",
  },
  {
    kicker: '4.10', title: "Ideologi dan dasar sosial", sub: "kerajaan mana, jika ada, yang patut bertindak?",
    body: `
      <p class="lede">Dalam isu sosial seperti pendidikan dan kesihatan awam, ideologi berbeza pendapat tentang setakat mana kerajaan harus bertindak, dan kerajaan <i>yang mana</i>.</p>
      <ul>
        <li>Ideologi <b>liberal</b> umumnya memihak kepada penglibatan kerajaan nasional yang lebih besar, dengan kurang diserahkan kepada negeri: piawaian nasional dan pembiayaan nasional.</li>
        <li>Ideologi <b>konservatif</b> umumnya memihak kepada penglibatan nasional yang lebih kecil, dengan lebih banyak diserahkan kepada negeri, yang lebih dekat dengan rakyat dan boleh mencuba pendekatan berbeza.</li>
        <li>Ideologi <b>libertarian</b> umumnya memihak kepada penglibatan nasional atau negeri yang sedikit, kecuali untuk melindungi harta persendirian atau kebebasan individu.</li>
      </ul>
      <p>Rajah membahagikan ${M.LV.tokens} bahagian tanggungjawab untuk pendidikan dan kesihatan awam antara tiga pandangan itu (pembahagian yang digayakan):</p>
      ${splitTable}
      <p>Aliran dasar mencerminkan perspektif mana yang menang dalam parti. No Child Left Behind Act (2002) memperluas peranan persekutuan dalam sekolah dengan peraturan ujian nasional; Every Student Succeeds Act (2015) mengembalikan sebahagian besar kuasa itu kepada negeri. Affordable Care Act (2010) memperluas peranan nasional dalam insurans kesihatan.</p>
      <p>Mahkamah sering menentukan peringkat mana yang bertindak. <i>Zelman v. Simmons-Harris</i> (2002) mengekalkan baucar sekolah Cleveland, yang boleh digunakan di sekolah agama. <i>Obergefell v. Hodges</i> (2015) menggantikan undang-undang perkahwinan negeri yang berbeza dengan hak nasional untuk perkahwinan sejenis. <b>Privasi dan kebebasan individu</b>: <i>Roe v. Wade</i> (1973) mentafsirkan hak privasi dalam kebebasan Pindaan Keempat Belas untuk melindungi pengguguran, dan <i>Planned Parenthood v. Casey</i> (1992) mengekalkan intinya. Kedua-duanya dibatalkan oleh <i>Dobbs v. Jackson Women’s Health Organization</i> (2022), yang mengembalikan dasar pengguguran kepada negeri dan wakil mereka yang dipilih.</p>`,
    cam: { target: [ST.levels, -0.8, 0.4], az: -4, el: 18, dist: 38 }, lit: 'tokens', look: {}, scene: 'levels',
    fig: "Nasional, negeri, atau tiada",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const pollFacts = key => s => { const { k } = M.pollAt(M.clk(s, key)), p = M.PHAT[key][k]; return [['sample', `${k + 1} of ${M.POLL.k}`], ['n', `${M.POLL.n}`], ['p̂', pc(p)], ['interval', `${f1(p - E)} hingga ${f1(p + E)}%`], ["bahagian sebenar", pc(T)]]; };
const mkt = s => M.mktAt(M.clk(s, 'market'));
const socW = (key) => s => { const age = M.socAge(M.clk(s, 'social')); return [['age', `${Math.round(age)}`], ["pengaruh sekarang", `${Math.round(100 * M.weight(key, age))}%`]]; };
const yr = s => M.cohYear(M.clk(s, 'cohort'));
const ideoFacts = g => () => { const v = M.VOTERS.filter(x => x.g === g || (g === 'mod' && x.g === 'com')); return [['voters', `${v.length}`], ...M.ISSUES.map((I, k) => [I.q, `${Math.round(100 * v.filter(x => M.yes(x, k)).length / v.length)}% ya`])]; };
const fis = s => M.fisAt(M.clk(s, 'fiscal'));
const rate = s => M.fedRate(M.clk(s, 'fed'));
const lv = s => M.SPLIT[M.lvAt(M.clk(s, 'levels')).k];
export const PLATES = {
  electorate: { text: `Satu pengundi andaian seramai ${M.N_POP.toLocaleString('en-US')} pengundi, satu bola setiap seorang (dalam tinjauan sebenar, setiap satu mewakili beribu-ribu orang). Merah bermaksud setuju. Kadar persetujuan lebih tinggi di kiri berbanding kanan.`, facts: () => [['voters', M.N_POP.toLocaleString('en-US')], ['approve', pc(T)]] },
  draw: { text: `Sampel rawak mudah: ${M.POLL.n} pengundi, setiap pengundi sama berkemungkinan dipilih setiap kali. Disusun dalam dulang, yang setuju dahulu, jadi lebar bahagian merah ialah kadar sampel.`, facts: pollFacts('sample') },
  estimates: { text: `Anggaran setiap sampel, satu titik bagi setiap sampel. Jalur biru ialah kadar sebenar ± margin ralat; kira-kira 95% sampel rawak jatuh di dalamnya.`, facts: () => [['samples', `${M.POLL.k}`], ["dalam julat", `${M.HITS.sample}`], ['margin', `±${f1(E)} mata`]] },
  optin_pop: { text: "Pengundi yang sama. Kadar persetujuan lebih rendah dalam kalangan pengundi di kanan, iaitu mereka yang didengar oleh tinjauan pilihan sendiri.", facts: () => [["menyokong, semua", pc(T)], ["menyokong, berjaya dihubungi", pc(M.OPTIN_P)]] },
  reach: { text: `Pengundi yang dicapai oleh tinjauan dalam talian pilihan sendiri: ${M.POP.reach} lajur sebelah kanan. Yang lain tiada peluang untuk ditanya.`, facts: () => [['reached', `${M.POP.reach * M.POP.rows} of ${M.N_POP}`], ["sokongan mereka", pc(M.OPTIN_P)]] },
  optin_draw: { text: `${M.POLL.n} jawapan, semuanya daripada lajur yang dicapai. Sampel besar daripada tempat yang salah.`, facts: pollFacts('bias') },
  optin_est: { text: "Anggaran pilihan sendiri berkelompok rapat, jauh daripada kebenaran: pincang. Serakannya kecil, jadi margin ralat nampak meyakinkan, tetapi ia hanya mengukur kebetulan, bukan siapa yang ditinggalkan.", facts: () => [["anggaran purata", pc(PB.reduce((a, b) => a + b) / PB.length)], ['truth', pc(T)], ["dalam julat", `${M.HITS.bias} of ${M.POLL.k}`]] },
  roof: { text: "Pandangan tentang peranan kerajaan bersandar pada nilai teras yang dikongsi; tafsiran berbeza tentang nilai yang sama membawa kepada pandangan yang berbeza.", facts: () => [["nilai teras", M.VALUES.map(v => v.name).join(', ')]] },
  ...Object.fromEntries(M.VALUES.map(v => [v.key, { text: `${v.name}: ${v.def}.`, facts: () => [] }])),
  bakeryA: { text: "Kedai roti A, demi kepentingannya sendiri, mencuba harga yang lebih tinggi. Pembeli beralih ke B, jadi A menurunkan harganya untuk menyamai: persaingan, bukan perintah kerajaan, yang menetapkan harga.", facts: s => [["harga A", `$${mkt(s).pA.toFixed(2)}`], ["pembeli di A", `${Math.round(mkt(s).nA)}`]] },
  bakeryB: { text: "Kedai roti B menjual pada harga semasa. Persaingannya yang mendisiplinkan A.", facts: s => [["harga B", `$${mkt(s).pB.toFixed(2)}`], ["pembeli di B", `${M.MKT.buyers - Math.round(mkt(s).nA)}`]] },
  buyers: { text: "Setiap pembeli, demi kepentingannya sendiri, pergi ke tempat roti lebih murah. Bersama-sama mereka menggerakkan pembuat roti lebih pasti daripada sesuatu peraturan.", facts: s => [["di A", `${Math.round(mkt(s).nA)}`], ["di B", `${M.MKT.buyers - Math.round(mkt(s).nA)}`]] },
  person: { text: "Seseorang yang sedang membesar. Mesej yang sampai kepadanya ialah bahan mentah bagi kepercayaan politiknya.", facts: s => [['age', `${Math.round(M.socAge(M.clk(s, 'social')))}`]] },
  family: { text: "Keluarga: agen sosialisasi pertama dan biasanya yang paling kuat, terutamanya untuk identiti parti.", facts: socW('family') },
  school: { text: "Sekolah: kelas sivik, Ikrar Taat Setia (Pledge), pemilihan pegawai kelas; paling kuat pada tahun persekolahan.", facts: socW('school') },
  peers: { text: "Rakan sebaya: rakan dan rakan sekerja, meningkat pada zaman remaja dan dewasa.", facts: socW('peers') },
  civic: { text: "Persekitaran sosial, termasuk pertubuhan sivik dan agama: jemaah, pengakap, kesatuan sekerja, kelab.", facts: socW('civic') },
  media: { text: "Media: berita, hiburan dan media sosial, dipilih semakin banyak supaya sepadan dengan pandangan sendiri.", facts: socW('media') },
  events: { text: "Peristiwa besar dan dunia yang lebih luas: perang, serangan, skandal; dan melalui globalisasi, nilai negara lain.", facts: socW('events') },
  cohortA: { text: `Generasi yang lahir pada ${M.COH.A} (andaian). Peristiwa itu berlaku apabila mereka berumur ${M.COH.event - M.COH.A}: pandangan mereka menurun dan pulih. Kenaikan perlahan mereka dengan usia ialah kesan kitaran hayat.`, facts: s => { const a = Math.min(yr(s) - M.COH.A, 80); return [['age', `${Math.round(a)}`], ['conservative', pc(M.cohA(a))]]; } },
  cohortB: { text: `Generasi yang lahir pada ${M.COH.B} (andaian). Peristiwa itu berlaku apabila mereka berumur ${M.COH.event - M.COH.B} dan menyebabkan pandangan mereka ${M.COH.shift} mata lebih rendah sepanjang hayat: kesan generasi.`, facts: s => { const a = yr(s) - M.COH.B; return a < 18 ? [['age', `${Math.round(a)}`]] : [['age', `${Math.round(a)}`], ['conservative', pc(M.cohB(a))], ['born ' + M.COH.A + " pada usia itu", pc(M.cohA(a))]]; } },
  trustline: { text: "Peratusan yang mempercayai kerajaan di Washington melakukan perkara yang betul hampir sepanjang masa atau pada kebanyakan masa. American National Election Studies 1958–2012; Pew Research Center 2013–2025.", facts: s => { const x = M.trustX(M.clk(s, 'trust')); return [['year', `${Math.floor(x)}`], ['trust', `${Math.round(M.trustAt(x))}%`], ['peak', `${M.TRUST_PEAK.v}% pada ${M.TRUST_PEAK.year}`], ['latest', `${M.TRUST_LAST.v}%, ${M.TRUST_LAST.when}`]]; } },
  flags: { text: "Peristiwa yang menggerakkan kepercayaan: Perang Vietnam, Watergate, serangan 11 September, krisis kewangan 2008.", facts: () => M.EVENTS.map(e => [e.name, `${Math.floor(e.x)}`]) },
  gallup: { text: "Perpaduan di bawah bendera: beberapa minggu selepas serangan 11 September, kepercayaan melonjak ke tahap tertinggi dalam beberapa dekad.", facts: () => [["Gallup", `${M.GALLUP_2001.v}%, ${M.GALLUP_2001.when}`], ["NES, 2000", `${trust(2000)}%`], ["NES, 2002", `${trust(2002)}%`]] },
  moecurve: { text: "Margin ralat 95% bagi satu peratusan daripada sampel rawak, pada tahap terbesarnya (pembahagian 50–50): 1.96·√(0.25/n), hampir 1/√n.", facts: s => { const n = M.moeN(M.clk(s, 'moe')); return [['n', n.toLocaleString('en-US')], ['margin', `±${f1(M.moe(n))} mata`]]; } },
  tower: { text: "Sampel, satu papak bagi setiap 100 responden.", facts: s => [['respondents', M.moeN(M.clk(s, 'moe')).toLocaleString('en-US')]] },
  interval: { text: `Keputusan andaian ${M.MOEN.phat}%, tambah dan tolak margin ralat: julat yang mungkin mengandungi nilai sebenar.`, facts: s => { const e = M.moe(M.moeN(M.clk(s, 'moe'))); return [['interval', `${f1(M.MOEN.phat - e)}% hingga ${f1(M.MOEN.phat + e)}%`]]; } },
  card: { text: "Dua perkataan bagi satu soalan perbelanjaan. Perkataan yang khusus dan neutral menjadikan tinjauan lebih tepat; perkataan berat sebelah mengubah jawapan.", facts: s => [["sedang bertanya", M.wordAt(M.clk(s, 'wording')) < 0.5 ? "“bantuan kepada golongan miskin”" : '“welfare”']] },
  toolittle: { text: "Mereka yang berkata perbelanjaan terlalu sedikit.", facts: s => [["terlalu sedikit", `${M.wordAt(M.clk(s, 'wording')) < 0.5 ? W.yesA : W.yesB} of ${W.n}`]] },
  other: { text: "Mereka yang berkata sudah sesuai, atau terlalu banyak.", facts: s => [['other', `${W.n - (M.wordAt(M.clk(s, 'wording')) < 0.5 ? W.yesA : W.yesB)} of ${W.n}`]] },
  liberal: { text: "Liberal: lebih banyak peranan kerajaan dalam ekonomi, kurang dalam kehidupan peribadi.", facts: ideoFacts('lib') },
  conservative: { text: "Konservatif: kurang peranan kerajaan dalam ekonomi, lebih sokongan terhadap nilai tradisional dan ketertiban.", facts: ideoFacts('con') },
  libertarian: { text: "Libertarian: peranan kerajaan yang kecil dalam ekonomi atau dalam kehidupan peribadi.", facts: ideoFacts('lbt') },
  moderate: { text: "Sederhana, berhampiran pusat dalam kedua-duanya, dan mereka yang mahukan lebih banyak kerajaan dalam kedua-duanya (kadangkala dipanggil komunitarian atau populis).", facts: ideoFacts('mod') },
  dem: { text: "Platform Parti Demokrat secara amnya lebih sejajar dengan pendirian liberal.", facts: () => [] },
  rep: { text: "Platform Parti Republikan secara amnya lebih sejajar dengan pendirian konservatif.", facts: () => [] },
  young: { text: "Warganegara di bawah 30 tahun (andaian), cenderung liberal. Kadar keluar mengundi mereka berubah-ubah; apabila mereka tidak mengundi, dasar menjauhi mereka.", facts: s => [['turnout', `${Math.round(100 * M.youngTurnout(M.clk(s, 'turnout')))}%`]] },
  old: { text: "Warganegara berumur 65 tahun dan ke atas (andaian), cenderung konservatif, mengundi pada kadar tinggi yang stabil.", facts: () => [['turnout', `${Math.round(100 * M.TO.old)}%`]] },
  policy: { text: "Dasar mengikut kedudukan purata mereka yang mengundi, bukan semua warganegara.", facts: s => [['policy', M.policyAt(M.youngTurnout(M.clk(s, 'turnout'))).toFixed(2)], ["semua warganegara", M.ALL_MEAN.toFixed(2)], ['scale', "−1 liberal … 1 konservatif"]] },
  keynes: { text: `Dasar fiskal Keynesian: perbelanjaan kerajaan (atau pemotongan cukai untuk pengguna) memulakan pusingan perbelanjaan. Dengan ${M.FIS.mpc * 100}% daripada setiap pusingan dibelanjakan semula, pusingan itu berjumlah ${M.MULT} kali ganda pusingan pertama.`, facts: s => { const a = fis(s); return [['round', `${a.lap + 1}`], ["pusingan ini", f1(R[a.lap])], ["jumlah setakat ini", f1(M.spentBy(a.t))], ["pada akhirnya", `${M.FIS.inject * M.MULT}`]]; } },
  supply: { text: "Dasar fiskal sisi penawaran: kadar cukai yang lebih rendah meninggalkan lebih banyak untuk disimpan dan dilaburkan; modal baharu meningkatkan apa yang boleh dikeluarkan oleh ekonomi.", facts: s => [["pusingan pelaburan", `${Math.min(Math.floor(fis(s).t + 0.001), M.FIS.laps)}`]] },
  fomc: { text: "Federal Reserve, sebuah agensi bebas. Federal Open Market Committee menetapkan sasaran bagi kadar dana persekutuan, bagi mencapai guna tenaga maksimum dan harga yang stabil.", facts: () => [['created', "Federal Reserve Act, 1913"], ['governors', "7, untuk tempoh 14 tahun"]] },
  rate: { text: "Kadar sasaran (nilai andaian). Diturunkan untuk melawan kemelesetan, dinaikkan untuk melawan inflasi.", facts: s => [['target', `${rate(s).toFixed(2)}%`]] },
  bank: { text: "Bank meminjam dan memberi pinjaman pada kadar yang mengikut sasaran Fed.", facts: s => [['target', `${rate(s).toFixed(2)}%`]] },
  economy: { text: "Isi rumah dan firma meminjam untuk membeli rumah, kereta dan peralatan. Kredit lebih murah, lebih banyak pinjaman dan perbelanjaan.", facts: s => [['borrowing', `${Math.round(100 * M.flow(rate(s)))}% daripada yang terpantasnya`]] },
  loans: { text: "Pinjaman mengalir keluar: tebal apabila kadar rendah, nipis apabila kadar tinggi.", facts: s => [['borrowing', `${Math.round(100 * M.flow(rate(s)))}% daripada yang terpantasnya`]] },
  national: { text: "Kerajaan nasional: Kongres, presiden, agensi persekutuan seperti Jabatan Pendidikan.", facts: s => [["bahagian sekarang", `${lv(s).n[0]} of ${M.LV.tokens}`]] },
  states: { text: "50 negeri, yang mengendalikan kebanyakan sekolah dan jabatan kesihatan awam.", facts: s => [["bahagian sekarang", `${lv(s).n[1]} of ${M.LV.tokens}`]] },
  private: { text: "Individu, keluarga dan pasaran: diserahkan kepada pilihan persendirian, dengan kerajaan melindungi harta dan kebebasan.", facts: s => [["bahagian sekarang", `${lv(s).n[2]} of ${M.LV.tokens}`]] },
  tokens: { text: "Bahagian tanggungjawab untuk pendidikan dan kesihatan awam, berubah mengikut pandangan (pembahagian yang dipermudahkan).", facts: s => [['view', lv(s).name], ["negara · negeri · swasta", lv(s).n.join(' · ')]] },
};
