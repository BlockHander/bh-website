// Chapter 2: managing my shared connections (a SOHO network), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const wired = M.SOHO_LINKS.filter(l => l[2] === 'wired').length, wless = M.SOHO_LINKS.filter(l => l[2] === 'wireless').length;

startBook({
  no: 2, PAGES, PLATES, equations: false, clock0: 5.2,
  lookKeys: ['doc', 'ctl'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'soho': return (page.look.doc || 0) > 0.5 ? `${wired} com fio · ${wless} sem fio · 1 coaxial
${M.ENDPOINTS0.length} dispositivos finais` : `${M.ENDPOINTS0.length} dispositivos finais, ${M.FLOWS.length} fluxos ao mesmo tempo
uma conexão com o ISP`;
      case 'lights': { const c = t(s, 'lights'), bad = Array.from({ length: M.LIGHTS.ports }, (_, p) => [M.ledAt(p, c), p]).filter(([x]) => x === 'red' || x === 'off'); return bad.length ? `porta ${bad[0][1] + 1}: ${bad[0][0] === 'red' ? 'red' : 'unlit'}
${M.LED_MEANS[bad[0][0]]}` : "todas as luzes verdes\noperação normal"; }
      case 'ping': { const p = M.pingAt(t(s, 'ping')), S = M.PING_STATS[p.r]; return `${M.PING.runs[p.r].how}\n${p.done ? `${S.received} de ${S.sent} respostas, ${S.loss}% de perda, média de ${S.avg} ms` : `respostas ${p.echoes.filter(e => !e.lost && e.u >= 1).length} de ${p.echoes.length}`}`; }
      case 'ipcfg': { const c = M.ipcAt(t(s, 'ipcfg')); return `${['ipconfig', "ipconfig /release", "ipconfig /renew", 'ipconfig', `ping ${M.PING.host}`][c.k]}\naddress ${c.k >= 3 ? `${M.IPC.ip} (do DHCP)` : c.k >= 1 ? 'none' : `${M.IPC.apipa} (APIPA)`}`; }
      case 'mac': { const m = M.macAt(t(s, 'mac')), b = M.MAC_BYTES[m.k]; return `${M.MAC_FORMATS[m.fmt]}
byte ${m.k + 1}: ${b} = ${parseInt(b, 16)} (${m.k < 3 ? 'OUI' : 'device'})`; }
      case 'cam': { const c = M.camAt(t(s, 'cam')), r = M.CAM.find(x => x[0] === c.to); return `${c.from} → ${c.to}: ${r[1]}
encaminhado só para a porta ${r[2]}`; }
      case 'ipv4': { const q = M.ipv4At(t(s, 'ipv4')), b = M.IPV4_BITS.split('.')[q.k]; return `octeto ${q.k + 1}: ${b} = ${M.fromBits(b)}
${M.IPV4}`; }
      case 'mask': { const [ip, mk] = M.MASKED[M.maskAt(t(s, 'mask')).k], c = M.CLASSES.find(x => x.mask === mk); return `${ip} / ${mk}: class ${c.cls}\nnetwork ${M.networkId(ip, mk)} · ${M.comma(c.hosts)} hosts`; }
      case 'kinds': return [`para ${M.KINDS.web}: público
sai por ${M.KINDS.pub}`, `para ${M.KINDS.stray}: privado
descartado na internet`, `para ${M.LOOPBACK}: loopback
nunca sai do notebook`][M.kindsAt(t(s, 'kinds')).k];
      case 'arp': return M.arpAt(t(s, 'arp')).rep > 0 ? `resposta ARP: ${M.ARP.target[1]}
está em ${M.ARP.target[2]}` : `requisição ARP, para todos
quem tem ${M.ARP.target[1]}?`;
      case 'endpoints': { const g = M.ENDPOINTS[M.epAt(t(s, 'endpoints')).k]; return `${g.group}\n${g.ideal}`; }
      case 'media': return `fibra ${M.MEDIA_GBPS.fiberLo}–${M.MEDIA_GBPS.fiberHi} Gbps · par trançado ${M.MEDIA_GBPS.utp} Gbps
coaxial ${M.MEDIA_GBPS.coax} Gbps · Wi-Fi ${M.MEDIA_GBPS.wifiLo * 1000} Mbps–${M.MEDIA_GBPS.wifiHi} Gbps`;
      case 'dhcp': return `concedidos ${M.leasesAt(t(s, 'dhcp')).size} de ${M.POOL.size}
estático ${M.STATIC.length}, fora do pool`;
      case 'ai': return `sugerido $${M.comma(M.AI.costS)} · cabe em $${M.AI.costF}
orçamento $${M.AI.prompt.budget}`;
      case 'server': { const q = M.serverAt(t(s, 'server')); return q.flow >= 0 ? `verificado: ${M.SERVER.clients.length} dispositivos alcançam ${M.SERVER.ip}` : `etapa ${Math.max(1, q.k)} de ${M.SERVER.steps.length}
${M.SERVER.steps[Math.max(0, q.k - 1)]}`; }
      case 'lateral': { const d = M.latAt(t(s, 'lateral')).d; return (page.look.ctl || 0) > 0.5 ? "segmentado: IoT e visitantes separados\nmovimento lateral barrado" : `alcançados: ${M.LATERAL.hops[Math.min(M.LATERAL.hops.length - 1, Math.floor(d + 1e-6))]}
uma rede plana`; }
      case 'firewall': { const f = M.fwAt(t(s, 'firewall')); return `${f.p.join(' ')}
regra ${f.rule + 1}: ${M.RULES[f.rule][0]}`; }
      case 'zones': { const g = M.GROUPINGS[M.zonesAt(t(s, 'zones')).k]; return `agrupados por ${g.by}
${g.zones.length} zonas e o restante`; }
    }
    return '';
  },
});
