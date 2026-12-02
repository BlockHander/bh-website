// Exploration and the thirteen colonies, page by page: text on the left; for the figure the camera, the one lit thing
// and which scene's readout shows. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const fmt = n => n.toLocaleString('en-US');
const S = n => M.SETTLE.find(s => s[0] === n);
const COLCAM = { target: at('cols', -77, 38.2), az: 0, el: 60, dist: 76 };

export const PAGES = [
  {
    kicker: "Chương 4", title: "Thám hiểm và mười ba thuộc địa", sub: "đi thuyền về phía tây, và định cư dọc bờ biển",
    body: `
      <p class="lede">Năm ${M.FIRST}, những người Anh đến định cư đã xây một pháo đài ở Jamestown, bang Virginia. Đến năm ${M.LAST}, nước Anh có ${M.COLONIES.length} thuộc địa dọc bờ biển Đại Tây Dương.</p>
      <p>Một <b>thuộc địa</b> là một khu định cư do một nước ở xa cai trị. Những thuộc địa này do nước Anh (sau này gọi là Vương quốc Anh) cai trị.</p>
      <p>Hình lần lượt lập nên từng thuộc địa, theo thứ tự. Các thuộc địa được vẽ với đường ranh giới các bang ngày nay, những đường này có sau.</p>`,
    cam: COLCAM, lit: 'colonies', look: { reg: 0 }, scene: 'cols',
    fig: "Mười ba thuộc địa, được lập nên lần lượt từng thuộc địa",
  },
  {
    kicker: "4.1 · Lớp 5", title: "Vì sao người châu Âu thám hiểm", sub: "một con đường nhanh hơn đến châu Á",
    body: `
      <p class="lede">Vào những năm 1400, người châu Âu muốn có gia vị, lụa và vàng từ châu Á. Chuyến đi bằng đường bộ dài, chậm và tốn kém.</p>
      <p>Các thủy thủ hy vọng đến được châu Á bằng đường biển. Những con tàu và dụng cụ mới, như la bàn, giúp họ đi xa bờ hơn.</p>
      <p><b>Christopher Columbus</b> tin rằng ông có thể đến châu Á bằng cách đi thuyền về phía tây. Tây Ban Nha trả tiền cho chuyến đi của ông. Ba con tàu của ông, ${M.SAIL.ships.join(', ').replace(/, ([^,]*)$/, ' and $1')}, rời Tây Ban Nha vào ${M.SAIL.left}. Họ dừng ở quần đảo Canary, rồi vượt Đại Tây Dương.</p>
      <p>Vào ${M.SAIL.landfall}, họ đến một hòn đảo ở Bahamas. Columbus nghĩ mình đã gần châu Á. Ông đã đến châu Mỹ, vùng đất người châu Âu chưa biết đến, nhưng nơi hàng triệu người đã sinh sống từ trước.</p>`,
    cam: { target: at('voyage', -42, 30), az: 0, el: 60, dist: 84 }, lit: 'voyage', look: { reg: 0 }, scene: 'voyage',
    fig: "Chuyến đi đầu tiên của Columbus, 1492",
  },
  {
    kicker: "4.2 · Lớp 5", title: "Tây Ban Nha, Pháp và Anh", sub: "ba đế quốc ở Bắc Mỹ",
    body: `
      <p class="lede">Sau Columbus, các nước châu Âu đua nhau chiếm đất ở châu Mỹ.</p>
      ${rows(['country', "thị trấn bền vững đầu tiên", "điều họ muốn"], [
        ['Spain', `${S("St. Augustine")[0]}, ${S("St. Augustine")[2]}`, "vàng và bạc, và truyền bá tôn giáo của mình"],
        ['England', `${S("Jamestown")[0]}, ${S("Jamestown")[2]}`, "đất để trồng trọt, và của cải để bán"],
        ['France', `${S("Quebec")[0]}, ${S("Quebec")[2]}`, "lông thú, trao đổi với các quốc gia bản địa"],
      ])}
      <p>St. Augustine, ở Florida, là thành phố lâu đời nhất do người châu Âu lập nên trên vùng đất nay là Hoa Kỳ. Người Hà Lan cũng lập một thuộc địa, New Netherland, mà nước Anh chiếm năm 1664 và đổi tên thành New York.</p>`,
    cam: { target: at('emp', -88, 37), az: 0, el: 58, dist: 80 }, lit: 'england', look: { reg: 0 }, scene: 'emp',
    fig: "Tây Ban Nha, Anh và Pháp đến định cư",
  },
  {
    kicker: "4.3 · Lớp 5", title: "Jamestown và Plymouth", sub: "những thuộc địa đầu tiên của người Anh",
    body: `
      <p class="lede">Vào tháng 5 năm ${M.JAMESTOWN.year}, khoảng ${M.JAMESTOWN.colonists} người Anh đến định cư đã xây một pháo đài bên sông James ở Virginia. Họ đặt tên là <b>Jamestown</b>.</p>
      <p>Những năm đầu rất khó khăn. Nhiều người chết vì đói và bệnh tật. Người Powhatan, sống ở đó, đã trao đổi lương thực với họ, và đôi khi giao chiến với họ.</p>
      <p>Sau đó những người định cư bắt đầu trồng <b>thuốc lá</b> để bán ở nước Anh, và thuộc địa lớn mạnh. Năm ${M.JAMESTOWN.assembly}, những người định cư ở Virginia bầu ra hội đồng của riêng họ để làm luật. Cũng trong năm đó, những người châu Phi bị bắt làm nô lệ đầu tiên được đưa đến Virginia.</p>
      <p>Năm ${M.PLYMOUTH.year}, những người <b>Pilgrim</b> đi trên con tàu <b>Mayflower</b>, với ${M.PLYMOUTH.passengers} hành khách, và lập nên Plymouth ở Massachusetts. Trước khi lên bờ, những người đàn ông đã ký <b>Mayflower Compact</b>, đồng ý cùng nhau làm ra những điều luật công bằng. Người Wampanoag đã giúp họ học cách canh tác đất đai.</p>`,
    cam: { target: [ST.fort, 0.4, 0.6], az: 0, el: 40, dist: 44 }, lit: 'fort', look: { reg: 0 }, scene: 'fort',
    fig: "Jamestown: pháo đài, con tàu và cây thuốc lá",
  },
  {
    kicker: "4.4 · Lớp 5", title: "Ba vùng thuộc địa", sub: "vùng đất đã tạo nên mỗi vùng như thế nào",
    body: `
      <p class="lede">Các thuộc địa lớn lên thành ba vùng. Đất đai và khí hậu của mỗi vùng định hình cách người dân sinh sống.</p>
      ${rows(['region', "đất đai và khí hậu", "cách người dân kiếm sống"], M.REGIONS.map(r => [r.name, r.land, r.work]))}
      <p>Ở New England, các thị trấn tổ chức <b>họp thị trấn</b>, nơi những người đàn ông bỏ phiếu về các việc địa phương. Philadelphia, ở các thuộc địa miền Trung, trở thành thành phố lớn nhất.</p>`,
    cam: COLCAM, lit: 'regions', look: { reg: 1 }, scene: 'cols',
    fig: "New England, các thuộc địa miền Trung và miền Nam",
  },
  {
    kicker: "4.5 · Lớp 5", title: "Chế độ nô lệ trong các thuộc địa", sub: "những người bị giam cầm trong cảnh nô lệ",
    body: `
      <p class="lede"><b>Chế độ nô lệ</b> nghĩa là có người bị người khác sở hữu và bị ép làm việc không được trả công.</p>
      <p>Người châu Phi bị bắt, bị xích trong các con tàu và bị chở qua Đại Tây Dương. Nhiều người chết trên đường. Những người sống sót bị bán cho những người định cư. Con cái của họ cũng bị làm nô lệ.</p>
      <p>Chế độ nô lệ hợp pháp ở cả mười ba thuộc địa. Phần lớn những người bị làm nô lệ làm việc trên các đồn điền ở miền Nam.</p>
      ${rows(['year', "người dân trong các thuộc địa", "Người da đen"], M.POP.map(([y, t, b]) => [y, fmt(t), fmt(b)]))}
      <p>Đến năm ${M.POP[2][0]}, khoảng 1 trong ${Math.round(1 / M.SHARE_1750)} người ở các thuộc địa là người da đen, và hầu hết họ bị làm nô lệ. Những người bị làm nô lệ đã chống lại bằng nhiều cách: họ làm việc chậm, bỏ trốn, giữ gìn âm nhạc và niềm tin của riêng mình, và đôi khi nổi dậy.</p>`,
    cam: { target: [ST.pop, 2.2, 0], az: 0, el: 14, dist: 40 }, lit: 'black', look: { reg: 0 }, scene: 'pop',
    fig: "Người dân trong các thuộc địa, 1650–1750",
  },
];

