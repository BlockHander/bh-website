// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const gl = k => M.GLANDS.find(q => q.key === k);
const zn = k => M.ZONES.find(z => z.key === k);
const glandNow = s => M.GLANDS[M.cycle(s, 'glands', M.GLANDS.length).k];
const zoneNow = s => M.ZONES[M.cycle(s, 'adrenal', M.ZONES.length).k];

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Hormônios e reprodução", sub: "as glândulas endócrinas, como os hormônios agem e são controlados, e o ciclo reprodutivo",
    body: `
      <p class="lede">O sistema endócrino é o sistema de controle lento e duradouro do corpo. Suas glândulas liberam <b>hormônios</b> no sangue, que os leva a toda parte; só respondem as células que têm o <b>receptor</b> correspondente.</p>
      <p>Em comparação com o sistema nervoso, ele age mais devagar (de segundos a dias, não milissegundos), mas seus efeitos duram mais: crescimento, metabolismo, equilíbrio de água e sais, resposta ao estresse e reprodução. Os dois sistemas trabalham juntos, e o <b>hipotálamo</b> é onde eles se encontram.</p>
      ${tbl(['gland', "principais hormônios", 'does'], M.GLANDS.map(q => [q.name, q.makes, q.does]))}
      <p>A figura destaca cada glândula, uma de cada vez. Alguns órgãos que normalmente não são chamados de glândulas também produzem hormônios: o coração, os rins, o estômago e o tecido adiposo, entre outros.</p>`,
    cam: { target: [ST.glands, 6.2, 0], az: -12, el: 6, dist: 30 }, lit: 'thyroidE', look: {}, scene: 'glands',
    fig: "As glândulas endócrinas",
  },
  {
    kicker: '5.1', title: "Como os hormônios agem", sub: "receptores, segundos mensageiros e esteroides",
    body: `
      <p class="lede">Um hormônio não faz nada até se ligar a um receptor. Onde esse receptor fica depende de o hormônio se dissolver em água ou em gordura.</p>
      <ul>
        <li>Os <b>hormônios hidrossolúveis</b> (peptídeos e proteínas, como a insulina, e hormônios derivados de aminas, como a adrenalina) não atravessam a membrana da célula. Eles se ligam a um <b>receptor na superfície da célula</b>, que desencadeia um <b>segundo mensageiro</b> no interior, na maioria das vezes o <b>AMP cíclico (AMPc)</b>. O segundo mensageiro ativa enzimas, e o sinal é amplificado: uma molécula de hormônio pode alterar milhares de reações.</li>
        <li>Os <b>hormônios lipossolúveis</b> (esteroides feitos a partir do colesterol, como o cortisol, o estrogênio e a testosterona, e os hormônios da tireoide) atravessam a membrana diretamente e se ligam a um <b>receptor dentro da célula</b>. O par hormônio–receptor age sobre o DNA e muda quais genes são lidos, por isso esses efeitos demoram mais para começar, mas duram mais.</li>
      </ul>
      <p>A figura mostra os dois: um peptídeo se ligando a um receptor da superfície e o AMPc se espalhando por dentro (à esquerda); um esteroide entrando e se ligando ao seu receptor perto do núcleo (à direita).</p>
      <p>A resposta da célula também depende de quantos receptores ela tem: com níveis altos e constantes de hormônio, as células podem produzir menos (<b>regulação para baixo</b>); com níveis baixos, mais (<b>regulação para cima</b>).</p>`,
    cam: { target: [ST.receptors, 5.4, 0], az: -8, el: 6, dist: 40 }, lit: 'surfaceR', look: {}, scene: 'receptors',
    fig: "Duas formas de entrar",
  },
  {
    kicker: '5.2', title: "O hipotálamo e a hipófise", sub: "o elo principal entre o encéfalo e as glândulas",
    body: `
      <p class="lede">A hipófise, do tamanho de uma ervilha, fica pendurada no hipotálamo por um pedúnculo. Tem duas partes que funcionam de maneiras totalmente diferentes.</p>
      <p>A <b>adeno-hipófise</b> é um tecido glandular. O hipotálamo envia a ela hormônios <b>liberadores</b> e <b>inibidores</b> por um curto conjunto de vasos sanguíneos, o <b>sistema porta</b>, e, em resposta, ela produz e libera seus próprios hormônios:</p>
      ${tbl(['hormone', 'target', 'effect'], M.ANTERIOR)}
      <p>A <b>neuro-hipófise</b> é um tecido nervoso e não produz hormônios. Neurônios do hipotálamo produzem dois hormônios e os enviam pelos axônios, e a neuro-hipófise os armazena e libera:</p>
      ${tbl(['hormone', 'target', 'effect'], M.POSTERIOR)}
      <p>A figura alterna os dois caminhos: sangue (vermelho) para o lobo anterior, axônios (azul) para o posterior.</p>`,
    cam: { target: [ST.pituitary, 5.0, 0], az: -10, el: 6, dist: 34 }, lit: 'anterior', look: {}, scene: 'pituitary',
    fig: "Dois lobos, dois caminhos",
  },
  {
    kicker: '5.3', title: "Retroalimentação negativa: a tireoide", sub: "como os níveis dos hormônios ficam na faixa normal",
    body: `
      <p class="lede">A maioria dos hormônios é controlada por <b>retroalimentação negativa</b>: o efeito do próprio hormônio interrompe a sua liberação. A tireoide é o exemplo clássico.</p>
      <ol>
        <li>O hipotálamo libera o <b>TRH</b> (hormônio liberador de tireotrofina).</li>
        <li>O TRH faz a adeno-hipófise liberar o <b>TSH</b> (hormônio estimulante da tireoide).</li>
        <li>O TSH faz a tireoide liberar <b>T₄ e T₃</b>, formados a partir do aminoácido tirosina e do iodo. Produz-se muito mais T₄, mas o T₃ é o mais potente; as células convertem T₄ em T₃.</li>
        <li>O T₃ e o T₄ aumentam a taxa metabólica de quase todas as células e também retroalimentam o hipotálamo e a hipófise para <b>reduzir a liberação de TRH e TSH</b>.</li>
      </ol>
      <p>Quando o nível está baixo, a retroalimentação é fraca, então mais TRH e TSH fluem e o nível sobe; quando está alto, a retroalimentação é forte e a liberação diminui. A figura mostra essa alça.</p>
      <p>Pouco iodo na dieta significa pouco hormônio da tireoide, então a retroalimentação é fraca e o TSH continua alto, levando a glândula a aumentar de tamanho: o <b>bócio</b>. É por isso que o sal de cozinha é iodado.</p>`,
    cam: { target: [ST.thyroid, 5.2, 0], az: -8, el: 6, dist: 38 }, lit: 'feedbackT', look: {}, scene: 'thyroid',
    fig: "A alça que o mantém estável",
  },
  {
    kicker: '5.4', title: "Glicose no sangue: insulina e glucagon", sub: "dois hormônios do pâncreas, agindo em sentidos opostos",
    body: `
      <p class="lede">O pâncreas é ao mesmo tempo uma glândula digestiva e uma glândula endócrina. Suas <b>ilhotas pancreáticas</b> mantêm a glicose em jejum numa faixa estreita, cerca de ${M.GLU.normal[0]}–${M.GLU.normal[1]} mg/dL.</p>
      <ul>
        <li>Depois de uma refeição, a glicose sobe; as <b>células beta</b> liberam <b>insulina</b>. A insulina permite que as células musculares e adiposas captem a glicose, e o fígado a armazena como <b>glicogênio</b>. A glicose cai.</li>
        <li>Entre as refeições, a glicose cai; as <b>células alfa</b> liberam <b>glucagon</b>. O fígado quebra o glicogênio e produz glicose nova, liberando-a no sangue. A glicose sobe.</li>
      </ul>
      <p>A figura desenha um trecho ilustrativo de um dia: uma refeição depois de meia hora, a subida e a resposta da insulina, e depois uma queda horas mais tarde, enfrentada pelo glucagon.</p>
      <p>No <b>diabetes melito</b>, isso falha: no <b>tipo 1</b>, o sistema imune destrói as células beta, então não há insulina; no <b>tipo 2</b>, o mais comum, as células respondem mal à insulina. A glicose fica alta (hiperglicemia); um nível em jejum de ${M.GLU.diabetes} mg/dL ou mais, em dois exames, é o ponto de corte diagnóstico usual (Associação Americana de Diabetes).</p>`,
    cam: { target: [ST.glucose, 4.4, 0], az: -6, el: 4, dist: 46 }, lit: 'glucoseG', look: {}, scene: 'glucose',
    fig: "Depois de uma refeição",
  },
  {
    kicker: '5.5', title: "As glândulas suprarrenais e o estresse", sub: "córtex e medula",
    body: `
      <p class="lede">Cada glândula suprarrenal, em cima de um rim, são na verdade duas glândulas em uma: um <b>córtex</b> externo que produz hormônios esteroides e uma <b>medula</b> interna que age como parte do sistema nervoso simpático.</p>
      ${tbl(['layer', 'makes', 'effect'], M.ZONES.map(z => [z.name, z.makes, z.does]))}
      <p>A resposta ao estresse tem duas velocidades:</p>
      <ul>
        <li><b>Rápida:</b> os nervos simpáticos estimulam a medula, que libera <b>adrenalina</b> e <b>noradrenalina</b> (cerca de 4 para 1) em segundos: a frequência cardíaca, a pressão arterial e a glicose do sangue sobem.</li>
        <li><b>Lenta:</b> o hipotálamo libera CRH, a hipófise libera ACTH e o córtex libera <b>cortisol</b>, que ao longo de horas aumenta a glicose do sangue (a partir de proteínas e gorduras) e suprime a inflamação e o sistema imune. O cortisol alto por muito tempo tem custos: perda de massa muscular, cicatrização ruim, mais infecções.</li>
      </ul>
      <p>A figura abre a glândula e destaca cada camada, uma de cada vez, de fora para dentro.</p>`,
    cam: { target: [ST.adrenal + 1, 4.6, 0], az: -6, el: 8, dist: 34 }, lit: 'fasc', look: {}, scene: 'adrenal',
    fig: "A glândula suprarrenal, de fora para dentro",
  },
  {
    kicker: '5.6', title: "Os ciclos ovariano e uterino", sub: "FSH, LH, estrogênio e progesterona ao longo de cerca de 28 dias",
    body: `
      <p class="lede">Os sistemas reprodutores produzem <b>gametas</b>, óvulos e espermatozoides, cada um com ${M.CHROMO.gamete} cromossomos, por meiose. No homem, os testículos produzem espermatozoides continuamente a partir da puberdade, sob ação do FSH e da testosterona (liberada em resposta ao LH). Na mulher, os óvulos amadurecem em um ciclo mensal, que a figura desenha ao longo de ${M.DAYS} dias típicos (os formatos são ilustrativos).</p>
      <ul>
        <li><b>Dias 1–${M.MENSES}, menstruação:</b> o revestimento do útero (endométrio) é eliminado.</li>
        <li><b>Fase folicular:</b> o FSH faz crescer um folículo no ovário; o folículo produz <b>estrogênio</b>, que reconstrói o revestimento.</li>
        <li><b>Ovulação, por volta do dia ${M.OVULATE}:</b> o estrogênio alto muda a hipófise de retroalimentação negativa para positiva, e um <b>pico de LH</b> faz o folículo liberar seu óvulo.</li>
        <li><b>Fase lútea:</b> o folículo vazio se torna o <b>corpo lúteo</b>, que produz <b>progesterona</b> (e estrogênio) para manter o revestimento preparado. Sem gravidez, ele se desfaz após cerca de duas semanas; a progesterona cai e a menstruação recomeça.</li>
      </ul>
      <p>A duração do ciclo varia de pessoa para pessoa; a fase lútea é a parte mais constante, então a ovulação ocorre cerca de 14 dias <i>antes</i> da próxima menstruação.</p>`,
    cam: { target: [ST.cycle, 5.0, 0], az: -6, el: 4, dist: 38 }, lit: 'lhC', look: {}, scene: 'cycle',
    fig: "Um ciclo",
  },
  {
    kicker: '5.7', title: "Fecundação e gravidez", sub: "zigoto, clivagem, implantação e hCG",
    body: `
      <p class="lede">A fecundação costuma acontecer na tuba uterina. Dos muitos espermatozoides que chegam ao óvulo, só um se funde com ele, e a camada que envolve o óvulo bloqueia os outros.</p>
      <p>A célula resultante, o <b>zigoto</b>, tem ${M.CHROMO.gamete} + ${M.CHROMO.gamete} = ${M.CHROMO.zygote} cromossomos. Ele se divide por mitose sem crescer (<b>clivagem</b>): 2 células, 4, 8, depois uma bola maciça, a <b>mórula</b>, e então um <b>blastocisto</b> oco, que se implanta no revestimento do útero cerca de uma semana após a fecundação. A figura mostra as primeiras etapas.</p>
      <p>A camada externa do blastocisto em implantação libera a <b>gonadotrofina coriônica humana (hCG)</b>, que mantém o corpo lúteo vivo e produzindo progesterona, de modo que o revestimento não é eliminado. Os testes de gravidez detectam a hCG. Mais tarde, a placenta passa a produzir progesterona e estrogênio.</p>
      <p>Uma gravidez a termo dura cerca de ${M.WEEKS} semanas a partir da fecundação (cerca de 40 a partir da última menstruação). O parto é um exemplo de retroalimentação positiva: o estiramento do colo do útero libera <b>ocitocina</b>, que reforça as contrações, que esticam ainda mais o colo do útero.</p>`,
    cam: { target: [ST.fert, 5.0, 0], az: -8, el: 6, dist: 32 }, lit: 'zygoteF', look: {}, scene: 'fert',
    fig: "As primeiras divisões",
  },
];

