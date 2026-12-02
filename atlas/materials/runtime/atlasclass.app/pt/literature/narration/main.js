// Chapter 4: narration, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: ['fp', 'lim', 'third', 'reader'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'cones': { const L = page.look, u = M.U(s, 'cones'), w = M.modeW(u, L.third ? M.CYCLE_3RD : M.CYCLE_ALL), k = L.fp ? 'fp' : L.lim ? 'lim' : Object.keys(w).reduce((a, b) => w[b] > w[a] ? b : a), m = M.MODES.find(x => x.key === k);
        return `${m.name}: ${m.who}
vê ${m.sees}; sabe ${m.knows}`; }
      case 'voice': return "Poe escreve a página; o narrador a fala\npara um “you” que o julga louco";
      case 'speaker': { const a = M.manAt(M.U(s, 'speaker')); return `verso ${a.i + 1}: ${M.HARDY_MAN.lines[a.i]}
${M.MAN_BEATS[a.i]} pausa${M.MAN_BEATS[a.i] > 1 ? 's' : ''} (travessão: ${M.MAN_BEATS[a.i] - 1} vez${M.MAN_BEATS[a.i] === 2 ? '' : 'es'})`; }
      case 'distance': return page.look.reader ? "Jane, casada há dez anos, volta-se para o leitor" : `distância: ${M.distName(M.distU(M.U(s, 'distance')))}
detalhes mostrados: ${Math.round(M.DETAILS * (1 - 0.85 * M.distU(M.U(s, 'distance'))))} de ${M.DETAILS}`;
      case 'stream': return "um único fluxo contínuo de pensamento\nagora → Bourton → Peter Walsh → agora";
      case 'dial': { const k = M.dialStep(M.U(s, 'dial')); return `palavras lidas: ${k} de ${M.TONE_WORDS.length}
tom: ${M.dialName(M.dialAt(M.U(s, 'dial')))}`; }
      case 'diction': { const u = M.U(s, 'diction'); return `palavras do narrador: ${M.tilesIn(u, M.DICTION.gilman.length)}
palavras simples: ${M.tilesIn(u, M.DICTION.plain.length)}`; }
      case 'syntax': return `${M.SENTENCES} frases, ${M.CLAUSES.length} orações, nenhum verbo principal
“fog” ${M.FOG_ALL} vezes; ${M.FOG_OPEN} orações começam com ela`;
      case 'omit': { const a = M.dukeAt(M.U(s, 'omit')), d = M.DUKE[Math.max(a.k, 0)]; return `verso ${a.line} de ${M.DUCHESS.lines.length}
sobre: ${d.name}`; }
      case 'gap': return `diz: calma
mostra: ${M.agitIn(M.U(s, 'gap'))} de ${M.AGIT_N} sinais de agitação`;
      case 'voices': { const i = M.ruinAt(M.U(s, 'voices')); return `verso ${i + 1}: ${M.RUINED_WHO[i] === 'friend' ? "a amiga" : '’Melia'}
amiga ${M.RUIN_COUNT.friend} versos · ’Melia ${M.RUIN_COUNT.melia}`; }
      case 'shift': return "vermelho: o menino, então · azul: o homem, agora\numa ilustração, não uma medida";
    }
    return '';
  },
});
