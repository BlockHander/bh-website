// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, rule and quotation comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const q = s => `“${s}”`;
const rule = row => tbl(['', "regra de decisão (2026-27)", "se não"], M.RULES[row].steps.map((st, i) => [`${i + 1}`, st.q.replace(/ AND /g, ' <b>AND</b> '), `${st.no}`]).concat([['', "todas as respostas sim", `${M.RULES[row].yes}`]]));
const desc = row => tbl(['score', "a rubrica diz"], M.DESC[row].map((d, i) => [`${i + 1}`, d]));
const W = M.WEIGHT, F = M.field;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "A investigação sustentada", sub: "indagação, prática, experimentação e revisão",
    body: `
      <p class="lede">O portfólio de AP 2-D Art and Design não tem prova escrita. ${M.SI.share}% da nota vem de uma só seção: uma <b>Sustained Investigation</b> de ${M.SI.images} imagens, um ano de produção guiado por uma pergunta que você escolheu.</p>
      <p>A rubrica a define: uma investigação sustentada é ${q(`um estudo aprofundado, baseado em indagação, de materiais, processos e ideias ao longo do tempo`)}. O CED a chama de ${q("trabalhos unidos por uma única indagação orientadora")}. Ela envolve prática, experimentação e revisão, e espera-se que mostre uma síntese hábil de materiais, processos e ideias.</p>
      <p>A figura preenche uma parede com as ${M.SI.images} imagens de uma estudante hipotética, na ordem que ela escolheu. O fio vermelho é a indagação dela: uma pergunta que atravessa todas. Cada gravura sobrepõe folhas azuis translúcidas a um disco vermelho, a hora do dia em que ela a fez; ao longo das imagens, o número e a ordem das camadas mudam, porque era isso que ela investigava.</p>
      <p>Este capítulo acompanha a seção do começo ao fim: o que ela pede; como uma indagação difere de um tema; como gerar possibilidades e pesquisá-las; o que a rubrica quer dizer com prática, experimentação e revisão; como materiais, processos e ideias se relacionam; como cada uma das quatro linhas da rubrica é pontuada; o texto e os campos de cada imagem; como citar fontes e as regras sobre IA; e o planejamento do ano. Selected Works, os outros ${M.SW.share}%, é o Capítulo 7.</p>`,
    cam: { target: [ST.wall, 0.2, 0], az: -6, el: 6, dist: 46 }, lit: 'thread', look: { tags: 0 }, scene: 'wall',
    fig: "Quinze imagens, uma indagação",
  },
  {
    kicker: '6.1', title: "O que a seção pede", sub: "15 imagens: obras, processo e detalhes",
    body: `
      <p class="lede">Você envia ${M.SI.images} imagens digitais. Elas são avaliadas juntas, como um único conjunto de evidências, e não uma a uma.</p>
      <p>O CED exige que as ${M.SI.images} imagens demonstrem:</p>
      <ul>${M.NEEDS.map(n => `<li>${n}</li>`).join('')}</ul>
      <p>As imagens podem ser <b>obras finalizadas</b>, <b>documentação de processo</b> (estudos, testes, obras em andamento) e <b>detalhes</b>. Imagens de detalhe só devem ser enviadas quando for importante ver de perto uma obra como evidência de prática, experimentação e revisão ou de síntese. As imagens de processo devem dar uma ideia da sua indagação, do seu pensamento e do seu fazer. As diretrizes de pontuação dizem para avaliar obras finalizadas e documentação de processo com os mesmos critérios.</p>
      <p>Não há <b>ordem obrigatória</b>. Organize as imagens de modo a mostrar melhor o desenvolvimento da investigação e pense em como elas se relacionam com o que você escreve. Na figura, as ${M.SI.images} da estudante hipotética são ${M.KIND_N('work')} obras, ${M.KIND_N('process')} imagens de processo e ${M.KIND_N('detail')} de detalhe; as etiquetas marcam aquelas cujo tamanho ela informa como N/A.</p>
      <p>Qualquer forma 2-D vale: design gráfico, imagem digital, fotografia, colagem, estamparia têxtil, tecelagem, design de moda, ilustração de moda, pintura e gravura estão entre as possibilidades, assim como imagens estáticas de vídeo ou filme e imagens compostas. O trabalho pode vir da aula ou do seu tempo livre, e pode abranger mais de um ano letivo. Obras desta seção também podem ser enviadas em Selected Works, mas não é obrigatório.</p>`,
    cam: { target: [ST.wall, 0.6, 0], az: 4, el: 10, dist: 44 }, lit: 'process', look: { tags: 1 }, scene: 'wall',
    fig: "Obras, processo e um detalhe",
  },
  {
    kicker: '6.2', title: "Indagação, não tema", sub: "a primeira regra de decisão da rubrica",
    body: `
      <p class="lede">A linha A da rubrica começa com uma pergunta, e muitos portfólios param aí: a evidência escrita identifica uma indagação <i>ao descrever descoberta e exploração</i>?</p>
      <p>A rubrica acrescenta: ${q("Uma pergunta ou afirmação que apenas identifica um tema ou assunto não é uma indagação.")} Sua terminologia deixa a diferença exata:</p>
      <ul>
        <li><b>Indagação</b>: ${q(M.TERMS.inquiry)}.</li>
        <li><b>Tema</b>: ${q(M.TERMS.theme)}.</li>
      </ul>
      <p>Um tema diz <i>sobre o quê</i> é a obra. Uma indagação diz o que você vai <i>descobrir</i> ao fazer: quais materiais, processos ou ideias vai testar e o que pode mudar. Um ponto de interrogação não faz uma indagação (${q(M.STATEMENTS[2].text)} só nomeia um tema), e uma indagação nem precisa ser uma pergunta: uma afirmação pode expor o que será explorado.</p>
      <p>A figura faz seis afirmações hipotéticas passarem pelo portão:</p>
      ${tbl(['statement', 'verdict'], M.STATEMENTS.map(s => [s.text, s.inquiry ? "<b>indagação</b>" : "tema ou assunto"]))}
      <p>O teste não é a ambição nem o tamanho. Uma indagação curta passa se descreve descoberta e exploração; um parágrafo longo e sincero sobre um assunto continua reprovado.</p>`,
    cam: { target: [ST.sort - 1.5, 1.2, 0], az: -4, el: 6, dist: 56 }, lit: 'gate', look: {}, scene: 'sort',
    fig: "Indagação ou tema?",
  },
  {
    kicker: '6.2', title: "Perguntas que crescem", sub: "formular e refinar a indagação (Habilidades 1.B, 2.A)",
    body: `
      <p class="lede">Uma indagação costuma ser formulada no início do desenvolvimento do portfólio, a partir das suas experiências e ideias, e depois desenvolvida ao longo do processo. As perguntas são continuamente formuladas, documentadas, desenvolvidas e avaliadas.</p>
      <p>O CED lista maneiras de encontrar uma: refletir sobre a documentação das suas experiências; pensar em trabalhos, conhecimentos, habilidades, intenções e objetivos passados e atuais; perguntar sobre materiais, processos e ideias; escrever questões abertas que comecem com <i>e se</i>, <i>como</i>, <i>por quê</i>; agrupar perguntas parecidas; e avaliá-las e classificá-las pelo seu <b>potencial de descoberta</b>. Troque comentários com os colegas sobre se as perguntas uns dos outros poderiam sustentar um ano de produção.</p>
      <p>Fazer, então, responde à pergunta e a muda. Na figura, uma estudante hipotética começa em ${M.QUESTS[0].when} com ${q(M.QUESTS[0].q)} Seus testes mostram que ${M.QUESTS[0].found}, então em ${M.QUESTS[1].when} ela pergunta ${q(M.QUESTS[1].q)} A crítica mostra que ${M.QUESTS[1].found}, e em ${M.QUESTS[2].when} sua pergunta é ${q(M.QUESTS[2].q)}</p>
      <p>Cada versão é mais estreita e mais testável que a anterior, e cada mudança veio de algo que a obra revelou. Esse percurso, documentado em imagens e texto, é o que a rubrica chama de indagação que <b>guia</b> a investigação: ${q(M.TERMS.guides)}.</p>`,
    cam: { target: [ST.qtree, 0.6, 0], az: -4, el: 6, dist: 62 }, lit: 'questions', look: {}, scene: 'qtree',
    fig: "Uma pergunta, revisada ao fazer",
  },
  {
    kicker: '6.3', title: "Gerar possibilidades", sub: 'experience, documentation and feedback',
    body: `
      <p class="lede">The first skill is to generate possibilities for investigation. Possibilities start in experience, and survive by being documented.</p>
      <ul>
        <li>An <b>experience</b> is an event or occurrence: interacting with your actual surroundings, imagining abstract and fictional concepts, communication, and research. Reflecting on experiences often sparks questions.</li>
        <li><b>Documentation</b> is recording information. It takes many formats: ${M.DOC_FORMATS.join(', ')}. It becomes a resource you return to, and it can be shared with viewers or become part of the investigation itself.</li>
        <li><b>Feedback</b> is information about how someone responds to a work, informal or structured, spoken, written or nonverbal. Ideally it is constructive.</li>
      </ul>
      <p>The figure fills a sketchbook page with ${M.THUMBS} thumbnails, each a different arrangement of the same few parts. The student ranks ${M.RANKED.length} by their potential for discovery and enlarges one into a study. Quantity first, then judgment: a page of possibilities gives you something to choose between, and the rejected ones are still documentation.</p>
      <p>Thumbnails, photographs of the places you return to, swatches of a material, a list of what-if questions, a recording of a conversation: all of it can become evidence later. Date it and keep it.</p>`,
    cam: { target: [ST.thumbs - 0.2, 0.4, 0], az: -6, el: 8, dist: 44 }, lit: 'ranked', look: {}, scene: 'thumbs',
    fig: "Nove possibilidades, uma escolhida",
  },
  {
    kicker: '6.3', title: "Pesquisa, tradições e contexto", sub: "investigar materiais, processos e ideias (Habilidades 1.C–1.E)",
    body: `
      <p class="lede">Investigation includes research: discovering or verifying information. It can confirm your thinking or challenge it.</p>
      <ul>
        <li><b>Indirect and direct research.</b> Research can be indirect, such as examining how a designer’s work shows evidence of inquiry, or direct, such as talking with a physicist about the questions they asked and how they investigated them.</li>
        <li><b>Selecting components</b>. Choosing a material can be spontaneous or strategic. Consider its <b>inherent</b> attributes (observable, physical) and its <b>interpreted</b> ones (determined by context). Selecting one component leads to questions about the others: a material raises questions of process (how can it be used?) and of idea (what concepts and connotations go with it?).</li>
        <li><b>Context</b> is information about when, where, how, why and by whom a work was made and viewed. It affects how the maker and viewers interpret the work.</li>
        <li><b>Traditions.</b> Comparing your materials, processes and ideas with those of artists and designers in other contexts reveals what is distinctive about each. Knowing a tradition lets you decide whether to align with it or challenge it, and documenting its influence demonstrates integrity by acknowledging your references.</li>
        <li><b>Interpretation</b> is understanding based on personal experiences and perspectives. Viewers associate what they see with their own experiences, so asking them what they see is research too.</li>
      </ul>
      <p>In the figure, three kinds of research feed one material, ${M.MATERIAL.name}. Inherent: ${M.MATERIAL.inherent.join(', ')}. Interpreted: ${M.MATERIAL.interpreted.join(', ')}. Choosing it at once raises a question of process and a question of idea.</p>`,
    cam: { target: [ST.select, 0.4, 0], az: -4, el: 6, dist: 60 }, lit: 'material', look: {}, scene: 'select',
    fig: "Um material, três fontes, duas perguntas",
  },
  {
    kicker: '6.4', title: "Prática, experimentação, revisão", sub: "as três palavras da rubrica, definidas",
    body: `
      <p class="lede">A linha B é pontuada por prática, experimentação e revisão, e a rubrica define cada uma. Use as palavras dela exatamente como estão quando escrever.</p>
      ${tbl(['term', "terminologia da rubrica", "na figura"], [["<b>Prática</b>", q(M.TERMS.practice), `um estudo de linha repetido ${M.PRACTICE_N} vezes; a linha se firma`], ["<b>Experimentação</b>", q(M.TERMS.experimentation), "um motivo, uma variável mudada por quadro"], ["<b>Revisão</b>", q(M.TERMS.revision), "uma gravura alterada depois de parar para avaliá-la"]])}
      <p>O CED acrescenta detalhes. A prática deve apoiar o aprendizado e o desenvolvimento. Um experimento pode começar com uma pergunta tão simples quanto <i>E se…?</i>; envolve tentar algo diferente, e os resultados podem surpreender. A revisão pode ser espontânea (mudanças rápidas durante o trabalho) ou metódica (mudanças substanciais depois de parar para avaliar), e muitas vezes se baseia em aproximar os <b>estados real e desejado</b> da obra.</p>
      <p>Os experimentos da figura mudam uma variável de cada vez: ${M.TRIALS.slice(1).map(t => t.v).join(', ')}. Mudar uma coisa por vez é o que torna um resultado legível: dá para dizer o que causou a diferença.</p>
      <p>As três só contam para a linha B quando se relacionam com a investigação. Quinze experimentos sem relação mostram curiosidade, não uma investigação sustentada.</p>`,
    cam: { target: [ST.per - 0.5, 0, 0], az: -4, el: 6, dist: 46 }, lit: 'experiment', look: {}, scene: 'per',
    fig: "Prática, experimentação, revisão",
  },
  {
    kicker: '6.4', title: "Documentação de processo", sub: "evidência de desenvolvimento e de autoria",
    body: `
      <p class="lede">Ao longo da investigação, você documenta, com imagens e palavras, sua prática, experimentação e revisão. Desse registro você escolhe as imagens que melhor as mostram.</p>
      <p>A terminologia da rubrica: <b>documentação de processo</b> é ${q(M.TERMS.processDoc)}</p>
      <ul>
        <li>Pode incluir quaisquer estudos ou materiais exploratórios que você usou, desde que mostrem com clareza a sua autoria e o desenvolvimento de ideias, materiais e processos.</li>
        <li>As imagens de processo devem mostrar evidência de prática, experimentação e revisão, ou de síntese: um olhar sobre a sua indagação, o seu pensamento e o seu fazer.</li>
        <li>Para uma imagem que documenta o processo ou mostra um detalhe, informe N/A no tamanho. Para uma obra finalizada, informe altura × largura × profundidade em polegadas; para um trabalho digital ou virtual, o tamanho da exibição pretendida.</li>
        <li>As diretrizes de pontuação alertam: a documentação de processo, sozinha, não estabelece autoria. Os avaliadores procuram relações visuais e síntese entre as imagens de processo e as obras.</li>
      </ul>
      <p>A figura acompanha uma obra hipotética: um ${M.STAGES.slice(0, -1).join(', a ')}, depois a gravura finalizada de ${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]} in, e um detalhe do ponto em que três camadas se sobrepõem, a evidência que a imagem inteira é pequena demais para mostrar.</p>
      <p>Fotografe ao longo do caminho. O CED alerta que imagens pouco nítidas, desfocadas, sem contraste, distorcidas, muito claras ou escuras, ou com fundos que distraem não ajudam a ter sucesso.</p>`,
    cam: { target: [ST.doc - 1.8, 0.2, 0], az: -4, el: 6, dist: 58 }, lit: 'stages', look: {}, scene: 'doc',
    fig: "Etapas, uma obra, um detalhe",
  },
  {
    kicker: '6.5', title: "Materiais, processos e ideias", sub: "sem relação, relacionados, sintetizados",
    body: `
      <p class="lede">Toda obra é feita de três tipos de componentes, e a linha C pergunta como eles se relacionam.</p>
      ${tbl(['component', "terminologia da rubrica"], M.MPI.map(c => [`<b>${c.name}</b>`, `${c.def}`]))}
      <p>A terminologia acrescenta: ${q(M.AI_NOT_MATERIAL)}</p>
      <p>O CED descreve três possibilidades: materiais, processos e ideias podem ser visualmente sem relação ou desconectados dentro de uma obra; podem estar relacionados ou conectados; ou podem estar <b>sintetizados</b>, o que é ${q(M.TERMS.synthesis)}. A figura leva os três planos por esses estados, que são os três níveis de pontuação da linha C.</p>
      <p>Escreva sobre os componentes menos óbvios. O exemplo do CED: o desenho de uma árvore feito com um graveto carbonizado em um papel encontrado no chão. Em vez de ${q("carvão sobre papel")} e ${q('drawing')}, escreva materiais ${q("graveto queimado sobre papel encontrado")} e processos ${q("coleta, queima, reaproveitamento e desenho de observação")}. A segunda versão mostra como o material e o processo carregam a ideia.</p>
      <p>O exemplo do CED de avanço em direção à síntese: um estudante que investiga os impactos humanos negativos sobre o meio ambiente com fotografia digital pode passar a um processo de <b>antótipo</b>, fazendo imagens efêmeras com materiais fotossensíveis de origem vegetal, de modo que o material e o processo digam por si mesmos o que a ideia diz.</p>`,
    cam: { target: [ST.mpi, 0.4, 0], az: -6, el: 8, dist: 38 }, lit: 'ideas', look: {}, scene: 'mpi',
    fig: "Três componentes se juntando",
  },
  {
    kicker: '6.6', title: "Linha A: Indagação", sub: "evidência escrita e visual de uma indagação",
    body: `
      <p class="lede">A linha A lê a sua resposta ao enunciado de texto 1 e depois as imagens. Suas regras de decisão seguem em ordem, começando pela pontuação 1; o primeiro “não” decide a nota.</p>
      ${rule('A')}
      <p>A primeira regra traz a nota da página 6.2: uma pergunta ou afirmação que apenas identifica um tema ou assunto não é uma indagação e recebe 1, por mais fortes que sejam as imagens. A regra 2 pergunta se as imagens mostram a indagação sendo explorada; <b>exploração</b> é ${q("uma jornada de experimentação e descoberta dirigida pela indagação")}. A regra 3 pergunta se a indagação <b>guia</b> o desenvolvimento: se ela conduz uma experimentação dirigida, escolhas de composição, decisões sobre materiais ou aprofundamento conceitual que resultem em mudança visível.</p>
      ${desc('A')}
      <p>A figura faz três portfólios hipotéticos descerem a escada. Um portfólio cuja indagação é clara e cujas imagens a exploram, mas cuja obra deixa de mudar cedo, para na regra 3: nota 2.</p>`,
    cam: { target: [ST.rowA + 1.2, 0.4, 0], az: -4, el: 6, dist: 40 }, lit: 'ruleA', look: {}, scene: 'rowA',
    fig: "Linha A, decisão por decisão",
  },
  {
    kicker: '6.6', title: "Linha B: Prática, experimentação, revisão", sub: "evidência visual e um texto que a descreve",
    body: `
      <p class="lede">A linha B lê a sua resposta ao enunciado de texto 2 junto com as imagens. Ela precisa dos dois tipos de evidência, e a nota máxima exige que cada um faça algo específico.</p>
      ${rule('B')}
      ${desc('B')}
      <p>Repare no degrau. Para a nota 2, a evidência visual e a escrita de prática, experimentação e revisão precisam <i>se relacionar</i> com a investigação. Para a nota 3, as imagens precisam <i>demonstrar desenvolvimento</i> (${q(M.TERMS.development)}) e o texto precisa <i>descrever maneiras</i> como a investigação se desenvolveu. Um texto que lista etapas (“fiz uma gravura, depois outra”) se relaciona; um texto que diz o que cada teste mostrou e como a obra seguinte mudou por causa dele descreve desenvolvimento.</p>
      <p>Boas imagens de processo é que tornam o desenvolvimento visível: um teste ao lado da obra que ele mudou, ou um antes e depois.</p>`,
    cam: { target: [ST.rowB + 1.2, 0.4, 0], az: -4, el: 6, dist: 40 }, lit: 'ruleB', look: {}, scene: 'rowB',
    fig: "Linha B, decisão por decisão",
  },
  {
    kicker: '6.6', title: "Linhas C e D: síntese e habilidades 2-D", sub: "pontuadas só pelas imagens",
    body: `
      <p class="lede">As linhas C e D são julgadas pela evidência visual. Na linha C, a evidência escrita não é pontuada, mas ler as respostas pode informar a evidência de relações visuais.</p>
      <p><b>Linha C: Materiais, processos e ideias.</b></p>
      ${rule('C')}
      <p><b>Linha D: Habilidades 2-D.</b> Os níveis são definidos: rudimentar significa ${M.LEVELS.rudimentary}; moderado, ${M.LEVELS.moderate}; bom, ${M.LEVELS.good}; avançado, ${M.LEVELS.advanced}.</p>
      ${rule('D')}
      <p>A terceira regra da linha D é a que merece planejamento: a nota 3 exige uma <b>gama de habilidades de boas a avançadas em todas as obras</b>, e não uma peça de vitrine. Uma obra avançada entre obras fracas para na nota 2.</p>
      <p>As habilidades 2-D são os elementos (${M.ELEMENTS.join(', ')}) e os princípios (${M.PRINCIPLES.join(', ')}). As diretrizes de pontuação acrescentam: ${q("Imagem gerada automaticamente não é evidência de habilidade.")} Os critérios de avaliação valem igualmente para todas as mídias.</p>`,
    cam: { target: [ST.rowCD - 0.5, 0.6, 0], az: -4, el: 6, dist: 56 }, lit: 'ruleD', look: {}, scene: 'rowCD',
    fig: "Linhas C e D",
  },
  {
    kicker: '6.6', title: "Como as linhas se somam", sub: "linhas independentes, ponderadas; preponderância da evidência",
    body: `
      <p class="lede">As ${M.SI.images} imagens são avaliadas em conjunto segundo quatro critérios, cada um pontuado separadamente de 1 a 3.</p>
      <p>As notas gerais de pontuação: pontue cada linha de forma independente, usando os critérios da rubrica, as regras de decisão e a <b>preponderância da evidência</b>; comece pela pontuação 1; as notas podem diferir entre as linhas. A terminologia define preponderância como ${q(M.TERMS.preponderance)}. Na linha hipotética da figura, ${M.PREP.k} de ${M.PREP.of} imagens mostram o critério: mais da metade. Uma imagem brilhante não sustenta uma linha; uma imagem fraca também não a derruba.</p>
      <p>A nota da seção é calculada a partir do peso relativo das quatro linhas:</p>
      ${tbl(['row', 'criterion', 'weight'], [['A', "Indagação", `${W.A}%`], ['B', "Prática, experimentação e revisão", `${W.B}%`], ['C', "Materiais, processos e ideias (síntese)", `${W.C}%`], ['D', "Habilidades 2-D", `${W.D}%`]])}
      <p>As linhas B e C juntas respondem por ${W.B + W.C}% da seção. A figura alterna três portfólios hipotéticos com padrões diferentes: as linhas são mesmo independentes, então um portfólio pode tirar 1 em indagação e 3 em síntese.</p>
      <p>Cada seção é lida por pelo menos ${M.READERS} avaliadores. Como as notas das seções se combinam na nota AP de 1 a 5 está no Capítulo 7.</p>`,
    cam: { target: [ST.weights - 0.8, 0.6, 0], az: -6, el: 8, dist: 46 }, lit: 'weights', look: {}, scene: 'weights',
    fig: "Quatro linhas, ponderadas",
  },
  {
    kicker: '6.7', title: "O texto e os campos", sub: "dois enunciados de 850 caracteres; cinco campos por imagem",
    body: `
      <p class="lede">Você responde a dois enunciados, com no máximo ${M.SI.prompt} caracteres cada, incluindo espaços. Ortografia, gramática e pontuação não são avaliadas; a relevância é.</p>
      <p><b>Enunciado 1</b> (pontuado na linha A): ${q(M.PROMPTS[0])}</p>
      <p><b>Enunciado 2</b> (pontuado na linha B): ${q(M.PROMPTS[1])}</p>
      <p>As respostas mais bem-sucedidas se relacionam com clareza com as imagens, respondem direta e completamente aos enunciados e dão evidência de uma investigação sustentada baseada em indagação, por meio de prática, experimentação e revisão.</p>
      <p>Para cada imagem, você também identifica:</p>
      ${tbl(['field', 'maximum'], M.FIELDS.map(f => [f.name, f.max ? `${f.max} caracteres, incluindo espaços` : "N/A para imagens de processo ou de detalhe"]))}
      <p>Os processos têm ${F('proc').max} caracteres aqui, contra ${M.SW_PROC} em Selected Works: espaço para nomear os testes e as mudanças por trás de cada imagem.</p>
      <p>Uma resposta hipotética ao enunciado 1, com ${M.SAMPLE1_LEN} caracteres: ${q(M.SAMPLE1)} Ela nomeia um processo testado sobre uma ideia, diz o que foi descoberto e como a pesquisa e um chat de IA moldaram as perguntas, não as imagens.</p>`,
    cam: { target: [ST.write - 4.5, 0.8, 0], az: -4, el: 6, dist: 48 }, lit: 'prompts', look: {}, scene: 'write',
    fig: "Dois enunciados e cinco campos",
  },
  {
    kicker: '6.8', title: "Integridade, fontes e IA", sub: "o Acordo de Integridade Artística e as regras de IA de 2026-27",
    body: `
      <p class="lede">Todo trabalho enviado deve ser uma criação original sua. Ao enviar, você atesta: ${q(M.AFFIRM)}</p>
      <p><b>Obras preexistentes.</b> Qualquer envio que use fotografias, imagens ou obras preexistentes de qualquer tipo deve cumprir as duas condições:</p>
      <ul>${M.PREEXISTING.map(p => `<li>${p}</li>`).join('')}</ul>
      <p>Cite a fonte no campo de citação da imagem. <b>Imagem gerada automaticamente</b> é ${q(M.TERMS.automated)} Ela conta como material-fonte preexistente, deve ser citada e transformada, e não pode ser um componente visual principal da obra final.</p>
      <p><b>IA</b>, como as diretrizes de pontuação de 2026-27 a enunciam:</p>
      ${tbl(['allowed', "não permitido"], [[M.AI_ALLOWED[0], M.AI_NOT[0]], [M.AI_ALLOWED[1], M.AI_NOT[1]]])}
      <p>Se aparecer imagem de IA generativa na obra final enviada, os avaliadores não a creditam como evidência e pontuam apenas as partes criadas pelo estudante. Deixar de citar obras preexistentes, usar IA generativa na obra final ou se passar por autor do trabalho de outra pessoa pode levar o College Board a cancelar a nota. A mesma obra não pode ser enviada em mais de um portfólio de AP Art and Design.</p>`,
    cam: { target: [ST.ai, 1.2, 0], az: -4, el: 6, dist: 62 }, lit: 'genAI', look: {}, scene: 'ai',
    fig: "Onde a IA é permitida",
  },
  {
    kicker: '6.9', title: "Planejando o ano", sub: "das primeiras possibilidades ao prazo de maio",
    body: `
      <p class="lede">O AP Digital Portfolio abre em ${M.OPENS}. O prazo é ${M.DEADLINE}. Entre as duas datas há um ano de produção, e ${M.SI.images} imagens são menos do que parecem quando você conta os testes e as revisões.</p>
      <p>A figura monta um plano hipotético, mês a mês:</p>
      ${tbl(['month', 'images', 'focus'], M.PLAN.map((p, i) => [p.m, `${M.PLAN_CUM[i]}`, p.task]))}
      <p>Hábitos que ajudam em todas as linhas:</p>
      <ul>
        <li><b>Escreva a indagação cedo e continue revisando-a.</b> Date cada versão e anote o que a fez mudar. Esse registro é a maior parte do enunciado 1.</li>
        <li><b>Fotografe cada etapa</b>, bem iluminada e em foco, para poder escolher as imagens de processo depois, em vez de desejar tê-las.</li>
        <li><b>Mude uma coisa de cada vez</b> quando experimentar, e anote o que cada teste mostrou. Esse registro é a maior parte do enunciado 2.</li>
        <li><b>Use a rubrica ao longo do caminho.</b> O CED sugere aplicá-la de forma formativa o ano todo, em críticas com os colegas e o professor.</li>
        <li><b>Deixe o último mês para a seleção e a sequência.</b> Escolha as ${M.SI.images} imagens que melhor mostram o desenvolvimento, coloque-as em uma ordem que o conte e escreva dentro dos limites.</li>
      </ul>`,
    cam: { target: [ST.year + 0.6, 1.0, 0], az: -4, el: 6, dist: 70 }, lit: 'images', look: {}, scene: 'year',
    fig: "Um ano, mês a mês",
  },
];

