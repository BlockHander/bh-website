// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the flyer, the conversation, the email, the story) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced
// through listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where
// it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ms/js/speech.js';

const ja = t => `<span lang="ja">${t}</span>`;
const rb = (w, r) => `<ruby>${w}<rt>${r}</rt></ruby>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "Dengar") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="ja">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Bahasa dan budaya", sub: "bagaimana bahasa membawa orang yang menuturkannya",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: who you are talking to changes the words you choose, and the words a language borrows tell its history.</p>
      <p>Japanese travelled with the people who left Japan. The figure lights Japan (red), then two of the places where organized emigration began (blue): ${M.ABROAD.map(a => `${a.name} (${ja(a.ja)}), ${a.year}`).join('; ')}. The first, in ${M.HAWAII.year}, went to ${M.HAWAII.name} (${ja(M.HAWAII.ja)}), off this map in the mid-Pacific. Brazil now has the largest community of Japanese descent outside Japan, and in São Paulo and Honolulu Japanese is still a heritage language passed between generations.</p>
      <p>The unit’s learning objectives are about reading people as well as words: who a text is for and what its speaker thinks and feels. Its grammar is the grammar of relationships and of storytelling: the levels of politeness, and the te-form that strings actions into a story. Its free-response tasks are the two writing questions, the <b>Story Narration</b> and the <b>Email Response</b>.</p>
      <p>The essential question: ${ja('言語と文化はどのように影響し合っていますか。')} (How do language and culture influence each other?)</p>`,
    cam: { target: [ST.map + 5.1, 0, 0.7], az: 0, el: 70, dist: 136 }, lit: 'japan', look: {}, scene: 'map',
    fig: "Bahasa Jepun di dunia",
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
      ${one('先生も、明日の発表会にいらっしゃいますか。', "Dengar: keigo kepada seorang guru")}`,
    cam: { target: [ST.reg, 1, 0], az: 0, el: 40, dist: 40 }, lit: 'lv1', look: {}, scene: 'reg',
    fig: "Soalan yang sama pada tiga jarak",
  },
  {
    kicker: '2.2 · the intended audience', title: "Untuk siapa?", sub: "bahan promosi dan pembacanya",
    body: `
      <p class="lede">Determine the intended audience. A text names its readers, or shows them in its words.</p>
      <p>A flyer, written for Atlas (the library is hypothetical):</p>
      ${passage(M.FLYER.lines)}
      <p>The audience is in line ${M.FLYER.audience + 1} (red): ${ja('小学生のみなさん')}, elementary-school children. The clues pile up: the easy invitation ${ja('〜してみませんか')} (why not try …?), the reassurance that beginners are welcome, and the kana-heavy spelling. Line ${M.FLYER.also + 1} (blue) adds a second group: ${ja(`${rb('保護者', 'ほごしゃ')}の方`)}, parents or guardians, addressed more formally with ${ja('ご参加いただけます')}.</p>
      <p>Audience questions ask ‘For whom is this flyer intended?’ The wrong choices are usually people the text mentions but does not address: here, the teacher (${ja('先生')}) or the library staff.</p>
      <p>Words to know: ${ja('書道')} (calligraphy), ${ja('筆')} (brush), ${ja('持ち物')} (what to bring), ${ja('もうしこみ')} (sign-up).</p>`,
    cam: { target: [ST.promo, 2.6, 0], az: -6, el: 8, dist: 22 }, lit: 'flyer', look: {}, scene: 'promo',
    fig: "Baris yang menamakan pembacanya",
  },
  {
    kicker: '2.3 · point of view', title: "Dua sudut pandangan", sub: "perbualan tentang keigo di tempat kerja",
    body: `
      <p class="lede">Determine the points of view, perspectives, tone, or attitude. Conversation is a listening task type: two speakers, and questions on what each one thinks.</p>
      <p>Two students talk about a part-time job (written for Atlas):</p>
      ${say(M.CONVO, "Dengar perbualan itu")}
      <p>The figure sorts their points into two columns. Aya (A) worries that bad keigo is rude to customers and thinks working will teach it. Ken (B) thinks memorizing the manual is enough and that daily practice is a burden. One tie (red) joins them: both say keigo is hard (${ja('難しい')}).</p>
      <p>How speakers signal a view:</p>
      <ul>
        <li>${ja('〜と思う')} (I think …), ${ja('〜んじゃない？')} (isn’t it …?: a soft suggestion), ${ja('そうかなあ')} (I wonder: polite doubt).</li>
        <li>${ja('でも')} (but) turns from agreement to disagreement: listen for what comes after it.</li>
        <li>Casual speech between friends drops です・ます: ${ja('始めるんだ')}, ${ja('大変だよ')}. That too tells you who they are to each other.</li>
      </ul>`,
    cam: { target: [ST.views, 1.6, 0], az: 0, el: 22, dist: 34 }, lit: 'views', look: {}, scene: 'views',
    fig: "Di mana dua penutur bersetuju",
  },
  {
    kicker: '2.4 · loanwords', title: "Perkataan dari luar negara", sub: "perkataan katakana dan sejarahnya",
    body: `
      <p class="lede">Perkataan pinjaman sesuatu bahasa ialah rekod hubungannya. Bahasa Jepun menulisnya dalam katakana.</p>
      <table class="data"><tr><th></th><th>bermaksud</th><th>daripada</th></tr>${M.LOANS.map(l => row([ja(l.w), l.en, `${l.from}: <i>${l.src}</i>`])).join('')}</table>
      <ul>
        <li>Yang tertua datang daripada pedagang dan mubaligh Portugis pada abad ke-16 (${ja('パン')}) dan Belanda, satu-satunya negara Eropah yang dibenarkan berdagang di Nagasaki semasa zaman Edo (${ja('コーヒー')}).</li>
        <li>Banyak perkataan Inggeris dipendekkan: ${ja('テレビ')}, ${ja('スマホ')} (telefon pintar), ${ja('コンビニ')} (kedai serbaneka).</li>
        <li>Sesetengahnya dibuat di Jepun daripada bahagian Inggeris dan bermaksud sesuatu yang tidak dimaksudkan oleh bahasa Inggeris: ${ja('サラリーマン')} (pekerja pejabat bergaji).</li>
      </ul>
      <p>Apabila anda bertemu katakana yang tidak anda kenal, sebutkannya dengan kuat: bunyinya sering membawa kepada perkataan Inggeris. Tetapi semak makna dalam konteks: ${ja('アルバイト')} ialah kerja sambilan, bukan kerja secara umum.</p>
