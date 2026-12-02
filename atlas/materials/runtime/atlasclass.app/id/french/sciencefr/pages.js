// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the interview, the instructions, the essay)
// is written for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/id/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const table = (rows, head) => `<table class="data">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' lang="fr"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const survey = table(M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]), [`<span lang="fr">${M.SURVEY.title}</span>`, '%']);
const pct = k => M.SURVEY.rows[k][1];
// the essay's audio source (Source 1), in Senegalese voices: written for Atlas, the speakers hypothetical
const SOURCE1 = [
  ['A', "Au Sénégal, le paiement par téléphone fait désormais partie de la vie quotidienne, du taxi au marché."],
  ['B', "Moi, je paie presque tout avec mon téléphone. C’est rapide, et je n’ai plus peur de perdre mon portefeuille."],
  ['A', "Mais quand le réseau tombe en panne, certains commerçants ne peuvent plus rien vendre. C’est pourquoi beaucoup gardent toujours un peu d’argent liquide."],
];

export const PAGES = [
  {
    kicker: "Bab 4", title: "Sains dan teknologi", sub: "kata dalam konteks, sumber yang saling terhubung, dan esai",
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in French-speaking communities, and it asks more of your French: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>Its essential questions: ${M.QUESTIONS.map(([f, e]) => `${fr(f)} (${e})`).join('; ')}.</p>
      <p>The francophone world gives the unit its examples: ${M.FACTS.map(f => `<b>${f.who}</b>, ${f.what}`).join('; ')}.</p>
      <p>The unit’s reading and listening skills are two:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues;</li>
        <li>Connect information within or across sources;</li>
      </ul>
      <p>and its writing skills all build toward one exam task, the <b>Argumentative Essay</b>: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, ${M.ESSAY.points} points. You read two sources, hear a third (twice), and defend your own position, using all three.</p>
      <p>The figure is that task in miniature. Three sources (blue) stand on the left: ${M.SOURCES.map(s => `${s.name}, ${fr(s.fr)}`).join('; ')}. Each is tied in turn to a claim on the right, and the claims hold up one position (red): ${fr(M.POSITION)}</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: "Tiga sumber di bawah satu posisi",
  },
  {
    kicker: '4.1 · words in context', title: "Kata dari konteks", sub: "membaca kata yang tidak dikenal dari kata-kata di sekitarnya",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. On the exam, no one gives you a glossary.</p>
      <p>The figure’s sentence, from a fishing port in Senegal (written for Atlas), has one word you may not know (red): ${fr(M.CONTEXT.words.join(' '))}</p>
      <p>Its neighbors light up one by one (blue): ${M.CONTEXT.cues.map(k => fr(M.CONTEXT.words[k].replace(/[.,]$/, ''))).join(', ')}. Something measured in meters, that keeps fishermen in port: ${fr("la houle")} must be ${M.CONTEXT.gloss}.</p>
      <p>Cues to use, in order:</p>
      <ul>
        <li><b>The topic</b>: what is the sentence about? A port, a phone, a hospital narrows the field.</li>
        <li><b>The grammar</b>: ${fr("la houle")} has an article, so it is a noun, and ${fr("dépasse trois mètres")} (goes over three meters) says it can be measured.</li>
        <li><b>Cause and restatement words</b>: ${fr("parce que")}, ${fr('donc')}, ${fr('mais')}, ${fr('c’est-à-dire')} (that is) often explain the word for you.</li>
        <li><b>The rest of the passage</b>: the word may come back in a form you know, or beside a synonym (${fr("les vagues")}, the waves).</li>
      </ul>
      <p>Word-in-context questions look like ${fr("Que signifie le mot « houle » dans le contexte de l’article ?")} or ${fr("Que veut dire l’expression « … » ?")} The right choice fits <i>this</i> sentence; a real meaning of the word in another context is the usual trap.</p>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 40, dist: 52 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "Kata-kata di sekitarnya memberi tahu maknanya",
  },
  {
    kicker: '4.2 · word formation', title: "Membongkar kata", sub: "awalan, akar, dan akhiran",
    body: `
      <p class="lede">Bahasa Prancis teknis dibangun dari bagian-bagian yang cukup dipelajari sekali dan bisa dibaca di mana saja.</p>
      <p>Gambar ini memecah tiga kata, awalannya merah dan akarnya biru:</p>
      ${table(M.PARTS.map(p => [p.bits.join(' + '), p.en, p.why]))}
      <p>Bagian yang paling banyak bekerja dalam bacaan unit ini:</p>
      ${table(M.AFFIX, ['part', 'means', "contohnya"])}
      <p>Dua catatan. Akhiran adverbia ${fr('-ment')} dipasang pada adjektiva feminin (${fr('lente')} → ${fr('lentement')}), tetapi ${fr('-ment')} pada batang verba membentuk kata benda (${fr('développer')} → ${fr("le développement")}). Dan kata yang belum pernah kamu lihat, seperti ${fr('réutilisable')}, terurai menjadi ${fr('ré-')} (lagi) + ${fr('utilis-')} (pakai) + ${fr('-able')}: dapat dipakai ulang. Dengan petunjuk konteks dari halaman sebelumnya, sebagian besar kata baru akan terbuka sendiri.</p>`,
    cam: { target: [ST.parts, 0.5, 0.8], az: 0, el: 50, dist: 34 }, lit: 'p0', look: {}, scene: 'parts',
    fig: "Awalan, akar, akhiran",
  },
  {
    kicker: '4.3 · cognates', title: "Kognat dan faux amis", sub: "kapan kata Inggris yang mirip membantu, dan kapan menipu",
    body: `
      <p class="lede">Bahasa Prancis dan Inggris berbagi ribuan kata, kebanyakan lewat bahasa Latin dan lewat bahasa Prancis yang dipakai di Inggris setelah 1066. Sebagian besar kognat membantu; ${fr("faux amis")} (teman palsu) menyesatkan.</p>
      <p>Dalam gambar, tiap kata Prancis diikat ke kata Inggris yang mirip. Kognat sejati berubah biru; yang palsu berubah merah, beserta arti sebenarnya:</p>
      ${table(M.COGNATES.map(c => [c.fr, c.looks, c.means]), ["Prancis", "tampak seperti", 'means'])}
      <p>Faux amis yang muncul berulang kali:</p>
      ${table(M.FALSE)}
      <p>Dalam ujian, pengecoh sering berupa teman palsu: pilihan yang membaca ${fr('actuellement')} sebagai “actually” padahal teks bermaksud “saat ini”. Kalau sebuah kognat membuat kalimat terasa aneh, coba makna yang lain.</p>`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "Kata mirip yang benar dan yang palsu",
  },
  {
    kicker: '4.4 · article and chart', title: "Menghubungkan artikel dan bagan", sub: "fakta yang sama dalam kata dan dalam angka",
    body: `
      <p class="lede">Connect information within or across sources. The Article and Chart task gives you both and asks what they say together.</p>
      <p>The article (written for Atlas; the vendor is hypothetical):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>And the chart (${M.SURVEY.place}; more than one answer allowed):</p>
      ${survey}
      <p>In the figure a red tie joins sentence ${M.ARTICLE.link + 1} to the bar it describes: ${fr("plus de deux clients sur trois")} is the chart’s ${pct(M.CHART_KEY)}%. Questions on the pair work the same way:</p>
      <ul>
        <li>${fr("Selon l’infographie, …")} reads one number; ${fr("D’après l’article et l’infographie, …")} needs both.</li>
        <li>The article rounds and paraphrases (${fr("plus de deux sur trois")}); the chart is exact. Match the claim to the bar.</li>
        <li>The chart can complicate the article. Sentence 4 mentions only ${fr("certains clients âgés")} who pay cash, but the chart’s ${fr(M.SURVEY.rows[1][0])} bar is ${pct(1)}%: cash is far from gone.</li>
      </ul>
      <p>Numbers in French: a decimal comma (${fr('3,5 %')}), a space before the percent sign, and fractions in words: ${fr("la moitié")} (half), ${fr("un tiers")} (a third), ${fr("un quart")} (a quarter).</p>`,
    cam: { target: [ST.chart + 1.2, 2.2, 0], az: -8, el: 16, dist: 50 }, lit: 'link', look: {}, scene: 'chart',
    fig: "Sebuah kalimat terikat ke batangnya",
  },
  {
    kicker: '4.5 · the interview', title: "Menyimak wawancara", sub: "pertanyaan dan jawaban yang saling terhubung",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Belgian voices (the engineer and her network are hypothetical; the floods of July 2021 in the Vesdre valley are real):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "Simak wawancaranya", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The problem (people warned too late, ${fr("quand l’eau était déjà dans la rue")}) explains the invention.</li>
        <li>The invention (${fr("des capteurs qui mesurent le niveau de l’eau")}) answers the problem.</li>
        <li>The cost question leads to the solution for small towns: ${fr("les communes les partagent")}.</li>
      </ul>
      <p>Belgian French you will hear: ${fr('septante')} (70) and ${fr('nonante')} (90) where France says ${fr('soixante-dix')} and ${fr('quatre-vingt-dix')}, and ${fr("un GSM")} for a cell phone (${fr("un portable")} in France, ${fr("un cellulaire")} in Québec, ${fr("un natel")} in Switzerland). The exam draws its audio from across the French-speaking world.</p>
      <p>Questions to expect: ${fr("Pourquoi l’ingénieure a-t-elle créé ce réseau ?")} (cause), ${fr("Comment résout-elle le problème du coût ?")} (connection), and one that goes beyond: ${fr("Quelle question serait appropriée pour continuer l’interview ?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "Pertanyaan, jawaban, pertanyaan, jawaban",
  },
  {
    kicker: '4.6 · instructional guidance', title: "Instruksi dan saran", sub: "menyimak langkah-langkah, memberikannya",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas, in a Québec voice:</p>
      ${listen(M.STEPS.map(s => ['A', s.fr]), { lang: M.STEPS_LANG, label: "Simak instruksinya", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one negative command is red:</p>
      ${passage(M.STEPS.map(s => s.fr))}
      <p>Instructions are almost all commands (the next page), and order matters: questions ask ${fr("Que faut-il faire en premier ?")} or ${fr("Qu’est-ce que l’enregistrement conseille de NE PAS faire ?")} Listen for sequence words: ${fr('d’abord')}, ${fr('ensuite')}, ${fr('puis')}, ${fr('enfin')}, ${fr("avant de")}, ${fr("dès que")} (as soon as).</p>
      <p>To give advice yourself, soften the command: ${fr("Je te conseille de…")}, ${fr("Il vaut mieux que…")} (+ subjunctive), ${fr("Tu devrais…")} (you should), ${fr("Si j’étais toi, …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "Lima langkah, berurutan",
  },
  {
    kicker: '4.7 · the imperative', title: "Imperatif", sub: "tu, nous, dan vous, afirmatif dan negatif",
    body: `
      <p class="lede">The French imperative has three persons and no subject pronoun. The board lights them a row at a time.</p>
      ${table(M.CMD_VERBS.map((v, c) => [v, ...M.CMDS.map(r => r[c])]), ['', ...M.CMD_ROWS])}
      <ul>
        <li><b>The forms</b> are the present tense’s ${fr('tu')}, ${fr('nous')} and ${fr('vous')} forms without the pronoun: ${fr("choisis, choisissons, choisissez")}.</li>
        <li><b>-er verbs drop the s</b> of the ${fr('tu')} form: ${fr("tu fermes")} → ${fr("Ferme !")}; ${fr("tu vas")} → ${fr("Va !")} The s comes back before ${fr('y')} and ${fr('en')}: ${fr("Vas-y !")}, ${fr('Parles-en.')}</li>
        <li><b>Four irregulars</b> borrow subjunctive-like forms: ${M.IRREG.map(([a, b]) => `${fr(a)} → ${fr(b)}`).join('; ')}. ${fr("Veuillez")} + infinitive is the formal “please” of written instructions: ${fr("Veuillez éteindre votre téléphone.")}</li>
        <li><b>The negative</b> wraps the same form in ${fr("ne … pas")}: ${fr("Ne fermez pas")}. Unlike Spanish, nothing changes mood.</li>
        <li><b>Pronouns</b> follow an affirmative command, with a hyphen, and ${fr('me')}, ${fr('te')} become ${fr('moi')}, ${fr('toi')}: ${fr('Éteins-le')}, ${fr('Déconnecte-toi')}. In the negative they go back in front: ${fr("Ne l’éteins pas")}.</li>
      </ul>
      <p>Choose the person for your audience: a friend gets ${fr('tu')}; a teacher, an official or the reader of a formal text gets ${fr('vous')}. Printed rules often use the infinitive: ${fr("Ne pas fumer.")}</p>`,
    cam: { target: [ST.commands - 1, 0, 0.4], az: 0, el: 56, dist: 40 }, lit: 'cmd', look: {}, scene: 'commands',
    fig: "Empat baris perintah",
  },
  {
    kicker: '4.8 · the subjunctive', title: "Subjungtif setelah il faut que", sub: "sebuah pemicu membalik klausa",
    body: `
      <p class="lede">Beberapa verba dan ungkapan menekan sebuah sakelar: verba dalam klausa sesudahnya masuk ke subjungtif.</p>
      <p>Gambar memiliki empat tuas. Tiga ditarik, dan verba klausa berubah dari ${fr(M.CLAUSE.ind)} menjadi ${fr(M.CLAUSE.subj)} (merah); yang keempat tetap mati, dan verbanya tetap indikatif (biru):</p>
      ${table(M.TRIG.map(t => [`${t.fr} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}`, t.en, t.why]))}
      <ul>
        <li><b>Pemicu</b> dalam unit ini: keharusan (${fr("il faut que, il est nécessaire que")}), saran dan permintaan (${fr("recommander, conseiller, demander que")}), keinginan (${fr("vouloir, souhaiter, préférer que")}), dan penilaian (${fr("il est important, il vaut mieux que")}).</li>
        <li><b>Dua subjek.</b> Sakelar bekerja hanya bila klausa punya subjek baru: ${fr("Je veux que tu éteignes ton portable")} tetapi ${fr("Je veux éteindre mon portable")}.</li>
        <li><b>Fakta tetap indikatif</b>: ${fr("il est vrai que")}, ${fr("je sais que")}. Begitu juga ${fr("espérer que")}: ${fr("J’espère que tu viens")}, jebakan bagi siapa pun yang tahu bahasa Spanyol.</li>
      </ul>
      <p>Cara membentuknya: ambil bentuk ${fr('ils')} kala kini, buang <i>-ent</i>, dan tambahkan ${fr("-e, -es, -e, -ions, -iez, -ent")}. Papan di samping tuas melakukannya untuk ${fr('éteindre')}, satu persona demi satu persona: batang ${fr('éteign-')} tampak di setiap persona, sedangkan pada verba -er hanya ${fr('nous')} dan ${fr('vous')} yang terdengar berbeda (${fr("que nous parlions")}).</p>
      ${table(M.SUBJ_FORMS, ['infinitive', "ils, kala kini", 'subjunctive'])}
      <p>Tujuh bentuk tak beraturan yang harus dihafal: ${M.SUBJ_IRREG.map(([a, b]) => `${fr(a)} → ${fr(b)}`).join(', ')}.</p>`,
    cam: { target: [ST.subj + 4, 0.6, -0.2], az: 0, el: 40, dist: 70 }, lit: 'triggers', look: {}, scene: 'subj',
    fig: "Tarik sakelar, ubah modus",
  },
  {
    kicker: '4.9 · on and the passive', title: "On dan pasif pronominal", sub: "bukan siapa-siapa secara khusus",
    body: `
      <p class="lede">Bahasa Prancis ilmiah dan teknis sering menghilangkan siapa yang melakukan tindakan. ${fr("On")} dan pasif pronominal adalah caranya.</p>
      <p>Dengan ${fr('se')}, verba menyesuaikan diri dengan kata benda yang mengikutinya. Dalam gambar, kata benda (biru) menjadi jamak dan verba (merah) mengikutinya: ${M.SE.map(g => `${fr(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      ${table(M.SE_MORE)}
      <ul>
        <li><b>${fr("On")}</b> + orang ketiga tunggal: orang pada umumnya, seseorang, atau (dalam percakapan) kita: ${fr("on dit que…")} (orang bilang bahwa…), ${fr("on a découvert…")}.</li>
        <li><b>Pasif pronominal</b>: ${fr('se')} + verba, untuk cara sesuatu biasanya dilakukan: ${fr("ça ne se fait pas")} (itu tidak dilakukan), ${fr("ce mot s’écrit avec deux l")}.</li>
        <li><b>Pasif dengan être</b> + participe lampau, yang menyesuaikan diri: ${fr("Le radium a été découvert par Marie et Pierre Curie.")}</li>
      </ul>
      <p>Tips membaca: dalam artikel, ${fr("on a découvert")}, ${fr("on estime que")}, ${fr("il a été démontré que")} melaporkan apa yang ditemukan atau diyakini tanpa menyebut siapa. Soal yang menanyakan siapa pelakunya mungkin tidak punya jawaban dalam teks, dan pilihan yang benar mengatakan demikian.</p>`,
    cam: { target: [ST.se, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'sesentence', look: {}, scene: 'se',
    fig: "Verba mengikuti kata benda",
  },
  {
    kicker: '4.10 · integrating sources', title: "Memakai ketiga sumber", sub: "bukti, dikutip, untuk posisimu",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources can earn 1 point, only all three earn 2.</p>
      <p>A practice prompt, with the exam’s stable wording: ${fr(`${M.ESSAY.stem} ${M.ESSAY.prompt}`)}</p>
      <p>Source 1, an audio report (Senegalese voices; written for Atlas):</p>
      ${listen(SOURCE1, { lang: 'fr-SN', label: "Dengarkan Sumber 1", kind: 'report', plays: M.ESSAY.plays })}
      <p>Source 2 is the article on the market in Thiès, and Source 3 the survey chart (both six pages back). In the figure each is tied to a claim (red ties).</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${fr("La vendeuse affirme : « Le téléphone ne remplace pas la confiance, il l’accompagne » (Source 2).")}</li>
        <li><b>Paraphrase</b>: ${fr("Le reportage explique qu’une panne de réseau peut empêcher les commerçants de vendre (Source 1).")}</li>
        <li><b>Cite a number</b>: ${fr(`Selon l’enquête, ${pct(1)} % des clients paient encore en espèces (Source 3).`)}</li>
      </ul>
      <p>The CED allows citing by title, author or source number. Verbs that bring a source in: ${fr("selon, d’après, affirme, explique, souligne, montre")}. French quotation marks are ${fr('« … »')}, with spaces inside.</p>`,
    cam: { target: [ST.sources, 1.6, 0], az: 18, el: 22, dist: 34 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "Setiap sumber diikat ke sebuah klaim",
  },
  {
    kicker: '4.11 · organization', title: "Mengorganisasi esai", sub: "lima paragraf, satu posisi",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Row D gives 2 points to an essay that is easy to follow, with an introduction and a conclusion.</p>
      <p>The figure deals the essay out a paragraph at a time:</p>
      ${table(M.PARAS.map(p => [`${p.name} : ${p.fr}`, p.role]))}
      <p>A model introduction and first body paragraph for the practice prompt (written for Atlas):</p>
      <blockquote lang="fr">Aujourd’hui, au Sénégal comme ailleurs, on peut presque tout payer avec un téléphone. Pourtant, je pense que le paiement mobile doit compléter l’argent liquide, et non le remplacer, car tout le monde n’y a pas accès de la même façon.</blockquote>
      <blockquote lang="fr">Il est vrai que le paiement mobile simplifie la vie : selon l’enquête menée au marché de Thiès (Source 3), ${pct(0)} % des clients paient avec leur téléphone. De plus, la vendeuse explique qu’elle garde moins d’argent liquide sur elle (Source 2). Cependant, la même enquête montre que ${pct(1)} % des clients utilisent encore les espèces, et le reportage (Source 1) rappelle qu’une panne de réseau peut bloquer toutes les ventes. Par conséquent, supprimer l’argent liquide exclurait une partie des clients au lieu de les aider.</blockquote>
      <p>Notice the position at the end of the introduction (Row A), all three sources in one paragraph (Row B), and a claim explained, not only reported (Row C: ${fr("par conséquent")} draws the conclusion from the evidence).</p>
      <p>Build the paragraphs around your claims, not around the sources. The CED’s scoring notes put an essay organized ‘around source-by-source summaries rather than claims’ at 1 point in Row D, not 2.</p>
      <p>Plan before you write: of the ${M.ESSAY.minutes} minutes, spend the first few listing each source’s main point and deciding which side each supports.</p>`,
    cam: { target: [ST.essay, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "Esai, paragraf demi paragraf",
  },
  {
    kicker: '4.12 · cohesive devices', title: "Menghubungkan gagasan", sub: "transisi yang memberi tahu pembaca apa yang akan datang",
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas.</p>
      <p>The figure keeps one sentence, ${fr(M.LINK.a)}, and changes the connector (red) after it. Each connector tells the reader what the next sentence (blue) will do:</p>
      ${table(M.LINK.pairs.map(p => [`${M.LINK.a} ${p.c} ${p.b}`, p.en, p.does]))}
      <p>A set to have ready:</p>
      ${table(M.CONNECTORS)}
      <p>Three notes. ${fr("Bien que")} always takes the subjunctive: ${fr("bien que le réseau soit lent")}; ${fr("même si")} never does: ${fr("même si le réseau est lent")}. The relative pronoun ${fr('dont')} replaces ${fr('de')} + a noun and joins two sentences into one: ${fr("C’est une application dont tout le monde parle")}. And variety counts: the rubric’s top organization score ‘effectively uses a variety of cohesive devices’, so an essay that says ${fr('aussi')} five times reads as limited.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0.4], az: 0, el: 40, dist: 48 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: "Satu konektor, empat arah",
  },
  {
    kicker: "Ujian · Esai Argumentatif", title: "Cara esai dinilai", sub: "lima baris, sepuluh poin",
    body: `
      <p class="lede">Soal 3 dari Section I: ${M.ESSAY.minutes} menit, ${M.ESSAY.weight} dari ujian, dinilai dalam lima baris dengan total ${M.ESSAY.points} poin.</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "yang dibutuhkan untuk skor tertinggi"])}
      <p>Gambar mengisi papan untuk satu esai contoh: ${M.SCORED.reduce((a, b) => a + b, 0)} dari ${M.ESSAY.points}. Esai itu mengambil posisi yang jelas, memakai ketiga sumber, dan menjelaskan klaimnya, tetapi organisasi dan penguasaan bahasanya menyisakan poin yang hilang.</p>
      <p>Cara tugas ini berjalan pada hari ujian:</p>
      <ul>
        <li>Prompt selalu dibuka dengan cara yang sama: ${fr(M.ESSAY.stem)} Sumbernya diberi label ${fr("Source 1 : audio")}, ${fr("Source 2 : article")}, dan ${fr("Source 3 : infographie")}.</li>
        <li>Kamu membaca prompt dan dua sumber cetak selama hitung mundur ${M.ESSAY.countdown} menit sebelum audio diputar.</li>
        <li>Sumber audio diputar ${M.ESSAY.plays} kali. Catat gagasan utama pada putaran pertama, rincian dan angka pada putaran kedua.</li>
        <li>Catatan CED untuk Row A: posisi yang bersyarat (‘Itu tergantung…’) tetap mendapat poin jika menjawab prompt; esai dalam bahasa Inggris tidak mendapat apa-apa.</li>
        <li>Row C menghargai penjelasan tentang bagaimana bukti mendukung klaim; esai yang hanya meringkas sumber tetap di 1 poin.</li>
      </ul>`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "Rubrik, diisi baris demi baris",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  srcs: { text: "Tiga sumber Argumentative Essay: laporan audio yang didengar dua kali, sebuah artikel, dan sebuah infografik. Row B: dua sumber bisa mendapat 1 poin, ketiganya mendapat 2.", facts: s => [["terikat ke sebuah klaim", `${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length} dari 3`]] },
  position: { text: "Posisi: satu jawaban yang jelas untuk prompt, ditopang oleh klaim (Row A, 1 poin).", facts: () => [['here', M.POSITION]] },
  csentence: { text: "Sebuah kalimat dengan satu kata yang tidak dikenal. Kata-kata di sekitarnya adalah petunjuknya: topik, tata bahasa, ukuran.", facts: () => [["dalam bahasa Inggris", M.CONTEXT.en]] },
  unknown: { text: `Kata yang tidak dikenal: la houle, ${M.CONTEXT.gloss}.`, facts: () => [["dibaca dari", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.PARTS.map((p, i) => [`p${i}`, { text: `${p.word}: ${p.en}.`, facts: () => [['parts', p.bits.join(' + ')], ['', p.why]] }])),
  cog: { text: "Kata-kata Prancis yang diikat ke kata Inggris yang mirip. Kognat sejati (biru) berarti sama; faux amis (merah) tidak.", facts: () => M.COGNATES.map(c => [c.fr, c.means]) },
  article: { text: "Sebuah artikel yang ditulis untuk Atlas; penjualnya fiktif. Kalimat 2 adalah yang diukur oleh bagan.", facts: () => [["kalimat yang terhubung", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `Sebuah survei (fiktif): ${M.SURVEY.place}. Lebih dari satu jawaban diperbolehkan.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  link: { text: `Hubungannya: “plus de deux clients sur trois” dalam artikel adalah batang pertama bagan, ${pct(M.CHART_KEY)}%.`, facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${pct(M.CHART_KEY)}%`]] },
  speakers: { text: "Seorang pewawancara radio dan seorang insinyur, ditulis untuk Atlas, dengan suara Belgia.", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "Giliran bicara dalam wawancara, berurutan: pertanyaan biru, jawaban kertas.", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "Instruksi sebagai perintah tu, berurutan. Perintah negatif (merah) membungkus bentuk yang sama dengan ne … jamais.", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  cmd: { text: "Imperatif: bentuk tu, nous, dan vous kala kini tanpa pronomina; verba -er menghilangkan s pada bentuk tu.", facts: s => { const k = M.turn(s, 'commands', 4).k; return [[M.CMD_ROWS[k], M.CMDS[k].join(', ')]]; } },
  triggers: { text: "Pemicu: keharusan, saran, dan keinginan menempatkan klausa berikutnya dalam subjungtif; pernyataan fakta tidak.", facts: s => { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return [[t.fr, t.subj ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "Klausa setelah pemicu. Verbanya berubah modus; sisanya tetap sama.", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.subj]] },
  forms: { text: "Éteindre dalam indikatif dan subjungtif kala kini. Batang subjungtif sama dengan batang bentuk ils (éteign-).", facts: s => { const k = M.turn(s, 'subj', 6).k; return [[M.PERSONS[k], `${M.IND[k]} · que … ${M.SUBJ[k]}`]]; } },
  sesentence: { text: "Pasif pronominal: verba menyesuaikan diri dengan kata benda sebelum se.", facts: s => { const p = M.seU(M.U(s, 'se')); return [['now', M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  paras: { text: "Sebuah esai sebagai lima paragraf: pendahuluan dengan posisi, tiga paragraf isi dengan sumber, kesimpulan.", facts: () => M.PARAS.map(p => [p.name, p.fr]) },
  connector: { text: "Sebuah konektor memberi tahu pembaca apa yang akan dilakukan kalimat berikutnya: menambah, mempertentangkan, menyimpulkan, mencontohkan.", facts: s => { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return [[p.c, p.does]]; } },
  rubric: { text: `Rubrik Argumentative Essay: baris A sampai E, ${M.ESSAY.points} poin.`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
