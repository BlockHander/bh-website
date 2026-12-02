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
    kicker: "Capítulo 7", title: "Los instrumentos y sus sonidos", sub: "familias, timbre y dinámica",
    body: `
      <p class="lede">Una orquesta tiene ${M.FAMILIES.length} <b>familias</b> de instrumentos.</p>
      <ul class="rules">${M.FAMILIES.map(f => `<li><b>${f.name[0].toUpperCase() + f.name.slice(1)}</b>: ${f.how}</li>`).join('')}</ul>
      <p>Los instrumentos de una misma familia producen el sonido de la misma manera. Escucha a tres de ellos tocar la misma melodía.</p>
      <p>${listen(TUNE, { bpm: 100, timbre: 'strings', text: "Cuerdas" })} ${listen(up(TUNE, 1), { bpm: 100, timbre: 'flute', text: "Flauta" })} ${listen(TUNE, { bpm: 100, timbre: 'trumpet', text: "Trompeta" })}</p>`,
    cam: cam('open', 40, { dy: -0.6, el: 8 }), lit: 'brass', look: {}, scene: 'open',
    fig: "Cuatro familias, por turnos",
  },
  {
    kicker: "7.1 · Grados K–2", title: "El sonido es una vibración", sub: "todo sonido empieza con algo que vibra",
    body: `
      <p class="lede">Todo sonido empieza con algo que se sacude de un lado a otro, muy rápido. Esto se llama <b>vibrar</b>.</p>
      <p>Pulsa una cuerda y vibra. Golpea un tambor y su parche vibra.</p>
      <p>La vibración empuja el aire. Los empujones se extienden, como las ondas en un estanque, hasta llegar a tus oídos. Entonces oyes el sonido.</p>
      <p>Cuando la vibración se detiene, el sonido se detiene. Pon la mano extendida sobre un tambor para que deje de sonar.</p>`,
    cam: cam('vibrate', 40, { dx: -0.2, dy: -0.4 }), lit: 'string', look: {}, scene: 'vibrate',
    fig: "Una cuerda y un tambor, vibrando",
  },
  {
    kicker: "7.2 · Grados 2–4", title: "Cuerdas y alientos de madera", sub: "los instrumentos más grandes suenan más grave",
    body: `
      <p class="lede">La familia de las <b>cuerdas</b>: ${list(M.STRINGS.map(s => s.name))}. Los músicos frotan las cuerdas con un arco, o las pulsan.</p>
      <p>El más pequeño, el violín, toca las notas más agudas. El más grande, el contrabajo, toca las más graves. Los instrumentos más grandes tienen cuerdas más largas y gruesas, y suenan más grave.</p>
      <p>${listen(up("G4q B4q D5q G5h", 0), { bpm: 90, timbre: 'strings', text: "Agudo, como un violín" })} ${listen(up("G4q B4q D5q G5h", -2), { bpm: 90, timbre: 'strings', text: "Grave, como un contrabajo" })}</p>
      <p>Los <b>alientos de madera</b> producen sonido con aire que se sopla en un tubo. Al presionar las llaves o tapar los orificios cambia la nota.</p>
      <ul class="rules">${M.WOODWINDS.map(w => `<li><b>${w.name[0].toUpperCase() + w.name.slice(1)}</b>: ${w.reed}</li>`).join('')}</ul>
      <p>Una lengüeta es una tira delgada de caña que vibra cuando pasa el aire.</p>`,
    cam: cam('strings', 42, { dx: -0.4, dy: 0.2 }), lit: 'doublebass', look: {}, scene: 'strings',
    fig: "La familia del violín, del más pequeño al más grande",
  },
  {
    kicker: "7.3 · Grados 2–4", title: "Metales y percusión", sub: "labios que zumban; golpear, sacudir, raspar",
    body: `
      <p class="lede">Los músicos de los <b>metales</b> hacen zumbar los labios en una boquilla en forma de copa. El zumbido hace vibrar el aire dentro del tubo.</p>
      <p>La familia de los metales: ${list(M.BRASS)}. Los pistones, o la vara del trombón, hacen el tubo más largo o más corto. Un tubo más largo suena más grave.</p>
      <p>${listen('C4q E4q G4q C5h', { bpm: 100, timbre: 'trumpet', text: "Trompeta" })}</p>
      <p>Los instrumentos de <b>percusión</b> se tocan golpeándolos, sacudiéndolos o raspándolos: los tambores, el xilófono, el triángulo, las maracas.</p>
      <p>Algunos tocan notas con una altura clara, como el xilófono. Otros no tienen una altura clara, como el tambor redoblante. Llevan el pulso.</p>
      <p>${listen('C5q D5q E5q F5q G5h', { bpm: 100, timbre: 'piano', text: "Las barras de un xilófono, golpeadas una por una" })}</p>`,
    cam: cam('brass', 40, { dx: -0.7 }), lit: 'mallets', look: {}, scene: 'brass',
    fig: "Metales y percusión",
  },
  {
    kicker: "7.4 · Grados 3–5", title: "Timbre", sub: "color del sonido: por qué una flauta y una trompeta suenan diferente",
    body: `
      <p class="lede">El <b>timbre</b> es el color de un sonido. Es lo que hace que una flauta suene como una flauta.</p>
      <p>Toca la misma nota, ${M.TONE_NOTE}, en ${list(M.TIMBRES.map(t => t.name))}. La altura es la misma. El sonido no.</p>
      <p>${M.TIMBRES.map(t => listen(`${M.TONE_NOTE}w`, { bpm: 80, timbre: t.name, text: t.name[0].toUpperCase() + t.name.slice(1) })).join(' ')}</p>
      <p>La figura dibuja cada sonido como una onda. Los tres hacen vibrar el aire el mismo número de veces por segundo. Pero sus ondas tienen formas distintas. La onda de la flauta es suave. La de la trompeta tiene picos.</p>
      <p>Así también distingues las voces: cada persona tiene su propio timbre.</p>`,
    cam: cam('timbre', 33, { dy: -0.2 }), lit: 'wave', look: {}, scene: 'timbre',
    fig: "Una nota, tres timbres",
  },
  {
    kicker: "7.5 · Grados K–5", title: "Dinámica", sub: "fuerte y suave: piano, forte, crescendo",
    body: `
      <p class="lede">La <b>dinámica</b> indica qué tan fuerte o suave se toca. Los músicos usan palabras en italiano, escritas con letras.</p>
      <table class="data"><tr><th>signo</th><th>palabra</th><th>significa</th></tr>${M.DYN.map(([s, w, m]) => `<tr><td><b><i>${s}</i></b></td><td>${w}</td><td>${m}</td></tr>`).join('')}</table>
      ${score({ clef: 'treble', time: '4/4', notes: "{p} C4q E4q G4h | {f} C4q E4q G4h", play: true, bpm: 90, label: "Una melodía corta tocada piano (suave) y luego forte (fuerte)" })}
      <p>Un <b>crescendo</b> significa que el sonido sube poco a poco. Un <b>decrescendo</b> significa que baja. Se dibujan como cuñas, llamadas reguladores: una se abre y otra se cierra.</p>
      <p>${listen('{pp} C4q {p} E4q {mp} G4q {mf} C5q {f} E5q {ff} G5h', { bpm: 100, timbre: 'strings', text: "Crescendo" })} ${listen('{ff} G5q {f} E5q {mf} C5q {mp} G4q {p} E4q {pp} C4h', { bpm: 100, timbre: 'strings', text: "Decrescendo" })}</p>`,
    cam: cam('dynamics', 32, { dy: -0.3 }), lit: 'hairpins', look: {}, scene: 'dynamics',
    fig: "Sube el volumen y luego baja",
  },
];

