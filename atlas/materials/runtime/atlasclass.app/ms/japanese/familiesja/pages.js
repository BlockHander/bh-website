// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the email, the announcement, the audio scripts) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana (<ruby>) on harder kanji, and
// voiced through listen() (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026)
// is quoted where it is quoted.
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
    kicker: "Bab 1", title: "Keluarga dan komuniti", sub: "Jepun, bahasa Jepun, dan bagaimana kursus ini berjalan",
    body: `
      <p class="lede">AP Japanese ialah kursus berkomunikasi: memahami bahasa Jepun yang anda baca dan dengar, dan membuat diri anda difahami, tentang kehidupan sebenar di tempat sebenar.</p>
      <p>Bahasa Jepun dituturkan oleh kira-kira ${M.PEOPLE} juta orang di Jepun, dan oleh masyarakat keturunan Jepun dari Hawai‘i hingga São Paulo. Rajah menyalakan wilayah utama Jepun satu demi satu: ${M.REGIONS.map(r => `${ja(rb(r.ja, r.read))} (${r.name})`).join(', ')}.</p>
      <p>College Board membina kursus ini atas tiga <b>mod komunikasi</b>:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>Enam unit ialah tema, bukan bab tatabahasa: ${M.UNITS.join(', ')}. Tatabahasa hadir di tempat tugasan memerlukannya. Setiap bab di sini mengambil satu tema, objektif pembelajarannya, bacaan dan audio jenis tugasannya, serta tatabahasa dan kosa kata yang diperlukan oleh tugasan itu.</p>
      <p>Unit 1 bertanya: ${ja('日本語を話す社会で、「家族」はどのように出来ていますか。')} (Apakah yang membentuk sebuah keluarga dalam masyarakat berbahasa Jepun?) dan bagaimana keluarga dan masyarakat mengalami dunia hari ini.</p>
      <p>Satu catatan tentang halaman ini: bahasa Jepun di sini berpegang pada kanji dalam senarai kursus AP, dengan bacaan dalam kana kecil (furigana) di atas kanji yang lebih sukar, seperti yang dicetak oleh buku teks Jepun.</p>
`,
    cam: { target: [ST.map, 0, -1], az: 0, el: 66, dist: 92 }, lit: 'r1', look: {}, scene: 'map',
    fig: "Tempat bahasa Jepun dituturkan",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "Produk, amalan, perspektif", sub: "apa yang dihasilkan orang, apa yang mereka lakukan, dan mengapa",
    body: `
      <p class="lede">Setiap perkara budaya yang dinilai dalam peperiksaan berpunca daripada tiga perkataan yang digunakan oleh CED dengan tepat.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.def}.</li>`).join('')}</ul>
      <p>Rajah membina satu contoh, Tahun Baharu (${ja(rb('お正月', 'おしょうがつ'))}). <b>Hasilnya</b> ialah ${ja('おせち料理')}, hidangan yang dibungkus dalam kotak bertindan (biru), masing-masing dengan satu harapan yang dilampirkan:</p>
      <table class="data">${M.OSECHI.map(([w, r, en, wish]) => row([ja(rb(w, r)), en, wish])).join('')}</table>
      <p><b>Amalan</b>: keluarga berkumpul pada Hari Tahun Baharu, makan osechi bersama dan membuat lawatan pertama tahun itu ke kuil, ${ja(rb('初詣', 'はつもうで'))}. Di bawah kedua-duanya ialah <b>perspektif</b> (merah): ${M.PPP[2].eg}.</p>
      <p>Perspektif dilukis sebagai tapak tempat yang lain berdiri, kerana begitulah garis panduan pemarkahan menggunakannya: baris pemahaman budaya dalam pembentangan meminta contoh yang menunjukkan ‘hubungan antara perspektif budaya dengan hasil/amalan budaya.’ Menamakan hidangan hanya memerihalkan; menyatakan mengapa setiap satu dimakan menerangkan.</p>
