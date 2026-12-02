// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, bce = y => `${-y < 10000 ? -y : k(-y)} BCE`;
const list = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a.at(-1)}` : a[0];

export const PAGES = [
  {
    kicker: "Chương 1", title: "Người tiền sử và cuộc cách mạng nông nghiệp", sub: "từ những con người đầu tiên đến những thị trấn đầu tiên",
    body: `
      <p class="lede">Gần như suốt câu chuyện loài người, không có nông trại, không có thị trấn và không có chữ viết. Con người sống bằng cách săn thú và hái lượm cây dại, di chuyển theo mùa.</p>
      <p>Loài của chúng ta, <i>Homo sapiens</i>, xuất hiện ở châu Phi khoảng ${k(M.SAPIENS)} năm trước. Trong khoảng từ ${k(M.LEAVE[0])} đến ${k(M.LEAVE[1])} năm trước, các nhóm nhỏ bắt đầu lan ra khỏi châu Phi. Dần dần họ đến mọi châu lục trừ Nam Cực.</p>
      <p>Rồi, khoảng ${k(-M.FARMS[0].y + 2000)} năm trước, con người ở một vài nơi bắt đầu làm nông. Nông nghiệp thay đổi mọi thứ về sau: nó cho phép con người ở yên một chỗ, cất giữ lương thực, xây thị trấn, và cuối cùng là xây thành phố và các nền văn minh.</p>
      <p>Hình cho thấy sự lan rộng này: màu <span style="color:var(--blue)">xanh</span> là châu Phi, quê hương của loài chúng ta, và màu <span style="color:var(--red)">đỏ</span> đánh dấu những vùng đất con người đến được khi năm tháng trôi qua.</p>`,
    cam: { target: camAt('spread', 10, 10), az: 0, el: 62, dist: 64 }, lit: 'people', look: { city: 0 }, scene: 'spread',
    fig: "Loài người lan ra khỏi châu Phi",
  },
  {
    kicker: '1.1', title: "Chúng ta biết về quá khứ bằng cách nào", sub: "hiện vật, các lớp đất và nguồn tư liệu",
    body: `
      <p class="lede">Thời kì trước khi con người ghi chép bằng chữ viết được gọi là <b>thời tiền sử</b>. Để tìm hiểu về nó, chúng ta nghiên cứu những gì con người để lại.</p>
      <ul class="rules">
        <li><b>Các nhà khảo cổ</b> đào lên và nghiên cứu <b>hiện vật</b>, những thứ con người làm ra, như công cụ, đồ gốm và đồ trang sức. <b>Hóa thạch</b> là phần còn lại được bảo tồn của sinh vật, như xương.</li>
        <li>Đất tích tụ thành các <b>lớp</b>. Nếu không bị xáo trộn, lớp càng sâu thì càng cổ. Hình đào xuống qua ${M.LAYERS.length} lớp, từ ngày nay đến khoảng ${k(M.LAYERS.at(-1).ya)} năm trước.</li>
        <li><b>Carbon-14</b> trong những thứ từng sống, như gỗ, xương hoặc hạt, phân rã dần dần. Một nửa mất đi sau khoảng ${k(M.C14)} năm, nên lượng còn lại cho biết vật đó bao nhiêu tuổi.</li>
      </ul>
      <p>Khi con người đã biết viết, các nhà sử học còn có thể đọc <b>nguồn sử liệu gốc</b>: những ghi chép được tạo ra vào thời đó bởi những người có mặt, như thư từ, luật pháp và chữ khắc. Một <b>nguồn thứ cấp</b>, như cuốn sách này, được viết sau đó bởi người nghiên cứu quá khứ.</p>
      <p>Các mốc thời gian được tính từ đầu <b>Công nguyên</b>. Những năm trước đó là <b>BCE</b> (“trước Công nguyên”) và được đếm ngược về phía nó: ${bce(-3000)} đến trước ${bce(-2000)}. Những năm sau đó là <b>CE</b>.</p>`,
    cam: { target: [ST.dig, -2.2, 0], az: 18, el: 16, dist: 30 }, lit: 'newfind', look: { city: 0 }, scene: 'dig',
    fig: "Càng sâu, càng cổ",
  },
  {
    kicker: '1.2', title: "Thời đại đồ đá cũ", sub: "những người săn bắt hái lượm",
    body: `
      <p class="lede"><b>Thời kì Đồ đá cũ</b> kéo dài đến khoảng ${k(M.ICE_END)} năm trước, khi kỉ băng hà cuối cùng kết thúc. Trong thời kì đó, con người là <b>những người săn bắt hái lượm</b>.</p>
      <ul class="rules">
        <li>Họ sống thành các nhóm nhỏ vài chục người và di chuyển theo các bầy thú và để tìm cây có quả chín.</li>
        <li>Họ làm công cụ bằng đá, xương và gỗ: mũi giáo, dao nạo và kim để khâu quần áo từ da thú.</li>
        <li>Họ dùng <b>lửa</b> để nấu ăn, giữ ấm và xua thú dữ.</li>
        <li>Họ có <b>ngôn ngữ</b>, giúp họ lên kế hoạch đi săn và truyền lại những gì mình biết.</li>
        <li>Họ làm nghệ thuật. Những bức tranh vẽ ngựa, hươu và bò đực trong hang Lascaux ở Pháp có tuổi khoảng ${k(M.LASCAUX)} năm.</li>
      </ul>
      <p>Đàn ông và phụ nữ thường làm những việc khác nhau, nhưng mọi thành viên của nhóm đều phải giúp tìm thức ăn. Không có cách nào để cất giữ nhiều thức ăn, nên có ít người giàu hay nghèo.</p>`,
    cam: { target: camAt('spread', 30, 5), az: 0, el: 64, dist: 44 }, lit: 'home', look: { city: 0 }, scene: 'spread',
    fig: "Châu Phi, quê hương của loài chúng ta",
  },
  {
    kicker: '1.3', title: "Con người lan khắp thế giới", sub: "ra khỏi châu Phi",
    body: `
      <p class="lede">Các nhóm săn bắt hái lượm lan từ châu Phi ra khắp thế giới trong hàng chục nghìn năm. Không ai chủ định vượt qua một châu lục: mỗi thế hệ đi xa thêm một chút, theo các loài thú và các bờ biển.</p>
      <table class="data">
        <tr><th>vùng</th><th>con người có mặt ở đó vào khoảng</th></tr>
        ${M.ARRIVE.slice(1).map(([r, y]) => `<tr><td>${r}</td><td>${k(y)} năm trước</td></tr>`).join('')}
      </table>
      <p>Trong kỉ băng hà, nhiều nước bị giữ trong băng đến mức biển thấp hơn ngày nay. Một cầu đất rộng, <b>Beringia</b>, nối Siberia với Alaska, và con người đi qua đó vào châu Mỹ. Nhiều nhà khoa học xác định một trong những di chỉ cổ nhất ở đó, Monte Verde ở Chile, vào khoảng ${k(M.ARRIVE.at(-1)[1] - 500)} năm trước, dù một số người nay cho rằng nó trẻ hơn nhiều.</p>
      <p>Các mốc thời gian của hình đã được làm tròn, và các nhà khoa học vẫn tranh luận về một số mốc khi có thêm di chỉ mới được tìm thấy.</p>`,
    cam: { target: camAt('spread', 10, 10), az: 0, el: 62, dist: 64 }, lit: 'paths', look: { city: 0 }, scene: 'spread',
    fig: "Mọi châu lục trừ Nam Cực",
  },
  {
    kicker: '1.4', title: "Cuộc cách mạng nông nghiệp", sub: "thời kì Đồ đá mới",
    body: `
      <p class="lede">Khi kỉ băng hà kết thúc, con người ở một vài nơi bắt đầu gieo hạt và nuôi thú thay vì chỉ hái lượm và săn bắt. Sự thay đổi này gọi là <b>Cách mạng Đồ đá mới</b> (Neolithic nghĩa là “Thời đại Đồ đá mới”).</p>
      <p>Qua nhiều thế hệ, nông dân chọn hạt của những cây tốt nhất và nuôi giống những con thú hiền nhất. Cây và thú thay đổi để phụ thuộc vào con người: chúng được <b>thuần hóa</b>. Chó đã được thuần hóa từ sớm hơn nữa, khi con người vẫn còn đi săn.</p>
      <table class="data">
        <tr><th>ở đâu</th><th>bắt đầu vào khoảng</th><th>trồng và nuôi gì</th></tr>
        ${M.FARMS.map(f => `<tr><td>${f.where}</td><td>${bce(f.y)}</td><td>${f.crops}</td></tr>`).join('')}
      </table>
      <p>Nông nghiệp bắt đầu đầu tiên ở <b>Lưỡi liềm Màu mỡ</b> của Tây Nam Á và được phát minh lại, một cách riêng rẽ, ở những nơi khác. Từ mỗi nơi, nó lan sang các vùng lân cận.</p>`,
    cam: { target: camAt('farm', 0, 8), az: 0, el: 62, dist: 72 }, lit: 'centers', look: { city: 0 }, scene: 'farm',
    fig: "Nông nghiệp bắt đầu, hết lần này đến lần khác",
  },
  {
    kicker: '1.5', title: "Làng mạc và lượng dư", sub: "ở yên một chỗ",
    body: `
      <p class="lede">Nông dân phải ở gần các cánh đồng, nên họ xây nhà bền vững và định cư trong các <b>làng</b>.</p>
      <p>Nông nghiệp có thể làm ra nhiều lương thực hơn một gia đình cần. Phần lương thực thừa gọi là <b>lượng dư</b>. Trong hình, ngôi làng thu hoạch ${M.VILLAGE.harvest} giỏ thóc mỗi năm và ăn hết ${M.VILLAGE.eat}, nên mỗi năm cất giữ được ${M.SURPLUS} (số liệu giả định).</p>
      <ul class="rules">
        <li>Lượng dư nuôi những người không làm nông, nên một số người có thể trở thành <b>người làm nghề chuyên môn</b>: thợ gốm, thợ làm công cụ, thợ dệt, thầy tu.</li>
        <li>Các làng đổi lượng dư lấy những thứ họ thiếu. Çatalhöyük, ở nơi nay là Thổ Nhĩ Kỳ, buôn bán loại thủy tinh núi lửa sắc gọi là obsidian.</li>
        <li>Có nhiều lương thực hơn, dân số tăng. Có tài sản cần bảo vệ, con người xây tường: Jericho có một bức tường đá và một tháp vào khoảng ${bce(M.JERICHO)}.</li>
      </ul>
      <p>Çatalhöyük, có người ở vào khoảng ${bce(M.CATAL)}, là nơi sinh sống của vài nghìn người. Những ngôi nhà gạch bùn của nó nằm sát nhau đến mức người ta đi bộ trên các mái nhà và leo vào bằng thang, như trong hình.</p>`,
    cam: { target: [ST.village - 0.5, 0, 0], az: 0, el: 42, dist: 36 }, lit: 'surplus', look: { city: 0 }, scene: 'village',
    fig: "Một ngôi làng nông nghiệp và lượng dư của nó",
  },
  {
    kicker: '1.6', title: "Điều gì làm nên một nền văn minh", sub: "từ làng đến thành phố",
    body: `
      <p class="lede">Qua hàng nghìn năm, một số làng nông nghiệp lớn lên thành thành phố. Một <b>nền văn minh</b> là một xã hội phức tạp được xây dựng quanh các thành phố.</p>
      <p>Hầu hết các nhà sử học tìm những đặc điểm sau: ${list(M.FEATURES)}.</p>
      <p>Mỗi đặc điểm đều xuất phát từ lượng dư. Cần có các nhà lãnh đạo để tổ chức những công trình lớn, như tường thành và kênh đào, và để giải quyết tranh cãi. Các thầy tu dẫn dắt việc thờ cúng ở các đền. Những người có nghề khác nhau và mức giàu có khác nhau hình thành các <b>tầng lớp xã hội</b>. Việc ghi chép thóc, thuế và buôn bán dẫn đến <b>chữ viết</b>, có lẽ đầu tiên ở Sumer khoảng ${bce(M.WRITING)}.</p>
      <p>Chữ viết đánh dấu sự kết thúc của thời tiền sử. Các nền văn minh đầu tiên mọc lên ở những thung lũng sông màu mỡ: sông Tigris và Euphrates, sông Nile, sông Indus và sông Hoàng Hà. Đó là bốn chương tiếp theo.</p>`,
    cam: { target: [ST.village + 2, 0, 0], az: -14, el: 36, dist: 34 }, lit: 'town', look: { city: 1 }, scene: 'village',
    fig: "Một ngôi làng trở thành một thị trấn",
  },
];

export const PLATES = {
  land: { text: "Thế giới với đường bờ biển ngày nay. Trong kỉ băng hà, biển thấp hơn và một số cầu đất còn khô.", facts: () => [] },
  home: { text: "Châu Phi: nơi loài chúng ta xuất hiện đầu tiên. Những hóa thạch cổ nhất của Homo sapiens, từ Jebel Irhoud ở Morocco, có tuổi khoảng 300,000 năm.", facts: () => [["hóa thạch cổ nhất", `khoảng ${k(M.SAPIENS)} năm trước`]] },
  people: { text: "Những vùng đất con người đã đến vào thời điểm này.", facts: s => [["năm trước (làm tròn)", M.ya500(M.yaOf(s.c))], ["vùng đến sau cùng", M.regionNow(s.c)]] },
  paths: { text: "Các tuyến đường lan rộng, vẽ đơn giản: dọc theo bờ biển, sông ngòi và các cầu đất.", facts: s => [["năm trước (làm tròn)", M.ya500(M.yaOf(s.c))]] },
  layers: { text: "Các lớp đất tích tụ theo thời gian. Nếu không bị xáo trộn, lớp sâu hơn thì cổ hơn.", facts: () => M.LAYERS.map(L => [L.name, L.ya ? `khoảng ${k(L.ya)} năm trước` : 'today']) },
  finds: { text: "Hiện vật: những thứ con người làm ra và để lại. Mỗi món được xác định niên đại theo lớp đất nó nằm, và bằng carbon-14 nếu nó từng sống.", facts: () => M.LAYERS.map(L => [L.name, L.find]) },
  newfind: { text: "Phát hiện đang được bóc lộ.", facts: s => { const L = M.LAYERS[M.digLayer(s.c)]; return [['layer', L.name], ['find', L.find], ['age', L.ya ? `khoảng ${k(L.ya)} năm` : 'today']]; } },
  archaeologist: { text: "Nhà khảo cổ ghi lại chính xác từng hiện vật nằm ở đâu trước khi nhấc nó lên: vị trí của nó chính là bằng chứng.", facts: () => [] },
  farmland: { text: "Thế giới, cho thấy nơi nông nghiệp tự bắt đầu.", facts: () => [] },
  centers: { text: "Những nơi nông nghiệp được phát minh một cách độc lập, và vùng đất nó lan đến.", facts: s => [['year', M.bce(M.farmYear(s.c))], ["nơi có nông nghiệp cho đến nay", `${M.farmsBy(s.c).length}`]] },
  fields: { text: "Những cánh đồng ngũ cốc, được gieo, lớn lên và thu hoạch mỗi năm.", facts: s => [['now', M.season(s.c)]] },
  houses: { text: "Những ngôi nhà gạch bùn nằm sát nhau từng bức tường, vào bằng thang qua mái, như ở Çatalhöyük.", facts: () => [] },
  surplus: { text: "Lượng dư: lương thực vượt quá phần làng ăn, được cất giữ hoặc đem buôn bán.", facts: s => [["thu hoạch mỗi năm", `${M.VILLAGE.harvest} baskets`], ["ăn mỗi năm", `${M.VILLAGE.eat} baskets`], ["đang cất giữ", `${Math.floor(M.stored(s.c) + 1e-6)} baskets`]] },
  farmers: { text: "Nông dân: hầu hết người trong một làng nông nghiệp làm việc trên đồng ruộng.", facts: () => [] },
  specialists: { text: "Người làm nghề chuyên môn: những người mà lượng dư có thể nuôi sống, được tự do làm đồ gốm, công cụ và vải, hoặc dẫn dắt việc thờ cúng.", facts: () => [["số nghề ở đây", M.JOBS.join(', ')]] },
  town: { text: "Khi một ngôi làng lớn lên thành thành phố, nó cần tường thành, đền thờ và các nhà lãnh đạo để tổ chức công việc.", facts: () => [] },
};
