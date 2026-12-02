// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const D = M.DJENNE, Z = M.ZIMB, S = M.SIZE;

export const PAGES = [
  {
    kicker: "Chương 6", title: "Châu Phi", sub: "1100–1980 SCN",
    body: `
      <p class="lede">Mười bốn tác phẩm từ một lục địa có hàng trăm dân tộc và ngôn ngữ: một thành phố đá ở miền nam châu Phi, một nhà thờ Hồi giáo bằng gạch bùn trên vùng đồng bằng ngập lụt của sông Niger, đồ đồng thau từ một cung điện hoàng gia, một chiếc ghế vàng, các tượng, mặt nạ, một bảng ghi nhớ, và một cột chạm khắc mang chữ kí của một bậc thầy nổi tiếng, chỉ thiếu mỗi cái tên.</p>
      <p>Bài học của đơn vị này là về <b>bối cảnh</b>. Hầu hết các tác phẩm này được làm ra để sử dụng: để đeo và nhảy múa, để thỉnh ý, để thề, để hát trên đó, để rước đi. CED nói thẳng: nghệ thuật châu Phi “được tạo ra để trình diễn chứ không chỉ để ngắm nhìn.” Nhìn trong tủ kính bảo tàng, một chiếc mặt nạ đã mất trang phục, âm nhạc, vũ công và khán giả của nó; bài thi hỏi chúng là gì.</p>
      <p>Hình chạy đồng hồ từ ${M.MAP.from} đến ${M.MAP.to}, chậm dần khi gần đến hiện tại: mỗi tác phẩm nhô lên, ${red('red')}, tại vùng quê hương của nó khi đồng hồ chạm đến niên đại của nó. Hầu hết là gần đây, thế kỉ mười chín và hai mươi: gỗ hiếm khi tồn tại lâu hơn ở vùng nhiệt đới.</p>
      <table class="data">
        <tr><th>chủ đề</th><th></th><th>tác phẩm</th></tr>
        <tr><td>6.1</td><td>Bối cảnh văn hóa của nghệ thuật châu Phi</td><td>168–173, 176, 178, 180</td></tr>
        <tr><td>6.2</td><td>Mục đích và khán giả của nghệ thuật châu Phi</td><td>174, 175, 177, 179</td></tr>
        <tr><td>6.3</td><td>Các lí thuyết và cách diễn giải về nghệ thuật châu Phi</td><td>167</td></tr>
      </table>
      <p>Một lời cảnh báo từ CED: người ngoài từ lâu đã sưu tầm và trưng bày nghệ thuật châu Phi như <b>nguyên thủy, vô danh và bất biến</b>. Chúng không phải như vậy. Các nghệ sĩ là những chuyên gia được công nhận, thường làm việc cho những người bảo trợ am hiểu, và các truyền thống thay đổi qua thương mại, chinh phục và tiếp xúc. Đơn vị 6 chiếm khoảng ${M.UNIT.share} phần trắc nghiệm.</p>`,
    cam: { target: [ST.map, 0, 1.0], az: 0, el: 70, dist: 112 }, lit: 'w167', look: {}, scene: 'map',
    fig: "Mười bốn tác phẩm, một lục địa",
  },
  {
    kicker: '6.1', title: "Đại giáo đường Hồi giáo Djenné", sub: "một công trình bằng bùn mà cả thị trấn làm lại mỗi năm",
    body: `
      ${plate(168)}
      <p class="lede">Công trình gạch bùn lớn nhất thế giới nằm trên vùng đồng bằng ngập lụt của sông Bani ở Mali, dựng trên một cái bệ vuông khoảng ${D.side} m mỗi cạnh và cao ${D.plat} m so với quảng trường chợ.</p>
      <p>Nhà thờ Hồi giáo đầu tiên ở đây có từ thế kỉ mười ba, khi, theo biên niên sử của thị trấn, vị vua Koi Kunboro cải sang đạo Hồi và biến cung điện của mình thành một nhà thờ. Vào những năm 1830, nhà cải cách Seku Amadu để nó đổ nát và xây một nhà thờ mộc mạc hơn. Công trình hiện nay được dựng vào ${D.rebuilt[0]}–${D.rebuilt[1]}, dưới ách thống trị thực dân Pháp, bởi hội thợ xây do Ismaila Traoré dẫn đầu, trên nền móng của nhà thờ cũ.</p>
      <p>Nó là <b>gạch mộc</b>: gạch bùn phơi nắng (<i>ferey</i>) xây bằng vữa bùn và trát vữa bùn, tường dày ${D.wall[0]}–${D.wall[1]} cm. Ba tòa tháp nhô lên từ <b>tường qibla</b>, quay về hướng đông, về phía Mecca và hướng ra chợ; trứng đà điểu đặt trên đỉnh tháp. Các trụ chống leo lên tường và kết thúc bằng các đỉnh nhọn phía trên mái. Những bó gỗ cọ, <b>toron</b>, nhô ra khỏi tường thành từng hàng: chúng là giàn giáo vĩnh viễn.</p>
      <p>Chúng cần thiết vì mưa cuốn trôi bùn. Mỗi năm, trước mùa mưa, thị trấn tổ chức lễ hội <b>trát lại vữa</b>: các cậu bé trộn bùn, phụ nữ mang nước, và đàn ông leo lên toron để trát, dưới sự chỉ đạo của hội thợ xây. Công trình tồn tại là nhờ một cộng đồng liên tục làm ra nó: hình thức, vật liệu và đời sống xã hội của nó là một. Các khu phố cổ Djenné là di sản thế giới của UNESCO (${D.unesco}).</p>
      <p>Trong bài thi: vật liệu và khí hậu định hình hình thức và việc bảo dưỡng như thế nào, và các bộ phận của một nhà thờ Hồi giáo (tường qibla, các tháp minaret) trong một truyền thống kiến trúc châu Phi. Hình chạy trong một năm: ${red("bùn mới")} leo lên tường qibla vào mùa xuân, và ${blue('flood')} dâng quanh thị trấn vào mùa mưa, nhưng vẫn nằm dưới bệ.</p>`,
    cam: { target: [ST.djenne, 1.2, 1.2], az: 24, el: 24, dist: 29 }, lit: 'plaster', look: {}, scene: 'djenne',
    fig: "Một năm ở nhà thờ Hồi giáo",
  },
  {
    kicker: '6.1', title: "Phù điêu tường, từ cung điện của Oba", sub: "đồng thau cho những bức tường của vua Benin",
    body: `
      ${plate(169)}
      <p class="lede">Các vị vua (oba) của Benin, nay thuộc miền nam Nigeria, cho bọc các cột gỗ trong cung điện bằng những tấm phù điêu đồng thau hình chữ nhật: còn khoảng ${M.PLAQUE.n} tấm. Tấm này, ở Bảo tàng Metropolitan, cao ${M.PLAQUE.cm} cm.</p>
      <p>Một vị thủ lĩnh chiến binh đứng ở giữa, nhìn thẳng, lớn nhất, nổi cao nhất, đội mũ và đeo cổ áo nạm san hô và một chuỗi vòng cổ răng báo. Các chiến binh đứng hai bên ông, nhỏ hơn; nhỏ hơn nữa là những người hầu, một người cầm quạt, một người thổi kèn. Đây là <b>tỉ lệ theo thứ bậc</b>: kích thước thể hiện địa vị, không phải khoảng cách. Nền được lấp đầy bằng những hoa văn nhỏ khắc rạch.</p>
      <p>Các phù điêu được đúc bởi hội thợ đúc đồng thau hoàng gia, <b>Igun Eronmwon</b>, theo phương pháp <b>sáp mất</b>: một mô hình bằng sáp được phủ đất sét, sáp được nấu chảy ra, và kim loại nóng chảy được rót vào khoảng trống mà nó để lại. Đồng thau và đồng đỏ đến với số lượng lớn cùng các thương nhân Bồ Đào Nha từ cuối thế kỉ mười lăm, thường ở dạng <b>manilla</b> hình móng ngựa dùng làm tiền tệ; đồng thau, không gỉ, là vật liệu của hoàng gia. Truyền khẩu cho rằng các phù điêu có từ thời Oba Esigie và con trai ông vào thế kỉ mười sáu.</p>
      <p>Chúng ghi lại đời sống cung đình, nghi lễ và chiến tranh, và có lẽ được treo theo một trật tự kể chuyện. Khi người Anh đến, chúng đã bị gỡ xuống và cất giữ. Năm ${M.PLAQUE.looted}, một <b>Cuộc Viễn chinh Trừng phạt</b> của Anh đã cướp phá Benin City, đốt cung điện và mang đi hàng nghìn tác phẩm, đó là lí do các phù điêu nay nằm trong các bảo tàng khắp thế giới, và vì sao việc trả lại chúng nay đang được đàm phán.</p>
      <p>Hình: chiều cao của các hình người tính theo phân số của tấm phù điêu, tăng dần theo thứ bậc: ${red("vị thủ lĩnh")}, ${blue("các chiến binh")}, những người hầu. Phía sau, các phù điêu trên một cột cung điện.</p>`,
    cam: { target: [ST.benin - 0.6, 3.0, 0], az: 14, el: 10, dist: 24 }, lit: 'chief', look: {}, scene: 'benin',
    fig: "Kích thước là cấp bậc",
  },
  {
    kicker: '6.1', title: "Sika dwa kofi (Ghế vàng)", sub: "linh hồn của dân tộc Asante, thứ không ai được ngồi lên",
    body: `
      ${plate(170)}
      <p class="lede">Với người Asante (Ashanti) ở Ghana, chiếc ghế không phải đồ nội thất: chiếc ghế của một người chứa một phần tinh thần của người ấy. Chiếc Ghế vàng chứa tinh thần của cả dân tộc, người sống, người đã khuất và những người chưa sinh ra.</p>
      <p>Truyền thuyết kể rằng khoảng năm 1700, thầy tế Okomfo Anokye đã gọi nó từ trên trời xuống đặt vào lòng Osei Tutu, Asantehene (vua) đầu tiên, thống nhất các quốc gia Asante dưới quyền ông. Tên của nó có nghĩa là “chiếc ghế vàng sinh vào thứ Sáu”. Nó là gỗ phủ vàng, cao ${M.STOOL.cm} cm, với hình dạng Asante quen thuộc: một đế hình chữ nhật, một cột giữa có các chân chống ở bốn góc, và một mặt ngồi cong. <b>Chuông</b> và những hình nhỏ bằng vàng đúc của kẻ thù bại trận treo trên đó.</p>
      <p>Nó không bao giờ được ngồi lên và không bao giờ chạm đất. Như CED lưu ý, nó được đặt <b>nằm nghiêng</b> và nằm trên một chiếc ghế riêng của nó. Chỉ Asantehene mới được chạm vào nó; nó chỉ xuất hiện trong những dịp lớn, và nơi cất giữ nó là bí mật. Khi một thủ lĩnh phục vụ tốt qua đời, chiếc ghế của ông được nhuộm đen và giữ làm đền thờ: những chiếc ghế mang theo tổ tiên.</p>
      <p>Năm ${M.STOOL.war}, thống đốc Anh Frederick Hodgson đòi ngồi lên nó. Yêu cầu đó châm ngòi cho <b>Chiến tranh Ghế vàng</b>, do Yaa Asantewaa, Queen Mother (Thái hậu) của Ejisu, lãnh đạo; người Anh không bao giờ có được chiếc ghế. Đây là trường hợp rõ nhất trong chương này về một vật thể <i>chính là</i> nhà nước, không phải hình ảnh của nó.</p>
      <p>Hình vẽ: ${red("Chiếc Ghế vàng")} hạ xuống từ phía trên, xoay sang một bên và đặt lên ${blue("chiếc ghế riêng của nó")}.</p>`,
    cam: { target: [ST.stool, 2.4, 0], az: 18, el: 30, dist: 17 }, lit: 'goldstool', look: {}, scene: 'stool',
    fig: "Nằm nghiêng, trên chiếc ghế riêng của nó",
  },
  {
    kicker: '6.1', title: "Ndop của vua Mishe miShyaang maMbul", sub: "một bức chân dung được nhận ra bằng biểu tượng, không phải bằng khuôn mặt",
    body: `
      ${plate(171)}
      <p class="lede">Vương quốc Kuba ở vùng Kasai (Cộng hòa Dân chủ Congo) tưởng niệm các vị vua của mình (mỗi vị là một <i>nyim</i>) bằng những tượng gỗ gọi là <b>ndop</b>. Pho tượng này, cao ${M.NDOP.cm} cm, ở Bảo tàng Brooklyn, được xác định là Mishe miShyaang maMbul, người trị vì khoảng 1760–1780.</p>
      <p>Mọi ndop theo cùng một công thức: nhà vua ngồi xếp bằng trên một bệ, điềm tĩnh và đối xứng, mặc lễ phục hoàng gia, đội mũ có lưỡi trai (<i>shody</i>), đeo thắt lưng, vòng tay và đồ trang sức vai. Cái đầu rất lớn, khoảng một phần ba pho tượng: tỉ lệ theo ý niệm, không theo giải phẫu. Khuôn mặt không phải chân dung giống người thật. Điều phân biệt vị vua này với vị vua khác là <b>ibol</b>, một biểu tượng riêng được chạm trên bệ trước mặt ông: với vị vua này, là một chiếc trống có một bàn tay đặt trên đó.</p>
      <p>Truyền thống Kuba ghi công vị vua sáng lập Shyaam aMbul aNgoong đã bắt đầu tục lệ này. Một ndop không chỉ là bản ghi: nó được cho là chứa “bản sao” của nhà vua. Nó được giữ cùng các bà vợ của ông, những người chăm sóc nó như chăm sóc ông và chạm vào nó để cầu sinh nở an toàn, và một vị vua mới dành thời gian ở riêng với pho tượng của người tiền nhiệm. Bề mặt được chà bằng <i>tukula</i>, bột gỗ camwood đỏ.</p>
      <p>Trong kì thi: các chân dung hoàng gia lí tưởng hóa gọi tên một nhà cai trị bằng một biểu tượng thay vì một khuôn mặt; hãy so sánh công thức của nhà cai trị với các tượng hoàng gia Ai Cập. Hình vẽ: ${red("ibol")} trước nhà vua, và trong ${blue('blue')} phần chiều cao mà cái đầu chiếm.</p>`,
    cam: { target: [ST.ndop, 1.4, 0], az: 18, el: 10, dist: 15 }, lit: 'ibol', look: {}, scene: 'ndop',
    fig: "Đầu và biểu tượng",
  },
  {
    kicker: '6.1', title: "Tượng quyền năng (Nkisi n’kondi)", sub: "một hình tượng săn lùng kẻ làm điều sai trái, từng chiếc đinh một",
    body: `
      ${plate(172)}
      <p class="lede">Một <b>nkisi</b> của người Kongo là một vật chứa các sức mạnh tâm linh; một <b>nkondi</b> (“thợ săn”) là loại săn lùng kẻ làm điều sai trái. Pho tượng này, cao ${M.NKISI.cm} cm, ở Viện Nghệ thuật Detroit, đến từ vùng sông Chiloango.</p>
      <p>Một thợ chạm làm ra pho tượng, nhưng một chuyên gia nghi lễ, <b>nganga</b>, làm cho nó có tác dụng: ông nạp vào nó <b>bilongo</b>, các thứ thuốc làm từ đất, thực vật và những chất khác, nhét vào bụng và niêm kín sau một tấm <b>gương</b> hoặc kính. Tấm gương được cho là cho phép linh hồn nhìn vào thế giới của người chết và dò ra con mồi. Pho tượng đứng chồm người về phía trước, hai tay chống hông, sẵn sàng hành động, là tư thế của các tượng cùng loại.</p>
      <p>Bề mặt của nó tua tủa <b>đinh và lưỡi dao</b>. Mỗi chiếc được nganga đóng vào vì một khách hàng: để niêm phong một lời thề hay một thỏa thuận, để dàn xếp một tranh chấp, để cầu trừng phạt một kẻ trộm hay kẻ nói dối. Một cái chốt có thể đánh dấu một việc đã giải quyết, một chiếc đinh đóng sâu đánh dấu một tội nặng. Các bên trong thỏa thuận có thể liếm chiếc đinh trước. Đóng đinh vào là đánh thức nkondi, thậm chí làm nó nổi giận, để hành động. Pho tượng là bản ghi những lời hứa của một cộng đồng: nó chỉ hoàn tất khi không còn được dùng nữa.</p>
      <p>Vào cuối thế kỉ XIX, các nhà truyền giáo tịch thu và đốt những pho tượng như vậy vì coi là “vật thần” (fetish), bằng chứng của phép thuật; các quan chức thuộc địa và nhà sưu tầm mang những pho khác về châu Âu như những món đồ lạ. Trong kì thi: một vật thể có ý nghĩa nằm ở việc sử dụng, do nhiều hơn một chuyên gia làm ra, và bị thay đổi bởi mỗi lần sử dụng. Hình vẽ: ${red('nails')} được thêm vào từng chiếc một qua mỗi vòng lặp (một hình vẽ, không phải đếm số đinh thật), và ${blue("tấm gương")} trên phần thuốc.</p>`,
    cam: { target: [ST.nkisi, 1.8, 0], az: 16, el: 10, dist: 17 }, lit: 'nails', look: {}, scene: 'nkisi',
    fig: "Một chiếc đinh cho mỗi lời thề",
  },
  {
    kicker: '6.1', title: "Mặt nạ nữ (Pwo)", sub: "vẻ đẹp của một người phụ nữ, do một người đàn ông nhảy múa",
    body: `
      ${plate(173)}
      <p class="lede">Chiếc mặt nạ <b>pwo</b> của người Chokwe thể hiện một người phụ nữ lí tưởng: trẻ, đẹp, là một người mẹ. Chiếc này, cao ${S.pwo} cm, ở Bảo tàng Nghệ thuật Châu Phi Quốc gia của Smithsonian, là gỗ chạm với kiểu tóc bằng sợi và khuyên tai kim loại.</p>
      <p>Khuôn mặt nhẵn và điềm đạm, đôi mắt khép hờ, miệng mở để lộ hàm răng được mài nhọn. Các vết sẹo trang trí được chạm nổi: trên trán là <b>cingelyengelye</b>, một dấu hình chữ thập (có lẽ được mô phỏng theo những cây thánh giá mà các nhà truyền giáo dòng Capuchin phát ra, đeo như một biểu tượng), và những dấu như giọt lệ dưới mắt. Phụ nữ Chokwe từng mang những dấu như vậy.</p>
      <p>Pwo tôn vinh phụ nữ, và tổ mẫu sáng lập của dòng tộc. Nhưng nó do đàn ông chạm và <b>do đàn ông đeo</b>: người nhảy, trong mặt nạ và trang phục, bắt chước bước đi của một người phụ nữ. Pwo xuất hiện trong các lễ mừng và, trong quá khứ gần đây, tại <b>mukanda</b>, lễ khai tâm của các cậu bé. Một thợ chạm có thể mô phỏng mặt nạ theo một người phụ nữ mà ông ngưỡng mộ, nhưng khuôn mặt thể hiện một lí tưởng, không phải một con người; khi người nhảy qua đời, chiếc mặt nạ được chôn cùng ông.</p>
      <p>Trong kì thi: giới tính và trình diễn (một lí tưởng nữ do đàn ông biểu diễn), và chiếc mặt nạ như một phần của một chỉnh thể: trang phục, âm nhạc, điệu múa, khán giả. Hình vẽ: chiếc mặt nạ xoay, ${red('scarification')} của nó màu đỏ và ${blue('coiffure')} màu lam, và một người đàn ông nhảy với nó.</p>`,
    cam: { target: [ST.pwo + 1.3, 1.7, 0], az: 8, el: 8, dist: 16 }, lit: 'marks', look: {}, scene: 'pwo',
    fig: "Mặt nạ và người nhảy",
  },
  {
    kicker: '6.1', title: "Ikenga (tượng thờ)", sub: "bàn tay phải của người đàn ông, sức mạnh và thành công của anh ta",
    body: `
      ${plate(176)}
      <p class="lede">Với người Igbo ở đông nam Nigeria, sức mạnh để đạt được thành tựu của một người đàn ông, để làm ruộng, chiến đấu, buôn bán và thăng cấp, được tin là nằm ở <b>bàn tay phải</b> của anh. Một <b>ikenga</b> là đền thờ sức mạnh đó.</p>
      <p>Loại công phu nhất là một người đàn ông ngồi với <b>sừng cừu đực</b> trên đầu, một <b>con dao</b> ở tay phải và một chiếc ngà hay một cái đầu bị chặt ở tay trái. Cặp sừng tượng trưng cho quyết tâm: như một câu tục ngữ Igbo nói, cừu đực húc bằng đầu. Con dao là bàn tay hành động. Những ikenga đơn giản hơn chỉ là một cái đầu có sừng trên một hình trụ; những cái lớn nhất, do cả một dòng tộc hay một nhóm cùng tuổi sở hữu, có thể cao hơn một mét.</p>
      <p>Một ikenga thuộc về một người đàn ông (đôi khi là một phụ nữ có địa vị cao). Nó được làm lễ thánh hiến trước họ hàng của anh, và anh dâng lễ vật cho nó, gồm khoai mỡ, hạt kola, rượu hay một con gà trống. Nó gắn với thần cá nhân (<i>chi</i>) và tham vọng riêng của anh: khi anh chết, nó bị bẻ ra hoặc phá hủy. Từ này thường được giải thích là “nơi của sức mạnh”, dù nghĩa chính xác của nó còn tranh luận.</p>
      <p>Trong kì thi: nghệ thuật mang tính cá nhân và chủ động, một vật thể cầu xin thành công thay vì thể hiện nó. Hình vẽ: ${red("cặp sừng")} và ${blue("con dao")} ở bàn tay phải, trên một hình tượng ngồi.</p>`,
    cam: { target: [ST.ikenga, 1.6, 0], az: 16, el: 10, dist: 14 }, lit: 'horns', look: {}, scene: 'ikenga',
    fig: "Sừng và bàn tay phải",
  },
  {
    kicker: '6.1', title: "Mặt nạ voi Aka", sub: "hạt cườm, voi và báo: nghệ thuật của triều đình một vị vua",
    body: `
      ${plate(178)}
      <p class="lede">Ở vùng đồng cỏ phía tây Cameroon, các vương quốc Bamileke do một vị vua, <b>fon</b>, cai trị. Chỉ có một hội, <b>Kuosi</b>, được phép nhảy mặt nạ voi; các thành viên của nó là hoàng tộc, người giữ danh hiệu, người giàu và các chiến binh vĩ đại, và nó khởi đầu là một hội chiến binh.</p>
      <p>Chiếc mặt nạ là một cái mũ trùm bằng vải che đầu người nhảy, với hai <b>tai</b> tròn lớn và hai dải dài, một dải rủ phía trước, một dải rủ phía sau: vòi voi. Nó được phủ <b>hạt cườm thủy tinh</b> nhập từ châu Âu (từ Venice và Bohemia), đắt tiền và là dấu hiệu của sự giàu có, được khâu thành những họa tiết <b>hình tam giác</b> gợi những đốm của loài báo. Một chiếc ở Bảo tàng Metropolitan cao ${S.aka} cm.</p>
      <p>Voi và báo là những con vật của hoàng gia: fon được tin là có thể hóa thành voi, báo có thể mang hình người. Người nhảy còn khoác da báo, đội mũ lông vũ và mặc đầy đủ trang phục, và biểu diễn tại các hội họp của Kuosi, trước đây cứ hai năm tổ chức một lần, và tại tang lễ của các thành viên và các vị vua. Chiếc mặt nạ phô bày quyền lực của fon và sự giàu có của hội.</p>
      <p>Trong kì thi: thương mại (hạt cườm nhập khẩu) như một chất liệu của quyền lực địa phương; một chiếc mặt nạ như một phần của trang phục và màn trình diễn. Hình vẽ: ${red("những hình tam giác hạt cườm")} trên các dải vòi và ${blue("đôi tai")}.</p>`,
    cam: { target: [ST.aka, 2.1, 0], az: 24, el: 10, dist: 17 }, lit: 'beads', look: {}, scene: 'aka',
    fig: "Tai, vòi và đốm báo",
  },
  {
    kicker: '6.1', title: "Cột hiên của vị vua ngự trên ngai và người vợ cả", sub: "Olowe xứ Ise, bậc thầy đã chạm khắc cung điện",
    body: `
      ${plate(180)}
      <p class="lede">Nhà điêu khắc người Yoruba <b>${work(180).artist}</b> (mất năm 1938) được biết đến bằng tên, và được ca ngợi khi còn sống trong <i>oriki</i>, những bài thơ ca ngợi. Khoảng 1910–1914, ông chạm các cột cho hiên cung điện của Ogoga (vua) xứ Ikere; chiếc này, cao ${S.olowe} cm, ở Viện Nghệ thuật Chicago.</p>
      <p>Nó nâng một mái nhà, và các hình tượng gánh lấy nó. Nhà vua ngồi trên ngai, đội một chiếc vương miện nón cao đính hạt cườm, trên đỉnh có một con chim: sự che chở của các bà mẹ tổ tiên. Phía sau ông, cao hơn nhiều, là <b>người vợ cả</b> của ông, hai tay đặt trên lưng ngai, đầu vươn tới mái. Dưới chân ông, nhỏ bé, một người vợ lẽ quỳ và một người thổi sáo đứng.</p>
      <p>Tỉ lệ chính là ý nghĩa. Nhà vua nhỏ; người vợ cả sừng sững: bà bảo vệ lợi ích của ông, được cho là có óc phán đoán chính trị và hiểu biết tâm linh, và trong lễ đăng quang bà đặt vương miện lên đầu ông. Olowe chạm sâu, giải phóng các hình tượng khỏi thân gỗ để khoảng không mở ra giữa chúng, và kéo dài cổ cùng đầu của chúng. Vẫn còn dấu vết sơn xanh lam, đỏ và trắng.</p>
      <p>Trong kì thi: một nghệ sĩ châu Phi được nêu tên, trái với quan niệm cũ rằng nghệ thuật châu Phi là vô danh; nghệ thuật hoàng gia và quyền lực của phụ nữ; kiến trúc và điêu khắc là một. Năm 1924, một cặp cửa cung điện của ông được trưng bày ở London tại Triển lãm Đế quốc Anh. Hình vẽ: ${red("người vợ cả")} và ${blue("nhà vua")}, và một khối ma (ghost block), phần gỗ mà Olowe đã đục bỏ.</p>`,
    cam: { target: [ST.olowe, 2.7, 0], az: 18, el: 10, dist: 22 }, lit: 'wife', look: {}, scene: 'olowe',
    fig: "Người vợ nâng mái nhà",
  },
  {
    kicker: '6.2', title: "Mặt nạ chân dung (Mblo)", sub: "bản sao của một người phụ nữ, nhảy múa bên cạnh bà",
    body: `
      ${plate(174)}
      <p class="lede">Người Baule ở Bờ Biển Ngà nhảy mặt nạ để giải trí cũng như để làm lễ. Mặt nạ chân dung <b>Mblo</b> tôn vinh một người cụ thể được ngưỡng mộ; chiếc nổi tiếng nhất, của thợ chạm Owie Kimou, miêu tả một người phụ nữ tên Moya Yanso, cao ${S.mblo} cm.</p>
      <p>Khuôn mặt của nó được lí tưởng hóa, không giống người thật: trán cao (sự khôn ngoan), mắt cụp xuống, hé nhỏ (sự khiêm tốn và tiết chế), miệng nhỏ, mũi dài, sẹo trang trí ở thái dương, kiểu tóc được chải chuốt cẩn thận, và bề mặt bóng. Người Baule gọi chiếc mặt nạ như vậy là <b>ndoma</b> của người đó, “bản sao” hay người trùng tên.</p>
      <p>Chồng bà đặt làm chiếc mặt nạ và tự nhảy với nó; sau này các con trai ông nhảy. Việc đeo mặt nạ là đặc quyền của đàn ông, nhưng Moya Yanso, một người nhảy giỏi, đã ra biểu diễn cùng chiếc mặt nạ của mình hết buổi này đến buổi khác trong phần lớn tuổi trưởng thành. Vì vậy khán giả thấy chân dung và con người đứng cạnh nhau: một bức chân dung được hoàn thiện bởi chính nhân vật của nó. Ở làng bà, các điệu nhảy được gọi là <i>Gbagba</i>. Truyền thống mặt nạ chân dung kết thúc vào đầu những năm 1980.</p>
      <p>Nhà sử học nghệ thuật Susan Vogel, người làm việc giữa người Baule từ những năm 1960, đã thu thập lịch sử của chiếc mặt nạ này. Trong kì thi: mục đích và khán giả (giải trí, tôn vinh), và cách một bức chân dung có thể được lí tưởng hóa mà vẫn là của một người nào đó. Hình vẽ: người nhảy trong ${red("chiếc mặt nạ")} bên cạnh ${blue("người phụ nữ mà nó miêu tả")}.</p>`,
    cam: { target: [ST.mblo, 1.6, 0], az: 6, el: 10, dist: 16 }, lit: 'mblo', look: {}, scene: 'mblo',
    fig: "Chiếc mặt nạ và người mẫu của nó",
  },
  {
    kicker: '6.2', title: "Mặt nạ Sowei của hội Sande", sub: "chiếc mặt nạ hiếm hoi do phụ nữ đeo",
    body: `
      ${plate(175)}
      <p class="lede">Hội <b>Sande</b> của người Mende và các nước láng giềng ở Sierra Leone và Liberia là một hiệp hội của phụ nữ giáo dục các cô gái và đưa họ vào tuổi trưởng thành. Các mặt nạ dạng mũ trùm của hội là truyền thống hóa trang duy nhất được biết trong đó mặt nạ <b>do phụ nữ đeo</b>.</p>
      <p>Một nữ chức sắc cao cấp, một <b>sowei</b> (từ này có nghĩa là thuốc của hội và người phụ nữ giữ nó), đeo chiếc mặt nạ, cùng trang phục bằng sợi cọ raffia, vào cuối khóa huấn luyện của các tân thành viên. Chiếc mặt nạ che toàn bộ đầu. Nó thể hiện lí tưởng của người Mende về một người phụ nữ: kiểu tóc tết công phu, trán rộng và nhẵn, mắt hẹp, miệng nhỏ khép, và <b>chiếc cổ có vòng</b>.</p>
      <p>Các vòng có hai cách hiểu không loại trừ nhau. Chúng là những nếp thịt của một người phụ nữ khỏe mạnh, được nuôi dưỡng tốt và xinh đẹp; và chúng là những gợn sóng trên mặt nước khi linh hồn Sande, sống dưới đáy sông, trồi lên từ đó. Bề mặt đen bóng là làn da được thoa dầu, và là màu tối của lòng sông. Các mặt nạ do đàn ông chạm nhưng thuộc về phụ nữ.</p>
      <p>Trong kì thi: ai làm, ai đeo và ai sở hữu; chiếc mặt nạ như linh hồn của hội được làm cho hiện diện tại một bước ngoặt trong cuộc đời các cô gái. Hình vẽ: chiếc mặt nạ nhô lên từ ${blue("mặt nước")}, ${red("những vòng cổ")} lan ra như những gợn sóng.</p>`,
    cam: { target: [ST.sowei, 1.1, 0], az: 14, el: 18, dist: 14 }, lit: 'rings', look: {}, scene: 'sowei',
    fig: "Trồi lên từ mặt nước",
  },
  {
    kicker: '6.2', title: "Lukasa (bảng ghi nhớ)", sub: "lịch sử được đọc bằng cách chạm tay",
    body: `
      ${plate(177)}
      <p class="lede">Vương quốc Luba trỗi dậy ở vùng trũng Upemba, miền nam Cộng hòa Dân chủ Congo. Lịch sử của nó được hội <b>Mbudye</b> lưu giữ, các thành viên của hội là những “người của kí ức”, với một tấm bảng nhỏ cầm tay, <b>lukasa</b>.</p>
      <p>Tấm bảng có hình đồng hồ cát, dài khoảng ${S.lukasa} cm, thắt ở giữa để vừa với bàn tay trái. Mặt của nó đính đầy <b>hạt cườm</b>, vỏ sò và đinh kim loại, thành từng cụm và hàng; mặt sau được chạm hoa văn hình học. Người đọc lướt ngón trỏ tay phải trên đó, và các hạt cườm gợi nhắc phần tụng đọc: những hạt lớn có vòng hạt nhỏ quanh có thể tượng trưng cho các thủ lĩnh và nơi thiêng, các hàng cho đường đi và các cuộc di cư. Chủ đề của nó là nguồn gốc của vương quốc, các anh hùng sáng lập và danh sách các vị vua.</p>
      <p>Lukasa không phải là một văn bản nói đi nói lại cùng một điều. Người đọc điều chỉnh lời kể cho phù hợp với dịp và khán giả, và hai người đọc có thể đọc cùng một tấm bảng theo hai cách khác nhau. Nó là một công cụ cho màn trình diễn, và nó mang lại trọng lượng chính trị cho Mbudye: họ lưu giữ và diễn giải lịch sử làm cho các vị vua có tính chính danh.</p>
      <p>Trong kì thi: nghệ thuật như một bản ghi và một trợ giúp trí nhớ, tri thức do các chuyên gia nắm giữ (CED: các lịch sử “thường được hát hoặc tụng” và “theo truyền thống là trách nhiệm của các chuyên gia”). Hình vẽ: ${red("con đường của người đọc")} từ ${blue("từ hạt cườm này đến hạt cườm khác")}.</p>`,
    cam: { target: [ST.lukasa, 1.0, 0.3], az: 0, el: 30, dist: 14 }, lit: 'path', look: {}, scene: 'lukasa',
    fig: "Một lần đọc số",
  },
  {
    kicker: '6.2', title: "Tượng giữ thánh cốt (byeri)", sub: "một người canh giữ trên chiếc hộp đựng xương tổ tiên",
    body: `
      ${plate(179)}
      <p class="lede">Người Fang ở nam Cameroon và Gabon giữ sọ và xương của những tổ tiên quan trọng trong những <b>hộp vỏ cây</b> hình trụ. Trên nắp đặt một tượng gỗ chạm, hai chân buông thõng qua mép: <b>byeri</b>, người canh giữ di cốt. Một pho ở Bảo tàng Brooklyn cao ${S.byeri} cm.</p>
      <p>Nó nhìn thẳng và đối xứng, bất động và vô cảm. Nó kết hợp cái đầu lớn và chi ngắn của một đứa trẻ sơ sinh với thân mình dài, vạm vỡ của một người trưởng thành: một sự cân bằng của các mặt đối lập mà người Fang ngưỡng mộ, và có lẽ là mối liên kết giữa cái chết và sự tái sinh. Bề mặt sẫm và bóng nhờ dầu cọ thoa lên trong các nghi thức thanh tẩy và lễ vật. Những tượng này tượng trưng cho tổ tiên; chúng không phải chân dung.</p>
      <p>Di cốt là vật thiêng; pho tượng canh giữ chúng. Ở lễ khai tâm vào giáo phái byeri, các pho tượng được lấy ra khỏi hộp và điều khiển như con rối, trong những màn trình diễn tái hiện việc đánh thức người chết.</p>
      <p>Khi người Fang từ bỏ phần lớn tôn giáo cũ của họ vào đầu thế kỉ XX, hầu hết các pho tượng này đến các bộ sưu tập phương Tây. Các nhà buôn Paris bán chúng cho các nghệ sĩ: pho này thuộc về Paul Guillaume, người bán các tác phẩm châu Phi cho Picasso. Những người theo chủ nghĩa hiện đại quý các tượng như vậy vì hình thức, tách khỏi công dụng: một ví dụ về kiểu tiếp nhận mà CED cảnh báo. Hình vẽ: ${red("người canh giữ")}, được nhấc lên khỏi ${blue("chiếc hộp")} cho nghi lễ rồi đặt lại.</p>`,
    cam: { target: [ST.byeri, 2.0, 0], az: 24, el: 12, dist: 15 }, lit: 'byeri', look: {}, scene: 'byeri',
    fig: "Người canh giữ di cốt",
  },
  {
    kicker: '6.3', title: "Great Zimbabwe", sub: "một thành phố đá, và một thế kỉ tranh luận xem ai đã xây nên nó",
    body: `
      ${plate(167)}
      <p class="lede">Trên một cao nguyên ở đông nam Zimbabwe là tàn tích của một thành phố do tổ tiên của người <b>Shona</b> xây khoảng giữa 1000 và 1400: một Quần thể Đồi trên một ngọn đồi granite, một thung lũng nhà ở, và <b>Great Enclosure</b>, công trình lớn nhất của nó.</p>
      <p>Bức tường ngoài của nó dài khoảng ${Z.len} m và cao tới ${Z.h} m, và có chỗ dày ${Z.thick} m: <b>các khối đá granite xếp theo hàng</b>, được tách từ nền đá và xếp thành các hàng ngang phẳng không dùng vữa, uốn theo địa hình. Một dải hoa văn chữ V (zigzag) chạy dọc đỉnh tường ở phía gần <b>tháp hình nón</b> nhất, một tòa tháp đặc cao khoảng ${Z.tower} m và rộng ${Z.towerD} m. Một <b>lối đi song song</b> hẹp chạy giữa bức tường ngoài và một bức tường trong hướng về nó. Tháp là gì thì chưa rõ; nó có thể tượng trưng cho một kho thóc, nhà cai trị là người ban phát ngũ cốc.</p>
      <p>Thành phố giàu lên nhờ buôn bán: vàng và ngà voi đi đến các cảng Swahili ở bờ biển, còn đồ sứ Trung Quốc và gốm Ba Tư quay trở về. Tám con chim chạm bằng đá xà phòng, đặt trên các cột, được tìm thấy tại địa điểm này.</p>
      <p>Đây là trường hợp của chương này về <b>cách diễn giải bị định hình bởi thiên kiến</b>. Những người châu Âu đến địa điểm này không tin người châu Phi đã xây nó: Karl Mauch (1871) gắn nó với nữ hoàng Sheba; J. Theodore Bent (1891) với một chủng tộc phương bắc từ Ả Rập; và những người đào bới đầu tiên đã phá hủy các lớp chứa bằng chứng. Các nhà khảo cổ David Randall-MacIver (1905) và Gertrude Caton-Thompson (1929) đã chứng minh nó thuộc thời trung đại và là của châu Phi. Chính quyền thiểu số da trắng của Rhodesia tiếp tục thúc đẩy thuyết người nước ngoài. Khi độc lập vào năm 1980, đất nước lấy tên của tàn tích, và hình một con chim đá xà phòng cho lá cờ; UNESCO ghi danh địa điểm này vào năm ${Z.unesco}.</p>
      <p>Hình vẽ: bức tường nâng lên ${Z.courses} hàng đá đến chiều cao đầy đủ quanh ${red("tháp hình nón")}, rồi các cách đọc lần lượt hiện ra.</p>`,
    cam: { target: [ST.zimbabwe, 0.6, 0.4], az: 16, el: 34, dist: 36 }, lit: 'tower', look: {}, scene: 'zimbabwe',
    fig: "Từng hàng đá một",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).culture, work(n).place].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });
