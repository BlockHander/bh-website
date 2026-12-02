// The chapter, page by page (one per topic of Period 8 in the College Board's Course and Exam Description, fall 2026):
// text on the left; for the figure, the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const k = x => Math.round(x).toLocaleString('en-US');
const pct = (a, b) => Math.round(100 * (a / b - 1));
const yr = t => Math.floor(t);
const reg = st => M.REG[st];
const W = M.WARHEADS;

export const PAGES = [
  {
    kicker: "Tempoh 8", title: "Perang Dingin dan hak sivil", sub: '1945–1980',
    body: `
      <p class="lede">Amerika Syarikat keluar daripada Perang Dunia Kedua sebagai negara terkaya dan terkuat di dunia, dan menghabiskan tiga puluh lima tahun berikutnya cuba memimpin dunia yang berpecah sambil berbalah di dalam negara tentang siapa yang sepenuhnya termasuk dalam demokrasi Amerika.</p>
      <p>Rajah ini ialah dunia dari ${M.SCN.world.y0} hingga ${M.SCN.world.y1}. Pakatan zaman perang dengan Kesatuan Soviet berpecah dalam masa dua tahun. Merah ialah Amerika Syarikat dan sekutu yang diikatnya melalui perjanjian; biru ialah Kesatuan Soviet, negara-negara blok itu dan kerajaan komunis yang lain; gelap ialah dunia <b>berkecuali</b>. Pin ialah krisis, satu demi satu, ketika kedua-dua pihak hampir berperang atau berperang melalui pihak lain.</p>
      <p>College Board menyusun tempoh ini mengikut tiga konsep utama:</p>
      <table class="data">
        <tr><th>konsep utama</th><th>secara ringkas</th></tr>
        <tr><td>8.1 Perang Dingin</td><td>Menghadapi dunia pascaperang yang tidak menentu, AS menegaskan kepimpinan global: <b>pembendungan</b> komunisme, ekonomi dunia pasaran bebas, sistem keselamatan antarabangsa, dengan akibat yang mendalam di dalam dan luar negara. Dasar Perang Dingin mencetuskan perbahasan tentang kuasa persekutuan dan kebebasan sivil.</td></tr>
        <tr><td>8.2 Hak dan liberalisme</td><td>Gerakan baharu untuk hak sivil, dan usaha liberal untuk memperluas peranan kerajaan, mencetuskan reaksi politik dan budaya di kiri dan kanan.</td></tr>
        <tr><td>8.3 Kemakmuran dan perubahan</td><td>Pertumbuhan ekonomi pascaperang dan perubahan penduduk (ledakan bayi, pinggir bandar, Sun Belt) mengubah masyarakat, politik dan budaya, dan mencetuskan perbahasan moral dan politik yang tajam.</td></tr>
      </table>
      <p><b>Konteks.</b> Tempoh ini bermula dengan penyelesaian 1945: Yalta dan Potsdam meninggalkan tentera Soviet di Eropah Timur dan Jerman dibahagi kepada zon; Pertubuhan Bangsa-Bangsa Bersatu ditubuhkan; bom atom telah digunakan. New Deal membuatkan rakyat Amerika mengharapkan kerajaan persekutuan yang aktif, dan perang telah menghantar orang Afrika Amerika, orang Mexico Amerika dan wanita ke dalam angkatan tentera dan industri perang, lalu meningkatkan tuntutan yang dinamakan oleh kempen “Double V”: kemenangan di luar negara dan di dalam negara.</p>
      <p>Tempoh ini berakhir pada 1980 dengan suasana yang berbeza: selepas Vietnam, Watergate dan kejutan minyak, kepercayaan terhadap kerajaan telah merosot, konsensus liberal telah retak, dan gerakan konservatif bersedia merebut kuasa.</p>`,
    cam: { target: [ST.world, 0, 1.2], az: 0, el: 58, dist: 98 }, lit: 'hot', look: {}, scene: 'world',
    fig: "Dunia berpecah kepada blok, 1945–1980",
  },
  {
    kicker: '8.2', title: "Perang Dingin dari 1945 hingga 1980", sub: "pembendungan, di Eropah dan di Korea",
    body: `
      <p class="lede">Perang Dingin ialah persaingan antara Amerika Syarikat dan Kesatuan Soviet untuk kuasa dan pengaruh yang tidak pernah menjadi perang langsung antara mereka, tetapi berayun antara konfrontasi, perang melalui pihak lain, dan tempoh hidup bersama.</p>
      <p><b>Pembendungan.</b> Dalam “Long Telegram” dari Moscow (Februari 1946, kira-kira 5,300 patah perkataan) dan sebuah rencana bertandatangan “X” (1947), diplomat <b>George Kennan</b> berhujah bahawa pengembangan Soviet harus dihadapi dengan tekanan balas yang tegas di mana-mana ia menolak. Churchill telah pun bercakap tentang “tirai besi” merentasi Eropah (Mac 1946).</p>
      <table class="data">
        <tr><th>tahun</th><th>langkah</th><th>apa yang dilakukannya</th></tr>
        <tr><td>1947</td><td><b>Doktrin Truman</b></td><td>$${M.TRUMAN.aid} juta untuk Greece, yang memerangi pemberontakan diketuai komunis, dan Turki, yang ditekan oleh USSR: AS akan menyokong “bangsa-bangsa bebas” yang menentang penaklukan</td></tr>
        <tr><td>1947</td><td>Akta Keselamatan Negara</td><td>menubuhkan Jabatan Pertahanan, Majlis Keselamatan Negara dan CIA</td></tr>
        <tr><td>1948–52</td><td><b>Pelan Marshall</b></td><td>kira-kira $${(M.MARSHALL_TOTAL / 1000).toFixed(1)} bilion untuk membina semula Eropah Barat dan melemahkan parti komunis di sana; Soviet menolaknya untuk blok mereka</td></tr>
        <tr><td>1948–49</td><td><b>Jambatan Udara Berlin</b></td><td>apabila Stalin menyekat Berlin Barat, AS dan Britain membekalkannya melalui udara: kira-kira ${M.BERLIN.tons} juta tan dalam kira-kira ${k(M.BERLIN.flights)} penerbangan</td></tr>
        <tr><td>1949</td><td><b>NATO</b></td><td>pakatan ketenteraan masa aman pertama AS: serangan ke atas satu ahli ialah serangan ke atas semua</td></tr>
        <tr><td>1950</td><td><b>NSC-68</b></td><td>pelan rahsia untuk melipat tigakan perbelanjaan pertahanan dan membina kekuatan konvensional dan nuklear</td></tr>
      </table>
      <p>Pada 1949 Kesatuan Soviet menguji bom atom dan komunis memenangi perang saudara China. Pada Jun 1950 Korea Utara menyerang Selatan. <b>Perang Korea</b> dilancarkan di bawah bendera Pertubuhan Bangsa-Bangsa Bersatu: selepas Utara sampai ke <b>perimeter Pusan</b>, MacArthur mendarat di <b>Inchon</b> (15 September) dan mara ke Yalu, sehingga China masuk dan menolak pasukan PBB kembali. Truman memecat MacArthur kerana secara terbuka menuntut perang yang lebih luas, dan perang itu menjadi buntu berhampiran selari ke-38 sehingga gencatan senjata ${M.monthOf(M.KOREA.armistice).replace(/^\w+/, 'July')}. Kira-kira ${k(M.KOREA.usDead)} rakyat Amerika terkorban di medan itu. Ia ialah <b>perang terhad</b> untuk matlamat terhad, dan ia mententerakan pembendungan di Asia.</p>
      <p><b>Turun naik.</b> “New Look” Eisenhower bergantung pada senjata nuklear (“pembalasan besar-besaran”); Soviet menjawab NATO dengan <b>Pakta Warsaw</b> (1955). Selepas Stalin meninggal, Khrushchev bercakap tentang “hidup bersama secara aman,” tetapi krisis menyusul: Hungary (1956), Sputnik (1957), U-2 (1960), <b>Tembok Berlin</b> (1961), krisis peluru berpandu Cuba (1962). Kennedy menjawab dengan “tindak balas fleksibel.” Di bawah Nixon dan Kissinger datang <b>détente</b>: Nixon di China dan perjanjian senjata SALT I (1972), Perjanjian Helsinki (1975). Ia berakhir dengan pencerobohan Soviet ke atas Afghanistan pada Disember 1979.</p>`,
    cam: { target: [ST.europe + 2.2, 0.3, 0.6], az: 0, el: 54, dist: 66 }, lit: 'un', look: {}, scene: 'europe',
    fig: "Pembendungan: Eropah dan Korea, 1947–1955",
  },
  {
    kicker: '8.3', title: "Ketakutan Merah", sub: "memburu komunis di dalam negara, 1947–1954",
    body: `
      <p class="lede">Ketakutan terhadap komunisme di luar negara menjadi pemburuan komunis di dalam negara. Kedua-dua parti menyokong pembendungan komunisme; rakyat Amerika berbalah tentang sejauh mana kerajaan boleh pergi dalam mendedahkan orang yang disyaki komunis tanpa memusnahkan kebebasan yang dipertahankannya.</p>
      <p><b>Punca.</b> Pengintipan Soviet itu benar: pengintip telah menyampaikan rahsia atom, dan bom Soviet (1949), “kehilangan” China (1949) dan Perang Korea (1950) membuatkan bahaya terasa dekat. Ahli politik mendapati bahawa menuduh lawan “lembut terhadap komunisme” memenangi undi.</p>
      <table class="data">
        <tr><th>tahun</th><th>peristiwa</th></tr>
        <tr><td>1947</td><td><b>Perintah Eksekutif 9835</b> Truman menubuhkan semakan kesetiaan ke atas pekerja persekutuan</td></tr>
        <tr><td>1947</td><td><b>Jawatankuasa Dewan Perwakilan mengenai Kegiatan Tidak Amerika</b> (HUAC, jawatankuasa tetap sejak 1945, ditubuhkan 1938) menyiasat Hollywood; <b>Hollywood Ten</b> enggan menjawab, dipenjarakan dan disenaraihitamkan</td></tr>
        <tr><td>1948–50</td><td>Whittaker Chambers menuduh <b>Alger Hiss</b>, bekas pegawai Jabatan Negara; Hiss disabitkan kerana sumpah palsu (1950)</td></tr>
        <tr><td>1950</td><td>Di Wheeling, West Virginia, Senator <b>Joseph McCarthy</b> mendakwa memegang senarai komunis dalam Jabatan Negara</td></tr>
        <tr><td>1950</td><td><b>Akta Keselamatan Dalam Negeri McCarran</b> mewajibkan kumpulan komunis mendaftar, diluluskan walaupun Truman menggunakan veto</td></tr>
        <tr><td>1951</td><td><i>Dennis v. United States</i> mengekalkan sabitan pemimpin Parti Komunis di bawah Akta Smith</td></tr>
        <tr><td>1953</td><td>Julius dan Ethel <b>Rosenberg</b> dihukum bunuh kerana pengintipan atom; Perintah Eksekutif 10450 Eisenhower melarang “penyelewengan seksual” daripada pekerjaan persekutuan: <b>Lavender Scare</b> menyingkirkan beribu-ribu lelaki gay dan lesbian daripada kerja kerajaan</td></tr>
        <tr><td>1954</td><td><b>Pendengaran Army–McCarthy</b> yang disiarkan di televisyen (${M.HEARINGS.days} hari); Senat mencela McCarthy, ${M.CENSURE.yes}–${M.CENSURE.no}</td></tr>
      </table>
      <p><b>Kesan.</b> Beribu-ribu hilang pekerjaan atas bukti yang nipis atau rahsia; guru dan pegawai menandatangani sumpah setia; kesatuan memecat cawangan yang diketuai komunis; penghibur disenaraihitamkan. Apa-apa bantahan, termasuk aktivisme hak sivil (Paul Robeson kehilangan pasportnya), boleh dicap sebagai subversif.</p>
      <p><b>Perbahasan.</b> “Declaration of Conscience” (1950) Senator Republikan <b>Margaret Chase Smith</b> mempertahankan “hak untuk mengkritik, hak untuk berpegang pada kepercayaan yang tidak popular, hak untuk membantah.” Eisenhower tidak menyukai McCarthy tetapi mengelak menentangnya secara terbuka. Di televisyen, peguam tentera Joseph Welch bertanya kepada McCarthy, “Have you no sense of decency?” dan sokongan kepada McCarthy runtuh.</p>
      <p>Rajah ini ialah sebuah bilik pendengaran. Setiap kerusi penonton bertukar merah apabila orangnya dinamakan, lebih pantas selepas 1950; kamera televisyen tiba pada 1954, dan dengan celaan itu senator tersebut jatuh.</p>`,
    cam: { target: [ST.red, 0.9, 0.4], az: 0, el: 30, dist: 31 }, lit: 'named', look: {}, scene: 'red',
    fig: "Pendengaran Ketakutan Merah",
  },
  {
    kicker: '8.4', title: "Ekonomi selepas 1945", sub: "pertumbuhan, pinggir bandar dan Sun Belt",
    body: `
      <p class="lede">Selama satu generasi selepas 1945, ekonomi Amerika berkembang lebih pantas dan menyebarkan hasilnya lebih meluas berbanding sebelum ini: sektor swasta yang berkembang pesat, perbelanjaan persekutuan, ledakan bayi dan teknologi baharu saling menyuburkan.</p>
      <table class="data">
        <tr><th>punca</th><th>contoh</th></tr>
        <tr><td>sektor swasta</td><td>kereta, aeroangkasa, bahan kimia, elektronik; kredit pengguna (kad Diners Club, 1950); kontrak kesatuan yang mengaitkan gaji dengan produktiviti</td></tr>
        <tr><td>perbelanjaan persekutuan</td><td><b>GI Bill</b> (1944): kira-kira ${M.GIBILL.users} juta veteran menggunakan faedah pendidikan atau latihannya menjelang 1956, dan ia menjamin pinjaman rumah; perbelanjaan pertahanan Perang Dingin; <b>Federal-Aid Highway Act</b> (1956): kira-kira ${k(M.HIGHWAY.miles)} batu lebuh raya antara negeri, $${M.HIGHWAY.bn} bilion dibenarkan, ${M.HIGHWAY.share}% ditanggung persekutuan; National Defense Education Act (1958) selepas Sputnik</td></tr>
        <tr><td><b>ledakan bayi</b></td><td>kelahiran meningkat daripada ${M.births(1945).toFixed(2)} juta (1945) kepada kemuncak ${M.births(M.BOOM.peak).toFixed(2)} juta (${M.BOOM.peak}); kira-kira 76 juta rakyat Amerika dilahirkan dari ${M.BOOM.from} hingga ${M.BOOM.to}, pasaran untuk rumah, sekolah dan barangan</td></tr>
        <tr><td>teknologi</td><td>televisyen, komputer, pesawat jet, penyaman udara, vaksin polio</td></tr>
      </table>
      <p><b>Pinggir bandar.</b> Gadai janji Pentadbiran Perumahan Persekutuan dan VA menjadikan sebuah rumah lebih murah daripada sewa bagi berjuta-juta keluarga kulit putih. William Levitt membina <b>Levittown</b>, New York, secara besar-besaran: ${k(M.LEVITTOWN.houses)} buah rumah, ${M.LEVITTOWN.from}–${M.LEVITTOWN.to}. Program yang sama <b>meredline</b> kejiranan kulit hitam, dan pajakan Levittown melarang pembeli kulit hitam; <i>Shelley v. Kraemer</i> (1948) menjadikan perjanjian perkauman tidak boleh dikuatkuasakan di mahkamah, tetapi diskriminasi berterusan sehingga Akta Perumahan Adil 1968. Bandar-bandar kehilangan penduduk, pekerjaan dan cukai.</p>
      <p><b>Sun Belt.</b> Kilang dan pangkalan pertahanan, penyaman udara, tanah murah dan cukai rendah menarik orang dan industri ke Selatan dan Barat. Mobiliti sosial dan pendidikan tinggi meningkat bersama: pendaftaran kolej melonjak dengan GI Bill dan universiti negeri.</p>
      <table class="data">
        <tr><th>negeri</th><th>1950</th><th>1980</th><th>pertumbuhan</th></tr>
        ${[...M.SUNBELT, ...M.RUSTBELT].map(st => `<tr><td>${st}</td><td>${M.POP[st][0].toFixed(2)} J</td><td>${M.POP[st][1].toFixed(2)} J</td><td>+${pct(M.POP[st][1], M.POP[st][0])}%</td></tr>`).join('')}
      </table>
      <p>Menjelang 1980 Sun Belt menjadi kuasa politik: pinggir bandarnya menjadi pangkalan konservatisme baharu.</p>
      <p>Rajah ini menaikkan setiap negeri mengikut pertumbuhannya sepanjang tiga dekad (merah, Sun Belt; biru, negeri perindustrian yang lebih lama), melukis lebuh raya antara negeri utama, dan di belakangnya, kelahiran setahun.</p>`,
    cam: { target: [ST.na - 1, 2.2, -2.6], az: 0, el: 40, dist: 64 }, lit: 'sunbelt', look: { sun: 1 }, scene: 'sun',
    fig: "Sun Belt, lebuh raya antara negeri, ledakan bayi",
  },
  {
    kicker: '8.5', title: "Budaya selepas 1945", sub: "budaya massa dan pengkritiknya",
    body: `
      <p class="lede">Budaya massa menjadi lebih seragam pada tahun-tahun pascaperang: rancangan televisyen yang sama, barangan beriklan yang sama, rumah pinggir bandar yang sama. Keseragaman itu mencetuskan cabaran daripada artis, intelektual dan golongan muda yang memberontak.</p>
      <p><b>Televisyen</b> ialah enjinnya. Pada ${M.TV[3][0]}, ${M.TV[3][1]}% isi rumah Amerika mempunyai set; menjelang ${M.TV[14 - 1][0]}, ${M.TV[14 - 1][1]}%. Rancangan rangkaian seperti <i>I Love Lucy</i> dan <i>Leave It to Beaver</i> menampilkan keluarga kulit putih, kelas pertengahan dan pinggir bandar dengan bapa yang bekerja dan ibu suri rumah, dan pengiklanan menjual produk yang menyertainya. Penganutan agama meningkat (perang salib Billy Graham; “under God” ditambah pada Ikrar Taat Setia, 1954), sebahagiannya sebagai jawapan kepada “komunisme tanpa Tuhan.”</p>
      <p>Cita-cita rumah tangga itu tidak sepadan dengan setiap kehidupan: berjuta-juta wanita berkahwin bekerja untuk gaji, dan pinggir bandar yang ditunjukkan televisyen mengecualikan kebanyakan keluarga kulit hitam dan Latino.</p>
      <table class="data">
        <tr><th>cabaran</th><th>contoh</th></tr>
        <tr><td><b>Beats</b></td><td>Allen Ginsberg, “Howl” (1956); Jack Kerouac, <i>On the Road</i> (1957); Lawrence Ferlinghetti: spontaniti, perjalanan, penghinaan terhadap pengikutan dan konsumerisme</td></tr>
        <tr><td><b>rock ’n’ roll</b></td><td>berakar pada rhythm and blues orang kulit hitam: Chuck Berry, Little Richard, Elvis Presley (di <i>The Ed Sullivan Show</i>, 1956); pasaran remaja yang merentasi garis kaum merisaukan ibu bapa</td></tr>
        <tr><td>pengkritik</td><td>John Kenneth Galbraith, <i>The Affluent Society</i> (1958): kekayaan swasta di tengah pengabaian awam; David Riesman, <i>The Lonely Crowd</i> (1950); William Whyte, <i>The Organization Man</i> (1956)</td></tr>
        <tr><td>filem dan novel</td><td><i>The Catcher in the Rye</i> (1951), <i>Rebel Without a Cause</i> (1955)</td></tr>
        <tr><td>rakyat Amerika gay</td><td><b>Mattachine Society</b> (1950; kenyataan tujuannya, 1951) dan Daughters of Bilitis (1955): pertubuhan “homofil” kekal yang pertama</td></tr>
        <tr><td>norma seksual</td><td>laporan Alfred Kinsey (1948, 1953) menunjukkan betapa jauh tingkah laku menyimpang daripada moral rasmi</td></tr>
      </table>
      <p>Cabaran ini kecil pada 1950-an, tetapi menyediakan budaya belia, budaya tandingan dan gerakan hak gay pada 1960-an.</p>
      <p>Dalam rajah, sebuah jalan di Levittown: setiap bumbung mendapat antena apabila bahagian negara isi rumahnya mempunyai set, dan di belakangnya bahagian itu melukis dirinya.</p>`,
    cam: { target: [ST.levit, 1.8, 1.2], az: 0, el: 30, dist: 37 }, lit: 'antennas', look: {}, scene: 'levit',
    fig: "Jalan di Levittown, dan televisyen",
  },
  {
    kicker: '8.6', title: "Langkah awal gerakan hak sivil", sub: "1940-an dan 1950-an",
    body: `
      <p class="lede">Berusaha memenuhi janji Pembinaan Semula, aktivis hak sivil memenangi kemenangan undang-undang dan politik terhadap pengasingan kaum pada 1940-an dan 1950-an, tetapi kemajuan ke arah kesamarataan perlahan dan mendapat tentangan sengit.</p>
      <p><b>Ketiga-tiga cabang</b> bertindak, didesak oleh aktivis.</p>
      <table class="data">
        <tr><th>cabang</th><th>tindakan</th></tr>
        <tr><td>presiden</td><td>jawatankuasa Truman, <i>To Secure These Rights</i> (1947); <b>Perintah Eksekutif 9981</b> (1948) menghapuskan pengasingan kaum dalam angkatan tentera (lengkap dalam praktik semasa Perang Korea); Eisenhower menghantar Divisyen Udara ke-101 ke Little Rock (1957)</td></tr>
        <tr><td>mahkamah</td><td>peguam NAACP, Charles Hamilton Houston dan <b>Thurgood Marshall</b>: <i>Smith v. Allwright</i> (1944, pemilihan utama kulit putih); <i>Sweatt v. Painter</i> dan <i>McLaurin</i> (1950, sekolah siswazah); <b><i>Brown v. Board of Education</i></b> (17 Mei 1954): “separate educational facilities are inherently unequal,” membatalkan <i>Plessy</i> bagi sekolah awam, 9–0; <i>Brown II</i> (1955): hapuskan pengasingan kaum “with all deliberate speed”</td></tr>
        <tr><td>Kongres</td><td><b>Akta Hak Sivil 1957</b>, yang pertama sejak Pembinaan Semula: Suruhanjaya Hak Sivil dan bahagian hak sivil dalam Jabatan Kehakiman</td></tr>
      </table>
      <p>Orang Mexico Amerika berjuang dengan cara yang sama: <i>Mendez v. Westminster</i> (1947) menamatkan pengasingan kanak-kanak Mexico Amerika di sekolah California, dan <i>Hernandez v. Texas</i> (1954) memutuskan bahawa Pindaan Keempat Belas melindungi orang Mexico Amerika daripada dikecualikan daripada juri. Jackie Robinson memecahkan garis warna besbol pada 1947.</p>
      <p><b>Tentangan.</b> Pemimpin kulit putih Selatan menjawab dengan “tentangan besar-besaran”: ${M.MANIFESTO.signers} ahli Kongres menandatangani <b>Southern Manifesto</b> (1956) menentang <i>Brown</i>. Pembunuhan <b>Emmett Till</b> yang berumur empat belas tahun di Mississippi (1955), dan pilihan ibunya untuk keranda terbuka, mengejutkan negara.</p>
      <p><b>Montgomery.</b> Pada 1 Disember 1955, <b>Rosa Parks</b>, setiausaha NAACP tempatan, enggan menyerahkan tempat duduknya (Claudette Colvin yang berumur lima belas tahun telah melakukan perkara yang sama pada Mac itu). Penduduk kulit hitam, yang diatur oleh Women’s Political Council pimpinan Jo Ann Robinson dan diketuai oleh Rev. <b>Martin Luther King Jr.</b> yang muda, memboikot bas selama ${M.BOYCOTT.days} hari, berjalan kaki dan berkongsi kenderaan, sehingga <i>Browder v. Gayle</i> membatalkan pengasingan kaum di bas. King dan yang lain menubuhkan <b>Southern Christian Leadership Conference</b> (1957) untuk menyebarkan bantahan tanpa kekerasan.</p>
      <p><b>Little Rock.</b> Pada September 1957 Gabenor Orval Faubus menggunakan Pengawal Kebangsaan untuk menghalang sembilan pelajar kulit hitam daripada Central High School. Eisenhower, yang bukan pejuang hak sivil, memfederalkan Pengawal itu dan menghantar pasukan payung terjun untuk mengiringi <b>Little Rock Nine</b>.</p>`,
    cam: { target: [ST.rights - 0.2, 0.7, 1.3], az: 0, el: 34, dist: 39 }, lit: 'boycott', look: {}, scene: 'rights',
    fig: "Montgomery dan Little Rock",
  },
  {
    kicker: '8.7', title: "Amerika sebagai kuasa dunia", sub: "dunia ketiga, senjata, di ambang perang",
    body: `
      <p class="lede">Perang Dingin merebak ke setiap benua. Kedua-dua pihak memikat negara baharu yang lahir daripada dekolonisasi, yang ramai enggan memilih; di Amerika Latin, Amerika Syarikat menyokong kerajaan bukan komunis walau apa pun komitmen mereka terhadap demokrasi; dan rakyat Amerika berbalah tentang kos senjata nuklear yang besar.</p>
      <table class="data">
        <tr><th>rantau</th><th>tindakan AS</th></tr>
        <tr><td>Amerika Latin</td><td>rampasan kuasa disokong CIA terhadap presiden Guatemala yang dipilih, Jacobo Árbenz (1954); pencerobohan <b>Teluk Babi</b> yang gagal oleh kira-kira ${k(M.BAY_OF_PIGS.exiles)} buangan Cuba terlatih CIA (1961); Alliance for Progress (1961); tentera ke Republik Dominican (1965); sokongan untuk rampasan kuasa terhadap Salvador Allende di Chile (1973)</td></tr>
        <tr><td>Timur Tengah</td><td>rampasan kuasa disokong CIA terhadap Mohammad Mosaddegh di Iran (1953), memulihkan shah; dalam <b>krisis Suez</b> (1956) Eisenhower memaksa Britain, Perancis dan Israel berundur dari Mesir; <b>Doktrin Eisenhower</b> (1957) menjanjikan bantuan menentang komunisme, dan Marin mendarat di Lubnan (1958); Carter menjadi orang tengah bagi Perjanjian Camp David antara Mesir dan Israel (1978)</td></tr>
        <tr><td>Afrika dan Asia</td><td>negara baharu (Ghana, 1957; tujuh belas di Afrika pada 1960) dipikat dengan bantuan dan Peace Corps (1961); ramai menyertai <b>gerakan berkecuali</b> (Belgrade, 1961); persaingan Perang Dingin mencetuskan perang di Congo dan Angola</td></tr>
      </table>
      <p><b>Krisis peluru berpandu Cuba.</b> Pada Oktober 1962 pesawat peninjau Amerika menemui peluru berpandu Soviet di Cuba. Pada 22 Oktober Kennedy memberitahu negara tentang peluru berpandu jarak sederhana “capable of carrying a nuclear warhead for a distance of more than 1,000 nautical miles” dan tentang tapak untuk peluru berpandu “capable of traveling more than twice as far.” Beliau mengenakan <b>kuarantin</b> laut. Selepas ${M.CRISIS.days} hari Khrushchev bersetuju mengeluarkan peluru berpandu itu sebagai balasan janji AS tidak menyerang Cuba dan, secara rahsia, penarikan peluru berpandu AS dari Turki. Talian terus dan Perjanjian Larangan Ujian Terhad (1963) menyusul.</p>
      <p><b>Senjata dibahaskan.</b> AS membina arsenal lebih daripada ${k(Math.floor(W.us[6][1] / 1000) * 1000)} hulu ledak menjelang pertengahan 1960-an; Soviet memintasinya sekitar 1978. Ahli strategi bercakap tentang <b>kemusnahan saling terjamin</b>; pengkritik seperti SANE (1957) berkempen menentang ujian. Ketika meninggalkan jawatan, Eisenhower memberi amaran terhadap “the acquisition of unwarranted influence, whether sought or unsought, by the <b>military-industrial complex</b>.”</p>
      <table class="data">
        <tr><th>hulu ledak</th>${[1950, 1960, 1970, 1980].map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>Amerika Syarikat</td>${[1950, 1960, 1970, 1980].map(y => `<td>${k(M.interp(W.us, y))}</td>`).join('')}</tr>
        <tr><td>Kesatuan Soviet</td>${[1950, 1960, 1970, 1980].map(y => `<td>${k(M.interp(W.su, y))}</td>`).join('')}</tr>
      </table>
      <p class="note">Hulu ledak: Norris dan Kristensen, <i>Bulletin of the Atomic Scientists</i> (2010).</p>`,
    cam: { target: [ST.na + 3, 2.2, -1.6], az: 0, el: 42, dist: 58 }, lit: 'ranges', look: { cuba: 1 }, scene: 'cuba',
    fig: "Peluru berpandu di Cuba, dan arsenal",
  },
  {
    kicker: '8.8', title: "Perang Vietnam", sub: "perang terpanjang pembendungan",
    body: `
      <p class="lede">Amerika Syarikat berperang di Vietnam untuk membendung komunisme di Asia; komunis Vietnam berperang untuk menyatukan negara mereka dan menamatkan pemerintahan asing. Perang itu memecahbelahkan rakyat Amerika dan mencetuskan perdebatan berpanjangan tentang kuasa presiden untuk mengisytiharkan perang.</p>
      <p><b>Asal usul.</b> Viet Minh pimpinan <b>Ho Chi Minh</b>, golongan komunis dan nasionalis, berperang dengan Perancis demi kemerdekaan; AS membayar sebahagian besar kos perang Perancis. Selepas kekalahan Perancis di Dien Bien Phu, <b>Perjanjian Geneva</b> (1954) membahagikan Vietnam pada selari ke-17 sehingga pilihan raya yang dijadualkan pada 1956. Eisenhower, yang menjelaskan taruhannya melalui <b>teori domino</b>, menyokong Vietnam Selatan di bawah <b>Ngo Dinh Diem</b>, yang menolak pilihan raya itu. <b>Barisan Pembebasan Kebangsaan</b> (Viet Cong) bangkit menentang kerajaan Diem yang menindas (1960), dibekalkan melalui Lorong Ho Chi Minh.</p>
      <table class="data">
        <tr><th>tahun</th><th>peningkatan dan penarikan balik</th></tr>
        <tr><td>1961–63</td><td>Kennedy menaikkan jumlah penasihat daripada kira-kira ${k(M.troopsAt(1961) * 1000)} kepada kira-kira ${k(M.troopsAt(1964) * 1000)}; Diem dibunuh dalam rampasan kuasa (November 1963)</td></tr>
        <tr><td>1964</td><td><b>Resolusi Teluk Tonkin</b> (Dewan Perwakilan ${M.VIET.tonkinHouse.join('–')}, Senat ${M.VIET.tonkinSenate.join('–')}): Kongres membenarkan Johnson menggunakan kekerasan sesuka hatinya</td></tr>
        <tr><td>1965–68</td><td>pengeboman Utara (Rolling Thunder) dan tentera darat: ${k(M.troopsAt(1966) * 1000)} menjelang akhir 1965, ${k(M.troopsAt(1969) * 1000)} menjelang akhir 1968 (kemuncak kira-kira ${k(M.PEAK.troops * 1000)}, April 1969)</td></tr>
        <tr><td>1968</td><td><b>Serangan Tet</b>: kekalahan tentera bagi komunis tetapi kejutan politik; Johnson tidak akan bertanding lagi; pembunuhan beramai-ramai My Lai</td></tr>
        <tr><td>1969–73</td><td><b>Vietnamisasi</b> Nixon menarik keluar rakyat Amerika sambil mengebom lebih hebat, menyerang Kemboja (1970); <b>Pentagon Papers</b> (1971) menunjukkan pegawai telah mengelirukan orang ramai; <b>Perjanjian Damai Paris</b> (Januari 1973)</td></tr>
        <tr><td>1975</td><td>Vietnam Utara menakluki Selatan: Saigon jatuh pada 30 April</td></tr>
      </table>
      <p>Kira-kira ${k(M.VIET.usDead)} rakyat Amerika terkorban; kematian orang Vietnam mencecah jutaan, dengan ratusan ribu lagi di Laos dan Kemboja.</p>
      <p><b>Kuasa eksekutif.</b> Dua presiden melancarkan perang yang tidak diisytiharkan, dan jurang antara keyakinan rasmi dengan berita, iaitu “jurang kredibiliti”, menghakis kepercayaan terhadap kerajaan. Kongres memansuhkan Resolusi Tonkin (1971) dan meluluskan <b>Resolusi Kuasa Perang</b> (1973) walaupun Nixon mengvetonya: presiden mesti melapor dalam masa 48 jam dan menarik balik pasukan dalam masa 60 hari (paling lama 90) tanpa kelulusan Kongres.</p>
      <p>Rajah: Utara (biru) dan Selatan (merah) dari 1954, lorong itu, bandar-bandar yang diserang semasa Tet, satu blok merah bagi setiap 50,000 rakyat Amerika, kejatuhan Selatan pada 1975, dan angka tentera di sebaliknya.</p>`,
    cam: { target: [ST.viet, 2.0, -1.4], az: 0, el: 46, dist: 54 }, lit: 'usforces', look: {}, scene: 'viet',
    fig: "Vietnam, 1954–1975",
  },
  {
    kicker: '8.9', title: "Masyarakat Besar", sub: "liberalisme di puncak kegemilangan",
    body: `
      <p class="lede">Menjelang pertengahan 1960-an, liberalisme, yang dibina atas antikomunisme di luar negara dan keyakinan teguh bahawa kerajaan boleh menyelesaikan masalah sosial di dalam negara, mencapai kemuncaknya. <b>Masyarakat Besar</b> Lyndon Johnson menggunakan undang-undang dan wang persekutuan untuk menamatkan diskriminasi kaum, menghapuskan kemiskinan dan menangani masalah sosial lain.</p>
      <p><b>Kemiskinan di tengah kemewahan.</b> <i>The Other America</i> (1962) karya Michael Harrington menunjukkan puluhan juta orang hidup miskin di Appalachia, Selatan luar bandar dan pusat bandar yang daif. Pada ${M.POVERTY[0][0]}, ${M.POVERTY[0][1]}% rakyat Amerika miskin; antara mereka yang berumur 65 tahun ke atas, ${M.POVERTY_OLD[0][1]}%. “Sempadan Baru” Kennedy mencadangkan program yang kebanyakannya dihalang oleh Kongres; selepas pembunuhannya, Johnson mengisytiharkan “perang tanpa syarat terhadap kemiskinan” (Januari 1964) dan menang besar ke atas Barry Goldwater (${M.ELECTION64.lbj}–${M.ELECTION64.goldwater} undi elektoral, ${M.ELECTION64.pct}% undi) dengan majoriti besar Demokrat di Kongres.</p>
      <table class="data">
        <tr><th>bidang</th><th>undang-undang dan program</th></tr>
        <tr><td>kemiskinan</td><td><b>Akta Peluang Ekonomi</b> (1964): Job Corps, VISTA, Tindakan Komuniti (“penyertaan maksimum yang mungkin” oleh golongan miskin), dan Head Start (1965); kupon makanan</td></tr>
        <tr><td>kesihatan</td><td><b>Medicare</b> (insurans kesihatan untuk mereka yang berumur 65 tahun ke atas, melalui Keselamatan Sosial) dan <b>Medicaid</b> (untuk golongan miskin, ditadbir oleh negeri), 1965</td></tr>
        <tr><td>pendidikan</td><td>Akta Pendidikan Rendah dan Menengah (bantuan persekutuan kepada daerah miskin) dan Akta Pendidikan Tinggi (biasiswa, pinjaman), 1965</td></tr>
        <tr><td>hak</td><td>Akta Hak Sivil (1964), Akta Hak Mengundi (1965), Akta Perumahan Adil (1968)</td></tr>
        <tr><td>bandar, seni, tanah</td><td>Jabatan Perumahan dan Pembangunan Bandar; Endowmen Kebangsaan untuk Seni dan Kemanusiaan; penyiaran awam; Akta Hutan Belantara; undang-undang udara dan air</td></tr>
      </table>
      <p><b>Imigrasi.</b> <b>Akta Imigrasi dan Kewarganegaraan 1965</b> (Hart–Celler) menamatkan kuota asal kebangsaan 1924 yang mengutamakan Eropah utara dan barat, dan memberi keutamaan kepada penyatuan keluarga dan kemahiran. Di luar jangkaan, akta itu membuka jalan kepada imigrasi besar-besaran dari Asia dan Amerika Latin; pelarian Cuba (Akta Penyesuaian Cuba, 1966) dan, selepas 1975, pelarian Vietnam, Laos dan Kemboja menyusul.</p>
      <p><b>Hasil dan pengkritik.</b> Kadar kemiskinan jatuh kepada ${M.point(M.POVERTY, 1973)[1]}% menjelang 1973, dan kepada ${M.povertyOldAt(1980).toFixed(1)}% dalam kalangan warga tua menjelang 1980, dibantu oleh pertumbuhan dan Keselamatan Sosial selain program baharu. Golongan konservatif menyerang kos dan jangkauan kuasa persekutuan; golongan radikal berkata ia terlalu sedikit; dan Perang Vietnam menyedut wang dan perhatian: “senjata dan mentega” menyuburkan inflasi.</p>`,
    cam: { target: [ST.great + 0.2, 1.7, 0.2], az: 0, el: 20, dist: 39 }, lit: 'laws', look: {}, scene: 'great',
    fig: "Masyarakat Besar, dan kemiskinan",
  },
  {
    kicker: '8.10', title: "Gerakan hak sivil Afrika Amerika", sub: "tahun 1960-an",
    body: `
      <p class="lede">Pada 1960-an para aktivis, yang paling menonjol dipimpin oleh Martin Luther King Jr., menggabungkan cabaran undang-undang, tindakan langsung dan bantahan tanpa keganasan untuk memaksa kerajaan persekutuan menamatkan pengasingan kaum yang sah dan melindungi hak mengundi. Penentangan yang berterusan, dan kelajuan perubahan yang perlahan, memperdalam perdebatan tentang tanpa keganasan selepas 1965.</p>
      <table class="data">
        <tr><th>tahun</th><th>kempen</th></tr>
        <tr><td>1960</td><td>empat pelajar duduk bantah di kaunter makan tengah hari di <b>Greensboro</b>; bantahan duduk merebak; Ella Baker membantu menubuhkan <b>Jawatankuasa Penyelaras Tanpa Keganasan Pelajar</b> (SNCC)</td></tr>
        <tr><td>1961</td><td><b>Freedom Rides</b> bersepadu CORE menguji larangan pengasingan kaum dalam perjalanan antara negeri; penunggang dipukul di Anniston, Birmingham dan Montgomery</td></tr>
        <tr><td>1963</td><td><b>Birmingham</b>: anjing polis dan semburan air bomba ke atas kanak-kanak yang berarak; “Surat dari Penjara Birmingham” King; Medgar Evers dibunuh; <b>Perarakan ke Washington</b> (kira-kira ${k(M.MARCH63.crowd)} orang), “I Have a Dream”; empat gadis terbunuh dalam pengeboman gereja</td></tr>
        <tr><td>1964</td><td><b>Freedom Summer</b> mendaftarkan pengundi di Mississippi; tiga pekerja dibunuh; Fannie Lou Hamer dan Parti Demokrat Kebebasan Mississippi mencabar konvensyen parti</td></tr>
        <tr><td>1965</td><td><b>Selma</b>: pasukan polis negeri memukul perarakan di Jambatan Edmund Pettus (“Ahad Berdarah”); perarakan ke Montgomery</td></tr>
      </table>
      <p><b>Tindak balas persekutuan.</b> <b>Akta Hak Sivil 1964</b> (diluluskan walaupun ada filibuster Selatan, penutupan perbahasan ${M.CRA64.cloture.join('–')}) mengharamkan pengasingan di tempat awam dan diskriminasi dalam pekerjaan berdasarkan kaum, warna kulit, agama, jantina atau asal kebangsaan (Tajuk VII, dikuatkuasakan oleh EEOC). <b>Pindaan Kedua Puluh Empat</b> (1964) menamatkan cukai undi dalam pilihan raya persekutuan. <b>Akta Hak Mengundi 1965</b> menggantung ujian literasi dan menghantar pemeriksa persekutuan ke tempat yang kurang separuh orang dewasa telah mendaftar atau mengundi, serta mewajibkan tempat-tempat itu mendapat kelulusan Washington untuk perubahan peraturan mengundi.</p>
      <table class="data">
        <tr><th>pendaftaran bukan kulit putih</th>${Object.keys(M.REG).map(st => `<th>${st}</th>`).join('')}</tr>
        <tr><td>sebelum (1962–64)</td>${Object.keys(M.REG).map(st => `<td>${reg(st)[0]}%</td>`).join('')}</tr>
        <tr><td>selepas (1966–67)</td>${Object.keys(M.REG).map(st => `<td>${reg(st)[1]}%</td>`).join('')}</tr>
      </table>
      <p class="note">Suruhanjaya Hak Sivil A.S., <i>Political Participation</i> (1968).</p>
      <p><b>Mahkamah.</b> Mahkamah Warren memperluas hak dan kebebasan: <i>Bailey v. Patterson</i> (1962, pengangkutan terasing), <i>Gideon v. Wainwright</i> (1963, peguam untuk golongan miskin), <i>Heart of Atlanta Motel</i> (1964, mengesahkan Akta Hak Sivil), <i>Miranda v. Arizona</i> (1966), <i>Loving v. Virginia</i> (1967, perkahwinan antara kaum), <i>Jones v. Mayer</i> (1968, perumahan). Thurgood Marshall menyertai Mahkamah pada 1967.</p>
      <p><b>Perdebatan.</b> <b>Malcolm X</b> menolak integrasi dan tanpa keganasan demi mempertahankan diri dan maruah orang kulit hitam (dibunuh 1965); “<b>Black Power</b>” Stokely Carmichael (1966) dan <b>Parti Black Panther</b> (1966) beralih kepada berdikari dan kawalan komuniti. Rusuhan di Watts (1965), Detroit (1967) dan seratus bandar lain menyusul; <b>Suruhanjaya Kerner</b> (1968) memberi amaran bahawa negara itu “bergerak ke arah dua masyarakat, satu hitam, satu putih.” King, yang beralih kepada isu kemiskinan melalui Kempen Rakyat Miskin, dibunuh pada 4 April 1968.</p>`,
    cam: { target: [ST.na + 3, 2.0, -2.6], az: 0, el: 38, dist: 40 }, lit: 'registration', look: { vote: 1 }, scene: 'vote',
    fig: "Hak mengundi di Selatan, 1960–1968",
  },
  {
    kicker: '8.11', title: "Gerakan hak sivil berkembang", sub: "wanita, Latino, orang asli Amerika, orang Amerika keturunan Asia, orang gay Amerika",
    body: `
      <p class="lede">Gerakan Afrika Amerika menjadi model. Golongan feminis, Latino, orang asli Amerika, orang Amerika keturunan Asia serta aktivis gay dan lesbian meminjam strateginya untuk menuntut kesamarataan undang-undang, ekonomi dan sosial serta pembetulan kezaliman lalu.</p>
      <table class="data">
        <tr><th>gerakan</th><th>tokoh, kumpulan dan kejayaan</th></tr>
        <tr><td><b>wanita</b></td><td>Betty Friedan, <i>The Feminine Mystique</i> (1963), tentang “masalah yang tiada nama”; Akta Gaji Sama (1963); “jantina” dalam Tajuk VII (1964); <b>Pertubuhan Kebangsaan untuk Wanita</b> (1966, Friedan, Pauli Murray); pembebasan wanita (bantahan di Miss America, 1968); Gloria Steinem dan Dorothy Pitman Hughes; Shirley Chisholm, wanita kulit hitam pertama di Kongres (1968) dan calon presiden (1972); <b>Tajuk IX</b> (1972); ERA dihantar kepada negeri-negeri (1972); <i>Roe v. Wade</i> (1973)</td></tr>
        <tr><td><b>Latino</b></td><td>César Chávez, Dolores Huerta dan Larry Itliong: <b>Kesatuan Pekerja Ladang Bersatu</b> serta mogok dan boikot anggur Delano (1965–70); gerakan Chicano: Brown Berets, mogok keluar sekolah di Los Angeles Timur (1968), Moratorium Chicano menentang perang (1970), Parti La Raza Unida; MALDEF (1968); Young Lords (Puerto Rico); Akta Pendidikan Dwibahasa (1968)</td></tr>
        <tr><td><b>orang asli Amerika</b></td><td>menentang “penamatan” status suku: Majlis Belia Indian Kebangsaan (1961, Clyde Warrior); <b>Gerakan Orang Asli Amerika</b> (1968); <b>Alcatraz</b> diduduki 1969–71; Trail of Broken Treaties (1972); <b>Wounded Knee</b> (1973); Akta Penentuan Nasib Sendiri dan Bantuan Pendidikan Orang India (1975)</td></tr>
        <tr><td><b>orang Amerika keturunan Asia</b></td><td>istilah “Asian American” (Yuji Ichioka dan Emma Gee, 1968); mogok Universiti Negeri San Francisco (1968–69) memenangi kolej pengajian etnik pertama; Yuri Kochiyama; kempen pembetulan atas pemenjaraan semasa perang (Perintah Eksekutif 9066 dimansuhkan secara rasmi, 1976)</td></tr>
        <tr><td><b>gay dan lesbian</b></td><td>Frank Kameny, dipecat daripada kerajaan, berpiket menuntut layanan sama rata (1965); pemberontakan <b>Stonewall</b> di New York (Jun 1969), bersama Marsha P. Johnson dan Sylvia Rivera; Barisan Pembebasan Gay; pakar psikiatri berhenti menggelar homoseksualiti sebagai penyakit (1973); Harvey Milk dipilih di San Francisco (1977)</td></tr>
      </table>
      <p><b>Norma seksual.</b> Golongan feminis dalam budaya tandingan menolak nilai ibu bapa mereka dan mendesak perubahan norma seksual, dibantu oleh pil perancang kehamilan (1960) dan <i>Griswold v. Connecticut</i> (1965).</p>
      <p><b>Kesinambungan dan had.</b> Setiap gerakan memenangi undang-undang dan keputusan mahkamah lebih cepat daripada perubahan pendapatan, sekolah atau kejiranan, dan setiap satunya berpecah antara golongan sederhana dan radikal, seperti gerakan Afrika Amerika.</p>
      <p>Rajah ini menyusun gerakan-gerakan itu bersebelahan sebagai lorong pada satu garis masa, dengan perjuangan kebebasan Afrika Amerika (gelap) di hadapan.</p>`,
    cam: { target: [ST.expand - 3.2, 0.2, -0.4], az: 0, el: 52, dist: 64 }, lit: 'women', look: {}, scene: 'expand',
    fig: "Gerakan-gerakan itu, 1960–1980",
  },
  {
    kicker: '8.12', title: "Budaya belia 1960-an", sub: "Kiri Baru, gerakan antiperang dan budaya tandingan",
    body: `
      <p class="lede">Generasi baby boom meningkat dewasa pada 1960-an. Ramai anak muda menolak nilai politik, sosial dan ekonomi ibu bapa mereka; Perang Vietnam menjadikan bantahan mereka gerakan antiperang terbesar dalam sejarah Amerika.</p>
      <p><b>Kiri Baru.</b> <b>Pernyataan Port Huron</b> Pelajar untuk Masyarakat Demokratik (1962, terutamanya Tom Hayden) menyeru “demokrasi penyertaan”. <b>Gerakan Kebebasan Bersuara</b> di Berkeley (1964, Mario Savio) membantah sekatan ke atas aktiviti politik di kampus. Kumpulan kiri juga menolak liberalisme itu sendiri, dengan hujah bahawa pemimpin liberal berbuat terlalu sedikit untuk mengubah ketidaksamaan kaum dan ekonomi di dalam negara serta menjalankan dasar tidak bermoral di luar negara.</p>
      <p><b>Gerakan antiperang.</b> Dasar luar antikomunis menghadapi sedikit tentangan sebelum Vietnam. Apabila perang meningkat, bantahan turut meningkat: forum kritikan (1965), pembakaran kad draf, penolakan peninju Muhammad Ali untuk direkrut (1967), Perarakan ke Pentagon (Oktober 1967), pertempuran di konvensyen Demokrat di Chicago (1968), Moratorium seluruh negara (Oktober 1969). Bantahan kadangkala berakhir dengan keganasan: Pengawal Kebangsaan Ohio membunuh ${M.KENT.killed} pelajar di <b>Kent State</b> (4 Mei 1970) dan polis membunuh ${M.JACKSON.killed} di Jackson State. <b>Pindaan Kedua Puluh Enam</b> (1971) menurunkan umur mengundi kepada 18 tahun: cukup umur untuk direkrut, cukup umur untuk mengundi.</p>
      <table class="data">
        <tr><th>Gallup</th>${M.MISTAKE.filter((_, i) => i % 2 === 0 || i === M.MISTAKE.length - 1).map(([t]) => `<th>${M.monthOf(t)}</th>`).join('')}</tr>
        <tr><td>“satu kesilapan”</td>${M.MISTAKE.filter((_, i) => i % 2 === 0 || i === M.MISTAKE.length - 1).map(([, v]) => `<td>${v}%</td>`).join('')}</tr>
      </table>
      <p class="note">“Memandangkan perkembangan sejak kita memasuki pertempuran di Vietnam, adakah anda fikir A.S. telah membuat kesilapan menghantar tentera berperang di Vietnam?”</p>
      <p><b>Budaya tandingan.</b> Hipi, muzik Bob Dylan, Joan Baez dan Beatles, “Summer of Love” (1967) dan <b>Woodstock</b> (1969) menolak materialisme, pematuhan dan kekangan seksual; dadah, komun dan agama Timur tersebar. Budaya tandingan menjadikan kehidupan Amerika lebih tidak formal (dalam pakaian, pertuturan dan adab) dan mengubah norma seksual dengan lebih berkekalan daripada perubahan yang dibawa politiknya terhadap dasar.</p>
      <p><b>Bukan semua belia.</b> Young Americans for Freedom (Pernyataan Sharon, 1960) menyusun pelajar konservatif, dan berjuta-juta anak muda Amerika kelas pekerja berkhidmat di Vietnam. Nixon merayu kepada “majoriti senyap” (1969) menentang para pembantah.</p>
      <p>Rajah ini meninjau seratus rakyat Amerika di hadapan Pentagon: setiap figura merah mengatakan perang itu satu kesilapan.</p>`,
    cam: { target: [ST.youth + 0.3, 1.3, 1.0], az: 0, el: 30, dist: 37 }, lit: 'poll', look: {}, scene: 'youth',
    fig: "Adakah Vietnam satu kesilapan? 1965–1971",
  },
  {
    kicker: '8.13', title: "Alam sekitar dan sumber asli", sub: '1968–1980',
    body: `
      <p class="lede">Bencana pencemaran dan gerakan alam sekitar yang berkembang mendorong Kongres dan presiden mewujudkan rangka kerja undang-undang alam sekitar moden dalam beberapa tahun sekitar 1970, manakala krisis minyak di Timur Tengah mendedahkan betapa besarnya pergantungan Amerika Syarikat pada tenaga import.</p>
      <p><b>Gerakan.</b> <i>Silent Spring</i> (1962) karya Rachel Carson menunjukkan bagaimana DDT meracuni burung dan rantai makanan. Tumpahan minyak di luar pantai Santa Barbara (Januari 1969) dan pembakaran Sungai Cuyahoga yang dilitupi minyak di Cleveland (Jun 1969) menjadikan pencemaran jelas kelihatan. Pada <b>Hari Bumi</b> pertama, 22 April 1970, kira-kira ${M.EARTHDAY.people} juta rakyat Amerika menyertainya.</p>
      <table class="data">
        <tr><th>tahun</th><th>undang-undang atau agensi</th></tr>
        <tr><td>1970</td><td><b>Akta Dasar Alam Sekitar Kebangsaan</b> (ditandatangani 1 Januari): penyata kesan alam sekitar untuk projek persekutuan</td></tr>
        <tr><td>1970</td><td><b>Agensi Perlindungan Alam Sekitar</b>, dibentuk melalui pelan penyusunan semula Nixon (dibuka 2 Disember); <b>Akta Udara Bersih</b> 1970</td></tr>
        <tr><td>1972</td><td>Akta Air Bersih; EPA mengharamkan kebanyakan penggunaan DDT</td></tr>
        <tr><td>1973</td><td><b>Akta Spesies Terancam</b></td></tr>
        <tr><td>1980</td><td>Superfund, selepas sisa toksik di <b>Love Canal</b>, New York (1978)</td></tr>
      </table>
      <p>Kemalangan nuklear di <b>Three Mile Island</b> (Mac 1979) menyebabkan ramai rakyat Amerika berpaling tadah daripada tenaga nuklear.</p>
      <p><b>Minyak dan Timur Tengah.</b> Ideologi (membendung pengaruh Soviet), komitmen ketenteraan (sokongan kepada Israel, shah Iran) dan ekonomi (minyak) membentuk dasar AS di rantau itu. Apabila AS membekalkan semula Israel dalam perang Oktober 1973, pengeluar minyak Arab mengenakan embargo ke atas Amerika Syarikat (Oktober 1973 – Mac 1974): harga siaran minyak Arab naik daripada $${M.OIL[3][1].toFixed(2)} setong pada 1973 kepada $${M.OIL[4][1].toFixed(2)} pada 1974 (purata tahunan). Revolusi Iran (1979) membawa kejutan kedua: $${M.OIL[10][1].toFixed(2)} menjelang 1980. Rakyat Amerika menunggu dalam barisan minyak; inflasi dan pengangguran meningkat serentak.</p>
      <p><b>Dasar tenaga.</b> Washington cuba membina dasar tenaga negara: had laju 55 batu sejam (1974), Rizab Petroleum Strategik dan piawaian penjimatan bahan api untuk kereta (1975), <b>Jabatan Tenaga</b> (1977), dan seruan Carter untuk pemuliharaan dan sumber baharu.</p>
      <p class="note">Minyak: harga siaran Arabian Light, purata tahunan (Energy Institute Statistical Review).</p>`,
    cam: { target: [ST.env + 0.4, 1.6, 0.6], az: 0, el: 26, dist: 35 }, lit: 'smoke', look: {}, scene: 'env',
    fig: "Pencemaran, bantahan dan minyak, 1960–1980",
  },
  {
    kicker: '8.14', title: "Masyarakat dalam peralihan", sub: "konservatisme, ketidakpercayaan dan perang budaya",
    body: `
      <p class="lede">Menjelang 1970-an, konsensus liberal diserang dari sebelah kanan, keyakinan rakyat Amerika bahawa kerajaan boleh menyelesaikan masalah telah runtuh, dan golongan konservatif serta liberal bertembung tentang kaum, jantina, agama dan kuasa Washington.</p>
      <p><b>Konservatisme meningkat.</b> Pada 1960-an golongan konservatif mencabar undang-undang liberal dan keputusan mahkamah, kemerosotan moral yang dirasakan, dan dasar luar yang mereka anggap terlalu lembut. <i>National Review</i> (1955) karya William F. Buckley dan Young Americans for Freedom (1960) memberi gerakan itu idea dan penganjur. Barry Goldwater kalah pada 1964 tetapi menang di Deep South; Ronald Reagan memenangi jawatan gabenor California (1966); George Wallace (1968) serta “majoriti senyap” dan “undang-undang dan ketenteraman” Nixon menarik orang kulit putih Selatan dan pekerja Utara dari Demokrat.</p>
      <p><b>Ketidakpercayaan.</b> Masalah ekonomi, skandal politik dan krisis luar negara menghakis keyakinan. Kepercayaan kepada Washington “sentiasa” atau “kebanyakan masa” jatuh daripada ${M.TRUST[1][1]}% (${M.TRUST[1][0]}) kepada ${M.TRUST[9][1]}% (${M.TRUST[9][0]}).</p>
      <table class="data">
        <tr><th>masalah</th><th>peristiwa</th></tr>
        <tr><td>skandal</td><td><b>Watergate</b>: pencerobohan di Jawatankuasa Kebangsaan Demokrat (Jun 1972), penyembunyian, pita rakaman, <i>United States v. Nixon</i> (1974); Nixon meletak jawatan pada 9 Ogos 1974; Ford memaafkannya</td></tr>
        <tr><td>ekonomi</td><td><b>stagflasi</b>: inflasi ${M.STAG.infl[1974]}% (1974) dan ${M.STAG.infl[1980]}% (1980) dengan pengangguran ${M.STAG.unemp[1975]}% (1975); Nixon memutuskan hubungan dolar dengan emas (1971); kilang ditutup di seluruh “Rust Belt”</td></tr>
        <tr><td>krisis luar negara</td><td>kejatuhan Saigon (1975); Revolusi Iran; ${M.HOSTAGE.held} rakyat Amerika ditahan sebagai tebusan selama ${M.HOSTAGE.days} hari (1979–81); pencerobohan Soviet ke atas Afghanistan</td></tr>
      </table>
      <p>Carter, yang dipilih sebagai orang luar pada 1976, bercakap pada 1979 tentang “krisis keyakinan”. Kongres mengekang jawatan presiden dan agensi perisikan (Resolusi Kuasa Perang, Jawatankuasa Church).</p>
      <p><b>Perang budaya.</b> <b>Pindaan Hak Sama Rata</b> diluluskan oleh Kongres pada 1972 dan mendapat ${M.eraCount(1980)} daripada ${M.ERA.need} negeri yang diperlukan; kempen STOP ERA Phyllis Schlafly berhujah bahawa ia mengancam suri rumah dan keluarga, dan lima negeri mengundi untuk menarik balik. Pengangkutan bas untuk menghapuskan pengasingan sekolah, <i>Roe v. Wade</i>, tindakan afirmatif (<i>Regents v. Bakke</i>, 1978: kuota dilarang, kaum dibenarkan sebagai satu faktor), kempen Anita Bryant menentang ordinan hak gay di Miami (1977) dan pemberontakan cukai California (Proposisi 13, 1978) semuanya memecahbelahkan rakyat Amerika.</p>
      <p><b>Agama.</b> Gereja evangelis berkembang pesat, dan ahli-ahlinya beralih kepada politik: penginjil televisyen seperti Pat Robertson, Focus on the Family James Dobson (1977), dan <b>Moral Majority</b> Jerry Falwell (1979) menyertai “Kanan Baru” yang akan membantu memilih Ronald Reagan pada 1980.</p>
      <p>Rajah: negeri yang meratifikasi ERA (merah) dan cuba menarik balik (biru); di belakangnya, kepercayaan terhadap kerajaan.</p>`,
    cam: { target: [ST.na - 1, 2.2, -2.6], az: 0, el: 40, dist: 64 }, lit: 'ratified', look: { era: 1 }, scene: 'era',
    fig: "ERA dan kepercayaan terhadap kerajaan, 1972–1980",
  },
  {
    kicker: '8.15', title: "Kesinambungan dan perubahan dalam Tempoh 8", sub: "1945–1980 pada satu jalur",
    body: `
      <p class="lede">Kemahiran yang dituntut oleh topik ini ialah kesinambungan dan perubahan: menimbang sejauh mana Amerika Syarikat pada 1980 berbeza daripada 1945, dan apa yang kekal sama.</p>
      <table class="data">
        <tr><th>tema</th><th>perubahan</th><th>kesinambungan</th></tr>
        <tr><td>Amerika di dunia</td><td>daripada kuasa yang enggan kepada peneraju sistem pakatan global dengan pangkalan, bantuan dan senjata nuklear di merata tempat; Vietnam, kemudian détente, kemudian persaingan baharu</td><td>pembendungan Kesatuan Soviet dari Truman hingga Carter; sokongan kepada kerajaan antikomunis walau apa pun rekod demokrasi mereka</td></tr>
        <tr><td>politik dan kuasa</td><td>liberalisme memuncak dalam Masyarakat Besar, kemudian berpecah; kepercayaan terhadap kerajaan runtuh; gabungan konservatif terbentuk</td><td>teras New Deal (Keselamatan Sosial, ekonomi terkawal) bertahan di bawah kedua-dua parti; perdebatan tentang kuasa persekutuan dan kebebasan sivil berlarutan sepanjang tempoh itu</td></tr>
        <tr><td>hak</td><td>pengasingan kaum yang sah berakhir; hak mengundi dikuatkuasakan; wanita, Latino, orang asli Amerika, orang Amerika keturunan Asia dan orang gay Amerika menyusun diri</td><td>jurang ekonomi, kejiranan dan sekolah yang terasing, serta penentangan terhadap perubahan, berterusan</td></tr>
        <tr><td>ekonomi dan penghijrahan</td><td>ledakan panjang selepas perang, kemudian stagflasi; pinggir bandar dan Sun Belt berkembang; imigrasi baharu dari Asia dan Amerika Latin selepas 1965</td><td>AS kekal ekonomi terbesar; bandar dan Rust Belt merosot manakala ketaksamaan antara mereka dengan pinggir bandar berterusan</td></tr>
        <tr><td>budaya</td><td>televisyen mewujudkan budaya massa; budaya belia, budaya tandingan dan revolusi seksual mencabarnya</td><td>agama kekal penting, dan pertumbuhan evangelis mengalihkannya ke arah politik</td></tr>
      </table>
      <p><b>Menghujahkannya.</b> Esei yang kuat menyatakan tuntutan tentang <i>tahap</i> perubahan, menyokongnya dengan bukti khusus (undang-undang, kes, data), dan mensyaratkannya: contohnya, bahawa revolusi hak sivil mengubah undang-undang lebih daripada kehidupan ekonomi, atau bahawa dasar luar Perang Dingin berubah dalam kaedah (daripada pembalasan besar-besaran kepada tindak balas fleksibel kepada détente) lebih daripada dalam matlamat. Ia juga membuat kaitan merentas tempoh: bandingkan Ketakutan Merah dengan yang berlaku pada 1919–20, Masyarakat Besar dengan New Deal, gerakan 1960-an dengan Pembinaan Semula dan Progresivisme, konservatisme 1980 dengan tahun 1920-an.</p>
      <p>Rajah ini menyusun tempoh itu: presiden, dua perang panas, dan titik perubahan yang sentiasa dikembalikan oleh soalan-soalan tempoh itu.</p>`,
    cam: { target: [ST.synth - 1.6, 0.8, 0.8], az: 0, el: 34, dist: 52 }, lit: 'changes', look: {}, scene: 'synth',
    fig: "Tempoh 8 pada satu jalur",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const Y = (scene, s) => M.yearOf(scene, s);
const none = () => [];
export const PLATES = {
  worldmap: { text: "Dunia antara 1945 dan 1980. Bilangan negara merdeka hampir berganda apabila empayar Eropah di Asia dan Afrika berpecah, dan kedua-dua kuasa besar memikat negara-negara baharu.", facts: s => [['year', `${yr(Y('world', s))}`]] },
  nato: { text: "Pertubuhan Perjanjian Atlantik Utara (1949) dan sekutu perjanjian Amerika Syarikat yang lain: ANZUS, Filipina, Jepun, Korea Selatan, SEATO, Taiwan. Keselamatan kolektif ialah teras pembendungan.", facts: () => [["NATO ditubuhkan", "4 April 1949, 12 ahli"], ['joined', "Greece dan Turki 1952, Jerman Barat 1955"]] },
  bloc: { text: "Kesatuan Soviet dan negara komunis. Tentera Soviet memasang kerajaan komunis di seluruh Eropah Timur menjelang 1948; China menjadi komunis pada 1949; Pakatan Warsaw (1955) membalas NATO.", facts: () => [["Pakatan Warsaw", "14 Mei 1955"], ['China', "Republik Rakyat, 1 Okt 1949"], ['Cuba', "bersekutu dengan USSR dari 1961"]] },
  nonaligned: { text: "Negara yang enggan menyertai mana-mana blok. Yugoslavia, yang diusir daripada blok Soviet pada 1948, menyertai India, Mesir, Indonesia dan Ghana memimpin gerakan tidak berpihak (Belgrade, 1961).", facts: none },
  detente: { text: "Détente: pengenduran ketegangan di bawah Nixon, Ford dan Carter. Nixon pergi ke Beijing (Februari 1972) dan Moscow (Mei 1972), tempat beliau menandatangani perjanjian senjata SALT I; tiga puluh lima negara menandatangani Perjanjian Helsinki (1975). Ia berakhir dengan pencerobohan Soviet ke atas Afghanistan pada Disember 1979.", facts: () => [["SALT I", "26 Mei 1972"], ['ended', "Disember 1979"]] },
  hot: { text: "Titik panas: tempat Perang Dingin menjadi panas, atau hampir, biasanya melalui perang, rampasan kuasa dan krisis negara lain.", facts: s => [['now', M.latest(M.HOT.map(h => [h[0], h[1]]), Y('world', s), '—')]] },
  eumap: { text: "Eropah selepas perang: Jerman dibahagikan kepada zon pendudukan, dan dari 1949 kepada dua negara; kuasa Soviet dari Baltik hingga Balkan.", facts: s => [['date', M.monthOf(Y('europe', s))], ['now', M.latest(M.EUROPE_STEPS, Y('europe', s))]] },
  nato2: { text: "NATO di Eropah: Britain, Perancis, negara Benelux, Itali, Norway, Denmark, Portugal (bersama Iceland, AS dan Kanada); Greece dan Turki pada 1952; Jerman Barat, yang dipersenjatai semula, pada 1955.", facts: () => [['founded', "4 April 1949"], ["Perkara 5", "serangan bersenjata terhadap satu ialah serangan terhadap semua"]] },
  east: { text: "Blok Soviet: USSR dan negara satelit yang parti komunisnya, disokong Tentera Merah, mengambil alih kuasa menjelang 1948. Pakatan Warsaw (1955) mengikat mereka dalam pakatan ketenteraan.", facts: () => [["Czechoslovakia", "rampasan kuasa komunis, Feb 1948"], ['East Germany', "ditubuhkan 7 Okt 1949"], ["Pakatan Warsaw", "14 Mei 1955"]] },
  yugo: { text: "Yugoslavia: komunis di bawah Tito, tetapi bebas daripada Moscow; diusir daripada blok Soviet pada Jun 1948, ia menerima bantuan AS dan memimpin gerakan tidak berpihak.", facts: none },
  curtain: { text: "Tirai Besi: garisan berkubu antara blok Soviet dengan Barat. Churchill menamakannya di Fulton, Missouri, pada 5 Mac 1946.", facts: none },
  marshall: { text: "Pelan Marshall (Program Pemulihan Eropah), April 1948 – Jun 1952: geran dan pinjaman untuk membina semula ekonomi Eropah Barat, membuka pasaran untuk barangan AS dan melemahkan parti komunis. Satu peti ialah $100 juta.", facts: s => [["dibelanjakan setakat ini", `$${(M.MARSHALL_TOTAL / 1000 * M.marshallSpent(Y('europe', s))).toFixed(1)} bilion`], ['largest', `UK $${k(M.MARSHALL.aid['United Kingdom'])} J, Perancis $${k(M.MARSHALL.aid.France)} J`], ['total', `$${k(M.MARSHALL_TOTAL)} juta`]] },
  truman: { text: "Doktrin Truman (12 Mac 1947): “dasar Amerika Syarikat mestilah menyokong rakyat bebas yang menentang percubaan penaklukan oleh golongan minoriti bersenjata atau tekanan luar.” Kongres mengundi $400 juta untuk Greece dan Turki.", facts: () => [["Greece", `$${M.TRUMAN.greece} juta`], ["Turki", `$${M.TRUMAN.turkey} juta`]] },
  airlift: { text: "Jambatan Udara Berlin: apabila Soviet memotong laluan jalan raya, kereta api dan terusan ke Berlin Barat, pesawat AS dan British menerbangkan masuk makanan dan arang batu melalui tiga koridor udara selama lebih setahun. Stalin menarik balik sekatan pada Mei 1949.", facts: s => [["tan dihantar", `${M.airTons(Y('europe', s)).toFixed(2)} million`], ['total', `${M.BERLIN.tons} juta tan, kira-kira ${k(M.BERLIN.flights)} penerbangan`]] },
  un: { text: "Korea Selatan dan komando PBB. Majlis Keselamatan (Soviet memboikotnya) menyeru ahli menghalau pencerobohan itu; AS menyediakan kebanyakan tentera, di bawah MacArthur dan kemudian Ridgway.", facts: s => [['date', M.monthOf(Y('europe', s))], ['now', M.latest(M.KOREA_STEPS, Y('europe', s))]] },
  kpa: { text: "Korea Utara (Kim Il Sung), dengan persetujuan Stalin, menyerang pada 25 Jun 1950. China menghantar ratusan ribu “sukarelawan” merentasi Yalu pada Oktober 1950 apabila pasukan PBB menghampiri sempadannya.", facts: () => [['invasion', "25 Jun 1950"], ["China memasuki perang", "Oktober 1950"]] },
  parallel: { text: "Selari ke-38 membahagikan zon pendudukan Soviet dan Amerika di Korea pada 1945. Garis gencatan senjata 27 Julai 1953 berada berhampirannya, dengan zon nyahtentera.", facts: () => [['armistice', "27 Julai 1953, Panmunjom"]] },
  kplaces: { text: "Perang Korea: tiga tahun perang untuk sempadan di tempat ia bermula. Kira-kira 36,574 rakyat Amerika terkorban di medan perang; kematian orang Korea dan China mencecah jutaan.", facts: () => [["kematian AS (medan perang)", k(M.KOREA.usDead)], ["daripadanya dalam pertempuran", k(M.KOREA.usBattle)]] },
  inchon: { text: "Pendaratan di Inchon (15 September 1950): serangan amfibia MacArthur di belakang barisan Korea Utara, yang memotong mereka dan membawa kepada perampasan semula Seoul.", facts: none },
  dais: { text: "Jawatankuasa Kongres menjalankan pemburuan secara terbuka: HUAC di Dewan Perwakilan (ditubuhkan 1938), dan di Senat Subjawatankuasa Siasatan Tetap pimpinan McCarthy. Saksi didesak untuk “menyebut nama”.", facts: s => [['date', M.monthOf(Y('red', s))], ['now', M.latest(M.RED, Y('red', s))]] },
  mccarthy: { text: "Joseph McCarthy, senator Republikan dari Wisconsin, membuat tuduhan melulu dan tidak terbukti dari 1950 hingga 1954. Pendengaran Army–McCarthy yang disiarkan di televisyen mendedahkan kaedahnya, dan Senat mengecamnya pada 2 Disember 1954.", facts: () => [["undi kecaman", `${M.CENSURE.yes}–${M.CENSURE.no}`], ['died', '1957']] },
  witness: { text: "Seorang saksi. Sebahagian bekerjasama dan menyebut nama orang lain; sebahagian menggunakan Pindaan Kelima dan kehilangan pekerjaan; Hollywood Ten merujuk Pindaan Pertama dan dipenjarakan kerana menghina Kongres.", facts: none },
  tv: { text: "Televisyen membawa pendengaran Army–McCarthy (22 April – 17 Jun 1954) ke berjuta-juta rumah, dan bersamanya buli McCarthy.", facts: () => [["hari pendengaran", `${M.HEARINGS.days}`]] },
  named: { text: "Yang dituduh: pekerja persekutuan yang disemak di bawah program kesetiaan, guru, penulis, pelakon dan ahli kesatuan, serta lelaki gay dan lesbian yang disingkirkan dalam Lavender Scare. Tuduhan semata-mata boleh menamatkan kerjaya.", facts: s => [['date', M.monthOf(Y('red', s))]] },
  namap: { text: "Amerika Syarikat dan jiran-jirannya, negeri demi negeri.", facts: none },
  sunbelt: { text: "Negeri Sun Belt berkembang paling pantas: industri pertahanan, pangkalan tentera, penyaman udara, pesara dan tanah murah. Ketinggian menunjukkan pertumbuhan setiap negeri sejak 1950.", facts: () => M.SUNBELT.map(st => [st, `${M.POP[st][0].toFixed(2)} → ${M.POP[st][1].toFixed(2)} J (+${pct(M.POP[st][1], M.POP[st][0])}%)`]) },
  rustbelt: { text: "Negeri perindustrian lama di Timur Laut dan Midwest berkembang perlahan, dan dari 1970-an kehilangan kilang: Rust Belt.", facts: () => M.RUSTBELT.map(st => [st, `${M.POP[st][0].toFixed(2)} → ${M.POP[st][1].toFixed(2)} J (+${pct(M.POP[st][1], M.POP[st][0])}%)`]) },
  interstates: { text: "Sistem Lebuh Raya Antara Negeri (Akta Lebuh Raya Bantuan Persekutuan, 29 Jun 1956), dibenarkan juga atas alasan pertahanan: memindahkan penduduk bandar dan menggerakkan tentera. Ia mempercepatkan pembentukan pinggir bandar, pengangkutan lori dan pertumbuhan Sun Belt. Laluan di sini adalah anggaran, dilukis seperti yang dibina dari 1956.", facts: () => [['planned', `${k(M.HIGHWAY.miles)} miles`], ['authorized', `$${M.HIGHWAY.bn} bilion, FY1957–69`], ["bahagian persekutuan", `${M.HIGHWAY.share}%`]] },
  migration: { text: "Rakyat Amerika berpindah ke Selatan dan Barat selepas 1945, ke kilang dan pangkalan pertahanan, pinggir bandar baharu dan persaraan di bawah sinar matahari; penyaman udara menjadikan musim panas tertahan. Setiap figura pada lengkung mewakili aliran, bukan bilangan.", facts: () => [["California", `${M.POP.CA[0].toFixed(2)} → ${M.POP.CA[1].toFixed(2)} J`], ["Florida", `${M.POP.FL[0].toFixed(2)} → ${M.POP.FL[1].toFixed(2)} J`]] },
  births: { text: "Kelahiran setahun. Baby boom (1946–1964) menyusuli perang dan perkahwinan yang ditangguhkan semasa Kemelesetan, dan memuncak pada 1957.", facts: s => [['year', `${yr(Y('sun', s))}`], ['births', `${M.births(Y('sun', s)).toFixed(2)} million`], ['peak', `${M.births(M.BOOM.peak).toFixed(2)} juta (${M.BOOM.peak})`]] },
  ranges: { text: "Dari barat Cuba, peluru berpandu jarak sederhana (gelang dalam) boleh sampai ke Washington dan Tenggara; peluru berpandu jarak pertengahan yang dirancang (luar, lebih cerah) boleh sampai ke kebanyakan benua Amerika Syarikat.", facts: () => [["jarak sederhana (SS-4)", `${k(M.MISSILES.mrbmNmi)} batu nautika, ${k(M.MISSILES.mrbm)} km`], ["jarak pertengahan (SS-5)", `${k(M.MISSILES.irbmNmi)} batu nautika, ${k(M.MISSILES.irbm)} km`]] },
  cuba: { text: "Cuba: Fidel Castro mengambil alih kuasa pada 1959, menasionalisasikan harta Amerika dan bersekutu dengan Kesatuan Soviet. Selepas Teluk Babi, Khrushchev menghantar peluru berpandu untuk menghalang pencerobohan lagi dan mengimbangi peluru berpandu AS berhampiran USSR.", facts: () => [["Teluk Babi", "17 April 1961"], ["peluru berpandu ditemui", "16 Oktober 1962"]] },
  u2: { text: "Pada 14 Oktober 1962, pesawat peninjau U-2 yang diterbangkan oleh Mejar Richard Heyser memotret tapak peluru berpandu berhampiran San Cristóbal di barat Cuba. Penganalisis mengenal pasti tapak itu pada hari berikutnya, dan Kennedy ditunjukkan gambar itu pada 16 Oktober: tiga belas hari bermula.", facts: () => [['flight', "14 Oktober 1962"], ["Kennedy memberitahu", "16 Oktober 1962"]] },
  quarantine: { text: "Kuarantin: sekatan laut ke atas senjata ofensif yang menuju ke Cuba, dinamakan kuarantin kerana sekatan ialah tindakan perang. Ia berkuat kuasa pada 24 Oktober.", facts: () => [['announced', "22 Oktober 1962"], ["berkuat kuasa", "24 Oktober 1962"]] },
  sovships: { text: "Kapal Soviet yang membawa peluru berpandu dan peralatan. Pada 24 Oktober mereka berhenti sebelum garisan atau berpatah balik. Pada 28 Oktober Khrushchev bersetuju mengeluarkan peluru berpandu itu.", facts: () => [['deal', "28 Oktober 1962"]] },
  warheads: { text: "Perlumbaan senjata nuklear dalam angka. Simpanan AS memuncak pada 1967; simpanan Soviet terus bertambah dan melepasinya pada lewat 1970-an. Setiap pihak boleh memusnahkan pihak lain berkali-kali.", facts: () => [["kemuncak AS", `${k(W.us[5][1])} (1967)`], ["USSR, 1980", k(W.su[7][1])], ["AS, 1980", k(W.us[8][1])]] },
  registration: { text: "Pendaftaran pengundi kulit hitam (bukan kulit putih) di tujuh negeri Selatan yang mempunyai angka setanding. Ketinggian menunjukkan peratusan penduduk berumur mengundi yang didaftarkan, sebelum Akta Hak Mengundi dan selepasnya.", facts: () => Object.keys(M.REG).map(st => [st, `${reg(st)[0]}% → ${reg(st)[1]}%`]) },
  regbars: { text: "Pendaftaran sebelum Akta (kelabu; angka 1962–64) dan selepas (merah; 1966–67). Pendaftaran di Mississippi naik hampir sembilan kali ganda.", facts: () => [["Mississippi", `${reg('MS')[0]}% → ${reg('MS')[1]}%`], ['source', "Suruhanjaya Hak Sivil A.S., 1968"]] },
  rides: { text: "Freedom Rides (dari 4 Mei 1961): penunggang kulit hitam dan putih bersama-sama melalui Selatan untuk menguji larangan Mahkamah Agung ke atas terminal bas terasing (Boynton v. Virginia, 1960). Sebuah bas dibakar di Anniston; penunggang dipukul di Birmingham dan Montgomery. ICC mengharamkan pengasingan dalam perjalanan antara negeri pada musim luruh itu.", facts: none },
  selma: { text: "Selma ke Montgomery (21–25 Mac 1965), selepas pasukan polis negeri memukul perarakan di Jambatan Edmund Pettus pada 7 Mac. Johnson menghantar rang undang-undang hak mengundi kepada Kongres pada bulan itu.", facts: () => [['distance', "54 batu"]] },
  rplaces: { text: "Tempat-tempat gerakan: Greensboro (bantahan duduk, 1960), Birmingham (1963), Selma (1965), Jackson, Washington (Perarakan, 1963), Memphis (King dibunuh, 1968).", facts: s => [['now', M.latest(M.STRUGGLE, Y('vote', s))]] },
  ratified: { text: "Negeri yang meratifikasi Pindaan Hak Sama Rata: “Kesamaan hak di bawah undang-undang tidak boleh dinafikan atau dikurangkan oleh Amerika Syarikat atau mana-mana Negeri atas alasan jantina.” Tiga puluh lima negeri berbuat demikian menjelang 1977; tiada lagi sebelum tarikh akhir lanjutan 1982.", facts: s => [['ratified', `${M.eraCount(Y('era', s))} of ${M.ERA.need}`], ["diluluskan Kongres", "22 Mac 1972"]] },
  needed: { text: "Satu pindaan memerlukan ratifikasi tiga perempat negeri: 38 daripada 50. Satu kerusi diisi bagi setiap negeri yang meratifikasi ERA; tiga tidak pernah berbuat demikian.", facts: s => [['ratified', `${M.eraCount(Y('era', s))}`], ['needed', `${M.ERA.need}`]] },
  rescinded: { text: "Nebraska, Tennessee, Idaho, Kentucky dan South Dakota mengundi untuk menarik balik atau mengehadkan ratifikasi mereka. Sama ada sesebuah negeri boleh menarik balik tidak pernah diputuskan.", facts: () => Object.entries(M.ERA.rescind).map(([st, t]) => [st, `${yr(t)}`]) },
  trust: { text: "Rakyat Amerika yang mempercayai kerajaan di Washington untuk berbuat yang betul “hampir sentiasa” atau “kebanyakan masa” (American National Election Studies).", facts: s => [['year', `${yr(Y('era', s))}`], ['trust', `${Math.round(M.trustAt(Y('era', s)))}%`], ['1964', `${M.TRUST[1][1]}%`]] },
  levittown: { text: "Levittown, New York: rumah serupa di atas jalan melengkung, dibina di atas barisan pemasangan secara terbalik (kru berpindah dari lot ke lot). Pinjaman FHA dan VA meletakkannya dalam jangkauan veteran; keluarga kulit hitam dikecualikan.", facts: () => [['houses', k(M.LEVITTOWN.houses)], ['built', `${M.LEVITTOWN.from}–${M.LEVITTOWN.to}`]] },
  streets: { text: "Pinggir bandar dibina untuk kereta: jalan melengkung, laluan masuk kereta, perjalanan ulang-alik ke pusat bandar, dan dari 1956 lebuh raya antara negeri.", facts: none },
  antennas: { text: "Satu antena bagi setiap rumah yang bahagian isi rumah Amerikanya mempunyai set televisyen: televisyen sampai ke kebanyakan rumah dalam masa kira-kira lima tahun.", facts: s => [['year', `${yr(Y('levit', s))}`], ["rumah dengan TV", `${M.tvShare(Y('levit', s)).toFixed(1)}%`]] },
  tvchart: { text: "Peratusan isi rumah Amerika yang mempunyai televisyen (Television Bureau of Advertising).", facts: () => M.TV.filter(([y]) => y % 2 === 0 && y >= 1950).map(([y, v]) => [`${y}`, `${v}%`]) },
  bus: { text: "Sebuah bas bandar Montgomery. Mengikut undang-undang dan adat, penumpang kulit hitam tidak boleh duduk di barisan hadapan yang dikhaskan untuk penumpang kulit putih dan terpaksa memberikan tempat duduk atas arahan pemandu. Kira-kira tiga perempat penumpang bandar itu orang kulit hitam (anggaran berbeza-beza).", facts: none },
  whiteriders: { text: "Penunggang kulit putih, di tempat duduk hadapan yang dikhaskan untuk mereka.", facts: none },
  boycott: { text: "Boikot bas Montgomery (5 Disember 1955 – 20 Disember 1956): penduduk kulit hitam berjalan kaki, berkongsi kereta dan menggunakan kereta sapu yang dikendalikan gereja selama 381 hari, sehingga Mahkamah Agung mengekalkan Browder v. Gayle.", facts: s => [['date', M.monthOf(Y('rights', s))], ['days', `${M.BOYCOTT.days}`]] },
  school: { text: "Sekolah Tinggi Pusat Little Rock, Arkansas, September 1957: ujian besar pertama menguatkuasakan Brown.", facts: none },
  nine: { text: "Little Rock Nine: Minnijean Brown, Elizabeth Eckford, Ernest Green, Thelma Mothershed, Melba Pattillo, Gloria Ray, Terrence Roberts, Jefferson Thomas dan Carlotta Walls.", facts: () => [["diiringi masuk", "25 September 1957"]] },
  mob: { text: "Gabenor Orval Faubus menghantar Pengawal Kebangsaan Arkansas untuk menghalang Sembilan itu (4 September); selepas perintah mahkamah beliau menarik balik pengawal itu, dan gerombolan memaksa pelajar keluar (23 September).", facts: none },
  airborne: { text: "Perintah Eksekutif 10730 Eisenhower (24 September 1957) memfederalkan Pengawal Arkansas dan menghantar kira-kira 1,000 pasukan payung terjun Divisyen Udara ke-101 untuk melindungi Sembilan itu.", facts: none },
  rtimeline: { text: "Tahun 1946–1958: presiden, mahkamah dan Kongres bertindak menentang pengasingan kaum, didesak oleh aktivis, manakala penentangan Selatan mengeras.", facts: s => [['now', M.latest(M.RIGHTS, Y('rights', s))]] },
  vmap: { text: "Indochina: Vietnam, Laos dan Kemboja, tanah jajahan Perancis hingga 1954.", facts: s => [['date', M.monthOf(Y('viet', s))], ['now', M.latest(M.VIET_STEPS, Y('viet', s))]] },
  south: { text: "Vietnam Selatan (Republik Vietnam): kerajaan Ngo Dinh Diem dari 1955, kemudian beberapa siri jeneral. Ia jatuh pada 30 April 1975.", facts: none },
  north: { text: "Vietnam Utara (Republik Demokratik Vietnam), dipimpin Ho Chi Minh sehingga kematiannya pada 1969, disokong Kesatuan Soviet dan China.", facts: none },
  dmz: { text: "Selari ke-17: “garis persempadanan tentera sementara” Perjanjian Geneva, dengan pilihan raya kebangsaan dijanjikan pada 1956. Pilihan raya itu tidak pernah diadakan.", facts: none },
  trail: { text: "Lorong Ho Chi Minh: rangkaian denai dan jalan melalui Laos dan Kemboja yang membawa askar dan bekalan ke selatan. Pengeboman AS tidak pernah menutupnya.", facts: none },
  rolling: { text: "Operasi Rolling Thunder (Mac 1965 – November 1968): kempen pengeboman berterusan ke atas Vietnam Utara, bertujuan mematahkan semangat Hanoi dan memotong aliran manusia dan bekalan ke selatan. Ia tidak mencapai kedua-duanya; Johnson menghentikannya sebelum pilihan raya 1968.", facts: () => [['began', "2 Mac 1965"], ['halted', "1 November 1968"]] },
  dbp: { text: "Dien Bien Phu: garnisun Perancis di sebuah lembah di barat laut Vietnam jatuh kepada Viet Minh pada 7 Mei 1954, selepas pengepungan hampir dua bulan. Kekalahan itu menamatkan pemerintahan Perancis di Indochina; persidangan Geneva membahagikan Vietnam pada Julai itu.", facts: () => [['fell', "7 Mei 1954"]] },
  tet: { text: "Serangan Tet (dari 30 Januari 1968): serangan di seluruh Selatan, termasuk Saigon dan kedutaan AS; Hue dipegang selama berminggu-minggu. Penyerang mengalami kerugian besar, tetapi rakyat Amerika berhenti percaya perang hampir dimenangi.", facts: none },
  usforces: { text: "Pasukan AS di Vietnam: satu blok bagi kira-kira 50,000 rakyat Amerika. Tentera tiba dalam jumlah besar dari Mac 1965 dan keluar di bawah Vietnamisasi dari 1969.", facts: s => [['now', `about ${k(Math.round(M.troopsAt(Y('viet', s))) * 1000)}`], ['peak', `kira-kira ${k(M.PEAK.troops * 1000)}, April 1969`]] },
  troopchart: { text: "Anggota tentera AS di Vietnam pada penghujung setiap tahun (Jabatan Pertahanan).", facts: () => [1963, 1965, 1967, 1968, 1970, 1972].map(y => [`${y}`, k(M.troopsAt(y + 1) * 1000)]) },
  laws: { text: "Undang-undang Masyarakat Besar, seperti yang ditandatangani: hak sivil dan mengundi (kiri), kemiskinan, kesihatan dan sekolah (tengah), tanah, seni dan imigrasi (kanan).", facts: s => [["undang-undang setakat ini", `${M.lawsBy(Y('great', s))}`], ['latest', M.latest(M.LAWS.map(l => [l[0], l[1]]), Y('great', s), '—')]] },
  roof: { text: "“Masyarakat Besar bertunjangkan kelimpahan dan kebebasan untuk semua. Ia menuntut penamatan kemiskinan dan ketidakadilan kaum”: Johnson di Universiti Michigan, 22 Mei 1964.", facts: none },
  waronpoverty: { text: "Johnson mengisytiharkan “perang tanpa syarat terhadap kemiskinan di Amerika” dalam ucapan Keadaan Kesatuan pada 8 Januari 1964. Medicare dan Medicaid, ditandatangani 30 Julai 1965, mengurangkan kemiskinan paling banyak dalam kalangan warga tua.", facts: () => [['declared', "8 Januari 1964"], ["Medicare", "30 Julai 1965"]] },
  poverty: { text: "Kadar kemiskinan rasmi (Biro Banci). Ia jatuh paling pantas pada 1960-an, dengan pertumbuhan dan program baharu; dalam kalangan warga tua, Keselamatan Sosial dan Medicare mengurangkannya lebih daripada separuh.", facts: s => [['year', `${yr(Y('great', s))}`], ['all', `${M.povertyAt(Y('great', s)).toFixed(1)}%`], ["65 tahun ke atas", `${M.povertyOldAt(Y('great', s)).toFixed(1)}%`]] },
  black: { text: "Perjuangan kebebasan Afrika Amerika: model yang diikuti gerakan-gerakan lain.", facts: () => M.LANES[0].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  women: { text: "Gerakan wanita: feminis liberal (NOW) menuntut undang-undang dan pekerjaan yang sama rata; pembebasan wanita mencabar budaya peranan jantina itu sendiri.", facts: () => M.LANES[1].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  latino: { text: "Gerakan Latino: pekerja ladang, gerakan Chicano, aktivis Puerto Rico.", facts: () => M.LANES[2].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  indian: { text: "Gerakan orang asli Amerika: “Red Power”, menentang penamatan status suku dan demi hak perjanjian serta penentuan nasib sendiri.", facts: () => M.LANES[3].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  asian: { text: "Gerakan orang Amerika keturunan Asia: identiti bersama merentas orang Amerika keturunan China, Jepun, Filipina, Korea dan lain-lain, pengajian etnik, dan pembetulan kezaliman.", facts: () => M.LANES[4].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  gay: { text: "Hak gay dan lesbian: daripada petisyen senyap kumpulan homofil kepada pembebasan gay selepas Stonewall.", facts: () => M.LANES[5].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  pentagon: { text: "Pentagon, ibu pejabat Jabatan Pertahanan. Perarakan ke Pentagon (21 Oktober 1967) menarik puluhan ribu pembantah.", facts: none },
  march67: { text: "Perarakan ke Pentagon (21 Oktober 1967): selepas perhimpunan di Lincoln Memorial, puluhan ribu berarak ke Pentagon; ratusan ditangkap. Norman Mailer menulisnya dalam The Armies of the Night.", facts: () => [['date', "21 Oktober 1967"]] },
  poll: { text: "Seratus rakyat Amerika, seperti yang dijawab sampel Gallup: figura merah mengatakan menghantar tentera ke Vietnam ialah satu kesilapan.", facts: s => [['date', M.monthOf(Y('youth', s))], ["“satu kesilapan”", `${Math.round(M.mistakeAt(Y('youth', s)))}%`]] },
  gallup: { text: "Soalan Gallup, ditanya dari 1965: “adakah anda fikir A.S. telah membuat kesilapan menghantar tentera berperang di Vietnam?” Majoriti menjawab ya dari Ogos 1968.", facts: () => M.MISTAKE.slice(-4).map(([t, v]) => [M.monthOf(t), `${v}%`]) },
  factory: { text: "Industri ialah punca terbesar pencemaran udara dan air. Akta Udara Bersih 1970 menetapkan piawaian kualiti udara kebangsaan untuk dikuatkuasakan oleh EPA yang baharu.", facts: none },
  smoke: { text: "Asap dari serobong, dikurangkan di bawah piawaian baharu 1970-an.", facts: s => [['year', `${yr(Y('env', s))}`], ['now', M.latest(M.ENV, Y('env', s))]] },
  river: { text: "Sungai perindustrian ialah pembetung: Cuyahoga di Cleveland terbakar pada 1969, bukan kali pertama. Akta Air Bersih (1972) menetapkan had pelepasan.", facts: none },
  earthday: { text: "Hari Bumi, 22 April 1970, dianjurkan oleh Senator Gaylord Nelson: forum kritikan dan perhimpunan di seluruh negara, kira-kira 20 juta orang.", facts: () => [['participants', `kira-kira ${M.EARTHDAY.people} juta`]] },
  gasline: { text: "Barisan minyak: semasa embargo 1973–74 dan kekurangan 1979, pemandu menunggu berjam-jam, dan negeri-negeri menjatah petrol mengikut nombor plat ganjil dan genap.", facts: () => [['embargo', "Oktober 1973 – Mac 1974"], ["kejutan kedua", '1979']] },
  oil: { text: "Harga minyak, harga siaran Arabian Light, purata tahunan, dolar setong (Energy Institute).", facts: () => M.OIL.filter(([y]) => [1970, 1973, 1974, 1978, 1979, 1980].includes(y)).map(([y, v]) => [`${y}`, `$${v.toFixed(2)}`]) },
  presidents: { text: "Presiden Tempoh 8: Truman (D), Eisenhower (R), Kennedy (D), Johnson (D), Nixon (R), Ford (R), Carter (D).", facts: () => M.PRESIDENTS.map(([a, b, n]) => [n, `${yr(a)}–${yr(b)}`]) },
  wars: { text: "Dua perang panas pembendungan: Korea (1950–53) dan Vietnam (tentera tempur AS 1965–73).", facts: () => [["Korea, kematian AS", k(M.KOREA.usDead)], ["Vietnam, kematian AS", k(M.VIET.usDead)]] },
  changes: { text: "Titik perubahan dalam tempoh itu: masing-masing satu perubahan, atau tanda perubahan.", facts: () => M.SYNTH.map(([t, n]) => [`${yr(t)}`, n]) },
};
