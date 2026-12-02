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
      case 'borges': { const k = Math.min(Math.floor(M.borgesU(M.U(s, 'borges')).go), M.TASTES.length); return `${k} daripada ${M.TASTES.length} citarasa kini milik Borges
device: desdoblamiento`; }
      case 'sur': { const p = M.surU(M.U(s, 'sur')); return p.dream > 0.5 ? "atau: mimpi di sanatorium\npengakhiran yang taksa" : `Dahlmann: ${M.SUR.stops[Math.min(Math.floor(p.walk * M.SUR.stops.length), M.SUR.stops.length - 1)]}
civilización → barbarie`; }
      case 'perros': return M.perrosU(M.U(s, 'perros')).bark > 0.5 ? "Tonaya: anjing menyalak\nIgnacio tidak lagi menjawab" : "jalan pada waktu malam\n“¿No oyes ladrar los perros?”";
      case 'chac': { const p = M.chacU(M.U(s, 'chac')); return `air ${Math.round(100 * p.water)}% · ${p.flesh > 0.5 ? 'flesh' : 'stone'}
masa lalu kembali ke masa kini`; }
      case 'noche': { const p = M.nocheU(M.U(s, 'noche')); return p.swap > 0.5 ? "pembalikan: hutan itu nyata\nbandar itu mimpi" : `episod ${p.ep + 1} daripada ${M.EPISODES.length}: ${M.EPISODES[p.ep]}
${M.PLANE[p.ep] ? "bandar itu" : "hutan"}`; }
      case 'siesta': return `pekan pada waktu siesta
menonton: ${Math.floor(M.siestaU(M.U(s, 'siesta')).gaze * (M.WINDOWS + 6))}`;
      case 'ahogado': return `${Math.round(M.HOUSES * M.ahogadoU(M.U(s, 'ahogado')).paint)} daripada ${M.HOUSES} rumah dicat semula
hipérbole · realismo mágico`;
      case 'palabras': return M.palabrasU(M.U(s, 'palabras')).two > 0.3 ? "dua perkataan rahsia, untuknya sahaja\npembaca tidak pernah mendengarnya" : "ucapan untuk orang ramai\nkata-kata awam, kuasa awam";
      case 'compara': return `S4: dua teks, satu tema
kandungan 1–5 · bahasa 1–5`;
    }
    return '';
  },
});
