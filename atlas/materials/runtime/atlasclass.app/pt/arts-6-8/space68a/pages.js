// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const f = (x, n = 1) => x.toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const glass = { text: "Uma folha de vidro entre você e o mundo. Trace nela o que você vê e você terá um desenho em perspectiva.", facts: () => [["do olho ao vidro", `${M.D} ft`], ["altura do olho", `${M.EYE} ft`]] };
const eye = { text: "Um olho, parado. O desenho em perspectiva supõe que você olha de um ponto fixo.", facts: () => [['height', `${M.EYE} ft`]] };

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Desenhando o espaço", sub: "fazer uma página plana parecer funda",
    body: `
      <p class="lede">Um desenho é plano, mas o mundo tem profundidade. Os artistas usam um punhado de truques para fazer o olho acreditar no espaço.</p>
      <p>O jeito mais antigo de ver como funciona: fique parado e olhe por uma janela para uma caixa. Trace a caixa no vidro. Cada canto cai onde a linha dele até o seu olho cruza o vidro. O vidro se chama <b>plano da imagem</b>.</p>
      <p>Na figura, a caixa desliza de ${M.NEAR} a ${M.FAR} pés atrás do vidro. Seu desenho traçado encolhe de ${f(M.BOX * M.scaleAt(-M.NEAR), 2)} para ${f(M.BOX * M.scaleAt(-M.FAR), 2)} pés de largura, embora a caixa nunca mude de tamanho.</p>
      <p>Artistas italianos dos anos 1400 descobriram essas regras, chamadas de <b>perspectiva linear</b>. Este capítulo trata primeiro das pistas mais simples, depois da perspectiva de um e de dois pontos de fuga e, por fim, do efeito do ar.</p>`,
    cam: cam('open', 46, { dy: 3.6, az: 38, el: 14 }), lit: 'drawing', look: {}, scene: 'open',
    fig: "Traçando uma caixa no plano da imagem",
  },
  {
    kicker: '3.1', title: "Sobreposição, tamanho e posição", sub: "três pistas que dispensam régua",
    body: `
      <p class="lede">Três postes, cada um com ${M.POST} pés de altura, ficam a ${M.POSTS.join(', ')} pés atrás do vidro. No vidro, eles saem bem diferentes:</p>
      ${tbl(['distance', "altura desenhada"], M.POSTS.map(d => [`${d} ft`, `${f(M.drawnHeight(d), 2)} ft`]))}
      <ul class="rules"><li><b>Tamanho:</b> o que está mais longe é desenhado menor.</li><li><b>Posição:</b> o que está mais longe (abaixo do nível dos olhos) é desenhado mais alto na página, mais perto do horizonte.</li><li><b>Sobreposição:</b> uma coisa mais próxima cobre parte de uma mais distante. É a pista mais forte de todas.</li></ul>
      <p>Use as três juntas, e até um esboço rápido de uma multidão ou de uma floresta parece fundo. A <b>escala</b> vem daí: uma pessoa desenhada ao lado de uma casinha minúscula parece uma gigante, a menos que a casa seja posta lá atrás.</p>`,
    cam: cam('cues', 46, { dy: 3.6, az: 40, el: 12 }), lit: 'drawn', look: {}, scene: 'cues',
    fig: "Três postes traçados no vidro",
  },
  {
    kicker: '3.2', title: "Perspectiva de um ponto", sub: "um ponto de fuga no horizonte",
    body: `
      <p class="lede">A <b>linha do horizonte</b> é o nível dos seus olhos, desenhada atravessando a imagem. Um <b>ponto de fuga</b> nela é onde as linhas paralelas que se afastam de você em linha reta parecem se encontrar, como os trilhos de uma estrada de ferro.</p>
      <p>Na <b>perspectiva de um ponto</b>, a frente da caixa está de frente para você, então é desenhada como um quadrado verdadeiro. Suas arestas de profundidade, chamadas de <b>ortogonais</b>, correm todas para um ponto de fuga.</p>
      <ul class="rules"><li>Abaixo do horizonte você vê o topo da caixa.</li><li>Acima do horizonte você vê a base dela.</li><li>Cruzando o horizonte você não vê nenhum dos dois.</li></ul>
      <p>Use-a para cenas vistas de frente: um corredor, uma estrada, um quarto.</p>`,
    cam: cam('one', 46, { dy: 3 }), lit: 'vp1', look: {}, scene: 'one',
    fig: "Uma caixa em perspectiva de um ponto",
  },
  {
    kicker: '3.3', title: "Perspectiva de dois pontos", sub: "um canto voltado para você, dois pontos de fuga",
    body: `
      <p class="lede">Gire a caixa de modo que um canto aponte para você, e seus dois conjuntos de arestas laterais se afastam. Agora há <b>dois pontos de fuga</b>, ambos na linha do horizonte.</p>
      <p>Comece pela aresta vertical mais próxima. Do topo e da base dela, trace linhas-guia até cada ponto de fuga. Escolha onde os dois lados terminam, trace suas arestas verticais e depois una os cantos de trás aos pontos de fuga opostos.</p>
      <p>As arestas verticais continuam verticais. Conforme a caixa sobe na figura, você vê o topo dela enquanto está abaixo do nível dos olhos e a base dela quando passa para cima.</p>
      <p>Use-a para prédios numa esquina. Mantenha os pontos de fuga bem afastados, ou as caixas parecem esticadas.</p>`,
    cam: cam('two', 54, { dy: 3 }), lit: 'vp2', look: {}, scene: 'two',
    fig: "Uma caixa em perspectiva de dois pontos",
  },
  {
    kicker: '3.4', title: "Perspectiva atmosférica", sub: "o ar deixa o que está longe pálido e azulado",
    body: `
      <p class="lede">O ar não é perfeitamente claro. Quanto mais ar entre você e uma coisa, mais ele muda o aspecto dela.</p>
      <ul class="rules"><li>O que está longe fica <b>mais claro</b> em valor e tem <b>menos contraste</b>.</li><li>O que está longe parece <b>mais azulado</b>.</li><li>O que está longe mostra <b>menos detalhes</b> e bordas mais suaves.</li></ul>
      <p>A figura desenha ${M.RIDGES} fileiras de colinas, da mais próxima à mais distante, com intensidade ${M.INK.map(x => `${Math.round(x * 100)}%`).join(', ')}. A mesma árvore empalidece conforme se afasta.</p>
      <p>Os pintores também chamam isso de <b>perspectiva aérea</b>. Olhe qualquer foto de montanhas: as cadeias distantes se desfazem em direção à cor do céu.</p>`,
    cam: cam('air', 56, { dy: 4, el: 8 }), lit: 'tree', look: {}, scene: 'air',
    fig: "Fileiras de colinas mais pálidas com a distância",
  },
];

