// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const mv = v => `${v < 0 ? '−' : '+'}${Math.abs(v)} mV`;
const pt = k => M.PARTS.find(p => p.key === k);
const rg = k => M.REGIONS.find(r => r.key === k);
const region = s => M.REGIONS[M.cycle(s, 'brain', M.REGIONS.length).k];

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "O sistema nervoso e os sentidos", sub: "neurônios, sinais, encéfalo e medula espinal, reflexos, o sistema nervoso autônomo e o olho",
    body: `
      <p class="lede">O sistema nervoso é o sistema de controle rápido do corpo. Ele percebe mudanças, decide o que elas significam e ordena uma resposta, muitas vezes em uma fração de segundo.</p>
      <p>Ele tem duas partes, que a figura colore:</p>
      <ul>
        <li>O <b>sistema nervoso central (SNC)</b> (vermelho): o encéfalo e a medula espinal. Ele integra: recebe informações, compara com o que já sabe e decide o que fazer.</li>
        <li>O <b>sistema nervoso periférico (SNP)</b> (azul): todos os nervos fora do SNC, ${M.NERVES.cranial} pares de nervos cranianos que saem do encéfalo e ${M.NERVES.spinal} pares de nervos espinais que saem da medula.</li>
      </ul>
      <p>Os sinais no SNP correm em dois sentidos. Os sinais <b>aferentes</b> (sensoriais) viajam <i>para dentro</i>, até o SNC, vindos dos receptores; os sinais <b>eferentes</b> (motores) viajam <i>para fora</i>, do SNC até os efetores, os músculos e as glândulas. O lado eferente se divide de novo: o sistema nervoso <b>somático</b> controla o músculo esquelético (voluntário), e o sistema nervoso <b>autônomo</b> controla o músculo cardíaco, o músculo liso e as glândulas (involuntário).</p>
      <p>O encéfalo tem cerca de ${M.NEURONS} bilhões de neurônios. Este capítulo acompanha um sinal, de um deles até o sistema inteiro: como os neurônios disparam e se comunicam, como o encéfalo e a medula se organizam, como funciona um reflexo, o sistema autônomo e o olho, como exemplo dos sentidos especiais.</p>
`,
    cam: { target: [ST.divisions, 4.6, 0], az: -14, el: 8, dist: 30 }, lit: 'cns', look: {}, scene: 'divisions',
    fig: "Central e periférico",
  },
  {
    kicker: '4.1', title: "Neurônios e glia", sub: "as partes de um neurônio; as células de sustentação",
    body: `
      <p class="lede">O tecido nervoso tem dois tipos de célula: os <b>neurônios</b>, que conduzem sinais, e as <b>células da glia</b> (neuróglia), que os sustentam, protegem e isolam.</p>
      ${tbl(['part', 'does'], M.PARTS.map(p => [p.name, p.does]))}
      <p>Um sinal sempre corre em um só sentido: entra pelos dendritos e pelo corpo celular e sai ao longo do axônio até os terminais. Onde a mielina cobre o axônio, o sinal salta de uma interrupção da mielina (um <b>nó de Ranvier</b>) para a seguinte. Essa <b>condução saltatória</b>, que a figura mostra, é muito mais rápida do que a condução ao longo de um axônio sem mielina.</p>
      ${tbl(["célula da glia", 'where', 'does'], M.GLIA)}
      <p>Os neurônios são classificados pela função: os <b>neurônios sensoriais</b> levam sinais dos receptores para dentro, os <b>neurônios motores</b> os levam para fora, até os efetores, e os <b>interneurônios</b>, inteiramente dentro do SNC, ligam os dois. Os neurônios maduros vivem muito, mas raramente se dividem, e por isso lesões no encéfalo e na medula espinal se recuperam tão mal; na <b>esclerose múltipla</b>, o sistema imune destrói a mielina do SNC, o que retarda ou bloqueia os sinais.</p>
`,
    cam: { target: [ST.neuron - 0.6, 3.4, 0], az: -8, el: 10, dist: 50 }, lit: 'myelin', look: {}, scene: 'neuron',
    fig: "As partes de um neurônio",
  },
  {
    kicker: '4.2', title: "O potencial de ação", sub: "potencial de repouso, limiar, despolarização e repolarização",
    body: `
      <p class="lede">O sinal de um neurônio é elétrico: uma inversão breve da voltagem através da membrana, conduzida por íons que fluem por canais.</p>
      <ul>
        <li><b>Potencial de membrana em repouso</b>: em repouso, o interior fica a cerca de ${mv(M.AP.rest)} em relação ao exterior. A <b>bomba de sódio e potássio</b> o mantém assim, usando ATP para tirar ${M.PUMP.na} Na⁺ para cada ${M.PUMP.k} K⁺ que entram; assim o sódio fica concentrado fora e o potássio dentro, e o potássio vaza para fora por canais abertos.</li>
        <li><b>Limiar</b>: um estímulo despolariza a membrana. Se ela chega a cerca de ${mv(M.AP.thresh)} (azul), os canais de sódio dependentes de voltagem se abrem.</li>
        <li><b>Despolarização</b>: o Na⁺ entra com força (vermelho) e o interior vai a cerca de ${mv(M.AP.peak)}.</li>
        <li><b>Repolarização</b>: os canais de sódio se fecham e os canais de potássio dependentes de voltagem se abrem; o K⁺ sai (azul) e a voltagem cai, ultrapassando o repouso em uma breve <b>hiperpolarização</b> antes de a membrana voltar ao repouso.</li>
      </ul>
      <p>O potencial de ação é do tipo <b>tudo ou nada</b>: abaixo do limiar nada acontece; acima dele, o pico tem sempre o mesmo tamanho. Estímulos mais fortes dão picos mais frequentes, não maiores. Durante o <b>período refratário</b>, a membrana não consegue disparar de novo logo em seguida, o que mantém o sinal avançando ao longo do axônio. O eixo do tempo da figura é ilustrativo; um pico real dura alguns milissegundos.</p>
`,
    cam: { target: [ST.ap, 4.6, 0], az: -6, el: 6, dist: 40 }, lit: 'trace', look: {}, scene: 'ap',
    fig: "Um potencial de ação",
  },
  {
    kicker: '4.2', title: "A sinapse", sub: "cálcio, liberação de neurotransmissor, receptores",
    body: `
      <p class="lede">Na maioria das sinapses, o sinal elétrico não consegue saltar o espaço entre as células. Ele é transformado em um sinal químico e depois volta a ser elétrico.</p>
      <ol>
        <li>O potencial de ação chega ao <b>terminal do axônio</b>.</li>
        <li>Os <b>canais de cálcio</b> dependentes de voltagem se abrem e o Ca²⁺ entra.</li>
        <li>O cálcio faz as <b>vesículas sinápticas</b> se fundirem com a membrana e liberarem <b>neurotransmissor</b> na <b>fenda sináptica</b>.</li>
        <li>O neurotransmissor se difunde pela fenda e se liga a <b>receptores</b> da célula pós-sináptica, abrindo canais iônicos. Conforme os íons, a célula seguinte é excitada (levada em direção ao limiar) ou inibida (afastada dele).</li>
        <li>O sinal termina quando o neurotransmissor é degradado por uma enzima (a acetilcolinesterase degrada a acetilcolina) ou é recaptado pelo terminal (recaptação).</li>
      </ol>
      <p>Um neurônio pode receber milhares de sinapses. Se ele dispara ou não depende da soma de todas as entradas excitatórias e inibitórias que chegam ao seu cone de implantação.</p>
      <p>Neurotransmissores comuns: <b>acetilcolina</b> (no músculo esquelético e em todo o sistema parassimpático), <b>noradrenalina</b> (na maioria dos alvos simpáticos), <b>glutamato</b> (o principal excitatório do encéfalo), <b>GABA</b> (o principal inibitório), <b>dopamina</b> e <b>serotonina</b>. Muitos fármacos agem aqui, imitando, bloqueando ou prolongando um neurotransmissor.</p>
`,
    cam: { target: [ST.synapse - 2, 3.8, 0], az: -10, el: 8, dist: 40 }, lit: 'nt', look: {}, scene: 'synapse',
    fig: "Através da sinapse",
  },
  {
    kicker: '4.3', title: "O encéfalo e a medula espinal", sub: "cérebro, diencéfalo, tronco encefálico, cerebelo; a medula",
    body: `
      <p class="lede">O encéfalo se divide em regiões, cada uma responsável por certas tarefas, embora quase tudo use várias ao mesmo tempo. A figura as ilumina uma de cada vez, com a frente do encéfalo à esquerda.</p>
      ${tbl(['region', 'leads'], M.REGIONS.map(r => [r.name, r.does]))}
      <ul>
        <li>O <b>cérebro</b>, a maior parte, é formado por dois hemisférios unidos pelo corpo caloso. Sua superfície, o <b>córtex cerebral</b>, é substância cinzenta (corpos celulares) dobrada em saliências (giros) e sulcos; por baixo fica a substância branca (axônios mielinizados). Cada hemisfério sente e controla principalmente o lado oposto do corpo.</li>
        <li>O <b>diencéfalo</b>, no meio, é formado pelo tálamo e pelo hipotálamo.</li>
        <li>O <b>tronco encefálico</b> (mesencéfalo, ponte, bulbo) comanda as funções vitais; uma lesão aqui costuma ser fatal.</li>
        <li>O <b>cerebelo</b> compara o movimento pretendido com o movimento feito e o corrige.</li>
      </ul>
      <p>O encéfalo e a medula são protegidos por osso, por três membranas (as <b>meninges</b>: dura-máter, aracnoide, pia-máter), pelo <b>líquido cerebrospinal</b>, que os amortece, e pela <b>barreira hematoencefálica</b>. A <b>medula espinal</b> leva sinais sensoriais para cima e sinais motores para baixo, e executa reflexos por conta própria. Na medula, a substância cinzenta fica por dentro, em forma de borboleta, com a substância branca ao redor.</p>
`,
    cam: { target: [ST.brain + 0.8, 4.6, 0], az: -8, el: 6, dist: 44 }, lit: 'frontal', look: {}, scene: 'brain',
    fig: "Regiões do encéfalo",
  },
  {
    kicker: '4.4', title: "O arco reflexo", sub: "receptor, neurônio sensorial, centro integrador, neurônio motor, efetor",
    body: `
      <p class="lede">Um <b>reflexo</b> é uma resposta rápida, automática e não aprendida a um estímulo. Muitos são resolvidos só pela medula espinal, antes mesmo de o encéfalo saber.</p>
      <p>Todo reflexo segue o mesmo caminho de cinco partes, o <b>arco reflexo</b>, e a figura mostra o reflexo patelar:</p>
      ${tbl(['', 'part', "no reflexo patelar"], M.ARC.map((a, i) => [`${i + 1}`, a, M.ARC_SAY[i]]))}
      <p>O reflexo patelar é <b>monossináptico</b>: o neurônio sensorial faz sinapse direto com o neurônio motor na medula, por isso é uma das respostas mais rápidas do corpo. A maioria dos reflexos é <b>polissináptica</b>, com interneurônios no meio: ao tirar a mão de um fogão quente, os interneurônios contraem os flexores e, ao mesmo tempo, relaxam os extensores opostos.</p>
      <p>Os médicos testam reflexos porque cada um verifica um circuito inteiro: o receptor, os nervos, um nível específico da medula espinal e o músculo. Um reflexo ausente ou exagerado ajuda a localizar uma lesão.</p>
`,
    cam: { target: [ST.reflex - 1, 5.6, 0], az: -6, el: 6, dist: 42 }, lit: 'sensory', look: {}, scene: 'reflex',
    fig: "O reflexo patelar",
  },
  {
    kicker: '4.5', title: "O sistema nervoso autônomo", sub: "simpático e parassimpático",
    body: `
      <p class="lede">O sistema nervoso autônomo comanda os órgãos sem controle consciente. Suas duas divisões chegam quase aos mesmos órgãos e os empurram em sentidos opostos.</p>
      ${tbl(M.ANS[0], M.ANS.slice(1))}
      <p>A divisão <b>simpática</b> (vermelho) prepara o corpo para a ação, “luta ou fuga”: o coração acelera e bombeia com mais força, as vias aéreas se alargam, o sangue vai para os músculos esqueléticos, a digestão desacelera e a medula da glândula suprarrenal libera adrenalina. A divisão <b>parassimpática</b> (azul) restaura e poupa, “repouso e digestão”: ela desacelera o coração pelo <b>nervo vago</b> e acelera a digestão.</p>
      <p>Ao contrário do sistema somático, que chega ao músculo esquelético com um só neurônio, as vias autônomas usam <b>dois</b>: um neurônio pré-ganglionar, do SNC até um gânglio, e um neurônio pós-ganglionar, do gânglio até o órgão. A figura alterna as duas divisões no coração, com frequências ilustrativas.</p>
`,
    cam: { target: [ST.ans, 5.0, 0], az: -6, el: 6, dist: 34 }, lit: 'symp', look: {}, scene: 'ans',
    fig: "Duas divisões, um coração",
  },
  {
    kicker: '4.6', title: "Os sentidos especiais: o olho", sub: "focalização, a retina e os outros sentidos especiais",
    body: `
      <p class="lede">Nos sentidos especiais, os receptores ficam reunidos em órgãos especiais na cabeça. O olho é o melhor exemplo de como um órgão sensorial transforma energia em sinais nervosos.</p>
      ${tbl(['part', 'does'], M.EYE_PARTS)}
      <p>A luz é desviada (refratada) pela córnea e depois pelo cristalino, e se foca na retina. A imagem é invertida e trocada de lado; o encéfalo a interpreta. Para focalizar um objeto <b>próximo</b>, o músculo ciliar se contrai, o cristalino se arredonda e desvia mais a luz: é a <b>acomodação</b>. Para um objeto <b>distante</b>, o cristalino se achata. A figura aproxima e afasta um objeto.</p>
      <p>Problemas comuns de focalização: na <b>miopia</b>, o olho é longo demais e os objetos distantes se focam antes da retina; na <b>hipermetropia</b>, ele é curto demais; com a idade, o cristalino endurece e o foco de perto falha (<b>presbiopia</b>).</p>
      ${tbl(['sense', 'receptor', 'stimulus'], M.SENSES)}
`,
    cam: { target: [ST.eye - 2, 3.4, 0], az: -10, el: 18, dist: 34 }, lit: 'lens', look: {}, scene: 'eye',
    fig: "O olho focalizando",
  },
];

