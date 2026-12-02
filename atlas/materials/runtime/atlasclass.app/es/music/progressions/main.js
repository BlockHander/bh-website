// Chapter 5: chord progressions and predominant function (IV and ii, vi, predominant sevenths, iii, cadences, six-four
// chords), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const { T } = M;
const sh = n => T.show(n, false);
const rn = s => s.replace(/o(?=\d|$)/, '°').replace(/64$/, '⁶₄').replace(/65$/, '⁶₅').replace(/6$/, '⁶');
// the chord sounding in a scene's progression: its numeral and its four voices
const now = (s, key, p, from = 0, span = 0.75) => { const k = M.colAt(s, key, p.chords.length, from, span).k; return k >= 0 ? `${rn(p.chords[k].rn)} · ${p.chords[k].n.map(sh).join(' ')}` : `${T.keyName(p.key)}: ${p.chords.map(c => rn(c.rn)).join(' – ')}`; };

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const a = M.phraseAt(s); return `${a.p.name}\nnow: ${a.j >= 0 ? rn(a.p.path[a.j][1]) : 'rest'}`; }
      case 'predom': return M.U(s, 'predom') < 0.5 ? `${now(s, 'predom', M.PREDOM, 0, 0.375)}
T – PD – PD – D – T` : `${now(s, 'predom', M.PREDOM_MINOR, 0.5, 0.375)}
T – PD – D – T`;
      case 'vi': return `${now(s, 'vi', M.VI)}\nbass: ${M.VI.chords.map(c => sh(c.n[3])).join(' – ')}`;
      case 'deceptive': return `${now(s, 'deceptive', M.DECEPTIVE)}
V → vi, no V → I`;
      case 'seventh': return `${now(s, 'seventh', M.SEVENTH)}
séptima: ${sh(M.SEVENTH.chords[1].n[M.SEV_VOICE])} sostenida, luego → ${sh(M.SEVENTH.chords[2].n[M.SEV_VOICE])}`;
      case 'mediant': return M.U(s, 'mediant') < 0.5 ? `${now(s, 'mediant', M.MEDIANT, 0, 0.375)}
iii: poco frecuente en modo mayor` : `${now(s, 'mediant', M.MEDIANT_MINOR, 0.5, 0.375)}
III = ${T.keyName(T.relative('a'))}`;
      case 'cadences': { const all = M.CADENCES.flatMap(c => c.p.chords.map(x => ({ ...x, name: c.name }))), k = M.colAt(s, 'cadences', all.length).k; return k >= 0 ? `${rn(all[k].rn)} · ${all[k].n.map(sh).join(' ')}
cadencia ${all[k].name}` : "plagal · semicadencia frigia · rota"; }
      case 'cad64': return M.U(s, 'cad64') < 0.5 ? `${now(s, 'cad64', M.CAD64, 0, 0.375)}\n${M.SUSP.map(x => `${x.fig}–${x.res}: ${sh(x.from)} → ${sh(x.to)}`).join(' · ')}` : `${now(s, 'cad64', M.RETAINED, 0.5, 0.375)}
la séptima sostenida hasta el acorde de cuarta y sexta`;
      case 'passing': return `${now(s, 'passing', M.PASSING)}\nbass: ${M.PASSING.chords.map(c => sh(c.n[3])).join(' – ')}`;
      case 'pedal': return `${now(s, 'pedal', M.PEDAL)}
bajo sostenido: ${sh(M.PEDAL.chords[0].n[3])}`;
      case 'arpeggiated': return `${now(s, 'arpeggiated', M.ARPEG)}\nbass: ${M.ARPEG.chords.map(c => sh(c.n[3])).join(' – ')}`;
    }
    return '';
  },
});
