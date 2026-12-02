// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, yr = M.yr, span = M.span;

export const PAGES = [
  {
    kicker: "Chương 8", title: "La Mã cổ đại", sub: "từ một thành phố đến một đế quốc",
    body: `
      <p class="lede">Roma bắt đầu là một thị trấn nhỏ của những người nông dân trên bảy ngọn đồi bên sông Tiber, ở giữa bán đảo Ý. Truyền thuyết La Mã kể rằng hai anh em sinh đôi Romulus và Remus đã lập nên nó vào năm ${yr(M.FOUNDED)}.</p>
      <p>Vị trí của nước Ý giúp nó phát triển. Bán đảo nằm ở giữa Địa Trung Hải, có đất canh tác tốt, và dãy Alps ở phía bắc mang lại phần nào sự bảo vệ. Roma học hỏi từ các nước láng giềng: người Etruscan ở phía bắc, những người đã cai trị nó một thời gian, và các thuộc địa Hy Lạp ở phía nam.</p>
      <p>Trong những thế kỉ sau đó, Roma đi từ một thành phố do các vị vua cai trị, đến một <b>nền cộng hòa</b>, rồi đến một <b>đế quốc</b> bao quanh Địa Trung Hải, mà người La Mã gọi là <i>mare nostrum</i>, “biển của chúng ta”. Hình cho thấy đất La Mã, màu <span style="color:var(--red)">đỏ</span>, mở rộng cho đến khi lớn nhất, vào năm ${yr(M.GROW.to)}.</p>`,
    cam: { target: camAt('map', 18, 40), az: 0, el: 62, dist: 64 }, lit: 'rome', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'map',
    fig: "Đất của La Mã mở rộng",
  },
  {
    kicker: '8.1', title: "Cộng hòa La Mã", sub: "quyền lực được chia sẻ và kiềm chế",
    body: `
      <p class="lede">Năm ${yr(M.REPUBLIC)}, người La Mã đuổi vị vua cuối cùng và lập nên một <b>nền cộng hòa</b>, một chính quyền trong đó công dân bầu ra các nhà lãnh đạo để cai trị thay họ.</p>
      <ul class="rules">
        <li>Hai <b>viên chấp chính</b>, được bầu trong một năm, lãnh đạo chính quyền và quân đội. Mỗi người có thể chặn người kia bằng một <b>quyền phủ quyết</b> (tiếng Latin nghĩa là “ta cấm”), nên không ai có thể trở thành vua.</li>
        <li><b>Viện Nguyên lão</b>, khoảng ${M.SENATE} thành viên phục vụ suốt đời, cố vấn cho các viên chấp chính và kiểm soát chi tiêu. Trong tình trạng khẩn cấp, một <b>nhà độc tài</b> có thể được trao toàn quyền trong tối đa sáu tháng.</li>
        <li>Công dân bỏ phiếu trong các <b>hội nghị</b>. Lúc đầu, các <b>quý tộc patricius</b>, những gia đình quý tộc lâu đời, nắm giữ các chức vụ. Các <b>bình dân plebs</b>, những công dân bình thường, đấu tranh để có tiếng nói và giành được các quan chức riêng của mình, các <b>hộ dân quan</b> (từ ${yr(M.TRIBUNES)}), những người có thể phủ quyết các luật gây hại cho họ.</li>
        <li>Khoảng ${yr(M.TABLES)}, luật của Roma được viết trên <b>Mười hai Bảng</b> và dựng ở Quảng trường Forum, để mọi người đều có thể biết.</li>
      </ul>
      <p>Kiềm chế và cân bằng quyền lực, một Viện Nguyên lão, quyền phủ quyết và luật thành văn: những người soạn Hiến pháp Hoa Kỳ đã nghiên cứu Cộng hòa La Mã.</p>`,
    cam: { target: [ST.gov + 1, 0.6, -0.6], az: 0, el: 30, dist: 40 }, lit: 'consuls', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'gov',
    fig: "Viên chấp chính, Viện Nguyên lão, hộ dân quan và Luật Mười hai Bảng",
  },
  {
    kicker: '8.2', title: "Roma mở rộng", sub: "các cuộc Chiến tranh Punic",
    body: `
      <p class="lede">Đến ${yr(M.PUNIC[0][0])}, Roma cai trị phần lớn nước Ý. Roma biến các dân tộc bại trận thành đồng minh, và đôi khi thành công dân, và đội quân gồm các công dân-binh sĩ được huấn luyện của họ, các <b>quân đoàn</b>, liên tục chiến thắng.</p>
      <p>Đối thủ lớn của Roma là <b>Carthage</b>, một thành phố thương mại ở Bắc Phi. Hai bên đánh nhau trong ba <b>cuộc Chiến tranh Punic</b>:</p>
      <ul class="rules">
        <li>${span(...M.PUNIC[0])}: Roma xây dựng hải quân và giành được đảo Sicily.</li>
        <li>${span(...M.PUNIC[1])}: tướng Carthage là <b>Hannibal</b> dẫn quân từ Tây Ban Nha vượt dãy Alps cùng voi chiến, như trong hình, và đè bẹp quân La Mã ở Cannae năm ${yr(-216)}. Nhưng Roma không bỏ cuộc. Một đội quân La Mã tấn công chính Carthage, và Scipio đánh bại Hannibal ở Zama năm ${yr(-202)}.</li>
        <li>${span(...M.PUNIC[2])}: Roma phá hủy hoàn toàn Carthage.</li>
      </ul>
      <p>Trong cùng những năm đó, Roma chinh phục Hy Lạp và phần lớn Tây Ban Nha. Của cải và các tù binh bị nô dịch đổ về, nhưng những nông dân nhỏ mất đất vào tay các chủ đất giàu, và khoảng cách giữa người giàu và người nghèo tăng lên.</p>`,
    cam: { target: camAt('map', 8, 41), az: 0, el: 62, dist: 40 }, lit: 'hannibal', look: { hannibal: 1, paul: 0, emp: 0 }, scene: 'hannibal',
    fig: "Hannibal vượt dãy Alps",
  },
  {
    kicker: '8.3', title: "Từ cộng hòa đến đế quốc", sub: "Julius Caesar và Augustus",
    body: `
      <p class="lede">Trong thế kỉ thứ nhất BCE, các tướng La Mã cùng những đội quân trung thành với họ đã đánh các cuộc nội chiến để giành quyền lực.</p>
      <ul class="rules">
        <li><b>Julius Caesar</b> chinh phục xứ Gaul (nước Pháp ngày nay) và năm ${yr(M.GOV.rubicon)} dẫn quân vượt sông Rubicon vào nước Ý, mở đầu một cuộc nội chiến. Ông thắng và được phong làm nhà độc tài trọn đời.</li>
        <li>Các nguyên lão lo sợ ông sẽ tự xưng vua đã đâm chết ông vào ngày 15 tháng Ba năm ${yr(M.GOV.caesar)}, ngày Ides của tháng Ba.</li>
        <li>Người thừa kế được ông nhận làm con nuôi, Octavian, đánh bại các đối thủ của mình là Mark Antony và Cleopatra ở Actium năm ${yr(M.GOV.actium)}. Năm ${yr(M.GOV.augustus[0])}, Viện Nguyên lão trao cho ông danh hiệu <b>Augustus</b>, “người đáng tôn kính”.</li>
      </ul>
      <p>Augustus giữ lại Viện Nguyên lão và các viên chấp chính, nhưng ông kiểm soát quân đội và đưa ra các quyết định: ông là <b>hoàng đế</b> đầu tiên của Roma. Ông cai trị đến năm ${yr(M.GOV.augustus[1])}. Hình cho thấy sự thay đổi: các chức vụ cũ vẫn còn, nhưng một người đứng trên tất cả.</p>`,
    cam: { target: [ST.gov, 1.0, -1.2], az: 0, el: 30, dist: 40 }, lit: 'emperor', look: { hannibal: 0, paul: 0, emp: 1 }, scene: 'emp',
    fig: "Một người đứng trên nền Cộng hòa",
  },
  {
    kicker: '8.4', title: "Hòa bình La Mã", sub: "đường sá, cầu máng và vòm cuốn",
    body: `
      <p class="lede">Từ Augustus đến khi hoàng đế Marcus Aurelius qua đời, khoảng ${span(...M.ENG.pax)}, đế quốc có khoảng 200 năm hòa bình và trật tự, gọi là <b>Pax Romana</b> (“Hòa bình La Mã”). Thương mại phát triển, và một hệ thống luật cùng một loại tiền tệ gắn kết đế quốc lại với nhau.</p>
      <ul class="rules">
        <li><b>Đường sá</b>: khoảng ${k(M.ENG.roads)} km đường chính, xây theo từng lớp, nối liền đế quốc, chở quân đội, thương nhân và tin tức.</li>
        <li><b>Cầu máng</b>: các máng đá và cầu dẫn nước xuống dốc, nhờ trọng lực, từ suối và sông đến các thành phố. ${M.ENG.aqueducts} phục vụ thành phố Roma.</li>
        <li><b>Vòm cuốn</b> chịu được tải nặng: các viên đá hình nêm ép vào nhau, được khóa chặt bằng <b>đá đỉnh</b> ở trên cùng, như trong hình. Vòm cuốn, mái vòm và mái hầm giúp người La Mã xây những công trình khổng lồ, với <b>bê tông</b> La Mã rất bền.</li>
        <li><b>Đấu trường Colosseum</b>, khánh thành năm ${yr(M.ENG.colosseum)}, chứa khoảng ${k(M.ENG.crowd)} người. Mái vòm bê tông của <b>đền Pantheon</b>, rộng khoảng ${M.ENG.pantheon} m, vẫn còn đứng vững.</li>
      </ul>
      <p>Ngôn ngữ của Roma, <b>tiếng Latin</b>, phát triển thành tiếng Ý, tiếng Tây Ban Nha, tiếng Pháp, tiếng Bồ Đào Nha và tiếng Romania, và cho tiếng Anh hàng nghìn từ.</p>`,
    cam: { target: [ST.eng - 1.5, 1.6, 0.8], az: 0, el: 22, dist: 46 }, lit: 'keystone', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'eng',
    fig: "Vòm cuốn, cầu máng và đường sá",
  },
  {
    kicker: '8.5', title: "Sự trỗi dậy của Kitô giáo", sub: "từ xứ Judea ra khắp đế quốc",
    body: `
      <p class="lede">Kitô giáo bắt đầu với <b>Giêsu</b> người Nazareth, một thầy giảng người Do Thái ở tỉnh Judea thuộc La Mã. Ông dạy về tình yêu đối với Thiên Chúa và đối với người lân cận, và về sự tha thứ. Khoảng ${yr(M.FAITH.jesus[1])}, viên thống đốc La Mã đã đóng đinh ông trên thập giá. Các môn đồ của ông tin rằng ông đã sống lại từ cõi chết và là Đấng Messiah, hay Đức Kitô.</p>
      <ul class="rules">
        <li>Sứ đồ <b>Phao-lô</b> đi khắp miền đông của đế quốc, khoảng ${span(...M.PAUL.years)}, lập các giáo hội và viết thư cho họ, rồi bị đưa đến Roma làm tù nhân. Những con đường La Mã và nền hòa bình đã khiến những chuyến đi này trở nên khả thi.</li>
        <li>Vì các tín đồ Kitô giáo không chịu thờ các vị thần La Mã hay hoàng đế, một số hoàng đế đã bách hại họ, bắt đầu từ Nero năm ${yr(M.FAITH.nero)}.</li>
        <li>Hoàng đế <b>Constantine</b> trở thành tín đồ Kitô giáo. <b>Sắc lệnh Milan</b> (${yr(M.FAITH.milan)}) của ông cho phép các tín đồ Kitô giáo tự do thờ phượng. Năm ${yr(M.FAITH.official)}, Kitô giáo trở thành tôn giáo chính thức của đế quốc.</li>
      </ul>
      <p>Giáo hội tự tổ chức giống như đế quốc, với giám mục của Roma, về sau được gọi là <b>giáo hoàng</b>, là người lãnh đạo ở phương Tây.</p>`,
    cam: { target: camAt('map', 25, 37.5), az: 0, el: 62, dist: 42 }, lit: 'paul', look: { hannibal: 0, paul: 1, emp: 0 }, scene: 'paul',
    fig: "Các chuyến đi của Phao-lô",
  },
  {
    kicker: '8.6', title: "Sự sụp đổ của La Mã, và Byzantium", sub: "phương Tây sụp đổ; phương Đông tiếp tục",
    body: `
      <p class="lede">Sau ${M.ENG.pax[1]} CE, đế quốc suy yếu. Trong một cuộc khủng hoảng (${span(...M.FALL.crisis)}), hơn 20 hoàng đế đã cai trị trong khoảng 50 năm, hầu hết bị giết.</p>
      <ul class="rules">
        <li><b>Bên trong</b>: giá cả tăng, thuế nặng, quan chức tham nhũng, và một đế quốc quá lớn để bảo vệ.</li>
        <li><b>Bên ngoài</b>: các dân tộc German như người Goth và người Vandal, bị người Hung từ châu Á đẩy tới, vượt qua biên giới.</li>
      </ul>
      <p>Constantine xây một kinh đô mới, <b>Constantinople</b>, được khánh thành năm ${yr(M.FALL.constantinople)}. Năm ${yr(M.FALL.split)}, đế quốc chia đôi vĩnh viễn thành tây và đông. Người Visigoth cướp phá Roma năm ${yr(M.FALL.sacks[0])} và người Vandal năm ${yr(M.FALL.sacks[1])}. Năm ${yr(M.FALL.end)}, một vị tướng German phế truất vị hoàng đế cuối cùng của phương Tây: các nhà sử học thường gọi đây là <b>sự sụp đổ của La Mã</b>.</p>
      <p>Đế quốc phương Đông, về sau được gọi là <b>Đế quốc Byzantine</b>, tồn tại thêm gần 1,000 năm nữa, cho đến ${M.FALL.last} CE. Hoàng đế <b>Justinian</b> của nó (trị vì ${span(...M.FALL.justinian)}) giành lại nước Ý và Bắc Phi, xây nhà thờ lớn Hagia Sophia, và cho tập hợp luật của Roma thành <b>Bộ luật Justinian</b>, nền tảng của luật pháp ở phần lớn châu Âu ngày nay.</p>`,
    cam: { target: camAt('fall', 18, 40), az: 0, el: 62, dist: 64 }, lit: 'east', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'fall',
    fig: "Tây và đông",
  },
];

