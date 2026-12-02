// Chapter 4: composition and space, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`, f = M.f;
const now = q => q.go > 0.5 ? q.next : q.k;

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'thirds': { const p = M.FOCAL[now(M.cycle(s, 'thirds', M.FOCAL.length))]; return `ponto focal ${f(p.at[0], 2)} na horizontal, ${f(p.at[1], 2)} na vertical
horizonte ${f(M.horizonOf(p), 2)} na vertical`; }
      case 'format': { const F = M.FORMATS[now(M.cycle(s, 'format', M.FORMATS.length, 0.7))]; return `${F.name}: largura ÷ altura = ${f(M.ratioOf(F), 3)}
mesma área, ${M.FMT_AREA} unidades²`; }
      case 'crop': { const C = M.CROPS[now(M.cycle(s, 'crop', M.CROPS.length))]; return `recorte ${C.w} × ${C.h} (${f(C.w / C.h, 2)})
o assunto preenche ${pc(M.subjShare(C))}`; }
      case 'golden': { const q = M.SQUARES[M.cycle(s, 'golden', M.GOLD.n).k]; return `lado do quadrado ${f(q.s, 3)}
cada retângulo restante: ${f(M.PHI, 3)} para 1`; }
      case 'grid': { const L = M.LAYOUTS[now(M.cycle(s, 'grid', M.LAYOUTS.length, 0.7))], n = L.img[1]; return `imagem de ${n} colunas: ${n} × ${M.COL} + ${n - 1} × ${M.PAGE.gut} = ${M.spanW(n)} in
coluna ${M.COL} in · calha ${M.PAGE.gut} in`; }
      case 'weight': { const d = M.dAt(M.clk(s, 'weight')), m = M.weightOf(M.RIGHT) * d; return `esquerda ${M.weightOf(M.LEFT)} × ${M.LEFT.d} = ${M.MOM_L}
direita ${M.weightOf(M.RIGHT)} × ${f(d, 2)} = ${f(m, 1)} (regra hipotética)`; }
      case 'path': { const p = M.pathAt(M.clk(s, 'path')), k = p.move > 0.5 ? p.next : p.k; return `${k + 1}. ${M.STOPS[k].name}\n${M.STOPS[k].why}`; }
      case 'negative': { const g = M.gapAt(M.clk(s, 'negative')); return `espaço ${f(g, 2)}: formas ${pc(M.posShare(g))}, espaço ${pc(1 - M.posShare(g))}`; }
      case 'depth': { const on = M.cuesAt(M.U(s, 'depth')), l = M.CUES.filter(q => on[q.key] > 0.5).map(q => q.name); return `indícios: ${l.length ? l.join(', ') : 'none'}
a forma mais distante tem ${f(M.scaleOf(M.DEPTH.n - 1), 2)} do tamanho da mais próxima`; }
      case 'onept': { const c = M.oneAt(M.clk(s, 'onept')), o = M.showsOf(c.x, c.y, M.ONE.box[0], M.ONE.box[1], M.ONE.hz); return `caixa ${o.top ? 'below' : o.bottom ? 'above' : 'on'} da linha do horizonte, ${c.x < 0 ? 'left' : 'right'} do ponto de fuga
face de trás × ${M.ONE.k} em direção ao PF`; }
      case 'twopt': { const c = M.twoAt(M.clk(s, 'twopt')); return `aresta frontal ${c.y + M.TWO.edge < M.TWO.hz ? 'below' : c.y > M.TWO.hz ? 'above' : 'across'} da linha do horizonte
pontos de fuga a ${2 * M.TWO.vp} unidades de distância`; }
      case 'fore': { const t = M.tiltOf(M.clk(s, 'fore')); return `inclinado ${Math.round(t)}°: cos θ = ${f(M.shortOf(t), 2)}
desenhado ${f(M.CARD.h * M.shortOf(t), 2)} de ${M.CARD.h} unidades`; }
      case 'view': { const v = M.viewAt(s); return `olho a ${f(v.eye, 1)} m do chão
${M.VIEWS[now(v)].note}`; }
      case 'thumbs': { const k = now(M.thumbAt(s)); return `miniatura ${k + 1} de ${M.THUMBS.length}
${M.THUMBS[k].name}`; }
    }
    return '';
  },
});
