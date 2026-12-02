// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Collodi's opening of Pinocchio, quoted verbatim (source in model.js), all set inside lang="it" so
// translation leaves it alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/id/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "Dengarkan") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (lines, who) => `<blockquote lang="it">${lines.join('<br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed();

export const PAGES = [
  {
    kicker: "Bab 3", title: "Seni dan kreativitas", sub: "apa yang dibuat suatu komunitas, dan apa yang dikatakannya",
    body: `
      <p class="lede">Unit 3 menanyakan bagaimana seni membentuk kehidupan sehari-hari, bagaimana seni mencerminkan dan menantang sudut pandang suatu budaya, bagaimana komunitas menghargainya, dan bagaimana seni merekam sejarah.</p>
      <p>Figur ini menandai enam tempat warisan seni di Italia dan Swiss berbahasa Italia:</p>
      <ul>${M.SITES.map(s => `<li>${it(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>Konteks unit ini adalah arsitektur, warisan seni, keindahan dan estetika, mode dan desain, sastra, serta seni rupa dan seni pertunjukan. Pertanyaan esensialnya, dalam bahasa Italia versi CED: ${it("In che modo l’arte e la creatività influiscono sulla vita quotidiana?")} dan ${it("In che modo l’arte sfida e rispecchia le prospettive di una cultura?")}</p>
      <p>Unit ini penting dua kali. Keterampilan membacanya (data, tren, cara sebuah teks disusun) muncul di seluruh bagian pilihan ganda. Dan keterampilan berbicaranya (register, riset, tempo) adalah yang dinilai pada Project Presentation: bab ini ditutup dengan membuatnya.</p>
`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 64, dist: 62 }, lit: 'colosseo', look: {}, scene: 'map',
    fig: "Enam tempat warisan seni",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "Sebuah alat musik sebagai produk", sub: "biola, bengkel, dan mengapa keduanya penting",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has; a musical instrument is art you can hold.</p>
      <p>The figure builds one example from Cremona, in Lombardy:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${it(p.it)}): ${p.eg}.</li>`).join('')}</ul>
      <p>Cremona’s workshops gave the world the violins of the Amati family and of Antonio Stradivari, and the city still has dozens of makers (${it('liutai')}) working by hand. In ${M.VIOLIN.year} UNESCO added ${it("il saper fare liutario di Cremona")}, the traditional violin craftsmanship of Cremona, to its list of the intangible cultural heritage of humanity. That listing is evidence of a perspective: the knowledge in the makers’ hands is treated as something to protect, not only the instruments they make.</p>
      <p>This is the move the presentation rubric rewards. ‘The violin is made of wood’ describes a product. ‘Makers train apprentices in the workshop for years’ adds a practice. ‘The craft was listed as heritage, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("A Cremona i liutai costruiscono ancora i violini a mano, come nelle botteghe di Stradivari.", "Dengarkan: satu kalimat tentang Cremona")}`,
    cam: { target: [ST.ppp, 1.4, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Sebuah alat musik yang berdiri di atas cara pandang",
  },
  {
    kicker: '3.2 · data points', title: "Membaca data", sub: "sebuah bagan dan laporan yang membahasnya",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="it">${M.SURVEY.title}</th><th>%</th></tr>${M.SURVEY.rows.map(([k, v]) => `<tr><td lang="it">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas):</p>
      ${say(M.REPORT, "Dengarkan laporannya", 'report')}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${it("Quale percentuale di giovani ascolta il rock?")} (${M.SURVEY.rows[2][1]}%).</li>
        <li><b>A comparison</b>: the report says pop and rap are ${it("quasi alla pari")}, and the chart shows why: ${M.SURVEY.rows[0][1]}% against ${M.SURVEY.rows[1][1]}%, a gap of ${M.SURVEY.rows[0][1] - M.SURVEY.rows[1][1]} points.</li>
        <li><b>What the numbers don’t say</b>: the chart puts opera (red) at ${M.SURVEY.rows[M.CHART_KEY][1]}%; only the voice tells you young people know it through their families. A question that asks about both sources wants both halves.</li>
      </ul>
      <p>Respondents could choose more than one genre, so the bars add to more than 100%: read each as a share of all those asked. (Opera is no small thing in Italy: in 2023 UNESCO listed the practice of opera singing in Italy as intangible heritage.)</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Batang yang dibicarakan laporan",
  },
  {
    kicker: '3.3 · patterns and trends', title: "Pola dan tren", sub: "apa yang berubah, dan kapan berbalik",
    body: `
      <p class="lede">Tren adalah arah dari banyak titik data secara bersama-sama. Soal tren menanyakan ke arah mana, kapan berbalik, dan seberapa besar.</p>
      <p>Figur ini menunjukkan enam tahun pengunjung sebuah museum kota, dalam ribuan (hipotetis):</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>Bacalah sebagai cerita dengan titik balik. Pengunjung turun dari ${T.v[0]} ribu menjadi ${T.v[lo]} ribu pada ${T.years[lo]} (merah), lalu naik setiap tahun setelahnya, melampaui level ${T.years[0]} pada ${T.years[up]}.</p>
      <p>Bahasa Italia untuk tren layak dipelajari sebagai satu set:</p>
      <ul>
        <li>${it("aumentare, salire, crescere")} (naik); ${it("diminuire, scendere, calare")} (turun); ${it("rimanere stabile")} (bertahan stabil).</li>
        <li>${it("raggiungere il punto più alto / più basso")} (mencapai puncak / mencapai titik terendah); ${it('superare')} (melampaui); ${it('riprendersi')} (pulih).</li>
        <li>${it("il doppio, la metà, un terzo")}; ${it("del 20%")} (sebesar 20%); ${it("sette su dieci")} (tujuh dari sepuluh).</li>
      </ul>
      <p>Pilihan yang khas: ${it("Il numero dei visitatori si è ripreso e ha superato il livello precedente.")} Benar di sini. Jebakannya: ${it("è diminuito costantemente")} (turunnya hanya sekali) dan ${it("è rimasto stabile")} (tidak pernah).</p>
`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: "Turun, lalu pulih",
  },
  {
    kicker: '3.4 · how an article is organized', title: "Cara sebuah artikel dibangun", sub: "pembuka, latar belakang, pengembangan, suara, kesimpulan",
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
    fig: "Setiap kalimat dan tugasnya",
  },
  {
    kicker: '3.5 · literary text', title: "Sebuah teks sastra", sub: "Collodi, dan bentuk sebuah pembukaan",
    body: `
      <p class="lede">Literary Text adalah jenis tugas membaca: sebuah puisi, cerita, atau adegan. Soalnya menanyakan apa maknanya dan bagaimana ia disusun.</p>
      ${verse(M.POEM.lines, M.POEM.who)}
      <p>(“Pada suatu ketika ada… ‘Seorang raja!’ kata pembaca-pembaca kecilku seketika. Bukan, anak-anak, kalian salah. Pada suatu ketika ada sepotong kayu. Bukan kayu mewah, hanya kayu bakar biasa dari tumpukan kayu, jenis yang di musim dingin dimasukkan ke tungku dan perapian untuk menyalakan api dan menghangatkan ruangan.”)</p>
      ${say(M.POEM.lines.slice(0, 3).map(l => ['A', l.replace(/^— /, '')]), "Dengarkan pembukaannya", 'lecture')}
      <p>Carlo Collodi (nama pena Carlo Lorenzini, dari Florence) menerbitkan <i>Pinocchio</i> sebagai buku pada 1883. Baris-baris pertamanya disusun sebagai <b>pembalikan</b>, digambar di figur sebagai langkah-langkah: rumus dongeng ${it("C’era una volta")} membangun sebuah harapan (biru), pembaca bayangan menyelesaikannya dengan seorang raja, dan sang narator membaliknya (merah): bukan raja, melainkan sepotong kayu, dan hanya kayu biasa pula.</p>
      <p>Soal untuk bacaan seperti ini:</p>
      <ul>
        <li>${it("Che cosa si aspettano i lettori all’inizio?")} Pembukaan sebuah dongeng, dengan seorang raja.</li>
        <li>${it("Qual è l’effetto della frase «No, ragazzi, avete sbagliato»?")} Hal itu mengejutkan pembaca dan menjadikan narator suara yang jenaka yang berbicara langsung kepada anak-anak.</li>
        <li>Kosakata sastra: ${it("il narratore")}, ${it("il racconto")}, ${it("il tono")}, ${it("la metafora")}, ${it("il verso")} (satu baris puisi), ${it("la strofa")} (bait).</li>
      </ul>
`,
    cam: { target: [ST.poem + 1, 2.3, 0], az: -6, el: 8, dist: 30 }, lit: 'climb', look: {}, scene: 'poem',
    fig: "Sebuah harapan, lalu pembalikan",
  },
  {
    kicker: '3.6 · promotional material', title: "Sebuah poster", sub: "judul, rincian, dan ajakan bertindak",
    body: `
      <p class="lede">Materi promosi dibuat agar kamu melakukan sesuatu. Strukturnya hampir selalu sama: judul yang menarik perhatian, rincian yang menginformasikan, ajakan bertindak.</p>
      <p>Sebuah poster yang ditulis untuk Atlas (festivalnya hipotetis):</p>
      ${passage(M.POSTER.lines)}
      <p>Judul (biru) menyebut acaranya; baris 3 sampai 5 adalah fakta yang dibutuhkan pembaca (kapan, di mana, berapa, apa untuk anak-anak); baris ${M.POSTER.call + 1} (merah) adalah ajakan bertindak: ${it(M.POSTER.lines[M.POSTER.call])} Perhatikan ${it('tu')} yang informal (${it("Suoni…? Iscriviti!")}): poster itu berbicara kepada tetangganya seperti kepada teman.</p>
      <p>Soal tentang poster menanyakan audiens (${it("A chi si rivolge?")}: musisi dan keluarga di lingkungan itu), tujuan, rincian, dan inferensi: ${it("fino a esaurimento posti")} (sampai tempat penuh) menyiratkan bahwa datang lebih awal itu bijak.</p>
`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "Apa yang diminta poster dari kamu",
  },
  {
    kicker: '3.7 · relative pronouns', title: "Menggabungkan gagasan dengan che", sub: "kata ganti relatif sebagai kohesi",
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
    fig: "Dua kalimat menjadi satu",
  },
  {
    kicker: '3.8 · transitions', title: "Transisi", sub: "kata yang memberi tahu pendengar ke mana kamu menuju",
    body: `
      <p class="lede">Transisi adalah rambu: masing-masing memberi tahu pendengar bagaimana gagasan berikutnya berhubungan dengan yang sebelumnya. Papan ini mengelompokkannya menurut fungsi, satu baris sekali waktu.</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="it">${t.it.join(', ')}</td></tr>`).join('')}</table>
      <p>Dua peringatan:</p>
      <ul>
        <li>${it("Anche se")} menggabungkan klausa di dalam satu kalimat (${it("Anche se è caro, ne vale la pena.")}); ${it('tuttavia')} biasanya memulai kalimat baru setelah titik atau titik koma.</li>
        <li>${it("Poiché")} memberi alasan; ${it('perciò')} dan ${it('quindi')} memberi akibat setelahnya.</li>
      </ul>
      <p>Untuk presentasi, tambahkan transisi yang menyusun sebuah pidato: ${it("Prima di tutto…")}, ${it("Un altro fattore importante è…")}, ${it('Infine…')}, ${it("Per concludere…")}. Saat diucapkan, transisi itu berfungsi seperti paragraf pada tulisan.</p>
      ${one("Prima di tutto, la musica riflette la storia della comunità. Inoltre, unisce diverse generazioni. Tuttavia, oggi deve competere con altri generi.", "Simak: kata transisi dalam sebuah pembicaraan")}
