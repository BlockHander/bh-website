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
    kicker: "Bab 6", title: "Bandar dan guna tanah bandar", sub: "model bandar, ketumpatan dan kelestarian",
    body: `
      <p class="lede">Pada 1950, ${val(W, 1950)}% penduduk dunia tinggal di bandar besar dan kecil. Menjelang 2018 angka itu ialah ${val(W, 2018)}%, dan Pertubuhan Bangsa-Bangsa Bersatu menjangkakan ${val(W, 2050)}% menjelang 2050: penduduk bandar bertambah daripada ${n(Math.round(M.URBAN_POP[1950] * 1000))} juta kepada ${M.URBAN_POP[2018]} bilion dalam kurang daripada tujuh puluh tahun (PBB, <i>World Urbanization Prospects 2018</i>).</p>
      <p>Unit ini mengemukakan empat soalan. <b>Mengapa bandar tumbuh di tempat ia tumbuh</b>: tapak dan situasinya, pusat asal tempat bandar pertama muncul, dan daya (lebihan hasil ladang, industri, pengangkutan, perdagangan) yang menarik orang masuk. <b>Bagaimana bandar berkait antara satu sama lain</b>: hierarki bandar dunia, petua saiz-pangkat dan bandar primat, serta teori tempat pusat. <b>Bagaimana bandar disusun di dalamnya</b>: model sepusat, sektor, nukleus berbilang dan galaksi, model bandar Amerika Latin, Afrika dan Asia Tenggara, serta teori sewa tawaran di bawahnya. Dan <b>apa yang tidak kena dan bagaimana bandar bertindak balas</b>: perebakan bandar, pengasingan, gentrifikasi, petempatan tidak formal, pencemaran, dan perancangan yang cuba menjadikan bandar lestari.</p>
      <p>Rajah ialah sebuah bandar (hipotetikal) yang tumbuh bersama dunia: blok-bloknya dibina hingga jejari yang mengikut bahagian bandar dunia, 1950 hingga 2050, tertinggi di pusat tempat tanah paling mahal. ${red("Merah")} ialah daerah pusat perniagaan; ${blue('blue')}, dua landasan kereta api yang bersilang di situ.</p>
      <table class="data">
        <tr><th>topik</th><th></th></tr>
        <tr><td>6.1</td><td>Asal usul dan pengaruh pembandaran</td></tr>
        <tr><td>6.2</td><td>Bandar di seluruh dunia</td></tr>
        <tr><td>6.3</td><td>Bandar dan globalisasi</td></tr>
        <tr><td>6.4</td><td>Saiz dan taburan bandar</td></tr>
        <tr><td>6.5</td><td>Struktur dalaman bandar</td></tr>
        <tr><td>6.6</td><td>Ketumpatan dan guna tanah</td></tr>
        <tr><td>6.7</td><td>Infrastruktur</td></tr>
        <tr><td>6.8</td><td>Kelestarian bandar</td></tr>
        <tr><td>6.9</td><td>Data bandar</td></tr>
        <tr><td>6.10</td><td>Cabaran perubahan bandar</td></tr>
        <tr><td>6.11</td><td>Cabaran kelestarian bandar</td></tr>
      </table>
      <p>Unit 6 membentuk kira-kira 12–17% peperiksaan AP.</p>`,
    cam: { target: [ST.cover, 0.8, 0.8], az: 0, el: 36, dist: 36 }, lit: 'cbd', look: {}, scene: 'cover',
    fig: "Sebuah bandar yang tumbuh bersama dunia",
  },
  {
    kicker: '6.1', title: "Asal usul dan pengaruh pembandaran", sub: "tapak, situasi dan bandar pertama",
    body: `
      <p class="lede">Setiap bandar mempunyai <b>tapak</b>, sifat fizikal tempat ia berdiri, dan <b>situasi</b>, lokasinya berbanding tempat lain. Kedua-duanya menerangkan mengapa sesebuah bandar bermula di tempat ia bermula dan mengapa ia berkembang atau pudar.</p>
      <p><b>Tapak</b> ialah tanah itu sendiri: rupa bumi, air, tanah, iklim, kebolehpertahanan. Paris bermula di Île de la Cité, sebuah pulau di Sungai Seine yang mudah dipertahankan dan diseberangi; New York mempunyai salah satu pelabuhan semula jadi terbaik di dunia. <b>Situasi</b> ialah perhubungan: apa yang terletak di antara sesebuah bandar. Singapura menguasai Selat Melaka antara Lautan Hindi dan Laut China Selatan; situasi New York berubah pada 1825 apabila Terusan Erie menghubungkan pelabuhannya dengan Great Lakes. Tapak yang baik boleh kehilangan nilainya apabila situasi berubah (pelabuhan sungai yang dipintas oleh kereta api), dan sesebuah bandar boleh membentuk semula tapaknya (Chicago menaikkan jalannya; Dubai membina pulau).</p>
      <p><b>Pusat asal bandar yang pertama.</b> Bandar muncul di tempat pertanian menghasilkan <b>lebihan</b>: makanan yang mencukupi sehingga sebahagian orang boleh meninggalkan ladang untuk memerintah, beribadat, berdagang, membuat barang dan berperang. Lebihan menyokong <b>stratifikasi sosial</b> (paderi, pemerintah, tentera, tukang), dan bandar berfungsi sebagai pusat agama, pemerintahan, pertahanan dan pertukaran. CED menamakan enam pusat asal:</p>
      <table class="data">
        <tr><th>pusat asal</th><th>bandar awal</th><th>kira-kira</th></tr>
        ${M.HEARTHS.map(h => `<tr><td>${h.name}</td><td>${h.city}</td><td>${M.bce(h.y)}</td></tr>`).join('')}
      </table>
      <p>(Tarikh adalah anggaran dan dipertikaikan: ahli arkeologi menarikhkan petempatan seakan bandar yang pertama secara berbeza.) Empat daripada enam itu tumbuh di sungai besar (air, kelodak, pengangkutan); Caral tumbuh di lembah gurun berhampiran Pasifik, dibekalkan oleh laut dan pengairan.</p>
      <p><b>Apa yang mendorong pembandaran sejak itu.</b> Revolusi Perindustrian menarik penduduk luar bandar ke pekan kilang, dan jentera ladang menolak mereka dari tanah. Setiap teknologi <b>pengangkutan</b> baharu membentuk semula bandar: bandar pejalan kaki padat; trem dan kereta api penglaju membolehkannya memanjang di sepanjang laluan; kereta dan lebuh raya membolehkannya merebak ke setiap arah. <b>Komunikasi</b> (telegraf, telefon, internet) membolehkan pejabat berpisah daripada kilang dan ibu pejabat daripada cawangan. Bandar berkembang melalui <b>penghijrahan luar bandar ke bandar</b> dan pertambahan semula jadi, dan ia mendapat atau kehilangan penduduk apabila ekonominya berkembang pesat atau merosot; fungsi sesebuah bandar berubah mengikut masa, apabila pekan kilang menjadi pekan kolej atau pelabuhan menjadi bandar pelancongan.</p>
      <p>Rajah: ${blue('rivers')} dan ${red("pusat asal bandar yang pertama")}, masing-masing naik pada tarikhnya.</p>`,
    cam: { target: mapAt('hearth', 13, 10), az: 0, el: 62, dist: 86 }, lit: 'hearths', look: {}, scene: 'hearth',
    fig: "Pusat asal bandar yang pertama",
  },
  {
    kicker: '6.2', title: "Bandar di seluruh dunia", sub: "megabandar, pinggir bandar dan bandar pinggir",
    body: `
      <p class="lede">Pembandaran ialah peningkatan bahagian penduduk yang tinggal di bandar. Ia tinggi dan perlahan di dunia maju, dan lebih rendah tetapi pantas di dunia membangun, tempat kebanyakan pertumbuhan bandar dunia kini berlaku.</p>
      <table class="data">
        <tr><th>rantau, 2018</th><th>bandar</th></tr>
        ${M.REGIONS.map(r => `<tr><td>${r.name}</td><td>${r.u}%</td></tr>`).join('')}
        <tr><td>dunia (1950 · 2018 · 2050 unjuran)</td><td>${val(W, 1950)} · ${val(W, 2018)} · ${val(W, 2050)}%</td></tr>
      </table>
      <p>(PBB, <i>World Urbanization Prospects 2018</i>; Asia diberikan sebagai “hampir 50%”.) India, China dan Nigeria sahaja dijangka menyumbang ${M.GROWTH.share}% pertumbuhan bandar dunia antara 2018 dengan 2050: ${M.GROWTH.india} juta, ${M.GROWTH.china} juta dan ${M.GROWTH.nigeria} juta penduduk bandar baharu.</p>
      <p><b>Megabandar dan metabandar.</b> <b>Megabandar</b> mempunyai ${M.MEGACITIES.min} juta orang atau lebih; <b>metabandar</b>, istilah daripada UN-Habitat, mempunyai lebih 20 juta. Terdapat ${M.MEGACITIES[2018]} megabandar pada 2018, dijangka menjadi ${M.MEGACITIES[2030]} menjelang 2030, kebanyakannya di dunia membangun. Namun ${M.UNDER500K} daripada semua penduduk bandar tinggal di petempatan yang kurang daripada 500,000 penduduk.</p>
      <table class="data">
        <tr><th>aglomerasi bandar terbesar</th><th>2018</th><th>2030 (unjuran)</th></tr>
        ${M.MEGA.map(c => `<tr><td>${c.name}</td><td>${c.p18.toFixed(1)}</td><td>${c.p30.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>(Juta; UN WUP 2018.) Penduduk Tokyo dijangka mengecut apabila Jepun menua, dan Delhi dijangka menjadi bandar terbesar dunia sekitar 2028. Megabandar tumbuh paling pantas di tempat pertambahan semula jadi tinggi dan pendatang tiba dari desa, sering lebih pantas daripada perumahan, pekerjaan dan infrastruktur.</p>
      <p><b>Pensuburbanan.</b> Di Amerika Syarikat selepas Perang Dunia II, gadai janji berinsurans persekutuan, GI Bill, kereta murah dan lebuh raya Antara Negeri (diluluskan pada 1956) membolehkan berjuta-juta orang berpindah ke <b>pinggir bandar</b>, komuniti kediaman berketumpatan lebih rendah di luar bandar pusat. Pinggir bandar berkembang menjadi bentuk baharu. <b>Bandar pinggir</b> (istilah Joel Garreau, 1991) ialah tumpuan pejabat dan beli-belah di persimpangan lebuh raya di pinggir, dengan lebih banyak pekerjaan daripada bilik tidur (Tysons, Virginia). <b>Boomburb</b> (istilah Robert Lang) ialah pinggir bandar yang berpenduduk lebih 100,000 dan terus berkembang pesat selama beberapa dekad (Mesa, Arizona; Plano, Texas). <b>Ekzurb</b> terletak di luar pinggir bandar: tempat yang kelihatan seperti luar bandar tempat orang berulang-alik ke kawasan metropolitan.</p>
      <p>Rajah: setiap rantau dinaikkan ke ${red("bahagian bandar")}nya, dan ${blue("sepuluh bandar terbesar")} sebagai lajur, bertambah dari 2018 hingga unjuran 2030 mereka.</p>`,
    cam: { target: mapAt('urban', 12, 2), az: 0, el: 62, dist: 96 }, lit: 'megacities', look: {}, scene: 'urban',
    fig: "Bahagian bandar mengikut rantau dan bandar terbesar",
  },
  {
    kicker: '6.3', title: "Bandar dan globalisasi", sub: "bandar dunia dan hierarkinya",
    body: `
      <p class="lede">Globalisasi telah menjadikan sesetengah bandar <b>bandar dunia</b> (atau <b>bandar global</b>): pusat arahan dan kawalan bagi ekonomi dunia, lebih berkait antara satu sama lain daripada dengan negara di sekelilingnya.</p>
      <p><i>The Global City</i> (1991) oleh Saskia Sassen menamakan tiga yang pertama: <b>New York, London dan Tokyo</b>. Apa yang menjadikannya demikian bukan saiz tetapi <b>fungsi</b>: ibu pejabat syarikat transnasional, bursa saham dan bank, serta <b>perkhidmatan pengeluar termaju</b> (kewangan, undang-undang, perakaunan, pengiklanan, perundingan) yang melayani syarikat di seluruh dunia. Ia juga hab pengangkutan (lapangan terbang tersibuk), komunikasi, media, penyelidikan dan budaya, dan ia menarik bakat serta modal dari mana-mana.</p>
      <p><b>Satu hierarki.</b> Rangkaian Penyelidikan Globalization and World Cities (GaWC) menyusun bandar mengikut berapa banyak firma perkhidmatan pengeluar terkemuka mempunyai pejabat di sana dan seberapa besar. Kedudukannya pada ${M.GAWC.year} bagi ${M.GAWC.cities} bandar:</p>
      <table class="data">
        <tr><th>peringkat</th><th>bandar</th></tr>
        ${M.TIERS.map(t => `<tr><td>${t}</td><td>${M.tierOf(t).join(', ')}</td></tr>`).join('')}
      </table>
      <p>Di bawah bandar alpha terdapat bandar beta dan gamma, pusat serantau yang menghubungkan negara mereka ke dalam rangkaian. Hierarki ini tidak sama dengan penduduk: Lagos, Dhaka dan Karachi ialah megabandar tetapi lebih rendah dalam kedudukan GaWC, manakala Brussels dan Frankfurt, yang jauh lebih kecil, berada pada peringkat bandar alpha.</p>
      <p><b>Kesan.</b> Bandar dunia mendapat pelaburan, pekerjaan bergaji tinggi dan pengaruh, dan bersama itu kos perumahan yang tinggi serta ketaksamaan yang tajam antara pekerja kewangan dengan pekerja perkhidmatan (pencuci, tukang masak, pemandu) yang juga diperlukan ekonomi. Keputusan yang dibuat di beberapa bandar membentuk kilang dan ladang di pinggiran, yang mengaitkan bandar dunia dengan hubungan <b>teras–pinggiran</b> (Unit 7).</p>
      <p>Rajah: ${red("bandar dunia")} GaWC ${M.GAWC.year} (merah Alpha++ dan Alpha+, kelabu Alpha), lebih tinggi mengikut peringkat, dan ${blue('flows')} antara bandar teratas.</p>`,
    cam: { target: mapAt('global', 12, 6), az: 0, el: 62, dist: 92 }, lit: 'alpha', look: {}, scene: 'global',
    fig: "Bandar dunia, GaWC 2020",
  },
  {
    kicker: '6.4', title: "Saiz dan taburan bandar", sub: "saiz-pangkat, primasi, graviti dan tempat pusat",
    body: `
      <p class="lede">Bandar tidak bertaburan secara rawak. Ahli geografi menggunakan beberapa model untuk menerangkan bagaimana saiz bandar dibandingkan dan bagaimana ia dijarakkan.</p>
      <p><b>Petua saiz-pangkat.</b> Dalam negara yang bandarnya mengikutinya, bandar ke-<i>n</i> terbesar mempunyai 1/<i>n</i> daripada penduduk bandar terbesar: yang kedua separuh, yang ketiga satu pertiga, dan seterusnya. Ia menerangkan negara besar yang telah lama membandar dengan ekonomi bersepadu, seperti Amerika Syarikat:</p>
      <table class="data">
        <tr><th>pangkat</th><th>kawasan metropolitan, 2020</th><th>juta</th><th>diramalkan petua</th></tr>
        ${M.MSA.map(([c, p], i) => `<tr><td>${i + 1}</td><td>${c}</td><td>${p.toFixed(2)}</td><td>${M.rankSize(i + 1).toFixed(2)}</td></tr>`).join('')}
      </table>
      <p>(Biro Banci AS, kawasan statistik metropolitan.) Kesesuaiannya kasar: Los Angeles dan Chicago lebih besar daripada yang diramalkan petua, dan pangkat 6–9 hampir sama.</p>
      <p><b>Petua bandar primat.</b> Dalam sesetengah negara, bandar terbesar lebih daripada dua kali ganda saiz bandar seterusnya dan menguasai ekonomi, politik dan budaya negara: <b>bandar primat</b> (Mark Jefferson, 1939). Pada 2011, Greater London mempunyai ${PRIM(0)} juta orang, ${M.primacy.toFixed(1)} kali ganda ${PRIM(1)} juta Greater Manchester (ONS, kawasan terbina). Paris, Bangkok, Lima dan Mexico City ialah contoh lain. Primasi sering berlaku apabila ibu negara juga pelabuhan kolonial, atau negara yang sangat berpusat.</p>
      <p><b>Model graviti.</b> Interaksi antara dua tempat (perjalanan, panggilan, perdagangan, penghijrahan) berkadar dengan hasil darab penduduk keduanya dan berkadar songsang dengan kuasa dua jarak antaranya: <i>I</i> ∝ <i>P</i><sub>1</sub><i>P</i><sub>2</sub> / <i>d</i><sup>2</sup>. Ambil bandar hipotetikal ${G.a.name} (${n(G.a.p)}): pekan ${G.b.name} (${n(G.b.p)}) berjarak ${G.dAB} km dan bandar ${G.c.name} (${n(G.c.p)}) ${G.dAC} km. ${G.a.name}–${G.c.name} mempunyai hasil darab penduduk dua kali ganda, tetapi kuasa dua jarak empat kali ganda, maka ${G.a.name}–${G.b.name} berinteraksi ${(gAB / gAC).toFixed(0)} kali ganda lebih banyak. Peruncit dan perancang menggunakannya untuk meletakkan kedai dan jalan.</p>
      <p><b>Teori tempat pusat</b> (Walter Christaller, 1933) menerangkan saiz dan jarak antara petempatan sebagai pasaran. Setiap <b>tempat pusat</b> menjual barangan dan perkhidmatan kepada kawasan sekitarnya. <b>Ambang</b> sesuatu barangan ialah bilangan minimum pelanggan yang diperlukan untuk menyokongnya; <b>julatnya</b> ialah jarak maksimum yang sanggup dilalui orang untuk membelinya. Barangan peringkat rendah (petrol, barang runcit) mempunyai ambang dan julat kecil, maka kampung yang menjualnya banyak dan berdekatan; barangan peringkat tinggi (hospital, stadium, pasar raya besar) memerlukan ramai pelanggan dan orang melakukan perjalanan jauh untuknya, maka bandar yang menawarkannya sedikit dan berjauhan. Di dataran rata yang didiami secara sekata, kawasan pasaran tersusun sebagai <b>heksagon</b> (bulatan akan meninggalkan jurang atau bertindih), bersarang dalam hierarki. Landskap sebenar tidak seragam, maka corak paling jelas di dataran seperti Midwest AS atau selatan Jerman, tempat Christaller bekerja.</p>
      <p>Rajah: ${red("sepuluh metro AS terbesar")} di sebelah ${blue("ramalan saiz-pangkat")}, dan kekisi Christaller: ${red('city')}, ${blue('towns')}nya di sudut kawasan pasarannya, dan kampung di sudut kawasan pasaran mereka.</p>`,
    cam: { target: [ST.size - 0.4, 3.2, 0], az: 0, el: 12, dist: 62 }, lit: 'ranksize', look: {}, scene: 'size',
    fig: "Saiz-pangkat dan tempat pusat",
  },
  {
    kicker: '6.5', title: "Struktur dalaman bandar", sub: "model guna tanah",
    body: `
      <p class="lede">Model struktur bandar memudahkan cara tanah digunakan di dalam bandar: di mana perdagangan, industri serta orang kaya dan miskin berlokasi. Setiap satu dilukis daripada bandar tertentu pada masa tertentu, dan setiap satu ada had.</p>
      <p><b>Teori sewa tawaran</b> mendasari semuanya: tanah berhampiran pusat paling mudah dicapai dan oleh itu paling bernilai, dan setiap pengguna menawar untuknya mengikut seberapa banyak ia beroleh daripada kemudahan capaian. Perdagangan menawar lebih tinggi daripada perumahan berhampiran pusat; perumahan menawar lebih tinggi daripada pertanian lebih jauh ke luar (halaman seterusnya melukisnya). Maka nilai tanah, ketinggian bangunan dan ketumpatan menurun dengan jarak dari CBD.</p>
      <p><b>Model zon sepusat</b> (Ernest Burgess, 1925, daripada Chicago): lima cincin: ${zoneList('burgess')}. Bandar berkembang ke luar apabila setiap zon menceroboh zon seterusnya. Ia sesuai dengan bandar Amerika era perindustrian, tetapi tiada bandar sebenar yang merupakan cincin sempurna, dan ia mengabaikan laluan pengangkutan dan rupa bumi.</p>
      <p><b>Model sektor</b> (Homer Hoyt, 1939): guna tanah berkembang dalam baji di sepanjang laluan pengangkutan. Industri mengikut landasan kereta api; perumahan kelas tinggi mengikut tanah dan jalan terbaik ke luar, dan perumahan kelas rendah terletak bersebelahan industri. Ia menambah arah kepada cincin Burgess, tetapi ia masih mempunyai satu pusat.</p>
      <p><b>Model nukleus berbilang</b> (Chauncy Harris dan Edward Ullman, 1945): sebuah bandar mempunyai beberapa pusat, masing-masing dengan aktivitinya sendiri (pelabuhan, universiti, daerah perniagaan pinggir, pinggir bandar perindustrian), kerana sesetengah aktiviti saling menarik dan yang lain saling menolak. Ia lebih sesuai dengan bandar zaman kereta.</p>
      <p><b>Model bandar galaksi atau periferi</b> (Harris, 1997): metropolis moden ialah bandar pusat yang dikelilingi <b>lebuh raya lingkar</b>, dengan <b>bandar pinggir</b> berupa pejabat, pusat beli-belah dan hotel di persimpangannya, dihubungkan oleh lebuh raya dan bukan kepada CBD lama.</p>
      <p><b>Model bandar Amerika Latin</b> (Ernst Griffin dan Larry Ford, 1980): CBD dan pasar yang meriah, dengan <b>tulang belakang komersial</b> yang memanjang keluar daripadanya, diapit oleh <b>sektor kediaman elit</b>, tempat orang kaya tinggal berhampiran pusat. Cincin kualiti yang merosot mengelilinginya: zon kematangan, zon akresi <i>in situ</i> (rumah masih ditambah baik), dan di pinggir zon <b>petempatan setinggan pinggir</b>. <b>Sektor tidak selesa</b>, tanah termiskin (gaung, tempat pembuangan, landasan kereta api), memanjang ke pusat; <b>periférico</b> (jalan lingkar) dan taman perindustrian ditambah dalam semakan Ford pada 1996. Coraknya mencerminkan perancangan kolonial di sekitar plaza pusat.</p>
      <p><b>Model bandar Afrika</b> (Harm de Blij): tiga CBD, satu kolonial (bangunan tinggi, bank), satu tradisional (bangunan rendah, perdagangan lama), dan zon pasar terbuka, dikelilingi kejiranan etnik dan campuran, zon perlombongan dan perkilangan, serta perbandaran satelit tidak formal di pinggir. Ia mencerminkan bandar kolonial yang dibina di sebelah bandar Afrika yang lebih lama.</p>
      <p><b>Model bandar Asia Tenggara</b> (Terence McGee, 1967): tersusun di sekitar <b>zon pelabuhan</b> kolonial, dengan zon komersial Barat, zon komersial asing (tempat pedagang Cina tinggal dan bekerja), zon kerajaan, kawasan kediaman kelas tinggi, pinggir bandar baharu dan kawasan setinggan, serta pertanian sayur-sayuran di pinggir, tanpa CBD formal tersendiri.</p>
      <p><b>Had.</b> Semua model bersifat statik dan dilukis daripada beberapa bandar; ia mengurangkan kesan rupa bumi, perancangan kerajaan, budaya dan globalisasi; dan model Amerika Utara dilukis sebelum pinggir bandar, bandar pinggir dan gentrifikasi membentuk semula bandar-bandar itu.</p>
      <p>Rajah: tujuh model, dipegang bergilir pada satu papan: ${red('red')} perdagangan, ${blue('blue')} perumahan terkaya, kelabu industri, tidak selesa dan tanah setinggan; ketinggian menurun menjauhi pusat aktiviti.</p>`,
    cam: { target: [ST.models, 0, 0.8], az: 0, el: 52, dist: 34 }, lit: 'burgess', look: {}, scene: 'models',
    fig: "Tujuh model bandar",
  },
  {
    kicker: '6.6', title: "Ketumpatan dan guna tanah", sub: "sewa tawaran, ketumpatan dan perebakan bandar",
    body: `
      <p class="lede">Ketumpatan kediaman, bilangan unit perumahan pada kawasan tanah tertentu, berbeza dalam sesebuah bandar dan antara bandar, dan ia membentuk cara orang hidup, bergerak dan menggunakan tanah.</p>
      <p><b>Sewa tawaran sepanjang transek.</b> Dalam rajah (sewa hipotetikal), perdagangan sanggup membayar ${M.BID[0].a} untuk tanah di pusat tetapi tawarannya jatuh ${M.BID[0].b} per km, kerana pejabat dan kedai bergantung pada kemudahan capaian. Perumahan membayar kurang di pusat (${M.BID[1].a}) tetapi tawarannya jatuh lebih perlahan (${M.BID[1].b} per km); pertanian membayar sedikit di mana-mana (${M.BID[2].a}, jatuh ${M.BID[2].b} per km). Setiap petak tanah jatuh kepada penawar tertinggi: perdagangan hingga ${M.D_CR.toFixed(2)} km, perumahan hingga ${M.D_RA.toFixed(2)} km, kemudian ladang. Idea ini berasal daripada model tanah ladang von Thünen (Unit 5) yang diterapkan pada bandar oleh William Alonso (1964).</p>
      <table class="data">
        <tr><th>ketumpatan</th><th>perumahan tipikal</th><th>unit per hektar (kira-kira)</th></tr>
        ${M.DENS.map(d => `<tr><td>${d.key === 'high' ? 'high' : d.key === 'med' ? 'medium' : 'low'}</td><td>${d.type}</td><td>${d.du}</td></tr>`).join('')}
      </table>
      <p><b>Ketumpatan tinggi</b> (bangunan pangsapuri) ditemui berhampiran CBD, di bandar lama yang dibina sebelum kereta, dan di bandar yang tanahnya terhad atau mahal (Hong Kong, Mumbai); ia menyokong transit dan berjalan kaki. <b>Ketumpatan sederhana</b> (rumah teres, rumah bandar, dupleks) tipikal bagi pinggir bandar dalam yang lebih lama. <b>Ketumpatan rendah</b> (rumah kediaman satu keluarga yang berasingan di atas lot sendiri) mendominasi pinggir bandar Amerika Utara, tempat kereta, lebuh raya dan tanah murah membenarkannya.</p>
      <p><b>Perebakan bandar</b> ialah penyebaran bandar ke desa yang berketumpatan rendah dan bergantung pada kereta, sering <b>melompat</b> melepasi tanah yang belum dibangunkan. Ia menggunakan tanah ladang dan habitat, memanjangkan perjalanan ulang-alik, menaikkan kos jalan dan paip bagi setiap isi rumah, dan mengasingkan guna (rumah di sini, kedai di sana, pekerjaan di tempat lain).</p>
      <p><b>Tindak balas.</b> Dasar <b>pertumbuhan pintar</b> mengarahkan pertumbuhan ke tempat yang padat, guna campur dan boleh dilalui dengan berjalan kaki berhampiran transit, serta melindungi tanah lapang. <b>Urbanisme baharu</b> mereka bentuk kejiranan seperti pekan lama: rumah rapat berhampiran jalan, beranda, kaki lima, pusat dalam jarak berjalan kaki, serta kedai, pejabat dan rumah bercampur (Seaside, Florida, bermula pada 1981, ialah contoh yang terkenal). Pengkritik berkata tempat urbanisme baharu boleh mahal dan sesetengahnya ialah pinggir bandar dalam gaya lama.</p>
      <p>Rajah: transek dari pusat, ${red('commercial')} menara, ${blue('residential')} ketumpatan tinggi, sederhana dan rendah, kemudian ladang; di belakangnya garis sewa tawaran. Penanda mencari penawar tertinggi ketika bergerak.</p>`,
    cam: { target: [ST.density, 2.2, -0.6], az: 0, el: 20, dist: 44 }, lit: 'bidrent', look: {}, scene: 'density',
    fig: "Sewa tawaran dan ketumpatan",
  },
  {
    kicker: '6.7', title: "Infrastruktur", sub: "sistem tempat bandar bergantung",
    body: `
      <p class="lede">Infrastruktur ialah set sistem fizikal yang menjadi tempat bergantung sesebuah bandar: pengangkutan (jalan, kereta api, pelabuhan, lapangan terbang), air dan pembetungan, elektrik dan gas, serta komunikasi (rangkaian telefon dan internet). Lokasi dan kualitinya membentuk tempat orang tinggal dan tempat perniagaan pergi.</p>
      <p><b>Pengangkutan dan pembangunan.</b> Landasan kereta api atau lebuh raya menjadikan tanah berhampirannya lebih mudah dicapai dan oleh itu lebih bernilai: pembangunan berkelompok di stesen dan persimpangan (baji model sektor, bandar pinggir model galaksi). <b>Pembangunan berorientasikan transit</b> membina perumahan dan pejabat padat dalam jarak berjalan kaki dari stesen. Lebuh raya lingkar baharu boleh menarik pejabat dan kedai keluar dari CBD ke pinggiran.</p>
      <p><b>Air, sanitasi dan kuasa.</b> Air bersih dan pembetungan merupakan pencapaian kesihatan awam yang besar bagi bandar abad ke-19: pembetungan London, yang dibina selepas wabak kolera dan “Great Stink” pada 1858, membantu menamatkan wabak koleranya. Kini banyak bandar yang berkembang pesat tidak dapat memanjangkan paip secepat kedatangan orang, maka petempatan tidak formal sering tiada air paip, pembetungan atau elektrik yang boleh dipercayai; penduduk membeli air daripada penjaja atau berkongsi paip awam.</p>
      <p><b>Infrastruktur dan ekonomi.</b> Infrastruktur yang baik menarik pelaburan dan mengurangkan kos menjalankan perniagaan; infrastruktur yang lemah atau menua (jalan sesak, paip rosak, gangguan bekalan elektrik) menghalangnya. Siapa yang membayar adalah penting: infrastruktur biasanya dibina oleh kerajaan, kadangkala dengan rakan swasta, dan keputusan tentang lokasinya boleh memihak kepada sesetengah kejiranan berbanding yang lain: lebuh raya AS yang dibina pada 1950-an dan 1960-an sering memotong kejiranan kulit hitam.</p>
      <p><b>Komunikasi.</b> Internet berkelajuan tinggi kini sama penting dengan jalan raya bagi lokasi pejabat dan tempat orang boleh bekerja dari rumah; <b>jurang digital</b> meninggalkan kawasan miskin dan luar bandar di belakang.</p>
      <p>Rajah: sebuah bandar dengan ${red("landasan kereta api")} dan kereta api di atas jalan, dan ${blue("paip utama air dan pembetungan")} di bawahnya. Bangunan lebih tinggi berhampiran stesen.</p>`,
    cam: { target: [ST.infra, -0.2, 0.4], az: 0, el: 36, dist: 30 }, lit: 'rail', look: {}, scene: 'infra',
    fig: "Di atas dan di bawah jalan",
  },
  {
    kicker: '6.8', title: "Kelestarian bandar", sub: "pertumbuhan pintar dan hadnya",
    body: `
      <p class="lede">Reka bentuk bandar lestari bertujuan memenuhi keperluan sesebuah bandar tanpa menghabiskan tanah, air, tenaga dan udara yang menjadi tempat bergantung masa depannya. Kebanyakan alatnya cuba menjadikan bandar lebih padat, lebih bercampur dan kurang bergantung pada kereta.</p>
      <p><b>Inisiatif reka bentuk</b> yang dinamakan CED:</p>
      <table class="data">
        <tr><th>inisiatif</th><th>fungsinya</th></tr>
        <tr><td>pembangunan guna campur</td><td>rumah, kedai dan pejabat dalam bangunan atau blok yang sama, supaya perjalanan pendek</td></tr>
        <tr><td>kebolehjalanan</td><td>kaki lima, blok pendek, destinasi berdekatan</td></tr>
        <tr><td>pembangunan berorientasikan transit</td><td>pembinaan padat di sekitar stesen</td></tr>
        <tr><td>jalur hijau</td><td>cincin tanah lapang yang dilindungi di sekeliling bandar (London, dari 1938, diperluas selepas 1955)</td></tr>
        <tr><td>sempadan pertumbuhan bandar</td><td>garis yang melaluinya pembangunan dihadkan (Portland, Oregon, sejak 1979)</td></tr>
        <tr><td>bandar pertumbuhan perlahan</td><td>had pada permit atau ketumpatan untuk melindungi ciri dan perkhidmatan</td></tr>
        <tr><td>perlindungan tanah ladang</td><td>easmen pemuliharaan, pewilayahan pertanian</td></tr>
      </table>
      <p><b>Tanah.</b> Dalam rajah, ${M.HH} isi rumah yang sama (hipotetikal) mengambil ${M.land('sprawl').toFixed(0)} hektar apabila berselerak di atas lot besar (${M.LOT.sprawl} ha setiap satu, termasuk jalan) dan ${M.land('compact').toFixed(2)} hektar dalam blok guna campur yang padat (${M.LOT.compact} ha setiap satu), ${(M.LOT.sprawl / M.LOT.compact).toFixed(1)} kali lebih kecil, meninggalkan selebihnya sebagai jalur hijau.</p>
      <p><b>Kesan, baik dan buruk.</b> Bandar padat guna campur menggunakan kurang tanah dan tenaga bagi setiap orang dan menjadikan transit berfungsi; ia boleh mengurangkan pemanduan dan pelepasan. Tetapi menghadkan tanah untuk pembinaan menaikkan harganya: jalur hijau dan sempadan pertumbuhan boleh menjadikan perumahan kurang mampu milik dan menolak pertumbuhan melepasinya (ke ekzurb di luar jalur hijau London). Dasar pertumbuhan perlahan boleh menyisihkan pendatang baharu dan mengekalkan sesuatu tempat kekal kaya. Kejiranan yang dihidupkan semula dan boleh dilalui dengan berjalan kaki boleh menarik pelaburan dan juga menyingkirkan penduduknya (6.10).</p>
      <p>Rajah: isi rumah yang sama, ${M.HH} daripadanya, ${red("dalam blok guna campur di sekitar perhentian transit")} di sebelah kanan, dengan ${blue('greenbelt')} dikekalkan di sekeliling mereka, dan berselerak di atas lot besar di sebelah kiri.</p>`,
    cam: { target: [ST.sustain, 0.2, 1.0], az: 0, el: 50, dist: 54 }, lit: 'smart', look: {}, scene: 'sustain',
    fig: "Perebakan bandar dan pertumbuhan pintar",
  },
  {
    kicker: '6.9', title: "Data bandar", sub: "mengira dan menerangkan bandar",
    body: `
      <p class="lede">Ahli geografi menganalisis perubahan bandar dengan dua jenis data: data kuantitatif yang boleh dikira dan dipetakan, dan data kualitatif yang merekodkan cara orang mengalami sesuatu tempat.</p>
      <p><b>Data kuantitatif.</b> Banci AS, yang dijalankan setiap sepuluh tahun sejak 1790, mengira setiap penduduk mengikut umur, bangsa, isi rumah dan perumahan; ia diterbitkan untuk blok, <b>petak banci</b> (kejiranan beberapa ribu orang) dan bandar, supaya perubahan boleh dibandingkan dari semasa ke semasa dan dipetakan. American Community Survey menambah anggaran tahunan pendapatan, ulang-alik, pendidikan dan sewa daripada sampel. Data lain: permit bangunan, nilai harta, jenayah, bilangan penumpang transit, imej satelit tanah terbina.</p>
      <table class="data">
        <tr><th>banci</th>${M.DETROIT.map(([y]) => `<th>${y}</th>`).join('')}</tr>
        <tr><td>Detroit</td>${M.DETROIT.map(([, p]) => `<td>${(p / 1e6).toFixed(2)}</td>`).join('')}</tr>
        <tr><td>Houston</td>${M.HOUSTON.map(([, p]) => `<td>${(p / 1e6).toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p>(Juta, bandar sebenar; Biro Banci AS.) Antara 1950 dengan 2020, Detroit kehilangan ${pc(-det)} penduduknya manakala Houston bertambah ${pc(hou)}. Angka menunjukkan <i>apa</i> yang berubah; menerangkan <i>mengapa</i> memerlukan lebih: industri kereta Detroit mengurangkan pekerjaan dan memindahkan kilang, dan penduduknya (mula-mula kebanyakannya keluarga kulit putih, kemudian keluarga kelas pertengahan kulit hitam) berpindah ke pinggir bandar; Houston berkembang dengan minyak, pelabuhan dan perubatan, di negeri Sun Belt, dan terus mencantumkan pinggir bandarnya, maka had bandarnya membesar bersamanya. Perkara terakhir itu amaran tentang data: sempadan rasmi bandar boleh berubah, maka bandar sebenar dan kawasan metropolitan menceritakan kisah yang berbeza.</p>
      <p><b>Data kualitatif</b> datang daripada temu bual, pemerhatian lapangan, gambar, sejarah lisan dan peta kejiranan sendiri oleh penduduk. Ia boleh menunjukkan bagaimana gentrifikasi dirasai penduduk lama, atau mengapa orang memilih sesuatu kejiranan, yang tidak dapat ditunjukkan jadual banci.</p>
      <p><b>Menggunakan data dengan baik.</b> Skala penting (purata bandar boleh menyembunyikan petak banci yang sangat berbeza); kategori berubah antara banci; dan sampel mempunyai margin ralat. Data boleh menyokong dasar: tempat membina transit, kejiranan mana yang memerlukan pelaburan.</p>
      <p>Rajah: kiraan banci ${red("Detroit")} dan ${blue("Houston")}, 1950–2020.</p>`,
    cam: { target: [ST.data - 0.2, 3.0, 0], az: 0, el: 4, dist: 38 }, lit: 'detroit', look: {}, scene: 'data',
    fig: "Dua bandar mengikut banci",
  },
  {
    kicker: '6.10', title: "Cabaran perubahan bandar", sub: "pengasingan, gentrifikasi dan petempatan tidak formal",
    body: `
      <p class="lede">Apabila bandar berubah, sesetengah orang beroleh manfaat dan yang lain tersingkir. Banyak corak kekayaan dan bangsa di bandar hari ini dibentuk oleh dasar yang disengajakan.</p>
      <p><b>Redlining.</b> Pada 1930-an, Home Owners’ Loan Corporation persekutuan menggredkan kejiranan untuk risiko gadai janji, A (“terbaik”) hingga D (“berbahaya”), dan menggariskan kawasan D, sangat kerap kejiranan kulit hitam atau pendatang, dengan warna merah. Bank dan Federal Housing Administration kemudian menolak atau tidak menggalakkan pinjaman di sana. Tanpa pinjaman, pemilik tidak dapat membeli atau membaiki, dan kejiranan itu merosot. Fair Housing Act 1968 mengharamkan diskriminasi dalam perumahan, tetapi jurang pemilikan rumah dan kekayaan berterusan.</p>
      <p><b>Blockbusting</b>: ejen hartanah menakutkan pemilik kulit putih supaya menjual dengan murah dengan memberi amaran bahawa keluarga kulit hitam sedang berpindah masuk, kemudian menjual rumah itu kepada keluarga kulit hitam pada harga tinggi, yang mempercepat <b>penghijrahan kulit putih</b> ke pinggir bandar. <b>Penapisan</b>: apabila pemilik berpindah keluar, rumah diturunkan kepada penghuni berpendapatan lebih rendah dan dibahagikan menjadi pangsapuri, dan tanpa pelaburan ia merosot, kadangkala sehingga ditinggalkan.</p>
      <p><b>Gentrifikasi</b>: orang berpendapatan sederhana dan tinggi berpindah ke kejiranan berpendapatan rendah dan mengubah suai atau membina semula perumahannya. Ia membawa pelaburan, pembaikan, kedai dan asas cukai yang lebih besar, tetapi sewa dan cukai harta naik dan penduduk lama, sering penyewa, <b>tersingkir</b>. Tindak balas termasuk keperluan perumahan mampu milik (pewilayahan inklusif), penstabilan sewa dan amanah tanah komuniti.</p>
      <p><b>Cabaran lain.</b> <b>Pewilayahan</b> mengawal guna tanah; pewilayahan eksklusif (lot minimum besar, tiada pangsapuri) menghalang isi rumah berpendapatan lebih rendah. <b>Pengasingan de jure</b> ialah pengasingan mengikut undang-undang (pewilayahan kaum, kemudian sekatan hakmilik, yang dijadikan tidak boleh dikuatkuasakan oleh Mahkamah Agung pada 1948); pengasingan de facto berterusan tanpanya. <b>Pembaharuan bandar</b> membersihkan kejiranan “usang”, sering yang dihuni orang kulit hitam, untuk lebuh raya dan projek. <b>Zon tidak selesa</b> ialah kawasan termiskin dan paling kurang diberi perkhidmatan (gaung, tempat pembuangan, tanah di tepi lebuh raya), seperti sektor tidak selesa dalam model Amerika Latin. <b>Petempatan setinggan</b> atau <b>petempatan tidak formal</b> dibina tanpa hakmilik sah di atas tanah yang tidak dimiliki penduduk: favela di Rio de Janeiro, Dharavi di Mumbai. Ia menempatkan berjuta-juta orang yang tidak mampu memiliki perumahan formal, sering tiada air dan pembetungan, dan mungkin dibersihkan; kerajaan semakin menaik tarafnya dengan perkhidmatan dan hakmilik sebaliknya.</p>
      <p>Rajah: satu kejiranan (hipotetikal), 1937 hingga hari ini. ${red('redline')} mengelilingi blok D-nya; tanpa pinjaman ia reput dan ditapis; kemudian ${blue('renovation')} merebak masuk dan indeks sewa naik daripada ${val(M.RENT, 1937)} kepada ${val(M.RENT, 2024)}.</p>`,
    cam: { target: [ST.change, 0.4, 0.6], az: 0, el: 46, dist: 36 }, lit: 'redline', look: {}, scene: 'change',
    fig: "Satu kejiranan, 1937 hingga hari ini",
  },
  {
    kicker: '6.11', title: "Cabaran kelestarian bandar", sub: "perebakan bandar, pencemaran dan tindak balas",
    body: `
      <p class="lede">Bandar memusatkan orang, industri dan trafik, dan bersama itu pencemaran, sisa dan penggunaan tenaga. Masalah alam sekitarnya besar, tetapi begitu juga manfaatnya apabila ia diselesaikan.</p>
      <p><b>Cabaran.</b> <b>Perebakan pinggir bandar</b> menggunakan tanah ladang dan habitat dan menjadikan orang lebih banyak memandu. <b>Sanitasi</b>: bandar yang berkembang pesat sering tidak dapat mengutip sisa atau merawat kumbahan. <b>Kualiti udara dan air</b>: kenderaan, loji janakuasa dan kilang mencemarkan udara; air larian dari turapan membawa minyak dan bahan kimia ke sungai. <b>Perubahan iklim</b>: bandar menghasilkan bahagian besar gas rumah hijau, dan banyak yang terletak di pantai yang terdedah kepada kenaikan laut; turapan dan bangunan menjadikan bandar lebih panas daripada desa di sekelilingnya (<b>pulau haba bandar</b>). <b>Penggunaan tenaga</b>: pemanasan, penyejukan dan pengangkutan. Bebannya jatuh tidak sama rata: tapak pencemar berkelompok berhampiran kejiranan miskin, kebimbangan <b>keadilan alam sekitar</b>.</p>
      <p><b>Tindak balas.</b> <b>Perancangan serantau</b> menyelaras guna tanah, transit dan perkhidmatan merentasi banyak kerajaan tempatan dalam kawasan metropolitan (Metro Portland, kerajaan serantau yang dipilih, mengurus sempadan pertumbuhannya). <b>Pemulihan dan pembangunan semula tanah brownfield</b>: tanah brownfield ialah tapak perindustrian dan komersial yang ditinggalkan atau kurang digunakan, mungkin tercemar; EPA AS menganggarkan terdapat lebih daripada ${n(M.EPA.brownfields)}. Membersihkan tanah dan menggunakan semula tanah itu membawa pekerjaan, perumahan dan taman ke kejiranan lama, dan menyelamatkan tanah ladang daripada perebakan bandar. Tindak balas lain: <b>pemuliharaan air</b> dan infrastruktur hijau untuk air ribut, <b>tenaga boleh baharu</b> dan bangunan cekap, pertanian bandar, lorong basikal dan transit, kitar semula dan pengkomposan, serta menanam pokok untuk menyejukkan jalan.</p>
      <p>Setiap tindak balas ada kos dan pengkritik: pembersihan mahal dan boleh membawa kepada gentrifikasi; rancangan serantau memerlukan kerjasama yang mungkin ditolak pinggir bandar.</p>
      <p>Rajah: tanah brownfield (hipotetikal), ${BR(0)}; kemudian ${BR(1)}; kemudian ${BR(2)}: ${red("bangunan guna campur")} dan ${blue('park')}.</p>`,
    cam: { target: [ST.brown, 0.4, 0.4], az: 0, el: 36, dist: 22 }, lit: 'redevelop', look: {}, scene: 'brown',
    fig: "Tanah brownfield dilahirkan semula",
  },
];
function val(S, x) { return M.val(S, x); }
function PRIM(i) { return M.PRIMATE[i][1].toFixed(2); }
function BR(i) { return M.BROWN[i].name; }

const yr = y => (y < 0 ? M.bce(y) : `${Math.floor(y)}`);
const zoneFacts = k => () => model(k).zones.filter((z, i, a) => a.findIndex(q => q.name === z.name) === i).map(z => [z.short, z.name.split(': ')[1] || (z.pal === 'red' ? 'commerce' : z.pal === 'blue' ? "perumahan terkaya" : z.pal === 'dark' ? "industri atau tanah termiskin" : 'housing')]);

export const PLATES = {
  city: { text: "Sebuah bandar (hipotetikal) dibina hingga jejari yang mengikut bahagian bandar dunia, 1950–2050 (UN WUP 2018). Blok paling tinggi di pusat, tempat tanah paling mahal, dan lebih rendah ke luar: kecerunan ketumpatan.", facts: s => { const y = M.coverYear(s.c); return [['year', yr(y)], ["bandar dunia", pc(M.at(W, y))]]; } },
  cbd: { text: "Daerah pusat perniagaan: tanah paling mudah dicapai, maka paling bernilai; pejabat dan kedai menawar lebih tinggi daripada semua orang untuknya dan membina ke atas.", facts: () => [["blok tertinggi", `${M.blockH(0).toFixed(1)} units`], ['why', "nilai tanah tertinggi: sewa tawaran"]] },
  transit: { text: "Dua landasan kereta api bersilang di CBD: pengangkutan menjadikan bandar berkembang, dan pusat ialah tempat semua laluan bertemu.", facts: () => [['trains', `${M.TRAINS * 2}`]] },
  rivers: { text: "Sungai besar pusat asal bandar pertama: air untuk pengairan, kelodak untuk ladang, jalan untuk bot.", facts: () => M.RIVERS.map(r => [r.name, "sebuah pusat asal di tebingnya"]) },
  hearths: { text: "Pusat asal bandar yang pertama, masing-masing dengan sebuah bandar awal, muncul pada kira-kira tarikhnya (anggaran).", facts: () => M.HEARTHS.map(h => [h.name, `${h.city}, k. ${M.bce(h.y)}`]) },
  urbanshare: { text: "Setiap rantau dinaikkan ke bahagian bandarnya pada 2018 (UN WUP 2018). Asia diberikan sebagai “hampir 50%”.", facts: () => M.REGIONS.map(r => [r.name, `${r.u}%`]) },
  megacities: { text: "Sepuluh aglomerasi bandar terbesar, 2018, bertambah kepada unjuran penduduk 2030 (UN WUP 2018).", facts: s => { const y = M.urbanYear(s.c); return M.MEGA.slice(0, 5).map(c => [c.name, mil(M.megaAt(c, y))]).concat([['year', yr(y)]]); } },
  alpha: { text: `Bandar dunia mengikut kedudukan GaWC (${M.GAWC.year}): mengikut pejabat firma terkemuka dalam kewangan, undang-undang, perakaunan, pengiklanan dan perundingan.`, facts: () => M.TIERS.map(t => [t, M.tierOf(t).length > 4 ? `${M.tierOf(t).slice(0, 4).join(', ')} dan ${M.tierOf(t).length - 4} lagi` : M.tierOf(t).join(', ')]) },
  links: { text: "Aliran antara bandar dunia: modal, orang, maklumat. Bandar dunia lebih berkait antara satu sama lain daripada dengan hinterland mereka.", facts: () => M.FLOWS.slice(0, 5).map(([a, b]) => [`${a} – ${b}`, "lorong sibuk"]) },
  ranksize: { text: "Sepuluh kawasan statistik metropolitan AS terbesar, Banci 2020.", facts: () => M.MSA.slice(0, 5).map(([c, p]) => [c, mil(p)]) },
  predicted: { text: "Petua saiz-pangkat: bandar ke-n mempunyai 1/n daripada penduduk yang terbesar.", facts: () => M.MSA.slice(1, 5).map(([c, p], i) => [`rank ${i + 2}`, `${M.rankSize(i + 2).toFixed(2)} diramalkan, ${p.toFixed(2)} sebenar`]) },
  christaller: { text: "Teori tempat pusat: di dataran seragam, kawasan pasaran tersusun sebagai heksagon, bersarang dalam hierarki. Pekan terletak di sudut kawasan pasaran bandar, kampung di sudut kawasan pasaran pekan.", facts: () => [['city', "barangan peringkat tinggi: sedikit, berjauhan"], ['towns', "6, di sekeliling bandar"], ['villages', "barangan peringkat rendah: banyak, berdekatan"]] },
  range: { text: "Julat: jarak terjauh yang sanggup dilalui orang untuk sesuatu barangan. Ambang: bilangan pelanggan paling sedikit yang diperlukan untuk terus berniaga.", facts: () => [['high-order', "julat dan ambang besar"], ['low-order', "julat dan ambang kecil"]] },
  board: { text: "Satu papan, tujuh model bandar, masing-masing dipegang bergilir.", facts: s => [['now', M.MODELS[M.modelAt(s.c).k].name]] },
  ...Object.fromEntries(M.MODELS.map(md => [md.key, { text: `${md.name}: ${md.who}.`, facts: zoneFacts(md.key) }])),
  bidrent: { text: "Garis sewa tawaran (hipotetikal): apa yang sanggup dibayar setiap guna untuk tanah pada setiap jarak. Setiap petak tanah jatuh kepada penawar tertinggi.", facts: () => [...M.BID.map(r => [r.name, `${r.a} di pusat, −${r.b} per km`]), ["perdagangan hingga", `${M.D_CR.toFixed(2)} km`], ["perumahan hingga", `${M.D_RA.toFixed(2)} km`]] },
  commercial: { text: "Perdagangan menawar lebih tinggi daripada semua orang berhampiran pusat, tempat kemudahan capaian paling besar, maka ia membina tinggi.", facts: () => [['wins', `0 hingga ${M.D_CR.toFixed(2)} km`]] },
  residential: { text: "Perumahan: menara pangsapuri (ketumpatan tinggi), rumah teres (sederhana), rumah banglo di atas lot (rendah).", facts: () => M.DENS.map(d => [d.level, `kira-kira ${d.du} unit per ha`]) },
  farm: { text: "Pertanian: tawaran terendah, maka ia menang hanya di luar tepi bandar.", facts: () => [['wins', `melepasi ${M.D_RA.toFixed(2)} km`]] },
  probe: { text: "Petak tanah bergerak keluar dari pusat: ia jatuh kepada guna yang mempunyai tawaran tertinggi di situ.", facts: s => { const d = M.probeD(s.c); return [['distance', `${d.toFixed(1)} km`], ["tawaran tertinggi", M.topBid(d).toFixed(0)], ['use', M.BID.find(r => r.key === M.useAt(d)).name]]; } },
  streets: { text: "Grid jalan dan lebuh raya lingkar: jalan yang diikuti setiap sistem lain.", facts: () => [] },
  rail: { text: "Landasan kereta api dengan stesen setiap beberapa blok: tanah berhampiran stesen paling mudah dicapai, maka paling banyak dibina.", facts: () => [['stations', `${M.INFRA.stations}`], ['trains', `${M.INFRA.trains}`]] },
  buildings: { text: "Bangunan lebih tinggi berhampiran stesen: pembangunan berorientasikan transit.", facts: () => [] },
  utilities: { text: "Paip utama air dan pembetungan di bawah jalan: infrastruktur yang tidak dilihat sesiapa sehingga ia rosak.", facts: () => [] },
  sprawl: { text: `Perebakan bandar (hipotetikal): ${M.HH} isi rumah di atas lot besar, ${M.LOT.sprawl} ha setiap satu bersama jalan.`, facts: s => { const k = M.HH * M.builtU(s.c); return [['households', `${Math.round(k)}`], ['land', `${(k * M.LOT.sprawl).toFixed(1)} ha`]]; } },
  smart: { text: `Pertumbuhan pintar (hipotetikal): ${M.HH} isi rumah yang sama dalam empat blok guna campur di sekitar perhentian transit, kedai di bawah dan pangsapuri di atas.`, facts: s => { const k = M.HH * M.builtU(s.c); return [['households', `${Math.round(k)}`], ['land', `${(k * M.LOT.compact).toFixed(2)} ha`]]; } },
  greenbelt: { text: "Jalur hijau: tanah lapang yang dikekalkan di sekeliling pekan padat (ladang, hutan, taman).", facts: () => [["tanah diselamatkan", `${(M.land('sprawl') - M.land('compact')).toFixed(1)} ha`]] },
  detroit: { text: "Detroit, bandar sebenar, pada setiap banci (Biro Banci AS).", facts: () => [['1950', n(M.val(M.DETROIT, 1950))], ['2020', n(M.val(M.DETROIT, 2020))], ['change', `${det.toFixed(1)}%`]] },
  houston: { text: "Houston, bandar sebenar, pada setiap banci (Biro Banci AS). Ia berkembang sebahagiannya dengan mencantumkan pinggir bandarnya.", facts: () => [['1950', n(M.val(M.HOUSTON, 1950))], ['2020', n(M.val(M.HOUSTON, 2020))], ['change', `+${hou.toFixed(1)}%`]] },
  grades: { text: "Kejiranan (hipotetikal), digredkan seperti HOLC menggredkan bandar pada 1930-an: A terbaik, B masih diingini, C merosot, D berbahaya.", facts: () => M.GRADES.map(g => [g, g === 'D' ? "digariskan merah" : "pinjaman dibenarkan"])},
  redline: { text: "Garis merah: blok D, tempat pemberi pinjaman menolak gadai janji.", facts: () => [['drawn', '1930s'], ['outlawed', "Fair Housing Act, 1968"]] },
  decay: { text: "Penarikan pelaburan dan penapisan: tanpa pinjaman untuk membeli atau membaiki, rumah reput dan diturunkan kepada penghuni yang lebih miskin.", facts: () => [] },
  gentrify: { text: "Gentrifikasi: pengubahsuaian dan pembinaan baharu merebak masuk, dan sewa naik; penyewa lama tersingkir.", facts: s => [['phase', M.phaseAt(s.c).name]] },
  rent: { text: "Indeks sewa kejiranan (hipotetikal; 1937 = 100).", facts: s => { const y = M.changeYear(s.c); return [['year', yr(y)], ["indeks sewa", `${Math.round(M.at(M.RENT, y))}`]]; } },
  site: { text: "Tapak: tanah di tepi sungai, dahulunya perindustrian.", facts: () => [] },
  brownfield: { text: `Tanah brownfield: kilang yang ditutup di atas tanah tercemar. EPA AS menganggarkan lebih daripada ${n(M.EPA.brownfields)} di Amerika Syarikat.`, facts: s => [['now', M.brownAt(s.c).name]] },
  redevelop: { text: "Pembangunan semula: bangunan guna campur, rumah di atas kedai, di atas tanah yang dibersihkan.", facts: s => [['now', M.brownAt(s.c).name]] },
  park: { text: "Taman di sebahagian tapak: ruang lapang, pokok untuk menyejukkan jalan, tanah untuk menyerap hujan.", facts: () => [] },
};
