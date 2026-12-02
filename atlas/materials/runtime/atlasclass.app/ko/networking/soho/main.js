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
      case 'soho': return (page.look.doc || 0) > 0.5 ? `유선 ${wired}개 · 무선 ${wless}개 · 동축 1개
엔드포인트 ${M.ENDPOINTS0.length}개` : `엔드포인트 ${M.ENDPOINTS0.length}개, 동시 흐름 ${M.FLOWS.length}개
ISP로 가는 연결 하나`;
      case 'lights': { const c = t(s, 'lights'), bad = Array.from({ length: M.LIGHTS.ports }, (_, p) => [M.ledAt(p, c), p]).filter(([x]) => x === 'red' || x === 'off'); return bad.length ? `포트 ${bad[0][1] + 1}: ${bad[0][0] === 'red' ? 'red' : 'unlit'}
${M.LED_MEANS[bad[0][0]]}` : "표시등이 모두 녹색\n정상 작동"; }
      case 'ping': { const p = M.pingAt(t(s, 'ping')), S = M.PING_STATS[p.r]; return `${M.PING.runs[p.r].how}\n${p.done ? `응답 ${S.sent}개 중 ${S.received}개, 손실 ${S.loss}%, 평균 ${S.avg} ms` : `응답 ${p.echoes.length}개 중 ${p.echoes.filter(e => !e.lost && e.u >= 1).length}개`}`; }
      case 'ipcfg': { const c = M.ipcAt(t(s, 'ipcfg')); return `${['ipconfig', "ipconfig /release", "ipconfig /renew", 'ipconfig', `ping ${M.PING.host}`][c.k]}\naddress ${c.k >= 3 ? `${M.IPC.ip} (DHCP에서 받음)` : c.k >= 1 ? 'none' : `${M.IPC.apipa} (APIPA)`}`; }
      case 'mac': { const m = M.macAt(t(s, 'mac')), b = M.MAC_BYTES[m.k]; return `${M.MAC_FORMATS[m.fmt]}
바이트 ${m.k + 1}: ${b} = ${parseInt(b, 16)} (${m.k < 3 ? 'OUI' : 'device'})`; }
      case 'cam': { const c = M.camAt(t(s, 'cam')), r = M.CAM.find(x => x[0] === c.to); return `${c.from} → ${c.to}: ${r[1]}
포트 ${r[2]}(으)로만 전달됨`; }
      case 'ipv4': { const q = M.ipv4At(t(s, 'ipv4')), b = M.IPV4_BITS.split('.')[q.k]; return `옥텟 ${q.k + 1}: ${b} = ${M.fromBits(b)}
${M.IPV4}`; }
      case 'mask': { const [ip, mk] = M.MASKED[M.maskAt(t(s, 'mask')).k], c = M.CLASSES.find(x => x.mask === mk); return `${ip} / ${mk}: class ${c.cls}\nnetwork ${M.networkId(ip, mk)} · ${M.comma(c.hosts)} hosts`; }
      case 'kinds': return [`${M.KINDS.web} 대상: 공인
${M.KINDS.pub}을 통해 밖으로 나감`, `${M.KINDS.stray} 대상: 사설
인터넷에서 폐기됨`, `${M.LOOPBACK} 대상: 루프백
노트북 밖으로 나가지 않음`][M.kindsAt(t(s, 'kinds')).k];
      case 'arp': return M.arpAt(t(s, 'arp')).rep > 0 ? `ARP 응답: ${M.ARP.target[1]}
${M.ARP.target[2]}에 있음` : `ARP 요청, 모두에게
${M.ARP.target[1]} 주소의 주인은?`;
      case 'endpoints': { const g = M.ENDPOINTS[M.epAt(t(s, 'endpoints')).k]; return `${g.group}\n${g.ideal}`; }
      case 'media': return `광섬유 ${M.MEDIA_GBPS.fiberLo}–${M.MEDIA_GBPS.fiberHi} Gbps · 트위스트 페어 ${M.MEDIA_GBPS.utp} Gbps
동축 ${M.MEDIA_GBPS.coax} Gbps · Wi-Fi ${M.MEDIA_GBPS.wifiLo * 1000} Mbps–${M.MEDIA_GBPS.wifiHi} Gbps`;
      case 'dhcp': return `임대 ${M.POOL.size}개 중 ${M.leasesAt(t(s, 'dhcp')).size}개
고정 ${M.STATIC.length}개, 풀 바깥`;
      case 'ai': return `제안 $${M.comma(M.AI.costS)} · 적합 $${M.AI.costF}
예산 $${M.AI.prompt.budget}`;
      case 'server': { const q = M.serverAt(t(s, 'server')); return q.flow >= 0 ? `확인 완료: 기기 ${M.SERVER.clients.length}대가 ${M.SERVER.ip}에 도달` : `${M.SERVER.steps.length}단계 중 ${Math.max(1, q.k)}단계
${M.SERVER.steps[Math.max(0, q.k - 1)]}`; }
      case 'lateral': { const d = M.latAt(t(s, 'lateral')).d; return (page.look.ctl || 0) > 0.5 ? "세그먼트 분리: IoT와 손님용이 분리됨\n수평 이동 차단됨" : `도달: ${M.LATERAL.hops[Math.min(M.LATERAL.hops.length - 1, Math.floor(d + 1e-6))]}
단일 평면 네트워크`; }
      case 'firewall': { const f = M.fwAt(t(s, 'firewall')); return `${f.p.join(' ')}
규칙 ${f.rule + 1}: ${M.RULES[f.rule][0]}`; }
      case 'zones': { const g = M.GROUPINGS[M.zonesAt(t(s, 'zones')).k]; return `${g.by}별로 묶음
영역 ${g.zones.length}개와 나머지`; }
    }
    return '';
  },
});
