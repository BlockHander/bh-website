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
${M.ORDER.filter(n => work(n).y[0] <= M.tlYear(u)).length} trên ${M.UNIT.works} tác phẩm`,
  monticello: u => u < 0.25 ? `begun ${M.MONTICELLO.begun}` : u < 0.5 ? "hiên cột" : `mái vòm (cải tạo ${M.MONTICELLO.remodel}–${M.MONTICELLO.done})`,
  washington: () => `bó fasces gồm ${M.HOUDON.rods} thanh
đá cẩm thạch, ${work(104).date}`,
  odalisque: () => `Salon ${M.ODALISQUE.salon}
“thừa hai hoặc ba đốt sống”`,
  liberty: () => `Tháng 7 năm ${M.JULY.year}: ${M.JULY.days} ngày giao tranh`,
  westminster: () => `hỏa hoạn ${M.WESTMINSTER.fire} · thiết kế thắng cuộc ${M.WESTMINSTER.won}
xây dựng ${M.WESTMINSTER.built.join('–')}`,
  stonebreakers: () => `kích thước thật; bị phá hủy ${M.STONE.lost}`,
  lazare: () => `khoảng ${M.LAZARE.canvases} bức tranh về nhà ga, ${M.LAZARE.show}`,
  starry: () => `${M.STARRY.stars} ngôi sao và một vầng trăng lưỡi liềm
Saint-Rémy, tháng 6 năm 1889`,
  coiffure: u => u < 0.35 ? "drypoint: nét vẽ" : "aquatint: mảng sắc độ",
  gauguin: () => `khoảng ${M.GAUGUIN.h} × ${M.GAUGUIN.w} cm
đọc từ phải sang trái`,
  victoire: () => `được vẽ hơn ${M.CEZANNE.times} lần`,
  demoiselles: () => `${M.DEMOISELLES.h} × ${M.DEMOISELLES.w} cm
trưng bày lần đầu ${M.DEMOISELLES.shown}`,
  klimt: () => `${M.KLIMT.cm} × ${M.KLIMT.cm} cm, dát vàng lá`,
  goldfish: () => `${M.GOLDFISH.fish} con cá vàng
đỏ trên nền xanh lục`,
  goya: () => `xuất bản ${M.GOYA.published}
${M.GOYA.published - M.GOYA.died} năm sau khi Goya qua đời`,
  slaveship: () => `tàu Zong, ${M.ZONG.year}: khoảng ${M.ZONG.dead} người bị giết
Học viện Hoàng gia, ${M.ZONG.ra}`,
  olympia: () => `Salon ${M.OLYMPIA.salon}
theo Titian, ${M.OLYMPIA.titian}`,
  burghers: u => { const hi = M.smooth(0.35, 0.5, u) * (1 - M.smooth(0.8, 0.95, u)); return `${M.BURGHERS.men} burghers, ${M.BURGHERS.siege}\n${hi > 0.5 ? `trên bệ của ${M.BURGHERS.unveiled}` : "ngang tầm đường phố"}`; },
  savoye: u => `điểm ${Math.min(4, Math.floor(u / 0.18)) + 1} trên 5: ${M.FIVE[Math.min(4, Math.floor(u / 0.18))]}`,
  migration: u => `màu ${Math.min(M.MIGRATION.colors, 1 + Math.floor(u * M.MIGRATION.colors))} trên ${M.MIGRATION.colors} (sơ đồ)
${M.MIGRATION.panels} tấm`,
  alameda: () => `khoảng ${M.ALAMEDA.h} × ${M.ALAMEDA.w} m, bích họa`,
  fountain: () => `nộp ${M.FOUNTAIN.first}
bản này ${M.FOUNTAIN.second}`,
  lipstick: () => `khoảng ${M.LIPSTICK.ft} ft · ${M.LIPSTICK.installed}
làm lại bằng thép ${M.LIPSTICK.remade}`,
  daguerre: () => "phơi sáng: vài phút\nmột tấm, không có phim âm bản",
  nadar: () => `ảnh chụp từ trên không ${M.NADAR.aerial}
tranh in thạch bản ${work(114).date}`,
  muybridge: u => `khung hình ${Math.min(M.MUYBRIDGE.cameras, Math.floor(u * M.MUYBRIDGE.cameras) + 1)} trên ${M.MUYBRIDGE.cameras}`,
  carson: u => `tầng ${Math.max(1, Math.round(M.stage(u, 0.05, 0.55) * M.CARSON.floors))} trên ${M.CARSON.floors}`,
  seagram: () => `${M.SEAGRAM.floors} tầng, cao khoảng ${M.SEAGRAM.m} m
lùi vào khoảng ${M.SEAGRAM.back} m`,
  marilyn: () => `${2 * M.MARILYN.per} hình ảnh: ${M.MARILYN.per} + ${M.MARILYN.per}`,
  narcissus: () => `${M.NARCISSUS.balls.toLocaleString('en-US')} quả cầu gương
mỗi quả ${M.NARCISSUS.lire.toLocaleString('en-US')} lira`,
  jetty: u => `khoảng ${M.JETTY.ft.toLocaleString('en-US')} ft × ${M.JETTY.wide} ft
hồ ${M.lakeLevel(u) > 0.6 ? "mực nước cao: bị nhấn chìm" : M.lakeLevel(u) < 0.25 ? "mực nước thấp: lộ ra" : 'changing'}`,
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
