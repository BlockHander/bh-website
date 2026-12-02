// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const arrowList = l => l.join(' → ');

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Ciclos de vida e características", sub: "como os seres vivos crescem, herdam características e sobrevivem",
    body: `
      <p class="lede">Todo ser vivo nasce, cresce, gera filhotes e morre. Esse ciclo é o seu <b>ciclo de vida</b>.</p>
      <p>Os seres vivos também recebem <b>características</b> dos pais, e algumas delas ajudam a sobreviver no lugar onde vivem. Este capítulo começa com uma borboleta percorrendo o seu ciclo de vida.</p>`,
    cam: { target: [ST.cycle, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'now1', look: {}, scene: 'cycle',
    fig: "O ciclo de vida de uma borboleta",
  },
  {
    kicker: "2.1 · 3º ano", title: "Ciclos de vida", sub: "nascer, crescer, reproduzir-se, morrer",
    body: `
      <p class="lede">A vida de uma borboleta tem ${M.BUTTERFLY.length} fases: ${arrowList(M.BUTTERFLY)}.</p>
      <ul class="rules">
        <li><b>Ovo:</b> um adulto o põe em uma folha.</li>
        <li><b>Lagarta</b> (larva): ela sai do ovo, come folhas e cresce rápido.</li>
        <li><b>Crisálida</b> (pupa): lá dentro, o corpo se transforma em borboleta.</li>
        <li><b>Adulta:</b> a borboleta voa, acasala e põe ovos. O ciclo começa de novo.</li>
      </ul>
      <p>Outros seres vivos têm fases diferentes, mas todo ciclo de vida tem nascimento, crescimento, reprodução e morte.</p>
      ${rows(['frog', "planta de feijão"], M.FROG.map((f, i) => [f, M.BEAN[i]]))}`,
    cam: { target: [ST.cycle, 0, 0], az: 14, el: 10, dist: 36 }, lit: 'pupa1', look: {}, scene: 'cycle',
    fig: "Quatro fases, de novo e de novo",
  },
  {
    kicker: "2.2 · 3º ano", title: "Características herdadas dos pais", sub: "parecidos, mas não iguais",
    body: `
      <p class="lede">Uma <b>característica</b> é algo sobre um ser vivo, como a cor do pelo, a cor dos olhos ou o formato de uma folha.</p>
      <p>Muitas características são <b>herdadas</b>: passam dos pais para os filhotes. Na figura, uma mãe gata cinza e um pai gato branco têm ${M.KITTENS} gatinhos. Alguns gatinhos são cinza como a mãe, e outros são brancos como o pai.</p>
      <p>Os filhotes se parecem com os pais, mas não são idênticos. Irmãos e irmãs também são diferentes entre si. Essas diferenças se chamam <b>variação</b>.</p>
      <p>Algumas coisas são aprendidas, não herdadas. Um gato aprende onde fica a sua tigela de comida; uma pessoa aprende a andar de bicicleta.</p>`,
    cam: { target: [ST.traits, 1.2, 0], az: -10, el: 16, dist: 26 }, lit: 'lines2', look: {}, scene: 'traits',
    fig: "Uma família de gatos",
  },
  {
    kicker: "2.3 · 3º ano", title: "Características e o ambiente", sub: "o lugar onde você vive também muda você",
    body: `
      <p class="lede">O <b>ambiente</b> pode mudar as características de um ser vivo.</p>
      <p>Duas sementes de feijão vêm do mesmo pacote. As duas ficam na mesma janela ensolarada, na mesma terra. Uma é regada todos os dias; a outra quase nunca. Depois de ${M.WEEKS} semanas (resultados inventados):</p>
      ${rows(['plant', 'height'], [["regada todos os dias", `${M.WET_CM} cm`], ["quase não regada", `${M.DRY_CM} cm`]])}
      <p>A planta regada é ${M.GAP_CM} cm mais alta. Só a água era diferente, então foi a água que fez a diferença.</p>
      <p>Os animais também mudam. Um cachorro que come demais e não corre fica pesado. Uma planta com pouca luz cresce fina e pálida.</p>`,
    cam: { target: [ST.plants, 3.6, 0], az: 8, el: 8, dist: 28 }, lit: 'wet3', look: {}, scene: 'plants',
    fig: "Duas plantas de feijão, uma regada",
  },
  {
    kicker: "2.4 · 3º ano", title: "Viver em grupos", sub: "mais seguros e mais fortes juntos",
    body: `
      <p class="lede">Alguns animais vivem em <b>grupos</b>. Estar em um grupo ajuda a sobreviver.</p>
      <ul class="rules">
        <li><b>Manter-se seguro:</b> um cardume de peixes nada junto. Um caçador tem dificuldade para escolher só um peixe, e muitos olhos ficam atentos ao perigo.</li>
        <li><b>Achar comida:</b> os lobos caçam em matilha, por isso conseguem pegar animais maiores do que um lobo sozinho pegaria.</li>
        <li><b>Dividir o trabalho:</b> em uma colônia de formigas ou em uma colmeia, cada inseto tem uma tarefa.</li>
        <li><b>Manter-se aquecido:</b> os pinguins se juntam bem perto uns dos outros no frio.</li>
      </ul>`,
    cam: { target: [ST.school + 1.5, 0.6, 0], az: 0, el: 34, dist: 34 }, lit: 'school4', look: {}, scene: 'school',
    fig: "Um cardume e um caçador",
  },
  {
    kicker: "2.5 · 3º ano", title: "Diferenças que ajudam a sobreviver", sub: "a variação pode ser uma vantagem",
    body: `
      <p class="lede">Os seres vivos de uma mesma espécie não são todos iguais. Às vezes uma diferença ajuda um deles a sobreviver.</p>
      <p>Mariposas descansam em uma árvore de casca escura. Os pássaros comem as mariposas que conseguem ver. No começo de um verão há ${M.MOTHS.dark} mariposas escuras e ${M.MOTHS.light} claras (números inventados). No final:</p>
      ${rows(['moths', 'start', 'end'], [['dark', M.MOTHS.dark, M.LEFT.dark], ['light', M.MOTHS.light, M.LEFT.light]])}
      <p>As mariposas escuras se misturam com a casca. Isso é <b>camuflagem</b>, por isso mais delas sobrevivem e botam ovos.</p>
      <p>Outras diferenças que ajudam: uma planta com espinhos mais longos é menos comida; um coelho que corre mais rápido escapa com mais frequência.</p>`,
    cam: { target: [ST.moths, 4.2, 0], az: 12, el: 8, dist: 38 }, lit: 'count5', look: {}, scene: 'moths',
    fig: "Mariposas em casca escura",
  },
  {
    kicker: "2.6 · 3º ano", title: "Fósseis e habitats que mudam", sub: "pistas do passado e o que acontece quando um lugar muda",
    body: `
      <p class="lede">Um <b>fóssil</b> é o que sobrou de um ser vivo de muito tempo atrás, guardado na rocha.</p>
      <p>Os fósseis nos contam como os lugares eram. Conchas do mar na rocha de um morro seco mostram que um mar já cobriu aquele lugar. Árvores fósseis encontradas na Antártida mostram que ali já foi quente o bastante para ter florestas.</p>
      <p>Em qualquer habitat, alguns seres vivos sobrevivem bem, alguns sobrevivem menos bem e outros não conseguem sobreviver. Em um deserto quente e seco:</p>
      ${rows(["ser vivo", "no deserto"], M.DESERT.map(([a, b]) => [a, b]))}
      <p>Quando um habitat muda, como uma lagoa que seca, alguns seres vivos vão embora, alguns morrem e novos tipos chegam.</p>`,
    cam: { target: [ST.fossils, 2.4, 0], az: -14, el: 12, dist: 34 }, lit: 'shells6', look: {}, scene: 'fossils',
    fig: "Conchas do mar em um morro seco",
  },
];

