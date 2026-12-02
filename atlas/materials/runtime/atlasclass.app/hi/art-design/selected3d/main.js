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
      case 'shelf': { const a = M.shotAt(s); return `${M.IMAGES} चित्रों में से ${a.taken}
${M.SW.works} कृतियाँ × ${M.SW.views} दृश्य, अंकों का ${M.pc(M.SW.weight)}`; }
      case 'choose': { const S = M.SETS[M.setAt(s).k], n = S.fam.reduce((a, b) => a + b); return `${S.name}: ${M.SW.works} में से ${n} एक परिवार के
${S.si.length} Sustained Investigation में भी`; }
      case 'views': { const d = M.view2(M.U(s, 'views')); return `दृश्य 2: दृश्य 1 से ${Math.round(d)}°
बगल sin ${Math.round(d)}° = अपनी गहराई का ${M.pc(M.sideShare(d))} दिखता है`; }
      case 'photo': { const u = M.U(s, 'photo'); return `${M.photoStep(u)}
कृति फ़्रेम की चौड़ाई का ${M.pc(M.fill(u))} भरती है`; }
      case 'fields': { const f = M.FIELDS[Math.min(M.fieldAt(s).k, M.FIELDS.length - 1)], i = M.FIELDS.indexOf(f); return `${f.name}: ${f.max} अक्षरों में से ${Math.round(M.LEN[f.key] * M.typed(s, i))}
प्रति कृति ${M.PER_WORK}, सभी ${M.SW.works} के लिए ${M.ALL_WORKS}`; }
      case 'twig': { const t = M.twigU(M.U(s, 'twig')).swap < 0.5 ? M.TWIG.plain : M.TWIG.specific; return `materials: ${t.materials} (${t.materials.length})
processes: ${t.processes} (${t.processes.length})`; }
      case 'synth': { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return `${t.name}
रूब्रिक C: ${t.c.toLowerCase()} (${t.pts})`; }
      case 'rubric': { const c = M.CASES[M.caseAt(s).k]; return `दृश्य प्रमाण: स्तंभ ${c.level}
${M.capped(c) ? `एक निर्णय-नियम इसे सीमित करता है: अधिकतम ${M.CAP}` : "सभी पाँच के लिए पात्र"} → ${M.best(c)}`; }
      case 'integrity': { const p = M.integU(M.U(s, 'integrity')); return `स्रोत: ${p.cite > 0.5 && p.out < 0.5 ? 'cited' : "अभी उद्धृत नहीं"}
रूपांतरित: ${M.LAYERS} परतों में से ${Math.round(p.rise * M.LAYERS)}`; }
      case 'submit': return `${M.IMAGES} चित्रों में से ${M.uploaded(M.U(s, 'submit'))} अपलोड
समय-सीमा ${M.SUBMIT.due}, ${M.SUBMIT.time}`;
    }
    return '';
  },
});