`,
    cam: { target: [ST.loan, 0.6, 0.6], az: 0, el: 42, dist: 38 }, lit: 'loans', look: {}, scene: 'loan',
    fig: "Dari mana lima perkataan itu datang",
  },
  {
    kicker: '2.5 · the te-form', title: "Bentuk te", sub: "satu peraturan untuk setiap akhiran",
    body: `
      <p class="lede">Bentuk te menyambung kata kerja, membuat permintaan (${ja('〜てください')}), dan membina ${ja('〜ている')}. Ia ialah bentuk kata kerja yang paling diperlukan oleh sebuah cerita.</p>
      <p>Bagi kata kerja る, buang ${ja('る')} dan tambah ${ja('て')}. Bagi kata kerja lain (kata kerja う), peraturannya bergantung pada kana terakhir. Papan menyalakan satu baris pada satu masa:</p>
      <table class="data"><tr><th>akhiran</th><th>bentuk kamus</th><th>bentuk te</th><th></th></tr>${M.TE.map(t => row([ja(t.rule), ja(t.dict), ja(t.te), t.en])).join('')}</table>
      <p>Dua perangkap: ${ja('行く')} berakhir dengan ${ja('く')} tetapi mengambil ${ja('行って')}, bukan ${ja('行いて')}; dan sesetengah kata kerja yang berakhir dengan ${ja('る')} ialah kata kerja う: ${ja("帰る → 帰って")}, ${ja("入る → 入って")}, ${ja("走る → 走って")}.</p>
      <p>Bentuk lampau (${ja('た')}) mengikut peraturan yang sama sepenuhnya: ${ja("買って / 買った")}, ${ja("読んで / 読んだ")}. Pelajari satu dan anda mendapat kedua-duanya.</p>
