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
cada obra no local de nascimento do artista`;
      case 'horn': return `${M.HORN.panels} painéis, ${M.HORN.in[0]} × ${M.HORN.in[1]} in
acrílica e bastão de óleo`;
      case 'andro': return `${M.ANDRO.in.join(' × ')} in
juta, resina, madeira`;
      case 'louvre': return `${M.LOUVRE.in[0]} × ${M.LOUVRE.in[1]} in
colcha 1 de ${M.LOUVRE.quilts}`;
      case 'paik': return `cerca de ${M.PAIK.tvs} aparelhos
cerca de ${M.PAIK.neonFt} ft de néon`;
      case 'stadia': return `${M.STADIA.in[0]} × ${M.STADIA.in[1]} in
nanquim e acrílica`;
      case 'wall': return `os nomes chegam a ${M.namesYear(u)}
${M.VVM.from} → ${M.VVM.to}, de vértice a vértice`;
      case 'trees': return "nanquim sobre papel\númido sobre úmido";
      case 'book': return `cerca de ${n0(M.BOOK.chars)} caracteres inventados
nenhum pode ser lido`;
      case 'sherman': return `${M.SHERMAN.cm[0]} × ${M.SHERMAN.cm[1]} cm
Retratos Históricos, ${M.SHERMAN.series.join('–')}`;
      case 'earth': return `${M.EARTH.panels} painéis
vendido em ${M.EARTH.sold}: A$${M.EARTH.price}`;
      case 'bilbao': return `inaugurado em ${M.BILBAO.opened}
cerca de ${M.BILBAO.sheets.toLocaleString('en-US')} chapas de titânio`;
      case 'pure': return `${M.PURE.musicians} músicos
fotografia sobre vidro`;
      case 'darky': return `cerca de ${M.DARKY.ft[0]} × ${M.DARKY.ft[1]} ft
papel recortado e projeção`;
      case 'shib': return `${M.SHIB.m} m de comprimento
${M.fillU(u) > 0.5 ? "preenchida: resta uma cicatriz" : 'open'}`;
      case 'maxxi': return `cerca de ${n0(M.MAXXI.m2)} m²
Prêmio Stirling ${M.MAXXI.prize}`;
      case 'seeds': return `${M.SEEDS.n / 1e6} milhões de sementes
mais de ${n0(M.SEEDS.artisans)} artesãos`;
      case 'panther': return `${M.PANTHER.in.join(' × ')} in
tiragem de ${M.PANTHER.edition}`;
      case 'trade': return "o quinto centenário de Colombo\nóleo e colagem";
      case 'neshat': return "nanquim sobre uma fotografia\nescrito da direita para a esquerda";
      case 'barber': return "uma barbearia em Hartford\ntelas: homens chorando";
      case 'pisupo': return "latas de carne em conserva\nem tamanho natural";
      case 'wolf': return `${M.WOLF.cm[0]} × ${M.WOLF.cm[1]} cm
nanquim e grafite`;
      case 'swing': return `a partir de Fragonard, ${M.SWING.fragonard}
algodão estampado com cera holandesa`;
      case 'cloth': return `${M.ANATSUI.size}
alumínio e fio de cobre`;
      case 'mantra': return "colagem sobre Mylar\nrecortes de revistas, tinta";
      case 'gates': return `${n0(M.GATES.n)} portões, ${M.GATES.miles} milhas
${M.GATES.days} dias, 2005`;
      case 'crossing': return u > 0.5 && u < 0.97 ? "lado dois: fogo" : "lado um: água";
    }
    return '';
  },
});
