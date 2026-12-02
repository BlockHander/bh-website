// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const bce = M.bce, k = M.k;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Chương 5", title: "Ấn Độ cổ đại", sub: "từ các thành phố Indus đến Đế quốc Maurya",
    body: `
      <p class="lede">Nền văn minh đầu tiên của Ấn Độ lớn lên dọc ${blue("sông Indus")}, ở nơi nay là Pakistan và tây bắc Ấn Độ. ${red("các thành phố được quy hoạch")} của nó hưng thịnh từ khoảng ${bce(M.INDUS_AGE.from)} đến ${bce(M.INDUS_AGE.to)}, cùng thời với Sumer và Cổ Vương quốc Ai Cập.</p>
      <p>Sau đó, dọc sông Hằng, xuất hiện những tín ngưỡng và lối sống phát triển thành <b>Ấn Độ giáo</b>, những lời dạy của <b>Đức Phật</b>, và đế quốc đầu tiên cai trị phần lớn tiểu lục địa: <b>Đế quốc Maurya</b>. Những ý tưởng từ Ấn Độ cổ đại, gồm hai tôn giáo lớn của thế giới và những con số bạn viết mỗi ngày, đã lan khắp châu Á và xa hơn nữa.</p>`,
    cam: { target: camAt(78, 22), az: 0, el: 62, dist: 58 }, lit: 'indusland', look: { emp: 0, mon: 0 }, scene: 'map',
    fig: "Tiểu lục địa Ấn Độ",
  },
  {
    kicker: '5.1', title: "Vùng đất của núi, sông và gió mùa", sub: "địa lí của tiểu lục địa",
    body: `
      <p class="lede">Ấn Độ là một <b>tiểu lục địa</b>: một khối đất lớn, thuộc châu Á, bị tách biệt bởi núi và biển.</p>
      <ul class="rules">
        <li>Ở phía bắc là dãy <b>Himalaya</b>, những ngọn núi cao nhất trên Trái Đất (đỉnh Everest cao ${k(M.EVEREST)} mét). Cùng với Hindu Kush ở phía tây bắc, chúng ngăn Ấn Độ khỏi phần lớn châu Á, dù các đèo vẫn cho thương nhân và quân xâm lược đi qua.</li>
        <li>Tuyết và mưa từ các dãy núi nuôi hai con sông lớn, sông <b>Indus</b> và sông <b>Hằng</b>. Giống như sông Tigris, Euphrates và Nile, chúng gây lụt và để lại phù sa màu mỡ.</li>
        <li>Một năm ở Ấn Độ được định hình bởi <b>gió mùa</b>, một loại gió đổi hướng theo mùa. Vào mùa hè, ${blue("gió ẩm từ đại dương")} mang mưa lớn từ tháng sáu đến tháng chín. Vào mùa đông, gió khô thổi từ đất liền.</li>
      </ul>
      <p>Nông dân phụ thuộc vào gió mùa mùa hè. Nếu nó đến muộn hoặc mang ít mưa, mùa màng thất bát; nếu nó mang quá nhiều mưa, sông ngòi gây lụt.</p>`,
    cam: { target: camAt(78, 21), az: 0, el: 62, dist: 58 }, lit: 'monsoon', look: { emp: 0, mon: 1 }, scene: 'map',
    fig: "Gió mùa",
  },
  {
    kicker: '5.2', title: "Các thành phố của Indus", sub: "Harappa và Mohenjo-daro",
    body: `
      <p class="lede">Các nhà khảo cổ đã tìm thấy hơn một nghìn khu định cư ở thung lũng Indus, từ làng đến thành phố. Hai trong số những nơi lớn nhất, Harappa và Mohenjo-daro, được các nhà khảo cổ khai quật lần đầu vào những năm 1920.</p>
      <ul class="rules">
        <li>Các thành phố được <b>quy hoạch</b> cẩn thận. Những con đường chính rộng cắt nhau thành lưới, và hai bên là những ngôi nhà gạch nung có kích thước chuẩn.</li>
        <li>Nhiều nhà có phòng tắm và giếng. ${red("Cống có nắp")} dưới các con đường dẫn nước thải đi, một hệ thống tốt hơn nhiều thành phố có hàng nghìn năm sau đó.</li>
        <li>Một <b>vệ thành</b> nâng cao chứa các công trình công cộng lớn, như ${blue("Đại Phòng Tắm")}, một bể gạch kín nước.</li>
        <li>Thương nhân dùng quả cân chuẩn và con dấu đất sét, và buôn bán xa đến tận Lưỡng Hà.</li>
      </ul>
      <p>Mohenjo-daro có thể đã có ${k(M.MOHENJO_POP)} người. Người Indus viết bằng khoảng ${M.SCRIPT_SIGNS} kí hiệu, nhưng chưa ai học được cách đọc chữ của họ, nên còn nhiều điều về họ vẫn là bí ẩn, gồm cả lí do các thành phố của họ bị bỏ hoang sau khoảng ${bce(M.INDUS_AGE.to)}. Các con sông đổi dòng và những đợt hạn hán dài có thể đã góp phần.</p>`,
    cam: { target: [ST.city + 1.8, 0, 0], az: -12, el: 44, dist: 40 }, lit: 'drains', look: { emp: 0, mon: 0 }, scene: 'city',
    fig: "Một thành phố được quy hoạch",
  },
  {
    kicker: '5.3', title: "Thời kì Veda và Ấn Độ giáo", sub: "kinh Veda, varna và vòng luân hồi",
    body: `
      <p class="lede">Các nhà sử học cho rằng từ khoảng ${bce(M.VEDIC)}, những người tự gọi mình là Aryan định cư ở miền bắc Ấn Độ. Các bài thánh ca của họ, <b>kinh Veda</b>, được truyền miệng qua nhiều thế kỉ trước khi được viết bằng <b>tiếng Phạn</b>. Cuốn cổ nhất là Rig Veda.</p>
      <p>Xã hội Veda được chia thành bốn nhóm gọi là <b>varna</b>:</p>
      ${rows(['varna', "công việc truyền thống"], M.VARNAS)}
      <p>Theo thời gian, con người cũng sinh ra trong nhiều nhóm nhỏ hơn gọi là <i>jati</i>, quy định công việc và người họ có thể kết hôn. Người châu Âu sau này gọi đó là <b>chế độ đẳng cấp</b>. Một số người bị xếp hoàn toàn ngoài các varna và bị coi là “bất khả xúc tiếp”. Hiến pháp Ấn Độ đã cấm tục bất khả xúc tiếp vào năm ${M.UNTOUCH_BAN}.</p>
      <p>Các tín ngưỡng Veda phát triển thành <b>Ấn Độ giáo</b>, ngày nay là tôn giáo của hơn một tỉ người:</p>
      ${rows(['idea', 'meaning'], M.BELIEFS)}`,
    cam: { target: [ST.ideas - 6, 0.4, 0], az: 0, el: 40, dist: 17 }, lit: 'soul', look: { emp: 0, mon: 0 }, scene: 'ideas',
    fig: "Vòng luân hồi",
  },
  {
    kicker: '5.4', title: "Đức Phật và những lời dạy của Ngài", sub: "Tứ Diệu Đế và Bát Chánh Đạo",
    body: `
      <p class="lede">Theo truyền thống, Siddhartha Gautama sinh ra là một hoàng tử ở chân dãy Himalaya, vào những năm 500 hoặc 400 BCE (các nhà sử học còn tranh luận về mốc thời gian). Day dứt trước nỗi khổ mình thấy, ông rời cung điện để tìm nguyên nhân của nó.</p>
      <p>Sau nhiều năm tìm kiếm, ông thiền dưới một gốc cây ở Bodh Gaya và đạt <b>giác ngộ</b>: một sự thấu hiểu sâu sắc về cuộc sống. Từ đó ông được gọi là <b>Đức Phật</b>, “bậc giác ngộ”. Ngài dạy <b>Tứ Diệu Đế</b>:</p>
      <ol>${M.TRUTHS.map(t => `<li>${t}</li>`).join('')}</ol>
      <p>${red("Bát Chánh Đạo")} là ${M.PATH8.join(', ')}. Đi theo “con đường trung đạo” này, giữa xa hoa và khổ hạnh khắc nghiệt, dẫn đến <b>niết bàn</b>: sự chấm dứt đau khổ, và sự giải thoát khỏi vòng luân hồi.</p>
      <p>Đức Phật dạy rằng bất kì ai, thuộc varna nào, cũng có thể đạt giác ngộ. Phật giáo lan khắp Ấn Độ, rồi đến Sri Lanka, Đông Nam Á, Trung Quốc, Hàn Quốc và Nhật Bản.</p>`,
    cam: { target: [ST.ideas + 3, 2.0, 0.5], az: 0, el: 14, dist: 22 }, lit: 'spoke', look: { emp: 0, mon: 0 }, scene: 'ideas',
    fig: "Bánh xe giáo pháp",
  },
  {
    kicker: '5.5', title: "Đế quốc Maurya", sub: "Chandragupta và Ashoka",
    body: `
      <p class="lede">Khoảng ${bce(M.MAURYA.from)}, <b>Chandragupta Maurya</b> chiếm vương quốc Magadha, trên sông Hằng, và bắt đầu chinh phục miền bắc Ấn Độ. ${red("Đế quốc Maurya")} trở thành đế quốc đầu tiên cai trị phần lớn tiểu lục địa, từ kinh đô Pataliputra.</p>
      <p>Cháu nội của ông là <b>Ashoka</b> (trị vì khoảng ${bce(M.ASHOKA.from)}–${bce(M.ASHOKA.to)}) lúc đầu mở rộng đế quốc bằng chiến tranh. Sau khi chinh phục Kalinga, khoảng ${bce(M.ASHOKA.kalinga)}, ông viết rằng ${k(M.ASHOKA.killed)} người đã bị giết. Đầy hối hận, ông quay sang Phật giáo.</p>
      <ul class="rules">
        <li>Ông cho khắc các ý tưởng của mình thành ${blue('edicts')} trên đá và trụ khắp đế quốc, khuyên sống tử tế, trung thực, tôn trọng mọi tôn giáo và chăm sóc động vật.</li>
        <li>Ông xây những con đường có giếng và nhà nghỉ, và lo chăm sóc y tế cho người và vật.</li>
        <li>Ông cử các thầy giảng Phật giáo ra nước ngoài, trong đó, theo truyền thống, có con trai ông đến Sri Lanka.</li>
      </ul>
      <p>Những con sư tử trên đỉnh một trong các trụ của ông là quốc huy của Ấn Độ ngày nay. Đế quốc tan rã khoảng 50 năm sau khi ông qua đời, vào khoảng ${bce(M.MAURYA.to)}.</p>`,
    cam: { target: camAt(78, 22), az: 0, el: 62, dist: 58 }, lit: 'maurya', look: { emp: 1, mon: 0 }, scene: 'map',
    fig: "Đế quốc Maurya lớn mạnh",
  },
  {
    kicker: '5.6', title: "Thời kì hoàng kim Gupta", sub: "các con số, khoa học và nghệ thuật",
    body: `
      <p class="lede">Sau nhiều thế kỉ chia rẽ, <b>Đế quốc Gupta</b> thống nhất miền bắc Ấn Độ một lần nữa, từ khoảng ${M.GUPTA.from} đến ${M.GUPTA.to} CE. Hòa bình và thương mại của nó mang lại một <b>thời kì hoàng kim</b> của học thuật và nghệ thuật.</p>
      <ul class="rules">
        <li>Các nhà toán học Ấn Độ dùng <b>giá trị theo vị trí</b>: chín chữ số và một kí hiệu cho ${red('zero')}, trong đó giá trị của một chữ số phụ thuộc vào vị trí của nó. Số không giữ một vị trí trống, nên 205 không bị đọc là 25. Brahmagupta nêu ra các quy tắc tính với số không vào năm ${M.BRAHMAGUPTA} CE.</li>
        <li>Những chữ số này lan sang thế giới Hồi giáo rồi đến châu Âu. Chúng ta gọi chúng là <b>chữ số Ấn Độ–Ả Rập</b>, và đó là những chữ số bạn dùng.</li>
        <li>Nhà thiên văn <b>Aryabhata</b> (sinh năm ${M.ARYABHATA.born} CE) viết rằng Trái Đất quay quanh trục của nó, giải thích nhật thực và nguyệt thực, và đưa ra giá trị của pi là khoảng 3.1416.</li>
        <li>Các nhà văn như Kalidasa viết kịch và thơ bằng tiếng Phạn.</li>
      </ul>`,
    cam: { target: [ST.ideas + 12.5, 0.9, 0.4], az: 0, el: 26, dist: 14 }, lit: 'zero', look: { emp: 0, mon: 0 }, scene: 'ideas',
    fig: "Số không giữ chỗ",
  },
];

