// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Capítulo 9", title: "Teias alimentares e o ciclo da matéria", sub: "plantas, animais e decompositores",
    body: `
      <p class="lede">Todo ser vivo precisa de <b>matéria</b> para construir seu corpo e de <b>energia</b> para viver.</p>
      <p>As plantas fazem alimento a partir do ar, da água e da luz do Sol. Os animais obtêm matéria e energia comendo plantas ou outros animais. Quando os seres vivos morrem, os decompositores os desfazem, e a matéria volta ao solo e ao ar para ser usada de novo.</p>`,
    cam: { target: [ST.web, 3.8, 0], az: 0, el: 6, dist: 38 }, lit: 'matter3', look: {}, scene: 'web',
    fig: "Uma teia alimentar",
  },
  {
    kicker: "9.1 · 5º ano", title: "As plantas são feitas de ar e água", sub: "não do solo",
    body: `
      <p class="lede">De onde vem a madeira de uma árvore? Principalmente do <b>ar</b> e da <b>água</b>, não do solo.</p>
      <p>Há cerca de 400 anos, Jan Baptist van Helmont plantou um salgueiro de ${M.WILLOW.start} lb em um vaso com ${M.WILLOW.soil} lb de terra seca. Ele deu a ele só água da chuva. Depois de ${M.WILLOW.years} anos, a árvore pesava cerca de ${M.WILLOW.end} lb. O solo havia perdido apenas cerca de ${M.WILLOW.lostOz} onças.</p>
      ${rows(['', "no início", `após ${M.WILLOW.years} anos`], [['willow', `${M.WILLOW.start} lb`, `cerca de ${M.WILLOW.end} lb`], ['soil', `${M.WILLOW.soil} lb`, `${M.WILLOW.lostOz} oz a menos`]])}
      <p>Van Helmont achou que tudo vinha da água. Hoje sabemos que as folhas também absorvem um gás do ar, o <b>gás carbônico</b>. Com a luz do Sol, as plantas constroem seu corpo a partir de gás carbônico e água.</p>`,
    cam: { target: [ST.willow, 2.4, 0], az: -8, el: 10, dist: 28 }, lit: 'air1', look: {}, scene: 'willow',
    fig: "O salgueiro de Van Helmont",
  },
  {
    kicker: "9.2 · 5º ano", title: "Energia do Sol", sub: "a energia do alimento já foi luz do Sol",
    body: `
      <p class="lede">As plantas captam a energia da luz do Sol e a guardam no alimento que fazem. A energia do alimento de todo animal já foi energia do Sol.</p>
      <p>Uma <b>cadeia alimentar</b> mostra quem come quem: ${M.CHAIN.join(' → ')}. As setas apontam o caminho da energia, do alimento para quem come.</p>
      <p>Os animais usam a maior parte da energia que comem para se mover, crescer e se manter aquecidos. Só cerca de um décimo passa para o próximo que come (uma regra prática; quantidades inventadas):</p>
      ${rows(['', 'energy'], M.CHAIN.slice(1).map((n, i) => [n, `${M.ENERGY[i]} units`]))}`,
    cam: { target: [ST.chain - 0.4, 2.2, 0], az: -6, el: 10, dist: 36 }, lit: 'energy2', look: {}, scene: 'chain',
    fig: "Uma cadeia alimentar",
  },
  {
    kicker: "9.3 · 5º ano", title: "Teias alimentares", sub: "muitas cadeias ligadas",
    body: `
      <p class="lede">A maioria dos animais come mais de um tipo de alimento. Ligar muitas cadeias alimentares forma uma <b>teia alimentar</b>.</p>
      <ul class="rules">
        <li>Os <b>produtores</b> fazem seu próprio alimento: aqui, ${Object.keys(M.NODES).filter(n => M.NODES[n] === 'producer').join(' and ')}.</li>
        <li>Os <b>consumidores</b> comem outros seres vivos: os coelhos comem plantas, e as raposas e as corujas comem outros animais.</li>
      </ul>
      <p>Nesta teia, o camundongo é comido pelo(a) ${M.eatenBy('mouse').join(', the ')}. Se os camundongos desaparecessem, esses animais teriam menos alimento.</p>
      <p>O ponto vermelho segue um caminho: ${M.PATH3.join(' → ')}.</p>`,
    cam: { target: [ST.web, 3.8, 0], az: 8, el: 4, dist: 38 }, lit: 'links3', look: {}, scene: 'web',
    fig: "Quem come quem",
  },
  {
    kicker: "9.4 · 5º ano", title: "Decompositores e o ciclo da matéria", sub: "nada se desperdiça",
    body: `
      <p class="lede">Os <b>decompositores</b>, como minhocas, cogumelos e bactérias, se alimentam de plantas mortas, animais mortos e fezes.</p>
      <p>Eles os desfazem em pedacinhos. Os minerais voltam ao solo, e os gases voltam ao ar. As plantas os absorvem de novo.</p>
      <p>Assim, a matéria dá voltas em um ciclo: ${M.CYCLE.join(' → ')} → planta de novo.</p>
      <p>Sem os decompositores, as folhas mortas se acumulariam, e o solo ficaria sem o que as plantas precisam.</p>`,
    cam: { target: [ST.cycle, 0.8, 0], az: 0, el: 40, dist: 30 }, lit: 'decomp4', look: {}, scene: 'cycle',
    fig: "O ciclo da matéria",
  },
];

