// Chapter 5: mental and physical health, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => x.toFixed(1);

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: ['ssri', 'expo'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'gas': { const t = M.gasT(M.U(s, 'gas')), p = M.phaseAt(t), r = M.gasR(t); return `${p ? p.name.toLowerCase() : "antes del estresor"}
resistencia ${r > M.GAS.normal + 0.05 ? 'above' : r < M.GAS.normal - 0.05 ? 'below' : 'at'} normal`; }
      case 'stressors': return M.LIFE.map(i => `${M.SRRS[i].ev.toLowerCase()} ${M.SRRS[i].lcu}`).join(' · ') + `
unidades de cambio de vida (Holmes y Rahe, ${M.SRRS_N} sucesos)`;
      case 'coping': { const u = M.U(s, 'coping'); return `malestar ${Math.round(100 * M.distress(u))}% del máximo
${M.copeU(u).act > 0.5 ? "el afrontamiento funciona" : "llega el estresor"}`; }
      case 'strengths': { const n = Math.min(Math.floor(M.strengthCount(M.U(s, 'strengths'))), M.N_STRENGTHS); return `${n} de ${M.N_STRENGTHS} fortalezas
${M.VIRTUES.length} virtudes (VIA, 2004)`; }
      case 'bounce': return "funcionamiento tras un suceso adverso\nresiliencia · recuperación · crecimiento (ilustrativo)";
      case 'shelf': { const c = M.CATS[M.catAt(s).k]; return `${c.name}\n${M.DSM.ed}, ${M.DSM.year}`; }
      case 'ds': { const st = M.stressAt(M.U(s, 'ds')); return `estrés ${f1(st)}   umbral ${M.THRESH}
${M.crossed(st)} de ${M.DIATH.length} lo superan (hipotético)`; }
      case 'synapse': return page.look.ssri ? "serotonina: recaptación bloqueada\npermanece más tiempo en la sinapsis" : "dopamina: liberada, unida, recaptada\nla hipótesis de la dopamina";
      case 'mood': return `mes ${Math.floor(M.moodT(M.U(s, 'mood')))} de ${M.MOOD.T}
cursos ilustrativos`;
      case 'anxiety': { const t = M.anxT(M.U(s, 'anxiety')); return `minuto ${Math.floor(t)}: escapar ${Math.round(M.escape(t))}, quedarse ${Math.round(M.expose(t))}
calificaciones hipotéticas, 0–100`; }
      case 'clusters': { const p = M.PDS[M.pdAt(s).k]; return `Trastorno de la personalidad ${p.name}
${M.CLUSTERS[p.c].name}: ${M.CLUSTERS[p.c].kind}`; }
      case 'talk': return `${M.talkStep(M.U(s, 'talk'))}
terapia centrada en la persona (Rogers)`;
      case 'abc': { const p = M.abcU(M.U(s, 'abc')); return p.d < 0.5 ? "A → B irracional → C" : "D: rebatida → B racional → nueva C"; }
      case 'outcome': { const d = M.shiftAt(M.U(s, 'outcome')); return `tamaño del efecto ${d.toFixed(2)}: mejor que el ${Math.round(100 * M.cdf(d))}% sin tratamiento
Smith y Glass ${M.SG.year}: ${M.SG.d}, ${M.SG_PCT}%`; }
    }
    return '';
  },
});