`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Satu amalan yang berdiri di atas satu perspektif",
  },
  {
    kicker: '1.2 · reading kana and kanji', title: "Tiga tulisan dalam satu ayat", sub: "kanji untuk makna, hiragana untuk tatabahasa, katakana untuk kata pinjaman",
    body: `
      <p class="lede">Setiap soalan butiran bermula dengan membaca ayat, dan satu ayat bahasa Jepun mencampurkan tiga tulisan.</p>
      <p>${ja(`${rb('私', 'わたし')}はアメリカの${rb('高校生', 'こうこうせい')}です。`)} (Saya seorang pelajar sekolah menengah Amerika.) Rajah menyalakan setiap tulisan silih berganti:</p>
      <table class="data"><tr><th>tulisan</th><th>berfungsi</th><th>berapa banyak</th></tr>${M.SCRIPTS.map(s => row([`${ja(s.ja)} ${s.name}`, s.does, s.n])).join('')}</table>
      <p>Coraknya ialah alat membaca. Satu rangkaian kanji biasanya kandungan (kata nama, batang kata kerja); hiragana selepasnya ialah tatabahasa (partikel, akhiran): ${ja('食べます')} ialah kanji 食 ‘makan’ + ${ja('べます')}. Katakana menandakan perkataan pinjaman: ${ja('アメリカ')} (Amerika), ${ja('ホームステイ')} (homestay), ${ja('パーティー')} (parti). Sebutkannya dengan kuat dan sering ia ternyata bahasa Inggeris.</p>
      <p>Tiada ruang antara perkataan, jadi peralihan daripada kanji kepada hiragana ialah tempat mata anda menemui sempadan perkataan. Apabila sesuatu kanji itu baharu, konteks dan hiragana di sekelilingnya masih memberitahu anda jenis perkataan apakah ia.</p>
`,
    cam: { target: [ST.scripts, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'scripts', look: {}, scene: 'scripts',
    fig: "Kanji, hiragana, katakana",
  },
  {
    kicker: '1.3 · correspondence', title: "Sepucuk surat: tujuan dan butiran", sub: "mengapa ia ditulis, dan apa yang dikatakannya",
    body: `
      <p class="lede">Correspondence is one of the reading task types: a letter or an email, and questions on why it was written and what it says.</p>
      <p>An email from a host mother, written for Atlas (the family is hypothetical). ${ja(`${rb('件名', 'けんめい')}：${M.LETTER.subject}`)}</p>
      ${passage(M.LETTER.lines)}
      <p>The <b>purpose</b> (red) is sentence ${M.LETTER.main + 1}: the family is looking forward to Kate’s homestay next month. Sentence 1 is only a greeting (${ja('はじめまして')}: nice to meet you, for a first contact). Everything after sentence 2 is <b>detail</b> (blue) that a question can ask about:</p>
      <ul>
        <li>How many people are in the family? ${ja('五人家族')}: ${M.LETTER.people}, counting the writer.</li>
        <li>Who grows vegetables? ${ja('夫の母')}, her husband’s mother.</li>
        <li>What does she invite Kate to? A festival at the neighborhood shrine (${ja('神社のお祭り')}).</li>
        <li>What does she ask Kate to tell her? Anything she can’t eat (${ja('食べられない物')}).</li>
      </ul>
      <p>Expect paraphrase: a choice will say ‘grandmother’ where the letter says ${ja('夫の母')}, or ‘food allergies or dislikes’ for ${ja('食べられない物')}. And notice how she names her family: ${ja('夫')}, ${ja('娘')}, ${ja('息子')}, the plain words for one’s own people. Page 9 explains why.</p>`,
    cam: { target: [ST.read, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'letter', look: {}, scene: 'read',
    fig: "Ayat yang menjadi tujuan surat itu",
  },
  {
    kicker: '1.4 · instructional guidance', title: "Panduan arahan", sub: "sebuah kejiranan menerangkan cara membuang sampah",
    body: `
      <p class="lede">Panduan Arahan ialah jenis tugasan mendengar: arahan, peraturan atau jadual, dituturkan. Soalan mahukan butiran dengan tepat.</p>
      <p>Sebuah persatuan kejiranan mengalu-alukan penduduk baharu (ditulis untuk Atlas; bandar itu hipotetikal):</p>
      ${say(M.NOTICE, "Dengar pengumuman itu", 'announcement')}
      <p>Mengasingkan sampah isi rumah mengikut jenis, masing-masing pada hari tersendiri, ialah amalan sebenar di seluruh Jepun; setiap bandar menetapkan hari dan peraturannya sendiri. Dalam rajah, seminggu berjalan dari Isnin hingga Ahad (${ja(M.DAYS.join('・'))}), sampah boleh bakar dalam merah dan bahan kitar semula dalam biru:</p>
      <table class="data">${M.GOMI.map(g => row([ja(M.DAYS[g.day] + '曜日'), g.read ? ja(rb(g.ja, g.read)) : ja(g.ja), g.en])).join('')}</table>
      <p>Soalan tentang sumber seperti ini bertanya apa, bila dan di mana: dikeluarkan sebelum ${M.BY} pagi (${ja('朝八時までに')}), di tempat yang dipersetujui di hadapan dewan masyarakat (${ja('公民館の前')}), tidak pernah pada malam sebelumnya. Dengar sebabnya juga: ${ja('カラスがごみを散らかしてしまいますから')}, burung gagak menyepahkannya. Sebab yang diberikan dengan ${ja('から')} ialah sasaran kegemaran soalan ‘mengapa’.</p>
      <p>Hari dalam seminggu: ${ja('月・火・水・木・金・土・日')} (bulan, api, air, kayu, logam, bumi, matahari), masing-masing + ${ja('曜日')}.</p>
