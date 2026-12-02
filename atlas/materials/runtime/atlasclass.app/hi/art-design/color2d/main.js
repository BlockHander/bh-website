// Chapter 3: color, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`, L = x => `L* ${Math.round(x)}`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: ['near', 'two', 'uni'], clock0: 0.6,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'dims': { const d = M.dimsAt(M.U(s, 'dims')); return `वर्ण ${d.sat < 0.02 ? "कोई नहीं (धूसर)" : d.name} · वैल्यू चरण ${d.step.toFixed(1)} (${L(d.L)}) · संतृप्ति ${pc(d.sat)}
अभी बदल रहा है: ${d.phase}`; }
      case 'wheel': { const k = M.cycle(s, 'wheel', 3).k, h = M.ofOrder(k).map(M.hue); return k === 2 ? `तृतीयक: ${h.slice(0, 3).join(', ')},
${h.slice(3).join(', ')}` : `${M.ORDERS[k]}: ${h.join(', ')}\n${k ? "हर एक अपने पास के दो प्राथमिक रंगों से बना है" : "अन्य वर्णों से नहीं बना (इस मॉडल में)"}`; }
      case 'scheme': { const x = M.schemeOf(s, (page.look.near || 0) > 0.5); return `${x.name}: ${x.at.map(M.hue).join(', ')}\n${x.at.length > 1 ? `लाल से अधिकतम ${Math.max(...x.at.slice(1).map(i => M.steps(x.at[0], i)))} चरण (${Math.max(...x.at.slice(1).map(i => M.steps(x.at[0], i))) * M.DEG}°) दूर` : "एक ही स्थान: वैल्यू और संतृप्ति काम करते हैं"}`; }
      case 'tts': { const t = M.ttsAt(s), m = M.MIXES[t.row]; return `लाल + ${pc(M.AMOUNTS[t.j])} ${m.adds}: ${L(M.MIX_L[t.row][t.j])}
${m.name.toLowerCase()}: ${m.does}`; }
      case 'mix': { const d = M.mixD(M.U(s, 'mix')); return `प्रकाश जोड़ता है: ${M.ADD.names.join(' + ')} = ${M.ADD.all}
स्याही घटाती है: ${M.SUB.names.join(' + ')} = ${M.SUB.all}${M.allOn(d) ? '' : "   (चकतियाँ अलग)"}`; }
      case 'temp': return "गर्म वर्ण आगे आते हैं · ठंडे वर्ण पीछे हटते हैं\nहर नमूना वास्तव में चित्र-तल पर ही है";
      case 'albers': { const two = (page.look.two || 0) > 0.5, g = M.ALB_L[two ? 1 : 0]; return `${two ? `दो धूसर: काले पर ${L(g[0])}, सफ़ेद पर ${L(g[1])}` : `एक धूसर: काले और सफ़ेद दोनों पर ${L(g[0])}`}\n${M.bridgeU(M.U(s, 'albers')) > 0.5 ? "सेतु जुड़ा" : "सेतु अलग"}`; }
      case 'grey': return `पहले: ${M.BEFORE.map(p => Math.round(p.L)).join(', ')} (फैलाव ${Math.round(M.spread(M.BEFORE))})
बाद में: ${M.AFTER.map(p => Math.round(p.L)).join(', ')} (फैलाव ${Math.round(M.spread(M.AFTER))})`;
      case 'emph': return (page.look.uni || 0) > 0.5 ? "एक वर्ण-परिवार दोहराया गया: एकता\nएक गर्म उभार: ज़ोर" : "आठ तटस्थ रंग, एक संतृप्त लाल\nलाल ही फ़ोकल बिंदु है";
      case 'gamut': { const p = M.gamutDot(M.U(s, 'gamut')); return M.inside(M.CMYK, p) ? "RGB और CMYK के भीतर\nजैसा दिखता है वैसा ही छपता है" : "RGB के भीतर, CMYK के बाहर\nनिकटतम छपने योग्य रंग में छपता है"; }
    }
    return '';
  },
});
