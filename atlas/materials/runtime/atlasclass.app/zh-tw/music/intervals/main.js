// Chapter 2: music fundamentals II (minor keys, key relationships, intervals, transposition, timbre, melody, texture,
// rhythmic devices), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const { T } = M;
const sh = n => T.show(n, false);

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': { const a = M.openAt(s); return a.k > 0 ? `${T.show(M.OPEN_MEL[a.k - 1])} → ${T.show(M.OPEN_MEL[a.k])}\n${M.longIv(M.OPEN_IV[a.k - 1])}` : "D 小調\n一個降記號，C♯ 升高"; }
      case 'minor': { const a = M.minorAt(s), f = M.FORMS[a.f]; return `D ${f}小調
6̂ 7̂ 升高：${M.sixSeven(f).map(sh).join(' ')}`; }
      case 'relative': { const a = M.relAt(s), k = a.h ? M.REL_MINOR : M.REL_MAJOR; return `${T.keyName(k)} · ${M.sigText(k)}
主音 ${sh(M.REL_SCALES[a.h][0])}`; }
      case 'related': { const t = M.TARGETS[M.relatedAt(s).k], r = M.relation(M.HOME, t); return `D 大調 → ${T.keyName(t)}
相差 ${r.d} 個升降記號${r.d === 1 ? '' : 's'}：${r.close ? 'closely' : 'distantly'}相關`; }
      case 'scales': { const o = M.OTHER[M.scalesAt(s).k]; return `${o.title} 在 C 上
每個八度 ${o.notes.length - 1} 個音`; }
      case 'ivl': { const v = M.IVL_SHOW[M.ivlAt(s).k]; return `${sh(M.IVL_LOW)}–${sh(v.hi)}：${v.iv}
${M.letters(M.IVL_LOW, v.hi)} 個字母，${M.halfSteps(M.IVL_LOW, v.hi)} 個半音`; }
      case 'conso': { const d = M.RESOLVE.flatMap(r => [r.from, r.to])[M.consoAt(s).k], iv = M.ivName(...d); return `${d.map(sh).join('–')}: ${iv}\n${M.CONSO.includes(iv) ? 'consonant' : 'dissonant'}`; }
      case 'invert': { const g = M.INV_STAGES[M.invAt(s).k]; return g.kind === 'invert' ? `${g.iv} ↔ ${g.inv}\n${T.ivl(g.iv).size} + ${T.ivl(g.inv).size} = 9` : `${g.iv} + 八度 = ${g.inv}
複音程`; }
      case 'transpose': { const t = M.TRANSPOSERS[M.transposeAt(s).k]; return `${t.name}
記譜 ${T.show(M.WRITTEN)}，實音 ${T.show(t.sounds)}`; }
      case 'timbre': { const tb = M.TIMBRES[M.timbreAt(s).k]; return `${tb.name}（合成）
${tb.p.length} 個分音`; }
      case 'melody': { const q = M.melodyAt(s), e = M.MEL.find(x => q >= x.t && q < x.t + x.d); return `${e ? T.show(e.n) : 'rest'}
音域 ${T.show(M.MEL_LO)}–${T.show(M.MEL_HI)}：${M.MEL_RANGE}`; }
      case 'mtrans': { const a = M.mtransAt(s); return `${T.keyName(a.h ? M.MT_KEY2 : M.MT_KEY)}\n${a.k >= 0 ? T.show((a.h ? M.MT_NOTES2 : M.MT_NOTES)[a.k]) : 'rest'}`; }
      case 'texture': { const x = M.TEXTURES[M.textureAt(s).k]; return `${x.name}\n${x.sub}`; }
      case 'devices': { const x = M.DEVICES[M.devicesAt(s).k]; return `${x.name}\n${x.sub.split(':')[0]}`; }
      case 'hemiola': return "兩小節 3/4 拍\n重音：強、弱";
      case 'irregular': return "長短不等的拍子\n與借用的劃分";
    }
    return '';
  },
});
