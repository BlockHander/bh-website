// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, yr = M.yr, span = M.span;
const D = Object.fromEntries(M.DYN.map(d => [d.key, d]));

export const PAGES = [
  {
    kicker: "Chương 6", title: "Trung Quốc cổ đại", sub: "từ Hoàng Hà đến đế quốc Hán",
    body: `
      <p class="lede">Nền văn minh Trung Hoa lớn lên dọc theo Hoàng Hà (Huang He) hơn 3,000 năm trước, và nó tồn tại cho đến ngày nay, thay đổi nhưng không bị gián đoạn.</p>
      <p>Trong phần lớn lịch sử, Trung Quốc được cai trị bởi các <b>triều đại</b>, những dòng họ truyền quyền lực từ cha mẹ sang con. Chương này theo dõi bốn triều đại đầu tiên: Thương, Chu, Tần và Hán. Dưới các triều đại ấy, Trung Quốc có chữ viết, những bậc thầy vĩ đại, vị hoàng đế đầu tiên và một đế quốc lớn như La Mã.</p>
      <p>Hình cho thấy vùng đất mỗi triều đại nắm giữ, màu <span style="color:var(--red)">đỏ</span>, khi năm tháng trôi từ khoảng ${yr(D.shang.a)} đến ${yr(D.han.b)}. Hãy xem nhà Chu tan rã thành các nước chiến tranh với nhau, và nhà Tần và nhà Hán nối chúng thành một đế quốc.</p>`,
    cam: { target: camAt(104, 33), az: 0, el: 62, dist: 72 }, lit: 'dyn', look: { silk: 0 }, scene: 'map',
    fig: "Các triều đại của Trung Quốc cổ đại",
  },
  {
    kicker: '6.1', title: "Đất đai", sub: "hai con sông, và những bức tường núi và sa mạc",
    body: `
      <p class="lede">Nền văn minh đầu tiên của Trung Quốc lớn lên trên Đồng bằng Hoa Bắc, dọc theo <b>Hoàng Hà</b>, dài khoảng ${k(M.RIVERS.huang.km)} km.</p>
      <ul class="rules">
        <li>Con sông mang theo phù sa màu vàng gọi là <b>hoàng thổ</b>, do gió thổi từ các sa mạc tới. Được lũ lụt rải ra, nó làm đất màu mỡ để trồng kê và lúa mì.</li>
        <li>Lũ của nó cũng giết nhiều người và cuốn trôi làng mạc, nên nó được gọi là “Nỗi đau của Trung Quốc.” Đắp đê và đào kênh để kiểm soát nó cần công sức của nhiều người, do những người cai trị tổ chức.</li>
        <li>Ở phía nam, <b>Trường Giang</b> (Chang Jiang), dài khoảng ${k(M.RIVERS.yangtze.km)} km và là con sông dài nhất châu Á, tưới cho các ruộng lúa.</li>
      </ul>
      <p>Dãy Himalaya, Cao nguyên Tây Tạng cao, các sa mạc Taklamakan và Gobi cùng Thái Bình Dương cô lập Trung Quốc khỏi các nền văn minh sớm khác. Bị cô lập, người Trung Hoa phát triển lối sống riêng và coi đất nước mình là <b>Trung Quốc</b>, nghĩa là “Vương quốc ở giữa”, trung tâm của thế giới.</p>`,
    cam: { target: camAt(102, 33), az: 0, el: 62, dist: 72 }, lit: 'rivers', look: { silk: 0 }, scene: 'map',
    fig: "Hai con sông, được bao quanh bởi các rào chắn",
  },
  {
    kicker: '6.2', title: "Nhà Thương và nhà Chu", sub: "giáp cốt và Thiên mệnh",
    body: `
      <p class="lede">Nhà <b>Thương</b> cai trị thung lũng Hoàng Hà từ khoảng ${span(D.shang.a, D.shang.b)}. Các vua của họ cũng là thầy tế.</p>
      <ul class="rules">
        <li>Để hỏi tổ tiên về tương lai, các thầy tế nhà Thương khắc câu hỏi lên mai rùa và xương vai bò, nung cho nứt rồi đọc các vết nứt. Những <b>giáp cốt</b> này giữ chữ viết Trung Hoa cổ nhất được biết đến, và nhiều chữ trong đó vẫn được dùng.</li>
        <li>Thợ thủ công nhà Thương đúc những đồ đựng đẹp bằng <b>đồng thau</b> cho các nghi lễ.</li>
      </ul>
      <p>Khoảng ${yr(D.zhou.a)}, nhà <b>Chu</b> lật đổ nhà Thương. Để giải thích tại sao, họ dạy rằng trời trao cho một người cai trị tốt quyền cai trị, gọi là <b>Thiên mệnh</b>, và lấy nó đi khỏi một người cai trị xấu. Lũ lụt, nạn đói và nổi dậy là dấu hiệu Thiên mệnh đã mất.</p>
      <p>Ý tưởng này giải thích <b>chu kì triều đại</b> trong hình, lặp đi lặp lại suốt lịch sử Trung Quốc. Nhà Chu cai trị lâu hơn bất kì triều đại nào khác, cho đến ${yr(D.zhou.end)}, nhưng trong những thế kỉ cuối, các chư hầu của họ đánh nhau trong thời kì <b>Chiến Quốc</b> (${span(...M.WARRING)}).</p>`,
    cam: { target: [ST.cycle, -0.3, 0], az: 0, el: 6, dist: 46 }, lit: 'now', look: { silk: 0 }, scene: 'cycle',
    fig: "Chu kì triều đại",
  },
  {
    kicker: '6.3', title: "Khổng Tử và các nhà tư tưởng khác", sub: "cách khôi phục trật tự",
    body: `
      <p class="lede">Trong những năm loạn lạc cuối đời Chu, các nhà tư tưởng hỏi làm thế nào khôi phục hòa bình. Quan trọng nhất là <b>Khổng Tử</b> (${span(...M.CONFUCIUS)}), một người thầy có những lời dạy được học trò sau này gom lại trong <i>Luận ngữ</i>.</p>
      <ul class="rules">
        <li><b>Nho giáo</b>: xã hội có trật tự khi mọi người làm tròn bổn phận trong năm mối quan hệ, được thể hiện trong hình. Người ở trên nên tử tế và làm gương tốt; người ở dưới nên trung thành và kính trọng. Con cái nợ cha mẹ <b>lòng hiếu</b>, sự kính trọng và vâng lời sâu sắc. Người cai trị nên cai trị bằng tấm gương tốt, không bằng vũ lực.</li>
        <li><b>Đạo giáo</b>, được cho là bắt nguồn từ thầy Lão Tử, người có thể chỉ là truyền thuyết: sống giản dị và hòa hợp với thiên nhiên và <b>Đạo</b>, nghĩa là “con đường.” Đừng chống lại điều không thể thay đổi.</li>
        <li><b>Pháp gia</b>: con người ích kỉ, nên nhà nước cần luật nghiêm, hình phạt khắc nghiệt và một người cai trị mạnh. Nhà Tần cai trị theo cách này.</li>
      </ul>
      <p>Các tư tưởng Nho giáo đã định hình chính quyền, đời sống gia đình và trường học ở Trung Quốc hơn 2,000 năm.</p>`,
    cam: { target: [ST.five, 0.6, 0], az: 0, el: 18, dist: 56 }, lit: 'upward', look: { silk: 0 }, scene: 'five',
    fig: "Năm mối quan hệ",
  },
  {
    kicker: '6.4', title: "Vị hoàng đế đầu tiên", sub: "nhà Tần thống nhất Trung Quốc",
    body: `
      <p class="lede">Năm ${yr(M.QIN.unify)}, người cai trị nước Tần chinh phục những đối thủ cuối cùng và thống nhất Trung Quốc. Ông lấy một danh hiệu mới, <b>Thủy Hoàng Đế</b>, nghĩa là “hoàng đế đầu tiên.” Cái tên China có lẽ bắt nguồn từ Tần.</p>
      <ul class="rules">
        <li>Ông cai trị theo tư tưởng Pháp gia: luật nghiêm, hình phạt khắc nghiệt, và đốt những cuốn sách ông không ưa.</li>
        <li>Ông làm mọi thứ giống nhau trên khắp đế quốc: một cách viết <b>chữ</b>, một loại <b>tiền</b> (tròn, có lỗ vuông), và một hệ <b>cân đo</b>.</li>
        <li>Những đội lao động cưỡng bức khổng lồ nối các bức tường cũ thành một bức tường dài để ngăn dân du mục từ phía bắc. Vạn Lý Trường Thành bằng gạch ngày nay được xây muộn hơn nhiều, nhưng theo cùng ý tưởng đó.</li>
        <li>Gần lăng mộ, ông được chôn cùng một đội quân lính đất sét cao bằng người thật, mỗi người một khuôn mặt riêng: khoảng ${k(M.QIN.army)}, theo ước tính. Những nông dân đào giếng đã tìm thấy nó vào ${M.QIN.found}.</li>
      </ul>
      <p>Nhiều người ghét sự cai trị tàn khốc của ông. Ngay sau khi ông mất năm ${yr(M.QIN.emperor[1])}, các cuộc nổi dậy nổ ra, và nhà Tần sụp đổ năm ${yr(M.QIN.end)}.</p>`,
    cam: { target: [ST.qin, 0, -0.5], az: 0, el: 40, dist: 44 }, lit: 'wall', look: { silk: 0 }, scene: 'qin',
    fig: "Tường thành, đội quân và đồng tiền",
  },
  {
    kicker: '6.5', title: "Nhà Hán và Con đường Tơ lụa", sub: span(M.HAN.from, M.HAN.to),
    body: `
      <p class="lede">Nhà <b>Hán</b> giữ đế quốc thống nhất của nhà Tần nhưng cai trị nhẹ nhàng hơn, và tồn tại hơn bốn thế kỉ. Hầu hết người Trung Quốc ngày nay vẫn tự gọi mình là người Hán.</p>
      <ul class="rules">
        <li>Hoàng đế <b>Hán Vũ Đế</b> (trị vì ${span(...M.HAN.wudi)}) biến Nho giáo thành học thuyết của chính quyền và lập một học viện vào ${yr(M.HAN.academy)} để đào tạo quan lại. Quan lại ngày càng được chọn vì học vấn, được thi về sách Nho giáo, và ít chọn theo dòng họ.</li>
        <li>Phát minh của nhà Hán gồm <b>giấy</b> (một viên quan, Thái Luân, báo cáo một cách làm ra nó vào ${yr(M.HAN.paper)}), xe cút kít và một máy đo địa chấn để phát hiện động đất.</li>
        <li>Một cuộc đếm dân vào ${yr(M.HAN.census)} ghi được khoảng ${M.HAN.people} triệu người.</li>
      </ul>
      <p>Từ ${yr(M.HAN.zhang)}, sứ thần <b>Trương Khiên</b> đi đến Trung Á. Những báo cáo của ông mở ra các tuyến đường buôn bán sau này gọi là <b>Con đường Tơ lụa</b>. Lụa đi về phía tây; ngựa, thủy tinh, vàng và thực phẩm mới đi về phía đông, và về sau Phật giáo cũng đến theo những con đường đó.</p>`,
    cam: { target: camAt(92, 36), az: 0, el: 62, dist: 66 }, lit: 'silk', look: { silk: 1 }, scene: 'silk',
    fig: "Nhà Hán và Con đường Tơ lụa",
  },
];

