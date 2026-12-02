// Chapter 4 of AP African American Studies: Movements and Debates, 1940s–2000s, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n = x => x.toLocaleString('en-US');

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 24 : clock }),   // every run is 30 s: 0.8 of each, all drawn
  readout({ c }, page) {
    switch (page.scene) {
      case 'world': { const y = M.worldYear(c), l = M.linkNow(y); return `${Math.round(y)} · 自 1950 年起独立:${M.independentBy(y)}${l ? `\n${l.y}: ${l.what}` : ''}`; }
      case 'war': return `退伍军人贷款,密西西比 13 个城市,${M.LOANS.year}:${n(M.LOANS.total)} 中的 ${n(M.loansShown(c))}
给黑人退伍军人:${M.LOANS.black}`;
      case 'brown': { const y = M.brownYear(c), e = M.lawAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'city': return "A “Best” · B “Still Desirable”\nC “Definitely Declining” · D “Hazardous”";
      case 'orgs': { const y = M.orgYear(c), r = M.REG.find(q => q.st === 'Miss.'); return `${Math.round(y)}
密西西比,黑人登记率:${r.before}%(1965 年)→ ${r.after}%(1967 年)`; }
      case 'women': return `纽约市学校罢课,${M.WOMEN.boycott}
${n(M.WOMEN.boycotters)} 名学生中的 ${n(M.boycottShown(c) * M.BOYCOTT_PER)}`;
      case 'songs': return M.callU(c) < 0.5 ? "呼:领唱者唱出一句" : "应:合唱队回应";
      case 'power': { const r = M.rowNow(c); return `${r.name}
民权运动:${r.cr}
黑人权力运动:${r.bp}`; }
      case 'inter': return M.meet(c) > 0.95 ? "种族 × 性别 × 阶级:三者交汇之处" : "种族、性别、阶级";
      case 'data': return `家庭财富中位数,${M.WEALTH.y}:$${n(M.WEALTH.black)}(黑人),$${n(M.WEALTH.white)}(白人)
黑人民选官员:约 ${n(M.OFFICIALS[0][1])}(${M.OFFICIALS[0][0]})→ 约 ${n(M.OFFICIALS[1][1])}(${M.OFFICIALS[1][0]})`;
      case 'culture': { const y = M.musicYear(c), g = M.GENRES.filter(q => q.y <= y).pop(); return `${Math.round(y)}${g ? `\nnewest: ${g.name}` : ''}`; }
      case 'future': { const y = M.futureYear(c), e = M.sciAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
