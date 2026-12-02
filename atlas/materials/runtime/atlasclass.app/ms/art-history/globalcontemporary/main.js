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
setiap karya di tempat kelahiran artisnya`;
      case 'horn': return `${M.HORN.panels} panel, ${M.HORN.in[0]} × ${M.HORN.in[1]} in
akrilik dan oilstick`;
      case 'andro': return `${M.ANDRO.in.join(' × ')} in
guni, resin, kayu`;
      case 'louvre': return `${M.LOUVRE.in[0]} × ${M.LOUVRE.in[1]} in
selimut 1 daripada ${M.LOUVRE.quilts}`;
      case 'paik': return `kira-kira ${M.PAIK.tvs} set
kira-kira ${M.PAIK.neonFt} ft neon`;
      case 'stadia': return `${M.STADIA.in[0]} × ${M.STADIA.in[1]} in
dakwat dan akrilik`;
      case 'wall': return `nama mencapai ${M.namesYear(u)}
${M.VVM.from} → ${M.VVM.to}, bucu ke bucu`;
      case 'trees': return "dakwat pada kertas\nbasah dalam basah";
      case 'book': return `kira-kira ${n0(M.BOOK.chars)} aksara rekaan
tiada yang boleh dibaca`;
      case 'sherman': return `${M.SHERMAN.cm[0]} × ${M.SHERMAN.cm[1]} cm
History Portraits, ${M.SHERMAN.series.join('–')}`;
      case 'earth': return `${M.EARTH.panels} panel
dijual ${M.EARTH.sold}: A$${M.EARTH.price}`;
      case 'bilbao': return `dibuka ${M.BILBAO.opened}
kira-kira ${M.BILBAO.sheets.toLocaleString('en-US')} kepingan titanium`;
      case 'pure': return `${M.PURE.musicians} pemuzik
fotograf pada kaca`;
      case 'darky': return `kira-kira ${M.DARKY.ft[0]} × ${M.DARKY.ft[1]} ft
kertas potong dan unjuran`;
      case 'shib': return `${M.SHIB.m} m panjang
${M.fillU(u) > 0.5 ? "diisi: parut kekal" : 'open'}`;
      case 'maxxi': return `kira-kira ${n0(M.MAXXI.m2)} m²
Stirling Prize ${M.MAXXI.prize}`;
      case 'seeds': return `${M.SEEDS.n / 1e6} juta biji
lebih daripada ${n0(M.SEEDS.artisans)} pembuat`;
      case 'panther': return `${M.PANTHER.in.join(' × ')} in
edisi ${M.PANTHER.edition}`;
      case 'trade': return "ulang tahun kelima ratus Columbus\nminyak dan kolaj";
      case 'neshat': return "dakwat pada fotograf\nditulis dari kanan ke kiri";
      case 'barber': return "sebuah kedai gunting rambut di Hartford\nskrin: lelaki menangis";
      case 'pisupo': return "tin daging lembu jeruk\nsaiz sebenar";
      case 'wolf': return `${M.WOLF.cm[0]} × ${M.WOLF.cm[1]} cm
dakwat dan grafit`;
      case 'swing': return `mengikut Fragonard, ${M.SWING.fragonard}
kapas cetak lilin Belanda`;
      case 'cloth': return `${M.ANATSUI.size}
aluminium dan dawai kuprum`;
      case 'mantra': return "kolaj pada Mylar\npotongan majalah, cat";
      case 'gates': return `${n0(M.GATES.n)} pintu gerbang, ${M.GATES.miles} batu
${M.GATES.days} hari, 2005`;
      case 'crossing': return u > 0.5 && u < 0.97 ? "sisi dua: api" : "sisi satu: air";
    }
    return '';
  },
});
