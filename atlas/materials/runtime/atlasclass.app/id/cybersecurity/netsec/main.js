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
${k.verdict} di Firewall ${k.fw}, aturan ${k.rule + 1}`; }
      case 'arp': { const c = t(s, 'arp'); return `${M.ARP.target.ip} → ${M.arpMac(c)}\n${M.arpAt(c).poisoned ? `teracuni: salinan disimpan ${M.arpCopied(c)}` : "tabel benar"}`; }
      case 'flood': { const ps = (page.look.ps || 0) > 0.5, m = M.macTable(t(s, 'flood'), ps); return `tabel MAC ${m.rows.length} dari ${M.FLOOD.cap}, ${m.rows.filter(r => r.fake).length} palsu
${m.shut ? `port ${M.FLOOD.port} ditutup` : m.full ? "penuh: frame dibanjirkan" : 'learning'}`; }
      case 'dns': { const d = M.dnsAt(t(s, 'dns')); return `${M.DNS.name} → ${d.poisoned ? M.DNS.fake : M.DNS.real}\n${d.poisoned ? "rekaman teracuni" : "rekaman benar"}`; }
      case 'smurf': return `permintaan ke ${M.SMURF.bcast}
balasan di korban: ${M.smurfAt(t(s, 'smurf')).replies}`;
      case 'wifi': { const sec = page.look.secure || 0; return `jangkauan ${M.wifiReach(sec).toFixed(1)} m, orang luar pada ${M.WIFI_DOUT.toFixed(1)} m
${M.hearsOutside(sec > 0.5) ? "sinyal bocor ke luar" : "sinyal tetap di dalam"}`; }
      case 'risk': { const r = M.RISKS[M.riskAt(t(s, 'risk')).k]; return `${r[0]} risk\n${r[4]}`; }
      case 'vpn': return `gateway VPN ${M.VPN.office}
${M.vpnAt(t(s, 'vpn')).split > 0.5 ? "split tunneling: sebagian lalu lintas di luar" : "semua lalu lintas dalam terowongan"}`;
      case 'seg': { const c = t(s, 'seg'); return `flat: ${M.infectedAt(c, false)} dari ${M.SEG.n} terinfeksi
tersegmentasi: ${M.infectedAt(c, true)} dari ${M.SEG.n}`; }
      case 'fw': { const p = M.FW_PKS[M.fwAt(t(s, 'fw')).k]; return `${p.name}\n${M.FW_TYPES.map((f, i) => `${f[0]} ${M.fwPass(i, p) ? '✓' : '✕'}`).join(' · ')}`; }
      case 'acl': { const a = M.aclAt(t(s, 'acl')); return `${M.pkText(M.ACL_PK[a.k])}\n${a.found ? `aturan ${a.hit + 1}: ${M.ACL[a.hit].act}` : "memeriksa aturan secara berurutan"}`; }
      case 'order': { const p = M.ORDER_PK[M.orderAt(t(s, 'order')).k]; return `${M.pkText(p)}
urutan CED ${M.decide(M.ORDER[0], p)} · dibalik ${M.decide(M.ORDER[1], p)}`; }
      case 'ids': return `NIDS: peringatan, serangan lolos
NIPS: peringatan, serangan diblokir`;
      case 'ai': { const th = M.aiThreshold(t(s, 'ai')), k = M.aiCounts(th); return `ambang ${Math.round(th)}%: ${k.alerts} peringatan
${k.falseAlerts} palsu, ${k.missed} serangan terlewat`; }
      case 'sig': { const k = M.SIG.pks[M.sigAt(t(s, 'sig')).k]; return `signature: ${k[1]}${M.SIG.db.includes(k[0]) ? ", tertangkap" : k[0] === 'new' ? ", terlewat" : ''}
anomali: ${M.ANOM_OUT.slice(0, M.anomAt(t(s, 'sig'))).filter(Boolean).length} jam di luar pita`; }
      case 'log': { const k = M.logAt(t(s, 'log')).k; return `lines ${M.IOC[k][0].map(i => i + 1).join(', ')}\n${M.IOC[k][1].split(':')[0]}`; }
    }
    return '';
  },
});
