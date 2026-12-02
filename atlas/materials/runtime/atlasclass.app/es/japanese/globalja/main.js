// Chapter 6: global contexts, on the shared book.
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
      case 'map': { const r = M.mapU(M.U(s, 'map')); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return `${M.SITES.length} sitios naturales del Patrimonio Mundial
${k < 0 ? "marcados por orden de inscripción" : `${M.SITES[k].year}: ${M.SITES[k].name}`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "producto · práctica · perspectiva" : p.c > 0.5 ? "perspectiva: もったいない" : p.b > 0.5 ? "práctica: reutilizar" : "producto: 風呂敷"; }
      case 'chart': return `${M.SURVEY.n.toLocaleString('en-US')} adultos (hipotético)
${M.SURVEY.rows[M.CHART_KEY][1]}: ${M.SURVEY.rows[M.CHART_KEY][2]}% · bolsas con costo desde ${M.BAG}`;
      case 'talk': { const k = M.turn(s, 'talk', M.TALK.length).k, t = M.TALK[k]; return `línea ${k + 1}: ${M.SPEAKERS[t.who].en}
${M.SPEAKERS[t.who].view}`; }
      case 'article': { const u = M.articleU(M.U(s, 'article')), p = M.ARTICLE.parts.filter((_, i) => u[i] > 0.5).at(-1); return p ? `${p.name}\nsentence ${p.lines.map(l => l + 1).join(', ')}` : "problema · causa · esfuerzos · opinión"; }
      case 'cite': { const c = M.CITE[M.citeU(M.U(s, 'cite')).k]; return `${c.src}によると、${c.claim.join('')}そうです。
según ${c.en}`; }
      case 'reg': { const l = M.LEVELS[M.regU(M.U(s, 'reg')).k]; return `${l.name}: ${l.ja}
a ${l.to}`; }
      case 'keigo': { const k = M.KEIGO[M.turn(s, 'keigo', M.KEIGO.length).k]; return `${k.v} (${k.en})
honorífico ${k.son} · humilde ${k.ken}`; }
      case 'updown': { const d = M.UPDOWN[M.updownU(M.U(s, 'updown')).k]; return `${d.en}\n${d.form}`; }
      case 'compare': return `${M.PEAKS.map(p => `${p.ja} ${p.m}`).join(' · ')} m\n${M.lit(M.U(s, 'compare')) ? '富士山が一番高い' : "より · のほうが · 一番"}`;
      case 'columns': { const u = M.columnsU(M.U(s, 'columns')), k = u.filter(v => v > 0.9).length; return k ? `${M.COMPARE[k - 1].topic}
Japón: ${M.COMPARE[k - 1].jp} · EE. UU.: ${M.COMPARE[k - 1].us}` : "Japón y EE. UU., cuatro aspectos"; }
      case 'opinion': { const o = M.OPINION[M.opinionU(M.U(s, 'opinion')).k]; return `${o.key}\n${o.en}`; }
      case 'history': { const u = M.historyU(M.U(s, 'history')), k = u.filter(v => v > 0.5).length; return k ? `${M.EVENTS[k - 1].year}: ${M.EVENTS[k - 1].ja}\n${M.EVENTS[k - 1].en}` : "Japón y el mundo"; }
      case 'qa': return `pregunta ${M.qaU(M.U(s, 'qa')).k + 1} de ${M.QA.qs.length}
oída ${M.QA.plays} veces · ${M.QA.seconds} s para responder`;
    }
    return '';
  },
});
