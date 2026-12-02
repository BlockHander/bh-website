// Chapter 1 of AP Human Geography: thinking geographically (Unit 1), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n = x => x.toLocaleString('en-US');
const f1 = x => x.toFixed(1);

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // every run is 30 s; at 13.2 every class is up, the circle is far north, the layers are together, the House is 2020's,
  // the states are split, and the functional region is showing
  state: (clock, reduced) => ({ c: reduced ? 13.2 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': return `विश्व: भूमि के प्रति km² ${M.WORLD_DENSITY} लोग (2022)
${M.coverNote(M.coverClass(c))}`;
      case 'maps': { const lat = M.tissotLat(c), rob = M.scales(M.robinson, 20 * Math.PI / 180, lat * Math.PI / 180).area;
        return `${lat < 0 ? 'S' : 'N'} पर ${Math.round(Math.abs(lat))}° का वृत्त: मर्केटर पर उसका क्षेत्रफल ${f1(M.mercArea(lat))}×
रॉबिन्सन ${f1(rob)}× · समक्षेत्र नक्शे 1.0×`; }
      case 'data': return `GIS परतें ${M.gisSpread(c) > 0.5 ? 'apart' : 'overlaid'}: भूमि, नील, लोग, शहर
मिस्र प्रति km² ${Math.round(M.EGYPT.density)}; जहाँ लोग रहते हैं ≈ ${n(M.egyptValley())}`;
      case 'power': { const u = M.houseU(c) > 0.5; return `${u ? 2020 : 2010} की जनगणना के बाद प्रतिनिधि सभा
टेक्सास ${u ? M.SEATS.TX : M.seats2010('TX')} सीटें · न्यूयॉर्क ${u ? M.SEATS.NY : M.seats2010('NY')} सीटें`; }
      case 'concepts': return `प्रति 100 लोगों पर: 1 km से ${M.shoppers(1)} आते हैं, 5 km से ${M.shoppers(5)}
घेरे के अनुसार यात्राएँ: ${[1, 2, 3, 4, 5].map(M.ringTrips).join(' · ')}`;
      case 'hei': { const l = M.ditch(c); return `खाई −${f1(-l)} m: पवनचक्की उसे ${f1(-l)} m ऊपर उठाती है
नीदरलैंड का ${M.NL.below}% समुद्र तल से नीचे है`; }
      case 'scale': return M.splitU(c) > 0.5 ? `राज्य: बाइडेन ${M.BIDEN.length} और DC, ट्रंप ${M.TRUMP.length}
निर्वाचक मत ${M.VOTE.ev.biden}–${M.VOTE.ev.trump}` : `राष्ट्र: बाइडेन ${f1(M.share('biden'))}%, ट्रंप ${f1(M.share('trump'))}%
${n(M.VOTE.total)} मत`;
      case 'regions': return [`औपचारिक: जनगणना का दक्षिण, ${M.SOUTH.length} राज्य और DC`, `प्रकार्यात्मक: ${M.NODE.name} से दैनिक प्रवाहों द्वारा जुड़ा`, "बोधात्मक: वह दक्षिण जिसकी लोग कल्पना करते हैं"][M.regionNow(c)];
      default: return '';
    }
  },
});
