// Chapter 3: reasoning and organization, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'path': { const k = Math.min(Math.floor(M.walkAt(M.U(s, 'path'))), M.STEPS - 1), kind = M.PATH[k]; return `कदम ${M.STEPS} में से ${k + 1}: ${kind === 'e' ? 'evidence' : kind === 'c' ? "एक दावा" : "थीसिस"}
${M.CLAIMS} दावे, एक थीसिस`; }
      case 'twoways': return "ऊपर: पहले थीसिस, फिर कारण\nनीचे: कारण, थीसिस तक पहुँचते हुए";
      case 'commentary': { const p = M.comU(M.U(s, 'commentary')); return `टिप्पणी: ${M.PLANKS} में से ${Math.round(M.PLANKS * p.build)} तख़्ते
${p.climb >= 1 ? "पाठक दावे तक पहुँचता है" : "सार चक्कर काटकर वहीं टिका रहता है"}`; }
      case 'gap': { const p = M.gapU(M.U(s, 'gap')); return p.fill > 0.5 ? "गायब कदम, कहा हुआ:\nwhat helped once will always help" : `कदम ${M.GAP.stones} में से ${M.GAP.missing + 1}: गायब
पाठक आगे नहीं जा सकता`; }
      case 'levels': { const l = M.LEVELS[M.part(s, 'levels', 3).k]; return `${l.name.toLowerCase()}:\n${l.text}`; }
      case 'threads': return `${M.FREEDOMS.length} वाक्य, एक ही ढाँचा
दोहराया गया: “… in the world”`;
      case 'bridges': { const t = M.TRANS[M.transAt(s).k]; return `${t.name.toLowerCase()}: ${t.words.slice(0, 3).join(', ')}\n${t.rel}`; }
      case 'shelf': return `विकास की ${M.METHODS.length} विधियाँ
CED में ${M.METHODS.filter(m => m.core).length} का नाम है (REO-1.H)`;
      case 'induct': { const p = M.indU(M.U(s, 'induct')); return p.a3 > 0.5 ? "निगमन: नियम → यह सेब\n“I will not have that apple”" : `आगमन: ${M.APPLES.tried} मामले → एक नियम
“${M.APPLES.law}”`; }
      case 'arrange': return M.arrW(M.U(s, 'arrange')) < 0.5 ? `chronological\n${M.FLOOD.map(f => f.year).join(' → ')}` : `महत्व का क्रम
सबसे मज़बूत अंत में`;
      case 'insert': { const p = M.insU(M.U(s, 'insert')); return p.move > 0.5 ? `वाक्य ${M.DRAFT.right} के बाद: यह बैठता है
यह उसके पहले वाले वाक्य को समझाता है` : `वाक्य ${M.DRAFT.wrong} के बाद?
वहाँ इसके समझाने के लिए कुछ नहीं`; }
    }
    return '';
  },
});
