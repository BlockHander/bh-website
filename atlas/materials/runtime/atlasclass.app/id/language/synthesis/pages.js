// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Exam facts are the CED's (Fall 2024) and the Question 1 rubric's (Fall 2019). The sample prompt, its
// six sources, every sample thesis, paragraph and the sample essay are written for Atlas and hypothetical; every number
// comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const E = M.EXAM, C = M.CHART, S = k => M.SOURCES.find(s => s.key === k);
// a quotation from the CED or the rubric, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
// an Atlas-written passage (a source, a sample paragraph), set off and labelled
const BQ = 'style="margin: 10px 0; border-left: 1px solid var(--mid); padding-left: 14px; font: 16px/1.45 var(--serif); color: var(--strong)"';
const ex = (t, label) => `<blockquote ${BQ}>${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${label}</span></blockquote>`;
const intro = s => `<i>Source ${s.key} (${s.short}). ${s.who[0].toUpperCase() + s.who.slice(1)}; ${s.where}.</i>`;
const chartTable = `<table class="data"><tr><th>rata-rata pengunjung harian</th>${C.cats.map(c => `<th>${c}</th>`).join('')}</tr><tr><td>sebelum penutupan</td>${C.before.map(v => `<td>${M.n0(v)}</td>`).join('')}</tr><tr><td>selama penutupan</td>${C.during.map(v => `<td>${M.n0(v)}</td>`).join('')}</tr><tr><td>perubahan</td>${M.CH_DIFF.map((d, i) => `<td>+${M.n0(d)} (${M.pct(M.CH_PCT[i])})</td>`).join('')}</tr></table>`;
const rowB = `<table class="data"><tr><th>poin</th><th>evidence (bukti)</th><th>commentary (komentar)</th></tr>${M.ROWB.map(b => `<tr><td>${b.pts}</td><td>${b.evid}</td><td>${b.comm}</td></tr>`).join('')}</table>`;
const timeTable = `<table class="data"><tr><th>kapan</th><th>apa</th><th>menit</th></tr>${M.PLAN.map(p => `<tr><td>${p.when}</td><td>${p.name}</td><td>${p.min}</td></tr>`).join('')}</table>`;