export const PLATES = {
  land: { text: "Nam Á: tiểu lục địa Ấn Độ, giữa Biển Ả Rập và Vịnh Bengal.", facts: () => [] },
  himalaya: { text: "Himalaya: những ngọn núi cao nhất trên Trái Đất, một bức tường dọc phía bắc Ấn Độ.", facts: () => [["đỉnh cao nhất", `Đỉnh Everest, ${k(M.EVEREST)} m`]] },
  rivers: { text: "Sông Indus chảy ra Biển Ả Rập, sông Hằng chảy ra Vịnh Bengal. Cả hai mang theo nước tuyết tan và phù sa từ Himalaya.", facts: () => [] },
  indusland: { text: "Các vùng đất của nền văn minh Indus (đường viền được đơn giản hóa).", facts: () => [["các thành phố ở thời kì trưởng thành", `khoảng ${bce(M.INDUS_AGE.from)}–${bce(M.INDUS_AGE.to)}`]] },
  places: { text: "Một số nơi của Ấn Độ cổ đại.", facts: () => M.PLACES.map(p => [p.name, p.what]) },
  monsoon: { text: "Gió mùa: vào mùa hè, gió ẩm từ đại dương; vào mùa đông, gió khô từ đất liền.", facts: s => [['now', M.monStep(s.c)]] },
  maurya: { text: "Đế quốc Maurya, lan ra từ Magadha trên sông Hằng (đường viền được đơn giản hóa).", facts: s => [['year', bce(Math.round(M.mauryaYear(s.c)))], ['ruler', M.rulerAt(M.mauryaYear(s.c))]] },
  edicts: { text: "Một số nơi các sắc lệnh của Ashoka được khắc, trên đá và trụ.", facts: () => M.EDICTS.map(([, , nm]) => [nm, '']) },
  houses: { text: "Những ngôi nhà gạch nung có kích thước chuẩn, nhiều nhà có phòng tắm và giếng.", facts: () => [] },
  drains: { text: "Cống có nắp: những kênh gạch dưới đường dẫn nước thải ra khỏi thành phố.", facts: () => [] },
  citadel: { text: "Vệ thành: một nền gạch cao chứa các công trình công cộng lớn.", facts: () => [] },
  bath: { text: "Đại Phòng Tắm ở Mohenjo-daro: một bể gạch được trám bằng nhựa đường, có lẽ dùng để tắm rửa nghi lễ.", facts: () => [] },
  people: { text: "Dân thành phố đi trên những con đường thẳng của một thành phố được quy hoạch.", facts: () => [["Người dân Mohenjo-daro", `perhaps ${k(M.MOHENJO_POP)}`]] },
  samsara: { text: "Samsara: vòng sinh, tử và tái sinh.", facts: s => [['now', M.ringStep(s.c)]] },
  soul: { text: "Linh hồn, hay atman. Người theo Ấn Độ giáo tin rằng nghiệp, hệ quả của các hành động, định hình mỗi kiếp sống mới, cho đến khi linh hồn được giải thoát (moksha).", facts: s => [['now', M.ringStep(s.c)]] },
  wheel: { text: "Bánh xe pháp, biểu tượng cho lời dạy của Đức Phật: tám nan của nó là Bát Chánh Đạo.", facts: () => M.PATH8.map((p, i) => [`${i + 1}`, p]) },
  spoke: { text: "Một bước của Bát Chánh Đạo.", facts: s => [['step', M.PATH8[M.spoke(s.c)]]] },
  stupa: { text: "Một bảo tháp: đền thờ Phật giáo hình vòm chứa xá lợi. Ashoka xây nhiều bảo tháp, như ở Sanchi.", facts: () => [] },
  placevalue: { text: "Giá trị theo vị trí: mỗi cột có giá trị gấp mười lần cột bên phải nó.", facts: s => { const n = M.numNow(s.c), d = M.digits(n); return [['number', `${n}`], ["hàng nghìn, hàng trăm, hàng chục, hàng đơn vị", d.join(', ')]]; } },
  zero: { text: "Số không: một dấu hiệu cho biết một vị trí còn trống.", facts: s => [['number', `${M.numNow(s.c)}`]] },
};
