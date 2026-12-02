// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/id/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Dengarkan") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="es">${k}</td><td>${v}%</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "Bab 1", title: "Keluarga dan komunitas", sub: "dunia berbahasa Spanyol, dan cara kerja mata pelajaran ini",
    body: `
      <p class="lede">AP Spanish adalah mata pelajaran berkomunikasi: memahami bahasa Spanyol yang kamu baca dan dengar, dan membuat dirimu dipahami, tentang kehidupan nyata di tempat-tempat nyata.</p>
      <p>Bahasa Spanyol adalah bahasa resmi di ${M.COUNTRIES} negara dan di Puerto Riko. Gambar menyalakannya satu wilayah sekali: ${M.REGIONS.map(r => es(r.es)).join(', ')}. Mata pelajaran ini meminta kamu mengenal tempat-tempat ini sebagai komunitas, bukan sebagai daftar: apa yang dibuat orang, apa yang mereka lakukan, dan mengapa.</p>
      <p>College Board membangun mata pelajaran ini di atas tiga <b>mode komunikasi</b>:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>Keenam unit adalah tema, bukan bab tata bahasa: ${M.UNITS.join(', ')}. Tata bahasa diajarkan di tempat ia melayani sebuah tugas, dan CED menyatakan terang-terangan bahwa mata pelajaran ini ‘berusaha tidak terlalu menekankan ketepatan tata bahasa dengan mengorbankan komunikasi.’ Setiap bab di sini mengambil satu tema, tujuan pembelajarannya, bacaan dan audio dari jenis tugasnya, dan tata bahasa yang dibutuhkan tugas-tugas itu.</p>
      <p>Unit 1 bertanya: ${es("¿Qué constituye una familia en las sociedades hispanohablantes?")} (Apa yang membentuk sebuah keluarga dalam masyarakat berbahasa Spanyol?) dan bagaimana keluarga dan komunitas mengalami dunia masa kini.</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'r0', look: {}, scene: 'map',
    fig: "Tempat bahasa Spanyol dituturkan",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "Produk, praktik, perspektif", sub: "apa yang orang buat, apa yang mereka lakukan, dan mengapa",
    body: `
      <p class="lede">Setiap pertanyaan budaya dalam ujian bermuara pada tiga kata yang didefinisikan CED dengan tepat.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${es(p.es + 's')}): ${p.def}.</li>`).join('')}</ul>
      <p>Gambar membangun satu contoh. <b>Produk</b>-nya adalah makan siang panjang hari Minggu dan hidangannya (biru). <b>Praktik</b>-nya adalah ${es("la sobremesa")}: keluarga tetap di meja untuk berbincang lama setelah piring kosong. Di bawah keduanya ada <b>perspektif</b> (merah): ${M.PPP[2].eg}.</p>
      <p>Perspektif digambar sebagai tanah tempat dua lainnya berdiri, karena begitulah pedoman penilaian memakainya. Pada Project Presentation, nilai tertinggi dalam pemahaman budaya membutuhkan contoh yang ‘menjelaskan bagaimana produk atau praktik budaya tertentu’ berkaitan dengan perspektif. Menggambarkan paella hanya mendapat sedikit; menjelaskan bahwa makannya berlangsung empat jam karena kebersamaan dihargai, itulah yang mendapat poin.</p>
      <p>Ujilah dirimu pada contoh apa pun: sebutkan bendanya (produk), kebiasaannya (praktik), dan keyakinan yang menjelaskan keduanya (perspektif). Jika kamu hanya bisa menyebut dua yang pertama, kamu baru menggambarkan, belum menjelaskan.</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Sebuah praktik yang berdiri di atas sebuah perspektif",
  },
  {
    kicker: '1.2 · the main idea', title: "Membaca untuk gagasan utama", sub: "sebuah artikel: tentang apa, dan mengapa ditulis?",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas (the family is hypothetical):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene (who lives where); sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${es(M.ARTICLE.lines[M.ARTICLE.main])} (For them, living together is not a sacrifice but a way of looking after one another.) Everything after it shows that care in action.</p>
      <p>Three habits for main-idea questions (${es("¿Cuál es la idea principal del artículo?")}, ${es("¿Cuál es el propósito del artículo?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the quotation at the end (${es("«Aquí nadie está solo»")}) restates the main idea in a speaker’s words.</li>
        <li>A choice that is true of one sentence is a detail, not the main idea.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${es('informar')} (inform), ${es('persuadir')}, ${es('criticar')}, ${es('promover')} (promote), ${es('comparar')}, ${es('describir')}.</li>
      </ul>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "Kalimat yang menjadi pokok artikel",
  },
  {
    kicker: '1.3 · supporting details', title: "Detail pendukung", sub: "menemukan fakta yang ditanyakan soal",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${es("Según el artículo, …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${es("¿Quién ayuda a los niños con la tarea?")} The article says ${es("los deberes")}; the question says ${es("la tarea")}. Both mean homework (the first is usual in Spain, the second across Latin America). The answer is the grandmother.</li>
        <li>${es("¿Cómo pagan los gastos de la casa?")} ${es("Se dividen entre las dos parejas")}: the two couples share them.</li>
        <li>${es("¿Cuánto dura a veces la comida del domingo?")} It starts at two and the ${es('sobremesa')} can run until six: up to four hours.</li>
      </ul>
      <p>Expect the paraphrase. The exam rewards recognizing the same fact in different words, so a choice that repeats the article’s exact words is often a trap aimed at a different detail.</p>
      <p>Words worth knowing from this article: ${es("el piso")} (apartment, Spain), ${es("el barrio")} (neighborhood), ${es("encargarse de")} (to be in charge of), ${es("la compra")} (the grocery shopping), ${es("los gastos")} (expenses).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "Rincian yang menunjukkannya",
  },
  {
    kicker: '1.4 · promotional material', title: "Materi promosi", sub: "sebuah selebaran: untuk siapa, dan apa yang diinginkannya",
    body: `
      <p class="lede">Promotional Material adalah salah satu dari empat jenis tugas membaca: iklan, selebaran, brosur, atau halaman web yang menjual atau mengundang.</p>
      <p>Selebaran ini ditulis untuk Atlas (pusat komunitasnya fiktif):</p>
      ${passage(M.FLYER.lines)}
      <p>Tujuannya (menyala merah) ada di baris ${M.FLYER.purpose + 1}: ${es(M.FLYER.lines[M.FLYER.purpose])} Selebaran mengundang kakek-nenek dan cucu memasak resep keluarga bersama. Perintah ${es("¡Que te enseñe la receta!")} (Minta dia mengajarkan resepnya kepadamu!) berbicara langsung kepada sang cucu.</p>
      <p>Teks promosi memadatkan detail dalam baris-baris pendek, dan pertanyaan datang setelahnya: kapan (${es("los sábados de 10:00 a 12:00")}), berapa biayanya (${es('gratis')}), cara mendaftar (${es("en la recepción o por teléfono")}), dan berapa tempat (${M.FLYER.pairs} pasang). Bacalah cetakan kecilnya: ${es("plazas limitadas")} (tempat terbatas) adalah jenis baris yang menuntutmu menyimpulkan (daftar lebih awal).</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "Apa yang diinginkan selebaran",
  },
  {
    kicker: '1.5 · audio and chart', title: "Audio dan bagan", sub: "laporan radio dengan survei di sampingnya",
    body: `
      <p class="lede">Audio and Chart adalah jenis tugas mendengarkan: kamu membaca sebuah grafik, lalu mendengar sumber audio tentang topik yang sama, dan pertanyaannya menanyakan masing-masing serta keduanya sekaligus.</p>
      <p>Grafiknya (survei fiktif terhadap ${M.SURVEY.n} keluarga di Puebla, Meksiko):</p>
      <table class="data"><tr><th lang="es">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>Sekarang laporannya, dengan seorang reporter dan seorang warga (ditulis untuk Atlas; suara-suara Meksiko):</p>
      ${say(M.REPORT, "Dengarkan laporannya", 'report', M.REPORT_LANG)}
      <p>Perhatikan apa yang dilakukan audio terhadap grafik. Ia mengubah ${M.SURVEY.rows[0][1]}% menjadi kata-kata (${es("casi dos de cada tres")}, hampir dua dari tiga) dan menyorot batang yang rendah (merah pada gambar): ${es("menos de una familia de cada cuatro")} ikut serta dalam kegiatan lingkungan (${M.SURVEY.rows[M.CHART_KEY][1]}%). Lalu sang warga memberi alasan yang tidak bisa diberikan grafik: ${es("entre semana trabajamos mucho")}.</p>
      <p>Pertanyaan yang menggabungkan sumber (${es("Según la tabla y el audio, …")}) menghargai persis hal ini: angka dari grafik, penjelasan dari suara.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Batang yang dibicarakan laporan",
  },
  {
    kicker: '1.6 · agreement', title: "Kesesuaian", sub: "gender dan jumlah, dari kata benda ke luar",
    body: `
      <p class="lede">In Spanish the noun decides, and the words around it agree. Use a variety of grammatical structures, and agreement is the one every sentence needs.</p>
      <p>The figure’s tiles each carry two studs, one for <b>gender</b> and one for <b>number</b>; a red stud is feminine or plural. Watch the noun (blue) change first, then the article, the adjective and the verb follow it, their endings in red:</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="es">${f.words.join(' ')}</td><td>${f.g === 'f' ? 'feminine' : 'masculine'}, ${f.n === 'p' ? 'plural' : 'singular'}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Articles</b>: ${es("el, la, los, las")}; ${es("un, una, unos, unas")}.</li>
        <li><b>Adjectives</b> in ${es('-o')} have four forms; adjectives in ${es('-e')} or a consonant have two (${es("el tío amable, la tía amable; los tíos amables")}).</li>
        <li><b>Verbs</b> agree in number (and person) with the subject, not in gender: ${es('cocina')}, ${es('cocinan')}.</li>
        <li>A mixed group takes the masculine plural: ${es("los abuelos")} can mean grandfather and grandmother.</li>
      </ul>
      <p>Agreement errors rarely stop a reader understanding you, but the rubric’s language-control row reads them as a sign of control or its absence. Check every noun phrase once before you finish writing.</p>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "Kata benda berubah; kata-kata di sekitarnya mengikuti",
  },
  {
    kicker: '1.7 · ser and estar', title: "Ser dan estar", sub: "dua kata kerja untuk to be",
    body: `
      <p class="lede">Bahasa Spanyol memecah <i>to be</i> bahasa Inggris menjadi dua. ${es("Ser")} mengatakan apa sesuatu itu; ${es('estar')} mengatakan di mana ia berada atau bagaimana keadaannya sekarang.</p>
      <p>Papan ini mengonjugasikan keduanya dalam kala kini, satu orang sekali:</p>
      <table class="data"><tr><th></th><th lang="es">ser</th><th lang="es">estar</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="es">${p}</td><td lang="es">${M.SER[i]}</td><td lang="es">${M.ESTAR[i]}</td></tr>`).join('')}</table>
      <p>Pasangan di bawah ini hanya berbeda satu kata kerja, dan maknanya ikut berubah:</p>
      <table class="data">${M.USES.map(u => `<tr><td>${u.verb}: ${u.use}</td><td lang="es">${u.es}</td><td>${u.en}</td></tr>`).join('')}</table>
      <p>Jebakannya adalah acara. Lokasi memakai ${es('estar')} (${es("Mi abuela está en Oaxaca")}), tetapi tempat sebuah acara berlangsung memakai ${es('ser')}: ${es("La fiesta es en casa de mis tíos")}. Dan beberapa kata sifat berubah arti: ${es("es aburrido")} (dia membosankan), ${es("está aburrido")} (dia bosan); ${es("es listo")} (cerdik), ${es("está listo")} (siap).</p>
      <p>${es("Vosotros")} (${es("sois, estáis")}) adalah jamak informal yang dipakai di Spanyol; Amerika Latin memakai ${es('ustedes')} untuk kelompok mana pun. Kamu akan mendengar keduanya dalam ujian.</p>`,
    cam: { target: [ST.board, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'board',
    fig: "Ser dan estar, satu orang sekali",
  },
  {
    kicker: '1.8 · family vocabulary', title: "Menamai sebuah keluarga", sub: "kerabat, dan ikatan di luar hubungan darah",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs.</p>
      <p>The figure walks a red line from ${es('yo')} (blue) to each relative in turn: ${M.WALK.map(k => es(M.TREE.find(t => t.key === k).es)).join(', ')}.</p>
      <table class="data">${M.TREE.filter(t => t.key !== 'yo').map(t => `<tr><td lang="es">${t.es}</td><td>${t.en}</td></tr>`).join('')}${M.MORE.map(([a, b]) => `<tr><td lang="es">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>Two notes for using them:</p>
      <ul>
        <li>The masculine plural names the mixed group: ${es("mis padres")} (my parents), ${es("mis tíos")} (my aunts and uncles), ${es("mis hermanos")} (my brothers and sisters).</li>
        <li>${es("El padrino")} and ${es("la madrina")} are chosen at a baptism or another milestone, and in many communities the bond is lifelong: the parents and godparents call each other ${es('compadres')}. It is a practice that shows a perspective: family is made by commitment as well as by birth.</li>
      </ul>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 34 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "Dari “yo” ke setiap kerabat",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "Mengatakan apa yang kamu sukai dan pikirkan", sub: "gustar, dan kata kerja yang serupa",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first verb for it works backward from English.</p>
      <p>${es("Me gusta la fiesta")} means <i>I like the party</i>, but word for word it says <i>the party pleases me</i>. The party is the subject, so the verb agrees with it, not with you. In the figure the thing liked (blue) becomes plural, and the verb (red) follows: ${M.GUSTAR.map(g => `${es(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>Who likes it goes in the pronoun: ${es("me, te, le, nos, os, les")}. ${es("A mis abuelos les encanta bailar")}: my grandparents love to dance.</li>
        <li>An infinitive counts as singular: ${es("Nos gusta cocinar y comer juntos")}.</li>
        <li>${es("Encantar")} (to love a thing), ${es('interesar')}, ${es('importar')}, ${es('molestar')} (to bother) and ${es('preocupar')} work the same way.</li>
      </ul>
      <p>Openers for an opinion, from tastes to positions: ${M.OPINION.map(es).join(', ')}. On the speaking tasks, an opinion with a reason (${es('porque…')}) and an example is worth far more than the opinion alone.</p>
      ${one("A mis abuelos les encanta bailar, pero a mí me gustan más las fiestas tranquilas.", "Dengarkan: sebuah opini dengan kontras")}`,
    cam: { target: [ST.gustar, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'gsentence', look: {}, scene: 'gustar',
    fig: "Kata kerja mengikuti hal yang disukai",
  },
  {
    kicker: '1.10 · circumlocution', title: "Ketika kamu tidak punya katanya", sub: "sirkumlokusi dan parafrasa",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure, a speaker doesn’t know the Spanish for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${es(`${M.GAP.before[0]} ${M.GAP.fill.join(' ')} ${M.GAP.before[1]}`)}</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="es">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric rewards this. The presentation’s language-control row describes the strongest responses as ones that improve comprehensibility when they hit a gap, and the weakest as ones that rely on English. A Spanish description, even a clumsy one, keeps you in the language; an English word drops you out of it.</p>
      <p>Paraphrase is the same move for sentences: if you start a structure you can’t finish, restart with a simpler one (${es("O sea, …")}).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 46 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "Sebuah deskripsi di tempat kata itu seharusnya",
  },
  {
    kicker: '1.11 · pronunciation', title: "Pelafalan dan tekanan kata", sub: "lima vokal dan aturan aksen",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. Two habits do most of the work: pure vowels and the right stressed syllable.</p>
      <p>Spanish has five vowel sounds, ${M.VOWELS.map(es).join(', ')}, each short and steady, never gliding as English vowels do. And it writes its stress rules into its spelling:</p>
      <ul>
        <li>A word ending in a vowel, <i>n</i> or <i>s</i> is stressed on the next-to-last syllable.</li>
        <li>A word ending in any other consonant is stressed on the last syllable.</li>
        <li>Any word that breaks these rules carries a written accent on the stressed vowel.</li>
      </ul>
      <p>The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="es">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "Dengarkan")}</td></tr>`).join('')}</table>
      <p>Accents also tell words apart: ${es('papa')} (potato) and ${es('papá')} (dad), ${es('el')} (the) and ${es('él')} (he), ${es('si')} (if) and ${es('sí')} (yes). On the essay, missing accents are spelling errors; in speech, the wrong stress can make a word hard to recognize.</p>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 34 }, lit: 'w2', look: {}, scene: 'stress',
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
        <li>Plan for the comparison. Question 3 asks for one outright: ${es("En mi comunidad, en cambio, …")} (In my community, on the other hand).</li>
        <li>Fill the 40 seconds. A strong answer is four or five sentences.</li>
        <li>Correct yourself out loud when you hear a slip (${es("… perdón, quise decir …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Pertanyaan yang menyeberangi celah",
  },
  {
    kicker: "Ujian · pilihan ganda", title: "Cara kerja pilihan ganda", sub: "sebelas set berisi lima soal",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in Spanish.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that asks you to go beyond the source: ${es("¿Qué pregunta sería apropiada para…?")} (what would be a good question to ask the author) or which book or title would suit a report on the same topic.</p>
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
  land: { text: "Dunia Atlantik: Eropa, Afrika, dan benua Amerika. Bahasa Spanyol datang ke benua Amerika bersama Spanyol sejak 1492 dan kini dituturkan dari Río Grande sampai Tierra del Fuego.", facts: () => [["resmi di", `${M.COUNTRIES} negara dan Puerto Riko`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.es}).`, facts: () => [['places', r.has.join(', ').replace('Dominican Rep.', 'Dominican Republic').replace('Eq. Guinea', 'Equatorial Guinea')]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.es}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  article: { text: "Sebuah artikel yang ditulis untuk Atlas. Gagasan utamanya adalah kalimat 2, bukan kalimat 1; sisanya adalah rincian yang menunjukkannya.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "gagasan utama dan detailnya" : p.main > 0.5 && p.back < 0.5 ? "gagasan utama" : "belum ada"]]; } },
  flyer: { text: "Sebuah selebaran yang ditulis untuk Atlas: materi promosi. Baris tujuannya mengundang; baris-baris kecil memuat rincian yang ditanyakan soal.", facts: () => [['places', `${M.FLYER.pairs} pairs`], ['cost', "gratis (cuma-cuma)"]] },
  chart: { text: `Sebuah survei terhadap ${M.SURVEY.n} keluarga (fiktif): apa yang mereka lakukan pada hari Minggu. Boleh memilih lebih dari satu jawaban, jadi jumlah batang melebihi 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "Baris yang disorot laporan: kegiatan lingkungan, yang diikuti kurang dari satu dari empat keluarga.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "Sumber audio: seorang reporter dan seorang warga, ditulis untuk Atlas, disuarakan dalam bahasa Spanyol Meksiko.", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "Sebuah kalimat sebagai ubin. Kata benda (biru) menentukan gender dan jumlah; artikel dan kata sifat menyesuaikan diri pada keduanya, kata kerja pada jumlah. Kancing: gender, lalu jumlah; merah berarti feminin atau jamak.", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')]]; } },
  conj: { text: "Ser dan estar dalam kala kini. Ser: identitas, asal, sifat, waktu, tempat sebuah acara berlangsung. Estar: lokasi, kondisi, hasil.", facts: s => { const k = M.turn(s, 'board', 6).k; return [[M.PERSONS[k], `${M.SER[k]} · ${M.ESTAR[k]}`]]; } },
  family: { text: "Sebuah keluarga dalam tiga generasi: kakek-nenek di belakang, lalu anak-anak mereka, lalu cucu-cucu.", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "Hubungan dari “yo” ke satu kerabat, disebut seperti yang akan dikatakan penutur.", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.es, t.en]]; } },
  gsentence: { text: "Sebuah pendapat dengan gustar. Yang disukai adalah subjeknya: kata kerja menyesuaikan dengannya (gusta, gustan), bukan dengan orang yang menyukainya.", facts: s => { const p = M.gustarU(M.U(s, 'gustar')); return [['now', M.GUSTAR[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "Sirkumlokusi: kalimat berlanjut, dengan deskripsi di tempat kata itu seharusnya berada.", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `Kata yang tidak dimiliki sang penutur (“${M.GAP.missing}”). Beralih ke bahasa Inggris menghilangkan intinya; menjelaskannya mempertahankannya.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
  people: { text: "Lawan bicara (rekaman) dan kamu. Tiap pertanyaan didengar dua kali; kamu menjawab dalam 40 detik.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "Keempat pertanyaan, tidak pernah terlihat sebelumnya. Setidaknya satu mengajak membandingkan budaya.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "Sumber satu set: pada bagian membaca sebuah teks (artikel, bagan, teks sastra, iklan), pada bagian menyimak sebuah rekaman.", facts: () => [["set pada ujian", `${M.EXAM.sets}`]] },
  five: { text: "Lima pertanyaan per set, semuanya dalam bahasa Spanyol, sesuai urutan sumber.", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