`,
    cam: { target: [ST.te, 0, 0.4], az: 0, el: 60, dist: 30 }, lit: 'teboard', look: {}, scene: 'te',
    fig: "Bentuk kamus kepada bentuk te",
  },
  {
    kicker: '2.6 · verb chains', title: "Merantai perbuatan", sub: "te, te, te, dan kala di hujung",
    body: `
      <p class="lede">Satu ayat bahasa Jepun boleh membawa seluruh urutan perbuatan: setiap kata kerja kecuali yang terakhir berada dalam bentuk te, dan hanya yang terakhir membawa kala dan kesopanan.</p>
      <p>${ja(`${rb('朝', 'あさ')}${rb('起', 'お')}きて、${rb('顔', 'かお')}を${rb('洗', 'あら')}って、ご${rb('飯', 'はん')}を${rb('食', 'た')}べて、${rb('学校', 'がっこう')}に${rb('行', 'い')}きました。`)}</p>
      <p>Dalam rajah, bentuk te (merah) tiba mengikut susunan dan kata kerja terakhir (biru) menutup rantaian: ${M.CHAIN.map(c => c.en).join(' ')} Kerana ${ja('行きました')} ialah lampau dan sopan, seluruh rantaian menjadi lampau dan sopan.</p>
      <ul>
        <li>Bentuk te bermaksud ‘dan kemudian’: perbuatan berlaku mengikut susunan itu.</li>
        <li>Untuk dua perbuatan tanpa susunan tertentu, gunakan ${ja('〜たり〜たりします')}: ${ja('週末は本を読んだり、映画を見たりします')}.</li>
        <li>Jangan merantai tanpa henti: tiga atau empat perbuatan setiap ayat mudah dibaca; sepuluh kedengaran seperti senarai.</li>
      </ul>
      <p>Story Narration memberi ganjaran tepat kepada perkara ini: perbuatan mengikut susunan, bersambung, dengan kala yang betul di hujung setiap ayat.</p>
