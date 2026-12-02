// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian is set inside lang="it" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Leopardi's (public domain; source in model.js); every other Italian
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/id/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const one = (t, label = "Dengarkan", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="it">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.title} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Bahasa dan budaya", sub: "bagaimana sebuah bahasa membawa orang-orang yang menuturkannya",
    body: `
      <p class="lede">Unit 2 is about how language and culture shape each other. Italian is a good place to see it: a national language that is younger, as an everyday spoken language, than the country’s regional languages.</p>
      <p>The figure maps where Italian lives and what lives beside it:</p>
      <ul>
        <li><b>Italy</b> (red): Italian is the national language. Most Italians also know a regional language or dialect (${it('dialetto')}): Neapolitan, Sicilian, Venetian, Lombard and many more, which grew from Latin alongside Tuscan, the dialect that became standard Italian.</li>
        <li><b>Italian beyond Italy</b> (small red tiles): it is one of Switzerland’s national languages, the language of the canton of Ticino and of valleys of Graubünden, and it is co-official in the coastal towns of Slovene Istria and in Croatia’s Istria County. It is also an official language of San Marino and of Vatican City.</li>
        <li><b>Beside Italian</b> (blue): in South Tyrol (${it("Alto Adige")}) German is co-official, and in the Aosta Valley French. Italian law (Law 482 of 1999) protects twelve historical minority languages, from ${it('sarda')} and ${it('friulana')} to ${it('albanese')} and ${it('greca')}.</li>
      </ul>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic, culturally relevant expressions, write Italian’s conventions correctly, organize, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 64, dist: 120 }, lit: 'general', look: {}, scene: 'map',
    fig: "Di mana bahasa Italia dituturkan",
  },
  {
    kicker: '2.1 · tu and Lei', title: "Register sebagai jarak", sub: "pertanyaan yang sama kepada tiga pendengar",
    body: `
      <p class="lede">Register adalah seberapa formal kamu terhadap seseorang, dan dalam bahasa Italia register itu tertanam dalam kata kerja. Figur ini menggambarnya sebagai jarak.</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="it">${x.form}</td><td lang="it">${x.it}</td></tr>`).join('')}</table>
      <p>Pertanyaan yang sama, tiga jarak. Kepada teman jaraknya kecil: ${it('tu')}, ${it('vieni')}. Kepada tetangga yang lebih tua jaraknya melebar: ${it("Lei")}, yang memakai kata kerja orang ketiga (${it('viene')}), bentuk yang sama dengan untuk <i>dia (perempuan)</i>. Untuk kepala sekolah jaraknya melebar lagi, dengan gelar (${it('professoressa')}) di atas ${it("Lei")}.</p>
      <p>Saat menulis kepada seseorang secara formal, tulis ${it("Lei")} dan kata gantinya (${it("La ringrazio")}, ${it("Le scrivo")}) dengan huruf kapital: itu menandai rasa hormat di atas kertas.</p>
      <p>Register juga menjadi bukti saat kamu membaca. Teks yang menyapa pembacanya dengan ${it('tu')} (${it("Sei appena arrivato…?")}) ditujukan kepada anak muda atau teman sebaya; teks yang memakai ${it("Lei")} (${it("Gentile cliente, La informiamo che…")}) bersifat formal, sering dari bisnis atau lembaga. Soal tentang audiens yang dituju (${it("A chi si rivolge il testo?")}) sering dijawab oleh bentuk <i>kamu</i>.</p>
      <p>Berpindah dari ${it("Lei")} ke ${it('tu')} adalah peristiwa kecil tersendiri: ${it("Diamoci del tu!")} (mari kita pakai tu), biasanya ditawarkan oleh orang yang lebih tua atau lebih senior.</p>
`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "Jaraknya adalah register",
  },
  {
    kicker: '2.2 · tu Lei voi and Loro', title: "Empat cara mengatakan kamu", sub: "satu orang atau banyak, akrab atau formal",
    body: `
      <p class="lede">Bahasa Italia memiliki empat bentuk <i>kamu</i>, dan kamu perlu mengenali semuanya; dua di antaranya melakukan hampir semua pekerjaan.</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="it">${v}</th>`).join('')}<th>dipakai</th></tr>${M.YOU.map((y, r) => `<tr><td lang="it">${y}</td>${M.FORMS[r].map(f => `<td lang="it">${f}</td>`).join('')}<td>${M.WHERE[r]}</td></tr>`).join('')}</table>
      <ul>
        <li>${it("Lei")} dan ${it("Loro")} memakai bentuk orang ketiga, karena awalnya merupakan gelar kehormatan (<i>Yang Mulia</i>), yang secara gramatikal berjenis feminin.</li>
        <li>Untuk kelompok, ${it('voi')} adalah bentuk yang lazim hari ini bahkan di toko atau kantor: ${it("Signori, cosa prendete?")} ${it("Loro")} bertahan dalam layanan yang sangat formal: ${it("I signori desiderano?")}</li>
        <li>Di beberapa bagian Selatan, penutur yang lebih tua masih memakai ${it('voi')} untuk menyapa satu orang dengan hormat, bentuk yang di bahasa Italia standar digantikan oleh ${it("Lei")}. Kamu mungkin mendengarnya dalam film berlatar Napoli.</li>
      </ul>
      <p>Untuk berbicara dan menulis sendiri, pilih ${it('tu')} atau ${it("Lei")} sesuai situasi dan pertahankan kata kerja dan kata ganti yang menyertainya (${it('ti')} dengan ${it('tu')}, ${it("La, Le")} dengan ${it("Lei")}). Berganti di tengah jawaban adalah kesalahan yang diperhatikan rubrik.</p>
      ${one("Scusi, signora, Lei sa dov’è la fermata dell’autobus? Grazie mille, è molto gentile.", "Dengarkan: Lei, kepada orang asing")}
