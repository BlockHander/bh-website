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
      case 'cover': return `mundo: ${M.WORLD_DENSITY} personas por km² de tierra (2022)
${M.coverNote(M.coverClass(c))}`;
      case 'maps': { const lat = M.tissotLat(c), rob = M.scales(M.robinson, 20 * Math.PI / 180, lat * Math.PI / 180).area;
        return `círculo a ${Math.round(Math.abs(lat))}° ${lat < 0 ? 'S' : 'N'}: Mercator ${f1(M.mercArea(lat))}× su área
Robinson ${f1(rob)}× · mapas de áreas iguales 1.0×`; }
      case 'data': return `capas del SIG ${M.gisSpread(c) > 0.5 ? 'apart' : 'overlaid'}: tierra, Nilo, población, ciudades
Egipto ${Math.round(M.EGYPT.density)} por km²; donde vive la gente ≈ ${n(M.egyptValley())}`;
      case 'power': { const u = M.houseU(c) > 0.5; return `la Cámara después del censo de ${u ? 2020 : 2010}
Texas ${u ? M.SEATS.TX : M.seats2010('TX')} escaños · Nueva York ${u ? M.SEATS.NY : M.seats2010('NY')} escaños`; }
      case 'concepts': return `por cada 100 personas: ${M.shoppers(1)} vienen de 1 km, ${M.shoppers(5)} de 5 km
viajes por anillo: ${[1, 2, 3, 4, 5].map(M.ringTrips).join(' · ')}`;
      case 'hei': { const l = M.ditch(c); return `canal −${f1(-l)} m: el molino lo sube ${f1(-l)} m
${M.NL.below}% de los Países Bajos está bajo el nivel del mar`; }
      case 'scale': return M.splitU(c) > 0.5 ? `estados: Biden ${M.BIDEN.length} y DC, Trump ${M.TRUMP.length}
votos electorales ${M.VOTE.ev.biden}–${M.VOTE.ev.trump}` : `nación: Biden ${f1(M.share('biden'))}%, Trump ${f1(M.share('trump'))}%
${n(M.VOTE.total)} votos`;
      case 'regions': return [`formal: el Sur del Censo, ${M.SOUTH.length} estados y DC`, `funcional: vinculado a ${M.NODE.name} por flujos diarios`, "de percepción: el Sur que la gente imagina"][M.regionNow(c)];
      default: return '';
    }
  },
});
