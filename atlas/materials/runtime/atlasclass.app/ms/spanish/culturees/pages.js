// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish is set inside lang="es" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Bécquer's (public domain; source in model.js); every other Spanish
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ms/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const one = (t, label = "Dengar", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="es">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.title} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Bahasa dan budaya", sub: "bagaimana bahasa membawa orang yang menuturkannya",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${es("¿Cómo se influyen la lengua y la cultura entre sí?")}</p>
      <p>Start with one word: <i>you</i>. Spanish has several, and which one a speaker uses says where they are from and how close they feel to you. The figure maps two of them:</p>
      <ul>
        <li><b>${es("Vos")}</b> (red) is the everyday informal <i>you</i> in Argentina, Uruguay, Paraguay and most of Central America, and is heard beside ${es('tú')} in parts of Colombia, Chile, Bolivia, Ecuador and Venezuela (the small red tiles: by region or by register, not everywhere), and in pockets elsewhere, such as Chiapas in Mexico.</li>
        <li><b>${es("Vosotros")}</b> (blue) is the informal plural <i>you</i> of Spain. In the Americas, ${es('ustedes')} serves for every group, friends or strangers.</li>
      </ul>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic, culturally relevant expressions, write Spanish’s conventions correctly, organize, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'general', look: {}, scene: 'map',
    fig: "Di mana vos dan vosotros digunakan",
  },
  {
    kicker: '2.1 · tú and usted', title: "Ragam bahasa sebagai jarak", sub: "soalan yang sama kepada tiga pendengar",
    body: `
      <p class="lede">Daftar bahasa ialah tahap formal anda terhadap seseorang, dan dalam bahasa Sepanyol ia terbina dalam kata kerja. Rajah melukisnya sebagai jarak.</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="es">${x.form}</td><td lang="es">${x.es}</td></tr>`).join('')}</table>
      <p>Soalan yang sama, tiga jarak. Kepada kawan, jaraknya kecil: ${es('tú')}, ${es('vienes')}. Kepada jiran yang lebih tua, jaraknya melebar: ${es('usted')}, yang menggunakan kata kerja orang ketiga (${es('viene')}). Kepada pengetua, jaraknya melebar lagi, dengan gelaran (${es("señora directora")}) di atas ${es('usted')}.</p>
      <p>Daftar bahasa juga ialah bukti semasa anda membaca. Teks yang menyapa pembacanya dengan ${es('tú')} (${es("¿Vienes a estudiar…?")}) ditujukan kepada orang muda atau rakan sebaya; teks yang menggunakan ${es('usted')} (${es("Estimado cliente, le informamos…")}) bersifat formal, selalunya perniagaan atau institusi. Soalan tentang khalayak yang dituju (${es("¿A quién va dirigido el texto?")}) selalunya dijawab melalui bentuk <i>you</i>.</p>
      <p>Dan ia berbeza mengikut tempat. Di beberapa bahagian Colombia dan Costa Rica, banyak keluarga menggunakan ${es('usted')} sesama mereka, sebagai tanda kasih sayang dan bukan jarak. Peraturannya bukan “usted itu dingin”; tetapi “dengar dahulu, kemudian sesuaikan.”</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "Jurangnya ialah ragam bahasa",
  },
  {
    kicker: '2.2 · vos and vosotros', title: "Lima cara menyebut you", sub: "tú, vos, usted, vosotros, ustedes",
    body: `
      <p class="lede">Anda akan mendengar kelimanya dalam peperiksaan, yang sumbernya datang dari seluruh dunia berbahasa Sepanyol. Anda perlu mengenali kesemuanya, dan menggunakan satu sistem secara konsisten sendiri.</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="es">${v}</th>`).join('')}<th>digunakan</th></tr>${M.YOU.map((y, r) => `<tr><td lang="es">${y}</td>${M.FORMS[r].map(f => `<td lang="es">${f}</td>`).join('')}<td>${M.WHERE[r]}</td></tr>`).join('')}</table>
      <ul>
        <li>Bentuk ${es('vos')} kala kini ditekankan pada hujung kata: ${es('hablás')}, ${es('comés')}, ${es('vivís')}; dan ${es("vos sos")} untuk <i>you are</i>.</li>
        <li>${es("Usted")} dan ${es('ustedes')} menggunakan bentuk orang ketiga, kerana dari segi sejarah keduanya ialah gelaran: ${es("vuestra merced")}, <i>your grace</i>.</li>
        <li>Baris ${es('vosotros')} (biru dalam rajah) hanya untuk Sepanyol: ${es("¿Vosotros sois de Madrid?")}</li>
      </ul>
      <p>Untuk pertuturan dan penulisan anda sendiri, mana-mana ragam bahasa adalah betul; mencampurkannya dalam satu ayat tidak betul. Pilih ${es('tú')} (atau ${es('vos')}) untuk kawan dan ${es('usted')} untuk yang formal, dan kekalkan kata kerja dan kata ganti nama yang sepadan dengan pilihan anda (${es('te')} dengan ${es('tú')}, ${es('le/lo/la')} dengan ${es('usted')}).</p>
      ${one("¿Vos sos de Buenos Aires? ¡Qué bueno! ¿Y qué querés hacer este fin de semana?", "Dengar: vos, dari Argentina", 'es-AR')}`,
    cam: { target: [ST.vos, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'you', look: {}, scene: 'vos',
    fig: "Lima bentuk, satu baris pada satu masa",
  },
  {
    kicker: '2.3 · the intended audience', title: "Untuk siapa?", sub: "sebuah artikel dan sebuah carta",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="es">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="es">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): ${es("¿Vienes a estudiar a Medellín?")} It speaks to a student arriving from elsewhere, as ${es('tú')}, and gives advice (${es("Nuestro consejo…")}). Clues to an audience: the form of address, what the text assumes you already know, and what it asks you to do.</p>
      <p>The chart adds what the article only says in words. Almost everyone (${M.CHART.rows[0][1]}%) uses ${es('usted')} with strangers, but ${M.CHART.rows[3][1]}% also use it with their parents: the article’s ${es('usted')} of affection, measured.</p>`,
    cam: { target: [ST.article + 3.5, 2.2, 0], az: -6, el: 12, dist: 60 }, lit: 'article', look: {}, scene: 'article',
    fig: "Baris yang menamakan pembacanya",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "Dua sudut pandangan", sub: "sebuah laporan audio",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: "Dengar laporan itu", kind: 'report' })}
      <p>A radio report written for Atlas, voiced from Spain: should Spanish say ${es("correo electrónico")} or ${es('email')}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${es(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${es("No me preocupa nada")} and ${es("más vivo que nunca")}; the writer says ${es("A mí sí me preocupa")} and ${es("Es pura pereza")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${es("lo importante es que todos nos entiendan")}).</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${es("optimista, preocupado, crítico, entusiasta, indiferente, nostálgico, irónico, objetivo")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'views', look: {}, scene: 'report',
    fig: "Dua pandangan, satu ikatan",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "Nada dalam sebuah puisi", sub: "Bécquer, Rima LIII",
    body: `
      <p class="lede">Teks Sastera ialah jenis tugasan membaca: sebuah puisi, cerita, atau babak. Soalan nada bertanya apa yang dirasai oleh suara itu, dan buktinya terdapat dalam bentuk sama seperti dalam kata-katanya.</p>
      ${verse(M.POEM.lines)}
      <p>Gustavo Adolfo Bécquer (1836–1870) menulis puisi cinta yang paling banyak dipetik dalam bahasa Sepanyol; Rimas diterbitkan setahun selepas kematiannya. Baris demi baris: burung layang-layang yang gelap akan kembali menggantung sarang mereka di balkoni anda (biru dalam rajah), tetapi yang berhenti menatap kecantikan anda dan kebahagiaan saya, yang mempelajari nama kita, ${es("ésas… ¡no volverán!")} (merah).</p>
      <p>Nadanya penuh nostalgia dan pasrah, dan strukturnya yang membentuknya. Setiap rangkap menjanjikan kepulangan (${es('volverán')}) dan rangkap seterusnya menariknya balik (${es("no volverán")}). Elipsis (${es('Ésas…')}) ialah jeda sebelum pukulan. Perhatikan ejaan lama: edisi Bécquer menulis preposisi ${es('a')} dengan aksen, ${es('á')}; kini tanpa aksen.</p>`,
    cam: { target: [ST.poem, 3.2, 0], az: -6, el: 8, dist: 32 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "Apa yang kembali, dan apa yang tidak akan kembali",
  },
  {
    kicker: '2.6 · preterite and imperfect', title: "Menceritakan sebuah kisah", sub: "latar dalam imperfek, peristiwa dalam preterit",
    body: `
      <p class="lede">Setiap cerita dalam bahasa Sepanyol menggunakan dua kala lampau serentak. Imperfek melukis latar; preterit menggerakkan plot.</p>
      ${passage(M.STORY.map(x => x.es))}
      ${one(M.STORY.map(x => x.es).join(' '), "Dengar cerita itu")}
      <p>Pada garis masa rajah, imperfek ialah rentang (biru): ${M.STORY.filter(x => x.span).map(x => es(x.verb)).join(', ')} sedang berlangsung, tanpa permulaan atau pengakhiran kelihatan. Preterit ialah tiang (merah): ${M.STORY.filter(x => x.at !== undefined).map(x => es(x.verb)).join(', ')} berlaku, satu demi satu, di dalam latar itu.</p>
      <ul>
        <li><b>Imperfek</b>: latar, perihalan, masa dan cuaca (${es("era, hacía frío")}), apa yang sedang berlangsung (${es('preparaba')}), apa yang dahulu biasa berlaku.</li>
        <li><b>Preterit</b>: peristiwa yang selesai secara berurutan, terutamanya selepas ${es("de repente")}.</li>
      </ul>
      <p>Baris terakhir mempunyai kedua-duanya: ${es("entró mi prima, que llegaba de Madrid")}. Dia masuk (satu peristiwa); dia dalam perjalanan dari Madrid (latar kepada peristiwa itu). Semasa membaca, pertukaran itu memberitahu anda bila tindakan bermula; semasa menulis, melakukannya dengan betul menunjukkan kepelbagaian struktur yang diberi ganjaran oleh baris kawalan bahasa.</p>`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: "Rentang dan tiang",
  },
  {
    kicker: '2.7 · the two past tenses', title: "Membentuk kala lampau", sub: "celebrar, dalam preterit dan imperfek",
    body: `
      <p class="lede">Papan itu mengkonjugasi satu kata kerja sekata dalam kedua-dua kala lampau, seorang demi seorang.</p>
      <table class="data"><tr><th></th><th lang="es">pretérito</th><th lang="es">imperfecto</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="es">${p}</td><td lang="es">${M.PRET[i]}</td><td lang="es">${M.IMPF[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>Preterit mempunyai aksen bertulis pada ${es('yo')} dan ${es('él')}: ${es("celebré, celebró")}. Tanpanya, ${es('celebro')} ialah kala kini.</li>
        <li>Preterit ${es('nosotros')} sama dengan kala kini (${es('celebramos')}); konteks yang menentukan.</li>
        <li>Untuk kata kerja ${es('-er')} dan ${es('-ir')}, imperfek berakhir dengan ${es('-ía')}: ${es("comía, vivíamos")}. Hanya tiga kata kerja yang tak sekata dalam imperfek: ${es("ser (era), ir (iba), ver (veía)")}.</li>
      </ul>
      <p>Perkataan yang menandakan setiap kala:</p>
      <table class="data"><tr><td>preterit</td><td lang="es">${M.CUES.preterite.join(', ')}</td></tr><tr><td>imperfek</td><td lang="es">${M.CUES.imperfect.join(', ')}</td></tr></table>
      <p>Penanda membantu, tetapi makna yang menentukan: ${es("Cada año celebrábamos la Nochebuena en casa de los abuelos, pero ese año la celebramos en Madrid.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'pastboard', look: {}, scene: 'past',
    fig: "Celebré, celebraba",
  },
  {
    kicker: '2.8 · idiomatic expressions', title: "Simpulan bahasa", sub: "ungkapan yang bermakna lebih daripada perkataannya",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="es">${d.es.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${es("Me tomó el pelo")}: he took my hair?), look for the figurative one.</p>
      <p>Some expressions change with the country. One exclamation, <i>how cool!</i>, five ways:</p>
      <table class="data">${M.COOL.map(([e, w]) => `<tr><td lang="es">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${es("¡Qué guay!")} is fine in a conversation and out of place in an argumentative essay, where ${es("sin lugar a dudas")} or ${es("cabe destacar que")} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "Lima simpulan bahasa, satu demi satu",
  },
  {
    kicker: '2.9 · regional vocabulary', title: "Satu benda, tiga perkataan", sub: "Bahasa Sepanyol di dunia",
    body: `
      <p class="lede">Bahasa Sepanyol ialah satu bahasa dengan kosa kata wilayah. Sumber peperiksaan datang dari banyak negara, jadi benda yang sama mungkin mempunyai nama berbeza dalam dua sumber dalam satu set.</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="es">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>Dua peringatan. Sesuatu perkataan boleh bermakna berbeza di tempat berbeza: ${es('camión')} ialah lori di mana-mana, dan di Mexico juga bas bandar. Dan perkataan wilayah bukan kesilapan: CED meminta anda memahami ‘pelbagai penutur bahasa sasaran’, bukan satu standard.</p>
      <p>Untuk penulisan anda sendiri, pilih satu ragam bahasa dan kekalkan, dan apabila anda tidak tahu sesuatu perkataan wilayah, terangkannya (perifrasis, Bab 1).</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "Satu baris demi satu baris",
  },
  {
    kicker: '2.10 · written conventions', title: "Menulis dengan betul", sub: "tanda soal, aksen, huruf kecil",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${es(M.MARKS.wrong.join(' '))} → ${es(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${es(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>¿ and ¡</b> open every question and exclamation, where it begins, even mid-sentence: ${es("Si llueve, ¿vamos al cine?")}</li>
        <li><b>Question words take an accent</b> when they ask, directly or indirectly: ${es('¿Qué?')}, ${es("No sé dónde está")}; not when they don’t: ${es("El libro que leí")}.</li>
        <li><b>Small letters</b> for days, months, languages and nationalities: ${es("el lunes, en mayo, el español, los mexicanos")}. Countries and cities stay capitalized: ${es("México")}.</li>
        <li><b>Accents that tell words apart</b>: ${es("tú/tu, él/el, sí/si, más/mas")}.</li>
      </ul>
      <p>The essay rubric’s language row counts errors in ‘written language conventions’ against you when they get in the way; a final read for ¿, ¡ and accents takes a minute.</p>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "Satu tanda demi satu tanda",
  },
  {
    kicker: '2.11 · organization', title: "Sebuah esei yang tersusun", sub: "perenggan dan perkataan yang menghubungkannya",
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="es">${e.es}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="es">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${es('además')} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: "Lima perenggan, diagihkan",
  },
  {
    kicker: '2.12 · integrating sources', title: "Menganyam sumber", sub: "setiap sumber dikaitkan dengan satu tuntutan",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay requires all three of its sources for full marks in source use.</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td>${x.name} (${x.kind})</td><td lang="es">${x.claim}</td><td lang="es">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: by number, title or author, as the prompt allows.</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${es("Esto demuestra que…")}, ${es("Por lo tanto,…")}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${es("Aunque la Fuente 2 afirma que…, …")}).</li>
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
      <table class="data"><tr><th></th><th lang="es">${M.COMPARE.left}</th><th lang="es">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="es">${r.l}</td><td lang="es">${r.r}</td></tr>`).join('')}</table>
      <p>A comparison earns credit when it goes past the list to a perspective. Both traditions give children gifts from visitors who come in the night; in Spain the gifts arrive on Epiphany, so the season of celebration runs on to January 6. A comparison sentence: ${es("En España, los niños reciben los regalos el 6 de enero, mientras que en Estados Unidos los abren el 25 de diciembre; en los dos países, sin embargo, la noche anterior es la más esperada.")}</p>
      <p>Useful structures: ${es("mientras que, en cambio, al igual que, a diferencia de, tanto … como, más … que")}.</p>`,
    cam: { target: [ST.compare, 2, 0], az: -4, el: 14, dist: 54 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "Dua perayaan, dikaitkan baris demi baris",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Dunia Atlantik. Bahasa Sepanyol menyebut “you” secara berbeza di setiap sisinya, dan dalam setiap negara.", facts: () => [["bentuk “you”", `${M.YOU.length}`]] },
  general: { text: "Voseo bersifat umum: vos ialah “you” tidak formal harian, dalam pertuturan dan sering dalam penulisan.", facts: () => [['countries', M.VOSEO.general.join(', ')]] },
  partial: { text: "Voseo hanya di sesetengah wilayah atau daftar bahasa, di sebelah tú (dilukis sebagai jubin lebih kecil: bukan seluruh negara).", facts: () => [['countries', M.VOSEO.partial.join(', ')]] },
  spain: { text: "Vosotros: “you” jamak tidak formal di Sepanyol. Amerika Latin menggunakan ustedes untuk setiap kumpulan.", facts: () => [['example', "¿Vosotros sois de Madrid?"]] },
  pair: { text: "Seorang penutur dan seorang pendengar: jarak antara mereka ialah laras bahasa, ditentukan oleh siapa pendengarnya.", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  you: { text: "Lima bentuk “you” dalam kala kini hablar, comer dan ser.", facts: s => { const k = M.turn(s, 'vos', M.YOU.length).k; return [[M.YOU[k], M.FORMS[k].join(', ')], ['used', M.WHERE[k]]]; } },
  article: { text: "Artikel yang ditulis untuk Atlas, untuk pelajar yang tiba di Medellín: baris pertamanya menamakan pembacanya.", facts: () => [['audience', "pelajar yang datang untuk belajar, disapa sebagai tú"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "Dua pandangan daripada laporan audio yang ditulis untuk Atlas, dan satu pandangan yang mereka kongsi (ikatan merah).", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["mereka bersetuju", M.AGREE]] },
  poem: { text: `${M.POEM.who}, ${M.POEM.title}: dua rangkap pertama. Biru: apa yang akan kembali; merah: apa yang tidak akan kembali.`, facts: () => [['tone', "penuh nostalgia, pasrah"], ['published', `${M.POEM.year}`]] },
  timeline: { text: "Satu petang pada garis masa, dari saat pertama Nochebuena hingga yang terakhir.", facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: "Latar, dalam imperfek: apa yang sedang berlangsung, tanpa permulaan atau pengakhiran kelihatan.", facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.es]) },
  events: { text: "Peristiwa, dalam preterit: selesai, mengikut urutan.", facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.es]) },
  pastboard: { text: "Celebrar dalam preterit dan imperfek.", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PRET[k]} · ${M.IMPF[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.es.join(' ')}: perkataan demi perkataan, “${d.lit}”.`, facts: () => [['means', d.means]] }])),
  wordboard: { text: "Satu benda, perkataan tiga negara: Sepanyol, Mexico dan Argentina.", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: "Soalan yang ditaip tergesa-gesa, dibetulkan satu konvensyen demi satu konvensyen.", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: "Perenggan sebuah esei, setiap satu dibuka oleh sebuah penghubung.", facts: () => M.ESSAY.map(e => [e.part, e.es]) },
  srcs: { text: "Tiga sumber, setiap satu dikaitkan dengan tuntutan yang disokongnya, dan dipetik.", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `Perbandingan budaya: ${M.COMPARE.left} dan ${M.COMPARE.right}.`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
