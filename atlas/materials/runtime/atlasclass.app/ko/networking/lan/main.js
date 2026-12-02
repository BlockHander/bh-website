// Chapter 3: managing many connections, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 3, PAGES, PLATES, equations: false, clock0: 5.2,
  lookKeys: ['ai', 'doc'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'lan': { if ((page.look.ai || 0) > 0.5) return "AI 설계: 선수, 직원\n손님 세그먼트: 빠짐"; if ((page.look.doc || 0) > 0.5) return `세그먼트 ${M.SEGS.length}개, ${M.SEGS.map(g => `VLAN ${g.vlan}`).join(', ')}
고정 주소 표시됨`; const l = M.lanAt(t(s, 'lan')); return l.k ? "손님 휴대폰 → 인터넷\n손님용 WAP과 라우터를 거침" : "선수용 PC → 스트리밍 PC\n라우터를 거쳐 세그먼트 사이로"; }
      case 'roles': { const r = M.ROLES[M.rolesAt(t(s, 'roles')).now]; return `${r[0]}: ${r[1]}\n${r[5] ? 'wired' : 'wireless'}`; }
      case 'count': { const c = M.countAt(t(s, 'count')); return `휴대폰 ${M.EVENT.phones}대 중 ${c.phones}대: ${M.WAP.mobileLo}에 WAP ${M.WAPS_GUEST}대
포트 ${M.PORTS}개 중 ${c.ports}개: 스위치 ${M.SW.ports}대 중 ${M.SWITCHES}대`; }
      case 'travel': { const r = M.travelAt(t(s, 'travel')), d = r.k ? M.TR.far : M.TR.near; return `${M.TR.src} → ${d}\n${M.sameNet(M.TR.src, d, M.TR.p) ? "같은 네트워크: 스위치를 거침" : `다른 네트워크: 게이트웨이 ${M.TR.gw}(으)로`}`; }
      case 'seg': { const v = M.VLANS[M.segAt(t(s, 'seg')).v]; return `VLAN ${v.id}: ${v.name}
다른 VLAN: 닿지 않음`; }
      case 'topo': { const p = M.topoAt(t(s, 'topo')); return `스타형 케이블 ${M.STAR_LINKS}개: ${p.hub > 0.5 ? `노드 ${M.TOPO_N}개가 끊김` : p.cut > 0.5 ? "노드 1개가 끊김" : "모두 연결됨"}
메시형 케이블 ${M.MESH_LINKS}개: 모두 연결됨`; }
      case 'dhcp': { const d = M.dhcpAt(t(s, 'dhcp')); return `${M.POOL.size}개 중 ${d.got}개 임대: ${M.POOL.first} – ${M.POOL.last}
임대 ${M.POOL.lease}시간 · 고정 ${M.POOL.static}개`; }
      case 'mask': { const m = M.maskAt(t(s, 'mask')); return `/${m.p} = ${M.mask(m.p)}\n${32 - m.p} host bits`; }
      case 'build': { const b = M.buildAt(t(s, 'build')); return `${M.STEPS.length}단계 중 ${b.step + 1}단계
${M.STEPS[b.step]}`; }
      case 'guest': { const g = M.guestAt(t(s, 'guest')); return `${M.SSIDS[1].name}\n${g.b > 0.01 ? "내부 서버로: 차단됨" : "인터넷으로: 허용됨"}`; }
      case 'threat': { const h = M.threatAt(t(s, 'threat')); return h.ctl > 0.5 ? "통제 켜짐: 포트 닫힘, 기본 거부\n인쇄는 허용됨" : "안 쓰는 포트에 알 수 없는 기기\n허술한 규칙을 통한 수평 이동"; }
      case 'subnet': { const k = M.subnetAt(t(s, 'subnet')).k; return k === 0 ? `/${M.SUB.p}: 2^${M.SUB.bits} = ${M.SUB.total} addresses\n${M.SUB.usable} usable` : k === 1 ? `/${M.SUB.half}: 2 subnets\n${M.usable(32 - M.SUB.half)} usable each` : `A /${M.SUB_A.p}: 사용 가능 ${M.usable(M.SUB_A.n)}개 · B /${M.SUB_B.p}: 사용 가능 ${M.usable(M.SUB_B.n)}개
호스트 ${M.SUB_A.h}대와 ${M.SUB_B.h}대용`; }
      case 'mac': { const m = M.macAt(t(s, 'mac')); return `CAM 테이블 ${M.CAM.size}개 중 ${M.camRows(m).length}개
${m.sec > 0.5 ? "포트 4: MAC 필터링 켜짐" : m.flood > 0.99 ? "가득 참: 페일오픈" : m.flood > 0.01 ? 'flooding' : 'normal'}`; }
      case 'fw': { const f = M.fwAt(t(s, 'fw')); return f.c > 0.01 ? "호스트 기반 방화벽: 차단됨" : f.b > 0.01 ? "DMZ → 내부 LAN: 거부됨" : "인터넷 → DMZ 웹 서버: 허용됨"; }
      case 'acl': { const a = M.aclAt(t(s, 'acl')), [pr, p, nm] = M.ACL_PK[a.k], r = M.ACL[M.firstMatch(M.ACL, pr, p)]; return `${nm}: ${pr} ${p}
처음 일치한 규칙: 규칙 ${r[0]}, ${r[1]}`; }
      case 'fix': { const f = M.fixAt(t(s, 'fix')), ok = f.fix > 0.5; return [`DHCP 풀 가득 참
${ok ? `expanded: ${M.add(M.POOL.first, M.POOL.size)}` : `APIPA ${M.APIPA}`}`, `신호 ${M.neg(ok ? M.SIGNAL.moved : M.SIGNAL.far)} dBm
${ok ? "WAP 옮김" : `${M.neg(M.SIGNAL.limit)} dBm 미만`}`, `${M.POWER.dips}이(가) ${M.POWER.lo} V 아래로 떨어짐
${ok ? "UPS 설치됨" : "잠깐씩 끊김"}`][f.k]; }
    }
    return '';
  },
});
