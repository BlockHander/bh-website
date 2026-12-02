// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const bce = M.bce, k = M.k;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Ai Cập cổ đại và Kush", sub: "các vương quốc bên sông Nile",
    body: `
      <p class="lede">Ai Cập phần lớn là sa mạc. Nhưng xuyên qua nó là ${blue("sông Nile")}, và dọc hai bờ là một dải hẹp ${red("đất nông nghiệp màu mỡ")}. Trên dải đất đó, một trong những nền văn minh tồn tại lâu nhất thế giới đã lớn lên.</p>
      <p>Các vị vua của Ai Cập, những <b>pharaoh</b>, cai trị khoảng 3,000 năm. Họ xây những kim tự tháp và đền thờ vẫn còn đứng đến nay, và các thư lại của họ viết bằng <b>chữ tượng hình</b>. Ngược dòng sông về phía nam, ở Nubia, một vương quốc lớn khác trỗi dậy: <b>Kush</b>, đối tác buôn bán, đối thủ của Ai Cập, và có lúc là người cai trị nó.</p>`,
    cam: { target: camAt(32, 24), az: 0, el: 62, dist: 60 }, lit: 'upper', look: { unite: 0, kush: 0 }, scene: 'map',
    fig: "Sông Nile và thung lũng của nó",
  },
  {
    kicker: '3.1', title: "Món quà của sông Nile", sub: "lũ, đất đen và đất đỏ",
    body: `
      <p class="lede">Sông Nile dài khoảng ${k(M.NILE_KM)} km, một trong hai con sông dài nhất Trái Đất. Nó chảy về <b>phía bắc</b>, từ vùng núi Đông Phi đến Địa Trung Hải.</p>
      <p>Mỗi mùa hè, mưa ở rất xa về phía nam làm sông dâng lên và tràn qua bờ. Khi nước rút, nó để lại một lớp phù sa sẫm màu, màu mỡ. Nhà sử học Hy Lạp Herodotus gọi Ai Cập là “món quà của dòng sông.”</p>
      ${rows(['season', "điều đã xảy ra"], [["Akhet", "mùa lũ, tháng 6 đến tháng 9"], ["Peret", "gieo trồng và lớn lên trong lớp phù sa ướt"], ["Shemu", "thu hoạch, khi sông xuống thấp"]])}
      <p>Người Ai Cập gọi đất nông nghiệp của mình là <b>Kemet</b>, “đất đen”, theo màu của đất, và sa mạc quanh đó là “đất đỏ.” Sa mạc cũng bảo vệ Ai Cập khỏi quân xâm lược. Một dụng cụ gọi là <b>shaduf</b>, một cây sào có cái xô, nâng nước từ sông lên ruộng vào những tháng khô.</p>`,
    cam: { target: [ST.nile, 0.4, 0.4], az: 0, el: 30, dist: 26 }, lit: 'inundation', look: { unite: 0, kush: 0 }, scene: 'nile',
    fig: "Một năm của sông Nile",
  },
  {
    kicker: '3.2', title: "Các pharaoh và một Ai Cập thống nhất", sub: "Thượng và Hạ Ai Cập trở thành một",
    body: `
      <p class="lede">Lúc đầu có hai vương quốc: ${red("Thượng Ai Cập")}, thung lũng dài ở phía nam, và ${blue("Hạ Ai Cập")}, châu thổ rộng ở phía bắc. (Chúng được đặt tên theo dòng sông: thượng nguồn là “thượng.”) Khoảng ${bce(M.UNITE)}, một vị vua của Thượng Ai Cập, được nhớ đến là Narmer hay Menes, đã thống nhất chúng.</p>
      <p>Từ đó, các vua Ai Cập đội vương miện kép. Về sau họ được gọi là <b>pharaoh</b>, nghĩa là “ngôi nhà lớn.” Người Ai Cập tin rằng pharaoh là một vị thần trên Trái Đất, giữ trật tự và làm sông Nile dâng lũ. Một dòng người cai trị từ một gia đình là một <b>triều đại</b>.</p>
      ${rows(["nhìn từ trên xuống", 'role'], M.CLASSES)}
      <p>Hầu hết người Ai Cập là nông dân. Họ nộp thuế bằng nông sản và, khi sông ngập ruộng, làm việc cho các công trình của pharaoh.</p>`,
    cam: { target: camAt(31.5, 27.6), az: 0, el: 62, dist: 36 }, lit: 'lower', look: { unite: 1, kush: 0 }, scene: 'map',
    fig: "Hai vùng đất trở thành một",
  },
  {
    kicker: '3.3', title: "Tôn giáo và thế giới bên kia", sub: "nhiều vị thần, xác ướp và việc cân trái tim",
    body: `
      <p class="lede">Người Ai Cập thờ nhiều vị thần, và tin rằng sự sống tiếp tục sau cái chết, trong một thế giới bên kia rất giống chính Ai Cập.</p>
      ${rows(['god', 'who'], M.GODS)}
      <ul class="rules">
        <li>Để sống tiếp, cơ thể phải được giữ gìn. Các thầy tế làm một <b>xác ướp</b>: họ lấy nội tạng ra, làm khô cơ thể bằng một loại muối gọi là natron, và quấn bằng vải lanh. Việc này mất khoảng ${M.MUMMY_DAYS} ngày.</li>
        <li>Các ngôi mộ chứa đầy thức ăn, đồ đạc và báu vật cho kiếp sau, và được vẽ những lời cầu nguyện và thần chú.</li>
        <li>Ở thế giới bên kia, thần Anubis cân ${red('heart')} của người chết, nơi chứa những việc làm của họ, đối với ${blue("chiếc lông vũ của Ma’at")}, nữ thần của sự thật. Một trái tim không nặng hơn chiếc lông vũ được đi tiếp đến một thế giới bên kia hạnh phúc.</li>
      </ul>`,
    cam: { target: [ST.pyr + 9.5, 1.6, 0], az: 0, el: 14, dist: 13 }, lit: 'heart', look: { unite: 0, kush: 0 }, scene: 'pyr',
    fig: "Việc cân trái tim",
  },
  {
    kicker: '3.4', title: "Các kim tự tháp", sub: "những ngôi mộ của các pharaoh",
    body: `
      <p class="lede">Các kim tự tháp là mộ của các pharaoh thời Cổ Vương quốc. Kim tự tháp đầu tiên, kim tự tháp bậc thang của vua Djoser, được xây khoảng ${bce(M.DJOSER)}.</p>
      <p>Lớn nhất là <b>Đại Kim tự tháp</b> ở Giza, xây cho Khufu khoảng ${bce(M.KHUFU.y)}. Nó cao khoảng ${M.KHUFU.h} mét, đáy mỗi cạnh khoảng ${M.KHUFU.base} mét, làm từ khoảng ${(M.KHUFU.blocks / 1e6).toFixed(1)} triệu khối đá. Suốt gần 4,000 năm, không công trình nào con người xây cao hơn nó.</p>
      <ul class="rules">
        <li>Những người thợ xếp các khối đá thành từng lớp gọi là <b>lớp đá</b>, kéo chúng lên các con dốc trên xe trượt bằng gỗ (hình cho thấy ${M.BUILD.courses} lớp thay vì hơn 200 lớp).</li>
        <li>Những viên đá ốp trắng nhẵn phủ lên các bậc khi công trình hoàn thành.</li>
        <li>Công nhân không phải nô lệ, như người ta từng nghĩ. Các chuyên gia ước tính ${k(M.KHUFU.workers[0])} đến ${k(M.KHUFU.workers[1])} công nhân và nông dân được trả công, ăn bánh mì và uống bia, đã xây nó trong khoảng 20 năm.</li>
      </ul>
      <p>Một dự án lớn như vậy cho thấy pharaoh có quyền lực đến mức nào: để lên kế hoạch, và để nuôi và tổ chức công nhân, cần một chính quyền mạnh.</p>`,
    cam: { target: [ST.pyr + 1, 1.4, 0.6], az: 24, el: 28, dist: 34 }, lit: 'course', look: { unite: 0, kush: 0 }, scene: 'pyr',
    fig: "Từng hàng đá một",
  },
  {
    kicker: '3.5', title: "Chữ tượng hình và ba vương quốc", sub: "chữ viết, và 3,000 năm lịch sử",
    body: `
      <p class="lede">Các thư lại Ai Cập viết bằng <b>chữ tượng hình</b>, hàng trăm kí hiệu hình ảnh, trên đá và trên <b>giấy cói</b>, một loại giấy làm từ cây sậy sông Nile.</p>
      <p>Hơn một nghìn năm, không ai đọc được chúng. Rồi vào ${M.ROSETTA.found}, lính Pháp tìm thấy <b>Bia đá Rosetta</b>: một sắc lệnh từ ${bce(M.ROSETTA.decree)} bằng ${M.ROSETTA.scripts.join(', ')}. Nhờ phần tiếng Hy Lạp, Jean-François Champollion giải mã chữ tượng hình vào ${M.ROSETTA.read}.</p>
      ${rows(['period', 'about', "nổi tiếng vì"], M.KINGDOMS.map(K => [K.name, `${bce(K.from)}–${bce(K.to)}`, K.what]))}
      <p>Các vị vua Tân Vương quốc có <b>Hatshepsut</b> (khoảng ${bce(M.HATSHEPSUT.from)}–${bce(M.HATSHEPSUT.to)}), một trong số ít nữ pharaoh, và <b>Ramses II</b> (${bce(M.RAMSES.from)}–${bce(M.RAMSES.to)}), người xây Abu Simbel.</p>`,
    cam: { target: [ST.time + 1.8, 1.2, 0], az: 0, el: 22, dist: 56 }, lit: 'rosetta', look: { unite: 0, kush: 0 }, scene: 'time',
    fig: "Ba vương quốc và một tấm bia",
  },
  {
    kicker: '3.6', title: "Vương quốc Kush", sub: "Nubia, ngược dòng sông Nile",
    body: `
      <p class="lede">Ở phía nam Ai Cập, qua những thác ghềnh gọi là cataract, là <b>Nubia</b>. Ở đó vương quốc ${red("Kush")} trở nên giàu có nhờ vàng, ngà voi, gỗ mun và buôn bán dọc theo dòng sông.</p>
      <ul class="rules">
        <li>Ai Cập và Kush buôn bán và đánh nhau suốt nhiều thế kỉ. Trong Tân Vương quốc, Ai Cập chinh phục Kush, và người Kush tiếp nhận nhiều phong tục và thần của Ai Cập.</li>
        <li>Rồi tình thế đảo ngược. Khoảng ${bce(M.KUSH.piye)}, vua Piye của Kush hành quân về phía bắc và chinh phục ${blue("Ai Cập")}. Các vua Kush cai trị Ai Cập như những pharaoh, tức Vương triều thứ 25, cho đến khi người Assyria đẩy họ về phía nam vào những năm 600 TCN.</li>
        <li>Kush dời kinh đô về phía nam đến <b>Meroë</b>, một trung tâm luyện sắt. Kush xây nhiều kim tự tháp hơn Ai Cập, và phát triển chữ viết riêng.</li>
      </ul>
      <p>Kush tồn tại đến khoảng ${M.KUSH.end} CN, khoảng một nghìn năm sau khi rời Ai Cập.</p>`,
    cam: { target: camAt(32, 23), az: 0, el: 62, dist: 56 }, lit: 'kush', look: { unite: 0, kush: 1 }, scene: 'map',
    fig: "Kush chinh phục Ai Cập",
  },
];

