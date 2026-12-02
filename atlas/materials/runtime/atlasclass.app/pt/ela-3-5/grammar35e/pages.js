// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The sentences come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ex = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;
const SENT = M.SENT.map(s => s[0]).join(' ');

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Gramática e convenções", sub: "classes de palavras, tempos verbais, vírgulas e aspas",
    body: `
      <p class="lede">A gramática é o modo como as palavras se encaixam para formar frases. As convenções são as regras combinadas para letras maiúsculas, pontuação e ortografia.</p>
      ${ex(SENT)}
      <p>Na figura, cada palavra desta frase tem uma função. Veja os substantivos subirem juntos, depois os verbos, depois as palavras que descrevem.</p>
      <p>Conhecer as funções ajuda você a escrever frases claras e corretas.</p>`,
    cam: cam('parts', 17, { az: -6, el: 6, dy: 0.8 }), lit: 'psSentence', look: {}, scene: 'parts',
    fig: "Uma frase, palavra por palavra",
  },
  {
    kicker: "7.1 · 3º ao 5º ano", title: "Classes de palavras", sub: "a função de cada palavra",
    body: `
      <p class="lede">Toda palavra de uma frase pertence a uma <b>classe gramatical</b>: um tipo de palavra com a sua própria função.</p>
      ${rows(["classe gramatical", 'job', 'examples'], M.POS)}
      <p>Em “${SENT}”, os substantivos são <i>dog</i>, <i>ball</i> e <i>yard</i>; o verbo é <i>chased</i>; <i>quickly</i> é um advérbio; <i>across the yard</i> é uma <b>locução prepositiva</b>.</p>
      <p><i>A</i>, <i>an</i> e <i>the</i> são <b>artigos</b>, um tipo pequeno de adjetivo.</p>`,
    cam: cam('parts', 17, { az: 6, el: 4, dy: 0.8 }), lit: 'psSentence', look: {}, scene: 'parts',
    fig: "Palavras levantadas pela sua função",
  },
  {
    kicker: "7.2 · 3º ao 5º ano", title: "Tempos verbais", sub: "quando a ação acontece",
    body: `
      <p class="lede">O <b>tempo</b> de um verbo diz quando uma ação acontece: no passado, no presente ou no futuro.</p>
      ${rows(['', ...M.TIMES], M.TENSES)}
      <ul class="rules">
        <li>Os tempos <b>progressivos</b> mostram uma ação em andamento: “I was walking when it started to rain.”</li>
        <li>Os tempos <b>perfeitos</b> mostram uma ação concluída antes de outro momento: “By noon, I had walked two miles.”</li>
      </ul>
      <p>Muitos verbos comuns são <b>irregulares</b>: o passado deles não termina em <i>-ed</i>. ${M.IRREG.map(([a, b]) => `${a} → ${b}`).join(', ')}.</p>
      <p>Mantenha o tempo verbal constante. Não passe do passado para o presente no meio de uma história, a menos que o tempo realmente mude.</p>`,
    cam: cam('tense', 13, { az: -6, el: 4, dx: -1.2 }), lit: 'tnVerb', look: {}, scene: 'tense',
    fig: "Walk, do passado ao futuro",
  },
  {
    kicker: "7.3 · 3º ano", title: "Concordância", sub: "sujeitos e verbos, pronomes e os substantivos que eles substituem",
    body: `
      <p class="lede">Um verbo precisa <b>concordar</b> com o seu sujeito. Um sujeito no singular pede um verbo no singular; mais de um pede um verbo no plural.</p>
      ${rows(['subject', 'verb', "quantos"], M.AGREE)}
      <p>O truque: no presente, em inglês, o verbo de um sujeito no singular geralmente termina em <i>-s</i>. “The dog run<b>s</b>.” “The dog<b>s</b> run.”</p>
      <p>Os <b>pronomes</b> também precisam concordar. Um pronome combina com o substantivo que ele representa:</p>
      ${M.PRONOUN.map(ex).join('')}
      <p><i>Her</i> representa Maya (uma menina); <i>their</i> representa the kids (mais de uma criança).</p>`,
    cam: cam('agree', 10, { az: 6, el: 4, dx: -0.4, dy: 0.4 }), lit: 'agVerb', look: {}, scene: 'agree',
    fig: "Um sujeito e o seu verbo, concordando",
  },
  {
    kicker: "7.4 · 3º ao 4º ano", title: "Frases compostas e complexas", sub: "unir ideias e evitar frases emendadas",
    body: `
      <p class="lede">Uma <b>frase simples</b> tem um sujeito e um verbo. Uma <b>frase composta</b> une duas delas com uma vírgula e uma conjunção.</p>
      ${ex(`${M.A4}${M.JOIN4} ${M.B4}.`)}
      <p>As palavras de ligação são as <b>conjunções coordenativas</b>: ${M.FANBOYS.join(', ')}.</p>
      <p>Uma <b>frase complexa</b> une uma ideia que não pode ficar sozinha, usando palavras como <i>because</i>, <i>when</i> e <i>although</i>:</p>
      ${ex(M.COMPLEX)}
      <ul class="rules">
        <li>Uma <b>frase emendada</b> cola duas frases sem nada que as una: <i>${M.RUNON}</i></li>
        <li>Um <b>fragmento</b> é parte de uma frase escrita como se fosse inteira: <i>${M.FRAG}</i></li>
      </ul>`,
    cam: cam('compound', 11, { az: -6, el: 4, dy: 0.6 }), lit: 'cpJoin', look: {}, scene: 'compound',
    fig: "Duas frases unidas",
  },
  {
    kicker: "7.5 · 3º ao 5º ano", title: "Vírgulas", sub: "onde o leitor faz uma pausa",
    body: `
      <p class="lede">A <b>vírgula</b> diz ao leitor onde fazer uma pausa e impede que as ideias se misturem.</p>
      ${rows(["use uma vírgula", 'example'], M.COMMAS)}
      <p>A vírgula antes de <i>and</i> no fim de uma lista costuma ser chamada de vírgula serial, em inglês. Muitos escritores a usam para separar os dois últimos itens.</p>`,
    cam: cam('commas', 11, { az: 6, el: 4, dy: 0.6 }), lit: 'cmCommas', look: {}, scene: 'commas',
    fig: "Vírgulas em uma lista",
  },
  {
    kicker: "7.6 · 3º ao 4º ano", title: "Aspas", sub: "mostrar exatamente o que alguém disse",
    body: `
      <p class="lede">As <b>aspas</b> ficam em volta das palavras exatas de quem fala. Elas vêm em pares: uma para abrir, outra para fechar.</p>
      ${rows(["quando vem a indicação de quem fala", 'example'], M.QUOTES)}
      <ul class="rules">
        <li>Vírgulas e pontos ficam <b>dentro</b> das aspas de fechamento. O mesmo vale para pontos de interrogação e de exclamação que fazem parte das palavras de quem fala.</li>
        <li>Comece a citação com letra maiúscula.</li>
        <li>Comece um novo parágrafo cada vez que uma pessoa diferente falar.</li>
      </ul>
      <p>Os títulos de obras curtas (canções, poemas, histórias) também ficam entre aspas.</p>`,
    cam: cam('quotes', 12, { az: -6, el: 4, dx: 0.4, dy: 0.4 }), lit: 'qtMarks', look: {}, scene: 'quotes',
    fig: "Aspas em volta das palavras ditas",
  },
  {
    kicker: "7.7 · 3º ao 4º ano", title: "Palavras que confundem, maiúsculas e possessivos", sub: "pequenos detalhes que os leitores notam",
    body: `
      <p class="lede">Algumas palavras soam parecido, mas se escrevem de forma diferente e significam coisas diferentes. Escolha pelo significado.</p>
      ${rows(['word', 'means', 'example'], M.MIXED)}
      ${rows(['words', 'examples'], M.MORE_MIXED)}
      <ul class="rules">
        <li>As <b>letras maiúsculas</b> iniciam frases e nomes, e as palavras importantes dos títulos: <i>The Cat in the Hat</i>.</li>
        <li>Um <b>possessivo</b> mostra quem é o dono de algo: one girl’s bike (<i>girl’s</i>), two girls’ bikes (<i>girls’</i>).</li>
      </ul>`,
    cam: cam('mixed', 10.5, { az: 6, el: 4, dx: -0.4 }), lit: 'mxWords', look: {}, scene: 'mixed',
    fig: "There, their, they’re",
  },
];

