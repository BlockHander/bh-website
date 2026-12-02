// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js. Religious tradition is told as tradition ("according to
// the Hebrew Bible"); dates are historians' and marked "about" where they are approximate.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const yr = M.yr;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const L0 = { abe: 0, king: 0, exile: 0 };

export const PAGES = [
  {
    kicker: "Chương 4", title: "Israel cổ đại và Do Thái giáo", sub: "người Hebrew và đức tin vào một Đức Chúa",
    body: `
      <p class="lede">Giữa các thung lũng sông lớn của Ai Cập và Lưỡng Hà có một dải đất hẹp bên Địa Trung Hải. Thời cổ đại, nó được gọi là ${red("Canaan")}.</p>
      <p>Ở đó sống một dân tộc nhỏ, người <b>Hebrew</b>, sau này được gọi là <b>người Israel</b> và rồi là <b>người Do Thái</b>. Các vương quốc của họ chưa bao giờ lớn, và những đế quốc hùng mạnh đã chinh phục họ hết lần này đến lần khác. Nhưng tôn giáo của họ, <b>Do Thái giáo</b>, việc thờ một Đức Chúa duy nhất, đã tồn tại khoảng 3,000 năm. Nó định hình hai tôn giáo lớn khác của thế giới, Cơ Đốc giáo và Hồi giáo.</p>
      <p>Phần lớn những gì chúng ta biết đến từ <b>Kinh Thánh Hebrew</b>, cuốn sách thiêng liêng của Do Thái giáo. Chương này kể các câu chuyện của nó như Kinh Thánh kể, và phần lịch sử như các nhà sử học và khảo cổ xác định niên đại.</p>`,
    cam: { target: camAt('map', 38, 32), az: 0, el: 62, dist: 62 }, lit: 'canaan', look: L0, scene: 'map',
    fig: "Canaan, giữa hai thung lũng sông",
  },
  {
    kicker: '4.1', title: "Abraham và người Hebrew", sub: "một hành trình và một lời hứa",
    body: `
      <p class="lede">Theo Kinh Thánh Hebrew, câu chuyện về người Hebrew bắt đầu với <b>Abraham</b>, một người chăn nuôi từ thành phố Ur ở Lưỡng Hà.</p>
      <ul class="rules">
        <li>Sách Sáng Thế nói rằng Đức Chúa bảo Abraham rời quê hương để đến một vùng đất mới, ${red("Canaan")}. Abraham đi cùng gia đình và đàn gia súc, trước hết lên phía bắc đến Harran, rồi xuống phía nam.</li>
        <li>Đức Chúa lập một <b>giao ước</b>, một lời hứa ràng buộc, với Abraham: nếu ông và con cháu trung thành với Đức Chúa, Ngài sẽ ban cho họ vùng đất và làm họ thành một dân tộc lớn.</li>
        <li>Cháu nội của Abraham là Jacob còn được gọi là <b>Israel</b>. Mười hai người con trai của ông, theo Kinh Thánh, trở thành những người sáng lập mười hai chi tộc của Israel.</li>
      </ul>
      <p>Chưa tìm thấy ghi chép nào về Abraham ngoài Kinh Thánh, nên các nhà sử học không thể xác định niên đại của ông; truyền thống đặt ông vào khoảng 4,000 năm trước. Lần nhắc đến sớm nhất về một dân tộc gọi là “Israel” nằm trên một tấm bia đá Ai Cập, bia Merneptah, từ khoảng ${yr(M.STELE)}.</p>`,
    cam: { target: camAt('map', 40.5, 33.5), az: 0, el: 62, dist: 50 }, lit: 'abraham', look: { ...L0, abe: 1 }, scene: 'map',
    fig: "Hành trình của Abraham, như sách Sáng Thế kể",
  },
  {
    kicker: '4.2', title: "Moses và Mười Điều Răn", sub: "cuộc Xuất hành khỏi Ai Cập",
    body: `
      <p class="lede">Kinh Thánh Hebrew nói rằng, trong một thời đói kém, gia đình Jacob chuyển đến Ai Cập. Sau đó người Israel bị bắt làm nô lệ ở đó.</p>
      <ul class="rules">
        <li>Sách Xuất Hành kể rằng Đức Chúa chọn <b>Moses</b> để dẫn họ ra khỏi Ai Cập. Hành trình đến tự do này gọi là cuộc <b>Xuất hành</b>. Người Do Thái nhớ lại nó mỗi mùa xuân trong lễ <b>Vượt Qua</b>.</li>
        <li>Trên đường đi, ở núi Sinai, Kinh Thánh nói Đức Chúa trao cho Moses <b>Mười Điều Răn</b>, được khắc trên hai tấm bia đá. Người Israel lang thang trong sa mạc 40 năm trước khi đến Canaan.</li>
      </ul>
      <p>Hình cho thấy chúng, đã được rút gọn. Những điều răn đầu nói về bổn phận với Đức Chúa; những điều còn lại nói về cách đối xử với người khác. (Truyền thống Do Thái và Cơ Đốc đánh số chúng hơi khác nhau.) Các nhà khảo cổ chưa tìm thấy bằng chứng trực tiếp nào về cuộc Xuất hành, và các nhà sử học còn tranh luận về việc bao nhiêu phần của câu chuyện đã xảy ra, nhưng nó nằm ở trung tâm đức tin của người Do Thái.</p>`,
    cam: { target: [ST.tab, 2.2, 0], az: 0, el: 12, dist: 21 }, lit: 'law', look: L0, scene: 'tab',
    fig: "Hai tấm bia",
  },
  {
    kicker: '4.3', title: "Một Đức Chúa và Torah", sub: "các tín điều của Do Thái giáo",
    body: `
      <p class="lede">Hầu hết các dân tộc cổ đại thờ nhiều thần. Người Israel đi đến chỗ chỉ thờ một Đức Chúa. Niềm tin vào một Đức Chúa duy nhất gọi là <b>thuyết độc thần</b>.</p>
      <ul class="rules">
        <li>Người Do Thái tin rằng Đức Chúa có toàn năng, có mặt ở khắp nơi và quan tâm đến cách con người hành xử. Không thể nhìn thấy Đức Chúa, nên Do Thái giáo cấm làm ngẫu tượng.</li>
        <li><b>Torah</b>, năm cuốn sách của Moses, chứa luật lệ của Do Thái giáo và lịch sử thời đầu của nó. Các cuốn là ${M.BOOKS.join(', ')}. Nó được viết tay trên một cuộn giấy và đọc to trong <b>giáo đường</b>, nơi cầu nguyện và học tập.</li>
        <li>Torah là phần đầu tiên trong ba phần của Kinh Thánh Hebrew, <b>Tanakh</b>.</li>
      </ul>
      ${rows(['part', "nó chứa gì"], M.TANAKH)}
      <p>Do Thái giáo dạy về <b>công lí</b> và <b>sự công chính</b>: đối xử công bằng với người khác, giúp đỡ người nghèo và người xa lạ, và nghỉ vào ngày <b>Sabbath</b>, ngày thứ bảy. Các nhà tiên tri như Isaiah và Jeremiah đã cảnh báo những người cai trị vi phạm các luật này.</p>`,
    cam: { target: [ST.scroll + 1, 1.6, 0], az: 0, el: 14, dist: 27 }, lit: 'book', look: L0, scene: 'scroll',
    fig: "Một cuộn Torah",
  },
  {
    kicker: '4.4', title: "Các vương quốc Israel và Judah", sub: "David, Solomon và một vương quốc bị chia đôi",
    body: `
      <p class="lede">Kinh Thánh nói mười hai chi tộc xin một vị vua để đoàn kết họ chống kẻ thù. Vị đầu tiên là Saul. Vị tiếp theo, <b>David</b>, khoảng ${yr(M.DAVID)}, lấy <b>Jerusalem</b> làm kinh đô.</p>
      <ul class="rules">
        <li>Con trai David là <b>Solomon</b>, nổi tiếng về sự khôn ngoan, xây <b>Đền thờ</b> lớn đầu tiên ở Jerusalem, trung tâm thờ phụng của người Israel, khoảng ${yr(M.SOLOMON)}.</li>
        <li>Sau khi Solomon qua đời, khoảng ${yr(M.SPLIT)}, vương quốc chia đôi: ${blue("Israel")} ở phía bắc, với kinh đô ở Samaria, và ${red("Judah")} ở phía nam, với Jerusalem. Tên gọi “Do Thái” (Jew) bắt nguồn từ Judah.</li>
        <li>Khoảng ${yr(M.ASSYRIA)}, Đế quốc Assyria chinh phục Israel và đưa nhiều người dân của nó đi. Họ được nhớ đến là “mười chi tộc thất lạc”.</li>
      </ul>
      <p>Các nhà sử học và khảo cổ vẫn tranh luận về việc vương quốc của David và Solomon thực sự lớn và giàu đến mức nào. Các mốc thời gian của họ chủ yếu đến từ Kinh Thánh, được đối chiếu với ghi chép của Ai Cập, Assyria và Babylon.</p>`,
    cam: { target: camAt('map', 36.2, 32), az: 0, el: 62, dist: 36 }, lit: 'judah', look: { ...L0, king: 1 }, scene: 'king',
    fig: "Một vương quốc trở thành hai",
  },
  {
    kicker: '4.5', title: "Lưu đày và trở về", sub: "Babylon và Đền thờ Thứ hai",
    body: `
      <p class="lede">Judah tồn tại lâu hơn Israel hơn một thế kỉ. Rồi người Babylon đến.</p>
      <ul class="rules">
        <li>Năm ${yr(M.EXILE.fall)}, vua Babylon Nebuchadnezzar II phá hủy Jerusalem và Đền thờ và đưa hàng nghìn người Judah đến Babylon. Đó là cuộc <b>Lưu đày Babylon</b>.</li>
        <li>Xa quê hương và không có Đền thờ, những người bị lưu đày giữ đức tin bằng cách tụ họp cầu nguyện, học luật của mình và giữ ngày Sabbath. Do Thái giáo trở thành một tôn giáo có thể thực hành ở bất cứ đâu.</li>
        <li>Năm ${yr(M.EXILE.cyrus)}, vua Ba Tư <b>Cyrus Đại đế</b> chinh phục Babylon và cho những người bị lưu đày về quê. Nhiều người trở về và xây <b>Đền thờ Thứ hai</b>, hoàn thành khoảng ${yr(M.EXILE.temple2)}.</li>
      </ul>
      <p>Không phải ai cũng quay về. Nhiều người Do Thái ở lại Babylon, nơi một cộng đồng lớn đã sống trong 2,500 năm tiếp theo.</p>`,
    cam: { target: camAt('map', 40, 33.5), az: 0, el: 62, dist: 50 }, lit: 'exile', look: { ...L0, exile: 1 }, scene: 'exile',
    fig: "Đến Babylon và trở về",
  },
  {
    kicker: '4.6', title: "Cộng đồng hải ngoại", sub: "Các cộng đồng người Do Thái xa quê hương",
    body: `
      <p class="lede">Đến thời La Mã, người Do Thái sống ở các thành phố quanh Địa Trung Hải và ở phương đông. Những người Do Thái sống ngoài quê hương được gọi là <b>cộng đồng hải ngoại</b> (diaspora), một từ Hy Lạp nghĩa là “sự phân tán”.</p>
      <ul class="rules">
        <li>Judea bị La Mã cai trị. Năm 66 CE người Do Thái nổi dậy. Năm ${M.TEMPLE_FALL} CE người La Mã chiếm Jerusalem và phá hủy Đền thờ Thứ hai. Đền thờ chưa bao giờ được xây lại.</li>
        <li>Sau khi một cuộc nổi dậy khác thất bại (${M.BAR_KOKHBA[0]}–${M.BAR_KOKHBA[1]} CE), người La Mã cấm người Do Thái vào Jerusalem, và thêm nhiều người Do Thái rời bỏ vùng đất này.</li>
        <li>Không có Đền thờ, đời sống người Do Thái xoay quanh giáo đường, gia đình và lời dạy của các <b>rabbi</b>, những học giả về luật Do Thái. Các cuộc thảo luận của họ được ghi lại trong <b>Talmud</b>.</li>
      </ul>
      <p>Dù sống ở đâu, các cộng đồng Do Thái vẫn giữ đức tin, luật lệ và tiếng Hebrew của lời cầu nguyện suốt gần 2,000 năm.</p>`,
    cam: { target: camAt('dias', 24, 37), az: 0, el: 62, dist: 80 }, lit: 'diaspora', look: L0, scene: 'dias',
    fig: "Cộng đồng hải ngoại",
  },
  {
    kicker: '4.7', title: "Ảnh hưởng của Do Thái giáo", sub: "đến Cơ Đốc giáo, Hồi giáo và thế giới",
    body: `
      <p class="lede">Do Thái giáo là tôn giáo lâu đời nhất trong ba tôn giáo thờ một Đức Chúa của Abraham. Hai tôn giáo kia phát triển từ nó.</p>
      ${rows(['faith', 'began', "mối liên hệ với Do Thái giáo"], M.FAITHS.map(f => [f.name, f.name === 'Judaism' ? "hơn 3,000 năm trước" : `about ${yr(f.from)}`, f.what]))}
      <ul class="rules">
        <li><b>Cơ Đốc giáo</b> bắt đầu trong người Do Thái. Jesus là một thầy dạy người Do Thái, và những người theo ông đầu tiên là người Do Thái. Người Cơ Đốc giữ Kinh Thánh Hebrew làm <b>Cựu Ước</b> trong Kinh Thánh của họ.</li>
        <li><b>Hồi giáo</b> dạy rằng Abraham, Moses và các nhà tiên tri Hebrew khác là những sứ giả của một Đức Chúa duy nhất, và Qur’an kể nhiều câu chuyện của họ.</li>
        <li>Những ý tưởng từ Kinh Thánh Hebrew, như mỗi người đều có giá trị, luật pháp áp dụng cả với các vị vua, và một ngày nghỉ mỗi tuần, đã định hình luật pháp và tín ngưỡng ở phần lớn thế giới.</li>
      </ul>`,
    cam: { target: [ST.roots, 0, -1.8], az: 0, el: 40, dist: 46 }, lit: 'judaism', look: L0, scene: 'roots',
    fig: "Ba đức tin từ một cội rễ",
  },
];

