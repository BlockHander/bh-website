// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every word, root and sentence comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const C = M.CONTEXT;

export const PAGES = [
  {
    kicker: "Capítulo 9", title: "Vocabulário", sub: "descobrir o que as palavras significam",
    body: `
      <p class="lede">Bons leitores não conhecem todas as palavras. Eles sabem como descobrir as que não conhecem.</p>
      <p>Três ferramentas fazem a maior parte do trabalho: o <b>contexto</b> em volta da palavra, as <b>partes</b> de que ela é feita e as suas <b>relações</b> com palavras que você já conhece. A figura começa pelo contexto:</p>
      ${q(C.words.map((w, i) => i === C.target ? `<b>${w}</b>` : w).join(' '))}`,
    cam: { target: [ST.context, 0.6, 0], az: 0, el: 8, dist: 66 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "As pistas voam até uma palavra desconhecida",
  },
  {
    kicker: "9.1 · 6º ano", title: "Pistas do contexto", sub: "as palavras em volta de uma palavra",
    body: `
      <p class="lede">As <b>pistas de contexto</b> são dicas nas palavras ou frases próximas que ajudam a descobrir o significado de uma palavra.</p>
      <p>Na figura, “no rain had fallen for a year” diz que <i>arid</i> significa ${C.meaning}. As pistas são de vários tipos:</p>
      <table class="data"><tr><th>pista</th><th>exemplo</th></tr>${M.CLUE_KINDS.map(c => `<tr><td>${c.kind}</td><td>${c.ex}</td></tr>`).join('')}</table>
      <p>As palavras-sinal ajudam: <i>or, that is, such as, for example, unlike, but</i>. Depois de chutar, teste: coloque o seu significado no lugar da palavra e veja se a frase ainda faz sentido.</p>`,
    cam: { target: [ST.context, 0.6, 0], az: -6, el: 10, dist: 60 }, lit: 'clues', look: {}, scene: 'context',
    fig: "Três pistas, um significado",
  },
  {
    kicker: "9.2 · 6º ano", title: "Raízes e afixos", sub: "as partes de que as palavras são feitas",
    body: `
      <p class="lede">Muitas palavras do inglês são feitas de partes gregas e latinas. A <b>raiz</b> carrega o significado central; um <b>prefixo</b> antes dela e um <b>sufixo</b> depois dela mudam esse significado.</p>
      ${M.BUILDS.map(b => `<p><b>${b.word}</b> = ${b.parts.map(p => `<i>${p[0]}</i> (“${p[1]}”)`).join(' + ')}: ${b.meaning}.</p>`).join('')}
      <p>Quando você conhece uma parte, pode abrir todas as palavras que a usam: <i>vis</i> está em <i>vision</i>, <i>visible</i> e <i>visitor</i>; <i>tele</i> está em <i>television</i> e <i>telescope</i>.</p>`,
    cam: { target: [ST.build, 0.4, 0], az: 0, el: 8, dist: 40 }, lit: 'wordroot', look: {}, scene: 'build',
    fig: "Uma palavra se encaixa",
  },
  {
    kicker: "9.3 · 7º ano", title: "Famílias de palavras", sub: "uma raiz, muitas palavras",
    body: `
      <p class="lede">Palavras que compartilham uma raiz formam uma <b>família de palavras</b>. Conhecer a raiz dá uma vantagem inicial em todas elas.</p>
      <p>A raiz latina <i>${M.ROOT.root}</i> significa “${M.ROOT.means}”. ${M.FAMILY.map(f => `<i>${f.word}</i>: ${f.gloss}`).join('; ')}.</p>
      <p>O dicionário confirma um palpite: ele dá o significado exato, a classe gramatical e muitas vezes a origem da palavra (sua <b>etimologia</b>). Use a raiz para chutar e o dicionário para conferir.</p>`,
    cam: { target: [ST.tree, 0.4, 0], az: 0, el: 6, dist: 46 }, lit: 'portroot', look: {}, scene: 'tree',
    fig: "A família de port",
  },
  {
    kicker: "9.4 · 7º ano", title: "Nuances de sentido", sub: "palavras parecidas, intensidades diferentes",
    body: `
      <p class="lede">Palavras com <b>denotações</b> parecidas (significados do dicionário) podem diferir em intensidade e sentimento.</p>
      <p>${M.SHADES.map(w => `<i>${w}</i>`).join(', ')}: todas nomeiam um sentimento bom, de leve a avassalador. Dizer que você ficou “ecstatic” com um sanduíche soa bobo; dizer que ficou “content” depois de ganhar um campeonato soa calmo demais.</p>
      <p>Escolha a palavra cuja intensidade combina com o que você quer dizer. O mesmo vale para o sentimento: <i>thrifty</i> elogia quem economiza dinheiro; <i>stingy</i> critica a pessoa por isso.</p>`,
    cam: { target: [ST.scale, -0.6, 0], az: 0, el: 8, dist: 46 }, lit: 'marker', look: {}, scene: 'scale',
    fig: "Do mais fraco ao mais forte",
  },
  {
    kicker: "9.5 · 8º ano", title: "Analogias", sub: "relações entre palavras",
    body: `
      <p class="lede">Uma <b>analogia</b> compara dois pares de palavras que se relacionam do mesmo modo. Leia “A : B :: C : D” como “A está para B assim como C está para D”.</p>
      ${M.ANALOGIES.map(a => `<p><b>${a.a.join(' : ')} :: ${a.b.join(' : ')}</b>: ${a.rel}.</p>`).join('')}
      <p>Para resolver uma, diga a relação do primeiro par em uma frase (“a nest is where a bird lives”) e depois ache o par que se encaixa na mesma frase (“a hive is where a bee lives”). Relações comuns: parte e todo, opostos, sinônimos, causa e efeito, uma ferramenta e seu uso.</p>`,
    cam: { target: [ST.analogy, 0, 0], az: 0, el: 8, dist: 43 }, lit: 'relation', look: {}, scene: 'analogy',
    fig: "Uma relação, dois pares",
  },
];

export const PLATES = {
  sentence: { text: "A frase em volta da palavra desconhecida.", facts: () => [] },
  clues: { text: "As pistas de contexto: “no rain had fallen”.", facts: () => [['clues', C.clues.map(i => C.words[i]).join(', ')]] },
  unknown: { text: "A palavra desconhecida.", facts: s => [['meaning', M.meaningU(M.U(s, 'context')) > 0.5 ? C.meaning : '?']] },
  parts: { text: "As outras partes da palavra: prefixos, sufixos, uma segunda raiz.", facts: s => { const b = M.BUILDS[M.buildAt(M.U(s, 'build'))]; return b.parts.map(p => [p[0], `${p[1]} (${p[2]})`]); } },
  wordroot: { text: "A raiz: o núcleo do significado da palavra.", facts: s => { const b = M.BUILDS[M.buildAt(M.U(s, 'build'))]; return [['word', b.word], ['meaning', b.meaning]]; } },
  portroot: { text: `A raiz “${M.ROOT.root}”: ${M.ROOT.means}.`, facts: () => [['words', `${M.FAMILY.length}`]] },
  family: { text: "Palavras formadas a partir da raiz.", facts: () => M.FAMILY.map(f => [f.word, f.gloss]) },
  litword: { text: "A palavra que está sendo lida.", facts: s => { const f = M.FAMILY[M.famAt(M.U(s, 'tree'))]; return [['word', f.word], ['meaning', f.gloss]]; } },
  shades: { text: "Quatro palavras para um sentimento bom, da mais fraca à mais forte.", facts: () => [['scale', M.SHADES.join(' → ')]] },
  marker: { text: "A palavra escolhida para a frase.", facts: s => [['word', M.SHADES[Math.round(M.shadeAt(M.U(s, 'scale')))]]] },
  pairone: { text: "O primeiro par: ele define a relação.", facts: s => [['pair', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].a.join(' : ')]] },
  pairtwo: { text: "O segundo par: ele precisa ter a mesma relação.", facts: s => [['pair', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].b.join(' : ')]] },
  relation: { text: "A relação que os dois pares compartilham.", facts: s => [['relationship', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].rel]] },
};
