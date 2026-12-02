// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Hugo's poem, quoted verbatim (source in model.js), all set inside lang="fr" so translation leaves it
// alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/id/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Dengarkan") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (stanzas, who) => `<blockquote lang="fr">${stanzas.map(s => s.join('<br>')).join('<br><br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed(), R = M.SURVEY.rows;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Seni dan kreativitas", sub: "apa yang dibuat suatu komunitas, dan apa yang dikatakannya",
    body: `
      <p class="lede">Unit 3 menanyakan bagaimana seni membentuk kehidupan sehari-hari, bagaimana seni mencerminkan dan menantang cara pandang suatu budaya, bagaimana komunitas menghargainya, dan bagaimana seni mencatat sejarah.</p>
      <p>Gambar menandai lima tempat seni dan festival di seluruh dunia berbahasa Prancis:</p>
      <ul>${M.SITES.map(s => `<li>${fr(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>Konteks unit ini adalah arsitektur, warisan seni, keindahan dan estetika, mode dan desain, sastra, serta seni rupa dan seni pertunjukan. Dua pertanyaan esensialnya, dalam bahasa Prancis CED: ${fr("Comment l’art et la créativité peuvent-ils influencer la vie quotidienne ?")} dan ${fr("Comment l’art peut-il à la fois défier et refléter les perspectives culturelles ?")}</p>
      <p>Unit ini penting dua kali. Keterampilan membacanya (data, tren, cara teks dibangun) mengalir ke seluruh bagian pilihan ganda. Dan di sinilah proyek mata pelajaran disusun: riset, kerangka, dan Presentasi Proyek yang kamu bawakan pada hari ujian.</p>`,
    cam: { target: [ST.map + 1.4, 0, -3.4], az: 0, el: 64, dist: 72 }, lit: 'louvre', look: {}, scene: 'map',
    fig: "Lima tempat seni dan festival",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "Sebuah alat musik sebagai produk", sub: "kora, griot, dan mengapa keduanya penting",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has.</p>
      <p>The figure builds one example from West Africa, where French is an official or working language in Mali, Senegal and Guinea:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${fr(p.fr)}): ${p.eg}.</li>`).join('')}</ul>
      <p>The kora is the ${M.KORA.strings}-string harp-lute of the Mande peoples. It is played by the ${fr('griots')} (in Mande, <i>jeli</i>), families of musicians and storytellers who have kept histories, such as the epic of Sundiata, and each family’s lineage in song and speech for centuries.</p>
      <p>This is the move the presentation rubric rewards. ‘The kora is made from a calabash’ describes a product. ‘A griot sings a family’s lineage at a baptism or a wedding’ adds a practice. ‘The griot is called on because, in this culture, memory is kept in the spoken word, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("Au Mali et au Sénégal, le griot chante l’histoire des familles en jouant de la kora.", "Simak: satu kalimat tentang kora")}`,
    cam: { target: [ST.ppp, 1.4, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Sebuah alat musik yang berdiri di atas cara pandang",
  },
  {
    kicker: '3.2 · data points', title: "Membaca data", sub: "sebuah bagan dan laporan yang membahasnya",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="fr">${M.SURVEY.title}</th><th>%</th></tr>${R.map(([k, v]) => `<tr><td lang="fr">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas; voices from Montréal, in Québec French):</p>
      ${say(M.REPORT, "Dengarkan laporannya", 'report', M.REPORT_LANG)}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${fr("Quel pourcentage de jeunes va au théâtre ?")} (${R[4][1]}%).</li>
        <li><b>A value in words</b>: the report turns ${R[0][1]}% into ${fr("plus de sept jeunes sur dix")}. Expect the exam to paraphrase numbers this way: ${fr("la moitié")} (half), ${fr("un quart")}, ${fr("deux sur trois")}.</li>
        <li><b>What the numbers don’t say</b>: the chart puts museums (red) at ${R[M.CHART_KEY][1]}%; only the voice adds that many young people discovered them with school.</li>
      </ul>
      <p>Listen for the regional voice: the young Montrealer says ${fr('pis')}, everyday Québec speech for ${fr('puis')} (and, then). Respondents could choose more than one outing, so the bars add to more than 100%.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Batang yang dibicarakan laporan",
  },
  {
    kicker: '3.3 · patterns and trends', title: "Pola dan tren", sub: "apa yang berubah, dan kapan berbalik",
    body: `
      <p class="lede">Tren adalah arah banyak titik data bersama-sama. Soal tren menanyakan ke arah mana, kapan berbalik, dan seberapa besar.</p>
      <p>Gambar menunjukkan enam tahun pengunjung sebuah museum seni kota, dalam ribuan (hipotetis):</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>Bacalah sebagai cerita dengan satu titik balik. Pengunjung turun dari ${T.v[0]} ribu menjadi ${T.v[lo]} ribu pada ${T.years[lo]} (merah), lalu naik setiap tahun sesudahnya, melampaui tingkat ${T.years[0]} pada ${T.years[up]}.</p>
      <p>Bahasa Prancis untuk tren layak dipelajari sebagai satu kelompok:</p>
      <ul>
        <li>${fr("augmenter, croître, progresser")} (naik); ${fr("diminuer, baisser, chuter")} (turun); ${fr("rester stable")} (bertahan stabil).</li>
        <li>${fr("atteindre un sommet / son niveau le plus bas")} (mencapai puncak / mencapai titik terendah); ${fr('dépasser')} (melampaui); ${fr("se redresser, reprendre")} (pulih).</li>
        <li>${fr("le double, la moitié, un tiers")}; ${fr("une hausse de 20 %")}, ${fr("une baisse de 20 %")}; ${fr("sept sur dix")}.</li>
      </ul>
      <p>Pilihan yang khas: ${fr("La fréquentation a repris et a dépassé son niveau d’avant.")} Benar di sini. Jebakannya: ${fr("a diminué de façon constante")} (ia turun hanya sekali) dan ${fr("est restée stable")} (ia tidak pernah melakukannya). Pada angka berbahasa Prancis, tanda desimal adalah koma dan ribuan dipisahkan spasi: ${fr('1 000')}, ${fr('2,5 %')}.</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: "Turun, lalu pulih",
  },
  {
    kicker: '3.4 · how an article is organized', title: "Cara sebuah artikel dibangun", sub: "pembuka, latar belakang, pengembangan, suara, kesimpulan",
    body: `
      <p class="lede">Identify organizing and rhetorical structures and strategies. Questions ask ${fr("Comment l’article est-il organisé ?")} or ${fr("Quel est le rôle de la troisième phrase ?")}</p>
      <p>An article written for Atlas (the street and Nadia are hypothetical; Brussels’ comic-strip murals are real):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="fr">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps back to Brussels, whose walls have carried murals of Belgian comic strips since the early 1990s. Its function is not to teach you about comics; it gives this mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${fr("d’abord… ensuite… enfin")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 30 }, lit: 'article', look: {}, scene: 'article',
    fig: "Setiap kalimat dan tugasnya",
  },
  {
    kicker: '3.5 · literary text', title: "Sebuah teks sastra", sub: "Hugo, dan bentuk sebuah puisi",
    body: `
      <p class="lede">Teks Sastra adalah jenis tugas membaca: sebuah puisi, cerita, adegan. Soalnya menanyakan apa maknanya dan bagaimana ia dibangun.</p>
      ${verse(M.POEM.stanzas, M.POEM.who)}
      ${say(M.POEM.stanzas.flat().map(l => ['A', l]), "Dengarkan puisinya", 'lecture')}
      <p>(“Besok, saat fajar, pada jam ketika pedesaan memutih, aku akan berangkat. Kau tahu, aku tahu bahwa kau menungguku…”)</p>
      <p>Strukturnya adalah <b>perjalanan yang dituturkan dalam kala depan</b>, digambarkan pada gambar sebagai tiga langkah, satu per bait: keberangkatan (${fr("je partirai, j’irai")}), perjalanan itu sendiri (${fr("je marcherai")}), kedatangan. Selama sebelas baris pembaca bisa mengira ini seorang kekasih yang pergi menemui seseorang. Baris 11 membelokkannya (merah): ${fr("je mettrai sur ta tombe")}. ‘Kau’ yang menunggu itu sudah meninggal. Hugo menanggali puisi ini 3 September 1847, malam menjelang peringatan keempat kematian putrinya, Léopoldine.</p>
      <p>Soal tentang puisi seperti ini:</p>
      <ul>
        <li>${fr("Quel temps verbal domine le poème ?")} Kala depan sederhana (${fr("le futur simple")}).</li>
        <li>${fr("Qu’apprend-on dans le dernier vers de la troisième strophe ?")} Bahwa orang itu sudah meninggal: titik balik puisi.</li>
        <li>Kosakata sastra: ${fr("le vers")} (baris), ${fr("la strophe")} (bait), ${fr("le ton")}, ${fr("la répétition")}, ${fr('l’anaphore')} (${fr("j’irai… j’irai")}).</li>
      </ul>`,
    cam: { target: [ST.poem + 0.6, 3.4, 0], az: -6, el: 8, dist: 30 }, lit: 'walk', look: {}, scene: 'poem',
    fig: "Tiga bait, satu perjalanan",
  },
  {
    kicker: '3.6 · promotional material', title: "Sebuah poster", sub: "judul, rincian, dan ajakan bertindak",
    body: `
      <p class="lede">Materi promosi dibuat agar kamu melakukan sesuatu. Strukturnya hampir selalu sama: judul yang menarik perhatian, rincian yang memberi informasi, ajakan bertindak.</p>
      <p>Sebuah poster yang ditulis untuk Atlas (festivalnya rekaan):</p>
      ${passage(M.POSTER.lines)}
      <p>Judul (biru) menyebut acaranya; baris 3 sampai 5 adalah fakta yang dibutuhkan pembaca (kapan, di mana, berapa, apa untuk anak-anak); baris ${M.POSTER.call + 1} (merah) adalah ajakan bertindak: ${fr(M.POSTER.lines[M.POSTER.call])} Perhatikan ${fr('vous')}: iklan Prancis biasanya menyapa publik dengan ${fr('vous')}, sopan dan jamak sekaligus, padahal poster berbahasa Spanyol sering memakai ${fr('tú')}.</p>
      <p>Bacalah jam dan tanggal dengan cara Prancis: ${fr("14 h")} adalah pukul 2 siang, dan hari mendahului bulan (${fr("le 1er juin")}, dengan ${fr('1er')} untuk tanggal satu). Soal tentang poster menanyakan sasaran pembaca (${fr("À qui s’adresse l’affiche ?")}), tujuan, rincian, dan inferensi: ${fr("dans la limite des places disponibles")} (selama tempat masih ada) menyiratkan bahwa datang lebih awal itu bijak.</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "Apa yang diminta poster dari kamu",
  },
  {
    kicker: '3.7 · relative pronouns', title: "Menggabungkan gagasan dengan qui dan que", sub: "kata ganti relatif sebagai kohesi",
    body: `
      <p class="lede">Use cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${fr(M.REL.a)} ${fr(M.REL.b)} In the figure the repeated ${fr("le griot")} (red) gives way to ${fr('qui')} (red), and the second sentence becomes a clause (blue) inside the first:</p>
      <p>${fr(M.REL.joined.join(' '))}</p>
      <table class="data">${M.RELATIVES.map(([r, e, x]) => `<tr><td lang="fr">${r}</td><td>${e}</td><td lang="fr">${x}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Qui or que?</b> Not person versus thing, as in English: ${fr('qui')} is the subject of the verb that follows (${fr("l’artiste qui expose")}), ${fr('que')} its object (${fr("le tableau que nous avons vu")}). ${fr("Que")} becomes ${fr('qu’')} before a vowel; ${fr('qui')} never does.</li>
        <li>${fr("Dont")} replaces ${fr('de')} + a noun: ${fr("parler de ce peintre")} → ${fr("le peintre dont je t’ai parlé")}.</li>
        <li>With ${fr('que')} and a compound past, the past participle agrees with the noun before it: ${fr("les fresques que j’ai vues")}.</li>
      </ul>
      <p>The rubric’s organization row counts cohesive devices like these; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.4], az: 0, el: 46, dist: 50 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "Dua kalimat menjadi satu",
  },
  {
    kicker: '3.8 · transitions', title: "Transisi", sub: "kata yang memberi tahu pendengar ke mana kamu menuju",
    body: `
      <p class="lede">Kata transisi adalah rambu: masing-masing memberi tahu pendengar bagaimana gagasan berikutnya berhubungan dengan yang terakhir. Papan mengelompokkannya menurut fungsi, satu baris sekali waktu.</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="fr">${t.fr.join(', ')}</td></tr>`).join('')}</table>
      <p>Dua peringatan:</p>
      <ul>
        <li>${fr("Bien que")} (meskipun) memakai subjonctif: ${fr("Bien que ce soit cher, ça vaut la peine.")} ${fr("Même si")} (sekalipun) memakai indikatif: ${fr("Même si c’est cher…")}</li>
        <li>${fr("Puisque")} memberi alasan yang sudah diterima pendengar; ${fr("parce que")} memberi informasi baru; ${fr("c’est pourquoi")} dan ${fr('donc')} memberi hasil.</li>
      </ul>
      <p>Untuk presentasi, tambahkan kata transisi yang menyusun sebuah pembicaraan: ${fr("Tout d’abord…")}, ${fr("Un autre facteur important est…")}, ${fr('Enfin…')}, ${fr("Pour conclure…")}. Bila diucapkan, mereka berfungsi seperti paragraf di atas kertas.</p>
      ${one("Tout d’abord, l’art raconte l’histoire de la communauté. De plus, il réunit plusieurs générations. Cependant, il doit aujourd’hui trouver de nouveaux publics.", "Simak: kata transisi dalam sebuah pembicaraan")}`,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: "Kata transisi, satu fungsi sekali waktu",
  },
  {
    kicker: '3.9 · comparisons', title: "Membandingkan", sub: "plus, moins dan aussi … que",
    body: `
      <p class="lede">Perbandingan adalah tata bahasa untuk menggambarkan seni: bangunan ini, gaya itu, dulu dan sekarang.</p>
      <p>Pada gambar, katedral (biru) berubah tingginya di samping museum, dan garis merah menandai tinggi museum:</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="fr">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>Dengan kata sifat: ${fr("plus / moins / aussi + adjektiva + que")}. Kata sifat tetap menyesuaikan: ${fr("La tour est plus haute que le musée.")}</li>
        <li>Dengan kata benda: ${fr("plus de / moins de / autant de + nomina + que")} (${fr("autant de tableaux que")}); dengan kata kerja, ${fr("plus que, moins que, autant que")} (${fr("Elle peint plus que moi.")}).</li>
        <li>Superlatif mengulang artikel bila kata sifat mengikuti kata benda: ${fr("l’œuvre la plus célèbre du musée")}. Perhatikan ${fr('de')} (dari / di) sesudahnya, bukan ${fr('dans')}.</li>
        <li>Bentuk tidak beraturan: ${M.IRREG.map(([a, b, c]) => `${fr(a)} → ${fr(b)}, ${fr(c)}`).join('; ')}. ${fr("Meilleur")} adalah kata sifat (film yang lebih baik), ${fr('mieux')} kata keterangan (dia bernyanyi lebih baik).</li>
      </ul>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "Lebih tinggi, setinggi, kurang tinggi",
  },
  {
    kicker: '3.10 · register', title: "Tu atau vous", sub: "seorang teman, atau sebuah juri",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a jury.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="fr">${r.fr}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.fr, `Simak: ${r.who}`)).join(' ')}
      <p>The pronouns, the verbs and the vocabulary move together: ${fr('ça')} becomes ${fr('cela')}, a question by intonation (${fr("Tu viens ?")}) becomes one by inversion (${fr("Viendrez-vous ?")}).</p>
      <ul>
        <li>${fr("Vous")} is both the polite singular and every plural: a group of friends is ${fr('vous')} too.</li>
        <li>Where the line falls varies across the francophone world: in Québec ${fr('tu')} reaches further (colleagues, often strangers of your age); in France, ${fr('vous')} stays longer with adults you don’t know.</li>
      </ul>
      <p>Your Project Presentation is a formal talk: open with ${fr("Bonjour à tous")} or ${fr("Aujourd’hui, je vais vous présenter…")}, not ${fr("Salut, les amis !")} Avoid fillers (${fr("genre, euh, tu vois")}); the delivery row lists them among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "Jaraknya adalah register",
  },
  {
    kicker: '3.11 · research strategies', title: "Meriset proyek", sub: "dari sumber ke faktor",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project prompt and a packet of 6–8 sources arrive in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic built on the unit’s essential question: ${fr(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="fr">${s}</td><td lang="fr">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘Africa’ or ‘the French-speaking world’, but Dakar, or Montréal’s Haitian community.</li>
        <li><b>Pick three factors</b> that answer the prompt, and look for one specific example of each.</li>
        <li><b>Use credible sources, and note them</b> (${fr("D’après un article de…")}): the CED warns against personal anecdotes and stereotypes in place of researched examples, and asks for cultural institutions, reputable news and authentic media from the community.</li>
        <li><b>For each example, ask why</b>: the perspective behind the product or practice.</li>
      </ul>
      <p>Your Personalized Project Reference, an outline you submit in AP Digital Portfolio by April 30, is what you may look at while you present.</p>`,
    cam: { target: [ST.research, 1.6, 0], az: 0, el: 22, dist: 42 }, lit: 'sources', look: {}, scene: 'research',
    fig: "Setiap sumber dikaitkan dengan satu faktor",
  },
  {
    kicker: '3.12 · the Project Presentation', title: "Presentasi Proyek", sub: `${M.PRES.prep} menit untuk bersiap, ${M.PRES.talk} untuk berbicara`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="fr">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${fr("le patrimoine")}, ${fr("la tradition orale")}, ${fr("ça me donne la chair de poule")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Bonjour à tous. Aujourd’hui, je vais vous présenter comment l’art raconte l’histoire d’une communauté de Dakar. Je vais parler de trois facteurs : la parole des griots, les fresques et les festivals.", "Simak: sebuah pembukaan")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "Lima bagian, dalam urutan diucapkan",
  },
  {
    kicker: '3.13 · rate and intonation', title: "Tempo dan intonasi", sub: "bagaimana pernyataan menjadi pertanyaan",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points.</p>
      <p>In everyday French a yes/no question often has exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${fr(M.TONE.forms[0])} falls at the end; ${fr(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "Simak: pertanyaannya" : "Simak: pernyataannya")).join(' ')}
      <ul>
        <li><b>Stress</b> falls on the last syllable of each group of words, not of each word: ${fr("un festival / de musique / en plein air")}. Words inside the group run level.</li>
        <li><b>Linking</b>: French joins words. ${fr("Enchaînement")} carries a pronounced final consonant onto the next vowel (${fr('une‿œuvre')}); ${fr('liaison')} sounds a normally silent one (${fr('les‿artistes')}, ${fr('vous‿allez')}). Never link over ${fr('et')}: ${fr("Paris et | Dakar")}.</li>
        <li>Questions with a question word (${fr("Où… ? Pourquoi… ?")}) usually fall, like statements.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 38 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "Nada, suku kata demi suku kata",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Dunia berbahasa Prancis di kedua sisi Atlantik: Prancis, Afrika Barat, Haiti, dan Québec.", facts: () => [["tempat yang ditandai", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.fr}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one outing could be chosen, so the bars add to more than 100%.`, facts: () => R.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "Museum: batang yang disorot laporan, dan dijelaskan dengan kunjungan sekolah.", facts: () => [[R[M.CHART_KEY][0], `${R[M.CHART_KEY][1]}%`]] },
  radio: { text: "Sumber audio: seorang reporter dan seorang anak muda Montréal, ditulis untuk Atlas, dalam bahasa Prancis Québec.", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "Tahun ketika tren berbalik: titik terendah, yang sesudahnya setiap tahun naik.", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["kembali di atas " + T.years[0], String(T.years[up])]] },
  article: { text: "Sebuah artikel yang ditulis untuk Atlas, kalimat demi kalimat: apa yang dilakukan masing-masing.", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "Victor Hugo, « Demain, dès l’aube… »: tiga bait, dua belas baris, satu perjalanan yang dituturkan dalam kala depan.", facts: () => [['stanzas', `${M.POEM.stanzas.length}`], ['tense', "le futur simple"]] },
  walk: { text: "Perjalanan itu, satu bait sekali waktu. Bait ketiga (merah) membelokkan puisi: yang ditunggu berada di dalam makam.", facts: s => [["bait ditampilkan", `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.stanzas.length}`]] },
  poster: { text: "Sebuah poster yang ditulis untuk Atlas: judul, rincian, ajakan bertindak.", facts: () => [["ajakan bertindak", M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: "Satu kalimat dengan klausa relatif: qui menggantikan subjek yang diulang.", facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: "Kalimat kedua. Subjeknya mengulang subjek kalimat pertama, sehingga ia dapat menjadi klausa relatif.", facts: () => [['', M.REL.b]] },
  transitions: { text: "Kata transisi dikelompokkan menurut fungsinya.", facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.fr.join(', ')]]; } },
  towers: { text: "Sebuah museum rekaan (kiri) dan katedral (kanan).", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "Tinggi museum, dibawa melintas: di atasnya, plus haut; sejajar, aussi haut que; di bawahnya, moins haut.", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "Register sebagai jarak: tu untuk teman, vous untuk juri.", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.fr]]; } },
  sources: { text: `Riset untuk topik latihan: ${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `Presentasi dalam lima bagian: ${M.PRES.talk} menit, sedikitnya ${M.PRES.factors} faktor.`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "Kata-kata yang sama sebagai pernyataan dan pertanyaan: hanya nada suku kata terakhir yang berbeda.", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};
