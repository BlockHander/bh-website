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
      case 'flex': { const t = M.flexAt(s); return `${t.j.joint}: ${t.verb} ${Math.round(Math.abs(t.ang))}°
시상면`; }
      case 'abduct': { const t = M.abductAt(s); return t.j.key === 'circum' ? "어깨 휘돌림\n손이 원을 그림" : `${t.verb} ${Math.round(Math.abs(t.ang))}°\n${t.j.name.toLowerCase()}`; }
      case 'other': { const t = M.otherAt(s); return t.j.key === 'elev' ? `어깨 이음뼈의 ${t.verb}` : `${t.verb} ${Math.round(Math.abs(t.ang))}°\n${t.j.name.toLowerCase()}`; }
      case 'squat': { const t = M.squatAt(s); return `엉덩관절 ${Math.round(t.hip)}° · 무릎 ${Math.round(t.knee)}° · 발목 ${Math.round(t.ankle)}°
${t.down ? "내려감: 편심성 수축" : "올라감: 구심성 수축"}`; }
      case 'anthro': { const p = M.PCTS[M.cycle(s, 'anthro', M.PCTS.length).k]; return `${p}번째 백분위: ${f(M.statureAt(p), 1)} cm
평균 ${M.STAT.mean} cm, 표준편차 ${M.STAT.sd} cm (가상)`; }
      case 'classes': { const c = M.CLASSES[M.cycle(s, 'classes', 3).k]; return `${c.name.toLowerCase()}: ${c.order}\n${c.body}`; }
      case 'ma': { const x = M.fulcrumAt(M.U(s, 'ma')); return `힘 팔 ${f((M.BEAM.len - x) * M.BEAM.cm)} cm ÷ 하중 팔 ${f(x * M.BEAM.cm)} cm = MA ${f(M.maAt(x), 2)}
${M.BEAM.load} N 하중에 힘 ${f(M.effortAt(x), 1)} N`; }
      case 'neck': return `${f(M.NECK_E, 1)} N × ${M.NECK.effort} cm = ${f(M.NECK_W, 1)} N × ${M.NECK.load} cm
MA ${f(M.NECK_MA)} · 가상`;
      case 'calf': return `${f(M.CALF_E, 1)} N × ${M.CALF.effort} cm = ${f(M.CALF_W)} N × ${M.CALF.load} cm
MA ${f(M.CALF_MA, 2)} · 가상`;
      case 'curl': return `팔꿈치 ${Math.round(M.curlAt(M.U(s, 'curl')))}° · ${f(M.CURL_E)} N × ${M.CURL.effort} cm = ${f(M.CURL_W, 1)} N × ${M.CURL.load} cm
MA ${f(M.CURL_MA, 3)}, 손은 ${f(M.CURL_SPEED, 2)}배 더 멀리 움직임`;
    }
    return '';
  },
});
