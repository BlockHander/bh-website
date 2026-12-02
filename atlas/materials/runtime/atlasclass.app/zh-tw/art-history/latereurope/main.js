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
第 ${M.ORDER.filter(n => work(n).y[0] <= M.tlYear(u)).length} 件，共 ${M.UNIT.works} 件作品`,
  monticello: u => u < 0.25 ? `begun ${M.MONTICELLO.begun}` : u < 0.5 ? "門廊" : `圓頂(改建 ${M.MONTICELLO.remodel}–${M.MONTICELLO.done})`,
  washington: () => `${M.HOUDON.rods} 根棒的束棒
大理石,${work(104).date}`,
  odalisque: () => `${M.ODALISQUE.salon} 年沙龍展
「多了兩三節脊椎」`,
  liberty: () => `${M.JULY.year} 年七月:${M.JULY.days} 天的戰鬥`,
  westminster: () => `${M.WESTMINSTER.fire} 年大火 · ${M.WESTMINSTER.won} 年設計獲選
${M.WESTMINSTER.built.join('–')} 年興建`,
  stonebreakers: () => `與真人等大;${M.STONE.lost} 年被毀`,
  lazare: () => `約 ${M.LAZARE.canvases} 幅描繪車站的畫布,${M.LAZARE.show}`,
  starry: () => `${M.STARRY.stars} 顆星與一彎新月
聖雷米,1889 年六月`,
  coiffure: u => u < 0.35 ? "乾刻針法:線條" : "飛塵腐蝕版:色調",
  gauguin: () => `約 ${M.GAUGUIN.h} × ${M.GAUGUIN.w} 公分
由右向左閱讀`,
  victoire: () => `畫過超過 ${M.CEZANNE.times} 次`,
  demoiselles: () => `${M.DEMOISELLES.h} × ${M.DEMOISELLES.w} 公分
${M.DEMOISELLES.shown} 年首次展出`,
  klimt: () => `${M.KLIMT.cm} × ${M.KLIMT.cm} 公分,金箔`,
  goldfish: () => `${M.GOLDFISH.fish} 條金魚
紅對綠`,
  goya: () => `${M.GOYA.published} 年出版
哥雅去世 ${M.GOYA.published - M.GOYA.died} 年後`,
  slaveship: () => `宗號,${M.ZONG.year} 年:約 ${M.ZONG.dead} 人遇害
皇家學院,${M.ZONG.ra} 年`,
  olympia: () => `${M.OLYMPIA.salon} 年沙龍展
仿提香,${M.OLYMPIA.titian} 年`,
  burghers: u => { const hi = M.smooth(0.35, 0.5, u) * (1 - M.smooth(0.8, 0.95, u)); return `${M.BURGHERS.men} burghers, ${M.BURGHERS.siege}\n${hi > 0.5 ? `在 ${M.BURGHERS.unveiled} 年的基座上` : "在街道的高度"}`; },
  savoye: u => `第 ${Math.min(4, Math.floor(u / 0.18)) + 1} 點,共 5 點:${M.FIVE[Math.min(4, Math.floor(u / 0.18))]}`,
  migration: u => `第 ${Math.min(M.MIGRATION.colors, 1 + Math.floor(u * M.MIGRATION.colors))} 種顏色,共 ${M.MIGRATION.colors} 種(示意)
${M.MIGRATION.panels} 塊面板`,
  alameda: () => `約 ${M.ALAMEDA.h} × ${M.ALAMEDA.w} 公尺,壁畫`,
  fountain: () => `${M.FOUNTAIN.first} 年送件
此版本 ${M.FOUNTAIN.second} 年`,
  lipstick: () => `約 ${M.LIPSTICK.ft} 英尺 · ${M.LIPSTICK.installed} 年
${M.LIPSTICK.remade} 年以鋼重製`,
  daguerre: () => "曝光:數分鐘\n一塊底板,沒有底片",
  nadar: () => `${M.NADAR.aerial} 年的空拍照片
${work(114).date} 年的石版畫`,
  muybridge: u => `第 ${Math.min(M.MUYBRIDGE.cameras, Math.floor(u * M.MUYBRIDGE.cameras) + 1)} 格,共 ${M.MUYBRIDGE.cameras} 格`,
  carson: u => `第 ${Math.max(1, Math.round(M.stage(u, 0.05, 0.55) * M.CARSON.floors))} 層,共 ${M.CARSON.floors} 層`,
  seagram: () => `${M.SEAGRAM.floors} 層樓,約 ${M.SEAGRAM.m} 公尺
後退約 ${M.SEAGRAM.back} 公尺`,
  marilyn: () => `${2 * M.MARILYN.per} 張影像:${M.MARILYN.per} + ${M.MARILYN.per}`,
  narcissus: () => `${M.NARCISSUS.balls.toLocaleString('en-US')} 顆鏡面球
每顆 ${M.NARCISSUS.lire.toLocaleString('en-US')} 里拉`,
  jetty: u => `約 ${M.JETTY.ft.toLocaleString('en-US')} 英尺 × ${M.JETTY.wide} 英尺
${M.lakeLevel(u) > 0.6 ? "高水位:被淹沒" : M.lakeLevel(u) < 0.25 ? "低水位:可見" : 'changing'} 年的湖`,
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