`,
    cam: { target: [ST.chain, 0.6, 0.6], az: 0, el: 40, dist: 40 }, lit: 'chain', look: {}, scene: 'chain',
    fig: "Empat perbuatan, satu kala",
  },
  {
    kicker: '2.7 · culturally relevant expressions', title: "Frasa sehari", sub: "ungkapan tetap dan balasannya",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Japanese daily life runs on set phrases, each with its moment and often its fixed reply.</p>
      <table class="data"><tr><th>when</th><th>you say</th><th>the reply</th></tr>${M.DAY.map(d => row([d.en, ja(d.say), d.reply ? ja(d.reply) : '—'])).join('')}</table>
      <p>The figure runs one day from ${6}:00 to ${22}:00; each phrase rises at its hour (red), its reply beside it (blue).</p>
      <p>These are practices that carry perspectives. ${ja('いただきます')} uses the humble verb for <i>receive</i>: thanks to everyone (and everything) that made the meal. ${ja('いってきます')} means ‘I’ll go and come back’: leaving is spoken as a promise to return. ${ja('お疲れさまでした')} acknowledges shared effort.</p>
      <p>Using one where it fits (${ja('よろしくお願いします')} to end a self-introduction, ${ja('お返事を楽しみにしています')} to close an email) is what the rubrics mean by ‘culturally relevant expressions.’</p>`,
    cam: { target: [ST.day, 1.6, 0.4], az: 0, el: 28, dist: 44 }, lit: 'day', look: {}, scene: 'day',
    fig: "Sehari frasa tetap",
  },
  {
    kicker: '2.8 · written conventions', title: "Menulis dengan betul", sub: "kana, kanji, dan petak genkō yōshi",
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
    fig: "Satu aksara bagi setiap petak",
  },
  {
    kicker: '2.9 · tone and attitude', title: "ね dan よ", sub: "suku kata terakhir menetapkan nada",
    body: `
      <p class="lede">A Japanese sentence often ends with a small particle that tells you how the speaker stands toward the listener. Tone questions live there.</p>
      <table class="data">${M.NE.map(n => row([ja(n.words.join('')), n.does, n.en])).join('')}</table>
      <p>The figure turns the last tile from ${ja('ね')} to ${ja('よ')}; nothing else changes, and the sentence goes from shared to informative.</p>
      <ul>
        <li>${ja('ね')}: agreement and warmth. ${ja('いい天気ですね')} is small talk; it expects ${ja('そうですね')}.</li>
        <li>${ja('よ')}: news or emphasis. Pushed hard, it can sound insistent.</li>
        <li>${ja('か')}: a question. ${ja('かなあ')}: wondering aloud, often a polite doubt.</li>
      </ul>
      ${say([['A', 'この絵、きれいですね。'], ['B', 'そうですね。あ、この画家、来月も展示会をしますよ。']], "Dengar: ね, kemudian よ")}`,
    cam: { target: [ST.ne, 0.6, 0.6], az: 0, el: 42, dist: 26 }, lit: 'ne', look: {}, scene: 'ne',
    fig: "Jubin terakhir bertukar",
  },
  {
    kicker: '2.10 · the Email Response', title: "Respons E-mel", sub: "jawab kedua-dua soalan, mengikut susunan, dalam laras yang betul",
    body: `
      <p class="lede">Soalan 4 dalam peperiksaan: baca e-mel daripada kawan atau ahli masyarakat dan taip balasan yang menjawab kedua-dua permintaannya. Ia bernilai ${M.WRITING.weight}% daripada peperiksaan (${M.EMAIL.points} markah); anda mempunyai ${M.WRITING.minutes} minit untuknya bersama Story Narration.</p>
      <p>E-mel contoh CED, daripada ${ja(M.EMAIL.from)} (subjek ${ja(M.EMAIL.subject)}), bertanya apakah acara bermusim di negara anda dan yang manakah anda paling suka, dan mengapa. Satu balasan, ditulis untuk Atlas, dalam lima bahagian (rajah menggelongsorkan setiap satu silih berganti):</p>
      <table class="data">${M.EMAIL.parts.map(p => row([p.name, ja(p.ja)])).join('')}</table>
      <p>Tiga baris rubrik, dan apa yang memperoleh markah tertinggi bagi setiap satu:</p>
      <ul>${M.EMAIL.rows.map(([n, p]) => `<li><b>${n}</b> (${p} markah)${n === 'Message development' ? ": kedua-dua permintaan dijawab, dengan butiran dan contoh" : n === 'Organization' ? ": ucapan salam dan penutup, serta alat kohesif yang menyambung idea" : ": kepelbagaian kosa kata dan struktur, sedikit kesilapan, satu laras bahasa sepanjang masa"}.</li>`).join('')}</ul>
      <p>Contoh yang kehilangan markah: menjawab soalan pertama sahaja, atau menjawab kedua-duanya dalam satu baris setiap satu tanpa sebab atau contoh. Jawab permintaan 1, kemudian permintaan 2, masing-masing dengan ${ja('たとえば')} atau ${ja('〜からです')}.</p>
`,
    cam: { target: [ST.email + 0.6, 1, 0], az: -10, el: 32, dist: 26 }, lit: 'email', look: {}, scene: 'email',
    fig: "Lima bahagian sebuah balasan",
  },
  {
    kicker: '2.11 · the Story Narration', title: "Penceritaan Kisah", sub: "empat gambar, satu cerita, bersambung",
    body: `
      <p class="lede">Soalan 3 dalam peperiksaan: empat gambar, dan cerita yang anda tulis yang ‘mengikut susunan gambar’. ${M.POINTS[0]} markah, ${M.WRITING.weight}% daripada peperiksaan.</p>
      <p>Rajah menyusun empat gambar dan menyambungnya, mengikut susunan, dengan perkataan yang menggerakkan cerita (merah). Satu cerita untuknya, ditulis untuk Atlas:</p>
      ${passage(M.STORY.map(s => s.ja))}
      <table class="data">${M.STORY.map((s, i) => row([`${i + 1}`, ja(rb(s.join, s.read)), s.en, s.pic])).join('')}</table>
      <p>Rubrik menilai perkembangan naratif (keempat-empat gambar, cerita yang lengkap, butiran dan dialog), organisasi (permulaan, pertengahan dan pengakhiran, disambung oleh alat kohesif), dan kawalan bahasa. Maka:</p>
      <ul>
        <li>Satu atau dua ayat bagi setiap gambar, dalam kala lampau, です・ます atau bentuk biasa tetapi tidak pernah kedua-duanya.</li>
        <li>Satu butiran yang tidak ditunjukkan oleh sebarang gambar (mengapa dia terlupa payung) dan satu baris dialog dalam ${ja('「」')} mengangkat cerita melebihi sekadar perihalan.</li>
        <li>Perkenalkan watak dengan ${ja('が')}, kemudian teruskan dengan ${ja('は')} (Bab 1).</li>
      </ul>
`,
    cam: { target: [ST.story, 0.8, 0.6], az: 0, el: 40, dist: 50 }, lit: 'joins', look: {}, scene: 'story',
    fig: "Empat gambar, bersambung mengikut susunan",
  },
  {
    kicker: "Peperiksaan · tugasan menulis", title: "Bagaimana penulisan dinilai", sub: "dua tugasan, tiga baris setiap satu",
    body: `
      <p class="lede">Bahagian I, Bahagian B: dua tugasan menulis dalam ${M.WRITING.minutes} minit, ${M.POINTS[0]} markah setiap satu, ${M.WRITING.weight}% daripada peperiksaan setiap satu.</p>
      <table class="data"><tr><th>baris</th>${M.WRITING.tasks.map(t => `<th>${t.name}</th>`).join('')}</tr>${[0, 1, 2].map(i => row([M.WRITING.tasks[0].rows[i][0].replace('Narrative', 'Narrative / message'), ...M.WRITING.tasks.map(t => `${t.rows[i][1]} points`)])).join('')}</table>
      <p>Rajah melukis baris setiap tugasan sebagai bar markah. Kedua-dua rubrik mempunyai bentuk yang sama: kandungan 3, organisasi 2, bahasa 3. Itu bermakna jawapan pendek yang selamat tidak boleh mendapat markah baik: kandungan dan organisasi bersama ialah 5 daripada 8 markah, dan kedua-duanya memerlukan anda menulis cukup banyak untuk mengembangkan dan menyambung.</p>
      <ul>
        <li>Luangkan kira-kira seminit untuk merancang setiap satu: apa yang berlaku dalam setiap gambar; apa yang akan anda katakan kepada setiap permintaan.</li>
        <li>Tulis terus, kemudian gunakan minit terakhir untuk menyemak partikel, akhiran kata kerja dan laras bahasa.</li>
        <li>Menaip: IME menukar kana kepada kanji. Kana tidak pernah salah; kanji yang salah boleh jadi. Apabila tidak pasti, biarkan dalam kana.</li>
      </ul>
`,
    cam: { target: [ST.rubric, 1.4, 0.6], az: 0, el: 24, dist: 30 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "Kandungan, organisasi, bahasa",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Dunia dalam relief kertas, dipotong kepada Pasifik dan Amerika.", facts: () => [['lit', "Jepun dan tiga masyarakat keturunan Jepun"]] },
  japan: { text: "Jepun, tempat bahasa Jepun menjadi bahasa kebangsaan.", facts: () => [['language', '日本語']] },
  ...Object.fromEntries(M.ABROAD.map((a, i) => [`a${i}`, { text: `${a.name} (${a.ja}): penghijrahan teratur dari Jepun bermula pada ${a.year}.`, facts: () => [['began', `${a.year}`]] }])),
  ...Object.fromEntries(M.LEVELS.map((l, i) => [`lv${i}`, { text: `${l.name} (${l.ja}), untuk ${l.to}.`, facts: () => [['says', l.say], ['means', l.en]] }])),
  flyer: { text: "Sebuah risalah yang ditulis untuk Atlas: bahan promosi. Baris khalayaknya merah; baris yang menjemput kumpulan kedua biru.", facts: () => [['audience', '小学生'], ['also', '保護者']] },
  views: { text: "Pendapat dua penutur sebagai dua lajur. Ikatan itu menghubungkan satu pendapat yang dikemukakan kedua-duanya.", facts: () => [["mereka bersetuju", M.VIEWS[0].points[M.AGREE]]] },
  loans: { text: "Kata pinjaman dalam katakana, masing-masing daripada hubungan yang berbeza.", facts: s => { const l = M.LOANS[M.turn(s, 'loan', M.LOANS.length).k]; return [[l.w, `${l.en}, dari ${l.from}`]]; } },
  teboard: { text: "Bentuk te: akhiran bentuk kamus menentukan peraturannya.", facts: s => { const t = M.TE[M.turn(s, 'te', M.TE.length).k]; return [[t.dict, t.te], ['rule', t.rule]]; } },
  chain: { text: "Rantaian bentuk te; hanya kata kerja terakhir membawa kala.", facts: () => [["kala daripada", M.CHAIN.at(-1).w]] },
  day: { text: "Sehari frasa tetap, 6:00 hingga 22:00.", facts: s => { const d = M.dayU(M.U(s, 'day')); return [['hour', `${Math.floor(d.now)}:00`]]; } },
  ...Object.fromEntries(M.DAY.map((d, i) => [`d${i}`, { text: `${d.say}: ${d.en}.`, facts: () => [['at', `${d.h}:00`], ['reply', d.reply || 'none']] }])),
  genko: { text: "Genkō yōshi: satu aksara bagi setiap petak, termasuk tanda baca dan kana kecil.", facts: s => { const k = M.turn(s, 'genko', M.RULES.length).k; return [[`rule ${k + 1}`, M.RULES[k].rule]]; } },
  ne: { text: "Sebuah ayat yang partikel terakhirnya menetapkan nadanya.", facts: s => { const n = M.NE[M.neU(M.U(s, 'ne')).k]; return [[n.end, n.does]]; } },
  email: { text: "Balasan e-mel dalam lima bahagian: salam, kedua-dua jawapan, soalan balas, penutup.", facts: s => { const k = M.emailU(M.U(s, 'email')).k; return [['part', M.EMAIL.parts[k].name]]; } },
  ...Object.fromEntries(M.STORY.map((st, i) => [`f${i}`, { text: `Gambar ${i + 1}: ${st.pic}.`, facts: () => [["disambung oleh", `${st.join} (${st.en})`]] }])),
  joins: { text: "Perkataan penyambung yang membawa cerita dari satu gambar ke gambar seterusnya.", facts: () => M.STORY.map(s => [s.join, s.en]) },
  ...Object.fromEntries(M.WRITING.tasks.map((t, i) => [`t${i}`, { text: `${t.name}: ${M.POINTS[i]} markah.`, facts: () => t.rows.map(([n, p]) => [n, `${p}`]) }])),
  rubric: { text: `Kedua-dua tugasan menulis berkongsi ${M.WRITING.minutes} minit.`, facts: () => [['each', `${M.WRITING.weight}% daripada peperiksaan`]] },
};
