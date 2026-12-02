// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const ty = k => M.TYPES.find(t => t.key === k);
const lv = k => M.LEVELS.find(l => l.key === k);
const src = k => M.SOURCES.find(x => x.key === k);
const step = s => M.STEPS[M.stepAt(M.U(s, 'crossbridge'))].say;
const len = s => M.lenAt(M.U(s, 'sarcomere'));

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Músculos e movimento", sub: "três tipos de músculo; como um músculo se contrai e move um osso",
    body: `
      <p class="lede">Todo movimento do corpo, de um batimento cardíaco a uma corrida de velocidade e ao alimento percorrendo o intestino, é tecido muscular se encurtando. Há três tipos, construídos de maneiras diferentes para funções diferentes.</p>
      ${tbl(['muscle', 'cells', 'control', 'found'], M.TYPES.map(t => [t.name, t.cells, t.control, t.where]))}
      <p>O músculo <b>estriado</b> (esquelético e cardíaco) parece listrado ao microscópio porque suas proteínas contráteis estão alinhadas em unidades repetidas. O músculo <b>liso</b> tem as mesmas proteínas dispostas de forma menos regular, então não tem listras; ele se contrai mais devagar e consegue manter uma contração por muito tempo.</p>
      <p>As células cardíacas são unidas pelas pontas pelos <b>discos intercalares</b>, que passam o sinal elétrico direto de uma célula para outra, de modo que o coração se contrai como um só. O músculo liso do intestino se contrai em ondas por conta própria.</p>
      <p>O corpo tem mais de ${M.MUSCLES} músculos esqueléticos. Além de mover o esqueleto, eles mantêm a postura, guardam aberturas (os esfíncteres) e produzem a maior parte do calor do corpo: o tremor é o músculo esquelético se contraindo para aquecer o corpo.</p>`,
    cam: { target: [ST.types, 2.0, 0], az: -10, el: 20, dist: 64 }, lit: 'skeletal', look: {}, scene: 'types',
    fig: "Três tipos de músculo",
  },
  {
    kicker: '3.1', title: "Dentro de um músculo esquelético", sub: "músculo, fascículo, fibra, miofibrila, sarcômero",
    body: `
      <p class="lede">Um músculo esquelético é feito de feixes dentro de feixes, cada um envolvido por sua própria camada de tecido conjuntivo, até os filamentos de proteína que fazem a tração.</p>
      ${tbl(['level', "o que é"], M.LEVELS.map(l => [l.name, l.is]))}
      <p>As coberturas de tecido conjuntivo (o endomísio em volta de cada fibra, o perimísio em volta de cada fascículo, o epimísio em volta do músculo inteiro) se juntam nas pontas formando o <b>tendão</b>, que prende o músculo ao osso. Um músculo puxa os seus tendões; nunca consegue empurrar.</p>
      <p>Uma <b>fibra muscular</b> é uma única célula muito longa, formada quando muitas células embrionárias se fundiram, e por isso tem muitos núcleos. Sua membrana celular é o <b>sarcolema</b>; dobras dela, os <b>túbulos T</b>, levam o sinal elétrico para o fundo da fibra. Em volta de cada miofibrila fica o <b>retículo sarcoplasmático</b>, um depósito de íons cálcio.</p>
      <p>Cada <b>miofibrila</b> é uma cadeia de <b>sarcômeros</b>, uma ponta com a outra. O sarcômero é onde a contração acontece, e a próxima página abre um deles.</p>`,
    cam: { target: [ST.hierarchy, 2.2, 0], az: -10, el: 16, dist: 84 }, lit: 'fiber', look: {}, scene: 'hierarchy',
    fig: "Do músculo ao sarcômero",
  },
  {
    kicker: '3.2', title: "O filamento deslizante", sub: "actina, miosina e as bandas do sarcômero",
    body: `
      <p class="lede">Um sarcômero se encurta sem que nenhum dos seus filamentos fique mais curto. Os filamentos finos deslizam entre os grossos, aproximando as pontas do sarcômero.</p>
      <ul>
        <li>Os <b>filamentos finos</b> (vermelhos) são feitos principalmente de <b>actina</b>, presos aos <b>discos Z</b> em cada ponta do sarcômero.</li>
        <li>Os <b>filamentos grossos</b> (azuis) são de <b>miosina</b>, mantidos no meio pela <b>linha M</b>. Cada molécula de miosina tem uma cabeça capaz de agarrar a actina.</li>
      </ul>
      <p>A sobreposição forma as listras. A <b>banda A</b> é o comprimento dos filamentos grossos; a <b>banda I</b>, de cada lado de um disco Z, tem apenas filamentos finos; a <b>zona H</b>, no meio da banda A, tem apenas filamentos grossos.</p>
      <p>Na figura, conforme as cabeças de miosina puxam os filamentos finos em direção à linha M, os discos Z se aproximam. Observe as bandas: a <b>banda A mantém o mesmo comprimento</b> (os filamentos grossos não mudam), enquanto a <b>banda I e a zona H diminuem</b>, a zona H até desaparecer na contração total. Essa observação, feita em 1954, é a evidência do modelo do filamento deslizante.</p>
      <p>Todos os sarcômeros ao longo de todas as miofibrilas se encurtam ao mesmo tempo, então a fibra inteira se encurta.</p>`,
    cam: { target: [ST.sarcomere, 3.6, 0], az: -8, el: 10, dist: 38 }, lit: 'thin', look: {}, scene: 'sarcomere',
    fig: "Um sarcômero se encurtando",
  },
  {
    kicker: '3.2', title: "Do nervo à ponte cruzada", sub: "a junção neuromuscular, o cálcio e o ciclo das pontes cruzadas",
    body: `
      <p class="lede">Um músculo esquelético só se contrai quando um neurônio motor manda, e a ordem precisa ser transformada em um evento químico nos filamentos.</p>
      <ol>
        <li>Na <b>junção neuromuscular</b>, o neurônio motor libera <b>acetilcolina (ACh)</b>, que se liga a receptores no sarcolema.</li>
        <li>Isso inicia um potencial de ação na fibra muscular, que percorre o sarcolema e desce pelos túbulos T.</li>
        <li>O retículo sarcoplasmático libera <b>íons cálcio (Ca²⁺)</b> entre os filamentos.</li>
        <li>O cálcio se liga à <b>troponina</b>, que move a <b>tropomiosina</b> para fora dos sítios de ligação na actina.</li>
        <li>As cabeças de miosina se ligam à actina e puxam, no ciclo que a figura mostra.</li>
      </ol>
      ${tbl(["ciclo das pontes cruzadas", ''], M.STEPS.map((x, i) => [`${i + 1}`, x.say]))}
      <p>O ATP é necessário para <i>soltar</i> a cabeça, não só para dar força a ela. Após a morte, o ATP acaba e as cabeças ficam presas à actina: a rigidez do <b>rigor mortis</b>.</p>
      <p>A contração termina quando o nervo para de disparar: a acetilcolinesterase decompõe a ACh, o cálcio é bombeado de volta para o retículo sarcoplasmático (o que também usa ATP) e a tropomiosina cobre os sítios de novo.</p>`,
    cam: { target: [ST.crossbridge, 3.0, 0], az: -8, el: 8, dist: 46 }, lit: 'myosin', look: {}, scene: 'crossbridge',
    fig: "O ciclo das pontes cruzadas",
  },
  {
    kicker: '3.3', title: "Abalo, somação e tétano", sub: "como um músculo gradua sua força; unidades motoras",
    body: `
      <p class="lede">Um potencial de ação em uma fibra produz um <b>abalo muscular</b>: uma contração breve, que sobe e desce em uma fração de segundo. Movimentos suaves e fortes vêm da soma de abalos e do uso de mais fibras.</p>
      <p>A figura mostra um traçado ilustrativo da tensão em um músculo ao longo de um segundo, com estímulos (em azul) cada vez mais rápidos:</p>
      <ul>
        <li><b>Abalos isolados</b>: cada um tem um curto <b>período de latência</b> (os passos da página anterior), uma <b>fase de contração</b> e uma <b>fase de relaxamento</b>. Estímulos bem espaçados dão abalos separados.</li>
        <li><b>Somação de ondas</b>: um segundo estímulo antes de a fibra relaxar se soma ao primeiro, e a tensão sobe mais, porque o cálcio ainda não foi removido.</li>
        <li><b>Tetania</b>: estímulos tão rápidos que a fibra nunca relaxa; a tensão sobe até um máximo suave e constante. Quase todo movimento voluntário é uma tetania breve.</li>
      </ul>
      <p>Uma <b>unidade motora</b> é um neurônio motor e todas as fibras que ele controla. Músculos de movimentos finos (o olho, os dedos) têm unidades motoras pequenas, de poucas fibras; os grandes músculos posturais têm unidades de centenas ou milhares. Para puxar com mais força, o sistema nervoso <b>recruta</b> mais unidades motoras, e maiores.</p>
      <p>Mesmo em repouso, algumas unidades estão sempre ativas, dando aos músculos uma leve firmeza: o <b>tônus muscular</b>.</p>
`,
    cam: { target: [ST.twitch, 3.0, 0], az: -6, el: 6, dist: 52 }, lit: 'tension', look: {}, scene: 'twitch',
    fig: "Abalo, somação, tetania",
  },
  {
    kicker: '3.4', title: "Energia para a contração", sub: "fosfocreatina, glicólise, respiração aeróbia; fadiga",
    body: `
      <p class="lede">Um músculo em trabalho gasta ATP rapidamente, e a fibra guarda só o bastante para alguns segundos. Ela continua funcionando alternando entre três maneiras de produzir mais.</p>
      ${tbl(['source', 'lasts'], M.SOURCES.map(x => [x.name, x.lasts]))}
      <ul>
        <li>A <b>fosfocreatina</b> passa seu fosfato direto para o ADP: é a reposição mais rápida, e se esgota em uma corrida curta.</li>
        <li>A <b>glicólise anaeróbia</b> quebra a glicose sem oxigênio, dando ${M.ATP_PER_GLUCOSE.anaerobic} ATP por glicose e <b>lactato</b> (ácido lático). É rápida, mas gasta muito.</li>
        <li>A <b>respiração aeróbia</b> nas mitocôndrias usa oxigênio para queimar por completo a glicose e os ácidos graxos, dando cerca de ${M.ATP_PER_GLUCOSE.aerobic} ATP por glicose. Demora a acelerar, mas fornece quase toda a energia de um esforço longo.</li>
      </ul>
      <p>A figura mostra o padrão ilustrativo em dois minutos de trabalho intenso: cada fonte atinge o pico e dá lugar à seguinte. Depois do esforço, o corpo continua respirando forte para restaurar o oxigênio e a fosfocreatina e eliminar o lactato (consumo excessivo de oxigênio após o exercício, antes chamado de dívida de oxigênio).</p>
      <p>As fibras são diferentes. As fibras <b>oxidativas lentas</b> (vermelhas, pela mioglobina e pelos muitos capilares) trabalham de forma aeróbia e resistem à fadiga: postura, corrida de longa distância. As fibras <b>glicolíticas rápidas</b> (claras) se contraem com força e rapidez, mas se cansam logo: corrida de velocidade, levantamento de peso.</p>
`,
    cam: { target: [ST.energy, 2.4, 0], az: -6, el: 6, dist: 52 }, lit: 'cp', look: {}, scene: 'energy',
    fig: "De onde vem o ATP",
  },
  {
    kicker: '3.5', title: "Os músculos movem os ossos", sub: "alavancas, origens e inserções, antagonistas",
    body: `
      <p class="lede">Um músculo move um osso puxando-o por meio de uma articulação. O osso é uma alavanca, e a articulação é seu ponto de apoio.</p>
      <p>Cada músculo tem uma <b>origem</b>, sua fixação no osso que fica parado, e uma <b>inserção</b> no osso que se move. O bíceps braquial se origina na escápula e se insere no rádio, logo abaixo do cotovelo.</p>
      ${tbl(['lever', 'arrangement', 'example'], M.LEVERS.map(l => [l.cls, l.order, l.ex]))}
      <p>O antebraço da figura é uma <b>alavanca interpotente</b>: o esforço (o bíceps, em vermelho) age entre o ponto de apoio (o cotovelo) e a carga (em azul). Com números hipotéticos, o bíceps se insere a ${M.ARM.effort} cm do cotovelo e um peso de ${M.ARM.kg} kg é segurado a ${M.ARM.load} cm. Equilibrando os momentos, esforço × ${M.ARM.effort} = carga × ${M.ARM.load}, então o bíceps precisa puxar com ${M.ARM.load / M.ARM.effort} vezes o peso: ${Math.round(M.LOAD_N)} N × ${M.ARM.load / M.ARM.effort} = ${Math.round(M.EFFORT_N)} N, com o braço na horizontal.</p>
      <p>Isso é uma desvantagem mecânica (${M.ARM.effort}/${M.ARM.load} = ${M.MA}), mas compra velocidade e amplitude: um pequeno encurtamento do músculo move a mão por uma grande distância.</p>
      <p>Os músculos trabalham em pares opostos. O músculo que faz o movimento é o <b>agonista</b> (motor primário); o que faz o oposto é o <b>antagonista</b>, e ele relaxa. Ao flexionar o cotovelo, o bíceps é o agonista e o tríceps é o antagonista; ao estendê-lo, os papéis se invertem. Os <b>sinergistas</b> ajudam o agonista.</p>
`,
    cam: { target: [ST.lever + 1, 5.4, 0], az: -6, el: 6, dist: 34 }, lit: 'biceps', look: {}, scene: 'lever',
    fig: "O antebraço como alavanca",
  },
];

