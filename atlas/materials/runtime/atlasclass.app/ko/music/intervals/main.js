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
      case 'open': { const a = M.openAt(s); return a.k > 0 ? `${T.show(M.OPEN_MEL[a.k - 1])} → ${T.show(M.OPEN_MEL[a.k])}\n${M.longIv(M.OPEN_IV[a.k - 1])}` : "D 단조\n플랫 하나, C♯ 올림"; }
      case 'minor': { const a = M.minorAt(s), f = M.FORMS[a.f]; return `D ${f} 단음계
6̂ 7̂ 상행: ${M.sixSeven(f).map(sh).join(' ')}`; }
      case 'relative': { const a = M.relAt(s), k = a.h ? M.REL_MINOR : M.REL_MAJOR; return `${T.keyName(k)} · ${M.sigText(k)}
으뜸음 ${sh(M.REL_SCALES[a.h][0])}`; }
      case 'related': { const t = M.TARGETS[M.relatedAt(s).k], r = M.relation(M.HOME, t); return `D 장조 → ${T.keyName(t)}
임시표 ${r.d}개${r.d === 1 ? '' : 's'} 차이. 관련 정도: ${r.close ? 'closely' : 'distantly'}`; }
      case 'scales': { const o = M.OTHER[M.scalesAt(s).k]; return `C 위의 ${o.title}
옥타브 안에 음 ${o.notes.length - 1}개`; }
      case 'ivl': { const v = M.IVL_SHOW[M.ivlAt(s).k]; return `${sh(M.IVL_LOW)}–${sh(v.hi)}: ${v.iv}
음이름 ${M.letters(M.IVL_LOW, v.hi)}개, 반음 ${M.halfSteps(M.IVL_LOW, v.hi)}개`; }
      case 'conso': { const d = M.RESOLVE.flatMap(r => [r.from, r.to])[M.consoAt(s).k], iv = M.ivName(...d); return `${d.map(sh).join('–')}: ${iv}\n${M.CONSO.includes(iv) ? 'consonant' : 'dissonant'}`; }
      case 'invert': { const g = M.INV_STAGES[M.invAt(s).k]; return g.kind === 'invert' ? `${g.iv} ↔ ${g.inv}\n${T.ivl(g.iv).size} + ${T.ivl(g.inv).size} = 9` : `${g.iv} + 옥타브 = ${g.inv}
겹음정`; }
      case 'transpose': { const t = M.TRANSPOSERS[M.transposeAt(s).k]; return `${t.name}
기보 ${T.show(M.WRITTEN)}, 실제 음 ${T.show(t.sounds)}`; }
      case 'timbre': { const tb = M.TIMBRES[M.timbreAt(s).k]; return `${tb.name}(합성)
부분음 ${tb.p.length}개`; }
      case 'melody': { const q = M.melodyAt(s), e = M.MEL.find(x => q >= x.t && q < x.t + x.d); return `${e ? T.show(e.n) : 'rest'}
음역 ${T.show(M.MEL_LO)}–${T.show(M.MEL_HI)}: ${M.MEL_RANGE}`; }
      case 'mtrans': { const a = M.mtransAt(s); return `${T.keyName(a.h ? M.MT_KEY2 : M.MT_KEY)}\n${a.k >= 0 ? T.show((a.h ? M.MT_NOTES2 : M.MT_NOTES)[a.k]) : 'rest'}`; }
      case 'texture': { const x = M.TEXTURES[M.textureAt(s).k]; return `${x.name}\n${x.sub}`; }
      case 'devices': { const x = M.DEVICES[M.devicesAt(s).k]; return `${x.name}\n${x.sub.split(':')[0]}`; }
      case 'hemiola': return "3/4박자 두 마디\n강세: 강, 약";
      case 'irregular': return "길이가 같지 않은 박\n그리고 빌려 온 나눔";
    }
    return '';
  },
});
