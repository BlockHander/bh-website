// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the interview, the instructions, the essay)
// is written for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ms/js/speech.js';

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
    kicker: "Bab 4", title: "Sains dan teknologi", sub: "perkataan dalam konteks, sumber yang saling berkaitan, dan esei",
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
    fig: "Tiga sumber di bawah satu pendirian",
  },
  {
    kicker: '4.1 · words in context', title: "Perkataan daripada konteks", sub: "membaca perkataan asing daripada perkataan di sekelilingnya",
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
    fig: "Perkataan di sekelilingnya memberitahu anda perkataan itu",
  },
  {
    kicker: '4.2 · word formation', title: "Memecahkan perkataan", sub: "awalan, akar dan akhiran",
    body: `
      <p class="lede">Bahasa Perancis teknikal dibina daripada bahagian yang boleh anda pelajari sekali dan baca di mana-mana.</p>
      <p>Rajah itu memecahkan tiga perkataan, awalannya berwarna merah dan akarnya berwarna biru:</p>
      ${table(M.PARTS.map(p => [p.bits.join(' + '), p.en, p.why]))}
      <p>Bahagian yang paling banyak berfungsi dalam bacaan unit ini:</p>
      ${table(M.AFFIX, ['part', 'means', "contohnya"])}
      <p>Dua catatan. Akhiran adverba ${fr('-ment')} ditambah pada adjektif feminin (${fr('lente')} → ${fr('lentement')}), tetapi ${fr('-ment')} pada batang kata kerja membentuk kata nama (${fr('développer')} → ${fr("le développement")}). Dan perkataan yang tidak pernah anda lihat, seperti ${fr('réutilisable')}, terpecah menjadi ${fr('ré-')} (sekali lagi) + ${fr('utilis-')} (guna) + ${fr('-able')}: boleh digunakan semula. Dengan petunjuk konteks daripada halaman terakhir, kebanyakan perkataan baharu akan terbongkar sendiri.</p>`,
    cam: { target: [ST.parts, 0.5, 0.8], az: 0, el: 50, dist: 34 }, lit: 'p0', look: {}, scene: 'parts',
    fig: "Awalan, akar, akhiran",
  },
  {
    kicker: '4.3 · cognates', title: "Kognat dan faux amis", sub: "bila perkataan Inggeris yang serupa membantu, dan bila ia menipu",
    body: `
      <p class="lede">Bahasa Perancis dan Inggeris berkongsi beribu-ribu perkataan, kebanyakannya melalui bahasa Latin dan bahasa Perancis yang dituturkan di England selepas 1066. Kebanyakan kognat membantu; ${fr("faux amis")} (kawan palsu) mengelirukan.</p>
      <p>Dalam rajah, setiap perkataan Perancis diikat kepada perkataan Inggeris yang serupa dengannya. Kognat sebenar bertukar biru; yang palsu bertukar merah, dengan makna sebenarnya:</p>
      ${table(M.COGNATES.map(c => [c.fr, c.looks, c.means]), ["Perancis", "kelihatan seperti", 'means'])}
      <p>Faux amis yang muncul berulang kali:</p>
      ${table(M.FALSE)}
      <p>Dalam peperiksaan, pengganggu sering ialah kawan palsu: pilihan yang membaca ${fr('actuellement')} sebagai “actually” sedangkan teks bermaksud “pada masa ini”. Apabila sesuatu kognat menjadikan ayat itu ganjil, cuba makna yang satu lagi.</p>`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "Perkataan serupa yang benar dan palsu",
  },
  {
    kicker: '4.4 · article and chart', title: "Menghubungkan artikel dengan carta", sub: "fakta yang sama dalam perkataan dan dalam nombor",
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
    fig: "Satu ayat diikat kepada barnya",
  },
  {
    kicker: '4.5 · the interview', title: "Mendengar temu bual", sub: "soalan dan jawapan, saling berkaitan",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Belgian voices (the engineer and her network are hypothetical; the floods of July 2021 in the Vesdre valley are real):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "Dengar temu bual itu", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The problem (people warned too late, ${fr("quand l’eau était déjà dans la rue")}) explains the invention.</li>
        <li>The invention (${fr("des capteurs qui mesurent le niveau de l’eau")}) answers the problem.</li>
        <li>The cost question leads to the solution for small towns: ${fr("les communes les partagent")}.</li>
      </ul>
      <p>Belgian French you will hear: ${fr('septante')} (70) and ${fr('nonante')} (90) where France says ${fr('soixante-dix')} and ${fr('quatre-vingt-dix')}, and ${fr("un GSM")} for a cell phone (${fr("un portable")} in France, ${fr("un cellulaire")} in Québec, ${fr("un natel")} in Switzerland). The exam draws its audio from across the French-speaking world.</p>
      <p>Questions to expect: ${fr("Pourquoi l’ingénieure a-t-elle créé ce réseau ?")} (cause), ${fr("Comment résout-elle le problème du coût ?")} (connection), and one that goes beyond: ${fr("Quelle question serait appropriée pour continuer l’interview ?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "Soalan, jawapan, soalan, jawapan",
  },
  {
    kicker: '4.6 · instructional guidance', title: "Arahan dan nasihat", sub: "mendengar langkah, memberikannya",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas, in a Québec voice:</p>
      ${listen(M.STEPS.map(s => ['A', s.fr]), { lang: M.STEPS_LANG, label: "Dengar arahan itu", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one negative command is red:</p>
      ${passage(M.STEPS.map(s => s.fr))}
      <p>Instructions are almost all commands (the next page), and order matters: questions ask ${fr("Que faut-il faire en premier ?")} or ${fr("Qu’est-ce que l’enregistrement conseille de NE PAS faire ?")} Listen for sequence words: ${fr('d’abord')}, ${fr('ensuite')}, ${fr('puis')}, ${fr('enfin')}, ${fr("avant de")}, ${fr("dès que")} (as soon as).</p>
      <p>To give advice yourself, soften the command: ${fr("Je te conseille de…")}, ${fr("Il vaut mieux que…")} (+ subjunctive), ${fr("Tu devrais…")} (you should), ${fr("Si j’étais toi, …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "Lima langkah, mengikut urutan",
  },
  {
    kicker: '4.7 · the imperative', title: "Imperatif", sub: "tu, nous dan vous, positif dan nafi",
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
    kicker: '4.8 · the subjunctive', title: "Subjunktif selepas il faut que", sub: "satu pencetus membalikkan klausa",
    body: `
      <p class="lede">Sesetengah kata kerja dan ungkapan menekan suis: kata kerja dalam klausa selepasnya masuk ke dalam subjunktif.</p>
      <p>Rajah itu mempunyai empat tuil. Tiga ditarik, dan kata kerja klausa berubah daripada ${fr(M.CLAUSE.ind)} kepada ${fr(M.CLAUSE.subj)} (merah); yang keempat kekal mati, dan kata kerja kekal indikatif (biru):</p>
      ${table(M.TRIG.map(t => [`${t.fr} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}`, t.en, t.why]))}
      <ul>
        <li><b>Pencetus</b> dalam unit ini: keperluan (${fr("il faut que, il est nécessaire que")}), syor dan permintaan (${fr("recommander, conseiller, demander que")}), hasrat (${fr("vouloir, souhaiter, préférer que")}) dan pertimbangan (${fr("il est important, il vaut mieux que")}).</li>
        <li><b>Dua subjek.</b> Suis itu hanya berfungsi apabila klausa mempunyai subjek baharu: ${fr("Je veux que tu éteignes ton portable")} tetapi ${fr("Je veux éteindre mon portable")}.</li>
        <li><b>Fakta kekal indikatif</b>: ${fr("il est vrai que")}, ${fr("je sais que")}. Begitu juga ${fr("espérer que")}: ${fr("J’espère que tu viens")}, perangkap bagi sesiapa yang tahu bahasa Sepanyol.</li>
      </ul>
      <p>Cara membentuknya: ambil bentuk ${fr('ils')} kala kini, buang <i>-ent</i>, dan tambah ${fr("-e, -es, -e, -ions, -iez, -ent")}. Papan di sebelah tuil melakukannya untuk ${fr('éteindre')}, seorang demi seorang: batang ${fr('éteign-')} kelihatan pada setiap orang, manakala bagi kata kerja -er hanya ${fr('nous')} dan ${fr('vous')} berbunyi berbeza (${fr("que nous parlions")}).</p>
      ${table(M.SUBJ_FORMS, ['infinitive', "ils, kala kini", 'subjunctive'])}
      <p>Tujuh kata kerja tak sekata yang perlu dihafal: ${M.SUBJ_IRREG.map(([a, b]) => `${fr(a)} → ${fr(b)}`).join(', ')}.</p>`,
    cam: { target: [ST.subj + 4, 0.6, -0.2], az: 0, el: 40, dist: 70 }, lit: 'triggers', look: {}, scene: 'subj',
    fig: "Tekan suis, tukar mod",
  },
  {
    kicker: '4.9 · on and the passive', title: "On dan pasif pronominal", sub: "tiada sesiapa yang tertentu",
    body: `
      <p class="lede">Bahasa Perancis saintifik dan teknikal sering tidak menyebut siapa yang melakukan tindakan. ${fr("On")} dan pasif pronominal ialah caranya.</p>
      <p>Dengan ${fr('se')}, kata kerja sepadan dengan kata nama yang diikutinya. Dalam rajah, kata nama (biru) menjadi jamak dan kata kerja (merah) mengikutinya: ${M.SE.map(g => `${fr(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      ${table(M.SE_MORE)}
      <ul>
        <li><b>${fr("On")}</b> + orang ketiga tunggal: orang pada umumnya, seseorang, atau (dalam pertuturan) kita: ${fr("on dit que…")} (orang kata…), ${fr("on a découvert…")}.</li>
        <li><b>Pasif pronominal</b>: ${fr('se')} + kata kerja, untuk cara sesuatu lazimnya dilakukan: ${fr("ça ne se fait pas")} (itu tidak dilakukan), ${fr("ce mot s’écrit avec deux l")}.</li>
        <li><b>Pasif dengan être</b> + participle lampau, yang bersepadan: ${fr("Le radium a été découvert par Marie et Pierre Curie.")}</li>
      </ul>
      <p>Petua membaca: dalam artikel, ${fr("on a découvert")}, ${fr("on estime que")}, ${fr("il a été démontré que")} melaporkan apa yang ditemui atau dipercayai tanpa menyebut siapa. Soalan yang bertanya siapa yang melakukannya mungkin tiada jawapan dalam teks, dan pilihan yang betul menyatakannya.</p>`,
    cam: { target: [ST.se, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'sesentence', look: {}, scene: 'se',
    fig: "Kata kerja mengikut kata nama",
  },
  {
    kicker: '4.10 · integrating sources', title: "Menggunakan ketiga-tiga sumber", sub: "bukti, dipetik, untuk pendirian anda",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources can earn 1 point, only all three earn 2.</p>
      <p>A practice prompt, with the exam’s stable wording: ${fr(`${M.ESSAY.stem} ${M.ESSAY.prompt}`)}</p>
      <p>Source 1, an audio report (Senegalese voices; written for Atlas):</p>
      ${listen(SOURCE1, { lang: 'fr-SN', label: "Dengar Sumber 1", kind: 'report', plays: M.ESSAY.plays })}
      <p>Source 2 is the article on the market in Thiès, and Source 3 the survey chart (both six pages back). In the figure each is tied to a claim (red ties).</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${fr("La vendeuse affirme : « Le téléphone ne remplace pas la confiance, il l’accompagne » (Source 2).")}</li>
        <li><b>Paraphrase</b>: ${fr("Le reportage explique qu’une panne de réseau peut empêcher les commerçants de vendre (Source 1).")}</li>
        <li><b>Cite a number</b>: ${fr(`Selon l’enquête, ${pct(1)} % des clients paient encore en espèces (Source 3).`)}</li>
      </ul>
      <p>The CED allows citing by title, author or source number. Verbs that bring a source in: ${fr("selon, d’après, affirme, explique, souligne, montre")}. French quotation marks are ${fr('« … »')}, with spaces inside.</p>`,
    cam: { target: [ST.sources, 1.6, 0], az: 18, el: 22, dist: 34 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "Setiap sumber diikat kepada satu tuntutan",
  },
  {
    kicker: '4.11 · organization', title: "Menyusun esei", sub: "lima perenggan, satu pendirian",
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
    fig: "Esei, perenggan demi perenggan",
  },
  {
    kicker: '4.12 · cohesive devices', title: "Menghubungkan idea", sub: "peralihan yang memberitahu pembaca apa yang menyusul",
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas.</p>
      <p>The figure keeps one sentence, ${fr(M.LINK.a)}, and changes the connector (red) after it. Each connector tells the reader what the next sentence (blue) will do:</p>
      ${table(M.LINK.pairs.map(p => [`${M.LINK.a} ${p.c} ${p.b}`, p.en, p.does]))}
      <p>A set to have ready:</p>
      ${table(M.CONNECTORS)}
      <p>Three notes. ${fr("Bien que")} always takes the subjunctive: ${fr("bien que le réseau soit lent")}; ${fr("même si")} never does: ${fr("même si le réseau est lent")}. The relative pronoun ${fr('dont')} replaces ${fr('de')} + a noun and joins two sentences into one: ${fr("C’est une application dont tout le monde parle")}. And variety counts: the rubric’s top organization score ‘effectively uses a variety of cohesive devices’, so an essay that says ${fr('aussi')} five times reads as limited.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0.4], az: 0, el: 40, dist: 48 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: "Satu penghubung, empat arah",
  },
  {
    kicker: "Peperiksaan · Esei Hujah", title: "Bagaimana esei dimarkahkan", sub: "lima baris, sepuluh mata",
    body: `
      <p class="lede">Soalan 3 Bahagian I: ${M.ESSAY.minutes} minit, ${M.ESSAY.weight} daripada peperiksaan, dimarkahkan pada lima baris untuk ${M.ESSAY.points} mata.</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "apa yang diperlukan untuk skor tertinggi"])}
      <p>Rajah mengisi papan untuk satu esei contoh: ${M.SCORED.reduce((a, b) => a + b, 0)} daripada ${M.ESSAY.points}. Ia mengambil pendirian yang jelas, menggunakan ketiga-tiga sumber dan menerangkan tuntutannya, tetapi organisasi dan kawalan bahasanya meninggalkan beberapa mata.</p>
      <p>Bagaimana tugasan berjalan pada hari peperiksaan:</p>
      <ul>
        <li>Gesaan itu sentiasa dibuka dengan cara yang sama: ${fr(M.ESSAY.stem)} Sumber dilabelkan ${fr("Source 1 : audio")}, ${fr("Source 2 : article")} dan ${fr("Source 3 : infographie")}.</li>
        <li>Anda membaca gesaan dan dua sumber bercetak semasa kiraan detik ${M.ESSAY.countdown} minit sebelum audio dimainkan.</li>
        <li>Sumber audio dimainkan ${M.ESSAY.plays} kali. Buat nota kali pertama tentang perkara utama, kali kedua tentang butiran dan nombor.</li>
        <li>Nota CED untuk Baris A: pendirian yang bersyarat (‘Bergantung…’) masih memperoleh mata jika menjawab gesaan; esei dalam bahasa Inggeris tidak memperoleh apa-apa.</li>
        <li>Baris C memberi ganjaran kepada penerangan tentang bagaimana bukti menyokong tuntutan; esei yang hanya meringkaskan sumber kekal pada 1 mata.</li>
      </ul>`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "Rubrik, diisi baris demi baris",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  srcs: { text: "Tiga sumber sebuah Esei Hujahan: laporan audio yang didengar dua kali, sebuah artikel dan sebuah infografik. Baris B: dua sumber boleh memperoleh 1 mata, ketiga-tiganya memperoleh 2.", facts: s => [["diikat kepada tuntutan", `${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length} daripada 3`]] },
  position: { text: "Pendirian: satu jawapan yang jelas kepada gesaan, disokong oleh tuntutan (Baris A, 1 mata).", facts: () => [['here', M.POSITION]] },
  csentence: { text: "Satu ayat dengan satu perkataan asing. Perkataan di sekelilingnya ialah petunjuk: topik, tatabahasa, ukuran.", facts: () => [["dalam bahasa Inggeris", M.CONTEXT.en]] },
  unknown: { text: `Perkataan asing: la houle, ${M.CONTEXT.gloss}.`, facts: () => [["dibaca daripada", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.PARTS.map((p, i) => [`p${i}`, { text: `${p.word}: ${p.en}.`, facts: () => [['parts', p.bits.join(' + ')], ['', p.why]] }])),
  cog: { text: "Perkataan Perancis diikat kepada perkataan Inggeris yang serupa. Kognat sebenar (biru) bermaksud sama; faux amis (merah) tidak.", facts: () => M.COGNATES.map(c => [c.fr, c.means]) },
  article: { text: "Sebuah artikel yang ditulis untuk Atlas; penjual itu hipotesis. Ayat 2 ialah ayat yang diukur oleh carta.", facts: () => [["ayat berkaitan", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `Satu tinjauan (hipotesis): ${M.SURVEY.place}. Lebih daripada satu jawapan dibenarkan.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  link: { text: `Hubungannya: “plus de deux clients sur trois” dalam artikel ialah bar pertama carta, ${pct(M.CHART_KEY)}%.`, facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${pct(M.CHART_KEY)}%`]] },
  speakers: { text: "Seorang hos radio dan seorang jurutera, ditulis untuk Atlas, dengan suara Belgium.", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "Giliran temu bual itu, mengikut urutan: soalan biru, jawapan kertas.", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "Arahan sebagai perintah tu, mengikut urutan. Perintah nafi (merah) membalut bentuk yang sama dengan ne … jamais.", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  cmd: { text: "Imperatif: bentuk tu, nous dan vous kala kini tanpa kata ganti nama; kata kerja -er menggugurkan s bentuk tu.", facts: s => { const k = M.turn(s, 'commands', 4).k; return [[M.CMD_ROWS[k], M.CMDS[k].join(', ')]]; } },
  triggers: { text: "Pencetus: keperluan, syor dan hasrat meletakkan klausa seterusnya dalam subjunktif; pernyataan fakta tidak.", facts: s => { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return [[t.fr, t.subj ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "Klausa selepas pencetus. Kata kerjanya berubah mod; selebihnya kekal sama.", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.subj]] },
  forms: { text: "Éteindre dalam indikatif dan subjunktif kala kini. Batang subjunktif ialah batang bentuk ils (éteign-).", facts: s => { const k = M.turn(s, 'subj', 6).k; return [[M.PERSONS[k], `${M.IND[k]} · que … ${M.SUBJ[k]}`]]; } },
  sesentence: { text: "Pasif pronominal: kata kerja sepadan dengan kata nama sebelum se.", facts: s => { const p = M.seU(M.U(s, 'se')); return [['now', M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  paras: { text: "Sebuah esei sebagai lima perenggan: pengenalan dengan pendirian, tiga perenggan isi dengan sumber, kesimpulan.", facts: () => M.PARAS.map(p => [p.name, p.fr]) },
  connector: { text: "Satu penghubung memberitahu pembaca apa yang akan dilakukan oleh ayat seterusnya: menambah, membezakan, menyimpulkan, menggambarkan.", facts: s => { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return [[p.c, p.does]]; } },
  rubric: { text: `Rubrik Esei Hujahan: baris A hingga E, ${M.ESSAY.points} mata.`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
