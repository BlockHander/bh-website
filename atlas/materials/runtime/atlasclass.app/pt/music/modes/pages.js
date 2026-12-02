// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Scales, steps, altered degrees, cadences and letters come from model.js (and ../theory.js); every score is
// drawn by ../score.js and plays. The examples are written for this book.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen, parseVoice } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const q = ns => ns.map(n => n + 'q').join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const N = M.NAME;
// a scale with its altered degrees marked red (the ! mark)
const marked = (tonic, m) => { const alt = new Set(M.altered(m).map(a => a.deg)); return T.scale(tonic, m).map((n, i) => `${n}w${alt.has(i % 7 + 1) ? '!' : ''}`).join(' '); };
const altWords = m => M.altered(m).map(a => `${a.dir > 0 ? 'raised' : 'lowered'} ${deg(a.deg)}`).join(' and ');
// phrases on a grand staff: melody over bass, the chords under each half-note onset, letters and cadences over the phrase
function phrases(ks, label, { bpm = 100 } = {}) {
  const mel = ks.map(k => M.PHRASES[k].mel).join(' | '), bass = ks.map(k => M.PHRASES[k].bass).join(' | '), ls = M.letters(ks);
  const on = src => { let t = 0; return parseVoice(src).filter(e => !e.bar).map(e => { const o = t; t += e.dur; return o; }); };
  const cols = [...new Set([...on(mel), ...on(bass)])].sort((a, b) => a - b), P = M.PHRASE_LEN;
  const chords = ks.flatMap(k => M.PHRASES[k].chords);
  const under = cols.map(t => t % 2 === 0 ? chords[t / 2] : '');
  const over = cols.map((t, i) => t % P === 0 ? ls[t / P] : (cols[i + 1] ?? Infinity) % P === 0 || i === cols.length - 1 ? M.cadence(ks[Math.floor(t / P)]) : '');
  return score({ key: M.KEY, time: '4/4', staves: [{ clef: 'treble', voices: [{ notes: mel }] }, { clef: 'bass', voices: [{ notes: bass }] }], under, over, play: true, bpm, label });
}

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Modos e forma", sub: "os sete modos; frases, períodos e as seções de uma peça",
    body: `
      <p class="lede">Toque as teclas brancas de C a C e você ouve uma escala maior. Toque as mesmas teclas de D a D e você ouve outra coisa: os semitons mudaram de lugar, então a escala tem outra forma e outro som.</p>
      <p>Essas sete escalas, uma de cada tecla branca, são os <b>modos</b>. A figura leva a tônica pelas teclas brancas: os semitons (azul) ficam entre E–F e B–C, mas caem entre graus diferentes de cada modo.</p>
      ${score({ clef: 'treble', notes: q(M.whiteScale('ionian')), under: ['1', '2', '3', '4', '5', '6', '7', '8'], play: true, bpm: 120, label: "C a C nas teclas brancas: C iônio, a escala maior" })}
      ${score({ clef: 'treble', notes: q(M.whiteScale('dorian')), under: ['1', '2', '3', '4', '5', '6', '7', '8'], play: true, bpm: 120, label: "D a D nas teclas brancas: D dórico" })}
      <p>A segunda metade do capítulo trata da <b>forma</b>: como as frases se relacionam entre si (as letras a, a′, b), como duas frases formam um <b>período</b> e os nomes das seções de uma peça inteira, da introdução à coda.</p>
      <p>O exame pergunta sobre ambos na música ouvida e na escrita. Pressione <b>Tocar</b> em cada exemplo e abra uma decomposição na figura para ouvi-la.</p>`,
    cam: { target: [ST.ladder - 0.6, 2.2, 0.6], az: -4, el: 20, dist: 66 }, lit: 'ladder', look: {}, scene: 'ladder',
    fig: "Sete tônicas, um conjunto de teclas",
  },
  {
    kicker: '8.1', title: "Os sete modos", sub: "iônio, dórico, frígio, lídio, mixolídio, eólio, lócrio",
    body: `
      <p class="lede">Um <b>modo</b> é uma escala de sete notas com seu próprio padrão de tons e semitons. Os sete modos são as sete maneiras de começar a escala das teclas brancas.</p>
      ${tbl(['mode', "teclas brancas", 'steps', 'third'], M.MODES.map(m => [N(m), `${M.WHITE[M.MODES.indexOf(m)]} to ${M.WHITE[M.MODES.indexOf(m)]}`, M.steps(M.whiteScale(m)).join(' '), M.family(m)]))}
      <p>Dois são familiares: o <b>iônio</b> é a escala maior e o <b>eólio</b> o menor natural. Todo modo tem exatamente dois semitons; o que muda é entre quais graus eles caem.</p>
      <p>Ouça os modos das teclas brancas um após o outro:</p>
      <p>${M.MODES.map(m => listen(q(M.whiteScale(m)), { bpm: 150, text: N(m) })).join(' ')}</p>
      <p>Qualquer modo pode começar em qualquer altura. Um modo em outra tônica usa as notas da escala maior em que ele é o mesmo grau: o dórico é a escala a partir de ${deg(2)} de uma tonalidade maior, então G dórico tem as notas de ${sh(M.parentMajor('G4', 'dorian') + '4')} maior (um bemol), e E mixolídio, a escala a partir de ${deg(5)}, as notas de ${sh(M.parentMajor('E4', 'mixolydian') + '4')} maior.</p>
      ${score({ clef: 'treble', notes: q(M.modeScale('G4', 'dorian')), play: true, bpm: 120, label: "G dórico: G A B bemol C D E F G" })}
      <p>Assim, uma armadura de clave sozinha não nomeia um modo: um bemol pode ser F maior, D menor, G dórico ou qualquer um dos outros. A tônica decide.</p>`,
    cam: { target: [ST.ladder - 0.2, 1.0, 2.6], az: 0, el: 34, dist: 50 }, lit: 'whitekeys', look: {}, scene: 'ladder',
    fig: "A tônica sobe; os semitons ficam",
  },
  {
    kicker: '8.1', title: "Modos com terça maior", sub: "iônio, lídio, mixolídio, em comparação com a escala maior",
    body: `
      <p class="lede">Três modos têm uma terça maior acima da tônica, então soam maiores. Cada um é mais fácil de aprender como a escala maior com no máximo um grau alterado.</p>
      ${tbl(['mode', "comparado com o maior", `on ${sh(M.BRIGHT.tonic)}`], M.BRIGHT.modes.map(m => [N(m), M.altered(m).length ? altWords(m) : "o mesmo", T.scale(M.BRIGHT.tonic, m).slice(0, 7).map(sh).join(' ')]))}
      <p>O <b>lídio</b> eleva ${deg(4)}: da tônica até ${deg(4)} há uma quarta aumentada, um som brilhante e flutuante.</p>
      ${score({ clef: 'treble', notes: marked(M.BRIGHT.tonic, 'lydian'), play: true, bpm: 120, label: "C lídio com seu quarto grau elevado, F sustenido, em vermelho" })}
      <p>O <b>mixolídio</b> abaixa ${deg(7)}: não há sensível, e o acorde sobre a sétima abaixada (♭VII) muitas vezes vai direto a I, um som comum no folclore e no rock.</p>
      ${score({ clef: 'treble', notes: marked(M.BRIGHT.tonic, 'mixolydian'), play: true, bpm: 120, label: "C mixolídio com seu sétimo grau abaixado, B bemol, em vermelho" })}
      <p>Uma melodia em G mixolídio: ouça o F♮ onde G maior teria F♯.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "G4q B4q D5q B4q | C5q E5q D5q B4q | A4q F4q! G4q A4q | F4q! D4q G4h", play: true, bpm: 104, label: "Uma melodia em G mixolídio; seus F bequadros em vermelho" })}
      <p>Na figura, a pauta de cima é C maior e a de baixo o modo; o grau que difere está em vermelho, e a nota que ele substitui em azul.</p>`,
    cam: { target: [ST.bright - 0.8, 1.0, 0], az: -2, el: 6, dist: 62 }, lit: 'brightMode', look: {}, scene: 'bright',
    fig: "Lídio e mixolídio em comparação com o maior",
  },
  {
    kicker: '8.1', title: "Modos com terça menor", sub: "eólio, dórico, frígio, lócrio, em comparação com o menor natural",
    body: `
      <p class="lede">Quatro modos têm uma terça menor acima da tônica e soam menores. Compare cada um com a escala menor natural (eólio) sobre a mesma tônica.</p>
      ${tbl(['mode', "comparado com o menor natural", `on ${sh(M.DARK.tonic)}`], M.DARK.modes.map(m => [N(m), M.altered(m).length ? altWords(m) : "o mesmo", T.scale(M.DARK.tonic, m).slice(0, 7).map(sh).join(' ')]))}
      <p>O <b>dórico</b> eleva ${deg(6)}: uma escala menor com sexta maior, mais brilhante que o menor natural.</p>
      ${score({ clef: 'treble', notes: marked(M.DARK.tonic, 'dorian'), play: true, bpm: 120, label: "A dórico com seu sexto grau elevado, F sustenido, em vermelho" })}
      <p>O <b>frígio</b> abaixa ${deg(2)}: um semitom logo acima da tônica, um som sombrio ouvido em grande parte da música espanhola e flamenca.</p>
      ${score({ clef: 'treble', notes: marked(M.DARK.tonic, 'phrygian'), play: true, bpm: 120, label: "A frígio com seu segundo grau abaixado, B bemol, em vermelho" })}
      <p>O <b>lócrio</b> abaixa ${deg(2)} e ${deg(5)}. Sua tríade de tônica é diminuta, então é o modo menos estável e o mais raro na música real.</p>
      ${score({ clef: 'treble', notes: marked(M.DARK.tonic, 'locrian'), play: true, bpm: 120, label: "A lócrio com seus segundo e quinto graus abaixados, B bemol e E bemol, em vermelho" })}
      <p>Ordenados do mais brilhante ao mais sombrio, cada modo abaixa mais um grau: ${M.BY_BRIGHT.map(N).join(', ')}.</p>`,
    cam: { target: [ST.dark - 0.8, 1.0, 0], az: -2, el: 6, dist: 62 }, lit: 'darkMode', look: {}, scene: 'dark',
    fig: "Dórico, frígio, lócrio em comparação com o menor",
  },
  {
    kicker: '8.1', title: "Nomeando o modo de uma melodia", sub: "a tônica, a terça, o grau revelador",
    body: `
      <p class="lede">Para nomear o modo de uma passagem, ouvida ou escrita, encontre três coisas em ordem.</p>
      <ol>
        <li><b>A tônica.</b> A altura em que a melodia repousa: geralmente sua última nota, muitas vezes a primeira, e aquela a que ela volta sempre.</li>
        <li><b>A terça.</b> Uma terça maior acima da tônica indica iônio, lídio ou mixolídio; uma terça menor, eólio, dórico, frígio ou lócrio.</li>
        <li><b>O grau revelador.</b> Compare com o maior paralelo ou o menor natural: um ${deg(4)} elevado é lídio, um ${deg(7)} abaixado mixolídio, um ${deg(6)} elevado dórico, um ${deg(2)} abaixado frígio.</li>
      </ol>
      ${score({ clef: 'treble', time: '4/4', notes: M.FIND.notes.split(' ').map(t => t === '|' ? t : M.degOf(parseVoice(t)[0].notes[0], M.FIND.tonic) === 6 ? t + '!' : t).join(' '), under: M.FIND_NOTES.map(n => `${M.degOf(n, M.FIND.tonic)}`), play: true, bpm: 100, label: "Uma melodia sobre D com B bequadros em vermelho" })}
      <p>Esta melodia começa e termina em D, e D–F é uma terça menor: um modo menor. D menor natural teria B♭; aqui todo B é bequadro (vermelho), um ${deg(6)} elevado. O modo é D ${N(M.FIND_MODE[0])}.</p>
      <p>Cuidado com a armadura de clave: a música modal costuma ser escrita com a armadura da escala maior cujas notas ela usa, ou com a armadura maior ou menor usual da tônica e acidentes. De um jeito ou de outro, a tônica e os graus decidem, não a armadura.</p>
      ${score({ clef: 'treble', key: 'F', time: '3/4', notes: "G4q A4q Bb4q | D5h C5q | Bb4q A4q F4q | G4h.", play: true, bpm: 96, label: "Uma melodia com um bemol que se centra em G: G dórico" })}
      <p>Um bemol, mas a melodia se centra em G e termina nele, com B♭ (uma terça menor) e E♮ (um ${deg(6)} elevado contra G menor): G dórico.</p>`,
    cam: { target: [ST.find + 0.4, 1.6, 0], az: -2, el: 6, dist: 70 }, lit: 'melody', look: {}, scene: 'find',
    fig: "Encontre a final e depois a nota reveladora",
  },
  {
    kicker: '8.2', title: "Frases e suas letras", sub: "a a, a a′, a b",
    body: `
      <p class="lede">Uma <b>frase</b> é um pensamento musical que termina com uma cadência. Frases que soam parecidas tornam a música unificada e fácil de lembrar; frases que diferem lhe dão variedade e contraste.</p>
      <p>As frases são comparadas por suas melodias e nomeadas com letras minúsculas:</p>
      <ul>
        <li><b>a a</b>: uma frase e sua repetição literal.</li>
        <li><b>a a′</b> (“a linha”): uma frase e uma repetição variada, geralmente o mesmo início com um final alterado.</li>
        <li><b>a b</b>: duas frases melodicamente contrastantes.</li>
      </ul>
      ${phrases(M.ROW.slice(0, 2), "Frase a e depois a linha: o mesmo primeiro compasso, um final novo")}
      ${phrases(M.ROW.slice(2), "Frase b e depois a de novo")}
      <p>As quatro frases da figura são nomeadas ${M.ROW_L.map(l => `<i>${l}</i>`).join(' ')}. A frase 2 começa como a frase 1 mas termina de modo diferente, então é <i>a′</i>; a frase 3 tem uma nova melodia, <i>b</i>; a frase 4 repete exatamente a frase 1, então é <i>a</i> de novo.</p>
      <p>As letras descrevem a melodia. Duas frases podem compartilhar uma melodia mas terminar com cadências diferentes (a a′), ou compartilhar uma cadência e ainda assim ser a b.</p>`,
    cam: { target: [ST.letters, 0.6, 0], az: -2, el: 6, dist: 84 }, lit: 'ph1', look: {}, scene: 'letters',
    fig: "a, a′, b, a",
  },
  {
    kicker: '8.2', title: "O período", sub: "antecedente e consequente",
    body: `
      <p class="lede">Duas frases podem se combinar em um <b>período</b>: a primeira, o <b>antecedente</b>, termina com uma cadência inconclusiva; a segunda, o <b>consequente</b>, responde a ela com uma conclusiva.</p>
      <p>Como uma pergunta e sua resposta, o antecedente para em um som inacabado, mais frequentemente uma <b>semicadência</b> em V, e o consequente chega ao repouso com uma cadência autêntica, mais frequentemente uma <b>cadência autêntica perfeita</b>.</p>
      ${phrases(M.PARALLEL, "Um período em C maior: o antecedente termina em V, uma semicadência; o consequente termina em V7 para I, uma cadência autêntica perfeita")}
      <p>Aqui o antecedente termina em V (${M.PHRASES.a.chords.slice(-2).join('–')}): uma ${M.CAD_NAME[M.cadence('a')]}. O consequente termina ${M.PHRASES.a2.chords.slice(-2).join('–')} com ${deg(1)} na melodia: uma ${M.CAD_NAME[M.cadence('a2')]}. A segunda cadência é mais forte que a primeira, então as duas frases formam um período.</p>
      <p>O teste são as cadências. Se as duas frases terminam de forma conclusiva, ou a segunda termina de forma mais fraca que a primeira, as duas frases não formam um período.</p>
      <p>Na figura, cada frase traz sua cadência: azul para inconclusiva, vermelho para conclusiva.</p>`,
    cam: { target: [ST.period, 4.0, 0], az: -2, el: 6, dist: 58 }, lit: 'parallel', look: {}, scene: 'period',
    fig: "Pergunta e depois resposta",
  },
  {
    kicker: '8.2', title: "Períodos paralelos e contrastantes", sub: "compare os inícios",
    body: `
      <p class="lede">Um período é <b>paralelo</b> quando suas duas frases são melodicamente semelhantes e <b>contrastante</b> quando são melodicamente diferentes.</p>
      <ul>
        <li>Em um <b>período paralelo</b>, o consequente começa como o antecedente e depois muda para chegar a sua cadência mais forte: <i>a a′</i>.</li>
        <li>Em um <b>período contrastante</b>, o consequente tem uma melodia diferente: <i>a b</i>.</li>
      </ul>
      ${phrases(M.CONTRAST, "Um período contrastante: o consequente começa com uma nova melodia e termina com uma cadência autêntica perfeita")}
      <p>Este consequente começa em A e desce, onde o antecedente subia de E a C: uma nova melodia, então o período é ${M.periodKind(M.CONTRAST)}. Suas cadências são as mesmas do período paralelo: ${M.cadence('a')} e depois ${M.cadence('b')}.</p>
      <p>Ouça o primeiro compasso ou os dois primeiros de cada frase: se o consequente começa com a melodia do antecedente, o período é paralelo. Os finais serão diferentes de qualquer modo, porque as cadências precisam ser.</p>`,
    cam: { target: [ST.period, -0.6, 0], az: -2, el: 6, dist: 70 }, lit: 'contrasting', look: {}, scene: 'period',
    fig: "Paralelo em cima, contrastante embaixo",
  },
  {
    kicker: '8.2', title: "Grupos de frases e períodos duplos", sub: "quando as frases pertencem ao mesmo conjunto mas não formam um período",
    body: `
      <p class="lede">Nem todo par ou conjunto de frases é um período. Agrupamentos maiores são nomeados pelo mesmo teste, a força das cadências.</p>
      <ul>
        <li>Um <b>grupo de frases</b> são três ou mais frases que pertencem ao mesmo conjunto mas não se emparelham como antecedente e consequente: muitas vezes várias cadências inconclusivas antes de uma cadência conclusiva no final.</li>
        <li>Um <b>período duplo</b> são quatro frases em dois pares, em que a cadência que encerra a segunda frase é mais fraca que a que encerra a quarta: o todo é um período feito de metades de duas frases.</li>
        <li>Duas frases que terminam ambas de forma conclusiva são um <b>par de frases</b>, não um período: a primeira não faz uma pergunta.</li>
      </ul>
      ${phrases(M.GROUP, "Três frases: semicadência, semicadência, cadência autêntica perfeita")}
      <p>Estas três frases terminam com ${M.GROUP.map(k => M.cadence(k)).join(', ')}: dois finais inconclusivos e depois a única cadência conclusiva. São nomeadas ${M.GROUP_L.map(l => `<i>${l}</i>`).join(' ')} e juntas formam um grupo de frases.</p>
      <p>Os livros didáticos divergem em alguns desses nomes; o exame pede que você reconheça períodos (paralelos e contrastantes) e as letras a, a′, b.</p>`,
    cam: { target: [ST.group, 0.6, 0], az: -2, el: 6, dist: 74 }, lit: 'group', look: {}, scene: 'group',
    fig: "Três frases, uma conclusão",
  },
  {
    kicker: '8.3', title: "Seções de uma canção", sub: "introdução, estrofe, refrão, estribilho, interlúdio, ponte",
    body: `
      <p class="lede">As peças mais longas são construídas com seções, e as comuns têm nomes. No exame, esses nomes indicam um ponto em um trecho (“na ponte…”); você não será solicitado a nomear as seções por conta própria.</p>
      <ul>
        <li><b>Introdução</b>: a passagem de abertura antes do material principal, que define a tonalidade, o andamento e o clima.</li>
        <li><b>Estrofe</b>: uma seção cuja música volta com palavras novas a cada vez.</li>
        <li><b>Refrão</b>: uma seção que volta com a mesma música e as mesmas palavras, geralmente a ideia principal da canção.</li>
        <li><b>Estribilho</b>: uma ou duas linhas de texto e música que voltam ao final de cada estrofe; a palavra também é usada para um refrão inteiro.</li>
        <li><b>Interlúdio</b>: uma passagem entre seções principais, muitas vezes instrumental.</li>
        <li><b>Ponte</b>: uma seção contrastante, geralmente ouvida uma vez, que leva de volta ao material familiar.</li>
      </ul>
      ${score({ clef: 'treble', time: '4/4', key: 'G', notes: "D4q G4q G4q A4q | B4q A4q G4q E4q | D4q E4q G4q A4q | B4h A4h | B4q D5q D5q B4q | G4w", over: ['verse', ...Array(13).fill(''), 'refrain'], play: true, bpm: 104, label: "Uma estrofe terminando com um estribilho de dois compassos" })}
      <p>A canção da figura tem ${M.count(M.SONG, 'verse')} estrofes, ${M.count(M.SONG, 'chorus')} refrões (azul: a seção que volta), um interlúdio, uma ponte e uma coda, ${M.bars(M.SONG)} compassos no total; o bloco vermelho é a seção que está tocando.</p>`,
    cam: { target: [ST.form, 2.0, 0], az: -2, el: 6, dist: 82 }, lit: 'song', look: {}, scene: 'form',
    fig: "Uma canção, seção por seção",
  },
  {
    kicker: '8.3', title: "Coda e codetta", sub: "finais de uma seção e de uma peça",
    body: `
      <p class="lede">Duas seções encerram as coisas. Uma <b>coda</b> (italiano, “cauda”) encerra uma peça ou movimento inteiro; uma <b>codetta</b> (“caudinha”) encerra uma seção dentro dela.</p>
      <ul>
        <li>Uma <b>codetta</b> vem depois da cadência final de uma seção e a confirma, muitas vezes repetindo a cadência ou sustentando a tônica, antes da seção seguinte ou de uma repetição.</li>
        <li>Uma <b>coda</b> vem depois da última seção principal e da cadência estrutural final da peça. Pode ser alguns acordes ou uma passagem longa, mas não acrescenta nenhuma nova seção principal.</li>
      </ul>
      ${score({ key: M.KEY, time: '4/4', staves: [{ clef: 'treble', voices: [{ notes: `${M.PHRASES.a2.mel} | B4h C5h | B4h C5h | C5w` }] }, { clef: 'bass', voices: [{ notes: `${M.PHRASES.a2.bass} | G2h C3h | G2h C3h | C3w` }] }],
        under: ['I', '', '', '', 'V7', '', 'I', 'V', 'I', 'V', 'I', 'I'], over: ['', '', '', '', '', '', 'PAC', 'codetta'], play: true, bpm: 100, label: "Uma frase terminando com uma cadência autêntica perfeita e depois uma codetta que repete V para I" })}
      <p>A frase se fecha com uma cadência autêntica perfeita; os três compassos depois dela não acrescentam nada de novo, apenas repetem V–I e se acomodam na tônica: uma codetta.</p>
      <p>A linha do tempo de baixo na figura é uma peça em duas seções, ${M.PIECE.map(([n]) => n).join(', ')}: sua primeira seção A termina com uma codetta, e o retorno de A é seguido por uma coda, ${M.bars(M.PIECE)} compassos no total.</p>`,
    cam: { target: [ST.form, -2.6, 0], az: -2, el: 6, dist: 74 }, lit: 'piece', look: {}, scene: 'form',
    fig: "Uma codetta encerra uma seção; uma coda, a peça",
  },
];

