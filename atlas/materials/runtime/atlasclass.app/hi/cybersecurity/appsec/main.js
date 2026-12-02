// Chapter 5: securing applications and data, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const rowsN = n => (n === 1 ? "1 पंक्ति" : `${n} rows`);

startBook({
  no: 5, PAGES, PLATES, equations: false, clock0: 18.6,
  lookKeys: ['sym'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'sqli': { const q = M.sqliAt(t(s, 'sqli')); return `इनपुट “${q.input}”
${q.out > 0.5 ? `${M.USERS.length} में से ${rowsN(q.rows.length)} लौटीं` : "क्वेरी चल रही है"}`; }
      case 'files': { const f = M.filesAt(t(s, 'files')); return `sam ${f.admin ? "एक प्रशासक" : "एक मानक उपयोगकर्ता"} है
पहुँच में: ${M.FILES.length} में से ${M.reach(f.admin).filter(Boolean).length} फ़ाइलें`; }
      case 'xss': { const x = M.xssAt(t(s, 'xss')); return `${x.stored ? "संग्रहीत (Type II)" : "परावर्तित (Type I)"}
स्क्रिप्ट चलाने वाले ब्राउज़र: ${x.stored ? M.XSS_VICTIMS.stored : M.XSS_VICTIMS.reflected} में से ${x.run.filter(r => r > 0.5).length}`; }
      case 'buf': { const b = M.bufAt(t(s, 'buf')); return `बफ़र ${M.BUF.size} बाइट, इनपुट ${b.shown.length}
${b.shown.length > M.BUF.size ? `ओवरफ़्लो: अंत से ${b.shown.length - M.BUF.size} बाइट आगे` : "सीमा के भीतर"}`; }
      case 'trav': { const v = M.travAt(t(s, 'trav')); return `अनुरोध: ${v.bad ? M.REQ_BAD : M.REQ_OK}
${v.path[v.path.length - 1]} तक पहुँचता है`; }
      case 'cia': return "गोपनीयता · अखंडता · उपलब्धता\nडेटा पर हमले की क़ीमत क्या हो सकती है";
      case 'states': return M.STATES.map(r => r[0]).join(' → ') + "\nउपयोग के लिए डेटा का अनएन्क्रिप्टेड होना ज़रूरी है";
      case 'labels': return `${M.FIELDS.length} फ़ील्ड: ${M.KINDS.map(k => `${M.FIELDS.filter(f => f[1] === k).length} ${k}`).join(', ')}
हर एक का अपना क़ानून या मानक`;
      case 'models': { const m = M.modelsAt(t(s, 'models')), [p, o] = M.REQS[m.j], w = M.REQ_OUT[m.j]; return `${M.clock(m.h)} · ${M.PEOPLE[p][0]} → ${M.OBJECTS[o][0]}\n${w ? `${w} द्वारा अस्वीकृत` : 'allowed'}`; }
      case 'blp': { const b = M.blpAt(t(s, 'blp')); return `विषय: ${M.LEVELS[M.SUBJ]}
${b.op[0]} ${M.LEVELS[b.op[1]]}: ${b.ok ? 'allowed' : 'refused'}`; }
      case 'perms': { const p = M.permsAt(t(s, 'perms'), page.look.sym > 0.5); return `${p.cmd}\n${M.rwx(p.mode)} = ${M.octal(p.mode)}`; }
      case 'aes': return `AES: ${M.AES.block}-बाइट (${M.AES.block * 8}-बिट) ब्लॉक
${M.AES.len} बाइट → ${M.AES.blocks} ब्लॉक, ${M.AES.pad} पैडिंग`;
      case 'pair': return "एन्क्रिप्ट: प्राप्तकर्ता की सार्वजनिक कुंजी\nडिक्रिप्ट: प्राप्तकर्ता की निजी कुंजी";
      case 'keys': { const n = M.keysAt(t(s, 'keys')).n; return `${n}-बिट कुंजी: ${M.keyspace(n)} कुंजियाँ
औसत अनुमान ${M.avgGuess(n)}`; }
      case 'san': { const k = M.sanAt(t(s, 'san')).k; return `“${M.SAN_IN[k]}” → “${M.SAN_OUT[k]}”
${M.SAN_IN[k].length - M.SAN_OUT[k].length} वर्ण हटाए गए`; }
      case 'honey': return `${M.ACCESS.length} एक्सेस दर्ज
पंक्ति ${M.ALERT_AT + 1} पर अलर्ट: हनीपॉट`;
      case 'hash': return `दर्ज किया गया ${M.H_BEFORE.slice(0, 10)}…
अभी      ${M.H_AFTER.slice(0, 10)}…`;
      case 'logs': { const n = Math.min(M.LOG.length, Math.floor(M.logsAt(t(s, 'logs')).scan)); return `${M.LOG.length} में से ${n} पंक्तियाँ जाँची गईं
${M.LOG_TAGS.slice(0, n).filter(Boolean).length} चिह्नित`; }
    }
    return '';
  },
});
