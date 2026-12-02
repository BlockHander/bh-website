// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the story, the race guide, the audio scripts) is written
// for Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/id/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Dengarkan") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Kehidupan masa kini", sub: "kehidupan sehari-hari, dan membandingkannya di antara komunitas",
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([a, b]) => `<li>${it(a)} (${b})</li>`).join('')}</ul>
      <p>The figure runs one day on two strips: ${M.MEALS.it.it} (red) and ${it(M.MEALS.us.it)} (blue). The meals land at different hours. In Italy ${it("il pranzo")} comes at about ${M.clock(M.MEALS.it.meals[1][1])} and ${it("la cena")} around ${M.clock(M.MEALS.it.meals[3][1])}, with a ${it('merenda')} (an afternoon snack, a fixture of children’s days) between; in many US towns lunch is at noon and dinner by ${M.clock(M.MEALS.us.meals[2][1])}. These are typical times, not rules: dinner tends to be later in the South than in the North, and families differ.</p>
      <p>A schedule is a <b>practice</b>. The interesting question is the <b>perspective</b> under it, and that is what the unit’s comparison tasks ask for: not “they eat later”, but what a meal shared at the table says about how a community values time, work and company.</p>
      <p>The unit’s recommended contexts: ${M.CONTEXTS.join(', ')}. Its interpretive skills are the hardest two in the course, drawing conclusions and inferring what is implied; its speaking skills prepare the Project Q&A.</p>`,
    cam: { target: [ST.day - 0.6, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'italy', look: {}, scene: 'day',
    fig: "Satu hari, dua komunitas",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "Membaca di antara baris", sub: "sebuah teks sastra: apa yang ditunjukkan tetapi tidak pernah dikatakannya",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely say how anyone feels; they show it.</p>
      <p>Read this short story, written for Atlas:</p>
      ${passage(M.STORY.lines)}
      ${say(M.STORY.lines.map(l => ['A', l]), "Dengarkan ceritanya", 'lecture')}
      <p>It is told in the ${it("passato remoto")} (${it("lasciò, guardò, parlò, disse")}), the usual tense of written stories; recognize it as a past event, as you would the passato prossimo.</p>
      <p>The story never says that Giulia is emigrating, or that her family is sad. The figure lights the line that implies the first (red) and the clues that support the second (blue):</p>
      ${rows(M.STORY.infer, r => `<tr><td>kalimat ${r.line + 1}: ${r.says}</td><td>${r.means}</td></tr>`)}
      <p>Inference questions look like ${it("Che cosa si può dedurre da…?")}, ${it("Che cosa suggerisce la frase…?")} or ${it("Perché nessuno parlò in macchina?")} The right answer is never stated in the text, but every part of it is supported by something that is. Two tests for each choice:</p>
      <ul>
        <li>Can you point to the words that support it? A choice that is plausible but rests on nothing in the text is a trap.</li>
        <li>Is it the smallest step from the text? ${it("Solo andata")} supports “she is leaving for a long time”, not “she is angry with her parents”.</li>
      </ul>`,
    cam: { target: [ST.infer, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'story', look: {}, scene: 'infer',
    fig: "Apa yang disiratkan cerita itu",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "Menarik kesimpulan dari dua sumber", sub: "sebuah bagan, sebuah laporan, dan apa yang mengikuti dari keduanya",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the last questions usually need both sources.</p>
      <p>The chart (${M.SPORT.place}):</p>
      ${rows([['', '%'], ...M.SPORT.rows], ([a, b]) => `<tr><td lang="it">${a || M.SPORT.title}</td><td>${b}${b === '%' ? '' : '%'}</td></tr>`)}
      <p>The report, with a reporter and a student (written for Atlas):</p>
      ${say(M.REPORT, "Dengarkan laporannya", 'report', M.REPORT_LANG)}
      <p>Each source alone gives a fact. The chart shows a trend (drawn red through the bars): the share falls with every age group, from ${M.SPORT.rows[0][1]}% to ${M.SPORT.rows.at(-1)[1]}%. The report gives a cause: university and a weekend job (${it("non ce la facevo più con gli orari")}, I couldn’t manage the schedule any more). Together they support a conclusion neither states: young people drop sport because adult schedules leave no room for it, which is why coaches propose late-evening teams.</p>
      <p>A logical conclusion stays inside the evidence. ${it("I giovani bolognesi odiano lo sport")} goes far beyond it; ${it("gli orari di studio e di lavoro influiscono sull’abbandono dello sport")} is supported by both sources.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 44 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "Tren yang melewati batang-batang",
  },
  {
    kicker: '5.3 · instructional guidance', title: "Panduan instruksional", sub: "serangkaian instruksi, didengar: apa yang harus dilakukan, dan mengapa",
    body: `
      <p class="lede">Instructional Guidance adalah jenis tugas menyimak: sebuah rekaman yang memberi tahu cara melakukan sesuatu. Soal menanyakan apa yang harus dilakukan, dalam urutan apa, dan alasan di balik sebuah langkah.</p>
      <p>Pesan seorang penyelenggara lomba (ditulis untuk Atlas):</p>
      ${say(M.STEPS.map(st => ['A', st.it]), "Dengarkan panduannya", 'announcement')}
      ${rows(M.STEPS, st => `<tr><td lang="it">${st.it}</td><td>${st.en}</td></tr>`)}
      <p>Langkah-langkahnya adalah <b>perintah</b> (${it("iscriviti, ritira, bevi, fermati, avvisa")}); perintah tu negatif adalah ${it('non')} + infinitif (${it("non mettere")}). Dengarkan kata-kata yang mengurutkannya: ${it("prima, entro, poi, infine, se…")}.</p>
      <p>Langkah merah membutuhkan inferensi. ${it(M.STEPS[M.STEP_INFER].it)} tidak memberi alasan; kamu yang menyediakannya: sepatu baru bisa menyebabkan lecet, jadi pakailah sepatu yang sudah kamu biasakan. Soal seperti ${it("Perché si consiglia di non mettere scarpe nuove?")} mengharapkan persis langkah itu dari instruksi menuju tujuannya.</p>
`,
    cam: { target: [ST.guide, 0.6, 0], az: -6, el: 50, dist: 42 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "Lima langkah, satu untuk disimpulkan di antaranya",
  },
  {
    kicker: '5.4 · the subjunctive after opinion and doubt', title: "Pendapat, keraguan, dan kepastian", sub: "pemicu memilih modus",
    body: `
      <p class="lede">Klausa yang sama berganti modus bersama kata kerja di depannya. Dalam bahasa Italia, kepastian mempertahankan indikatif, dan pendapat serta keraguan sama-sama memakai subjungtif (${it("il congiuntivo")}).</p>
      <p>Setiap tuas pada figur adalah sebuah pemicu; saat ditarik, kata kerja klausa itu berbalik:</p>
      ${rows(M.DOUBT, d => `<tr><td lang="it">${d.t} ${M.CLAUSE.subj} <b>${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind}</b> ${M.CLAUSE.rest}.</td><td>${d.en} diet itu sehat</td><td>${d.mood === 'subj' ? 'congiuntivo' : 'indicative'}</td></tr>`)}
      <ul>
        <li><b>Congiuntivo</b>: ${M.MORE_DOUBT.subj.map(it).join(', ')}.</li>
        <li><b>Indikatif</b>: ${M.MORE_DOUBT.ind.map(it).join(', ')}.</li>
      </ul>
      <p>Yang mengejutkan penutur bahasa Inggris dan Spanyol adalah ${it("credo che")} dan ${it("penso che")}: pendapat tidak disajikan sebagai fakta, jadi bahasa Italia standar menaruhnya dalam subjungtif: ${it("Credo che sia vero")}. Kamu akan mendengar indikatif dalam percakapan santai, tetapi pada ujian congiuntivo menunjukkan penguasaan. ${it("Secondo me")} menghindari pertanyaan itu sama sekali: ${it("Secondo me la dieta è sana")}.</p>
      <p>Tugas opini membutuhkan ini terus-menerus: ${it("Non penso che il telefono sia il problema; credo che il problema sia…")}</p>
`,
    cam: { target: [ST.doubt, 0.8, 0], az: 0, el: 40, dist: 34 }, lit: 'levers', look: {}, scene: 'doubt',
    fig: "Sebuah tuas membalik klausa",
  },
  {
    kicker: '5.5 · the subjunctive after emotion', title: "Perasaan terhadap orang lain", sub: "che + subjungtif, atau di + infinitif",
    body: `
      <p class="lede">Saat kamu bereaksi terhadap apa yang dilakukan orang lain, klausa itu memakai subjungtif. Saat kamu bereaksi terhadap apa yang kamu lakukan sendiri, pakai ${it('di')} + infinitif.</p>
      <ul>
        <li>${it(M.EMOTION.two.words.join(' ') + '.')} (${M.EMOTION.two.en}) Dua subjek, ${it('io')} merasa dan ${it('tu')} datang: ${it('che')} + congiuntivo (merah).</li>
        <li>${it(M.EMOTION.one.words.join(' ') + '.')} (${M.EMOTION.one.en}) Satu subjek: ${it('di')} + infinitif (biru).</li>
      </ul>
      <p>Pemicu emosi dan penilaian:</p>
      ${rows(M.EMOTION.triggers, ([a, b]) => `<tr><td lang="it">${a}…</td><td>${b}…</td></tr>`)}
      <p>Bentuk subjungtif kini menukar vokal: kata kerja <i>-are</i> memakai <i>i</i> (${it("parlare → parli")}), kata kerja <i>-ere/-ire</i> memakai <i>a</i> (${it("prendere → prenda; dormire → dorma")}), dibangun dari bentuk io (${it("venire → vengo → venga; fare → faccio → faccia")}). Ketiga bentuk tunggal sama, itulah sebabnya ${it("che tu venga")} mempertahankan ${it('tu')}-nya.</p>
      <p>Pada Project Q&A, bereaksi dengan ${it("Mi ha sorpreso che…")} atau ${it("È un peccato che…")} menunjukkan ragam struktur yang dihargai baris penguasaan bahasa.</p>
`,
    cam: { target: [ST.emotion, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'two', look: {}, scene: 'emotion',
    fig: "Dua subjek atau satu",
  },
  {
    kicker: '5.6 · future and conditional', title: "Rencana dan hipotesis", sub: "apa yang akan terjadi, dan apa yang akan terjadi seandainya",
    body: `
      <p class="lede">Kala depan menaruh sebuah rencana pada garis waktu; kondisional menggantungkan sebuah kemungkinan di atasnya.</p>
      <p>Di figur, dua rencana mendarat pada pita (biru) dan sebuah hipotesis melayang di atasnya (merah):</p>
      ${rows(M.PLANS, q => `<tr><td lang="it">${q.it}</td><td>${q.en}</td><td>${q.kind}</td></tr>`)}
      <p>Keduanya dibangun dari infinitif (kata kerja -are mengubah <i>a</i> menjadi <i>e</i>: ${it("parlare → parler-")}), dengan satu set akhiran masing-masing:</p>
      ${rows([['', 'futuro', 'condizionale'], ...M.PERSONS.map((p, i) => [p, M.FUT[i], M.COND[i]])], r => `<tr>${r.map(c => `<td lang="it">${c}</td>`).join('')}</tr>`)}
      <p>Beberapa kata kerja memendekkan batang pada keduanya: ${M.STEMS.map(([a, b]) => it(`${a} → ${b}`)).join(', ')} (${it("avrò, avrei")}). Ejaan menjaga bunyinya: ${it("cercare → cercherò")}, ${it("mangiare → mangerò")}.</p>
      <p>Dua kebiasaan Italia: percakapan sehari-hari sering memakai kala kini untuk masa depan dekat (${it("Domani parto")}), dan kondisional melunakkan permintaan (${it("Vorrei un caffè")}, ${it("Potrebbe ripetere?")}). Untuk sebuah hipotesis, ${it('se')} + congiuntivo imperfetto, lalu kondisional: ${it(M.PLANS[2].it)}</p>
`,
    cam: { target: [ST.future + 1, 1.8, 0], az: -6, el: 24, dist: 40 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "Rencana pada garis, sebuah harapan di atasnya",
  },
  {
    kicker: '5.7 · prepositions', title: "Preposisi tempat", sub: "a, in, da, per, dan artikel yang menyertainya",
    body: `
      <p class="lede">Kata-kata kecil penunjuk tempat dalam bahasa Italia mengikuti apa yang menyusulnya, bukan hanya maknanya: ${it("a Roma")} tetapi ${it("in Italia")}.</p>
      <p>Di figur, seorang pelancong berangkat dari ${it("da Milano")}, melewati ${it("per Firenze")} (biru, jalurnya) dan tiba di ${it("a Napoli")} (merah, tujuannya):</p>
      ${rows(M.PREP, ([w, use, a, b]) => `<tr><td lang="it">${w}</td><td>${use}</td><td lang="it">${a}</td><td>${b}</td></tr>`)}
      <p>Sebelum artikel takrif, lima preposisi menyatu dengannya menjadi satu kata (${it("le preposizioni articolate")}):</p>
      ${rows([['', ...M.ART], ...M.ARTIC], r => `<tr>${r.map(c => `<td lang="it">${c}</td>`).join('')}</tr>`)}
      <p>Jadi ${it("vado al cinema")}, ${it("torno dall’ufficio")}, ${it("il libro della professoressa")}, ${it("nel 2027")}. Sebuah wilayah atau negara dengan kata sifat atau keterangan juga memakai artikel: ${it("in Italia")} tetapi ${it("nell’Italia del Sud")}.</p>
      <p>Ungkapan tetap yang layak dipelajari utuh: ${it("a casa")}, ${it("in centro")}, ${it("da solo")}, ${it("per esempio")}, ${it("di solito")}.</p>
`,
    cam: { target: [ST.porpara, 1, 0.6], az: -8, el: 30, dist: 54 }, lit: 'goal', look: {}, scene: 'porpara',
    fig: "Dari, melalui, ke",
  },
  {
    kicker: '5.8 · register', title: "Register", sub: "seberapa dekat kamu berdiri dari orang yang kamu ajak bicara",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The figure draws register as distance.</p>
      ${rows(M.SITUATIONS, s => `<tr><td>${s.who}</td><td lang="it">${s.it}</td><td>${s.form}</td></tr>`)}
      <p>Register is more than ${it('tu')} or ${it("Lei")}. It is also vocabulary (${it("Mi potrebbe dire…?")} against ${it("Mi dici…?")}), greetings (${it("Buongiorno")} and ${it('ArrivederLa')} against ${it("Ciao")}), titles (${it("professore, dottoressa, avvocato")}) and how much slang you use.</p>
      <p>In Italian schools students use ${it("Lei")} with their teachers, and teachers usually use ${it('tu')} with students; at university both sides use ${it("Lei")}. When you are unsure with an adult you don’t know, ${it("Lei")} is the safe choice.</p>
      <p>On the exam, the Q&A’s interlocutor sets the register in the question. Answer in the form you are addressed in, and stay consistent: switching between ${it('tu')} and ${it("Lei")} in one answer reads as a lack of control.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "Dekat untuk seorang teman, jauh untuk seorang pewawancara",
  },
  {
    kicker: '5.9 · self-correction and fluency', title: "Memperbaiki kekeliruan dengan suara keras", sub: "memantau, memperbaiki, dan kata pengisi yang wajar",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction in spoken exchanges. In speech you cannot erase, so you repair.</p>
      <p>In the figure, a speaker says ${it("ho andato")} (red), hears it, says ${it('scusa')} and repairs it with the right helper (blue): ${it('andare')} is a verb of motion, so it takes ${it('essere')}.</p>
      <p>${it(M.FIX.words.join(' '))}</p>
      ${one(M.FIX.words.join(' '), "Dengarkan: sebuah kekeliruan dan perbaikannya")}
      <p>The repair is worth making when it is an error a listener notices, like the wrong helper or a wrong person. A tiny slip that changes nothing, let it go: stopping to fix every ending costs fluency, which has its own row.</p>
      <p>The exam asks for an appropriate rate of speech and effective intonation. When you need a second to think, an Italian filler sounds natural where <i>umm</i> does not:</p>
      <p>${M.FILLERS.map(it).join(' · ')}</p>
      <p>The rubric’s lowest fluency level names frequent repetition and filler words like <i>umm</i>; one ${it('allora')} before a thought is not that.</p>`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "Sebuah kekeliruan, disadari dan diperbaiki",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "Menyebut sumber saat berbicara", sub: "menyebut dari mana setiap gagasan berasal",
    body: `
      <p class="lede">Reference and cite sources appropriately. In a presentation or a Q&A answer, you cite by naming the source as you use it.</p>
      <p>The figure lifts one source at a time and threads it to the speaker (red). Phrases for it:</p>
      ${rows(M.CITES, ([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`)}
      <p>Citing does three jobs at once on the Project Q&A:</p>
      <ul>
        <li>It answers questions like ${it("Come hai trovato le informazioni?")} or ${it("Quale fonte ti è stata più utile?")} directly.</li>
        <li>It shows research, which the presentation’s task-completion row asks for: details drawn from what you found.</li>
        <li>It keeps the speech organized: each source a step in the answer.</li>
      </ul>
      <p>Say what kind of source it is and why it is trustworthy when it matters: ${it("un’intervista a un musicista della comunità, quindi un’opinione di prima mano")}.</p>`,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: "Setiap sumber dirangkai ke sang penutur",
  },
  {
    kicker: '5.11 · cultural comparison', title: "Membuat perbandingan budaya", sub: "dua komunitas, baris demi baris",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The figure ties two columns together a row at a time.</p>
      <p>An example: ${M.COMPARE.left} (blue) against ${M.COMPARE.right}.</p>
      ${rows([['', "Italia", 'US'], ...M.COMPARE.rows.map(r => [r.kind, r.a, r.b])], r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)}
      <p>A strong comparison has three moves, and the figure’s ties are the second one:</p>
      <ul>
        <li><b>Name the same thing in both</b>: compare like with like (two lunches, not a lunch and a holiday).</li>
        <li><b>Say how they are alike or different</b>: ${it("mentre, invece, a differenza di, come, sia… sia…")}.</li>
        <li><b>Explain why</b>: reach the perspective (reflect on its significance). ${it("In Italia molti ragazzi pranzano a casa con la famiglia, mentre nella mia scuola il pranzo è una pausa veloce tra una lezione e l’altra; questo mostra che…")}</li>
      </ul>
      <p>School days differ across Italy too: some schools run full days with a ${it('mensa')} (a school canteen), especially in primary school. Compare, don’t rank: ${it("la loro abitudine è migliore")} is an opinion; ${it("la loro abitudine riflette un altro modo di dare valore al tempo")} is understanding.</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "Dua kolom, dikaitkan baris demi baris",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "Tanya Jawab Proyek, secara mendalam", sub: "empat pertanyaan, masing-masing 40 detik, 9 poin",
    body: `
      <p class="lede">Setelah presentasimu, seorang lawan bicara yang direkam mengajukan ${M.QA.qs.length} pertanyaan yang belum pernah kamu lihat. Kamu mendengar masing-masing ${M.QA.plays} kali, lalu menjawab selama ${M.QA.seconds} detik. Bobotnya 15% dari ujian dan ${M.QA.points} poin.</p>
      ${say(M.QA.intro, "Dengarkan: pengantarnya", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `Pertanyaan ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>Empat baris pedoman penilaian:</p>
      ${rows(M.QA.rubric, ([a, n, b]) => `<tr><td>${a}</td><td>${n}</td><td>${b}</td></tr>`)}
      <p>Sebuah bentuk untuk setiap jawaban, sekitar empat kalimat dalam ${M.QA.seconds} detik: ${M.QA.shape.join(' → ')}. Jawab pertanyaan di kalimat pertama; beri satu alasan; satu contoh dari risetmu (kutip); hubungkan kembali, idealnya ke sebuah perspektif atau ke komunitasmu sendiri.</p>
      <p>Pertanyaan 3 di atas meminta perbandingan secara langsung; rubrik memerlukannya dalam setidaknya satu jawaban, jadi jika tidak ada pertanyaan yang memintanya, hadirkan sendiri. Pertanyaan 4 (${it("sarà ancora…?")}) mengundang kala depan; sebuah “bagaimana jika” mengundang kondisional; ${it("Penso che…")} mengundang congiuntivo.</p>
`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "Sebuah pertanyaan, lalu 40 detik",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  italy: { text: "Hari yang khas di Italia: sarapan, makan siang sekitar pukul satu, camilan sore, makan malam sekitar setengah sembilan. Waktunya bervariasi menurut keluarga dan wilayah.", facts: () => M.MEALS.it.meals.map(([n, h]) => [n, M.clock(h)]) },
  ustown: { text: "Hari yang khas di sebuah kota AS, sebagai pembanding.", facts: () => M.MEALS.us.meals.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "Sebuah cerita yang ditulis untuk Atlas. Cerita itu tidak pernah mengatakan Giulia beremigrasi, atau bahwa ada yang sedih: ia menunjukkan keduanya.", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "inferensi dan petunjuknya" : p.clue > 0.5 && p.back < 0.5 ? "baris yang menyiratkannya" : "belum ada"]]; } },
  chart: { text: `${M.SPORT.title}: ${M.SPORT.place}.`, facts: () => M.SPORT.rows.map(([a, b]) => [a, `${b}%`]) },
  trend: { text: "Kesimpulan yang didukung bagan: persentasenya turun seiring usia. Laporan memberikan sebabnya.", facts: () => [['from', `${M.SPORT.rows[0][1]}%`], ['to', `${M.SPORT.rows.at(-1)[1]}%`]] },
  radio: { text: "Laporan audio: seorang reporter dan seorang siswa dari Bologna (ditulis untuk Atlas).", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "Sebuah panduan lomba sebagai lima langkah, masing-masing sebuah perintah. Yang merah menyerahkan alasannya kepadamu untuk disimpulkan.", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["langkah-langkah keluar", `${n} of ${M.STEPS.length}`], ['inferred', "biasakan dulu sepatu baru"]]; } },
  levers: { text: "Pemicu. Ditarik untuk kepastian, klausa tetap indikatif; untuk pendapat atau keraguan, klausa memakai congiuntivo.", facts: s => { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return [[d.t, d.mood === 'subj' ? 'congiuntivo' : 'indicative']]; } },
  clause: { text: "Klausanya: kata-kata yang sama setiap kali, hanya kata kerjanya yang berganti modus.", facts: () => [['indicative', M.CLAUSE.ind], ['congiuntivo', M.CLAUSE.sub]] },
  two: { text: "Dua subjek: satu orang merasa, yang lain bertindak. Che + congiuntivo.", facts: () => [['', M.EMOTION.two.words.join(' ')]] },
  one: { text: "Satu subjek: orang yang sama merasa dan bertindak. Di + infinitif.", facts: () => [['', M.EMOTION.one.words.join(' ')]] },
  strip: { text: "Waktu, dari sedikit sebelum sekarang sampai nanti.", facts: () => [['futuro', "rencana: akan"], ['condizionale', "hipotesis: seandainya"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: `${q.kind === 'future' ? "Sebuah rencana, dalam kala depan" : "Sebuah hipotesis, dalam kondisional, di atas garis karena mungkin tidak terjadi"}.`, facts: () => [[q.it, q.en]] }])),
  road: { text: "Jalan menuju sana: da (dari) tempat perjalanan dimulai, per (melalui) kota yang dilewati.", facts: () => M.PREP.filter(r => r[0] === 'da' || r[0] === 'per').map(r => [r[1], r[2]]) },
  goal: { text: "Tujuan: a sebelum kota, in sebelum negara atau wilayah.", facts: () => M.PREP.filter(r => r[0] === 'a' || r[0] === 'in').map(r => [r[1], r[2]]) },
  pair: { text: "Kamu dan orang yang kamu sapa. Jaraknya adalah register: dekat untuk tu, lebih jauh untuk Lei.", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, t.form]]; } },
  utterance: { text: "Sebuah kalimat lisan: kekeliruan itu tetap ada (sudah diucapkan), dan perbaikan mengikutinya.", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "Sumbermu: sebuah artikel, sebuah wawancara, sebuah bagan.", facts: () => [['sources', '3']] },
  speaker: { text: "Kamu, yang sedang presentasi: setiap gagasan datang dengan nama sumbernya.", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "Sebuah kutipan yang diucapkan.", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `Sebuah perbandingan budaya: ${M.COMPARE.left} dibandingkan dengan ${M.COMPARE.right}, dikaitkan baris demi baris.`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "Lawan bicara (rekaman) dan kamu.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "Empat pertanyaan, masing-masing didengar dua kali, tidak pernah dilihat sebelumnya.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "Empat puluh detik untuk setiap jawaban: sekitar empat kalimat.", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
