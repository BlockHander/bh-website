// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const pct = x => `${Math.round(x * 100)}%`;

export const PAGES = [
  {
    kicker: "Chương 11", title: "châu Âu và Nhật Bản thời trung cổ", sub: "khoảng 500–1350 CE",
    body: `
      <p class="lede">Sau khi Đế quốc Tây La Mã sụp đổ năm 476, châu Âu vỡ ra thành nhiều vương quốc nhỏ. Một nghìn năm tiếp theo được gọi là <b>Trung Cổ</b>, hay thời kì trung đại: khoảng thời gian giữa La Mã cổ đại và thế giới hiện đại.</p>
      <p>Không có chính quyền trung ương mạnh, người châu Âu xây dựng một trật tự mới dựa trên đất đai và lòng trung thành, gọi là <b>chế độ phong kiến</b>, và Giáo hội Kitô giáo trở thành tổ chức duy nhất vươn tới mọi nơi. Ở phía bên kia của lục địa Á–Âu, Nhật Bản vay mượn ý tưởng từ Trung Quốc và Triều Tiên rồi xây dựng xã hội riêng gồm thiên hoàng, shogun và samurai, giống một cách đáng kinh ngạc với các lãnh chúa và hiệp sĩ của châu Âu.</p>
      <p>Hình cho thấy châu Âu khi vua người Frank là <b>Charlemagne</b> xây dựng một đế quốc vào năm ${red('red')} từ kinh đô Aachen, và khi đế quốc ấy chia rẽ sau khi ông qua đời.</p>`,
    cam: { target: camAt('eu', 12, 48), az: 0, el: 62, dist: 58 }, lit: 'empire', look: { plague: 0, jp: 0 }, scene: 'eu',
    fig: "Đế quốc của Charlemagne",
  },
  {
    kicker: '11.1', title: "Châu Âu sau thời La Mã", sub: "Đế quốc của Charlemagne",
    body: `
      <p class="lede">Các dân tộc German lập nên những vương quốc trên vùng đất La Mã cũ. Mạnh nhất là người <b>Frank</b>, ở nơi ngày nay là Pháp và Đức.</p>
      <p><b>Charlemagne</b> trở thành vua của người Frank vào năm ${M.CHARLES.king}. Ông chinh phục phần lớn Tây Âu và truyền bá Kitô giáo đến đâu ông đi qua đó. Vào ngày Giáng sinh năm ${M.CHARLES.crowned}, Giáo hoàng Leo III trao vương miện hoàng đế cho ông ở Roma: lần đầu tiên kể từ khi La Mã sụp đổ, Tây Âu có một hoàng đế, và một giáo hoàng đã trao vương miện cho ông.</p>
      <ul class="rules">
        <li>Ông cử các quan chức đến kiểm tra những quý tộc cai quản đất đai thay ông.</li>
        <li>Ông lập trường học và cho các tu sĩ chép lại sách cổ, nên nhiều tri thức cổ đại còn được giữ lại.</li>
      </ul>
      <p>Sau khi ông qua đời năm ${M.CHARLES.died}, đế quốc của ông không tồn tại lâu. Theo Hiệp ước Verdun năm ${M.CHARLES.verdun}, ba người cháu nội của ông chia nhau đế quốc: ${M.VERDUN.map(([n, , p]) => p === 'red' ? red(n) : p === 'blue' ? blue(n) : `${n} (gray)`).join(', ')}. Tây Francia và Đông Francia, theo thời gian, phát triển thành nước Pháp và nước Đức. Trong khi đó, những kẻ cướp biển Viking từ Scandinavia tấn công các vùng ven biển và ven sông, và người dân tìm đến các lãnh chúa địa phương để được bảo vệ.</p>`,
    cam: { target: camAt('eu', 7, 47), az: 0, el: 62, dist: 44 }, lit: 'verdun', look: { plague: 0, jp: 0 }, scene: 'eu',
    fig: "Hiệp ước Verdun chia đế quốc",
  },
  {
    kicker: '11.2', title: "Chế độ phong kiến", sub: "đất đổi lấy lòng trung thành",
    body: `
      <p class="lede"><b>Chế độ phong kiến</b> là một hệ thống trao đổi: đất đổi lấy lòng trung thành và nghĩa vụ quân sự.</p>
      <table class="data">
        <tr><th>cấp bậc</th><th>vai trò</th></tr>
        ${M.RANKS.map(R => `<tr><td>${R.eu}</td><td>${R.euWhat}</td></tr>`).join('')}
      </table>
      <p>Người ban đất là <b>lãnh chúa</b>; người nhận đất là <b>chư hầu</b> của ông, và mảnh đất là <b>thái ấp</b>. Chư hầu thề trung thành và hứa chiến đấu cho lãnh chúa. Trong hình, ${red('fiefs')} đi xuống theo kim tự tháp và ${blue('service')} đi ngược lên.</p>
      <p>Các hiệp sĩ được rèn luyện từ nhỏ để chiến đấu trên lưng ngựa, và phải theo một bộ quy tắc danh dự gọi là <b>tinh thần hiệp sĩ</b>: dũng cảm, trung thành, bảo vệ Giáo hội và những người yếu thế.</p>`,
    cam: { target: [ST.feudal - 1.4, 2.2, 0], az: 0, el: 12, dist: 30 }, lit: 'fiefs', look: { plague: 0, jp: 0 }, scene: 'feudal',
    fig: "Thái ấp đi xuống, nghĩa vụ đi lên",
  },
  {
    kicker: '11.3', title: "Lãnh địa và Giáo hội", sub: "cuộc sống hằng ngày thời Trung Cổ",
    body: `
      <p class="lede">Hầu hết người dân châu Âu thời Trung Cổ là nông dân sống trong một <b>lãnh địa</b>: điền trang của một lãnh chúa, có nhà của ông, một ngôi làng, ruộng đồng, một cối xay và một nhà thờ.</p>
      <ul class="rules">
        <li>Nhiều nông dân là <b>nông nô</b>. Họ không phải nô lệ, nhưng không được rời lãnh địa nếu lãnh chúa không cho phép, và họ làm việc trên ruộng của lãnh chúa cũng như ruộng của mình.</li>
        <li>Theo <b>chế độ ba ruộng</b>, một ruộng được gieo vào mùa thu, một ruộng vào mùa xuân, và một ruộng bỏ hoang để nghỉ. Các ruộng luân phiên nhau mỗi năm, như trong hình, nên đất luôn màu mỡ.</li>
        <li>Lãnh địa tự làm ra hầu hết những thứ cần dùng. Có rất ít buôn bán và rất ít tiền.</li>
      </ul>
      <p><b>Giáo hội Công giáo La Mã</b> nằm ở trung tâm cuộc sống. Giáo hoàng ở Roma đứng đầu Giáo hội, và các linh mục làm lễ rửa tội, kết hôn và an táng cho người dân. Mọi người đều phải nộp cho Giáo hội một khoản <b>thuế thập phân</b>, một phần mười (${pct(M.TITHE)}) những gì họ làm ra. Các tu sĩ nam và nữ trong tu viện cầu nguyện, chăm sóc người bệnh và chép sách bằng tay.</p>`,
    cam: { target: [ST.manor - 0.5, 0, 0], az: 0, el: 42, dist: 34 }, lit: 'church', look: { plague: 0, jp: 0 }, scene: 'manor',
    fig: "Một lãnh địa và ba cánh đồng của nó",
  },
  {
    kicker: '11.4', title: "Các cuộc Thập tự chinh", sub: "chiến tranh giành Đất Thánh",
    body: `
      <p class="lede">Jerusalem là thành phố thiêng liêng đối với người Do Thái, người Kitô giáo và người Hồi giáo. Vào những năm 1000, người Thổ Seljuk, theo đạo Hồi, chiếm phần lớn Tây Nam Á và đe dọa Đế quốc Byzantine.</p>
      <p>Hoàng đế Byzantine xin giáo hoàng giúp đỡ. Năm ${M.CRUSADE.called}, tại Clermont ở Pháp, Giáo hoàng Urban II kêu gọi các tín đồ Kitô giáo giành lại Đất Thánh. Hàng nghìn người hưởng ứng. <b>Cuộc Thập tự chinh thứ nhất</b> này hành quân đến Constantinople, qua Anatolia và Antioch, rồi chiếm Jerusalem năm ${M.CRUSADE.jerusalem}, giết nhiều người dân ở đó.</p>
      <p>Các thập tự quân lập nên những ${red("Các quốc gia thập tự quân")} nhỏ dọc theo bờ biển. Các cuộc Thập tự chinh sau phần lớn thất bại: lãnh tụ Hồi giáo Saladin chiếm lại Jerusalem năm ${M.CRUSADE.saladin}.</p>
      <p>Các cuộc Thập tự chinh để lại sự ngờ vực lâu dài giữa người Kitô giáo và người Hồi giáo, cùng những cuộc tấn công vào các cộng đồng Do Thái ở châu Âu. Chúng cũng làm buôn bán phát triển: người châu Âu trở về và muốn có gia vị, đường và lụa từ phương Đông, và các thành phố cảng của Ý trở nên giàu có nhờ vận chuyển những thứ đó.</p>`,
    cam: { target: camAt('cru', 20, 39), az: 0, el: 62, dist: 62 }, lit: 'crusade', look: { plague: 0, jp: 0 }, scene: 'cru',
    fig: "Từ Clermont đến Jerusalem, 1095–1099",
  },
  {
    kicker: '11.5', title: "Đại Hiến chương Magna Carta và Cái chết Đen", sub: "giới hạn quyền lực của nhà vua; một trận dịch đã thay đổi châu Âu",
    body: `
      <p class="lede">Năm ${M.MAGNA}, các quý tộc Anh buộc Vua John chấp nhận <b>Magna Carta</b> (“Đại Hiến chương”). Văn kiện nói rằng nhà vua cũng phải tuân theo pháp luật: ông không được lấy tài sản hay tăng một số loại thuế nếu hội đồng không đồng ý, và những người tự do không thể bị bỏ tù nếu không có một phiên xét xử hợp pháp.</p>
      <p>Về sau, vào những năm 1200, các vua Anh bắt đầu triệu tập quý tộc và các thủ lĩnh thị trấn đến những cuộc họp, và những cuộc họp này trở thành <b>Nghị viện</b>. Đây là những bước đầu tiên hướng tới chính quyền bị giới hạn quyền lực.</p>
      <p>Rồi thảm họa ập đến. <b>Cái chết Đen</b>, một bệnh dịch hạch lây qua bọ chét trên chuột và từ người sang người, đến Sicily năm 1347 trên những con tàu từ Biển Đen. Đến năm 1351, nó đã quét qua khắp châu Âu, như trong hình, giết chết có lẽ từ một phần ba đến một nửa số người châu Âu.</p>
      <p>Khi quá nhiều người chết, không còn đủ người lao động. Những nông dân sống sót có thể đòi được trả công cao hơn hoặc bỏ đi lên các thị trấn, và chế độ nông nô suy yếu. Nhiều người mất niềm tin vào một Giáo hội không thể ngăn được bệnh dịch.</p>`,
    cam: { target: camAt('eu', 12, 48), az: 0, el: 62, dist: 58 }, lit: 'plague', look: { plague: 1, jp: 0 }, scene: 'plague',
    fig: "Cái chết Đen, 1347–1351",
  },
  {
    kicker: '11.6', title: "Nhật Bản thời sơ khai", sub: "những hòn đảo biết vay mượn và biến đổi",
    body: `
      <p class="lede">Nhật Bản là một chuỗi đảo ngoài khơi Triều Tiên và Trung Quốc. Khoảng ${pct(M.JAPAN.mountains)} diện tích là núi, nên người dân sống trên những đồng bằng hẹp và dọc bờ biển, và biển vừa bảo vệ vừa nuôi sống họ.</p>
      <ul class="rules">
        <li>Tôn giáo cổ nhất của Nhật Bản, <b>Thần đạo</b>, tôn kính các <b>kami</b>, những linh hồn trong thiên nhiên, như núi, cây và sông, và trong tổ tiên.</li>
        <li>Vào giữa những năm 500, <b>Phật giáo</b> đến từ Triều Tiên. Nhiều người Nhật theo đạo Phật song song với Thần đạo.</li>
        <li><b>Thái tử Shotoku</b> (${M.JAPAN.shotoku[0]}–${M.JAPAN.shotoku[1]}) cử các học giả sang Trung Quốc. Theo truyền thống, ông viết Hiến pháp Mười bảy điều vào năm ${M.JAPAN.constitution}, gồm các quy tắc cho quan chức dựa trên tư tưởng Phật giáo và Nho giáo.</li>
        <li>Nhật Bản tiếp nhận chữ viết của Trung Quốc và xây kinh đô theo kiểu của Trung Quốc.</li>
      </ul>
      <p>Từ năm ${M.JAPAN.heian}, trong <b>thời Heian</b>, triều đình của thiên hoàng ở Heian-kyo (nay là Kyoto) coi trọng thơ ca, y phục đẹp và phép lịch sự. Một nữ quan trong triều, <b>Murasaki Shikibu</b>, viết <i>Truyện Genji</i> vào đầu những năm 1000, thường được gọi là cuốn tiểu thuyết đầu tiên của thế giới.</p>`,
    cam: { target: camAt('japan', 134, 37.5), az: 0, el: 62, dist: 44 }, lit: 'buddhism', look: { plague: 0, jp: 0 }, scene: 'japan',
    fig: "Nhật Bản và con đường từ Triều Tiên",
  },
  {
    kicker: '11.7', title: "Shogun và samurai", sub: "Nhật Bản phong kiến, và so sánh với châu Âu",
    body: `
      <p class="lede">Trong khi triều đình mải thưởng thức thơ ca, các quý tộc ở nông thôn xây dựng quân đội riêng. Năm ${M.JAPAN.kamakura}, sau một cuộc nội chiến, <b>Minamoto Yoritomo</b> lập một chính quyền quân sự ở Kamakura. Năm ${M.JAPAN.shogun}, thiên hoàng phong ông làm <b>shogun</b>, vị tướng đứng đầu. Thiên hoàng vẫn trị vì, nhưng trong hầu hết bảy thế kỉ sau đó, các shogun mới là người cai trị.</p>
      <p>Các chiến binh của Nhật Bản là <b>samurai</b>. Họ phục vụ một lãnh chúa và sống theo một bộ quy tắc về sau được gọi là <b>bushido</b>, “con đường của chiến binh”: trung thành với lãnh chúa, dũng cảm, và đặt danh dự lên trên mạng sống. Năm ${M.JAPAN.mongols[0]} và năm ${M.JAPAN.mongols[1]}, các samurai cùng những cơn bão lớn đã đẩy lui các cuộc xâm lược của người Mông Cổ.</p>
      <table class="data">
        <tr><th>Châu Âu</th><th>Nhật Bản</th></tr>
        ${M.RANKS.map(R => `<tr><td>${R.eu}</td><td>${R.jp}</td></tr>`).join('')}
      </table>
      <p>Cả hai hệ thống đều đổi đất lấy lòng trung thành và sự phục vụ, và đều có một tầng lớp chiến binh với bộ quy tắc danh dự. Nhưng thiên hoàng Nhật Bản được coi là thiêng liêng dù không có quyền lực, và Phật giáo cùng Thần đạo của Nhật Bản không có một người đứng đầu duy nhất như giáo hoàng.</p>`,
    cam: { target: [ST.feudal - 1.4, 2.2, 0], az: 0, el: 12, dist: 30 }, lit: 'knights', look: { plague: 0, jp: 1 }, scene: 'feudal',
    fig: "Nhật Bản phong kiến",
  },
];

