// Chapter 1: introduction to security, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const u = (s, k) => M.U(s, k);
const sci = v => { const e = Math.floor(Math.log10(v)); return `${(v / 10 ** e).toFixed(1)} × 10^${e}`; };

startBook({
  no: 1, PAGES, PLATES, equations: false, clock0: 7.6,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': { const k = M.openAt(u(s, 'open')).k; return `vía ${k + 1} de ${M.AVENUES.length}
${M.AVENUES[k][2]}`; }
      case 'se': { const k = M.seAt(u(s, 'se')).k; return `canal: ${M.CHANNELS[k][1]}
quiere: ${M.ACTIONS[k].replace(' (elicitation)', '')}`; }
      case 'cues': { const c = M.CUES[M.cuesAt(u(s, 'cues')).k]; return `señal ${M.CUES.indexOf(c) + 1} de ${M.CUES.length}: ${c.kind}
líneas ${c.lines.map(l => l + 1).join(', ')}`; }
      case 'impact': { const k = M.impactAt(u(s, 'impact')).k; return `impacto ${k + 1} de ${M.IMPACTS.length}
${M.IMPACTS[k]}`; }
      case 'log': { const n = M.logAt(u(s, 'log')).n, seen = M.LOG.slice(0, n); return `entradas leídas ${n} de ${M.LOG.length}
fallidas desde ${M.ATTACK.ip}: ${seen.filter(e => e.ip === M.ATTACK.ip && !e.ok).length}`; }
      case 'dict': { const d = M.dictAt(u(s, 'dict')); return `diccionario: ${M.DICT.length} candidatas
${d.open ? `coincidencia en el intento ${M.HIT + 1}: ${M.SECRET}` : d.guess >= 0 ? `intento ${d.guess + 1}: ${M.DICT[d.guess]}` : "armando el diccionario"}`; }
      case 'strength': return M.KINDS.map(k => `${k.name}: ${sci(k.count)}`).join('\n');
      case 'mfa': { const m = M.mfaAt(u(s, 'mfa')); return `${m.side ? 'owner' : 'adversary'}: contraseña ${m.ok1 > 0.5 ? '✓' : '…'}
código ${m.side ? (m.code > 0.95 ? '✓' : '…') : m.ask > 0.5 ? 'missing' : '…'}`; }
      case 'adv': { const a = M.advAt(u(s, 'adv')); return `${a.side ? "alta habilidad: un día cero" : "baja habilidad: una vulnerabilidad conocida"}\nmotive: ${M.MOTIVES[a.motive]}`; }
      case 'twin': return `escrito: “${M.SSID.twin}”
se quería: “${M.SSID.real}”`;
      case 'jam': { const x = u(s, 'jam'), j = M.jamAt(x), p = M.lapPoint(x); return `inhibidor ${j.jam > 0.5 ? "encendido: denegación de servicio" : 'off'}
beacon ${M.heard(p) ? 'heard' : "no se oyó"}`; }
      case 'vpn': return `cifrado: tu laptop → ${M.VPN_HOPS[M.VPN_AT][1]}
legible: desde ${M.VPN_HOPS[M.VPN_AT][1]}`;
      case 'clone': return `muestras de voz ${M.VOICE_S} s
paso ${M.cloneAt(u(s, 'clone')).k + 1} de 3`;
      case 'llm': return `paso ${M.llmAt(u(s, 'llm')).k + 1} de ${M.LLM_STEPS.length}`;
      case 'review': { const r = M.reviewAt(u(s, 'review')); return `recomendación ${r.k + 1} de ${M.RECS.length}
${r.check > 0.5 ? (M.RECS[r.k].ok ? 'approved' : 'rejected') : "en revisión"}`; }
      case 'triage': return `${M.EVENTS.toLocaleString('en-US')} eventos al día
${M.FLAGGED.toLocaleString('en-US')} marcados como alertas`;
    }
    return '';
  },
});