const gland = k => ({ text: `${gl(k).name}: ${gl(k).makes}; ${gl(k).does}.`, facts: s => [["em destaque agora", glandNow(s).name]] });
const zone = k => ({ text: `${zn(k).name}: ${zn(k).makes}. ${zn(k).does}.`, facts: s => [["em destaque agora", zoneNow(s).name]] });
export const PLATES = {
  bodyE: { text: "O corpo, transparente, para mostrar as glândulas endócrinas.", facts: () => [["glândulas mostradas", `${M.GLANDS.length}`]] },
  hypothalamusE: gland('hypothalamusE'), pituitaryE: gland('pituitaryE'), pineal: gland('pineal'), thyroidE: gland('thyroidE'), parathyroid: gland('parathyroid'),
  thymus: gland('thymus'), adrenalE: gland('adrenalE'), pancreasE: gland('pancreasE'), gonads: gland('gonads'),
  cellsR: { text: "Duas células-alvo. Um hormônio afeta apenas as células que têm o seu receptor.", facts: () => [['receptor', "específico para um hormônio"]] },
  surfaceR: { text: "Um receptor na membrana da célula, para hormônios que não conseguem atravessá-la.", facts: () => [['hormones', "peptídeos, proteínas, adrenalina"]] },
  innerR: { text: "Um receptor dentro da célula, para hormônios que se difundem pela membrana.", facts: () => [['hormones', "esteroides, hormônios da tireoide"], ["age sobre", "expressão gênica"]] },
  hormoneR: { text: "Um hormônio peptídico (à esquerda) e um hormônio esteroide (à direita).", facts: s => [['now', M.recStep(M.U(s, 'receptors'))]] },
  cAMP: { text: "AMP cíclico, o segundo mensageiro mais comum: ele transmite e amplifica o sinal dentro da célula.", facts: () => [["feito de", 'ATP']] },
  hypo: { text: "O hipotálamo e o pedúnculo (infundíbulo) que sustenta a hipófise.", facts: () => [['makes', "hormônios liberadores; ADH e ocitocina"]] },
  anterior: { text: "A adeno-hipófise: tecido glandular, controlado por hormônios que chegam pelo sangue porta.", facts: () => M.ANTERIOR.map(a => [a[0], a[1]]) },
  posterior: { text: "A neuro-hipófise: tecido nervoso que armazena e libera dois hormônios do hipotálamo.", facts: () => M.POSTERIOR.map(a => [a[0], a[1]]) },
  pitH: { text: "Hormônios em movimento: hormônios liberadores para o lobo anterior, ADH e ocitocina pelos axônios para o posterior.", facts: s => [["rota atual", M.cycle(s, 'pituitary', 2).k ? "axônios (posterior)" : "sangue porta (anterior)"]] },
  axisT: { text: "O eixo da tireoide, de cima para baixo.", facts: () => M.AXIS.slice(0, 3).map((a, i) => [a, `releases ${M.AXIS_H[i]}`]) },
  thyroidT: { text: "A glândula tireoide: dois lobos unidos por um istmo, na frente da traqueia.", facts: () => [['needs', 'iodine'], ["mais potente", 'T₃']] },
  downT: { text: "Cada hormônio estimula a glândula seguinte.", facts: s => [["liberando agora", M.driveAt(M.U(s, 'thyroid')) > 0.5 ? 'high' : 'low']] },
  feedbackT: { text: "Retroalimentação negativa: o hormônio da tireoide reduz a liberação de TRH e TSH.", facts: s => [["nível atual", M.levelAt(M.U(s, 'thyroid')) > 0.5 ? "alto: retroalimentação forte" : "baixo: retroalimentação fraca"]] },
  levelT: { text: "O nível de hormônio da tireoide no sangue (relativo).", facts: s => [['now', `${Math.round(100 * M.levelAt(M.U(s, 'thyroid')))}% da escala`]] },
  glucoseG: { text: "Glicose no sangue ao longo de cinco horas, com uma refeição (ilustrativo).", facts: s => { const t = M.tGlu(M.U(s, 'glucose')); return [['now', `${Math.round(M.gluAt(t))} mg/dL`], ['hour', t.toFixed(1)]]; } },
  normalG: { text: "A faixa normal em jejum.", facts: () => [['range', `${M.GLU.normal[0]}–${M.GLU.normal[1]} mg/dL`], ["diabetes (em jejum)", `${M.GLU.diabetes} mg/dL ou mais`]] },
  islets: { text: "Uma ilhota pancreática, com os dois hormônios que ela libera mostrados como barras.", facts: () => [["células beta", 'insulin'], ["células alfa", 'glucagon']] },
  insulin: { text: "Insulina: liberada quando a glicose está alta; a reduz.", facts: () => [['from', "células beta"], ['liver', "armazena glicogênio"]] },
  glucagon: { text: "Glucagon: liberado quando a glicose está baixa; a aumenta.", facts: () => [['from', "células alfa"], ['liver', "quebra o glicogênio"]] },
  kidneyA: { text: "O rim, com a glândula suprarrenal em cima.", facts: () => [["a suprarrenal também é chamada de", "glândula adrenal"]] },
  glom: zone('glom'), fasc: zone('fasc'), retic: zone('retic'), medulla: zone('medulla'),
  hormonesC: { text: "Níveis hormonais ao longo de um ciclo de 28 dias (formatos ilustrativos): FSH, estrogênio, marcador de hoje.", facts: s => [['day', `${Math.min(Math.floor(M.dayAt(M.U(s, 'cycle'))) + 1, M.DAYS)}`]] },
  lhC: { text: "LH: seu pico, desencadeado pelo estrogênio alto, provoca a ovulação.", facts: () => [['ovulation', `por volta do dia ${M.OVULATE}`]] },
  progC: { text: "Progesterona, do corpo lúteo após a ovulação.", facts: () => [['keeps', "o revestimento pronto para a implantação"]] },
  ovaryC: { text: "O ovário: um folículo cresce, ovula e se torna o corpo lúteo.", facts: s => [['now', M.phase(M.dayAt(M.U(s, 'cycle')))]] },
  liningC: { text: "O revestimento do útero: eliminado, reconstruído, mantido.", facts: s => [['now', M.phase(M.dayAt(M.U(s, 'cycle')))]] },
  eggF: { text: "O óvulo (oócito secundário), dentro da sua camada protetora.", facts: () => [['chromosomes', `${M.CHROMO.gamete}`]] },
  spermF: { text: "Espermatozoides chegando ao óvulo.", facts: () => [["cromossomos cada", `${M.CHROMO.gamete}`]] },
  zygoteF: { text: "O zigoto e suas primeiras divisões (clivagem).", facts: s => [['now', M.FERT[M.fertAt(M.U(s, 'fert'))]], ['chromosomes', `${M.CHROMO.zygote}`]] },
};