const tissue = k => ({ text: `Músculo ${ty(k).name}: ${ty(k).cells}.`, facts: () => [['control', ty(k).control], ['found', ty(k).where]] });
const level = k => ({ text: `${lv(k).name}: ${lv(k).is}.`, facts: s => [["em destaque agora", M.LEVELS[M.cycle(s, 'hierarchy', M.LEVELS.length).k].name]] });
const source = k => ({ text: `${src(k).name}: dura ${src(k).lasts}.`, facts: s => { const t = M.SPAN * M.U(s, 'energy'); return [['time', `${Math.round(t)} s`], ["participação agora", `${Math.round(100 * src(k).f(t))}% do pico`]]; } });
export const PLATES = {
  skeletal: tissue('skeletal'), cardiac: tissue('cardiac'), smooth: tissue('smooth'),
  muscle: level('muscle'), fascicle: level('fascicle'), fiber: level('fiber'), myofibril: level('myofibril'), sarcomere: level('sarcomere'),
  zdisc: { text: "Discos Z: os limites do sarcômero. Eles se aproximam quando o sarcômero encurta.", facts: s => [['sarcomere', `${len(s).toFixed(2)} (unidades ilustrativas)`]] },
  thick: { text: "Filamentos grossos: miosina, mantidos no lugar pela linha M. O comprimento deles é a banda A, que nunca muda.", facts: () => [["Banda A", `${M.SARC.thick} (unidades ilustrativas)`]] },
  thin: { text: "Filamentos finos: actina, ancorados nos discos Z, deslizam em direção à linha M.", facts: s => { const b = M.bands(len(s)); return [["Banda I", b.I.toFixed(2)], ["Zona H", b.H.toFixed(2)]]; } },
  actin: { text: "O filamento fino: contas de actina com sítios de ligação para a miosina.", facts: s => [['now', step(s)]] },
  tropomyosin: { text: "A tropomiosina cobre os sítios de ligação; a troponina, presa a ela, a desloca quando o cálcio se liga.", facts: () => [["movido por", "Ca²⁺ ligando-se à troponina"]] },
  myosin: { text: "Uma cabeça de miosina no filamento grosso: ela se liga à actina, gira, se solta e se rearma.", facts: s => [['now', step(s)]] },
  ions: { text: "Íons cálcio do retículo sarcoplasmático iniciam o ciclo; o ATP permite que cada cabeça se solte e se rearme.", facts: () => [["sem ATP", "as cabeças ficam ligadas: rigor"]] },
  tension: { text: "Tensão no músculo (ilustrativa): abalos, depois somação, depois tetania.", facts: s => { const t = M.U(s, 'twitch'); return [['time', `${t.toFixed(2)} s`], ['now', M.phaseAt(t)]]; } },
  stimuli: { text: "Cada marca é um potencial de ação chegando ao músculo.", facts: () => [['stimuli', `${M.STIM.length} no segundo`]] },
  atp: source('atp'), cp: source('cp'), glyco: source('glyco'), aero: source('aero'),
  now: { text: "Há quanto tempo dura o esforço.", facts: s => [['time', `${Math.round(M.SPAN * M.U(s, 'energy'))} s`]] },
  humerus: { text: "O braço, onde o bíceps se origina (na escápula, acima).", facts: () => [['bone', 'humerus']] },
  fulcrum: { text: "O cotovelo: o ponto de apoio em que o antebraço gira.", facts: () => [['joint', 'hinge']] },
  forearm: { text: "O antebraço: uma alavanca interpotente.", facts: () => [["braço do esforço", `${M.ARM.effort} cm`], ["braço da carga", `${M.ARM.load} cm`], ["vantagem mecânica", `${M.MA}`]] },
  load: { text: `Um peso de ${M.ARM.kg} kg segurado na mão (hipotético).`, facts: () => [['weight', `${Math.round(M.LOAD_N)} N`]] },
  biceps: { text: "O bíceps braquial, agonista da flexão do cotovelo. Sua inserção fica perto do ponto de apoio, então ele puxa com muito mais força do que o peso da carga.", facts: () => [["esforço necessário", `${Math.round(M.EFFORT_N)} N, braço na horizontal`], ['antagonist', "tríceps braquial"]] },
};
