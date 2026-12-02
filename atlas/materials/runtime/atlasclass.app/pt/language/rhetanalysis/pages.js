// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. The passage is Roosevelt's own words (source in model.js); the
// prompt, theses, paragraphs and the sample essay are written for Atlas and the pages say so. Rubric wording is the
// College Board's scoring rubric for Question 2 (effective Fall 2019) and the CED (effective Fall 2024).
import * as M from './model.js';
import { ST } from './world.js';

const { EXAM, ROWS, SENT, CHOICES, MOVES, BODIES, THESES, CHAIN, BANDS, ESSAY, SCORE, TRAPS } = M;
// a quotation set off like an equation, with its source
const q = (t, who) => `<blockquote style="border-left: 1px solid var(--mid); margin: 0 0 14px; padding-left: 14px; font: 17px/1.45 var(--serif); color: var(--strong)">${t}${who ? `<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span>` : ''}</blockquote>`;
// a student's (Atlas-written) writing, set as a draft
const draft = (t, who = "escrita para o Atlas") => `<div style="border: 1px dashed var(--faint); border-radius: 8px; padding: 10px 14px; margin: 0 0 14px; font: 16px/1.5 var(--serif); color: var(--strong)">${t}<br><span style="font: 11px var(--mono); color: var(--muted)">${who}</span></div>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const stable = M.PROMPT_STABLE.replace(/\[[^\]]+\]/g, m => `<i>${m}</i>`);
const tasks = `<ul>${M.PROMPT_TASKS.map(t => `<li>${t}</li>`).join('')}</ul>`;
const passage = `<ol class="passage">${SENT.map((s, i) => `<li${i && s.p !== SENT[i - 1].p ? ' class="pp"' : ''}>${s.text}</li>`).join('')}</ol>`;
const prompt = `${q(`${M.BACKGROUND} ${M.TASK}`, "uma proposta da Question 2 escrita para o Atlas")}<p>In your response you should do the following:</p>${tasks}`;
const range = m => `${m.a}–${m.b}`;
const pts = n => `${n} ${n === 1 ? 'point' : 'points'}`;
const B = k => BANDS[k];
const pace = M.PACE.reduce((a, p) => a + p[1], 0);

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "O ensaio de análise retórica", sub: "Question 2: o que um autor faz e por quê",
    body: `
      <p class="lede">Question 2 hands you a passage of nonfiction, ${EXAM.words[0]} to ${EXAM.words[1]} words long, and asks what choices its writer made and why those choices work on the people the writer was addressing.</p>
      <p>The figure lays a whole passage on the table: the opening of Franklin D. Roosevelt’s first inaugural address, ${M.WORDS} words in ${SENT.length} sentences, one grey bar for each stretch of a line. A reader’s highlighter lights one choice at a time in red. Then two blue threads run from it, one to the writer’s purpose and one to the audience.</p>
      <p>A <b>rhetorical analysis</b> is an essay about those threads. Highlighting is only where it starts. The points come from explaining how each choice serves the writer’s purpose with that audience.</p>
      ${tbl(['row', 'scores', 'points'], ROWS.map(r => [r.key, r.name.toLowerCase(), `0–${r.max}`]))}
      <p>The essay is worth ${EXAM.points} points. The three essays of Section II share ${EXAM.section}, including a ${EXAM.reading}-minute reading period, and make up ${EXAM.weight}% of the exam score. About ${EXAM.minutes} minutes per essay is the recommended pace.</p>
      <p>This chapter follows the essay in the order you write it: the prompt, the situation, the choices, a thesis, a plan, evidence and commentary, each rubric row, and a full sample essay on the Roosevelt passage, scored row by row. It puts to work the skills of Chapters 1 to 4: the rhetorical situation, introductions and conclusions, claims and theses, the line of reasoning and commentary, and style.</p>`,
    cam: { target: [ST.strip + 3.2, 0.6, 0.4], az: -12, el: 44, dist: 64 }, lit: 'choice', look: {}, scene: 'strip',
    fig: "Uma escolha e para que ela serve",
  },
  {
    kicker: "Q2 · a proposta", title: "O enunciado", sub: "texto fixo e a linha que vem antes",
    body: `
      <p class="lede">Toda proposta da Question 2 usa as mesmas palavras. Só mudam, de ano para ano, as partes entre colchetes.</p>
      ${q(`<i>[Background on the rhetorical situation].</i> ${stable}`, "texto fixo da proposta, CED de AP English Language")}
      <p>Abaixo dela vêm cinco tarefas, iguais todos os anos:</p>
      ${tasks}
      <p>A linha antes de “Read the passage carefully” é o <b>contexto</b> (background): uma ou duas frases sobre quem escreveu o texto, quando, para quem e em que ocasião. Trate-o como evidência. Ele entrega a situação retórica antes de você ler uma palavra do texto, e espera-se que você o use. Aqui está uma proposta para o texto deste capítulo:</p>
      ${q(`${M.BACKGROUND} ${M.TASK}`, "uma proposta da Question 2 escrita para o Atlas")}
      ${tbl(["do contexto", ''], M.FACTS.map(f => [f.name, f.val]))}
      <p>Leia também com atenção o fim da frase da tarefa. “To convey his message about the crisis” diz a que toda escolha precisa estar ligada. Algumas propostas nomeiam a mensagem de forma explícita, como o exemplo da CED: “to convey her message that perseverance can make a difference.” Uma tese que apenas repete essa expressão repete a proposta. A sua precisa dizer como o autor chega lá.</p>
      <p>Uma forma de usar os ${pace} minutos:</p>
      ${tbl(['step', 'minutes'], M.PACE.map(p => [p[0], p[1]]))}
      <p>A figura ilumina em vermelho a linha de contexto. Seus quatro fatos se soltam do cartão um a um e se assentam no quadro da situação retórica.</p>`,
    cam: { target: [ST.prompt + 1.2, 0.4, 0.2], az: -6, el: 50, dist: 46 }, lit: 'background', look: {}, scene: 'prompt',
    fig: "A linha de contexto, lida como evidência",
  },
  {
    kicker: "Q2 · a situação retórica", title: "Ler a situação", sub: "exigence, público, propósito, contexto",
    body: `
      <p class="lede">Antes de procurar escolhas, leia o texto uma vez para entender a sua situação. Uma escolha só pode ser explicada em relação a ela.</p>
      <p>A <b>situação retórica</b> de um texto é o conjunto formado por sua exigence, propósito, público, autor, contexto e mensagem.</p>
      <ul>
        <li>A <b>exigence</b> (a urgência que leva a escrever) é o que motiva o autor a escrever, e a escrever agora.</li>
        <li>O <b>propósito</b> é o que o autor espera alcançar. Um texto pode ter mais de um.</li>
        <li>O <b>público</b> (audience) tem crenças, valores, necessidades e experiências, compartilhados e individuais.</li>
        <li>O <b>contexto</b> é o tempo, o lugar e a ocasião.</li>
      </ul>
      ${tbl(['', "Roosevelt, 1933"], [['writer', M.SITUATION.writer], ['audience', M.SITUATION.audience], ['exigence', M.SITUATION.exigence], ['purpose', M.SITUATION.purpose], ['context', M.SITUATION.context]])}
      <p>Procure o propósito no próprio texto, não só na proposta. Roosevelt o declara duas vezes. Ele está “convinced that you will again give that support to leadership” (frase 7) e termina: “This Nation asks for action, and action now” (frase ${SENT.length}). Tudo o que está no meio pode ser lido como preparação desse pedido.</p>
      <p>Depois pergunte no que este público acredita, o que teme e do que precisa. Os autores escolhem com essa imagem em mente. Os ouvintes de Roosevelt tinham perdido poupanças e empregos, desconfiavam dos bancos e já tinham ouvido líderes prometerem recuperação. Precisavam de honestidade antes de poderem aceitar a esperança. Essa única frase sobre o público explicará quase todas as escolhas do texto.</p>
      <p>Na figura, a exigence sobe em vermelho do solo do contexto. O autor responde com uma mensagem e, quando ela chega ao público, o propósito aparece acima dele em azul.</p>`,
    cam: { target: [ST.situation, 1.2, 0.2], az: -10, el: 26, dist: 44 }, lit: 'exigence', look: {}, scene: 'situation',
    fig: "Quem, para quem, por que agora",
  },
  {
    kicker: "Q2 · escolhas", title: "Escolhas, não recursos", sub: "nomeie o que o autor faz e por quê",
    body: `
      <p class="lede">Uma <b>escolha retórica</b> é qualquer decisão que um autor toma para alcançar um público: o que incluir, em que ordem, com que palavras e com que tipo de frase. O seu ensaio diz o que o autor faz e por quê.</p>
      <ul>
        <li><b>Evidências e exemplos</b>: fatos, anedotas, um catálogo de detalhes, uma alusão a um texto que o público conhece.</li>
        <li><b>Comparações</b>: símiles, metáforas, analogias e anedotas, que só funcionam se o público as compartilha e as entende.</li>
        <li><b>Diction e syntax</b> (escolha de palavras e estrutura das frases): moldam como o público vê o autor.</li>
        <li><b>Métodos de desenvolvimento</b>: narração, causa e efeito, comparação e contraste, definição, descrição.</li>
        <li><b>Organização</b>: o que vem primeiro, o que se guarda para depois, onde o texto vira.</li>
      </ul>
      <p>O erro comum é a caça a recursos: “Roosevelt uses anaphora, metaphor and pathos.” Um rótulo sozinho não explica nada. A descrição da rubrica para um ensaio de 1 ponto é a de um que menciona “rhetorical choices with little or no explanation.” Dê o nome do recurso se o souber, mas construa a frase sobre um verbo que diga o que o autor faz.</p>
      ${tbl(['sentence', 'Roosevelt…', "um rótulo, se quiser um", "por que funciona"], CHOICES.map(c => [c.n, c.name, c.device, c.why]))}
      <p>Verbos que descrevem escolhas: concede, cataloga, contrasta, redefine, culpa, alude, adia, repete, elogia, ridiculariza, adverte, convida. Cada um leva direto a um “por quê”.</p>
      <p>A figura percorre as cinco escolhas, uma a uma. Cada destaque levanta uma etiqueta vermelha com o que Roosevelt faz, e os fios azuis a ligam ao propósito e aos ouvintes dele.</p>`,
    cam: { target: [ST.strip + 1.6, 0.4, -0.6], az: -6, el: 52, dist: 50 }, lit: 'choice', look: {}, scene: 'strip',
    fig: "Cinco escolhas, uma de cada vez",
  },
  {
    kicker: "Q2 · linha A da rubrica", title: "Uma tese que analisa escolhas", sub: "Linha A: um ponto e o que o garante",
    body: `
      <p class="lede">A Linha A vale um ponto, para uma resposta que “responds to the prompt with a defensible thesis that analyzes the writer’s rhetorical choices.”</p>
      <p>As regras de decisão da rubrica dizem que uma tese não ganha o ponto se:</p>
      <ul>
        <li>apenas repete a proposta;</li>
        <li>não trata das escolhas retóricas do autor;</li>
        <li>descreve ou repete o texto em vez de fazer uma afirmação que exija defesa.</li>
      </ul>
      <p>E ela é generosa em todo o resto. A tese pode ter mais de uma frase, se as frases estiverem próximas. Pode aparecer em qualquer lugar do ensaio. Precisa ser defensável: o texto deve conter pelo menos alguma evidência que a sustente. Não precisa antecipar a estrutura do ensaio nem listar os seus pontos, e garante o ponto mesmo que o resto do ensaio não a sustente bem.</p>
      ${tbl(["tese (escrita para o Atlas)", "Linha A"], [...THESES.map(t => [t.text, t.ok ? `1: ${t.why}` : `0: ${t.why}`]), ["Roosevelt uses ethos, pathos, and logos to convey his message.", "0: nomeia categorias, mas não o que Roosevelt faz nem por quê"]])}
      <p>A tese que garante o ponto faz três coisas: nomeia o que o autor faz (admite as perdas e depois transfere a culpa), nomeia o propósito a que essas escolhas servem (confiança e depois apoio) e nomeia o público (uma nação assustada). Uma forma prática: <i>By [doing what], [the writer] [achieves what] with [whom].</i></p>
      <p>Na figura, uma tese precisa se apoiar em dois postes, uma escolha e um propósito. A repetição da proposta não se apoia em nenhum e cai. O resumo alcança só o propósito e tomba. A tese analítica abrange os dois e fica de pé.</p>`,
    cam: { target: [ST.thesis, 2.8, 0], az: -6, el: 14, dist: 40 }, lit: 'thesisplank', look: {}, scene: 'thesis',
    fig: "Uma tese se apoia numa escolha e num propósito",
  },
  {
    kicker: "Q2 · organização", title: "Organizar o ensaio", sub: "pelo movimento do texto ou por escolha",
    body: `
      <p class="lede">Dois planos funcionam bem. Escolha um antes de escrever o primeiro parágrafo de desenvolvimento.</p>
      <p><b>Pelo movimento do texto.</b> Siga o texto em ordem, com um parágrafo de desenvolvimento para cada etapa, e explique por que cada passo prepara o seguinte. O texto de Roosevelt se move em cinco etapas:</p>
      ${tbl(['sentences', "Roosevelt"], MOVES.map(m => [range(m), m.name]))}
      <p>Esse plano torna visível a linha de raciocínio, porque a ordem do ensaio espelha a do próprio texto. As transições quase se escrevem sozinhas: “Having admitted the losses, Roosevelt next explains who caused them.”</p>
      <p><b>Por escolha.</b> Dê a cada parágrafo uma escolha e reúna os exemplos dela ao longo do texto: ${BODIES.choice.map(b => `${b.name} (frases ${b.s.join(', ')})`).join('; ')}. A rubrica permite isso; uma resposta pode acompanhar “multiple instances of the same rhetorical choice if each instance further contributes to the argument, purpose, or message.” O risco é uma lista de recursos sem linha de raciocínio entre eles. Termine cada parágrafo ligando a sua escolha à seguinte.</p>
      <p>De qualquer modo, cada parágrafo de desenvolvimento faz uma afirmação sobre uma escolha, a sustenta com evidência e a explica com comentário. Use transições para mostrar como uma afirmação leva à seguinte, não apenas que ela vem depois: “Having shown…”, “Only then…”, “That trust lets him…”, em vez de “Secondly.”</p>
      <p>A figura liga três parágrafos de desenvolvimento às frases que eles citam. Organizados pelo movimento, os fios seguem em ordem. Organizados por escolha, eles se abrem em leque pelo texto.</p>`,
    cam: { target: [ST.organize + 0.8, 0.6, 0], az: -4, el: 52, dist: 56 }, lit: 'bodies', look: {}, scene: 'organize',
    fig: "Dois planos para três parágrafos",
  },
  {
    kicker: "Q2 · evidência", title: "Evidência: citações curtas e incorporadas", sub: "uma afirmação e as palavras que a provam",
    body: `
      <p class="lede">Na Question 2, a sua evidência são as próprias palavras do texto. Cite com brevidade e construa cada citação dentro da sua própria frase.</p>
      <ul>
        <li><b>Cite as palavras que carregam a escolha</b>: algumas palavras, uma expressão, no máximo uma oração. Citações longas expulsam o comentário, e é no comentário que estão os pontos.</li>
        <li><b>Incorpore</b> a citação para que ela faça parte da gramática da sua frase, como fazem os autores quando integram o material de uma fonte às próprias ideias.</li>
        <li><b>Cite com exatidão.</b> Marque as palavras que omite com reticências ( … ) e as que altera com colchetes [ ].</li>
        <li><b>Diga onde</b>, se ajudar o leitor: “in sentence 10,” “in the second paragraph.”</li>
      </ul>
      ${draft("Roosevelt says this: “We are stricken by no plague of locusts.” This is a metaphor.", "uma citação solta (escrita para o Atlas)")}
      ${draft("By insisting that the nation is “stricken by no plague of locusts,” Roosevelt rules out the idea that the Depression is a natural disaster, one his listeners could only wait out.", "uma citação incorporada (escrita para o Atlas)")}
      <p>A primeira frase para na citação e acrescenta um rótulo. A segunda escolhe ${M.EMBED_WORDS} palavras, mantém a frase como sua e já está a meio caminho do comentário.</p>
      <p>Evidência específica é aquela cuja redação importa. Os ensaios de 3 e 4 pontos da rubrica “focus on the importance of specific words and details from the passage.” Cite “withered leaves” ou “money changers”, não um parágrafo inteiro, e depois diga por que essas palavras.</p>
      <p>Na figura, uma citação curta em vermelho cai num vão da sua frase e as palavras se fecham em torno dela. Uma longa pousa ao lado da frase e a interrompe.</p>`,
    cam: { target: [ST.evidence, 0.8, -0.6], az: -8, el: 34, dist: 36 }, lit: 'embed', look: {}, scene: 'evidence',
    fig: "Uma citação dentro da sua frase",
  },
  {
    kicker: "Q2 · comentário", title: "Comentário", sub: "escolha, efeito, propósito, público",
    body: `
      <p class="lede">O <b>comentário</b> (commentary) é o seu raciocínio: explica como uma evidência sustenta a sua afirmação e por que ela importa para a sua linha de raciocínio. Na análise retórica, esse raciocínio segue quatro elos.</p>
      ${tbl(['link', 'ask', "Roosevelt"], CHAIN.map(c => [c.name, c.ask, c.ex]))}
      <p>Juntos, os elos formam uma frase de análise (escrita para o Atlas):</p>
      ${draft("When Roosevelt insists that the nation is “stricken by no plague of locusts,” he rules out a disaster sent by nature, so that the crisis becomes a human failure that human action can repair: a hope his frightened, angry listeners can act on.")}
      <p>O comentário fraco para no primeiro elo:</p>
      <ul>
        <li>“This shows that things were bad.” Repete a citação com outras palavras.</li>
        <li>“This appeals to pathos.” Rotula o efeito sem dizer que sentimento, em quem, para quê.</li>
        <li>“This makes the reader want to keep reading.” Serve para qualquer texto já escrito.</li>
      </ul>
      <p>Palavras que carregam raciocínio: <i>so that, because, which lets him, by …ing, in order to, only after</i>. Se uma frase sua pudesse ser levada para um ensaio sobre outro texto, ela ainda não é comentário sobre este.</p>
      <p>Na figura, um fio azul é traçado da escolha ao seu efeito, ao propósito e aos ouvintes. Cada estação faz a sua pergunta quando o fio chega.</p>`,
    cam: { target: [ST.chain, 1.4, 0], az: -4, el: 22, dist: 46 }, lit: 'cpurpose', look: {}, scene: 'chain',
    fig: "Quatro elos do comentário",
  },
  {
    kicker: "Q2 · linha B da rubrica", title: "Linha B: evidência e comentário", sub: "quatro pontos, um parágrafo melhorado faixa a faixa",
    body: `
      <p class="lede">A Linha B vale até ${ROWS[1].max} pontos, o máximo da rubrica. Ela avalia o ensaio inteiro; aqui um parágrafo o representa, reescrito faixa acima (todos escritos para o Atlas).</p>
      ${tbl(['', 'evidence', 'commentary'], [['0', "repete a tese, reitera a informação dada ou é irrelevante", ''], ['1', "em sua maioria genérica", "resume a evidência; não explica como ela sustenta o argumento"], ['2', "alguma evidência específica e relevante", "explica parte dela, mas sem linha de raciocínio, ou com uma linha falha"], ['3', "evidência específica para todas as afirmações de uma linha de raciocínio", "explica parte dela; explica como pelo menos uma escolha contribui para o propósito"], ['4', "evidência específica para todas as afirmações de uma linha de raciocínio", "explica de forma consistente; explica como várias escolhas contribuem para o propósito"]])}
      ${draft(B(0).text, `${pts(B(0).pts)}: sem evidência, sem escolha`)}
      ${draft(B(1).text, `${pts(B(1).pts)}: resumo e um rótulo; a evidência é geral`)}
      ${draft(B(2).text, `${pts(B(2).pts)}: citações específicas, mas “pathos” e “emotional” explicam pouco`)}
      ${draft(B(3).text, `${pts(B(3).pts)}: uma escolha ligada ao propósito, numa linha de raciocínio`)}
      ${draft(B(4).text, `${pts(B(4).pts)}: a escolha explicada por seus detalhes e sua ordem, e ligada à afirmação seguinte`)}
      <p>Duas observações da rubrica. Um texto com erros gramaticais ou mecânicos que atrapalham a comunicação não pode ganhar o quarto ponto. E o quarto ponto exige várias escolhas, mas elas podem ser vários exemplos da mesma escolha, se cada um contribui para o propósito.</p>
      <p>A figura monta o parágrafo bloco a bloco: repetição em cinza, resumo, citações em vermelho, explicação, um laço azul com o propósito, um elo azul adiante. A coluna vermelha conta os pontos.</p>`,
    cam: { target: [ST.bands - 0.4, 1.4, 0], az: -8, el: 26, dist: 40 }, lit: 'para', look: {}, scene: 'bands',
    fig: "Um parágrafo, cinco faixas",
  },
  {
    kicker: "Q2 · linha C da rubrica", title: "Linha C: sofisticação", sub: "complexidade, contexto e um estilo vívido",
    body: `
      <p class="lede">A Linha C vale um ponto, para uma resposta que “demonstrates sophistication of thought and/or a complex understanding of the rhetorical situation.”</p>
      <p>A rubrica cita três modos de consegui-lo:</p>
      <ol>
        <li>explicar a importância ou a relevância das escolhas retóricas do autor, dada a situação retórica;</li>
        <li>explicar o propósito ou a função das complexidades ou tensões do texto;</li>
        <li>empregar um estilo consistentemente vívido e persuasivo.</li>
      </ol>
      <p>Ele não vai para um ensaio que apenas faz gestos. Aberturas genéricas (“Since the beginning of time…”) não contam. Nem insinuações de outros pontos de vista (“While some may argue…”), escolhas examinadas uma a uma sem suas relações, complexidades simplificadas demais ou linguagem complicada que não ajuda a análise. A sofisticação precisa fazer parte do argumento, não ser uma frase ou uma referência.</p>
      <p>O texto de Roosevelt tem uma <b>tensão</b> real. Ele precisa admitir “${M.TENSION.candor}” sem alimentar o medo que chama de verdadeiro inimigo da nação. Resolve isso com uma única afirmação, a de que a aflição “comes from ${M.TENSION.hinge}”: a má notícia é também uma boa notícia, porque uma falha de pessoas pode ser reparada por pessoas. Um ensaio que explica como as escolhas atuam juntas para manter esse equilíbrio fez as duas primeiras coisas da lista.</p>
      <p>Um contexto mais amplo ajuda quando explica uma escolha. O trecho prepara o pedido que Roosevelt faz perto do fim do discurso, de “${M.LATER.power}”. Um ouvinte que aceitou que a crise é uma emergência causada por pessoas está pronto para conceder esse poder.</p>
      <p>O estilo é o caminho mais difícil de planejar. Verbos precisos e frases claras que carregam a análise valem mais que vocabulário emprestado.</p>
      <p>Na figura, franqueza e confiança pendem de uma mesma viga. Ela balança e depois se nivela sobre a dobradiça, iluminada em vermelho: “${M.TENSION.hinge}.”</p>`,
    cam: { target: [ST.tension, 2.4, 0], az: -6, el: 14, dist: 36 }, lit: 'fulcrum', look: {}, scene: 'tension',
    fig: "Uma tensão, mantida",
  },
  {
    kicker: "Q2 · introdução e conclusão", title: "Introdução e conclusão", sub: "enquadre a análise e depois amplie-a",
    body: `
      <p class="lede">A introdução situa o texto na sua situação e enuncia a tese. A conclusão diz por que as escolhas importaram.</p>
      <p>Uma <b>introdução</b> apresenta o assunto e o autor ao público, pode apresentar a tese e pode orientar o leitor com contexto. Na Question 2, isso significa duas ou três frases, não um parágrafo de história:</p>
      <ol>
        <li>a situação, a partir do contexto e do texto: quem, quando, para quem, sob que pressão;</li>
        <li>o que tornou a tarefa difícil (aqui: o público já tinha ouvido promessas antes);</li>
        <li>a tese.</li>
      </ol>
      <p>Evite aberturas que serviriam para qualquer ensaio: definições de dicionário, “Throughout history…”, “In this essay I will…”.</p>
      <p>Uma <b>conclusão</b> leva o argumento a um fecho unificado. Pode explicar a importância do argumento num contexto mais amplo, fazer conexões ou explicar implicações. Um resumo dos parágrafos de desenvolvimento não acrescenta nada que o leitor não tenha acabado de ler. Use a conclusão para dar um passo atrás: o que as escolhas, juntas, realizam e por que essa situação exigia essas escolhas? É muitas vezes aí que uma ideia da Linha C se completa.</p>
      ${draft(ESSAY[0].text, "a introdução do ensaio-modelo (escrita para o Atlas)")}
      <p>A introdução do ensaio-modelo dá a data, o estado do público e a dificuldade em duas frases e depois a tese. A conclusão, nas próximas páginas, explica a tensão que as escolhas resolvem.</p>
      <p>A figura levanta os parágrafos do ensaio-modelo um de cada vez. A introdução e a conclusão enquadram o desenvolvimento, e seus fios também chegam ao texto.</p>`,
    cam: { target: [ST.essay + 1.4, 0.4, 0], az: -8, el: 48, dist: 58 }, lit: 'frame', look: {}, scene: 'essay',
    fig: "O quadro em torno do desenvolvimento",
  },
  {
    kicker: "Q2 · o texto", title: "O trecho", sub: "Roosevelt, 1933: uma proposta e o texto",
    body: `
      <p class="lede">Here is a full Question 2 task for this chapter. The prompt is written for Atlas; the passage is the opening of Roosevelt’s first inaugural address, ${M.WORDS} words in ${M.PARAS} paragraphs, numbered by sentence.</p>
      ${prompt}
      ${passage}
      <p style="font: 12px var(--mono); color: var(--muted)">Franklin D. Roosevelt, First Inaugural Address, March 4, 1933, from Inaugural Addresses of the Presidents of the United States (Senate Document 101-10), via the Avalon Project, Yale Law School.</p>
      <p>Before you read the sample essay, try it yourself: read the passage twice, mark three choices, and write a thesis.</p>`,
    cam: { target: [ST.strip + 1.8, 0.2, 0], az: 0, el: 62, dist: 66 }, lit: 'choice', look: {}, scene: 'strip',
    fig: "O texto, linha por linha",
  },
  {
    kicker: "Q2 · um ensaio-modelo", title: "Uma redação de exemplo", sub: "o texto de Roosevelt, analisado",
    body: `
      <p class="lede">A full response to the prompt on the previous page, written for Atlas: ${M.ESSAY_WORDS} words, an introduction, three body paragraphs that follow the passage’s movement, and a conclusion.</p>
      ${ESSAY.map(p => `<p style="font: 17px/1.5 var(--serif); color: var(--strong)">${p.text}</p>`).join('')}
      <p style="font: 11px var(--mono); color: var(--muted)">sample essay written for Atlas</p>
      <p>Notice what each body paragraph does first: it states a claim about what Roosevelt does (“begins by promising candor,” “turns to its cause,” “widens the blame into a moral lesson”). The quotations are short and inside the essay’s own sentences. Every paragraph ends by saying what the choice does for his purpose with his audience.</p>
      <p>In the figure each paragraph in turn lifts off the stack, and its threads run back to the sentences it quotes.</p>`,
    cam: { target: [ST.essay + 0.2, 0.4, 0], az: -4, el: 52, dist: 60 }, lit: 'body', look: {}, scene: 'essay',
    fig: "Toda citação tem um fio",
  },
  {
    kicker: "Q2 · o modelo pontuado", title: "O modelo, pontuado", sub: `linha por linha: ${SCORE.map(r => r.pts).join(' + ')} = ${M.TOTAL}`,
    body: `
      <p class="lede">O modelo ganha ${M.TOTAL} de ${EXAM.points} pontos. Eis o motivo, linha por linha, nos termos da rubrica.</p>
      ${tbl(['row', 'points', 'why'], SCORE.map(r => [r.row, `${r.pts} of ${ROWS.find(x => x.key === r.row).max}`, r.why]))}
      <p><b>Linha A.</b> A última frase da introdução nomeia duas escolhas (admitir as perdas, transferir a causa da natureza para os banqueiros), seu propósito (uma crise que o público “can correct”) e a resposta que busca (apoio a “action, and action now”). É defensável a partir do texto e não repete a proposta.</p>
      <p><b>Linha B.</b> Toda afirmação tem evidência específica: o catálogo de perdas de ${M.LOSSES} orações, o “plague of locusts”, os “money changers”. O comentário é consistente: cada citação é seguida do que ela faz (“rules out” um desastre natural, “separates himself from the optimists”) e de por que isso importa para este público. Os parágrafos de desenvolvimento formam uma linha de raciocínio, porque cada um parte do anterior (“Having admitted the damage…”, “Roosevelt then widens the blame…”). Várias escolhas são explicadas, então o quarto ponto é garantido.</p>
      <p><b>Linha C.</b> A conclusão explica uma tensão do texto, honestidade contra tranquilização, e como as escolhas a resolvem. A ideia não é um floreio final: os parágrafos de desenvolvimento a constroem, da franqueza à culpa e à restauração.</p>
      <p>O que baixaria a nota? Troque o comentário por rótulos (“This is a metaphor”) e a Linha B cai para 1 ou 2. Corte a tensão da conclusão e a Linha C provavelmente se perde, embora as Linhas A e B ainda pontuassem.</p>
      <p>A figura deixa cair os seis pontos nas suas linhas.</p>`,
    cam: { target: [ST.score + 0.4, 0.4, 0], az: -6, el: 46, dist: 42 }, lit: 'rowB', look: {}, scene: 'score',
    fig: "Seis pontos, linha por linha",
  },
  {
    kicker: "Q2 · armadilhas", title: "Armadilhas comuns", sub: "e a correção de cada uma",
    body: `
      <p class="lede">A maioria das notas baixas na Question 2 vem de um punhado de hábitos. Cada um parece análise e não é.</p>
      ${tbl(['trap', 'fix'], TRAPS.map(t => [t.name, t.fix]))}
      <ul>
        <li><b>Deriva para o resumo</b>: um parágrafo que reconta o texto em ordem (“Then he says…”) sem dizer o que a parte recontada faz. Comece todo parágrafo de desenvolvimento com um verbo para a escolha do autor.</li>
        <li><b>Caça a recursos</b>: três parágrafos sobre três termos. Os avaliadores premiam a função de uma escolha, não o seu nome.</li>
        <li><b>O efeito genérico</b>: “makes the reader think,” “grabs attention,” “creates an emotional appeal.” Nomeie o público e o que a escolha o faz acreditar ou fazer.</li>
        <li><b>A citação solta</b>: uma frase do texto largada sem nada seu em volta. Incorpore algumas palavras.</li>
        <li><b>O ensaio dos apelos</b>: um parágrafo para cada um de ethos, pathos e logos. Os apelos são efeitos das escolhas, não um roteiro para o ensaio.</li>
        <li>Também: discutir se o autor tem razão (a Question 2 pergunta como o texto funciona, não se você concorda); ignorar a linha de contexto; e ficar sem tempo antes do último parágrafo. Um ensaio terminado com três parágrafos de desenvolvimento curtos vence um inacabado com um primeiro parágrafo longo.</li>
      </ul>
      <p>A figura estende a linha de raciocínio como pedras de travessia do texto até a tese. Uma de cada vez, uma pedra-armadilha fica vermelha e afunda.</p>`,
    cam: { target: [ST.traps, 0.6, 0], az: -6, el: 26, dist: 42 }, lit: 'trap', look: {}, scene: 'traps',
    fig: "Pedras que parecem degraus",
  },
];

// live state for plates: the beat each scene is on
const ch = s => CHOICES[M.beat(s, 'strip', CHOICES.length).k];
const band = s => BANDS[M.beat(s, 'bands', BANDS.length).k];
const th = s => THESES[M.beat(s, 'thesis', 3).k];
const ep = s => ESSAY[M.beat(s, 'essay', ESSAY.length).k];
const tr = s => TRAPS[M.beat(s, 'traps', TRAPS.length).k];

export const PLATES = {
  passage: { text: `A abertura do primeiro discurso de posse de Roosevelt: ${M.WORDS} palavras em ${SENT.length} frases e ${M.PARAS} parágrafos, dispostas linha por linha. Cada barra cinza é um trecho de uma linha de texto.`, facts: () => [['delivered', "4 de março de 1933"], ['length', `${M.WORDS} words`], ["Textos da Question 2", `${EXAM.words[0]}–${EXAM.words[1]} palavras`]] },
  choice: { text: "A escolha agora destacada: o que Roosevelt faz e as palavras que fazem isso.", facts: s => { const c = ch(s); return [['sentence', `${c.n}`], ["Roosevelt", c.name], ["as palavras", `“${c.quote}”`], ['why', c.why]]; } },
  purpose: { text: "O propósito: o que o autor espera alcançar. Toda escolha do seu ensaio está ligada a ele.", facts: () => [['Roosevelt’s', M.SITUATION.purpose]] },
  audience: { text: "O público: os ouvintes cujas crenças, medos e necessidades o autor tem em mente.", facts: () => [['Roosevelt’s', M.SITUATION.audience]] },
  promptcard: { text: "O cartão da proposta. A frase da tarefa e os cinco itens são iguais todos os anos; os espaços entre colchetes, o autor e a mensagem, mudam.", facts: () => [['task', "analisar as escolhas retóricas"], ['changes', "contexto, autor, mensagem"]] },
  background: { text: "A linha de contexto: quem, quando, para quem e em que ocasião. É a situação retórica, entregue a você antes do texto.", facts: s => { const k = Math.min(M.FACTS.length - 1, Math.floor((M.U(s, 'prompt') - 0.06) / 0.16)); return M.FACTS.map((f, i) => [f.name, i <= k ? f.val : '…']); } },
  situationboard: { text: "A situação retórica, preenchida a partir do contexto antes de você ler o texto.", facts: () => M.FACTS.map(f => [f.name, f.val]) },
  context: { text: "O contexto: o tempo, o lugar e a ocasião em que o texto foi escrito ou proferido.", facts: () => [["Roosevelt", M.SITUATION.context]] },
  writer: { text: "O autor: quem fala e de que posição. Roosevelt fala como novo presidente, no dia em que assume o cargo.", facts: () => [["Roosevelt", M.SITUATION.writer]] },
  exigence: { text: "A exigence: o que leva o autor a escrever, e a escrever agora.", facts: () => [["Roosevelt", M.SITUATION.exigence]] },
  crowd: { text: "O público: crenças, valores, necessidades e experiências compartilhados e individuais, aos quais as escolhas do autor respondem.", facts: () => [["Roosevelt", M.SITUATION.audience]] },
  message: { text: "A mensagem: o que o texto diz ao seu público.", facts: () => [["Roosevelt", "a crise é real, feita por pessoas, e pode ser desfeita pela ação"]] },
  aim: { text: "O propósito: o que o autor espera que o texto realize. Um texto pode ter mais de um.", facts: () => [["Roosevelt", M.SITUATION.purpose]] },
  posts: { text: "No que se apoia uma tese da Linha A: pelo menos uma escolha retórica do autor e o propósito ou efeito a que ela serve.", facts: () => [["garante o ponto", "uma tese defensável que analisa as escolhas retóricas do autor"]] },
  thesisplank: { text: "A tese que está sendo testada contra a rubrica.", facts: s => { const t = th(s); return [['thesis', t.text], ["Linha A", t.ok ? "1 ponto" : "0 pontos"], ["porque ela", t.why]]; } },
  movements: { text: "O movimento do texto: cinco etapas, em ordem. Um ensaio pode segui-las, com um parágrafo por etapa.", facts: () => MOVES.map(m => [`sentences ${range(m)}`, m.name]) },
  bodies: { text: "Três parágrafos de desenvolvimento e as frases que cada um cita.", facts: s => { const w = M.orgW(M.U(s, 'organize')), o = w < 0.5 ? BODIES.movement : BODIES.choice; return [['organized', w < 0.5 ? "por movimento" : "por escolha"], ...o.map((b, i) => [`paragraph ${i + 1}`, `${b.name}: frases ${b.s.join(', ')}`])]; } },
  sentence: { text: "A sua frase. Suas palavras fazem a afirmação e o comentário; a citação fica dentro delas.", facts: () => [["suas palavras", "a afirmação e o comentário"], ["as do autor", "algumas, citadas com exatidão"]] },
  embed: { text: "Uma citação curta incorporada à sua frase: só as palavras cuja escolha você vai explicar.", facts: () => [['quoted', `“${M.EMBED.quote}”`], ['from', `sentence ${M.EMBED.n}`], ['length', `${M.EMBED_WORDS} words`]] },
  blockquote: { text: "Uma citação solta: um longo trecho do texto sem nada seu em volta. Ocupa o espaço de que o comentário precisa.", facts: () => [['instead', "cite algumas palavras e explique-as"]] },
  cchoice: { text: `${CHAIN[0].name}: ${CHAIN[0].ask}`, facts: () => [["Roosevelt", CHAIN[0].ex]] },
  ceffect: { text: `${CHAIN[1].name}: ${CHAIN[1].ask}`, facts: () => [["Roosevelt", CHAIN[1].ex]] },
  cpurpose: { text: `${CHAIN[2].name}: ${CHAIN[2].ask}`, facts: () => [["Roosevelt", CHAIN[2].ex]] },
  caudience: { text: `${CHAIN[3].name}: ${CHAIN[3].ask}`, facts: () => [["Roosevelt", CHAIN[3].ex]] },
  gauge: { text: "Linha B: evidência e comentário, de 0 a 4 para o ensaio inteiro.", facts: s => [["este parágrafo", pts(band(s).pts)]] },
  para: { text: "O parágrafo na faixa mostrada agora, montado com o que contém.", facts: s => { const b = band(s); return [['band', pts(b.pts)], ['text', b.text]]; } },
  fulcrum: { text: `A dobradiça do texto: a aflição vem de “${M.TENSION.hinge}.” Uma crise causada por pessoas pode ser desfeita por pessoas.`, facts: () => [['sentence', '13'], ['resolves', "franqueza contra confiança"]] },
  beam: { text: "A tensão que Roosevelt precisa manter: ser honesto sobre a crise sem alimentar o medo.", facts: () => [["Linha C", "explicar o propósito ou a função das complexidades ou tensões do texto"]] },
  candor: { text: `Franqueza: “Only a foolish optimist can deny ${M.TENSION.candor}.”`, facts: () => [['sentence', '12'], ['also', "o catálogo de perdas, frase 10"]] },
  confidence: { text: `Confiança: “${M.TENSION.hope}.”`, facts: () => [['sentence', '5'], ['also', "“This great Nation will endure,” frase 4"]] },
  essaystrip: { text: "O texto, em miniatura: cada fio do ensaio termina numa frase que ele cita.", facts: s => [["citada agora", `sentences ${ep(s).s.join(', ')}`]] },
  frame: { text: "A introdução e a conclusão: a situação e a tese numa ponta, a importância na outra.", facts: () => [['introduction', "situação, dificuldade, tese"], ['conclusion', "a tensão que as escolhas resolvem"]] },
  body: { text: "Os parágrafos de desenvolvimento: cada um com uma afirmação sobre uma etapa do texto, com sua evidência e seu comentário.", facts: s => { const p = ep(s); return [['paragraph', p.key], ["cita as frases", p.s.join(', ')]]; } },
  rowA: { text: "Linha A, tese: 0 ou 1.", facts: () => [["o modelo", `${SCORE[0].pts}: ${SCORE[0].why}`]] },
  rowB: { text: "Linha B, evidência e comentário: 0 a 4.", facts: () => [["o modelo", `${SCORE[1].pts}: ${SCORE[1].why}`]] },
  rowC: { text: "Linha C, sofisticação: 0 ou 1.", facts: () => [["o modelo", `${SCORE[2].pts}: ${SCORE[2].why}`]] },
  path: { text: "A linha de raciocínio: afirmações que levam, uma a uma, do texto à tese.", facts: () => [["cada passo", "uma afirmação, sua evidência, seu comentário"]] },
  trap: { text: "Uma armadilha: um passo que parece análise e não é.", facts: s => { const t = tr(s); return [['trap', t.name], ['fix', t.fix]]; } },
};
