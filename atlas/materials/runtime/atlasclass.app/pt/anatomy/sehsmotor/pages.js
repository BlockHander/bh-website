// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const hickN = s => Math.round(M.hickN(M.U(s, 'hick')));
const sessions = s => M.SESSIONS * 0.999 * M.smooth(0.04, 0.88, M.U(s, 'stages'));

export const PAGES = [
  {
    kicker: "Capítulo 13", title: "Aprendizagem motora", sub: "habilidade e capacidade",
    body: `
      <p class="lede">A aprendizagem motora é a mudança relativamente permanente na capacidade de executar uma habilidade, resultante da prática e da experiência. Ela começa distinguindo as habilidades das capacidades em que são construídas.</p> <ul> <li>Uma <b>capacidade</b> é uma característica herdada e razoavelmente estável que sustenta o desempenho: coordenação, equilíbrio, tempo de reação, potência, flexibilidade, destreza manual. As capacidades ficam em grande parte definidas na adolescência.</li> <li>Uma <b>habilidade</b> é aprendida: um movimento feito com um objetivo, com a máxima eficiência e o mínimo de tempo e energia. O desempenho habilidoso é consistente, fluente, controlado e adaptável.</li> </ul> <p>Cada habilidade se apoia em várias capacidades. Na figura, cada habilidade ilumina as capacidades de que precisa:</p> ${tbl(['skill', "capacidades em que ela se apoia"], M.SKILLS.map(s => [s.name, s.uses.map(k => M.ABILITIES[k].toLowerCase()).join(', ')]))} <p>Duas pessoas com a mesma prática podem chegar a níveis diferentes, porque suas capacidades diferem; e uma pessoa com alta capacidade ainda precisa aprender a habilidade. Programas de identificação de talentos testam as capacidades de jovens atletas para adivinhar quais esportes combinam com eles.</p> <p>As habilidades podem ser <b>motoras</b> (movimento), <b>perceptivas</b> (ler o jogo), <b>cognitivas</b> (decidir a tática) ou, mais frequentemente no esporte, <b>perceptivo-motoras</b>: as três ao mesmo tempo.</p>`,
    cam: { target: [ST.ability - 1, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'skill0', look: {}, scene: 'ability',
    fig: "As capacidades sustentam as habilidades",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Classificando habilidades", sub: "quatro contínuos",
    body: `
      <p class="lede">As habilidades são classificadas em contínuos, linhas entre dois extremos, e não em caixas, porque a maioria fica em algum ponto intermediário. O lugar de uma habilidade diz ao treinador como ensiná-la.</p> ${tbl(['continuum', "de … a …", "o que mede"], M.CONTINUA.map(c => [c.name, `${c.ends[0]}${c.mid ? ` – ${c.mid}` : ''} – ${c.ends[1]}`, c.is]))} <ul> <li><b>Aberta–fechada</b>: uma habilidade aberta é feita em um ambiente variável e precisa se adaptar (um passe em jogo); uma habilidade fechada, em um ambiente estável, igual todas as vezes (um lance livre).</li> <li><b>Discreta–seriada–contínua</b>: as habilidades discretas têm início e fim claros (um chute); as seriadas são uma cadeia de habilidades discretas (um salto triplo, uma série de ginástica); as contínuas não têm início nem fim claros (correr, nadar).</li> <li><b>Global–fina</b>: grandes grupos musculares (uma corrida de velocidade) ou movimentos pequenos e precisos (um arremesso de dardo).</li> <li><b>Ritmo externo–ritmo próprio</b>: o ambiente define o momento (devolver um saque) ou o executante o define (sacar).</li> </ul> <p>A figura coloca seis habilidades, uma de cada vez, nos quatro contínuos. Habilidades abertas e de ritmo externo combinam com prática variada e exercícios de tomada de decisão; habilidades fechadas e de ritmo próprio combinam com a repetição de uma técnica fixa.</p>`,
    cam: { target: [ST.classify, 5.0, 0], az: -6, el: 8, dist: 56 }, lit: 'marker', look: {}, scene: 'classify',
    fig: "Habilidades em quatro contínuos",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "O modelo de processamento de informação", sub: "entrada, decisão, saída, retroalimentação",
    body: `
      <p class="lede">Os modelos de processamento de informação tratam o executante como um computador: a informação entra, é processada e um movimento sai. O modelo explica por que as decisões levam tempo e como surgem os erros.</p> ${tbl(['stage', "o que acontece"], M.IPM.map(x => [x.name, x.is]))} <p>O <b>estímulo</b> (display) é tudo o que o executante poderia sentir. A <b>percepção</b> envolve três etapas: detecção, comparação com a experiência passada na memória e reconhecimento (DCR). A <b>atenção seletiva</b> filtra o que é irrelevante para que a capacidade limitada da memória de curto prazo não fique sobrecarregada.</p> <p>Na <b>tomada de decisão</b>, o executante escolhe uma resposta e recupera da memória de longo prazo seu <b>programa motor</b>, um conjunto armazenado de instruções de movimento. A <b>saída</b> envia o programa aos músculos. O <b>feedback</b> devolve então informações sobre o movimento, usadas para corrigir a próxima tentativa.</p> <p>O modelo é uma simplificação: ele trata o processamento como uma série de estágios separados, enquanto os executantes especialistas antecipam, sobrepõem estágios e tomam algumas decisões antes de o estímulo aparecer.</p>`,
    cam: { target: [ST.ipm, 5.6, 0], az: -6, el: 8, dist: 62 }, lit: 'decision', look: {}, scene: 'ipm',
    fig: "Processamento de informação",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Tempo de reação e lei de Hick", sub: "tempo de reação simples e de escolha",
    body: `
      <p class="lede">O tempo de reação é o tempo do início de um estímulo até o começo da resposta. É o estágio de tomada de decisão tornado mensurável.</p> <ul> <li><b>Tempo de reação simples</b>: um estímulo, uma resposta (um velocista e o tiro de largada).</li> <li><b>Tempo de reação de escolha</b>: vários estímulos possíveis, cada um com sua própria resposta (um goleiro diante de um pênalti).</li> <li><b>Tempo de resposta</b> = tempo de reação + tempo de movimento. Com um tempo de reação de ${f(M.rt(1), 2)} s e um tempo de movimento de ${M.MOVE} s, o tempo de resposta é ${f(M.rt(1) + M.MOVE, 2)} s.</li> </ul> <p><b>Lei de Hick</b>: o tempo de reação de escolha cresce com o logaritmo do número de escolhas <i>N</i>, porque cada duplicação acrescenta um "bit" de informação a processar:</p> <div class="eq">${tex(String.raw`\text{RT} = a + b \log_2 N \qquad (a = ${M.HICK.a}\ \text{s},\ b = ${M.HICK.b}\ \text{s per bit, hypothetical})`)}</div> ${tbl(["escolhas N", "log₂N (bits)", "tempo de reação (s)"], M.NS.map(n => [n, Math.log2(n), f(M.rt(n), 2)]))} <p>Em função de <i>N</i>, a curva se achata; em função de log₂<i>N</i>, é uma reta. Um jogador com muitas opções disfarça qual delas virá, e por isso a reação do adversário é mais lenta. Um teste de campo simples é a <b>queda da régua</b>: uma régua que cai ${f(100 * M.RULER.d)} cm antes de ser agarrada levou √(2 × ${M.RULER.d} / ${M.RULER.g}) = ${f(M.RULER_T, 3)} s.</p> <p>Um segundo estímulo que chega logo depois do primeiro (um desvio, uma finta) só é processado quando o primeiro termina: é o <b>período refratário psicológico</b>, a base de uma finta bem-sucedida.</p>`,
    cam: { target: [ST.hick, 4.0, 0], az: -6, el: 8, dist: 58 }, lit: 'hick', look: {}, scene: 'hick',
    fig: "Lei de Hick",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Memória", sub: "registro sensorial, memória de curto prazo e de longo prazo",
    body: `
      <p class="lede">A memória é onde o estímulo é interpretado e onde os programas motores são guardados. O modelo de múltiplos armazenamentos a divide em três registros, ligados pela atenção e pela repetição.</p> ${tbl(['store', 'capacity', 'duration'], M.STORES.map(x => [x.name, x.holds, x.lasts]))} <ul> <li>O <b>registro sensorial</b> guarda por pouco tempo tudo o que os sentidos captam; quase tudo se apaga de imediato.</li> <li>A <b>atenção seletiva</b> passa os poucos itens relevantes para a <b>memória de curto prazo</b>, a "memória de trabalho", onde as decisões são tomadas. Ela guarda cerca de ${M.STM_ITEMS} ± 2 itens por cerca de 20–30 segundos; o <b>agrupamento</b> (reunir vários itens como um só, como uma jogada ensaiada) amplia essa capacidade.</li> <li>A <b>repetição</b> (prática) move a informação para a <b>memória de longo prazo</b>, que guarda os programas motores aprendidos e as experiências passadas. Habilidades bem aprendidas são difíceis de esquecer: você anda de bicicleta depois de anos.</li> </ul> <p>Na figura, a maioria dos itens se apaga no registro sensorial; alguns passam pelo filtro de atenção, alguns são repetidos e perdidos, e poucos chegam à memória de longo prazo, de onde são recuperados (em azul) quando necessário. Os treinadores ajudam o armazenamento mantendo as instruções curtas, ligando habilidades novas às já conhecidas, tornando a prática significativa e recompensando o sucesso.</p>`,
    cam: { target: [ST.memory, 5.0, 0], az: -6, el: 8, dist: 58 }, lit: 'stm', look: {}, scene: 'memory',
    fig: "Três memórias",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Estágios da aprendizagem", sub: "cognitivo, associativo, autônomo",
    body: `
      <p class="lede">Fitts e Posner descreveram três estágios pelos quais o aprendiz passa. São fases de um contínuo, não etapas com limites nítidos.</p> ${tbl(['stage', "como se apresenta"], M.STAGES.map(x => [x.name, x.is]))} <p>A figura acompanha uma jogadora hipotética de dardos: conforme a prática avança, a dispersão dos seus dardos diminui (um ${M.STAGES.map(x => `${f(x.sd, 1)} cm`).join(', then ')} ilustrativo) e seu desempenho sobe ao longo de uma curva de aprendizagem que é íngreme no início e depois se estabiliza.</p> <ul> <li><b>Cognitivo</b>: o aprendiz tenta entender a tarefa. Os treinadores usam demonstrações, instruções simples e muito feedback positivo e extrínseco.</li> <li><b>Associativo</b>: o programa motor está se formando. O aprendiz pratica, começa a sentir os erros (feedback intrínseco) e a corrigi-los. Muitos nunca saem desse estágio.</li> <li><b>Autônomo</b>: a habilidade é automática. A atenção fica livre para a tática e o ambiente; o desempenho se mantém sob pressão. O feedback passa a ser o conhecimento do desempenho, em detalhes finos.</li> </ul> <p>Um executante autônomo que muda a técnica pode voltar a um estágio anterior enquanto o novo padrão é aprendido.</p>`,
    cam: { target: [ST.stages - 1, 4.4, 0], az: -6, el: 8, dist: 54 }, lit: 'darts', look: {}, scene: 'stages',
    fig: "Estágios da aprendizagem",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Tipos de prática", sub: "maciça e distribuída, fixa e variável, global e parcial",
    body: `
      <p class="lede">O modo como a prática é organizada muda o quanto uma habilidade é bem aprendida. O tipo certo depende da habilidade, do aprendiz e do estágio de aprendizagem.</p> ${tbl(['practice', "o que é", "melhor para"], M.PRACTICE.map(p => [p.name, p.is, p.when]))} <p>A figura mostra três planos para uma sessão. Maciça: ${M.MASSED.work} minutos seguidos. Distribuída: ${M.DIST.blocks} blocos de ${M.DIST.work} minutos com descansos de ${M.DIST.rest} minutos (trabalho:descanso ${f(M.WORK_REST)}:1), os mesmos ${M.DIST.blocks * M.DIST.work} minutos de prática distribuídos em ${M.total(M.DIST)} minutos. Os descansos permitem recuperação e ensaio mental, e a fadiga é menor, então a prática distribuída costuma convir a iniciantes e a habilidades cansativas.</p> <p><b>Todo–parte–todo</b>: o aprendiz tenta a habilidade inteira, pratica a parte fraca sozinha (aqui, o lançamento da bola no saque de tênis) e depois a recoloca no todo. A prática <b>parcial progressiva</b> (em cadeia) acrescenta as partes uma de cada vez.</p> <p>A <b>prática variada</b> constrói <b>esquemas</b>: regras gerais que permitem ao executante adaptar um movimento a situações novas, essenciais para habilidades abertas. A prática mental (imaginação) soma-se à prática física, principalmente para executantes experientes.</p>`,
    cam: { target: [ST.practice, 5.0, 0], az: -6, el: 8, dist: 54 }, lit: 'distributed', look: {}, scene: 'practice',
    fig: "Três planos de prática",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Transferência", sub: "como aprender uma habilidade afeta outra",
    body: `
      <p class="lede">A transferência é o efeito que aprender ou executar uma habilidade tem sobre outra. Os treinadores a usam para acelerar a aprendizagem e evitar hábitos que atrapalham.</p> ${tbl(['transfer', 'example'], M.TRANSFER.map(t => [t.name, t.is]))} <p>As curvas ilustrativas mostram a aprendizagem de uma nova habilidade B: com transferência positiva, o aprendiz começa mais alto e melhora mais rápido; com transferência negativa, o hábito antigo puxa o desempenho para baixo no início, embora seja superado com a prática.</p> <p>Outros tipos:</p> <ul> <li><b>Bilateral</b>: de um membro para o outro (aprender a driblar com a mão mais fraca é mais rápido depois da mais forte).</li> <li><b>Proativa</b> (uma habilidade anterior afeta uma posterior) e <b>retroativa</b> (uma habilidade nova afeta uma aprendida antes).</li> <li><b>De estágio a estágio</b>: dos exercícios de treino para o jogo completo; os exercícios devem ser o mais parecidos possível com o jogo.</li> </ul> <p>A transferência positiva é mais provável quando as habilidades compartilham elementos (movimentos, pistas e decisões semelhantes) e quando o treinador aponta a semelhança. A transferência negativa é mais provável quando o estímulo é semelhante, mas a resposta é diferente.</p>`,
    cam: { target: [ST.transfer, 4.4, 0], az: -6, el: 8, dist: 50 }, lit: 'tpos', look: {}, scene: 'transfer',
    fig: "Transferência para uma nova habilidade",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Feedback", sub: "intrínseco e extrínseco; conhecimento do resultado e do desempenho",
    body: `
      <p class="lede">O feedback é a informação sobre um movimento que o executante usa para mudar o seguinte. É o que transforma a prática em aprendizagem.</p> ${tbl(['type', "o que é"], M.FEEDBACK.map(x => [x.name, x.is]))} <p>Na figura, um golfista dá uma tacada de ${M.PUTT.dist} m e a bola para ${f(100 * M.PUTT.short)} cm antes do buraco. "${f(100 * M.PUTT.short)} cm curta" é o <b>conhecimento do resultado</b> (CR): diz o que aconteceu, mas não por quê. "A face estava ${M.PUTT.face}° aberta no impacto" é o <b>conhecimento do desempenho</b> (CD): diz o que mudar no movimento.</p> <ul> <li>Os iniciantes (estágio cognitivo) precisam de feedback simples, positivo e extrínseco e de CR; informação demais de uma vez os sobrecarrega.</li> <li>Os especialistas usam o feedback intrínseco (cinestesia: eles <i>sentem</i> o erro) e um CD detalhado, muitas vezes por vídeo.</li> <li>O feedback dado depois de toda tentativa pode criar dependência; reduzi-lo aos poucos (feedback gradualmente retirado) ajuda o aprendiz a confiar nos próprios sentidos.</li> </ul> <p>Um bom feedback é preciso, específico, dado logo depois do movimento e limitado a um ou dois pontos.</p>`,
    cam: { target: [ST.feedback, 3.0, 0], az: -8, el: 12, dist: 48 }, lit: 'kp', look: {}, scene: 'feedback',
    fig: "Retroalimentação em um putt",
  },
  {
    kicker: "C.2.1 · IB SEHS", title: "Curvas de aprendizagem", sub: "formatos de melhora e platôs",
    body: `
      <p class="lede">Uma curva de aprendizagem mostra o desempenho em função da prática. Sua forma diz algo sobre a habilidade, o aprendiz e a prática.</p> ${tbl(['curve', "o que mostra"], M.CURVES.map(c => [c.name, c.is]))} <p>A figura ilumina cada forma em sequência (ilustrativo). As curvas de aprendizes reais são irregulares; estas foram suavizadas.</p> <p>Um <b>platô</b> é um período sem melhora. As causas incluem fadiga, tédio, falta de motivação, o limite de uma capacidade, treinamento ruim ou uma mudança de técnica sendo consolidada. Os treinadores rompem platôs variando a prática, definindo novas metas, descansando e dando feedback novo.</p> <p>Desempenho não é o mesmo que aprendizagem. Uma curva mostra o desempenho do dia, que pode cair com a fadiga ou a ansiedade mesmo enquanto a aprendizagem continua; a aprendizagem é avaliada pela <b>retenção</b> (depois de uma pausa) e pela <b>transferência</b> para situações novas.</p>`,
    cam: { target: [ST.curves, 4.2, 0], az: -6, el: 8, dist: 48 }, lit: 'neg', look: {}, scene: 'curves',
    fig: "Curvas de aprendizagem",
  },
  {
    kicker: "C.2.2 · IB SEHS", title: "Atenção seletiva", sub: "filtrando o que se vê",
    body: `
      <p class="lede">O estímulo contém muito mais do que um executante consegue processar. A atenção seletiva escolhe as pistas relevantes e ignora o resto, de modo que a capacidade limitada da memória de curto prazo seja gasta no que importa.</p> <p>Na figura, um tenista que recebe o saque deixa passar ${M.CUES.filter(c => c.on).map(c => c.name).join(', ')} (em vermelho) e filtra ${M.CUES.filter(c => !c.on).map(c => c.name).join(', ')}.</p> <ul> <li>Uma boa atenção seletiva acelera o tempo de reação, porque menos estímulos competem pelo processamento, e diminui a chance de distração.</li> <li>Os especialistas sabem <i>quais</i> pistas preveem o que vai acontecer (o lançamento da bola do sacador, o quadril de quem cobra o pênalti), então atendem a menos pistas, e mais cedo, e conseguem antecipar.</li> <li>A atenção melhora com a prática, destacando as pistas (uma bola de cor viva), com treinadores nomeando as pistas a observar e mantendo o nível certo de ativação: alto demais, e a atenção se estreita tanto que as pistas relevantes são perdidas.</li> </ul>`,
    cam: { target: [ST.selective, 5.6, 0], az: -6, el: 8, dist: 56 }, lit: 'filter', look: {}, scene: 'selective',
    fig: "Atenção seletiva",
  },
  {
    kicker: "C.2.2 · IB SEHS", title: "Estilos de atenção: Nideffer", sub: "amplo ou estreito, interno ou externo",
    body: `
      <p class="lede">Nideffer descreveu a atenção em duas dimensões: sua <b>amplitude</b> (ampla, captando muitas pistas; estreita, uma ou duas) e sua <b>direção</b> (externa, no ambiente; interna, nos próprios pensamentos e sentimentos). Juntas, elas dão quatro estilos.</p> ${tbl(['style', 'example'], M.NIDEFFER.map(n => [n.name, n.ex]))} <p>Nenhum estilo é o melhor: os executantes precisam <b>alternar</b> entre eles conforme a situação exige. Um golfista usa o estilo amplo externo para ler o vento e o green, o amplo interno para planejar a tacada, o estreito interno para ensaiar e se acalmar, e o estreito externo para bater na bola. O holofote da figura percorre os quatro em uma sequência desse tipo.</p> <p>Os erros vêm de estar no estilo errado ou de ficar preso a um. Sob alta ativação, a atenção tende a se estreitar e se voltar para dentro, e por isso um jogador sob pressão pode não ver um colega livre. O treino inclui exercícios de troca de atenção, rotinas que acionam cada estilo e as técnicas de relaxamento e imaginação do capítulo de psicologia.</p>`,
    cam: { target: [ST.nideffer, 5.4, 0], az: -6, el: 8, dist: 50 }, lit: 'spot', look: {}, scene: 'nideffer',
    fig: "Os estilos de atenção de Nideffer",
  },
];

const store = x => ({ text: `${x.name}: guarda ${x.holds}; dura ${x.lasts}.`, facts: () => [['capacity', x.holds], ['duration', x.lasts]] });
export const PLATES = {
  abilities: { text: "Capacidades: características herdadas e estáveis sobre as quais as habilidades são construídas.", facts: () => [['examples', `${M.ABILITIES.length} shown`]] },
  ...Object.fromEntries(M.SKILLS.map((sk, i) => [`skill${i}`, { text: `${sk.name}: uma habilidade aprendida.`, facts: () => [["se apoia em", sk.uses.map(k => M.ABILITIES[k].toLowerCase()).join(', ')]] }])),
  rails: { text: "Quatro contínuos: ambiente, continuidade, músculos, ritmo.", facts: () => M.CONTINUA.map(c => [c.name.toLowerCase(), `${c.ends[0]} to ${c.ends[1]}`]) },
  marker: { text: "Onde a habilidade se situa em cada contínuo.", facts: s => { const sk = M.CSKILLS[M.cycle(s, 'classify', M.CSKILLS.length).k]; return M.CONTINUA.map((c, i) => [c.name.toLowerCase(), sk.at[i] < 0.5 ? c.ends[0] : c.ends[1]]); } },
  ...Object.fromEntries(M.IPM.slice(0, 5).map(x => [x.key, { text: `${x.name}: ${x.is}.`, facts: () => [['stage', x.name]] }])),
  memorybox: { text: "Memória: a memória de longo prazo é consultada durante a percepção e a tomada de decisão.", facts: () => [['holds', "programas motores, experiência anterior"]] },
  flow: { text: "A informação passando pelas etapas.", facts: () => [['order', "entrada → percepção → decisão → saída → feedback"]] },
  lamps: { text: "Um teste de reação de escolha: uma entre N luzes se acende.", facts: s => [["escolhas agora", hickN(s)]] },
  hick: { text: "Lei de Hick: RT = a + b log₂N.", facts: s => [['N', hickN(s)], ["tempo de reação", `${f(M.rt(hickN(s)), 2)} s`]] },
  bits: { text: "Tempo de reação em função dos bits de informação: uma reta.", facts: () => [['slope', `${M.HICK.b} s por bit`], ['intercept', `${M.HICK.a} s`]] },
  sensory: store(M.STORES[0]), stm: store(M.STORES[1]), ltm: store(M.STORES[2]),
  attention: { text: "Atenção seletiva: um filtro entre o registro sensorial e a memória de curto prazo.", facts: () => [['passes', "os poucos itens relevantes"]] },
  rehearsal: { text: "A repetição (prática) armazena a informação na memória de longo prazo; a recuperação a traz de volta.", facts: () => [["ajudada por", "repetição, significado, agrupamento"]] },
  dartboard: { text: "O alvo de dardos.", facts: () => [["dardos mostrados", M.DARTS]] },
  darts: { text: "Os últimos doze dardos: a dispersão diminui com a prática (ilustrativo).", facts: s => [['stage', M.STAGES[M.stageOf(sessions(s))].name]] },
  stage: { text: "A curva de aprendizagem, com os três estágios sombreados.", facts: s => [['sessions', f(sessions(s))], ['performance', `${f(100 * M.perfAt(sessions(s)))}% do máximo`]] },
  massed: { text: "Prática massiva: sem descanso.", facts: () => [['plan', `${M.MASSED.work} min`]] },
  distributed: { text: "Prática distribuída: o trabalho interrompido por descanso.", facts: () => [['plan', `${M.DIST.blocks} × ${M.DIST.work} min, descansos de ${M.DIST.rest} min`], ['work:rest', `${f(M.WORK_REST)}:1`]] },
  wholepart: { text: "Todo–parte–todo: a parte fraca praticada sozinha e depois recolocada.", facts: () => [['example', "o lançamento da bola em um saque no tênis"]] },
  now: { text: "Tempo de sessão.", facts: () => [['session', `${M.total(M.DIST)} min`]] },
  ...Object.fromEntries(M.TRANSFER.map(t => [`t${t.key}`, { text: `Transferência ${t.name}: ${t.is}.`, facts: () => [["efeito no início", t.shift > 0 ? 'higher' : t.shift < 0 ? 'lower' : 'none']] }])),
  green: { text: "O green.", facts: () => [['putt', `${M.PUTT.dist} m`]] },
  putter: { text: "O taco: o ângulo da face no impacto define a direção.", facts: () => [['face', `${M.PUTT.face}° aberta`]] },
  golfball: { text: "A bola para antes.", facts: () => [["faltam", `${f(100 * M.PUTT.short)} cm`]] },
  kr: { text: "Conhecimento do resultado: o desfecho.", facts: () => [['here', `${f(100 * M.PUTT.short)} cm curta`]] },
  kp: { text: "Conhecimento do desempenho: o movimento que a causou.", facts: () => [['here', `face ${M.PUTT.face}° aberta`]] },
  ...Object.fromEntries(M.CURVES.map(c => [c.key, { text: `Curva de aprendizagem ${c.name}: ${c.is}.`, facts: () => [["na metade da prática", `${f(100 * c.fn(0.5))}% do nível final`]] }])),
  learner: { text: "Um aprendiz avançando pela curva.", facts: s => [['curve', M.CURVES[M.cycle(s, 'curves', M.CURVES.length).k].name]] },
  filter: { text: "Atenção seletiva: as pistas relevantes passam, o resto é filtrado.", facts: () => [['relevant', `${M.CUES.filter(c => c.on).length} cues`], ['ignored', `${M.CUES.filter(c => !c.on).length} cues`]] },
  cues: { text: "O estímulo: toda pista que o receptor poderia notar.", facts: () => [['cues', M.CUES.length]] },
  ...Object.fromEntries(M.NIDEFFER.map(n => [n.key, { text: `${n.name}: ${n.ex}.`, facts: () => [['width', n.width], ['direction', n.dir]] }])),
  spot: { text: "O foco da atenção, alternando entre estilos.", facts: s => [['now', M.NIDEFFER[M.cycle(s, 'nideffer', 4).k].name]] },
};
