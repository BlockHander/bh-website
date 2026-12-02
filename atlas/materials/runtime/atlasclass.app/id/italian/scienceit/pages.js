// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the article, the interview, the instructions, the
// essay) is written for Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
// Volta's pile (described in his letter to the Royal Society of 20 March 1800), Marconi's Nobel Prize in Physics (1909,
// shared with Ferdinand Braun) and Olivetti's Programma 101 (shown in New York in 1965) are as their institutions record.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/id/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const table = (rows, head) => `<table class="data">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' lang="it"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const survey = table(M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]), [`<span lang="it">${M.SURVEY.title}</span>`, '%']);
// the essay's audio source (Fonte 1): written for Atlas, the teacher hypothetical
const FONTE1 = [
  ['A', "In molte scuole si discute se i cellulari debbano restare fuori dall’aula."],
  ['B', "Da quando mettiamo via i telefoni all’inizio della lezione, i ragazzi si concentrano di più. Ma quando dobbiamo cercare qualcosa, li tiriamo fuori con il permesso."],
  ['A', "Alcuni genitori, però, vogliono che i figli possano chiamarli in caso di emergenza."],
];

export const PAGES = [
  {
    kicker: "Bab 4", title: "Sains dan teknologi", sub: "kata dalam konteks, sumber yang saling terhubung, dan esai",
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in Italian-speaking communities, and it asks more of your Italian: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>Science is part of Italian culture’s products: Alessandro Volta’s electric pile, announced in 1800 (the <i>volt</i> is named for him); Guglielmo Marconi’s radio, which won him a share of the 1909 Nobel Prize in Physics; Olivetti’s Programma 101, a desktop computer shown in New York in 1965.</p>
      <p>The unit’s reading and listening skills are two:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues;</li>
        <li>Connect information within or across sources;</li>
      </ul>
      <p>and its writing skills all build toward one exam task, the <b>Argumentative Essay</b>: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, ${M.ESSAY.points} points. You read two sources, hear a third (twice), and defend your own position on a question, using all three.</p>
      <p>The figure is that task in miniature. Three sources (blue) stand on the left: ${M.SOURCES.map(s => `${s.name}, ${it(s.it)}`).join('; ')}. Each is tied in turn to a claim on the right, and the claims hold up one position (red): ${it(M.POSITION)}</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: "Tiga sumber di bawah satu posisi",
  },
  {
    kicker: '4.1 · words in context', title: "Kata dari konteks", sub: "membaca kata yang tidak dikenal dari kata-kata di sekitarnya",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. On the exam, no one gives you a glossary.</p>
      <p>The figure’s sentence has one word you may not know (red): ${it(M.CONTEXT.words.join(' '))}</p>
      <p>Its neighbors light up one by one (blue): ${M.CONTEXT.cues.map(k => it(M.CONTEXT.words[k])).join(', ')}. Farmers, moisture, soil: whatever farmers do less of because a sensor measures the soil’s moisture, it must be ${M.CONTEXT.gloss}. ${it("Irrigare")} is to water or irrigate.</p>
      <p>Cues to use, in order:</p>
      <ul>
        <li><b>The topic</b>: what is the sentence about? A farm, a phone, a hospital narrows the field.</li>
        <li><b>The grammar</b>: ${it('irrigano')} follows a plural subject and ends in <i>-ano</i>, so it is a verb in the present: something farmers do.</li>
        <li><b>Contrast and cause words</b>: ${it('perché')}, ${it('ma')}, ${it('invece')}, ${it('cioè')} (that is) often explain the word for you.</li>
        <li><b>The rest of the passage</b>: the word may come back in a form you know (${it('l’irrigazione')}).</li>
      </ul>
      <p>Word-in-context questions look like ${it("Che cosa significa la parola «irrigano» nel contesto dell’articolo?")} The right choice fits <i>this</i> sentence; a real meaning of the word in another context is the usual trap.</p>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 40, dist: 56 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "Kata-kata di sekitarnya memberi tahu maknanya",
  },
  {
    kicker: '4.2 · word formation', title: "Membongkar kata", sub: "awalan, akar, dan akhiran",
    body: `
      <p class="lede">Bahasa Italia teknis disusun dari bagian-bagian yang cukup dipelajari sekali lalu bisa dibaca di mana saja.</p>
      <p>Gambar memecah tiga kata, awalannya merah dan akarnya biru:</p>
      ${table(M.PARTS.map(p => [p.bits.join(' + '), p.en, p.why]))}
      <p>Bagian yang paling banyak bekerja dalam bacaan unit ini:</p>
      ${table(M.AFFIX, ['part', 'means', "contohnya"])}
      <p>Kata yang belum pernah kamu lihat, seperti ${it('riutilizzabile')}, terurai menjadi ${it('ri-')} (lagi) + ${it('utilizz-')} (pakai) + ${it('-abile')}: dapat dipakai ulang. Bahasa Italia juga suka akhiran yang mengubah ukuran dan rasa: ${it("il telefonino")} (ponsel, harfiahnya telepon kecil), ${it("il portone")} (pintu depan yang besar), ${it("una casetta")}. Gabungkan ini dengan petunjuk konteks dari halaman sebelumnya dan sebagian besar kata baru akan terbuka maknanya.</p>`,
    cam: { target: [ST.parts, 0.5, 0.8], az: 0, el: 50, dist: 34 }, lit: 'p0', look: {}, scene: 'parts',
    fig: "Awalan, akar, akhiran",
  },
  {
    kicker: '4.3 · cognates', title: "Kata serumpun dan teman palsu", sub: "kapan kata Inggris yang mirip membantu, dan kapan menipu",
    body: `
      <p class="lede">Sains dan teknologi penuh kognat, kata Italia yang mirip kata Inggris karena keduanya berasal dari bahasa Latin atau Yunani. Kebanyakan membantu; beberapa menyesatkan (${it("i falsi amici")}).</p>
      <p>Dalam gambar, setiap kata Italia dikaitkan dengan kata Inggris yang mirip. Kognat sejati menjadi biru; yang palsu menjadi merah, disertai arti yang sebenarnya:</p>
      ${table(M.COGNATES.map(c => [c.it, c.looks, c.means]), ["Italia", "tampak seperti", 'means'])}
      <p>Teman palsu yang terus-menerus muncul:</p>
      ${table(M.FALSE)}
      <p>Di ujian, pengecoh sering berupa teman palsu itu: pilihan yang membaca ${it('attuale')} sebagai “actual” padahal teks bermaksud “saat ini”. Bila sebuah kognat membuat kalimat terasa aneh, coba makna yang lain.</p>`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "Kata mirip yang benar dan yang palsu",
  },
  {
    kicker: '4.4 · article and chart', title: "Menghubungkan artikel dan bagan", sub: "fakta yang sama dalam kata dan dalam angka",
    body: `
      <p class="lede">Connect information within or across sources. The Article and Chart task gives you both and asks what they say together.</p>
      <p>The article (written for Atlas; the school is hypothetical):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>And the chart (${M.SURVEY.place}):</p>
      ${survey}
      <p>In the figure a red tie joins sentence ${M.ARTICLE.link + 1} to the bar it describes: ${it("quasi otto studenti su dieci")} is the chart’s ${M.SURVEY.rows[M.CHART_KEY][1]}%. Questions on the pair work the same way:</p>
      <ul>
        <li>${it("Secondo il grafico, …")} reads one number; ${it("Secondo l’articolo e il grafico, …")} needs both.</li>
        <li>The article rounds and paraphrases (${it("quasi otto su dieci")}); the chart is exact. Match the claim to the bar.</li>
        <li>The chart can complicate the article. Sentence 4’s students who use the phone to look things up are the chart’s ${M.SURVEY.rows[2][1]}% (${it(M.SURVEY.rows[2][0])}), not a handful.</li>
      </ul>`,
    cam: { target: [ST.chart + 0.4, 2.2, 0], az: -8, el: 16, dist: 46 }, lit: 'link', look: {}, scene: 'chart',
    fig: "Sebuah kalimat terikat ke batangnya",
  },
  {
    kicker: '4.5 · the interview', title: "Menyimak wawancara", sub: "pertanyaan dan jawaban yang saling terhubung",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Swiss Italian voices from Ticino (the engineer and her app are hypothetical):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "Simak wawancaranya", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The problem (her grandfather ${it("irrigava a occhio")}, watered by eye, and wasted water in dry years) explains the invention.</li>
        <li>The invention (${it("alcuni sensori misurano l’umidità del terreno")}) answers the problem.</li>
        <li>The cost question leads to the solution for small growers: ${it("le cooperative")} share the sensors.</li>
      </ul>
      <p>A regional note: the Mendrisiotto is the southern tip of Ticino, and Ticino’s vineyards are mostly Merlot. Swiss Italian sounds close to the Italian of nearby Lombardy; the vocabulary is where it differs (Chapter 2).</p>
      <p>Questions to expect: ${it("Perché l’ingegnera ha deciso di creare l’app?")} (cause), ${it("Come risolve il problema dei costi?")} (connection), and one that goes beyond: ${it("Quale domanda sarebbe adatta per continuare l’intervista?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "Pertanyaan, jawaban, pertanyaan, jawaban",
  },
  {
    kicker: '4.6 · instructional guidance', title: "Instruksi dan saran", sub: "menyimak langkah-langkah, memberikannya",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas:</p>
      ${listen(M.STEPS.map(s => ['A', s.it]), { lang: M.STEPS_LANG, label: "Simak instruksinya", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one negative command is red:</p>
      ${passage(M.STEPS.map(s => s.it))}
      <p>Instructions are almost all commands (the next page), and order matters: questions ask ${it("Che cosa bisogna fare per prima cosa?")} or ${it("Che cosa consiglia di NON fare la registrazione?")} Listen for sequence words: ${it('prima')}, ${it('poi')}, ${it('dopo')}, ${it('infine')}, ${it("prima di")}, ${it('appena')} (as soon as).</p>
      <p>To give advice yourself, soften the command: ${it("Ti consiglio di…")}, ${it("È meglio che…")}, ${it('Dovresti…')} (you should), ${it("Se fossi in te, …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "Lima langkah, berurutan",
  },
  {
    kicker: '4.7 · the imperative', title: "Perintah", sub: "tu dan Lei, afirmatif dan negatif",
    body: `
      <p class="lede">Four command forms cover almost every instruction you will read or give. The board lights them a row at a time.</p>
      ${table(M.CMD_VERBS.map((v, c) => [v, ...M.CMDS.map(r => r[c])]), ['', ...M.CMD_ROWS])}
      <ul>
        <li><b>Tu, affirmative</b>: like the present tense (${it("spegni, dormi")}), except that -are verbs end in <i>-a</i>: ${it("salva, guarda")}. Short irregulars: ${M.IRREG.map(([a, b]) => `${it(a)} → ${it(b)}`).join(', ')}.</li>
        <li><b>Tu, negative</b>: ${it('non')} + the infinitive: ${it("non spegnere, non salvare, non fare")}. This is the form students most often get wrong.</li>
        <li><b>Lei</b>, affirmative and negative: the present subjunctive (two pages on): ${it("spenga, non spenga")}.</li>
        <li><b>Pronouns</b> attach to the end of a tu command (${it('Spegnilo!')}, and with the short forms the consonant doubles: ${it('Dimmi!')}, ${it("Fammi vedere")}) but go before a Lei command: ${it("Lo spenga, per favore.")}</li>
      </ul>
      <p>Choose the form for your audience: a friend gets ${it('tu')}; a teacher, an official or the reader of a formal text gets ${it("Lei")}. Printed instructions and signs often use the infinitive: ${it("Non fumare")}, ${it("Spegnere il cellulare")}.</p>`,
    cam: { target: [ST.commands, 0, 0.4], az: 0, el: 56, dist: 34 }, lit: 'cmd', look: {}, scene: 'commands',
    fig: "Empat baris perintah",
  },
  {
    kicker: '4.8 · the subjunctive', title: "Subjungtif setelah anjuran", sub: "sebuah pemicu membalik klausa",
    body: `
      <p class="lede">Beberapa verba dan ungkapan bertindak sebagai saklar: verba dalam klausa sesudahnya masuk ke subjungtif (${it("il congiuntivo")}).</p>
      <p>Gambar punya empat tuas. Tiga ditekan, dan verba klausanya berubah dari ${it(M.CLAUSE.ind)} menjadi ${it(M.CLAUSE.subj)} (merah); yang keempat tetap mati, dan verbanya tetap indikatif (biru):</p>
      ${table(M.TRIG.map(t => [`${t.it} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}`, t.en, t.why]))}
      <ul>
        <li><b>Pemicunya</b> dalam unit ini: saran dan permintaan (${it("consigliare, chiedere, suggerire che")}), harapan (${it("volere, sperare, preferire che")}), dan penilaian impersonal (${it("è importante, è necessario, è meglio, bisogna che")}).</li>
        <li><b>Dua subjek.</b> Saklar hanya bekerja bila klausa punya subjek baru: ${it("Voglio che tu spenga il cellulare")} tetapi ${it("Voglio spegnere il cellulare")}.</li>
        <li><b>Fakta tetap indikatif</b>: ${it("so che")}, ${it("è vero che")}, ${it("è chiaro che")}.</li>
        <li>Tiga bentuk tunggalnya sama (${it("che io parli, che tu parli, che lui parli")}), jadi bahasa Italia sering mempertahankan pronomina subjek: ${it("che tu")}.</li>
      </ul>
      <p>Cara membentuknya: ambil bentuk io dari presen, buang <i>-o</i>, lalu ganti vokalnya (verba -are memakai <i>i</i>, verba -ere dan -ire memakai <i>a</i>):</p>
      ${table(M.SUBJ_FORMS.map(([a, b, c]) => [a, b, c]), ['infinitive', "io, presen", 'congiuntivo'])}
      <p>Bentuk tak beraturan: ${M.SUBJ_IRREG.map(([a, b]) => `${it(a)} → ${it(b)}`).join(', ')}.</p>`,
    cam: { target: [ST.subj, 0.8, -0.4], az: 0, el: 34, dist: 36 }, lit: 'triggers', look: {}, scene: 'subj',
    fig: "Tarik sakelar, ubah modus",
  },
  {
    kicker: '4.9 · si', title: "Si: tanpa pelaku tertentu", sub: "si impersonal dan pasif",
    body: `
      <p class="lede">Bahasa Italia ilmiah dan teknis sering menghilangkan siapa yang melakukan tindakan. ${it("Si")} adalah caranya.</p>
      <p>Dengan nomina, verba menyesuaikan diri dengan nomina, seperti pada ${it('piacere')}. Dalam gambar, nomina (biru) menjadi jamak dan verba (merah) mengikutinya: ${M.SE.map(g => `${it(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      ${table(M.SE_MORE)}
      <ul>
        <li><b>Si pasif</b> (${it("si passivante")}): ${it("si + verba + nomina")}, verba tunggal atau jamak menyesuaikan: ${it("si cercano volontari")}. Iklan memadatkannya menjadi satu kata: ${it("Vendesi")}, ${it("Affittasi")}, ${it("Cercasi")}.</li>
        <li><b>Si impersonal</b>: tanpa nomina, verba tunggal: ${it("si lavora molto")}, ${it("si dice che…")} (orang bilang bahwa…).</li>
      </ul>
      <p>Tip membaca: dalam artikel, ${it("si è scoperto")}, ${it("si prevede")}, ${it("si stima")} melaporkan apa yang ditemukan, diharapkan, atau diperkirakan tanpa menyebut siapa pelakunya. Pertanyaan tentang siapa yang melakukannya mungkin tidak punya jawaban dalam teks, dan pilihan yang benar menyatakan hal itu.</p>`,
    cam: { target: [ST.se, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'sesentence', look: {}, scene: 'se',
    fig: "Verba mengikuti kata benda",
  },
  {
    kicker: '4.10 · integrating sources', title: "Memakai ketiga sumber", sub: "bukti, dikutip, untuk posisimu",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources earn 1 point, all three earn 2.</p>
      <p>A practice prompt, with the stable wording of the exam (CED p. 100): ${it(`${M.ESSAY.stable} ${M.ESSAY.prompt}`)}</p>
      <p>Its three sources are this chapter’s. Fonte 1, an audio report (written for Atlas):</p>
      ${listen(FONTE1, { lang: M.LANG, label: "Dengarkan Fonte 1", kind: 'report', plays: M.ESSAY.plays })}
      <p>Fonte 2, the article on the Bari school, and Fonte 3, the survey chart (six pages back). In the figure each is tied to a claim (red ties).</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${it("La preside afferma: «Non vogliamo punire la tecnologia, ma imparare a usarla» (Fonte 2).")}</li>
        <li><b>Paraphrase</b>: ${it("Un’insegnante spiega che i ragazzi si concentrano di più quando mettono via il telefono (Fonte 1).")}</li>
        <li><b>Cite a number</b>: ${it(`Secondo il sondaggio, il ${M.SURVEY.rows[2][1]}% usa il cellulare per cercare informazioni (Fonte 3).`)}</li>
      </ul>
      <p>The prompt itself says sources may be cited by title, author or number (${it("ad es. Fonte 1")}). Verbs that introduce a source: ${it("secondo, afferma, spiega, sottolinea, sostiene, mostra")}.</p>`,
    cam: { target: [ST.sources, 1.6, 0], az: 18, el: 22, dist: 34 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "Setiap sumber diikat ke sebuah klaim",
  },
  {
    kicker: '4.11 · organization', title: "Mengorganisasi esai", sub: "lima paragraf, satu posisi",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Row D gives 2 points to an essay that is easy to follow, with an introduction and a conclusion.</p>
      <p>The figure deals the essay out a paragraph at a time:</p>
      ${table(M.PARAS.map(p => [`${p.name}: ${p.it}`, p.role]))}
      <p>A model introduction and first body paragraph for the practice prompt (written for Atlas):</p>
      <blockquote lang="it">Oggi quasi tutti gli studenti hanno un cellulare in tasca. Anche se il telefono può distrarre, credo che le scuole debbano limitarne l’uso, non vietarlo, perché serve anche per imparare.</blockquote>
      <blockquote lang="it">È vero che il cellulare distrae: secondo il sondaggio di Bari (Fonte 3), il ${M.SURVEY.rows[0][1]}% degli studenti lo usa per mandare messaggi durante le lezioni. Tuttavia, lo stesso grafico mostra che il ${M.SURVEY.rows[2][1]}% lo usa per cercare informazioni, e nell’articolo (Fonte 2) alcuni ragazzi spiegano che ne hanno bisogno per il dizionario. Quindi una regola chiara, come mettere via il telefono e tirarlo fuori con il permesso (Fonte 1), è meglio di un divieto totale.</blockquote>
      <p>Notice the position in the introduction’s last sentence (Row A), all three sources in one paragraph (Row B), and a claim explained, not only reported (Row C: ${it('quindi')} draws the conclusion from the evidence). And ${it("credo che le scuole debbano")}: in Italian an opinion with ${it("credo che")} takes the subjunctive.</p>
      <p>Build the paragraphs around your claims, not around the sources: an essay organized as source-by-source summaries loses the organization point.</p>
      <p>Plan before you write: of the ${M.ESSAY.minutes} minutes, spend the first few listing each source’s main point and deciding which side each supports.</p>`,
    cam: { target: [ST.essay, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "Esai, paragraf demi paragraf",
  },
  {
    kicker: '4.12 · cohesive devices', title: "Menghubungkan gagasan", sub: "transisi yang memberi tahu pembaca apa yang akan datang",
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas.</p>
      <p>The figure keeps one sentence, ${it(M.LINK.a)}, and changes the connector (red) after it. Each connector tells the reader what the next sentence (blue) will do:</p>
      ${table(M.LINK.pairs.map(p => [`${M.LINK.a} ${p.c} ${p.b}`, p.en, p.does]))}
      <p>A set to have ready:</p>
      ${table(M.CONNECTORS)}
      <p>Two notes. ${it("Sebbene")} and ${it('benché')} (although) always take the subjunctive: ${it("sebbene il cellulare distragga")}; ${it("anche se")} takes the indicative: ${it("anche se il cellulare distrae")}. And variety counts: the rubric’s top organization score names a ‘variety of cohesive devices’, so an essay that says ${it('inoltre')} five times reads as limited.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0.4], az: 0, el: 40, dist: 44 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: "Satu konektor, empat arah",
  },
  {
    kicker: "Ujian · Esai Argumentatif", title: "Cara esai dinilai", sub: "lima baris, sepuluh poin",
    body: `
      <p class="lede">Soal 3 Bagian I: ${M.ESSAY.minutes} menit, ${M.ESSAY.weight} dari ujian, dinilai pada lima baris dengan total ${M.ESSAY.points} poin.</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "yang dibutuhkan untuk skor tertinggi"])}
      <p>Gambar mengisi papan untuk satu contoh esai: ${M.SCORED.reduce((a, b) => a + b, 0)} dari ${M.ESSAY.points}. Esai itu mengambil posisi yang jelas, memakai ketiga sumber dan menjelaskan klaimnya, tetapi organisasi dan penguasaan bahasanya meninggalkan poin.</p>
      <p>Bagaimana tugas ini berjalan pada hari ujian:</p>
      <ul>
        <li>Kamu membaca soal dan dua sumber cetak selama hitung mundur ${M.ESSAY.countdown} menit sebelum audio diputar (CED hlm. 100).</li>
        <li>Sumber audio diputar ${M.ESSAY.plays} kali. Catat gagasan utama pada pemutaran pertama, rincian dan angka pada pemutaran kedua.</li>
        <li>Posisi yang bersyarat (${it('dipende…')}) tetap mendapat poin posisi jika menjawab soal; esai dalam bahasa Inggris tidak mendapat apa-apa.</li>
        <li>Baris B menghitung sumber yang dipakai untuk mendukung posisi, jadi sumber yang hanya kamu ringkas membantu lebih sedikit daripada yang kamu perdebatkan.</li>
      </ul>`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "Rubrik, diisi baris demi baris",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  srcs: { text: "Tiga sumber Esai Argumentatif: laporan audio yang didengar dua kali, sebuah artikel, dan sebuah bagan. Baris B: dua sumber mendapat 1 poin, ketiganya mendapat 2.", facts: s => [["terikat ke sebuah klaim", `${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length} dari 3`]] },
  position: { text: "Posisi: satu jawaban yang jelas untuk prompt, ditopang oleh klaim (Row A, 1 poin).", facts: () => [['here', M.POSITION]] },
  csentence: { text: "Sebuah kalimat dengan satu kata yang belum dikenal. Tetangganya adalah petunjuk: topik, tata bahasa, kata sebab.", facts: () => [["dalam bahasa Inggris", M.CONTEXT.en]] },
  unknown: { text: "Kata yang tidak diketahui: irrigano, dari irrigare, menyiram atau mengairi.", facts: () => [["dibaca dari", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.PARTS.map((p, i) => [`p${i}`, { text: `${p.word}: ${p.en}.`, facts: () => [['parts', p.bits.join(' + ')], ['', p.why]] }])),
  cog: { text: "Kata Italia dikaitkan dengan kata Inggris yang mirip. Kognat sejati (biru) berarti sama; teman palsu (merah) tidak.", facts: () => M.COGNATES.map(c => [c.it, c.means]) },
  article: { text: "Artikel yang ditulis untuk Atlas; sekolahnya hipotetis. Kalimat 2 adalah yang diukur bagan.", facts: () => [["kalimat yang terhubung", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `Sebuah survei (fiktif): ${M.SURVEY.place}. Lebih dari satu jawaban diperbolehkan.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  link: { text: "Hubungannya: “quasi otto su dieci” dalam artikel adalah batang pertama pada bagan.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  speakers: { text: "Seorang pewawancara radio dan seorang insinyur, ditulis untuk Atlas, dengan suara Italia-Swiss.", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "Giliran bicara dalam wawancara, berurutan: pertanyaan biru, jawaban kertas.", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "Petunjuk sebagai perintah, berurutan. Perintah tu negatif (merah) adalah non + infinitif.", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  cmd: { text: "Perintah: tu afirmatif mirip presen; tu negatif adalah non + infinitif; Lei memakai subjungtif presen.", facts: s => { const k = M.turn(s, 'commands', 4).k; return [[M.CMD_ROWS[k], M.CMDS[k].join(', ')]]; } },
  triggers: { text: "Pemicu: saran, harapan, dan penilaian membuat klausa berikutnya masuk ke subjungtif; pernyataan fakta tidak.", facts: s => { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return [[t.it, t.subj ? 'congiuntivo' : 'indicativo']]; } },
  clause: { text: "Klausa setelah pemicu. Verbanya berubah modus; sisanya tetap sama.", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.subj]] },
  sesentence: { text: "Si pasif: verba menyesuaikan diri dengan nomina yang mengikutinya.", facts: s => { const p = M.seU(M.U(s, 'se')); return [['now', M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  paras: { text: "Sebuah esai sebagai lima paragraf: pendahuluan dengan posisi, tiga paragraf isi dengan sumber, kesimpulan.", facts: () => M.PARAS.map(p => [p.name, p.it]) },
  connector: { text: "Sebuah konektor memberi tahu pembaca apa yang akan dilakukan kalimat berikutnya: menambah, mempertentangkan, menyimpulkan, mencontohkan.", facts: s => { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return [[p.c, p.does]]; } },
  rubric: { text: `Rubrik Argumentative Essay: baris A sampai E, ${M.ESSAY.points} poin.`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
