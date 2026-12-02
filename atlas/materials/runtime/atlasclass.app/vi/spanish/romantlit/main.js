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
      case 'map': { const y = Math.round(M.mapU(M.U(s, 'map')).year), now = M.PERIODS.filter(p => y >= p.a && y <= p.b).map(p => p.name); return `${y}\n${now.length ? now.join(' · ') : "trước các nhà Lãng mạn"}`; }
      case 'storm': { const p = M.stormU(M.U(s, 'storm')); return p.rise > 0.3 ? "“Yo en ti me elevo”\ncái tôi được tôn vinh" : p.rain > 0.3 ? "“todo es confusión, horror profundo”" : p.come > 0.3 ? "“Huracán, huracán, venir te siento”" : "vùng đất “en calma / Siniestra, misteriosa”"; }
      case 'rima': { const k = Math.min(Math.floor(M.rimaU(M.U(s, 'rima')).go), 3); return `${k} trên 3 cặp
endecasílabo + heptasílabo: pie quebrado`; }
      case 'medio': return `${M.FORCES.length} lực đè lên một đời người
di truyền · môi trường · nghèo đói · tập quán`;
      case 'medias': { const p = M.mediasU(M.U(s, 'medias')); return p.ship > 0.3 ? "“Y nunca más el barco la recibió”" : p.hurt > 0.5 ? "“Del ojo lastimado, no veía.”" : p.see > 0.5 ? "“¿Qué novidá es ésa?”" : "ngọn lửa “ardía mal”"; }
      case 'barco': return `${M.PORTS.map(q => q.name).join(', ')} → ${M.DEST.map(d => d.name).join(', ')}
Ildara ở lại`;
      case 'compare': { const p = M.compareU(M.U(s, 'compare')); return p.theme > 0.5 ? "thủ pháp + thủ pháp → một chủ đề được so sánh" : p.b > 0.5 ? "Văn bản 2: anáfora" : "Văn bản 1: apóstrofe"; }
    }
    return '';
  },
});