`,
    cam: { target: [ST.gomi, 1.2, 0], az: 0, el: 30, dist: 26 }, lit: 'week', look: {}, scene: 'gomi',
    fig: "Hari buang sampah dalam seminggu",
  },
  {
    kicker: '1.5 · audio and chart', title: "Audio dan carta", sub: "laporan radio dengan sebuah tinjauan di sebelahnya",
    body: `
      <p class="lede">Audio dan Carta ialah jenis tugasan mendengar: anda membaca carta, kemudian mendengar audio tentang topik yang sama, dan soalan bertanya tentang setiap satu serta kedua-duanya.</p>
      <p>Carta (tinjauan hipotetikal terhadap ${M.SURVEY.n.toLocaleString('en-US')} pelajar sekolah menengah):</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      <p>Sekarang laporannya, dengan seorang juruhebah dan seorang pelajar (ditulis untuk Atlas):</p>
      ${say(M.REPORT, "Dengar laporan itu", 'report')}
      <p>Audio menukar nombor dalam carta menjadi perkataan. ${M.SURVEY.rows[0][2]}% menjadi ${ja(rb('約四割', 'やくよんわり'))}, kira-kira empat daripada sepuluh (${ja('割')} ialah sepersepuluh); ${M.SURVEY.rows[M.CHART_KEY][2]}% menjadi ${ja('十人に一人ぐらい')}, kira-kira satu daripada sepuluh (merah dalam rajah). Kemudian pelajar itu memberi sebab yang tidak dapat diberikan oleh carta: ibu bapa bekerja lewat, dan hidangan periuk panas keluarga pada malam Ahad.</p>
      <p>Perkataan carta untuk diketahui: ${ja('約')} (kira-kira), ${ja('割')} (sepersepuluh), ${ja('半分')} (separuh), ${ja('増える')} (bertambah), ${ja('減る')} (berkurang), ${ja('一方')} (sebaliknya).</p>
