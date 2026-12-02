// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Quotations are verbatim from public-domain texts fetched for this
// chapter (the URL is beside each); the school-start-time argument and its evidence are written for Atlas.
import * as M from './model.js';
import { ST } from './world.js';

// a passage set off, with its source
const q = (t, who) => `<blockquote>${t}<cite>${who}</cite></blockquote>`;
const N = M.EVIDENCE.length;
const evTable = `<table class="data"><tr><th>tipo</th><th>para a afirmação ‘${M.TOPIC}’</th></tr>${M.EVIDENCE.map(e => `<tr><td>${e.name}</td><td>${e.eg}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Afirmações e evidências", sub: "teses, evidências e qualificação",
    body: `
      <p class="lede">An argument is a structure. It stands only if every part rests on something.</p>
      <p>The figure builds one from the ground up. Pieces of <b>evidence</b> go down first, each kind its own shape. On them stand <b>claims</b>, the reasons the writer gives. On the claims rests the <b>thesis</b> (red), the one main position the whole argument exists to defend.</p>
      <p>The College Board puts the idea in one sentence: writers make claims about subjects, rely on evidence that supports the reasoning that justifies the claim, and often acknowledge or respond to other, possibly opposing, arguments. This chapter takes each part of that sentence in turn:</p>
      <ul>
        <li>what a claim is, the ${N} kinds of evidence the course names, and when evidence is enough;</li>
        <li>the thesis, and how it can preview an argument’s structure;</li>
        <li>qualifying a claim with modifiers, counterarguments and alternative perspectives.</li>
      </ul>
      <p>These skills carry real weight. On the multiple-choice section, claims-and-evidence questions are ${M.WEIGHT.read} (reading) and ${M.WEIGHT.write} (writing). In all three essays, Row A of the rubric is the thesis point, and Row B, worth ${M.RUBRIC.rowB} of the ${M.RUBRIC.total} points, scores your evidence and commentary.</p>`,
    cam: { target: [ST.arch, 2.6, 0], az: -14, el: 14, dist: 46 }, lit: 'thesis', look: {}, scene: 'arch',
    fig: "Um argumento, construído do chão para cima",
  },
  {
    kicker: "3.A · afirmações", title: "Afirmações e evidências", sub: "uma posição que exige defesa, e o que a defende",
    body: `
      <p class="lede">Uma afirmação é uma posição de que um leitor poderia razoavelmente duvidar. A evidência é o que faz a dúvida desaparecer.</p>
      <p>Os autores transmitem as suas posições por meio de uma ou mais afirmações que exigem defesa, e defendem essas afirmações com evidência e/ou raciocínio. Dois testes separam uma afirmação do resto de um texto:</p>
      <ul>
        <li><b>Com uma afirmação, dá para discutir.</b> ‘The first bell rings at 7:25’ é um fato: confira o horário e o assunto está encerrado. ‘The first bell rings too early’ é uma afirmação: alguém poderia discordar, então ela precisa de apoio.</li>
        <li><b>Uma afirmação precisa de defesa.</b> As afirmações eficazes despertam interesse e exigem defesa, em vez de simplesmente enunciar um fato óbvio e conhecido que não requer defesa nem justificativa.</li>
      </ul>
      <p>Na figura, o pilar vermelho é uma afirmação sem nada embaixo: uma opinião, oscilando. Então dois blocos de evidência deslizam para baixo dela, e ela se firma.</p>
      <p>As afirmações de um autor vêm em tamanhos. A tese é a maior: a afirmação principal, que abrange tudo. Sob ela ficam as afirmações de apoio, muitas vezes as frases-tópico dos parágrafos de desenvolvimento. E uma única frase pode carregar uma pequena afirmação própria. As questões de leitura pedem que você ache afirmações nos três tamanhos e as distinga das evidências oferecidas para elas.</p>
      <p>Mais uma distinção: o <b>raciocínio</b> é o pensamento que liga a evidência a uma afirmação (‘because the body clock shifts later in the teenage years, an earlier bell cuts sleep’). Evidência sem raciocínio é uma pilha de fatos; raciocínio sem evidência é uma opinião com forma lógica.</p>`,
    cam: { target: [ST.pillar, 2.6, 0], az: -12, el: 12, dist: 30 }, lit: 'claim1', look: {}, scene: 'pillar',
    fig: "Uma afirmação e aquilo em que ela se apoia",
  },
  {
    kicker: "3.A · tipos de evidência", title: "Tipos de evidência", sub: "fatos, anedotas, estatísticas, testemunhos …",
    body: `
      <p class="lede">O curso nomeia ${N} tipos de evidência. Cada um tem uma forma diferente na figura; cada um se ergue por vez.</p>
      <p>Os tipos de evidência podem incluir fatos, anedotas, analogias, estatísticas, exemplos, detalhes, ilustrações, opiniões de especialistas, observações pessoais, experiências pessoais, testemunhos ou experimentos. Aqui está um de cada para a mesma afirmação, ‘${M.TOPIC}’ (todos escritos para o Atlas; as pessoas e os números são hipotéticos):</p>
      ${evTable}
      <p>Alguns pares são fáceis de confundir:</p>
      <ul>
        <li>Uma <b>anedota</b> é uma história com uma sequência de acontecimentos; um <b>exemplo</b> é um caso do ponto geral, com ou sem história.</li>
        <li>A <b>observação pessoal</b> é o que o autor viu acontecer com os outros; a <b>experiência pessoal</b> é o que aconteceu com o autor.</li>
        <li>O <b>testemunho</b> é o relato de uma testemunha; a <b>opinião de especialista</b> é um julgamento que vem de formação. A enfermeira que conta as consultas por dor de cabeça testemunha; o pesquisador do sono que explica por quê dá uma opinião.</li>
        <li>Uma <b>analogia</b> não prova nada sozinha. Ela explica por comparação, e só vale o quanto vale a semelhança que alega.</li>
      </ul>
      <p>Na prova, pedirão que você nomeie que tipo de evidência um trecho usa e, com mais frequência, o que ela faz ali.</p>`,
    cam: { target: [ST.kinds, 0.4, 0.6], az: -6, el: 46, dist: 44 }, lit: 'ev_statistic', look: {}, scene: 'kinds',
    fig: "Doze tipos de evidência",
  },
  {
    kicker: "3.A · o trabalho que a evidência faz", title: "Evidência com um propósito", sub: "para ilustrar, esclarecer, criar um clima, exemplificar, associar ou ampliar",
    body: `
      <p class="lede">Os autores escolhem a evidência para uma tarefa. Pergunte, sobre cada peça: o que ela está fazendo aqui?</p>
      <p>Os autores usam a evidência de forma estratégica e intencional para <b>ilustrar</b>, <b>esclarecer</b>, <b>criar um clima</b>, <b>exemplificar</b>, <b>associar</b> ou <b>ampliar</b> um ponto. A evidência escolhida estrategicamente faz três coisas ao mesmo tempo: reforça a validade e o raciocínio do argumento, relaciona-se com as emoções e os valores do público e aumenta a credibilidade do autor.</p>
      <p>Jacob Riis, ao argumentar em 1890 que os cortiços de Nova York estavam matando os seus moradores, usa três tipos de evidência em poucas frases:</p>
      ${q("In this block between Bayard, Park, Mulberry, and Baxter Streets, “the Bend” proper, the late Tenement House Commission counted 155 deaths of children in a specimen year (1882). Their per centage of the total mortality in the block was 68.28, while for the whole city the proportion was only 46.20. The infant mortality in any city or place as compared with the whole number of deaths is justly considered a good barometer of its general sanitary condition.", "Jacob Riis, <i>How the Other Half Lives</i> (1890), cap. 5 (um indicador de nota de rodapé foi omitido)")}
      ${''}
      <ul>
        <li>As <b>estatísticas</b> ampliam: 68.28 contra 46.20 transforma ‘many children die here’ em um excesso medido e comparável.</li>
        <li>A fonte, uma comissão do governo, constrói credibilidade: os números não são um palpite do autor.</li>
        <li>A terceira frase é raciocínio, não evidência: ela diz ao leitor por que as mortes de crianças medem a saúde de um bairro.</li>
      </ul>
      ${q("These figures speak for themselves, when it is shown that in the model tenement across the way at Nos. 48 and 50, where the same class of people live in greater swarms (161, according to the record), but under good management, and in decent quarters, the hearse called that year only twice, once for a baby.", "Riis, cap. 5")}
      <p>A comparação é escolhida com cuidado: ‘the same class of people’, mais aglomerada, em prédios melhores. Ela responde ao leitor que culparia os moradores e põe a causa na moradia. O carro funerário que veio ‘only twice’ é um detalhe que cria um clima que as estatísticas sozinhas não criariam.</p>`,
    cam: { target: [ST.kinds + 1.7, 0.8, 0], az: 16, el: 26, dist: 26 }, lit: 'ev_expert', look: {}, scene: 'kinds',
    fig: "Para que serve cada tipo",
  },
  {
    kicker: "4.A · evidência suficiente", title: "O bastante, e no ponto", sub: "relevante, específica, suficiente",
    body: `
      <p class="lede">Um argumento eficaz contém evidência suficiente; a evidência é suficiente quando a sua quantidade e a sua qualidade dão um apoio adequado ao argumento.</p>
      <p>Quantidade e qualidade contam. Três peças fracas não somam uma forte. Teste cada peça de evidência com quatro perguntas:</p>
      <ul>
        <li><b>Relevante</b>: ela tem a ver com esta afirmação, ou com algo ao lado dela? Na figura, a afirmação 2 é ‘${M.SAG.claim}’ Um dos seus blocos (vermelho) é ‘${M.SAG.weak}’ Verdadeiro, talvez, mas sobre dinheiro, não sobre estradas. Um leitor atento o deixa de lado, como a figura o arranca, e a afirmação fica com apoio insuficiente: cede, e a tese pende junto.</li>
        <li><b>Específica</b>: ela dá um momento, um lugar, um número, uma pessoa? ‘Many students are tired’ é geral; ‘in a survey of our ${M.SURVEY.n.toLocaleString('en-US')} students, ${Math.round(100 * M.SURVEY.under7)}% sleep under seven hours’ é específica.</li>
        <li><b>Exata e crível</b>: é verdadeira, e a sua fonte está em posição de saber?</li>
        <li><b>Representativa</b>: é típica, ou um caso marcante disfarçado de padrão? Um acidente é uma anedota, não uma tendência.</li>
      </ul>
      <p>A rubrica da redação (linha B) usa a mesma escala. A evidência ‘mostly general’ recebe nota ${M.RUBRIC.general} de ${M.RUBRIC.rowB}; ‘specific evidence to support all claims in a line of reasoning’ é necessária para chegar a ${M.RUBRIC.specific} ou ${M.RUBRIC.rowB}.</p>
      <p>Então um bloco relevante e específico desliza para o lugar (azul), e a afirmação 2 volta a ficar nivelada.</p>`,
    cam: { target: [ST.sag + 1, 2.6, 0], az: -18, el: 14, dist: 40 }, lit: 'weak', look: {}, scene: 'sag',
    fig: "Arranque o bloco irrelevante",
  },
  {
    kicker: "3.B · a tese", title: "A tese", sub: "a afirmação principal, que abrange tudo",
    body: `
      <p class="lede">A tese é a afirmação principal, que abrange tudo, e que o autor busca defender ou provar usando um raciocínio sustentado por evidências.</p>
      <p>Todo argumento tem uma tese, mas nem todo argumento a enuncia em uma frase. A tese de um autor não é necessariamente uma única frase nem uma declaração explícita, e pode exigir uma leitura atenta do texto para ser identificada; quando é expressa diretamente, chama-se <b>declaração de tese</b> (thesis statement).</p>
      <p>‘Civil Disobedience’ (1849), de Henry David Thoreau, abre com um lema famoso, mas o lema não é bem a sua tese:</p>
      ${q("I heartily accept the motto,—“That government is best which governs least;” and I should like to see it acted up to more rapidly and systematically. Carried out, it finally amounts to this, which also I believe—“That government is best which governs not at all;” and when men are prepared for it, that will be the kind of government which they will have.", "Henry David Thoreau, ‘Civil Disobedience’ (1849)")}
      ${''}
      <p>Alguns parágrafos depois, ele a estreita para aquilo que de fato vai defender:</p>
      ${q("But, to speak practically and as a citizen, unlike those who call themselves no-government men, I ask for, not at once no government, but <i>at once</i> a better government.", "Thoreau")}
      <p>Para achar uma tese, pergunte: o que todo o resto deste texto existe para provar? A tese costuma estar na introdução, mas pode vir tarde, estar espalhada em duas frases ou ficar implícita. A tese também não é o assunto (o governo) nem o tópico (quanto governo precisamos); é a posição do autor sobre ele.</p>`,
    cam: { target: [ST.arch, 4.0, 0], az: 10, el: 8, dist: 38 }, lit: 'thesis', look: {}, scene: 'arch',
    fig: "A tese se apoia nas suas afirmações",
  },
  {
    kicker: "3.B · antecipando a estrutura", title: "Uma tese que antecipa", sub: "as afirmações que virão, em ordem",
    body: `
      <p class="lede">Uma declaração de tese pode antecipar a linha de raciocínio de um argumento: as afirmações que virão e a sua ordem.</p>
      <p>Na figura, a tese carrega três pilares fantasmas antes de existir qualquer afirmação: promessas. Depois as afirmações se erguem dentro deles: primeiro, depois, por fim.</p>
      <p>Mary Wollstonecraft diz aos seus leitores como o livro será construído:</p>
      ${q("This discussion naturally divides the subject. I shall first consider women in the grand light of human creatures, who, in common with men, are placed on this earth to unfold their faculties; and afterwards I shall more particularly point out their peculiar designation.", "Mary Wollstonecraft, <i>A Vindication of the Rights of Woman</i> (1792), Introdução")}
      ${''}
      <p>John Stuart Mill faz o mesmo no início de um capítulo e enuncia a sua posição no mesmo fôlego:</p>
      ${q("It is necessary to consider separately these two hypotheses, each of which has a distinct branch of the argument corresponding to it. We can never be sure that the opinion we are endeavouring to stifle is a false opinion; and if we were sure, stifling it would be an evil still.", "John Stuart Mill, <i>On Liberty</i> (1859), cap. 2")}
      ${''}
      <p>As duas hipóteses são que a opinião silenciada pode ser verdadeira e que, mesmo que seja falsa, silenciá-la faz mal. Cada uma vira um ramo do capítulo.</p>
      <p>Antecipar é permitido, não obrigatório. O CED é explícito: isso não quer dizer que uma declaração de tese precise listar os pontos de um argumento, os aspectos a analisar ou as evidências específicas a usar. Uma tese que só lista (‘This essay will discuss X, Y and Z’) antecipa sem assumir posição, e não rende nada.</p>`,
    cam: { target: [ST.preview, 3.0, 0], az: -10, el: 12, dist: 42 }, lit: 'pthesis', look: {}, scene: 'preview',
    fig: "A tese promete as suas afirmações",
  },
  {
    kicker: "4.B · uma tese defensável", title: "Uma tese que exige defesa", sub: "não um fato, não o enunciado, não os dois lados",
    body: `
      <p class="lede">Em toda redação, a linha A da rubrica vale um ponto: uma tese que apresenta uma posição defensável em resposta ao enunciado.</p>
      <p>A figura experimenta quatro candidatas a tese para um mesmo enunciado, ‘${M.PROMPT}’ Só uma precisa de afirmações embaixo:</p>
      <ul>
        ${M.THESES.map(t => `<li>‘${t.text}’ <i>${t.kind}</i>.</li>`).join('')}
      </ul>
      <p>As regras de decisão da rubrica nomeiam as maneiras de perder o ponto: a tese apenas repete o enunciado; não assume posição, ou a posição é vaga ou precisa ser inferida; enuncia um fato óbvio em vez de fazer uma afirmação que exige defesa; ou apenas diz que há prós e contras.</p>
      <p>Para escrever uma que ganhe o ponto:</p>
      <ul>
        <li><b>Responda à pergunta que o enunciado faz</b>, com as suas palavras, escolhendo um lado.</li>
        <li><b>Torne-a discutível</b>: um leitor razoável poderia discordar.</li>
        <li><b>Acrescente um motivo</b> (‘because …’), se puder. Uma tese pode estabelecer uma linha de raciocínio, mas não precisa fazê-lo para ganhar o ponto.</li>
        <li><b>Ponha-a onde o leitor a encontre</b>. Ela pode estar em qualquer lugar e ter mais de uma frase, se as frases estiverem próximas, mas o fim da introdução é o lugar seguro.</li>
      </ul>
      <p>Uma tese pode ser complexa sem ficar em cima do muro: ‘Later start times help most students, but only if bus routes are redrawn to match’ assume uma posição e a qualifica.</p>`,
    cam: { target: [ST.defend, 4.2, 0], az: -10, el: 12, dist: 44 }, lit: 'candidate', look: {}, scene: 'defend',
    fig: "Só uma precisa de sustentação",
  },
  {
    kicker: "4.A · afirmação, evidência, comentário", title: "O parágrafo de desenvolvimento", sub: "afirmação, evidência e o comentário que as une",
    body: `
      <p class="lede">O uso eficaz da evidência usa o comentário para estabelecer uma relação lógica entre a evidência e a afirmação que ela sustenta.</p>
      <p>Um parágrafo de desenvolvimento tem três partes que trabalham, e a figura as empilha: a afirmação em cima, a evidência embaixo e o <b>comentário</b> (em vermelho) no meio. Sem comentário, a afirmação flutua sobre a evidência, solta. O comentário é o que as amarra.</p>
      <ol class="passage">
        <li><b>Afirmação.</b> ${M.PARA.claim}</li>
        <li><b>Evidência.</b> ${M.PARA.evidence} (um distrito hipotético)</li>
        <li><b>Comentário.</b> ${M.PARA.commentary}</li>
      </ol>
      <p>O comentário não é um resumo da evidência (‘This shows that crashes went down’). Ele responde a <i>e daí?</i>: por que esta evidência prova esta afirmação, o que ela descarta, em que o leitor deve passar a acreditar. Um teste útil: cubra a evidência; se a frase que sobra ainda explica algo que a evidência sozinha não disse, é comentário.</p>
      <p>A linha B pontua isso diretamente. Uma resposta que ‘summarizes the evidence but does not explain how the evidence supports the argument’ recebe nota ${M.RUBRIC.general}; uma que ‘consistently explains how the evidence supports a line of reasoning’ recebe nota ${M.RUBRIC.rowB}.</p>
      <p>Uma proporção aproximada para um parágrafo de desenvolvimento: uma afirmação, uma ou duas peças de evidência e pelo menos tanto comentário quanto evidência.</p>`,
    cam: { target: [ST.para, 2.4, 0], az: -14, el: 12, dist: 30 }, lit: 'commentary', look: {}, scene: 'para',
    fig: "O comentário amarra a evidência à afirmação",
  },
  {
    kicker: "4.A · usando fontes", title: "Fontes, incorporadas e citadas", sub: "citar, parafrasear, resumir; atribuir cada uma",
    body: `
      <p class="lede">Os autores relacionam o material das fontes com o seu próprio argumento ao incorporar sintaticamente, às suas próprias ideias, informações citadas, parafraseadas ou resumidas de uma ou mais fontes.</p>
      <p>Na figura, três fontes hipotéticas enviam cada uma um fio (vermelho) para dentro do argumento, e cada fio termina numa citação. Três maneiras de trazer uma fonte:</p>
      <ul>
        <li><b>Citação</b>: as palavras exatas da fonte, dentro da sua frase: Crash records show that the change ‘coincided with a decline’ (Source A).</li>
        <li><b>Paráfrase</b>: uma passagem reformulada com as suas palavras, mais ou menos do tamanho do original.</li>
        <li><b>Resumo</b>: a ideia principal da fonte, bem mais curta.</li>
      </ul>
      <p>Seja qual for a escolha, os autores apresentam o material das fontes usando o comentário para integrá-lo bem à sua linha de raciocínio, e precisam reconhecer as palavras, ideias, imagens, textos e outras propriedades intelectuais de outras pessoas por meio da <b>atribuição</b>, da citação ou da referência.</p>
      <p>Escolhendo entre fontes (a redação de síntese, no Capítulo 5, trabalha isso por inteiro):</p>
      <ul>
        <li>Algumas fontes são mais confiáveis ou críveis do que outras. Pergunte quem escreveu, o que sabe e o que tem a ganhar.</li>
        <li>Uma <b>posição</b> e uma <b>perspectiva</b> são coisas diferentes. Duas fontes podem assumir a mesma posição a partir de perspectivas diferentes: um pesquisador de segurança no trânsito e um pai que dirige um ônibus podem ser favoráveis a um início mais tarde por motivos diferentes.</li>
        <li>Os argumentos mais fortes reconhecem os vieses e as limitações do seu material e levam isso em conta. O grau em que uma fonte considera, ou não, outras posições reflete o grau em que ela é enviesada.</li>
        <li>A <b>síntese</b> exige considerar, explicar e integrar os argumentos de outros ao seu próprio: selecione as informações mais relevantes e combine material de fontes adequado e específico como parte do seu argumento, e não um passeio pelas fontes, uma a uma.</li>
      </ul>`,
    cam: { target: [ST.sources, 1.6, 0], az: -8, el: 22, dist: 42 }, lit: 'cite', look: {}, scene: 'sources',
    fig: "Cada fonte entrelaçada e etiquetada",
  },
  {
    kicker: "3.C · qualificando uma afirmação", title: "Qualificar com modificadores", sub: "aparar uma afirmação até o que a evidência consegue sustentar",
    body: `
      <p class="lede">Como os argumentos costumam fazer parte de um discurso em andamento, os argumentos eficazes muitas vezes evitam expressar afirmações, raciocínio e evidência em termos absolutos.</p>
      <p>A falta de compreensão das complexidades de um assunto ou de uma questão pode levar à <b>simplificação excessiva</b> ou a <b>generalizações</b>. Na figura, a afirmação ‘${M.QUALIFY.absolute}’ ultrapassa o seu apoio dos dois lados, e o excesso (vermelho) pende. Os modificadores a aparam até o que os pilares aguentam: ‘${M.QUALIFY.qualified}’</p>
      <p>Os autores podem usar estrategicamente palavras, expressões e orações como <b>modificadores</b> para qualificar ou limitar o alcance de um argumento:</p>
      <table class="data">
        <tr><th>palavras</th><td>${M.MODIFIERS.words.join(', ')}</td></tr>
        <tr><th>expressões</th><td>${M.MODIFIERS.phrases.join('; ')}</td></tr>
        <tr><th>orações</th><td>${M.MODIFIERS.clauses.join('; ')}</td></tr>
      </table>
      <p>Thoreau, poucas linhas depois do início de ‘Civil Disobedience’, qualifica com precisão:</p>
      ${q("Government is at best but an expedient; but most governments are usually, and all governments are sometimes, inexpedient.", "Thoreau, ‘Civil Disobedience’ (1849)")}
      ${''}
      <p>‘At best’, ‘most … usually’, ‘all … sometimes’: cada modificador define o tamanho da afirmação com exatidão. ‘All governments are inexpedient’ seria fácil de refutar; ‘all governments are sometimes inexpedient’ é difícil de negar.</p>
      <p>Qualificar não é enfraquecer. Uma afirmação qualificada é aquela que o autor consegue defender por inteiro; uma absoluta convida o único contraexemplo que a derruba. Qualificar demais (‘it might perhaps sometimes be possible’) é a falha oposta: uma afirmação pequena demais para importar.</p>`,
    cam: { target: [ST.qualify, 3.6, 0], az: -10, el: 10, dist: 42 }, lit: 'overreach', look: {}, scene: 'qualify',
    fig: "Aparado até caber no seu apoio",
  },
  {
    kicker: "3.C · contra-argumentos", title: "Contra-argumento, concessão, réplica", sub: "responder ao outro lado",
    body: `
      <p class="lede">Os autores aumentam a sua credibilidade quando refutam, rebatem ou concedem argumentos opostos e evidências contraditórias.</p>
      <p>Um <b>contra-argumento</b> é uma afirmação oposta, ou uma evidência contra a sua. Na figura, ele empurra de lado (vermelho). O autor pode respondê-lo de três maneiras, e o CED define cada uma:</p>
      <ul>
        <li><b>Conceder</b>: aceitar como correta toda uma posição ou afirmação concorrente, ou parte dela, concordar que ela é correta em circunstâncias diferentes ou reconhecer as limitações do próprio argumento. A figura cede uma peça.</li>
        <li><b>Rebater</b>: oferecer uma perspectiva contrastante sobre um argumento e a sua evidência, ou apresentar evidência alternativa, para propor que toda uma afirmação concorrente, ou parte dela, é inválida. A figura se escora.</li>
        <li><b>Refutar</b>: demonstrar, com evidência, que toda uma posição ou afirmação concorrente, ou parte dela, é inválida. Uma réplica responde; uma refutação prova.</li>
      </ul>
      <p>Thomas Paine, defendendo a independência americana em 1776, faz as três coisas em dois parágrafos:</p>
      ${q("I have heard it asserted by some, that as America hath flourished under her former connexion with Great-Britain, that the same connexion is necessary towards her future happiness, and will always have the same effect. Nothing can be more fallacious than this kind of argument. We may as well assert that because a child has thrived upon milk, that it is never to have meat, or that the first twenty years of our lives is to become a precedent for the next twenty.", "Thomas Paine, <i>Common Sense</i> (1776)")}
      ${q("But she has protected us, say some. That she has engrossed us is true, and defended the continent at our expence as well as her own is admitted, and she would have defended Turkey from the same motive, viz. the sake of trade and dominion.", "Paine")}
      ${''}
      <p>‘I have heard it asserted by some’ e ‘say some’ introduzem os contra-argumentos; ‘Nothing can be more fallacious’ e a analogia do leite e da carne rebatem o primeiro. ‘Is true … is admitted’ concede o fato da proteção, e a virada (‘from the same motive’) rebate aquilo que ele pretendia provar: a Grã-Bretanha protegia o seu comércio, não a América.</p>
      <p>As transições podem ser usadas para introduzir contra-argumentos: <i>some argue</i>, <i>critics claim</i>, <i>admittedly</i>, <i>granted</i>, <i>of course</i>, <i>it is true that</i>, seguidas da virada: <i>but</i>, <i>yet</i>, <i>however</i>, <i>even so</i>. Nem todo argumento trata explicitamente de um contra-argumento.</p>`,
    cam: { target: [ST.counter - 2.5, 3.0, 0], az: -12, el: 12, dist: 46 }, lit: 'push', look: {}, scene: 'counter',
    fig: "Uma pressão, uma peça cedida, um escoramento",
  },
  {
    kicker: "4.C · qualificando a sua própria afirmação", title: "Conceder na sua própria escrita", sub: "admitir um ponto e depois virá-lo",
    body: `
      <p class="lede">The exam asks you to qualify a claim using modifiers, counterarguments, or alternative perspectives. The most useful sentence shape for it is the concession followed by a turn.</p>
      <p>Dwight Eisenhower’s farewell address (1961) concedes and turns in two short sentences, about a defense industry he had helped build:</p>
      ${q("We recognize the imperative need for this development. Yet we must not fail to comprehend its grave implications.", "Dwight D. Eisenhower, Farewell Address, 17 de janeiro de 1961")}
      ${q("In the councils of government, we must guard against the acquisition of unwarranted influence, whether sought or unsought, by the military-industrial complex.", "Eisenhower")}
      ${''}
      <p>The concession (‘imperative need’) costs him nothing he needs: he never argued against having a defense industry. The turn (‘Yet’) carries his real claim. And the modifiers in the second sentence set its size: not all influence, but ‘unwarranted influence’; not only influence someone seeks, but ‘whether sought or unsought’.</p>
      <p>Three moves for your own essays:</p>
      <ul>
        <li><b>Concede, then turn</b>: <i>Although</i> early start times let students work afternoon jobs, <i>the</i> lost sleep costs more than the extra hours earn.</li>
        <li><b>Set conditions</b>: Later start times help most, <i>provided</i> bus routes are redrawn.</li>
        <li><b>Name a perspective</b>: <i>For a student who drives to school</i>, the change is a matter of safety, not comfort.</li>
      </ul>
      <p>In the figure the rebuttal (blue) braces the structure after the concession has been given up. A concession you cannot answer is not a concession; it is the other side’s win. Concede only what you can afford, and always turn.</p>`,
    cam: { target: [ST.counter - 4, 2.8, 0], az: 18, el: 10, dist: 36 }, lit: 'brace', look: {}, scene: 'counter',
    fig: "Conceda o que você pode pagar e depois escore",
  },
  {
    kicker: "3.C · perspectivas alternativas", title: "Uma conversa em andamento", sub: "evidências que apoiam, complementam ou contradizem",
    body: `
      <p class="lede">Entrar de forma eficaz numa conversa em andamento sobre um assunto significa considerar as posições que já foram examinadas e debatidas.</p>
      <p>Mill defende que conhecer o outro lado vale mais do que a maioria dos autores admitiu desde então:</p>
      ${q("He who knows only his own side of the case, knows little of that. His reasons may be good, and no one may have been able to refute them. But if he is equally unable to refute the reasons on the opposite side; if he does not so much as know what they are, he has no ground for preferring either opinion.", "John Stuart Mill, <i>On Liberty</i> (1859), cap. 2")}
      ${''}
      <p>As evidências e as fontes vão <b>apoiar</b>, <b>complementar</b> ou <b>contradizer</b> a tese de um autor. Na figura chegam três blocos novos:</p>
      <ul>
        ${M.NEWEV.map(e => `<li><b>${e.name}</b>: ${e.text}.</li>`).join('')}
      </ul>
      <p>O apoio acrescenta peso a uma afirmação já feita; o complemento acrescenta um motivo novo; a contradição cai sob a parte da tese que afirmou demais (vermelho), e ela pende. Considerar e usar evidências novas pode exigir a revisão da declaração de tese e/ou mudanças na linha de raciocínio. Assim, ‘${M.REVISED.before}’ vira ‘${M.REVISED.after}’</p>
      <p>Uma <b>perspectiva alternativa</b> é uma outra maneira de ver a questão (a do motorista de ônibus, a do treinador, a do pai que trabalha à noite), e não apenas a posição contrária. Nomear uma e mostrar onde a sua afirmação ainda vale, ou onde não vale, é uma forma de qualificar uma afirmação, e é um dos movimentos que o ponto de sofisticação (linha C) recompensa: ‘identifying and exploring complexities or tensions’.</p>`,
    cam: { target: [ST.revise + 1.5, 3.0, 0], az: -14, el: 14, dist: 44 }, lit: 'rcontradict', look: {}, scene: 'revise',
    fig: "Evidência nova e uma tese revisada",
  },
  {
    kicker: "3.A · questões de leitura", title: "Questões de leitura sobre afirmações", sub: "a afirmação, a evidência e para que serve",
    body: `
      <p class="lede">Cerca de metade da Seção I são questões de leitura sobre dois trechos. As questões sobre afirmações e evidências aparecem em alguns formatos reconhecíveis.</p>
      <ul>
        <li><b>Identificar a afirmação</b>: ‘Which of the following best states the writer’s claim in lines 12–18?’ ou ‘the writer’s position on …’. Escolha a alternativa que enuncia uma posição que o trecho defende, e não um detalhe ou o tópico.</li>
        <li><b>A função da evidência</b>: ‘The example in the third paragraph serves primarily to …’. A resposta nomeia o que a evidência faz por uma afirmação (ilustra, apoia, refuta, qualifica), e não apenas o que ela diz.</li>
        <li><b>Tipo de evidência</b>: ‘In lines 20–24 the writer relies chiefly on …’ (anedota, estatísticas, testemunho de especialista, analogia).</li>
        <li><b>A tese e a sua antecipação</b>: ‘Which of the following best describes the overarching thesis?’ ou ‘The first paragraph prepares the reader for …’.</li>
        <li><b>Qualificação</b>: ‘The writer qualifies the claim in line 9 by …’, ou ‘the phrase “at best” serves to …’ (limitar, conceder, reconhecer).</li>
        <li><b>Contra-argumento</b>: ‘In lines 30–35 the writer addresses the objection that …’; ‘the writer concedes that … but argues …’.</li>
      </ul>
      <p>Hábitos que ajudam:</p>
      <ul>
        <li>Antes de ler as alternativas, diga com as suas palavras o que aquelas linhas estão fazendo no argumento.</li>
        <li>Uma alternativa pode ser verdadeira sobre o trecho e ainda assim errada para a questão: descreve outro parágrafo, ou o que a evidência diz em vez do que ela faz.</li>
        <li>Observe os verbos e o tamanho. ‘Proves’, ‘always’, ‘rejects entirely’ costumam ser mais fortes do que o trecho; ‘suggests’, ‘acknowledges’, ‘qualifies’ muitas vezes combinam com um autor cuidadoso.</li>
      </ul>`,
    cam: { target: [ST.arch, 2.4, 0], az: 24, el: 22, dist: 44 }, lit: 'claims', look: {}, scene: 'arch',
    fig: "Ache cada parte e o que ela contém",
  },
  {
    kicker: "4.A · questões de escrita", title: "Questões de escrita sobre evidência", sub: "qual evidência sustenta melhor a afirmação",
    body: `
      <p class="lede">As questões de escrita dão o rascunho de um aluno com frases numeradas e pedem que você o revise como o autor pretende. As de afirmações e evidências estão entre as mais comuns.</p>
      <ul>
        <li><b>Melhor apoio</b>: ‘The writer wants to add evidence to support the claim in sentence 4. Which of the following best accomplishes this goal?’ A resposta é específica e relevante para essa afirmação, não para o tema do texto em geral.</li>
        <li><b>Melhor estabelece a posição</b>: ‘Which version of sentence 3 best establishes the writer’s position on the main argument?’ Leia o rascunho inteiro primeiro: a versão certa enuncia a afirmação que o resto do rascunho defende.</li>
        <li><b>Desenvolver uma concessão</b> ou <b>introduzir um contra-argumento</b>: a resposta enuncia a afirmação do outro lado de forma justa, sobre a mesma questão.</li>
        <li><b>Qualificar uma afirmação</b>: a resposta limita o seu alcance com um modificador que a evidência do rascunho justifica.</li>
      </ul>
      <p>Na figura, três alternativas são oferecidas à lacuna sob uma afirmação (vermelho), ‘${M.SAG.claim}’:</p>
      <ul>
        ${M.CHOICES.map(c => `<li><b>${c.name}</b>: ‘${c.text}’</li>`).join('')}
      </ul>
      <p>O bloco geral demais trata do tema, mas não alcança a afirmação: cansado não é o mesmo que inseguro. O bloco fora da afirmação trata de outro benefício. Só o terceiro trata dos motoristas adolescentes e da segurança, e é específico o bastante para valer.</p>
      <p>As armadilhas se repetem: uma alternativa verdadeira, mas fora da afirmação; uma relevante, mas vaga; uma marcante, mas pouco representativa; uma que apoia a posição oposta; uma que apenas repete a afirmação com outras palavras.</p>`,
    cam: { target: [ST.choose + 3, 2.8, 0], az: -12, el: 14, dist: 36 }, lit: 'fit', look: {}, scene: 'choose',
    fig: "Qual bloco se encaixa na afirmação?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const kind = s => M.EVIDENCE[M.turn(s, 'kinds', N).k];
const evPlate = e => ({ text: `${e.name}: ${e.def}.`, facts: () => [["muito usado para", e.use], ["por exemplo", e.eg]] });
export const PLATES = {
  evidence: { text: "Evidência: aquilo em que as afirmações se apoiam. Cada tipo tem aqui a sua própria forma; sob estas três afirmações, seis peças de seis tipos.", facts: () => [["tipos aqui", M.ARCH.flat().map(k => M.EV[k].name.toLowerCase()).join(', ')]] },
  claims: { text: "Afirmações: os motivos pelos quais a tese é verdadeira, cada um uma posição que precisa da sua própria defesa. Numa redação, muitas vezes a frase-tópico de um parágrafo de desenvolvimento.", facts: () => [['claims', `${M.ARCH.length}`], ["cada uma sobre", "2 peças de evidência"]] },
  thesis: { text: "A tese: a afirmação principal, que abrange tudo e que o argumento inteiro existe para defender. Ela se apoia nas afirmações, não diretamente na evidência.", facts: s => [['now', M.archStep(M.U(s, 'arch')) || "descendo"]] },
  claim1: { text: "Uma afirmação: uma posição de que um leitor poderia duvidar. Sem evidência, é só uma opinião.", facts: s => [['now', M.pillarStep(M.U(s, 'pillar'))]] },
  support: { text: "Sua evidência: aqui, estatísticas e a opinião de um especialista. Evidência e/ou raciocínio é o que defende uma afirmação.", facts: () => [['kinds', "estatísticas, opinião de especialista"]] },
  kinds: { text: `Os ${N} tipos de evidência que o CED lista, um por bloco. Cada um se ergue por vez.`, facts: s => [['now', kind(s).name], ['', kind(s).def]] },
  ...Object.fromEntries(M.EVIDENCE.map(e => [`ev_${e.key}`, evPlate(e)])),
  held: { text: "Evidência relevante: ela tem a ver com a afirmação sob a qual está.", facts: () => [['claim', M.SAG.claim]] },
  weak: { text: "Evidência irrelevante: talvez verdadeira, mas sobre algo diferente desta afirmação. Tirá-la não muda nada do que a afirmação precisa e mostra o que de fato a sustentava.", facts: () => [["ele diz", M.SAG.weak], ["a afirmação trata de", "segurança nas estradas, não dinheiro"]] },
  strong: { text: "Evidência relevante e específica: sobre esta afirmação, com um momento, um lugar ou um número. O que a afirmação precisava desde o início.", facts: () => [['sufficient', "quantidade e qualidade juntas"]] },
  sagclaim: { text: "Duas afirmações sob parte de uma tese. Uma afirmação é tão nivelada quanto o seu apoio mais fraco, e a tese pende junto.", facts: s => [['now', M.sagStep(M.U(s, 'sag'))]] },
  pthesis: { text: "Uma tese que antecipa: seus pilares fantasmas são as afirmações que ela promete, na ordem em que as nomeia.", facts: () => [['order', M.PREVIEW.join(', ')], ['required?', "não: uma tese pode antecipar, não precisa"]] },
  ppillars: { text: "As afirmações, cada uma se erguendo no lugar que a tese prometeu. A linha de raciocínio segue a antecipação.", facts: s => [["no lugar", `${M.previewU(M.U(s, 'preview')).filter(v => v > 0.9).length} of ${M.PREVIEW.length}`]] },
  prompt: { text: "O enunciado. Uma tese precisa responder a ele, com uma posição própria, e não repeti-lo.", facts: () => [['prompt', M.PROMPT]] },
  dpillars: { text: "Afirmações e evidências: só uma tese defensável precisa delas. Um fato já se apoia no chão.", facts: () => [["necessária para", "uma posição que alguém poderia contestar"]] },
  candidate: { text: "Uma candidata a tese, testada contra a linha A.", facts: s => { const t = M.THESES[M.turn(s, 'defend', M.THESES.length).k]; return [['thesis', t.text], ['verdict', t.kind]]; } },
  pclaim: { text: "A afirmação: a frase-tópico, uma posição que este parágrafo vai provar.", facts: () => [['', M.PARA.claim]] },
  pevidence: { text: "A evidência: apoio específico e relevante (aqui, os registros de acidentes de um distrito hipotético).", facts: () => [['', M.PARA.evidence]] },
  commentary: { text: "Comentário: a explicação do autor sobre como e por que a evidência prova a afirmação. Sem ele, a afirmação flutua.", facts: () => [['', M.PARA.commentary]] },
  essay: { text: "O seu argumento: as fontes são usadas dentro dele, e não no lugar dele.", facts: () => [["fontes citadas", `${M.SOURCES.length}`]] },
  ...Object.fromEntries(M.SOURCES.map(sr => [`src${sr.key}`, { text: `${sr.name}: ${sr.what} (exemplo hipotético).`, facts: () => [["trazida por", sr.mode], ['perspective', sr.perspective]] }])),
  cite: { text: "Citação: toda citação, paráfrase ou resumo atribuído à sua fonte. Na redação de síntese, (Source A) ou a descrição da fonte.", facts: s => [['cited', `${Math.min(3, Math.floor(M.srcU(M.U(s, 'sources')).n + 0.05))} of ${M.SOURCES.length}`]] },
  gap: { text: "Uma afirmação sem um apoio, inclinando-se para a lacuna.", facts: () => [['claim', M.SAG.claim]] },
  ...Object.fromEntries(M.CHOICES.map(c => [c.key, { text: `${c.name}: ‘${c.text}’`, facts: () => [["encaixa?", c.key === 'fit' ? "sim: sobre a afirmação e específica" : c.key === 'general' ? "não: sobre o tema, vaga demais para alcançar a afirmação" : "não: sobre outro benefício"]] }])),
  qpillars: { text: "O apoio: duas afirmações sobre as suas evidências. Uma afirmação pode ser tão larga quanto esta, e não mais.", facts: () => [['evidence', "4 peças"]] },
  qslab: { text: "A afirmação qualificada, aparada por modificadores até o que a evidência sustenta.", facts: () => [['qualified', M.QUALIFY.qualified]] },
  overreach: { text: "O exagero: uma afirmação absoluta que ultrapassa o seu apoio. Um único contraexemplo a derrubaria.", facts: () => [['absolute', M.QUALIFY.absolute], ["apare com", M.MODIFIERS.words.slice(0, 5).join(', ')]] },
  cstruct: { text: "Um argumento: duas afirmações sob uma tese.", facts: s => [['now', M.counterStep(M.U(s, 'counter'))]] },
  push: { text: "Um contra-argumento: uma afirmação oposta, ou uma evidência contraditória, pressionando a tese.", facts: () => [["introduzido por", "some argue, critics claim, it is said"]] },
  concede: { text: "Uma concessão: aceitar parte do outro lado como correta, ou correta em outras circunstâncias, ou admitir um limite do próprio argumento.", facts: () => [['signals', "admittedly, granted, it is true that"]] },
  brace: { text: "Uma réplica: uma perspectiva contrastante ou uma evidência alternativa que mostra que a afirmação concorrente, ou parte dela, é inválida. Com evidência que o prove, uma refutação.", facts: () => [['signals', "but, yet, however, even so"]] },
  rthesis: { text: "A tese, antes e depois da nova evidência.", facts: s => { const p = M.reviseU(M.U(s, 'revise')); return [['now', p.fix > 0.5 && p.back < 0.5 ? M.REVISED.after : M.REVISED.before]]; } },
  rcut: { text: "O que a tese afirmou demais: “every” high school. A evidência contraditória mostra onde ela não vale.", facts: () => [['before', M.REVISED.before], ['after', M.REVISED.after]] },
  ...Object.fromEntries(M.NEWEV.map(e => [`r${e.key}`, { text: `Nova evidência que ${e.name.toLowerCase()} a tese.`, facts: () => [['', e.text]] }])),
};