const cmp = key => s => { const a = M.cmpAt(s, key); return [['mode', `${sh(a.C.tonic)} ${N(a.m)}`], ["comparado com", M.refName(a.m)], ["difere em", M.altText(a.m) || "nenhum grau"], ['notes', T.scale(a.C.tonic, a.m).slice(0, 7).map(sh).join(' ')]]; };
const ph = (ks, ls) => () => [...ks.map((k, i) => [`frase ${i + 1} (${ls[i]})`, M.CAD_NAME[M.cadence(k)]])];
export const PLATES = {
  whitekeys: { text: "As teclas brancas têm seus dois semitons em lugares fixos, E–F e B–C. Seja qual for a tecla que você chame de tônica, esses semitons ficam onde estão, então cada tecla inicial dá um padrão diferente de graus: um modo diferente.", facts: () => [["semitons", "E–F, B–C"], ["teclas brancas por oitava", '7']] },
  ladder: { text: "Oito teclas brancas a partir de cada tônica: C iônio, D dórico, E frígio, F lídio, G mixolídio, A eólio, B lócrio. Os graus mudam porque os semitons caem em graus diferentes.", facts: s => { const a = M.ladderAt(s); return [['mode', `${sh(a.sc[0])} ${N(a.m)}`], ['steps', M.steps(a.sc).join(' ')], ['third', a.m && M.family(a.m)]]; } },
  brightRef: { text: "C maior, a referência para os modos com terça maior: o iônio é idêntico, o lídio eleva 4̂, o mixolídio abaixa 7̂.", facts: () => [['notes', T.scale(M.BRIGHT.tonic, 'major').slice(0, 7).map(sh).join(' ')]] },
  brightMode: { text: "Um modo de terça maior sobre C, com o grau que difere de C maior em vermelho.", facts: cmp('bright') },
  darkRef: { text: "A menor natural (eólio), a referência para os modos com terça menor: o dórico eleva 6̂, o frígio abaixa 2̂, o lócrio abaixa 2̂ e 5̂.", facts: () => [['notes', T.scale(M.DARK.tonic, 'natural').slice(0, 7).map(sh).join(' ')]] },
  darkMode: { text: "Um modo de terça menor sobre A, com os graus que diferem de A menor natural em vermelho.", facts: cmp('dark') },
  melody: { text: "A melodia começa e termina em D (azul), sua terça é F (menor) e seu B é bequadro (vermelho), um 6̂ elevado contra D menor: D dórico.", facts: () => [['final', sh(M.FIND.tonic)], ['third', T.interval(M.FIND.tonic, 'F4').long], ["grau revelador", "B♮, 6̂ elevado"], ['mode', `D ${N(M.FIND_MODE[0])}`]] },
  ...Object.fromEntries(M.ROW.map((k, i) => [`ph${i}`, { text: "Uma frase, sua melodia desenhada como uma linha (mais alto é mais agudo) e sua cadência como a etiqueta no final. Sua letra compara sua melodia com as outras.", facts: () => [['letter', M.ROW_L[i]], ['cadence', M.CAD_NAME[M.cadence(k)]], ['chords', M.PHRASES[k].chords.join(' ')]] }])),
  parallel: { text: "Um período paralelo: o antecedente termina com uma semicadência, o consequente começa do mesmo modo e termina com uma cadência autêntica perfeita.", facts: ph(M.PARALLEL, M.letters(M.PARALLEL)) },
  contrasting: { text: "Um período contrastante: as mesmas cadências, mas o consequente tem uma nova melodia.", facts: ph(M.CONTRAST, M.letters(M.CONTRAST)) },
  group: { text: "Três frases que pertencem ao mesmo conjunto, com apenas a última cadência conclusiva: um grupo de frases, não um período.", facts: ph(M.GROUP, M.GROUP_L) },
  song: { text: "Uma forma de canção: introdução, estrofe e refrão duas vezes (um interlúdio entre elas), uma ponte, um último refrão e uma coda. Os refrões (azul) voltam com as mesmas palavras e música.", facts: s => { const a = M.sectionAt(M.SONG, M.U(s, 'form')); return [['now', M.SONG[a.i][0]], ['measures', `${M.SONG[a.i][1]}`], ['total', `${M.bars(M.SONG)} measures`]]; } },
  piece: { text: "Uma peça em duas seções: A, encerrada por uma codetta; um B contrastante; A de novo, encerrada por uma coda que termina a peça.", facts: s => { const a = M.sectionAt(M.PIECE, M.U(s, 'form')); return [['now', M.PIECE[a.i][0]], ['measures', `${M.PIECE[a.i][1]}`], ['total', `${M.bars(M.PIECE)} measures`]]; } },
};
