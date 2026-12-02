// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German is set inside lang="de" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Goethe's (public domain; source in model.js); every other German
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/id/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const one = (t, label = "Dengarkan", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="de">${lines.join('<br>')}<cite>${M.POEM.who}, ${M.POEM.title} (ditulis ${M.POEM.written})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Bahasa dan budaya", sub: "bagaimana sebuah bahasa membawa orang-orang yang menuturkannya",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${de("Wie beeinflussen sich Sprache und Kultur gegenseitig?")}</p>
      <p>Start with one word: <i>hello</i>. German says it differently in each region, and the greeting tells you where you are. The figure lights them in turn:</p>
      <ul>${[...M.REGIONS, ...M.PINS].map(r => `<li><b>${r.name}</b> (${de(r.de)}): ${de(r.hi)}</li>`).join('')}</ul>
      <p>German is an official language in Germany, Austria, Switzerland (one of its four national languages, with French, Italian and Romansh), Liechtenstein (its only one) and Luxembourg (beside French and Luxembourgish). It is also one of Belgium’s three official languages, spoken in the east around Eupen, and is co-official in South Tyrol, in Italy. ${de("Moien")} is Luxembourgish, the everyday language there; German is a language of school, the press and the law.</p>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic expressions, write German’s conventions correctly, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map, 0, 2], az: 0, el: 64, dist: 92 }, lit: 'r3', look: {}, scene: 'map',
    fig: "Cara bahasa Jerman mengucapkan halo",
  },
  {
    kicker: '2.1 · du ihr and Sie', title: "Register sebagai jarak", sub: "pertanyaan yang sama untuk empat pendengar",
    body: `
      <p class="lede">Register adalah seberapa formal kamu terhadap seseorang, dan bahasa Jerman membangunnya ke dalam pronomina dan verba. Gambar menggambarkannya sebagai jarak.</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="de">${x.form}</td><td lang="de">${x.de}</td></tr>`).join('')}</table>
      <table class="data"><tr><th></th><th>dipakai untuk</th><th lang="de">sein</th><th lang="de">haben</th><th lang="de">kommen</th></tr>${M.YOU.map(y => `<tr><td lang="de">${y.form}</td><td>${y.use}</td><td lang="de">${y.sein}</td><td lang="de">${y.haben}</td><td lang="de">${y.kommen}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Sie")} memakai verba yang sama dengan ${de('sie')} (mereka) dan selalu ditulis dengan huruf kapital: ${de("Kommen Sie?")} Dipakai untuk satu orang maupun banyak orang.</li>
        <li>Memakai ${de('du')} adalah ${de('duzen')}; memakai ${de("Sie")} adalah ${de('siezen')}. Peralihan itu ditawarkan, bukan diambil: orang yang lebih tua atau lebih senior yang mengatakan ${de("Wollen wir uns duzen?")}</li>
        <li>Siswa mengatakan ${de("Sie")} kepada guru mereka, dengan ${de("Herr")} atau ${de("Frau")} dan nama keluarga: ${de("Frau Becker, haben Sie kurz Zeit?")}</li>
      </ul>
      <p>Register juga merupakan bukti saat kamu membaca. Teks yang mengatakan ${de('du')} kepada pembacanya ditujukan kepada anak muda atau sebaya; yang mengatakan ${de("Sie")} (${de("Sehr geehrte Kundin, sehr geehrter Kunde, wir informieren Sie…")}) bersifat formal, sering kali dari bisnis atau lembaga. Soal tentang audiens yang dituju (${de("An wen richtet sich der Text?")}) sering dijawab oleh bentuk sapaan <i>kamu</i>.</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "Jaraknya adalah register",
  },
  {
    kicker: '2.2 · regional vocabulary', title: "Satu benda, tiga kata", sub: "Bahasa Jerman di Jerman, Austria, dan Swiss",
    body: `
      <p class="lede">Bahasa Jerman punya lebih dari satu standar. Bahasa Jerman Austria dan Jerman Standar Swiss adalah bahasa Jerman tulis yang benar, dengan kata-kata mereka sendiri, dan sumber ujian datang dari ketiga negara.</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th lang="de">${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="de">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>Dalam gambar, sebuah kata menyala merah di tempat ia berbeda dari Jerman (biru). Di Wina, tomat sering disebut ${de("der Paradeiser")}; di Swiss, roti putih yang empuk disebut ${de("das Weggli")}. Di Swiss yang berbahasa Jerman, orang berbicara dalam dialek Jerman Swiss (${de("Schweizerdeutsch")}) sehari-hari dan menulis dalam bahasa Jerman Standar, yang juga akan kamu dengar di berita Swiss.</p>
      <p>Pesanan yang sama, di Wina dan di Zürich (ditulis untuk Atlas):</p>
      ${M.VOICES.map(v => one(v.de, `Listen: ${v.where}`, v.lang)).join(' ')}
      <p>Kata-kata regional bukan kesalahan: CED meminta kamu memahami ‘beragam penutur bahasa sasaran’. Dalam tulisanmu sendiri, pilih satu ragam dan bertahanlah di dalamnya.</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "Satu baris demi satu baris",
  },
  {
    kicker: '2.3 · the intended audience', title: "Untuk siapa?", sub: "sebuah artikel dan sebuah bagan",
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
    fig: "Baris yang menyebut pembacanya",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "Dua sudut pandang", sub: "sebuah laporan audio",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: "Dengarkan laporannya", kind: 'report' })}
      <p>A radio report written for Atlas: English words in German, ${de("Meeting")} or ${de("Besprechung")}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${de(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${de("Ich sehe das ganz gelassen")} and ${de("Das Deutsche lebt")}; the journalist says ${de("Ich sehe das kritischer")} and ${de("Oft ist das einfach Bequemlichkeit")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${de("Hauptsache, alle verstehen einander")}).</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${de("optimistisch, besorgt, kritisch, begeistert, gleichgültig, nostalgisch, ironisch, sachlich, gelassen")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'views', look: {}, scene: 'report',
    fig: "Dua pandangan, satu ikatan",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "Nada dalam sebuah puisi", sub: "Goethe, Ein gleiches",
    body: `
      <p class="lede">Literary Text adalah jenis tugas membaca: sebuah puisi, cerita, atau adegan. Soal nada menanyakan apa yang dirasakan suara itu, dan buktinya ada pada bentuk sama seperti pada kata-katanya.</p>
      ${verse(M.POEM.lines)}
      ${one(M.POEM.lines.join(' '), "Dengarkan puisinya")}
      <p>Goethe (1749–1832) menulis delapan baris ini pada ${M.POEM.written}, di dinding sebuah pondok kayu di Kickelhahn, sebuah bukit dekat Ilmenau di Thüringen; baris-baris itu muncul dalam karya-karya lengkapnya dengan judul ${de("Ein gleiches")} (<i>satu lagi yang sama</i>), setelah ${de("Wandrers Nachtlied")} pertamanya, dan dikenal dengan nama itu juga. Di atas semua puncak ada ketenangan; di pucuk-pucuk pohon hampir tak terasa hembusan; burung-burung kecil diam di hutan (biru dalam gambar). Lalu puisi berbalik kepada pembaca: ${de("Warte nur, balde / Ruhest du auch")}, tunggu saja, sebentar lagi kamu pun akan beristirahat (merah).</p>
      <p>Nadanya tenang dan sunyi, dengan sesuatu yang lebih di bawahnya: istirahat yang akan datang bisa berupa tidur, atau kematian. Baris-barisnya memendek saat dunia menjadi hening, dan kata terakhir, ${de('auch')}, melipat pembaca ke dalam keheningan itu. Ejaan lamanya adalah milik puisi itu sendiri: ${de("Ueber")} untuk ${de("Über")}, ${de('spürest')} dan ${de('ruhest')} untuk ${de('spürst')} dan ${de('ruhst')}, ${de('balde')} untuk ${de('bald')}.</p>`,
    cam: { target: [ST.poem, 3, 0], az: -6, el: 8, dist: 28 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "Dunia menjadi hening, lalu berbalik",
  },
  {
    kicker: '2.6 · the Perfekt', title: "Membicarakan masa lalu", sub: "kurung kalimat",
    body: `
      <p class="lede">Kala lampau sehari-hari dalam bahasa Jerman lisan adalah ${de("Perfekt")}: sebuah verba bantu, ${de('haben')} atau ${de('sein')}, dan sebuah participe lampau. Di mana letak keduanya, itulah intinya.</p>
      <table class="data">${M.KLAMMER.map(k => `<tr><td lang="de">${k.now.map(i => k.words[i]).join(' ')}.</td><td lang="de">${k.perf.map(i => k.words[i]).join(' ')}.</td><td>${k.en}</td></tr>`).join('')}</table>
      <p>Dalam gambar, verba kala kini terlipat; verba bantu mengambil tempatnya, kedua dalam kalimat, dan participe pergi ke ujung paling akhir (keduanya merah). Bersama-sama keduanya menutup semua yang lain seperti sebuah kurung: tata bahasa Jerman menyebutnya ${de("Satzklammer")}, kurung kalimat. Apa pun yang kamu tambahkan (kapan, di mana, dengan siapa) masuk ke dalamnya: ${de("Wir sind am Sonntag mit den Großeltern nach Wien gefahren.")}</p>
      <ul>
        <li>Verba beraturan: ${de('ge-')} + batang + ${de('-t')}: ${de("kaufen → gekauft, machen → gemacht")}.</li>
        <li>Verba tak beraturan berakhir dengan ${de('-en')}, sering dengan perubahan vokal: ${de("fahren → gefahren, gehen → gegangen, trinken → getrunken")}.</li>
        <li>Tanpa ${de('ge-')} untuk verba berakhiran ${de('-ieren')} atau yang berawalan tak bertekanan: ${de("telefoniert, besucht, verstanden")}. Awalan terpisah ditaruh di depannya: ${de("aufmachen → aufgemacht")}.</li>
      </ul>
      <p>Bahasa Inggris menyatukan seluruh verbanya (<i>we have bought</i>); bahasa Jerman menahan kalimat tetap terbuka sampai kata terakhir. Saat menyimak, tunggulah participenya: dialah yang memberi tahu apa yang terjadi.</p>`,
    cam: { target: [ST.klammer, 0.6, 0.4], az: 0, el: 46, dist: 44 }, lit: 'k0', look: {}, scene: 'klammer',
    fig: "Kurung menutup",
  },
  {
    kicker: '2.7 · haben or sein', title: "Haben atau sein", sub: "verba bantu yang mana",
    body: `
      <p class="lede">Sebagian besar verba membentuk ${de("Perfekt")} dengan ${de('haben')}. Kelompok yang lebih kecil, verba berpindah dari tempat ke tempat dan verba berubah keadaan, memakai ${de('sein')}.</p>
      <table class="data"><tr><th></th><th lang="de">haben</th><th lang="de">sein</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="de">${p}</td><td lang="de">${M.HABEN[i]}</td><td lang="de">${M.SEIN[i]}</td></tr>`).join('')}</table>
      <table class="data"><tr><td lang="de">haben</td><td lang="de">${M.PARTS.haben.join(', ')}</td></tr><tr><td lang="de">sein</td><td lang="de">${M.PARTS.sein.join(', ')}</td></tr></table>
      <ul>
        <li><b>${de('sein')}</b>: perubahan tempat (${de("Ich bin nach Graz gefahren")}) atau keadaan (${de("Er ist eingeschlafen")}, ${de("Das Kind ist gewachsen")}), dan ${de('sein')} serta ${de('bleiben')} sendiri: ${de("Wir sind zu Hause geblieben")}.</li>
        <li><b>${de('haben')}</b>: yang lainnya, termasuk verba apa pun yang punya objek langsung: ${de("Ich habe das Auto gefahren")} (aku mengendarai mobil itu) memakai ${de('haben')}, karena mobil adalah objeknya.</li>
      </ul>
      <p>Di Jerman selatan, Austria, dan Swiss, beberapa verba posisi memakai ${de('sein')}: ${de("Ich bin gesessen")}, di tempat utara mengatakan ${de("Ich habe gesessen")}. Keduanya baku di wilayahnya.</p>`,
    cam: { target: [ST.aux, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'auxboard', look: {}, scene: 'aux',
    fig: "Haben dan sein, persona demi persona",
  },
  {
    kicker: '2.8 · narrating the past', title: "Masa lalu tulis dan lisan", sub: "Präteritum di halaman, Perfekt dalam percakapan",
    body: `
      <p class="lede">Bahasa Jerman punya kala lampau kedua, ${de("Präteritum")} (${de("kaufte, fuhr, kam")}). Keduanya tidak berbeda makna, seperti dua kala lampau bahasa Spanyol; keduanya berbeda dalam register.</p>
      <p>Gambar menceritakan satu malam dua kali (ditulis untuk Atlas). Pertama sebagai cerita tertulis, dalam ${de("Präteritum")} (biru):</p>
      ${passage(M.STORY.map(x => x.prat))}
      <p>Lalu seperti yang akan kamu ceritakan kepada teman, dalam ${de("Perfekt")} (merah):</p>
      ${passage(M.STORY.map(x => x.perf))}
      ${one(M.STORY.map(x => x.perf).join(' '), "Simak: versi lisannya", 'de-AT')}
      <ul>
        <li><b>Narasi tertulis</b> (novel, berita, teks sastra pada ujian): kebanyakan ${de("Präteritum")}.</li>
        <li><b>Percakapan</b>: kebanyakan ${de("Perfekt")}, terutama di selatan, Austria, dan Swiss; versi lisan di atas disuarakan dari Austria.</li>
        <li>Beberapa verba tetap dalam ${de("Präteritum")} bahkan dalam percakapan: ${de("war, hatte")} dan verba modal (${de("konnte, musste, wollte")}). Itulah sebabnya cerita lisan tadi masih mengatakan ${de('stand')}.</li>
      </ul>
      <p>Untuk ujian: kenali ${de("Präteritum")} saat membaca, dan pakai ${de("Perfekt")} saat berbicara. Dalam esai, keduanya benar; bertahanlah pada salah satu.</p>`,
    cam: { target: [ST.line, 1.2, 0.4], az: -6, el: 14, dist: 30 }, lit: 'events', look: {}, scene: 'line',
    fig: "Satu malam, diceritakan dua kali",
  },
  {
    kicker: '2.9 · idiomatic expressions', title: "Idiom", sub: "ungkapan yang maknanya lebih dari kata-katanya",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="de">${d.de.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${de("Ich verstehe nur Bahnhof")}: I understand only train station?), look for the figurative one.</p>
      <p>Use idioms you are sure of, in the register they belong to. ${de("Schwein haben")} is fine in a conversation and out of place in an argumentative essay, where ${de("ohne Zweifel")} or ${de("es ist hervorzuheben, dass")} fit better.</p>
      ${one("Morgen habe ich meine Prüfung. Drück mir die Daumen!", "Simak: sebuah idiom dipakai")}`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "Lima idiom, satu per satu",
  },
  {
    kicker: '2.10 · written conventions', title: "Menulis dengan benar", sub: "kata benda berhuruf kapital, ß, dan koma sebelum dass",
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
    kicker: '2.11 · integrating sources', title: "Menganyam sumber", sub: "setiap sumber dikaitkan dengan satu klaim",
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
    fig: "Sumber yang dikaitkan dengan klaim",
  },
  {
    kicker: '2.12 · comparing celebrations', title: "Sebuah perbandingan budaya", sub: "adat dan perayaan",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&amp;A asks for a comparison in at least one answer.</p>
      <p>The figure ties two Christmases together row by row:</p>
      <table class="data"><tr><th></th><th lang="de">${M.COMPARE.left}</th><th lang="de">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="de">${r.l}</td><td lang="de">${r.r}</td></tr>`).join('')}</table>
      <p>Who brings the presents depends on the region: ${de("das Christkind")} in the south and west of Germany, in Austria and in much of Switzerland, ${de("der Weihnachtsmann")} in the north and east. On the evening of 5 December children put a boot outside the door, and by morning ${de("der Nikolaus")} has filled it.</p>
      <p>A comparison earns credit when it goes past the list to a perspective. A comparison sentence: ${de("In Deutschland packt man die Geschenke schon am Heiligabend aus, während Kinder in den USA bis zum Morgen des 25. Dezember warten; in beiden Ländern ist der Abend davor aber der spannendste.")}</p>
      <p>Useful structures: ${de("während, im Gegensatz zu, genauso wie, anders als, sowohl … als auch, mehr … als")}.</p>`,
    cam: { target: [ST.compare - 1, 2, 0], az: -4, el: 14, dist: 96 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "Dua perayaan Natal, diikat baris demi baris",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Eropa Tengah. Bahasa Jerman adalah bahasa resmi di Jerman, Austria, Swiss, Liechtenstein, dan Luksemburg, serta di Belgia dan Tirol Selatan.", facts: () => [["wilayah yang menyala", `${M.REGIONS.length}, dan ${M.PINS.length} sematan`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.de}).`, facts: () => [['hello', r.hi]] }])),
  ...Object.fromEntries(M.PINS.map((r, i) => [`p${i}`, { text: `${r.name} (${r.de}): terlalu kecil untuk ubin peta, jadi disematkan di ibu kotanya.`, facts: () => [['hello', r.hi]] }])),
  pair: { text: "Seorang penutur dan seorang pendengar: jarak di antara mereka adalah register, yang ditentukan oleh siapa pendengarnya.", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  wordboard: { text: "Satu benda, kata dari tiga negara: Jerman, Austria, dan Swiss. Merah: kata yang berbeda dari Jerman.", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  article: { text: "Sebuah artikel yang ditulis untuk Atlas, untuk anak muda yang memulai magang: baris pertamanya menyebut pembacanya.", facts: () => [['audience', "calon peserta magang baru, disapa dengan du"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "Dua sudut pandang dari sebuah laporan audio yang ditulis untuk Atlas, dan satu titik yang mereka sepakati (ikatan merah).", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["mereka sepakat", M.AGREE]] },
  poem: { text: `${M.POEM.who}, ${M.POEM.title}. Biru: dunia yang menjadi hening; merah: peralihan kepada pembaca.`, facts: () => [['tone', "tenang, sunyi, dengan sedikit bayangan kematian"], ['written', `${M.POEM.written}`]] },
  ...Object.fromEntries(M.KLAMMER.map((k, i) => [`k${i}`, { text: `Perfekt dengan ${k.words[k.aux] === 'haben' ? 'haben' : 'sein'}: verba bantu kedua, participe terakhir, sisanya di dalam kurung.`, facts: () => [['present', `${k.now.map(j => k.words[j]).join(' ')}.`], ["Perfekt", `${k.perf.map(j => k.words[j]).join(' ')}.`]] }])),
  auxboard: { text: "Haben dan sein dalam kala kini: dua verba bantu Perfekt.", facts: s => { const k = M.turn(s, 'aux', 6).k; return [[M.PERSONS[k], `${M.HABEN[k]} · ${M.SEIN[k]}`]]; } },
  timeline: { text: "Satu malam pada garis waktu, dari kedatangan sampai ketukan di pintu.", facts: () => [['events', `${M.STORY.length}`]] },
  events: { text: "Peristiwa-peristiwanya, disebut dalam Präteritum tulis (biru), lalu dalam Perfekt lisan (merah).", facts: () => M.STORY.map(x => [x.v[0], x.v[1]]) },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.de.join(' ')}: kata per kata, “${d.lit}”.`, facts: () => [['means', d.means]] }])),
  sentence: { text: "Sebuah kalimat seperti yang diketik terburu-buru, diperbaiki satu konvensi demi satu konvensi.", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  srcs: { text: "Tiga sumber, masing-masing dikaitkan dengan klaim yang didukungnya, dan dikutip.", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `Sebuah perbandingan budaya: ${M.COMPARE.left} dan ${M.COMPARE.right}.`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
