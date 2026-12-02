// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the article, the interview, the instructions, the
// essay) is written for Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ms/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const table = (rows, head) => `<table class="data">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' lang="es"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const survey = table(M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]), [`<span lang="es">${M.SURVEY.title}</span>`, '%']);
// the essay's audio source (Fuente 1), in Spain's Spanish: written for Atlas, the teacher hypothetical
const FUENTE1 = [
  ['A', "En muchas escuelas se debate si los teléfonos móviles deben quedarse fuera del aula."],
  ['B', "Desde que guardamos los móviles al empezar la clase, los alumnos se concentran más. Pero cuando necesitamos buscar algo, los sacamos con permiso."],
  ['A', "Algunos padres, sin embargo, quieren que sus hijos puedan llamarlos en caso de emergencia."],
];

export const PAGES = [
  {
    kicker: "Bab 4", title: "Sains dan teknologi", sub: "perkataan dalam konteks, sumber yang saling berkaitan, dan esei",
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in Spanish-speaking communities, and it asks more of your Spanish: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>Its essential questions: ${es("¿Qué factores impulsan la innovación y los descubrimientos?")} (What drives innovation and discovery?), ${es("¿Cómo mejora la tecnología las comunicaciones globales?")}, and ${es("¿Qué impacto social tienen los avances científicos y tecnológicos?")}</p>
      <p>The unit’s reading and listening skills are two:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues;</li>
        <li>Connect information within or across sources;</li>
      </ul>
      <p>and its writing skills all build toward one exam task, the <b>Argumentative Essay</b>: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, ${M.ESSAY.points} points. You read two sources, hear a third (twice), and defend your own position on a question, using all three.</p>
      <p>The figure is that task in miniature. Three sources (blue) stand on the left: ${M.SOURCES.map(s => `${s.name}, ${es(s.es)}`).join('; ')}. Each is tied in turn to a claim on the right, and the claims hold up one position (red): ${es(M.POSITION)}</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: "Tiga sumber di bawah satu pendirian",
  },
  {
    kicker: '4.1 · words in context', title: "Perkataan daripada konteks", sub: "membaca perkataan asing daripada perkataan di sekelilingnya",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. On the exam, no one gives you a glossary.</p>
      <p>The figure’s sentence has one word you may not know (red): ${es(M.CONTEXT.words.join(' '))}</p>
      <p>Its neighbors light up one by one (blue): ${M.CONTEXT.cues.map(k => es(M.CONTEXT.words[k])).join(', ')}. Farmers, moisture, soil: whatever farmers do less of because a sensor measures the soil’s moisture, it must be ${M.CONTEXT.gloss}. ${es("Regar")} is to water or irrigate.</p>
      <p>Cues to use, in order:</p>
      <ul>
        <li><b>The topic</b>: what is the sentence about? A farm, a phone, a hospital narrows the field.</li>
        <li><b>The grammar</b>: ${es('riegan')} sits after a plural subject and ends in <i>-an</i>, so it is a verb in the present: something farmers do.</li>
        <li><b>Contrast and cause words</b>: ${es('porque')}, ${es('pero')}, ${es("en cambio")}, ${es("es decir")} (that is) often explain the word for you.</li>
        <li><b>The rest of the passage</b>: the word may come back in a form you know (${es("el riego")}, irrigation).</li>
      </ul>
      <p>Word-in-context questions look like ${es("¿Qué significa la palabra «riegan» en el contexto del artículo?")} or ${es("¿Qué quiere decir la expresión «…»?")} The right choice fits <i>this</i> sentence; a choice that is a real meaning of the word in another context is the usual trap.</p>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 40, dist: 56 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "Perkataan di sekelilingnya memberitahu anda perkataan itu",
  },
  {
    kicker: '4.2 · word formation', title: "Memecahkan perkataan", sub: "awalan, akar dan akhiran",
    body: `
      <p class="lede">Bahasa Sepanyol teknikal dibina daripada bahagian yang boleh anda pelajari sekali dan baca di mana-mana.</p>
      <p>Rajah memecahkan tiga perkataan, awalannya berwarna merah dan akarnya biru:</p>
      ${table(M.PARTS.map(p => [p.bits.join(' + '), p.en, p.why]))}
      <p>Bahagian yang paling banyak berfungsi dalam bacaan unit ini:</p>
      ${table(M.AFFIX, ['part', 'means', "contohnya"])}
      <p>Perkataan yang belum pernah anda lihat, seperti ${es('reutilizable')}, terurai sebagai ${es('re-')} (semula) + ${es('utiliz-')} (guna) + ${es('-able')}: boleh digunakan semula. Gabungkan ini dengan petunjuk konteks halaman terakhir dan kebanyakan perkataan baharu akan terbongkar.</p>`,
    cam: { target: [ST.parts, 0.5, 0.8], az: 0, el: 50, dist: 34 }, lit: 'p0', look: {}, scene: 'parts',
    fig: "Awalan, akar, akhiran",
  },
  {
    kicker: '4.3 · cognates', title: "Kata serumpun dan kawan palsu", sub: "bila perkataan Inggeris yang serupa membantu, dan bila ia menipu",
    body: `
      <p class="lede">Sains dan teknologi penuh dengan kognat, perkataan Sepanyol yang kelihatan seperti perkataan Inggeris kerana kedua-duanya datang daripada Latin atau Yunani. Kebanyakannya membantu; beberapa menyesatkan.</p>
      <p>Dalam rajah setiap perkataan Sepanyol diikat kepada perkataan Inggeris yang serupa. Kognat sebenar bertukar biru; yang palsu bertukar merah, dengan makna sebenarnya:</p>
      ${table(M.COGNATES.map(c => [c.es, c.looks, c.means]), ["Sepanyol", "kelihatan seperti", 'means'])}
      <p>Kognat palsu yang muncul berulang kali:</p>
      ${table(M.FALSE)}
      <p>Dalam peperiksaan, pengganggu (distractor) sering ialah kawan palsu: pilihan yang membaca ${es('actual')} sebagai “actual” sedangkan teks bermaksud “current”. Apabila kognat menjadikan ayat pelik, uji makna yang lain.</p>`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "Perkataan serupa yang benar dan palsu",
  },
  {
    kicker: '4.4 · article and chart', title: "Menghubungkan artikel dengan carta", sub: "fakta yang sama dalam perkataan dan dalam nombor",
    body: `
      <p class="lede">Connect information within or across sources. The Article and Chart task gives you both and asks what they say together.</p>
      <p>The article (written for Atlas; the school is hypothetical):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>And the chart (${M.SURVEY.place}):</p>
      ${survey}
      <p>In the figure a red tie joins sentence ${M.ARTICLE.link + 1} to the bar it describes: ${es("casi ocho de cada diez alumnos")} is the chart’s ${M.SURVEY.rows[M.CHART_KEY][1]}%. Questions on the pair work the same way:</p>
      <ul>
        <li>${es("Según el gráfico, …")} reads one number; ${es("Según el artículo y el gráfico, …")} needs both.</li>
        <li>The article rounds and paraphrases (${es("casi ocho de cada diez")}); the chart is exact. Match the claim to the bar.</li>
        <li>The chart can complicate the article. Sentence 4’s students who use the phone to look things up are the chart’s ${M.SURVEY.rows[2][1]}% (${es(M.SURVEY.rows[2][0])}), not a handful.</li>
      </ul>`,
    cam: { target: [ST.chart + 0.4, 2.2, 0], az: -8, el: 16, dist: 46 }, lit: 'link', look: {}, scene: 'chart',
    fig: "Satu ayat diikat kepada barnya",
  },
  {
    kicker: '4.5 · the interview', title: "Mendengar temu bual", sub: "soalan dan jawapan, saling berkaitan",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Argentine voices (the engineer and her app are hypothetical):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "Dengar temu bual itu", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The problem (her grandfather ${es("regaba a ojo")}, watered by eye, and lost water in dry years) explains the invention.</li>
        <li>The invention (${es("unos sensores miden la humedad del suelo")}) answers the problem.</li>
        <li>The cost question leads to the solution for small growers: ${es("las cooperativas")} share the sensors.</li>
      </ul>
      <p>Argentine Spanish you will hear: ${es('vos')} for <i>tú</i>, and <i>ll</i> and <i>y</i> pronounced “sh” (${es('lluvia')}, ${es('ya')}). The exam draws its audio from across the Spanish-speaking world.</p>
      <p>Questions to expect: ${es("¿Por qué decidió la ingeniera crear la aplicación?")} (cause), ${es("¿Cómo resuelve el problema del costo?")} (connection), and one that goes beyond: ${es("¿Qué pregunta sería apropiada para continuar la entrevista?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "Soalan, jawapan, soalan, jawapan",
  },
  {
    kicker: '4.6 · instructional guidance', title: "Arahan dan nasihat", sub: "mendengar langkah, memberikannya",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas, in a Mexican voice:</p>
      ${listen(M.STEPS.map(s => ['A', s.es]), { lang: M.STEPS_LANG, label: "Dengar arahan itu", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one negative command is red:</p>
      ${passage(M.STEPS.map(s => s.es))}
      <p>Instructions are almost all commands (the next page), and order matters: questions ask ${es("¿Qué se debe hacer primero?")} or ${es("¿Qué recomienda la grabación que NO hagas?")} Listen for sequence words: ${es('primero')}, ${es('después')}, ${es('luego')}, ${es("por último")}, ${es("antes de")}, ${es("en cuanto")} (as soon as).</p>
      <p>To give advice yourself, soften the command: ${es("Te recomiendo que…")}, ${es("Es mejor que…")}, ${es('Deberías…')} (you should), ${es("Si yo fuera tú, …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "Lima langkah, mengikut urutan",
  },
  {
    kicker: '4.7 · commands', title: "Perintah", sub: "tú dan usted, afirmatif dan negatif",
    body: `
      <p class="lede">Four command forms cover almost every instruction you will read or give. The board lights them a row at a time.</p>
      ${table(M.CMD_VERBS.map((v, c) => [v, ...M.CMDS.map(r => r[c])]), ['', ...M.CMD_ROWS])}
      <ul>
        <li><b>Tú, affirmative</b>: the él/ella form of the present: ${es('apaga')}, ${es('guarda')}. Eight short irregulars: ${M.IRREG.map(([a, b]) => `${es(a)} → ${es(b)}`).join(', ')}.</li>
        <li><b>Tú, negative</b>, and <b>both usted forms</b>: the present subjunctive (two pages on): ${es("no apagues")}, ${es('apague')}, ${es("no apague")}. Spelling keeps the sound: ${es('apagar')} → ${es('apague')}, ${es('buscar')} → ${es('busque')}.</li>
        <li><b>Pronouns</b> attach to the end of an affirmative command and go before a negative one: ${es("Apágalo")}, ${es("No lo apagues")}. The attached form needs a written accent to keep its stress.</li>
      </ul>
      <p>Choose the form for your audience: a friend gets ${es('tú')}; a teacher, an official or the reader of a formal text gets ${es('usted')}. Printed instructions often use ${es('usted')} or the infinitive (${es("No fumar")}).</p>`,
    cam: { target: [ST.commands, 0, 0.4], az: 0, el: 56, dist: 34 }, lit: 'cmd', look: {}, scene: 'commands',
    fig: "Empat baris perintah",
  },
  {
    kicker: '4.8 · the subjunctive', title: "Subjungtif selepas cadangan", sub: "satu pencetus membalikkan klausa",
    body: `
      <p class="lede">Sesetengah kata kerja dan ungkapan menekan satu suis: kata kerja dalam klausa selepasnya masuk ke dalam subjunktif.</p>
      <p>Rajah mempunyai empat tuil. Tiga dihayun, dan kata kerja klausa berubah daripada ${es(M.CLAUSE.ind)} kepada ${es(M.CLAUSE.subj)} (merah); yang keempat kekal mati, dan kata kerja kekal indikatif (biru):</p>
      ${table(M.TRIG.map(t => [`${t.es} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}`, t.en, t.why]))}
      <ul>
        <li><b>Pencetus</b> dalam unit ini: cadangan dan permintaan (${es("recomendar, aconsejar, pedir, sugerir que")}), hasrat (${es("querer, esperar, preferir que")}), dan pertimbangan tak peribadi (${es("es importante, es necesario, es mejor, es posible que")}).</li>
        <li><b>Dua subjek.</b> Suis hanya berfungsi apabila klausa mempunyai subjek baharu: ${es("Quiero que apagues el celular")} tetapi ${es("Quiero apagar el celular")}.</li>
        <li><b>Fakta kekal indikatif</b>: ${es("es verdad que")}, ${es("es cierto que")}, ${es("sé que")}.</li>
      </ul>
      <p>Membentuknya: ambil bentuk yo kala kini, buang <i>-o</i>, dan tukar vokal (kata kerja -ar mengambil <i>e</i>, kata kerja -er dan -ir mengambil <i>a</i>):</p>
      ${table(M.SUBJ_FORMS.map(([a, b, c]) => [a, b, c]), ['infinitive', "yo, kala kini", 'subjunctive'])}
      <p>Enam kata kerja tak sekata: ${M.SUBJ_IRREG.map(([a, b]) => `${es(a)} → ${es(b)}`).join(', ')}.</p>`,
    cam: { target: [ST.subj, 0.8, -0.4], az: 0, el: 34, dist: 36 }, lit: 'triggers', look: {}, scene: 'subj',
    fig: "Tekan suis, tukar mod",
  },
  {
    kicker: '4.9 · se', title: "Se: tiada sesiapa yang tertentu", sub: "se tak peribadi dan pasif",
    body: `
      <p class="lede">Bahasa Sepanyol saintifik dan teknikal sering tidak menyebut siapa yang melakukan tindakan. ${es("Se")} ialah caranya.</p>
      <p>Dengan kata nama, kata kerja sepadan dengan kata nama itu, seperti gustar. Dalam rajah kata nama (biru) menjadi jamak dan kata kerja (merah) mengikutinya: ${M.SE.map(g => `${es(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      ${table(M.SE_MORE)}
      <ul>
        <li><b>Se pasif</b>: ${es("se + verb + noun")}, kata kerja tunggal atau jamak untuk sepadan: ${es("se necesitan voluntarios")}.</li>
        <li><b>Se tak peribadi</b>: tiada kata nama, kata kerja sentiasa tunggal: ${es("se trabaja mucho")}, ${es("se dice que…")} (orang kata bahawa…).</li>
      </ul>
      <p>Petua membaca: dalam artikel, ${es("se descubrió")}, ${es("se desarrolló")}, ${es("se espera")} melaporkan apa yang ditemui, dibangunkan atau dijangka tanpa menamakan siapa. Soalan yang bertanya siapa yang melakukannya mungkin tiada jawapan dalam teks, dan pilihan yang betul menyatakannya.</p>`,
    cam: { target: [ST.se, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'sesentence', look: {}, scene: 'se',
    fig: "Kata kerja mengikut kata nama",
  },
  {
    kicker: '4.10 · integrating sources', title: "Menggunakan ketiga-tiga sumber", sub: "bukti, dipetik, untuk pendirian anda",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B, and it is all or nothing past two: two sources earn 1 point, all three earn 2.</p>
      <p>A practice prompt, with the stable wording of the exam: ${es(`Vas a escribir un ensayo argumentativo para un curso universitario sobre el siguiente tema: ${M.ESSAY.prompt}`)}</p>
      <p>Its three sources are this chapter’s: Fuente 1, an audio report (Spain’s Spanish; written for Atlas):</p>
      ${listen(FUENTE1, { lang: M.LANG, label: "Dengar Fuente 1", kind: 'report', plays: M.ESSAY.plays })}
      <p>Fuente 2, the article on the Valparaíso school, and Fuente 3, the survey chart (four pages back). In the figure each is tied to a claim (red ties).</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${es("La directora afirma: «No queremos castigar la tecnología, sino aprender a usarla» (Fuente 2).")}</li>
        <li><b>Paraphrase</b>: ${es("Un profesor explica que los alumnos se concentran más cuando guardan el móvil (Fuente 1).")}</li>
        <li><b>Cite a number</b>: ${es(`Según la encuesta, el ${M.SURVEY.rows[2][1]} % usa el celular para buscar información (Fuente 3).`)}</li>
      </ul>
      <p>The CED allows citing by title, author or source number. Verbs that introduce a source: ${es("según, afirma, explica, señala, sostiene, muestra")}.</p>`,
    cam: { target: [ST.sources, 1.6, 0], az: 18, el: 22, dist: 34 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "Setiap sumber diikat kepada satu tuntutan",
  },
  {
    kicker: '4.11 · organization', title: "Menyusun esei", sub: "lima perenggan, satu pendirian",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Row D gives 2 points to an essay that is easy to follow, with an introduction and a conclusion.</p>
      <p>The figure deals the essay out a paragraph at a time:</p>
      ${table(M.PARAS.map(p => [`${p.name}: ${p.es}`, p.role]))}
      <p>A model introduction and first body paragraph for the practice prompt (written for Atlas):</p>
      <blockquote lang="es">Hoy casi todos los estudiantes llevan un celular en el bolsillo. Aunque el teléfono puede distraer, creo que las escuelas deben limitar su uso, no prohibirlo, porque también sirve para aprender.</blockquote>
      <blockquote lang="es">Es cierto que el celular distrae: según la encuesta de Valparaíso (Fuente 3), el ${M.SURVEY.rows[0][1]} % de los estudiantes lo usa para enviar mensajes durante las clases. Sin embargo, el mismo gráfico muestra que el ${M.SURVEY.rows[2][1]} % lo usa para buscar información, y en el artículo (Fuente 2) algunos alumnos explican que lo necesitan para buscar palabras. Por lo tanto, una regla clara, como guardar el móvil y sacarlo con permiso (Fuente 1), es mejor que una prohibición total.</blockquote>
      <p>Notice the position in the introduction’s last sentence (Row A), all three sources in one paragraph (Row B), and a claim explained, not only reported (Row C: ${es("por lo tanto")} draws the conclusion from the evidence).</p>
      <p>Build the paragraphs around your claims, not around the sources. The CED’s scoring notes put an essay organized as ‘source-by-source summaries rather than claims’ at 1 point in Row D, not 2.</p>
      <p>Plan before you write: of the ${M.ESSAY.minutes} minutes, spend the first few listing each source’s main point and deciding which side each supports.</p>`,
    cam: { target: [ST.essay, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "Esei, perenggan demi perenggan",
  },
  {
    kicker: '4.12 · cohesive devices', title: "Menghubungkan idea", sub: "peralihan yang memberitahu pembaca apa yang menyusul",
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas.</p>
      <p>The figure keeps one sentence, ${es(M.LINK.a)}, and changes the connector (red) after it. Each connector tells the reader what the next sentence (blue) will do:</p>
      ${table(M.LINK.pairs.map(p => [`${M.LINK.a} ${p.c} ${p.b}`, p.en, p.does]))}
      <p>A set to have ready:</p>
      ${table(M.CONNECTORS)}
      <p>Two notes. ${es("Aunque")} takes the indicative for a fact and the subjunctive for a concession you don’t vouch for: ${es("aunque el celular distrae")} (it does), ${es("aunque el celular distraiga")} (even if it does). And variety counts: the rubric’s top organization score names a ‘variety of cohesive devices’, so an essay that says ${es('también')} five times reads as limited.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0.4], az: 0, el: 40, dist: 44 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: "Satu penghubung, empat arah",
  },
  {
    kicker: "Peperiksaan · Esei Hujah", title: "Bagaimana esei dimarkahkan", sub: "lima baris, sepuluh mata",
    body: `
      <p class="lede">Soalan 3 Bahagian I: ${M.ESSAY.minutes} minit, ${M.ESSAY.weight} daripada peperiksaan, dinilai pada lima baris untuk ${M.ESSAY.points} markah.</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "apa yang diperlukan untuk skor tertinggi"])}
      <p>Rajah mengisi papan untuk satu esei sampel: ${M.SCORED.reduce((a, b) => a + b, 0)} daripada ${M.ESSAY.points}. Ia mengambil pendirian yang jelas, menggunakan ketiga-tiga sumber dan menerangkan tuntutannya, tetapi organisasi dan kawalan bahasanya meninggalkan markah.</p>
      <p>Bagaimana tugasan berjalan pada hari peperiksaan:</p>
      <ul>
        <li>Anda membaca gesaan dan dua sumber bercetak semasa kira detik ${M.ESSAY.countdown} minit sebelum audio dimainkan.</li>
        <li>Sumber audio dimainkan ${M.ESSAY.plays} kali. Catat nota kali pertama tentang perkara utama, kali kedua tentang butiran dan nombor.</li>
        <li>Nota CED untuk Baris A: pendirian yang berkelayakan (‘bergantung kepada …’) masih mendapat markah jika ia menjawab gesaan; esei dalam bahasa Inggeris tidak mendapat apa-apa.</li>
        <li>Baris B mengira sumber yang digunakan untuk menyokong pendirian, jadi sumber yang hanya anda ringkaskan kurang membantu berbanding yang anda berhujah dengannya.</li>
      </ul>`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "Rubrik, diisi baris demi baris",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  srcs: { text: "Tiga sumber Esei Hujahan: laporan audio yang didengar dua kali, sebuah artikel dan sebuah carta. Baris B: dua sumber memperoleh 1 markah, ketiga-tiganya memperoleh 2.", facts: s => [["diikat kepada tuntutan", `${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length} daripada 3`]] },
  position: { text: "Pendirian: satu jawapan yang jelas kepada gesaan, disokong oleh tuntutan (Baris A, 1 mata).", facts: () => [['here', M.POSITION]] },
  csentence: { text: "Satu ayat dengan satu perkataan tidak dikenali. Jirannya ialah petunjuk: topik, tatabahasa, perkataan sebab.", facts: () => [["dalam bahasa Inggeris", M.CONTEXT.en]] },
  unknown: { text: `Perkataan yang tidak diketahui: riegan, daripada regar, menyiram atau mengairi.`, facts: () => [["dibaca daripada", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.PARTS.map((p, i) => [`p${i}`, { text: `${p.word}: ${p.en}.`, facts: () => [['parts', p.bits.join(' + ')], ['', p.why]] }])),
  cog: { text: "Perkataan Sepanyol diikat kepada perkataan Inggeris yang serupa. Kognat sebenar (biru) bermaksud sama; kognat palsu (merah) tidak.", facts: () => M.COGNATES.map(c => [c.es, c.means]) },
  article: { text: "Artikel yang ditulis untuk Atlas; sekolahnya hipotetikal. Ayat 2 ialah yang diukur oleh carta.", facts: () => [["ayat berkaitan", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `Satu tinjauan (hipotesis): ${M.SURVEY.place}. Lebih daripada satu jawapan dibenarkan.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  link: { text: "Hubungan: “casi ocho de cada diez” dalam artikel ialah bar pertama dalam carta.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  speakers: { text: "Seorang hos radio dan seorang jurutera, ditulis untuk Atlas, dengan suara Argentina.", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "Giliran temu bual itu, mengikut urutan: soalan biru, jawapan kertas.", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "Arahan sebagai perintah, mengikut urutan. Perintah negatif (merah) menggunakan subjunktif.", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  cmd: { text: "Perintah: tú afirmatif ialah bentuk él kala kini; tú negatif dan kedua-dua bentuk usted ialah subjunktif kini.", facts: s => { const k = M.turn(s, 'commands', 4).k; return [[M.CMD_ROWS[k], M.CMDS[k].join(', ')]]; } },
  triggers: { text: "Pencetus: cadangan, hasrat dan pertimbangan meletakkan klausa seterusnya dalam subjunktif; pernyataan fakta tidak.", facts: s => { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return [[t.es, t.subj ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "Klausa selepas pencetus. Kata kerjanya berubah mod; selebihnya kekal sama.", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.subj]] },
  sesentence: { text: "Se pasif: kata kerja sepadan dengan kata nama yang mengikutinya.", facts: s => { const p = M.seU(M.U(s, 'se')); return [['now', M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  paras: { text: "Sebuah esei sebagai lima perenggan: pengenalan dengan pendirian, tiga perenggan isi dengan sumber, kesimpulan.", facts: () => M.PARAS.map(p => [p.name, p.es]) },
  connector: { text: "Satu penghubung memberitahu pembaca apa yang akan dilakukan oleh ayat seterusnya: menambah, membezakan, menyimpulkan, menggambarkan.", facts: s => { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return [[p.c, p.does]]; } },
  rubric: { text: `Rubrik Esei Hujahan: baris A hingga E, ${M.ESSAY.points} mata.`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
