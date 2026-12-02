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
      case 'open': { const k = M.openAt(u(s, 'open')).k; return `jalan ${k + 1} daripada ${M.AVENUES.length}
${M.AVENUES[k][2]}`; }
      case 'se': { const k = M.seAt(u(s, 'se')).k; return `saluran: ${M.CHANNELS[k][1]}
ingin: ${M.ACTIONS[k].replace(' (elicitation)', '')}`; }
      case 'cues': { const c = M.CUES[M.cuesAt(u(s, 'cues')).k]; return `petunjuk ${M.CUES.indexOf(c) + 1} daripada ${M.CUES.length}: ${c.kind}
baris ${c.lines.map(l => l + 1).join(', ')}`; }
      case 'impact': { const k = M.impactAt(u(s, 'impact')).k; return `kesan ${k + 1} daripada ${M.IMPACTS.length}
${M.IMPACTS[k]}`; }
      case 'log': { const n = M.logAt(u(s, 'log')).n, seen = M.LOG.slice(0, n); return `entri dibaca ${n} daripada ${M.LOG.length}
gagal daripada ${M.ATTACK.ip}: ${seen.filter(e => e.ip === M.ATTACK.ip && !e.ok).length}`; }
      case 'dict': { const d = M.dictAt(u(s, 'dict')); return `kamus: ${M.DICT.length} calon
${d.open ? `padanan pada tekaan ${M.HIT + 1}: ${M.SECRET}` : d.guess >= 0 ? `tekaan ${d.guess + 1}: ${M.DICT[d.guess]}` : "membina kamus"}`; }
      case 'strength': return M.KINDS.map(k => `${k.name}: ${sci(k.count)}`).join('\n');
      case 'mfa': { const m = M.mfaAt(u(s, 'mfa')); return `${m.side ? 'owner' : 'adversary'}: kata laluan ${m.ok1 > 0.5 ? '✓' : '…'}
kod ${m.side ? (m.code > 0.95 ? '✓' : '…') : m.ask > 0.5 ? 'missing' : '…'}`; }
      case 'adv': { const a = M.advAt(u(s, 'adv')); return `${a.side ? "berkemahiran tinggi: zero day" : "berkemahiran rendah: kelemahan yang diketahui"}\nmotive: ${M.MOTIVES[a.motive]}`; }
      case 'twin': return `disertai: “${M.SSID.twin}”
sepatutnya: “${M.SSID.real}”`;
      case 'jam': { const x = u(s, 'jam'), j = M.jamAt(x), p = M.lapPoint(x); return `pengacau ${j.jam > 0.5 ? "hidup: penafian perkhidmatan" : 'off'}
beacon ${M.heard(p) ? 'heard' : "tidak didengar"}`; }
      case 'vpn': return `disulitkan: komputer riba anda ke ${M.VPN_HOPS[M.VPN_AT][1]}
boleh dibaca: ${M.VPN_HOPS[M.VPN_AT][1]} pada`;
      case 'clone': return `sampel suara ${M.VOICE_S} s
langkah ${M.cloneAt(u(s, 'clone')).k + 1} daripada 3`;
      case 'llm': return `langkah ${M.llmAt(u(s, 'llm')).k + 1} daripada ${M.LLM_STEPS.length}`;
      case 'review': { const r = M.reviewAt(u(s, 'review')); return `cadangan ${r.k + 1} daripada ${M.RECS.length}
${r.check > 0.5 ? (M.RECS[r.k].ok ? 'approved' : 'rejected') : "dalam semakan"}`; }
      case 'triage': return `${M.EVENTS.toLocaleString('en-US')} peristiwa sehari
${M.FLAGGED.toLocaleString('en-US')} dibenderakan sebagai amaran`;
    }
    return '';
  },
});
