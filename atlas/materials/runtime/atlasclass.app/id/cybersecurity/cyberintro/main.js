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
      case 'open': { const k = M.openAt(u(s, 'open')).k; return `jalur ${k + 1} dari ${M.AVENUES.length}
${M.AVENUES[k][2]}`; }
      case 'se': { const k = M.seAt(u(s, 'se')).k; return `saluran: ${M.CHANNELS[k][1]}
tujuan: ${M.ACTIONS[k].replace(' (elicitation)', '')}`; }
      case 'cues': { const c = M.CUES[M.cuesAt(u(s, 'cues')).k]; return `petunjuk ${M.CUES.indexOf(c) + 1} dari ${M.CUES.length}: ${c.kind}
baris ${c.lines.map(l => l + 1).join(', ')}`; }
      case 'impact': { const k = M.impactAt(u(s, 'impact')).k; return `dampak ${k + 1} dari ${M.IMPACTS.length}
${M.IMPACTS[k]}`; }
      case 'log': { const n = M.logAt(u(s, 'log')).n, seen = M.LOG.slice(0, n); return `entri dibaca ${n} dari ${M.LOG.length}
gagal dari ${M.ATTACK.ip}: ${seen.filter(e => e.ip === M.ATTACK.ip && !e.ok).length}`; }
      case 'dict': { const d = M.dictAt(u(s, 'dict')); return `kamus: ${M.DICT.length} kandidat
${d.open ? `cocok pada tebakan ${M.HIT + 1}: ${M.SECRET}` : d.guess >= 0 ? `tebakan ${d.guess + 1}: ${M.DICT[d.guess]}` : "menyusun kamus"}`; }
      case 'strength': return M.KINDS.map(k => `${k.name}: ${sci(k.count)}`).join('\n');
      case 'mfa': { const m = M.mfaAt(u(s, 'mfa')); return `${m.side ? 'owner' : 'adversary'}: kata sandi ${m.ok1 > 0.5 ? '✓' : '…'}
kode ${m.side ? (m.code > 0.95 ? '✓' : '…') : m.ask > 0.5 ? 'missing' : '…'}`; }
      case 'adv': { const a = M.advAt(u(s, 'adv')); return `${a.side ? "berkemampuan tinggi: sebuah zero day" : "berkemampuan rendah: kerentanan yang sudah dikenal"}\nmotive: ${M.MOTIVES[a.motive]}`; }
      case 'twin': return `tersambung: “${M.SSID.twin}”
dimaksud: “${M.SSID.real}”`;
      case 'jam': { const x = u(s, 'jam'), j = M.jamAt(x), p = M.lapPoint(x); return `jammer ${j.jam > 0.5 ? "aktif: denial of service" : 'off'}
beacon ${M.heard(p) ? 'heard' : "tidak terdengar"}`; }
      case 'vpn': return `terenkripsi: laptopmu ke ${M.VPN_HOPS[M.VPN_AT][1]}
terbaca: ${M.VPN_HOPS[M.VPN_AT][1]} aktif`;
      case 'clone': return `sampel suara ${M.VOICE_S} s
langkah ${M.cloneAt(u(s, 'clone')).k + 1} dari 3`;
      case 'llm': return `langkah ${M.llmAt(u(s, 'llm')).k + 1} dari ${M.LLM_STEPS.length}`;
      case 'review': { const r = M.reviewAt(u(s, 'review')); return `rekomendasi ${r.k + 1} dari ${M.RECS.length}
${r.check > 0.5 ? (M.RECS[r.k].ok ? 'approved' : 'rejected') : "sedang ditinjau"}`; }
      case 'triage': return `${M.EVENTS.toLocaleString('en-US')} kejadian per hari
${M.FLAGGED.toLocaleString('en-US')} ditandai sebagai peringatan`;
    }
    return '';
  },
});
