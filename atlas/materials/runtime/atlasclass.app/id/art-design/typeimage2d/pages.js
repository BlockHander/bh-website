// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const neg = v => v < 0 ? `−${-v}` : `${v}`;
const G = k => M.ANAT.find(a => a.key === k);
const LV = k => M.LEVELS.find(l => l.key === k);
const SK = k => M.STAGES.find(s => s.key === k);
const rat = s => { const k = M.strokes(s.ratio, s.stress); return (k.thick / k.thin).toFixed(1); };
const f = j => `f/${M.F_MARK[j]}`, t = k => `${M.T_MARK[k]} s`;
const m1 = x => (x / 1000).toFixed(2);
const DZ = (fl, N) => M.dof(fl, N);
const [w300, h300] = M.printIn(300), [w150, h150] = M.printIn(150);
const loc = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Bab 5", title: "Tipografi dan citra", sub: "bentuk huruf, tata letak, fotografi, citra digital, seni grafis",
    body: `
      <p class="lede">Poster, sampul buku, foto, sablon: sebagian besar desain 2-D tersusun dari dua hal, kata dan gambar, serta keputusan yang menempatkan keduanya bersama pada satu permukaan datar.</p>
      <p>Gambar ini adalah poster yang dibangun pada kisi. Judul (merah) adalah tipografi terbesar dan tertebal, sehingga mata pembaca (biru) mendarat di sana lebih dulu; lalu melompat ke gambar, anak judul, dan teks isi. Setiap perhentian adalah <b>fiksasi</b>, setiap lompatan adalah <b>sakade</b>. Ukuran, ketebalan, dan posisi menentukan urutannya: urutan itu adalah <b>hierarki</b>, salah satu keterampilan 2-D yang disebut rubrik AP.</p>
      <p>Bab ini membahas bahan dan proses di balik karya semacam itu: bagaimana huruf dibangun dan diukur, bagaimana huruf digolongkan, diberi ukuran, jarak, dan perataan, apa yang membuatnya terbedakan dan nyaman dibaca, dan bagaimana huruf bertemu gambar; bagaimana bukaan, kecepatan rana, dan ISO kamera menentukan eksposur, dan apa yang menentukan kedalaman bidang; gambar raster dan vektor, resolusi, layer, dan mask; serta seni grafis dan kolase.</p>
      <p>Deskripsi kursus College Board mencantumkan “graphic design, digital imaging, photography, collage, fabric design, weaving, fashion design, fashion illustration, painting, and printmaking” di antara kemungkinan untuk portofolio 2-D. Untuk setiap gambar yang kamu kirim, kamu juga menyebutkan bahannya (${M.FIELDS.materials} karakter), proses dan alat digitalnya (${M.FIELDS.digital} karakter), jadi mengetahui nama yang tepat dari apa yang kamu kerjakan itu penting.</p>`,
    cam: { target: [ST.poster + 1.4, 8, 0], az: -8, el: 2, dist: 48 }, lit: 'pHead', look: {}, scene: 'poster',
    fig: "Tipografi dan citra pada kisi",
  },
  {
    kicker: '5.1', title: "Anatomi sebuah huruf", sub: "garis dasar, tinggi-x, tinggi huruf kapital, ascender, descender, counter, serif",
    body: `
      <p class="lede">Sebuah typeface digambar pada seperangkat garis pandu horizontal, dan hurufnya berbagi bagian-bagian yang bernama. Desainer memakai nama-nama itu untuk membandingkan typeface, dan kamu dapat memakainya untuk menjelaskan dengan tepat apa yang kamu ubah.</p>
      <ul>
        <li><b>Garis dasar</b> (baseline): garis tempat huruf berdiri.</li>
        <li><b>Tinggi-x</b> (x-height): tinggi huruf kecil tanpa ascender, diukur pada huruf x.</li>
        <li><b>Tinggi huruf kapital</b> (cap height): tinggi huruf kapital berpuncak datar seperti H.</li>
        <li><b>Ascender</b>: bagian b, d, f, h, k, l yang naik di atas tinggi-x, sering sedikit melewati tinggi huruf kapital.</li>
        <li><b>Descender</b>: bagian g, j, p, q, y yang turun di bawah garis dasar.</li>
        <li><b>Counter</b>: ruang yang dilingkupi sebagian atau seluruhnya oleh sebuah huruf, seperti di dalam o, d, dan p.</li>
        <li><b>Serif</b>: goresan penutup pendek di ujung goresan utama. Goresan vertikal utama disebut <b>batang</b> (stem); garis mendatar pada H disebut <b>palang</b> (crossbar); bagian bulat pada d dan p disebut <b>mangkuk</b> (bowl).</li>
      </ul>
      <p>Font mengukur segalanya dalam pecahan <b>em</b>, tinggi badan huruf. Pada typeface rekaan di gambar, dengan ${loc(M.EM)} satuan per em, tinggi huruf kapital adalah ${M.MET.cap}, tinggi-x ${M.MET.xh}, ascender ${M.MET.asc}, dan descender ${neg(M.MET.desc)}. Huruf bulat seperti o sedikit melewati garis dasar dan tinggi-x (di sini sebesar ${M.MET.over} satuan), suatu <b>overshoot</b> yang menjaga agar tidak tampak lebih kecil daripada huruf yang datar.</p>
      <p>Ukuran poin huruf mengukur em, bukan huruf tertentu. Itu sebabnya dua typeface pada ukuran yang sama bisa tampak berbeda ukuran: typeface dengan tinggi-x besar (di sini ${pc(M.XRATIO)} dari tinggi huruf kapital) tampak lebih besar, dan tetap terbaca pada ukuran lebih kecil, daripada yang tinggi-x-nya separuh tinggi huruf kapital.</p>`,
    cam: { target: [ST.anatomy + 0.6, 2.8, 0], az: -4, el: 4, dist: 86 }, lit: 'measure', look: {}, scene: 'anatomy',
    fig: "Huruf pada garis pandunya",
  },
  {
    kicker: '5.1', title: "Kontras goresan dan sumbu tekanan", sub: "tebal dan tipis, serta sumbu huruf bulat",
    body: `
      <p class="lede">Perhatikan huruf o dengan saksama. Pada banyak typeface, sisi-sisinya tebal dan bagian atas serta bawahnya tipis, seakan digambar dengan pena lebar. Seberapa besar goresan berubah adalah <b>kontras</b>-nya; sumbu yang melalui bagian tertipis adalah <b>sumbu tekanan</b> (stress).</p>
      <p>Huruf o dan l pada gambar melewati empat tahap, goresan tebal (biru) dipertahankan sementara goresan tipis (merah) berubah:</p>
      ${tbl(['stage', "tebal : tipis", 'stress', 'example'], M.STAGES.map(s => [s.name, `sekitar ${rat(s)} : 1`, s.stress ? `${s.stress}° dari tegak` : 'upright', s.eg]))}
      <ul>
        <li><b>Monoline</b>: goresan dengan satu ketebalan, tanpa kontras. Kebanyakan sans serif mendekati ini.</li>
        <li>Typeface <b>old style</b>, yang berpola pada huruf pena Renaisans, punya kontras sedang dan sumbu tekanan yang <b>miring</b>, condong ke kiri, sudut yang ditinggalkan pena lebar yang dipegang miring.</li>
        <li>Typeface <b>transitional</b> abad ke-18 menaikkan kontras dan menegakkan sumbu tekanan hampir tegak lurus.</li>
        <li>Typeface <b>modern</b> atau Didone, sekitar 1800, mencapai ekstrem: goresan tipis serambut, goresan tebal yang berat, sumbu tekanan vertikal, serif tipis dan datar.</li>
      </ul>
      <p>Kontras memengaruhi pemakaian. Typeface berkontras tinggi berkilau pada ukuran besar, tetapi goresan serambutnya menipis dan terputus pada ukuran kecil atau di layar; typeface berkontras rendah bertahan pada ukuran kecil dan dari jarak jauh. Serif mengikuti goresan tipis: sehalus goresan itu pada Didone, tidak ada pada sans.</p>`,
    cam: { target: [ST.contrast - 0.2, 5.2, 0], az: -6, el: 4, dist: 40 }, lit: 'stress', look: {}, scene: 'contrast',
    fig: "Tebal, tipis, dan sumbu tekanan",
  },
  {
    kicker: '5.2', title: "Menggolongkan tipografi", sub: "serif, sans serif, slab serif, script, display; keluarga dan ketebalan",
    body: `
      <p class="lede">Typeface terbagi menjadi beberapa golongan besar menurut bentuk goresannya. Menyebut golongannya memberi tahu pembaca, klien, atau pembaca AP bagaimana “suara” tipografi itu sebelum ada yang membaca sepatah kata pun.</p>
      ${tbl(['class', "ciri khasnya", "contohnya", "sering dipakai untuk"], M.CLASSES.map(c => [c.name, c.text, c.eg, c.use]))}
      <p>Gambar menampilkan satu huruf n kecil pada tiap golongan. Perhatikan betapa banyak perbedaan terletak di beberapa tempat saja: ujung goresan (serif berbraket, slab, tidak ada), kontras antara batang dan lengkungan, dan sudut serta sambungan pada script.</p>
      <p><b>Typeface</b> adalah desainnya; <b>keluarga</b> (family) menghimpun versinya: ketebalan seperti ${M.WEIGHTS.map(([n, w]) => `${n.toLowerCase()} (${w})`).join(', ')}, lebar (condensed, extended), dan italic. Bekerja dalam satu keluarga, atau memasangkan dua yang jelas berkontras (serif untuk teks dan sans untuk judul, misalnya), memberi tata letak <b>kesatuan</b> dengan <b>variasi</b> yang cukup. Dua typeface yang hampir mirip tampak seperti kesalahan, bukan pilihan.</p>
      <p><b>Font</b>, tepatnya, adalah satu gaya dari sebuah typeface (Garamond Bold Italic); kini kedua kata itu sering dipakai bergantian.</p>`,
    cam: { target: [ST.classes, 3.4, 0], az: -3, el: 6, dist: 78 }, lit: 'pick', look: {}, scene: 'classes',
    fig: "Satu n dalam lima golongan",
  },
  {
    kicker: '5.3', title: "Ukuran, ketebalan, dan hierarki", sub: "poin dan pica; tingkatan yang dapat dilihat pembaca",
    body: `
      <p class="lede">Pembaca menyerap halaman dalam suatu urutan, dan desainer yang menentukannya. Alat terkuatnya adalah ukuran dan ketebalan: besar dan tebal dibaca lebih dulu, kecil dan tipis terakhir.</p>
      <p>Tipografi diukur dalam <b>poin</b>: ${M.PT_IN} per inci, ${M.PT_PICA} per <b>pica</b> (jadi 6 pica membentuk satu inci). Teks isi cetak biasanya 9 sampai 12 poin; judul bisa berapa pun yang lebih besar.</p>
      <p>Halaman pada gambar dimulai dengan semua tingkat sama: ${M.FLAT.pt} pt, ketebalan regular. Tidak ada yang memberi tahu pembaca harus mulai dari mana. Lalu tingkat-tingkat itu memisah:</p>
      ${tbl(['level', 'size', 'weight'], M.LEVELS.map(l => [l.name, `${l.pt} pt`, `${l.wt}${l.wt === 700 ? ' (bold)' : ' (regular)'}`]))}
      <p>Judul berukuran ${LV('head').pt / LV('body').pt} kali teks isi, anak judul ${LV('sub').pt / LV('body').pt} kali: langkah yang cukup besar untuk terlihat berbeda dengan sengaja. Langkah yang terlalu dekat (12 dan 13 pt) terbaca sebagai kesalahan. Ukuran, ketebalan, warna, posisi, dan ruang di sekitar suatu elemen semuanya menambah peringkatnya, dan bisa saling berlawanan: kata merah kecil pada halaman abu-abu bisa mengungguli kata abu-abu yang besar.</p>
      <p><b>Hierarki</b> adalah salah satu keterampilan 2-D pada rubrik AP, dan tidak hanya untuk teks. Setiap komposisi punya urutan melihat; pada desain dengan tipografi, tingkatan huruf adalah tempat membangunnya dengan paling sengaja.</p>`,
    cam: { target: [ST.hier, 6.2, 0], az: -6, el: 2, dist: 44 }, lit: 'head', look: {}, scene: 'hier',
    fig: "Dari datar menjadi tiga tingkat",
  },
  {
    kicker: '5.4', title: "Kerning, tracking, dan leading", sub: "jarak antarhuruf, di sepanjang kata, antarbaris",
    body: `
      <p class="lede">Tipografi sama dengan ruang di sekitar huruf seperti halnya hurufnya. Tiga pengaturan menentukannya, dan masing-masing menjawab masalah yang berbeda.</p>
      <ul>
        <li><b>Kerning</b> menyesuaikan jarak antara satu pasang huruf tertentu. Beberapa pasangan, seperti ${M.KERN.pair}, To, dan LT, menyisakan lubang pada jarak bawaan karena bentuknya. Pada gambar, V bergerak ${neg(M.KERN.kern)} satuan (per seribu em) ke dalam ruang A, badannya bertumpang tindih dengan badan A.</li>
        <li><b>Tracking</b> (jarak antarhuruf) menambah atau mengurangi jarak yang sama di antara setiap huruf dalam satu rangkaian teks. Gambar mengatur tracking kata ${M.TRACK.word} dari ${neg(M.TRACK.lo)} sampai +${M.TRACK.hi}. Huruf display besar sering tampak lebih baik dengan tracking yang sedikit rapat; huruf kapital kecil dan baris huruf kapital semua biasanya butuh tracking positif.</li>
        <li><b>Leading</b> (dibaca “leding”) adalah jarak dari satu garis dasar ke garis dasar berikutnya, dinamai dari lempengan timbal yang disisipkan di antara baris huruf logam. Penulisannya ukuran/leading: ${M.LEAD.size}/${M.LEAD.steps[1]} berarti huruf ${M.LEAD.size} poin dengan ${M.LEAD.steps[1]} poin dari garis dasar ke garis dasar. Banyak program tata letak memakai bawaan ${pc(M.LEAD.auto)} dari ukuran. ${M.LEAD.size}/${M.LEAD.steps[0]} diatur padat; ${M.LEAD.size}/${M.LEAD.steps[2]} renggang.</li>
      </ul>
      <p>Leading yang terlalu kecil menyesakkan baris dan membuat ascender dan descender bertabrakan; terlalu besar dan baris-baris melayang terpisah menjadi garis-garis. Baris yang lebih panjang butuh leading lebih besar agar mata dapat menemukan awal baris berikutnya.</p>
      <p>Setiap hal ini adalah pilihan tentang <b>ruang</b> dan <b>irama</b>. Dalam tanggapan tertulis, “I tightened the tracking of the title so it reads as one shape” menggambarkan proses; “I changed the font” tidak.</p>`,
    cam: { target: [ST.spacing + 0.6, 3.4, 0], az: -4, el: 4, dist: 80 }, lit: 'kernAmt', look: {}, scene: 'spacing',
    fig: "Kerning, tracking, leading",
  },
  {
    kicker: '5.5', title: "Perataan dan kisi tata letak", sub: "margin, kolom, dan talang; rata kiri, rata tengah, rata kiri-kanan",
    body: `
      <p class="lede">Kisi (grid) adalah seperangkat garis tak terlihat yang menjadi pegangan setiap elemen pada halaman. Itulah sebabnya majalah yang dirancang baik terasa tertib meskipun tidak ada dua halaman yang sama.</p>
      <p>Halaman pada gambar berukuran US letter, ${M.PAGE.w} × ${M.PAGE.h} poin, dengan margin ${M.PAGE.margin} poin dan ${M.PAGE.cols} kolom yang dipisahkan <b>talang</b> (gutter) ${M.PAGE.gutter} poin. Lebar tiap kolom adalah (${M.PAGE.w} − 2 × ${M.PAGE.margin} − ${M.PAGE.cols - 1} × ${M.PAGE.gutter}) ÷ ${M.PAGE.cols} = ${M.COL} poin. Sebuah elemen dapat merentang sejumlah kolom bulat: gambar merentang empat (${M.span(4)} poin dengan talang di dalamnya), blok teks dua atau tiga.</p>
      <p>Karena semuanya berbagi tepi yang sama, bagian-bagian saling berhubungan walaupun berjauhan: kisi memberi <b>kesatuan</b> lewat <b>pengulangan</b> dan <b>hubungan</b>, dan menyisakan ruang untuk <b>variasi</b> dalam banyaknya kolom yang dipakai tiap elemen. Melanggar kisi sekali, dengan sengaja, adalah cara menciptakan <b>penekanan</b>.</p>
      <p>Di dalam tiap blok, teks diratakan dengan salah satu dari empat cara, ditunjukkan bergiliran:</p>
      ${tbl(['alignment', "fungsinya"], M.ALIGN.map(a => [a.name, a.text]))}`,
    cam: { target: [ST.grid, 8.4, 0], az: -5, el: 2, dist: 54 }, lit: 'gText', look: {}, scene: 'grid',
    fig: "Enam kolom, empat perataan",
  },
  {
    kicker: '5.6', title: "Keterbedaan dan keterbacaan", sub: "membedakan huruf; membaca teks dengan mudah",
    body: `
      <p class="lede">Kedua kata ini sering dipakai sebagai satu, tetapi menamai hal yang berbeda, dan ditentukan di tempat yang berbeda.</p>
      <ul>
        <li><b>Keterbedaan</b> (legibility) adalah seberapa mudah satu karakter dibedakan dari yang lain. Ini bergantung pada desain typeface: tinggi-x yang lapang, counter yang terbuka, bentuk yang berbeda untuk huruf yang mirip seperti I kapital, l kecil, dan angka 1, atau rn dan m. Huruf display bisa mencolok namun sulit dibedakan.</li>
        <li><b>Keterbacaan</b> (readability) adalah seberapa mudah seluruh teks dibaca, baris demi baris. Ini bergantung pada cara huruf diatur: ukuran, panjang baris, leading, perataan, dan kontras nilai antara huruf dan latarnya.</li>
      </ul>
      <p>Gambar mengalirkan ulang satu paragraf rekaan sebanyak ${M.WORDS.length} kata saat panjang baris, atau <b>measure</b>, bergeser dari ${M.MEASURE.min} sampai ${M.MEASURE.max} karakter. Pada ${M.MEASURE.min} paragraf terpecah menjadi ${M.flow(M.MEASURE.min).length} baris pendek dan mata terus melompat; pada ${M.MEASURE.max} menjadi ${M.flow(M.MEASURE.max).length} baris panjang, dan mata kehilangan tempat saat kembali. <i>The Elements of Typographic Style</i> (1992) karya Robert Bringhurst menyebut ${M.MEASURE.lo} sampai ${M.MEASURE.hi} karakter nyaman untuk satu kolom (biru), dan ${M.MEASURE.ideal} ideal.</p>
      <p>Kontras nilai sama pentingnya: huruf gelap pada latar terang paling mudah dibaca; huruf terang pada latar gelap (<b>dibalik</b>) perlu sedikit lebih besar atau lebih tebal; huruf di atas foto yang ramai kehilangan hubungan <b>figur/latar</b>-nya dan bisa tak terbaca. Typeface yang jelas terbedakan tetapi diatur buruk bisa tak terbaca, dan yang kurang jelas tetapi diatur dengan baik bisa dibaca dengan mudah.</p>`,
    cam: { target: [ST.read - 0.2, 4.4, 0], az: -5, el: 2, dist: 50 }, lit: 'mMark', look: {}, scene: 'read',
    fig: "Satu paragraf, banyak panjang baris",
  },
  {
    kicker: '5.7', title: "Teks dan gambar bersama", sub: "keterangan, tindihan, pembungkus teks, tipografi sebagai gambar; penjajaran",
    body: `
      <p class="lede">Ketika kata dan gambar berbagi satu permukaan, masing-masing mengubah makna yang lain. Desainer memutuskan mana yang memimpin, bagaimana keduanya bersentuhan, dan apakah keduanya sepakat.</p>
      ${tbl(['relationship', "apa yang terjadi"], M.MODES.map(m => [m.name, m.text]))}
      <p>Gambar memindahkan satu judul, keterangan, blok teks, dan foto rekaan melalui keempatnya. Pada tindihan, huruf berada di atas bukit yang gelap; <b>scrim</b>, pita gelap tembus pandang di belakangnya, menjaga kontras nilainya. Pada pembungkus teks, baris memendek di samping gambar, sehingga teks dan gambar membentuk satu bentuk. Pada yang terakhir, dua huruf memenuhi poster dan foto mengecil hingga muat di counter huruf o: tipografi telah menjadi gambar.</p>
      <p>Kata-kata juga dapat <b>menambatkan</b> (anchor) gambar, mempersempit apa yang bisa dimaknainya (istilah semiolog Roland Barthes dalam “Rhetoric of the Image,” 1964): foto jalan kosong bermakna satu hal dengan keterangan “Minggu pagi” dan hal lain dengan keterangan “Jam malam.” Letakkan kata melawan gambar yang membantahnya, dan maknanya lahir dari benturan itu: itulah <b>penjajaran</b>, keterampilan 2-D pada rubrik AP.</p>
      <p>Jika gambar atau katanya bukan milikmu, aturan integritas artistik kursus berlaku: setiap foto, gambar, atau karya yang sudah ada harus dikutip dan diubah secara nyata melalui praktik, eksperimen, dan revisimu sendiri.</p>`,
    cam: { target: [ST.textimg, 7.6, 0], az: -6, el: 2, dist: 50 }, lit: 'tHead', look: {}, scene: 'textimg',
    fig: "Empat cara kata bertemu gambar",
  },
  {
    kicker: '5.8', title: "Eksposur: bukaan, kecepatan rana, ISO", sub: "bilangan f dan stop; eksposur yang setara",
    body: `
      <p class="lede">Foto adalah cahaya yang direkam pada permukaan datar. Banyaknya cahaya yang dikumpulkan sensor (atau film) adalah <b>eksposur</b>, dan tiga pengaturan mengendalikannya.</p>
      <ul>
        <li><b>Bukaan</b> (aperture): lubang pada lensa. <b>Bilangan f</b>-nya, <i>N</i>, adalah panjang fokus dibagi diameter lubang: lensa 50 mm pada f/2 punya lubang 25 mm. Bilangan f yang lebih besar berarti lubang yang lebih kecil. Cahaya yang masuk sebanding dengan luas lubang, jadi dengan 1/<i>N</i>².</li>
        <li><b>Kecepatan rana</b> (shutter speed): berapa lama rana terbuka, dalam detik. Kecepatan tinggi membekukan gerakan; kecepatan rendah merekamnya sebagai keburaman, cara menunjukkan <b>waktu</b> dalam gambar diam.</li>
        <li><b>ISO</b>: seberapa kuat sinyal sensor diperkuat. Menggandakan ISO menggandakan kecerahan untuk cahaya yang sama, dan menambah <b>noise</b>, bintik berbutir.</li>
      </ul>
      <p>Satu <b>stop</b> adalah penggandaan atau pengurangan separuh cahaya. Bilangan f stop penuh naik dengan faktor √2 karena itu mengurangi separuh luas: ${[3, 4, 5, 6, 7, 8].map(f).join(', ')}. Kecepatan rana stop penuh dibagi dua: ${[9, 8, 7, 6, 5].map(t).join(', ')} (angka yang ditandai dibulatkan: ${M.T_MARK[7]} mewakili 1/128).</p>
      <p>Tutup bukaan satu stop dan buka rana satu stop lebih lama, maka cahayanya sama. Gambar melangkah melalui eksposur yang setara, cahaya digambar sebagai balok merah dengan tinggi berupa luas bukaan, panjangnya waktu, kedalamannya ISO, sehingga volumenya tidak pernah berubah:</p>
      ${tbl(['aperture', 'shutter', 'ISO'], M.EXPSEQ.map(([j, k, iso]) => [f(j), t(k), iso]))}
      <p>Masing-masing bernilai eksposur (EV) ${M.EV(...M.EQUIV[0].slice(0, 2))} pada ISO 100 (EV = log₂(<i>N</i>²/<i>t</i>); ${f(6)} pada ${t(7)} memberi ${M.evOf(8, 1 / 125).toFixed(2)} dari angka yang ditandai). Mana yang dipilih bergantung pada apa lagi yang kamu inginkan: rana cepat untuk membekukan penari, bukaan kecil untuk kedalaman, ISO rendah untuk gambar yang bersih. Aturan “sunny 16”: di bawah matahari terang, f/16 pada kecepatan rana 1/ISO.</p>`,
    cam: { target: [ST.exposure + 0.4, 4.0, 0], az: -16, el: 12, dist: 70 }, lit: 'prism', look: {}, scene: 'exposure',
    fig: "Eksposur yang sama",
  },
  {
    kicker: '5.8', title: "Kedalaman bidang dan panjang fokus", sub: "apa yang tajam, dan selebar apa lensa melihat",
    body: `
      <p class="lede">Lensa memfokus dengan tajam pada satu jarak. Titik yang lebih dekat atau lebih jauh menyebar menjadi lingkaran buram kecil pada sensor; selama masih cukup kecil, titik itu tetap tampak tajam. Rentang jarak yang tampak tajam adalah <b>kedalaman bidang</b> (depth of field).</p>
      <p>Tiga hal menentukannya: bukaan (bilangan f yang lebih besar memberi kedalaman lebih besar), panjang fokus (lensa yang lebih panjang memberi lebih sedikit), dan jarak fokus (lebih dekat memberi lebih sedikit). Gambar memfokus pada subjek (merah) di ${M.LENS.s / 1000} m, dengan tiang pada ${M.POSTS.map(p => p / 1000).join(', ')} m, dan menggambar lingkaran buram tiap tiang di atasnya. Dengan sensor full-frame dan batas “tajam” ${M.LENS.c} mm:</p>
      ${tbl(['lens', "tajam dari", 'to'], M.DOFSEQ.filter((x, i, a) => a.findIndex(y => y[0] === x[0] && y[1] === x[1]) === i).map(([fl, N]) => { const z = DZ(fl, N); return [`${fl} mm pada f/${N}`, `${m1(z.near)} m`, z.far === Infinity ? 'infinity' : `${m1(z.far)} m`]; }))}
      <p>Kedalaman bidang yang dangkal mengisolasi subjek dari latar yang lembut: cara menciptakan <b>penekanan</b> dan hubungan <b>figur/latar</b> yang jelas. Kedalaman bidang yang dalam menjaga seluruh adegan tetap terbaca, dekat maupun jauh.</p>
      <p><b>Panjang fokus</b> juga menentukan <b>sudut pandang</b>. Pada bingkai selebar 36 mm, lensa sudut lebar 24 mm melihat ${M.aov(24).toFixed(1)}°, lensa “normal” 50 mm ${M.aov(50).toFixed(1)}°, dan telefoto 200 mm ${M.aov(200).toFixed(1)}°. Lensa panjang tampak meratakan jarak, menumpuk yang dekat dan jauh; lensa lebar melebih-lebihkannya, dan sangat dekat, mendistorsi wajah.</p>`,
    cam: { target: [ST.dof + 1.4, 2.8, 0], az: -12, el: 22, dist: 66 }, lit: 'zone', look: {}, scene: 'dof',
    fig: "Kedalaman bidang",
  },
  {
    kicker: '5.9', title: "Gambar raster dan vektor", sub: "piksel lawan jalur; apa yang terjadi saat diperbesar",
    body: `
      <p class="lede">Gambar digital disimpan dengan salah satu dari dua cara, dan perbedaannya menentukan apa yang bisa kamu lakukan dengannya.</p>
      <ul>
        <li>Gambar <b>raster</b> (bitmap) adalah kisi <b>piksel</b>, masing-masing berisi satu warna. Foto, hasil pindai, dan lukisan digital adalah raster: JPEG, PNG, TIFF, dan layer pada berkas Photoshop. Cakram pada gambar berukuran ${M.PX.n} × ${M.PX.n} = ${M.PX.n ** 2} piksel.</li>
        <li>Gambar <b>vektor</b> disimpan sebagai geometri: <b>titik jangkar</b> (anchor point) yang dihubungkan garis lurus atau lengkung, tiap lengkung dibentuk oleh <b>pegangan</b> (handle), lalu diisi atau digores dengan warna. Logo, ikon, ilustrasi, dan huruf itu sendiri (huruf font adalah kontur) adalah vektor: SVG, berkas Illustrator, dan font.</li>
      </ul>
      <p>Perbesar keduanya sampai ${pc(M.ZOOM)}. Gambar raster tidak punya piksel lebih banyak dari sebelumnya, jadi tiap piksel membesar dan tepinya menjadi bergerigi. Lingkaran vektor digambar ulang dari keempat jangkarnya pada ukuran baru, setajam semula. (Empat lengkung kubik membentuk lingkaran yang hampir sempurna ketika panjang tiap pegangan kira-kira ${M.BEZ_K.toFixed(3)} dari jari-jari.)</p>
      <p>Jadi karya yang akan dicetak dalam banyak ukuran, logo atau lettering, paling baik digambar sebagai vektor; nada kontinu, tekstur, dan detail fotografis membutuhkan raster. Banyak karya menggabungkan keduanya: huruf vektor di atas foto raster.</p>`,
    cam: { target: [ST.raster, 4.0, 0], az: -4, el: 4, dist: 64 }, lit: 'vectorG', look: {}, scene: 'raster',
    fig: "Raster dan vektor, diperbesar",
  },
  {
    kicker: '5.9', title: "Resolusi", sub: "piksel, piksel per inci, dan ukuran cetak",
    body: `
      <p class="lede">Gambar raster punya jumlah piksel yang tetap. Seberapa besar ia tercetak bergantung pada seberapa rapat kamu memadatkannya.</p>
      <p><b>Dimensi piksel</b> adalah lebar dan tinggi gambar dalam piksel: berkas pada gambar berukuran ${loc(M.IMG.w)} × ${loc(M.IMG.h)}, ${M.MP} megapiksel. <b>Resolusi</b> untuk mencetak adalah <b>piksel per inci (ppi)</b>, dan</p>
      <p style="text-align:center">ukuran cetak = piksel ÷ ppi.</p>
      ${tbl(['ppi', "ukuran cetak (inci)"], M.PPI.map(p => [p, M.printIn(p).join(' × ')]))}
      <p>Berkas yang sama menghasilkan cetakan ${w300} × ${h300} inci pada 300 ppi, standar umum untuk cetakan yang dilihat dari dekat, atau ${w150} × ${h150} inci pada 150 ppi, tiap piksel dua kali lebih lebar. Kurangi ppi separuhnya dan tiap sisi menjadi dua kali, dan luasnya bertambah empat kali. Kisi pada gambar menandai blok berukuran ${M.CELL} × ${M.CELL} piksel; perhatikan satu blok (merah) membesar.</p>
      <p>Mengubah ppi saja mengubah ukuran cetak tanpa mengubah satu piksel pun. <b>Resampling</b> (upsampling) menciptakan piksel baru dari tetangganya; itu tidak menambah detail, jadi gambar kecil yang diperbesar dengan cara itu tampak lembek. Mulailah dengan piksel yang cukup: foto karyamu dengan kualitas setinggi yang kamu bisa. Deskripsi kursus memperingatkan bahwa gambar “out of focus, lacking in contrast and detail, distorted, too light or dark” tidak mendukung keberhasilan, dan menyarankan menyelesaikan penyuntingan “in the high-resolution file” lalu menyimpan salinan yang memenuhi spesifikasi pengiriman.</p>
      <p>(<b>dpi</b>, titik per inci (dots per inch), tepatnya menggambarkan titik tinta printer, tetapi sering dipakai untuk berarti ppi.)</p>`,
    cam: { target: [ST.res - 0.4, 6.0, 0], az: -5, el: 4, dist: 56 }, lit: 'pxgrid', look: {}, scene: 'res',
    fig: "Satu berkas, empat ukuran cetak",
  },
  {
    kicker: '5.9', title: "Layer dan mask", sub: "urutan tumpukan, opasitas, transparansi; menyembunyikan tanpa menghapus",
    body: `
      <p class="lede">Program pencitraan digital membangun gambar sebagai tumpukan <b>layer</b>, seperti lembar film bening. Yang lebih tinggi menutupi yang lebih rendah, kecuali di tempat yang transparan.</p>
      <p>Gambar menarik terpisah citra tiga layer: latar belakang di bawah, layer foto, dan layer teks di atas. Tiap layer punya <b>opasitas</b>, dari 100% (pekat) sampai 0% (tak terlihat), dan area kosongnya <b>transparan</b>, sehingga layer di bawahnya tampak. <b>Layer</b>, <b>opasitas</b>, dan <b>transparansi</b> semuanya adalah keterampilan 2-D pada rubrik AP.</p>
      <p><b>Layer mask</b> adalah gambar skala abu-abu yang dipasangkan dengan sebuah layer: <b>putih menampakkan</b>-nya, <b>hitam menyembunyikan</b>-nya, dan abu-abu menampakkannya sebagian (abu-abu 50% menampakkannya setengah kekuatan). Pada gambar, tepi mask bergeser melintas dan foto menghilang di tempat mask menjadi hitam, lalu kembali. Tepinya <b>dilembutkan</b> (feathered), gradasi lembut, bukan potongan.</p>
      <p>Masking bersifat <b>non-destruktif</b>: piksel yang tersembunyi masih ada, jadi kamu dapat mengecat ulang mask dan memunculkannya kembali. Menghapus membuangnya. Bekerja dengan cara ini memudahkan revisi: simpan versi, coba gagasan pada layer tersendiri, lalu bandingkan.</p>
      <p>Untuk setiap gambar dalam portofolio ada kolom Digital Tools (${M.FIELDS.digital} karakter): “Photoshop: layer masks to blend two scans; curves adjustment” memberi tahu pembaca lebih banyak daripada “edited digitally.” Deskripsi kursus juga menyatakan bahwa memakai alat AI generatif untuk karya akhir yang dikirim dapat membuat skor dibatalkan.</p>`,
    cam: { target: [ST.layers + 1.2, 4.2, 0], az: -34, el: 14, dist: 42 }, lit: 'maskL', look: {}, scene: 'layers',
    fig: "Tumpukan layer dan sebuah mask",
  },
  {
    kicker: '5.10', title: "Seni grafis, kolase, dan media campuran", sub: "cetak tinggi, intaglio, sablon; kertas potong yang direkatkan",
    body: `
      <p class="lede">Seni grafis membuat gambar pada <b>matriks</b> (balok, pelat, atau kasa) lalu memindahkannya ke kertas, sehingga gambar yang sama dapat dicetak berulang sebagai satu <b>edisi</b>. Prosesnya berbeda pada letak tintanya.</p>
      ${tbl(['process', "contohnya", "di mana tinta berada"], M.PROC.map(p => [p.name, p.ex, p.ink]))}
      <ul>
        <li><b>Cetak tinggi</b> (relief): kamu memotong bagian yang harus tetap putih; rol (brayer) menintakan permukaan menonjol yang tersisa.</li>
        <li><b>Intaglio</b>: garis dipahat ke pelat logam dengan tangan (engraving, drypoint) atau dikikis asam (etching). Tinta didorong ke dalamnya, permukaan dilap, lalu mesin press menekan kertas lembap ke dalam garis.</li>
        <li><b>Sablon</b> (screen printing): stensil pada kasa halus menghalangi tinta; rakel mendorongnya melewati bagian yang terbuka. Tiap warna biasanya punya kasa sendiri, dicetak dengan register yang tepat.</li>
      </ul>
      <p>Gambar menjalankan ketiganya sekaligus. Perhatikan cetakan di bawahnya: cetakan cetak tinggi dan intaglio adalah <b>bayangan cermin</b> dari matriks, karena kertas diletakkan menghadap ke bawah di atasnya lalu dibalik, jadi tulisan harus dipotong terbalik. Sablon tidak terbalik: kertas berada di bawah kasa, menghadap ke atas. (Litografi, keluarga keempat, mencetak dari batu atau pelat datar dengan memanfaatkan cara lemak dan air saling menolak.)</p>
      <p><b>Kolase</b> merekatkan bahan yang dipotong atau disobek (kertas, foto, kain) pada alas; Georges Braque dan Pablo Picasso membuat <i>papiers collés</i> pertama pada 1912. <b>Media campuran</b> menggabungkan proses dalam satu karya: sablon yang digambari, kolase yang dicat di atasnya. Kolase dibangun di atas <b>layer</b>, <b>opasitas</b>, dan <b>penjajaran</b>; dan citra temuan di dalamnya harus dikutip dan diubah seperti karya lain yang sudah ada.</p>`,
    cam: { target: [ST.print, 0.8, 0], az: -3, el: 20, dist: 82 }, lit: 'prints', look: {}, scene: 'print',
    fig: "Tempat tinta berada",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const anat = s => M.ANAT[M.cycle(s, 'anatomy', M.ANAT.length).k];
const stage = s => M.contrastAt(M.U(s, 'contrast'));
const cls = s => M.CLASSES[M.cycle(s, 'classes', M.CLASSES.length).k];
const lvl = (s, k) => M.levelNow(LV(k), M.hierAt(M.U(s, 'hier')));
const sp = s => { const u = M.U(s, 'spacing'); return { kern: Math.round(M.kernAt(u)), track: Math.round(M.trackAt(u)), lead: +M.leadAt(u).toFixed(1) }; };
const algn = s => { const st = M.stepper(M.U(s, 'grid'), M.ALIGN.length, 0.72); return M.ALIGN[st.t < 0.5 ? st.k : st.next]; };
const meas = s => M.measureAt(M.U(s, 'read'));
const mode = s => { const st = M.stepper(M.U(s, 'textimg'), M.MODES.length, 0.7); return M.MODES[st.t < 0.5 ? st.k : st.next]; };
const ex = s => M.EXPSEQ[M.expAt(M.U(s, 'exposure')).k];
const dq = s => M.DOFSEQ[M.dofAt(M.U(s, 'dof')).k];
const ppi = s => M.PPI[M.resAt(M.U(s, 'res')).k];
const shown = s => { const e = M.edgeAt(M.U(s, 'layers')); let a = 0; for (let i = 0; i < M.STRIPS; i++) a += M.maskAt((i + 0.5) / M.STRIPS, e); return a / M.STRIPS; };
const letterP = (ch, text) => ({ text, facts: s => [["kini menyebut", anat(s).name.toLowerCase()]] });
export const PLATES = {
  pGrid: { text: "Kisi poster: enam kolom di dalam margin. Setiap elemen dimulai dan berakhir pada tepi kolom.", facts: () => [['columns', '6']] },
  pImage: { text: "Gambar: foto rekaan (langit, matahari, bukit) yang merentang selebar penuh.", facts: () => [['rank', "kedua, setelah judul"]] },
  pHead: { text: "Judul: tipografi terbesar dan tertebal, dalam satu warna yang kuat, sehingga dibaca lebih dulu.", facts: () => [['rank', 'first']] },
  pBody: { text: "Anak judul dan teks isi: tingkat lebih rendah dari hierarki, dibaca terakhir.", facts: () => [['rank', "ketiga dan keempat"]] },
  eye: { text: "Tempat mata pembaca berhenti (fiksasi) sebelum melompat (sakade) ke hal berikutnya.", facts: s => [['path', "judul → gambar → anak judul → teks isi"], ['stop', `${M.stepper(M.U(s, 'poster'), 5, 0.55).k + 1} dari 5`]] },
  H: letterP('H', "Huruf H kapital: dua batang setinggi huruf kapital, satu palang, empat serif berbraket."),
  o: letterP('o', "Huruf o kecil: mangkuk yang mengelilingi counter. Ia sedikit melewati garis dasar dan tinggi-x agar tampak setinggi huruf yang datar."),
  d: letterP('d', "Huruf d kecil: mangkuk dan batang yang ascender-nya naik di atas tinggi-x."),
  p: letterP('p', "Huruf p kecil: mangkuk dan batang yang descender-nya turun di bawah garis dasar."),
  guides: { text: "Garis pandu tempat typeface digambar, dalam per seribu em.", facts: () => M.GUIDES.map(g => [g.name, neg(g.y)]) },
  measure: { text: "Bagian yang sedang disebut, diukur dari garis dasar atau menyala di tempatnya.", facts: s => [['part', anat(s).name], ["apa itu", anat(s).text]] },
  oC: { text: "Huruf o: sisinya tebal, atas dan bawahnya lebih tipis. Seberapa lebih tipis adalah kontrasnya.", facts: s => { const c = stage(s), k = M.strokes(c.ratio, c.stress); return [["tebal : tipis", `${(k.thick / k.thin).toFixed(1)} : 1`], ['stage', M.STAGES[c.k].name]]; } },
  stemC: { text: "Huruf l: satu batang, dengan serif sehalus goresan tipis o (tidak ada pada sans monoline).", facts: s => [['serifs', stage(s).serif > 0.5 ? 'yes' : 'none']] },
  stress: { text: "Sumbu tekanan: garis yang melalui bagian tertipis o. Miring pada typeface old style, tegak pada modern.", facts: s => [['stress', `${Math.round(stage(s).stress)}° dari tegak`]] },
  serif: { text: "Huruf n serif: serif berbraket (melebar menyatu ke batang) dan kontras sedang.", facts: () => [['examples', M.CLASSES[0].eg]] },
  sans: { text: "Huruf n sans serif: tanpa serif, goresan hampir satu ketebalan.", facts: () => [['examples', M.CLASSES[1].eg]] },
  slab: { text: "Huruf n slab serif: serif persegi yang hampir setebal batangnya.", facts: () => [['examples', M.CLASSES[2].eg]] },
  script: { text: "Huruf n script: satu goresan miring bersambung, seakan ditulis.", facts: () => [['examples', M.CLASSES[3].eg]] },
  display: { text: "Huruf n display: fat face, batang yang sangat besar melawan goresan dan serif serambut. Dibuat untuk dilihat besar.", facts: () => [['examples', M.CLASSES[4].eg]] },
  pick: { text: "Golongan yang sedang dijelaskan.", facts: s => [['class', cls(s).name], ["dipakai untuk", cls(s).use]] },
  page: { text: "Halaman US letter, 8½ × 11 inci, dengan teks rekaan yang digambarkan sebagai batang.", facts: () => [['inch', `${M.PT_IN} points`], ['pica', `${M.PT_PICA} points`]] },
  head: { text: "Judul: pertama dalam hierarki.", facts: s => [['size', `${Math.round(lvl(s, 'head').pt)} pt`], ['weight', `${Math.round(lvl(s, 'head').wt)}`]] },
  sub: { text: "Anak judul: kedua.", facts: s => [['size', `${Math.round(lvl(s, 'sub').pt)} pt`]] },
  body: { text: "Teks isi: tingkat bacaan, diatur pada ukuran yang nyaman.", facts: () => [['size', `${LV('body').pt} pt`]] },
  cap: { text: "Keterangan gambar: tingkat terkecil.", facts: s => [['size', `${Math.round(lvl(s, 'cap').pt)} pt`]] },
  kernRow: { text: `Pasangan ${M.KERN.pair}: goresan miringnya menyisakan ruang berbentuk baji pada jarak bawaan.`, facts: s => [["kern saat ini", `${neg(sp(s).kern)} / 1,000 em`]] },
  sorts: { text: "Badan tiap huruf: lebarnya ditambah ruang bawaan di kedua sisinya (sidebearing). Kerning membiarkan badan-badan itu bertumpang tindih.", facts: () => [['em', `${loc(M.EM)} units`]] },
  kernAmt: { text: "Kern: ruang yang dikurangi hanya pada satu pasang.", facts: () => [["pasangan ini", `${neg(M.KERN.kern)} units`]] },
  trackRow: { text: `Kata ${M.TRACK.word}, ditrack: ruang yang sama ditambahkan setelah setiap huruf.`, facts: s => [["tracking saat ini", `${neg(sp(s).track)}`]] },
  trackGap: { text: "Tracking: ruang yang sama di antara setiap pasang.", facts: () => [["jangkauan yang ditampilkan", `${neg(M.TRACK.lo)} sampai +${M.TRACK.hi}`]] },
  leadRow: { text: `Empat baris huruf ${M.LEAD.size} poin.`, facts: s => [['set', `${M.LEAD.size}/${sp(s).lead}`]] },
  leadDim: { text: "Leading: dari garis dasar ke garis dasar, dalam poin.", facts: s => [['now', `${sp(s).lead} pt`], ['auto', `${pc(M.LEAD.auto)} dari ukuran`]] },
  gPage: { text: `Halaman US letter, ${M.PAGE.w} × ${M.PAGE.h} poin, di dalam margin ${M.PAGE.margin} poin.`, facts: () => [["area aktif", `${M.PAGE.w - 2 * M.PAGE.margin} × ${M.PAGE.h - 2 * M.PAGE.margin} pt`]] },
  cols: { text: "Kolom (biru) dan talang di antaranya.", facts: () => [['column', `${M.COL} pt`], ['gutter', `${M.PAGE.gutter} pt`], ["4 kolom", `${M.span(4)} pt`]] },
  gImage: { text: "Gambar yang merentang empat kolom: tepinya sejajar dengan teks di sampingnya dan di bawahnya.", facts: () => [['width', `${M.span(4)} pt`]] },
  gHead: { text: "Judul melintasi keenam kolom.", facts: () => [['width', `${M.span(6)} pt`]] },
  gText: { text: "Blok teks pada dua dan tiga kolom, diratakan bergiliran.", facts: s => [['alignment', algn(s).name]] },
  rText: { text: `Paragraf rekaan sebanyak ${M.WORDS.length} kata, dialirkan ulang menurut panjang baris.`, facts: s => [['lines', `${M.flow(meas(s)).length}`]] },
  ruler: { text: `Karakter per baris. Biru: ${M.MEASURE.lo} sampai ${M.MEASURE.hi}, nyaman untuk satu kolom; ${M.MEASURE.ideal} ideal (Bringhurst, 1992).`, facts: () => [['comfortable', `${M.MEASURE.lo}–${M.MEASURE.hi}`]] },
  mMark: { text: "Measure: panjang baris.", facts: s => [['now', `${meas(s)} characters`], ['comfortable?', M.inBand(meas(s)) ? 'yes' : 'no']] },
  tFrame: { text: "Poster berukuran 12 kali 16 satuan: satu gambar dan tiga jenis teks, ditata dengan empat cara.", facts: s => [['now', mode(s).name]] },
  tImage: { text: "Foto rekaan: langit, matahari, dua bukit (yang dekat berwarna gelap).", facts: s => [['now', mode(s).name]] },
  tHead: { text: "Judul, tiga kata.", facts: s => [['relationship', mode(s).name], ["apa yang terjadi", mode(s).text]] },
  tCaption: { text: "Keterangan gambar: dua baris pendek yang terikat pada gambar.", facts: () => [['job', "menambatkan makna"]] },
  tBody: { text: "Teks isi: pada pembungkus teks, ia mengitari gambar.", facts: s => [['now', mode(s).name]] },
  scrim: { text: "Scrim: pita gelap tembus pandang yang menjaga huruf tetap terbaca di atas gambar yang ramai.", facts: () => [['restores', "kontras nilai, figur/latar"]] },
  tGlyphs: { text: "Tipografi sebagai gambar: H dan o cukup besar untuk menjadi bentuk visual utama; foto berada di counter huruf o.", facts: () => [['dominant', "bentuk huruf"]] },
  aperture: { text: "Bukaan: lubang merah yang diameternya adalah panjang fokus ÷ bilangan f.", facts: s => [['f-number', f(ex(s)[0])], ['area', "mengikuti 1/N²"]] },
  prism: { text: "Cahaya yang terkumpul, digambar sebagai balok: tinggi berupa luas bukaan, panjang berupa waktu rana, kedalaman berupa ISO.", facts: s => [['settings', `${f(ex(s)[0])}, ${t(ex(s)[1])}, ISO ${ex(s)[2]}`], ['exposure', `EV ${M.EV(ex(s)[0], ex(s)[1]) - Math.log2(ex(s)[2] / 100)} pada ISO 100`]] },
  tile: { text: "Cuplikan foto: kecerahan yang sama pada setiap pengaturan yang ditunjukkan.", facts: () => [['exposure', 'unchanged']] },
  noise: { text: "Noise: bintik acak yang membesar saat sinyal diperkuat.", facts: s => [['ISO', `${ex(s)[2]}`]] },
  lensD: { text: "Kamera dengan sensor full-frame (36 × 24 mm), difokuskan pada 3 m.", facts: s => [['lens', `${dq(s)[0]} mm pada f/${dq(s)[1]}`]] },
  ground: { text: "Tanah, ditandai dalam meter dari kamera.", facts: () => [['axis', `0 sampai ${M.DEPTH / 1000} m`]] },
  postsD: { text: "Tiang pada 1.5, 6, dan 10 m, di depan dan di belakang subjek.", facts: s => { const [fl, N] = dq(s); return M.POSTS.filter(p => p !== M.LENS.s).map(p => [`${p / 1000} m`, M.blur(fl, N, p) <= M.LENS.c ? "tampak tajam" : 'blurred']); } },
  subject: { text: "Subjek, tempat lensa difokuskan: lingkaran burammya hanya sebuah titik.", facts: () => [['distance', `${M.LENS.s / 1000} m`]] },
  zone: { text: `Kedalaman bidang: jarak yang lingkaran burammya tetap di bawah ${M.LENS.c} mm.`, facts: s => { const [fl, N] = dq(s), z = DZ(fl, N); return [['near', `${m1(z.near)} m`], ['far', z.far === Infinity ? 'infinity' : `${m1(z.far)} m`]]; } },
  discs: { text: "Lingkaran buram: seberapa jauh titik pada tiap jarak menyebar di sensor (digambar diperbesar).", facts: s => { const [fl, N] = dq(s); return M.POSTS.map(p => [`${p / 1000} m`, `${M.blur(fl, N, p).toFixed(3)} mm`]); } },
  fan: { text: "Sudut pandang melintasi lebar bingkai 36 mm.", facts: s => [['lens', `${dq(s)[0]} mm`], ['angle', `${M.aov(dq(s)[0]).toFixed(1)}°`]] },
  rasterG: { text: `Cakram raster: ${M.PX.n} × ${M.PX.n} piksel, masing-masing satu warna. Saat diperbesar, piksel hanya menjadi lebih besar.`, facts: s => [['zoom', pc(M.zoomAt(M.U(s, 'raster')))], ['pixels', `${M.PX.n ** 2}`]] },
  vectorG: { text: "Cakram vektor: satu jalur tertutup, terisi. Saat diperbesar, ia digambar ulang pada ukuran baru.", facts: s => [['zoom', pc(M.zoomAt(M.U(s, 'raster')))], ['edge', "tetap mulus"]] },
  anchors: { text: "Empat titik jangkar, masing-masing dengan dua pegangan yang menentukan arah lengkung yang melaluinya.", facts: () => [["panjang pegangan", `${M.BEZ_K.toFixed(3)} × jari-jari`]] },
  printR: { text: `Cetakan satu berkas ${loc(M.IMG.w)} × ${loc(M.IMG.h)} piksel (gambar rekaan).`, facts: s => [['ppi', `${ppi(s)}`], ['print', `${M.printIn(ppi(s)).join(' × ')} in`]] },
  pxgrid: { text: `Kisi piksel, satu persegi per ${M.CELL} × ${M.CELL} piksel. Merah: satu blok, membesar saat ppi turun.`, facts: s => [["satu blok", `lebar ${(M.CELL / ppi(s)).toFixed(2)} in`]] },
  ruler2: { text: "Penggaris dalam inci, pada ukuran sebenarnya cetakan.", facts: () => [['marks', "setiap 5 in"]] },
  typeL: { text: "Layer teks, di atas: judul, dengan ruang transparan di sekelilingnya.", facts: () => [['opacity', '100%']] },
  photoL: { text: "Layer foto, tampak melalui mask-nya.", facts: s => [['revealed', pc(shown(s))]] },
  bgL: { text: "Layer latar belakang, di dasar tumpukan.", facts: () => [['opacity', '100%']] },
  maskL: { text: "Layer mask: putih menampakkan foto, hitam menyembunyikannya, abu-abu sebagian. Piksel yang tersembunyi disimpan, tidak dihapus.", facts: s => [["foto tampak", pc(shown(s))]] },
  prints: { text: "Tiga cetakan. Cetak tinggi dan intaglio adalah bayangan cermin dari matriksnya; sablon terbaca searah dengan stensilnya.", facts: () => [['mirrored', "cetak tinggi, intaglio"], ["tidak terbalik", "sablon"]] },
  relief: { text: "Balok cetak tinggi: permukaan yang menonjol menerima tinta; bagian yang dipotong tercetak sebagai putih kertas.", facts: s => [['now', M.printStep(M.U(s, 'print'))]] },
  intaglio: { text: "Pelat intaglio: tinta berada di alur yang dipahat; permukaan yang dilap tercetak putih.", facts: s => [['now', M.printStep(M.U(s, 'print'))]] },
  screen: { text: "Kasa: stensil (biru) pada jaring di dalam bingkai; rakel mendorong tinta melewati jaring yang terbuka ke kertas di bawahnya.", facts: s => [['now', M.printStep(M.U(s, 'print'))]] },
  collage: { text: "Kolase: kertas potong, satu kertas tisu tembus pandang, direkatkan bertumpang tindih pada alas.", facts: () => [["dibangun sejak", "layer, opasitas, penjajaran"]] },
};
