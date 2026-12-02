// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every poem and line quoted comes from model.js.
//   Burns, "A Red, Red Rose" (1794): https://www.gutenberg.org/ebooks/1279
//   Dickinson, "Hope is the thing with feathers" (Poems, Second Series, 1891): https://www.gutenberg.org/ebooks/12242
//   Frost, "Nothing Gold Can Stay" (New Hampshire, 1923): https://www.gutenberg.org/ebooks/58611
import * as M from './model.js';
import { ST } from './world.js';

const poem = (lines, src) => `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${lines.map((l, i) => l ? `<li${i && !lines[i - 1] ? ' style="margin-top: .9em"' : ''}>${l}</li>` : '').join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const [simile, metaphor] = M.COMPARE;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Poesia e linguagem figurada", sub: "dizer uma coisa em termos de outra",
    body: `
      <p class="lede">Os poetas condensam o sentido em poucas palavras. Eles comparam, repetem sons e escolhem palavras tanto pelo sentimento quanto pelo significado.</p>
      <p>A linguagem que quer dizer mais que suas palavras literais é a <b>linguagem figurada</b>. Quando Robert Burns escreve que seu amor é “like a red, red rose”, ele não quer dizer que ela tem pétalas. Quer dizer que ela é bela e fresca, como uma rosa. A figura mostra esses traços passando da rosa para a pessoa amada.</p>`,
    cam: { target: [ST.compare, 0.3, 0], az: 0, el: 6, dist: 52 }, lit: 'traits', look: {}, scene: 'compare',
    fig: "Os traços atravessam uma comparação",
  },
  {
    kicker: "3.1 · 6º ano", title: "Comparação e metáfora", sub: "comparações, com e sem “like”",
    body: `
      <p class="lede">Uma <b>comparação</b> (símile) compara duas coisas diferentes usando <i>like</i> ou <i>as</i>, isto é, “como”. Uma <b>metáfora</b> faz a comparação diretamente, dizendo que uma coisa <i>é</i> outra.</p>
      ${poem(M.BURNS, "Robert Burns, “A Red, Red Rose” (1794), versos 1–4")}
      <p>Burns usa duas comparações. Seu amor é como uma rosa (bela, “newly sprung”) e como uma melodia (doce, afinada).</p>
      ${poem(M.HOPE.slice(0, 1), "Emily Dickinson, 1891, verso 1")}
      <p>A comparação de Dickinson não tem <i>like</i>: a esperança simplesmente é “the thing with feathers”. Isso é uma metáfora. Para explicar uma comparação, nomeie o <b>assunto principal</b> (${simile.main}; ${metaphor.main}), o <b>assunto da comparação</b> (${simile.comp}; ${metaphor.comp}) e os traços que passam de um para o outro.</p>`,
    cam: { target: [ST.compare, 0.3, 0], az: -8, el: 8, dist: 46 }, lit: 'traits', look: {}, scene: 'compare',
    fig: "Uma comparação em cima, uma metáfora embaixo",
  },
  {
    kicker: "3.2 · 7º ano", title: "Metáfora estendida e personificação", sub: "uma comparação que continua, e coisas que ganham traços humanos",
    body: `
      <p class="lede">Uma <b>metáfora estendida</b> leva uma única comparação por muitos versos.</p>
      ${poem(M.HOPE, "Emily Dickinson, “Hope is the thing with feathers”, publicado pela primeira vez em 1891, estrofes 1–2")}
      <p>O pássaro nunca sai do poema. Ele tem ${M.BIRD_WORDS.slice(0, 1)}, ele ${M.BIRD_WORDS.slice(1, 3).join(' and ')}, ele ${M.BIRD_WORDS[3]}, é “sweetest in the gale” e “kept so many warm”. Cada detalhe diz algo sobre a esperança: ela vive dentro de nós, continua nos tempos difíceis e conforta os outros.</p>
      <p>A <b>personificação</b> dá qualidades humanas a algo que não é humano. Em “Nothing Gold Can Stay”, de Robert Frost, a natureza recebe um pronome feminino: “${M.FROST[1]}”</p>`,
    cam: { target: [ST.hope + 0.6, -0.4, 0], az: 0, el: 6, dist: 44 }, lit: 'birdLines', look: {}, scene: 'hope',
    fig: "O pássaro, verso após verso",
  },
  {
    kicker: "3.3 · 7º ano", title: "Os sons de um poema", sub: "rima, esquema de rimas e aliteração",
    body: `
      <p class="lede">Os poemas são feitos para ser ouvidos. Sons repetidos ligam os versos e fazem as palavras se destacar.</p>
      ${poem(M.FROST, "Robert Frost, “Nothing Gold Can Stay,” from <i>New Hampshire</i> (1923)")}
      <p>A <b>rima final</b> repete os sons finais dos versos: ${M.END.filter((_, i) => i % 2 === 0).map((w, k) => `${w}/${M.END[2 * k + 1]}`).join(', ')}. O <b>esquema de rimas</b> dá a cada som final novo a letra seguinte: este poema é <i>${M.SCHEME}</i>, quatro pares de versos que rimam, ou <b>dísticos</b>.</p>
      <p>A <b>aliteração</b> repete o som da consoante inicial em palavras próximas: “${M.FROST[M.ALLIT[0].line]}” (${M.ALLIT[0].sound}) e “${M.FROST[M.ALLIT[1].line]}” (${M.ALLIT[1].sound}). Os sons repetidos deixam o verso mais lento e fácil de lembrar.</p>`,
    cam: { target: [ST.sound - 1.2, -0.2, 0], az: 0, el: 6, dist: 46 }, lit: 'rhymes', look: {}, scene: 'sound',
    fig: "Dísticos e aliteração",
  },
  {
    kicker: "3.4 · 6º ano", title: "Conotação e tom", sub: "o sentimento que uma palavra carrega",
    body: `
      <p class="lede">A <b>denotação</b> de uma palavra é o significado do dicionário. A <b>conotação</b> é o sentimento ou a ideia que vem com ela.</p>
      <p>Experimente uma frase de três maneiras: “${M.TONE.frame[0]} ___ ${M.TONE.frame[1]}” ${M.TONE.words.map(t => `Com <i>${t.w}</i>, parece ${t.feel}.`).join(' ')}</p>
      <p>Os três verbos querem dizer que o ar se moveu. Só a conotação muda, e com ela o <b>tom</b>, a atitude do autor que o leitor sente. Os poetas escolhem as palavras pensando nisso: a tempestade de Dickinson é “sore”, e faria o pássaro “abash”; as duas palavras fazem a tempestade parecer cruel, não só forte.</p>`,
    cam: { target: [ST.tone, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'word', look: {}, scene: 'tone',
    fig: "Uma frase, três tons",
  },
  {
    kicker: "3.5 · 8º ano", title: "Como a forma cria sentido", sub: "versos, estrofes e estrutura",
    body: `
      <p class="lede">A <b>forma</b> de um poema, seus versos, estrofes e padrão, é parte do que ele diz.</p>
      <p>“Nothing Gold Can Stay” tem oito versos curtos em quatro dísticos. Cada dístico desce um degrau a partir de algo dourado: ${M.STEPS.map(s => s.fall).join('; ')}. O último verso, “${M.FROST[7]}”, enuncia o padrão que os degraus mostraram.</p>
      <p>A forma combina com o sentido. Os versos são curtos, assim como os momentos dourados; o poema acaba quase assim que começa. O poema de Dickinson funciona de outro modo: três estrofes de quatro versos (<b>quadras</b>). A primeira diz o que é a esperança, a segunda a põe à prova numa tempestade, e a terceira diz que ela nunca pediu “a crumb” em troca.</p>
      <p>Para analisar a forma, pergunte: como o poema é dividido, o que muda de uma parte para outra e por que o poeta pode tê-lo construído assim?</p>`,
    cam: { target: [ST.form - 0.4, 0.4, 0], az: -10, el: 10, dist: 46 }, lit: 'gold', look: {}, scene: 'form',
    fig: "Quatro degraus para baixo",
  },
];

export const PLATES = {
  comp: { text: "Os assuntos da comparação: aquilo com que o poeta compara.", facts: () => M.COMPARE.map(c => [c.kind, c.comp]) },
  main: { text: "Os assuntos principais: sobre o que são as comparações.", facts: () => M.COMPARE.map(c => [c.kind, c.main]) },
  traits: { text: "Os traços que cada comparação transfere.", facts: () => M.COMPARE.map(c => [c.main, c.traits.join(', ')]) },
  hopeText: { text: "O poema de Dickinson: as duas primeiras de suas três estrofes de quatro versos.", facts: () => [['lines', `${M.HOPE.filter(l => l).length}`]] },
  birdLines: { text: "Os versos que mantêm o pássaro cantando: a metáfora estendida.", facts: s => [["marcados até agora", `${M.birdAt(M.U(s, 'hope'))} of ${M.BIRD_LINES.length}`]] },
  frost: { text: "O poema de Frost: oito versos, quatro dísticos.", facts: () => [["esquema de rimas", M.SCHEME]] },
  rhymes: { text: "As rimas finais, ligadas em pares.", facts: s => { const k = M.pairAt(M.U(s, 'sound')); return [['now', `${M.END[2 * k]} / ${M.END[2 * k + 1]}`]]; } },
  allit: { text: "Aliteração: sons iniciais repetidos.", facts: () => M.ALLIT.map(a => [`${a.sound}-sound`, a.words.join(', ')]) },
  sentence: { text: "Uma frase, com um espaço em branco para o verbo.", facts: () => [] },
  word: { text: "O verbo: a mesma denotação a cada vez, uma conotação diferente.", facts: s => { const t = M.TONE.words[M.toneAt(M.U(s, 'tone'))]; return [['word', t.w], ['feels', t.feel]]; } },
  dial: { text: "O tom que a frase transmite, de calmo a ameaçador.", facts: () => [] },
  steps: { text: "Os quatro dísticos como quatro degraus para baixo.", facts: () => [['couplets', `${M.STEPS.length}`]] },
  gold: { text: "Algo dourado, perdendo seu dourado a cada degrau.", facts: s => [['couplet', `${Math.min(4, Math.floor(M.stepAt(M.U(s, 'form'))) + 1)} of ${M.STEPS.length}`]] },
};
