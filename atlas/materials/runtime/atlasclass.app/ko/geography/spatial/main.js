// Chapter 1 of AP Human Geography: thinking geographically (Unit 1), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n = x => x.toLocaleString('en-US');
const f1 = x => x.toFixed(1);

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // every run is 30 s; at 13.2 every class is up, the circle is far north, the layers are together, the House is 2020's,
  // the states are split, and the functional region is showing
  state: (clock, reduced) => ({ c: reduced ? 13.2 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': return `세계: 토지 km²당 인구 ${M.WORLD_DENSITY}명(2022년)
${M.coverNote(M.coverClass(c))}`;
      case 'maps': { const lat = M.tissotLat(c), rob = M.scales(M.robinson, 20 * Math.PI / 180, lat * Math.PI / 180).area;
        return `${Math.round(Math.abs(lat))}° ${lat < 0 ? 'S' : 'N'}의 원: 메르카토르 면적 ${f1(M.mercArea(lat))}×
로빈슨 ${f1(rob)}× · 정적 도법 1.0×`; }
      case 'data': return `GIS 층 ${M.gisSpread(c) > 0.5 ? 'apart' : 'overlaid'}: 땅, 나일강, 사람, 도시
이집트 km²당 ${Math.round(M.EGYPT.density)}. 사람이 사는 곳 ≈ ${n(M.egyptValley())}`;
      case 'power': { const u = M.houseU(c) > 0.5; return `${u ? 2020 : 2010}년 인구 조사 뒤의 하원
텍사스 ${u ? M.SEATS.TX : M.seats2010('TX')}석 · 뉴욕 ${u ? M.SEATS.NY : M.seats2010('NY')}석`; }
      case 'concepts': return `100명당: ${M.shoppers(1)}명은 1 km, ${M.shoppers(5)}명은 5 km에서 옴
고리별 방문: ${[1, 2, 3, 4, 5].map(M.ringTrips).join(' · ')}`;
      case 'hei': { const l = M.ditch(c); return `도랑 −${f1(-l)} m: 풍차가 ${f1(-l)} m 퍼 올림
네덜란드의 ${M.NL.below}%가 해수면보다 낮음`; }
      case 'scale': return M.splitU(c) > 0.5 ? `주: 바이든 ${M.BIDEN.length}개와 DC, 트럼프 ${M.TRUMP.length}개
선거인단 ${M.VOTE.ev.biden}–${M.VOTE.ev.trump}` : `전국: 바이든 ${f1(M.share('biden'))}%, 트럼프 ${f1(M.share('trump'))}%
${n(M.VOTE.total)}표`;
      case 'regions': return [`등질 지역: 인구 조사국이 정한 남부, ${M.SOUTH.length}개 주와 DC`, `기능 지역: 일상적인 흐름으로 ${M.NODE.name}에 묶임`, "인지 지역: 사람들이 상상하는 남부"][M.regionNow(c)];
      default: return '';
    }
  },
});
