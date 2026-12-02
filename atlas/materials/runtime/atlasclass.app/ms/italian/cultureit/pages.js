// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian is set inside lang="it" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Leopardi's (public domain; source in model.js); every other Italian
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ms/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const one = (t, label = "Dengar", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="it">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.title} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Bahasa dan budaya", sub: "bagaimana bahasa membawa orang yang menuturkannya",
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
    fig: "Di mana bahasa Itali dituturkan",
  },
  {
    kicker: '2.1 · tu and Lei', title: "Ragam bahasa sebagai jarak", sub: "soalan yang sama kepada tiga pendengar",
    body: `
      <p class="lede">Daftar bahasa ialah tahap keformalan anda dengan seseorang, dan dalam bahasa Itali ia terbina dalam kata kerja. Rajah melukisnya sebagai jarak.</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="it">${x.form}</td><td lang="it">${x.it}</td></tr>`).join('')}</table>
      <p>Soalan sama, tiga jarak. Kepada kawan jaraknya kecil: ${it('tu')}, ${it('vieni')}. Kepada jiran yang lebih tua ia melebar: ${it("Lei")}, yang memakai kata kerja orang ketiga (${it('viene')}), bentuk yang sama seperti untuk <i>dia</i> (perempuan). Untuk pengetua ia melebar lagi, dengan gelaran (${it('professoressa')}) di atas ${it("Lei")}.</p>
      <p>Apabila menulis kepada seseorang secara rasmi, gunakan huruf besar untuk ${it("Lei")} dan kata gantinya (${it("La ringrazio")}, ${it("Le scrivo")}): ia menandakan rasa hormat pada halaman.</p>
      <p>Daftar bahasa juga ialah bukti semasa anda membaca. Teks yang bercakap kepada pembacanya sebagai ${it('tu')} (${it("Sei appena arrivato…?")}) ditujukan kepada orang muda atau rakan sebaya; yang menggunakan ${it("Lei")} (${it("Gentile cliente, La informiamo che…")}) ialah teks rasmi, selalunya perniagaan atau institusi. Soalan tentang khalayak yang dimaksudkan (${it("A chi si rivolge il testo?")}) sering dijawab melalui bentuk <i>anda</i>.</p>
      <p>Beralih daripada ${it("Lei")} kepada ${it('tu')} ialah peristiwa kecil tersendiri: ${it("Diamoci del tu!")} (mari kita guna tu), biasanya ditawarkan oleh orang yang lebih tua atau lebih kanan.</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "Jurangnya ialah ragam bahasa",
  },
  {
    kicker: '2.2 · tu Lei voi and Loro', title: "Empat cara untuk mengatakan anda", sub: "seorang atau ramai, mesra atau rasmi",
    body: `
      <p class="lede">Bahasa Itali mempunyai empat bentuk <i>anda</i>, dan anda perlu mengenali kesemuanya; dua daripadanya melakukan hampir semua kerja.</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="it">${v}</th>`).join('')}<th>digunakan</th></tr>${M.YOU.map((y, r) => `<tr><td lang="it">${y}</td>${M.FORMS[r].map(f => `<td lang="it">${f}</td>`).join('')}<td>${M.WHERE[r]}</td></tr>`).join('')}</table>
      <ul>
        <li>${it("Lei")} dan ${it("Loro")} memakai bentuk orang ketiga, kerana asalnya gelaran hormat (<i>tuan yang mulia</i>), yang secara tatabahasa bersifat feminin.</li>
        <li>Untuk kumpulan, ${it('voi')} ialah bentuk lazim hari ini walaupun di kedai atau pejabat: ${it("Signori, cosa prendete?")} ${it("Loro")} masih bertahan dalam perkhidmatan yang sangat rasmi: ${it("I signori desiderano?")}</li>
        <li>Di sesetengah bahagian Selatan, penutur yang lebih tua masih menggunakan ${it('voi')} untuk menegur seseorang dengan hormat, bentuk yang digantikan oleh bahasa Itali piawai dengan ${it("Lei")}. Anda mungkin mendengarnya dalam filem yang berlatarkan Naples.</li>
      </ul>
      <p>Untuk pertuturan dan penulisan anda sendiri, pilih ${it('tu')} atau ${it("Lei")} mengikut keadaan dan kekalkan kata kerja dan kata ganti yang sepadan (${it('ti')} dengan ${it('tu')}, ${it("La, Le")} dengan ${it("Lei")}). Bertukar di pertengahan jawapan ialah kesilapan yang diperhatikan oleh rubrik.</p>
      ${one("Scusi, signora, Lei sa dov’è la fermata dell’autobus? Grazie mille, è molto gentile.", "Dengar: Lei, kepada orang yang tidak dikenali")}`,
    cam: { target: [ST.vos, 0, 0.4], az: 0, el: 56, dist: 28 }, lit: 'you', look: {}, scene: 'vos',
    fig: "Empat bentuk, satu baris pada satu masa",
  },
  {
    kicker: '2.3 · the intended audience', title: "Untuk siapa?", sub: "sebuah artikel dan sebuah carta",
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
    fig: "Baris yang menamakan pembacanya",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "Dua sudut pandangan", sub: "sebuah laporan audio",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: "Dengar laporan itu", kind: 'report' })}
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
      <p class="lede">Teks Sastera ialah jenis tugasan membaca: sebuah puisi, cerita, atau adegan. Soalan nada bertanya apa yang dirasai oleh suara itu, dan buktinya terdapat dalam bentuk sama seperti dalam perkataan.</p>
      ${verse(M.POEM.lines)}
      <p>Giacomo Leopardi (1798–1837) menulis lima belas baris ini pada 1819 di Recanati, bandar kelahirannya di Marche; ia antara baris yang paling banyak dikaji di sekolah Itali. Penyair itu duduk di atas bukit yang sunyi (${it("ermo colle")}) di sebalik pagar yang menyembunyikan ufuk (biru dalam rajah). Kerana tidak dapat melihat, dia membayangkan: ruang tanpa had, kesunyian luar biasa, keabadian. Fikiran itu lemas dalam keluasan tersebut, dan ${it("il naufragar m’è dolce in questo mare")}: karam terasa manis baginya di lautan ini (merah).</p>
      <p>Nadanya bergerak daripada kasih sayang yang tenang (${it("Sempre caro mi fu")}) melalui detik ketakutan (${it("il cor non si spaura")}: hati hampir ketakutan) kepada penyerahan yang manis. Bentuknya membantu: ayat melimpah melepasi hujung baris (${it("interminati / Spazi")}), jadi pembaca juga terus melangkaui setiap had.</p>
      <p>Bentuk lama yang akan anda temui dalam puisi: ${it('cor')} untuk ${it('cuore')}, ${it('pensier')} untuk ${it('pensiero')}, ${it('vo')} untuk ${it('vado')}. Kenali, jangan tulis.</p>`,
    cam: { target: [ST.poem, 3.8, 0], az: -6, el: 8, dist: 36 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "Pagar, dan laut di sebaliknya",
  },
  {
    kicker: '2.6 · passato prossimo and imperfetto', title: "Menceritakan sebuah kisah", sub: "latar dalam imperfetto, peristiwa dalam passato prossimo",
    body: `
      <p class="lede">Sebuah cerita dalam bahasa Itali menggunakan dua kala lampau serentak. ${it('imperfetto')} melukis latar; ${it("passato prossimo")} menggerakkan plot.</p>
      ${passage(M.STORY.map(x => x.it))}
      ${one(M.STORY.map(x => x.it).join(' '), "Dengar cerita itu")}
      <p>Pada garis masa rajah, imperfetti ialah rentang (biru): ${M.STORY.filter(x => x.span).map(x => it(x.verb)).join(', ')} sedang berlaku, tanpa permulaan atau pengakhiran kelihatan. Passati prossimi ialah tiang (merah): ${M.STORY.filter(x => x.at !== undefined).map(x => it(x.verb)).join(', ')} berlaku, satu demi satu, di dalam latar itu.</p>
      <ul>
        <li><b>Imperfetto</b>: latar belakang, huraian, masa dan cuaca (${it("era, faceva freddo")}), apa yang sedang berlangsung (${it('riempiva')}), apa yang dahulu biasa berlaku.</li>
        <li><b>Passato prossimo</b>: peristiwa yang selesai secara berurutan, terutamanya selepas ${it('all’improvviso')}.</li>
      </ul>
      <p>Satu catatan wilayah: dalam naratif bertulis, dan dalam pertuturan harian di sebahagian besar Selatan (Sicily, Calabria), peristiwa yang sama diceritakan dalam ${it("passato remoto")}: ${it("suonò il campanello, mio zio aprì la porta")}. Anda akan membacanya dalam teks sastera; dalam pertuturan dan penulisan anda sendiri, passato prossimo sentiasa betul untuk peristiwa terkini.</p>`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: "Rentang dan tiang",
  },
  {
    kicker: '2.7 · forming the past', title: "Membentuk kala lampau", sub: "festeggiare, dan pilihan antara avere atau essere",
    body: `
      <p class="lede">Papan itu mengkonjugasi satu kata kerja sekata dalam kedua-dua kala lampau, satu orang pada satu masa.</p>
      <table class="data"><tr><th></th><th lang="it">passato prossimo</th><th lang="it">imperfetto</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="it">${p}</td><td lang="it">${M.PERF[i]}</td><td lang="it">${M.IMPF[i]}</td></tr>`).join('')}</table>
      <p>Passato prossimo terdiri daripada dua perkataan: kata kerja bantu kala kini dan participle lampau (${it("-are → -ato, -ere → -uto, -ire → -ito")}). Kata kerja bantu ialah bahagian yang sukar:</p>
      <ul>
        <li>Kebanyakan kata kerja memakai ${it('avere')}: ${it("ho festeggiato, abbiamo mangiato")}.</li>
        <li>Kata kerja pergerakan atau perubahan keadaan, dan kata kerja refleksif, memakai ${it('essere')}, dan kemudian participle sepadan dengan subjek seperti kata sifat: ${M.ESSERE.slice(0, 3).map(it).join('; ')}… ${it("Mia cugina è arrivata; i nonni sono partiti.")}</li>
        <li>Participle tak sekata yang lazim: ${it("fatto, detto, preso, aperto, scritto, visto, venuto, stato")}.</li>
      </ul>
      <p>Perkataan yang menandakan setiap kala:</p>
      <table class="data"><tr><td>passato prossimo</td><td lang="it">${M.CUES.perfect.join(', ')}</td></tr><tr><td>imperfetto</td><td lang="it">${M.CUES.imperfect.join(', ')}</td></tr></table>
      <p>Penanda membantu, tetapi maknalah yang menentukan: ${it("Ogni anno festeggiavamo la Befana dai nonni, ma quell’anno l’abbiamo festeggiata a Milano.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'pastboard', look: {}, scene: 'past',
    fig: "Ho festeggiato, festeggiavo",
  },
  {
    kicker: '2.8 · idiomatic expressions', title: "Simpulan bahasa", sub: "ungkapan yang bermakna lebih daripada perkataannya",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="it">${d.it.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>${it("In bocca al lupo")} comes with its own answer: you don’t say ${it('grazie')}, you say ${it('Crepi!')} (may the wolf die). Knowing the reply is the culturally relevant part.</p>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${it("Sono al verde")}: I am at the green?), look for the figurative one.</p>
      <p>Everyday words change with the region’s own language. One word, <i>boy</i>:</p>
      <table class="data">${M.BOY.map(([e, w]) => `<tr><td lang="it">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${it("Sono al verde")} is fine with friends and out of place in an argumentative essay, where ${it("senza dubbio")} or ${it("vale la pena sottolineare che")} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 44 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "Lima simpulan bahasa, satu demi satu",
  },
  {
    kicker: '2.9 · regional vocabulary', title: "Satu benda, tiga perkataan", sub: "Bahasa Itali di seluruh Itali dan Switzerland",
    body: `
      <p class="lede">Bahasa Itali ialah satu bahasa dengan kosa kata wilayah. Sumber peperiksaan datang dari seluruh dunia berbahasa Itali, jadi perkara yang sama mungkin mempunyai nama berbeza dalam dua sumber daripada satu set.</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="it">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>Garisannya tidak tajam (Rome mengatakan ${it('cocomero')} dan Milan ${it('anguria')}, dan kedua-duanya difahami di mana-mana), tetapi perkataan seseorang penutur sering memberitahu anda di mana dia membesar.</p>
      <p>Bahasa Itali Switzerland, di Ticino, mempunyai perkataan hariannya sendiri, sering dibentuk oleh bahasa Jerman dan Perancis:</p>
      <table class="data"><tr><th>Ticino</th><th>Itali</th><th></th></tr>${M.SWISS.map(([a, b, c]) => `<tr><td lang="it">${a}</td><td lang="it">${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>Perkataan wilayah bukan kesilapan: CED meminta anda memahami ‘pelbagai penutur bahasa sasaran’. Untuk penulisan anda sendiri, gunakan perkataan piawai, dan apabila anda tidak tahu sesuatu perkataan langsung, huraikannya (perifrasis, Bab 1).</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 28 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "Satu baris demi satu baris",
  },
  {
    kicker: '2.10 · written conventions', title: "Menulis dengan betul", sub: "loghat, apostrof, huruf kecil",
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
    kicker: '2.11 · organization', title: "Sebuah esei yang tersusun", sub: "perenggan dan perkataan yang menghubungkannya",
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="it">${e.it}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="it">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${it('inoltre')} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: "Lima perenggan, diagihkan",
  },
  {
    kicker: '2.12 · integrating sources', title: "Menganyam sumber", sub: "setiap sumber dikaitkan dengan satu tuntutan",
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
    fig: "Sumber dikaitkan dengan tuntutan",
  },
  {
    kicker: '2.13 · comparing celebrations', title: "Perbandingan budaya", sub: "adat dan perayaan",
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
  land: { text: "Itali dan jiran-jirannya dalam relief kertas. Bahasa Itali dituturkan di seluruh Itali dan melangkaui sempadannya; bahasa lain berdiri di sebelahnya.", facts: () => [["bahasa minoriti yang dilindungi di Itali", `${M.MINORITIES.length}`]] },
  general: { text: "Itali: bahasa Itali ialah bahasa kebangsaan, di sebelah banyak bahasa wilayah dan dialek.", facts: () => [["bahasa minoriti (Undang-undang 482/1999)", M.MINORITIES.join(', ')]] },
  partial: { text: "Bahasa Itali di luar Itali: bahasa kebangsaan Switzerland (Ticino dan lembah-lembah Graubünden), turut rasmi di Istria (Slovenia dan Croatia).", facts: () => [['places', `${M.AREAS.ticino.name}; ${M.AREAS.istria.name}`]] },
  other: { text: "Dua wilayah Itali dengan bahasa rasmi kedua: bahasa Jerman di South Tyrol, bahasa Perancis di Lembah Aosta.", facts: () => [[M.AREAS.bolzano.it, M.AREAS.bolzano.other], [M.AREAS.aosta.it, M.AREAS.aosta.other]] },
  pair: { text: "Seorang penutur dan seorang pendengar: jarak antara mereka ialah laras bahasa, ditentukan oleh siapa pendengarnya.", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  you: { text: "Bentuk “anda” dalam kala kini parlare, prendere dan essere.", facts: s => { const k = M.turn(s, 'vos', M.YOU.length).k; return [[M.YOU[k], M.FORMS[k].join(', ')], ['used', M.WHERE[k]]]; } },
  article: { text: "Sebuah artikel yang ditulis untuk Atlas, untuk pelajar pertukaran yang tiba di Naples: baris pertamanya menamakan pembacanya.", facts: () => [['audience', "Pelajar Erasmus, disapa sebagai tu"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "Dua pandangan daripada laporan audio yang ditulis untuk Atlas, dan satu pandangan yang mereka kongsi (ikatan merah).", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["mereka bersetuju", M.AGREE]] },
  poem: { text: `${M.POEM.who}, ${M.POEM.title}. Biru: bukit dan pagar yang menyembunyikan ufuk; merah: fikiran yang lemas dalam yang tak terhingga.`, facts: () => [['tone', "tenang, kemudian kagum, kemudian menyerah dengan manis"], ['written', `${M.POEM.year}`]] },
  timeline: { text: "Satu petang pada garis masa, malam sebelum Befana.", facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: "Latar, dalam imperfetto: apa yang sedang berlaku, tanpa permulaan atau pengakhiran kelihatan.", facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.it]) },
  events: { text: "Peristiwa, dalam passato prossimo: selesai, mengikut urutan.", facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.it]) },
  pastboard: { text: "Festeggiare dalam passato prossimo dan imperfetto.", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PERF[k]} · ${M.IMPF[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.it.join(' ')}: perkataan demi perkataan, “${d.lit}”.`, facts: () => [['means', d.means]] }])),
  wordboard: { text: "Satu perkara, tiga perkataan: Utara, Tengah dan Selatan Itali.", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: "Soalan yang ditaip tergesa-gesa, dibetulkan satu konvensyen demi satu konvensyen.", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: "Perenggan sebuah esei, setiap satu dibuka oleh sebuah penghubung.", facts: () => M.ESSAY.map(e => [e.part, e.it]) },
  srcs: { text: "Tiga sumber, setiap satu dikaitkan dengan tuntutan yang disokongnya, dan dipetik.", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `Perbandingan budaya: ${M.COMPARE.left} dan ${M.COMPARE.right}.`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
