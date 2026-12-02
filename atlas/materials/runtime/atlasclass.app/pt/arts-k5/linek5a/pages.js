// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every list comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Linha e forma", sub: "as primeiras marcas que um artista faz",
    body: `
      <p class="lede">Uma <b>linha</b> é o caminho que um ponto em movimento deixa para trás.</p>
      <p>Ponha o lápis no papel e mova-o. A ponta do lápis sai para passear. O lugar por onde ela passou é uma linha.</p>
      <p>Os artistas usam linhas para desenhar bordas, para formar figuras e para mostrar sentimentos. Todo desenho começa aqui.</p>`,
    cam: cam('open', 32, { el: 8 }), lit: 'dot', look: {}, scene: 'open',
    fig: "Um ponto sai para passear",
  },
  {
    kicker: "1.1 · Educação Infantil ao 2º ano", title: "Tipos de linhas", sub: "reta, curva, em zigue-zague, ondulada, em espiral, interrompida",
    body: `
      <p class="lede">As linhas podem ser de muitos tipos. Aqui estão ${M.KINDS.length}.</p>
      <ul class="rules">
        <li>Uma linha <b>reta</b> nunca se dobra.</li>
        <li>Uma linha <b>curva</b> se dobra suavemente.</li>
        <li>Uma linha em <b>zigue-zague</b> tem cantos pontiagudos.</li>
        <li>Uma linha <b>ondulada</b> sobe e desce, de novo e de novo.</li>
        <li>Uma <b>espiral</b> se enrola em volta de um centro.</li>
        <li>Uma linha <b>interrompida</b> para e recomeça.</li>
      </ul>
      <p>As linhas também podem ser grossas ou finas, longas ou curtas. Experimente desenhar cada tipo.</p>`,
    cam: cam('kinds', 36, { dx: 0.4 }), lit: 'zigzag', look: {}, scene: 'kinds',
    fig: "Seis tipos de linhas",
  },
  {
    kicker: "1.2 · 1º ao 3º ano", title: "Linhas com sentimento", sub: "o jeito como uma linha segue muda o que ela faz sentir",
    body: `
      <p class="lede">A direção de uma linha pode dar um sentimento a um desenho.</p>
      <p>As linhas <b>horizontais</b> ficam deitadas, como o chão ou um lago calmo. Dão a sensação de calma e repouso.</p>
      <p>As linhas <b>verticais</b> ficam em pé, como as árvores e os prédios altos. Dão a sensação de altura e força.</p>
      <p>As linhas <b>diagonais</b> são inclinadas. Parecem prestes a tombar ou a correr, por isso dão a sensação de movimento e agitação.</p>`,
    cam: cam('feel', 36, { dy: -0.6 }), lit: 'diagonal', look: {}, scene: 'feel',
    fig: "Horizontal, vertical, diagonal",
  },
  {
    kicker: "1.3 · Educação Infantil ao 2º ano", title: "Linhas formam figuras", sub: "uma linha que se fecha forma uma figura",
    body: `
      <p class="lede">Quando uma linha volta ao ponto de onde saiu, ela forma uma <b>figura</b>.</p>
      <p>Uma figura é plana. Tem altura e largura. Tem um dentro e um fora.</p>
      <p>Aqui uma linha se fecha ${M.SHAPES.length} vezes: ${list(M.SHAPES.map(s => s[0]))}.</p>
      <p>O círculo não tem lados retos. O triângulo tem ${M.SHAPES[2][1]}. O quadrado e o retângulo têm ${M.SHAPES[1][1]} cada um.</p>`,
    cam: cam('geo', 36), lit: 'triangle', look: {}, scene: 'geo',
    fig: "Quatro linhas que se fecham",
  },
  {
    kicker: "1.4 · 2º ao 4º ano", title: "Figuras geométricas e orgânicas", sub: "figuras medidas e figuras livres",
    body: `
      <p class="lede">As figuras vêm em duas grandes famílias.</p>
      <p>As figuras <b>geométricas</b> são exatas e regulares, como ${list(M.GEOMETRIC)}. Você poderia fazê-las com uma régua ou um compasso.</p>
      <p>As figuras <b>orgânicas</b> são livres e irregulares, como ${list(M.ORGANIC)}. São as figuras que encontramos na natureza.</p>
      <p>Muitas obras de arte usam as duas. Um desenho de cidade pode estar cheio de figuras geométricas; um desenho de jardim, de figuras orgânicas.</p>`,
    cam: cam('organic', 34, { dx: 0.4 }), lit: 'traced', look: {}, scene: 'organic',
    fig: "Duas famílias de figuras",
  },
  {
    kicker: "1.5 · 3º ao 5º ano", title: "Linhas de contorno", sub: "desenhar a borda de uma coisa",
    body: `
      <p class="lede">Uma <b>linha de contorno</b> segue a borda de uma coisa.</p>
      <p>Para desenhar um contorno, olhe para a borda do objeto. Mova o olhar devagar ao longo dela. Deixe o lápis se mover do mesmo jeito, na mesma velocidade.</p>
      <p>Olhe mais para o objeto do que para o papel. A linha pode tremer. Tudo bem: um desenho de contorno mostra o quanto você olhou com cuidado.</p>
      <p>Linhas por dentro, como a dobra de uma manga, também podem ser contornos.</p>`,
    cam: cam('contour', 30, { dx: 0.3 }), lit: 'drawing', look: {}, scene: 'contour',
    fig: "Seguindo a borda de um vaso",
  },
];

