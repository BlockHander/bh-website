// The chapter, page by page (one per topic of Period 8 in the College Board's Course and Exam Description, fall 2026):
// text on the left; for the figure, the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const k = x => Math.round(x).toLocaleString('en-US');
const pct = (a, b) => Math.round(100 * (a / b - 1));
const yr = t => Math.floor(t);
const reg = st => M.REG[st];
const W = M.WARHEADS;

export const PAGES = [
  {
    kicker: "Giai đoạn 8", title: "Chiến tranh Lạnh và dân quyền", sub: '1945–1980',
    body: `
      <p class="lede">Hoa Kỳ bước ra khỏi Chiến tranh Thế giới thứ hai là quốc gia giàu nhất và mạnh nhất trên Trái Đất, và dành ba mươi lăm năm tiếp theo để cố dẫn dắt một thế giới chia rẽ, trong khi trong nước tranh cãi về việc ai được thực sự tham gia nền dân chủ Mỹ.</p>
      <p>Hình là thế giới từ ${M.SCN.world.y0} đến ${M.SCN.world.y1}. Liên minh thời chiến với Liên Xô tan vỡ trong vòng hai năm. Màu đỏ là Hoa Kỳ và các đồng minh mà họ gắn kết bằng hiệp ước; màu xanh là Liên Xô, các nước trong khối của họ và các chính phủ cộng sản khác; màu tối là thế giới <b>không liên kết</b>. Các ghim là những cuộc khủng hoảng, hết cuộc này đến cuộc khác, khi hai phía tiến gần nhất đến chiến tranh hoặc đánh nhau thông qua các bên khác.</p>
      <p>College Board tổ chức giai đoạn này quanh ba khái niệm chính:</p>
      <table class="data">
        <tr><th>khái niệm chính</th><th>tóm tắt</th></tr>
        <tr><td>8.1 Chiến tranh Lạnh</td><td>Đối mặt với một thế giới hậu chiến bất định, Hoa Kỳ khẳng định vai trò lãnh đạo toàn cầu: <b>ngăn chặn</b> (containment) chủ nghĩa cộng sản, một nền kinh tế thế giới thị trường tự do, một hệ thống an ninh quốc tế, với những hệ quả sâu rộng trong nước và ngoài nước. Các chính sách thời Chiến tranh Lạnh làm dấy lên các cuộc tranh luận về quyền lực liên bang và các quyền tự do dân sự.</td></tr>
        <tr><td>8.2 Quyền và chủ nghĩa tự do</td><td>Các phong trào dân quyền mới, và những nỗ lực của phe tự do nhằm mở rộng vai trò của chính phủ, gây ra các phản ứng chính trị và văn hóa ở cả phe tả lẫn phe hữu.</td></tr>
        <tr><td>8.3 Thịnh vượng và thay đổi</td><td>Tăng trưởng kinh tế hậu chiến và những dịch chuyển dân số (bùng nổ trẻ em sinh ra, vùng ngoại ô, Vành đai Mặt trời) đã thay đổi xã hội, chính trị và văn hóa, và nuôi dưỡng những cuộc tranh luận gay gắt về đạo đức và chính trị.</td></tr>
      </table>
      <p><b>Bối cảnh.</b> Giai đoạn mở đầu bằng các thỏa thuận năm 1945: Yalta và Potsdam để lại quân đội Liên Xô ở Đông Âu và nước Đức bị chia thành các khu vực; Liên Hợp Quốc được thành lập; bom nguyên tử đã được sử dụng. Chính sách Kinh tế Mới đã khiến người Mỹ kỳ vọng vào một chính phủ liên bang chủ động, và chiến tranh đã đưa người Mỹ gốc Phi, người Mỹ gốc Mexico và phụ nữ vào lực lượng vũ trang và các ngành công nghiệp thời chiến, làm dấy lên những đòi hỏi mà chiến dịch “Double V” đã gọi tên: chiến thắng ở nước ngoài và ở trong nước.</p>
      <p>Giai đoạn khép lại vào năm 1980 với một tâm thế khác: sau Việt Nam, Watergate và các cú sốc dầu mỏ, niềm tin vào chính phủ đã giảm, sự đồng thuận của phe tự do đã rạn nứt, và một phong trào bảo thủ đã sẵn sàng giành quyền lực.</p>`,
    cam: { target: [ST.world, 0, 1.2], az: 0, el: 58, dist: 98 }, lit: 'hot', look: {}, scene: 'world',
    fig: "Thế giới chia thành các khối, 1945–1980",
  },
  {
    kicker: '8.2', title: "Chiến tranh Lạnh từ 1945 đến 1980", sub: "ngăn chặn, ở châu Âu và ở Triều Tiên",
    body: `
      <p class="lede">Chiến tranh Lạnh là cuộc cạnh tranh quyền lực và ảnh hưởng giữa Hoa Kỳ và Liên Xô, chưa bao giờ thành chiến tranh trực tiếp giữa hai bên, mà dao động giữa đối đầu, chiến tranh qua các bên thứ ba, và những giai đoạn cùng tồn tại.</p>
      <p><b>Ngăn chặn.</b> Trong “Bức điện dài” từ Moscow (tháng 2 năm 1946, khoảng 5,300 từ) và một bài báo ký tên “X” (1947), nhà ngoại giao <b>George Kennan</b> lập luận rằng sự bành trướng của Liên Xô cần được đáp lại bằng áp lực đối trọng kiên quyết ở bất cứ nơi nào họ tiến tới. Churchill đã nói về một “bức màn sắt” trải khắp châu Âu (tháng 3 năm 1946).</p>
      <table class="data">
        <tr><th>năm</th><th>biện pháp</th><th>tác dụng</th></tr>
        <tr><td>1947</td><td><b>Học thuyết Truman</b></td><td>$${M.TRUMAN.aid} triệu cho Hy Lạp, đang chống lại cuộc nổi dậy do cộng sản lãnh đạo, và Thổ Nhĩ Kỳ, bị Liên Xô gây áp lực: Hoa Kỳ sẽ ủng hộ “các dân tộc tự do” chống lại sự khuất phục</td></tr>
        <tr><td>1947</td><td>Đạo luật An ninh Quốc gia</td><td>lập ra Bộ Quốc phòng, Hội đồng An ninh Quốc gia và CIA</td></tr>
        <tr><td>1948–52</td><td><b>Kế hoạch Marshall</b></td><td>khoảng $${(M.MARSHALL_TOTAL / 1000).toFixed(1)} tỉ để tái thiết Tây Âu và làm suy yếu các đảng cộng sản ở đó; Liên Xô từ chối nhận cho khối của mình</td></tr>
        <tr><td>1948–49</td><td><b>Cầu hàng không Berlin</b></td><td>khi Stalin phong tỏa Tây Berlin, Hoa Kỳ và Anh tiếp tế bằng đường không: khoảng ${M.BERLIN.tons} triệu tấn trong khoảng ${k(M.BERLIN.flights)} chuyến bay</td></tr>
        <tr><td>1949</td><td><b>NATO</b></td><td>liên minh quân sự thời bình đầu tiên của Hoa Kỳ: một cuộc tấn công vào một thành viên là tấn công vào tất cả</td></tr>
        <tr><td>1950</td><td><b>NSC-68</b></td><td>một kế hoạch bí mật nhằm tăng gấp ba chi tiêu quốc phòng và xây dựng lực lượng thông thường lẫn hạt nhân</td></tr>
      </table>
      <p>Năm 1949, Liên Xô thử bom nguyên tử và những người cộng sản thắng trong nội chiến Trung Quốc. Tháng 6 năm 1950, Bắc Triều Tiên tấn công miền Nam. <b>Chiến tranh Triều Tiên</b> diễn ra dưới cờ Liên Hợp Quốc: sau khi quân miền Bắc tiến đến <b>vành đai Pusan</b>, MacArthur đổ bộ lên <b>Incheon</b> (ngày 15 tháng 9) và đẩy lên sông Áp Lục, cho đến khi Trung Quốc tham chiến và đẩy lùi quân LHQ. Truman cách chức MacArthur vì ông công khai đòi mở rộng chiến tranh, và cuộc chiến rơi vào bế tắc gần vĩ tuyến 38 cho đến khi đình chiến năm ${M.monthOf(M.KOREA.armistice).replace(/^\w+/, 'July')}. Khoảng ${k(M.KOREA.usDead)} người Mỹ đã chết tại chiến trường này. Đây là một <b>chiến tranh hạn chế</b> cho một mục tiêu hạn chế, và nó quân sự hóa chính sách ngăn chặn ở châu Á.</p>
      <p><b>Dao động.</b> Chính sách “New Look” của Eisenhower dựa vào vũ khí hạt nhân (“trả đũa ồ ạt”); Liên Xô đáp lại NATO bằng <b>Hiệp ước Warsaw</b> (1955). Sau khi Stalin chết, Khrushchev nói về “chung sống hòa bình”, nhưng các cuộc khủng hoảng vẫn nối tiếp: Hungary (1956), Sputnik (1957), U-2 (1960), <b>Bức tường Berlin</b> (1961), khủng hoảng tên lửa Cuba (1962). Kennedy đáp lại bằng “phản ứng linh hoạt”. Dưới thời Nixon và Kissinger là <b>hòa hoãn</b> (détente): Nixon ở Trung Quốc và hiệp ước vũ khí SALT I (1972), Hiệp định Helsinki (1975). Nó kết thúc với việc Liên Xô xâm lược Afghanistan vào tháng 12 năm 1979.</p>`,
    cam: { target: [ST.europe + 2.2, 0.3, 0.6], az: 0, el: 54, dist: 66 }, lit: 'un', look: {}, scene: 'europe',
    fig: "Ngăn chặn: châu Âu và Triều Tiên, 1947–1955",
  },
  {
    kicker: '8.3', title: "Nỗi sợ Đỏ", sub: "săn lùng cộng sản trong nước, 1947–1954",
    body: `
      <p class="lede">Nỗi sợ chủ nghĩa cộng sản ở nước ngoài biến thành cuộc săn lùng cộng sản ở trong nước. Cả hai đảng đều ủng hộ ngăn chặn chủ nghĩa cộng sản; người Mỹ tranh cãi xem chính phủ có thể đi xa đến đâu trong việc vạch mặt những người bị nghi là cộng sản mà không phá hủy chính các quyền tự do mà nó đang bảo vệ.</p>
      <p><b>Nguyên nhân.</b> Gián điệp Liên Xô là có thật: các điệp viên đã chuyển giao bí mật nguyên tử, và quả bom của Liên Xô (1949), việc “mất” Trung Quốc (1949) và Chiến tranh Triều Tiên (1950) khiến mối nguy có cảm giác rất gần. Các chính trị gia nhận ra rằng buộc tội đối thủ là “mềm yếu trước cộng sản” sẽ giành được phiếu bầu.</p>
      <table class="data">
        <tr><th>năm</th><th>sự kiện</th></tr>
        <tr><td>1947</td><td><b>Sắc lệnh 9835</b> của Truman lập ra các cuộc xem xét lòng trung thành đối với nhân viên liên bang</td></tr>
        <tr><td>1947</td><td><b>Ủy ban Hoạt động Chống Mỹ của Hạ viện</b> (HUAC, ủy ban thường trực từ năm 1945, lập năm 1938) điều tra Hollywood; <b>Mười người của Hollywood</b> từ chối trả lời, vào tù và bị đưa vào danh sách đen</td></tr>
        <tr><td>1948–50</td><td>Whittaker Chambers buộc tội <b>Alger Hiss</b>, một cựu quan chức Bộ Ngoại giao; Hiss bị kết tội khai man (1950)</td></tr>
        <tr><td>1950</td><td>Tại Wheeling, Tây Virginia, Thượng nghị sĩ <b>Joseph McCarthy</b> tuyên bố đang cầm một danh sách những người cộng sản trong Bộ Ngoại giao</td></tr>
        <tr><td>1950</td><td><b>Đạo luật An ninh Nội bộ McCarran</b> buộc các nhóm cộng sản phải đăng ký, được thông qua bất chấp quyền phủ quyết của Truman</td></tr>
        <tr><td>1951</td><td><i>Dennis v. United States</i> giữ nguyên các bản án đối với các lãnh đạo Đảng Cộng sản theo Đạo luật Smith</td></tr>
        <tr><td>1953</td><td>Julius và Ethel <b>Rosenberg</b> bị hành quyết vì gián điệp nguyên tử; Sắc lệnh 10450 của Eisenhower cấm “sự đồi bại tình dục” trong công việc liên bang: <b>Nỗi sợ Tím oải hương</b> (Lavender Scare) đã đẩy hàng nghìn người đồng tính nam và nữ ra khỏi công vụ</td></tr>
        <tr><td>1954</td><td>Các <b>phiên điều trần Army–McCarthy</b> được truyền hình (${M.HEARINGS.days} ngày); Thượng viện khiển trách McCarthy, ${M.CENSURE.yes}–${M.CENSURE.no}</td></tr>
      </table>
      <p><b>Hệ quả.</b> Hàng nghìn người mất việc dựa trên bằng chứng mỏng manh hoặc bí mật; giáo viên và quan chức ký lời thề trung thành; các công đoàn khai trừ các chi hội do cộng sản lãnh đạo; nghệ sĩ bị đưa vào danh sách đen. Bất đồng chính kiến dưới mọi hình thức, kể cả hoạt động dân quyền (Paul Robeson mất hộ chiếu), đều có thể bị gán cho là lật đổ.</p>
      <p><b>Cuộc tranh luận.</b> Thượng nghị sĩ Cộng hòa <b>Margaret Chase Smith</b> trong “Tuyên bố Lương tâm” (1950) bảo vệ “quyền phê phán, quyền giữ những niềm tin không được ưa chuộng, quyền phản đối”. Eisenhower không ưa McCarthy nhưng tránh đối đầu ông ta một cách công khai. Trên truyền hình, luật sư của quân đội Joseph Welch hỏi McCarthy: “Ông không còn chút liêm sỉ nào sao?” và sự ủng hộ dành cho McCarthy sụp đổ.</p>
      <p>Hình là một phòng điều trần. Mỗi ghế của khán phòng chuyển sang đỏ khi người ngồi đó bị gọi tên, nhanh hơn sau năm 1950; máy quay truyền hình xuất hiện năm 1954, và cùng với lời khiển trách, vị thượng nghị sĩ sụp đổ.</p>`,
    cam: { target: [ST.red, 0.9, 0.4], az: 0, el: 30, dist: 31 }, lit: 'named', look: {}, scene: 'red',
    fig: "Một phiên điều trần của Nỗi sợ Đỏ",
  },
  {
    kicker: '8.4', title: "Nền kinh tế sau năm 1945", sub: "tăng trưởng, vùng ngoại ô và Vành đai Mặt trời",
    body: `
      <p class="lede">Trong một thế hệ sau năm 1945, nền kinh tế Mỹ tăng trưởng nhanh hơn và chia sẻ thành quả rộng rãi hơn bao giờ hết: khu vực tư nhân phát triển mạnh, chi tiêu liên bang, sự bùng nổ trẻ em sinh ra và công nghệ mới nuôi dưỡng lẫn nhau.</p>
      <table class="data">
        <tr><th>nguyên nhân</th><th>ví dụ</th></tr>
        <tr><td>khu vực tư nhân</td><td>ô tô, hàng không vũ trụ, hóa chất, điện tử; tín dụng tiêu dùng (thẻ Diners Club, 1950); các hợp đồng công đoàn gắn tiền lương với năng suất</td></tr>
        <tr><td>chi tiêu liên bang</td><td><b>Đạo luật GI</b> (1944): khoảng ${M.GIBILL.users} triệu cựu chiến binh đã dùng các quyền lợi giáo dục hoặc đào tạo của nó đến năm 1956, và nó bảo lãnh các khoản vay mua nhà; chi tiêu quốc phòng thời Chiến tranh Lạnh; <b>Đạo luật Xa lộ Liên bang</b> (1956): khoảng ${k(M.HIGHWAY.miles)} dặm xa lộ liên bang, được cấp phép $${M.HIGHWAY.bn} tỉ, ${M.HIGHWAY.share}% do liên bang chi; Đạo luật Giáo dục Quốc phòng (1958) sau Sputnik</td></tr>
        <tr><td><b>bùng nổ trẻ em sinh ra</b> (baby boom)</td><td>số trẻ sinh tăng từ ${M.births(1945).toFixed(2)} triệu (1945) lên đỉnh ${M.births(M.BOOM.peak).toFixed(2)} triệu (${M.BOOM.peak}); khoảng 76 triệu người Mỹ được sinh ra từ ${M.BOOM.from} đến ${M.BOOM.to}, một thị trường cho nhà ở, trường học và hàng hóa</td></tr>
        <tr><td>công nghệ</td><td>truyền hình, máy tính, máy bay phản lực chở khách, điều hòa không khí, vắc-xin bại liệt</td></tr>
      </table>
      <p><b>Vùng ngoại ô.</b> Các khoản thế chấp của Cục Nhà ở Liên bang (FHA) và Bộ Cựu chiến binh (VA) khiến việc mua nhà rẻ hơn thuê nhà đối với hàng triệu gia đình da trắng. William Levitt sản xuất hàng loạt <b>Levittown</b>, New York: ${k(M.LEVITTOWN.houses)} ngôi nhà, ${M.LEVITTOWN.from}–${M.LEVITTOWN.to}. Cũng chính các chương trình đó đã <b>khoanh vùng đỏ</b> (redlining) các khu dân cư da đen, và hợp đồng thuê của Levittown cấm người mua da đen; <i>Shelley v. Kraemer</i> (1948) khiến các giao ước chủng tộc không thể thực thi tại tòa, nhưng sự phân biệt đối xử vẫn tiếp diễn cho đến Đạo luật Nhà ở Công bằng năm 1968. Các thành phố mất dân cư, việc làm và thuế.</p>
      <p><b>Vành đai Mặt trời.</b> Các nhà máy và căn cứ quốc phòng, điều hòa không khí, đất rẻ và thuế thấp thu hút người dân và công nghiệp xuống miền Nam và miền Tây. Dịch chuyển xã hội và giáo dục đại học cùng tăng: số sinh viên đại học bùng nổ nhờ Đạo luật GI và các trường đại học bang.</p>
      <table class="data">
        <tr><th>bang</th><th>1950</th><th>1980</th><th>tăng trưởng</th></tr>
        ${[...M.SUNBELT, ...M.RUSTBELT].map(st => `<tr><td>${st}</td><td>${M.POP[st][0].toFixed(2)} M</td><td>${M.POP[st][1].toFixed(2)} M</td><td>+${pct(M.POP[st][1], M.POP[st][0])}%</td></tr>`).join('')}
      </table>
      <p>Đến năm 1980, Vành đai Mặt trời đã là một thế lực chính trị: các vùng ngoại ô của nó là nền tảng của chủ nghĩa bảo thủ mới.</p>
      <p>Hình nâng mỗi bang lên theo mức tăng trưởng của nó trong ba thập niên (đỏ, Vành đai Mặt trời; xanh, các bang công nghiệp cũ), vẽ các xa lộ liên bang chính, và phía sau là số trẻ sinh mỗi năm.</p>`,
    cam: { target: [ST.na - 1, 2.2, -2.6], az: 0, el: 40, dist: 64 }, lit: 'sunbelt', look: { sun: 1 }, scene: 'sun',
    fig: "Vành đai Mặt trời, các xa lộ liên bang, bùng nổ trẻ em sinh ra",
  },
  {
    kicker: '8.5', title: "Văn hóa sau năm 1945", sub: "văn hóa đại chúng và những người phê phán nó",
    body: `
      <p class="lede">Văn hóa đại chúng trở nên đồng nhất hơn trong những năm hậu chiến: cùng những chương trình truyền hình, cùng những hàng hóa được quảng cáo, cùng những ngôi nhà ngoại ô. Sự giống nhau ấy làm dấy lên những thách thức từ các nghệ sĩ, trí thức và thanh niên nổi loạn.</p>
      <p><b>Truyền hình</b> là động lực chính. Năm ${M.TV[3][0]}, ${M.TV[3][1]}% hộ gia đình Mỹ có một chiếc tivi; đến năm ${M.TV[14 - 1][0]}, con số này là ${M.TV[14 - 1][1]}%. Các chương trình của các đài lớn như <i>I Love Lucy</i> và <i>Leave It to Beaver</i> giới thiệu một gia đình da trắng, trung lưu, sống ở ngoại ô, với người cha đi làm và người mẹ nội trợ, còn quảng cáo thì bán những sản phẩm đi kèm với hình mẫu đó. Tỉ lệ người theo tôn giáo tăng lên (các chiến dịch truyền đạo của Billy Graham; cụm từ “under God” được thêm vào Lời thề Trung thành, 1954), một phần như câu trả lời cho “chủ nghĩa cộng sản vô thần”.</p>
      <p>Hình mẫu gia đình ấy không đúng với mọi cuộc sống: hàng triệu phụ nữ có chồng vẫn đi làm hưởng lương, và những vùng ngoại ô mà truyền hình giới thiệu đã loại trừ hầu hết các gia đình da đen và gốc Latinh.</p>
      <table class="data">
        <tr><th>thách thức</th><th>ví dụ</th></tr>
        <tr><td>thế hệ <b>Beat</b></td><td>Allen Ginsberg, “Howl” (1956); Jack Kerouac, <i>On the Road</i> (1957); Lawrence Ferlinghetti: sự tự phát, những chuyến đi trên đường, thái độ khinh miệt sự tuân thủ và chủ nghĩa tiêu dùng</td></tr>
        <tr><td><b>rock ’n’ roll</b></td><td>bắt nguồn từ nhạc rhythm and blues của người da đen: Chuck Berry, Little Richard, Elvis Presley (trên <i>The Ed Sullivan Show</i>, 1956); một thị trường thanh thiếu niên vượt qua ranh giới chủng tộc khiến cha mẹ lo lắng</td></tr>
        <tr><td>các nhà phê bình</td><td>John Kenneth Galbraith, <i>The Affluent Society</i> (1958): của cải tư nhân giữa sự bỏ bê khu vực công; David Riesman, <i>The Lonely Crowd</i> (1950); William Whyte, <i>The Organization Man</i> (1956)</td></tr>
        <tr><td>phim và tiểu thuyết</td><td><i>The Catcher in the Rye</i> (1951), <i>Rebel Without a Cause</i> (1955)</td></tr>
        <tr><td>người Mỹ đồng tính</td><td><b>Mattachine Society</b> (1950; bản tuyên bố mục đích, 1951) và Daughters of Bilitis (1955): những tổ chức “homophile” đầu tiên tồn tại lâu dài</td></tr>
        <tr><td>chuẩn mực tình dục</td><td>Các báo cáo của Alfred Kinsey (1948, 1953) cho thấy hành vi thực tế khác xa đến mức nào so với đạo đức chính thống</td></tr>
      </table>
      <p>Những thách thức này còn nhỏ trong thập niên 1950, nhưng chúng đã chuẩn bị cho văn hóa thanh niên, phong trào phản văn hóa và phong trào quyền của người đồng tính trong thập niên 1960.</p>
      <p>Trong hình, một con phố ở Levittown: mỗi mái nhà được gắn một ăng-ten khi tỉ lệ hộ gia đình có tivi của cả nước đạt tới mức đó, và phía sau, đường biểu diễn tỉ lệ ấy tự vẽ ra.</p>`,
    cam: { target: [ST.levit, 1.8, 1.2], az: 0, el: 30, dist: 37 }, lit: 'antennas', look: {}, scene: 'levit',
    fig: "Một con phố ở Levittown và chiếc tivi",
  },
  {
    kicker: '8.6', title: "Những bước đầu của phong trào dân quyền", sub: "thập niên 1940 và 1950",
    body: `
      <p class="lede">Với mong muốn thực hiện những lời hứa của thời kỳ Tái thiết, các nhà hoạt động dân quyền đã giành được những thắng lợi pháp lý và chính trị chống lại sự phân biệt chủng tộc trong thập niên 1940 và 1950, nhưng tiến trình tiến tới bình đẳng diễn ra chậm và vấp phải sự kháng cự dữ dội.</p>
      <p><b>Cả ba nhánh quyền lực</b> đều hành động, dưới sức ép của các nhà hoạt động.</p>
      <table class="data">
        <tr><th>nhánh</th><th>hành động</th></tr>
        <tr><td>tổng thống</td><td>Ủy ban của Truman, <i>To Secure These Rights</i> (1947); <b>Sắc lệnh hành pháp 9981</b> (1948) xóa bỏ phân biệt trong các lực lượng vũ trang (hoàn tất trên thực tế trong Chiến tranh Triều Tiên); Eisenhower đưa Sư đoàn Dù 101 tới Little Rock (1957)</td></tr>
        <tr><td>tòa án</td><td>các luật sư của NAACP, Charles Hamilton Houston và <b>Thurgood Marshall</b>: <i>Smith v. Allwright</i> (1944, bầu cử sơ bộ chỉ dành cho người da trắng); <i>Sweatt v. Painter</i> và <i>McLaurin</i> (1950, các trường sau đại học); <b><i>Brown v. Board of Education</i></b> (17 tháng 5 năm 1954): “các cơ sở giáo dục tách biệt vốn dĩ là bất bình đẳng”, bác bỏ <i>Plessy</i> đối với trường công, với tỉ lệ 9–0; <i>Brown II</i> (1955): xóa bỏ phân biệt “với tốc độ thận trọng”</td></tr>
        <tr><td>Quốc hội</td><td><b>Đạo luật Dân quyền năm 1957</b>, đạo luật đầu tiên kể từ thời Tái thiết: một Ủy ban Dân quyền và một vụ dân quyền trong Bộ Tư pháp</td></tr>
      </table>
      <p>Người Mỹ gốc Mexico cũng đấu tranh theo cách tương tự: <i>Mendez v. Westminster</i> (1947) chấm dứt việc tách biệt trẻ em người Mỹ gốc Mexico trong các trường học ở California, và <i>Hernandez v. Texas</i> (1954) phán quyết rằng Tu chính án thứ Mười bốn bảo vệ người Mỹ gốc Mexico khỏi bị loại khỏi bồi thẩm đoàn. Jackie Robinson phá bỏ ranh giới màu da của môn bóng chày năm 1947.</p>
      <p><b>Sự kháng cự.</b> Các nhà lãnh đạo da trắng miền Nam đáp trả bằng “kháng cự quy mô lớn”: ${M.MANIFESTO.signers} thành viên Quốc hội đã ký <b>Tuyên ngôn miền Nam</b> (1956) chống lại <i>Brown</i>. Vụ sát hại cậu bé mười bốn tuổi <b>Emmett Till</b> ở Mississippi (1955), và quyết định để quan tài mở của người mẹ, đã gây chấn động cả nước.</p>
      <p><b>Montgomery.</b> Ngày 1 tháng 12 năm 1955, <b>Rosa Parks</b>, thư ký chi nhánh NAACP địa phương, từ chối nhường ghế (Claudette Colvin, mười lăm tuổi, đã làm điều tương tự vào tháng 3 năm đó). Cư dân da đen, do Hội đồng Chính trị Phụ nữ của Jo Ann Robinson tổ chức và do vị mục sư trẻ <b>Martin Luther King Jr.</b> lãnh đạo, đã tẩy chay xe buýt trong ${M.BOYCOTT.days} ngày, đi bộ và đi nhờ xe nhau, cho đến khi <i>Browder v. Gayle</i> bác bỏ việc phân biệt trên xe buýt. King và những người khác sáng lập <b>Southern Christian Leadership Conference</b> (1957) để lan rộng hình thức phản đối bất bạo động.</p>
      <p><b>Little Rock.</b> Tháng 9 năm 1957, Thống đốc Orval Faubus dùng Vệ binh Quốc gia để chặn chín học sinh da đen vào Trường Trung học Central. Eisenhower, vốn không phải người hăng hái vì dân quyền, đã đặt Vệ binh dưới quyền liên bang và cử lính dù hộ tống <b>Little Rock Nine</b>.</p>`,
    cam: { target: [ST.rights - 0.2, 0.7, 1.3], az: 0, el: 34, dist: 39 }, lit: 'boycott', look: {}, scene: 'rights',
    fig: "Montgomery và Little Rock",
  },
  {
    kicker: '8.7', title: "Nước Mỹ như một cường quốc thế giới", sub: "thế giới thứ ba, kho vũ khí, bờ vực chiến tranh",
    body: `
      <p class="lede">Chiến tranh Lạnh lan ra mọi châu lục. Cả hai phe đều lôi kéo các quốc gia mới ra đời nhờ phi thực dân hóa, nhiều nước trong số đó từ chối chọn phe; ở Mỹ Latinh, Hoa Kỳ ủng hộ các chính phủ không cộng sản bất kể họ có cam kết với dân chủ hay không; và người Mỹ tranh luận về chi phí của một kho vũ khí hạt nhân khổng lồ.</p>
      <table class="data">
        <tr><th>khu vực</th><th>hành động của Mỹ</th></tr>
        <tr><td>Mỹ Latinh</td><td>cuộc đảo chính do CIA hậu thuẫn chống lại tổng thống được bầu của Guatemala, Jacobo Árbenz (1954); cuộc xâm lược <b>Vịnh Con Lợn</b> thất bại do khoảng ${k(M.BAY_OF_PIGS.exiles)} người Cuba lưu vong được CIA huấn luyện thực hiện (1961); Liên minh vì Tiến bộ (1961); đưa quân tới Cộng hòa Dominica (1965); ủng hộ cuộc đảo chính chống Salvador Allende của Chile (1973)</td></tr>
        <tr><td>Trung Đông</td><td>cuộc đảo chính do CIA hậu thuẫn chống Mohammad Mosaddegh của Iran (1953), đưa quốc vương trở lại ngai vàng; trong <b>khủng hoảng Suez</b> (1956), Eisenhower buộc Anh, Pháp và Israel rút khỏi Ai Cập; <b>Học thuyết Eisenhower</b> (1957) hứa viện trợ chống chủ nghĩa cộng sản, và thủy quân lục chiến đổ bộ vào Lebanon (1958); Carter làm trung gian cho Hiệp định Trại David giữa Ai Cập và Israel (1978)</td></tr>
        <tr><td>châu Phi và châu Á</td><td>các quốc gia mới (Ghana, 1957; mười bảy nước ở châu Phi năm 1960) được lôi kéo bằng viện trợ và Quân đoàn Hòa bình (1961); nhiều nước tham gia <b>phong trào không liên kết</b> (Belgrade, 1961); cuộc cạnh tranh trong Chiến tranh Lạnh làm bùng lên các cuộc chiến ở Congo và Angola</td></tr>
      </table>
      <p><b>Khủng hoảng tên lửa Cuba.</b> Tháng 10 năm 1962, máy bay do thám Mỹ phát hiện tên lửa của Liên Xô ở Cuba. Ngày 22 tháng 10, Kennedy thông báo với cả nước về các tên lửa tầm trung “có khả năng mang đầu đạn hạt nhân đi xa hơn 1,000 hải lý” và về các bãi phóng tên lửa “có thể bay xa gấp hơn hai lần”. Ông áp đặt một cuộc <b>phong tỏa</b> (“quarantine”) trên biển. Sau ${M.CRISIS.days} ngày, Khrushchev đồng ý rút tên lửa để đổi lấy cam kết của Mỹ không xâm lược Cuba và, một cách bí mật, việc Mỹ rút tên lửa khỏi Thổ Nhĩ Kỳ. Sau đó là đường dây nóng và Hiệp ước Cấm thử hạt nhân từng phần (1963).</p>
      <p><b>Cuộc tranh luận về kho vũ khí.</b> Mỹ xây dựng một kho vũ khí với hơn ${k(Math.floor(W.us[6][1] / 1000) * 1000)} đầu đạn vào giữa thập niên 1960; Liên Xô vượt qua vào khoảng năm 1978. Các chiến lược gia nói về <b>sự hủy diệt lẫn nhau được bảo đảm</b>; những nhà phê bình như SANE (1957) vận động chống các cuộc thử nghiệm. Khi rời nhiệm sở, Eisenhower cảnh báo về “việc giành được ảnh hưởng không chính đáng, dù có chủ ý hay không, của <b>khối quân sự-công nghiệp</b>”.</p>
      <table class="data">
        <tr><th>đầu đạn</th>${[1950, 1960, 1970, 1980].map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>Hoa Kỳ</td>${[1950, 1960, 1970, 1980].map(y => `<td>${k(M.interp(W.us, y))}</td>`).join('')}</tr>
        <tr><td>Liên Xô</td>${[1950, 1960, 1970, 1980].map(y => `<td>${k(M.interp(W.su, y))}</td>`).join('')}</tr>
      </table>
      <p class="note">Đầu đạn: Norris và Kristensen, <i>Bulletin of the Atomic Scientists</i> (2010).</p>`,
    cam: { target: [ST.na + 3, 2.2, -1.6], az: 0, el: 42, dist: 58 }, lit: 'ranges', look: { cuba: 1 }, scene: 'cuba',
    fig: "Tên lửa ở Cuba và các kho vũ khí",
  },
  {
    kicker: '8.8', title: "Chiến tranh Việt Nam", sub: "cuộc chiến dài nhất của chính sách ngăn chặn",
    body: `
      <p class="lede">Hoa Kỳ tham chiến ở Việt Nam để ngăn chặn chủ nghĩa cộng sản ở châu Á; những người cộng sản Việt Nam chiến đấu để thống nhất đất nước và chấm dứt sự cai trị của nước ngoài. Cuộc chiến chia rẽ người Mỹ và làm nảy sinh một cuộc tranh luận kéo dài về quyền của tổng thống trong việc phát động chiến tranh.</p>
      <p><b>Nguồn gốc.</b> Việt Minh của <b>Hồ Chí Minh</b>, gồm những người cộng sản và dân tộc chủ nghĩa, chiến đấu với Pháp để giành độc lập; Mỹ chi trả phần lớn chi phí chiến tranh của Pháp. Sau thất bại của Pháp ở Điện Biên Phủ, <b>Hiệp định Geneva</b> (1954) chia Việt Nam tại vĩ tuyến 17 cho đến cuộc bầu cử dự kiến năm 1956. Eisenhower, người giải thích mức độ nguy hiểm bằng <b>thuyết domino</b>, ủng hộ miền Nam Việt Nam của <b>Ngô Đình Diệm</b>, chính quyền đã từ chối tổ chức bầu cử. <b>Mặt trận Dân tộc Giải phóng</b> (Việt Cộng) nổi lên chống lại chính quyền đàn áp của Diệm (1960), được tiếp tế qua Đường mòn Hồ Chí Minh.</p>
      <table class="data">
        <tr><th>năm</th><th>leo thang và rút quân</th></tr>
        <tr><td>1961–63</td><td>Kennedy tăng số cố vấn từ khoảng ${k(M.troopsAt(1961) * 1000)} lên khoảng ${k(M.troopsAt(1964) * 1000)}; Diệm bị giết trong một cuộc đảo chính (tháng 11 năm 1963)</td></tr>
        <tr><td>1964</td><td><b>Nghị quyết Vịnh Bắc Bộ</b> (Hạ viện ${M.VIET.tonkinHouse.join('–')}, Thượng viện ${M.VIET.tonkinSenate.join('–')}): Quốc hội cho phép Johnson sử dụng vũ lực theo cách ông thấy cần thiết</td></tr>
        <tr><td>1965–68</td><td>ném bom miền Bắc (Rolling Thunder) và đưa bộ binh vào: ${k(M.troopsAt(1966) * 1000)} vào cuối năm 1965, ${k(M.troopsAt(1969) * 1000)} vào cuối năm 1968 (cao nhất khoảng ${k(M.PEAK.troops * 1000)}, tháng 4 năm 1969)</td></tr>
        <tr><td>1968</td><td><b>Tổng tiến công Tết Mậu Thân</b>: một thất bại quân sự của phía cộng sản nhưng là một cú sốc chính trị; Johnson không tái tranh cử; vụ thảm sát Mỹ Lai</td></tr>
        <tr><td>1969–73</td><td><b>Việt Nam hóa chiến tranh</b> của Nixon rút người Mỹ về nước trong khi ném bom dữ dội hơn, xâm lược Campuchia (1970); <b>Hồ sơ Lầu Năm Góc</b> (1971) cho thấy các quan chức đã đánh lừa công chúng; <b>Hiệp định Paris</b> (tháng 1 năm 1973)</td></tr>
        <tr><td>1975</td><td>Bắc Việt Nam chiếm miền Nam: Sài Gòn thất thủ ngày 30 tháng 4</td></tr>
      </table>
      <p>Khoảng ${k(M.VIET.usDead)} người Mỹ thiệt mạng; số người Việt Nam chết lên tới hàng triệu, cùng hàng trăm nghìn người nữa ở Lào và Campuchia.</p>
      <p><b>Quyền hành pháp.</b> Hai đời tổng thống tiến hành một cuộc chiến không tuyên chiến, và khoảng cách giữa sự lạc quan chính thức với tin tức thực tế, tức “khoảng cách về uy tín”, đã làm chính phủ mất lòng tin. Quốc hội bãi bỏ Nghị quyết Vịnh Bắc Bộ (1971) và thông qua <b>Nghị quyết Quyền hạn Chiến tranh</b> (1973) bất chấp quyền phủ quyết của Nixon: tổng thống phải báo cáo trong vòng 48 giờ và rút quân trong vòng 60 ngày (tối đa 90 ngày) nếu không được Quốc hội chấp thuận.</p>
      <p>Hình vẽ: miền Bắc (xanh) và miền Nam (đỏ) từ năm 1954, con đường mòn, các thành phố bị tấn công trong dịp Tết, mỗi khối đỏ là 50,000 người Mỹ, miền Nam sụp đổ năm 1975, và các con số về quân số ở phía sau.</p>`,
    cam: { target: [ST.viet, 2.0, -1.4], az: 0, el: 46, dist: 54 }, lit: 'usforces', look: {}, scene: 'viet',
    fig: "Việt Nam, 1954–1975",
  },
  {
    kicker: '8.9', title: "Xã hội Vĩ đại", sub: "chủ nghĩa tự do ở đỉnh cao",
    body: `
      <p class="lede">Đến giữa thập niên 1960, chủ nghĩa tự do, được xây dựng trên chủ nghĩa chống cộng ở nước ngoài và niềm tin vững chắc rằng chính phủ có thể giải quyết các vấn đề xã hội trong nước, đạt tới đỉnh cao. <b>Xã hội Vĩ đại</b> của Lyndon Johnson dùng luật pháp và ngân sách liên bang để chấm dứt phân biệt chủng tộc, xóa nghèo và giải quyết các vấn đề xã hội khác.</p>
      <p><b>Nghèo đói giữa thịnh vượng.</b> Cuốn <i>The Other America</i> (1962) của Michael Harrington cho thấy hàng chục triệu người sống trong nghèo đói ở vùng Appalachia, miền Nam nông thôn và các khu nội đô. Năm ${M.POVERTY[0][0]}, ${M.POVERTY[0][1]}% người Mỹ nghèo; trong số những người từ 65 tuổi trở lên, con số này là ${M.POVERTY_OLD[0][1]}%. “Biên giới Mới” của Kennedy đề xuất các chương trình mà Quốc hội phần lớn trì hoãn; sau khi ông bị ám sát, Johnson tuyên bố một “cuộc chiến vô điều kiện chống đói nghèo” (tháng 1 năm 1964) và thắng áp đảo Barry Goldwater (${M.ELECTION64.lbj}–${M.ELECTION64.goldwater} phiếu đại cử tri, ${M.ELECTION64.pct}% số phiếu) cùng với đa số lớn của đảng Dân chủ trong Quốc hội.</p>
      <table class="data">
        <tr><th>lĩnh vực</th><th>luật và chương trình</th></tr>
        <tr><td>nghèo đói</td><td><b>Đạo luật Cơ hội Kinh tế</b> (1964): Job Corps, VISTA, Community Action (“sự tham gia tối đa có thể” của người nghèo), và Head Start (1965); tem phiếu thực phẩm</td></tr>
        <tr><td>y tế</td><td><b>Medicare</b> (bảo hiểm y tế cho người từ 65 tuổi trở lên, thông qua An sinh Xã hội) và <b>Medicaid</b> (cho người nghèo, do các bang quản lý), 1965</td></tr>
        <tr><td>giáo dục</td><td>Đạo luật Giáo dục Tiểu học và Trung học (viện trợ liên bang cho các khu học chánh nghèo) và Đạo luật Giáo dục Đại học (học bổng, khoản vay), 1965</td></tr>
        <tr><td>quyền</td><td>Đạo luật Dân quyền (1964), Đạo luật Quyền Bầu cử (1965), Đạo luật Nhà ở Công bằng (1968)</td></tr>
        <tr><td>đô thị, nghệ thuật, đất đai</td><td>Bộ Nhà ở và Phát triển Đô thị; các Quỹ Quốc gia hỗ trợ Nghệ thuật và Nhân văn; truyền thông công cộng; Đạo luật Vùng Hoang dã; các luật về không khí và nguồn nước</td></tr>
      </table>
      <p><b>Nhập cư.</b> <b>Đạo luật Nhập cư và Quốc tịch năm 1965</b> (Hart–Celler) chấm dứt hệ thống hạn ngạch theo nguồn gốc quốc gia năm 1924, vốn ưu ái Bắc và Tây Âu, và ưu tiên việc đoàn tụ gia đình và kỹ năng. Ngoài dự kiến, đạo luật mở đường cho làn sóng nhập cư lớn từ châu Á và Mỹ Latinh; người tị nạn Cuba (Đạo luật Điều chỉnh Cuba, 1966) và, sau năm 1975, người tị nạn Việt Nam, Lào và Campuchia theo sau.</p>
      <p><b>Kết quả và các nhà phê bình.</b> Tỉ lệ nghèo giảm xuống ${M.point(M.POVERTY, 1973)[1]}% vào năm 1973, và xuống ${M.povertyOldAt(1980).toFixed(1)}% trong nhóm người cao tuổi vào năm 1980, nhờ tăng trưởng và An sinh Xã hội cũng như nhờ các chương trình mới. Những người bảo thủ chỉ trích chi phí và tầm với của quyền lực liên bang; những người cấp tiến cho rằng nó làm quá ít; và Chiến tranh Việt Nam rút cạn tiền bạc và sự chú ý: “súng và bơ” nuôi dưỡng lạm phát.</p>`,
    cam: { target: [ST.great + 0.2, 1.7, 0.2], az: 0, el: 20, dist: 39 }, lit: 'laws', look: {}, scene: 'great',
    fig: "Xã hội Vĩ đại và đói nghèo",
  },
  {
    kicker: '8.10', title: "Phong trào dân quyền của người Mỹ gốc Phi", sub: "thập niên 1960",
    body: `
      <p class="lede">Trong thập niên 1960, các nhà hoạt động, mà người dẫn đầu nổi bật nhất là Martin Luther King Jr., kết hợp các vụ kiện pháp lý, hành động trực tiếp và phản đối bất bạo động để buộc chính phủ liên bang chấm dứt sự phân biệt hợp pháp và bảo vệ quyền bầu cử. Sự kháng cự kéo dài, cùng với tốc độ thay đổi chậm chạp, làm sâu sắc thêm những tranh luận về bất bạo động sau năm 1965.</p>
      <table class="data">
        <tr><th>năm</th><th>chiến dịch</th></tr>
        <tr><td>1960</td><td>bốn sinh viên ngồi biểu tình tại quầy ăn trưa ở <b>Greensboro</b>; các cuộc ngồi biểu tình lan rộng; Ella Baker giúp thành lập <b>Student Nonviolent Coordinating Committee</b> (SNCC)</td></tr>
        <tr><td>1961</td><td><b>Freedom Rides</b> hòa hợp chủng tộc của CORE thử thách lệnh cấm phân biệt trong di chuyển liên bang; những người tham gia bị đánh ở Anniston, Birmingham và Montgomery</td></tr>
        <tr><td>1963</td><td><b>Birmingham</b>: cảnh sát dùng chó và vòi rồng với trẻ em đang tuần hành; “Thư từ nhà tù Birmingham” của King; Medgar Evers bị sát hại; <b>Cuộc tuần hành tiến vào Washington</b> (khoảng ${k(M.MARCH63.crowd)} người), “I Have a Dream”; bốn bé gái thiệt mạng trong vụ đánh bom nhà thờ</td></tr>
        <tr><td>1964</td><td><b>Freedom Summer</b> đăng ký cử tri ở Mississippi; ba người hoạt động bị sát hại; Fannie Lou Hamer và Mississippi Freedom Democratic Party thách thức đại hội của đảng</td></tr>
        <tr><td>1965</td><td><b>Selma</b>: cảnh sát bang đánh những người tuần hành trên cầu Edmund Pettus (“Chủ nhật Đẫm máu”); cuộc tuần hành tới Montgomery</td></tr>
      </table>
      <p><b>Phản ứng của liên bang.</b> <b>Đạo luật Dân quyền năm 1964</b> (được thông qua bất chấp cuộc cản trở bằng kéo dài tranh luận của miền Nam, biểu quyết chấm dứt tranh luận ${M.CRA64.cloture.join('–')}) cấm phân biệt ở nơi công cộng và cấm phân biệt đối xử trong việc làm theo chủng tộc, màu da, tôn giáo, giới tính hoặc nguồn gốc quốc gia (Điều VII, do EEOC thực thi). <b>Tu chính án thứ Hai mươi tư</b> (1964) chấm dứt thuế đầu phiếu trong các cuộc bầu cử liên bang. <b>Đạo luật Quyền Bầu cử năm 1965</b> đình chỉ các bài kiểm tra đọc viết và cử các viên chức liên bang tới những nơi có chưa đến một nửa số người trưởng thành đã đăng ký hoặc đi bầu, đồng thời yêu cầu các nơi đó phải được Washington cho phép trước khi thay đổi quy định bầu cử.</p>
      <table class="data">
        <tr><th>đăng ký của người không phải da trắng</th>${Object.keys(M.REG).map(st => `<th>${st}</th>`).join('')}</tr>
        <tr><td>trước (1962–64)</td>${Object.keys(M.REG).map(st => `<td>${reg(st)[0]}%</td>`).join('')}</tr>
        <tr><td>sau (1966–67)</td>${Object.keys(M.REG).map(st => `<td>${reg(st)[1]}%</td>`).join('')}</tr>
      </table>
      <p class="note">U.S. Commission on Civil Rights, <i>Political Participation</i> (1968).</p>
      <p><b>Các tòa án.</b> Tòa án Warren mở rộng các quyền và tự do: <i>Bailey v. Patterson</i> (1962, giao thông bị phân biệt), <i>Gideon v. Wainwright</i> (1963, luật sư cho người nghèo), <i>Heart of Atlanta Motel</i> (1964, giữ nguyên Đạo luật Dân quyền), <i>Miranda v. Arizona</i> (1966), <i>Loving v. Virginia</i> (1967, hôn nhân khác chủng tộc), <i>Jones v. Mayer</i> (1968, nhà ở). Thurgood Marshall vào Tòa án Tối cao năm 1967.</p>
      <p><b>Các cuộc tranh luận.</b> <b>Malcolm X</b> bác bỏ hòa hợp chủng tộc và bất bạo động, ủng hộ tự vệ và niềm tự hào của người da đen (bị sát hại năm 1965); “<b>Quyền lực Da đen</b>” (Black Power) của Stokely Carmichael (1966) và <b>Đảng Báo Đen</b> (1966) hướng tới tự lực và quyền kiểm soát cộng đồng. Bạo loạn ở Watts (1965), Detroit (1967) và hàng trăm thành phố khác theo sau; <b>Ủy ban Kerner</b> (1968) cảnh báo nước Mỹ đang “tiến tới hai xã hội, một đen, một trắng”. King, khi chuyển sang vấn đề nghèo đói với Chiến dịch Người nghèo, bị ám sát ngày 4 tháng 4 năm 1968.</p>`,
    cam: { target: [ST.na + 3, 2.0, -2.6], az: 0, el: 38, dist: 40 }, lit: 'registration', look: { vote: 1 }, scene: 'vote',
    fig: "Quyền bầu cử ở miền Nam, 1960–1968",
  },
  {
    kicker: '8.11', title: "Phong trào dân quyền được mở rộng", sub: "phụ nữ, người Latinh, người da đỏ Mỹ, người Mỹ gốc Á, người Mỹ đồng tính",
    body: `
      <p class="lede">Phong trào của người Mỹ gốc Phi trở thành hình mẫu. Các nhà nữ quyền, người Latinh, người da đỏ Mỹ, người Mỹ gốc Á và các nhà hoạt động đồng tính nam, đồng tính nữ đã vay mượn các chiến lược của phong trào này để đòi bình đẳng về pháp lý, kinh tế và xã hội, cùng sự bù đắp cho những bất công trong quá khứ.</p>
      <table class="data">
        <tr><th>phong trào</th><th>con người, nhóm và thành quả</th></tr>
        <tr><td><b>phụ nữ</b></td><td>Betty Friedan, <i>The Feminine Mystique</i> (1963), về “vấn đề không có tên”; Đạo luật Trả lương Bình đẳng (1963); chữ “giới tính” trong Điều VII (1964); <b>National Organization for Women</b> (1966, Friedan, Pauli Murray); phong trào giải phóng phụ nữ (biểu tình tại cuộc thi Hoa hậu Mỹ, 1968); Gloria Steinem và Dorothy Pitman Hughes; Shirley Chisholm, phụ nữ da đen đầu tiên trong Quốc hội (1968) và là ứng cử viên tổng thống (1972); <b>Title IX</b> (1972); ERA được gửi tới các bang (1972); <i>Roe v. Wade</i> (1973)</td></tr>
        <tr><td><b>người Latinh</b></td><td>César Chávez, Dolores Huerta và Larry Itliong: <b>United Farm Workers</b> và cuộc đình công, tẩy chay nho ở Delano (1965–70); phong trào Chicano: Brown Berets, các cuộc bãi khóa ở East Los Angeles (1968), Chicano Moratorium chống chiến tranh (1970), đảng La Raza Unida; MALDEF (1968); Young Lords (người Puerto Rico); Đạo luật Giáo dục Song ngữ (1968)</td></tr>
        <tr><td><b>người da đỏ Mỹ</b></td><td>chống việc “chấm dứt” tư cách của các bộ lạc: National Indian Youth Council (1961, Clyde Warrior); <b>American Indian Movement</b> (1968); <b>Alcatraz</b> bị chiếm đóng 1969–71; Trail of Broken Treaties (1972); <b>Wounded Knee</b> (1973); Đạo luật Tự quyết và Hỗ trợ Giáo dục của người da đỏ (1975)</td></tr>
        <tr><td><b>người Mỹ gốc Á</b></td><td>thuật ngữ “Asian American” (Yuji Ichioka và Emma Gee, 1968); cuộc bãi khóa ở San Francisco State (1968–69) giành được trường đại học đầu tiên về nghiên cứu sắc tộc; Yuri Kochiyama; chiến dịch đòi bồi thường cho việc giam giữ thời chiến (Sắc lệnh hành pháp 9066 chính thức bị bãi bỏ, 1976)</td></tr>
        <tr><td><b>đồng tính nam và nữ</b></td><td>Frank Kameny, bị sa thải khỏi chính phủ, biểu tình đòi đối xử bình đẳng (1965); cuộc nổi dậy <b>Stonewall</b> ở New York (tháng 6 năm 1969), với Marsha P. Johnson và Sylvia Rivera; Gay Liberation Front; các bác sĩ tâm thần ngừng coi đồng tính là bệnh (1973); Harvey Milk đắc cử ở San Francisco (1977)</td></tr>
      </table>
      <p><b>Chuẩn mực tình dục.</b> Các nhà nữ quyền trong phong trào phản văn hóa bác bỏ các giá trị của cha mẹ và thúc đẩy những thay đổi trong chuẩn mực tình dục, nhờ thuốc tránh thai (1960) và vụ <i>Griswold v. Connecticut</i> (1965).</p>
      <p><b>Tính liên tục và giới hạn.</b> Mỗi phong trào giành được luật và phán quyết của tòa án nhanh hơn việc thay đổi thu nhập, trường học hay khu dân cư, và mỗi phong trào đều chia rẽ giữa phe ôn hòa và phe cấp tiến, như phong trào của người Mỹ gốc Phi đã từng.</p>
      <p>Hình vẽ đặt các phong trào cạnh nhau như những làn trên một trục thời gian, cuộc đấu tranh tự do của người Mỹ gốc Phi (màu đậm) ở đầu tiên.</p>`,
    cam: { target: [ST.expand - 3.2, 0.2, -0.4], az: 0, el: 52, dist: 64 }, lit: 'women', look: {}, scene: 'expand',
    fig: "Các phong trào, 1960–1980",
  },
  {
    kicker: '8.12', title: "Văn hóa thanh niên thập niên 1960", sub: "Phe Tả Mới, phong trào phản chiến và phản văn hóa",
    body: `
      <p class="lede">Thế hệ baby boom trưởng thành vào thập niên 1960. Nhiều người trẻ bác bỏ các giá trị chính trị, xã hội và kinh tế của cha mẹ; Chiến tranh Việt Nam biến sự bất đồng của họ thành phong trào phản chiến lớn nhất trong lịch sử nước Mỹ.</p>
      <p><b>Phe Tả Mới.</b> <b>Tuyên ngôn Port Huron</b> (1962, chủ yếu do Tom Hayden viết) của Students for a Democratic Society kêu gọi “dân chủ có sự tham gia”. <b>Phong trào Tự do Ngôn luận</b> ở Berkeley (1964, Mario Savio) phản đối những hạn chế đối với hoạt động chính trị trong khuôn viên trường. Các nhóm cánh tả cũng bác bỏ chính chủ nghĩa tự do, lập luận rằng các nhà lãnh đạo tự do làm quá ít để thay đổi bất bình đẳng chủng tộc và kinh tế trong nước và theo đuổi những chính sách phi đạo đức ở nước ngoài.</p>
      <p><b>Phong trào phản chiến.</b> Chính sách đối ngoại chống cộng trước Việt Nam gặp rất ít sự phản đối. Khi chiến tranh leo thang, phản đối cũng leo thang: các buổi thảo luận (teach-in, 1965), đốt thẻ nhập ngũ, việc võ sĩ quyền Anh Muhammad Ali từ chối nhập ngũ (1967), Cuộc tuần hành tới Lầu Năm Góc (tháng 10 năm 1967), các cuộc đụng độ tại đại hội đảng Dân chủ ở Chicago (1968), cuộc Moratorium toàn quốc (tháng 10 năm 1969). Biểu tình đôi khi kết thúc trong bạo lực: lính Vệ binh Quốc gia Ohio đã bắn chết ${M.KENT.killed} sinh viên tại <b>Kent State</b> (4 tháng 5 năm 1970) và cảnh sát bắn chết ${M.JACKSON.killed} người tại Jackson State. <b>Tu chính án thứ Hai mươi sáu</b> (1971) hạ độ tuổi bầu cử xuống 18: đủ tuổi để nhập ngũ thì đủ tuổi để bỏ phiếu.</p>
      <table class="data">
        <tr><th>Gallup</th>${M.MISTAKE.filter((_, i) => i % 2 === 0 || i === M.MISTAKE.length - 1).map(([t]) => `<th>${M.monthOf(t)}</th>`).join('')}</tr>
        <tr><td>“một sai lầm”</td>${M.MISTAKE.filter((_, i) => i % 2 === 0 || i === M.MISTAKE.length - 1).map(([, v]) => `<td>${v}%</td>`).join('')}</tr>
      </table>
      <p class="note">“Xét những diễn biến kể từ khi chúng ta tham gia chiến sự ở Việt Nam, ông/bà có cho rằng Hoa Kỳ đã sai lầm khi đưa quân sang chiến đấu ở Việt Nam không?”</p>
      <p><b>Phong trào phản văn hóa.</b> Những người hippie, âm nhạc của Bob Dylan, Joan Baez và Beatles, “Mùa hè Tình yêu” (1967) và <b>Woodstock</b> (1969) bác bỏ chủ nghĩa tiêu dùng, sự tuân thủ và sự kiềm chế tình dục; ma túy, các công xã và tôn giáo phương Đông lan rộng. Phong trào phản văn hóa làm cho đời sống Mỹ thoải mái hơn (trong cách ăn mặc, lời nói và cách cư xử) và thay đổi chuẩn mực tình dục bền lâu hơn mức chính trị của nó thay đổi chính sách.</p>
      <p><b>Không phải tất cả thanh niên.</b> Young Americans for Freedom (Tuyên bố Sharon, 1960) tổ chức sinh viên bảo thủ, và hàng triệu thanh niên Mỹ thuộc tầng lớp lao động đã phục vụ ở Việt Nam. Nixon kêu gọi “đa số thầm lặng” (1969) chống lại những người biểu tình.</p>
      <p>Hình vẽ khảo sát một trăm người Mỹ trước Lầu Năm Góc: mỗi hình người màu đỏ nói rằng cuộc chiến là một sai lầm.</p>`,
    cam: { target: [ST.youth + 0.3, 1.3, 1.0], az: 0, el: 30, dist: 37 }, lit: 'poll', look: {}, scene: 'youth',
    fig: "Việt Nam có phải là một sai lầm? 1965–1971",
  },
  {
    kicker: '8.13', title: "Môi trường và tài nguyên thiên nhiên", sub: '1968–1980',
    body: `
      <p class="lede">Những thảm họa ô nhiễm và một phong trào bảo vệ môi trường ngày càng lớn đã khiến Quốc hội và tổng thống xây dựng khung pháp luật môi trường hiện đại chỉ trong vài năm quanh năm 1970, trong khi các cuộc khủng hoảng dầu mỏ ở Trung Đông cho thấy Hoa Kỳ phụ thuộc nhiều đến mức nào vào năng lượng nhập khẩu.</p>
      <p><b>Phong trào.</b> Cuốn <i>Silent Spring</i> (1962) của Rachel Carson cho thấy DDT đã đầu độc chim chóc và chuỗi thức ăn như thế nào. Vụ tràn dầu ngoài khơi Santa Barbara (tháng 1 năm 1969) và việc sông Cuyahoga ở Cleveland, phủ đầy dầu, bốc cháy (tháng 6 năm 1969) khiến ô nhiễm trở nên rõ ràng. Trong <b>Ngày Trái Đất</b> đầu tiên, 22 tháng 4 năm 1970, khoảng ${M.EARTHDAY.people} triệu người Mỹ đã tham gia.</p>
      <table class="data">
        <tr><th>năm</th><th>luật hoặc cơ quan</th></tr>
        <tr><td>1970</td><td><b>Đạo luật Chính sách Môi trường Quốc gia</b> (ký ngày 1 tháng 1): báo cáo đánh giá tác động môi trường cho các dự án liên bang</td></tr>
        <tr><td>1970</td><td><b>Cơ quan Bảo vệ Môi trường</b> (EPA), được thành lập theo kế hoạch tái cơ cấu của Nixon (bắt đầu hoạt động ngày 2 tháng 12); <b>Đạo luật Không khí Sạch</b> năm 1970</td></tr>
        <tr><td>1972</td><td>Đạo luật Nước Sạch; EPA cấm hầu hết các cách sử dụng DDT</td></tr>
        <tr><td>1973</td><td><b>Đạo luật Các loài Nguy cấp</b></td></tr>
        <tr><td>1980</td><td>Superfund, sau vụ chất thải độc hại ở <b>Love Canal</b>, New York (1978)</td></tr>
      </table>
      <p>Tai nạn hạt nhân ở <b>Three Mile Island</b> (tháng 3 năm 1979) khiến nhiều người Mỹ quay lưng với điện hạt nhân.</p>
      <p><b>Dầu mỏ và Trung Đông.</b> Hệ tư tưởng (ngăn chặn ảnh hưởng của Liên Xô), các cam kết quân sự (ủng hộ Israel, quốc vương Iran) và kinh tế (dầu mỏ) định hình chính sách của Mỹ trong khu vực. Khi Mỹ tiếp tế cho Israel trong cuộc chiến tháng 10 năm 1973, các nước sản xuất dầu Ả Rập cấm vận Hoa Kỳ (tháng 10 năm 1973 – tháng 3 năm 1974): giá niêm yết của dầu Ả Rập tăng từ $${M.OIL[3][1].toFixed(2)} một thùng năm 1973 lên $${M.OIL[4][1].toFixed(2)} năm 1974 (trung bình hằng năm). Cách mạng Iran (1979) mang lại cú sốc thứ hai: $${M.OIL[10][1].toFixed(2)} vào năm 1980. Người Mỹ xếp hàng chờ mua xăng; lạm phát và thất nghiệp cùng tăng.</p>
      <p><b>Chính sách năng lượng.</b> Washington cố xây dựng một chính sách năng lượng quốc gia: giới hạn tốc độ 55 dặm một giờ (1974), Kho Dầu mỏ Chiến lược và các tiêu chuẩn tiết kiệm nhiên liệu cho ô tô (1975), <b>Bộ Năng lượng</b> (1977), và những lời kêu gọi của Carter về tiết kiệm và các nguồn mới.</p>
      <p class="note">Dầu: giá niêm yết của Arabian Light, trung bình hằng năm (Energy Institute Statistical Review).</p>`,
    cam: { target: [ST.env + 0.4, 1.6, 0.6], az: 0, el: 26, dist: 35 }, lit: 'smoke', look: {}, scene: 'env',
    fig: "Ô nhiễm, phản đối và dầu mỏ, 1960–1980",
  },
  {
    kicker: '8.14', title: "Xã hội đang chuyển mình", sub: "chủ nghĩa bảo thủ, sự mất lòng tin và các cuộc chiến văn hóa",
    body: `
      <p class="lede">Đến thập niên 1970, sự đồng thuận theo chủ nghĩa tự do bị tấn công từ phía cánh hữu, niềm tin của người Mỹ rằng chính phủ có thể giải quyết vấn đề đã sụp đổ, và những người bảo thủ cùng người tự do xung đột về chủng tộc, giới tính, tôn giáo và quyền lực của Washington.</p>
      <p><b>Chủ nghĩa bảo thủ trỗi dậy.</b> Trong thập niên 1960, những người bảo thủ thách thức các luật và phán quyết tòa án theo hướng tự do, sự suy đồi đạo đức mà họ cảm nhận, và một chính sách đối ngoại mà họ cho là quá mềm yếu. Tạp chí <i>National Review</i> (1955) của William F. Buckley và Young Americans for Freedom (1960) mang lại cho phong trào những ý tưởng và những người tổ chức. Barry Goldwater thua năm 1964 nhưng giành được vùng Deep South; Ronald Reagan thắng chức thống đốc California (1966); George Wallace (1968) cùng “đa số thầm lặng” và “luật pháp và trật tự” của Nixon kéo những người da trắng miền Nam và công nhân miền Bắc rời khỏi đảng Dân chủ.</p>
      <p><b>Mất lòng tin.</b> Khó khăn kinh tế, bê bối chính trị và các cuộc khủng hoảng đối ngoại làm xói mòn niềm tin. Tỉ lệ tin chính quyền Washington “luôn luôn” hoặc “hầu hết thời gian” giảm từ ${M.TRUST[1][1]}% (${M.TRUST[1][0]}) xuống ${M.TRUST[9][1]}% (${M.TRUST[9][0]}).</p>
      <table class="data">
        <tr><th>khó khăn</th><th>sự kiện</th></tr>
        <tr><td>bê bối</td><td><b>Watergate</b>: vụ đột nhập vào Ủy ban Quốc gia đảng Dân chủ (tháng 6 năm 1972), việc che giấu, các cuộn băng, <i>United States v. Nixon</i> (1974); Nixon từ chức ngày 9 tháng 8 năm 1974; Ford ân xá cho ông</td></tr>
        <tr><td>kinh tế</td><td><b>lạm phát đình trệ</b> (stagflation): lạm phát ${M.STAG.infl[1974]}% (1974) và ${M.STAG.infl[1980]}% (1980) cùng với thất nghiệp ${M.STAG.unemp[1975]}% (1975); Nixon cắt mối liên hệ giữa đô la và vàng (1971); các nhà máy đóng cửa khắp “Vành đai Rỉ sét”</td></tr>
        <tr><td>khủng hoảng đối ngoại</td><td>sự sụp đổ của Sài Gòn (1975); Cách mạng Iran; ${M.HOSTAGE.held} người Mỹ bị bắt làm con tin trong ${M.HOSTAGE.days} ngày (1979–81); cuộc xâm lược Afghanistan của Liên Xô</td></tr>
      </table>
      <p>Carter, được bầu năm 1976 với tư cách người ngoài cuộc, đã nói năm 1979 về một “cuộc khủng hoảng niềm tin”. Quốc hội kiềm chế quyền lực của tổng thống và các cơ quan tình báo (Nghị quyết Quyền hạn Chiến tranh, Ủy ban Church).</p>
      <p><b>Các cuộc chiến văn hóa.</b> <b>Tu chính án Quyền Bình đẳng</b> (ERA) được Quốc hội thông qua năm 1972 và giành được ${M.eraCount(1980)} trong số ${M.ERA.need} bang cần thiết; chiến dịch STOP ERA của Phyllis Schlafly lập luận rằng nó đe dọa những người nội trợ và gia đình, và năm bang đã bỏ phiếu thu hồi. Việc đưa học sinh đi xe buýt để xóa bỏ phân biệt trường học, <i>Roe v. Wade</i>, chính sách ưu tiên (<i>Regents v. Bakke</i>, 1978: loại bỏ hạn ngạch, cho phép xét chủng tộc như một yếu tố) , chiến dịch của Anita Bryant chống một sắc lệnh về quyền của người đồng tính ở Miami (1977) và cuộc nổi dậy về thuế ở California (Đề xuất 13, 1978) đều chia rẽ người Mỹ.</p>
      <p><b>Tôn giáo.</b> Các nhà thờ Tin Lành phát triển nhanh chóng, và các thành viên của họ bước vào chính trị: các nhà truyền giáo truyền hình như Pat Robertson, tổ chức Focus on the Family (1977) của James Dobson, và <b>Moral Majority</b> (1979) của Jerry Falwell cùng gia nhập “Cánh Hữu Mới”, lực lượng sẽ giúp bầu Ronald Reagan năm 1980.</p>
      <p>Hình vẽ: các bang đã phê chuẩn ERA (đỏ) và các bang đã cố thu hồi (xanh); phía sau là mức độ tin tưởng vào chính phủ.</p>`,
    cam: { target: [ST.na - 1, 2.2, -2.6], az: 0, el: 40, dist: 64 }, lit: 'ratified', look: { era: 1 }, scene: 'era',
    fig: "ERA và niềm tin vào chính phủ, 1972–1980",
  },
  {
    kicker: '8.15', title: "Tính liên tục và thay đổi trong Giai đoạn 8", sub: "1945–1980 trên một dải",
    body: `
      <p class="lede">Kĩ năng mà chủ đề này đòi hỏi là tính liên tục và thay đổi: cân nhắc xem nước Mỹ năm 1980 khác nước Mỹ năm 1945 đến mức nào, và điều gì vẫn giữ nguyên.</p>
      <table class="data">
        <tr><th>chủ đề</th><th>thay đổi</th><th>liên tục</th></tr>
        <tr><td>nước Mỹ trên thế giới</td><td>từ một cường quốc miễn cưỡng thành lãnh đạo của một hệ thống liên minh toàn cầu với căn cứ, viện trợ và vũ khí hạt nhân khắp nơi; Việt Nam, rồi hòa hoãn, rồi cạnh tranh trở lại</td><td>ngăn chặn Liên Xô từ Truman đến Carter; ủng hộ các chính phủ chống cộng bất kể thành tích dân chủ của họ</td></tr>
        <tr><td>chính trị và quyền lực</td><td>chủ nghĩa tự do đạt đỉnh trong Xã hội Vĩ đại, rồi tan rã; niềm tin vào chính phủ sụp đổ; một liên minh bảo thủ hình thành</td><td>cốt lõi của New Deal (An sinh Xã hội, một nền kinh tế được điều tiết) tồn tại dưới cả hai đảng; các cuộc tranh luận về quyền lực liên bang và quyền tự do dân sự xuyên suốt giai đoạn</td></tr>
        <tr><td>quyền</td><td>phân biệt chủng tộc hợp pháp chấm dứt; quyền bầu cử được thực thi; phụ nữ, người Latinh, người da đỏ Mỹ, người Mỹ gốc Á và người Mỹ đồng tính tổ chức lại</td><td>khoảng cách kinh tế, các khu dân cư và trường học bị tách biệt, và sự kháng cự thay đổi vẫn tiếp diễn</td></tr>
        <tr><td>kinh tế và di cư</td><td>thời kỳ bùng nổ dài hậu chiến, rồi lạm phát đình trệ; vùng ngoại ô và Sun Belt phát triển; làn sóng nhập cư mới từ châu Á và Mỹ Latinh sau năm 1965</td><td>Mỹ vẫn là nền kinh tế lớn nhất; các thành phố và Vành đai Rỉ sét suy giảm trong khi bất bình đẳng giữa chúng và vùng ngoại ô vẫn tồn tại</td></tr>
        <tr><td>văn hóa</td><td>truyền hình tạo ra một nền văn hóa đại chúng; văn hóa thanh niên, phong trào phản văn hóa và cách mạng tình dục thách thức nó</td><td>tôn giáo vẫn giữ vai trò trung tâm, và sự phát triển của phái Tin Lành đã đưa nó hướng về chính trị</td></tr>
      </table>
      <p><b>Lập luận.</b> Một bài luận mạnh nêu một nhận định về <i>mức độ</i> thay đổi, chứng minh bằng bằng chứng cụ thể (luật, vụ án, số liệu), và đưa ra điều kiện giới hạn: chẳng hạn, rằng cuộc cách mạng dân quyền thay đổi luật pháp nhiều hơn là thay đổi đời sống kinh tế, hoặc rằng chính sách đối ngoại thời Chiến tranh Lạnh thay đổi về phương pháp (từ trả đũa ồ ạt đến phản ứng linh hoạt đến hòa hoãn) nhiều hơn về mục tiêu. Bài luận cũng kết nối giữa các giai đoạn: so sánh Nỗi sợ Đỏ với giai đoạn 1919–20, Xã hội Vĩ đại với New Deal, các phong trào thập niên 1960 với thời Tái thiết và với Chủ nghĩa Cấp tiến, chủ nghĩa bảo thủ năm 1980 với thập niên 1920.</p>
      <p>Hình vẽ trình bày giai đoạn này: các tổng thống, hai cuộc chiến nóng, và những bước ngoặt mà các câu hỏi của giai đoạn này liên tục quay lại.</p>`,
    cam: { target: [ST.synth - 1.6, 0.8, 0.8], az: 0, el: 34, dist: 52 }, lit: 'changes', look: {}, scene: 'synth',
    fig: "Giai đoạn 8 trên một dải",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const Y = (scene, s) => M.yearOf(scene, s);
const none = () => [];
export const PLATES = {
  worldmap: { text: "Thế giới giai đoạn 1945–1980. Số quốc gia độc lập tăng gần gấp đôi khi các đế quốc châu Âu ở châu Á và châu Phi tan rã, và cả hai siêu cường đều lôi kéo các quốc gia mới.", facts: s => [['year', `${yr(Y('world', s))}`]] },
  nato: { text: "Tổ chức Hiệp ước Bắc Đại Tây Dương (1949) và các đồng minh theo hiệp ước khác của Hoa Kỳ: ANZUS, Philippines, Nhật Bản, Hàn Quốc, SEATO, Đài Loan. An ninh tập thể là cốt lõi của chính sách ngăn chặn.", facts: () => [["NATO được thành lập", "4 tháng 4 năm 1949, 12 thành viên"], ['joined', "Hy Lạp và Thổ Nhĩ Kỳ 1952, Tây Đức 1955"]] },
  bloc: { text: "Liên Xô và các nước cộng sản. Quân đội Liên Xô dựng nên các chính phủ cộng sản khắp Đông Âu đến năm 1948; Trung Quốc trở thành nước cộng sản năm 1949; Hiệp ước Warsaw (1955) đáp lại NATO.", facts: () => [["Hiệp ước Warsaw", "14 tháng 5 năm 1955"], ['China', "Cộng hòa Nhân dân, 1 tháng 10 năm 1949"], ['Cuba', "liên minh với Liên Xô từ 1961"]] },
  nonaligned: { text: "Các quốc gia từ chối gia nhập cả hai khối. Nam Tư, bị khai trừ khỏi khối Xô viết năm 1948, cùng với Ấn Độ, Ai Cập, Indonesia và Ghana dẫn đầu phong trào không liên kết (Belgrade, 1961).", facts: none },
  detente: { text: "Hòa hoãn (détente): sự nới lỏng căng thẳng dưới thời Nixon, Ford và Carter. Nixon thăm Bắc Kinh (tháng 2 năm 1972) và Moscow (tháng 5 năm 1972), nơi ông ký hiệp ước vũ khí SALT I; ba mươi lăm quốc gia ký Định ước Helsinki (1975). Giai đoạn này kết thúc với cuộc xâm lược Afghanistan của Liên Xô vào tháng 12 năm 1979.", facts: () => [["SALT I", "26 tháng 5 năm 1972"], ['ended', "tháng 12 năm 1979"]] },
  hot: { text: "Các điểm nóng: nơi Chiến tranh Lạnh trở thành chiến tranh nóng, hoặc suýt như vậy, thường thông qua các cuộc chiến, đảo chính và khủng hoảng của các nước khác.", facts: s => [['now', M.latest(M.HOT.map(h => [h[0], h[1]]), Y('world', s), '—')]] },
  eumap: { text: "Châu Âu sau chiến tranh: nước Đức bị chia thành các vùng chiếm đóng, và từ năm 1949 thành hai nhà nước; quyền lực Xô viết kéo dài từ Baltic đến Balkan.", facts: s => [['date', M.monthOf(Y('europe', s))], ['now', M.latest(M.EUROPE_STEPS, Y('europe', s))]] },
  nato2: { text: "NATO ở châu Âu: Anh, Pháp, các nước Benelux, Ý, Na Uy, Đan Mạch, Bồ Đào Nha (cùng với Iceland, Mỹ và Canada); Hy Lạp và Thổ Nhĩ Kỳ năm 1952; Tây Đức, được tái vũ trang, năm 1955.", facts: () => [['founded', "4 tháng 4 năm 1949"], ["Điều 5", "một cuộc tấn công vũ trang vào một thành viên là tấn công vào tất cả"]] },
  east: { text: "Khối Xô viết: Liên Xô và các nước vệ tinh nơi các đảng cộng sản, được Hồng quân hậu thuẫn, nắm quyền đến năm 1948. Hiệp ước Warsaw (1955) ràng buộc họ trong một liên minh quân sự.", facts: () => [["Tiệp Khắc", "đảo chính cộng sản, tháng 2 năm 1948"], ['East Germany', "thành lập 7 tháng 10 năm 1949"], ["Hiệp ước Warsaw", "14 tháng 5 năm 1955"]] },
  yugo: { text: "Nam Tư: cộng sản dưới thời Tito, nhưng độc lập với Moscow; bị khai trừ khỏi khối Xô viết vào tháng 6 năm 1948, nước này nhận viện trợ của Mỹ và dẫn đầu phong trào không liên kết.", facts: none },
  curtain: { text: "Bức màn Sắt: đường biên được củng cố giữa khối Xô viết và phương Tây. Churchill đặt tên cho nó tại Fulton, Missouri, ngày 5 tháng 3 năm 1946.", facts: none },
  marshall: { text: "Kế hoạch Marshall (Chương trình Phục hồi Châu Âu), tháng 4 năm 1948 – tháng 6 năm 1952: các khoản viện trợ không hoàn lại và cho vay để tái thiết nền kinh tế Tây Âu, mở thị trường cho hàng hóa Mỹ và làm suy yếu các đảng cộng sản. Mỗi thùng hàng là $100 triệu.", facts: s => [["đã chi cho đến nay", `$${(M.MARSHALL_TOTAL / 1000 * M.marshallSpent(Y('europe', s))).toFixed(1)} tỉ`], ['largest', `Anh $${k(M.MARSHALL.aid['United Kingdom'])} triệu, Pháp $${k(M.MARSHALL.aid.France)} triệu`], ['total', `$${k(M.MARSHALL_TOTAL)} triệu`]] },
  truman: { text: "Học thuyết Truman (12 tháng 3 năm 1947): “chính sách của Hoa Kỳ phải là hỗ trợ các dân tộc tự do đang chống lại những âm mưu thống trị bằng vũ lực của thiểu số có vũ trang hoặc bằng sức ép từ bên ngoài.” Quốc hội bỏ phiếu chi $400 triệu cho Hy Lạp và Thổ Nhĩ Kỳ.", facts: () => [["Hy Lạp", `$${M.TRUMAN.greece} triệu`], ["Thổ Nhĩ Kỳ", `$${M.TRUMAN.turkey} triệu`]] },
  airlift: { text: "Cầu hàng không Berlin: khi Liên Xô cắt các tuyến đường bộ, đường sắt và đường thủy vào Tây Berlin, máy bay Mỹ và Anh đã chở lương thực và than đến theo ba hành lang không phận suốt hơn một năm. Stalin dỡ bỏ cuộc phong tỏa vào tháng 5 năm 1949.", facts: s => [["số tấn đã chuyển", `${M.airTons(Y('europe', s)).toFixed(2)} million`], ['total', `${M.BERLIN.tons} triệu tấn, khoảng ${k(M.BERLIN.flights)} chuyến bay`]] },
  un: { text: "Hàn Quốc và Bộ chỉ huy Liên Hợp Quốc. Hội đồng Bảo an (Liên Xô đang tẩy chay) kêu gọi các thành viên đẩy lùi cuộc xâm lược; Mỹ cung cấp phần lớn quân, dưới quyền MacArthur rồi Ridgway.", facts: s => [['date', M.monthOf(Y('europe', s))], ['now', M.latest(M.KOREA_STEPS, Y('europe', s))]] },
  kpa: { text: "Triều Tiên (Kim Il Sung), với sự chấp thuận của Stalin, xâm lược ngày 25 tháng 6 năm 1950. Trung Quốc đưa hàng trăm nghìn “quân tình nguyện” qua sông Áp Lục vào tháng 10 năm 1950 khi lực lượng Liên Hợp Quốc tiến gần biên giới nước này.", facts: () => [['invasion', "25 tháng 6 năm 1950"], ["Trung Quốc tham chiến", "tháng 10 năm 1950"]] },
  parallel: { text: "Vĩ tuyến 38 chia các vùng chiếm đóng của Liên Xô và Mỹ ở Triều Tiên năm 1945. Đường đình chiến ngày 27 tháng 7 năm 1953 chạy gần đó, với một khu phi quân sự.", facts: () => [['armistice', "27 tháng 7 năm 1953, Panmunjom"]] },
  kplaces: { text: "Chiến tranh Triều Tiên: ba năm chiến tranh để rồi trở lại đường biên ban đầu. Khoảng 36,574 người Mỹ thiệt mạng tại chiến trường; số người Triều Tiên và Trung Quốc chết lên tới hàng triệu.", facts: () => [["người Mỹ thiệt mạng (chiến trường)", k(M.KOREA.usDead)], ["trong số đó chết trong chiến đấu", k(M.KOREA.usBattle)]] },
  inchon: { text: "Cuộc đổ bộ lên Inchon (15 tháng 9 năm 1950): cuộc tấn công đổ bộ của MacArthur vào sau phòng tuyến quân Triều Tiên, cắt đứt đường lui của họ và dẫn đến việc chiếm lại Seoul.", facts: none },
  dais: { text: "Các ủy ban của Quốc hội tiến hành cuộc săn lùng công khai: HUAC ở Hạ viện (thành lập 1938), và ở Thượng viện là Tiểu ban Điều tra Thường trực của McCarthy. Các nhân chứng bị ép phải “khai tên người khác”.", facts: s => [['date', M.monthOf(Y('red', s))], ['now', M.latest(M.RED, Y('red', s))]] },
  mccarthy: { text: "Joseph McCarthy, thượng nghị sĩ Cộng hòa bang Wisconsin, đưa ra những cáo buộc liều lĩnh và không có bằng chứng từ năm 1950 đến 1954. Các phiên điều trần Army–McCarthy được truyền hình đã phơi bày phương pháp của ông, và Thượng viện khiển trách ông ngày 2 tháng 12 năm 1954.", facts: () => [["biểu quyết khiển trách", `${M.CENSURE.yes}–${M.CENSURE.no}`], ['died', '1957']] },
  witness: { text: "Một nhân chứng. Có người hợp tác và khai tên người khác; có người viện dẫn Tu chính án thứ Năm và mất việc; Hollywood Ten viện dẫn Tu chính án thứ Nhất và đi tù vì khinh thường Quốc hội.", facts: none },
  tv: { text: "Truyền hình đưa các phiên điều trần Army–McCarthy (22 tháng 4 – 17 tháng 6 năm 1954) vào hàng triệu gia đình, và cùng với đó là thói bắt nạt của McCarthy.", facts: () => [["ngày điều trần", `${M.HEARINGS.days}`]] },
  named: { text: "Những người bị buộc tội: nhân viên liên bang bị xem xét theo chương trình kiểm tra lòng trung thành, giáo viên, nhà văn, diễn viên và đoàn viên công đoàn, cùng những người đồng tính nam và nữ bị thanh trừng trong Lavender Scare. Chỉ riêng lời buộc tội cũng có thể chấm dứt một sự nghiệp.", facts: s => [['date', M.monthOf(Y('red', s))]] },
  namap: { text: "Hoa Kỳ và các nước láng giềng, từng bang một.", facts: none },
  sunbelt: { text: "Các bang Sun Belt tăng trưởng nhanh nhất: công nghiệp quốc phòng, căn cứ quân sự, máy điều hòa, người về hưu và đất rẻ. Chiều cao thể hiện mức tăng trưởng của mỗi bang từ năm 1950.", facts: () => M.SUNBELT.map(st => [st, `${M.POP[st][0].toFixed(2)} → ${M.POP[st][1].toFixed(2)} triệu (+${pct(M.POP[st][1], M.POP[st][0])}%)`]) },
  rustbelt: { text: "Các bang công nghiệp lâu đời ở Đông Bắc và Trung Tây tăng trưởng chậm, và từ thập niên 1970 mất đi các nhà máy: Vành đai Rỉ sét.", facts: () => M.RUSTBELT.map(st => [st, `${M.POP[st][0].toFixed(2)} → ${M.POP[st][1].toFixed(2)} triệu (+${pct(M.POP[st][1], M.POP[st][0])}%)`]) },
  interstates: { text: "Hệ thống Đường cao tốc Liên bang (Đạo luật Đường cao tốc Hỗ trợ Liên bang, 29 tháng 6 năm 1956), cũng được biện minh bằng quốc phòng: sơ tán các thành phố và di chuyển quân đội. Nó thúc đẩy quá trình ngoại ô hóa, vận tải đường bộ và sự phát triển của Sun Belt. Các tuyến đường ở đây chỉ là ước chừng, được vẽ theo như đã xây từ năm 1956.", facts: () => [['planned', `${k(M.HIGHWAY.miles)} miles`], ['authorized', `$${M.HIGHWAY.bn} tỉ, năm tài khóa 1957–69`], ["phần của liên bang", `${M.HIGHWAY.share}%`]] },
  migration: { text: "Người Mỹ chuyển về phía Nam và Tây sau năm 1945, tới các nhà máy quốc phòng và căn cứ, các khu ngoại ô mới và nơi nghỉ hưu dưới nắng; máy điều hòa khiến mùa hè dễ chịu hơn. Mỗi hình người trên các vòng cung tượng trưng cho dòng di chuyển, không phải một con số.", facts: () => [["California", `${M.POP.CA[0].toFixed(2)} → ${M.POP.CA[1].toFixed(2)} triệu`], ["Florida", `${M.POP.FL[0].toFixed(2)} → ${M.POP.FL[1].toFixed(2)} triệu`]] },
  births: { text: "Số trẻ sinh mỗi năm. Baby boom (1946–1964) tiếp nối chiến tranh và những cuộc hôn nhân bị hoãn lại vì cuộc Đại suy thoái, và đạt đỉnh năm 1957.", facts: s => [['year', `${yr(Y('sun', s))}`], ['births', `${M.births(Y('sun', s)).toFixed(2)} million`], ['peak', `${M.births(M.BOOM.peak).toFixed(2)} triệu (${M.BOOM.peak})`]] },
  ranges: { text: "Từ miền tây Cuba, tên lửa tầm trung (vòng trong) có thể vươn tới Washington và vùng Đông Nam; các tên lửa tầm trung-xa được lên kế hoạch (vòng ngoài, nhạt hơn) có thể vươn tới hầu hết lục địa Hoa Kỳ.", facts: () => [["tầm trung (SS-4)", `${k(M.MISSILES.mrbmNmi)} hải lý, ${k(M.MISSILES.mrbm)} km`], ["tầm trung-xa (SS-5)", `${k(M.MISSILES.irbmNmi)} hải lý, ${k(M.MISSILES.irbm)} km`]] },
  cuba: { text: "Cuba: Fidel Castro nắm quyền năm 1959, quốc hữu hóa tài sản của Mỹ và liên minh với Liên Xô. Sau Vịnh Con Lợn, Khrushchev gửi tên lửa tới để răn đe một cuộc xâm lược khác và để cân bằng với tên lửa Mỹ gần Liên Xô.", facts: () => [["Vịnh Con Lợn", "17 tháng 4 năm 1961"], ["phát hiện tên lửa", "16 tháng 10 năm 1962"]] },
  u2: { text: "Ngày 14 tháng 10 năm 1962, một máy bay do thám U-2 do Thiếu tá Richard Heyser lái đã chụp ảnh các bãi tên lửa gần San Cristóbal ở miền tây Cuba. Các nhà phân tích xác định chúng vào ngày hôm sau, và Kennedy được xem các bức ảnh ngày 16 tháng 10: mười ba ngày căng thẳng bắt đầu.", facts: () => [['flight', "14 tháng 10 năm 1962"], ["Kennedy thông báo", "16 tháng 10 năm 1962"]] },
  quarantine: { text: "Cuộc phong tỏa (quarantine): một cuộc phong tỏa hải quân đối với vũ khí tấn công đi tới Cuba, được gọi là “quarantine” vì phong tỏa (blockade) là một hành động chiến tranh. Nó có hiệu lực ngày 24 tháng 10.", facts: () => [['announced', "22 tháng 10 năm 1962"], ["có hiệu lực", "24 tháng 10 năm 1962"]] },
  sovships: { text: "Các tàu Liên Xô chở tên lửa và thiết bị. Ngày 24 tháng 10 họ dừng lại trước đường phong tỏa hoặc quay đầu. Ngày 28 tháng 10, Khrushchev đồng ý rút tên lửa.", facts: () => [['deal', "28 tháng 10 năm 1962"]] },
  warheads: { text: "Cuộc chạy đua vũ trang hạt nhân qua các con số. Kho vũ khí của Mỹ đạt đỉnh năm 1967; kho của Liên Xô tiếp tục tăng và vượt qua vào cuối thập niên 1970. Mỗi bên có thể hủy diệt bên kia nhiều lần.", facts: () => [["đỉnh của Mỹ", `${k(W.us[5][1])} (1967)`], ["Liên Xô, 1980", k(W.su[7][1])], ["Mỹ, 1980", k(W.us[8][1])]] },
  registration: { text: "Tỉ lệ đăng ký bầu cử của cử tri da đen (không phải da trắng) ở bảy bang miền Nam có số liệu so sánh được. Chiều cao thể hiện tỉ lệ cư dân trong độ tuổi bầu cử đã đăng ký, trước và sau Đạo luật Quyền Bầu cử.", facts: () => Object.keys(M.REG).map(st => [st, `${reg(st)[0]}% → ${reg(st)[1]}%`]) },
  regbars: { text: "Đăng ký trước Đạo luật (xám; số liệu 1962–64) và sau đó (đỏ; 1966–67). Con số của Mississippi tăng gần chín lần.", facts: () => [["Mississippi", `${reg('MS')[0]}% → ${reg('MS')[1]}%`], ['source', "U.S. Commission on Civil Rights, 1968"]] },
  rides: { text: "Freedom Rides (từ 4 tháng 5 năm 1961): những người da đen và da trắng cùng đi qua miền Nam để thử thách lệnh cấm của Tòa án Tối cao đối với các bến xe buýt bị phân biệt (Boynton v. Virginia, 1960). Một chiếc xe buýt bị đốt ở Anniston; những người tham gia bị đánh ở Birmingham và Montgomery. Mùa thu năm đó, ICC cấm phân biệt trong di chuyển liên bang.", facts: none },
  selma: { text: "Từ Selma đến Montgomery (21–25 tháng 3 năm 1965), sau khi cảnh sát bang đánh những người tuần hành trên cầu Edmund Pettus ngày 7 tháng 3. Johnson gửi dự luật quyền bầu cử tới Quốc hội trong tháng đó.", facts: () => [['distance', "54 dặm"]] },
  rplaces: { text: "Những địa điểm của phong trào: Greensboro (ngồi biểu tình, 1960), Birmingham (1963), Selma (1965), Jackson, Washington (cuộc tuần hành, 1963), Memphis (King bị sát hại, 1968).", facts: s => [['now', M.latest(M.STRUGGLE, Y('vote', s))]] },
  ratified: { text: "Các bang đã phê chuẩn Tu chính án Quyền Bình đẳng: “Quyền bình đẳng theo pháp luật sẽ không bị Hoa Kỳ hay bất kỳ bang nào từ chối hoặc hạn chế vì lý do giới tính.” Ba mươi lăm bang đã phê chuẩn đến năm 1977; không có thêm bang nào trước thời hạn gia hạn năm 1982.", facts: s => [['ratified', `${M.eraCount(Y('era', s))} of ${M.ERA.need}`], ["được Quốc hội thông qua", "22 tháng 3 năm 1972"]] },
  needed: { text: "Một tu chính án cần được ba phần tư số bang phê chuẩn: 38 trong 50. Một ghế được lấp đầy cho mỗi bang đã phê chuẩn ERA; ba ghế chưa bao giờ được lấp.", facts: s => [['ratified', `${M.eraCount(Y('era', s))}`], ['needed', `${M.ERA.need}`]] },
  rescinded: { text: "Nebraska, Tennessee, Idaho, Kentucky và South Dakota đã bỏ phiếu thu hồi hoặc hạn chế việc phê chuẩn của mình. Việc một bang có thể thu hồi hay không chưa bao giờ được quyết định.", facts: () => Object.entries(M.ERA.rescind).map(([st, t]) => [st, `${yr(t)}`]) },
  trust: { text: "Những người Mỹ tin rằng chính phủ ở Washington làm điều đúng đắn “hầu như luôn luôn” hoặc “hầu hết thời gian” (American National Election Studies).", facts: s => [['year', `${yr(Y('era', s))}`], ['trust', `${Math.round(M.trustAt(Y('era', s)))}%`], ['1964', `${M.TRUST[1][1]}%`]] },
  levittown: { text: "Levittown, New York: những ngôi nhà giống hệt nhau trên các con phố uốn cong, xây theo dây chuyền lắp ráp ngược (các đội thợ di chuyển từ lô đất này sang lô khác). Các khoản vay của FHA và VA giúp cựu chiến binh mua được nhà; các gia đình da đen bị loại trừ.", facts: () => [['houses', k(M.LEVITTOWN.houses)], ['built', `${M.LEVITTOWN.from}–${M.LEVITTOWN.to}`]] },
  streets: { text: "Các khu ngoại ô được xây cho ô tô: phố uốn cong, lối vào nhà, quãng đường đi làm vào trung tâm, và từ năm 1956 là các đường liên bang.", facts: none },
  antennas: { text: "Mỗi ngôi nhà có một ăng-ten, tương ứng tỉ lệ hộ gia đình Mỹ có tivi: tivi đã có mặt ở hầu hết các hộ trong khoảng năm năm.", facts: s => [['year', `${yr(Y('levit', s))}`], ["hộ có tivi", `${M.tvShare(Y('levit', s)).toFixed(1)}%`]] },
  tvchart: { text: "Tỉ lệ hộ gia đình Mỹ có tivi (Television Bureau of Advertising).", facts: () => M.TV.filter(([y]) => y % 2 === 0 && y >= 1950).map(([y, v]) => [`${y}`, `${v}%`]) },
  bus: { text: "Một chiếc xe buýt thành phố ở Montgomery. Theo luật pháp và tập quán, hành khách da đen không được ngồi ở các hàng ghế đầu dành cho người da trắng và phải nhường ghế khi tài xế ra lệnh. Khoảng ba phần tư hành khách của thành phố là người da đen (các ước tính khác nhau).", facts: none },
  whiteriders: { text: "Hành khách da trắng, ở các ghế đầu dành riêng cho họ.", facts: none },
  boycott: { text: "Cuộc tẩy chay xe buýt Montgomery (5 tháng 12 năm 1955 – 20 tháng 12 năm 1956): cư dân da đen đi bộ, đi chung xe và dùng các nhóm đi chung xe do nhà thờ tổ chức suốt 381 ngày, cho đến khi Tòa án Tối cao giữ nguyên phán quyết Browder v. Gayle.", facts: s => [['date', M.monthOf(Y('rights', s))], ['days', `${M.BOYCOTT.days}`]] },
  school: { text: "Trường trung học Little Rock Central, Arkansas, tháng 9 năm 1957: phép thử lớn đầu tiên về việc thi hành phán quyết Brown.", facts: none },
  nine: { text: "Nhóm Little Rock Nine: Minnijean Brown, Elizabeth Eckford, Ernest Green, Thelma Mothershed, Melba Pattillo, Gloria Ray, Terrence Roberts, Jefferson Thomas và Carlotta Walls.", facts: () => [["được hộ tống vào trường", "25 tháng 9 năm 1957"]] },
  mob: { text: "Thống đốc Orval Faubus điều Vệ binh Quốc gia Arkansas đến chặn nhóm Nine (4 tháng 9); sau lệnh của tòa án ông rút họ về, và một đám đông buộc các học sinh phải rời trường (23 tháng 9).", facts: none },
  airborne: { text: "Sắc lệnh hành pháp 10730 của Eisenhower (24 tháng 9 năm 1957) liên bang hóa Vệ binh Arkansas và điều khoảng 1,000 lính dù thuộc Sư đoàn Dù 101 đến bảo vệ nhóm Nine.", facts: none },
  rtimeline: { text: "Giai đoạn 1946–1958: tổng thống, tòa án và Quốc hội hành động chống phân biệt chủng tộc, được các nhà hoạt động thúc đẩy, trong khi sự kháng cự của miền Nam ngày càng cứng rắn.", facts: s => [['now', M.latest(M.RIGHTS, Y('rights', s))]] },
  vmap: { text: "Đông Dương: Việt Nam, Lào và Campuchia, các thuộc địa của Pháp cho đến năm 1954.", facts: s => [['date', M.monthOf(Y('viet', s))], ['now', M.latest(M.VIET_STEPS, Y('viet', s))]] },
  south: { text: "Nam Việt Nam (Việt Nam Cộng hòa): chính quyền Ngô Đình Diệm từ năm 1955, rồi đến một loạt tướng lĩnh. Sụp đổ ngày 30 tháng 4 năm 1975.", facts: none },
  north: { text: "Bắc Việt Nam (Việt Nam Dân chủ Cộng hòa), do Hồ Chí Minh lãnh đạo cho đến khi ông mất năm 1969, được Liên Xô và Trung Quốc hậu thuẫn.", facts: none },
  dmz: { text: "Vĩ tuyến 17: “đường ranh giới quân sự tạm thời” của Hiệp định Geneva, với cuộc tổng tuyển cử toàn quốc được hứa hẹn vào năm 1956. Cuộc tuyển cử không bao giờ diễn ra.", facts: none },
  trail: { text: "Đường mòn Hồ Chí Minh: mạng lưới đường mòn và đường bộ xuyên Lào và Campuchia, chuyển binh lính và hàng tiếp tế vào miền Nam. Các cuộc ném bom của Mỹ chưa bao giờ cắt đứt được nó.", facts: none },
  rolling: { text: "Chiến dịch Rolling Thunder (tháng 3 năm 1965 – tháng 11 năm 1968): chiến dịch ném bom kéo dài nhằm vào Bắc Việt Nam, nhằm bẻ gãy ý chí của Hà Nội và cắt dòng người và hàng tiếp tế vào miền Nam. Chiến dịch không đạt được mục tiêu nào; Johnson đã dừng nó trước cuộc bầu cử năm 1968.", facts: () => [['began', "2 tháng 3 năm 1965"], ['halted', "1 tháng 11 năm 1968"]] },
  dbp: { text: "Điện Biên Phủ: đồn Pháp trong một thung lũng ở tây bắc Việt Nam thất thủ trước Việt Minh ngày 7 tháng 5 năm 1954, sau gần hai tháng bị vây hãm. Thất bại này chấm dứt sự cai trị của Pháp ở Đông Dương; hội nghị Geneva chia cắt Việt Nam vào tháng 7 năm đó.", facts: () => [['fell', "7 tháng 5 năm 1954"]] },
  tet: { text: "Cuộc Tổng tấn công Tết Mậu Thân (từ 30 tháng 1 năm 1968): các cuộc tấn công trên khắp miền Nam, gồm cả Sài Gòn và Đại sứ quán Mỹ; Huế bị chiếm giữ nhiều tuần. Phía tấn công chịu tổn thất nặng, nhưng người Mỹ không còn tin rằng cuộc chiến sắp thắng.", facts: none },
  usforces: { text: "Lực lượng Mỹ ở Việt Nam: một khối ứng với khoảng 50,000 người Mỹ. Quân đội đến với số lượng lớn từ tháng 3 năm 1965 và rút đi theo chính sách Việt Nam hóa chiến tranh từ năm 1969.", facts: s => [['now', `about ${k(Math.round(M.troopsAt(Y('viet', s))) * 1000)}`], ['peak', `khoảng ${k(M.PEAK.troops * 1000)}, tháng 4 năm 1969`]] },
  troopchart: { text: "Quân nhân Mỹ ở Việt Nam vào cuối mỗi năm (Bộ Quốc phòng).", facts: () => [1963, 1965, 1967, 1968, 1970, 1972].map(y => [`${y}`, k(M.troopsAt(y + 1) * 1000)]) },
  laws: { text: "Các đạo luật của Great Society, theo thứ tự được ký: dân quyền và quyền bầu cử (trái), nghèo đói, y tế và trường học (giữa), đất đai, nghệ thuật và nhập cư (phải).", facts: s => [["đạo luật cho đến nay", `${M.lawsBy(Y('great', s))}`], ['latest', M.latest(M.LAWS.map(l => [l[0], l[1]]), Y('great', s), '—')]] },
  roof: { text: "“Great Society dựa trên sự dồi dào và tự do cho tất cả mọi người. Nó đòi hỏi chấm dứt nghèo đói và bất công chủng tộc”: Johnson tại Đại học Michigan, ngày 22 tháng 5 năm 1964.", facts: none },
  waronpoverty: { text: "Johnson tuyên bố “cuộc chiến vô điều kiện chống nghèo đói ở nước Mỹ” trong Thông điệp Liên bang ngày 8 tháng 1 năm 1964. Medicare và Medicaid, được ký ngày 30 tháng 7 năm 1965, giảm nghèo đói ở người cao tuổi nhiều nhất.", facts: () => [['declared', "8 tháng 1 năm 1964"], ["Medicare", "30 tháng 7 năm 1965"]] },
  poverty: { text: "Tỉ lệ nghèo chính thức (Cục Điều tra Dân số). Tỉ lệ này giảm nhanh nhất vào thập niên 1960, nhờ tăng trưởng và các chương trình mới; ở người cao tuổi, An sinh Xã hội và Medicare đã giảm hơn một nửa.", facts: s => [['year', `${yr(Y('great', s))}`], ['all', `${M.povertyAt(Y('great', s)).toFixed(1)}%`], ["từ 65 tuổi trở lên", `${M.povertyOldAt(Y('great', s)).toFixed(1)}%`]] },
  black: { text: "Phong trào đấu tranh tự do của người Mỹ gốc Phi: hình mẫu mà các phong trào khác noi theo.", facts: () => M.LANES[0].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  women: { text: "Phong trào phụ nữ: các nhà nữ quyền tự do (NOW) đòi bình đẳng trước pháp luật và trong công việc; phong trào giải phóng phụ nữ thách thức chính văn hóa về vai trò giới.", facts: () => M.LANES[1].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  latino: { text: "Các phong trào của người Latino: công nhân nông trại, phong trào Chicano, các nhà hoạt động người Puerto Rico.", facts: () => M.LANES[2].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  indian: { text: "Phong trào người Mỹ da đỏ: “Red Power”, chống chính sách chấm dứt quy chế bộ lạc, đòi quyền theo hiệp ước và quyền tự quyết.", facts: () => M.LANES[3].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  asian: { text: "Phong trào người Mỹ gốc Á: một bản sắc chung của người Mỹ gốc Hoa, Nhật, Philippines, Triều Tiên và các nhóm khác, ngành dân tộc học và đòi bồi thường.", facts: () => M.LANES[4].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  gay: { text: "Quyền của người đồng tính nam và nữ: từ những kiến nghị lặng lẽ của các nhóm homophile đến phong trào giải phóng người đồng tính sau Stonewall.", facts: () => M.LANES[5].marks.map(([t, n]) => [`${yr(t)}`, n]) },
  pentagon: { text: "Lầu Năm Góc, trụ sở của Bộ Quốc phòng. Cuộc Tuần hành đến Lầu Năm Góc (21 tháng 10 năm 1967) thu hút hàng chục nghìn người biểu tình.", facts: none },
  march67: { text: "Cuộc Tuần hành đến Lầu Năm Góc (21 tháng 10 năm 1967): sau một cuộc mít tinh tại Đài tưởng niệm Lincoln, hàng chục nghìn người diễu hành đến Lầu Năm Góc; hàng trăm người bị bắt. Norman Mailer viết lại sự kiện này trong The Armies of the Night.", facts: () => [['date', "21 tháng 10 năm 1967"]] },
  poll: { text: "Một trăm người Mỹ, theo mẫu khảo sát của Gallup: các hình màu đỏ cho rằng việc gửi quân sang Việt Nam là một sai lầm.", facts: s => [['date', M.monthOf(Y('youth', s))], ["“một sai lầm”", `${Math.round(M.mistakeAt(Y('youth', s)))}%`]] },
  gallup: { text: "Câu hỏi của Gallup, được hỏi từ năm 1965: “Ông/bà có nghĩ Mỹ đã sai lầm khi gửi quân sang chiến đấu ở Việt Nam không?” Từ tháng 8 năm 1968, đa số trả lời có.", facts: () => M.MISTAKE.slice(-4).map(([t, v]) => [M.monthOf(t), `${v}%`]) },
  factory: { text: "Công nghiệp là nguồn gây ô nhiễm không khí và nước lớn nhất. Đạo luật Không khí Sạch năm 1970 đặt ra các tiêu chuẩn chất lượng không khí quốc gia để cơ quan EPA mới thành lập thi hành.", facts: none },
  smoke: { text: "Khói từ ống khói, được cắt giảm theo các tiêu chuẩn mới của thập niên 1970.", facts: s => [['year', `${yr(Y('env', s))}`], ['now', M.latest(M.ENV, Y('env', s))]] },
  river: { text: "Các con sông công nghiệp là cống rãnh: sông Cuyahoga ở Cleveland bốc cháy năm 1969, không phải lần đầu. Đạo luật Nước Sạch (1972) đặt ra giới hạn cho lượng nước thải xả ra.", facts: none },
  earthday: { text: "Ngày Trái Đất, 22 tháng 4 năm 1970, do Thượng nghị sĩ Gaylord Nelson tổ chức: các buổi thảo luận và mít tinh trên khắp cả nước, khoảng 20 triệu người tham gia.", facts: () => [['participants', `khoảng ${M.EARTHDAY.people} triệu`]] },
  gasline: { text: "Hàng dài xe xếp hàng mua xăng: trong thời kỳ cấm vận 1973–74 và đợt thiếu hụt năm 1979, tài xế chờ hàng giờ, và các bang phân phối xăng theo biển số chẵn lẻ.", facts: () => [['embargo', "Tháng 10 năm 1973 – tháng 3 năm 1974"], ["cú sốc thứ hai", '1979']] },
  oil: { text: "Giá dầu, giá niêm yết Arabian Light, trung bình hằng năm, đô la một thùng (Energy Institute).", facts: () => M.OIL.filter(([y]) => [1970, 1973, 1974, 1978, 1979, 1980].includes(y)).map(([y, v]) => [`${y}`, `$${v.toFixed(2)}`]) },
  presidents: { text: "Các tổng thống của Thời kỳ 8: Truman (D), Eisenhower (R), Kennedy (D), Johnson (D), Nixon (R), Ford (R), Carter (D).", facts: () => M.PRESIDENTS.map(([a, b, n]) => [n, `${yr(a)}–${yr(b)}`]) },
  wars: { text: "Hai cuộc chiến nóng của chính sách ngăn chặn: Triều Tiên (1950–53) và Việt Nam (quân chiến đấu Mỹ 1965–73).", facts: () => [["Triều Tiên, số người Mỹ thiệt mạng", k(M.KOREA.usDead)], ["Việt Nam, số người Mỹ thiệt mạng", k(M.VIET.usDead)]] },
  changes: { text: "Các bước ngoặt của thời kỳ: mỗi bước là một thay đổi, hoặc dấu hiệu của một thay đổi.", facts: () => M.SYNTH.map(([t, n]) => [`${yr(t)}`, n]) },
};
