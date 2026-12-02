// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; made-up examples are labelled as such.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const pc1 = x => `${(100 * x).toFixed(1)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sg = x => `${x > 0 ? '+' : x < 0 ? '−' : ''}${Math.abs(x).toFixed(2)}`;
const A = M.ASCH, L = M.MIL, F = M.FC;
const fc = k => F.rows.find(r => r.key === k);

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Psicologia social e personalidade", sub: "situações, atitudes, personalidade, motivação e emoção",
    body: `
      <p class="lede">A psicologia social estuda como nos explicamos, nos julgamos e nos influenciamos uns aos outros, e como a situação em que estamos molda o que fazemos. A psicologia da personalidade faz a pergunta oposta: o que permanece igual em uma pessoa de uma situação para a seguinte?</p>       <p>A figura mostra a colisão mais famosa entre as duas. Sete pessoas julgam qual de três linhas corresponde a uma quarta. Seis são atores, instruídos a dar a mesma resposta errada; o único participante real responde em sexto lugar. Sozinhas, as pessoas acertam isso quase sempre. Com o grupo, cerca de um terço das respostas acompanhou o grupo.</p>       <p>Este capítulo cobre, em ordem: como explicamos o comportamento (atribuição) e percebemos as pessoas; como as atitudes se formam e mudam; a conformidade, a obediência e o comportamento em grupos; as teorias psicodinâmica, humanista, sociocognitiva e dos traços da personalidade; a motivação; e a emoção.</p>       <p>O exame de AP dá a esta unidade 15–25% de seu peso. A maioria das questões descreve um cenário e pergunta que conceito ele mostra, ou descreve um estudo e pergunta sobre seu delineamento e seus resultados.</p>`,
    cam: { target: [ST.asch - 0.4, 2.6, 0], az: -18, el: 12, dist: 51 }, lit: 'subject', look: {}, scene: 'asch',
    fig: "Um contra o grupo",
  },
  {
    kicker: '4.1', title: "Atribuição: pessoa ou situação?", sub: "causas disposicionais e situacionais, e os vieses na escolha",
    body: `
      <p class="lede">A <b>teoria da atribuição</b> (Fritz Heider) descreve como explicamos o comportamento: pela pessoa ou pela situação.</p>
      <ul>
        <li>Uma atribuição <b>disposicional</b> (interna) coloca a causa na pessoa: traços, habilidade, esforço, atitudes.</li>
        <li>Uma atribuição <b>situacional</b> (externa) coloca a causa nas circunstâncias: sorte, outras pessoas, a tarefa, o ambiente.</li>
      </ul>
      <p>Não pesamos as duas de forma justa. Na figura, o mesmo tropeço é explicado duas vezes. Ao observar outra pessoa, o observador carrega o lado da pessoa na balança; ao explicar o próprio tropeço, o ator carrega o lado da situação.</p>
      <ul>
        <li><b>Erro fundamental de atribuição</b>: ao explicar o comportamento dos outros, superestimamos as disposições e subestimamos a situação. Em um estudo clássico (Jones e Harris, 1967), leitores julgaram que os autores de redações pró-Castro eram favoráveis a Castro, mesmo ao saberem que o lado deles havia sido designado.</li>
        <li><b>Viés ator–observador</b>: explicamos as nossas ações pela situação (nós a vemos) e as ações dos outros por suas disposições (vemos a pessoa, não a situação dela).</li>
        <li><b>Viés autosservidor</b>: atribuímos a nós o sucesso (‘estudei muito’) e culpamos a situação pelo fracasso (‘a prova foi injusta’), e tendemos a nos ver como melhores que a média.</li>
      </ul>
      <p>O erro fundamental de atribuição tende a ser mais forte em culturas individualistas, que enfatizam a pessoa; em culturas coletivistas, as pessoas dão mais atenção à situação e aos papéis.</p>`,
    cam: { target: [ST.attrib, 2.8, 0], az: -8, el: 10, dist: 40 }, lit: 'person', look: {}, scene: 'attrib',
    fig: "Pesando a pessoa e a situação",
  },
  {
    kicker: '4.1', title: "Estilo explicativo e lócus de controle", sub: "como as pessoas costumam explicar o que acontece com elas",
    body: `
      <p class="lede">As pessoas mostram um padrão previsível na forma de explicar os acontecimentos bons e ruins de sua própria vida e da dos outros: seu <b>estilo explicativo</b>, otimista ou pessimista. A diferença prevê como lidam com as coisas.</p>
      <p>O <b>estilo explicativo</b> (Martin Seligman) classifica as explicações de um evento ruim em três dimensões, mostradas na figura:</p>
      ${tbl(['dimension', 'pessimistic', 'optimistic'], M.STYLE.map(d => [d.key, d.bad, d.good]))}
      <p>Um estudante que vai mal numa prova e diz ‘sou burro, nunca vou entender isso e sou ruim na escola em geral’ tem um <b>estilo explicativo pessimista</b>: interno, estável, global. Quem diz ‘não estudei o bastante para esta prova, nesta unidade’ tem um estilo <b>otimista</b>. O estilo pessimista está ligado a desistir (desamparo aprendido) e à depressão; o otimista, à persistência e a uma saúde melhor.</p>
      <p>O <b>locus de controle</b> (Julian Rotter) é a crença sobre quem controla os resultados:</p>
      <ul>
        <li>um <b>locus interno</b>: os resultados dependem do meu próprio esforço e das minhas escolhas;</li>
        <li>um <b>locus externo</b>: os resultados dependem de sorte, destino ou pessoas poderosas.</li>
      </ul>
      <p>Pessoas com locus interno tendem a realizar mais, lidar melhor com o estresse e cuidar melhor da saúde. Note a diferença: o locus de controle é uma crença geral sobre o controle; o estilo explicativo é como a pessoa explica eventos particulares, sobretudo os ruins.</p>`,
    cam: { target: [ST.locus + 0.6, 2.9, 0], az: 0, el: 6, dist: 43 }, lit: 'explain', look: {}, scene: 'locus',
    fig: "Três maneiras de explicar um fracasso",
  },
  {
    kicker: '4.1', title: "Percepção de pessoas", sub: "mera exposição, profecia autorrealizável, comparação social",
    body: `
      <p class="lede">Como percebemos as pessoas, nós mesmos incluídos, depende da familiaridade, das expectativas e de com quem nos comparamos.</p>
      <ul>
        <li><b>Efeito de mera exposição</b> (Robert Zajonc): a exposição repetida a um estímulo aumenta o gosto por ele. Rostos, palavras e músicas desconhecidos são avaliados como mais agradáveis depois de vistos ou ouvidos várias vezes.</li>
        <li><b>Profecia autorrealizável</b>: uma expectativa leva a um comportamento que a faz se realizar. Rosenthal e Jacobson (1968) disseram a professores que certos alunos, na verdade escolhidos ao acaso, estavam prestes a florescer intelectualmente; esses alunos, sobretudo nas séries iniciais, tiveram mais ganho em um teste de QI ao fim do ano. As expectativas dos professores mudaram o modo como tratavam os alunos.</li>
        <li><b>Comparação social</b> (Leon Festinger): julgamos nossas habilidades e opiniões comparando-nos com os outros. A <b>comparação social ascendente</b> (com quem está melhor) pode motivar ou desanimar; a <b>comparação social descendente</b> (com quem está pior) protege a autoestima.</li>
        <li><b>Privação relativa</b>: a sensação de estar pior do que aqueles com quem nos comparamos, seja qual for a nossa situação real.</li>
      </ul>
      <p>Na figura (números fictícios), seu salário fica em US$${M.COMP.you} mil por ano o tempo todo. Diante de um grupo de comparação com média de US$${M.mean(M.COMP.down)} mil você se sente bem de vida; diante de um com média de US$${Math.round(M.mean(M.COMP.up))} mil o mesmo salário parece uma perda.</p>`,
    cam: { target: [ST.compare, 2.8, 0], az: -16, el: 14, dist: 43 }, lit: 'others', look: {}, scene: 'compare',
    fig: "O mesmo salário, duas comparações",
  },
  {
    kicker: '4.2', title: "Estereótipos, preconceito e discriminação", sub: "pensar, sentir e agir em relação a grupos",
    body: `
      <p class="lede">As atitudes em relação a grupos têm três partes: o que acreditamos, o que sentimos e o que fazemos.</p>
      <ul>
        <li>Um <b>estereótipo</b> é uma crença generalizada sobre um grupo de pessoas (cognitivo). Os estereótipos podem reduzir a carga cognitiva ao fazer julgamentos; podem ser causa ou resultado de percepções e experiências enviesadas, e muitas vezes são a base do preconceito e da discriminação.</li>
        <li>O <b>preconceito</b> é uma atitude injustificada, geralmente negativa, em relação a um grupo e seus membros (afetivo).</li>
        <li>A <b>discriminação</b> é um comportamento negativo injustificado em relação a um grupo ou a seus membros (comportamental).</li>
      </ul>
      <p>As atitudes podem ser <b>explícitas</b> (conscientes, passíveis de relato) ou <b>implícitas</b>: mantidas sem que se tenha consciência delas, ou sem reconhecê-las. Os vieses abaixo são estudados como avaliações negativas implícitas dos outros. As atitudes implícitas são medidas de forma indireta, por exemplo pela rapidez com que as pessoas associam grupos a palavras boas ou ruins (o Teste de Associação Implícita).</p>
      <p>Vários vieses sustentam o preconceito:</p>
      <ul>
        <li><b>Viés endogrupal</b>: favorecer o nosso grupo (‘nós’) em relação aos outros (‘eles’), mesmo quando os grupos são formados arbitrariamente.</li>
        <li><b>Viés de homogeneidade do exogrupo</b>: ver os membros de outros grupos como mais parecidos entre si do que os do nosso. Na figura, o exogrupo é tão variado quanto o endogrupo, mas é visto como todo igual.</li>
        <li><b>Etnocentrismo</b>: julgar outras culturas pelos padrões da própria e ver a própria como superior.</li>
        <li><b>Fenômeno do mundo justo</b>: a crença de que o mundo é justo, de modo que as pessoas recebem o que merecem; leva a culpar as vítimas por seu infortúnio.</li>
      </ul>
      <p>Os estereótipos também persistem por meio do <b>viés de confirmação</b> (notar o que se encaixa) e da <b>perseverança da crença</b> (manter uma crença depois que sua base foi desacreditada).</p>`,
    cam: { target: [ST.groups, 1.2, 0], az: -6, el: 28, dist: 40 }, lit: 'outgroup', look: {}, scene: 'groups',
    fig: "“São todos iguais”",
  },
  {
    kicker: '4.2', title: "Dissonância cognitiva", sub: "quando ações e atitudes discordam, as atitudes costumam mudar",
    body: `
      <p class="lede">As atitudes guiam o comportamento, mas o comportamento também molda as atitudes. A <b>teoria da dissonância cognitiva</b> (Leon Festinger) diz que sentimos tensão quando dois pensamentos nossos, ou um pensamento e uma ação, são incoerentes, e agimos para reduzi-la, muitas vezes mudando a atitude.</p>
      <p><b>Festinger e Carlsmith (1959).</b> Estudantes homens de Stanford passaram uma hora em tarefas tediosas: colocar carretéis em uma bandeja, girar pinos um quarto de volta por vez. Depois, a maioria recebeu US$ 1 ou US$ 20 para dizer ao próximo participante (um cúmplice) que as tarefas eram divertidas. Um grupo de controle fez as tarefas, mas não disse nada a ninguém. Depois, todos avaliaram o quanto as tarefas tinham sido agradáveis, de −5 a +5:</p>
      ${tbl(['condition', 'rating'], F.rows.map(r => [r.paid ? `pago ${r.name} para mentir` : "controle (sem mentira)", sg(r.rating)]))}
      <p>O grupo de US$ 20 teve <b>justificação externa</b> suficiente para a mentira: ‘fiz pelo dinheiro’. A avaliação deles (${sg(fc('twenty').rating)}) ficou perto da do grupo de controle (${sg(fc('control').rating)}). O grupo de US$ 1 teve pouca: para fazer suas palavras e crenças combinarem, passou a acreditar que as tarefas eram razoavelmente agradáveis (${sg(fc('one').rating)}). <b>A recompensa menor produziu a mudança maior de atitude.</b></p>
      <p>A dissonância é reduzida mudando a atitude, mudando o comportamento ou acrescentando uma justificativa (‘todo mundo faz’). Ela explica por que as pessoas valorizam aquilo por que sofreram para conseguir e por que, depois de uma escolha difícil, avaliam melhor a opção escolhida.</p>`,
    cam: { target: [ST.dissonance, 3.9, 0], az: -8, el: 6, dist: 34 }, lit: 'one', look: {}, scene: 'dissonance',
    fig: "Uma recompensa pequena, uma grande mudança",
  },
  {
    kicker: '4.3', title: "Persuasão", sub: "o modelo de probabilidade de elaboração e como conseguir um sim",
    body: `
      <p class="lede">A <b>persuasão</b> é o uso de técnicas para convencer a si mesmo ou aos outros de determinadas ideias, ações ou crenças. Depende da rota que uma mensagem percorre e de como é apresentada.</p>
      <p>O <b>modelo de probabilidade de elaboração</b> (Richard Petty e John Cacioppo) diz que uma mensagem persuade por uma de duas rotas, conforme o quanto o público pensa sobre ela.</p>
      <ul>
        <li><b>Rota central</b>: quando as pessoas estão motivadas e são capazes de pensar na mensagem, ponderam seus argumentos. Argumentos fortes produzem uma mudança de atitude que dura, resiste a contra-argumentos e prevê o comportamento.</li>
        <li><b>Rota periférica</b>: quando estão distraídas, desinteressadas ou incapazes, respondem a pistas: um orador atraente ou famoso, um tom confiante, o simples número de argumentos. A mudança é mais rápida, mas mais temporária.</li>
      </ul>
      <p>Na figura, a mensagem vermelha para em cada portão (o público está motivado? é capaz? os argumentos são fortes?) e constrói uma mudança duradoura; a azul passa direto pelas pistas e sua mudança se desfaz.</p>
      <p>O <b>efeito halo</b> é um exemplo da rota periférica: uma boa característica, como a atratividade, colore nosso julgamento sobre outras, como honestidade ou competência.</p>
      <p>Duas técnicas para obter aquiescência:</p>
      <ul>
        <li><b>Pé na porta</b>: obter primeiro a concordância com um pedido pequeno; um maior tem então mais chance de ser aceito.</li>
        <li><b>Porta na cara</b>: fazer um pedido grande que será recusado e depois um menor, que agora parece uma concessão a ser retribuída.</li>
      </ul>`,
    cam: { target: [ST.elm, 1.0, 0], az: -10, el: 32, dist: 46 }, lit: 'arg', look: {}, scene: 'elm',
    fig: "Duas rotas de persuasão",
  },
  {
    kicker: '4.3', title: "Conformidade", sub: "as linhas de Asch e por que as pessoas vão junto",
    body: `
      <p class="lede">A <b>conformidade</b> é ajustar nosso comportamento ou pensamento para combinar com um padrão do grupo.</p>
      <p><b>Solomon Asch</b> (anos 1950) sentou um participante a uma mesa com outros que ele acreditava serem participantes também; todos, menos ele, eram cúmplices. Em cada tentativa, todos diziam em voz alta qual de três linhas correspondia a uma linha padrão. Em ${A.critical} de ${A.trials} tentativas, os cúmplices davam todos a mesma resposta errada.</p>
      <ul>
        <li>Sozinhas, as pessoas erravam em menos de ${pc(A.alone)} desses julgamentos.</li>
        <li>Com o grupo, ${pc1(A.conform)} das respostas nas tentativas críticas acompanhavam a maioria errada.</li>
        <li>Cerca de ${pc(A.once)} dos participantes se conformaram pelo menos uma vez; cerca de ${pc(A.never)} nunca o fizeram.</li>
      </ul>
      <p>A conformidade aumentou com o tamanho de uma maioria unânime até cerca de três ou quatro, depois se estabilizou; uma única outra pessoa dando a resposta certa a reduziu drasticamente. Foi maior quando as respostas eram dadas em voz alta do que por escrito.</p>
      <p>A <b>teoria da influência social</b> propõe que a pressão social para se comportar ou pensar de certas maneiras é de dois tipos:</p>
      <ul>
        <li><b>Influência social normativa</b>: ir junto para ser querido e aceito, ou para evitar a rejeição. Os participantes de Asch na maioria sabiam a resposta certa.</li>
        <li><b>Influência social informacional</b>: aceitar as opiniões dos outros como evidência sobre a realidade. É mais forte quando a situação é ambígua, como nos estudos de Muzafer Sherif, em que os grupos convergiam para uma estimativa comum de quanto um ponto de luz parado numa sala escura parecia se mover.</li>
      </ul>
      <p>As <b>normas sociais</b>, as regras compartilhadas de comportamento esperado, orientam ambas. A conformidade em estudos do tipo de Asch tende a ser maior em culturas coletivistas do que em individualistas.</p>`,
    cam: { target: [ST.asch, 2.8, 0], az: 10, el: 10, dist: 42 }, lit: 'group', look: {}, scene: 'asch',
    fig: "Qual linha corresponde?",
  },
  {
    kicker: '4.3', title: "Obediência", sub: "o gerador de choques de Milgram",
    body: `
      <p class="lede"><b>Obediência</b> é seguir as ordens de uma autoridade. Stanley Milgram perguntou até onde pessoas comuns iriam.</p>
      <p><b>Milgram (1963).</b> ${L.n} homens de 20 a 50 anos da região de New Haven responderam a um anúncio de um estudo sobre memória em Yale. Um sorteio combinado fazia de cada um o ‘professor’; o ‘aprendiz’ era um cúmplice amarrado a uma cadeira na sala ao lado. A cada resposta errada, o professor devia dar um choque mais forte de um gerador com ${M.MIL_SW} chaves, de ${L.step} a ${L.max} volts em passos de ${L.step} volts, rotuladas de ‘${L.bands[0]}’ a ‘${L.bands[L.bands.length - 2]}’ e ‘${L.bands[L.bands.length - 1]}’. Nenhum choque real foi dado. Quando o professor hesitava, o experimentador usava uma série fixa de incentivos para que continuasse.</p>
      ${tbl(['volts', "parou aqui", "ainda obedecendo"], L.stops.map(([v, k]) => [v, k, M.milLeft(v)]).concat([[`${L.max}`, '—', M.MIL_FULL]]))}
      <p>Todos os ${L.n} foram até pelo menos ${L.stops[0][0]} volts, quando o aprendiz batia na parede. ${M.MIL_DEFY} pararam entre ${L.stops[0][0]} e ${L.stops[L.stops.length - 1][0]} volts; ${M.MIL_FULL} de ${L.n} (${pc(M.MIL_FULL / L.n)}) obedeceram até a última chave, de ${L.max} volts. Muitos suaram, tremeram e protestaram, mas continuaram.</p>
      <p>Em variações posteriores, a obediência caiu quando o aprendiz estava na mesma sala, quando o experimentador dava ordens por telefone e quando outros ‘professores’ se recusavam; permaneceu alta quando a autoridade estava perto e parecia legítima.</p>
      <p>O engano do estudo e o estresse que causou ajudaram a moldar as regras de ética de hoje: consentimento informado, direito de desistir, esclarecimento final (debriefing) e revisão por um comitê de ética em pesquisa.</p>`,
    cam: { target: [ST.milgram, 2.6, 0], az: -6, el: 6, dist: 53 }, lit: 'obey', look: {}, scene: 'milgram',
    fig: "Até onde foram",
  },
  {
    kicker: '4.3', title: "Os outros na sala", sub: "facilitação social, ociosidade social, desindividuação e o efeito espectador",
    body: `
      <p class="lede">A mera presença de outras pessoas muda o quanto nos esforçamos, como nos comportamos e se ajudamos.</p>
      <ul>
        <li><b>Facilitação social</b>: a presença dos outros eleva a ativação, o que melhora o desempenho em tarefas simples ou bem aprendidas e o prejudica em tarefas difíceis ou novas (Robert Zajonc). Norman Triplett (1898) constatou que ciclistas pedalavam mais rápido com outros do que sozinhos.</li>
        <li><b>Ociosidade social</b>: as pessoas se esforçam menos ao trabalhar em grupo por um objetivo comum do que sozinhas, quando sua própria contribuição não pode ser identificada.</li>
        <li><b>Desindividuação</b>: a perda de autoconsciência e de autocontrole em grupos que trazem ativação e anonimato, como em multidões e online.</li>
      </ul>
      <p>O <b>efeito espectador</b>: uma pessoa tem menos probabilidade de ajudar numa emergência quando há outras presentes. A causa é a <b>difusão de responsabilidade</b>: cada um supõe que outro vai agir.</p>
      <p><b>Darley e Latané (1968)</b> fizeram estudantes conversar por um interfone, cada um em uma sala separada. Uma voz, uma gravação, começou a ter uma convulsão. O participante acreditava que o grupo de discussão tinha duas pessoas (o participante e a vítima), três ou seis:</p>
      ${tbl(["outros ouvindo", "ajudaram antes de a convulsão acabar"], M.BYS.map(b => [b.others ? `${b.others}` : 'none', pc(b.helped)]))}
      <p>Para ajudar, o espectador precisa notar o evento, interpretá-lo como emergência, assumir responsabilidade, e então decidir como ajudar e agir. A calma dos outros pode travar o segundo passo e a presença deles, o terceiro.</p>`,
    cam: { target: [ST.bystander, 1.7, 0], az: -8, el: 8, dist: 40 }, lit: 'help', look: {}, scene: 'bystander',
    fig: "Quanto mais ouvintes, menos ajuda",
  },
  {
    kicker: '4.3', title: "Decisões em grupo e cultura", sub: "polarização de grupo, pensamento de grupo, falso consenso",
    body: `
      <p class="lede">Os grupos não fazem simplesmente a média das opiniões de seus membros.</p>
      <ul>
        <li><b>Polarização de grupo</b>: a discussão entre pessoas de mesma opinião reforça a visão para a qual o grupo já tendia. Na figura (atitudes inventadas numa escala de −3 a +3), um grupo inclinado a favor termina mais a favor, e um inclinado contra termina mais contra, de modo que os dois grupos se afastam.</li>
        <li><b>Pensamento de grupo</b> (groupthink; Irving Janis): o desejo de harmonia num grupo que toma decisões se sobrepõe a um exame realista das alternativas. Sinais: ilusão de invulnerabilidade e de unanimidade, autocensura, pressão sobre os dissidentes. Os exemplos de Janis incluíram a fracassada invasão da Baía dos Porcos (1961). Remédios: um líder que não revela a opinião no início, um advogado do diabo, especialistas externos.</li>
        <li><b>Efeito do falso consenso</b>: superestimar o quanto os outros compartilham nossas opiniões e comportamentos.</li>
      </ul>
      <p>A cultura define as normas que os grupos impõem:</p>
      <ul>
        <li>O <b>individualismo</b> dá prioridade a metas pessoais e define a identidade por traços pessoais.</li>
        <li>O <b>coletivismo</b> dá prioridade às metas do grupo (família, comunidade, local de trabalho) e define a identidade pelo pertencimento.</li>
        <li>O <b>multiculturalismo</b> é valorizar e manter várias identidades culturais dentro de uma mesma sociedade.</li>
      </ul>
      <p>Os grupos no trabalho são objeto da <b>psicologia industrial-organizacional (I/O)</b>: como as pessoas se desempenham no local de trabalho, as melhores práticas de gestão do trabalho, as relações entre pessoas que trabalham juntas e como as pessoas se sentem em relação ao trabalho, incluindo o <b>burnout</b>.</p>`,
    cam: { target: [ST.polar, 1.5, 0], az: -4, el: 6, dist: 34 }, lit: 'pro', look: {}, scene: 'polar',
    fig: "Conversa, e o afastamento",
  },
  {
    kicker: '4.3', title: "Conflito e ajuda", sub: "armadilhas sociais, objetivos superordenados, altruísmo",
    body: `
      <p class="lede">Uma <b>armadilha social</b> é uma situação em que cada parte, perseguindo racionalmente seu próprio interesse, produz um resultado pior para todos.</p>
      <p>No <b>dilema do prisioneiro</b> (penas inventadas na figura: anos para você, anos para o outro) dois suspeitos são interrogados separadamente. Seja o que o outro fizer, confessar lhe dá menos tempo: ${M.PD.dc[0]} em vez de ${M.PD.cc[0]} se ele ficar calado, ${M.PD.dd[0]} em vez de ${M.PD.cd[0]} se ele confessar. Assim os dois confessam e pegam ${M.PD.dd[0]} anos cada um, embora ambos calados tivessem dado ${M.PD.cc[0]} a cada um. A <b>tragédia dos comuns</b> é a mesma armadilha com um recurso compartilhado: a pesca extra de cada pescador esvazia o mar.</p>
      <p>As <b>metas superordenadas</b> são metas compartilhadas que se sobrepõem às diferenças e exigem cooperação. No estudo da <b>Caverna dos Ladrões</b> (Robbers Cave) de Muzafer Sherif (1954), 22 meninos de onze anos num acampamento de verão foram divididos em dois grupos, as Águias e as Cascavéis. As competições os transformaram em inimigos, e simplesmente reuni-los não ajudou. Problemas que precisavam dos dois grupos, como restabelecer o abastecimento de água do acampamento, reduziram a hostilidade.</p>
      <p>O <b>comportamento pró-social</b> é o comportamento que beneficia os outros:</p>
      <ul>
        <li><b>Altruísmo</b>: consideração desinteressada pelo bem-estar dos outros. Alguns pesquisadores sugerem que as pessoas agem de forma pró-social porque contraem uma dívida social, como descrevem as duas normas abaixo.</li>
        <li><b>Teoria da troca social</b>: ajudamos quando os benefícios para nós superam os custos.</li>
        <li>A <b>norma da reciprocidade</b>: devemos ajudar quem nos ajudou.</li>
        <li>A <b>norma da responsabilidade social</b>: devemos ajudar quem depende de nós, possam ou não retribuir.</li>
      </ul>`,
    cam: { target: [ST.matrix, 1.0, 0.4], az: -20, el: 34, dist: 37 }, lit: 'pdnow', look: {}, scene: 'matrix',
    fig: "A armadilha de cada um por si",
  },
  {
    kicker: '4.4', title: "Teorias psicodinâmicas", sub: "o inconsciente, id, ego e superego, e mecanismos de defesa",
    body: `
      <p class="lede">A visão <b>psicodinâmica</b> de Sigmund Freud: a personalidade é moldada por motivos e conflitos inconscientes, muitos enraizados na infância. A mente é como um iceberg, em grande parte abaixo da superfície da consciência.</p>
      <ul>
        <li>O <b>id</b>: impulsos inconscientes que buscam gratificação imediata (o princípio do prazer).</li>
        <li>O <b>ego</b>: o executivo em grande parte consciente, que atende às exigências do id de maneiras realistas (o princípio da realidade).</li>
        <li>O <b>superego</b>: ideais e padrões internalizados, a consciência moral.</li>
      </ul>
      <p>Quando os impulsos do id entram em conflito com o superego ou com a realidade, surge a ansiedade. O ego se protege com <b>mecanismos de defesa</b>, distorções inconscientes da realidade:</p>
      <ul>
        <li><b>Repressão</b>: empurrar pensamentos ameaçadores para fora da consciência (a base dos demais).</li>
        <li><b>Negação</b>: recusar-se a aceitar uma realidade dolorosa.</li>
        <li><b>Deslocamento</b>: transferir um impulso para um alvo mais seguro (com raiva do chefe, grita com o cachorro).</li>
        <li><b>Projeção</b>: ver nos outros os próprios impulsos inaceitáveis.</li>
        <li><b>Racionalização</b>: desculpas autojustificadoras para o próprio comportamento.</li>
        <li><b>Formação reativa</b>: expressar o oposto de um sentimento inaceitável.</li>
        <li><b>Regressão</b>: retroceder a uma fase anterior, mais infantil.</li>
        <li><b>Sublimação</b>: canalizar um impulso para uma atividade socialmente valorizada.</li>
      </ul>
      <p>Os <b>testes projetivos</b> tentam sondar a mente pré-consciente e inconsciente por meio de respostas a estímulos ambíguos: as manchas de tinta de <b>Rorschach</b>, o <b>Teste de Apercepção Temática</b> (histórias sobre figuras ambíguas). Os críticos apontam sua baixa fidedignidade e validade e a dificuldade de testar a teoria de Freud. Pesquisas posteriores apoiam alguns de seus temas em forma moderna: grande parte da vida mental é inconsciente, e as pessoas de fato defendem sua autoestima.</p>`,
    cam: { target: [ST.iceberg + 0.6, -1.4, 0], az: -10, el: 6, dist: 40 }, lit: 'impulse', look: {}, scene: 'iceberg',
    fig: "Abaixo da superfície",
  },
  {
    kicker: '4.4', title: "Teorias humanistas", sub: "Maslow, Rogers e o self",
    body: `
      <p class="lede">Os psicólogos humanistas se voltaram do que dá errado para como as pessoas saudáveis crescem. Enfatizam o livre-arbítrio, o self e o impulso para a <b>autorrealização</b>: realizar o próprio potencial.</p>
      <p><b>Abraham Maslow</b> (sua hierarquia está fora do escopo do exame AP, mas enquadra a tendência autorrealizadora que o exame cobre) organizou as necessidades numa <b>hierarquia</b>: ${M.MASLOW.join(', ')}. Em geral, as necessidades inferiores precisam ser atendidas antes que as superiores nos motivem; a figura as preenche de baixo para cima. As pessoas autorrealizadas, em seus estudos, eram autoaceitas, centradas em problemas e abertas, com poucos relacionamentos profundos.</p>
      <p>A visão centrada na pessoa de <b>Carl Rogers</b>: as pessoas crescem em direção ao seu potencial num clima de</p>
      <ul>
        <li><b>consideração positiva incondicional</b>: aceitação sejam quais forem os defeitos;</li>
        <li><b>autenticidade</b>: abertura sobre os próprios sentimentos;</li>
        <li><b>empatia</b>: compreender e refletir os sentimentos do outro.</li>
      </ul>
      <p>O centro da personalidade é o <b>autoconceito</b>, nossas respostas a ‘quem sou eu?’. Quando a aceitação vem apenas com condições de valor, o autoconceito e a experiência real divergem e surge a ansiedade; quando o autoconceito corresponde à experiência, a pessoa é <b>congruente</b>.</p>
      <p>A avaliação usa questionários e entrevistas sobre o self, como comparar o self real com o self ideal. Os críticos consideram os conceitos vagos e difíceis de testar, e a visão otimista demais sobre a natureza humana.</p>`,
    cam: { target: [ST.pyramid + 1.2, 2.4, 0], az: -14, el: 14, dist: 34 }, lit: 'met', look: {}, scene: 'pyramid',
    fig: "De baixo para cima",
  },
  {
    kicker: '4.5', title: "Teorias sociocognitivas", sub: "determinismo recíproco e autoeficácia",
    body: `
      <p class="lede">A visão <b>sociocognitiva</b> (Albert Bandura) entende o comportamento como aprendido por condicionamento e observação e moldado pela forma como pensamos sobre nossas situações.</p>
      <p><b>Determinismo recíproco</b>: o comportamento, os fatores pessoais (pensamentos, crenças, sentimentos, traços) e o ambiente influenciam-se mutuamente. Na figura, a influência corre nos dois sentidos ao longo de cada lado. Uma estudante que acredita ser boa em matemática (pessoa) entra no clube de matemática (comportamento), onde conhece amigos que a desafiam (ambiente), o que reforça sua crença.</p>
      <ul>
        <li><b>Autoeficácia</b>: a crença na própria capacidade de ter sucesso numa tarefa específica. A alta autoeficácia leva a mais esforço e persistência; cresce com o sucesso passado, ao ver outros como nós terem sucesso, com o incentivo e com a calma.</li>
        <li><b>Autoconceito</b>: como nos vemos, e como nos vemos em relação aos outros. A autoeficácia e a <b>autoestima</b> (sentimentos de valor próprio) contribuem para ele.</li>
        <li>O locus de controle (página 4.1) também é uma ideia sociocognitiva.</li>
      </ul>
      <p>Os pesquisadores sociocognitivos avaliam as pessoas em situações realistas, com base no princípio de que o melhor preditor do comportamento futuro é o comportamento passado em situações semelhantes. Os críticos dizem que a teoria dá pouca atenção à emoção e às influências biológicas sobre a personalidade.</p>`,
    cam: { target: [ST.triad, 2.6, 0], az: -6, el: 8, dist: 34 }, lit: 'influence', look: {}, scene: 'triad',
    fig: "Cada um agindo sobre os outros",
  },
  {
    kicker: '4.5', title: "Teorias dos traços", sub: "os Cinco Grandes e os inventários de personalidade",
    body: `
      <p class="lede">As teorias dos traços descrevem a personalidade como um conjunto de características duradouras, os <b>traços</b>, que levam a respostas típicas a estímulos.</p>
      <p>A <b>análise fatorial</b>, um método estatístico, encontra grupos de itens de teste que andam juntos, reduzindo centenas de palavras de traços a poucas dimensões básicas. A mais bem apoiada é os <b>Cinco Grandes</b> (Big Five, modelo dos cinco fatores, Robert McCrae e Paul Costa):</p>
      <ul>
        <li><b>Abertura à experiência</b>: imaginativo, curioso, que prefere variedade;</li>
        <li><b>Conscienciosidade</b>: organizado, cuidadoso, disciplinado;</li>
        <li><b>Extroversão</b>: sociável, expansivo, energizado pelos outros;</li>
        <li><b>Amabilidade</b>: de bom coração, confiante, prestativo;</li>
        <li><b>Neuroticismo</b> (baixa estabilidade emocional): ansioso, inseguro, autocompadecido.</li>
      </ul>
      <p>Cada um é uma dimensão, não um tipo: todos se situam em algum ponto ao longo dos cinco. Na figura, dois perfis inventados em percentis: ${M.PROF.map(p => `${p.name.toLowerCase()} alto em ${M.BIG5.filter((_, i) => p.p[i] >= 70).map(n => n.toLowerCase()).join(' and ')}`).join('; ')}.</p>
      <p>Os <b>inventários de personalidade</b> são questionários longos nos quais as pessoas relatam seus sentimentos e comportamentos típicos, pontuados de forma objetiva; o Inventário Multifásico Minnesota de Personalidade (MMPI) é o mais pesquisado. Bons inventários precisam ser <b>fidedignos</b> (resultados consistentes) e <b>válidos</b> (medir o que dizem medir).</p>
      <p>Os traços são bastante estáveis na vida adulta e influenciados por genes e pelo ambiente. Prevêem o comportamento médio em muitas situações melhor do que qualquer ato isolado, um ponto no longo debate sobre pessoas e situações.</p>`,
    cam: { target: [ST.big5, 2.6, 0], az: -6, el: 6, dist: 34 }, lit: 'profile', look: {}, scene: 'big5',
    fig: "Cinco dimensões de uma pessoa",
  },
  {
    kicker: '4.6', title: "Teorias da motivação", sub: "impulsos, ativação, incentivos e necessidades",
    body: `
      <p class="lede">A <b>motivação</b> é uma necessidade ou desejo que energiza e dirige o comportamento. Cada teoria explica alguns motivos melhor do que outros.</p>
      <ul>
        <li><b>Teoria do instinto</b>: comportamento movido por <b>instintos</b>, padrões de comportamento inatos, tipicamente fixos, em resposta a certos estímulos. Muitos animais não humanos são motivados por instintos; os humanos não parecem mostrar comportamento instintivo.</li>
        <li><b>Teoria da redução do impulso</b>: uma necessidade fisiológica (de comida, água) cria um estado de excitação, um <b>impulso</b> (drive), que nos leva a reduzi-lo, mantendo um estado interno estável, a <b>homeostase</b>.</li>
        <li><b>Teoria da ativação</b>: buscamos um nível ótimo de ativação, então também agimos para elevá-lo (curiosidade, brincadeira) quando estamos entediados. A <b>teoria da busca de sensações</b> (Marvin Zuckerman): o nível de necessidade de experiências variadas e novas é a base da motivação. Seus tipos são busca de experiências, busca de emoção ou aventura, desinibição e suscetibilidade ao tédio.</li>
        <li><b>Teoria do incentivo</b>: estímulos positivos ou negativos no ambiente puxam o comportamento. A <b>motivação extrínseca</b> é fazer algo por uma recompensa externa ou para evitar punição; a <b>motivação intrínseca</b> é fazê-lo por si mesmo. Recompensar uma atividade de que já se gosta pode minar a motivação intrínseca (o <b>efeito de superjustificação</b>).</li>
        <li><b>Teoria da autodeterminação</b> (Edward Deci e Richard Ryan): as pessoas são motivadas por motivações intrínsecas (internas) ou extrínsecas (externas), e são mais automotivadas quando três necessidades são atendidas: <b>autonomia</b>, <b>competência</b> e <b>pertencimento</b> (relacionamento).</li>
      </ul>
      <p>A <b>lei de Yerkes–Dodson</b>: o desempenho aumenta com a ativação até um nível ótimo e depois cai. O melhor nível é mais baixo para tarefas difíceis e mais alto para tarefas fáceis ou bem praticadas. A figura desenha a lei de forma esquemática: dois U invertidos, com a tarefa difícil, em vermelho, atingindo o pico com menos ativação do que a fácil, em azul.</p>`,
    cam: { target: [ST.yd, 2.8, 0], az: -4, el: 6, dist: 43 }, lit: 'hard', look: {}, scene: 'yd',
    fig: "Ativação e desempenho",
  },
  {
    kicker: '4.6', title: "Fome e conflitos motivacionais", sub: "os sinais do corpo e escolhas que puxam para dois lados",
    body: `
      <p class="lede">A fome mostra como biologia, mente e cultura se combinam num só motivo.</p>
      <ul>
        <li>A <b>grelina</b>, um hormônio secretado pelo estômago vazio, sinaliza fome ao cérebro.</li>
        <li>A <b>leptina</b>, secretada pelas células de gordura, sinaliza ao cérebro que reduza o apetite e aumente o metabolismo; ela acompanha as reservas de gordura de mais longo prazo do corpo.</li>
        <li>A <b>insulina</b>, do pâncreas, controla a glicose no sangue.</li>
        <li>O <b>hipotálamo</b> integra esses sinais e regula a fome e o peso corporal.</li>
      </ul>
      <p>Fatores externos também importam: a presença de comida, a hora do dia e os encontros sociais em torno das refeições influenciam o comer, e aprendemos preferências de sabor com nossa cultura.</p>
      <p>O <b>pertencimento</b>, a necessidade de formar e manter relações próximas com os outros, também motiva o comportamento: as pessoas buscam aceitação e sentem sofrimento quando excluídas.</p>
      <p>Kurt Lewin descreveu os <b>conflitos motivacionais</b> da escolha:</p>
      <ul>
        <li><b>Aproximação–aproximação</b>: escolher entre duas opções atraentes (duas boas faculdades). Em geral se resolve com relativa facilidade.</li>
        <li><b>Evitação–evitação</b>: escolher entre duas opções pouco atraentes (estudar para uma prova que você teme ou ser reprovado). As pessoas hesitam, presas entre elas.</li>
        <li><b>Aproximação–evitação</b>: uma meta com características atraentes e pouco atraentes (um emprego bem pago numa cidade de que você não gosta). De perto, os inconvenientes pesam mais, então as pessoas se aproximam e recuam.</li>
      </ul>
      <p>A figura percorre os três em sequência: setas vermelhas puxam em direção a metas atraentes, setas azuis afastam de metas pouco atraentes.</p>`,
    cam: { target: [ST.lewin, 1.6, 0], az: -8, el: 14, dist: 34 }, lit: 'forces', look: {}, scene: 'lewin',
    fig: "Puxado e empurrado",
  },
  {
    kicker: '4.7', title: "Emoção", sub: "teorias, expressão e cultura",
    body: `
      <p class="lede">Uma <b>emoção</b>, ou afeto, é um processo psicológico complexo, distinto do raciocínio ou do conhecimento, que reflete fatores internos e externos. Combina ativação fisiológica, comportamento expressivo e experiência consciente. As teorias do início do século 20 discordam sobre a ordem das partes fisiológica e cognitiva: em sucessão, ao mesmo tempo, ou com um rótulo cognitivo necessário. Na figura, cada uma em sequência (o exame pergunta sobre as ideias, não sobre os nomes das teorias):</p>
      <ul>
        <li><b>Teoria de James–Lange</b>: sentimos emoção porque percebemos a resposta do nosso corpo. O estímulo causa ativação; a consciência da ativação é a emoção (‘tremo, logo tenho medo’).</li>
        <li><b>Teoria de Cannon–Bard</b>: o estímulo desencadeia a ativação e a emoção sentida ao mesmo tempo, de forma independente.</li>
        <li><b>Teoria dos dois fatores de Schachter–Singer</b>: a emoção precisa de ativação fisiológica mais um rótulo cognitivo para ela. Em seu estudo de 1962, participantes que receberam injeção de epinefrina sem ser informados de seus efeitos tendiam a assumir o humor de um cúmplice eufórico ou irritado.</li>
        <li><b>Teoria da avaliação cognitiva de Lazarus</b>: primeiro avaliamos o que um evento significa para nós; a avaliação produz a ativação e a emoção. Outros (Robert Zajonc, Joseph LeDoux) mostraram que algumas reações emocionais vêm antes de qualquer pensamento consciente, por uma via rápida até a amígdala.</li>
      </ul>
      <p>Expressão da emoção:</p>
      <ul>
        <li>As <b>expressões faciais</b> de algumas emoções básicas (alegria, tristeza, medo, raiva, surpresa, nojo) são reconhecidas entre culturas (Paul Ekman), embora as pesquisas sobre quão universais são as emoções mostrem resultados mistos.</li>
        <li>As <b>regras de exibição</b> são normas sobre quando e quanto mostrar uma emoção. Elas e os <b>eliciadores</b> da emoção (o que a desencadeia) diferem entre culturas e, dentro de uma cultura, podem diferir por gênero, idade e classe socioeconômica.</li>
        <li><b>Hipótese do feedback facial</b>: fazer uma expressão pode reforçar o sentimento correspondente, o que apoia teorias em que a experiência fisiológica vem antes da cognitiva; as pesquisas que a testam produziram resultados mistos.</li>
        <li><b>Teoria de ampliar e construir</b> (broaden-and-build; Barbara Fredrickson): as emoções positivas ampliam a consciência e estimulam novos pensamentos e ações e, com o tempo, constroem recursos duradouros, como habilidades e relacionamentos; as emoções negativas estreitam a consciência, o pensamento e a ação.</li>
      </ul>`,
    cam: { target: [ST.emotion - 0.4, 2.4, 0], az: -6, el: 6, dist: 43 }, lit: 'path', look: {}, scene: 'emotion',
    fig: "O que vem primeiro?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const asch = s => M.U(s, 'asch');
const milV = s => M.milV(M.U(s, 'milgram'));
export const PLATES = {
  table: { text: "A mesa: sete pessoas, seis delas cúmplices, respondendo em voz alta uma após a outra.", facts: () => [['seated', `${A.n}`], ["participantes reais", '1']] },
  standard: { text: "A linha-padrão. Cada tentativa pergunta qual linha de comparação corresponde a ela.", facts: () => [['trials', `${A.trials}`], ["tentativas críticas", `${A.critical}`]] },
  comparison: { text: "As linhas de comparação. Uma corresponde claramente; as outras diferem de modo visível. Os comprimentos aqui são uma ilustração.", facts: () => [["resposta certa", A.right], ["a resposta do grupo", A.wrong], ["erros sozinho", `under ${pc(A.alone)}`]] },
  group: { text: "Os cúmplices: atores instruídos a dar a mesma resposta errada nas tentativas críticas.", facts: s => [["já responderam", `${Math.min([...Array(A.n).keys()].filter(i => i !== A.subject && M.aschSays(i, asch(s))).length, A.n - 1)} of ${A.n - 1}`]] },
  subject: { text: "O único participante real, respondendo em sexto. Ele vai confiar nos próprios olhos ou no grupo?", facts: () => [["se conformaram (respostas críticas)", pc1(A.conform)], ["pelo menos uma vez", `about ${pc(A.once)}`], ['never', `about ${pc(A.never)}`]] },
  balance: { text: "Uma explicação do comportamento, pesando a pessoa contra a situação.", facts: s => [['now', M.U(s, 'attrib') < 0.5 ? `the ${M.ATTR[0].who}` : `the ${M.ATTR[1].who}`]] },
  person: { text: "Uma atribuição disposicional (interna): a causa está na pessoa. Os observadores tendem a isso: o erro fundamental de atribuição.", facts: () => [['examples', "traços, habilidade, esforço"]] },
  situation: { text: "Uma atribuição situacional (externa): a causa está nas circunstâncias. Os atores que explicam a si mesmos tendem a isso.", facts: () => [['examples', "sorte, a tarefa, outras pessoas"]] },
  tracks: { text: "As três dimensões do estilo explicativo (Seligman).", facts: () => M.STYLE.map(d => [d.key, `${d.bad.split(':')[0]} or ${d.good.split(':')[0]}`]) },
  explain: { text: "A explicação de um evento ruim, movendo-se entre um estilo pessimista e um otimista.", facts: s => [['style', M.styleW(M.clk(s, 'locus')) < 0.5 ? 'pessimistic' : 'optimistic']] },
  you: { text: "Seu salário, o mesmo o tempo todo (um valor fictício).", facts: () => [['pay', `US$${M.COMP.you} mil por ano`]] },
  others: { text: "O grupo de comparação. Medido contra ele, o mesmo salário parece melhor ou pior.", facts: s => { const w = M.compW(M.clk(s, 'compare')); return [["média deles", `$${Math.round(M.mean(M.COMP.down.map((d, i) => d + (M.COMP.up[i] - d) * w)))}k`], ['comparison', w < 0.5 ? 'downward' : 'upward']]; } },
  ingroup: { text: "O endogrupo, ‘nós’: visto como um conjunto de indivíduos variados.", facts: () => [['bias', "viés endogrupal: favorecer a nós"]] },
  outgroup: { text: "O exogrupo, ‘eles’: tão variado quanto o endogrupo, mas percebido como todo igual.", facts: () => [['bias', "homogeneidade do exogrupo"]] },
  control: { text: "O grupo de controle fez as tarefas tediosas e não disse a ninguém que eram divertidas.", facts: () => [['rating', sg(fc('control').rating)]] },
  one: { text: "Recebeu US$ 1 para dizer que as tarefas tediosas eram agradáveis: pouco para justificar a mentira, então mudou de atitude.", facts: () => [['rating', sg(fc('one').rating)], ['scale', "−5 a +5"]] },
  twenty: { text: "Recebeu US$ 20 para dizer que as tarefas eram agradáveis: o dinheiro justificou a mentira, então a atitude não mudou.", facts: () => [['rating', sg(fc('twenty').rating)]] },
  message: { text: "Uma mensagem persuasiva.", facts: () => [['model', "probabilidade de elaboração (Petty e Cacioppo)"]] },
  routes: { text: "A rota central exige motivação e capacidade de pensar; a rota periférica funciona por pistas.", facts: () => [['central', M.ELM.central.join('; ')], ["pistas periféricas", M.ELM.peripheral.join('; ')]] },
  attitude: { text: "A mudança de atitude resultante: duradoura pela rota central, breve pela periférica.", facts: () => [['central', "duradoura, prevê o comportamento"], ['peripheral', 'temporary']] },
  arg: { text: "A mensagem a caminho, por uma rota ou pela outra.", facts: s => [['now', M.U(s, 'elm') < 0.48 ? "rota central" : "rota periférica"]] },
  obey: { text: `Participantes ainda obedecendo em cada voltagem: todos os ${L.n} até ${L.stops[0][0]} V, depois ${M.MIL_DEFY} recusas, restando ${M.MIL_FULL}.`, facts: s => [['volts', `${Math.round(milV(s) / L.step) * L.step}`], ["ainda obedecendo", `${M.milLeft(milV(s))} of ${L.n}`]] },
  generator: { text: `O gerador de choques: ${M.MIL_SW} chaves em passos de ${L.step} volts. O aprendiz era um cúmplice e não recebeu choques.`, facts: s => { const k = Math.max(Math.floor(milV(s) / L.step) - 1, 0); return [['pressed', `${Math.floor(milV(s) / L.step)} of ${M.MIL_SW}`], ['label', L.bands[M.milBand(k)]]]; } },
  help: { text: "A parcela que foi buscar ajuda antes de a convulsão acabar, conforme quantos outros acreditavam estar ouvindo.", facts: () => M.BYS.map(b => [b.others ? (b.others > 1 ? `${b.others} others` : `${b.others} other`) : 'alone', pc(b.helped)]) },
  crowd: { text: "O participante (vermelho) e os outros que ele acreditava estarem ouvindo (azul, na verdade gravações).", facts: () => [['cause', "difusão de responsabilidade"]] },
  pro: { text: "Um grupo inclinado a favor: depois de discutir entre si, mais fortemente a favor (atitudes fictícias).", facts: s => [['average', `+${M.mean(M.POL.pro.map(x => M.polAt(x, M.polW(M.clk(s, 'polar'))))).toFixed(1)}`]] },
  con: { text: "Um grupo inclinado contra: depois da discussão, mais fortemente contra (atitudes fictícias).", facts: s => [['average', `−${Math.abs(M.mean(M.POL.con.map(x => M.polAt(x, M.polW(M.clk(s, 'polar')))))).toFixed(1)}`]] },
  payoffs: { text: "A matriz de retornos: cada par de escolhas e os anos que cada suspeito cumpre (fictícios).", facts: () => [["os dois calados", `${M.PD.cc[0]} and ${M.PD.cc[1]}`], ["os dois confessam", `${M.PD.dd[0]} and ${M.PD.dd[1]}`]] },
  pdyou: { text: "Seus anos de prisão em cada resultado.", facts: () => [["melhor para você", `${M.PD.dc[0]}: você confessa, o outro fica calado`]] },
  pdother: { text: "Os anos do outro suspeito em cada resultado.", facts: () => [["melhor para ele", `${M.PD.cd[1]}: o outro confessa, você fica calado`]] },
  pdnow: { text: "Onde as escolhas chegam, passo a passo: a melhor jogada de cada suspeito leva os dois ao pior resultado.", facts: s => { const [k, t] = M.PD_PATH[M.pdAt(s).k]; return [['now', t], ['years', `${M.PD[k][0]} and ${M.PD[k][1]}`]]; } },
  water: { text: "A superfície da consciência. No quadro de Freud, a maior parte da mente fica abaixo dela.", facts: () => [['above', 'conscious'], ['below', "pré-consciente, inconsciente"]] },
  mind: { text: "Os níveis de consciência: consciente, pré-consciente (recuperável), inconsciente.", facts: () => [['largest', "o inconsciente"]] },
  ego: { text: "O ego, trabalhando pelo princípio da realidade, desvia os impulsos com mecanismos de defesa.", facts: s => [["defesa agora", M.DEF[M.defAt(s).k].name]] },
  outlet: { text: "Uma saída socialmente aceita, como arte, esporte ou trabalho: para onde a sublimação envia o impulso.", facts: () => [['defense', 'sublimation']] },
  impulse: { text: "Um impulso do id, que trabalha pelo princípio do prazer e busca satisfação já.", facts: s => [['meets', `${M.DEF[M.defAt(s).k].name}: ${M.DEF[M.defAt(s).k].text}`]] },
  needs: { text: "A hierarquia de necessidades de Maslow, das fisiológicas na base à autorrealização no topo.", facts: () => [['levels', `${M.MASLOW.length}`]] },
  met: { text: "As necessidades atendidas até agora: um nível motiva quando os abaixo dele estão satisfeitos.", facts: s => { const f = Math.floor(M.maslowFill(M.U(s, 'pyramid')) + 1e-9); return [['met', f ? M.MASLOW.slice(0, f).join(', ') : "nenhum ainda"]]; } },
  rd0: { text: "Fatores pessoais: pensamentos, crenças, expectativas, autoeficácia, traços.", facts: () => [["age sobre", "comportamento e ambiente"]] },
  rd1: { text: "Comportamento: o que a pessoa realmente faz.", facts: () => [["age sobre", "pessoa e ambiente"]] },
  rd2: { text: "O ambiente: a situação, outras pessoas, recompensas e punições.", facts: () => [["age sobre", "pessoa e comportamento"]] },
  influence: { text: "Determinismo recíproco (Bandura): cada um dos três influencia os outros dois, nos dois sentidos.", facts: () => [['theory', 'social-cognitive']] },
  profile: { text: "Um perfil dos Cinco Grandes, em percentis (pessoas fictícias).", facts: s => { const w = M.big5W(M.clk(s, 'big5')); return M.BIG5.map((n, i) => [n, `${Math.round(M.PROF[0].p[i] + (M.PROF[1].p[i] - M.PROF[0].p[i]) * w)}`]); } },
  average: { text: "O percentil 50: metade das pessoas pontua abaixo dele.", facts: () => [['percentile', '50']] },
  hard: { text: "Uma tarefa difícil: o desempenho atinge o pico com um nível mais baixo de ativação (esquemático).", facts: s => { const x = M.ydX(M.clk(s, 'yd')); return [['arousal', x.toFixed(1)], ['performance', `${pc(M.ydPerf(x, M.YD.hard))} do melhor`]]; } },
  easy: { text: "Uma tarefa fácil ou bem praticada: o desempenho atinge o pico com um nível mais alto de ativação (esquemático).", facts: s => { const x = M.ydX(M.clk(s, 'yd')); return [['arousal', x.toFixed(1)], ['performance', `${pc(M.ydPerf(x, M.YD.easy))} do melhor`]]; } },
  chooser: { text: "Uma pessoa diante de uma escolha.", facts: s => [['conflict', M.LEWIN[M.lewinAt(s).k].name]] },
  goals: { text: "As opções: vermelho para o que atrai, azul para o que repele.", facts: s => [['now', M.LEWIN[M.lewinAt(s).k].text]] },
  forces: { text: "A aproximação (vermelho) puxa em direção a um objetivo; a evitação (azul) afasta dele.", facts: s => [['conflict', M.LEWIN[M.lewinAt(s).k].name]] },
  stim: { text: "O estímulo: um evento, como um cão rosnando.", facts: () => [['example', "um cão rosnando"]] },
  arousal: { text: "Ativação fisiológica: coração disparado, respiração rápida e suor do sistema nervoso simpático.", facts: () => [['system', "sistema nervoso simpático"]] },
  cognition: { text: "Cognição: avaliar o evento e rotular a ativação.", facts: () => [["entra em cena", "Schachter–Singer, Lazarus"]] },
  emotion: { text: "A emoção, sentida conscientemente.", facts: () => [['example', 'fear']] },
  path: { text: "A ordem dos eventos, segundo cada teoria.", facts: s => { const t = M.EMO[M.emoAt(s).k]; return [['theory', t.name], ['', t.text]]; } },
};
