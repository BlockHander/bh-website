// Chapter 1: the elements of 3-D design, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const { pc } = M;

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'round': return `दर्शक रूप के चारों ओर ${Math.round(M.viewAz(M.U(s, 'round')))}° पर
रिलीफ़: केवल सामने से दिखता है`;
      case 'line': { const l = M.lineU(M.U(s, 'line')); return `वास्तविक रेखा: तार का ${pc(l.head - l.tail)} खिंचा
अप्रत्यक्ष रेखा: ${M.LINE.beads} मनके जिन्हें आँख जोड़ती है`; }
      case 'plane': { const u = M.U(s, 'plane'); return `तह: मोड़ पर ${Math.round(M.foldDeg(u))}°
खाँचे: ${pc(M.slotU(u))} फँसे`; }
      case 'form': return `घिरा आयतन: ${M.FORM_VOL.toLocaleString('en-US')} cm³ में से ${Math.round(M.FORM_VOL * M.formFill(M.U(s, 'form'))).toLocaleString('en-US')}`;
      case 'mass': { const z = M.cutZ(M.clk(s, 'mass')); return `${Math.round(z)} cm भीतर कटा: ठोस 100%, ढाँचा ${pc(M.frameSection(z))} सामग्री
ढाँचे में कुल: ${M.FRAME_VOL} cm³, ठोस का ${pc(M.FRAME_SHARE)}`; }
      case 'space': { const w = M.voidW(M.U(s, 'space')); return `${M.SPACE.side} cm के ब्लॉक में ${w.toFixed(1)} cm चौकोर रिक्त स्थान
घिरा ${pc(1 - M.voidShare(w))} · खाली ${pc(M.voidShare(w))} सामने के हिस्से का`; }
      case 'layer': { const k = M.layersDown(M.U(s, 'layer')); return `${M.LAYER.n} परतों में से ${k} · ${k * M.LAYER.th} mm ऊँचा`; }
      case 'texture': { const x = M.stylusX(M.clk(s, 'texture')); return `स्टाइलस ${Math.round(x)} mm आगे: ${M.texH(x).toFixed(1)} mm ऊँचा
${x < M.TEX_W ? "वास्तविक बनावट: फ़ेल्ट" : "अप्रत्यक्ष बनावट: केवल दिखती है"}`; }
      case 'value': { const a = Math.round(M.faceAz(M.clk(s, 'value'))); return `फलक A प्रकाश से ${M.faceOff(a)}° पर: मान ${pc(M.faceValue(a))}
स्थानीय रंग अपरिवर्तित`; }
      case 'opacity': { const o = M.wallOpacity(M.clk(s, 'opacity')); return `दीवारें ${pc(o)} अपारदर्शी
${M.opaWord(o)}`; }
      case 'time': return `पंखुड़ी: हर ${M.TIME.vane} s में एक चक्कर
बर्फ़: ${pc(M.iceLeft(M.U(s, 'time')))} बची`;
      case 'sampler': { const k = M.sampleAt(s); return `${M.ELEMENTS.length} में से ${k + 1}: ${M.ELEMENTS[k]}`; }
    }
    return '';
  },
});