export const PLATES = {
  glass_0: glass, eye_0: eye, glass_40: glass, eye_40: eye,
  box0: { text: `Uma caixa de ${M.BOX} pés de lado. Ela nunca muda de tamanho.`, facts: s => [["atrás do vidro", `${f(M.boxDepth(s))} ft`]] },
  rays: { text: "Linhas de cada canto da caixa até o olho.", facts: () => [['rays', "8, um por canto"]] },
  drawing: { text: "A caixa traçada: onde cada raio cruza o vidro.", facts: s => [["largura desenhada", `${f(M.BOX * M.scaleAt(-M.boxDepth(s)), 2)} ft`]] },
  posts: { text: `Dois postes, cada um com ${M.POST} pés de altura.`, facts: () => M.POSTS.slice(0, 2).map(d => [`a ${d} ft de distância`, `desenhado com ${f(M.drawnHeight(d), 2)} ft`]) },
  walkerPost: { text: "O mesmo poste, afastando-se do vidro e voltando.", facts: s => [['distance', `${f(M.walker(s))} ft`], ["altura desenhada", `${f(M.drawnHeight(M.walker(s)), 2)} ft`]] },
  rays1: { text: "Raios do topo e do pé do poste em movimento até o olho. Conforme ele se afasta, eles se aproximam um do outro.", facts: () => [['to', "o olho"]] },
  drawn: { text: "Os postes como desenhados no vidro: os mais distantes menores, mais altos e cobertos pelos mais próximos.", facts: () => M.POSTS.map(d => [`a ${d} ft de distância`, `${f(M.drawnHeight(d), 2)} ft de altura`]) },
  horizon1: { text: "A linha do horizonte: o nível dos olhos.", facts: () => [['always', "na altura dos olhos do observador"]] },
  vp1: { text: "O único ponto de fuga.", facts: () => [['on', "a linha do horizonte"]] },
  box1: { text: "Uma caixa com a frente voltada para o observador.", facts: s => { const y = M.box1(s).y; return [["você vê", y + 3.2 < 0 ? 'top' : y > 0 ? 'bottom' : "só a frente"]]; } },
  orth1: { text: "Ortogonais: linhas-guia dos cantos da frente até o ponto de fuga.", facts: () => [["encontram-se em", "o ponto de fuga"]] },
  horizon2: { text: "A linha do horizonte, com os dois pontos de fuga nela.", facts: () => [["pontos de fuga", '2']] },
  vp2: { text: "Dois pontos de fuga, um em cada ponta do horizonte.", facts: () => [["as arestas da esquerda vão para", "o ponto da esquerda"], ["as arestas da direita vão para", "o ponto da direita"]] },
  box2: { text: "Uma caixa com o canto mais próximo voltado para o observador.", facts: s => [["você vê", M.seen(M.box2y(s))]] },
  guides2: { text: "Linhas-guia da aresta mais próxima até os pontos de fuga.", facts: () => [['lines', '4']] },
  ridges: { text: "Quatro fileiras de colinas, cada uma mais distante que a anterior.", facts: () => M.INK.map((x, i) => [`ridge ${i + 1}`, `${Math.round(x * 100)}%`]) },
  tree: { text: "Uma árvore, mais pálida conforme se afasta.", facts: s => [['strength', `${Math.round(100 * M.inkAt(M.walkerAir(s)))}%`]] },
};
