// Chapter 6: Selected Works and presenting, on the shared book.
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
      case 'shelf': { const a = M.shotAt(s); return `이미지 ${M.IMAGES}장 중 ${a.taken}장
작품 ${M.SW.works}점 × 시점 ${M.SW.views}개, 점수의 ${M.pc(M.SW.weight)}`; }
      case 'choose': { const S = M.SETS[M.setAt(s).k], n = S.fam.reduce((a, b) => a + b); return `${S.name}: ${M.SW.works}점 중 ${n}점이 한 가족
${S.si.length}점은 Sustained Investigation에도 있음`; }
      case 'views': { const d = M.view2(M.U(s, 'views')); return `시점 2: 시점 1에서 ${Math.round(d)}°
옆면이 깊이의 sin ${Math.round(d)}° = ${M.pc(M.sideShare(d))}로 보임`; }
      case 'photo': { const u = M.U(s, 'photo'); return `${M.photoStep(u)}
작품이 프레임 너비의 ${M.pc(M.fill(u))}를 채움`; }
      case 'fields': { const f = M.FIELDS[Math.min(M.fieldAt(s).k, M.FIELDS.length - 1)], i = M.FIELDS.indexOf(f); return `${f.name}: ${f.max}자 중 ${Math.round(M.LEN[f.key] * M.typed(s, i))}자
작품당 ${M.PER_WORK}, ${M.SW.works}점 전체 ${M.ALL_WORKS}`; }
      case 'twig': { const t = M.twigU(M.U(s, 'twig')).swap < 0.5 ? M.TWIG.plain : M.TWIG.specific; return `materials: ${t.materials} (${t.materials.length})
processes: ${t.processes} (${t.processes.length})`; }
      case 'synth': { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return `${t.name}
채점 기준 C: ${t.c.toLowerCase()} (${t.pts})`; }
      case 'rubric': { const c = M.CASES[M.caseAt(s).k]; return `시각적 근거: ${c.level}열
${M.capped(c) ? `판정 규칙이 상한을 둔다: 최대 ${M.CAP}` : "다섯 점 모두 받을 수 있음"} → ${M.best(c)}`; }
      case 'integrity': { const p = M.integU(M.U(s, 'integrity')); return `출처: ${p.cite > 0.5 && p.out < 0.5 ? 'cited' : "아직 출처를 밝히지 않음"}
변형됨: ${M.LAYERS}층 중 ${Math.round(p.rise * M.LAYERS)}층`; }
      case 'submit': return `이미지 ${M.IMAGES}장 중 ${M.uploaded(M.U(s, 'submit'))}장 업로드됨
${M.SUBMIT.time} ${M.SUBMIT.due}까지`;
    }
    return '';
  },
});
