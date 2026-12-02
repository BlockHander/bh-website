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
矢状面`; }
      case 'abduct': { const t = M.abductAt(s); return t.j.key === 'circum' ? "肩の分回し\n手が円を描く" : `${t.verb} ${Math.round(Math.abs(t.ang))}°\n${t.j.name.toLowerCase()}`; }
      case 'other': { const t = M.otherAt(s); return t.j.key === 'elev' ? `${t.verb}
肩甲帯の` : `${t.verb} ${Math.round(Math.abs(t.ang))}°\n${t.j.name.toLowerCase()}`; }
      case 'squat': { const t = M.squatAt(s); return `股関節 ${Math.round(t.hip)}° · 膝 ${Math.round(t.knee)}° · 足首 ${Math.round(t.ankle)}°
${t.down ? "下げる：エキセントリック" : "上げる：コンセントリック"}`; }
      case 'anthro': { const p = M.PCTS[M.cycle(s, 'anthro', M.PCTS.length).k]; return `${p}パーセンタイル：${f(M.statureAt(p), 1)} cm
平均 ${M.STAT.mean} cm、SD ${M.STAT.sd} cm（仮の値）`; }
      case 'classes': { const c = M.CLASSES[M.cycle(s, 'classes', 3).k]; return `${c.name.toLowerCase()}: ${c.order}\n${c.body}`; }
      case 'ma': { const x = M.fulcrumAt(M.U(s, 'ma')); return `力点アーム ${f((M.BEAM.len - x) * M.BEAM.cm)} cm ÷ 作用点アーム ${f(x * M.BEAM.cm)} cm = 機械的利益 ${f(M.maAt(x), 2)}
${M.BEAM.load} N の負荷に対して力 ${f(M.effortAt(x), 1)} N`; }
      case 'neck': return `${f(M.NECK_E, 1)} N × ${M.NECK.effort} cm = ${f(M.NECK_W, 1)} N × ${M.NECK.load} cm
機械的利益 ${f(M.NECK_MA)} · 仮の例`;
      case 'calf': return `${f(M.CALF_E, 1)} N × ${M.CALF.effort} cm = ${f(M.CALF_W)} N × ${M.CALF.load} cm
機械的利益 ${f(M.CALF_MA, 2)} · 仮の例`;
      case 'curl': return `肘 ${Math.round(M.curlAt(M.U(s, 'curl')))}° · ${f(M.CURL_E)} N × ${M.CURL.effort} cm = ${f(M.CURL_W, 1)} N × ${M.CURL.load} cm
機械的利益 ${f(M.CURL_MA, 3)}。手は ${f(M.CURL_SPEED, 2)} 倍の距離を動く`;
    }
    return '';
  },
});
