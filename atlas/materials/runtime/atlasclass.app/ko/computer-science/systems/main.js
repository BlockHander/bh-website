// Chapter 4: computer systems and networks, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => x.toFixed(n);
const t = (s, k) => M.T(s, k);

startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 8.2,
  lookKeys: ['grow'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'packets': { const c = t(s, 'packets'), got = M.ORDER.filter(i => M.ARRIVE[i] <= c).map(i => i + 1); return `${M.CHUNKS.length}개 중 ${M.SENT.filter(x => x <= c).length}개 전송
${got.length ? got.join(' ') : '—'}개 도착`; }
      case 'devices': { const d = M.devicesAt(t(s, 'devices')); return d.plate > 0.5 ? "네트워크: 컴퓨팅 시스템의 한 종류" : d.links > 0.5 ? `장치 ${M.DEVICES.length}대, 링크 ${M.DEV_LINKS.length}개` : `컴퓨팅 장치 ${M.DEVICES.length}대`; }
      case 'routing': { const r = M.routingAt(t(s, 'routing')); return `경로 ${M.PATHS1.length}개 중 ${r.k + 1}번째: ${M.pathText(r.p)}
${r.p.length - 1}홉`; }
      case 'bw': { const c = t(s, 'bw'); return `${M.BW.wide} Mbps: ${M.BW.file} Mb 중 ${M.received(M.BW.wide, c)} Mb   ${M.BW.narrow} Mbps: ${M.BW.file} Mb 중 ${M.received(M.BW.narrow, c)} Mb
시간 ${f(c)}초`; }
      case 'internet': { const g = (page.look.grow || 0) > 0.5, r = g ? M.ROUTE2N : M.ROUTE2; return `장치 ${M.DEVICES2(g ? M.NET2 : M.NET2_OLD)}대
휴대폰에서 ${g ? "새 네트워크의 센서" : "학교 서버"}까지: ${r.length - 1}홉`; }
      case 'packet': { const p = M.packetAt(t(s, 'packet')); return `${M.CHUNKS.length}개 중 ${Math.min(p.k, M.CHUNKS.length)}개 패킷 생성
헤더: 받는 곳, 보내는 곳, 번호`; }
      case 'tcp': { const c = t(s, 'tcp'); return `TCP: ${c >= M.TCP_DONE ? `${f(M.TCP_DONE)}초에 ${M.TU.n}개 모두 순서대로` : "모든 패킷을 기다리는 중"}
UDP: ${c >= M.UDP_DONE ? `${f(M.UDP_DONE)}초에 ${M.TU.n}개 중 ${M.TU.n - 1}개` : "오는 대로 넘겨 주는 중"}`; }
      case 'web': { const w = M.webAt(t(s, 'web')); return w.page2 > 0.5 ? "HTTP 응답 도착: 페이지 2" : w.res > 0 ? "HTTP 응답: 페이지" : w.req > 0 ? "페이지 2에 대한 HTTP 요청" : "페이지 1 보는 중"; }
      case 'fault': { const c = t(s, 'fault'), down = M.failed(c); return `${down ? `링크 ${M.FAIL.link.replace('-', '–')} 끊김` : "모든 링크 정상"}\nroute ${M.pathText(down ? M.ROUTE4F : M.ROUTE4)}`; }
      case 'redund': { const r = M.redundAt(t(s, 'redund')), G = r.side ? M.NETR : M.NETL; return `링크 ${r.side ? 'more' : 'fewer'}개: ${r.link.replace('-', '–')}개 끊김
A에서 B ${M.connected(G, 'A', 'B', [r.link]) ? "여전히 연결됨" : "끊김"}`; }
      case 'par': { const x = Math.min(M.parAt(t(s, 'par')).x, M.SEQ_TIME); return `시간 ${Math.round(x)}초
순차 ${M.SEQ_TIME}초   병렬 ${M.PAR3}초   속도 향상 ${f(M.speedup(M.SEQ_TIME, M.PAR3), 2)}`; }
      case 'speed': { const k = M.spAt(t(s, 'speed')).n; const sp = `속도 향상 ${M.SP_ONE} ÷ ${M.spTime(k)} = ${f(M.SP_ONE / M.spTime(k), 2)}`; return k > 1 ? `${k}개 프로세서: ${M.spTime(k)} 초
${sp}` : `1개 프로세서: ${M.spTime(k)} 초
${sp}`; }
      case 'dist': return `컴퓨터 한 대 ${M.DIST.one}시간
컴퓨터 ${M.DIST.parts}대 ${M.DIST.each}시간 + 결합 ${M.DIST.combine}시간 = ${M.DIST.total}시간`;
    }
    return '';
  },
});
export const PRACTICE = {};
