// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/id/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Dengarkan") => say([['A', M.nb(t)]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="fr">${k}</td><td>${v}%</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "Bab 1", title: "Keluarga dan komunitas", sub: "dunia berbahasa Prancis, dan cara kerja kursus ini",
    body: `
      <p class="lede">AP French adalah kursus berkomunikasi: memahami bahasa Prancis yang kamu baca dan dengar, dan membuat dirimu dipahami, tentang kehidupan nyata di tempat-tempat nyata.</p>
      <p>Bahasa Prancis adalah bahasa resmi di ${M.COUNTRIES} negara, di lima benua. Gambar ini menyalakannya satu wilayah demi satu wilayah: ${M.REGIONS.map(r => fr(r.fr)).join(', ')}; ${M.OFF_MAP.join(', ')} terlalu kecil untuk digambar. Lalu, dengan warna biru, tempat-tempat yang menjadikan bahasa Prancis bagian dari kehidupan sehari-hari tanpa menjadi bahasa resmi: Maghreb (Maroko, Aljazair, Tunisia), Mali, Burkina Faso, dan Niger (yang menetapkan bahasa nasional mereka sebagai bahasa resmi antara 2023 dan 2025 dan mempertahankan bahasa Prancis sebagai bahasa kerja), dan Louisiana. Organisation internationale de la Francophonie menghitung ${M.SPEAKERS} juta penutur bahasa Prancis pada 2022.</p>
      <p>College Board membangun kursus ini di atas tiga <b>mode komunikasi</b>:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>Keenam unit adalah tema, bukan bab tata bahasa: ${M.UNITS.join(', ')}. Tata bahasa diajarkan di tempat ia melayani sebuah tugas. Setiap bab di sini mengambil satu tema, tujuan pembelajarannya, bacaan dan audio dari jenis tugasnya, serta tata bahasa yang diperlukan tugas-tugas itu.</p>
      <p>Unit 1 bertanya: ${fr("Quels sont quelques aspects importants des valeurs familiales et de la vie de famille dans les sociétés francophones ?")} (Apa saja aspek penting nilai keluarga dan kehidupan keluarga dalam masyarakat berbahasa Prancis?) dan ${fr("Comment les familles et les communautés vivent-elles le monde d’aujourd’hui ?")}</p>`,
    cam: { target: [ST.map + 2.8, 0, -1], az: 0, el: 64, dist: 90 }, lit: 'r0', look: {}, scene: 'map',
    fig: "Tempat bahasa Prancis dituturkan",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "Produk, praktik, perspektif", sub: "apa yang orang buat, apa yang mereka lakukan, dan mengapa",
    body: `
      <p class="lede">Setiap pertanyaan budaya pada ujian berpangkal pada tiga kata yang didefinisikan persis oleh CED.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${fr(p.fr + 's')}): ${p.def}.</li>`).join('')}</ul>
      <p>Gambar ini membangun satu contoh dari Senegal: upacara pemberian nama bagi bayi yang baru lahir, ${fr("le baptême")}, yang dalam bahasa Wolof disebut ${fr('ngénte')}. <b>Produk</b> (biru) adalah ${M.PPP[0].eg}. <b>Praktik</b>: ${M.PPP[1].eg}; anak yang senama adalah ${fr('homonyme')} orang itu. Di bawah keduanya ada <b>perspektif</b> (merah): ${M.PPP[2].eg}.</p>
      <p>Perspektif digambar sebagai landasan tempat kedua hal lainnya berdiri, karena begitulah pedoman penilaian memakainya. Pada Presentasi Proyek, nilai tertinggi dalam pemahaman budaya memerlukan contoh yang menunjukkan hubungan antara perspektif budaya dan produk atau praktik. Menjelaskan buburnya hanya mendapat sedikit nilai; menjelaskan bahwa bayi diberi nama di hadapan para tetangga karena seorang anak adalah milik komunitas mendapat nilainya.</p>
      <p>Ujilah dirimu pada contoh apa pun: sebutkan bendanya (produk), kebiasaannya (praktik), dan keyakinan yang menjelaskan keduanya (perspektif). Jika kamu hanya bisa menyebut dua yang pertama, kamu baru menggambarkan, belum menjelaskan.</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Sebuah praktik yang berdiri di atas sebuah perspektif",
  },
  {
    kicker: '1.2 · the main idea', title: "Membaca untuk gagasan utama", sub: "sebuah artikel: tentang apa, dan mengapa ditulis?",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas (the family is hypothetical):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene (who lives where); sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${fr(M.ARTICLE.lines[M.ARTICLE.main])} (For them, living together is not a burden but a way of looking after one another.) Everything after it shows that care in action.</p>
      <p>Three habits for main-idea questions (${fr("Quelle est l’idée principale de l’article ?")}, ${fr("Quel est le but de l’article ?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the quotation at the end (${fr("« Ici, personne n’est seul »")}) restates the main idea in a speaker’s words.</li>
        <li>A choice that is true of one sentence is a detail, not the main idea.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${fr('informer')}, ${fr('persuader')}, ${fr('critiquer')}, ${fr('promouvoir')} (promote), ${fr('comparer')}, ${fr('décrire')}.</li>
      </ul>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "Kalimat yang menjadi pokok artikel",
  },
  {
    kicker: '1.3 · supporting details', title: "Detail pendukung", sub: "menemukan fakta yang ditanyakan soal",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${fr("Selon l’article, …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${fr("Qui aide les enfants à faire leurs devoirs ?")} The article says ${fr("va chercher les enfants à l’école et les aide")}; a choice might say ${fr("s’occupe des enfants après l’école")}. Both point to the grandmother.</li>
        <li>${fr("Comment paient-ils les dépenses de la maison ?")} ${fr("Elles sont partagées entre les deux couples")}: the two couples split them.</li>
        <li>${fr("Quand commence le déjeuner du dimanche ?")} ${fr("À quatorze heures")}: at 2 p.m. French schedules use the 24-hour clock, so ${fr("dix-neuf heures")} is 7 p.m.</li>
      </ul>
      <p>Expect the paraphrase. The exam rewards recognizing the same fact in different words, so a choice that repeats the article’s exact words is often a trap aimed at a different detail.</p>
      <p>Words worth knowing from this article: ${fr("le quartier")} (neighborhood), ${fr("prendre soin de")} (to take care of), ${fr("faire les courses")} (to do the grocery shopping), ${fr("les commerçants")} (shopkeepers), ${fr("les dépenses")} (expenses).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "Rincian yang menunjukkannya",
  },
  {
    kicker: '1.4 · promotional material', title: "Materi promosi", sub: "sebuah selebaran: untuk siapa, dan apa yang diinginkannya",
    body: `
      <p class="lede">Materi Promosi adalah salah satu dari empat jenis tugas membaca: iklan, selebaran, brosur, atau laman web yang menjual atau mengundang.</p>
      <p>Selebaran dari Brussel ini ditulis untuk Atlas (rumah komunitasnya fiktif):</p>
      ${passage(M.FLYER.lines)}
      <p>Tujuannya (menyala merah) ada di baris ${M.FLYER.purpose + 1}: mengundang kakek-nenek dan cucu untuk memasak resep keluarga bersama-sama. Selebaran ini berbicara langsung kepada sang cucu dengan ${fr('tu')} (${fr("Ta grand-mère")}, ${fr("Viens")}), dan contohnya adalah masakan Belgia: ${fr("la carbonnade")}, daging sapi yang dimasak lama dalam bir.</p>
      <p>Teks promosi menjejalkan rincian ke dalam baris-baris pendek, dan soal-soal bertanya tentangnya: kapan (${fr("le samedi de 10 h à 12 h")}; bahasa Prancis menulis jam sebagai ${fr("10 h")}), berapa biayanya (${fr('gratuit')}), cara mendaftar (${fr("à l’accueil ou par téléphone")}), dan berapa banyak tempat (${M.FLYER.pairs} pasang). Bacalah cetakan kecilnya: ${fr("places limitées")} (tempat terbatas) adalah jenis baris yang menuntutmu menarik kesimpulan (daftarlah lebih awal).</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "Apa yang diinginkan selebaran",
  },
  {
    kicker: '1.5 · audio and chart', title: "Audio dan bagan", sub: "laporan radio dengan survei di sampingnya",
    body: `
      <p class="lede">Audio dan Bagan adalah jenis tugas menyimak: kamu membaca sebuah bagan, lalu mendengar sumber audio tentang topik yang sama, dan soal-soalnya menanyakan masing-masing serta keduanya sekaligus.</p>
      <p>Bagannya (sebuah survei fiktif terhadap ${M.SURVEY.n} keluarga di Kota Québec):</p>
      <table class="data"><tr><th lang="fr">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>Sekarang laporannya, dengan seorang reporter dan seorang warga (ditulis untuk Atlas; suara Québec):</p>
      ${say(M.REPORT, "Dengarkan laporannya", 'report', M.REPORT_LANG)}
      <p>Perhatikan apa yang dilakukan audio terhadap bagan. Audio mengubah ${M.SURVEY.rows[0][1]}% menjadi kata-kata (${fr("près de deux familles sur trois")}, hampir dua dari tiga) dan menyorot batang yang rendah (merah pada gambar): ${fr("moins d’une famille sur quatre")} ikut serta dalam kegiatan lingkungan (${M.SURVEY.rows[M.CHART_KEY][1]}%). Lalu warga memberikan alasan yang tidak dapat diberikan bagan: ${fr("la semaine, on travaille fort")}.</p>
      <p>Bahasa Prancis Québec terlihat pada kata-katanya: ${fr("le souper")} adalah makan malam (di Québec, seperti di Belgia dan Swiss, ${fr("déjeuner, dîner, souper")} adalah sarapan, makan siang, makan malam), ${fr("travailler fort")} berarti bekerja keras, dan ${fr('pis')} adalah bentuk lisan dari ${fr('puis')} (lalu). Soal yang menggabungkan sumber (${fr("Selon le tableau et l’audio, …")}) menghargai persis hal ini: angka dari bagan, penjelasan dari suara.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Batang yang dibicarakan laporan",
  },
  {
    kicker: '1.6 · agreement', title: "Kesesuaian", sub: "gender dan jumlah, dari kata benda ke luar",
    body: `
      <p class="lede">In French the noun decides, and the words around it agree. Use a variety of grammatical structures, and agreement is the one every sentence needs.</p>
      <p>The figure’s tiles each carry two studs, one for <b>gender</b> and one for <b>number</b>; a red stud is feminine or plural. Watch the noun (blue) change first, then the article, the adjective and the verb follow it, their endings in red:</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="fr">${f.words.join(' ')}</td><td>${f.g === 'f' ? 'feminine' : 'masculine'}, ${f.n === 'p' ? 'plural' : 'singular'}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Articles</b>: ${fr("le, la, l’, les")}; ${fr("un, une, des")}. ${fr("Le")} and ${fr('la')} become ${fr('l’')} before a vowel: ${fr("l’oncle, l’amie")}.</li>
        <li><b>Adjectives</b> add ${fr('-e')} for the feminine and ${fr('-s')} for the plural, with patterns: ${fr("-eux → -euse")} (${fr("généreux, généreuse")}), ${fr("-if → -ive")} (${fr("sportif, sportive")}). An adjective already in ${fr('-x')} or ${fr('-s')} keeps its form in the masculine plural.</li>
        <li>A few adjectives have a third form before a vowel sound: ${M.BEAU.map(([a, b]) => `${fr(a)} (${b})`).join(', ')}. ${fr("Nouveau")} (${fr('nouvel')}) and ${fr('vieux')} (${fr('vieil')}) work the same way.</li>
        <li><b>Verbs</b> agree in number and person with the subject: ${fr('cuisine')}, ${fr('cuisinent')}. Listen to them, though: the two sound the same. Much French agreement is written, not heard, so check it on the essay even when your ear does not catch it.</li>
        <li>A mixed group takes the masculine plural: ${fr("les grands-parents")}, ${fr("mes cousins")} for cousins of both sexes.</li>
      </ul>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "Kata benda berubah; kata-kata di sekitarnya mengikuti",
  },
  {
    kicker: '1.7 · être and avoir', title: "Être dan avoir", sub: "menjadi dan memiliki, dan tempat bahasa Prancis memakai yang lain",
    body: `
      <p class="lede">Dua kata kerja yang paling banyak dipakai dalam bahasa Prancis, keduanya tidak beraturan, dan keduanya dipakai di tempat yang tidak diduga dalam bahasa Inggris.</p>
      <p>Papan ini mengonjugasikan keduanya dalam kala kini, satu orang demi satu orang:</p>
      <table class="data"><tr><th></th><th lang="fr">être</th><th lang="fr">avoir</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="fr">${p}</td><td lang="fr">${M.ETRE[i]}</td><td lang="fr">${M.AVOIR[i]}</td></tr>`).join('')}</table>
      <p>Di tempat bahasa Inggris mengatakan <i>to be</i>, bahasa Prancis sering mengatakan <i>to have</i>:</p>
      <table class="data">${M.USES.map(u => `<tr><td>${u.verb}: ${u.use}</td><td lang="fr">${u.fr}</td><td>${u.en}</td></tr>`).join('')}</table>
      <p>Kesalahan klasik ada pada usia: ${fr("J’ai seize ans")}, tidak pernah ${fr("je suis seize")}. Yang lain untuk dipelajari sebagai satu kesatuan: ${fr("avoir chaud, avoir soif, avoir peur, avoir raison, avoir tort, avoir envie de")}. Dengan pekerjaan atau kebangsaan setelah ${fr('être')}, bahasa Prancis membuang artikelnya (${fr("Elle est avocate")}), tetapi setelah ${fr('c’est')} artikelnya dipertahankan (${fr("C’est une avocate")}).</p>
      <p>${fr("On")} (orang pada umumnya, atau, dalam percakapan, kita) memakai orang ketiga tunggal: ${fr("on est")}, ${fr("on a")}. Kamu akan jauh lebih sering mendengar ${fr('on')} daripada ${fr('nous')} dalam percakapan.</p>`,
    cam: { target: [ST.board, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'board',
    fig: "Être dan avoir, orang demi orang",
  },
  {
    kicker: '1.8 · family vocabulary', title: "Menamai sebuah keluarga", sub: "kerabat, dan ikatan di luar hubungan darah",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs.</p>
      <p>The figure walks a red line from ${fr('moi')} (blue) to each relative in turn: ${M.WALK.map(k => fr(M.TREE.find(t => t.key === k).fr)).join(', ')}.</p>
      <table class="data">${M.TREE.filter(t => t.key !== 'moi').map(t => `<tr><td lang="fr">${t.fr}</td><td>${t.en}</td></tr>`).join('')}${M.MORE.map(([a, b]) => `<tr><td lang="fr">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>Three notes for using them:</p>
      <ul>
        <li>${fr('Beau-')} and ${fr('belle-')} name both the in-law and the step-relative: ${fr("mon beau-père")} is my husband’s or wife’s father, or my mother’s husband. Context decides; ${fr("la famille recomposée")} is a blended family.</li>
        <li>Possessives agree with the thing owned, not the owner: ${fr("sa mère")} is his mother or her mother. Before a vowel ${fr('ma')} becomes ${fr('mon')}: ${fr("mon amie, mon arrière-grand-mère")}.</li>
        <li>${fr("Le parrain")} and ${fr("la marraine")} are chosen at a baptism or another milestone, and in many families the bond lasts a lifetime. It is a practice that shows a perspective: family is made by commitment as well as by birth.</li>
      </ul>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 34 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "Dari “moi” ke setiap kerabat",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "Mengatakan apa yang kamu sukai dan pikirkan", sub: "aimer, adorer, détester, dan artikel yang mereka ambil",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first rule is about the article.</p>
      <p>To say what you eat, French uses the partitive (${fr("des, du, de la")}); to say what you like, it uses the definite article (${fr("le, la, les")}), because a taste is about the thing in general. In the figure the verb (blue) becomes one of liking, and the article (red) follows it: ${M.LIKE.map(g => `${fr(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>${fr("Aimer, adorer, détester, préférer")} all take ${fr("le, la, les")}: ${fr("Ma sœur déteste le poisson")}.</li>
        <li>In the negative, the definite article stays (${fr("Je n’aime pas le café")}) but ${fr("des, du, de la")} become ${fr('de')} (${fr("Je ne bois pas de café")}).</li>
        <li>An infinitive follows directly: ${fr("Mes grands-parents adorent danser")}.</li>
      </ul>
      <p>Openers for an opinion, from tastes to positions: ${M.OPINION.map(fr).join(', ')}. ${fr("Je pense que")} and ${fr("je trouve que")} take the indicative; on the speaking tasks, an opinion with a reason (${fr("parce que…")}) and an example is worth far more than the opinion alone.</p>
      ${one("Mes grands-parents adorent danser, mais moi, je préfère les fêtes tranquilles.", "Dengarkan: sebuah opini dengan kontras")}`,
    cam: { target: [ST.opinion, 0.6, 0.4], az: 0, el: 42, dist: 28 }, lit: 'osentence', look: {}, scene: 'opinion',
    fig: "Artikel mengikuti kata kerja kesukaan",
  },
  {
    kicker: '1.10 · circumlocution', title: "Ketika kamu tidak punya katanya", sub: "sirkumlokusi dan parafrasa",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure, a speaker doesn’t know the French for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${fr(`${M.GAP.before[0]} ${M.GAP.fill.join(' ')} ${M.GAP.before[1]}`)}</p>
      <p>(There are names for it, and they differ by place: ${fr("une auberge espagnole")} in France, ${fr("un repas-partage")} in Québec. The description works everywhere.)</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="fr">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric rewards this. A French description, even a clumsy one, keeps you in the language; an English word drops you out of it.</p>
      <p>Paraphrase is the same move for sentences: if you start a structure you can’t finish, restart with a simpler one (${fr("Enfin, je veux dire…")}).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 46 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "Sebuah deskripsi di tempat kata itu seharusnya",
  },
  {
    kicker: '1.11 · pronunciation', title: "Pelafalan", sub: "huruf bisu, liaison, vokal sengau",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. In French the hard part is what you leave out.</p>
      <p>The figure raises, a word at a time, the piece each rule is about:</p>
      <table class="data">${M.SOUNDS.map(w => `<tr><td lang="fr">${w.parts.join('·')}</td><td>${w.rule}: ${w.why.replace(/^[^:]+: /, '')}</td><td>${one(w.word, "Dengarkan")}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Silent finals.</b> Most final consonants are not said (${fr("petit, grand, les")}), but c, r, f, l usually are (${fr("avec, bonjour, neuf, avril")}). A final ${fr('-e')} without an accent is silent too, and it is what makes the consonant before it heard: ${fr('petit')} (pe-ti) but ${fr('petite')} (pe-tit).</li>
        <li><b>Liaison</b> links a silent final consonant to a following vowel inside a group: ${fr("les enfants")} (lé-zan-fan), ${fr("nous avons")}, ${fr("un ami")}. Never across ${fr('et')}: ${fr("mon frère et / elle")}.</li>
        <li><b>Nasal vowels</b>: ${M.NASALS.map(([a, b]) => `${fr(a)} seperti pada ${fr(b)}`).join('; ')}. The n or m only marks the vowel; say it and you sound English.</li>
        <li><b>Stress</b> falls on the last syllable of each group of words, not on each word: ${fr("ma famille | habite à Dakar")}.</li>
      </ul>`,
    cam: { target: [ST.sound - 0.6, 0.5, 0.4], az: 0, el: 52, dist: 38 }, lit: 'w1', look: {}, scene: 'sound',
    fig: "Potongan yang menjadi pokok setiap aturan",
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
        <li>Plan for the comparison. Question 3 asks for one outright: ${fr("Dans ma communauté, par contre, …")} (In my community, on the other hand).</li>
        <li>Fill the 40 seconds. A strong answer is four or five sentences.</li>
        <li>Answer in the register you are asked in: the interlocutor says ${fr('vous')}, so keep your answer polite too.</li>
        <li>Correct yourself out loud when you hear a slip (${fr("… pardon, je voulais dire …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Pertanyaan yang menyeberangi celah",
  },
  {
    kicker: "Ujian · pilihan ganda", title: "Cara kerja pilihan ganda", sub: "sebelas set berisi lima soal",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in French.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that asks you to go beyond the source: ${fr("Quelle question serait appropriée pour…?")} (what would be a good question to ask the author) or which title would suit a report on the same topic.</p>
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
  land: { text: "Dunia Atlantik: Eropa, Afrika, dan Amerika. Bahasa Prancis menyebar dari Prancis dan Belgia melalui kekaisaran kolonial di Amerika Utara, Karibia, Afrika, dan Samudra Hindia.", facts: () => [["resmi di", `${M.COUNTRIES} countries`], ["penutur (OIF, 2022)", `${M.SPEAKERS} million`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.fr}).`, facts: () => [['countries', r.has.join(', ').replace('Central African Rep.', 'Central African Republic').replace('Dem. Rep. Congo', 'Democratic Republic of the Congo').replace('Eq. Guinea', 'Equatorial Guinea').replace('Congo,', 'Republic of the Congo,')]] }])),
  wide: { text: "Bahasa Prancis dalam kehidupan sehari-hari tanpa status resmi: di Maghreb ia adalah bahasa sekolah, bisnis, dan media; Mali, Burkina Faso, dan Niger mempertahankannya sebagai bahasa kerja; di Louisiana ia adalah bahasa warisan, diajarkan di sekolah imersi bahasa Prancis.", facts: () => [['places', "Maroko, Aljazair, Tunisia, Mali, Burkina Faso, Niger, Louisiana"]] },
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.fr}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  article: { text: "Sebuah artikel yang ditulis untuk Atlas. Gagasan utamanya adalah kalimat 2, bukan kalimat 1; sisanya adalah rincian yang menunjukkannya.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "gagasan utama dan detailnya" : p.main > 0.5 && p.back < 0.5 ? "gagasan utama" : "belum ada"]]; } },
  flyer: { text: "Sebuah selebaran yang ditulis untuk Atlas: materi promosi. Baris tujuannya mengundang; baris-baris kecil memuat rincian yang ditanyakan soal.", facts: () => [['places', `${M.FLYER.pairs} pairs`], ['cost', "gratuit (gratis)"]] },
  chart: { text: `Sebuah survei terhadap ${M.SURVEY.n} keluarga (fiktif): apa yang mereka lakukan pada hari Minggu. Boleh memilih lebih dari satu jawaban, jadi jumlah batang melebihi 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "Baris yang disorot laporan: kegiatan lingkungan, yang diikuti kurang dari satu dari empat keluarga.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "Sumber audio: seorang reporter dan seorang warga, ditulis untuk Atlas, disuarakan dalam bahasa Prancis Québec.", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "Sebuah kalimat sebagai ubin. Kata benda (biru) menentukan gender dan jumlah; artikel dan kata sifat menyesuaikan diri pada keduanya, kata kerja pada jumlah. Kancing: gender, lalu jumlah; merah berarti feminin atau jamak.", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')]]; } },
  conj: { text: "Être dan avoir dalam kala kini. Avoir juga menyatakan usia, lapar, haus, dingin, kebutuhan, dan takut: j’ai seize ans, j’ai faim.", facts: s => { const k = M.turn(s, 'board', 6).k; return [[M.PERSONS[k], `${M.ETRE[k]} · ${M.AVOIR[k]}`]]; } },
  family: { text: "Sebuah keluarga dalam tiga generasi: kakek-nenek di belakang, lalu anak-anak mereka, lalu cucu-cucu.", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "Hubungan dari “moi” ke satu kerabat, disebut seperti yang akan dikatakan sang penutur.", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.fr, t.en]]; } },
  osentence: { text: "Sebuah opini dengan adorer. Kata kerja kesukaan berbicara tentang suatu hal secara umum, jadi artikelnya adalah le, la, atau les, bukan des.", facts: s => { const p = M.likeU(M.U(s, 'opinion')); return [['now', M.LIKE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "Sirkumlokusi: kalimat berlanjut, dengan deskripsi di tempat kata itu seharusnya berada.", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `Kata yang tidak dimiliki sang penutur (“${M.GAP.missing}”). Beralih ke bahasa Inggris menghilangkan intinya; menjelaskannya mempertahankannya.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.SOUNDS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.rule}.`, facts: () => [["potongannya", w.parts[w.at]], ['rule', w.why]] }])),
  people: { text: "Lawan bicara (rekaman) dan kamu. Tiap pertanyaan didengar dua kali; kamu menjawab dalam 40 detik.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "Keempat pertanyaan, tidak pernah terlihat sebelumnya. Setidaknya satu mengajak membandingkan budaya.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "Sumber satu set: pada bagian membaca sebuah teks (artikel, bagan, teks sastra, iklan), pada bagian menyimak sebuah rekaman.", facts: () => [["set pada ujian", `${M.EXAM.sets}`]] },
  five: { text: "Lima soal per set, semuanya dalam bahasa Prancis, sesuai urutan sumber.", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
