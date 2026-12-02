// Chapter 6: literary argument, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'arch': return page.lit === 'bare' ? "evidência sem comentário\nnão sustenta uma afirmação" : "tese ← afirmações ← evidência\no comentário liga cada uma à seguinte";
      case 'claim': return M.U(s, 'claim') < 0.44 ? "resumo: reconta, verso após verso" : `afirmação: construída com ${M.CHARIOT_EV.length} detalhes, combinados`;
      case 'defend': { const st = M.STATEMENTS[M.stateAt(s).k]; return `${st.key === 'claim' ? 'interpretation' : st.key === 'taste' ? 'preference' : st.key === 'wrong' ? 'misreading' : 'fact'}\n${st.verdict}`; }
      case 'para': { const n = Math.min(Math.floor(M.U(s, 'para') / 0.86 * M.PARA.length), M.PARA.length - 1); return `frase ${n + 1} de ${M.PARA.length}: ${M.PARA[n].role}`; }
      case 'loop': { const p = M.loopU(M.U(s, 'loop')); return p.turn < 0.5 ? (p.test > 0 ? "o texto resiste à leitura" : "evidência → uma primeira leitura → de volta ao texto") : "leitura revisada; a evidência se encaixa"; }
      case 'thesis': return "esquerda: nomeia recursos\ndireita: uma afirmação cujas partes se encadeiam";
      case 'path': return `${M.PATH.length} afirmações em ordem → a tese`;
      case 'embed': { const u = M.USES[M.useAt(s)]; return `a evidência pode ${u.key}:
${u.how}`; }
      case 'cohere': return page.lit === 'punct' ? M.PUNCT.map(p => `${p.mark} ${p.name}`).join(' · ') : "and, but: iguais · although, because: desiguais";
      case 'clock': { const m = M.clockMin(M.U(s, 'clock')), c = M.CLOCK[M.phaseAt(m)]; return `minuto ${Math.floor(m)} de ${M.CLOCK_MIN}
${c.name} (${c.min} min)`; }
      case 'prompt': return `trecho de prosa: ${M.LEN.prose[0]}–${M.LEN.prose[1]} palavras
vermelho: o que muda a cada ano`;
      case 'whole': return M.wholeU(M.U(s, 'whole')).tie < 0.05 ? "um resumo: e então … e então …" : `${M.WHOLE.length} momentos → uma interpretação do todo`;
      case 'rubric': { const e = M.ESSAYS[M.essayAt(s).k]; return `${e.name}: ${M.total(e)} de ${M.MAX}
tese ${e.s[0]} · evidência e comentário ${e.s[1]} · sofisticação ${e.s[2]}`; }
    }
    return '';
  },
});