const c = s => s.c;
export const PLATES = {
  coast: { text: "Bờ biển Đại Tây Dương của Bắc Mỹ, được vẽ với đường ranh giới các bang ngày nay.", facts: () => [['colonies', String(M.COLONIES.length)]] },
  colonies: { text: "Mười ba thuộc địa của Anh, mỗi thuộc địa được thắp sáng khi nó được lập nên.", facts: s => { const y = M.coverYear(c(s)), last = M.COLONIES.filter(k => k[2] <= y).pop(); return [['year', String(Math.round(y))], ['founded', `${M.foundedBy(y)} of ${M.COLONIES.length}`], ...(last ? [['latest', `${last[1]}, ${last[2]}`]] : [])]; } },
  regions: { text: "Ba vùng của các thuộc địa.", facts: s => { const r = M.REGIONS[M.regionAt(c(s))]; return [['region', r.name], ['land', r.land], ['work', r.work]]; } },
  ocean: { text: "Đại Tây Dương, nằm giữa châu Âu, châu Phi và châu Mỹ.", facts: () => [["Columbus đã vượt qua", '1492']] },
  voyage: { text: "Hành trình của Columbus năm 1492: Tây Ban Nha, quần đảo Canary, rồi về phía tây qua Đại Tây Dương.", facts: s => [["rời Tây Ban Nha", M.SAIL.left], ['landed', M.SAIL.landfall], ['now', M.leg(M.sail(c(s)))]] },
  empmap: { text: "Bắc Mỹ, khi ba đế quốc châu Âu bắt đầu chiếm giữ nó.", facts: () => M.SETTLE.map(r => [r[1], `${r[0]}, ${r[2]}`]) },
  spain: { text: "Tân Tây Ban Nha: Mexico, và Florida ở phía bắc.", facts: () => [["thị trấn đầu tiên", "St. Augustine, 1565"]] },
  france: { text: "Tân Pháp: dọc sông St. Lawrence.", facts: () => [["thị trấn đầu tiên", "Quebec, 1608"]] },
  england: { text: "Virginia của người Anh, và sau đó là các thuộc địa khác dọc bờ biển.", facts: () => [["thị trấn đầu tiên", "Jamestown, 1607"]] },
  fort: { text: "Pháo đài James: một hình tam giác bằng những cột gỗ cao bên sông James.", facts: () => [['built', String(M.JAMESTOWN.year)], ['colonists', `about ${M.JAMESTOWN.colonists}`]] },
  jship: { text: "Những người định cư đến bằng ba con tàu nhỏ.", facts: () => [['arrived', "tháng 5 năm 1607"]] },
  tobacco: { text: "Thuốc lá, bán ở nước Anh, làm Virginia giàu lên và làm tăng nhu cầu về người lao động.", facts: s => [['grown', `${Math.round(100 * M.tobacco(c(s)))}%`]] },
  powhatan: { text: "Người Powhatan đã sống ở đây từ rất lâu trước khi người Anh đến.", facts: () => [['homes', "những ngôi nhà phủ vỏ cây"]] },
  chart: { text: "Có bao nhiêu người sống trong các thuộc địa.", facts: () => M.POP.map(([y, t]) => [String(y), fmt(t)]) },
  total: { text: "Tất cả những người sống trong mười ba thuộc địa (không tính các quốc gia bản địa).", facts: () => M.POP.map(([y, t]) => [String(y), fmt(t)]) },
  black: { text: "Người da đen trong các thuộc địa. Hầu hết bị làm nô lệ.", facts: () => M.POP.map(([y, , b]) => [String(y), fmt(b)]) },
};
