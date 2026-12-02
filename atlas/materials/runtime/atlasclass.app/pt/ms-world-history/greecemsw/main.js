// World History 6–7, chapter 7: ancient Greece, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: ['war'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 16 : clock }),   // 16 s: hands up, Xerxes at Thermopylae, the Parthenon roofed, Alexander in Central Asia
  readout({ c }, page) {
    switch (page.scene) {
      case 'sea': return `${M.POLEIS.length} cidades-estado e ${M.COLONIES.length} colônias mostradas
colonos gregos partem para novas cidades`;
      case 'war': { const b = [...M.BATTLES].reverse().find(x => M.battleOn(x, c) > 0.5); return `${M.yr(M.warYear(c))}\n${b ? `${b.name}: ${b.win}` : M.warU(c) < 0.4 ? "A frota de Dario navega para Atenas" : "O exército de Xerxes marcha para o sul"}`; }
      case 'athens': { const v = M.voteCount(c); return v ? `votos: ${v.yes} a favor, ${v.no} contra
${v.yes > v.no ? "a proposta é aprovada" : "a proposta é rejeitada"}` : "a Assembleia debate\nsó cidadãos podem votar"; }
      case 'sparta': return `${M.SPARTA.kings} reis · ${M.SPARTA.elders} anciãos · ${M.SPARTA.ephors} éforos
os hilotas são muito mais numerosos que os espartanos`;
      case 'golden': return `colunas erguidas: ${M.colsUp(c)} de ${M.COLS}
construído ${M.span(...M.PARTH.built)}`;
      case 'alex': { const s = M.stopAt(M.marchU(c)); return `${M.yr(s[3])}
Alexandre em ${s[0]}`; }
      default: return '';
    }
  },
});
