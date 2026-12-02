// Chapter 4: securing devices, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 14.2,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'login': { const l = M.loginAt(t(s, 'login')), x = M.TRY0[l.k]; return `टाइप किया “${x.p}”
हैश ${M.short(x.h, 10)} ${l.res > 0.5 ? (x.ok ? "= संग्रहीत: खुल गया" : "≠ संग्रहीत: बंद") : 'comparing'}`; }
      case 'devices': return `${M.KINDS.length} प्रकार के कंप्यूटिंग डिवाइस
एम्बेडेड: धीमे, सस्ते, न्यूनतम संग्रहण`;
      case 'malware': { const c = t(s, 'malware'); return `वर्म: ${M.NPC} में से ${M.infected(M.WORM_AT, c)} संक्रमित, कोई क्लिक नहीं
वायरस: ${M.NPC} में से ${M.infected(M.VIRUS_AT, c)}, केवल वहाँ जहाँ फ़ाइल खोली गई`; }
      case 'weak': { const w = M.weakAt(t(s, 'weak')); return `${w.k >= 0 && w.k < M.PORTS.length ? `पोर्ट ${M.PORTS[w.k][0]} की जाँच` : w.run ? "autorun: मैलवेयर चल रहा है" : 'waiting'}
खुले पोर्ट: ${M.OPEN_PORTS.join(', ')}`; }
      case 'risk': { const r = M.RISKS[M.riskAt(t(s, 'risk')).k]; return `${r[0]} risk\n${r[4]}`; }
      case 'hash': { const k = M.hashAt(t(s, 'hash')).k; return `${M.INPUTS5[k].length} वर्ण अंदर, 64 हेक्स अंक बाहर
“${M.INPUTS5[0]}” से ${M.DIFF5[k].length} अंक अलग`; }
      case 'collide': { const n = M.collideAt(t(s, 'collide')); return `${M.WORDS6.length} में से ${n} शब्द, ${M.TOY_OUT} आउटपुट
${n > M.FIRST6 ? `शब्द ${M.FIRST6 + 1} पर टकराव` : "अभी तक कोई टकराव नहीं"}`; }
      case 'salt': { const st = M.saltAt(t(s, 'salt')); return `${st.salted ? 'salted' : 'unsalted'}: दोनों “${M.PW7}” उपयोग करते हैं
संग्रहीत हैश ${st.salted ? 'differ' : 'identical'}`; }
      case 'onoff': { const c = t(s, 'onoff'), o = M.onoffAt(c); return `ऑनलाइन: ${M.triedOnline(c)} आज़माए${M.triedOnline(c) >= M.LOCK ? ", बंद" : ''}
ऑफ़लाइन: ${o.off > M.HIT8 || (o.off === M.HIT8 && o.offW > 0.7) ? `अनुमान ${M.HIT8 + 1} पर तोड़ा गया` : "अनुमानों को हैश किया जा रहा है"}`; }
      case 'spray': return `स्प्रेइंग: 1 पासवर्ड, ${M.SPRAY.users.length} खाते
स्टफ़िंग: ${M.STUFF.pairs.length} डिफ़ॉल्ट जोड़ियाँ, 1 राउटर`;
      case 'crack': { const k = M.crackAt(t(s, 'crack')).k, b = M.BREACH10[k]; return `${b ? b.u : "सॉल्ट वाला हैश"}: ${b && M.look10(b.h) ? `“${M.look10(b.h)}” मिला` : "टेबल में नहीं है"}
बिना सॉल्ट के ${M.BREACH10.length} में से ${M.FOUND10.length} मिले`; }
      case 'factors': { const f = M.factorsAt(t(s, 'factors')); return `कारक दिए गए: 2 में से ${(f.one > 0.5) + (f.two > 0.5)}
${f.open > 0.5 ? "MFA पास: खुला" : "दरवाज़ा बंद"}`; }
      case 'settings': return `${M.LEN12} वर्ण, सभी ${M.SETS[3][1]}: ${M.human(M.secs(M.SETS[3][1] ** M.LEN12))}
केवल छोटे अक्षर: ${M.human(M.secs(M.SETS[0][1] ** M.LEN12))} (10^${Math.log10(M.RATE12)}/s पर)`;
      case 'policy': return `${M.POLICIES[M.policyAt(t(s, 'policy')).k][0]} नीति
एक प्रबंधकीय नियंत्रण`;
      case 'antimal': { const a = M.antimalAt(t(s, 'antimal')), k = Math.min(a.k, M.FILES14.length); return `${M.FILES14.length} में से ${Math.max(0, k)} स्कैन, ${M.BAD14.slice(0, Math.max(0, k)).filter(Boolean).length} क्वारंटीन
v${M.PATCH.old} ${a.hit ? 'exploited' : 'exposed'}, v${M.PATCH.fixed} पैच किया गया`; }
      case 'fw': { const f = M.fwAt(t(s, 'fw')), p = M.PKTS15[f.k], r = M.FW15[f.k]; return `${p[0]} ${p[1]} ${p[2]} ${p[0] === 'IN' ? 'from' : 'to'} ${p[3]}\n${f.scan >= 1 ? `नियम ${r + 1}: ${M.RULES15[r][0]}` : "नियम क्रम से जाँचे जा रहे हैं"}`; }
      case 'ioc': { const k = M.iocAt(t(s, 'ioc')).k; return `${M.IOCS[k][1]} संकेतक
${M.IOCS[k][2]} में मिले`; }
      case 'choose': return `टूल को चाहिए: सिग्नेचर ${M.TOOLS17.signature}, विसंगति ${M.TOOLS17.anomaly}
बचा: ${M.DEV17.map(d => d[2]).join(' · ')}`;
      case 'authlog': { const n = M.authAt(t(s, 'authlog')).n, e = M.LOG18[Math.max(0, n - 1)]; return `पंक्ति ${M.LOG18.length} में से ${n}
${M.kindOf(e)}`; }
    }
    return '';
  },
});
