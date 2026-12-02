// Chapter 2: principles of 2-D design, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': return M.openW(M.U(s, 'open')) > 0.5 ? "disusun: satu titik fokus, satu rentak, satu hierarki\nenam rupa yang sama" : "bertaburan: tiada titik fokus, tiada pengumpulan\nenam rupa yang sama";
      case 'unity': { const k = M.uniK(M.U(s, 'unity')); return `${k} daripada ${M.UNI_N} jubin dipelbagaikan
${M.uniZone(k)} (ilustrasi)`; }
      case 'sym': return `simetri: dicerminkan merentasi paksi
jejari: ${M.RADIAL.n} ulangan, ${M.RAD_STEP}° berasingan`;
      case 'beam': { const d = M.balD(M.U(s, 'beam')); return `kiri ${M.BAL_BIG} × ${M.BAL.bd} = ${M.BAL_ML} · kanan ${M.BAL_SMALL} × ${d.toFixed(1)} = ${M.balMR(d).toFixed(1)}
${M.balSay(d)} (berat dikira mengikut luas)`; }
      case 'emph': { const m = M.METHODS[M.cycle(s, 'emph', M.METHODS.length).k]; return `penekanan melalui ${m.name}
${m.how}`; }
      case 'contrast': { const a = M.cycle(s, 'contrast', M.CONTRASTS.length), c = M.CONTRASTS[a.k], k = M.contrastK(a.u); return `kontras ${c.name}: ${k < 0.5 ? 'low' : 'high'}
${k < 0.5 ? c.low : c.high}`; }
      case 'pattern': return M.patSay(M.U(s, 'pattern'));
      case 'rhythm': return M.RHYTHMS.map(r => `${r.name}: ${r.how}`).join('\n');
      case 'move': return `mata ${M.STOPS[M.moveLeg(M.U(s, 'move')) + 1].say}`;
      case 'scale': return `${M.headsAt(M.U(s, 'scale')).toFixed(1)} kepala tinggi
${M.FORMATS.map(f => `${f.name} ${f.h} × ${f.w} in`).join(' · ')} · penonton ${M.VIEWER} in`;
      case 'fg': return `boleh diterbalikkan: separuh ${M.fgSide(M.U(s, 'fg'))} dibaca sebagai figura
stabil · boleh diterbalikkan · kabur`;
      case 'juxt': return `${pc(M.juxW(M.U(s, 'juxt')))} bertaburan
hubungan: satu garisan merah melalui kedua-dua karya`;
      case 'hier': { const u = M.U(s, 'hier'), l = M.hierLevel(u); return M.hierW(u) < 0.5 ? "sembilan blok sama rata: tiada hierarki" : l < 0 ? `${M.LEVELS.length} levels` : `tahap ${l + 1}, ${M.LEVELS[l].name}: ${M.LEVELS[l].by}`; }
      case 'group': { const p = M.grpPhase(M.U(s, 'group')); return `${p}\n${M.GRP_SAY[p]}`; }
      case 'closure': return `sengkang meliputi ${pc(M.cloCover(M.U(s, 'closure')))} daripada bulatan
mata menutup jurang dan mengikut garisan`;
      case 'rowd': { const p = M.PORTS[M.cycle(s, 'rowd', M.PORTS.length).k]; return `portfolio ${p.key} (hipotesis): skor baris D ${M.rowD(p.levels)}
${[4, 3, 2, 1].map(l => `${M.count(p.levels, l)} ${M.SKILL[l]}`).join(' · ')}`; }
    }
    return '';
  },
});
