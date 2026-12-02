// Chapter 4 of AP Networking: managing our global connections, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 5.2,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': { const o = M.openAt(t(s, 'open')); return `${o.back > 0 ? "승인이 돌아오는 중" : o.out > 0 ? "결제 요청이 나가는 중" : "계산대에서"}
각 방향 ${M.ROUTE0.length - 1}홉`; }
      case 'cia': { const c = M.ciaAt(t(s, 'cia')); return c.on > 0.5 ? (c.k === 3 ? "기밀성, 무결성, 가용성 모두 침해됨" : `${M.CIA[c.k].name} compromised`) : "기밀성, 무결성, 가용성 모두 온전함"; }
      case 'outage': { const o = M.outageAt(t(s, 'outage')); return `장애 ${M.clock(o.start)}–${M.clock(o.start + M.OUT.len)}
결제 ${M.TX_DAY}건 중 ${M.missed(o.start)}건 놓침`; }
      case 'address': { const a = M.addressAt(t(s, 'address')); return `${M.ADDR_STEPS[a.k][0]}: ${M.ADDR_STEPS[a.k][1].replace('; ', ';\n')}`; }
      case 'proto': { const c = t(s, 'proto'); return `TCP: ${c >= M.TCP_DONE ? `${M.TU.n}건 모두 전달됨` : c >= M.TCP_RESEND ? `resending ${M.TU.lost + 1}` : "전송 중, 수신 확인 응답을 추적함"}
UDP: ${c >= M.UDP_DONE ? `${M.TU.n}개 중 ${M.TU.n - 1}개 전달됨` : "전송 중, 수신 확인 응답 없음"}`; }
      case 'osi': { const o = M.osiAt(t(s, 'osi')); return `OSI ${o.layer}계층 · ${M.OSI[o.layer - 1][1]}: ${M.OSI[o.layer - 1][2]}
TCP/IP: ${M.tcpipOf(o.layer)}`; }
      case 'trouble': { const r = M.troubleAt(t(s, 'trouble')); return `${M.APPROACH[r.k][0]}: ${M.TLAYERS[r.seen[r.i]][0].toLowerCase()} 점검 중
${r.found ? `점검 ${r.seen.length}번 만에 결함을 찾음` : `check ${r.i + 1}`}`; }
      case 'cli': { const c = M.cliAt(t(s, 'cli')), S = M.SESSION[c.k]; return `$ ${S.c}
작업 디렉터리 ${c.move > 0.5 ? S.after : S.before}`; }
      case 'sftp': { const f = M.sftpAt(t(s, 'sftp')); return `${M.SFTP.host}에 SSH 접속, 포트 ${M.SFTP.port}
${f.put > 0 ? `put ${M.SFTP.put}: 업로드` : f.get > 0 ? `get ${M.SFTP.get}: 다운로드` : 'connecting'}`; }
      case 'nat': { const n = M.natAt(t(s, 'nat')); return n.back > 0 ? `${M.NAT.pub}에 대한 응답
${M.NAT.priv}(으)로 변환됨` : `${M.NAT.priv}에서 온 것
${M.NAT.pub}(으)로 바뀜`; }
      case 'rtable': { const r = M.rtableAt(t(s, 'rtable')), b = r.jam ? M.BEST_JAM : M.BEST; return `${r.jam ? "R3–R5 혼잡" : "모든 링크 원활"}
경로 ${b.p.join(' → ')}, 메트릭 ${b.cost}`; }
      case 'trace': { const r = M.traceAt(t(s, 'trace')); return `${r.failed ? `홉 ${M.TRACE.fail} 뒤에서 링크 끊김` : "모든 링크 정상"}
홉 ${M.HOPS.length}개 중 ${r.shown}개 표시됨`; }
      case 'threat': { const c = t(s, 'threat'); return `평면: ${M.LAT.n}대 중 ${M.infected(c, false)}대 침해됨
세그먼트 분리: ${M.LAT.n}대 중 ${M.infected(c, true)}대`; }
      case 'ids': { const d = M.idsAt(t(s, 'ids')); return `로그 ${M.LOG.length}줄 중 ${d.lines}줄
IDS 경보 · IPS 차단`; }
      case 'vlan': { const v = M.vlanAt(t(s, 'vlan')), id = M.vlanOf(v.from); return `포트 ${v.from}, VLAN ${id}에서 브로드캐스트
도달하는 포트 ${M.VLANS.find(x => x[0] === id)[2].join(', ')}`; }
      case 'ipv6': { const v = M.ipv6At(t(s, 'ipv6')); return `${M.V6.hextets}개 헥스텟 × ${M.V6.per}비트 = ${M.V6.bits}비트
${v.run > 0.5 ? "연속된 0을 ::로 씀" : v.lead > 0.5 ? "앞의 0을 생략함" : "전부 풀어 씀"}`; }
      case 'redund': { const r = M.redundAt(t(s, 'redund')); return `${M.FAILS[r.k][0]}\nroute ${M.RED_ROUTES[r.k].join(' → ')}`; }
    }
    return '';
  },
});
