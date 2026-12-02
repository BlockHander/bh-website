// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Sections, chords and dates come from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Estilos musicais e forma", sub: "como uma peça é construída e de onde vem seu estilo",
    body: `
      <p class="lede">A <b>forma</b> é o plano de uma peça musical: suas seções e a ordem em que aparecem.</p>
      <p>Os músicos nomeiam as seções com letras. A mesma música recebe a mesma letra; música nova recebe a letra seguinte. “Twinkle, Twinkle” tem três seções:</p>
      ${tbl(['section', 'words'], M.TW_FORM.map(l => [l, M.TW_WORDS[l]]))}
      <p>Então sua forma é <b>${M.TW_FORM.join(' ')}</b>. A volta do A no fim dá a sensação de que a peça está completa.</p>
      ${listen(M.tokens(M.TW_FORM), { bpm: 140, text: "A B A" })}
      <p>Ouvir a forma é ouvir a <b>repetição</b> (algo volta) e o <b>contraste</b> (algo novo). Este capítulo vai das formas curtas às canções inteiras e depois aos estilos de música ao longo da história.</p>`,
    cam: cam('open', 52, { dy: 2.4 }), lit: 'twinkleForm', look: {}, scene: 'open',
    fig: "“Twinkle” como A B A",
  },
  {
    kicker: '8.1', title: "Forma binária e ternária", sub: "A B e A B A",
    body: `
      <p class="lede">As duas formas mais simples têm duas ou três seções.</p>
      ${tbl(['form', 'letters', "o que acontece"], M.FORMS.map(([n, ls, d]) => [n, ls.join(' '), d]))}
      <p>A forma <b>binária</b> parece uma pergunta e uma resposta. Cada seção costuma ser repetida: A A B B.</p>
      <p>A forma <b>ternária</b> é como um sanduíche: o B contrastante fica entre duas fatias de A. Muitas canções de ninar, minuetos e baladas pop são ternários.</p>
      <p>Para distinguir uma da outra, ouça o final: a música do início volta?</p>`,
    cam: cam('binary', 40, { dy: 3.2 }), lit: 'f_ternary', look: {}, scene: 'binary',
    fig: "Binária e ternária",
  },
  {
    kicker: '8.2', title: "Rondó, e tema e variações", sub: "um tema que volta, um tema que muda",
    body: `
      <p class="lede">Duas formas mais longas são construídas em torno de um tema principal.</p>
      ${tbl(['form', 'letters', "o que acontece"], M.LONG.map(([n, ls, d]) => [n, ls.join(' '), d]))}
      <p>Num <b>rondó</b>, o A é o tema, parecido com um refrão, ao qual você sempre volta para casa; o B e o C são passeios laterais.</p>
      <p>Em <b>tema e variações</b>, o tema é apresentado e depois repetido com mudanças: novos ritmos, enfeites, um tom menor, um novo instrumento. Você ainda reconhece a melodia por baixo. Mozart escreveu doze variações sobre a melodia de “Twinkle, Twinkle” (K. 265, por volta de 1781–82).</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${M.TW.A.split(' | ').slice(0, 2).join(' | ')}`, play: true, bpm: 120, label: "O tema, primeira frase" })}
      ${score({ clef: 'treble', time: '4/4', notes: `${M.VARIATION.split(' | ').slice(0, 2).join(' | ')}`, play: true, bpm: 120, label: "Uma variação em colcheias (escrita para este livro)" })}`,
    cam: cam('rondo', 56, { dy: 3.2 }), lit: 'variations', look: {}, scene: 'rondo',
    fig: "Um rondó e uma série de variações",
  },
  {
    kicker: '8.3', title: "Estrofe e refrão", sub: "a forma da maioria das canções populares",
    body: `
      <p class="lede">A maioria das canções de pop, rock, country e hip-hop usa a <b>forma estrofe–refrão</b>.</p>
      ${tbl(['section', "o que é"], Object.entries(M.KINDS).map(([, d]) => d.split(': ')))}
      <p>Uma ordem típica: ${M.SONG.map(s => s[0]).join(', ')}. O refrão aparece ${M.choruses} vezes, então é a parte que todo mundo lembra e canta junto.</p>
      <p>As estrofes compartilham a música, mas contam a história com letra nova. A ponte dá contraste, para o último refrão parecer novo. Em letras, esta canção é ${M.SONG.map(s => s[1] === 'V' ? 'A' : s[1] === 'C' ? 'B' : s[1] === 'B' ? 'C' : '').filter(Boolean).join(' ')}, sem contar a introdução e o final.</p>`,
    cam: cam('song', 66, { dy: 2.6 }), lit: 'songForm', look: {}, scene: 'song',
    fig: "Uma canção com estrofe e refrão",
  },
  {
    kicker: '8.4', title: "O blues de 12 compassos", sub: "um padrão de acordes por trás de milhares de canções",
    body: `
      <p class="lede">O <b>blues</b> nasceu de canções de trabalho e de espirituais afro-americanos no Sul dos Estados Unidos, no fim dos anos 1800 e começo dos anos 1900. Sua forma mais famosa é o <b>blues de 12 compassos</b>: doze compassos com apenas três acordes.</p>
      ${tbl(['line', 'bars', 'chords'], [0, 1, 2].map(r => [`${r + 1}`, `${r * 4 + 1}–${r * 4 + 4}`, M.BLUES.slice(r * 4, r * 4 + 4).join(' ')]))}
      <p>Dos ${M.BLUES.length} compassos, o I ocupa ${M.bars('I')}, o IV ocupa ${M.bars('IV')} e o V ocupa ${M.bars('V')}. A letra também costuma seguir as linhas: uma linha é cantada, repetida e depois respondida.</p>
      <p>O jazz, o rock and roll e o rhythm and blues nasceram dele; as primeiras canções de rock and roll usavam o padrão de 12 compassos várias vezes.</p>
      ${listen(M.bluesTokens(), { bpm: 160, text: "O blues de 12 compassos em C" })}`,
    cam: cam('blues', 54, { dy: 4.6 }), lit: 'blues', look: {}, scene: 'blues',
    fig: "Doze compassos, três acordes",
  },
  {
    kicker: '8.5', title: "Estilos ao longo do tempo", sub: "épocas e gêneros",
    body: `
      <p class="lede">Um <b>estilo</b> ou <b>gênero</b> é uma família de música que compartilha características: seus instrumentos, ritmos, formas e as pessoas para quem foi feita.</p>
      ${tbl(["época da música erudita ocidental", 'about', 'composers'], M.ERAS.map(([n, a, b, w]) => [n, `${a}–${b === 2000 ? 'today' : b}`, w]))}
      ${tbl(["estilo popular", "tomou forma", 'where'], M.GENRES.map(([n, y, p]) => [n, n === 'the blues' ? "fim dos anos 1800–começo dos anos 1900" : n === 'jazz' ? "começo dos anos 1900" : `${Math.floor(y / 10) * 10}s`, p]))}
      <p>Toda cultura também tem as suas tradições: as orquestras de gamelão, com gongos, na Indonésia, o mariachi no México, os tambores falantes da África Ocidental. Quando você encontrar uma música desconhecida, pergunte: quem a fez, para que ocasião e que instrumentos, ritmos e formas ela usa?</p>`,
    cam: cam('eras', 76, { dy: 2.2 }), lit: 'genres', look: {}, scene: 'eras',
    fig: "Épocas e gêneros",
  },
];

export const PLATES = {
  twinkleForm: { text: "“Twinkle, Twinkle” em seções.", facts: () => [['form', M.TW_FORM.join(' ')], ['sections', `${M.TW_FORM.length}`]] },
  ...Object.fromEntries(M.FORMS.map(([n, ls, d]) => [`f_${n}`, { text: `Forma ${n[0].toUpperCase() + n.slice(1)}: ${d}.`, facts: () => [['letters', ls.join(' ')]] }])),
  rondoForm: { text: "Forma rondó: o tema A volta entre seções novas.", facts: () => [['letters', M.RONDO.join(' ')], ["vezes em que o A é ouvido", `${M.RONDO.filter(l => l === 'A').length}`]] },
  variations: { text: "Tema e variações: o tema e depois versões modificadas dele.", facts: () => [['letters', M.VARS.join(' ')], ['variations', `${M.VARS.length - 1}`]] },
  songForm: { text: "Uma canção com estrofe e refrão, com suas seções desenhadas do tamanho que duram.", facts: s => { const [n, k] = M.SONG[M.songAt(s).k]; return [['now', n], ['is', M.KINDS[k].split(': ')[1]]]; } },
  blues: { text: "O blues de 12 compassos: três linhas de quatro compassos.", facts: s => { const k = M.barAt(s).k; return [['bar', `${k + 1} of ${M.BLUES.length}`], ['chord', M.BLUES[k]]]; } },
  eras: { text: "As épocas da música erudita ocidental, com datas aproximadas.", facts: () => M.ERAS.map(([n, a, b]) => [n, `${a}–${b === 2000 ? 'today' : b}`]) },
  genres: { text: "Quatro estilos populares, mais ou menos na época em que cada um tomou forma.", facts: () => M.GENRES.map(([n, , p]) => [n, p]) },
};
