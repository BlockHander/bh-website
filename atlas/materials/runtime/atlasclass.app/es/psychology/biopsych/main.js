// Chapter 1: biological bases of behavior, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const mv = v => `${v < 0 ? '−' : v > 0 ? '+' : ''}${Math.abs(Math.round(v))} mV`;
const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['cut'], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'neuron': { const t = Math.min(Math.max(M.tmsAt(M.U(s, 'neuron')), 0), M.T.span); return `${t.toFixed(1)} ms: ${mv(M.vAt(t))}
umbral ${mv(M.AP.thresh)} · reposo ${mv(M.AP.rest)}`; }
      case 'twins': return `genes compartidos: idénticos 100 %, fraternos 50 %, adoptivos 0 %
correlaciones hipotéticas`;
      case 'select': { const k = Math.max(M.selShown(M.U(s, 'select')), 1); return `generación ${k - 1}: ${M.SELN[k - 1]} de ${M.SEL.row} portan el rasgo (${pc(M.SELP[k - 1])})
hipotético: los portadores dejan el doble de descendientes`; }
      case 'tree': { const l = M.LEAVES[M.cycle(s, 'tree', M.LEAVES.length).k]; return M.pathTo(l).map(k => M.NS[k].name).join(' → '); }
      case 'heart': { const u = M.U(s, 'heart'); return `${Math.round(M.hrAt(u))} latidos por minuto
${M.hrPhase(u)} (hipotético)`; }
      case 'synapse': return M.synStep(M.U(s, 'synapse'));
      case 'drugs': return "agonista: imita · antagonista: bloquea\ninhibidor de la recaptación: lo mantiene en la hendidura";
      case 'hormones': { const g = M.GLANDS[M.cycle(s, 'hormones', M.GLANDS.length).k]; return `${g.name} → ${g.hormone}
hormonas: lentas, de alcance amplio, duraderas`; }
      case 'brain': { const cut = (page.look.cut || 0) > 0.5, a = cut ? M.INNER[M.cycle(s, 'brainIn', M.INNER.length).k] : M.CORTEX[M.cycle(s, 'brainCx', M.CORTEX.length).k]; return `${a.name}\n${a.does}`; }
      case 'split': { const p = M.splitU(M.U(s, 'split')); return `cuerpo calloso ${p.cut ? 'cut' : 'intact'}
${p.cut ? `no dice nada; la mano izquierda encuentra el objeto ${M.WORD}` : `dice “${M.WORD}”`}`; }
      case 'circadian': { const h = M.hourAt(M.U(s, 'circadian')); return `${M.clockStr(h)}
alerta ${pc(M.alertAt(h))} · melatonina ${pc(M.melAt(h))} (ilustrativo)`; }
      case 'hypno': { const h = M.nightH(M.U(s, 'hypno')), k = M.stageAt(h); return `${Math.floor(h)} h ${String(Math.floor((h % 1) * 60)).padStart(2, '0')} min: ${M.EEG[k].name}
${M.EEG[k].wave}`; }
      case 'thresh': { const u = M.U(s, 'thresh'), x = M.threshX(u), w = M.weberW(u); return `intensidad ${x.toFixed(1)}: detectado en ${Math.round(M.detect(x))} % de los ensayos
${Math.round(w)} g sostenidos: se nota un cambio de ${M.jnd(w).toFixed(1)} g`; }
      case 'eye': { const nm = M.nmAt(M.U(s, 'eye')); return `${Math.round(nm)} nm   ${M.CONES.map(c => `${c.key} ${pc(M.coneAt(c, nm))}`).join('  ')}
el cerebro lee la proporción de los tres`; }
      case 'cochlea': { const f = M.TONES[M.cycle(s, 'cochlea', M.TONES.length).k]; return `${f.toLocaleString('en-US')} Hz alcanza su máximo a ${pc(M.placeOf(f))} del camino del ápice a la base
rango auditivo ${M.HEAR[0]}–${M.HEAR[1].toLocaleString('en-US')} Hz`; }
      case 'gate': return M.gateU(M.U(s, 'gate')) < 0.5 ? "compuerta abierta\nlas señales de dolor llegan al cerebro" : "fibras del tacto activas: compuerta cerrada\npasan menos señales de dolor";
    }
    return '';
  },
});
