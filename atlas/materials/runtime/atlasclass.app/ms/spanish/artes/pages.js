// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Bécquer's poems, quoted verbatim (source in model.js), all set inside lang="es" so translation
// leaves it alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ms/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "Dengar") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (lines, who) => `<blockquote lang="es">${lines.join('<br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed();

export const PAGES = [
  {
    kicker: "Bab 3", title: "Seni dan kreativiti", sub: "apa yang dihasilkan sesebuah masyarakat, dan apa yang dikatakannya",
    body: `
      <p class="lede">Unit 3 bertanya bagaimana seni membentuk kehidupan harian, bagaimana ia mencerminkan dan mencabar perspektif sesebuah budaya, dan bagaimana ia merekodkan sejarah.</p>
      <p>Rajah menyematkan lima tempat warisan seni di seluruh dunia berbahasa Sepanyol:</p>
      <ul>${M.SITES.map(s => `<li>${es(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>Konteks unit ini ialah seni bina, warisan seni, keindahan dan estetika, fesyen dan reka bentuk, kesusasteraan, dan seni visual serta persembahan. Soalan pentingnya, dalam bahasa Sepanyol CED: ${es("¿Qué impacto tienen el arte y la creatividad en la vida diaria?")} dan ${es("¿De qué manera el arte desafía y refleja las perspectivas culturales?")}</p>
      <p>Unit ini penting dua kali. Kemahiran membacanya (data, aliran, cara sesuatu teks dibina) merentasi seluruh bahagian aneka pilihan. Dan projek kursus College Board untuk 2026–27 bersandar padanya, dengan muzik sebagai kanta: Pembentangan Projek yang anda berikan pada hari peperiksaan dibina dalam bab ini.</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'alhambra', look: {}, scene: 'map',
    fig: "Lima tempat warisan seni",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "Alat muzik sebagai produk", sub: "cajón, peña, dan mengapa ia penting",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has, and music the one this year’s project asks about.</p>
      <p>The figure builds one example from Peru:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${es(p.es)}): ${p.eg}.</li>`).join('')}</ul>
      <p>The cajón was developed by Afro-Peruvian musicians on Peru’s coast. In ${M.CAJON.year} Peru’s Instituto Nacional de Cultura declared it ${es("Patrimonio Cultural de la Nación")}. That declaration is evidence of a perspective: a state saying that this music, long associated with one community, belongs to the whole country’s heritage.</p>
      <p>This is the move the presentation rubric rewards. ‘The cajón is a wooden box’ describes a product. ‘Peruvians play it at a peña, where music, food and dance are shared’ adds a practice. ‘It was declared national heritage, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("El cajón nació en la costa del Perú, y hoy se toca en peñas de todo el país.", "Dengar: satu ayat tentang cajón")}`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Alat muzik yang berdiri di atas sebuah perspektif",
  },
  {
    kicker: '3.2 · data points', title: "Membaca data", sub: "sebuah carta dan laporan yang membincangkannya",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="es">${M.SURVEY.title}</th><th>%</th></tr>${M.SURVEY.rows.map(([k, v]) => `<tr><td lang="es">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas; voices from Spain):</p>
      ${say(M.REPORT, "Dengar laporan itu", 'report')}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${es("¿Qué porcentaje de jóvenes escucha rock?")} (${M.SURVEY.rows[2][1]}%).</li>
        <li><b>A comparison</b>: the report says pop and reggaeton are ${es("casi empatados")}, and the chart shows why: ${M.SURVEY.rows[0][1]}% against ${M.SURVEY.rows[1][1]}%, a gap of ${M.SURVEY.rows[0][1] - M.SURVEY.rows[1][1]} points.</li>
        <li><b>What the numbers don’t say</b>: the chart puts flamenco (red) at ${M.SURVEY.rows[M.CHART_KEY][1]}%; only the voice tells you young people know it through their families. A question that asks about both sources wants both halves.</li>
      </ul>
      <p>Respondents could choose more than one genre, so the bars add to more than 100%: read each as a share of all those asked.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Bar yang dibicarakan oleh laporan itu",
  },
  {
    kicker: '3.3 · patterns and trends', title: "Corak dan aliran", sub: "apa yang berubah, dan bila ia berpusing",
    body: `
      <p class="lede">Aliran ialah arah banyak titik data bersama-sama. Soalan aliran bertanya ke arah mana, bila ia berpusing, dan sebanyak mana.</p>
      <p>Rajah menunjukkan enam tahun pengunjung sebuah muzium bandar, dalam ribu (hipotesis):</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>Bacalah ia sebagai kisah dengan satu perubahan arah. Pengunjung jatuh daripada ${T.v[0]} ribu kepada ${T.v[lo]} ribu pada ${T.years[lo]} (merah), kemudian naik setiap tahun selepas itu, melepasi paras ${T.years[0]} pada ${T.years[up]}.</p>
      <p>Bahasa Sepanyol bagi aliran wajar dipelajari sebagai satu set:</p>
      <ul>
        <li>${es("aumentar, subir, crecer")} (naik); ${es("disminuir, bajar, caer")} (jatuh); ${es("mantenerse estable")} (kekal stabil).</li>
        <li>${es("alcanzar su punto más alto / más bajo")} (memuncak / mencecah dasar); ${es('superar')} (melepasi); ${es('recuperarse')} (pulih).</li>
        <li>${es("el doble, la mitad, un tercio")}; ${es("en un 20 %")} (sebanyak 20%); ${es("de cada diez, siete")}.</li>
      </ul>
      <p>Satu pilihan lazim: ${es("El número de visitantes se recuperó y superó el nivel anterior.")} Benar di sini. Perangkapnya: ${es("disminuyó de forma constante")} (ia jatuh sekali sahaja) dan ${es("se mantuvo estable")} (ia tidak pernah berbuat demikian).</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: "Satu kejatuhan, kemudian pemulihan",
  },
  {
    kicker: '3.4 · how an article is organized', title: "Cara sesebuah artikel dibina", sub: "pancingan, latar belakang, perkembangan, suara, kesimpulan",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Questions ask ${es("¿Cómo está organizado el artículo?")} or ${es("¿Qué función tiene el tercer párrafo?")}</p>
      <p>An article written for Atlas (the neighborhood and Marta are hypothetical; the muralists are real):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="es">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps back in time to Mexican muralism of the 1920s, when Rivera, Orozco and Siqueiros painted public walls so that ‘todo el pueblo pudiera ver su propia historia’. Its function is not to tell you about Rivera; it gives the San Juan mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${es("primero… después… finalmente")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 30 }, lit: 'article', look: {}, scene: 'article',
    fig: "Setiap ayat dan tugasnya",
  },
  {
    kicker: '3.5 · literary text', title: "Sebuah teks sastera", sub: "Bécquer, dan bentuk sebuah puisi",
    body: `
      <p class="lede">Teks Sastera ialah satu jenis tugasan bacaan: sebuah puisi, sebuah cerita, sebuah babak. Soalan bertanya apa maksudnya dan bagaimana ia dibina.</p>
      ${verse(M.POEM.lines, M.POEM.who)}
      <p>(“Untuk satu pandangan, sebuah dunia; untuk satu senyuman, sebuah syurga; untuk satu ciuman… saya tidak tahu apa yang akan saya berikan untuk satu ciuman!”)</p>
      ${say(M.POEM.lines.map(l => ['A', l]), "Dengar puisi itu", 'lecture')}
      <p>Strukturnya ialah <b>gradasi</b>, dilukis dalam rajah sebagai anak tangga: setiap baris menawarkan lebih banyak untuk hadiah yang lebih besar (satu pandangan, sebuah dunia; satu senyuman, sebuah syurga). Dua baris pertama selari sepenuhnya (biru). Baris ketiga bermula sama dan kemudian putus (merah): tiada harga yang cukup besar untuk satu ciuman, dan puisi itu menyatakannya dengan meninggalkan coraknya sendiri.</p>
      <p>Soalan tentang puisi seperti ini:</p>
      <ul>
        <li>${es("¿Qué recurso usa el poeta en los dos primeros versos?")} Paralelisme (${es('paralelismo')}).</li>
        <li>${es("¿Qué efecto tiene la ruptura del tercer verso?")} Ia menunjukkan perasaan yang terlalu besar untuk corak itu.</li>
        <li>Kosa kata kesusasteraan: ${es("el verso")} (baris), ${es("la estrofa")} (bait), ${es("el tono")}, ${es("la metáfora")}, ${es("la exclamación")}.</li>
      </ul>`,
    cam: { target: [ST.poem + 1, 2.3, 0], az: -6, el: 8, dist: 30 }, lit: 'climb', look: {}, scene: 'poem',
    fig: "Setiap hadiah lebih besar daripada yang sebelumnya",
  },
  {
    kicker: '3.6 · promotional material', title: "Sebuah poster", sub: "tajuk, butiran, dan seruan untuk bertindak",
    body: `
      <p class="lede">Bahan promosi dibina untuk membuat anda melakukan sesuatu. Strukturnya hampir selalu sama: tajuk yang menarik perhatian, butiran yang memberitahu, seruan untuk bertindak.</p>
      <p>Sebuah poster yang ditulis untuk Atlas (festival itu hipotesis):</p>
      ${passage(M.POSTER.lines)}
      <p>Tajuk (biru) menamakan acara; baris 3 hingga 5 ialah fakta yang diperlukan pembaca (bila, di mana, berapa harganya, apa untuk kanak-kanak); baris ${M.POSTER.call + 1} (merah) ialah seruan untuk bertindak: ${es(M.POSTER.lines[M.POSTER.call])} Perhatikan ${es('tú')} tidak rasmi (${es("¿Tocas…? ¡Inscríbete!")}): poster itu bercakap dengan jiran-jirannya sebagai rakan.</p>
      <p>Soalan tentang poster menumpu pada khalayak (${es("¿A quién se dirige?")}: pemuzik dan keluarga kejiranan), tujuan, butiran, dan inferens: ${es("hasta completar el aforo")} (sehingga penuh) mencadangkan bahawa tiba awal adalah bijak.</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "Apa yang poster minta anda lakukan",
  },
  {
    kicker: '3.7 · relative pronouns', title: "Menyambung idea dengan que", sub: "kata ganti relatif sebagai kohesi",
    body: `
      <p class="lede">Use cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${es(M.REL.a)} ${es(M.REL.b)} In the figure the repeated ${es("Frida Kahlo")} (red) gives way to ${es('que')} (red), and the second sentence becomes a clause (blue) inside the first:</p>
      <p>${es(M.REL.joined.join(' '))}</p>
      <table class="data">${M.RELATIVES.map(([r, e, x]) => `<tr><td lang="es">${r}</td><td>${e}</td><td lang="es">${x}</td></tr>`).join('')}</table>
      <ul>
        <li>${es("Que")} covers most cases, people and things alike. After a preposition, people take ${es('quien')}: ${es("la artista de quien te hablé")}.</li>
        <li>${es("Lo que")} refers to an idea, not a noun: ${es("Lo que me sorprendió fue el color.")}</li>
        <li>${es("Cuyo")} agrees with what is owned, not with the owner: ${es("un pintor cuyas obras")}.</li>
      </ul>
      <p>The rubric’s organization row names relative pronouns among the cohesive devices that make a response easy to follow; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.4], az: 0, el: 46, dist: 50 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "Dua ayat menjadi satu",
  },
  {
    kicker: '3.8 · transitions', title: "Peralihan", sub: "perkataan yang memberitahu pendengar ke mana anda menuju",
    body: `
      <p class="lede">Peralihan ialah papan tanda: setiap satu memberitahu pendengar bagaimana idea seterusnya berkaitan dengan yang lalu. Papan itu mengumpulkannya mengikut tugas, satu baris pada satu masa.</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="es">${t.es.join(', ')}</td></tr>`).join('')}</table>
      <p>Dua peringatan:</p>
      <ul>
        <li>${es("Aunque")} menyambung klausa dalam satu ayat (${es("Aunque es caro, vale la pena.")}); ${es("sin embargo")} memulakan yang baharu selepas noktah atau koma bertitik.</li>
        <li>${es("Ya que")} memberi sebab sebelum atau selepas; ${es("por eso")} memberi akibat selepas.</li>
      </ul>
      <p>Untuk pembentangan, tambahkan peralihan yang menstrukturkan ucapan: ${es("En primer lugar…")}, ${es("Otro factor importante es…")}, ${es("Por último…")}, ${es("Para concluir…")}. Apabila dituturkan, ia melakukan apa yang dilakukan oleh perenggan pada kertas.</p>
      ${one("En primer lugar, la música refleja la historia de la comunidad. Además, une a varias generaciones. Sin embargo, hoy compite con otros géneros.", "Dengarkan: peralihan dalam sebuah ucapan")}`,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: "Peralihan, satu tugas pada satu masa",
  },
  {
    kicker: '3.9 · comparisons', title: "Membandingkan", sub: "más, menos dan tan … como",
    body: `
      <p class="lede">Perbandingan ialah tatabahasa untuk memerihalkan seni: bangunan ini, gaya itu, dahulu dan sekarang.</p>
      <p>Dalam rajah katedral (biru) berubah ketinggian di sebelah muzium, dan garis merah menandakan ketinggian muzium:</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="es">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>Ketaksamaan: ${es("más / menos + kata sifat + que")}. Kesamaan: ${es("tan + kata sifat + como")}; dengan kata nama, ${es("tanto, tanta, tantos, tantas + kata nama + como")} (${es("tantos cuadros como")}).</li>
        <li>Superlatif: ${es("el / la / los / las + más + kata sifat + de")}: ${es("la obra más famosa del museo")}.</li>
        <li>Empat bentuk tak sekata: ${M.IRREG.map(([a, b, c]) => `${es(a)} → ${es(b)}, ${es(c)}`).join('; ')}. (${es("Mayor")} dan ${es('menor')} untuk umur; untuk saiz, ${es("más grande")}.)</li>
        <li>Dengan nombor, ${es("más de")}: ${es("más de cien cuadros")}.</li>
      </ul>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "Lebih tinggi, sama tinggi, kurang tinggi",
  },
  {
    kicker: '3.10 · register', title: "Register", sub: "seorang rakan, atau panel hakim",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a panel.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="es">${r.es}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.es, `Dengarkan: kepada ${r.who}`)).join(' ')}
      <p>The verbs, the pronouns and the vocabulary all move together. To a group in Latin America, ${es('ustedes')} serves for friends and strangers alike; in Spain, friends are ${es('vosotros')} (${es("¿Venís a mi presentación?")}).</p>
      <p>Your Project Presentation is a formal talk to an audience: open with ${es("Buenos días")} or ${es("Hoy les voy a presentar…")}, not ${es("¡Hola, chicos!")}. Avoid slang and fillers (${es("o sea, tipo, ¿sabes?")}); the delivery row of the rubric lists filler words among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "Jurangnya ialah ragam bahasa",
  },
  {
    kicker: '3.11 · research strategies', title: "Menyelidik projek", sub: "daripada sumber kepada faktor",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project gives you a packet of 6–8 sources in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic: ${es(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="es">${s}</td><td lang="es">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘Latin America’, but the Afro-Peruvian coast, or Andalusian flamenco.</li>
        <li><b>Pick three factors</b> the prompt can be explained by, and look for one specific example of each.</li>
        <li><b>Keep sources in Spanish and note them</b> (${es("Según un artículo de…")}): you are asked to reference sources appropriately, and the presentation rubric wants examples drawn from research, not from general knowledge.</li>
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
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="es">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${es("el patrimonio")}, ${es("la tradición oral")}, ${es("se me pone la piel de gallina")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Buenos días. Hoy les voy a presentar cómo la música afroperuana expresa la identidad de una comunidad de la costa del Perú. Voy a hablar de tres factores: los instrumentos, las letras y las fiestas.", "Dengarkan: satu pembukaan")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "Lima bahagian, mengikut susunan dituturkan",
  },
  {
    kicker: '3.13 · rate and intonation', title: "Rentak dan intonasi", sub: "cara pernyataan menjadi soalan",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points, and fluency 2 of the Q&amp;A’s.</p>
      <p>In Spanish a yes/no question can have exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${es(M.TONE.forms[0])} falls at the end; ${es(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "Dengarkan: soalan" : "Dengarkan: pernyataan")).join(' ')}
      <ul>
        <li>Questions with a question word (${es("¿Dónde…? ¿Por qué…?")}) usually fall, like statements.</li>
        <li>In a list, the voice rises on each item and falls on the last: ${es("los instrumentos, las letras y las fiestas")}.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
        <li><b>Linking</b>: Spanish runs words together (${es('vienes‿al‿concierto')}). Practice your opening and transitions aloud until they flow.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 38 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "Nada, suku kata demi suku kata",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Dunia berbahasa Sepanyol di kedua-dua belah Atlantik.", facts: () => [["tempat ditandakan", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.es}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one genre could be chosen, so the bars add to more than 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "Flamenco: palang terendah kecuali satu, yang dijelaskan oleh laporan melalui ingatan keluarga.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "Sumber audio: seorang wartawan dan seorang pendengar muda, ditulis untuk Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "Tahun aliran itu berpatah: titik terendah, selepas itu setiap tahun meningkat.", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["kembali melebihi " + T.years[0], String(T.years[up])]] },
  article: { text: "Sebuah artikel yang ditulis untuk Atlas, ayat demi ayat: apa yang dilakukan oleh setiap satu.", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "Bécquer, Rima XXIII: empat baris, satu gradasi dan satu putus.", facts: () => [['lines', `${M.POEM.lines.length}`], ['device', "paralelismo, gradación"]] },
  climb: { text: "Gradasi: setiap baris menawarkan lebih banyak. Baris ketiga dan keempat (merah) memecahkan corak: tiada harga yang mencukupi.", facts: s => [["baris ditunjukkan", `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.lines.length}`]] },
  poster: { text: "Sebuah poster yang ditulis untuk Atlas: tajuk, butiran, seruan untuk bertindak.", facts: () => [["seruan untuk bertindak", M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: "Satu ayat dengan klausa relatif: que menggantikan subjek yang berulang.", facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: "Ayat kedua. Subjeknya mengulang subjek ayat pertama, jadi ia boleh menjadi klausa relatif.", facts: () => [['', M.REL.b]] },
  transitions: { text: "Peralihan dikumpulkan mengikut tugas.", facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.es.join(', ')]]; } },
  towers: { text: "Sebuah muzium hipotetikal (kiri) dan katedral (kanan).", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "Ketinggian muzium, dibawa merentas: di atasnya, más alto; sama paras, tan alto como; di bawah, menos alto.", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "Register sebagai jarak: tú untuk seorang rakan, ustedes (atau usted) untuk sebuah panel.", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.es]]; } },
  sources: { text: `Penyelidikan untuk topik latihan: ${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `Pembentangan dalam lima bahagian: ${M.PRES.talk} minit, sekurang-kurangnya ${M.PRES.factors} faktor.`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "Perkataan yang sama sebagai pernyataan dan soalan: hanya nada suku kata terakhir yang berbeza.", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};
