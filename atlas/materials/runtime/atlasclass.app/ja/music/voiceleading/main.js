// Chapter 4: harmony and voice leading I (counterpoint, four-part writing, function, cadence, seventh chords), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const { T } = M;
const plain = h => h.replace(/<sup>(.*?)<\/sup>/g, '$1').replace(/<sub[^>]*>(.*?)<\/sub>/g, '/$1').replace(/<[^>]+>/g, '');
const rn = n => plain(M.rnHTML(n));
const prog = e => e.nums.map(rn).join(' – ');

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'phrase': return `${M.PHRASE.keyName}の${prog(M.PHRASE)}
${M.PHRASE.fns.join(' – ')}：${M.PHRASE.cad.name}終止`;
      case 'motion': { const m = M.pick(s, 'motion', M.MOTIONS).ex; return `${m.name}の動き
ソプラノ ${m.s.map(n => T.show(n)).join('→')} · 低音 ${m.b.map(n => T.show(n)).join('→')}`; }
      case 'cp': { const k = M.progressAt(M.U(s, 'cp'), 8, 0.04, 0.8).reached; return `${rn(M.CP.nums[k])}：${T.show(M.CP.b[k])}の上の${T.show(M.CP.s[k])}
低音の上の音程：${M.CP.ivs[k].gen}`; }
      case 'ranges': { const v = 'SATB'[Math.floor(M.U(s, 'ranges') * 4)]; return `${M.VOICE_NAMES[v]}：${M.RANGES[v].map(n => T.show(n)).join('–')}
上声部は1オクターブ以内`; }
      case 'doubling': { const e = M.pick(s, 'doubling', M.DOUBLING).ex; return `C 内の${rn(e.nums[0])}：${e.chords[0].map(n => T.show(n)).join(' ')}
${M.MEMBERS.map((m, i) => e.count[i] ? `${m} ×${e.count[i]}` : '').filter(Boolean).join(', ')}`; }
      case 'errorsA': case 'errorsB': { const e = M.pick(s, page.scene, page.scene === 'errorsA' ? M.ERRORS_A : M.ERRORS_B).ex; return `${prog(e)}: ${e.name}\n${e.errors.length ? e.errors.map(M.errText).join('; ') : "誤りなし"}`; }
      case 'function': { const f = M.fnAt(s), n = M.FN_PATH[f.k]; return `${rn(n)}: ${M.FN_NAMES[M.fnOf(n)]}\n${M.FN_PATH.map(M.fnOf).join(' ')}`; }
      case 'cadA': case 'cadB': { const e = M.pick(s, page.scene, page.scene === 'cadA' ? M.CAD_A : M.CAD_B).ex; return `${prog(e)} in ${e.keyName}\n${e.name}`; }
      case 'seventh': case 'invA': case 'invB': { const e = M.pick(s, page.scene, { seventh: M.SEVENTH, invA: M.INV_A, invB: M.INV_B }[page.scene]).ex;
        return `${prog(e)} in ${e.keyName}\n${e.tend.map(t => `${t.kind} ${T.show(t.from)}→${T.show(t.to)}`).join(' · ')}`; }
    }
    return '';
  },
});
