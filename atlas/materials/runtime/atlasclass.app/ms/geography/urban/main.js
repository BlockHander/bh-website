// Chapter 6 of AP Human Geography: cities and urban land use (Unit 6), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const Y = y => `${Math.floor(y)}`;

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // still: every 30 s run at 22 (things built and held); the models' clock at 4, the concentric zones fully up
  state: (clock, reduced) => ({ c: reduced ? 22 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.coverYear(c); return `${Y(y)}${y > 2018 ? ' (projected)' : ''}   dunia ${Math.round(M.at(M.WORLD, y))}% bandar
(UN WUP 2018)`; }
      case 'hearth': { const y = M.hearthYear(c), h = M.HEARTHS.filter(q => q.y <= y).pop(); return `${M.bce(y)}${h ? `
pusat bandar terkini: ${h.name}, ${h.city}` : ''}`; }
      case 'urban': { const y = M.urbanYear(c), t = M.MEGA[0], d = M.MEGA[1]; return `${Y(y)}${y > 2018.5 ? ' (projected)' : ''}   Tokyo ${M.megaAt(t, y).toFixed(1)} juta · Delhi ${M.megaAt(d, y).toFixed(1)} juta
megabandar: ${M.MEGACITIES[2018]} pada 2018, ${M.MEGACITIES[2030]} menjelang 2030`; }
      case 'global': return `GaWC ${M.GAWC.year}: Alpha++ ${M.tierOf('Alpha++').join(' and ')}
Alpha+ ${M.tierOf('Alpha+').length} · Alpha ${M.tierOf('Alpha').length}`;
      case 'size': { const k = Math.min(Math.floor(M.rankYear(c) * 10), 9), [nm, p] = M.MSA[k]; return `pangkat ${k + 1}: ${nm} ${p.toFixed(2)} juta
petua saiz-pangkat meramalkan ${M.rankSize(k + 1).toFixed(2)} juta`; }
      case 'models': { const md = M.MODELS[M.modelAt(c).k]; return `${md.name}\n${md.who}`; }
      case 'density': { const d = M.probeD(c), u = M.BID.find(r => r.key === M.useAt(d)); return `${d.toFixed(1)} km dari pusat: ${u.name}
tawaran tertinggi ${M.topBid(d).toFixed(0)} (hipotetikal)`; }
      case 'infra': return `${M.INFRA.stations} stesen · ${M.INFRA.trains} kereta api
air dan pembetungan di bawah jalan`;
      case 'sustain': { const k = M.HH * M.builtU(c); return `${Math.round(k)} isi rumah
berselerak ${(k * M.LOT.sprawl).toFixed(1)} ha · padat ${(k * M.LOT.compact).toFixed(2)} ha`; }
      case 'data': { const y = M.dataYear(c); return `${Y(y)}   Detroit ${(M.at(M.DETROIT, y) / 1e6).toFixed(2)} juta
Houston ${(M.at(M.HOUSTON, y) / 1e6).toFixed(2)} juta`; }
      case 'change': { const y = M.changeYear(c); return `${Y(y)}   indeks sewa ${Math.round(M.at(M.RENT, y))}
${M.phaseAt(c).name}`; }
      case 'brown': return M.brownAt(c).name;
      default: return '';
    }
  },
});
