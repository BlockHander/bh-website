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
      case 'open': return M.openW(M.U(s, 'open')) > 0.5 ? "配置した：1つの焦点、リズム、階層\n同じ6つの形" : "散らばった：焦点もなく、まとまりもない\n同じ6つの形";
      case 'unity': { const k = M.uniK(M.U(s, 'unity')); return `${M.UNI_N}個のタイルのうち${k}個が変化
${M.uniZone(k)}（イメージ）`; }
      case 'sym': return `対称：軸をはさんで鏡のように
放射：${M.RADIAL.n}回の繰り返し、${M.RAD_STEP}°ずつ`;
      case 'beam': { const d = M.balD(M.U(s, 'beam')); return `左 ${M.BAL_BIG} × ${M.BAL.bd} = ${M.BAL_ML} · 右 ${M.BAL_SMALL} × ${d.toFixed(1)} = ${M.balMR(d).toFixed(1)}
${M.balSay(d)}（重さは面積で数える）`; }
      case 'emph': { const m = M.METHODS[M.cycle(s, 'emph', M.METHODS.length).k]; return `${m.name}による強調
${m.how}`; }
      case 'contrast': { const a = M.cycle(s, 'contrast', M.CONTRASTS.length), c = M.CONTRASTS[a.k], k = M.contrastK(a.u); return `${c.name}のコントラスト：${k < 0.5 ? 'low' : 'high'}
${k < 0.5 ? c.low : c.high}`; }
      case 'pattern': return M.patSay(M.U(s, 'pattern'));
      case 'rhythm': return M.RHYTHMS.map(r => `${r.name}: ${r.how}`).join('\n');
      case 'move': return `目は${M.STOPS[M.moveLeg(M.U(s, 'move')) + 1].say}`;
      case 'scale': return `${M.headsAt(M.U(s, 'scale')).toFixed(1)}頭身
${M.FORMATS.map(f => `${f.name} ${f.h} × ${f.w}インチ`).join(' · ')} · 見る人 ${M.VIEWER}インチ`;
      case 'fg': return `反転：${M.fgSide(M.U(s, 'fg'))}側が図として読める
安定 · 反転 · あいまい`;
      case 'juxt': return `${pc(M.juxW(M.U(s, 'juxt')))}が散らばる
つながり：1本の赤い線が両方の作品を貫く`;
      case 'hier': { const u = M.U(s, 'hier'), l = M.hierLevel(u); return M.hierW(u) < 0.5 ? "9つの同じブロック：階層なし" : l < 0 ? `${M.LEVELS.length} levels` : `レベル${l + 1}、${M.LEVELS[l].name}：${M.LEVELS[l].by}`; }
      case 'group': { const p = M.grpPhase(M.U(s, 'group')); return `${p}\n${M.GRP_SAY[p]}`; }
      case 'closure': return `破線が円の${pc(M.cloCover(M.U(s, 'closure')))}を覆う
目はすき間を閉じて線を追う`;
      case 'rowd': { const p = M.PORTS[M.cycle(s, 'rowd', M.PORTS.length).k]; return `ポートフォリオ${p.key}（仮想の例）：行Dの得点${M.rowD(p.levels)}
${[4, 3, 2, 1].map(l => `${M.count(p.levels, l)} ${M.SKILL[l]}`).join(' · ')}`; }
    }
    return '';
  },
});
