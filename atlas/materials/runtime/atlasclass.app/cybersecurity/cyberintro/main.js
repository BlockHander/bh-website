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
      case 'open': { const k = M.openAt(u(s, 'open')).k; return `avenue ${k + 1} of ${M.AVENUES.length}\n${M.AVENUES[k][2]}`; }
      case 'se': { const k = M.seAt(u(s, 'se')).k; return `channel: ${M.CHANNELS[k][1]}\nwants: ${M.ACTIONS[k].replace(' (elicitation)', '')}`; }
      case 'cues': { const c = M.CUES[M.cuesAt(u(s, 'cues')).k]; return `cue ${M.CUES.indexOf(c) + 1} of ${M.CUES.length}: ${c.kind}\nlines ${c.lines.map(l => l + 1).join(', ')}`; }
      case 'impact': { const k = M.impactAt(u(s, 'impact')).k; return `impact ${k + 1} of ${M.IMPACTS.length}\n${M.IMPACTS[k]}`; }
      case 'log': { const n = M.logAt(u(s, 'log')).n, seen = M.LOG.slice(0, n); return `entries read ${n} of ${M.LOG.length}\nfailed from ${M.ATTACK.ip}: ${seen.filter(e => e.ip === M.ATTACK.ip && !e.ok).length}`; }
      case 'dict': { const d = M.dictAt(u(s, 'dict')); return `dictionary: ${M.DICT.length} candidates\n${d.open ? `match on guess ${M.HIT + 1}: ${M.SECRET}` : d.guess >= 0 ? `guess ${d.guess + 1}: ${M.DICT[d.guess]}` : 'building the dictionary'}`; }
      case 'strength': return M.KINDS.map(k => `${k.name}: ${sci(k.count)}`).join('\n');
      case 'mfa': { const m = M.mfaAt(u(s, 'mfa')); return `${m.side ? 'owner' : 'adversary'}: password ${m.ok1 > 0.5 ? '✓' : '…'}\ncode ${m.side ? (m.code > 0.95 ? '✓' : '…') : m.ask > 0.5 ? 'missing' : '…'}`; }
      case 'adv': { const a = M.advAt(u(s, 'adv')); return `${a.side ? 'high-skilled: a zero day' : 'low-skilled: a known vulnerability'}\nmotive: ${M.MOTIVES[a.motive]}`; }
      case 'twin': return `joined: “${M.SSID.twin}”\nmeant: “${M.SSID.real}”`;
      case 'jam': { const x = u(s, 'jam'), j = M.jamAt(x), p = M.lapPoint(x); return `jammer ${j.jam > 0.5 ? 'on: denial of service' : 'off'}\nbeacon ${M.heard(p) ? 'heard' : 'not heard'}`; }
      case 'vpn': return `encrypted: your laptop to the ${M.VPN_HOPS[M.VPN_AT][1]}\nreadable: the ${M.VPN_HOPS[M.VPN_AT][1]} on`;
      case 'clone': return `voice samples ${M.VOICE_S} s\nstep ${M.cloneAt(u(s, 'clone')).k + 1} of 3`;
      case 'llm': return `step ${M.llmAt(u(s, 'llm')).k + 1} of ${M.LLM_STEPS.length}`;
      case 'review': { const r = M.reviewAt(u(s, 'review')); return `recommendation ${r.k + 1} of ${M.RECS.length}\n${r.check > 0.5 ? (M.RECS[r.k].ok ? 'approved' : 'rejected') : 'in review'}`; }
      case 'triage': return `${M.EVENTS.toLocaleString('en-US')} events a day\n${M.FLAGGED.toLocaleString('en-US')} flagged as alerts`;
    }
    return '';
  },
});
