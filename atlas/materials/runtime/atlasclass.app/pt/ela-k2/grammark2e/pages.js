// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const of = k => M.WORDS1.filter(([, x]) => x === k).map(([w]) => w).join(', ');

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Gramática e palavras", sub: "como as palavras funcionam juntas",
    body: `
      <p class="lede">As palavras são como blocos. Juntamos os blocos para fazer frases.</p>
      <p>Em <b>${M.SENT0.map(w => w[0]).join(' ').replace(' .', '.')}</b>, a palavra frog diz quem. A palavra jumps diz o que o sapo faz.</p>
      <p>Este capítulo é sobre os tipos de palavras e como montar boas frases.</p>`,
    cam: cam('open', 18, { dy: 0.3, el: 8 }), lit: 'verb0', look: {}, scene: 'open',
    fig: "Uma frase de blocos",
  },
  {
    kicker: "7.1 · Educação Infantil e 1º ano", title: "Substantivos e verbos", sub: "palavras que nomeiam e palavras de ação",
    body: `
      <p class="lede">Um <b>substantivo</b> (noun) nomeia uma pessoa, um lugar ou uma coisa: ${of('noun')}.</p>
      <p>Um <b>verbo</b> (verb) é uma ação, algo que você faz: ${of('verb')}.</p>
      <p>Veja cada palavra ir para a sua bandeja.</p>`,
    cam: cam('sort', 24, { dy: 0.2 }), lit: 'verbs1', look: {}, scene: 'sort',
    fig: "Separando substantivos e verbos",
  },
  {
    kicker: "7.2 · Educação Infantil e 1º ano", title: "Mais de uma", sub: "acrescentar -s ou -es",
    body: `
      <p class="lede">Para dizer mais de um, em geral acrescentamos <b>-s</b>: ${M.PL2.filter(([, e]) => e === 's').map(([w]) => `${w}, ${w}s`).join('; ')}.</p>
      <p>Quando uma palavra termina em s, x, ch ou sh, acrescentamos <b>-es</b>: ${M.PL2.filter(([, e]) => e === 'es').map(([w]) => `${w}, ${w}es`).join('; ')}.</p>
      <p>Diga boxes. Dá para ouvir a parte extra no final.</p>`,
    cam: cam('plural', 22, { dy: 0.1 }), lit: 'end22', look: {}, scene: 'plural',
    fig: "Um e mais de um",
  },
  {
    kicker: "7.3 · Educação Infantil e 1º ano", title: "Letras maiúsculas e pontuação final", sub: "corrigir uma frase",
    body: `
      <p class="lede">Use <b>letra maiúscula</b> para:</p>
      <ul class="rules">
        <li>a primeira palavra de uma frase</li>
        <li>nomes de pessoas, como Sam</li>
        <li>dias da semana, como Monday</li>
        <li>a palavra I</li>
      </ul>
      <p>Termine uma frase que conta algo com um <b>ponto final</b>: <b>${M.FIXED3.join(' ')}${M.END3}</b></p>`,
    cam: cam('caps', 24, { dy: 0.2 }), lit: 'end3', look: {}, scene: 'caps',
    fig: "Corrigindo maiúsculas e a pontuação final",
  },
  {
    kicker: "7.4 · 1º e 2º anos", title: "Frases completas", sub: "uma parte que nomeia e uma parte que conta",
    body: `
      <p class="lede">Uma frase completa tem duas partes.</p>
      <p>A <b>parte que nomeia</b> diz quem ou o quê. A <b>parte que conta</b> diz o que eles fazem.</p>
      <ul class="rules">${M.SENT4.map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join('')}</ul>
      <p>“${M.SENT4[0][0]}” sozinho não é uma frase. O que o pássaro faz?</p>`,
    cam: cam('sentences', 24, { dy: 0.2 }), lit: 'telling40', look: {}, scene: 'sentences',
    fig: "Montando frases",
  },
  {
    kicker: "7.5 · 1º e 2º anos", title: "Partes da palavra", sub: "palavras novas a partir de palavras antigas",
    body: `
      <p class="lede">Um <b>prefixo</b> vai no começo de uma palavra. Ele muda o que a palavra quer dizer.</p>
      <ul class="rules">${M.PARTS5.filter(([p]) => M.PREFIX5.includes(p)).map(([p, w, m]) => `<li><b>${p}</b> + ${w} = <b>${p}${w}</b>: ${m}</li>`).join('')}</ul>
      <p>Duas palavrinhas também podem formar uma palavra nova, uma <b>palavra composta</b>:</p>
      <ul class="rules">${M.PARTS5.filter(([p]) => !M.PREFIX5.includes(p)).map(([p, w, m]) => `<li>${p} + ${w} = <b>${p}${w}</b>: ${m}</li>`).join('')}</ul>`,
    cam: cam('wordparts', 26, { dx: 1.2, dy: 0.2 }), lit: 'part50', look: {}, scene: 'wordparts',
    fig: "Prefixos e palavras compostas",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  the0: { text: "“The” vem antes de um substantivo.", facts: () => [['kind', "uma palavrinha"]] },
  noun0: { text: "“frog” é um substantivo: de quem a frase fala.", facts: () => [['kind', 'noun']] },
  verb0: { text: "“jumps” é um verbo: o que o sapo faz.", facts: () => [['kind', 'verb']] },
  end0: { text: "O ponto final termina a frase.", facts: () => [['mark', '.']] },
  nouns1: { text: "Os substantivos nomeiam uma pessoa, um lugar ou uma coisa.", facts: () => [['nouns', of('noun')]] },
  verbs1: { text: "Os verbos são ações.", facts: () => [['verbs', of('verb')]] },
  words1: { text: "Palavras para separar.", facts: s => [['sorted', `${M.sort1(s.c)} of ${M.WORDS1.length}`]] },
  ...each(M.PL2, ([w, e], r) => [[`word2${r}`, { text: `Um ${w}.`, facts: () => [['one', w], ['more', `${w}${e}`]] }], [`end2${r}`, { text: `Acrescente -${e} para mais de um.`, facts: () => [['ending', `-${e}`]] }]]),
  sent3: { text: "A frase, corrigida.", facts: () => M.CAPS3.map(j => [M.FIXED3[j].replace(',', ''), M.WHY3[j]]) },
  end3: { text: "Um ponto final termina uma frase que conta algo.", facts: () => [["pontuação final", M.END3]] },
  ...each(M.SENT4, ([a, b], r) => [[`naming4${r}`, { text: `${a}: a parte que nomeia.`, facts: () => [['tells', "quem ou o quê"]] }], [`telling4${r}`, { text: `${b.replace('.', '')}: a parte que conta.`, facts: () => [['tells', "o que fazem"]] }]]),
  ...each(M.PARTS5, ([p, w, m], r) => [[`base5${r}`, { text: `A palavra ${w}.`, facts: () => [['word', w]] }], [`part5${r}`, { text: `${p}${w}: ${m}.`, facts: () => [["palavra nova", `${p}${w}`]] }]]),
};
