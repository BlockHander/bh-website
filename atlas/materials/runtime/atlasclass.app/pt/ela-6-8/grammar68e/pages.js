// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every example sentence comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const [dep, ind] = M.CLAUSES;

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Gramática e frases", sub: "como as frases são construídas",
    body: `
      <p class="lede">A gramática é o conjunto de padrões que transformam palavras em frases. Conhecer os padrões permite construir frases de propósito, e não por acaso.</p>
      <p>Este capítulo desmonta frases: em orações, em tipos, nas funções que as suas palavras exercem. A figura começa com uma frase:</p>
      ${q(M.SENTENCE)}`,
    cam: { target: [ST.clause, -0.4, 0], az: 0, el: 8, dist: 64 }, lit: 'independent', look: {}, scene: 'clause',
    fig: "Uma frase, duas orações",
  },
  {
    kicker: "8.1 · 7º ano", title: "Sintagmas e orações", sub: "grupos de palavras, com e sem sujeito e verbo",
    body: `
      <p class="lede">Uma <b>oração</b> é um grupo de palavras com sujeito e verbo. Um <b>sintagma</b> é um grupo de palavras sem esse par.</p>
      <p>“${M.SENTENCE}” tem duas orações. “${ind.text}” é uma <b>oração independente</b>: ${ind.why}. “${dep.text}” é uma <b>oração dependente</b>: ${dep.why}. Palavras como <i>when, because, although, if</i> e <i>since</i> iniciam orações dependentes.</p>
      <p>Os sintagmas acrescentam detalhes, mas não formam uma frase: ${M.PHRASES.map(p => `“${p}”`).join(', ')}. Uma oração dependente sozinha é um <b>fragmento</b>: “When the bell rang.” Junte-a a uma oração independente.</p>`,
    cam: { target: [ST.clause, -0.4, 0], az: -6, el: 10, dist: 58 }, lit: 'pairs', look: {}, scene: 'clause',
    fig: "Sujeitos ligados a verbos",
  },
  {
    kicker: "8.2 · 7º ano", title: "Quatro tipos de frase", sub: "simples, composta, complexa, composta-complexa",
    body: `
      <p class="lede">As frases recebem o nome das orações que contêm.</p>
      <table class="data"><tr><th>tipo</th><th>orações</th><th>exemplo</th></tr>${M.TYPES.map(t => `<tr><td>${t.name}</td><td>${t.parts.map(p => p === 'I' ? 'independent' : 'dependent').join(' + ')}</td><td>${t.ex}</td></tr>`).join('')}</table>
      <p>Una duas orações independentes com uma vírgula e uma conjunção coordenativa (<i>${M.FANBOYS.join(', ')}</i>), ou com ponto e vírgula. Uni-las só com uma vírgula cria um <b>comma splice</b> (vírgula entre orações independentes). Misturar os quatro tipos deixa o texto mais fácil de ler e permite mostrar como as ideias se relacionam.</p>`,
    cam: { target: [ST.types - 1.4, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'typeshown', look: {}, scene: 'types',
    fig: "Frases pelas suas orações",
  },
  {
    kicker: "8.3 · 8º ano", title: "Verbais", sub: "gerúndios, particípios e infinitivos",
    body: `
      <p class="lede">Um <b>verbal</b> é uma forma do verbo usada como outra classe de palavra.</p>
      ${M.VERBALS.map(v => `<p>O <b>${v.name}</b> (“${v.form}”) funciona como ${v.job}: ${v.ex}</p>`).join('')}
      <p>Gerúndios e particípios do presente têm a mesma aparência (os dois terminam em <i>-ing</i>). Diferencie-os pela função: o gerúndio dá nome a uma coisa (“Swimming is…”); o particípio descreve um substantivo (“the swimming dog”).</p>`,
    cam: { target: [ST.verbals, -0.4, 0], az: 0, el: 6, dist: 53 }, lit: 'verbal', look: {}, scene: 'verbals',
    fig: "Um verbo, três funções",
  },
  {
    kicker: "8.4 · 8º ano", title: "Voz ativa e voz passiva", sub: "quem faz a ação e quem vem primeiro",
    body: `
      <p class="lede">Na <b>voz ativa</b>, o sujeito pratica a ação. Na <b>voz passiva</b>, o sujeito a recebe.</p>
      ${q(`Active: ${M.ACTIVE.join(' ')}`)}${q(`Passive: ${M.PASSIVE.join(' ')}`)}
      <p>A passiva usa uma forma de <i>be</i> mais um particípio passado (<i>was chased</i>), e quem pratica a ação vai para uma expressão com “by”, ou desaparece: “The window was broken.” Por quem?</p>
      <p>A voz ativa costuma ser mais clara e mais forte. Use a passiva quando quem pratica a ação é desconhecido ou sem importância (“The museum was built in 1902”) ou quando você quer que o leitor foque naquilo que sofreu a ação.</p>`,
    cam: { target: [ST.voice, 0.4, 0], az: 0, el: 10, dist: 42 }, lit: 'doer', look: {}, scene: 'voice',
    fig: "Quem pratica a ação muda de lugar",
  },
  {
    kicker: "8.5 · 7º ano", title: "Modificadores mal colocados", sub: "palavras descritivas no lugar errado",
    body: `
      <p class="lede">Um <b>modificador</b> descreve outra palavra. Coloque-o junto da palavra que ele descreve, ou a frase dirá algo que você não quis dizer.</p>
      ${q(`${M.WRONG.join(' ')}`)}
      <p>Aqui, “driving to school” está ao lado de “a deer”, então parece que o cervo está dirigindo. Mova-o para junto de quem estava dirigindo:</p>
      ${q(`${M.RIGHT.join(' ')}`)}
      <p>Um <b>modificador solto</b> (dangling modifier) não tem nada na frase para descrever: “Walking home, the rain started.” (A chuva não estava andando.) Corrija dizendo quem fez a ação: “Walking home, I got caught in the rain.”</p>`,
    cam: { target: [ST.modifier, 0.4, 0], az: 0, el: 10, dist: 42 }, lit: 'modifier', look: {}, scene: 'modifier',
    fig: "Mudando o modificador de lugar",
  },
];

export const PLATES = {
  dependent: { text: "A oração dependente: sujeito e verbo, mas não um pensamento completo.", facts: () => [['clause', dep.text]] },
  independent: { text: "A oração independente: um pensamento completo.", facts: () => [['clause', ind.text]] },
  pairs: { text: "O sujeito de cada oração ligado ao seu verbo.", facts: () => [['dependent', "bell / rang"], ['independent', "students / left"]] },
  clauses: { text: "Blocos de orações: os altos são independentes, os baixos são dependentes.", facts: () => M.TYPES.map(t => [t.name, t.parts.map(p => p === 'I' ? 'independent' : 'dependent').join(' + ')]) },
  typeshown: { text: "O tipo de frase mostrado.", facts: s => { const t = M.TYPES[M.typeAt(M.U(s, 'types'))]; return [['type', t.name], ['example', t.ex]]; } },
  verb: { text: `O verbo “${M.VERB}”.`, facts: () => [] },
  jobs: { text: "Três funções que um verbal pode ter.", facts: () => M.VERBALS.map(v => [v.name, v.job]) },
  verbal: { text: "O verbo, na forma que faz a função.", facts: s => { const v = M.VERBALS[M.verbalAt(M.U(s, 'verbals'))]; return [['verbal', v.name], ['form', v.form]]; } },
  doer: { text: "Quem pratica a ação: the dog.", facts: s => [['voice', M.voiceU(M.U(s, 'voice')) > 0.5 ? 'passive' : 'active']] },
  receiver: { text: "Quem recebe a ação: the ball.", facts: () => [] },
  verbpart: { text: "O verbo: “chased” na voz ativa, “was chased” na voz passiva.", facts: () => [] },
  words: { text: "O resto da frase.", facts: () => [] },
  modifier: { text: "O modificador “driving to school”.", facts: s => [['describes', M.fixU(M.U(s, 'modifier')) > 0.5 ? "I (certo)" : "a deer (errado)"]] },
  target: { text: "A palavra a que o modificador se liga.", facts: () => [] },
};