export const PLATES = {
  land: { text: "Tây Nam Á và Ai Cập: sông Nile ở phía tây, sông Tigris và Euphrates ở phía đông, sa mạc Ả Rập ở giữa.", facts: () => [] },
  rivers: { text: "Sông Nile, và các sông Euphrates và Tigris: những thung lũng sông của các nền văn minh đầu tiên, nằm hai bên Canaan.", facts: () => [] },
  canaan: { text: "Canaan: vùng đất giữa sông Jordan và Địa Trung Hải, ở ngã tư của Ai Cập và Lưỡng Hà.", facts: () => [] },
  kingdom: { text: "Vương quốc thống nhất của Saul, David và Solomon, như Kinh Thánh mô tả (đường viền được đơn giản hóa).", facts: () => [["David", `about ${yr(M.DAVID)}`], ["Đền thờ Thứ nhất", `about ${yr(M.SOLOMON)}`]] },
  israel: { text: "Vương quốc Israel, ở phía bắc, sau khi chia tách.", facts: s => [['capital', "Samaria"], ['now', M.kingStage(M.kingYear(s.c))], ["rơi vào tay Assyria", `about ${yr(M.ASSYRIA)}`]] },
  judah: { text: "Vương quốc Judah, ở phía nam, với Jerusalem và Đền thờ.", facts: s => [['capital', "Jerusalem"], ['year', `about ${yr(Math.round(M.kingYear(s.c) / 10) * 10)}`], ["rơi vào tay Babylon", yr(M.EXILE.fall)]] },
  abraham: { text: "Hành trình của Abraham từ Ur đến Canaan, như sách Sáng Thế kể. Các nhà sử học không có ghi chép nào về nó ngoài Kinh Thánh.", facts: () => [['from', "Ur, ở Lưỡng Hà"], ["qua", "Harran"], ['to', "Canaan"]] },
  exile: { text: "Con đường đi đày: từ Jerusalem, vòng quanh sa mạc dọc Lưỡi liềm Màu mỡ, đến Babylon.", facts: s => { const y = M.exYear(s.c); return [['year', `about ${yr(Math.round(y))}`], ['now', M.exStage(y)]]; } },
  places: { text: "Các địa danh trong các câu chuyện và trong lịch sử.", facts: () => [["Ur", "thành phố quê hương của Abraham, theo sách Sáng Thế"], ["Jerusalem", "kinh đô của David và của Judah"], ["Samaria", "kinh đô của Israel"], ["Babylon", "nơi những người bị lưu đày bị đưa đến"], ["Nineveh", "kinh đô của Assyria"]] },
  sinai: { text: "Núi Sinai, nơi Kinh Thánh nói Moses nhận các điều răn. Không ai biết chắc nó nằm ở đâu.", facts: () => [] },
  tablets: { text: "Mười Điều Răn trên hai tấm bia đá.", facts: () => M.TEN.map((t, i) => [`${i + 1}`, t]) },
  law: { text: "Điều răn đang được đọc.", facts: s => [['number', `${M.tabStep(s.c) + 1} of ${M.TEN.length}`], ['commandment', M.TEN[M.tabStep(s.c)]]] },
  scroll: { text: "Một cuộn Torah: năm cuốn sách của Moses, viết tay bằng tiếng Hebrew trên giấy da.", facts: () => M.BOOKS.map((b, i) => [`book ${i + 1}`, b]) },
  book: { text: "Cuốn sách mà cuộn đang mở ra.", facts: s => [['book', M.BOOKS[M.bookAt(s.c)]]] },
  tanakh: { text: "Kinh Thánh Hebrew, Tanakh: tên của nó được tạo từ các chữ cái đầu của ba phần.", facts: () => M.TANAKH },
  diasland: { text: "Thế giới Địa Trung Hải dưới thời La Mã.", facts: () => [] },
  jerusalem: { text: "Jerusalem, nơi Đền thờ Thứ hai đứng cho đến khi người La Mã phá hủy nó.", facts: () => [["Đền thờ bị phá hủy", `${M.TEMPLE_FALL} CE`], ["cuộc nổi dậy bị dẹp tan", `${M.BAR_KOKHBA[1]} CE`]] },
  diaspora: { text: "Cộng đồng hải ngoại: những người Do Thái sống ngoài quê hương, một từ Hy Lạp nghĩa là “sự phân tán”.", facts: () => [] },
  communities: { text: "Một số cộng đồng người Do Thái thời La Mã và sau đó.", facts: () => M.COMMUNITIES.map(([n]) => [n, '']) },
  timeline: { text: "Ba đức tin về một Đức Chúa của Abraham, trên cùng một dòng thời gian.", facts: s => [['year', yr(Math.round(M.rootsYear(s.c) / 10) * 10)]] },
  judaism: { text: "Do Thái giáo: tôn giáo lâu đời nhất trong ba tôn giáo.", facts: () => [['begins', "hơn 3,000 năm trước"]] },
  daughters: { text: "Cơ Đốc giáo và Hồi giáo đều phát triển từ niềm tin vào một Đức Chúa của Do Thái giáo.", facts: () => M.FAITHS.slice(1).map(f => [f.name, `từ khoảng ${yr(f.from)}`]) },
};
