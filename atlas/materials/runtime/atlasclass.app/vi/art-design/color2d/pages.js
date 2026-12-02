// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const r = x => Math.round(x);
const pc = x => `${Math.round(100 * x)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const Ls = "<i>L</i>*";
const S = k => M.SCHEMES.find(x => x.key === k);
const names = k => S(k).at.map(M.hue).join(', ');
const step = L => M.stepAt(L).toFixed(1);
const dims = s => M.dimsAt(M.U(s, 'dims'));
const mixD = s => M.mixD(M.U(s, 'mix'));

export const PAGES = [
  {
    kicker: "Chương 3", title: "Màu sắc", sub: "sắc độ, độ đậm nhạt, độ bão hòa, pha màu và tương tác màu",
    body: `
      <p class="lede">Màu sắc thường là thứ đầu tiên người xem nhận thấy và cũng là thứ khó kiểm soát nhất, vì một màu không bao giờ được nhìn riêng lẻ: nó thay đổi theo ánh sáng, theo bề mặt mà nó nằm trên, và theo mọi màu đứng cạnh nó.</p>
      <p>Mọi màu đều có thể được mô tả bằng ba phẩm chất riêng biệt. <b>Sắc độ</b> (hue) là họ màu của nó, tức một vị trí trên vòng màu. <b>Độ sáng</b> (value) là mức sáng hay tối của nó. <b>Độ bão hòa</b> (saturation, còn gọi là cường độ hay chroma) là mức thuần khiết hay xám xịt của nó. Hình này thay đổi từng phẩm chất một. Đầu tiên, sắc độ di chuyển quanh vòng màu từ đỏ sang lam. Sau đó, màu lam nhạt dần thành màu xám có cùng độ sáng. Cuối cùng, màu đỏ được làm sáng hơn bằng màu trắng và làm tối đi bằng màu đen. Hãy quan sát ba mũi chỉ: mỗi lần chỉ một mũi chuyển động.</p>
      <p>Hình này vẽ mọi sắc độ trên vòng màu bằng chính màu của nó. Màu pha trắng (tint), màu pha đen (shade) và màu pha xám (tone) được vẽ thành các lớp phim trong suốt phủ lên một ô (trắng, xám hoặc đen), nên mỗi màu là một sự pha trộn thật.</p>
      <p>Chương này bao gồm ba chiều của màu sắc; vòng màu và các mối quan hệ vẽ trên đó; màu pha trắng, màu pha đen và màu pha xám; pha trộn ánh sáng và pha trộn mực; màu nóng và màu lạnh; cách các màu làm thay đổi lẫn nhau (Josef Albers, <i>Interaction of Color</i>, 1963); độ sáng bên trong màu sắc; màu sắc dùng để nhấn mạnh, tạo sự thống nhất và gợi tâm trạng; và màu trên màn hình so với màu in.</p>
      <p>Màu sắc là một trong các kĩ năng 2-D trong thang chấm điểm AP, cùng với nét, hình, độ sáng, điểm nhấn, độ tương phản và các kĩ năng còn lại. Không có bài thi viết. Giám khảo đánh giá màu sắc trong các hình ảnh của bạn: ở hàng D của thang chấm Sustained Investigation, và như một phần của điểm Selected Works duy nhất. Khung chương trình của khóa học đưa ra ví dụ này để mô tả một kĩ năng: tập trung vào màu sắc trong một thiết kế đồ họa, “using words to describe how skillful use of color emphasizes shapes that are integral to the design concept.”</p>`,
    cam: { target: [ST.dims - 0.4, 2.6, 0], az: -6, el: 6, dist: 50 }, lit: 'swatch', look: {}, scene: 'dims',
    fig: "Một màu, ba núm xoay",
  },
  {
    kicker: '3.1', title: "Sắc độ, độ đậm nhạt và độ bão hòa", sub: "ba chiều riêng biệt của mọi màu",
    body: `
      <p class="lede">Một màu không chỉ có một phẩm chất. Nó có ba, và mỗi phẩm chất có thể thay đổi trong khi hai phẩm chất còn lại giữ nguyên.</p>
      <ul>
        <li><b>Sắc độ</b> (hue): họ màu, chẳng hạn đỏ, lục lam hay vàng cam, và vị trí của nó trên vòng màu. Trắng, đen và các màu xám không có sắc độ. Chúng là các <b>màu trung tính</b> (vô sắc).</li>
        <li><b>Độ sáng</b> (value): mức sáng hay tối. Một <b>thang độ sáng</b> chạy theo từng bậc từ đen đến trắng; thang của hình này có ${M.STEPS}. Mỗi sắc độ có độ sáng riêng của nó. Màu vàng thuần thì sáng còn màu tím thuần thì tối.</li>
        <li><b>Độ bão hòa</b> (saturation), còn gọi là <b>cường độ</b> hay <b>chroma</b>: mức rực rỡ của một màu, từ sắc độ thuần đến màu xám có cùng độ sáng. Màu có độ bão hòa thấp thì dịu, xỉn hoặc bị xám đi.</li>
      </ul>
      <p>Hình này đo màu của chính nó trên thang độ sáng 0–100 (${Ls}, 0 là đen, 100 là trắng). Màu đỏ của nó là ${Ls} ${r(M.L.red)} và màu lam của nó là ${Ls} ${r(M.L.blue)}. Cả hai đều nằm giữa bậc 4 và bậc 5 (${step(M.L.red)} và ${step(M.L.blue)}). Chúng là hai sắc độ khác nhau nhưng có độ sáng gần như bằng nhau, nên mũi chỉ độ sáng kết thúc đúng chỗ nó bắt đầu khi sắc độ chuyển từ màu này sang màu kia. Trên đường đi, nó hơi chùng xuống một chút, vì các màu tím ở giữa tối hơn (màu tím là ${Ls} ${r(M.L.violet)}). Khi màu lam bị rút thành xám, mũi chỉ độ sáng cũng đứng yên: màu xám là ${Ls} ${r(M.L.grey)}.</p>
      <p>Trong hội họa, các chiều này khó tách riêng hơn. Thêm màu trắng làm tăng độ sáng nhưng cũng làm giảm độ bão hòa. Để chỉ giảm độ bão hòa, hãy pha một màu xám có cùng độ sáng, hoặc một chút màu bổ sung của sắc độ đó. Hệ màu của Albert Munsell (1905) gọi tên mọi màu bằng ba tọa độ này: sắc độ, độ sáng và chroma.</p>
      <p>Trong bài viết của bạn, hãy gọi tên chiều mà bạn đã thay đổi. “I lowered the saturation of the background so the red figure would stand out” là bằng chứng của một kĩ năng. “I used bold colors” thì không.</p>`,
    cam: { target: [ST.dims - 0.4, 2.0, 0], az: -4, el: 8, dist: 48 }, lit: 'hueDial', look: {}, scene: 'dims',
    fig: "Sắc độ, độ đậm nhạt, độ bão hòa",
  },
  {
    kicker: '3.2', title: "Vòng màu", sub: "sắc độ cơ bản, bậc hai và bậc ba",
    body: `
      <p class="lede">Vòng màu uốn quang phổ thành một hình tròn, để mỗi sắc độ nằm giữa hai sắc độ mà nó có thể được pha từ đó. Isaac Newton đã vẽ vòng màu đầu tiên trong <i>Opticks</i> (1704).</p>
      <p>Vòng màu của họa sĩ, loại được dùng trong các lớp mĩ thuật, có ${M.N} sắc độ:</p>
      <ul>
        <li><b>Màu cơ bản</b>: ${M.ofOrder(0).map(M.hue).join(', ')}. Trong mô hình truyền thống này, chúng không thể pha từ các sắc độ khác, và tất cả các màu còn lại được pha từ chúng. Chúng nằm cách đều nhau, mỗi màu cách màu kia một phần ba vòng.</li>
        <li><b>Màu thứ cấp</b>: ${M.ofOrder(1).map(i => `${M.hue(i)} (${M.parents(i).map(M.hue).join(' + ')})`).join(', ')}. Mỗi màu được pha từ hai màu cơ bản và nằm đúng giữa hai màu đó.</li>
        <li><b>Màu bậc ba</b>: ${M.ofOrder(2).map(M.hue).join(', ')}. Mỗi màu pha một màu cơ bản với màu thứ cấp bên cạnh nó, và tên của nó đặt màu cơ bản lên trước.</li>
      </ul>
      <p>Hình này nâng lần lượt từng bậc màu lên. Các đường mực nối mỗi sắc độ với hai sắc độ mà nó được pha từ đó.</p>
      <p>Ánh sáng và bản in dùng các màu cơ bản khác: đỏ, lục và lam cho ánh sáng, còn lục lam (cyan), đỏ tươi (magenta) và vàng cho mực in (chủ đề 3.5). Vì vậy vòng màu trong một chương trình kĩ thuật số được sắp xếp khác đi. Trên đó, màu đối diện của đỏ là cyan, không phải lục. Hãy dùng vòng màu mà chất liệu của bạn sử dụng, và gọi tên nó khi bạn viết về một bảng phối màu.</p>`,
    cam: { target: [ST.wheel, 1.6, 0], az: -4, el: 10, dist: 54 }, lit: 'wheel', look: {}, scene: 'wheel',
    fig: "Màu cơ bản, bậc hai, bậc ba",
  },
  {
    kicker: '3.3', title: "Các bảng phối màu tương phản", sub: "tương phản, tương phản chia đôi và bộ ba",
    body: `
      <p class="lede">Bảng phối màu là việc chọn các vị trí trên vòng màu. Hình dạng mà các vị trí ấy tạo thành, một đường thẳng, một tam giác hẹp hay một tam giác đều, cho biết các sắc độ sẽ tương phản nhiều đến đâu.</p>
      <ul>
        <li><b>Tương phản (bổ túc)</b>: hai sắc độ đối diện nhau, cách nhau ${M.steps(...S('comp').at)} bước (${M.steps(...S('comp').at) * M.DEG}°): ${names('comp')}; xanh lam và cam; vàng và tím. Đây là tương phản sắc độ mạnh nhất. Đặt cạnh nhau, các màu bổ túc làm nhau trông rực hơn. Pha lẫn với nhau trong sơn, chúng triệt tiêu nhau về phía xám hoặc nâu.</li>
        <li><b>Tương phản chia đôi</b>: một sắc độ cùng hai sắc độ nằm hai bên màu bổ túc của nó: ${names('split')}. Nó giữ phần lớn độ tương phản mà ít căng thẳng hơn.</li>
        <li><b>Bộ ba</b>: ba sắc độ cách đều nhau, cách nhau ${M.steps(S('triad').at[0], S('triad').at[1])} bước (${M.steps(S('triad').at[0], S('triad').at[1]) * M.DEG}°): ${names('triad')}, chính là các màu cơ bản, hoặc cam, xanh lá và tím. Bảng này sống động và cân bằng.</li>
      </ul>
      <p>Hình lấy màu đỏ làm gốc cho mọi bảng phối màu và vẽ hình dạng của nó. Xoay hình đó đi và cùng một mối quan hệ vẫn đúng với bất kỳ sắc độ xuất phát nào.</p>
      <p>Một bảng phối màu là một kế hoạch, không phải một sự đảm bảo. Hai màu bổ túc có diện tích bằng nhau ở độ bão hòa tối đa sẽ tranh nhau sự chú ý. Phần lớn các thiết kế mạnh để một sắc độ chiếm ưu thế, dùng các sắc độ khác ở diện tích nhỏ hơn và thay đổi độ đậm nhạt cùng độ bão hòa của chúng. Cách dùng <b>tỉ lệ</b> đó là điều giám khảo nhận ra như một kỹ năng.</p>`,
    cam: { target: [ST.scheme + 0.6, 1.6, 0], az: -4, el: 10, dist: 56 }, lit: 'scheme', look: { near: 0 }, scene: 'scheme',
    fig: "Đối diện và cách đều",
  },
  {
    kicker: '3.3', title: "Các bảng phối màu gần nhau", sub: "tương cận và đơn sắc",
    body: `
      <p class="lede">Cách làm ngược lại là chọn các sắc độ nằm gần nhau trên vòng màu. Những bảng này dễ làm tác phẩm thống nhất, nhưng cần tương phản độ đậm nhạt để vẫn dễ đọc.</p>
      <ul>
        <li><b>Tương cận</b>: hai đến bốn màu liền kề trên vòng màu, chẳng hạn ${names('analog')}. Các sắc độ này cùng một gốc, nên đứng cạnh nhau rất dịu. Bảng tương cận thường gặp trong tranh phong cảnh (xanh lá, vàng lục, xanh lam lục) và trong những thiết kế cần cảm giác thống nhất.</li>
        <li><b>Đơn sắc</b>: một sắc độ cùng các sắc nhạt, sắc đậm và sắc xám của nó, như dãy màu đỏ trong hình. Sự thống nhất có sẵn. Độ tương phản phải đến từ độ đậm nhạt, độ bão hòa, kết cấu và kích thước.</li>
      </ul>
      <p>Bảng <b>vô sắc</b> không dùng sắc độ nào: chỉ có đen, trắng và các màu xám. Một bảng trung tính có một điểm nhấn, một thiết kế xám với duy nhất một màu đỏ, kết hợp sự dịu của bảng màu gần nhau với một tiêu điểm mạnh (mục 3.9).</p>
      <p>Các bảng màu gần nhau thất bại theo một cách dễ đoán. Nếu mọi sắc độ có cùng độ đậm nhạt, các hình sẽ chảy vào nhau, và nhìn từ xa, hoặc trong một ảnh nhỏ của hồ sơ, tác phẩm trông như một mảng phẳng duy nhất. Hãy kiểm tra nó trong thang xám (mục 3.8).</p>`,
    cam: { target: [ST.scheme + 1.6, 1.6, 0], az: -4, el: 10, dist: 60 }, lit: 'scheme', look: { near: 1 }, scene: 'scheme',
    fig: "Màu liền kề và một sắc độ",
  },
  {
    kicker: '3.4', title: "Sắc nhạt, sắc đậm và sắc xám", sub: "một sắc độ pha với trắng, đen hoặc xám",
    body: `
      <p class="lede">Mỗi sắc độ có cả một họ màu, tạo ra bằng cách pha thêm một màu trung tính.</p>
      ${tbl(['add', 'name', "điều thay đổi", `${Ls} của màu đỏ, 0% → thêm ${pc(M.AMOUNTS.at(-1))}`], M.MIXES.map((m, i) => [m.adds, m.name.toLowerCase().replace(/s$/, ''), m.does, `${r(M.MIX_L[i][0])} → ${r(M.MIX_L[i].at(-1))}`]))}
      <ul>
        <li><b>Sắc nhạt</b> (tint) là sắc độ pha thêm trắng: sáng hơn và mềm hơn. Màu phấn là các sắc nhạt.</li>
        <li><b>Sắc đậm</b> (shade) là sắc độ pha thêm đen: tối hơn. Màu đen có thể làm chết một sắc độ, nên nhiều họa sĩ làm tối một màu bằng màu bổ túc của nó hoặc một màu liền kề đậm hơn.</li>
        <li><b>Sắc xám</b> (tone) là sắc độ pha thêm xám: xỉn hơn. Nếu màu xám có độ đậm nhạt bằng sắc độ, như màu xám trong hình khớp với màu đỏ của nó, thì chỉ độ bão hòa thay đổi. Hàng sắc xám giữ ${Ls} của nó gần ${r(M.L.red)} suốt từ đầu đến cuối.</li>
      </ul>
      <p>Hình nâng lên từng ô một dọc theo mỗi hàng và in ra độ sáng của ô.</p>
      <p>Trên màn hình, các thanh trượt HSB (sắc độ, độ bão hòa, độ sáng) làm cùng công việc này. Giảm độ bão hòa khi độ sáng đầy đủ cho ra một sắc nhạt. Giảm độ sáng cho ra một sắc đậm. Giảm độ bão hòa ở độ sáng trung bình cho ra một sắc xám.</p>
      <p>Một bảng màu xây từ một hoặc hai sắc độ cùng các sắc nhạt, sắc đậm và sắc xám của chúng trông có chủ ý. Những màu bóp thẳng từ ống ra thường trông như đến từ các tác phẩm khác nhau.</p>`,
    cam: { target: [ST.tts - 0.6, 1.2, 0], az: -6, el: 10, dist: 52 }, lit: 'tones', look: {}, scene: 'tts',
    fig: "Màu đỏ pha trắng, đen, xám",
  },
  {
    kicker: '3.5', title: "Pha ánh sáng, pha mực", sub: "cộng màu (RGB) và trừ màu (CMY + K)",
    body: `
      <p class="lede">Màu được pha theo hai cách trái ngược nhau, tùy theo bạn đang thêm ánh sáng hay lấy bớt ánh sáng đi.</p>
      <p><b>Pha cộng</b> là pha ánh sáng. Bắt đầu từ bóng tối và thêm ánh sáng màu: đỏ, lục và lam là các màu cơ bản. ${M.ADD.names.map((n, i) => `${i ? n : n[0].toUpperCase() + n.slice(1)} và ${M.ADD.names[(i + 1) % 3]} cho ra ${M.ADD.pairs[i]}`).join('; ')}. Cả ba cùng nhau tạo ra màu trắng. Mỗi điểm ảnh của một màn hình là ba chiếc đèn nhỏ xíu, đỏ, lục và lam.</p>
      <p><b>Pha trừ</b> là pha bột màu, thuốc nhuộm hoặc mực. Bắt đầu với tờ giấy trắng, thứ phản xạ mọi ánh sáng. Mỗi loại mực hấp thụ, hay trừ đi, một phần ánh sáng: cyan hấp thụ màu đỏ, magenta hấp thụ màu lục, và vàng hấp thụ màu lam. ${M.SUB.names.map((n, i) => `${i ? n : n[0].toUpperCase() + n.slice(1)} và ${M.SUB.names[(i + 1) % 3]} cho ra ${M.SUB.pairs[i]}`).join('; ')}. Cả ba cùng nhau lẽ ra phải tạo ra màu đen. Trên thực tế chúng tạo ra màu nâu sẫm đục, nên các nhà in thêm mực đen, gọi là <b>K</b> (viết tắt của “key”). Như vậy ta có <b>CMYK</b>.</p>
      <p>Trong hình, ba ánh sáng thật sự cộng với nhau trên nền đen và ba loại mực thật sự nhân với nhau trên nền trắng, nên mỗi chỗ chồng nhau cho thấy màu mà nó tạo ra.</p>
      <p>Vòng màu đỏ–vàng–lam của họa sĩ là một mô hình pha trừ được đơn giản hóa. Mỗi loại bột màu đều hấp thụ một phần ánh sáng, nên mỗi loại thêm vào hỗn hợp sẽ làm nó xỉn và tối hơn. Hỗn hợp của nhiều loại sơn cuối cùng thành một màu bùn.</p>`,
    cam: { target: [ST.mix, 1.4, 0], az: -4, el: 8, dist: 52 }, lit: 'additive', look: {}, scene: 'mix',
    fig: "Ánh sáng cộng, mực trừ",
  },
  {
    kicker: '3.6', title: "Ấm và lạnh", sub: "nhiệt độ màu; tiến lên và lùi xa",
    body: `
      <p class="lede">Các sắc độ gợi cảm giác ấm hoặc lạnh, và cảm giác ấy làm thay đổi khoảng cách mà chúng có vẻ có.</p>
      <ul>
        <li>Các sắc độ <b>ấm</b> là đỏ, cam và vàng: màu của lửa và mặt trời.</li>
        <li>Các sắc độ <b>lạnh</b> là xanh lam, xanh lá và tím: màu của nước, bóng tối và khoảng cách xa.</li>
      </ul>
      <p>Nhiệt độ màu mang tính tương đối. Màu đỏ tím trông lạnh bên cạnh màu cam và ấm bên cạnh màu xanh lam, và ngay cả một màu xám cũng ngả ấm hay lạnh tùy các màu lân cận.</p>
      <p>Các màu ấm, bão hòa và tương phản cao có xu hướng <b>tiến lên</b>: chúng có vẻ nhô ra khỏi mặt phẳng tranh. Các màu lạnh, dịu và có độ đậm nhạt gần với xung quanh có xu hướng <b>lùi xa</b>. Họa sĩ phong cảnh dùng điều này làm <b>phối cảnh không khí</b>: đồi núi ở xa được vẽ xanh hơn, sáng hơn và ít bão hòa hơn đồi ở gần. Trong hình, mọi mẫu màu thật ra đều nằm trên mặt phẳng tranh. Các bóng mờ cho thấy mỗi mẫu có vẻ nằm ở đâu.</p>
      <p>Nhiệt độ màu cũng tạo nên cảm xúc. Bảng màu ấm thường được đọc là sôi nổi, khẩn trương hoặc thân mật; bảng màu lạnh là điềm tĩnh, xa cách hoặc lạnh lẽo. Đây là những xu hướng, không phải quy tắc. Bối cảnh, độ đậm nhạt và độ bão hòa có thể đảo ngược chúng.</p>`,
    cam: { target: [ST.temp, 2.2, 0], az: -38, el: 14, dist: 56 }, lit: 'warm', look: {}, scene: 'temp',
    fig: "Ấm tiến lên, lạnh lùi xa",
  },
  {
    kicker: '3.7', title: "Màu sắc có tính tương đối", sub: "tương phản đồng thời",
    body: `
      <p class="lede">Cùng một màu sơn có thể trông như hai màu khác nhau. Mỗi màu được nhìn bên cạnh các màu lân cận, và chúng làm nó thay đổi.</p>
      <p>Josef Albers, người từng dạy ở Bauhaus, Black Mountain College và Yale, đã xây dựng khóa học về màu sắc của mình trên điều này. Trong <i>Interaction of Color</i> (1963), ông lập luận rằng hầu như không bao giờ ta nhìn thấy một màu đúng như nó là về mặt vật lí, và ông dạy bằng các bài tập với những tờ giấy màu thay vì bằng quy tắc. Hình lặp lại bài tập nổi tiếng nhất của ông: một màu xám (${Ls} ${r(M.ALB_L[0][0])}) trên nền đen và nền trắng. Trên nền đen nó trông sáng hơn. Trên nền trắng nó trông tối hơn. Cây cầu cùng màu xám trượt giữa hai nền chứng minh đó là một màu.</p>
      <p>Đây là <b>tương phản đồng thời</b>, do nhà hóa học Michel-Eugène Chevreul mô tả năm 1839. Một màu đẩy màu bên cạnh về phía đối lập với nó:</p>
      <ul>
        <li>về độ đậm nhạt: nền tối làm một màu trông sáng hơn, nền sáng làm nó trông tối hơn;</li>
        <li>về sắc độ: màu xám trên nền đỏ ngả xanh lá nhẹ, tức màu bổ túc của đỏ;</li>
        <li>về độ bão hòa: một màu dịu trông tươi hơn giữa các màu xám và xỉn hơn giữa các màu rực.</li>
      </ul>
      <p>Vì vậy hãy đánh giá một màu ở nơi nó sẽ được nhìn thấy, bên cạnh các màu lân cận. Một mẫu màu pha trên bảng pha và được đánh giá ngay tại đó sẽ trông khác khi ở trên tác phẩm.</p>`,
    cam: { target: [ST.albers, 1.6, 0], az: -4, el: 6, dist: 48 }, lit: 'inners', look: { two: 0 }, scene: 'albers',
    fig: "Một màu xám, hai nền",
  },
  {
    kicker: '3.7', title: "Hai màu trông như một", sub: "Bài tập của Albers làm ngược lại",
    body: `
      <p class="lede">Nếu một nền có thể làm một màu trông như hai, thì nó cũng có thể làm hai màu trông như một.</p>
      <p>Ở đây các ô vuông nhỏ là những màu xám khác nhau. Ô bên trái tối hơn (${Ls} ${r(M.ALB_L[1][0])}) và ô bên phải sáng hơn (${Ls} ${r(M.ALB_L[1][1])}). Ô tối nằm trên nền đen, thứ làm nó sáng lên. Ô sáng nằm trên nền trắng, thứ làm nó tối đi. Mỗi ô bị đẩy về phía giữa, và hai ô trông gần nhau. Chỉ có cây cầu, một dải của mỗi màu xám ghép cạnh nhau, cho thấy chúng thực sự khác nhau bao nhiêu.</p>
      <p>Học trò của Albers làm những bài tập như thế này với giấy màu: một màu được làm cho trông như hai, hai màu làm cho trông như một, các tờ giấy đục được sắp xếp để trông như trong suốt. Các kỹ năng 2-D trong thang chấm bao gồm <b>độ đục</b> (opacity) và <b>độ trong suốt</b> (transparency), và cả hai đều có thể tạo ra chỉ từ màu phẳng.</p>
      <p>Một hiệu ứng liên quan là <b>pha màu quang học</b>. Những nét nhỏ của hai màu đặt cạnh nhau hòa vào nhau trong mắt khi nhìn từ xa, như các chấm của một hình in.</p>
      <p>Điều này có nghĩa gì khi chỉnh sửa: khi một màu “trông sai”, cách sửa thường là đổi màu bên cạnh nó, không phải đổi chính màu đó.</p>`,
    cam: { target: [ST.albers, 1.6, 0], az: -4, el: 6, dist: 48 }, lit: 'bridge', look: { two: 1 }, scene: 'albers',
    fig: "Hai màu xám, một vẻ ngoài",
  },
  {
    kicker: '3.8', title: "Độ đậm nhạt trong màu", sub: "kiểm tra bảng màu trong thang xám",
    body: `
      <p class="lede">Sắc độ thu hút sự chú ý, nhưng độ đậm nhạt mới làm phần lớn công việc. Một thiết kế được đọc, từ xa và trong một ảnh chụp nhỏ, qua các vùng sáng và tối của nó.</p>
      <p>Hình kiểm tra hai bảng màu giả định bằng cách chuyển chúng sang thang xám, như bản photocopy đen trắng sẽ cho thấy.</p>
      ${tbl(['palette', "màu và " + Ls, 'spread'], [['before', M.BEFORE.map(p => `${p.name} ${r(p.L)}`).join(', '), r(M.spread(M.BEFORE))], ['after', M.AFTER.map(p => `${p.name} ${r(p.L)}`).join(', '), r(M.spread(M.AFTER))]])}
      <p>Bảng màu đầu có ba màu khác nhau rõ rệt nhưng gần như tan vào một màu xám: chúng chỉ cách nhau ${r(M.spread(M.BEFORE))} điểm về độ sáng. Ở nơi một màu đỏ và một màu xanh lam cùng độ đậm nhạt gặp nhau, đường biên có vẻ rung, vì mắt thấy sự đổi sắc độ nhưng không tìm thấy đường biên về độ đậm nhạt. Bảng màu đã sửa giữ nguyên các sắc độ và trải độ đậm nhạt của chúng ra cách nhau ${r(M.spread(M.AFTER))} điểm. Giờ các hình giữ được với nhau cả trong thang xám.</p>
      <p>Để kiểm tra một bảng màu, hãy chụp tác phẩm ở chế độ đen trắng, giảm bão hòa một bản sao trong phần mềm chỉnh sửa, hoặc nheo mắt cho đến khi các sắc độ nhòa đi. Nếu hình ảnh rã ra, vấn đề nằm ở độ đậm nhạt, không phải sắc độ. Hãy lên kế hoạch cấu trúc độ đậm nhạt trước (thang chín bậc ở mục 3.1 là công cụ), rồi chọn sắc độ cho phù hợp.</p>`,
    cam: { target: [ST.grey, 1.8, 0], az: -4, el: 6, dist: 46 }, lit: 'before', look: {}, scene: 'grey',
    fig: "Các bảng màu, rồi thang xám của chúng",
  },
  {
    kicker: '3.9', title: "Màu để nhấn mạnh", sub: "một điểm nhấn giữa các màu trung tính",
    body: `
      <p class="lede">Mắt nhìn trước hết vào nơi có độ tương phản lớn nhất. Màu sắc là cách nhanh nhất để tạo ra nơi đó.</p>
      <p>Trong hình, chín hình dùng chung một màu xám, và một màu đỏ bão hòa duy nhất di chuyển từ hình này sang hình khác. Bất cứ nơi nào nó đến, nó trở thành <b>tiêu điểm</b>. Hình dạng và kích thước của nó không đổi. Chỉ có màu của nó đổi.</p>
      <p>Các cách tạo nhấn mạnh bằng màu:</p>
      <ul>
        <li><b>độ bão hòa</b>: một màu rực giữa những màu dịu;</li>
        <li><b>sắc độ</b>: một màu bổ túc đặt trên nền màu đối của nó, chẳng hạn một mảng cam nhỏ trong thiết kế xanh lam;</li>
        <li><b>nhiệt độ màu</b>: một điểm nhấn ấm trong thiết kế lạnh (nó cũng tiến lên);</li>
        <li><b>độ đậm nhạt</b>: tương phản sáng–tối mạnh nhất đặt ở tiêu điểm.</li>
      </ul>
      <p>Sự nhấn mạnh phụ thuộc vào <b>tỉ lệ</b>. Một vùng nhỏ màu rực vẫn giữ vững được trước một vùng lớn màu dịu. Cho điểm nhấn quá nhiều diện tích và nó trở thành nền. Trong thiết kế đồ họa, màu sắc còn tạo <b>thứ bậc</b>: một màu cho tiêu đề, một màu cho liên kết, một màu thứ ba cho cảnh báo, và dùng nhất quán ở mọi nơi.</p>
      <p>Hãy mô tả bằng minh chứng thị giác: điều gì được nhấn mạnh, bằng chiều nào của màu sắc, và so với cái gì.</p>`,
    cam: { target: [ST.emph, 2.2, 0], az: -4, el: 8, dist: 48 }, lit: 'accent', look: { uni: 0 }, scene: 'emph',
    fig: "Một điểm nhấn, tiêu điểm",
  },
  {
    kicker: '3.9', title: "Màu cho sự thống nhất và cảm xúc", sub: "một bảng màu hạn chế, được lặp lại",
    body: `
      <p class="lede">Lặp lại một màu gắn các phần của tác phẩm lại với nhau. Bảng màu chung tạo nên cảm xúc của tác phẩm.</p>
      <p>Ở trang này chín hình dùng một họ sắc độ, các màu xanh lam ở ${M.UNITY.length} độ đậm nhạt khác nhau, và điểm nhấn đỏ vẫn còn. Màu xanh lam lặp lại tạo <b>thống nhất</b>. Các độ đậm nhạt thay đổi tạo <b>đa dạng</b> bên trong đó. Màu đỏ vẫn dẫn mắt, giờ còn mạnh hơn, vì nó là sắc độ ấm duy nhất trong một thiết kế lạnh.</p>
      <ul>
        <li><b>Bảng màu hạn chế</b>: vài màu, cùng các sắc nhạt, sắc đậm và sắc xám của chúng, dùng trong toàn bộ tác phẩm.</li>
        <li><b>Lặp lại</b>: mỗi màu quan trọng xuất hiện ở nhiều chỗ, để mắt di chuyển giữa chúng (đây là <b>nhịp điệu</b> và <b>chuyển động</b>).</li>
        <li><b>Một hỗn hợp chung</b>: pha một chút của một màu vào tất cả các màu khác kéo chúng lại gần nhau.</li>
      </ul>
      <p><b>Cảm xúc</b> đến từ cả ba chiều cùng nhau. Sắc độ lạnh, độ bão hòa thấp và độ đậm nhạt gần nhau gợi cảm giác tĩnh lặng hoặc u buồn. Sắc độ ấm, độ bão hòa cao và tương phản độ đậm nhạt mạnh gợi cảm giác sôi nổi hoặc căng thẳng. Ý nghĩa cũng phụ thuộc vào văn hóa và bối cảnh: màu trắng được mặc trong đám cưới ở một số nền văn hóa và trong tang lễ ở những nền văn hóa khác.</p>
      <p>Qua một Sustained Investigation, bảng màu có thể là một trong những sợi chỉ khiến 15 hình ảnh đọc như một cuộc tìm tòi, và một sự thay đổi bảng màu có chủ ý là minh chứng thị giác của sự thử nghiệm và chỉnh sửa.</p>`,
    cam: { target: [ST.emph, 2.2, 0], az: -4, el: 8, dist: 48 }, lit: 'layout', look: { uni: 1 }, scene: 'emph',
    fig: "Một họ sắc độ, một điểm nhấn",
  },
  {
    kicker: '3.10', title: "Màn hình và bản in", sub: "RGB, CMYK và gam màu",
    body: `
      <p class="lede">Một màu trên màn hình và cùng màu ấy trên giấy được tạo ra theo hai cách đối lập, và chúng không có cùng phạm vi.</p>
      <ul>
        <li><b>Màn hình</b> pha ánh sáng (cộng màu, RGB). Mỗi điểm ảnh đặt đỏ, lục và lam, mỗi màu ở một trong ${M.LEVELS} mức trong màu 8 bit thông thường: ${M.LEVELS}<sup>3</sup> = ${M.COMBOS.toLocaleString('en-US')} tổ hợp. Màu thường được viết ở dạng thập lục phân, mỗi màu đỏ, lục, lam hai chữ số.</li>
        <li><b>Bản in</b> pha mực (trừ màu, CMYK). Những chấm li ti lục lam, đỏ tươi, vàng và đen, theo một kiểu gọi là <b>bán sắc</b> (halftone), hòa vào nhau trong mắt.</li>
      </ul>
      <p><b>Gam màu</b> (gamut) của một thiết bị là phạm vi các màu nó có thể tái tạo. Hình minh họa vẽ mọi màu ta nhìn thấy được thành đường viền ngoài cùng. Bên trong là tam giác các màu mà ánh sáng RGB của màn hình có thể pha ra, và bên trong nữa là vùng nhỏ hơn mà máy in CMYK in được. Chấm đỏ là một màu trên màn hình. Khi còn nằm trong vùng in, nó in ra giống như trông thấy. Khi đi ra ngoài, máy in phải thay bằng màu gần nhất mà nó tạo được, và các màu rực trên màn hình in ra xỉn hơn.</p>
      <p>Trong thực hành, hãy chuyển tệp dùng để in sang CMYK sớm, và xem trước bằng soft-proofing hoặc cảnh báo ngoài gam màu. Hãy dự kiến rằng các màu xanh lam, xanh lá và cam rực rỡ sẽ mất bớt cường độ.</p>
      <p>Với hồ sơ, chiều hướng lại ngược lại. Giám khảo chấm hình ảnh trên màn hình, nên hãy chụp mỗi tác phẩm trong ánh sáng đều và chỉnh hình ảnh cho đến khi màu của nó khớp với tác phẩm.</p>`,
    cam: { target: [ST.gamut, 1.6, 0], az: -4, el: 6, dist: 40 }, lit: 'cmyk', look: {}, scene: 'gamut',
    fig: "Cái gì in được, trong những gì hiện ra",
  },
];

const sch = () => [...M.FAR, ...M.NEAR].map(k => M.SCHEMES[k]);
export const PLATES = {
  swatch: { text: "Mẫu màu: một ô xám với các lớp phim của các sắc độ từ đỏ vòng sang lam, và của trắng và đen, phủ lên trên. Mỗi màu trong vòng lặp là một sự pha trộn thật của các lớp đó.", facts: s => { const d = dims(s); return [['hue', d.sat < 0.02 ? "không có (xám)" : d.name], ['lightness', `L* ${r(d.L)}`], ['saturation', pc(d.sat)]]; } },
  hueDial: { text: "Sắc độ: họ màu, như một vị trí trên vòng màu.", facts: s => [["đang chỉ vào", dims(s).name], ["đang thay đổi", dims(s).phase]] },
  valueScale: { text: `Độ đậm nhạt: thang ${M.STEPS} bậc từ gần đen đến trắng, làm bằng các lớp mực phủ trên giấy trắng.`, facts: s => [["mẫu màu ở bậc", M.stepAt(dims(s).L).toFixed(1)], ["bước 1", `L* ${r(M.STEP_L[0])}`], [`step ${M.STEPS}`, `L* ${r(M.STEP_L[M.STEPS - 1])}`]] },
  satStrip: { text: "Độ bão hòa: sắc độ hiện tại nhạt dần thành màu xám có cùng độ sáng với nó. Màu xám bên dưới các lớp phim được pha để khớp với sắc độ về độ sáng.", facts: s => [['now', pc(dims(s).sat)], ['hue', dims(s).name], ['grey', `L* ${r(dims(s).hueL)}`]] },
  wheel: { text: `Vòng màu của họa sĩ: ${M.N} sắc độ, màu vàng ở trên cùng.`, facts: s => { const k = M.cycle(s, 'wheel', 3).k; return [['lifted', `${M.ORDERS[k]} hues`], ["chúng là", M.ofOrder(k).map(M.hue).join(', ')]]; } },
  mixlines: { text: "Mỗi đường nối một sắc độ với một trong hai sắc độ dùng để pha ra nó.", facts: () => M.ofOrder(1).map(i => [M.hue(i), M.parents(i).map(M.hue).join(' + ')]) },
  wheel2: { text: "Vẫn vòng màu ấy. Một bảng phối màu là một tập các vị trí trên đó, nên nó hoạt động như nhau từ bất kỳ sắc độ xuất phát nào.", facts: () => [["bước quanh vòng", `${M.N}, mỗi bước ${M.DEG}°`]] },
  scheme: { text: "Hình dạng của bảng phối màu: một đường thẳng qua tâm, một tam giác hẹp, một tam giác đều, một cung ngắn, hoặc một vị trí duy nhất.", facts: () => sch().map(x => [x.name, x.at.map(M.hue).join(', ')]) },
  tints: { text: "Sắc nhạt: màu đỏ pha thêm trắng, mỗi bước sáng hơn và mềm hơn.", facts: () => M.AMOUNTS.map((a, j) => [`+${pc(a)} trắng`, `L* ${r(M.MIX_L[0][j])}`]) },
  shades: { text: "Sắc đậm: màu đỏ pha thêm đen, mỗi bước tối hơn.", facts: () => M.AMOUNTS.map((a, j) => [`+${pc(a)} đen`, `L* ${r(M.MIX_L[1][j])}`]) },
  tones: { text: "Sắc xám: màu đỏ pha thêm màu xám cùng độ đậm nhạt của nó. Độ bão hòa giảm trong khi độ đậm nhạt hầu như không đổi.", facts: () => M.AMOUNTS.map((a, j) => [`+${pc(a)} xám`, `L* ${r(M.MIX_L[2][j])}`]) },
  additive: { text: "Ánh sáng đỏ, lục và lam trên nền đen. Ở chỗ chúng chồng lên nhau, chúng cộng lại: sáng hơn, hướng về màu trắng.", facts: s => [['overlapping', M.allOn(mixD(s)) ? "cả ba" : M.pairOn(mixD(s)) ? "theo từng cặp" : "chưa"], ...M.ADD.pairs.map((p, i) => [`${M.ADD.names[i]} + ${M.ADD.names[(i + 1) % 3]}`, p]), ["cả ba", M.ADD.all]] },
  subtractive: { text: "Mực cyan, magenta và vàng trên nền trắng. Mỗi loại hấp thụ một phần ánh sáng; cùng nhau chúng hấp thụ nhiều hơn: tối hơn, hướng về màu đen.", facts: () => [["lục lam hấp thụ", 'red'], ["đỏ tươi hấp thụ", 'green'], ["vàng hấp thụ", 'blue'], ...M.SUB.pairs.map((p, i) => [`${M.SUB.names[i]} + ${M.SUB.names[(i + 1) % 3]}`, p]), ["cả ba", M.SUB.all]] },
  plane: { text: "Mặt phẳng tranh: bề mặt phẳng mà các mẫu màu thật sự nằm trên đó.", facts: () => [["chiều sâu thật", 'none']] },
  warm: { text: "Các mẫu màu nóng (cam, đỏ) và các bóng mờ cho thấy chúng có vẻ nằm ở đâu: ở phía trước mặt phẳng.", facts: s => [["có vẻ nhô ra phía trước", `${(M.TEMP.depth * M.tempU(M.U(s, 'temp'))).toFixed(1)} đơn vị (minh họa)`]] },
  cool: { text: "Các mẫu màu lạnh (xanh lam nhạt, xanh lam) và bóng mờ của chúng ở phía sau mặt phẳng.", facts: () => [["tends to", 'recede']] },
  grounds: { text: "Hai nền: đen ở bên trái, trắng ở bên phải.", facts: () => [['black', `L* ${r(M.L.ink)}`], ['white', `L* ${r(M.L.paper)}`]] },
  inners: { text: "Các ô vuông nhỏ. Ở trang đầu chúng là một màu xám; ở trang sau, là hai màu xám khác nhau.", facts: () => [["một màu xám", `L* ${r(M.ALB_L[0][0])}`], ["hai màu xám", `L* ${r(M.ALB_L[1][0])} và ${r(M.ALB_L[1][1])}`]] },
  bridge: { text: "Cây cầu: một dải cùng loại sơn với mỗi ô vuông, ghép ngang qua hai nền. Nó cho thấy điều mà mắt che giấu.", facts: s => [['now', M.bridgeU(M.U(s, 'albers')) > 0.5 ? 'joined' : 'apart']] },
  before: { text: "Một bảng màu ba sắc độ có độ đậm nhạt gần bằng nhau (giả định). Trong thang xám, nó đổ sập.", facts: () => M.BEFORE.map(p => [p.name, `L* ${r(p.L)}`]) },
  after: { text: "Cũng những sắc độ đó, đã chỉnh sửa: màu xanh lam tách thành một sắc đậm và một sắc nhạt (giả định).", facts: () => M.AFTER.map(p => [p.name, `L* ${r(p.L)}`]) },
  scan: { text: "Một bộ lọc thang xám lướt qua các bảng màu: nó giữ độ đậm nhạt của mỗi màu và bỏ đi sắc độ cùng độ bão hòa.", facts: () => [["trước: chênh lệch", `${r(M.spread(M.BEFORE))}`], ["sau: chênh lệch", `${r(M.spread(M.AFTER))}`]] },
  layout: { text: "Chín hình trên một trang. Màu xám ở một trang; ở trang kế, một họ xanh lam ở chín độ đậm nhạt.", facts: () => [["lớp phim xanh lam", M.UNITY.map(pc).join(', ')]] },
  accent: { text: "Điểm nhấn: màu ấm bão hòa duy nhất, nên mắt nhìn vào nó trước.", facts: s => [["hiện ở", `hình ${M.ACCENT[M.cycle(s, 'emph', M.ACCENT.length).k] + 1} trên ${M.SHAPES.length}`]] },
  visible: { text: "Mọi màu mà con người nhìn thấy được, vẽ thành đường viền (sơ đồ, không phải số đo).", facts: () => [['contains', "cả hai gam màu"]] },
  rgb: { text: "Gam màu của màn hình: các màu mà ánh sáng đỏ, lục và lam của nó có thể pha ra. Ba góc là ba màu cơ bản.", facts: () => [["tổ hợp, 8 bit", M.COMBOS.toLocaleString('en-US')]] },
  cmyk: { text: "Gam màu in: những gì mực lục lam, đỏ tươi, vàng và đen in được. Nó nhỏ hơn gam màu của màn hình (sơ đồ).", facts: s => [["chấm đỏ", M.inside(M.CMYK, M.gamutDot(M.U(s, 'gamut'))) ? "bên trong: in ra như trông thấy" : "bên ngoài: chuyển sang màu in được gần nhất"]] },
  swatchDot: { text: "Một màu trên màn hình, di chuyển theo vòng lặp. Chấm xám là màu mà nó sẽ in ra.", facts: s => [["trong RGB", M.inside(M.RGB, M.gamutDot(M.U(s, 'gamut'))) ? 'yes' : 'no'], ["trong CMYK", M.inside(M.CMYK, M.gamutDot(M.U(s, 'gamut'))) ? 'yes' : 'no']] },
};
