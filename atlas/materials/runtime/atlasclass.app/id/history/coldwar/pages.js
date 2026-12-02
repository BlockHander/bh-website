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
    kicker: "Periode 8", title: "Perang Dingin dan hak-hak sipil", sub: '1945–1980',
    body: `
      <p class="lede">Amerika Serikat keluar dari Perang Dunia II sebagai negara terkaya dan terkuat di bumi, lalu menghabiskan tiga puluh lima tahun berikutnya mencoba memimpin dunia yang terbelah, sementara di dalam negeri orang berdebat tentang siapa yang sepenuhnya termasuk dalam demokrasi Amerika.</p>
      <p>Gambar ini adalah dunia dari ${M.SCN.world.y0} sampai ${M.SCN.world.y1}. Aliansi masa perang dengan Uni Soviet pecah dalam dua tahun. Merah adalah Amerika Serikat dan sekutu yang diikatnya lewat perjanjian; biru adalah Uni Soviet, negara-negara blok itu, dan pemerintahan komunis lainnya; gelap adalah dunia <b>nonblok</b>. Pin-pin itu adalah krisis, satu demi satu, saat kedua pihak paling dekat dengan perang atau berperang melalui pihak lain.</p>
      <p>College Board menyusun periode ini di sekitar tiga konsep kunci:</p>
      <table class="data">
        <tr><th>konsep kunci</th><th>singkatnya</th></tr>
        <tr><td>8.1 Perang Dingin</td><td>Menghadapi dunia pascaperang yang tidak pasti, AS menegaskan kepemimpinan global: <b>pembendungan (containment)</b> komunisme, ekonomi dunia pasar bebas, sistem keamanan internasional, dengan konsekuensi luas di dalam dan luar negeri. Kebijakan Perang Dingin memicu perdebatan tentang kekuasaan federal dan kebebasan sipil.</td></tr>
        <tr><td>8.2 Hak dan liberalisme</td><td>Gerakan-gerakan baru untuk hak sipil, dan upaya kaum liberal memperluas peran pemerintah, memicu tanggapan politik dan budaya dari kiri dan kanan.</td></tr>
        <tr><td>8.3 Kemakmuran dan perubahan</td><td>Pertumbuhan ekonomi pascaperang dan pergeseran penduduk (baby boom, pinggiran kota, Sun Belt) mengubah masyarakat, politik, dan budaya, serta memicu perdebatan moral dan politik yang tajam.</td></tr>
      </table>
      <p><b>Konteks.</b> Periode ini dibuka dengan kesepakatan 1945: Yalta dan Potsdam membiarkan tentara Soviet di Eropa Timur dan Jerman terbagi menjadi zona-zona; Perserikatan Bangsa-Bangsa didirikan; bom atom telah digunakan. New Deal membuat orang Amerika mengharapkan pemerintah federal yang aktif, dan perang telah mengirim orang Afrika-Amerika, Meksiko-Amerika, dan perempuan ke angkatan bersenjata dan industri perang, sehingga muncul tuntutan yang dinamai kampanye “Double V”: kemenangan di luar negeri dan di dalam negeri.</p>
      <p>Periode ini ditutup pada 1980 dengan suasana yang berbeda: setelah Vietnam, Watergate, dan guncangan minyak, kepercayaan pada pemerintah telah turun, konsensus liberal retak, dan gerakan konservatif siap merebut kekuasaan.</p>`,
    cam: { target: [ST.world, 0, 1.2], az: 0, el: 58, dist: 98 }, lit: 'hot', look: {}, scene: 'world',
    fig: "Dunia terbelah menjadi blok-blok, 1945–1980",
  },
  {
    kicker: '8.2', title: "Perang Dingin dari 1945 hingga 1980", sub: "pembendungan, di Eropa dan di Korea",
    body: `
      <p class="lede">Perang Dingin adalah persaingan antara Amerika Serikat dan Uni Soviet untuk kekuasaan dan pengaruh yang tidak pernah menjadi perang langsung di antara mereka, tetapi berayun antara konfrontasi, perang lewat pihak lain, dan masa-masa hidup berdampingan.</p>
      <p><b>Pembendungan.</b> Dalam “Long Telegram” dari Moskow (Februari 1946, sekitar 5,300 kata) dan sebuah artikel bertanda tangan “X” (1947), diplomat <b>George Kennan</b> berpendapat bahwa ekspansi Soviet harus dihadapi dengan tekanan balik yang tegas di mana pun ia mendesak. Churchill sebelumnya telah berbicara tentang “tirai besi” yang membentang di Eropa (Maret 1946).</p>
      <table class="data">
        <tr><th>tahun</th><th>langkah</th><th>apa yang dilakukannya</th></tr>
        <tr><td>1947</td><td><b>Doktrin Truman</b></td><td>$${M.TRUMAN.aid} juta untuk Yunani, yang melawan pemberontakan pimpinan komunis, dan Turki, yang ditekan Uni Soviet: AS akan mendukung “bangsa-bangsa merdeka” yang melawan penaklukan</td></tr>
        <tr><td>1947</td><td>National Security Act</td><td>membentuk Departemen Pertahanan, National Security Council, dan CIA</td></tr>
        <tr><td>1948–52</td><td><b>Marshall Plan</b></td><td>sekitar $${(M.MARSHALL_TOTAL / 1000).toFixed(1)} miliar untuk membangun kembali Eropa Barat dan melemahkan partai-partai komunis di sana; Soviet menolaknya untuk blok mereka</td></tr>
        <tr><td>1948–49</td><td><b>Jembatan Udara Berlin</b></td><td>ketika Stalin memblokade Berlin Barat, AS dan Inggris memasoknya lewat udara: sekitar ${M.BERLIN.tons} juta ton dalam sekitar ${k(M.BERLIN.flights)} penerbangan</td></tr>
        <tr><td>1949</td><td><b>NATO</b></td><td>aliansi militer masa damai pertama AS: serangan terhadap satu anggota adalah serangan terhadap semua</td></tr>
        <tr><td>1950</td><td><b>NSC-68</b></td><td>rencana rahasia untuk melipattigakan anggaran pertahanan dan memperkuat pasukan konvensional dan nuklir</td></tr>
      </table>
      <p>Pada 1949 Uni Soviet menguji bom atom dan kaum komunis memenangkan perang saudara Tiongkok. Pada Juni 1950 Korea Utara menyerbu Selatan. <b>Perang Korea</b> dilancarkan di bawah bendera Perserikatan Bangsa-Bangsa: setelah Utara mencapai <b>perimeter Pusan</b>, MacArthur mendarat di <b>Inchon</b> (15 September) dan maju hingga Yalu, sampai Tiongkok masuk dan mendorong pasukan PBB mundur. Truman memecat MacArthur karena menuntut perang yang lebih luas di depan umum, dan perang menemui jalan buntu di dekat paralel ke-38 sampai gencatan senjata ${M.monthOf(M.KOREA.armistice).replace(/^\w+/, 'July')}. Sekitar ${k(M.KOREA.usDead)} orang Amerika tewas di medan itu. Itu adalah <b>perang terbatas</b> untuk tujuan terbatas, dan ia memiliterisasi pembendungan di Asia.</p>
      <p><b>Pasang surut.</b> “New Look” Eisenhower bertumpu pada senjata nuklir (“pembalasan besar-besaran”); Soviet menjawab NATO dengan <b>Pakta Warsawa</b> (1955). Setelah Stalin meninggal, Khrushchev berbicara tentang “hidup berdampingan secara damai,” tetapi krisis menyusul: Hungaria (1956), Sputnik (1957), U-2 (1960), <b>Tembok Berlin</b> (1961), krisis rudal Kuba (1962). Kennedy menjawab dengan “respons fleksibel.” Di bawah Nixon dan Kissinger datang <b>détente</b>: Nixon di Tiongkok dan perjanjian senjata SALT I (1972), Helsinki Accords (1975). Itu berakhir dengan invasi Soviet ke Afghanistan pada Desember 1979.</p>`,
    cam: { target: [ST.europe + 2.2, 0.3, 0.6], az: 0, el: 54, dist: 66 }, lit: 'un', look: {}, scene: 'europe',
    fig: "Pembendungan: Eropa dan Korea, 1947–1955",
  },
  {
    kicker: '8.3', title: "Red Scare", sub: "memburu kaum komunis di dalam negeri, 1947–1954",
    body: `
      <p class="lede">Ketakutan akan komunisme di luar negeri menjadi perburuan kaum komunis di dalam negeri. Kedua partai mendukung pembendungan komunisme; orang Amerika berdebat sejauh mana pemerintah boleh mengungkap tersangka komunis tanpa menghancurkan kebebasan yang dibelanya.</p>
      <p><b>Penyebabnya.</b> Spionase Soviet nyata: mata-mata telah menyerahkan rahasia atom, dan bom Soviet (1949), “hilangnya” Tiongkok (1949), serta Perang Korea (1950) membuat bahaya terasa dekat. Para politisi menemukan bahwa menuduh lawan “lunak terhadap komunisme” mendatangkan suara.</p>
      <table class="data">
        <tr><th>tahun</th><th>peristiwa</th></tr>
        <tr><td>1947</td><td><b>Executive Order 9835</b> Truman membentuk pemeriksaan loyalitas pegawai federal</td></tr>
        <tr><td>1947</td><td><b>House Un-American Activities Committee</b> (HUAC, komite tetap sejak 1945, dibentuk 1938) menyelidiki Hollywood; <b>Hollywood Ten</b> menolak menjawab, masuk penjara, dan masuk daftar hitam</td></tr>
        <tr><td>1948–50</td><td>Whittaker Chambers menuduh <b>Alger Hiss</b>, mantan pejabat Departemen Luar Negeri; Hiss dihukum karena sumpah palsu (1950)</td></tr>
        <tr><td>1950</td><td>Di Wheeling, West Virginia, Senator <b>Joseph McCarthy</b> mengaku memegang daftar kaum komunis di Departemen Luar Negeri</td></tr>
        <tr><td>1950</td><td><b>McCarran Internal Security Act</b> mewajibkan kelompok komunis mendaftar, disahkan meski diveto Truman</td></tr>
        <tr><td>1951</td><td><i>Dennis v. United States</i> menguatkan hukuman terhadap pemimpin Partai Komunis berdasarkan Smith Act</td></tr>
        <tr><td>1953</td><td>Julius dan Ethel <b>Rosenberg</b> dieksekusi karena spionase atom; Executive Order 10450 Eisenhower melarang “penyimpangan seksual” dalam pekerjaan federal: <b>Lavender Scare</b> menyingkirkan ribuan gay dan lesbian dari pekerjaan pemerintah</td></tr>
        <tr><td>1954</td><td><b>Sidang Army–McCarthy</b> yang disiarkan televisi (${M.HEARINGS.days} hari); Senat mengecam McCarthy, ${M.CENSURE.yes}–${M.CENSURE.no}</td></tr>
      </table>
      <p><b>Dampaknya.</b> Ribuan orang kehilangan pekerjaan berdasarkan bukti lemah atau rahasia; guru dan pejabat menandatangani sumpah loyalitas; serikat pekerja mengeluarkan cabang yang dipimpin komunis; para penghibur masuk daftar hitam. Perbedaan pendapat dalam bentuk apa pun, termasuk aktivisme hak sipil (Paul Robeson kehilangan paspornya), bisa dicap subversif.</p>
      <p><b>Perdebatannya.</b> “Declaration of Conscience” (1950) Senator Republik <b>Margaret Chase Smith</b> membela “hak untuk mengkritik, hak untuk memiliki keyakinan yang tidak populer, hak untuk memprotes.” Eisenhower tidak menyukai McCarthy tetapi menghindari menghadapinya di depan umum. Di televisi, penasihat hukum angkatan darat Joseph Welch bertanya kepada McCarthy, “Have you no sense of decency?” dan dukungan untuk McCarthy runtuh.</p>
      <p>Gambarnya adalah sebuah ruang sidang. Setiap kursi penonton terisi merah saat orangnya disebut namanya, lebih cepat setelah 1950; kamera televisi tiba pada 1954, dan dengan pengecaman itu sang senator jatuh.</p>`,
    cam: { target: [ST.red, 0.9, 0.4], az: 0, el: 30, dist: 31 }, lit: 'named', look: {}, scene: 'red',
    fig: "Sebuah sidang Red Scare",
  },
  {
    kicker: '8.4', title: "Ekonomi setelah 1945", sub: "pertumbuhan, pinggiran kota, dan Sun Belt",
    body: `
      <p class="lede">Selama satu generasi setelah 1945, ekonomi Amerika tumbuh lebih cepat dan menyebarkan hasilnya lebih luas daripada sebelumnya: sektor swasta yang berkembang pesat, belanja federal, baby boom, dan teknologi baru saling menopang.</p>
      <table class="data">
        <tr><th>penyebab</th><th>contoh</th></tr>
        <tr><td>sektor swasta</td><td>mobil, kedirgantaraan, bahan kimia, elektronik; kredit konsumen (kartu Diners Club, 1950); kontrak serikat pekerja yang mengaitkan upah dengan produktivitas</td></tr>
        <tr><td>belanja federal</td><td><b>GI Bill</b> (1944): sekitar ${M.GIBILL.users} juta veteran memakai tunjangan pendidikan atau pelatihannya hingga 1956, dan GI Bill menjamin pinjaman rumah; belanja pertahanan Perang Dingin; <b>Federal-Aid Highway Act</b> (1956): sekitar ${k(M.HIGHWAY.miles)} mil jalan antarnegara bagian, $${M.HIGHWAY.bn} miliar disahkan, ${M.HIGHWAY.share}% dari pemerintah federal; National Defense Education Act (1958) setelah Sputnik</td></tr>
        <tr><td><b>baby boom</b></td><td>kelahiran naik dari ${M.births(1945).toFixed(2)} juta (1945) hingga puncak ${M.births(M.BOOM.peak).toFixed(2)} juta (${M.BOOM.peak}); sekitar 76 juta orang Amerika lahir dari ${M.BOOM.from} sampai ${M.BOOM.to}, pasar bagi rumah, sekolah, dan barang</td></tr>
        <tr><td>teknologi</td><td>televisi, komputer, pesawat jet, pendingin udara, vaksin polio</td></tr>
      </table>
      <p><b>Pinggiran kota.</b> Hipotek Federal Housing Administration dan VA membuat membeli rumah lebih murah daripada menyewa bagi jutaan keluarga kulit putih. William Levitt memproduksi massal <b>Levittown</b>, New York: ${k(M.LEVITTOWN.houses)} rumah, ${M.LEVITTOWN.from}–${M.LEVITTOWN.to}. Program yang sama melakukan <b>redlining</b> terhadap permukiman kulit hitam, dan perjanjian sewa Levittown melarang pembeli kulit hitam; <i>Shelley v. Kraemer</i> (1948) membuat perjanjian rasial tidak bisa ditegakkan di pengadilan, tetapi diskriminasi berlanjut sampai Fair Housing Act 1968. Kota-kota kehilangan penduduk, pekerjaan, dan pajak.</p>
      <p><b>Sun Belt.</b> Pabrik dan pangkalan pertahanan, pendingin udara, tanah murah, dan pajak rendah menarik orang dan industri ke Selatan dan Barat. Mobilitas sosial dan pendidikan tinggi naik bersama: pendaftaran kuliah melonjak berkat GI Bill dan universitas negeri.</p>
      <table class="data">
        <tr><th>negara bagian</th><th>1950</th><th>1980</th><th>pertumbuhan</th></tr>
        ${[...M.SUNBELT, ...M.RUSTBELT].map(st => `<tr><td>${st}</td><td>${M.POP[st][0].toFixed(2)} jt</td><td>${M.POP[st][1].toFixed(2)} jt</td><td>+${pct(M.POP[st][1], M.POP[st][0])}%</td></tr>`).join('')}
      </table>
      <p>Pada 1980 Sun Belt telah menjadi kekuatan politik: pinggiran kotanya menjadi basis konservatisme baru.</p>
      <p>Gambar ini menaikkan setiap negara bagian sesuai pertumbuhannya selama tiga dekade (merah, Sun Belt; biru, negara bagian industri lama), menggambar jalan antarnegara bagian utama, dan di belakangnya, kelahiran per tahun.</p>`,
    cam: { target: [ST.na - 1, 2.2, -2.6], az: 0, el: 40, dist: 64 }, lit: 'sunbelt', look: { sun: 1 }, scene: 'sun',
    fig: "Sun Belt, jalan antarnegara bagian, baby boom",
  },
  {
    kicker: '8.5', title: "Budaya setelah 1945", sub: "budaya massa dan para pengkritiknya",
    body: `
      <p class="lede">Budaya massa menjadi lebih seragam pada tahun-tahun pascaperang: acara televisi yang sama, barang iklan yang sama, rumah pinggiran kota yang sama. Keseragaman itu memunculkan tantangan dari seniman, kaum intelektual, dan pemuda pemberontak.</p>
      <p><b>Televisi</b> adalah mesinnya. Pada ${M.TV[3][0]}, ${M.TV[3][1]}% rumah tangga Amerika memiliki pesawat televisi; pada ${M.TV[14 - 1][0]}, ${M.TV[14 - 1][1]}%. Acara jaringan seperti <i>I Love Lucy</i> dan <i>Leave It to Beaver</i> menampilkan keluarga kulit putih, kelas menengah, pinggiran kota, dengan ayah yang bekerja dan ibu rumah tangga, dan iklan menjual produk yang menyertainya. Afiliasi agama tumbuh (kebaktian Billy Graham; “under God” ditambahkan pada Pledge of Allegiance, 1954), sebagian sebagai jawaban atas “komunisme tanpa Tuhan.”</p>
      <p>Ideal rumah tangga itu tidak cocok dengan setiap kehidupan: jutaan perempuan menikah bekerja untuk upah, dan pinggiran kota yang ditampilkan televisi menyingkirkan sebagian besar keluarga kulit hitam dan Latino.</p>
      <table class="data">
        <tr><th>tantangan</th><th>contoh</th></tr>
        <tr><td>kaum <b>Beat</b></td><td>Allen Ginsberg, “Howl” (1956); Jack Kerouac, <i>On the Road</i> (1957); Lawrence Ferlinghetti: spontanitas, jalan raya, penghinaan terhadap konformitas dan konsumerisme</td></tr>
        <tr><td><b>rock ’n’ roll</b></td><td>berakar pada rhythm and blues kulit hitam: Chuck Berry, Little Richard, Elvis Presley (di <i>The Ed Sullivan Show</i>, 1956); pasar remaja yang melintasi batas ras membuat orang tua cemas</td></tr>
        <tr><td>pengkritik</td><td>John Kenneth Galbraith, <i>The Affluent Society</i> (1958): kekayaan pribadi di tengah pengabaian publik; David Riesman, <i>The Lonely Crowd</i> (1950); William Whyte, <i>The Organization Man</i> (1956)</td></tr>
        <tr><td>film dan novel</td><td><i>The Catcher in the Rye</i> (1951), <i>Rebel Without a Cause</i> (1955)</td></tr>
        <tr><td>orang Amerika gay</td><td><b>Mattachine Society</b> (1950; pernyataan tujuannya, 1951) dan Daughters of Bilitis (1955): organisasi “homofil” pertama yang bertahan lama</td></tr>
        <tr><td>norma seksual</td><td>laporan Alfred Kinsey (1948, 1953) menunjukkan seberapa jauh perilaku menyimpang dari moralitas resmi</td></tr>
      </table>
      <p>Tantangan-tantangan ini kecil pada 1950-an, tetapi mempersiapkan budaya pemuda, kontrabudaya, dan gerakan hak kaum gay pada 1960-an.</p>
      <p>Dalam gambar ini, sebuah jalan di Levittown: setiap atap mendapat antena begitu bagian rumah tangganya di negeri ini sudah punya pesawat televisi, dan di belakangnya bagian itu menggambar dirinya sendiri.</p>`,
    cam: { target: [ST.levit, 1.8, 1.2], az: 0, el: 30, dist: 37 }, lit: 'antennas', look: {}, scene: 'levit',
    fig: "Sebuah jalan di Levittown, dan televisi",
  },
  {
    kicker: '8.6', title: "Langkah awal gerakan hak sipil", sub: "1940-an dan 1950-an",
    body: `
      <p class="lede">Berusaha mewujudkan janji Rekonstruksi, para aktivis hak sipil meraih kemenangan hukum dan politik melawan segregasi pada 1940-an dan 1950-an, tetapi kemajuan menuju kesetaraan berjalan lambat dan dihadang perlawanan sengit.</p>
      <p><b>Ketiga cabang pemerintahan</b> bertindak, didorong oleh para aktivis.</p>
      <table class="data">
        <tr><th>cabang</th><th>tindakan</th></tr>
        <tr><td>presiden</td><td>Komite Truman, <i>To Secure These Rights</i> (1947); <b>Executive Order 9981</b> (1948) mengakhiri segregasi di angkatan bersenjata (tuntas dalam praktik pada Perang Korea); Eisenhower mengirim Divisi Lintas Udara ke-101 ke Little Rock (1957)</td></tr>
        <tr><td>pengadilan</td><td>pengacara NAACP, Charles Hamilton Houston dan <b>Thurgood Marshall</b>: <i>Smith v. Allwright</i> (1944, pemilihan pendahuluan khusus kulit putih); <i>Sweatt v. Painter</i> dan <i>McLaurin</i> (1950, sekolah pascasarjana); <b><i>Brown v. Board of Education</i></b> (17 Mei 1954): “fasilitas pendidikan yang terpisah pada dasarnya tidak setara,” membatalkan <i>Plessy</i> untuk sekolah negeri, 9–0; <i>Brown II</i> (1955): hapuskan segregasi “dengan kecepatan yang disengaja”</td></tr>
        <tr><td>Kongres</td><td><b>Civil Rights Act of 1957</b>, yang pertama sejak Rekonstruksi: Komisi Hak Sipil dan divisi hak sipil di Departemen Kehakiman</td></tr>
      </table>
      <p>Orang Amerika keturunan Meksiko berjuang dengan cara yang sama: <i>Mendez v. Westminster</i> (1947) mengakhiri segregasi anak-anak keturunan Meksiko di sekolah-sekolah California, dan <i>Hernandez v. Texas</i> (1954) menetapkan bahwa Amendemen Keempat Belas melindungi orang Amerika keturunan Meksiko dari pengecualian sebagai juri. Jackie Robinson menembus batas warna kulit di bisbol pada 1947.</p>
      <p><b>Perlawanan.</b> Para pemimpin kulit putih Selatan menjawab dengan “perlawanan besar-besaran”: ${M.MANIFESTO.signers} anggota Kongres menandatangani <b>Southern Manifesto</b> (1956) menentang <i>Brown</i>. Pembunuhan <b>Emmett Till</b>, bocah empat belas tahun, di Mississippi (1955), dan keputusan ibunya membuka peti jenazah, mengguncang bangsa.</p>
      <p><b>Montgomery.</b> Pada 1 Desember 1955, <b>Rosa Parks</b>, sekretaris NAACP setempat, menolak menyerahkan tempat duduknya (Claudette Colvin, lima belas tahun, melakukan hal yang sama pada Maret tahun itu). Warga kulit hitam, yang diorganisasi oleh Women’s Political Council pimpinan Jo Ann Robinson dan dipimpin oleh Pendeta muda <b>Martin Luther King Jr.</b>, memboikot bus selama ${M.BOYCOTT.days} hari, berjalan kaki dan menumpang bersama, sampai <i>Browder v. Gayle</i> membatalkan segregasi bus. King dan yang lain mendirikan <b>Southern Christian Leadership Conference</b> (1957) untuk menyebarkan protes tanpa kekerasan.</p>
      <p><b>Little Rock.</b> Pada September 1957 Gubernur Orval Faubus mengerahkan Garda Nasional untuk menghalangi sembilan siswa kulit hitam masuk ke Central High School. Eisenhower, yang bukan pejuang hak sipil, mengambil alih komando Garda dan mengirim pasukan payung untuk mengawal <b>Little Rock Nine</b>.</p>`,
    cam: { target: [ST.rights - 0.2, 0.7, 1.3], az: 0, el: 34, dist: 39 }, lit: 'boycott', look: {}, scene: 'rights',
    fig: "Montgomery dan Little Rock",
  },
  {
    kicker: '8.7', title: "Amerika sebagai kekuatan dunia", sub: "dunia ketiga, persenjataan, di tepi jurang",
    body: `
      <p class="lede">Perang Dingin menyebar ke setiap benua. Kedua belah pihak merayu negara-negara baru hasil dekolonisasi, yang banyak di antaranya menolak memilih; di Amerika Latin, Amerika Serikat mendukung pemerintah nonkomunis apa pun komitmen mereka pada demokrasi; dan orang Amerika memperdebatkan biaya persenjataan nuklir yang sangat besar.</p>
      <table class="data">
        <tr><th>kawasan</th><th>tindakan AS</th></tr>
        <tr><td>Amerika Latin</td><td>kudeta yang didukung CIA terhadap presiden terpilih Guatemala, Jacobo Árbenz (1954); invasi <b>Teluk Babi</b> yang gagal oleh sekitar ${k(M.BAY_OF_PIGS.exiles)} orang buangan Kuba terlatih CIA (1961); Alliance for Progress (1961); pengiriman pasukan ke Republik Dominika (1965); dukungan atas kudeta terhadap Salvador Allende di Chile (1973)</td></tr>
        <tr><td>Timur Tengah</td><td>kudeta yang didukung CIA terhadap Mohammad Mosaddegh di Iran (1953), memulihkan kekuasaan shah; dalam <b>krisis Suez</b> (1956) Eisenhower memaksa Inggris, Prancis, dan Israel mundur dari Mesir; <b>Doktrin Eisenhower</b> (1957) menjanjikan bantuan melawan komunisme, dan Marinir mendarat di Lebanon (1958); Carter menengahi Persetujuan Camp David antara Mesir dan Israel (1978)</td></tr>
        <tr><td>Afrika dan Asia</td><td>negara-negara baru (Ghana, 1957; tujuh belas di Afrika pada 1960) dirayu dengan bantuan dan Peace Corps (1961); banyak yang bergabung dalam <b>gerakan nonblok</b> (Beograd, 1961); persaingan Perang Dingin memicu perang di Kongo dan Angola</td></tr>
      </table>
      <p><b>Krisis rudal Kuba.</b> Pada Oktober 1962 pesawat mata-mata Amerika menemukan rudal Soviet di Kuba. Pada 22 Oktober Kennedy memberi tahu bangsa tentang rudal jarak menengah “yang mampu membawa hulu ledak nuklir sejauh lebih dari 1,000 mil laut” dan tentang lokasi rudal “yang mampu menempuh jarak lebih dari dua kali lipatnya.” Ia memberlakukan <b>karantina</b> laut. Setelah ${M.CRISIS.days} hari Khrushchev setuju menarik rudal-rudal itu sebagai imbalan janji AS untuk tidak menyerbu Kuba dan, secara rahasia, penarikan rudal AS dari Turki. Jalur telepon langsung dan Limited Test Ban Treaty (1963) menyusul.</p>
      <p><b>Persenjataan yang diperdebatkan.</b> AS membangun persenjataan lebih dari ${k(Math.floor(W.us[6][1] / 1000) * 1000)} hulu ledak pada pertengahan 1960-an; Soviet melampauinya sekitar 1978. Para ahli strategi berbicara tentang <b>kehancuran yang saling dijamin</b>; para pengkritik seperti SANE (1957) berkampanye menentang uji coba. Saat meninggalkan jabatan, Eisenhower mengingatkan agar waspada terhadap “perolehan pengaruh yang tidak semestinya, baik dicari maupun tidak, oleh <b>kompleks industri-militer</b>.”</p>
      <table class="data">
        <tr><th>hulu ledak</th>${[1950, 1960, 1970, 1980].map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>Amerika Serikat</td>${[1950, 1960, 1970, 1980].map(y => `<td>${k(M.interp(W.us, y))}</td>`).join('')}</tr>
        <tr><td>Uni Soviet</td>${[1950, 1960, 1970, 1980].map(y => `<td>${k(M.interp(W.su, y))}</td>`).join('')}</tr>
      </table>
      <p class="note">Hulu ledak: Norris dan Kristensen, <i>Bulletin of the Atomic Scientists</i> (2010).</p>`,
    cam: { target: [ST.na + 3, 2.2, -1.6], az: 0, el: 42, dist: 58 }, lit: 'ranges', look: { cuba: 1 }, scene: 'cuba',
    fig: "Rudal di Kuba, dan persenjataan kedua pihak",
  },
  {
    kicker: '8.8', title: "Perang Vietnam", sub: "perang terpanjang dalam kebijakan pembendungan",
    body: `
      <p class="lede">Amerika Serikat berperang di Vietnam untuk membendung komunisme di Asia; kaum komunis Vietnam berperang untuk menyatukan negara mereka dan mengakhiri kekuasaan asing. Perang ini memecah belah orang Amerika dan memunculkan perdebatan berkepanjangan tentang kekuasaan presiden untuk berperang.</p>
      <p><b>Asal-usul.</b> Viet Minh pimpinan <b>Ho Chi Minh</b>, kaum komunis dan nasionalis, melawan Prancis demi kemerdekaan; AS membiayai sebagian besar ongkos perang Prancis. Setelah kekalahan Prancis di Dien Bien Phu, <b>Persetujuan Jenewa</b> (1954) membagi Vietnam di paralel ke-17 sampai pemilu yang dijadwalkan pada 1956. Eisenhower, yang menjelaskan taruhannya dengan <b>teori domino</b>, mendukung Vietnam Selatan di bawah <b>Ngo Dinh Diem</b>, yang menolak pemilu itu. <b>Front Pembebasan Nasional</b> (Viet Cong) bangkit melawan pemerintahan Diem yang represif (1960), dipasok lewat Jalur Ho Chi Minh.</p>
      <table class="data">
        <tr><th>tahun</th><th>eskalasi dan penarikan</th></tr>
        <tr><td>1961–63</td><td>Kennedy menaikkan jumlah penasihat dari sekitar ${k(M.troopsAt(1961) * 1000)} menjadi sekitar ${k(M.troopsAt(1964) * 1000)}; Diem tewas dalam kudeta (November 1963)</td></tr>
        <tr><td>1964</td><td><b>Resolusi Teluk Tonkin</b> (DPR ${M.VIET.tonkinHouse.join('–')}, Senat ${M.VIET.tonkinSenate.join('–')}): Kongres mengizinkan Johnson menggunakan kekuatan sesuai penilaiannya</td></tr>
        <tr><td>1965–68</td><td>pengeboman Vietnam Utara (Rolling Thunder) dan pasukan darat: ${k(M.troopsAt(1966) * 1000)} pada akhir 1965, ${k(M.troopsAt(1969) * 1000)} pada akhir 1968 (puncak sekitar ${k(M.PEAK.troops * 1000)}, April 1969)</td></tr>
        <tr><td>1968</td><td><b>Ofensif Tet</b>: kekalahan militer bagi kaum komunis tetapi kejutan politik; Johnson tidak akan mencalonkan diri lagi; pembantaian My Lai</td></tr>
        <tr><td>1969–73</td><td><b>Vietnamisasi</b> Nixon menarik pasukan Amerika sambil mengebom lebih keras, menyerbu Kamboja (1970); <b>Pentagon Papers</b> (1971) menunjukkan para pejabat telah menyesatkan publik; <b>Persetujuan Damai Paris</b> (Januari 1973)</td></tr>
        <tr><td>1975</td><td>Vietnam Utara menaklukkan Selatan: Saigon jatuh pada 30 April</td></tr>
      </table>
      <p>Sekitar ${k(M.VIET.usDead)} orang Amerika tewas; korban jiwa Vietnam mencapai jutaan, dengan ratusan ribu lainnya di Laos dan Kamboja.</p>
      <p><b>Kekuasaan eksekutif.</b> Dua presiden melancarkan perang tanpa deklarasi, dan jurang antara optimisme resmi dan kenyataan di berita, “jurang kredibilitas,” mengikis kepercayaan pada pemerintah. Kongres mencabut Resolusi Tonkin (1971) dan mengesahkan <b>War Powers Resolution</b> (1973) meski di-veto Nixon: presiden harus melapor dalam 48 jam dan menarik pasukan dalam 60 hari (paling lama 90) tanpa persetujuan Kongres.</p>
      <p>Gambar: Utara (biru) dan Selatan (merah) sejak 1954, jalur logistik, kota-kota yang diserang saat Tet, satu balok merah untuk setiap 50,000 orang Amerika, jatuhnya Selatan pada 1975, dan jumlah pasukan di baliknya.</p>`,
    cam: { target: [ST.viet, 2.0, -1.4], az: 0, el: 46, dist: 54 }, lit: 'usforces', look: {}, scene: 'viet',
    fig: "Vietnam, 1954–1975",
  },
  {
    kicker: '8.9', title: "Great Society", sub: "liberalisme di puncak kejayaan",
    body: `
      <p class="lede">Pada pertengahan 1960-an liberalisme, yang dibangun di atas antikomunisme di luar negeri dan keyakinan teguh bahwa pemerintah dapat memecahkan masalah sosial di dalam negeri, mencapai puncaknya. <b>Great Society</b> Lyndon Johnson memakai hukum dan dana federal untuk mengakhiri diskriminasi rasial, menghapus kemiskinan, dan menangani masalah sosial lainnya.</p>
      <p><b>Kemiskinan di tengah kelimpahan.</b> <i>The Other America</i> (1962) karya Michael Harrington menunjukkan puluhan juta orang hidup miskin di Appalachia, Selatan pedesaan, dan pusat-pusat kota. Pada ${M.POVERTY[0][0]}, ${M.POVERTY[0][1]}% orang Amerika miskin; di antara mereka yang berusia 65 tahun ke atas, ${M.POVERTY_OLD[0][1]}%. “New Frontier” Kennedy mengusulkan program-program yang sebagian besar dihambat Kongres; setelah ia dibunuh, Johnson menyatakan “perang tanpa syarat melawan kemiskinan” (Januari 1964) dan menang telak atas Barry Goldwater (${M.ELECTION64.lbj}–${M.ELECTION64.goldwater} suara elektoral, ${M.ELECTION64.pct}% suara) dengan mayoritas besar Demokrat di Kongres.</p>
      <table class="data">
        <tr><th>bidang</th><th>undang-undang dan program</th></tr>
        <tr><td>kemiskinan</td><td><b>Economic Opportunity Act</b> (1964): Job Corps, VISTA, Community Action (“partisipasi maksimum yang layak” dari kaum miskin), dan Head Start (1965); kupon makanan</td></tr>
        <tr><td>kesehatan</td><td><b>Medicare</b> (asuransi kesehatan bagi yang berusia 65 tahun ke atas, lewat Jaminan Sosial) dan <b>Medicaid</b> (bagi kaum miskin, dijalankan negara bagian), 1965</td></tr>
        <tr><td>pendidikan</td><td>Elementary and Secondary Education Act (bantuan federal untuk distrik miskin) dan Higher Education Act (beasiswa, pinjaman), 1965</td></tr>
        <tr><td>hak-hak</td><td>Civil Rights Act (1964), Voting Rights Act (1965), Fair Housing Act (1968)</td></tr>
        <tr><td>kota, seni, lahan</td><td>Department of Housing and Urban Development; National Endowments for the Arts and Humanities; penyiaran publik; Wilderness Act; undang-undang udara dan air</td></tr>
      </table>
      <p><b>Imigrasi.</b> <b>Immigration and Nationality Act of 1965</b> (Hart–Celler) mengakhiri kuota asal negara tahun 1924, yang menguntungkan Eropa utara dan barat, dan memberi prioritas pada penyatuan keluarga dan keterampilan. Tanpa terduga, undang-undang ini membuka jalan bagi imigrasi besar dari Asia dan Amerika Latin; pengungsi Kuba (Cuban Adjustment Act, 1966) dan, setelah 1975, pengungsi Vietnam, Laos, dan Kamboja menyusul.</p>
      <p><b>Hasil dan para pengkritik.</b> Tingkat kemiskinan turun menjadi ${M.point(M.POVERTY, 1973)[1]}% pada 1973, dan menjadi ${M.povertyOldAt(1980).toFixed(1)}% di kalangan lansia pada 1980, dibantu oleh pertumbuhan ekonomi dan Jaminan Sosial serta program-program baru. Kaum konservatif menyerang biayanya dan jangkauan kekuasaan federal; kaum radikal mengatakan hasilnya terlalu sedikit; dan Perang Vietnam menguras dana dan perhatian: “meriam dan mentega” memicu inflasi.</p>`,
    cam: { target: [ST.great + 0.2, 1.7, 0.2], az: 0, el: 20, dist: 39 }, lit: 'laws', look: {}, scene: 'great',
    fig: "Great Society, dan kemiskinan",
  },
  {
    kicker: '8.10', title: "Gerakan hak sipil Afrika-Amerika", sub: "1960-an",
    body: `
      <p class="lede">Pada 1960-an para aktivis, yang paling menonjol dipimpin Martin Luther King Jr., memadukan gugatan hukum, aksi langsung, dan protes tanpa kekerasan untuk memaksa pemerintah federal mengakhiri segregasi hukum dan melindungi hak pilih. Perlawanan yang terus berlanjut, dan lambatnya perubahan, memperdalam perdebatan tentang antikekerasan setelah 1965.</p>
      <table class="data">
        <tr><th>tahun</th><th>kampanye</th></tr>
        <tr><td>1960</td><td>empat mahasiswa duduk mogok di konter makan siang di <b>Greensboro</b>; aksi duduk menyebar; Ella Baker ikut mendirikan <b>Student Nonviolent Coordinating Committee</b> (SNCC)</td></tr>
        <tr><td>1961</td><td><b>Freedom Rides</b> terintegrasi dari CORE menguji larangan segregasi perjalanan antarnegara bagian; para penumpang dipukuli di Anniston, Birmingham, dan Montgomery</td></tr>
        <tr><td>1963</td><td><b>Birmingham</b>: anjing polisi dan semprotan selang air pemadam pada anak-anak yang berbaris; “Letter from Birmingham Jail” karya King; Medgar Evers dibunuh; <b>March on Washington</b> (sekitar ${k(M.MARCH63.crowd)} orang), “I Have a Dream”; empat gadis tewas dalam pengeboman gereja</td></tr>
        <tr><td>1964</td><td><b>Freedom Summer</b> mendaftarkan pemilih di Mississippi; tiga pekerja dibunuh; Fannie Lou Hamer dan Mississippi Freedom Democratic Party menantang konvensi partai</td></tr>
        <tr><td>1965</td><td><b>Selma</b>: polisi negara bagian memukuli para pawai di Edmund Pettus Bridge (“Bloody Sunday”); pawai ke Montgomery</td></tr>
      </table>
      <p><b>Tanggapan federal.</b> <b>Civil Rights Act of 1964</b> (disahkan melewati filibuster Selatan, kloter ${M.CRA64.cloture.join('–')}) melarang segregasi di fasilitas umum dan diskriminasi dalam pekerjaan berdasarkan ras, warna kulit, agama, jenis kelamin, atau asal kebangsaan (Title VII, ditegakkan oleh EEOC). <b>Amendemen Kedua Puluh Empat</b> (1964) mengakhiri pajak pemilu dalam pemilihan federal. <b>Voting Rights Act of 1965</b> menangguhkan tes baca-tulis dan mengirim pemeriksa federal ke tempat-tempat di mana kurang dari separuh orang dewasa terdaftar atau memilih, serta mewajibkan tempat-tempat itu meminta izin Washington untuk perubahan aturan pemilihan.</p>
      <table class="data">
        <tr><th>pendaftaran nonkulit putih</th>${Object.keys(M.REG).map(st => `<th>${st}</th>`).join('')}</tr>
        <tr><td>sebelum (1962–64)</td>${Object.keys(M.REG).map(st => `<td>${reg(st)[0]}%</td>`).join('')}</tr>
        <tr><td>sesudah (1966–67)</td>${Object.keys(M.REG).map(st => `<td>${reg(st)[1]}%</td>`).join('')}</tr>
      </table>
      <p class="note">U.S. Commission on Civil Rights, <i>Political Participation</i> (1968).</p>
      <p><b>Pengadilan.</b> Warren Court memperluas hak dan kebebasan: <i>Bailey v. Patterson</i> (1962, transportasi tersegregasi), <i>Gideon v. Wainwright</i> (1963, pengacara bagi orang miskin), <i>Heart of Atlanta Motel</i> (1964, menguatkan Civil Rights Act), <i>Miranda v. Arizona</i> (1966), <i>Loving v. Virginia</i> (1967, pernikahan antarras), <i>Jones v. Mayer</i> (1968, perumahan). Thurgood Marshall bergabung dengan Mahkamah pada 1967.</p>
      <p><b>Perdebatan.</b> <b>Malcolm X</b> menolak integrasi dan antikekerasan demi pembelaan diri dan kebanggaan kulit hitam (dibunuh 1965); “<b>Black Power</b>” Stokely Carmichael (1966) dan <b>Black Panther Party</b> (1966) beralih ke kemandirian dan kendali komunitas. Kerusuhan di Watts (1965), Detroit (1967), dan seratus kota lain menyusul; <b>Kerner Commission</b> (1968) memperingatkan bahwa bangsa ini “bergerak menuju dua masyarakat, satu hitam, satu putih.” King, yang beralih ke isu kemiskinan lewat Poor People’s Campaign, dibunuh pada 4 April 1968.</p>`,
    cam: { target: [ST.na + 3, 2.0, -2.6], az: 0, el: 38, dist: 40 }, lit: 'registration', look: { vote: 1 }, scene: 'vote',
    fig: "Hak pilih di wilayah Selatan, 1960–1968",
  },
  {
    kicker: '8.11', title: "Gerakan hak sipil meluas", sub: "perempuan, Latino, penduduk asli Amerika, Amerika keturunan Asia, kaum gay",
    body: `
      <p class="lede">Gerakan Afrika-Amerika menjadi teladan. Kaum feminis, Latino, penduduk asli Amerika, Amerika keturunan Asia, serta aktivis gay dan lesbian meminjam strateginya untuk menuntut kesetaraan hukum, ekonomi, dan sosial serta ganti rugi atas ketidakadilan masa lalu.</p>
      <table class="data">
        <tr><th>gerakan</th><th>tokoh, kelompok, dan capaian</th></tr>
        <tr><td><b>perempuan</b></td><td>Betty Friedan, <i>The Feminine Mystique</i> (1963), tentang “masalah yang tak bernama”; Equal Pay Act (1963); kata “sex” dalam Title VII (1964); <b>National Organization for Women</b> (1966, Friedan, Pauli Murray); pembebasan perempuan (protes di Miss America, 1968); Gloria Steinem dan Dorothy Pitman Hughes; Shirley Chisholm, perempuan kulit hitam pertama di Kongres (1968) dan calon presiden (1972); <b>Title IX</b> (1972); ERA dikirim ke negara-negara bagian (1972); <i>Roe v. Wade</i> (1973)</td></tr>
        <tr><td><b>Latino</b></td><td>César Chávez, Dolores Huerta, dan Larry Itliong: <b>United Farm Workers</b> serta mogok dan boikot anggur Delano (1965–70); gerakan Chicano: Brown Berets, aksi mogok sekolah di East Los Angeles (1968), Chicano Moratorium menentang perang (1970), partai La Raza Unida; MALDEF (1968); Young Lords (Puerto Riko); Bilingual Education Act (1968)</td></tr>
        <tr><td><b>penduduk asli Amerika</b></td><td>menentang “terminasi” suku-suku: National Indian Youth Council (1961, Clyde Warrior); <b>American Indian Movement</b> (1968); pendudukan <b>Alcatraz</b> 1969–71; Trail of Broken Treaties (1972); <b>Wounded Knee</b> (1973); Indian Self-Determination and Education Assistance Act (1975)</td></tr>
        <tr><td><b>Amerika keturunan Asia</b></td><td>istilah “Asian American” (Yuji Ichioka dan Emma Gee, 1968); mogok di San Francisco State (1968–69) berhasil mendirikan fakultas studi etnis pertama; Yuri Kochiyama; kampanye ganti rugi atas penahanan masa perang (Executive Order 9066 resmi dicabut, 1976)</td></tr>
        <tr><td><b>gay dan lesbian</b></td><td>Frank Kameny, dipecat dari pemerintah, berunjuk rasa menuntut perlakuan setara (1965); pemberontakan <b>Stonewall</b> di New York (Juni 1969), bersama Marsha P. Johnson dan Sylvia Rivera; Gay Liberation Front; psikiater berhenti menyebut homoseksualitas sebagai penyakit (1973); Harvey Milk terpilih di San Francisco (1977)</td></tr>
      </table>
      <p><b>Norma seksual.</b> Kaum feminis dalam kontrabudaya menolak nilai-nilai orang tua mereka dan mendorong perubahan norma seksual, dibantu pil KB (1960) dan <i>Griswold v. Connecticut</i> (1965).</p>
      <p><b>Kesinambungan dan batasan.</b> Setiap gerakan memenangkan undang-undang dan putusan pengadilan lebih cepat daripada mengubah pendapatan, sekolah, atau lingkungan tempat tinggal, dan masing-masing terpecah antara kaum moderat dan radikal, seperti gerakan Afrika-Amerika sebelumnya.</p>
      <p>Gambar menata gerakan-gerakan itu berdampingan sebagai jalur pada satu garis waktu, dengan perjuangan kebebasan Afrika-Amerika (gelap) di urutan pertama.</p>`,
    cam: { target: [ST.expand - 3.2, 0.2, -0.4], az: 0, el: 52, dist: 64 }, lit: 'women', look: {}, scene: 'expand',
    fig: "Gerakan-gerakan, 1960–1980",
  },
  {
    kicker: '8.12', title: "Budaya anak muda 1960-an", sub: "Kiri Baru, gerakan antiperang, dan kontrabudaya",
    body: `
      <p class="lede">Generasi baby boom beranjak dewasa pada 1960-an. Banyak anak muda menolak nilai politik, sosial, dan ekonomi orang tua mereka; Perang Vietnam mengubah perbedaan pendapat mereka menjadi gerakan antiperang terbesar dalam sejarah Amerika.</p>
      <p><b>Kiri Baru.</b> <b>Port Huron Statement</b> dari Students for a Democratic Society (1962, terutama Tom Hayden) menyerukan “demokrasi partisipatif.” <b>Free Speech Movement</b> di Berkeley (1964, Mario Savio) memprotes pembatasan kegiatan politik di kampus. Kelompok-kelompok kiri juga menolak liberalisme itu sendiri, dengan alasan bahwa para pemimpin liberal berbuat terlalu sedikit untuk mengubah ketimpangan ras dan ekonomi di dalam negeri dan menjalankan kebijakan tak bermoral di luar negeri.</p>
      <p><b>Gerakan antiperang.</b> Kebijakan luar negeri antikomunis hampir tak ditentang sebelum Vietnam. Seiring perang meningkat, protes pun meningkat: teach-in (1965), pembakaran kartu wajib militer, penolakan petinju Muhammad Ali untuk wajib militer (1967), March on the Pentagon (Oktober 1967), bentrokan di konvensi Demokrat di Chicago (1968), Moratorium nasional (Oktober 1969). Protes kadang berakhir dengan kekerasan: Garda Nasional Ohio menewaskan ${M.KENT.killed} mahasiswa di <b>Kent State</b> (4 Mei 1970) dan polisi menewaskan ${M.JACKSON.killed} orang di Jackson State. <b>Amendemen Kedua Puluh Enam</b> (1971) menurunkan usia memilih menjadi 18 tahun: cukup umur untuk wajib militer, cukup umur untuk memilih.</p>
      <table class="data">
        <tr><th>Gallup</th>${M.MISTAKE.filter((_, i) => i % 2 === 0 || i === M.MISTAKE.length - 1).map(([t]) => `<th>${M.monthOf(t)}</th>`).join('')}</tr>
        <tr><td>“sebuah kesalahan”</td>${M.MISTAKE.filter((_, i) => i % 2 === 0 || i === M.MISTAKE.length - 1).map(([, v]) => `<td>${v}%</td>`).join('')}</tr>
      </table>
      <p class="note">“Mengingat perkembangan sejak kita mulai berperang di Vietnam, menurut Anda apakah AS telah membuat kesalahan dengan mengirim pasukan untuk berperang di Vietnam?”</p>
      <p><b>Kontrabudaya.</b> Kaum hippie, musik Bob Dylan, Joan Baez, dan Beatles, “Summer of Love” (1967) dan <b>Woodstock</b> (1969) menolak konsumerisme, konformitas, dan pengekangan seksual; narkoba, komune, dan agama Timur menyebar. Kontrabudaya membuat kehidupan Amerika lebih santai (dalam berpakaian, berbicara, dan tata krama) dan mengubah norma seksual lebih langgeng daripada pengaruhnya terhadap kebijakan politik.</p>
      <p><b>Tidak semua anak muda.</b> Young Americans for Freedom (Sharon Statement, 1960) menggalang mahasiswa konservatif, dan jutaan anak muda Amerika dari kelas pekerja bertugas di Vietnam. Nixon berseru kepada “silent majority” (1969) untuk melawan para pengunjuk rasa.</p>
      <p>Gambar ini menyurvei seratus orang Amerika di depan Pentagon: setiap sosok merah berkata bahwa perang itu sebuah kesalahan.</p>`,
    cam: { target: [ST.youth + 0.3, 1.3, 1.0], az: 0, el: 30, dist: 37 }, lit: 'poll', look: {}, scene: 'youth',
    fig: "Apakah Vietnam sebuah kesalahan? 1965–1971",
  },
  {
    kicker: '8.13', title: "Lingkungan dan sumber daya alam", sub: '1968–1980',
    body: `
      <p class="lede">Bencana pencemaran dan gerakan lingkungan yang tumbuh mendorong Kongres dan presiden membentuk kerangka modern hukum lingkungan dalam beberapa tahun di sekitar 1970, sementara krisis minyak di Timur Tengah memperlihatkan betapa bergantungnya Amerika Serikat pada energi impor.</p>
      <p><b>Gerakan.</b> <i>Silent Spring</i> (1962) karya Rachel Carson menunjukkan bagaimana DDT meracuni burung dan rantai makanan. Tumpahan minyak di lepas pantai Santa Barbara (Januari 1969) dan terbakarnya Sungai Cuyahoga yang berlapis minyak di Cleveland (Juni 1969) membuat pencemaran terasa nyata. Pada <b>Earth Day</b> pertama, 22 April 1970, sekitar ${M.EARTHDAY.people} juta orang Amerika ikut serta.</p>
      <table class="data">
        <tr><th>tahun</th><th>undang-undang atau lembaga</th></tr>
        <tr><td>1970</td><td><b>National Environmental Policy Act</b> (ditandatangani 1 Januari): pernyataan dampak lingkungan untuk proyek federal</td></tr>
        <tr><td>1970</td><td><b>Environmental Protection Agency</b>, dibentuk lewat rencana reorganisasi Nixon (dibuka 2 Desember); <b>Clean Air Act</b> 1970</td></tr>
        <tr><td>1972</td><td>Clean Water Act; EPA melarang sebagian besar penggunaan DDT</td></tr>
        <tr><td>1973</td><td><b>Endangered Species Act</b></td></tr>
        <tr><td>1980</td><td>Superfund, setelah limbah beracun di <b>Love Canal</b>, New York (1978)</td></tr>
      </table>
      <p>Kecelakaan nuklir di <b>Three Mile Island</b> (Maret 1979) membuat banyak orang Amerika menentang tenaga nuklir.</p>
      <p><b>Minyak dan Timur Tengah.</b> Ideologi (membendung pengaruh Soviet), komitmen militer (dukungan untuk Israel, shah Iran), dan ekonomi (minyak) membentuk kebijakan AS di kawasan itu. Ketika AS memasok kembali Israel dalam perang Oktober 1973, produsen minyak Arab mengembargo Amerika Serikat (Oktober 1973 – Maret 1974): harga resmi minyak Arab naik dari $${M.OIL[3][1].toFixed(2)} per barel pada 1973 menjadi $${M.OIL[4][1].toFixed(2)} pada 1974 (rata-rata tahunan). Revolusi Iran (1979) membawa guncangan kedua: $${M.OIL[10][1].toFixed(2)} pada 1980. Orang Amerika mengantre di pom bensin; inflasi dan pengangguran naik bersamaan.</p>
      <p><b>Kebijakan energi.</b> Washington berusaha menyusun kebijakan energi nasional: batas kecepatan 55 mil per jam (1974), Cadangan Minyak Strategis dan standar efisiensi bahan bakar mobil (1975), <b>Department of Energy</b> (1977), dan seruan Carter untuk berhemat serta mencari sumber baru.</p>
      <p class="note">Minyak: harga resmi Arabian Light, rata-rata tahunan (Energy Institute Statistical Review).</p>`,
    cam: { target: [ST.env + 0.4, 1.6, 0.6], az: 0, el: 26, dist: 35 }, lit: 'smoke', look: {}, scene: 'env',
    fig: "Pencemaran, protes, dan minyak, 1960–1980",
  },
  {
    kicker: '8.14', title: "Masyarakat dalam peralihan", sub: "konservatisme, ketidakpercayaan, dan perang budaya",
    body: `
      <p class="lede">Pada 1970-an konsensus liberal diserang dari kanan, keyakinan orang Amerika bahwa pemerintah dapat memecahkan masalah runtuh, dan kaum konservatif serta liberal bertikai soal ras, jenis kelamin, agama, dan kekuasaan Washington.</p>
      <p><b>Konservatisme bangkit.</b> Pada 1960-an kaum konservatif menantang undang-undang dan putusan pengadilan liberal, kemerosotan moral yang mereka rasakan, dan kebijakan luar negeri yang menurut mereka terlalu lunak. <i>National Review</i> (1955) karya William F. Buckley dan Young Americans for Freedom (1960) memberi gerakan ini gagasan dan penggerak. Barry Goldwater kalah pada 1964 tetapi memenangkan Deep South; Ronald Reagan memenangkan jabatan gubernur California (1966); George Wallace (1968) serta “silent majority” dan “law and order” ala Nixon menarik orang kulit putih Selatan dan kelas pekerja Utara menjauh dari Demokrat.</p>
      <p><b>Ketidakpercayaan.</b> Kesulitan ekonomi, skandal politik, dan krisis luar negeri mengikis kepercayaan. Kepercayaan pada Washington “selalu” atau “hampir selalu” turun dari ${M.TRUST[1][1]}% (${M.TRUST[1][0]}) menjadi ${M.TRUST[9][1]}% (${M.TRUST[9][0]}).</p>
      <table class="data">
        <tr><th>masalah</th><th>peristiwa</th></tr>
        <tr><td>skandal</td><td><b>Watergate</b>: pembobolan kantor Democratic National Committee (Juni 1972), upaya menutup-nutupi, rekaman, <i>United States v. Nixon</i> (1974); Nixon mengundurkan diri pada 9 Agustus 1974; Ford memberinya pengampunan</td></tr>
        <tr><td>ekonomi</td><td><b>stagflasi</b>: inflasi ${M.STAG.infl[1974]}% (1974) dan ${M.STAG.infl[1980]}% (1980) dengan pengangguran ${M.STAG.unemp[1975]}% (1975); Nixon memutus kaitan dolar dengan emas (1971); pabrik-pabrik tutup di seluruh “Rust Belt”</td></tr>
        <tr><td>krisis luar negeri</td><td>jatuhnya Saigon (1975); Revolusi Iran; ${M.HOSTAGE.held} orang Amerika disandera selama ${M.HOSTAGE.days} hari (1979–81); invasi Soviet ke Afghanistan</td></tr>
      </table>
      <p>Carter, yang terpilih sebagai orang luar pada 1976, berbicara pada 1979 tentang “krisis kepercayaan.” Kongres membatasi kepresidenan dan badan-badan intelijen (War Powers Resolution, Church Committee).</p>
      <p><b>Perang budaya.</b> <b>Equal Rights Amendment</b> lolos di Kongres pada 1972 dan memperoleh ${M.eraCount(1980)} dari ${M.ERA.need} negara bagian yang dibutuhkan; kampanye STOP ERA Phyllis Schlafly berargumen bahwa amendemen itu mengancam ibu rumah tangga dan keluarga, dan lima negara bagian memilih mencabut dukungan. Busing untuk menghapus segregasi sekolah, <i>Roe v. Wade</i>, tindakan afirmatif (<i>Regents v. Bakke</i>, 1978: kuota dilarang, ras boleh menjadi satu faktor), kampanye Anita Bryant menentang peraturan hak kaum gay di Miami (1977), dan pemberontakan pajak California (Proposition 13, 1978) semuanya memecah belah orang Amerika.</p>
      <p><b>Agama.</b> Gereja-gereja evangelis tumbuh pesat, dan anggotanya beralih ke politik: pengkhotbah televisi seperti Pat Robertson, Focus on the Family milik James Dobson (1977), dan <b>Moral Majority</b> milik Jerry Falwell (1979) bergabung dalam “New Right” yang akan membantu memilih Ronald Reagan pada 1980.</p>
      <p>Gambar: negara-negara bagian yang meratifikasi ERA (merah) dan berusaha mencabutnya (biru); di latar belakang, kepercayaan pada pemerintah.</p>`,
    cam: { target: [ST.na - 1, 2.2, -2.6], az: 0, el: 40, dist: 64 }, lit: 'ratified', look: { era: 1 }, scene: 'era',
    fig: "ERA dan kepercayaan pada pemerintah, 1972–1980",
  },
  {
    kicker: '8.15', title: "Kesinambungan dan perubahan di Periode 8", sub: "1945–1980 dalam satu lajur",
    body: `
      <p class="lede">Keterampilan yang dituntut topik ini adalah kesinambungan dan perubahan: menimbang seberapa jauh Amerika Serikat tahun 1980 berbeda dari tahun 1945, dan apa yang tetap sama.</p>
      <table class="data">
        <tr><th>tema</th><th>perubahan</th><th>kesinambungan</th></tr>
        <tr><td>Amerika di dunia</td><td>dari kekuatan yang enggan menjadi pemimpin sistem aliansi global dengan pangkalan, bantuan, dan senjata nuklir di mana-mana; Vietnam, lalu détente, lalu persaingan baru</td><td>pembendungan Uni Soviet dari Truman hingga Carter; dukungan bagi pemerintah antikomunis apa pun catatan mereka soal demokrasi</td></tr>
        <tr><td>politik dan kekuasaan</td><td>liberalisme memuncak dalam Great Society, lalu terpecah; kepercayaan pada pemerintah runtuh; koalisi konservatif terbentuk</td><td>inti New Deal (Jaminan Sosial, ekonomi yang diatur) bertahan di bawah kedua partai; perdebatan tentang kekuasaan federal dan kebebasan sipil mewarnai seluruh periode</td></tr>
        <tr><td>hak-hak</td><td>segregasi hukum berakhir; hak pilih ditegakkan; perempuan, Latino, penduduk asli Amerika, Amerika keturunan Asia, dan kaum gay mengorganisasi diri</td><td>kesenjangan ekonomi, lingkungan dan sekolah yang tersegregasi, serta penolakan terhadap perubahan tetap bertahan</td></tr>
        <tr><td>ekonomi dan migrasi</td><td>ledakan panjang pascaperang, lalu stagflasi; pinggiran kota dan Sun Belt tumbuh; imigrasi baru dari Asia dan Amerika Latin setelah 1965</td><td>AS tetap menjadi ekonomi terbesar; kota-kota dan Rust Belt merosot sementara ketimpangan antara mereka dan pinggiran kota bertahan</td></tr>
        <tr><td>budaya</td><td>televisi menciptakan budaya massa; budaya anak muda, kontrabudaya, dan revolusi seksual menantangnya</td><td>agama tetap sentral, dan pertumbuhan kaum evangelis mengarahkannya ke politik</td></tr>
      </table>
      <p><b>Mengargumentasikannya.</b> Esai yang kuat menyatakan klaim tentang <i>tingkat</i> perubahan, mendukungnya dengan bukti spesifik (undang-undang, kasus, data), dan memberinya kualifikasi: misalnya, bahwa revolusi hak sipil mengubah hukum lebih daripada kehidupan ekonomi, atau bahwa kebijakan luar negeri Perang Dingin berubah dalam cara (dari pembalasan besar-besaran ke respons fleksibel ke détente) lebih daripada dalam tujuan. Esai itu juga menghubungkan antarperiode: bandingkan Red Scare dengan yang terjadi pada 1919–20, Great Society dengan New Deal, gerakan 1960-an dengan Rekonstruksi dan Progresivisme, konservatisme 1980 dengan tahun 1920-an.</p>
      <p>Gambar ini memaparkan periodenya: para presiden, dua perang panas, dan titik-titik balik yang terus muncul dalam soal-soal periode ini.</p>`,
    cam: { target: [ST.synth - 1.6, 0.8, 0.8], az: 0, el: 34, dist: 52 }, lit: 'changes', look: {}, scene: 'synth',
    fig: "Periode 8 dalam satu lajur",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const Y = (scene, s) => M.yearOf(scene, s);
const none = () => [];
export const PLATES = {
  worldmap: { text: "Dunia antara 1945 dan 1980. Jumlah negara merdeka kira-kira berlipat ganda ketika imperium-imperium Eropa di Asia dan Afrika bubar, dan kedua negara adidaya merayu bangsa-bangsa baru.", facts: s => [['year', `${yr(Y('world', s))}`]] },
  nato: { text: "Organisasi Perjanjian Atlantik Utara (1949) dan sekutu perjanjian Amerika Serikat lainnya: ANZUS, Filipina, Jepang, Korea Selatan, SEATO, Taiwan. Keamanan kolektif adalah inti kebijakan pembendungan.", facts: () => [["NATO didirikan", "4 April 1949, 12 anggota"], ['joined', "Yunani dan Turki 1952, Jerman Barat 1955"]] },
  bloc: { text: "Uni Soviet dan negara-negara komunis. Tentara Soviet memasang pemerintahan komunis di seluruh Eropa Timur pada 1948; Tiongkok menjadi komunis pada 1949; Pakta Warsawa (1955) menjawab NATO.", facts: () => [["Pakta Warsawa", "14 Mei 1955"], ['China', "Republik Rakyat, 1 Okt 1949"], ['Cuba', "bersekutu dengan USSR sejak 1961"]] },
  nonaligned: { text: "Negara-negara yang menolak bergabung dengan blok mana pun. Yugoslavia, yang dikeluarkan dari blok Soviet pada 1948, bergabung dengan India, Mesir, Indonesia, dan Ghana memimpin gerakan nonblok (Beograd, 1961).", facts: none },
  detente: { text: "Détente: mengendurnya ketegangan di bawah Nixon, Ford, dan Carter. Nixon pergi ke Beijing (Februari 1972) dan Moskow (Mei 1972), tempat ia menandatangani perjanjian senjata SALT I; tiga puluh lima negara menandatangani Persetujuan Helsinki (1975). Détente berakhir dengan invasi Soviet ke Afghanistan pada Desember 1979.", facts: () => [["SALT I", "26 Mei 1972"], ['ended', "Desember 1979"]] },
  hot: { text: "Titik panas: tempat Perang Dingin memanas, atau nyaris memanas, biasanya lewat perang, kudeta, dan krisis negara lain.", facts: s => [['now', M.latest(M.HOT.map(h => [h[0], h[1]]), Y('world', s), '—')]] },
  eumap: { text: "Eropa setelah perang: Jerman terbagi menjadi zona-zona pendudukan, dan sejak 1949 menjadi dua negara; kekuasaan Soviet dari Baltik sampai Balkan.", facts: s => [['date', M.monthOf(Y('europe', s))], ['now', M.latest(M.EUROPE_STEPS, Y('europe', s))]] },
  nato2: { text: "NATO di Eropa: Inggris, Prancis, negara-negara Benelux, Italia, Norwegia, Denmark, Portugal (bersama Islandia, AS, dan Kanada); Yunani dan Turki pada 1952; Jerman Barat, yang dipersenjatai kembali, pada 1955.", facts: () => [['founded', "4 April 1949"], ["Pasal 5", "serangan bersenjata terhadap satu anggota adalah serangan terhadap semua"]] },
  east: { text: "Blok Soviet: USSR dan negara-negara satelit tempat partai komunis, dengan dukungan Tentara Merah, merebut kekuasaan pada 1948. Pakta Warsawa (1955) mengikat mereka dalam aliansi militer.", facts: () => [["Cekoslowakia", "kudeta komunis, Feb 1948"], ['East Germany', "didirikan 7 Okt 1949"], ["Pakta Warsawa", "14 Mei 1955"]] },
  yugo: { text: "Yugoslavia: komunis di bawah Tito, tetapi mandiri dari Moskow; dikeluarkan dari blok Soviet pada Juni 1948, menerima bantuan AS dan memimpin gerakan nonblok.", facts: none },
  curtain: { text: "Tirai Besi: garis berbenteng antara blok Soviet dan Barat. Churchill menamainya di Fulton, Missouri, pada 5 Maret 1946.", facts: none },
  marshall: { text: "Marshall Plan (European Recovery Program), April 1948 – Juni 1952: hibah dan pinjaman untuk membangun kembali ekonomi Eropa Barat, membuka pasar bagi barang AS, dan melemahkan partai komunis. Satu peti adalah $100 juta.", facts: s => [["dibelanjakan sejauh ini", `$${(M.MARSHALL_TOTAL / 1000 * M.marshallSpent(Y('europe', s))).toFixed(1)} miliar`], ['largest', `Inggris $${k(M.MARSHALL.aid['United Kingdom'])} jt, Prancis $${k(M.MARSHALL.aid.France)} jt`], ['total', `$${k(M.MARSHALL_TOTAL)} juta`]] },
  truman: { text: "Doktrin Truman (12 Maret 1947): “kebijakan Amerika Serikat haruslah mendukung bangsa-bangsa merdeka yang melawan upaya penaklukan oleh minoritas bersenjata atau tekanan dari luar.” Kongres menyetujui $400 juta untuk Yunani dan Turki.", facts: () => [["Yunani", `$${M.TRUMAN.greece} juta`], ["Turki", `$${M.TRUMAN.turkey} juta`]] },
  airlift: { text: "Berlin Airlift: ketika Soviet memutus jalur jalan, kereta api, dan kanal ke Berlin Barat, pesawat AS dan Inggris menerbangkan makanan dan batu bara lewat tiga koridor udara selama lebih dari setahun. Stalin mencabut blokade pada Mei 1949.", facts: s => [["ton terkirim", `${M.airTons(Y('europe', s)).toFixed(2)} million`], ['total', `${M.BERLIN.tons} juta ton, sekitar ${k(M.BERLIN.flights)} penerbangan`]] },
  un: { text: "Korea Selatan dan komando PBB. Dewan Keamanan (Soviet memboikotnya) menyerukan anggota untuk memukul mundur invasi; AS menyediakan sebagian besar pasukan, di bawah MacArthur lalu Ridgway.", facts: s => [['date', M.monthOf(Y('europe', s))], ['now', M.latest(M.KOREA_STEPS, Y('europe', s))]] },
  kpa: { text: "Korea Utara (Kim Il Sung), dengan persetujuan Stalin, menyerbu pada 25 Juni 1950. Tiongkok mengirim ratusan ribu “sukarelawan” menyeberangi Sungai Yalu pada Oktober 1950 ketika pasukan PBB mendekati perbatasannya.", facts: () => [['invasion', "25 Juni 1950"], ["Tiongkok masuk", "Oktober 1950"]] },
  parallel: { text: "Paralel ke-38 memisahkan zona pendudukan Soviet dan Amerika di Korea pada 1945. Garis gencatan senjata 27 Juli 1953 berjalan di dekatnya, dengan zona demiliterisasi.", facts: () => [['armistice', "27 Juli 1953, Panmunjom"]] },
  kplaces: { text: "Perang Korea: tiga tahun perang untuk perbatasan yang sama seperti saat dimulai. Sekitar 36,574 orang Amerika tewas di medan perang; korban jiwa Korea dan Tiongkok mencapai jutaan.", facts: () => [["korban jiwa AS (di medan perang)", k(M.KOREA.usDead)], ["di antaranya dalam pertempuran", k(M.KOREA.usBattle)]] },
  inchon: { text: "Pendaratan di Inchon (15 September 1950): serangan amfibi MacArthur di belakang garis Korea Utara, yang memotong mereka dan berujung pada direbutnya kembali Seoul.", facts: none },
  dais: { text: "Komite-komite Kongres memimpin perburuan secara terbuka: HUAC di DPR (dibentuk 1938), dan di Senat Subkomite Investigasi Permanen yang dipimpin McCarthy. Para saksi ditekan untuk “menyebut nama.”", facts: s => [['date', M.monthOf(Y('red', s))], ['now', M.latest(M.RED, Y('red', s))]] },
  mccarthy: { text: "Joseph McCarthy, senator Republik dari Wisconsin, melontarkan tuduhan sembrono dan tak terbukti dari 1950 hingga 1954. Sidang Army–McCarthy yang disiarkan televisi membuka kedok caranya, dan Senat mencelanya pada 2 Desember 1954.", facts: () => [["suara pencelaan", `${M.CENSURE.yes}–${M.CENSURE.no}`], ['died', '1957']] },
  witness: { text: "Seorang saksi. Sebagian bekerja sama dan menyebut nama orang lain; sebagian menggunakan Amendemen Kelima dan kehilangan pekerjaan; Hollywood Ten mengutip Amendemen Pertama dan dipenjara karena penghinaan terhadap Kongres.", facts: none },
  tv: { text: "Televisi membawa sidang Army–McCarthy (22 April – 17 Juni 1954) ke jutaan rumah, dan bersama itu perundungan McCarthy.", facts: () => [["hari persidangan", `${M.HEARINGS.days}`]] },
  named: { text: "Yang dituduh: pegawai federal yang diperiksa dalam program loyalitas, guru, penulis, aktor, dan anggota serikat pekerja, serta kaum gay dan lesbian yang disingkirkan dalam Lavender Scare. Tuduhan saja bisa mengakhiri karier.", facts: s => [['date', M.monthOf(Y('red', s))]] },
  namap: { text: "Amerika Serikat dan negara-negara tetangganya, negara bagian demi negara bagian.", facts: none },
  sunbelt: { text: "Negara bagian Sun Belt tumbuh paling cepat: industri pertahanan, pangkalan militer, pendingin ruangan, pensiunan, dan tanah murah. Tinggi batang menunjukkan pertumbuhan tiap negara bagian sejak 1950.", facts: () => M.SUNBELT.map(st => [st, `${M.POP[st][0].toFixed(2)} → ${M.POP[st][1].toFixed(2)} jt (+${pct(M.POP[st][1], M.POP[st][0])}%)`]) },
  rustbelt: { text: "Negara-negara bagian industri lama di Timur Laut dan Midwest tumbuh lambat, dan sejak 1970-an kehilangan pabrik: Rust Belt.", facts: () => M.RUSTBELT.map(st => [st, `${M.POP[st][0].toFixed(2)} → ${M.POP[st][1].toFixed(2)} jt (+${pct(M.POP[st][1], M.POP[st][0])}%)`]) },
  interstates: { text: "Sistem Jalan Raya Antarnegara Bagian (Federal-Aid Highway Act, 29 Juni 1956), yang juga dibenarkan demi pertahanan: mengevakuasi kota dan memindahkan pasukan. Sistem ini mempercepat suburbanisasi, pengangkutan truk, dan pertumbuhan Sun Belt. Rute di sini perkiraan, digambar sebagaimana dibangun sejak 1956.", facts: () => [['planned', `${k(M.HIGHWAY.miles)} miles`], ['authorized', `$${M.HIGHWAY.bn} miliar, TA1957–69`], ["porsi federal", `${M.HIGHWAY.share}%`]] },
  migration: { text: "Orang Amerika pindah ke Selatan dan Barat setelah 1945, menuju pabrik dan pangkalan pertahanan, pinggiran kota baru, dan masa pensiun di bawah matahari; pendingin ruangan membuat musim panas tertahankan. Tiap sosok pada busur mewakili arus, bukan angka.", facts: () => [["California", `${M.POP.CA[0].toFixed(2)} → ${M.POP.CA[1].toFixed(2)} jt`], ["Florida", `${M.POP.FL[0].toFixed(2)} → ${M.POP.FL[1].toFixed(2)} jt`]] },
  births: { text: "Kelahiran per tahun. Baby boom (1946–1964) menyusul perang dan pernikahan yang tertunda akibat Depresi, dan memuncak pada 1957.", facts: s => [['year', `${yr(Y('sun', s))}`], ['births', `${M.births(Y('sun', s)).toFixed(2)} million`], ['peak', `${M.births(M.BOOM.peak).toFixed(2)} juta (${M.BOOM.peak})`]] },
  ranges: { text: "Dari Kuba barat, rudal jarak menengah (cincin dalam) bisa menjangkau Washington dan Tenggara; rudal jarak menengah lanjutan yang direncanakan (luar, lebih terang) bisa menjangkau sebagian besar daratan utama Amerika Serikat.", facts: () => [["jarak menengah (SS-4)", `${k(M.MISSILES.mrbmNmi)} mil laut, ${k(M.MISSILES.mrbm)} km`], ["jarak menengah lanjutan (SS-5)", `${k(M.MISSILES.irbmNmi)} mil laut, ${k(M.MISSILES.irbm)} km`]] },
  cuba: { text: "Kuba: Fidel Castro berkuasa pada 1959, menasionalisasi properti Amerika, dan bersekutu dengan Uni Soviet. Setelah Teluk Babi, Khrushchev mengirim rudal untuk mencegah invasi lain dan untuk mengimbangi rudal AS di dekat USSR.", facts: () => [["Teluk Babi", "17 April 1961"], ["rudal ditemukan", "16 Oktober 1962"]] },
  u2: { text: "Pada 14 Oktober 1962, pesawat mata-mata U-2 yang diterbangkan Mayor Richard Heyser memotret lokasi rudal dekat San Cristóbal di Kuba barat. Para analis mengidentifikasinya keesokan harinya, dan Kennedy diperlihatkan foto-foto itu pada 16 Oktober: tiga belas hari pun dimulai.", facts: () => [['flight', "14 Oktober 1962"], ["Kennedy memberi tahu", "16 Oktober 1962"]] },
  quarantine: { text: "Karantina: blokade laut terhadap senjata ofensif yang menuju Kuba, disebut karantina karena blokade adalah tindakan perang. Berlaku efektif pada 24 Oktober.", facts: () => [['announced', "22 Oktober 1962"], ["berlaku", "24 Oktober 1962"]] },
  sovships: { text: "Kapal-kapal Soviet yang membawa rudal dan peralatan. Pada 24 Oktober mereka berhenti sebelum garis atau berbalik. Pada 28 Oktober Khrushchev setuju menarik rudal-rudal itu.", facts: () => [['deal', "28 Oktober 1962"]] },
  warheads: { text: "Perlombaan senjata nuklir dalam angka. Cadangan AS memuncak pada 1967; cadangan Soviet terus bertambah dan melampauinya pada akhir 1970-an. Masing-masing pihak bisa menghancurkan pihak lain berkali-kali.", facts: () => [["puncak AS", `${k(W.us[5][1])} (1967)`], ["USSR, 1980", k(W.su[7][1])], ["AS, 1980", k(W.us[8][1])]] },
  registration: { text: "Pendaftaran pemilih kulit hitam (nonkulit putih) di tujuh negara bagian Selatan dengan data yang sebanding. Tinggi batang menunjukkan persentase penduduk usia memilih yang terdaftar, sebelum dan sesudah Voting Rights Act.", facts: () => Object.keys(M.REG).map(st => [st, `${reg(st)[0]}% → ${reg(st)[1]}%`]) },
  regbars: { text: "Pendaftaran sebelum Undang-Undang (abu-abu; angka 1962–64) dan sesudahnya (merah; 1966–67). Di Mississippi, angkanya naik hampir sembilan kali lipat.", facts: () => [["Mississippi", `${reg('MS')[0]}% → ${reg('MS')[1]}%`], ['source', "U.S. Commission on Civil Rights, 1968"]] },
  rides: { text: "Freedom Rides (sejak 4 Mei 1961): penumpang kulit hitam dan putih bepergian bersama melintasi Selatan untuk menguji larangan Mahkamah Agung atas terminal bus yang tersegregasi (Boynton v. Virginia, 1960). Sebuah bus dibakar di Anniston; para penumpang dipukuli di Birmingham dan Montgomery. ICC melarang segregasi dalam perjalanan antarnegara bagian pada musim gugur itu.", facts: none },
  selma: { text: "Selma ke Montgomery (21–25 Maret 1965), setelah polisi negara bagian memukuli para pawai di Edmund Pettus Bridge pada 7 Maret. Johnson mengirim rancangan undang-undang hak pilih ke Kongres bulan itu.", facts: () => [['distance', "54 mil"]] },
  rplaces: { text: "Tempat-tempat gerakan: Greensboro (aksi duduk, 1960), Birmingham (1963), Selma (1965), Jackson, Washington (pawai, 1963), Memphis (King dibunuh, 1968).", facts: s => [['now', M.latest(M.STRUGGLE, Y('vote', s))]] },
  ratified: { text: "Negara bagian yang meratifikasi Equal Rights Amendment: “Kesetaraan hak menurut hukum tidak boleh disangkal atau dikurangi oleh Amerika Serikat atau negara bagian mana pun atas dasar jenis kelamin.” Tiga puluh lima negara bagian meratifikasinya pada 1977; tak ada tambahan sampai tenggat yang diperpanjang pada 1982.", facts: s => [['ratified', `${M.eraCount(Y('era', s))} of ${M.ERA.need}`], ["lolos di Kongres", "22 Maret 1972"]] },
  needed: { text: "Amendemen membutuhkan ratifikasi tiga perempat negara bagian: 38 dari 50. Satu kursi terisi untuk setiap negara bagian yang meratifikasi ERA; tiga tidak pernah meratifikasi.", facts: s => [['ratified', `${M.eraCount(Y('era', s))}`], ['needed', `${M.ERA.need}`]] },
  rescinded: { text: "Nebraska, Tennessee, Idaho, Kentucky, dan South Dakota memilih mencabut atau membatasi ratifikasi mereka. Apakah sebuah negara bagian boleh mencabut ratifikasi tidak pernah diputuskan.", facts: () => Object.entries(M.ERA.rescind).map(([st, t]) => [st, `${yr(t)}`]) },
  trust: { text: "Orang Amerika yang percaya pemerintah di Washington melakukan hal yang benar “hampir selalu” atau “hampir sepanjang waktu” (American National Election Studies).", facts: s => [['year', `${yr(Y('era', s))}`], ['trust', `${Math.round(M.trustAt(Y('era', s)))}%`], ['1964', `${M.TRUST[1][1]}%`]] },
  levittown: { text: "Levittown, New York: rumah-rumah identik di jalan melengkung, dibangun dengan lini perakitan terbalik (tim bergerak dari kavling ke kavling). Pinjaman FHA dan VA membuatnya terjangkau bagi para veteran; keluarga kulit hitam dikecualikan.", facts: () => [['houses', k(M.LEVITTOWN.houses)], ['built', `${M.LEVITTOWN.from}–${M.LEVITTOWN.to}`]] },
  streets: { text: "Pinggiran kota dibangun untuk mobil: jalan melengkung, jalan masuk rumah, perjalanan ulang-alik ke pusat kota, dan sejak 1956 jalan antarnegara bagian.", facts: none },
  antennas: { text: "Satu antena untuk setiap rumah yang memiliki televisi, menurut persentase rumah tangga Amerika: televisi menjangkau sebagian besar rumah dalam sekitar lima tahun.", facts: s => [['year', `${yr(Y('levit', s))}`], ["rumah ber-TV", `${M.tvShare(Y('levit', s)).toFixed(1)}%`]] },
  tvchart: { text: "Persentase rumah tangga Amerika yang memiliki televisi (Television Bureau of Advertising).", facts: () => M.TV.filter(([y]) => y % 2 === 0 && y >= 1950).map(([y, v]) => [`${y}`, `${v}%`]) },
  bus: { text: "Sebuah bus kota Montgomery. Menurut hukum dan kebiasaan, penumpang kulit hitam tidak boleh duduk di barisan depan yang dikhususkan bagi penumpang kulit putih dan harus menyerahkan tempat duduk atas perintah sopir. Sekitar tiga perempat penumpang kota itu berkulit hitam (perkiraan beragam).", facts: none },
  whiteriders: { text: "Penumpang kulit putih, di kursi depan yang disediakan untuk mereka.", facts: none },
  boycott: { text: "Boikot bus Montgomery (5 Desember 1955 – 20 Desember 1956): warga kulit hitam berjalan kaki, menumpang mobil bersama, dan memakai tumpangan bersama yang dikelola gereja selama 381 hari, sampai Mahkamah Agung menguatkan Browder v. Gayle.", facts: s => [['date', M.monthOf(Y('rights', s))], ['days', `${M.BOYCOTT.days}`]] },
  school: { text: "Little Rock Central High School, Arkansas, September 1957: ujian besar pertama penegakan putusan Brown.", facts: none },
  nine: { text: "Little Rock Nine: Minnijean Brown, Elizabeth Eckford, Ernest Green, Thelma Mothershed, Melba Pattillo, Gloria Ray, Terrence Roberts, Jefferson Thomas, dan Carlotta Walls.", facts: () => [["dikawal masuk", "25 September 1957"]] },
  mob: { text: "Gubernur Orval Faubus mengirim Garda Nasional Arkansas untuk menghalangi kesembilan siswa itu (4 September); setelah perintah pengadilan ia menariknya, dan massa memaksa para siswa keluar (23 September).", facts: none },
  airborne: { text: "Executive Order 10730 Eisenhower (24 September 1957) mengambil alih komando Garda Arkansas dan mengirim sekitar 1,000 pasukan payung Divisi Lintas Udara ke-101 untuk melindungi kesembilan siswa itu.", facts: none },
  rtimeline: { text: "Tahun 1946–1958: presiden, pengadilan, dan Kongres bertindak melawan segregasi, didorong para aktivis, sementara perlawanan Selatan mengeras.", facts: s => [['now', M.latest(M.RIGHTS, Y('rights', s))]] },
  vmap: { text: "Indocina: Vietnam, Laos, dan Kamboja, koloni Prancis sampai 1954.", facts: s => [['date', M.monthOf(Y('viet', s))], ['now', M.latest(M.VIET_STEPS, Y('viet', s))]] },
  south: { text: "Vietnam Selatan (Republik Vietnam): pemerintahan Ngo Dinh Diem sejak 1955, lalu serangkaian jenderal. Jatuh pada 30 April 1975.", facts: none },
  north: { text: "Vietnam Utara (Republik Demokratik Vietnam), dipimpin Ho Chi Minh sampai kematiannya pada 1969, didukung Uni Soviet dan Tiongkok.", facts: none },
  dmz: { text: "Paralel ke-17: “garis demarkasi militer sementara” Persetujuan Jenewa, dengan pemilu nasional dijanjikan pada 1956. Pemilu itu tak pernah digelar.", facts: none },
  trail: { text: "Jalur Ho Chi Minh: jaringan jalan setapak dan jalan raya melalui Laos dan Kamboja yang mengangkut tentara dan pasokan ke selatan. Pengeboman AS tak pernah berhasil menutupnya.", facts: none },
  rolling: { text: "Operasi Rolling Thunder (Maret 1965 – November 1968): kampanye pengeboman berkelanjutan terhadap Vietnam Utara, yang dimaksudkan untuk mematahkan tekad Hanoi dan memutus aliran pasukan serta pasokan ke selatan. Keduanya gagal; Johnson menghentikannya sebelum pemilu 1968.", facts: () => [['began', "2 Maret 1965"], ['halted', "1 November 1968"]] },
  dbp: { text: "Dien Bien Phu: garnisun Prancis di sebuah lembah di barat laut Vietnam jatuh ke tangan Viet Minh pada 7 Mei 1954, setelah pengepungan hampir dua bulan. Kekalahan itu mengakhiri kekuasaan Prancis di Indocina; konferensi Jenewa membagi Vietnam pada Juli tahun itu.", facts: () => [['fell', "7 Mei 1954"]] },
  tet: { text: "Serangan Tet (mulai 30 Januari 1968): serangan di seluruh wilayah Selatan, termasuk Saigon dan kedutaan AS; Hue dikuasai selama berminggu-minggu. Para penyerang menderita kerugian besar, tetapi orang Amerika berhenti percaya bahwa perang hampir dimenangkan.", facts: none },
  usforces: { text: "Pasukan AS di Vietnam: satu balok untuk sekitar 50,000 orang Amerika. Pasukan datang dalam jumlah besar sejak Maret 1965 dan ditarik lewat Vietnamisasi mulai 1969.", facts: s => [['now', `about ${k(Math.round(M.troopsAt(Y('viet', s))) * 1000)}`], ['peak', `sekitar ${k(M.PEAK.troops * 1000)}, April 1969`]] },
  troopchart: { text: "Personel militer AS di Vietnam pada akhir setiap tahun (Departemen Pertahanan).", facts: () => [1963, 1965, 1967, 1968, 1970, 1972].map(y => [`${y}`, k(M.troopsAt(y + 1) * 1000)]) },
  laws: { text: "Undang-undang Great Society, sebagaimana ditandatangani: hak sipil dan hak pilih (kiri), kemiskinan, kesehatan, dan sekolah (tengah), tanah, seni, dan imigrasi (kanan).", facts: s => [["undang-undang sejauh ini", `${M.lawsBy(Y('great', s))}`], ['latest', M.latest(M.LAWS.map(l => [l[0], l[1]]), Y('great', s), '—')]] },
  roof: { text: "“Great Society bertumpu pada kelimpahan dan kebebasan bagi semua. Ia menuntut berakhirnya kemiskinan dan ketidakadilan rasial”: Johnson di Universitas Michigan, 22 Mei 1964.", facts: none },
  waronpoverty: { text: "Johnson mengumumkan “perang tanpa syarat melawan kemiskinan di Amerika” dalam pidato Kenegaraannya pada 8 Januari 1964. Medicare dan Medicaid, yang ditandatangani 30 Juli 1965, paling banyak menurunkan kemiskinan di kalangan lansia.", facts: () => [['declared', "8 Januari 1964"], ["Medicare", "30 Juli 1965"]] },
  poverty: { text: "Tingkat kemiskinan resmi (Biro Sensus). Angkanya turun paling cepat pada 1960-an, berkat pertumbuhan ekonomi dan program baru; di kalangan lansia, Jaminan Sosial dan Medicare menurunkannya lebih dari separuh.", facts: s => [['year', `${yr(Y('great', s))}`], ['all', `${M.povertyAt(Y('great', s)).toFixed(1)}%`], ["65 tahun ke atas", `${M.povertyOldAt(Y('great', s)).toFixed(1)}%`]] },
  black: { text: "Perjuangan kebebasan orang Afrika-Amerika: model yang diikuti gerakan-gerakan lain.", facts: () => M.LANES[0].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  women: { text: "Gerakan perempuan: feminis liberal (NOW) menuntut hukum dan pekerjaan yang setara; pembebasan perempuan menantang budaya peran gender itu sendiri.", facts: () => M.LANES[1].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  latino: { text: "Gerakan Latino: buruh tani, gerakan Chicano, aktivis Puerto Riko.", facts: () => M.LANES[2].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  indian: { text: "Gerakan Indian Amerika: “Red Power,” menentang terminasi dan menuntut hak perjanjian serta penentuan nasib sendiri.", facts: () => M.LANES[3].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  asian: { text: "Gerakan Asia-Amerika: identitas bersama di antara orang Amerika keturunan Tionghoa, Jepang, Filipina, Korea, dan lainnya, studi etnis, dan ganti rugi.", facts: () => M.LANES[4].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  gay: { text: "Hak kaum gay dan lesbian: dari petisi tenang kelompok homofil hingga pembebasan gay setelah Stonewall.", facts: () => M.LANES[5].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  pentagon: { text: "Pentagon, markas besar Departemen Pertahanan. Pawai ke Pentagon (21 Oktober 1967) menarik puluhan ribu pengunjuk rasa.", facts: none },
  march67: { text: "Pawai ke Pentagon (21 Oktober 1967): setelah rapat umum di Lincoln Memorial, puluhan ribu orang berbaris ke Pentagon; ratusan ditangkap. Norman Mailer menuliskannya dalam The Armies of the Night.", facts: () => [['date', "21 Oktober 1967"]] },
  poll: { text: "Seratus orang Amerika, sesuai jawaban sampel Gallup: figur merah menjawab bahwa mengirim pasukan ke Vietnam adalah sebuah kesalahan.", facts: s => [['date', M.monthOf(Y('youth', s))], ["“sebuah kesalahan”", `${Math.round(M.mistakeAt(Y('youth', s)))}%`]] },
  gallup: { text: "Pertanyaan Gallup, diajukan sejak 1965: “apakah menurut Anda AS melakukan kesalahan dengan mengirim pasukan untuk berperang di Vietnam?” Mayoritas menjawab ya sejak Agustus 1968.", facts: () => M.MISTAKE.slice(-4).map(([t, v]) => [M.monthOf(t), `${v}%`]) },
  factory: { text: "Industri adalah sumber terbesar polusi udara dan air. Clean Air Act 1970 menetapkan standar kualitas udara nasional untuk ditegakkan oleh EPA yang baru.", facts: none },
  smoke: { text: "Asap dari cerobong, dikurangi di bawah standar baru tahun 1970-an.", facts: s => [['year', `${yr(Y('env', s))}`], ['now', M.latest(M.ENV, Y('env', s))]] },
  river: { text: "Sungai-sungai industri menjadi selokan: Sungai Cuyahoga di Cleveland terbakar pada 1969, bukan untuk pertama kalinya. Clean Water Act (1972) menetapkan batas pembuangan limbah.", facts: none },
  earthday: { text: "Hari Bumi, 22 April 1970, diselenggarakan oleh Senator Gaylord Nelson: diskusi dan rapat umum di seluruh negeri, sekitar 20 juta orang.", facts: () => [['participants', `sekitar ${M.EARTHDAY.people} juta`]] },
  gasline: { text: "Antrean bensin: selama embargo 1973–74 dan kelangkaan 1979, pengemudi menunggu berjam-jam, dan negara bagian menjatah bensin menurut pelat nomor ganjil dan genap.", facts: () => [['embargo', "Oktober 1973 – Maret 1974"], ["guncangan kedua", '1979']] },
  oil: { text: "Harga minyak, harga resmi Arabian Light, rata-rata tahunan, dolar per barel (Energy Institute).", facts: () => M.OIL.filter(([y]) => [1970, 1973, 1974, 1978, 1979, 1980].includes(y)).map(([y, v]) => [`${y}`, `$${v.toFixed(2)}`]) },
  presidents: { text: "Para presiden Periode 8: Truman (D), Eisenhower (R), Kennedy (D), Johnson (D), Nixon (R), Ford (R), Carter (D).", facts: () => M.PRESIDENTS.map(([a, b, n]) => [n, `${yr(a)}–${yr(b)}`]) },
  wars: { text: "Dua perang panas pembendungan: Korea (1950–53) dan Vietnam (pasukan tempur AS 1965–73).", facts: () => [["Korea, korban jiwa AS", k(M.KOREA.usDead)], ["Vietnam, korban jiwa AS", k(M.VIET.usDead)]] },
  changes: { text: "Titik balik periode ini: masing-masing sebuah perubahan, atau tanda perubahan.", facts: () => M.SYNTH.map(([t, n]) => [`${yr(t)}`, n]) },
};
