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
      case 'map': { const y = Math.round(M.mapU(M.U(s, 'map')).year), now = M.PERIODS.filter(p => y >= p.a && y <= p.b).map(p => p.name); return `${y}\n${now.length ? now.join(' · ') : "रोमांटिकों से पहले"}`; }
      case 'storm': { const p = M.stormU(M.U(s, 'storm')); return p.rise > 0.3 ? "“Yo en ti me elevo”\nआत्म का उत्कर्ष" : p.rain > 0.3 ? "“todo es confusión, horror profundo”" : p.come > 0.3 ? "“Huracán, huracán, venir te siento”" : "भूमि “en calma / Siniestra, misteriosa”"; }
      case 'rima': { const k = Math.min(Math.floor(M.rimaU(M.U(s, 'rima')).go), 3); return `3 जोड़ों में से ${k}
endecasílabos + heptasílabo: pie quebrado`; }
      case 'medio': return `एक जीवन पर ${M.FORCES.length} शक्तियाँ
आनुवंशिकता · परिवेश · ग़रीबी · रीति`;
      case 'medias': { const p = M.mediasU(M.U(s, 'medias')); return p.ship > 0.3 ? "“Y nunca más el barco la recibió”" : p.hurt > 0.5 ? "“Del ojo lastimado, no veía.”" : p.see > 0.5 ? "“¿Qué novidá es ésa?”" : "आग “ardía mal”"; }
      case 'barco': return `${M.PORTS.map(q => q.name).join(', ')} → ${M.DEST.map(d => d.name).join(', ')}
इल्दारा रुकी रहती है`;
      case 'compare': { const p = M.compareU(M.U(s, 'compare')); return p.theme > 0.5 ? "अलंकार + अलंकार → एक तुलनात्मक विषय" : p.b > 0.5 ? "पाठ 2: anáfora" : "पाठ 1: apóstrofe"; }
    }
    return '';
  },
});
