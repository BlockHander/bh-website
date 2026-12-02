// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The texts come from model.js; “My Shadow” is quoted exactly from its 1885 edition
// (source in model.js). Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const PS = 'font: 16px/1.5 var(--serif); color: var(--strong)';
const src = s => `<p style="font: 12px var(--mono); color: var(--muted)">${s}</p>`;
const poem = (lines, from) => { let gap = false; return `<ol class="passage" style="${PS}; padding-left: 2.6em; margin: 8px 0 6px">${lines.map(l => { if (!l) { gap = true; return ''; } const s = gap ? ' style="margin-top: .9em"' : ''; gap = false; return `<li${s}>${l}</li>`; }).join('')}</ol>${src(from)}`; };
const quote = (t, from) => `<blockquote style="${PS}; border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${t}</blockquote>${from ? src(from) : ''}`;
const script = M.SCRIPT.map(([k, t]) => k === 'title' ? `<b>${t}</b>` : k === 'direction' ? `<i>${t}</i>` : t.replace(/\(([^)]*)\)/g, '<i>($1)</i>')).join('<br>');
const S = M.SIMILE;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Poesia, teatro e linguagem figurada", sub: "estrofes, comparações, metáforas e roteiros",
    body: `
      <p class="lede">Poemas e peças de teatro são construídos de um jeito diferente das histórias. E os escritores, em qualquer forma, usam as palavras de modos surpreendentes para ajudar você a ver.</p>
      ${poem(M.SHADOW.slice(0, 4), M.SRC.replace('stanzas 1–2', 'stanza 1'))}
      <p>A figura mostra este poema como uma página de versos. Observe as ligações vermelhas: elas unem os versos que rimam.</p>`,
    cam: cam('stanza', 10, { az: -8, el: 6, dx: -1.2, dy: 0.2 }), lit: 'stRhymes', look: {}, scene: 'stanza',
    fig: "Um poema, com suas rimas ligadas",
  },
  {
    kicker: "3.1 · 3º–4º anos", title: "As partes de um poema", sub: "versos, estrofes, rima e ritmo",
    body: `
      <p class="lede">Um poema é escrito em <b>versos</b>, não em frases que correm até a borda da página. Os versos são agrupados em <b>estrofes</b>, como os parágrafos de uma história.</p>
      ${poem(M.SHADOW, M.SRC)}
      <ul class="rules">
        <li>Este poema tem ${M.LINES} versos em ${M.STANZAS} estrofes (o resto do poema tem mais duas).</li>
        <li><b>Rima</b>: palavras que terminam com o mesmo som. Aqui os versos rimam em pares: ${M.RHYMES.map(r => `<i>${r[2]}</i>`).join(', ')}.</li>
        <li><b>Ritmo</b>: a batida que você ouve ao ler em voz alta. Marque o ritmo: “I <b>have</b> a <b>lit</b>tle <b>sha</b>dow.” Uma batida constante se chama <b>metro</b>.</li>
      </ul>
      <p>Ao escrever sobre um poema, diga <b>estrofe</b> e <b>verso</b>, não parágrafo e frase: “In stanza 2, line 3, the shadow shoots up.”</p>`,
    cam: cam('stanza', 10, { az: 6, el: 4, dx: -1.2, dy: 0.2 }), lit: 'stPoem', look: {}, scene: 'stanza',
    fig: "Duas estrofes, quatro rimas",
  },
  {
    kicker: "3.2 · 4º–5º anos", title: "Comparações e metáforas", sub: "dizer que uma coisa é como outra",
    body: `
      <p class="lede">Uma <b>comparação</b> (simile) junta duas coisas diferentes usando <b>like</b> ou <b>as</b>. Uma <b>metáfora</b> junta as duas sem essas palavras: ela diz que uma coisa <i>é</i> outra.</p>
      ${quote(S.line, "Stevenson, “My Shadow,” stanza 2, line 3")}
      <p>A sombra é comparada a ${S.comp}. Nem todo traço de uma bola serve para uma sombra. Só passam os que fazem sentido:</p>
      ${rows(["traço da bola", "serve para a sombra?"], S.traits.map(([t, f]) => [t, f ? 'yes' : 'no']))}
      ${quote(M.METAPHOR.line, "uma metáfora, escrita para o Atlas")}
      <p>O corredor não é de verdade um rio. Ele estava ${M.METAPHOR.carries}.</p>`,
    cam: cam('simile', 10.5, { az: 6, el: 6, dy: 0.2 }), lit: 'smTraits', look: {}, scene: 'simile',
    fig: "O que passa em uma comparação",
  },
  {
    kicker: "3.3 · 4º–5º anos", title: "Personificação e hipérbole", sub: "dar vida às coisas e exagerar a verdade",
    body: `
      <p class="lede">A <b>personificação</b> dá ações ou sentimentos humanos a algo que não é uma pessoa.</p>
      ${quote(M.PERS.line, "escrita para o Atlas")}
      <p>Carros não tossem, não gemem nem se recusam de verdade. Essas ações humanas fazem você ouvir um carro velho se esforçando e imaginá-lo lutando para subir o morro.</p>
      <p>A <b>hipérbole</b> é um exagero enorme que ninguém deve levar a sério. “${M.HYPER.line}” quer dizer ${M.HYPER.means}.</p>
      <p>As duas são tipos de <b>linguagem figurada</b>: palavras que querem dizer mais do que, ou algo diferente do que, dizem literalmente.</p>`,
    cam: cam('pers', 9, { az: -8, el: 6, dx: 0.4, dy: 0 }), lit: 'psHuman', look: {}, scene: 'pers',
    fig: "Um carro que age como uma pessoa",
  },
  {
    kicker: "3.4 · 4º–5º anos", title: "Expressões idiomáticas, ditados e provérbios", sub: "ditos que não querem dizer o que dizem",
    body: `
      <p class="lede">Uma <b>expressão idiomática</b> (idiom) é um dito cujo sentido é diferente do das suas palavras. Ditados e provérbios são ditos antigos que dão conselhos.</p>
      ${rows(['saying', 'kind', "o que as palavras dizem", "significa"], M.IDIOMS.map(i => [i.say, i.kind, i.literal, i.means]))}
      <p>Na figura, o ponteiro vai da imagem que as palavras formam até o que o dito significa. Quando uma frase não faz sentido palavra por palavra, pergunte se é uma expressão idiomática.</p>`,
    cam: cam('idiom', 12.5, { az: 6, el: 4, dx: 0.6 }), lit: 'idMeaning', look: {}, scene: 'idiom',
    fig: "Das palavras ao sentido",
  },
  {
    kicker: "3.5 · 4º ano", title: "Teatro", sub: "histórias escritas para serem encenadas",
    body: `
      <p class="lede">Um <b>texto teatral</b>, ou peça, é uma história contada por atores num palco. Ele é escrito como um <b>roteiro</b> (script).</p>
      ${quote(script, "“The Lost Mitten”, escrita para o Atlas")}
      <ul class="rules">
        <li>O <b>elenco</b> de personagens lista quem está na peça.</li>
        <li>O <b>cenário</b> diz onde e quando a cena acontece.</li>
        <li>O <b>diálogo</b> é o que os personagens dizem. Cada fala começa com o nome de quem fala.</li>
        <li>As <b>rubricas</b>, entre parênteses e em itálico, dizem aos atores como se mover e falar. Elas não são lidas em voz alta.</li>
      </ul>
      <p>As peças são divididas em <b>atos</b> e <b>cenas</b>, em vez de capítulos.</p>`,
    cam: cam('stage', 12.5, { az: 8, el: 8, dx: -1.6, dy: -0.4 }), lit: 'drScript', look: {}, scene: 'stage',
    fig: "Um roteiro e o seu palco",
  },
  {
    kicker: "3.6 · 3º–5º anos", title: "Som e imagens", sub: "palavras que você pode ouvir, ver e sentir",
    body: `
      <p class="lede">Os escritores escolhem as palavras pelos sons e pelas imagens que elas põem na sua mente.</p>
      <ul class="rules">
        <li><b>Onomatopeia</b>: uma palavra que soa como aquilo que nomeia: ${M.SOUNDS.map(s => `<i>${s}</i>`).join(', ')}.</li>
        <li><b>Aliteração</b>: palavras próximas que começam com o mesmo som: “${M.ALLIT}”</li>
        <li><b>Imagens sensoriais</b>: palavras que falam aos sentidos.</li>
      </ul>
      ${rows(['sense', 'words'], M.IMAGERY)}
      <p>Pergunte o que cada escolha acrescenta. “Thunder grumbled” é um som e um clima ao mesmo tempo: uma tempestade que parece irritada.</p>`,
    cam: cam('sound', 13, { az: -6, el: 4, dx: 3.4 }), lit: 'snWord', look: {}, scene: 'sound',
    fig: "Uma palavra de som se espalhando",
  },
];

