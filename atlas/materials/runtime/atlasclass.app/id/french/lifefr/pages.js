// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the story, the race guide, the audio scripts) is written
// for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/id/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Dengarkan") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Kehidupan masa kini", sub: "kehidupan sehari-hari, dan membandingkannya di antara komunitas",
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([a, b]) => `<li>${fr(a)} (${b})</li>`).join('')}</ul>
      <p>The figure runs one day on two strips: ${fr(M.MEALS.fr.fr)} (red) and ${fr(M.MEALS.us.fr)} (blue). In France lunch, ${fr("le déjeuner")}, is usually around ${M.clock(M.MEALS.fr.meals[1][1])} and is often a sit-down meal; children have ${fr("le goûter")}, an afternoon snack, around ${M.clock(M.MEALS.fr.meals[2][1])} after school; and ${fr("le dîner")} comes late by US standards, around ${M.clock(M.MEALS.fr.meals[3][1])}. In many US towns dinner is over by ${M.clock(M.MEALS.us.meals[2][1] + 1)}. These are typical times, not rules; they vary by family, region and country (in Quebec and in Belgium, ${fr("le dîner")} is the midday meal and ${fr("le souper")} the evening one).</p>
      <p>A schedule is a <b>practice</b>. The interesting question is the <b>perspective</b> under it, and that is what the unit’s comparison tasks ask for: not “they eat later”, but what a protected lunch hour says about how a community values time, work and company.</p>
      <p>The unit’s recommended contexts: ${M.CONTEXTS.join(', ')}. Its interpretive skills are the hardest two in the course, drawing conclusions and inferring what is implied; its speaking skills prepare the Project Q&A.</p>`,
    cam: { target: [ST.day - 0.6, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'paris', look: {}, scene: 'day',
    fig: "Satu hari, dua komunitas",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "Membaca di antara baris", sub: "sebuah teks sastra: apa yang ditunjukkan tetapi tidak pernah dikatakannya",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely say how anyone feels; they show it.</p>
      <p>Read this short story, written for Atlas and set in Dakar, Senegal:</p>
      ${passage(M.STORY.lines)}
      ${say(M.STORY.lines.map(l => ['A', l]), "Dengarkan ceritanya", 'lecture')}
      <p>The story never says that Awa is leaving for good, or that her family is sad. The figure lights the line that implies the first (red) and the clues that support the second (blue):</p>
      ${rows(M.STORY.infer, r => `<tr><td>kalimat ${r.line + 1}: ${r.says}</td><td>${r.means}</td></tr>`)}
      <p>The verbs ${fr("posa, parla, serra")} are the <b>passé simple</b>, the literary past tense. You will not need to produce it, but literary texts on the exam use it, so recognize it as an ordinary past: ${fr("il parla")} means ${fr("il a parlé")}.</p>
      <p>Inference questions look like ${fr("Que peut-on déduire de… ?")}, ${fr("Que suggère la phrase… ?")} or ${fr("Pourquoi personne ne parle-t-il dans la voiture ?")} The right answer is never stated, but every part of it is supported by something that is. Two tests for each choice:</p>
      <ul>
        <li>Can you point to the words that support it? A choice that is plausible but rests on nothing in the text is a trap.</li>
        <li>Is it the smallest step from the text? ${fr("Un aller simple")} supports “she is leaving for a long time”, not “she is angry with her parents”.</li>
      </ul>`,
    cam: { target: [ST.infer, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'story', look: {}, scene: 'infer',
    fig: "Apa yang disiratkan cerita itu",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "Menarik kesimpulan dari dua sumber", sub: "sebuah bagan, sebuah laporan, dan apa yang mengikuti dari keduanya",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the last questions usually need both sources.</p>
      <p>The chart (${fr(M.SPORT.place)}):</p>
      ${rows([['', '%'], ...M.SPORT.rows], ([a, b]) => `<tr><td lang="fr">${a || M.SPORT.title}</td><td>${b}${b === '%' ? '' : ' %'}</td></tr>`)}
      <p>The report, with a reporter and a student (written for Atlas; Quebec voices):</p>
      ${say(M.REPORT, "Dengarkan laporannya", 'report', M.REPORT_LANG)}
      <p>Each source alone gives a fact. The chart shows a trend (drawn red through the bars): the share falls with every age group, from ${M.SPORT.rows[0][1]} % to ${M.SPORT.rows.at(-1)[1]} %. The report gives a cause: college and a weekend job (${fr("je n’avais plus le temps")}). Together they support a conclusion neither states: young people drop sport because adult schedules leave no room for it, which is why coaches propose evening leagues.</p>
      <p>Listen for Quebec words: ${fr("le cégep")} is the college most Quebec students attend after secondary school, ${fr("une job")} is a job (feminine in Quebec, ${fr("un job")} in France), ${fr("la fin de semaine")} is the weekend (${fr("le week-end")} in France), and ${fr("le soccer")} is football. Note also that French writes a space before %.</p>
      <p>A logical conclusion stays inside the evidence. ${fr("Les jeunes Québécois détestent le sport")} goes far beyond it; ${fr("les horaires d’études et de travail expliquent en partie l’abandon du sport")} is supported by both sources.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 44 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "Tren yang melewati batang-batang",
  },
  {
    kicker: '5.3 · instructional guidance', title: "Panduan instruksional", sub: "serangkaian instruksi, didengar: apa yang harus dilakukan, dan mengapa",
    body: `
      <p class="lede">Panduan Instruksional adalah jenis tugas menyimak: sebuah rekaman yang memberi tahu cara melakukan sesuatu. Soal menanyakan apa yang harus dilakukan, dalam urutan apa, dan alasan di balik sebuah langkah.</p>
      <p>Pesan seorang penyelenggara lomba untuk lari santai di Dakar (ditulis untuk Atlas; suara orang Senegal):</p>
      ${say(M.STEPS.map(st => ['A', st.fr]), "Dengarkan panduannya", 'announcement', M.GUIDE_LANG)}
      ${rows(M.STEPS, st => `<tr><td lang="fr">${st.fr}</td><td>${st.en}</td></tr>`)}
      <p>Langkah-langkahnya adalah <b>perintah</b> dalam bentuk ${fr('vous')}, yaitu kala kini tanpa subjek: ${fr("vous buvez → buvez")}, ${fr("vous récupérez → récupérez")}. Kata kerja refleksif mempertahankan kata gantinya setelah kata kerja, dihubungkan dengan tanda hubung (${fr("inscrivez-vous, arrêtez-vous")}); pada bentuk negatif, kata ganti itu kembali ke depan (${fr("ne vous arrêtez pas")}). Dengarkan kata-kata yang mengurutkan langkah: ${fr("d’abord, avant de, ensuite, enfin, si…")}.</p>
      <p>Langkah merah memerlukan inferensi. ${fr(M.STEPS[M.STEP_INFER].fr)} tidak memberi alasan; kamu yang melengkapinya: sepatu baru bisa menimbulkan lecet, jadi berlarilah dengan sepatu yang sudah kamu biasakan. Soal seperti ${fr("Pourquoi conseille-t-on de ne pas courir avec des chaussures neuves ?")} mengharapkan persis langkah dari instruksi ke tujuannya itu.</p>`,
    cam: { target: [ST.guide, 0.6, 0], az: -6, el: 50, dist: 42 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "Lima langkah, satu untuk disimpulkan di antaranya",
  },
  {
    kicker: '5.4 · the subjunctive after doubt', title: "Keraguan dan kepastian", sub: "pemicu memilih modus",
    body: `
      <p class="lede">Klausa yang sama berganti modus mengikuti kata kerja di depannya. Kepastian mempertahankan indikatif; keraguan dan penyangkalan memakai subjonctif.</p>
      <p>Setiap tuas pada gambar adalah sebuah pemicu; saat ditarik, kata kerja klausa itu berganti:</p>
      ${rows(M.DOUBT, d => `<tr><td lang="fr">${d.t} ${M.CLAUSE.subj} <b>${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind}</b> ${M.CLAUSE.rest}.</td><td>${d.en} jadwal ini masuk akal</td><td>${d.mood === 'subj' ? 'subjunctive' : 'indicative'}</td></tr>`)}
      <ul>
        <li><b>Subjonctif</b>: ${M.MORE_DOUBT.subj.map(fr).join(', ')}.</li>
        <li><b>Indikatif</b>: ${M.MORE_DOUBT.ind.map(fr).join(', ')}.</li>
      </ul>
      <p>Jebakannya adalah bentuk negatif: ${fr("je crois qu’il est")} tetapi ${fr("je ne crois pas qu’il soit")}. Tanyakan apakah penutur menyajikan klausa itu sebagai benar. Jika ya, indikatif; jika diragukan, disangkal, atau hanya mungkin, subjonctif.</p>
      <p>Dua pasangan menjebak bahkan siswa yang kuat: ${fr("il est possible que")} memakai subjonctif tetapi ${fr("il est probable que")} memakai indikatif; dan ${fr("espérer que")}, meskipun terdengar seperti harapan, memakai indikatif (${fr("j’espère qu’il viendra")}).</p>
      <p>Tugas beropini membutuhkan ini terus-menerus: ${fr("Je ne pense pas que le portable soit le problème ; je pense que le problème, c’est…")}</p>`,
    cam: { target: [ST.doubt, 0.8, 0.6], az: 0, el: 40, dist: 44 }, lit: 'levers', look: {}, scene: 'doubt',
    fig: "Sebuah tuas membalik klausa",
  },
  {
    kicker: '5.5 · the subjunctive after emotion', title: "Perasaan terhadap orang lain", sub: "que + subjonctif, atau de + infinitif",
    body: `
      <p class="lede">Ketika kamu bereaksi terhadap apa yang dilakukan orang lain, klausa memakai subjonctif. Ketika kamu bereaksi terhadap apa yang kamu lakukan sendiri, pakailah ${fr('de')} + infinitif.</p>
      <ul>
        <li>${fr(M.EMOTION.two.words.join(' ') + '.')} (${M.EMOTION.two.en}) Dua subjek, ${fr('je')} merasa dan ${fr('tu')} datang: ${fr('que')} + subjonctif (merah).</li>
        <li>${fr(M.EMOTION.one.words.join(' ') + '.')} (${M.EMOTION.one.en}) Satu subjek: ${fr('de')} + infinitif (biru).</li>
      </ul>
      <p>Pemicu emosi dan penilaian:</p>
      ${rows(M.EMOTION.triggers, ([a, b]) => `<tr><td lang="fr">${a}…</td><td>${b}…</td></tr>`)}
      <p>Subjonctif kala kini dibentuk dari bentuk ${fr('ils')} dalam kala kini: buang ${fr('-ent')} dan tambahkan ${M.SUBJ_END.map(fr).join(', ')}. ${fr("Ils finissent → que je finisse")}; ${fr("ils viennent → que tu viennes")} (tetapi ${fr("que nous venions")}, dari bentuk ${fr('nous')}). Beberapa kata kerja tidak beraturan: ${M.SUBJ_IRR.map(([a, b]) => `${fr(a)} → ${fr(b)}`).join(', ')}.</p>
      <p>Setelah ${fr("avoir peur que")}, bahasa Prancis yang cermat sering menambahkan ${fr('ne')} yang tidak menegasikan, yaitu <i>ne explétif</i>: ${fr("J’ai peur qu’il ne pleuve")} berarti “aku khawatir akan hujan”. Kamu akan membacanya; kamu tidak harus memakainya.</p>
      <p>Dalam Tanya Jawab Proyek, bereaksi dengan ${fr("J’ai été surpris que…")} atau ${fr("C’est dommage que…")} menunjukkan ragam struktur yang dihargai oleh baris penguasaan bahasa.</p>`,
    cam: { target: [ST.emotion, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'two', look: {}, scene: 'emotion',
    fig: "Dua subjek atau satu",
  },
  {
    kicker: '5.6 · future and conditional', title: "Rencana dan hipotesis", sub: "apa yang akan terjadi, dan apa yang akan terjadi seandainya",
    body: `
      <p class="lede">Kala depan menaruh sebuah rencana pada garis waktu; kondisional melayangkan sebuah kemungkinan di atasnya.</p>
      <p>Pada gambar, dua rencana mendarat di lajur (biru) dan sebuah hipotesis melayang di atasnya (merah):</p>
      ${rows(M.PLANS, q => `<tr><td lang="fr">${q.fr}</td><td>${q.en}</td><td>${q.kind}</td></tr>`)}
      <p>Keduanya dibangun dari infinitif (kata kerja <i>-re</i> membuang <i>e</i>-nya: ${fr("prendre → je prendrai")}). Kala depan memakai akhiran ${fr('avoir')}; kondisional memakai akhiran imparfait:</p>
      ${rows([['', 'future', 'conditional'], ...M.PERSONS.map((p, i) => [p, M.FUT[i], M.COND[i]])], r => `<tr>${r.map(c => `<td lang="fr">${c}</td>`).join('')}</tr>`)}
      <p>Pangkal tidak beraturan dipakai bersama oleh keduanya: ${M.STEMS.map(([a, b]) => fr(`${a} → ${b}`)).join(', ')} (${fr("j’aurai, j’aurais")}).</p>
      <p>Dua aturan yang tidak ada dalam bahasa Inggris. Setelah ${fr('si')}, tidak pernah kala depan atau kondisional: ${fr(M.PLANS[2].fr)} (${fr('si')} + imparfait, lalu kondisional). Setelah ${fr('quand')} untuk kala depan, bahasa Prancis memakai kala depan di tempat bahasa Inggris memakai kala kini: ${fr("Quand j’arriverai, je t’appellerai")} (Ketika saya tiba, saya akan menelepon kamu).</p>`,
    cam: { target: [ST.future + 1, 1.8, 0], az: -6, el: 24, dist: 40 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "Rencana pada garis, sebuah harapan di atasnya",
  },
  {
    kicker: '5.7 · depuis, pendant, il y a', title: "Berapa lama, dan berapa lama yang lalu", sub: "tiga cara mengukur waktu",
    body: `
      <p class="lede">Bahasa Inggris mengatakan <i>for</i> dalam dua situasi yang berbeda; bahasa Prancis memisahkannya, dan menambahkan kata ketiga untuk <i>ago</i>.</p>
      <p>Gambar ini menata satu kehidupan pada lajur tahun, sekarang di sebelah kanan:</p>
      ${rows(M.TIMES, t => `<tr><td lang="fr">${t.fr}</td><td>${t.en}</td><td>${t.tense}</td></tr>`)}
      <ul>
        <li>${fr("Pendant")} (biru) mengukur rentang yang sudah berakhir, dengan passé composé: tahun-tahun di Dakar sudah selesai.</li>
        <li>${fr("Il y a")} (tonggak biru) menempatkan sebuah momen di masa lalu: <i>yang lalu</i>.</li>
        <li>${fr("Depuis")} (merah) mengukur rentang yang masih berjalan, sehingga memakai <b>kala kini</b>: ${fr("J’habite à Lyon depuis trois ans")}, di tempat bahasa Inggris mengatakan “I have lived”. Mengatakan ${fr("j’ai habité… depuis")} adalah kesalahan klasik.</li>
      </ul>
      <p>Gagasan yang sama memiliki dua bentuk lain yang akan kamu dengar: ${fr("Ça fait trois ans que j’habite à Lyon")} dan ${fr("Il y a trois ans que j’habite à Lyon")} (keduanya dengan kala kini). ${fr("Depuis")} juga menjawab ${fr("depuis quand ?")} dengan titik awal: ${fr("depuis 2023, depuis septembre")}.</p>
      ${one(M.TIMES.map(t => t.fr).join(' '), "Dengarkan: tiga cara mengukur waktu")}`,
    cam: { target: [ST.depuis - 1, 1.2, 0.4], az: -6, el: 30, dist: 40 }, lit: 'depuis', look: {}, scene: 'depuis',
    fig: "Sudah berlalu, yang lalu, masih berjalan",
  },
  {
    kicker: '5.8 · register', title: "Register", sub: "seberapa dekat kamu berdiri dari orang yang kamu ajak bicara",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The figure draws register as distance.</p>
      ${rows(M.SITUATIONS, s => `<tr><td>${s.who}</td><td lang="fr">${s.fr}</td><td>${s.form}</td></tr>`)}
      <p>Register is more than ${fr('tu')} or ${fr('vous')}. It is also how much of the sentence you keep. Casual speech drops and shortens; careful speech keeps every word:</p>
      ${rows([['casual', 'careful'], ...M.CASUAL], ([a, b]) => `<tr><td lang="fr">${a}</td><td lang="fr">${b}</td></tr>`)}
      <p>Where ${fr('tu')} begins depends on the community. In Quebec, ${fr("le tutoiement")} is common well beyond family and friends, including in many workplaces; in France, students say ${fr('vous')} to their teachers, and adults meeting at work start with ${fr('vous')} until one of them suggests ${fr("on se tutoie ?")}; in much of West Africa, ${fr('vous')} with an older person is a mark of respect. When you are unsure, ${fr('vous')} is the safe choice with an adult you don’t know.</p>
      <p>On the exam, the Q&A’s interlocutor sets the register in the question. Answer in the form you are addressed in, and stay consistent: switching between ${fr('tu')} and ${fr('vous')} in one answer reads as a lack of control.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "Dekat untuk seorang teman, jauh untuk seorang pewawancara",
  },
  {
    kicker: '5.9 · self-correction and fluency', title: "Memperbaiki kekeliruan dengan suara keras", sub: "memantau, memperbaiki, dan kata pengisi yang wajar",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction in spoken exchanges. In speech you cannot erase, so you repair.</p>
      <p>In the figure, a speaker says ${fr("j’ai allé")} (red), hears the wrong auxiliary, says ${fr('pardon')} and repairs it (blue):</p>
      <p>${fr(M.FIX.words.join(' '))}</p>
      ${one(M.FIX.words.join(' '), "Dengarkan: sebuah kekeliruan dan perbaikannya")}
      <p>Repair what a listener will notice: the wrong auxiliary (${fr('aller')} takes ${fr('être')}), a wrong tense, a word that changes the meaning. A tiny slip that is barely heard, let go: stopping to fix every ending costs fluency, which has its own row.</p>
      <p>The exam asks for an appropriate rate of speech and effective intonation. When you need a second to think, a French connector buys it naturally:</p>
      <p>${M.FILLERS.map(fr).join(' · ')}</p>
      <p>${fr("Euh")} is the French <i>umm</i>; the fluency row’s lowest level names “frequent repetition, filler words (e.g., umm, uh)”. One ${fr('bon…')} before a thought is not that; a ${fr('euh')} in every sentence is.</p>`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "Sebuah kekeliruan, disadari dan diperbaiki",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "Menyebut sumber saat berbicara", sub: "menyebut dari mana setiap gagasan berasal",
    body: `
      <p class="lede">Reference and cite sources appropriately. In a presentation or a Q&A answer, you cite by naming the source as you use it.</p>
      <p>The figure lifts one source at a time and threads it to the speaker (red). Phrases for it:</p>
      ${rows(M.CITES, ([a, b]) => `<tr><td lang="fr">${a}</td><td>${b}</td></tr>`)}
      <p>(In Quebec an interview is ${fr("une entrevue")}; in France ${fr("une interview")} or ${fr("un entretien")}.)</p>
      <p>Citing does three jobs at once on the Project Q&A:</p>
      <ul>
        <li>It answers questions like ${fr("Comment avez-vous trouvé les informations ?")} or ${fr("Quelle source vous a le plus aidé ?")} directly.</li>
        <li>It shows research, which the presentation’s task-completion row asks for (details “drawn from” your research).</li>
        <li>It keeps the speech organized: each source a step in the answer.</li>
      </ul>
      <p>Say what kind of source it is and why it is trustworthy when it matters: ${fr("une interview avec un musicien de la communauté, donc un témoignage de première main")}.</p>`,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: "Setiap sumber dirangkai ke sang penutur",
  },
  {
    kicker: '5.11 · cultural comparison', title: "Membuat perbandingan budaya", sub: "dua komunitas, baris demi baris",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The figure ties two columns together a row at a time.</p>
      <p>An example: ${M.COMPARE.left} (blue) against ${M.COMPARE.right}.</p>
      ${rows([['', "Prancis", 'US'], ...M.COMPARE.rows.map(r => [r.kind, r.a, r.b])], r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)}
      <p>French school canteens follow national nutrition rules (an order of 30 September 2011 sets the four or five courses and how often each kind of dish may be served), which is itself a product that shows the perspective.</p>
      <p>A strong comparison has three moves, and the figure’s ties are the second one:</p>
      <ul>
        <li><b>Name the same thing in both</b>: compare like with like (two school lunches, not a lunch and a holiday).</li>
        <li><b>Say how they are alike or different</b>: ${fr("alors que, tandis que, par contre, contrairement à, comme, de même que")}.</li>
        <li><b>Explain why</b>: reach the perspective (reflect on its significance). ${fr("En France, le déjeuner à la cantine fait partie de l’éducation, alors que dans mon lycée, c’est une pause rapide entre deux cours ; cela montre que…")}</li>
      </ul>
      <p>Compare, don’t rank. ${fr("Leur coutume est meilleure")} is an opinion; ${fr("leur coutume reflète une autre façon de valoriser le temps")} is understanding.</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "Dua kolom, dikaitkan baris demi baris",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "Tanya Jawab Proyek, secara mendalam", sub: "empat pertanyaan, masing-masing 40 detik, 9 poin",
    body: `
      <p class="lede">Setelah presentasimu, seorang lawan bicara yang direkam mengajukan ${M.QA.qs.length} pertanyaan yang belum pernah kamu lihat. Kamu mendengar masing-masing ${M.QA.plays} kali, lalu menjawab selama ${M.QA.seconds} detik. Nilainya 15% dari ujian dan ${M.QA.points} poin.</p>
      ${say(M.QA.intro, "Dengarkan: pengantarnya", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `Pertanyaan ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>Empat baris pedoman penilaian:</p>
      ${rows(M.QA.rubric, ([a, n, b]) => `<tr><td>${a}</td><td>${n}</td><td>${b}</td></tr>`)}
      <p>Satu bentuk untuk setiap jawaban, sekitar empat kalimat dalam ${M.QA.seconds} detik: ${M.QA.shape.join(' → ')}. Jawab pertanyaan pada kalimat pertama; berikan satu alasan; satu contoh dari penelitianmu (kutiplah); hubungkan kembali, idealnya ke sebuah perspektif atau ke komunitasmu sendiri.</p>
      <p>Pertanyaan 3 di atas meminta perbandingan secara langsung; rubrik menghendakinya dalam setidaknya satu jawaban, jadi jika tidak ada pertanyaan yang memintanya, bawalah sendiri. Pertanyaan 4 (${fr("sera-t-elle toujours… ?")}) mengundang kala depan; sebuah “bagaimana jika” mengundang ${fr('si')} + imparfait dan kondisional.</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "Sebuah pertanyaan, lalu 40 detik",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  paris: { text: "Hari yang khas di Paris: sarapan, makan siang sekitar pukul setengah satu, camilan sore untuk anak-anak, makan malam sekitar pukul delapan. Waktunya berbeda menurut keluarga.", facts: () => M.MEALS.fr.meals.map(([n, h]) => [n, M.clock(h)]) },
  ustown: { text: "Hari yang khas di sebuah kota AS, sebagai pembanding.", facts: () => M.MEALS.us.meals.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "Sebuah cerita yang ditulis untuk Atlas, berlatar Dakar. Cerita itu tidak pernah mengatakan Awa pergi untuk selamanya, atau bahwa seseorang sedih: ia menunjukkan keduanya.", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "inferensi dan petunjuknya" : p.clue > 0.5 && p.back < 0.5 ? "baris yang menyiratkannya" : "belum ada"]]; } },
  chart: { text: `${M.SPORT.title}: ${M.SPORT.place}.`, facts: () => M.SPORT.rows.map(([a, b]) => [a, `${b} %`]) },
  trend: { text: "Kesimpulan yang didukung bagan: persentasenya turun seiring usia. Laporan memberikan sebabnya.", facts: () => [['from', `${M.SPORT.rows[0][1]} %`], ['to', `${M.SPORT.rows.at(-1)[1]} %`]] },
  radio: { text: "Laporan audio: seorang reporter dan seorang siswa dari Kota Quebec (ditulis untuk Atlas).", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "Sebuah panduan lomba sebagai lima langkah, masing-masing sebuah perintah. Yang merah menyerahkan alasannya kepadamu untuk disimpulkan.", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["langkah-langkah keluar", `${n} of ${M.STEPS.length}`], ['inferred', "biasakan dulu sepatu baru"]]; } },
  levers: { text: "Pemicu. Ditarik untuk kepastian, klausa tetap indikatif; untuk keraguan atau penyangkalan, ia memakai subjonctif.", facts: s => { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return [[d.t, d.mood === 'subj' ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "Klausanya: kata-kata yang sama setiap kali, hanya kata kerjanya yang berganti modus.", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.sub]] },
  two: { text: "Dua subjek: satu orang merasa, yang lain bertindak. Que + subjonctif.", facts: () => [['', M.EMOTION.two.words.join(' ')]] },
  one: { text: "Satu subjek: orang yang sama merasa dan bertindak. De + infinitif.", facts: () => [['', M.EMOTION.one.words.join(' ')]] },
  strip: { text: "Waktu, dari sedikit sebelum sekarang sampai nanti.", facts: () => [['future', "rencana: akan"], ['conditional', "hipotesis: seandainya"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: `${q.kind === 'future' ? "Sebuah rencana, dalam kala depan" : "Sebuah hipotesis, dalam kondisional, di atas garis karena mungkin tidak terjadi"}.`, facts: () => [[q.fr, q.en]] }])),
  life: { text: "Satu kehidupan pada lajur tahun, sekarang di sebelah kanan.", facts: () => [['from', `${-M.SPAN.from} tahun lalu`], ['to', 'now']] },
  pendant: { text: "Pendant: rentang yang sudah berakhir, dengan passé composé.", facts: () => [[M.TIMES[0].fr, M.TIMES[0].en]] },
  ilya: { text: "Il y a: sebuah momen di masa lalu, yang lalu.", facts: () => [[M.TIMES[1].fr, M.TIMES[1].en]] },
  depuis: { text: "Depuis: rentang yang masih berjalan sampai sekarang, jadi kata kerjanya dalam kala kini.", facts: () => [[M.TIMES[2].fr, M.TIMES[2].en]] },
  pair: { text: "Kamu dan orang yang kamu ajak bicara. Jarak itu adalah register: dekat untuk tu, lebih jauh untuk vous.", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, t.form]]; } },
  utterance: { text: "Sebuah kalimat lisan: kekeliruan itu tetap ada (sudah diucapkan), dan perbaikan mengikutinya.", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "Sumbermu: sebuah artikel, sebuah wawancara, sebuah bagan.", facts: () => [['sources', '3']] },
  speaker: { text: "Kamu, yang sedang presentasi: setiap gagasan datang dengan nama sumbernya.", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "Sebuah kutipan yang diucapkan.", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `Sebuah perbandingan budaya: ${M.COMPARE.left} dibandingkan dengan ${M.COMPARE.right}, dikaitkan baris demi baris.`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "Lawan bicara (rekaman) dan kamu.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "Empat pertanyaan, masing-masing didengar dua kali, tidak pernah dilihat sebelumnya.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "Empat puluh detik untuk setiap jawaban: sekitar empat kalimat.", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
