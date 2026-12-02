// Chapter 4: the nervous system and senses, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'divisions': return `केंद्रीय तंत्रिका तंत्र: मस्तिष्क और मेरुरज्जु
परिधीय तंत्रिका तंत्र: कपालीय तंत्रिकाओं के ${M.NERVES.cranial} युग्म और मेरु तंत्रिकाओं के ${M.NERVES.spinal} युग्म`;
      case 'neuron': { const p = M.PARTS[M.cycle(s, 'neuron', M.PARTS.length).k]; return `${p.name}\n${p.does}`; }
      case 'ap': { const t = M.tAt(M.U(s, 'ap')), v = M.vAt(Math.min(Math.max(t, 0), M.T.span)); return `${v < 0 ? '−' : '+'}${Math.abs(Math.round(v))} mV\n${M.phaseAt(t)}`; }
      case 'synapse': return `${M.synStep(M.U(s, 'synapse'))}
विद्युत → रासायनिक → विद्युत`;
      case 'brain': { const r = M.REGIONS[M.cycle(s, 'brain', M.REGIONS.length).k]; return `${r.name}\n${r.does}`; }
      case 'reflex': { const k = M.arcAt(M.U(s, 'reflex')); return `${k + 1}. ${M.ARC[k]}\n${M.ARC_SAY[k]}`; }
      case 'ans': return M.cycle(s, 'ans', 2).k ? "परानुकंपी: वेगस तंत्रिका, ऐसीटिलकोलीन\nहृदय धीमा होता है (उदाहरण दर)" : "अनुकंपी: श्रृंखला गुच्छिका, नॉरएपिनेफ्रिन\nहृदय तेज़ होता है (उदाहरण दर)";
      case 'eye': return M.focusAt(M.U(s, 'eye')) > 0.5 ? "पास की वस्तु\nसिलियरी पेशी सिकुड़ती है, लेंस गोल होता है: समंजन" : "दूर की वस्तु\nसिलियरी पेशी शिथिल होती है, लेंस चपटा होता है";
    }
    return '';
  },
});
