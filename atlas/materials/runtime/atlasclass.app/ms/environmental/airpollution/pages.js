// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 21,000
const pct = x => `${Math.round(x * 100)}%`;
const hr = h => `${h % 12 === 0 ? 12 : Math.floor(h % 12)}${h % 1 ? ':30' : ''} ${h < 12 ? 'a.m.' : 'p.m.'}`;
const I = M.INV, R = M.RADON, A = M.ACID, N = M.NOISE;

export const PAGES = [
  {
    kicker: "Bab 7", title: "Pencemaran atmosfera", sub: "asap kabus, songsangan dan hujan asid",
    body: `
      <p class="lede">Pencemaran udara ialah apa-apa bahan dalam udara pada aras yang cukup tinggi untuk membahayakan manusia, makhluk hidup lain atau bahan. Kebanyakannya datang daripada pembakaran bahan api: arang batu di loji kuasa, petrol dan diesel dalam kenderaan.</p>
      <p>Dalam rajah, sebuah loji kuasa arang batu dan sebuah kereta melepaskan gas dan zarah. Sebahagiannya berbahaya sebaik sahaja keluar dari cerobong asap atau paip ekzos. Yang lain berubah di udara: di bawah angin, dalam cahaya matahari dan udara lembap, sulfur dioksida menjadi titisan asid sulfurik dan nitrogen dioksida membantu membentuk ozon (merah).</p>
      <p>Bab ini mengikuti bahan cemar tersebut. Ia mengelaskannya kepada primer dan sekunder, menunjukkan bagaimana cahaya matahari menghasilkan asap kabus fotokimia, bagaimana lapisan udara hangat memerangkapnya, dan bagaimana zarah serta bahan cemar dalam bangunan seperti radon membahayakan kesihatan. Kemudian ia beralih kepada peranti dan undang-undang yang mengurangkan pelepasan, kepada hujan asid, dan kepada bunyi bising.</p>`,
    cam: { target: [ST.stack + 1.2, 4.4, 0], az: 12, el: 10, dist: 54 }, lit: 'plant', look: {}, scene: 'stack',
    fig: "Bahan cemar daripada sebuah loji dan sebuah kereta",
  },
  {
    kicker: '7.1', title: "Pengenalan kepada pencemaran udara", sub: "bahan cemar primer dan sekunder, dan Clean Air Act",
    body: `
      <p class="lede"><b>Bahan cemar primer</b> dilepaskan terus ke udara daripada sumber semula jadi atau buatan manusia. <b>Bahan cemar sekunder</b> terbentuk apabila bahan cemar primer bertindak balas sesama sendiri atau dengan bahan lain di udara, seperti air, oksigen atau cahaya matahari.</p>
      <p><b>Membakar bahan api fosil.</b> Pembakaran arang batu membebaskan karbon dioksida, sulfur dioksida, logam toksik seperti merkuri, dan zarah. Membakar apa-apa bahan api fosil membebaskan nitrogen oksida (NO<sub>x</sub>), karbon monoksida, hidrokarbon dan bahan zarahan. Sulfur dioksida datang daripada sulfur dalam bahan api: terutamanya arang batu, dan diesel.</p>
      <p>Nitrogen oksida membawa kepada ozon dan asap kabus fotokimia, dan bertukar menjadi asid nitrik dalam atmosfera, menyebabkan hujan asid. Dalam rajah, NO<sub>2</sub> menjadi ozon (O<sub>3</sub>) dan SO<sub>2</sub> menjadi asid sulfurik (H<sub>2</sub>SO<sub>4</sub>) di bawah angin: kedua-duanya sekunder.</p>
      <table class="data">
        <tr><th>bahan cemar</th><th>jenis</th><th>sumber utama</th></tr>
        <tr><td>CO<sub>2</sub>, CO</td><td>primer</td><td>pembakaran bahan api fosil dan kayu</td></tr>
        <tr><td>SO<sub>2</sub></td><td>primer</td><td>arang batu, diesel; gunung berapi</td></tr>
        <tr><td>NO<sub>x</sub></td><td>primer</td><td>kenderaan, loji kuasa; kilat</td></tr>
        <tr><td>zarah</td><td>primer</td><td>pembakaran, debu; kebakaran hutan</td></tr>
        <tr><td>O<sub>3</sub> berhampiran tanah</td><td>sekunder</td><td>NO<sub>x</sub> dan VOC dalam cahaya matahari</td></tr>
        <tr><td>H<sub>2</sub>SO<sub>4</sub>, HNO<sub>3</sub></td><td>sekunder</td><td>SO<sub>2</sub> dan NO<sub>x</sub> dengan air dan oksigen</td></tr>
      </table>
      <p><b>Clean Air Act</b> (${M.CAA_YEAR}) membenarkan Environmental Protection Agency (EPA) menetapkan piawaian kualiti udara bagi enam <b>bahan cemar kriteria</b>: ${M.CRITERIA.join(', ')}. Di bawahnya EPA menghapuskan plumbum daripada petrol secara berperingkat, dan plumbum di udara A.S. berkurang kira-kira ${pct(M.LEAD_DROP)} antara 1980 dengan 2023.</p>`,
    cam: { target: [ST.stack + 1.4, 4.6, 0], az: -6, el: 8, dist: 50 }, lit: 'sulf', look: {}, scene: 'stack',
    fig: "Bahan cemar primer dan sekunder",
  },
  {
    kicker: '7.2', title: "Asap kabus fotokimia", sub: "nitrogen oksida, VOC dan cahaya matahari menghasilkan ozon",
    body: `
      <p class="lede"><b>Asap kabus fotokimia</b> terbentuk apabila nitrogen oksida dan sebatian organik meruap bertindak balas dalam haba dan cahaya matahari. Hasil utamanya ialah ozon berhampiran tanah, bersama perengsa lain seperti peroksiasil nitrat (PAN).</p>
      <p><b>Sebatian organik meruap</b> (VOC) ialah sebatian karbon yang meruap pada suhu bilik: petrol, formaldehid, pelarut cat. Pokok ialah sumber semula jadi.</p>
      <p><b>Tindak balas.</b> Cahaya matahari (panjang gelombang di bawah kira-kira ${M.WAVE.NO2} nm) memecahkan nitrogen dioksida, dan atom oksigen bebas bercantum dengan molekul O<sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`\mathrm{NO_2} \xrightarrow{\text{sunlight}} \mathrm{NO + O} \qquad \mathrm{O + O_2 \rightarrow O_3}`)}</div>
      <p>Itu sahaja menghasilkan sedikit ozon, kerana NO memusnahkannya secepat ia terbentuk (lorong atas):</p>
      <div class="eq">${tex(String.raw`\mathrm{NO + O_3 \rightarrow NO_2 + O_2}`)}</div>
      <p>Dengan VOC, cahaya matahari menghasilkan radikal VOC (RO<sub>2</sub>) yang menukar NO kembali menjadi NO<sub>2</sub> tanpa menggunakan ozon (lorong bawah). Setiap pusingan kitaran kini meninggalkan satu molekul ozon, dan ozon bertambah.</p>
      <div class="eq">${tex(String.raw`\mathrm{RO_2 + NO \rightarrow RO + NO_2}`)}</div>
      <p><b>Di mana dan bila.</b> Asap kabus paling teruk di bandar, dengan banyak kenderaan, pada hari yang panas, cerah dan tenang. Ia menyebabkan masalah pernafasan, memburukkan asma, merengsakan mata, dan merosakkan daun tumbuhan, menurunkan hasil tanaman. Ia dikurangkan dengan mengurangkan pelepasan nitrogen oksida dan VOC.</p>
      <p>Ozon tinggi dalam stratosfera melindungi hidupan daripada cahaya ultraungu (Unit 9). Berhampiran tanah molekul yang sama ialah bahan cemar.</p>`,
    cam: { target: [ST.smog - 0.6, 0.4, 0], az: 0, el: 6, dist: 34 }, lit: 'laneB', look: {}, scene: 'smog',
    fig: "Ozon dihasilkan dan dimusnahkan",
  },
  {
    kicker: '7.2', title: "Sehari berasap kabus", sub: "NO pada waktu pagi, ozon pada waktu petang",
    body: `
      <p class="lede">Pada hari yang cerah di bandar, bahan cemar asap kabus fotokimia memuncak satu demi satu.</p>
      <p>Graf ini ialah hari musim panas hipotesis dengan bentuk tipikal. <b>Nitrik oksida</b> (NO) dari paip ekzos memuncak pada waktu sibuk pagi, kira-kira ${hr(M.PEAK.NO)}. Apabila ia bertindak balas dengan oksigen di udara, <b>nitrogen dioksida</b> memuncak beberapa jam kemudian, kira-kira ${hr(M.PEAK.NO2)}. <b>Ozon</b> bertambah apabila cahaya matahari menguat dan NO<sub>2</sub> terkumpul, dan memuncak pada pertengahan petang, kira-kira ${hr(M.PEAK.O3)}, di sini pada ${M.O3_PEAK} ppb, melebihi piawaian EPA sebanyak ${M.O3_STD} ppb.</p>
      <p>Selepas matahari terbenam tiada lagi ozon dihasilkan, dan NO waktu petang memusnahkan yang tinggal (NO + O<sub>3</sub> → NO<sub>2</sub> + O<sub>2</sub>), maka ozon berkurang semalaman.</p>
      <p>Aras ozon lebih tinggi pada musim panas berbanding musim sejuk, kerana lebih banyak cahaya matahari dan haba untuk menggerakkan tindak balas.</p>`,
    cam: { target: [ST.day, 0.2, 0], az: 0, el: 4, dist: 36 }, lit: 'dO3', look: {}, scene: 'day',
    fig: "Asap kabus sepanjang hari",
  },
  {
    kicker: '7.3', title: "Songsangan terma", sub: "udara hangat di atas udara sejuk memerangkap pencemaran",
    body: `
      <p class="lede">Lazimnya udara menyejuk dengan ketinggian, kira-kira ${I.lapse} °C per kilometer secara purata. Udara yang dipanaskan di tanah naik, membawa bahan cemar ke atas dan menyebarkannya.</p>
      <p>Dalam <b>songsangan terma</b> kecerunan itu diterbalikkan berhampiran tanah: udara di permukaan lebih sejuk daripada udara di atasnya. Udara sejuk lebih tumpat daripada udara hangat, maka ia tidak dapat naik melalui lapisan hangat, yang bertindak sebagai penutup. Asap kabus dan zarah terperangkap berhampiran tanah, tempat orang menyedutnya.</p>
      <p>Dalam profil hipotesis rajah, songsangan paling kuat apabila tanah ialah ${F(M.T_SURF, 0)} °C dan udara pada ${I.top} m ialah ${F(M.T_TOP)} °C: lebih hangat di atas. Asap naik tidak lebih tinggi daripada puncak songsangan. Apabila songsangan melemah, profil condong semula dan asap naik dengan bebas.</p>
      <p><b>Punca.</b> Pada malam yang cerah dan tenang tanah kehilangan haba dengan cepat dan menyejukkan udara yang menyentuhnya. Udara sejuk juga mengalir ke lembah. Bandar di lembah atau lembangan yang dikelilingi gunung, seperti Los Angeles, Mexico City dan Salt Lake City, kerap mengalami songsangan. Cahaya matahari yang memanaskan tanah, atau angin, memecahkannya.</p>
      <p><b>Kesan.</b> Pencemaran yang terperangkap menyebabkan masalah pernafasan. Di London pada Disember ${M.LONDON.year}, songsangan menahan asap arang batu di atas bandar itu selama ${M.LONDON.days} hari, dan kira-kira ${k(M.LONDON.deaths)} orang meninggal dunia.</p>`,
    cam: { target: [ST.inv - 1.0, -0.2, 0], az: 4, el: 6, dist: 50 }, lit: 'warm', look: {}, scene: 'inv',
    fig: "Songsangan terma",
  },
  {
    kicker: '7.4', title: "CO₂ atmosfera dan zarah", sub: "sumber semula jadi, PM₁₀ dan PM₂.₅, dan jerebu",
    body: `
      <p class="lede">Karbon dioksida dan zarah memasuki udara secara semula jadi dan juga daripada aktiviti manusia.</p>
      <p><b>Karbon dioksida</b> datang secara semula jadi daripada respirasi sel, penguraian dan letusan gunung berapi; manusia menambahnya dengan membakar bahan api fosil dan hutan. Di Mauna Loa puratanya ${M.CO2PPM.now} ppm pada ${M.CO2PPM.year}, berbanding kira-kira ${M.CO2PPM.pre} ppm sebelum Revolusi Perindustrian.</p>
      <p><b>Bahan zarahan</b> (PM) ialah zarah pepejal atau cecair yang terampai di udara. Sumber semula jadi termasuk debu, garam laut, debunga, abu gunung berapi dan asap kebakaran hutan; sumber manusia termasuk pembakaran arang batu, diesel dan kayu, pembinaan dan pertanian.</p>
      <p>Zarah dikumpulkan mengikut diameter. <b>PM<sub>10</sub></b> ialah ${M.PM.pm10} µm atau kurang dan tersangkut dalam hidung, tekak dan saluran pernafasan atas. <b>PM<sub>2.5</sub></b> ialah ${M.PM.pm25} µm atau kurang dan sampai jauh ke dalam peparu, malah ke dalam darah, menyebabkan penyakit pernafasan dan jantung.</p>
      <p>Rajah melukisnya mengikut skala di sebelah sehelai rambut manusia, kira-kira ${M.PM.hair} µm lebarnya. Keratan rentas rambut itu mempunyai ${M.HAIR_PM25} kali luas keratan rentas zarah PM<sub>2.5</sub>, dan zarah PM<sub>10</sub> mempunyai ${M.PM10_PM25_VOL} kali isi padu zarah PM<sub>2.5</sub>.</p>
      <p><b>Jerebu.</b> Zarah menyerap dan menyerakkan cahaya matahari, maka udara yang penuh dengannya kelihatan berjerebu dan jarak penglihatan berkurang. Kurang cahaya juga sampai ke tanah dan tumbuhan di atasnya.</p>`,
    cam: { target: [ST.pm + 0.6, 0.5, 0], az: 0, el: 6, dist: 40 }, lit: 'pm25', look: {}, scene: 'pm',
    fig: "Zarah mengikut skala, dan jerebu",
  },
  {
    kicker: '7.5', title: "Bahan cemar udara dalam bangunan", sub: "radon, karbon monoksida, VOC, plumbum dan asbestos",
    body: `
      <p class="lede">Udara dalam bangunan boleh lebih tercemar daripada udara luar: orang menghabiskan sebahagian besar masa mereka di dalam, dan bahan cemar terkumpul di tempat udara tidak bertukar.</p>
      <p><b>Sumber semula jadi</b> termasuk radon, kulapuk dan habuk. <b>Sumber buatan manusia</b> termasuk penebat (asbestos dalam bangunan lama), VOC seperti formaldehid daripada perabot, panel, permaidani dan gam, dan plumbum daripada cat lama (diharamkan dalam perumahan A.S. pada ${M.LEAD_PAINT}) dan paip lama.</p>
      <p><b>Karbon monoksida</b> daripada dapur, relau dan pembakaran dalam bangunan ialah <b>asfiksian</b>: ia mengikat hemoglobin lebih kuat daripada oksigen, maka darah membawa kurang oksigen. Ia tidak berwarna dan tidak berbau; pengesan memberi amaran tentangnya.</p>
      <p>Di negara membangun banyak isi rumah memasak dan memanaskan dengan kayu, arang, tahi haiwan atau arang batu di dalam rumah dengan pengudaraan yang lemah, memenuhi udara dengan karbon monoksida dan zarah. WHO menganggarkan bahawa pencemaran udara isi rumah ini menyebabkan kira-kira ${M.WHO_HH.deaths} juta kematian setahun pada ${M.WHO_HH.year}.</p>
      <p><b>Radon-222</b> ialah gas radioaktif yang dihasilkan apabila uranium mereput dalam sesetengah batuan dan tanah. Ia bergerak naik melalui tanah dan memasuki rumah melalui retakan pada asas dan dinding serta celah di sekeliling paip, atau terlarut dalam air perigi. Menyedutnya menyebabkan kanser paru-paru: radon ialah punca kedua utama kanser paru-paru di A.S. selepas merokok, kira-kira ${k(R.deaths)} kematian setahun. EPA mengesyorkan rumah dibaiki pada ${R.action} pCi/L atau lebih; purata aras dalam bangunan ialah ${R.indoor} pCi/L.</p>
      <p>Dalam rajah radon terkumpul dalam bilik bawah tanah sehingga ${R.high} pCi/L hipotesis, ${R.high / R.action} kali aras tindakan. Kemudian kipas menyedut gas tanah keluar dari bawah papak dan menyalurkannya di atas bumbung, dan aras jatuh kepada ${R.low} pCi/L. Menutup retakan dan mengudarakan juga membantu.</p>`,
    cam: { target: [ST.radon + 0.3, -0.4, 0], az: 14, el: 6, dist: 40 }, lit: 'radon', look: {}, scene: 'radon',
    fig: "Radon dalam bilik bawah tanah",
  },
  {
    kicker: '7.6', title: "Pengurangan bahan cemar udara", sub: "undang-undang, pemuliharaan, bahan api yang lebih bersih dan penukar bermangkin",
    body: `
      <p class="lede">Pencemaran udara dikurangkan melalui peraturan (had dan piawaian pelepasan), melalui pemuliharaan (menggunakan kurang bahan api), melalui bahan api alternatif, dan melalui peranti yang membersihkan ekzos sebelum meninggalkan paip ekzos atau cerobong asap.</p>
      <p><b>Peraturan.</b> Clean Air Act menetapkan piawaian bagi bahan cemar kriteria. Pindaan ${M.CAA_1990} akta itu mengehadkan pelepasan sulfur dioksida daripada loji kuasa dan membenarkan mereka berdagang elaun (had dan dagangan). <b>Pemuliharaan</b>: pengangkutan awam, berkongsi kereta, kenderaan dan bangunan yang cekap. <b>Bahan api alternatif</b>: gas asli, bahan api rendah sulfur, elektrik boleh baharu.</p>
      <p><b>Muncung pemulihan wap</b> pada pam petrol menangkap wasap, VOC, yang terlepas dari tangki kereta semasa ia diisi.</p>
      <p><b>Penukar bermangkin</b> terletak dalam ekzos kenderaan. Platinum, paladium dan rodium menyalut sarang lebah seramik yang mempunyai permukaan sangat luas. Di atasnya, karbon monoksida, nitrogen oksida dan hidrokarbon yang tidak terbakar menjadi karbon dioksida, nitrogen, oksigen dan air:</p>
      <table class="data">
        <tr><th>bahan cemar masuk</th><th>tindak balas pada mangkin</th></tr>
        <tr><td>karbon monoksida</td><td>${M.CAT_EQ[0]}</td></tr>
        <tr><td>nitrik oksida</td><td>${M.CAT_EQ[1]}</td></tr>
        <tr><td>hidrokarbon (metana di sini)</td><td>${M.CAT_EQ[2]}</td></tr>
      </table>
      <p>Mangkin mempercepat tindak balas tanpa habis digunakan. Plumbum menyalut dan merosakkannya, maka kereta A.S. yang dibina dengan penukar bermangkin dari ${M.UNLEADED} memerlukan petrol tanpa plumbum.</p>`,
    cam: { target: [ST.cat, 0.4, 0], az: 14, el: 12, dist: 42 }, lit: 'honey', look: {}, scene: 'cat',
    fig: "Penukar bermangkin",
  },
  {
    kicker: '7.6', title: "Membersihkan cerobong asap", sub: "pemendak elektrostatik dan penyental",
    body: `
      <p class="lede">Loji kuasa pembakar arang batu membersihkan gas serombongnya secara berperingkat sebelum meninggalkan cerobong.</p>
      <p><b>Pemendak elektrostatik</b> menyingkirkan bahan zarahan menggunakan cas elektrik. Dawai memberi cas kepada zarah dalam gas; plat bercas bertentangan menarik zarah tersebut. Plat diketuk dari semasa ke semasa, dan abu jatuh ke dalam hopar. Pemendak menyingkirkan ${pct(M.ESP.eff)} atau lebih zarah, tetapi bukan gas.</p>
      <p><b>Penyental</b> menyingkirkan zarah atau gas daripada aliran ekzos. Dalam <b>penyental basah</b> semburan buburan batu kapur menyerap sulfur dioksida:</p>
      <div class="eq">${tex(String.raw`\mathrm{CaCO_3 + SO_2 \rightarrow CaSO_3 + CO_2}`)}</div>
      <p>Kalsium sulfit dioksidakan menjadi gipsum, yang boleh dijual untuk papan dinding. Penyental batu kapur basah menangkap ${pct(M.ESP.scrub)} atau lebih SO<sub>2</sub>; dalam rajah ${M.ESP.gas - 1} molekul daripada setiap ${M.ESP.gas} ditangkap. <b>Penyental kering</b> menyembur serbuk kapur atau batu kapur yang kering sebagai ganti.</p>
      <p>Sulfur juga boleh dikurangkan sebelum pembakaran, dengan memilih arang batu rendah sulfur atau membasuhnya. Nitrogen oksida dikurangkan dengan membakar bahan api pada suhu lebih rendah.</p>
      <p>Tiada peranti ini menyingkirkan karbon dioksida: CO<sub>2</sub> ialah hasil utama pembakaran karbon, bukan bendasing.</p>`,
    cam: { target: [ST.esp - 0.6, 0.4, 0], az: 14, el: 8, dist: 36 }, lit: 'plates', look: {}, scene: 'esp',
    fig: "Pemendak dan penyental",
  },
  {
    kicker: '7.7', title: "Hujan asid", sub: "sulfur dan nitrogen oksida jatuh semula sebagai asid",
    body: `
      <p class="lede">Hujan asid dan pemendapan asid datang daripada nitrogen oksida dan sulfur oksida dalam atmosfera, daripada sumber manusia dan semula jadi.</p>
      <p>Nitrogen oksida datang daripada kenderaan bermotor dan loji kuasa pembakar arang batu; sulfur dioksida terutamanya daripada loji kuasa pembakar arang batu. Gunung berapi dan kilat menambah sedikit. Di udara ia bertindak balas dengan air dan oksigen membentuk asid sulfurik (H<sub>2</sub>SO<sub>4</sub>) dan asid nitrik (HNO<sub>3</sub>), yang jatuh sebagai hujan, salji dan kabus, atau mendap sebagai zarah kering. Cerobong tinggi dan angin membawanya jauh, maka pemendapan asid terutamanya menjejaskan tempat di bawah angin loji kuasa pembakar arang batu.</p>
      <p><b>Seasid mana.</b> Hujan bersih sedikit berasid, kira-kira pH ${A.clean}, kerana CO<sub>2</sub> larut membentuk asid karbonik. Hujan di bawah pH ${A.clean} ialah hujan asid. pH ialah skala logaritma: hujan pada pH ${A.rain} mempunyai 10<sup>${F(A.clean - A.rain)}</sup>, kira-kira ${Math.round(M.H_RATIO)}, kali kepekatan ion hidrogen hujan bersih.</p>
      <p><b>Kesan.</b> Pemendapan asid mengasidkan tanah dan tasik. Ia meluluskan kalsium dan magnesium daripada tanah, dan membebaskan aluminium yang membahayakan insang ikan dan akar tumbuhan. Banyak spesies tidak dapat hidup dalam tasik yang diasidkan: pada pH ${A.eggs} kebanyakan telur ikan tidak dapat menetas. Asid juga menghakis bangunan, patung (terutamanya batu kapur dan marmar) dan logam.</p>
      <p><b>Batuan dasar penting.</b> Batu kapur (kalsium karbonat) meneutralkan asid, maka tasik di atasnya kekal hampir neutral:</p>
      <div class="eq">${tex(String.raw`\mathrm{CaCO_3 + 2H^+ \rightarrow Ca^{2+} + CO_2 + H_2O}`)}</div>
      <p>Tasik di atas granit tidak mempunyai penampan sedemikian. Dalam ribut hipotesis rajah, tasik batu kapur berubah daripada pH ${F(A.limeA)} kepada ${F(A.limeA - A.dropA)}, manakala tasik granit jatuh daripada ${F(A.graniteB)} kepada ${F(A.graniteB - A.dropB)} dan kehilangan ikannya. Penyental, bahan api rendah sulfur dan had ${M.CAA_1990} ke atas SO<sub>2</sub> mengurangkan hujan asid; menambah kapur ke dalam tasik hanya merawat gejalanya.</p>`,
    cam: { target: [ST.acid, 3.2, 0], az: 6, el: 10, dist: 56 }, lit: 'rain', look: {}, scene: 'acid',
    fig: "Hujan asid pada dua tasik",
  },
  {
    kicker: '7.8', title: "Pencemaran bunyi", sub: "desibel, pendengaran dan hidupan liar",
    body: `
      <p class="lede"><b>Pencemaran bunyi</b> ialah bunyi pada aras yang cukup tinggi untuk menyebabkan tekanan fisiologi dan kehilangan pendengaran.</p>
      <p><b>Sumber.</b> Di bandar: pengangkutan (lalu lintas, kapal terbang, kereta api), pembinaan, dan aktiviti domestik dan perindustrian.</p>
      <p><b>Desibel.</b> Aras bunyi diukur dalam desibel (dB) pada skala logaritma: setiap 10 dB tambahan ialah sepuluh kali ganda keamatan bunyi, dan kira-kira 3 dB tambahan ialah dua kali gandanya. NIOSH mengesyorkan tidak lebih daripada ${N.limit} dBA secara purata selama ${N.hours} jam, dan separuh daripada tempoh itu bagi setiap ${N.ex} dB di atasnya.</p>
      <div class="eq">${tex(String.raw`t_{\text{safe}} = \frac{${N.hours}\ \text{h}}{2^{(L - ${N.limit})/${N.ex}}}`)}</div>
      <p><b>Jarak.</b> Bunyi daripada sumber kecil tersebar ke atas sfera yang membesar, maka arasnya jatuh kira-kira ${F(M.PER_DOUBLE, 0)} dB setiap kali jarak digandakan. Dalam rajah, gerudi pemecah konkrit ialah ${N.L0} dB pada ${N.r0} m (hipotesis): selamat hanya selama ${Math.round(M.safeHours(N.L0) * 60)} minit sehari. Ia jatuh kepada ${N.limit} dB pada ${F(M.R_LIMIT)} m dan kepada ${F(M.level(N.rMax), 0)} dB pada ${N.rMax} m.</p>
      <p><b>Kesan terhadap hidupan liar.</b> Bunyi bising menyebabkan tekanan pada haiwan, menyelubungi bunyi yang digunakan untuk berkomunikasi atau memburu (kicauan burung, ekolokasi kelawar, panggilan ikan paus), merosakkan pendengaran, dan boleh mengubah laluan penghijrahan. Sekatan di sepanjang lebuh raya, enjin yang lebih senyap dan pewilayahan mengurangkannya.</p>`,
    cam: { target: [ST.noise, 3.0, 0], az: 8, el: 12, dist: 44 }, lit: 'rings', look: {}, scene: 'noise',
    fig: "Aras bunyi dan jarak",
  },
];

