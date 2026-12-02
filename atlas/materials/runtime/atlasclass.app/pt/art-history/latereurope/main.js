// Unit 4 of AP Art History: Later Europe and Americas, 1750–1980 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { work } from '../works.js';
import * as M from './model.js';

const N = Object.fromEntries(Object.entries(M.SCENE).map(([n, k]) => [k, +n]));
// one or two short lines per scene; a scene not listed shows its work's date and medium
const READ = {
  cover: u => `${Math.round(M.tlYear(u))}
${M.ORDER.filter(n => work(n).y[0] <= M.tlYear(u)).length} de ${M.UNIT.works} obras`,
  monticello: u => u < 0.25 ? `begun ${M.MONTICELLO.begun}` : u < 0.5 ? "o pórtico" : `a cúpula (reforma ${M.MONTICELLO.remodel}–${M.MONTICELLO.done})`,
  washington: () => `fasces de ${M.HOUDON.rods} varas
mármore, ${work(104).date}`,
  odalisque: () => `Salão de ${M.ODALISQUE.salon}
“duas ou três vértebras a mais”`,
  liberty: () => `Julho de ${M.JULY.year}: ${M.JULY.days} dias de combates`,
  westminster: () => `incêndio em ${M.WESTMINSTER.fire} · projeto vencedor em ${M.WESTMINSTER.won}
construído em ${M.WESTMINSTER.built.join('–')}`,
  stonebreakers: () => `em tamanho natural; destruído em ${M.STONE.lost}`,
  lazare: () => `cerca de ${M.LAZARE.canvases} telas da estação, ${M.LAZARE.show}`,
  starry: () => `${M.STARRY.stars} estrelas e uma lua crescente
Saint-Rémy, junho de 1889`,
  coiffure: u => u < 0.35 ? "ponta-seca: a linha" : "água-tinta: o tom",
  gauguin: () => `cerca de ${M.GAUGUIN.h} × ${M.GAUGUIN.w} cm
lido da direita para a esquerda`,
  victoire: () => `pintado mais de ${M.CEZANNE.times} vezes`,
  demoiselles: () => `${M.DEMOISELLES.h} × ${M.DEMOISELLES.w} cm
exposto pela primeira vez em ${M.DEMOISELLES.shown}`,
  klimt: () => `${M.KLIMT.cm} × ${M.KLIMT.cm} cm, folha de ouro`,
  goldfish: () => `${M.GOLDFISH.fish} peixes dourados
vermelho contra verde`,
  goya: () => `publicado em ${M.GOYA.published}
${M.GOYA.published - M.GOYA.died} anos após a morte de Goya`,
  slaveship: () => `o Zong, ${M.ZONG.year}: cerca de ${M.ZONG.dead} mortos
Royal Academy, ${M.ZONG.ra}`,
  olympia: () => `Salão de ${M.OLYMPIA.salon}
a partir de Ticiano, ${M.OLYMPIA.titian}`,
  burghers: u => { const hi = M.smooth(0.35, 0.5, u) * (1 - M.smooth(0.8, 0.95, u)); return `${M.BURGHERS.men} burghers, ${M.BURGHERS.siege}\n${hi > 0.5 ? `sobre o pedestal de ${M.BURGHERS.unveiled}` : "ao nível da rua"}`; },
  savoye: u => `ponto ${Math.min(4, Math.floor(u / 0.18)) + 1} de 5: ${M.FIVE[Math.min(4, Math.floor(u / 0.18))]}`,
  migration: u => `cor ${Math.min(M.MIGRATION.colors, 1 + Math.floor(u * M.MIGRATION.colors))} de ${M.MIGRATION.colors} (esquemático)
${M.MIGRATION.panels} painéis`,
  alameda: () => `cerca de ${M.ALAMEDA.h} × ${M.ALAMEDA.w} m, afresco`,
  fountain: () => `enviado em ${M.FOUNTAIN.first}
esta versão em ${M.FOUNTAIN.second}`,
  lipstick: () => `cerca de ${M.LIPSTICK.ft} ft · ${M.LIPSTICK.installed}
refeito em aço em ${M.LIPSTICK.remade}`,
  daguerre: () => "exposição: vários minutos\numa só placa, sem negativo",
  nadar: () => `fotografias aéreas de ${M.NADAR.aerial}
litografia de ${work(114).date}`,
  muybridge: u => `quadro ${Math.min(M.MUYBRIDGE.cameras, Math.floor(u * M.MUYBRIDGE.cameras) + 1)} de ${M.MUYBRIDGE.cameras}`,
  carson: u => `andar ${Math.max(1, Math.round(M.stage(u, 0.05, 0.55) * M.CARSON.floors))} de ${M.CARSON.floors}`,
  seagram: () => `${M.SEAGRAM.floors} andares, cerca de ${M.SEAGRAM.m} m
recuado cerca de ${M.SEAGRAM.back} m`,
  marilyn: () => `${2 * M.MARILYN.per} imagens: ${M.MARILYN.per} + ${M.MARILYN.per}`,
  narcissus: () => `${M.NARCISSUS.balls.toLocaleString('en-US')} bolas de espelho
${M.NARCISSUS.lire.toLocaleString('en-US')} liras cada`,
  jetty: u => `cerca de ${M.JETTY.ft.toLocaleString('en-US')} ft × ${M.JETTY.wide} ft
lago em ${M.lakeLevel(u) > 0.6 ? "alto: submerso" : M.lakeLevel(u) < 0.25 ? "baixo: à mostra" : 'changing'}`,
};

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const k = page.scene, u = M.U(s, k);
    if (READ[k]) return READ[k](u);
    const w = work(N[k]); return `${w.date}\n${w.medium}`;
  },
});
