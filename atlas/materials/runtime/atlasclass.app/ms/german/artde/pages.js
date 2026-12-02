// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Rilke's poem, quoted verbatim (source in model.js), all set inside lang="de" so translation leaves it
// alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ms/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Dengar") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (stanzas, who) => `<blockquote lang="de">${stanzas.map(s => s.join('<br>')).join('<br><br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed(), S = M.SURVEY.rows;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Seni dan kreativiti", sub: "apa yang dihasilkan sesebuah masyarakat, dan apa yang dikatakannya",
    body: `
      <p class="lede">Unit 3 bertanya bagaimana seni membentuk kehidupan seharian, bagaimana ia mencerminkan dan mencabar perspektif sesuatu budaya, dan bagaimana ia merakamkan sejarah.</p>
      <p>Rajah itu menyalakan Jerman, Austria dan Switzerland dan menanda lima tempat seni di seluruhnya:</p>
      <ul>${M.SITES.map(s => `<li>${de(s.name)} (${de(s.where)}): ${s.what}.</li>`).join('')}</ul>
      <p>Di atas pintu Vienna Secession terdapat mottonya: ${de(M.MOTTO)} (Bagi setiap zaman seninya. Bagi seni kebebasannya.) Ia ialah satu perspektif dalam lapan perkataan: seni harus menjadi milik zamannya sendiri, dan tiada siapa patut memberitahunya apa yang harus ia jadi.</p>
      <p>Konteks unit ini ialah seni bina, warisan seni, keindahan dan estetika, fesyen dan reka bentuk, sastera, serta seni visual dan persembahan. Salah satu soalan pentingnya, dalam bahasa Jerman CED: ${de("Welchen Einfluss haben Kunst und Kreativität auf das tägliche Leben?")}</p>
      <p>Unit ini penting dua kali. Kemahiran membacanya (data, aliran, cara sesebuah teks dibina) merentasi seluruh bahagian aneka pilihan, dan projek kursus bergantung padanya: Pembentangan Projek yang anda berikan pada hari peperiksaan dibina dalam bab ini.</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 64, dist: 66 }, lit: 'bauhaus', look: {}, scene: 'map',
    fig: "Lima tempat seni",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "Sebuah kerusi sebagai produk", sub: "Bauhaus, bengkelnya, dan mengapa ia penting",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Design is art you can sit on, and the Bauhaus is its most famous German school.</p>
      <p>The figure builds one example:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${de(p.de)}): ${p.eg}.</li>`).join('')}</ul>
      <p>Walter Gropius founded the Bauhaus in Weimar in ${M.BAUHAUS.founded}; it moved to Dessau in ${M.BAUHAUS.dessau} and was closed in Berlin in ${M.BAUHAUS.closed}, under pressure from the Nazis. In ${M.BAUHAUS.unesco} its buildings in Weimar and Dessau became UNESCO World Heritage. Its students learned in workshops, at first each led by an artist (${de("der Formmeister")}) and a craftsman (${de("der Werkmeister")}).</p>
      <p>This is the move the presentation rubric rewards. ‘The chair is made of steel tubes’ describes a product. ‘Students made it in a workshop, taught by an artist and a craftsman together’ adds a practice. ‘Because the Bauhaus believed art and industry belong together, it designed things a factory could make for everyone’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("Am Bauhaus lernten Künstler und Handwerker zusammen, und ihre Möbel sollten für alle bezahlbar sein.", "Dengar: satu ayat tentang Bauhaus")}`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Sebuah kerusi yang berdiri di atas satu perspektif",
  },
  {
    kicker: '3.2 · data points', title: "Membaca data", sub: "sebuah carta dan laporan yang membincangkannya",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${de(M.SURVEY.place)}:</p>
      <table class="data"><tr><th lang="de">${M.SURVEY.title}</th><th>%</th></tr>${S.map(([k, v]) => `<tr><td lang="de">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas; Austrian voices from Vienna):</p>
      ${say(M.REPORT, "Dengar laporan itu", 'report', M.REPORT_LANG)}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${de("Wie viel Prozent der Jugendlichen waren im Theater?")} (${S[3][1]}%).</li>
        <li><b>A number in words</b>: the report says ${de("fast vier von fünf")} (almost four in five) for the cinema’s ${S[0][1]}%, and ${de("mehr als jeder dritte")} (more than one in three) for the museum’s ${S[2][1]}%. Expect the audio to round and the choices to paraphrase.</li>
        <li><b>What the numbers don’t say</b>: the chart puts the opera (red) at ${S[M.CHART_KEY][1]}%, and the reporter adds ${de("ausgerechnet in Wien")} (of all places, in Vienna). Only the voice tells you why one listener went: with her grandmother, on a cheap standing ticket (${de("der Stehplatz")}).</li>
      </ul>
      <p>Respondents could name more than one activity, so the bars add to more than 100%: read each as a share of everyone asked. Austrian German is worth hearing early: ${de("Jänner")} for January, ${de('heuer')} for this year, ${de("Servus")} for hello and goodbye.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Bar yang dibicarakan oleh laporan itu",
  },
  {
    kicker: '3.3 · patterns and trends', title: "Corak dan aliran", sub: "apa yang berubah, dan bila ia berpusing",
    body: `
      <p class="lede">Aliran ialah arah banyak titik data bersama-sama. Soalan aliran bertanya ke arah mana, bila ia berpusing, dan sebanyak mana.</p>
      <p>Rajah menunjukkan enam tahun pengunjung sebuah muzium bandar, dalam ribu (hipotesis):</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>Bacalah sebagai cerita dengan satu pusingan. Pengunjung jatuh daripada ${T.v[0]} ribu kepada ${T.v[lo]} ribu pada ${T.years[lo]} (merah), kemudian meningkat setiap tahun selepas itu, melepasi paras ${T.years[0]} pada ${T.years[up]}.</p>
      <p>Bahasa Jerman bagi aliran wajar dipelajari sebagai satu set:</p>
      <ul>
        <li>${de("steigen, zunehmen, wachsen")} (meningkat); ${de("sinken, abnehmen, zurückgehen")} (jatuh); ${de("gleich bleiben")} (kekal stabil).</li>
        <li>${de("den Höchststand / Tiefststand erreichen")} (memuncak / mencecah dasar); ${de('übertreffen')} (melepasi); ${de("sich erholen")} (pulih).</li>
        <li>${de("doppelt so viele, die Hälfte, ein Drittel")}; ${de("um 20 Prozent")} (sebanyak 20 peratus); ${de("sieben von zehn")}.</li>
        <li>Bahasa Jerman menulis perpuluhan dengan koma dan ribuan dengan titik: ${de("1.200 Jugendliche")}, ${de("41,5 Prozent")}.</li>
      </ul>
      <p>Pilihan yang lazim: ${de("Die Besucherzahlen haben sich erholt und das frühere Niveau übertroffen.")} Benar di sini. Perangkapnya: ${de("sind ständig gesunken")} (ia jatuh sekali sahaja) dan ${de("sind gleich geblieben")} (ia tidak pernah jatuh).</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 40 }, lit: 'low', look: {}, scene: 'trend',
    fig: "Satu kejatuhan, kemudian pemulihan",
  },
  {
    kicker: '3.4 · how an article is organized', title: "Cara sesebuah artikel dibina", sub: "pancingan, latar belakang, perkembangan, suara, kesimpulan",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Questions ask ${de("Wie ist der Artikel aufgebaut?")} or ${de("Welche Funktion hat der dritte Satz?")}</p>
      <p>An article written for Atlas (the street and the baker are hypothetical; the East Side Gallery is real):</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="de">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps back to 1990, when artists from all over the world painted a stretch of the Berlin Wall, now the East Side Gallery. Its function is not to teach you about Berlin; it gives the new mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${de("zuerst … dann … schließlich")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 30 }, lit: 'article', look: {}, scene: 'article',
    fig: "Setiap ayat dan tugasnya",
  },
  {
    kicker: '3.5 · literary text', title: "Sebuah teks sastera", sub: "Rilke, dan bentuk sebuah puisi",
    body: `
      <p class="lede">Teks Sastera ialah jenis tugasan membaca: sebuah puisi, sebuah cerita, sebuah adegan. Soalannya bertanya apa maknanya dan bagaimana ia dibina.</p>
      <p>Rainer Maria Rilke, dilahirkan di Prague pada 1875, menulis ini di Paris sekitar 1902, selepas memerhati seekor panther di zoo Jardin des Plantes:</p>
      ${verse(M.POEM.stanzas, M.POEM.who)}
      ${say(M.POEM.stanzas.flat().map(l => ['A', l]), "Dengar puisi itu", 'lecture')}
      <p>Strukturnya bergerak ke dalam, satu rangkap demi satu rangkap (merah dalam rajah):</p>
      <table class="data">${M.POEM.roles.map(([d, e], i) => `<tr><td>${i + 1}</td><td lang="de">${d}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Rangkap pertama membalikkan sangkar: bar seolah-olah melintasinya, bukan dia melintasi bar, sehingga ada ${de("tausend Stäbe")} dan di belakangnya ${de("keine Welt")}. Rangkap kedua menjadikan langkahannya tarian mengelilingi ${de("Mitte")} tempat kehendak yang besar berdiri kebas. Rangkap ketiga membiarkan satu imej masuk, dan ia mati di dalam hatinya. Baris terakhirnya lebih pendek satu kaki daripada yang lain: puisi itu berhenti mendadak, seperti imej itu.</p>
      <p>Soalan tentang puisi seperti ini:</p>
      <ul>
        <li>${de("Welches Stilmittel wird in Vers 3 und 4 verwendet?")} Pengulangan (${de("die Wiederholung")}: ${de("tausend Stäbe … tausend Stäben")}).</li>
        <li>${de("Was zeigt der Vergleich „wie ein Tanz von Kraft“?")} Kekuatan yang tiada tempat untuk dituju.</li>
        <li>Kosa kata sastera: ${de("der Vers")} (baris), ${de("die Strophe")} (rangkap), ${de("der Reim")}, ${de("die Stimmung")} (suasana), ${de("der Vergleich")} (simile).</li>
        <li>Ejaan lama biasa dalam teks lama: ${de('daß')} ialah ${de('dass')} hari ini.</li>
      </ul>`,
    cam: { target: [ST.poem - 1, 2.6, 0], az: -10, el: 16, dist: 42 }, lit: 'panther', look: {}, scene: 'poem',
    fig: "Bar, sebuah bulatan, sebuah imej",
  },
  {
    kicker: '3.6 · promotional material', title: "Sebuah poster", sub: "tajuk, butiran, dan seruan untuk bertindak",
    body: `
      <p class="lede">Bahan promosi dibuat untuk menyebabkan anda melakukan sesuatu. Strukturnya hampir selalu sama: tajuk yang menarik perhatian, butiran yang memberi maklumat, seruan untuk bertindak.</p>
      <p>Sebuah poster yang ditulis untuk Atlas (pasar itu hipotesis):</p>
      ${passage(M.POSTER.lines)}
      <p>Tajuk (biru) menamakan acara itu; baris 2 hingga 5 ialah fakta yang diperlukan pembaca (apa, bila, berapa harga, apa untuk kanak-kanak); baris ${M.POSTER.call + 1} (merah) ialah seruan untuk bertindak: ${de(M.POSTER.lines[M.POSTER.call])} Perhatikan bentuk rasmi ${de("Sie")}: poster Jerman yang menyapa orang dewasa yang tidak dikenali biasanya mengekalkan jarak itu, walaupun mesra.</p>
      <p>Soalan tentang poster menyasarkan khalayak (${de("An wen richtet sich das Plakat?")}: tukang dan keluarga di rantau itu), tujuan, butiran, dan inferens: ${de("Anmeldung nötig")} (pendaftaran diperlukan) mencadangkan bengkel kanak-kanak mempunyai tempat yang terhad. Dua singkatan yang perlu diketahui: ${de("e. V.")} (${de("eingetragener Verein")}, persatuan berdaftar) dan ${de("Uhr")} dengan jam 24 jam.</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "Apa yang poster minta anda lakukan",
  },
  {
    kicker: '3.7 · relative clauses', title: "Menggabungkan idea dengan der, die, das", sub: "kata ganti nama relatif, dan kata kerja di hujung",
    body: `
      <p class="lede">Use a variety of cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${de(M.REL.a)} ${de(M.REL.b)} In the figure the repeated ${de("der Maler")} gives way to the relative pronoun ${de('der')} (red), and the verb ${de('hat')} (red) slides to the end of its clause:</p>
      <p>${de(M.REL.joined)} (The painting is Albrecht Dürer’s self-portrait of 1500, now in the Alte Pinakothek in Munich.)</p>
      <p>Two rules make German relative clauses:</p>
      <ul>
        <li><b>The verb goes to the end.</b> A relative clause is a subordinate clause, so its conjugated verb stands last, after any participle or infinitive: ${de("…, der das Bild gemalt hat")}. A comma always opens it, and closes it if the sentence goes on.</li>
        <li><b>Gender and number from the noun; case from the clause.</b> The pronoun agrees with the noun it refers to (${de("der Maler")}: masculine singular) but takes the case of its job inside its own clause.</li>
      </ul>
      <table class="data"><tr><th></th><th>masc.</th><th>fem.</th><th>neut.</th><th>plural</th></tr>${M.RELATIVES.map(r => `<tr>${r.map((c, i) => i ? `<td lang="de">${c}</td>` : `<td>${c}</td>`).join('')}</tr>`).join('')}</table>
      <table class="data">${M.REL_EG.map(([a, b]) => `<tr><td lang="de">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric’s organization row counts relative pronouns among the cohesive devices that make a response easy to follow; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.6], az: 0, el: 46, dist: 48 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "Kata kerja meluncur ke hujung",
  },
  {
    kicker: '3.8 · comparisons', title: "Membandingkan", sub: "höher als, so hoch wie, am höchsten",
    body: `
      <p class="lede">Perbandingan ialah tatabahasa untuk menghuraikan seni: bangunan ini, gaya itu, dahulu dan sekarang.</p>
      <p>Dalam rajah, katedral (biru) berubah ketinggian di sebelah muzium, dan garisan merah menandakan ketinggian muzium:</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="de">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>Komparatif menambah ${de('-er')} dan menggunakan ${de('als')}: ${de("schöner als")}, ${de("moderner als")}. Banyak adjektif pendek turut menambah umlaut: ${de("alt, älter")}; ${de("groß, größer")}.</li>
        <li>Kesamaan: ${de("so … wie")}; ${de("nicht so … wie")} ialah cara sopan untuk menyatakan kurang.</li>
        <li>Superlatif: ${de("am … -sten")} selepas kata kerja (${de("Dieses Bild gefällt mir am besten")}), atau ${de("der, die, das … -ste")} sebelum kata nama (${de("das höchste Gebäude")}).</li>
        <li>Bentuk tak sekata: ${M.IRREG.map(([a, b, c]) => `${de(a)} → ${de(b)}, ${de(c)}`).join('; ')}.</li>
      </ul>
      <p>Satu contoh sebenar untuk diingat: ${de("Das Ulmer Münster ist höher als der Kölner Dom.")} Menara Ulm setinggi ${M.TOWERS.ulm} m, menara gereja tertinggi di dunia dari 1890 sehingga dilepasi Sagrada Família di Barcelona pada 2025; menara kembar Cologne setinggi ${M.TOWERS.koeln} m.</p>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "Lebih rendah, sama tinggi, lebih tinggi",
  },
  {
    kicker: '3.9 · register', title: "Register", sub: "seorang rakan, atau panel hakim",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a panel.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${de(r.form)})</td><td lang="de">${r.de}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.de, `Dengarkan: kepada ${r.who}`)).join(' ')}
      <p>The verbs, the pronouns and the possessives all move together: ${de("du kommst, dir, dein")} against ${de("Sie kommen, Ihnen, Ihr")}. Formal ${de("Sie")} and its forms are always capitalized, which is how you tell it from ${de('sie')} (she, they) in writing. To a group of friends, it is ${de('ihr')}: ${de("Kommt ihr zu meiner Präsentation?")}</p>
      <p>Your Project Presentation is a formal talk: open with ${de("Guten Tag")} or ${de("Heute möchte ich Ihnen … vorstellen")}, not ${de("Hallo Leute!")}. Avoid fillers (${de("ähm, halt, sozusagen")}); the delivery row of the rubric lists filler words among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "Jurangnya ialah ragam bahasa",
  },
  {
    kicker: '3.10 · research strategies', title: "Menyelidik projek", sub: "daripada sumber kepada faktor",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project topic is published in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic: ${de(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="de">${s}</td><td lang="de">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘the German-speaking world’, but brass bands in an Upper Austrian village, or Carnival (${de("die Fasnacht")}) in Basel.</li>
        <li><b>Pick three factors</b> the prompt can be explained by, and look for one specific example of each.</li>
        <li><b>Keep sources in German and note them</b> (${de("Laut einem Artikel aus …")}, ${de("In einem Interview erklärt …")}): you are asked to reference sources appropriately, and the presentation rubric wants examples drawn from research, not general knowledge.</li>
        <li><b>For each example, ask why</b>: the perspective behind the product or practice.</li>
      </ul>
      <p>Your Personalized Project Reference, an outline you submit through the AP Digital Portfolio by April 30, is the only thing you may look at while you present.</p>`,
    cam: { target: [ST.research + 1, 1.6, 0], az: 0, el: 22, dist: 54 }, lit: 'sources', look: {}, scene: 'research',
    fig: "Setiap sumber dikaitkan dengan satu faktor",
  },
  {
    kicker: '3.11 · the Project Presentation', title: "Pembentangan Projek", sub: `${M.PRES.prep} minit untuk bersedia, ${M.PRES.talk} untuk bercakap`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="de">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions (${de("Erstens … Außerdem … Zum Schluss …")}); <b>language control</b>, varied structures (relative clauses, comparisons, the verb in the right place) and culturally relevant expressions (${de("das Kulturerbe")}, ${de("die Tradition pflegen")}, ${de("Gänsehaut bekommen")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Guten Tag. Heute möchte ich Ihnen vorstellen, wie die Volksmusik die Identität einer Gemeinschaft in den Schweizer Alpen ausdrückt. Ich spreche über drei Faktoren: die Instrumente, die Lieder und die Feste.", "Dengarkan: satu pembukaan")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "Lima bahagian, mengikut susunan dituturkan",
  },
  {
    kicker: '3.12 · rate and intonation', title: "Rentak dan intonasi", sub: "cara pernyataan menjadi soalan",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points, and fluency 2 of the Q&amp;A’s.</p>
      <p>A German yes/no question usually puts the verb first (${de("Kommst du zum Konzert?")}) and rises at the end. In speech the same rise can turn a statement into a question with no change of word order. In the figure the syllables rise and fall with the voice: ${de(M.TONE.forms[0])} falls at the end; ${de(M.TONE.forms[1])} rises on the last syllable (red), checking or surprised.</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "Dengarkan: soalan" : "Dengarkan: pernyataan")).join(' ')}
      <ul>
        <li>Questions with a question word (${de("Wo …? Warum …?")}) usually fall, like statements.</li>
        <li>In a list, the voice rises on each item and falls on the last: ${de("die Instrumente, die Lieder und die Feste")}.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
        <li><b>Long words</b>: German compounds (${de("Kunsthandwerkermarkt")}) are said as one word with one main stress, on the first part. Practice your opening and transitions aloud until they flow.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 34 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "Nada, suku kata demi suku kata",
  },
  {
    kicker: '3.13 · word stress', title: "Tekanan perkataan", sub: "batang, kata pinjaman, awalan",
    body: `
      <p class="lede">Clear pronunciation (the delivery row) depends on putting the stress where a German ear expects it. German writes no accent marks, so the rules have to be learned.</p>
      <p>The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="de">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "Dengar")}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Native words</b> stress the stem, usually the first syllable: ${de("Bilder, malen, Maler, Farbe")}.</li>
        <li><b>Unstressed prefixes</b> never take the stress: ${de("be-, ge-, er-, ver-, zer-, ent-, emp-")}: ${de("beschreiben, gemalt, verstehen")}.</li>
        <li><b>Separable prefixes</b> always do: ${de("ausstellen, anfangen, vorstellen")}. So ${de("die Ausstellung")} (exhibition) is stressed on ${de('Aus-')}.</li>
        <li><b>Loanwords</b> often keep their stress late: ${de("Museum, Theater, Konzert, Musik, Skulptur")}; and endings like ${de("-ei, -ie, -tion, -ur")} are stressed: ${de("Malerei, Galerie, Tradition, Kultur")}.</li>
      </ul>
      <p>Two sounds that change meaning: the umlauts (${de('schon')} already, ${de('schön')} beautiful) and the length of a vowel (${de("Stadt")} city, short; ${de("Staat")} state, long).</p>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 32 }, lit: 'w1', look: {}, scene: 'stress',
    fig: "Suku kata bertekanan, perkataan demi perkataan",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Eropah Tengah sebagai relief kertas. Liechtenstein dan Luxembourg, tempat bahasa Jerman juga rasmi, terlalu kecil untuk jubin peta ini.", facts: () => [["tempat ditanda", `${M.SITES.length}`]] },
  dach: { text: "Jerman, Austria dan Switzerland: bahasa Jerman ialah bahasa rasmi di ketiga-tiganya (di Switzerland bersama bahasa Perancis, Itali dan Romansh).", facts: () => [['countries', "Deutschland, Österreich, die Schweiz"]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.de}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one activity could be named, so the bars add to more than 100%.`, facts: () => S.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "Opera: bar yang paling rendah, yang dianggap laporan itu mengejutkan di Vienna pula.", facts: () => [[S[M.CHART_KEY][0], `${S[M.CHART_KEY][1]}%`]] },
  radio: { text: "Sumber audio: seorang wartawan dan seorang pendengar muda, ditulis untuk Atlas, disuarakan dalam bahasa Jerman Austria.", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "Tahun aliran itu berpatah: titik terendah, selepas itu setiap tahun meningkat.", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["kembali melebihi " + T.years[0], String(T.years[up])]] },
  article: { text: "Sebuah artikel yang ditulis untuk Atlas, ayat demi ayat: apa yang dilakukan oleh setiap satu.", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "Rilke, Der Panther: tiga rangkap, setiap satu empat baris, berima abab, bergerak daripada pandangan kepada langkahan kepada hati.", facts: s => { const k = M.turn(s, 'poem', 3).k; return [[`stanza ${k + 1}`, M.POEM.roles[k][0]]]; } },
  cage: { text: "Bar, yang seolah-olah melintasinya: “als ob es tausend Stäbe gäbe”.", facts: () => [['poem', "Neue Gedichte, 1907"]] },
  panther: { text: "Panther yang berlegar mengelilingi satu pusat tempat kehendak yang besar berdiri kebas; sesekali satu imej masuk, dan mati di dalam hatinya.", facts: s => [['now', M.POEM.roles[M.turn(s, 'poem', 3).k][1]]] },
  poster: { text: "Sebuah poster yang ditulis untuk Atlas: tajuk, butiran, seruan untuk bertindak.", facts: () => [["seruan untuk bertindak", M.POSTER.lines[M.POSTER.call]]] },
  first: { text: "Ayat pertama: ia menamakan pelukis, kata nama yang akan dirujuk semula oleh kata ganti nama relatif.", facts: () => [['', M.REL.a]] },
  joined: { text: "Satu ayat dengan klausa relatif: der merujuk semula kepada der Maler, dan kata kerja terkonjugasi ke hujung.", facts: s => [['now', M.relU(M.U(s, 'rel')).go > 0.5 ? M.REL.joined : M.REL.b]] },
  towers: { text: "Sebuah muzium hipotetikal (kiri) dan katedral (kanan).", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "Ketinggian muzium, dibawa merentasi: di bawah puncak katedral, niedriger als; sama aras, so hoch wie; di atas, höher als.", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "Laras bahasa sebagai jarak: du untuk seorang rakan, Sie untuk sebuah panel.", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.de]]; } },
  sources: { text: `Penyelidikan untuk topik latihan: ${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `Pembentangan dalam lima bahagian: ${M.PRES.talk} minit, sekurang-kurangnya ${M.PRES.factors} faktor.`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "Perkataan yang sama sebagai pernyataan dan soalan: hanya nada suku kata terakhir yang berbeza.", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
};
