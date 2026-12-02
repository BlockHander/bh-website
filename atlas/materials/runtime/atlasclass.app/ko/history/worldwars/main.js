// Period 7 (1890–1945): empire, war and depression, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n = x => Math.round(x).toLocaleString('en-US');

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: ['cover', 'lend', 'w98', 'migr', 'west', 'wwi', 'ww2', 'post'],
  buildWorld,
  // reduced motion: c = null, and each scene shows its chosen still moment (model.js runU)
  state: (clock, reduced) => ({ c: reduced ? null : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.coverYear(c); return `${Math.floor(Math.min(y, 1945))}: ${M.headline(y)}`; }
      case 'debate': { const u = M.debateU(c); return u < 0.6 ? "찬반 논쟁, 1898-99년" : `상원, 1899년 2월 6일: 찬성 ${M.TREATY.yea}, 반대 ${M.TREATY.nay}(필요 ${M.TREATY_NEED})`; }
      case 'war98': { const t = M.war98Date(c); return `${M.day(t)}\n${M.event98(t)}`; }
      case 'prog': { const y = M.progYear(c); return `${Math.floor(y)}   ${M.president(y)}`; }
      case 'wwi': { const t = M.wwiDate(c); return `${M.month(t)}: ${M.event14(t)}
AEF 프랑스 파병 ≈ ${n(Math.round(M.aef(t) / 1000) * 1000)}`; }
      case 'migr': return `${Math.floor(M.migrYear(c))}   1910-40년에 약 ${(M.MIGR.first / 1e6).toFixed(1)}백만 명이 북부와 서부로 이동`;
      case 'ford': return `1913년: 차대 1대당 ${M.FORD.hours1913}시간 → 1914년: ${M.FORD.mins1914}분
모델 T $${M.FORD.price1908}(1908년) → $${M.FORD.price1925}(1925년)`;
      case 'quota': { const w = M.quotaW(c); return w < 0.5 ? `1921년 법: 연간 ${n(M.QUOTA_TOTAL.y1921)}명` : `1924년 법: 연간 ${n(M.QUOTA_TOTAL.y1924)}명`; }
      case 'dep': { const u = M.depU(c), y = Math.min(1941, Math.floor(1929 + 13 * (u < 0.88 ? M.lin(0.08, 0.8, u) : 1 - M.smooth(0.88, 0.995, u)))), r = M.UNEMP.find(x => x[0] === y); return `다우: ${M.DOW[1][1]}(1929년 9월) → ${M.DOW[9][1]}(1932년 7월)
${y}: 실업률 ${r[1]}%`; }
      case 'nd': { const t = M.ndDate(c); let a = M.AGENCIES[0]; for (const x of M.AGENCIES) if (t >= x[0]) a = x; return `${M.month(t)}\n${a[1]}: ${a[3]}`; }
      case 'lend': { const t = M.lendDate(c); return `${M.month(t)}\n${M.law(t)}`; }
      case 'mob': { const y = Math.min(1945, Math.floor(M.mobYear(c))), r = M.PLANES.find(p => p[0] === y); return `${y}: 군용기 ${n(r[1])}대 생산
${y >= 1942 ? `일본계 미국인 약 ${n(M.EO9066.n)}명 강제 이주(1942년)` : ''}`; }
      case 'ww2': { const t = M.ww2Date(c); return `${M.month(t)}\n${M.event39(t)}`; }
      case 'post': return `1945년 6월 26일 유엔 헌장 서명: ${M.UN.signed}개국(창립 회원국 ${M.UN.founding}개국)
상원 승인 ${M.UN.senate.join('–')}`;
      case 'tl': { const y = M.tlYear(c); return `${Math.floor(Math.min(y, 1945))}   ${M.president(y)}`; }
      default: return '';
    }
  },
});
