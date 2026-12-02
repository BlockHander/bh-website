// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const bce = M.bce;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Lưỡng Hà", sub: "vùng đất giữa hai dòng sông",
    body: `
      <p class="lede">Những thành phố đầu tiên của thế giới mọc lên ở Mesopotamia, một cái tên có nghĩa là “vùng đất giữa hai dòng sông” trong tiếng Hy Lạp. Hai dòng sông ấy là ${blue("sông Tigris và sông Euphrates")}, nằm ở nơi ngày nay là Iraq.</p>
      <p>Mesopotamia nằm ở phía đông của ${red("Lưỡi liềm Màu mỡ")}, một vòng cung đất canh tác tốt uốn từ Vịnh Ba Tư lên đến bờ Địa Trung Hải. Nghề nông bắt đầu ở đây, và đến khoảng ${bce(-3500)}, những ngôi làng nông nghiệp ở phía nam, một vùng đất gọi là <b>Sumer</b>, đã phát triển thành các thành phố.</p>
      <p>Trong chương này: người ta canh tác một vùng đất khô như thế nào, cuộc sống trong các thành phố của Sumer ra sao, việc phát minh ra chữ viết, và các đế quốc cùng luật pháp về sau.</p>`,
    cam: { target: camAt(42, 32), az: 0, el: 62, dist: 54 }, lit: 'crescent', look: { emp: 0 }, scene: 'map',
    fig: "Vùng Trăng Lưỡi Liềm Màu Mỡ",
  },
  {
    kicker: '2.1', title: "Vùng đất giữa hai dòng sông", sub: "lũ, phù sa và thủy lợi",
    body: `
      <p class="lede">Nam Mesopotamia có rất ít mưa. Mùa hè ở đó nóng và khô. Thế nhưng đất đai ở đây có thể cho những vụ mùa bội thu, nhờ các dòng sông.</p>
      <ul class="rules">
        <li>Mỗi mùa xuân, tuyết trên các ngọn núi ở phía bắc tan ra, và các con sông <b>tràn bờ</b>. Nước lũ để lại một lớp bùn giàu dinh dưỡng gọi là <b>phù sa</b>, làm cho đất màu mỡ.</li>
        <li>Nhưng lũ rất khó đoán trước. Có năm lũ quá nhỏ; có năm lũ cuốn trôi cả ruộng đồng và làng mạc.</li>
        <li>Vì vậy nông dân xây <b>đê</b> (những bờ đất dọc theo sông) để giữ lũ lại, và đào <b>kênh thủy lợi</b> để dẫn nước đến ruộng khi cần.</li>
      </ul>
      <p>Việc đào kênh cần nhiều người cùng làm, và cần một người lên kế hoạch công việc, giải quyết tranh cãi về nước, và giữ cho kênh không bị phù sa lấp. Nhu cầu đó góp phần làm xuất hiện các nhà lãnh đạo và chính quyền.</p>
      <p>Trong hình, dòng sông tràn bờ và để lại phù sa; sau đó cửa cống mở và các kênh dẫn ${red('water')} đến ruộng.</p>`,
    cam: { target: [ST.canal, 0, 0.8], az: -12, el: 36, dist: 38 }, lit: 'canals', look: { emp: 0 }, scene: 'canal',
    fig: "Một năm bên dòng sông",
  },
  {
    kicker: '2.2', title: "Các thành bang của Sumer", sub: "tường thành, đền thờ và các tầng lớp xã hội",
    body: `
      <p class="lede">Sumer chưa bao giờ là một quốc gia thống nhất. Đó là một nhóm các <b>thành bang</b>: mỗi thành bang là một thành phố cùng đất canh tác quanh nó, có người cai trị riêng, quân đội riêng và vị thần riêng. Uruk, Ur và các thành bang khác thường đánh nhau để giành đất và nước.</p>
      <ul class="rules">
        <li>Một bức tường dày bằng gạch bùn bảo vệ mỗi thành phố. Tường thành của Uruk dài khoảng ${M.URUK_WALL} km.</li>
        <li>Ở trung tâm có một <b>ziggurat</b>, một ngôi đền khổng lồ xây theo bậc. Người Sumer tin rằng nhiều vị thần điều khiển thiên nhiên, và mỗi thành phố tôn vinh vị thần của mình trong điện thờ trên đỉnh. Ziggurat của Ur có đáy khoảng ${M.ZIG.base[0]} mét nhân ${M.ZIG.base[1]} mét.</li>
        <li>Các nhà sử học cho rằng lúc đầu các thầy tu lãnh đạo nhiều thành phố. Về sau, các thủ lĩnh chiến tranh trở thành vua, và nói rằng các vị thần đã chọn họ.</li>
      </ul>
      <table class="data">
        <tr><th>tầng lớp xã hội</th><th>họ làm gì</th></tr>
        ${M.CLASSES.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.city + 1.5, 0.6, 0], az: -10, el: 34, dist: 30 }, lit: 'ziggurat', look: { emp: 0 }, scene: 'city',
    fig: "Một thành bang của người Sumer",
  },
  {
    kicker: '2.3', title: "Chữ viết và các phát minh", sub: "chữ hình nêm, bánh xe và hơn nữa",
    body: `
      <p class="lede">Người Sumer phát minh ra một trong những hệ thống chữ viết đầu tiên của thế giới, vào khoảng ${bce(M.WRITING)}. Lúc đầu, nó là cách để ghi chép: có bao nhiêu thóc, bao nhiêu cừu, ai nợ gì.</p>
      <p>Những người viết gọi là <b>thư lại</b> ấn một cây sậy đã vót, gọi là bút sậy, vào đất sét ướt, rồi để phiến đất khô cứng lại. Mỗi nét đều được tạo từ các hình nêm, nên loại chữ này được gọi là <b>chữ hình nêm</b>, từ chữ Latin có nghĩa là “cái nêm”. Các thư lại học nhiều năm trong trường. Dần dần, chữ hình nêm ghi lại luật pháp, thư từ, lời cầu nguyện và các câu chuyện, như <i>Sử thi Gilgamesh</i>, kể về một vị vua của Uruk.</p>
      <table class="data">
        <tr><th>phát minh</th><th>tác dụng</th></tr>
        ${M.INVENTIONS.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.tablet - 1.4, 0.4, 1.2], az: 0, el: 40, dist: 20 }, lit: 'newwedge', look: { emp: 0 }, scene: 'tablet',
    fig: "Các nét hình nêm ấn vào đất sét",
  },
  {
    kicker: '2.4', title: "Những đế quốc đầu tiên", sub: "Sargon của Akkad và Hammurabi của Babylon",
    body: `
      <p class="lede">Một <b>đế quốc</b> là vùng đất có nhiều dân tộc và nhiều nơi nằm dưới một người cai trị. Đế quốc đầu tiên ở Mesopotamia được dựng nên bằng vũ lực.</p>
      <ul class="rules">
        <li><b>Sargon</b>, vua của Akkad, chinh phục các thành bang của Sumer và những vùng đất ở phía bắc. Ông cai trị từ khoảng ${bce(M.SARGON.from)} đến ${bce(M.SARGON.to)} (những mốc thời gian này theo truyền thống và không chắc chắn). Đế quốc Akkad của ông là một trong những đế quốc đầu tiên của thế giới.</li>
        <li>Về sau, thành phố <b>Babylon</b> trỗi dậy. Vua của nó là <b>Hammurabi</b> (trị vì khoảng ${bce(M.HAMMURABI.from)}–${bce(M.HAMMURABI.to)}) chinh phục phần lớn Mesopotamia và biến Babylon thành một thành phố thương mại lớn.</li>
      </ul>
      <p>Các đế quốc nổi lên rồi sụp đổ hết lần này đến lần khác trên vùng đất bằng phẳng và rộng mở này, nơi có rất ít chướng ngại tự nhiên để chặn một đội quân. Hình cho thấy chúng lần lượt xuất hiện, trong ${red('red')}: các thành bang của Sumer, rồi từng đế quốc vào lúc rộng lớn nhất (đường viền đã được đơn giản hóa).</p>`,
    cam: { target: camAt(41, 32), az: 0, el: 62, dist: 54 }, lit: 'empires', look: { emp: 1 }, scene: 'map',
    fig: "Các đế quốc của Mesopotamia",
  },
  {
    kicker: '2.5', title: "Bộ luật Hammurabi", sub: "luật thành văn",
    body: `
      <p class="lede">Hammurabi cho khắc khoảng ${M.HAMMURABI.laws} điều luật lên một cột đá, gọi là <b>bia đá</b>, và dựng lên cho mọi người xem. Nó được tìm thấy năm ${M.HAMMURABI.found} và hiện nay nằm trong bảo tàng Louvre ở Paris.</p>
      <p>Các điều luật bao gồm buôn bán, canh tác, đời sống gia đình, thương tích và tội ác. Hai điều trong một bản dịch cũ:</p>
      <blockquote>Điều ${M.LAWS[0].n}: “${M.LAWS[0].text}”<br>Điều ${M.LAWS[2].n}: “${M.LAWS[2].text}”</blockquote>
      <ul class="rules">
        <li>Hình phạt thường khắc nghiệt và tương xứng với tội: “mắt đền mắt”.</li>
        <li>Nhưng chúng không bình đẳng. Làm hại một quý tộc phải trả giá cao hơn làm hại một thường dân hoặc một người bị nô dịch.</li>
        <li>Vì các điều luật được viết ra và công khai, mọi người đều có thể biết các quy tắc, và các thẩm phán phải tuân theo chúng. Ý tưởng đó, cai trị bằng luật thành văn, ngày nay vẫn còn quan trọng.</li>
      </ul>`,
    cam: { target: [ST.tablet + 4.6, 2.2, 0], az: -8, el: 14, dist: 14 }, lit: 'law', look: { emp: 0 }, scene: 'tablet',
    fig: "Luật khắc trên đá",
  },
  {
    kicker: '2.6', title: "Các đế quốc sau này và người Phoenicia", sub: "Assyria, Babylon lần nữa, và bảng chữ cái",
    body: `
      <p class="lede">Trong một nghìn năm tiếp theo, những đế quốc mới đã chiếm lấy Mesopotamia.</p>
      <ul class="rules">
        <li>Người <b>Assyria</b>, từ phía bắc, xây dựng một đội quân đáng sợ với vũ khí sắt, xe ngựa chiến và máy công thành. Từ kinh đô Nineveh, họ cai trị những vùng đất từ Mesopotamia đến Ai Cập, cho đến khi kẻ thù phá hủy Nineveh vào năm ${bce(M.NINEVEH)}.</li>
        <li>Babylon trỗi dậy một lần nữa. Vua của nó là <b>Nebuchadnezzar II</b> (trị vì ${bce(M.NEBU.from)}–${bce(M.NEBU.to)}) xây dựng lại thành phố với Cổng Ishtar tráng men xanh. Năm ${bce(M.CYRUS)}, người Ba Tư dưới sự lãnh đạo của Cyrus Đại đế chiếm Babylon.</li>
      </ul>
      <p>Trên bờ Địa Trung Hải sống người <b>Phoenicia</b>, những thương nhân đường biển đến từ các thành phố như Tyre và Sidon. ${blue("Những con tàu của họ")} chở hàng hóa, và cả các ý tưởng, qua biển. Đến khoảng ${bce(M.ALPHABET.y)}, họ dùng một <b>bảng chữ cái</b> gồm ${M.ALPHABET.letters} chữ, mỗi chữ đại diện cho một âm. Nó dễ học hơn nhiều so với hàng trăm kí hiệu của chữ hình nêm. Người Hy Lạp vay mượn nó và thêm các nguyên âm, và bảng chữ cái mà bạn đang đọc đã phát triển từ bảng chữ cái của họ.</p>`,
    cam: { target: camAt(40, 31.5), az: 0, el: 62, dist: 54 }, lit: 'phoenicians', look: { emp: 1 }, scene: 'map',
    fig: "Assyria, Babylon và các thương nhân đường biển",
  },
];

