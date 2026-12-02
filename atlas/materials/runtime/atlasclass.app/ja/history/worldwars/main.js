// Period 7 (1890–1945): empire, war and depression, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n = x => Math.round(x).toLocaleString('en-US');

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: ['cover', 'lend', 'w98', 'migr', 'west', 'wwi', 'ww2', 'post'],
  buildWorld,
  // reduced motion: c = null, and each scene shows its chosen still moment (model.js runU)
  state: (clock, reduced) => ({ c: reduced ? null : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.coverYear(c); return `${Math.floor(Math.min(y, 1945))}: ${M.headline(y)}`; }
      case 'debate': { const u = M.debateU(c); return u < 0.6 ? "議論、1898〜99年" : `上院、1899年2月6日：賛成${M.TREATY.yea}、反対${M.TREATY.nay}（必要${M.TREATY_NEED}）`; }
      case 'war98': { const t = M.war98Date(c); return `${M.day(t)}\n${M.event98(t)}`; }
      case 'prog': { const y = M.progYear(c); return `${Math.floor(y)}   ${M.president(y)}`; }
      case 'wwi': { const t = M.wwiDate(c); return `${M.month(t)}：${M.event14(t)}
フランスへ向かった米遠征軍 ≈ ${n(Math.round(M.aef(t) / 1000) * 1000)}`; }
      case 'migr': return `${Math.floor(M.migrYear(c))}   約${(M.MIGR.first / 1e6).toFixed(1)}百万人が北部と西部へ移動、1910〜40年`;
      case 'ford': return `1913年：シャシー1台に${M.FORD.hours1913}時間 → 1914年：${M.FORD.mins1914}分
モデルT $${M.FORD.price1908}（1908年）→ $${M.FORD.price1925}（1925年）`;
      case 'quota': { const w = M.quotaW(c); return w < 0.5 ? `1921年法：年間${n(M.QUOTA_TOTAL.y1921)}人の枠` : `1924年法：年間${n(M.QUOTA_TOTAL.y1924)}人の枠`; }
      case 'dep': { const u = M.depU(c), y = Math.min(1941, Math.floor(1929 + 13 * (u < 0.88 ? M.lin(0.08, 0.8, u) : 1 - M.smooth(0.88, 0.995, u)))), r = M.UNEMP.find(x => x[0] === y); return `ダウ平均：${M.DOW[1][1]}（1929年9月）→ ${M.DOW[9][1]}（1932年7月）
${y}：失業率${r[1]}%`; }
      case 'nd': { const t = M.ndDate(c); let a = M.AGENCIES[0]; for (const x of M.AGENCIES) if (t >= x[0]) a = x; return `${M.month(t)}\n${a[1]}: ${a[3]}`; }
      case 'lend': { const t = M.lendDate(c); return `${M.month(t)}\n${M.law(t)}`; }
      case 'mob': { const y = Math.min(1945, Math.floor(M.mobYear(c))), r = M.PLANES.find(p => p[0] === y); return `${y}：軍用機${n(r[1])}機を生産
${y >= 1942 ? `約${n(M.EO9066.n)}人の日系アメリカ人が強制移住させられた（1942年）` : ''}`; }
      case 'ww2': { const t = M.ww2Date(c); return `${M.month(t)}\n${M.event39(t)}`; }
      case 'post': return `国連憲章、1945年6月26日調印：${M.UN.signed}か国（原加盟国${M.UN.founding}か国）
上院は${M.UN.senate.join('–')}で承認`;
      case 'tl': { const y = M.tlYear(c); return `${Math.floor(Math.min(y, 1945))}   ${M.president(y)}`; }
      default: return '';
    }
  },
});
