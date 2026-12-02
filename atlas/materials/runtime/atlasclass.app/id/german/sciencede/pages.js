// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the article, the interview, the instructions, the essay)
// is written for Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/id/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const table = (rows, head) => `<table class="data">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' lang="de"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const survey = table(M.SURVEY.rows.map(([k, v]) => [k, `${v} %`]), [`<span lang="de">${M.SURVEY.title}</span>`, '%']);
// the essay's audio source (Quelle 1): written for Atlas, the electrician hypothetical
const QUELLE1 = [
  ['A', "Immer mehr Mieterinnen und Mieter fragen, ob sie ein kleines Solarmodul an den Balkon hängen dürfen."],
  ['B', "Technisch ist das einfach: Man steckt das Gerät in die Steckdose, und der Strom fließt direkt in die Wohnung. Aber es muss sicher befestigt sein, gerade bei Wind."],
  ['A', "Manche Vermieter sagen nein, weil sie Schäden an der Fassade fürchten."],
];

export const PAGES = [
  {
    kicker: "Bab 4", title: "Sains dan teknologi", sub: "kata dalam konteks, sumber yang saling terhubung, dan esai",
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in German-speaking communities, and it asks more of your German: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>The German-speaking countries have a long record here. The figure pins five places in turn: ${M.PLACES.map(p => `${p.name} di ${de(p.city)} (${p.year})`).join(', ')}.</p>
      <p>The unit’s essential questions: ${de("Welche Rolle spielen Erfindungen und Entdeckungen in Wissenschaft und Technologie?")} ${de("Wie fördert Technologie die weltweite Kommunikation?")} ${de("Welche Auswirkungen haben wissenschaftliche und technologische Entwicklungen auf die Gesellschaft?")}</p>
      <p>Its reading and listening skills are two:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues;</li>
        <li>Connect information within or across sources;</li>
      </ul>
      <p>and its writing skills build toward one exam task, the <b>Argumentative Essay</b>: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, ${M.ESSAY.points} points. You read two sources, hear a third (twice), and defend your own position using all three.</p>
      <p>On the way, three pieces of German grammar that technical texts lean on: the imperative, separable verbs, and the passive.</p>`,
    cam: { target: [ST.map, 0, 0], az: 0, el: 62, dist: 56 }, lit: 'pl2', look: {}, scene: 'map',
    fig: "Lima tempat sains",
  },
  {
    kicker: '4.1 · words in context', title: "Kata dari konteks", sub: "membaca kata yang tidak dikenal dari kata-kata di sekitarnya",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. On the exam, no one gives you a glossary.</p>
      <p>The figure’s sentence has one word you may not know (red): ${de(M.CONTEXT.words.join(' '))}</p>
      <p>Its neighbors light up one by one (blue): ${M.CONTEXT.cues.map(k => de(M.CONTEXT.words[k])).join(', ')}. Farmers, moisture, soil: whatever farmers do less often because a sensor measures the soil’s moisture, it must be to ${M.CONTEXT.gloss}.</p>
      <p>Cues to use, in order:</p>
      <ul>
        <li><b>The topic</b>: what is the sentence about? A farm, a phone, a hospital narrows the field.</li>
        <li><b>The grammar</b>: ${de('bewässern')} stands second, after a plural subject, and ends in <i>-n</i>: a verb in the present, something farmers do.</li>
        <li><b>The word inside the word</b>: ${de('be-')} + ${de("Wasser")} + <i>-n</i>. Inside ${de('bewässern')} is ${de("Wasser")}, water. German builds long words from short ones you already know (next page).</li>
        <li><b>Cause and contrast words</b>: ${de('weil')}, ${de('aber')}, ${de('sondern')}, ${de("das heißt")} (that is) often explain the word for you.</li>
      </ul>
      <p>Word-in-context questions look like ${de("Was bedeutet das Wort „bewässern“ in diesem Zusammenhang?")} The right choice fits <i>this</i> sentence; a real meaning of the word in another context is the usual trap.</p>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 40, dist: 84 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "Kata-kata di sekitarnya memberi tahu maknanya",
  },
  {
    kicker: '4.2 · compound nouns', title: "Nomina majemuk", sub: "kata panjang yang dibangun dari kata pendek",
    body: `
      <p class="lede">Bahasa Jerman menulis gagasan baru sebagai satu kata: ${de("der Handschuh")}, sepatu tangan, adalah sarung tangan. Bongkar sebuah kata majemuk dan kamu dapat membacanya.</p>
      <p>Di gambar dua nomina menutup menjadi satu, dan sebuah artikel menyertainya. Selalu artikel nomina <b>terakhir</b> (merah); nomina pertama (biru) hanya mempersempitnya:</p>
      ${table(M.COMPOUNDS.map(c => [`${c.parts.map(p => p.join(' ')).join(' + ')}`, `${c.art} ${c.word}`, c.en]))}
      <ul>
        <li>Nomina terakhir adalah bendanya; yang sebelumnya menyebut jenisnya. ${de("Ein Kraftwerk")} adalah sejenis ${de("Werk")}, bukan sejenis ${de("Kraft")}.</li>
        <li>Kadang sebuah huruf penghubung menyatukan mereka: ${de("Sonne")} + <i>n</i> + ${de("Energie")}, ${de("Forschung")} + <i>s</i> + ${de("Labor")}.</li>
        <li>Hanya huruf pertama dari seluruh kata yang kapital: ${de("der Datenschutz")}, bukan <i>DatenSchutz</i>.</li>
      </ul>
      <p>Kata majemuk yang akan kamu temui dalam bacaan unit ini:</p>
      ${table(M.LONG)}
      <p>Saat membaca yang panjang, mulailah dari akhir: ${de("das Handyladegerät")} adalah sebuah ${de("Gerät")} (perangkat) yang ${de('lädt')} (mengisi daya) sebuah ${de("Handy")}.</p>`,
    cam: { target: [ST.compound, 0.5, 0.4], az: 0, el: 48, dist: 34 }, lit: 'c0', look: {}, scene: 'compound',
    fig: "Nomina terakhir yang menentukan",
  },
  {
    kicker: '4.3 · cognates', title: "Kata serumpun dan teman palsu", sub: "kapan kata Inggris yang mirip membantu, dan kapan menipu",
    body: `
      <p class="lede">Bahasa Jerman dan Inggris adalah bahasa bersaudara, dan sains menambahkan kata Latin dan Yunani ke keduanya. Kebanyakan kata mirip itu membantu; segelintir yang terkenal menyesatkan.</p>
      <p>Di gambar setiap kata Jerman dihubungkan ke kata mirip dalam bahasa Inggris. Kata serumpun sejati berubah biru; teman palsu berubah merah, dengan arti sebenarnya:</p>
      ${table(M.COGNATES.map(c => [c.de, c.looks, c.means]), ["Jerman", "tampak seperti", 'means'])}
      <p>Kata serumpun sejati yang membuat bahasa Jerman teknis mudah: ${M.TRUE.map(de).join(', ')}. Teman palsu yang harus dihafal:</p>
      ${table(M.FALSE)}
      <p>Pada ujian, pengecoh sering berupa teman palsu: pilihan yang membaca ${de("Er bekommt eine Nachricht")} sebagai “he becomes a message” alih-alih “he gets a message”. Ketika kata yang mirip membuat sebuah kalimat terasa aneh, uji makna yang lain.</p>`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "Kata mirip yang benar dan yang palsu",
  },
  {
    kicker: '4.4 · article and chart', title: "Menghubungkan artikel dan bagan", sub: "fakta yang sama dalam kata dan dalam angka",
    body: `
      <p class="lede">Connect information within or across sources. The Article and Chart task gives you both and asks what they say together.</p>
      <p>The article (written for Atlas; the cooperative is hypothetical) is about plug-in solar panels on balconies, which Germans call a ${de("Balkonkraftwerk")}, a balcony power station:</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>And the chart (${M.SURVEY.place}):</p>
      ${survey}
      <p>In the figure a red tie joins sentence ${M.ARTICLE.link + 1} to the bar it describes: ${de("vier von fünf Haushalten")} is the chart’s ${M.SURVEY.rows[M.CHART_KEY][1]} %. Questions on the pair work the same way:</p>
      <ul>
        <li>${de("Laut der Grafik …")} reads one number; ${de("Laut dem Artikel und der Grafik …")} needs both.</li>
        <li>The article rounds (${de("vier von fünf")}, ${de("mehr als die Hälfte")}, ${de("jeder Dritte")}); the chart is exact. Match the claim to the bar.</li>
        <li>German writes a decimal comma and a space before the percent sign: ${de('81,5 %')}.</li>
      </ul>`,
    cam: { target: [ST.chart - 1.5, 2.2, 0], az: -8, el: 16, dist: 60 }, lit: 'link', look: {}, scene: 'chart',
    fig: "Sebuah kalimat terikat ke batangnya",
  },
  {
    kicker: '4.5 · the interview', title: "Menyimak wawancara", sub: "pertanyaan dan jawaban yang saling terhubung",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Swiss voices (the researcher is hypothetical):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "Simak wawancaranya", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The old method (${de("mit Messstangen über das Eis")}, on foot with measuring poles) was dangerous and slow: that is the problem.</li>
        <li>The drone answers it: an hour over the whole glacier, thousands of photos, a 3D model.</li>
        <li>The last answer qualifies the first: the drone does not replace work on the ice, because the data still has to be checked ${de("vor Ort")} (on site).</li>
      </ul>
      <p>Swiss Standard German is the German you read and hear in Switzerland’s news. It writes <i>ss</i> where Germany and Austria write <i>ß</i> (${de("Strasse")} for ${de("Straße")}, ${de('heissen')} for ${de('heißen')}) and has its own words: ${de("das Velo")} (bicycle), ${de('parkieren')} (to park). Everyday speech there is Swiss German dialect, which the exam does not use.</p>
      <p>Questions to expect: ${de("Warum benutzt die Forscherin Drohnen?")} (cause), ${de("Was kann die Drohne nicht ersetzen?")} (connection), and one that goes beyond: ${de("Welche Frage wäre passend, um das Interview fortzusetzen?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "Pertanyaan, jawaban, pertanyaan, jawaban",
  },
  {
    kicker: '4.6 · instructional guidance', title: "Instruksi dan saran", sub: "menyimak langkah-langkah, memberikannya",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas, in an Austrian voice (a bank’s app, hypothetical):</p>
      ${listen(M.STEPS.map(s => ['A', s.de]), { lang: M.STEPS_LANG, label: "Simak instruksinya", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one that says what <i>not</i> to do is red:</p>
      ${passage(M.STEPS.map(s => s.de))}
      <p>Two things to notice. Every step is a ${de("Sie")} command (the next page), and most end on a small word: ${de('herunter')}, ${de('ein')}, ${de('weiter')}, ${de('ab')}. Those are the prefixes of separable verbs, split off to the end (two pages on). Listen to the end of the sentence before you decide what it says: ${de("Schalten Sie … ein")} and ${de("Schalten Sie … aus")} are opposites.</p>
      <p>Questions ask ${de("Was soll man zuerst tun?")} or ${de("Was soll man auf keinen Fall tun?")} Listen for sequence words: ${de('zuerst')}, ${de('dann')}, ${de('danach')}, ${de("zum Schluss")}, ${de('vorher')}.</p>
      <p>To give advice yourself, soften the command: ${de("Ich empfehle Ihnen, …")}, ${de("Sie sollten …")}, ${de("Es ist besser, wenn …")}, ${de("An Ihrer Stelle würde ich …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "Lima langkah, berurutan",
  },
  {
    kicker: '4.7 · the imperative', title: "Imperatif", sub: "Sie, du, dan ihr",
    body: `
      <p class="lede">German has three ways to tell someone to do something, one for each word for <i>you</i>. The board lights them a row at a time.</p>
      ${table(M.IMP_VERBS.map((v, c) => [v, ...M.IMPS.map(r => r[c])]), ['', ...M.IMP_ROWS])}
      ${table(M.IMP_HOW.map(([w, how, eg]) => [w, how, de(eg)]), ['to', 'how', "contohnya"])}
      <ul>
        <li><b>Sie</b> keeps the pronoun, after the verb: ${de("Machen Sie!")} Without it, it reads as an infinitive.</li>
        <li><b>du</b> drops the pronoun and the <i>-st</i>: ${de("du nimmst")} → ${de('Nimm!')}. Verbs whose stem ends in <i>-d</i>, <i>-t</i> or a hard cluster keep an <i>-e</i>: ${de('Warte!')}, ${de('Öffne!')}</li>
        <li><b>sein</b> is irregular in all three: ${de("Seien Sie, sei, seid")}.</li>
        <li>Written instructions for everyone often use the infinitive at the end: ${de("Bitte nicht berühren.")} (Please do not touch.)</li>
      </ul>
      <p>Choose the form for your audience: a friend gets ${de('du')}, a group of friends ${de('ihr')}, a teacher, an official or the reader of a formal text ${de("Sie")}. ${de("Bitte")} softens any of them.</p>`,
    cam: { target: [ST.imper, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'imp', look: {}, scene: 'imper',
    fig: "Tiga baris perintah",
  },
  {
    kicker: '4.8 · separable verbs', title: "Kata kerja terpisah", sub: "awalan pergi ke akhir",
    body: `
      <p class="lede">Banyak kata kerja teknis terdiri dari dua bagian: ${de('einschalten')} (menyalakan), ${de('aufladen')} (mengisi daya), ${de('herunterladen')} (mengunduh). Dalam klausa utama kata kerja berdiri di posisi kedua dan awalannya pergi ke posisi paling akhir.</p>
      <p>Di gambar infinitif (awalan merah, menyatu dengan kata kerja biru) terlepas: kata kerja mengambil tempatnya dalam kalimat dan awalan meluncur ke akhir.</p>
      ${table(M.SPLIT.map(v => [v.infinitive, v.sentence, v.en]))}
      <p>Awalan terpisah yang umum, masing-masing juga kata tersendiri:</p>
      ${table(M.SEP)}
      <ul>
        <li><b>Tekanannya</b> memberitahumu: awalan terpisah diberi tekanan (${de('EINschalten')}); yang tidak terpisah, ${M.INSEP.map(de).join(', ')}, tidak pernah dan tidak pernah terlepas (${de("Ich verstehe das Gerät")}).</li>
        <li><b>Dalam klausa subordinatif</b> kata kerja pergi ke akhir dan awalan bergabung kembali dengannya: ${de("…, weil ich das Handy jeden Abend auflade.")}</li>
        <li><b>Partisipnya</b> menyisipkan <i>ge</i> di antara keduanya: ${de('eingeschaltet')}, ${de('aufgeladen')}, ${de('heruntergeladen')}.</li>
      </ul>
      <p>Saat menyimak, tunggu sampai akhir klausa: awalan dapat mengubah makna sepenuhnya (${de("Er ruft an")}, ia menelepon; ${de("Er ruft aus")}, ia berseru).</p>`,
    cam: { target: [ST.split, 0.6, 0], az: 0, el: 46, dist: 36 }, lit: 'sp0', look: {}, scene: 'split',
    fig: "Awalan pindah ke akhir",
  },
  {
    kicker: '4.9 · the passive', title: "Pasif", sub: "werden dan sebuah partisip, mengapit bagian tengah kalimat",
    body: `
      <p class="lede">Bahasa Jerman ilmiah dan teknis sering menghilangkan siapa yang melakukan tindakan. Pasif adalah caranya: bentuk ${de('werden')} ditambah partisip lampau.</p>
      <p>Di gambar kalimat itu berbalik. ${de("Das Handy")} (biru) pindah ke depan; ${de('wird')} mengambil posisi kedua; partisip ${de('recycelt')} pergi ke akhir. Kedua bagian kata kerja (merah) menutup mengapit semua yang lain seperti kurung, yaitu ${de("Satzklammer")}:</p>
      ${table([[`${M.PASSIVE.active.words.join(' ')}.`, M.PASSIVE.active.en], [`${M.PASSIVE.passive.order.map(k => M.PASSIVE.passive.words[k]).join(' ')}.`, M.PASSIVE.passive.en]])}
      ${table(M.PASS_MORE)}
      <ul>
        <li><b>Kala</b> dibawa oleh ${de('werden')}: ${de('wird')} (presens), ${de('wurde')} (lampau sederhana), ${de("ist … worden")} (perfektum; dalam pasif partisip werden adalah ${de('worden')}, bukan ${de('geworden')}).</li>
        <li><b>Pelakunya</b>, jika disebut, datang dengan ${de('von')}: ${de("Das Gerät wurde von einer Firma in Graz entwickelt.")}</li>
        <li><b>Bukan futur.</b> ${de("Das Handy wird recycelt")} adalah pasif (didaur ulang); ${de("Das Handy wird alt")} memakai werden sendirian (menjadi tua); ${de("Ich werde das Handy recyceln")} adalah futur (infinitif di akhir).</li>
      </ul>
      <p>Tips membaca: ${de("es wurde entdeckt")}, ${de("es wird erwartet")}, ${de("man sagt")} melaporkan apa yang ditemukan atau diharapkan tanpa menyebut siapa. Soal yang menanyakan siapa pelakunya mungkin tidak punya jawaban dalam teks, dan pilihan yang benar mengatakan demikian.</p>`,
    cam: { target: [ST.passive, 0.8, 0.4], az: 0, el: 40, dist: 30 }, lit: 'bracket', look: {}, scene: 'passive',
    fig: "Kurung kata kerja",
  },
  {
    kicker: '4.10 · integrating sources', title: "Memakai ketiga sumber", sub: "bukti, dikutip, untuk posisimu",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources earn 1 point, all three earn 2.</p>
      <p>A practice prompt, in the CED’s own wording: ${de(`Sie schreiben einen Aufsatz für einen Hochschulkurs über die Frage: ${M.ESSAY.prompt}`)}</p>
      <p>Its three sources: ${M.SOURCES.map(s => `${de(s.name)}, sebuah ${de(s.de)}`).join('; ')}. The Hörtext (written for Atlas; an electrician and a reporter, hypothetical):</p>
      ${listen(QUELLE1, { lang: M.LANG, label: "Dengarkan Quelle 1", kind: 'report', plays: M.ESSAY.plays })}
      <p>Quelle 2 is the Leipzig article and Quelle 3 the chart (five pages back). In the figure each source (blue) is tied to a claim, and the claims hold up the position (red): ${de(M.POSITION)}</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${de("Die Vorsitzende sagt: „Wir wollen niemanden zwingen, sondern zeigen, dass es funktioniert“ (Quelle 2).")}</li>
        <li><b>Paraphrase</b>: ${de("Ein Elektriker erklärt, dass das Modul sicher befestigt sein muss (Quelle 1).")}</li>
        <li><b>Cite a number</b>: ${de(`Laut der Infografik wollen ${M.SURVEY.rows[1][1]} % der Haushalte die Umwelt schützen (Quelle 3).`)}</li>
      </ul>
      <p>The CED accepts any clear way to name a source: title, author, source number, or a mix. Verbs that bring one in: ${de("laut, nach, … sagt, erklärt, betont, zeigt, behauptet")}. ${de("Laut")} and ${de('nach')} take the dative: ${de("laut dem Artikel")}, ${de("nach der Grafik")}.</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: "Setiap sumber diikat ke sebuah klaim",
  },
  {
    kicker: '4.11 · organization', title: "Mengorganisasi esai", sub: "lima paragraf, satu posisi",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Row D gives 2 points to an essay that is easy to follow throughout, with an introduction and a conclusion.</p>
      <p>The figure deals the essay out a paragraph at a time:</p>
      ${table(M.PARAS.map(p => [`${p.name}: ${p.de}`, p.role]))}
      <p>A model introduction and first body paragraph for the practice prompt (written for Atlas):</p>
      <blockquote lang="de">Immer mehr Menschen wollen ihren Strom selbst erzeugen, auch wenn sie zur Miete wohnen. Ich bin der Meinung, dass Mieterinnen und Mieter ein Balkonkraftwerk installieren dürfen sollten, aber nur mit klaren Regeln für die Sicherheit.</blockquote>
      <blockquote lang="de">Erstens senken die Module die Stromkosten. Laut der Infografik (Quelle 3) nennen ${M.SURVEY.rows[0][1]} % der Haushalte das Stromsparen als Grund. Im Artikel (Quelle 2) liest man außerdem, dass ein Modul genug Strom für den Kühlschrank und das WLAN liefert. Deshalb ist ein Balkonkraftwerk gerade für Mieter mit wenig Geld sinnvoll.</blockquote>
      <p>Notice the position at the end of the introduction (Row A), two sources in one paragraph (Row B), and a claim explained, not only reported (Row C: ${de('deshalb')} draws the conclusion from the evidence).</p>
      <p>Build the paragraphs around your claims, not around the sources. The CED’s scoring notes put an essay organized as ‘source-by-source summaries rather than claims’ at 1 point in Row D, not 2.</p>
      <p>Plan before you write: of the ${M.ESSAY.minutes} minutes, spend the first few listing each source’s main point and which side it supports.</p>`,
    cam: { target: [ST.essay, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "Esai, paragraf demi paragraf",
  },
  {
    kicker: '4.12 · cohesive devices', title: "Penghubung dan urutan kata", sub: "sebagian menjaga kata kerja di posisi kedua, sebagian mengirimnya ke akhir",
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas. In German, the connector you choose also decides where the verb goes.</p>
      <p>The figure keeps one idea after ${de(M.LINK.first)} and changes the connector (red). Watch the verb (red, labelled):</p>
      ${table(M.LINK.turns.map(t => [t.text, t.what]))}
      <ul>
        <li><b>Adverbs</b> such as ${de('deshalb')}, ${de('trotzdem')}, ${de('außerdem')} take first place, so the verb stays second and the subject moves behind it: ${de("Deshalb lernen die Schüler weniger")}, never <i>Deshalb die Schüler lernen</i>.</li>
        <li><b>Subordinating conjunctions</b> such as ${de('weil')}, ${de('dass')}, ${de('obwohl')}, ${de('wenn')} send the verb to the end, after a comma.</li>
        <li><b>Coordinating conjunctions</b> ${de("und, aber, oder, denn, sondern")} change nothing: ${de("…, denn die Schüler lernen weniger.")}</li>
      </ul>
      ${table(M.CONNECTORS)}
      <p>Variety counts: the rubric’s top organization score names cohesive devices used effectively, and an essay that says ${de('und')} and ${de('auch')} throughout reads as limited. Mixing ${de('weil')} and ${de('deshalb')} also shows Row E that you control German word order.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0], az: 0, el: 44, dist: 30 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: "Penghubung menggeser kata kerja",
  },
  {
    kicker: "Ujian · Esai Argumentatif", title: "Cara esai dinilai", sub: "lima baris, sepuluh poin",
    body: `
      <p class="lede">Soal 3 Bagian I: ${M.ESSAY.minutes} menit, ${M.ESSAY.weight} dari ujian, dinilai pada lima baris untuk ${M.ESSAY.points} poin.</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "yang dibutuhkan untuk skor tertinggi"])}
      <p>Gambar mengisi papan untuk satu esai contoh: ${M.SCORED.reduce((a, b) => a + b, 0)} dari ${M.ESSAY.points}. Esai itu mengambil posisi yang jelas, memakai ketiga sumber, dan tersusun baik, tetapi sebagian besar hanya meringkas sumber tanpa menjelaskan bagaimana sumber-sumber itu mendukung posisinya (Baris C), dan kendali bahasanya menyisakan satu poin.</p>
      <p>Bagaimana tugas ini berjalan pada hari ujian:</p>
      <ul>
        <li>Hitung mundur ${M.ESSAY.countdown} menit berjalan sebelum audio diputar: baca petunjuk, soal, dan kedua sumber cetak selama itu.</li>
        <li>Sumber audio diputar ${M.ESSAY.plays} kali. Catat pada kali pertama gagasan utamanya, pada kali kedua detail dan angkanya.</li>
        <li>Catatan CED untuk Baris A: posisi yang diberi kualifikasi (‘it depends …’) tetap memperoleh poin jika menjawab soal; esai dalam bahasa Inggris tidak memperoleh apa pun.</li>
        <li>Baris E tidak menghargai penyalinan: bahasa yang diambil langsung dari sumber tanpa parafrasa merugikanmu. Tuangkan fakta-fakta sumber dengan bahasa Jermanmu sendiri.</li>
      </ul>`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "Rubrik, diisi baris demi baris",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Eropa Tengah dalam relief kertas. Bahasa Jerman adalah bahasa resmi di Jerman, Austria, Swiss, Liechtenstein, dan Luksemburg.", facts: () => [["tempat yang ditandai", `${M.PLACES.length}`]] },
  dach: { text: "Jerman, Austria, dan Swiss, tempat sebagian besar penutur bahasa Jerman tinggal. Swiss punya empat bahasa nasional; bahasa Jerman paling banyak dituturkan.", facts: () => [['countries', "Deutschland, Österreich, die Schweiz"]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`pl${i}`, { text: `${p.name}, ${p.city}: ${p.what}.`, facts: () => [['since', `${p.year}`]] }])),
  csentence: { text: "Sebuah kalimat dengan satu kata yang belum dikenal. Tetangganya adalah petunjuk: topik, tata bahasa, kata sebab.", facts: () => [["dalam bahasa Inggris", M.CONTEXT.en]] },
  unknown: { text: "Kata yang belum dikenal: bewässern, be- + Wasser: mengairi atau menyiram.", facts: () => [["dibaca dari", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.COMPOUNDS.map((c, i) => [`c${i}`, { text: `${c.art} ${c.word}: ${c.en}. Nomina terakhir menentukan artikel.`, facts: () => [['parts', c.parts.map(p => p.join(' ')).join(' + ')]] }])),
  cog: { text: "Kata-kata Jerman dihubungkan ke kata mirip dalam bahasa Inggris. Kata serumpun sejati (biru) bermakna sama; teman palsu (merah) tidak.", facts: () => M.COGNATES.map(c => [c.de, c.means]) },
  article: { text: "Sebuah artikel yang ditulis untuk Atlas; koperasinya rekaan. Kalimat 2 adalah yang diukur oleh grafik.", facts: () => [["kalimat yang terhubung", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `Sebuah survei (fiktif): ${M.SURVEY.place}. Lebih dari satu jawaban diperbolehkan.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v} %`]) },
  link: { text: "Hubungannya: “vier von fünf” dalam artikel adalah batang pertama pada grafik.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]} %`]] },
  speakers: { text: "Seorang pewawancara radio dan seorang peneliti gletser, ditulis untuk Atlas, dengan suara-suara Swiss.", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "Giliran bicara dalam wawancara, berurutan: pertanyaan biru, jawaban kertas.", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "Petunjuk sebagai perintah Sie, berurutan. Langkah merah menyebut apa yang tidak boleh dilakukan.", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  imp: { text: "Imperatif: Sie mempertahankan kata gantinya setelah kata kerja; du membuangnya dan -st; ihr membuang kata gantinya.", facts: s => { const k = M.turn(s, 'imper', 3).k; return [[M.IMP_ROWS[k], M.IMPS[k].join(' ')]]; } },
  ...Object.fromEntries(M.SPLIT.map((v, i) => [`sp${i}`, { text: `${v.infinitive}: dalam klausa utama awalan pergi ke akhir.`, facts: () => [['sentence', v.sentence]] }])),
  psentence: { text: "Aktif ke pasif: objek menjadi subjek, werden di posisi kedua, partisip pergi ke akhir.", facts: s => { const p = M.passiveU(M.U(s, 'passive')); return [['now', p.s > 0.5 ? "Das Handy wird im Werk recycelt." : "Das Werk recycelt das Handy."]]; } },
  bracket: { text: "Kurung kata kerja (Satzklammer): kata kerja terkonjugasi di posisi kedua, partisip di akhir, semua yang lain di antara keduanya.", facts: () => [['here', "wird … recycelt"]] },
  srcs: { text: "Tiga sumber Esai Argumentatif: sebuah Hörtext yang didengar dua kali, sebuah Artikel, dan sebuah Infografik. Baris B: dua sumber memperoleh 1 poin, ketiganya memperoleh 2.", facts: s => [["terikat ke sebuah klaim", `${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length} dari 3`]] },
  position: { text: "Posisi: satu jawaban yang jelas untuk prompt, ditopang oleh klaim (Row A, 1 poin).", facts: () => [['here', M.POSITION]] },
  paras: { text: "Sebuah esai sebagai lima paragraf: pendahuluan dengan posisi, tiga paragraf isi dengan sumber, kesimpulan.", facts: () => M.PARAS.map(p => [p.name, p.de]) },
  connector: { text: "Penghubung menentukan urutan kata: deshalb mempertahankan kata kerja di posisi kedua (subjek pindah ke belakangnya); weil mengirimnya ke akhir.", facts: s => { const t = M.LINK.turns[M.turn(s, 'cohesion', M.LINK.turns.length).k]; return [['now', t.text]]; } },
  first: { text: "Kalimat sebelum penghubung.", facts: () => [['', M.LINK.first]] },
  rubric: { text: `Rubrik Argumentative Essay: baris A sampai E, ${M.ESSAY.points} poin.`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
