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
      case 'open': { const k = M.openAt(u(s, 'open')).k; return `रास्ता ${M.AVENUES.length} में से ${k + 1}
${M.AVENUES[k][2]}`; }
      case 'se': { const k = M.seAt(u(s, 'se')).k; return `माध्यम: ${M.CHANNELS[k][1]}
चाहता है: ${M.ACTIONS[k].replace(' (elicitation)', '')}`; }
      case 'cues': { const c = M.CUES[M.cuesAt(u(s, 'cues')).k]; return `संकेत ${M.CUES.length} में से ${M.CUES.indexOf(c) + 1}: ${c.kind}
पंक्तियाँ ${c.lines.map(l => l + 1).join(', ')}`; }
      case 'impact': { const k = M.impactAt(u(s, 'impact')).k; return `प्रभाव ${M.IMPACTS.length} में से ${k + 1}
${M.IMPACTS[k]}`; }
      case 'log': { const n = M.logAt(u(s, 'log')).n, seen = M.LOG.slice(0, n); return `प्रविष्टियाँ पढ़ी गईं ${M.LOG.length} में से ${n}
${M.ATTACK.ip} से असफल: ${seen.filter(e => e.ip === M.ATTACK.ip && !e.ok).length}`; }
      case 'dict': { const d = M.dictAt(u(s, 'dict')); return `डिक्शनरी: ${M.DICT.length} उम्मीदवार
${d.open ? `अनुमान ${M.HIT + 1} पर मेल: ${M.SECRET}` : d.guess >= 0 ? `अनुमान ${d.guess + 1}: ${M.DICT[d.guess]}` : "डिक्शनरी बनाई जा रही है"}`; }
      case 'strength': return M.KINDS.map(k => `${k.name}: ${sci(k.count)}`).join('\n');
      case 'mfa': { const m = M.mfaAt(u(s, 'mfa')); return `${m.side ? 'owner' : 'adversary'}: पासवर्ड ${m.ok1 > 0.5 ? '✓' : '…'}
कोड ${m.side ? (m.code > 0.95 ? '✓' : '…') : m.ask > 0.5 ? 'missing' : '…'}`; }
      case 'adv': { const a = M.advAt(u(s, 'adv')); return `${a.side ? "उच्च कौशल: एक ज़ीरो डे (zero day)" : "कम कौशल: एक ज्ञात कमज़ोरी"}\nmotive: ${M.MOTIVES[a.motive]}`; }
      case 'twin': return `जुड़े: “${M.SSID.twin}”
अभिप्राय: “${M.SSID.real}”`;
      case 'jam': { const x = u(s, 'jam'), j = M.jamAt(x), p = M.lapPoint(x); return `जैमर ${j.jam > 0.5 ? "चालू: सेवा अवरोध (denial of service)" : 'off'}
बीकन ${M.heard(p) ? 'heard' : "सुनाई नहीं दिया"}`; }
      case 'vpn': return `एन्क्रिप्टेड: आपका लैपटॉप से ${M.VPN_HOPS[M.VPN_AT][1]} तक
पठनीय: ${M.VPN_HOPS[M.VPN_AT][1]} चालू`;
      case 'clone': return `आवाज़ के नमूने ${M.VOICE_S} s
चरण 3 में से ${M.cloneAt(u(s, 'clone')).k + 1}`;
      case 'llm': return `चरण ${M.llmAt(u(s, 'llm')).k + 1} / ${M.LLM_STEPS.length}`;
      case 'review': { const r = M.reviewAt(u(s, 'review')); return `सिफ़ारिश ${M.RECS.length} में से ${r.k + 1}
${r.check > 0.5 ? (M.RECS[r.k].ok ? 'approved' : 'rejected') : "समीक्षा में"}`; }
      case 'triage': return `प्रतिदिन ${M.EVENTS.toLocaleString('en-US')} घटनाएँ
${M.FLAGGED.toLocaleString('en-US')} अलर्ट के रूप में चिह्नित`;
    }
    return '';
  },
});
