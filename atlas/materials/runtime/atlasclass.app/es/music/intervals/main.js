// Chapter 2: music fundamentals II (minor keys, key relationships, intervals, transposition, timbre, melody, texture,
// rhythmic devices), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const { T } = M;
const sh = n => T.show(n, false);

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': { const a = M.openAt(s); return a.k > 0 ? `${T.show(M.OPEN_MEL[a.k - 1])} → ${T.show(M.OPEN_MEL[a.k])}\n${M.longIv(M.OPEN_IV[a.k - 1])}` : "D menor\nun bemol, C♯ elevada"; }
      case 'minor': { const a = M.minorAt(s), f = M.FORMS[a.f]; return `D ${f} menor
6̂ 7̂ hacia arriba: ${M.sixSeven(f).map(sh).join(' ')}`; }
      case 'relative': { const a = M.relAt(s), k = a.h ? M.REL_MINOR : M.REL_MAJOR; return `${T.keyName(k)} · ${M.sigText(k)}
tónica ${sh(M.REL_SCALES[a.h][0])}`; }
      case 'related': { const t = M.TARGETS[M.relatedAt(s).k], r = M.relation(M.HOME, t); return `D mayor → ${T.keyName(t)}
${r.d} cambio${r.d === 1 ? '' : 's'} de alteración: ${r.close ? 'closely' : 'distantly'} relacionada`; }
      case 'scales': { const o = M.OTHER[M.scalesAt(s).k]; return `${o.title} sobre C
${o.notes.length - 1} notas por octava`; }
      case 'ivl': { const v = M.IVL_SHOW[M.ivlAt(s).k]; return `${sh(M.IVL_LOW)}–${sh(v.hi)}: ${v.iv}
${M.letters(M.IVL_LOW, v.hi)} letras, ${M.halfSteps(M.IVL_LOW, v.hi)} semitonos`; }
      case 'conso': { const d = M.RESOLVE.flatMap(r => [r.from, r.to])[M.consoAt(s).k], iv = M.ivName(...d); return `${d.map(sh).join('–')}: ${iv}\n${M.CONSO.includes(iv) ? 'consonant' : 'dissonant'}`; }
      case 'invert': { const g = M.INV_STAGES[M.invAt(s).k]; return g.kind === 'invert' ? `${g.iv} ↔ ${g.inv}\n${T.ivl(g.iv).size} + ${T.ivl(g.inv).size} = 9` : `${g.iv} + octava = ${g.inv}
compuesto`; }
      case 'transpose': { const t = M.TRANSPOSERS[M.transposeAt(s).k]; return `${t.name}
escrita ${T.show(M.WRITTEN)}, suena ${T.show(t.sounds)}`; }
      case 'timbre': { const tb = M.TIMBRES[M.timbreAt(s).k]; return `${tb.name} (sintetizado)
${tb.p.length} armónicos`; }
      case 'melody': { const q = M.melodyAt(s), e = M.MEL.find(x => q >= x.t && q < x.t + x.d); return `${e ? T.show(e.n) : 'rest'}
registro ${T.show(M.MEL_LO)}–${T.show(M.MEL_HI)}: ${M.MEL_RANGE}`; }
      case 'mtrans': { const a = M.mtransAt(s); return `${T.keyName(a.h ? M.MT_KEY2 : M.MT_KEY)}\n${a.k >= 0 ? T.show((a.h ? M.MT_NOTES2 : M.MT_NOTES)[a.k]) : 'rest'}`; }
      case 'texture': { const x = M.TEXTURES[M.textureAt(s).k]; return `${x.name}\n${x.sub}`; }
      case 'devices': { const x = M.DEVICES[M.devicesAt(s).k]; return `${x.name}\n${x.sub.split(':')[0]}`; }
      case 'hemiola': return "dos compases de 3/4\nacentos: fuerte, débil";
      case 'irregular': return "pulsos de duración desigual\ny divisiones prestadas";
    }
    return '';
  },
});
