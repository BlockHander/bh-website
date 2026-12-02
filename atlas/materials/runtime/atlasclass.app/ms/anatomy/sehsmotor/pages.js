// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const hickN = s => Math.round(M.hickN(M.U(s, 'hick')));
const sessions = s => M.SESSIONS * 0.999 * M.smooth(0.04, 0.88, M.U(s, 'stages'));

export const PAGES = [
  {
    kicker: "Bab 13", title: "Pembelajaran motor", sub: "kemahiran dan keupayaan",
    body: `
      <p class="lede">Pembelajaran motor ialah perubahan yang agak kekal dalam keupayaan melakukan sesuatu kemahiran hasil daripada latihan dan pengalaman. Ia bermula dengan membezakan kemahiran daripada keupayaan yang menjadi asasnya.</p>
      <ul>
        <li><b>Keupayaan</b> ialah sifat yang diwarisi dan agak stabil yang mendasari prestasi: koordinasi, keseimbangan, masa tindak balas, kuasa, kelenturan, kecekapan tangan. Keupayaan sebahagian besarnya tetap menjelang akil baligh.</li>
        <li><b>Kemahiran</b> dipelajari: satu gerakan yang dilakukan dengan matlamat, dengan kecekapan paling tinggi dan masa serta tenaga paling sedikit. Prestasi mahir adalah konsisten, lancar, terkawal dan boleh menyesuaikan diri.</li>
      </ul>
      <p>Setiap kemahiran bergantung pada beberapa keupayaan. Dalam rajah, setiap kemahiran menerangi keupayaan yang diperlukannya:</p>
      ${tbl(['skill', "keupayaan yang digunakannya"], M.SKILLS.map(s => [s.name, s.uses.map(k => M.ABILITIES[k].toLowerCase()).join(', ')]))}
      <p>Dua orang dengan latihan yang sama boleh mencapai tahap yang berbeza, kerana keupayaan mereka berbeza; dan orang yang berkeupayaan tinggi masih perlu mempelajari kemahiran itu. Program pengenalpastian bakat menguji keupayaan atlet muda untuk meneka sukan yang sesuai dengan mereka.</p>
      <p>Kemahiran boleh bersifat <b>motor</b> (gerakan), <b>persepsi</b> (membaca permainan), <b>kognitif</b> (memutuskan taktik), atau, yang paling kerap dalam sukan, <b>persepsi-motor</b>: ketiga-tiganya serentak.</p>`,
    cam: { target: [ST.ability - 1, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'skill0', look: {}, scene: 'ability',
    fig: "Keupayaan mendasari kemahiran",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Mengelaskan kemahiran", sub: "empat kontinum",
    body: `
      <p class="lede">Kemahiran dikelaskan pada kontinum, iaitu garis antara dua hujung, dan bukan dalam kotak, kerana kebanyakan kemahiran berada di antara kedua-duanya. Kedudukan sesuatu kemahiran memberitahu jurulatih cara mengajarnya.</p>
      ${tbl(['continuum', "daripada … kepada", "apa yang diukurnya"], M.CONTINUA.map(c => [c.name, `${c.ends[0]}${c.mid ? ` – ${c.mid}` : ''} – ${c.ends[1]}`, c.is]))}
      <ul>
        <li><b>Terbuka–tertutup</b>: kemahiran terbuka dilakukan dalam persekitaran yang berubah dan mesti menyesuaikan diri (hantaran dalam permainan); kemahiran tertutup dalam persekitaran yang stabil, sama setiap kali (balingan percuma).</li>
        <li><b>Diskret–bersiri–selanjar</b>: kemahiran diskret mempunyai permulaan dan pengakhiran yang jelas (sepakan); kemahiran bersiri ialah rantaian kemahiran diskret (lompat tiga kali, rutin gimnastik); kemahiran selanjar tiada permulaan atau pengakhiran yang jelas (berlari, berenang).</li>
        <li><b>Kasar–halus</b>: kumpulan otot besar (pecutan) atau gerakan kecil yang tepat (lontaran dart).</li>
        <li><b>Dikawal luar–berkadar sendiri</b>: persekitaran menentukan masa (membalas servis) atau pelaku sendiri yang menentukannya (membuat servis).</li>
      </ul>
      <p>Rajah meletakkan enam kemahiran satu demi satu pada keempat-empat kontinum. Kemahiran terbuka yang dikawal luar sesuai dengan latihan berubah-ubah dan latihan membuat keputusan; kemahiran tertutup yang berkadar sendiri sesuai dengan pengulangan teknik yang tetap.</p>`,
    cam: { target: [ST.classify, 5.0, 0], az: -6, el: 8, dist: 56 }, lit: 'marker', look: {}, scene: 'classify',
    fig: "Kemahiran pada empat kontinum",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Model pemprosesan maklumat", sub: "input, keputusan, output, suap balik",
    body: `
      <p class="lede">Model pemprosesan maklumat menganggap pelaku seperti komputer: maklumat masuk, diproses, dan gerakan keluar. Model ini menerangkan mengapa keputusan mengambil masa dan bagaimana kesilapan timbul.</p>
      ${tbl(['stage', "apa yang berlaku"], M.IPM.map(x => [x.name, x.is]))}
      <p><b>Paparan</b> ialah semua yang boleh dikesan oleh pelaku. <b>Persepsi</b> melibatkan tiga langkah: pengesanan, perbandingan dengan pengalaman lalu dalam memori, dan pengecaman (DCR). <b>Perhatian terpilih</b> menapis apa yang tidak relevan supaya kapasiti terhad memori jangka pendek tidak terlebih beban.</p>
      <p>Dalam <b>membuat keputusan</b>, pelaku memilih satu tindak balas dan mengambil semula <b>program motor</b>nya, iaitu set arahan gerakan yang disimpan, daripada memori jangka panjang. <b>Output</b> menghantar program itu kepada otot. <b>Maklum balas</b> kemudian mengembalikan maklumat tentang gerakan itu, yang digunakan untuk membetulkan percubaan seterusnya.</p>
      <p>Model ini ialah satu penyederhanaan: ia menganggap pemprosesan sebagai satu siri peringkat berasingan, sedangkan pelaku pakar menjangka, bertindih antara peringkat dan membuat sesetengah keputusan sebelum rangsangan muncul.</p>`,
    cam: { target: [ST.ipm, 5.6, 0], az: -6, el: 8, dist: 62 }, lit: 'decision', look: {}, scene: 'ipm',
    fig: "Pemprosesan maklumat",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Masa tindak balas dan hukum Hick", sub: "masa tindak balas mudah dan pilihan",
    body: `
      <p class="lede">Masa tindak balas ialah masa dari permulaan rangsangan hingga permulaan gerak balas. Ia ialah peringkat membuat keputusan yang menjadi boleh diukur.</p>
      <ul>
        <li><b>Masa tindak balas mudah</b>: satu rangsangan, satu gerak balas (pelari pecut dan bunyi pistol).</li>
        <li><b>Masa tindak balas pilihan</b>: beberapa rangsangan yang mungkin, masing-masing dengan gerak balasnya sendiri (penjaga gol menghadapi sepakan penalti).</li>
        <li><b>Masa gerak balas</b> = masa tindak balas + masa gerakan. Dengan masa tindak balas ${f(M.rt(1), 2)} s dan masa gerakan ${M.MOVE} s, masa gerak balas ialah ${f(M.rt(1) + M.MOVE, 2)} s.</li>
      </ul>
      <p><b>Hukum Hick</b>: masa tindak balas pilihan meningkat dengan logaritma bilangan pilihan <i>N</i>, kerana setiap penggandaan menambah satu "bit" maklumat untuk diproses:</p>
      <div class="eq">${tex(String.raw`\text{RT} = a + b \log_2 N \qquad (a = ${M.HICK.a}\ \text{s},\ b = ${M.HICK.b}\ \text{s per bit, hypothetical})`)}</div>
      ${tbl(["pilihan N", "log₂N (bit)", "masa tindak balas (s)"], M.NS.map(n => [n, Math.log2(n), f(M.rt(n), 2)]))}
      <p>Apabila diplot melawan <i>N</i>, lengkung itu mendatar; melawan log₂<i>N</i> ia ialah garis lurus. Pemain yang mempunyai banyak pilihan menyembunyikan pilihan yang akan diambil, jadi tindak balas lawan lebih perlahan. Ujian lapangan yang mudah ialah <b>jatuhan pembaris</b>: pembaris yang jatuh ${f(100 * M.RULER.d)} cm sebelum ditangkap mengambil masa √(2 × ${M.RULER.d} / ${M.RULER.g}) = ${f(M.RULER_T, 3)} s.</p>
      <p>Rangsangan kedua yang tiba sangat hampir selepas yang pertama (tipuan, gerak palsu) hanya diproses setelah yang pertama selesai: <b>tempoh refraktori psikologi</b>, asas bagi gerak tipu yang berjaya.</p>`,
    cam: { target: [ST.hick, 4.0, 0], az: -6, el: 8, dist: 58 }, lit: 'hick', look: {}, scene: 'hick',
    fig: "Hukum Hick",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Memori", sub: "stor deria, memori jangka pendek dan memori jangka panjang",
    body: `
      <p class="lede">Memori ialah tempat paparan ditafsirkan dan tempat program motor disimpan. Model berbilang stor membahagikannya kepada tiga stor, dihubungkan oleh perhatian dan latihan ulangan.</p>
      ${tbl(['store', 'capacity', 'duration'], M.STORES.map(x => [x.name, x.holds, x.lasts]))}
      <ul>
        <li><b>Stor deria</b> menyimpan seketika semua yang diterima oleh deria; kebanyakannya pudar hampir serta-merta.</li>
        <li><b>Perhatian terpilih</b> menghantar beberapa item yang relevan ke <b>memori jangka pendek</b>, "memori kerja" tempat keputusan dibuat. Ia menyimpan kira-kira ${M.STM_ITEMS} ± 2 item selama kira-kira 20–30 saat; <b>pemecahan</b> (mengumpulkan beberapa item sebagai satu, seperti satu gerak set) meluaskan kapasiti itu.</li>
        <li><b>Latihan ulangan</b> (praktis) memindahkan maklumat ke <b>memori jangka panjang</b>, yang menyimpan program motor yang dipelajari dan pengalaman lalu. Kemahiran yang dipelajari dengan baik sukar dilupakan: anda boleh menunggang basikal selepas bertahun-tahun.</li>
      </ul>
      <p>Dalam rajah, kebanyakan item pudar dalam stor deria; beberapa item melepasi tapis perhatian, sesetengahnya diulang dan hilang, dan beberapa item sampai ke memori jangka panjang, dari situ ia diambil semula (biru) apabila diperlukan. Jurulatih membantu penyimpanan dengan memastikan arahan ringkas, menghubungkan kemahiran baharu dengan yang sudah diketahui, menjadikan latihan bermakna dan memberi ganjaran kepada kejayaan.</p>`,
    cam: { target: [ST.memory, 5.0, 0], az: -6, el: 8, dist: 58 }, lit: 'stm', look: {}, scene: 'memory',
    fig: "Tiga stor memori",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Peringkat pembelajaran", sub: "kognitif, bersekutu, autonomi",
    body: `
      <p class="lede">Fitts dan Posner menghuraikan tiga peringkat yang dilalui oleh pelajar. Ia ialah fasa pada satu kontinum, bukan langkah dengan sempadan yang jelas.</p>
      ${tbl(['stage', "rupanya"], M.STAGES.map(x => [x.name, x.is]))}
      <p>Rajah mengikuti seorang pemain dart andaian: apabila latihan diteruskan, sebaran dartnya mengecil (${M.STAGES.map(x => `${f(x.sd, 1)} cm`).join(', then ')} ilustrasi) dan prestasinya meningkat di sepanjang lengkung pembelajaran yang curam pada mulanya kemudian mendatar.</p>
      <ul>
        <li><b>Kognitif</b>: pelajar cuba memahami tugasan. Jurulatih menggunakan demonstrasi, arahan mudah dan banyak maklum balas ekstrinsik yang positif.</li>
        <li><b>Bersekutu</b>: program motor sedang terbentuk. Pelajar berlatih, mula merasai kesilapan (maklum balas intrinsik) dan membetulkannya. Ramai yang tidak pernah meninggalkan peringkat ini.</li>
        <li><b>Autonomi</b>: kemahiran itu automatik. Perhatian bebas untuk taktik dan persekitaran; prestasi kekal di bawah tekanan. Maklum balas menjadi pengetahuan tentang prestasi, butiran halus.</li>
      </ul>
      <p>Pelaku autonomi yang mengubah teknik mungkin mundur ke peringkat terdahulu semasa corak baharu dipelajari.</p>`,
    cam: { target: [ST.stages - 1, 4.4, 0], az: -6, el: 8, dist: 54 }, lit: 'darts', look: {}, scene: 'stages',
    fig: "Peringkat pembelajaran",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Jenis latihan", sub: "berpusat dan teragih, tetap dan berubah-ubah, keseluruhan dan sebahagian",
    body: `
      <p class="lede">Cara latihan diatur mengubah sebaik mana sesuatu kemahiran dipelajari. Jenis yang betul bergantung pada kemahiran, pelajar dan peringkat pembelajaran.</p>
      ${tbl(['practice', "apa itu", "terbaik untuk"], M.PRACTICE.map(p => [p.name, p.is, p.when]))}
      <p>Rajah menyusun tiga pelan untuk satu sesi. Berpusat: ${M.MASSED.work} minit berterusan. Teragih: ${M.DIST.blocks} blok ${M.DIST.work} minit dengan rehat ${M.DIST.rest} minit (kerja:rehat ${f(M.WORK_REST)}:1), ${M.DIST.blocks * M.DIST.work} minit latihan yang sama dibahagikan sepanjang ${M.total(M.DIST)} minit. Rehat membolehkan pemulihan dan latihan mental, dan keletihan lebih rendah, jadi latihan teragih biasanya sesuai untuk pemula dan kemahiran yang meletihkan.</p>
      <p><b>Keseluruhan–bahagian–keseluruhan</b>: pelajar mencuba keseluruhan kemahiran, melatih bahagian yang lemah secara berasingan (di sini lambungan bola dalam servis tenis), kemudian memasukkannya semula ke dalam keseluruhan. Latihan <b>bahagian progresif</b> (perantaian) menambah bahagian satu demi satu.</p>
      <p><b>Latihan berubah-ubah</b> membina <b>skema</b>: peraturan umum yang membolehkan pelaku menyesuaikan gerakan kepada situasi baharu, penting untuk kemahiran terbuka. Latihan mental (imejan) menambah latihan fizikal, terutamanya untuk pelaku berpengalaman.</p>`,
    cam: { target: [ST.practice, 5.0, 0], az: -6, el: 8, dist: 54 }, lit: 'distributed', look: {}, scene: 'practice',
    fig: "Tiga pelan latihan",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Pindahan", sub: "bagaimana mempelajari satu kemahiran menjejaskan yang lain",
    body: `
      <p class="lede">Pemindahan ialah kesan yang dihasilkan oleh mempelajari atau melakukan satu kemahiran ke atas kemahiran yang lain. Jurulatih menggunakannya untuk mempercepat pembelajaran dan mengelakkan tabiat yang menghalang.</p>
      ${tbl(['transfer', 'example'], M.TRANSFER.map(t => [t.name, t.is]))}
      <p>Lengkung ilustrasi menunjukkan pembelajaran kemahiran baharu B: dengan pemindahan positif, pelajar bermula lebih tinggi dan bertambah baik dengan lebih cepat; dengan pemindahan negatif, tabiat lama pada mulanya menarik prestasi ke bawah, walaupun ia dapat diatasi dengan latihan.</p>
      <p>Jenis lain:</p>
      <ul>
        <li><b>Dwisisi</b>: dari satu anggota ke anggota yang lain (belajar menggelecek dengan tangan yang lebih lemah menjadi lebih cepat selepas tangan yang lebih kuat).</li>
        <li><b>Proaktif</b> (kemahiran terdahulu mempengaruhi kemahiran kemudian) dan <b>retroaktif</b> (kemahiran baharu mempengaruhi yang dipelajari sebelum ini).</li>
        <li><b>Peringkat ke peringkat</b>: dari latihan kepada permainan penuh; latihan hendaklah semirip mungkin dengan permainan.</li>
      </ul>
      <p>Pemindahan positif paling berkemungkinan apabila kemahiran berkongsi unsur (gerakan, isyarat dan keputusan yang serupa) dan apabila jurulatih menunjukkan persamaannya. Pemindahan negatif paling berkemungkinan apabila rangsangan serupa tetapi gerak balas berbeza.</p>`,
    cam: { target: [ST.transfer, 4.4, 0], az: -6, el: 8, dist: 50 }, lit: 'tpos', look: {}, scene: 'transfer',
    fig: "Pemindahan kepada kemahiran baharu",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Maklum balas", sub: "intrinsik dan ekstrinsik; pengetahuan tentang hasil dan tentang prestasi",
    body: `
      <p class="lede">Maklum balas ialah maklumat tentang sesuatu gerakan yang digunakan oleh pelaku untuk mengubah gerakan seterusnya. Itulah yang menjadikan latihan sebagai pembelajaran.</p>
      ${tbl(['type', "apa itu"], M.FEEDBACK.map(x => [x.name, x.is]))}
      <p>Dalam rajah, seorang pemain golf melakukan putt dari ${M.PUTT.dist} m dan bola berhenti ${f(100 * M.PUTT.short)} cm sebelum sasaran. "${f(100 * M.PUTT.short)} cm kurang" ialah <b>pengetahuan tentang hasil</b> (KR): ia memberitahu apa yang berlaku tetapi bukan sebabnya. "Muka kayu pemukul terbuka ${M.PUTT.face}° semasa hentaman" ialah <b>pengetahuan tentang prestasi</b> (KP): ia memberitahu apa yang perlu diubah dalam gerakan.</p>
      <ul>
        <li>Pemula (peringkat kognitif) memerlukan maklum balas ekstrinsik yang mudah dan positif serta KR; terlalu banyak maklumat serentak membebankan mereka.</li>
        <li>Pakar menggunakan maklum balas intrinsik (kinestesia: mereka <i>merasai</i> kesilapan itu) dan KP yang terperinci, selalunya daripada video.</li>
        <li>Maklum balas yang diberikan selepas setiap percubaan boleh mewujudkan kebergantungan; mengurangkannya secara beransur-ansur (maklum balas yang dipudarkan) membantu pelajar bergantung pada deria mereka sendiri.</li>
      </ul>
      <p>Maklum balas yang baik adalah tepat, khusus, diberikan sejurus selepas gerakan, dan terhad kepada satu atau dua perkara.</p>`,
    cam: { target: [ST.feedback, 3.0, 0], az: -8, el: 12, dist: 48 }, lit: 'kp', look: {}, scene: 'feedback',
    fig: "Maklum balas pada satu pukulan golf",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Lengkung pembelajaran", sub: "bentuk peningkatan, dan dataran tinggi",
    body: `
      <p class="lede">Lengkung pembelajaran memplot prestasi melawan latihan. Bentuknya memberitahu sesuatu tentang kemahiran, pelajar dan latihan itu.</p>
      ${tbl(['curve', "apa yang ditunjukkan"], M.CURVES.map(c => [c.name, c.is]))}
      <p>Rajah menerangi setiap bentuk secara bergilir-gilir (ilustrasi). Lengkung bagi pelajar sebenar bergelombang; lengkung ini telah dilicinkan.</p>
      <p><b>Dataran tinggi</b> ialah tempoh tanpa peningkatan. Puncanya termasuk keletihan, kebosanan, kurang motivasi, mencapai had sesuatu keupayaan, bimbingan yang lemah, atau perubahan teknik yang sedang dimantapkan. Jurulatih memecahkan dataran tinggi dengan mempelbagaikan latihan, menetapkan matlamat baharu, berehat dan memberi maklum balas yang segar.</p>
      <p>Prestasi tidak sama dengan pembelajaran. Lengkung menunjukkan prestasi pada hari itu, yang boleh merosot kerana keletihan atau kebimbangan walaupun pembelajaran berterusan; pembelajaran dinilai melalui <b>pengekalan</b> (selepas rehat) dan <b>pemindahan</b> ke situasi baharu.</p>`,
    cam: { target: [ST.curves, 4.2, 0], az: -6, el: 8, dist: 48 }, lit: 'neg', look: {}, scene: 'curves',
    fig: "Lengkung pembelajaran",
  },
  {
    kicker: "C.2.2 · IB SEHS", title: "Perhatian terpilih", sub: "menapis paparan",
    body: `
      <p class="lede">Paparan mengandungi jauh lebih banyak daripada yang dapat diproses oleh pelaku. Perhatian terpilih memilih isyarat yang relevan dan mengabaikan yang lain, supaya kapasiti terhad memori jangka pendek digunakan untuk perkara yang penting.</p>
      <p>Dalam rajah, seorang pemain tenis yang menerima servis membiarkan ${M.CUES.filter(c => c.on).map(c => c.name).join(', ')} (merah) melaluinya, dan menapis ${M.CUES.filter(c => !c.on).map(c => c.name).join(', ')}.</p>
      <ul>
        <li>Perhatian terpilih yang baik mempercepat masa tindak balas, kerana lebih sedikit rangsangan bersaing untuk diproses, dan merendahkan kemungkinan terganggu.</li>
        <li>Pakar tahu isyarat <i>mana</i> yang meramalkan apa yang akan berlaku (lambungan pemservis, pinggul pengambil penalti), jadi mereka memberi perhatian kepada isyarat yang lebih sedikit dan lebih awal serta boleh menjangka.</li>
        <li>Perhatian bertambah baik melalui latihan, dengan menjadikan isyarat menonjol (bola yang cerah), dengan jurulatih menamakan isyarat yang perlu diperhatikan, dan dengan kekal pada tahap rangsangan yang betul: terlalu tinggi, dan perhatian menyempit sehingga isyarat yang relevan terlepas.</li>
      </ul>`,
    cam: { target: [ST.selective, 5.6, 0], az: -6, el: 8, dist: 56 }, lit: 'filter', look: {}, scene: 'selective',
    fig: "Perhatian terpilih",
  },
  {
    kicker: "C.2.2 · IB SEHS", title: "Gaya perhatian: Nideffer", sub: "luas atau sempit, dalaman atau luaran",
    body: `
      <p class="lede">Nideffer menghuraikan perhatian pada dua dimensi: <b>lebarnya</b> (luas, menerima banyak isyarat; sempit, satu atau dua) dan <b>arahnya</b> (luaran, pada persekitaran; dalaman, pada fikiran dan perasaan sendiri). Bersama-sama, ia memberikan empat gaya.</p>
      ${tbl(['style', 'example'], M.NIDEFFER.map(n => [n.name, n.ex]))}
      <p>Tiada gaya yang terbaik: pelaku mesti <b>beralih</b> antaranya mengikut keperluan keadaan. Pemain golf menggunakan luas luaran untuk membaca angin dan padang hijau, luas dalaman untuk merancang pukulan, sempit dalaman untuk berlatih dan bertenang, dan sempit luaran untuk memukul bola. Lampu sorot dalam rajah bergerak mengelilingi keempat-empatnya dalam urutan seperti itu.</p>
      <p>Kesilapan datang daripada berada dalam gaya yang salah atau tersangkut dalam satu gaya. Di bawah rangsangan tinggi, perhatian cenderung menyempit dan beralih ke dalam, jadi pemain di bawah tekanan mungkin terlepas pandang rakan sepasukan yang bebas. Latihan termasuk latihan menukar perhatian, rutin yang mencetuskan setiap gaya, dan kemahiran relaksasi serta imejan dalam bab psikologi.</p>`,
    cam: { target: [ST.nideffer, 5.4, 0], az: -6, el: 8, dist: 50 }, lit: 'spot', look: {}, scene: 'nideffer',
    fig: "Gaya perhatian Nideffer",
  },
];

const store = x => ({ text: `${x.name}: menyimpan ${x.holds}; bertahan ${x.lasts}.`, facts: () => [['capacity', x.holds], ['duration', x.lasts]] });
export const PLATES = {
  abilities: { text: "Keupayaan: sifat diwarisi yang stabil yang menjadi asas kemahiran.", facts: () => [['examples', `${M.ABILITIES.length} shown`]] },
  ...Object.fromEntries(M.SKILLS.map((sk, i) => [`skill${i}`, { text: `${sk.name}: kemahiran yang dipelajari.`, facts: () => [["bersandarkan", sk.uses.map(k => M.ABILITIES[k].toLowerCase()).join(', ')]] }])),
  rails: { text: "Empat kontinum: persekitaran, kesinambungan, otot, kadar rentak.", facts: () => M.CONTINUA.map(c => [c.name.toLowerCase(), `${c.ends[0]} to ${c.ends[1]}`]) },
  marker: { text: "Kedudukan kemahiran pada setiap kontinum.", facts: s => { const sk = M.CSKILLS[M.cycle(s, 'classify', M.CSKILLS.length).k]; return M.CONTINUA.map((c, i) => [c.name.toLowerCase(), sk.at[i] < 0.5 ? c.ends[0] : c.ends[1]]); } },
  ...Object.fromEntries(M.IPM.slice(0, 5).map(x => [x.key, { text: `${x.name}: ${x.is}.`, facts: () => [['stage', x.name]] }])),
  memorybox: { text: "Memori: memori jangka panjang dicari semasa persepsi dan membuat keputusan.", facts: () => [['holds', "atur cara motor, pengalaman lalu"]] },
  flow: { text: "Maklumat bergerak melalui peringkat-peringkat.", facts: () => [['order', "input → persepsi → keputusan → output → maklum balas"]] },
  lamps: { text: "Ujian tindak balas pilihan: satu daripada N lampu menyala.", facts: s => [["pilihan sekarang", hickN(s)]] },
  hick: { text: "Hukum Hick: RT = a + b log₂N.", facts: s => [['N', hickN(s)], ["masa tindak balas", `${f(M.rt(hickN(s)), 2)} s`]] },
  bits: { text: "Masa tindak balas melawan bit maklumat: garis lurus.", facts: () => [['slope', `${M.HICK.b} s setiap bit`], ['intercept', `${M.HICK.a} s`]] },
  sensory: store(M.STORES[0]), stm: store(M.STORES[1]), ltm: store(M.STORES[2]),
  attention: { text: "Perhatian terpilih: satu penapis antara stor deria dan memori jangka pendek.", facts: () => [['passes', "beberapa item yang berkaitan"]] },
  rehearsal: { text: "Latihan ulangan (praktis) menyimpan maklumat dalam memori jangka panjang; pengambilan semula membawanya kembali.", facts: () => [["dibantu oleh", "pengulangan, makna, penggugusan"]] },
  dartboard: { text: "Papan dart.", facts: () => [["dart ditunjukkan", M.DARTS]] },
  darts: { text: "Dua belas dart terakhir: sebarannya mengecil dengan latihan (ilustrasi).", facts: s => [['stage', M.STAGES[M.stageOf(sessions(s))].name]] },
  stage: { text: "Lengkung pembelajaran, dengan tiga peringkat berlorek.", facts: s => [['sessions', f(sessions(s))], ['performance', `${f(100 * M.perfAt(sessions(s)))}% daripada maksimum`]] },
  massed: { text: "Latihan berkumpul: tiada rehat.", facts: () => [['plan', `${M.MASSED.work} min`]] },
  distributed: { text: "Latihan teragih: kerja dipecahkan oleh rehat.", facts: () => [['plan', `${M.DIST.blocks} × ${M.DIST.work} min, rehat ${M.DIST.rest} min`], ['work:rest', `${f(M.WORK_REST)}:1`]] },
  wholepart: { text: "Keseluruhan–bahagian–keseluruhan: bahagian yang lemah dilatih secara berasingan, kemudian dimasukkan semula.", facts: () => [['example', "lambungan servis tenis"]] },
  now: { text: "Masa dalam sesi.", facts: () => [['session', `${M.total(M.DIST)} min`]] },
  ...Object.fromEntries(M.TRANSFER.map(t => [`t${t.key}`, { text: `Pemindahan ${t.name}: ${t.is}.`, facts: () => [["kesan pada permulaan", t.shift > 0 ? 'higher' : t.shift < 0 ? 'lower' : 'none']] }])),
  green: { text: "Hijau.", facts: () => [['putt', `${M.PUTT.dist} m`]] },
  putter: { text: "Pemukul putt: sudut mukanya semasa hentaman menentukan garisan.", facts: () => [['face', `terbuka ${M.PUTT.face}°`]] },
  golfball: { text: "Bola berhenti sebelum sampai.", facts: () => [["kurang sebanyak", `${f(100 * M.PUTT.short)} cm`]] },
  kr: { text: "Pengetahuan tentang keputusan: hasilnya.", facts: () => [['here', `${f(100 * M.PUTT.short)} cm kurang`]] },
  kp: { text: "Pengetahuan tentang prestasi: gerakan yang menyebabkannya.", facts: () => [['here', `muka terbuka ${M.PUTT.face}°`]] },
  ...Object.fromEntries(M.CURVES.map(c => [c.key, { text: `Lengkung pembelajaran ${c.name}: ${c.is}.`, facts: () => [["separuh jalan melalui latihan", `${f(100 * c.fn(0.5))}% daripada tahap akhir`]] }])),
  learner: { text: "Seorang pelajar bergerak di sepanjang lengkung.", facts: s => [['curve', M.CURVES[M.cycle(s, 'curves', M.CURVES.length).k].name]] },
  filter: { text: "Perhatian terpilih: isyarat yang relevan lulus, yang lain ditapis.", facts: () => [['relevant', `${M.CUES.filter(c => c.on).length} cues`], ['ignored', `${M.CUES.filter(c => !c.on).length} cues`]] },
  cues: { text: "Paparan: setiap isyarat yang boleh disedari oleh penerima.", facts: () => [['cues', M.CUES.length]] },
  ...Object.fromEntries(M.NIDEFFER.map(n => [n.key, { text: `${n.name}: ${n.ex}.`, facts: () => [['width', n.width], ['direction', n.dir]] }])),
  spot: { text: "Fokus perhatian, beralih antara gaya.", facts: s => [['now', M.NIDEFFER[M.cycle(s, 'nideffer', 4).k].name]] },
};