export const PLATES = {
  psSentence: { text: "Uma frase: as palavras levantadas têm a mesma classe gramatical.", facts: s => { const p = M.pos1(s.c); return [["mostrando agora", `${p}s`], ['words', M.SENT.filter(w => w[1] === p).map(w => w[0].replace('.', '')).join(', ')]]; } },
  tnLine: { text: "O tempo, do passado ao futuro.", facts: () => M.TIMES.map((t, i) => [t, M.TENSES[0][i + 1]]) },
  tnVerb: { text: "O verbo walk, em cada tempo.", facts: s => { const [r, k] = M.tense2(s.c); return [['tense', `${M.TENSES[r][0]} ${M.TIMES[k]}`], ['verb', M.TENSES[r][k + 1]]]; } },
  agSubject: { text: "O sujeito: de quem ou do que a frase fala.", facts: s => [['subject', M.AGREE[M.agree3(s.c)][0]], ["quantos", M.AGREE[M.agree3(s.c)][2]]] },
  agVerb: { text: "O verbo muda para concordar com o sujeito.", facts: s => [['verb', M.AGREE[M.agree3(s.c)][1]]] },
  cpA: { text: "Uma frase simples.", facts: () => [['sentence', M.A4]] },
  cpB: { text: "Outra frase simples.", facts: () => [['sentence', M.B4]] },
  cpJoin: { text: "Uma vírgula e uma conjunção as unem.", facts: () => [["palavras de ligação", M.JOIN4.trim()], ['conjunctions', M.FANBOYS.join(', ')]] },
  cmList: { text: "Uma lista de três coisas.", facts: () => [['items', "apples, grapes, cheese"]] },
  cmCommas: { text: "Vírgulas entre os itens de uma lista.", facts: () => [['rule', M.COMMAS[0][0]]] },
  qtSpoken: { text: "As palavras exatas de quem fala.", facts: () => [['spoken', M.SPOKEN.join(' ')]] },
  qtMarks: { text: "As aspas abrem e fecham em volta delas.", facts: () => [['sentence', M.QUOTES[0][1]]] },
  mxSlots: { text: "Três frases, cada uma sem uma palavra.", facts: () => M.MIXED.map(([w, , e]) => [w, e]) },
  mxWords: { text: "Três palavras que soam parecido.", facts: () => M.MIXED.map(([w, m]) => [w, m]) },
};
