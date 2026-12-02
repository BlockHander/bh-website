// Chapter 1: biological bases of behavior, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const mv = v => `${v < 0 ? '−' : v > 0 ? '+' : ''}${Math.abs(Math.round(v))} mV`;
const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['cut'], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'neuron': { const t = Math.min(Math.max(M.tmsAt(M.U(s, 'neuron')), 0), M.T.span); return `${t.toFixed(1)} ms: ${mv(M.vAt(t))}
limiar ${mv(M.AP.thresh)} · repouso ${mv(M.AP.rest)}`; }
      case 'twins': return `genes compartilhados: idênticos 100%, fraternos 50%, adotivos 0%
correlações hipotéticas`;
      case 'select': { const k = Math.max(M.selShown(M.U(s, 'select')), 1); return `geração ${k - 1}: ${M.SELN[k - 1]} de ${M.SEL.row} têm a característica (${pc(M.SELP[k - 1])})
hipotético: portadores deixam o dobro de descendentes`; }
      case 'tree': { const l = M.LEAVES[M.cycle(s, 'tree', M.LEAVES.length).k]; return M.pathTo(l).map(k => M.NS[k].name).join(' → '); }
      case 'heart': { const u = M.U(s, 'heart'); return `${Math.round(M.hrAt(u))} batimentos por minuto
${M.hrPhase(u)} (hipotético)`; }
      case 'synapse': return M.synStep(M.U(s, 'synapse'));
      case 'drugs': return "agonista: imita · antagonista: bloqueia\ninibidor de recaptação: mantém na fenda";
      case 'hormones': { const g = M.GLANDS[M.cycle(s, 'hormones', M.GLANDS.length).k]; return `${g.name} → ${g.hormone}
hormônios: lentos, amplos, duradouros`; }
      case 'brain': { const cut = (page.look.cut || 0) > 0.5, a = cut ? M.INNER[M.cycle(s, 'brainIn', M.INNER.length).k] : M.CORTEX[M.cycle(s, 'brainCx', M.CORTEX.length).k]; return `${a.name}\n${a.does}`; }
      case 'split': { const p = M.splitU(M.U(s, 'split')); return `corpo caloso ${p.cut ? 'cut' : 'intact'}
${p.cut ? `não diz nada; a mão esquerda encontra o(a) ${M.WORD}` : `diz “${M.WORD}”`}`; }
      case 'circadian': { const h = M.hourAt(M.U(s, 'circadian')); return `${M.clockStr(h)}
alerta ${pc(M.alertAt(h))} · melatonina ${pc(M.melAt(h))} (ilustrativo)`; }
      case 'hypno': { const h = M.nightH(M.U(s, 'hypno')), k = M.stageAt(h); return `${Math.floor(h)} h ${String(Math.floor((h % 1) * 60)).padStart(2, '0')} min: ${M.EEG[k].name}
${M.EEG[k].wave}`; }
      case 'thresh': { const u = M.U(s, 'thresh'), x = M.threshX(u), w = M.weberW(u); return `intensidade ${x.toFixed(1)}: detectado em ${Math.round(M.detect(x))}% das tentativas
${Math.round(w)} g sustentados: percebe-se uma mudança de ${M.jnd(w).toFixed(1)} g`; }
      case 'eye': { const nm = M.nmAt(M.U(s, 'eye')); return `${Math.round(nm)} nm   ${M.CONES.map(c => `${c.key} ${pc(M.coneAt(c, nm))}`).join('  ')}
o cérebro lê a razão entre os três`; }
      case 'cochlea': { const f = M.TONES[M.cycle(s, 'cochlea', M.TONES.length).k]; return `${f.toLocaleString('en-US')} Hz atinge o pico a ${pc(M.placeOf(f))} do caminho do ápice à base
faixa de audição ${M.HEAR[0]}–${M.HEAR[1].toLocaleString('en-US')} Hz`; }
      case 'gate': return M.gateU(M.U(s, 'gate')) < 0.5 ? "comporta aberta\nos sinais de dor chegam ao cérebro" : "fibras do tato ativas: comporta fechada\nmenos sinais de dor passam";
    }
    return '';
  },
});
