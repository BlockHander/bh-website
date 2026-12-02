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
${M.ORDER.filter(n => work(n).y[0] <= M.tlYear(u)).length} / ${M.UNIT.works} 件作品`,
  monticello: u => u < 0.25 ? `begun ${M.MONTICELLO.begun}` : u < 0.5 ? "门廊" : `穹顶(改建 ${M.MONTICELLO.remodel}–${M.MONTICELLO.done})`,
  washington: () => `由 ${M.HOUDON.rods} 根杆组成的束棒
大理石,${work(104).date}`,
  odalisque: () => `${M.ODALISQUE.salon} 年沙龙
“多了两三节椎骨”`,
  liberty: () => `${M.JULY.year} 年 7 月:战斗 ${M.JULY.days} 天`,
  westminster: () => `${M.WESTMINSTER.fire} 年火灾 · ${M.WESTMINSTER.won} 年设计中标
${M.WESTMINSTER.built.join('–')} 年建成`,
  stonebreakers: () => `真人大小;${M.STONE.lost} 年被毁`,
  lazare: () => `约 ${M.LAZARE.canvases} 幅火车站画布,${M.LAZARE.show} 年`,
  starry: () => `${M.STARRY.stars} 颗星星和一弯新月
圣雷米,1889 年 6 月`,
  coiffure: u => u < 0.35 ? "干点刻:线条" : "飞尘腐蚀版:色调",
  gauguin: () => `约 ${M.GAUGUIN.h} × ${M.GAUGUIN.w} cm
从右向左阅读`,
  victoire: () => `画过 ${M.CEZANNE.times} 次以上`,
  demoiselles: () => `${M.DEMOISELLES.h} × ${M.DEMOISELLES.w} cm
${M.DEMOISELLES.shown} 年首次展出`,
  klimt: () => `${M.KLIMT.cm} × ${M.KLIMT.cm} cm,金箔`,
  goldfish: () => `${M.GOLDFISH.fish} 条金鱼
红配绿`,
  goya: () => `${M.GOYA.published} 年出版
戈雅去世后 ${M.GOYA.published - M.GOYA.died} 年`,
  slaveship: () => `“宗号”,${M.ZONG.year}:约 ${M.ZONG.dead} 人遇难
皇家艺术学院,${M.ZONG.ra}`,
  olympia: () => `${M.OLYMPIA.salon} 年沙龙
仿提香,${M.OLYMPIA.titian}`,
  burghers: u => { const hi = M.smooth(0.35, 0.5, u) * (1 - M.smooth(0.8, 0.95, u)); return `${M.BURGHERS.men} burghers, ${M.BURGHERS.siege}\n${hi > 0.5 ? `在 ${M.BURGHERS.unveiled} 的基座上` : "在街面高度"}`; },
  savoye: u => `第 ${Math.min(4, Math.floor(u / 0.18)) + 1} 点,共 5 点:${M.FIVE[Math.min(4, Math.floor(u / 0.18))]}`,
  migration: u => `第 ${Math.min(M.MIGRATION.colors, 1 + Math.floor(u * M.MIGRATION.colors))} 种颜色,共 ${M.MIGRATION.colors} 种(示意)
${M.MIGRATION.panels} 块画板`,
  alameda: () => `约 ${M.ALAMEDA.h} × ${M.ALAMEDA.w} m,壁画`,
  fountain: () => `${M.FOUNTAIN.first} 年提交
这一版 ${M.FOUNTAIN.second} 年`,
  lipstick: () => `约 ${M.LIPSTICK.ft} ft · ${M.LIPSTICK.installed}
${M.LIPSTICK.remade} 年用钢重制`,
  daguerre: () => "曝光:几分钟\n一块底板,没有底片",
  nadar: () => `航拍照片 ${M.NADAR.aerial}
石版画 ${work(114).date}`,
  muybridge: u => `第 ${Math.min(M.MUYBRIDGE.cameras, Math.floor(u * M.MUYBRIDGE.cameras) + 1)} 帧,共 ${M.MUYBRIDGE.cameras} 帧`,
  carson: u => `第 ${Math.max(1, Math.round(M.stage(u, 0.05, 0.55) * M.CARSON.floors))} 幕,共 ${M.CARSON.floors} 幕`,
  seagram: () => `${M.SEAGRAM.floors} 层,约 ${M.SEAGRAM.m} m
后退约 ${M.SEAGRAM.back} m`,
  marilyn: () => `${2 * M.MARILYN.per} 幅图像:${M.MARILYN.per} + ${M.MARILYN.per}`,
  narcissus: () => `${M.NARCISSUS.balls.toLocaleString('en-US')} 个镜面球
每个 ${M.NARCISSUS.lire.toLocaleString('en-US')} 里拉`,
  jetty: u => `约 ${M.JETTY.ft.toLocaleString('en-US')} ft × ${M.JETTY.wide} ft
湖 ${M.lakeLevel(u) > 0.6 ? "高水位:被淹没" : M.lakeLevel(u) < 0.25 ? "低水位:可见" : 'changing'}`,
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
