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
      case 'open': { const k = M.openAt(u(s, 'open')).k; return `via ${k + 1} de ${M.AVENUES.length}
${M.AVENUES[k][2]}`; }
      case 'se': { const k = M.seAt(u(s, 'se')).k; return `canal: ${M.CHANNELS[k][1]}
quer: ${M.ACTIONS[k].replace(' (elicitation)', '')}`; }
      case 'cues': { const c = M.CUES[M.cuesAt(u(s, 'cues')).k]; return `pista ${M.CUES.indexOf(c) + 1} de ${M.CUES.length}: ${c.kind}
linhas ${c.lines.map(l => l + 1).join(', ')}`; }
      case 'impact': { const k = M.impactAt(u(s, 'impact')).k; return `impacto ${k + 1} de ${M.IMPACTS.length}
${M.IMPACTS[k]}`; }
      case 'log': { const n = M.logAt(u(s, 'log')).n, seen = M.LOG.slice(0, n); return `entradas lidas ${n} de ${M.LOG.length}
falhas de ${M.ATTACK.ip}: ${seen.filter(e => e.ip === M.ATTACK.ip && !e.ok).length}`; }
      case 'dict': { const d = M.dictAt(u(s, 'dict')); return `dicionário: ${M.DICT.length} candidatos
${d.open ? `coincidência na tentativa ${M.HIT + 1}: ${M.SECRET}` : d.guess >= 0 ? `tentativa ${d.guess + 1}: ${M.DICT[d.guess]}` : "montando o dicionário"}`; }
      case 'strength': return M.KINDS.map(k => `${k.name}: ${sci(k.count)}`).join('\n');
      case 'mfa': { const m = M.mfaAt(u(s, 'mfa')); return `${m.side ? 'owner' : 'adversary'}: senha ${m.ok1 > 0.5 ? '✓' : '…'}
código ${m.side ? (m.code > 0.95 ? '✓' : '…') : m.ask > 0.5 ? 'missing' : '…'}`; }
      case 'adv': { const a = M.advAt(u(s, 'adv')); return `${a.side ? "alta habilidade: um zero day" : "baixa habilidade: uma vulnerabilidade conhecida"}\nmotive: ${M.MOTIVES[a.motive]}`; }
      case 'twin': return `conectou-se a: “${M.SSID.twin}”
queria: “${M.SSID.real}”`;
      case 'jam': { const x = u(s, 'jam'), j = M.jamAt(x), p = M.lapPoint(x); return `jammer ${j.jam > 0.5 ? "ativo: negação de serviço" : 'off'}
beacon ${M.heard(p) ? 'heard' : "não ouvida"}`; }
      case 'vpn': return `criptografado: do laptop até ${M.VPN_HOPS[M.VPN_AT][1]}
legível: ${M.VPN_HOPS[M.VPN_AT][1]} em diante`;
      case 'clone': return `amostras de voz ${M.VOICE_S} s
etapa ${M.cloneAt(u(s, 'clone')).k + 1} de 3`;
      case 'llm': return `passo ${M.llmAt(u(s, 'llm')).k + 1} de ${M.LLM_STEPS.length}`;
      case 'review': { const r = M.reviewAt(u(s, 'review')); return `recomendação ${r.k + 1} de ${M.RECS.length}
${r.check > 0.5 ? (M.RECS[r.k].ok ? 'approved' : 'rejected') : "em revisão"}`; }
      case 'triage': return `${M.EVENTS.toLocaleString('en-US')} eventos por dia
${M.FLAGGED.toLocaleString('en-US')} sinalizados como alertas`;
    }
    return '';
  },
});
