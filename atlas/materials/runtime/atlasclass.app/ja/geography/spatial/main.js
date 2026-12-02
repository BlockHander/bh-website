// Chapter 1 of AP Human Geography: thinking geographically (Unit 1), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n = x => x.toLocaleString('en-US');
const f1 = x => x.toFixed(1);

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // every run is 30 s; at 13.2 every class is up, the circle is far north, the layers are together, the House is 2020's,
  // the states are split, and the functional region is showing
  state: (clock, reduced) => ({ c: reduced ? 13.2 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': return `世界：陸地1km²あたり${M.WORLD_DENSITY}人（2022年）
${M.coverNote(M.coverClass(c))}`;
      case 'maps': { const lat = M.tissotLat(c), rob = M.scales(M.robinson, 20 * Math.PI / 180, lat * Math.PI / 180).area;
        return `${Math.round(Math.abs(lat))}° ${lat < 0 ? 'S' : 'N'}の円：メルカトル図法では面積が${f1(M.mercArea(lat))}×
ロビンソン図法 ${f1(rob)}× · 正積図法 1.0×`; }
      case 'data': return `GISレイヤー ${M.gisSpread(c) > 0.5 ? 'apart' : 'overlaid'}：土地、ナイル川、人口、都市
エジプト 1km²あたり${Math.round(M.EGYPT.density)}人。人が住む場所 ≈ ${n(M.egyptValley())}`;
      case 'power': { const u = M.houseU(c) > 0.5; return `${u ? 2020 : 2010}年の国勢調査後の下院
テキサス ${u ? M.SEATS.TX : M.seats2010('TX')}議席 · ニューヨーク ${u ? M.SEATS.NY : M.seats2010('NY')}議席`; }
      case 'concepts': return `100人あたり：1 kmから${M.shoppers(1)}人、5 kmから${M.shoppers(5)}人が来る
リング別の移動：${[1, 2, 3, 4, 5].map(M.ringTrips).join(' · ')}`;
      case 'hei': { const l = M.ditch(c); return `水路 −${f1(-l)} m：風車が${f1(-l)} m汲み上げる
オランダの${M.NL.below}%は海面より低い`; }
      case 'scale': return M.splitU(c) > 0.5 ? `州：バイデン ${M.BIDEN.length}とDC、トランプ ${M.TRUMP.length}
選挙人 ${M.VOTE.ev.biden}～${M.VOTE.ev.trump}` : `全国：バイデン ${f1(M.share('biden'))}%、トランプ ${f1(M.share('trump'))}%
${n(M.VOTE.total)}票`;
      case 'regions': return [`公式地域：国勢調査局の南部、${M.SOUTH.length}の州とDC`, `機能地域：日々の人の流れで${M.NODE.name}と結びつく`, "認識地域：人々が思い描く南部"][M.regionNow(c)];
      default: return '';
    }
  },
});
