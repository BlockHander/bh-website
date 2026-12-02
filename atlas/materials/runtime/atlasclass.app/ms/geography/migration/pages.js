// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => Math.round(x).toLocaleString('en-US'), f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = (X, dx = 0) => ({ target: [X + dx, 0, 1.4], az: 0, el: 52, dist: 88 });
const nm = M.nm, C = M.COMP, val = M.val, at = M.at;
const dbl = c => M.RNI[c] > 0 ? `${Math.round(M.double70(M.RNI[c]))} years` : "tidak berganda";
const D = Object.fromEntries(M.DENSITY.map(d => [d.key, d.v]));
const TOWN_OVER = M.TOWN.services.map(s => [s.name, M.overAt(s.cap)]);
const UAE = C['United Arab Emirates'];

export const PAGES = [
  {
    kicker: "Bab 2", title: "Penduduk dan penghijrahan", sub: "di mana orang tinggal, bagaimana mereka bertambah dan mengapa mereka berpindah",
    body: `
      <p class="lede">Pada ${M.WORLD.year} kira-kira ${M.WORLD.pop} bilion orang hidup di bumi (PBB). Mereka tersebar sangat tidak sekata: sepertiga daripadanya tinggal di dua negara sahaja, India dan China, manakala kawasan luas gurun, ais dan hutan hampir tidak dihuni. Dan kira-kira ${M.WORLD.migrants} juta daripada mereka, ${M.WORLD.migShare}% manusia, tinggal di negara selain tempat mereka dilahirkan (UN DESA, ${M.WORLD.migYear}).</p>
      <p>Unit ini mengemukakan tiga soalan. <b>Di mana orang tinggal, dan mengapa?</b> Faktor fizikal dan manusia menjelaskan coraknya, dan pelbagai ukuran ketumpatan mendedahkan tekanan yang berbeza. <b>Bagaimanakah populasi berubah?</b> Kelahiran, kematian dan migrasi mengubah saiz dan struktur umur serta jantina sesuatu populasi; model seperti transisi demografi menghuraikan corak jangka panjang, dan kerajaan cuba mengemudinya. <b>Mengapa orang berpindah, dan apakah kesannya?</b> Faktor tolak dan tarikan, migrasi paksa dan sukarela, serta kiriman wang, buruh dan idea yang dihantar ke sana ke mari oleh migrasi.</p>
      <p>Rajah ialah dunia sebagai relief: jubin setiap negara dinaikkan mengikut ketumpatan penduduknya (pada skala logaritma), ${blue('blue')}; India dan China ${red('red')}. Pendatang berjalan di lengkung ${red('red')} dari Mexico ke Amerika Syarikat, koridor migrasi terbesar di dunia: hampir ${M.CORRIDOR.n} juta orang kelahiran Mexico tinggal di AS (IOM).</p>
      <table class="data">
        <tr><th>topik</th><th></th></tr>
        <tr><td>2.1</td><td>Taburan penduduk</td></tr>
        <tr><td>2.2</td><td>Kesan taburan penduduk</td></tr>
        <tr><td>2.3</td><td>Komposisi penduduk</td></tr>
        <tr><td>2.4</td><td>Dinamik penduduk</td></tr>
        <tr><td>2.5</td><td>Model transisi demografi</td></tr>
        <tr><td>2.6</td><td>Teori Malthus</td></tr>
        <tr><td>2.7</td><td>Dasar penduduk</td></tr>
        <tr><td>2.8</td><td>Wanita dan perubahan demografi</td></tr>
        <tr><td>2.9</td><td>Populasi yang menua</td></tr>
        <tr><td>2.10</td><td>Punca migrasi</td></tr>
        <tr><td>2.11</td><td>Migrasi paksa dan sukarela</td></tr>
        <tr><td>2.12</td><td>Kesan migrasi</td></tr>
      </table>
      <p>Unit 2 membentuk kira-kira 12–17% daripada peperiksaan AP.</p>
`,
    cam: { target: [ST.cover + 0.5, 0, 1.4], az: 0, el: 50, dist: 88 }, lit: 'giants', look: {}, scene: 'cover',
    fig: "Penduduk dunia sebagai relief",
  },
  {
    kicker: '2.1', title: "Taburan penduduk", sub: "di mana orang tinggal, dan tiga cara mengukur kesesakan",
    body: `
      <p class="lede">Orang berkelompok di tempat tanah, air dan iklim dapat menyara mereka, dan di tempat sejarah, pekerjaan dan kerajaan menarik mereka. Negara yang sama boleh kelihatan lengang atau sesak bergantung pada ketumpatan yang anda ukur.</p>
      <p><b>Faktor fizikal.</b> Iklim (terlalu sejuk, terlalu kering atau terlalu basah), bentuk muka bumi (gunung tinggi, cerun curam) dan air menentukan di mana pertanian dapat dijalankan selama beribu-ribu tahun. Kebanyakan orang tinggal di dataran rendah yang subur dan lembah sungai di latitud sederhana dan berhampiran pantai: timur China, dataran Gangga, Jawa, Eropah, Nil. Gurun, kawasan kutub, gunung tinggi dan hutan tropika tebal jarang didiami.</p>
      <p><b>Faktor manusia.</b> Kuasa ekonomi (pekerjaan, pelabuhan, industri), politik (ibu negara, sempadan, penempatan semula oleh kerajaan) dan sejarah (teras pertanian lama, bandar pelabuhan penjajah) memusatkan lagi penduduk. Hari ini lebih separuh penduduk dunia tinggal di bandar.</p>
      <p><b>Tiga ketumpatan.</b> <b>Ketumpatan aritmetik</b> ialah bilangan orang bagi setiap unit jumlah keluasan tanah: Bangladesh mempunyai ${n(M.DENS.Bangladesh)} orang setiap km², Kanada ${n(M.DENS.Canada)} (${M.YEAR}, PBB). Ia mudah dikira tetapi menyembunyikan di mana orang sebenarnya berada. <b>Ketumpatan fisiologi</b> ialah bilangan orang bagi setiap unit tanah <i>boleh tani</i>: angka yang tinggi bermakna tekanan besar pada tanah yang boleh menanam makanan. <b>Ketumpatan pertanian</b> ialah bilangan <i>petani</i> bagi setiap unit tanah boleh tani: angka yang tinggi biasanya bermakna ladang kecil dan sedikit jentera, lalu menunjukkan ekonomi yang kurang maju; negara kaya mempunyai sedikit petani di atas tanah yang luas.</p>
      <table class="data">
        <tr><th>Mesir, ${M.YEAR}</th><th>setiap km²</th><th>daripada</th></tr>
        ${M.DENSITY.map(d => `<tr><td>${d.name.toLowerCase()}</td><td>${n(d.v)}</td><td>${d.of}</td></tr>`).join('')}
      </table>
      <p>(UN WPP; FAO; ILO. Tanah Mesir kira-kira ${n(Math.round(M.EGYPT.land / 1000) * 1000)} km², dan ${M.EGYPT.arable.toFixed(1)}% daripadanya boleh tani; kira-kira ${f1(M.EGYPT.farmers / 1e6)} juta orang bekerja dalam pertanian.)</p>
      <p>Ketumpatan aritmetik Mesir kelihatan sederhana. Tetapi hampir semua ${f1(M.EGYPT.pop / 1e6)} juta rakyatnya tinggal di jalur lembah dan delta Nil, kira-kira ${M.NILE_SHARE}% daripada mereka mengikut anggaran lazim, maka ketumpatan fisiologinya ialah ${Math.round(D.phys / D.arith)} kali ketumpatan aritmetiknya. Di mana ketumpatan fisiologi tinggi, sesebuah negara mungkin mengimport makanan atau mengusahakan ladang yang sama dengan lebih intensif.</p>
      <p>Rajah: jubin Mesir, dengan lembah dan delta ${red('red')} dan penduduknya berdiri di atasnya; tiga ketumpatan sebagai bar pada satu skala: aritmetik (kertas), pertanian (${blue('blue')}) dan fisiologi (${red('red')}).</p>
`,
    cam: { target: [ST.dist - 0.4, 1.4, 0.6], az: 0, el: 30, dist: 48 }, lit: 'phys', look: {}, scene: 'dist',
    fig: "Tiga ketumpatan Mesir",
  },
  {
    kicker: '2.2', title: "Kesan taburan penduduk", sub: "daya tampung dan tekanan ke atas perkhidmatan",
    body: `
      <p class="lede">Di mana orang berada, dan berapa ramai, membentuk kehidupan politik, ekonomi dan sosial. Sesuatu tempat hanya dapat menampung bilangan orang tertentu pada tahap teknologi dan kekayaan tertentu sebelum tanah, air dan perkhidmatannya tertekan.</p>
      <p><b>Daya tampung</b> ialah bilangan orang yang dapat disokong oleh sesuatu kawasan tanpa merosakkannya. Ia tidak tetap: pengairan, baja, perdagangan dan infrastruktur baharu menaikkannya, dan hakisan tanah, kemarau serta susutnya akuifer merendahkannya. Apabila penduduk melebihi daya tampung, hasilnya ialah <b>lebih penduduk</b> berbanding sumber, bukan sekadar bilangan yang besar: penternak di Sahel boleh melebihinya pada beberapa orang setiap km², sedangkan Belanda, dengan ratusan setiap km², tidak, kerana ia berdagang untuk mendapatkan apa yang diperlukan.</p>
      <p><b>Politik.</b> Wilayah padat memenangi lebih banyak kerusi dalam badan perundangan yang dipilih mengikut penduduk; kawasan sempadan yang jarang penduduk sukar ditadbir dan dipertahankan, dan sesetengah negara memindahkan penduduk ke sana (program transmigrasi Indonesia memindahkan berjuta-juta orang dari Jawa yang sesak ke pulau-pulau luar). <b>Ekonomi.</b> Tempat padat membekalkan pekerja dan pasaran; tempat jarang berjuang menarik pelaburan. <b>Sosial.</b> Bandar yang berkembang pesat seperti Lagos dan Dhaka bergelut membina perumahan, sekolah, klinik, pengangkutan dan air dengan cukup pantas, dan penempatan tidak formal mengisi ruang itu. Di tempat yang kian lengang, sebaliknya: kampung Jepun yang kurang kanak-kanak menutup sekolah, dan klinik serta kedai menyusul.</p>
      <p>Rajah ialah sebuah bandar model (andaian), berkembang ${100 * M.TOWN.r}% setahun daripada ${M.TOWN.p0} ribu orang. Setiap perkhidmatannya mempunyai kapasiti tetap (${blue('blue')}); permintaan melepasinya satu demi satu:</p>
      <table class="data">
        <tr><th>perkhidmatan</th><th>ruang untuk</th><th>penuh selepas</th></tr>
        ${M.TOWN.services.map((s, i) => `<tr><td>${s.name.toLowerCase()}</td><td>${s.cap} ribu</td><td>${f1(TOWN_OVER[i][1])} tahun</td></tr>`).join('')}
      </table>
      <p>Pada ${100 * M.TOWN.r}% setahun, sebuah bandar berganda dalam kira-kira ${Math.round(M.double70(100 * M.TOWN.r))} tahun, maka perkhidmatan yang dibina untuk hari ini penuh dalam satu generasi melainkan ia turut berkembang. ${red('red')} dalam setiap tolok ialah permintaan yang tidak dapat dipenuhi kapasiti itu: bilik darjah sesak, senarai menunggu, catuan air.</p>
`,
    cam: { target: [ST.cap - 1.0, 2.0, 1.0], az: 0, el: 16, dist: 54 }, lit: 'townpop', look: {}, scene: 'cap',
    fig: "Sebuah bandar melebihi perkhidmatannya",
  },
  {
    kicker: '2.3', title: "Komposisi penduduk", sub: "piramid, nisbah jantina dan kebergantungan",
    body: `
      <p class="lede">Piramid penduduk menunjukkan struktur umur dan jantina sesuatu populasi: satu bar bagi setiap kumpulan umur lima tahun, lelaki di kiri dan wanita di kanan. Bentuknya merakamkan kelahiran, kematian dan migrasi lalu, dan meramalkan masa depan.</p>
      <p>Piramid <b>mengembang</b>, lebar di tapak, dimiliki populasi yang berkembang pesat dengan kadar kelahiran tinggi: di Niger ${Math.round(C.Niger.youngShare)}% penduduk berumur bawah 15 tahun. Piramid <b>pegun</b> (atau hampir pegun) mempunyai kumpulan yang hampir sama hingga ke usia tua: Amerika Syarikat. Piramid <b>menguncup</b> lebih sempit di tapak berbanding di tengah, tanda populasi dengan sedikit kelahiran yang akan mengecil tanpa imigresen: Jepun.</p>
      <p>Kohort kelihatan sebagai benjolan. <b>Ledakan bayi</b> AS (lahir 1946–1964) ialah kumpulan lebar berumur kira-kira 60–77 pada ${M.YEAR}, dan anak mereka membentuk benjolan kedua pada usia 30-an. Dua benjolan Jepun ialah ledakan selepas perangnya sendiri (usia 70-an) dan anak generasi itu (sekitar 50). Peperangan, kebuluran dan dasar meninggalkan takuk.</p>
      <p><b>Nisbah jantina</b> ialah bilangan lelaki bagi setiap 100 wanita. Kira-kira 105 bayi lelaki dilahirkan bagi setiap 100 bayi perempuan, tetapi wanita hidup lebih lama, maka kumpulan lebih tua condong kepada wanita (Jepun mempunyai ${n(M.PYR.Japan.female[17])} ribu wanita berumur 85+ dan ${n(M.PYR.Japan.male[17])} ribu lelaki). Pengguguran memilih jantina mencondongkan nisbah semasa lahir (China, India), dan migrasi buruh lelaki mencondongkannya di destinasi (lihat 2.12).</p>
      <p><b>Nisbah kebergantungan</b> membandingkan orang yang biasanya terlalu muda atau terlalu tua untuk bekerja (0–14 dan 65+) dengan mereka yang berumur bekerja (15–64), bagi setiap 100: (muda + tua) ÷ umur bekerja × 100.</p>
      <table class="data">
        <tr><th>${M.YEAR}</th><th>bawah 15</th><th>kebergantungan belia</th><th>kebergantungan warga emas</th><th>jumlah</th><th>nisbah jantina</th></tr>
        ${M.PYRS.map(p => `<tr><td>${p.name}</td><td>${Math.round(C[p.c].youngShare)}%</td><td>${Math.round(C[p.c].ydr)}</td><td>${Math.round(C[p.c].odr)}</td><td>${Math.round(C[p.c].dr)}</td><td>${Math.round(C[p.c].sexRatio)}</td></tr>`).join('')}
      </table>
      <p>(UN WPP 2024.) Tanggungan Niger hampir semuanya kanak-kanak; tanggungan Jepun kebanyakannya warga tua; kedua-duanya mempunyai nisbah yang tinggi. Populasi muda mempunyai <b>momentum penduduk</b>: walaupun kesuburan jatuh ke paras penggantian esok, kohort mudanya yang besar akan mengekalkan bilangan kelahiran yang tinggi selama beberapa dekad apabila mereka menjadi ibu bapa.</p>
      <p>Rajah: bar setiap negara ialah bahagian daripada populasinya sendiri, ${red('red')} bawah 15 dan ${blue('blue')} 65 ke atas; kursor menaiki satu kumpulan pada satu masa.</p>
`,
    cam: { target: [ST.comp + 0.4, 2.3, 0], az: 0, el: 6, dist: 58 }, lit: 'niger', look: {}, scene: 'comp',
    fig: "Tiga piramid penduduk",
  },
  {
    kicker: '2.4', title: "Dinamik penduduk", sub: "kadar kelahiran, kadar kematian, pertumbuhan dan penggandaan",
    body: `
      <p class="lede">Sesuatu populasi berubah melalui kelahiran, kematian dan migrasi. Ahli demografi mengukur setiap satu sebagai kadar, supaya negara yang berlainan saiz dapat dibandingkan.</p>
      <p><b>Kadar kelahiran kasar</b> (CBR) ialah bilangan kelahiran bagi setiap 1,000 orang setahun; <b>kadar kematian kasar</b> (CDR) ialah bilangan kematian bagi setiap 1,000 setahun. Perbezaan keduanya, dibahagi 10, ialah <b>kadar pertambahan semula jadi</b> (RNI), dalam peratus: semula jadi kerana ia tidak mengambil kira migrasi. RNI = (CBR − CDR) ÷ 10. Pada RNI yang stabil, populasi berganda dalam kira-kira 70 ÷ RNI tahun (<b>petua 70</b>).</p>
      <p><b>Kadar kesuburan total</b> (TFR) ialah purata bilangan anak yang akan dilahirkan seorang wanita sepanjang hayatnya pada kadar semasa; kira-kira 2.1 ialah <b>paras penggantian</b> apabila sedikit kanak-kanak meninggal. <b>Kadar kematian bayi</b> (IMR) ialah kematian bayi di bawah satu tahun bagi setiap 1,000 kelahiran hidup, ukuran sensitif bagi penjagaan kesihatan, pemakanan dan sanitasi. CDR yang rendah boleh menyembunyikan kematian bayi yang tinggi dalam populasi muda, dan CDR yang tinggi dalam populasi tua yang sihat (CDR Jepun melebihi Niger).</p>
      <table class="data">
        <tr><th>${M.YEAR}</th><th>CBR</th><th>CDR</th><th>RNI</th><th>berganda dalam</th><th>TFR</th><th>IMR</th></tr>
        ${M.FEATURE.map(c => `<tr><td>${nm(c)}</td><td>${f1(M.CBR[c])}</td><td>${f1(M.CDR[c])}</td><td>${f2(M.RNI[c])}%</td><td>${dbl(c)}</td><td>${f2(M.TFR[c])}</td><td>${f1(M.IMR[c])}</td></tr>`).join('')}
        <tr><td>dunia</td><td>${M.WORLD_RATES.cbr}</td><td>${M.WORLD_RATES.cdr}</td><td>${f2(M.rni(M.WORLD_RATES.cbr, M.WORLD_RATES.cdr))}%</td><td>${Math.round(M.double70(M.rni(M.WORLD_RATES.cbr, M.WORLD_RATES.cdr)))} tahun</td><td>${M.WORLD_RATES.tfr}</td><td>${M.WORLD_RATES.imr}</td></tr>
      </table>
      <p>(UN WPP 2024; kematian bayi UN IGME. RNI daripada kadar yang tidak dibundarkan.) <b>Jangka hayat</b> semasa lahir, purata tahun yang akan dilalui seorang bayi baru lahir pada kadar kematian semasa, melengkapkan gambaran.</p>
      <p>Peta menunjukkan coraknya: pertambahan semula jadi tertinggi di Afrika sub-Sahara dan sebahagian Asia Selatan dan Asia Barat; kebanyakan Eropah, Jepun, Korea Selatan dan kini China mengalami <b>penyusutan semula jadi</b>, iaitu lebih banyak kematian daripada kelahiran. Sesebuah negara masih boleh berkembang dengan penyusutan semula jadi jika pendatang tiba; AS dan Kanada berkembang sebahagian besarnya melalui imigresen.</p>
      <p>Rajah: ${red('red')} pertambahan semula jadi dan ${blue('blue')} penyusutan semula jadi, jubin setiap negara dinaikkan mengikut kadarnya; lima negara naik bergilir-gilir.</p>
`,
    cam: MAP(ST.dyn), lit: 'increase', look: {}, scene: 'dyn',
    fig: "Pertambahan semula jadi, negara demi negara",
  },
  {
    kicker: '2.5', title: "Model transisi demografi", sub: "kematian turun dahulu, kelahiran menyusul",
    body: `
      <p class="lede">Model transisi demografi (DTM) menghuraikan bagaimana kadar kelahiran dan kematian sesebuah negara, dan dengan itu pertumbuhannya, berubah apabila ia mengindustri dan menjadi bandar. Ia dibina daripada sejarah Eropah dan Amerika Utara.</p>
      <table class="data">
        <tr><th>peringkat</th><th>kadar kelahiran</th><th>kadar kematian</th><th>pertumbuhan</th><th>sebab</th></tr>
        <tr><td>1 · ${M.STAGES[0].name.toLowerCase()}</td><td>tinggi</td><td>tinggi, turun naik</td><td>perlahan</td><td>kebuluran, penyakit; tiada negara hari ini</td></tr>
        <tr><td>2 · ${M.STAGES[1].name.toLowerCase()}</td><td>tinggi</td><td>turun pantas</td><td>pesat</td><td>bekalan makanan, air bersih, sanitasi, vaksin</td></tr>
        <tr><td>3 · ${M.STAGES[2].name.toLowerCase()}</td><td>turun</td><td>rendah</td><td>menurun</td><td>bandar, persekolahan, wanita bekerja, kontrasepsi; anak lebih mahal daripada pendapatannya</td></tr>
        <tr><td>4 · ${M.STAGES[3].name.toLowerCase()}</td><td>rendah</td><td>rendah</td><td>hampir sifar</td><td>keluarga kecil secara pilihan</td></tr>
        <tr><td>5 · ${M.STAGES[4].name.toLowerCase()}</td><td>sangat rendah</td><td>meningkat</td><td>negatif</td><td>populasi yang menua: kematian melebihi kelahiran</td></tr>
      </table>
      <p>Negara sebenar, mengikut kadar ${M.YEAR} mereka: ${M.DTM_REAL.map(q => `${nm(q.c)} (CBR ${f1(M.CBR[q.c])}, CDR ${f1(M.CDR[q.c])})`).join('; ')}. Niger berada di akhir peringkat 2 atau awal peringkat 3, India di peringkat 3, AS di peringkat 4, Jepun di peringkat 5.</p>
      <p><b>Had model.</b> Ia menganggap setiap negara akan mengikuti jalan Eropah, didorong oleh perindustrian, tetapi kadar kematian banyak negara turun dalam beberapa dekad melalui ubat-ubatan yang diimport dan bukan pertumbuhan ekonomi, dan sesetengahnya terhenti di peringkat 2 atau 3. Ia mengabaikan migrasi. Dasar kerajaan boleh mempercepatkannya (China), dan budaya serta agama boleh memperlahankannya. Peringkat 5 ditambah kemudian dan masih diperdebatkan. Ia tidak meramalkan titik akhir dan tidak menyatakan berapa lama sesuatu peringkat berlangsung.</p>
      <p><b>Transisi epidemiologi</b> (Abdel Omran, 1971) ialah pasangannya: punca kematian berubah melalui peringkat-peringkat itu. Peringkat 1, wabak dan kebuluran (Maut Hitam); peringkat 2, pandemik surut (kolera berkurangan dengan air bersih); peringkat 3, penyakit degeneratif dan buatan manusia (penyakit jantung, kanser); peringkat 4, penyakit degeneratif tertangguh (perubatan menolaknya ke usia lebih tua); dan kemungkinan peringkat 5, kemunculan semula penyakit berjangkit dan parasit (rintangan antibiotik, HIV/AIDS, COVID-19).</p>
      <p>Rajah ialah sebuah negara model (lengkung andaian): kadar kelahiran dakwat dan kadar kematian gelap, pertambahan semula jadi ${red('red')} di antara keduanya, dan penduduk ${blue('blue')} bertambah melalui peringkat 2 dan 3, mendatar pada 4 dan menurun pada 5. Empat negara sebenar berdiri pada peringkat masing-masing, kadar kelahiran di atas kadar kematian.</p>
`,
    cam: { target: [ST.dtm, -0.2, 0], az: 0, el: 4, dist: 44 }, lit: 'gap', look: {}, scene: 'dtm',
    fig: "Transisi demografi",
  },
  {
    kicker: '2.6', title: "Teori Malthus", sub: "adakah manusia akan mengatasi bekalan makanan?",
    body: `
      <p class="lede">Pada ${M.MALTHUS.essay} ahli ekonomi Inggeris Thomas Malthus berhujah dalam <i>An Essay on the Principle of Population</i> bahawa populasi, jika tidak dikekang, bertambah secara geometri manakala makanan hanya bertambah secara aritmetik, maka manusia sentiasa menekan bekalan makanannya.</p>
      <p>Populasi boleh berganda setiap ${M.MALTHUS.period} tahun: 1, 2, 4, 8, 16. Makanan, paling baik, menambah jumlah yang sama setiap tempoh: 1, 2, 3, 4, 5. Selepas ${M.MALTHUS.n} tempoh, ${M.mPop(M.MALTHUS.n)} kali ganda orang akan berkongsi ${M.mFood(M.MALTHUS.n)} kali ganda makanan. Populasi akan ditahan oleh <b>kekangan positif</b> yang menaikkan kematian (kebuluran, penyakit, perang) atau <b>kekangan pencegahan</b> yang menurunkan kelahiran (“pengekangan moral” Malthus: berkahwin lewat dan berpantang).</p>
      <p><b>Neo-Malthusian</b> menghidupkan semula hujah ini pada abad kedua puluh, dengan menambah kehabisan sumber dan alam sekitar: <i>The Population Bomb</i> (1968) oleh Paul Ehrlich meramalkan kebuluran besar-besaran pada 1970-an, dan <i>The Limits to Growth</i> (1972) oleh Kelab Rom memodelkan keruntuhan akibat penggunaan sumber.</p>
      <p><b>Pengkritik.</b> Ahli ekonomi Denmark Ester Boserup (1965) berhujah sebaliknya: tekanan penduduk mendorong petani mengintensifkan, dengan alat baharu, pengairan dan lebih banyak tuaian setahun, maka pertumbuhan boleh meningkatkan pengeluaran makanan. Julian Simon menggelar kepintaran manusia “sumber muktamad”. Pengkritik Marxis berhujah bahawa kelaparan disebabkan oleh kemiskinan dan pengagihan tidak sama rata, bukan bilangan orang. Dan Malthus tidak dapat meramalkan revolusi pertanian, perdagangan dan kontrasepsi yang memecahkan nisbahnya.</p>
      <table class="data">
        <tr><th>dunia</th><th>${M.REAL.from}</th><th>${M.REAL.to}</th><th>indeks (${M.REAL.from} = 100)</th></tr>
        <tr><td>penduduk (bilion)</td><td>${f2(M.POP_W[0][1])}</td><td>${f2(val(M.POP_W, M.REAL.to))}</td><td>${Math.round(M.popIdx(M.REAL.to))}</td></tr>
        <tr><td>pengeluaran bijirin (juta t)</td><td>${n(M.CEREAL[0][1])}</td><td>${n(val(M.CEREAL, M.REAL.to))}</td><td>${Math.round(M.cerIdx(M.REAL.to))}</td></tr>
        <tr><td>bijirin seorang (kg)</td><td>${Math.round(1000 * M.perHead(M.REAL.from))}</td><td>${Math.round(1000 * M.perHead(M.REAL.to))}</td><td>${Math.round(100 * M.perHead(M.REAL.to) / M.perHead(M.REAL.from))}</td></tr>
      </table>
      <p>(UN WPP; FAO.) Sejak 1961 makanan bertambah lebih pantas daripada manusia, terutamanya berkat benih, baja dan pengairan Revolusi Hijau. Kelaparan berterusan, tetapi kebanyakannya di tempat kemiskinan, konflik dan pengagihan yang buruk menghalang makanan sampai kepada orang, yang menyokong pengkritik. Neo-Malthusian menjawab bahawa kejayaan itu bergantung pada bahan api fosil, akuifer yang surut dan tanah yang mungkin tidak bertahan.</p>
      <p>Rajah: di sebelah kiri, model Malthus, ${red('red')} orang dan ${blue('blue')} makanan, jurang berlorek ialah orang yang akan disingkirkan oleh kekangannya; di sebelah kanan, apa yang sebenarnya berlaku.</p>
`,
    cam: { target: [ST.malthus - 0.3, 2.5, 0], az: 0, el: 6, dist: 54 }, lit: 'model', look: {}, scene: 'malthus',
    fig: "Malthus dan apa yang berlaku",
  },
  {
    kicker: '2.7', title: "Dasar penduduk", sub: "kerajaan cuba mengemudi kelahiran dan kemasukan",
    body: `
      <p class="lede">Kerajaan cuba mengubah bilangan anak yang dimiliki rakyat mereka, dan siapa yang boleh memasuki negara. Hasilnya sering lebih kecil, lebih perlahan atau berbeza daripada yang dirancang.</p>
      <p>Dasar <b>antinatalis</b> cuba menurunkan kadar kelahiran: program perancang keluarga, akses kepada kontrasepsi, kempen pendidikan, dan secara melampau, paksaan. Dasar <b>pronatalis</b> cuba menaikkannya: wang tunai bagi setiap anak, cuti ibu bapa bergaji, penjagaan kanak-kanak, rebat cukai, perumahan, dan kadangkala sekatan terhadap kontrasepsi dan pengguguran. Dasar <b>imigresen</b> menentukan siapa boleh masuk dan menetap: kuota mengikut asal, mata untuk kemahiran, penyatuan semula keluarga, program pekerja tetamu dan penempatan semula pelarian.</p>
      <table class="data">
        <tr><th></th><th>tahun</th><th>dasar</th></tr>
        ${M.POLICIES.map(p => `<tr><td>${nm(p.c)}</td><td>${p.y}</td><td>${p.kind === 'anti' ? 'antinatalist' : p.kind === 'pro' ? 'pronatalist' : 'immigration'}: ${p.what}</td></tr>`).join('')}
      </table>
      <p><b>Dasar satu anak China</b> (${M.CHINA.one}–2015) mengehadkan kebanyakan pasangan bandar kepada seorang anak, dikuatkuasakan dengan denda, tekanan serta pengguguran dan pemandulan paksa; keluarga luar bandar sering dibenarkan anak kedua jika anak pertama perempuan. Tetapi kesuburan China sudah turun daripada ${f2(val(M.CHINA_TFR, 1970))} anak bagi setiap wanita pada 1970 kepada ${f2(val(M.CHINA_TFR, 1980))} pada 1980, di bawah kempen terdahulu “lewat, jarak lebih panjang, lebih sedikit”. Akibatnya termasuk nisbah jantina yang condong kepada lelaki (daripada pengguguran memilih jantina), populasi yang menua dengan pantas dan keluarga “4-2-1” (empat datuk nenek, dua ibu bapa, seorang anak). Had dinaikkan kepada dua anak pada ${M.CHINA.two} dan tiga pada ${M.CHINA.three}; kesuburan terus turun, kepada ${f2(val(M.CHINA_TFR, M.YEAR))} pada ${M.YEAR} (UN WPP).</p>
      <p><b>Dasar pronatalis</b> kebanyakannya hanya menaikkan kesuburan sedikit: Korea Selatan membelanjakan banyak sejak 2006, dan TFR-nya ialah ${M.TFR['South Korea']} pada ${M.YEAR}, yang terendah di dunia. Larangan pengguguran di Romania pada 1966 menggandakan kelahiran selama setahun, kemudian ramai wanita beralih kepada pengguguran haram dan kematian ibu meningkat. Dasar keluarga Perancis yang lama dikreditkan kerana mengekalkan kesuburannya antara yang tertinggi di Eropah.</p>
      <p>Rajah: pin peta naik pada tahunnya, ${red('red')} antinatalis, ${blue('blue')} pronatalis, undang-undang imigresen gelap; China dinaikkan pada tahun-tahun satu anak; di belakangnya, kadar kesuburan total China, 1950–${M.YEAR}.</p>
`,
    cam: { target: [ST.policy, 1.4, -3.2], az: 0, el: 46, dist: 98 }, lit: 'chinatfr', look: {}, scene: 'policy',
    fig: "Dasar penduduk",
  },
  {
    kicker: '2.8', title: "Wanita dan perubahan demografi", sub: "persekolahan, pekerjaan dan keluarga lebih kecil",
    body: `
      <p class="lede">Apabila wanita memperoleh akses kepada pendidikan, pekerjaan bergaji dan penjagaan kesihatan, dan apabila kedudukan undang-undang dan sosial mereka meningkat, mereka cenderung berkahwin lebih lewat dan mempunyai lebih sedikit anak. Perubahan peranan wanita ialah salah satu daya terkuat di sebalik kejatuhan kesuburan.</p>
      <p><b>Pendidikan.</b> Anak perempuan yang kekal bersekolah berkahwin dan mempunyai anak lebih lewat, lebih tahu tentang kontrasepsi dan kesihatan kanak-kanak, dan boleh mendapat pendapatan lebih tinggi, yang menaikkan kos masa yang dihabiskan jauh dari kerja. <b>Pekerjaan.</b> Pekerjaan bergaji di luar rumah memberi wanita pendapatan dan sebab untuk melewatkan dan mengehadkan kelahiran. <b>Kesihatan dan kontrasepsi.</b> Kematian bayi yang lebih rendah bermakna ibu bapa memerlukan lebih sedikit kelahiran untuk membesarkan anak yang diingini; akses kepada perancang keluarga membolehkan wanita memilih. <b>Hak.</b> Undang-undang mengenai umur perkahwinan, harta dan pusaka turut mengubah pilihan wanita.</p>
      <p>Merentasi ${M.SCATTER.length} negara, semakin banyak tahun persekolahan wanita berumur 25 tahun ke atas, semakin sedikit anak yang dimiliki wanita: korelasinya ialah r = ${f2(M.CORR)} (UNDP; UN WPP, ${M.YEAR}).</p>
      <table class="data">
        <tr><th></th><th>${M.PATHS.Bangladesh[0][0]}</th><th>${M.YEAR}</th></tr>
        ${Object.entries(M.PATHS).map(([c, P]) => `<tr><td>${c}: persekolahan wanita (tahun)</td><td>${P[0][1]}</td><td>${P[P.length - 1][1]}</td></tr><tr><td>${c}: anak bagi setiap wanita</td><td>${P[0][2]}</td><td>${P[P.length - 1][2]}</td></tr>`).join('')}
      </table>
      <p><b>Bangladesh</b>, yang masih kebanyakannya luar bandar dan miskin pada 1990, mengurangkan kesuburannya separuh melalui persekolahan anak perempuan (termasuk elaun untuk anak perempuan di sekolah menengah), pekerja kesihatan komuniti yang membawa kontrasepsi ke kampung, dan pekerjaan wanita dalam industri garmen. <b>Iran</b> menggalakkan pendidikan wanita dan program perancang keluarga negara, dan kesuburannya turun lebih pantas daripada hampir semua negara. Di India, negeri <b>Kerala</b>, yang lama jauh mendahului negara lain dalam celik huruf wanita, mencapai kesuburan paras penggantian beberapa dekad sebelum India secara keseluruhan.</p>
      <p>Korelasi bukan bukti sebab: negara yang lebih kaya dan lebih bandar mempunyai lebih banyak persekolahan dan lebih sedikit kelahiran, dan kematian kanak-kanak yang lebih rendah membantu kedua-duanya. Tetapi mempersekolahkan wanita ialah salah satu daripada sedikit dasar yang dikaitkan dengan kesuburan lebih rendah di mana-mana, tanpa paksaan.</p>
      <p>Rajah: setiap negara sebagai titik gelap; ${red('red')} perjalanan Bangladesh dan ${blue('blue')} perjalanan Iran, ${M.WOMEN.from}–${M.YEAR}, bergerak ke bawah dan ke kanan.</p>
`,
    cam: { target: [ST.women - 0.4, 0.1, 0], az: 0, el: 4, dist: 36 }, lit: 'bangladesh', look: {}, scene: 'women',
    fig: "Persekolahan wanita dan kesuburan",
  },
  {
    kicker: '2.9', title: "Populasi yang menua", sub: "semakin sedikit pekerja bagi setiap warga emas",
    body: `
      <p class="lede">Apabila kadar kelahiran kekal rendah dan orang hidup lebih lama, populasi menua: bahagian warga emas meningkat dan bahagian pekerja menurun. Penuaan mengubah apa yang dibelanjakan negara, siapa yang melakukan kerjanya, dan bagaimana ia membiayai pencen.</p>
      <table class="data">
        <tr><th>berumur 65 tahun ke atas</th><th>1950</th><th>${M.YEAR}</th></tr>
        ${M.AGING.map(c => `<tr><td>${nm(c)}</td><td>${f1(val(M.OLD[c], 1950))}%</td><td>${f1(val(M.OLD[c], M.YEAR))}%</td></tr>`).join('')}
      </table>
      <p>(UN WPP 2024.) Di Jepun, pada 1950 terdapat ${f1(val(M.WORKERS.Japan, 1950))} orang berumur 15–64 bagi setiap orang berumur 65 tahun ke atas; pada ${M.YEAR} terdapat ${f1(val(M.WORKERS.Japan, M.YEAR))}. Nigeria, yang muda dan berkembang pesat, hampir tidak berubah.</p>
      <p><b>Kesan.</b> <b>Nisbah kebergantungan warga emas</b> yang meningkat bermakna lebih sedikit pembayar cukai bagi setiap pesara, maka kerajaan menaikkan cukai atau umur bersara, atau memotong faedah. Penjagaan kesihatan dan penjagaan jangka panjang bertambah; sekolah ditutup dan kekurangan buruh muncul. Populasi yang lebih tua mungkin mengundi untuk keutamaan yang berbeza. Kawasan luar bandar, yang ditinggalkan golongan muda, menua paling pantas: Jepun mempunyai berjuta-juta rumah kosong (<i>akiya</i>), dan sesetengah kampung Itali menjual rumah dengan harga simbolik satu euro untuk menarik penduduk.</p>
      <p><b>Tindak balas.</b> <b>Imigresen</b> orang berumur bekerja (Kanada dan Jerman menerima ramai; Jepun perlahan-lahan membuka program untuk pekerja asing); dasar <b>pronatalis</b> (2.7); mengekalkan warga emas bekerja lebih lama; dan <b>automasi</b>, seperti robot Jepun di kilang dan dalam penjagaan warga tua. Kerana wanita hidup lebih lama daripada lelaki, usia paling tua kebanyakannya wanita, dan penjagaan mereka kebanyakannya jatuh kepada wanita.</p>
      <p>Rajah: bahagian berumur 65 tahun ke atas, ${red('red')} Jepun, ${blue('blue')} Itali, gelap Amerika Syarikat, dakwat China dan pucat Nigeria; dan orang berumur bekerja di Jepun yang menyokong setiap ${red('red')} warga emas, tahun demi tahun.</p>
`,
    cam: { target: [ST.aging - 1.4, 0.9, 0], az: 0, el: 8, dist: 54 }, lit: 'old0', look: {}, scene: 'aging',
    fig: "Populasi yang menua",
  },
  {
    kicker: '2.10', title: "Punca migrasi", sub: "tolak, tarik, jarak dan apa yang ada di antaranya",
    body: `
      <p class="lede">Migrasi ialah perpindahan tetap atau jangka panjang ke tempat baharu. Orang berpindah kerana keadaan yang menolak mereka keluar dari satu tempat dan menarik mereka ke tempat lain, ditimbang dengan halangan di antaranya.</p>
      <p><b>Faktor tolak dan tarikan</b> ialah ekonomi (pekerjaan, gaji, tanah), sosial (pendidikan, keluarga, diskriminasi), politik (perang, penganiayaan, kebebasan), alam sekitar (kemarau, banjir, iklim, iklim yang menyenangkan) dan budaya (agama, bahasa). Faktor yang sama boleh menolak dari satu tempat dan menarik ke tempat lain: gaji rendah menolak, gaji tinggi menarik. Faktor ekonomi mendorong kebanyakan migrasi sukarela.</p>
      <p><b>Halangan penghalang</b> ialah sekatan antara asal dan destinasi: jarak dan kosnya, gunung dan laut, sempadan dan undang-undang imigresen, bahasa. <b>Peluang penghalang</b> ialah peluang yang ditemui di tengah jalan, seperti pekerjaan di bandar sebelum destinasi, yang menghentikan perpindahan di situ (Everett Lee, 1966; Samuel Stouffer, 1940). <b>Pereputan jarak</b>: semakin jauh sesuatu tempat, semakin sedikit pendatang yang sampai.</p>
      <p><b>Hukum migrasi Ravenstein</b> (E. G. Ravenstein, 1885 dan 1889), daripada data banci Britain, masih menghuraikan banyak migrasi:</p>
      <table class="data">${M.RAVENSTEIN.map((r, i) => `<tr><td>${i + 1}</td><td>${r}</td></tr>`).join('')}</table>
      <p>(Wanita yang berhijrah kebanyakannya dalam negara dan lelaki ke luar negara adalah keadaan Britain Ravenstein; hari ini wanita kira-kira separuh daripada pendatang antarabangsa.)</p>
      <p><b>Transisi mobiliti Zelinsky</b> (Wilbur Zelinsky, 1971) mengaitkan jenis migrasi dengan peringkat transisi demografi:</p>
      <table class="data">${M.ZELINSKY.map((z, i) => `<tr><td>peringkat ${i + 1}</td><td>${z}</td></tr>`).join('')}</table>
      <p>Rajah ialah sebuah wilayah model (andaian): ${red('red')} faktor tolak mendorong ${M.MOVERS.length} pendatang dari kampung; ${blue('blue')} faktor tarikan menarik mereka ke bandar. ${M.MOVE_COUNT[0]} berhenti di pekan pasar berdekatan, ${M.MOVE_COUNT[1]} di bandar wilayah, satu peluang penghalang, dan hanya ${M.MOVE_COUNT[2]} merentas banjaran, halangan penghalang, ke bandar besar: pereputan jarak, dan migrasi berperingkat.</p>
`,
    cam: { target: [ST.causes, 0.4, 0.6], az: 0, el: 42, dist: 56 }, lit: 'migrants', look: {}, scene: 'causes',
    fig: "Tolak, tarik dan banjaran di antaranya",
  },
  {
    kicker: '2.11', title: "Migrasi paksa dan sukarela", sub: "pelarian, IDP, dan pelbagai jenis perpindahan atas pilihan",
    body: `
      <p class="lede">Migrasi ialah <b>paksa</b> apabila orang dipaksa berpindah oleh keganasan, penganiayaan atau bencana, dan <b>sukarela</b> apabila mereka memilih untuk berpindah, biasanya demi peluang ekonomi. Kebanyakan perpindahan sebenar berada di antara keduanya: pilihan yang dibuat di bawah tekanan.</p>
      <p><b>Migrasi paksa.</b> <b>Pelarian</b> telah merentas sempadan antarabangsa kerana ketakutan yang berasas terhadap penganiayaan, perang atau keganasan (Konvensyen Pelarian 1951). <b>Pencari suaka</b> telah memohon perlindungan itu dan menunggu keputusan. <b>Orang yang dipindahkan dalam negeri</b> (IDP) telah melarikan diri dari rumah tetapi masih berada di dalam negara sendiri, maka tiada status undang-undang antarabangsa. Perdagangan hamba Atlantik, yang membawa kira-kira 12.5 juta orang Afrika ke benua Amerika, ialah migrasi paksa terbesar dalam sejarah. Menjelang ${M.DISPLACED.year} lebih daripada ${M.DISPLACED.total} juta orang telah dipindahkan secara paksa (UNHCR).</p>
      <table class="data">
        <tr><th>akhir ${M.DISPLACED.year}</th><th>juta</th></tr>
        <tr><td>pelarian dari</td><td>${M.REF_TOP.slice(0, 5).map(([c, v]) => `${nm(c)} ${v}`).join(' · ')}</td></tr>
        <tr><td>pelarian di</td><td>${M.HOST_TOP.slice(0, 5).map(([c, v]) => `${nm(c)} ${v}`).join(' · ')}</td></tr>
        <tr><td>IDP di</td><td>${M.IDP_TOP.slice(0, 5).map(([c, v]) => `${nm(c)} ${v}`).join(' · ')}</td></tr>
      </table>
      <p>(UNHCR. Pelarian di bawah mandat UNHCR; rakyat Venezuela di luar negara kebanyakannya dikira berasingan, sebagai orang lain yang memerlukan perlindungan.) Kebanyakan pelarian tinggal di negara <b>jiran</b>, sering yang miskin: rakyat Afghanistan di Iran dan Pakistan, rakyat Syria di Turki, rakyat Sudan Selatan di Uganda, rakyat Sudan di Chad.</p>
      <p><b>Migrasi sukarela</b> terdiri daripada pelbagai bentuk. Migrasi <b>dalaman</b> berlaku dalam sesebuah negara, terutamanya migrasi <b>luar bandar ke bandar</b> (ratusan juta pendatang luar bandar China ke bandar pantainya) dan perpindahan antara wilayah (Penghijrahan Besar kira-kira enam juta orang Afrika Amerika dari Selatan luar bandar ke bandar Utara dan Barat, 1910–1970). Migrasi <b>antarabangsa</b> merentas sempadan. <b>Migrasi berantai</b> mengikuti saudara-mara dan jiran yang pergi dahulu. <b>Migrasi berperingkat</b> berpindah secara berperingkat, kampung ke pekan ke bandar. <b>Pekerja tetamu</b> dijemput untuk tempoh tertentu (Program Bracero AS dengan Mexico, 1942–1964; perjanjian Jerman Barat dengan Turki, 1961). <b>Pendatang transnasional</b> tinggal di dua negara serentak, menghantar wang dan mengekalkan hubungan. <b>Transhumans</b> (penggembalaan bermusim) ialah pergerakan bermusim penternak bersama ternakan antara padang ragut.</p>
      <p>Rajah: ${red('red')} negara asal pelarian, ${blue('blue')} negara yang menjadi tuan rumah mereka, masing-masing dinaikkan mengikut bilangannya (negara dengan sekurang-kurangnya ${M.REF_MIN * 1000} ribu); laluan utama di antaranya; dan tiang gelap untuk orang yang dipindahkan dalam negeri.</p>
`,
    cam: MAP(ST.forced), lit: 'flows', look: {}, scene: 'forced',
    fig: "Pelarian dan orang yang dipindahkan, 2024",
  },
  {
    kicker: '2.12', title: "Kesan penghijrahan", sub: "kiriman wang, lari otak dan buruh pendatang",
    body: `
      <p class="lede">Migrasi mengubah kedua-dua tempat yang ditinggalkan orang dan tempat yang dituju: ekonomi, populasi, politik dan budayanya.</p>
      <p><b>Kiriman wang</b> ialah wang yang dihantar pendatang ke kampung halaman. Ia antara aliran wang terbesar ke negara membangun, lebih besar daripada bantuan asing, dan membiayai makanan, yuran sekolah, rumah dan perniagaan kecil. Sesetengah negara amat bergantung padanya:</p>
      <table class="data">
        <tr><th>kiriman wang diterima, % daripada KDNK, 2024</th><th></th></tr>
        ${M.REMIT_TOP.slice(0, 6).map(([c, v]) => `<tr><td>${nm(c)}</td><td>${v}%</td></tr>`).join('')}
      </table>
      <p>(Bank Dunia.) Kebanyakan pendatang Tajikistan bekerja di Rusia; pendatang Nepal di negara Teluk, Malaysia dan India; pendatang Amerika Tengah di Amerika Syarikat. India menerima kiriman wang terbanyak dalam dolar berbanding mana-mana negara.</p>
      <p><b>Lari otak</b> ialah kehilangan orang berpendidikan dan mahir, seperti doktor, jururawat dan jurutera, kerana penghijrahan, yang merugikan negara yang membiayai latihan mereka. Negara penerima beruntung (<b>perolehan otak</b>), dan sesetengah pendatang pulang dengan kemahiran dan modal.</p>
      <p><b>Pergantungan kepada buruh pendatang.</b> Negara Teluk bergantung pada pekerja asing: pendatang ialah ${M.MIGSHARE.Qatar}% penduduk Qatar dan ${M.MIGSHARE['United Arab Emirates']}% penduduk Emiriah Arab Bersatu (UN DESA, 2024), kebanyakannya lelaki dari Asia Selatan, Asia Tenggara dan Afrika yang bekerja dalam pembinaan dan perkhidmatan di bawah sistem penajaan <i>kafala</i>, yang mengikat pekerja kepada majikan. UAE mempunyai ${Math.round(UAE.sexRatio)} lelaki bagi setiap 100 wanita (UN WPP, ${M.YEAR}): piramidnya menggelembung dengan lelaki berumur 20–49. Negara kaya juga bergantung pada pendatang untuk kerja ladang, kerja penjagaan dan penjagaan kesihatan.</p>
      <p><b>Kesan lain.</b> Tempat asal boleh kehilangan dewasa mudanya, meninggalkan lebih ramai kanak-kanak, warga tua dan wanita; destinasi mendapat pekerja dan pembayar cukai, dan selalunya populasi yang lebih muda. Pendatang membentuk <b>kantung etnik</b> dan kejiranan, mengubah masakan, bahasa, agama dan landskap, serta menyebarkan idea dua hala. Migrasi juga boleh membawa ketegangan: <b>nativisme</b> dan politik anti-pendatang, persaingan untuk sesetengah pekerjaan dan perumahan, serta perdebatan tentang sempadan dan kewarganegaraan.</p>
      <p>Rajah: ${red('red')} setiap negara dinaikkan mengikut kiriman wang sebagai bahagian KDNKnya (di mana ia ${M.REMIT_MIN}% atau lebih), dengan wang mengalir pulang di sepanjang lima koridor; ${blue('blue')} negara Teluk dinaikkan mengikut bahagian pendatang dalam penduduknya; dan piramid UAE, lelaki ${blue('blue')}.</p>
`,
    cam: MAP(ST.effects), lit: 'remit', look: {}, scene: 'effects',
    fig: "Kiriman wang dan buruh pendatang",
  },
];