const W = n => [['date', work(n).date], ['medium', work(n).medium]];

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  // Djenné
  mosque: { text: `Nhà thờ Hồi giáo lớn: gạch bùn phơi nắng, vữa bùn và lớp trát bùn; ba tòa tháp trên tường qibla, các trụ chống kết thúc bằng chóp nhọn, và các hàng toron (bó gỗ cọ) để lại trong tường làm giàn giáo.`, facts: () => [['founded', "thế kỉ XIII"], ['rebuilt', `${D.rebuilt[0]}–${D.rebuilt[1]}`]] },
  platform: { text: `Nền, khoảng ${D.side} m mỗi cạnh vuông và cao ${D.plat} m so với chợ, giữ cho nhà thờ Hồi giáo ở trên mực lũ của sông Bani.`, facts: () => [['side', `khoảng ${D.side} m`], ['height', `khoảng ${D.plat} m`]] },
  plaster: { text: "Việc trát lại: mỗi năm trước mùa mưa cả thị trấn trát một lớp bùn mới lên các bức tường, trèo lên các toron, dưới sự điều hành của phường hội thợ xây.", facts: s => [['month', M.monthOf(M.U(s, 'djenne'))], ['coat', `${Math.round(M.plasterU(M.U(s, 'djenne')) * 100)}% chiều cao tường`]] },
  flood: { text: "Sông Bani vào mùa lũ. Trong mùa mưa nước bao quanh Djenné; cái nền giữ nhà thờ Hồi giáo ở trên mực nước.", facts: s => [['month', M.monthOf(M.U(s, 'djenne'))]] },
  // Benin
  pillar: { text: `Một cột gỗ của cung điện Oba, bọc các tấm đồng thau. Khoảng ${M.PLAQUE.n} tấm còn lại; chúng đã được tháo xuống và cất đi trước ${M.PLAQUE.looted}.`, facts: () => [['plaques', `about ${M.PLAQUE.n}`], ['taken', `${M.PLAQUE.looted}, bởi một đoàn thám hiểm của Anh`]] },
  plaque: { text: `Tấm phù điêu: đồng thau đúc, ${M.PLAQUE.cm} × ${M.PLAQUE.w} cm, làm bằng phương pháp sáp mất bởi phường hội thợ đúc hoàng gia.`, facts: () => [['size', `${M.PLAQUE.cm} × ${M.PLAQUE.w} cm`], ...W(169)] },
  ...Object.fromEntries(M.RANKS.map(r => [r.key, { text: `${r.name}: khoảng ${Math.round(r.h * 100)}% chiều cao của tấm phù điêu. Tỉ lệ theo thứ bậc: càng quan trọng thì càng lớn.`, facts: () => [['height', `${Math.round(r.h * 100)}% của tấm phù điêu`]] }])),
  // the Golden Stool
  goldstool: { text: `Chiếc Ghế vàng: gỗ phủ vàng, cao ${M.STOOL.cm} cm, treo chuông và các hình vàng đúc. Nó chứa linh hồn của dân tộc Asante và không bao giờ được ngồi lên.`, facts: () => [['height', `${M.STOOL.cm} cm`], ...W(170)] },
  ownstool: { text: "Chiếc ghế mà nó đặt lên: Ghế vàng không bao giờ chạm đất. Nó nằm nghiêng trên một chiếc ghế riêng của nó.", facts: () => [['never', "trên mặt đất"]] },
  // ndop
  ndop: { text: `Ndop: một vị vua Kuba, ngồi xếp bằng trên một cái bệ, trong lễ phục. Bảo tàng Brooklyn, ${M.NDOP.cm} cm.`, facts: () => [['height', `${M.NDOP.cm} cm`], ...W(171)] },
  head: { text: "Cái đầu, khoảng một phần ba pho tượng: tỉ lệ như một lời khẳng định tầm quan trọng, không phải giải phẫu. Chiếc mũ có lưỡi trai là lễ phục hoàng gia.", facts: () => [['head', "khoảng ⅓ pho tượng"]] },
  ibol: { text: "Ibol: biểu tượng riêng của mỗi vị vua, được chạm trước mặt ông. Với Mishe miShyaang maMbul, là một chiếc trống có một bàn tay.", facts: () => [['ibol', "một chiếc trống có một bàn tay"]] },
  // nkisi
  nkisi: { text: `Tượng quyền năng: gỗ chạm, chứa thuốc và đóng đầy đinh và lưỡi dao do nganga. Viện Nghệ thuật Detroit, ${M.NKISI.cm} cm.`, facts: () => [['height', `${M.NKISI.cm} cm`], ...W(172)] },
  nails: { text: "Đinh và lưỡi dao: mỗi cái là một lời thề được niêm phong, một thỏa thuận đã lập, một kẻ làm điều sai trái bị nêu tên. Đóng vào là đánh thức pho tượng hành động.", facts: s => [["trong vòng lặp này", `Đã vẽ ${M.nailsIn(M.U(s, 'nkisi'))} chiếc đinh`]] },
  mirror: { text: "Túi thuốc (bilongo) trong bụng tượng, được niêm sau một tấm gương, qua đó người ta tin rằng linh hồn nhìn thấy.", facts: () => [['bilongo', "đất, cây cỏ và các chất khác"]] },
  // Pwo
  pwo: { text: `Mặt nạ Pwo: gỗ chạm, kiểu tóc bằng sợi, khuyên tai kim loại; mắt khép hờ, răng mài nhọn. Smithsonian, ${S.pwo} cm.`, facts: () => [['height', `${S.pwo} cm`], ...W(173)] },
  marks: { text: "Vết sẹo trang trí: cingelyengelye hình chữ thập trên trán và những vệt nước mắt dưới mắt, dấu hiệu vẻ đẹp của một phụ nữ Chokwe.", facts: () => [['forehead', 'cingelyengelye']] },
  coif: { text: "Kiểu tóc: sợi xoắn, nhuộm màu, đặt lên chiếc đầu chạm khắc.", facts: () => [['material', "sợi thực vật"]] },
  dancer: { text: "Vũ công: một người đàn ông, trong mặt nạ và trang phục, nhảy những bước múa của phụ nữ.", facts: () => [["do ai đeo", 'men']] },
  // Ikenga
  ikenga: { text: "Ikenga: một người đàn ông ngồi với sừng cừu, một con dao ở tay phải, một chiếc ngà ở tay trái. Một đền thờ cho thành tựu của một người.", facts: () => W(176) },
  horns: { text: "Sừng cừu: con cừu húc đầu về phía trước. Quyết tâm, động lực.", facts: () => [['means', 'determination']] },
  knife: { text: "Con dao giơ lên ở tay phải: bàn tay hành động, nơi nằm sức mạnh để một người đạt được thành tựu.", facts: () => [['hand', 'right']] },
  // Aka
  aka: { text: `Mặt nạ voi: một chiếc mũ trùm bằng vải đính hạt cườm với đôi tai tròn và các tấm dài ở phía trước và sau. Bảo tàng Metropolitan, ${S.aka} cm.`, facts: () => [['height', `${S.aka} cm`], ...W(178)] },
  ears: { text: "Đôi tai: hai chiếc đĩa lớn đính hạt cườm. Con voi, một con vật hoàng gia mà vị fon có thể hóa thân.", facts: () => [['animal', 'elephant']] },
  beads: { text: "Các tam giác hạt cườm: hạt thủy tinh nhập khẩu, đắt tiền, theo một họa tiết gợi đến những đốm của con báo.", facts: () => [["hạt cườm từ", "Venice và Bohemia"]] },
  // Olowe
  veranda: { text: "Hiên của sân cung điện ở Ikere: một mái nhà được đỡ trên các cột chạm khắc.", facts: () => [['palace', "Ogoga của Ikere"]] },
  wife: { text: "Người vợ cả: hình người cao nhất, hai tay đặt lên ngai, đầu dưới mái. Bà đặt vương miện lên đầu nhà vua trong lễ đăng quang.", facts: () => [['artist', work(180).artist]] },
  king: { text: "Nhà vua, ngự trên ngai, đội vương miện đính hạt cườm hình nón có một con chim ở đỉnh: nhỏ bé bên cạnh vợ.", facts: () => [['crown', "hình nón, đính hạt cườm, có một con chim ở đỉnh"]] },
  log: { text: `Khối gỗ: chiếc cột được chạm từ một khúc gỗ duy nhất, cao ${S.olowe} cm, các hình người được đục sâu và tách rời, với khoảng trống giữa chúng.`, facts: s => [['height', `${S.olowe} cm`], ...W(180)] },
  // Mblo
  mblo: { text: `Mặt nạ chân dung, do một người đàn ông nhảy múa: một khuôn mặt lí tưởng hóa, trán cao, mắt nhìn xuống, tóc được chải chuốt. Mặt nạ Moya Yanso của Owie Kimou cao ${S.mblo} cm.`, facts: () => [['height', `${S.mblo} cm`], ...W(174)] },
  sitter: { text: "Người phụ nữ mà nó khắc họa. Mặt nạ là ndoma của bà, bản sao của bà; bà nhảy múa bên cạnh nó.", facts: () => [["Baule", "ndoma, “bản sao”"]] },
  // Sowei
  sowei: { text: "Mặt nạ Sowei: một chiếc mũ trùm bằng gỗ đen bôi dầu, được một phụ nữ cao tuổi của hội Sande đội lên toàn bộ đầu.", facts: () => W(175) },
  rings: { text: "Các nếp ở cổ: những nếp da thịt khỏe mạnh, và những gợn sóng trên mặt nước khi linh hồn Sande trồi lên.", facts: () => [['readings', "vẻ đẹp và sức khỏe; nước"]] },
  water: { text: "Nước: linh hồn Sande sống dưới đáy sông; màu đen của mặt nạ là lòng sông.", facts: () => [['spirit', "của nước"]] },
  // Lukasa
  lukasa: { text: `Lukasa: một tấm bảng hình đồng hồ cát dài khoảng ${S.lukasa} cm, cầm ở tay trái, mặt được đính hạt cườm và ghim.`, facts: () => [['length', `khoảng ${S.lukasa} cm`], ...W(177)] },
  path: { text: "Một lần đọc: ngón trỏ phải di chuyển từ hạt cườm này sang hạt cườm khác khi người đọc kể lại, và lời kể thay đổi theo khán giả.", facts: s => [['bead', `${Math.min(Math.floor(M.readU(M.U(s, 'lukasa')) * (M.LUKASA.stops - 1)) + 1, M.LUKASA.stops)} of ${M.LUKASA.stops}`]] },
  // Byeri
  byeri: { text: `Tượng thủ hộ: cái đầu lớn và tay chân ngắn của một đứa trẻ sơ sinh trên cơ thể người lớn, ngồi trên miệng hộp. Bảo tàng Brooklyn, ${S.byeri} cm.`, facts: s => [['now', M.byeriState(M.U(s, 'byeri'))], ['height', `${S.byeri} cm`]] },
  box: { text: "Chiếc hộp vỏ cây đựng sọ và xương của tổ tiên dòng họ: vật thiêng mà bức tượng canh giữ.", facts: () => [['holds', "sọ và xương"]] },
  // Great Zimbabwe
  wall: { text: `Bức tường ngoài của Đại Vòng Thành: đá granite xếp lớp không dùng vữa, dài khoảng ${Z.len} m và cao đến ${Z.h} m.`, facts: s => [["các lớp đã xếp", `${Math.round(M.courseU(M.U(s, 'zimbabwe')) * Z.courses)} trên ${Z.courses} (đã vẽ)`], ['height', `cao đến ${Z.h} m`]] },
  passage: { text: "Lối đi song song: một con hẻm hẹp giữa bức tường ngoài và một bức tường trong, dẫn về phía tòa tháp.", facts: () => [["dẫn đến", "tháp hình nón"]] },
  tower: { text: `Tòa tháp hình nón: đá granite đặc, cao khoảng ${Z.tower} m và rộng ${Z.towerD} m. Mục đích của nó chưa rõ; có lẽ là một kho thóc mang tính biểu tượng.`, facts: s => { const r = M.readingAt(M.U(s, 'zimbabwe')); return [['height', `khoảng ${Z.tower} m`], ['reading', `${r.y}, ${r.who}`]]; } },
};
