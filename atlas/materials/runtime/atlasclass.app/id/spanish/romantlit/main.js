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
      case 'map': { const y = Math.round(M.mapU(M.U(s, 'map')).year), now = M.PERIODS.filter(p => y >= p.a && y <= p.b).map(p => p.name); return `${y}\n${now.length ? now.join(' · ') : "sebelum para Romantik"}`; }
      case 'storm': { const p = M.stormU(M.U(s, 'storm')); return p.rise > 0.3 ? "“Yo en ti me elevo”\ndiri yang ditinggikan" : p.rain > 0.3 ? "“todo es confusión, horror profundo”" : p.come > 0.3 ? "“Huracán, huracán, venir te siento”" : "tanah “en calma / Siniestra, misteriosa”"; }
      case 'rima': { const k = Math.min(Math.floor(M.rimaU(M.U(s, 'rima')).go), 3); return `${k} dari 3 pasang
endecasílabo + heptasílabo: pie quebrado`; }
      case 'medio': return `${M.FORCES.length} kekuatan atas satu kehidupan
keturunan · lingkungan · kemiskinan · adat`;
      case 'medias': { const p = M.mediasU(M.U(s, 'medias')); return p.ship > 0.3 ? "“Y nunca más el barco la recibió”" : p.hurt > 0.5 ? "“Del ojo lastimado, no veía.”" : p.see > 0.5 ? "“¿Qué novidá es ésa?”" : "api yang “ardía mal”"; }
      case 'barco': return `${M.PORTS.map(q => q.name).join(', ')} → ${M.DEST.map(d => d.name).join(', ')} Ildara tetap tinggal`;
      case 'compare': { const p = M.compareU(M.U(s, 'compare')); return p.theme > 0.5 ? "perangkat + perangkat → satu tema dibandingkan" : p.b > 0.5 ? "Teks 2: anáfora" : "Teks 1: apóstrofe"; }
    }
    return '';
  },
});
