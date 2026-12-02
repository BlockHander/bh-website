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
      case 'net': { const k = M.NET_PK[M.netAt(t(s, 'net')).k]; return `${M.pkText(k.p)}
${k.verdict} di Tembok Api ${k.fw}, peraturan ${k.rule + 1}`; }
      case 'arp': { const c = t(s, 'arp'); return `${M.ARP.target.ip} → ${M.arpMac(c)}\n${M.arpAt(c).poisoned ? `diracun: salinan disimpan ${M.arpCopied(c)}` : "jadual betul"}`; }
      case 'flood': { const ps = (page.look.ps || 0) > 0.5, m = M.macTable(t(s, 'flood'), ps); return `jadual MAC ${m.rows.length} daripada ${M.FLOOD.cap}, ${m.rows.filter(r => r.fake).length} palsu
${m.shut ? `port ${M.FLOOD.port} ditutup` : m.full ? "penuh: bingkai dibanjiri" : 'learning'}`; }
      case 'dns': { const d = M.dnsAt(t(s, 'dns')); return `${M.DNS.name} → ${d.poisoned ? M.DNS.fake : M.DNS.real}\n${d.poisoned ? "rekod diracun" : "rekod betul"}`; }
      case 'smurf': return `permintaan kepada ${M.SMURF.bcast}
balasan kepada mangsa: ${M.smurfAt(t(s, 'smurf')).replies}`;
      case 'wifi': { const sec = page.look.secure || 0; return `jangkauan ${M.wifiReach(sec).toFixed(1)} m, orang luar pada ${M.WIFI_DOUT.toFixed(1)} m
${M.hearsOutside(sec > 0.5) ? "isyarat bocor ke luar" : "isyarat kekal di dalam"}`; }
      case 'risk': { const r = M.RISKS[M.riskAt(t(s, 'risk')).k]; return `${r[0]} risk\n${r[4]}`; }
      case 'vpn': return `get laluan VPN ${M.VPN.office}
${M.vpnAt(t(s, 'vpn')).split > 0.5 ? "terowong terpisah: sebahagian trafik di luar" : "semua trafik dalam terowong"}`;
      case 'seg': { const c = t(s, 'seg'); return `rata: ${M.infectedAt(c, false)} daripada ${M.SEG.n} dijangkiti
bersegmen: ${M.infectedAt(c, true)} daripada ${M.SEG.n}`; }
      case 'fw': { const p = M.FW_PKS[M.fwAt(t(s, 'fw')).k]; return `${p.name}\n${M.FW_TYPES.map((f, i) => `${f[0]} ${M.fwPass(i, p) ? '✓' : '✕'}`).join(' · ')}`; }
      case 'acl': { const a = M.aclAt(t(s, 'acl')); return `${M.pkText(M.ACL_PK[a.k])}\n${a.found ? `peraturan ${a.hit + 1}: ${M.ACL[a.hit].act}` : "menyemak peraturan mengikut susunan"}`; }
      case 'order': { const p = M.ORDER_PK[M.orderAt(t(s, 'order')).k]; return `${M.pkText(p)}
susunan CED ${M.decide(M.ORDER[0], p)} · diterbalikkan ${M.decide(M.ORDER[1], p)}`; }
      case 'ids': return `NIDS: amaran, serangan lepas
NIPS: amaran, serangan disekat`;
      case 'ai': { const th = M.aiThreshold(t(s, 'ai')), k = M.aiCounts(th); return `ambang ${Math.round(th)}%: ${k.alerts} amaran
${k.falseAlerts} palsu, ${k.missed} serangan terlepas`; }
      case 'sig': { const k = M.SIG.pks[M.sigAt(t(s, 'sig')).k]; return `tandatangan: ${k[1]}${M.SIG.db.includes(k[0]) ? ", ditangkap" : k[0] === 'new' ? ", terlepas" : ''}
anomali: ${M.ANOM_OUT.slice(0, M.anomAt(t(s, 'sig'))).filter(Boolean).length} jam di luar jalur`; }
      case 'log': { const k = M.logAt(t(s, 'log')).k; return `lines ${M.IOC[k][0].map(i => i + 1).join(', ')}\n${M.IOC[k][1].split(':')[0]}`; }
    }
    return '';
  },
});