export const PLATES = {
  stPoem: { text: "Cada barra é um verso do poema, do tamanho do verso. Um espaço separa as estrofes.", facts: () => [['lines', String(M.LINES)], ['stanzas', String(M.STANZAS)]] },
  stRhymes: { text: "Cada ligação une dois versos que rimam.", facts: () => M.RHYMES.map(r => [`versos ${r[0] + 1} e ${r[1] + 1}`, r[2]]) },
  smComp: { text: `${S.comp}: aquilo com que a sombra é comparada.`, facts: () => [['comparison', S.comp]] },
  smMain: { text: `${S.main}: aquilo de que a comparação trata.`, facts: () => [["sujeito principal", S.main]] },
  smTraits: { text: "Os traços que combinam passam; os outros ficam para trás.", facts: () => S.traits.map(([t, f]) => [t, f ? "passa" : 'stays']) },
  psCar: { text: "O carro: não é uma pessoa.", facts: () => [['thing', M.PERS.thing]] },
  psHuman: { text: "As ações humanas que o escritor dá a ele.", facts: () => M.PERS.human.map((w, i) => [`action ${i + 1}`, w]) },
  idSaying: { text: "O dito, palavra por palavra.", facts: () => [['saying', M.IDIOMS[0].say]] },
  idLiteral: { text: "O que as palavras dizem literalmente.", facts: () => [['literal', M.IDIOMS[0].literal]] },
  idMeaning: { text: "O que o dito significa.", facts: () => [['meaning', M.IDIOMS[0].means]] },
  drScript: { text: "O roteiro, linha por linha. A linha vermelha é a que está sendo lida.", facts: s => [['now', M.SCRIPT[M.line5(s.c)][0]]] },
  drStage: { text: "Onde os atores encenam o roteiro.", facts: () => [['setting', "um pátio coberto de neve"]] },
  snWord: { text: "Uma palavra que soa como aquilo que nomeia.", facts: s => [['word', M.word6(s.c)]] },
  snRipples: { text: "O som, se espalhando.", facts: () => [['kind', 'onomatopoeia']] },
};