// breakdowns, one per assembly in world.js
const kind = k => ({ text: `Uma linha ${k}.`, facts: () => [['kind', k], ["um dos", `${M.KINDS.length} kinds`]] });
export const PLATES = {
  page0: { text: "Papel: o espaço onde um desenho acontece.", facts: () => [['shape', 'rectangle']] },
  walk: { text: "O caminho que o ponto percorreu até agora.", facts: s => [['drawn', `${Math.round(M.walk(s.c) * 100)}%`]] },
  dot: { text: "Um ponto que se move. Por onde ele passou é a linha.", facts: () => [['makes', "uma linha"]] },
  page1: { text: "Seis linhas, uma embaixo da outra.", facts: () => [['lines', `${M.KINDS.length}`]] },
  ...Object.fromEntries(M.KINDS.map(k => [k, kind(k)])),
  horizontal: { text: "Deitada, como o chão.", facts: () => [['feels', M.FEEL[0][1]]] },
  vertical: { text: "Em pé, como uma árvore.", facts: () => [['feels', M.FEEL[1][1]]] },
  diagonal: { text: "Inclinada, como se fosse tombar ou correr.", facts: () => [['feels', M.FEEL[2][1]]] },
  page3: { text: "Quatro linhas que se fecham.", facts: () => [['shapes', `${M.SHAPES.length}`]] },
  ...Object.fromEntries(M.SHAPES.map(([k, n]) => [k, { text: `${k}: uma linha que se fecha.`, facts: () => [["lados retos", `${n}`]] }])),
  geometric: { text: "Figuras exatas, feitas com medidas.", facts: () => [['examples', M.GEOMETRIC.join(', ')]] },
  organic: { text: "Figuras livres, como as da natureza.", facts: () => [['examples', M.ORGANIC.join(', ')]] },
  traced: { text: "A borda de uma figura orgânica se curva e se dobra.", facts: () => [["lados retos", '0']] },
  vase: { text: "A coisa que está sendo desenhada.", facts: () => [['form', "um sólido"]] },
  eye: { text: "Olhe a borda, devagar.", facts: () => [["olhe para", "o objeto"]] },
  drawing: { text: "Uma linha que segue a borda.", facts: s => [['traced', `${Math.round(M.contour(s.c) * 100)}%`]] },
};
