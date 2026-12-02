// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const org = k => M.ORGANS.find(o => o.key === k);
const orgNow = s => M.ORGANS[M.cycle(s, 'tract', M.ORGANS.length).k];
const sp = k => M.SPLIT.find(p => p.key === k);
const dc = k => M.DUCTS.find(d => d.key === k);
const at = k => M.ATP.find(a => a.key === k);
const mk = M.MEAL, kc = M.KCAL;

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Digestão e metabolismo", sub: "o tubo digestório, a digestão química, a absorção e como as células obtêm energia do alimento",
    body: `
      <p class="lede">O alimento é feito de moléculas grandes que não atravessam a membrana de uma célula. A digestão as quebra em moléculas pequenas que podem ser absorvidas para o sangue; o metabolismo então as transforma em energia e em materiais de construção.</p>
      <p>O <b>tubo digestório</b> é um longo tubo da boca ao ânus; os <b>órgãos acessórios</b> (dentes, língua, glândulas salivares, fígado, vesícula biliar, pâncreas) ajudam, mas o alimento nunca passa por eles. A figura destaca cada um, um de cada vez:</p>
      ${tbl(['organ', 'does'], M.ORGANS.map(o => [o.name, o.does]))}
      <p>Ao longo do caminho, o sistema realiza seis processos: <b>ingestão</b>, <b>propulsão</b> (deglutição, peristaltismo), <b>digestão mecânica</b> (mastigação, movimentos do estômago), <b>digestão química</b> (enzimas), <b>absorção</b> e <b>defecação</b>. No intestino grosso, a água é absorvida, e trilhões de bactérias fermentam as fibras que sobraram e produzem algumas vitaminas (vitamina K e algumas vitaminas do complexo B).</p>`,
    cam: { target: [ST.tract, 6.2, 0], az: -10, el: 6, dist: 22 }, lit: 'stomach', look: {}, scene: 'tract',
    fig: "O sistema digestório",
  },
  {
    kicker: '8.1', title: "Boca, esôfago e estômago", sub: "mastigação, deglutição, peristaltismo, ácido",
    body: `
      <p class="lede">Na boca, a mastigação despedaça o alimento e a saliva o umedece e começa a digerir o amido, formando uma massa macia, o <b>bolo alimentar</b>.</p>
      <p>A deglutição empurra o bolo alimentar para a faringe; a epiglote se dobra sobre a laringe para que o alimento desça pelo <b>esôfago</b> e não pelas vias respiratórias. Depois o <b>peristaltismo</b> assume: um anel de músculo se contrai atrás do bolo e relaxa à frente dele, e a onda desce. Como é uma compressão e não uma queda, você consegue engolir deitado, ou de cabeça para baixo. A figura mostra uma onda.</p>
      <p>O <b>estômago</b> armazena o alimento e o revolve com o suco gástrico:</p>
      <ul>
        <li>O <b>ácido clorídrico</b> deixa o conteúdo muito ácido, com pH ${M.PH[0]}–${M.PH[1]}: mata a maioria dos micróbios e desnatura as proteínas.</li>
        <li>A <b>pepsina</b>, produzida como pepsinogênio inativo e ativada pelo ácido, começa a digerir as proteínas.</li>
        <li>Uma espessa camada de <b>muco</b> protege a parede do estômago do próprio ácido; quando ela falha, surge uma úlcera (muitas vezes ligada à bactéria <i>H. pylori</i>).</li>
      </ul>
      <p>O resultado, um <b>quimo</b> pastoso, é liberado aos poucos para o intestino delgado pelo esfíncter pilórico.</p>`,
    cam: { target: [ST.esoph, 5.0, 0], az: -10, el: 6, dist: 32 }, lit: 'squeeze', look: {}, scene: 'esoph',
    fig: "Peristaltismo",
  },
  {
    kicker: '8.2', title: "Digestão química", sub: "as enzimas quebram polímeros em monômeros",
    body: `
      <p class="lede">Cada nutriente é um polímero, uma cadeia de unidades menores. As enzimas digestivas cortam as ligações entre as unidades, acrescentando uma molécula de água a cada corte: a <b>hidrólise</b>.</p>
      ${tbl(['nutrient', "quebrado em", 'enzymes', 'where'], M.SPLIT.map(p => [p.name, p.into, p.enzyme, p.where]))}
      <p>Cada enzima se encaixa em um só tipo de ligação, como uma chave numa fechadura, e por isso são necessárias várias enzimas, em vários lugares, para digerir uma refeição. A figura corta cada polímero, um de cada vez.</p>
      <p>A gordura é especial: não se mistura com a água, então forma grumos. A <b>bile</b>, produzida pelo fígado, a quebra em gotículas minúsculas (<b>emulsificação</b>), dando à lipase muito mais superfície para agir. A bile não tem enzimas; funciona como detergente de louça.</p>
      <p>As últimas etapas da digestão de carboidratos e proteínas acontecem na superfície do intestino delgado, pelas <b>enzimas da borda em escova</b> das células dele. Pessoas com intolerância à lactose produzem pouca de uma delas, a lactase.</p>`,
    cam: { target: [ST.enzymes, 5.4, 0], az: -6, el: 6, dist: 30 }, lit: 'carb', look: {}, scene: 'enzymes',
    fig: "Cortando as cadeias",
  },
  {
    kicker: '8.3', title: "Absorção no intestino delgado", sub: "pregas, vilosidades e microvilosidades",
    body: `
      <p class="lede">Quase toda a absorção acontece no intestino delgado, que mede cerca de ${M.SI.m} m (${M.SI.ft} ft) numa pessoa viva. O que mais importa é a sua superfície.</p>
      <p>Três níveis de dobras multiplicam essa superfície:</p>
      <ul>
        <li>As <b>pregas circulares</b> da própria parede.</li>
        <li>As <b>vilosidades</b>, projeções em forma de dedo com cerca de um milímetro de altura, que cobrem as pregas.</li>
        <li>As <b>microvilosidades</b>, a “borda em escova”, em cada célula de absorção.</li>
      </ul>
      <p>Juntas, elas aumentam a área de absorção mais de ${M.SI.fold} vezes, para cerca de ${M.SI.area} m².</p>
      <p>Cada vilosidade tem um leito de capilares e um capilar linfático central, o <b>vaso quilífero</b>. Açúcares, aminoácidos, água e minerais entram nos capilares sanguíneos e vão primeiro ao fígado pela <b>veia porta hepática</b>, que os processa e armazena. As gorduras são empacotadas em <b>quilomícrons</b> e entram nos vasos quilíferos, chegando ao sangue mais tarde pelo sistema linfático. A figura mostra os dois caminhos.</p>
      <p>Na <b>doença celíaca</b>, uma reação imune ao glúten achata as vilosidades, e a absorção cai bastante.</p>`,
    cam: { target: [ST.villi, 4.6, 0], az: -8, el: 10, dist: 38 }, lit: 'villus', look: {}, scene: 'villi',
    fig: "Uma floresta de vilosidades",
  },
  {
    kicker: '8.4', title: "O fígado, a vesícula biliar e o pâncreas", sub: "o que desemboca no duodeno",
    body: `
      <p class="lede">A primeira parte do intestino delgado, o <b>duodeno</b>, recebe três coisas ao mesmo tempo: o quimo ácido do estômago, a bile e o suco pancreático.</p>
      ${tbl(['', 'from', 'does'], M.DUCTS.map(d => [d.name, d.from, d.does]))}
      <p>O bicarbonato do pâncreas importa tanto quanto as enzimas dele: as enzimas intestinais funcionam melhor perto do pH neutro, e o revestimento do duodeno não tem a proteção que o estômago tem contra o ácido.</p>
      <p>O <b>fígado</b> faz muito mais do que produzir bile. Ele é a fábrica química do corpo: armazena glicogênio, vitaminas e ferro; produz proteínas do plasma, como a albumina e o fibrinogênio; transforma a amônia da quebra de proteínas em <b>ureia</b>; e desintoxica medicamentos e álcool. O sangue rico em nutrientes vindo do intestino chega primeiro a ele, pela veia porta hepática.</p>
      <p>A figura destaca cada fonte, uma de cada vez, enquanto a bile (azul), o suco pancreático (vermelho) e o quimo (escuro) fluem para o duodeno.</p>`,
    cam: { target: [ST.ducts - 0.4, 5.2, 0], az: -8, el: 6, dist: 42 }, lit: 'bile', look: {}, scene: 'ducts',
    fig: "Para dentro do duodeno",
  },
  {
    kicker: '8.5', title: "Respiração celular", sub: "transformando glicose em ATP",
    body: `
      <p class="lede">A glicose absorvida é o principal combustível das células. A respiração celular libera a energia dela passo a passo e a guarda no <b>ATP</b>, a moeda de energia da célula.</p>
      <p class="eq">glicose + 6 O₂ → 6 CO₂ + 6 H₂O + ATP (e calor)</p>
      ${tbl(['stage', 'where', "ATP por glicose", "precisa de O₂"], M.ATP.map(a => [a.name, a.where, a.n, a.o2]))}
      <p>No total, a respiração aeróbica rende cerca de ${at('glyc').n} + ${at('krebs').n} + ${at('etc').n} = ${M.ATP_TOTAL} ATP por glicose, quase todos da cadeia transportadora de elétrons, que precisa de O₂. Sem O₂, as células recorrem só à glicólise, ${at('glyc').n} ATP por glicose, transformando o piruvato em ácido lático; é assim que o músculo produz uma explosão de ATP numa corrida de velocidade.</p>
      <p>Gorduras e proteínas alimentam a mesma via: os ácidos graxos são cortados em pedaços de dois carbonos que entram no ciclo de Krebs, e os aminoácidos, depois que o nitrogênio é retirado (e transformado em ureia), entram em vários pontos. A figura preenche o ATP etapa por etapa.</p>`,
    cam: { target: [ST.atp - 1, 3.6, 0], az: -6, el: 6, dist: 36 }, lit: 'etc', look: {}, scene: 'atp',
    fig: "ATP de uma glicose",
  },
  {
    kicker: '8.6', title: "Energia e nutrição", sub: "calorias, taxa metabólica e balanço",
    body: `
      <p class="lede">A energia dos alimentos é medida em quilocalorias (kcal), as “calorias” dos rótulos. Carboidratos e proteínas fornecem cerca de ${kc.carb} kcal por grama; a gordura fornece cerca de ${kc.fat}, mais que o dobro.</p>
      <p>Para uma refeição de exemplo com ${mk.carb} g de carboidrato, ${mk.prot} g de proteína e ${mk.fat} g de gordura (hipotética):</p>
      <p class="eq">${mk.carb} × ${kc.carb} + ${mk.prot} × ${kc.prot} + ${mk.fat} × ${kc.fat} = ${mk.carb * kc.carb} + ${mk.prot * kc.prot} + ${mk.fat * kc.fat} = ${M.mealKcal(mk)} kcal</p>
      <p>A figura monta esse total. O corpo gasta energia de três maneiras: a <b>taxa metabólica basal</b> (manter as células vivas em repouso: a maior parte para a maioria das pessoas), a atividade física e a digestão dos alimentos. Quando o consumo é igual ao gasto, o peso fica estável; o excesso é armazenado, principalmente como gordura, que guarda mais energia por grama.</p>
      <p>Além de energia, o alimento fornece o que o corpo não consegue produzir: aminoácidos e ácidos graxos essenciais, <b>vitaminas</b> (lipossolúveis A, D, E, K, armazenadas no corpo; hidrossolúveis do complexo B e C, não armazenadas) e <b>minerais</b>, como cálcio, ferro e iodo.</p>`,
    cam: { target: [ST.kcal, 3.6, 0], az: -6, el: 6, dist: 38 }, lit: 'meal', look: {}, scene: 'kcal',
    fig: "Contando a energia",
  },
];

