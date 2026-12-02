// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const dl = xs => `<ul class="rules">${xs.map(([k, v]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}:</b> ${v}.</li>`).join('')}</ul>`;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Elementos e princípios do design", sub: "as partes de uma obra de arte e como elas são organizadas",
    body: `
      <p class="lede">Toda obra de arte, de uma pintura rupestre a um pôster de videogame, é feita das mesmas poucas partes. Os artistas as chamam de <b>elementos da arte</b>.</p>
      ${dl(M.ELEMENTS)}
      <p>Os <b>princípios do design</b> são os modos como o artista organiza esses elementos: o que fazer se destacar, o que repetir, onde pôr o peso. Este capítulo trata de cinco deles, um de cada vez: ênfase, unidade e variedade, contraste, equilíbrio e proporção.</p>
      <p>Saber as palavras serve a duas coisas. Quando você faz arte, pode planejar de propósito. Quando olha uma obra, pode explicar o que vê e por que funciona.</p>`,
    cam: cam('open', 44, { dy: 1.6, el: 10 }), lit: 'e_color', look: {}, scene: 'open',
    fig: "Os sete elementos",
  },
  {
    kicker: '1.1', title: "Ênfase", sub: "o ponto focal: o que o olho vê primeiro",
    body: `
      <p class="lede">A <b>ênfase</b> faz uma parte da obra se destacar. Essa parte é o <b>ponto focal</b>.</p>
      <p>O olho vai primeiro para o que é <b>diferente</b>. Na figura, ${M.CELLS - 1} discos são iguais e um não é. Ele é feito diferente de três modos, um de cada vez:</p>
      ${dl(M.WAYS.map(([k, v]) => [`by ${k}`, v]))}
      <p>Os pintores fazem a mesma coisa com luz, cor e posição. O ponto focal costuma ficar um pouco fora do centro, a cerca de um terço, onde parece menos rígido do que no centro exato.</p>
      <p>Um ponto focal é claro. Cinco coisas gritando por atenção ao mesmo tempo significam que nenhuma vence.</p>`,
    cam: cam('emph', 46, { dy: 3.2 }), lit: 'focal', look: {}, scene: 'emph',
    fig: "Um disco transformado em ponto focal",
  },
  {
    kicker: '1.2', title: "Unidade e variedade", sub: "pertencer ao conjunto e continuar interessante",
    body: `
      <p class="lede">A <b>unidade</b> é a sensação de que todas as partes de uma obra pertencem umas às outras. A <b>variedade</b> é o uso de diferenças para manter o interesse.</p>
      <p>A figura repete um motivo, um quadrado, ${M.MOTIFS} vezes. Todos iguais, ele é unificado, mas sem graça. Depois os quadrados mudam de tamanho, giram e um muda de cor. Ainda parecem uma família só, porque têm o mesmo formato.</p>
      <p>Jeitos de criar unidade: repetir uma forma, uma cor ou uma linha; manter uma paleta limitada; alinhar as coisas. Jeitos de somar variedade: mudar tamanho, direção, cor ou textura.</p>
      <p>Unidade demais é chato; variedade demais é bagunça. A maioria das boas obras fica no meio-termo.</p>`,
    cam: cam('unity', 50, { dy: 2.6 }), lit: 'variant', look: {}, scene: 'unity',
    fig: "Um motivo, igual e depois variado",
  },
  {
    kicker: '1.3', title: "Contraste", sub: "diferenças fortes, lado a lado",
    body: `
      <p class="lede">O <b>contraste</b> é uma diferença forte entre duas coisas postas lado a lado: claro e escuro, grande e pequeno, áspero e liso, quente e frio.</p>
      <p>O contraste de valor é o mais forte. Uma <b>escala de valor</b> vai do branco ao preto em degraus; esta tem ${M.STEPS}. O quadrado preto da figura continua preto enquanto o fundo atrás dele passa do branco ao preto.</p>
      <p>Sobre um fundo branco, o quadrado fica a ${M.contrastOf(0, M.FIG_STEP)} degraus e salta aos olhos. Sobre um fundo preto, fica a ${M.contrastOf(M.FIG_STEP, M.FIG_STEP)} degraus e desaparece.</p>
      <p>É por isso que os artistas verificam o valor primeiro: aperte os olhos diante de uma imagem, e as partes com mais contraste são onde o olho pousa.</p>`,
    cam: cam('contrast', 44, { dy: 3.2 }), lit: 'figure', look: {}, scene: 'contrast',
    fig: "Um quadrado preto sobre um fundo que muda",
  },
  {
    kicker: '1.4', title: "Balança", sub: "simétrico e assimétrico",
    body: `
      <p class="lede">O <b>equilíbrio</b> é o modo como o peso visual se distribui numa obra, de modo que nenhum lado pareça prestes a tombar.</p>
      <p>O equilíbrio <b>simétrico</b> espelha um lado no outro, como uma borboleta: duas formas de mesmo peso, à mesma distância do meio. Parece calmo e formal.</p>
      <p>O equilíbrio <b>assimétrico</b> usa coisas diferentes que ainda parecem equilibradas, como numa gangorra. Uma forma pequena e escura tem mais peso visual do que seu tamanho sugere, então pode equilibrar uma forma grande e clara se ficar mais longe do centro. Na figura, ${M.ASYM.big.w} × ${M.ASYM.big.d} de um lado e ${M.ASYM.small.w} × ${M.ASYM.small.d} do outro dão ambos ${M.torque(M.ASYM.big)}.</p>
      <p>Valores escuros, cores vivas, detalhes e isolamento acrescentam peso visual. O equilíbrio assimétrico costuma parecer mais animado.</p>`,
    cam: cam('balance', 46, { dy: 3 }), lit: 'right', look: {}, scene: 'balance',
    fig: "Uma gangorra de peso visual",
  },
  {
    kicker: '1.5', title: "Proporção e escala", sub: "parte contra parte, e tamanho contra o mundo",
    body: `
      <p class="lede">A <b>proporção</b> é o tamanho de uma parte comparado com o de outra, ou com o do todo. A <b>escala</b> é o tamanho de uma coisa comparado com o que esperamos, ou com o corpo humano.</p>
      <p>Os artistas medem o corpo com a própria cabeça. Uma figura adulta tem cerca de <b>${M.HEADS} cabeças</b> de altura (as pessoas reais variam de cerca de 7 a 8). Os olhos ficam mais ou menos na <b>metade</b> da cabeça, mais embaixo do que a maioria dos iniciantes desenha.</p>
      <p>Quebrar a proporção de propósito também é uma ferramenta. Um desenho animado dá ao personagem uma cabeça enorme para parecer jovem ou engraçado. Uma escultura gigante de um objeto do dia a dia, como uma colher do tamanho de uma ponte, nos surpreende por causa da escala.</p>`,
    cam: cam('prop', 34, { dy: 3.8 }), lit: 'heads', look: {}, scene: 'prop',
    fig: "Uma figura de 7½ cabeças de altura",
  },
];

