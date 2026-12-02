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
${M.UNIT.works}作品中${M.ORDER.filter(n => work(n).y[0] <= M.tlYear(u)).length}作品目`,
  monticello: u => u < 0.25 ? `begun ${M.MONTICELLO.begun}` : u < 0.5 ? "ポーチ" : `ドーム（改築 ${M.MONTICELLO.remodel}–${M.MONTICELLO.done}）`,
  washington: () => `${M.HOUDON.rods}本の棒のファスケス
大理石、${work(104).date}`,
  odalisque: () => `${M.ODALISQUE.salon}年のサロン
「椎骨が2つか3つ多すぎる」`,
  liberty: () => `7月${M.JULY.year}日：${M.JULY.days}日間の戦闘`,
  westminster: () => `火災 ${M.WESTMINSTER.fire} · 設計案が勝利 ${M.WESTMINSTER.won}
完成 ${M.WESTMINSTER.built.join('–')}`,
  stonebreakers: () => `等身大；${M.STONE.lost}に破壊`,
  lazare: () => `駅を描いた約${M.LAZARE.canvases}点の画布、${M.LAZARE.show}`,
  starry: () => `${M.STARRY.stars}個の星と三日月
サン＝レミ、1889年6月`,
  coiffure: u => u < 0.35 ? "ドライポイント：線" : "アクアチント：調子",
  gauguin: () => `約${M.GAUGUIN.h} × ${M.GAUGUIN.w} cm
右から左へ読む`,
  victoire: () => `${M.CEZANNE.times}回以上描かれた`,
  demoiselles: () => `${M.DEMOISELLES.h} × ${M.DEMOISELLES.w} cm
初公開 ${M.DEMOISELLES.shown}`,
  klimt: () => `${M.KLIMT.cm} × ${M.KLIMT.cm} cm、金箔`,
  goldfish: () => `金魚${M.GOLDFISH.fish}匹
緑に映える赤`,
  goya: () => `${M.GOYA.published}年刊行
ゴヤの死から${M.GOYA.published - M.GOYA.died}年後`,
  slaveship: () => `ゾング号、${M.ZONG.year}：約${M.ZONG.dead}人が殺された
王立美術院、${M.ZONG.ra}`,
  olympia: () => `${M.OLYMPIA.salon}年のサロン
ティツィアーノに倣う、${M.OLYMPIA.titian}`,
  burghers: u => { const hi = M.smooth(0.35, 0.5, u) * (1 - M.smooth(0.8, 0.95, u)); return `${M.BURGHERS.men} burghers, ${M.BURGHERS.siege}\n${hi > 0.5 ? `${M.BURGHERS.unveiled}の台座の上` : "路面の高さ"}`; },
  savoye: u => `5つの要点のうち${Math.min(4, Math.floor(u / 0.18)) + 1}つ目：${M.FIVE[Math.min(4, Math.floor(u / 0.18))]}`,
  migration: u => `${M.MIGRATION.colors}色中${Math.min(M.MIGRATION.colors, 1 + Math.floor(u * M.MIGRATION.colors))}色目（模式図）
パネル${M.MIGRATION.panels}枚`,
  alameda: () => `約${M.ALAMEDA.h} × ${M.ALAMEDA.w} m、フレスコ`,
  fountain: () => `${M.FOUNTAIN.first}年に提出
このバージョンは${M.FOUNTAIN.second}`,
  lipstick: () => `約${M.LIPSTICK.ft}フィート · ${M.LIPSTICK.installed}
${M.LIPSTICK.remade}に鋼でつくり直された`,
  daguerre: () => "露光：数分\n板1枚、ネガなし",
  nadar: () => `航空写真 ${M.NADAR.aerial}
リトグラフ ${work(114).date}`,
  muybridge: u => `${M.MUYBRIDGE.cameras}コマ中${Math.min(M.MUYBRIDGE.cameras, Math.floor(u * M.MUYBRIDGE.cameras) + 1)}コマ目`,
  carson: u => `${M.CARSON.floors}層中${Math.max(1, Math.round(M.stage(u, 0.05, 0.55) * M.CARSON.floors))}層目`,
  seagram: () => `${M.SEAGRAM.floors}階建て、約${M.SEAGRAM.m} m
セットバック約${M.SEAGRAM.back} m`,
  marilyn: () => `${2 * M.MARILYN.per}つの像：${M.MARILYN.per} + ${M.MARILYN.per}`,
  narcissus: () => `鏡玉${M.NARCISSUS.balls.toLocaleString('en-US')}個
1個あたり${M.NARCISSUS.lire.toLocaleString('en-US')}リラ`,
  jetty: u => `約${M.JETTY.ft.toLocaleString('en-US')}フィート × ${M.JETTY.wide}フィート
湖 ${M.lakeLevel(u) > 0.6 ? "水位が高いとき：水没" : M.lakeLevel(u) < 0.25 ? "水位が低いとき：姿を現す" : 'changing'}`,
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
