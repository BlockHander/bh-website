// Chapter 5: political participation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = v => `${v.toFixed(1)}%`;

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'ec': { const t = M.ecTally(M.clk(s, 'ec')); return `निर्वाचक: R ${t.R}   D ${t.D}   कुल ${M.EV_TOTAL} में से
जीतने के लिए ${M.EV_WIN}${t.R >= M.EV_WIN ? "   बहुमत पहुँच गया" : ''}`; }
      case 'steps': { const k = Math.min(Math.floor(M.stepAt(M.clk(s, 'steps'))), M.STEPS.length - 1), p = M.STEPS[k]; return `${p.yr}   ${p.k}\n${p.who}`; }
      case 'models': { const m = M.MODELS[M.modAt(M.clk(s, 'models')).k]; return `${m.k} मतदान
“${m.how}”`; }
      case 'turnout': {
        if (page.lit === 'agebars') return `2024 में मतदान: 18–24 ${pc(M.AGE[0][1])}   65–74 ${pc(M.AGE[5][1])}
सभी नागरिक ${pc(M.CPS_ALL)}`;
        const e = M.VEP[Math.min(Math.floor(M.turnK(M.clk(s, 'turnout'))), M.VEP.length - 1)];
        return `${e.y} ${e.pres ? 'presidential' : 'midterm'}: ${pc(e.v)}
औसत ${pc(M.VEP_PRES)} और ${pc(M.VEP_MID)}`;
      }
      case 'link': return `${M.LINKS.join(' · ')}
ऊपर: माँगें और वोट   नीचे: सूचना`;
      case 'realign': { const a = M.realAt(M.clk(s, 'realign')), e = M.ERAS[a.e], sd = M.SIDES[a.e]; return `${e.yr}: ${e.sys} दलीय प्रणाली
${e.a} ${sd.filter(v => v === 0).length}   ${e.b} ${sd.filter(v => v === 1).length}   निर्दलीय ${sd.filter(v => v === 2).length}`; }
      case 'smd': return `वोट: ${M.SMD.parties.map((p, j) => `${p} ${(100 * M.SMD_SHARE[j]).toFixed(0)}%`).join('   ')}
जिलेवार सीटें ${M.SMD_SEATS.join('–')}   अनुपात में ${M.PR_SEATS.join('–')}`;
      case 'groups': return page.lit === 'network' ? `issue network: ${M.NET.length} प्रकार के खिलाड़ी
खुला, बदलता, अक्सर बँटा हुआ` : "iron triangle\nसमिति · एजेंसी · हित समूह";
      case 'house': { const e = M.INC[Math.min(Math.floor(M.incK(M.clk(s, 'house'))), M.INC.length - 1)]; return `${e.y}: ${pc(e.v)} दोबारा चुने गए
औसत ${pc(M.INC_AVG)}`; }
      case 'money': return `किसी उम्मीदवार को प्रति चुनाव ≤ $${M.LIM.toCand.toLocaleString('en-US')}
super PAC को: कोई सीमा नहीं`;
      case 'media': return page.lit === 'gate' ? `${M.MEDIA.events} घटनाएँ → ${M.MEDIA.through} समाचार
एजेंडा निर्धारण` : "कई स्रोत, चुने हुए दर्शक\necho chambers";
    }
    return '';
  },
});
