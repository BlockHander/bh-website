// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the article, the ad, the emails, the scripts) is written
// for Atlas, set inside lang="zh-Hans" (its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves
// it alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's
// wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/ms/js/speech.js';

const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "Dengar") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Sains dan teknologi", sub: "bagaimana ciptaan mengubah perkataan, tabiat dan kehidupan",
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
    fig: "Empat ciptaan agung",
  },
  {
    kicker: '4.1 · cultural products, practices, perspectives', title: "Membayar dengan imbasan", sub: "satu produk, satu amalan, dan nilai di bawahnya",
    body: `
      <p class="lede">Describe cultural products, practices and perspectives. Technology is culture too: what people adopt, and how fast, says what they value.</p>
      <p>In Chinese cities a market stall, a taxi or a noodle shop shows a printed card with a ${zh(M.PPP[0].zh, M.PPP[0].py)}, a QR code: the <b>product</b> (blue). The <b>practice</b> is ${zh(M.PPP[1].zh, M.PPP[1].py)}: the customer scans it with a phone and pays, for almost anything, often without carrying cash at all. Under both is a <b>perspective</b> (red): ${M.PPP[2].eg}.</p>
      <p>Be careful how you state a perspective. ‘Chinese people love technology’ is a generalization the rubric does not reward; ‘paying by phone spread quickly because it was faster and easier than cash, so people now expect convenience’ links the practice to a value with a reason.</p>
      <p>Useful words: ${zh('付钱', "fu4 qian2")} (pay), ${zh('现金', 'xian4jin1')} (cash), ${zh('方便', 'fang1bian4')} (convenient), ${zh('普遍', 'pu3bian4')} (widespread), ${zh('习惯', 'xi2guan4')} (habit; be used to).</p>`,
    cam: { target: [ST.qr, 1.4, 0], az: -20, el: 38, dist: 36 }, lit: 'perspective', look: {}, scene: 'qr',
    fig: "Satu amalan yang berdiri di atas satu perspektif",
  },
  {
    kicker: '4.2 · words from their parts', title: "Perkataan yang dibina daripada bahagian", sub: "otak elektrik, mesin tangan",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. In Chinese the first cue is inside the word: most words are two characters, and each character keeps a meaning.</p>
      <p>In the figure two parts (blue) slide together into a word (red):</p>
      <table class="data">${M.WORDS.map(w => row(zh(w.word), pinyin(w.py), w.parts.map(([z, en]) => `${zh(z)} ${en}`).join(' + '), w.en)).join('')}</table>
      <p>So an unknown word on the exam is rarely unknown all the way through. ${zh('网')} (net) appears in ${zh('网站', 'wang3zhan4')} (website), ${zh('网友', 'wang3you3')} (online friend), ${zh('上网', "shang4 wang3")} (go online); ${zh('机')} (machine) in ${zh('飞机', 'fei1ji1')} (airplane, ‘flying machine’), ${zh('机器人', 'ji1qi4ren2')} (robot, ‘machine person’).</p>
      <p>Long names shrink to two characters, as ${zh('高速铁路')} becomes ${zh('高铁')}: ${zh('北京大学')} is ${zh('北大')}. When you meet a two-character word you don’t know, ask what each part means, then check the guess against the sentence around it.</p>`,
    cam: { target: [ST.words, 0.8, 0.6], az: 0, el: 40, dist: 26 }, lit: 'word', look: {}, scene: 'words',
    fig: "Dua bahagian membentuk satu perkataan",
  },
  {
    kicker: '4.3 · words in context', title: "Satu perkataan dalam konteks", sub: "ayat di sekelilingnya menerangkannya",
    body: `
      <p class="lede">Petunjuk kedua berada di luar perkataan itu. Soalan seperti ‘Apakah maksud 网购达人 yang paling mungkin?’ dijawab oleh ayat sebelumnya.</p>
<p>Baca artikel ini, ditulis untuk Atlas (orang-orangnya hipotesis):</p>
${passage(M.ARTICLE.lines, M.ARTICLE.title)}
<p>Rajah menyalakan perkataan baharu (merah) dalam ayat terakhir: ${zh(M.ARTICLE.target)}. Baris sebelumnya (biru) ialah petunjuknya: Nenek Liu belajar membeli barang runcit dalam talian, dan kini mengajar jirannya. Bahagian-bahagiannya bersetuju: ${zh('网购')} (membeli-belah dalam talian) + ${zh('达人')} (pakar, mahir). Jadi: ${M.ARTICLE.guess}.</p>
<p>Tiga jenis petunjuk yang perlu dicari:</p>
<ul>
<li><b>Penjelasan</b>: ayat seterusnya menyatakan maksudnya (${zh('就是')}, ${zh('也就是说')}: iaitu).</li>
<li><b>Kontras</b>: ${zh('以前……现在……')} atau ${zh('可是')} memberitahu anda perkataan itu berlawanan dengan sesuatu yang anda tahu.</li>
<li><b>Contoh</b>: ${zh('比如')} (contohnya) menyenaraikan kes-kesnya.</li>
</ul>
<p>Tanda petikan di sekeliling ${zh('“网购达人”')} juga satu petunjuk: penulis Cina meletakkan istilah baharu atau jenaka dalam tanda petikan.</p>`,
    cam: { target: [ST.context, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'article', look: {}, scene: 'context',
    fig: "Perkataan itu, dan baris yang menerangkannya",
  },
  {
    kicker: '4.4 · connecting sources', title: "Artikel dan carta", sub: "baris mana menyokong dakwaan mana",
    body: `
      <p class="lede">Connect information within or across sources. In an Article and Chart set, at least one question asks which statement the chart supports, or what one source adds to the other.</p>
      <p>The chart (a hypothetical survey of ${M.LINK.n} adults in one city):</p>
      <table class="data">${M.LINK.rows.map(([z, en, v]) => row(zh(z), en, `${v}%`)).join('')}</table>
      <p>The article makes three claims. In the figure each claim (right) is tied in red to the row that supports it (left):</p>
      <ul>${M.LINK.claims.map(([z, en, r]) => `<li>${zh(z)}: ${en}. Disokong oleh ${zh(M.LINK.rows[r][0])}, ${M.LINK.rows[r][2]}%.</li>`).join('')}</ul>
      <p>Two traps. A claim can be true and still have no row behind it (the article’s reasons, quotations and predictions are not in a chart). And watch the size words: ${zh('大部分', 'da4bu4fen5')} (most) needs more than half; ${zh('还不太普遍')} (not yet common) fits ${M.LINK.rows[2][2]}%, not ${M.LINK.rows[1][2]}%. Learn the comparisons the article uses: ${zh('A比B多得多')} (A is far more than B).</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 22, dist: 36 }, lit: 'link', look: {}, scene: 'link',
    fig: "Setiap dakwaan diikat pada barisnya",
  },
  {
    kicker: '4.5 · audio report', title: "Sebuah laporan audio", sub: "sebuah kereta api baharu, dan dua sisi perubahan itu",
    body: `
      <p class="lede">Audio Report is a listening task type: a news-style report, often with a voice from someone it affects. Connecting what the reporter says with what the speaker adds is connecting sources again.</p>
      ${say(M.REPORT, "Dengar laporan itu", 'report')}
      <p>The report (written for Atlas) is about a small city and the high-speed train, ${zh('高铁')}. The figure lays out the trip on a time strip: ${M.TRIP.before} hours by bus before (blue), ${M.TRIP.after} hour by train now (red).</p>
      <ul>
        <li>The reporter gives the facts: ${zh(`以前要坐${['零', '一', '两', '三', '四', '五'][M.TRIP.before]}个小时的汽车`)}, now ${zh('只要一个小时')}.</li>
        <li>The commuter gives the effect on one life: ${zh('现在每个周五晚上坐高铁回家')}.</li>
        <li>The last line turns: ${zh('不过')} (however) introduces a downside, a shopkeeper whose business is worse. The word ${zh('反而', "fan3'er2")} (on the contrary) signals the unexpected result.</li>
      </ul>
      <p>Questions on reports like this ask for the main idea, a detail, the speaker’s attitude, and what the last part adds. Listen for the turn words: ${zh('不过')}, ${zh('但是')}, ${zh('反而')}, ${zh('另外')}.</p>`,
    cam: { target: [ST.report - 2, 0.8, 0.4], az: 0, el: 40, dist: 34 }, lit: 'train', look: {}, scene: 'report',
    fig: "Lima jam, kemudian satu",
  },
  {
    kicker: '4.6 · conversation', title: "Sebuah perbualan", sub: "dua suara, dan apa yang mereka setujui",
    body: `
      <p class="lede">Perbualan ialah satu daripada lima jenis tugas mendengar: dua orang bercakap, selalunya pelajar. Anda mesti mengikuti siapa yang berkata apa.</p>
${say(M.TALK, "Dengar perbualan itu")}
<p>Dua rakan sekelas (ditulis untuk Atlas) bercakap tentang aplikasi AI yang menulis kerja rumah. Rajah menyalakan setiap penutur bergilir-gilir, dan baris yang sedang diucapkan (merah).</p>
<ul>
<li>Pengalaman Xiaomei: ${zh('它写得很快，可是有好几个地方是错的')}: cepat, tetapi salah di beberapa tempat.</li>
<li>Apa yang dia lakukan sebagai ganti: ${zh('我只是用它帮我检查语法，作文还是自己写的')}: hanya untuk menyemak tatabahasa; dia menulis esainya sendiri.</li>
<li>Penilaian pelajar yang lain: ${zh('既能学习，又不会被老师批评')}: dia boleh belajar dan tidak akan dikritik. ${zh('既……又……')} (bukan sahaja … tetapi juga …) menggabungkan dua kelebihan.</li>
</ul>
<p>Soalan Perbualan sering berakhir dengan perasaan seseorang atau apa yang akan dia lakukan seterusnya. Di sini sikapnya ialah persetujuan, ditunjukkan oleh ${zh('这个办法不错')} (cara ini bagus).</p>`,
    cam: { target: [ST.talk, 1.2, 1.2], az: -10, el: 30, dist: 22 }, lit: 'turns', look: {}, scene: 'talk',
    fig: "Giliran demi giliran",
  },
  {
    kicker: '4.7 · promotional material', title: "Iklan ini untuk siapa?", sub: "pembaca tidak selalunya pengguna",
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
    kicker: '4.8 · cohesive devices', title: "Penghubung yang berpasangan", sub: "satu dalam setiap klausa",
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
    kicker: '4.9 · advice and idioms', title: "Nasihat, dan beberapa frasa tetap", sub: "apa yang diminta e-mel, dikatakan secara semula jadi",
    body: `
      <p class="lede">Use examples to provide advice or information and to explain opinions. Many Email Response prompts ask for advice; the rubric rewards idiomatic and culturally relevant expressions.</p>
      <p>Ways to give advice, from friendly to careful:</p>
      <table class="data">${M.ADVICE.map(([z, en]) => row(zh(z), en)).join('')}</table>
      <p>Advice earns its point with an example or a reason: ${zh('我建议你先试用一个星期，因为很多应用第一个星期是免费的。')} (I suggest you try it for a week first, because many apps are free the first week.)</p>
      <p>A few set phrases, shown character by character in the figure:</p>
      <table class="data">${M.IDIOMS.map(i => row(zh(i.zh), pinyin(i.py), i.lit, i.en)).join('')}</table>
      <p>Use them where they fit, not to decorate: ${zh('骑自行车上学，又能锻炼身体，又能保护环境，真是一举两得。')} (Cycling to school is exercise and protects the environment: two gains from one action.) ${one('骑自行车上学，又能锻炼身体，又能保护环境，真是一举两得。')}</p>`,
    cam: { target: [ST.advice, 0.8, 0.6], az: 0, el: 40, dist: 26 }, lit: 'idiom', look: {}, scene: 'advice',
    fig: "Satu simpulan bahasa, aksara demi aksara",
  },
  {
    kicker: '4.10 · register', title: "Menulis kepada rakan, menulis kepada pengetua", sub: "permintaan yang sama pada dua jarak",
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
    fig: "Dekat untuk rakan, jauh untuk pengetua",
  },
  {
    kicker: "Peperiksaan · Respons E-mel", title: "Respons E-mel", sub: "dua permintaan, dua jawapan, 8 mata",
    body: `
      <p class="lede">Soalan 4 peperiksaan: baca e-mel daripada seorang rakan atau ahli komuniti dan taip balasan yang menjawab <b>kedua-dua</b> permintaannya. Ia bernilai 7.5% markah, ${M.EMAIL.points} mata, dan berkongsi 30 minit dengan Penceritaan Kisah.</p>
<p>Satu e-mel latihan (ditulis untuk Atlas):</p>
${both([`发件人：${M.EMAIL.from}`, `邮件主题：${M.EMAIL.subject}`])}
${passage(M.EMAIL.lines)}
<p>Cari dua permintaan itu dahulu: ${zh('应该有哪些活动？')} (apakah aktiviti yang patut ada?) dan ${zh('你愿意帮什么忙？')} (bagaimana anda sanggup membantu?). Rajah mengagihkan empat bahagian jawapan; kedua-dua jawapan itu merah:</p>
<ol>${M.EMAIL.parts.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
<p>Baris pemarkahan: ${M.EMAIL.rows.map(([r, n]) => `${r.toLowerCase()} ${n}`).join(', ')}. Pengembangan mesej memberikan 3 hanya untuk kedua-dua permintaan dijawab dengan butiran yang relevan; satu permintaan dijawab dengan baik ialah 2. Organisasi memerlukan salam dan penutup. Kawalan bahasa merangkumi daftar: ini seorang guru, jadi ${zh('赵老师，您好！')}.</p>
<p>Rancang selama dua minit, tulis selama kira-kira dua puluh, dan gunakan baki masa untuk menyemak aksara yang tersalah pilih daripada senarai pinyin (${zh('在')} untuk ${zh('再')}, ${zh('的')} untuk ${zh('得')}).</p>`,
    cam: { target: [ST.email, 0.6, -0.4], az: -6, el: 50, dist: 24 }, lit: 'email', look: {}, scene: 'email',
    fig: "Salam, dua jawapan, penutup",
  },
  {
    kicker: "Peperiksaan · jawapan bebas", title: "Bahagian respons bebas", sub: "empat tugasan, separuh daripada markah",
    body: `
      <p class="lede">Seksyen I ialah empat soalan, 50% markah, 40 hingga 45 minit. Rajah meletakkan setiap satu sebagai bar bahagiannya; dua yang paling tepat boleh anda latih di sini ialah tugas menulis.</p>
<table class="data"><tr><th>soalan</th><th>bahagian</th><th>kadar</th><th>masa</th></tr>${M.FRQ.map(f => row(f.q, f.part, `${f.share}%`, f.time)).join('')}</table>
<ul>
<li><b>Pembentangan Projek</b> dan <b>Soal Jawab Projek</b> datang daripada projek kursus anda: topik yang dikeluarkan pada bulan Januari, dikaji, digariskan dalam Rujukan Projek Peribadi anda, yang anda ada pada hari peperiksaan.</li>
<li><b>Penceritaan Kisah</b> menceritakan kisah empat gambar (diajar dalam bab terakhir); <b>Respons E-mel</b> menjawab dua permintaan (halaman sebelum ini).</li>
<li>Anda menaip tugas menulis, dalam aksara ringkas atau tradisional. Berlatihlah menaip pinyin dan memilih aksara yang betul: CED mengingatkan pelajar supaya terus ‘berlatih menaip dan mengenal pasti aksara yang dikehendaki’.</li>
</ul>`,
    cam: { target: [ST.exam, 2, 0], az: -8, el: 18, dist: 30 }, lit: 'frq', look: {}, scene: 'exam',
    fig: "Empat tugas respons bebas",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  ...Object.fromEntries(M.FOUR.map((f, i) => [`f${i}`, { text: `${f.en}: ${f.zh}, satu daripada empat ciptaan agung (四大发明) yang diajar di sekolah China.`, facts: () => [['pinyin', pinyin(f.py)]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}: ${p.zh} (${pinyin(p.py)}).`, facts: () => [['here', p.eg]] }])),
  word: { text: "Dua aksara, masing-masing dengan maknanya, membentuk satu perkataan.", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.word, `${pinyin(w.py)}: ${w.en}`], ['parts', w.parts.map(p => `${p[0]} ${p[1]}`).join(' + ')]]; } },
  article: { text: "Sebuah artikel yang ditulis untuk Atlas. Perkataan baharu berada dalam ayat terakhir; ayat sebelumnya menerangkannya.", facts: () => [[M.ARTICLE.target, M.ARTICLE.guess]] },
  link: { text: `Sebuah carta (tinjauan hipotesis terhadap ${M.LINK.n} orang dewasa) dan dakwaan sebuah artikel, masing-masing diikat pada baris yang menyokongnya.`, facts: () => M.LINK.rows.map(([z, en, v]) => [en, `${v}%`]) },
  trip: { text: "Perjalanan dari sebuah bandar kecil ke ibu negeri wilayahnya, sebelum dan selepas kereta api laju (ditulis untuk Atlas).", facts: () => [["dengan bas", `${M.TRIP.before} h`], ["dengan kereta api", `${M.TRIP.after} h`]] },
  train: { text: "Perjalanan yang sama dengan kereta api laju.", facts: () => [['saved', `${M.TRIP.before - M.TRIP.after} h`]] },
  radio: { text: "Sumber audio: seorang wartawan dan seorang penumpang ulang-alik, ditulis untuk Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  speakers: { text: "Dua rakan sekelas dalam perbualan yang ditulis untuk Atlas. Yang sedang bercakap diserlahkan.", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [['speaking', M.TALK[k][0] === 'A' ? "rakan sekelas" : "Xiaomei"]]; } },
  turns: { text: "Baris perbualan, mengikut urutan; yang sedang diucapkan berwarna merah.", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [[`line ${k + 1}`, M.TALK[k][1]]]; } },
  ad: { text: "Iklan yang ditulis untuk Atlas: jam tangan pintar untuk ibu bapa yang lebih tua, ditujukan kepada anak dewasa mereka.", facts: () => [['price', `${M.AD.price} yuan`]] },
  people: { text: "Pembeli membaca iklan itu; pengguna memakai jam itu.", facts: () => [['buyer', M.AD.buyer], ['user', M.AD.user]] },
  glue: { text: "Penghubung berpasangan: satu dalam setiap klausa.", facts: s => { const g = M.GLUE[M.glueU(M.U(s, 'glue')).k]; return [[`${g.a} … ${g.b}`, g.en]]; } },
  idiom: { text: "Satu frasa tetap, dipelajari secara keseluruhan.", facts: s => { const i = M.IDIOMS[M.adviceU(M.U(s, 'advice')).k]; return [[i.zh, `${pinyin(i.py)}: ${i.en}`]]; } },
  register: { text: "Daftar sebagai jarak: dekat dengan rakan, jauh daripada pengetua.", facts: () => [['friend', `${M.REG.friend.hi} … ${M.REG.friend.bye}`], ['principal', `${M.REG.formal.hi} … ${M.REG.formal.bye}`]] },
  email: { text: "Empat bahagian Respons E-mel: salam, dua jawapan, penutup.", facts: () => M.EMAIL.rows.map(([r, n]) => [r, `${n} points`]) },
  frq: { text: "Seksyen I, respons bebas: dua tugas pertuturan daripada projek kursus dan dua tugas penulisan.", facts: () => M.FRQ.map(f => [f.q, `${f.share}%`]) },
};
