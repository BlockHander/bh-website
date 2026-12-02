// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Quotations are verbatim from Project Gutenberg texts fetched for
// this chapter (URL beside each); prompts, theses, paragraphs and the sample essay are written for Atlas.
import * as M from './model.js';
import { ST } from './world.js';

const bq = (t, who) => `<blockquote>${t}${who ? `<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span>` : ''}</blockquote>`;
const row = k => M.ROWS.find(r => r.key === k);
const E = M.EXAM, P = M.PLAN;
// https://www.gutenberg.org/cache/epub/205/pg205.txt (Walden, “Where I Lived, and What I Lived For”)
const THOREAU = "“Our life is frittered away by detail. … Simplify, simplify.”";
// https://www.gutenberg.org/cache/epub/2944/pg2944.txt (Essays, First Series, “Self-Reliance”)
const EMERSON = "“A foolish consistency is the hobgoblin of little minds.”";
const PROMPT_T = `In <i>Walden</i> (1854), Henry David Thoreau writes, ${THOREAU} ${M.STABLE} ${M.PROMPTS[0].subject}.`;
const PROMPT_E = `In “Self-Reliance” (1841), Ralph Waldo Emerson writes, ${EMERSON} ${M.STABLE} the value of consistency.`;
const rubric = `<table class="data"><tr><th>linha</th><th>o que pontua</th><th>pontos</th></tr>${M.ROWS.map(r => `<tr><td>${r.key}</td><td>${r.name}</td><td>0–${r.max}</td></tr>`).join('')}<tr><td></td><td>total</td><td>${M.MAX}</td></tr></table>`;
const bands = `<table class="data"><tr><th>pontos</th><th>evidência</th><th>comentário</th></tr>${M.BANDS.map(b => `<tr><td>${b.pts}</td><td>${b.evidence}</td><td>${b.commentary}</td></tr>`).join('')}</table>`;
const planTable = `<table class="data"><tr><th>minutos</th><th>fazer</th></tr><tr><td>0–1</td><td>${M.planStep(0.5)}</td></tr><tr><td>1–2</td><td>${M.planStep(1.5)}</td></tr><tr><td>2–4</td><td>${M.planStep(3)}</td></tr><tr><td>4–${P[0].min}</td><td>${M.planStep(4.5)}</td></tr><tr><td>${P[0].min}–${P[0].min + P[1].min}</td><td>${M.planStep(20)}</td></tr><tr><td>${P[0].min + P[1].min}–${M.PLAN_MIN}</td><td>${M.planStep(38)}</td></tr></table>`;

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "O ensaio argumentativo", sub: "Questão 3: uma posição, defendida",
    body: `
      <p class="lede">A última redação da prova apresenta uma ideia e pergunta o que você pensa dela. Sem fontes, sem trecho: a evidência vem do que você sabe.</p>
      <p>A figura é o capítulo inteiro em uma imagem. Um argumento é um edifício sobre o terreno do enunciado. A <b>tese</b> é o telhado: a sua posição. Ela se apoia em colunas, as <b>afirmações</b>, uma para cada parágrafo de desenvolvimento. Cada coluna se apoia numa base de <b>evidências</b>. Quando um contra-argumento empurra o edifício, uma réplica o escora, e ele fica mais forte depois do teste.</p>
      <p>A Questão 3 é uma das ${E.essays} redações da Seção II, que dura 2 horas e 15 minutos (${E.minutes} minutos, incluindo um período de leitura de ${E.reading} minutos) e vale ${E.share}% da sua nota. A recomendação é cerca de ${E.per} minutos por redação. Cada redação vale até ${E.points} pontos, em três linhas:</p>
      ${rubric}
      <p>Este capítulo segue a redação na ordem em que você a escreve: o enunciado, os seus termos, uma posição, evidências, um plano, os parágrafos, o contra-argumento, depois cada linha da rubrica com um exemplo e, por fim, uma redação completa pontuada linha por linha.</p>`,
    cam: { target: [ST.building - 3, 4.0, 0], az: -10, el: 10, dist: 62 }, lit: 'thesis', look: {}, scene: 'building',
    fig: "Um argumento, construído",
  },
  {
    kicker: "Q3 · o enunciado", title: "O enunciado e sua redação fixa", sub: "uma ideia, depois uma frase que nunca muda",
    body: `
      <p class="lede">Todo enunciado da Questão 3 tem a mesma forma: uma introdução e, depois, a mesma frase de tarefa com um tema novo.</p>
      <p>A introdução pode ser uma citação com uma linha sobre o seu autor, um conceito ou o contexto de uma questão. O exemplo do CED cita a aviadora Anne Morrow Lindbergh e pergunta sobre o valor de explorar o desconhecido. Depois vem a <b>redação fixa</b> (stable wording), a frase que é igual todos os anos:</p>
      ${bq(`${M.STABLE} [specific subject from the introduction].`, "Redação fixa do enunciado no CED, Questão 3")}
      <p>A parte entre colchetes é o <b>tema específico</b>. É sobre ele que a sua tese deve assumir uma posição. A figura encaixa no mesmo espaço três temas escritos pelo Atlas: ${M.PROMPTS.map(p => `<i>${p.subject}</i>`).join('; ')}.</p>
      <p>O verbo da tarefa é <i>argue your position</i> (defender a sua posição), que o CED define como “Formulate a claim and support it with evidence.” Não é analisar, nem resumir. Ninguém pede que você explique a citação nem o ponto de vista do autor. Você pode concordar, discordar ou assumir uma posição intermediária com ressalvas, mas ela precisa ser a <i>sua</i> posição, defendida.</p>
      <p>A questão avalia quatro coisas: uma tese com uma posição defensável, evidências para a sua linha de raciocínio, comentário que explique como a evidência a sustenta e a compreensão da situação retórica. Gramática e pontuação só contam quando os erros atrapalham o sentido.</p>`,
    cam: { target: [ST.prompt, 4.6, 0], az: -6, el: 6, dist: 52 }, lit: 'slot', look: {}, scene: 'prompt',
    fig: "Uma frase, um tema novo",
  },
  {
    kicker: "Q3 · lendo o enunciado", title: "Lendo a ideia do enunciado", sub: "o tema, seus termos e seus limites",
    body: `
      <p class="lede">Spend your first minute on the subject, not on the quotation’s author. Mark its key terms: the words your position has to define.</p>
      <p>Take an Atlas prompt built on a line from Thoreau:</p>
      ${bq(PROMPT_T, "um enunciado do Atlas; a citação é de Walden, “Where I Lived, and What I Lived For”")}
      <p>The subject is <i>${M.PROMPTS[0].subject}</i>. Its key terms are <i>value</i> and <i>simplifying</i>. The figure lifts each one and opens it into the questions it raises:</p>
      <ul>
        <li><b>value</b>: ${M.OPEN.value.join(' ')} Value for the person simplifying, or for the people who depend on them?</li>
        <li><b>simplifying</b>: ${M.OPEN.simplifying.join(' ')} Cutting possessions, commitments, choices, distractions?</li>
      </ul>
      <p>Your answers to those questions are your position. A writer who decides that simplifying is valuable when it is chosen, and cuts what is habit rather than duty, already has a thesis and its limits.</p>
      <p>Then think about the <b>rhetorical situation</b>: you are writing for an educated reader who does not yet agree with you and who knows nothing about your life. That reader needs your terms defined and your evidence spelled out. Definition is itself a method of development: it relates the characteristics of an idea, often with examples.</p>`,
    cam: { target: [ST.terms, 3.2, 0], az: -4, el: 10, dist: 46 }, lit: 'terms', look: {}, scene: 'terms',
    fig: "Abra os termos-chave",
  },
  {
    kicker: "Q3 · linha A da rubrica", title: "Uma posição defensável", sub: "um lado, enunciado de modo que precise de defesa",
    body: `
      <p class="lede">Row A is one point: “Responds to the prompt with a thesis that presents a defensible position.” Three common tries miss it.</p>
      <p>The figure drops four Atlas-written theses on the same columns:</p>
      <table class="data"><tr><th>thesis</th><th>Row A</th></tr>${M.THESES.map(t => `<tr><td>“${t.text}”</td><td>${t.verdict}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Restating the prompt</b> falls straight through: it says what the prompt says and takes no position.</li>
        <li><b>“Both sides”</b> splits down the middle. The decision rules say the thesis must clearly take a position “rather than just stating that there are pros/cons.”</li>
        <li><b>An obvious fact</b> needs no columns: it states something no one disputes. Effective claims “require a defense, rather than simply stating an obvious, known fact”.</li>
      </ul>
      <p>A <b>defensible position</b> is one a reasonable reader could argue against, and one you can support. It can be qualified: “worth it only when …” is still a position. A qualified thesis is not “both sides”: it takes one side and states where that side stops.</p>
      <p>Scoring notes: the thesis may be more than one sentence if they are close together, and it may be anywhere in the essay, though the introduction is the safe place. It may preview the line of reasoning, but it does not have to. And a thesis that meets the criteria earns the point even if the rest of the essay does not support it well.</p>`,
    cam: { target: [ST.roofs, 4.4, 0], az: -8, el: 8, dist: 46 }, lit: 'candidate', look: {}, scene: 'roofs',
    fig: "Só uma posição fica de pé",
  },
  {
    kicker: "Q3 · como encontrar evidências", title: "De onde vem a evidência", sub: "leitura, história, atualidades, observação, experiência",
    body: `
      <p class="lede">Question 3 gives you no sources. Your evidence is whatever you know, and the CED counts all of it.</p>
      <p>“Types of evidence may include facts, anecdotes, analogies, statistics, examples, details, illustrations, expert opinions, personal observations, personal experiences, testimonies, or experiments”. For an essay written in forty minutes, open five drawers. The figure opens them in turn, with one example each for the Thoreau prompt:</p>
      <table class="data"><tr><th>drawer</th><th>for “${M.PROMPTS[0].subject}”</th></tr>${M.SOURCES.map(s => `<tr><td>${s.name}</td><td>${s.ex}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Reading</b>: books and essays from class, including the course’s nonfiction. Name the author and title.</li>
        <li><b>History</b>: events, people and dates you know accurately.</li>
        <li><b>Current events</b>: a recent law, a court decision, a news story, with enough detail to show you know it.</li>
        <li><b>Observation</b>: what you have seen happen to others, described exactly.</li>
        <li><b>Personal experience</b>: one moment, told briefly, with the detail that proves the point. Developed as narration, it gives details about a real experience and reflects on its significance.</li>
      </ul>
      <p>Choose evidence on purpose: to illustrate, clarify, exemplify or amplify a point. Evidence is <b>sufficient</b> when its quantity and quality give apt support. Mixing kinds helps: a historical case and a personal one show the claim holds in more than one place. Never invent a statistic or a study: a reader who doubts one fact doubts the rest.</p>`,
    cam: { target: [ST.sources - 0.5, 2.4, 0], az: -6, el: 14, dist: 54 }, lit: 'drawers', look: {}, scene: 'sources',
    fig: "Cinco gavetas de evidências",
  },
  {
    kicker: "Q3 · evidência específica", title: "O específico vence o geral", sub: "uma base que aguenta e outra que racha",
    body: `
      <p class="lede">The rubric’s dividing line between a weak and a strong essay is the word <i>specific</i>.</p>
      <p>The figure puts the same claim on two footings under the same load, the reader’s doubt. One holds; one is hollow and cracks.</p>
      <table class="data cols"><tr><th>general (hollow)</th><th>specific (solid)</th></tr><tr><td>${M.SPEC.general}.</td><td>${M.SPEC.specific}.</td></tr></table>
      <p><b>General evidence</b> (“many people”, “throughout history”, “society today”) cannot be checked, so it cannot persuade. Row B’s 1-point band “tend[s] to focus on summary of evidence rather than specific details.” <b>Specific evidence</b> names a person, a place, a date, a number, a moment, a quoted phrase. The 3- and 4-point bands “focus on the importance of specific details to build an argument.”</p>
      <p>The Walden detail is real. Thoreau wrote that near the end of his first summer at the pond he was “seized and put into jail, because, as I have elsewhere related, I did not pay a tax to, or recognize the authority of, the state which buys and sells men, women, and children, like cattle at the door of its senate-house.”<!-- https://www.gutenberg.org/cache/epub/205/pg205.txt (Walden, “The Village”) --></p>
      <p>To make evidence specific, ask four questions: who exactly? when? what happened, in one concrete detail? what number or words? One specific example, explained, outweighs three general ones listed. Accuracy matters too: a wrong date or a misattributed quotation weakens the footing you meant to build.</p>`,
    cam: { target: [ST.footing, 3.4, 0], az: -6, el: 10, dist: 42 }, lit: 'hollow', look: {}, scene: 'footing',
    fig: "A mesma carga, duas bases",
  },
  {
    kicker: "Q3 · planejamento", title: "Cinco minutos de planejamento", sub: "uma linha de raciocínio antes de escrever",
    body: `
      <p class="lede">The recommended ${E.per} minutes split roughly into ${P.map(p => `${p.min} to ${p.name}`).join(', ')}. The five minutes of planning decide the score more than any others.</p>
      ${planTable}
      <p>The plan is a <b>line of reasoning</b>: claims in an order that builds toward the thesis. Writers “may express a claim and then develop a line of reasoning to justify the claim”, and “the sequence of paragraphs in a text reveals the argument’s line of reasoning”. Order claims so each one depends on, or goes further than, the one before: from a case that sets up the idea, to one that tests it, to one that extends it. The figure lays the thesis bar, three claim stones joined by the line, and one evidence chip under each.</p>
      <p>Choose a <b>method of development</b> that suits the thesis: cause-effect (simplifying causes …), comparison-contrast (Thoreau’s simplicity against Franklin’s), definition (what counts as simplifying), narration (one experience, reflected on).</p>
      <p>A line of reasoning with a flaw, such as a claim that does not follow or evidence that proves something else, “may render an argument specious or illogical”. Five minutes of planning is where that gets caught. Before you write, read your three claims in order: do they add up to the thesis, and does each have evidence?</p>`,
    cam: { target: [ST.plan + 1, 2.8, 0], az: -8, el: 16, dist: 54 }, lit: 'plan', look: {}, scene: 'plan',
    fig: "Quarenta minutos, cinco para planejar",
  },
  {
    kicker: "Q3 · um parágrafo de desenvolvimento", title: "O parágrafo de desenvolvimento", sub: "afirmação, evidência específica, comentário",
    body: `
      <p class="lede">“The body paragraphs of a written argument make claims, support them with evidence, and provide commentary that explains how the paragraph contributes to the reasoning of the argument”.</p>
      <p>The figure builds one paragraph as one column: a footing of specific evidence, a claim above it, and the <b>commentary</b> (red) that rises to join them. Until the shaft reaches the claim, the paragraph carries nothing. Beside it stands the paragraph most students write under time: evidence and a claim, with nothing between them.</p>
      <ol>
        <li><b>Claim</b>: one sentence, a reason the thesis is true. Not a fact, not a topic.</li>
        <li><b>Evidence</b>: the specific example, introduced in a sentence or two.</li>
        <li><b>Commentary</b>: two or more sentences on how and why this evidence proves the claim, and what the claim adds to the thesis.</li>
      </ol>
      <p>Commentary “explains the significance and relevance of evidence in relation to the line of reasoning”; it “establish[es] a logical relationship between the evidence and the claim it supports”. Useful openings: <i>This matters because …</i>, <i>What the example shows is not … but …</i>, <i>If that is true, then …</i>.</p>
      <p>Commentary is not summary. “Thoreau went to jail for not paying a tax” retells the evidence. “His simple life made the refusal possible: a man who needs little cannot easily be threatened with losing it” explains it. Aim for at least as many sentences of commentary as of evidence.</p>`,
    cam: { target: [ST.column - 0.8, 3.6, 0], az: -6, el: 8, dist: 42 }, lit: 'commentary', look: {}, scene: 'column',
    fig: "O comentário une as duas",
  },
  {
    kicker: "Q3 · contra-argumento", title: "Contra-argumento e réplica", sub: "conceder, rebater, refutar",
    body: `
      <p class="lede">A thesis that survives the strongest objection is more convincing than one that never meets it. “Writers enhance their credibility when they refute, rebut, or concede opposing arguments and contradictory evidence”.</p>
      <p>The figure sends a <b>counterargument</b> (blue) against the building. It leans; a buttress, the rebuttal, slides in, and it stands. Three moves answer an objection:</p>
      <ul>
        <li><b>Concede</b>: accept all or part of the competing claim as correct, agree it holds “under a different set of circumstances,” or acknowledge the limits of your own argument.</li>
        <li><b>Rebut</b>: “offer a contrasting perspective on an argument and its evidence or provide alternative evidence” to show that all or part of it is invalid.</li>
        <li><b>Refute</b>: “demonstrate, using evidence, that all or a portion of a competing position or claim is invalid”.</li>
      </ul>
      <p>A strong pattern concedes what is true, then rebuts the rest: <i>Some will say simplicity is valuable for its own sake, that calm needs no further purpose. There is truth in this: rest is itself something that matters. But rest is exactly what a good cut makes room for, so the objection passes the test rather than escaping it.</i></p>
      <p>Transitions announce the turn: <i>Some argue …</i>, <i>Granted, …</i>, <i>It is true that …, but …</i>. Not every argument has to address a counterargument, and no row requires one. But a one-line “Some people may disagree” that is never answered earns nothing: Row C’s decision rules name it.</p>`,
    cam: { target: [ST.building - 5, 4.2, 0], az: 14, el: 8, dist: 66 }, lit: 'rebuttal', look: {}, scene: 'building',
    fig: "Empurrado e escorado",
  },
  {
    kicker: "Q3 · qualificando a tese", title: "Uma tese qualificada", sub: "um telhado aparado para caber nas colunas",
    body: `
      <p class="lede">An absolute claim promises more than any forty-minute essay can hold up. Qualifying it makes it stronger, not weaker.</p>
      <p>The figure gives the roof an overhang (“always”, “everyone”) wider than its columns. It sags at the ends, where no evidence holds it. Trimmed with modifiers, it fits.</p>
      <table class="data"><tr><th>absolute</th><td>${M.QUAL.absolute}</td></tr><tr><th>qualified</th><td>${M.QUAL.qualified}</td></tr></table>
      <p>“Because arguments are usually part of ongoing discourse, effective arguments often avoid expressing claims, reasoning, and evidence in absolute terms”. Writers “use words, phrases, and clauses as <b>modifiers</b> to qualify or limit the scope of an argument”: <i>most</i>, <i>often</i>, <i>usually</i>, <i>for students</i>, <i>when …</i>, <i>unless …</i>, <i>only if …</i>.</p>
      <p>Qualify by scope (who, when, under what conditions), not by hedging every sentence. <i>Perhaps it may sometimes be possible</i> is not a qualification; it is a retreat. The qualified thesis above still takes a side and still needs a defense: it is a defensible position, and it tells the reader exactly where the essay’s claims will go.</p>
      <p>A thesis also stays open to revision. “Consideration and use of new evidence may require revision of the thesis statement and/or changes to the line of reasoning”. If your best evidence turns out to support a narrower claim, narrow the thesis to match, and leave yourself room in the introduction to do it.</p>`,
    cam: { target: [ST.trim, 4.2, 0], az: -6, el: 8, dist: 48 }, lit: 'qthesis', look: {}, scene: 'trim',
    fig: "Aparado para caber",
  },
  {
    kicker: "Q3 · linha B da rubrica", title: "Evidência e comentário, de 0 a 4", sub: "as cinco faixas",
    body: `
      <p class="lede">A linha B vale quatro dos seis pontos e lê a redação inteira: a evidência, o comentário e se eles constroem uma linha de raciocínio.</p>
      ${bands}
      <p>A figura desenha cada faixa como um edifício. Sem evidência, a tese fica caída no chão. Com evidência geral, as bases são ocas e os fustes, tocos. Com 2 pontos, uma afirmação está bem feita e as outras não, e por isso o telhado se inclina. Com 3, todas as bases são sólidas, mas o comentário de uma afirmação fica curto. Com 4, todas as colunas chegam ao topo.</p>
      <p>As regras de decisão dizem o que separa as faixas:</p>
      <ul>
        <li><b>2 pontos</b>: uma mistura de evidência específica e generalidades amplas; explicações simplistas, imprecisas ou repetitivas; um ponto bem feito, mas não vários; ligações entre as afirmações não explicadas, de modo que “a line of reasoning is not clearly established.”</li>
        <li><b>3 pontos</b>: a evidência sustenta as afirmações de modo uniforme, e o argumento se organiza como uma linha de raciocínio com várias afirmações de apoio, mas o comentário pode deixar de integrar parte da evidência ou de sustentar uma afirmação central.</li>
        <li><b>4 pontos</b>: o mesmo, com a evidência de cada afirmação “clearly explained.”</li>
      </ul>
      <p>Mais uma regra: um texto cujos erros gramaticais ou mecânicos atrapalham a comunicação não pode ganhar o quarto ponto.</p>`,
    cam: { target: [ST.bands, 2.0, 0], az: -4, el: 12, dist: 78 }, lit: 'marker', look: {}, scene: 'bands',
    fig: "A linha B, faixa por faixa",
  },
  {
    kicker: "Q3 · linha B da rubrica", title: "Um parágrafo, de 1 a 4", sub: "um parágrafo de exemplo melhorado passo a passo",
    body: `
      <p class="lede">A linha B pontua a redação inteira, não um parágrafo. Mas os movimentos que elevam a nota acontecem parágrafo a parágrafo. Aqui está um parágrafo de desenvolvimento escrito pelo Atlas, sobre um enunciado do Atlas, revisado três vezes.</p>
      ${bq(PROMPT_E, "um enunciado do Atlas; a citação é de “Self-Reliance”")}
      <p>Thesis: <i>Changing your mind is a strength when you stay consistent about how you decide, not about what you decided.</i></p>
      ${bq("Many inventors changed their ideas and became successful. People in history were not always consistent. This shows that consistency is not always good.", "como a faixa de 1 ponto: evidência geral, resumo")}
      ${bq("The Wright brothers changed their minds. In 1901 their glider did not fly the way they expected, so they built a wind tunnel. This shows that changing your mind can lead to success. Many scientists also change their theories.", "como a faixa de 2 pontos: alguma evidência específica, explicação simplista, uma generalidade")}
      ${bq("The Wright brothers succeeded by abandoning their own conclusions. When their 1901 glider lifted far less than the published tables predicted, they built a wind tunnel that fall and tested about two hundred wing shapes. On December 17, 1903, they flew. Their inconsistency led to success.", "como a faixa de 3 pontos: evidência específica; comentário fraco")}
      ${bq("The Wright brothers succeeded by abandoning their own conclusions. When their 1901 glider lifted far less than the published tables predicted, they built a wind tunnel that fall and tested about two hundred wing shapes. On December 17, 1903, they flew. What carried them was not loyalty to a plan but loyalty to a method: they were consistent about testing and inconsistent about results. Emerson’s “foolish” consistency is the second kind, holding a conclusion after the evidence has turned against it. The useful kind is a commitment to how you decide, which is why stubbornness is not the same as principle.", "como a faixa de 4 pontos: evidência específica, explicada de forma consistente, ligada à linha de raciocínio")}
      <p>Cada revisão faz uma coisa: troca o geral pelo específico, depois corta o resumo, depois explica o que a evidência prova e como ela faz a tese avançar.</p>`,
    cam: { target: [ST.bands + 9.15, 2.0, 0], az: -10, el: 12, dist: 40 }, lit: 'band4', look: {}, scene: 'bands',
    fig: "Revisado para chegar lá",
  },
  {
    kicker: "Q3 · linha C da rubrica", title: "Sofisticação", sub: "complexidade, contexto e um estilo que trabalha",
    body: `
      <p class="lede">A linha C vale um ponto: “Demonstrates sophistication of thought and/or a complex understanding of the rhetorical situation.” É o ponto mais difícil da rubrica, e as regras de decisão listam quatro maneiras de ganhá-lo.</p>
      <ol>${M.ROUTES.map(r => `<li>${r}</li>`).join('')}</ol>
      <p>A figura mostra as duas primeiras. O terreno do argumento se alarga num <b>contexto mais amplo</b>, e outras posições se erguem ao redor. Depois duas forças puxam o telhado de lados opostos, e ele as sustenta: uma <b>tensão</b>, explorada em vez de ignorada.</p>
      <p>O que <i>não</i> ganha o ponto, nos exemplos das próprias regras:</p>
      <ul>
        <li>generalizações amplas oferecidas como contexto: “In a world where …”, “Since the beginning of time …”;</li>
        <li>apenas insinuar outros argumentos: “While some may argue that …”, “Some people say …”;</li>
        <li>frases ou vocabulário complicados que não melhoram o argumento.</li>
      </ul>
      <p>E o ponto é “awarded only if the sophistication of thought or complex understanding is part of the student’s argument, not merely a phrase or reference.” Uma frase inteligente na conclusão não basta. Planeje isso: escolha uma tese com uma tensão real dentro dela (a simplicidade nos liberta, mas algumas obrigações não podem ser cortadas), deixe cada parágrafo de desenvolvimento testá-la e termine no que o argumento implica para além do enunciado, ou onde ele deixa de ser verdadeiro.</p>`,
    cam: { target: [ST.context, 2.4, 0], az: -6, el: 18, dist: 52 }, lit: 'context', look: {}, scene: 'context',
    fig: "O argumento em seu contexto",
  },
  {
    kicker: "Q3 · introduções e conclusões", title: "Introduções e conclusões", sub: "entrar e sair, com o tempo contado",
    body: `
      <p class="lede">Under time, the introduction’s job is to put the thesis where the reader sees it; the conclusion’s is to say why it matters. Neither needs more than a few sentences.</p>
      <p>An <b>introduction</b> “introduces the subject … to the audience” and “may present the argument’s thesis,” orienting the reader with “quotations, intriguing statements, anecdotes, questions, statistics, data, contextualized information, or a scenario”. For Question 3: one or two sentences that frame the prompt’s idea in your own terms (not a restatement), then the thesis.</p>
      <p>A <b>conclusion</b> “brings the argument to a unified end” and may explain “the significance of the argument within a broader context,” make connections, call the audience to act, propose a solution, explain implications, or connect to the introduction. Summary alone wastes it. The question to answer is <i>so what?</i></p>
      <p>The figure lays the essay out as five sheets: a short introduction carrying the thesis (red), three body paragraphs joined by the line of reasoning, and a conclusion that returns to the thesis and points outward (blue).</p>
      <ul>
        <li>Skip the dictionary definition and “Since the dawn of time.”</li>
        <li>If time runs short, write a one-sentence conclusion rather than leave the last body paragraph unfinished: Row B rewards evidence and commentary, not length of conclusion.</li>
        <li>Transitions between paragraphs show how each claim follows from the last: <i>Even so</i>, <i>The same is true</i>, <i>More telling still</i>.</li>
      </ul>`,
    cam: { target: [ST.essay + 0.5, 2.8, 0], az: -8, el: 10, dist: 46 }, lit: 'intro', look: {}, scene: 'essay',
    fig: "Entrar, atravessar e sair",
  },
  {
    kicker: "Q3 · uma redação de exemplo", title: "Uma redação de exemplo completa", sub: "sobre o “Simplify, simplify” de Thoreau",
    body: `
      <p class="lede">An Atlas-written essay of the kind a strong student can write in forty minutes, on the prompt from this chapter.</p>
      ${bq(PROMPT_T, "o enunciado (escrito pelo Atlas)")}
      <blockquote>
        <p>Thoreau went to Walden Pond to front what he called “only the essential facts of life,” and the advice he brought back, “Simplify, simplify,” sounds like a call to own less and do less. But the people who have simplified well did not end up with emptier lives; they ended up with fuller attention. Simplifying is worth it only when what we cut makes room for something that matters more, a test that many of our simplifications fail.</p>
        <p>Thoreau’s own experiment shows that simplicity was a means, not an end. He lived at the pond, by his own count, “two years and two months,” and then returned to town. Even in the woods he could not escape obligation: near the end of his first summer he was jailed for refusing to pay a tax to a state that, he wrote, “buys and sells men, women, and children.” Clearing away a hundred small details did not free him from the one large one; it let him see it. A man who needs little cannot easily be threatened with losing it, so his simple life made his refusal possible.</p>
        <p>Benjamin Franklin simplified the other way, by adding rather than removing, and his example shows that the test is purpose, not quantity. In his <i>Autobiography</i> he describes “a little book” with a page for each of thirteen virtues, ruled in red ink into a column for each day, and he gave “a week’s strict attention” to one virtue at a time. That is more detail, not less. Yet it simplified his days, because it turned a vague ambition, to be good, into one task a week. What makes an act simplifying is not how much it removes but whether it points attention at what matters.</p>
        <p>The same test explains why so many modern simplifications fail. Last spring I deleted every app on my phone except messages and a calendar, and for two weeks I felt lighter. Then I noticed I was spending the saved hours on the same feeds in a browser. I had cut the icons, not the habit, and nothing had filled the space. When I later quit one of my two clubs to take a weekend job my family needed, the cut held, because it had a purpose. Some will say that calm is valuable for its own sake. There is truth in that: rest is something that matters. But rest is exactly what a good cut makes room for, so the objection passes the test rather than escaping it.</p>
        <p>“Simplify, simplify” is half of an instruction. The other half, which Thoreau’s life supplies and his slogan leaves out, is <i>for the sake of what?</i> The question matters more now that simplicity is sold to us as another app or a tidier planner. Each promises less; the honest test is whether it gives us more of what we would choose to attend to.</p>
      </blockquote>
      <p>Its quotations are verbatim: Walden’s opening chapter, “Economy,” gives the two years and two months, and “The Village” the jailing; Franklin’s book of virtues and its weekly plan are in his <i>Autobiography</i>.<!-- https://www.gutenberg.org/cache/epub/205/pg205.txt · https://www.gutenberg.org/cache/epub/20203/pg20203.txt --></p>`,
    cam: { target: [ST.essay + 0.5, 2.6, 0], az: 10, el: 14, dist: 48 }, lit: 'body', look: {}, scene: 'essay',
    fig: "Uma redação inteira",
  },
  {
    kicker: "Q3 · pontuando o exemplo", title: "O exemplo, pontuado linha por linha", sub: "tese, evidência e comentário, sofisticação",
    body: `
      <p class="lede">O exemplo ganha ${M.SAMPLE_TOTAL} de ${M.MAX}. A figura soma os pontos uma linha de cada vez.</p>
      <p><b>Linha A, ${M.SAMPLE.A} de ${row('A').max}.</b> A última frase da introdução assume uma posição defensável e qualificada: simplificar vale a pena <i>only when</i> o que se corta abre espaço para algo que importa mais. Não é uma repetição do enunciado, nem os dois lados, nem um fato óbvio. Um leitor razoável poderia discordar.</p>
      <p><b>Linha B, ${M.SAMPLE.B} de ${row('B').max}.</b> Toda afirmação tem evidência específica: os dois anos e dois meses de Thoreau e sua noite na cadeia (história e leitura), o livro de treze virtudes de Franklin (leitura), os aplicativos apagados e o clube abandonado (experiência pessoal). O comentário explica de forma consistente o que cada exemplo prova (“a man who needs little cannot easily be threatened with losing it”; “not how much it removes but whether it points attention at what matters”). As afirmações formam uma linha de raciocínio: a simplicidade como meio (Thoreau), o teste é o propósito (Franklin), o teste explica os fracassos (experiência). Cada parágrafo abre ligando-se ao anterior.</p>
      <p><b>Linha C, ${M.SAMPLE.C} de ${row('C').max}.</b> A redação explora uma tensão do começo ao fim, e não uma vez só: Thoreau e Franklin simplificam em direções opostas, e a redação os resolve com um único teste. Ela concede e rebate uma objeção real (a calma por si mesma) em vez de apenas insinuar uma. E a conclusão situa o argumento num contexto mais amplo, a simplicidade vendida como produto, o que é uma implicação, não uma generalização ampla. A sofisticação faz parte do argumento, não de uma única expressão.</p>
      <p>O que custaria pontos: tire o comentário do parágrafo de Franklin e a linha B cai para 3; troque a tese por “Simplifying has pros and cons” e a linha A fica em 0, embora a linha B continue sendo pontuada; corte a concessão e o contraste com Franklin e a linha C fica improvável.</p>`,
    cam: { target: [ST.score, 3.0, 0], az: -6, el: 10, dist: 40 }, lit: 'rowB', look: {}, scene: 'score',
    fig: "Seis de seis, linha por linha",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const bandFacts = b => () => [['points', `${b.pts} de 4`], ['evidence', b.evidence], ['commentary', b.commentary]];
const BP = Object.fromEntries(M.BANDS.map((b, i) => [`band${i}`, { text: `Linha B em ${b.pts}: ${b.pts === 0 ? "a tese está caída no chão; nada a sustenta" : b.pts === 1 ? "bases ocas, fustes em toco: evidência geral, resumida" : b.pts === 2 ? "uma afirmação bem feita, as outras não: o telhado se inclina" : b.pts === 3 ? "bases sólidas em toda parte, o comentário de uma afirmação é curto" : "toda afirmação sobre evidência específica, todas as colunas chegando ao topo"}.`, facts: bandFacts(b) }]));
const rowFacts = k => s => { const n = M.scoreN(M.U(s, 'score')), r = row(k); const before = k === 'A' ? 0 : k === 'B' ? M.SAMPLE.A : M.SAMPLE.A + M.SAMPLE.B; return [['row', `${r.key}: ${r.name}`], ['skills', r.skills], ["o exemplo ganha", `${Math.min(Math.max(n - before, 0), M.SAMPLE[k])} of ${r.max}`]]; };
export const PLATES = {
  ground: { text: "O enunciado: o tema específico é o terreno sobre o qual todo o argumento se apoia. Construa fora dele e a redação não responde ao enunciado.", facts: () => [["redação fixa", `${M.STABLE} …`]] },
  evidence: { text: "Evidência: as bases. Fatos, exemplos, detalhes e experiências específicos, cada um sob uma afirmação.", facts: () => [['kinds', "leitura, história, atualidades, observação, experiência"]] },
  claims: { text: "Afirmações: as colunas, uma por parágrafo de desenvolvimento. Cada uma é um motivo pelo qual a tese é verdadeira, e cada uma precisa da sua própria evidência.", facts: () => [['typical', 'three']] },
  thesis: { text: "A tese: o telhado, a posição que a redação inteira defende. A linha A pede apenas que ela seja defensável e responda ao enunciado.", facts: () => [["Linha A", `0–${row('A').max}`]] },
  counter: { text: "Um contra-argumento: o caso mais forte contra a tese, que a empurra por um lado.", facts: s => [['now', M.windStep(M.U(s, 'building'))]] },
  rebuttal: { text: "A réplica: ela concede o que é verdade na objeção e responde ao resto, escorando a tese.", facts: () => [['moves', "conceder · rebater · refutar"]] },
  sheet: { text: "O enunciado: uma introdução e, depois, a frase única da tarefa.", facts: () => [['task', "argue your position: uma afirmação, sustentada com evidência"]] },
  pintro: { text: "A introdução muda todo ano: uma citação e o seu autor, um conceito ou o contexto de uma questão.", facts: s => [['now', M.PROMPTS[M.turn(s, 'prompt', M.PROMPTS.length).k].kind]] },
  stable: { text: "A redação fixa, igual em todo enunciado da Questão 3.", facts: () => [['text', `${M.STABLE} [specific subject].`]] },
  slot: { text: "O tema específico: a parte entre colchetes e aquilo sobre o qual a tese precisa assumir uma posição.", facts: s => [['now', M.PROMPTS[M.turn(s, 'prompt', M.PROMPTS.length).k].subject]] },
  subject: { text: "O tema, palavra por palavra. A maioria das suas palavras não precisa de definição.", facts: () => [['subject', M.WORDS.join(' ')]] },
  terms: { text: "Os termos-chave: as palavras cujo significado a sua posição decide.", facts: () => Object.keys(M.OPEN).map(k => [k, M.OPEN[k].join(' ')]) },
  questions: { text: "As perguntas que um termo-chave suscita. As suas respostas viram a tese e os seus limites.", facts: () => Object.values(M.OPEN).flat().map(q => ['', q]) },
  claimsA: { text: "Afirmações sobre as suas evidências, prontas para sustentar uma tese, se houver uma.", facts: () => [['claims', '3']] },
  candidate: { text: "A tese em teste. Só uma posição defensável permanece nas colunas.", facts: s => { const t = M.THESES[M.turn(s, 'roofs', M.THESES.length).k]; return [['thesis', `“${t.text}”`], ["Linha A", t.verdict]]; } },
  drawers: { text: "Cinco gavetas de evidências. A Questão 3 não tem fontes: estas são as suas.", facts: s => { const sc = M.SOURCES[M.turn(s, 'sources', M.SOURCES.length).k]; return [['drawer', sc.name], ['example', sc.ex]]; } },
  pile: { text: "A sua evidência, reunida antes de escrever: o bastante para três afirmações, de mais de um tipo.", facts: s => [['gathered', `${Math.min(M.turn(s, 'sources', M.SOURCES.length).k + 1, M.SOURCES.length)} of ${M.SOURCES.length}`]] },
  solid: { text: "Evidência específica: pode ser verificada, por isso se sustenta.", facts: () => [['example', M.SPEC.specific]] },
  hollow: { text: "Evidência geral: não pode ser verificada, por isso racha sob a dúvida do leitor.", facts: () => [['example', M.SPEC.general]] },
  claimL: { text: "Uma afirmação sobre evidência específica.", facts: () => [['holds', 'yes']] },
  claimR: { text: "A mesma afirmação sobre evidência geral.", facts: s => [['holds', M.footU(M.U(s, 'footing')).crack > 0.5 ? "não: afunda" : "ainda não carregado"]] },
  load: { text: "A dúvida do leitor: a carga que toda afirmação precisa suportar. O leitor da AP é instruído, justo e não convencido.", facts: () => [['reader', "cético, não hostil"]] },
  clock: { text: `Cerca de ${E.per} minutos por redação, divididos aproximadamente em ${P.map(p => `${p.min} ${p.name}`).join(' · ')}.`, facts: s => { const m = M.planMin(M.U(s, 'plan')); return [['minute', `${m.toFixed(1)} of ${M.PLAN_MIN}`], ['now', M.planStep(m)]]; } },
  plan: { text: "O plano: uma tese, três afirmações numa ordem que constrói, uma evidência sob cada uma.", facts: () => [['time', `${P[0].min} minutes`]] },
  draft: { text: "A redação, escrita a partir do plano: introdução, três parágrafos de desenvolvimento, conclusão; depois uma releitura.", facts: () => [['paragraphs', `${M.PARTS.length}`]] },
  evid: { text: "A evidência do parágrafo: um exemplo específico.", facts: () => [['example', M.SPEC.specific]] },
  claim: { text: "A afirmação: a primeira frase do parágrafo, um motivo pelo qual a tese se sustenta.", facts: () => [['not', "um fato, um assunto ou um resumo"]] },
  commentary: { text: "Comentário: como e por que a evidência prova a afirmação, e o que a afirmação acrescenta à tese.", facts: s => [['now', M.colStep(M.U(s, 'column'))]] },
  share: { text: "A parte do parágrafo na tese: o que ele carrega depois que o comentário está no lugar.", facts: () => [["transportado por", "o comentário"]] },
  nocomment: { text: "Evidência e uma afirmação sem comentário entre elas: o leitor fica com a tarefa de fazer a ligação, e em geral não faz.", facts: () => [["Linha B", "resumo, não explicação"]] },
  claimsQ: { text: "As afirmações: o que a evidência de fato consegue sustentar.", facts: () => [['claims', '3']] },
  qthesis: { text: "A tese, tão larga quanto as suas afirmações: qualificada com modificadores de alcance e de condição.", facts: () => [['qualified', M.QUAL.qualified]] },
  overhang: { text: "O exagero: palavras absolutas que prometem mais do que a evidência sustenta.", facts: () => [['absolute', M.QUAL.absolute]] },
  marker: { text: "A faixa em leitura. A linha B pontua a redação inteira, de 0 a 4.", facts: s => { const b = M.BANDS[M.turn(s, 'bands', M.BANDS.length).k]; return [['points', `${b.pts}`], ['evidence', b.evidence], ['commentary', b.commentary]]; } },
  ...BP,
  context: { text: "O contexto mais amplo: o que o argumento implica para além do enunciado e onde estão os seus limites.", facts: () => [["Linha C", `0–${row('C').max}`]] },
  yours: { text: "O seu argumento: a tese sobre as suas afirmações, agora uma voz entre outras.", facts: () => [['claims', '3']] },
  others: { text: 'Other positions: “effectively entering into an ongoing conversation about a subject means engaging the positions that have already been considered and argued about”.', facts: () => [['engage', "conceder, rebater, refutar"]] },
  tension: { text: "Uma tensão: duas coisas verdadeiras ao mesmo tempo, puxando em sentidos opostos, exploradas ao longo da redação em vez de nomeadas uma só vez.", facts: () => [['example', "a simplicidade nos liberta; algumas obrigações não podem ser cortadas"]] },
  intro: { text: "A introdução: enquadre a ideia nos seus próprios termos e depois apresente a tese.", facts: () => [['length', "duas a quatro frases"]] },
  body: { text: "Os parágrafos de desenvolvimento: afirmação, evidência específica, comentário, cada um construindo sobre o anterior.", facts: () => [['count', "3, em geral"]] },
  conclusion: { text: "A conclusão: a tese, ampliada, e por que ela importa para além do enunciado.", facts: () => [['answers', "e daí?"]] },
  links: { text: "A linha de raciocínio: transições que mostram como cada afirmação decorre da anterior.", facts: () => [['examples', "even so · the same is true · more telling still"]] },
  rowA: { text: "Linha A: uma tese que responde ao enunciado com uma posição defensável.", facts: rowFacts('A') },
  rowB: { text: "Linha B: evidência específica para cada afirmação, explicada de forma consistente, numa linha de raciocínio.", facts: rowFacts('B') },
  rowC: { text: "Linha C: sofisticação de pensamento ou compreensão complexa da situação retórica.", facts: rowFacts('C') },
};
