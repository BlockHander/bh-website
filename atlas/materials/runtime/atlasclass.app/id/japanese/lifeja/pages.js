// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the article, the ad, the emails, the audio scripts) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced
// through listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where quoted.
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
    kicker: "Bab 5", title: "Kehidupan masa kini", sub: "sekolah, pekerjaan, makanan, waktu luang, perjalanan",
    body: `
      <p class="lede">Unit 5 asks how traditions shape contemporary life, and what shapes a person’s choices: school, work, food, health, media, sports, travel.</p>
      <p>The figure runs one weekday of a Japanese high-school student (a hypothetical but common pattern): ${M.BLOCKS.map(b => `${ja(rb(b.ja, b.read))} (${b.en}) ${M.hm(b.t0)}–${M.hm(b.t1)}`).join(', ')}. Club activities (${ja('部活')}, red) are where many students spend their afternoons, often six days a week.</p>
      <p>Unit 5’s interpretive objectives are the hardest in the course: synthesize meaning to draw logical conclusions, and infer implied meaning through context. Its task types: Audio Report, Conversation, Article, Article and Chart, Promotional Material. Its written tasks are the two on the exam’s writing part: the <b>Story Narration</b> and the <b>Email Response</b>. And it asks for all three cultural objectives, describing, comparing and reflecting.</p>`,
    cam: { target: [ST.day + 1, 0.6, 0], az: -48, el: 28, dist: 30 }, lit: 'b1', look: {}, scene: 'day',
    fig: "Satu hari kerja",
  },
  {
    kicker: '5.1 · cultural products, practices, perspectives', title: "Makan siang sekolah", sub: "siswa menyajikannya, lalu mereka membersihkan",
    body: `
      <p class="lede">At most Japanese elementary and junior-high schools, lunch is part of the school day, and students run it.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.eg}.</li>`).join('')}</ul>
      <p>The <b>product</b> (blue) is the tray: ${ja(rb('給食', 'きゅうしょく'))}, one menu for everyone, eaten in the classroom with the teacher. The <b>practice</b>: students on ${ja(rb('給食当番', 'きゅうしょくとうばん'))}, in white coats and caps, serve their classmates; everyone says ${ja('いただきます')} together; afterwards the class cleans its own room (${ja(rb('掃除', 'そうじ'))}).</p>
      <p>The <b>perspective</b> (red): school teaches how to live in a group, taking turns and taking responsibility, as well as subjects. Reflect on the significance of a practice like this: not just that students clean, but what a school that has them clean believes.</p>`,
    cam: { target: [ST.ppp, 1, -0.6], az: -20, el: 32, dist: 32 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Makan siang bertumpu pada sebuah perspektif",
  },
  {
    kicker: '5.2 · inferring implied meaning', title: "Seberapa yakin pembicaranya?", sub: "かもしれない, そうだ, でしょう, はずだ",
    body: `
      <p class="lede">Infer implied meaning through context. Japanese speakers rarely state things flatly; the sentence ending tells you how sure they are.</p>
      <table class="data">${M.SURE.map(w => row([ja(w.ja), w.en, ja(w.eg)])).join('')}</table>
      <p>The figure orders them from less sure to more sure (the heights show the order, not a measure). Now a conversation between two club members (written for Atlas):</p>
      ${say(M.CONVO, "Dengarkan percakapannya")}
      <p>What can you infer? Yuto has had a cough since yesterday (${ja('ずっとせきが出ていて')}), so he missed practice. His friend thinks he <i>might</i> miss tomorrow’s game (${ja('無理かもしれない')}). He will play anyway, and his reason, ${ja('キャプテンだし、みんなに迷惑をかけたくないから')}, says what he values: not letting the team down. A question asking “What does Yuto’s answer suggest about him?” wants that inference, which no single line states.</p>
      <p>Also listen for the trailing ${ja('…')}: a sentence left unfinished (${ja('熱はないんだけど')}, I don’t have a fever, but…) asks the listener to fill in the rest.</p>`,
    cam: { target: [ST.sure, 1.2, 0], az: 0, el: 22, dist: 24 }, lit: 'sure', look: {}, scene: 'sure',
    fig: "Dari mungkin sampai seharusnya",
  },
  {
    kicker: '5.3 · drawing conclusions', title: "Artikel dan bagan", sub: "klub sekolah, dalam angka dan kata",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. An Article and Chart set asks what follows from the two together.</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      ${passage(M.ARTICLE)}
      <p>The article puts the chart into words: ${ja('約八割')} (about eight in ten) is the two club rows together, ${M.IN}%; ${ja('半分を超えた')} is sports clubs at ${M.SURVEY.rows[0][2]}%; ${ja('五人に一人ほど')} is the red bar, ${M.SURVEY.rows[M.CHART_KEY][2]}%. Then it adds what the chart can’t: why some students have no club (part-time jobs, cram school) and that more clubs now rest two days a week.</p>
      <p>A conclusion question might ask which statement both sources support (most students belong to a club) or what the article suggests about club life (it is changing to allow more rest). A choice that is true of the chart but contradicted by the article, or the other way round, is the usual trap.</p>`,
    cam: { target: [ST.chart - 3, 1.6, 0], az: -10, el: 18, dist: 30 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Siswa yang tidak ikut klub",
  },
  {
    kicker: '5.4 · giving and receiving', title: "Memberi, memberi kepada saya, menerima", sub: "あげる, くれる, もらう",
    body: `
      <p class="lede">Bahasa Jepang punya tiga kata kerja untuk satu pertukaran, dan mana yang kamu pakai bergantung pada arahnya relatif terhadap dirimu.</p>
      <table class="data">${M.GIVE.map(g => row([ja(g.v), ja(g.s), g.en, g.rule])).join('')}</table>
      <p>Pada gambar, buku berpindah antara saya (biru) dan seorang teman, dan panah (merah) menunjukkan arahnya. ${ja('あげる')} menunjuk menjauhi saya; ${ja('くれる')} menunjuk ke arah saya; ${ja('もらう')} menggambarkan pemberian ke dalam yang sama dengan penerima sebagai subjek dan pemberi ditandai dengan ${ja('に')} atau ${ja('から')}.</p>
      <ul>
        <li>“Kelompok saya” dihitung sebagai saya: ${ja('友だちが妹にケーキをくれました')} (teman saya memberi adik perempuan saya sebuah kue).</li>
        <li>Dengan bentuk te, kata-kata ini menggambarkan kebaikan hati: ${ja('母が駅まで送ってくれました')}, ibu saya dengan baik hati mengantar saya ke stasiun. Begitulah bahasa Jepang menunjukkan rasa terima kasih tanpa mengucapkan terima kasih, dan Story Narration memberi nilai untuk hal ini.</li>
      </ul>`,
    cam: { target: [ST.give, 1.4, 0.4], az: 0, el: 26, dist: 22 }, lit: 'dir', look: {}, scene: 'give',
    fig: "Ke arah mana hadiah itu pergi",
  },
  {
    kicker: '5.5 · the te-iru form', title: "Sedang berlangsung, atau masih berlaku", sub: "dua makna 〜ている",
    body: `
      <p class="lede">Bentuk te + ${ja('いる')} punya dua makna, dan kata kerjanya yang menentukan makna mana yang dipakai.</p>
      <table class="data">${M.TEIRU.map(t => row([ja(t.s), t.en, t.kind])).join('')}</table>
      <p>Pada garis waktu, bagian merah adalah yang digambarkan oleh ${ja('〜ている')}. Dengan kata kerja tindakan (${ja('見る')}, ${ja('食べる')}, ${ja('勉強する')}), itu adalah tindakan yang berlangsung pada saat ini. Dengan kata kerja perubahan (${ja('結婚する')}, ${ja('住む')}, ${ja('知る')}, ${ja('来る')}), itu adalah keadaan yang ditinggalkan oleh perubahan: tiang biru adalah saat perubahan terjadi, dan bagian merah membentang dari sana sampai sekarang.</p>
      <ul>
        <li>${ja('東京に住んでいます')}: Saya tinggal di Tokyo (saya pindah ke sana dan masih tinggal di sana).</li>
        <li>${ja('田中さんを知っていますか')}: Apakah kamu kenal Tanaka? (Bukan ${ja('知りますか')}.)</li>
        <li>Kebiasaan juga: ${ja('毎朝ジョギングをしています')}, saya jogging setiap pagi.</li>
      </ul>`,
    cam: { target: [ST.teiru, 0.8, 0.4], az: 0, el: 30, dist: 24 }, lit: 'span', look: {}, scene: 'teiru',
    fig: "Sebuah tindakan, dan sebuah keadaan",
  },
  {
    kicker: '5.6 · culturally relevant expressions', title: "Ungkapan sepanjang hari", sub: "ungkapan baku dan jawabannya",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Some phrases go with fixed moments of the day, and a student who uses them sounds like someone who has lived there.</p>
      <table class="data"><tr><th>phrase</th><th>when</th><th>the reply</th></tr>${M.PHRASES.map(p => row([ja(p.ja), p.en, p.reply ? ja(p.reply) : '—'])).join('')}</table>
      <p>The figure lights them along a day. None translates well: ${ja('いただきます')} is literally “I humbly receive,” a thanks to everyone (and everything) that made the meal. ${ja('おつかれさまでした')} acknowledges shared effort, said to teammates after practice or colleagues after work.</p>
      <p>In a Story Narration they are the culturally relevant expressions the language-control row looks for: ${ja('「いってきます！」と言って、家を出ました。')}</p>
      ${one('ただいま。今日は部活で疲れたけど、楽しかったよ。', "Dengarkan: pulang ke rumah")}`,
    cam: { target: [ST.phrases, 0.8, 0.4], az: 0, el: 32, dist: 26 }, lit: 'phrases', look: {}, scene: 'phrases',
    fig: "Ungkapan baku sepanjang hari",
  },
  {
    kicker: '5.7 · cultural comparison', title: "Membandingkan kehidupan sekolah", sub: "baris demi baris, dengan perspektif di bawahnya",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&A asks for a comparison in at least one answer.</p>
      <table class="data"><tr><th>Japan</th><th></th><th>many US schools</th></tr>${M.COMPARE.map(c => row([ja(c.a), c.ae, c.b])).join('')}</table>
      <p>The figure ties each row across (red to blue). A comparison earns the point when it goes past the list to a reason: ${ja('日本では生徒が掃除をしますが、アメリカでは清掃員がします。日本の学校は、自分たちの場所を自分たちで大切にすることを教えているのだと思います。')}</p>
      <p>Useful frames: ${ja('〜では…が、〜では…')} (in A …, but in B …), ${ja('〜と同じように')} (just as), ${ja('〜と違って')} (unlike), ${ja('一方')} (on the other hand). Avoid judging one side better; the rubric asks for understanding, not a verdict.</p>`,
    cam: { target: [ST.compare, 2.6, 0], az: 0, el: 16, dist: 34 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "Jepang dan banyak sekolah di AS, baris demi baris",
  },
  {
    kicker: '5.8 · aizuchi', title: "Mendengarkan dengan bersuara", sub: "jawaban singkat yang menjaga percakapan tetap berjalan",
    body: `
      <p class="lede">Dalam bahasa Jepang, pendengar juga berbicara: jawaban singkat yang disebut ${ja(rb('相づち', 'あいづち'))} menunjukkan bahwa kamu mengikuti pembicaraan.</p>
      <table class="data">${M.AIZUCHI.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>Gambar mengirimkannya satu per satu, dari pendengar kembali ke pembicara. Diam dalam telepon bisa terdengar seperti sambungan terputus; ${ja('なるほど')} atau ${ja('そうですね')} yang ditempatkan dengan tepat adalah bagian dari sopan santun, bukan gangguan.</p>
      <p>Pada ujian, ${ja('そうですね')} juga cara alami untuk memulai jawaban sambil berpikir, dan mengisi detik pertama jawaban Project Q&A jauh lebih baik daripada diam atau “um”: ${ja('そうですね…。私がこのテーマを選んだのは、…')}</p>`,
    cam: { target: [ST.aizuchi, 1.6, 0], az: -6, el: 20, dist: 22 }, lit: 'aizuchi', look: {}, scene: 'aizuchi',
    fig: "Jawaban pendengar",
  },
  {
    kicker: '5.9 · promotional material', title: "Sebuah iklan", sub: "wisata: apa yang ditawarkan, dan dengan syarat apa",
    body: `
      <p class="lede">Promotional Material on the reading part is an ad, a brochure or a web page; the questions ask what it offers, to whom, and under what conditions.</p>
      <p>An ad for an inn in the mountains (written for Atlas; hypothetical):</p>
      ${passage(M.AD)}
      <p>The price line (red): ${ja('平日のご宿泊は、一泊二食付きで一万二千円')}, weekdays ${M.AD_PRICE.toLocaleString('en-US')} yen a night with two meals. The condition (blue): the free shuttle needs a reservation, ${ja('要予約')}. And the last line rules out pets in the inn’s politest way, ${ja('ご遠慮ください')} (literally “please refrain”).</p>
      <p>Drawing conclusions: the price is for weekdays, so a question about a Saturday stay can’t be answered from the ad; someone with a dog should look elsewhere. Ads reward reading every condition.</p>
      <p>Note the honorific language of service: ${ja('ご覧いただけます')}, ${ja('お客様')}, ${ja('ご宿泊')}. Chapter 6 takes it apart.</p>`,
    cam: { target: [ST.promo, 2.4, 0], az: -6, el: 8, dist: 20 }, lit: 'ad', look: {}, scene: 'promo',
    fig: "Harga, dan syaratnya",
  },
  {
    kicker: '5.10 · the Story Narration', title: "Narasi Cerita", sub: "empat gambar, satu cerita utuh",
    body: `
      <p class="lede">Tugas menulis pertama: empat gambar, dan sebuah cerita utuh yang mengikutinya. Bobotnya ${M.WRITE.weight}% dari ujian (${M.STORY.points} poin).</p>
      <p>Perintah dari CED: “Gunakan keempat gambar untuk menceritakan sebuah cerita utuh yang mengikuti urutan gambar.” Sebuah contoh, satu kalimat per gambar, masing-masing dibuka dengan kata penghubung (merah pada gambar):</p>
      <table class="data">${M.STORY.panels.map((p, i) => row([`${i + 1}`, p.en, ja(p.ja)])).join('')}</table>
      <p>Baris-baris rubrik: ${M.STORY.rows.map(([r, n]) => `${r} (${n})`).join(', ')}. Untuk mencapai nilai tertinggi pada masing-masing:</p>
      <ul>
        <li><b>Narasi:</b> keempat gambar, ditambah rincian dan dialog yang tidak ditunjukkan gambar: ${ja('「あっ、遅刻だ！」')}.</li>
        <li><b>Organisasi:</b> awal, tengah, dan akhir, dihubungkan dengan beragam sarana: ${ja('ある朝、それから、すると、ところが、最後に')}.</li>
        <li><b>Penguasaan bahasa:</b> kala lampau secara konsisten, dengan bentuk te, ${ja('〜ながら')}, ${ja('〜てしまう')} (penyesalan) dan ${ja('〜てくれる')} (bantuan).</li>
      </ul>`,
    cam: { target: [ST.story, 0.6, 0.4], az: 0, el: 50, dist: 38 }, lit: 'connectors', look: {}, scene: 'story',
    fig: "Empat gambar, empat kata penghubung",
  },
  {
    kicker: '5.11 · the Email Response', title: "Respons Email", sub: "dua pertanyaan, dua jawaban, dengan register yang tepat",
    body: `
      <p class="lede">The second writing task: an email from a friend or someone in the community that asks for two things; you reply to both. It is ${M.WRITE.weight}% of the exam (${M.WRITE.points} points).</p>
      <p>An email written for Atlas. ${ja(`差出人：${M.MAIL.from}　件名：${M.MAIL.subject}`)}</p>
      ${passage(M.MAIL.lines)}
      <p>The two requests are sentences ${M.MAIL.asks.map(i => i + 1).join(' and ')}: what high-school students in your country do on weekends, and which you prefer, weekends or weekdays, and why. The reply in four parts, slid out in the figure:</p>
      <table class="data">${M.REPLY.map(r => row([ja(r.ja), r.en, ja(r.eg)])).join('')}</table>
      <p>Register is scored in the language-control row: the writer uses ${ja('です・ます')}, so you do too, all the way through. Answering only one question caps message development at 2 of 3.</p>`,
    cam: { target: [ST.email, 1, 0], az: -10, el: 40, dist: 24 }, lit: 'reply', look: {}, scene: 'email',
    fig: "Salam, dua jawaban, penutup",
  },
  {
    kicker: "Ujian · bagian menulis", title: "Tiga puluh menit untuk keduanya", sub: "atur kecepatan untuk cerita dan email",
    body: `
      <p class="lede">The two writing tasks share one block of ${M.WRITE.minutes} minutes, and you type both in Japanese.</p>
      <p>The figure splits it evenly, about ${M.WRITE.story} minutes for the story (blue) and ${M.WRITE.email} for the email (red); both are worth ${M.WRITE.points} points. In each:</p>
      <ul>
        <li>Two minutes planning: for the story, a connector and a detail per picture; for the email, which sentences ask the two questions.</li>
        <li>Ten minutes writing; three minutes rereading for particles, verb endings, and the kanji-kana conversion your keyboard chose (${ja('はし')}: ${ja('橋')} or ${ja('箸')}?).</li>
      </ul>
      <p>Typing Japanese means typing the reading in roman letters and converting: <i>kyou</i> → ${ja('今日')}. If a conversion goes wrong, kana is always acceptable; a wrong kanji is a spelling error.</p>`,
    cam: { target: [ST.write, 0.6, 0.4], az: 0, el: 34, dist: 24 }, lit: 'em', look: {}, scene: 'write',
    fig: "Cerita dulu, lalu email",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  day: { text: "Satu hari kerja seorang siswa SMA (hipotetis): sekolah, klub, bimbel.", facts: s => [['now', M.hm(M.dayU(M.U(s, 'day')))]] },
  ...Object.fromEntries(M.BLOCKS.map((b, i) => [`b${i}`, { text: `${b.ja} (${b.read}): ${b.en}.`, facts: () => [['from', M.hm(b.t0)], ['to', M.hm(b.t1)]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.ja}).`, facts: () => [['here', p.eg]] }])),
  sure: { text: "Akhiran yang menunjukkan seberapa yakin pembicaranya, dari kurang yakin ke lebih yakin.", facts: s => { const w = M.SURE[M.turn(s, 'sure', M.SURE.length).k]; return [[w.ja, w.en]]; } },
  chart: { text: `Survei terhadap ${M.SURVEY.n.toLocaleString('en-US')} siswa (hipotetis): keanggotaan klub sekolah.`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: "Baris yang dibicarakan kalimat ketiga artikel: sekitar satu dari lima siswa tidak tergabung dalam klub mana pun.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`], ["ikut klub", `${M.IN}%`]] },
  article: { text: "Artikel yang ditulis untuk Atlas: lima kalimat tentang survei yang sama.", facts: () => [['sentences', `${M.ARTICLE.length}`]] },
  pair: { text: "Saya (biru) dan seorang teman.", facts: s => { const g = M.GIVE[M.turn(s, 'give', M.GIVE.length).k]; return [[g.v, g.en]]; } },
  book: { text: "Benda yang diberikan.", facts: () => [['verbs', "あげる · くれる · もらう"]] },
  dir: { text: "Arah pemberian: menjauhi saya adalah あげる; menuju saya adalah くれる (atau もらう, dengan saya sebagai subjek).", facts: s => [['rule', M.GIVE[M.turn(s, 'give', M.GIVE.length).k].rule]] },
  teiru: { text: "Garis waktu dari masa lalu ke masa depan, dengan sekarang di tengah.", facts: s => [['now', M.TEIRU[M.teiruU(M.U(s, 'teiru')).k].s]] },
  span: { text: "Apa yang digambarkan 〜ている: tindakan yang sedang berlangsung sekarang, atau keadaan yang bertahan sampai sekarang.", facts: s => [['kind', M.TEIRU[M.teiruU(M.U(s, 'teiru')).k].kind]] },
  event: { text: "Perubahan yang memulai keadaan itu: ia menikah, dan masih berstatus menikah.", facts: () => [['verb', '結婚する']] },
  phrases: { text: "Ungkapan baku pada saat-saat tertentu dalam sehari.", facts: s => { const p = M.PHRASES[M.turn(s, 'phrases', M.PHRASES.length).k]; return [[p.ja, p.en]]; } },
  compare: { text: "Kehidupan sekolah dibandingkan: Jepang di kiri, banyak sekolah di AS di kanan.", facts: () => M.COMPARE.map(c => [c.ae, c.b]) },
  talk: { text: "Seorang pembicara dan seorang pendengar.", facts: () => [['aizuchi', `${M.AIZUCHI.length} yang umum`]] },
  aizuchi: { text: "Aizuchi: jawaban singkat pendengar.", facts: s => { const a = M.AIZUCHI[M.turn(s, 'aizuchi', M.AIZUCHI.length).k]; return [[a[0], a[1]]]; } },
  ad: { text: "Iklan sebuah penginapan, ditulis untuk Atlas: materi promosi.", facts: () => [["harga hari kerja", `${M.AD_PRICE.toLocaleString('en-US')} yen, dua kali makan`], ['shuttle', "gratis, dengan reservasi"]] },
  panels: { text: "Empat gambar: terlambat, berlari, kereta berangkat, diantar ayahnya.", facts: () => M.STORY.panels.map((p, i) => [`${i + 1}`, p.en]) },
  connectors: { text: "Kata penghubung yang membuka tiap bagian cerita.", facts: () => M.STORY.panels.map((p, i) => [`picture ${i + 1}`, p.c]) },
  reply: { text: "Balasan dalam empat bagian: salam, jawaban untuk tiap pertanyaan, penutup.", facts: s => { const k = M.emailU(M.U(s, 'email')).findIndex(v => v > 0.5); return [['part', k < 0 ? '—' : M.REPLY[k].en]]; } },
  clock: { text: "Bagian menulis: tiga puluh menit untuk kedua tugas.", facts: s => [['minute', M.writeU(M.U(s, 'write')).toFixed(1)]] },
  st: { text: "Story Narration: sekitar lima belas menit.", facts: () => [['points', `${M.STORY.points}`]] },
  em: { text: "Email Response: sekitar lima belas menit.", facts: () => [['points', `${M.WRITE.points}`]] },
};
