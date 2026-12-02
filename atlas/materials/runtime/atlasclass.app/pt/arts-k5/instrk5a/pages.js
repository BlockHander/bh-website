// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Families, sizes, notes and dynamics come from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const TUNE = "C4q C4q G4q G4q A4q A4q G4h";            // the opening of “Twinkle, Twinkle, Little Star” (traditional)
const up = (s, n) => s.replace(/([A-G])(\d)/g, (_, l, o) => l + (+o + n));   // the same tune n octaves higher or lower
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Instrumentos e seus sons", sub: "famílias, timbre e dinâmica",
    body: `
      <p class="lede">Uma orquestra tem ${M.FAMILIES.length} <b>famílias</b> de instrumentos.</p>
      <ul class="rules">${M.FAMILIES.map(f => `<li><b>${f.name[0].toUpperCase() + f.name.slice(1)}</b>: ${f.how}</li>`).join('')}</ul>
      <p>Os instrumentos de uma família produzem o som do mesmo jeito. Escute três deles tocando a mesma melodia.</p>
      <p>${listen(TUNE, { bpm: 100, timbre: 'strings', text: "Fios" })} ${listen(up(TUNE, 1), { bpm: 100, timbre: 'flute', text: "Flauta" })} ${listen(TUNE, { bpm: 100, timbre: 'trumpet', text: "Trompete" })}</p>`,
    cam: cam('open', 40, { dy: -0.6, el: 8 }), lit: 'brass', look: {}, scene: 'open',
    fig: "Quatro famílias se revezam",
  },
  {
    kicker: "7.1 · Educação Infantil ao 2º ano", title: "O som é uma vibração", sub: "todo som começa com algo vibrando",
    body: `
      <p class="lede">Todo som começa com algo que balança para a frente e para trás, muito depressa. Isso se chama <b>vibrar</b>.</p>
      <p>Belisque uma corda e ela vibra. Bata em um tambor e a pele dele vibra.</p>
      <p>A vibração empurra o ar. Os empurrões se espalham, como as ondas em um lago, até chegar aos seus ouvidos. Então você ouve o som.</p>
      <p>Quando a vibração para, o som para. Ponha a mão aberta sobre um tambor para ele parar de soar.</p>`,
    cam: cam('vibrate', 40, { dx: -0.2, dy: -0.4 }), lit: 'string', look: {}, scene: 'vibrate',
    fig: "Uma corda e um tambor, vibrando",
  },
  {
    kicker: "7.2 · 2º ao 4º ano", title: "Cordas e madeiras", sub: "instrumentos maiores tocam mais grave",
    body: `
      <p class="lede">A família das <b>cordas</b>: ${list(M.STRINGS.map(s => s.name))}. Os músicos passam um arco nas cordas ou as dedilham.</p>
      <p>O menor, o violino, toca as notas mais agudas. O maior, o contrabaixo, toca as mais graves. Os instrumentos maiores têm cordas mais longas e grossas, e soam mais grave.</p>
      <p>${listen(up("G4q B4q D5q G5h", 0), { bpm: 90, timbre: 'strings', text: "Agudo, como um violino" })} ${listen(up("G4q B4q D5q G5h", -2), { bpm: 90, timbre: 'strings', text: "Grave, como um contrabaixo" })}</p>
      <p>As <b>madeiras</b> produzem som com o ar soprado em um tubo. Apertar as chaves ou tapar os furos muda a nota.</p>
      <ul class="rules">${M.WOODWINDS.map(w => `<li><b>${w.name[0].toUpperCase() + w.name.slice(1)}</b>: ${w.reed}</li>`).join('')}</ul>
      <p>A palheta é uma lâmina fina de cana que vibra quando o ar passa por ela.</p>`,
    cam: cam('strings', 42, { dx: -0.4, dy: 0.2 }), lit: 'doublebass', look: {}, scene: 'strings',
    fig: "A família do violino, do menor ao maior",
  },
  {
    kicker: "7.3 · 2º ao 4º ano", title: "Metais e percussão", sub: "lábios vibrando; bater, sacudir, raspar",
    body: `
      <p class="lede">Os músicos dos <b>metais</b> fazem os lábios vibrarem em um bocal em forma de taça. A vibração faz o ar do tubo vibrar.</p>
      <p>A família dos metais: ${list(M.BRASS)}. Os pistões, ou a vara do trombone, deixam o tubo mais longo ou mais curto. Um tubo mais longo toca mais grave.</p>
      <p>${listen('C4q E4q G4q C5h', { bpm: 100, timbre: 'trumpet', text: "Trompete" })}</p>
      <p>Os instrumentos de <b>percussão</b> são tocados batendo, sacudindo ou raspando: tambores, o xilofone, o triângulo, os maracás.</p>
      <p>Alguns tocam notas de altura definida, como o xilofone. Outros não têm altura definida, como a caixa clara. Eles marcam o pulso.</p>
      <p>${listen('C5q D5q E5q F5q G5h', { bpm: 100, timbre: 'piano', text: "Lâminas de um xilofone, tocadas uma de cada vez" })}</p>`,
    cam: cam('brass', 40, { dx: -0.7 }), lit: 'mallets', look: {}, scene: 'brass',
    fig: "Metais e percussão",
  },
  {
    kicker: "7.4 · 3º ao 5º ano", title: "Timbre", sub: "a cor do som: por que uma flauta e um trompete soam diferentes",
    body: `
      <p class="lede">O <b>timbre</b> é a cor de um som. É o que faz uma flauta soar como uma flauta.</p>
      <p>Toque a mesma nota, ${M.TONE_NOTE}, em ${list(M.TIMBRES.map(t => t.name))}. A altura é a mesma. O som não é.</p>
      <p>${M.TIMBRES.map(t => listen(`${M.TONE_NOTE}w`, { bpm: 80, timbre: t.name, text: t.name[0].toUpperCase() + t.name.slice(1) })).join(' ')}</p>
      <p>A figura desenha cada som como uma onda. Os três fazem o ar vibrar o mesmo número de vezes por segundo. Mas as suas ondas têm formas diferentes. A onda da flauta é suave. A do trompete é cheia de altos e baixos.</p>
      <p>Você reconhece as vozes do mesmo jeito: a voz de cada pessoa tem o seu próprio timbre.</p>`,
    cam: cam('timbre', 33, { dy: -0.2 }), lit: 'wave', look: {}, scene: 'timbre',
    fig: "Uma nota, três timbres",
  },
  {
    kicker: "7.5 · Educação Infantil ao 5º ano", title: "Dinâmica", sub: "forte e fraco: piano, forte, crescendo",
    body: `
      <p class="lede">A <b>dinâmica</b> diz se é para tocar forte ou fraco. Os músicos usam palavras italianas, escritas com letras.</p>
      <table class="data"><tr><th>sinal</th><th>palavra</th><th>significa</th></tr>${M.DYN.map(([s, w, m]) => `<tr><td><b><i>${s}</i></b></td><td>${w}</td><td>${m}</td></tr>`).join('')}</table>
      ${score({ clef: 'treble', time: '4/4', notes: "{p} C4q E4q G4h | {f} C4q E4q G4h", play: true, bpm: 90, label: "Uma melodia curta tocada em piano (baixo), depois em forte (alto)" })}
      <p>Um <b>crescendo</b> quer dizer ficar mais forte aos poucos. Um <b>decrescendo</b> quer dizer ficar mais fraco. Eles são desenhados como cunhas: uma se abre, outra se fecha.</p>
      <p>${listen('{pp} C4q {p} E4q {mp} G4q {mf} C5q {f} E5q {ff} G5h', { bpm: 100, timbre: 'strings', text: "Crescendo" })} ${listen('{ff} G5q {f} E5q {mf} C5q {mp} G4q {p} E4q {pp} C4h', { bpm: 100, timbre: 'strings', text: "Decrescendo" })}</p>`,
    cam: cam('dynamics', 32, { dy: -0.3 }), lit: 'hairpins', look: {}, scene: 'dynamics',
    fig: "Ficando mais forte, depois mais fraco",
  },
];

