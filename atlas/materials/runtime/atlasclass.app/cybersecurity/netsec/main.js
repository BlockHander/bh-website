// Chapter 3: securing networks, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 3, PAGES, PLATES, equations: false, clock0: 8.6,
  lookKeys: ['ps', 'secure'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'net': { const k = M.NET_PK[M.netAt(t(s, 'net')).k]; return `${M.pkText(k.p)}\n${k.verdict} at Firewall ${k.fw}, rule ${k.rule + 1}`; }
      case 'arp': { const c = t(s, 'arp'); return `${M.ARP.target.ip} → ${M.arpMac(c)}\n${M.arpAt(c).poisoned ? `poisoned: copies kept ${M.arpCopied(c)}` : 'table correct'}`; }
      case 'flood': { const ps = (page.look.ps || 0) > 0.5, m = M.macTable(t(s, 'flood'), ps); return `MAC table ${m.rows.length} of ${M.FLOOD.cap}, ${m.rows.filter(r => r.fake).length} fake\n${m.shut ? `port ${M.FLOOD.port} shut` : m.full ? 'full: frames flooded' : 'learning'}`; }
      case 'dns': { const d = M.dnsAt(t(s, 'dns')); return `${M.DNS.name} → ${d.poisoned ? M.DNS.fake : M.DNS.real}\n${d.poisoned ? 'poisoned record' : 'correct record'}`; }
      case 'smurf': return `requests to ${M.SMURF.bcast}\nreplies at the victim: ${M.smurfAt(t(s, 'smurf')).replies}`;
      case 'wifi': { const sec = page.look.secure || 0; return `reach ${M.wifiReach(sec).toFixed(1)} m, outsider at ${M.WIFI_DOUT.toFixed(1)} m\n${M.hearsOutside(sec > 0.5) ? 'signal leaks outside' : 'signal stays inside'}`; }
      case 'risk': { const r = M.RISKS[M.riskAt(t(s, 'risk')).k]; return `${r[0]} risk\n${r[4]}`; }
      case 'vpn': return `VPN gateway ${M.VPN.office}\n${M.vpnAt(t(s, 'vpn')).split > 0.5 ? 'split tunneling: some traffic outside' : 'all traffic in the tunnel'}`;
      case 'seg': { const c = t(s, 'seg'); return `flat: ${M.infectedAt(c, false)} of ${M.SEG.n} infected\nsegmented: ${M.infectedAt(c, true)} of ${M.SEG.n}`; }
      case 'fw': { const p = M.FW_PKS[M.fwAt(t(s, 'fw')).k]; return `${p.name}\n${M.FW_TYPES.map((f, i) => `${f[0]} ${M.fwPass(i, p) ? '✓' : '✕'}`).join(' · ')}`; }
      case 'acl': { const a = M.aclAt(t(s, 'acl')); return `${M.pkText(M.ACL_PK[a.k])}\n${a.found ? `rule ${a.hit + 1}: ${M.ACL[a.hit].act}` : 'checking rules in order'}`; }
      case 'order': { const p = M.ORDER_PK[M.orderAt(t(s, 'order')).k]; return `${M.pkText(p)}\nCED order ${M.decide(M.ORDER[0], p)} · reversed ${M.decide(M.ORDER[1], p)}`; }
      case 'ids': return `NIDS: alert, attack passes\nNIPS: alert, attack blocked`;
      case 'ai': { const th = M.aiThreshold(t(s, 'ai')), k = M.aiCounts(th); return `threshold ${Math.round(th)}%: ${k.alerts} alerts\n${k.falseAlerts} false, ${k.missed} attacks missed`; }
      case 'sig': { const k = M.SIG.pks[M.sigAt(t(s, 'sig')).k]; return `signature: ${k[1]}${M.SIG.db.includes(k[0]) ? ', caught' : k[0] === 'new' ? ', missed' : ''}\nanomaly: ${M.ANOM_OUT.slice(0, M.anomAt(t(s, 'sig'))).filter(Boolean).length} hours outside the band`; }
      case 'log': { const k = M.logAt(t(s, 'log')).k; return `lines ${M.IOC[k][0].map(i => i + 1).join(', ')}\n${M.IOC[k][1].split(':')[0]}`; }
    }
    return '';
  },
});
