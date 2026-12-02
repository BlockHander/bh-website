// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the story, the race guide, the audio scripts) is written
// for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ms/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Dengar") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Kehidupan kontemporari", sub: "kehidupan harian, dan membandingkannya merentasi komuniti",
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([a, b]) => `<li>${fr(a)} (${b})</li>`).join('')}</ul>
      <p>The figure runs one day on two strips: ${fr(M.MEALS.fr.fr)} (red) and ${fr(M.MEALS.us.fr)} (blue). In France lunch, ${fr("le déjeuner")}, is usually around ${M.clock(M.MEALS.fr.meals[1][1])} and is often a sit-down meal; children have ${fr("le goûter")}, an afternoon snack, around ${M.clock(M.MEALS.fr.meals[2][1])} after school; and ${fr("le dîner")} comes late by US standards, around ${M.clock(M.MEALS.fr.meals[3][1])}. In many US towns dinner is over by ${M.clock(M.MEALS.us.meals[2][1] + 1)}. These are typical times, not rules; they vary by family, region and country (in Quebec and in Belgium, ${fr("le dîner")} is the midday meal and ${fr("le souper")} the evening one).</p>
      <p>A schedule is a <b>practice</b>. The interesting question is the <b>perspective</b> under it, and that is what the unit’s comparison tasks ask for: not “they eat later”, but what a protected lunch hour says about how a community values time, work and company.</p>
      <p>The unit’s recommended contexts: ${M.CONTEXTS.join(', ')}. Its interpretive skills are the hardest two in the course, drawing conclusions and inferring what is implied; its speaking skills prepare the Project Q&A.</p>`,
    cam: { target: [ST.day - 0.6, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'paris', look: {}, scene: 'day',
    fig: "Satu hari, dua komuniti",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "Membaca yang tersirat", sub: "teks sastera: apa yang ditunjukkannya tetapi tidak pernah dikatakannya",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely say how anyone feels; they show it.</p>
      <p>Read this short story, written for Atlas and set in Dakar, Senegal:</p>
      ${passage(M.STORY.lines)}
      ${say(M.STORY.lines.map(l => ['A', l]), "Dengar cerita itu", 'lecture')}
      <p>The story never says that Awa is leaving for good, or that her family is sad. The figure lights the line that implies the first (red) and the clues that support the second (blue):</p>
      ${rows(M.STORY.infer, r => `<tr><td>ayat ${r.line + 1}: ${r.says}</td><td>${r.means}</td></tr>`)}
      <p>The verbs ${fr("posa, parla, serra")} are the <b>passé simple</b>, the literary past tense. You will not need to produce it, but literary texts on the exam use it, so recognize it as an ordinary past: ${fr("il parla")} means ${fr("il a parlé")}.</p>
      <p>Inference questions look like ${fr("Que peut-on déduire de… ?")}, ${fr("Que suggère la phrase… ?")} or ${fr("Pourquoi personne ne parle-t-il dans la voiture ?")} The right answer is never stated, but every part of it is supported by something that is. Two tests for each choice:</p>
      <ul>
        <li>Can you point to the words that support it? A choice that is plausible but rests on nothing in the text is a trap.</li>
        <li>Is it the smallest step from the text? ${fr("Un aller simple")} supports “she is leaving for a long time”, not “she is angry with her parents”.</li>
      </ul>`,
    cam: { target: [ST.infer, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'story', look: {}, scene: 'infer',
    fig: "Apa yang dibayangkan oleh cerita itu",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "Membuat kesimpulan daripada dua sumber", sub: "sebuah carta, sebuah laporan, dan apa yang terhasil daripada kedua-duanya",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the last questions usually need both sources.</p>
      <p>The chart (${fr(M.SPORT.place)}):</p>
      ${rows([['', '%'], ...M.SPORT.rows], ([a, b]) => `<tr><td lang="fr">${a || M.SPORT.title}</td><td>${b}${b === '%' ? '' : ' %'}</td></tr>`)}
      <p>The report, with a reporter and a student (written for Atlas; Quebec voices):</p>
      ${say(M.REPORT, "Dengar laporan itu", 'report', M.REPORT_LANG)}
      <p>Each source alone gives a fact. The chart shows a trend (drawn red through the bars): the share falls with every age group, from ${M.SPORT.rows[0][1]} % to ${M.SPORT.rows.at(-1)[1]} %. The report gives a cause: college and a weekend job (${fr("je n’avais plus le temps")}). Together they support a conclusion neither states: young people drop sport because adult schedules leave no room for it, which is why coaches propose evening leagues.</p>
      <p>Listen for Quebec words: ${fr("le cégep")} is the college most Quebec students attend after secondary school, ${fr("une job")} is a job (feminine in Quebec, ${fr("un job")} in France), ${fr("la fin de semaine")} is the weekend (${fr("le week-end")} in France), and ${fr("le soccer")} is football. Note also that French writes a space before %.</p>
      <p>A logical conclusion stays inside the evidence. ${fr("Les jeunes Québécois détestent le sport")} goes far beyond it; ${fr("les horaires d’études et de travail expliquent en partie l’abandon du sport")} is supported by both sources.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 44 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "Aliran melalui bar",
  },
  {
    kicker: '5.3 · instructional guidance', title: "Panduan arahan", sub: "satu set arahan, didengar: apa yang perlu dilakukan, dan mengapa",
    body: `
      <p class="lede">Panduan Arahan ialah jenis tugas mendengar: rakaman yang memberitahu anda cara melakukan sesuatu. Soalan bertanya apa yang perlu dilakukan, dalam urutan apa, dan sebab di sebalik sesuatu langkah.</p>
      <p>Mesej penganjur perlumbaan untuk larian santai di Dakar (ditulis untuk Atlas; suara orang Senegal):</p>
      ${say(M.STEPS.map(st => ['A', st.fr]), "Dengar panduan itu", 'announcement', M.GUIDE_LANG)}
      ${rows(M.STEPS, st => `<tr><td lang="fr">${st.fr}</td><td>${st.en}</td></tr>`)}
      <p>Langkah-langkah itu ialah <b>perintah</b> dalam bentuk ${fr('vous')}, iaitu hanya kala kini tanpa subjek: ${fr("vous buvez → buvez")}, ${fr("vous récupérez → récupérez")}. Kata kerja refleksif mengekalkan kata gantinya selepas kata kerja, disambung dengan tanda sempang (${fr("inscrivez-vous, arrêtez-vous")}); dalam bentuk nafi ia berpindah kembali ke hadapan (${fr("ne vous arrêtez pas")}). Dengarkan perkataan yang menyusun langkah: ${fr("d’abord, avant de, ensuite, enfin, si…")}.</p>
      <p>Langkah merah memerlukan inferens. ${fr(M.STEPS[M.STEP_INFER].fr)} tidak memberi sebab; anda yang membekalkannya: kasut baru boleh menyebabkan lepuh, jadi berlarilah dengan kasut yang sudah biasa dipakai. Soalan seperti ${fr("Pourquoi conseille-t-on de ne pas courir avec des chaussures neuves ?")} menjangkakan tepat langkah itu daripada arahan kepada tujuannya.</p>`,
    cam: { target: [ST.guide, 0.6, 0], az: -6, el: 50, dist: 42 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "Lima langkah, satu untuk dibaca yang tersirat",
  },
  {
    kicker: '5.4 · the subjunctive after doubt', title: "Keraguan dan kepastian", sub: "pencetus memilih ragam",
    body: `
      <p class="lede">Klausa yang sama berubah ragam mengikut kata kerja di hadapannya. Kepastian mengekalkan indikatif; keraguan dan penafian menggunakan subjonctif.</p>
      <p>Setiap tuas dalam rajah ialah pencetus; apabila ia ditarik, kata kerja klausa itu bertukar:</p>
      ${rows(M.DOUBT, d => `<tr><td lang="fr">${d.t} ${M.CLAUSE.subj} <b>${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind}</b> ${M.CLAUSE.rest}.</td><td>${d.en} jadual ini munasabah</td><td>${d.mood === 'subj' ? 'subjunctive' : 'indicative'}</td></tr>`)}
      <ul>
        <li><b>Subjonctif</b>: ${M.MORE_DOUBT.subj.map(fr).join(', ')}.</li>
        <li><b>Indikatif</b>: ${M.MORE_DOUBT.ind.map(fr).join(', ')}.</li>
      </ul>
      <p>Perangkapnya ialah bentuk nafi: ${fr("je crois qu’il est")} tetapi ${fr("je ne crois pas qu’il soit")}. Tanya sama ada penutur mengemukakan klausa itu sebagai benar. Jika ya, indikatif; jika ia diragui, dinafikan atau hanya mungkin, subjonctif.</p>
      <p>Dua pasang menjerat pelajar yang hebat sekalipun: ${fr("il est possible que")} menggunakan subjonctif tetapi ${fr("il est probable que")} indikatif; dan ${fr("espérer que")}, walaupun kedengaran seperti hasrat, menggunakan indikatif (${fr("j’espère qu’il viendra")}).</p>
      <p>Tugas pendapat memerlukan ini sentiasa: ${fr("Je ne pense pas que le portable soit le problème ; je pense que le problème, c’est…")}</p>`,
    cam: { target: [ST.doubt, 0.8, 0.6], az: 0, el: 40, dist: 44 }, lit: 'levers', look: {}, scene: 'doubt',
    fig: "Satu tuas menukar klausa",
  },
  {
    kicker: '5.5 · the subjunctive after emotion', title: "Perasaan terhadap orang lain", sub: "que + subjonctif, atau de + infinitif",
    body: `
      <p class="lede">Apabila anda bertindak balas terhadap perbuatan orang lain, klausa itu menggunakan subjonctif. Apabila anda bertindak balas terhadap perbuatan anda sendiri, gunakan ${fr('de')} + infinitif.</p>
      <ul>
        <li>${fr(M.EMOTION.two.words.join(' ') + '.')} (${M.EMOTION.two.en}) Dua subjek, ${fr('je')} berasa dan ${fr('tu')} datang: ${fr('que')} + subjonctif (merah).</li>
        <li>${fr(M.EMOTION.one.words.join(' ') + '.')} (${M.EMOTION.one.en}) Satu subjek: ${fr('de')} + infinitif (biru).</li>
      </ul>
      <p>Pencetus emosi dan penilaian:</p>
      ${rows(M.EMOTION.triggers, ([a, b]) => `<tr><td lang="fr">${a}…</td><td>${b}…</td></tr>`)}
      <p>Subjonctif kala kini dibina atas bentuk ${fr('ils')} kala kini: buang ${fr('-ent')} dan tambah ${M.SUBJ_END.map(fr).join(', ')}. ${fr("Ils finissent → que je finisse")}; ${fr("ils viennent → que tu viennes")} (tetapi ${fr("que nous venions")}, daripada bentuk ${fr('nous')}). Beberapa kata kerja tidak sekata: ${M.SUBJ_IRR.map(([a, b]) => `${fr(a)} → ${fr(b)}`).join(', ')}.</p>
      <p>Selepas ${fr("avoir peur que")}, bahasa Perancis yang teliti sering menambah ${fr('ne')} yang tidak menafikan, <i>ne explétif</i>: ${fr("J’ai peur qu’il ne pleuve")} bermaksud “saya takut hujan akan turun”. Anda akan membacanya; anda tidak perlu menggunakannya.</p>
      <p>Dalam Soal Jawab Projek, bertindak balas dengan ${fr("J’ai été surpris que…")} atau ${fr("C’est dommage que…")} menunjukkan kepelbagaian struktur yang dihargai oleh baris kawalan bahasa.</p>`,
    cam: { target: [ST.emotion, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'two', look: {}, scene: 'emotion',
    fig: "Dua subjek atau satu",
  },
  {
    kicker: '5.6 · future and conditional', title: "Rancangan dan hipotesis", sub: "apa yang akan berlaku, dan apa yang akan",
    body: `
      <p class="lede">Kala depan meletakkan satu rancangan pada garis masa; kondisional mengapungkan satu kemungkinan di atasnya.</p>
      <p>Dalam rajah, dua rancangan mendarat pada jalur (biru) dan satu hipotesis melayang di atasnya (merah):</p>
      ${rows(M.PLANS, q => `<tr><td lang="fr">${q.fr}</td><td>${q.en}</td><td>${q.kind}</td></tr>`)}
      <p>Kedua-duanya dibina atas infinitif (kata kerja <i>-re</i> membuang <i>e</i>nya: ${fr("prendre → je prendrai")}). Kala depan menggunakan akhiran ${fr('avoir')}; kondisional menggunakan akhiran imparfait:</p>
      ${rows([['', 'future', 'conditional'], ...M.PERSONS.map((p, i) => [p, M.FUT[i], M.COND[i]])], r => `<tr>${r.map(c => `<td lang="fr">${c}</td>`).join('')}</tr>`)}
      <p>Pangkal yang tidak sekata dikongsi oleh kedua-duanya: ${M.STEMS.map(([a, b]) => fr(`${a} → ${b}`)).join(', ')} (${fr("j’aurai, j’aurais")}).</p>
      <p>Dua peraturan yang tiada dalam bahasa Inggeris. Selepas ${fr('si')}, jangan sekali-kali kala depan atau kondisional: ${fr(M.PLANS[2].fr)} (${fr('si')} + imparfait, kemudian kondisional). Selepas ${fr('quand')} untuk kala depan, bahasa Perancis menggunakan kala depan di tempat bahasa Inggeris menggunakan kala kini: ${fr("Quand j’arriverai, je t’appellerai")} (Apabila saya tiba, saya akan menelefon anda).</p>`,
    cam: { target: [ST.future + 1, 1.8, 0], az: -6, el: 24, dist: 40 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "Rancangan pada garis, hasrat di atasnya",
  },
  {
    kicker: '5.7 · depuis, pendant, il y a', title: "Berapa lama, dan berapa lama dahulu", sub: "tiga cara mengukur masa",
    body: `
      <p class="lede">Bahasa Inggeris menyebut <i>for</i> dalam dua keadaan berbeza; bahasa Perancis mengasingkannya, dan menambah perkataan ketiga untuk <i>ago</i>.</p>
      <p>Rajah itu meletakkan satu kehidupan pada jalur tahun, sekarang di sebelah kanan:</p>
      ${rows(M.TIMES, t => `<tr><td lang="fr">${t.fr}</td><td>${t.en}</td><td>${t.tense}</td></tr>`)}
      <ul>
        <li>${fr("Pendant")} (biru) mengukur tempoh yang sudah berakhir, dengan passé composé: tahun-tahun di Dakar sudah tamat.</li>
        <li>${fr("Il y a")} (tiang biru) meletakkan satu detik pada masa lampau: <i>ago</i>.</li>
        <li>${fr("Depuis")} (merah) mengukur tempoh yang masih berjalan, jadi menggunakan <b>kala kini</b>: ${fr("J’habite à Lyon depuis trois ans")}, di mana bahasa Inggeris menyebut “I have lived”. Menyebut ${fr("j’ai habité… depuis")} ialah kesilapan klasik.</li>
      </ul>
      <p>Idea yang sama mempunyai dua bentuk lain yang akan anda dengar: ${fr("Ça fait trois ans que j’habite à Lyon")} dan ${fr("Il y a trois ans que j’habite à Lyon")} (kedua-duanya dengan kala kini). ${fr("Depuis")} juga menjawab ${fr("depuis quand ?")} dengan titik permulaan: ${fr("depuis 2023, depuis septembre")}.</p>
      ${one(M.TIMES.map(t => t.fr).join(' '), "Dengar: tiga cara mengukur masa")}`,
    cam: { target: [ST.depuis - 1, 1.2, 0.4], az: -6, el: 30, dist: 40 }, lit: 'depuis', look: {}, scene: 'depuis',
    fig: "Sudah berakhir, yang lalu, masih berjalan",
  },
  {
    kicker: '5.8 · register', title: "Register", sub: "sejauh mana anda berdiri dekat dengan orang yang anda sapa",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The figure draws register as distance.</p>
      ${rows(M.SITUATIONS, s => `<tr><td>${s.who}</td><td lang="fr">${s.fr}</td><td>${s.form}</td></tr>`)}
      <p>Register is more than ${fr('tu')} or ${fr('vous')}. It is also how much of the sentence you keep. Casual speech drops and shortens; careful speech keeps every word:</p>
      ${rows([['casual', 'careful'], ...M.CASUAL], ([a, b]) => `<tr><td lang="fr">${a}</td><td lang="fr">${b}</td></tr>`)}
      <p>Where ${fr('tu')} begins depends on the community. In Quebec, ${fr("le tutoiement")} is common well beyond family and friends, including in many workplaces; in France, students say ${fr('vous')} to their teachers, and adults meeting at work start with ${fr('vous')} until one of them suggests ${fr("on se tutoie ?")}; in much of West Africa, ${fr('vous')} with an older person is a mark of respect. When you are unsure, ${fr('vous')} is the safe choice with an adult you don’t know.</p>
      <p>On the exam, the Q&A’s interlocutor sets the register in the question. Answer in the form you are addressed in, and stay consistent: switching between ${fr('tu')} and ${fr('vous')} in one answer reads as a lack of control.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "Dekat untuk kawan, jauh untuk penemu duga",
  },
  {
    kicker: '5.9 · self-correction and fluency', title: "Membetulkan kesilapan dengan kuat", sub: "pemantauan, pembetulan, dan perkataan pengisi yang semula jadi",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction in spoken exchanges. In speech you cannot erase, so you repair.</p>
      <p>In the figure, a speaker says ${fr("j’ai allé")} (red), hears the wrong auxiliary, says ${fr('pardon')} and repairs it (blue):</p>
      <p>${fr(M.FIX.words.join(' '))}</p>
      ${one(M.FIX.words.join(' '), "Dengar: kesilapan dan pembetulannya")}
      <p>Repair what a listener will notice: the wrong auxiliary (${fr('aller')} takes ${fr('être')}), a wrong tense, a word that changes the meaning. A tiny slip that is barely heard, let go: stopping to fix every ending costs fluency, which has its own row.</p>
      <p>The exam asks for an appropriate rate of speech and effective intonation. When you need a second to think, a French connector buys it naturally:</p>
      <p>${M.FILLERS.map(fr).join(' · ')}</p>
      <p>${fr("Euh")} is the French <i>umm</i>; the fluency row’s lowest level names “frequent repetition, filler words (e.g., umm, uh)”. One ${fr('bon…')} before a thought is not that; a ${fr('euh')} in every sentence is.</p>`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "Kesilapan, disedari dan dibetulkan",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "Memetik sumber semasa bercakap", sub: "menamakan dari mana setiap idea datang",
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
    fig: "Setiap sumber dikaitkan dengan penutur",
  },
  {
    kicker: '5.11 · cultural comparison', title: "Membuat perbandingan budaya", sub: "dua komuniti, baris demi baris",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The figure ties two columns together a row at a time.</p>
      <p>An example: ${M.COMPARE.left} (blue) against ${M.COMPARE.right}.</p>
      ${rows([['', "Perancis", 'US'], ...M.COMPARE.rows.map(r => [r.kind, r.a, r.b])], r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)}
      <p>French school canteens follow national nutrition rules (an order of 30 September 2011 sets the four or five courses and how often each kind of dish may be served), which is itself a product that shows the perspective.</p>
      <p>A strong comparison has three moves, and the figure’s ties are the second one:</p>
      <ul>
        <li><b>Name the same thing in both</b>: compare like with like (two school lunches, not a lunch and a holiday).</li>
        <li><b>Say how they are alike or different</b>: ${fr("alors que, tandis que, par contre, contrairement à, comme, de même que")}.</li>
        <li><b>Explain why</b>: reach the perspective (reflect on its significance). ${fr("En France, le déjeuner à la cantine fait partie de l’éducation, alors que dans mon lycée, c’est une pause rapide entre deux cours ; cela montre que…")}</li>
      </ul>
      <p>Compare, don’t rank. ${fr("Leur coutume est meilleure")} is an opinion; ${fr("leur coutume reflète une autre façon de valoriser le temps")} is understanding.</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "Dua lajur, dikaitkan baris demi baris",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "Soal Jawab Projek, secara mendalam", sub: "empat soalan, 40 saat setiap satu, 9 mata",
    body: `
      <p class="lede">Selepas pembentangan anda, seorang lawan bicara yang dirakam bertanya ${M.QA.qs.length} soalan yang belum anda lihat. Anda mendengar setiap satu ${M.QA.plays} kali, kemudian menjawab selama ${M.QA.seconds} saat. Ia 15% daripada peperiksaan dan ${M.QA.points} mata.</p>
      ${say(M.QA.intro, "Dengar: pengenalan", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `Soalan ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>Empat baris garis panduan pemarkahan:</p>
      ${rows(M.QA.rubric, ([a, n, b]) => `<tr><td>${a}</td><td>${n}</td><td>${b}</td></tr>`)}
      <p>Satu bentuk untuk setiap jawapan, kira-kira empat ayat dalam ${M.QA.seconds} saat: ${M.QA.shape.join(' → ')}. Jawab soalan dalam ayat pertama; beri satu sebab; satu contoh daripada penyelidikan anda (petik ia); hubungkan kembali, sebaik-baiknya kepada perspektif atau kepada komuniti anda sendiri.</p>
      <p>Soalan 3 di atas meminta perbandingan secara terang-terangan; rubrik memerlukannya dalam sekurang-kurangnya satu jawapan, jadi jika tiada soalan yang memintanya, bawalah sendiri. Soalan 4 (${fr("sera-t-elle toujours… ?")}) menjemput kala depan; soalan “bagaimana jika” menjemput ${fr('si')} + imparfait dan kondisional.</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "Satu soalan, kemudian 40 saat",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  paris: { text: "Satu hari biasa di Paris: sarapan, makan tengah hari sekitar setengah jam selepas pukul dua belas, snek petang untuk kanak-kanak, makan malam sekitar pukul lapan. Waktu berbeza mengikut keluarga.", facts: () => M.MEALS.fr.meals.map(([n, h]) => [n, M.clock(h)]) },
  ustown: { text: "Satu hari biasa di sebuah pekan AS, sebagai perbandingan.", facts: () => M.MEALS.us.meals.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "Sebuah cerita yang ditulis untuk Atlas, berlatarkan Dakar. Ia tidak pernah menyatakan Awa pergi untuk selama-lamanya, atau sesiapa sedih: ia menunjukkan kedua-duanya.", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "inferens dan petunjuknya" : p.clue > 0.5 && p.back < 0.5 ? "baris yang membayangkannya" : "belum ada"]]; } },
  chart: { text: `${M.SPORT.title}: ${M.SPORT.place}.`, facts: () => M.SPORT.rows.map(([a, b]) => [a, `${b} %`]) },
  trend: { text: "Kesimpulan yang disokong oleh carta: peratusan menurun dengan umur. Laporan membekalkan sebabnya.", facts: () => [['from', `${M.SPORT.rows[0][1]} %`], ['to', `${M.SPORT.rows.at(-1)[1]} %`]] },
  radio: { text: "Laporan audio: seorang wartawan dan seorang pelajar dari Bandar Quebec (ditulis untuk Atlas).", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "Panduan perlumbaan sebagai lima langkah, masing-masing satu perintah. Yang merah meninggalkan sebabnya untuk anda buat inferens.", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["langkah keluar", `${n} of ${M.STEPS.length}`], ['inferred', "biasakan kasut baru dahulu"]]; } },
  levers: { text: "Pencetus. Ditarik untuk kepastian, klausa kekal indikatif; untuk keraguan atau penafian, ia menggunakan subjonctif.", facts: s => { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return [[d.t, d.mood === 'subj' ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "Klausa: perkataan yang sama setiap kali, hanya kata kerja yang berubah ragam.", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.sub]] },
  two: { text: "Dua subjek: seorang berasa, seorang lagi bertindak. Que + subjonctif.", facts: () => [['', M.EMOTION.two.words.join(' ')]] },
  one: { text: "Satu subjek: orang yang sama berasa dan bertindak. De + infinitif.", facts: () => [['', M.EMOTION.one.words.join(' ')]] },
  strip: { text: "Masa, dari sedikit sebelum sekarang hingga kemudian.", facts: () => [['future', "rancangan: akan"], ['conditional', "hipotesis: akan (sekiranya)"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: `${q.kind === 'future' ? "Satu rancangan, dalam kala depan" : "Satu hipotesis, dalam kondisional, di atas garisan kerana ia mungkin tidak berlaku"}.`, facts: () => [[q.fr, q.en]] }])),
  life: { text: "Satu kehidupan pada jalur tahun, sekarang di sebelah kanan.", facts: () => [['from', `${-M.SPAN.from} tahun lalu`], ['to', 'now']] },
  pendant: { text: "Pendant: tempoh yang sudah berakhir, dengan passé composé.", facts: () => [[M.TIMES[0].fr, M.TIMES[0].en]] },
  ilya: { text: "Il y a: satu detik pada masa lampau, yang lalu.", facts: () => [[M.TIMES[1].fr, M.TIMES[1].en]] },
  depuis: { text: "Depuis: tempoh yang masih berjalan hingga kini, jadi kata kerja dalam kala kini.", facts: () => [[M.TIMES[2].fr, M.TIMES[2].en]] },
  pair: { text: "Anda dan orang yang anda sapa. Jurang itu ialah laras bahasa: dekat untuk tu, lebih jauh untuk vous.", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, t.form]]; } },
  utterance: { text: "Satu ayat lisan: kesilapan itu kekal (ia telah disebut), dan pembetulan mengikutinya.", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "Sumber anda: sebuah artikel, sebuah temu bual, sebuah carta.", facts: () => [['sources', '3']] },
  speaker: { text: "Anda, sedang membentang: setiap idea tiba bersama nama sumbernya.", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "Satu petikan yang disebut dengan kuat.", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `Perbandingan budaya: ${M.COMPARE.left} berbanding ${M.COMPARE.right}, dikaitkan baris demi baris.`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "Lawan bicara (dirakam) dan anda.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "Empat soalan, masing-masing didengar dua kali, tidak pernah dilihat lebih awal.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "Empat puluh saat untuk setiap jawapan: kira-kira empat ayat.", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