const critter = n => ({ text: M.NODES[n] === 'producer' ? `${cap(n)}: um produtor. Faz seu próprio alimento com ar, água e luz do Sol.` : `${cap(n)}: um consumidor.`,
  facts: () => [['eats', M.foodOf(n).join(', ') || "nada: ela faz alimento"], ["comido por", M.eatenBy(n).join(', ') || "nenhum aqui"]] });
export const PLATES = {
  pot1: { text: "O vaso de terra seca, pesado antes e depois.", facts: () => [["solo no início", `${M.WILLOW.soil} lb`], ['lost', `cerca de ${M.WILLOW.lostOz} oz`]] },
  tree1: { text: "O salgueiro. Cresceu de uma mudinha até virar uma árvore jovem.", facts: s => [['year', String(M.year(s.c))], ["plantado com", `${M.WILLOW.start} lb`], [`após ${M.WILLOW.years} anos`, `cerca de ${M.WILLOW.end} lb`]] },
  air1: { text: "Gás carbônico do ar, absorvido pelas folhas. A maior parte da nova matéria da árvore veio dele.", facts: () => [["a árvore ganhou", `cerca de ${M.GAIN} lb`]] },
  water1: { text: "A chuva penetra no solo, e as raízes a puxam para dentro da árvore.", facts: () => [] },
  bars1: { text: "As pesagens: a árvore ganhou muito, e o solo quase não mudou.", facts: () => [['tree', `${M.WILLOW.start} lb → ${M.WILLOW.end} lb`], ['soil', `${M.WILLOW.soil} lb → ${M.WILLOW.lostOz} oz a menos`]] },
  ground2: { text: "Um campo.", facts: () => [] },
  sun2: { text: "O Sol: a fonte da energia de toda cadeia alimentar.", facts: () => [] },
  grass2: { text: "A grama capta a luz do Sol e guarda a energia no alimento que faz.", facts: () => [['energy', `${M.ENERGY[0]} unidades (inventadas)`]] },
  rabbit2: { text: "Um coelho come a grama e recebe parte de sua energia.", facts: () => [['energy', `${M.ENERGY[1]} units`]] },
  fox2: { text: "Uma raposa come o coelho e recebe parte de sua energia.", facts: () => [['energy', `${M.ENERGY[2]} units`]] },
  arrows2: { text: "Cada seta aponta do alimento para quem come: o caminho da energia.", facts: () => [] },
  energy2: { text: "Energia do Sol, passada ao longo da cadeia. Passa menos a cada passo.", facts: () => [["passa adiante a cada passo", `cerca de 1/${M.TENTH}`]] },
  board3: { text: "Uma teia alimentar: muitas cadeias alimentares ligadas.", facts: () => [] },
  ...Object.fromEntries(Object.keys(M.NODES).map(n => [`${n}3`, critter(n)])),
  links3: { text: "Cada seta vai do alimento para quem come.", facts: () => [['links', String(M.EATS.length)]] },
  matter3: { text: "Alimento passando pela teia, levando matéria e energia.", facts: () => [['path', M.PATH3.join(' → ')]] },
  ground4: { text: "O chão da floresta, onde as folhas mortas caem e apodrecem.", facts: () => [] },
  plant4: { text: "Uma planta constrói seu corpo com ar, água e minerais do solo.", facts: () => [] },
  animal4: { text: "Um animal come plantas, e a matéria delas vira o corpo dele.", facts: () => [] },
  waste4: { text: "Folhas caídas, fezes e corpos mortos: alimento para os decompositores.", facts: () => [] },
  decomp4: { text: "Os decompositores (minhocas, cogumelos, bactérias) desfazem os restos e os devolvem ao solo e ao ar.", facts: () => [] },
  soil4: { text: "O solo, que guarda os minerais devolvidos pelos decompositores.", facts: () => [] },
  loop4: { text: "O ciclo que a matéria percorre.", facts: s => [["agora em", M.stage4(s.c)]] },
  matter4: { text: "A matéria dando voltas: a mesma matéria é usada de novo e de novo.", facts: s => [["agora em", M.stage4(s.c)]] },
};