`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 30 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Bar yang dibicarakan oleh laporan itu",
  },
  {
    kicker: '1.6 · particles and word order', title: "Partikel membawa peranan", sub: "kata kerja datang terakhir; yang lain boleh berpindah",
    body: `
      <p class="lede">Bahasa Inggeris menunjukkan siapa melakukan apa melalui susunan perkataan. Bahasa Jepun menunjukkannya dengan partikel, perkataan hiragana kecil selepas setiap kata nama, dan meletakkan kata kerja di hujung.</p>
      <p>${ja(`${rb('母', 'はは')}は${rb('毎朝', 'まいあさ')}${rb('台所', 'だいどころ')}でお${rb('弁当', 'べんとう')}を${rb('作', 'つく')}ります。`)} Ibu saya membuat bekal makan tengah hari di dapur setiap pagi.</p>
      <p>Dalam rajah, setiap kata nama bergerak bersama partikelnya (merah), dan ketulan bertukar tempat; kata kerja (biru) tidak pernah berpindah dari hujung. Ketiga-tiga susunan bermaksud perkara yang sama, kerana partikel, bukan kedudukan, yang menyatakan siapa melakukan apa:</p>
      <table class="data">${M.PARTICLES.map(p => row([ja(p.p), p.does, ja(p.eg), p.en])).join('')}</table>
      <p>Susunan lalai ialah topik, masa, tempat, objek, kata kerja, dan itulah susunan paling selamat untuk menulis. Tetapi apabila anda mendengar, jangan menunggu susunan perkataan memberitahu peranan: dengar ${ja('は')}, ${ja('を')}, ${ja('に')}, ${ja('で')}. Dan ayat belum selesai sehingga kata kerja: ${ja('作ります')} dan ${ja('作りません')} (tidak membuat) hanya berbeza pada suku kata terakhir.</p>
      <p>Perhatikan ejaannya: partikel topik ditulis ${ja('は')} tetapi disebut <i>wa</i>; partikel objek ditulis ${ja('を')} dan disebut <i>o</i>.</p>
`,
    cam: { target: [ST.order, 0.6, 0.4], az: 0, el: 42, dist: 44 }, lit: 'order', look: {}, scene: 'order',
    fig: "Ketulan berpindah; kata kerja kekal di akhir",
  },
  {
    kicker: '1.7 · wa and ga', title: "は dan が", sub: "topik, dan maklumat baharu",
    body: `
      <p class="lede">Kedua-duanya boleh berada selepas subjek, dan perbezaannya ialah apa yang sudah diketahui oleh pendengar.</p>
      <table class="data"><tr><th>soalan</th><th>jawapan</th><th></th></tr>${M.WAGA.map(w => row([ja(w.q) + `<br>${w.qen}`, ja(w.a.join('')), w.en])).join('')}</table>
      <ul>
        <li><b>${ja('が')}</b> menandakan subjek sebagai berita: jawapan kepada <i>siapa?</i> atau <i>apa?</i> Kata tanya mengambil ${ja('が')} (${ja('だれが')}, ${ja('何が')}), begitu juga jawapannya.</li>
        <li><b>${ja('は')}</b> menandakan topik, sesuatu yang sudah ada di atas meja: ‘bagi nenek saya, …’. Ia juga membina pertentangan: ${ja('祖母は来ませんでした')} membayangkan bahawa orang lain memang datang.</li>
        <li>Selepas kesukaan, kehendak dan kebolehan, objek mengambil ${ja('が')}: ${ja('すしが好きです')}, ${ja('日本語が分かります')}. Halaman 10 menggunakannya.</li>
      </ul>
      <p>Petua untuk menulis: perkenalkan sesuatu yang baharu dengan ${ja('が')}, kemudian teruskan bercakap tentangnya dengan ${ja('は')}. ${ja('昔、ある村におじいさんがいました。おじいさんは、毎日山へ行きました。')} (Dahulu kala di sebuah kampung ada seorang lelaki tua. Lelaki tua itu pergi ke gunung setiap hari.) Begitulah cerita Jepun bermula, dan Story Narration memberi ganjaran kepadanya.</p>