const organ = k => ({ text: `${org(k).name}: ${org(k).does}.`, facts: s => [["parte de", org(k).tract ? "o tubo digestório" : "os órgãos acessórios"], ["em destaque agora", orgNow(s).name]] });
const split = k => ({ text: `${sp(k).name} → ${sp(k).into}.`, facts: () => [['enzymes', sp(k).enzyme], ['where', sp(k).where]] });
const duct = k => ({ text: `${dc(k).name}, do ${dc(k).from}.`, facts: () => [['does', dc(k).does]] });
const stage = k => ({ text: `${at(k).name}, no ${at(k).where}.`, facts: () => [['ATP', `${at(k).n} por glicose`], ['O₂', at(k).o2]] });
export const PLATES = {
  bodyD: { text: "O corpo, transparente.", facts: () => [["intestino delgado", `cerca de ${M.SI.m} m de comprimento`]] },
  mouth: organ('mouth'), esophagus: organ('esophagus'), stomach: organ('stomach'), liver: organ('liver'), pancreas: organ('pancreas'), small: organ('small'), large: organ('large'), rectum: organ('rectum'),
  esoTube: { text: "O esôfago, com anéis de músculo circular.", facts: () => [["move o alimento por", 'peristalsis']] },
  stomachE: { text: "O estômago.", facts: () => [["pH do conteúdo", `${M.PH[0]}–${M.PH[1]}`], ['enzyme', 'pepsin']] },
  squeeze: { text: "O anel de músculo se contraindo atrás do bolo alimentar.", facts: () => [['wave', 'peristalsis']] },
  bolus: { text: "Um bolo alimentar: alimento mastigado misturado com saliva.", facts: s => [['position', `${Math.round(100 * M.U(s, 'esoph'))}% do caminho percorrido`]] },
  carb: split('carb'), prot: split('prot'), fat: split('fat'),
  enzymeD: { text: "Uma enzima digestiva, cortando ligações por hidrólise.", facts: () => [['adds', "uma molécula de água por ligação"]] },
  wall: { text: "A parede do intestino delgado.", facts: () => [["área de absorção", `cerca de ${M.SI.area} m²`]] },
  villus: { text: "Vilosidades, cada uma com um leito de capilares e um vaso quilífero.", facts: () => [["aumentam a área", `com pregas e microvilosidades, mais de ${M.SI.fold} vezes`]] },
  capV: { text: "Capilares sanguíneos nas vilosidades.", facts: () => [["absorvem", "açúcares, aminoácidos, água, minerais"], ["vão primeiro para", "o fígado"]] },
  lacteal: { text: "Vasos quilíferos: capilares linfáticos.", facts: () => [["absorvem", "gorduras, como quilomícrons"]] },
  nutrients: { text: "Nutrientes absorvidos.", facts: () => [['dark', "para o sangue"], ['blue', "para a linfa"]] },
  bile: duct('bile'), juice: duct('juice'), cck: duct('cck'),
  flowsD: { text: "Bile, suco pancreático e quimo se encontrando no duodeno.", facts: () => [['bicarbonate', "neutraliza o ácido"]] },
  glucoseA: { text: "Glicose, dividida em dois piruvatos.", facts: () => [['glycolysis', `${at('glyc').n} ATP, sem precisar de O₂`]] },
  mito: { text: "Uma mitocôndria.", facts: () => [['makes', `cerca de ${at('krebs').n + at('etc').n} dos ${M.ATP_TOTAL} ATP`]] },
  glyc: stage('glyc'), krebs: stage('krebs'), etc: stage('etc'),
  perGram: { text: "Energia por grama de cada nutriente.", facts: () => [['carbohydrate', `${kc.carb} kcal`], ['protein', `${kc.prot} kcal`], ['fat', `${kc.fat} kcal`]] },
  meal: { text: "A energia de uma refeição de exemplo, nutriente por nutriente (hipotética).", facts: () => [['total', `${M.mealKcal(mk)} kcal`]] },
};