export const PLATES = {
  land: { text: "Tây Nam Á, với Địa Trung Hải ở phía tây và Vịnh Ba Tư ở phía đông nam.", facts: () => [] },
  crescent: { text: "Vùng Trăng Lưỡi Liềm Màu Mỡ: một dải đất cong được sông và mưa tưới nước, nơi nghề nông bắt đầu.", facts: () => [] },
  rivers: { text: "Sông Tigris và sông Euphrates: cả hai đều bắt nguồn từ các ngọn núi ở nơi ngày nay là Thổ Nhĩ Kỳ và chảy ra Vịnh Ba Tư.", facts: () => [] },
  cities: { text: "Một số thành phố lớn của Mesopotamia.", facts: () => M.CITIES.map(c => [c.name, c.what]) },
  empires: { text: "Từng đế quốc vào lúc rộng lớn nhất, lần lượt (đường viền đã được đơn giản hóa).", facts: s => { const e = M.EMPIRES[M.empIndex(s.c)]; return [['shown', e.name], ['dates', `khoảng ${bce(e.from)}–${bce(e.to)}`]]; } },
  phoenicians: { text: "Các tàu của người Phoenicia buôn bán khắp Địa Trung Hải, chở gỗ tuyết tùng, vải nhuộm tím, thủy tinh và bảng chữ cái của họ.", facts: () => [['alphabet', `${M.ALPHABET.letters} chữ cái, vào khoảng ${bce(M.ALPHABET.y)}`]] },
  river: { text: "Con sông dâng lên mỗi mùa xuân khi tuyết từ các ngọn núi phía bắc tan.", facts: s => [['now', M.yearStep(s.c)]] },
  canals: { text: "Kênh thủy lợi: một cửa cống cho nước sông vào kênh chính, và các kênh nhỏ hơn dẫn nước đến từng thửa ruộng.", facts: s => [['now', M.yearStep(s.c)]] },
  fields: { text: "Những cánh đồng lúa mạch và lúa mì, được các kênh tưới nước.", facts: () => [] },
  silt: { text: "Phù sa: lớp bùn mịn, giàu dinh dưỡng mà nước lũ để lại. Nó làm cho đất của Mesopotamia màu mỡ.", facts: () => [] },
  ziggurat: { text: "Ziggurat: một ngôi đền xây theo bậc bằng gạch bùn ở trung tâm thành phố, với một điện thờ vị thần của thành phố trên đỉnh.", facts: () => [["ziggurat của Ur, phần đáy", `khoảng ${M.ZIG.base[0]} × ${M.ZIG.base[1]} m`]] },
  citywall: { text: "Một bức tường dày bằng gạch bùn ngăn những kẻ cướp phá và các thành bang đối địch.", facts: () => [["Tường thành của Uruk", `dài khoảng ${M.URUK_WALL} km`]] },
  homes: { text: "Nhà ở và xưởng thủ công bằng gạch bùn, san sát dọc những con phố hẹp.", facts: () => [] },
  worshippers: { text: "Người dân mang lễ vật đến đền thờ, nơi cũng cất giữ ngũ cốc và điều hành các xưởng thủ công.", facts: () => [] },
  classes: { text: "Các tầng lớp xã hội của Sumer, từ số ít ở trên cùng đến số đông làm nông.", facts: () => M.CLASSES.map(([a, b]) => [a, b]) },
  tablet: { text: "Một phiến đất sét: viết khi còn ướt, rồi phơi nắng cho khô hoặc nung để bền lâu.", facts: s => [["nét hình nêm đã ấn", `${Math.max(0, M.pressed(s.c))} of ${M.WEDGES}`]] },
  newwedge: { text: "Một thư lại ấn đầu cây sậy đã vót vào đất sét: mỗi lần ấn tạo một hình nêm.", facts: () => [["được dùng lần đầu", `khoảng ${bce(M.WRITING)}, để ghi chép hàng hóa`]] },
  wheel: { text: `Bánh xe: được dùng ở Mesopotamia từ khoảng ${bce(M.WHEEL)}, cho đồ gốm và xe kéo.`, facts: () => [] },
  stele: { text: "Tấm bia của Hammurabi: ở trên cùng, nhà vua đứng trước Shamash, vị thần công lý; các điều luật được khắc bên dưới.", facts: () => [['laws', `about ${M.HAMMURABI.laws}`], ['found', `${M.HAMMURABI.found}, ở Susa thuộc Iran`]] },
  law: { text: "Điều luật đang được đọc.", facts: s => { const L = M.lawNow(s.c); return [[`law ${L.n}`, L.text]]; } },
};
