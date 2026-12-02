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
방화벽 ${k.fw}의 규칙 ${k.rule + 1}에서 ${k.verdict}`; }
      case 'arp': { const c = t(s, 'arp'); return `${M.ARP.target.ip} → ${M.arpMac(c)}\n${M.arpAt(c).poisoned ? `오염됨: 보관한 사본 ${M.arpCopied(c)}` : "테이블 정상"}`; }
      case 'flood': { const ps = (page.look.ps || 0) > 0.5, m = M.macTable(t(s, 'flood'), ps); return `MAC 테이블 ${M.FLOOD.cap}개 중 ${m.rows.length}개 사용, 가짜 ${m.rows.filter(r => r.fake).length}개
${m.shut ? `포트 ${M.FLOOD.port} 차단됨` : m.full ? "가득 참: 프레임이 모든 포트로 퍼짐" : 'learning'}`; }
      case 'dns': { const d = M.dnsAt(t(s, 'dns')); return `${M.DNS.name} → ${d.poisoned ? M.DNS.fake : M.DNS.real}\n${d.poisoned ? "오염된 레코드" : "정상 레코드"}`; }
      case 'smurf': return `${M.SMURF.bcast}(으)로 요청
피해자에게 도착한 응답: ${M.smurfAt(t(s, 'smurf')).replies}`;
      case 'wifi': { const sec = page.look.secure || 0; return `도달 거리 ${M.wifiReach(sec).toFixed(1)} m, 외부인은 ${M.WIFI_DOUT.toFixed(1)} m 거리
${M.hearsOutside(sec > 0.5) ? "신호가 바깥으로 샘" : "신호가 안에 머묾"}`; }
      case 'risk': { const r = M.RISKS[M.riskAt(t(s, 'risk')).k]; return `${r[0]} risk\n${r[4]}`; }
      case 'vpn': return `VPN 게이트웨이 ${M.VPN.office}
${M.vpnAt(t(s, 'vpn')).split > 0.5 ? "스플릿 터널링: 일부 트래픽은 터널 밖" : "모든 트래픽이 터널 안"}`;
      case 'seg': { const c = t(s, 'seg'); return `단일 구조: ${M.SEG.n}개 중 ${M.infectedAt(c, false)}개 감염
분리됨: ${M.SEG.n}개 중 ${M.infectedAt(c, true)}개`; }
      case 'fw': { const p = M.FW_PKS[M.fwAt(t(s, 'fw')).k]; return `${p.name}\n${M.FW_TYPES.map((f, i) => `${f[0]} ${M.fwPass(i, p) ? '✓' : '✕'}`).join(' · ')}`; }
      case 'acl': { const a = M.aclAt(t(s, 'acl')); return `${M.pkText(M.ACL_PK[a.k])}\n${a.found ? `규칙 ${a.hit + 1}: ${M.ACL[a.hit].act}` : "규칙을 순서대로 확인 중"}`; }
      case 'order': { const p = M.ORDER_PK[M.orderAt(t(s, 'order')).k]; return `${M.pkText(p)}
CED 순서 ${M.decide(M.ORDER[0], p)} · 반대 순서 ${M.decide(M.ORDER[1], p)}`; }
      case 'ids': return `NIDS: 경보, 공격은 통과
NIPS: 경보, 공격 차단`;
      case 'ai': { const th = M.aiThreshold(t(s, 'ai')), k = M.aiCounts(th); return `임계값 ${Math.round(th)}%: 경보 ${k.alerts}건
오탐 ${k.falseAlerts}건, 놓친 공격 ${k.missed}건`; }
      case 'sig': { const k = M.SIG.pks[M.sigAt(t(s, 'sig')).k]; return `시그니처: ${k[1]}${M.SIG.db.includes(k[0]) ? ", 탐지됨" : k[0] === 'new' ? ", 놓침" : ''}
이상 징후: 기준 범위를 벗어난 시간 ${M.ANOM_OUT.slice(0, M.anomAt(t(s, 'sig'))).filter(Boolean).length}시간`; }
      case 'log': { const k = M.logAt(t(s, 'log')).k; return `lines ${M.IOC[k][0].map(i => i + 1).join(', ')}\n${M.IOC[k][1].split(':')[0]}`; }
    }
    return '';
  },
});
