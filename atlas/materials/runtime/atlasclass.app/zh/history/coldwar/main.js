// Chapter 8 of US history: Cold War and civil rights, 1945–1980, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld, NOW } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const k = x => Math.round(x).toLocaleString('en-US');
const yr = y => `${Math.floor(y)}`;

startBook({
  no: 8, PAGES, PLATES, equations: false, clock0: 11.5,   // open on the early 1960s, when the world's blocs are all drawn
  lookKeys: ['sun', 'cuba', 'vote', 'era'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const y = M.yearOf(page.scene, s);
    switch (page.scene) {
      case 'world': return `${yr(y)} · ${M.latest(M.HOT.map(h => [h[0], h[1]]), y, "战时同盟破裂")}`;
      case 'europe': return `${M.monthOf(y)} · 朝鲜：${M.latest(M.KOREA_STEPS, y)}（联合国一方控制 ${Math.round(100 * NOW.unShare)}%）
欧洲：${M.latest(M.EUROPE_STEPS, y)} · 马歇尔援助 $${(M.MARSHALL_TOTAL / 1000 * M.marshallSpent(y)).toFixed(1)} bn · 空运 ${M.airTons(y).toFixed(2)} Mt`;
      case 'red': return `${M.monthOf(y)} · ${M.latest(M.RED, y)}`;
      case 'sun': return `${yr(y)} · 出生人数 ${M.point(M.BIRTHS, y)[1].toFixed(2)} million（${M.point(M.BIRTHS, y)[0]}）
加利福尼亚 ${M.popAt('CA', Math.max(y, 1950)).toFixed(1)} M · 佛罗里达 ${M.popAt('FL', Math.max(y, 1950)).toFixed(1)} M · 纽约 ${M.popAt('NY', Math.max(y, 1950)).toFixed(1)} M`;
      case 'levit': return `${yr(y)} · 有电视的家庭（${M.point(M.TV, y)[0]} 年 1 月）：${M.point(M.TV, y)[1].toFixed(1)}%
${M.latest(M.CULTURE, y, "《退伍军人法》和联邦住房管理局为新住宅提供资金")}`;
      case 'rights': return `${M.monthOf(y)} · ${M.latest(M.RIGHTS, y)}`;
      case 'cuba': return `10 月 ${Math.floor(M.frac(y) * 365 - 273 + 1)} 日，1962 年 · ${y < M.CRISIS.found ? "U-2 照片被研究" : y < M.CRISIS.speech ? "肯尼迪的顾问们秘密辩论" : y < M.CRISIS.quarantine ? "肯尼迪宣布隔离封锁" : y < M.CRISIS.deal ? "隔离封锁生效；船只掉头" : "赫鲁晓夫同意撤走导弹"}
核弹头，1960 年：美国 ${k(M.interp(M.WARHEADS.us, 1960))} · 苏联 ${k(M.interp(M.WARHEADS.su, 1960))}`;
      case 'viet': return `${M.monthOf(y)} · ${M.latest(M.VIET_STEPS, y)}
驻越南美军：约 ${k(Math.round(M.troopsAt(y)) * 1000)}`;
      case 'great': return `${yr(y)} · 贫困人口（${M.point(M.POVERTY, y)[0]}）：占美国人的 ${M.point(M.POVERTY, y)[1].toFixed(1)}%；65 岁及以上（${M.point(M.POVERTY_OLD, y)[0]}）：${M.point(M.POVERTY_OLD, y)[1].toFixed(1)}%
迄今的伟大社会法律：${M.lawsBy(y)}`;
      case 'vote': return `${M.monthOf(y)} · ${M.latest(M.STRUGGLE, y)}
密西西比，登记的非白人成年人：该法案之前 ${M.REG.MS[0]}%，之后 ${M.REG.MS[1]}%（1967）`;
      case 'expand': return `${yr(y)} · ${M.LANES.flatMap(l => l.marks).filter(m => m[0] <= y).sort((a, b) => a[0] - b[0]).pop()?.[1] ?? "各项运动开始"}`;
      case 'youth': return `${M.monthOf(y)} · ${M.latest(M.YOUTH, y)}
盖洛普，${M.monthOf(M.point(M.MISTAKE, y)[0])}：${M.point(M.MISTAKE, y)[1]}% 称之为错误`;
      case 'env': return `${yr(y)} · ${M.latest(M.ENV, y)}${y >= 1970 ? `
石油，${M.point(M.OIL, y)[0]} 平均：每桶 $${M.point(M.OIL, y)[1].toFixed(2)}` : ''}`;
      case 'era': return `${yr(y)} · ${M.latest(M.SOCIETY, y)}
平等权利修正案：${M.ERA.need} 个州中的 ${M.eraCount(y)} 个 · 对政府的信任 ${M.point(M.TRUST, y)[1]}%（${M.point(M.TRUST, y)[0]}）`;
      case 'synth': return `${yr(y)} · ${NOW.pres}`;
      default: return '';
    }
  },
});
