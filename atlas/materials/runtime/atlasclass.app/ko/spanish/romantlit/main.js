// Chapter 4: la literatura romántica, realista y naturalista, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const y = Math.round(M.mapU(M.U(s, 'map')).year), now = M.PERIODS.filter(p => y >= p.a && y <= p.b).map(p => p.name); return `${y}\n${now.length ? now.join(' · ') : "낭만주의자들 이전"}`; }
      case 'storm': { const p = M.stormU(M.U(s, 'storm')); return p.rise > 0.3 ? "“Yo en ti me elevo”\n고양된 자아" : p.rain > 0.3 ? "“todo es confusión, horror profundo”" : p.come > 0.3 ? "“Huracán, huracán, venir te siento”" : "“en calma / Siniestra, misteriosa”인 땅"; }
      case 'rima': { const k = Math.min(Math.floor(M.rimaU(M.U(s, 'rima')).go), 3); return `3쌍 중 ${k}
endecasílabo + heptasílabo: pie quebrado`; }
      case 'medio': return `한 삶에 가해지는 ${M.FORCES.length}가지 힘
유전 · 환경 · 가난 · 관습`;
      case 'medias': { const p = M.mediasU(M.U(s, 'medias')); return p.ship > 0.3 ? "“Y nunca más el barco la recibió”" : p.hurt > 0.5 ? "“Del ojo lastimado, no veía.”" : p.see > 0.5 ? "“¿Qué novidá es ésa?”" : "“ardía mal”인 불"; }
      case 'barco': return `${M.PORTS.map(q => q.name).join(', ')} → ${M.DEST.map(d => d.name).join(', ')}
일다라는 남는다`;
      case 'compare': { const p = M.compareU(M.U(s, 'compare')); return p.theme > 0.5 ? "장치 + 장치 → 비교된 하나의 주제" : p.b > 0.5 ? "텍스트 2: anáfora" : "텍스트 1: apóstrofe"; }
    }
    return '';
  },
});
