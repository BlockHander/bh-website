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
      case 'cover': return `dunia: ${M.WORLD_DENSITY} orang per km² daratan (2022) ${M.coverNote(M.coverClass(c))}`;
      case 'maps': { const lat = M.tissotLat(c), rob = M.scales(M.robinson, 20 * Math.PI / 180, lat * Math.PI / 180).area;
        return `lingkaran pada ${Math.round(Math.abs(lat))}° ${lat < 0 ? 'S' : 'N'}: Mercator ${f1(M.mercArea(lat))}× luasnya Robinson ${f1(rob)}× · peta luas sama 1.0×`; }
      case 'data': return `lapisan SIG ${M.gisSpread(c) > 0.5 ? 'apart' : 'overlaid'}: daratan, Nil, penduduk, kota Mesir ${Math.round(M.EGYPT.density)} per km²; tempat orang tinggal ≈ ${n(M.egyptValley())}`;
      case 'power': { const u = M.houseU(c) > 0.5; return `DPR setelah sensus ${u ? 2020 : 2010} Texas ${u ? M.SEATS.TX : M.seats2010('TX')} kursi · New York ${u ? M.SEATS.NY : M.seats2010('NY')} kursi`; }
      case 'concepts': return `per 100 orang: ${M.shoppers(1)} datang dari 1 km, ${M.shoppers(5)} dari 5 km perjalanan menurut cincin: ${[1, 2, 3, 4, 5].map(M.ringTrips).join(' · ')}`;
      case 'hei': { const l = M.ditch(c); return `parit −${f1(-l)} m: kincir mengangkatnya ${f1(-l)} m ${M.NL.below}% wilayah Belanda berada di bawah permukaan laut`; }
      case 'scale': return M.splitU(c) > 0.5 ? `negara bagian: Biden ${M.BIDEN.length} dan DC, Trump ${M.TRUMP.length} suara elektoral ${M.VOTE.ev.biden}–${M.VOTE.ev.trump}` : `bangsa: Biden ${f1(M.share('biden'))}%, Trump ${f1(M.share('trump'))}% ${n(M.VOTE.total)} suara`;
      case 'regions': return [`formal: Selatan menurut Sensus, ${M.SOUTH.length} negara bagian dan DC`, `fungsional: terikat pada ${M.NODE.name} oleh arus harian`, "perseptual: Selatan yang dibayangkan orang"][M.regionNow(c)];
      default: return '';
    }
  },
});
