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
    kicker: "Bab 5", title: "Tipografi dan imej", sub: "bentuk huruf, susun atur, fotografi, imej digital, seni cetak",
    body: `
      <p class="lede">Sebuah poster, kulit buku, fotograf, cetakan skrin: kebanyakan reka bentuk 2-D dibuat daripada dua perkara, perkataan dan gambar, serta keputusan yang meletakkan kedua-duanya bersama pada satu permukaan rata.</p>
      <p>Rajah ialah sebuah poster yang dibina pada grid. Tajuk (merah) ialah tipografi yang terbesar dan terberat, jadi mata pembaca (biru) singgah di situ dahulu; ia melompat ke imej, kemudian subtajuk, kemudian teks isi. Setiap perhentian ialah satu <b>fiksasi</b>, setiap lompatan satu <b>sakad</b>. Saiz, berat dan kedudukan menentukan urutan itu: urutan itu ialah <b>hierarki</b>, salah satu kemahiran 2-D yang dinamakan oleh rubrik AP.</p>
      <p>Bab ini tentang bahan dan proses di sebalik karya sebegini: bagaimana huruf dibina dan diukur, bagaimana tipografi dikelaskan, disaizkan, dijarakkan dan dijajarkan, apa yang menjadikannya jelas dan mudah dibaca, dan bagaimana ia bertemu dengan imej; bagaimana apertur, kelajuan pengatup dan ISO kamera menetapkan pendedahan, dan apa yang menentukan kedalaman medan; imej raster dan vektor, resolusi, lapisan dan topeng; serta seni cetak dan kolaj.</p>
      <p>Huraian kursus College Board menyenaraikan “graphic design, digital imaging, photography, collage, fabric design, weaving, fashion design, fashion illustration, painting, and printmaking” antara kemungkinan bagi portfolio 2-D. Bagi setiap imej yang anda serahkan, anda juga menamakan bahannya (${M.FIELDS.materials} aksara), proses dan alat digitalnya (${M.FIELDS.digital} aksara), jadi mengetahui nama tepat apa yang anda lakukan adalah penting.</p>`,
    cam: { target: [ST.poster + 1.4, 8, 0], az: -8, el: 2, dist: 48 }, lit: 'pHead', look: {}, scene: 'poster',
    fig: "Tipografi dan imej pada grid",
  },
  {
    kicker: '5.1', title: "Anatomi sesuatu huruf", sub: "garis dasar, ketinggian-x, ketinggian huruf besar, penaik, penurun, counter, serif",
    body: `
      <p class="lede">Sesuatu jenis huruf dilukis pada satu set garis panduan mengufuk, dan huruf-hurufnya berkongsi bahagian yang mempunyai nama. Pereka menggunakan nama itu untuk membandingkan jenis huruf, dan anda boleh menggunakannya untuk memperihalkan dengan tepat apa yang anda ubah.</p>
      <ul>
        <li><b>Garis dasar</b>: garis tempat huruf berdiri.</li>
        <li><b>Ketinggian-x</b>: ketinggian huruf kecil tanpa penaik, diukur pada huruf x.</li>
        <li><b>Ketinggian huruf besar</b>: ketinggian huruf besar yang atasnya rata seperti H.</li>
        <li><b>Penaik</b>: bahagian b, d, f, h, k, l yang naik melepasi ketinggian-x, selalunya sedikit melepasi ketinggian huruf besar.</li>
        <li><b>Penurun</b>: bahagian g, j, p, q, y yang jatuh di bawah garis dasar.</li>
        <li><b>Counter</b>: ruang yang dikepung, sepenuhnya atau separa, oleh sesuatu huruf, seperti di dalam o, d dan p.</li>
        <li><b>Serif</b>: coretan penamat pendek di hujung coretan utama. Coretan menegak utama ialah <b>batang</b>; garis mengufuk H ialah <b>palang</b>nya; bahagian bulat d dan p ialah <b>perut</b>nya.</li>
      </ul>
      <p>Fon mengukur segala-galanya dalam pecahan <b>em</b>, ketinggian badan tipografi itu. Dalam jenis huruf rekaan pada rajah, dengan ${loc(M.EM)} unit setiap em, ketinggian huruf besar ialah ${M.MET.cap}, ketinggian-x ${M.MET.xh}, penaik ${M.MET.asc} dan penurun ${neg(M.MET.desc)}. Huruf bulat seperti o melepasi sedikit garis dasar dan ketinggian-x (di sini sebanyak ${M.MET.over} unit), satu <b>lebihan</b> yang menghalangnya kelihatan lebih kecil daripada huruf yang rata.</p>
      <p>Saiz mata tipografi mengukur em, bukan mana-mana satu huruf. Itulah sebabnya dua jenis huruf yang ditetapkan pada saiz yang sama boleh kelihatan berlainan saiz: jenis huruf dengan ketinggian-x yang besar (di sini ${pc(M.XRATIO)} daripada ketinggian huruf besar) kelihatan lebih besar, dan kekal jelas pada saiz lebih kecil, berbanding yang ketinggian-x-nya separuh daripada ketinggian huruf besarnya.</p>`,
    cam: { target: [ST.anatomy + 0.6, 2.8, 0], az: -4, el: 4, dist: 86 }, lit: 'measure', look: {}, scene: 'anatomy',
    fig: "Huruf pada garis panduannya",
  },
  {
    kicker: '5.1', title: "Kontras coretan dan tekanan", sub: "tebal dan nipis, dan paksi huruf bulat",
    body: `
      <p class="lede">Perhatikan huruf o dengan teliti. Dalam banyak jenis huruf, sisinya tebal manakala atas dan bawahnya nipis, seolah-olah dilukis dengan pena lebar. Sebanyak mana coretan berubah ialah <b>kontras</b>nya; paksi yang melalui bahagian paling nipis ialah <b>tekanan</b>nya.</p>
      <p>Huruf o dan l pada rajah melalui empat peringkat, coretan tebal (biru) dikekalkan manakala coretan nipis (merah) berubah:</p>
      ${tbl(['stage', "tebal : nipis", 'stress', 'example'], M.STAGES.map(s => [s.name, `kira-kira ${rat(s)} : 1`, s.stress ? `${s.stress}° dari tegak` : 'upright', s.eg]))}
      <ul>
        <li><b>Monoline</b>: coretan satu berat, tiada kontras. Kebanyakan sans serif hampir begini.</li>
        <li>Jenis huruf <b>Old style</b>, berdasarkan tulisan pena zaman Renaissans, mempunyai kontras sederhana dan tekanan <b>serong</b>, condong ke kiri, sudut yang ditinggalkan oleh pena lebar yang dipegang senget.</li>
        <li>Jenis huruf <b>Transitional</b> abad ke-18 menaikkan kontras dan menegakkan tekanan hampir tegak.</li>
        <li>Jenis huruf <b>Moden</b> atau Didone, sekitar 1800, pergi ke tahap melampau: coretan nipis seperti rambut, coretan tebal yang berat, tekanan menegak, serif nipis dan rata.</li>
      </ul>
      <p>Kontras mempengaruhi penggunaan. Jenis huruf berkontras tinggi berkilau pada saiz besar tetapi coretan nipisnya menipis dan terputus apabila kecil atau pada skrin; jenis huruf berkontras rendah bertahan pada saiz kecil dan dari jauh. Serif mengikut coretan nipis: sehalus coretan itu dalam Didone, tiada dalam sans.</p>`,
    cam: { target: [ST.contrast - 0.2, 5.2, 0], az: -6, el: 4, dist: 40 }, lit: 'stress', look: {}, scene: 'contrast',
    fig: "Tebal, nipis dan tekanan",
  },
  {
    kicker: '5.2', title: "Mengelaskan tipografi", sub: "serif, sans serif, slab serif, script, display; keluarga dan berat",
    body: `
      <p class="lede">Jenis huruf terbahagi kepada beberapa kelas luas mengikut bentuk coretannya. Menamakan kelas itu memberitahu pembaca, pelanggan atau pembaca AP suara apa yang dimiliki oleh tipografi itu sebelum sesiapa membaca sepatah perkataan.</p>
      ${tbl(['class', "ciri tandanya", "contohnya", "selalu digunakan untuk"], M.CLASSES.map(c => [c.name, c.text, c.eg, c.use]))}
      <p>Rajah menunjukkan satu huruf n kecil dalam setiap kelas. Perhatikan betapa banyak perbezaannya terletak pada beberapa tempat: hujung coretan (serif berpenyokong, slab, tiada), kontras antara batang dan lengkung, serta sudut dan sambungan script.</p>
      <p><b>Jenis huruf</b> (typeface) ialah rekaannya; <b>keluarga</b> mengumpulkan versinya: berat seperti ${M.WEIGHTS.map(([n, w]) => `${n.toLowerCase()} (${w})`).join(', ')}, lebar (sempit, lebar) dan italik. Bekerja dalam satu keluarga, atau memadankan dua yang berkontras dengan jelas (serif untuk teks dan sans untuk tajuk, misalnya), memberi susun atur <b>kesatuan</b> dengan <b>kepelbagaian</b> yang mencukupi. Dua jenis huruf yang hampir serupa kelihatan seperti kesilapan, bukan pilihan.</p>
      <p><b>Fon</b>, dengan tepat, ialah satu gaya sesuatu jenis huruf (Garamond Bold Italic); hari ini kedua-dua perkataan itu sering digunakan secara bergantian.</p>`,
    cam: { target: [ST.classes, 3.4, 0], az: -3, el: 6, dist: 78 }, lit: 'pick', look: {}, scene: 'classes',
    fig: "Satu n dalam lima kelas",
  },
  {
    kicker: '5.3', title: "Saiz, berat dan hierarki", sub: "mata dan pika; peringkat yang boleh dilihat pembaca",
    body: `
      <p class="lede">Pembaca menyerap sesebuah halaman mengikut urutan, dan pereka yang menetapkannya. Alat yang paling kuat ialah saiz dan berat: besar dan berat dibaca dahulu, kecil dan ringan terakhir.</p>
      <p>Tipografi diukur dalam <b>mata</b> (point): ${M.PT_IN} setiap inci, ${M.PT_PICA} setiap <b>pika</b> (jadi 6 pika membentuk satu inci). Teks isi dalam cetakan biasanya 9 hingga 12 mata; tajuk boleh jadi apa-apa yang lebih besar.</p>
      <p>Halaman pada rajah bermula dengan setiap peringkat sama: ${M.FLAT.pt} pt, berat biasa. Tiada apa-apa memberitahu pembaca di mana hendak bermula. Kemudian peringkat itu berpisah:</p>
      ${tbl(['level', 'size', 'weight'], M.LEVELS.map(l => [l.name, `${l.pt} pt`, `${l.wt}${l.wt === 700 ? ' (bold)' : ' (regular)'}`]))}
      <p>Tajuk ialah ${LV('head').pt / LV('body').pt} kali saiz teks isi, subtajuk ${LV('sub').pt / LV('body').pt} kali: langkah yang cukup besar untuk dilihat berbeza dengan sengaja. Langkah yang terlalu rapat (12 dan 13 pt) kelihatan seperti kesilapan. Saiz, berat, warna, kedudukan dan ruang di sekeliling sesuatu unsur semuanya menambah pangkatnya, dan semuanya boleh bertentangan: perkataan merah kecil pada halaman kelabu boleh mengatasi perkataan kelabu yang besar.</p>
      <p><b>Hierarki</b> ialah salah satu kemahiran 2-D pada rubrik AP, dan ia bukan untuk teks sahaja. Mana-mana komposisi mempunyai urutan melihat; dalam reka bentuk dengan tipografi, peringkat tipografi ialah tempat anda membinanya dengan paling sengaja.</p>`,
    cam: { target: [ST.hier, 6.2, 0], az: -6, el: 2, dist: 44 }, lit: 'head', look: {}, scene: 'hier',
    fig: "Dari rata kepada tiga peringkat",
  },
  {
    kicker: '5.4', title: "Kerning, penjarakan huruf dan leading", sub: "ruang antara huruf, merentas perkataan, antara baris",
    body: `
      <p class="lede">Tipografi adalah sama banyak tentang ruang di sekeliling huruf seperti tentang huruf itu sendiri. Tiga kawalan menetapkannya, dan setiap satu menjawab masalah yang berbeza.</p>
      <ul>
        <li><b>Kerning</b> melaraskan ruang antara satu pasangan huruf tertentu. Sesetengah pasangan, seperti ${M.KERN.pair}, To dan LT, meninggalkan lompang pada jarak lalai kerana bentuknya. Pada rajah, V bergerak ${neg(M.KERN.kern)} unit (perseribu em) ke dalam ruang A, badannya bertindih dengan badan A.</li>
        <li><b>Penjarakan huruf</b> (tracking) menambah atau mengurangkan ruang yang sama antara setiap huruf dalam satu baris teks. Rajah menjarakkan perkataan ${M.TRACK.word} daripada ${neg(M.TRACK.lo)} kepada +${M.TRACK.hi}. Tipografi paparan yang besar sering kelihatan lebih baik apabila dijarakkan sedikit rapat; huruf besar kecil dan baris huruf besar semuanya biasanya memerlukan penjarakan positif.</li>
        <li><b>Leading</b> (disebut seperti “ledding”) ialah jarak dari satu garis dasar ke garis dasar berikutnya, dinamakan sempena jalur plumbum yang diletakkan antara baris tipografi logam. Ia ditulis saiz/leading: ${M.LEAD.size}/${M.LEAD.steps[1]} ialah tipografi ${M.LEAD.size} mata dengan ${M.LEAD.steps[1]} mata dari garis dasar ke garis dasar. Banyak program susun atur menetapkan lalai ${pc(M.LEAD.auto)} daripada saiz. ${M.LEAD.size}/${M.LEAD.steps[0]} ditetapkan padat; ${M.LEAD.size}/${M.LEAD.steps[2]} ditetapkan terbuka.</li>
      </ul>
      <p>Leading yang terlalu sedikit menyesakkan baris dan penaik serta penurun berlanggar; terlalu banyak dan baris hanyut berpisah menjadi jalur. Baris yang lebih panjang memerlukan leading yang lebih banyak supaya mata dapat mencari permulaan baris berikutnya.</p>
      <p>Setiap satu ini ialah pilihan tentang <b>ruang</b> dan <b>irama</b>. Dalam jawapan bertulis, “saya merapatkan penjarakan huruf tajuk supaya ia dibaca sebagai satu bentuk” memperihalkan satu proses; “saya menukar fon” tidak.</p>`,
    cam: { target: [ST.spacing + 0.6, 3.4, 0], az: -4, el: 4, dist: 80 }, lit: 'kernAmt', look: {}, scene: 'spacing',
    fig: "Kerning, penjarakan huruf, leading",
  },
  {
    kicker: '5.5', title: "Penjajaran dan grid susun atur", sub: "jidar, lajur dan parit; rata, di tengah, dijustifikasikan",
    body: `
      <p class="lede">Grid ialah satu set garisan tidak kelihatan yang menjadi pelaras bagi setiap unsur pada halaman. Itulah sebabnya majalah yang direka dengan baik terasa teratur walaupun tiada dua halaman yang serupa.</p>
      <p>Halaman pada rajah ialah US letter, ${M.PAGE.w} × ${M.PAGE.h} mata, dengan jidar ${M.PAGE.margin} mata dan ${M.PAGE.cols} lajur yang dipisahkan oleh <b>parit</b> ${M.PAGE.gutter} mata. Lebar setiap lajur ialah (${M.PAGE.w} − 2 × ${M.PAGE.margin} − ${M.PAGE.cols - 1} × ${M.PAGE.gutter}) ÷ ${M.PAGE.cols} = ${M.COL} mata. Sesuatu unsur boleh merentangi sebarang bilangan lajur yang bulat: imej merentangi empat (${M.span(4)} mata dengan parit di dalamnya), blok teks dua atau tiga.</p>
      <p>Oleh sebab semuanya berkongsi tepi yang sama, bahagian-bahagian berkait walaupun berjauhan: grid memberi <b>kesatuan</b> melalui <b>ulangan</b> dan <b>perhubungan</b>, dan meninggalkan ruang untuk <b>kepelbagaian</b> dalam bilangan lajur yang diambil oleh setiap unsur. Melanggar grid sekali, dengan sengaja, ialah satu cara mencipta <b>penekanan</b>.</p>
      <p>Di dalam setiap blok, teks dijajarkan dalam satu daripada empat cara, ditunjukkan bergilir-gilir:</p>
      ${tbl(['alignment', "apa yang dilakukannya"], M.ALIGN.map(a => [a.name, a.text]))}`,
    cam: { target: [ST.grid, 8.4, 0], az: -5, el: 2, dist: 54 }, lit: 'gText', look: {}, scene: 'grid',
    fig: "Enam lajur, empat penjajaran",
  },
  {
    kicker: '5.6', title: "Kejelasan huruf dan kebolehbacaan", sub: "membezakan huruf; membaca teks dengan mudah",
    body: `
      <p class="lede">Dua istilah ini sering digunakan sebagai satu, tetapi menamakan perkara yang berbeza, dan ditetapkan di tempat yang berbeza.</p>
      <ul>
        <li><b>Kejelasan huruf</b> (legibility) ialah betapa mudah satu aksara dapat dibezakan daripada yang lain. Ia terletak pada reka bentuk jenis huruf: ketinggian-x yang murah hati, counter yang terbuka, bentuk yang jelas berbeza untuk huruf yang kelihatan serupa seperti huruf besar I, huruf kecil l dan angka 1, atau rn dan m. Jenis huruf paparan boleh menarik perhatian dan masih tidak jelas.</li>
        <li><b>Kebolehbacaan</b> (readability) ialah betapa mudah keseluruhan teks dapat dibaca, baris demi baris. Ia terletak pada cara tipografi ditetapkan: saiz, panjang baris, leading, penjajaran, dan kontras nilai antara tipografi dengan latarnya.</li>
      </ul>
      <p>Rajah mengatur semula satu perenggan rekaan sebanyak ${M.WORDS.length} perkataan apabila panjang baris, iaitu <b>ukuran baris</b>, bergerak daripada ${M.MEASURE.min} kepada ${M.MEASURE.max} aksara. Pada ${M.MEASURE.min} ia terputus kepada ${M.flow(M.MEASURE.min).length} baris pendek dan mata melompat sepanjang masa; pada ${M.MEASURE.max} ia ialah ${M.flow(M.MEASURE.max).length} baris panjang, dan mata kehilangan tempatnya semasa kembali. <i>The Elements of Typographic Style</i> (1992) oleh Robert Bringhurst menyatakan ${M.MEASURE.lo} hingga ${M.MEASURE.hi} aksara sebagai selesa bagi satu lajur (biru), dan ${M.MEASURE.ideal} sebagai ideal.</p>
      <p>Kontras nilai sama pentingnya: tipografi gelap pada latar cerah paling mudah dibaca; tipografi cerah pada latar gelap (<b>songsang</b>) perlu sedikit lebih besar atau lebih berat; tipografi di atas fotograf yang sibuk kehilangan hubungan <b>figura/latar</b>nya dan boleh menjadi tidak dapat dibaca. Jenis huruf yang jelas tetapi ditetapkan dengan buruk boleh menjadi tidak dapat dibaca, dan yang kurang jelas tetapi ditetapkan dengan baik boleh dibaca dengan mudah.</p>`,
    cam: { target: [ST.read - 0.2, 4.4, 0], az: -5, el: 2, dist: 50 }, lit: 'mMark', look: {}, scene: 'read',
    fig: "Satu perenggan, banyak ukuran baris",
  },
  {
    kicker: '5.7', title: "Teks dan imej bersama", sub: "kapsyen, tindihan, lilitan, tipografi sebagai imej; penjajaran bersebelahan",
    body: `
      <p class="lede">Apabila perkataan dan gambar berkongsi satu permukaan, masing-masing mengubah makna yang lain. Pereka memutuskan yang mana mendahului, bagaimana keduanya bersentuhan, dan sama ada keduanya sependapat.</p>
      ${tbl(['relationship', "apa yang berlaku"], M.MODES.map(m => [m.name, m.text]))}
      <p>Rajah menggerakkan satu tajuk, kapsyen, blok teks dan fotograf rekaan melalui keempat-empatnya. Dalam tindihan, tipografi terletak di atas bukit yang gelap; satu <b>scrim</b>, jalur gelap lut sinar di belakangnya, mengekalkan kontras nilainya. Dalam lilitan, baris memendek di sebelah imej, jadi teks dan imej membentuk satu bentuk. Pada yang terakhir, dua huruf memenuhi poster dan fotograf mengecil untuk muat di dalam counter huruf o: tipografi telah menjadi imej.</p>
      <p>Perkataan juga boleh <b>menambat</b> sesebuah gambar, menyempitkan apa yang boleh dimaksudkannya (istilah ahli semiologi Roland Barthes, dalam “Rhetoric of the Image,” 1964): fotograf jalan yang kosong bermakna satu perkara apabila dikapsyenkan “Pagi Ahad” dan perkara lain apabila dikapsyenkan “Perintah berkurung.” Letakkan perkataan bertentangan dengan imej yang menyangkalnya dan makna datang daripada pertembungan itu: itulah <b>penjajaran bersebelahan</b> (jukstaposisi), satu kemahiran 2-D pada rubrik AP.</p>
      <p>Jika imej atau perkataan itu bukan milik anda, peraturan integriti artistik kursus ini terpakai: mana-mana fotograf, imej atau karya yang sedia ada mesti disebut sumbernya dan diubah secara yang boleh dilihat melalui amalan, percubaan dan semakan anda sendiri.</p>`,
    cam: { target: [ST.textimg, 7.6, 0], az: -6, el: 2, dist: 50 }, lit: 'tHead', look: {}, scene: 'textimg',
    fig: "Empat cara perkataan bertemu gambar",
  },
  {
    kicker: '5.8', title: "Pendedahan: apertur, kelajuan pengatup, ISO", sub: "nombor-f dan hentian; pendedahan setara",
    body: `
      <p class="lede">Fotograf ialah cahaya yang dirakam pada permukaan rata. Banyak mana cahaya yang dikumpul oleh penderia (atau filem) ialah <b>pendedahan</b>, dan tiga tetapan mengawalnya.</p>
      <ul>
        <li><b>Apertur</b>: bukaan pada kanta. <b>Nombor-f</b> <i>N</i> ialah panjang fokus dibahagi dengan diameter bukaan: kanta 50 mm pada f/2 mempunyai bukaan 25 mm. Nombor-f yang lebih besar ialah bukaan yang lebih kecil. Cahaya yang masuk bergantung pada luas bukaan, jadi sebagai 1/<i>N</i>².</li>
        <li><b>Kelajuan pengatup</b>: berapa lama pengatup kekal terbuka, dalam saat. Kelajuan tinggi membekukan gerakan; kelajuan rendah merakamnya sebagai kabur, satu cara menunjukkan <b>masa</b> dalam imej pegun.</li>
        <li><b>ISO</b>: sekuat mana isyarat penderia dikuatkan. Menggandakan ISO menggandakan kecerahan untuk cahaya yang sama, dan menambah <b>hingar</b>, bintik berbutir.</li>
      </ul>
      <p>Satu <b>hentian</b> (stop) ialah penggandaan atau pengurangan separuh cahaya. Nombor-f hentian penuh naik dengan √2 kerana itu mengurangkan luas separuh: ${[3, 4, 5, 6, 7, 8].map(f).join(', ')}. Kelajuan pengatup hentian penuh dikurangkan separuh: ${[9, 8, 7, 6, 5].map(t).join(', ')} (nombor yang ditanda dibundarkan: ${M.T_MARK[7]} mewakili 1/128).</p>
      <p>Kecilkan apertur satu hentian dan buka pengatup satu hentian lebih lama dan cahayanya sama. Rajah melangkah melalui pendedahan yang sama, cahaya dilukis sebagai blok merah yang tingginya ialah luas apertur, panjangnya masa, kedalamannya ISO, jadi isi padunya tidak pernah berubah:</p>
      ${tbl(['aperture', 'shutter', 'ISO'], M.EXPSEQ.map(([j, k, iso]) => [f(j), t(k), iso]))}
      <p>Setiap satu ialah nilai pendedahan ${M.EV(...M.EQUIV[0].slice(0, 2))} pada ISO 100 (EV = log₂(<i>N</i>²/<i>t</i>); ${f(6)} pada ${t(7)} memberi ${M.evOf(8, 1 / 125).toFixed(2)} daripada nombor yang ditanda). Yang mana dipilih bergantung pada apa lagi yang anda mahu: pengatup laju untuk membekukan penari, apertur kecil untuk kedalaman, ISO rendah untuk imej yang bersih. Peraturan “sunny 16”: di bawah matahari terik, f/16 pada kelajuan pengatup 1/ISO.</p>`,
    cam: { target: [ST.exposure + 0.4, 4.0, 0], az: -16, el: 12, dist: 70 }, lit: 'prism', look: {}, scene: 'exposure',
    fig: "Pendedahan yang sama",
  },
  {
    kicker: '5.8', title: "Kedalaman medan dan panjang fokus", sub: "apa yang tajam, dan seluas mana kanta melihat",
    body: `
      <p class="lede">Kanta memfokus dengan tajam pada satu jarak. Titik yang lebih dekat atau lebih jauh merebak menjadi bulatan kabur kecil pada penderia; selagi bulatan itu cukup kecil, ia masih kelihatan tajam. Julat jarak yang kelihatan tajam ialah <b>kedalaman medan</b>.</p>
      <p>Tiga perkara menetapkannya: apertur (nombor-f yang lebih besar memberi kedalaman lebih), panjang fokus (kanta lebih panjang memberi kurang) dan jarak yang difokus (lebih dekat memberi kurang). Rajah memfokus pada subjek (merah) pada ${M.LENS.s / 1000} m, dengan tiang pada ${M.POSTS.map(p => p / 1000).join(', ')} m, dan melukis bulatan kabur setiap satu di atasnya. Dengan penderia bingkai penuh dan had “tajam” ${M.LENS.c} mm:</p>
      ${tbl(['lens', "tajam dari", 'to'], M.DOFSEQ.filter((x, i, a) => a.findIndex(y => y[0] === x[0] && y[1] === x[1]) === i).map(([fl, N]) => { const z = DZ(fl, N); return [`${fl} mm pada f/${N}`, `${m1(z.near)} m`, z.far === Infinity ? 'infinity' : `${m1(z.far)} m`]; }))}
      <p>Kedalaman medan cetek mengasingkan subjek berbanding latar belakang yang lembut: satu cara mencipta <b>penekanan</b> dan hubungan <b>figura/latar</b> yang jelas. Kedalaman medan yang dalam mengekalkan seluruh pemandangan boleh dibaca, dekat dan jauh.</p>
      <p><b>Panjang fokus</b> juga menetapkan <b>sudut pandangan</b>. Merentasi bingkai selebar 36 mm, kanta sudut lebar 24 mm melihat ${M.aov(24).toFixed(1)}°, kanta “normal” 50 mm ${M.aov(50).toFixed(1)}° dan telefoto 200 mm ${M.aov(200).toFixed(1)}°. Kanta panjang seolah-olah meratakan jarak, menindihkan dekat dan jauh bersama; kanta lebar membesar-besarkannya, dan pada jarak yang sangat dekat ia mengherotkan wajah.</p>`,
    cam: { target: [ST.dof + 1.4, 2.8, 0], az: -12, el: 22, dist: 66 }, lit: 'zone', look: {}, scene: 'dof',
    fig: "Kedalaman medan",
  },
  {
    kicker: '5.9', title: "Imej raster dan vektor", sub: "piksel berbanding lintasan; apa yang berlaku apabila diperbesarkan",
    body: `
      <p class="lede">Imej digital disimpan dalam satu daripada dua cara, dan perbezaannya menentukan apa yang boleh anda lakukan dengannya.</p>
      <ul>
        <li>Imej <b>raster</b> (bitmap) ialah grid <b>piksel</b>, setiap satu memegang satu warna. Fotograf, imbasan dan lukisan digital ialah raster: JPEG, PNG, TIFF, dan lapisan fail Photoshop. Cakera pada rajah ialah ${M.PX.n} × ${M.PX.n} = ${M.PX.n ** 2} piksel.</li>
        <li>Imej <b>vektor</b> disimpan sebagai geometri: <b>titik sauh</b> yang disambung oleh garis lurus atau lengkung, setiap lengkung dibentuk oleh <b>pemegang</b>, dan diisi atau digoreskan dengan warna. Logo, ikon, ilustrasi dan tipografi itu sendiri (huruf sesuatu fon ialah garis luar) ialah vektor: SVG, fail Illustrator dan fon.</li>
      </ul>
      <p>Perbesarkan kedua-duanya kepada ${pc(M.ZOOM)}. Imej raster tidak mempunyai piksel lebih banyak daripada tadi, jadi setiap piksel membesar dan tepinya menjadi berundak. Bulatan vektor dilukis semula daripada empat sauhnya pada saiz baharu, setajam dahulu. (Empat lengkung kubik membentuk bulatan yang hampir sempurna apabila setiap pemegang panjangnya kira-kira ${M.BEZ_K.toFixed(3)} jejari.)</p>
      <p>Jadi karya seni yang akan dicetak dalam banyak saiz, logo atau tulisan, paling baik dilukis sebagai vektor; ton berterusan, tekstur dan perincian fotografi memerlukan raster. Banyak karya menggabungkan kedua-duanya: tipografi vektor yang diletakkan di atas fotograf raster.</p>`,
    cam: { target: [ST.raster, 4.0, 0], az: -4, el: 4, dist: 64 }, lit: 'vectorG', look: {}, scene: 'raster',
    fig: "Raster dan vektor, diperbesarkan",
  },
  {
    kicker: '5.9', title: "Resolusi", sub: "piksel, piksel setiap inci, dan saiz cetakan",
    body: `
      <p class="lede">Imej raster mempunyai bilangan piksel yang tetap. Sebesar mana ia dicetak bergantung pada seketat mana anda memadatkannya.</p>
      <p><b>Dimensi piksel</b> ialah lebar dan tinggi imej dalam piksel: fail pada rajah ialah ${loc(M.IMG.w)} × ${loc(M.IMG.h)}, ${M.MP} megapiksel. <b>Resolusi</b> untuk pencetakan ialah <b>piksel setiap inci (ppi)</b>, dan</p>
      <p style="text-align:center">saiz cetakan = piksel ÷ ppi.</p>
      ${tbl(['ppi', "saiz cetakan (inci)"], M.PPI.map(p => [p, M.printIn(p).join(' × ')]))}
      <p>Fail yang sama menghasilkan cetakan ${w300} × ${h300} inci pada 300 ppi, piawai biasa untuk cetakan yang dilihat dari dekat, atau cetakan ${w150} × ${h150} inci pada 150 ppi, setiap piksel dua kali lebih lebar. Kurangkan ppi separuh dan setiap sisi menjadi dua kali ganda, dan luasnya membesar empat kali. Grid pada rajah menandakan blok ${M.CELL} × ${M.CELL} piksel; perhatikan satu (merah) membesar.</p>
      <p>Mengubah ppi sahaja mengubah saiz cetakan tanpa mengubah sebutir piksel pun. <b>Pensampelan semula</b> (upsampling) mencipta piksel baharu daripada jirannya; ia tidak menambah perincian, jadi imej kecil yang diperbesarkan begitu kelihatan kabur. Mulakan dengan piksel yang mencukupi: fotografkan karya anda pada kualiti tertinggi yang boleh. Huraian kursus memberi amaran bahawa imej yang “out of focus, lacking in contrast and detail, distorted, too light or dark” tidak menyokong kejayaan, dan menasihatkan agar suntingan diselesaikan “in the high-resolution file” dan kemudian menyimpan salinan yang memenuhi spesifikasi penyerahan.</p>
      <p>(<b>dpi</b>, titik setiap inci, sebenarnya memperihalkan titik dakwat pencetak, tetapi sering digunakan untuk bermaksud ppi.)</p>`,
    cam: { target: [ST.res - 0.4, 6.0, 0], az: -5, el: 4, dist: 56 }, lit: 'pxgrid', look: {}, scene: 'res',
    fig: "Satu fail, empat saiz cetakan",
  },
  {
    kicker: '5.9', title: "Lapisan dan topeng", sub: "susunan bertindih, kelegapan, lut sinar; menyembunyikan tanpa memadam",
    body: `
      <p class="lede">Program imej digital membina gambar sebagai timbunan <b>lapisan</b>, seperti helaian filem lut sinar. Apa yang lebih tinggi menutup apa yang lebih rendah, kecuali di tempat yang lut sinar.</p>
      <p>Rajah merungkai imej tiga lapisan: latar belakang di bawah, lapisan foto, dan lapisan tipografi di atas. Setiap lapisan mempunyai <b>kelegapan</b>, daripada 100% (pepejal) hingga 0% (tidak kelihatan), dan kawasan kosongnya <b>lut sinar</b>, jadi lapisan di bawah kelihatan menerusinya. <b>Lapisan</b>, <b>kelegapan</b> dan <b>lut sinar</b> semuanya kemahiran 2-D pada rubrik AP.</p>
      <p><b>Topeng lapisan</b> ialah imej skala kelabu yang dipasangkan dengan sesuatu lapisan: <b>putih mendedahkan</b>nya, <b>hitam menyembunyikan</b>nya, dan kelabu mendedahkannya sebahagian (kelabu 50% menunjukkannya pada separuh kekuatan). Pada rajah, tepi topeng meluncur melintang dan foto lenyap di tempat topeng bertukar hitam, kemudian kembali. Tepinya <b>dilembutkan</b>, kecerunan lembut dan bukan potongan tajam.</p>
      <p>Penopengan bersifat <b>tidak merosakkan</b>: piksel yang tersembunyi masih ada, jadi anda boleh mengecat semula topeng dan membawanya kembali. Memadam menghapuskannya. Bekerja dengan cara ini memudahkan semakan: simpan versi, cuba satu idea pada lapisannya sendiri, dan bandingkan.</p>
      <p>Bagi setiap imej dalam portfolio anda, ada medan Digital Tools (${M.FIELDS.digital} aksara): “Photoshop: topeng lapisan untuk menggabungkan dua imbasan; pelarasan lengkung” memberitahu pembaca lebih banyak daripada “disunting secara digital.” Huraian kursus juga menyatakan bahawa menggunakan alat AI generatif untuk karya akhir yang diserahkan boleh menyebabkan markah dibatalkan.</p>`,
    cam: { target: [ST.layers + 1.2, 4.2, 0], az: -34, el: 14, dist: 42 }, lit: 'maskL', look: {}, scene: 'layers',
    fig: "Timbunan lapisan dan satu topeng",
  },
  {
    kicker: '5.10', title: "Seni cetak, kolaj dan media campuran", sub: "timbul, intaglio, cetakan skrin; kertas potong yang dilekatkan",
    body: `
      <p class="lede">Seni cetak menghasilkan imej pada sebuah <b>matriks</b> (blok, plat atau skrin) dan memindahkannya ke kertas, supaya imej yang sama dapat ditarik berkali-kali sebagai satu <b>edisi</b>. Prosesnya berbeza dari segi tempat dakwat berada.</p>
      ${tbl(['process', "contohnya", "di mana dakwat berada"], M.PROC.map(p => [p.name, p.ex, p.ink]))}
      <ul>
        <li><b>Cetakan timbul</b> (relief): anda memotong apa yang patut kekal putih; penggelek (brayer) mendakwat permukaan timbul yang tinggal.</li>
        <li><b>Intaglio</b>: garisan dipotong pada plat logam dengan tangan (ukiran, titik kering) atau dihakis oleh asid (goresan asid). Dakwat ditolak ke dalamnya, permukaan dilap, dan penekan memaksa kertas lembap masuk ke dalam garisan itu.</li>
        <li><b>Cetakan skrin</b>: stensil pada jaringan halus menghalang dakwat; pengelap getah menolaknya melalui kawasan yang terbuka. Setiap warna biasanya skrinnya sendiri, dicetak dengan penjajaran yang tepat.</li>
      </ul>
      <p>Rajah menjalankan ketiga-tiganya serentak. Perhatikan cetakan di bawah: cetakan timbul dan intaglio ialah <b>imej cermin</b> matriks, kerana kertas diletakkan menghadap ke bawah di atasnya dan dibalikkan, jadi tulisan mesti dipotong terbalik. Cetakan skrin tidak terbalik: kertas berada di bawah skrin, menghadap ke atas. (Litografi, keluarga keempat, mencetak daripada batu atau plat rata menggunakan cara gris dan air saling menolak.)</p>
      <p><b>Kolaj</b> melekatkan bahan yang dipotong atau dikoyak (kertas, fotograf, fabrik) pada latar; Georges Braque dan Pablo Picasso membuat <i>papiers collés</i> yang pertama pada 1912. <b>Media campuran</b> menggabungkan proses dalam satu karya: cetakan skrin yang dilukis di atasnya, kolaj yang dicat di atasnya. Kolaj dibina atas <b>lapisan</b>, <b>kelegapan</b> dan <b>penjajaran bersebelahan</b>; dan imej yang ditemui di dalamnya mesti disebut sumbernya dan diubah seperti mana-mana karya yang sedia ada.</p>`,
    cam: { target: [ST.print, 0.8, 0], az: -3, el: 20, dist: 82 }, lit: 'prints', look: {}, scene: 'print',
    fig: "Di mana dakwat berada",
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
const letterP = (ch, text) => ({ text, facts: s => [["kini dinamakan", anat(s).name.toLowerCase()]] });
export const PLATES = {
  pGrid: { text: "Grid poster: enam lajur di dalam jidar. Setiap unsur bermula dan berakhir pada tepi lajur.", facts: () => [['columns', '6']] },
  pImage: { text: "Imej: fotograf rekaan (langit, matahari, bukit) yang merentangi seluruh lebar.", facts: () => [['rank', "kedua, selepas tajuk"]] },
  pHead: { text: "Tajuk: tipografi terbesar dan terberat, dalam satu warna yang kuat, jadi ia dibaca dahulu.", facts: () => [['rank', 'first']] },
  pBody: { text: "Subtajuk dan teks isi: peringkat lebih rendah dalam hierarki, dibaca terakhir.", facts: () => [['rank', "ketiga dan keempat"]] },
  eye: { text: "Tempat mata pembaca berhenti (satu fiksasi) sebelum melompat (satu sakad) ke perkara seterusnya.", facts: s => [['path', "tajuk → imej → subtajuk → teks isi"], ['stop', `${M.stepper(M.U(s, 'poster'), 5, 0.55).k + 1} daripada 5`]] },
  H: letterP('H', "Huruf besar H: dua batang hingga ketinggian huruf besar, satu palang, empat serif berpenyokong."),
  o: letterP('o', "Huruf kecil o: perut yang mengelilingi satu counter. Ia melepasi sedikit garis dasar dan ketinggian-x supaya kelihatan setinggi huruf yang rata."),
  d: letterP('d', "Huruf kecil d: satu perut dan satu batang yang penaiknya naik melepasi ketinggian-x."),
  p: letterP('p', "Huruf kecil p: satu perut dan satu batang yang penurunnya jatuh di bawah garis dasar."),
  guides: { text: "Garis panduan tempat jenis huruf dilukis, dalam perseribu em.", facts: () => M.GUIDES.map(g => [g.name, neg(g.y)]) },
  measure: { text: "Bahagian yang dinamakan, diukur dari garis dasar atau dinyalakan di tempatnya.", facts: s => [['part', anat(s).name], ["apa itu", anat(s).text]] },
  oC: { text: "Huruf o: sisinya tebal, atas dan bawahnya lebih nipis. Seberapa nipis ialah kontrasnya.", facts: s => { const c = stage(s), k = M.strokes(c.ratio, c.stress); return [["tebal : nipis", `${(k.thick / k.thin).toFixed(1)} : 1`], ['stage', M.STAGES[c.k].name]]; } },
  stemC: { text: "Huruf l: satu batang, dengan serif sehalus coretan nipis o (tiada dalam sans monoline).", facts: s => [['serifs', stage(s).serif > 0.5 ? 'yes' : 'none']] },
  stress: { text: "Paksi tekanan: garis yang melalui bahagian paling nipis huruf o. Condong dalam jenis huruf old style, tegak dalam yang moden.", facts: s => [['stress', `${Math.round(stage(s).stress)}° dari tegak`]] },
  serif: { text: "Huruf n serif: serif berpenyokong (melebar ke dalam batang) dan kontras sederhana.", facts: () => [['examples', M.CLASSES[0].eg]] },
  sans: { text: "Huruf n sans serif: tiada serif, coretan hampir satu berat.", facts: () => [['examples', M.CLASSES[1].eg]] },
  slab: { text: "Huruf n slab serif: serif segi empat hampir setebal batang.", facts: () => [['examples', M.CLASSES[2].eg]] },
  script: { text: "Huruf n script: satu coretan condong dan bersambung, seolah-olah ditulis.", facts: () => [['examples', M.CLASSES[3].eg]] },
  display: { text: "Huruf n display: fat face, batang yang sangat besar berbanding coretan dan serif nipis seperti rambut. Dibina untuk dilihat besar.", facts: () => [['examples', M.CLASSES[4].eg]] },
  pick: { text: "Kelas yang sedang diperihalkan.", facts: s => [['class', cls(s).name], ["digunakan untuk", cls(s).use]] },
  page: { text: "Halaman US letter, 8½ × 11 inci, dengan teks rekaan yang digreek sebagai bar.", facts: () => [['inch', `${M.PT_IN} points`], ['pica', `${M.PT_PICA} points`]] },
  head: { text: "Tajuk: pertama dalam hierarki.", facts: s => [['size', `${Math.round(lvl(s, 'head').pt)} pt`], ['weight', `${Math.round(lvl(s, 'head').wt)}`]] },
  sub: { text: "Subtajuk: kedua.", facts: s => [['size', `${Math.round(lvl(s, 'sub').pt)} pt`]] },
  body: { text: "Teks isi: peringkat bacaan, ditetapkan pada saiz yang selesa.", facts: () => [['size', `${LV('body').pt} pt`]] },
  cap: { text: "Kapsyen: peringkat terkecil.", facts: s => [['size', `${Math.round(lvl(s, 'cap').pt)} pt`]] },
  kernRow: { text: `Pasangan ${M.KERN.pair}: coretan condongnya meninggalkan ruang berbentuk baji pada jarak lalai.`, facts: s => [["kern kini", `${neg(sp(s).kern)} / 1,000 em`]] },
  sorts: { text: "Badan setiap huruf: lebarnya ditambah ruang yang terbina di kedua-dua sisi (sidebearing). Kerning membolehkan badan bertindih.", facts: () => [['em', `${loc(M.EM)} units`]] },
  kernAmt: { text: "Kern: ruang yang dikurangkan antara satu pasangan sahaja.", facts: () => [["pasangan ini", `${neg(M.KERN.kern)} units`]] },
  trackRow: { text: `Perkataan ${M.TRACK.word}, dijarakkan: ruang yang sama ditambah selepas setiap huruf.`, facts: s => [["penjarakan huruf kini", `${neg(sp(s).track)}`]] },
  trackGap: { text: "Penjarakan huruf: ruang yang sama antara setiap pasangan.", facts: () => [["julat ditunjukkan", `${neg(M.TRACK.lo)} hingga +${M.TRACK.hi}`]] },
  leadRow: { text: `Empat baris tipografi ${M.LEAD.size} mata.`, facts: s => [['set', `${M.LEAD.size}/${sp(s).lead}`]] },
  leadDim: { text: "Leading: garis dasar ke garis dasar, dalam mata.", facts: s => [['now', `${sp(s).lead} pt`], ['auto', `${pc(M.LEAD.auto)} daripada saiz`]] },
  gPage: { text: `Halaman US letter, ${M.PAGE.w} × ${M.PAGE.h} mata, di dalam jidar ${M.PAGE.margin} mata.`, facts: () => [["kawasan aktif", `${M.PAGE.w - 2 * M.PAGE.margin} × ${M.PAGE.h - 2 * M.PAGE.margin} pt`]] },
  cols: { text: "Lajur (biru) dan parit di antaranya.", facts: () => [['column', `${M.COL} pt`], ['gutter', `${M.PAGE.gutter} pt`], ["4 lajur", `${M.span(4)} pt`]] },
  gImage: { text: "Imej yang merentangi empat lajur: tepinya sejajar dengan teks di sebelah dan di bawahnya.", facts: () => [['width', `${M.span(4)} pt`]] },
  gHead: { text: "Tajuk merentangi kesemua enam lajur.", facts: () => [['width', `${M.span(6)} pt`]] },
  gText: { text: "Blok teks pada dua dan tiga lajur, dijajarkan bergilir-gilir.", facts: s => [['alignment', algn(s).name]] },
  rText: { text: `Satu perenggan rekaan sebanyak ${M.WORDS.length} perkataan, diatur semula mengikut ukuran baris.`, facts: s => [['lines', `${M.flow(meas(s)).length}`]] },
  ruler: { text: `Aksara setiap baris. Biru: ${M.MEASURE.lo} hingga ${M.MEASURE.hi}, selesa untuk satu lajur; ${M.MEASURE.ideal} ideal (Bringhurst, 1992).`, facts: () => [['comfortable', `${M.MEASURE.lo}–${M.MEASURE.hi}`]] },
  mMark: { text: "Ukuran baris: panjang baris.", facts: s => [['now', `${meas(s)} characters`], ['comfortable?', M.inBand(meas(s)) ? 'yes' : 'no']] },
  tFrame: { text: "Sebuah poster, 12 kali 16 unit: satu imej dan tiga jenis teks, disusun dalam empat cara.", facts: s => [['now', mode(s).name]] },
  tImage: { text: "Fotograf rekaan: langit, matahari, dua bukit (yang dekat gelap).", facts: s => [['now', mode(s).name]] },
  tHead: { text: "Tajuk, tiga perkataan.", facts: s => [['relationship', mode(s).name], ["apa yang berlaku", mode(s).text]] },
  tCaption: { text: "Kapsyen: dua baris pendek yang terikat pada imej.", facts: () => [['job', "menambat makna"]] },
  tBody: { text: "Teks isi: dalam lilitan, ia membungkus imej.", facts: s => [['now', mode(s).name]] },
  scrim: { text: "Scrim: jalur gelap lut sinar yang memastikan tipografi boleh dibaca di atas imej yang sibuk.", facts: () => [['restores', "kontras nilai, figura/latar"]] },
  tGlyphs: { text: "Tipografi sebagai imej: H dan o cukup besar untuk menjadi bentuk visual utama; fotograf terletak dalam counter huruf o.", facts: () => [['dominant', "bentuk huruf"]] },
  aperture: { text: "Apertur: bukaan merah yang diameternya ialah panjang fokus ÷ nombor-f.", facts: s => [['f-number', f(ex(s)[0])], ['area', "mengikut 1/N²"]] },
  prism: { text: "Cahaya yang dikumpul, dilukis sebagai blok: tingginya luas apertur, panjangnya masa pengatup, kedalamannya ISO.", facts: s => [['settings', `${f(ex(s)[0])}, ${t(ex(s)[1])}, ISO ${ex(s)[2]}`], ['exposure', `EV ${M.EV(ex(s)[0], ex(s)[1]) - Math.log2(ex(s)[2] / 100)} pada ISO 100`]] },
  tile: { text: "Sepetak fotograf: kecerahan yang sama pada setiap tetapan yang ditunjukkan.", facts: () => [['exposure', 'unchanged']] },
  noise: { text: "Hingar: bintik rawak yang membesar apabila isyarat dikuatkan.", facts: s => [['ISO', `${ex(s)[2]}`]] },
  lensD: { text: "Kamera dengan penderia bingkai penuh (36 × 24 mm), difokus pada 3 m.", facts: s => [['lens', `${dq(s)[0]} mm pada f/${dq(s)[1]}`]] },
  ground: { text: "Tanah, ditandakan dalam meter dari kamera.", facts: () => [['axis', `0 hingga ${M.DEPTH / 1000} m`]] },
  postsD: { text: "Tiang pada 1.5, 6 dan 10 m, di hadapan dan di belakang subjek.", facts: s => { const [fl, N] = dq(s); return M.POSTS.filter(p => p !== M.LENS.s).map(p => [`${p / 1000} m`, M.blur(fl, N, p) <= M.LENS.c ? "kelihatan tajam" : 'blurred']); } },
  subject: { text: "Subjek, tempat kanta difokus: bulatan kaburnya ialah satu titik.", facts: () => [['distance', `${M.LENS.s / 1000} m`]] },
  zone: { text: `Kedalaman medan: jarak yang bulatan kaburnya kekal di bawah ${M.LENS.c} mm.`, facts: s => { const [fl, N] = dq(s), z = DZ(fl, N); return [['near', `${m1(z.near)} m`], ['far', z.far === Infinity ? 'infinity' : `${m1(z.far)} m`]]; } },
  discs: { text: "Bulatan kabur: sejauh mana satu titik pada setiap jarak merebak pada penderia (dilukis diperbesarkan).", facts: s => { const [fl, N] = dq(s); return M.POSTS.map(p => [`${p / 1000} m`, `${M.blur(fl, N, p).toFixed(3)} mm`]); } },
  fan: { text: "Sudut pandangan merentasi lebar bingkai 36 mm.", facts: s => [['lens', `${dq(s)[0]} mm`], ['angle', `${M.aov(dq(s)[0]).toFixed(1)}°`]] },
  rasterG: { text: `Cakera raster: ${M.PX.n} × ${M.PX.n} piksel, setiap satu satu warna. Apabila diperbesarkan, piksel hanya menjadi lebih besar.`, facts: s => [['zoom', pc(M.zoomAt(M.U(s, 'raster')))], ['pixels', `${M.PX.n ** 2}`]] },
  vectorG: { text: "Cakera vektor: satu lintasan tertutup, berisi. Apabila diperbesarkan, ia dilukis semula pada saiz baharu.", facts: s => [['zoom', pc(M.zoomAt(M.U(s, 'raster')))], ['edge', "masih licin"]] },
  anchors: { text: "Empat titik sauh, setiap satu dengan dua pemegang yang menetapkan arah lengkung melaluinya.", facts: () => [["panjang pemegang", `${M.BEZ_K.toFixed(3)} × jejari`]] },
  printR: { text: `Cetakan satu fail ${loc(M.IMG.w)} × ${loc(M.IMG.h)} piksel (imej rekaan).`, facts: s => [['ppi', `${ppi(s)}`], ['print', `${M.printIn(ppi(s)).join(' × ')} in`]] },
  pxgrid: { text: `Grid piksel, satu segi empat sama bagi setiap ${M.CELL} × ${M.CELL} piksel. Merah: satu blok, membesar apabila ppi menurun.`, facts: s => [["satu blok", `lebar ${(M.CELL / ppi(s)).toFixed(2)} in`]] },
  ruler2: { text: "Pembaris dalam inci, pada saiz sebenar cetakan.", facts: () => [['marks', "setiap 5 in"]] },
  typeL: { text: "Lapisan tipografi, di atas: tajuk, dengan ruang lut sinar di sekelilingnya.", facts: () => [['opacity', '100%']] },
  photoL: { text: "Lapisan foto, ditunjukkan melalui topengnya.", facts: s => [['revealed', pc(shown(s))]] },
  bgL: { text: "Lapisan latar belakang, di bahagian bawah timbunan.", facts: () => [['opacity', '100%']] },
  maskL: { text: "Topeng lapisan: putih mendedahkan foto, hitam menyembunyikannya, kelabu sebahagian. Piksel yang tersembunyi dikekalkan, tidak dipadam.", facts: s => [["foto didedahkan", pc(shown(s))]] },
  prints: { text: "Tiga cetakan. Cetakan timbul dan intaglio ialah imej cermin matriksnya; cetakan skrin dibaca dengan arah yang sama seperti stensilnya.", facts: () => [['mirrored', "timbul, intaglio"], ["tidak dicerminkan", "cetakan skrin"]] },
  relief: { text: "Blok timbul: permukaan yang timbul menerima dakwat; kawasan yang dipotong dicetak sebagai putih kertas.", facts: s => [['now', M.printStep(M.U(s, 'print'))]] },
  intaglio: { text: "Plat intaglio: dakwat berada dalam alur yang digores; permukaan yang dilap dicetak putih.", facts: s => [['now', M.printStep(M.U(s, 'print'))]] },
  screen: { text: "Skrin: stensil (biru) pada jaringan dalam bingkai; pengelap getah menolak dakwat melalui jaringan terbuka ke atas kertas di bawah.", facts: s => [['now', M.printStep(M.U(s, 'print'))]] },
  collage: { text: "Kolaj: kertas dipotong, satu kertas tisu lut sinar, dilekatkan bertindih pada latar.", facts: () => [["dibina dari", "lapisan, kelegapan, penjajaran bersebelahan"]] },
};
