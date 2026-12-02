// Chapter 1 of AP Networking: managing my connections, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const r0 = Math.round;

startBook({
  no: 1, PAGES, PLATES, equations: false, clock0: 6.4,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'device': { const d = M.deviceAt(t(s, 'device')); return `जाँच: ${d.checking ? M.GAUGES0[d.look] : '—'}
RAM ${r0(M.G0.ram + (M.G0.ramFixed - M.G0.ram) * d.fix)}%`; }
      case 'process': { const p = M.processAt(t(s, 'process')); return `चरण: ${M.STEPS[p.at]}
नोट ${Math.min(p.notes, M.NOTES.length)} में से ${M.NOTES.length}`; }
      case 'ai': { const a = M.aiAt(t(s, 'ai')); return a.ok > 0.5 ? `खाली स्टोरेज ${r0(M.AFTER_PCT)}%
हाथ से जाँचा गया` : `खाली स्टोरेज ${r0(M.FREE_PCT)}%
${a.ai > 0.5 ? "AI सुझाव अंदर" : "निदान की रीडिंग पढ़ी जा रही हैं"}`; }
      case 'taskmgr': { const k = M.taskAt(t(s, 'taskmgr')); return `CPU ${r0(k.cpu)}%   RAM ${r0(k.ram)}%
${M.HIGH[0]}–${M.HIGH[1]}% से ऊपर, ज़्यादा`; }
      case 'meters': { const m = M.metersAt(t(s, 'meters')); return `खाली स्टोरेज ${r0(m.free)}%
Wi-Fi 4 में से ${m.bars} बार, ${m.d.toFixed(1)} m पर`; }
      case 'join': { const j = M.joinAt(t(s, 'join')); return `Wi-Fi ${j.on > 0.5 ? 'on' : 'off'}\n${j.verify > 0.5 ? "HomeNet से जुड़ा: सत्यापित" : j.wrong > 0.5 ? "गलत पासवर्ड" : j.pick > 0.5 ? "पासवर्ड डाला जा रहा है" : "जुड़ा नहीं"}`; }
      case 'share': { const n = M.shareAt(t(s, 'share')).n; return `${r0(n)} सक्रिय डिवाइस
आपका लैपटॉप ≈ ${M.LINK} में से ${r0(M.LINK / n)} Mbps`; }
      case 'attack': { const a = M.attackAt(t(s, 'attack')); return `${a.take > 0.5 ? "डेटा कॉपी हो गया" : a.link > 0.5 ? "अनधिकृत पहुँच" : "डिवाइस सुरक्षित"}\n${a.spread > 0.99 ? "मैलवेयर 2 डिवाइसों में फैल गया" : a.mal > 0.99 ? "मैलवेयर चल रहा है" : ''}`; }
      case 'controls': return M.controlsAt(t(s, 'controls')).walls > 0.5 ? "नियंत्रण लगे हैं\nख़तरे रुके" : "कोई नियंत्रण नहीं\nख़तरे डिवाइस तक पहुँचते हैं";
      case 'pw': { const p = M.PWS[M.pwAt(t(s, 'pw')).k]; return `${M.poolOf(p)} वर्ण, लंबाई ${p.length}
सबसे बुरी स्थिति ${M.span(M.worst(p))}`; }
      case 'lock': { const l = M.lockAt(t(s, 'lock')); return `अमान्य प्रयास ${M.LOCK.after} में से ${l.tried}
${l.locked ? `${M.LOCK.minutes} मिनट के लिए लॉक` : "प्रयासों के लिए खुला"}`; }
      case 'reuse': return M.reuseAt(t(s, 'reuse')).unique ? "अलग-अलग पासवर्ड\nसेंध एक ही खाते पर रुक जाती है" : "हर जगह एक ही पासवर्ड\nसेंध तीनों खाते खोल देती है";
      case 'wpa': { const k = M.wpaAt(t(s, 'wpa')).k; return `सुरक्षा मोड: ${M.MODES[k][0]}
पकड़ा गया डेटा ${M.MODES[k][1] ? 'unreadable' : 'readable'}`; }
    }
    return '';
  },
});
