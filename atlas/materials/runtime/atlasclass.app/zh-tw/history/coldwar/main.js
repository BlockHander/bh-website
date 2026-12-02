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
      case 'world': return `${yr(y)} · ${M.latest(M.HOT.map(h => [h[0], h[1]]), y, "戰時同盟瓦解")}`;
      case 'europe': return `${M.monthOf(y)} · 韓國：${M.latest(M.KOREA_STEPS, y)}（聯合國一方控制 ${Math.round(100 * NOW.unShare)}%）
歐洲：${M.latest(M.EUROPE_STEPS, y)} · 馬歇爾援助 $${(M.MARSHALL_TOTAL / 1000 * M.marshallSpent(y)).toFixed(1)} bn · 空運 ${M.airTons(y).toFixed(2)} Mt`;
      case 'red': return `${M.monthOf(y)} · ${M.latest(M.RED, y)}`;
      case 'sun': return `${yr(y)} · 出生人數 ${M.point(M.BIRTHS, y)[1].toFixed(2)} 百萬（${M.point(M.BIRTHS, y)[0]}）
加利福尼亞 ${M.popAt('CA', Math.max(y, 1950)).toFixed(1)} M · 佛羅里達 ${M.popAt('FL', Math.max(y, 1950)).toFixed(1)} M · 紐約 ${M.popAt('NY', Math.max(y, 1950)).toFixed(1)} M`;
      case 'levit': return `${yr(y)} · 有電視的家庭（${M.point(M.TV, y)[0]} 年 1 月）：${M.point(M.TV, y)[1].toFixed(1)}%
${M.latest(M.CULTURE, y, "《退伍軍人權利法案》與聯邦住宅管理局為新房屋提供融資")}`;
      case 'rights': return `${M.monthOf(y)} · ${M.latest(M.RIGHTS, y)}`;
      case 'cuba': return `${Math.floor(M.frac(y) * 365 - 273 + 1)} 年 10 月，1962 · ${y < M.CRISIS.found ? "研判 U-2 偵察機拍攝的照片" : y < M.CRISIS.speech ? "甘迺迪的顧問們秘密辯論" : y < M.CRISIS.quarantine ? "甘迺迪宣布隔離封鎖" : y < M.CRISIS.deal ? "隔離封鎖奏效；船隻掉頭" : "赫魯雪夫同意撤除飛彈"}
核彈頭，1960：美國 ${k(M.interp(M.WARHEADS.us, 1960))} · 蘇聯 ${k(M.interp(M.WARHEADS.su, 1960))}`;
      case 'viet': return `${M.monthOf(y)} · ${M.latest(M.VIET_STEPS, y)}
駐越南美軍：約 ${k(Math.round(M.troopsAt(y)) * 1000)}`;
      case 'great': return `${yr(y)} · 貧窮人口（${M.point(M.POVERTY, y)[0]}）：美國人的 ${M.point(M.POVERTY, y)[1].toFixed(1)}%；65 歲以上（${M.point(M.POVERTY_OLD, y)[0]}）：${M.point(M.POVERTY_OLD, y)[1].toFixed(1)}%
至今的大社會法案：${M.lawsBy(y)}`;
      case 'vote': return `${M.monthOf(y)} · ${M.latest(M.STRUGGLE, y)}
密西西比州，登記的非白人成年人：法案前 ${M.REG.MS[0]}%，法案後 ${M.REG.MS[1]}%（1967）`;
      case 'expand': return `${yr(y)} · ${M.LANES.flatMap(l => l.marks).filter(m => m[0] <= y).sort((a, b) => a[0] - b[0]).pop()?.[1] ?? "各項運動開始"}`;
      case 'youth': return `${M.monthOf(y)} · ${M.latest(M.YOUTH, y)}
蓋洛普民調，${M.monthOf(M.point(M.MISTAKE, y)[0])}：${M.point(M.MISTAKE, y)[1]}% 稱之為錯誤`;
      case 'env': return `${yr(y)} · ${M.latest(M.ENV, y)}${y >= 1970 ? `
石油，${M.point(M.OIL, y)[0]} 平均：每桶 $${M.point(M.OIL, y)[1].toFixed(2)}` : ''}`;
      case 'era': return `${yr(y)} · ${M.latest(M.SOCIETY, y)}
平等權利修正案：${M.ERA.need} 個州中的 ${M.eraCount(y)} 個 · 對政府的信任 ${M.point(M.TRUST, y)[1]}%（${M.point(M.TRUST, y)[0]}）`;
      case 'synth': return `${yr(y)} · ${NOW.pres}`;
      default: return '';
    }
  },
});
