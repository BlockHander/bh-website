// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const ev = (es, y) => { let e = null; for (const x of es) if (x[0] <= y) e = x; return e; };

export const PAGES = [
  {
    kicker: "Chương 9", title: "Hồi giáo, châu Phi và châu Mỹ", sub: "khoảng 600–1500 CN",
    body: `
      <p class="lede">Trong khi đế quốc phía tây của La Mã vỡ thành từng mảnh, những nền văn minh lớn trỗi dậy ở nơi khác: một đức tin và đế quốc mới ở Tây Nam Á, các đế quốc thương mại ở Tây Phi, và những thành phố bằng đá ở châu Mỹ.</p>
      <p>Vào ${M.MUHAMMAD.hijra} CN, một thương nhân tên Muhammad rời Mecca đến Medina cùng những người theo ông. Trong khoảng một thế kỉ, các vùng đất từ Tây Ban Nha đến Ấn Độ nằm dưới sự cai trị của người Hồi giáo, và tôn giáo mà ông dạy, <b>Hồi giáo</b>, lan ra khắp những nơi đó. Ở Tây Phi, các vua của <b>Ghana</b> và <b>Mali</b> trở nên giàu có nhờ vàng chở qua Sahara. Ở châu Mỹ, người <b>Maya</b>, <b>Aztec</b> và <b>Inca</b> xây các thành phố, đường sá và lịch mà hoàn toàn không tiếp xúc với châu Phi, châu Á hay châu Âu.</p>
      <p>Hình cho thấy các vùng đất dưới sự cai trị của người Hồi giáo khi năm tháng trôi, vào ${red('red')}, từ Ả Rập năm ${M.MUHAMMAD.died} đến Tây Ban Nha và Trung Á vào ${M.SPREAD[2].y}.</p>`,
    cam: { target: camAt('islam', 30, 28), az: 0, el: 62, dist: 84 }, lit: 'rule', look: { mali: 0 }, scene: 'islam',
    fig: "Sự cai trị của người Hồi giáo lan từ Ả Rập",
  },
  {
    kicker: '9.1', title: "Sự trỗi dậy của Hồi giáo", sub: "Muhammad và Năm Trụ cột",
    body: `
      <p class="lede">Muhammad sinh ra ở Mecca, một thị trấn buôn bán ở Ả Rập, khoảng ${M.MUHAMMAD.born} CN. Người Hồi giáo tin rằng từ khoảng ${M.MUHAMMAD.first}, Thượng đế gửi cho ông những thông điệp qua thiên thần Gabriel. Những thông điệp này sau đó được ghi lại thành <b>Kinh Qur’an</b>, cuốn sách thiêng liêng của Hồi giáo.</p>
      <p>Muhammad dạy rằng chỉ có một Thượng đế (Allah, từ tiếng Ả Rập chỉ Thượng đế). Nhiều nhà lãnh đạo Mecca, những người kiếm tiền từ khách hành hương đến thờ các vị thần của thành phố, quay lưng lại với ông. Năm ${M.MUHAMMAD.hijra}, ông và những người theo ông dời đến Medina. Cuộc hành trình này, <b>Hijra</b>, đánh dấu năm 1 của lịch Hồi giáo. Đến ${M.MUHAMMAD.mecca}, Muhammad đã trở về Mecca, và khi ông mất năm ${M.MUHAMMAD.died}, phần lớn Ả Rập theo đạo Hồi.</p>
      <p>Hồi giáo có chung nhiều nhà tiên tri với Do Thái giáo và Cơ đốc giáo, trong đó có Abraham, Moses và Jesus. Các thực hành của nó được tóm tắt trong <b>Năm Trụ cột</b>:</p>
      <table class="data">
        ${M.PILLARS.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>`,
    cam: { target: camAt('islam', 40, 23), az: 0, el: 64, dist: 26 }, lit: 'hijra', look: { mali: 0 }, scene: 'islam',
    fig: "Từ Mecca đến Medina, 622",
  },
  {
    kicker: '9.2', title: "Các vương triều Hồi giáo", sub: "một đế quốc của nhiều dân tộc",
    body: `
      <p class="lede">Sau khi Muhammad qua đời, những người theo ông chọn ra các nhà lãnh đạo gọi là <b>caliph</b> (“người kế vị”). Quân đội Ả Rập nhanh chóng chiếm Syria, Iraq, Ai Cập và Ba Tư từ tay các đế quốc Byzantine và Ba Tư đã suy yếu.</p>
      <ul class="rules">
        <li>Bất đồng về việc ai nên lãnh đạo đã chia người Hồi giáo thành <b>Sunni</b> và <b>Shia</b>, hai nhánh chính của đạo Hồi ngày nay.</li>
        <li>Các caliph <b>Umayyad</b> cai trị từ Damascus. Đến ${M.SPREAD[2].y}, đế quốc của họ trải dài từ Tây Ban Nha đến sông Indus.</li>
        <li>Năm ${M.ABBASID.from}, triều đại <b>Abbasid</b> lên nắm quyền và xây một kinh đô mới là <b>Baghdad</b>, vào năm ${M.ABBASID.baghdad}. Các học giả ở đó, tại những nơi như Ngôi nhà Trí tuệ, đã dịch sách Hy Lạp, Ba Tư và Ấn Độ rồi bổ sung thêm kiến thức mới.</li>
        <li>Nhà toán học ${M.KHWARIZMI} đã viết cuốn sách đem lại cho chúng ta từ <b>đại số</b>, và các học giả Hồi giáo đã truyền bá những chữ số Ấn Độ mà ta gọi là chữ số Ả Rập.</li>
      </ul>
      <p>Hầu hết những người bị chinh phục được giữ tôn giáo của mình. Người Cơ Đốc giáo và người Do Thái, là “những người có Kinh sách”, nộp một loại thuế đặc biệt thay cho việc đi lính. Theo thời gian, nhiều người đã cải đạo, và tiếng Ả Rập trở thành ngôn ngữ của học thuật.</p>`,
    cam: { target: camAt('islam', 30, 28), az: 0, el: 62, dist: 84 }, lit: 'wisdom', look: { mali: 0 }, scene: 'islam',
    fig: "Từ Tây Ban Nha đến sông Indus",
  },
  {
    kicker: '9.3', title: "Vàng và muối", sub: "buôn bán qua sa mạc Sahara",
    body: `
      <p class="lede">Sahara là sa mạc nóng lớn nhất thế giới. Các đoàn lạc đà vượt qua sa mạc để buôn bán giữa Bắc Phi và Tây Phi.</p>
      <p>Tây Phi có ${red('gold')}, nhưng ít muối. Sahara có ${blue('salt')}, thứ mà người dân ở miền nam nóng bức cần để giữ sức khỏe và để thức ăn không bị hỏng. Các thương nhân gặp nhau ở giữa, và vàng đi về phía bắc trong khi muối đi về phía nam, như trong hình.</p>
      <p>Vương quốc <b>Ghana</b> (không phải nước Ghana ngày nay) trở nên giàu có nhờ đánh thuế việc buôn bán này. Các vua của Ghana kiểm soát việc buôn vàng và thu thuế trên mỗi chuyến muối đi vào. Các nhà văn Ả Rập gọi đây là “xứ sở của vàng”.</p>
      <p>Các thương nhân cũng mang theo các ý tưởng. Những thương nhân Hồi giáo đã đưa đạo Hồi đến các thị trấn buôn bán của Tây Phi, và nhiều vị vua cùng dân thị trấn đã trở thành người Hồi giáo.</p>`,
    cam: { target: camAt('sahara', -2, 22), az: 0, el: 62, dist: 52 }, lit: 'caravan', look: { mali: 0 }, scene: 'sahara',
    fig: "Vàng đi bắc, muối đi nam",
  },
  {
    kicker: '9.4', title: "Đế quốc Mali", sub: "Sundiata và Mansa Musa",
    body: `
      <p class="lede">Khi Ghana suy tàn, một đế quốc mới trỗi dậy dọc sông Niger. Khoảng ${M.MALI.from}, một nhà lãnh đạo tên là <b>Sundiata</b> lập nên đế quốc <b>Mali</b>. Đế quốc này kiểm soát các mỏ vàng và các thị trấn buôn bán, và trở nên rộng lớn hơn Ghana.</p>
      <p>Vị vua nổi tiếng nhất của Mali, <b>Mansa Musa</b>, là một người Hồi giáo. Năm ${M.MUSA.hajj}, ông hành hương đến Mecca cùng hàng nghìn người và lạc đà chở vàng. Ông tặng nhiều vàng ở Cairo đến mức giá vàng ở đó giảm trong nhiều năm. Các nhà vẽ bản đồ ở châu Âu bắt đầu vẽ Mali lên bản đồ của họ.</p>
      <p>Mansa Musa mang về các học giả và kiến trúc sư. Ở <b>Timbuktu</b>, ông cho xây một nhà thờ Hồi giáo lớn, hoàn thành khoảng ${M.MUSA.mosque}, và thành phố trở thành trung tâm học thuật Hồi giáo, với những thư viện sách chép tay.</p>
      <p>Trong hình, ${red('red')} Mali lan rộng ra từ vùng trung tâm của nó, rồi Mansa Musa lên đường đến Mecca.</p>`,
    cam: { target: camAt('sahara', 10, 21), az: 0, el: 62, dist: 70 }, lit: 'musa', look: { mali: 1 }, scene: 'mali',
    fig: "Mali và con đường đến Mecca",
  },
  {
    kicker: '9.5', title: "Người Maya", sub: "các thành bang của rừng mưa",
    body: `
      <p class="lede">Người Maya sống ở vùng ngày nay là miền nam Mexico và Guatemala. Các thành phố của họ ở thời kì hưng thịnh nhất trong <b>thời kì Cổ điển</b>, khoảng ${M.MAYA.from} đến ${M.MAYA.classicEnd} CE.</p>
      <ul class="rules">
        <li>Người Maya chưa bao giờ là một đế quốc thống nhất. Mỗi thành bang, như Tikal, có vua riêng, và các thành phố thường đánh nhau.</li>
        <li>Họ xây các <b>kim tự tháp</b> bằng đá với đền thờ ở trên đỉnh, cùng các sân chơi bóng và cung điện.</li>
        <li>Họ trồng ngô, đậu và bí, khai phá đất rừng làm ruộng, và làm ruộng nâng cao và ruộng bậc thang.</li>
        <li>Các thầy tu của họ nghiên cứu bầu trời. Họ làm ra những <b>lịch</b> chính xác và dùng một kí hiệu cho số <b>không</b>.</li>
        <li>Họ có một hệ thống chữ viết hoàn chỉnh gồm các <b>kí tự hình</b>, khắc trên các tượng đài đá và vẽ trong sách.</li>
      </ul>
      <p>Sau khoảng ${M.MAYA.classicEnd}, người ta rời bỏ các thành phố lớn ở phía nam, có lẽ vì hạn hán, chiến tranh và thiếu đất canh tác. Các thành phố Maya ở phía bắc vẫn tiếp tục tồn tại, và hàng triệu người Maya vẫn sống trong vùng này ngày nay.</p>`,
    cam: { target: camAt('am', -92, 17), az: 0, el: 62, dist: 34 }, lit: 'maya', look: { mali: 0 }, scene: 'am',
    fig: "Người Maya",
  },
  {
    kicker: '9.6', title: "Người Aztec", sub: "một thành phố trong hồ",
    body: `
      <p class="lede">Người Mexica, sau này được gọi là Aztec, đến Thung lũng Mexico như những người lang thang nghèo khó. Khoảng ${M.AZTEC.founded}, họ lập nên <b>Tenochtitlan</b> trên một hòn đảo ở hồ Texcoco.</p>
      <p>Họ tạo thêm đất bằng cách xây các <b>chinampa</b>: những mảnh đất bùn lấy từ đáy hồ, được giữ chắc bằng hàng rào và cây, như trong hình. Những cánh đồng này rất màu mỡ và có thể thu hoạch nhiều lần trong một năm. Các con đường đắp cao nối hòn đảo với bờ hồ.</p>
      <p>Năm ${M.AZTEC.alliance}, người Mexica lập Liên minh Ba thành phố với hai thành phố khác và bắt đầu chinh phục các nước láng giềng. Các dân tộc bị chinh phục phải gửi <b>cống phẩm</b>: lương thực, vải, lông chim, vàng và tù binh để tế thần. Đến ${M.AZTEC.height}, Tenochtitlan là một trong những thành phố lớn nhất thế giới.</p>
      <p>Năm đó, người Tây Ban Nha dưới quyền Hernán Cortés đến. Nhờ sự giúp đỡ của các dân tộc căm ghét ách cai trị của người Aztec, và nhờ các bệnh dịch như bệnh đậu mùa, họ đã chiếm Tenochtitlan vào năm ${M.AZTEC.fall}.</p>`,
    cam: { target: [ST.city, 0, 0.6], az: 0, el: 44, dist: 30 }, lit: 'chinampas', look: { mali: 0 }, scene: 'city',
    fig: "Tenochtitlan và các chinampa của nó",
  },
  {
    kicker: '9.7', title: "Người Inca", sub: "một đế quốc trên dãy Andes",
    body: `
      <p class="lede">Người Inca bắt đầu là một vương quốc nhỏ quanh <b>Cuzco</b>, trên cao trong dãy núi Andes. Từ ${M.INCA.pachacuti}, vua <b>Pachacuti</b>, con trai và cháu nội của ông đã chinh phục một đế quốc trải dài khoảng 4,000 km dọc miền tây Nam Mỹ.</p>
      <ul class="rules">
        <li>Một mạng lưới ${red('roads')}, tổng cộng khoảng ${M.INCA.roadKm.toLocaleString('en-US')} km, băng qua núi và sa mạc, với cầu dây, kho chứa và những người chạy tiếp sức mang tin.</li>
        <li>Người Inca không có chữ viết. Các quan chức ghi chép bằng <b>quipu</b>, những sợi dây thắt nút mà phần lớn các nút biểu thị số.</li>
        <li>Nông dân khai phá các <b>ruộng bậc thang</b> trên sườn núi dốc để trồng khoai tây và ngô.</li>
        <li>Thay vì nộp thuế bằng tiền, người dân phải làm việc cho nhà nước, gọi là <b>mit’a</b>: xây đường, cày cấy đất của nhà nước hoặc đi lính.</li>
      </ul>
      <p>Năm ${M.INCA.fall - 1}, người Tây Ban Nha dưới quyền Francisco Pizarro đến trong lúc có nội chiến giữa hai anh em đều đòi ngai vàng. Đến ${M.INCA.fall}, họ đã bắt và giết vua Inca và chiếm Cuzco.</p>`,
    cam: { target: camAt('am', -86, 0), az: 0, el: 62, dist: 82 }, lit: 'road', look: { mali: 0 }, scene: 'am',
    fig: "Ba nền văn minh của châu Mỹ",
  },
];