`,
    cam: { target: [ST.vos, 0, 0.4], az: 0, el: 56, dist: 28 }, lit: 'you', look: {}, scene: 'vos',
    fig: "Empat bentuk, satu baris sekali waktu",
  },
  {
    kicker: '2.3 · the intended audience', title: "Untuk siapa?", sub: "sebuah artikel dan sebuah bagan",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="it">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="it">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): ${it("Sei appena arrivato a Napoli con l’Erasmus?")} It speaks to an exchange student, as ${it('tu')}, and gives practical advice. Clues to an audience: the form of address, what the text assumes you already know, and what it asks you to do.</p>
      <p>The chart adds what the article only says in words. Almost every student (${M.CHART.rows[0][1]}%) uses ${it("Lei")} with professors, and almost none (${M.CHART.rows[4][1]}%) with classmates, which is the article’s rule, measured. The middle rows are where the choice is a judgment.</p>`,
    cam: { target: [ST.article + 3.5, 2.2, 0], az: -6, el: 12, dist: 60 }, lit: 'article', look: {}, scene: 'article',
    fig: "Baris yang menyebut pembacanya",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "Dua sudut pandang", sub: "sebuah laporan audio",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: "Dengarkan laporannya", kind: 'report' })}
      <p>A radio report written for Atlas: should Italian say ${it('riunione')} or ${it('meeting')}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${it(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${it("Non sono affatto preoccupata")} and ${it("più vivo che mai")}; the writer says ${it("Io invece sono preoccupato")} and ${it("È solo pigrizia")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${it("l’importante è farsi capire da tutti")}).</p>
      <p>The debate is real in Italy: English words fill offices and advertising, and the Accademia della Crusca, the Florentine academy founded in the sixteenth century to watch over the language, regularly proposes Italian alternatives.</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${it("ottimista, preoccupato, critico, entusiasta, indifferente, nostalgico, ironico, obiettivo")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'views', look: {}, scene: 'report',
    fig: "Dua pandangan, satu ikatan",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "Nada dalam sebuah puisi", sub: "Leopardi, L’infinito",
    body: `
      <p class="lede">Literary Text adalah jenis tugas membaca: sebuah puisi, cerita, atau adegan. Soal nada menanyakan apa yang dirasakan sang suara, dan buktinya ada pada bentuk sebanyak pada kata-katanya.</p>
      ${verse(M.POEM.lines)}
      <p>Giacomo Leopardi (1798–1837) menulis lima belas baris ini pada 1819 di Recanati, kota kelahirannya di Marche; baris-baris itu termasuk yang paling banyak dipelajari di sekolah-sekolah Italia. Sang penyair duduk di bukit sepi (${it("ermo colle")}) di balik pagar tanaman yang menyembunyikan cakrawala (biru di figur). Karena tak bisa melihat, ia membayangkan: ruang tanpa akhir, keheningan di luar manusia, keabadian. Pikirannya tenggelam dalam keluasan itu, dan ${it("il naufragar m’è dolce in questo mare")}: karam terasa manis baginya di lautan ini (merah).</p>
      <p>Nadanya bergerak dari kasih sayang yang tenang (${it("Sempre caro mi fu")}) melewati saat ketakutan (${it("il cor non si spaura")}: hati nyaris takut) hingga kepasrahan yang manis. Bentuknya membantu: kalimat meluap melewati akhir baris (${it("interminati / Spazi")}), sehingga pembaca pun terus melewati setiap batas.</p>
      <p>Bentuk lama yang akan kamu temui dalam puisi: ${it('cor')} untuk ${it('cuore')}, ${it('pensier')} untuk ${it('pensiero')}, ${it('vo')} untuk ${it('vado')}. Kenali, jangan menuliskannya.</p>
`,
    cam: { target: [ST.poem, 3.8, 0], az: -6, el: 8, dist: 36 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "Pagar tanaman, dan laut di baliknya",
  },
  {
    kicker: '2.6 · passato prossimo and imperfetto', title: "Menceritakan sebuah kisah", sub: "latarnya dalam imperfetto, peristiwanya dalam passato prossimo",
    body: `
      <p class="lede">Sebuah cerita dalam bahasa Italia memakai dua kala lampau sekaligus. ${it('imperfetto')} melukiskan latar; ${it("passato prossimo")} menggerakkan alur.</p>
      ${passage(M.STORY.map(x => x.it))}
      ${one(M.STORY.map(x => x.it).join(' '), "Dengarkan ceritanya")}
      <p>Pada garis waktu figur, imperfetti adalah rentang (biru): ${M.STORY.filter(x => x.span).map(x => it(x.verb)).join(', ')} sedang berlangsung, tanpa awal atau akhir yang terlihat. Passati prossimi adalah tiang (merah): ${M.STORY.filter(x => x.at !== undefined).map(x => it(x.verb)).join(', ')} terjadi, satu demi satu, di dalam latar.</p>
      <ul>
        <li><b>Imperfetto</b>: latar belakang, deskripsi, waktu dan cuaca (${it("era, faceva freddo")}), apa yang sedang berlangsung (${it('riempiva')}), apa yang dulu biasa terjadi.</li>
        <li><b>Passato prossimo</b>: peristiwa yang selesai secara berurutan, terutama setelah ${it('all’improvviso')}.</li>
      </ul>
      <p>Catatan regional: dalam narasi tertulis, dan dalam percakapan sehari-hari di sebagian besar Selatan (Sisilia, Calabria), peristiwa yang sama diceritakan dalam ${it("passato remoto")}: ${it("suonò il campanello, mio zio aprì la porta")}. Kamu akan membacanya dalam teks sastra; dalam berbicara dan menulis sendiri, passato prossimo selalu tepat untuk peristiwa yang baru.</p>
`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: "Rentang dan tonggak",
  },
  {
    kicker: '2.7 · forming the past', title: "Membentuk kala lampau", sub: "festeggiare, dan pilihan antara avere atau essere",
    body: `
      <p class="lede">Papan ini mengonjugasikan satu kata kerja beraturan dalam kedua kala lampau, satu orang sekali waktu.</p>
      <table class="data"><tr><th></th><th lang="it">passato prossimo</th><th lang="it">imperfetto</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="it">${p}</td><td lang="it">${M.PERF[i]}</td><td lang="it">${M.IMPF[i]}</td></tr>`).join('')}</table>
      <p>Passato prossimo terdiri dari dua kata: kata kerja bantu kala kini dan partisip lampau (${it("-are → -ato, -ere → -uto, -ire → -ito")}). Kata kerja bantunya adalah bagian yang sulit:</p>
      <ul>
        <li>Kebanyakan kata kerja memakai ${it('avere')}: ${it("ho festeggiato, abbiamo mangiato")}.</li>
        <li>Kata kerja gerakan atau perubahan keadaan, dan kata kerja refleksif, memakai ${it('essere')}, dan partisipnya menyesuaikan dengan subjek seperti kata sifat: ${M.ESSERE.slice(0, 3).map(it).join('; ')}… ${it("Mia cugina è arrivata; i nonni sono partiti.")}</li>
        <li>Partisip tak beraturan yang umum: ${it("fatto, detto, preso, aperto, scritto, visto, venuto, stato")}.</li>
      </ul>
      <p>Kata yang menandai setiap kala:</p>
      <table class="data"><tr><td>passato prossimo</td><td lang="it">${M.CUES.perfect.join(', ')}</td></tr><tr><td>imperfetto</td><td lang="it">${M.CUES.imperfect.join(', ')}</td></tr></table>
      <p>Penanda membantu, tetapi maknalah yang menentukan: ${it("Ogni anno festeggiavamo la Befana dai nonni, ma quell’anno l’abbiamo festeggiata a Milano.")}</p>
`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'pastboard', look: {}, scene: 'past',
    fig: "Ho festeggiato, festeggiavo",
  },
  {
    kicker: '2.8 · idiomatic expressions', title: "Idiom", sub: "ungkapan yang maknanya lebih dari kata-katanya",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="it">${d.it.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>${it("In bocca al lupo")} comes with its own answer: you don’t say ${it('grazie')}, you say ${it('Crepi!')} (may the wolf die). Knowing the reply is the culturally relevant part.</p>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${it("Sono al verde")}: I am at the green?), look for the figurative one.</p>
      <p>Everyday words change with the region’s own language. One word, <i>boy</i>:</p>
      <table class="data">${M.BOY.map(([e, w]) => `<tr><td lang="it">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${it("Sono al verde")} is fine with friends and out of place in an argumentative essay, where ${it("senza dubbio")} or ${it("vale la pena sottolineare che")} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 44 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "Lima idiom, satu per satu",
  },
  {
    kicker: '2.9 · regional vocabulary', title: "Satu benda, tiga kata", sub: "Bahasa Italia di seluruh Italia dan Swiss",
    body: `
      <p class="lede">Bahasa Italia adalah satu bahasa dengan kosakata regional. Sumber ujian berasal dari seluruh dunia berbahasa Italia, jadi hal yang sama bisa memiliki nama berbeda dalam dua sumber dari satu set.</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="it">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>Garisnya tidak tegas (Roma mengatakan ${it('cocomero')} dan Milan ${it('anguria')}, dan keduanya dipahami di mana-mana), tetapi kata seorang penutur sering memberi tahu di mana ia dibesarkan.</p>
      <p>Bahasa Italia Swiss, di Ticino, memiliki kata sehari-hari sendiri, sering dibentuk oleh bahasa Jerman dan Prancis:</p>
      <table class="data"><tr><th>Ticino</th><th>Italia</th><th></th></tr>${M.SWISS.map(([a, b, c]) => `<tr><td lang="it">${a}</td><td lang="it">${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>Kata regional bukan kesalahan: CED meminta kamu memahami ‘berbagai penutur bahasa target’. Untuk tulisanmu sendiri, pakailah kata standar, dan saat kamu sama sekali tidak tahu sebuah kata, deskripsikan (sirkumlokusi, Bab 1).</p>
`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 28 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "Satu baris demi satu baris",
  },
  {
    kicker: '2.10 · written conventions', title: "Menulis dengan benar", sub: "aksen, apostrof, huruf kecil",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${it(M.MARKS.wrong.join(' '))} → ${it(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${it(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>Accents fall on the last syllable only</b>, and mostly grave: ${it("città, però, più, virtù")}. A few words ending in ${it('-ché')} take the acute: ${it("perché, poiché, benché")}; so do ${it('né')} and ${it('sé')}.</li>
        <li><b>Accents that tell words apart</b>: ${it('è/e')} (is/and), ${it('là/la')}, ${it('lì/li')}, ${it('sì/si')}, ${it('dà/da')}.</li>
        <li><b>Apostrophes</b>: ${it('un’amica')} but ${it("un amico")}; ${it('po’')} (a little) takes an apostrophe, not an accent; and ${it("qual è")} never has one.</li>
        <li><b>Small letters</b> for days, months, languages and nationalities: ${it("il lunedì, a giugno, l’italiano, gli svizzeri")}. Countries and cities stay capitalized.</li>
      </ul>
      <p>The essay rubric’s language row counts errors in ‘written language conventions’ against you when they get in the way; a final read for accents and apostrophes takes a minute.</p>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 38 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "Satu tanda demi satu tanda",
  },
  {
    kicker: '2.11 · organization', title: "Sebuah esai, tertata", sub: "paragraf dan kata-kata yang menghubungkannya",
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="it">${e.it}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="it">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${it('inoltre')} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: "Lima paragraf, dibagikan satu per satu",
  },
  {
    kicker: '2.12 · integrating sources', title: "Menganyam sumber", sub: "setiap sumber dikaitkan dengan satu klaim",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay asks you to use all three of its sources (${it("Fonte 1, 2, 3")}).</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td lang="it">${x.name} (${x.kind})</td><td lang="it">${x.claim}</td><td lang="it">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: the prompt itself says sources may be cited by title, author or number (${it("ad es. Fonte 1")}).</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${it("Questo dimostra che…")}, ${it('Quindi…')}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${it("Anche se la Fonte 2 afferma che…, …")}).</li>
      </ul>
      <p>The source-use row (2 points) needs all three sources used with ‘minor or no misinterpretation’; two sources earn 1.</p>`,
    cam: { target: [ST.sources + 2, 1.6, 0], az: -4, el: 14, dist: 50 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "Sumber yang dikaitkan dengan klaim",
  },
  {
    kicker: '2.13 · comparing celebrations', title: "Sebuah perbandingan budaya", sub: "adat dan perayaan",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&A asks for a comparison in at least one answer.</p>
      <p>The figure ties two celebrations together row by row:</p>
      <table class="data"><tr><th></th><th lang="it">${M.COMPARE.left}</th><th lang="it">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="it">${r.l}</td><td lang="it">${r.r}</td></tr>`).join('')}</table>
      <p>The Befana comes on the night before Epiphany, January 6: an old woman on a broomstick who fills the stockings of good children with sweets and leaves the naughty ones a lump of coal, today usually made of sugar. A proverb says the day closes the holidays: ${it("L’Epifania tutte le feste porta via")}.</p>
      <p>A comparison earns credit when it goes past the list to a perspective. Both traditions bring children gifts from a visitor who comes in the night; in Italy the season of celebration runs on to January 6. A comparison sentence: ${it("In Italia i bambini aspettano la Befana il 6 gennaio, mentre negli Stati Uniti aprono i regali il 25 dicembre; in tutti e due i paesi, però, la notte prima è la più attesa.")}</p>
      <p>Useful structures: ${it("mentre, invece, come, a differenza di, sia … sia, più … di")}.</p>`,
    cam: { target: [ST.compare, 2, 0], az: -4, el: 14, dist: 54 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "Dua perayaan, dikaitkan baris demi baris",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Italia dan negara-negara tetangganya dalam relief kertas. Bahasa Italia dituturkan di seluruh Italia dan di luar perbatasannya; bahasa lain berdiri di sampingnya.", facts: () => [["bahasa minoritas yang dilindungi di Italia", `${M.MINORITIES.length}`]] },
  general: { text: "Italia: bahasa Italia adalah bahasa nasional, di samping banyak bahasa daerah dan dialek.", facts: () => [["bahasa minoritas (UU 482/1999)", M.MINORITIES.join(', ')]] },
  partial: { text: "Bahasa Italia di luar Italia: bahasa nasional Swiss (Ticino dan lembah-lembah Graubünden), ko-resmi di Istria (Slovenia dan Kroasia).", facts: () => [['places', `${M.AREAS.ticino.name}; ${M.AREAS.istria.name}`]] },
  other: { text: "Dua wilayah Italia dengan bahasa resmi kedua: Jerman di Tirol Selatan, Prancis di Lembah Aosta.", facts: () => [[M.AREAS.bolzano.it, M.AREAS.bolzano.other], [M.AREAS.aosta.it, M.AREAS.aosta.other]] },
  pair: { text: "Seorang penutur dan seorang pendengar: jarak di antara mereka adalah register, yang ditentukan oleh siapa pendengarnya.", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  you: { text: "Bentuk “kamu” pada kala kini parlare, prendere, dan essere.", facts: s => { const k = M.turn(s, 'vos', M.YOU.length).k; return [[M.YOU[k], M.FORMS[k].join(', ')], ['used', M.WHERE[k]]]; } },
  article: { text: "Sebuah artikel yang ditulis untuk Atlas, untuk siswa pertukaran yang tiba di Napoli: baris pertamanya menyebut pembacanya.", facts: () => [['audience', "Mahasiswa Erasmus, disapa dengan tu"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "Dua sudut pandang dari sebuah laporan audio yang ditulis untuk Atlas, dan satu titik yang mereka sepakati (ikatan merah).", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["mereka sepakat", M.AGREE]] },
  poem: { text: `${M.POEM.who}, ${M.POEM.title}. Biru: bukit dan pagar tanaman yang menyembunyikan cakrawala; merah: pikiran yang tenggelam dalam yang tak terbatas.`, facts: () => [['tone', "tenang, lalu kagum, lalu pasrah dengan manis"], ['written', `${M.POEM.year}`]] },
  timeline: { text: "Satu malam pada garis waktu, malam sebelum Befana.", facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: "Latar, dalam imperfetto: apa yang sedang berlangsung, tanpa awal atau akhir yang terlihat.", facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.it]) },
  events: { text: "Peristiwa, dalam passato prossimo: selesai, berurutan.", facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.it]) },
  pastboard: { text: "Festeggiare dalam passato prossimo dan imperfetto.", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PERF[k]} · ${M.IMPF[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.it.join(' ')}: kata per kata, “${d.lit}”.`, facts: () => [['means', d.means]] }])),
  wordboard: { text: "Satu benda, tiga kata: Utara, Tengah, dan Selatan Italia.", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: "Sebuah pertanyaan yang diketik tergesa-gesa, diperbaiki satu konvensi demi satu konvensi.", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: "Paragraf-paragraf sebuah esai, masing-masing dibuka oleh kata penghubung.", facts: () => M.ESSAY.map(e => [e.part, e.it]) },
  srcs: { text: "Tiga sumber, masing-masing dikaitkan dengan klaim yang didukungnya, dan dikutip.", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `Sebuah perbandingan budaya: ${M.COMPARE.left} dan ${M.COMPARE.right}.`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
