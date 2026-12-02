// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date, number and quotation comes from model.js (sources there).
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const L = M.THINKERS;

export const PAGES = [
  {
    kicker: "Capítulo 13", title: "A Revolução Científica e o Iluminismo", sub: "novas formas de saber, novas ideias de governo",
    body: `
      <p class="lede">Durante séculos, os europeus responderam às grandes perguntas recorrendo a escritores antigos e à Igreja. Entre cerca de ${M.COPERNICUS} e ${M.DOCS.at(-1).y}, mais e mais pessoas começaram a respondê-las de um jeito novo: observando, testando e raciocinando por conta própria.</p>
      <p>Primeiro veio a <b>Revolução Científica</b>, que mudou a forma como as pessoas viam o universo. Depois veio o <b>Iluminismo</b>, quando pensadores usaram a razão para perguntar como as pessoas deveriam ser governadas. Suas ideias ajudaram a moldar a Declaração de Independência e a Constituição dos EUA.</p>
      <p>A figura mostra, em ${red('red')}, as cidades onde foram escritos alguns dos grandes livros desta época, conforme os anos passam.</p>`,
    cam: { target: camAt(8, 49), az: 0, el: 62, dist: 46 }, lit: 'places', look: {}, scene: 'eu',
    fig: "Onde as novas ideias começaram",
  },
  {
    kicker: '13.1', title: "O Sol no centro", sub: "Copérnico, Kepler e Galileu",
    body: `
      <p class="lede">Desde a Grécia antiga, a maioria dos europeus acreditava que a Terra ficava parada no centro do universo, com o Sol, a Lua, os planetas e as estrelas girando ao redor dela. A Igreja também ensinava essa visão.</p>
      <ul class="rules">
        <li>Em ${M.COPERNICUS}, o astrônomo polonês <b>Nicolau Copérnico</b> publicou um livro defendendo que o ${red("Sol")} está no centro e que a ${blue('Earth')} é um planeta que gira em torno dele.</li>
        <li>Em ${M.KEPLER}, <b>Johannes Kepler</b> mostrou, com medições cuidadosas, que os planetas se movem em elipses (círculos esticados), e não em círculos perfeitos.</li>
        <li>A partir de ${M.GALILEO.scope}, <b>Galileu Galilei</b> apontou um telescópio para o céu. Viu montanhas na Lua e, em ${M.GALILEO.moons}, luas girando em torno de Júpiter: prova de que nem tudo gira em torno da Terra.</li>
      </ul>
      <p>O apoio de Galileu a Copérnico lhe trouxe problemas. Em ${M.GALILEO.trial}, um tribunal da Igreja o obrigou a renegar suas ideias, e ele passou o resto da vida em prisão domiciliar.</p>`,
    cam: { target: [ST.sky, 0, 0.4], az: 0, el: 48, dist: 25 }, lit: 'center', look: {}, scene: 'sky',
    fig: "Da Terra no centro ao Sol",
  },
  {
    kicker: '13.2', title: "Isaac Newton", sub: "um só conjunto de leis para os céus e a Terra",
    body: `
      <p class="lede">Em ${M.NEWTON.principia}, o cientista inglês <b>Isaac Newton</b> publicou os <i>Principia</i>, um dos livros de ciência mais importantes já escritos.</p>
      ${rows(["A ideia de Newton", "o que ela diz"], M.LAWS)}
      <p>Uma só lei da gravidade explicava tanto a queda das maçãs quanto o movimento dos planetas. Newton imaginou um canhão no alto de uma montanha muito alta, mostrado na figura. Um tiro lento cai de volta no chão. Um mais rápido cai mais longe. Se o tiro for rápido o bastante, ele cai ao redor da Terra inteira sem nunca pousar: uma <b>órbita</b>.</p>`,
    cam: { target: [ST.cannon, 0.8, 0], az: 0, el: 6, dist: 30 }, lit: 'ball', look: {}, scene: 'cannon',
    fig: "O canhão de Newton",
  },
  {
    kicker: '13.3', title: "O método científico", sub: "Bacon e Descartes",
    body: `
      <p class="lede">Os novos cientistas precisavam de um modo confiável de descobrir o que é verdade. Dois pensadores ajudaram a criá-lo.</p>
      <ul class="rules">
        <li><b>Francis Bacon</b>, escritor inglês, defendeu em ${M.BACON} que as pessoas deviam aprender sobre a natureza observando e fazendo experimentos, e não apenas confiando em livros antigos.</li>
        <li><b>René Descartes</b>, pensador francês, escreveu em ${M.DESCARTES} que devemos duvidar de tudo até que a razão prove. A única coisa de que ele não podia duvidar era que estava pensando: “Penso, logo existo”.</li>
      </ul>
      <p>Juntas, as ideias deles deram origem ao <b>método científico</b>, o ciclo da figura: fazer uma pergunta, formular uma hipótese, testá-la, observar e medir, e tirar uma conclusão que outros possam verificar. Novos instrumentos ajudaram, como o microscópio, o telescópio e o barômetro (${M.TORRICELLI}).</p>
      <p>Muitos desses cientistas eram religiosos. Acreditavam estar descobrindo as leis pelas quais Deus governava o mundo.</p>`,
    cam: { target: [ST.method, -0.3, 0], az: 0, el: 6, dist: 40 }, lit: 'step', look: {}, scene: 'method',
    fig: "O método científico",
  },
  {
    kicker: '13.4', title: "O Iluminismo", sub: "a razão aplicada ao governo e à sociedade",
    body: `
      <p class="lede">Se a razão podia explicar a natureza, perguntaram os pensadores, ela também poderia mostrar como as pessoas deveriam viver e ser governadas? Esse movimento é chamado de <b>Iluminismo</b>.</p>
      ${rows(['thinker', "grande ideia"], L.map(t => [`${t.name}<br><small>${t.book}, ${t.y}</small>`, t.idea]))}
      <p>A ideia central eram os <b>direitos naturais</b>, que toda pessoa tem desde o nascimento e que nenhum governo pode tirar: nas palavras de Locke, “vidas, liberdades e bens”. Rousseau começou seu livro assim: “O homem nasce livre, e por toda parte vive acorrentado.”</p>`,
    cam: { target: camAt(4, 49), az: 0, el: 62, dist: 34 }, lit: 'places', look: {}, scene: 'eu',
    fig: "Onde os pensadores escreveram",
  },
  {
    kicker: '13.5', title: "Separação de poderes", sub: "Os três poderes de Montesquieu",
    body: `
      <p class="lede">Em ${L[1].y}, o escritor francês <b>Montesquieu</b> defendeu que a liberdade só está segura quando os poderes do governo são separados, de modo que nenhuma pessoa ou grupo os tenha todos.</p>
      ${rows(['branch', "sua função", "nos Estados Unidos"], M.BRANCHES)}
      <p>Cada poder pode limitar, ou <b>controlar</b>, os outros, e assim os três ficam em <b>equilíbrio</b>. A figura mostra os controles um de cada vez.</p>
      <p>Os autores da Constituição dos EUA estudaram Montesquieu de perto. James Madison escreveu em ${M.FED47}: “O oráculo sempre consultado e citado sobre este assunto é o célebre Montesquieu.”</p>`,
    cam: { target: [ST.branches, 1.4, 0], az: 0, el: 16, dist: 37 }, lit: 'check', look: {}, scene: 'branches',
    fig: "Freios e contrapesos",
  },
  {
    kicker: '13.6', title: "Ideias que construíram governos", sub: "do Iluminismo à Constituição",
    body: `
      <p class="lede">As ideias do Iluminismo não ficaram só nos livros. Foram escritas nas leis dos novos governos.</p>
      <ul class="rules">
        <li>A <b>Declaração de Independência</b> (${M.DOCS[1].y}) ecoa Locke: “todos os homens são criados iguais, são dotados pelo Criador de certos direitos inalienáveis, entre os quais a Vida, a Liberdade e a busca da Felicidade”. Os governos, diz ela, tiram seu poder “do consentimento dos governados”.</li>
        <li>A <b>Constituição dos EUA</b> (${M.DOCS[2].y}) segue Montesquieu, dividindo o poder entre três poderes. A <b>Declaração de Direitos</b> (${M.DOCS[4].y}) protege liberdades que Voltaire defendeu, como a de expressão e a de religião.</li>
        <li>Em ${M.DOCS[3].y}, a <b>Declaração dos Direitos do Homem</b>, da Revolução Francesa, declarou que todos os homens nascem livres e iguais em direitos.</li>
      </ul>
      <p>Essas promessas, no começo, não foram cumpridas para todos: pessoas escravizadas e mulheres ficaram de fora. Mas as ideias de direitos naturais e de igualdade lhes deram palavras para exigir esses direitos mais tarde.</p>`,
    cam: { target: [ST.time, 0.8, 0], az: 0, el: 30, dist: 42 }, lit: 'docs', look: {}, scene: 'time',
    fig: "Dos livros aos documentos fundadores",
  },
];

