// Chapter 3: color, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`, L = x => `L* ${Math.round(x)}`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: ['near', 'two', 'uni'], clock0: 0.6,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'dims': { const d = M.dimsAt(M.U(s, 'dims')); return `matiz ${d.sat < 0.02 ? "nenhum (cinza)" : d.name} · passo de valor ${d.step.toFixed(1)} (${L(d.L)}) · saturação ${pc(d.sat)}
agora mudando: ${d.phase}`; }
      case 'wheel': { const k = M.cycle(s, 'wheel', 3).k, h = M.ofOrder(k).map(M.hue); return k === 2 ? `terciária: ${h.slice(0, 3).join(', ')},
${h.slice(3).join(', ')}` : `${M.ORDERS[k]}: ${h.join(', ')}\n${k ? "cada uma misturada a partir das duas primárias vizinhas" : "não é misturada a partir de outros matizes (neste modelo)"}`; }
      case 'scheme': { const x = M.schemeOf(s, (page.look.near || 0) > 0.5); return `${x.name}: ${x.at.map(M.hue).join(', ')}\n${x.at.length > 1 ? `no máximo ${Math.max(...x.at.slice(1).map(i => M.steps(x.at[0], i)))} passos (${Math.max(...x.at.slice(1).map(i => M.steps(x.at[0], i))) * M.DEG}°) a partir do vermelho` : "uma só posição: valor e saturação fazem o trabalho"}`; }
      case 'tts': { const t = M.ttsAt(s), m = M.MIXES[t.row]; return `vermelho + ${pc(M.AMOUNTS[t.j])} ${m.adds}: ${L(M.MIX_L[t.row][t.j])}
${m.name.toLowerCase()}: ${m.does}`; }
      case 'mix': { const d = M.mixD(M.U(s, 'mix')); return `a luz soma: ${M.ADD.names.join(' + ')} = ${M.ADD.all}
a tinta subtrai: ${M.SUB.names.join(' + ')} = ${M.SUB.all}${M.allOn(d) ? '' : "   (discos separados)"}`; }
      case 'temp': return "matizes quentes avançam · matizes frios recuam\ntodas as amostras estão, na verdade, no plano pictórico";
      case 'albers': { const two = (page.look.two || 0) > 0.5, g = M.ALB_L[two ? 1 : 0]; return `${two ? `dois cinzas: ${L(g[0])} sobre preto, ${L(g[1])} sobre branco` : `um cinza: ${L(g[0])} sobre preto e sobre branco`}\n${M.bridgeU(M.U(s, 'albers')) > 0.5 ? "ponte unida" : "ponte separada"}`; }
      case 'grey': return `antes: ${M.BEFORE.map(p => Math.round(p.L)).join(', ')} (diferença ${Math.round(M.spread(M.BEFORE))})
depois: ${M.AFTER.map(p => Math.round(p.L)).join(', ')} (diferença ${Math.round(M.spread(M.AFTER))})`;
      case 'emph': return (page.look.uni || 0) > 0.5 ? "uma família de matizes repetida: unidade\num acento quente: ênfase" : "oito neutros, um vermelho saturado\no vermelho é o ponto focal";
      case 'gamut': { const p = M.gamutDot(M.U(s, 'gamut')); return M.inside(M.CMYK, p) ? "dentro do RGB e do CMYK\nimprime como se vê" : "dentro do RGB, fora do CMYK\nimprime como a cor imprimível mais próxima"; }
    }
    return '';
  },
});
