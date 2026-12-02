// Chapter 5: land and water use, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const r = x => Math.round(x).toLocaleString('en-US');
const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 7.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'commons': { const n = M.cows(c); return `${n} गायें   हर एक ${F(M.perCow(n), 1)} L   कुल ${r(M.total(n))} L
एक और गाय: स्वामी ${F(M.gainToHerder(n), 1)} L, चरागाह ${F(M.changeToAll(n), 1)} L`; }
      case 'clear': { const s = M.clearAt(c), up = M.cutSize(s) > 0.5; return `खड़े पेड़ ${M.N_TREES} में से ${M.N_TREES - M.N_CUT + (up ? M.N_CUT : 0)}
${s.rain > 0.05 ? "वर्षा: नंगा खंड कटता है" : up ? (s.u > 0.5 ? "पुनः उगता खंड" : "वन अक्षत") : "खंड साफ़ किया गया"}`; }
      case 'green': { const y = M.grYear(c); return `वर्ष ${Math.round(y)}
विश्व अनाज उपज ${F(M.yieldAt(y), 2)} t/ha`; }
      case 'till': return `लगाई गई नाइट्रोजन ${M.FERT.applied} kg/ha
सोखी गई ${M.N_UPTAKE}   रिसकर या बहकर निकली ${M.N_LOST}`;
      case 'irrig': return `खोया: ${M.IRRIG.map(m => `${m.name.toLowerCase()} ${pc(m.lost)}`).join('   ')}
कृषि मानव के मीठे जल का लगभग ${pc(M.AG_SHARE)} उपयोग करती है`;
      case 'pests': { const { g, t } = M.resAt(c), gg = t < 0.6 ? g : g + 1; return `पीढ़ी ${gg}
प्रतिरोधी ${F(100 * M.pGen(gg), 1)}%`; }
      case 'cafo': return `CAFO: ${M.CAFO.n} पशु, सीमित, अनाज और सोया खाते हुए
चरागाह: वही ${M.CAFO.n}, कहीं अधिक भूमि पर`;
      case 'graze': { const u = M.frac(c / M.GRAZE.run); return `बिना विश्राम के चराई: घास ${pc(M.overGrass(u))}
चक्रीय: झुंड बाड़े ${M.padHerd(u) + 1} में, हर बाड़ा ≥ 50%`; }
      case 'fish': { const t = Math.max(M.fishT(c), 0.05), N = M.fishN(t); return `वर्ष ${F(t, 1)}   भंडार ${r(N)} हज़ार t
पुनर्वृद्धि ${r(M.regrow(N))}   पकड़ ${M.fishCatch(t)}   MSY ${M.MSY}`; }
      case 'mine': { const s = M.stripAt(c); return `${s.back > 0 ? "पुनर्भराव और पुनर्स्थापन" : `पट्टी ${s.k + 1} में से ${M.STRIP.n}`}
अयस्क ${F(100 * M.ORE.grade, 1)}% धातु: प्रति t धातु ${M.rockPer(M.ORE.grade)} t अयस्क`; }
      case 'urban': { const h = M.ghHead(c), w = M.table(M.GH.well, h); return `कुएँ पर जल-स्तर ${F(w, 2)} m
खारा पानी ${r(M.iface(M.GH.well, h))} m नीचे   कुआँ ${M.GH.wellDepth} m: ${M.wellSalty(h) ? 'salty' : 'fresh'}`; }
      case 'foot': return `पदचिह्न ${M.FOOT.per} gha   जैव-क्षमता ${M.FOOT.bio} gha प्रति व्यक्ति
${F(M.EARTHS, 2)} पृथ्वियाँ   दिन ${Math.floor(M.footDay(c)) + 1} / 365`;
      case 'yield': return `पुनर्वृद्धि ${M.YLD.R}/वर्ष   फसल ${r(M.harvest(c))}/वर्ष
भंडार ${r(M.stock(c))}`;
      case 'runoff': return M.COVER.map(v => `${v.imp.padEnd(8)} अपवाह ${String(v.run).padStart(2)}%   अंतःस्यंदन ${v.shallow + v.deep}%`).join('\n');
      case 'ipm': { const d = Math.max(M.ipmT(c), 0.2); return `दिन ${Math.round(d)}   माहू ${r(M.aphids(d))} प्रति पौधा
देहली ${M.IPM.thr}   बिना नियंत्रण: ${r(M.aphidsFree(d))}`; }
      case 'terrace': return "पंक्तियाँ ढलान के नीचे: मिट्टी बह गई\nसीढ़ीदार खेत: हर सीढ़ी पर रुका पानी";
      case 'aqua': return `जलकृषि: जलीय पशु उत्पादन का ${pc(M.AQUA.share)} (${M.AQUA.year})`;
      case 'forest': { const m = Array.from({ length: M.STAND.n }, (_, i) => M.treeAge(i, c)).filter(a => a >= M.STAND.cutAt).length; return `${M.STAND.n} पेड़, ${m} कटाई के लिए चिह्नित
फ़र्श पर ईंधन ${pc(M.fuel(c))}`; }
    }
    return '';
  },
});
