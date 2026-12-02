// Chapter 2 of AP Human Geography: population and migration (Unit 2), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2), n = x => Math.round(x).toLocaleString('en-US'), Y = y => Math.floor(y);

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 16.8 : clock }),   // 0.7 of every run: each scene drawn in full
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': return `thế giới ${M.WORLD.pop} tỉ người (${M.WORLD.year})
người di cư ${M.WORLD.migrants} triệu, ${M.WORLD.migShare}% (${M.WORLD.migYear})`;
      case 'dist': return `Ai Cập, người trên km²: ${M.DENSITY.map(d => `${d.short} ${n(d.v)}`).join(' · ')}`;
      case 'cap': { const t = M.townT(c), p = M.townPop(t), over = M.TOWN.services.filter(s => p > s.cap).map(s => s.name.toLowerCase()); return `năm ${f1(t)}   ${n(p)} nghìn người
vượt công suất: ${over.length ? over.join(', ') : 'none'}`; }
      case 'comp': { const k = Math.max(M.pyrLit(c), 0); return `tỉ lệ phụ thuộc: ${M.PYRS.map(p => `${p.name} ${Math.round(M.COMP[p.c].dr)}`).join(' · ')}
tuổi ${M.BANDS[k]}: ${M.PYRS.map(p => `${f1(100 * (M.PYR[p.c].male[k] + M.PYR[p.c].female[k]) / M.COMP[p.c].tot)}%`).join(' · ')}`; }
      case 'dyn': { const k = M.FEATURE[M.featureAt(c)], r = M.RNI[k]; return `${M.nm(k)}: CBR ${f1(M.CBR[k])} − CDR ${f1(M.CDR[k])} → RNI ${f2(r)}%
${r > 0 ? `tăng gấp đôi sau khoảng ${Math.round(M.double70(r))} năm` : "suy giảm tự nhiên"}   TFR ${f2(M.TFR[k])}`; }
      case 'dtm': { const x = M.dtmX(c); return `giai đoạn ${M.stageOf(x) + 1}: sinh ${f1(M.dtmCbr(x))}, tử ${f1(M.dtmCdr(x))} trên 1,000
gia tăng tự nhiên ${f2(M.rni(M.dtmCbr(x), M.dtmCdr(x)))}%   dân số ${f1(M.dtmPop(x))} × giai đoạn 1`; }
      case 'malthus': { const k = Math.floor(M.malN(c) + 1e-9), y = M.malYear(c); return `mô hình, thời kỳ ${k}: dân số ${M.mPop(k)}× · lương thực ${M.mFood(k)}×
${Y(y)}: dân số ${Math.round(M.popIdx(y))} · ngũ cốc ${Math.round(M.cerIdx(y))} (1961 = 100)`; }
      case 'policy': { const y = M.polYear(c); return `${Y(y)}${y >= 1950 ? `   Trung Quốc: ${f2(M.at(M.CHINA_TFR, y))} con trên mỗi phụ nữ` : ''}`; }
      case 'women': { const y = M.womYear(c); return `${Y(y)}   ${Object.keys(M.PATHS).map(k => { const [a, b] = M.pathAt(M.PATHS[k], y); return `${k} ${f1(a)} tuổi · TFR ${f2(b)}`; }).join('   ')}`; }
      case 'aging': { const y = M.ageYear(c); return `${Y(y)}   từ 65 tuổi trở lên: Nhật Bản ${f1(M.oldAt('Japan', y))}% · Ý ${f1(M.oldAt('Italy', y))}%
Nhật Bản: ${f1(M.at(M.WORKERS['Japan'], y))} người từ 15–64 tuổi trên mỗi người từ 65 tuổi trở lên`; }
      case 'causes': return `người di cư: ${['near', 'between', 'far'].map((t, d) => `${t} ${M.MOVE_COUNT[d]}`).join(' · ')} trên ${M.MOVERS.length}`;
      case 'forced': return `người tị nạn, cuối năm 2024: từ ${M.nm(M.REF_TOP[0][0])} ${M.REF_TOP[0][1]} triệu · ở ${M.HOST_TOP[0][0]} ${M.HOST_TOP[0][1]} triệu
người di dời trong nước: ${M.nm(M.IDP_TOP[0][0])} ${M.IDP_TOP[0][1]} triệu`;
      case 'effects': return `kiều hối, % GDP: ${M.REMIT_TOP.slice(0, 3).map(([k, v]) => `${k} ${v}`).join(' · ')}
UAE: ${M.MIGSHARE['United Arab Emirates']}% người di cư, ${Math.round(M.COMP['United Arab Emirates'].sexRatio)} nam trên 100 nữ`;
      default: return '';
    }
  },
});