export const PLATES = {
  islamland: { text: "Tây Nam Á, Bắc Phi và nam Âu, nơi các caliphate đầu tiên cai trị.", facts: () => [] },
  rule: { text: "Các vùng đất dưới sự cai trị của người Hồi giáo vào năm được hiển thị.", facts: s => { const e = M.islEvent(s.c); return [['year', `${Math.round(M.islYear(s.c))} CE`], ['latest', e ? e[1] : "trước khải thị đầu tiên của Muhammad"]]; } },
  hijra: { text: "Hijra: Muhammad và những người theo ông chuyển từ Mecca đến Medina. Sự kiện này mở đầu cho lịch Hồi giáo.", facts: () => [['year', `${M.MUHAMMAD.hijra} CE`]] },
  cities: { text: "Mecca và Medina, các thành phố thánh của đạo Hồi; Damascus và Baghdad, kinh đô của các caliph; Córdoba ở Tây Ban Nha thời Hồi giáo.", facts: () => [["Baghdad được lập nên", `${M.ABBASID.baghdad} CE`]] },
  wisdom: { text: "Sách ở Baghdad: các học giả dịch các tác phẩm khoa học của Hy Lạp, Ba Tư và Ấn Độ rồi viết thêm những tác phẩm mới.", facts: () => [["Triều Abbasid từ", `${M.ABBASID.from} CE`]] },
  saharaland: { text: "Bắc Phi và Tây Phi, với sa mạc Sahara nằm giữa.", facts: () => [] },
  ghana: { text: "Ghana: một đế quốc trở nên giàu có nhờ đánh thuế việc buôn bán vàng và muối.", facts: () => [['capital', "có lẽ là Koumbi Saleh"]] },
  mali: { text: "Mali: do Sundiata lập nên, cai trị các mỏ vàng và các thị trấn buôn bán dọc sông Niger.", facts: s => [['year', `${Math.round(M.maliYear(s.c))} CE`]] },
  caravan: { text: "Con đường của các đoàn lạc đà băng qua Sahara, từ Sijilmasa đến các mỏ muối ở Taghaza rồi đến Timbuktu.", facts: () => [] },
  gold: { text: "Vàng từ các mỏ ở Tây Phi, được chở lên phía bắc đến Bắc Phi rồi sang châu Âu.", facts: () => [] },
  salt: { text: "Muối từ Taghaza, được chở xuống phía nam, nơi muối khan hiếm và cần thiết.", facts: () => [] },
  places: { text: "Các thị trấn ở hai đầu của những tuyến đường lạc đà.", facts: () => [] },
  musa: { text: "Chuyến hành hương của Mansa Musa đến Mecca, qua Cairo.", facts: () => [['year', `${M.MUSA.hajj}`], ['reign', `khoảng ${M.MUSA.reign[0]}–${M.MUSA.reign[1]}`]] },
  amland: { text: "Mesoamerica và Nam Mỹ.", facts: () => [] },
  maya: { text: "Các thành bang của người Maya.", facts: () => [["Thời kì Cổ điển", `khoảng ${M.MAYA.from}–${M.MAYA.classicEnd} SCN`]] },
  aztec: { text: "Đế quốc Aztec, cai trị từ Tenochtitlan.", facts: () => [["Liên minh Ba bên", `${M.AZTEC.alliance}`], ['fell', `${M.AZTEC.fall}`]] },
  inca: { text: "Đế quốc Inca, cai trị từ Cuzco.", facts: () => [["các cuộc chinh phục bắt đầu", `${M.INCA.pachacuti}`], ['fell', `${M.INCA.fall}`]] },
  road: { text: "Con đường Inca dọc dãy Andes, trục chính của một mạng lưới lớn hơn nhiều.", facts: () => [["tổng số đường", `khoảng ${M.INCA.roadKm.toLocaleString('en-US')} km`]] },
  amcities: { text: "Ba kinh đô: Tikal, Tenochtitlan và Cuzco.", facts: s => { const e = ev(M.AM_EVENTS, M.amYear(s.c)); return [['year', `${Math.round(M.amYear(s.c))} CE`], ['latest', e ? e[1] : '']]; } },
  lake: { text: "Hồ Texcoco, hồ nông bao quanh Tenochtitlan.", facts: () => [] },
  island: { text: "Tenochtitlan, được nối với bờ hồ bằng các con đường đắp cao.", facts: () => [['founded', `about ${M.AZTEC.founded}`]] },
  templo: { text: "Đại Đền ở trung tâm thành phố: một kim tự tháp có hai điện thờ trên đỉnh.", facts: () => [] },
  chinampas: { text: "Chinampa: những mảnh đất bùn màu mỡ được xây lấn ra hồ, dùng để trồng ngô, đậu và bí.", facts: s => [['now', M.cityStep(s.c)]] },
};
