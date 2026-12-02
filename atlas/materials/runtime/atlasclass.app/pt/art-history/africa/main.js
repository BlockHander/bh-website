// Unit 6 of AP Art History: Africa, 1100–1980 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { work } from '../works.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': { const y = M.mapYear(u); return `${y} d.C.
${Object.keys(M.SITE).filter(n => work(+n).y[0] <= y).length} de ${M.UNIT.works} obras`; }
      case 'djenne': return `${M.monthOf(u)}
plataforma a ${M.DJENNE.plat} m acima do mercado`;
      case 'benin': return `chefe ${Math.round(M.RANKS[0].h * 100)}%, guerreiros ${Math.round(M.RANKS[1].h * 100)}%
acompanhantes ${Math.round(M.RANKS[2].h * 100)}% da altura`;
      case 'stool': return `${M.tipU(u) > 0.5 ? "de lado, sobre o próprio banco" : "descendo do céu"}
nunca se senta nele, nunca toca o chão`;
      case 'ndop': return `${M.NDOP.cm} cm
cabeça com cerca de um terço da figura`;
      case 'nkisi': return `um prego para cada juramento
${M.NKISI.cm} cm`;
      case 'pwo': return "rosto de mulher\ndançada por um homem";
      case 'ikenga': return "chifres: força\nfaca: a mão direita";
      case 'aka': return "contas: riqueza\nelefante e leopardo: o rei";
      case 'olowe': return `${work(180).artist}\n${work(180).date}`;
      case 'mblo': return "máscara e retratada\num retrato em performance";
      case 'sowei': return "usada por mulheres\niniciação Sande";
      case 'lukasa': return `conta ${Math.min(Math.floor(M.readU(u) * (M.LUKASA.stops - 1)) + 1, M.LUKASA.stops)} de ${M.LUKASA.stops}
lida em voz alta, nunca igual duas vezes`;
      case 'byeri': return `${M.byeriState(u)}\n${work(179).date}`;
      case 'zimbabwe': { const r = M.readingAt(u); return u < 0.5 ? `muro com ${M.ZIMB.h} m de altura e ${M.ZIMB.len} m de comprimento
torre com ${M.ZIMB.tower} m` : `${r.y}\n${r.who}`; }
    }
    return '';
  },
});