`,
    cam: { target: [ST.waga - 1.2, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'wg0', look: {}, scene: 'waga',
    fig: "Siapa yang datang, dan bagaimana pula dengan dia",
  },
  {
    kicker: '1.8 · family vocabulary', title: "Keluarga saya dan keluarga anda", sub: "uchi dan soto: satu keluarga, dua set perkataan",
    body: `
      <p class="lede">Bahasa Jepun mempunyai dua perkataan bagi kebanyakan saudara: satu yang biasa untuk keluarga sendiri apabila bercakap dengan orang luar, dan satu yang sopan untuk keluarga orang lain.</p>
      <p>Rajah menamakan satu keluarga dalam kedua-dua cara: mula-mula sebagai keluarga penutur sendiri (dalam garis biru: ${ja(rb('内', 'うち'))}, <i>uchi</i>), kemudian sebagai keluarga orang lain (merah: ${ja(rb('外', 'そと'))}, <i>soto</i>).</p>
      <table class="data"><tr><th></th><th>… saya</th><th>… anda</th></tr>${M.TREE.filter(t => t.key !== 'me').map(t => row([t.en, ja(rb(t.mine, t.mr)), ja(t.yours)])).join('')}${M.MORE.map(([w, r, y, en]) => row([en, ja(rb(w, r)), ja(y)])).join('')}</table>
      <ul>
        <li>${ja('私の母は先生です。')} Ibu saya seorang guru. ${ja('田中さんのお母さんは先生ですか。')} Adakah ibu Tanaka seorang guru?</li>
        <li>Dalam keluarga, orang menggunakan set yang sopan untuk memanggil satu sama lain: seorang anak memanggil ${ja('お母さん！')}, tidak pernah ${ja('はは')}.</li>
      </ul>
      <p>Ini ialah amalan yang menunjukkan sebuah perspektif: penutur merendahkan kumpulan sendiri dan meninggikan kumpulan pendengar. Garis yang sama antara dalam dan luar merentasi syarikat dan sekolah, dan ia ialah punca tahap kesopanan dalam Bab 2. Dalam Email Response, menggunakan ${ja('母')} untuk ibu anda dan ${ja('お母さん')} untuk ibu kawan anda ialah sebahagian daripada laras bahasa yang dinilai oleh rubrik.</p>
