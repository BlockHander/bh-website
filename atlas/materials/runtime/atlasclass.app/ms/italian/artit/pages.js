// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Collodi's opening of Pinocchio, quoted verbatim (source in model.js), all set inside lang="it" so
// translation leaves it alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ms/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "Dengar") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (lines, who) => `<blockquote lang="it">${lines.join('<br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed();

export const PAGES = [
  {
    kicker: "Bab 3", title: "Seni dan kreativiti", sub: "apa yang dihasilkan sesebuah masyarakat, dan apa yang dikatakannya",
    body: `
      <p class="lede">Unit 3 bertanya bagaimana seni membentuk kehidupan seharian, bagaimana ia mencerminkan dan mencabar perspektif sesuatu budaya, bagaimana komuniti menghargainya, dan bagaimana ia merakam sejarah.</p>
      <p>Rajah menandakan enam tempat warisan seni di Itali dan Switzerland berbahasa Itali:</p>
      <ul>${M.SITES.map(s => `<li>${it(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>Konteks unit ini ialah seni bina, warisan seni, keindahan dan estetika, fesyen dan reka bentuk, kesusasteraan, serta seni visual dan persembahan. Soalan penting unit ini, dalam bahasa Itali CED: ${it("In che modo l’arte e la creatività influiscono sulla vita quotidiana?")} dan ${it("In che modo l’arte sfida e rispecchia le prospettive di una cultura?")}</p>
      <p>Unit ini penting dua kali. Kemahiran membacanya (data, aliran, cara sesuatu teks dibina) merentasi keseluruhan bahagian aneka pilihan. Dan kemahiran bertuturnya (daftar bahasa, penyelidikan, kadar) ialah kemahiran yang dinilai dalam Pembentangan Projek: bab ini berakhir dengan membina satu pembentangan.</p>`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 64, dist: 62 }, lit: 'colosseo', look: {}, scene: 'map',
    fig: "Enam tempat warisan seni",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "Alat muzik sebagai produk", sub: "biola, bengkel, dan mengapa semuanya penting",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has; a musical instrument is art you can hold.</p>
      <p>The figure builds one example from Cremona, in Lombardy:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${it(p.it)}): ${p.eg}.</li>`).join('')}</ul>
      <p>Cremona’s workshops gave the world the violins of the Amati family and of Antonio Stradivari, and the city still has dozens of makers (${it('liutai')}) working by hand. In ${M.VIOLIN.year} UNESCO added ${it("il saper fare liutario di Cremona")}, the traditional violin craftsmanship of Cremona, to its list of the intangible cultural heritage of humanity. That listing is evidence of a perspective: the knowledge in the makers’ hands is treated as something to protect, not only the instruments they make.</p>
      <p>This is the move the presentation rubric rewards. ‘The violin is made of wood’ describes a product. ‘Makers train apprentices in the workshop for years’ adds a practice. ‘The craft was listed as heritage, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("A Cremona i liutai costruiscono ancora i violini a mano, come nelle botteghe di Stradivari.", "Dengar: satu ayat tentang Cremona")}`,
    cam: { target: [ST.ppp, 1.4, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Alat muzik yang berdiri di atas sebuah perspektif",
  },
  {
    kicker: '3.2 · data points', title: "Membaca data", sub: "sebuah carta dan laporan yang membincangkannya",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="it">${M.SURVEY.title}</th><th>%</th></tr>${M.SURVEY.rows.map(([k, v]) => `<tr><td lang="it">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas):</p>
      ${say(M.REPORT, "Dengar laporan itu", 'report')}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${it("Quale percentuale di giovani ascolta il rock?")} (${M.SURVEY.rows[2][1]}%).</li>
        <li><b>A comparison</b>: the report says pop and rap are ${it("quasi alla pari")}, and the chart shows why: ${M.SURVEY.rows[0][1]}% against ${M.SURVEY.rows[1][1]}%, a gap of ${M.SURVEY.rows[0][1] - M.SURVEY.rows[1][1]} points.</li>
        <li><b>What the numbers don’t say</b>: the chart puts opera (red) at ${M.SURVEY.rows[M.CHART_KEY][1]}%; only the voice tells you young people know it through their families. A question that asks about both sources wants both halves.</li>
      </ul>
      <p>Respondents could choose more than one genre, so the bars add to more than 100%: read each as a share of all those asked. (Opera is no small thing in Italy: in 2023 UNESCO listed the practice of opera singing in Italy as intangible heritage.)</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Bar yang dibicarakan oleh laporan itu",
  },
  {
    kicker: '3.3 · patterns and trends', title: "Corak dan aliran", sub: "apa yang berubah, dan bila ia berpusing",
    body: `
      <p class="lede">Aliran ialah arah banyak titik data bersama-sama. Soalan aliran bertanya ke arah mana, bila ia berbalik, dan sebanyak mana.</p>
      <p>Rajah menunjukkan enam tahun pengunjung sebuah muzium bandar, dalam ribuan (andaian):</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>Bacalah ia sebagai cerita yang ada titik perubahan. Pengunjung jatuh daripada ${T.v[0]} ribu kepada ${T.v[lo]} ribu pada ${T.years[lo]} (merah), kemudian meningkat setiap tahun selepas itu, melepasi paras ${T.years[0]} pada ${T.years[up]}.</p>
      <p>Bahasa Itali untuk aliran wajar dipelajari sebagai satu set:</p>
      <ul>
        <li>${it("aumentare, salire, crescere")} (naik); ${it("diminuire, scendere, calare")} (turun); ${it("rimanere stabile")} (kekal stabil).</li>
        <li>${it("raggiungere il punto più alto / più basso")} (memuncak / mencecah paras terendah); ${it('superare')} (melepasi); ${it('riprendersi')} (pulih).</li>
        <li>${it("il doppio, la metà, un terzo")}; ${it("del 20%")} (sebanyak 20%); ${it("sette su dieci")} (tujuh daripada sepuluh).</li>
      </ul>
      <p>Pilihan biasa: ${it("Il numero dei visitatori si è ripreso e ha superato il livello precedente.")} Benar di sini. Perangkapnya: ${it("è diminuito costantemente")} (ia jatuh sekali sahaja) dan ${it("è rimasto stabile")} (ia tidak pernah berlaku).</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: "Satu kejatuhan, kemudian pemulihan",
  },
  {
    kicker: '3.4 · how an article is organized', title: "Cara sesebuah artikel dibina", sub: "pancingan, latar belakang, perkembangan, suara, kesimpulan",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Questions ask ${it("Come è organizzato l’articolo?")} or ${it("Qual è la funzione della terza frase?")}</p>
      <p>An article written for Atlas (the mural and Marta are hypothetical; Orgosolo is real):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="it">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps sideways to Orgosolo, a town in the mountains of Sardinia whose house walls have carried murals since the late 1960s, telling the town’s history and its struggles. Its function is not to teach you about Sardinia; it gives the new mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${it("prima… poi… infine")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 32 }, lit: 'article', look: {}, scene: 'article',
    fig: "Setiap ayat dan tugasnya",
  },
  {
    kicker: '3.5 · literary text', title: "Sebuah teks sastera", sub: "Collodi, dan bentuk sebuah permulaan",
    body: `
      <p class="lede">Teks Sastera ialah jenis tugasan membaca: sebuah puisi, cerita, atau adegan. Soalan bertanya apa maksudnya dan bagaimana ia dibina.</p>
      ${verse(M.POEM.lines, M.POEM.who)}
      <p>(“Pada suatu masa dahulu ada… ‘Seorang raja!’ kata pembaca kecil saya serta-merta. Tidak, anak-anak, kamu silap. Pada suatu masa dahulu ada sepotong kayu. Bukan kayu yang halus, hanya sebatang kayu biasa dari longgokan kayu api, jenis yang dimasukkan ke dalam dapur dan pendiang api pada musim sejuk untuk menyalakan api dan menghangatkan bilik.”)</p>
      ${say(M.POEM.lines.slice(0, 3).map(l => ['A', l.replace(/^— /, '')]), "Dengar permulaannya", 'lecture')}
      <p>Carlo Collodi (nama pena Carlo Lorenzini, dari Florence) menerbitkan <i>Pinocchio</i> sebagai buku pada 1883. Baris-baris pembukaannya dibina sebagai <b>pembalikan</b>, dilukis dalam rajah sebagai langkah-langkah: rumus dongeng ${it("C’era una volta")} membina satu jangkaan (biru), pembaca bayangan melengkapkannya dengan seorang raja, dan pencerita membalikkannya (merah): bukan raja, tetapi sepotong kayu, dan yang biasa-biasa sahaja.</p>
      <p>Soalan tentang petikan seperti ini:</p>
      <ul>
        <li>${it("Che cosa si aspettano i lettori all’inizio?")} Permulaan sebuah dongeng, dengan seorang raja.</li>
        <li>${it("Qual è l’effetto della frase «No, ragazzi, avete sbagliato»?")} Ia mengejutkan pembaca dan menjadikan pencerita suara yang jenaka yang bercakap terus kepada kanak-kanak.</li>
        <li>Kosa kata sastera: ${it("il narratore")}, ${it("il racconto")}, ${it("il tono")}, ${it("la metafora")}, ${it("il verso")} (satu baris puisi), ${it("la strofa")} (stanza).</li>
      </ul>`,
    cam: { target: [ST.poem + 1, 2.3, 0], az: -6, el: 8, dist: 30 }, lit: 'climb', look: {}, scene: 'poem',
    fig: "Satu jangkaan, kemudian satu pembalikan",
  },
  {
    kicker: '3.6 · promotional material', title: "Sebuah poster", sub: "tajuk, butiran, dan seruan untuk bertindak",
    body: `
      <p class="lede">Bahan promosi dibina untuk membuat anda melakukan sesuatu. Strukturnya hampir selalu sama: tajuk yang menarik perhatian, butiran yang memberi maklumat, seruan untuk bertindak.</p>
      <p>Sebuah poster yang ditulis untuk Atlas (festival itu rekaan):</p>
      ${passage(M.POSTER.lines)}
      <p>Tajuk (biru) menamakan acara; baris 3 hingga 5 ialah fakta yang pembaca perlukan (bila, di mana, berapa, apa untuk kanak-kanak); baris ${M.POSTER.call + 1} (merah) ialah seruan untuk bertindak: ${it(M.POSTER.lines[M.POSTER.call])} Perhatikan ${it('tu')} tidak rasmi (${it("Suoni…? Iscriviti!")}): poster itu bercakap kepada jirannya seperti kepada kawan.</p>
      <p>Soalan tentang poster menyentuh khalayak (${it("A chi si rivolge?")}: pemuzik dan keluarga kejiranan), tujuan, butiran, dan inferens: ${it("fino a esaurimento posti")} (sehingga semua tempat penuh) membayangkan bahawa tiba awal adalah bijak.</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "Apa yang poster minta anda lakukan",
  },
  {
    kicker: '3.7 · relative pronouns', title: "Menggabungkan idea dengan che", sub: "kata ganti relatif sebagai kohesi",
    body: `
      <p class="lede">Use cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${it(M.REL.a)} ${it(M.REL.b)} In the figure the repeated ${it("Artemisia Gentileschi")} (red) gives way to ${it('che')} (red), and the second sentence becomes a clause (blue) inside the first:</p>
      <p>${it(M.REL.joined.join(' '))}</p>
      <p>(The verbs are in the ${it("passato remoto")}, the tense of history and biography: ${it('nacque')}, was born; ${it('dipinse')}, painted.)</p>
      <table class="data">${M.RELATIVES.map(([r, e, x]) => `<tr><td lang="it">${r}</td><td>${e}</td><td lang="it">${x}</td></tr>`).join('')}</table>
      <ul>
        <li>${it("Che")} covers most cases, people and things alike, but never after a preposition: there Italian uses ${it('cui')} (${it("la città in cui vivo")}, ${it("l’amico a cui scrivo")}).</li>
        <li>${it("Quello che")} or ${it("ciò che")} refers to an idea, not a noun: ${it("Quello che mi ha sorpreso è il colore.")}</li>
        <li>In ${it("il cui")} the article agrees with what is owned, not with the owner: ${it("un artista le cui opere")}.</li>
      </ul>
      <p>The rubric’s organization row names relative pronouns among the cohesive devices that make a response easy to follow; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.4], az: 0, el: 46, dist: 66 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "Dua ayat menjadi satu",
  },
  {
    kicker: '3.8 · transitions', title: "Peralihan", sub: "perkataan yang memberitahu pendengar ke mana anda menuju",
    body: `
      <p class="lede">Peralihan ialah papan tanda: setiap satu memberitahu pendengar bagaimana idea seterusnya berkaitan dengan yang lalu. Papan itu mengumpulkannya mengikut tugas, satu baris pada satu masa.</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="it">${t.it.join(', ')}</td></tr>`).join('')}</table>
      <p>Dua peringatan:</p>
      <ul>
        <li>${it("Anche se")} menyambung klausa di dalam satu ayat (${it("Anche se è caro, ne vale la pena.")}); ${it('tuttavia')} biasanya memulakan ayat baharu selepas noktah atau koma bernoktah.</li>
        <li>${it("Poiché")} memberi sebab; ${it('perciò')} dan ${it('quindi')} memberi akibat selepasnya.</li>
      </ul>
      <p>Untuk pembentangan, tambahkan peralihan yang menstruktur sesebuah ucapan: ${it("Prima di tutto…")}, ${it("Un altro fattore importante è…")}, ${it('Infine…')}, ${it("Per concludere…")}. Apabila dituturkan, ia melakukan apa yang dilakukan oleh perenggan pada kertas.</p>
      ${one("Prima di tutto, la musica riflette la storia della comunità. Inoltre, unisce diverse generazioni. Tuttavia, oggi deve competere con altri generi.", "Dengarkan: peralihan dalam sebuah ucapan")}`,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: "Peralihan, satu tugas pada satu masa",
  },
  {
    kicker: '3.9 · comparisons', title: "Membandingkan", sub: "più, meno dan come",
    body: `
      <p class="lede">Perbandingan ialah tatabahasa untuk menghuraikan seni: bangunan ini, gaya itu, dahulu dan kini.</p>
      <p>Dalam rajah, katedral (biru) berubah ketinggian di sebelah muzium, dan garisan merah menandakan ketinggian muzium:</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="it">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>Ketaksamaan: ${it("più / meno + kata sifat + di")} sebelum kata nama atau kata ganti nama, yang bercantum dengan kata sandangnya (${it("del duomo, della chiesa")}); ${it('che')} apabila anda membandingkan dua kata sifat, kata kerja atau frasa (${it("più bello che utile")}, ${it("più a Roma che a Milano")}).</li>
        <li>Kesamaan: ${it('come')} atau ${it("tanto … quanto")}: ${it("alto come il duomo")}, ${it("tanto alto quanto il duomo")}.</li>
        <li>Superlatif: ${it("il / la / i / le + più + kata sifat + di")}: ${it("l’opera più famosa del museo")}.</li>
        <li>Empat bentuk tak sekata di samping yang sekata: ${M.IRREG.map(([a, b, c]) => `${it(a)} → ${it(b)}, ${it(c)}`).join('; ')}. Untuk kata keterangan, ${it("bene → meglio")}, ${it("male → peggio")}.</li>
      </ul>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "Lebih tinggi, sama tinggi, kurang tinggi",
  },
  {
    kicker: '3.10 · register', title: "Register", sub: "seorang rakan, atau panel hakim",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a panel.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="it">${r.it}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.it, `Dengarkan: kepada ${r.who}`)).join(' ')}
      <p>The verbs, the pronouns and the vocabulary all move together. To one listener you would choose between ${it('tu')} and ${it("Lei")}; to a group, ${it('voi')} serves friends and a formal audience alike, and the formality is carried by the greeting and the words around it.</p>
      <p>Your Project Presentation is a formal talk to an audience: open with ${it("Buongiorno")} or ${it("Oggi vi presento…")}, not ${it("Ciao ragazzi!")} Avoid slang and fillers (${it("tipo, cioè, boh")}); the delivery row of the rubric lists filler words among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "Jurangnya ialah ragam bahasa",
  },
  {
    kicker: '3.11 · research strategies', title: "Menyelidik projek", sub: "daripada sumber kepada faktor",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project gives you a packet of 6–8 source materials in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic: ${it(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="it">${s}</td><td lang="it">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘Italy’, but Naples and its song, Sardinia and its choirs, or Ticino, or Italian Americans in one city.</li>
        <li><b>Pick three factors</b> the prompt can be explained by, and look for one specific example of each.</li>
        <li><b>Keep sources in Italian and note them</b> (${it("Secondo un articolo di…")}): you are asked to reference sources appropriately, and the presentation rubric wants examples drawn from research, not from general knowledge.</li>
        <li><b>For each example, ask why</b>: the perspective behind the product or practice.</li>
      </ul>
      <p>Your Personalized Project Reference, an outline you submit by April 30, is the only thing you may look at while you present.</p>`,
    cam: { target: [ST.research, 1.6, 0], az: 0, el: 22, dist: 42 }, lit: 'sources', look: {}, scene: 'research',
    fig: "Setiap sumber dikaitkan dengan satu faktor",
  },
  {
    kicker: '3.12 · the Project Presentation', title: "Pembentangan Projek", sub: `${M.PRES.prep} minit untuk bersedia, ${M.PRES.talk} untuk bercakap`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="it">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${it("il patrimonio")}, ${it("la tradizione orale")}, ${it("mi viene la pelle d’oca")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Buongiorno. Oggi vi presento come la canzone napoletana esprime l’identità di una comunità. Parlerò di tre fattori: gli strumenti, i testi delle canzoni e le feste.", "Dengarkan: satu pembukaan")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "Lima bahagian, mengikut susunan dituturkan",
  },
  {
    kicker: '3.13 · rate and intonation', title: "Rentak dan intonasi", sub: "cara pernyataan menjadi soalan",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points, and fluency 2 of the Q&amp;A’s.</p>
      <p>In Italian a yes/no question has exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${it(M.TONE.forms[0])} falls at the end; ${it(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "Dengarkan: soalan" : "Dengarkan: pernyataan")).join(' ')}
      <ul>
        <li>Questions with a question word (${it("Dove…? Perché…?")}) usually fall, like statements.</li>
        <li>The tune is regional. In much of the South, in Naples or Bari, a yes/no question often climbs to a peak and then falls at the end: listen to the whole contour, not only the last syllable.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
        <li><b>Double consonants</b> are held a little longer (${it('anno')}, not ${it('ano')}); in a calm pace you have time to say them.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 38 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "Nada, suku kata demi suku kata",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Itali dan Switzerland berbahasa Itali dalam relief kertas.", facts: () => [["tempat ditandakan", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.it}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one genre could be chosen, so the bars add to more than 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "Opera: bar kedua paling rendah, yang diterangkan oleh laporan melalui ingatan keluarga.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "Sumber audio: seorang wartawan dan seorang pendengar muda, ditulis untuk Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "Tahun aliran itu berpatah: titik terendah, selepas itu setiap tahun meningkat.", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["kembali melebihi " + T.years[0], String(T.years[up])]] },
  article: { text: "Sebuah artikel yang ditulis untuk Atlas, ayat demi ayat: apa yang dilakukan oleh setiap satu.", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "Collodi, permulaan Pinocchio: rumus dongeng, satu tekaan, dan satu pembalikan.", facts: () => [['lines', `${M.POEM.lines.length}`], ['device', "jangkaan dan pembalikan"]] },
  climb: { text: "Pembalikan: dua baris membina jangkaan tentang seorang raja (biru); dua baris seterusnya menyampaikan sepotong kayu (merah).", facts: s => [["baris ditunjukkan", `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.lines.length}`]] },
  poster: { text: "Sebuah poster yang ditulis untuk Atlas: tajuk, butiran, seruan untuk bertindak.", facts: () => [["seruan untuk bertindak", M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: "Satu ayat dengan klausa relatif: che menggantikan subjek yang berulang.", facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: "Ayat kedua. Subjeknya mengulang subjek ayat pertama, jadi ia boleh menjadi klausa relatif.", facts: () => [['', M.REL.b]] },
  transitions: { text: "Peralihan dikumpulkan mengikut tugas.", facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.it.join(', ')]]; } },
  towers: { text: "Sebuah muzium hipotetikal (kiri) dan katedral (kanan).", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "Ketinggian muzium, dibawa merentas: di atasnya, più alto; setara, alto come; di bawahnya, meno alto.", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "Daftar bahasa sebagai jarak: tu untuk kawan, voi yang rasmi untuk panel.", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.it]]; } },
  sources: { text: `Penyelidikan untuk topik latihan: ${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `Pembentangan dalam lima bahagian: ${M.PRES.talk} minit, sekurang-kurangnya ${M.PRES.factors} faktor.`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "Perkataan yang sama sebagai pernyataan dan soalan: hanya nada suku kata terakhir yang berbeza.", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};
