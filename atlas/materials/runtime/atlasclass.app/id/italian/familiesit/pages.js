// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/id/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Dengarkan") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="it">${k}</td><td>${v}%</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "Bab 1", title: "Keluarga dan komunitas", sub: "dunia berbahasa Italia, dan cara kerja kursus ini",
    body: `
      <p class="lede">AP Italian adalah kursus komunikasi: memahami bahasa Italia yang kamu baca dan dengar, dan membuat dirimu dipahami, tentang kehidupan nyata di tempat-tempat nyata.</p>
      <p>Bahasa Italia adalah bahasa resmi di ${M.OFFICIAL.length} negara: ${M.OFFICIAL.join(', ')}. Di Swiss, bahasa ini salah satu dari empat bahasa nasional, dituturkan di Ticino dan di lembah-lembah berbahasa Italia di Graubünden. Bahasa ini juga ko-resmi di Istria, di Slovenia dan Kroasia, tempat tinggal komunitas Italia yang bersejarah. Dan bahasa ini ikut berpindah: keluarga-keluarga yang meninggalkan Italia antara 1870-an dan 1970-an membawanya ke Argentina, Brasil, Amerika Serikat, Kanada, dan Australia.</p>
      <p>Figur ini menyalakan dunia berbahasa Italia satu wilayah sekali waktu: ${M.AREAS.map(a => it(a.it)).join(', ')}, dengan ${M.MICRO.map(p => it(p.it)).join(' and ')} ditandai dengan warna biru. Italia sendiri memiliki ${M.REGIONS_IT} regione, dan perbedaan antara ${it("il Nord")} dan ${it("il Sud")} (makanan, aksen, pekerjaan, bahkan ritme hari) adalah tema yang terus dikembalikan oleh bacaan-bacaan.</p>
      <p>College Board membangun kursus ini pada tiga <b>mode komunikasi</b>:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>Keenam unit adalah tema, bukan bab tata bahasa: ${M.UNITS.join(', ')}. Tata bahasa diajarkan di tempat ia melayani sebuah tugas. Setiap bab di sini mengambil satu tema, tujuan pembelajarannya, bacaan dan audio jenis tugasnya, serta tata bahasa yang dibutuhkan tugas-tugas itu.</p>
      <p>Unit 1 bertanya: ${it("Che cosa costituisce una famiglia nelle società di lingua italiana?")} (Apa yang membentuk sebuah keluarga dalam masyarakat berbahasa Italia?) dan ${it("Come vivono il mondo di oggi le famiglie e le comunità?")} (Bagaimana keluarga dan komunitas mengalami dunia saat ini?)</p>
`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 64, dist: 50 }, lit: 'r0', look: {}, scene: 'map',
    fig: "Di mana bahasa Italia dituturkan",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "Produk, praktik, perspektif", sub: "apa yang orang buat, apa yang mereka lakukan, dan mengapa",
    body: `
      <p class="lede">Setiap pertanyaan budaya pada ujian bermuara pada tiga kata yang didefinisikan CED dengan tepat.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${it(p.it)}): ${p.def}.</li>`).join('')}</ul>
      <p>Figur ini membangun satu contoh, ${it("il pranzo della domenica")}. <b>Produk</b>-nya adalah hidangan dan tahapan-tahapannya (biru), dalam urutan yang dijaga makan khas Italia:</p>
      <table class="data">${M.COURSES.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p><b>Praktik</b>-nya adalah berkumpul: anak, cucu, dan sering bibi serta sepupu di meja kakek-nenek, tinggal lama setelah kopi. Di bawah keduanya ada <b>perspektif</b> (merah): ${M.PPP[2].eg}.</p>
      <p>Perspektif digambar sebagai tanah tempat kedua lainnya berdiri, karena begitulah pedoman penilaian memakainya. Pada Project Presentation, nilai tertinggi dalam pemahaman budaya membutuhkan contoh yang menjelaskan bagaimana produk atau praktik berkaitan dengan perspektif. Menyebut lasagna hanya mendapat sedikit; menjelaskan bahwa makan siang berlangsung sepanjang sore karena hari Minggu milik keluarga mendapat poinnya.</p>
      <p>Uji dirimu pada contoh apa pun: sebutkan bendanya (produk), kebiasaannya (praktik), dan keyakinan yang menjelaskan keduanya (perspektif).</p>
`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Sebuah praktik yang berdiri di atas sebuah perspektif",
  },
  {
    kicker: '1.2 · the main idea', title: "Membaca untuk gagasan utama", sub: "sebuah artikel: tentang apa, dan mengapa ditulis?",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas (the family is hypothetical):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene (who lives where); sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${it(M.ARTICLE.lines[M.ARTICLE.main])} (Her parents stayed in Naples, but distance has not changed their bond: the family has simply found new ways to be together.) The sentences after it show those ways.</p>
      <p>Three habits for main-idea questions (${it("Qual è l’idea principale dell’articolo?")}, ${it("Qual è lo scopo dell’articolo?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the title (${it("Lontani ma vicini")}, far yet close) and Giulia’s last words restate the main idea.</li>
        <li>A choice that is true of one sentence is a detail, not the main idea.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${it('informare')} (inform), ${it('convincere')} (persuade), ${it('criticare')}, ${it('promuovere')} (promote), ${it('confrontare')} (compare), ${it('descrivere')}.</li>
      </ul>
      <p>A regional note: ${it("tornare giù")} (to go back down) is how Italians who moved north speak of going home to the South, and ${it('salire')} (to go up) of the trip north.</p>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "Kalimat yang menjadi pokok artikel",
  },
  {
    kicker: '1.3 · supporting details', title: "Detail pendukung", sub: "menemukan fakta yang ditanyakan soal",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${it("Secondo l’articolo, …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${it("Come resta in contatto Giulia con sua madre?")} The article says ${it("in videochiamata")}, every evening after dinner.</li>
        <li>${it("Che cosa riceve Giulia ogni mese?")} A parcel (${it("un pacco")}) from her father with pasta from Gragnano, coffee and, in December, homemade ${it('struffoli')}, the honeyed Neapolitan Christmas sweets.</li>
        <li>${it("Dove passa l’estate la famiglia?")} Three weeks at the aunt’s seaside house in Sorrento.</li>
      </ul>
      <p>Expect the paraphrase. A choice that repeats the article’s exact words is often a trap aimed at a different detail: ${it("tre settimane")} appears in the article, but about the summer, not about how often Giulia calls.</p>
      <p>Words worth knowing from this article: ${it("il legame")} (bond), ${it('trasferirsi')} (to move, to relocate), ${it('spedire')} (to send by post), ${it("fatto in casa")} (homemade), ${it("il napoletano")} (Neapolitan, the language of Naples and Campania, which the grandchildren pick up from their grandparents).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "Rincian yang menunjukkannya",
  },
  {
    kicker: '1.4 · promotional material', title: "Materi promosi", sub: "sebuah selebaran: untuk siapa, dan apa yang diinginkannya",
    body: `
      <p class="lede">Promotional Material adalah salah satu dari empat jenis tugas membaca: iklan, selebaran, brosur, halaman web yang menjual atau mengundang.</p>
      <p>Selebaran ini ditulis untuk Atlas (acaranya hipotetis; San Salvario adalah lingkungan nyata di Turin):</p>
      ${passage(M.FLYER.lines)}
      <p>Tujuannya (menyala merah) ada di baris ${M.FLYER.purpose + 1}: ${it(M.FLYER.lines[M.FLYER.purpose])} Selebaran itu mengajak para tetangga membawa hidangan keluarga dan makan bersama di satu meja panjang di jalan. Perintah ${it('porta')} dan ${it('siediti')} berbicara kepada pembaca sebagai ${it('tu')}, seperti iklan Italia biasanya.</p>
      <p>Teks promosi memadatkan rincian dalam baris-baris pendek, dan soal-soalnya mengejar rincian itu: kapan (${it("domenica, dalle 12:30 alle 17:00")}), berapa (${it('gratuita')}, gratis), cara ikut (${it("prenotazione obbligatoria")}, wajib mendaftar, paling lambat 10 September), berapa tempat (${M.FLYER.seats}), dan bagaimana jika hujan (${it("in caso di pioggia")}: gimnasium sekolah). Sebuah soal bisa meminta kamu menyimpulkan: batas waktu pendaftaran dan jumlah kursi yang tetap sama-sama berkata “daftar lebih awal”.</p>
`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "Apa yang diinginkan selebaran",
  },
  {
    kicker: '1.5 · audio and chart', title: "Audio dan bagan", sub: "laporan radio dengan survei di sampingnya",
    body: `
      <p class="lede">Audio and Chart adalah jenis tugas menyimak: kamu membaca sebuah bagan, lalu mendengar sumber audio tentang topik yang sama, dan soal-soalnya menanyakan masing-masing dan keduanya sekaligus.</p>
      <p>Bagannya (survei hipotetis terhadap ${M.SURVEY.n} keluarga di Bari yang memiliki anak di bawah tiga tahun; boleh lebih dari satu jawaban):</p>
      <table class="data"><tr><th lang="it">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>Sekarang laporannya, dengan seorang reporter dan seorang ibu (ditulis untuk Atlas):</p>
      ${say(M.REPORT, "Dengarkan laporannya", 'report')}
      <p>Perhatikan apa yang dilakukan audio dengan bagan itu. Audio mengubah ${M.SURVEY.rows[0][1]}% menjadi kata-kata (${it("sei famiglie su dieci")}, enam dari sepuluh keluarga) dan menyoroti batang yang rendah (merah di figur): ${it("meno di una famiglia su tre")} memakai penitipan anak (${M.SURVEY.rows[M.CHART_KEY][1]}%). Lalu sang ibu memberikan alasan yang tidak dapat diberikan bagan: ${it("pochi posti e costa troppo")}, dan kepercayaan pada ${it("la nonna")}.</p>
      <p>Kosakata bagan yang harus dihafal: ${it("la percentuale")}, ${it("la maggioranza")}, ${it("la metà")} (setengah), ${it("un terzo")}, ${it('aumentare')} dan ${it('diminuire')} (naik, turun). Soal yang menggabungkan sumber (${it("Secondo il grafico e l’audio, …")}) menginginkan angka dari bagan dan penjelasan dari suara.</p>
`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 32 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Batang yang dibicarakan laporan",
  },
  {
    kicker: '1.6 · agreement and articles', title: "Kesesuaian", sub: "gender dan jumlah, dari kata benda ke luar",
    body: `
      <p class="lede">In Italian the noun decides, and the words around it agree. Use a variety of grammatical structures, and agreement is the one every sentence needs.</p>
      <p>The figure’s tiles each carry two studs, one for <b>gender</b> and one for <b>number</b>; a red stud is feminine or plural. Watch the noun (blue) change first, then the article, the adjective and the verb follow it, their endings in red:</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="it">${f.words.join(' ')}</td><td>${f.g === 'f' ? 'feminine' : 'masculine'}, ${f.n === 'p' ? 'plural' : 'singular'}</td></tr>`).join('')}</table>
      <p>The definite article also depends on the sound that follows it:</p>
      <table class="data"><tr><th>singular</th><th>plural</th><th>before</th><th>example</th></tr>${M.ARTICLES.map(a => `<tr><td lang="it">${a.s}</td><td lang="it">${a.p}</td><td>${a.before} (${a.g === 'f' ? 'feminine' : 'masculine'})</td><td lang="it">${a.eg.join(' → ')}</td></tr>`).join('')}</table>
      <ul>
        <li>Most nouns and adjectives end in ${it("-o / -i")} (masculine) or ${it("-a / -e")} (feminine); those in ${it('-e')} have one plural, ${it('-i')}, for both: ${it("il padre, i padri; la madre, le madri")}.</li>
        <li>A <i>c</i> or <i>g</i> keeps its hard sound before ${it('-he')} in the feminine plural: ${it("simpatiche, amiche")}; the masculine often softens: ${it("simpatici, amici")}.</li>
        <li>A mixed group takes the masculine plural: ${it("i nonni")} can mean grandfather and grandmother.</li>
      </ul>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "Kata benda berubah; kata-kata di sekitarnya mengikuti",
  },
  {
    kicker: '1.7 · essere and avere', title: "Essere dan avere", sub: "menjadi dan memiliki, dan di mana keduanya bertukar tempat",
    body: `
      <p class="lede">${it("Essere")} (menjadi) dan ${it('avere')} (memiliki) adalah dua kata kerja yang paling banyak dipakai dalam bahasa Italia, dan keduanya membentuk kala lampau. Papan ini mengonjugasikannya pada kala kini, satu orang sekali waktu:</p>
      <table class="data"><tr><th></th><th lang="it">essere</th><th lang="it">avere</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="it">${p}</td><td lang="it">${M.ESSERE[i]}</td><td lang="it">${M.AVERE[i]}</td></tr>`).join('')}</table>
      <p>Di mana bahasa Inggris berkata “to be”, bahasa Italia sering berkata “to have”:</p>
      <table class="data">${M.USES.map(u => `<tr><td>${u.verb}: ${u.use}</td><td lang="it">${u.it}</td><td>${u.en}</td></tr>`).join('')}</table>
      <ul>
        <li>Usia, lapar, haus, dingin, panas, takut, benar: ${it("avere … anni, fame, sete, freddo, caldo, paura, ragione")}.</li>
        <li>${it('È')} (adalah) memakai aksen; ${it('e')} (dan) tidak. ${it("Ho, hai, ha, hanno")} mempertahankan <i>h</i> yang tak berbunyi agar tidak tertukar dengan ${it('o')} (atau), ${it('ai')} (kepada), ${it('a')} (ke) dan ${it('anno')} (tahun).</li>
        <li>${it("Lei")} dengan L kapital adalah “Anda” formal, dan memakai kata kerja yang sama dengan ${it('lui')} dan ${it('lei')}: ${it("Lei è di Roma?")} (Apakah Anda dari Roma?, diucapkan kepada orang dewasa yang tidak kamu kenal).</li>
      </ul>
`,
    cam: { target: [ST.board, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'board',
    fig: "Essere dan avere, orang demi orang",
  },
  {
    kicker: '1.8 · family vocabulary', title: "Menamai sebuah keluarga", sub: "kerabat, dan kapan kata milik menghilangkan artikelnya",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs, and Italian attaches a rule to them.</p>
      <p>The figure walks a red line from ${it('io')} (blue) to each relative in turn, naming each as the speaker would: ${M.WALK.map(k => it(M.TREE.find(t => t.key === k).mine)).join(', ')}.</p>
      <p>Italian possessives normally take the article (${it("la mia casa")}, my house), but with a <b>singular, unmodified</b> family noun the article drops: ${it("mia madre, mio padre, mia sorella")}. It comes back in these cases:</p>
      <table class="data">${M.ARTICLE_BACK.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>More family words, with two traps:</p>
      <table class="data">${M.MORE.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>${it("I parenti")} are all your relatives, a classic false friend. And ${it("il nipote")} covers both grandson and nephew: context tells which.</p>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 32 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "Dari “io” ke setiap kerabat",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "Mengatakan apa yang kamu sukai dan pikirkan", sub: "piacere, dan kata kerja yang serupa",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first verb for it works backward from English.</p>
      <p>${it("Mi piace la festa")} means <i>I like the party</i>, but word for word it says <i>the party is pleasing to me</i>. The party is the subject, so the verb agrees with it, not with you. In the figure the thing liked (blue) becomes plural, and the verb (red) follows: ${M.PIACERE.map(g => `${it(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>Who likes it goes in the pronoun: ${M.PRONOUNS.map(([a, b]) => `${it(a)} (${b})`).join(', ')}. With a name, use ${it('a')}: ${it("A mia nonna piace ballare")}.</li>
        <li>An infinitive counts as singular: ${it("Ci piace cucinare insieme")}.</li>
        <li>In the past ${it('piacere')} takes ${it('essere')} and agrees: ${it("Mi è piaciuta la festa; mi sono piaciuti i dolci")}.</li>
      </ul>
      <p>Openers for an opinion, from tastes to positions: ${M.OPINION.map(it).join(', ')}. On the speaking tasks, an opinion with a reason (${it('perché…')}) and an example is worth far more than the opinion alone.</p>
      ${one("Ai miei nonni piacciono le feste grandi, ma a me piacciono di più le cene tranquille.", "Dengarkan: sebuah opini dengan kontras")}`,
    cam: { target: [ST.piacere, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'psentence', look: {}, scene: 'piacere',
    fig: "Kata kerja mengikuti hal yang disukai",
  },
  {
    kicker: '1.10 · circumlocution', title: "Ketika kamu tidak punya katanya", sub: "sirkumlokusi dan parafrasa",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure, a speaker doesn’t know the Italian for <i>${M.GAP.missing}</i> (${it("il passeggino")}); a gap opens (red), and a description fills it (blue): ${it(`${M.GAP.before[0]} ${M.GAP.fill.join(' ')} ${M.GAP.before[1]}`)}</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric rewards this. The presentation’s language-control row describes the strongest responses as ones that keep the meaning clear when they hit a gap, and the weakest as ones that fall back on English. An Italian description, even a clumsy one, keeps you in the language; an English word drops you out of it.</p>
      <p>Paraphrase is the same move for sentences: if you start a structure you can’t finish, restart with a simpler one (${it("Cioè, …")} or ${it("Volevo dire …")}).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 46 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "Sebuah deskripsi di tempat kata itu seharusnya",
  },
  {
    kicker: '1.11 · pronunciation', title: "Tekanan dan konsonan ganda", sub: "tempat suara jatuh, dan berapa lama ia bertahan",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. Two habits do most of the work in Italian: the right stressed syllable and the double consonants.</p>
      <p>Italian has five written vowels, ${M.VOWELS.map(it).join(', ')}, each clear and steady, never gliding as English vowels do. Most words are stressed on the next-to-last syllable, and the spelling only marks stress when it falls on the <b>final</b> vowel (${it("città, perché, papà, caffè")}). The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="it">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "Dengarkan")}</td></tr>`).join('')}</table>
      <p>A double consonant is held longer, and it changes the word:</p>
      <table class="data">${M.DOUBLES.map(([a, b, x, y]) => `<tr><td lang="it">${a}</td><td>${x}</td><td lang="it">${b}</td><td>${y}</td><td>${one(`${a}, ${b}`, "Dengarkan")}</td></tr>`).join('')}</table>
      <p>A regional note: accents vary across Italy and Ticino (a northern <i>s</i> between vowels is voiced, a Tuscan <i>c</i> between vowels may soften to an <i>h</i>), and the exam’s voices come from many places. Comprehensible, not “perfect”, is the standard. On the essay, a missing accent on ${it('è')} or ${it('perché')} is a spelling error.</p>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 32 }, lit: 'w3', look: {}, scene: 'stress',
    fig: "Suku kata bertekanan, kata demi kata",
  },
  {
    kicker: '1.12 · the Project Q&A', title: "Tanya Jawab Proyek", sub: "empat pertanyaan, masing-masing didengar dua kali, 40 detik tiap jawaban",
    body: `
      <p class="lede">The exam’s interpersonal task: after your Project Presentation, a recorded interlocutor asks you four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth 15% of the exam (${M.QA.points} points).</p>
      <p>Here is a practice set, on a presentation about family celebrations:</p>
      ${say(M.QA.intro, "Dengarkan: pengantarnya", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `Pertanyaan ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a cultural comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer the question asked in your first sentence, then support it: a reason and an example from your research.</li>
        <li>Plan for the comparison. Question 3 asks for one outright: ${it("Nella mia comunità, invece, …")} (In my community, on the other hand).</li>
        <li>Fill the 40 seconds. A strong answer is four or five sentences.</li>
        <li>Correct yourself out loud when you hear a slip (${it("… scusa, volevo dire …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Pertanyaan yang menyeberangi celah",
  },
  {
    kicker: "Ujian · pilihan ganda", title: "Cara kerja pilihan ganda", sub: "sebelas set berisi lima soal",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in Italian.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that asks you to go beyond the source: ${it("Quale domanda sarebbe appropriato fare a…?")} (what would be a good question to ask the speaker) or which title would suit a report on the same topic.</p>
      <p>Habits that pay:</p>
      <ul>
        <li>Read the introduction line of each source: it names the topic, the kind of source and where it is from.</li>
        <li>Preview the questions before the audio plays, so you listen for something.</li>
        <li>Answers follow the order of the source; the last question is usually about the whole.</li>
      </ul>`,
    cam: { target: [ST.sets, 1.6, 0.6], az: -10, el: 24, dist: 26 }, lit: 'five', look: {}, scene: 'sets',
    fig: "Satu sumber, lima soal",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Italia dan negara-negara tetangganya sebagai relief kertas. Bahasa Italia resmi di Italia, San Marino, Kota Vatikan, dan Swiss, serta ko-resmi di Istria.", facts: () => [["resmi di", M.OFFICIAL.join(', ')], ["regione di Italia", `${M.REGIONS_IT} (${M.SPECIAL} dengan statuta khusus)`]] },
  ...Object.fromEntries(M.AREAS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.it}): ${r.note}.`, facts: () => [['lit', r.it]] }])),
  micro: { text: "San Marino dan Kota Vatikan: dua negara berbahasa Italia, masing-masing dikelilingi sepenuhnya oleh Italia dan terlalu kecil untuk ditampilkan sebagai ubin.", facts: () => M.MICRO.map(p => [p.name, p.note]) },
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.it}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  article: { text: "Sebuah artikel yang ditulis untuk Atlas. Gagasan utamanya adalah kalimat 2, bukan kalimat 1; kalimat-kalimat setelahnya adalah rincian yang menunjukkannya.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "gagasan utama dan detailnya" : p.main > 0.5 && p.back < 0.5 ? "gagasan utama" : "belum ada"]]; } },
  flyer: { text: "Sebuah selebaran yang ditulis untuk Atlas: materi promosi. Baris tujuannya mengundang; baris-baris kecil memuat rincian yang ditanyakan soal.", facts: () => [['places', `${M.FLYER.seats}`], ['cost', "gratuita (gratis)"]] },
  chart: { text: `Survei terhadap ${M.SURVEY.n} keluarga (hipotetis): siapa yang menjaga anak-anak kecil saat orang tua bekerja. Boleh lebih dari satu jawaban, jadi batang-batangnya berjumlah lebih dari 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "Baris yang disorot laporan: penitipan anak (asilo nido), yang dipakai kurang dari satu dari tiga keluarga.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "Sumber audio: seorang reporter dan seorang ibu, ditulis untuk Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "Sebuah kalimat sebagai ubin. Kata benda (biru) menentukan gender dan jumlah; artikel dan kata sifat menyesuaikan diri pada keduanya, kata kerja pada jumlah. Kancing: gender, lalu jumlah; merah berarti feminin atau jamak.", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')]]; } },
  conj: { text: "Essere dan avere pada kala kini. Avere juga menyatakan usia, lapar, haus, dingin, panas, dan benar, di mana bahasa Inggris berkata “to be”.", facts: s => { const k = M.turn(s, 'board', 6).k; return [[M.PERSONS[k], `${M.ESSERE[k]} · ${M.AVERE[k]}`]]; } },
  family: { text: "Sebuah keluarga dalam tiga generasi: kakek-nenek di belakang, lalu anak-anak mereka, lalu cucu-cucu.", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "Hubungan dari “io” ke satu kerabat, dengan kata milik dan tanpa artikel: kata benda keluarga tunggal.", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.mine, t.en]]; } },
  psentence: { text: "Sebuah pendapat dengan piacere. Yang disukai adalah subjek: kata kerja menyesuaikan dengannya (piace, piacciono), bukan dengan orang yang menyukainya.", facts: s => { const p = M.piacereU(M.U(s, 'piacere')); return [['now', M.PIACERE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "Sirkumlokusi: kalimat berlanjut, dengan deskripsi di tempat kata itu seharusnya berada.", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `Kata yang tidak dimiliki sang penutur (“${M.GAP.missing}”). Beralih ke bahasa Inggris menghilangkan intinya; menjelaskannya mempertahankannya.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
  people: { text: "Lawan bicara (rekaman) dan kamu. Tiap pertanyaan didengar dua kali; kamu menjawab dalam 40 detik.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "Keempat pertanyaan, tidak pernah terlihat sebelumnya. Setidaknya satu mengajak membandingkan budaya.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "Sumber satu set: pada bagian membaca sebuah teks (artikel, bagan, teks sastra, iklan), pada bagian menyimak sebuah rekaman.", facts: () => [["set pada ujian", `${M.EXAM.sets}`]] },
  five: { text: "Lima soal per set, semuanya dalam bahasa Italia, menurut urutan sumber.", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
