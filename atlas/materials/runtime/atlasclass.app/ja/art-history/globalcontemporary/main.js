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
各作品を作者の生誕地に`;
      case 'horn': return `パネル${M.HORN.panels}枚、${M.HORN.in[0]} × ${M.HORN.in[1]} in
アクリルとオイルスティック`;
      case 'andro': return `${M.ANDRO.in.join(' × ')} in
麻布、樹脂、木`;
      case 'louvre': return `${M.LOUVRE.in[0]} × ${M.LOUVRE.in[1]} in
キルト${M.LOUVRE.quilts}枚中の1枚目`;
      case 'paik': return `約${M.PAIK.tvs}台
ネオン約${M.PAIK.neonFt} ft`;
      case 'stadia': return `${M.STADIA.in[0]} × ${M.STADIA.in[1]} in
インクとアクリル`;
      case 'wall': return `名前は${M.namesYear(u)}に達する
${M.VVM.from} → ${M.VVM.to}、頂点から頂点へ`;
      case 'trees': return "紙にインク\n濡れたところに濡れたインク";
      case 'book': return `作り出された文字は約${n0(M.BOOK.chars)}
どれも読めない`;
      case 'sherman': return `${M.SHERMAN.cm[0]} × ${M.SHERMAN.cm[1]} cm
ヒストリー・ポートレート、${M.SHERMAN.series.join('–')}`;
      case 'earth': return `パネル${M.EARTH.panels}枚
${M.EARTH.sold}に売却：A$${M.EARTH.price}`;
      case 'bilbao': return `${M.BILBAO.opened}に開館
チタン板約${M.BILBAO.sheets.toLocaleString('en-US')}枚`;
      case 'pure': return `楽士${M.PURE.musicians}人
ガラスに写真`;
      case 'darky': return `約${M.DARKY.ft[0]} × ${M.DARKY.ft[1]} ft
切り紙と投影`;
      case 'shib': return `長さ${M.SHIB.m} m
${M.fillU(u) > 0.5 ? "埋められたが、傷跡は残る" : 'open'}`;
      case 'maxxi': return `約${n0(M.MAXXI.m2)} m²
スターリング賞${M.MAXXI.prize}`;
      case 'seeds': return `種${M.SEEDS.n / 1e6}百万粒
${n0(M.SEEDS.artisans)}人以上の制作者`;
      case 'panther': return `${M.PANTHER.in.join(' × ')} in
エディション${M.PANTHER.edition}`;
      case 'trade': return "コロンブス到達の五百周年\n油彩とコラージュ";
      case 'neshat': return "写真にインク\n右から左へ書かれている";
      case 'barber': return "ハートフォードの理髪店\n画面：泣く男たち";
      case 'pisupo': return "コンビーフの缶\n実物大";
      case 'wolf': return `${M.WOLF.cm[0]} × ${M.WOLF.cm[1]} cm
インクとグラファイト`;
      case 'swing': return `フラゴナールに倣う、${M.SWING.fragonard}
ダッチ・ワックス・プリントの綿布`;
      case 'cloth': return `${M.ANATSUI.size}
アルミニウムと銅線`;
      case 'mantra': return "マイラーにコラージュ\n雑誌の切り抜き、絵の具";
      case 'gates': return `門${n0(M.GATES.n)}基、${M.GATES.miles}マイル
${M.GATES.days}日間、2005`;
      case 'crossing': return u > 0.5 && u < 0.97 ? "二面目：火" : "一面目：水";
    }
    return '';
  },
});
