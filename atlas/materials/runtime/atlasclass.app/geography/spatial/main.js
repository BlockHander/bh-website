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
      case 'cover': return `world: ${M.WORLD_DENSITY} people per km² of land (2022)\n${M.coverNote(M.coverClass(c))}`;
      case 'maps': { const lat = M.tissotLat(c), rob = M.scales(M.robinson, 20 * Math.PI / 180, lat * Math.PI / 180).area;
        return `circle at ${Math.round(Math.abs(lat))}° ${lat < 0 ? 'S' : 'N'}: Mercator ${f1(M.mercArea(lat))}× its area\nRobinson ${f1(rob)}× · equal-area maps 1.0×`; }
      case 'data': return `GIS layers ${M.gisSpread(c) > 0.5 ? 'apart' : 'overlaid'}: land, Nile, people, cities\nEgypt ${Math.round(M.EGYPT.density)} per km²; where people live ≈ ${n(M.egyptValley())}`;
      case 'power': { const u = M.houseU(c) > 0.5; return `the House after the ${u ? 2020 : 2010} census\nTexas ${u ? M.SEATS.TX : M.seats2010('TX')} seats · New York ${u ? M.SEATS.NY : M.seats2010('NY')} seats`; }
      case 'concepts': return `per 100 people: ${M.shoppers(1)} come from 1 km, ${M.shoppers(5)} from 5 km\ntrips by ring: ${[1, 2, 3, 4, 5].map(M.ringTrips).join(' · ')}`;
      case 'hei': { const l = M.ditch(c); return `ditch −${f1(-l)} m: the mill lifts it ${f1(-l)} m\n${M.NL.below}% of the Netherlands is below sea level`; }
      case 'scale': return M.splitU(c) > 0.5 ? `states: Biden ${M.BIDEN.length} and DC, Trump ${M.TRUMP.length}\nelectoral votes ${M.VOTE.ev.biden}–${M.VOTE.ev.trump}` : `nation: Biden ${f1(M.share('biden'))}%, Trump ${f1(M.share('trump'))}%\n${n(M.VOTE.total)} votes`;
      case 'regions': return [`formal: the Census South, ${M.SOUTH.length} states and DC`, `functional: tied to ${M.NODE.name} by daily flows`, 'perceptual: the South people imagine'][M.regionNow(c)];
      default: return '';
    }
  },
});
