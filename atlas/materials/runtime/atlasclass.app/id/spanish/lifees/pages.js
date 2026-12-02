// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the story, the race guide, the audio scripts) is written
// for Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/id/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Dengarkan") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Kehidupan masa kini", sub: "kehidupan sehari-hari, dan membandingkannya di antara komunitas",
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([a, b]) => `<li>${es(a)} (${b})</li>`).join('')}</ul>
      <p>The figure runs one day on two strips: ${M.MEALS.es.es} (red) and ${M.MEALS.us.es} (blue). The meals land at different hours. In Spain the main meal, ${es("la comida")}, comes at about ${M.clock(M.MEALS.es.meals[1][1])} and dinner around ${M.clock(M.MEALS.es.meals[3][1])}, with a ${es('merienda')} (an afternoon snack) between; in many US towns lunch is at noon and dinner by ${M.clock(M.MEALS.us.meals[2][1])}. These are typical times, not rules, and they vary by family and region.</p>
      <p>A schedule is a <b>practice</b>. The interesting question is the <b>perspective</b> under it, and that is what the unit’s comparison tasks ask for: not “they eat later”, but what a long midday meal says about how a community values time, work and company.</p>
      <p>The unit’s recommended contexts: ${M.CONTEXTS.join(', ')}. Its interpretive skills are the hardest two in the course, drawing conclusions and inferring what is implied; its speaking skills prepare the Project Q&A.</p>`,
    cam: { target: [ST.day - 0.6, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'madrid', look: {}, scene: 'day',
    fig: "Satu hari, dua komunitas",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "Membaca di antara baris", sub: "sebuah teks sastra: apa yang ditunjukkan tetapi tidak pernah dikatakannya",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely say how anyone feels; they show it.</p>
      <p>Read this short story, written for Atlas:</p>
      ${passage(M.STORY.lines)}
      ${say(M.STORY.lines.map(l => ['A', l]), "Dengarkan ceritanya", 'lecture')}
      <p>The story never says that Lucía is emigrating, or that her family is sad. The figure lights the line that implies the first (red) and the clues that support the second (blue):</p>
      ${rows(M.STORY.infer, r => `<tr><td>kalimat ${r.line + 1}: ${r.says}</td><td>${r.means}</td></tr>`)}
      <p>Inference questions look like ${es("¿Qué se puede inferir de…?")}, ${es("¿Qué sugiere la frase…?")} or ${es("¿Por qué nadie habló en el coche?")} The right answer is never stated in the text, but every part of it is supported by something that is. Two tests for each choice:</p>
      <ul>
        <li>Can you point to the words that support it? A choice that is plausible but rests on nothing in the text is a trap.</li>
        <li>Is it the smallest step from the text? ${es("Solo ida")} supports “she is leaving for a long time”, not “she is angry with her parents”.</li>
      </ul>`,
    cam: { target: [ST.infer, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'story', look: {}, scene: 'infer',
    fig: "Apa yang disiratkan cerita itu",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "Menarik kesimpulan dari dua sumber", sub: "sebuah bagan, sebuah laporan, dan apa yang mengikuti dari keduanya",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the last questions usually need both sources.</p>
      <p>The chart (${M.SPORT.place}):</p>
      ${rows([['', '%'], ...M.SPORT.rows], ([a, b]) => `<tr><td lang="es">${a || M.SPORT.title}</td><td>${b}${b === '%' ? '' : '%'}</td></tr>`)}
      <p>The report, with a reporter and a student (written for Atlas; Argentine voices):</p>
      ${say(M.REPORT, "Dengarkan laporannya", 'report', M.REPORT_LANG)}
      <p>Each source alone gives a fact. The chart shows a trend (drawn red through the bars): the share falls with every age group, from ${M.SPORT.rows[0][1]}% to ${M.SPORT.rows.at(-1)[1]}%. The report gives a cause: university and weekend jobs (${es("ya no me daban los tiempos")}, I didn’t have the time any more). Together they support a conclusion neither states: young people drop sport because adult schedules leave no room for it, which is why coaches propose evening clubs.</p>
      <p>A logical conclusion stays inside the evidence. ${es("Los jóvenes argentinos odian el deporte")} goes far beyond it; ${es("los horarios de estudio y trabajo influyen en el abandono del deporte")} is supported by both sources.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 44 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "Tren yang melewati batang-batang",
  },
  {
    kicker: '5.3 · instructional guidance', title: "Panduan instruksional", sub: "serangkaian instruksi, didengar: apa yang harus dilakukan, dan mengapa",
    body: `
      <p class="lede">Instructional Guidance adalah jenis tugas mendengarkan: rekaman yang memberitahumu cara melakukan sesuatu. Pertanyaan menanyakan apa yang harus dilakukan, dalam urutan apa, dan alasan di balik sebuah langkah.</p>
      <p>Pesan seorang penyelenggara lomba (ditulis untuk Atlas; disuarakan dari Spanyol):</p>
      ${say(M.STEPS.map(st => ['A', st.es]), "Dengarkan panduannya", 'announcement')}
      ${rows(M.STEPS, st => `<tr><td lang="es">${st.es}</td><td>${st.en}</td></tr>`)}
      <p>Langkah-langkahnya adalah <b>perintah</b> (${es("inscríbete, recoge, bebe, para, avisa")}); perintah negatif memakai bentuk subjungtif (${es("no estrenes")}). Dengarkan kata urutan yang menertibkannya: ${es("primero, antes de, después, por último, si…")}.</p>
      <p>Langkah merah membutuhkan inferensi. ${es(M.STEPS[M.STEP_INFER].es)} tidak memberi alasan; kamulah yang menyediakannya: sepatu baru bisa menyebabkan lecet, jadi pakailah sepatu yang sudah kamu pakai sebelumnya. Pertanyaan seperti ${es("¿Por qué se recomienda no estrenar zapatillas?")} mengharapkan persis langkah itu dari instruksi menuju tujuannya.</p>`,
    cam: { target: [ST.guide, 0.6, 0], az: -6, el: 50, dist: 42 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "Lima langkah, satu untuk disimpulkan di antaranya",
  },
  {
    kicker: '5.4 · the subjunctive after doubt', title: "Keraguan dan kepastian", sub: "pemicu memilih modus",
    body: `
      <p class="lede">Klausa yang sama berubah modus menurut kata kerja di depannya. Kepastian mempertahankan indikatif; keraguan dan penyangkalan memakai subjungtif.</p>
      <p>Setiap tuas pada gambar adalah pemicu; saat ditarik, kata kerja klausa berbalik:</p>
      ${rows(M.DOUBT, d => `<tr><td lang="es">${d.t} ${M.CLAUSE.subj} <b>${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind}</b> ${M.CLAUSE.rest}.</td><td>${d.en} jadwal itu sehat</td><td>${d.mood === 'subj' ? 'subjunctive' : 'indicative'}</td></tr>`)}
      <ul>
        <li><b>Subjungtif</b>: ${M.MORE_DOUBT.subj.map(es).join(', ')}.</li>
        <li><b>Indikatif</b>: ${M.MORE_DOUBT.ind.map(es).join(', ')}.</li>
      </ul>
      <p>Jebakannya adalah bentuk negatif: ${es("creo que es")} tetapi ${es("no creo que sea")}; ${es("dudo que sea")} tetapi ${es("no dudo que es")}. Tanyakan apakah penutur menyajikan klausa itu sebagai benar. Jika ya, indikatif; jika diragukan, disangkal, atau hanya mungkin, subjungtif.</p>
      <p>Tugas opini membutuhkan ini terus-menerus: ${es("No creo que el móvil sea el problema; creo que el problema es…")}</p>`,
    cam: { target: [ST.doubt, 0.8, 0], az: 0, el: 40, dist: 34 }, lit: 'levers', look: {}, scene: 'doubt',
    fig: "Sebuah tuas membalik klausa",
  },
  {
    kicker: '5.5 · the subjunctive after emotion', title: "Perasaan terhadap orang lain", sub: "que + subjungtif, atau infinitif",
    body: `
      <p class="lede">Saat kamu bereaksi terhadap apa yang dilakukan orang lain, klausa memakai subjungtif. Saat kamu bereaksi terhadap apa yang kamu lakukan sendiri, pakai infinitif.</p>
      <ul>
        <li>${es(M.EMOTION.two.words.join(' ') + '.')} (${M.EMOTION.two.en}) Dua subjek, ${es('yo')} merasakan dan ${es('tú')} datang: ${es('que')} + subjungtif (merah).</li>
        <li>${es(M.EMOTION.one.words.join(' ') + '.')} (${M.EMOTION.one.en}) Satu subjek: infinitif (biru).</li>
      </ul>
      <p>Pemicu emosi dan penilaian:</p>
      ${rows(M.EMOTION.triggers, ([a, b]) => `<tr><td lang="es">${a}…</td><td>${b}…</td></tr>`)}
      <p>Bentuk subjungtif kini menukar vokalnya: kata kerja <i>-ar</i> memakai <i>e</i> (${es("hablar → hable, hables")}), kata kerja <i>-er/-ir</i> memakai <i>a</i> (${es("comer → coma; vivir → viva")}), dibangun dari bentuk yo (${es("tener → tengo → tenga; venir → vengo → venga")}).</p>
      <p>Pada Project Q&A, bereaksi dengan ${es("Me sorprendió que…")} atau ${es("Es una pena que…")} menunjukkan ragam struktur yang dihargai baris penguasaan bahasa.</p>`,
    cam: { target: [ST.emotion, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'two', look: {}, scene: 'emotion',
    fig: "Dua subjek atau satu",
  },
  {
    kicker: '5.6 · future and conditional', title: "Rencana dan hipotesis", sub: "apa yang akan terjadi, dan apa yang akan terjadi seandainya",
    body: `
      <p class="lede">Kala depan menempatkan sebuah rencana pada garis waktu; kondisional mengambangkan sebuah kemungkinan di atasnya.</p>
      <p>Pada gambar, dua rencana mendarat di strip (biru) dan sebuah hipotesis melayang di atasnya (merah):</p>
      ${rows(M.PLANS, q => `<tr><td lang="es">${q.es}</td><td>${q.en}</td><td>${q.kind}</td></tr>`)}
      <p>Keduanya dibangun dari seluruh infinitif, dengan satu set akhiran masing-masing:</p>
      ${rows([['', 'future', 'conditional'], ...M.PERSONS.map((p, i) => [p, M.FUT[i], M.COND[i]])], r => `<tr>${r.map(c => `<td lang="es">${c}</td>`).join('')}</tr>`)}
      <p>Beberapa kata kerja memendekkan batangnya pada keduanya: ${M.STEMS.map(([a, b]) => es(`${a} → ${b}`)).join(', ')} (${es("tendré, tendría")}).</p>
      <p>Untuk hipotesis tentang masa kini atau depan, polanya adalah ${es('si')} + subjungtif imperfek, lalu kondisional: ${es(M.PLANS[2].es)} Pakai kala depan untuk yang kamu yakini (${es("En veinte años, la música seguirá…")}), kondisional untuk yang kamu bayangkan, dan kamu menjawab pertanyaan “bagaimana jika” pada Q&A dengan modus yang tepat.</p>`,
    cam: { target: [ST.future + 1, 1.8, 0], az: -6, el: 24, dist: 40 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "Rencana pada garis, sebuah harapan di atasnya",
  },
  {
    kicker: '5.7 · por and para', title: "Por dan para", sub: "jalan yang dilalui, dan tujuannya",
    body: `
      <p class="lede">Keduanya diterjemahkan <i>untuk</i>, tetapi mereka melihat ke arah berbeda: ${es('para')} menunjuk ke depan pada sebuah tujuan; ${es('por')} melihat jalur, sebab, atau pertukaran.</p>
      <p>Pada gambar seorang pelancong berjalan ${es("por el centro")} (biru, jalur yang sudah dilalui) dalam perjalanan ${es("para Lima")} (merah, tujuan):</p>
      ${rows(M.PORPARA, ([w, use, a, b]) => `<tr><td lang="es">${w}</td><td>${use}</td><td lang="es">${a}</td><td>${b}</td></tr>`)}
      <p>Uji cepat: jika kamu bisa mengatakan <i>agar</i>, <i>menuju</i>, atau <i>paling lambat (tenggat)</i>, itu ${es('para')}; jika kamu bisa mengatakan <i>melalui</i>, <i>karena</i>, <i>sebagai ganti</i>, atau <i>dengan perantaraan</i>, itu ${es('por')}.</p>
      <p>Ungkapan tetap dengan ${es('por')} layak dipelajari utuh: ${es("por eso")} (itulah sebabnya), ${es("por ejemplo")}, ${es("por fin")}, ${es("por lo tanto")} (karena itu), ${es("por un lado… por otro…")}. Tiga yang terakhir adalah penanda kohesi yang dicari rubrik.</p>`,
    cam: { target: [ST.porpara, 1, 0.6], az: -8, el: 30, dist: 54 }, lit: 'goal', look: {}, scene: 'porpara',
    fig: "Melalui kota, menuju tujuan",
  },
  {
    kicker: '5.8 · register', title: "Register", sub: "seberapa dekat kamu berdiri dari orang yang kamu ajak bicara",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The figure draws register as distance.</p>
      ${rows(M.SITUATIONS, s => `<tr><td>${s.who}</td><td lang="es">${s.es}</td><td>${s.form}</td></tr>`)}
      <p>Register is more than ${es('tú')} or ${es('usted')}. It is also vocabulary (${es("¿Me podría decir…?")} against ${es("¿Me dices…?")}), greetings (${es("Buenos días")} against ${es("¿Qué tal?")}), and how much slang you use.</p>
      <p>Which form to use depends on the place and the relationship: in Spain many students say ${es('tú')} to their teachers; in much of Latin America ${es('usted')} is usual with teachers and older people, and some families use it with grandparents. When you are unsure, ${es('usted')} is the safe choice with an adult you don’t know.</p>
      <p>On the exam, the Q&A’s interlocutor sets the register in the question. Answer in the form you are addressed in, and stay consistent: switching between ${es('tú')} and ${es('usted')} in one answer reads as a lack of control.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "Dekat untuk seorang teman, jauh untuk seorang pewawancara",
  },
  {
    kicker: '5.9 · self-correction and fluency', title: "Memperbaiki kekeliruan dengan suara keras", sub: "memantau, memperbaiki, dan kata pengisi yang wajar",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction in spoken exchanges. In speech you cannot erase, so you repair.</p>
      <p>In the figure, a speaker says ${es('fue')} (red) where ${es('fui')} was needed, hears it, says ${es('perdón')} and repairs it (blue):</p>
      <p>${es(M.FIX.words.join(' '))}</p>
      ${one(M.FIX.words.join(' '), "Dengarkan: sebuah kekeliruan dan perbaikannya")}
      <p>The repair is worth making when it changes meaning (${es('fue')} means <i>he or she went</i>; ${es('fui')} means <i>I went</i>). A tiny slip that doesn’t, let it go: stopping to fix every ending costs fluency, which has its own row.</p>
      <p>The exam asks for an appropriate rate of speech and effective intonation. When you need a second to think, a Spanish filler sounds natural where <i>umm</i> does not:</p>
      <p>${M.FILLERS.map(es).join(' · ')}</p>
      <p>The rubric’s lowest fluency level names “frequent repetition, filler words (e.g., umm, uh)”; one ${es('pues')} before a thought is not that.</p>`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "Sebuah kekeliruan, disadari dan diperbaiki",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "Menyebut sumber saat berbicara", sub: "menyebut dari mana setiap gagasan berasal",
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
    fig: "Setiap sumber dirangkai ke sang penutur",
  },
  {
    kicker: '5.11 · cultural comparison', title: "Membuat perbandingan budaya", sub: "dua komunitas, baris demi baris",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The figure ties two columns together a row at a time.</p>
      <p>An example: ${M.COMPARE.left} (blue) against ${M.COMPARE.right}.</p>
      ${rows([['', "Spanyol", 'US'], ...M.COMPARE.rows.map(r => [r.kind, r.a, r.b])], r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)}
      <p>A strong comparison has three moves, and the figure’s ties are the second one:</p>
      <ul>
        <li><b>Name the same thing in both</b>: compare like with like (two midday meals, not a meal and a holiday).</li>
        <li><b>Say how they are alike or different</b>: ${es("mientras que, en cambio, a diferencia de, al igual que, tanto… como…")}.</li>
        <li><b>Explain why</b>: reach the perspective (reflect on its significance). ${es("En España la comida es una pausa compartida, mientras que en mi instituto el almuerzo es un descanso rápido entre clases; esto muestra que…")}</li>
      </ul>
      <p>Compare, don’t rank. ${es("Su costumbre es mejor")} is an opinion; ${es("su costumbre refleja otra forma de valorar el tiempo")} is understanding.</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "Dua kolom, dikaitkan baris demi baris",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "Tanya Jawab Proyek, secara mendalam", sub: "empat pertanyaan, masing-masing 40 detik, 9 poin",
    body: `
      <p class="lede">Setelah presentasimu, seorang lawan bicara terekam mengajukan ${M.QA.qs.length} pertanyaan yang belum pernah kamu lihat. Kamu mendengar masing-masing ${M.QA.plays} kali, lalu menjawab selama ${M.QA.seconds} detik. Ini 15% dari ujian dan ${M.QA.points} poin.</p>
      ${say(M.QA.intro, "Dengarkan: pengantarnya", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `Pertanyaan ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>Empat baris pedoman penilaian:</p>
      ${rows(M.QA.rubric, ([a, n, b]) => `<tr><td>${a}</td><td>${n}</td><td>${b}</td></tr>`)}
      <p>Bentuk untuk setiap jawaban, sekitar empat kalimat dalam ${M.QA.seconds} detik: ${M.QA.shape.join(' → ')}. Jawab pertanyaan pada kalimat pertama; beri satu alasan; satu contoh dari risetmu (kutip); hubungkan kembali, idealnya ke sebuah perspektif atau ke komunitasmu sendiri.</p>
      <p>Pertanyaan 3 di atas meminta perbandingan secara terang-terangan; rubrik membutuhkannya pada setidaknya satu jawaban, jadi jika tak ada pertanyaan yang memintanya, bawalah sendiri. Pertanyaan 4 (${es('¿seguirá…?')}) mengundang kala depan; sebuah “bagaimana jika” mengundang kondisional.</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "Sebuah pertanyaan, lalu 40 detik",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  madrid: { text: "Hari biasa di Madrid: sarapan, makan utama di tengah sore, kudapan sore, makan malam larut. Waktunya berbeda menurut keluarga.", facts: () => M.MEALS.es.meals.map(([n, h]) => [n, M.clock(h)]) },
  ustown: { text: "Hari yang khas di sebuah kota AS, sebagai pembanding.", facts: () => M.MEALS.us.meals.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "Sebuah cerita yang ditulis untuk Atlas. Ia tak pernah mengatakan Lucía beremigrasi, atau bahwa ada yang sedih: ia menunjukkan keduanya.", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "inferensi dan petunjuknya" : p.clue > 0.5 && p.back < 0.5 ? "baris yang menyiratkannya" : "belum ada"]]; } },
  chart: { text: `${M.SPORT.title}: ${M.SPORT.place}.`, facts: () => M.SPORT.rows.map(([a, b]) => [a, `${b}%`]) },
  trend: { text: "Kesimpulan yang didukung bagan: persentasenya turun seiring usia. Laporan memberikan sebabnya.", facts: () => [['from', `${M.SPORT.rows[0][1]}%`], ['to', `${M.SPORT.rows.at(-1)[1]}%`]] },
  radio: { text: "Laporan audio: seorang reporter dan seorang pelajar dari Córdoba, Argentina (ditulis untuk Atlas).", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "Sebuah panduan lomba sebagai lima langkah, masing-masing sebuah perintah. Yang merah menyerahkan alasannya kepadamu untuk disimpulkan.", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["langkah-langkah keluar", `${n} of ${M.STEPS.length}`], ['inferred', "biasakan dulu sepatu baru"]]; } },
  levers: { text: "Pemicu. Ditarik untuk kepastian, klausa tetap indikatif; untuk keraguan atau penyangkalan, ia memakai subjonctif.", facts: s => { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return [[d.t, d.mood === 'subj' ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "Klausanya: kata-kata yang sama setiap kali, hanya kata kerjanya yang berganti modus.", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.sub]] },
  two: { text: "Dua subjek: satu orang merasa, yang lain bertindak. Que + subjonctif.", facts: () => [['', M.EMOTION.two.words.join(' ')]] },
  one: { text: "Satu subjek: orang yang sama merasakan dan bertindak. Infinitif.", facts: () => [['', M.EMOTION.one.words.join(' ')]] },
  strip: { text: "Waktu, dari sedikit sebelum sekarang sampai nanti.", facts: () => [['future', "rencana: akan"], ['conditional', "hipotesis: seandainya"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: `${q.kind === 'future' ? "Sebuah rencana, dalam kala depan" : "Sebuah hipotesis, dalam kondisional, di atas garis karena mungkin tidak terjadi"}.`, facts: () => [[q.es, q.en]] }])),
  road: { text: "Por: jalan yang dilalui, sebab, pertukaran, sarana.", facts: () => M.PORPARA.filter(r => r[0] === 'por').map(r => [r[1], r[2]]) },
  goal: { text: "Para: tujuan, maksud, tenggat, penerima.", facts: () => M.PORPARA.filter(r => r[0] === 'para').map(r => [r[1], r[2]]) },
  pair: { text: "Kamu dan orang yang kamu sapa. Jaraknya adalah register: dekat untuk tú, lebih jauh untuk usted.", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, t.form]]; } },
  utterance: { text: "Sebuah kalimat lisan: kekeliruan itu tetap ada (sudah diucapkan), dan perbaikan mengikutinya.", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "Sumbermu: sebuah artikel, sebuah wawancara, sebuah bagan.", facts: () => [['sources', '3']] },
  speaker: { text: "Kamu, yang sedang presentasi: setiap gagasan datang dengan nama sumbernya.", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "Sebuah kutipan yang diucapkan.", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `Sebuah perbandingan budaya: ${M.COMPARE.left} dibandingkan dengan ${M.COMPARE.right}, dikaitkan baris demi baris.`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "Lawan bicara (rekaman) dan kamu.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "Empat pertanyaan, masing-masing didengar dua kali, tidak pernah dilihat sebelumnya.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "Empat puluh detik untuk setiap jawaban: sekitar empat kalimat.", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
