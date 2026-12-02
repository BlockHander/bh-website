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
      case 'map': return `${Math.floor(M.mapYear(u))}
cada obra en el lugar de nacimiento de su artista`;
      case 'horn': return `${M.HORN.panels} paneles, ${M.HORN.in[0]} × ${M.HORN.in[1]} in
acrílico y barra de óleo`;
      case 'andro': return `${M.ANDRO.in.join(' × ')} in
arpillera, resina, madera`;
      case 'louvre': return `${M.LOUVRE.in[0]} × ${M.LOUVRE.in[1]} in
colcha 1 de ${M.LOUVRE.quilts}`;
      case 'paik': return `unos ${M.PAIK.tvs} aparatos
unos ${M.PAIK.neonFt} ft de neón`;
      case 'stadia': return `${M.STADIA.in[0]} × ${M.STADIA.in[1]} in
tinta y acrílico`;
      case 'wall': return `los nombres llegan a ${M.namesYear(u)}
${M.VVM.from} → ${M.VVM.to}, de vértice a vértice`;
      case 'trees': return "tinta sobre papel\nhúmedo sobre húmedo";
      case 'book': return `unos ${n0(M.BOOK.chars)} caracteres inventados
ninguno puede leerse`;
      case 'sherman': return `${M.SHERMAN.cm[0]} × ${M.SHERMAN.cm[1]} cm
Retratos de historia, ${M.SHERMAN.series.join('–')}`;
      case 'earth': return `${M.EARTH.panels} paneles
vendido en ${M.EARTH.sold}: A$${M.EARTH.price}`;
      case 'bilbao': return `inaugurado en ${M.BILBAO.opened}
unas ${M.BILBAO.sheets.toLocaleString('en-US')} láminas de titanio`;
      case 'pure': return `${M.PURE.musicians} músicos
fotografía sobre vidrio`;
      case 'darky': return `unos ${M.DARKY.ft[0]} × ${M.DARKY.ft[1]} ft
papel recortado y proyección`;
      case 'shib': return `${M.SHIB.m} m de largo
${M.fillU(u) > 0.5 ? "rellenada: queda una cicatriz" : 'open'}`;
      case 'maxxi': return `unos ${n0(M.MAXXI.m2)} m²
Premio Stirling ${M.MAXXI.prize}`;
      case 'seeds': return `${M.SEEDS.n / 1e6} millones de semillas
más de ${n0(M.SEEDS.artisans)} artesanos`;
      case 'panther': return `${M.PANTHER.in.join(' × ')} in
edición de ${M.PANTHER.edition}`;
      case 'trade': return "el quinto centenario de Colón\nóleo y collage";
      case 'neshat': return "tinta sobre una fotografía\nescrito de derecha a izquierda";
      case 'barber': return "una barbería en Hartford\npantallas: hombres llorando";
      case 'pisupo': return "latas de carne enlatada\ntamaño natural";
      case 'wolf': return `${M.WOLF.cm[0]} × ${M.WOLF.cm[1]} cm
tinta y grafito`;
      case 'swing': return `según Fragonard, ${M.SWING.fragonard}
algodón estampado con cera holandesa`;
      case 'cloth': return `${M.ANATSUI.size}
aluminio y alambre de cobre`;
      case 'mantra': return "collage sobre Mylar\nrecortes de revistas, pintura";
      case 'gates': return `${n0(M.GATES.n)} puertas, ${M.GATES.miles} millas
${M.GATES.days} días, 2005`;
      case 'crossing': return u > 0.5 && u < 0.97 ? "lado dos: fuego" : "lado uno: agua";
    }
    return '';
  },
});
