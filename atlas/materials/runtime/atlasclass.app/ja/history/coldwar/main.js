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
      case 'world': return `${yr(y)} · ${M.latest(M.HOT.map(h => [h[0], h[1]]), y, "戦時中の同盟が崩れる")}`;
      case 'europe': return `${M.monthOf(y)} · 朝鮮:${M.latest(M.KOREA_STEPS, y)}(国連側が${Math.round(100 * NOW.unShare)}%を保持)
ヨーロッパ:${M.latest(M.EUROPE_STEPS, y)} · マーシャル援助 ${(M.MARSHALL_TOTAL / 1000 * M.marshallSpent(y)).toFixed(1)} bn ドル · 空輸 ${M.airTons(y).toFixed(2)} Mt`;
      case 'red': return `${M.monthOf(y)} · ${M.latest(M.RED, y)}`;
      case 'sun': return `${yr(y)} · 出生数 ${M.point(M.BIRTHS, y)[1].toFixed(2)} 百万(${M.point(M.BIRTHS, y)[0]})
カリフォルニア ${M.popAt('CA', Math.max(y, 1950)).toFixed(1)} M · フロリダ ${M.popAt('FL', Math.max(y, 1950)).toFixed(1)} M · ニューヨーク ${M.popAt('NY', Math.max(y, 1950)).toFixed(1)} M`;
      case 'levit': return `${yr(y)} · テレビのある家庭(${M.point(M.TV, y)[0]}月):${M.point(M.TV, y)[1].toFixed(1)}%
${M.latest(M.CULTURE, y, "復員兵援護法とFHAが新しい住宅に融資する")}`;
      case 'rights': return `${M.monthOf(y)} · ${M.latest(M.RIGHTS, y)}`;
      case 'cuba': return `${Math.floor(M.frac(y) * 365 - 273 + 1)}年10月、1962年 · ${y < M.CRISIS.found ? "U-2の写真が分析される" : y < M.CRISIS.speech ? "ケネディの顧問団が密かに議論する" : y < M.CRISIS.quarantine ? "ケネディが隔離措置を発表" : y < M.CRISIS.deal ? "隔離が維持され、船が引き返す" : "フルシチョフがミサイルの撤去に同意"}
弾頭数、1960年:アメリカ ${k(M.interp(M.WARHEADS.us, 1960))} · ソ連 ${k(M.interp(M.WARHEADS.su, 1960))}`;
      case 'viet': return `${M.monthOf(y)} · ${M.latest(M.VIET_STEPS, y)}
ベトナムの米軍:約${k(Math.round(M.troopsAt(y)) * 1000)}`;
      case 'great': return `${yr(y)} · 貧困(${M.point(M.POVERTY, y)[0]}):アメリカ人の${M.point(M.POVERTY, y)[1].toFixed(1)}%、65歳以上(${M.point(M.POVERTY_OLD, y)[0]}):${M.point(M.POVERTY_OLD, y)[1].toFixed(1)}%
これまでの偉大な社会の法律:${M.lawsBy(y)}`;
      case 'vote': return `${M.monthOf(y)} · ${M.latest(M.STRUGGLE, y)}
ミシシッピ、登録した非白人の成人:法の前は${M.REG.MS[0]}%、法の後は${M.REG.MS[1]}%(1967年)`;
      case 'expand': return `${yr(y)} · ${M.LANES.flatMap(l => l.marks).filter(m => m[0] <= y).sort((a, b) => a[0] - b[0]).pop()?.[1] ?? "運動が始まる"}`;
      case 'youth': return `${M.monthOf(y)} · ${M.latest(M.YOUTH, y)}
ギャラップ、${M.monthOf(M.point(M.MISTAKE, y)[0])}:${M.point(M.MISTAKE, y)[1]}%が誤りだったと答える`;
      case 'env': return `${yr(y)} · ${M.latest(M.ENV, y)}${y >= 1970 ? `
石油、${M.point(M.OIL, y)[0]}の平均:1バレル ${M.point(M.OIL, y)[1].toFixed(2)} ドル` : ''}`;
      case 'era': return `${yr(y)} · ${M.latest(M.SOCIETY, y)}
ERA:${M.ERA.need}州のうち${M.eraCount(y)}州 · 政府への信頼 ${M.point(M.TRUST, y)[1]}%(${M.point(M.TRUST, y)[0]})`;
      case 'synth': return `${yr(y)} · ${NOW.pres}`;
      default: return '';
    }
  },
});
