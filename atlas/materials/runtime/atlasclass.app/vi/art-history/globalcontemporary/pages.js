// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const n0 = n => n.toLocaleString('en-US');
const V = M.VVM, G = M.GATES, P = M.PAIK, S = M.SEEDS, B = M.BOOK;

export const PAGES = [
  {
    kicker: "Chương 10", title: "Nghệ thuật đương đại toàn cầu", sub: "1980 SCN đến nay",
    body: `
      <p class="lede">Chương cuối là nghệ thuật của hiện tại: ${M.UNIT.works} tác phẩm làm từ khoảng năm 1980, bởi các nghệ sĩ sinh ra trên năm châu lục, trong mọi chất liệu từ mực trên giấy đến tivi, hạt giống bằng sứ và một vết nứt trên sàn bảo tàng.</p>
      <p>Điểm mấu chốt của CED là nghệ thuật đương đại giờ đây là một lĩnh vực <b>toàn cầu</b>. Sự kết thúc của các đế quốc thực dân, sự sụp đổ của chủ nghĩa Cộng sản ở Đông Âu, sự trỗi dậy của Trung Quốc và Internet đã tạo nên một bức tranh thế giới liên kết với nhau thay vì lấy châu Âu làm trung tâm, và các nghệ sĩ từ châu Phi, châu Á, châu Đại Dương và các Quốc gia Đầu tiên (First Nations) nay nhận được sự chú ý ngang với các nghệ sĩ châu Âu và châu Mĩ. Phần lớn nghệ thuật này đáp lại nghệ thuật trước đó hoặc một truyền thống (một tấm chăn, một tấm vải kente, một bức tranh Rococo, kĩ thuật in của Trung Quốc), nên không thể hiểu nếu không biết nó đáp lại điều gì.</p>
      <p>Hình chạy đồng hồ từ ${M.MAP.from} đến ${M.MAP.to}: mỗi tác phẩm hiện lên tại nơi sinh của nghệ sĩ vào năm của nó, ${red('red')} với các nghệ sĩ sinh ở châu Phi, châu Á, châu Đại Dương, châu Mĩ Latinh và vùng Caribe hoặc các Quốc gia Đầu tiên, ${blue('blue')} với châu Âu, Hoa Kỳ và Canada.</p>
      <table class="data">
        <tr><th>chủ đề</th><th></th><th>tác phẩm</th></tr>
        <tr><td>10.1</td><td>Chất liệu, quy trình và kĩ thuật</td><td>226, 228, 232, 238, 246</td></tr>
        <tr><td>10.2</td><td>Mục đích và đối tượng</td><td>225, 227, 229, 231, 234, 240, 241, 243, 248, 249, 250</td></tr>
        <tr><td>10.3</td><td>Tương tác trong và giữa các nền văn hóa</td><td>230, 233, 235, 236, 237, 242, 244, 245, 247</td></tr>
        <tr><td>10.4</td><td>Lí thuyết và diễn giải</td><td>224, 239</td></tr>
      </table>
      <p>Chương 10 chiếm khoảng ${M.UNIT.share} phần trắc nghiệm, và các tác phẩm của nó thường xuất hiện trong các bài luận, vốn yêu cầu bạn liên hệ điều một tác phẩm trông như thế nào, và nó đến từ đâu, với ý nghĩa của nó.</p>`,
    cam: { target: [ST.map - 0.5, 0, 0], az: 0, el: 72, dist: 108 }, lit: 'w250', look: {}, scene: 'map',
    fig: "Hai mươi bảy tác phẩm, năm châu lục",
  },
  {
    kicker: '10.1', title: "Những người thổi kèn", sub: "Basquiat vẽ hai anh hùng nhạc jazz, và những con chữ",
    body: `
      ${plate(226)}
      <p class="lede">Jean-Michel Basquiat vẽ nghệ sĩ saxophone bebop <b>Charlie Parker</b> và nghệ sĩ kèn trumpet <b>Dizzy Gillespie</b> trên ${M.HORN.panels} tấm vải bố gắn vào gỗ, tổng kích thước ${M.HORN.in[0]} × ${M.HORN.in[1]} in, trên nền gần như toàn màu đen.</p>
      <p>Parker, cầm cây saxophone, đứng bên trái; Gillespie, má phồng lên thổi kèn trumpet, ở bên phải; giữa hai người là một cái đầu lớn nhe răng. Quanh họ chạy những chữ viết bằng sáp dầu (oilstick): ORNITHOLOGY (một bản nhạc của Parker), BIRD (biệt danh của ông), DIZZY, PREE (con gái còn nhỏ của Parker) và những từ giải phẫu như EAR và TEETH. Các từ được lặp lại, và một số bị gạch bỏ. Nét vẽ nhanh và thô; các nhân vật được vẽ bằng nét chứ không tạo khối.</p>
      <p>Basquiat, sinh ra ở Brooklyn với cha người Haiti và mẹ gốc Puerto Rico, bắt đầu khoảng năm 1978 như một nửa của nhãn graffiti SAMO, viết trên các bức tường khu hạ Manhattan, và chỉ trong vài năm đã trưng bày tại các phòng tranh. Ông biến các nhạc sĩ và vận động viên da đen thành anh hùng, đặt họ vào chỗ mà nghệ thuật châu Âu từng đặt các vị thánh và các vị vua. Ông mất năm 1988, khi mới hai mươi bảy tuổi.</p>
      <p>Trong kì thi: <b>chất liệu và kĩ thuật</b> tạo nên ý nghĩa như thế nào (sáp dầu giống bút chì màu, và những chữ nguệch ngoạc, bị xóa mang năng lượng và sự ngẫu hứng của bebop), và graffiti cùng nghệ thuật đường phố đã bước vào phòng tranh ra sao, một trong những <b>thứ bậc</b> bị thách thức mà CED nêu tên.</p>
      <p>Hình: ba tấm tranh, các nghệ sĩ biểu diễn trong ${blue('blue')}, và ${red('words')} được viết vào rồi gạch đi.</p>`,
    cam: { target: [ST.horn, 3.2, 0], az: 0, el: 6, dist: 26 }, lit: 'words', look: {}, scene: 'horn',
    fig: "Các nhạc công và các chữ",
  },
  {
    kicker: '10.1', title: "Androgyne III", sub: "một thân thể rỗng bằng vải bao tải và nhựa resin",
    body: `
      ${plate(228)}
      <p class="lede">Magdalena Abakanowicz ép vải bao tải tẩm nhựa resin lên một khuôn để tạo ra chiếc vỏ rỗng của một thân mình không đầu, rồi đặt nó lên một cái cáng thấp làm từ các khúc gỗ. Tác phẩm có kích thước ${M.ANDRO.in[0]} × ${M.ANDRO.in[1]} × ${M.ANDRO.in[2]} in (Bảo tàng Nghệ thuật Metropolitan).</p>
      <p>Bề mặt thô ráp và nhăn nheo, màu của vải bao tải; nhìn từ một phía thì giống một cơ thể, từ phía khác lại giống một cái vỏ <b>rỗng</b>. Tựa đề ghép nam và nữ: nhân vật chẳng phải bên nào. Phần đỡ của nó, các khúc gỗ trên những chân ngắn, thay cho đôi chân nó không có, và gợi nhớ một cái cáng hay một cỗ kiệu đưa tang.</p>
      <p>Abakanowicz (1930–2017) đã sống qua Thế chiến thứ hai và những thập kỉ cộng sản ở Ba Lan. Bà trước hết nổi danh với các tác phẩm điêu khắc sợi dệt cỡ lớn, và vào những năm 1970 và 80 chuyển sang các loạt thân thể và tấm lưng rỗng gần giống hệt nhau, những hình tượng bị tước bỏ danh tính. Chúng được đọc như hình ảnh của cá nhân lạc giữa đám đông và của cơ thể mong manh, mòn mỏi mà bền bỉ: một chủ đề <b>hiện sinh</b>, một trong những chủ đề lớn mà CED liệt kê.</p>
      <p>Trong kì thi: một chất liệu bình dị (vải bao tải, thứ dùng để làm bao) được dùng cho điêu khắc, đối lại với đồng và đá cẩm thạch của truyền thống, và lựa chọn đó có ý nghĩa gì.</p>
      <p>Hình xoay thân mình trên các khúc gỗ, được cắt mở để cho thấy ${red("bên trong rỗng")}.</p>`,
    cam: { target: [ST.andro, 0.8, 0], az: 20, el: 20, dist: 9 }, lit: 'torso', look: {}, scene: 'andro',
    fig: "Một thân thể rỗng trên các khúc gỗ",
  },
  {
    kicker: '10.1', title: "Nhảy múa ở Louvre", sub: "một tấm chăn kể chuyện",
    body: `
      ${plate(232)}
      <p class="lede">Tấm đầu tiên trong ${M.LOUVRE.quilts} tấm chăn kể chuyện của <i>The French Collection</i> do Faith Ringgold thực hiện: một bức tranh vải bố được viền bằng văn bản viết tay và một đường viền ghép từ vải ghép, nhuộm buộc và vải in, ${M.LOUVRE.in[0]} × ${M.LOUVRE.in[1]} in.</p>
      <p>Trong tranh, một người phụ nữ tên Marcia và ${M.LOUVRE.daughters} cô con gái nhỏ nhảy múa ở Louvre trước bức <b>Mona Lisa</b>, mà họ không để ý đến. Phần văn bản, do chính tay Ringgold viết, được kể bởi Willia Marie Simone, một phụ nữ da đen trẻ tuổi hư cấu đến Paris vào những năm 1920 để trở thành nghệ sĩ, một phần mang bóng dáng của chính Ringgold và mẹ bà. Loạt tác phẩm đưa nhân vật đi qua thế giới nghệ thuật châu Âu vốn không có chỗ cho cô.</p>
      <p>Ringgold (1930–2024) bắt đầu làm chăn vào năm ${M.LOUVRE.first} cùng mẹ, một thợ may và nhà thiết kế thời trang ở Harlem. Một <b>tấm chăn kể chuyện</b> kết hợp hai truyền thống: hội họa trên vải bố, nghệ thuật cao của bảo tàng, và nghề chăn ghép, một nghề thủ công truyền lại giữa những phụ nữ người Mỹ gốc Phi. Đặt cái thứ hai quanh cái thứ nhất, cùng với chữ viết, thách thức thứ bậc giữa mỹ thuật và thủ công mà CED nêu tên, và cảnh gia đình vui vẻ nhảy múa ngang qua bức tranh nổi tiếng nhất phương Tây lặng lẽ đòi lại bảo tàng.</p>
      <p>Hình: ${blue("đường viền ghép")} của tấm chăn, các ô văn bản, bức Mona Lisa, và ${red('dancers')}.</p>`,
    cam: { target: [ST.louvre, 2.0, 0], az: 0, el: 8, dist: 14 }, lit: 'dancers', look: {}, scene: 'louvre',
    fig: "Nhảy múa ngang qua bức Mona Lisa",
  },
  {
    kicker: '10.1', title: "Siêu xa lộ điện tử", sub: "nước Mỹ làm từ các màn hình tivi và đèn neon",
    body: `
      ${plate(238)}
      <p class="lede">Nam June Paik dựng một bản đồ nước Mỹ từ các màn hình tivi, khoảng ${P.tvs} chiếc, mỗi tiểu bang được viền bằng đèn neon màu, khoảng ${P.ft[0]} × ${P.ft[1]} × ${P.ft[2]} ft (Bảo tàng Nghệ thuật Mỹ Smithsonian).</p>
      <p>Các màn hình của mỗi tiểu bang chiếu video về nơi đó, những đoạn phim, tin tức và hình ảnh gắn với địa điểm được cắt nhanh, nên bức tường nhấp nháy hàng chục chương trình cùng lúc. Alaska và Hawaii đứng tách riêng, như trên bản đồ. Tại Washington, D.C., một camera mạch kín đưa người xem lên màn hình. Đó là một tác phẩm sắp đặt video ${P.channels} kênh.</p>
      <p>Paik (1932–2006), sinh ở Seoul, làm việc với các nghệ sĩ Fluxus và được gọi là cha đẻ của nghệ thuật video. Ông đặt ra cụm từ “siêu xa lộ điện tử” vào năm ${P.coined}, tiên đoán các mạng lưới sẽ nối con người khắp nơi. Tác phẩm vừa là chân dung một đất nước làm từ truyền thông của nó, vừa là bức tranh về thời đại thông tin: tivi như cảnh quan người Mỹ sống trong đó.</p>
      <p>Trong kì thi: <b>công nghệ</b> như một chất liệu (“những phát triển công nghệ” của CED), và cách tác phẩm vừa tôn vinh vừa đặt câu hỏi về các phương tiện truyền thông làm nên một quốc gia.</p>
      <p>Hình: các màn hình xếp chồng theo đường viền của đất nước, ${blue('screens')} của chúng đổi thay thành từng đợt sóng, ${red('neon')} quanh rìa.</p>`,
    cam: { target: [ST.paik - 0.6, 1.0, 0], az: 0, el: 6, dist: 21 }, lit: 'neon', look: {}, scene: 'paik',
    fig: "Một đất nước làm từ màn hình",
  },
  {
    kicker: '10.1', title: "Stadia II", sub: "một sân vận động, được vẽ rồi cuốn xoáy đi",
    body: `
      ${plate(246)}
      <p class="lede">Bức tranh vải bố của Julie Mehretu, ${M.STADIA.in[0]} × ${M.STADIA.in[1]} in (Bảo tàng Nghệ thuật Carnegie), là một cơn bão các đường nét và hình khối trên bản vẽ kiến trúc của một sân vận động.</p>
      <p>Những đường mực mảnh vạch ra các tầng khán đài cong và mái của một đấu trường; phía trên chúng, qua các lớp sơn, xoáy lên những hình màu: mảnh cờ, huy hiệu, băng rôn và các cung, bị cuốn vào một xoáy ở trung tâm. Nét vẽ và sơn chồng thành lớp, nên bức tranh có chiều sâu mà không cần một điểm nhìn duy nhất. Đây là một trong ba bức tranh <i>Stadia</i> năm 2004.</p>
      <p>Mehretu, sinh ở Addis Ababa năm 1970 và lớn lên ở Michigan, xây dựng những bức tranh trừu tượng từ sơ đồ của các thành phố và tòa nhà. Một sân vận động tập hợp đám đông cho một màn trình diễn: thể thao, các quốc gia tranh tài dưới ngọn cờ, và rộng hơn là quyền lực, chiến tranh và năng lượng của đám đông toàn cầu. Nghệ thuật trừu tượng của bà mang những ý nghĩa ấy mà không kể một câu chuyện.</p>
      <p>Trong kì thi: một kĩ thuật (vẽ nét và sơn chồng lớp trên tấm vải bố khổng lồ) định hình ý nghĩa như thế nào, và nghệ thuật trừu tượng có thể mang nội dung xã hội ra sao.</p>
      <p>Hình: ${blue('stadium')} được vẽ thành các tầng, và ${red("các hình màu")} cuốn xoáy vào đó.</p>`,
    cam: { target: [ST.stadia, 2.0, 0], az: 0, el: 4, dist: 14 }, lit: 'shapes', look: {}, scene: 'stadia',
    fig: "Những lá cờ trong cơn xoáy",
  },
  {
    kicker: '10.2', title: "Đài tưởng niệm Cựu chiến binh Việt Nam", sub: "một bức tường tên người, khắc xuống mặt đất",
    body: `
      ${plate(225)}
      <p class="lede">Năm ${V.won}, một sinh viên Yale ${V.age} tuổi, Maya Lin, đã thắng một cuộc thi toàn quốc với ${n0(V.entries)} bài dự thi bằng thiết kế giản dị nhất: hai bức tường đá granite đen đánh bóng, chìm vào sườn dốc của Mall, gặp nhau ở góc ${V.angle}°.</p>
      <p>Mỗi bức tường dài ${V.len} ft (246 ft 9 in), cao ${V.hVertex} ft ở chỗ hai tường gặp nhau và thon dần đến 8 in ở hai đầu. Một cánh chỉ về <b>Đài tưởng niệm Washington</b>, cánh kia chỉ về <b>Đài tưởng niệm Lincoln</b>. Trên đó khắc tên những người đã chết và mất tích, hiện khoảng ${n0(V.names)} người, theo thứ tự họ ngã xuống: từ ${V.from} ở đỉnh chạy ra dọc bức tường phía đông, rồi từ đầu xa của bức tường phía tây quay về đỉnh, kết thúc ở ${V.to}. Cuộc chiến bắt đầu và kết thúc tại cùng một điểm. Đá được đánh bóng để du khách thấy hình phản chiếu của chính mình giữa những cái tên.</p>
      <p>Không có lá cờ, không có tượng, không có lời nào về chiến thắng. Một số cựu chiến binh công kích thiết kế này như một vết đen nhục nhã; để dung hòa, một cột cờ và bức tượng đồng ba người lính của Frederick Hart được thêm vào gần đó (${V.soldiers}), và sau này là Đài tưởng niệm Phụ nữ Việt Nam (${V.women}). Bản thân bức tường trở thành một trong những đài tưởng niệm được viếng thăm nhiều nhất cả nước: người ta chạm vào các cái tên và chép lại chúng bằng cách cọ nổi.</p>
      <p>Trong kì thi: <b>mục đích và đối tượng</b>. Một đài tưởng niệm cho cuộc chiến gây chia rẽ tôn vinh từng cá nhân hơn là mục tiêu, và sự đón nhận nó đã đổi từ tranh cãi sang hành hương.</p>
      <p>Hình: hai bức tường (chiều cao được nhân ba để dễ nhìn, các đài tưởng niệm được vẽ gần hơn nhiều so với thực tế); ${red('names')} lấp đầy chúng theo thứ tự thương vong; ${blue('blue')} các đường nối đến hai đài tưởng niệm.</p>`,
    cam: { target: [ST.wall, 1.0, 1.0], az: 0, el: 24, dist: 72 }, lit: 'names', look: {}, scene: 'wall',
    fig: "Các tên theo thứ tự người ngã xuống",
  },
  {
    kicker: '10.2', title: "Cây mùa hè", sub: "Mực Triều Tiên, được làm mới",
    body: `
      ${plate(227)}
      <p class="lede">Song Su-nam đặt những nét mực dọc rộng cạnh nhau suốt một tờ giấy, ướt trên ướt, để mỗi nét thấm sang nét kế bên: những mảng đen mượt như nhung và xám nhạt đọc như một khóm cây trong làn sương hè, hoặc chẳng là gì ngoài mực.</p>
      <p>Mực trên giấy là chất liệu lâu đời nhất của hội họa Đông Á, nét bút của họa sĩ nho sĩ. Vào những năm 1980, Song, một giáo sư Đại học Hongik ở Seoul, dẫn dắt phong trào <b>Sumukhwa</b> (tranh thủy mặc), kêu gọi các họa sĩ Triều Tiên trở lại với mực và giấy thay vì theo sơn dầu phương Tây, đồng thời làm mới nó. Kết quả trông như nghệ thuật trừu tượng phương Tây, những mảng màu của các họa sĩ Mỹ thập niên 1950, nhưng công cụ và cảm giác về nét bút và loại giấy thấm đều thuộc về Triều Tiên.</p>
      <p>Trong kì thi: một tác phẩm giữ lại chất liệu của một <b>truyền thống</b> nhưng đổi diện mạo của nó, và vì sao: một nền nghệ thuật dân tộc được xác định đối lập với phương Tây vào lúc Triều Tiên hiện đại hóa nhanh chóng. CED gợi ý dùng nó để thảo luận về việc hình thức và chất liệu định hình sự tiếp nhận.</p>
      <p>Hình: ${red('ink')} được đặt xuống từng nét một và loang vào giấy.</p>`,
    cam: { target: [ST.trees, 1.8, 0], az: 0, el: 4, dist: 13 }, lit: 'ink', look: {}, scene: 'trees',
    fig: "Mực loang vào giấy",
  },
  {
    kicker: '10.2', title: "Cuốn sách từ trời", sub: "hàng nghìn chữ không ai đọc được",
    body: `
      ${plate(229)}
      <p class="lede">Xu Bing đã dành ${B.years} năm để sáng tạo khoảng ${n0(B.chars)} chữ trông giống chữ Hán nhưng không có nghĩa gì, tự tay khắc từng chữ thành con chữ rời bằng gỗ lê, rồi in thành sách và những cuộn dài.</p>
      <p>Việc in ấn theo truyền thống: con chữ được xếp và các trang được in, đóng bìa bởi một trong những xưởng kiểu cũ cuối cùng, thành ${B.volumes} tập, mỗi tập ${B.pages} trang. Khi lắp đặt, tác phẩm lấp đầy một căn phòng: các cuộn treo thành những vòng cung lớn từ trần, các tấm ốp tường, và những cuốn sách mở nằm thành hàng trên sàn, như một thư viện hay một ngôi đền. Người đọc được chữ Hán nhận ra từng nét mà không đọc nổi một từ nào.</p>
      <p>Tác phẩm được trưng bày lần đầu ở Bắc Kinh vào năm ${B.shown}. Sau vụ đàn áp ở quảng trường Thiên An Môn năm 1989, nó bị công kích trên báo chí chính thống, và vào năm ${B.left} Xu chuyển sang Hoa Kỳ. Ý nghĩa của nó còn bỏ ngỏ: một bình luận về chữ viết như quyền uy (kinh điển, ngôn ngữ chính thức, tuyên truyền), về ý nghĩa bị rút cạn, hoặc về sức lao động và vẻ đẹp của cuốn sách tự thân nó.</p>
      <p>Trong kì thi: <b>mục đích và đối tượng</b>. Cùng một tác phẩm được đọc khác nhau bởi người đọc được tiếng Hán và người không đọc được, ở Bắc Kinh năm 1988 và ở nước ngoài sau năm 1990.</p>
      <p>Hình: căn phòng, ${blue('scrolls')} treo trên cao, và một khối ${red('type')} đang in một chữ tự tạo.</p>`,
    cam: { target: [ST.book, 1.8, 0], az: 10, el: 16, dist: 24 }, lit: 'type', look: {}, scene: 'book',
    fig: "Con chữ, sách và những cuộn giấy",
  },
  {
    kicker: '10.2', title: "Không đề &#35;228", sub: "Cindy Sherman trong vai Judith",
    body: `
      ${plate(231)}
      <p class="lede">Một bức ảnh màu cỡ lớn, ${M.SHERMAN.cm[0]} × ${M.SHERMAN.cm[1]} cm: một người phụ nữ mặc áo choàng đỏ đứng trước tấm rèm nặng, giơ cao một cái đầu bị chặt. Người phụ nữ là Cindy Sherman, trong trang phục, đội tóc giả và hóa trang; cái đầu là đồ giả.</p>
      <p>Nó thuộc loạt <b>History Portraits</b> của bà (${M.SHERMAN.series[0]}–${M.SHERMAN.series[1]}), trong đó bà dựng lại diện mạo của các bức chân dung và tranh lịch sử châu Âu thời Phục Hưng và Baroque, thường với ngực, mũi và mặt nạ giả lộ liễu. Ở đây bà là <b>Judith</b>, nữ anh hùng trong Kinh Thánh đã chặt đầu viên tướng người Assyria Holofernes, một đề tài từng được Botticelli, Caravaggio và Artemisia Gentileschi vẽ. CED lưu ý cách bà tạo ra mối liên hệ: đề tài Kinh Thánh, màu đỏ của áo choàng nữ anh hùng và tấm rèm phía sau.</p>
      <p>Sherman không sao chép một bức tranh cụ thể nào. Bà sống ở Rome khi thực hiện một số tác phẩm của loạt này nhưng, theo lời bà, làm việc từ các bản sao in trong sách chứ không phải nguyên bản. Trò đùa và ý đồ là một: những kiệt tác xưa vốn đã là hình ảnh của hình ảnh, và các vai (nữ anh hùng, nạn nhân, người mẫu) chỉ là trang phục. Các cách đọc nữ quyền thấy bà đoạt lấy quyền lực của họa sĩ nam trong việc khắc họa phụ nữ.</p>
      <p>Trong kì thi: sự <b>chiếm dụng</b> lịch sử nghệ thuật; nhiếp ảnh như trình diễn; nghệ sĩ là người mẫu của chính mình.</p>
      <p>Hình: Judith trong ${red("áo choàng đỏ")} của mình nâng cái đầu trước ${blue('drapery')}.</p>`,
    cam: { target: [ST.sherman, 2.0, 0], az: 10, el: 6, dist: 13 }, lit: 'judith', look: {}, scene: 'sherman',
    fig: "Judith cùng cái đầu",
  },
  {
    kicker: '10.2', title: "Sự sáng tạo của Trái Đất", sub: "Vùng đất của Emily Kame Kngwarreye, bằng những chấm",
    body: `
      ${plate(234)}
      <p class="lede">${M.EARTH.panels} tấm vải lanh ghép thành một bức tranh, tổng kích thước ${M.EARTH.cm[0]} × ${M.EARTH.cm[1]} cm, phủ đầy những nét chấm và vệt màu chồng lên nhau: vàng, xanh lá, xanh dương, trắng, mảnh đất sau cơn mưa.</p>
      <p>Emily Kame Kngwarreye là một bậc trưởng lão người Anmatyerre ở <b>Utopia</b>, thuộc Lãnh thổ Bắc Úc. Bà làm batik cùng phụ nữ trong cộng đồng từ năm ${M.EARTH.batik} và chỉ bắt đầu vẽ trên vải bố vào năm ${M.EARTH.began}, khi đã ngoài bảy mươi; trong tám năm trước khi qua đời năm 1996, bà làm ra hàng nghìn bức tranh. Đề tài của bà là <b>Alhalkere</b>, vùng đất của bà, cùng cây cỏ, mùa màng và những câu chuyện tổ tiên gắn với nó.</p>
      <p>Với nhiều người xem, các bức tranh trông giống nghệ thuật trừu tượng phương Tây, Ấn tượng hay Biểu hiện trừu tượng. Chúng đến từ một nguồn khác: hình vẽ trên cơ thể và các họa tiết trên nền đất của nghi lễ thổ dân, và hiểu biết về vùng đất vừa là luật tục vừa là tôn giáo. Tác phẩm đặt ra câu hỏi của CED về cách nghệ thuật được hiểu giữa các nền văn hóa, và về thị trường: năm ${M.EARTH.sold} nó được bán với giá A$${M.EARTH.price}, khi đó là kỉ lục cả cho nữ nghệ sĩ Úc lẫn cho nghệ thuật thổ dân.</p>
      <p>Hình: bốn tấm tranh trải phẳng, các chấm được chồng lên hết lớp này đến lớp khác, ${blue('earlier')} rồi ${red('later')}.</p>`,
    cam: { target: [ST.earth, 0, 1.4], az: 0, el: 55, dist: 20 }, lit: 'dots', look: {}, scene: 'earth',
    fig: "Các lớp chấm",
  },
  {
    kicker: '10.2', title: "Bảo tàng Guggenheim Bilbao", sub: "tòa nhà như thương hiệu của một thành phố",
    body: `
      ${plate(240)}
      <p class="lede">Bảo tàng của Frank Gehry bên sông Nervión ở Bilbao, khai trương ngày ${M.BILBAO.opened}: một cụm khối cong được bọc khoảng ${n0(M.BILBAO.sheets)} tấm <b>titanium</b> mỏng, nối với các khối ốp đá vôi và những bức tường kính.</p>
      <p>Các đường cong được tính toán bằng <b>CATIA</b>, phần mềm máy tính vốn dùng để thiết kế máy bay, có thể biến các mô hình của Gehry thành khung thép và tấm ốp có thể thi công. Bên trong, một sảnh lớn cao mở ra phía dòng sông và các phòng trưng bày; một phòng trưng bày dài chạy dưới cầu La Salve, và tòa nhà vút lên qua cây cầu thành một tòa tháp. Lớp titanium, dày chưa đến nửa milimét, lấp lánh và đổi sắc theo thời tiết. Bảo tàng rộng khoảng ${n0(M.BILBAO.m2)} m², với ${M.BILBAO.galleries} phòng trưng bày quanh sảnh.</p>
      <p>Chính quyền xứ Basque chi tiền để làm hồi sinh một thành phố công nghiệp đang suy tàn; Quỹ Guggenheim cung cấp bộ sưu tập và tên gọi. Nó đã thành công: du khách đến vì chính tòa nhà, và <b>hiệu ứng Bilbao</b>, một bảo tàng ngoạn mục như thương hiệu của một thành phố, được sao chép khắp thế giới. Đó chính là điểm CED muốn nói: <b>tòa nhà biểu tượng</b> trở thành thương hiệu được các thành phố săn đón, và thiết kế có hỗ trợ máy tính khiến các hình thức mới trở nên khả thi.</p>
      <p>Hình: các khối ${red('titanium')} vươn lên cạnh những khối đá, ${blue('river')} phía trước, cây cầu bắc ngang qua.</p>`,
    cam: { target: [ST.bilbao, 1.2, 0], az: 20, el: 28, dist: 36 }, lit: 'titanium', look: {}, scene: 'bilbao',
    fig: "Titanium bên bờ sông",
  },
  {
    kicker: '10.2', title: "Tịnh độ", sub: "một nữ thần trên biển, làm bằng kĩ thuật số",
    body: `
      ${plate(241)}
      <p class="lede">Mariko Mori xuất hiện trong vai Kichijōten, nữ thần may mắn và sắc đẹp của Phật giáo, lơ lửng trên một đóa sen giữa mặt biển lặng và cầm viên ngọc như ý, quanh bà có ${M.PURE.musicians} nhạc công nhỏ, tròn, trông như người ngoài hành tinh trên mây: một bức ảnh trên kính ${M.PURE.in[0]} × ${M.PURE.in[1]} in (Bảo tàng Nghệ thuật Quận Los Angeles).</p>
      <p>Bà chụp cảnh này ở Biển Chết rồi chỉnh sửa trên máy tính, làm mịn da thành vẻ sáng bóng như búp bê và thêm các nhạc công cùng ánh sáng; các khối muối của Biển Chết hiện ra ở bờ. <b>Tịnh Độ</b> là cõi cực lạc của Phật A Di Đà, mục tiêu của Phật giáo Tịnh Độ, từ lâu được hình dung ở Nhật Bản với các nhạc công thiên giới trên mây, như được chạm khắc quanh Phượng Hoàng Đường của Byōdō-in; Mori đặt mình vào chỗ của Đức Phật. Mori khoác cho đề tài xưa vẻ ngoài của văn hóa đại chúng Nhật Bản: anime, cosplay, màu sắc bóng bẩy của quảng cáo.</p>
      <p>Đó là một trong bốn tác phẩm của loạt <i>Esoteric Cosmos</i> của bà, kết hợp các truyền thống tâm linh với công nghệ. Sự pha trộn chính là điều quan trọng: đây là hình ảnh của sự siêu thoát, hay là một ảo tưởng tiêu dùng về nó? CED đưa nó vào để nói về <b>mục đích và đối tượng</b> và sự pha trộn giữa thiêng liêng với đại chúng.</p>
      <p>Hình: ${blue('sea')}, ${red('goddess')} trên đóa sen của bà, các nhạc công vây quanh bà.</p>`,
    cam: { target: [ST.pure, 1.5, 0], az: 0, el: 6, dist: 15 }, lit: 'goddess', look: {}, scene: 'pure',
    fig: "Một nữ thần trên đóa sen",
  },
  {
    kicker: '10.2', title: "Darkytown Rebellion", sub: "bóng hình, ánh sáng và cái bóng của người xem",
    body: `
      ${plate(243)}
      <p class="lede">Kara Walker dán các hình người cắt từ giấy đen lên các bức tường của một căn phòng, khoảng ${M.DARKY.ft[0]} × ${M.DARKY.ft[1]} ft, rồi chiếu ánh sáng màu lên chúng từ các máy chiếu treo trên cao.</p>
      <p><b>Silhouette</b> (hình bóng) từng là một dạng chân dung thanh lịch của thế kỉ mười tám. Walker dùng nó cho một cuộc bạo loạn đầy bạo lực ở miền Nam trước Nội chiến: những người bị nô dịch nổi dậy chống lại chủ nô, các thân thể đánh nhau, chạy trốn, ngã xuống, nhiều hình lấy từ các tranh biếm họa phân biệt chủng tộc của thời đó. Màu được chiếu tràn lên tường và trần, và cái bóng của chính du khách đổ xuống giữa các hình, nên người xem trở thành một phần của cảnh. Bà lấy tựa đề từ một bức tranh phong cảnh vô danh được in lại trong một catalog ${M.DARKY.catalogue} về hội họa dân gian Mỹ.</p>
      <p>Walker nhận học bổng MacArthur năm ${M.DARKY.macarthur} khi mới hai mươi bảy tuổi. Cùng năm đó, nghệ sĩ Betye Saar vận động chống lại việc bà dùng các khuôn mẫu định kiến, cho rằng nó lặp lại chính những hình ảnh mà bà công kích. Cuộc tranh luận về việc ai được dùng những hình ảnh như thế, và nhằm mục đích gì, là một phần lịch sử của tác phẩm.</p>
      <p>Trong kì thi: <b>mục đích và đối tượng</b>; cách chất liệu (một nghề thủ công lịch sự, cổ điển) khiến bạo lực khó mà ngoảnh mặt đi, và kéo người xem vào cuộc.</p>
      <p>Hình: các hình bóng giấy cắt trên tường trong ${blue("ánh sáng màu")}, và một người xem đi xuyên qua, ${red('shadow')} của họ nhập vào những hình bóng ấy.</p>`,
    cam: { target: [ST.darky, 1.6, 0], az: 0, el: 10, dist: 24 }, lit: 'shadow', look: {}, scene: 'darky',
    fig: "Cái bóng của người xem nhập vào chúng",
  },
  {
    kicker: '10.2', title: "Shibboleth", sub: "một vết nứt trên sàn Tate Modern",
    body: `
      ${plate(248)}
      <p class="lede">Cho Turbine Hall của Tate Modern ở London, từ ${M.SHIB.open} đến ${M.SHIB.close}, Doris Salcedo làm một vết nứt dài ${M.SHIB.m} m chạy suốt chiều dài sàn bê tông, hẹp ở một đầu và rộng ra, chia nhánh về phía đầu kia.</p>
      <p>Du khách đi dọc theo nó, cúi nhìn vào trong, bước qua nó. Salcedo, sinh ở Bogotá năm 1958, nói rằng nó nói về biên giới và trải nghiệm của người nhập cư, sự phân biệt và hận thù chủng tộc: ranh giới giữa thế giới giàu và nghèo, phương Tây và các thuộc địa cũ của nó. <b>Shibboleth</b> là một từ dùng để phân biệt người trong với người ngoài: trong Sách Thủ lãnh, người Gilead giết những ai không phát âm được từ ấy. Khi triển lãm đóng cửa, vết nứt được lấp lại, và đường của nó vẫn còn trên sàn như một vết sẹo.</p>
      <p>“Tôi không xem tác phẩm này là một cuộc công kích, tôi chỉ nghĩ nó là một lời nhắc nhở,” Salcedo nói (Tate). Tác phẩm <b>đặc thù theo địa điểm</b>, làm cho một tòa nhà duy nhất, và phần lớn là <b>phù du</b>: thứ còn lại là vết sẹo, các bức ảnh và kí ức về việc đứng trên nó.</p>
      <p>Trong kì thi: mục đích và đối tượng, và cách hình thức của một tác phẩm (một khe hở trên nền của bảo tàng) mang ý nghĩa chính trị mà không cần một hình ảnh nào.</p>
      <p>Hình: ${red('crack')} mở ra dọc gian sảnh, rồi được lấp lại; một ${blue('visitor')} để so sánh kích thước (vẽ lớn gấp khoảng hai lần thực tế).</p>`,
    cam: { target: [ST.shib, 0.9, 0], az: 10, el: 26, dist: 28 }, lit: 'crack', look: {}, scene: 'shib',
    fig: "Một vết nứt dài bằng cả gian sảnh",
  },
  {
    kicker: '10.2', title: "MAXXI", sub: "bảo tàng của Zaha Hadid với các phòng trưng bày uốn lượn",
    body: `
      ${plate(249)}
      <p class="lede">Bảo tàng Quốc gia Nghệ thuật Thế kỉ XXI ở Rome, do Zaha Hadid thiết kế: những phòng trưng bày dài bằng bê tông cong, chồng lên và vắt qua nhau, trên nền một doanh trại quân đội cũ ở khu Flaminio. Hadid thắng cuộc thi năm ${M.MAXXI.won}; bảo tàng khai trương ngày ${M.MAXXI.opened}.</p>
      <p>Ở đây không có các phòng theo nghĩa thông thường: các phòng trưng bày là những khối liên tục, như những dòng suối khi hợp khi tách, nối với nhau bằng đường dốc và cầu thang trong một sảnh trung tâm cao, dưới mái kính treo các cánh bê tông. Tường là bê tông tự đầm nhẵn. Tổng diện tích khoảng ${n0(M.MAXXI.m2)} m², nơi đây chứa hai bảo tàng, về nghệ thuật và về kiến trúc, và giữ lại một trong các tòa nhà doanh trại cũ trên khu đất.</p>
      <p>Hadid, sinh ở Baghdad năm 1950, là người phụ nữ đầu tiên đoạt Giải Pritzker (${M.MAXXI.pritzker}); MAXXI đoạt Giải Stirling của RIBA năm ${M.MAXXI.prize}. Các hình khối của bà, được tính toán bằng máy tính, thuộc về kiến trúc <b>đầy khát vọng và tầm nhìn xa</b> của CED, và công trình nhằm biến Rome, thành phố của các di tích cổ đại, thành mái nhà của cả nghệ thuật đương đại.</p>
      <p>Hình: ${red('galleries')} chảy qua và dưới nhau, ${blue("doanh trại cũ")} được giữ bên cạnh chúng, cùng lộ trình của một du khách đi qua.</p>`,
    cam: { target: [ST.maxxi, 1.5, 0], az: 25, el: 30, dist: 40 }, lit: 'streams', look: {}, scene: 'maxxi',
    fig: "Các phòng trưng bày như những dòng suối",
  },
  {
    kicker: '10.2', title: "Kui Hua Zi (Hạt hướng dương)", sub: "một trăm triệu hạt giống bằng sứ",
    body: `
      ${plate(250)}
      <p class="lede">Ai Weiwei phủ sàn Turbine Hall của Tate Modern bằng ${S.n / 1e6} triệu hạt hướng dương, từ ${S.open} đến ${S.close}. Mỗi hạt đều bằng sứ, được nặn và vẽ bằng tay.</p>
      <p>Hơn ${n0(S.artisans)} người ở <b>Cảnh Đức Trấn (Jingdezhen)</b>, thành phố từng làm đồ sứ cho các hoàng đế Trung Quốc, làm việc khoảng ${S.years} năm cho chúng, mỗi hạt trải qua chừng ba mươi công đoạn. Các hạt trải dày khoảng ${S.cm} cm trên ${n0(S.m2)} m², tổng cộng khoảng ${S.tonnes} tấn. Ban đầu khách đi bộ trên chúng; chỉ sau vài ngày, khu vực bị chăng dây rào lại vì bụi sứ nguy hiểm cho sức khỏe.</p>
      <p>Các hạt mang nhiều ý nghĩa. Trong áp phích tuyên truyền của Mao, nhà lãnh đạo là mặt trời còn nhân dân là những bông hướng dương hướng về ông. Hạt hướng dương là món ăn vặt chia sẻ lúc khó khăn. Một trăm triệu hạt trông giống hệt nhau, mà thực ra mỗi hạt là duy nhất và làm bằng tay, đặt ra mối quan hệ giữa cá nhân và đám đông, và giữa sản xuất hàng loạt “Made in China” với thủ công. Vào tháng Tư năm 2011, khi triển lãm đang diễn ra, Ai bị chính quyền Trung Quốc bắt giữ và giam khoảng tám mươi ngày. Tate mua khoảng ${S.tate / 1e6} triệu hạt vào năm ${S.bought}.</p>
      <p>Trong kì thi: mục đích và đối tượng; một nghề thủ công và chất liệu truyền thống dùng cho một tác phẩm khái niệm; nghệ sĩ như một nhân vật chính trị.</p>
      <p>Hình: các hạt đổ khắp sàn (mỗi hạt vẽ ở đây đại diện cho ${n0(S.n / M.SEEDDRAW)}), và ${red("một hạt")} được vẽ bằng tay.</p>`,
    cam: { target: [ST.seeds, 0.5, 0.5], az: 0, el: 35, dist: 28 }, lit: 'seed', look: {}, scene: 'seeds',
    fig: "Một trăm triệu hạt giống",
  },
  {
    kicker: '10.3', title: "Con báo hồng", sub: "một hình pin-up và một nhân vật hoạt hình, bằng sứ",
    body: `
      ${plate(230)}
      <p class="lede">Một cô gái tóc vàng để ngực trần, thường được cho là nữ minh tinh Jayne Mansfield, ôm chú Báo Hồng hoạt hình, chú nằm mềm oặt trong vòng tay cô: sứ tráng men, ${M.PANTHER.in[0]} × ${M.PANTHER.in[1]} × ${M.PANTHER.in[2]} in, một trong bản in giới hạn ${M.PANTHER.edition} bản (một bản ở Bảo tàng Nghệ thuật Hiện đại).</p>
      <p>Tác phẩm thuộc loạt <b>Sự tầm thường (Banality)</b> của Jeff Koons, trưng bày năm 1988: những tác phẩm điêu khắc lớn về các đề tài kitsch (người nổi tiếng, nhân vật hoạt hình, thú cưng dễ thương) làm bằng chất liệu và phong cách của tượng sứ nhỏ và tượng tôn giáo chạm khắc. Koons không tự tay làm chúng; ông thiết kế rồi nhờ các thợ lành nghề trong các xưởng ở châu Âu thực hiện.</p>
      <p>Tác phẩm pha trộn hai hình ảnh của văn hóa đại chúng Mĩ, hình pin-up và phim hoạt hình truyền hình, và cho chúng vẻ bóng bẩy của một món đồ sưu tầm quý giá. Người xem vẫn chia rẽ về việc nó chế giễu hay tôn vinh thị hiếu của thị trường đại chúng.</p>
      <p>Trong kì thi: <b>sự tương tác</b> giữa nghệ thuật cao cấp và văn hóa đại chúng; <b>sự chiếm dụng</b> hình ảnh từ truyền thông đại chúng; nghệ sĩ là người thiết kế chứ không phải người làm ra.</p>
      <p>Hình xoay nhóm tượng: ${red('cartoon')}, ${blue('pin-up')} đang ôm nó.</p>`,
    cam: { target: [ST.panther, 1.4, 0], az: 15, el: 8, dist: 10 }, lit: 'cartoon', look: {}, scene: 'panther',
    fig: "Một hình pin-up và một nhân vật hoạt hình",
  },
  {
    kicker: '10.3', title: "Trao đổi (Quà để đổi đất với người da trắng)", sub: "một chiếc xuồng trống và một chuỗi đồ trang sức rẻ tiền",
    body: `
      ${plate(233)}
      <p class="lede">Một tấm toan ${M.TRADE.in[0]} × ${M.TRADE.in[1]} in (Bảo tàng Nghệ thuật Chrysler), do Jaune Quick-to-See Smith vẽ năm ${work(233).y[0]}, kỉ niệm lần thứ năm trăm chuyến đi đầu tiên của Columbus, cho một loạt tranh mà bà gọi là <i>Sự Không Kỉ Niệm Năm Trăm Năm</i>. Ở trung tâm là một chiếc xuồng trống gần bằng kích thước thật, vẽ trên một lớp cắt dán các mẩu báo.</p>
      <p>Phía trên tấm toan treo một sợi dây xích xâu các đồ vật: đồ lưu niệm của các đội thể thao mang tên và linh vật người Mĩ bản địa (Washington Redskins, Atlanta Braves, Cleveland Indians), rìu tomahawk đồ chơi, chiếc mũ lông vũ của trẻ em, một dây lưng đính hạt, một con búp bê “Indian” bằng nhựa. Tiêu đề đáp lại câu chuyện cũ, mang tính truyền thuyết hơn là sự thật, về việc Manhattan bị mua với giá trị vài đô la hàng hóa: đây là những món hàng được đưa ra ngày nay, đổi lấy cả một lục địa.</p>
      <p>Smith (1940–2025) là thành viên chính thức của Quốc gia Salish và Kootenai Liên hiệp ở Montana. Bức tranh của bà kết hợp các phương pháp của nghệ thuật phương Tây hiện đại (cắt dán, nét cọ biểu cảm) với lịch sử người bản địa; các mẩu báo lấy từ <i>Char-Koosta</i>, tờ báo của quốc gia bà. Tác phẩm biến lễ kỉ niệm năm 1992 thành một câu hỏi về ai đã trả giá cho nó, và về việc các dân tộc bản địa bị biến thành hình ảnh thương mại như thế nào.</p>
      <p>Trong kì thi: <b>tương tác giữa các nền văn hóa</b>; sự mỉa mai và sự chiếm dụng; tính liên tục và thay đổi trong nghệ thuật của người Mĩ bản địa, ở đây dùng hình thức của dòng chính để lên tiếng chống lại nó.</p>
      <p>Hình: ${red('canoe')} ở trung tâm, và ${blue("hàng hóa trao đổi")} đung đưa trên sợi xích phía trên.</p>`,
    cam: { target: [ST.trade, 1.8, 0], az: 0, el: 6, dist: 15 }, lit: 'canoe', look: {}, scene: 'trade',
    fig: "Một chiếc xuồng và hàng hóa trao đổi",
  },
  {
    kicker: '10.3', title: "Sự im lặng nổi loạn", sub: "một gương mặt, một khẩu súng trường và một bài thơ",
    body: `
      ${plate(235)}
      <p class="lede">Một bức ảnh trắng đen của Shirin Neshat trong chiếc chador đen. Nòng một khẩu súng trường chạy dọc giữa gương mặt bà, chia đôi nó; trên gương mặt, bà viết bằng mực những dòng thơ tiếng Farsi bằng tay.</p>
      <p>Đây là một bức trong loạt <b>Những người phụ nữ của Allah (Women of Allah)</b> (1993–1997). Neshat rời Iran sang Mĩ học năm ${M.NESHAT.left} và lần đầu quay về năm ${M.NESHAT.back}, sau Cách mạng Hồi giáo năm 1979, để thấy một đất nước đã đổi khác. Loạt ảnh khắc họa phụ nữ như những liệt sĩ và chiến binh của Cách mạng: tấm mạng che, khẩu súng và văn bản là ba yếu tố của mọi hình ảnh. Thơ là của các nhà thơ nữ Iran; ở đây là bài “Lời thề trung thành với sự tỉnh thức” của Tahereh Saffarzadeh, viết cho những người phụ nữ của Cách mạng.</p>
      <p>Bức ảnh từ chối một cách đọc duy nhất. Người phụ nữ bị áp bức hay đầy quyền lực, bị bịt miệng hay có vũ trang? Với người xem phương Tây không đọc được chữ, đó là đồ trang trí; với người đọc được tiếng Farsi, đó là một tiếng nói.</p>
      <p>Trong kì thi: <b>tương tác giữa các nền văn hóa</b>; một tác phẩm làm ở phương Tây về Iran, và được các đối tượng khác nhau đọc theo cách khác nhau; thư pháp, một nghệ thuật trung tâm của các nền văn hóa Hồi giáo, được dùng trên nhiếp ảnh.</p>
      <p>Hình: gương mặt trong chiếc chador, ${blue('rifle')}, và ${red('script')} viết ngang qua từ phải sang trái.</p>`,
    cam: { target: [ST.neshat, 2.0, 0], az: 0, el: 4, dist: 12 }, lit: 'script', look: {}, scene: 'neshat',
    fig: "Chữ viết trên một gương mặt",
  },
  {
    kicker: '10.3', title: "En la Barberia no se Llora (Không được khóc trong tiệm cắt tóc)", sub: "một tiệm cắt tóc khiến đàn ông khóc",
    body: `
      ${plate(236)}
      <p class="lede">Pepón Osorio, sinh ở Santurce, Puerto Rico, làm tác phẩm sắp đặt này cho Real Art Ways ở Hartford, Connecticut, một thành phố có cộng đồng người Puerto Rico đông đảo, vào năm ${work(236).y[0]}; các buổi hội thảo và cộng tác với người dân địa phương là một phần của tác phẩm. Hiện nó nằm ở Museo de Arte de Puerto Rico.</p>
      <p>Căn phòng chật ních: một chiếc ghế cắt tóc trang trí bằng khăn ren và hoa hồng, chân dung những người đàn ông Latinh trên tường (lớn nhất là chân dung cha của nghệ sĩ), đồ vật, và các màn hình video, một số chiếu cảnh đàn ông khóc. Tiệm cắt tóc là nơi đàn ông tụ họp và là nơi, như tiêu đề nói, không được phép khóc. Osorio lấp đầy nó bằng những gì <b>chủ nghĩa đại trượng phu (machismo)</b> che giấu: sự dịu dàng, nỗi đau buồn, nhu cầu được ôm ấp.</p>
      <p>Tác phẩm đặt câu hỏi về việc làm đàn ông có ý nghĩa gì trong văn hóa Puerto Rico, và ở Hoa Kỳ: lối trang trí tràn ngập căn phòng cũng là một phần của phong cách cộng đồng như chính quy tắc mà nó phá vỡ.</p>
      <p>Trong kì thi: <b>thực hành văn hóa</b> và sự phê phán nó; một tác phẩm sắp đặt làm cùng và cho một cộng đồng; sự thừa thãi của trang trí như một phong cách riêng.</p>
      <p>Hình: chiếc ghế, ${blue('photographs')} trên tường, và ${red("màn hình video")} lần lượt bật lên.</p>`,
    cam: { target: [ST.barber, 1.4, 0], az: 10, el: 14, dist: 23 }, lit: 'screens', look: {}, scene: 'barber',
    fig: "Một chiếc ghế, các bức chân dung, các màn hình",
  },
  {
    kicker: '10.3', title: "Pisupo Lua Afe (Thịt bò muối 2000)", sub: "một con bò đực làm từ hộp thiếc",
    body: `
      ${plate(237)}
      <p class="lede">Michel Tuffery, sinh ở Wellington, New Zealand, mang dòng máu Samoa, Tahiti và quần đảo Cook, làm một con bò đực cỡ thật từ những hộp thịt bò muối được dát phẳng, nối bằng hàng chục đinh tán, ${M.PISUPO.mm.join(' × ')} mm (Bảo tàng New Zealand Te Papa Tongarewa). Nó được trưng bày lần đầu ở Wellington năm ${work(237).y[0]}.</p>
      <p><b>Pisupo</b> là từ tiếng Samoa chỉ thực phẩm đóng hộp, bắt nguồn từ “pea soup” (súp đậu); nó dần chỉ mọi thực phẩm đóng hộp, và nay chủ yếu là thịt hộp. Thịt hộp nhập khẩu trở thành lương thực chính trong bữa ăn ở Thái Bình Dương và là món quà danh giá trong các bữa tiệc, đám cưới và đám tang. Cái giá của nó rất cao: sự phụ thuộc vào hàng nhập khẩu và sức khỏe suy giảm do chế độ ăn nhiều chất béo.</p>
      <p>Tuffery biến phế phẩm của ngành buôn bán này trở lại thành hình ảnh con vật mà nó đến từ đó, và của đàn gia súc được đưa vào các hòn đảo. Con bò vừa hài hước vừa hoành tráng, một lời bình luận về việc thương mại thuộc địa đã thay đổi đời sống Thái Bình Dương như thế nào, làm từ chính phần thừa của nền thương mại đó.</p>
      <p>Trong kì thi: <b>tương tác giữa các nền văn hóa</b>; tính liên tục và thay đổi (việc tặng quà vẫn tiếp tục với một món quà mới); <b>vật liệu tìm được và tái chế</b>.</p>
      <p>Hình: con bò xoay, ${red('tins')} gắn vào từng cái một, lấy từ ${blue('stack')} bên cạnh.</p>`,
    cam: { target: [ST.pisupo - 0.6, 1.3, 0.5], az: 20, el: 14, dist: 17 }, lit: 'tins', look: {}, scene: 'pisupo',
    fig: "Một con bò đực làm từ hộp thiếc",
  },
  {
    kicker: '10.3', title: "Nằm cạnh con sói", sub: "một người phụ nữ, một con sói và một câu chuyện cổ tích bị đảo ngược",
    body: `
      ${plate(242)}
      <p class="lede">Một bản vẽ lớn của Kiki Smith, ${M.WOLF.cm[0]} × ${M.WOLF.cm[1]} cm, bằng mực và than chì trên các tờ giấy cắt ghép lại với nhau: một người phụ nữ khỏa thân nằm bên một con sói, tay ôm nó, bàn tay vùi trong bộ lông.</p>
      <p>Nguồn của Smith là những câu chuyện về phụ nữ và sói. Trong <b>Cô bé quàng khăn đỏ</b>, con sói là mối nguy mà cô bé phải sợ; ở đây người phụ nữ và con vật nằm bên nhau yên bình. Trung tâm Pompidou, nơi sở hữu bản vẽ, cũng liên hệ nó với <b>Thánh Geneviève</b>, thánh bảo hộ của Paris, được cho là đã thuần hóa bầy sói. Người phụ nữ bình thản và làm chủ; cái hoang dã là điều để ôm lấy, không phải để chạy trốn.</p>
      <p>Smith, sinh năm 1954, làm điêu khắc, tranh in và bản vẽ xoay quanh cơ thể phụ nữ và mối quan hệ của nó với thế giới động vật. Tờ giấy ghép mảnh, nhăn nheo, làm thủ công của bản vẽ là một phần của sự gần gũi đó.</p>
      <p>Trong kì thi: <b>tương tác</b> với các câu chuyện cũ và truyền thống tôn giáo; một cách làm lại theo tinh thần nữ quyền một câu chuyện quen thuộc; chất liệu và kích thước định hình ý nghĩa như thế nào.</p>
      <p>Hình: ${red('woman')} và ${blue('wolf')} nằm bên nhau trên tờ giấy.</p>`,
    cam: { target: [ST.wolf, 2.1, 0], az: 0, el: 4, dist: 14 }, lit: 'sleeper', look: {}, scene: 'wolf',
    fig: "Một người phụ nữ và một con sói",
  },
  {
    kicker: '10.3', title: "Chiếc xích đu (theo Fragonard)", sub: "một bức tranh Rococo, được làm lại bằng vải in châu Phi",
    body: `
      ${plate(244)}
      <p class="lede">Yinka Shonibare dựng lại bức tranh Rococo <i>Chiếc xích đu</i> (${M.SWING.fragonard}) của Jean-Honoré Fragonard thành một tác phẩm sắp đặt cỡ thật: một ma-nơ-canh không đầu trên chiếc xích đu, mặc áo váy thế kỉ XVIII, hất văng một chiếc dép đang treo lơ lửng trong không trung (Tate).</p>
      <p>Trong tranh của Fragonard, một thiếu nữ đu đưa giữa một ông già đẩy cô và một người tình trẻ ẩn trong bụi cây, người này được nhìn lên dưới váy cô khi cô hất chiếc giày: sự hưởng lạc và phù phiếm của giới quý tộc Pháp trước Cách mạng. Shonibare bỏ các người đàn ông và để người phụ nữ ở một mình. Váy của cô cắt từ <b>vải bông in sáp Hà Lan</b>, và cô không có đầu.</p>
      <p>Tấm vải là chìa khóa. Các hãng Hà Lan và Anh sản xuất nó vào thế kỉ XIX để bắt chước batik của Indonesia; nó bán không chạy ở châu Á và tìm được thị trường ở Tây Phi, nơi nó trở thành dấu hiệu của bản sắc châu Phi. Một tấm vải trông có vẻ châu Phi nhưng là sản phẩm của thương mại thuộc địa đặt câu hỏi thế nào là văn hóa “chính gốc”. Cái đầu vắng mặt gợi nhớ máy chém của Cách mạng Pháp. Shonibare, sinh ở London năm 1962 và lớn lên ở Lagos, tự gọi mình là một con lai hậu thuộc địa.</p>
      <p>Trong kì thi: <b>sự chiếm dụng</b> một kiệt tác châu Âu; thương mại và chủ nghĩa thực dân; một chất liệu mang theo lịch sử như thế nào.</p>
      <p>Hình: ${red('dress')} vải in sáp trên nhân vật không đầu đang đu đưa, và ${blue('slipper')} trong không trung.</p>`,
    cam: { target: [ST.swing, 2.4, 0], az: 15, el: 8, dist: 15 }, lit: 'figure', look: {}, scene: 'swing',
    fig: "Một nhân vật không đầu trên chiếc xích đu",
  },
  {
    kicker: '10.3', title: "Tấm vải của ông lão", sub: "một tấm vải làm từ nắp chai",
    body: `
      ${plate(245)}
      <p class="lede">Một tấm treo lớn, ${M.ANATSUI.size} (Bảo tàng Nghệ thuật Harn), làm từ hàng nghìn nắp chai rượu và giấy bọc bằng nhôm được dát phẳng, nối bằng dây đồng.</p>
      <p>Từ xa nó trông như tấm vải: những dải vàng và đen như <b>kente</b>, loại vải dệt dải của người Asante và người Ewe ở Ghana. Lại gần thì đó là kim loại, được các trợ lí trong xưởng của El Anatsui ghép lại từ những nắp chai thu gom gần xưởng của ông ở Nigeria. Vì các mảnh được nối bằng dây, tác phẩm linh hoạt: nó được gấp, phủ và treo khác nhau mỗi lần lắp đặt, và Anatsui để những lựa chọn đó cho những người treo nó.</p>
      <p>Anatsui, sinh ở Ghana năm 1944, dạy nhiều thập kỉ tại Đại học Nigeria, Nsukka. Cha ông là một thợ dệt kente. Những chiếc nắp chai mang theo lịch sử riêng: rượu đến Tây Phi cùng với thương mại châu Âu, kể cả buôn bán nô lệ, và các nhãn hiệu trên nắp nay đã thành địa phương. Bao bì bỏ đi trở thành một tấm vải quý phái; tiêu đề gợi đến chiếc áo choàng của một bậc trưởng lão.</p>
      <p>Trong kì thi: <b>tính liên tục và thay đổi</b> trong một truyền thống (vải và dệt, bằng chất liệu mới); <b>vật liệu tái chế</b>; một tác phẩm có hình thức không bao giờ cố định.</p>
      <p>Hình: ${red('caps')} theo từng dải, các nút buộc ${blue('wire')}, và tấm treo mang một bộ nếp gấp mới.</p>`,
    cam: { target: [ST.cloth, 2.4, 0], az: 15, el: 6, dist: 13 }, lit: 'caps', look: {}, scene: 'cloth',
    fig: "Nắp chai treo như tấm vải",
  },
  {
    kicker: '10.3', title: "Preying Mantra", sub: "một cơ thể cắt dán từ tạp chí",
    body: `
      ${plate(247)}
      <p class="lede">Một người phụ nữ, nửa người, nửa thú và máy móc, nằm tựa trên một tấm chăn có hoa văn. Wangechi Mutu dựng nên cô từ các mảnh cắt từ tạp chí, dán lên một tấm Mylar rồi vẽ phủ lên.</p>
      <p>Mutu, sinh ở Nairobi năm 1972, đang làm việc ở New York khi thực hiện tác phẩm. Các <b>tranh cắt dán</b> của bà lấy hình ảnh cơ thể phụ nữ từ tạp chí thời trang, khiêu dâm và các tạp chí khác rồi ghép lại, cùng các bộ phận thú vật và máy móc, thành những hình lai vừa đẹp vừa gây bất an. Tấm chăn gợi nhớ vải sợi cọ raffia có hoa văn của người Kuba ở Trung Phi. Đôi chân cong gợi một con bọ ngựa, và chơi chữ trong tiêu đề gợi một sinh vật rình mồi nỗi sợ và ham muốn của người xem.</p>
      <p>Tác phẩm nói về cách cơ thể phụ nữ châu Phi bị nhìn: bởi nhân học thực dân, bởi thời trang và bởi những tưởng tượng của phương Tây, và về các bản sắc pha trộn của văn hóa toàn cầu.</p>
      <p>Trong kì thi: <b>tương tác giữa các nền văn hóa</b>; cắt dán và <b>mash-up</b> như một phương pháp; cơ thể như nơi chứa ý nghĩa chính trị.</p>
      <p>Hình: ${red('pieces')} bay đến để tạo nên nhân vật, và ${blue('blanket')} mà cô nằm trên đó.</p>`,
    cam: { target: [ST.mantra, 2.2, 0], az: 0, el: 4, dist: 13 }, lit: 'collage', look: {}, scene: 'mantra',
    fig: "Những mảnh của một cơ thể lai",
  },
  {
    kicker: '10.4', title: "Những cánh cổng", sub: "tấm vải màu vàng nghệ trên các lối đi của Công viên Trung tâm",
    body: `
      ${plate(224)}
      <p class="lede">Trong ${G.days} ngày vào tháng Hai năm 2005, ${n0(G.n)} chiếc cổng đứng dọc ${G.miles} dặm lối đi trong Công viên Trung tâm ở New York, mỗi cổng cao ${G.ft} ft, treo một tấm nylon màu vàng nghệ bay trong gió.</p>
      <p>Christo và Jeanne-Claude đề xuất dự án vào năm ${G.proposed}; Sở Công viên từ chối vào năm ${G.rejected}; thành phố chấp thuận vào năm ${G.approved}. Các khung là vinyl trên đế thép đặt ngay trên lối đi, nên không phải đào lỗ nào. Hai nghệ sĩ tự trả mọi chi phí, khoảng $${G.cost} triệu theo lời họ, bằng cách bán các bản vẽ phác thảo và tranh cắt dán của Christo, và mọi thứ được tái chế sau đó.</p>
      <p>Họ khẳng định tác phẩm không có thông điệp hay biểu tượng nào ngoài việc là nghệ thuật. Giới phê bình và khách tham quan vẫn đọc nó theo cách của mình, có người thấy trong những hàng cổng hình ảnh torii của các đền Thần đạo Nhật Bản; và sự ngắn ngủi của nó, một hai tuần lạnh giá, là một phần ý nghĩa. CED ghép nó với <i>Cuộc băng qua</i> để so sánh ý định mà các nghệ sĩ tuyên bố với diễn giải của giới phê bình.</p>
      <p>Trong kì thi: <b>lí thuyết và diễn giải</b>; nghệ thuật tạm thời, gắn với địa điểm; ai quyết định ý nghĩa của một tác phẩm.</p>
      <p>Hình: ${red("tấm vải màu vàng nghệ")} chuyển động trên các cổng dọc một lối đi quanh co, một ${blue('walker')} đi qua bên dưới.</p>`,
    cam: { target: [ST.gates, 0.5, 0], az: 0, el: 30, dist: 32 }, lit: 'fabric', look: {}, scene: 'gates',
    fig: "Những chiếc cổng vàng nghệ dọc lối đi",
  },
  {
    kicker: '10.4', title: "Cuộc vượt qua", sub: "nước và lửa, trên hai mặt của một màn hình",
    body: `
      ${plate(239)}
      <p class="lede">Trong một căn phòng tối, cao ${M.CROSSING.ft} ft, Bill Viola chiếu hai đoạn video lên hai mặt của một màn hình lớn. Ở mỗi mặt, một người đàn ông chậm rãi bước từ bóng tối về phía bạn cho đến khi lấp đầy màn hình; rồi ở một mặt, nước dội xuống người anh từ phía trên, từ một dòng nhỏ giọt thành thác; ở mặt kia, lửa bắt đầu từ chân anh và bùng thành đám cháy. Khi nó lắng xuống, anh không còn nữa.</p>
      <p>Các video, dài ${M.CROSSING.time}, ở chế độ <b>chuyển động chậm</b>, và âm thanh của nước và ngọn lửa rất lớn. Tác phẩm nằm trong Bảo tàng Solomon R. Guggenheim. Người xem đi vòng quanh màn hình để xem cả hai mặt, và không thể xem cả hai cùng lúc.</p>
      <p>Viola (1951–2024) dựa trên các truyền thống thần bí của nhiều tôn giáo: nước và lửa là các yếu tố của sự thanh tẩy và biến đổi, cái chết và tái sinh, cái tôi tan biến. Giới phê bình đọc nó như phép rửa và sự tử đạo, như một suy niệm về sự hữu hạn của đời người, hoặc như một cảnh tượng thuần túy. So sánh lời của chính Viola với cách đọc của giới phê bình là bài tập của CED cho cặp tác phẩm này.</p>
      <p>Trong kì thi: <b>lí thuyết và diễn giải</b>; video và âm thanh như nghệ thuật tạo hình; chuyển động của người xem trong không gian là một phần của tác phẩm.</p>
      <p>Hình: màn hình xoay để cho thấy từng mặt: ${blue('water')} ở một mặt, ${red('fire')} ở mặt kia.</p>`,
    cam: { target: [ST.crossing, 2.4, 0], az: 25, el: 8, dist: 18 }, lit: 'water', look: {}, scene: 'crossing',
    fig: "Nước, rồi lửa",
  },
];

