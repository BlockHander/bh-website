// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = (X, dz = 0.6, dist = 96) => ({ target: [X, 0, dz], az: 0, el: 62, dist });
const n = x => x.toLocaleString('en-US');
const S = M.PLANS.map(P => M.seats(P));
const euIn = y => M.EU[y].filter(c => c !== 'Luxembourg' && c !== 'Malta').concat(M.EU[y].filter(c => c === 'Luxembourg' || c === 'Malta')).join(', ');

export const PAGES = [
  {
    kicker: "Bab 4", title: "Corak dan proses politik", sub: "negara, sempadan dan kedaulatan",
    body: `
      <p class="lede">Permukaan daratan bumi hampir semuanya dibahagikan antara negara, dan garis di antaranya antara perkara paling berimpak yang pernah dilukis manusia. Geografi politik bertanya bagaimana peta itu dibuat, siapa yang dilayaninya, dan apa yang meleraikan atau menyatukannya.</p>
      <p>Unit ini bergerak daripada bahagian kepada daya. Mula-mula kosa kata: <b>negara</b>, <b>bangsa</b>, <b>kedaulatan</b>, dan cara bangsa serta negara sepadan atau tidak sepadan. Kemudian proses yang melukis peta: <b>kolonialisme</b>, <b>imperialisme</b>, <b>kemerdekaan</b> dan <b>devolusi</b>. Kemudian <b>sempadan</b>, bagaimana ia dikelaskan, dibuat, dan berfungsi di laut serta di dalam sesebuah negara. Akhir sekali, <b>bentuk kerajaan</b> serta <b>daya emparan</b> dan <b>daya memusat</b> yang mencabar atau mengukuhkan kedaulatan, daripada gerakan pemisah hingga Kesatuan Eropah.</p>
      <p>Skala penting sepanjang masa: pertikaian sempadan bersifat tempatan dan global sekaligus, organisasi supranasional bertindak di atas negara, dan pensempadanan semula daerah bertindak di bawahnya.</p>
      <p>Rajah ialah negeri-negeri dunia, masing-masing dinaikkan kepada satu daripada empat ketinggian supaya tiada dua jiran berkongsi satu ketinggian dan setiap sempadan bergaris dakwat; pada ${red('red')}, satu demi satu, negara yang dikunjungi bab ini.</p>
      <table class="data">
        <tr><th>topik</th><th></th></tr>
        <tr><td>4.1</td><td>Pengenalan kepada geografi politik</td></tr>
        <tr><td>4.2</td><td>Proses politik</td></tr>
        <tr><td>4.3</td><td>Kuasa politik dan wilayahan</td></tr>
        <tr><td>4.4</td><td>Menakrifkan sempadan politik</td></tr>
        <tr><td>4.5</td><td>Fungsi sempadan politik</td></tr>
        <tr><td>4.6</td><td>Sempadan dalaman</td></tr>
        <tr><td>4.7</td><td>Bentuk pemerintahan</td></tr>
        <tr><td>4.8</td><td>Menakrifkan faktor devolusi</td></tr>
        <tr><td>4.9</td><td>Cabaran kepada kedaulatan</td></tr>
        <tr><td>4.10</td><td>Kesan daya emparan dan daya memusat</td></tr>
      </table>
      <p>Unit 4 membentuk kira-kira 12–17% daripada peperiksaan AP.</p>
`,
    cam: { target: [ST.cover + 0.5, 0, 0.6], az: 0, el: 64, dist: 76 }, lit: 'example', look: {}, scene: 'cover',
    fig: "Negeri-negeri dunia",
  },
  {
    kicker: '4.1', title: "Pengenalan kepada geografi politik", sub: "negara, bangsa dan bagaimana mereka sepadan",
    body: `
      <p class="lede"><b>Negara</b> ialah unit politik: wilayah dengan penduduk tetap, kerajaan dan <b>kedaulatan</b>, iaitu hak yang diiktiraf untuk memerintah diri sendiri tanpa campur tangan luar. <b>Bangsa</b> ialah sekumpulan manusia yang berkongsi budaya, selalunya bahasa, agama, sejarah dan rasa kebersamaan.</p>
      <p><b>Negara.</b> Konsep negara berdaulat dan berwilayah moden lazimnya dikesan kepada Perjanjian Westphalia (${M.WESTPHALIA}), yang menamatkan Perang Tiga Puluh Tahun dengan mengiktiraf kuasa setiap pemerintah dalam sempadannya sendiri. Konvensyen Montevideo (${M.MONTEVIDEO}) menyenaraikan apa yang diperlukan sesebuah negara: ${M.CRITERIA.join(', ')}. Dalam praktiknya, pengiktirafan oleh negara lain juga penting: Taiwan memenuhi setiap kriteria tetapi diiktiraf oleh segelintir negara sahaja, dan Pertubuhan Bangsa-Bangsa Bersatu, dengan ${M.UN.members} anggota, tidak mendudukkannya mahupun ${M.UN.observers.join(' and ')}, yang merupakan pemerhati. “Negara” juga ialah perkataan harian untuk state.</p>
      <p><b>Bangsa.</b> Sesuatu bangsa tidak memerlukan wilayah atau kerajaan untuk wujud. Benedict Anderson menggelar bangsa sebagai “komuniti terbayang”: tiada ahli yang mengenali lebih daripada segelintir yang lain, namun mereka merasa terikat bersama. <b>Nasionalisme</b> ialah kepercayaan bahawa sesuatu bangsa patut mempunyai negaranya sendiri, atau kesetiaan kepada negara itu.</p>
      <table class="data">
        <tr><th>istilah</th><th>maksud</th><th>contoh</th></tr>
        <tr><td>negara-bangsa</td><td>negara yang rakyatnya, hampir semua, satu bangsa</td><td>${M.KINDS[0].eg}</td></tr>
        <tr><td>negara berbilang bangsa</td><td>negara dengan dua atau lebih bangsa</td><td>United Kingdom (England, Scotland, Wales, Ireland Utara), Rusia</td></tr>
        <tr><td>bangsa berbilang negara</td><td>bangsa yang tinggal di dua atau lebih negara</td><td>${M.KINDS[2].eg}; orang Kurdi</td></tr>
        <tr><td>bangsa tanpa negara</td><td>bangsa tanpa negaranya sendiri</td><td>${M.KINDS[3].eg}, rakyat Palestin</td></tr>
        <tr><td>wilayah autonomi atau separa autonomi</td><td>sebahagian negara yang diberi pemerintahan sendiri dalam beberapa perkara</td><td>${M.KINDS[4].eg}, Hong Kong</td></tr>
      </table>
      <p><b>Orang Kurdi</b> ialah kes buku teks bagi bangsa berbilang negara tanpa negara. Anggaran bilangan mereka antara kira-kira ${M.KURDS.lo} hingga ${M.KURDS.hi} juta, kebanyakannya di tempat ${M.KURDS.states.slice(0, 3).join(', ')} dan ${M.KURDS.states[3]} bertemu. Selepas Perang Dunia I, Perjanjian Sèvres (1920) menjanjikan peluang mendapat negara; Perjanjian Lausanne (1923), yang melukis sempadan Turki moden, menggugurkannya. Perlembagaan Iraq ${M.KURDS.krg} mengiktiraf <b>Wilayah Kurdistan</b>, dengan parlimen dan pasukan keselamatannya sendiri: wilayah autonomi. Referendumnya pada ${M.KURDS.vote} menghasilkan ${M.KURDS.yes}% untuk kemerdekaan, tetapi tiada negara mengiktirafnya dan Baghdad merampas semula bandar Kirkuk yang dipertikaikan beberapa minggu kemudian.</p>
      <p>Sedikit negara ialah negara-bangsa sejati. Malah Jepun dan Iceland mempunyai minoriti (Ainu dan Ryukyu di Jepun), dan kebanyakan negara berbilang bangsa. Ketidakpadanan antara peta bangsa dan peta negara ialah punca utama konflik dalam unit ini.</p>
      <p>Rajah: ${red('red')} tanah majoriti Kurdi (kira-kira) merentas empat negara; ${blue('blue')} Wilayah Kurdistan autonomi di Iraq. Di bawah, lima kesepadanan sebagai rajah: pelantar ialah negara, tokoh ialah manusia, merah ialah bangsa yang dimaksudkan.</p>
`,
    cam: { target: [ST.nation, 0, -0.4], az: 0, el: 58, dist: 60 }, lit: 'kurds', look: {}, scene: 'nation',
    fig: "Bangsa dan negara",
  },
  {
    kicker: '4.2', title: "Proses politik", sub: "kolonialisme, imperialisme, kemerdekaan dan devolusi",
    body: `
      <p class="lede">Peta politik ialah hasil proses sejarah. <b>Kolonialisme</b> dan <b>imperialisme</b> melukis sempadan di sebahagian besar dunia; <b>gerakan kemerdekaan</b> dan <b>hak menentukan nasib sendiri</b> menukar tanah jajahan menjadi negara; dan <b>devolusi</b> terus mengubah peta di dalam dan antara mereka.</p>
      <p><b>Kolonialisme</b> ialah penempatan dan kawalan langsung sesebuah negara ke atas wilayah di luar sempadannya; <b>imperialisme</b> ialah perluasan kuasa sesebuah negara ke atas bangsa lain dengan lebih luas, melalui pemerintahan, kekerasan atau kawalan ekonomi. Gelombang pertama kolonialisme Eropah (1500-an dan seterusnya) menawan benua Amerika dan pos perdagangan pantai; gelombang kedua, pada akhir 1800-an, menawan Afrika dan sebahagian besar Asia dan Pasifik. Pada Persidangan Berlin (${M.BERLIN[0]}–${M.BERLIN[1]}), kuasa Eropah menetapkan peraturan untuk menuntut Afrika; menjelang 1914 hanya Ethiopia dan Liberia yang merdeka.</p>
      <table class="data">
        <tr><th>kuasa pada 1914</th><th>wilayah Afrika pada peta</th></tr>
        ${M.EMPIRES.map(p => `<tr><td>${p}</td><td>${Object.keys(M.AFRICA).filter(c => M.AFRICA[c][0] === p).length}</td></tr>`).join('')}
      </table>
      <p><b>Kemerdekaan.</b> Dua perang dunia melemahkan kuasa penjajah, dan Piagam PBB (1945) menegaskan <b>hak menentukan nasib sendiri</b> bagi bangsa, iaitu hak sesuatu bangsa memilih kerajaannya sendiri. Tanah jajahan memperoleh kemerdekaan melalui rundingan (Ghana, ${M.AFRICA.Ghana[1]}, sering dipanggil yang pertama di Afrika sub-Sahara) atau perang (Algeria daripada Perancis, ${M.AFRICA.Algeria[1]}; Angola dan Mozambique daripada Portugal, ${M.AFRICA.Angola[1]}). Pada ${M.YEAR_OF_AFRICA}, “Tahun Afrika,” ${M.inYear(M.YEAR_OF_AFRICA).length} negara Afrika merdeka. Negara baharu kebanyakannya mengekalkan sempadan penjajah, yang dipilih oleh Pertubuhan Perpaduan Afrika (1963) untuk dihormati dan bukan dilukis semula, maka banyak yang mengandungi bangsa yang bersaing atau memisahkan bangsa antara negara.</p>
      <p><b>Devolusi</b> ialah pemindahan kuasa daripada kerajaan pusat kepada wilayah, atau pecahnya sesebuah negara menjadi yang lebih kecil: Kesatuan Soviet pada ${M.USSR.end}, Yugoslavia dari ${M.YUGO.from}, Sudan apabila Sudan Selatan memisahkan diri pada ${M.SSUDAN.free}. Devolusi boleh aman (“Perceraian Baldu” Czechoslovakia, 1993) atau ganas (Yugoslavia). Topik 4.8 dan 4.9 kembali kepadanya.</p>
      <p>Rajah: Afrika dari 1914 hingga 2014. ${red("Merah")} ialah pemerintahan penjajah (wilayah British paling tinggi, Perancis seterusnya, kuasa lain paling rendah; tanah jajahan Jerman beralih kepada kuasa mandat selepas Perang Dunia I); setiap negara bertukar ${blue('blue')} pada kemerdekaannya dan naik seketika. Eritrea dan Sudan Selatan kelihatan biru semasa mereka sebahagian daripada Ethiopia dan Sudan. Sahara Barat (kelabu) tidak pernah menjadi negara.</p>
`,
    cam: { target: [ST.process, 0, 0.6], az: 0, el: 70, dist: 72 }, lit: 'free', look: {}, scene: 'process',
    fig: "Afrika, 1914–2014",
  },
  {
    kicker: '4.3', title: "Kuasa politik dan wilayahan", sub: "kawalan ruang dan sumber di dalamnya",
    body: `
      <p class="lede">Kuasa politik dinyatakan secara geografi sebagai kawalan ke atas manusia, tanah dan sumber. <b>Wilayahan</b> ialah hubungan manusia, budaya dan sistem ekonomi mereka dengan tanah: usaha mengawal sesuatu kawasan dengan menuntut dan mempertahankannya.</p>
      <p><b>Wilayahan</b> berfungsi pada setiap skala: kawasan sesuatu kumpulan samseng, kejiranan berpagar, sempadan negara, tuntutannya ke atas laut. Pulau buatan China di Kepulauan Spratly, dibina dari 2013, dan “garis sembilan sengkang”nya di Laut China Selatan ialah wilayahan di laut: tuntutan ke atas ikan, minyak dan gas di bawahnya, ditolak oleh tribunal antarabangsa pada 2016.</p>
      <p><b>Neokolonialisme</b> ialah kawalan satu negara oleh negara lain, atau oleh syarikat, melalui tekanan ekonomi, politik atau budaya dan bukan pemerintahan langsung: pergantungan kepada pinjaman dan syarat yang menyertainya, kepada eksport satu bahan mentah, atau kepada syarikat asing yang memiliki lombong dan ladang. Kwame Nkrumah, presiden pertama Ghana, menamakannya pada 1965. Pengkritik melihat corak neokolonial dalam hutang negara miskin dan dalam sesetengah pelaburan asing atas tanah dan lombong Afrika.</p>
      <p><b>Titik sempit</b> ialah tempat sempit pada laluan yang sukar dielakkan: selat atau terusan. Sesiapa yang mengawal satu mempunyai kuasa ke atas perdagangan yang mesti melaluinya. Melalui Selat Hormuz mengalir kira-kira ${M.HORMUZ.mbd} juta tong minyak sehari pada ${M.HORMUZ.year}, kira-kira ${M.HORMUZ.share}% penggunaan dunia (EIA), maka ancaman menutupnya menggerakkan harga minyak dunia.</p>
      <table class="data">
        <tr><th>titik sempit</th><th>mengapa penting</th></tr>
        ${M.CHOKE.map(k => `<tr><td>${k.name}</td><td>${k.what}</td></tr>`).join('')}
      </table>
      <p><b>Zon retak</b> ialah wilayah yang terperangkap antara kuasa luar yang lebih kuat dan berpecah dalaman oleh konflik etnik, agama atau politik, sehingga pertikaian tempatan menjadi perang proksi. Ahli geografi Saul Cohen menamakan Timur Tengah dan, semasa Perang Dingin, Asia Tenggara dan Afrika sub-Sahara; Eropah Timur, antara Jerman dan Rusia, ialah satu dalam kedua-dua perang dunia. Perang saudara Syria selepas 2011, dengan Rusia, Iran, Turki dan Amerika Syarikat semuanya terlibat, menunjukkan coraknya.</p>
      <p>Rajah: ${red('red')} titik sempit, yang dinamakan dinaikkan, dan kapal tangki di laluan yang melaluinya; ${blue('blue')} Timur Tengah sebagai zon retak.</p>
`,
    cam: MAP(ST.power + 0.5, 0.2, 80), lit: 'choke', look: {}, scene: 'power',
    fig: "Titik sempit",
  },
  {
    kicker: '4.4', title: "Menakrifkan sempadan politik", sub: "bila dan bagaimana sempadan dilukis",
    body: `
      <p class="lede">Sempadan dikelaskan dengan dua cara: mengikut <b>bila</b> ia dilukis, berbanding penempatan tanah (anteseden, subsekuen, terlapis, peninggalan), dan mengikut <b>bagaimana</b>, mengikut apa yang diikutinya (konsekuen, geometri, dan ciri fizikal seperti sungai dan gunung).</p>
      <table class="data">
        <tr><th>jenis</th><th>maksud</th><th>contoh</th></tr>
        ${M.BTYPES.map(b => `<tr><td>${b.name}</td><td>${b.note}</td><td>${b.eg} (${b.when})</td></tr>`).join('')}
      </table>
      <p>Sempadan <b>anteseden</b> mendahului penduduk: selari ke-${M.US_CANADA} antara Amerika Syarikat dan Kanada ditetapkan di barat Great Lakes pada 1818 dan hingga Pasifik pada 1846, sebelum kebanyakan tanah dihuni. (Ia juga geometri.) Sempadan <b>subsekuen</b> dilukis selepas penempatan, selalunya selepas konflik, apabila budaya berkembang; sempadan China–Vietnam beralih sepanjang dua ribu tahun hubungan dan ditetapkan melalui perjanjian pada 1999. Sempadan <b>konsekuen</b> (atau etnografi) ialah sempadan subsekuen yang dilukis mengikut perpecahan budaya seperti bahasa atau agama: pemisahan India British mengikut agama menjadi India dan Pakistan pada 1947 (Pakistan Timur menjadi Bangladesh pada 1971), yang mencabut kira-kira 15 juta orang.</p>
      <p>Sempadan <b>terlapis</b> dikenakan ke atas sesuatu kawasan oleh kuasa luar, tanpa mengendahkan budaya yang sedia ada: sempadan penjajah Afrika, atau selari ke-38, yang dipilih Amerika Syarikat dan Kesatuan Soviet pada 1945 untuk membahagikan Korea antara mereka. Sempadan <b>peninggalan</b> tidak lagi berfungsi tetapi masih meninggalkan kesan pada landskap: sempadan dalam Jerman ${M.INNER.from}–${M.INNER.to}, dengan Tembok Berlin (${M.INNER.wall[0]}–${M.INNER.wall[1]}); Tembok Hadrian; Tembok Besar China.</p>
      <p>Sempadan <b>geometri</b> ialah garis lurus latitud atau longitud, lazim di tempat ia dilukis jauh di atas tanah yang kurang dikenali orang yang melukisnya: selari ke-${M.EGYPT_SUDAN} antara Mesir dan Sudan, banyak garis negeri AS. Sempadan <b>fizikal</b> (semula jadi) mengikut sungai (Rio Grande), gunung (Pyrenees antara Perancis dan Sepanyol) atau tasik; ia kelihatan semula jadi tetapi sungai beralih, dan lembangan saliran dipertikaikan.</p>
      <p>Satu sempadan boleh mempunyai beberapa label: sempadan Korea terlapis dan geometri apabila dilukis; garis AS–Kanada ialah anteseden dan geometri.</p>
      <p>Rajah: enam sempadan sebenar, satu bagi setiap jenis, ${red('red')} di satu sisi dan ${blue('blue')} di sisi lain; setiap panel berdiri pada gilirannya. Pada giliran sempadan peninggalan, kedua-dua sisi naik ke satu ketinggian: sempadan itu telah hilang daripada tanah.</p>
`,
    cam: { target: [ST.types, 0, 0.8], az: 0, el: 66, dist: 80 }, lit: 'superimposed', look: {}, scene: 'types',
    fig: "Enam sempadan",
  },
  {
    kicker: '4.5', title: "Fungsi sempadan politik", sub: "daripada perjanjian ke pos sempadan, dan ke laut",
    body: `
      <p class="lede">Sempadan menandakan had kedaulatan: di mana undang-undang, cukai dan angkatan bersenjata sesebuah negara berakhir dan yang lain bermula. Menetapkannya memerlukan empat peringkat, dan setiap peringkat boleh dipertikaikan.</p>
      <table class="data">
        <tr><th>peringkat</th><th>sempadan itu</th></tr>
        ${M.STAGES.map(s => `<tr><td>${s.name}</td><td>${s.what}</td></tr>`).join('')}
      </table>
      <p>Sempadan <b>ditakrifkan</b> dalam bahasa undang-undang perjanjian, <b>dihadkan</b> apabila dilukis pada peta, <b>didemarkasi</b> apabila ditandakan di atas tanah dengan tiang, pagar atau tembok, dan <b>ditadbir</b> apabila negara menguatkuasakannya: siapa dan apa yang boleh merentas, dengan kastam dan pasport. Banyak sempadan ditakrifkan tetapi tidak pernah didemarkasi; sempadan India–China di Himalaya tidak pernah dipersetujui, dan tentera kedua-dua negara bertempur di sana pada 2020.</p>
      <p><b>Pertikaian</b> terdiri daripada pelbagai jenis: <b>takrifan</b> (mengenai perkataan perjanjian), <b>lokasi</b> (mengenai di mana garis itu terletak di atas tanah, seperti apabila sempadan sungai beralih), <b>operasi</b> (mengenai bagaimana sempadan berfungsi: migrasi, penyeludupan) dan <b>pengagihan</b> (mengenai sumber yang merentasinya, seperti medan minyak atau air). Sempadan boleh mencerminkan atau mencipta kuasa: ia boleh memisahkan sesuatu bangsa atau menyatukan sesebuah negara, dan apabila keadaan politik, ekonomi dan budaya berubah, ia boleh dilukis semula.</p>
      <p><b>Laut.</b> Konvensyen PBB mengenai Undang-Undang Laut (UNCLOS), ditandatangani pada ${M.UNCLOS.signed} dan berkuat kuasa dari ${M.UNCLOS.force}, mengukur zon dari garis dasar negara pantai (garis air surut di sepanjang pantainya). Satu batu nautika ialah ${M.NMI} km.</p>
      <table class="data">
        <tr><th>zon</th><th>sehingga</th><th>negara pantai</th></tr>
        <tr><td>laut wilayah</td><td>${M.UNCLOS.terr} batu nautika (${(M.UNCLOS.terr * M.NMI).toFixed(1)} km)</td><td>berdaulat, seperti di darat; kapal asing hanya mempunyai hak lalu lintas tidak merbahaya</td></tr>
        <tr><td>zon bersebelahan</td><td>${M.UNCLOS.contig} batu nautika</td><td>boleh menguatkuasakan undang-undang kastam, cukai, imigresen dan pencemaran</td></tr>
        <tr><td>zon ekonomi eksklusif (ZEE)</td><td>${M.UNCLOS.eez} batu nautika (${n(Math.round(M.UNCLOS.eez * M.NMI))} km)</td><td>seorang sahaja boleh menangkap ikan dan mengambil minyak, gas dan mineral; negara lain boleh belayar dan terbang di atasnya</td></tr>
        <tr><td>laut lepas</td><td>seterusnya</td><td>tiada negara berdaulat</td></tr>
      </table>
      <p>Di mana dua pantai lebih dekat daripada ${2 * M.UNCLOS.eez} batu nautika, ZEE mereka bertindih dan mesti dibahagikan melalui perjanjian, punca pertikaian yang kerap (Laut China Selatan, medan gas Mediterranean timur). Sesebuah negara boleh menuntut pentas benuanya di luar ZEE, sehingga ${M.UNCLOS.shelf} batu nautika. Amerika Syarikat belum meratifikasi UNCLOS, walaupun ia mematuhi peraturannya mengenai zon.</p>
      <p>Rajah: di belakang, empat peringkat, yang dinamakan dinaikkan; di hadapan, zon mengikut skala: ${red('red')} laut wilayah dan zon bersebelahan, ${blue('blue')} ZEE, dan sebuah kapal belayar keluar melaluinya.</p>
`,
    cam: { target: [ST.sea - 2.0, 0, -1.2], az: 0, el: 44, dist: 50 }, lit: 'eez', look: {}, scene: 'sea',
    fig: "Sempadan di darat dan laut",
  },
  {
    kicker: '4.6', title: "Sempadan dalaman", sub: "daerah, pensempadanan semula dan gerrymandering",
    body: `
      <p class="lede">Sempadan di dalam sesebuah negara membahagikannya kepada wilayah, daerah, bandar dan daerah mengundi. Di mana garis itu jatuh menentukan siapa mewakili siapa, maka ia juga bersifat politik.</p>
      <p><b>Pembahagian semula kerusi dan pensempadanan semula.</b> Dewan Perwakilan AS mempunyai ${M.HOUSE.seats} kerusi, dibahagikan antara negeri mengikut penduduk selepas setiap banci (<b>pembahagian semula kerusi</b>). Selepas banci 2020, Texas memperoleh ${M.HOUSE.gained.Texas} kerusi, ${Object.keys(M.HOUSE.gained).filter(s => s !== 'Texas').join(', ')} satu setiap satu; ${M.HOUSE.lost.join(', ')} kehilangan satu setiap satu. Setiap negeri kemudian melukis semula garis daerahnya supaya daerah mempunyai penduduk yang sama (<b>pensempadanan semula</b>), di kebanyakan negeri oleh badan perundangan sendiri.</p>
      <p><b>Gerrymandering</b> ialah melukis daerah untuk memberi kelebihan kepada satu parti atau kumpulan. Perkataan ini bermula pada ${M.GERRY}, apabila sebuah daerah Massachusetts yang ditandatangani menjadi undang-undang oleh Gabenor Elbridge Gerry dikatakan menyerupai salamander. Ia berfungsi melalui dua langkah:</p>
      <ul>
        <li><b>pemadatan</b>: memusatkan pengundi pihak lawan dalam beberapa daerah, yang mereka menangi dengan majoriti besar yang “terbuang”;</li>
        <li><b>pemecahan</b>: menyebarkan pengundi pihak lawan secara nipis merentas banyak daerah, supaya mereka minoriti dalam setiap satu.</li>
      </ul>
      <table class="data">
        <tr><th>${M.VOTES.red + M.VOTES.blue} pengundi yang sama (andaian)</th><th>kerusi merah</th><th>kerusi biru</th></tr>
        ${M.PLANS.map((P, i) => `<tr><td>${P.name}: ${P.how}</td><td>${S[i].red}</td><td>${S[i].blue}</td></tr>`).join('')}
      </table>
      <p>Dengan ${M.VOTES.red} pengundi merah dan ${M.VOTES.blue} biru, ${(100 * M.VOTES.red / (M.VOTES.red + M.VOTES.blue)).toFixed(0)}% berbanding ${(100 * M.VOTES.blue / (M.VOTES.red + M.VOTES.blue)).toFixed(0)}%, peta sahaja boleh memberi merah mana-mana antara ${Math.min(...S.map(x => x.red))} kerusi hingga ${Math.max(...S.map(x => x.red))} daripada ${M.GRID.seats}.</p>
      <p><b>Undang-undang dan had.</b> Akta Hak Mengundi 1965 membawa kepada <b>daerah majoriti-minoriti</b>, dilukis supaya minoriti kaum dapat memilih calonnya; Mahkamah Agung memutuskan dalam <i>Shaw v. Reno</i> (1993) bahawa daerah yang dilukis terutamanya berdasarkan kaum boleh dibatalkan kerana tidak berperlembagaan, dan dalam <i>Rucho v. Common Cause</i> (2019) bahawa mahkamah persekutuan tidak boleh menghakimi gerrymandering partisan, lalu menyerahkannya kepada negeri. Sesetengah negeri (California, Arizona, Michigan) menyerahkan pensempadanan semula kepada suruhanjaya bebas. Sempadan dalaman di tempat lain juga membentuk perwakilan: di United Kingdom, Suruhanjaya Sempadan bebas melukis kawasan pilihan raya.</p>
      <p>Rajah: lima puluh pengundi, ${red('red')} ${M.VOTES.red} dan ${blue('blue')} ${M.VOTES.blue}, di bawah tiga peta lima daerah; bendera setiap daerah ialah pemenangnya, dan kerusi disusun di sebelah kanan.</p>
`,
    cam: { target: [ST.district - 0.6, 0.4, 0.6], az: 0, el: 50, dist: 42 }, lit: 'pack', look: {}, scene: 'district',
    fig: "Tiga peta bagi undi yang sama",
  },
  {
    kicker: '4.7', title: "Bentuk pemerintahan", sub: "negara kesatuan dan persekutuan",
    body: `
      <p class="lede">Negara membahagikan kuasa antara kerajaan nasional dan wilayah dengan dua cara luas. <b>Negara kesatuan</b> memusatkan kuasa dalam kerajaan pusat; <b>negara persekutuan</b> berkongsinya, melalui perlembagaan, antara kerajaan nasional dan negeri atau wilayah yang mempunyai kuasa sendiri.</p>
      <p><b>Negara kesatuan</b> memerintah dari pusat: kerajaan wilayah dan tempatan wujud, tetapi hanya memegang kuasa yang dipinjamkan kerajaan nasional, dan kuasa itu boleh diambil semula. Bentuk ini sesuai untuk negara yang padat dan seragam budaya. Perancis, ditadbir dari Paris melalui jabatan yang prefeknya dilantik oleh kerajaan, ialah kes klasik; Jepun, China, Sweden dan kebanyakan negara dunia ialah negara kesatuan.</p>
      <p><b>Negara persekutuan</b> membahagikan kedaulatan: perlembagaan memberi sesetengah kuasa kepada kerajaan nasional dan menyimpan yang lain untuk negeri, dan tiada satu pun boleh memansuhkan yang lain. Bentuk ini sesuai untuk negara yang besar (Amerika Syarikat, Rusia, Brazil, Australia) atau menjadi kediaman beberapa bangsa atau bahasa (Switzerland, Belgium, India, Nigeria, Ethiopia), kerana ia membolehkan wilayah mengurus sekolah, polis atau bahasa sendiri. Sistem persekutuan Jerman, dengan ${M.LANDER} Länder, direka selepas 1945 untuk mengelakkan kuasa dipusatkan semula.</p>
      <p>Terdapat ${M.FEDERAL.length + M.FED_SMALL.length} persekutuan mengikut kiraan di sini (${M.FEDERAL.length} pada peta ditambah ${M.FED_SMALL.join(', ')}), tetapi ia termasuk banyak negara terbesar, dan kira-kira dua daripada lima penduduk dunia tinggal dalam satu (Forum of Federations).</p>
      <p><b>Antara kedua-duanya.</b> Negara kesatuan boleh <b>mendevolusikan</b> kuasa tanpa menjadi persekutuan:</p>
      <table class="data">
        <tr><th>negara kesatuan</th><th>didevolusikan kepada</th></tr>
        ${M.DEVOLVED.map(d => `<tr><td>${d.country === 'Greenland' ? 'Denmark' : d.country}</td><td>${d.what}</td></tr>`).join('')}
      </table>
      <p>Pertukaran: negara kesatuan boleh bertindak pantas dan melayan semua orang sama rata tetapi mungkin mengabaikan minoriti wilayah, yang boleh menyuburkan pemisahan; negara persekutuan menampung kepelbagaian tetapi boleh lambat, tidak sama rata antara negeri, dan boleh mengukuhkan perpecahan wilayah.</p>
      <p>Rajah: ${red('red')} persekutuan pada peta, ${blue('blue')} negara kesatuan yang mendevolusikan kuasa. Di hadapan, dua model: dalam negara kesatuan kuasa mengalir keluar dari pusat ke wilayah yang hanya memegang apa yang dipinjamkan; dalam negara persekutuan ${blue('blue')} negeri mempunyai kuasa sendiri, dan kuasa mengalir dua hala.</p>
`,
    cam: { target: [ST.govern, 0, 3.2], az: 0, el: 60, dist: 102 }, lit: 'federal', look: {}, scene: 'govern',
    fig: "Kesatuan dan persekutuan",
  },
  {
    kicker: '4.8', title: "Menakrifkan faktor devolusi", sub: "apa yang menarik wilayah menjauhi negara",
    body: `
      <p class="lede">Beberapa faktor mendorong sesebuah negara ke arah <b>devolusi</b>, pemindahan kuasa kepada wilayahnya atau pemisahan mereka: ${M.FACTORS.join(', ')}. Kebanyakan kes sebenar menggabungkan beberapa faktor.</p>
      <p><b>Geografi fizikal.</b> Jarak, gunung dan air memisahkan wilayah daripada teras. <b>Negara berpecah</b> seperti Indonesia, tersebar di beribu-ribu pulau, atau Filipina, bergelut menyepadukannya, dan pemisahan tercetus di Aceh, Timor Timur (merdeka pada 2002) dan Mindanao. Pulau jauh dari ibu negara (Corsica, Greenland) sering mempunyai identiti sendiri.</p>
      <p><b>Pemisahan etnik.</b> Bangsa yang tertumpu di satu wilayah, dengan bahasa atau agamanya sendiri, mungkin mencari autonomi atau kemerdekaan: Scotland, Catalonia, Tanah Basque, Flanders, Kosovo, Quebec di Kanada (referendum kalah pada 1980 dan, tipis, 1995).</p>
      <p><b>Keganasan</b>, keganasan terhadap orang awam untuk memaksa perubahan politik, telah digunakan oleh sesetengah gerakan pemisah: IRA dalam Troubles Ireland Utara, ETA di Tanah Basque, FLNC di Corsica, pemisah Chechnya di Rusia. Ia boleh memenangi konsesi atau mengeraskan negara terhadap mereka.</p>
      <p><b>Masalah ekonomi dan sosial.</b> Pembangunan tidak seimbang menyemarakkan kebencian dua hala: wilayah lebih kaya membantah mensubsidi yang lebih miskin (Catalonia, Flanders, utara Itali), dan wilayah lebih miskin atau terabai memprotes eksploitasi atau pengecualian (hujah Scotland tentang minyak Laut Utara).</p>
      <p><b>Irredentisme</b> ialah tuntutan sesebuah negara ke atas wilayah jiran tempat tinggalnya orang dari bangsanya: pengilhakan Crimea daripada Ukraine oleh Rusia pada 2014, dituntut untuk penutur bahasa Rusianya; rampasan Sudetenland oleh Jerman Nazi (1938); perang Somalia dengan Ethiopia mengenai Ogaden (1977–1978).</p>
      <table class="data">
        <tr><th>wilayah</th><th>faktor</th><th></th></tr>
        ${M.DEVO.map(r => `<tr><td>${r.name}</td><td>${r.f.map(i => M.FACTORS[i]).join(', ')}</td><td>${r.what}</td></tr>`).join('')}
      </table>
      <p>Parlimen Scotland (${M.SCOT.parl}) menunjukkan devolusi yang bertujuan memuaskan sesuatu wilayah; referendumnya pada ${M.SCOT.y} (${M.SCOT.yes}% ya, ${M.SCOT.no}% tidak) menunjukkan tekanan itu berterusan.</p>
      <p>Rajah: ${red('red')} wilayah, yang dinamakan dinaikkan; di hadapan, matriks faktor, blok merah di mana satu faktor terpakai.</p>
`,
    cam: { target: [ST.devo, 0, -0.8], az: 0, el: 60, dist: 70 }, lit: 'matrix', look: {}, scene: 'devo',
    fig: "Wilayah menjauhkan diri",
  },
  {
    kicker: '4.9', title: "Cabaran kepada kedaulatan", sub: "perpecahan, badan supranasional dan iklim yang berubah",
    body: `
      <p class="lede">Kedaulatan negara dicabar dari bawah, oleh devolusi dan perpecahan; dari atas, oleh organisasi supranasional yang kepadanya negara melepaskan sebahagian kuasa; dan merentas sempadan, oleh masalah yang tidak dapat diselesaikan satu negara sahaja, seperti perubahan iklim.</p>
      <p><b>Devolusi dan perpecahan.</b> Kesatuan Soviet dibubarkan pada ${M.USSR.end} menjadi ${M.USSR.republics} negara merdeka, mengikut garis republiknya. Yugoslavia berpecah dari ${M.YUGO.from} menjadi ${M.YUGO.states} negara (Slovenia, Croatia, Bosnia dan Herzegovina, Serbia, Montenegro, Macedonia Utara dan Kosovo), melalui perang yang membawa “pembersihan etnik” dan pembunuhan beramai-ramai di Srebrenica (1995). Czechoslovakia berpecah secara aman pada 1993. Selatan Sudan, beragama Afrika dan sebahagian besarnya Kristian atau animis, berperang dengan utara Arab dan Muslim selama beberapa dekad; dalam referendumnya pada ${M.SSUDAN.vote}, ${M.SSUDAN.yes}% mengundi untuk berpisah, dan Sudan Selatan menjadi anggota PBB terbaharu.</p>
      <p><b>Organisasi supranasional</b> ialah persatuan tiga atau lebih negara yang melepaskan sebahagian kedaulatan untuk matlamat bersama: perdagangan, pertahanan, alam sekitar.</p>
      <table class="data">
        <tr><th>organisasi</th><th>ditubuhkan</th><th>anggota</th></tr>
        ${M.SUPRA.map(o => `<tr><td>${o.name}</td><td>${o.y}</td><td>${o.n}${o.note ? ` (${o.note})` : ''}</td></tr>`).join('')}
      </table>
      <p><b>Kesatuan Eropah</b> melangkah paling jauh: pasaran tunggal dengan pergerakan bebas barangan, modal, perkhidmatan dan manusia; mata wang bersama, euro, di kebanyakan anggota; undang-undang yang mengatasi undang-undang negara. Ia berkembang daripada enam anggota pada 1958 kepada ${M.euCount(2019)} sebelum United Kingdom keluar pada ${M.LEFT['United Kingdom']}, selepas referendum 2016 yang berkisar terutamanya pada kedaulatan. NATO ialah pakatan ketenteraan yang anggotanya berikrar bahawa serangan ke atas satu ialah serangan ke atas semua; Kesatuan Afrika dan ASEAN menyelaraskan politik dan perdagangan; Majlis Artik menghimpunkan lapan negara Artik.</p>
      <table class="data">
        <tr><th>menyertai EEC atau EU</th><th></th></tr>
        ${Object.keys(M.EU).map(y => `<tr><td>${y}</td><td>${euIn(y)}</td></tr>`).join('')}
      </table>
      <p><b>Perubahan iklim.</b> Kenaikan paras laut mengancam wilayah negara pulau rendah (Tuvalu, Kiribati, Maldives), menimbulkan persoalan sama ada sesebuah negara boleh bertahan selepas kehilangan tanahnya; pada 2023 Australia bersetuju menawarkan hak berpindah ke sana kepada rakyat Tuvalu. Pencairan ais Artik membuka laluan perkapalan baharu dan sumber dasar laut, dan negara Artik menekan tuntutan bersaing ke atas pentas benua.</p>
      <p>Rajah: ${red('red')} setiap negeri dari tahun ia menyertai EEC atau EU (Jerman Timur dengan penyatuan pada ${M.EAST_JOIN}, United Kingdom hilang selepas ${M.LEFT['United Kingdom']}); ${blue('blue')}, berdiri di atasnya, negara yang lahir daripada perpecahan Soviet, Yugoslavia dan Czechoslovakia; bilangan pada kertas graf.</p>
`,
    cam: { target: [ST.sover, 1.0, 0.6], az: 0, el: 56, dist: 66 }, lit: 'eu', look: {}, scene: 'sover',
    fig: "Eropah, 1950–2026",
  },
  {
    kicker: '4.10', title: "Kesan daya emparan dan daya memusat", sub: "apa yang memecahkan negara, dan apa yang mengikatnya",
    body: `
      <p class="lede"><b>Daya emparan</b> memecahkan sesebuah negara dan boleh membawa kepada kegagalannya; <b>daya memusat</b> menyatukannya. Sama ada sesebuah negara bersatu bergantung pada imbangan antara keduanya, yang boleh berubah.</p>
      <p><b>Daya emparan</b>: <b>nasionalisme etnik</b>, kesetiaan sesuatu bangsa kepada dirinya mengatasi negara; <b>pembangunan tidak seimbang</b>, apabila satu wilayah makmur dan yang lain terabai; <b>bangsa tanpa negara</b> dan gerakan pemisah; perpecahan agama; kerajaan yang lemah atau korup. Apabila ia menang, sesebuah negara mungkin berpecah atau menjadi <b>negara gagal</b>, yang tidak lagi dapat menyediakan keselamatan atau perkhidmatan asas atau mengawal wilayahnya: Somalia selepas 1991, tanpa kerajaan pusat yang berkesan selama dua dekad; Yaman dan Sudan Selatan, dikoyak perang saudara; Afghanistan pada sesetengah masa. Negara gagal boleh menjadi tempat perlindungan kumpulan bersenjata dan menghantar pelarian merentas sempadan.</p>
      <p><b>Daya memusat</b>: <b>nasionalisme</b> dalam erti identiti sivik bersama, dibina dengan bendera, lagu kebangsaan, cuti umum dan kisah negara; <b>institusi bersama</b>, sekolah awam yang mengajar satu bahasa dan sejarah, mahkamah, tentera; <b>infrastruktur bersama</b>, jalan raya, kereta api dan komunikasi yang mengikat wilayah antara satu sama lain dan dengan ibu negara (Sistem Lebuh Raya Antara Negeri AS, dibenarkan pada ${M.INTERSTATE}; rangkaian kereta api laju China); ancaman luar bersama; dan perkongsian kekayaan dan kuasa yang adil antara wilayah.</p>
      <table class="data">
        <tr><th>emparan (memecahkan)</th><th>memusat (menyatukan)</th></tr>
        <tr><td>nasionalisme etnik, pemisahan</td><td>nasionalisme sivik, identiti bersama</td></tr>
        <tr><td>pembangunan tidak seimbang</td><td>infrastruktur bersama dan integrasi ekonomi</td></tr>
        <tr><td>bangsa tanpa negara dalam negara</td><td>institusi yang merangkumi minoriti (devolusi, persekutuan)</td></tr>
        <tr><td>perpecahan agama atau bahasa</td><td>bahasa bersama atau toleransi terhadap beberapa bahasa</td></tr>
      </table>
      <p><b>Kesan.</b> Negara yang sama boleh menunjukkan kedua-duanya. Switzerland, dengan empat bahasa kebangsaan, bersatu melalui persekutuan, demokrasi langsung dan identiti sivik yang kuat. Belgium, terbahagi antara penutur Belanda dan Perancis, telah mendevolusikan sejauh itu sehingga ia tanpa kerajaan terpilih selama 541 hari pada 2010–2011. Yugoslavia, di mana nasionalisme etnik mengatasi identiti bersama selepas 1980, berpecah dalam perang. Nasionalisme sendiri memotong dua hala: ia menyatukan negara-bangsa dan memecahkan negara berbilang bangsa.</p>
      <p><b>Devolusi</b> sebagai tindak balas boleh melakukan kedua-duanya: autonomi mungkin memuaskan sesuatu wilayah (Scotland, statut autonomi Catalonia) atau menyuburkan tuntutan lebih banyak. Kerjasama supranasional boleh mengikat negara atau, seperti dalam Brexit, mencetuskan tindak balas atas nama kedaulatan.</p>
      <p>Rajah ialah model, bukan data: sebuah negara enam wilayah dengan tiga daya emparan ${red('red')} menarik ke luar dan tiga daya memusat ${blue('blue')} menolak ke dalam, masing-masing naik dan turun; selagi merah mengatasi biru, negara itu retak berpecah.</p>
`,
    cam: { target: [ST.forces, 0, 0.4], az: 0, el: 52, dist: 46 }, lit: 'centrifugal', look: {}, scene: 'forces',
    fig: "Daya emparan dan daya memusat",
  },
];

