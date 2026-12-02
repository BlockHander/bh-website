// Chapter 8 of US history: Cold War and civil rights, 1945–1980, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld, NOW } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const k = x => Math.round(x).toLocaleString('en-US');
const yr = y => `${Math.floor(y)}`;

startBook({
  no: 8, PAGES, PLATES, equations: false, clock0: 11.5,   // open on the early 1960s, when the world's blocs are all drawn
  lookKeys: ['sun', 'cuba', 'vote', 'era'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const y = M.yearOf(page.scene, s);
    switch (page.scene) {
      case 'world': return `${yr(y)} · ${M.latest(M.HOT.map(h => [h[0], h[1]]), y, "전시 동맹이 깨지다")}`;
      case 'europe': return `${M.monthOf(y)} · 한국: ${M.latest(M.KOREA_STEPS, y)} (유엔군이 ${Math.round(100 * NOW.unShare)}% 장악)
유럽: ${M.latest(M.EUROPE_STEPS, y)} · 마셜 원조 ${(M.MARSHALL_TOTAL / 1000 * M.marshallSpent(y)).toFixed(1)}십억 달러 · 공수 ${M.airTons(y).toFixed(2)} Mt`;
      case 'red': return `${M.monthOf(y)} · ${M.latest(M.RED, y)}`;
      case 'sun': return `${yr(y)} · 출생 ${M.point(M.BIRTHS, y)[1].toFixed(2)}백만 명 (${M.point(M.BIRTHS, y)[0]})
캘리포니아 ${M.popAt('CA', Math.max(y, 1950)).toFixed(1)}백만 · 플로리다 ${M.popAt('FL', Math.max(y, 1950)).toFixed(1)}백만 · 뉴욕 ${M.popAt('NY', Math.max(y, 1950)).toFixed(1)}백만`;
      case 'levit': return `${yr(y)} · TV 보유 가구(${M.point(M.TV, y)[0]}월): ${M.point(M.TV, y)[1].toFixed(1)}%
${M.latest(M.CULTURE, y, "제대군인원호법과 연방주택청이 새 주택에 자금을 댐")}`;
      case 'rights': return `${M.monthOf(y)} · ${M.latest(M.RIGHTS, y)}`;
      case 'cuba': return `${Math.floor(M.frac(y) * 365 - 273 + 1)}년 10월, 1962 · ${y < M.CRISIS.found ? "U-2 사진을 분석함" : y < M.CRISIS.speech ? "케네디의 참모들이 비밀리에 논쟁함" : y < M.CRISIS.quarantine ? "케네디가 격리를 발표함" : y < M.CRISIS.deal ? "격리가 유지되고 선박이 돌아감" : "흐루쇼프가 미사일 철수에 동의함"}
핵탄두, 1960: 미국 ${k(M.interp(M.WARHEADS.us, 1960))} · 소련 ${k(M.interp(M.WARHEADS.su, 1960))}`;
      case 'viet': return `${M.monthOf(y)} · ${M.latest(M.VIET_STEPS, y)}
베트남 주둔 미군: 약 ${k(Math.round(M.troopsAt(y)) * 1000)}`;
      case 'great': return `${yr(y)} · 빈곤층(${M.point(M.POVERTY, y)[0]}): 미국인의 ${M.point(M.POVERTY, y)[1].toFixed(1)}%, 65세 이상(${M.point(M.POVERTY_OLD, y)[0]}): ${M.point(M.POVERTY_OLD, y)[1].toFixed(1)}%
지금까지의 위대한 사회 법률: ${M.lawsBy(y)}`;
      case 'vote': return `${M.monthOf(y)} · ${M.latest(M.STRUGGLE, y)}
미시시피, 등록한 비백인 성인: 법 이전 ${M.REG.MS[0]}%, 이후 ${M.REG.MS[1]}%(1967)`;
      case 'expand': return `${yr(y)} · ${M.LANES.flatMap(l => l.marks).filter(m => m[0] <= y).sort((a, b) => a[0] - b[0]).pop()?.[1] ?? "운동들이 시작되다"}`;
      case 'youth': return `${M.monthOf(y)} · ${M.latest(M.YOUTH, y)}
갤럽, ${M.monthOf(M.point(M.MISTAKE, y)[0])}: ${M.point(M.MISTAKE, y)[1]}%가 실수라고 답함`;
      case 'env': return `${yr(y)} · ${M.latest(M.ENV, y)}${y >= 1970 ? `
석유, ${M.point(M.OIL, y)[0]} 평균: 배럴당 $${M.point(M.OIL, y)[1].toFixed(2)}` : ''}`;
      case 'era': return `${yr(y)} · ${M.latest(M.SOCIETY, y)}
ERA: ${M.ERA.need}개 주 중 ${M.eraCount(y)}개 · 정부 신뢰 ${M.point(M.TRUST, y)[1]}%(${M.point(M.TRUST, y)[0]})`;
      case 'synth': return `${yr(y)} · ${NOW.pres}`;
      default: return '';
    }
  },
});
