// Chapter 2: interactions among the branches of government, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${(100 * x).toFixed(1)}%`;
const u = (s, k) => M.uOf(s, k);

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: ['ovr', 'legal', 'chk'],
  buildWorld, clock0: 9,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'ch': {
        const m = page.look.ovr ? 1 : 0, h = M.tally(0, m, u(s, 'ch')), t = M.tally(1, m, u(s, 'ch'));
        return m ? `वीटो पलटना: प्रतिनिधि सभा ${h.yea} में से ${M.OVR.house} आवश्यक   सीनेट ${t.yea} में से ${M.OVR.senate} आवश्यक
${t.done && t.yea < M.OVR.senate ? "वीटो बना रहता है" : "नाम पुकारे जा रहे हैं"}`
          : `प्रतिनिधि सभा ${h.yea}–${h.nay} (बहुमत ${M.majority(M.HOUSE.seats)})   सीनेट ${t.yea}–${t.nay}
सीनेट में क्लोचर के लिए ${M.SENATE.cloture}${t.done ? `: ${t.yea >= M.SENATE.cloture ? 'invoked' : 'fails'}` : ''} चाहिए`;
      }
      case 'bill': return `118वीं कांग्रेस: ${M.BILLS.map(b => b.n.toLocaleString('en-US')).join(' → ')}
प्रस्तुत विधेयकों में से कानून बने: ${pc(M.lawShare)}`;
      case 'budget': return `वित्त वर्ष 2024 का व्यय $${M.OUTLAYS.total} ट्रिलियन
अनिवार्य ${pc(M.share('mandatory'))} · विवेकाधीन ${pc(M.share('discretionary'))} · ब्याज ${pc(M.share('interest'))}`;
      case 'dist': {
        const set = page.look.legal ? 1 : 0, a = M.distAt(u(s, 'dist'), set), p = a.v < 0.5 ? a.p : a.q, D = M.DISTRICTS[p];
        return set ? `${M.PLANS[p].name}
प्रति सीट मतदाता ${D.map(g => g.size).join(', ')}` : `${M.PLANS[p].name}
लाल ${M.seatsRed(p)} सीटें, नीला ${5 - M.seatsRed(p)}, जबकि 40% वोट लाल को`;
      }
      case 'desk': { const d = M.deskAt(u(s, 'desk')); return `${M.CASES[d.k].name}
कार्रवाई के लिए ${M.DESK.days} दिन, रविवार छोड़कर`; }
      case 'routes': return `संधि: 100 में से ${M.TREATY} सीनेटरों की सहमति आवश्यक
कार्यकारी समझौता, कार्यकारी आदेश: कोई मतदान नहीं`;
      case 'pulpit': return "जनता के बीच जाना: राष्ट्रपति से जनता तक\nजनता से कांग्रेस तक";
      case 'review': { const r = M.reviewAt(u(s, 'review')), L = M.LAWS[r.k]; return `${L.name}: ${L.fits ? "संविधान के दायरे में" : "उसके बाहर: अमान्य"}
Marbury v. Madison, 1803`; }
      case 'courts': return `${M.COURTS.district} जिला न्यायालय → ${M.COURTS.appeals} अपील न्यायालय → 1 सर्वोच्च न्यायालय
${M.COURTS.justices} में से ${M.COURTS.cert} न्यायाधीश समीक्षा स्वीकार करते हैं; बहुमत निर्णय करता है`;
      case 'tri': return "समिति · एजेंसी · हित समूह\nहर एक वह देता है जो बाकियों को चाहिए";
      case 'rules': return "कानून → मसौदा → प्रस्तावित नियम → टिप्पणी → अंतिम नियम → न्यायालय\nLoper Bright (2024): न्यायालय तय करते हैं कि कानून का अर्थ क्या है";
      case 'checks': return "कांग्रेस · राष्ट्रपति · न्यायालय · नौकरशाही\nहर तीर एक अवरोध";
    }
    return '';
  },
});
