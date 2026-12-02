// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the article, the interview, the instructions, the essay)
// is written for Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ms/js/speech.js';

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
    kicker: "Bab 4", title: "Sains dan teknologi", sub: "perkataan dalam konteks, sumber yang saling berkaitan, dan esei",
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in German-speaking communities, and it asks more of your German: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>The German-speaking countries have a long record here. The figure pins five places in turn: ${M.PLACES.map(p => `${p.name} in ${de(p.city)} (${p.year})`).join(', ')}.</p>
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
    kicker: '4.1 · words in context', title: "Perkataan daripada konteks", sub: "membaca perkataan asing daripada perkataan di sekelilingnya",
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
    fig: "Perkataan di sekelilingnya memberitahu anda perkataan itu",
  },
  {
    kicker: '4.2 · compound nouns', title: "Kata nama majmuk", sub: "perkataan panjang dibina daripada yang pendek",
    body: `
      <p class="lede">Bahasa Jerman menulis satu idea baharu sebagai satu perkataan: ${de("der Handschuh")}, kasut tangan, ialah sarung tangan. Pisahkan satu perkataan majmuk dan anda boleh membacanya.</p>
      <p>Dalam rajah dua kata nama menutup menjadi satu, dan satu artikel datang bersamanya. Ia sentiasa artikel kata nama <b>terakhir</b> (merah); kata nama pertama (biru) hanya mengecilkan maksudnya:</p>
      ${table(M.COMPOUNDS.map(c => [`${c.parts.map(p => p.join(' ')).join(' + ')}`, `${c.art} ${c.word}`, c.en]))}
      <ul>
        <li>Kata nama terakhir ialah bendanya; yang sebelumnya menyatakan jenisnya. ${de("Ein Kraftwerk")} ialah sejenis ${de("Werk")}, bukan sejenis ${de("Kraft")}.</li>
        <li>Kadangkala huruf penghubung menyambungnya: ${de("Sonne")} + <i>n</i> + ${de("Energie")}, ${de("Forschung")} + <i>s</i> + ${de("Labor")}.</li>
        <li>Hanya huruf pertama keseluruhan perkataan yang huruf besar: ${de("der Datenschutz")}, bukan <i>DatenSchutz</i>.</li>
      </ul>
      <p>Perkataan majmuk yang akan anda temui dalam bahan bacaan unit ini:</p>
      ${table(M.LONG)}
      <p>Membaca yang panjang, mulakan dari hujung: ${de("das Handyladegerät")} ialah ${de("Gerät")} (peranti) yang ${de('lädt')} (mengecas) sebuah ${de("Handy")}.</p>
    `,
    cam: { target: [ST.compound, 0.5, 0.4], az: 0, el: 48, dist: 34 }, lit: 'c0', look: {}, scene: 'compound',
    fig: "Kata nama terakhir menentukan",
  },
  {
    kicker: '4.3 · cognates', title: "Kata serumpun dan kawan palsu", sub: "bila perkataan Inggeris yang serupa membantu, dan bila ia menipu",
    body: `
      <p class="lede">Bahasa Jerman dan Inggeris ialah bahasa bersaudara, dan sains menambah perkataan Latin dan Yunani kepada kedua-duanya. Kebanyakan yang serupa membantu; segelintir yang terkenal mengelirukan.</p>
      <p>Dalam rajah setiap perkataan Jerman diikat kepada perkataan Inggeris yang serupa. Kata serumpun sebenar menjadi biru; kawan palsu menjadi merah, dengan makna sebenarnya:</p>
      ${table(M.COGNATES.map(c => [c.de, c.looks, c.means]), ["Jerman", "kelihatan seperti", 'means'])}
      <p>Kata serumpun sebenar yang menjadikan bahasa Jerman teknikal mudah: ${M.TRUE.map(de).join(', ')}. Kawan palsu untuk dihafal:</p>
      ${table(M.FALSE)}
      <p>Dalam peperiksaan pengganggu sering ialah kawan palsu: pilihan yang membaca ${de("Er bekommt eine Nachricht")} sebagai “dia menjadi mesej” dan bukan “dia mendapat mesej”. Apabila perkataan yang serupa menjadikan ayat pelik, uji makna yang lain.</p>
    `,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "Perkataan serupa yang benar dan palsu",
  },
  {
    kicker: '4.4 · article and chart', title: "Menghubungkan artikel dengan carta", sub: "fakta yang sama dalam perkataan dan dalam nombor",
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
    fig: "Satu ayat diikat kepada barnya",
  },
  {
    kicker: '4.5 · the interview', title: "Mendengar temu bual", sub: "soalan dan jawapan, saling berkaitan",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Swiss voices (the researcher is hypothetical):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "Dengar temu bual itu", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The old method (${de("mit Messstangen über das Eis")}, on foot with measuring poles) was dangerous and slow: that is the problem.</li>
        <li>The drone answers it: an hour over the whole glacier, thousands of photos, a 3D model.</li>
        <li>The last answer qualifies the first: the drone does not replace work on the ice, because the data still has to be checked ${de("vor Ort")} (on site).</li>
      </ul>
      <p>Swiss Standard German is the German you read and hear in Switzerland’s news. It writes <i>ss</i> where Germany and Austria write <i>ß</i> (${de("Strasse")} for ${de("Straße")}, ${de('heissen')} for ${de('heißen')}) and has its own words: ${de("das Velo")} (bicycle), ${de('parkieren')} (to park). Everyday speech there is Swiss German dialect, which the exam does not use.</p>
      <p>Questions to expect: ${de("Warum benutzt die Forscherin Drohnen?")} (cause), ${de("Was kann die Drohne nicht ersetzen?")} (connection), and one that goes beyond: ${de("Welche Frage wäre passend, um das Interview fortzusetzen?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "Soalan, jawapan, soalan, jawapan",
  },
  {
    kicker: '4.6 · instructional guidance', title: "Arahan dan nasihat", sub: "mendengar langkah, memberikannya",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas, in an Austrian voice (a bank’s app, hypothetical):</p>
      ${listen(M.STEPS.map(s => ['A', s.de]), { lang: M.STEPS_LANG, label: "Dengar arahan itu", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one that says what <i>not</i> to do is red:</p>
      ${passage(M.STEPS.map(s => s.de))}
      <p>Two things to notice. Every step is a ${de("Sie")} command (the next page), and most end on a small word: ${de('herunter')}, ${de('ein')}, ${de('weiter')}, ${de('ab')}. Those are the prefixes of separable verbs, split off to the end (two pages on). Listen to the end of the sentence before you decide what it says: ${de("Schalten Sie … ein")} and ${de("Schalten Sie … aus")} are opposites.</p>
      <p>Questions ask ${de("Was soll man zuerst tun?")} or ${de("Was soll man auf keinen Fall tun?")} Listen for sequence words: ${de('zuerst')}, ${de('dann')}, ${de('danach')}, ${de("zum Schluss")}, ${de('vorher')}.</p>
      <p>To give advice yourself, soften the command: ${de("Ich empfehle Ihnen, …")}, ${de("Sie sollten …")}, ${de("Es ist besser, wenn …")}, ${de("An Ihrer Stelle würde ich …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "Lima langkah, mengikut urutan",
  },
  {
    kicker: '4.7 · the imperative', title: "Imperatif", sub: "Sie, du dan ihr",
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
    kicker: '4.8 · separable verbs', title: "Kata kerja boleh pisah", sub: "awalan pergi ke hujung",
    body: `
      <p class="lede">Banyak kata kerja teknikal terdiri daripada dua bahagian: ${de('einschalten')} (menghidupkan), ${de('aufladen')} (mengecas), ${de('herunterladen')} (memuat turun). Dalam klausa utama kata kerja berada di tempat kedua dan awalannya pergi ke hujung sekali.</p>
      <p>Dalam rajah infinitif (awalan merah, bercantum dengan kata kerja biru) terpisah: kata kerja mengambil tempatnya dalam ayat dan awalan menggelongsor ke hujung.</p>
      ${table(M.SPLIT.map(v => [v.infinitive, v.sentence, v.en]))}
      <p>Awalan boleh pisah yang biasa, masing-masing juga perkataan tersendiri:</p>
      ${table(M.SEP)}
      <ul>
        <li><b>Tekanan</b> memberitahu anda: awalan boleh pisah bertekanan (${de('EINschalten')}); yang tidak boleh pisah, ${M.INSEP.map(de).join(', ')}, tidak pernah bertekanan dan tidak pernah berpisah (${de("Ich verstehe das Gerät")}).</li>
        <li><b>Dalam klausa subordinat</b> kata kerja pergi ke hujung dan awalan bergabung semula dengannya: ${de("…, weil ich das Handy jeden Abend auflade.")}</li>
        <li><b>Participle</b> meletakkan <i>ge</i> di antara keduanya: ${de('eingeschaltet')}, ${de('aufgeladen')}, ${de('heruntergeladen')}.</li>
      </ul>
      <p>Semasa mendengar, tunggu hujung klausa: awalan boleh mengubah makna sepenuhnya (${de("Er ruft an")}, dia menelefon; ${de("Er ruft aus")}, dia memanggil).</p>
    `,
    cam: { target: [ST.split, 0.6, 0], az: 0, el: 46, dist: 36 }, lit: 'sp0', look: {}, scene: 'split',
    fig: "Awalan berpindah ke hujung",
  },
  {
    kicker: '4.9 · the passive', title: "Pasif", sub: "werden dan participle, mengelilingi bahagian tengah ayat",
    body: `
      <p class="lede">Bahasa Jerman saintifik dan teknikal sering tidak menyebut siapa yang melakukan tindakan. Pasif ialah caranya: satu bentuk ${de('werden')} ditambah participle lepas.</p>
      <p>Dalam rajah ayat itu berpusing. ${de("Das Handy")} (biru) berpindah ke depan; ${de('wird')} mengambil tempat kedua; participle ${de('recycelt')} pergi ke hujung. Dua bahagian kata kerja (merah) menutup mengelilingi yang lain seperti kurungan, iaitu ${de("Satzklammer")}:</p>
      ${table([[`${M.PASSIVE.active.words.join(' ')}.`, M.PASSIVE.active.en], [`${M.PASSIVE.passive.order.map(k => M.PASSIVE.passive.words[k]).join(' ')}.`, M.PASSIVE.passive.en]])}
      ${table(M.PASS_MORE)}
      <ul>
        <li><b>Kala</b> dibawa oleh ${de('werden')}: ${de('wird')} (kini), ${de('wurde')} (lampau mudah), ${de("ist … worden")} (perfek; dalam pasif participle werden ialah ${de('worden')}, bukan ${de('geworden')}).</li>
        <li><b>Pelaku</b>, jika dinamakan, datang dengan ${de('von')}: ${de("Das Gerät wurde von einer Firma in Graz entwickelt.")}</li>
        <li><b>Bukan masa depan.</b> ${de("Das Handy wird recycelt")} ialah pasif (dikitar semula); ${de("Das Handy wird alt")} menggunakan werden sendirian (menjadi tua); ${de("Ich werde das Handy recyceln")} ialah kala depan (infinitif di hujung).</li>
      </ul>
      <p>Petua membaca: ${de("es wurde entdeckt")}, ${de("es wird erwartet")}, ${de("man sagt")} melaporkan apa yang ditemui atau dijangka tanpa menamakan siapa. Soalan yang bertanya siapa yang melakukannya mungkin tiada jawapan dalam teks, dan pilihan yang betul menyatakan begitu.</p>
    `,
    cam: { target: [ST.passive, 0.8, 0.4], az: 0, el: 40, dist: 30 }, lit: 'bracket', look: {}, scene: 'passive',
    fig: "Kurungan kata kerja",
  },
  {
    kicker: '4.10 · integrating sources', title: "Menggunakan ketiga-tiga sumber", sub: "bukti, dipetik, untuk pendirian anda",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources earn 1 point, all three earn 2.</p>
      <p>A practice prompt, in the CED’s own wording: ${de(`Sie schreiben einen Aufsatz für einen Hochschulkurs über die Frage: ${M.ESSAY.prompt}`)}</p>
      <p>Its three sources: ${M.SOURCES.map(s => `${de(s.name)}, sebuah ${de(s.de)}`).join('; ')}. The Hörtext (written for Atlas; an electrician and a reporter, hypothetical):</p>
      ${listen(QUELLE1, { lang: M.LANG, label: "Dengar Quelle 1", kind: 'report', plays: M.ESSAY.plays })}
      <p>Quelle 2 is the Leipzig article and Quelle 3 the chart (five pages back). In the figure each source (blue) is tied to a claim, and the claims hold up the position (red): ${de(M.POSITION)}</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${de("Die Vorsitzende sagt: „Wir wollen niemanden zwingen, sondern zeigen, dass es funktioniert“ (Quelle 2).")}</li>
        <li><b>Paraphrase</b>: ${de("Ein Elektriker erklärt, dass das Modul sicher befestigt sein muss (Quelle 1).")}</li>
        <li><b>Cite a number</b>: ${de(`Laut der Infografik wollen ${M.SURVEY.rows[1][1]} % der Haushalte die Umwelt schützen (Quelle 3).`)}</li>
      </ul>
      <p>The CED accepts any clear way to name a source: title, author, source number, or a mix. Verbs that bring one in: ${de("laut, nach, … sagt, erklärt, betont, zeigt, behauptet")}. ${de("Laut")} and ${de('nach')} take the dative: ${de("laut dem Artikel")}, ${de("nach der Grafik")}.</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: "Setiap sumber diikat kepada satu tuntutan",
  },
  {
    kicker: '4.11 · organization', title: "Menyusun esei", sub: "lima perenggan, satu pendirian",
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
    fig: "Esei, perenggan demi perenggan",
  },
  {
    kicker: '4.12 · cohesive devices', title: "Penghubung dan susunan perkataan", sub: "ada yang mengekalkan kata kerja di tempat kedua, ada yang menghantarnya ke hujung",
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
    fig: "Penghubung menggerakkan kata kerja",
  },
  {
    kicker: "Peperiksaan · Esei Hujah", title: "Bagaimana esei dimarkahkan", sub: "lima baris, sepuluh mata",
    body: `
      <p class="lede">Soalan 3 Bahagian I: ${M.ESSAY.minutes} minit, ${M.ESSAY.weight} daripada peperiksaan, dinilai pada lima baris untuk ${M.ESSAY.points} markah.</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "apa yang diperlukan untuk skor tertinggi"])}
      <p>Rajah mengisi papan untuk satu esei contoh: ${M.SCORED.reduce((a, b) => a + b, 0)} daripada ${M.ESSAY.points}. Ia mengambil pendirian yang jelas, menggunakan ketiga-tiga sumber dan tersusun dengan baik, tetapi kebanyakannya meringkaskan sumber tanpa menerangkan bagaimana ia menyokong pendirian (Baris C), dan kawalan bahasanya meninggalkan satu markah.</p>
      <p>Cara tugasan berjalan pada hari peperiksaan:</p>
      <ul>
        <li>Kiraan detik ${M.ESSAY.countdown} minit berjalan sebelum audio dimainkan: baca arahan, gesaan dan dua sumber bercetak semasa itu.</li>
        <li>Sumber audio dimainkan ${M.ESSAY.plays} kali. Buat nota kali pertama tentang perkara utama, kali kedua tentang butiran dan angka.</li>
        <li>Nota CED untuk Baris A: pendirian bersyarat (‘bergantung …’) masih memperoleh markah jika ia menjawab gesaan; esei dalam bahasa Inggeris tidak memperoleh apa-apa.</li>
        <li>Baris E tidak memberi ganjaran untuk menyalin: bahasa yang diambil terus daripada sumber tanpa parafrasa merugikan anda. Letakkan fakta sumber dalam bahasa Jerman anda sendiri.</li>
      </ul>
    `,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "Rubrik, diisi baris demi baris",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Eropah Tengah dalam relief kertas. Bahasa Jerman ialah bahasa rasmi di Jerman, Austria, Switzerland, Liechtenstein dan Luxembourg.", facts: () => [["tempat ditanda", `${M.PLACES.length}`]] },
  dach: { text: "Jerman, Austria dan Switzerland, tempat kebanyakan penutur bahasa Jerman tinggal. Switzerland mempunyai empat bahasa kebangsaan; bahasa Jerman paling banyak dituturkan.", facts: () => [['countries', "Deutschland, Österreich, die Schweiz"]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`pl${i}`, { text: `${p.name}, ${p.city}: ${p.what}.`, facts: () => [['since', `${p.year}`]] }])),
  csentence: { text: "Satu ayat dengan satu perkataan tidak dikenali. Jirannya ialah petunjuk: topik, tatabahasa, perkataan sebab.", facts: () => [["dalam bahasa Inggeris", M.CONTEXT.en]] },
  unknown: { text: "Perkataan tidak dikenali: bewässern, be- + Wasser: menyiram atau mengairi.", facts: () => [["dibaca daripada", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.COMPOUNDS.map((c, i) => [`c${i}`, { text: `${c.art} ${c.word}: ${c.en}. Kata nama terakhir menetapkan artikel.`, facts: () => [['parts', c.parts.map(p => p.join(' ')).join(' + ')]] }])),
  cog: { text: "Perkataan Jerman diikat kepada perkataan Inggeris yang serupa. Kata serumpun sebenar (biru) bermaksud sama; kawan palsu (merah) tidak.", facts: () => M.COGNATES.map(c => [c.de, c.means]) },
  article: { text: "Sebuah artikel ditulis untuk Atlas; koperasi itu rekaan. Ayat 2 ialah yang diukur oleh carta.", facts: () => [["ayat berkaitan", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `Satu tinjauan (hipotesis): ${M.SURVEY.place}. Lebih daripada satu jawapan dibenarkan.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v} %`]) },
  link: { text: "Hubungannya: “vier von fünf” dalam artikel ialah bar pertama dalam carta.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]} %`]] },
  speakers: { text: "Seorang hos radio dan seorang penyelidik glasier, ditulis untuk Atlas, dalam suara Switzerland.", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "Giliran temu bual itu, mengikut urutan: soalan biru, jawapan kertas.", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "Arahan sebagai perintah Sie, mengikut urutan. Langkah merah menyatakan apa yang tidak perlu dilakukan.", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  imp: { text: "Imperatif: Sie mengekalkan kata gantinya selepas kata kerja; du menggugurkannya dan -st; ihr menggugurkan kata ganti.", facts: s => { const k = M.turn(s, 'imper', 3).k; return [[M.IMP_ROWS[k], M.IMPS[k].join(' ')]]; } },
  ...Object.fromEntries(M.SPLIT.map((v, i) => [`sp${i}`, { text: `${v.infinitive}: dalam klausa utama awalan pergi ke hujung.`, facts: () => [['sentence', v.sentence]] }])),
  psentence: { text: "Aktif kepada pasif: objek menjadi subjek, werden berada di tempat kedua, participle pergi ke hujung.", facts: s => { const p = M.passiveU(M.U(s, 'passive')); return [['now', p.s > 0.5 ? "Das Handy wird im Werk recycelt." : "Das Werk recycelt das Handy."]]; } },
  bracket: { text: "Kurungan kata kerja (Satzklammer): kata kerja yang dikonjugasi kedua, participle terakhir, yang lain di antara keduanya.", facts: () => [['here', "wird … recycelt"]] },
  srcs: { text: "Tiga sumber Esei Hujah: sebuah Hörtext yang didengar dua kali, sebuah Artikel dan sebuah Infografik. Baris B: dua sumber memperoleh 1 markah, ketiga-tiganya memperoleh 2.", facts: s => [["diikat kepada tuntutan", `${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length} daripada 3`]] },
  position: { text: "Pendirian: satu jawapan yang jelas kepada gesaan, disokong oleh tuntutan (Baris A, 1 mata).", facts: () => [['here', M.POSITION]] },
  paras: { text: "Sebuah esei sebagai lima perenggan: pengenalan dengan pendirian, tiga perenggan isi dengan sumber, kesimpulan.", facts: () => M.PARAS.map(p => [p.name, p.de]) },
  connector: { text: "Penghubung menentukan susunan perkataan: deshalb mengekalkan kata kerja di tempat kedua (subjek berpindah ke belakangnya); weil menghantarnya ke hujung.", facts: s => { const t = M.LINK.turns[M.turn(s, 'cohesion', M.LINK.turns.length).k]; return [['now', t.text]]; } },
  first: { text: "Ayat sebelum penghubung.", facts: () => [['', M.LINK.first]] },
  rubric: { text: `Rubrik Esei Hujahan: baris A hingga E, ${M.ESSAY.points} mata.`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
