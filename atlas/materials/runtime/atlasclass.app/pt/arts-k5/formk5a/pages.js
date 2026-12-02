// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every list comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Forma, espaço e textura", sub: "formas que ocupam espaço, e como as coisas parecem ao toque",
    body: `
      <p class="lede">Uma figura é plana. Uma <b>forma</b> ocupa espaço.</p>
      <p>Olhe o círculo. Ele fica grosso e redondo e vira uma <b>esfera</b>, como uma bola. O quadrado cresce e vira um <b>cubo</b>, como um bloco.</p>
      <p>Neste capítulo: formas, escultura, o espaço ao redor das coisas, como mostrar perto e longe em papel plano, e a textura, o jeito como uma superfície parece ao toque.</p>`,
    cam: cam('open', 30, { el: 8 }), lit: 'sphere0', look: {}, scene: 'open',
    fig: "Da figura à forma",
  },
  {
    kicker: "3.1 · Educação Infantil ao 2º ano", title: "Figura e forma", sub: "plana, ou ocupando espaço",
    body: `
      <p class="lede">Uma <b>figura</b> tem ${M.SHAPE_DIMS} dimensões: altura e largura. Uma <b>forma</b> tem ${M.FORM_DIMS}: altura, largura e <b>profundidade</b>.</p>
      <p>Você pode desenhar uma figura no papel. Você pode segurar uma forma na mão e girá-la.</p>
      <p>Cada figura plana de cima corresponde a uma forma abaixo dela: ${list(M.PAIRS.map(([s, f]) => `${s} and ${f}`))}.</p>
      <p>Olhe um cone de lado e você vê um triângulo. Olhe uma lata de lado e você vê um retângulo.</p>`,
    cam: cam('pairs', 34, { dy: 0.2 }), lit: 'cube', look: {}, scene: 'pairs',
    fig: "Figuras e suas formas",
  },
  {
    kicker: "3.2 · 1º ao 3º ano", title: "Escultura", sub: "arte feita de formas",
    body: `
      <p class="lede">Uma <b>escultura</b> é arte feita de formas. Ela pode ser entalhada, montada ou modelada em argila.</p>
      <p>Uma escultura <b>de vulto</b> fica solta no espaço. Você pode andar todo em volta dela, e ela parece diferente de cada lado. Esta empilha ${list(M.ROUND)}.</p>
      <p>Um <b>relevo</b> sai de um fundo plano, como a figura em uma moeda. Você o vê principalmente de frente.</p>`,
    cam: cam('sculpt', 32, { dy: -0.3 }), lit: 'round', look: {}, scene: 'sculpt',
    fig: "Em vulto e em relevo",
  },
  {
    kicker: "3.3 · 2º ao 4º ano", title: "Espaço positivo e negativo", sub: "a figura e o espaço ao redor dela",
    body: `
      <p class="lede">O <b>espaço positivo</b> é a própria figura ou objeto. O <b>espaço negativo</b> é o espaço ao redor dele e entre as suas partes.</p>
      <p>Aqui uma estrela é recortada de um cartão. A estrela é o espaço positivo. O furo que ela deixa, com o cartão ao redor, é o espaço negativo.</p>
      <p>Os artistas olham para os dois. Às vezes o espaço entre as coisas forma uma figura própria, como o vão entre uma xícara e a sua alça.</p>`,
    cam: cam('space', 30, { dx: 0.4 }), lit: 'positive', look: {}, scene: 'space',
    fig: "Uma estrela e o furo que ela deixa",
  },
  {
    kicker: "3.4 · 3º ao 5º ano", title: "Mostrando o espaço em papel plano", sub: "sobreposição, tamanho e posição",
    body: `
      <p class="lede">O papel é plano, mas um desenho pode parecer ter profundidade. Os artistas usam ${M.CUES.length} truques.</p>
      <ul class="rules">
        <li><b>Sobreposição:</b> o que está na frente esconde parte do que está atrás.</li>
        <li><b>Tamanho:</b> o que está longe é desenhado menor.</li>
        <li><b>Posição:</b> o que está longe é desenhado mais alto na página, mais perto da linha do horizonte.</li>
      </ul>
      <p>Veja a árvore vermelha ir para trás. Ela fica menor e mais alta, e a árvore de longe se sobrepõe a ela.</p>`,
    cam: cam('depth', 32), lit: 'moving', look: {}, scene: 'depth',
    fig: "Uma árvore indo para trás",
  },
  {
    kicker: "3.5 · Educação Infantil ao 5º ano", title: "Textura", sub: "como uma superfície é ao toque, ou parece ser",
    body: `
      <p class="lede">A <b>textura</b> é como uma superfície é ao toque: com saliências, lisa, áspera, macia.</p>
      <p>A <b>textura real</b> existe de verdade. Você a sente com os dedos, como a casca de uma árvore, uma esponja ou as saliências de uma escultura.</p>
      <p>A <b>textura sugerida</b> é desenhada ou pintada. Ela só parece áspera ou peluda. Passe a mão, e o papel é liso.</p>
      <p>Aqui, duas placas têm textura real. A terceira tem linhas desenhadas: textura sugerida.</p>`,
    cam: cam('texture', 33, { dy: -0.2, el: 14 }), lit: 'touch', look: {}, scene: 'texture',
    fig: "Textura real e textura sugerida",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sphere0: { text: "Um círculo com profundidade: uma esfera.", facts: s => [['depth', M.depth(s.c) < 0.5 ? 'little' : 'full'], ['dimensions', M.depth(s.c) < 0.5 ? `${M.SHAPE_DIMS}` : `${M.FORM_DIMS}`]] },
  cube0: { text: "Um quadrado com profundidade: um cubo.", facts: () => [['faces', '6']] },
  ...Object.fromEntries(M.PAIRS.flatMap(([s, f]) => [
    [s, { text: `${s}: figura plana.`, facts: () => [['dimensions', `${M.SHAPE_DIMS}`], ['form', f]] }],
    [f, { text: `${f}: forma que ocupa espaço.`, facts: () => [['dimensions', `${M.FORM_DIMS}`], ['shape', s]] }]])),
  round: { text: "De vulto: dá para andar ao redor.", facts: () => [['forms', M.ROUND.join(', ')]] },
  relief: { text: "Formas que saem de um painel plano.", facts: () => [["visto de", "frente"]] },
  positive: { text: "A própria estrela.", facts: () => [['space', 'positive']] },
  negative: { text: "O furo e o cartão ao redor dele.", facts: () => [['space', 'negative']] },
  picture: { text: "Uma folha plana que mostra perto e longe.", facts: () => [['tricks', M.CUES.join(', ')]] },
  trees: { text: "Perto é grande e baixo; longe é pequeno e alto.", facts: () => [["tamanho de longe", `${Math.round(M.FAR_SCALE * 100)}% do tamanho de perto`]] },
  moving: { text: "A mesma árvore, indo para trás.", facts: s => [['now', M.away(s.c) > 0.5 ? 'far' : 'near']] },
  bumpy: { text: "Saliências que você pode sentir.", facts: () => [['texture', 'actual'], ["saliências ao longo", `${M.BUMPS}`]] },
  ridged: { text: "Cristas que você pode sentir.", facts: () => [['texture', 'actual']] },
  drawn: { text: "Linhas que só parecem ásperas.", facts: () => [['texture', 'implied']] },
  touch: { text: "A ponta de um dedo passando sobre as saliências.", facts: () => [['feels', 'bumpy']] },
};
