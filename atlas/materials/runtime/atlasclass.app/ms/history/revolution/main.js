// Chapter 3 of US history: Revolution and the Constitution, 1754–1800, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const last = (list, y) => (M.at(list, y) || list[0]);

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: ['syw', 'west', 'war', 'abol', 'ratify'],
  buildWorld,
  // reduced motion: each scene's still is the same moment of its clock, chosen to show the idea (the snake joined,
  // Saratoga, the Tea Party, the Constitution in force…)
  state: (clock, reduced) => ({ c: reduced ? 24 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'snake': { const j = M.snakeJoin(c); return `“Join, or Die”: ${M.SNAKE.paper}, ${M.SNAKE.date}
${j > 0.97 ? "lapan kepingan bercantum" : j < 0.03 ? "lapan kepingan, berasingan" : 'joining'}`; }
      case 'syw': { const y = M.sywYear(c), e = last(M.SYW_EVENTS, y); return `${M.monthOf(y)}\n${e[1]}`; }
      case 'tax': { const y = M.taxYear(c), a = M.ACTS.filter(x => y >= x.y).pop(); return `${Math.floor(y)}${a ? ` · ${a.name}` : ''}`; }
      case 'press': return `Common Sense, ${M.PRESS.cs.date} · ${M.PRESS.cs.pages} halaman
helai ${M.pulls(c) % M.PRESS.pulls + 1} daripada ${M.PRESS.pulls} pada mesin cetak`;
      case 'war': { const y = M.warYear(c), n = last(M.WAR_NOTES, y); return `${M.monthOf(y)}\n${n[1]}`; }
      case 'abol': { const y = M.abolYear(c), n = M.ABOLITION.filter(r => y >= r[1]).length; return `${Math.floor(y)} · ${n} daripada ${M.ABOLITION.length} negeri utara menghapuskan perhambaan`; }
      case 'art': { const v = M.artVote(c); return `${v.half ? 'amendment' : "langkah utama"}: ${v.yes} daripada ${v.need} diperlukan${v.done ? (v.passed ? " · lulus" : " · gagal") : ''}`; }
      case 'ratify': { const y = M.ratYear(c), n = M.ratifiedBy(y); return `${M.monthOf(y)} · ${n} daripada 13 mengesahkan (${M.RAT.needed} diperlukan)${n >= M.RAT.needed ? "\nPerlembagaan berkuat kuasa di kalangan mereka" : ''}`; }
      case 'con': return `${M.CHECKS[M.checkAt(c)][1]}
Dewan Perwakilan ${M.HOUSE_1792} kerusi (${M.EXTRA_ALL} daripada kiraan tiga perlima) · Senat ${M.SENATE_1792}`;
      case 'debt': return `hutang untuk dibiayai: kira-kira $${M.DEBT_ALL} juta
hutang negeri ditanggung: sehingga $${M.DEBT.assumed} juta`;
      case 'ident': return (M.at(M.BUILD, M.identU(c)) || M.BUILD[0])[1];
      case 'west': { const y = M.westYear(c), n = 13 + M.ADMITTED.filter(r => y >= r[1]).length, e = M.WEST_EVENTS.filter(x => y >= x[0]).pop(); return `${Math.floor(y)} · ${n} negeri${y >= 1790 ? ` · banci ${y >= 1800 ? 1800 : 1790}: ${M.fmt(M.POP[y >= 1800 ? 1800 : 1790])}` : ''}${e ? `\n${e[1]}` : ''}`; }
      case 'syn': { const y = M.synYear(c), e = M.SYN_EVENTS.filter(x => y >= x[0]).pop(); return `${Math.floor(y)} · kira-kira ${M.popAt(y).toFixed(2)} juta penduduk${e ? `\n${e[1]}` : ''}`; }
      default: return '';
    }
  },
});