// breakdowns, one per assembly in world.js
const fam = f => ({ text: `El ${f.name}: ${f.how}.`, facts: () => [['family', f.name]] });
export const PLATES = {
  ...Object.fromEntries(M.FAMILIES.map(f => [f.key, fam(f)])),
  string: { text: "Una cuerda pulsada vibra y luego se detiene poco a poco.", facts: s => [['plucks', `cada ${M.PLUCK} s`], ["balanceo ahora", `${Math.round(Math.abs(M.swing(s.c)) * 100)}%`]] },
  drum: { text: "El parche del tambor vibra cuando se golpea.", facts: () => [["lo toca", 'striking']] },
  waves: { text: "La vibración se extiende por el aire hasta tus oídos.", facts: () => [["viaja en", 'air']] },
  ...Object.fromEntries(M.STRINGS.map(k => [k.name.replace(' ', ''), { text: `${k.name}.`, facts: () => [['length', `unos ${k.cm} cm`], ["cuerda más grave", k.low]] }])),
  woodwinds2: { text: "Alientos de madera: aire que se sopla en un tubo.", facts: () => M.WOODWINDS.map(w => [w.name, w.reed])},
  brass2: { text: "Metales: labios que zumban, un tubo largo, una campana.", facts: () => [['family', M.BRASS.join(', ')]] },
  lips: { text: "Los labios zumban en la boquilla.", facts: () => [['makes', "hace vibrar el aire del tubo"]] },
  perc2: { text: "Percusión: se golpea, se sacude o se raspa.", facts: () => M.PERC.map(p => [p.name, `${p.how}${p.pitched ? ", altura clara" : ''}`]) },
  mallets: { text: "Una baqueta golpea, y la barra o el parche suena.", facts: () => [["un golpe cada", `${M.HIT} s`]] },
  board: { text: "Cómo se empuja el aire, dibujado a lo largo del tiempo.", facts: () => [['shown', "dos vibraciones"]] },
  wave: { text: "La misma nota tiene una forma de onda distinta en cada instrumento.", facts: s => [['instrument', M.TIMBRES[M.turn(s.c, 3)].name], ['note', M.TONE_NOTE]] },
  ...Object.fromEntries(M.TIMBRES.map(t => [t.name, { text: `${t.name[0].toUpperCase() + t.name.slice(1)}: su propio timbre.`, facts: () => [['note', M.TONE_NOTE]] }])),
  board5: { text: "El volumen, dibujado como la altura de la onda.", facts: () => [['taller', 'louder']] },
  ghost: { text: "Todo el pasaje: suave, más fuerte, lo más fuerte, más suave, suave.", facts: () => [['from', 'pp'], ['to', 'ff']] },
  now: { text: "La música hasta ahora.", facts: s => [['now', `${M.dynAt(s.c)[1]} (${M.dynAt(s.c)[0]})`]] },
  hairpins: { text: "Cuña que se abre: crescendo. Cuña que se cierra: decrescendo.", facts: () => [['crescendo', "cada vez más fuerte"], ['decrescendo', "cada vez más suave"]] },
};