export const PLATES = {
  ring1: { text: "O ciclo de vida: quatro fases, e depois recomeça.", facts: () => [['stages', String(M.BUTTERFLY.length)]] },
  egg1: { text: "Um ovo, posto em uma folha que a lagarta filhote pode comer.", facts: () => [['stage', "1 de 4"]] },
  larva1: { text: "A lagarta, ou larva: ela come e cresce.", facts: () => [['stage', "2 de 4"]] },
  pupa1: { text: "A crisálida, ou pupa: lá dentro, o corpo é refeito em uma borboleta.", facts: () => [['stage', "3 de 4"]] },
  adult1: { text: "A borboleta adulta: ela acasala e põe ovos.", facts: () => [['stage', "4 de 4"]] },
  now1: { text: "O marcador vermelho percorre o ciclo, uma fase de cada vez.", facts: s => [["fase atual", M.BUTTERFLY[M.stageAt(s.c)]]] },
  floor2: { text: "O chão onde a família de gatos está sentada.", facts: () => [] },
  parents2: { text: "Os pais: uma mãe cinza e um pai branco.", facts: () => [] },
  kittens2: { text: `${M.KITTENS} gatinhos. Cada um é como um dos pais na cor do pelo, e cada um é um pouco diferente no tamanho.`, facts: s => [["gatinhos até agora", String(M.kitShown(s.c))]] },
  lines2: { text: "As linhas vermelhas mostram de qual dos pais cada gatinho recebeu a cor do pelo.", facts: () => [["gatinhos cinza", String(M.KIT_FUR.filter(p => p === 'dark').length)], ["gatinhos brancos", String(M.KIT_FUR.filter(p => p === 'paper').length)]] },
  table3: { text: "Um peitoril ensolarado: as duas plantas recebem a mesma luz.", facts: () => [] },
  wet3: { text: "A planta regada todos os dias (resultados inventados).", facts: s => [['week', String(M.weekAt(s.c))], ['height', `${Math.round(M.grow(s.c) * M.WET_CM)} cm`]] },
  dry3: { text: "A planta quase não regada (resultados inventados).", facts: s => [['week', String(M.weekAt(s.c))], ['height', `${Math.round(M.grow(s.c) * M.DRY_CM)} cm`]] },
  water3: { text: "Água: a única coisa que era diferente.", facts: () => [] },
  sea4: { text: "Água aberta, sem lugar para se esconder.", facts: () => [] },
  school4: { text: "Um cardume nadando como um só. Um caçador não consegue escolher um único peixe.", facts: () => [['fish', String(M.FISH)]] },
  hunter4: { text: "Um peixe grande caçando. Ele chega perto e depois desiste.", facts: () => [] },
  tree5: { text: "Uma árvore de casca escura, onde as mariposas descansam.", facts: () => [] },
  dark5: { text: "Mariposas escuras: difíceis de os pássaros verem na casca escura.", facts: s => [['left', `${M.alive('dark', s.c)} of ${M.MOTHS.dark}`]] },
  light5: { text: "Mariposas claras: fáceis de os pássaros verem.", facts: s => [['left', `${M.alive('light', s.c)} of ${M.MOTHS.light}`]] },
  count5: { text: "Quantas mariposas restam conforme o verão passa (números inventados).", facts: s => [['dark', String(M.alive('dark', s.c))], ['light', String(M.alive('light', s.c))]] },
  rock6: { text: "Camadas de rocha. As camadas mais baixas são as mais antigas.", facts: () => [] },
  shells6: { text: "Conchas do mar fósseis. Elas mostram que este lugar já esteve debaixo do mar.", facts: () => [] },
  sea6: { text: "O mar que cobria este lugar há muito tempo.", facts: () => [] },
  land6: { text: "Hoje o lugar é terra seca, com grama por cima.", facts: () => [] },
};
