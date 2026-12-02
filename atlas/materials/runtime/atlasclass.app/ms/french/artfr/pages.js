// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Hugo's poem, quoted verbatim (source in model.js), all set inside lang="fr" so translation leaves it
// alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ms/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Dengar") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (stanzas, who) => `<blockquote lang="fr">${stanzas.map(s => s.join('<br>')).join('<br><br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed(), R = M.SURVEY.rows;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Seni dan kreativiti", sub: "apa yang dihasilkan sesebuah masyarakat, dan apa yang dikatakannya",
    body: `
      <p class="lede">Unit 3 bertanya bagaimana seni membentuk kehidupan seharian, bagaimana ia mencerminkan dan mencabar perspektif sesuatu budaya, bagaimana masyarakat menghargainya, dan bagaimana ia merakam sejarah.</p>
      <p>Rajah menanda lima tempat seni dan festival di seluruh dunia berbahasa Perancis:</p>
      <ul>${M.SITES.map(s => `<li>${fr(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>Konteks unit ini ialah seni bina, warisan seni, kecantikan dan estetika, fesyen dan reka bentuk, sastera, serta seni visual dan persembahan. Dua soalan pentingnya, dalam bahasa Perancis CED: ${fr("Comment l’art et la créativité peuvent-ils influencer la vie quotidienne ?")} dan ${fr("Comment l’art peut-il à la fois défier et refléter les perspectives culturelles ?")}</p>
      <p>Unit ini penting dua kali. Kemahiran membacanya (data, aliran, cara sesebuah teks dibina) meliputi seluruh bahagian aneka pilihan. Dan di sinilah projek kursus dibina: penyelidikan, rangka, dan Pembentangan Projek yang anda berikan pada hari peperiksaan.</p>`,
    cam: { target: [ST.map + 1.4, 0, -3.4], az: 0, el: 64, dist: 72 }, lit: 'louvre', look: {}, scene: 'map',
    fig: "Lima tempat seni dan festival",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "Alat muzik sebagai produk", sub: "kora, griot, dan mengapa ia penting",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has.</p>
      <p>The figure builds one example from West Africa, where French is an official or working language in Mali, Senegal and Guinea:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${fr(p.fr)}): ${p.eg}.</li>`).join('')}</ul>
      <p>The kora is the ${M.KORA.strings}-string harp-lute of the Mande peoples. It is played by the ${fr('griots')} (in Mande, <i>jeli</i>), families of musicians and storytellers who have kept histories, such as the epic of Sundiata, and each family’s lineage in song and speech for centuries.</p>
      <p>This is the move the presentation rubric rewards. ‘The kora is made from a calabash’ describes a product. ‘A griot sings a family’s lineage at a baptism or a wedding’ adds a practice. ‘The griot is called on because, in this culture, memory is kept in the spoken word, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("Au Mali et au Sénégal, le griot chante l’histoire des familles en jouant de la kora.", "Dengarkan: satu ayat tentang kora")}`,
    cam: { target: [ST.ppp, 1.4, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Alat muzik yang berdiri di atas sebuah perspektif",
  },
  {
    kicker: '3.2 · data points', title: "Membaca data", sub: "sebuah carta dan laporan yang membincangkannya",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="fr">${M.SURVEY.title}</th><th>%</th></tr>${R.map(([k, v]) => `<tr><td lang="fr">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas; voices from Montréal, in Québec French):</p>
      ${say(M.REPORT, "Dengar laporan itu", 'report', M.REPORT_LANG)}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${fr("Quel pourcentage de jeunes va au théâtre ?")} (${R[4][1]}%).</li>
        <li><b>A value in words</b>: the report turns ${R[0][1]}% into ${fr("plus de sept jeunes sur dix")}. Expect the exam to paraphrase numbers this way: ${fr("la moitié")} (half), ${fr("un quart")}, ${fr("deux sur trois")}.</li>
        <li><b>What the numbers don’t say</b>: the chart puts museums (red) at ${R[M.CHART_KEY][1]}%; only the voice adds that many young people discovered them with school.</li>
      </ul>
      <p>Listen for the regional voice: the young Montrealer says ${fr('pis')}, everyday Québec speech for ${fr('puis')} (and, then). Respondents could choose more than one outing, so the bars add to more than 100%.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Bar yang dibicarakan oleh laporan itu",
  },
  {
    kicker: '3.3 · patterns and trends', title: "Corak dan aliran", sub: "apa yang berubah, dan bila ia berpusing",
    body: `
      <p class="lede">Aliran ialah arah banyak titik data bersama-sama. Soalan aliran bertanya ke arah mana, bila ia berpusing, dan sebanyak mana.</p>
      <p>Rajah menunjukkan enam tahun pengunjung sebuah muzium seni bandar, dalam ribu (hipotetikal):</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>Bacalah ia sebagai cerita dengan satu pusingan. Pengunjung jatuh daripada ${T.v[0]} ribu kepada ${T.v[lo]} ribu pada ${T.years[lo]} (merah), kemudian meningkat setiap tahun selepas itu, melepasi paras ${T.years[0]} pada ${T.years[up]}.</p>
      <p>Bahasa Perancis bagi aliran wajar dipelajari sebagai satu set:</p>
      <ul>
        <li>${fr("augmenter, croître, progresser")} (meningkat); ${fr("diminuer, baisser, chuter")} (menurun); ${fr("rester stable")} (kekal stabil).</li>
        <li>${fr("atteindre un sommet / son niveau le plus bas")} (memuncak / mencapai paras terendah); ${fr('dépasser')} (melepasi); ${fr("se redresser, reprendre")} (pulih).</li>
        <li>${fr("le double, la moitié, un tiers")}; ${fr("une hausse de 20 %")}, ${fr("une baisse de 20 %")}; ${fr("sept sur dix")}.</li>
      </ul>
      <p>Pilihan lazim: ${fr("La fréquentation a repris et a dépassé son niveau d’avant.")} Benar di sini. Perangkapnya: ${fr("a diminué de façon constante")} (ia jatuh sekali sahaja) dan ${fr("est restée stable")} (ia tidak pernah berlaku). Dalam nombor Perancis, tanda perpuluhan ialah koma dan ribu diberi ruang: ${fr('1 000')}, ${fr('2,5 %')}.</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: "Satu kejatuhan, kemudian pemulihan",
  },
  {
    kicker: '3.4 · how an article is organized', title: "Cara sesebuah artikel dibina", sub: "pancingan, latar belakang, perkembangan, suara, kesimpulan",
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
    fig: "Setiap ayat dan tugasnya",
  },
  {
    kicker: '3.5 · literary text', title: "Sebuah teks sastera", sub: "Hugo, dan bentuk sebuah puisi",
    body: `
      <p class="lede">Teks Sastera ialah jenis tugasan membaca: puisi, cerita, babak. Soalan bertanya apa maknanya dan bagaimana ia dibina.</p>
      ${verse(M.POEM.stanzas, M.POEM.who)}
      ${say(M.POEM.stanzas.flat().map(l => ['A', l]), "Dengar puisi itu", 'lecture')}
      <p>(“Esok, pada waktu fajar, pada saat desa memutih, aku akan berangkat. Kau lihat, aku tahu bahawa kau menantiku…”)</p>
      <p>Strukturnya ialah <b>perjalanan yang diceritakan dalam kala hadapan</b>, dilukis dalam rajah sebagai tiga langkah, satu bagi setiap rangkap: bertolak (${fr("je partirai, j’irai")}), perjalanan itu sendiri (${fr("je marcherai")}), ketibaan. Selama sebelas baris pembaca boleh percaya ini ialah seorang kekasih yang pergi menemui seseorang. Baris 11 mengubahnya (merah): ${fr("je mettrai sur ta tombe")}. ‘Kau’ yang menanti itu sudah meninggal. Hugo menulis tarikh 3 September 1847 pada puisi itu, malam sebelum ulang tahun keempat kematian anak perempuannya Léopoldine.</p>
      <p>Soalan tentang puisi seperti ini:</p>
      <ul>
        <li>${fr("Quel temps verbal domine le poème ?")} Kala hadapan mudah (${fr("le futur simple")}).</li>
        <li>${fr("Qu’apprend-on dans le dernier vers de la troisième strophe ?")} Bahawa orang itu sudah meninggal: pusingan puisi itu.</li>
        <li>Kosa kata sastera: ${fr("le vers")} (baris), ${fr("la strophe")} (rangkap), ${fr("le ton")}, ${fr("la répétition")}, ${fr('l’anaphore')} (${fr("j’irai… j’irai")}).</li>
      </ul>`,
    cam: { target: [ST.poem + 0.6, 3.4, 0], az: -6, el: 8, dist: 30 }, lit: 'walk', look: {}, scene: 'poem',
    fig: "Tiga rangkap, satu perjalanan",
  },
  {
    kicker: '3.6 · promotional material', title: "Sebuah poster", sub: "tajuk, butiran, dan seruan untuk bertindak",
    body: `
      <p class="lede">Bahan promosi dibina untuk membuat anda melakukan sesuatu. Strukturnya hampir sentiasa sama: tajuk yang menarik perhatian, butiran yang memaklumkan, seruan untuk bertindak.</p>
      <p>Sebuah poster yang ditulis untuk Atlas (festival itu hipotetikal):</p>
      ${passage(M.POSTER.lines)}
      <p>Tajuk (biru) menamakan acara; baris 3 hingga 5 ialah fakta yang pembaca perlukan (bila, di mana, berapa, apa untuk kanak-kanak); baris ${M.POSTER.call + 1} (merah) ialah seruan untuk bertindak: ${fr(M.POSTER.lines[M.POSTER.call])} Perhatikan ${fr('vous')}: iklan Perancis biasanya menyapa orang ramai sebagai ${fr('vous')}, sopan dan jamak serentak, manakala poster Sepanyol sering berkata ${fr('tú')}.</p>
      <p>Bacalah waktu dan tarikh cara Perancis: ${fr("14 h")} ialah 2 petang, dan hari mendahului bulan (${fr("le 1er juin")}, dengan ${fr('1er')} bagi yang pertama). Soalan tentang poster mengikut khalayak (${fr("À qui s’adresse l’affiche ?")}), tujuan, butiran dan inferens: ${fr("dans la limite des places disponibles")} (selagi tempat ada) mencadangkan bahawa tiba awal adalah bijak.</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "Apa yang poster minta anda lakukan",
  },
  {
    kicker: '3.7 · relative pronouns', title: "Menyambung idea dengan qui dan que", sub: "kata ganti relatif sebagai kohesi",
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
    fig: "Dua ayat menjadi satu",
  },
  {
    kicker: '3.8 · transitions', title: "Peralihan", sub: "perkataan yang memberitahu pendengar ke mana anda menuju",
    body: `
      <p class="lede">Peralihan ialah papan tanda: setiap satu memberitahu pendengar bagaimana idea seterusnya berkaitan dengan yang lalu. Papan mengumpulkannya mengikut tugas, satu baris pada satu masa.</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="fr">${t.fr.join(', ')}</td></tr>`).join('')}</table>
      <p>Dua peringatan:</p>
      <ul>
        <li>${fr("Bien que")} (walaupun) menggunakan subjunktif: ${fr("Bien que ce soit cher, ça vaut la peine.")} ${fr("Même si")} (walaupun) menggunakan indikatif: ${fr("Même si c’est cher…")}</li>
        <li>${fr("Puisque")} memberi sebab yang sudah diterima pendengar; ${fr("parce que")} memberi maklumat baharu; ${fr("c’est pourquoi")} dan ${fr('donc')} memberi akibat.</li>
      </ul>
      <p>Untuk pembentangan, tambahkan peralihan yang menstruktur ucapan: ${fr("Tout d’abord…")}, ${fr("Un autre facteur important est…")}, ${fr('Enfin…')}, ${fr("Pour conclure…")}. Apabila dituturkan, ia melakukan apa yang dilakukan perenggan di atas kertas.</p>
      ${one("Tout d’abord, l’art raconte l’histoire de la communauté. De plus, il réunit plusieurs générations. Cependant, il doit aujourd’hui trouver de nouveaux publics.", "Dengarkan: peralihan dalam sebuah ucapan")}`,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: "Peralihan, satu tugas pada satu masa",
  },
  {
    kicker: '3.9 · comparisons', title: "Membandingkan", sub: "plus, moins dan aussi … que",
    body: `
      <p class="lede">Perbandingan ialah tatabahasa untuk menghuraikan seni: bangunan ini, gaya itu, dahulu dan sekarang.</p>
      <p>Dalam rajah katedral (biru) berubah ketinggian di sebelah muzium, dan garis merah menandakan ketinggian muzium:</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="fr">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>Dengan kata sifat: ${fr("plus / moins / aussi + kata sifat + que")}. Kata sifat tetap sepadan: ${fr("La tour est plus haute que le musée.")}</li>
        <li>Dengan kata nama: ${fr("plus de / moins de / autant de + kata nama + que")} (${fr("autant de tableaux que")}); dengan kata kerja, ${fr("plus que, moins que, autant que")} (${fr("Elle peint plus que moi.")}).</li>
        <li>Superlatif mengulang kata sandang apabila kata sifat mengikuti kata nama: ${fr("l’œuvre la plus célèbre du musée")}. Perhatikan ${fr('de')} (daripada / di) selepasnya, bukan ${fr('dans')}.</li>
        <li>Bentuk tak sekata: ${M.IRREG.map(([a, b, c]) => `${fr(a)} → ${fr(b)}, ${fr(c)}`).join('; ')}. ${fr("Meilleur")} ialah kata sifat (filem yang lebih baik), ${fr('mieux')} kata keterangan (dia menyanyi lebih baik).</li>
      </ul>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "Lebih tinggi, sama tinggi, kurang tinggi",
  },
  {
    kicker: '3.10 · register', title: "Tu atau vous", sub: "seorang kawan, atau sebuah panel juri",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a jury.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="fr">${r.fr}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.fr, `Dengarkan: kepada ${r.who}`)).join(' ')}
      <p>The pronouns, the verbs and the vocabulary move together: ${fr('ça')} becomes ${fr('cela')}, a question by intonation (${fr("Tu viens ?")}) becomes one by inversion (${fr("Viendrez-vous ?")}).</p>
      <ul>
        <li>${fr("Vous")} is both the polite singular and every plural: a group of friends is ${fr('vous')} too.</li>
        <li>Where the line falls varies across the francophone world: in Québec ${fr('tu')} reaches further (colleagues, often strangers of your age); in France, ${fr('vous')} stays longer with adults you don’t know.</li>
      </ul>
      <p>Your Project Presentation is a formal talk: open with ${fr("Bonjour à tous")} or ${fr("Aujourd’hui, je vais vous présenter…")}, not ${fr("Salut, les amis !")} Avoid fillers (${fr("genre, euh, tu vois")}); the delivery row lists them among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "Jurangnya ialah ragam bahasa",
  },
  {
    kicker: '3.11 · research strategies', title: "Menyelidik projek", sub: "daripada sumber kepada faktor",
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
    kicker: '3.12 · the Project Presentation', title: "Pembentangan Projek", sub: `${M.PRES.prep} minit untuk bersedia, ${M.PRES.talk} untuk bercakap`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="fr">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${fr("le patrimoine")}, ${fr("la tradition orale")}, ${fr("ça me donne la chair de poule")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Bonjour à tous. Aujourd’hui, je vais vous présenter comment l’art raconte l’histoire d’une communauté de Dakar. Je vais parler de trois facteurs : la parole des griots, les fresques et les festivals.", "Dengarkan: satu pembukaan")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "Lima bahagian, mengikut susunan dituturkan",
  },
  {
    kicker: '3.13 · rate and intonation', title: "Rentak dan intonasi", sub: "cara pernyataan menjadi soalan",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points.</p>
      <p>In everyday French a yes/no question often has exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${fr(M.TONE.forms[0])} falls at the end; ${fr(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "Dengarkan: soalan" : "Dengarkan: pernyataan")).join(' ')}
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
  land: { text: "Dunia berbahasa Perancis di kedua-dua belah Atlantik: Perancis, Afrika Barat, Haiti dan Québec.", facts: () => [["tempat ditanda", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.fr}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one outing could be chosen, so the bars add to more than 100%.`, facts: () => R.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "Muzium: bar yang diketengahkan oleh laporan, dan dijelaskan dengan lawatan sekolah.", facts: () => [[R[M.CHART_KEY][0], `${R[M.CHART_KEY][1]}%`]] },
  radio: { text: "Sumber audio: seorang wartawan dan seorang anak muda Montréal, ditulis untuk Atlas, dalam bahasa Perancis Québec.", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "Tahun aliran itu berpatah: titik terendah, selepas itu setiap tahun meningkat.", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["kembali melebihi " + T.years[0], String(T.years[up])]] },
  article: { text: "Sebuah artikel yang ditulis untuk Atlas, ayat demi ayat: apa yang dilakukan oleh setiap satu.", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "Victor Hugo, « Demain, dès l’aube… »: tiga rangkap, dua belas baris, satu perjalanan yang diceritakan dalam kala hadapan.", facts: () => [['stanzas', `${M.POEM.stanzas.length}`], ['tense', "le futur simple"]] },
  walk: { text: "Perjalanan itu, satu rangkap pada satu masa. Yang ketiga (merah) memutar puisi itu: yang dinantikan berada di dalam kubur.", facts: s => [["rangkap dipaparkan", `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.stanzas.length}`]] },
  poster: { text: "Sebuah poster yang ditulis untuk Atlas: tajuk, butiran, seruan untuk bertindak.", facts: () => [["seruan untuk bertindak", M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: "Satu ayat dengan klausa relatif: qui menggantikan subjek yang diulang.", facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: "Ayat kedua. Subjeknya mengulang subjek ayat pertama, jadi ia boleh menjadi klausa relatif.", facts: () => [['', M.REL.b]] },
  transitions: { text: "Peralihan dikumpulkan mengikut tugas.", facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.fr.join(', ')]]; } },
  towers: { text: "Sebuah muzium hipotetikal (kiri) dan katedral (kanan).", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "Ketinggian muzium, dibawa merentas: di atasnya, plus haut; sama paras, aussi haut que; di bawahnya, moins haut.", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "Ragam bahasa sebagai jarak: tu untuk kawan, vous untuk panel juri.", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.fr]]; } },
  sources: { text: `Penyelidikan untuk topik latihan: ${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `Pembentangan dalam lima bahagian: ${M.PRES.talk} minit, sekurang-kurangnya ${M.PRES.factors} faktor.`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "Perkataan yang sama sebagai pernyataan dan soalan: hanya nada suku kata terakhir yang berbeza.", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};
