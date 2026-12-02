// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every song and section comes from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
// a melody written as measures of four beats: barlines put back between the model's notes
const bars = src => { const out = []; let t = 0; for (const tok of src.split(' ')) { if (t && t % 4 === 0) out.push('|'); out.push(tok); t += { w: 4, h: 2, q: 1, e: 0.5 }[tok.at(-1)]; } return out.join(' '); };
const TW = M.PHRASES.map(p => p.play).join(' ');

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Forma musical", sub: "igual e diferente: repetição, AB, ABA, cânones",
    body: `
      <p class="lede">A <b>forma</b> é o plano de uma peça de música: quais partes são iguais e quais são diferentes.</p>
      <p>Damos nomes às partes com letras. A primeira parte é a <b>A</b>. Algo novo é a <b>B</b>. Quando a primeira parte volta, ela é <b>A</b> de novo.</p>
      <p>Escute o que volta. Ouvir uma parte que você conhece é como reencontrar um amigo.</p>
      <p>${listen(TW, { bpm: 140, text: "“Twinkle, Twinkle, Little Star”: A, B, A" })}</p>`,
    cam: cam('open', 32, { dy: 0.2, el: 8 }), lit: 'openA2', look: {}, scene: 'open',
    fig: "A, B, A",
  },
  {
    kicker: "8.1 · Educação Infantil ao 2º ano", title: "Igual e diferente", sub: "frases: sentenças musicais",
    body: `
      <p class="lede">Uma <b>frase</b> é uma sentença musical. Ela termina onde você respiraria.</p>
      <p>“Twinkle, Twinkle, Little Star” tem ${M.PHRASES.length} frases. Algumas são <b>iguais</b>. Outras são <b>diferentes</b>.</p>
      ${[0, 2, 4].map(i => score({ clef: 'treble', time: i ? null : '4/4', notes: bars(M.PHRASES[i].play + ' ' + M.PHRASES[i + 1].play), under: [M.PHRASES[i].kind, ...Array(6).fill(null), M.PHRASES[i + 1].kind, ...Array(6).fill(null)], play: true, bpm: 140, label: `Frases ${i + 1} e ${i + 2}, com as letras ${M.PHRASES[i].kind} e ${M.PHRASES[i + 1].kind}` })).join('')}
      <p>As frases ${M.PHRASES.findIndex(p => p.kind === 'c') + 1} e ${M.PHRASES.findLastIndex(p => p.kind === 'c') + 1} são iguais entre si. As duas últimas frases são iguais às duas primeiras.</p>
      <p>Na figura, as frases iguais têm contas da mesma cor. Contas mais altas são notas mais agudas.</p>`,
    cam: cam('same', 36, { dy: -0.3 }), lit: 'phrase4', look: {}, scene: 'same',
    fig: "Seis frases de “Twinkle, Twinkle”",
  },
  {
    kicker: "8.2 · 2º ao 3º ano", title: "Sinais de repetição", sub: "toque de novo",
    body: `
      <p class="lede">Um <b>sinal de repetição</b> diz para tocar uma parte de novo.</p>
      <p>É uma barra grossa e uma fina com dois pontos. Os pontos ficam virados para a música que se repete. Toque até o sinal de repetição do fim, volte ao sinal de repetição do começo e toque aquela parte mais uma vez.</p>
      <p>Na figura, o primeiro compasso de “Hot Cross Buns” fica entre sinais de repetição. Três compassos estão escritos, mas quatro são tocados.</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${M.HOT.m1} | ${M.HOT.m1} | ${M.HOT.m2} | ${M.HOT.m3}`, play: true, bpm: 110, label: "Hot Cross Buns escrita por inteiro: o primeiro compasso duas vezes, depois mais dois" })}
      <p>Um sinal de repetição evita escrever a mesma música duas vezes.</p>`,
    cam: cam('repeat', 44, { dy: 0.4 }), lit: 'repeats', look: {}, scene: 'repeat',
    fig: "Compasso 1, duas vezes",
  },
  {
    kicker: "8.3 · 2º ao 4º ano", title: "Forma AB", sub: "duas partes diferentes",
    body: `
      <p class="lede">Uma peça em <b>forma AB</b> tem duas partes, e elas são diferentes. Também se chama forma <b>binária</b>, de uma palavra que quer dizer dois.</p>
      <p>Aqui está uma melodia curta feita para esta página.</p>
      <p>${listen(M.AB.A, { bpm: 110, text: 'A' })} ${listen(M.AB.B, { bpm: 110, text: 'B' })} ${listen(`${M.AB.A} ${M.AB.B}`, { bpm: 110, text: "A, depois B" })}</p>
      <p>A parte A se move suavemente, em pulsos regulares, subindo e descendo as mesmas três notas. A parte B é diferente: notas mais rápidas que sobem mais alto.</p>
      <p>Escute a mudança. Uma parte nova pode ter notas novas, um ritmo novo ou um sentimento novo.</p>`,
    cam: cam('ab', 30), lit: 'sectionB', look: {}, scene: 'ab',
    fig: "A, depois B",
  },
  {
    kicker: "8.4 · 2º ao 4º ano", title: "Forma ABA", sub: "ir embora e voltar para casa",
    body: `
      <p class="lede">Na <b>forma ABA</b>, a primeira parte volta no final. Também se chama forma <b>ternária</b>, de uma palavra que quer dizer três.</p>
      <p>“Twinkle, Twinkle, Little Star” está em forma ABA.</p>
      <ul class="rules">
        <li><b>A</b>: “Twinkle, twinkle, little star, how I wonder what you are!”</li>
        <li><b>B</b>: “Up above the world so high, like a diamond in the sky.”</li>
        <li><b>A</b>: “Twinkle, twinkle, little star, how I wonder what you are!”</li>
      </ul>
      <p>${M.SECTIONS.map(([L, s], i) => listen(s, { bpm: 140, text: `${i + 1}: ${L}` })).join(' ')}</p>
      <p>ABA é como uma viagem: sair de casa, ir a um lugar novo e voltar para casa.</p>`,
    cam: cam('aba', 32, { dy: -0.5 }), lit: 'home', look: {}, scene: 'aba',
    fig: "Twinkle, Twinkle: A, B, A",
  },
  {
    kicker: "8.5 · 3º ao 5º ano", title: "Cânones", sub: "uma melodia, começando em momentos diferentes",
    body: `
      <p class="lede">Em um <b>cânone</b>, todos cantam a mesma melodia, mas começam em momentos diferentes.</p>
      <p>Em “Frère Jacques” (“Are You Sleeping?”), uma nova voz começa a cada ${M.ENTRY} compassos. Enquanto um grupo canta “Brother John,” o próximo está começando “Are you sleeping?”</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.FRERE.slice(0, 4).join(' | ') }] }, { clef: 'treble', voices: [{ notes: `rw | rw | ${M.FRERE.slice(0, 2).join(' | ')}` }] }], time: '4/4', label: "Os quatro primeiros compassos de Frère Jacques em cânone: a segunda voz fica em pausa por dois compassos, depois começa" })}
      <p>${listen(M.FRERE.join(' '), { bpm: 120, text: "Uma voz" })} ${listen([`${M.FRERE.join(' ')} rw rw`, `rw rw ${M.FRERE.join(' ')}`], { bpm: 120, text: "Duas vozes, em cânone" })}</p>
      <p>A melodia é escrita de modo que as suas partes se encaixam quando se sobrepõem. Com ${M.VOICES} vozes, a canção dura ${M.MEASURES} compassos em vez de ${M.FRERE.length}.</p>
      <p>“Row, Row, Row Your Boat” também é um cânone.</p>`,
    cam: cam('round', 38, { dx: -0.6, dy: 0.3 }), lit: 'roundhead', look: {}, scene: 'round',
    fig: "“Frère Jacques” a três vozes",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  openA: { text: "A primeira parte.", facts: () => [['letter', 'A']] },
  openB: { text: "Algo novo.", facts: () => [['letter', 'B']] },
  openA2: { text: "A primeira parte volta.", facts: () => [['letter', 'A'], ['form', 'ABA']] },
  ...Object.fromEntries(M.PHRASES.map((p, i) => [`phrase${i + 1}`, { text: `“${p.words}”`, facts: () => [['phrase', `${i + 1} of ${M.PHRASES.length}`], ["igual a", M.PHRASES.map((q, j) => j !== i && q.kind === p.kind ? `${j + 1}` : null).filter(Boolean).join(', ') || 'none']] }])),
  staff: { text: "“Hot Cross Buns”, com o primeiro compasso dentro de sinais de repetição.", facts: () => [['written', "3 compassos"], ['played', "4 compassos"]] },
  notes: { text: "Cada nota fica vermelha enquanto soa.", facts: s => [['beat', `${Math.min(Math.floor(M.beatNow(s.c)) + 1, M.PLAYED_BEATS)} of ${M.PLAYED_BEATS}`]] },
  repeats: { text: "Sinais de repetição de início e de fim: os pontos ficam virados para a música que se repete.", facts: () => [['repeat', "compasso 1"]] },
  playhead: { text: "Onde o músico está agora.", facts: s => { const w = M.whereHot(M.beatNow(s.c)); return [['measure', `${w.m}`], ["vez", `${w.pass}`]]; } },
  sectionA: { text: "A primeira ideia.", facts: () => [['beats', `${M.beats(M.AB.A)}`]] },
  sectionB: { text: "Uma ideia diferente.", facts: () => [['beats', `${M.beats(M.AB.B)}`]] },
  playhead3: { text: "Onde a música está agora.", facts: s => [['in', M.abAt(s.c) * (M.beats(M.AB.A) + M.beats(M.AB.B)) < M.beats(M.AB.A) ? 'A' : 'B']] },
  abaA: { text: "A: a primeira parte.", facts: () => [['phrases', "1 e 2"]] },
  abaB: { text: "B: a parte do meio, diferente.", facts: () => [['phrases', "3 e 4"]] },
  abaA2: { text: "A de novo: igual à primeira parte.", facts: () => [['phrases', "5 e 6"]] },
  home: { text: "A primeira parte volta no final.", facts: () => [['form', 'ABA'], ["também chamado", 'ternary']] },
  ...Object.fromEntries(Array.from({ length: M.VOICES }, (_, v) => [`voice${v + 1}`, { text: `Voz ${v + 1}.`, facts: s => { const m = M.voiceMeasure(v, M.roundAt(s.c)); return [["começa no compasso", `${M.ENTRY * v + 1}`], ['singing', m < 0 ? "ainda não" : m >= M.FRERE.length ? 'done' : `measure ${m + 1}`]]; } }])),
  roundhead: { text: "Palavras diferentes ao mesmo tempo, e elas se encaixam.", facts: s => [['measure', `${Math.min(Math.floor(M.roundAt(s.c)) + 1, M.MEASURES)} of ${M.MEASURES}`]] },
};
