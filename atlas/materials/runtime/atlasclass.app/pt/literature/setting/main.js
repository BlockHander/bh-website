// Chapter 2: setting, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const hm = m => { const t = 210 + m; return `${Math.floor(t / 60) % 12 || 12}:${String(Math.round(t % 60)).padStart(2, '0')}`; };

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: ['walk'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'contrast': { const u = M.U(s, 'contrast'); return `Catherine: ${u < 0.4 ? "lá fora, na charneca" : u < 0.6 ? `${M.GRANGE_WEEKS} semanas no Grange` : "em casa, mudada"}
tempestade e selvageria · abrigo e boas maneiras`; }
      case 'nest': { const p = M.nestU(M.U(s, 'nest')), k = p.tier.filter(t => t > 0.6).length; return `onde: ${k ? M.PLACES[k - 1] : '…'}
quando: ${p.lamps > 0.5 ? M.TIMES[2] : M.TIMES[1]}`; }
      case 'slope': return page.look.walk ? "colina abaixo, ao entardecer\nda festa à casa do morto" : "no alto da colina: os Sheridan\nlá embaixo: a viela";
      case 'usher': { const k = Math.min(Math.floor(M.usherU(M.U(s, 'usher')).go), M.USHER_MARKS); return `${k} de ${M.USHER_MARKS} expressões em ação
atmosfera: ${k < M.USHER_MARKS ? 'gathering' : 'gloom'}`; }
      case 'heath': { const t = M.heathT(M.U(s, 'heath')); return `${hm(t)} h da tarde
céu ${Math.round(100 * M.skyB(t))}% · charneca ${Math.round(100 * M.heathB(t))}%`; }
      case 'room': { const k = Math.min(Math.floor(M.roomU(M.U(s, 'room')).go + 0.2), M.ROOM.length); return k ? `${M.ROOM[k - 1].what}\n→ ${M.ROOM[k - 1].says}` : "o quarto\n→ a mulher que está nele"; }
      case 'tree': { const p = M.treeU(M.U(s, 'tree')); return p.view > 0.5 ? "at the top\n“a vast and awesome world”" : `subindo: ${Math.round(100 * p.climb)}%
o carvalho, depois o pinheiro`; }
      case 'city': return M.U(s, 'city') < 0.5 ? `Wordsworth, ${M.POEM_YEARS.wordsworth}: dawn, from the bridge
“A sight so touching in its majesty”` : `Blake, ${M.POEM_YEARS.blake}: midnight, in the streets
“Marks of weakness, marks of woe”`;
      case 'fog': return M.fogU(M.U(s, 'fog')).sym > 0.5 ? "a neblina representa\na confusão do tribunal" : "“Fog everywhere”\ndensest at the court";
      case 'woods': { const p = M.woodsU(M.U(s, 'woods')); return p.leave > 0.05 ? "“miles to go before I sleep”\na estrada: o dever" : "“The darkest evening of the year”\nos bosques: o descanso"; }
      case 'stage': return "Trifles (1916), a abertura\nos homens: o fogão · as mulheres: a porta";
      case 'claim': { const p = M.claimU(M.U(s, 'claim')); return p.claim > 0.5 ? "detalhe → função → afirmação\numa interpretação defensável" : `${Math.min(Math.floor(p.go), M.CLAIM_MARKS)} de ${M.CLAIM_MARKS} detalhes reunidos`; }
    }
    return '';
  },
});
