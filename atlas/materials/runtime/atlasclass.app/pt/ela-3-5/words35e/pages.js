// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const B = M.BUILD, R = M.ROOT;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Estudo de palavras", sub: "prefixos, sufixos, raízes e palavras longas",
    body: `
      <p class="lede">Muitas palavras longas são feitas de partes menores. Se você conhece as partes, muitas vezes consegue descobrir a palavra.</p>
      <p>Na figura, o prefixo <b>${B.pre}</b> e o sufixo <b>${B.suf}</b> deslizam sobre a palavra-base <b>${B.root}</b>. Juntos formam <b>${B.word}</b>: ${B.means}.</p>
      <p>Este capítulo mostra as partes das palavras, como dividir uma palavra longa em sílabas e como as palavras ao redor de uma palavra nova ajudam você a entendê-la.</p>`,
    cam: cam('build', 8, { az: -8, el: 6, dy: 0.4 }), lit: 'bdWord', look: {}, scene: 'build',
    fig: "Uma palavra feita de três partes",
  },
  {
    kicker: "1.1 · 3º ano", title: "Prefixos", sub: "uma parte acrescentada à frente de uma palavra",
    body: `
      <p class="lede">Um <b>prefixo</b> é uma parte de palavra acrescentada ao começo de uma palavra-base. Ele muda o sentido da palavra.</p>
      <p>A palavra-base é uma palavra por si só, como <b>heat</b>. Acrescente <b>pre</b>, que quer dizer “antes”, e você tem <b>preheat</b>: aquecer antes.</p>
      ${rows(['prefix', 'meaning', 'example'], M.PREFIX.map(p => [p.pre, p.means, `${p.base} → <b>${p.word}</b>`]))}
      <p>Para ler uma palavra nova com prefixo, cubra o prefixo, leia a palavra-base e depois coloque o sentido do prefixo na frente dela.</p>`,
    cam: cam('prefix', 10, { az: 8, el: 5, dx: 0.6, dy: -0.2 }), lit: 'pfRows', look: {}, scene: 'prefix',
    fig: "Prefixos se juntando a palavras-base",
  },
  {
    kicker: "1.2 · 3º ano", title: "Sufixos", sub: "uma parte acrescentada ao fim de uma palavra",
    body: `
      <p class="lede">Um <b>sufixo</b> é uma parte de palavra acrescentada ao fim de uma palavra-base. Ele muda o sentido e, muitas vezes, a classe da palavra.</p>
      ${rows(['suffix', 'meaning', 'example', "classe da palavra"], M.SUFFIX.map(s => [s.suf, s.means, `${s.base} → <b>${s.word}</b>`, s.kind]))}
      <p><b>Careful</b> e <b>careless</b> têm a mesma palavra-base, mas querem dizer coisas opostas. O sufixo faz a diferença.</p>
      <p>Prefixos e sufixos podem ir na mesma palavra: <b>agree</b>, <b>agreeable</b>, <b>disagreeable</b>.</p>`,
    cam: cam('suffix', 10, { az: -8, el: 5, dx: 1.6, dy: -0.2 }), lit: 'sfRows', look: {}, scene: 'suffix',
    fig: "Sufixos se juntando a palavras-base",
  },
  {
    kicker: "1.3 · 4º–5º anos", title: "Raízes gregas e latinas", sub: "uma raiz, muitas palavras",
    body: `
      <p class="lede">Uma <b>raiz</b> é a parte principal de uma palavra, mas em geral não aparece sozinha. Muitas raízes do inglês vêm do grego e do latim.</p>
      <p>A raiz ${R.from} <b>${R.root}</b> quer dizer “${R.means}”. Ela está em todas as palavras ao redor do centro:</p>
      ${rows(['word', 'parts', 'meaning'], M.GRAPH.map(w => [`<b>${w.word}</b>`, `${w.part} (${w.partMeans}) + graph`, w.means]))}
      <p>Mais raízes para conhecer:</p>
      ${rows(['root', 'meaning', 'words'], M.MORE_ROOTS)}
      <p>Quando você encontra uma palavra nova, procure uma raiz que você conhece. <b>Company</b> e <b>companion</b> têm uma raiz em comum, então conhecer uma ajuda com a outra.</p>`,
    cam: cam('roots', 11, { az: 6, el: 6, dy: -0.4 }), lit: 'rtWords', look: {}, scene: 'roots',
    fig: "A raiz graph e as suas palavras",
  },
  {
    kicker: "1.4 · 3º–4º anos", title: "Sílabas em palavras longas", sub: "divida em partes que você consegue falar",
    body: `
      <p class="lede">Uma <b>sílaba</b> é uma parte de palavra com um som de vogal. Divida uma palavra longa em sílabas e leia uma parte de cada vez.</p>
      <p>Na figura, cada palavra se separa, e um ponto vermelho sobe sobre cada sílaba, marcando o seu som de vogal: ${M.SYLL.map(s => `<b>${s.join('·')}</b>`).join(', ')}.</p>
      <ul class="rules">
        <li>Bata palmas para a palavra, ou ponha a mão sob o queixo: cada batida é uma sílaba.</li>
        <li>Duas consoantes entre vogais costumam se separar: <b>rab·bit</b>, <b>fan·tas·tic</b>.</li>
        <li>Uma sílaba <b>fechada</b> termina em consoante e tem uma vogal curta: <b>${M.TYPES4.closed[0]}</b>. Uma sílaba <b>aberta</b> termina na vogal e tem uma vogal longa: <b>${M.TYPES4.open[0]}</b>, como em <b>ro·bot</b>.</li>
        <li>Prefixos e sufixos costumam ser sílabas por si mesmos: <b>re·fill</b>, <b>care·ful</b>.</li>
      </ul>`,
    cam: cam('syll', 11, { az: -6, el: 5, dx: 0.4, dy: 0 }), lit: 'syWords', look: {}, scene: 'syll',
    fig: "Palavras divididas em sílabas",
  },
  {
    kicker: "1.5 · 4º–5º anos", title: "Pistas do contexto", sub: "as palavras ao redor de uma palavra que você não conhece",
    body: `
      <p class="lede">O <b>contexto</b> são as palavras e frases ao redor de uma palavra. Elas muitas vezes dão pistas do que uma palavra nova quer dizer.</p>
      <p>“${M.CTX.words.join(' ')}” O que quer dizer <b>treacherous</b>? As palavras-pista apontam para isso: loose rocks e slippery ice. Então <b>treacherous</b> quer dizer <b>${M.CTX.means}</b>.</p>
      <p>As pistas vêm de tipos diferentes:</p>
      ${rows(['clue', 'sentence'], M.CTX_KINDS)}
      <p>Confira o seu palpite: ponha o seu significado no lugar da palavra e releia a frase. Se fizer sentido, você provavelmente acertou.</p>`,
    cam: cam('context', 17, { az: 6, el: 6, dy: 0.6 }), lit: 'cxClues', look: {}, scene: 'context',
    fig: "Palavras-pista apontando para uma palavra nova",
  },
  {
    kicker: "1.6 · 3º–5º anos", title: "Nuances de sentido", sub: "palavras próximas, mas não iguais",
    body: `
      <p class="lede">Algumas palavras querem dizer quase a mesma coisa. Escolher entre elas muda o que a frase diz.</p>
      <p>Estas quatro palavras dizem o quanto alguém tem certeza. Elas sobem da menor certeza para a maior: <b>${M.SURE.join('</b>, <b>')}</b>.</p>
      <p>“Sam <b>wondered</b> if the dog took the sock” quer dizer que ele não tem certeza nenhuma. “Sam <b>knew</b> the dog took the sock” quer dizer que ele tem certeza.</p>
      <ul class="rules">
        <li><b>Sinônimos</b> são palavras com sentidos parecidos: <i>${M.SIZE6[0]}</i> e <i>${M.SIZE6[1]}</i>. Raramente são exatamente iguais: tiny é menor que small.</li>
        <li><b>Antônimos</b> são palavras com sentidos opostos: <i>careful</i> e <i>careless</i>.</li>
        <li><b>Homógrafos</b> são escritos do mesmo jeito, mas querem dizer coisas diferentes: um <i>bat</i> (morcego) que voa e um <i>bat</i> (taco) de beisebol.</li>
      </ul>`,
    cam: cam('shades', 11, { az: -8, el: 8, dy: 0.2 }), lit: 'shToken', look: {}, scene: 'shades',
    fig: "De wondered a knew",
  },
];