export const PLATES = {
  mapland: { text: "Thế giới Địa Trung Hải, với nước Ý ở trung tâm.", facts: () => [] },
  rome: { text: "Vùng đất do Roma cai trị, mở rộng theo năm tháng.", facts: s => { const y = M.growYear(s.c); return [['year', yr(y)], ["Roma là", M.eraOf(y) === 'kings' ? "do các vị vua cai trị" : `a ${M.eraOf(y).toLowerCase()}`]]; } },
  hannibal: { text: "Cuộc hành quân của Hannibal từ Tây Ban Nha, qua dãy Alps, vào nước Ý.", facts: () => [["lên đường", yr(M.HANNIBAL.from)], ["Cannae", yr(-216)]] },
  paul: { text: "Các chuyến đi của Phao-lô, và chuyến đi đến Roma làm tù nhân của ông.", facts: () => [['journeys', `about ${span(...M.PAUL.years)}`]] },
  places: { text: "Các thành phố và chiến trường của trang này.", facts: () => [] },
  consuls: { text: "Hai viên chấp chính, được bầu mỗi năm để lãnh đạo chính quyền và quân đội. Mỗi người có thể phủ quyết người kia.", facts: () => [['consuls', `${M.GOV.consuls}`], ['term', `${M.GOV.term} year`]] },
  senate: { text: "Viện Nguyên lão: khoảng 300 thành viên, phục vụ suốt đời, cố vấn cho các viên chấp chính và kiểm soát chi tiêu.", facts: () => [['members', `about ${M.SENATE}`]] },
  people: { text: "Các công dân: quý tộc patricius và bình dân plebs, bỏ phiếu trong các hội nghị.", facts: () => [] },
  tribunes: { text: "Các hộ dân quan, do bình dân bầu ra để bảo vệ họ, có quyền phủ quyết.", facts: () => [['from', yr(M.TRIBUNES)]] },
  tables: { text: "Luật Mười hai Bảng: những điều luật thành văn đầu tiên của Roma, được dựng ở Quảng trường Forum cho mọi người xem.", facts: s => [['written', `about ${yr(M.TABLES)}`], ["bảng được hiển thị", `${M.TABLET(s.c) + 1} trên 12`]] },
  emperor: { text: "Hoàng đế: từ Augustus trở đi, một người nắm quyền lực thực sự.", facts: () => [["Augustus", span(...M.GOV.augustus)]] },
  arch: { text: "Một vòm cuốn: các viên đá hình nêm đẩy vào nhau và truyền trọng lượng xuống các trụ.", facts: s => [['now', M.archStep(s.c)]] },
  keystone: { text: "Đá đỉnh, được đặt sau cùng ở trên cao, khóa chặt vòm cuốn để nó đứng vững mà không cần khung.", facts: () => [] },
  frame: { text: "Một khung gỗ giữ các viên đá cho đến khi đá đỉnh được đặt vào.", facts: () => [] },
  aqueduct: { text: "Một cầu máng: các vòm cuốn đỡ một máng dẫn nước dốc nhẹ xuống một thành phố.", facts: () => [["các cầu máng dẫn đến Roma", `${M.ENG.aqueducts}`]] },
  water: { text: "Nước chảy chỉ nhờ trọng lực, xuống dốc suốt đường đi.", facts: () => [] },
  road: { text: "Một con đường La Mã theo từng lớp: đất nén, đá lớn, sỏi và vôi, và đá lát ở trên cùng.", facts: () => [["đường chính", `khoảng ${k(M.ENG.roads)} km`]] },
  fallland: { text: "Đế quốc bị chia đôi, từ năm 395 CE.", facts: () => [] },
  west: { text: "Đế quốc Tây La Mã, bị các dân tộc German tràn qua vào những năm 400 CE.", facts: s => { const y = M.fallYear(s.c); return [['year', yr(y)], ['latest', M.fallEvent(y)]]; } },
  east: { text: "Đế quốc Đông La Mã, hay Byzantine, cai trị từ Constantinople.", facts: s => { const y = M.fallYear(s.c); return [['year', yr(y)], ["tồn tại đến", `${M.FALL.last} CE`]]; } },
  capitals: { text: "Roma, và Constantinople, kinh đô mới ở phía đông.", facts: () => [["Constantinople được khánh thành", yr(M.FALL.constantinople)]] },
};
