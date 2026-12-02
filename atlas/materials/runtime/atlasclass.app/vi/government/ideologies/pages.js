// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const f1 = x => x.toFixed(1), pc = x => `${x.toFixed(1)}%`;
const T = M.TRUE_P, E = M.MOE, PS = M.PHAT.sample, PB = M.PHAT.bias;
const miss = PS.findIndex(p => Math.abs(p - T) > E);
const trust = y => M.TRUST.find(([x]) => Math.floor(x) === y)[1];
const W = M.WORD, R = M.ROUNDS;
const moeRow = `<table class="data"><tr><th>cỡ mẫu <i>n</i></th>${M.MOEN.marks.map(n => `<td>${n.toLocaleString('en-US')}</td>`).join('')}</tr><tr><th>sai số cho phép</th>${M.MOEN.marks.map(n => `<td>±${f1(M.moe(n))}</td>`).join('')}</tr></table>`;
const splitTable = `<table class="data"><tr><th></th>${['national', 'states', 'private'].map(h => `<th>${h}</th>`).join('')}</tr>${M.SPLIT.map(s => `<tr><th>${s.name}</th>${s.n.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;
// Adam Smith, The Wealth of Nations (1776), quoted from the Project Gutenberg text (ebook 3300)
const SMITH1 = "Chúng ta trông đợi bữa tối không phải từ lòng nhân từ của người bán thịt, người nấu bia hay người làm bánh, mà từ sự quan tâm của họ đến lợi ích của chính mình.";
const SMITH2 = "ông ta chỉ có ý định thu lợi cho mình; và trong việc này, cũng như nhiều việc khác, ông ta được một bàn tay vô hình dẫn dắt để thúc đẩy một mục đích vốn không nằm trong ý định của ông.";

export const PAGES = [
  {
    kicker: "Chương 4", title: "Các hệ tư tưởng và niềm tin chính trị của Hoa Kỳ", sub: "người Mỹ tin điều gì, họ hình thành niềm tin ấy như thế nào, và chúng ta biết điều đó bằng cách nào",
    body: `
      <p class="lede">Dư luận là điều công chúng nghĩ về chính phủ và chính trị. Hệ tư tưởng chính trị là một tập hợp niềm tin nhất quán về những gì chính phủ nên làm.</p>
      <p>Không ai có thể hỏi mọi cử tri, nên dư luận được đo bằng cách hỏi một số ít người. Hình là một cử tri đoàn giả định gồm ${M.N_POP.toLocaleString('en-US')} cử tri, mỗi người một quả cầu; những quả màu đỏ tán thành cách tổng thống làm việc, tổng cộng ${pc(T)}. Một nhà thăm dò chọn ngẫu nhiên ${M.POLL.n} người trong số đó, xếp họ vào khay và báo cáo tỉ lệ người tán thành.</p>
      <p>Mỗi mẫu lệch khỏi giá trị thật một chút, chỉ do ngẫu nhiên. Khi lấy mẫu lặp đi lặp lại, các ước lượng chất lại quanh ${pc(T)}, và ${M.HITS.sample} trong ${M.POLL.k} mẫu nằm trong khoảng ±${f1(E)} điểm so với giá trị đó, tức dải tô màu xanh. ±${f1(E)} đó là <b>sai số cho phép</b> của cuộc thăm dò.</p>
      <p>Chương này bắt đầu với những giá trị mà phần lớn người Mỹ cùng chia sẻ (4.1), và các ý tưởng kinh tế của Adam Smith đằng sau một trong số đó. Tiếp theo là cách con người hình thành niềm tin (4.2 đến 4.4), cách các cuộc thăm dò đo dư luận và cách đánh giá chúng (4.5, 4.6), và cách các hệ tư tưởng tự do, bảo thủ và tự do chủ nghĩa định hình các đảng phái cùng chính sách kinh tế và xã hội của họ (4.7 đến 4.10).</p>`,
    cam: { target: [ST.sample - 1.5, -0.4, 0], az: -6, el: 20, dist: 41 }, lit: 'estimates', look: {}, scene: 'sample',
    fig: "Một mẫu ngẫu nhiên và sai số cho phép của nó",
  },
  {
    kicker: '4.1', title: "Thái độ của người Mỹ đối với chính phủ", sub: "những giá trị cốt lõi chung, được hiểu theo nhiều cách khác nhau",
    body: `
      <p class="lede">Phần lớn người Mỹ cùng chia sẻ một tập hợp <b>giá trị cốt lõi</b>. Họ bất đồng về việc những giá trị đó đòi hỏi gì ở chính phủ.</p>
      <p>Khung chương trình AP nêu tên bốn giá trị:</p>
      <ul>
        <li><b>Chủ nghĩa cá nhân</b>: mỗi người có thể định hình cuộc sống và vận mệnh của mình qua những lựa chọn của họ.</li>
        <li><b>Bình đẳng về cơ hội</b>: mọi người đều có cơ hội cạnh tranh ngang nhau. Đó không phải là bình đẳng về <i>kết quả</i>: cuộc đua bắt đầu công bằng; nó không nhất thiết kết thúc hòa.</li>
        <li><b>Doanh nghiệp tự do</b>: theo đuổi lợi ích cá nhân, cạnh tranh, phân bổ nguồn lực hiệu quả và hạn chế sự điều tiết thị trường của chính phủ, như Adam Smith đã lập luận trong <i>The Wealth of Nations</i> (trang sau).</li>
        <li><b>Nhà nước pháp quyền</b>: mọi người, kể cả những người nắm quyền lực, đều phải tuân theo và chịu trách nhiệm trước cùng một hệ thống luật. Trong vụ <i>United States v. Nixon</i> (1974), Tòa án Tối cao đã nhất trí yêu cầu tổng thống giao nộp các cuộn băng Watergate.</li>
      </ul>
      <p>Những giá trị này dựa trên ý tưởng về <b>chính phủ hạn chế</b> được đưa vào Hiến pháp (Chương 1): quyền lực của chính phủ được liệt kê, phân chia và kiềm chế lẫn nhau.</p>
      <p>Những <b>cách diễn giải</b> khác nhau về cùng một giá trị dẫn đến những quan điểm khác nhau về chính phủ. Với một công dân, bình đẳng về cơ hội nghĩa là chính phủ nên tài trợ trường học và đào tạo nghề để mọi người bắt đầu trên cùng một vạch xuất phát; với người khác, nghĩa là chính phủ chỉ nên gỡ bỏ các rào cản pháp lý rồi đứng sang một bên. Cả hai đều viện dẫn cùng một giá trị. Câu hỏi thi thường mô tả một tình huống như vậy và hỏi nó phản ánh giá trị nào.</p>`,
    cam: { target: [ST.values, 0.2, 0], az: -10, el: 10, dist: 37 }, lit: 'free', look: {}, scene: 'values',
    fig: "Bốn giá trị cốt lõi",
  },
  {
    kicker: '4.1', title: "Adam Smith và tự do kinh doanh", sub: "lợi ích cá nhân và cạnh tranh, được dẫn dắt bởi một bàn tay vô hình",
    body: `
      <p class="lede">Trong <i>The Wealth of Nations</i> (1776), nhà triết học người Scotland Adam Smith lập luận rằng thị trường tự do, chứ không phải sự chỉ đạo của chính phủ, làm cho một quốc gia giàu có.</p>
      <p>Trao đổi vận hành nhờ <b>tư lợi</b>. Trích Quyển I, Chương II:</p>
      <blockquote>“${SMITH1}”</blockquote>
      <p><b>Cạnh tranh</b> giữ cho tư lợi đi đúng hướng. Trong hình (giá giả định), Tiệm bánh A bán $${M.MKT.pHigh.toFixed(2)} một ổ còn Tiệm bánh B bán $${M.MKT.pB.toFixed(2)}. Người mua đến B. Để giành họ lại, A phải hạ giá xuống $${M.MKT.pB.toFixed(2)}. Không quan chức nào định giá: mỗi thợ làm bánh, vì tìm kiếm lợi nhuận, rốt cuộc lại phục vụ người mua tốt. Lao động, bột mì và lò nướng chảy đến nơi sử dụng chúng hiệu quả nhất: đó là <b>phân bổ nguồn lực hiệu quả</b>.</p>
      <p>Trích Quyển IV, Chương II, nói về một thương nhân đầu tư vốn của mình: “${SMITH2}”</p>
      <p>Smith không muốn không có chính phủ. Trong Quyển IV, Chương IX, ông giao cho nhà cầm quyền ba nhiệm vụ: bảo vệ trước các quốc gia khác, “một nền quản lý tư pháp chính xác” (tòa án và nhà nước pháp quyền), và một số công trình và thiết chế công cộng mà không cá nhân nào chịu xây dựng. Ngoài những việc đó, ông chủ trương <b>chính phủ điều tiết thị trường ở mức hạn chế</b>.</p>
      <p>Các nguyên tắc của Smith xác định <b>tự do kinh doanh</b>, một trong những giá trị cốt lõi. Những người bảo thủ và người theo chủ nghĩa tự do kiểu libertarian dựa vào chúng nhiều nhất; những người theo phái tự do (liberal) chấp nhận thị trường nhưng ủng hộ điều tiết nhiều hơn để khắc phục các thất bại của thị trường (4.9).</p>`,
    cam: { target: [ST.market, -0.4, 0], az: -6, el: 18, dist: 38 }, lit: 'bakeryA', look: {}, scene: 'market',
    fig: "Cạnh tranh định ra giá cả",
  },
  {
    kicker: '4.2', title: "Xã hội hóa chính trị", sub: "con người hình thành niềm tin chính trị như thế nào",
    body: `
      <p class="lede"><b>Xã hội hóa chính trị</b> là quá trình mỗi cá nhân hình thành niềm tin, giá trị, quan điểm và hành vi chính trị.</p>
      <p>Không ai sinh ra đã có một hệ tư tưởng. Nó được học từ các <b>tác nhân xã hội hóa</b> xung quanh một người, là các vòng tròn trong hình:</p>
      <ul>
        <li><b>Gia đình</b>: đầu tiên và thường mạnh nhất, nhất là với việc xác định đảng phái. Trẻ em thường lớn lên theo đảng của cha mẹ.</li>
        <li><b>Nhà trường</b>: giáo dục công dân, lời tuyên thệ Pledge, hội đồng học sinh, và thói quen tuân theo quy tắc và bầu cử.</li>
        <li><b>Bạn bè đồng trang lứa</b>: bạn bè và đồng nghiệp, quan trọng hơn ở tuổi thiếu niên và tuổi trưởng thành.</li>
        <li><b>Truyền thông</b>: tin tức, giải trí và mạng xã hội; con người ngày càng chọn những nguồn phù hợp với quan điểm của mình.</li>
        <li><b>Môi trường xã hội</b>, gồm các tổ chức dân sự và tôn giáo: nhà thờ, hướng đạo sinh, công đoàn, câu lạc bộ.</li>
      </ul>
      <p>Hình theo dõi một người từ ${M.SOC.a0} đến ${M.SOC.a1} tuổi. Kích thước mỗi thông điệp màu xanh cho biết tác nhân đó tác động mạnh đến mức nào ở độ tuổi ấy: gia đình mạnh nhất lúc nhỏ, bạn bè và truyền thông về sau, và một đợt tăng vọt ở tuổi 20 do một <b>sự kiện</b> lớn (4.4).</p>
      <p>Xã hội hóa cũng diễn ra ở quy mô cả một quốc gia. Văn hóa chính trị Hoa Kỳ được xác định bởi các lí tưởng, nguyên tắc và giá trị cốt lõi dân chủ, và qua <b>toàn cầu hóa</b> (thương mại, du lịch, di cư, internet) nó vừa ảnh hưởng đến, vừa chịu ảnh hưởng từ các giá trị của những quốc gia khác.</p>`,
    cam: { target: [ST.social, -1.4, 0], az: -4, el: 34, dist: 38 }, lit: 'person', look: {}, scene: 'social',
    fig: "Các tác nhân xã hội hóa",
  },
  {
    kicker: '4.3', title: "Những thay đổi về hệ tư tưởng", sub: "ảnh hưởng của thế hệ và chu kì cuộc đời",
    body: `
      <p class="lede">Hai yếu tố xã hội định hình cách hệ tư tưởng của một người phát triển: họ sinh ra khi nào và họ đang ở giai đoạn nào của cuộc đời.</p>
      <ul>
        <li><b>Hiệu ứng thế hệ</b>: những trải nghiệm chung của những người cùng độ tuổi. Các sự kiện gặp phải khi còn trẻ có thể để lại dấu ấn suốt đời cho cả một thế hệ. Những người Mỹ trưởng thành trong thời Đại suy thoái và New Deal nghiêng về Đảng Dân chủ trong nhiều thập kỉ sau đó.</li>
        <li><b>Hiệu ứng vòng đời</b>: những trải nghiệm một người gặp ở các giai đoạn khác nhau của cuộc đời: công việc đầu tiên, đóng thuế, mua nhà, nuôi con, nghỉ hưu với Social Security và Medicare. Mối quan tâm thay đổi theo giai đoạn, bất kể thế hệ nào.</li>
      </ul>
      <p>Hình này là giả định. Tỉ lệ người tự nhận là bảo thủ tăng nhẹ theo tuổi ở mọi người: đó là hiệu ứng vòng đời. Năm ${M.COH.event}, một sự kiện lớn xảy ra. Với những người sinh năm ${M.COH.A}, khi đó ${M.COH.event - M.COH.A} tuổi, đó chỉ là một lần sụt giảm ngắn và quan điểm của họ hồi phục. Với những người sinh năm ${M.COH.B}, khi đó ${M.COH.event - M.COH.B} tuổi, nó khiến đường cong màu đỏ thấp hơn ${M.COH.shift} điểm trong suốt phần đời còn lại: đó là hiệu ứng thế hệ.</p>
      <p>Để phân biệt hai hiệu ứng, hãy so sánh các nhóm sinh cùng thời ở <i>cùng độ tuổi</i>. Nếu một nhóm chỉ khác biệt khi còn trẻ rồi dần hội tụ về sau, đó là vòng đời. Nếu một thế hệ vẫn khác ở mọi độ tuổi, đó là hiệu ứng thế hệ. Các câu hỏi dữ liệu trong kì thi thường cho đồ thị kiểu này: hãy mô tả xu hướng, rồi nêu hiệu ứng nào được minh họa.</p>`,
    cam: { target: [ST.cohort, 0, 0], az: -4, el: 4, dist: 29 }, lit: 'cohortB', look: {}, scene: 'cohort',
    fig: "Hai nhóm thế hệ cùng già đi",
  },
  {
    kicker: '4.4', title: "Sự kiện chính trị và hệ tư tưởng", sub: "chiến tranh, bê bối, tấn công và khủng hoảng",
    body: `
      <p class="lede">Các sự kiện chính trị lớn ảnh hưởng đến thái độ chính trị của từng cá nhân, đó chính là xã hội hóa chính trị đang diễn ra; đến lượt nó, xã hội hóa định hình hệ tư tưởng.</p>
      <p>Hình này là dữ liệu thật. Từ năm 1958, các cuộc khảo sát đã hỏi người Mỹ rằng họ tin tưởng chính phủ ở Washington làm điều đúng đắn thường xuyên đến mức nào. Đường màu đỏ là tỉ lệ người trả lời “hầu như luôn luôn” hoặc “hầu hết thời gian”.</p>
      <ul>
        <li>${trust(1958)}% năm ${M.TRUST_FIRST.year}, ${M.TRUST_PEAK.v}% năm ${M.TRUST_PEAK.year}. Rồi đến Chiến tranh Việt Nam, bất ổn đô thị và <b>Watergate</b>: ${trust(1974)}% năm 1974, ${trust(1980)}% năm 1980.</li>
        <li>Hồi phục một phần lên ${trust(1984)}% năm 1984 và ${trust(2000)}% năm 2000.</li>
        <li>Sau <b>vụ tấn công ngày 11 tháng 9</b>, người dân đoàn kết quanh lá cờ: Gallup ghi nhận ${M.GALLUP_2001.v}% năm ${M.GALLUP_2001.when}, và khảo sát bầu cử năm 2002 ghi nhận ${trust(2002)}%.</li>
        <li>Giảm dần qua Chiến tranh Iraq và <b>khủng hoảng tài chính</b> năm 2008: ${trust(2008)}% năm 2008. Từ năm 2012 con số này luôn ở gần 20%; ${M.TRUST_LAST.v}% năm ${M.TRUST_LAST.when}.</li>
      </ul>
      <p>Các sự kiện tác động đến mọi người không đồng đều. Một thế hệ trưởng thành trong thời Watergate đã sớm học được sự bất tín nhiệm (một hiệu ứng thế hệ, 4.3). Một vụ bê bối hay một cuộc chiến cũng có thể làm chuyển dịch cả các đảng: Chiến tranh Việt Nam đã chia rẽ Đảng Dân chủ năm 1968.</p>
      <p>Hãy lưu ý các giới hạn của dữ liệu. Các số liệu đến từ những tổ chức khác nhau: American National Election Studies đến năm 2012 và Pew Research Center sau đó, tổ chức này khảo sát trực tuyến từ năm 2020. Nguồn: Pew Research Center, “Public Trust in Government: 1958–2025” (tháng 12 năm 2025).</p>`,
    cam: { target: [ST.trust, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'trustline', look: {}, scene: 'trust',
    fig: "Niềm tin vào chính phủ từ năm 1958",
  },
  {
    kicker: '4.5', title: "Đo lường dư luận", sub: "các cuộc thăm dò khoa học",
    body: `
      <p class="lede">Một <b>cuộc thăm dò khoa học</b> hỏi một mẫu được chọn cẩn thận một câu hỏi được diễn đạt cẩn thận, và chỉ báo cáo những gì có thể chứng minh được.</p>
      <p>Khung chương trình AP nêu bốn loại:</p>
      <ul>
        <li><b>Thăm dò ý kiến</b> đo ý kiến về các vấn đề: mức ủng hộ tổng thống, sự ủng hộ một dự luật.</li>
        <li><b>Thăm dò chuẩn</b> tạo ra cái nhìn nền tảng về một ứng cử viên, thường ở đầu chiến dịch tranh cử.</li>
        <li><b>Thăm dò theo dõi</b> theo dõi cách quan điểm về một ứng cử viên thay đổi trong chiến dịch, bằng cách hỏi một mẫu mới sau vài ngày.</li>
        <li><b>Thăm dò cử tri rời điểm bỏ phiếu</b> hỏi cử tri khi họ rời điểm bỏ phiếu, để biết vì sao họ bỏ phiếu như vậy. (Thăm dò cử tri đến điểm bỏ phiếu làm điều tương tự khi cử tri vừa đến, như ở các caucus của Iowa.)</li>
      </ul>
      <p>Cốt lõi là <b>mẫu ngẫu nhiên</b>: mọi thành viên của tổng thể có cơ hội được chọn như nhau, nên mẫu có tính <b>đại diện</b>. Một <b>cuộc khảo sát đại chúng</b> với khoảng 1,000 người trưởng thành được chọn ngẫu nhiên có thể mô tả một quốc gia với hơn 250 million người trưởng thành. Một <b>nhóm tập trung</b>, khoảng một chục người trò chuyện với người điều phối, cho thấy vì sao mọi người nghĩ như vậy, nhưng quá nhỏ và được chọn quá thủ công để đo có bao nhiêu người nghĩ như vậy.</p>
      <p>Ngay cả một mẫu ngẫu nhiên hoàn hảo cũng lệch đi một chút: đó là <b>sai số lấy mẫu</b>. Hình vẽ ${M.POLL.k} mẫu ngẫu nhiên gồm ${M.POLL.n} người; chúng nằm trong khoảng từ ${pc(Math.min(...PS))} đến ${pc(Math.max(...PS))} quanh giá trị thật ${pc(T)}. Mẫu ${miss + 1} (${pc(PS[miss])}) nằm ngoài dải: khoảng 1 mẫu trong 20 mẫu như vậy.</p>`,
    cam: { target: [ST.sample - 1.4, -0.4, 0], az: 14, el: 16, dist: 46 }, lit: 'draw', look: {}, scene: 'sample',
    fig: "Mỗi mẫu đều lệch đi một chút",
  },
  {
    kicker: '4.5', title: "Sai số biên", sub: "một mẫu ngẫu nhiên có thể lệch bao xa",
    body: `
      <p class="lede"><b>Sai số biên</b> cho biết kết quả của một cuộc thăm dò có thể lệch so với sự thật bao xa chỉ vì lấy mẫu.</p>
      <p>Các nhà thăm dò báo cáo sai số biên 95%: trong 100 mẫu thì 95 mẫu cho kết quả nằm trong khoảng đó. Với một phần trăm từ mẫu ngẫu nhiên gồm <i>n</i> người, giá trị lớn nhất của nó là</p>
      <div class="eq">sai số biên = ±1.96 × √(0.25 / <i>n</i>) ≈ ±1 / √<i>n</i></div>
      ${moeRow}
      <p>Một cuộc thăm dò toàn quốc với 1,000 người báo cáo ±${f1(M.moe(1000))} điểm. Mẫu lớn hơn có ích, nhưng chậm: muốn giảm một nửa sai số biên, phải tăng mẫu gấp bốn lần. Trong hình, khi tháp mẫu tăng từ ${M.MOEN.lo} đến ${M.MOEN.hi.toLocaleString('en-US')} người trả lời, khoảng quanh kết quả ${M.MOEN.phat}% thu hẹp từ ±${f1(M.moe(M.MOEN.lo))} xuống ±${f1(M.moe(M.MOEN.hi))}. Quy mô của tổng thể hầu như không quan trọng: 1,000 người mô tả một thành phố hay cả một quốc gia gần như tốt như nhau.</p>
      <p>Hãy đọc kết quả cùng với nó. Nếu một cuộc thăm dò 1,000 người cho Ứng viên A 48% và B 46%, thì khoảng dẫn trước 2 điểm nhỏ hơn sai số biên: cuộc đua là <b>hòa về mặt thống kê</b>, quá sát để kết luận. (Sai số biên của <i>chênh lệch</i> giữa hai ứng viên còn lớn hơn sai số của từng tỉ lệ.)</p>
      <p>Sai số biên chỉ tính sai số lấy mẫu. Nó không nói gì về mẫu thiên lệch, câu hỏi bị định hướng hay câu trả lời không trung thực: đó là nội dung của hai trang tiếp theo.</p>`,
    cam: { target: [ST.moe - 1.4, 0, 0], az: -6, el: 6, dist: 43 }, lit: 'interval', look: {}, scene: 'moe',
    fig: "Gấp bốn cỡ mẫu, sai số giảm một nửa",
  },
  {
    kicker: '4.6', title: "Đánh giá dữ liệu thăm dò: ai được hỏi", sub: "mẫu chệch",
    body: `
      <p class="lede">Một cuộc thăm dò chỉ tốt khi mẫu của nó tốt. Một mẫu cứ để sót một số nhóm người một cách có hệ thống là mẫu <b>chệch</b>, và tăng cỡ mẫu cũng không sửa được.</p>
      <p>Hình này vẫn là cử tri giả định đó, nhưng được thăm dò theo cách rẻ tiền: một cuộc thăm dò trực tuyến <b>tự nguyện tham gia</b>, chỉ một số người nhìn thấy và trả lời, là dải màu xanh. Những cử tri này ít ủng hộ hơn: ${pc(M.OPTIN_P)} so với ${pc(T)} trong toàn bộ. Hai mươi mẫu tự nguyện, mỗi mẫu ${M.POLL.n}, tụ lại sát quanh ${pc(M.OPTIN_P)}. Cả ${M.POLL.k} mẫu đều lệch khỏi giá trị thật xa hơn nhiều so với sai số biên, và ${M.HITS.bias} mẫu nằm trong dải đó. Chính xác nhưng sai.</p>
      <p>Trường hợp kinh điển là năm 1936. Tạp chí <i>Literary Digest</i> đã gửi khoảng 10 triệu lá phiếu, phần lớn lấy từ danh sách chủ xe hơi, thuê bao điện thoại và chính độc giả của tạp chí, và nhận lại khoảng 2.4 triệu. Tạp chí dự đoán Alf Landon sẽ thắng Franklin Roosevelt. Roosevelt giành 60.8% số phiếu phổ thông và 46 trong 48 bang. Mẫu rất lớn, nhưng các danh sách nghiêng về những người Mỹ khá giả trong thời Đại Suy thoái, và những người chọn trả lời không tiêu biểu.</p>
      <p>Hãy lưu ý:</p>
      <ul>
        <li><b>Mẫu tự chọn</b>: thăm dò qua điện thoại gọi vào, trang web và mạng xã hội chỉ nghe được những người chọn trả lời, thường là những người có động lực nhất.</li>
        <li><b>Không phản hồi</b>: nếu những người từ chối khác với những người trả lời, một mẫu ngẫu nhiên sẽ trở thành mẫu chệch. Các tổ chức thăm dò tốt gán trọng số cho kết quả để khớp với cơ cấu đã biết của tổng thể.</li>
        <li><b>Tổng thể là ai?</b> Toàn bộ người trưởng thành, cử tri đã đăng kí và cử tri có khả năng đi bầu có thể cho những câu trả lời khác nhau.</li>
      </ul>`,
    cam: { target: [ST.bias - 2.0, -0.6, 0], az: 4, el: 22, dist: 39 }, lit: 'reach', look: {}, scene: 'bias',
    fig: "Một cuộc thăm dò tự nguyện bỏ sót",
  },
  {
    kicker: '4.5–4.6', title: "Đánh giá dữ liệu thăm dò: đã hỏi gì và đã tuyên bố gì", sub: "cách diễn đạt, độ tin cậy và tính xác thực",
    body: `
      <p class="lede">Thăm dò chính xác hơn khi dùng <b>cách diễn đạt trung lập</b>: lời lẽ cụ thể, không thiên vị. Chỉ thay đổi nhỏ về từ ngữ cũng có thể làm dịch chuyển rất nhiều câu trả lời.</p>
      <p>Cuộc Khảo sát Xã hội Tổng quát (General Social Survey) từ lâu đã hỏi một nửa mẫu về chi tiêu cho “phúc lợi” và nửa kia về “hỗ trợ người nghèo”. Nhiều người hơn hẳn nói rằng chi cho việc hỗ trợ người nghèo là quá ít. Trong hình (số liệu giả định), ${W.yesA} trong ${W.n} người nói là quá ít với cách diễn đạt đầu và ${W.yesB} với cách thứ hai, cùng những người đó chuyển giữa các tháp. Một <b>câu hỏi dẫn dắt</b> (“Bạn có đồng ý rằng…?”) hoặc thông tin một chiều cũng làm vậy một cách cố ý; <b>push poll</b> là quảng cáo vận động tranh cử được ngụy trang thành thăm dò.</p>
      <p>Hãy đánh giá các tuyên bố của một cuộc thăm dò bằng:</p>
      <ul>
        <li><b>Độ tin cậy</b>: cùng một phương pháp có cho kết quả nhất quán không? Hãy xem các cuộc thăm dò khác về cùng câu hỏi.</li>
        <li><b>Tính trung thực</b>: người trả lời có nói thật không? Mọi người thường khai quá lên những hành vi được xã hội tán thành, như đi bầu.</li>
        <li><b>Báo cáo chính xác</b>: tiêu đề có suy ra được từ dữ liệu không, có nêu sai số biên và cỡ mẫu không?</li>
      </ul>
      <p>Thăm dò quan trọng vì dư luận là một nguồn ảnh hưởng chính trị: các ứng cử viên dùng chúng để lập kế hoạch, các thành viên Quốc hội dùng để đánh giá mức ủng hộ một vấn đề. Chúng cũng có thể gây hiểu lầm. Năm 1980, các cuộc thăm dò cho thấy cuộc đua sát nút; Ronald Reagan thắng Jimmy Carter khoảng 10 điểm. Năm 2016, các cuộc thăm dò toàn quốc gần với mức thắng 2 điểm về số phiếu phổ thông của Hillary Clinton, nhưng các cuộc thăm dò cấp bang ở Michigan, Pennsylvania và Wisconsin đã bỏ lỡ những chiến thắng sít sao của Donald Trump tại đó, và cùng với đó là Đại cử tri đoàn.</p>`,
    cam: { target: [ST.wording, 0, 0], az: -6, el: 12, dist: 28 }, lit: 'card', look: {}, scene: 'wording',
    fig: "Cùng những người, khác cách diễn đạt",
  },
  {
    kicker: '4.7', title: "Hệ tư tưởng của các đảng chính trị", sub: "tự do, bảo thủ và tự do cá nhân",
    body: `
      <p class="lede">Một <b>hệ tư tưởng chính trị</b> trả lời nhiều lần cùng một câu hỏi: chính phủ nên làm bao nhiêu, và ở lĩnh vực nào?</p>
      <p>Hai chiều phân loại hầu hết người Mỹ. Theo chiều ngang là vai trò của chính phủ trong <b>kinh tế</b>; theo chiều trước ra sau là vai trò của chính phủ trong <b>đời sống cá nhân và xã hội</b>.</p>
      <ul>
        <li><b>Phe tự do (liberals)</b> ủng hộ chính phủ hành động nhiều hơn trong kinh tế (quy định, chương trình xã hội, thuế đánh vào người thu nhập cao) để thúc đẩy bình đẳng, và chính phủ ít quản lí hành vi cá nhân hơn.</li>
        <li><b>Phe bảo thủ (conservatives)</b> ủng hộ chính phủ can thiệp ít hơn trong kinh tế (thuế thấp hơn, ít quy định hơn, thị trường tự do) và ủng hộ nhiều hơn các giá trị truyền thống và trật tự xã hội.</li>
        <li><b>Phe tự do chủ nghĩa (libertarians)</b> ủng hộ chính phủ nhỏ ở cả hai lĩnh vực: thị trường tự do và tự do cá nhân tối đa, chính phủ chỉ giới hạn ở việc bảo vệ tài sản và quyền cá nhân.</li>
      </ul>
      <p>Cương lĩnh của <b>Đảng Dân chủ</b> nhìn chung gần với các lập trường của phe tự do hơn, còn của <b>Đảng Cộng hòa</b> gần với lập trường bảo thủ. Những người theo chủ nghĩa tự do cá nhân có một đảng nhỏ riêng, dù nhiều người bỏ phiếu cho Đảng Cộng hòa. Cương lĩnh đảng định hình các cuộc tranh luận chính sách: chúng nêu các vấn đề và giải pháp mà mỗi đảng sẽ thúc đẩy.</p>
      <p>Trong hình, mỗi vấn đề nâng lên những cử tri trả lời có. “${M.ISSUES[0].q}” nâng phía bên trái, “${M.ISSUES[1].q}” phía sau, “${M.ISSUES[2].q}” phía bên phải. Phe tự do và phe tự do chủ nghĩa đồng ý về một số vấn đề xã hội, phe bảo thủ và phe tự do chủ nghĩa đồng ý về nhiều vấn đề kinh tế. Bản đồ này được cách điệu; cử tri thật thì kém gọn gàng hơn, và nhiều người là người ôn hòa, không có hệ tư tưởng nhất quán.</p>`,
    cam: { target: [ST.ideo - 0.4, -1.0, 0.3], az: -8, el: 38, dist: 34 }, lit: 'dem', look: {}, scene: 'ideo',
    fig: "Hai chiều của hệ tư tưởng",
  },
  {
    kicker: '4.8', title: "Hệ tư tưởng và hoạch định chính sách", sub: "ai tham gia, và tự do đối lập với trật tự",
    body: `
      <p class="lede">Vì Hoa Kỳ là một nền dân chủ với xã hội đa dạng, chính sách công ở bất kì thời điểm nào cũng phản ánh thái độ và niềm tin của những công dân <b>chọn tham gia</b>.</p>
      <p>Trong hình (giả định), công dân trẻ nghiêng về phe tự do còn người lớn tuổi nghiêng về phe bảo thủ. Người Mỹ lớn tuổi đi bầu với tỉ lệ cao hơn nhiều, nên khối cử tri, tức tầng trên, nghiêng bảo thủ hơn toàn bộ công dân. Chính sách, kim chỉ màu đỏ, đi theo cử tri. Khi tỉ lệ đi bầu của giới trẻ dao động giữa ${Math.round(100 * M.TO.youngLo)}% và ${Math.round(100 * M.TO.youngHi)}%, kim chỉ dịch chuyển. Những nhóm đi bầu thì có chính sách; các chương trình cho người Mỹ lớn tuổi như An sinh Xã hội khó bị cắt giảm một phần vì lí do đó.</p>
      <p>Một động lực thứ hai xuyên suốt chính sách Hoa Kỳ: cân bằng giữa <b>tự do cá nhân</b> và những nỗ lực của chính phủ nhằm thúc đẩy <b>sự ổn định và trật tự</b>.</p>
      <ul>
        <li>Sau các vụ tấn công 11 tháng 9, <b>Đạo luật USA PATRIOT</b> (2001) mở rộng quyền giám sát của chính phủ nhân danh an ninh. <b>Đạo luật USA FREEDOM</b> (2015) chấm dứt việc Cơ quan An ninh Quốc gia thu thập hàng loạt hồ sơ điện thoại của người Mỹ, đưa cán cân trở lại nghiêng về tự do.</li>
        <li><b>Đạo luật Hòa giải về Trách nhiệm Cá nhân và Cơ hội Việc làm</b> (1996) thay quyền hưởng phúc lợi bằng các khoản trợ cấp trọn gói cho các bang và yêu cầu phải đi làm: do Quốc hội Cộng hòa thông qua, tổng thống Dân chủ kí.</li>
        <li>Các cuộc tranh luận về Đạo luật DREAM, ngôn ngữ quốc gia chính thức, và chủ nghĩa đa văn hóa đối lập với đồng hóa xoay quanh điều gì gắn kết một xã hội đa dạng.</li>
      </ul>
      <p>Chính sách thay đổi theo thời gian khi các giá trị này được cân nhắc khác đi, và khi những công dân khác nhau tham gia.</p>`,
    cam: { target: [ST.turnout - 1.2, 0.4, 0], az: -6, el: 12, dist: 42 }, lit: 'policy', look: {}, scene: 'turnout',
    fig: "Chính sách theo cử tri",
  },
  {
    kicker: '4.9', title: "Hệ tư tưởng và chính sách kinh tế", sub: "quy định, và chính sách tài khóa Keynes đối lập với chính sách tài khóa trọng cung",
    body: `
      <p class="lede">Các hệ tư tưởng khác nhau về vai trò của chính phủ trong <b>điều tiết thị trường</b>: phe tự do ủng hộ nhiều quy định hơn, phe bảo thủ ít hơn, phe tự do chủ nghĩa ít hoặc không có gì ngoài việc bảo vệ quyền sở hữu tài sản và trao đổi tự nguyện.</p>
      <p>Mức lương tối thiểu là ví dụ thường gặp. Phe tự do thường ủng hộ tăng mức này để nâng đỡ người lao động lương thấp; phe bảo thủ và phe tự do chủ nghĩa thường phản đối vì cho đó là chi phí khiến chủ thuê tuyển ít người hơn. Thuế di sản (thừa kế) cũng vậy: phe tự do bảo vệ thuế này vì nó hạn chế bất bình đẳng do thừa kế; phe bảo thủ gọi đó là “thuế người chết” đánh vào tiết kiệm và doanh nghiệp gia đình.</p>
      <p><b>Chính sách tài khóa</b>, tức thu thuế và chi tiêu, do Quốc hội và tổng thống quyết định. Có hai lập trường:</p>
      <ul>
        <li><b>Keynes</b> (theo John Maynard Keynes): khi suy thoái, chính phủ nên tăng chi tiêu hoặc giảm thuế để kích cầu, kể cả bằng đi vay. Mỗi đô la chi ra trở thành thu nhập của ai đó, và một phần được chi tiêu lại. Trong hình (giả định), ${f1(R[0])} chi tiêu trở thành ${R.slice(1).map(f1).join(', then ')}: các vòng nhỏ dần nhưng cộng lại, tiến tới ${M.FIS.inject} × ${M.MULT} = ${M.FIS.inject * M.MULT}. Đạo luật Phục hồi và Tái đầu tư Hoa Kỳ năm 2009, gồm chi tiêu và cắt giảm thuế ước tính 787 tỉ đô la khi được thông qua (Văn phòng Ngân sách Quốc hội sau đó ước tính khoảng 830 tỉ đô la), theo hướng Keynes. Phe tự do thường ủng hộ cách tiếp cận này.</li>
        <li><b>Trọng cung</b>: giảm thuế suất, đặc biệt đối với thu nhập và đầu tư, và giảm quy định, để mọi người làm việc, tiết kiệm và đầu tư nhiều hơn; năng lực của nền kinh tế tăng lên (chồng màu đỏ). Những người ủng hộ cho rằng tăng trưởng có thể bù đắp phần lớn khoản thu bị mất. Đạo luật Thuế Phục hồi Kinh tế năm 1981 của Ronald Reagan đã giảm thuế suất thu nhập cao nhất từ 70% xuống 50%. Phe bảo thủ thường ủng hộ cách tiếp cận này.</li>
      </ul>
      <p>Cả hai đều là chính sách tài khóa: điểm khác là tác động qua <i>cầu</i> hay qua <i>động lực sản xuất</i>.</p>`,
    cam: { target: [ST.fiscal, -1.0, 0.3], az: -4, el: 28, dist: 50 }, lit: 'supply', look: {}, scene: 'fiscal',
    fig: "Hai lí thuyết về chính sách tài khóa",
  },
  {
    kicker: '4.9', title: "Chính sách tiền tệ và Fed", sub: "lãi suất, do một cơ quan độc lập ấn định",
    body: `      <p class="lede"><b>Chính sách tiền tệ</b> là hành động của Cục Dự trữ Liên bang (Federal Reserve) nhằm tác động đến lãi suất, từ đó ảnh hưởng đến các điều kiện kinh tế rộng hơn.</p>
      <p><b>Cục Dự trữ Liên bang</b> (Fed) là ngân hàng trung ương của Hoa Kỳ, được Quốc hội thành lập theo Đạo luật Dự trữ Liên bang (Federal Reserve Act) năm 1913. Đây là một <b>cơ quan độc lập</b>: bảy thống đốc của Fed do tổng thống bổ nhiệm và Thượng viện phê chuẩn, với nhiệm kì 14 năm, và các quyết định của Fed không cần Quốc hội hay tổng thống chấp thuận. Theo luật, Fed theo đuổi <b>việc làm tối đa</b> và <b>giá cả ổn định</b> (đạo luật còn bổ sung lãi suất dài hạn ở mức vừa phải).</p>
      <p>Ủy ban Thị trường Mở Liên bang (FOMC) của Fed đặt mức mục tiêu cho <b>lãi suất quỹ liên bang</b>, là lãi suất các ngân hàng tính cho nhau vay qua đêm; các lãi suất khác biến động theo mức này.</p>
      <ul>
        <li><b>Hạ mức mục tiêu</b> (khi suy thoái): các khoản vay mua nhà, ô tô và máy móc rẻ hơn, vay mượn và chi tiêu tăng, việc làm cũng tăng. Trong hình (giả định), mức mục tiêu giảm từ ${M.FED.hi}% xuống ${M.FED.lo}% và các khoản vay chảy nhanh hơn.</li>
        <li><b>Nâng mức mục tiêu</b> (khi lạm phát quá cao): vay mượn chậm lại, chi tiêu và giá cả cũng chậm lại.</li>
      </ul>
      <p>Ngày nay Fed điều hành lãi suất chủ yếu bằng lãi suất trả cho tiền dự trữ của các ngân hàng, cùng với các nghiệp vụ thị trường mở (mua và bán trái phiếu chính phủ) và lãi suất chiết khấu. Dự trữ bắt buộc, một công cụ trong các sách giáo khoa cũ, đã bằng 0% từ tháng 3 năm 2020.</p>
      <p>Hãy phân biệt hai loại chính sách này trong kì thi: chính sách <b>tài khóa</b> thuộc về Quốc hội và tổng thống, gồm thuế và chi tiêu; chính sách <b>tiền tệ</b> thuộc về Fed, gồm lãi suất. Việc tách Fed khỏi các cuộc bầu cử giúp Fed đưa ra những lựa chọn không được lòng dân, chẳng hạn nâng lãi suất trước một cuộc bầu cử, nhưng các nhà phê bình đặt câu hỏi liệu những quan chức không do dân bầu có nên nắm nhiều quyền lực như vậy không.</p>`,
    cam: { target: [ST.fed, -0.6, 0], az: -4, el: 12, dist: 38 }, lit: 'rate', look: {}, scene: 'fed',
    fig: "Fed điều chỉnh lãi suất; vay mượn thay đổi theo",
  },
  {
    kicker: '4.10', title: "Hệ tư tưởng và chính sách xã hội", sub: "chính phủ nào, nếu có, nên hành động?",
    body: `      <p class="lede">Về các vấn đề xã hội như giáo dục và y tế công cộng, các hệ tư tưởng khác nhau về việc chính phủ nên hành động nhiều đến đâu, và <i>chính phủ nào</i> nên hành động.</p>
      <ul>
        <li>Các hệ tư tưởng <b>tự do (liberal)</b> thường ủng hộ sự tham gia nhiều hơn của chính phủ quốc gia, để lại ít hơn cho các bang: tiêu chuẩn quốc gia và nguồn tài trợ quốc gia.</li>
        <li>Các hệ tư tưởng <b>bảo thủ</b> thường ủng hộ sự tham gia ít hơn của chính phủ quốc gia, để lại nhiều hơn cho các bang, vì các bang gần dân hơn và có thể thử nhiều cách tiếp cận khác nhau.</li>
        <li>Các hệ tư tưởng <b>tự do chủ nghĩa (libertarian)</b> thường ủng hộ rất ít sự tham gia của chính phủ quốc gia hay bang, trừ khi để bảo vệ tài sản tư nhân hoặc tự do cá nhân.</li>
      </ul>
      <p>Hình chia ${M.LV.tokens} phần trách nhiệm đối với giáo dục và y tế công cộng giữa ba quan điểm (một cách chia mang tính minh họa):</p>
      ${splitTable}
      <p>Các xu hướng chính sách phản ánh quan điểm nào đang thắng thế trong các đảng. Đạo luật Không Trẻ Em Nào Bị Bỏ Lại Phía Sau (No Child Left Behind Act, 2002) mở rộng vai trò của liên bang trong trường học bằng các quy định kiểm tra quốc gia; Đạo luật Mọi Học Sinh Đều Thành Công (Every Student Succeeds Act, 2015) trả lại phần lớn quyền đó cho các bang. Đạo luật Chăm sóc Sức khỏe Giá phải chăng (Affordable Care Act, 2010) mở rộng vai trò quốc gia trong bảo hiểm y tế.</p>
      <p>Tòa án thường quyết định cấp nào hành động. <i>Zelman v. Simmons-Harris</i> (2002) giữ nguyên chương trình phiếu học phí của Cleveland, dùng được ở các trường tôn giáo. <i>Obergefell v. Hodges</i> (2015) thay các luật hôn nhân khác nhau của từng bang bằng quyền kết hôn đồng giới trên toàn quốc. <b>Quyền riêng tư và tự do cá nhân</b>: <i>Roe v. Wade</i> (1973) diễn giải quyền riêng tư từ quyền tự do trong Tu chính án thứ Mười bốn để bảo vệ việc phá thai, và <i>Planned Parenthood v. Casey</i> (1992) giữ lại phần cốt lõi của phán quyết này. Cả hai bị bác bỏ bởi <i>Dobbs v. Jackson Women’s Health Organization</i> (2022), phán quyết trả chính sách phá thai về cho các bang và các đại diện do dân bầu của họ.</p>`,
    cam: { target: [ST.levels, -0.8, 0.4], az: -4, el: 18, dist: 38 }, lit: 'tokens', look: {}, scene: 'levels',
    fig: "Quốc gia, bang, hoặc không ai",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const pollFacts = key => s => { const { k } = M.pollAt(M.clk(s, key)), p = M.PHAT[key][k]; return [['sample', `${k + 1} of ${M.POLL.k}`], ['n', `${M.POLL.n}`], ['p̂', pc(p)], ['interval', `${f1(p - E)} đến ${f1(p + E)}%`], ["tỉ lệ thực", pc(T)]]; };
const mkt = s => M.mktAt(M.clk(s, 'market'));
const socW = (key) => s => { const age = M.socAge(M.clk(s, 'social')); return [['age', `${Math.round(age)}`], ["ảnh hưởng hiện tại", `${Math.round(100 * M.weight(key, age))}%`]]; };
const yr = s => M.cohYear(M.clk(s, 'cohort'));
const ideoFacts = g => () => { const v = M.VOTERS.filter(x => x.g === g || (g === 'mod' && x.g === 'com')); return [['voters', `${v.length}`], ...M.ISSUES.map((I, k) => [I.q, `${Math.round(100 * v.filter(x => M.yes(x, k)).length / v.length)}% đồng ý`])]; };
const fis = s => M.fisAt(M.clk(s, 'fiscal'));
const rate = s => M.fedRate(M.clk(s, 'fed'));
const lv = s => M.SPLIT[M.lvAt(M.clk(s, 'levels')).k];
export const PLATES = {
  electorate: { text: `Một cử tri đoàn giả định gồm ${M.N_POP.toLocaleString('en-US')} cử tri, mỗi người một quả bóng (trong một cuộc thăm dò thật, mỗi quả đại diện cho hàng nghìn người). Màu đỏ là người tán thành. Mức tán thành ở bên trái cao hơn bên phải.`, facts: () => [['voters', M.N_POP.toLocaleString('en-US')], ['approve', pc(T)]] },
  draw: { text: `Một mẫu ngẫu nhiên đơn giản: ${M.POLL.n} cử tri, mỗi lần chọn thì cử tri nào cũng có khả năng được chọn như nhau. Được sắp trong khay, người tán thành đứng trước, nên bề rộng phần màu đỏ là tỉ lệ của mẫu.`, facts: pollFacts('sample') },
  estimates: { text: `Ước lượng của từng mẫu, mỗi mẫu một chấm. Dải màu xanh là tỉ lệ thật ± sai số biên; khoảng 95% số mẫu ngẫu nhiên nằm trong dải này.`, facts: () => [['samples', `${M.POLL.k}`], ["trong khoảng", `${M.HITS.sample}`], ['margin', `±${f1(E)} điểm`]] },
  optin_pop: { text: "Vẫn cử tri đoàn đó. Mức tán thành thấp hơn ở các cử tri bên phải, chính là những người mà một cuộc thăm dò tự nguyện nghe được ý kiến.", facts: () => [["tán thành, tất cả", pc(T)], ["tán thành, đã tiếp cận được", pc(M.OPTIN_P)]] },
  reach: { text: `Những cử tri mà một cuộc thăm dò trực tuyến tự nguyện tiếp cận được: ${M.POP.reach} cột bên phải. Những người còn lại không có cơ hội được hỏi.`, facts: () => [['reached', `${M.POP.reach * M.POP.rows} of ${M.N_POP}`], ["mức tán thành của họ", pc(M.OPTIN_P)]] },
  optin_draw: { text: `${M.POLL.n} câu trả lời, tất cả đều từ các cột được tiếp cận. Một mẫu lớn nhưng lấy từ sai chỗ.`, facts: pollFacts('bias') },
  optin_est: { text: "Các ước lượng từ thăm dò tự nguyện tụ lại sát nhau, nhưng lệch xa giá trị thật: đó là sai lệch (thiên lệch). Độ phân tán nhỏ nên sai số biên trông có vẻ đáng tin, nhưng nó chỉ đo yếu tố ngẫu nhiên, không đo việc ai đã bị bỏ sót.", facts: () => [["ước lượng trung bình", pc(PB.reduce((a, b) => a + b) / PB.length)], ['truth', pc(T)], ["trong khoảng", `${M.HITS.bias} of ${M.POLL.k}`]] },
  roof: { text: "Các quan điểm về vai trò của chính phủ dựa trên những giá trị cốt lõi chung; những cách hiểu khác nhau về cùng các giá trị ấy dẫn đến những quan điểm khác nhau.", facts: () => [["giá trị cốt lõi", M.VALUES.map(v => v.name).join(', ')]] },
  ...Object.fromEntries(M.VALUES.map(v => [v.key, { text: `${v.name}: ${v.def}.`, facts: () => [] }])),
  bakeryA: { text: "Tiệm bánh A, vì lợi ích của mình, thử tăng giá. Người mua chuyển sang B, nên A hạ giá cho bằng: chính cạnh tranh, chứ không phải mệnh lệnh của chính phủ, định ra giá.", facts: s => [["giá của A", `$${mkt(s).pA.toFixed(2)}`], ["người mua ở A", `${Math.round(mkt(s).nA)}`]] },
  bakeryB: { text: "Tiệm bánh B bán ở mức giá hiện hành. Sự cạnh tranh của B là điều kìm giữ A.", facts: s => [["giá của B", `$${mkt(s).pB.toFixed(2)}`], ["người mua ở B", `${M.MKT.buyers - Math.round(mkt(s).nA)}`]] },
  buyers: { text: "Mỗi người mua, vì lợi ích của mình, đến nơi bánh mì rẻ hơn. Gộp lại, họ tác động đến các tiệm bánh chắc chắn hơn một quy định.", facts: s => [["ở A", `${Math.round(mkt(s).nA)}`], ["ở B", `${M.MKT.buyers - Math.round(mkt(s).nA)}`]] },
  person: { text: "Một người đang lớn lên. Những thông điệp đến với họ là nguyên liệu hình thành niềm tin chính trị của họ.", facts: s => [['age', `${Math.round(M.socAge(M.clk(s, 'social')))}`]] },
  family: { text: "Gia đình: tác nhân xã hội hóa đầu tiên và thường mạnh nhất, đặc biệt đối với việc xác định đảng phái.", facts: socW('family') },
  school: { text: "Trường học: các lớp giáo dục công dân, lời tuyên thệ trung thành (Pledge), bầu cán bộ lớp; mạnh nhất trong những năm đi học.", facts: socW('school') },
  peers: { text: "Bạn bè đồng trang lứa: bạn bè và đồng nghiệp, ảnh hưởng tăng dần ở tuổi thiếu niên và tuổi trưởng thành.", facts: socW('peers') },
  civic: { text: "Môi trường xã hội, gồm các tổ chức công dân và tôn giáo: giáo đoàn, hướng đạo, công đoàn, câu lạc bộ.", facts: socW('civic') },
  media: { text: "Truyền thông: tin tức, giải trí và mạng xã hội, ngày càng được chọn sao cho hợp với quan điểm của mình.", facts: socW('media') },
  events: { text: "Các sự kiện lớn và thế giới rộng hơn: một cuộc chiến, một vụ tấn công, một bê bối; và qua toàn cầu hóa, là các giá trị của những quốc gia khác.", facts: socW('events') },
  cohortA: { text: `Thế hệ sinh năm ${M.COH.A} (giả định). Sự kiện xảy ra khi họ ${M.COH.event - M.COH.A}: quan điểm của họ giảm xuống rồi hồi phục. Việc quan điểm tăng chậm theo tuổi là hiệu ứng vòng đời.`, facts: s => { const a = Math.min(yr(s) - M.COH.A, 80); return [['age', `${Math.round(a)}`], ['conservative', pc(M.cohA(a))]]; } },
  cohortB: { text: `Thế hệ sinh năm ${M.COH.B} (giả định). Sự kiện xảy ra khi họ ${M.COH.event - M.COH.B} và khiến quan điểm của họ thấp hơn ${M.COH.shift} điểm suốt đời: đó là hiệu ứng thế hệ.`, facts: s => { const a = yr(s) - M.COH.B; return a < 18 ? [['age', `${Math.round(a)}`]] : [['age', `${Math.round(a)}`], ['conservative', pc(M.cohB(a))], ['born ' + M.COH.A + " ở độ tuổi đó", pc(M.cohA(a))]]; } },
  trustline: { text: "Tỉ lệ người tin rằng chính phủ ở Washington làm điều đúng hầu như luôn luôn hoặc phần lớn thời gian. American National Election Studies 1958–2012; Pew Research Center 2013–2025.", facts: s => { const x = M.trustX(M.clk(s, 'trust')); return [['year', `${Math.floor(x)}`], ['trust', `${Math.round(M.trustAt(x))}%`], ['peak', `${M.TRUST_PEAK.v}% vào ${M.TRUST_PEAK.year}`], ['latest', `${M.TRUST_LAST.v}%, ${M.TRUST_LAST.when}`]]; } },
  flags: { text: "Các sự kiện làm thay đổi niềm tin: Chiến tranh Việt Nam, vụ Watergate, các vụ tấn công ngày 11 tháng 9, khủng hoảng tài chính 2008.", facts: () => M.EVENTS.map(e => [e.name, `${Math.floor(e.x)}`]) },
  gallup: { text: "Hiệu ứng đoàn kết quanh lá cờ: vài tuần sau các vụ tấn công ngày 11 tháng 9, niềm tin tăng vọt lên mức cao nhất trong nhiều thập kỉ.", facts: () => [["Gallup", `${M.GALLUP_2001.v}%, ${M.GALLUP_2001.when}`], ["NES, 2000", `${trust(2000)}%`], ["NES, 2002", `${trust(2002)}%`]] },
  moecurve: { text: "Sai số biên 95% của một tỉ lệ phần trăm từ mẫu ngẫu nhiên, ở mức lớn nhất (chia 50–50): 1.96·√(0.25/n), xấp xỉ 1/√n.", facts: s => { const n = M.moeN(M.clk(s, 'moe')); return [['n', n.toLocaleString('en-US')], ['margin', `±${f1(M.moe(n))} điểm`]]; } },
  tower: { text: "Mẫu, mỗi tấm tượng trưng cho 100 người trả lời.", facts: s => [['respondents', M.moeN(M.clk(s, 'moe')).toLocaleString('en-US')]] },
  interval: { text: `Một kết quả giả định là ${M.MOEN.phat}%, cộng trừ sai số biên: khoảng mà giá trị thật có thể nằm trong đó.`, facts: s => { const e = M.moe(M.moeN(M.clk(s, 'moe'))); return [['interval', `${f1(M.MOEN.phat - e)}% đến ${f1(M.MOEN.phat + e)}%`]]; } },
  card: { text: "Hai cách diễn đạt của cùng một câu hỏi về chi tiêu. Cách diễn đạt cụ thể, trung lập làm cuộc thăm dò chính xác hơn; từ ngữ mang tính dẫn dắt làm câu trả lời thay đổi.", facts: s => [["đang hỏi", M.wordAt(M.clk(s, 'wording')) < 0.5 ? "“hỗ trợ người nghèo”" : '“welfare”']] },
  toolittle: { text: "Những người nói chi tiêu quá ít.", facts: s => [["quá ít", `${M.wordAt(M.clk(s, 'wording')) < 0.5 ? W.yesA : W.yesB} of ${W.n}`]] },
  other: { text: "Những người nói chi tiêu vừa phải hoặc quá nhiều.", facts: s => [['other', `${W.n - (M.wordAt(M.clk(s, 'wording')) < 0.5 ? W.yesA : W.yesB)} of ${W.n}`]] },
  liberal: { text: "Người theo khuynh hướng tự do (liberal): chính phủ can thiệp nhiều hơn vào kinh tế, ít hơn vào đời sống cá nhân.", facts: ideoFacts('lib') },
  conservative: { text: "Người bảo thủ: chính phủ can thiệp ít hơn vào kinh tế, ủng hộ nhiều hơn các giá trị truyền thống và trật tự.", facts: ideoFacts('con') },
  libertarian: { text: "Người theo chủ nghĩa tự do cá nhân (libertarian): chính phủ can thiệp rất ít vào kinh tế hay đời sống cá nhân.", facts: ideoFacts('lbt') },
  moderate: { text: "Người ôn hòa, ở gần trung tâm về cả hai mặt, và những người muốn chính phủ can thiệp nhiều hơn ở cả hai mặt (đôi khi gọi là communitarian hay populist).", facts: ideoFacts('mod') },
  dem: { text: "Cương lĩnh của Đảng Dân chủ thường gần với các lập trường tự do (liberal) hơn.", facts: () => [] },
  rep: { text: "Cương lĩnh của Đảng Cộng hòa thường gần với các lập trường bảo thủ hơn.", facts: () => [] },
  young: { text: "Công dân dưới 30 tuổi (giả định), thiên về tự do (liberal). Tỉ lệ đi bầu của họ dao động; khi họ ở nhà, chính sách rời xa họ.", facts: s => [['turnout', `${Math.round(100 * M.youngTurnout(M.clk(s, 'turnout')))}%`]] },
  old: { text: "Công dân từ 65 tuổi trở lên (giả định), thiên về bảo thủ, đi bầu với tỉ lệ cao và ổn định.", facts: () => [['turnout', `${Math.round(100 * M.TO.old)}%`]] },
  policy: { text: "Chính sách đi theo lập trường trung bình của những người đi bầu, không phải của tất cả công dân.", facts: s => [['policy', M.policyAt(M.youngTurnout(M.clk(s, 'turnout'))).toFixed(2)], ["tất cả công dân", M.ALL_MEAN.toFixed(2)], ['scale', "−1 tự do … 1 bảo thủ"]] },
  keynes: { text: `Chính sách tài khóa theo Keynes: chi tiêu của chính phủ (hoặc cắt giảm thuế cho người tiêu dùng) khởi động các vòng chi tiêu. Khi ${M.FIS.mpc * 100}% của mỗi vòng được chi tiêu lại, các vòng cộng lại bằng ${M.MULT} lần vòng đầu.`, facts: s => { const a = fis(s); return [['round', `${a.lap + 1}`], ["vòng này", f1(R[a.lap])], ["tổng cộng đến nay", f1(M.spentBy(a.t))], ["cuối cùng", `${M.FIS.inject * M.MULT}`]]; } },
  supply: { text: "Chính sách tài khóa trọng cung: thuế suất thấp hơn để lại nhiều hơn cho tiết kiệm và đầu tư; vốn mới làm tăng những gì nền kinh tế có thể sản xuất.", facts: s => [["các vòng đầu tư", `${Math.min(Math.floor(fis(s).t + 0.001), M.FIS.laps)}`]] },
  fomc: { text: "Cục Dự trữ Liên bang, một cơ quan độc lập. Ủy ban Thị trường Mở Liên bang của Fed đặt mức mục tiêu cho lãi suất quỹ liên bang, nhằm đạt việc làm tối đa và giá cả ổn định.", facts: () => [['created', "Federal Reserve Act, 1913"], ['governors', "7, với nhiệm kì 14 năm"]] },
  rate: { text: "Lãi suất mục tiêu (giá trị giả định). Hạ xuống để chống suy thoái, nâng lên để chống lạm phát.", facts: s => [['target', `${rate(s).toFixed(2)}%`]] },
  bank: { text: "Các ngân hàng vay và cho vay với lãi suất biến động theo mức mục tiêu của Fed.", facts: s => [['target', `${rate(s).toFixed(2)}%`]] },
  economy: { text: "Các hộ gia đình và doanh nghiệp vay để mua nhà, ô tô và thiết bị. Tín dụng rẻ hơn thì vay mượn và chi tiêu nhiều hơn.", facts: s => [['borrowing', `${Math.round(100 * M.flow(rate(s)))}% mức nhanh nhất`]] },
  loans: { text: "Các khoản vay chảy ra: dày khi lãi suất thấp, mỏng khi lãi suất cao.", facts: s => [['borrowing', `${Math.round(100 * M.flow(rate(s)))}% mức nhanh nhất`]] },
  national: { text: "Chính phủ quốc gia: Quốc hội, tổng thống, các cơ quan liên bang như Bộ Giáo dục.", facts: s => [["tỉ phần hiện tại", `${lv(s).n[0]} of ${M.LV.tokens}`]] },
  states: { text: "50 bang, nơi điều hành phần lớn các trường học và sở y tế công cộng.", facts: s => [["tỉ phần hiện tại", `${lv(s).n[1]} of ${M.LV.tokens}`]] },
  private: { text: "Cá nhân, gia đình và thị trường: để cho lựa chọn tư nhân, còn chính phủ bảo vệ tài sản và tự do.", facts: s => [["tỉ phần hiện tại", `${lv(s).n[2]} of ${M.LV.tokens}`]] },
  tokens: { text: "Các phần trách nhiệm đối với giáo dục và y tế công cộng, thay đổi khi quan điểm thay đổi (một cách chia mang tính minh họa).", facts: s => [['view', lv(s).name], ["quốc gia · tiểu bang · tư nhân", lv(s).n.join(' · ')]] },
};