export const PLATES = {
  states: { text: `Negeri-negeri dunia, masing-masing pada satu daripada empat ketinggian supaya tiada dua jiran sama dan setiap sempadan kelihatan: peta politik. PBB mempunyai ${M.UN.members} anggota.`, facts: () => [["Ahli PBB", `${M.UN.members}`], ['observers', M.UN.observers.join(', ')]] },
  example: { text: "Negara yang dikunjungi bab ini, satu demi satu: negara-bangsa, negara berbilang bangsa, negara terbaharu, persekutuan, negara kesatuan, negara berpecah.", facts: s => { const e = M.coverNow(s.c); return [['state', e.name], ['', e.what]]; } },
  kurds: { text: `Tanah majoriti Kurdi, kira-kira, merentas ${M.KURDS.states.join(', ')}: bangsa sekitar ${M.KURDS.lo}–${M.KURDS.hi} juta tanpa negara.`, facts: () => [['people', `kira-kira ${M.KURDS.lo}–${M.KURDS.hi} juta (anggaran)`], ['states', M.KURDS.states.join(', ')]] },
  krg: { text: `Wilayah Kurdistan di Iraq: autonomi di bawah perlembagaan Iraq ${M.KURDS.krg}, dengan parlimen dan pasukannya sendiri. Referendum kemerdekaannya pada ${M.KURDS.vote} tidak diiktiraf.`, facts: () => [['autonomy', `${M.KURDS.krg} constitution`], ['referendum', `${M.KURDS.vote}: ${M.KURDS.yes}% ya`]] },
  ...Object.fromEntries(M.KINDS.map(k => [k.key, { text: `${k.name}: ${{ nstate: "satu negara, satu bangsa (hampir).", multinational: "satu negara, beberapa bangsa.", multistate: "satu bangsa tersebar di dua atau lebih negara.", stateless: "satu bangsa, merah, yang minoriti dalam setiap beberapa negara dan tidak mempunyai negara sendiri.", autonomous: "sebahagian negara, dinaikkan, dengan pemerintahan sendiri dalam beberapa perkara." }[k.key]}`, facts: () => [['example', k.eg], ["negeri dilukis", `${k.states}`]] }])),
  colonies: { text: "Pemerintahan penjajah di Afrika: wilayah British paling tinggi, Perancis seterusnya, kuasa lain (Jerman, Belgium, Portugal, Itali, Sepanyol) paling rendah. Tanah jajahan Jerman beralih kepada kuasa mandat selepas Perang Dunia I.", facts: s => { const y = M.afYear(s.c); return [['year', Y(y)], ["belum merdeka", `${M.AF_STATES.length - M.afFree(y)}`]]; } },
  free: { text: "Negara Afrika yang merdeka, masing-masing dari hari kemerdekaannya; Ethiopia dan Liberia sepanjang masa (Itali menduduki Ethiopia 1936–1941).", facts: s => { const y = M.afYear(s.c); return [['year', Y(y)], ['independent', `${M.afFree(y)} of ${M.AF_STATES.length}`], [`${M.YEAR_OF_AFRICA}`, `${M.inYear(M.YEAR_OF_AFRICA).length} states`]]; } },
  wsahara: { text: "Sahara Barat: milik Sepanyol hingga 1975, sejak itu kebanyakannya dikuasai Maghribi dan dituntut oleh Barisan Polisario; wilayah tidak berkerajaan sendiri, bukan negara.", facts: () => [["milik Sepanyol hingga", '1975']] },
  shatter: { text: "Timur Tengah sebagai zon retak: berpecah dalaman oleh agama, etnik dan politik, dan diperebutkan oleh kuasa luar.", facts: () => [["negeri ditunjukkan", `${M.SHATTER.length}`]] },
  choke: { text: "Titik sempit: selat dan terusan yang mesti dilalui perdagangan. Sesiapa yang mengawal satu memegang kuasa ke atas perdagangan.", facts: s => { const k = M.chokeNow(s.c); return [['now', k.name], ['', k.what]]; } },
  tankers: { text: "Kapal tangki di tiga laluan melalui titik sempit: Teluk Parsi ke Asia Timur (Hormuz, Melaka), ke Eropah (Hormuz, Bab el-Mandeb, Suez, Gibraltar), dan Pantai Teluk AS melalui Panama.", facts: () => M.ROUTES.map(r => [r.name, `${r.ships} kapal tangki ditunjukkan`]) },
  ...Object.fromEntries(M.BTYPES.map(b => [b.key, { text: `Sempadan ${b.name}, ${b.note}: ${b.eg} (${b.when}).`, facts: () => [['type', b.name], ['example', b.eg], ['drawn', b.when]] }])),
  coast: { text: "Sebuah negara pantai. Zon lautnya diukur dari garis dasar, garis air surut di sepanjang pantainya.", facts: () => [["batu nautika", `${M.NMI} km`]] },
  terr: { text: `Laut wilayah, sehingga ${M.UNCLOS.terr} batu nautika: berdaulat, seperti di darat, dengan lalu lintas tidak merbahaya bagi kapal asing. Zon bersebelahan, sehingga ${M.UNCLOS.contig}: undang-undang kastam, imigresen dan pencemaran.`, facts: s => [['ship', `${Math.round(M.shipAt(s.c))} bt ke luar`], ['zone', M.zoneAt(M.shipAt(s.c))]] },
  eez: { text: `Zon ekonomi eksklusif, sehingga ${M.UNCLOS.eez} batu nautika (UNCLOS, ${M.UNCLOS.signed}): negara pantai seorang sahaja boleh menangkap ikan dan mengambil minyak, gas dan mineral.`, facts: s => [['ship', `${Math.round(M.shipAt(s.c))} bt (${Math.round(M.shipAt(s.c) * M.NMI)} km) ke luar`], ['zone', M.zoneAt(M.shipAt(s.c))]] },
  high: { text: "Laut lepas: di luar setiap ZEE, terbuka kepada semua.", facts: () => [] },
  ship: { text: "Kapal asing belayar keluar dari pantai: apa yang boleh dilakukannya bergantung pada zon yang didudukinya.", facts: s => [['distance', `${Math.round(M.shipAt(s.c))} nmi`], ['zone', M.zoneAt(M.shipAt(s.c))]] },
  ...Object.fromEntries(M.STAGES.map(st => [st.key, { text: `Sempadan ${st.name}: ${st.what}.`, facts: () => [['stage', `${M.STAGES.indexOf(st) + 1} of ${M.STAGES.length}`]] }])),
  voters: { text: `Pengundi satu negeri andaian: ${M.VOTES.red} merah, ${M.VOTES.blue} biru, di ${M.GRID.cols * M.GRID.rows} kawasan mengundi.`, facts: () => [['red', `${M.VOTES.red}`], ['blue', `${M.VOTES.blue}`]] },
  ...Object.fromEntries(M.PLANS.map((P, i) => [P.key, { text: `${P.name[0].toUpperCase() + P.name.slice(1)}: ${P.how}.`, facts: () => [["kerusi merah", `${S[i].red}`], ["kerusi biru", `${S[i].blue}`], ['districts', S[i].districts.map(d => `${d.red}–${d.blue}`).join(' · ')]] }])),
  seats: { text: "Kerusi yang diberi setiap pelan, satu bagi setiap daerah.", facts: s => { const P = M.PLANS[M.planNow(s.c).k], r = M.seats(P); return [['plan', P.name], ['red', `${r.red}`], ['blue', `${r.blue}`]]; } },
  federal: { text: `Persekutuan: ${M.FEDERAL.length} pada peta (dan ${M.FED_SMALL.join(', ')}). Perlembagaan mereka membahagikan kuasa antara kerajaan nasional dan negeri.`, facts: () => [["pada peta", `${M.FEDERAL.length}`]] },
  devolved: { text: "Negara kesatuan yang mendevolusikan kuasa kepada wilayahnya sendiri tanpa menjadi persekutuan.", facts: () => M.DEVOLVED.map(d => [d.country, d.what]) },
  unitary: { text: "Negara kesatuan: kuasa mengalir keluar dari pusat ke wilayah yang hanya memegang apa yang dipinjamkan kepada mereka.", facts: () => [['example', 'France']] },
  federation: { text: "Negara persekutuan: perlembagaan memberi negeri kuasa sendiri, dan kuasa mengalir dua hala.", facts: () => [['example', "Amerika Syarikat, Jerman, India"]] },
  ...Object.fromEntries(M.DEVO.map(r => [r.key, { text: `${r.name}: ${r.what}.`, facts: () => [['factors', r.f.map(i => M.FACTORS[i]).join(', ')]] }])),
  matrix: { text: "Faktor devolusi mana yang terpakai bagi setiap wilayah: blok merah di mana satu faktor terpakai. Kebanyakan wilayah menggabungkan beberapa faktor.", facts: s => { const r = M.DEVO[M.devoNow(s.c).k]; return [['region', r.name], ['factors', r.f.map(i => M.FACTORS[i]).join(', ')]]; } },
  eu: { text: "Kesatuan Eropah (EEC hingga 1993), setiap negeri dari penyertaannya; Jerman Timur dengan penyatuan pada 1990; United Kingdom keluar pada 2020.", facts: s => { const y = M.euYear(s.c); return [['year', Y(y)], ['members', `${M.euCount(y)}`]]; } },
  newstates: { text: "Negara yang lahir daripada perpecahan Kesatuan Soviet (1991), Yugoslavia (dari 1991) dan Czechoslovakia (1993).", facts: s => { const y = M.euYear(s.c); return [['year', Y(y)], ["negara baharu pada peta", `${M.newCount(y)}`]]; } },
  count: { text: "Anggota EEC dan EU mengikut tahun.", facts: s => [['members', `${M.euCount(M.euYear(s.c))}`]] },
  state: { text: "Sebuah negara enam wilayah. Ia bertahan selagi daya memusat (biru) mengatasi daya emparan (merah); kekuatannya sebagai contoh.", facts: s => { const x = M.sums(s.c); return [['centrifugal', x.out.toFixed(1)], ['centripetal', x.inn.toFixed(1)]]; } },
  centrifugal: { text: "Daya emparan memecahkan negara: nasionalisme etnik, pembangunan tidak seimbang, bangsa tanpa negara dan pemisahan.", facts: s => M.FORCES.filter(f => f.pal === 'red').map(f => [f.name, M.pull(f, s.c).toFixed(1)]) },
  centripetal: { text: "Daya memusat menyatukan negara: nasionalisme sebagai identiti bersama, infrastruktur bersama, institusi bersama.", facts: s => M.FORCES.filter(f => f.pal === 'blue').map(f => [f.name, M.pull(f, s.c).toFixed(1)]) },
};
function Y(y) { return `${Math.floor(y)}`; }
