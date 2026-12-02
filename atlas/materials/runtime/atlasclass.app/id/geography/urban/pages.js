// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST, mapAt } from './world.js';

const n = x => x.toLocaleString('en-US'), pc = x => `${Math.round(x)}%`, mil = v => `${v.toFixed(1)} million`;
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const W = M.WORLD, G = M.GRAV, gAB = M.gravity(G.a.p, G.b.p, G.dAB), gAC = M.gravity(G.a.p, G.c.p, G.dAC);
const det = M.change(M.DETROIT, 1950, 2020), hou = M.change(M.HOUSTON, 1950, 2020);
const model = k => M.modelOf(k);
const zoneList = k => [...new Set(model(k).zones.map(z => z.short))].join(', ');

export const PAGES = [
  {
    kicker: "Bab 6", title: "Kota dan penggunaan lahan perkotaan", sub: "model kota, kepadatan, dan keberlanjutan",
    body: `
      <p class="lede">Pada 1950 ${val(W, 1950)}% penduduk dunia tinggal di kota besar dan kecil. Pada 2018 angkanya ${val(W, 2018)}%, dan Perserikatan Bangsa-Bangsa memperkirakan ${val(W, 2050)}% pada 2050: penduduk perkotaan tumbuh dari ${n(Math.round(M.URBAN_POP[1950] * 1000))} juta menjadi ${M.URBAN_POP[2018]} miliar dalam kurang dari tujuh puluh tahun (PBB, <i>World Urbanization Prospects 2018</i>).</p>
      <p>Unit ini mengajukan empat pertanyaan. <b>Mengapa kota tumbuh di tempat tertentu</b>: tapak dan situasinya, tempat-tempat asal kota pertama muncul, dan kekuatan (surplus pertanian, industri, transportasi, perdagangan) yang menarik orang. <b>Bagaimana kota saling berhubungan</b>: hierarki kota dunia, aturan peringkat-ukuran dan kota primat, serta teori tempat sentral. <b>Bagaimana kota tertata di dalamnya</b>: model konsentris, sektor, inti ganda, dan galaktik, model kota Amerika Latin, Afrika, dan Asia Tenggara, serta teori sewa-penawaran di baliknya. Dan <b>apa yang salah dan bagaimana kota menanggapinya</b>: sprawl, segregasi, gentrifikasi, permukiman informal, polusi, dan perencanaan yang berusaha membuat kota berkelanjutan.</p>
      <p>Gambar ini adalah satu kota (hipotetis) yang tumbuh bersama dunia: blok-bloknya dibangun hingga radius yang mengikuti persentase penduduk perkotaan dunia, 1950 sampai 2050, tertinggi di pusat tempat lahan paling mahal. ${red("Merah")} adalah pusat bisnis kota; ${blue('blue')}, dua jalur kereta yang memotongnya.</p>
      <table class="data">
        <tr><th>topik</th><th></th></tr>
        <tr><td>6.1</td><td>Asal-usul dan pengaruh urbanisasi</td></tr>
        <tr><td>6.2</td><td>Kota-kota di seluruh dunia</td></tr>
        <tr><td>6.3</td><td>Kota dan globalisasi</td></tr>
        <tr><td>6.4</td><td>Ukuran dan persebaran kota</td></tr>
        <tr><td>6.5</td><td>Struktur internal kota</td></tr>
        <tr><td>6.6</td><td>Kepadatan dan tata guna lahan</td></tr>
        <tr><td>6.7</td><td>Infrastruktur</td></tr>
        <tr><td>6.8</td><td>Keberlanjutan perkotaan</td></tr>
        <tr><td>6.9</td><td>Data perkotaan</td></tr>
        <tr><td>6.10</td><td>Tantangan perubahan perkotaan</td></tr>
        <tr><td>6.11</td><td>Tantangan keberlanjutan perkotaan</td></tr>
      </table>
      <p>Unit 6 sekitar 12–17% dari ujian AP.</p>`,
    cam: { target: [ST.cover, 0.8, 0.8], az: 0, el: 36, dist: 36 }, lit: 'cbd', look: {}, scene: 'cover',
    fig: "Kota yang tumbuh bersama dunia",
  },
  {
    kicker: '6.1', title: "Asal-usul dan pengaruh urbanisasi", sub: "tapak, situasi, dan kota-kota pertama",
    body: `
      <p class="lede">Setiap kota memiliki <b>tapak</b> (site), karakter fisik tempat ia berdiri, dan <b>situasi</b> (situation), lokasinya relatif terhadap tempat lain. Keduanya menjelaskan mengapa sebuah kota bermula di tempatnya dan mengapa ia tumbuh atau meredup.</p>
      <p><b>Tapak</b> adalah lahan itu sendiri: medan, air, tanah, iklim, kemudahan dipertahankan. Paris bermula di Île de la Cité, pulau di Sungai Seine yang mudah dipertahankan dan diseberangi; New York memiliki salah satu pelabuhan alam terbaik di dunia. <b>Situasi</b> adalah keterhubungan: di antara apa kota itu berada. Singapura menguasai Selat Malaka di antara Samudra Hindia dan Laut Cina Selatan; situasi New York berubah pada 1825 ketika Terusan Erie menghubungkan pelabuhannya dengan Danau-Danau Besar. Tapak yang baik dapat kehilangan nilainya ketika situasi berubah (pelabuhan sungai yang dilewati kereta api), dan kota dapat membentuk ulang tapaknya (Chicago menaikkan jalan-jalannya; Dubai membangun pulau).</p>
      <p><b>Tempat asal kota pertama.</b> Kota muncul di tempat pertanian menghasilkan <b>surplus</b>: pangan yang cukup sehingga sebagian orang dapat meninggalkan ladang untuk memerintah, beribadah, berdagang, membuat barang, dan berperang. Surplus menopang <b>stratifikasi sosial</b> (pendeta, penguasa, prajurit, perajin), dan kota berfungsi sebagai pusat agama, pemerintahan, pertahanan, dan pertukaran. CED menyebut enam tempat asal:</p>
      <table class="data">
        <tr><th>tempat asal</th><th>kota awal</th><th>sekitar</th></tr>
        ${M.HEARTHS.map(h => `<tr><td>${h.name}</td><td>${h.city}</td><td>${M.bce(h.y)}</td></tr>`).join('')}
      </table>
      <p>(Tanggalnya perkiraan dan diperdebatkan: arkeolog menetapkan waktu permukiman mirip kota pertama secara berbeda.) Empat dari enam tumbuh di sungai besar (air, lumpur subur, transportasi); Caral tumbuh di lembah gurun dekat Pasifik, dihidupi oleh laut dan irigasi.</p>
      <p><b>Apa yang mendorong urbanisasi sejak itu.</b> Revolusi Industri menarik penduduk desa ke kota pabrik, dan mesin pertanian mendorong mereka dari tanah. Setiap teknologi <b>transportasi</b> baru membentuk ulang kota: kota pejalan kaki padat; trem dan kereta komuter membuatnya memanjang di sepanjang jalur; mobil dan jalan raya membuatnya menyebar ke segala arah. <b>Komunikasi</b> (telegraf, telepon, internet) memungkinkan kantor terpisah dari pabrik dan kantor pusat dari cabang. Kota tumbuh karena <b>migrasi desa–kota</b> dan pertambahan alami, dan bertambah atau berkurang penduduknya ketika ekonominya naik atau turun; fungsi kota berubah seiring waktu, seperti kota pabrik menjadi kota perguruan tinggi atau pelabuhan menjadi kota wisata.</p>
      <p>Gambar ini: ${blue('rivers')} dan ${red("tempat asal kota pertama")}, masing-masing naik pada tanggalnya.</p>`,
    cam: { target: mapAt('hearth', 13, 10), az: 0, el: 62, dist: 86 }, lit: 'hearths', look: {}, scene: 'hearth',
    fig: "Tempat asal kota pertama",
  },
  {
    kicker: '6.2', title: "Kota-kota di seluruh dunia", sub: "megakota, pinggiran kota, dan kota tepi",
    body: `
      <p class="lede">Urbanisasi adalah kenaikan persentase penduduk yang tinggal di kota. Persentasenya tinggi dan lambat di dunia maju, serta lebih rendah tetapi cepat di dunia berkembang, tempat sebagian besar pertumbuhan perkotaan dunia terjadi sekarang.</p>
      <table class="data">
        <tr><th>kawasan, 2018</th><th>perkotaan</th></tr>
        ${M.REGIONS.map(r => `<tr><td>${r.name}</td><td>${r.u}%</td></tr>`).join('')}
        <tr><td>dunia (1950 · 2018 · 2050 proyeksi)</td><td>${val(W, 1950)} · ${val(W, 2018)} · ${val(W, 2050)}%</td></tr>
      </table>
      <p>(PBB, <i>World Urbanization Prospects 2018</i>; Asia ditulis “hampir 50%”.) India, Tiongkok, dan Nigeria saja diproyeksikan menambah ${M.GROWTH.share}% pertumbuhan perkotaan dunia antara 2018 dan 2050: ${M.GROWTH.india} juta, ${M.GROWTH.china} juta, dan ${M.GROWTH.nigeria} juta penduduk kota baru.</p>
      <p><b>Megakota dan metakota.</b> <b>Megakota</b> berpenduduk ${M.MEGACITIES.min} juta atau lebih; <b>metakota</b>, istilah dari UN-Habitat, berpenduduk lebih dari 20 juta. Ada ${M.MEGACITIES[2018]} megakota pada 2018, diproyeksikan menjadi ${M.MEGACITIES[2030]} pada 2030, kebanyakan di dunia berkembang. Namun ${M.UNDER500K} dari seluruh penduduk kota tinggal di permukiman berpenduduk kurang dari 500,000.</p>
      <table class="data">
        <tr><th>aglomerasi perkotaan terbesar</th><th>2018</th><th>2030 (proyeksi)</th></tr>
        ${M.MEGA.map(c => `<tr><td>${c.name}</td><td>${c.p18.toFixed(1)}</td><td>${c.p30.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>(Dalam jutaan; UN WUP 2018.) Penduduk Tokyo diproyeksikan menyusut seiring menuanya Jepang, dan Delhi menjadi kota terbesar di dunia sekitar 2028. Megakota tumbuh paling cepat di tempat pertambahan alami tinggi dan pendatang dari pedesaan berdatangan, sering lebih cepat daripada perumahan, lapangan kerja, dan infrastruktur.</p>
      <p><b>Suburbanisasi.</b> Di Amerika Serikat setelah Perang Dunia II, kredit rumah yang dijamin pemerintah federal, GI Bill, mobil murah, dan jalan raya antarnegara bagian Interstate (disahkan 1956) memungkinkan jutaan orang pindah ke <b>pinggiran kota</b> (suburb), permukiman berkepadatan lebih rendah di luar kota pusat. Pinggiran kota berkembang menjadi bentuk-bentuk baru. <b>Kota tepi</b> (edge city; istilah Joel Garreau, 1991) adalah pemusatan perkantoran dan pertokoan di simpang susun jalan raya di pinggiran, dengan lebih banyak lapangan kerja daripada kamar tidur (Tysons, Virginia). <b>Boomburb</b> (istilah Robert Lang) adalah pinggiran kota berpenduduk lebih dari 100,000 yang terus tumbuh pesat selama puluhan tahun (Mesa, Arizona; Plano, Texas). <b>Exurb</b> terletak di luar pinggiran kota: tempat bernuansa pedesaan yang penduduknya pulang-pergi ke wilayah metropolitan.</p>
      <p>Gambar ini: tiap kawasan dinaikkan sesuai ${red("persentase perkotaan")}-nya, dan ${blue("sepuluh kota terbesar")} sebagai kolom yang tumbuh dari 2018 ke proyeksi 2030 mereka.</p>`,
    cam: { target: mapAt('urban', 12, 2), az: 0, el: 62, dist: 96 }, lit: 'megacities', look: {}, scene: 'urban',
    fig: "Persentase perkotaan menurut kawasan dan kota-kota terbesar",
  },
  {
    kicker: '6.3', title: "Kota dan globalisasi", sub: "kota dunia dan hierarkinya",
    body: `
      <p class="lede">Globalisasi menjadikan sebagian kota sebagai <b>kota dunia</b> (atau <b>kota global</b>): pusat komando dan kendali ekonomi dunia, yang lebih terikat satu sama lain daripada dengan negara di sekitarnya.</p>
      <p><i>The Global City</i> (1991) karya Saskia Sassen menyebut tiga yang pertama: <b>New York, London, dan Tokyo</b>. Yang membuat mereka demikian bukan ukuran, melainkan <b>fungsi</b>: kantor pusat perusahaan transnasional, bursa saham dan bank, serta <b>jasa produsen tingkat lanjut</b> (keuangan, hukum, akuntansi, periklanan, konsultasi) yang melayani perusahaan di seluruh dunia. Mereka juga pusat transportasi (bandara tersibuk), komunikasi, media, penelitian, dan budaya, serta menarik tenaga berbakat dan modal dari mana-mana.</p>
      <p><b>Sebuah hierarki.</b> Jaringan Riset Globalization and World Cities (GaWC) memeringkat kota menurut berapa banyak perusahaan jasa produsen terkemuka yang berkantor di sana dan seberapa besar. Peringkat ${M.GAWC.year}-nya atas ${M.GAWC.cities} kota:</p>
      <table class="data">
        <tr><th>tingkat</th><th>kota</th></tr>
        ${M.TIERS.map(t => `<tr><td>${t}</td><td>${M.tierOf(t).join(', ')}</td></tr>`).join('')}
      </table>
      <p>Di bawah kota alpha ada kota beta dan gamma, pusat regional yang menghubungkan negaranya ke dalam jaringan. Hierarki ini tidak sama dengan jumlah penduduk: Lagos, Dhaka, dan Karachi adalah megakota tetapi lebih rendah dalam peringkat GaWC, sedangkan Brussel dan Frankfurt, yang jauh lebih kecil, berperingkat kota alpha.</p>
      <p><b>Dampak.</b> Kota dunia memperoleh investasi, pekerjaan bergaji tinggi, dan pengaruh, dan bersamanya biaya perumahan yang tinggi serta ketimpangan tajam antara pekerja keuangan dan pekerja jasa (pembersih, juru masak, sopir) yang juga dibutuhkan ekonomi. Keputusan yang dibuat di segelintir kota membentuk pabrik dan ladang di pinggiran, yang mengaitkan kota dunia dengan hubungan <b>inti–pinggiran</b> (Unit 7).</p>
      <p>Gambar ini: ${red("kota dunia")} menurut GaWC ${M.GAWC.year} (Alpha++ dan Alpha+ merah, Alpha abu-abu), makin tinggi menurut tingkat, dan ${blue('flows')} di antara kota-kota teratas.</p>`,
    cam: { target: mapAt('global', 12, 6), az: 0, el: 62, dist: 92 }, lit: 'alpha', look: {}, scene: 'global',
    fig: "Kota dunia, GaWC 2020",
  },
  {
    kicker: '6.4', title: "Ukuran dan persebaran kota", sub: "peringkat-ukuran, primasi, gravitasi, dan tempat sentral",
    body: `
      <p class="lede">Kota tidak tersebar secara acak. Ahli geografi memakai beberapa model untuk menggambarkan bagaimana ukuran kota dibandingkan dan bagaimana jaraknya diatur.</p>
      <p><b>Aturan peringkat-ukuran.</b> Di negara yang kotanya mengikuti aturan ini, kota terbesar ke-<i>n</i> berpenduduk 1/<i>n</i> dari penduduk kota terbesar: yang kedua separuhnya, yang ketiga sepertiganya, dan seterusnya. Aturan ini menggambarkan negara besar yang lama berurbanisasi dengan ekonomi terpadu, seperti Amerika Serikat:</p>
      <table class="data">
        <tr><th>peringkat</th><th>wilayah metropolitan, 2020</th><th>juta</th><th>diperkirakan aturan</th></tr>
        ${M.MSA.map(([c, p], i) => `<tr><td>${i + 1}</td><td>${c}</td><td>${p.toFixed(2)}</td><td>${M.rankSize(i + 1).toFixed(2)}</td></tr>`).join('')}
      </table>
      <p>(Biro Sensus AS, wilayah statistik metropolitan.) Kecocokannya kasar: Los Angeles dan Chicago lebih besar daripada perkiraan aturan, dan peringkat 6–9 hampir sama.</p>
      <p><b>Aturan kota primat.</b> Di sebagian negara, kota terbesar lebih dari dua kali ukuran kota berikutnya dan menguasai ekonomi, politik, dan budaya negara: <b>kota primat</b> (Mark Jefferson, 1939). Pada 2011 London Raya berpenduduk ${PRIM(0)} juta, ${M.primacy.toFixed(1)} kali Manchester Raya yang ${PRIM(1)} juta (ONS, kawasan terbangun). Paris, Bangkok, Lima, dan Kota Meksiko adalah contoh lain. Primasi sering mengikuti ibu kota yang juga pelabuhan kolonial, atau negara yang sangat tersentralisasi.</p>
      <p><b>Model gravitasi.</b> Interaksi antara dua tempat (perjalanan, panggilan telepon, perdagangan, migrasi) sebanding dengan hasil kali jumlah penduduknya dan berbanding terbalik dengan kuadrat jarak di antaranya: <i>I</i> ∝ <i>P</i><sub>1</sub><i>P</i><sub>2</sub> / <i>d</i><sup>2</sup>. Ambil kota hipotetis ${G.a.name} (${n(G.a.p)}): kota kecil ${G.b.name} (${n(G.b.p)}) berjarak ${G.dAB} km dan kota ${G.c.name} (${n(G.c.p)}) berjarak ${G.dAC} km. ${G.a.name}–${G.c.name} memiliki hasil kali penduduk dua kali lipat, tetapi kuadrat jarak empat kali lipat, sehingga ${G.a.name}–${G.b.name} berinteraksi ${(gAB / gAC).toFixed(0)} kali lebih banyak. Pengecer dan perencana memakainya untuk menempatkan toko dan jalan.</p>
      <p><b>Teori tempat sentral</b> (Walter Christaller, 1933) menjelaskan ukuran dan jarak antarpermukiman sebagai pasar. Setiap <b>tempat sentral</b> menjual barang dan jasa ke area di sekitarnya. <b>Ambang</b> (threshold) suatu barang adalah jumlah minimum pelanggan yang dibutuhkan untuk menopangnya; <b>jangkauannya</b> (range) adalah jarak maksimum yang mau ditempuh orang untuk membelinya. Barang tingkat rendah (bensin, bahan makanan) punya ambang dan jangkauan kecil, sehingga desa yang menjualnya banyak dan berdekatan; barang tingkat tinggi (rumah sakit, stadion, toserba) membutuhkan banyak pelanggan dan orang menempuh jarak jauh untuknya, sehingga kota yang menawarkannya sedikit dan berjauhan. Di dataran datar yang dihuni merata, area pasar tersusun sebagai <b>segi enam</b> (lingkaran akan menyisakan celah atau tumpang tindih), bersarang dalam hierarki. Lanskap nyata tidak seragam, sehingga pola paling jelas di dataran seperti Midwest AS atau Jerman selatan, tempat Christaller bekerja.</p>
      <p>Gambar ini: ${red("sepuluh metropolitan terbesar AS")} di samping ${blue("perkiraan peringkat-ukuran")}, dan kisi Christaller: ${red('city')}, ${blue('towns')} di sudut area pasarnya, dan desa di sudut area pasar mereka.</p>`,
    cam: { target: [ST.size - 0.4, 3.2, 0], az: 0, el: 12, dist: 62 }, lit: 'ranksize', look: {}, scene: 'size',
    fig: "Peringkat-ukuran dan tempat sentral",
  },
  {
    kicker: '6.5', title: "Struktur internal kota", sub: "model tata guna lahan",
    body: `
      <p class="lede">Model struktur perkotaan menyederhanakan bagaimana lahan dipakai di dalam kota: di mana perdagangan, industri, serta orang kaya dan miskin berada. Masing-masing digambar dari kota tertentu pada waktu tertentu, dan masing-masing punya keterbatasan.</p>
      <p><b>Teori sewa-penawaran</b> mendasari semuanya: lahan dekat pusat paling mudah dijangkau sehingga paling berharga, dan setiap pengguna menawarnya menurut seberapa besar keuntungannya dari akses. Perdagangan mengalahkan hunian dalam penawaran dekat pusat; hunian mengalahkan pertanian di tempat yang lebih jauh (halaman berikutnya menggambarkannya). Jadi nilai lahan, tinggi bangunan, dan kepadatan menurun seiring jarak dari CBD.</p>
      <p><b>Model zona konsentris</b> (Ernest Burgess, 1925, dari Chicago): lima cincin: ${zoneList('burgess')}. Kota tumbuh ke luar saat tiap zona menyerbu zona berikutnya. Model ini cocok untuk kota Amerika era industri, tetapi tidak ada kota nyata yang berupa cincin sempurna, dan model ini mengabaikan jalur transportasi dan medan.</p>
      <p><b>Model sektor</b> (Homer Hoyt, 1939): tata guna lahan tumbuh dalam irisan di sepanjang jalur transportasi. Industri mengikuti jalur kereta; hunian kelas atas mengikuti lahan dan jalan terbaik ke arah luar, dan hunian kelas bawah berada di sebelah industri. Model ini menambahkan arah pada cincin Burgess, tetapi tetap memiliki satu pusat.</p>
      <p><b>Model inti ganda</b> (Chauncy Harris dan Edward Ullman, 1945): kota memiliki beberapa pusat, masing-masing dengan kegiatannya sendiri (pelabuhan, universitas, distrik bisnis pinggiran, pinggiran industri), karena sebagian kegiatan saling menarik dan yang lain saling menolak. Model ini lebih cocok untuk kota era mobil.</p>
      <p><b>Kota galaktik atau model periferal</b> (Harris, 1997): metropolis modern adalah kota pusat yang dikelilingi <b>jalan lingkar</b> (beltway), dengan <b>kota tepi</b> berisi perkantoran, mal, dan hotel di simpang susunnya, yang dihubungkan oleh jalan raya satu sama lain, bukan ke CBD lama.</p>
      <p><b>Model kota Amerika Latin</b> (Ernst Griffin dan Larry Ford, 1980): CBD dan pasar yang ramai, dengan <b>tulang punggung komersial</b> memanjang darinya, diapit <b>sektor hunian elite</b>, tempat orang kaya tinggal dekat pusat. Cincin kualitas yang menurun mengelilinginya: zona kematangan, zona akresi <i>in situ</i> (rumah yang masih terus ditingkatkan), dan di tepi zona <b>permukiman liar di pinggiran</b>. <b>Sektor tak nyaman</b> (disamenity), lahan termiskin (jurang, tempat pembuangan, jalur kereta), memanjang ke pusat; <b>periférico</b> (jalan lingkar) dan kawasan industri ditambahkan dalam revisi Ford tahun 1996. Pola ini mencerminkan perencanaan kolonial di sekitar plaza pusat.</p>
      <p><b>Model kota Afrika</b> (Harm de Blij): tiga CBD, satu kolonial (gedung tinggi, bank), satu tradisional (bangunan rendah, perdagangan lama), dan zona pasar terbuka, dikelilingi permukiman etnis dan campuran, zona pertambangan dan manufaktur, serta township satelit informal di tepi. Model ini mencerminkan kota kolonial yang dibangun di samping kota Afrika yang lebih tua.</p>
      <p><b>Model kota Asia Tenggara</b> (Terence McGee, 1967): berpusat pada <b>zona pelabuhan</b> kolonial, dengan zona komersial Barat, zona komersial asing (tempat pedagang Tionghoa tinggal dan bekerja), zona pemerintahan, kawasan hunian kelas atas, pinggiran kota baru dan kawasan permukiman liar, serta kebun sayur di tepi, tanpa CBD formal sendiri.</p>
      <p><b>Keterbatasan.</b> Semua model bersifat statis dan digambar dari beberapa kota; mereka meremehkan pengaruh medan, perencanaan pemerintah, budaya, dan globalisasi; dan model Amerika Utara digambar sebelum pinggiran kota, kota tepi, dan gentrifikasi membentuk ulang kota-kota itu.</p>
      <p>Gambar ini: tujuh model, ditampilkan bergantian pada satu papan: ${red('red')} perdagangan, ${blue('blue')} hunian terkaya, abu-abu industri, lahan tak nyaman, dan permukiman liar; ketinggian menurun menjauhi pusat kegiatan.</p>`,
    cam: { target: [ST.models, 0, 0.8], az: 0, el: 52, dist: 34 }, lit: 'burgess', look: {}, scene: 'models',
    fig: "Tujuh model kota",
  },
  {
    kicker: '6.6', title: "Kepadatan dan tata guna lahan", sub: "sewa-penawaran, kepadatan, dan sprawl",
    body: `
      <p class="lede">Kepadatan permukiman, jumlah unit hunian pada luas lahan tertentu, bervariasi di dalam kota dan antarkota, dan memengaruhi cara orang hidup, bepergian, dan memakai lahan.</p>
      <p><b>Sewa-penawaran sepanjang transek.</b> Pada gambar (sewa hipotetis), perdagangan mau membayar ${M.BID[0].a} untuk lahan di pusat tetapi tawarannya turun ${M.BID[0].b} per km, karena kantor dan toko bergantung pada akses. Hunian membayar lebih sedikit di pusat (${M.BID[1].a}) tetapi tawarannya turun lebih lambat (${M.BID[1].b} per km); pertanian membayar sedikit di mana pun (${M.BID[2].a}, turun ${M.BID[2].b} per km). Tiap bidang tanah jatuh ke penawar tertinggi: perdagangan hingga ${M.D_CR.toFixed(2)} km, hunian hingga ${M.D_RA.toFixed(2)} km, lalu ladang. Gagasan ini berasal dari model lahan pertanian von Thünen (Unit 5) yang diterapkan pada kota oleh William Alonso (1964).</p>
      <table class="data">
        <tr><th>kepadatan</th><th>hunian umum</th><th>unit per hektare (sekitar)</th></tr>
        ${M.DENS.map(d => `<tr><td>${d.key === 'high' ? 'high' : d.key === 'med' ? 'medium' : 'low'}</td><td>${d.type}</td><td>${d.du}</td></tr>`).join('')}
      </table>
      <p><b>Kepadatan tinggi</b> (gedung apartemen) ditemukan dekat CBD, di kota lama yang dibangun sebelum mobil, dan di kota yang lahannya langka atau mahal (Hong Kong, Mumbai); kepadatan ini menopang transportasi umum dan berjalan kaki. <b>Kepadatan sedang</b> (rumah deret, rumah kota, rumah kembar) lazim di pinggiran dalam yang lebih tua. <b>Kepadatan rendah</b> (rumah tunggal keluarga di atas kavlingnya sendiri) mendominasi pinggiran kota Amerika Utara, tempat mobil, jalan raya, dan lahan murah memungkinkannya.</p>
      <p><b>Sprawl perkotaan</b> adalah penyebaran kota ke pedesaan yang berkepadatan rendah dan bergantung pada mobil, sering <b>melompati</b> (leapfrogging) lahan yang belum dibangun. Ia memakan lahan pertanian dan habitat, memperpanjang perjalanan pulang-pergi, menaikkan biaya jalan dan pipa per rumah tangga, serta memisahkan fungsi (rumah di sini, toko di sana, pekerjaan di tempat lain).</p>
      <p><b>Tanggapan.</b> Kebijakan <b>pertumbuhan cerdas</b> (smart growth) mengarahkan pertumbuhan ke tempat yang padat, berfungsi campuran, dan nyaman dilalui pejalan kaki dekat transportasi umum, serta melindungi lahan terbuka. <b>Urbanisme baru</b> merancang permukiman seperti kota lama: rumah berdekatan di dekat jalan, beranda, trotoar, pusat dalam jarak jalan kaki, serta toko, kantor, dan rumah bercampur (Seaside, Florida, dimulai 1981, adalah contoh terkenal). Pengkritik mengatakan tempat urbanisme baru bisa mahal dan sebagian hanyalah pinggiran kota dengan gaya kuno.</p>
      <p>Gambar ini: transek dari pusat, menara ${red('commercial')}, kepadatan tinggi, sedang, dan rendah ${blue('residential')}, lalu ladang; di belakangnya garis sewa-penawaran. Penanda menemukan penawar tertinggi saat bergerak.</p>`,
    cam: { target: [ST.density, 2.2, -0.6], az: 0, el: 20, dist: 44 }, lit: 'bidrent', look: {}, scene: 'density',
    fig: "Sewa-penawaran dan kepadatan",
  },
  {
    kicker: '6.7', title: "Infrastruktur", sub: "sistem yang menjalankan kota",
    body: `
      <p class="lede">Infrastruktur adalah kumpulan sistem fisik yang menjadi sandaran kota: transportasi (jalan, kereta api, pelabuhan, bandara), air dan saluran pembuangan, listrik dan gas, serta komunikasi (jaringan telepon dan internet). Lokasi dan mutunya menentukan di mana orang tinggal dan ke mana bisnis pergi.</p>
      <p><b>Transportasi dan pembangunan.</b> Jalur kereta atau jalan raya membuat lahan di dekatnya lebih mudah dijangkau sehingga lebih berharga: pembangunan mengelompok di stasiun dan simpang susun (irisan model sektor, kota tepi model galaktik). <b>Pembangunan berorientasi transit</b> (transit-oriented development) membangun hunian dan perkantoran padat dalam jarak jalan kaki dari stasiun. Jalan lingkar baru dapat menarik kantor dan toko keluar dari CBD ke pinggiran.</p>
      <p><b>Air, sanitasi, dan listrik.</b> Air bersih dan saluran pembuangan adalah pencapaian kesehatan masyarakat terbesar kota abad ke-19: saluran pembuangan London, yang dibangun setelah wabah kolera dan “Great Stink” 1858, membantu mengakhiri epidemi koleranya. Kini banyak kota yang tumbuh cepat tidak dapat memperluas pipa secepat kedatangan penduduk, sehingga permukiman informal sering tidak punya air mengalir, saluran pembuangan, atau listrik andal; warga membeli air dari pedagang atau berbagi keran umum.</p>
      <p><b>Infrastruktur dan ekonomi.</b> Infrastruktur yang baik menarik investasi dan menurunkan biaya berbisnis; infrastruktur yang buruk atau menua (jalan macet, pipa rusak, pemadaman listrik) mencegahnya. Siapa yang membayar itu penting: infrastruktur biasanya dibangun pemerintah, kadang dengan mitra swasta, dan keputusan tentang letaknya dapat menguntungkan sebagian lingkungan atas lingkungan lain: jalan raya AS yang dibangun pada 1950-an dan 1960-an sering memotong permukiman warga kulit hitam.</p>
      <p><b>Komunikasi.</b> Internet berkecepatan tinggi kini sama pentingnya dengan jalan bagi letak kantor dan tempat orang dapat bekerja dari rumah; <b>kesenjangan digital</b> meninggalkan daerah yang lebih miskin dan pedesaan.</p>
      <p>Gambar ini: sebuah kota dengan ${red("jalur kereta")} dan kereta di atas jalan, dan ${blue("pipa utama air dan saluran pembuangan")} di bawahnya. Bangunan lebih tinggi di dekat stasiun.</p>`,
    cam: { target: [ST.infra, -0.2, 0.4], az: 0, el: 36, dist: 30 }, lit: 'rail', look: {}, scene: 'infra',
    fig: "Di atas dan di bawah jalan",
  },
  {
    kicker: '6.8', title: "Keberlanjutan perkotaan", sub: "pertumbuhan cerdas dan batasnya",
    body: `
      <p class="lede">Perancangan kota berkelanjutan bertujuan memenuhi kebutuhan kota tanpa menghabiskan lahan, air, energi, dan udara yang menjadi sandaran masa depannya. Sebagian besar alatnya berusaha membuat kota lebih padat, lebih beragam fungsi, dan kurang bergantung pada mobil.</p>
      <p><b>Inisiatif perancangan</b> yang disebut CED:</p>
      <table class="data">
        <tr><th>inisiatif</th><th>apa yang dilakukan</th></tr>
        <tr><td>pembangunan serbaguna (mixed-use)</td><td>rumah, toko, dan kantor dalam bangunan atau blok yang sama, sehingga perjalanan pendek</td></tr>
        <tr><td>kemudahan berjalan kaki</td><td>trotoar, blok pendek, tujuan berdekatan</td></tr>
        <tr><td>pembangunan berorientasi transit</td><td>bangunan padat di sekitar stasiun</td></tr>
        <tr><td>sabuk hijau</td><td>cincin lahan terbuka yang dilindungi di sekeliling kota (London, sejak 1938, diperluas setelah 1955)</td></tr>
        <tr><td>batas pertumbuhan perkotaan</td><td>garis yang membatasi pembangunan di luarnya (Portland, Oregon, sejak 1979)</td></tr>
        <tr><td>kota pertumbuhan lambat</td><td>pembatasan izin atau kepadatan untuk melindungi karakter dan layanan</td></tr>
        <tr><td>perlindungan lahan pertanian</td><td>easement konservasi, zonasi pertanian</td></tr>
      </table>
      <p><b>Lahan.</b> Pada gambar, ${M.HH} rumah tangga yang sama (hipotetis) memakai ${M.land('sprawl').toFixed(0)} hektare ketika menyebar di kavling besar (${M.LOT.sprawl} ha masing-masing, termasuk jalan) dan ${M.land('compact').toFixed(2)} hektare dalam blok serbaguna yang padat (${M.LOT.compact} ha masing-masing), ${(M.LOT.sprawl / M.LOT.compact).toFixed(1)} kali lebih sedikit, dengan sisanya menjadi sabuk hijau.</p>
      <p><b>Dampak, baik dan buruk.</b> Kota yang padat dan serbaguna memakai lebih sedikit lahan dan energi per orang serta membuat transportasi umum berfungsi; mereka dapat mengurangi berkendara dan emisi. Namun membatasi lahan untuk dibangun menaikkan harganya: sabuk hijau dan batas pertumbuhan dapat membuat perumahan kurang terjangkau dan mendorong pertumbuhan ke luar batas itu (ke exurb di balik sabuk hijau London). Kebijakan pertumbuhan lambat dapat menyingkirkan pendatang dan menjaga suatu tempat tetap kaya. Lingkungan yang direvitalisasi dan nyaman dilalui pejalan kaki dapat menarik investasi sekaligus menggusur penghuninya (6.10).</p>
      <p>Gambar ini: rumah tangga yang sama, ${M.HH} di antaranya, ${red("dalam blok serbaguna di sekitar halte transit")} di kanan, dengan ${blue('greenbelt')} dipertahankan di sekeliling mereka, dan menyebar di kavling besar di kiri.</p>`,
    cam: { target: [ST.sustain, 0.2, 1.0], az: 0, el: 50, dist: 54 }, lit: 'smart', look: {}, scene: 'sustain',
    fig: "Sprawl dan pertumbuhan cerdas",
  },
  {
    kicker: '6.9', title: "Data perkotaan", sub: "menghitung dan menggambarkan kota",
    body: `
      <p class="lede">Ahli geografi menganalisis perubahan perkotaan dengan dua jenis data: data kuantitatif yang dapat dihitung dan dipetakan, dan data kualitatif yang mencatat bagaimana orang mengalami suatu tempat.</p>
      <p><b>Data kuantitatif.</b> Sensus AS, yang dilakukan setiap sepuluh tahun sejak 1790, menghitung setiap penduduk menurut usia, ras, rumah tangga, dan perumahan; hasilnya diterbitkan untuk blok, <b>wilayah sensus</b> (census tract; permukiman beberapa ribu orang), dan kota, sehingga perubahan dapat dibandingkan dari waktu ke waktu dan dipetakan. American Community Survey menambahkan perkiraan tahunan pendapatan, perjalanan pulang-pergi, pendidikan, dan sewa dari sampel. Data lain: izin mendirikan bangunan, nilai properti, kejahatan, jumlah penumpang transit, citra satelit lahan terbangun.</p>
      <table class="data">
        <tr><th>sensus</th>${M.DETROIT.map(([y]) => `<th>${y}</th>`).join('')}</tr>
        <tr><td>Detroit</td>${M.DETROIT.map(([, p]) => `<td>${(p / 1e6).toFixed(2)}</td>`).join('')}</tr>
        <tr><td>Houston</td>${M.HOUSTON.map(([, p]) => `<td>${(p / 1e6).toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p>(Dalam jutaan, kota dalam batas administrasi; Biro Sensus AS.) Antara 1950 dan 2020 Detroit kehilangan ${pc(-det)} penduduknya sementara Houston tumbuh ${pc(hou)}. Angka menunjukkan <i>apa</i> yang berubah; menjelaskan <i>mengapa</i> butuh lebih banyak: industri otomotif Detroit mengurangi pekerjaan dan memindahkan pabrik, dan penduduknya (mula-mula kebanyakan keluarga kulit putih, lalu keluarga kulit hitam kelas menengah) pindah ke pinggiran kota; Houston tumbuh bersama minyak, pelabuhan, dan kedokteran, di negara bagian Sun Belt, dan terus mencaplok pinggiran kotanya, sehingga batas kotanya tumbuh bersamanya. Hal terakhir itu peringatan tentang data: batas resmi kota dapat berubah, sehingga kota dalam batas administrasi dan wilayah metropolitan menceritakan kisah yang berbeda.</p>
      <p><b>Data kualitatif</b> berasal dari wawancara, pengamatan lapangan, foto, sejarah lisan, dan peta lingkungan yang dibuat warga sendiri. Data ini dapat menunjukkan bagaimana gentrifikasi dirasakan penduduk lama, atau mengapa orang memilih suatu lingkungan, yang tidak dapat ditunjukkan tabel sensus.</p>
      <p><b>Memakai data dengan baik.</b> Skala itu penting (rata-rata kota dapat menyembunyikan wilayah sensus yang sangat berbeda); kategori berubah antarsensus; dan sampel memiliki margin kesalahan. Data dapat mendukung kebijakan: di mana membangun transportasi umum, lingkungan mana yang butuh investasi.</p>
      <p>Gambar ini: hasil sensus ${red("Detroit")} dan ${blue("Houston")}, 1950–2020.</p>`,
    cam: { target: [ST.data - 0.2, 3.0, 0], az: 0, el: 4, dist: 38 }, lit: 'detroit', look: {}, scene: 'data',
    fig: "Dua kota menurut sensus",
  },
  {
    kicker: '6.10', title: "Tantangan perubahan perkotaan", sub: "segregasi, gentrifikasi, dan permukiman informal",
    body: `
      <p class="lede">Ketika kota berubah, sebagian orang beruntung dan yang lain tersingkir. Banyak pola kekayaan dan ras di kota masa kini dibentuk oleh kebijakan yang disengaja.</p>
      <p><b>Redlining.</b> Pada 1930-an Home Owners’ Loan Corporation milik pemerintah federal menilai lingkungan menurut risiko kredit rumah, dari A (“terbaik”) sampai D (“berbahaya”), dan menandai kawasan D, sangat sering permukiman warga kulit hitam atau imigran, dengan garis merah. Bank dan Federal Housing Administration kemudian menolak atau mengurungkan pemberian pinjaman di sana. Tanpa pinjaman, pemilik tidak dapat membeli atau memperbaiki, dan lingkungan itu merosot. Fair Housing Act 1968 melarang diskriminasi dalam perumahan, tetapi kesenjangan kepemilikan rumah dan kekayaan tetap ada.</p>
      <p><b>Blockbusting</b>: agen real estat menakut-nakuti pemilik kulit putih agar menjual murah dengan memperingatkan bahwa keluarga kulit hitam akan pindah ke sana, lalu menjual rumah itu kepada keluarga kulit hitam dengan harga tinggi, yang mempercepat <b>pelarian orang kulit putih</b> (white flight) ke pinggiran kota. <b>Filtering</b>: ketika pemilik pindah, rumah turun ke penghuni berpenghasilan lebih rendah dan dibagi menjadi apartemen, dan tanpa investasi rumah itu memburuk, kadang sampai ditinggalkan.</p>
      <p><b>Gentrifikasi</b>: orang berpenghasilan menengah dan atas pindah ke lingkungan berpenghasilan rendah dan merenovasi atau membangun ulang perumahannya. Ini membawa investasi, perbaikan, toko, dan basis pajak yang lebih besar, tetapi sewa dan pajak properti naik dan penduduk lama, sering penyewa, <b>tergusur</b>. Tanggapannya meliputi kewajiban perumahan terjangkau (inclusionary zoning), stabilisasi sewa, dan community land trust.</p>
      <p><b>Tantangan lain.</b> <b>Zonasi</b> mengendalikan tata guna lahan; zonasi eksklusif (kavling minimum besar, tanpa apartemen) menyingkirkan rumah tangga berpenghasilan lebih rendah. <b>Segregasi de jure</b> adalah segregasi menurut hukum (zonasi rasial, lalu pembatasan dalam akta, yang dinyatakan tidak dapat ditegakkan oleh Mahkamah Agung pada 1948); segregasi de facto tetap ada tanpanya. <b>Pembaruan perkotaan</b> (urban renewal) membersihkan lingkungan yang dianggap “kumuh”, sering permukiman warga kulit hitam, untuk jalan raya dan proyek. <b>Zona tak nyaman</b> (disamenity) adalah kawasan termiskin dan paling kurang terlayani (jurang, tempat pembuangan, lahan di samping jalan raya), seperti sektor tak nyaman pada model Amerika Latin. <b>Permukiman liar</b> atau <b>permukiman informal</b> dibangun tanpa hak legal di lahan yang bukan milik penghuninya: favela di Rio de Janeiro, Dharavi di Mumbai. Mereka menampung jutaan orang yang tidak mampu membeli perumahan formal, sering tanpa air dan saluran pembuangan, dan dapat digusur; pemerintah makin sering menaikkan mutunya dengan layanan dan sertifikat sebagai gantinya.</p>
      <p>Gambar ini: satu lingkungan (hipotetis), 1937 sampai sekarang. ${red('redline')} mengelilingi blok D-nya; tanpa pinjaman blok itu merosot dan terfilter; lalu ${blue('renovation')} menyebar masuk dan indeks sewa naik dari ${val(M.RENT, 1937)} menjadi ${val(M.RENT, 2024)}.</p>`,
    cam: { target: [ST.change, 0.4, 0.6], az: 0, el: 46, dist: 36 }, lit: 'redline', look: {}, scene: 'change',
    fig: "Satu lingkungan, 1937 sampai sekarang",
  },
  {
    kicker: '6.11', title: "Tantangan keberlanjutan perkotaan", sub: "sprawl, polusi, dan tanggapannya",
    body: `
      <p class="lede">Kota memusatkan manusia, industri, dan lalu lintas, dan bersamanya polusi, sampah, dan pemakaian energi. Masalah lingkungannya besar, tetapi keuntungan bila diatasi juga besar.</p>
      <p><b>Tantangannya.</b> <b>Sprawl pinggiran kota</b> memakan lahan pertanian dan habitat serta membuat orang lebih banyak berkendara. <b>Sanitasi</b>: kota yang tumbuh cepat sering tidak mampu mengumpulkan sampah atau mengolah limbah. <b>Mutu udara dan air</b>: kendaraan, pembangkit listrik, dan pabrik mengotori udara; limpasan dari perkerasan membawa minyak dan bahan kimia ke sungai. <b>Perubahan iklim</b>: kota menghasilkan bagian besar gas rumah kaca, dan banyak yang terletak di pesisir yang terancam naiknya air laut; perkerasan dan bangunan membuat kota lebih panas daripada daerah sekitarnya (<b>pulau panas perkotaan</b>). <b>Pemakaian energi</b>: pemanasan, pendinginan, dan transportasi. Bebannya jatuh tidak merata: lokasi pencemar mengelompok dekat permukiman miskin, yang menjadi perhatian <b>keadilan lingkungan</b>.</p>
      <p><b>Tanggapannya.</b> <b>Perencanaan regional</b> mengoordinasikan tata guna lahan, transportasi umum, dan layanan di antara banyak pemerintah lokal dalam suatu wilayah metropolitan (Metro Portland, pemerintah regional terpilih, mengelola batas pertumbuhannya). <b>Remediasi dan pembangunan kembali brownfield</b>: brownfield adalah lokasi industri dan komersial yang ditinggalkan atau kurang dimanfaatkan, mungkin tercemar; EPA AS memperkirakan ada lebih dari ${n(M.EPA.brownfields)}. Membersihkan tanah dan memakai kembali lahan membawa pekerjaan, perumahan, dan taman ke lingkungan tua, serta menyelamatkan lahan pertanian dari sprawl. Tanggapan lain: <b>konservasi air</b> dan infrastruktur hijau untuk air hujan, <b>energi terbarukan</b> dan bangunan hemat energi, pertanian kota, jalur sepeda dan transportasi umum, daur ulang dan pengomposan, serta penanaman pohon untuk mendinginkan jalan.</p>
      <p>Setiap tanggapan punya biaya dan pengkritik: pembersihan mahal dan dapat menyebabkan gentrifikasi; rencana regional membutuhkan kerja sama yang mungkin ditolak pinggiran kota.</p>
      <p>Gambar ini: sebuah brownfield (hipotetis), ${BR(0)}; lalu ${BR(1)}; lalu ${BR(2)}: ${red("bangunan serbaguna")} dan ${blue('park')}.</p>`,
    cam: { target: [ST.brown, 0.4, 0.4], az: 0, el: 36, dist: 22 }, lit: 'redevelop', look: {}, scene: 'brown',
    fig: "Brownfield yang terlahir kembali",
  },
];
function val(S, x) { return M.val(S, x); }
function PRIM(i) { return M.PRIMATE[i][1].toFixed(2); }
function BR(i) { return M.BROWN[i].name; }

const yr = y => (y < 0 ? M.bce(y) : `${Math.floor(y)}`);
const zoneFacts = k => () => model(k).zones.filter((z, i, a) => a.findIndex(q => q.name === z.name) === i).map(z => [z.short, z.name.split(': ')[1] || (z.pal === 'red' ? 'commerce' : z.pal === 'blue' ? "hunian terkaya" : z.pal === 'dark' ? "industri atau lahan termiskin" : 'housing')]);

export const PLATES = {
  city: { text: "Sebuah kota (hipotetis) yang dibangun hingga radius yang mengikuti persentase penduduk perkotaan dunia, 1950–2050 (UN WUP 2018). Blok paling tinggi di pusat, tempat lahan paling mahal, dan makin rendah ke luar: gradien kepadatan.", facts: s => { const y = M.coverYear(s.c); return [['year', yr(y)], ["perkotaan dunia", pc(M.at(W, y))]]; } },
  cbd: { text: "Pusat bisnis kota: lahan paling mudah dijangkau, sehingga paling berharga; kantor dan toko mengalahkan semua penawar untuknya dan membangun ke atas.", facts: () => [["blok tertinggi", `${M.blockH(0).toFixed(1)} units`], ['why', "nilai lahan tertinggi: sewa-penawaran"]] },
  transit: { text: "Dua jalur kereta bersilangan di CBD: transportasi membuat kota tumbuh, dan pusat adalah tempat semua jalur bertemu.", facts: () => [['trains', `${M.TRAINS * 2}`]] },
  rivers: { text: "Sungai-sungai besar tempat asal kota pertama: air untuk irigasi, lumpur subur untuk ladang, jalan bagi perahu.", facts: () => M.RIVERS.map(r => [r.name, "sebuah tempat asal di tepinya"]) },
  hearths: { text: "Tempat asal kota pertama, masing-masing dengan kota awal, muncul sekitar tanggalnya (perkiraan).", facts: () => M.HEARTHS.map(h => [h.name, `${h.city}, sekitar ${M.bce(h.y)}`]) },
  urbanshare: { text: "Tiap kawasan dinaikkan sesuai persentase perkotaannya pada 2018 (UN WUP 2018). Asia ditulis “hampir 50%”.", facts: () => M.REGIONS.map(r => [r.name, `${r.u}%`]) },
  megacities: { text: "Sepuluh aglomerasi perkotaan terbesar, 2018, tumbuh menuju proyeksi penduduk 2030 (UN WUP 2018).", facts: s => { const y = M.urbanYear(s.c); return M.MEGA.slice(0, 5).map(c => [c.name, mil(M.megaAt(c, y))]).concat([['year', yr(y)]]); } },
  alpha: { text: `Kota dunia menurut peringkat GaWC (${M.GAWC.year}): berdasarkan kantor perusahaan terkemuka di bidang keuangan, hukum, akuntansi, periklanan, dan konsultasi.`, facts: () => M.TIERS.map(t => [t, M.tierOf(t).length > 4 ? `${M.tierOf(t).slice(0, 4).join(', ')} dan ${M.tierOf(t).length - 4} lainnya` : M.tierOf(t).join(', ')]) },
  links: { text: "Arus antarkota dunia: modal, manusia, informasi. Kota dunia lebih terikat satu sama lain daripada dengan wilayah belakangnya.", facts: () => M.FLOWS.slice(0, 5).map(([a, b]) => [`${a} – ${b}`, "jalur yang sibuk"]) },
  ranksize: { text: "Sepuluh wilayah statistik metropolitan AS terbesar, Sensus 2020.", facts: () => M.MSA.slice(0, 5).map(([c, p]) => [c, mil(p)]) },
  predicted: { text: "Aturan peringkat-ukuran: kota ke-n berpenduduk 1/n dari penduduk kota terbesar.", facts: () => M.MSA.slice(1, 5).map(([c, p], i) => [`rank ${i + 2}`, `${M.rankSize(i + 2).toFixed(2)} diperkirakan, ${p.toFixed(2)} sebenarnya`]) },
  christaller: { text: "Teori tempat sentral: di dataran seragam, area pasar tersusun sebagai segi enam, bersarang dalam hierarki. Kota kecil berada di sudut area pasar kota, desa di sudut area pasar kota kecil.", facts: () => [['city', "barang tingkat tinggi: sedikit, berjauhan"], ['towns', "6, di sekeliling kota"], ['villages', "barang tingkat rendah: banyak, berdekatan"]] },
  range: { text: "Jangkauan: jarak terjauh yang mau ditempuh orang untuk suatu barang. Ambang: jumlah pelanggan paling sedikit yang dibutuhkannya agar usaha bertahan.", facts: () => [['high-order', "jangkauan dan ambang besar"], ['low-order', "jangkauan dan ambang kecil"]] },
  board: { text: "Satu papan, tujuh model kota, masing-masing ditampilkan bergantian.", facts: s => [['now', M.MODELS[M.modelAt(s.c).k].name]] },
  ...Object.fromEntries(M.MODELS.map(md => [md.key, { text: `${md.name}: ${md.who}.`, facts: zoneFacts(md.key) }])),
  bidrent: { text: "Garis sewa-penawaran (hipotetis): berapa yang mau dibayar tiap penggunaan untuk lahan pada tiap jarak. Tiap bidang tanah jatuh ke penawar tertinggi.", facts: () => [...M.BID.map(r => [r.name, `${r.a} di pusat, −${r.b} per km`]), ["perdagangan hingga", `${M.D_CR.toFixed(2)} km`], ["hunian hingga", `${M.D_RA.toFixed(2)} km`]] },
  commercial: { text: "Perdagangan mengalahkan semua penawar di dekat pusat, tempat akses terbesar, sehingga membangun tinggi.", facts: () => [['wins', `0 sampai ${M.D_CR.toFixed(2)} km`]] },
  residential: { text: "Hunian: menara apartemen (kepadatan tinggi), rumah deret (sedang), rumah tunggal di kavling (rendah).", facts: () => M.DENS.map(d => [d.level, `sekitar ${d.du} unit per ha`]) },
  farm: { text: "Pertanian: tawaran terendah, sehingga menang hanya di luar tepi kota.", facts: () => [['wins', `lebih dari ${M.D_RA.toFixed(2)} km`]] },
  probe: { text: "Sebidang tanah bergerak keluar dari pusat: ia jatuh ke penggunaan dengan tawaran tertinggi di sana.", facts: s => { const d = M.probeD(s.c); return [['distance', `${d.toFixed(1)} km`], ["tawaran tertinggi", M.topBid(d).toFixed(0)], ['use', M.BID.find(r => r.key === M.useAt(d)).name]]; } },
  streets: { text: "Kisi jalan dan jalan lingkar: jalan yang diikuti setiap sistem lain.", facts: () => [] },
  rail: { text: "Jalur kereta dengan stasiun setiap beberapa blok: lahan dekat stasiun paling mudah dijangkau, sehingga paling banyak dibangun.", facts: () => [['stations', `${M.INFRA.stations}`], ['trains', `${M.INFRA.trains}`]] },
  buildings: { text: "Bangunan lebih tinggi di dekat stasiun: pembangunan berorientasi transit.", facts: () => [] },
  utilities: { text: "Pipa utama air dan saluran pembuangan di bawah jalan: infrastruktur yang tak terlihat sampai rusak.", facts: () => [] },
  sprawl: { text: `Sprawl (hipotetis): ${M.HH} rumah tangga di kavling besar, masing-masing ${M.LOT.sprawl} ha beserta jalannya.`, facts: s => { const k = M.HH * M.builtU(s.c); return [['households', `${Math.round(k)}`], ['land', `${(k * M.LOT.sprawl).toFixed(1)} ha`]]; } },
  smart: { text: `Pertumbuhan cerdas (hipotetis): ${M.HH} rumah tangga yang sama dalam empat blok serbaguna di sekitar halte transit, toko di bawah dan apartemen di atas.`, facts: s => { const k = M.HH * M.builtU(s.c); return [['households', `${Math.round(k)}`], ['land', `${(k * M.LOT.compact).toFixed(2)} ha`]]; } },
  greenbelt: { text: "Sabuk hijau: lahan terbuka yang dipertahankan di sekeliling kota padat (ladang, hutan, taman).", facts: () => [["lahan yang diselamatkan", `${(M.land('sprawl') - M.land('compact')).toFixed(1)} ha`]] },
  detroit: { text: "Detroit, kota dalam batas administrasi, pada tiap sensus (Biro Sensus AS).", facts: () => [['1950', n(M.val(M.DETROIT, 1950))], ['2020', n(M.val(M.DETROIT, 2020))], ['change', `${det.toFixed(1)}%`]] },
  houston: { text: "Houston, kota dalam batas administrasi, pada tiap sensus (Biro Sensus AS). Sebagian pertumbuhannya karena mencaplok pinggiran kotanya.", facts: () => [['1950', n(M.val(M.HOUSTON, 1950))], ['2020', n(M.val(M.HOUSTON, 2020))], ['change', `+${hou.toFixed(1)}%`]] },
  grades: { text: "Lingkungan itu (hipotetis), dinilai seperti HOLC menilai kota pada 1930-an: A terbaik, B masih diminati, C menurun, D berbahaya.", facts: () => M.GRADES.map(g => [g, g === 'D' ? "digaris merah" : "pinjaman diizinkan"])},
  redline: { text: "Garis merah: blok D, tempat pemberi pinjaman menolak kredit rumah.", facts: () => [['drawn', '1930s'], ['outlawed', "Fair Housing Act, 1968"]] },
  decay: { text: "Penarikan investasi dan filtering: tanpa pinjaman untuk membeli atau memperbaiki, rumah memburuk dan jatuh ke penghuni yang lebih miskin.", facts: () => [] },
  gentrify: { text: "Gentrifikasi: renovasi dan bangunan baru menyebar masuk, dan sewa naik; penyewa lama tergusur.", facts: s => [['phase', M.phaseAt(s.c).name]] },
  rent: { text: "Indeks sewa lingkungan itu (hipotetis; 1937 = 100).", facts: s => { const y = M.changeYear(s.c); return [['year', yr(y)], ["indeks sewa", `${Math.round(M.at(M.RENT, y))}`]]; } },
  site: { text: "Lokasinya: lahan di tepi sungai, dahulu industri.", facts: () => [] },
  brownfield: { text: `Brownfield: pabrik tutup di atas tanah tercemar. EPA AS memperkirakan lebih dari ${n(M.EPA.brownfields)} di Amerika Serikat.`, facts: s => [['now', M.brownAt(s.c).name]] },
  redevelop: { text: "Pembangunan kembali: bangunan serbaguna, rumah di atas toko, di lahan yang sudah dibersihkan.", facts: s => [['now', M.brownAt(s.c).name]] },
  park: { text: "Taman di sebagian lokasi: ruang terbuka, pohon untuk mendinginkan jalan, tanah untuk menyerap hujan.", facts: () => [] },
};