`,
    cam: { target: [ST.family, 1, 0.4], az: 0, el: 42, dist: 30 }, lit: 'family', look: {}, scene: 'family',
    fig: "Satu keluarga, dinamakan dalam dua cara",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "Menyatakan apa yang anda suka dan fikirkan", sub: "〜が好きです dan 〜と思います",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first pattern for it puts ${ja('が')} where English puts the object.</p>
      <p>${ja(`${rb('好', 'す')}き`)} is an adjective (‘liked’), not a verb, so the thing liked is marked with ${ja('が')}, not ${ja('を')}. In the figure the thing liked (blue) changes and the particle (red) stays: ${M.SUKI.map(s => `${ja(s.words.join(''))} (${s.en})`).join('; ')}.</p>
      <table class="data">${M.OPINION.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <ul>
        <li>An opinion is ${ja('〜と思います')} after the plain form: ${ja('家族と食べるのは大切だと思います。')} I think eating with your family is important.</li>
        <li>A reason follows with ${ja('から')} or ${ja('ので')}: ${ja('にぎやかだから、夏祭りが好きです。')}</li>
      </ul>
      <p>On the speaking tasks an opinion with a reason and an example is worth far more than the opinion alone.</p>
      ${one('私は夏祭りが大好きです。友だちと浴衣を着て、花火を見るのが楽しいからです。', "Dengar: pendapat dengan sebab")}`,
    cam: { target: [ST.suki, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'suki', look: {}, scene: 'suki',
    fig: "が menandakan perkara yang disukai",
  },
  {
    kicker: '1.10 · circumlocution', title: "Apabila anda tiada perkataannya", sub: "perihalkannya dengan klausa sebelum kata nama",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary; this is how you keep talking.</p>
      <p>In the figure a speaker doesn’t know the Japanese for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${ja(`${M.GAP.before}${M.GAP.fill.join('')}${M.GAP.after}`)} (On Saturday we’re having a party where everyone brings food.)</p>
      <p>The tool is the Japanese relative clause: the whole description goes <b>before</b> the noun, with the verb in the plain form, and no word for <i>that</i> or <i>where</i>. ${ja('みんなが料理を持ってくる')} + ${ja('パーティー')} = a party everyone brings food to.</p>
      <table class="data">${M.FRAMES.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>The rubric rewards this. A Japanese description, even a long one, keeps you in the language; an English word drops you out of it. Paraphrase is the same move for whole sentences: if a structure goes wrong, restart a simpler one with ${ja('つまり')} (in other words).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 44 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "Satu huraian di tempat perkataan itu",
  },
  {
    kicker: '1.11 · pronunciation', title: "Rentak: mora", sub: "vokal panjang dan っ kecil masing-masing mengambil satu rentak",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. In Japanese that starts with timing.</p>
      <p>Japanese is counted in <b>morae</b>, beats of about equal length: each kana is one beat, and so is ${ja('ん')}, the second half of a long vowel, and the small ${ja('っ')} (a held stop). The figure lays words out as beat tiles of one width. In each pair the longer word has one beat more (red), and that beat changes the meaning:</p>
      <table class="data">${M.MORA.map(m => row([ja(m.a.join('')), m.en[0], ja(m.b.join('')), m.en[1], m.why, one(m.b.join(''), "Dengar")])).join('')}</table>
      <p>English speakers tend to shorten long vowels and skip ${ja('っ')}, which is how ${ja('おばあさん')} (grandmother) comes out as ${ja('おばさん')} (aunt). Clap the beats while you practice: ${ja('と・う・きょ・う')} is four.</p>
      <p>Japanese also has pitch: ${ja('はし')} can be <i>chopsticks</i> or <i>bridge</i> by which beat is high. Context nearly always settles it, so beats come first.</p>`,
    cam: { target: [ST.mora - 1.5, 0.5, 0], az: 0, el: 52, dist: 36 }, lit: 'm01', look: {}, scene: 'mora',
    fig: "Satu rentak lebih, satu perkataan berbeza",
  },
  {
    kicker: '1.12 · the Project Q&A', title: "Soal Jawab Projek", sub: "empat soalan, masing-masing didengar dua kali, 40 saat setiap satu",
    body: `
      <p class="lede">The exam’s spoken interpersonal task: after your Project Presentation, a recorded interlocutor asks four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth ${M.QA.weight}% of the exam (${M.QA.points} points).</p>
      <p>A practice set, on a presentation about New Year customs:</p>
      ${say(M.QA.intro, "Dengar: pengenalan", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `Soalan ${i + 1}`, kind: 'prompt', plays: M.QA.plays })} <i>${M.QA.en[i]}</i></li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer in your first sentence, then support it: a reason (${ja('〜からです')}) and an example (${ja('たとえば')}).</li>
        <li>Question 3 asks for the comparison outright: ${ja('私のコミュニティーでは、〜。でも、日本では〜。')}</li>
        <li>Stay polite: the interlocutor uses ${ja('です・ます')}, and so should you.</li>
        <li>Correct yourself out loud when you hear a slip (${ja('あ、すみません、〜です')}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Soalan merentasi jurang",
  },
  {
    kicker: "Peperiksaan · aneka pilihan", title: "Bagaimana aneka pilihan berfungsi", sub: "sebelas set lima, ditanya dalam bahasa Inggeris",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two Japanese sources and five questions about them. The questions and choices are in English; the sources are in Japanese.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb a ladder: details, the main idea or purpose, who it is for, the writer’s feelings, a word or a kanji in context (the course description’s own sample asks what ${ja('寮')} means in a letter), and what you can infer.</p>
      <p>Habits that pay:</p>
      <ul>
        <li>Read the questions before the audio plays, so you listen for something.</li>
        <li>An unknown kanji: use the kana around it and the context, as the questions expect.</li>
        <li>Answers follow the order of the source; the last question is often about the whole.</li>
      </ul>`,
    cam: { target: [ST.sets, 1.6, 0.6], az: -10, el: 24, dist: 26 }, lit: 'five', look: {}, scene: 'sets',
    fig: "Satu sumber, lima soalan",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Jepun dan jirannya: kepulauan dengan empat pulau utama dan banyak pulau kecil, dari Hokkaido di utara hingga Okinawa di selatan.", facts: () => [['people', `kira-kira ${M.PEOPLE} juta`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.ja}, ${r.read}).`, facts: () => [['region', `${i + 1} of ${M.REGIONS.length}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.ja}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  scripts: { text: "Satu ayat, tiga tulisan: kanji untuk makna, hiragana untuk tatabahasa, katakana untuk perkataan pinjaman.", facts: s => { const k = M.turn(s, 'scripts', M.SCRIPTS.length).k; return [['lit', `${M.SCRIPTS[k].name} (${M.SCRIPTS[k].ja})`]]; } },
  letter: { text: "E-mel yang ditulis untuk Atlas: surat-menyurat. Tujuannya ialah ayat 2; selebihnya butiran.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "tujuan dan butirannya" : p.main > 0.5 && p.back < 0.5 ? "tujuan" : "belum ada"]]; } },
  week: { text: "Seminggu hari buang sampah di sebuah bandar hipotetikal. Sampah boleh bakar dalam merah, bahan kitar semula dalam biru.", facts: () => [["dikeluarkan sebelum", `${M.BY}:00 pagi`]] },
  ...Object.fromEntries(M.GOMI.map((g, i) => [`g${i}`, { text: `${M.DAYS_EN[g.day]}: ${g.en} (${g.ja}).`, facts: () => [['day', `${M.DAYS[g.day]}曜日`]] }])),
  chart: { text: `Tinjauan terhadap ${M.SURVEY.n.toLocaleString('en-US')} pelajar (hipotetikal): kekerapan mereka makan malam bersama keluarga.`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: "Baris yang diketengahkan oleh laporan: kira-kira seorang daripada sepuluh pelajar hampir tidak pernah makan malam bersama keluarga.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "Sumber audio: seorang juruhebah dan seorang pelajar, ditulis untuk Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  order: { text: "Sebuah ayat dalam ketulan: setiap kata nama dengan partikelnya (merah), kata kerja (biru) di akhir. Ketulan boleh bertukar susunan; maknanya kekal.", facts: s => { const k = M.turn(s, 'order', M.ORDERS.length).k; return [['now', M.ORDERS[k].map(c => M.SENT[c].w + (M.SENT[c].p || '')).join('')]]; } },
  ...Object.fromEntries(M.WAGA.map((w, i) => [`wg${i}`, { text: `${w.q} (${w.qen}) → ${w.a.join('')}`, facts: () => [['means', w.en]] }])),
  family: { text: "Keluarga tiga generasi: datuk nenek di belakang, ibu bapa, kemudian anak-anak.", facts: s => [["dinamakan sebagai", M.familyU(M.U(s, 'family')).soto > 0.5 ? "keluarga orang lain (soto)" : "keluarga sendiri (uchi)"]] },
  uchi: { text: "Uchi, kumpulan dalam: apabila bercakap dengan orang luar tentang keluarga sendiri, anda menggunakan perkataan biasa (母, 父), bukan yang sopan.", facts: () => [["ibu saya", "母 (はは)"], ["ibu anda", 'お母さん']] },
  suki: { text: "Pendapat dengan 好き. 好き ialah kata sifat, jadi perkara yang disukai mengambil が, bukan を.", facts: s => { const p = M.sukiU(M.U(s, 'suki')); return [['now', M.SUKI[p.swap > 0.5 && p.back < 0.5 ? 1 : 0].words.join('')]]; } },
  circ: { text: "Perkataan berliku: ayat diteruskan, dengan satu perihalan (klausa sebelum kata nama) di tempat perkataan itu sepatutnya berada.", facts: () => [['description', M.GAP.fill.join('')]] },
  missing: { text: `Perkataan yang penutur tidak ada (“${M.GAP.missing}”). Bertukar kepada bahasa Inggeris menghilangkan maksudnya; menghuraikannya mengekalkannya.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.MORA.flatMap((m, i) => [0, 1].map(j => [`m${i}${j}`, { text: `${(j ? m.b : m.a).join('')}: ${m.en[j]}.`, facts: () => [['beats', `${(j ? m.b : m.a).length}`], ["perbezaannya", m.why]] }]))),
  people: { text: "Penemu bual (rakaman) dan anda. Setiap soalan didengar dua kali; anda menjawab dalam 40 saat.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "Empat soalan, tidak pernah dilihat lebih awal. Sekurang-kurangnya satu menjemput perbandingan budaya.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "Sumber satu set: dalam bahagian membaca ialah teks (surat, artikel, carta, risalah, teks sastera), dalam bahagian mendengar ialah rakaman.", facts: () => [["set dalam peperiksaan", `${M.EXAM.sets}`]] },
  five: { text: "Lima soalan setiap set, dalam bahasa Inggeris, mengikut susunan sumber.", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