export const PLATES = {
  bdWord: { text: `${B.pre} + ${B.root} + ${B.suf} = ${B.word}: ${B.means}.`, facts: () => [['prefix', B.pre], ["palavra-base", B.root], ['suffix', B.suf]] },
  pfRows: { text: "Cada prefixo desliza sobre a sua palavra-base e muda o que ela quer dizer.", facts: () => M.PREFIX.map(p => [p.pre, p.means]) },
  sfRows: { text: "Cada sufixo desliza para o fim da sua palavra-base.", facts: () => M.SUFFIX.map(s => [s.suf, s.means]) },
  rtRoot: { text: `${R.root}: ${R.from} para “${R.means}”.`, facts: () => [['root', R.root], ['means', R.means]] },
  rtWords: { text: "Toda palavra de um raio tem a mesma raiz.", facts: s => { const w = M.GRAPH[M.spoke(s.c)]; return [['word', w.word], ['parts', `${w.part} + graph`], ['means', w.means]]; } },
  syWords: { text: "Cada sílaba tem um som de vogal: um ponto vermelho.", facts: () => M.SYLL.map(p => [p.join(''), p.join('·')]) },
  cxSentence: { text: "A palavra vermelha é a nova; as palavras azuis são pistas.", facts: () => [["palavra nova", M.CTX.words[M.CTX.unknown].replace(',', '')], ['clues', M.CTX.clues.map(k => M.CTX.words[k].replace('.', '')).join(', ')]] },
  cxClues: { text: "Loose rocks and slippery ice: a trilha é perigosa.", facts: () => [['meaning', M.CTX.means]] },
  shSteps: { text: "Cada degrau diz que quem fala tem mais certeza.", facts: () => M.SURE.map((w, i) => [`step ${i + 1}`, w]) },
  shToken: { text: "A palavra escolhida diz ao leitor o quanto Sam tem certeza.", facts: s => [['word', M.SURE[M.step6(s.c)]]] },
};
