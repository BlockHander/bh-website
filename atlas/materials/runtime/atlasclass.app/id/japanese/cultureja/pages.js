// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the flyer, the conversation, the email, the story) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced
// through listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where
// it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/id/js/speech.js';

const ja = t => `<span lang="ja">${t}</span>`;
const rb = (w, r) => `<ruby>${w}<rt>${r}</rt></ruby>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "Dengarkan") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="ja">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Bahasa dan budaya", sub: "bagaimana sebuah bahasa membawa orang-orang yang menuturkannya",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: who you are talking to changes the words you choose, and the words a language borrows tell its history.</p>
      <p>Japanese travelled with the people who left Japan. The figure lights Japan (red), then two of the places where organized emigration began (blue): ${M.ABROAD.map(a => `${a.name} (${ja(a.ja)}), ${a.year}`).join('; ')}. The first, in ${M.HAWAII.year}, went to ${M.HAWAII.name} (${ja(M.HAWAII.ja)}), off this map in the mid-Pacific. Brazil now has the largest community of Japanese descent outside Japan, and in São Paulo and Honolulu Japanese is still a heritage language passed between generations.</p>
      <p>The unit’s learning objectives are about reading people as well as words: who a text is for and what its speaker thinks and feels. Its grammar is the grammar of relationships and of storytelling: the levels of politeness, and the te-form that strings actions into a story. Its free-response tasks are the two writing questions, the <b>Story Narration</b> and the <b>Email Response</b>.</p>
      <p>The essential question: ${ja('言語と文化はどのように影響し合っていますか。')} (How do language and culture influence each other?)</p>`,
    cam: { target: [ST.map + 5.1, 0, 0.7], az: 0, el: 70, dist: 136 }, lit: 'japan', look: {}, scene: 'map',
    fig: "Bahasa Jepang di dunia",
  },
  {
    kicker: '2.1 · register', title: "Kesopanan sebagai jarak", sub: "bentuk biasa, です・ます, dan keigo",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. In Japanese the register is in the verb itself.</p>
      <p>The figure stands the same question at three distances, one lit at a time:</p>
      <table class="data"><tr><th>level</th><th>to</th><th>says</th></tr>${M.LEVELS.map(l => row([`${ja(rb(l.ja, l.read))} ${l.name}`, l.to, `${ja(l.say)}<br>${l.en}`])).join('')}</table>
      <p>Keigo works two ways: <b>honorific</b> verbs raise the other person (their actions), <b>humble</b> verbs lower you (your actions toward them). A few common verbs have their own words:</p>
      <table class="data"><tr><th></th><th>polite</th><th>honorific (them)</th><th>humble (me)</th></tr>${M.KEIGO.map(k => row([k.en, ja(k.polite), ja(k.hon), ja(k.hum)])).join('')}</table>
      <p>For the exam, です・ます is the safe default: the Email Response to a teacher or community member and every spoken task. Mixing levels (${ja('行く')} in one sentence, ${ja('行きます')} in the next) is the register slip the rubric’s language-control row names: ‘shifts between registers.’</p>
      ${one('先生も、明日の発表会にいらっしゃいますか。', "Dengarkan: keigo kepada seorang guru")}`,
    cam: { target: [ST.reg, 1, 0], az: 0, el: 40, dist: 40 }, lit: 'lv1', look: {}, scene: 'reg',
    fig: "Pertanyaan yang sama pada tiga jarak",
  },
  {
    kicker: '2.2 · the intended audience', title: "Untuk siapa?", sub: "materi promosi dan pembacanya",
    body: `
      <p class="lede">Determine the intended audience. A text names its readers, or shows them in its words.</p>
      <p>A flyer, written for Atlas (the library is hypothetical):</p>
      ${passage(M.FLYER.lines)}
      <p>The audience is in line ${M.FLYER.audience + 1} (red): ${ja('小学生のみなさん')}, elementary-school children. The clues pile up: the easy invitation ${ja('〜してみませんか')} (why not try …?), the reassurance that beginners are welcome, and the kana-heavy spelling. Line ${M.FLYER.also + 1} (blue) adds a second group: ${ja(`${rb('保護者', 'ほごしゃ')}の方`)}, parents or guardians, addressed more formally with ${ja('ご参加いただけます')}.</p>
      <p>Audience questions ask ‘For whom is this flyer intended?’ The wrong choices are usually people the text mentions but does not address: here, the teacher (${ja('先生')}) or the library staff.</p>
      <p>Words to know: ${ja('書道')} (calligraphy), ${ja('筆')} (brush), ${ja('持ち物')} (what to bring), ${ja('もうしこみ')} (sign-up).</p>`,
    cam: { target: [ST.promo, 2.6, 0], az: -6, el: 8, dist: 22 }, lit: 'flyer', look: {}, scene: 'promo',
    fig: "Baris yang menyebut pembacanya",
  },
  {
    kicker: '2.3 · point of view', title: "Dua sudut pandang", sub: "percakapan tentang keigo di tempat kerja",
    body: `
      <p class="lede">Determine the points of view, perspectives, tone, or attitude. Conversation is a listening task type: two speakers, and questions on what each one thinks.</p>
      <p>Two students talk about a part-time job (written for Atlas):</p>
      ${say(M.CONVO, "Dengarkan percakapannya")}
      <p>The figure sorts their points into two columns. Aya (A) worries that bad keigo is rude to customers and thinks working will teach it. Ken (B) thinks memorizing the manual is enough and that daily practice is a burden. One tie (red) joins them: both say keigo is hard (${ja('難しい')}).</p>
      <p>How speakers signal a view:</p>
      <ul>
        <li>${ja('〜と思う')} (I think …), ${ja('〜んじゃない？')} (isn’t it …?: a soft suggestion), ${ja('そうかなあ')} (I wonder: polite doubt).</li>
        <li>${ja('でも')} (but) turns from agreement to disagreement: listen for what comes after it.</li>
        <li>Casual speech between friends drops です・ます: ${ja('始めるんだ')}, ${ja('大変だよ')}. That too tells you who they are to each other.</li>
      </ul>`,
    cam: { target: [ST.views, 1.6, 0], az: 0, el: 22, dist: 34 }, lit: 'views', look: {}, scene: 'views',
    fig: "Di mana dua penutur setuju",
  },
  {
    kicker: '2.4 · loanwords', title: "Kata dari luar negeri", sub: "kata katakana dan sejarahnya",
    body: `
      <p class="lede">Kata pinjaman sebuah bahasa adalah catatan pergaulannya. Bahasa Jepang menuliskannya dalam katakana.</p>
      <table class="data"><tr><th></th><th>berarti</th><th>dari</th></tr>${M.LOANS.map(l => row([ja(l.w), l.en, `${l.from}: <i>${l.src}</i>`])).join('')}</table>
      <ul>
        <li>Yang tertua berasal dari para pedagang dan misionaris Portugis abad ke-16 (${ja('パン')}) dan orang Belanda, satu-satunya bangsa Eropa yang diizinkan berdagang di Nagasaki pada zaman Edo (${ja('コーヒー')}).</li>
        <li>Banyak kata Inggris disingkat: ${ja('テレビ')}, ${ja('スマホ')} (ponsel pintar), ${ja('コンビニ')} (toko serba ada).</li>
        <li>Sebagian dibuat di Jepang dari bagian-bagian bahasa Inggris dan berarti sesuatu yang tidak dimaksud bahasa Inggris: ${ja('サラリーマン')} (pekerja kantoran bergaji).</li>
      </ul>
      <p>Bila bertemu katakana yang tidak kamu kenal, ucapkan keras-keras: bunyinya sering menuntun ke kata Inggrisnya. Tetapi periksa maknanya dalam konteks: ${ja('アルバイト')} adalah kerja paruh waktu, bukan kerja secara umum.</p>`,
    cam: { target: [ST.loan, 0.6, 0.6], az: 0, el: 42, dist: 38 }, lit: 'loans', look: {}, scene: 'loan',
    fig: "Dari mana lima kata berasal",
  },
  {
    kicker: '2.5 · the te-form', title: "Bentuk te", sub: "satu aturan untuk setiap akhiran",
    body: `
      <p class="lede">Bentuk te menyambung verba, membuat permintaan (${ja('〜てください')}), dan membentuk ${ja('〜ている')}. Ini bentuk verba yang paling dibutuhkan sebuah cerita.</p>
      <p>Untuk verba る, buang ${ja('る')} dan tambahkan ${ja('て')}. Untuk verba lain (verba う), aturannya bergantung pada kana terakhir. Papan menyalakan satu baris sekali waktu:</p>
      <table class="data"><tr><th>akhiran</th><th>bentuk kamus</th><th>bentuk te</th><th></th></tr>${M.TE.map(t => row([ja(t.rule), ja(t.dict), ja(t.te), t.en])).join('')}</table>
      <p>Dua jebakan: ${ja('行く')} berakhiran ${ja('く')} tetapi memakai ${ja('行って')}, bukan ${ja('行いて')}; dan beberapa verba berakhiran ${ja('る')} adalah verba う: ${ja("帰る → 帰って")}, ${ja("入る → 入って")}, ${ja("走る → 走って")}.</p>
      <p>Bentuk lampau (${ja('た')}) mengikuti aturan yang persis sama: ${ja("買って / 買った")}, ${ja("読んで / 読んだ")}. Pelajari yang satu dan kamu punya keduanya.</p>`,
    cam: { target: [ST.te, 0, 0.4], az: 0, el: 60, dist: 30 }, lit: 'teboard', look: {}, scene: 'te',
    fig: "Bentuk kamus ke bentuk te",
  },
  {
    kicker: '2.6 · verb chains', title: "Merangkai tindakan", sub: "te, te, te, dan kala di akhir",
    body: `
      <p class="lede">Sebuah kalimat bahasa Jepang dapat membawa seluruh urutan tindakan: setiap verba kecuali yang terakhir dalam bentuk te, dan hanya yang terakhir yang membawa kala dan tingkat kesopanan.</p>
      <p>${ja(`${rb('朝', 'あさ')}${rb('起', 'お')}きて、${rb('顔', 'かお')}を${rb('洗', 'あら')}って、ご${rb('飯', 'はん')}を${rb('食', 'た')}べて、${rb('学校', 'がっこう')}に${rb('行', 'い')}きました。`)}</p>
      <p>Dalam gambar, bentuk te (merah) tiba berurutan dan verba terakhir (biru) menutup rangkaian: ${M.CHAIN.map(c => c.en).join(' ')} Karena ${ja('行きました')} lampau dan sopan, seluruh rangkaian itu lampau dan sopan.</p>
      <ul>
        <li>Bentuk te berarti ‘lalu’: tindakan terjadi dalam urutan itu.</li>
        <li>Untuk dua tindakan tanpa urutan tertentu, pakai ${ja('〜たり〜たりします')}: ${ja('週末は本を読んだり、映画を見たりします')}.</li>
        <li>Jangan merangkai tanpa akhir: tiga atau empat tindakan per kalimat enak dibaca; sepuluh terbaca seperti daftar.</li>
      </ul>
      <p>Narasi Cerita menghargai persis hal ini: tindakan berurutan, disambung, dengan kala yang tepat di akhir setiap kalimat.</p>`,
    cam: { target: [ST.chain, 0.6, 0.6], az: 0, el: 40, dist: 40 }, lit: 'chain', look: {}, scene: 'chain',
    fig: "Empat tindakan, satu kala",
  },
  {
    kicker: '2.7 · culturally relevant expressions', title: "Ungkapan sepanjang hari", sub: "ungkapan baku dan jawabannya",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Japanese daily life runs on set phrases, each with its moment and often its fixed reply.</p>
      <table class="data"><tr><th>when</th><th>you say</th><th>the reply</th></tr>${M.DAY.map(d => row([d.en, ja(d.say), d.reply ? ja(d.reply) : '—'])).join('')}</table>
      <p>The figure runs one day from ${6}:00 to ${22}:00; each phrase rises at its hour (red), its reply beside it (blue).</p>
      <p>These are practices that carry perspectives. ${ja('いただきます')} uses the humble verb for <i>receive</i>: thanks to everyone (and everything) that made the meal. ${ja('いってきます')} means ‘I’ll go and come back’: leaving is spoken as a promise to return. ${ja('お疲れさまでした')} acknowledges shared effort.</p>
      <p>Using one where it fits (${ja('よろしくお願いします')} to end a self-introduction, ${ja('お返事を楽しみにしています')} to close an email) is what the rubrics mean by ‘culturally relevant expressions.’</p>`,
    cam: { target: [ST.day, 1.6, 0.4], az: 0, el: 28, dist: 44 }, lit: 'day', look: {}, scene: 'day',
    fig: "Satu hari ungkapan baku",
  },
  {
    kicker: '2.8 · written conventions', title: "Menulis dengan benar", sub: "kana, kanji, dan petak genkō yōshi",
    body: `
      <p class="lede">Use standard conventions of written language. On a typed exam the conventions are punctuation, the right kana, and the right kanji.</p>
      <p>Japanese students learn them on <b>genkō yōshi</b>, squared paper with one character per square. The figure writes a short diary entry, written for Atlas, and lights each rule’s square in turn:</p>
      <ol>${M.RULES.map(r => `<li>${r.rule}</li>`).join('')}</ol>
      <p>Typed on the exam, the same habits show up as:</p>
      <ul>
        <li>${ja('、')} and ${ja('。')}, never a comma or a full stop; ${ja('「」')} for quotations, never “ ”.</li>
        <li>Small kana where they belong: ${ja('きって')} (stamp), not ${ja('きつて')}; ${ja('きょう')} (today), not ${ja('きよう')}.</li>
        <li>Long vowels spelled out: ${ja('おとうさん')}, ${ja('せんせい')}; ${ja('ー')} only in katakana: ${ja('コーヒー')}.</li>
        <li>The right kanji from the IME’s choices: ${ja('会う')} (meet) and ${ja('合う')} (fit) are both <i>au</i>.</li>
      </ul>`,
    cam: { target: [ST.genko, 0, 0.6], az: 0, el: 62, dist: 25 }, lit: 'genko', look: {}, scene: 'genko',
    fig: "Satu karakter per petak",
  },
  {
    kicker: '2.9 · tone and attitude', title: "ね dan よ", sub: "suku kata terakhir menentukan nada",
    body: `
      <p class="lede">A Japanese sentence often ends with a small particle that tells you how the speaker stands toward the listener. Tone questions live there.</p>
      <table class="data">${M.NE.map(n => row([ja(n.words.join('')), n.does, n.en])).join('')}</table>
      <p>The figure turns the last tile from ${ja('ね')} to ${ja('よ')}; nothing else changes, and the sentence goes from shared to informative.</p>
      <ul>
        <li>${ja('ね')}: agreement and warmth. ${ja('いい天気ですね')} is small talk; it expects ${ja('そうですね')}.</li>
        <li>${ja('よ')}: news or emphasis. Pushed hard, it can sound insistent.</li>
        <li>${ja('か')}: a question. ${ja('かなあ')}: wondering aloud, often a polite doubt.</li>
      </ul>
      ${say([['A', 'この絵、きれいですね。'], ['B', 'そうですね。あ、この画家、来月も展示会をしますよ。']], "Dengarkan: ね, lalu よ")}`,
    cam: { target: [ST.ne, 0.6, 0.6], az: 0, el: 42, dist: 26 }, lit: 'ne', look: {}, scene: 'ne',
    fig: "Ubin terakhir berputar",
  },
  {
    kicker: '2.10 · the Email Response', title: "Respons Email", sub: "jawab kedua pertanyaan, berurutan, dalam register",
    body: `
      <p class="lede">Soal 4 ujian: membaca email dari seorang teman atau anggota komunitas dan mengetik balasan yang menjawab kedua permintaannya. Bobotnya ${M.WRITING.weight}% dari ujian (${M.EMAIL.points} poin); kamu punya ${M.WRITING.minutes} menit untuk soal ini dan Narasi Cerita bersama-sama.</p>
      <p>Email contoh dari CED, dari ${ja(M.EMAIL.from)} (subjek ${ja(M.EMAIL.subject)}), menanyakan perayaan musiman apa yang ada di negaramu dan mana yang paling kamu sukai, serta mengapa. Sebuah balasan, ditulis untuk Atlas, dalam lima bagian (gambar menggeser masing-masing bergiliran):</p>
      <table class="data">${M.EMAIL.parts.map(p => row([p.name, ja(p.ja)])).join('')}</table>
      <p>Tiga baris rubrik, dan apa yang mendapat nilai tertinggi pada masing-masing:</p>
      <ul>${M.EMAIL.rows.map(([n, p]) => `<li><b>${n}</b> (${p} poin)${n === 'Message development' ? ": kedua permintaan dijawab, dengan rincian dan contoh" : n === 'Organization' ? ": salam dan penutup, serta penanda kohesi yang menyambung gagasan" : ": beragam kosakata dan struktur, sedikit kesalahan, satu register di seluruh bagian"}.</li>`).join('')}</ul>
      <p>Model yang kehilangan poin: hanya menjawab pertanyaan pertama, atau menjawab keduanya dalam satu baris masing-masing tanpa alasan atau contoh. Jawab permintaan 1, lalu permintaan 2, masing-masing dengan ${ja('たとえば')} atau ${ja('〜からです')}.</p>`,
    cam: { target: [ST.email + 0.6, 1, 0], az: -10, el: 32, dist: 26 }, lit: 'email', look: {}, scene: 'email',
    fig: "Lima bagian sebuah balasan",
  },
  {
    kicker: '2.11 · the Story Narration', title: "Narasi Cerita", sub: "empat gambar, satu cerita, disambung",
    body: `
      <p class="lede">Soal 3 ujian: empat gambar, dan cerita yang kamu tulis yang ‘mengikuti urutan gambar’. ${M.POINTS[0]} poin, ${M.WRITING.weight}% dari ujian.</p>
      <p>Gambar menata empat gambar dan menyambungnya, berurutan, dengan kata-kata yang menggerakkan sebuah cerita (merah). Sebuah cerita untuknya, ditulis untuk Atlas:</p>
      ${passage(M.STORY.map(s => s.ja))}
      <table class="data">${M.STORY.map((s, i) => row([`${i + 1}`, ja(rb(s.join, s.read)), s.en, s.pic])).join('')}</table>
      <p>Rubrik menilai pengembangan narasi (keempat gambar, cerita yang utuh, rincian dan dialog), organisasi (awal, tengah, dan akhir, disambung oleh penanda kohesi), dan penguasaan bahasa. Jadi:</p>
      <ul>
        <li>Satu atau dua kalimat per gambar, dalam kala lampau, です・ます atau bentuk biasa tetapi jangan keduanya.</li>
        <li>Rincian yang tidak ditunjukkan gambar mana pun (mengapa ia lupa payung) dan satu baris dialog dalam ${ja('「」')} mengangkat cerita di atas sekadar deskripsi.</li>
        <li>Perkenalkan seorang tokoh dengan ${ja('が')}, lalu lanjutkan dengan ${ja('は')} (Bab 1).</li>
      </ul>`,
    cam: { target: [ST.story, 0.8, 0.6], az: 0, el: 40, dist: 50 }, lit: 'joins', look: {}, scene: 'story',
    fig: "Empat gambar, disambung berurutan",
  },
  {
    kicker: "Ujian · tugas menulis", title: "Cara tulisan dinilai", sub: "dua tugas, tiga baris masing-masing",
    body: `
      <p class="lede">Bagian I, Bagian B: dua tugas menulis dalam ${M.WRITING.minutes} menit, ${M.POINTS[0]} poin masing-masing, ${M.WRITING.weight}% dari ujian masing-masing.</p>
      <table class="data"><tr><th>baris</th>${M.WRITING.tasks.map(t => `<th>${t.name}</th>`).join('')}</tr>${[0, 1, 2].map(i => row([M.WRITING.tasks[0].rows[i][0].replace('Narrative', 'Narrative / message'), ...M.WRITING.tasks.map(t => `${t.rows[i][1]} points`)])).join('')}</table>
      <p>Gambar menggambar baris setiap tugas sebagai batang poin. Kedua rubrik berbentuk sama: isi 3, organisasi 2, bahasa 3. Artinya jawaban singkat yang aman tidak bisa bernilai baik: isi dan organisasi bersama-sama adalah 5 dari 8 poin, dan keduanya menuntutmu menulis cukup banyak untuk mengembangkan dan menyambung.</p>
      <ul>
        <li>Habiskan sekitar semenit untuk merencanakan masing-masing: apa yang terjadi di setiap gambar; apa yang akan kamu katakan pada setiap permintaan.</li>
        <li>Tulis sekali jalan, lalu pakai menit-menit terakhir untuk memeriksa partikel, akhiran verba, dan register.</li>
        <li>Mengetik: IME mengubah kana menjadi kanji. Kana tidak pernah salah; kanji yang salah bisa terjadi. Bila ragu, biarkan dalam kana.</li>
      </ul>`,
    cam: { target: [ST.rubric, 1.4, 0.6], az: 0, el: 24, dist: 30 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "Isi, organisasi, bahasa",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Dunia dalam relief kertas, dipotong ke Pasifik dan Amerika.", facts: () => [['lit', "Jepang dan tiga komunitas keturunan Jepang"]] },
  japan: { text: "Jepang, tempat bahasa Jepang menjadi bahasa nasional.", facts: () => [['language', '日本語']] },
  ...Object.fromEntries(M.ABROAD.map((a, i) => [`a${i}`, { text: `${a.name} (${a.ja}): emigrasi terorganisasi dari Jepang bermula pada ${a.year}.`, facts: () => [['began', `${a.year}`]] }])),
  ...Object.fromEntries(M.LEVELS.map((l, i) => [`lv${i}`, { text: `${l.name} (${l.ja}), untuk ${l.to}.`, facts: () => [['says', l.say], ['means', l.en]] }])),
  flyer: { text: "Sebuah brosur yang ditulis untuk Atlas: materi promosi. Baris khalayaknya merah; baris yang mengundang kelompok kedua biru.", facts: () => [['audience', '小学生'], ['also', '保護者']] },
  views: { text: "Poin dua penutur sebagai dua kolom. Ikatan menghubungkan satu poin yang dikemukakan keduanya.", facts: () => [["mereka sepakat", M.VIEWS[0].points[M.AGREE]]] },
  loans: { text: "Kata serapan dalam katakana, masing-masing dari pergaulan yang berbeda.", facts: s => { const l = M.LOANS[M.turn(s, 'loan', M.LOANS.length).k]; return [[l.w, `${l.en}, sejak ${l.from}`]]; } },
  teboard: { text: "Bentuk te: akhiran bentuk kamus menentukan aturannya.", facts: s => { const t = M.TE[M.turn(s, 'te', M.TE.length).k]; return [[t.dict, t.te], ['rule', t.rule]]; } },
  chain: { text: "Rangkaian bentuk te; hanya verba terakhir yang membawa kala.", facts: () => [["kala dari", M.CHAIN.at(-1).w]] },
  day: { text: "Satu hari ungkapan baku, 6:00 sampai 22:00.", facts: s => { const d = M.dayU(M.U(s, 'day')); return [['hour', `${Math.floor(d.now)}:00`]]; } },
  ...Object.fromEntries(M.DAY.map((d, i) => [`d${i}`, { text: `${d.say}: ${d.en}.`, facts: () => [['at', `${d.h}:00`], ['reply', d.reply || 'none']] }])),
  genko: { text: "Genkō yōshi: satu karakter per petak, termasuk tanda baca dan kana kecil.", facts: s => { const k = M.turn(s, 'genko', M.RULES.length).k; return [[`rule ${k + 1}`, M.RULES[k].rule]]; } },
  ne: { text: "Sebuah kalimat yang partikel terakhirnya menentukan nadanya.", facts: s => { const n = M.NE[M.neU(M.U(s, 'ne')).k]; return [[n.end, n.does]]; } },
  email: { text: "Balasan email dalam lima bagian: salam, kedua jawaban, pertanyaan balik, penutup.", facts: s => { const k = M.emailU(M.U(s, 'email')).k; return [['part', M.EMAIL.parts[k].name]]; } },
  ...Object.fromEntries(M.STORY.map((st, i) => [`f${i}`, { text: `Gambar ${i + 1}: ${st.pic}.`, facts: () => [["disambung oleh", `${st.join} (${st.en})`]] }])),
  joins: { text: "Kata penyambung yang membawa cerita dari satu gambar ke gambar berikutnya.", facts: () => M.STORY.map(s => [s.join, s.en]) },
  ...Object.fromEntries(M.WRITING.tasks.map((t, i) => [`t${i}`, { text: `${t.name}: ${M.POINTS[i]} poin.`, facts: () => t.rows.map(([n, p]) => [n, `${p}`]) }])),
  rubric: { text: `Kedua tugas menulis berbagi ${M.WRITING.minutes} menit.`, facts: () => [['each', `${M.WRITING.weight}% dari ujian`]] },
};
