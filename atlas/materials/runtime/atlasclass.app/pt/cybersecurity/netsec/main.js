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
${k.verdict} no Firewall ${k.fw}, regra ${k.rule + 1}`; }
      case 'arp': { const c = t(s, 'arp'); return `${M.ARP.target.ip} → ${M.arpMac(c)}\n${M.arpAt(c).poisoned ? `envenenada: cópias guardadas ${M.arpCopied(c)}` : "tabela correta"}`; }
      case 'flood': { const ps = (page.look.ps || 0) > 0.5, m = M.macTable(t(s, 'flood'), ps); return `tabela MAC ${m.rows.length} de ${M.FLOOD.cap}, ${m.rows.filter(r => r.fake).length} falsos
${m.shut ? `porta ${M.FLOOD.port} fechada` : m.full ? "cheia: quadros inundados" : 'learning'}`; }
      case 'dns': { const d = M.dnsAt(t(s, 'dns')); return `${M.DNS.name} → ${d.poisoned ? M.DNS.fake : M.DNS.real}\n${d.poisoned ? "registro envenenado" : "registro correto"}`; }
      case 'smurf': return `requisições para ${M.SMURF.bcast}
respostas na vítima: ${M.smurfAt(t(s, 'smurf')).replies}`;
      case 'wifi': { const sec = page.look.secure || 0; return `alcance ${M.wifiReach(sec).toFixed(1)} m, intruso a ${M.WIFI_DOUT.toFixed(1)} m
${M.hearsOutside(sec > 0.5) ? "o sinal vaza para fora" : "o sinal fica dentro"}`; }
      case 'risk': { const r = M.RISKS[M.riskAt(t(s, 'risk')).k]; return `${r[0]} risk\n${r[4]}`; }
      case 'vpn': return `gateway VPN ${M.VPN.office}
${M.vpnAt(t(s, 'vpn')).split > 0.5 ? "split tunneling: parte do tráfego fora" : "todo o tráfego no túnel"}`;
      case 'seg': { const c = t(s, 'seg'); return `plana: ${M.infectedAt(c, false)} de ${M.SEG.n} infectados
segmentada: ${M.infectedAt(c, true)} de ${M.SEG.n}`; }
      case 'fw': { const p = M.FW_PKS[M.fwAt(t(s, 'fw')).k]; return `${p.name}\n${M.FW_TYPES.map((f, i) => `${f[0]} ${M.fwPass(i, p) ? '✓' : '✕'}`).join(' · ')}`; }
      case 'acl': { const a = M.aclAt(t(s, 'acl')); return `${M.pkText(M.ACL_PK[a.k])}\n${a.found ? `regra ${a.hit + 1}: ${M.ACL[a.hit].act}` : "verificando as regras em ordem"}`; }
      case 'order': { const p = M.ORDER_PK[M.orderAt(t(s, 'order')).k]; return `${M.pkText(p)}
ordem do CED ${M.decide(M.ORDER[0], p)} · invertida ${M.decide(M.ORDER[1], p)}`; }
      case 'ids': return `NIDS: alerta, o ataque passa
NIPS: alerta, o ataque é bloqueado`;
      case 'ai': { const th = M.aiThreshold(t(s, 'ai')), k = M.aiCounts(th); return `limiar ${Math.round(th)}%: ${k.alerts} alertas
${k.falseAlerts} falsos, ${k.missed} ataques não detectados`; }
      case 'sig': { const k = M.SIG.pks[M.sigAt(t(s, 'sig')).k]; return `assinatura: ${k[1]}${M.SIG.db.includes(k[0]) ? ", detectado" : k[0] === 'new' ? ", não detectado" : ''}
anomalia: ${M.ANOM_OUT.slice(0, M.anomAt(t(s, 'sig'))).filter(Boolean).length} horas fora da faixa`; }
      case 'log': { const k = M.logAt(t(s, 'log')).k; return `lines ${M.IOC[k][0].map(i => i + 1).join(', ')}\n${M.IOC[k][1].split(':')[0]}`; }
    }
    return '';
  },
});