// the six sources of Atlas's sample prompt (all hypothetical: invented people, a made-up town, invented numbers)
const TEXT = {
  A: "I have sold hardware on Main Street for twenty-two years. My customers do not carry forty-pound bags of mulch three blocks to a parking garage. During the pilot closure, my sales fell by a fifth. The people strolling past with ice cream are pleasant to see, but they are not buying lumber. If the town makes the closure permanent, my customers will drive to the store by the highway, and they will not come back.",
  C: "When a street closes to cars, restaurants and cafés gained the most in nearly every town I studied: their customers linger. Stores that sell bulky goods are another matter. Their customers need to load a car at the door, and in several towns those stores lost sales in the first year. The towns that kept them added short-term loading spaces on side streets and a carry-to-your-car service. A car-free street is not one decision but many.",
  D: "Our drivers can serve a car-free Main Street. What we cannot do is carry a refrigerator two blocks from a legal space. If the town allows deliveries on Main Street before 10 a.m. and keeps loading zones on the side streets, our members will adjust their routes. Without those two things, deliveries will be slower and more expensive, and the shops will pay for it.",
  E: "A photograph taken on a Saturday in July during the pilot: café tables in the roadway, people walking in the middle of the street, a bike rack, and a loading-zone sign at the corner of Elm Street.",
  F: "I use a wheelchair, and for thirty years I have parked in front of the pharmacy on Main Street. During the pilot, the nearest accessible space was three blocks away, up the Elm Street hill. I am glad the street was lively. I could not get to it. If the town closes Main Street for good, it must keep accessible drop-off at each end and run a shuttle on market days. Otherwise a street “for people” will be a street for some people.",
};
const PROMPT = `${M.TOPICS[2].intro.replace(' …', '')}, turning them into space for people on foot and on bicycles. Supporters point to busier, safer streets; critics worry about shops, deliveries and residents who depend on cars.`;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Esai sintesis", sub: "Soal 1: enam sumber, posisimu",
    body: `
      <p class="lede">Soal 1 memberimu enam sumber tentang satu perdebatan dan meminta posisimu tentangnya. Sumber-sumber itu adalah buktimu; argumennya harus milikmu.</p>
      <p>Gambar adalah esai dalam miniatur. Enam sumber tergeletak di meja sebagai kartu kertas: empat teks, satu diagram, dan satu gambar. <b>Posisi</b>mu adalah pin merah. Setiap kali kamu memakai sebuah sumber untuk mendukungnya, seutas benang terentang dari kartu itu ke pin. Rubrik memerlukan sedikitnya ${E.minSources} benang, dan masing-masing harus diikat dengan penjelasanmu sendiri.</p>
      <p>Deskripsi resmi ujian: enam sumber, ${E.visual} di antaranya visual, sedikitnya satu di antaranya kuantitatif (diagram, grafik, tabel), sumber teksnya masing-masing sekitar ${E.words} kata. Kamu harus mensintesis bahan dari sedikitnya ${E.minSources}, dan mengembangkan posisimu sendiri. <b>Mensintesis</b>, dalam kata-kata CED, adalah “combine different perspectives from sources to form a support of a coherent position.”</p>
      <p>Soal ini bernilai ${E.points} poin, dinilai pada tiga baris: Baris A, tesis (0–1); Baris B, evidence dan commentary (bukti dan komentar) (0–4); Baris C, sophistication (kecanggihan) (0–1). Ketiga esai bersama-sama ${Math.round(100 * E.weight)}% dari nilai ujian.</p>
      <p>Bab ini menelusuri satu prompt buatan Atlas dari bacaan pertama sampai esai penuh, dinilai baris demi baris: prompt, jam, membaca dan memilah sumber, tesis, bukti dengan komentar, sitasi, alur penalaran, diagram, sumber yang tidak sepakat, dan tiga baris rubrik.</p>`,
    cam: { target: [ST.table + 0.6, 0.8, 0], az: -6, el: 36, dist: 56 }, lit: 'pin', look: {}, scene: 'table',
    fig: "Enam sumber, satu posisi",
  },
  {
    kicker: "Soal 1 · prompt", title: "Prompt dan rumusan tetapnya", sub: "dua celah berubah; yang lain sama setiap tahun",
    body: `
      <p class="lede">Setiap prompt sintesis dibangun dari kerangka yang sama. Hanya dua bagian yang berubah: pengantar topik, dan topik khusus yang kamu ambil posisinya.</p>
      ${q(`[Subject introduction].<br>${M.STABLE[0]}<br>${M.STABLE[1]} [specific subject from the introduction].`, "CED, kata-kata prompt yang tetap untuk Soal 1")}
      <p>Contoh dari CED sendiri mengisi celah itu dengan eminent domain (“develops your position on ${M.TOPICS[0].subject}”) dan perpustakaan umum (“${M.TOPICS[1].subject}”). Di bawah kerangka itu, prompt mencantumkan empat tugas yang sama setiap tahun: tesis dengan posisi yang dapat dipertahankan; bukti dari sedikitnya tiga sumber, dikutip sebagai Source A, Source B dan seterusnya, atau dengan keterangan dalam tanda kurung; komentar yang menjelaskan bagaimana bukti mendukung alur penalaranmu; dan tata bahasa serta tanda baca yang tepat.</p>
      <p>Karena kerangkanya tidak pernah berubah, bacalah sekali sekarang dan pakai waktumu untuk celahnya. Celah kedua adalah tugasmu: apa pun yang mengikuti “develops your position on” harus dijawab tesismu. Berikut prompt contoh dari Atlas yang dipakai sepanjang bab ini (prompt itu dan keenam sumbernya bersifat hipotetis):</p>
      ${ex(`${PROMPT}<br>${M.STABLE[0]} ${M.STABLE[1]} ${M.TOPICS[2].subject}.`, "Prompt contoh Atlas")}
      <p>Perhatikan apa yang diminta “develops your position on whether towns should close their main streets to cars”: ya, tidak, atau ya atau tidak bersyarat, yang diargumentasikan. Prompt itu tidak memintamu menjelaskan perdebatannya.</p>`,
    cam: { target: [ST.prompt + 0.8, 5.6, 0], az: -8, el: 6, dist: 46 }, lit: 'slots', look: {}, scene: 'prompt',
    fig: "Kerangka yang sama, celah baru",
  },
  {
    kicker: "Soal 1 · jam", title: "Lima belas menit untuk membaca, empat puluh untuk menulis", sub: "masa membaca, dan rencana untuk esai",
    body: `
      <p class="lede">Bagian II berlangsung ${E.sectionMin / 60 | 0} jam ${E.sectionMin % 60} menit untuk tiga esai, dan itu mencakup <b>masa membaca</b> ${E.readingMin} menit. CED menyarankan sekitar ${E.perEssay} menit per esai.</p>
      <p>${E.readingMin} + ${E.essays} × ${E.perEssay} = ${E.readingMin + E.essays * E.perEssay} menit: bagian itu persis masa membaca dan tiga esai. Sintesis adalah bacaan terpanjang dalam ujian (empat teks sekitar ${E.words} kata, sebuah diagram, dan sebuah gambar), sehingga masa membaca adalah waktu yang wajar untuk membaca sumber-sumbernya. Gambar menjalankan bagian itu sebagai satu pita dengan jam, dan rencana untuk Soal 1 di bawahnya:</p>
      ${timeTable}
      <p>Ini rencana yang disarankan Atlas, bukan aturan; kamu mengatur waktumu sendiri di antara tiga esai. Yang dilindunginya:</p>
      <ul>
        <li><b>Baca dengan pensil.</b> Untuk tiap sumber, catat klaimnya dalam beberapa kata, sikapnya terhadap prompt, dan satu baris atau angka yang mungkin kamu pakai.</li>
        <li><b>Putuskan sebelum menulis.</b> Lima menit untuk memilih posisi dan tiga alasan menghemat dua puluh menit esai yang berubah pikiran di tengah jalan.</li>
        <li><b>Baca ulang sesuai rubrik.</b> Apakah setiap paragraf isi mengutip sumber dan menjelaskannya? Apakah sedikitnya tiga sumber dikutip dengan huruf atau keterangan?</li>
      </ul>
      <p>Jika waktu mepet, satu paragraf selesai dengan komentar lebih berharga daripada dua ringkasan tambahan.</p>`,
    cam: { target: [ST.timing, 1.2, 0.4], az: -4, el: 32, dist: 50 }, lit: 'plan', look: {}, scene: 'timing',
    fig: "Bagian itu pada satu jam",
  },
  {
    kicker: "Soal 1 · membaca sumber", title: "Enam sumber, dibaca dari atas", sub: "baris pengantar: siapa, di mana, dan mengapa",
    body: `
      <p class="lede">Prompt menyuruhmu membaca “the introductory information for each source.” Itu hal pertama yang dibaca pada setiap sumber, dan yang paling jarang dimanfaatkan.</p>
      <p>Setiap sumber dibuka dengan baris yang memberi tahu siapa yang menulis atau membuatnya, di mana muncul, dan kapan. Baris itu adalah buktimu tentang bukti. Pada gambar, setiap kartu terangkat bergantian dan baris pengantarnya dibaca lebih dulu. Keenam sumber Atlas (hipotetis):</p>
      <ul>${M.SOURCES.map(s => `<li>Source ${s.key} (${s.kind === 'text' ? 'text' : s.kind === 'chart' ? 'chart' : 'image'}): ${s.who}; ${s.where}.</li>`).join('')}</ul>
      <p>Bacalah semuanya secara retoris: siapa yang berbicara, kepada siapa, dan dengan kepentingan apa atas hasilnya? CED tegas soal ini.</p>
      <ul>
        <li>Beberapa sumber lebih andal atau kredibel daripada yang lain. Seorang perencana yang meneliti banyak kota (Source C) tahu lebih banyak daripada satu musim pemilik toko (Source A); satu pemilik mengenal tokonya sendiri lebih baik daripada siapa pun.</li>
        <li>Argumen terkuat mengenali dan mengakui <b>bias dan keterbatasan</b> sumbernya dan memperhitungkannya. Kantor pariwisata (Source E) ingin kota tampak bagus, dan memilih hari Sabtu di musim panas; Kantor Perencanaan (Source B) menjalankan uji coba yang dilaporkannya.</li>
        <li>Sejauh mana sebuah sumber mempertimbangkan posisi lain mencerminkan <b>bias</b>nya. Okafor (Source A) tidak pernah menyebut belanja para pengunjung; Lin (Source C) menimbang pihak yang menang dan kalah.</li>
      </ul>
      <p>Bias bukan alasan untuk membuang sebuah sumber. Itu alasan untuk menyatakan apa yang dapat dan tidak dapat ditunjukkannya, yaitu jenis komentar yang dihargai rubrik.</p>
      ${ex(TEXT.A, intro(S('A')))}
      ${ex(TEXT.C, intro(S('C')))}
      ${ex(TEXT.D, intro(S('D')))}
      ${ex(TEXT.E, intro(S('E')))}
      ${ex(TEXT.F, intro(S('F')))}
      <p>Source B adalah diagram; angkanya ada di halaman tentang membaca sumber kuantitatif.</p>`,
    cam: { target: [ST.sources, 2.6, 0], az: -4, el: 8, dist: 60 }, lit: 'reading', look: {}, scene: 'sources',
    fig: "Baca baris teratas lebih dulu",
  },
  {
    kicker: "Soal 1 · memilah sumber", title: "Mendukung, memperumit, menantang", sub: "di mana tiap sumber berdiri, dan dari mana",
    body: `
      <p class="lede">Sebelum mengambil posisi, pilah sumber terhadap posisi sementara. Bukti dan sumber akan mendukung, melengkapi, atau bertentangan dengan sebuah tesis.</p>
      <p>Cobalah posisi “close Main Street.” Pada gambar, keenam kartu meluncur ke tiga tumpukan:</p>
      <table class="data"><tr><th>tumpukan</th><th>sumber</th></tr>${['for', 'complicates', 'against'].map(st => `<tr><td>${M.STANCE[st]}</td><td>${M.SOURCES.filter(s => s.stance === st).map(s => `${s.key} (${s.short})`).join(', ')}</td></tr>`).join('')}</table>
      <p>Tumpukan tengah adalah yang terkaya. Lin (Source C) dan Hale (Source D) tidak mengatakan ya atau tidak; mereka mengatakan <i>ya, jika</i>. Syarat-syarat itulah tempat sebuah esai menemukan sesuatu untuk dikatakan di luar “it is good” atau “it is bad.”</p>
      <p><b>Posisi</b> dan <b>perspektif</b> berbeda. Okafor (Source A) dan Abernathy (Source F) sama-sama menentang penutupan, tetapi dari perspektif yang berbeda: pemilik toko yang cemas soal penjualan, dan warga yang sama sekali tidak bisa mencapai jalan itu. Sumber dengan posisi yang sama dapat memberimu dua alasan berbeda, dan dua jawaban berbeda.</p>
      <p>Pemilahan ini juga menguji posisi sementaramu. Jika tumpukan yang menentangmu lebih berat dari dugaanmu, ubahlah: CED mencatat bahwa bukti baru mungkin mengharuskan revisi tesis atau alur penalaran. Esai yang memasuki percakapan menanggapi posisi yang sudah diargumenkan, bukan mengabaikan tumpukan yang tidak disetujuinya.</p>
      <p>Tidak ada tumpukan yang benar untuk dijadikan titik tolak. Esai yang dapat dipertahankan bisa berargumen untuk menutup, menentang, atau menutup dengan syarat, selama sumber memberinya bukti.</p>`,
    cam: { target: [ST.sort, 0.4, 0.2], az: -4, el: 42, dist: 60 }, lit: 'sorted', look: {}, scene: 'sort',
    fig: "Tiga tumpukan",
  },
  {
    kicker: "Soal 1 · baris rubrik A", title: "Mengambil posisi", sub: "Baris A, tesis: satu poin",
    body: `
      <p class="lede">Baris A memberi satu poin untuk tesis yang “responds to the prompt with a thesis that presents a defensible position.” Kebanyakan poin yang hilang di sini hilang dengan tiga cara yang sama.</p>
      <p>Gambar mencoba tiga tesis yang dimaksudkan pada pertanyaan yang sama. Hanya satu yang membuat pin berdiri.</p>
      <ul>${M.THESES.map(t => `<li><i>${t.name}</i> (${t.pts} ${t.pts === 1 ? 'point' : 'points'}): “${t.text}”</li>`).join('')}</ul>
      <p>Aturan keputusan rubrik menyatakan respons tidak mendapat poin jika:</p>
      <ul>
        <li>hanya mengulang prompt;</li>
        <li>tidak mengambil posisi, atau posisinya kabur atau harus ditebak;</li>
        <li>berkelit atau hanya meringkas argumen orang lain tetapi bukan argumen siswa (“some people say it’s good, some people say it’s bad”);</li>
        <li>menyatakan fakta yang jelas alih-alih membuat klaim yang perlu dibela (“Millbrook closed Main Street for one summer.”).</li>
      </ul>
      <p>Tesis yang <b>dapat dipertahankan</b> adalah tesis yang bisa dibantah pembaca yang masuk akal, dan yang didukung sumber dengan bukti minimal. Kamu tidak perlu mengutip bukti itu dalam tesisnya sendiri.</p>
      <p>Catatan rubrik lainnya, yang perlu diketahui persis:</p>
      <ul>
        <li>Tesis boleh lebih dari satu kalimat, jika kalimat-kalimatnya berdekatan, dan boleh berada di mana saja dalam respons. Tetap taruh di akhir paragraf pertama, tempat pembaca mencarinya.</li>
        <li>Tesis boleh mempratinjau alur penalaran, tetapi tidak harus; tesis tidak perlu mendaftar poin-poin yang akan datang.</li>
        <li>Poin diberikan untuk tesisnya, terlepas dari apakah sisa esai mendukungnya.</li>
      </ul>
      <p>Posisi yang dikualifikasi (“close it, but only once …”) tetap sebuah posisi, dan sering lebih kuat. Posisi tanpa pihak sama sekali bukan.</p>`,
    cam: { target: [ST.pin, 1.6, 0], az: -10, el: 24, dist: 30 }, lit: 'thesis', look: {}, scene: 'pin',
    fig: "Pin yang berdiri",
  },
  {
    kicker: "Soal 1 · bukti dan komentar", title: "Bukti, bukan ringkasan", sub: "sebuah sumber bertahan hanya jika kamu mengikatnya pada klaimmu",
    body: `
      <p class="lede">Sebuah sumber bukanlah argumen. Ia menjadi bukti ketika kamu menjelaskan apa yang ditunjukkannya dan mengapa itu mendukung klaimmu. Penjelasan itu adalah <b>komentar</b> (commentary).</p>
      <p>Pada gambar, benang dari Source B menggantung longgar di bawah klaim yang jatuh: itu ringkasan. Lalu komentar (simpul merah) mengikatnya, dan klaim berdiri. Menurut CED: penggunaan bukti yang efektif memakai komentar untuk membangun hubungan logis antara bukti dan klaim yang didukungnya. Penulis memperkenalkan bahan sumber dengan memakai komentar untuk memadukannya ke dalam alur penalarannya.</p>
      ${ex("Source B is a chart from the Planning Office. It shows visitors on Main Street before and during the closure. On weekends, there were more visitors during the closure.", "draf siswa, ringkasan (ditulis untuk Atlas)")}
      ${ex(`The closure brought people downtown even on ordinary days: average weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} (Source B), a ${M.pct(M.CH_PCT[0])} increase that festival weekends cannot explain. A street that draws more people on a Tuesday is a street more shops can live on.`, "bukti yang sama dengan komentar (ditulis untuk Atlas)")}
      <p>Versi kedua melakukan tiga hal yang tidak dilakukan versi pertama:</p>
      <ul>
        <li>Dibuka dengan <b>klaimnya sendiri</b>, bukan sumbernya: pembaca tahu mengapa angka itu ada.</li>
        <li>Memilih <b>rincian spesifik</b> yang penting (hari kerja, persentasenya), alih-alih mendeskripsikan diagram.</li>
        <li>Diakhiri dengan menyatakan <b>apa arti bukti itu</b> bagi argumen.</li>
      </ul>
      <p>Uji yang berguna: tutupi kalimat sumbernya. Jika sisanya tidak mengatakan apa-apa, paragraf itu seluruhnya ringkasan. Sintesis, dalam kata-kata CED, menuntut pertimbangan, penjelasan, dan pemaduan argumen orang lain ke dalam argumen sendiri.</p>`,
    cam: { target: [ST.threads, 2.4, 0], az: -6, el: 12, dist: 34 }, lit: 'commentary', look: {}, scene: 'threads',
    fig: "Komentar mengikat benang",
  },
  {
    kicker: "Soal 1 · sitasi", title: "Mengutip sumber", sub: "Source C, atau keterangan dalam tanda kurung",
    body: `
      <p class="lede">Setiap pemakaian sebuah sumber memerlukan sitasi, entah kamu mengutipnya, memparafrasekannya, atau meringkasnya. Penulis harus mengakui kata-kata, gagasan, gambar, dan karya orang lain.</p>
      <p>Prompt membolehkan dua bentuk: “Sources may be cited as Source A, Source B, etc., or by using the description in parentheses.” Keterangannya adalah label dalam tanda kurung pada daftar sumber, seperti (Lin article). Keduanya boleh; pilih satu dan konsisten.</p>
      <p>Tiga cara membawa sebuah sumber masuk, masing-masing tetap disitasi (gambar menggilirnya):</p>
      <ul>${M.CITE.map(c => `<li><b>${c.name[0].toUpperCase() + c.name.slice(1)}</b>: ${c.ex}</li>`).join('')}</ul>
      <ul>
        <li><b>Kutip</b> ketika kata-kata persisnya penting: frasa yang mencolok, atau klaim yang ingin kamu tunjukkan benar-benar dibuat sumber itu. Buat kutipan pendek dan sesuaikan ke dalam kalimatmu sendiri.</li>
        <li><b>Parafrasakan</b> ketika gagasannya lebih penting daripada kata-katanya. Itu tetap gagasan sumber: sitasi.</li>
        <li><b>Ringkas</b> untuk memperkenalkan sumber dalam satu klausa, lalu pakai kalimatmu untuk apa artinya.</li>
      </ul>
      <p>Sebut pembicaranya bila membantu argumen: “Okafor, who has sold hardware on Main Street for twenty-two years, …” mengubah baris pengantar menjadi bukti kredibilitas. Menyitasi gambar sama saja: “the tourism office’s photograph (Source E) shows …”.</p>
      <p>Rubrik menghitung sumber untuk Baris B, jadi buat setiap sumber yang kamu pakai terlihat. Parafrasa tanpa sitasi adalah sumber yang tidak dapat dihitung pembaca.</p>`,
    cam: { target: [ST.cite + 0.6, 1.0, 0], az: -6, el: 22, dist: 38 }, lit: 'tag', look: {}, scene: 'cite',
    fig: "Kutip, parafrasakan, ringkas: sitasi",
  },
  {
    kicker: "Soal 1 · alur penalaran", title: "Sedikitnya tiga sumber, satu alur penalaran", sub: "klaim yang menuntun, langkah demi langkah, ke tesis",
    body: `
      <p class="lede">Baris B menghargai <b>alur penalaran</b> (line of reasoning): urutan klaim, masing-masing didukung bukti, yang bersama-sama menuntun ke tesis. Tiga sumber adalah minimumnya; alur itu tujuannya.</p>
      <p>Pada gambar, setiap klaim adalah batu pijakan menuju tesis, dan masing-masing ditopang benang dari dua sumber. Jumlah sumber mencapai ${E.minSources} di tengah jalan; alur belum selesai sampai setiap klaim tertopang. Rencana esai contoh:</p>
      <ol>${M.CLAIMS.map(c => `<li>${c.name[0].toUpperCase() + c.name.slice(1)}: Sumber ${c.src.join(' and ')}.</li>`).join('')}</ol>
      <p>Saat mensintesis, penulis menarik argumen dari banyak sumber, memilih informasi yang paling relevan secara strategis, dan memadukan bahan sumber yang tepat dan spesifik sebagai bagian dari argumennya sendiri. Artinya:</p>
      <ul>
        <li><b>Susun per klaim, bukan per sumber.</b> Satu paragraf per sumber (“Source A says … Source B says …”) adalah tur sumber. Satu paragraf per klaim, dengan dua sumber saling bercakap, adalah sintesis.</li>
        <li><b>Pakai sumber-sumber bersama.</b> Batu kedua pada gambar memasangkan sumber yang menantang posisi (A) dengan yang menjawabnya (C). Sumber yang sepakat, tidak sepakat, atau saling mengualifikasi dalam satu paragraf adalah sintesis yang paling jelas.</li>
        <li><b>Urutkan klaim.</b> Rencana bergerak dari alasan untuk menutup, ke biayanya, ke syarat yang menjawab biaya itu. Setiap klaim memerlukan yang sebelumnya.</li>
        <li><b>Pakai yang kamu perlukan.</b> Keenam sumber tidak wajib dipakai semua. Tiga yang dipakai dengan baik mengalahkan enam yang sekadar disebut.</li>
      </ul>
      <p>Transisi membawa alurnya: “More visitors do not mean every shop gains.” “The same is true of access.” Masing-masing menyatakan hubungan klaim berikutnya dengan yang terakhir.</p>`,
    cam: { target: [ST.line, 1.4, -0.8], az: -8, el: 32, dist: 60 }, lit: 'linereason', look: {}, scene: 'line',
    fig: "Setiap batu tertopang",
  },
  {
    kicker: "Soal 1 · sumber kuantitatif", title: "Membaca diagram", sub: "apa yang diukurnya, apa yang ditunjukkannya, dan apa yang tidak",
    body: `
      <p class="lede">Sedikitnya satu sumber bersifat kuantitatif: diagram, grafik, atau tabel. Bacalah seperti kamu membaca teks: siapa yang membuatnya, apa klaimnya, dan apa yang dapat dan tidak dapat didukung angkanya.</p>
      ${ex(chartTable, `<i>Source B (${S('B').short}). Adapted from a report by the Millbrook Office of Planning, which ran the summer pilot. Visitors were counted by sensors at both ends of Main Street.</i> (hypothetical)`)}
      <p>Bacalah berurutan:</p>
      <ul>
        <li><b>Judul dan sumbu.</b> Diagram ini menghitung <i>pengunjung</i>, orang yang ada di jalan. Ia tidak mengukur penjualan, atau siapa yang berbelanja.</li>
        <li><b>Perbandingan.</b> Sebelum melawan selama, untuk hari kerja dan akhir pekan secara terpisah.</li>
        <li><b>Lakukan hitungannya.</b> Hari kerja: ${M.n0(C.during[0])} − ${M.n0(C.before[0])} = ${M.n0(M.CH_DIFF[0])}, yaitu ${M.n0(M.CH_DIFF[0])} ÷ ${M.n0(C.before[0])} = ${M.pct(M.CH_PCT[0])}. Akhir pekan: ${M.n0(C.during[1])} − ${M.n0(C.before[1])} = ${M.n0(M.CH_DIFF[1])}, atau ${M.pct(M.CH_PCT[1])}. Kenaikan akhir pekan lebih besar baik dalam jumlah orang maupun persen, tetapi bukan “double.”</li>
        <li><b>Keterbatasannya.</b> Satu musim panas, dari kantor yang menjalankan uji coba. Musim panas mungkin memang ramai; diagram tidak memiliki jalan pembanding.</li>
      </ul>
      <p>Lalu pakai sebagai bukti, dengan komentar, dan jaga klaim tetap dalam batas apa yang ditunjukkannya:</p>
      ${ex(`Weekday visitors rose ${M.pct(M.CH_PCT[0])} during the closure (Source B), so the street drew people on ordinary days, not just weekends; whether those people spent money in every shop is a question the chart cannot answer, and Okafor’s falling sales suggest they did not.`, 'Atlas-written')}
      <p>Melebih-lebihkan klaim dari diagram (“the closure doubled business”) adalah cara paling umum menyalahgunakannya. Klaim kecil yang benar adalah bukti yang lebih baik daripada klaim besar yang salah.</p>`,
    cam: { target: [ST.chart + 0.6, 3.4, 0], az: -4, el: 6, dist: 36 }, lit: 'diff', look: {}, scene: 'chart',
    fig: "Sebelum dan selama",
  },
  {
    kicker: "Soal 1 · sumber yang tidak sepakat", title: "Konsesi dan sanggahan", sub: "akui yang benar, lalu jawab sisanya dengan sumber",
    body: `
      <p class="lede">Sumber-sumber akan tidak sepakat, dan esai terkuat memanfaatkannya. Penulis meningkatkan kredibilitasnya ketika membantah, menyanggah, atau mengakui argumen yang berlawanan dan bukti yang bertentangan.</p>
      <p>CED mendefinisikan kedua langkah itu:</p>
      <ul>
        <li><b>Mengakui</b> (concede) berarti menerima seluruh atau sebagian klaim yang bersaing sebagai benar, menyetujui bahwa klaim itu benar dalam keadaan lain, atau mengakui keterbatasan argumenmu sendiri.</li>
        <li><b>Menyanggah</b> (rebut) berarti menawarkan perspektif yang berlawanan atas suatu argumen dan buktinya, atau menyajikan bukti alternatif yang menunjukkan seluruh atau sebagian klaim yang bersaing tidak sahih.</li>
      </ul>
      <p>Pada gambar, Source A mendorong klaimmu dan klaim itu miring. Kamu mengakui sebagian (baji: <i>for most shops</i>), dan Source C mendorong balik. Klaim berdiri lagi, lebih sempit dan lebih mantap.</p>
      ${ex(`Okafor’s loss is real: her sales “fell by a fifth” during the pilot (Source A). But Lin found the same pattern elsewhere and the fix for it: towns that kept their bulky-goods stores “added short-term loading spaces on side streets” (Source C). The problem is not the closure but a closure without loading.`, "ditulis Atlas: akui, lalu sanggah dengan sumber")}
      <p>Tiga hal yang perlu diperhatikan:</p>
      <ul>
        <li>Pengakuannya <b>spesifik</b> dan disitasi, bukan “some may disagree” yang kabur.</li>
        <li>Sanggahannya memakai <b>sumber lain</b>, sehingga keduanya saling bercakap: sintesis.</li>
        <li>Klaimnya keluar <b>terkualifikasi</b>. Argumen adalah bagian dari wacana yang berlangsung, sehingga yang efektif sering menghindari istilah mutlak; pewatas seperti <i>most</i>, <i>often</i>, <i>only if</i> membatasi klaim pada apa yang didukung bukti.</li>
      </ul>`,
    cam: { target: [ST.counter, 2.6, 0], az: -6, el: 10, dist: 40 }, lit: 'concede', look: {}, scene: 'counter',
    fig: "Akui, lalu sanggah",
  },
  {
    kicker: "Soal 1 · baris rubrik B", title: "Baris B, langkah demi langkah", sub: "bukti dan komentar: 0 sampai 4 poin",
    body: `
      <p class="lede">Baris B bernilai empat dari enam poin. Setiap langkah naik memerlukan lebih banyak sumber dan, terutama, komentar yang lebih baik.</p>
      ${rowB}
      <p>Baris B menilai seluruh esai; di sini satu paragraf buatan Atlas menaiki tangga agar kamu melihat tiap langkahnya. (Tulisan dengan kesalahan yang mengganggu komunikasi tidak bisa meraih poin keempat.)</p>
      ${ex("Closing Main Street is a good idea because it makes the town better. A better town is good for everyone, so Millbrook should do it.", "0: mengulang tesis; tanpa sumber")}
      ${ex("Source B is a chart about how many people visited Main Street before and during the closure. Source E is a photograph of the street with people and tables. These sources are about the closure.", "1: dua sumber, diringkas")}
      ${ex("Source B shows that more people visited during the closure. Source C says restaurants did well. Source E shows people at tables. This proves that closing the street is good, because people like it.", "2: tiga sumber; penjelasan simplistis, tanpa alur penalaran")}
      ${ex(`Closing Main Street brings people downtown. Weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} during the pilot (Source B), and the tourism photo shows tables and crowds in the roadway (Source E). Lin found that restaurants and cafés “gained the most” (Source C). More people on the street means more customers for the town’s businesses.`, "3: bukti spesifik dari tiga sumber untuk klaim; menjelaskan sebagian")}
      ${ex(`Closing Main Street brings people downtown, and the kind of visit it brings matters. Weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} during the pilot (Source B), a ${M.pct(M.CH_PCT[0])} rise on ordinary days, not only on busy weekends. The tourism photo shows why: with the cars gone, the roadway becomes space to sit, and café tables fill it (Source E). That is where Lin found the gains, since restaurants and cafés “gained the most” (Source C) because their customers linger. The closure rewards the businesses people stay in, which is the case for closing the street, and also the first sign of who it may leave behind.`, "4: setiap bukti dijelaskan, dan paragraf menuntun ke klaim berikutnya")}
      <p>Dari 3 ke 4, buktinya nyaris tidak berubah; komentarnya yang berubah. Paragraf 3 berakhir pada generalisasi (“more customers for the town’s businesses”) yang dibantah Source C miliknya sendiri. Paragraf 4 menjelaskan tiap rincian dan mengarahkan paragraf ke klaim berikutnya.</p>`,
    cam: { target: [ST.stair, 2.6, 0], az: -18, el: 14, dist: 36 }, lit: 'climber', look: {}, scene: 'stair',
    fig: "Baris B, 0 sampai 4",
  },
  {
    kicker: "Soal 1 · baris rubrik C", title: "Sofistikasi", sub: "Baris C: satu poin untuk kompleksitas yang menjadi bagian argumen",
    body: `
      <p class="lede">Baris C memberi satu poin untuk “sophistication of thought and/or a complex understanding of the rhetorical situation.” Poin ini diraih oleh argumen secara keseluruhan, bukan oleh sebuah frasa.</p>
      <p>Aturan keputusan rubrik untuk esai sintesis mencantumkan empat cara meraihnya:</p>
      <ol>${M.ROWC.map(r => `<li>${r[0].toUpperCase() + r.slice(1)}.</li>`).join('')}</ol>
      <p>Dua yang pertama paling andal dalam esai sintesis. Pada gambar, posisi berada di antara dua sumber yang saling menarik (lebih banyak pengunjung, Source B; tidak ada jalan masuk, Source F), dan cincin konteks yang lebih luas melebar di sekeliling keduanya: pertanyaan tentang untuk siapa jalan umum itu.</p>
      <p>Respons <i>tidak</i> mendapat poin bila:</p>
      <ul>
        <li>berusaha menempatkan dalam konteks, tetapi terutama dengan generalisasi yang menyapu (“Throughout history, people have always loved walking”);</li>
        <li>hanya mengisyaratkan atau menyinggung argumen lain;</li>
        <li>memakai kalimat atau kosakata rumit yang tidak memperkuat argumen.</li>
      </ul>
      <p>Dan catatan rubrik: poin hanya diberikan bila sophistication (kecanggihan) menjadi bagian dari argumen siswa, bukan sekadar frasa atau rujukan. Satu “however” di kesimpulan bukan argumen yang bernuansa; posisi yang dibangun dari ketegangan itu, dan dikualifikasi olehnya di setiap paragraf, adalah argumen yang bernuansa.</p>
      <p>Kurangnya pemahaman akan kerumitan suatu isu menghasilkan penyederhanaan berlebihan. Sophistication adalah kebalikannya: melihat bahwa pengunjung di Source B dan warga di Source F sama-sama nyata, dan berargumen untuk jalan yang menjawab keduanya. Itu juga <b>keterbatasan</b>: menyatakan apa yang tidak dapat dibuktikan sumber terbaikmu.</p>`,
    cam: { target: [ST.context, 1.4, 0.6], az: -6, el: 34, dist: 56 }, lit: 'tension', look: {}, scene: 'context',
    fig: "Ketegangan, dalam konteks",
  },
  {
    kicker: "Soal 1 · esai penuh", title: "Sebuah esai contoh, dinilai", sub: "Prompt Atlas, satu esai, baris demi baris",
    body: `
      <p class="lede">Esai buatan Atlas untuk prompt Main Street, sekitar 450 kata, panjang yang bisa dicapai respons kuat dalam 40 menit. Lalu nilainya, baris demi baris.</p>
      ${ex("Every town’s main street was built for a purpose, and for most of the last century that purpose was the car. Millbrook’s summer pilot suggests the street can serve more people with the cars gone. <u>The town should close Main Street to cars for good, but only if it builds in the access that deliveries and residents with disabilities need; without that, the closure trades one group of users for another.</u>", "paragraf 1")}
      ${ex(`The strongest case for closing the street is that people come. During the pilot, average weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} and weekend visitors from ${M.n0(C.before[1])} to ${M.n0(C.during[1])} (Source B), an increase of more than a third on weekends. The tourism office’s photograph shows what those numbers looked like: café tables in the roadway and a crowd on foot (Source E). Both sources come from offices that want the pilot to look good, and the photo was taken on a summer Saturday, the busiest day there is. But a count is still a count, and a ${M.pct(M.CH_PCT[0])} rise on ordinary weekdays means the street drew people who were not there before. A main street that more people visit is doing its job better.`, "paragraf 2")}
      ${ex("More visitors do not mean every shop gains. Dana Okafor, who has sold hardware on Main Street for twenty-two years, writes that her sales “fell by a fifth” because her customers “do not carry forty-pound bags of mulch three blocks” (Source A). Her loss is real, and Priya Lin’s research confirms the pattern: restaurants and cafés “gained the most,” while stores selling bulky goods “lost sales in the first year” (Source C). Yet Lin also reports what fixed it: towns that kept such stores “added short-term loading spaces on side streets.” Okafor’s problem is not the closure itself but a closure without loading, and that is a problem the town can solve.", "paragraf 3")}
      ${ex("The same is true of access. The delivery drivers’ association says its members “can serve a car-free Main Street” if deliveries are allowed “before 10 a.m.” and side-street loading zones stay (Source D). Ruth Abernathy, who uses a wheelchair, found the nearest accessible space “three blocks away, up the Elm Street hill”; she was glad the street was lively but “could not get to it” (Source F). Her warning, that a street “for people” can become “a street for some people,” names the real risk. Drop-off points at each end and a market-day shuttle are small costs next to the business a busy street brings.", "paragraf 4")}
      ${ex("The question, then, is not whether cars or people own Main Street, but whether everyone can still reach it. Millbrook should close it, and should judge the closure by the people who could not come before: the shopper with a bag of mulch, the driver with a refrigerator, the woman in the wheelchair.", "paragraf 5")}
      <table class="data"><tr><th>baris</th><th>skor</th><th>alasan</th></tr>
        <tr><td>A tesis</td><td>1 dari 1</td><td>Kalimat bergaris bawah mengambil posisi yang dapat dipertahankan dan terkualifikasi (tutup, hanya dengan akses) yang didukung sumber dan bisa dibantah pembaca. Itu bukan pengulangan dan bukan “some say.”</td></tr>
        <tr><td>B bukti dan komentar</td><td>4 dari 4</td><td>Keenam sumber dikutip; sedikitnya tiga diwajibkan. Setiap paragraf isi membuat satu klaim, memberi bukti spesifik (angka, frasa kutipan), dan menjelaskannya. Klaim-klaimnya membentuk alur: orang datang; keuntungannya tidak merata, tetapi bisa diperbaiki; akses harus dibangun sejak awal.</td></tr>
        <tr><td>C sophistication (kecanggihan)</td><td>1 dari 1</td><td>Esai menelusuri ketegangan antarsumber sepanjang tulisan (pengunjung melawan akses, Okafor melawan Lin), menyebut keterbatasan bukti terbaiknya sendiri (siapa yang membuat Source B dan E, dan kapan), dan menempatkan perdebatan dalam pertanyaan yang lebih luas: untuk siapa jalan umum itu.</td></tr></table>
      <p>${M.EXAM.points} dari ${M.EXAM.points}. Perhatikan apa yang tidak dilakukannya: tidak meringkas sumber secara berurutan, tidak mengklaim lebih dari yang ditunjukkan diagram, dan tidak pernah membiarkan kutipan tanpa kalimat tentang artinya.</p>`,
    cam: { target: [ST.table + 2.4, 1.4, 0], az: -8, el: 32, dist: 62 }, lit: 'score', look: { score: 1 }, scene: 'table',
    fig: "Enam dari enam",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const srcFacts = s => [['who', s.who], ['where', s.where], ['kind', s.kind], ['stance', M.STANCE[s.stance]], ['says', s.gist]];
