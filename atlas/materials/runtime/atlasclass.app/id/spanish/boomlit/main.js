// Chapter 7: El Boom latinoamericano, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'boom': { const w = M.WORKS[M.boomK(M.U(s, 'boom'))]; return `${w.author}, “${w.title}”\n${w.book}, ${w.year} · ${w.country}`; }
      case 'borges': { const k = Math.min(Math.floor(M.borgesU(M.U(s, 'borges')).go), M.TASTES.length); return `${k} dari ${M.TASTES.length} selera kini milik Borges
perangkat: desdoblamiento`; }
      case 'sur': { const p = M.surU(M.U(s, 'sur')); return p.dream > 0.5 ? "atau: sebuah mimpi di sanatorium\nakhir yang ambigu" : `Dahlmann: ${M.SUR.stops[Math.min(Math.floor(p.walk * M.SUR.stops.length), M.SUR.stops.length - 1)]}
civilización → barbarie`; }
      case 'perros': return M.perrosU(M.U(s, 'perros')).bark > 0.5 ? "Tonaya: anjing-anjing menggonggong\nIgnacio tak menjawab lagi" : "jalan di malam hari\n“¿No oyes ladrar los perros?”";
      case 'chac': { const p = M.chacU(M.U(s, 'chac')); return `air ${Math.round(100 * p.water)}% · ${p.flesh > 0.5 ? 'flesh' : 'stone'}
masa lalu kembali ke masa kini`; }
      case 'noche': { const p = M.nocheU(M.U(s, 'noche')); return p.swap > 0.5 ? "pembalikan: rimba itu nyata\nkota itu adalah mimpi" : `episode ${p.ep + 1} dari ${M.EPISODES.length}: ${M.EPISODES[p.ep]}
${M.PLANE[p.ep] ? "kota" : "rimba"}`; }
      case 'siesta': return `kota pada jam siesta
menonton: ${Math.floor(M.siestaU(M.U(s, 'siesta')).gaze * (M.WINDOWS + 6))}`;
      case 'ahogado': return `${Math.round(M.HOUSES * M.ahogadoU(M.U(s, 'ahogado')).paint)} dari ${M.HOUSES} rumah dicat ulang
hipérbole · realismo mágico`;
      case 'palabras': return M.palabrasU(M.U(s, 'palabras')).two > 0.3 ? "dua kata rahasia, hanya untuknya\nsang pembaca tak pernah mendengarnya" : "sebuah pidato untuk kerumunan\nkata-kata publik, kekuasaan publik";
      case 'compara': return `Q4: dua teks, satu tema
isi 1–5 · bahasa 1–5`;
    }
    return '';
  },
});
