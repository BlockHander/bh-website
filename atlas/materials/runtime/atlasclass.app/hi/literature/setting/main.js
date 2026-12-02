// Chapter 2: setting, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const hm = m => { const t = 210 + m; return `${Math.floor(t / 60) % 12 || 12}:${String(Math.round(t % 60)).padStart(2, '0')}`; };

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: ['walk'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'contrast': { const u = M.U(s, 'contrast'); return `Catherine: ${u < 0.4 ? "मूर पर बाहर" : u < 0.6 ? `Grange में ${M.GRANGE_WEEKS} हफ़्ते` : "घर, बदली हुई"}
तूफ़ान और जंगलीपन · आश्रय और शिष्टाचार`; }
      case 'nest': { const p = M.nestU(M.U(s, 'nest')), k = p.tier.filter(t => t > 0.6).length; return `कहाँ: ${k ? M.PLACES[k - 1] : '…'}
कब: ${p.lamps > 0.5 ? M.TIMES[2] : M.TIMES[1]}`; }
      case 'slope': return page.look.walk ? "पहाड़ी से नीचे, शाम के झुटपुटे में\nदावत से मृतक के घर तक" : "टीले के ऊपर: Sheridans\nनीचे: गली";
      case 'usher': { const k = Math.min(Math.floor(M.usherU(M.U(s, 'usher')).go), M.USHER_MARKS); return `${k} में से ${M.USHER_MARKS} पदबंध काम पर
मनोदशा: ${k < M.USHER_MARKS ? 'gathering' : 'gloom'}`; }
      case 'heath': { const t = M.heathT(M.U(s, 'heath')); return `${hm(t)} p.m.
आसमान ${Math.round(100 * M.skyB(t))}% · heath ${Math.round(100 * M.heathB(t))}%`; }
      case 'room': { const k = Math.min(Math.floor(M.roomU(M.U(s, 'room')).go + 0.2), M.ROOM.length); return k ? `${M.ROOM[k - 1].what}\n→ ${M.ROOM[k - 1].says}` : "कमरा\n→ उसमें रहने वाली स्त्री"; }
      case 'tree': { const p = M.treeU(M.U(s, 'tree')); return p.view > 0.5 ? "ऊपर\n“a vast and awesome world”" : `चढ़ाई: ${Math.round(100 * p.climb)}%
पहले ओक, फिर चीड़`; }
      case 'city': return M.U(s, 'city') < 0.5 ? `Wordsworth, ${M.POEM_YEARS.wordsworth}: भोर, पुल से
“A sight so touching in its majesty”` : `Blake, ${M.POEM_YEARS.blake}: आधी रात, सड़कों पर
“Marks of weakness, marks of woe”`;
      case 'fog': return M.fogU(M.U(s, 'fog')).sym > 0.5 ? "कोहरा प्रतीक है\nअदालत की उलझन का" : "“Fog everywhere”\nअदालत में सबसे घना";
      case 'woods': { const p = M.woodsU(M.U(s, 'woods')); return p.leave > 0.05 ? "“miles to go before I sleep”\nसड़क: कर्तव्य" : "“The darkest evening of the year”\nजंगल: विश्राम"; }
      case 'stage': return "Trifles (1916), शुरुआत\nमर्द: अँगीठी · औरतें: दरवाज़ा";
      case 'claim': { const p = M.claimU(M.U(s, 'claim')); return p.claim > 0.5 ? "ब्योरा → प्रकार्य → दावा\nएक सुरक्षित व्याख्या" : `${Math.min(Math.floor(p.go), M.CLAIM_MARKS)} में से ${M.CLAIM_MARKS} ब्योरे इकट्ठे`; }
    }
    return '';
  },
});
