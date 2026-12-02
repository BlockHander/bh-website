// Chapter 10: movement and levers, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f;
startBook({
  no: 10, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'position': { const d = M.DIRS[M.cycle(s, 'position', M.DIRS.length).k]; return `${d.pair.join(' / ').toLowerCase()}\n${d.is}`; }
      case 'planes': { const p = M.PLANES[M.cycle(s, 'planes', 3).k]; return `${p.name.toLowerCase()} · ${p.axis}\n${p.ex}`; }
      case 'flex': { const t = M.flexAt(s); return `${t.j.joint}：${t.verb} ${Math.round(Math.abs(t.ang))}°
矢狀面`; }
      case 'abduct': { const t = M.abductAt(s); return t.j.key === 'circum' ? "肩部環轉\n手畫出一個圓" : `${t.verb} ${Math.round(Math.abs(t.ang))}°\n${t.j.name.toLowerCase()}`; }
      case 'other': { const t = M.otherAt(s); return t.j.key === 'elev' ? `${t.verb}
肩帶的` : `${t.verb} ${Math.round(Math.abs(t.ang))}°\n${t.j.name.toLowerCase()}`; }
      case 'squat': { const t = M.squatAt(s); return `髖 ${Math.round(t.hip)}° · 膝 ${Math.round(t.knee)}° · 踝 ${Math.round(t.ankle)}°
${t.down ? "向下：離心" : "向上：向心"}`; }
      case 'anthro': { const p = M.PCTS[M.cycle(s, 'anthro', M.PCTS.length).k]; return `第 ${p} 百分位數：${f(M.statureAt(p), 1)} cm
平均 ${M.STAT.mean} cm，標準差 ${M.STAT.sd} cm（假設）`; }
      case 'classes': { const c = M.CLASSES[M.cycle(s, 'classes', 3).k]; return `${c.name.toLowerCase()}: ${c.order}\n${c.body}`; }
      case 'ma': { const x = M.fulcrumAt(M.U(s, 'ma')); return `動力臂 ${f((M.BEAM.len - x) * M.BEAM.cm)} cm ÷ 阻力臂 ${f(x * M.BEAM.cm)} cm = MA ${f(M.maAt(x), 2)}
對 ${M.BEAM.load} N 的阻力，用力 ${f(M.effortAt(x), 1)} N`; }
      case 'neck': return `${f(M.NECK_E, 1)} N × ${M.NECK.effort} cm = ${f(M.NECK_W, 1)} N × ${M.NECK.load} cm
MA ${f(M.NECK_MA)} · 假設`;
      case 'calf': return `${f(M.CALF_E, 1)} N × ${M.CALF.effort} cm = ${f(M.CALF_W)} N × ${M.CALF.load} cm
MA ${f(M.CALF_MA, 2)} · 假設`;
      case 'curl': return `肘 ${Math.round(M.curlAt(M.U(s, 'curl')))}° · ${f(M.CURL_E)} N × ${M.CURL.effort} cm = ${f(M.CURL_W, 1)} N × ${M.CURL.load} cm
MA ${f(M.CURL_MA, 3)}；手移動的距離是 ${f(M.CURL_SPEED, 2)} 倍`;
    }
    return '';
  },
});
