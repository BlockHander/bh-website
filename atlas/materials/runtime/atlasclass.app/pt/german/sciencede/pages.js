// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the article, the interview, the instructions, the essay)
// is written for Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/pt/js/speech.js';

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
    kicker: "Capítulo 4", title: "Ciência e tecnologia", sub: "palavras em contexto, fontes conectadas e a redação",
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in German-speaking communities, and it asks more of your German: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>The German-speaking countries have a long record here. The figure pins five places in turn: ${M.PLACES.map(p => `${p.name} em ${de(p.city)} (${p.year})`).join(', ')}.</p>
      <p>The unit’s essential questions: ${de("Welche Rolle spielen Erfindungen und Entdeckungen in Wissenschaft und Technologie?")} ${de("Wie fördert Technologie die weltweite Kommunikation?")} ${de("Welche Auswirkungen haben wissenschaftliche und technologische Entwicklungen auf die Gesellschaft?")}</p>
      <p>Its reading and listening skills are two:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues;</li>
        <li>Connect information within or across sources;</li>
      </ul>
      <p>and its writing skills build toward one exam task, the <b>Argumentative Essay</b>: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, ${M.ESSAY.points} points. You read two sources, hear a third (twice), and defend your own position using all three.</p>
      <p>On the way, three pieces of German grammar that technical texts lean on: the imperative, separable verbs, and the passive.</p>`,
    cam: { target: [ST.map, 0, 0], az: 0, el: 62, dist: 56 }, lit: 'pl2', look: {}, scene: 'map',
    fig: "Cinco lugares da ciência",
  },
  {
    kicker: '4.1 · words in context', title: "Palavras pelo contexto", sub: "ler uma palavra desconhecida pelas vizinhas",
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
    fig: "As vizinhas dizem a palavra",
  },
  {
    kicker: '4.2 · compound nouns', title: "Substantivos compostos", sub: "palavras longas feitas de palavras curtas",
    body: `
      <p class="lede">O alemão escreve uma ideia nova como uma só palavra: ${de("der Handschuh")}, um sapato de mão, é uma luva. Desmonte um composto e você consegue lê-lo.</p>
      <p>Na figura dois substantivos se fecham em um, e um artigo vem com eles. É sempre o artigo do <b>último</b> substantivo (vermelho); o primeiro substantivo (azul) só restringe o sentido:</p>
      ${table(M.COMPOUNDS.map(c => [`${c.parts.map(p => p.join(' ')).join(' + ')}`, `${c.art} ${c.word}`, c.en]))}
      <ul>
        <li>O último substantivo é a coisa; os anteriores dizem de que tipo. ${de("Ein Kraftwerk")} é um tipo de ${de("Werk")}, não um tipo de ${de("Kraft")}.</li>
        <li>Às vezes uma letra de ligação os une: ${de("Sonne")} + <i>n</i> + ${de("Energie")}, ${de("Forschung")} + <i>s</i> + ${de("Labor")}.</li>
        <li>Só a primeira letra da palavra inteira é maiúscula: ${de("der Datenschutz")}, não <i>DatenSchutz</i>.</li>
      </ul>
      <p>Compostos que você vai encontrar nas leituras desta unidade:</p>
      ${table(M.LONG)}
      <p>Ao ler uma palavra longa, comece pelo fim: ${de("das Handyladegerät")} é um ${de("Gerät")} (aparelho) que ${de('lädt')} (carrega) um ${de("Handy")}.</p>
    `,
    cam: { target: [ST.compound, 0.5, 0.4], az: 0, el: 48, dist: 34 }, lit: 'c0', look: {}, scene: 'compound',
    fig: "O último substantivo decide",
  },
  {
    kicker: '4.3 · cognates', title: "Cognatos e falsos amigos", sub: "quando a parecida em inglês ajuda e quando mente",
    body: `
      <p class="lede">O alemão e o inglês são línguas irmãs, e a ciência acrescenta palavras latinas e gregas a ambas. A maioria das parecidas ajuda; umas poucas famosas enganam.</p>
      <p>Na figura cada palavra alemã é ligada à sua parecida em inglês. Os verdadeiros cognatos ficam azuis; os falsos amigos ficam vermelhos, com o que realmente significam:</p>
      ${table(M.COGNATES.map(c => [c.de, c.looks, c.means]), ["Alemã", "parece", 'means'])}
      <p>Verdadeiros cognatos que facilitam o alemão técnico: ${M.TRUE.map(de).join(', ')}. Falsos amigos para saber de cor:</p>
      ${table(M.FALSE)}
      <p>Na prova, um distrator costuma ser o falso amigo: uma alternativa que lê ${de("Er bekommt eine Nachricht")} como “he becomes a message” (ele se torna uma mensagem) em vez de “he gets a message” (ele recebe uma mensagem). Quando uma palavra parecida deixa a frase estranha, teste o outro significado.</p>
    `,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "Parecidas verdadeiras e falsas",
  },
  {
    kicker: '4.4 · article and chart', title: "Conectando um artigo e um gráfico", sub: "o mesmo fato em palavras e em números",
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
    fig: "Uma frase ligada à sua barra",
  },
  {
    kicker: '4.5 · the interview', title: "Ouvindo uma entrevista", sub: "perguntas e respostas, conectadas",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Swiss voices (the researcher is hypothetical):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "Ouça a entrevista", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The old method (${de("mit Messstangen über das Eis")}, on foot with measuring poles) was dangerous and slow: that is the problem.</li>
        <li>The drone answers it: an hour over the whole glacier, thousands of photos, a 3D model.</li>
        <li>The last answer qualifies the first: the drone does not replace work on the ice, because the data still has to be checked ${de("vor Ort")} (on site).</li>
      </ul>
      <p>Swiss Standard German is the German you read and hear in Switzerland’s news. It writes <i>ss</i> where Germany and Austria write <i>ß</i> (${de("Strasse")} for ${de("Straße")}, ${de('heissen')} for ${de('heißen')}) and has its own words: ${de("das Velo")} (bicycle), ${de('parkieren')} (to park). Everyday speech there is Swiss German dialect, which the exam does not use.</p>
      <p>Questions to expect: ${de("Warum benutzt die Forscherin Drohnen?")} (cause), ${de("Was kann die Drohne nicht ersetzen?")} (connection), and one that goes beyond: ${de("Welche Frage wäre passend, um das Interview fortzusetzen?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "Pergunta, resposta, pergunta, resposta",
  },
  {
    kicker: '4.6 · instructional guidance', title: "Instruções e conselhos", sub: "ouvir passos, dar passos",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas, in an Austrian voice (a bank’s app, hypothetical):</p>
      ${listen(M.STEPS.map(s => ['A', s.de]), { lang: M.STEPS_LANG, label: "Ouça as instruções", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one that says what <i>not</i> to do is red:</p>
      ${passage(M.STEPS.map(s => s.de))}
      <p>Two things to notice. Every step is a ${de("Sie")} command (the next page), and most end on a small word: ${de('herunter')}, ${de('ein')}, ${de('weiter')}, ${de('ab')}. Those are the prefixes of separable verbs, split off to the end (two pages on). Listen to the end of the sentence before you decide what it says: ${de("Schalten Sie … ein")} and ${de("Schalten Sie … aus")} are opposites.</p>
      <p>Questions ask ${de("O que fazer primeiro?")} or ${de("O que não se deve fazer de jeito nenhum?")} Listen for sequence words: ${de('zuerst')}, ${de('dann')}, ${de('danach')}, ${de("por fim")}, ${de('vorher')}.</p>
      <p>To give advice yourself, soften the command: ${de("Ich empfehle Ihnen, …")}, ${de("Sie sollten …")}, ${de("Es ist besser, wenn …")}, ${de("An Ihrer Stelle würde ich …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "Cinco passos, em ordem",
  },
  {
    kicker: '4.7 · the imperative', title: "O imperativo", sub: "Sie, du e ihr",
    body: `
      <p class="lede">German has three ways to tell someone to do something, one for each word for <i>you</i>. The board lights them a row at a time.</p>
      ${table(M.IMP_VERBS.map((v, c) => [v, ...M.IMPS.map(r => r[c])]), ['', ...M.IMP_ROWS])}
      ${table(M.IMP_HOW.map(([w, how, eg]) => [w, how, de(eg)]), ['to', 'how', "por exemplo"])}
      <ul>
        <li><b>Sie</b> keeps the pronoun, after the verb: ${de("Machen Sie!")} Without it, it reads as an infinitive.</li>
        <li><b>du</b> drops the pronoun and the <i>-st</i>: ${de("du nimmst")} → ${de('Nimm!')}. Verbs whose stem ends in <i>-d</i>, <i>-t</i> or a hard cluster keep an <i>-e</i>: ${de('Warte!')}, ${de('Öffne!')}</li>
        <li><b>sein</b> is irregular in all three: ${de("Seien Sie, sei, seid")}.</li>
        <li>Written instructions for everyone often use the infinitive at the end: ${de("Bitte nicht berühren.")} (Please do not touch.)</li>
      </ul>
      <p>Choose the form for your audience: a friend gets ${de('du')}, a group of friends ${de('ihr')}, a teacher, an official or the reader of a formal text ${de("Sie")}. ${de("Bitte")} softens any of them.</p>`,
    cam: { target: [ST.imper, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'imp', look: {}, scene: 'imper',
    fig: "Três linhas de comandos",
  },
  {
    kicker: '4.8 · separable verbs', title: "Verbos separáveis", sub: "o prefixo vai para o fim",
    body: `
      <p class="lede">Muitos verbos técnicos vêm em duas partes: ${de('einschalten')} (ligar), ${de('aufladen')} (carregar), ${de('herunterladen')} (baixar). Numa oração principal o verbo fica em segundo lugar e o prefixo vai para o último.</p>
      <p>Na figura o infinitivo (o prefixo em vermelho, unido ao verbo em azul) se desfaz: o verbo toma seu lugar na frase e o prefixo desliza para o fim.</p>
      ${table(M.SPLIT.map(v => [v.infinitive, v.sentence, v.en]))}
      <p>Os prefixos separáveis mais comuns, cada um também uma palavra por si só:</p>
      ${table(M.SEP)}
      <ul>
        <li><b>O acento</b> avisa: os prefixos separáveis são tônicos (${de('EINschalten')}); os inseparáveis, ${M.INSEP.map(de).join(', ')}, nunca são e nunca se separam (${de("Ich verstehe das Gerät")}).</li>
        <li><b>Numa oração subordinada</b> o verbo vai para o fim e o prefixo volta a se juntar a ele: ${de("…, weil ich das Handy jeden Abend auflade.")}</li>
        <li><b>O particípio</b> põe <i>ge</i> entre eles: ${de('eingeschaltet')}, ${de('aufgeladen')}, ${de('heruntergeladen')}.</li>
      </ul>
      <p>Ao ouvir, espere o fim da oração: o prefixo pode mudar o significado por completo (${de("Er ruft an")}, ele telefona; ${de("Er ruft aus")}, ele chama em voz alta).</p>
    `,
    cam: { target: [ST.split, 0.6, 0], az: 0, el: 46, dist: 36 }, lit: 'sp0', look: {}, scene: 'split',
    fig: "O prefixo vai para o fim",
  },
  {
    kicker: '4.9 · the passive', title: "A passiva", sub: "werden e um particípio, em volta do meio da frase",
    body: `
      <p class="lede">O alemão científico e técnico muitas vezes deixa de dizer quem faz a ação. A passiva é o meio: uma forma de ${de('werden')} mais o particípio passado.</p>
      <p>Na figura a frase se vira. ${de("Das Handy")} (azul) vai para a frente; ${de('wird')} ocupa o segundo lugar; o particípio ${de('recycelt')} vai para o fim. As duas partes do verbo (vermelho) fecham tudo o que há no meio como um colchete, a ${de("Satzklammer")}:</p>
      ${table([[`${M.PASSIVE.active.words.join(' ')}.`, M.PASSIVE.active.en], [`${M.PASSIVE.passive.order.map(k => M.PASSIVE.passive.words[k]).join(' ')}.`, M.PASSIVE.passive.en]])}
      ${table(M.PASS_MORE)}
      <ul>
        <li><b>O tempo</b> é dado por ${de('werden')}: ${de('wird')} (presente), ${de('wurde')} (pretérito simples), ${de("ist … worden")} (perfeito; na passiva o particípio de werden é ${de('worden')}, não ${de('geworden')}).</li>
        <li><b>O agente</b>, se for nomeado, vem com ${de('von')}: ${de("Das Gerät wurde von einer Firma in Graz entwickelt.")}</li>
        <li><b>Não é o futuro.</b> ${de("Das Handy wird recycelt")} é passiva (é reciclado); ${de("Das Handy wird alt")} usa werden sozinho (fica velho); ${de("Ich werde das Handy recyceln")} é o futuro (um infinitivo no fim).</li>
      </ul>
      <p>Dica de leitura: ${de("es wurde entdeckt")}, ${de("es wird erwartet")}, ${de("man sagt")} relatam o que foi encontrado ou esperado sem dizer por quem. Uma pergunta sobre quem fez isso pode não ter resposta no texto, e a alternativa certa diz isso.</p>
    `,
    cam: { target: [ST.passive, 0.8, 0.4], az: 0, el: 40, dist: 30 }, lit: 'bracket', look: {}, scene: 'passive',
    fig: "O colchete do verbo",
  },
  {
    kicker: '4.10 · integrating sources', title: "Usando as três fontes", sub: "evidências, citadas, a favor da sua posição",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources earn 1 point, all three earn 2.</p>
      <p>A practice prompt, in the CED’s own wording: ${de(`Sie schreiben einen Aufsatz für einen Hochschulkurs über die Frage: ${M.ESSAY.prompt}`)}</p>
      <p>Its three sources: ${M.SOURCES.map(s => `${de(s.name)}, um ${de(s.de)}`).join('; ')}. The Hörtext (written for Atlas; an electrician and a reporter, hypothetical):</p>
      ${listen(QUELLE1, { lang: M.LANG, label: "Ouvir a Quelle 1", kind: 'report', plays: M.ESSAY.plays })}
      <p>Quelle 2 is the Leipzig article and Quelle 3 the chart (five pages back). In the figure each source (blue) is tied to a claim, and the claims hold up the position (red): ${de(M.POSITION)}</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${de("Die Vorsitzende sagt: „Wir wollen niemanden zwingen, sondern zeigen, dass es funktioniert“ (Quelle 2).")}</li>
        <li><b>Paraphrase</b>: ${de("Ein Elektriker erklärt, dass das Modul sicher befestigt sein muss (Quelle 1).")}</li>
        <li><b>Cite a number</b>: ${de(`Laut der Infografik wollen ${M.SURVEY.rows[1][1]} % der Haushalte die Umwelt schützen (Quelle 3).`)}</li>
      </ul>
      <p>The CED accepts any clear way to name a source: title, author, source number, or a mix. Verbs that bring one in: ${de("laut, nach, … sagt, erklärt, betont, zeigt, behauptet")}. ${de("Laut")} and ${de('nach')} take the dative: ${de("laut dem Artikel")}, ${de("nach der Grafik")}.</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: "Toda fonte ligada a uma afirmação",
  },
  {
    kicker: '4.11 · organization', title: "Organizar o ensaio", sub: "cinco parágrafos, uma posição",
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
    fig: "O ensaio, parágrafo por parágrafo",
  },
  {
    kicker: '4.12 · cohesive devices', title: "Conectores e ordem das palavras", sub: "alguns mantêm o verbo em segundo, outros o mandam para o fim",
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
    fig: "O conector move o verbo",
  },
  {
    kicker: "Prova · o Ensaio Argumentativo", title: "Como o ensaio é avaliado", sub: "cinco linhas, dez pontos",
    body: `
      <p class="lede">Questão 3 da Seção I: ${M.ESSAY.minutes} minutos, ${M.ESSAY.weight} da prova, avaliada em cinco linhas por ${M.ESSAY.points} pontos.</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "o que a nota máxima exige"])}
      <p>A figura preenche o quadro de uma redação de exemplo: ${M.SCORED.reduce((a, b) => a + b, 0)} de ${M.ESSAY.points}. Ela assumiu uma posição clara, usou as três fontes e foi bem organizada, mas na maior parte resumiu as fontes sem explicar como elas sustentam a posição (Linha C), e seu controle da língua deixou um ponto para trás.</p>
      <p>Como a tarefa funciona no dia da prova:</p>
      <ul>
        <li>Uma contagem regressiva de ${M.ESSAY.countdown} minutos corre antes de o áudio tocar: durante ela, leia as instruções, o tema e as duas fontes impressas.</li>
        <li>A fonte de áudio toca ${M.ESSAY.plays} vezes. Faça anotações na primeira vez sobre o ponto principal, na segunda sobre os detalhes e os números.</li>
        <li>As notas do CED para a Linha A: uma posição matizada (‘depende …’) ainda ganha o ponto se responder ao tema; uma redação em inglês não ganha nada.</li>
        <li>A Linha E não premia a cópia: a linguagem tirada direto das fontes sem paráfrase conta contra você. Ponha os fatos das fontes no seu próprio alemão.</li>
      </ul>
    `,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "A rubrica, preenchida linha por linha",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "A Europa Central em relevo de papel. O alemão é língua oficial na Alemanha, na Áustria, na Suíça, em Liechtenstein e em Luxemburgo.", facts: () => [["lugares marcados", `${M.PLACES.length}`]] },
  dach: { text: "Alemanha, Áustria e Suíça, onde vive a maioria dos falantes de alemão. A Suíça tem quatro línguas nacionais; o alemão é a mais falada.", facts: () => [['countries', "Deutschland, Österreich, die Schweiz"]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`pl${i}`, { text: `${p.name}, ${p.city}: ${p.what}.`, facts: () => [['since', `${p.year}`]] }])),
  csentence: { text: "Uma frase com uma palavra desconhecida. As vizinhas são as pistas: o tema, a gramática, a palavra de causa.", facts: () => [["em inglês", M.CONTEXT.en]] },
  unknown: { text: "A palavra desconhecida: bewässern, be- + Wasser: regar ou irrigar.", facts: () => [["lida a partir de", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.COMPOUNDS.map((c, i) => [`c${i}`, { text: `${c.art} ${c.word}: ${c.en}. O último substantivo define o artigo.`, facts: () => [['parts', c.parts.map(p => p.join(' ')).join(' + ')]] }])),
  cog: { text: "Palavras alemãs ligadas às suas parecidas em inglês. Os verdadeiros cognatos (azul) significam o mesmo; os falsos amigos (vermelho) não.", facts: () => M.COGNATES.map(c => [c.de, c.means]) },
  article: { text: "Um artigo escrito para o Atlas; a cooperativa é hipotética. A frase 2 é a que o gráfico mede.", facts: () => [["frase ligada", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `Uma pesquisa (hipotética): ${M.SURVEY.place}. Mais de uma resposta era permitida.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v} %`]) },
  link: { text: "A conexão: o “vier von fünf” do artigo é a primeira barra do gráfico.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]} %`]] },
  speakers: { text: "Um apresentador de rádio e uma pesquisadora de geleiras, escrito para o Atlas, em vozes suíças.", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "As falas da entrevista, em ordem: perguntas em azul, respostas em papel.", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "Instruções como comandos com Sie, em ordem. O passo vermelho diz o que não fazer.", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  imp: { text: "O imperativo: Sie mantém o pronome depois do verbo; du o omite e também o -st; ihr omite o pronome.", facts: s => { const k = M.turn(s, 'imper', 3).k; return [[M.IMP_ROWS[k], M.IMPS[k].join(' ')]]; } },
  ...Object.fromEntries(M.SPLIT.map((v, i) => [`sp${i}`, { text: `${v.infinitive}: numa oração principal o prefixo vai para o fim.`, facts: () => [['sentence', v.sentence]] }])),
  psentence: { text: "Da ativa para a passiva: o objeto vira sujeito, werden fica em segundo, o particípio vai para o fim.", facts: s => { const p = M.passiveU(M.U(s, 'passive')); return [['now', p.s > 0.5 ? "Das Handy wird im Werk recycelt." : "Das Werk recycelt das Handy."]]; } },
  bracket: { text: "O colchete do verbo (Satzklammer): o verbo conjugado em segundo, o particípio por último, todo o resto entre eles.", facts: () => [['here', "wird … recycelt"]] },
  srcs: { text: "As três fontes de uma Redação Argumentativa: um Hörtext ouvido duas vezes, um Artikel e uma Infografik. Linha B: duas fontes ganham 1 ponto, as três ganham 2.", facts: s => [["ligada a uma afirmação", `${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length} de 3`]] },
  position: { text: "A posição: uma resposta clara ao tema, sustentada por afirmações (Linha A, 1 ponto).", facts: () => [['here', M.POSITION]] },
  paras: { text: "Uma redação em cinco parágrafos: introdução com a posição, três parágrafos de desenvolvimento com fontes, conclusão.", facts: () => M.PARAS.map(p => [p.name, p.de]) },
  connector: { text: "O conector decide a ordem das palavras: deshalb mantém o verbo em segundo (o sujeito vai depois dele); weil o manda para o fim.", facts: s => { const t = M.LINK.turns[M.turn(s, 'cohesion', M.LINK.turns.length).k]; return [['now', t.text]]; } },
  first: { text: "A frase antes do conector.", facts: () => [['', M.LINK.first]] },
  rubric: { text: `A rubrica da Redação Argumentativa: linhas A a E, ${M.ESSAY.points} pontos.`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