const workPlate = n => { const w = work(n); return { text: `${w.title}. ${w.artist}. ${w.date}. ${w.medium}.`, facts: () => [['born', `${M.BORN[n][1] >= 0 ? M.BORN[n][1] + "° B" : -M.BORN[n][1] + "° N"}, ${M.BORN[n][0] >= 0 ? M.BORN[n][0] + "° Đ" : -M.BORN[n][0] + "° T"}`], ['date', w.date]] }; };
const W = (n, text, facts = []) => ({ text, facts: () => [['date', work(n).date], ...facts] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.BORN).map(n => [`w${n}`, workPlate(+n)])),
  horn: W(226, "Horn Players: ba tấm toan trên khung gỗ, vẽ bằng acrylic và oilstick trên nền phần lớn là màu đen.", [['size', `${M.HORN.in[0]} × ${M.HORN.in[1]} in`]]),
  players: W(226, "Charlie Parker với kèn saxophone (trái) và Dizzy Gillespie với kèn trumpet (phải): những người sáng lập bebop, được vẽ nhanh và phẳng."),
  words: W(226, "Các chữ vẽ bằng oilstick: ORNITHOLOGY, BIRD, DIZZY, PREE, EAR, TEETH; lặp lại, và một số bị gạch bỏ.", [['medium', 'oilstick']]),
  support: W(228, "Một khung đỡ thấp làm bằng các khúc gỗ: nó thay cho đôi chân mà cơ thể không có, và gợi nhớ một chiếc kiệu tang."),
  torso: W(228, "Một lớp vỏ thân người bằng vải bố và nhựa, ép lên một khuôn: không đầu, không tay chân và rỗng.", [['size', `${M.ANDRO.in.join(' × ')} in`]]),
  quilt: W(232, "Một tấm toan vẽ được viền bằng vải và chữ: tấm chăn đầu tiên của The French Collection.", [['size', `${M.LOUVRE.in[0]} × ${M.LOUVRE.in[1]} in`]]),
  border: W(232, "Viền: những mảnh vải nhuộm buộc và vải in ghép quanh tấm toan, nghề của người làm chăn bao quanh nghề của họa sĩ."),
  text: W(232, "Câu chuyện, viết tay bằng giọng của Willia Marie Simone, một nữ nghệ sĩ da đen hư cấu ở Paris những năm 1920."),
  mona: W(232, "Bức Mona Lisa trên tường phòng trưng bày: bức tranh nổi tiếng nhất ở Louvre, bị các vũ công làm ngơ."),
  dancers: W(232, `Marcia và ${M.LOUVRE.daughters} cô con gái nhỏ của bà, nhảy múa trong phòng trưng bày.`),
  tvs: W(238, `Các chiếc tivi, khoảng ${P.tvs} chiếc, xếp chồng theo đường viền của các tiểu bang; màn hình của mỗi tiểu bang phát video về tiểu bang đó.`, [['size', `${P.ft.join(' × ')} ft`]]),
  neon: W(238, `Ống neon viền quanh từng tiểu bang, khoảng ${P.neonFt} ft.`, [['neon', `khoảng ${P.neonFt} ft`]]),
  stadia: W(246, "Mực và acrylic trên tấm toan: bản vẽ kiến trúc, phủ lên bằng lớp sơn.", [['size', `${M.STADIA.in[0]} × ${M.STADIA.in[1]} in`]]),
  stadium: W(246, "Sân vận động, vẽ bằng nét mảnh: các tầng khán đài và mái của một đấu trường nhìn từ trên cao."),
  shapes: W(246, "Những hình khối màu: các mảnh cờ, huy hiệu và biểu ngữ bị cuốn vào một xoáy lốc.", [['series', "Stadia I, II, III (2004)"]]),
  cut: W(225, "Những bức tường được cắt vào lòng đất: phía sau tường, bãi cỏ ngang bằng với đỉnh tường; phía trước, một lối đi chạy dọc chân tường.", [['panels', `${V.panels} một bức tường`]]),
  walls: W(225, `Hai bức tường đá granite đen bóng, mỗi bức dài ${V.len} ft, gặp nhau ở góc ${V.angle}°; cao ${V.hVertex} ft ở đỉnh, 8 in ở hai đầu.`, [['angle', `${V.angle}°`], ["chiều cao ở đỉnh", `${V.hVertex} ft`]]),
  names: { text: `Tên những người đã chết và mất tích, khoảng ${n0(V.names)} (${V.namesYear}), theo thứ tự thương vong từ ${V.from} đến ${V.to}.`, facts: s => [["năm đạt tới", `${M.namesYear(M.U(s, 'wall'))}`], ['names', `about ${n0(V.names)}`]] },
  monuments: W(225, "Hai cánh chỉ về Đài tưởng niệm Washington và Đài tưởng niệm Lincoln, gắn bức tường với Mall."),
  paper: W(227, "Mực trên giấy, chất liệu của hội họa văn nhân Đông Á."),
  ink: W(227, "Những nét dọc rộng, ướt trên ướt, nét này loang vào nét kia.", [['technique', "ướt trên ướt"]]),
  wallsheets: W(229, "Những tờ giấy in dài dán lên tường, từ sàn đến trần."),
  scrolls: W(229, "Những cuộn tranh in treo thành vòng cung từ trần nhà."),
  books: W(229, `Những cuốn sách đóng tay mở ra trên sàn: ${B.volumes} quyển, ${B.pages} trang.`, [['copies', `${B.copies}`]]),
  type: W(229, `Chữ rời bằng gỗ lê, do chính Từ Băng (Xu Bing) khắc: khoảng ${n0(B.chars)} kí tự tự đặt.`, [['characters', `about ${n0(B.chars)}`]]),
  photo: W(231, "Một bản in màu chromogenic: nghệ sĩ trong trang phục hóa trang, tự chụp ảnh mình.", [['size', `${M.SHERMAN.cm[0]} × ${M.SHERMAN.cm[1]} cm`]]),
  drapery: W(231, "Tấm màn nặng phía sau nhân vật, như trong hội họa lịch sử Baroque."),
  judith: W(231, "Judith, nữ anh hùng trong Kinh Thánh, do Sherman đóng với bộ tóc giả và chiếc áo choàng đỏ."),
  head: W(231, "Cái đầu của Holofernes: một chiếc mặt nạ giả."),
  canvas: W(234, `${M.EARTH.panels} tấm toan, vẽ trên mặt đất và trưng bày cùng nhau.`),
  under: W(234, "Một lớp chấm trước đó, bị các lớp phủ lên một phần che đi."),
  dots: W(234, "Những nét chấm và điểm bằng sơn polymer tổng hợp chồng từng lớp.", [['sold', `A$${M.EARTH.price} (${M.EARTH.sold})`]]),
  over: W(234, "Những chấm nhạt phủ lên phần còn lại, như ánh sáng trên mặt đất."),
  river: W(240, "Sông Nervión: bảo tàng nằm dọc bờ sông."),
  bridge: W(240, "Cầu La Salve: công trình chạy dưới cầu và vươn lên qua nó."),
  stone: W(240, "Các khối ốp đá vôi: các phần hình chữ nhật của công trình."),
  titanium: { text: `Các hình khối cong ốp khoảng ${n0(M.BILBAO.sheets)} tấm titan mỏng, thiết kế bằng phần mềm hàng không vũ trụ CATIA.`, facts: () => [['opened', M.BILBAO.opened], ['cladding', 'titanium']] },
  glass: W(241, "Một bức ảnh màu gắn trên kính, được chỉnh sửa bằng kĩ thuật số."),
  sea: W(241, "Biển: chụp tại Biển Chết."),
  goddess: W(241, "Nghệ sĩ trong vai một nữ thần lơ lửng trên đóa sen."),
  musicians: W(241, `${M.PURE.musicians} hình người nhỏ, tròn, chơi nhạc quanh bà.`),
  light: W(243, "Ánh sáng màu rọi lên tường từ các máy chiếu treo trên cao."),
  silhouettes: W(243, `Các hình bóng cắt từ giấy đen, ${M.DARKY.figures} hình, thể hiện những cảnh nổi dậy của nô lệ.`, [['size', `khoảng ${M.DARKY.ft[0]} × ${M.DARKY.ft[1]} ft`]]),
  viewer: W(243, "Một du khách đi xuyên qua ánh sáng được chiếu."),
  shadow: W(243, "Cái bóng của du khách, đổ lên tường giữa các hình cắt."),
  crack: { text: `Một vết nứt dài ${M.SHIB.m} m, cắt vào sàn Turbine Hall; được lấp lại khi triển lãm đóng cửa, để lại một vết sẹo.`, facts: s => [['length', `${M.SHIB.m} m`], ['state', M.fillU(M.U(s, 'shib')) > 0.5 ? 'filled' : 'open']] },
  hall: W(248, "Turbine Hall của Tate Modern: phòng tua-bin của một nhà máy điện, nay là sảnh vào của bảo tàng.", [['size', `khoảng ${M.SHIB.hall.join(' × ')} m`]]),
  visitor: W(248, "Một du khách, để so kích thước: Turbine Hall làm mọi người trong đó trở nên nhỏ bé."),
  barracks: W(249, "Một tòa nhà của doanh trại quân đội cũ, được giữ lại trên khu đất."),
  streams: W(249, "Các phòng trưng bày: những khối bê tông dài uốn cong, chồng lên nhau và giao nhau.", [['area', `khoảng ${n0(M.MAXXI.m2)} m²`], ["Giải Stirling", `${M.MAXXI.prize}`]]),
  roof: W(249, "Những vây bê tông chạy ngang các phòng trưng bày với kính xen giữa, nên ánh sáng ban ngày đi theo từng căn phòng uốn cong."),
  route: W(249, "Lộ trình của một du khách dọc theo một phòng trưng bày rồi sang phòng kế tiếp."),
  field: { text: `${S.n / 1e6} triệu hạt sứ, nặng khoảng ${S.tonnes} tấn, dày khoảng ${S.cm} cm trên diện tích ${n0(S.m2)} m².`, facts: () => [['seeds', `${S.n / 1e6} million`], ["mỗi hình vẽ đại diện cho", n0(S.n / M.SEEDDRAW)]] },
  seed: W(250, "Một hạt: được tạo hình, nung, vẽ các sọc bằng tay rồi nung lại.", [['makers', `hơn ${n0(S.artisans)}`]]),
  woman: W(230, "Một cô gái tóc vàng ngực trần kiểu pin-up, ôm nhân vật hoạt hình."),
  cartoon: W(230, "Báo Hồng, một nhân vật hoạt hình truyền hình, mềm nhũn trong vòng tay cô.", [['edition', `${M.PANTHER.edition}`], ['size', `${M.PANTHER.in.join(' × ')} in`]]),
  trade: W(233, "Sơn dầu và cắt dán trên vải bố: những mảnh báo cắt, các vệt sơn nhỏ giọt."),
  canoe: W(233, "Một chiếc xuồng trống ở giữa tấm vải."),
  goods: W(233, "Những đồ vật trên một sợi xích: đồ lưu niệm thể thao có linh vật người bản địa, rìu tomahawk đồ chơi, mũ lông chim, đồ đính cườm."),
  portrait: W(235, "Một bức ảnh đen trắng của nghệ sĩ trong chiếc chador đen."),
  script: W(235, "Thơ tiếng Farsi, viết tay bằng mực lên bản in."),
  rifle: W(235, "Một khẩu súng trường, nòng súng chia đôi khuôn mặt."),
  photos: W(236, "Chân dung những người đàn ông gốc Latin, bức lớn nhất là cha của nghệ sĩ."),
  chair: W(236, "Chiếc ghế của thợ cắt tóc, trang trí bằng khăn trải ren và hoa hồng."),
  screens: W(236, "Các màn hình video, một số chiếu cảnh những người đàn ông khóc."),
  bull: W(237, "Một con bò đực kích thước thật, thân được dựng trên một khung."),
  tins: W(237, "Những hộp thịt bò muối dẹt, đóng đinh tán lại với nhau."),
  cans: W(237, "Những hộp chưa mở: pisupo, thực phẩm đóng hộp, một món quà nghi lễ ở Samoa."),
  sheet: W(242, "Mực và than chì trên những tờ giấy cắt, được ghép lại.", [['size', `${M.WOLF.cm[0]} × ${M.WOLF.cm[1]} cm`]]),
  sleeper: W(242, "Một người phụ nữ khỏa thân nằm cùng con sói, vòng tay ôm nó."),
  wolf: W(242, "Con sói: trong truyện cổ tích là mối nguy, ở đây là bạn đồng hành."),
  branch: W(244, "Cành cây nơi chiếc xích đu treo."),
  figure: W(244, "Một ma-nơ-canh không đầu mặc chiếc váy bằng vải cotton in sáp kiểu Hà Lan.", [['after', `Fragonard, Chiếc xích đu (${M.SWING.fragonard})`]]),
  shoe: W(244, "Chiếc giày, bị hất văng và lơ lửng giữa không trung."),
  caps: W(245, "Nắp và giấy bọc nhôm dẹt của chai rượu mạnh, xếp thành các dải như vải kente.", [['size', M.ANATSUI.size]]),
  wire: W(245, "Dây đồng nối các mảnh lại, nên cả tác phẩm rủ xuống như tấm vải."),
  mylar: W(247, "Một tấm Mylar, phần nền đỡ cho tranh cắt dán."),
  collage: W(247, "Những mảnh cắt từ tạp chí (cơ thể, thời trang, động vật, máy móc), được dán và vẽ phủ lên."),
  blanket: W(247, "Tấm chăn có hoa văn mà cô nằm lên, giống vải Kuba."),
  gates: { text: `${n0(G.n)} cổng bằng vinyl trên đế thép, cao ${G.ft} ft, dọc theo ${G.miles} dặm đường đi.`, facts: () => [['gates', n0(G.n)], ['paths', `${G.miles} miles`]] },
  fabric: { text: "Những tấm nylon màu vàng nghệ treo từ đỉnh mỗi cổng, đung đưa trong gió.", facts: () => [['shown', `${G.days} ngày, tháng 2 năm 2005`]] },
  trees: W(224, "Công viên Trung tâm vào tháng Hai: cây trụi lá, nổi bật trên đó là màu nghệ tây của tấm vải rực sáng."),
  walker: W(224, "Một du khách đi dưới những chiếc cổng."),
  screen: W(239, "Một màn hình lớn trong căn phòng tối, mỗi mặt chiếu một video."),
  water: W(239, "Nước rơi xuống người đàn ông, từ một dòng nhỏ thành thác lũ."),
  fire: W(239, "Lửa ở chân người đàn ông, bùng lên thành ngọn lửa lớn."),
};
