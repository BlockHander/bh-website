// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the story, the race guide, the audio scripts) is written
// for Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ms/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Dengar") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Kehidupan kontemporari", sub: "kehidupan harian, dan membandingkannya merentasi komuniti",
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([a, b]) => `<li>${es(a)} (${b})</li>`).join('')}</ul>
      <p>The figure runs one day on two strips: ${M.MEALS.es.es} (red) and ${M.MEALS.us.es} (blue). The meals land at different hours. In Spain the main meal, ${es("la comida")}, comes at about ${M.clock(M.MEALS.es.meals[1][1])} and dinner around ${M.clock(M.MEALS.es.meals[3][1])}, with a ${es('merienda')} (an afternoon snack) between; in many US towns lunch is at noon and dinner by ${M.clock(M.MEALS.us.meals[2][1])}. These are typical times, not rules, and they vary by family and region.</p>
      <p>A schedule is a <b>practice</b>. The interesting question is the <b>perspective</b> under it, and that is what the unit’s comparison tasks ask for: not “they eat later”, but what a long midday meal says about how a community values time, work and company.</p>
      <p>The unit’s recommended contexts: ${M.CONTEXTS.join(', ')}. Its interpretive skills are the hardest two in the course, drawing conclusions and inferring what is implied; its speaking skills prepare the Project Q&A.</p>`,
    cam: { target: [ST.day - 0.6, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'madrid', look: {}, scene: 'day',
    fig: "Satu hari, dua komuniti",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "Membaca yang tersirat", sub: "teks sastera: apa yang ditunjukkannya tetapi tidak pernah dikatakannya",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely say how anyone feels; they show it.</p>
      <p>Read this short story, written for Atlas:</p>
      ${passage(M.STORY.lines)}
      ${say(M.STORY.lines.map(l => ['A', l]), "Dengar cerita itu", 'lecture')}
      <p>The story never says that Lucía is emigrating, or that her family is sad. The figure lights the line that implies the first (red) and the clues that support the second (blue):</p>
      ${rows(M.STORY.infer, r => `<tr><td>ayat ${r.line + 1}: ${r.says}</td><td>${r.means}</td></tr>`)}
      <p>Inference questions look like ${es("¿Qué se puede inferir de…?")}, ${es("¿Qué sugiere la frase…?")} or ${es("¿Por qué nadie habló en el coche?")} The right answer is never stated in the text, but every part of it is supported by something that is. Two tests for each choice:</p>
      <ul>
        <li>Can you point to the words that support it? A choice that is plausible but rests on nothing in the text is a trap.</li>
        <li>Is it the smallest step from the text? ${es("Solo ida")} supports “she is leaving for a long time”, not “she is angry with her parents”.</li>
      </ul>`,
    cam: { target: [ST.infer, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'story', look: {}, scene: 'infer',
    fig: "Apa yang dibayangkan oleh cerita itu",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "Membuat kesimpulan daripada dua sumber", sub: "sebuah carta, sebuah laporan, dan apa yang terhasil daripada kedua-duanya",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the last questions usually need both sources.</p>
      <p>The chart (${M.SPORT.place}):</p>
      ${rows([['', '%'], ...M.SPORT.rows], ([a, b]) => `<tr><td lang="es">${a || M.SPORT.title}</td><td>${b}${b === '%' ? '' : '%'}</td></tr>`)}
      <p>The report, with a reporter and a student (written for Atlas; Argentine voices):</p>
      ${say(M.REPORT, "Dengar laporan itu", 'report', M.REPORT_LANG)}
      <p>Each source alone gives a fact. The chart shows a trend (drawn red through the bars): the share falls with every age group, from ${M.SPORT.rows[0][1]}% to ${M.SPORT.rows.at(-1)[1]}%. The report gives a cause: university and weekend jobs (${es("ya no me daban los tiempos")}, I didn’t have the time any more). Together they support a conclusion neither states: young people drop sport because adult schedules leave no room for it, which is why coaches propose evening clubs.</p>
      <p>A logical conclusion stays inside the evidence. ${es("Los jóvenes argentinos odian el deporte")} goes far beyond it; ${es("los horarios de estudio y trabajo influyen en el abandono del deporte")} is supported by both sources.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 44 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "Aliran melalui bar",
  },
  {
    kicker: '5.3 · instructional guidance', title: "Panduan arahan", sub: "satu set arahan, didengar: apa yang perlu dilakukan, dan mengapa",
    body: `
      <p class="lede">Panduan Arahan ialah jenis tugasan mendengar: rakaman yang memberitahu anda cara melakukan sesuatu. Soalan bertanya apa yang perlu dilakukan, dalam urutan apa, dan sebab di sebalik sesuatu langkah.</p>
      <p>Mesej penganjur perlumbaan (ditulis untuk Atlas; dituturkan dari Sepanyol):</p>
      ${say(M.STEPS.map(st => ['A', st.es]), "Dengar panduan itu", 'announcement')}
      ${rows(M.STEPS, st => `<tr><td lang="es">${st.es}</td><td>${st.en}</td></tr>`)}
      <p>Langkah-langkahnya ialah <b>perintah</b> (${es("inscríbete, recoge, bebe, para, avisa")}); perintah negatif menggunakan bentuk subjunktif (${es("no estrenes")}). Dengar perkataan urutan yang menyusunnya: ${es("primero, antes de, después, por último, si…")}.</p>
      <p>Langkah merah memerlukan inferens. ${es(M.STEPS[M.STEP_INFER].es)} tidak memberi sebab; anda yang membekalkannya: kasut baharu boleh menyebabkan lepuh, jadi pakai kasut yang sudah anda biasakan. Soalan seperti ${es("¿Por qué se recomienda no estrenar zapatillas?")} mengharapkan tepat langkah itu daripada arahan kepada tujuannya.</p>`,
    cam: { target: [ST.guide, 0.6, 0], az: -6, el: 50, dist: 42 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "Lima langkah, satu untuk dibaca yang tersirat",
  },
  {
    kicker: '5.4 · the subjunctive after doubt', title: "Keraguan dan kepastian", sub: "pencetus memilih ragam",
    body: `
      <p class="lede">Klausa yang sama berubah mood bersama kata kerja di hadapannya. Kepastian mengekalkan indikatif; keraguan dan penafian menggunakan subjunktif.</p>
      <p>Setiap tuil dalam rajah ialah pencetus; apabila ia dihayun, kata kerja klausa itu bertukar:</p>
      ${rows(M.DOUBT, d => `<tr><td lang="es">${d.t} ${M.CLAUSE.subj} <b>${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind}</b> ${M.CLAUSE.rest}.</td><td>${d.en} jadual itu sihat</td><td>${d.mood === 'subj' ? 'subjunctive' : 'indicative'}</td></tr>`)}
      <ul>
        <li><b>Subjunktif</b>: ${M.MORE_DOUBT.subj.map(es).join(', ')}.</li>
        <li><b>Indikatif</b>: ${M.MORE_DOUBT.ind.map(es).join(', ')}.</li>
      </ul>
      <p>Perangkapnya ialah negatif: ${es("creo que es")} tetapi ${es("no creo que sea")}; ${es("dudo que sea")} tetapi ${es("no dudo que es")}. Tanyakan sama ada penutur mengemukakan klausa itu sebagai benar. Jika ya, indikatif; jika ia diragui, dinafikan atau hanya mungkin, subjunktif.</p>
      <p>Tugasan pendapat memerlukan ini sentiasa: ${es("No creo que el móvil sea el problema; creo que el problema es…")}</p>`,
    cam: { target: [ST.doubt, 0.8, 0], az: 0, el: 40, dist: 34 }, lit: 'levers', look: {}, scene: 'doubt',
    fig: "Satu tuas menukar klausa",
  },
  {
    kicker: '5.5 · the subjunctive after emotion', title: "Perasaan terhadap orang lain", sub: "que + subjunktif, atau infinitif",
    body: `
      <p class="lede">Apabila anda bertindak balas terhadap apa yang orang lain buat, klausa itu menggunakan subjunktif. Apabila anda bertindak balas terhadap apa yang anda sendiri buat, gunakan infinitif.</p>
      <ul>
        <li>${es(M.EMOTION.two.words.join(' ') + '.')} (${M.EMOTION.two.en}) Dua subjek, ${es('yo')} merasa dan ${es('tú')} datang: ${es('que')} + subjunktif (merah).</li>
        <li>${es(M.EMOTION.one.words.join(' ') + '.')} (${M.EMOTION.one.en}) Satu subjek: infinitif (biru).</li>
      </ul>
      <p>Pencetus emosi dan pertimbangan:</p>
      ${rows(M.EMOTION.triggers, ([a, b]) => `<tr><td lang="es">${a}…</td><td>${b}…</td></tr>`)}
      <p>Bentuk subjunktif kini menukar vokal: kata kerja <i>-ar</i> mengambil <i>e</i> (${es("hablar → hable, hables")}), kata kerja <i>-er/-ir</i> mengambil <i>a</i> (${es("comer → coma; vivir → viva")}), dibina atas bentuk yo (${es("tener → tengo → tenga; venir → vengo → venga")}).</p>
      <p>Dalam Soal Jawab Projek, bertindak balas dengan ${es("Me sorprendió que…")} atau ${es("Es una pena que…")} menunjukkan kepelbagaian struktur yang diberi ganjaran oleh baris kawalan bahasa.</p>`,
    cam: { target: [ST.emotion, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'two', look: {}, scene: 'emotion',
    fig: "Dua subjek atau satu",
  },
  {
    kicker: '5.6 · future and conditional', title: "Rancangan dan hipotesis", sub: "apa yang akan berlaku, dan apa yang akan",
    body: `
      <p class="lede">Kala depan meletakkan satu rancangan pada garis masa; kondisional mengapungkan satu kemungkinan di atasnya.</p>
      <p>Dalam rajah, dua rancangan mendarat pada jalur (biru) dan satu hipotesis melayang di atasnya (merah):</p>
      ${rows(M.PLANS, q => `<tr><td lang="es">${q.es}</td><td>${q.en}</td><td>${q.kind}</td></tr>`)}
      <p>Kedua-duanya dibina atas infinitif penuh, dengan satu set hujung kata masing-masing:</p>
      ${rows([['', 'future', 'conditional'], ...M.PERSONS.map((p, i) => [p, M.FUT[i], M.COND[i]])], r => `<tr>${r.map(c => `<td lang="es">${c}</td>`).join('')}</tr>`)}
      <p>Beberapa kata kerja memendekkan batang dalam kedua-duanya: ${M.STEMS.map(([a, b]) => es(`${a} → ${b}`)).join(', ')} (${es("tendré, tendría")}).</p>
      <p>Untuk hipotesis tentang masa kini atau depan, coraknya ialah ${es('si')} + subjunktif imperfek, kemudian kondisional: ${es(M.PLANS[2].es)} Gunakan kala depan untuk apa yang anda pasti (${es("En veinte años, la música seguirá…")}), kondisional untuk apa yang anda bayangkan, dan anda menjawab soalan “bagaimana jika” dalam Soal Jawab dengan mood yang betul.</p>`,
    cam: { target: [ST.future + 1, 1.8, 0], az: -6, el: 24, dist: 40 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "Rancangan pada garis, hasrat di atasnya",
  },
  {
    kicker: '5.7 · por and para', title: "Por dan para", sub: "laluan, dan matlamat",
    body: `
      <p class="lede">Kedua-duanya diterjemahkan sebagai <i>for</i>, tetapi mereka memandang ke arah yang berbeza: ${es('para')} menunjuk ke hadapan kepada matlamat; ${es('por')} memandang laluan, sebab atau pertukaran.</p>
      <p>Dalam rajah seorang pengembara berjalan ${es("por el centro")} (biru, laluan yang dilalui) dalam perjalanan ${es("para Lima")} (merah, destinasi):</p>
      ${rows(M.PORPARA, ([w, use, a, b]) => `<tr><td lang="es">${w}</td><td>${use}</td><td lang="es">${a}</td><td>${b}</td></tr>`)}
      <p>Ujian pantas: jika anda boleh menyebut <i>in order to</i>, <i>toward</i> atau <i>by (a deadline)</i>, ia ialah ${es('para')}; jika anda boleh menyebut <i>through</i>, <i>because of</i>, <i>in exchange for</i> atau <i>by means of</i>, ia ialah ${es('por')}.</p>
      <p>Ungkapan tetap dengan ${es('por')} patut dipelajari secara keseluruhan: ${es("por eso")} (itulah sebabnya), ${es("por ejemplo")}, ${es("por fin")}, ${es("por lo tanto")} (oleh itu), ${es("por un lado… por otro…")}. Tiga yang terakhir ialah alat kohesi yang dicari oleh rubrik.</p>`,
    cam: { target: [ST.porpara, 1, 0.6], az: -8, el: 30, dist: 54 }, lit: 'goal', look: {}, scene: 'porpara',
    fig: "Melalui pekan, menuju matlamat",
  },
  {
    kicker: '5.8 · register', title: "Register", sub: "sejauh mana anda berdiri dekat dengan orang yang anda sapa",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The figure draws register as distance.</p>
      ${rows(M.SITUATIONS, s => `<tr><td>${s.who}</td><td lang="es">${s.es}</td><td>${s.form}</td></tr>`)}
      <p>Register is more than ${es('tú')} or ${es('usted')}. It is also vocabulary (${es("¿Me podría decir…?")} against ${es("¿Me dices…?")}), greetings (${es("Buenos días")} against ${es("¿Qué tal?")}), and how much slang you use.</p>
      <p>Which form to use depends on the place and the relationship: in Spain many students say ${es('tú')} to their teachers; in much of Latin America ${es('usted')} is usual with teachers and older people, and some families use it with grandparents. When you are unsure, ${es('usted')} is the safe choice with an adult you don’t know.</p>
      <p>On the exam, the Q&A’s interlocutor sets the register in the question. Answer in the form you are addressed in, and stay consistent: switching between ${es('tú')} and ${es('usted')} in one answer reads as a lack of control.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "Dekat untuk kawan, jauh untuk penemu duga",
  },
  {
    kicker: '5.9 · self-correction and fluency', title: "Membetulkan kesilapan dengan kuat", sub: "pemantauan, pembetulan, dan perkataan pengisi yang semula jadi",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction in spoken exchanges. In speech you cannot erase, so you repair.</p>
      <p>In the figure, a speaker says ${es('fue')} (red) where ${es('fui')} was needed, hears it, says ${es('perdón')} and repairs it (blue):</p>
      <p>${es(M.FIX.words.join(' '))}</p>
      ${one(M.FIX.words.join(' '), "Dengar: kesilapan dan pembetulannya")}
      <p>The repair is worth making when it changes meaning (${es('fue')} means <i>he or she went</i>; ${es('fui')} means <i>I went</i>). A tiny slip that doesn’t, let it go: stopping to fix every ending costs fluency, which has its own row.</p>
      <p>The exam asks for an appropriate rate of speech and effective intonation. When you need a second to think, a Spanish filler sounds natural where <i>umm</i> does not:</p>
      <p>${M.FILLERS.map(es).join(' · ')}</p>
      <p>The rubric’s lowest fluency level names “frequent repetition, filler words (e.g., umm, uh)”; one ${es('pues')} before a thought is not that.</p>`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "Kesilapan, disedari dan dibetulkan",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "Memetik sumber semasa bercakap", sub: "menamakan dari mana setiap idea datang",
    body: `
      <p class="lede">Reference and cite sources appropriately. In a presentation or a Q&A answer, you cite by naming the source as you use it.</p>
      <p>The figure lifts one source at a time and threads it to the speaker (red). Phrases for it:</p>
      ${rows(M.CITES, ([a, b]) => `<tr><td lang="es">${a}</td><td>${b}</td></tr>`)}
      <p>Citing does three jobs at once on the Project Q&A:</p>
      <ul>
        <li>It answers questions like ${es("¿Cómo encontraste la información?")} or ${es("¿Qué fuente te ayudó más?")} directly.</li>
        <li>It shows research, which the presentation’s task-completion row asks for (“relevant details that are drawn from” research).</li>
        <li>It keeps the speech organized: each source a step in the answer.</li>
      </ul>
      <p>Say what kind of source it is and why it is trustworthy when it matters: ${es("una entrevista con un músico de la comunidad, así que es una opinión de primera mano")}.</p>`,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: "Setiap sumber dikaitkan dengan penutur",
  },
  {
    kicker: '5.11 · cultural comparison', title: "Membuat perbandingan budaya", sub: "dua komuniti, baris demi baris",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The figure ties two columns together a row at a time.</p>
      <p>An example: ${M.COMPARE.left} (blue) against ${M.COMPARE.right}.</p>
      ${rows([['', "Sepanyol", 'US'], ...M.COMPARE.rows.map(r => [r.kind, r.a, r.b])], r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)}
      <p>A strong comparison has three moves, and the figure’s ties are the second one:</p>
      <ul>
        <li><b>Name the same thing in both</b>: compare like with like (two midday meals, not a meal and a holiday).</li>
        <li><b>Say how they are alike or different</b>: ${es("mientras que, en cambio, a diferencia de, al igual que, tanto… como…")}.</li>
        <li><b>Explain why</b>: reach the perspective (reflect on its significance). ${es("En España la comida es una pausa compartida, mientras que en mi instituto el almuerzo es un descanso rápido entre clases; esto muestra que…")}</li>
      </ul>
      <p>Compare, don’t rank. ${es("Su costumbre es mejor")} is an opinion; ${es("su costumbre refleja otra forma de valorar el tiempo")} is understanding.</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "Dua lajur, dikaitkan baris demi baris",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "Soal Jawab Projek, secara mendalam", sub: "empat soalan, 40 saat setiap satu, 9 mata",
    body: `
      <p class="lede">Selepas pembentangan anda, seorang pelawat bicara yang dirakam bertanya ${M.QA.qs.length} soalan yang belum anda lihat. Anda mendengar setiap satu ${M.QA.plays} kali, kemudian menjawab selama ${M.QA.seconds} saat. Ia 15% daripada peperiksaan dan ${M.QA.points} markah.</p>
      ${say(M.QA.intro, "Dengar: pengenalan", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `Soalan ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>Empat baris garis panduan pemarkahan:</p>
      ${rows(M.QA.rubric, ([a, n, b]) => `<tr><td>${a}</td><td>${n}</td><td>${b}</td></tr>`)}
      <p>Satu bentuk untuk setiap jawapan, kira-kira empat ayat dalam ${M.QA.seconds} saat: ${M.QA.shape.join(' → ')}. Jawab soalan dalam ayat pertama; beri satu sebab; satu contoh daripada penyelidikan anda (petik); hubungkan semula, sebaiknya kepada satu perspektif atau komuniti anda sendiri.</p>
      <p>Soalan 3 di atas meminta perbandingan secara terang-terangan; rubrik memerlukannya dalam sekurang-kurangnya satu jawapan, jadi jika tiada soalan yang memintanya, bawa masuk sendiri. Soalan 4 (${es('¿seguirá…?')}) menjemput kala depan; soalan “bagaimana jika” menjemput kondisional.</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "Satu soalan, kemudian 40 saat",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  madrid: { text: "Hari biasa di Madrid: sarapan, hidangan utama pada pertengahan petang, snek petang, makan malam lewat. Waktu berbeza mengikut keluarga.", facts: () => M.MEALS.es.meals.map(([n, h]) => [n, M.clock(h)]) },
  ustown: { text: "Satu hari biasa di sebuah pekan AS, sebagai perbandingan.", facts: () => M.MEALS.us.meals.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "Cerita yang ditulis untuk Atlas. Ia tidak pernah mengatakan Lucía berhijrah, atau sesiapa sedih: ia menunjukkan kedua-duanya.", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "inferens dan petunjuknya" : p.clue > 0.5 && p.back < 0.5 ? "baris yang membayangkannya" : "belum ada"]]; } },
  chart: { text: `${M.SPORT.title}: ${M.SPORT.place}.`, facts: () => M.SPORT.rows.map(([a, b]) => [a, `${b}%`]) },
  trend: { text: "Kesimpulan yang disokong oleh carta: peratusan menurun dengan umur. Laporan membekalkan sebabnya.", facts: () => [['from', `${M.SPORT.rows[0][1]}%`], ['to', `${M.SPORT.rows.at(-1)[1]}%`]] },
  radio: { text: "Laporan audio: seorang wartawan dan seorang pelajar dari Córdoba, Argentina (ditulis untuk Atlas).", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "Panduan perlumbaan sebagai lima langkah, masing-masing satu perintah. Yang merah meninggalkan sebabnya untuk anda buat inferens.", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["langkah keluar", `${n} of ${M.STEPS.length}`], ['inferred', "biasakan kasut baru dahulu"]]; } },
  levers: { text: "Pencetus. Ditarik untuk kepastian, klausa kekal indikatif; untuk keraguan atau penafian, ia menggunakan subjonctif.", facts: s => { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return [[d.t, d.mood === 'subj' ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "Klausa: perkataan yang sama setiap kali, hanya kata kerja yang berubah ragam.", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.sub]] },
  two: { text: "Dua subjek: seorang berasa, seorang lagi bertindak. Que + subjonctif.", facts: () => [['', M.EMOTION.two.words.join(' ')]] },
  one: { text: "Satu subjek: orang yang sama merasa dan bertindak. Infinitif.", facts: () => [['', M.EMOTION.one.words.join(' ')]] },
  strip: { text: "Masa, dari sedikit sebelum sekarang hingga kemudian.", facts: () => [['future', "rancangan: akan"], ['conditional', "hipotesis: akan (sekiranya)"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: `${q.kind === 'future' ? "Satu rancangan, dalam kala depan" : "Satu hipotesis, dalam kondisional, di atas garisan kerana ia mungkin tidak berlaku"}.`, facts: () => [[q.es, q.en]] }])),
  road: { text: "Por: laluan melalui, sebab, pertukaran, cara.", facts: () => M.PORPARA.filter(r => r[0] === 'por').map(r => [r[1], r[2]]) },
  goal: { text: "Para: destinasi, tujuan, tarikh akhir, penerima.", facts: () => M.PORPARA.filter(r => r[0] === 'para').map(r => [r[1], r[2]]) },
  pair: { text: "Anda dan orang yang anda sapa. Jurang itu ialah daftar bahasa: dekat untuk tú, lebih jauh untuk usted.", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, t.form]]; } },
  utterance: { text: "Satu ayat lisan: kesilapan itu kekal (ia telah disebut), dan pembetulan mengikutinya.", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "Sumber anda: sebuah artikel, sebuah temu bual, sebuah carta.", facts: () => [['sources', '3']] },
  speaker: { text: "Anda, sedang membentang: setiap idea tiba bersama nama sumbernya.", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "Satu petikan yang disebut dengan kuat.", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `Perbandingan budaya: ${M.COMPARE.left} berbanding ${M.COMPARE.right}, dikaitkan baris demi baris.`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "Lawan bicara (dirakam) dan anda.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "Empat soalan, masing-masing didengar dua kali, tidak pernah dilihat lebih awal.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "Empat puluh saat untuk setiap jawapan: kira-kira empat ayat.", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