const prt = k => ({ text: `${pt(k).name}: ${pt(k).does}.`, facts: s => [["em destaque agora", M.PARTS[M.cycle(s, 'neuron', M.PARTS.length).k].name]] });
const reg = k => ({ text: `${rg(k).name}: ${rg(k).does}.`, facts: s => [["em destaque agora", region(s).name]] });
export const PLATES = {
  bodyN: { text: "O corpo, transparente, para mostrar o sistema nervoso.", facts: () => [["nervos cranianos", `${M.NERVES.cranial} pairs`], ["nervos espinais", `${M.NERVES.spinal} pairs`]] },
  cns: { text: "O sistema nervoso central: o encéfalo e a medula espinal.", facts: () => [["neurônios no encéfalo", `cerca de ${M.NEURONS} bilhões`]] },
  pns: { text: "O sistema nervoso periférico: os nervos e gânglios fora do SNC.", facts: () => [['divisions', "somático e autônomo"]] },
  signalsN: { text: "Sinais no SNP: os aferentes (azul) vêm dos sentidos, os eferentes (vermelho) vão para músculos e glândulas.", facts: () => [['afferent', 'sensory'], ['efferent', 'motor']] },
  dendrites: prt('dendrites'), soma: prt('soma'), hillock: prt('hillock'), axon: prt('axon'), myelin: prt('myelin'), terminals: prt('terminals'),
  impulse: { text: "O potencial de ação saltando de nó em nó ao longo de um axônio mielinizado: condução saltatória.", facts: () => [["mais rápida que", "a condução ao longo de um axônio sem mielina"]] },
  trace: { text: "O potencial de membrana em um ponto do axônio quando um potencial de ação passa (tempo ilustrativo).", facts: s => { const t = M.tAt(M.U(s, 'ap')); return [['now', `${Math.round(M.vAt(Math.min(Math.max(t, 0), M.T.span)))} mV`], ['phase', M.phaseAt(t)]]; } },
  threshold: { text: "Limiar: a voltagem em que os canais de sódio dependentes de voltagem se abrem e o pico é certo.", facts: () => [['about', mv(M.AP.thresh)]] },
  membrane: { text: "Um trecho de membrana com um canal de Na⁺ dependente de voltagem e um canal de K⁺.", facts: () => [['pump', `${M.PUMP.na} Na⁺ para fora, ${M.PUMP.k} K⁺ para dentro, por ATP`]] },
  ionsAP: { text: "O Na⁺ entra durante a despolarização; o K⁺ sai durante a repolarização.", facts: s => [['now', M.phaseAt(M.tAt(M.U(s, 'ap')))]] },
  pre: { text: "O terminal do axônio pré-sináptico.", facts: s => [['now', M.synStep(M.U(s, 'synapse'))]] },
  post: { text: "A célula pós-sináptica: outro neurônio, uma fibra muscular ou uma célula glandular.", facts: () => [['response', "excitado ou inibido"]] },
  receptors: { text: "Receptores: canais iônicos dependentes de ligante, que se abrem quando o neurotransmissor se liga.", facts: () => [['specific', "cada um se liga a um neurotransmissor"]] },
  nt: { text: "Moléculas de neurotransmissor atravessando a fenda.", facts: s => [['now', M.synStep(M.U(s, 'synapse'))]] },
  caS: { text: "Íons cálcio entrando no terminal: o gatilho da liberação.", facts: () => [['through', "canais de Ca²⁺ dependentes de voltagem"]] },
  frontal: reg('frontal'), parietal: reg('parietal'), temporal: reg('temporal'), occipital: reg('occipital'), cerebellum: reg('cerebellum'),
  thalamus: reg('thalamus'), hypothalamus: reg('hypothalamus'), midbrain: reg('midbrain'), pons: reg('pons'), medulla: reg('medulla'),
  cordB: { text: "A medula espinal sai do crânio pelo forame magno.", facts: () => [["nervos espinais", `${M.NERVES.spinal} pairs`]] },
  legR: { text: "A perna, golpeada abaixo da patela.", facts: () => [['reflex', "patelar"]] },
  quad: { text: "O quadríceps: esticado pela batida, ele se contrai em resposta.", facts: () => [['role', 'effector']] },
  cordR: { text: "A medula espinal em corte transversal: substância cinzenta por dentro, substância branca por fora.", facts: () => [["reflexo patelar", "uma sinapse (monossináptico)"]] },
  sensory: { text: "O neurônio sensorial: seu corpo celular fica no gânglio da raiz dorsal, ao lado da medula.", facts: () => [["entra na medula", "pela raiz dorsal"]] },
  motor: { text: "O neurônio motor: seu corpo celular fica na substância cinzenta da medula.", facts: () => [["sai da medula", "pela raiz ventral"]] },
  tap: { text: "A batida estica o tendão patelar e o quadríceps.", facts: () => [['stimulus', 'stretch']] },
  cnsA: { text: "Onde as vias autônomas começam: o tronco encefálico e a medula sacral (parassimpático), a medula torácica e lombar (simpático).", facts: () => [['parasympathetic', 'craniosacral'], ['sympathetic', 'thoracolumbar']] },
  heartA: { text: "O coração, acelerado por sinais simpáticos e desacelerado por sinais parassimpáticos (frequências ilustrativas).", facts: s => [['now', M.cycle(s, 'ans', 2).k ? "parassimpático: mais lento" : "simpático: mais rápido"]] },
  symp: { text: "Uma via simpática: fibra pré-ganglionar curta até um gânglio da cadeia ao lado da medula, fibra pós-ganglionar longa até o coração.", facts: () => [["a pós-ganglionar libera", 'norepinephrine']] },
  para: { text: "Uma via parassimpática: fibra pré-ganglionar longa no nervo vago até um gânglio no coração, fibra pós-ganglionar curta.", facts: () => [["as duas fibras liberam", 'acetylcholine']] },
  eyeball: { text: "O olho em corte horizontal.", facts: () => M.EYE_PARTS.slice(0, 3) },
  retina: { text: "A retina, com o nervo óptico saindo dela.", facts: () => [['rods', "pouca luz, sem cor"], ['cones', "cor e detalhe"]] },
  lens: { text: "O cristalino muda de forma para focalizar: mais redondo para perto, mais achatado para longe.", facts: s => [['now', M.focusAt(M.U(s, 'eye')) > 0.5 ? "perto: arredondado" : "longe: achatado"]] },
  objectE: { text: "Um objeto se aproximando e se afastando.", facts: () => [["imagem na retina", "de cabeça para baixo"]] },
  rays: { text: "Raios de luz do topo do objeto, desviados pelo cristalino para se encontrarem na retina, abaixo do centro.", facts: () => [['image', 'inverted']] },
};