`,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: "Kata transisi, satu fungsi sekali waktu",
  },
  {
    kicker: '3.9 · comparisons', title: "Membandingkan", sub: "più, meno dan come",
    body: `
      <p class="lede">Perbandingan adalah tata bahasa untuk menggambarkan seni: gedung ini, gaya itu, dulu dan sekarang.</p>
      <p>Di figur, katedral (biru) berubah tinggi di samping museum, dan garis merah menandai tinggi museum:</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="it">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>Ketidaksamaan: ${it("più / meno + kata sifat + di")} sebelum kata benda atau kata ganti, yang bergabung dengan artikelnya (${it("del duomo, della chiesa")}); ${it('che')} saat membandingkan dua kata sifat, kata kerja, atau frasa (${it("più bello che utile")}, ${it("più a Roma che a Milano")}).</li>
        <li>Kesamaan: ${it('come')} atau ${it("tanto … quanto")}: ${it("alto come il duomo")}, ${it("tanto alto quanto il duomo")}.</li>
        <li>Superlatif: ${it("il / la / i / le + più + kata sifat + di")}: ${it("l’opera più famosa del museo")}.</li>
        <li>Empat bentuk tak beraturan di samping bentuk yang beraturan: ${M.IRREG.map(([a, b, c]) => `${it(a)} → ${it(b)}, ${it(c)}`).join('; ')}. Untuk adverbia, ${it("bene → meglio")}, ${it("male → peggio")}.</li>
      </ul>