const Rlvl = s => M.radonLevel(s.c), ph = x => x.toFixed(1);
export const PLATES = {
  plant: { text: "Membakar arang batu membebaskan CO₂, sulfur dioksida, nitrogen oksida, zarah dan logam toksik seperti merkuri.", facts: () => [['from', "pembakaran arang batu"]] },
  car: { text: "Membakar petrol atau diesel membebaskan nitrogen oksida, karbon monoksida, hidrokarbon dan zarah.", facts: () => [['from', "pembakaran bahan api"]] },
  sun1: { text: "Cahaya matahari memacu tindak balas yang menukar NO₂ menjadi ozon di arah angin: ozon ialah bahan pencemar sekunder.", facts: () => [] },
  co2: { text: "Karbon dioksida: hasil utama pembakaran sebarang bahan api karbon. Bahan pencemar primer dan gas rumah hijau.", facts: () => [['kind', 'primary']] },
  so2: { text: "Sulfur dioksida, daripada sulfur dalam arang batu dan diesel. Di arah angin ia dioksidakan menjadi asid sulfurik.", facts: () => [['kind', 'primary'], ['becomes', 'H₂SO₄']] },
  no2: { text: "Nitrogen oksida, daripada nitrogen dalam udara yang bergabung dengan oksigen pada suhu pembakaran. Dalam cahaya matahari ia membawa kepada ozon.", facts: () => [['kind', 'primary'], ['becomes', "O₃, HNO₃"]] },
  co: { text: "Karbon monoksida, daripada pembakaran tidak lengkap. Ia kekal sebagai karbon monoksida: bahan pencemar primer.", facts: () => [['kind', 'primary']] },
  pm: { text: "Zarah terampai: jelaga, abu dan titisan yang dipancarkan terus.", facts: () => [['kind', 'primary']] },
  sulf: { text: "Titisan asid sulfurik: SO₂ yang dioksidakan dalam udara lembap. Tidak pernah dipancarkan sedemikian, jadi bahan pencemar sekunder.", facts: () => [['kind', 'secondary'], ['from', "SO₂ + O₂ + H₂O"]] },
  o3: { text: "Ozon berhampiran tanah: dihasilkan daripada NO₂, oksigen dan cahaya matahari. Bahan pencemar sekunder.", facts: () => [['kind', 'secondary'], ['from', "NOₓ, VOC, cahaya matahari"]] },
  light: { text: `Cahaya matahari di bawah kira-kira ${M.WAVE.NO2} nm mempunyai tenaga yang cukup untuk memecahkan NO₂ kepada NO dan satu atom oksigen.`, facts: () => [] },
  voc: { text: "Satu radikal yang dibuat daripada sebatian organik meruap. Ia menyerahkan satu atom oksigen kepada NO, menghasilkan NO₂ tanpa menghabiskan ozon.", facts: () => [['reaction', "RO₂ + NO → RO + NO₂"]] },
  laneA: { text: "Tanpa VOC: NO₂ terpecah, atom O menghasilkan ozon, dan NO memusnahkan ozon itu semula. Kitaran kembali ke permulaan tanpa ozon diperoleh.", facts: () => [["ozon bersih", '0']] },
  laneB: { text: "Dengan VOC: radikal, bukan ozon, menukar NO kembali kepada NO₂, jadi setiap pusingan kitaran meninggalkan satu molekul ozon.", facts: () => [["ozon bersih", "+1 setiap kitaran"]] },
  dNO: { text: "Nitrik oksida daripada ekzos kenderaan: paling tinggi pada waktu sibuk pagi.", facts: s => { const h = M.dayHour(s.c); return [['hour', F(h)], ['NO', `${Math.round(M.NO(h))} ppb`]]; } },
  dNO2: { text: "Nitrogen dioksida, dihasilkan apabila NO bertindak balas dengan oksigen: memuncak beberapa jam selepas NO.", facts: s => { const h = M.dayHour(s.c); return [['hour', F(h)], ['NO₂', `${Math.round(M.NO2c(h))} ppb`]]; } },
  dO3: { text: "Ozon: dihasilkan daripada NO₂ dalam cahaya matahari, ia memuncak pada pertengahan petang dan menurun selepas gelap.", facts: s => { const h = M.dayHour(s.c); return [['hour', F(h)], ['O₃', `${Math.round(M.O3(h))} ppb`], ['peak', `${M.O3_PEAK} ppb`]]; } },
  dStd: { text: `Piawaian ozon EPA: ${M.O3_STD} ppb dipuratakan sepanjang 8 jam.`, facts: () => [['standard', `${M.O3_STD} ppb`]] },
  dSun: { text: "Cahaya matahari memacu pembentukan ozon, jadi ozon meningkat sepanjang hari dan menurun selepas matahari terbenam.", facts: () => [] },
  normal: { text: `Profil biasa: udara menyejuk kira-kira ${I.lapse} °C bagi setiap kilometer ketinggian.`, facts: () => [['ground', `${I.T0} °C`], [`${I.zMax} m`, `${F(M.temp(I.zMax, 0))} °C`]] },
  profile: { text: "Suhu sekarang. Apabila ia condong ke kanan seiring ketinggian, udara menjadi panas ke atas: satu penyongsangan suhu.", facts: s => { const q = M.invK(s.c); return [['ground', `${F(M.temp(0, q))} °C`], [`${I.top} m`, `${F(M.temp(I.top, q))} °C`]]; } },
  valley: { text: "Sebuah pekan di lembah: bukit menghalang udara sejuk daripada mengalir pergi, jadi penyongsangan suhu kerap berlaku.", facts: () => [] },
  warm: { text: "Lapisan panas di atas udara yang lebih sejuk: satu penutup yang tidak dapat ditembusi oleh udara yang lebih sejuk dan tumpat di bawahnya.", facts: () => [['top', `${I.top} m`]] },
  cool: { text: "Udara sejuk dan tumpat di tanah, disejukkan oleh tanah pada malam yang cerah dan tenang.", facts: () => [] },
  smoke: { text: "Asap naik hanya selagi ia lebih panas daripada udara sekelilingnya; di bawah penutup ia merebak ke sisi dan kekal.", facts: s => [['ceiling', `${Math.round(M.ceiling(M.invK(s.c)))} m`]] },
  hair: { text: "Sehelai rambut manusia, dilukis pada skala yang sama dengan zarah itu.", facts: () => [['diameter', `${M.PM.hair} µm`]] },
  pm10: { text: "PM₁₀: zarah boleh disedut sehingga 10 µm, seperti habuk dan debunga. Ia tersangkut di hidung, tekak dan saluran pernafasan atas.", facts: () => [['diameter', `≤ ${M.PM.pm10} µm`]] },
  pm25: { text: "PM₂.₅: zarah halus sehingga 2.5 µm, kebanyakannya daripada pembakaran. Ia sampai ke bahagian paling dalam paru-paru.", facts: () => [['diameter', `≤ ${M.PM.pm25} µm`], ["luas rambut ke atas ini", `${M.HAIR_PM25}`]] },
  haze: { text: "Zarah terampai di udara (tidak mengikut skala). Ia menyerap dan menyerakkan cahaya, yang kita lihat sebagai jerebu.", facts: () => [] },
  beam: { text: "Cahaya matahari. Sinar yang bertemu zarah diserakkan ke arah baharu.", facts: () => [] },
  rock: { text: "Granit dan sesetengah syal mengandungi kesan uranium, yang reputannya menghasilkan radium dan kemudian radon.", facts: () => [["separuh hayat radon", `${R.half} days`]] },
  soil: { text: "Radon ialah gas, jadi ia bergerak naik melalui liang dalam tanah.", facts: () => [] },
  house: { text: "Tekanan udara dalam rumah sering sedikit lebih rendah daripada dalam tanah, jadi gas tanah tersedut masuk.", facts: () => [] },
  crack: { text: "Retakan pada papak dan dinding, serta jurang di sekeliling paip, membenarkan radon masuk ke bawah tanah.", facts: () => [] },
  stove: { text: "Karbon monoksida daripada pembakaran tidak lengkap dalam dapur, relau dan pemanas: satu bahan pencekik.", facts: () => [] },
  sofa: { text: "Formaldehid dan VOC lain menyejat daripada gam, kayu papan, pelapik perabot dan permaidani.", facts: () => [] },
  paint: { text: "Plumbum dalam cat dan paip lama memudaratkan sistem saraf, terutamanya pada kanak-kanak.", facts: () => [["diharamkan dalam perumahan AS", `${M.LEAD_PAINT}`]] },
  insul: { text: "Gentian asbestos daripada penebat dan jubin lama menyebabkan asbestosis dan kanser paru-paru apabila disedut.", facts: () => [] },
  fan: { text: "Penyahtekanan di bawah papak: satu paip dan kipas menarik gas tanah dari bawah papak dan melepaskannya di atas bumbung.", facts: s => [['fan', M.fanOn(s.c) ? 'on' : 'off']] },
  radon: { text: "Radon-222: tidak berwarna, tidak berbau dan radioaktif. Apabila disedut, reputannya merosakkan tisu paru-paru.", facts: s => [['basement', `${F(Rlvl(s))} pCi/L`], ["aras tindakan", `${R.action} pCi/L`]] },
  conv: { text: "Penukar bermangkin: cangkerang keluli di sekeliling mangkin, antara enjin dan paip ekzos.", facts: () => [] },
  honey: { text: "Sarang lebah seramik yang disalut platinum, paladium dan rodium. Salurannya yang banyak memberi ekzos permukaan yang amat luas untuk bertindak balas.", facts: () => [['catalysts', "Pt, Pd, Rh"]] },
  catIn: { text: "Daripada enjin: karbon monoksida, nitrik oksida dan hidrokarbon tidak terbakar.", facts: () => [] },
  catOut: { text: "Ke paip ekzos: karbon dioksida, nitrogen, oksigen dan wap air.", facts: () => [] },
  esp: { text: "Pemendak elektrostatik: dawai mengecaskan zarah, dan plat yang bercas bertentangan mengumpulnya.", facts: () => [["zarah dibuang", `≥ ${pct(M.ESP.eff)}`]] },
  plates: { text: "Plat pengumpul menarik zarah yang bercas. Ketukan menjatuhkan lapisan abu ke dalam hopar.", facts: () => [] },
  dust: { text: "Abu terbang: zarah dalam gas serombong daripada pembakaran arang batu.", facts: () => [] },
  scrubber: { text: "Penyental basah: gas naik melalui semburan buburan batu kapur, yang menyerap SO₂.", facts: () => [['reaction', "CaCO₃ + SO₂ → CaSO₃ + CO₂"]] },
  spray: { text: "Titisan air dengan batu kapur (kalsium karbonat) berserbuk.", facts: () => [] },
  so2s: { text: "Sulfur dioksida daripada sulfur dalam arang batu. Kebanyakannya ditangkap; sedikit melepasinya.", facts: () => [['captured', `≥ ${pct(M.ESP.scrub)}`]] },
  stackE: { text: "Serombong melepaskan baki: kebanyakannya CO₂, wap air dan nitrogen.", facts: () => [] },
  plantA: { text: "Loji kuasa arang batu: punca utama SO₂ dan punca besar NOₓ.", facts: () => [] },
  cloud: { text: "Dalam awan, SO₂ dan NO₂ bertindak balas dengan air dan oksigen membentuk asid sulfurik dan nitrik.", facts: () => [] },
  rain: { text: "Hujan asid: di bawah pH 5.6, pH hujan yang seimbang dengan CO₂.", facts: () => [['rain', `pH ${A.rain}`], ["[H⁺] berbanding hujan bersih", `kira-kira ${Math.round(M.H_RATIO)}×`]] },
  lakeA: { text: "Sebuah tasik di atas batu kapur: kalsium karbonat terlarut meneutralkan asid.", facts: s => [['pH', ph(M.lakeA(s.c))]] },
  lakeB: { text: "Sebuah tasik di atas granit: sedikit penimbal, jadi asid merendahkan pH-nya.", facts: s => [['pH', ph(M.lakeB(s.c))]] },
  lime: { text: "Batuan dasar batu kapur: kalsium karbonat, yang bertindak balas dengan dan meneutralkan asid.", facts: () => [] },
  granite: { text: "Batuan dasar granit: luluhawa perlahan dan hampir tidak membebaskan karbonat untuk menimbal asid.", facts: () => [] },
  fishA: { text: "Ikan dalam tasik batu kapur: air kekal hampir neutral.", facts: s => [['pH', ph(M.lakeA(s.c))]] },
  fishB: { text: "Ikan dalam tasik granit: apabila pH menurun, spesies hilang, dan di bawah kira-kira pH 5 kebanyakan telur ikan gagal menetas.", facts: s => [['pH', ph(M.lakeB(s.c))], ["ikan tinggal", `${M.FISH.filter(l => M.lakeB(s.c) > l).length} of ${M.FISH.length}`]] },
  source: { text: `Punca yang kuat: ${N.L0} dB pada ${N.r0} m dalam contoh ini.`, facts: () => [["pendedahan selamat", `${Math.round(M.safeHours(N.L0) * 60)} min`]] },
  rings: { text: "Muka gelombang merebak dari punca. Tenaga bunyi yang sama meliputi kawasan yang lebih besar apabila bergerak, jadi ia lebih perlahan di tempat yang lebih jauh.", facts: () => [["setiap penggandaan", `−${F(M.PER_DOUBLE)} dB`]] },
  nline: { text: "Aras bunyi melawan jarak, dengan jarak digandakan pada setiap langkah: garis lurus yang menurun kira-kira 6 dB setiap langkah.", facts: s => { const r = 2 ** M.noiseLog2(s.c); return [['distance', `${F(r)} m`], ['level', `${F(M.level(r))} dB`]]; } },
  limit: { text: `Had yang disyorkan NIOSH: ${N.limit} dBA selama ${N.hours} jam. Di dalam kawasan merah, aras melebihinya.`, facts: () => [["dicapai pada", `${F(M.R_LIMIT)} m`]] },
  ear: { text: "Pendengar yang berjalan menjauhi punca.", facts: s => { const L = M.level(2 ** M.noiseLog2(s.c)); return [['level', `${F(L)} dB`], ["selamat selama", L > N.limit ? `${F(M.safeHours(L))} h` : `${N.hours} j atau lebih`]]; } },
  bird: { text: "Burung penyanyi: bunyi bising lalu lintas dan mesin menutup nyanyiannya, jadi pasangan dan pesaing mendengarnya kurang jelas.", facts: () => [['distance', `${N.bird} m`], ["bunyi bising di sana", `${F(M.level(N.bird), 0)} dB`]] },
};