export const PLATES = {
  land: { text: "Europa, onde começaram a Revolução Científica e o Iluminismo.", facts: () => [] },
  places: { text: "Cidades onde foram escritos alguns dos grandes livros da época.", facts: () => M.PLACES.map(p => [`${p.name}, ${p.y}`, p.who]) },
  orbits: { text: "Órbitas em torno do centro. Tamanhos, distâncias e velocidades não estão em escala.", facts: () => [["Kepler", `${M.KEPLER}: elipses, não círculos`]] },
  center: { text: "O que fica no centro: a Terra na visão antiga, o Sol na de Copérnico.", facts: s => [['now', M.helio(s.c) > 0.5 ? "o Sol no centro" : "a Terra no centro"], ["Copérnico", `${M.COPERNICUS}`]] },
  earth: { text: "A Terra: um planeta que gira a cada dia e dá uma volta em torno do Sol a cada ano.", facts: () => [] },
  planets: { text: "Os planetas mais próximos do Sol.", facts: () => M.ORBITS.map(([n]) => [n, '']) },
  globe: { text: "A Terra, puxando tudo para o seu centro.", facts: () => [] },
  mountain: { text: "A montanha imaginada por Newton, tão alta que seu topo fica acima do ar.", facts: () => [] },
  paths: { text: "Os caminhos dos tiros anteriores: cada tiro mais rápido cai mais longe em volta da Terra.", facts: () => [] },
  ball: { text: "O tiro em voo: ele cai em direção à Terra o tempo todo, mas se move para o lado tão depressa que o chão se curva para longe debaixo dele.", facts: s => [['shot', `${M.shotOf(s.c) + 1} of ${M.CANNON.shots.length}`], ['speed', `${Math.round(100 * M.CANNON.shots[M.shotOf(s.c)])}% da velocidade orbital`]] },
  cycle: { text: "O método científico: um ciclo de perguntas e testes.", facts: () => M.METHOD.map((t, i) => [`${i + 1}`, t]) },
  step: { text: "A etapa em que o ciclo está.", facts: s => [['step', M.METHOD[M.cycStep(s.c)]]] },
  reason: { text: "Razão e evidência: Bacon valorizava os experimentos, Descartes o raciocínio.", facts: () => [["Bacon", `${M.BACON}`], ["Descartes", `${M.DESCARTES}`]] },
  branches: { text: "Três poderes do governo, cada um com sua função.", facts: () => M.BRANCHES.map(([n, w, who]) => [n, `${w} (${who})`]) },
  check: { text: "Um controle: um poder limitando outro.", facts: s => [['now', M.CHECKS[M.chkI(s.c)][2]]] },
  timeline: { text: "Os anos de Copérnico à Declaração de Direitos.", facts: s => [['year', `${Math.round(M.tlYear(s.c))}`]] },
  ideas: { text: "Grandes livros de ciência e de ideias.", facts: () => M.EVENTS.filter(([y]) => !M.DOCS.some(d => d.y === y)).map(([y, t]) => [`${y}`, t]) },
  docs: { text: "Documentos fundadores que transformaram ideias do Iluminismo em lei.", facts: () => M.DOCS.map(d => [`${d.y}`, `${d.name}: ${d.what}`]) },
  cursor: { text: "O ano a que a linha do tempo chegou.", facts: s => [['year', `${Math.round(M.tlYear(s.c))}`]] },
};
