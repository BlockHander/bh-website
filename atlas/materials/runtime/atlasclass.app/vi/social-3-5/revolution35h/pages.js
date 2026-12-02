// The American Revolution, page by page: text on the left; for the figure the camera, the one lit thing and which
// scene's readout shows. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ev = y => M.EVENTS.find(e => e[0] === y);

export const PAGES = [
  {
    kicker: "Chương 5", title: "Cách mạng Mỹ", sub: "từ thuế trà đến một quốc gia mới",
    body: `
      <p class="lede">Năm ${M.FROM}, mười ba thuộc địa tự hào là người Anh. Đến năm ${M.TO}, họ là một quốc gia độc lập mới: Hợp chúng quốc Hoa Kỳ.</p>
      <p><b>Cách mạng</b> là một thay đổi lớn, thường là cuộc đấu tranh để thay thế một chính quyền. Dòng thời gian cho thấy các bước, nối tiếp nhau.</p>
      ${rows(['year', 'event'], M.EVENTS.map(([y, e]) => [y, e]))}`,
    cam: { target: [ST.line, 0.9, -0.4], az: 0, el: 30, dist: 56 }, lit: 'events', look: {}, scene: 'line',
    fig: "Con đường đến độc lập, 1754–1783",
  },
  {
    kicker: "5.1 · Lớp 5", title: "Chiến tranh Pháp và người da đỏ", sub: "Anh thắng, và cần tiền",
    body: `
      <p class="lede">Từ ${M.WAR.from} đến ${M.WAR.to}, Anh và Pháp giao chiến để giành Bắc Mỹ. Nhiều quốc gia bản địa cũng tham chiến, hầu hết đứng về phía Pháp.</p>
      <p>Anh thắng. Pháp nhường Canada và vùng đất phía đông sông Mississippi cho Anh, và vùng đất phía tây sông cho Tây Ban Nha.</p>
      <p>Cuộc chiến khiến Anh tốn rất nhiều tiền. Để giữ hòa bình với các quốc gia bản địa, nhà vua còn vạch ra <b>Lằn ranh Tuyên cáo năm 1763</b> dọc theo dãy Appalachian và bảo những người thực dân không được định cư ở phía tây lằn ranh đó. Nhiều người thực dân tức giận.</p>`,
    cam: { target: at('war', -86, 39), az: 0, el: 58, dist: 76 }, lit: 'britain', look: {}, scene: 'war',
    fig: "Bắc Mỹ trước và sau cuộc chiến",
  },
  {
    kicker: "5.2 · Lớp 5", title: "Thuế và phản đối", sub: "“không đánh thuế nếu không có đại diện”",
    body: `
      <p class="lede">Để trả cho cuộc chiến, Nghị viện, những người làm luật của Anh, đánh thuế các thuộc địa.</p>
      ${rows(['year', 'law', "những gì bị đánh thuế"], M.TAXES)}
      <p>Những người thực dân không có đại diện trong Nghị viện. Họ nói chỉ các hội đồng do chính họ bầu mới có quyền đánh thuế họ: “không đánh thuế nếu không có đại diện”. Nhiều người <b>tẩy chay</b>, tức là từ chối mua hàng của Anh.</p>
      <p>Vào ${M.MASSACRE.date}, lính Anh bắn vào đám đông ở Boston và giết chết ${M.MASSACRE.killed} người: đó là <b>Vụ Thảm sát Boston</b>. Vào ${M.PARTY.date}, những người thực dân lên ba con tàu và đổ ${M.PARTY.chests} rương trà xuống Cảng Boston: đó là <b>Vụ Tiệc Trà Boston</b>. Để đáp lại, Anh đóng cửa cảng.</p>`,
    cam: { target: [ST.party, 0.6, 0.6], az: 0, el: 36, dist: 40 }, lit: 'tea', look: {}, scene: 'party',
    fig: "Vụ Tiệc Trà Boston, 1773",
  },
  {
    kicker: "5.3 · Lớp 5", title: "Chiến tranh bắt đầu", sub: "Lexington và Concord",
    body: `
      <p class="lede">Vào ${M.BATTLE.date}, lính Anh hành quân từ Boston đến Concord để thu giữ súng và thuốc súng của những người thực dân.</p>
      <p>Những người kị mã, trong đó có Paul Revere, đã báo động cho vùng nông thôn từ đêm hôm trước. <b>Dân quân</b> thuộc địa, gọi là minutemen, gặp lính Anh ở Lexington rồi ở Concord. Súng nổ, và quân Anh hành quân về Boston dưới làn đạn suốt dọc đường.</p>
      <p>Cách mạng Mỹ đã bắt đầu. Đại hội Lục địa lần thứ hai, gồm các lãnh đạo từ các thuộc địa, chọn <b>George Washington</b> chỉ huy Lục quân Lục địa mới.</p>`,
    cam: { target: [ST.march, 0.4, 0.2], az: 0, el: 36, dist: 42 }, lit: 'redcoats', look: {}, scene: 'march',
    fig: "Cuộc hành quân đến Concord và quay về",
  },
  {
    kicker: "5.4 · Lớp 5", title: "Tuyên ngôn Độc lập", sub: `${M.DECL.date}`,
    body: `
      <p class="lede">Vào ${M.DECL.date}, Đại hội Lục địa ở ${M.DECL.place} thông qua <b>Tuyên ngôn Độc lập</b>. Văn kiện nói rằng các thuộc địa giờ là những bang tự do và độc lập.</p>
      <p>${M.DECL.author} viết phần lớn văn kiện. Những lời nổi tiếng nhất của nó là:</p>
      <blockquote>“${M.QUOTE}”</blockquote>
      <p>Văn kiện liệt kê những điều sai trái của nhà vua đối với các thuộc địa. ${M.DECL.signers} người đàn ông đã kí vào đó.</p>
      <p>Vào thời đó, cụm “all men” (mọi người) không thật sự bao gồm tất cả mọi người. Người bị bắt làm nô lệ, phụ nữ và người Mỹ bản địa không được hưởng những quyền này. Từ đó đến nay, người ta vẫn nỗ lực để lời hứa ấy đúng với tất cả mọi người.</p>`,
    cam: { target: [ST.decl, 0, 0], az: 0, el: 62, dist: 36 }, lit: 'signers', look: {}, scene: 'decl',
    fig: "Bản Tuyên ngôn, và các chữ kí",
  },
  {
    kicker: "5.5 · Lớp 5", title: "Giành độc lập", sub: "Saratoga, Valley Forge và Yorktown",
    body: `
      <p class="lede">Cuộc chiến kéo dài tám năm. Lục quân Lục địa nhỏ hơn và nghèo hơn quân Anh, nhưng không bỏ cuộc.</p>
      <ul class="rules">
        <li><b>Saratoga, ${M.WIN.saratoga}</b>: một chiến thắng của người Mỹ. Nó thuyết phục Pháp tham chiến về phía Mỹ vào năm ${M.WIN.france}.</li>
        <li><b>Valley Forge</b>: quân của Washington trải qua mùa đông lạnh giá 1777–78 ở đó, đói khát, và được huấn luyện để chiến đấu tốt hơn.</li>
        <li><b>Yorktown</b>: quân Mỹ và quân Pháp bao vây một đạo quân Anh, và một hạm đội Pháp ngăn tàu Anh đến gần. Quân Anh đầu hàng vào ${M.WIN.yorktown}.</li>
      </ul>
      <p>Trong <b>Hiệp ước Paris</b>, kí vào ${M.WIN.treaty}, Anh công nhận Hoa Kỳ. Đất của Hoa Kỳ trải về phía tây đến sông Mississippi.</p>`,
    cam: { target: at('win', -84, 38), az: 0, el: 58, dist: 70 }, lit: 'us1783', look: {}, scene: 'win',
    fig: "Hoa Kỳ năm 1783",
  },
];

