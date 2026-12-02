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
      case 'open': return M.openW(M.U(s, 'open')) > 0.5 ? "ditata: satu titik fokus, satu irama, satu hierarki\nkeenam bentuk yang sama" : "berserakan: tanpa titik fokus, tanpa pengelompokan\nkeenam bentuk yang sama";
      case 'unity': { const k = M.uniK(M.U(s, 'unity')); return `${k} dari ${M.UNI_N} ubin bervariasi
${M.uniZone(k)} (ilustrasi)`; }
      case 'sym': return `simetris: dicerminkan melintasi sumbu
radial: ${M.RADIAL.n} pengulangan, berjarak ${M.RAD_STEP}°`;
      case 'beam': { const d = M.balD(M.U(s, 'beam')); return `kiri ${M.BAL_BIG} × ${M.BAL.bd} = ${M.BAL_ML} · kanan ${M.BAL_SMALL} × ${d.toFixed(1)} = ${M.balMR(d).toFixed(1)}
${M.balSay(d)} (bobot dihitung menurut luas)`; }
      case 'emph': { const m = M.METHODS[M.cycle(s, 'emph', M.METHODS.length).k]; return `penekanan lewat ${m.name}
${m.how}`; }
      case 'contrast': { const a = M.cycle(s, 'contrast', M.CONTRASTS.length), c = M.CONTRASTS[a.k], k = M.contrastK(a.u); return `kontras ${c.name}: ${k < 0.5 ? 'low' : 'high'}
${k < 0.5 ? c.low : c.high}`; }
      case 'pattern': return M.patSay(M.U(s, 'pattern'));
      case 'rhythm': return M.RHYTHMS.map(r => `${r.name}: ${r.how}`).join('\n');
      case 'move': return `mata ${M.STOPS[M.moveLeg(M.U(s, 'move')) + 1].say}`;
      case 'scale': return `setinggi ${M.headsAt(M.U(s, 'scale')).toFixed(1)} kepala
${M.FORMATS.map(f => `${f.name} ${f.h} × ${f.w} in`).join(' · ')} · penonton ${M.VIEWER} in`;
      case 'fg': return `dapat dibalik: setengah ${M.fgSide(M.U(s, 'fg'))} terbaca sebagai figur
stabil · dapat dibalik · ambigu`;
      case 'juxt': return `${pc(M.juxW(M.U(s, 'juxt')))} berserakan
keterhubungan: satu garis merah melintasi kedua karya`;
      case 'hier': { const u = M.U(s, 'hier'), l = M.hierLevel(u); return M.hierW(u) < 0.5 ? "sembilan balok sama besar: tanpa hierarki" : l < 0 ? `${M.LEVELS.length} levels` : `tingkat ${l + 1}, ${M.LEVELS[l].name}: ${M.LEVELS[l].by}`; }
      case 'group': { const p = M.grpPhase(M.U(s, 'group')); return `${p}\n${M.GRP_SAY[p]}`; }
      case 'closure': return `garis putus menutupi ${pc(M.cloCover(M.U(s, 'closure')))} dari lingkaran
mata menutup celahnya dan mengikuti garisnya`;
      case 'rowd': { const p = M.PORTS[M.cycle(s, 'rowd', M.PORTS.length).k]; return `portofolio ${p.key} (hipotetis): skor baris D ${M.rowD(p.levels)}
${[4, 3, 2, 1].map(l => `${M.count(p.levels, l)} ${M.SKILL[l]}`).join(' · ')}`; }
    }
    return '';
  },
});
