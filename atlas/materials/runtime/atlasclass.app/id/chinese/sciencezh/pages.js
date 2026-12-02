// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the article, the ad, the emails, the scripts) is written
// for Atlas, set inside lang="zh-Hans" (its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves
// it alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's
// wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/id/js/speech.js';

const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "Dengarkan") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Sains dan teknologi", sub: "bagaimana penemuan mengubah kata, kebiasaan, dan kehidupan",
    body: `
      <p class="lede">Unit 4 asks what drives discovery, how technology connects people, and what it does to a society: ${zh('科学或科技的进步对社会有什么影响？')} (What is the societal impact of scientific or technological advancements?)</p>
      <p>Chinese schoolbooks open the subject with ${zh('四大发明', "si4 da4 fa1ming2")}, the four great inventions, lit one at a time in the figure: ${M.FOUR.map(f => `${zh(f.zh, f.py)} (${f.en})`).join(', ')}. They are taught as a source of pride and as a lesson in how ideas travel: each spread from China to the rest of the world.</p>
      <p>The unit’s skills are about the words technology brings and the sources that report on it:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues. New technology makes new words, and Chinese builds them from parts you already know.</li>
        <li>Connect information within or across sources: an article and its chart, a report and its interview.</li>
        <li>In writing, register, examples and advice, and cohesive devices, all of which the <b>Email Response</b> scores.</li>
      </ul>
      <p>The task types: Audio Report, Conversation, Article, Article and Chart, and Promotional Material.</p>`,
    cam: { target: [ST.four, 1, 0], az: 0, el: 36, dist: 40 }, lit: 'f0', look: {}, scene: 'four',
    fig: "Empat penemuan besar",
  },
  {
    kicker: '4.1 · cultural products, practices, perspectives', title: "Membayar dengan pindai", sub: "sebuah produk, sebuah praktik, dan nilai di baliknya",
    body: `
      <p class="lede">Describe cultural products, practices and perspectives. Technology is culture too: what people adopt, and how fast, says what they value.</p>
      <p>In Chinese cities a market stall, a taxi or a noodle shop shows a printed card with a ${zh(M.PPP[0].zh, M.PPP[0].py)}, a QR code: the <b>product</b> (blue). The <b>practice</b> is ${zh(M.PPP[1].zh, M.PPP[1].py)}: the customer scans it with a phone and pays, for almost anything, often without carrying cash at all. Under both is a <b>perspective</b> (red): ${M.PPP[2].eg}.</p>
      <p>Be careful how you state a perspective. ‘Chinese people love technology’ is a generalization the rubric does not reward; ‘paying by phone spread quickly because it was faster and easier than cash, so people now expect convenience’ links the practice to a value with a reason.</p>
      <p>Useful words: ${zh('付钱', "fu4 qian2")} (pay), ${zh('现金', 'xian4jin1')} (cash), ${zh('方便', 'fang1bian4')} (convenient), ${zh('普遍', 'pu3bian4')} (widespread), ${zh('习惯', 'xi2guan4')} (habit; be used to).</p>`,
    cam: { target: [ST.qr, 1.4, 0], az: -20, el: 38, dist: 36 }, lit: 'perspective', look: {}, scene: 'qr',
    fig: "Sebuah praktik yang berdiri di atas sebuah perspektif",
  },
  {
    kicker: '4.2 · words from their parts', title: "Kata yang dibangun dari bagian", sub: "otak listrik, mesin tangan",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. In Chinese the first cue is inside the word: most words are two characters, and each character keeps a meaning.</p>
      <p>In the figure two parts (blue) slide together into a word (red):</p>
      <table class="data">${M.WORDS.map(w => row(zh(w.word), pinyin(w.py), w.parts.map(([z, en]) => `${zh(z)} ${en}`).join(' + '), w.en)).join('')}</table>
      <p>So an unknown word on the exam is rarely unknown all the way through. ${zh('网')} (net) appears in ${zh('网站', 'wang3zhan4')} (website), ${zh('网友', 'wang3you3')} (online friend), ${zh('上网', "shang4 wang3")} (go online); ${zh('机')} (machine) in ${zh('飞机', 'fei1ji1')} (airplane, ‘flying machine’), ${zh('机器人', 'ji1qi4ren2')} (robot, ‘machine person’).</p>
      <p>Long names shrink to two characters, as ${zh('高速铁路')} becomes ${zh('高铁')}: ${zh('北京大学')} is ${zh('北大')}. When you meet a two-character word you don’t know, ask what each part means, then check the guess against the sentence around it.</p>`,
    cam: { target: [ST.words, 0.8, 0.6], az: 0, el: 40, dist: 26 }, lit: 'word', look: {}, scene: 'words',
    fig: "Dua bagian membentuk sebuah kata",
  },
  {
    kicker: '4.3 · words in context', title: "Sebuah kata dalam konteks", sub: "kalimat-kalimat di sekitarnya menjelaskannya",
    body: `
      <p class="lede">Petunjuk kedua ada di luar kata. Pertanyaan seperti ‘Apa kemungkinan arti 网购达人?’ dijawab oleh kalimat-kalimat sebelumnya.</p>
      <p>Baca artikel ini, ditulis untuk Atlas (tokoh-tokohnya hipotetis):</p>
      ${passage(M.ARTICLE.lines, M.ARTICLE.title)}
      <p>Gambar menyalakan kata baru (merah) di kalimat terakhir: ${zh(M.ARTICLE.target)}. Baris-baris sebelumnya (biru) adalah petunjuknya: Nenek Liu belajar membeli bahan makanan secara daring, dan kini mengajari para tetangganya. Bagian-bagiannya sejalan: ${zh('网购')} (belanja daring) + ${zh('达人')} (ahli, pakar). Jadi: ${M.ARTICLE.guess}.</p>
      <p>Tiga jenis petunjuk yang perlu dicari:</p>
      <ul>
        <li><b>Penjelasan</b>: kalimat berikutnya menyatakan artinya (${zh('就是')}, ${zh('也就是说')}: yaitu).</li>
        <li><b>Kontras</b>: ${zh('以前……现在……')} atau ${zh('可是')} memberi tahu bahwa kata itu kebalikan dari sesuatu yang Anda kenal.</li>
        <li><b>Contoh</b>: ${zh('比如')} (misalnya) mendaftar kasus-kasusnya.</li>
      </ul>
      <p>Tanda kutip di sekitar ${zh('“网购达人”')} juga merupakan petunjuk: penulis Tiongkok menaruh istilah baru atau main-main di dalam tanda kutip.</p>`,
    cam: { target: [ST.context, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'article', look: {}, scene: 'context',
    fig: "Kata itu, dan baris-baris yang menjelaskannya",
  },
  {
    kicker: '4.4 · connecting sources', title: "Artikel dan bagan", sub: "baris mana mendukung klaim mana",
    body: `
      <p class="lede">Connect information within or across sources. In an Article and Chart set, at least one question asks which statement the chart supports, or what one source adds to the other.</p>
      <p>The chart (a hypothetical survey of ${M.LINK.n} adults in one city):</p>
      <table class="data">${M.LINK.rows.map(([z, en, v]) => row(zh(z), en, `${v}%`)).join('')}</table>
      <p>The article makes three claims. In the figure each claim (right) is tied in red to the row that supports it (left):</p>
      <ul>${M.LINK.claims.map(([z, en, r]) => `<li>${zh(z)}: ${en}. Didukung oleh ${zh(M.LINK.rows[r][0])}, ${M.LINK.rows[r][2]}%.</li>`).join('')}</ul>
      <p>Two traps. A claim can be true and still have no row behind it (the article’s reasons, quotations and predictions are not in a chart). And watch the size words: ${zh('大部分', 'da4bu4fen5')} (most) needs more than half; ${zh('还不太普遍')} (not yet common) fits ${M.LINK.rows[2][2]}%, not ${M.LINK.rows[1][2]}%. Learn the comparisons the article uses: ${zh('A比B多得多')} (A is far more than B).</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 22, dist: 36 }, lit: 'link', look: {}, scene: 'link',
    fig: "Setiap klaim terikat pada barisnya",
  },
  {
    kicker: '4.5 · audio report', title: "Sebuah laporan audio", sub: "sebuah kereta baru, dan dua sisi perubahannya",
    body: `
      <p class="lede">Audio Report is a listening task type: a news-style report, often with a voice from someone it affects. Connecting what the reporter says with what the speaker adds is connecting sources again.</p>
      ${say(M.REPORT, "Dengarkan laporannya", 'report')}
      <p>The report (written for Atlas) is about a small city and the high-speed train, ${zh('高铁')}. The figure lays out the trip on a time strip: ${M.TRIP.before} hours by bus before (blue), ${M.TRIP.after} hour by train now (red).</p>
      <ul>
        <li>The reporter gives the facts: ${zh(`以前要坐${['零', '一', '两', '三', '四', '五'][M.TRIP.before]}个小时的汽车`)}, now ${zh('只要一个小时')}.</li>
        <li>The commuter gives the effect on one life: ${zh('现在每个周五晚上坐高铁回家')}.</li>
        <li>The last line turns: ${zh('不过')} (however) introduces a downside, a shopkeeper whose business is worse. The word ${zh('反而', "fan3'er2")} (on the contrary) signals the unexpected result.</li>
      </ul>
      <p>Questions on reports like this ask for the main idea, a detail, the speaker’s attitude, and what the last part adds. Listen for the turn words: ${zh('不过')}, ${zh('但是')}, ${zh('反而')}, ${zh('另外')}.</p>`,
    cam: { target: [ST.report - 2, 0.8, 0.4], az: 0, el: 40, dist: 34 }, lit: 'train', look: {}, scene: 'report',
    fig: "Lima jam, lalu satu",
  },
  {
    kicker: '4.6 · conversation', title: "Sebuah percakapan", sub: "dua suara, dan apa yang mereka sepakati",
    body: `
      <p class="lede">Percakapan adalah salah satu dari lima jenis tugas mendengarkan: dua orang berbicara, sering kali siswa. Anda harus mengikuti siapa mengatakan apa.</p>
      ${say(M.TALK, "Dengarkan percakapannya")}
      <p>Dua teman sekelas (ditulis untuk Atlas) membicarakan aplikasi AI yang menulis pekerjaan rumah. Gambar menyalakan tiap pembicara bergantian, dan kalimat yang sedang diucapkan (merah).</p>
      <ul>
        <li>Pengalaman Xiaomei: ${zh('它写得很快，可是有好几个地方是错的')}: cepat, tetapi salah di beberapa tempat.</li>
        <li>Apa yang ia lakukan sebagai gantinya: ${zh('我只是用它帮我检查语法，作文还是自己写的')}: hanya untuk memeriksa tata bahasa; ia menulis esainya sendiri.</li>
        <li>Penilaian siswa yang lain: ${zh('既能学习，又不会被老师批评')}: ia bisa belajar dan tidak akan dikritik. ${zh('既……又……')} (baik … maupun …) menggabungkan dua keuntungan.</li>
      </ul>
      <p>Pertanyaan percakapan sering berakhir dengan bagaimana perasaan seseorang atau apa yang akan ia lakukan berikutnya. Di sini sikapnya adalah setuju, ditunjukkan oleh ${zh('这个办法不错')} (cara ini bagus).</p>`,
    cam: { target: [ST.talk, 1.2, 1.2], az: -10, el: 30, dist: 22 }, lit: 'turns', look: {}, scene: 'talk',
    fig: "Giliran demi giliran",
  },
  {
    kicker: '4.7 · promotional material', title: "Iklan ini untuk siapa?", sub: "pembaca belum tentu pengguna",
    body: `
      <p class="lede">Promotional Material asks for the audience and the purpose. In this ad, written for Atlas, the person who reads it and the person who uses the product are not the same.</p>
      ${passage(M.AD.lines)}
      <p>Line ${M.AD.audience + 1} (red) speaks to ${zh('您')}: ${zh(M.AD.lines[M.AD.audience])} (Your parents are getting older and you are not with them: can you be at ease?). The reader is the <b>buyer</b>, ${M.AD.buyer}; the watch is for the <b>user</b> (blue), ${M.AD.user}. The details prove it: ${zh('字大、声音大，老人一学就会')} (big characters, loud sound, older people learn it at once).</p>
      <p>Then the offer: a Spring Festival price of ${M.AD.price} yuan and ${zh('送给父母最好的礼物')}, the best gift for your parents. The ad sells on a perspective: grown children should look after their parents, even from far away.</p>
      <p>Note ${zh('一……就……')}: as soon as … (then) …: ${zh('一学就会')}, learn it and you can do it.</p>`,
    cam: { target: [ST.ad + 1.4, 1.8, 0.4], az: -8, el: 14, dist: 32 }, lit: 'people', look: {}, scene: 'ad',
    fig: "Pembeli dan pengguna",
  },
  {
    kicker: '4.8 · cohesive devices', title: "Penghubung yang berpasangan", sub: "satu di setiap klausa",
    body: `
      <p class="lede">Use a variety of cohesive devices. Both writing rubrics give a point for ‘a variety of cohesive devices’, and Chinese connectors often come in pairs, one in each clause.</p>
      <p>In the figure the two connectors (red) drop into place around the clauses (blue):</p>
      <table class="data">${M.GLUE.map(g => row(zh(g.s.join('，')), pinyin(g.py), g.en)).join('')}</table>
      <ul>
        <li>${zh('虽然')} needs its ${zh('但是')} (or ${zh('可是')}); English drops the ‘but’, Chinese keeps it.</li>
        <li>${zh('如果')} pairs with ${zh('就')}, which goes after the subject of the second clause: ${zh('如果明天下雨，我们就不去了')}.</li>
        <li>For the order of an email or a story: ${zh('首先', 'shou3xian1')} (first), ${zh('另外', 'ling4wai4')} (besides), ${zh('然后', 'ran2hou4')} (then), ${zh('总之', 'zong3zhi1')} (in short).</li>
      </ul>
      <p>The rubric counts variety. An email that joins every sentence with ${zh('然后')} has a cohesive device; one that uses ${zh('虽然……但是')}, ${zh('不但……而且')} and ${zh('另外')} has a variety.</p>`,
    cam: { target: [ST.glue, 0.8, 0.6], az: 0, el: 42, dist: 36 }, lit: 'glue', look: {}, scene: 'glue',
    fig: "Dua penghubung, dua klausa",
  },
  {
    kicker: '4.9 · advice and idioms', title: "Saran, dan beberapa ungkapan baku", sub: "apa yang diminta email itu, dikatakan dengan wajar",
    body: `
      <p class="lede">Use examples to provide advice or information and to explain opinions. Many Email Response prompts ask for advice; the rubric rewards idiomatic and culturally relevant expressions.</p>
      <p>Ways to give advice, from friendly to careful:</p>
      <table class="data">${M.ADVICE.map(([z, en]) => row(zh(z), en)).join('')}</table>
      <p>Advice earns its point with an example or a reason: ${zh('我建议你先试用一个星期，因为很多应用第一个星期是免费的。')} (I suggest you try it for a week first, because many apps are free the first week.)</p>
      <p>A few set phrases, shown character by character in the figure:</p>
      <table class="data">${M.IDIOMS.map(i => row(zh(i.zh), pinyin(i.py), i.lit, i.en)).join('')}</table>
      <p>Use them where they fit, not to decorate: ${zh('骑自行车上学，又能锻炼身体，又能保护环境，真是一举两得。')} (Cycling to school is exercise and protects the environment: two gains from one action.) ${one('骑自行车上学，又能锻炼身体，又能保护环境，真是一举两得。')}</p>`,
    cam: { target: [ST.advice, 0.8, 0.6], az: 0, el: 40, dist: 26 }, lit: 'idiom', look: {}, scene: 'advice',
    fig: "Sebuah idiom, aksara demi aksara",
  },
  {
    kicker: '4.10 · register', title: "Menulis kepada teman, menulis kepada kepala sekolah", sub: "permintaan yang sama pada dua jarak",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The Email Response is written to ‘a friend or member of the community’, and the rubric’s language-control row checks that the register fits.</p>
      <p>In the figure the distance is the register: close for a friend, far (red) for a principal.</p>
      <table class="data"><tr><th></th><th>to a friend</th><th>to a principal</th></tr>
        ${row('greeting', zh(M.REG.friend.to + M.REG.friend.hi), zh(M.REG.formal.to + M.REG.formal.hi))}
        ${row('asking', zh(M.REG.friend.ask), zh(M.REG.formal.ask))}
        ${row('closing', zh(M.REG.friend.bye), zh(M.REG.formal.bye))}</table>
      <ul>
        <li>${zh('您')} for the principal, ${zh('你')} for the friend, and keep it: switching between them in one email is a register slip.</li>
        <li>A title, not a name: ${zh('王校长')}, ${zh('李老师')}, ${zh('张阿姨')}. ${zh('尊敬的')} (respected) begins a formal letter.</li>
        <li>${zh('请问')} (may I ask) and ${zh('能否')} (whether it is possible) are the formal ways to ask; ${zh('能不能')} is the everyday one.</li>
        <li>${zh("此致　敬礼")} closes a formal letter (此致 on one line, 敬礼 on the next); ${zh('祝好')} or ${zh('祝你学习进步')} closes a friendly one.</li>
      </ul>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: 0, el: 28, dist: 26 }, lit: 'register', look: {}, scene: 'reg',
    fig: "Dekat untuk teman, jauh untuk kepala sekolah",
  },
  {
    kicker: "Ujian · Respons Email", title: "Respons Email", sub: "dua permintaan, dua jawaban, 8 poin",
    body: `
      <p class="lede">Soal 4 pada ujian: baca email dari seorang teman atau anggota masyarakat dan ketik balasan yang menjawab <b>kedua</b> permintaannya. Bobotnya 7.5% dari nilai, ${M.EMAIL.points} poin, dan berbagi 30 menit dengan Narasi Cerita.</p>
      <p>Sebuah email latihan (ditulis untuk Atlas):</p>
      ${both([`发件人：${M.EMAIL.from}`, `邮件主题：${M.EMAIL.subject}`])}
      ${passage(M.EMAIL.lines)}
      <p>Temukan dulu kedua permintaannya: ${zh('应该有哪些活动？')} (kegiatan apa yang seharusnya ada?) dan ${zh('你愿意帮什么忙？')} (bagaimana Anda bersedia membantu?). Gambar membagikan empat bagian jawaban; kedua jawabannya merah:</p>
      <ol>${M.EMAIL.parts.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>Baris penilaiannya: ${M.EMAIL.rows.map(([r, n]) => `${r.toLowerCase()} ${n}`).join(', ')}. Pengembangan pesan baru bernilai 3 jika kedua permintaan dijawab dengan detail yang relevan; satu permintaan yang dijawab dengan baik bernilai 2. Organisasi membutuhkan salam dan penutup. Pengendalian bahasa mencakup register: ini seorang guru, jadi ${zh('赵老师，您好！')}.</p>
      <p>Rencanakan selama dua menit, tulis sekitar dua puluh menit, dan gunakan sisanya untuk memeriksa aksara yang salah dipilih dari daftar pinyin (${zh('在')} untuk ${zh('再')}, ${zh('的')} untuk ${zh('得')}).</p>`,
    cam: { target: [ST.email, 0.6, -0.4], az: -6, el: 50, dist: 24 }, lit: 'email', look: {}, scene: 'email',
    fig: "Salam, dua jawaban, penutup",
  },
  {
    kicker: "Ujian · soal uraian", title: "Bagian respons bebas", sub: "empat tugas, separuh nilai",
    body: `
      <p class="lede">Seksi I terdiri dari empat soal, 50% dari nilai, 40 sampai 45 menit. Gambar menegakkan masing-masing sebagai batang bobotnya; dua yang paling tepat dilatih di sini adalah tugas menulis.</p>
      <table class="data"><tr><th>soal</th><th>bagian</th><th>bobot</th><th>waktu</th></tr>${M.FRQ.map(f => row(f.q, f.part, `${f.share}%`, f.time)).join('')}</table>
      <ul>
        <li><b>Presentasi Proyek</b> dan <b>Tanya Jawab Proyek</b> berasal dari proyek kursus Anda: topik yang dirilis pada bulan Januari, diteliti, diuraikan dalam Personalized Project Reference Anda, yang Anda bawa pada hari ujian.</li>
        <li><b>Narasi Cerita</b> menceritakan kisah dari empat gambar (diajarkan di bab sebelumnya); <b>Respons Email</b> menjawab dua permintaan (halaman sebelumnya).</li>
        <li>Anda mengetik tugas menulis, dalam aksara sederhana atau tradisional. Latihlah mengetik pinyin dan memilih aksara yang benar: CED mengingatkan siswa untuk terus ‘berlatih mengetik dan mengenali aksara yang diinginkan’.</li>
      </ul>`,
    cam: { target: [ST.exam, 2, 0], az: -8, el: 18, dist: 30 }, lit: 'frq', look: {}, scene: 'exam',
    fig: "Empat tugas respons bebas",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  ...Object.fromEntries(M.FOUR.map((f, i) => [`f${i}`, { text: `${f.en}: ${f.zh}, salah satu dari empat penemuan besar (四大发明) yang diajarkan di sekolah-sekolah Tiongkok.`, facts: () => [['pinyin', pinyin(f.py)]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}: ${p.zh} (${pinyin(p.py)}).`, facts: () => [['here', p.eg]] }])),
  word: { text: "Dua aksara, masing-masing dengan maknanya, membentuk satu kata.", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.word, `${pinyin(w.py)}: ${w.en}`], ['parts', w.parts.map(p => `${p[0]} ${p[1]}`).join(' + ')]]; } },
  article: { text: "Sebuah artikel yang ditulis untuk Atlas. Kata baru ada di kalimat terakhir; kalimat-kalimat sebelumnya menjelaskannya.", facts: () => [[M.ARTICLE.target, M.ARTICLE.guess]] },
  link: { text: `Sebuah bagan (survei hipotetis terhadap ${M.LINK.n} orang dewasa) dan klaim sebuah artikel, masing-masing terikat pada baris yang mendukungnya.`, facts: () => M.LINK.rows.map(([z, en, v]) => [en, `${v}%`]) },
  trip: { text: "Perjalanan dari kota kecil ke ibu kota provinsinya, sebelum dan sesudah kereta cepat (ditulis untuk Atlas).", facts: () => [["dengan bus", `${M.TRIP.before} h`], ["dengan kereta", `${M.TRIP.after} h`]] },
  train: { text: "Perjalanan yang sama dengan kereta cepat.", facts: () => [['saved', `${M.TRIP.before - M.TRIP.after} h`]] },
  radio: { text: "Sumber audio: seorang reporter dan seorang komuter, ditulis untuk Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  speakers: { text: "Dua teman sekelas dalam percakapan yang ditulis untuk Atlas. Yang sedang berbicara menyala.", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [['speaking', M.TALK[k][0] === 'A' ? "teman sekelas" : "Xiaomei"]]; } },
  turns: { text: "Kalimat-kalimat percakapan, berurutan; yang sedang diucapkan berwarna merah.", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [[`line ${k + 1}`, M.TALK[k][1]]]; } },
  ad: { text: "Sebuah iklan yang ditulis untuk Atlas: jam tangan pintar untuk orang tua lanjut usia, ditujukan kepada anak-anak dewasa mereka.", facts: () => [['price', `${M.AD.price} yuan`]] },
  people: { text: "Pembeli membaca iklan; pengguna memakai jam tangannya.", facts: () => [['buyer', M.AD.buyer], ['user', M.AD.user]] },
  glue: { text: "Penghubung berpasangan: satu di setiap klausa.", facts: s => { const g = M.GLUE[M.glueU(M.U(s, 'glue')).k]; return [[`${g.a} … ${g.b}`, g.en]]; } },
  idiom: { text: "Sebuah ungkapan baku, dipelajari utuh.", facts: s => { const i = M.IDIOMS[M.adviceU(M.U(s, 'advice')).k]; return [[i.zh, `${pinyin(i.py)}: ${i.en}`]]; } },
  register: { text: "Register sebagai jarak: dekat dengan teman, jauh dari kepala sekolah.", facts: () => [['friend', `${M.REG.friend.hi} … ${M.REG.friend.bye}`], ['principal', `${M.REG.formal.hi} … ${M.REG.formal.bye}`]] },
  email: { text: "Empat bagian Respons Email: salam, kedua jawaban, penutup.", facts: () => M.EMAIL.rows.map(([r, n]) => [r, `${n} points`]) },
  frq: { text: "Seksi I, respons bebas: dua tugas berbicara dari proyek kursus dan dua tugas menulis.", facts: () => M.FRQ.map(f => [f.q, `${f.share}%`]) },
};
