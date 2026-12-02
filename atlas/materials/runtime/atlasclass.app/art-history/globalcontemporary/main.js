// Unit 10 of AP Art History: global contemporary art, 1980 CE to the present, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n0 = n => n.toLocaleString('en-US');
startBook({
  no: 10, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': return `${Math.floor(M.mapYear(u))}\neach work at its artist’s birthplace`;
      case 'horn': return `${M.HORN.panels} panels, ${M.HORN.in[0]} × ${M.HORN.in[1]} in\nacrylic and oilstick`;
      case 'andro': return `${M.ANDRO.in.join(' × ')} in\nburlap, resin, wood`;
      case 'louvre': return `${M.LOUVRE.in[0]} × ${M.LOUVRE.in[1]} in\nquilt 1 of ${M.LOUVRE.quilts}`;
      case 'paik': return `about ${M.PAIK.tvs} sets\nabout ${M.PAIK.neonFt} ft of neon`;
      case 'stadia': return `${M.STADIA.in[0]} × ${M.STADIA.in[1]} in\nink and acrylic`;
      case 'wall': return `names reach ${M.namesYear(u)}\n${M.VVM.from} → ${M.VVM.to}, vertex to vertex`;
      case 'trees': return 'ink on paper\nwet into wet';
      case 'book': return `about ${n0(M.BOOK.chars)} invented characters\nnone can be read`;
      case 'sherman': return `${M.SHERMAN.cm[0]} × ${M.SHERMAN.cm[1]} cm\nHistory Portraits, ${M.SHERMAN.series.join('–')}`;
      case 'earth': return `${M.EARTH.panels} panels\nsold ${M.EARTH.sold}: A$${M.EARTH.price}`;
      case 'bilbao': return `opened ${M.BILBAO.opened}\nabout ${M.BILBAO.sheets.toLocaleString('en-US')} titanium sheets`;
      case 'pure': return `${M.PURE.musicians} musicians\nphotograph on glass`;
      case 'darky': return `about ${M.DARKY.ft[0]} × ${M.DARKY.ft[1]} ft\ncut paper and projection`;
      case 'shib': return `${M.SHIB.m} m long\n${M.fillU(u) > 0.5 ? 'filled: a scar remains' : 'open'}`;
      case 'maxxi': return `about ${n0(M.MAXXI.m2)} m²\nStirling Prize ${M.MAXXI.prize}`;
      case 'seeds': return `${M.SEEDS.n / 1e6} million seeds\nmore than ${n0(M.SEEDS.artisans)} makers`;
      case 'panther': return `${M.PANTHER.in.join(' × ')} in\nedition of ${M.PANTHER.edition}`;
      case 'trade': return 'the Columbus quincentenary\noil and collage';
      case 'neshat': return 'ink on a photograph\nwritten right to left';
      case 'barber': return 'a barbershop in Hartford\nscreens: men crying';
      case 'pisupo': return 'corned-beef tins\nlife size';
      case 'wolf': return `${M.WOLF.cm[0]} × ${M.WOLF.cm[1]} cm\nink and graphite`;
      case 'swing': return `after Fragonard, ${M.SWING.fragonard}\nDutch wax printed cotton`;
      case 'cloth': return `${M.ANATSUI.size}\naluminium and copper wire`;
      case 'mantra': return 'collage on Mylar\nmagazine cut-outs, paint';
      case 'gates': return `${n0(M.GATES.n)} gates, ${M.GATES.miles} miles\n${M.GATES.days} days, 2005`;
      case 'crossing': return u > 0.5 && u < 0.97 ? 'side two: fire' : 'side one: water';
    }
    return '';
  },
});