export const PLATES = {
  land: { text: "Đông Bắc châu Phi: sa mạc ở hai bên dòng sông.", facts: () => [] },
  nile: { text: "Sông Nile, chảy về phía bắc đến Địa Trung Hải.", facts: () => [['length', `khoảng ${k(M.NILE_KM)} km`]] },
  upper: { text: "Thượng Ai Cập: thung lũng dài, hẹp ở phía nam, ngược dòng.", facts: () => [] },
  lower: { text: "Hạ Ai Cập: châu thổ rộng, ẩm ướt ở phía bắc, nơi sông chia nhánh trước khi ra biển.", facts: s => [['now', M.united(s.c) > 0.5 ? "hợp nhất với Thượng Ai Cập" : "một vương quốc riêng"], ['united', `about ${bce(M.UNITE)}`]] },
  egypt: { text: "Ai Cập, mà Kush chinh phục vào những năm 700 TCN.", facts: () => [] },
  kush: { text: "Kush, ở Nubia, phía nam Ai Cập: giàu vàng, và về sau nổi tiếng về sắt.", facts: () => [["đã chinh phục Ai Cập", `about ${bce(M.KUSH.piye)}`], ["tồn tại đến", `khoảng ${M.KUSH.end} CN`]] },
  places: { text: "Một số nơi lớn trên sông Nile.", facts: () => M.PLACES.map(p => [p.name, p.what]) },
  desert: { text: "Đất đỏ: sa mạc hầu như không bao giờ có mưa. Nó bảo vệ Ai Cập khỏi quân xâm lược.", facts: () => [] },
  blackland: { text: "Đất đen: Kemet, đất nông nghiệp sẫm màu dọc theo dòng sông.", facts: () => [] },
  silt: { text: "Phù sa: bùn do lũ để lại, làm mới đất mỗi năm.", facts: () => [] },
  river: { text: "Sông Nile ở mực nước bình thường.", facts: () => [] },
  inundation: { text: "Lũ: sông Nile dâng lên mỗi mùa hè, phủ lên các cánh đồng.", facts: s => [['now', M.season(s.c)]] },
  crops: { text: "Lúa mì, lúa mạch và cây lanh, được gieo trong phù sa ướt khi lũ rút.", facts: () => [] },
  shaduf: { text: "Một cái shaduf: một cây sào dài trên một cái cột, một cái xô ở một đầu và một vật nặng ở đầu kia, để nâng nước.", facts: () => [] },
  pyramid: { text: "Đại Kim tự tháp của Khufu ở Giza.", facts: () => [['built', `about ${bce(M.KHUFU.y)}`], ['height', `khoảng ${M.KHUFU.h} m`], ['base', `khoảng ${M.KHUFU.base} m mỗi cạnh`], ['blocks', `khoảng ${(M.KHUFU.blocks / 1e6).toFixed(1)} triệu`]] },
  course: { text: "Lớp đang được xếp: một lớp khối đá, đặt xong trước lớp tiếp theo.", facts: s => [['course', `${Math.min(M.BUILD.courses, Math.floor(M.laid(s.c)) + 1)} trên ${M.BUILD.courses} (đã vẽ)`]] },
  ramp: { text: "Một con dốc bằng gạch bùn và đá vụn, được nâng cao khi kim tự tháp lớn dần. Các đội kéo từng khối đá lên bằng xe trượt.", facts: () => [] },
  scales: { text: "Việc cân trái tim, trích từ Sách của người chết: thần Anubis giữ cái cân.", facts: () => [] },
  heart: { text: "Trái tim, nơi người Ai Cập tin chứa những việc làm và suy nghĩ của một người.", facts: () => [] },
  feather: { text: "Chiếc lông vũ của Ma’at: sự thật, công lí và trật tự đúng đắn.", facts: () => [] },
  timeline: { text: "Lịch sử Ai Cập, từ khoảng 3200 TCN.", facts: s => [['year', bce(Math.round(M.tlYear(s.c) / 10) * 10)]] },
  kingdoms: { text: "Cổ, Trung và Tân Vương quốc: những thời kì dài của sự cai trị mạnh mẽ, thống nhất.", facts: () => M.KINGDOMS.map(K => [K.name, `khoảng ${bce(K.from)}–${bce(K.to)}`]) },
  events: { text: "Một số sự kiện trong lịch sử Ai Cập.", facts: () => M.EVENTS.map(e => [`${e.c ? 'about ' : ''}${bce(e.y)}`, e.text]) },
  cursor: { text: "Năm mà dòng thời gian đã đến.", facts: s => [['year', bce(Math.round(M.tlYear(s.c) / 10) * 10)]] },
  rosetta: { text: "Bia đá Rosetta: một sắc lệnh được viết ba lần, bằng chữ tượng hình, chữ Demotic và chữ Hy Lạp.", facts: () => [['decree', bce(M.ROSETTA.decree)], ['found', `${M.ROSETTA.found}`], ['deciphered', `${M.ROSETTA.read}, do Champollion`]] },
};
