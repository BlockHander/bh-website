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
setiap karya di tempat kelahiran senimannya`;
      case 'horn': return `${M.HORN.panels} panel, ${M.HORN.in[0]} × ${M.HORN.in[1]} in
akrilik dan oilstick`;
      case 'andro': return `${M.ANDRO.in.join(' × ')} in
goni, resin, kayu`;
      case 'louvre': return `${M.LOUVRE.in[0]} × ${M.LOUVRE.in[1]} in
selimut 1 dari ${M.LOUVRE.quilts}`;
      case 'paik': return `sekitar ${M.PAIK.tvs} pesawat
sekitar ${M.PAIK.neonFt} ft neon`;
      case 'stadia': return `${M.STADIA.in[0]} × ${M.STADIA.in[1]} in
tinta dan akrilik`;
      case 'wall': return `nama mencapai ${M.namesYear(u)}
${M.VVM.from} → ${M.VVM.to}, dari titik sudut ke titik sudut`;
      case 'trees': return "tinta di atas kertas\nbasah di atas basah";
      case 'book': return `sekitar ${n0(M.BOOK.chars)} karakter ciptaan
tak satu pun bisa dibaca`;
      case 'sherman': return `${M.SHERMAN.cm[0]} × ${M.SHERMAN.cm[1]} cm
History Portraits, ${M.SHERMAN.series.join('–')}`;
      case 'earth': return `${M.EARTH.panels} panel
terjual ${M.EARTH.sold}: A$${M.EARTH.price}`;
      case 'bilbao': return `dibuka ${M.BILBAO.opened}
sekitar ${M.BILBAO.sheets.toLocaleString('en-US')} lembar titanium`;
      case 'pure': return `${M.PURE.musicians} pemusik
foto di atas kaca`;
      case 'darky': return `sekitar ${M.DARKY.ft[0]} × ${M.DARKY.ft[1]} ft
kertas potong dan proyeksi`;
      case 'shib': return `panjang ${M.SHIB.m} m
${M.fillU(u) > 0.5 ? "ditutup: bekasnya tetap ada" : 'open'}`;
      case 'maxxi': return `sekitar ${n0(M.MAXXI.m2)} m²
Stirling Prize ${M.MAXXI.prize}`;
      case 'seeds': return `${M.SEEDS.n / 1e6} juta biji
lebih dari ${n0(M.SEEDS.artisans)} pembuat`;
      case 'panther': return `${M.PANTHER.in.join(' × ')} in
edisi ${M.PANTHER.edition}`;
      case 'trade': return "peringatan lima abad Columbus\ncat minyak dan kolase";
      case 'neshat': return "tinta di atas foto\nditulis dari kanan ke kiri";
      case 'barber': return "sebuah tempat cukur di Hartford\nlayar: pria menangis";
      case 'pisupo': return "kaleng kornet sapi\nukuran sebenarnya";
      case 'wolf': return `${M.WOLF.cm[0]} × ${M.WOLF.cm[1]} cm
tinta dan grafit`;
      case 'swing': return `mengikuti Fragonard, ${M.SWING.fragonard}
katun cetak lilin Belanda`;
      case 'cloth': return `${M.ANATSUI.size}
aluminium dan kawat tembaga`;
      case 'mantra': return "kolase di atas Mylar\npotongan majalah, cat";
      case 'gates': return `${n0(M.GATES.n)} gerbang, ${M.GATES.miles} mil
${M.GATES.days} hari, 2005`;
      case 'crossing': return u > 0.5 && u < 0.97 ? "sisi dua: api" : "sisi satu: air";
    }
    return '';
  },
});
