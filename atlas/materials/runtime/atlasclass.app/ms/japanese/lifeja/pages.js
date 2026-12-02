// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the article, the ad, the emails, the audio scripts) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced
// through listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where quoted.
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
    kicker: "Bab 5", title: "Kehidupan kontemporari", sub: "sekolah, kerja, makanan, riadah, perjalanan",
    body: `
      <p class="lede">Unit 5 asks how traditions shape contemporary life, and what shapes a person’s choices: school, work, food, health, media, sports, travel.</p>
      <p>The figure runs one weekday of a Japanese high-school student (a hypothetical but common pattern): ${M.BLOCKS.map(b => `${ja(rb(b.ja, b.read))} (${b.en}) ${M.hm(b.t0)}–${M.hm(b.t1)}`).join(', ')}. Club activities (${ja('部活')}, red) are where many students spend their afternoons, often six days a week.</p>
      <p>Unit 5’s interpretive objectives are the hardest in the course: synthesize meaning to draw logical conclusions, and infer implied meaning through context. Its task types: Audio Report, Conversation, Article, Article and Chart, Promotional Material. Its written tasks are the two on the exam’s writing part: the <b>Story Narration</b> and the <b>Email Response</b>. And it asks for all three cultural objectives, describing, comparing and reflecting.</p>`,
    cam: { target: [ST.day + 1, 0.6, 0], az: -48, el: 28, dist: 30 }, lit: 'b1', look: {}, scene: 'day',
    fig: "Satu hari bekerja",
  },
  {
    kicker: '5.1 · cultural products, practices, perspectives', title: "Makan tengah hari sekolah", sub: "pelajar menghidangnya, kemudian mereka membersihkan",
    body: `
      <p class="lede">At most Japanese elementary and junior-high schools, lunch is part of the school day, and students run it.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.eg}.</li>`).join('')}</ul>
      <p>The <b>product</b> (blue) is the tray: ${ja(rb('給食', 'きゅうしょく'))}, one menu for everyone, eaten in the classroom with the teacher. The <b>practice</b>: students on ${ja(rb('給食当番', 'きゅうしょくとうばん'))}, in white coats and caps, serve their classmates; everyone says ${ja('いただきます')} together; afterwards the class cleans its own room (${ja(rb('掃除', 'そうじ'))}).</p>
      <p>The <b>perspective</b> (red): school teaches how to live in a group, taking turns and taking responsibility, as well as subjects. Reflect on the significance of a practice like this: not just that students clean, but what a school that has them clean believes.</p>`,
    cam: { target: [ST.ppp, 1, -0.6], az: -20, el: 32, dist: 32 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Makan tengah hari berdiri di atas satu perspektif",
  },
  {
    kicker: '5.2 · inferring implied meaning', title: "Setakat mana pasti penutur itu?", sub: "かもしれない, そうだ, でしょう, はずだ",
    body: `
      <p class="lede">Infer implied meaning through context. Japanese speakers rarely state things flatly; the sentence ending tells you how sure they are.</p>
      <table class="data">${M.SURE.map(w => row([ja(w.ja), w.en, ja(w.eg)])).join('')}</table>
      <p>The figure orders them from less sure to more sure (the heights show the order, not a measure). Now a conversation between two club members (written for Atlas):</p>
      ${say(M.CONVO, "Dengar perbualan itu")}
      <p>What can you infer? Yuto has had a cough since yesterday (${ja('ずっとせきが出ていて')}), so he missed practice. His friend thinks he <i>might</i> miss tomorrow’s game (${ja('無理かもしれない')}). He will play anyway, and his reason, ${ja('キャプテンだし、みんなに迷惑をかけたくないから')}, says what he values: not letting the team down. A question asking “What does Yuto’s answer suggest about him?” wants that inference, which no single line states.</p>
      <p>Also listen for the trailing ${ja('…')}: a sentence left unfinished (${ja('熱はないんだけど')}, I don’t have a fever, but…) asks the listener to fill in the rest.</p>`,
    cam: { target: [ST.sure, 1.2, 0], az: 0, el: 22, dist: 24 }, lit: 'sure', look: {}, scene: 'sure',
    fig: "Daripada mungkin kepada sepatutnya",
  },
  {
    kicker: '5.3 · drawing conclusions', title: "Artikel dan carta", sub: "kelab sekolah, dalam angka dan perkataan",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. An Article and Chart set asks what follows from the two together.</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      ${passage(M.ARTICLE)}
      <p>The article puts the chart into words: ${ja('約八割')} (about eight in ten) is the two club rows together, ${M.IN}%; ${ja('半分を超えた')} is sports clubs at ${M.SURVEY.rows[0][2]}%; ${ja('五人に一人ほど')} is the red bar, ${M.SURVEY.rows[M.CHART_KEY][2]}%. Then it adds what the chart can’t: why some students have no club (part-time jobs, cram school) and that more clubs now rest two days a week.</p>
      <p>A conclusion question might ask which statement both sources support (most students belong to a club) or what the article suggests about club life (it is changing to allow more rest). A choice that is true of the chart but contradicted by the article, or the other way round, is the usual trap.</p>`,
    cam: { target: [ST.chart - 3, 1.6, 0], az: -10, el: 18, dist: 30 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Pelajar tanpa kelab",
  },
  {
    kicker: '5.4 · giving and receiving', title: "Memberi, memberi kepada saya, menerima", sub: "あげる, くれる, もらう",
    body: `
      <p class="lede">Bahasa Jepun mempunyai tiga kata kerja untuk satu pertukaran, dan yang mana satu anda gunakan bergantung pada arah relatif kepada anda.</p>
      <table class="data">${M.GIVE.map(g => row([ja(g.v), ja(g.s), g.en, g.rule])).join('')}</table>
      <p>Dalam rajah, buku itu berpindah antara saya (biru) dengan seorang kawan, dan anak panah (merah) menunjukkan arahnya. ${ja('あげる')} menunjuk menjauhi saya; ${ja('くれる')} menunjuk ke arah saya; ${ja('もらう')} menerangkan pemberian ke dalam yang sama dengan penerima sebagai subjek dan pemberi ditandakan dengan ${ja('に')} atau ${ja('から')}.</p>
      <ul>
        <li>“Kumpulan saya” dikira sebagai saya: ${ja('友だちが妹にケーキをくれました')} (kawan saya memberi kakak saya sebiji kek).</li>
        <li>Dengan bentuk te, ia menerangkan budi: ${ja('母が駅まで送ってくれました')}, ibu saya dengan baik hati memandu saya ke stesen. Beginilah cara bahasa Jepun menyatakan rasa terima kasih tanpa mengucapkan terima kasih, dan Story Narration memberi markah untuknya.</li>
      </ul>`,
    cam: { target: [ST.give, 1.4, 0.4], az: 0, el: 26, dist: 22 }, lit: 'dir', look: {}, scene: 'give',
    fig: "Hala pemberian itu",
  },
  {
    kicker: '5.5 · the te-iru form', title: "Sedang berlaku, atau masih benar", sub: "dua makna 〜ている",
    body: `
      <p class="lede">Bentuk te + ${ja('いる')} mempunyai dua makna, dan kata kerjalah yang menentukan yang mana satu.</p>
      <table class="data">${M.TEIRU.map(t => row([ja(t.s), t.en, t.kind])).join('')}</table>
      <p>Pada garis masa, rentang merah ialah apa yang diterangkan oleh ${ja('〜ている')}. Dengan kata kerja tindakan (${ja('見る')}, ${ja('食べる')}, ${ja('勉強する')}), ia ialah tindakan yang berlangsung merentasi masa sekarang. Dengan kata kerja perubahan (${ja('結婚する')}, ${ja('住む')}, ${ja('知る')}, ${ja('来る')}), ia ialah keadaan yang ditinggalkan oleh perubahan itu: tiang biru ialah detik ia berlaku, dan rentang merah bermula dari situ hingga sekarang.</p>
      <ul>
        <li>${ja('東京に住んでいます')}: Saya tinggal di Tokyo (saya berpindah ke sana dan masih tinggal di situ).</li>
        <li>${ja('田中さんを知っていますか')}: Adakah awak kenal Tanaka? (Bukan ${ja('知りますか')}.)</li>
        <li>Tabiat juga: ${ja('毎朝ジョギングをしています')}, saya berjoging setiap pagi.</li>
      </ul>`,
    cam: { target: [ST.teiru, 0.8, 0.4], az: 0, el: 30, dist: 24 }, lit: 'span', look: {}, scene: 'teiru',
    fig: "Satu tindakan, dan satu keadaan",
  },
  {
    kicker: '5.6 · culturally relevant expressions', title: "Frasa sepanjang hari", sub: "ungkapan tetap dan balasannya",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Some phrases go with fixed moments of the day, and a student who uses them sounds like someone who has lived there.</p>
      <table class="data"><tr><th>phrase</th><th>when</th><th>the reply</th></tr>${M.PHRASES.map(p => row([ja(p.ja), p.en, p.reply ? ja(p.reply) : '—'])).join('')}</table>
      <p>The figure lights them along a day. None translates well: ${ja('いただきます')} is literally “I humbly receive,” a thanks to everyone (and everything) that made the meal. ${ja('おつかれさまでした')} acknowledges shared effort, said to teammates after practice or colleagues after work.</p>
      <p>In a Story Narration they are the culturally relevant expressions the language-control row looks for: ${ja('「いってきます！」と言って、家を出ました。')}</p>
      ${one('ただいま。今日は部活で疲れたけど、楽しかったよ。', "Dengar: pulang ke rumah")}`,
    cam: { target: [ST.phrases, 0.8, 0.4], az: 0, el: 32, dist: 26 }, lit: 'phrases', look: {}, scene: 'phrases',
    fig: "Frasa tetap sepanjang hari",
  },
  {
    kicker: '5.7 · cultural comparison', title: "Membandingkan kehidupan sekolah", sub: "baris demi baris, dengan perspektif di bawahnya",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&A asks for a comparison in at least one answer.</p>
      <table class="data"><tr><th>Japan</th><th></th><th>many US schools</th></tr>${M.COMPARE.map(c => row([ja(c.a), c.ae, c.b])).join('')}</table>
      <p>The figure ties each row across (red to blue). A comparison earns the point when it goes past the list to a reason: ${ja('日本では生徒が掃除をしますが、アメリカでは清掃員がします。日本の学校は、自分たちの場所を自分たちで大切にすることを教えているのだと思います。')}</p>
      <p>Useful frames: ${ja('〜では…が、〜では…')} (in A …, but in B …), ${ja('〜と同じように')} (just as), ${ja('〜と違って')} (unlike), ${ja('一方')} (on the other hand). Avoid judging one side better; the rubric asks for understanding, not a verdict.</p>`,
    cam: { target: [ST.compare, 2.6, 0], az: 0, el: 16, dist: 34 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "Jepun dan banyak sekolah di AS, baris demi baris",
  },
  {
    kicker: '5.8 · aizuchi', title: "Mendengar dengan bersuara", sub: "jawapan pendek yang mengekalkan perbualan",
    body: `
      <p class="lede">Dalam bahasa Jepun, pendengar juga bercakap: jawapan pendek yang dipanggil ${ja(rb('相づち', 'あいづち'))} menunjukkan anda mengikuti perbualan.</p>
      <table class="data">${M.AIZUCHI.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>Rajah menghantarnya satu demi satu, dari pendengar kembali kepada penutur. Kesunyian dalam panggilan telefon boleh kedengaran seolah-olah talian terputus; ${ja('なるほど')} atau ${ja('そうですね')} yang diletakkan dengan baik ialah sebahagian daripada adab yang baik, bukan gangguan.</p>
      <p>Dalam peperiksaan, ${ja('そうですね')} juga ialah cara yang semula jadi untuk memulakan jawapan sambil anda berfikir, dan ia mengisi saat pertama jawapan Project Q&A jauh lebih baik daripada kesunyian atau “um”: ${ja('そうですね…。私がこのテーマを選んだのは、…')}</p>`,
    cam: { target: [ST.aizuchi, 1.6, 0], az: -6, el: 20, dist: 22 }, lit: 'aizuchi', look: {}, scene: 'aizuchi',
    fig: "Jawapan pendengar",
  },
  {
    kicker: '5.9 · promotional material', title: "Satu iklan", sub: "perjalanan: apa yang ditawarkan, dan dengan syarat apa",
    body: `
      <p class="lede">Promotional Material on the reading part is an ad, a brochure or a web page; the questions ask what it offers, to whom, and under what conditions.</p>
      <p>An ad for an inn in the mountains (written for Atlas; hypothetical):</p>
      ${passage(M.AD)}
      <p>The price line (red): ${ja('平日のご宿泊は、一泊二食付きで一万二千円')}, weekdays ${M.AD_PRICE.toLocaleString('en-US')} yen a night with two meals. The condition (blue): the free shuttle needs a reservation, ${ja('要予約')}. And the last line rules out pets in the inn’s politest way, ${ja('ご遠慮ください')} (literally “please refrain”).</p>
      <p>Drawing conclusions: the price is for weekdays, so a question about a Saturday stay can’t be answered from the ad; someone with a dog should look elsewhere. Ads reward reading every condition.</p>
      <p>Note the honorific language of service: ${ja('ご覧いただけます')}, ${ja('お客様')}, ${ja('ご宿泊')}. Chapter 6 takes it apart.</p>`,
    cam: { target: [ST.promo, 2.4, 0], az: -6, el: 8, dist: 20 }, lit: 'ad', look: {}, scene: 'promo',
    fig: "Harga, dan syarat",
  },
  {
    kicker: '5.10 · the Story Narration', title: "Penceritaan Kisah", sub: "empat gambar, satu cerita lengkap",
    body: `
      <p class="lede">Tugasan menulis pertama: empat gambar, dan satu cerita lengkap yang mengikutinya. Ia bernilai ${M.WRITE.weight}% daripada peperiksaan (${M.STORY.points} mata).</p>
      <p>Gesaan CED: ‘Gunakan keempat-empat gambar untuk menceritakan satu cerita lengkap yang mengikut turutan gambar.’ Satu model, satu ayat bagi setiap gambar, masing-masing dimulakan dengan penghubung (merah dalam rajah):</p>
      <table class="data">${M.STORY.panels.map((p, i) => row([`${i + 1}`, p.en, ja(p.ja)])).join('')}</table>
      <p>Baris rubrik: ${M.STORY.rows.map(([r, n]) => `${r} (${n})`).join(', ')}. Untuk mencapai tahap tertinggi bagi setiap satu:</p>
      <ul>
        <li><b>Naratif:</b> keempat-empat gambar, ditambah butiran dan dialog yang tidak ditunjukkan oleh gambar: ${ja('「あっ、遅刻だ！」')}.</li>
        <li><b>Organisasi:</b> permulaan, pertengahan dan pengakhiran, disambungkan dengan pelbagai alat: ${ja('ある朝、それから、すると、ところが、最後に')}.</li>
        <li><b>Kawalan bahasa:</b> kala lampau sepanjang cerita, dengan bentuk te, ${ja('〜ながら')}, ${ja('〜てしまう')} (kesal) dan ${ja('〜てくれる')} (budi).</li>
      </ul>`,
    cam: { target: [ST.story, 0.6, 0.4], az: 0, el: 50, dist: 38 }, lit: 'connectors', look: {}, scene: 'story',
    fig: "Empat gambar, empat penghubung",
  },
  {
    kicker: '5.11 · the Email Response', title: "Respons E-mel", sub: "dua soalan, dua jawapan, dalam daftar yang betul",
    body: `
      <p class="lede">The second writing task: an email from a friend or someone in the community that asks for two things; you reply to both. It is ${M.WRITE.weight}% of the exam (${M.WRITE.points} points).</p>
      <p>An email written for Atlas. ${ja(`差出人：${M.MAIL.from}　件名：${M.MAIL.subject}`)}</p>
      ${passage(M.MAIL.lines)}
      <p>The two requests are sentences ${M.MAIL.asks.map(i => i + 1).join(' and ')}: what high-school students in your country do on weekends, and which you prefer, weekends or weekdays, and why. The reply in four parts, slid out in the figure:</p>
      <table class="data">${M.REPLY.map(r => row([ja(r.ja), r.en, ja(r.eg)])).join('')}</table>
      <p>Register is scored in the language-control row: the writer uses ${ja('です・ます')}, so you do too, all the way through. Answering only one question caps message development at 2 of 3.</p>`,
    cam: { target: [ST.email, 1, 0], az: -10, el: 40, dist: 24 }, lit: 'reply', look: {}, scene: 'email',
    fig: "Salam, dua jawapan, penutup",
  },
  {
    kicker: "Peperiksaan · bahagian penulisan", title: "Tiga puluh minit untuk kedua-duanya", sub: "mengatur kadar masa untuk cerita dan e-mel",
    body: `
      <p class="lede">The two writing tasks share one block of ${M.WRITE.minutes} minutes, and you type both in Japanese.</p>
      <p>The figure splits it evenly, about ${M.WRITE.story} minutes for the story (blue) and ${M.WRITE.email} for the email (red); both are worth ${M.WRITE.points} points. In each:</p>
      <ul>
        <li>Two minutes planning: for the story, a connector and a detail per picture; for the email, which sentences ask the two questions.</li>
        <li>Ten minutes writing; three minutes rereading for particles, verb endings, and the kanji-kana conversion your keyboard chose (${ja('はし')}: ${ja('橋')} or ${ja('箸')}?).</li>
      </ul>
      <p>Typing Japanese means typing the reading in roman letters and converting: <i>kyou</i> → ${ja('今日')}. If a conversion goes wrong, kana is always acceptable; a wrong kanji is a spelling error.</p>`,
    cam: { target: [ST.write, 0.6, 0.4], az: 0, el: 34, dist: 24 }, lit: 'em', look: {}, scene: 'write',
    fig: "Cerita, kemudian e-mel",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  day: { text: "Satu hari bekerja seorang pelajar sekolah menengah (rekaan): sekolah, kelab, sekolah tuisyen.", facts: s => [['now', M.hm(M.dayU(M.U(s, 'day')))]] },
  ...Object.fromEntries(M.BLOCKS.map((b, i) => [`b${i}`, { text: `${b.ja} (${b.read}): ${b.en}.`, facts: () => [['from', M.hm(b.t0)], ['to', M.hm(b.t1)]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.ja}).`, facts: () => [['here', p.eg]] }])),
  sure: { text: "Pengakhiran yang menunjukkan setakat mana pasti penutur itu, daripada kurang pasti kepada lebih pasti.", facts: s => { const w = M.SURE[M.turn(s, 'sure', M.SURE.length).k]; return [[w.ja, w.en]]; } },
  chart: { text: `Tinjauan terhadap ${M.SURVEY.n.toLocaleString('en-US')} pelajar (rekaan): keahlian kelab sekolah.`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: "Baris yang dimaksudkan oleh ayat ketiga artikel itu: kira-kira satu daripada lima pelajar bukan ahli mana-mana kelab.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`], ["dalam kelab", `${M.IN}%`]] },
  article: { text: "Artikel yang ditulis untuk Atlas: lima ayat tentang tinjauan yang sama.", facts: () => [['sentences', `${M.ARTICLE.length}`]] },
  pair: { text: "Saya (biru) dan seorang kawan.", facts: s => { const g = M.GIVE[M.turn(s, 'give', M.GIVE.length).k]; return [[g.v, g.en]]; } },
  book: { text: "Benda yang diberikan.", facts: () => [['verbs', "あげる · くれる · もらう"]] },
  dir: { text: "Arah pemberian: menjauhi saya ialah あげる; ke arah saya ialah くれる (atau もらう, dengan saya sebagai subjek).", facts: s => [['rule', M.GIVE[M.turn(s, 'give', M.GIVE.length).k].rule]] },
  teiru: { text: "Garis masa dari lampau ke masa depan, sekarang di tengah.", facts: s => [['now', M.TEIRU[M.teiruU(M.U(s, 'teiru')).k].s]] },
  span: { text: "Apa yang diterangkan oleh 〜ている: tindakan yang sedang berlaku sekarang, atau keadaan yang berkekalan hingga sekarang.", facts: s => [['kind', M.TEIRU[M.teiruU(M.U(s, 'teiru')).k].kind]] },
  event: { text: "Perubahan yang memulakan keadaan itu: dia berkahwin, dan masih berkahwin.", facts: () => [['verb', '結婚する']] },
  phrases: { text: "Frasa tetap pada saat-saat tertentu dalam sehari.", facts: s => { const p = M.PHRASES[M.turn(s, 'phrases', M.PHRASES.length).k]; return [[p.ja, p.en]]; } },
  compare: { text: "Kehidupan sekolah dibandingkan: Jepun di sebelah kiri, banyak sekolah di AS di sebelah kanan.", facts: () => M.COMPARE.map(c => [c.ae, c.b]) },
  talk: { text: "Seorang penutur dan seorang pendengar.", facts: () => [['aizuchi', `${M.AIZUCHI.length} yang biasa`]] },
  aizuchi: { text: "Aizuchi: jawapan pendek pendengar.", facts: s => { const a = M.AIZUCHI[M.turn(s, 'aizuchi', M.AIZUCHI.length).k]; return [[a[0], a[1]]]; } },
  ad: { text: "Iklan untuk sebuah rumah penginapan, ditulis untuk Atlas: bahan promosi.", facts: () => [["harga hari bekerja", `${M.AD_PRICE.toLocaleString('en-US')} yen, dua hidangan`], ['shuttle', "percuma, dengan tempahan"]] },
  panels: { text: "Empat gambar: terlewat, berlari, kereta api bertolak, tumpangan daripada ayahnya.", facts: () => M.STORY.panels.map((p, i) => [`${i + 1}`, p.en]) },
  connectors: { text: "Penghubung yang memulakan setiap bahagian cerita.", facts: () => M.STORY.panels.map((p, i) => [`picture ${i + 1}`, p.c]) },
  reply: { text: "Balasan dalam empat bahagian: ucapan salam, jawapan bagi setiap soalan, penutup.", facts: s => { const k = M.emailU(M.U(s, 'email')).findIndex(v => v > 0.5); return [['part', k < 0 ? '—' : M.REPLY[k].en]]; } },
  clock: { text: "Bahagian penulisan: tiga puluh minit untuk kedua-dua tugasan.", facts: s => [['minute', M.writeU(M.U(s, 'write')).toFixed(1)]] },
  st: { text: "Story Narration: kira-kira lima belas minit.", facts: () => [['points', `${M.STORY.points}`]] },
  em: { text: "Email Response: kira-kira lima belas minit.", facts: () => [['points', `${M.WRITE.points}`]] },
};
