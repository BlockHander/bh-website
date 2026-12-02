// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ms/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Dengar") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="es">${k}</td><td>${v}%</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "Bab 1", title: "Keluarga dan komuniti", sub: "dunia berbahasa Sepanyol, dan bagaimana kursus ini berfungsi",
    body: `
      <p class="lede">AP Spanish ialah kursus berkomunikasi: memahami bahasa Sepanyol yang anda baca dan dengar, dan membuat diri anda difahami, tentang kehidupan sebenar di tempat sebenar.</p>
      <p>Bahasa Sepanyol ialah bahasa rasmi di ${M.COUNTRIES} negara dan di Puerto Rico. Rajah menerangi wilayah satu demi satu: ${M.REGIONS.map(r => es(r.es)).join(', ')}. Kursus ini meminta anda mengenali tempat-tempat ini sebagai komuniti, bukan sebagai senarai: apa yang orang buat, apa yang mereka lakukan, dan mengapa.</p>
      <p>College Board membina kursus ini berasaskan tiga <b>mod komunikasi</b>:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>Enam unit ialah tema, bukan bab nahu: ${M.UNITS.join(', ')}. Nahu diajar di tempat ia berguna untuk sesuatu tugasan, dan CED menyatakan dengan jelas bahawa kursus ini ‘berusaha untuk tidak terlalu menekankan ketepatan nahu dengan mengorbankan komunikasi.’ Setiap bab di sini mengambil satu tema, objektif pembelajarannya, bacaan dan audio jenis tugasannya, dan nahu yang diperlukan oleh tugasan itu.</p>
      <p>Unit 1 bertanya: ${es("¿Qué constituye una familia en las sociedades hispanohablantes?")} (Apakah yang membentuk sebuah keluarga dalam masyarakat berbahasa Sepanyol?) dan bagaimana keluarga dan komuniti mengalami dunia hari ini.</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'r0', look: {}, scene: 'map',
    fig: "Di mana bahasa Sepanyol dituturkan",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "Produk, amalan, perspektif", sub: "apa yang dihasilkan orang, apa yang mereka lakukan, dan mengapa",
    body: `
      <p class="lede">Setiap soalan budaya dalam peperiksaan berpunca daripada tiga perkataan yang ditakrifkan dengan tepat oleh CED.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${es(p.es + 's')}): ${p.def}.</li>`).join('')}</ul>
      <p>Rajah membina satu contoh. <b>Produk</b> ialah hidangan Ahad yang panjang dan juadahnya (biru). <b>Amalan</b> ialah ${es("la sobremesa")}: keluarga kekal di meja untuk berbual lama selepas pinggan kosong. Di bawah kedua-duanya ialah <b>perspektif</b> (merah): ${M.PPP[2].eg}.</p>
      <p>Perspektif dilukis sebagai tapak tempat dua yang lain berdiri, kerana begitulah garis panduan pemarkahan menggunakannya. Dalam Pembentangan Projek, markah tertinggi dalam pemahaman budaya memerlukan contoh yang ‘menerangkan bagaimana produk atau amalan budaya tertentu’ berkaitan dengan perspektif. Menghuraikan paella mendapat sedikit markah; menerangkan bahawa hidangan itu berlangsung empat jam kerana masa bersama dihargai mendapat markah itu.</p>
      <p>Uji diri anda pada mana-mana contoh: namakan bendanya (produk), tabiatnya (amalan), dan kepercayaan yang menerangkan keduanya (perspektif). Jika anda hanya boleh menamakan dua yang pertama, anda telah menghuraikan, bukan menerangkan.</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Satu amalan yang berdiri di atas satu perspektif",
  },
  {
    kicker: '1.2 · the main idea', title: "Membaca untuk idea utama", sub: "sebuah artikel: tentang apakah ia, dan mengapa ia ditulis?",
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
    fig: "Ayat yang menjadi perkara artikel itu",
  },
  {
    kicker: '1.3 · supporting details', title: "Butiran sokongan", sub: "mencari fakta yang diminta oleh soalan",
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
    fig: "Butiran yang menunjukkannya",
  },
  {
    kicker: '1.4 · promotional material', title: "Bahan promosi", sub: "sehelai risalah: untuk siapa, dan apa yang dimahukannya",
    body: `
      <p class="lede">Bahan Promosi ialah salah satu daripada empat jenis tugasan bacaan: iklan, risalah, brosur, laman web yang menjual atau menjemput.</p>
      <p>Risalah ini ditulis untuk Atlas (pusat komuniti itu hipotetikal):</p>
      ${passage(M.FLYER.lines)}
      <p>Tujuannya (diterangi merah) ada pada baris ${M.FLYER.purpose + 1}: ${es(M.FLYER.lines[M.FLYER.purpose])} Ia menjemput datuk nenek dan cucu memasak resipi keluarga bersama-sama. Perintah ${es("¡Que te enseñe la receta!")} (Biar dia ajar awak resipi itu!) bercakap terus kepada cucu.</p>
      <p>Teks promosi memadatkan butiran dalam baris pendek, dan soalan menyusul selepasnya: bila (${es("los sábados de 10:00 a 12:00")}), berapa (${es('gratis')}), bagaimana mendaftar (${es("en la recepción o por teléfono")}), dan berapa banyak tempat (${M.FLYER.pairs} pasang). Baca cetakan kecil: ${es("plazas limitadas")} (tempat terhad) ialah jenis baris yang soalan minta anda buat inferens daripadanya (daftar awal).</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "Apa yang dimahukan oleh risalah itu",
  },
  {
    kicker: '1.5 · audio and chart', title: "Audio dan carta", sub: "laporan radio dengan sebuah tinjauan di sebelahnya",
    body: `
      <p class="lede">Audio dan Carta ialah jenis tugasan mendengar: anda membaca carta, kemudian mendengar sumber audio tentang topik yang sama, dan soalan bertanya tentang setiap satu dan tentang kedua-duanya bersama.</p>
      <p>Carta (tinjauan hipotetikal terhadap ${M.SURVEY.n} keluarga di Puebla, Mexico):</p>
      <table class="data"><tr><th lang="es">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>Sekarang laporannya, dengan seorang wartawan dan seorang penduduk (ditulis untuk Atlas; suara Mexico):</p>
      ${say(M.REPORT, "Dengar laporan itu", 'report', M.REPORT_LANG)}
      <p>Perhatikan apa yang audio lakukan dengan carta. Ia menukarkan ${M.SURVEY.rows[0][1]}% kepada perkataan (${es("casi dos de cada tres")}, hampir dua daripada tiga) dan mengetengahkan bar yang rendah (merah dalam rajah): ${es("menos de una familia de cada cuatro")} mengambil bahagian dalam aktiviti kejiranan (${M.SURVEY.rows[M.CHART_KEY][1]}%). Kemudian penduduk memberi sebabnya, yang carta tidak boleh beri: ${es("entre semana trabajamos mucho")}.</p>
      <p>Soalan yang menggabungkan sumber (${es("Según la tabla y el audio, …")}) memberi ganjaran tepat kepada ini: nombor daripada carta, penjelasan daripada suara.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Bar yang dibicarakan oleh laporan itu",
  },
  {
    kicker: '1.6 · agreement', title: "Persetujuan", sub: "jantina dan bilangan, dari kata nama ke luar",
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
    fig: "Kata nama berubah; perkataannya mengikut",
  },
  {
    kicker: '1.7 · ser and estar', title: "Ser dan estar", sub: "dua kata kerja untuk to be",
    body: `
      <p class="lede">Bahasa Sepanyol memecahkan <i>to be</i> bahasa Inggeris kepada dua. ${es("Ser")} menyatakan apa sesuatu itu; ${es('estar')} menyatakan di mana ia berada atau bagaimana keadaannya sekarang.</p>
      <p>Papan itu mengkonjugasi kedua-duanya dalam kala kini, seorang demi seorang:</p>
      <table class="data"><tr><th></th><th lang="es">ser</th><th lang="es">estar</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="es">${p}</td><td lang="es">${M.SER[i]}</td><td lang="es">${M.ESTAR[i]}</td></tr>`).join('')}</table>
      <p>Pasangan di bawah berbeza dengan satu kata kerja, dan maknanya berubah bersamanya:</p>
      <table class="data">${M.USES.map(u => `<tr><td>${u.verb}: ${u.use}</td><td lang="es">${u.es}</td><td>${u.en}</td></tr>`).join('')}</table>
      <p>Perangkapnya ialah acara. Lokasi menggunakan ${es('estar')} (${es("Mi abuela está en Oaxaca")}), tetapi tempat sesuatu acara berlaku menggunakan ${es('ser')}: ${es("La fiesta es en casa de mis tíos")}. Dan sesetengah kata sifat berubah makna: ${es("es aburrido")} (dia membosankan), ${es("está aburrido")} (dia bosan); ${es("es listo")} (pintar), ${es("está listo")} (bersedia).</p>
      <p>${es("Vosotros")} (${es("sois, estáis")}) ialah jamak tidak formal yang digunakan di Sepanyol; Amerika Latin menggunakan ${es('ustedes')} untuk sebarang kumpulan. Anda akan mendengar kedua-duanya dalam peperiksaan.</p>`,
    cam: { target: [ST.board, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'board',
    fig: "Ser dan estar, seorang demi seorang",
  },
  {
    kicker: '1.8 · family vocabulary', title: "Menamakan sebuah keluarga", sub: "saudara-mara, dan ikatan melangkaui pertalian darah",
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
    fig: "Dari “yo” kepada setiap saudara",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "Menyatakan apa yang anda suka dan fikirkan", sub: "gustar, dan kata kerja yang seperti itu",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first verb for it works backward from English.</p>
      <p>${es("Me gusta la fiesta")} means <i>I like the party</i>, but word for word it says <i>the party pleases me</i>. The party is the subject, so the verb agrees with it, not with you. In the figure the thing liked (blue) becomes plural, and the verb (red) follows: ${M.GUSTAR.map(g => `${es(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>Who likes it goes in the pronoun: ${es("me, te, le, nos, os, les")}. ${es("A mis abuelos les encanta bailar")}: my grandparents love to dance.</li>
        <li>An infinitive counts as singular: ${es("Nos gusta cocinar y comer juntos")}.</li>
        <li>${es("Encantar")} (to love a thing), ${es('interesar')}, ${es('importar')}, ${es('molestar')} (to bother) and ${es('preocupar')} work the same way.</li>
      </ul>
      <p>Openers for an opinion, from tastes to positions: ${M.OPINION.map(es).join(', ')}. On the speaking tasks, an opinion with a reason (${es('porque…')}) and an example is worth far more than the opinion alone.</p>
      ${one("A mis abuelos les encanta bailar, pero a mí me gustan más las fiestas tranquilas.", "Dengar: satu pendapat dengan pertentangan")}`,
    cam: { target: [ST.gustar, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'gsentence', look: {}, scene: 'gustar',
    fig: "Kata kerja mengikut perkara yang disukai",
  },
  {
    kicker: '1.10 · circumlocution', title: "Apabila anda tiada perkataannya", sub: "perifrasis dan parafrasa",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure, a speaker doesn’t know the Spanish for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${es(`${M.GAP.before[0]} ${M.GAP.fill.join(' ')} ${M.GAP.before[1]}`)}</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="es">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric rewards this. The presentation’s language-control row describes the strongest responses as ones that improve comprehensibility when they hit a gap, and the weakest as ones that rely on English. A Spanish description, even a clumsy one, keeps you in the language; an English word drops you out of it.</p>
      <p>Paraphrase is the same move for sentences: if you start a structure you can’t finish, restart with a simpler one (${es("O sea, …")}).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 46 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "Satu huraian di tempat perkataan itu",
  },
  {
    kicker: '1.11 · pronunciation', title: "Sebutan dan tekanan", sub: "lima vokal dan peraturan aksen",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. Two habits do most of the work: pure vowels and the right stressed syllable.</p>
      <p>Spanish has five vowel sounds, ${M.VOWELS.map(es).join(', ')}, each short and steady, never gliding as English vowels do. And it writes its stress rules into its spelling:</p>
      <ul>
        <li>A word ending in a vowel, <i>n</i> or <i>s</i> is stressed on the next-to-last syllable.</li>
        <li>A word ending in any other consonant is stressed on the last syllable.</li>
        <li>Any word that breaks these rules carries a written accent on the stressed vowel.</li>
      </ul>
      <p>The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="es">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "Dengar")}</td></tr>`).join('')}</table>
      <p>Accents also tell words apart: ${es('papa')} (potato) and ${es('papá')} (dad), ${es('el')} (the) and ${es('él')} (he), ${es('si')} (if) and ${es('sí')} (yes). On the essay, missing accents are spelling errors; in speech, the wrong stress can make a word hard to recognize.</p>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 34 }, lit: 'w2', look: {}, scene: 'stress',
    fig: "Suku kata bertekanan, perkataan demi perkataan",
  },
  {
    kicker: '1.12 · the Project Q&A', title: "Soal Jawab Projek", sub: "empat soalan, masing-masing didengar dua kali, 40 saat setiap satu",
    body: `
      <p class="lede">The exam’s interpersonal task: after your Project Presentation, a recorded interlocutor asks you four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth 15% of the exam (${M.QA.points} points).</p>
      <p>Here is a practice set, on a presentation about family celebrations:</p>
      ${say(M.QA.intro, "Dengar: pengenalan", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `Soalan ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a cultural comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer the question asked in your first sentence, then support it: a reason and an example from your research.</li>
        <li>Plan for the comparison. Question 3 asks for one outright: ${es("En mi comunidad, en cambio, …")} (In my community, on the other hand).</li>
        <li>Fill the 40 seconds. A strong answer is four or five sentences.</li>
        <li>Correct yourself out loud when you hear a slip (${es("… perdón, quise decir …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Soalan merentasi jurang",
  },
  {
    kicker: "Peperiksaan · aneka pilihan", title: "Bagaimana aneka pilihan berfungsi", sub: "sebelas set, setiap satu lima soalan",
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
    fig: "Satu sumber, lima soalan",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Dunia Atlantik: Eropah, Afrika dan Amerika. Bahasa Sepanyol datang ke Amerika bersama Sepanyol dari 1492 dan kini dituturkan dari Río Grande hingga Tierra del Fuego.", facts: () => [["rasmi di", `${M.COUNTRIES} negara dan Puerto Rico`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.es}).`, facts: () => [['places', r.has.join(', ').replace('Dominican Rep.', 'Dominican Republic').replace('Eq. Guinea', 'Equatorial Guinea')]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.es}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  article: { text: "Sebuah artikel yang ditulis untuk Atlas. Idea utama ialah ayat 2, bukan ayat 1; yang selebihnya ialah butiran yang menunjukkannya.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "idea utama dan butirannya" : p.main > 0.5 && p.back < 0.5 ? "idea utama" : "belum ada"]]; } },
  flyer: { text: "Sehelai risalah yang ditulis untuk Atlas: bahan promosi. Baris tujuannya menjemput; baris-baris kecil membawa butiran yang diminta oleh soalan.", facts: () => [['places', `${M.FLYER.pairs} pairs`], ['cost', "gratis (percuma)"]] },
  chart: { text: `Tinjauan terhadap ${M.SURVEY.n} keluarga (rekaan): apa yang mereka lakukan pada hari Ahad. Lebih daripada satu jawapan dibenarkan, jadi bar-bar itu berjumlah lebih daripada 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "Baris yang ditonjolkan oleh laporan itu: aktiviti kejiranan, yang disertai oleh kurang daripada satu daripada empat keluarga.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "Sumber audio: seorang wartawan dan seorang penduduk, ditulis untuk Atlas, dituturkan dalam bahasa Sepanyol Mexico.", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "Satu ayat sebagai jubin. Kata nama (biru) menetapkan jantina dan bilangan; artikel dan kata sifat bersetuju dalam kedua-duanya, kata kerja dalam bilangan. Stud: jantina, kemudian bilangan; merah ialah feminin atau jamak.", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')]]; } },
  conj: { text: "Ser dan estar dalam kala kini. Ser: identiti, asal usul, sifat, masa, tempat sesuatu acara berlaku. Estar: lokasi, keadaan, hasil.", facts: s => { const k = M.turn(s, 'board', 6).k; return [[M.PERSONS[k], `${M.SER[k]} · ${M.ESTAR[k]}`]]; } },
  family: { text: "Sebuah keluarga tiga generasi: datuk nenek di belakang, kemudian anak-anak mereka, kemudian cucu-cucu.", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "Hubungan dari “yo” kepada seorang saudara, dinamakan seperti yang akan disebut oleh penutur.", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.es, t.en]]; } },
  gsentence: { text: "Pendapat dengan gustar. Apa yang disukai ialah subjek: kata kerja sepadan dengannya (gusta, gustan), bukan dengan orang yang menyukainya.", facts: s => { const p = M.gustarU(M.U(s, 'gustar')); return [['now', M.GUSTAR[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "Huraian pengganti: ayat itu bersambung, dengan satu huraian di tempat perkataan itu sepatutnya berada.", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `Perkataan yang penutur tidak ada (“${M.GAP.missing}”). Bertukar kepada bahasa Inggeris menghilangkan maksudnya; menghuraikannya mengekalkannya.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
  people: { text: "Penemu bual (rakaman) dan anda. Setiap soalan didengar dua kali; anda menjawab dalam 40 saat.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "Empat soalan, tidak pernah dilihat lebih awal. Sekurang-kurangnya satu menjemput perbandingan budaya.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "Sumber satu set: dalam bahagian membaca ialah teks (artikel, carta, teks sastera, iklan), dalam bahagian mendengar ialah rakaman.", facts: () => [["set dalam peperiksaan", `${M.EXAM.sets}`]] },
  five: { text: "Lima soalan setiap set, semuanya dalam bahasa Sepanyol, mengikut urutan sumber.", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