const c = s => s.c;
export const PLATES = {
  timeline: { text: "Dòng thời gian xếp các sự kiện theo thứ tự chúng xảy ra.", facts: () => [['from', String(M.FROM)], ['to', String(M.TO)]] },
  events: { text: "Mỗi cột mốc là một sự kiện trên con đường đến độc lập.", facts: s => { const e = M.eventAt(M.lineYear(c(s))); return e ? [['year', String(e[0])], ['event', e[1]]] : [['year', "trước năm 1754"]]; } },
  namap: { text: "Bắc Mỹ, khi cuộc chiến thay đổi ai là người nắm giữ nó.", facts: () => [['war', `${M.WAR.from}–${M.WAR.to}`]] },
  britain: { text: "Đất của Anh: các thuộc địa, rồi Canada và vùng đất phía đông sông Mississippi.", facts: () => [['won', String(M.WAR.to)]] },
  france: { text: "Đất của Pháp, bị nhường hết vào năm 1763.", facts: () => [['lost', String(M.WAR.to)]] },
  spain: { text: "Tây Ban Nha nhận Louisiana, phía tây sông Mississippi.", facts: () => [['from', String(M.WAR.to)]] },
  proclamation: { text: "Lằn ranh Tuyên cáo năm 1763: không người thực dân nào được ở phía tây dãy Appalachian.", facts: () => [['drawn', '1763']] },
  harbor: { text: "Cảng Boston, nơi các tàu trà neo đậu.", facts: () => [['date', M.PARTY.date]] },
  teaship: { text: "Một trong ba con tàu trà bị lên tàu đêm đó.", facts: () => [['ships', '3']] },
  tea: { text: `Những rương trà bị đánh thuế, bị ném xuống biển: tổng cộng ${M.PARTY.chests}.`, facts: s => [["được hiển thị ở mạn tàu", `${Math.floor(M.dumped(c(s)))} of ${M.CRATES}`], ["tổng cộng", String(M.PARTY.chests)]] },
  patriots: { text: "Những Người con của Tự do (Sons of Liberty), những người thực dân phản đối thuế của Anh.", facts: () => [['protest', "Đạo luật Trà (Tea Act)"]] },
  road: { text: "Con đường từ Boston đi về phía tây đến Lexington và Concord.", facts: () => [['date', M.BATTLE.date]] },
  redcoats: { text: "Lính Anh, gọi là áo đỏ vì bộ quân phục của họ.", facts: s => [['marching', M.U(c(s)) < 0.5 ? "đến Concord" : "về Boston"]] },
  militia: { text: "Dân quân thuộc địa: nông dân và dân thị trấn được huấn luyện để chiến đấu.", facts: () => [['towns', "Lexington, Concord"]] },
  declaration: { text: "Tuyên ngôn Độc lập: các thuộc địa là những bang tự do và độc lập.", facts: () => [['adopted', M.DECL.date], ["phần lớn do ai viết", M.DECL.author]] },
  signers: { text: `Các chữ kí dần hiện ra, tổng cộng ${M.DECL.signers}.`, facts: s => [['signed', `${M.signed(c(s))} of ${M.DECL.signers}`]] },
  quill: { text: "Văn bản được viết bằng bút lông chim và mực.", facts: () => [['place', M.DECL.place]] },
  usmap: { text: "Bắc Mỹ sau cuộc chiến.", facts: () => [['treaty', M.WIN.treaty]] },
  us1783: { text: "Hoa Kỳ năm 1783: từ Đại Tây Dương đến sông Mississippi.", facts: () => [["ranh giới phía tây", "sông Mississippi"], ['states', '13']] },
  yorktown: { text: "Yorktown, nơi trận đánh lớn cuối cùng kết thúc.", facts: () => [['surrender', M.WIN.yorktown]] },
  fleet: { text: "Các tàu chiến Pháp ngăn hải quân Anh giải cứu quân đội của mình.", facts: () => [['ally', `Pháp, từ ${M.WIN.france}`]] },
};