export const PLATES = {
  ...Object.fromEntries(M.ELEMENTS.map(([k, v]) => [`e_${k}`, { text: `${k[0].toUpperCase() + k.slice(1)}: ${v}.`, facts: () => [['kind', "elemento da arte"]] }])),
  grid: { text: `${M.CELLS - 1} discos, todos iguais. Ser igual é o que deixa um disco diferente se destacar.`, facts: () => [['discs', `${M.CELLS - 1}`], ['size', "o mesmo"], ['value', 'dark']] },
  focal: { text: "O ponto focal: o disco que é diferente.", facts: s => [["feito diferente por", M.WAYS[M.emphAt(s).k][0]], ['place', "fora do centro"]] },
  motif: { text: `Um quadrado repetido ${M.MOTIFS} vezes. A repetição é o jeito mais simples de criar unidade.`, facts: () => [['shape', 'square'], ['repeats', `${M.MOTIFS}`]] },
  variant: { text: "Uma peça muda de cor mantendo a forma: variedade dentro de uma família unificada.", facts: () => [['changes', 'color'], ['keeps', 'shape']] },
  scale7: { text: `Uma escala de valor de ${M.STEPS} degraus, do branco ao preto.`, facts: () => [['steps', `${M.STEPS}`], ['ends', "branco e preto"]] },
  ground: { text: "O fundo passa do branco ao preto e volta.", facts: s => [["degrau do fundo", `${M.groundAt(s)} of ${M.STEPS - 1}`]] },
  figure: { text: "Um quadrado preto. O quanto ele se destaca depende do fundo atrás dele.", facts: s => [["seu degrau", `${M.FIG_STEP}`], ["degraus de distância", `${M.contrastOf(M.groundAt(s), M.FIG_STEP)}`]] },
  beam: { text: "O meio da imagem, desenhado como o pivô de uma gangorra.", facts: () => [["equilibrada quando", "peso × distância se igualam"]] },
  left: { text: "O lado esquerdo: na composição assimétrica, uma forma grande e clara perto do meio.", facts: () => [["peso × distância", `${M.ASYM.big.w} × ${M.ASYM.big.d} = ${M.torque(M.ASYM.big)}`]] },
  right: { text: "O lado direito: uma forma pequena e escura longe do meio.", facts: () => [["peso × distância", `${M.ASYM.small.w} × ${M.ASYM.small.d} = ${M.torque(M.ASYM.small)}`]] },
  figure7: { text: `Uma figura adulta em pé, com cerca de ${M.HEADS} cabeças de altura.`, facts: () => [['height', `${M.HEADS} heads`], ['eyes', "na metade da cabeça"]] },
  heads: { text: "A cabeça usada como régua: empilhe cabeças ao lado da figura para conferir suas proporções.", facts: s => [['counted', `${M.headsAt(s)} heads`]] },
};
