// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every list comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const shapes = unit => [...unit].map(k => M.SHAPE_OF[k]).join(', ');

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Padrão, equilíbrio e como olhar uma obra de arte", sub: "como os artistas organizam um desenho, e como falamos sobre ele",
    body: `
      <p class="lede">Os artistas escolhem o lugar de cada coisa. Repetem algumas, equilibram outras e fazem uma se destacar.</p>
      <p>Aqui um <b>padrão</b> cresce: círculo, quadrado, círculo, quadrado. A peça mais nova é vermelha.</p>
      <p>Este capítulo trata de padrão, equilíbrio e ênfase, e depois de como olhar para uma obra de arte e falar sobre ela.</p>`,
    cam: cam('open', 38, { el: 8 }), lit: 'row0', look: {}, scene: 'open',
    fig: "Um padrão, peça por peça",
  },
  {
    kicker: "4.1 · Educação Infantil ao 2º ano", title: "Padrão", sub: "algo que se repete",
    body: `
      <p class="lede">Um <b>padrão</b> é algo que se repete: uma figura, uma cor ou uma linha, de novo e de novo.</p>
      <p>A parte que se repete é a <b>unidade</b>. O colchete azul a mostra.</p>
      <ul class="rules">
        <li><b>AB:</b> ${shapes('AB')}, e de novo.</li>
        <li><b>ABB:</b> ${shapes('ABB')}, e de novo.</li>
        <li><b>ABC:</b> ${shapes('ABC')}, e de novo.</li>
      </ul>
      <p>Para achar o que vem depois, ache a unidade. Quando ela termina, começa de novo. Então cada fileira continua com ${M.SHAPE_OF.A}.</p>`,
    cam: cam('pattern', 31, { dx: -1.1 }), lit: 'next', look: {}, scene: 'pattern',
    fig: "Três padrões e o que vem depois",
  },
  {
    kicker: "4.2 · 1º ao 3º ano", title: "Simetria", sub: "duas metades que combinam",
    body: `
      <p class="lede">Uma coisa tem <b>simetria</b> quando uma metade é o espelho da outra.</p>
      <p>Dobre-a no <b>eixo de simetria</b> e as duas metades se encaixam exatamente. Uma borboleta, um rosto e uma folha são quase simétricos.</p>
      <p>Veja a asa vermelha se abrir. Ela tem a mesma forma e as mesmas manchas da asa azul, só que virada.</p>
      <p>Um desenho com metades iguais tem <b>equilíbrio simétrico</b>. Ele passa uma sensação de calma e firmeza.</p>`,
    cam: cam('sym', 26), lit: 'mirror', look: {}, scene: 'sym',
    fig: "Uma asa se abre para combinar",
  },
  {
    kicker: "4.3 · 3º ao 5º ano", title: "Equilíbrio assimétrico e radial", sub: "equilíbrio sem metades iguais",
    body: `
      <p class="lede">Um desenho pode parecer equilibrado mesmo quando as suas duas metades são diferentes.</p>
      <p>O <b>equilíbrio assimétrico</b> funciona como uma gangorra. Uma coisa grande perto do meio pode equilibrar uma coisa pequena bem longe. Aqui o bloco grande pesa ${M.BIG.w} e fica a ${M.BIG.d} passo do meio. O bloco pequeno pesa ${M.SMALL.w}. Ele se equilibra quando desliza ${M.BALANCE_D} passos para fora.</p>
      <p>O <b>equilíbrio radial</b> se espalha a partir de um centro, como os raios de uma roda ou as pétalas de uma flor. Aqui, ${M.PETALS} pétalas iguais giram em torno de um centro.</p>`,
    cam: cam('balance', 38, { dx: 0.2, dy: -0.6 }), lit: 'small', look: {}, scene: 'balance',
    fig: "Uma gangorra e uma flor",
  },
  {
    kicker: "4.4 · 3º ao 5º ano", title: "Ênfase", sub: "o lugar para onde o seu olho vai primeiro",
    body: `
      <p class="lede">A <b>ênfase</b> faz uma parte de uma obra de arte se destacar. Essa parte é o <b>ponto focal</b>.</p>
      <p>Aqui ${M.GRID[0] * M.GRID[1]} discos são iguais. Então um muda de cor e cresce. O seu olho vai direto a ele.</p>
      <p>Os artistas criam um ponto focal fazendo uma coisa ser <b>diferente</b>: uma cor mais viva, um tamanho maior, uma forma diferente, ou um lugar para onde as linhas levam.</p>`,
    cam: cam('emph', 28), lit: 'focal', look: {}, scene: 'emph',
    fig: "Um que é diferente",
  },
  {
    kicker: "4.5 · Educação Infantil ao 5º ano", title: "Olhando para a arte", sub: "descrever, analisar, interpretar, julgar",
    body: `
      <p class="lede">Falar sobre arte exige ${M.STEPS.length} passos, um de cada vez.</p>
      <ol>
        ${M.STEPS.map(([k, q]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}:</b> ${q}</li>`).join('\n        ')}
      </ol>
      <p><b>Descreva</b> só o que qualquer pessoa pode ver: um círculo vermelho, duas colinas azuis, uma casa pequena. <b>Analise</b> como as partes estão organizadas: o sol está no alto, à direita, e as colinas se sobrepõem. <b>Interprete</b> o que pode significar ou que sensação passa: uma manhã tranquila no campo.</p>
      <p>Por último, <b>julgue</b> e dê razões tiradas da própria obra: “Ela passa calma porque as figuras são simples e as linhas são quase todas horizontais.”</p>`,
    cam: cam('look', 32, { dy: -0.3 }), lit: 'steps', look: {}, scene: 'look',
    fig: "Quatro passos para olhar",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  row0: { text: "Um padrão: a mesma unidade, de novo e de novo.", facts: s => [['pieces', `${M.openShown(s.c)}`], ['unit', "círculo, quadrado"]] },
  units: { text: "A unidade que se repete em cada fileira.", facts: () => M.PATTERNS.map(u => [u, `${u.length} pieces`]) },
  next: { text: "Quando a unidade termina, ela começa de novo.", facts: () => M.PATTERNS.map(u => [u, M.SHAPE_OF[M.nextOf(u)]]) },
  ...Object.fromEntries(M.PATTERNS.map(u => [u.toLowerCase(), { text: `Um padrão ${u}, mostrado ${M.REPEATS} vezes.`, facts: () => [['unit', shapes(u)]] }])),
  left: { text: "Uma metade de uma figura simétrica.", facts: () => [['spots', '2']] },
  mirror: { text: "A mesma metade, virada sobre o eixo.", facts: () => [['spots', '2'], ['matches', 'yes']] },
  line: { text: "O eixo de simetria: dobre aqui.", facts: () => [['halves', '2']] },
  seesaw: { text: "Nivelada quando os dois lados se equilibram.", facts: s => [['tilt', Math.abs(M.tilt(s.c)) < 0.01 ? 'level' : "inclinada para a esquerda"]] },
  big: { text: "Pesado, perto do meio.", facts: () => [['weight', `${M.BIG.w}`], ["passos fora", `${M.BIG.d}`]] },
  small: { text: "Leve, mais longe.", facts: s => [['weight', `${M.SMALL.w}`], ["passos fora", M.smallD(s.c).toFixed(1)]] },
  radial: { text: "Partes organizadas em volta de um centro.", facts: () => [['petals', `${M.PETALS}`]] },
  crowd: { text: "Muitos iguais: nenhum se destaca.", facts: () => [['discs', `${M.GRID[0] * M.GRID[1] - 1}`]] },
  focal: { text: "Diferente na cor e no tamanho: o ponto focal.", facts: () => [["difere por", "cor, tamanho"]] },
  artwork: { text: "Uma paisagem para observar.", facts: () => [['parts', "colinas, casa, sol"]] },
  steps: { text: "Descrever, analisar, interpretar, julgar.", facts: s => [['now', M.STEPS[Math.max(M.stepNow(s.c), 0)][0]]] },
};