`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "Lebih tinggi, setinggi, kurang tinggi",
  },
  {
    kicker: '3.10 · register', title: "Register", sub: "seorang teman, atau sebuah panel juri",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a panel.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="it">${r.it}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.it, `Simak: ${r.who}`)).join(' ')}
      <p>The verbs, the pronouns and the vocabulary all move together. To one listener you would choose between ${it('tu')} and ${it("Lei")}; to a group, ${it('voi')} serves friends and a formal audience alike, and the formality is carried by the greeting and the words around it.</p>
      <p>Your Project Presentation is a formal talk to an audience: open with ${it("Buongiorno")} or ${it("Oggi vi presento…")}, not ${it("Ciao ragazzi!")} Avoid slang and fillers (${it("tipo, cioè, boh")}); the delivery row of the rubric lists filler words among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "Jaraknya adalah register",
  },
  {
    kicker: '3.11 · research strategies', title: "Meriset proyek", sub: "dari sumber ke faktor",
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
    kicker: '3.12 · the Project Presentation', title: "Presentasi Proyek", sub: `${M.PRES.prep} menit untuk bersiap, ${M.PRES.talk} untuk berbicara`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="it">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${it("il patrimonio")}, ${it("la tradizione orale")}, ${it("mi viene la pelle d’oca")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Buongiorno. Oggi vi presento come la canzone napoletana esprime l’identità di una comunità. Parlerò di tre fattori: gli strumenti, i testi delle canzoni e le feste.", "Simak: sebuah pembukaan")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "Lima bagian, dalam urutan diucapkan",
  },
  {
    kicker: '3.13 · rate and intonation', title: "Tempo dan intonasi", sub: "bagaimana pernyataan menjadi pertanyaan",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points, and fluency 2 of the Q&amp;A’s.</p>
      <p>In Italian a yes/no question has exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${it(M.TONE.forms[0])} falls at the end; ${it(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "Simak: pertanyaannya" : "Simak: pernyataannya")).join(' ')}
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
  land: { text: "Italia dan Swiss berbahasa Italia dalam relief kertas.", facts: () => [["situs yang ditandai", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.it}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one genre could be chosen, so the bars add to more than 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "Opera: batang terendah kedua, yang dijelaskan laporan sebagai ingatan keluarga.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "Sumber audio: seorang reporter dan seorang pendengar muda, ditulis untuk Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "Tahun ketika tren berbalik: titik terendah, yang sesudahnya setiap tahun naik.", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["kembali di atas " + T.years[0], String(T.years[up])]] },
  article: { text: "Sebuah artikel yang ditulis untuk Atlas, kalimat demi kalimat: apa yang dilakukan masing-masing.", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "Collodi, pembukaan Pinocchio: rumus dongeng, sebuah tebakan, dan sebuah pembalikan.", facts: () => [['lines', `${M.POEM.lines.length}`], ['device', "harapan dan pembalikan"]] },
  climb: { text: "Pembalikan: dua baris membangun harapan akan seorang raja (biru); dua baris berikutnya menghadirkan sepotong kayu (merah).", facts: s => [["baris ditampilkan", `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.lines.length}`]] },
  poster: { text: "Sebuah poster yang ditulis untuk Atlas: judul, rincian, ajakan bertindak.", facts: () => [["ajakan bertindak", M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: "Satu kalimat dengan klausa relatif: che menggantikan subjek yang berulang.", facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: "Kalimat kedua. Subjeknya mengulang subjek kalimat pertama, sehingga ia dapat menjadi klausa relatif.", facts: () => [['', M.REL.b]] },
  transitions: { text: "Kata transisi dikelompokkan menurut fungsinya.", facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.it.join(', ')]]; } },
  towers: { text: "Sebuah museum rekaan (kiri) dan katedral (kanan).", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "Tinggi museum, dibawa melintang: di atasnya, più alto; sejajar, alto come; di bawahnya, meno alto.", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "Register sebagai jarak: tu untuk teman, voi formal untuk sebuah panel.", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.it]]; } },
  sources: { text: `Riset untuk topik latihan: ${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `Presentasi dalam lima bagian: ${M.PRES.talk} menit, sedikitnya ${M.PRES.factors} faktor.`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "Kata-kata yang sama sebagai pernyataan dan pertanyaan: hanya nada suku kata terakhir yang berbeda.", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};
