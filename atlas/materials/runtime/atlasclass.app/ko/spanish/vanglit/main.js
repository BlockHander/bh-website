// Chapter 6 of AP Spanish Literature and Culture: teatro y poesía del siglo XX (Unit 6), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const y = M.mapYear(M.U(s, 'map')), w = [...M.WORKS].reverse().find(x => x.year <= y); return `${Math.round(y)}\n${w ? `${w.who.split(' ').at(-1)}, ${w.year}` : "세기가 열리다"}`; }
      case 'house': { const p = M.houseU(M.U(s, 'house')); return `${M.MOURNING_YEARS}년의 상
아델라: ${p.go > 0.5 ? "문간에서" : 'inside'}`; }
      case 'dog': { const f = M.dogU(M.U(s, 'dog')).fall; return `배우 ${M.ACTORS}명, 모든 역
남자: ${f > 0.8 ? "개" : f > 0.3 ? "개가 되어 가다" : "남자"}`; }
      case 'road': { const p = M.roadU(M.U(s, 'road')); return p.led > 0.05 ? "“entre los cinco tricornios”\n감옥으로" : p.guards > 0.3 ? "느릅나무\n“codo con codo”" : "“va a Sevilla a ver los toros”\n자유로움"; }
      case 'meter': { const p = M.meterU(M.U(s, 'meter')); return `8음절 중 ${Math.min(Math.floor(p.count), 8)}
모음운 ${M.ASSONANCE}${p.ties > 0.5 ? " 짝수 행마다" : ''}`; }
      case 'city': return "자유시, 수미상관 반복\n“Sucede que …”";
      case 'abuelos': { const p = M.abuelosU(M.U(s, 'abuelos')), k = Math.min(Math.floor(p.climb), M.STEPS.length - 1); return `기옌 ${M.WORKS[2].year}: 두 할아버지
모레혼 ${M.WORKS[7].year}: ${M.STEPS[k]}`; }
      case 'mirror': return "desdoblamiento\n“yo” 대 “tú”";
      case 'tear': { const p = M.tearU(M.U(s, 'tear')); return p.weigh > 0.3 ? "“Dolor de siglos”\n“Todo su peso”" : "11 · 11 · 11 · 5\n눈물 한 방울"; }
      case 'explain': { const p = M.explainU(M.U(s, 'explain')); return p.theme > 0.5 ? "단서 → 시대 → 주제\n로르카, 1928" : `단서 ${M.CLUES}개 중 ${Math.min(Math.floor(p.go), M.CLUES)}`; }
    }
    return '';
  },
});