export const PLATES = {
  tablesrc: { text: "Keenam sumber pada prompt contoh Atlas, semuanya hipotetis: empat teks, satu diagram (Source B), dan satu gambar (Source E).", facts: () => [['texts', "A, C, D, F"], ['visual', "B (kuantitatif), E"], ["kutip sedikitnya", `${E.minSources}`]] },
  pin: { text: "Posisimu: klaim yang dibela esai. Setiap bukti terikat padanya.", facts: () => [["Baris A", "posisi yang dapat dipertahankan, 1 poin"]] },
  threads6: { text: "Satu benang untuk setiap sumber yang dipakai sebagai bukti. Pita atas rubrik memerlukan bukti spesifik dari sedikitnya tiga.", facts: s => [['threads', `${M.tableN(M.U(s, 'table'))} of ${M.SOURCES.length}`], ['needed', `${E.minSources}`]] },
  score: { text: "Skor esai contoh, satu kubus per poin.", facts: () => [["Baris A", "1 dari 1"], ["Baris B", "4 dari 4"], ["Baris C", "1 dari 1"], ['total', `${E.points} of ${E.points}`]] },
  sheet: { text: "Kata-kata yang tetap: kerangka setiap prompt sintesis, sama setiap tahun.", facts: () => [['always', M.STABLE[0]], ['then', `${M.STABLE[1]} …`]] },
  slots: { text: "Dua celah yang berubah: pengantar topik (biru), dan topik khusus yang harus dijawab posisimu (merah).", facts: s => { const t = M.TOPICS[M.promptAt(s).k]; return [['now', t.from], ["position on", t.subject]]; } },
  section: { text: `Bagian II: ${E.sectionMin} menit untuk tiga esai, termasuk masa membaca ${E.readingMin} menit.`, facts: () => [["per esai", `sekitar ${E.perEssay} menit (CED)`], ['weight', `${Math.round(100 * E.weight)}% dari ujian`]] },
  plan: { text: "Rencana yang disarankan Atlas untuk Soal 1: baca pada masa membaca, lalu rencana singkat, isi, dan baca ulang.", facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "Jam, menyapu seluruh bagian.", facts: s => { const m = M.timeMin(M.U(s, 'timing')); return [['minute', `${Math.floor(m)} of ${E.sectionMin}`], ['doing', M.planAt(m)]]; } },
  ...Object.fromEntries(M.SOURCES.map(s => [`src${s.key}`, { text: `Source ${s.key}, dibaca dari baris pengantarnya (hipotetis).`, facts: () => srcFacts(s) }])),
  reading: { text: "Baris pengantar: siapa yang membuat sumber, di mana muncul, dan karenanya kepentingan apa yang mungkin dimilikinya.", facts: s => { const t = M.SOURCES[M.srcAt(s).k]; return [['source', t.key], ['who', t.who], ['where', t.where]]; } },
  trays: { text: "Tiga tumpukan terhadap posisi sementara: mendukung, memperumit, menantang.", facts: () => ['for', 'complicates', 'against'].map(st => [M.STANCE[st], M.SOURCES.filter(s => s.stance === st).map(s => s.key).join(', ')]) },
  position2: { text: "Posisi sementara untuk memilah sumber. Bisa berubah setelah sumber dipilah.", facts: () => [['position', "close Main Street to cars"]] },
  sorted: { text: "Keenam sumber, masing-masing ditempatkan menurut sikapnya. Source A dan F memiliki posisi yang sama dari perspektif berbeda.", facts: () => M.SOURCES.map(s => [`Source ${s.key}`, M.STANCE[s.stance]]) },
  board: { text: "Pertanyaan yang diajukan prompt: apakah kota harus menutup jalan utamanya untuk mobil.", facts: () => [["jawablah", "ya, tidak, atau ya/tidak dengan syarat"]] },
  thesis: { text: "Tesis yang dimaksudkan. Pengulangan terbaring datar; “some say, others say” bimbang di antara dua tempat; posisi yang dapat dipertahankan berdiri.", facts: s => { const t = M.THESES[M.pinAt(s).k]; return [['now', t.name], ['thesis', t.text], ["Baris A", `${t.pts}`]]; } },
  srcB2: { text: "Source B, diagram Kantor Perencanaan, yang akan dipakai sebagai bukti.", facts: () => srcFacts(S('B')) },
  claim: { text: "Klaimmu: alasan bagi posisimu. Ia berdiri hanya bila bukti terikat padanya.", facts: () => [['claim', "the closure brings people downtown"]] },
  evthread: { text: "Bukti. Diringkas tanpa komentar, ia menggantung longgar: dekat klaim tetapi tidak menopangnya.", facts: s => [['now', M.threadsU(M.U(s, 'threads')).tie < 0.5 ? 'summary' : "diikat dengan komentar"]] },
  commentary: { text: "Komentar: penjelasanmu tentang apa yang ditunjukkan bukti dan mengapa itu mendukung klaim.", facts: () => [['CED', "membangun hubungan logis antara bukti dan klaim"]] },
  sentence: { text: "Kalimatmu: kata-katamu sendiri membawa kata-kata sumber.", facts: () => [['rule', "setiap pemakaian sumber disitasi"]] },
  borrowed: { text: "Bagian dari sumber: kutipan (kata-kata persis), parafrasa (gagasannya dengan kata-katamu), atau ringkasan (poin utamanya, dipadatkan).", facts: s => { const c = M.CITE[M.citeAt(s).k]; return [['now', c.name], ['example', c.ex]]; } },
  tag: { text: "Sitasi: Source C, atau keterangan dalam tanda kurung, (Lin article).", facts: s => [['now', M.CITE[M.citeAt(s).k].tag]] },
  cards6: { text: "Keenam sumber. Alur penalaran memakai yang diperlukannya: sedikitnya tiga.", facts: s => [["sejauh ini dikutip", `${M.lineSources(M.U(s, 'line'))}`]] },
  linereason: { text: "Alur penalaran: tiga klaim, masing-masing menuntun ke yang berikutnya, masing-masing ditopang dua sumber.", facts: () => M.CLAIMS.map((c, i) => [`claim ${i + 1}`, `${c.name} (${c.src.join(', ')})`]) },
  thesis2: { text: "Tesis yang dituju klaim-klaim itu.", facts: () => [['thesis', M.THESES[2].text]] },
  lineev: { text: "Benang-benang bukti, satu sumber demi satu sumber.", facts: s => [['threads', `${M.lineShown(M.U(s, 'line'))} of ${M.LINE_N}`], ['sources', `${M.lineSources(M.U(s, 'line'))}`]] },
  chartbars: { text: `Source B (hipotetis): ${C.title.toLowerCase()}, sebelum (biru) dan selama (merah) penutupan.`, facts: () => C.cats.map((c, i) => [c, `${M.n0(C.before[i])} → ${M.n0(C.during[i])}`]) },
  diff: { text: "Selisihnya, selama dikurangi sebelum, dan sebagai persen dari sebelum. Ini mengukur pengunjung, bukan penjualan.", facts: () => C.cats.map((c, i) => [c, `+${M.n0(M.CH_DIFF[i])} (${M.pct(M.CH_PCT[i])})`]) },
  claim2: { text: "Klaimmu, diuji oleh sumber yang tidak sepakat.", facts: s => [['now', M.counterStep(M.U(s, 'counter'))]] },
  opposing: { text: "Source A mendorong balik: pemilik toko perkakas yang penjualannya turun selama uji coba.", facts: () => srcFacts(S('A')) },
  concede: { text: "Konsesi: akui bagian yang benar. Klaim dipersempit menjadi kebanyakan toko, bukan setiap toko.", facts: () => [['CED', "menerima seluruh atau sebagian klaim yang bersaing"]] },
  rebut: { text: "Sanggahan: sumber lain (Lin, Source C) menjawab sisa keberatan itu.", facts: () => [['CED', "bukti alternatif bahwa sebagian klaim tidak sahih"]] },
  stair: { text: "Baris B sebagai tangga: tiap anak tangga adalah pita rubrik.", facts: () => M.ROWB.map(b => [`${b.pts}`, b.comm]) },
  climber: { text: "Sebuah respons, menanjak seiring bukti dan komentarnya membaik.", facts: s => { const b = M.ROWB[M.stairAt(s).k]; return [['points', `${b.pts}`], ['evidence', b.evid], ['commentary', b.comm]]; } },
  tension: { text: "Ketegangan antarsumber: lebih banyak pengunjung (Source B) melawan warga yang tidak dapat mencapai jalan (Source F).", facts: () => [["Jalur baris C", M.ROWC[0]]] },
  pin3: { text: "Posisimu, dipegang di antara kedua sumber dan dikualifikasi oleh keduanya.", facts: () => [['position', "close it, with access built in"]] },
  ctx: { text: "Konteks yang lebih luas: perdebatan sebagai bagian dari pertanyaan yang lebih besar.", facts: () => [["Jalur baris C", M.ROWC[1]]] },
};