// breakdowns, one per assembly in world.js
const fam = f => ({ text: `${f.name}: ${f.how}.`, facts: () => [['family', f.name]] });
export const PLATES = {
  ...Object.fromEntries(M.FAMILIES.map(f => [f.key, fam(f)])),
  string: { text: "Uma corda dedilhada vibra e depois para devagar.", facts: s => [['plucks', `a cada ${M.PLUCK} s`], ["oscilação agora", `${Math.round(Math.abs(M.swing(s.c)) * 100)}%`]] },
  drum: { text: "A pele do tambor vibra quando é batida.", facts: () => [["tocado por", 'striking']] },
  waves: { text: "A vibração se espalha pelo ar até os seus ouvidos.", facts: () => [["viaja em", 'air']] },
  ...Object.fromEntries(M.STRINGS.map(k => [k.name.replace(' ', ''), { text: `${k.name}.`, facts: () => [['length', `cerca de ${k.cm} cm`], ["corda mais grave", k.low]] }])),
  woodwinds2: { text: "Madeiras: ar soprado em um tubo.", facts: () => M.WOODWINDS.map(w => [w.name, w.reed])},
  brass2: { text: "Metais: lábios vibrando, um tubo longo, um pavilhão.", facts: () => [['family', M.BRASS.join(', ')]] },
  lips: { text: "Os lábios vibram no bocal.", facts: () => [['makes', "o ar do tubo vibrar"]] },
  perc2: { text: "Percussão: batida, sacudida ou raspada.", facts: () => M.PERC.map(p => [p.name, `${p.how}${p.pitched ? ", altura definida" : ''}`]) },
  mallets: { text: "Uma baqueta bate, e a lâmina ou a pele soa.", facts: () => [["uma batida a cada", `${M.HIT} s`]] },
  board: { text: "Como o ar é empurrado, desenhado ao longo do tempo.", facts: () => [['shown', "duas vibrações"]] },
  wave: { text: "A mesma nota tem uma forma de onda diferente em cada instrumento.", facts: s => [['instrument', M.TIMBRES[M.turn(s.c, 3)].name], ['note', M.TONE_NOTE]] },
  ...Object.fromEntries(M.TIMBRES.map(t => [t.name, { text: `${t.name[0].toUpperCase() + t.name.slice(1)}: seu próprio timbre.`, facts: () => [['note', M.TONE_NOTE]] }])),
  board5: { text: "A intensidade, desenhada como a altura da onda.", facts: () => [['taller', 'louder']] },
  ghost: { text: "A passagem inteira: suave, mais forte, o mais forte, mais suave, suave.", facts: () => [['from', 'pp'], ['to', 'ff']] },
  now: { text: "A música até agora.", facts: s => [['now', `${M.dynAt(s.c)[1]} (${M.dynAt(s.c)[0]})`]] },
  hairpins: { text: "Cunha que se abre: crescendo. Cunha que se fecha: decrescendo.", facts: () => [['crescendo', "ficando mais forte"], ['decrescendo', "ficando mais fraco"]] },
};