const wallU = s => M.U(s, 'wall');
const ruleFacts = row => s => { const c = M.cycle(s, `row${row}`, M.CASES[row].length), x = M.CASES[row][c.k]; return [['portfolio', x.who], ['answers', x.ans.map(a => a ? 'yes' : 'no').slice(0, M.stopAt(x.ans) + 1).join(', ')], ['score', `${M.score(row, x.ans)}`]]; };
const ruleText = row => `Linha ${row}, ${M.RULES[row].name}: ${M.RULES[row].steps.length} decisões, lidas a partir da pontuação 1.`;
export const PLATES = {
  thread: { text: "A indagação: uma pergunta-guia que atravessa a seção toda, imagem após imagem.", facts: s => [["imagens mostradas", `${M.wallShown(wallU(s))} of ${M.SI.images}`], ['section', `${M.SI.share}% da pontuação`]] },
  works: { text: "Obras finalizadas: cada gravura sobrepõe folhas translúcidas ao disco vermelho da hora (hipotético).", facts: () => [['works', `${M.KIND_N('work')}`], ['size', "altura × largura × profundidade, em polegadas"]] },
  process: { text: "Imagens de processo: estudos e testes. Avaliadas com os mesmos critérios das obras finalizadas.", facts: () => [["imagens de processo", `${M.KIND_N('process')}`], ['size', 'N/A']] },
  detail: { text: "Um detalhe: um close, enviado apenas quando mostra uma evidência que a imagem inteira não mostra.", facts: () => [['details', `${M.KIND_N('detail')}`], ['size', 'N/A']] },
  belt: { text: "Afirmações hipotéticas que um estudante poderia escrever para o enunciado 1, uma de cada vez.", facts: s => { const c = M.cycle(s, 'sort', M.STATEMENTS.length); return [['statement', `${c.k + 1} of ${M.STATEMENTS.length}`]]; } },
  gate: { text: "A primeira decisão da linha A: a evidência escrita identifica uma indagação ao descrever descoberta e exploração?", facts: () => [["não é uma indagação", "uma pergunta ou afirmação que apenas identifica um tema ou assunto"]] },
  inquiryTray: { text: "Afirmações que descrevem o que será explorado e descoberto.", facts: () => [['count', `${M.STATEMENTS.filter(s => s.inquiry).length} of ${M.STATEMENTS.length}`]] },
  themeTray: { text: "Afirmações que só nomeiam um assunto: um tema ou um tópico. A linha A dá 1.", facts: () => [['count', `${M.STATEMENTS.filter(s => !s.inquiry).length} of ${M.STATEMENTS.length}`]] },
  statement: { text: "A afirmação em julgamento.", facts: s => { const st = M.STATEMENTS[M.cycle(s, 'sort', M.STATEMENTS.length).k]; return [['verdict', st.inquiry ? 'inquiry' : "tema ou assunto"], ['why', st.why]]; } },
  questions: { text: "Três versões de uma indagação hipotética, cada uma refinada pelo que a produção revelou.", facts: () => M.QUESTS.map(x => [x.when, x.q]) },
  making: { text: "O fazer entre as versões: prática e experimentação que respondem à pergunta e a mudam.", facts: () => M.QUESTS.slice(0, -1).map(x => [x.when, `found: ${x.found}`]) },
  book: { text: "Um caderno de esboços: a documentação das experiências se torna um recurso para quem cria.", facts: () => [['formats', M.DOC_FORMATS.slice(0, 4).join(', ') + ' …']] },
  thumbs: { text: "Miniaturas: possibilidades rápidas, cada uma um arranjo diferente das mesmas partes.", facts: () => [['thumbnails', `${M.THUMBS}`]] },
  ranked: { text: 'The possibilities ranked by their potential for discovery.', facts: () => [['ranked', `${M.RANKED.length} of ${M.THUMBS}`]] },
  pursued: { text: "A escolhida: ampliada em um estudo.", facts: () => [['pursued', '1']] },
  material: { text: `Um material escolhido, ${M.MATERIAL.name}.`, facts: () => [['inherent', M.MATERIAL.inherent.join(', ')], ['interpreted', M.MATERIAL.interpreted.join(', ')]] },
  research: { text: "Pesquisa: descobrir ou verificar informações. Indireta (estudando trabalhos) ou direta (conversando com alguém).", facts: () => M.SOURCES.map(x => [x.name.toLowerCase(), x.text]) },
  asks: { text: 'Selecting one component leads to questions about the others.', facts: () => M.ASKS.map(a => [a.to.toLowerCase(), a.q]) },
  practice: { text: `Prática: “${M.TERMS.practice}”.`, facts: () => [['tries', `${M.PRACTICE_N}`], ['shows', "a linha se firma"]] },
  experiment: { text: `Experimentação: “${M.TERMS.experimentation}”.`, facts: () => M.TRIALS.slice(1).map((t, i) => [`test ${i + 1}`, t.v]) },
  revision: { text: `Revisão: “${M.TERMS.revision}”.`, facts: () => [["baseado em", "estados real e desejado da obra"]] },
  stages: { text: "Documentação de processo: evidência de desenvolvimento usada para demonstrar autoria.", facts: () => M.STAGES.slice(0, -1).map(x => [x, "tamanho N/A"]) },
  final: { text: "A obra finalizada a que as etapas levaram (hipotética).", facts: () => [['size', `${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]} pol`]] },
  detailD: { text: "Uma imagem de detalhe: o close do ponto em que três camadas se sobrepõem.", facts: () => [['size', 'N/A']] },
  materials: { text: `Materiais: ${M.MPI[0].def}.`, facts: () => [["não são materiais", "Ferramentas de IA (para fins de pontuação)"]] },
  processes: { text: `Processos: ${M.MPI[1].def}.`, facts: () => [["limite do campo", `${F('proc').max} caracteres por imagem`]] },
  ideas: { text: `Ideias: ${M.MPI[2].def}.`, facts: s => [['now', M.MPI_STATES[M.mpiAt(M.U(s, 'mpi')).k]]] },
  unified: { text: "Síntese: os três integrados em um resultado unificado.", facts: () => [["linha C", '3']] },
  ...Object.fromEntries(M.ROWS.flatMap(r => [
    [`rule${r}`, { text: ruleText(r), facts: () => M.RULES[r].steps.map((st, i) => [`${i + 1}. if no`, `${st.no}`]).concat([["todos sim", `${M.RULES[r].yes}`]]) }],
    [`score${r}`, { text: "Pontuações de 1 a 3. O primeiro “não” dá a nota ao lado.", facts: ruleFacts(r) }],
    [`token${r}`, { text: "Um portfólio hipotético descendo as regras.", facts: ruleFacts(r) }],
  ])),
  weights: { text: "O peso das quatro linhas na seção.", facts: () => M.ROWS.map(r => [`row ${r}`, `${W[r]}%`]) },
  rowScores: { text: "Cada linha pontuada pelos próprios critérios, de 1 a 3. As notas podem diferir entre as linhas.", facts: s => { const p = M.PORTFOLIOS[M.cycle(s, 'weights', M.PORTFOLIOS.length).k]; return [[p.name, M.ROWS.map(r => `${r} ${p.s[r]}`).join(' · ')]]; } },
  prep: { text: "Preponderância: mais da metade da evidência.", facts: () => [["mostra", `${M.PREP.k} of ${M.PREP.of}`]] },
  prompts: { text: `Dois enunciados, com no máximo ${M.SI.prompt} caracteres cada, incluindo espaços.`, facts: () => [["enunciado 1", "linha A"], ["enunciado 2", "linha B"], ['sample', `${M.SAMPLE1_LEN} characters`]] },
  fields: { text: "O que você identifica para cada uma das 15 imagens.", facts: () => M.FIELDS.map(f => [f.name.toLowerCase(), f.max ? `${f.max}` : "N/A para processo ou detalhe"]) },
  phases: { text: "O processo artístico, da pesquisa à obra final enviada.", facts: () => [['stages', M.PHASES.join(', ')]] },
  genAI: { text: "IA generativa: permitida nas fases iniciais; proibida na obra final enviada.", facts: () => [['allowed', M.PHASES.filter((_, i) => M.genAllowed(i)).join(', ')], ['prohibited', M.PHASES.at(-1)]] },
  editAI: { text: "A IA não generativa pode ser usada para editar imagens criadas pelo estudante em todas as fases.", facts: () => [['allowed', "todas as fases"]] },
  source: { text: "Uma imagem preexistente: com crédito total e transformada de forma observável pela prática, experimentação e revisão do próprio estudante.", facts: () => [['field', `citação da imagem, ${F('cite').max} caracteres`]] },
  months: { text: "O ano letivo, de agosto a maio.", facts: () => [['opens', M.OPENS], ['deadline', M.DEADLINE]] },
  images: { text: "Imagens feitas, mês a mês (um plano hipotético).", facts: s => { const k = M.yearMonth(M.U(s, 'year')); return [['month', M.PLAN[k].m], ['images', `${M.PLAN_CUM[k]} of ${M.SI.images}`]]; } },
  deadline: { text: "O prazo de envio de 2027.", facts: () => [['deadline', M.DEADLINE]] },
};