const D21 = d => () => [["setiap km²", n(d.v)], ['measures', d.def]];
const pyrFacts = r => () => [["bawah 15", `${Math.round(r.youngShare)}%`], ["65 tahun ke atas", `${Math.round(r.oldShare)}%`], ["nisbah kebergantungan", `${Math.round(r.dr)}`], ["nisbah jantina", `${Math.round(r.sexRatio)} lelaki bagi setiap 100 wanita`]];
const feat = s => M.FEATURE[M.featureAt(s.c)];
const svc = sv => s => { const t = M.townT(s.c), p = M.townPop(t); return [['year', f1(t)], ['demand', `${n(p)} thousand`], ['capacity', `${sv.cap} thousand`], ['use', `${Math.round(100 * p / sv.cap)}%`]]; };
const old = (c, i) => s => { const y = M.ageYear(s.c); return [['year', `${Math.floor(y)}`], ["berumur 65+", `${f1(M.oldAt(c, y))}%`], ["pada 1950", `${f1(val(M.OLD[c], 1950))}%`]]; };

export const PLATES = {
  density: { text: "Jubin setiap negara dinaikkan mengikut ketumpatan penduduknya, orang setiap km² tanah (UN WPP 2024, 2023), pada skala logaritma: jubin yang sepuluh kali lebih padat berdiri satu langkah lebih tinggi, bukan sepuluh kali lebih tinggi.", facts: () => [['Bangladesh', `${n(M.DENS.Bangladesh)} setiap km²`], ['India', `${n(M.DENS.India)} setiap km²`], ['United States', `${n(M.DENS.USA)} setiap km²`], ['Canada', `${n(M.DENS.Canada)} setiap km²`]] },
  giants: { text: "India dan China, dua negara paling ramai penduduk. India memintas China pada 2023 mengikut anggaran PBB.", facts: () => [['India', `${n(M.GIANTS.India)} million`], ['China', `${n(M.GIANTS.China)} million`], ["bahagian dunia", `${Math.round(100 * M.giantShare)}%`]] },
  corridor: { text: "Mexico ke Amerika Syarikat, koridor migrasi antara dua negara yang terbesar di dunia (IOM, World Migration Report 2024).", facts: () => [["orang kelahiran Mexico yang tinggal di AS", `hampir ${M.CORRIDOR.n} juta`], ["pendatang di seluruh dunia", `${M.WORLD.migrants} juta (${M.WORLD.migYear})`]] },
  egypt: { text: "Mesir: kira-kira sejuta km² tanah, hampir semuanya gurun; hanya air Nil yang membolehkan pertanian.", facts: () => [['land', `${n(M.EGYPT.land)} km²`], ['arable', `${M.EGYPT.arable.toFixed(1)}% (${n(M.EGYPT.arableKm)} km²)`], ['people', `${f1(M.EGYPT.pop / 1e6)} million`]] },
  nile: { text: `Lembah dan delta Nil, dilukis dengan tangan pada jubin peta: kediaman kira-kira ${M.NILE_SHARE}% rakyat Mesir. Orang yang berdiri di atasnya ialah gambaran bahagian itu, bukan bilangan.`, facts: () => [["Kaherah", "di hulu delta"], ["Aswan", "Empangan Tinggi, 1970"]] },
  arith: { text: "Ketumpatan aritmetik: semua penduduk di atas semua tanah. Ia menyembunyikan hakikat bahawa kebanyakan Mesir lengang.", facts: D21(M.DENSITY[0]) },
  agri: { text: "Ketumpatan pertanian: petani di atas tanah boleh tani. Ramai petani di atas tanah yang sedikit bermakna ladang kecil yang berintensifkan buruh.", facts: D21(M.DENSITY[1]) },
  phys: { text: "Ketumpatan fisiologi: semua penduduk di atas tanah yang boleh menanam makanan. Ketumpatan Mesir antara yang tertinggi di dunia.", facts: () => [...D21(M.DENSITY[2])(), ["kali aritmetik", `${Math.round(D.phys / D.arith)}`]] },
  townpop: { text: `Sebuah bandar model (andaian) berkembang ${100 * M.TOWN.r}% setahun: ia berganda dalam kira-kira ${Math.round(M.double70(100 * M.TOWN.r))} tahun.`, facts: s => { const t = M.townT(s.c); return [['year', f1(t)], ['people', `${n(M.townPop(t))} thousand`]]; } },
  capacity: { text: "Kapasiti setiap perkhidmatan: bilangan orang yang dapat dilayaninya sebelum terlalu sesak, daya tampung bagi bandar itu.", facts: () => TOWN_OVER.map(([nmx, y], i) => [nmx, `${M.TOWN.services[i].cap} ribu, penuh selepas ${f1(y)} tahun`]) },
  ...Object.fromEntries(M.TOWN.services.map(sv => [sv.key, { text: `${sv.name} (model): biru ialah permintaan yang dapat dipenuhi, merah ialah permintaan melebihi kapasitinya.`, facts: svc(sv) }])),
  niger: { text: "Niger, 2023: piramid mengembang. Setiap kumpulan lebih lebar daripada yang di atasnya: kelahiran tinggi, dan populasi muda dengan momentum yang besar.", facts: pyrFacts(C['Niger']) },
  usa: { text: "Amerika Syarikat, 2023: piramid hampir pegun, dengan generasi ledakan bayi pada usia 60-an dan 70-an serta anak mereka pada usia 30-an.", facts: pyrFacts(C['United States']) },
  japan: { text: "Jepun, 2023: piramid menguncup, sempit di tapak, dengan generasi ledakan selepas perang pada usia 70-an dan jauh lebih ramai wanita tua daripada lelaki tua.", facts: pyrFacts(C['Japan']) },
  cursor: { text: "Satu kumpulan lima tahun merentas tiga piramid: bahagiannya dalam setiap populasi.", facts: s => { const k = Math.max(M.pyrLit(s.c), 0); return [['ages', M.BANDS[k]], ...M.PYRS.map(p => [p.name, `${f1(100 * (M.PYR[p.c].male[k] + M.PYR[p.c].female[k]) / C[p.c].tot)}%`])]; } },
  increase: { text: "Pertambahan semula jadi, 2023: kadar kelahiran kasar tolak kadar kematian kasar, dibahagi 10, dalam peratus (UN WPP). Migrasi tidak dikira.", facts: s => { const c = feat(s); return [['country', nm(c)], ['RNI', `${f2(M.RNI[c])}%`], ["masa penggandaan", dbl(c)]]; } },
  decrease: { text: "Penyusutan semula jadi: lebih banyak kematian daripada kelahiran. Kebanyakan Eropah, Jepun, Korea Selatan, dan sejak 2022 China.", facts: () => ['Japan', 'Italy', 'China', 'South Korea'].map(c => [nm(c), `${f2(M.RNI[c])}%`]) },
  featured: { text: "Lima negara bergilir-gilir, daripada yang paling pesat berkembang kepada yang sedang mengecil.", facts: s => { const c = feat(s); return [['country', nm(c)], ['CBR', f1(M.CBR[c])], ['CDR', f1(M.CDR[c])], ['TFR', f2(M.TFR[c])], ['IMR', f1(M.IMR[c])]]; } },
  cbr: { text: "Kadar kelahiran kasar sebuah negara model (lengkung andaian): tinggi sehingga peringkat 3, apabila ia turun.", facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1}`], ["kelahiran setiap 1,000", f1(M.dtmCbr(x))]]; } },
  cdr: { text: "Kadar kematian kasar (lengkung andaian): ia turun dahulu, pada peringkat 2, dan naik semula pada peringkat 5 apabila populasi menua.", facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1}`], ["kematian setiap 1,000", f1(M.dtmCdr(x))]]; } },
  gap: { text: "Pertambahan semula jadi: jurang antara kedua-dua kadar. Paling lebar pada akhir peringkat 2, apabila kematian telah turun tetapi kelahiran belum.", facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1} · ${M.STAGES[M.stageOf(x)].name.toLowerCase()}`], ['RNI', `${f2(M.rni(M.dtmCbr(x), M.dtmCdr(x)))}%`]]; } },
  dpop: { text: "Penduduk, pada skalanya sendiri: ia berkembang paling pantas pada peringkat 2, mendatar pada peringkat 4 dan mengecil pada peringkat 5.", facts: s => { const x = M.dtmX(s.c); return [['population', `${f1(M.dtmPop(x))} × peringkat 1`], ["punca kematian", M.STAGES[M.stageOf(x)].et]]; } },
  real: { text: "Empat negara sebenar, 2023, masing-masing kadar kelahiran (dakwat) di atas kadar kematian (gelap), diletakkan pada peringkat yang sesuai dengan kadarnya (UN WPP).", facts: () => M.DTM_REAL.map(q => [nm(q.c), `CBR ${f1(M.CBR[q.c])} · CDR ${f1(M.CDR[q.c])}`]) },
  model: { text: `Model Malthus (${M.MALTHUS.essay}): penduduk berganda setiap ${M.MALTHUS.period} tahun, makanan menambah jumlah tetap. Jurang berlorek ialah orang yang akan disingkirkan oleh kekangannya.`, facts: s => { const k = Math.floor(M.malN(s.c) + 1e-9); return [['period', `${k} (${k * M.MALTHUS.period} tahun)`], ['people', `${M.mPop(k)}×`], ['food', `${M.mFood(k)}×`]]; } },
  realpop: { text: "Penduduk dunia, sebagai indeks dengan 1961 = 100 (UN WPP).", facts: s => { const y = M.malYear(s.c); return [['year', `${Math.floor(y)}`], ['index', `${Math.round(M.popIdx(y))}`]]; } },
  realfood: { text: "Pengeluaran bijirin dunia, sebagai indeks dengan 1961 = 100 (FAO): ia bertambah lebih pantas daripada penduduk.", facts: s => { const y = M.malYear(s.c); return [['year', `${Math.floor(y)}`], ['index', `${Math.round(M.cerIdx(y))}`], ["setiap orang", `${Math.round(1000 * M.perHead(y))} kg`]]; } },
  anti: { text: "Dasar antinatalis: untuk menurunkan kadar kelahiran.", facts: () => M.POLICIES.filter(p => p.kind === 'anti').map(p => [`${nm(p.c)} ${p.y}`, p.what]) },
  pro: { text: "Dasar pronatalis: untuk menaikkan kadar kelahiran.", facts: () => M.POLICIES.filter(p => p.kind === 'pro').map(p => [`${nm(p.c)} ${p.y}`, p.what]) },
  imm: { text: "Undang-undang imigresen yang mengubah siapa yang boleh datang.", facts: () => M.POLICIES.filter(p => p.kind === 'imm').map(p => [`${nm(p.c)} ${p.y}`, p.what]) },
  onechild: { text: `China semasa dasar satu anak, ${M.CHINA.one}–2015.`, facts: () => [["TFR 1980", f2(val(M.CHINA_TFR, 1980))], ["TFR 2015", f2(val(M.CHINA_TFR, 2015))], [`TFR ${M.YEAR}`, f2(val(M.CHINA_TFR, M.YEAR))]] },
  chinatfr: { text: "Kadar kesuburan total China, 1950–2023 (UN WPP), di bawah peraturannya: banyak penurunan berlaku sebelum dasar satu anak. Lekukan sekitar 1960 ialah kebuluran Lompatan Jauh ke Hadapan.", facts: s => { const y = M.polYear(s.c); return [['year', `${Math.floor(y)}`], ["anak bagi setiap wanita", y >= 1950 ? f2(M.at(M.CHINA_TFR, y)) : '—']]; } },
  countries: { text: `${M.SCATTER.length} negara: purata tahun persekolahan wanita berumur 25 tahun ke atas (UNDP) berbanding kadar kesuburan total (UN WPP), ${M.YEAR}.`, facts: () => [['correlation', `r = ${f2(M.CORR)}`], ['Niger', `${M.SCHOOL.Niger} tahun · ${f2(M.TFR.Niger)} anak`], ['South Korea', `${M.SCHOOL['South Korea']} tahun · ${f2(M.TFR['South Korea'])} anak`]] },
  bangladesh: { text: "Bangladesh: apabila persekolahan wanita meningkat, kesuburan berkurang separuh.", facts: s => { const y = M.womYear(s.c), [a, b] = M.pathAt(M.PATHS['Bangladesh'], y); return [['year', `${Math.floor(y)}`], ['schooling', `${f1(a)} years`], ['TFR', f2(b)]]; } },
  iran: { text: "Iran: persekolahan wanita lebih daripada berganda, dan kesuburan jatuh di bawah paras penggantian menjelang 2000.", facts: s => { const y = M.womYear(s.c), [a, b] = M.pathAt(M.PATHS['Iran'], y); return [['year', `${Math.floor(y)}`], ['schooling', `${f1(a)} years`], ['TFR', f2(b)]]; } },
  ...Object.fromEntries(M.AGING.map((c, i) => [`old${i}`, { text: `${nm(c)}: bahagian penduduk berumur 65 tahun ke atas (UN WPP).`, facts: old(c, i) }])),
  workers: { text: "Penduduk berumur bekerja Jepun (15–64) bagi setiap orang berumur 65 tahun ke atas (UN WPP): nisbah kebergantungan warga emas dibalikkan.", facts: s => { const y = M.ageYear(s.c); return [['year', `${Math.floor(y)}`], ["bagi setiap warga emas", f1(M.at(M.WORKERS['Japan'], y))]]; } },
  origin: { text: "Kampung (model): faktor tolak menyingkirkan orang.", facts: () => [['push', "sedikit pekerjaan, kemarau, tanah kecil, konflik"]] },
  neartown: { text: "Pekan pasar berdekatan: kebanyakan pendatang hanya berpindah dalam jarak dekat (Ravenstein).", facts: () => [['arrive', `${M.MOVE_COUNT[0]} of ${M.MOVERS.length}`]] },
  midcity: { text: "Bandar wilayah: satu peluang penghalang, pekerjaan ditemui sebelum pendatang sampai ke bandar yang jauh.", facts: () => [['arrive', `${M.MOVE_COUNT[1]} of ${M.MOVERS.length}`]] },
  ridge: { text: "Banjaran: satu halangan penghalang. Di dunia sebenar ia ialah jarak dan kos, gunung dan laut, sempadan, undang-undang dan bahasa.", facts: () => [] },
  city: { text: "Bandar besar: faktor tarikan menarik pendatang, tetapi hanya segelintir sampai sejauh ini.", facts: () => [['arrive', `${M.MOVE_COUNT[2]} of ${M.MOVERS.length}`], ['pull', "pekerjaan, gaji, sekolah, hospital"]] },
  push: { text: "Faktor tolak: keadaan ekonomi, sosial, politik, alam sekitar dan budaya yang menyingkirkan orang.", facts: () => [] },
  pull: { text: "Faktor tarikan: keadaan yang menarik orang ke sesuatu tempat.", facts: () => [] },
  migrants: { text: "Pendatang (model): pereputan jarak dan migrasi berperingkat.", facts: () => ['near', 'between', 'far'].map((t, d) => [t, `${M.MOVE_COUNT[d]}`]) },
  origins: { text: "Negara asal pelarian, dinaikkan mengikut bilangan mereka (UNHCR, akhir 2024).", facts: () => M.REF_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v} million`]) },
  hosts: { text: "Negara suaka, dinaikkan mengikut pelarian yang ditempatkannya (UNHCR, akhir 2024). Kebanyakannya jiran kepada negara yang ditinggalkan pelarian.", facts: () => M.HOST_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v} million`]) },
  flows: { text: "Laluan utama pelarian, dari asal ke suaka.", facts: () => M.FLOWS.map(f => [nm(f.from), nm(f.to)]) },
  idps: { text: "Orang yang dipindahkan dalam negeri: melarikan diri dari rumah tetapi masih berada di negara sendiri (UNHCR, konflik, akhir 2024).", facts: () => M.IDP_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v} million`]) },
  remit: { text: "Kiriman wang peribadi diterima, % daripada KDNK, 2024 (Bank Dunia), setiap negara dinaikkan mengikut bahagiannya.", facts: () => M.REMIT_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v}%`]) },
  gulf: { text: "Negara Teluk dinaikkan mengikut bahagian pendatang dalam penduduknya (UN DESA, 2024).", facts: () => M.GULF.map(c => [c, `${M.MIGSHARE[c]}%`]) },
  sends: { text: "Wang dihantar pulang di sepanjang lima koridor: AS ke Mexico dan Honduras, Rusia ke Tajikistan, Teluk ke Nepal dan India.", facts: () => M.SENDS.map(f => [nm(f.from), nm(f.to)]) },
  uae: { text: "Emiriah Arab Bersatu, 2023 (UN WPP): lelaki berwarna biru. Benjolan lelaki berumur 20–49 ialah pekerja pendatang.", facts: () => [["nisbah jantina", `${Math.round(UAE.sexRatio)} lelaki bagi setiap 100 wanita`], ['immigrants', `${M.MIGSHARE['United Arab Emirates']}% daripada penduduk`]] },
};