export const PLATES = {
  land: { text: "Đông Á. Vùng trung tâm của Trung Quốc nằm giữa hai con sông lớn, bị cô lập bởi núi, sa mạc và biển.", facts: () => M.BARRIERS.map(([n]) => [n, 'barrier']) },
  dyn: { text: "Vùng đất mà triều đại đang cai trị nắm giữ. Đường viền được đơn giản hóa.", facts: s => { const y = M.yearOf(s.c); return [['year', yr(y)], ['ruling', M.dynName(y)]]; } },
  rivers: { text: "Hoàng Hà (Huang He) và Trường Giang (Yangtze, Chang Jiang).", facts: () => Object.values(M.RIVERS).map(r => [r.name, `khoảng ${k(r.km)} km`]) },
  cities: { text: "Kinh đô của các triều đại đầu tiên, và các điểm dừng trên Con đường Tơ lụa.", facts: () => M.CITIES.map(([n]) => [n, '']) },
  silk: { text: "Con đường Tơ lụa: một mạng lưới các tuyến đường buôn bán từ kinh đô nhà Hán về phía tây qua Trung Á.", facts: () => [["về phía tây", M.SILK.west.join(', ')], ["về phía đông", M.SILK.east.join(', ')]] },
  ring: { text: "Chu kì triều đại: các triều đại trỗi dậy, cai trị tốt, suy yếu và sụp đổ, và một triều đại mới nhận Thiên mệnh.", facts: () => M.CYCLE.map((t, i) => [`${i + 1}`, t]) },
  now: { text: "Giai đoạn của chu kì đang được hiển thị.", facts: s => [['stage', M.CYCLE[M.cycStep(s.c)]]] },
  mandate: { text: "Thiên mệnh: niềm tin rằng trời cho một người cai trị tốt được cai trị và lấy quyền đó đi khỏi một người cai trị xấu.", facts: () => [["được dùng đầu tiên bởi", "nhà Chu, để giải thích việc lật đổ nhà Thương"]] },
  above: { text: "Trong mỗi mối quan hệ, người ở trên nên tử tế và làm gương tốt.", facts: () => M.FIVE.slice(0, 4).map(([a, b]) => [a, `trên ${b}`]) },
  below: { text: "Người ở dưới nên trung thành và kính trọng. Bạn bè nợ nhau lòng tin như những người ngang hàng.", facts: () => [] },
  upward: { text: "Điều người ở dưới nợ người ở trên.", facts: () => M.FIVE.map(([a, b, , u]) => [`${b} to ${a}`, u]) },
  downward: { text: "Điều người ở trên nợ người ở dưới.", facts: () => M.FIVE.map(([a, b, d]) => [`${a} to ${b}`, d]) },
  hills: { text: "Biên giới phía bắc, nơi đất canh tác gặp đồng cỏ của những người chăn nuôi du mục.", facts: () => [] },
  wall: { text: "Nhà Tần nối các bức tường cũ thành một bức tường dài, phần lớn bằng đất nện, để ngăn dân du mục phía bắc.", facts: s => [["các đoạn đã xây", `${M.secsUp(s.c)} trên ${M.WALL_N} (hình)`]] },
  army: { text: "Đội quân đất nung: những người lính đất sét cao bằng người thật canh giữ lăng mộ của hoàng đế đầu tiên.", facts: () => [["lính (ước tính)", `about ${k(M.QIN.army)}`], ['found', `${M.QIN.found}`]] },
  oldcoins: { text: "Trước nhà Tần, mỗi nước có tiền riêng, hình cái xẻng, con dao, vỏ sò hoặc chiếc vòng.", facts: () => [["loại được thể hiện", M.COINS.join(', ')]] },
  coin: { text: "Đồng tiền nhà Tần: một đồng tiền đồng tròn có lỗ vuông, được dùng trong cả đế quốc.", facts: () => [['from', yr(M.QIN.unify)]] },
};
