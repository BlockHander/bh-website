// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German is set inside lang="de" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Goethe's (public domain; source in model.js); every other German
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ms/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const one = (t, label = "Dengar", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="de">${lines.join('<br>')}<cite>${M.POEM.who}, ${M.POEM.title} (ditulis ${M.POEM.written})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Bahasa dan budaya", sub: "bagaimana bahasa membawa orang yang menuturkannya",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${de("Wie beeinflussen sich Sprache und Kultur gegenseitig?")}</p>
      <p>Start with one word: <i>hello</i>. German says it differently in each region, and the greeting tells you where you are. The figure lights them in turn:</p>
      <ul>${[...M.REGIONS, ...M.PINS].map(r => `<li><b>${r.name}</b> (${de(r.de)}): ${de(r.hi)}</li>`).join('')}</ul>
      <p>German is an official language in Germany, Austria, Switzerland (one of its four national languages, with French, Italian and Romansh), Liechtenstein (its only one) and Luxembourg (beside French and Luxembourgish). It is also one of Belgium’s three official languages, spoken in the east around Eupen, and is co-official in South Tyrol, in Italy. ${de("Moien")} is Luxembourgish, the everyday language there; German is a language of school, the press and the law.</p>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic expressions, write German’s conventions correctly, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map, 0, 2], az: 0, el: 64, dist: 92 }, lit: 'r3', look: {}, scene: 'map',
    fig: "Bagaimana bahasa Jerman mengucapkan salam",
  },
  {
    kicker: '2.1 · du ihr and Sie', title: "Ragam bahasa sebagai jarak", sub: "soalan yang sama kepada empat pendengar",
    body: `
      <p class="lede">Laras bahasa ialah tahap kesopanan anda terhadap seseorang, dan bahasa Jerman membinanya ke dalam kata ganti nama dan kata kerja. Rajah melukisnya sebagai jarak.</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="de">${x.form}</td><td lang="de">${x.de}</td></tr>`).join('')}</table>
      <table class="data"><tr><th></th><th>digunakan untuk</th><th lang="de">sein</th><th lang="de">haben</th><th lang="de">kommen</th></tr>${M.YOU.map(y => `<tr><td lang="de">${y.form}</td><td>${y.use}</td><td lang="de">${y.sein}</td><td lang="de">${y.haben}</td><td lang="de">${y.kommen}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Sie")} menggunakan kata kerja yang sama seperti ${de('sie')} (mereka) dan sentiasa ditulis dengan huruf besar: ${de("Kommen Sie?")} Ia digunakan untuk seorang atau ramai orang.</li>
        <li>Menggunakan ${de('du')} bermakna ${de('duzen')}; menggunakan ${de("Sie")} bermakna ${de('siezen')}. Pertukaran itu ditawarkan, bukan diambil: orang yang lebih tua atau lebih kanan berkata ${de("Wollen wir uns duzen?")}</li>
        <li>Pelajar menyebut ${de("Sie")} kepada guru mereka, dengan ${de("Herr")} atau ${de("Frau")} dan nama keluarga: ${de("Frau Becker, haben Sie kurz Zeit?")}</li>
      </ul>
      <p>Laras bahasa juga ialah bukti semasa anda membaca. Teks yang menyebut ${de('du')} kepada pembacanya ditujukan kepada anak muda atau rakan sebaya; yang menyebut ${de("Sie")} (${de("Sehr geehrte Kundin, sehr geehrter Kunde, wir informieren Sie…")}) bersifat rasmi, selalunya perniagaan atau institusi. Soalan tentang khalayak yang dimaksudkan (${de("An wen richtet sich der Text?")}) sering dijawab oleh bentuk <i>anda</i>.</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "Jurangnya ialah ragam bahasa",
  },
  {
    kicker: '2.2 · regional vocabulary', title: "Satu benda, tiga perkataan", sub: "Bahasa Jerman di Jerman, Austria dan Switzerland",
    body: `
      <p class="lede">Bahasa Jerman mempunyai lebih daripada satu standard. Bahasa Jerman Austria dan Bahasa Jerman Standard Switzerland ialah bahasa Jerman bertulis yang betul, dengan perkataan tersendiri, dan sumber peperiksaan datang dari ketiga-tiga negara.</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th lang="de">${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="de">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>Dalam rajah, sesuatu perkataan menyala merah apabila ia berbeza daripada perkataan Jerman (biru). Di Vienna, tomato sering disebut ${de("der Paradeiser")}; di Switzerland, roti kecil putih yang lembut ialah ${de("das Weggli")}. Di Switzerland yang berbahasa Jerman, orang bertutur dalam dialek Jerman Switzerland (${de("Schweizerdeutsch")}) dalam kehidupan seharian dan menulis dalam bahasa Jerman Standard, iaitu juga yang akan anda dengar dalam berita Switzerland.</p>
      <p>Pesanan yang sama, di Vienna dan di Zurich (ditulis untuk Atlas):</p>
      ${M.VOICES.map(v => one(v.de, `Listen: ${v.where}`, v.lang)).join(' ')}
      <p>Perkataan wilayah bukan kesilapan: CED meminta anda memahami ‘pelbagai penutur bahasa sasaran’. Dalam tulisan anda sendiri, pilih satu variasi dan kekalkannya.</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "Satu baris demi satu baris",
  },
  {
    kicker: '2.3 · the intended audience', title: "Untuk siapa?", sub: "sebuah artikel dan sebuah carta",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="de">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="de">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): someone starting an apprenticeship (${de("die Lehre")}; an apprentice is ${de("ein Azubi")}, short for ${de("Auszubildende")}), addressed as ${de('du')}, and given advice (${de("Unser Tipp…")}). Clues to an audience: the form of address, what the text assumes you know, and what it asks you to do.</p>
      <p>The chart puts numbers on the article’s rule. Almost all (${M.CHART.rows[0][1]}%) say ${de('du')} to colleagues their own age, but only ${M.CHART.rows[2][1]}% to the boss: the ${de("Du")} has to be offered.</p>`,
    cam: { target: [ST.article + 4.9, 2.2, 0], az: -6, el: 12, dist: 84 }, lit: 'article', look: {}, scene: 'article',
    fig: "Baris yang menamakan pembacanya",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "Dua sudut pandangan", sub: "sebuah laporan audio",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: "Dengar laporan itu", kind: 'report' })}
      <p>A radio report written for Atlas: English words in German, ${de("Meeting")} or ${de("Besprechung")}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${de(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${de("Ich sehe das ganz gelassen")} and ${de("Das Deutsche lebt")}; the journalist says ${de("Ich sehe das kritischer")} and ${de("Oft ist das einfach Bequemlichkeit")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${de("Hauptsache, alle verstehen einander")}).</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${de("optimistisch, besorgt, kritisch, begeistert, gleichgültig, nostalgisch, ironisch, sachlich, gelassen")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'views', look: {}, scene: 'report',
    fig: "Dua pandangan, satu ikatan",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "Nada dalam sebuah puisi", sub: "Goethe, Ein gleiches",
    body: `
      <p class="lede">Teks Sastera ialah jenis tugasan membaca: sebuah puisi, sebuah cerita, sebuah adegan. Soalan nada bertanya apa yang dirasakan oleh suara itu, dan buktinya terdapat dalam bentuk sama seperti dalam perkataan.</p>
      ${verse(M.POEM.lines)}
      ${one(M.POEM.lines.join(' '), "Dengar puisi itu")}
      <p>Goethe (1749–1832) menulis lapan baris ini pada ${M.POEM.written}, di dinding sebuah pondok kayu di Kickelhahn, sebuah bukit berhampiran Ilmenau di Thuringia; ia muncul dalam karya terkumpulnya dengan tajuk ${de("Ein gleiches")} (<i>satu lagi yang sama</i>), selepas ${de("Wandrers Nachtlied")} pertamanya, dan dikenali dengan nama itu juga. Di atas semua puncak ada ketenangan; di pucuk pokok anda hampir tidak merasa hembusan angin; burung kecil diam di dalam hutan (biru dalam rajah). Kemudian puisi itu berpaling kepada pembaca: ${de("Warte nur, balde / Ruhest du auch")}, tunggu sahaja, tidak lama lagi anda juga akan berehat (merah).</p>
      <p>Nadanya tenang dan sunyi, dengan sesuatu yang lebih di bawahnya: ketenangan yang akan datang mungkin tidur, atau kematian. Baris-barisnya memendek apabila dunia menjadi senyap, dan perkataan terakhir, ${de('auch')}, memasukkan pembaca ke dalam kesunyian itu. Ejaan lama ialah milik puisi itu sendiri: ${de("Ueber")} untuk ${de("Über")}, ${de('spürest')} dan ${de('ruhest')} untuk ${de('spürst')} dan ${de('ruhst')}, ${de('balde')} untuk ${de('bald')}.</p>`,
    cam: { target: [ST.poem, 3, 0], az: -6, el: 8, dist: 28 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "Dunia menjadi senyap, kemudian pusingan",
  },
  {
    kicker: '2.6 · the Perfekt', title: "Bercakap tentang masa lampau", sub: "kurungan ayat",
    body: `
      <p class="lede">Kala lampau harian dalam bahasa Jerman lisan ialah ${de("Perfekt")}: sebuah kata kerja bantu, ${de('haben')} atau ${de('sein')}, dan participle lampau. Di mana kedudukannya ialah perkara pentingnya.</p>
      <table class="data">${M.KLAMMER.map(k => `<tr><td lang="de">${k.now.map(i => k.words[i]).join(' ')}.</td><td lang="de">${k.perf.map(i => k.words[i]).join(' ')}.</td><td>${k.en}</td></tr>`).join('')}</table>
      <p>Dalam rajah, kata kerja kala kini terlipat; kata kerja bantu mengambil tempatnya, kedua dalam ayat, dan participle pergi ke hujung sekali (kedua-duanya merah). Bersama-sama, ia menutup segala yang lain seperti kurungan: tatabahasa Jerman menyebutnya ${de("Satzklammer")}, kurungan ayat. Apa-apa yang anda tambah (bila, di mana, dengan siapa) masuk ke dalamnya: ${de("Wir sind am Sonntag mit den Großeltern nach Wien gefahren.")}</p>
      <ul>
        <li>Kata kerja sekata: ${de('ge-')} + batang + ${de('-t')}: ${de("kaufen → gekauft, machen → gemacht")}.</li>
        <li>Kata kerja tak sekata berakhir dengan ${de('-en')}, selalunya dengan perubahan vokal: ${de("fahren → gefahren, gehen → gegangen, trinken → getrunken")}.</li>
        <li>Tiada ${de('ge-')} untuk kata kerja yang berakhir dengan ${de('-ieren')} atau yang mempunyai awalan tidak bertekanan: ${de("telefoniert, besucht, verstanden")}. Awalan boleh pisah diletakkan di hadapannya: ${de("aufmachen → aufgemacht")}.</li>
      </ul>
      <p>Bahasa Inggeris meletakkan kata kerja secara bersama (<i>we have bought</i>); bahasa Jerman membiarkan ayat terbuka sehingga perkataan terakhir. Semasa mendengar, tunggu participle: ia memberitahu anda apa yang berlaku.</p>`,
    cam: { target: [ST.klammer, 0.6, 0.4], az: 0, el: 46, dist: 44 }, lit: 'k0', look: {}, scene: 'klammer',
    fig: "Kurungan itu menutup",
  },
  {
    kicker: '2.7 · haben or sein', title: "Haben atau sein", sub: "kata kerja bantu yang mana",
    body: `
      <p class="lede">Kebanyakan kata kerja membentuk ${de("Perfekt")} dengan ${de('haben')}. Satu kumpulan yang lebih kecil, kata kerja yang bergerak dari satu tempat ke tempat lain dan yang menukar keadaan, menggunakan ${de('sein')}.</p>
      <table class="data"><tr><th></th><th lang="de">haben</th><th lang="de">sein</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="de">${p}</td><td lang="de">${M.HABEN[i]}</td><td lang="de">${M.SEIN[i]}</td></tr>`).join('')}</table>
      <table class="data"><tr><td lang="de">haben</td><td lang="de">${M.PARTS.haben.join(', ')}</td></tr><tr><td lang="de">sein</td><td lang="de">${M.PARTS.sein.join(', ')}</td></tr></table>
      <ul>
        <li><b>${de('sein')}</b>: perubahan tempat (${de("Ich bin nach Graz gefahren")}) atau keadaan (${de("Er ist eingeschlafen")}, ${de("Das Kind ist gewachsen")}), serta ${de('sein')} dan ${de('bleiben')} itu sendiri: ${de("Wir sind zu Hause geblieben")}.</li>
        <li><b>${de('haben')}</b>: yang lain-lain, termasuk mana-mana kata kerja dengan objek langsung: ${de("Ich habe das Auto gefahren")} (saya memandu kereta itu) menggunakan ${de('haben')}, kerana kereta itu ialah objek.</li>
      </ul>
      <p>Di selatan Jerman, Austria dan Switzerland, beberapa kata kerja kedudukan menggunakan ${de('sein')}: ${de("Ich bin gesessen")}, di tempat utara menyebut ${de("Ich habe gesessen")}. Kedua-duanya standard di wilayah masing-masing.</p>`,
    cam: { target: [ST.aux, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'auxboard', look: {}, scene: 'aux',
    fig: "Haben dan sein, orang demi orang",
  },
  {
    kicker: '2.8 · narrating the past', title: "Kala lampau bertulis dan lisan", sub: "Präteritum dalam tulisan, Perfekt dalam pertuturan",
    body: `
      <p class="lede">Bahasa Jerman mempunyai kala lampau kedua, ${de("Präteritum")} (${de("kaufte, fuhr, kam")}). Kedua-duanya tidak berbeza dari segi makna, seperti dua kala lampau bahasa Sepanyol; kedua-duanya berbeza dari segi laras bahasa.</p>
      <p>Rajah menceritakan satu petang dua kali (ditulis untuk Atlas). Mula-mula sebagai cerita bertulis, dalam ${de("Präteritum")} (biru):</p>
      ${passage(M.STORY.map(x => x.prat))}
      <p>Kemudian seperti yang anda ceritakan kepada seorang rakan, dalam ${de("Perfekt")} (merah):</p>
      ${passage(M.STORY.map(x => x.perf))}
      ${one(M.STORY.map(x => x.perf).join(' '), "Dengar: versi lisan", 'de-AT')}
      <ul>
        <li><b>Naratif bertulis</b> (novel, laporan berita, teks sastera dalam peperiksaan): kebanyakannya ${de("Präteritum")}.</li>
        <li><b>Pertuturan</b>: kebanyakannya ${de("Perfekt")}, terutamanya di selatan, Austria dan Switzerland; versi lisan di atas disuarakan dari Austria.</li>
        <li>Beberapa kata kerja kekal dalam ${de("Präteritum")} walaupun dalam pertuturan: ${de("war, hatte")} dan kata kerja modal (${de("konnte, musste, wollte")}). Itulah sebabnya cerita lisan itu masih menyebut ${de('stand')}.</li>
      </ul>
      <p>Untuk peperiksaan: kenali ${de("Präteritum")} semasa membaca, dan gunakan ${de("Perfekt")} semasa bercakap. Dalam esei, kedua-duanya betul; kekalkan satu.</p>`,
    cam: { target: [ST.line, 1.2, 0.4], az: -6, el: 14, dist: 30 }, lit: 'events', look: {}, scene: 'line',
    fig: "Satu petang, diceritakan dua kali",
  },
  {
    kicker: '2.9 · idiomatic expressions', title: "Simpulan bahasa", sub: "ungkapan yang bermakna lebih daripada perkataannya",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="de">${d.de.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${de("Ich verstehe nur Bahnhof")}: I understand only train station?), look for the figurative one.</p>
      <p>Use idioms you are sure of, in the register they belong to. ${de("Schwein haben")} is fine in a conversation and out of place in an argumentative essay, where ${de("ohne Zweifel")} or ${de("es ist hervorzuheben, dass")} fit better.</p>
      ${one("Morgen habe ich meine Prüfung. Drück mir die Daumen!", "Dengar: simpulan bahasa dalam penggunaan")}`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "Lima simpulan bahasa, satu demi satu",
  },
  {
    kicker: '2.10 · written conventions', title: "Menulis dengan betul", sub: "kata nama berhuruf besar, ß, dan koma sebelum dass",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${de(M.MARKS.wrong.join(' '))} → ${de(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${de(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>Every noun takes a capital</b>, and so does anything used as a noun: ${de("das Lesen, etwas Neues")}. Adjectives of nationality don’t: ${de("die deutsche Sprache")}.</li>
        <li><b>ß or ss</b>: since the 1996 reform, ß after a long vowel or a diphthong (${de("die Straße, groß, weiß")}), ss after a short vowel (${de("dass, der Fluss, ich muss")}). Switzerland and Liechtenstein write ss everywhere: ${de("die Strasse")}.</li>
        <li><b>A comma before every subordinate clause</b>: ${de("Ich glaube, dass…; Ich bleibe zu Hause, weil…")}.</li>
        <li><b>Quotation marks</b> open low and close high: ${de('„Hallo“')}. Swiss texts use ${de('«Hallo»')}.</li>
        <li><b>Umlauts</b> change the word: ${de('schon')} (already) and ${de('schön')} (beautiful), ${de('zahlen')} (to pay) and ${de('zählen')} (to count).</li>
      </ul>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 52 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "Satu tanda demi satu tanda",
  },
  {
    kicker: '2.11 · integrating sources', title: "Menganyam sumber", sub: "setiap sumber dikaitkan dengan satu tuntutan",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay requires all three of its sources for full marks in source use.</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td lang="de">${x.name} (${x.kind})</td><td lang="de">${x.claim}</td><td lang="de">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: by number, title or speaker (${de("laut Quelle 1, wie die Grafik zeigt")}).</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${de("Das zeigt, dass…")}, ${de('Deshalb…')}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${de("Zwar behauptet Quelle 2, dass…, aber…")}).</li>
      </ul>
      <p>Mind the word order after ${de('dass')}: the verb goes last (${de("Aus der Grafik geht hervor, dass junge Leute mehr Anglizismen benutzen")}). The source-use row (2 points) needs all three sources used with ‘minor or no misinterpretation’; two sources earn 1.</p>`,
    cam: { target: [ST.sources + 3.6, 1.6, 0], az: -4, el: 14, dist: 84 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "Sumber dikaitkan dengan tuntutan",
  },
  {
    kicker: '2.12 · comparing celebrations', title: "Perbandingan budaya", sub: "adat dan perayaan",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&amp;A asks for a comparison in at least one answer.</p>
      <p>The figure ties two Christmases together row by row:</p>
      <table class="data"><tr><th></th><th lang="de">${M.COMPARE.left}</th><th lang="de">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="de">${r.l}</td><td lang="de">${r.r}</td></tr>`).join('')}</table>
      <p>Who brings the presents depends on the region: ${de("das Christkind")} in the south and west of Germany, in Austria and in much of Switzerland, ${de("der Weihnachtsmann")} in the north and east. On the evening of 5 December children put a boot outside the door, and by morning ${de("der Nikolaus")} has filled it.</p>
      <p>A comparison earns credit when it goes past the list to a perspective. A comparison sentence: ${de("In Deutschland packt man die Geschenke schon am Heiligabend aus, während Kinder in den USA bis zum Morgen des 25. Dezember warten; in beiden Ländern ist der Abend davor aber der spannendste.")}</p>
      <p>Useful structures: ${de("während, im Gegensatz zu, genauso wie, anders als, sowohl … als auch, mehr … als")}.</p>`,
    cam: { target: [ST.compare - 1, 2, 0], az: -4, el: 14, dist: 96 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "Dua Krismas, diikat baris demi baris",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Eropah Tengah. Bahasa Jerman ialah bahasa rasmi di Jerman, Austria, Switzerland, Liechtenstein dan Luxembourg, dan di Belgium serta South Tyrol.", facts: () => [["wilayah dinyalakan", `${M.REGIONS.length}, dan ${M.PINS.length} penanda`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.de}).`, facts: () => [['hello', r.hi]] }])),
  ...Object.fromEntries(M.PINS.map((r, i) => [`p${i}`, { text: `${r.name} (${r.de}): terlalu kecil untuk jubin peta, jadi ditanda pada ibu negaranya.`, facts: () => [['hello', r.hi]] }])),
  pair: { text: "Seorang penutur dan seorang pendengar: jarak antara mereka ialah laras bahasa, ditentukan oleh siapa pendengarnya.", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  wordboard: { text: "Satu benda, perkataan tiga negara: Jerman, Austria dan Switzerland. Merah: perkataan yang berbeza daripada perkataan Jerman.", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  article: { text: "Sebuah artikel yang ditulis untuk Atlas, untuk anak muda yang memulakan latihan perantisan: baris pertamanya menamakan pembacanya.", facts: () => [['audience', "perantis baharu, disapa dengan du"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "Dua pandangan daripada laporan audio yang ditulis untuk Atlas, dan satu pandangan yang mereka kongsi (ikatan merah).", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["mereka bersetuju", M.AGREE]] },
  poem: { text: `${M.POEM.who}, ${M.POEM.title}. Biru: dunia yang menjadi senyap; merah: pusingan kepada pembaca.`, facts: () => [['tone', "tenang, sunyi, dengan sedikit bayangan kematian"], ['written', `${M.POEM.written}`]] },
  ...Object.fromEntries(M.KLAMMER.map((k, i) => [`k${i}`, { text: `Perfekt dengan ${k.words[k.aux] === 'haben' ? 'haben' : 'sein'}: kata kerja bantu kedua, participle terakhir, selebihnya di dalam kurungan.`, facts: () => [['present', `${k.now.map(j => k.words[j]).join(' ')}.`], ["Perfekt", `${k.perf.map(j => k.words[j]).join(' ')}.`]] }])),
  auxboard: { text: "Haben dan sein dalam kala kini: dua kata kerja bantu Perfekt.", facts: s => { const k = M.turn(s, 'aux', 6).k; return [[M.PERSONS[k], `${M.HABEN[k]} · ${M.SEIN[k]}`]]; } },
  timeline: { text: "Satu petang pada garis masa, dari ketibaan hingga ketukan di pintu.", facts: () => [['events', `${M.STORY.length}`]] },
  events: { text: "Peristiwanya, dinamakan dalam Präteritum bertulis (biru), kemudian dalam Perfekt lisan (merah).", facts: () => M.STORY.map(x => [x.v[0], x.v[1]]) },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.de.join(' ')}: perkataan demi perkataan, “${d.lit}”.`, facts: () => [['means', d.means]] }])),
  sentence: { text: "Sebuah ayat seperti yang ditaip tergesa-gesa, dibetulkan satu konvensyen demi satu konvensyen.", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  srcs: { text: "Tiga sumber, setiap satu dikaitkan dengan tuntutan yang disokongnya, dan dipetik.", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `Perbandingan budaya: ${M.COMPARE.left} dan ${M.COMPARE.right}.`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
