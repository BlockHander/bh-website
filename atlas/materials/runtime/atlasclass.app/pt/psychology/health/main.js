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
      case 'gas': { const t = M.gasT(M.U(s, 'gas')), p = M.phaseAt(t), r = M.gasR(t); return `${p ? p.name.toLowerCase() : "antes do estressor"}
resistência ${r > M.GAS.normal + 0.05 ? 'above' : r < M.GAS.normal - 0.05 ? 'below' : 'at'} normal`; }
      case 'stressors': return M.LIFE.map(i => `${M.SRRS[i].ev.toLowerCase()} ${M.SRRS[i].lcu}`).join(' · ') + `
unidades de mudança de vida (Holmes e Rahe, ${M.SRRS_N} eventos)`;
      case 'coping': { const u = M.U(s, 'coping'); return `sofrimento ${Math.round(100 * M.distress(u))}% do pico
${M.copeU(u).act > 0.5 ? "o enfrentamento está funcionando" : "o estressor chega"}`; }
      case 'strengths': { const n = Math.min(Math.floor(M.strengthCount(M.U(s, 'strengths'))), M.N_STRENGTHS); return `${n} de ${M.N_STRENGTHS} forças
${M.VIRTUES.length} virtudes (VIA, 2004)`; }
      case 'bounce': return "funcionamento após um evento adverso\nresiliência · recuperação · crescimento (ilustrativo)";
      case 'shelf': { const c = M.CATS[M.catAt(s).k]; return `${c.name}\n${M.DSM.ed}, ${M.DSM.year}`; }
      case 'ds': { const st = M.stressAt(M.U(s, 'ds')); return `estresse ${f1(st)}   limiar ${M.THRESH}
${M.crossed(st)} de ${M.DIATH.length} acima dele (hipotético)`; }
      case 'synapse': return page.look.ssri ? "serotonina: recaptação bloqueada\nela permanece mais tempo na sinapse" : "dopamina: liberada, ligada, recaptada\na hipótese dopaminérgica";
      case 'mood': return `mês ${Math.floor(M.moodT(M.U(s, 'mood')))} de ${M.MOOD.T}
cursos ilustrativos`;
      case 'anxiety': { const t = M.anxT(M.U(s, 'anxiety')); return `minuto ${Math.floor(t)}: fuga ${Math.round(M.escape(t))}, permanência ${Math.round(M.expose(t))}
notas hipotéticas, 0–100`; }
      case 'clusters': { const p = M.PDS[M.pdAt(s).k]; return `Transtorno da personalidade ${p.name}
${M.CLUSTERS[p.c].name}: ${M.CLUSTERS[p.c].kind}`; }
      case 'talk': return `${M.talkStep(M.U(s, 'talk'))}
terapia centrada na pessoa (Rogers)`;
      case 'abc': { const p = M.abcU(M.U(s, 'abc')); return p.d < 0.5 ? "A → B irracional → C" : "D: contestação → B racional → novo C"; }
      case 'outcome': { const d = M.shiftAt(M.U(s, 'outcome')); return `tamanho de efeito ${d.toFixed(2)}: melhor que ${Math.round(100 * M.cdf(d))}% dos não tratados
Smith e Glass ${M.SG.year}: ${M.SG.d}, ${M.SG_PCT}%`; }
    }
    return '';
  },
});
