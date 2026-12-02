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
      case 'cover': return `mundo: ${M.WORLD_DENSITY} pessoas por km² de terra (2022)
${M.coverNote(M.coverClass(c))}`;
      case 'maps': { const lat = M.tissotLat(c), rob = M.scales(M.robinson, 20 * Math.PI / 180, lat * Math.PI / 180).area;
        return `círculo a ${Math.round(Math.abs(lat))}° ${lat < 0 ? 'S' : 'N'}: Mercator ${f1(M.mercArea(lat))}× sua área
Robinson ${f1(rob)}× · mapas de áreas iguais 1.0×`; }
      case 'data': return `camadas do SIG ${M.gisSpread(c) > 0.5 ? 'apart' : 'overlaid'}: terra, Nilo, pessoas, cidades
Egito ${Math.round(M.EGYPT.density)} por km²; onde as pessoas vivem ≈ ${n(M.egyptValley())}`;
      case 'power': { const u = M.houseU(c) > 0.5; return `a Câmara depois do censo de ${u ? 2020 : 2010}
Texas ${u ? M.SEATS.TX : M.seats2010('TX')} cadeiras · Nova York ${u ? M.SEATS.NY : M.seats2010('NY')} cadeiras`; }
      case 'concepts': return `a cada 100 pessoas: ${M.shoppers(1)} vêm de 1 km, ${M.shoppers(5)} de 5 km
viagens por anel: ${[1, 2, 3, 4, 5].map(M.ringTrips).join(' · ')}`;
      case 'hei': { const l = M.ditch(c); return `vala −${f1(-l)} m: o moinho a eleva ${f1(-l)} m
${M.NL.below}% dos Países Baixos está abaixo do nível do mar`; }
      case 'scale': return M.splitU(c) > 0.5 ? `estados: Biden ${M.BIDEN.length} e DC, Trump ${M.TRUMP.length}
votos no colégio eleitoral ${M.VOTE.ev.biden}–${M.VOTE.ev.trump}` : `nação: Biden ${f1(M.share('biden'))}%, Trump ${f1(M.share('trump'))}%
${n(M.VOTE.total)} votos`;
      case 'regions': return [`formal: o Sul do Censo, ${M.SOUTH.length} estados e DC`, `funcional: ligado a ${M.NODE.name} por fluxos diários`, "perceptiva: o Sul que as pessoas imaginam"][M.regionNow(c)];
      default: return '';
    }
  },
});