export const PLATES = {
  euland: { text: "Châu Âu, từ Ireland đến các đồng bằng nước Nga.", facts: () => [] },
  empire: { text: "Đế quốc của Charlemagne, lan rộng từ kinh đô Aachen của ông.", facts: s => { const e = M.empEvent(s.c); return [['year', `${Math.round(M.empYear(s.c))} CE`], ['latest', e ? e[1] : "người Frank trước thời Charlemagne"]]; } },
  verdun: { text: "Hiệp ước Verdun chia đế quốc cho ba người cháu nội của Charlemagne.", facts: () => M.VERDUN.map(([n, who]) => [n, who]) },
  plague: { text: "Cái chết Đen đến từng nơi lần lượt. Các mốc thời gian chỉ mang tính sơ đồ.", facts: s => [['year', `${Math.floor(M.plagueYear(s.c))}`], ['deaths', "có lẽ từ một phần ba đến một nửa dân số châu Âu"]] },
  magna: { text: "Nước Anh, nơi Vua John chấp nhận Magna Carta tại Runnymede.", facts: () => [['sealed', `${M.MAGNA}`]] },
  king: { text: "Ở trên cùng: nhà vua ở châu Âu; ở Nhật Bản, thiên hoàng trị vì còn shogun cai trị.", facts: () => [["Châu Âu", M.RANKS[0].euWhat], ['Japan', M.RANKS[0].jpWhat]] },
  lords: { text: "Lãnh chúa ở châu Âu, daimyo ở Nhật Bản: những người nắm nhiều đất.", facts: () => [["Châu Âu", M.RANKS[1].euWhat], ['Japan', M.RANKS[1].jpWhat]] },
  knights: { text: "Hiệp sĩ ở châu Âu, samurai ở Nhật Bản: những chiến binh thề phục vụ một lãnh chúa.", facts: () => [["Châu Âu", M.RANKS[2].euWhat], ['Japan', M.RANKS[2].jpWhat]] },
  peasants: { text: "Phần lớn dân chúng: những nông dân cày cấy đất.", facts: () => [["Châu Âu", M.RANKS[3].euWhat], ['Japan', M.RANKS[3].jpWhat]] },
  fiefs: { text: "Thái ấp: đất do lãnh chúa ban cho một chư hầu.", facts: s => [['now', M.feudStep(s.c)]] },
  service: { text: "Những gì chư hầu phải trả lại: lòng trung thành, binh lính, công việc và hoa màu.", facts: s => [['now', M.feudStep(s.c)]] },
  crops: { text: "Ba ruộng: vụ thu, vụ xuân và ruộng bỏ hoang, luân phiên mỗi năm.", facts: s => [0, 1, 2].map(f => [`field ${f + 1}`, M.FIELDS[M.fieldRole(f, M.manorYear(s.c))]]) },
  lordhouse: { text: "Dinh thự của lãnh địa, nhà của lãnh chúa.", facts: () => [] },
  village: { text: "Những túp lều của nông nô.", facts: () => [] },
  church: { text: "Nhà thờ giáo xứ, nơi mỗi gia đình phải nộp thuế thập phân.", facts: () => [['tithe', `một phần mười (${pct(M.TITHE)}) vụ thu hoạch`]] },
  mill: { text: "Cối xay của lãnh chúa. Nông nô phải trả ông bằng ngũ cốc để xay ngũ cốc của mình.", facts: () => [] },
  serfs: { text: "Nông nô: bị ràng buộc vào lãnh địa, làm việc trên ruộng của lãnh chúa và ruộng của mình.", facts: () => [] },
  cruland: { text: "Châu Âu và Tây Nam Á, từ nước Pháp đến Đất Thánh.", facts: () => [] },
  crusade: { text: "Con đường của Cuộc Thập tự chinh thứ nhất.", facts: s => [['year', `${Math.floor(M.crusYear(s.c))}`]] },
  states: { text: "Các quốc gia thập tự quân dọc bờ đông Địa Trung Hải.", facts: () => [["Chiếm được Jerusalem", `${M.CRUSADE.jerusalem}`], ["bị Saladin chiếm lại", `${M.CRUSADE.saladin}`]] },
  byzantium: { text: "Đế quốc Byzantine, tức Đế quốc Đông La Mã, cai trị từ Constantinople.", facts: () => [] },
  crucities: { text: "Những địa điểm trên con đường của các thập tự quân.", facts: () => [] },
  jpland: { text: "Nhật Bản, Triều Tiên và rìa Trung Quốc.", facts: () => [] },
  japan: { text: "Nhật Bản: bốn hòn đảo chính và hàng nghìn đảo nhỏ.", facts: () => [['mountains', `khoảng ${pct(M.JAPAN.mountains)} diện tích đất`]] },
  korea: { text: "Triều Tiên, chiếc cầu nối giữa Trung Quốc và Nhật Bản.", facts: () => [] },
  buddhism: { text: "Phật giáo sang Nhật từ vương quốc Paekche của Triều Tiên.", facts: () => [['arrived', 'mid-500s']] },
  capitals: { text: "Các kinh đô của Nhật Bản: Nara, rồi Heian-kyo (Kyoto), rồi Kamakura của các shogun.", facts: s => { const e = M.jpEvent(s.c); return [['year', `${Math.round(M.jpYear(s.c))} CE`], ['latest', e ? e[1] : '']]; } },
};
