// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const f = M.f;
const TS_EX = M.tend(M.NACH, M.PS_EX), DRIVE_P = M.DRIVE_EX.h * M.DRIVE_EX.d;
const lastW = M.CET.weeks;

export const PAGES = [
  {
    kicker: "Capítulo 14", title: "Psicologia do esporte", sub: "personalidade: traços e situações",
    body: `
      <p class="lede">A personalidade é o conjunto de características que tornam uma pessoa única e moldam como ela tende a pensar, sentir e se comportar. Os psicólogos do esporte perguntam se ela prevê quem pratica esporte e quem tem sucesso nele.</p> <ul> <li>As <b>teorias dos traços</b> dizem que o comportamento vem de traços estáveis e duradouros dentro da pessoa. Eysenck descreveu duas dimensões: <b>introversão–extroversão</b> e <b>estabilidade–neuroticismo</b>. Seus quatro cantos correspondem aos antigos temperamentos:</li> </ul> ${tbl(['type', 'meaning'], M.QUADS.map(q => [q.name, q.is]))} <p>As teorias dos traços preveem mal o comportamento: um traço descreve o que alguém costuma fazer, não o que fará em um dia específico. Um jogador calmo no treino pode ser agressivo em uma final.</p> <p>A <b>visão interacionista</b> combina os dois: o comportamento é função da pessoa e do ambiente, <b>B = f(P, E)</b>. Na figura, o ponto azul é a posição do traço de um jogador de rúgbi hipotético; o ponto vermelho é o comportamento que resulta em cada uma de ${M.SITUATIONS.length} situações. Os treinadores usam essa visão quando preveem como um atleta vai reagir sob pressão, em vez de confiar só em um teste de personalidade.</p>`,
    cam: { target: [ST.traits + 1, 5.2, 0], az: -6, el: 8, dist: 54 }, lit: 'behavior', look: {}, scene: 'traits',
    fig: "Traço e situação",
  },
  {
    kicker: "C.1.1 · IB SEHS HL", title: "Aprendendo uma personalidade", sub: "aprendizagem social e mudança de personalidade",
    body: `
      <p class="lede">A teoria da aprendizagem social (Bandura) diz que o comportamento, inclusive muito do que chamamos de personalidade, é aprendido observando os outros e copiando o que é reforçado.</p> ${tbl(['process', "o que acontece"], M.BANDURA.map(b => [b.name, b.is]))} <p>Na figura, o arco azul é a tacada de um modelo habilidoso. O observador presta atenção, retém, tenta reproduzir e é motivado a continuar tentando: cada tentativa mantém ${f(100 * M.MISS_R)}% do erro anterior, então na quarta o erro é ${f(100 * M.miss(3) / M.MISS0)}% do primeiro (ilustrativo).</p> <p>Os modelos são mais copiados quando têm <b>alto status</b> (um profissional, um capitão), são <b>semelhantes</b> ao observador (idade, gênero, esporte) e são <b>recompensados</b> pelo que fazem. É assim que a agressividade, o espírito esportivo ou uma rotina antes da jogada se espalham por uma equipe.</p> <p><b>Mudança de personalidade</b>: os traços são bastante estáveis, mas não fixos. A personalidade pode mudar com a maturação, com novos papéis e experiências (virar capitão, uma lesão) e com a aprendizagem social. A prática esportiva de longo prazo pode desenvolver traços como a conscienciosidade e a estabilidade emocional, embora seja difícil separar isso de pessoas com esses traços que escolhem o esporte.</p>`,
    cam: { target: [ST.social - 1.5, 5, 0], az: -6, el: 8, dist: 60 }, lit: 'observer', look: {}, scene: 'social',
    fig: "Aprendizagem social",
  },
  {
    kicker: "C.1.2 · IB SEHS", title: "Resistência mental", sub: "os 4 Cs",
    body: `
      <p class="lede">A força mental é um conjunto de atitudes e valores que permite a um atleta continuar a render bem sob pressão, persistir diante de reveses e lidar com desafios. Um modelo muito usado a descreve com quatro componentes, os 4 C:</p> ${tbl(['component', 'meaning'], M.FOURC.map(c => [c.name, c.is]))} <p>A figura compara dois atletas hipotéticos conforme a pressão sobe. Ambos começam com ${f(100 * M.TOUGH.top)}% do seu melhor; na pressão máxima, o atleta mais forte ainda chega a ${f(100 * M.toughPerf(M.TOUGH.hi, 1))}%, o menos forte a ${f(100 * M.toughPerf(M.TOUGH.lo, 1))}% (ilustrativo).</p> <p>A força mental é em parte uma disposição e em parte desenvolvida: pela experiência com a pressão, por um treinamento que apoia e por habilidades psicológicas como definir metas, imaginação e autoconversa. Ela é medida com questionários, que dependem de autorrelato honesto.</p>`,
    cam: { target: [ST.tough, 5, 0], az: -6, el: 8, dist: 54 }, lit: 'toughcurve', look: {}, scene: 'tough',
    fig: "Desempenho sob pressão",
  },
  {
    kicker: "C.1.2 · IB SEHS HL", title: "A profecia autorrealizável", sub: "expectativas que se realizam",
    body: `
      <p class="lede">Uma profecia autorrealizável é uma expectativa que provoca a própria realização. A crença de um treinador sobre um atleta muda como o atleta é tratado, e o tratamento muda o atleta.</p> ${tbl(['stage', "o que acontece"], M.PROPHECY.map(p => [p.name, p.is]))} <p>Na figura, dois atletas hipotéticos começam com a mesma pontuação, ${M.PROPH.start}. De um se espera que vá bem, e ele ganha ${M.PROPH.up} pontos a cada volta do ciclo; do outro se espera que tenha dificuldade, e ele perde ${M.PROPH.down}. Depois de ${M.PROPH.laps} voltas, eles estão em ${M.prophHi(M.PROPH.laps)} e ${M.prophLo(M.PROPH.laps)}: uma diferença de ${M.prophHi(M.PROPH.laps) - M.prophLo(M.PROPH.laps)} pontos que começou como uma crença (ilustrativo).</p> <p>Os atletas também fazem isso consigo mesmos: um atleta que espera fracassar pode treinar menos e desistir mais cedo. Os treinadores podem evitar o ciclo negativo baseando as expectativas em evidências, dando a todos os atletas feedback e elogios pelo esforço e revendo as primeiras impressões.</p> <p><b>Resultados para a saúde</b>: a força mental está ligada a lidar melhor com o estresse, menos ansiedade e depressão e maior adesão à reabilitação; mas uma cultura “dura”, que desencoraja admitir dor ou sofrimento, pode levar os atletas a esconder lesões e problemas de saúde mental.</p>`,
    cam: { target: [ST.prophecy - 0.5, 5.4, 0], az: -6, el: 8, dist: 58 }, lit: 'loop', look: {}, scene: 'prophecy',
    fig: "A profecia autorrealizável",
  },
  {
    kicker: "C.1.2 · IB SEHS HL", title: "Teoria da atribuição", sub: "explicando vitórias e derrotas",
    body: `
      <p class="lede">As atribuições são as razões que as pessoas dão para seus resultados. Weiner as classificou por <b>locus de causalidade</b> (interno ou externo), <b>estabilidade</b> (estável ou instável) e <b>controlabilidade</b>.</p> ${tbl(['cause', 'locus', 'stability', 'control'], M.CAUSES.map(c => [c.name, c.locus, c.stab, c.ctrl]))} <p>A figura leva cada explicação à sua célula. Os atletas tendem a mostrar um <b>viés autoprotetor</b>: as vitórias são atribuídas a causas internas (capacidade, esforço), as derrotas a causas externas (sorte, o adversário), o que protege a autoestima.</p> <p>As atribuições moldam o que acontece depois. Atribuir uma derrota a uma causa <b>estável</b> prevê o mesmo resultado na próxima vez; atribuí-la a uma causa <b>interna, estável e incontrolável</b> (“simplesmente não sou bom o bastante”), de novo e de novo, pode levar à <b>desesperança aprendida</b>: a crença de que o fracasso é inevitável. O <b>retreinamento de atribuição</b> ensina os atletas a explicar o fracasso com causas controláveis e instáveis, principalmente esforço e estratégia, o que mantém a motivação viva.</p>`,
    cam: { target: [ST.attrib - 1, 6, 0], az: -6, el: 8, dist: 56 }, lit: 'event', look: {}, scene: 'attrib',
    fig: "As atribuições de Weiner",
  },
  {
    kicker: "C.3.1 · IB SEHS", title: "Motivação de realização", sub: "buscar o sucesso ou evitar o fracasso",
    body: `
      <p class="lede">A motivação é a direção e a intensidade do esforço. A teoria da motivação de realização de Atkinson diz que todo atleta tem dois motivos ao mesmo tempo: a <b>necessidade de realização</b> (NAch, Ms) e a <b>necessidade de evitar o fracasso</b> (NAF, Maf).</p> <p>A tendência a se aproximar de uma tarefa depende dos motivos, da probabilidade de sucesso Ps e do valor de incentivo do sucesso, 1 − Ps (vencer uma tarefa difícil dá mais satisfação):</p> <p class="eq">T = (Ms − Maf) × Ps × (1 − Ps)</p> <p>Exemplo resolvido: um atleta com Ms = ${M.NACH.ms} e Maf = ${M.NACH.maf} enfrenta uma tarefa com Ps = ${M.PS_EX}. T = ${f(M.NACH.ms - M.NACH.maf, 1)} × ${M.PS_EX} × ${f(1 - M.PS_EX, 1)} = ${f(TS_EX, 3)}. Com Ps = 0.5, seria ${f(M.tend(M.NACH, 0.5), 3)}, o máximo que esse atleta chega a sentir.</p> <ul> <li><b>NAch alto</b> (vermelho): busca desafios, prefere tarefas perto de 50:50, persiste depois de fracassar, assume riscos, aceita bem o feedback.</li> <li><b>NAF alto</b> (azul): T é negativo; é mais relutante em 50:50, então escolhe tarefas muito fáceis (o sucesso é certo) ou impossivelmente difíceis (o fracasso não é vergonha), e desiste rápido.</li> </ul> <p>Os treinadores aumentam o NAch definindo tarefas de dificuldade moderada e alcançável, recompensando o esforço e reduzindo a punição pelo fracasso.</p>`,
    cam: { target: [ST.achieve - 0.5, 5, 0], az: -6, el: 8, dist: 54 }, lit: 'nach', look: {}, scene: 'achieve',
    fig: "Motivação de realização",
  },
  {
    kicker: "C.3.1 · IB SEHS HL", title: "Orientação para a tarefa e para o ego", sub: "o que conta como sucesso",
    body: `
      <p class="lede">A teoria das metas de realização diz que os atletas diferem na forma de julgar o sucesso. Os atletas <b>orientados à tarefa</b> o julgam em relação a si mesmos: aprender, melhorar, recordes pessoais. Os atletas <b>orientados ao ego</b> o julgam em relação aos outros: vencer, bater rivais, parecer mais capaz. As duas são independentes: um atleta pode ser alto nas duas.</p> <p>A figura mostra a temporada de uma corredora hipotética de 5000 m com ${M.RACES.length} provas. Seu tempo cai de ${M.mmss(M.RACES[0].t)} para ${M.mmss(M.RACES[M.RACES.length - 1].t)}, uma melhora de ${M.GAIN} s; mas o grupo fica mais forte, e sua colocação passa de ${M.RACES[0].place} para ${M.RACES[M.RACES.length - 1].place}.</p> <ul> <li>Lida como orientada à tarefa (vermelho), a temporada é um sucesso constante.</li> <li>Lida como orientada ao ego (azul), parece um fracasso, e com baixa capacidade percebida isso convida à ansiedade, à fuga de desafios e ao abandono.</li> </ul> <p>A orientação à tarefa está ligada a persistência, esforço, prazer e espírito esportivo; a orientação alta ao ego, principalmente com pouca confiança, a ansiedade e a um risco maior de trapacear. Alta orientação à tarefa com alta orientação ao ego costuma ser o perfil de atletas de elite.</p>`,
    cam: { target: [ST.orient - 1, 5.5, 0], az: -6, el: 8, dist: 68 }, lit: 'times', look: {}, scene: 'orient',
    fig: "Uma temporada, duas leituras",
  },
  {
    kicker: "C.3.2 · IB SEHS", title: "Autodeterminação", sub: "motivação intrínseca e extrínseca",
    body: `
      <p class="lede">A <b>motivação intrínseca</b> vem de dentro: jogar pelo prazer, pelo interesse ou pelo desafio da atividade. A <b>motivação extrínseca</b> vem de fora: recompensas, troféus, elogios, dinheiro ou evitar uma punição.</p> <p>A teoria da autodeterminação (Deci e Ryan) trata a motivação como um <b>contínuo</b> de quão autodeterminada ela é:</p> ${tbl(['regulation', "o atleta joga…"], M.SDT.map(r => [r.name, r.is]))} <p>O movimento em direção à ponta intrínseca depende de três <b>necessidades psicológicas básicas</b>: <b>autonomia</b> (escolha), <b>competência</b> (sentir-se capaz) e <b>vínculo</b> (pertencimento). Na figura, as três necessidades se enchem ao longo de uma temporada e a motivação do atleta desliza pelo contínuo junto com elas.</p> <p>Uma motivação mais autodeterminada prevê mais esforço, persistência, prazer e bem-estar, e menos abandono. Os treinadores a apoiam oferecendo escolhas, explicando os motivos, dando feedback informativo e construindo laços na equipe.</p>`,
    cam: { target: [ST.sdt - 0.5, 5.5, 0], az: -6, el: 8, dist: 68 }, lit: 'regmark', look: {}, scene: 'sdt',
    fig: "O contínuo da autodeterminação",
  },
  {
    kicker: "C.3.2 · IB SEHS HL", title: "Seis minitorias", sub: "as partes da teoria da autodeterminação",
    body: `
      <p class="lede">A teoria da autodeterminação é construída a partir de seis miniteorias, cada uma explicando uma parte da motivação.</p> ${tbl(['mini-theory', 'explains'], M.MINI.map(m => [m.name, m.is]))} <p>A figura mostra a <b>teoria da avaliação cognitiva</b> em ação. Dois grupos hipotéticos começam com uma pontuação de interesse de ${M.CET.start}. Na semana ${M.CET.reward}, ambos recebem a mesma recompensa. Onde ela é sentida como <b>informativa</b> (diz ao atleta que ele é competente), o interesse sobe em direção a ${M.CET.info}; onde é sentida como <b>controladora</b> (“você joga por isso”), ele cai em direção a ${M.CET.ctrl}. Na semana ${lastW}, eles estão em ${f(M.cet(M.CET.info, lastW))} e ${f(M.cet(M.CET.ctrl, lastW))} (ilustrativo).</p> <p>Assim, o mesmo troféu, bolsa ou elogio pode aumentar ou diminuir a motivação intrínseca, dependendo de como é dado e percebido. A <b>teoria da integração organísmica</b> explica como razões extrínsecas podem ser internalizadas, como quando uma jovem que treinava para a aprovação dos pais passa a valorizar a forma física por si mesma.</p>`,
    cam: { target: [ST.mini - 1, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'info', look: {}, scene: 'mini',
    fig: "Teoria da avaliação cognitiva",
  },
  {
    kicker: "C.3.3 · IB SEHS", title: "Clima motivacional", sub: "domínio ou desempenho",
    body: `
      <p class="lede">O clima motivacional é a atmosfera que o treinador (e os pais e colegas) criam sobre o que conta como sucesso.</p> <ul> <li>Um clima de <b>domínio</b> (voltado à tarefa) recompensa o esforço, a melhora e a cooperação; os erros fazem parte do aprendizado; todo jogador tem um papel.</li> <li>Um clima de <b>desempenho</b> (voltado ao ego) recompensa vencer e ser o melhor; os erros são punidos; a atenção vai para os mais capazes; os jogadores são comparados.</li> </ul> <p>Na figura, o clima do treinador desliza entre os dois e quatro resultados o acompanham (pontuações ilustrativas em 100):</p> ${tbl(['outcome', "clima de desempenho", "clima de domínio"], M.OUTCOMES.map(o => [o.name, o.lo, o.hi]))} <p>Um clima de domínio está de forma consistente ligado a mais prazer, esforço e persistência e a menos ansiedade e abandono, principalmente em jovens atletas. Uma estrutura para construí-lo é o TARGET: como as <b>T</b>arefas, a <b>A</b>utoridade, o <b>R</b>econhecimento, o <b>G</b>rupamento, a <b>E</b>valuação (avaliação) e o <b>T</b>empo são organizados.</p>`,
    cam: { target: [ST.climate - 0.5, 5.5, 0], az: -6, el: 8, dist: 60 }, lit: 'slider', look: {}, scene: 'climate',
    fig: "Clima motivacional",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "Ativação e ansiedade", sub: "cognitiva e somática",
    body: `
      <p class="lede">A <b>ativação</b> (arousal) é uma ativação geral, física e mental, do sono profundo à excitação intensa. Ela é neutra. A <b>ansiedade</b> é um estado emocional negativo de preocupação e nervosismo que acompanha a ativação alta.</p> <ul> <li><b>Ansiedade-traço</b>: uma tendência estável de ver as situações como ameaçadoras. <b>Ansiedade-estado</b>: o quanto a pessoa está ansiosa agora, o que muda de momento a momento.</li> <li><b>Ansiedade cognitiva</b>: a parte mental, a preocupação e os pensamentos negativos sobre o desempenho.</li> <li><b>Ansiedade somática</b>: a parte física, a resposta percebida do corpo: frequência cardíaca elevada, frio na barriga, mãos suadas, tensão muscular.</li> </ul> <p>A teoria multidimensional da ansiedade diz que as duas se comportam de forma diferente. A figura (ilustrativa) percorre a semana antes de uma partida: a ansiedade cognitiva é alta dias antes e sobe devagar; a ansiedade somática fica baixa até pouco antes do início, atinge o pico e cai quando o jogo começa. A autoconfiança é mostrada constante.</p> <p>A teoria prevê que o desempenho cai de forma contínua conforme a ansiedade cognitiva sobe, segue um U invertido com a ansiedade somática e sobe com a autoconfiança. A ansiedade é medida com questionários (autorrelato), medidas fisiológicas (frequência cardíaca, cortisol) ou observação.</p>`,
    cam: { target: [ST.anxiety - 0.5, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'cog', look: {}, scene: 'anxiety',
    fig: "A semana antes de uma partida",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "Teoria do impulso e o U invertido", sub: "ativação e desempenho",
    body: `
      <p class="lede">Duas teorias mais antigas ligam a ativação ao desempenho.</p> <p><b>Teoria do impulso</b>: desempenho = hábito × impulso, <b>P = H × D</b>. O aumento da ativação torna mais provável a <b>resposta dominante</b> (a mais bem aprendida). Para um especialista, essa resposta é correta, então o desempenho continua subindo; para um novato, ela costuma estar errada, então a ativação piora as coisas (gráfico da esquerda, ilustrativo). Exemplo: H = ${M.DRIVE_EX.h} e D = ${M.DRIVE_EX.d} dão P = ${f(DRIVE_P, 2)}. A teoria não explica os especialistas que travam em ativação muito alta.</p> <p>A <b>hipótese do U invertido</b>: o desempenho melhora conforme a ativação sobe até um nível moderado e <b>ótimo</b> e depois declina. O ótimo depende da tarefa e do executante (gráfico da direita):</p> ${tbl(['task', 'optimum', 'why'], M.TASKS.map(t => [t.name, t.opt < 0.4 ? 'low' : t.opt < 0.6 ? 'moderate' : 'high', t.is]))} <p>Os especialistas e os extrovertidos tendem a lidar com uma ativação mais alta do que os iniciantes e os introvertidos. Críticas: o declínio depois do pico é mostrado como gradual e simétrico, e a ativação é tratada como uma coisa só, ignorando a diferença entre a ansiedade cognitiva e a somática.</p>`,
    cam: { target: [ST.arousal - 0.5, 5.2, 0], az: -6, el: 8, dist: 74 }, lit: 'performer', look: {}, scene: 'arousal',
    fig: "Teoria do impulso e o U invertido",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "Teoria da catástrofe", sub: "quando o desempenho desmorona",
    body: `
      <p class="lede">A teoria da catástrofe (Hardy e Fazey) acrescenta a ansiedade cognitiva ao U invertido. O desempenho depende da ativação fisiológica <i>e</i> da ansiedade cognitiva juntas.</p> <ul> <li>Com <b>baixa ansiedade cognitiva</b> (cinza), a ativação e o desempenho seguem um U invertido suave.</li> <li>Com <b>alta ansiedade cognitiva</b> (vermelho), o aumento da ativação melhora o desempenho no início, até além da curva calma; mas depois de certo ponto há uma queda súbita e grande, a <b>catástrofe</b>, e não um declínio gradual.</li> </ul> <p>Acompanhe o executante na figura: subindo pela curva superior, o colapso na ativação ${M.CAT.peak} e depois no ramo inferior. Baixar um pouco a ativação não traz o desempenho de volta: a ativação precisa cair bem abaixo do ponto do colapso (aqui, até ${M.CAT.back}) para que o executante volte à curva superior. Esse atraso se chama <b>histerese</b>.</p> <p>Lição prática: em uma catástrofe, o atleta precisa relaxar fisicamente (respiração, relaxamento muscular) e reestruturar o pensamento (reduzir a preocupação) antes de se recuperar; isso explica o “travar” (choking), quando um executante habilidoso desmorona de repente sob pressão.</p>`,
    cam: { target: [ST.catastrophe, 5, 0], az: -6, el: 8, dist: 52 }, lit: 'catperf', look: {}, scene: 'catastrophe',
    fig: "Teoria da catástrofe",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "Zonas de funcionamento ótimo", sub: "zonas individuais (IZOF)",
    body: `
      <p class="lede">O modelo das zonas individuais de funcionamento ótimo (IZOF) de Hanin diz que cada atleta tem sua própria <b>zona</b> de ansiedade pré-competição em que rende melhor. É uma faixa, não um ponto único, e pode estar em qualquer lugar, do baixo ao alto.</p> ${tbl(['athlete', "zona (escala de 20–80)"], M.ATHLETES.map(a => [a.name, `${a.zone[0]}–${a.zone[1]}`]))} <p>Na figura, uma leitura de ansiedade percorre a escala para três atletas hipotéticos; cada ponto fica vermelho só dentro da zona do respectivo atleta. Uma leitura de ${M.IZ_EX} é ideal para o ${M.ATHLETES.filter(a => M.inZone(a, M.IZ_EX)).map(a => a.name.toLowerCase()).join(', ')}, mas alta demais para o ${M.ATHLETES[0].name.toLowerCase()} e baixa demais para o ${M.ATHLETES[2].name.toLowerCase()}.</p> <p>Ao contrário do U invertido, o IZOF não supõe um ótimo moderado para todos. O treinador encontra a zona de cada atleta pelas pontuações de ansiedade antes das melhores e das piores atuações e depois ajuda a aumentar ou diminuir a ansiedade até ela. As versões posteriores incluem emoções positivas e negativas, não só a ansiedade.</p>`,
    cam: { target: [ST.izof + 0.5, 5, 0], az: -6, el: 8, dist: 58 }, lit: 'reading', look: {}, scene: 'izof',
    fig: "Zonas individuais",
  },
  {
    kicker: "C.4.2 · IB SEHS", title: "Enfrentamento", sub: "focado no problema e focado na emoção",
    body: `
      <p class="lede">O estresse surge quando um atleta percebe que as exigências sobre ele superam seus recursos para atendê-las. Ele depende da avaliação: a mesma final é uma ameaça para um jogador e um desafio para outro.</p> <p>Na figura, as exigências se acumulam em um lado da barra (${M.DEMANDS.join(', ').toLowerCase()}) e a inclinam para o estresse; depois os recursos e o enfrentamento (${M.RESOURCES.join(', ').toLowerCase()}) a deixam nivelada de novo.</p> <p>O <b>enfrentamento</b> (coping) é o esforço consciente de lidar com essas exigências:</p> ${tbl(['strategy', 'acts', 'examples'], M.COPE.map(c => [c.name, c.acts, c.ex]))} <p>A maioria dos atletas usa uma mistura. As habilidades de enfrentamento podem ser aprendidas e praticadas, como as habilidades físicas, por exemplo ensaiando uma rotina de respiração no treino antes de contar com ela na competição.</p>`,
    cam: { target: [ST.coping, 5, 0], az: -6, el: 8, dist: 58 }, lit: 'beam', look: {}, scene: 'coping',
    fig: "Demandas e recursos",
  },
  {
    kicker: "C.4.2 · IB SEHS HL", title: "Enfrentamento que se ajusta", sub: "estressores controláveis e incontroláveis",
    body: `
      <p class="lede">Nenhuma estratégia de enfrentamento é a melhor em todas as situações. Sua eficácia depende de o estressor poder ou não ser mudado: a ideia de <b>ajuste adequado</b>.</p> <ul> <li>Estressores <b>controláveis</b> (uma habilidade fraca, não conhecer a tática do adversário): o enfrentamento <b>focado no problema</b> funciona melhor, porque agir sobre a causa a elimina.</li> <li>Estressores <b>incontroláveis</b> (o clima, as decisões de um árbitro, uma lesão que já aconteceu): o enfrentamento <b>focado na emoção</b> funciona melhor, porque a causa não pode ser mudada, mas a reação a ela pode.</li> </ul> <p>A figura classifica ${M.STRESSORS.length} estressores em sequência:</p> ${tbl(['stressor', 'controllable?', "melhor ajuste"], M.STRESSORS.map(z => [z.name, z.ctrl ? 'yes' : 'no', z.ctrl ? 'problem-focused' : 'emotion-focused']))} <p>Um desencontro tende a falhar: tentar convencer um árbitro a mudar uma decisão gasta energia e aumenta a frustração; só relaxar diante de um saque fraco o deixa fraco. A eficácia do enfrentamento também é julgada por reduzir o estresse, proteger o desempenho e ser bom para a saúde de longo prazo; a evitação pode ajudar por pouco tempo, mas muitas vezes prejudica a longo prazo.</p>`,
    cam: { target: [ST.match - 1, 6, 0], az: -6, el: 8, dist: 60 }, lit: 'stressor', look: {}, scene: 'match',
    fig: "Combinando o enfrentamento com o estressor",
  },
  {
    kicker: "C.5.1 · IB SEHS", title: "Definição de metas", sub: "metas SMART em três níveis",
    body: `
      <p class="lede">Definir metas direciona a atenção, mobiliza o esforço, aumenta a persistência e estimula novas estratégias. As metas são mais úteis quando são <b>SMART</b>: ${M.SMART.map(s => s[1].toLowerCase()).join(', ')}.</p> ${tbl(['level', "avaliada por", "de um corredor de 5000 m"], M.LEVELS.map(l => [l.name, l.is, l.ex]))} <p>As metas de resultado motivam, mas dependem dos outros, então sozinhas podem aumentar a ansiedade. As metas de desempenho e de processo estão sob o controle do atleta e podem ser verificadas durante a prova.</p> <p>Exemplo resolvido: um tempo-meta de ${M.mmss(M.RUN5K.goal)} para ${M.RUN5K.d} m é ${M.RUN5K.goal} s em ${M.LAPS} voltas de ${M.RUN5K.lap} m, então a meta de processo é ${M.RUN5K.goal} ÷ ${M.LAPS} = ${f(M.LAP_T, 1)} s por volta, ou ${f(M.KM_T)} s (${M.mmss(M.KM_T)}) por quilômetro. Na figura, as primeiras ${M.SPLITS.length} parciais hipotéticas de volta ficam a até ${f(Math.max(...M.SPLITS.map(t => Math.abs(t - M.LAP_T))), 1)} s do ritmo-alvo.</p> <p>As metas de longo prazo são alcançadas por uma escada de metas de curto prazo, e as metas funcionam melhor quando são escritas, compartilhadas, apoiadas e revistas.</p>`,
    cam: { target: [ST.goals - 1.5, 5.5, 0], az: -6, el: 8, dist: 68 }, lit: 'splits', look: {}, scene: 'goals',
    fig: "Ritmo da meta, volta a volta",
  },
  {
    kicker: "C.5.1 · IB SEHS HL", title: "O paradoxo da definição de metas", sub: "quando as metas saem pela culatra, e como ajustá-las",
    body: `
      <p class="lede">Metas específicas e difíceis geralmente levam a um desempenho melhor do que metas fáceis ou “faça o seu melhor”. Mas as mesmas metas também podem prejudicar: essa tensão é o paradoxo da definição de metas.</p> <ul> <li>Metas fáceis demais produzem pouco esforço.</li> <li>Metas que se tornam irreais diminuem o comprometimento: quando a meta parece fora de alcance, o esforço e a confiança caem, e não alcançá-la repetidas vezes prejudica a motivação.</li> <li>As metas de resultado podem aumentar a ansiedade e estreitar a atenção para o resultado em vez da habilidade; em uma tarefa complexa ainda em aprendizagem, uma meta de desempenho difícil pode até atrasar o aprendizado.</li> </ul> <p>A figura (ilustrativa) varia a dificuldade da meta: o desempenho sobe com a dificuldade enquanto o comprometimento continua alto, e depois cai quando a dificuldade passa de ${M.GOAL.knee}, onde o comprometimento desmorona.</p> <p>O <b>ajuste de metas</b> resolve boa parte do paradoxo: as metas são revistas regularmente e baixadas depois de doença, lesão ou platô, elevadas depois de progresso rápido e trocadas por metas de processo quando a ansiedade é alta. Metas flexíveis e monitoradas mantêm o atleta na zona difícil, mas realista.</p>`,
    cam: { target: [ST.paradox, 5, 0], az: -6, el: 8, dist: 52 }, lit: 'perf', look: {}, scene: 'paradox',
    fig: "Dificuldade da meta e comprometimento",
  },
  {
    kicker: "C.5.2 · IB SEHS HL", title: "Imagética", sub: "PETTLEP, interna e externa",
    body: `
      <p class="lede">A imaginação (imagery) é criar ou recriar uma experiência na mente, usando todos os sentidos: ver, ouvir, sentir o movimento (cinestésico), até o cheiro. Os atletas a usam para aprender e ensaiar habilidades, planejar a estratégia, se preparar para a competição, controlar a ativação e construir confiança.</p> <p>Ela funciona em parte porque imaginar um movimento ativa muitas das mesmas áreas do cérebro que fazê-lo, fortalecendo o programa motor, e em parte por seu efeito na confiança e na ansiedade.</p> <p>O modelo <b>PETTLEP</b> dá sete orientações para tornar a imaginação o mais próxima possível da situação real:</p> ${tbl(['', 'guideline'], M.PETTLEP.map(([n, is]) => [n, is]))} <p><b>Perspectiva</b>: a imaginação <b>interna</b> é ${M.VIEWS[0].is}; a <b>externa</b> é ${M.VIEWS[1].is}. Na figura, o ponto de vista vai dos olhos do atleta até a posição de um espectador. A interna serve para sentir o tempo e as pistas cinestésicas; a externa serve para checar a forma e o desenho (a linha de um ginasta). Se a rotina real leva ${M.SHOT.real} s, a imaginada também deve levar (tempo).</p>`,
    cam: { target: [ST.imagery - 0.5, 5.5, 0], az: -6, el: 8, dist: 62 }, lit: 'eye', look: {}, scene: 'imagery',
    fig: "Imagética",
  },
];

const fact = (t, ...facts) => ({ text: t, facts: () => facts });
export const PLATES = {
  eysenck: fact("As duas dimensões da personalidade de Eysenck.", ['across', "de introvertido a extrovertido"], ['up', "de estável a neurótico"]),
  trait: fact("O traço: onde o jogador costuma ficar.", ['position', `${M.TRAIT[0]}, ${M.TRAIT[1]}`]),
  behavior: { text: "Comportamento: o traço deslocado pela situação, B = f(P, E).", facts: s => [['situation', M.SITUATIONS[M.cycle(s, 'traits', 3).k].name]] },
  ...Object.fromEntries(M.SITUATIONS.map((st, i) => [`sit${i}`, fact(`${st.name}: um ambiente que o jogador encontra.`, ['shift', `${st.d[0]}, ${st.d[1]}`])])),
  hoop: fact("A cesta: o alvo do arremesso.", ['aim', "o mesmo para o modelo e o observador"]),
  model: fact("O arremesso do modelo: o comportamento a copiar.", ['model', "habilidoso, de alto status, parecido"]),
  observer: { text: "A tentativa do observador.", facts: s => { const k = M.cycle(s, 'social', 4).k; return [['attempt', k + 1], ['error', `${f(100 * M.miss(k) / M.MISS0)}% do primeiro`]]; } },
  ...Object.fromEntries(M.BANDURA.map(b => [b.key, fact(`${b.name}: ${b.is}.`, ['process', b.name])])),
  toughcurve: fact("Um atleta mentalmente forte: o desempenho se mantém sob pressão.", ["na pressão máxima", `${f(100 * M.toughPerf(M.TOUGH.hi, 1))}%`]),
  lesscurve: fact("Um atleta menos forte: o desempenho desaba.", ["na pressão máxima", `${f(100 * M.toughPerf(M.TOUGH.lo, 1))}%`]),
  ...Object.fromEntries(M.FOURC.map((c, i) => [`c${i}`, fact(`${c.name}: ${c.is}.`, ["um dos", "os 4 Cs"])])),
  ...Object.fromEntries(M.PROPHECY.map(p => [p.key, fact(`${p.name}: ${p.is}.`, ['stage', p.name])])),
  loop: fact("O ciclo: cada volta reforça a expectativa.", ["voltas mostradas", M.PROPH.laps]),
  scores: fact("Dois atletas com a mesma largada.", ['start', M.PROPH.start], ["depois da alça", `${M.prophHi(M.PROPH.laps)} and ${M.prophLo(M.PROPH.laps)}`]),
  ...Object.fromEntries(M.CAUSES.map(c => [c.key, fact(`${c.name}: uma atribuição.`, ['locus', c.locus], ['stability', c.stab], ['control', c.ctrl])])),
  event: { text: "A explicação de um atleta para um resultado.", facts: s => { const e = M.EVENTS[M.cycle(s, 'attrib', M.EVENTS.length).k]; return [['result', e.win ? 'win' : 'loss'], ['cause', M.CAUSES[e.cause].name]]; } },
  nach: fact("Alta necessidade de realização.", ["Ms, Maf", `${M.NACH.ms}, ${M.NACH.maf}`], ["mais forte em", "Ps = 0.5"]),
  naf: fact("Alta necessidade de evitar o fracasso.", ["Ms, Maf", `${M.NAF.ms}, ${M.NAF.maf}`], ["menos relutante", "tarefas muito fáceis ou muito difíceis"]),
  times: fact("Orientação para a tarefa: seus tempos.", ["melhorado em", `${M.GAIN} s`]),
  places: fact("Orientação para o ego: suas colocações.", ["primeira prova", M.RACES[0].place], ["última prova", M.RACES[M.RACES.length - 1].place]),
  ...Object.fromEntries(M.SDT.map((r, i) => [`reg${i}`, fact(`Regulação ${r.name}: ${r.is}.`, ['type', r.type])])),
  regmark: { text: "A motivação do atleta no contínuo.", facts: s => [['now', M.SDT[M.regIdx(M.regAt(M.U(s, 'sdt')))].name]] },
  needs: { text: "As três necessidades básicas.", facts: s => M.NEEDS.map((n, i) => [n.toLowerCase(), `${f(100 * M.needs(M.U(s, 'sdt'))[i])}% atendida`]) },
  info: fact("Uma recompensa sentida como informativa.", [`week ${lastW}`, f(M.cet(M.CET.info, lastW))]),
  ctrl: fact("Uma recompensa sentida como controladora.", [`week ${lastW}`, f(M.cet(M.CET.ctrl, lastW))]),
  reward: fact("A recompensa é introduzida.", ['week', M.CET.reward]),
  slider: { text: "O clima que o treinador cria.", facts: s => [['mastery', `${f(100 * M.climateAt(M.U(s, 'climate')))}%`]] },
  outcomes: { text: "O que os atletas relatam (ilustrativo).", facts: s => { const m = M.climateAt(M.U(s, 'climate')); return M.OUTCOMES.map(o => [o.name.toLowerCase(), f(M.outcome(o, m))]); } },
  cog: fact("Ansiedade cognitiva: preocupação.", ['pattern', "alta nos dias anteriores, subindo devagar"]),
  som: fact("Ansiedade somática: a resposta do corpo.", ['pattern', "atinge o pico logo antes da largada e depois cai"]),
  conf: fact('Self-confidence.', ['here', 'steady']),
  today: { text: "Hoje.", facts: s => [["dias até a partida", f(-M.dayAt(M.U(s, 'anxiety')), 1)]] },
  drive: fact("Teoria do impulso: P = H × D.", ['example', `${M.DRIVE_EX.h} × ${M.DRIVE_EX.d} = ${f(DRIVE_P, 2)}`]),
  invu: { text: "O U invertido para a tarefa indicada.", facts: s => { const t = M.TASKS[M.cycle(s, 'arousal', M.TASKS.length).k]; return [['task', t.name], ['optimum', t.is.split(': ')[1]]]; } },
  performer: fact("A ativação do executante, subindo e descendo.", ['best', "no ponto ótimo"]),
  calm: fact("Baixa ansiedade cognitiva: um U invertido suave.", ['peak', "ativação moderada"]),
  upper: fact("Alta ansiedade cognitiva.", ["colapso em", `arousal ${M.CAT.peak}`]),
  fall: fact("A catástrofe e o caminho de volta.", ["queda em", M.CAT.peak], ["recuperação em", M.CAT.back]),
  catperf: { text: "O executante sob alta ansiedade cognitiva.", facts: s => [['arousal', f(M.catPath(M.U(s, 'catastrophe')).a, 2)]] },
  ...Object.fromEntries(M.ATHLETES.map((a, i) => [`ath${i}`, fact(`${a.name}: a zona de funcionamento ótimo.`, ['zone', `${a.zone[0]}–${a.zone[1]}`])])),
  reading: { text: "A leitura da ansiedade pré-competição.", facts: s => [['score', f(M.anxAt(M.U(s, 'izof')))]] },
  pivot: fact("A avaliação do atleta.", ["estresse quando", "as demandas superam os recursos"]),
  beam: fact("O equilíbrio entre demandas e recursos.", ['coping', "nivela"]),
  demands: fact("Demandas percebidas.", ['here', M.DEMANDS.length]),
  resources: fact("Recursos percebidos e enfrentamento.", ['here', M.RESOURCES.length]),
  cellcp: fact("Estressor controlável, enfrentamento focado no problema.", ['fit', 'good']),
  cellce: fact("Estressor controlável, enfrentamento focado na emoção.", ['fit', 'poor']),
  cellup: fact("Estressor incontrolável, enfrentamento focado no problema.", ['fit', 'poor']),
  cellue: fact("Estressor incontrolável, enfrentamento focado na emoção.", ['fit', 'good']),
  stressor: { text: "Um estressor.", facts: s => { const z = M.STRESSORS[M.cycle(s, 'match', M.STRESSORS.length).k]; return [['stressor', z.name], ['controllable', z.ctrl ? 'yes' : 'no']]; } },
  pace: fact("O ritmo da meta.", ["por volta", `${f(M.LAP_T, 1)} s`], ["por km", M.mmss(M.KM_T)]),
  splits: fact("Seus parciais por volta (hipotéticos).", ['laps', M.SPLITS.length]),
  ...Object.fromEntries(M.LEVELS.map((l, i) => [`lvl${i}`, fact(`${l.name}: ${l.is}.`, ['example', l.ex])])),
  unreal: fact("Metas irrealistas.", ['beyond', `difficulty ${M.GOAL.knee}`]),
  perf: fact("Desempenho em função da dificuldade da meta (ilustrativo).", ["melhor em", `difficulty ${M.GOAL.knee}`]),
  commit: fact("Comprometimento com a meta.", ["cai depois de", `difficulty ${M.GOAL.knee}`]),
  athlete: fact("O atleta visualizando um lance livre.", ['routine', `${M.SHOT.real} s`]),
  hoop2: fact("A cesta.", ['imaged', "como no local real"]),
  ball: fact("O arremesso imaginado.", ['speed', "tempo real"]),
  eye: { text: "A perspectiva da imagética.", facts: s => [['now', M.VIEWS[M.U(s, 'imagery') < 0.5 ? 0 : 1].name]] },
  ...Object.fromEntries(M.PETTLEP.map(([n, is], i) => [`pl${i}`, fact(`${n}: ${is}.`, ['letter', n[0]])])),
};
