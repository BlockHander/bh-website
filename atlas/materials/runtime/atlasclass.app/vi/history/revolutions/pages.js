// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const ev = s => M.EVENTS.find(e => e.short === s).y;
const nat = k => M.NATIONS.find(r => r.key === k);
const n = x => x.toLocaleString('en-US');
const S = M.SHARE, Y = M.SHARE_YEARS, F = M.FINANCE, L = M.LABOR, T = M.TEXTILE, R = M.FIRSTS;
const sh = (k, y) => `${M.shareCol(k, y)}%`;
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;

export const PAGES = [
  {
    kicker: "Chủ đề 5", title: "Các cuộc cách mạng", sub: "khoảng 1750–1900",
    body: `
      <p class="lede">Giữa ${M.PERIOD.from} và ${M.PERIOD.to}, hai loại cách mạng đã làm thay đổi thế giới. Các cuộc cách mạng chính trị, được nuôi dưỡng bởi tư tưởng Khai sáng, lật đổ các vị vua và các đế quốc khắp vùng Đại Tây Dương, đồng thời truyền bá những quan niệm mới về quyền con người, dân tộc và chính quyền của nhân dân. Cách mạng Công nghiệp, bắt đầu ở Anh, dùng than và hơi nước để sản xuất hàng hoá trong các nhà máy, và chuyển của cải cùng quyền lực sang những quốc gia công nghiệp hoá.</p>
      <p>Chủ đề này có ba ý lớn. Thứ nhất, <b>tư tưởng Khai sáng</b> thách thức quyền uy của các vua chúa và giáo hội, đồng thời khơi nguồn cho các cuộc cách mạng, chủ nghĩa dân tộc và các phong trào mở rộng quyền. Thứ hai, <b>công nghiệp hoá</b>, nhờ máy móc mới và nhiên liệu hoá thạch, lan từ Anh sang Tây Âu, Hoa Kỳ, Nga và Nhật Bản, trong khi tỉ trọng sản xuất công nghiệp thế giới của Ấn Độ và Trung Quốc sụt giảm. Thứ ba, <b>chủ nghĩa tư bản công nghiệp làm thay đổi xã hội</b>: các giai cấp mới, các thành phố mới, các hệ tư tưởng mới như chủ nghĩa xã hội, cùng những cải cách và sự phản kháng đáp lại.</p>
      <p>Năm ${M.PERIOD.from}, gần như toàn bộ châu Mỹ bị cai trị từ châu Âu. Đến năm ${M.PERIOD.to}, hầu hết châu Mỹ đã độc lập, còn Ý và Đức, vốn bị chia cắt hàng thế kỷ, đã trở thành những quốc gia thống nhất. Cũng trong những năm ấy, các tuyến đường sắt, tàu hơi nước và điện báo đầu tiên đã nối thế giới thành một nền kinh tế duy nhất, do một vài nước công nghiệp điều hành.</p>
      <p>Hình vẽ là thế giới Đại Tây Dương khi thời kỳ này trôi qua từng năm: ${red('red')} các quốc gia mới khi mỗi nước giành độc lập hoặc thống nhất (và nước Pháp trong lúc đang cách mạng, ${M.FRANCE_REV[0]}–${M.FRANCE_REV[1]}), ${blue('blue')} các thuộc địa vẫn bị cai trị từ châu Âu, màu xám là chính quốc của các đế quốc.</p>
      <table class="data">
        <tr><th>bài</th><th></th></tr>
        <tr><td>5.1</td><td>Thời đại Khai sáng</td></tr>
        <tr><td>5.2</td><td>Chủ nghĩa dân tộc và các cuộc cách mạng, 1750–1900</td></tr>
        <tr><td>5.3</td><td>Cách mạng Công nghiệp bắt đầu</td></tr>
        <tr><td>5.4</td><td>Công nghiệp hoá lan rộng, 1750–1900</td></tr>
        <tr><td>5.5</td><td>Công nghệ của thời đại công nghiệp</td></tr>
        <tr><td>5.6</td><td>Công nghiệp hoá: vai trò của chính phủ, 1750–1900</td></tr>
        <tr><td>5.7</td><td>Những phát triển và đổi mới kinh tế trong thời đại công nghiệp</td></tr>
        <tr><td>5.8</td><td>Các phản ứng trước nền kinh tế công nghiệp, 1750–1900</td></tr>
        <tr><td>5.9</td><td>Xã hội và thời đại công nghiệp</td></tr>
        <tr><td>5.10</td><td>Sự tiếp nối và thay đổi trong thời đại công nghiệp</td></tr>
      </table>
      <p>Chủ đề 5 chiếm khoảng ${M.PERIOD.examShare} đề thi AP.</p>`,
    cam: { target: [ST.atl - 0.5, 0, 0.8], az: 0, el: 66, dist: 76 }, lit: 'nations', look: { rev: 0 }, scene: 'atl',
    fig: "Thế giới Đại Tây Dương, 1750–1900",
  },
  {
    kicker: '5.1', title: "Thời đại Khai sáng", sub: "lí trí áp dụng vào con người và quyền lực",
    body: `
      <p class="lede">Khai sáng là một phong trào trí tuệ của những năm 1600 và 1700, đem phương pháp của Cách mạng Khoa học (quan sát, thí nghiệm và lí trí) áp dụng vào xã hội loài người. Nếu tự nhiên vận hành theo những quy luật mà lí trí có thể khám phá, thì chính quyền, tôn giáo và kinh tế cũng có thể được đánh giá bằng lí trí, thay vì bằng truyền thống hay mặc khải.</p>
      <p>Các nhà tư tưởng Khai sáng <b>đặt lại vị trí của tôn giáo trong đời sống công cộng</b> và khẳng định <b>lí trí cao hơn mặc khải</b>. Nhiều người trong số họ theo <b>thuyết thần giáo (deism)</b>, tin rằng đấng sáng tạo đã tạo ra vũ trụ rồi để nó vận hành theo quy luật tự nhiên. Họ gặp nhau trong các salon và quán cà phê, và truyền bá ý tưởng qua sách in, tập sách mỏng và bộ <i>Encyclopédie</i> (Bách khoa toàn thư) nổi tiếng do Denis Diderot biên tập.</p>
      <table class="data">
        <tr><th>nhà tư tưởng</th><th>tác phẩm</th><th>ý tưởng</th></tr>
        ${M.BOOKS.map(b => `<tr><td>${b.who}</td><td><i>${b.title}</i> (${b.y})</td><td>${b.idea}</td></tr>`).join('')}
      </table>
      <p><b>John Locke</b> cho rằng con người có các quyền tự nhiên về sự sống, tự do và tài sản, rằng chính quyền dựa trên <b>sự đồng thuận của người bị trị</b>, và rằng người dân có thể lật đổ một chính quyền xâm phạm các quyền của họ. <b>Rousseau</b> cho rằng chủ quyền thuộc về toàn thể nhân dân: <b>khế ước xã hội</b> và ý chí chung. Cuốn sách của ông mở đầu: “Con người sinh ra tự do, nhưng ở đâu cũng bị xiềng xích.” <b>Montesquieu</b> đề xuất chia quyền lực thành các nhánh lập pháp, hành pháp và tư pháp để mỗi nhánh kiềm chế các nhánh còn lại. <b>Voltaire</b> chống lại sự bất khoan dung tôn giáo và sự kiểm duyệt. <b>Adam Smith</b> áp dụng lí trí vào kinh tế (5.7).</p>
      <p>Những ý tưởng này đi thẳng vào các văn kiện cách mạng. <b>Tuyên ngôn Độc lập</b> (${M.DOCS[0].y}) khẳng định “mọi người sinh ra đều bình đẳng, được Đấng Tạo hoá ban cho những quyền không thể chuyển nhượng, trong đó có quyền được sống, quyền tự do và quyền mưu cầu hạnh phúc”, tức là các quyền tự nhiên của Locke được nhắc lại. <b>Tuyên ngôn Nhân quyền và Dân quyền</b> của Pháp (${M.DOCS[1].y}) tuyên bố rằng “người ta sinh ra và luôn luôn tự do và bình đẳng về quyền lợi” và rằng luật pháp là “sự biểu hiện của ý chí chung”.</p>
      <p><b>Mở rộng quyền.</b> Tư tưởng Khai sáng khiến nhiều người đặt lại vấn đề về các quan hệ xã hội hiện có, góp phần vào <b>sự mở rộng quyền</b>: quyền bầu cử rộng hơn, việc xoá bỏ chế độ nô lệ và chấm dứt chế độ nông nô. Phụ nữ cũng đòi quyền của mình: Olympe de Gouges đáp lại Tuyên ngôn Nhân quyền bằng Tuyên ngôn Quyền của phụ nữ và nữ công dân (1791), còn Mary Wollstonecraft lập luận cho việc giáo dục và bình đẳng của phụ nữ. Cuộc đấu tranh diễn ra chậm và không đồng đều:</p>
      <table class="data">
        <tr><th>năm</th><th>thay đổi</th></tr>
        ${M.RIGHTS.map(r => `<tr><td>${r.y}</td><td>${r.what}</td></tr>`).join('')}
      </table>
      <p>Hình vẽ lấp đầy một giá sách khi năm tháng trôi qua: mỗi cuốn sách rơi vào giá vào năm nó được xuất bản; những cuốn ${red('red')} là những cuốn mà các bản tuyên ngôn cách mạng (${blue('blue')}) đã dựa vào, và một sợi chỉ nối mỗi cuốn với văn kiện mà nó nuôi dưỡng.</p>`,
    cam: { target: [ST.books + 0.4, 1.6, 0], az: 0, el: 14, dist: 33 }, lit: 'locke', look: { rev: 0 }, scene: 'books',
    fig: "Những cuốn sách và các bản tuyên ngôn mà chúng nuôi dưỡng",
  },
  {
    kicker: '5.2', title: "Chủ nghĩa dân tộc và các cuộc cách mạng trong giai đoạn 1750–1900", sub: "từ thế giới Đại Tây Dương lan ra ngoài",
    body: `
      <p class="lede">Tư tưởng Khai sáng cùng sự bất mãn ngày càng lớn với chế độ quân chủ và sự cai trị của đế quốc đã thúc đẩy một làn sóng cách mạng quanh Đại Tây Dương. Đồng thời, <b>chủ nghĩa dân tộc</b>, ý thức thuộc về một dân tộc được xác định bởi chung ngôn ngữ, tôn giáo, phong tục và lãnh thổ, trở thành một trong những sức mạnh lớn nhất của chính trị.</p>
      <p><b>Cách mạng Mỹ</b> (1775–1783). Anh đánh thuế mười ba thuộc địa của mình để trả cho Chiến tranh Bảy năm; những người dân thuộc địa, không có đại diện trong Nghị viện, đã chống lại. Tuyên ngôn Độc lập (${ev("Độc lập")}) biện minh cho cuộc nổi dậy bằng các quyền tự nhiên; nền độc lập giành được năm ${nat('us').d1}, và Hiến pháp 1787 lập ra một <b>nước cộng hoà dân chủ</b> với quyền lực được phân chia.</p>
      <p><b>Cách mạng Pháp</b> (từ ${ev("Cách mạng Pháp")}). Một chế độ quân chủ phá sản triệu tập Hội nghị các đẳng cấp; Đẳng cấp thứ ba, tức thường dân, tự tuyên bố là Quốc hội. Đám đông tấn công ngục Bastille ngày 14 tháng 7 năm ${ev("Cách mạng Pháp")}; Quốc hội xoá bỏ các đặc quyền phong kiến và ban hành Tuyên ngôn Nhân quyền. Pháp trở thành nước cộng hoà năm 1792 và xử tử Louis XVI năm 1793; phái Jacobin cấp tiến cai trị bằng Chính sách khủng bố (1793–1794). <b>Napoléon Bonaparte</b> nắm quyền năm 1799 và tự xưng hoàng đế năm ${M.FRANCE_REV[1]}. Các cuộc chinh phạt của ông lan truyền sự bình đẳng trước pháp luật của cách mạng (Bộ luật Napoléon) khắp châu Âu, và khơi dậy chủ nghĩa dân tộc chống lại sự cai trị của Pháp.</p>
      <p><b>Cách mạng Haiti</b> (${ev('Saint-Domingue')}–${ev('Haiti')}). Saint-Domingue, thuộc địa giàu nhất của Pháp, có khoảng ${n(M.SAINT_DOMINGUE.enslaved)} người nô lệ và chỉ khoảng ${n(M.SAINT_DOMINGUE.white)} người da trắng (các ước tính khác nhau). Những người nô lệ nổi dậy năm ${ev('Saint-Domingue')}; dưới sự lãnh đạo của <b>Toussaint Louverture</b>, một cựu nô lệ, họ giành được tự do, và sau khi Napoléon tìm cách khôi phục chế độ nô lệ, Jean-Jacques Dessalines tuyên bố <b>Haiti</b> độc lập năm ${ev('Haiti')}: cuộc nổi dậy của nô lệ duy nhất thành công trong việc lập nên một quốc gia.</p>
      <p><b>Độc lập ở châu Mỹ Latinh</b> (1810–1826). Cuộc xâm lược Tây Ban Nha của Napoléon năm 1808 làm suy yếu quyền lực của hoàng gia. <b>Người Creole</b> (criollo), những người da trắng sinh ra ở châu Mỹ và bị chặn khỏi các chức vụ cao nhất do người peninsulare nắm giữ, đã lãnh đạo các phong trào. <b>Simón Bolívar</b> giải phóng miền bắc Nam Mỹ (trong thời gian lưu vong, ông viết Bức thư Jamaica, ${M.REVS.find(r => r.name === 'Kingston').y}, trình bày lí lẽ cho độc lập và một nền cộng hoà); <b>José de San Martín</b> vượt dãy Andes để giải phóng Chile (${nat('chile').d1}) và Peru; trận <b>Ayacucho</b> (${ev("Ayacucho")}) chấm dứt quyền lực của Tây Ban Nha ở Nam Mỹ. Ở Mexico, linh mục <b>Miguel Hidalgo</b> kêu gọi người nghèo nổi dậy năm ${ev("Hidalgo")}; độc lập đến vào năm ${nat('mexico').d1}. <b>Brazil</b> tách khỏi Bồ Đào Nha gần như trong hoà bình năm ${nat('brazil').d0} dưới thời Pedro I. Nền độc lập phần lớn vẫn giữ tầng lớp tinh hoa Creole ở vị trí đứng đầu. Trước đó, cuộc nổi dậy ở vùng Andes của <b>Túpac Amaru II</b> (1780–1781), một người lai mestizo tự nhận là hậu duệ của người Inca, đã thách thức sự cai trị của Tây Ban Nha và bị dập tắt.</p>
      <p><b>Chủ nghĩa dân tộc và sự thống nhất.</b> Những người theo chủ nghĩa dân tộc gắn một dân tộc với biên giới của một quốc gia, và một số muốn hợp nhất những vùng đất bị chia cắt. Ở Ý, thủ tướng của Piedmont-Sardinia là <b>Camillo di Cavour</b> dùng ngoại giao và chiến tranh, còn đội quân tình nguyện của <b>Giuseppe Garibaldi</b> chiếm miền nam; Vương quốc Ý được tuyên bố thành lập năm ${ev('Italy')} và chiếm Roma năm 1870. Ở Đức, <b>Otto von Bismarck</b> của Phổ thực hành <b>Realpolitik</b>, tức chính trị quyền lực, và thắng ba cuộc chiến ngắn (Đan Mạch 1864, Áo 1866, Pháp 1870–1871); Đế quốc Đức được tuyên bố thành lập năm ${ev('Germany')}. Ở nơi khác, chủ nghĩa dân tộc thách thức các đế quốc: Hy Lạp tách khỏi người Ottoman (${nat('greece').d0}–${nat('greece').d1}); ở Philippines, <b>Phong trào Tuyên truyền</b> của José Rizal gây sức ép đòi Tây Ban Nha cải cách trong những năm 1880 và 1890, và cách mạng nổ ra năm 1896.</p>
      <p><b>Các hệ tư tưởng mới.</b> Sự bất mãn với chế độ quân chủ thúc đẩy <b>dân chủ</b> và <b>chủ nghĩa tự do</b>: hiến pháp, các cơ quan dân cử, quyền cá nhân và thị trường tự do. Năm ${ev("Châu Âu nổi dậy")}, các cuộc cách mạng quét qua châu Âu; hầu hết thất bại, nhưng chúng lan truyền những đòi hỏi về hiến pháp và thống nhất dân tộc.</p>
      <p>Hình vẽ là cùng bản đồ Đại Tây Dương ấy với các cuộc cách mạng là những chiếc ghim, mỗi chiếc nhô lên vào năm của nó.</p>`,
    cam: { target: [ST.atl + 0.5, 0, 0.8], az: 0, el: 62, dist: 74 }, lit: 'revs', look: { rev: 1 }, scene: 'revs',
    fig: "Thời đại cách mạng",
  },
  {
    kicker: '5.3', title: "Cách mạng Công nghiệp bắt đầu", sub: "than, hơi nước và nhà máy",
    body: `
      <p class="lede">Cách mạng Công nghiệp là bước chuyển từ làm hàng hoá bằng tay tại nhà hay trong các xưởng thủ công sang làm bằng máy trong các nhà máy, chạy bằng sức nước rồi bằng hơi nước từ than. Nó bắt đầu ở Anh vào nửa sau những năm 1700.</p>
      <p><b>Vì sao Anh đi trước?</b> Nhiều yếu tố hội tụ:</p>
      <table class="data">
        <tr><th>yếu tố</th><th>ở Anh</th></tr>
        <tr><td>than và sắt</td><td>trữ lượng lớn, nằm gần nhau và gần nguồn nước</td></tr>
        <tr><td>sông ngòi, kênh đào và hải cảng</td><td>vận chuyển rẻ; một hòn đảo với bờ biển dài</td></tr>
        <tr><td>cải tiến nông nghiệp</td><td>đất rào, cây trồng mới và luân canh nuôi được nhiều người hơn với ít nông dân hơn</td></tr>
        <tr><td>đô thị hoá và lao động</td><td>dân số tăng, nhiều người bị đẩy khỏi ruộng đất, đi làm thuê lấy lương</td></tr>
        <tr><td>vốn và pháp luật</td><td>ngân hàng, lợi nhuận của thương nhân và sự bảo vệ pháp lí đối với tài sản tư nhân và bằng sáng chế</td></tr>
        <tr><td>đế quốc và thương mại</td><td>tiếp cận tài nguyên (bông, đường) và thị trường ở nước ngoài</td></tr>
      </table>
      <p><b>Công nghiệp hoá sơ khai</b> đến trước: trong hệ thống “phân phối gia công” (putting-out), thương nhân cung cấp len hoặc bông thô cho các gia đình nông thôn kéo sợi và dệt tại nhà. Sau đó, các phát minh đưa việc dệt vào các nhà máy. Máy kéo sợi jenny của James Hargreaves (khoảng ${T.jenny}), khung kéo sợi chạy bằng nước của Richard Arkwright (${T.waterFrame}) và máy kéo sợi mule của Samuel Crompton (${T.mule}) kéo ra sợi; khung dệt chạy bằng máy của Edmund Cartwright (${T.powerLoom}) dệt sợi thành vải. Nhà máy chạy bằng sức nước của Arkwright ở Cromford (${T.cromford}) thường được gọi là <b>nhà máy</b> hiện đại đầu tiên. <b>Hệ thống nhà máy</b> tập trung sản xuất vào một nơi và chia công việc thành những thao tác nhỏ lặp đi lặp lại: <b>chuyên môn hoá lao động</b>.</p>
      <p><b>Hơi nước và nhiên liệu hoá thạch.</b> Động cơ của Thomas Newcomen (${M.ENGINE.newcomen}) bơm nước ra khỏi hầm mỏ nhưng tốn nhiên liệu. <b>James Watt</b> thêm vào một <b>bộ ngưng tụ tách rời</b> (cấp bằng sáng chế ${M.ENGINE.watt}) và, cùng Matthew Boulton, thêm chuyển động quay có thể dẫn động mọi loại máy (${M.ENGINE.rotary}). Động cơ hơi nước giải phóng các nhà máy khỏi sông ngòi. Than đốt nóng các động cơ và, khi nung thành than cốc (Abraham Darby, ${T.darby}), cho ra sắt rẻ. Về sau, <b>động cơ đốt trong</b> (của Nikolaus Otto, ${ev("Động cơ Otto")}) sẽ đốt dầu. <b>Cuộc cách mạng nhiên liệu hoá thạch</b> làm tăng mạnh năng lượng sẵn có cho các xã hội loài người: năng lượng tích trữ hàng triệu năm, thay vì sức cơ bắp, gió, nước và củi.</p>
      <table class="data">
        <tr><th>năm</th>${M.COAL.map(r => `<th>${r[0]}</th>`).join('')}</tr>
        <tr><td>Than của Anh, triệu tấn (khoảng)</td>${M.COAL.map(r => `<td>${r[1]}</td>`).join('')}</tr>
      </table>
      <p>(Ước tính trước năm 1854, số liệu chính thức sau đó.) Hình vẽ là một động cơ có thanh đòn của Watt đang chạy: hơi nước (${red('red')}) từ nồi hơi đẩy pít-tông xuống rồi lên, bộ ngưng tụ lạnh (${blue('blue')}) thu hơi nước đã dùng, thanh đòn bập bênh và tay quay làm bánh đà quay, bánh đà dẫn động nhà máy.</p>`,
    cam: { target: [ST.engine + 1.6, 1.9, 0], az: 0, el: 12, dist: 34 }, lit: 'cylinder', look: { rev: 0 }, scene: 'engine',
    fig: "Một động cơ hơi nước của Watt",
  },
  {
    kicker: '5.4', title: "Công nghiệp hoá lan rộng trong giai đoạn 1750–1900", sub: "sự phân hoá lớn",
    body: `
      <p class="lede">Từ nước Anh, sản xuất bằng nhà máy lan sang các vùng khác của Tây Bắc Âu vào những năm 1800, rồi đến Hoa Kỳ, Nga và Nhật Bản. Nơi nó đến, sản lượng tăng vọt; nơi nó không đến, các ngành nghề cũ mất thị trường.</p>
      <p><b>Bỉ</b>, có than và sắt, là nước đầu tiên trên lục địa theo kịp. <b>Pháp</b> công nghiệp hoá chậm hơn. <b>Các bang Đức</b>, gắn kết trong một liên minh thuế quan (Zollverein, 1834) rồi thống nhất năm ${ev('Germany')}, đến năm 1900 trở thành nước dẫn đầu châu Âu về thép, hoá chất và hàng điện. Ở <b>Hoa Kỳ</b>, Samuel Slater chép từ trí nhớ các máy kéo sợi của Anh (1790), vùng New England đầy những nhà máy dệt, và sau Nội chiến, đường sắt, thép và dầu mỏ biến nước này thành nền kinh tế công nghiệp lớn nhất thế giới. <b>Nga</b> và <b>Nhật Bản</b> công nghiệp hoá muộn và có sự chỉ đạo mạnh của nhà nước (5.6).</p>
      <p><b>Sự suy giảm ở nơi khác.</b> Sản xuất bằng hơi nước ở châu Âu và Hoa Kỳ góp phần làm giảm tỉ trọng sản xuất công nghiệp thế giới của Trung Đông và châu Á. Vải bông của Anh làm bằng máy bán rẻ hơn vải dệt tay của Ấn Độ, nước từng là nhà xuất khẩu hàng dệt lớn nhất thế giới; Ấn Độ trở thành nơi cung cấp bông thô và thị trường tiêu thụ hàng Anh. Ngành đóng tàu ở Ấn Độ và Đông Nam Á, các xưởng sắt ở Ấn Độ và ngành dệt ở Ấn Độ và Ai Cập đều suy giảm.</p>
      <table class="data">
        <tr><th>tỉ trọng sản xuất công nghiệp thế giới, %</th>${Y.map(y => `<th>${y}</th>`).join('')}</tr>
        ${['uk', 'germany', 'france', 'russia', 'usa', 'japan', 'china', 'india'].map(k => `<tr><td>${S[k].name}</td>${S[k].v.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}
        <tr><td>Châu Âu (toàn bộ, gồm cả Nga)</td>${M.SHARE_EUROPE.map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <p>(Ước tính của Paul Bairoch, do Paul Kennedy lập bảng. Các số liệu châu Á thời đầu không chắc chắn, nhưng mọi ước tính đều cho thấy sự chuyển dịch.) Năm ${Y[0]}, Trung Quốc và Ấn Độ cộng lại làm ra ${(M.shareCol('china', 1750) + M.shareCol('india', 1750)).toFixed(1)}% hàng công nghiệp của thế giới còn Anh ${sh('uk', 1750)}; đến năm ${Y[5]}, Trung Quốc và Ấn Độ làm ra ${(M.shareCol('china', 1900) + M.shareCol('india', 1900)).toFixed(1)}%, Anh ${sh('uk', 1900)} và Hoa Kỳ ${sh('usa', 1900)}. Các nhà sử học gọi đây là <b>sự phân hoá lớn</b> giữa phương Tây công nghiệp và phần còn lại.</p>
      <p>Hình vẽ nâng mỗi nước lên theo tỉ trọng của nó khi năm tháng trôi qua: ${red('red')} Anh, Tây Âu và Hoa Kỳ, ${blue('blue')} Trung Quốc và Ấn Độ, màu xám là Nga và Nhật Bản.</p>`,
    cam: { target: [ST.world, 0, 0.6], az: 0, el: 46, dist: 96 }, lit: 'uk', look: { net: 0 }, scene: 'world',
    fig: "Tỉ trọng sản xuất công nghiệp thế giới",
  },
  {
    kicker: '5.5', title: "Công nghệ của thời đại công nghiệp", sub: "đường sắt, tàu hơi nước và điện báo",
    body: `
      <p class="lede">Đường sắt, tàu hơi nước và điện báo giúp con người khám phá, khai thác và liên lạc với các vùng nội địa trên khắp thế giới, làm tăng thương mại và di cư. Khoảng cách, tính bằng thời gian, đã rút ngắn.</p>
      <p><b>Đường sắt.</b> Đầu máy <i>Rocket</i> của George Stephenson thắng các cuộc thi thử năm ${R.rocket}, và tuyến Liverpool–Manchester (${R.lm}) là tuyến đường sắt hơi nước đầu tiên nối hai thành phố. Đường sắt mở ra các lục địa: tuyến đầu tiên của Ấn Độ dài ${R.indiaMiles} dặm từ Bombay năm ${R.india}; đường sắt xuyên lục địa Hoa Kỳ được nối liền năm ${R.uspac}; Canadian Pacific đến Thái Bình Dương năm ${R.cpr}; Nga khởi công tuyến xuyên Siberia năm ${M.WITTE.transsib}. Tàu hoả chở nguyên liệu đến cảng và nhà máy, hàng hoá đến thị trường, và người định cư vào nội địa.</p>
      <p><b>Tàu hơi nước.</b> Hơi nước giải phóng tàu thuyền khỏi gió. Tàu <i>Great Western</i> vượt Đại Tây Dương trong khoảng ${R.gwDays} ngày vào năm ${R.greatWestern}, chỉ bằng khoảng một nửa thời gian của tàu buồm khi đi về phía tây; về sau, các tàu hơi nước bằng sắt và thép còn lớn hơn và nhanh hơn. Tàu hơi nước chạy sông chở hàng và quân lên sông Niger, sông Dương Tử và sông Mississippi. <b>Kênh đào Suez</b> (${R.suez}) rút ngắn hành trình từ Anh đến Ấn Độ hàng nghìn dặm, và các trạm tiếp than cho tàu hơi nước trở thành những phần thưởng của đế quốc.</p>
      <p><b>Điện báo</b> gửi tin nhắn bằng xung điện: tuyến của Samuel Morse từ Washington đến Baltimore khánh thành năm ${R.morse}. Một tuyến cáp dưới Đại Tây Dương hoạt động ngắn ngủi năm ${R.cable1858}; một tuyến bền vững theo sau năm ${R.cable}, và đến năm ${M.ROUTES.find(r => r.key === 'redsea').y}, London có thể liên lạc với Bombay bằng cáp. Tin tức, giá cả và đơn hàng từng mất hàng tuần bằng tàu thì nay chỉ mất vài phút hoặc vài giờ. Điện thoại (${R.telephone}) xuất hiện sau đó.</p>
      <table class="data">
        <tr><th>năm</th><th>tuyến</th><th>loại</th></tr>
        ${M.ROUTES.slice().sort((a, b) => a.y - b.y).map(r => `<tr><td>${r.y}</td><td>${r.name}</td><td>${{ rail: 'railway', cable: "cáp điện báo", steam: "tuyến tàu hơi nước" }[r.kind]}</td></tr>`).join('')}
      </table>
      <p>Những phát minh khác của thời đại: <b>quy trình Bessemer</b> (${ev("Thép Bessemer")}) để luyện thép rẻ, điện chiếu sáng và điện lực, thuốc nhuộm và phân bón hoá học, và động cơ đốt trong. Các nhà sử học đôi khi gọi những điều này là <b>Cách mạng Công nghiệp lần thứ hai</b>.</p>
      <p>Hình vẽ nối các tuyến theo đúng năm của chúng: ${red('red')} đường sắt, ${blue('blue')} cáp điện báo (một bức điện chạy dọc mỗi tuyến), màu xám là các tuyến tàu hơi nước.</p>`,
    cam: { target: [ST.world + 0.5, 0, 0.3], az: 0, el: 66, dist: 94 }, lit: 'rt_suez', look: { net: 1 }, scene: 'net',
    fig: "Đường sắt, tàu hơi nước và cáp",
  },
  {
    kicker: '5.6', title: "Công nghiệp hoá: vai trò của chính phủ trong giai đoạn 1750–1900", sub: "nhà nước xây dựng công nghiệp",
    body: `
      <p class="lede">Ở Anh và Hoa Kỳ, các nhà kinh doanh tư nhân dẫn đầu công nghiệp hoá. Khi sức mạnh của nó trở nên rõ ràng, một số ít quốc gia và chính phủ đã chủ động công nghiệp hoá, bằng tiền của nhà nước, nhà máy của nhà nước và đường sắt do nhà nước xây.</p>
      <p><b>Ai Cập dưới thời Muhammad Ali</b> (trị vì ${M.EGYPT.from}–${M.EGYPT.to}). Viên tổng đốc Ottoman của Ai Cập xây dựng một đội quân hiện đại và, để cung ứng cho nó, lập các <b>nhà máy dệt bông</b>, kho vũ khí và xưởng đóng tàu thuộc sở hữu nhà nước, có cố vấn châu Âu và được chi trả bằng các độc quyền nhà nước đối với những cây trồng như bông sợi dài. Dự án chững lại: hiệp ước Anh–Ottoman năm ${M.EGYPT.balta} mở cửa Ai Cập cho hàng Anh giá rẻ, các cường quốc buộc ông phải thu nhỏ quân đội năm 1841, và các nhà máy suy tàn. Ai Cập trở thành nước xuất khẩu bông thô, nợ nần chồng chất, và Anh chiếm đóng nước này năm ${M.EGYPT.british}.</p>
      <p><b>Nhật Bản thời Minh Trị.</b> Sự xuất hiện của các tàu chiến Hoa Kỳ dưới quyền Matthew Perry (1853–1854) và các hiệp ước bất bình đẳng cho thấy sự yếu kém của Nhật Bản. Trong cuộc <b>Minh Trị Duy Tân</b> năm ${M.MEIJI.y}, các nhà cải cách nhân danh thiên hoàng cầm quyền quyết tâm làm cho Nhật Bản đủ mạnh để chống lại phương Tây: “nước giàu, quân mạnh”. Phái đoàn Iwakura (${M.MEIJI.iwakura[0]}–${M.MEIJI.iwakura[1]}) khảo sát các thể chế phương Tây. Nhà nước bãi bỏ đặc quyền của samurai, ban hành chế độ nghĩa vụ quân sự (${M.MEIJI.conscription}), thuế ruộng đất và hiến pháp (${M.MEIJI.constitution}); xây tuyến đường sắt Tokyo–Yokohama (${M.MEIJI.rail}) và các nhà máy mẫu như nhà máy tơ Tomioka (${M.MEIJI.tomioka}), rồi bán nhiều nhà máy cho các công ty tư nhân, từ đó lớn lên thành <b>zaibatsu</b>, các tập đoàn gia tộc như Mitsui và Mitsubishi. Xưởng thép Yawata do nhà nước điều hành khai trương năm ${M.MEIJI.yawata}. Nhật Bản trở thành một <b>cường quốc</b> công nghiệp và đế quốc: nước này đánh bại Trung Quốc năm 1894–1895 và Nga năm 1904–1905.</p>
      <p><b>Nga.</b> Sau khi giải phóng nông nô (${ev("Giải phóng nông nô")}), các sa hoàng thúc đẩy công nghiệp từ trên xuống. <b>Sergei Witte</b>, bộ trưởng tài chính ${M.WITTE.from}–${M.WITTE.to}, tăng thuế quan để bảo hộ công nghiệp Nga, vay nợ nặng từ nước ngoài (nhiều nhất từ Pháp), đưa đồng rúp theo bản vị vàng (${M.WITTE.gold}) và xây <b>đường sắt xuyên Siberia</b> (khởi công ${M.WITTE.transsib}, thông đến Vladivostok vào năm ${M.WITTE.through}). Sản lượng than, sắt và dầu bùng nổ trong những năm 1890.</p>
      <table class="data">
        <tr><th></th><th>Ai Cập</th><th>Nhật Bản</th><th>Nga</th></tr>
        <tr><td>ai dẫn dắt</td><td>Muhammad Ali</td><td>chính phủ Minh Trị</td><td>các sa hoàng; Witte</td></tr>
        <tr><td>mục tiêu</td><td>một đội quân và độc lập khỏi Ottoman</td><td>chống lại phương Tây, rồi sánh ngang họ</td><td>theo kịp các cường quốc</td></tr>
        <tr><td>kết quả đến năm 1900</td><td>nhà máy suy tàn; nước xuất khẩu bông thô, dưới sự chiếm đóng của Anh</td><td>một đế quốc công nghiệp đang lên</td><td>tăng trưởng nhanh, nhưng muộn và phụ thuộc vào vốn vay nước ngoài</td></tr>
      </table>
      <p>Hình vẽ chạy từ ${M.STATE.y0} đến ${M.STATE.y1}: mỗi nước nhô lên khi nhà nước thúc đẩy công nghiệp (${red('red')} Ai Cập và Nhật Bản, màu xám là Nga), các ghim đánh dấu nhà máy, đường sắt và xưởng thép, và tuyến xuyên Siberia dài ra khắp châu Á.</p>`,
    cam: { target: [ST.state + 4.0, 0, -3.0], az: 0, el: 60, dist: 70 }, lit: 'japanstate', look: {}, scene: 'state',
    fig: "Nhà nước và công nghiệp",
  },
  {
    kicker: '5.7', title: "Những phát triển và đổi mới kinh tế trong thời đại công nghiệp", sub: "vốn, công ty và thị trường",
    body: `
      <p class="lede">Chủ nghĩa tư bản công nghiệp cần những khoản tiền khổng lồ để xây nhà máy, đường sắt và tàu thuyền, cùng những cách mới để huy động, chuyển và bảo vệ số tiền đó. Những năm 1800 đã sinh ra chúng, cùng với một hệ tư tưởng cho rằng nền kinh tế vận hành tốt nhất khi chính phủ để mặc nó.</p>
      <p><b>Tự do kinh doanh (laissez-faire).</b> Trong <i>Của cải của các quốc gia</i> (${F.smith}), <b>Adam Smith</b> lập luận rằng các cá nhân theo đuổi lợi ích riêng trong thị trường tự do được “một bàn tay vô hình dẫn dắt” đến chỗ có lợi cho xã hội, và rằng phân công lao động nhân lên sản lượng. Ông công kích chủ nghĩa trọng thương, hệ thống cũ gồm các độc quyền và thuế quan do nhà nước ban cho. <b>John Stuart Mill</b> phát triển kinh tế học tự do và, trong <i>Bàn về tự do</i> (1859), trình bày lí lẽ cho tự do cá nhân, đồng thời chấp nhận một số cải cách. Anh bãi bỏ Luật Ngũ cốc, tức thuế quan đánh vào lúa mì, năm 1846 và tiến dần đến thương mại tự do.</p>
      <p><b>Các công cụ tài chính.</b> Quy mô của công nghiệp thúc đẩy các thể chế tài chính mới:</p>
      <table class="data">
        <tr><th>đổi mới</th><th>tác dụng</th><th>ví dụ</th></tr>
        <tr><td>thị trường chứng khoán</td><td>cho phép nhà đầu tư mua bán cổ phần của các công ty</td><td>Sở Giao dịch Chứng khoán London (chính thức ${F.lse}); New York (${F.nyse})</td></tr>
        <tr><td>công ty trách nhiệm hữu hạn</td><td>cổ đông chỉ có thể mất số tiền đã đầu tư, không mất nhà</td><td>Đạo luật Trách nhiệm hữu hạn của Anh (${F.limited})</td></tr>
        <tr><td>bảo hiểm</td><td>chia sẻ rủi ro đắm tàu, hoả hoạn và tử vong</td><td>Lloyd’s of London</td></tr>
        <tr><td>bản vị vàng</td><td>tiền tệ đổi được ra một khối lượng vàng cố định, giúp ổn định hối đoái và cho vay</td><td>Anh (${F.ukGold}), Đức (${F.deGold}), Hoa Kỳ (${F.usGold})</td></tr>
      </table>
      <p><b>Các doanh nghiệp xuyên quốc gia</b> lớn lên để hoạt động vượt biên giới và các đế quốc. <b>Hong Kong and Shanghai Banking Corporation</b> (HSBC, ${F.hsbc}) tài trợ thương mại ở Trung Quốc và Đông Nam Á; <b>Lever Brothers</b> (${F.lever}; thuộc Unilever từ ${F.unilever}) làm xà phòng từ dầu cọ lấy từ đế quốc nhiệt đới của Anh và châu Phi. Hàng tiêu dùng sản xuất hàng loạt được bán qua quảng cáo, nhãn hiệu và các cửa hàng bách hoá mới như Le Bon Marché ở Paris (${F.bonMarche}).</p>
      <p>Hình vẽ lần theo đồng tiền: vốn của cổ đông (${red('red')}) đi qua sở giao dịch chứng khoán vào một công ty, nhà máy của công ty đưa hàng ra thị trường và trả cổ tức (${blue('blue')}) về cho các cổ đông. Bên cạnh sở giao dịch là kho vàng dự trữ làm đảm bảo cho đồng tiền.</p>`,
    cam: { target: [ST.capital + 0.4, 1.0, 0.2], az: 0, el: 18, dist: 27 }, lit: 'exchange', look: {}, scene: 'capital',
    fig: "Một công ty huy động vốn như thế nào",
  },
  {
    kicker: '5.8', title: "Các phản ứng trước nền kinh tế công nghiệp trong giai đoạn 1750–1900", sub: "công đoàn, chủ nghĩa xã hội và cải cách",
    body: `
      <p class="lede">Chủ nghĩa tư bản công nghiệp làm một số người giàu lên và nhiều người nghèo đi, và thay đổi cách họ lao động. Công nhân, trí thức và chính phủ phản ứng theo những cách khác nhau: tổ chức lại, hình dung những lựa chọn thay thế, cải cách, hoặc chống lại.</p>
      <p><b>Công nhân tổ chức lại.</b> Ở các nước công nghiệp hoá, nhiều công nhân lập ra <b>công đoàn</b> để cải thiện điều kiện làm việc, hạn chế giờ làm và đòi lương cao hơn, thường bằng bãi công. Những phản ứng ban đầu đôi khi mang tính bạo lực: phái <b>Luddite</b> (${L.luddites[0]}–${L.luddites[1]}) đập phá những cỗ máy cướp mất việc của họ. Phái <b>Hiến chương</b> (từ ${L.charter}) đòi quyền bầu cử cho nam công nhân. Các công đoàn Anh lập Đại hội Công đoàn (TUC) năm ${L.tuc}. Các phong trào công nhân và những đảng chính trị như Đảng Dân chủ Xã hội Đức lớn mạnh khắp châu Âu.</p>
      <p><b>Chủ nghĩa xã hội.</b> Các nhà xã hội chủ nghĩa không tưởng như Robert Owen, người điều hành một nhà máy mẫu ở New Lanark và lập New Harmony ở Indiana (${L.harmony}), đã thử nghiệm các cộng đồng hợp tác. <b>Karl Marx</b> và Friedrich Engels, trong <i>Tuyên ngôn Đảng Cộng sản</i> (${L.manifesto}), cho rằng “lịch sử của mọi xã hội từ trước đến nay là lịch sử đấu tranh giai cấp”, rằng giai cấp công nhân công nghiệp (giai cấp vô sản) sẽ lật đổ những người nắm tư bản (giai cấp tư sản), và rằng tư hữu sẽ bị xoá bỏ. Bộ <i>Tư bản</i> của Marx ra đời năm ${L.kapital}.</p>
      <p><b>Cải cách.</b> Các chính phủ thông qua luật để làm dịu những lạm dụng tồi tệ nhất. Đạo luật Nhà máy của Anh năm ${ev("Đạo luật Nhà máy")} cấm trẻ em dưới chín tuổi làm trong các nhà máy dệt và hạn chế giờ làm của trẻ lớn hơn; các đạo luật sau đó rút ngắn tuần làm việc hơn nữa:</p>
      <table class="data">
        <tr><th>Đạo luật Nhà máy</th><th>tuần làm việc hợp pháp, tuổi 13–18, nhà máy dệt</th></tr>
        ${M.HOURS.map(([y, h]) => `<tr><td>${y}</td><td>${h} giờ</td></tr>`).join('')}
      </table>
      <p>Ở Đức, Bismarck, hy vọng làm suy yếu những người xã hội chủ nghĩa, đã đưa ra chế độ bảo hiểm y tế, tai nạn và tuổi già toàn quốc đầu tiên (${L.bismarck[0]}–${L.bismarck[1]}). Các nhà cải cách cũng thúc đẩy giáo dục công, vệ sinh và luật về nhà ở.</p>
      <p><b>Cải cách và phản kháng bên ngoài phương Tây công nghiệp.</b> Một số quốc gia ở châu Á và châu Phi tìm cách hiện đại hoá kinh tế và quân đội để đối phó với các cường quốc công nghiệp, và vấp phải sự chống đối của các tầng lớp tinh hoa cũ. Các cải cách <b>Tanzimat</b> của Ottoman (${L.tanzimat[0]}–${L.tanzimat[1]}) tổ chức lại luật pháp, trường học và quân đội và hứa bình đẳng cho mọi thần dân; bản hiến pháp năm ${L.ottoConst} bị Sultan Abdul Hamid II đình chỉ hai năm sau. Ở Trung Quốc, <b>Phong trào Tự cường</b> (${L.selfStr[0]}–${L.selfStr[1]}) xây các kho vũ khí và xưởng đóng tàu như Xưởng Giang Nam (${L.jiangnan}) trong khi vẫn giữ bộ máy cai trị Nho giáo; các quan lại bảo thủ hạn chế nó, thất bại trước Nhật Bản năm ${L.selfStr[1]} phơi bày điểm yếu của nó, và Từ Hi Thái hậu chấm dứt cuộc <b>cải cách Bách nhật</b> năm ${L.hundredDays}. <b>Khởi nghĩa Nghĩa Hòa Đoàn</b> (${L.boxers[0]}–${L.boxers[1]}) quay sang tấn công dữ dội người nước ngoài và các tín đồ Cơ Đốc giáo người Trung Quốc.</p>
      <p>Hình vẽ: nhà máy chạy, các công nhân của nó (${red('red')}) kéo nhau ra bãi công dưới một lá cờ rồi quay lại làm việc; bên cạnh, tuần làm việc hợp pháp (${blue('blue')}) rút ngắn dần qua từng đạo luật.</p>`,
    cam: { target: [ST.labor + 0.7, 1.6, 0.2], az: 0, el: 14, dist: 31 }, lit: 'strikers', look: {}, scene: 'labor',
    fig: "Một cuộc bãi công, và pháp luật",
  },
  {
    kicker: '5.9', title: "Xã hội và thời đại công nghiệp", sub: "các giai cấp mới, các thành phố mới",
    body: `
      <p class="lede">Công nghiệp hoá làm lại xã hội: con người là ai, sống ở đâu và các gia đình lao động ra sao. Nó tạo ra một <b>tầng lớp trung lưu</b> mới và một <b>giai cấp công nhân</b> công nghiệp, và đưa hàng triệu người từ nông thôn vào những thành phố đông đúc, lớn nhanh.</p>
      <p><b>Các giai cấp mới.</b> Chủ nhà máy, thương nhân, chủ ngân hàng, quản lí và giới chuyên môn hợp thành một <b>tầng lớp trung lưu</b> (giai cấp tư sản) ngày càng đông, coi trọng giáo dục, tiết kiệm và sự đứng đắn, và giành được quyền lực chính trị. <b>Giai cấp công nhân</b> sống bằng đồng lương có thể mất khi kinh tế suy thoái hay khi bị thương, làm việc nhiều giờ theo đồng hồ và theo lệnh đốc công, và đối mặt với những cỗ máy nguy hiểm. Giới quý tộc địa chủ cũ mất tương đối của cải và quyền lực, dù vẫn giữ được phần lớn địa vị.</p>
      <p><b>Gia đình và giới.</b> Công việc rời khỏi gia đình. Phụ nữ và trẻ em làm trong các nhà máy dệt và hầm mỏ, thường với mức lương thấp hơn nam giới. Trong các gia đình trung lưu, một quan niệm lí tưởng về <b>các lĩnh vực tách biệt</b> giữ những phụ nữ đứng đắn ở trong nhà và gia đình trong khi đàn ông ra ngoài làm việc; các gia đình công nhân hiếm khi theo nổi điều đó. Trong thế kỷ, luật cấm lao động trẻ em và việc đi học đã kéo trẻ em ra khỏi nhà máy.</p>
      <p><b>Đô thị hoá.</b> Các thành phố lớn nhanh hơn khả năng xây nhà và dọn dẹp của bất kì ai. Khoảng năm ${M.URBAN.half}, một nửa dân Anh sống ở các thị trấn. Manchester, “Cottonopolis” (thành phố bông):</p>
      <table class="data">
        <tr><th>điều tra dân số</th>${M.MANCH.map(r => `<th>${r[0]}</th>`).join('')}</tr>
        <tr><td>Manchester (khoảng)</td>${M.MANCH.map(r => `<td>${n(r[1] * 1000)}</td>`).join('')}</tr>
        <tr><td>London (khoảng)</td>${M.LONDON.map(r => `<td>${r[1]} triệu</td>`).join('')}</tr>
      </table>
      <p>Công nhân chen chúc trong những dãy nhà liền vách và hầm tối, không có nước sạch hay cống thoát; khói than làm tối bầu trời. Dịch tả bùng phát năm 1832, 1848–1849 và 1854; John Snow lần ra một đợt dịch ở London (1854) từ một cái máy bơm nước duy nhất. Báo cáo năm 1842 của Edwin Chadwick cho thấy tuổi thọ trung bình lúc chết ở Manchester là:</p>
      <table class="data">
        <tr><th>tầng lớp</th><th>tuổi trung bình lúc chết</th></tr>
        ${M.CHADWICK.map(([c, a]) => `<tr><td>${c}</td><td>${a}</td></tr>`).join('')}
      </table>
      <p>(Số trẻ sơ sinh chết kéo mọi mức trung bình xuống.) Friedrich Engels mô tả thành phố này trong <i>Tình cảnh của giai cấp lao động ở Anh</i> (1845). Về sau trong thế kỷ, cống thoát nước, nước sạch, quy chuẩn xây dựng và công viên dần cải thiện đời sống đô thị.</p>
      <p>Hình vẽ: Manchester lớn lên quanh nhà máy của nó, cứ ${n(M.CITY.perHouse * 1000)} người thì có một ngôi nhà ${red('red')} liền kề; ${blue('blue')} biệt thự của tầng lớp trung lưu mọc lên ở rìa thành phố, thoát khỏi khói; phía sau là dân số trên giấy kẻ ô.</p>`,
    cam: { target: [ST.city + 0.4, 1.4, 0.3], az: 0, el: 24, dist: 29 }, lit: 'terraces', look: {}, scene: 'city',
    fig: "Thành phố công nghiệp",
  },
  {
    kicker: '5.10', title: "Sự tiếp nối và thay đổi trong thời đại công nghiệp", sub: "điều gì đã thay đổi, và điều gì không",
    body: `
      <p class="lede">Giải thích sự tiếp nối và thay đổi nghĩa là chỉ ra điều gì đã thay đổi, điều gì giữ nguyên, và vì sao. Giữa ${M.PERIOD.from} và ${M.PERIOD.to}, những thay đổi là rất lớn, nhưng phần lớn thế giới cũ vẫn tiếp diễn.</p>
      <table class="data">
        <tr><th></th><th>thay đổi</th><th>tiếp nối</th></tr>
        <tr><td>lao động và năng lượng</td><td>nhà máy, lao động làm thuê, than và hơi nước ở các nước công nghiệp</td><td>phần lớn dân thế giới vẫn làm ruộng; sản xuất thủ công vẫn tiếp tục bên ngoài vùng lõi công nghiệp</td></tr>
        <tr><td>nền kinh tế thế giới</td><td>một phương Tây công nghiệp lấy nguyên liệu và bán hàng khắp thế giới; tỉ trọng sản xuất công nghiệp của châu Á sụp đổ</td><td>thương mại toàn cầu, đã nối liền từ những năm 1500, tiếp tục tăng theo các tuyến đường biển cũ</td></tr>
        <tr><td>chính quyền</td><td>các nước cộng hoà và hiến pháp; chủ nghĩa dân tộc; các quốc gia mới ở châu Mỹ, Ý và Đức</td><td>các chế độ quân chủ và đế quốc trên đất liền (Nga, Ottoman, nhà Thanh, Áo-Hung) còn tồn tại đến 1900</td></tr>
        <tr><td>lao động và quyền</td><td>buôn bán nô lệ và chế độ nô lệ bị xoá bỏ; chế độ nông nô chấm dứt ở Nga</td><td>lao động cưỡng bức vẫn tồn tại dưới các hình thức mới, như lao động theo hợp đồng; phụ nữ hầu như ở đâu cũng không có quyền bầu cử</td></tr>
        <tr><td>xã hội</td><td>một tầng lớp trung lưu và một giai cấp công nhân; đô thị hoá nhanh</td><td>giới quý tộc địa chủ giữ phần lớn địa vị; chế độ phụ quyền vẫn còn</td></tr>
      </table>
      <p><b>Vì sao có thay đổi?</b> Tư tưởng Khai sáng cho con người lí do để lật đổ các vị vua và xoá bỏ chế độ nô lệ; công nghiệp hoá cho một số ít quốc gia của cải và vũ khí để thống trị những nước khác, bối cảnh của chủ nghĩa đế quốc ở Chủ đề 6. <b>Vì sao có tiếp nối?</b> Công nghiệp lan chậm và không đều; các tầng lớp tinh hoa chống cải cách; và các quốc gia mới, như ở châu Mỹ Latinh, thường giữ nguyên trật tự xã hội cũ.</p>
      <p><b>So sánh.</b> Công nghiệp hoá ở Anh do doanh nghiệp tư nhân dẫn dắt qua một thế kỷ; ở Nhật Bản và Nga, nó do nhà nước thúc đẩy trong vài thập kỷ. Cách mạng Mỹ và Cách mạng Haiti đều giành được độc lập, nhưng chỉ Haiti cũng chấm dứt chế độ nô lệ. Các cuộc cách mạng ở châu Mỹ Latinh thay thế sự cai trị của Tây Ban Nha nhưng vẫn để tầng lớp tinh hoa Creole nắm quyền.</p>
      <p>Hình vẽ là cả thời kỳ trên một dải: ${red('red')} các cuộc cách mạng chính trị và quốc gia mới ở phía trên đường kẻ, ${blue('blue')} công nghiệp và công nghệ ở phía dưới, màu xám là các cuộc cải cách và phản ứng.</p>`,
    cam: { target: [ST.time - 0.3, 0.6, 0], az: 0, el: 12, dist: 58 }, lit: 'timeline', look: {}, scene: 'time',
    fig: "Cả giai đoạn trên một dải",
  },
];

const shareFacts = k => s => { const y = M.shareYear(s.c); return [['year', `${Math.round(y)}`], ['share', `${M.shareAt(k, y).toFixed(1)}%`], ['1750 → 1900', `${S[k].v[0]}% → ${S[k].v[5]}%`]]; };
const bookPlate = b => ({ text: `${b.who}, <i>${b.title}</i> (${b.y}): ${b.idea}.`, facts: () => [['published', `${b.y}`], ['idea', b.idea], ['fed', M.DOCS.filter(d => d.from.includes(b.key)).map(d => d.name).join('; ') || '—']] });
const routePlate = r => ({ text: `${r.name}, ${r.y0 ? `xây dựng ${r.y0}–${r.y}` : `from ${r.y}`}.`, facts: () => [['opened', `${r.y}`], ['kind', { rail: 'railway', cable: "cáp điện báo", steam: "tuyến tàu hơi nước" }[r.kind]]] });

export const PLATES = {
  nations: { text: "Các quốc gia mới ở châu Mỹ, mỗi nước đỏ lên từ khi độc lập; ở châu Âu, Hy Lạp, Bỉ, Ý và Đức khi họ giành độc lập hoặc thống nhất. Biên giới ngày nay đại diện cho biên giới xưa: một sơ đồ về thời điểm, không phải khảo sát về địa điểm.", facts: s => { const y = M.atlYear(s.c), r = M.NATIONS.filter(x => x.d1 <= y).map(x => x.name); return [['year', `${Math.round(y)}`], ['latest', r.length ? r[r.length - 1] : '—'], ["tự do hoặc thống nhất", `${r.length} of ${M.NATIONS.length}`]]; } },
  colonies: { text: "Các thuộc địa bị cai trị từ châu Âu. Đến 1900, những thuộc địa còn lại ở châu Mỹ chủ yếu thuộc Anh (Canada, vùng Caribe, Guiana), Hà Lan, Pháp và Đan Mạch; Tây Ban Nha mất Cuba và Puerto Rico năm 1898.", facts: () => [["vẫn là thuộc địa năm 1900", "Canada (thuộc địa tự trị từ 1867), Jamaica, các vùng Guiana, Greenland"]] },
  empires: { text: "Chính quốc của các đế quốc: Anh, Tây Ban Nha, Bồ Đào Nha, Pháp và Hà Lan. Tây Ban Nha và Bồ Đào Nha mất gần hết đế quốc châu Mỹ của mình đến 1826.", facts: () => [["Tây Ban Nha", "mất lục địa đến 1826"], ["Bồ Đào Nha", "Brazil độc lập 1822"], ["Anh", "mất mười ba thuộc địa 1783"]] },
  revfrance: { text: `Nước Pháp cách mạng: từ khi ngục Bastille thất thủ (${M.FRANCE_REV[0]}) qua nền cộng hoà (1792) đến đế quốc của Napoléon (${M.FRANCE_REV[1]}).`, facts: () => [['revolution', `${M.FRANCE_REV[0]}`], ['republic', '1792'], ["Napoléon làm hoàng đế", `${M.FRANCE_REV[1]}`]] },
  revs: { text: "Các cuộc cách mạng và phong trào dân tộc, mỗi chiếc ghim nhô lên vào năm của nó, từ Philadelphia (1776) đến Havana (1898).", facts: s => { const r = M.revAt(M.atlYear(s.c)); return [['year', `${Math.round(M.atlYear(s.c))}`], ['latest', r ? `${r.name}, ${r.y}: ${r.text}` : '—']]; } },
  ...Object.fromEntries(M.BOOKS.map(b => [b.key, bookPlate(b)])),
  independence: { text: "Tuyên ngôn Độc lập (1776), chủ yếu do Thomas Jefferson soạn: quyền tự nhiên, chính quyền dựa trên sự đồng thuận, và quyền xoá bỏ một chính quyền huỷ hoại các quyền ấy. Tư tưởng của Locke, gần như từng chữ.", facts: () => [['adopted', "4 tháng 7 năm 1776"], ["dựa vào", "Locke"]] },
  rights: { text: "Tuyên ngôn Nhân quyền và Dân quyền (tháng 8 năm 1789): quyền bình đẳng, chủ quyền thuộc về quốc gia, luật pháp là ý chí chung, sự phân chia quyền lực.", facts: () => [['adopted', "tháng 8 năm 1789"], ["dựa vào", "Locke, Montesquieu, Rousseau"]] },
  boiler: { text: "Nồi hơi: lửa than đun sôi nước; hơi nước đi theo ống đến xi-lanh.", facts: () => [['fuel', 'coal']] },
  cylinder: { text: "Xi-lanh, được cắt bỏ một phần để nhìn vào trong. Hơi nước vào phía trên pít-tông và đẩy nó xuống, rồi vào phía dưới và đẩy nó lên: động cơ tác động kép của Watt.", facts: s => [['stroke', Math.cos(M.crank(s.c)) > 0 ? 'down' : 'up'], ["nhịp đang hiển thị", `${M.ENGINE.strokes / M.RUN * 60} một phút`]] },
  condenser: { text: `Bộ ngưng tụ tách rời của Watt (${M.ENGINE.watt}): hơi nước đã dùng được làm lạnh trong một bình đặt trong nước lạnh, nên xi-lanh không phải làm nguội rồi nung nóng lại sau mỗi nhịp. Nó giảm mức tiêu thụ nhiên liệu khoảng ba phần tư so với động cơ của Newcomen.`, facts: () => [['patent', `${M.ENGINE.watt}`], ['before', `Newcomen, ${M.ENGINE.newcomen}`]] },
  beam: { text: "Thanh đòn bập bênh trên cột của nó: pít-tông kéo một đầu, thanh truyền treo từ đầu kia.", facts: () => [] },
  flywheel: { text: `Tay quay và bánh đà biến chuyển động bập bênh thành chuyển động quay, đủ đều để dẫn động các máy kéo sợi và dệt vải: động cơ quay của Boulton và Watt (${M.ENGINE.rotary}).`, facts: () => [["động cơ quay", `${M.ENGINE.rotary}`]] },
  coal: { text: "Sản lượng than của Anh, triệu tấn Anh mỗi năm: ước tính trước 1854, số liệu chính thức sau đó. Than nuôi các động cơ, lò nung và các gia đình.", facts: s => { const r = M.coalShown(s.c); return [['shown', r ? `${r[0]}: khoảng ${r[1]} triệu tấn` : '—'], ['1750 → 1900', `${M.COAL[0][1]} → ${M.COAL[M.COAL.length - 1][1]} triệu tấn`]]; } },
  ...Object.fromEntries(Object.entries(S).map(([k, v]) => [k, { text: `${v.name}: tỉ trọng sản lượng công nghiệp thế giới, ước tính của Bairoch.`, facts: shareFacts(k) }])),
  ...Object.fromEntries(M.ROUTES.map(r => [`rt_${r.key}`, routePlate(r)])),
  egypt: { text: `Ai Cập dưới thời Muhammad Ali (${M.EGYPT.from}–${M.EGYPT.to}): các nhà máy dệt bông, kho vũ khí và xưởng đóng tàu của nhà nước để trang bị cho một quân đội hiện đại. Chúng tàn lụi sau khi hiệp ước ${M.EGYPT.balta} mở cửa Ai Cập cho hàng Anh.`, facts: s => [['year', `${Math.round(M.stateYear(s.c))}`], ["nhà nước thúc đẩy", `${Math.round(100 * M.egyptPush(M.stateYear(s.c)))}%`]] },
  japanstate: { text: `Nhật Bản thời Minh Trị, từ ${M.MEIJI.y}: nhà nước xây đường sắt, nhà máy mẫu và xưởng đóng tàu, rồi bán nhiều nơi cho các zaibatsu.`, facts: s => [['year', `${Math.round(M.stateYear(s.c))}`], ['railway', `${M.MEIJI.rail}`], ["nhà máy Tomioka", `${M.MEIJI.tomioka}`], ["thép Yawata", `${M.MEIJI.yawata}`]] },
  russiastate: { text: `Nga: công nghiệp được thúc đẩy từ trên xuống sau khi nông nô được giải phóng (1861), và hơn hết dưới thời Sergei Witte (${M.WITTE.from}–${M.WITTE.to}): thuế quan, vốn vay nước ngoài, vàng, đường sắt.`, facts: () => [["bản vị vàng", `${M.WITTE.gold}`], ['loans', "chủ yếu của Pháp"]] },
  transsib: { text: `Đường sắt xuyên Siberia, từ Moscow đến Vladivostok: khởi công ${M.WITTE.transsib}, thông tuyến năm ${M.WITTE.through} (qua Mãn Châu; tuyến hoàn toàn trong nước Nga năm 1916).`, facts: s => [["đã xây (hiển thị)", `${Math.round(100 * M.transsibU(M.stateYear(s.c)))}%`]] },
  statepins: { text: "Các nhà máy, đường sắt và xưởng thép do nhà nước xây hoặc điều hành.", facts: () => M.STATE_PINS.map(p => [p.name, `${p.y}`]) },
  investors: { text: "Cổ đông: nhiều nhà đầu tư nhỏ góp tiền vào một công ty. Với trách nhiệm hữu hạn, mỗi người chỉ có thể mất số tiền mình bỏ vào.", facts: () => [["trách nhiệm hữu hạn", `${F.limited} (Britain)`]] },
  exchange: { text: "Sở giao dịch chứng khoán, nơi cổ phần của các công ty và trái phiếu chính phủ được mua bán.", facts: () => [["London", `${F.lse}`], ["New York", `${F.nyse}`]] },
  gold: { text: "Bản vị vàng: tiền giấy đổi được ra một khối lượng vàng cố định. Đến 1900, hầu hết các nước công nghiệp áp dụng nó.", facts: () => [["Anh", `${F.ukGold}`], ['Germany', `${F.deGold}`], ["Hoa Kỳ", `${F.usGold}`]] },
  company: { text: "Công ty: vốn của các cổ đông xây dựng và vận hành nhà máy; lợi nhuận được chi trả dưới dạng cổ tức.", facts: () => [['capital', "từ các cổ đông"], ['returns', 'dividends']] },
  market: { text: "Hàng hoá ra thị trường: sản xuất hàng loạt, chuyên chở trong và ngoài nước, bán bằng nhãn hiệu và quảng cáo.", facts: () => [] },
  labmill: { text: "Một nhà máy dệt: làm việc nhiều giờ theo đồng hồ, phụ nữ và trẻ em nằm trong số công nhân, khói từ ống khói của động cơ. Khói ngừng khi công nhân bãi công.", facts: s => [['mill', M.strikeOut(s.c) > 0.5 ? "ngừng hoạt động (bãi công)" : 'running']] },
  strikers: { text: "Công nhân bãi công: bằng cách cùng ngừng làm việc, một công đoàn có thể gây sức ép đòi lương cao hơn và giờ làm ngắn hơn.", facts: s => [['now', M.strikeOut(s.c) > 0.5 ? "đang bãi công" : "đang làm việc"], ["TUC được thành lập", `${L.tuc}`]] },
  hours: { text: "Tuần làm việc hợp pháp của thanh thiếu niên 13–18 tuổi trong các nhà máy dệt của Anh theo các Đạo luật Nhà máy. Trước 1833, họ không bị giới hạn.", facts: s => { const y = M.labYear(s.c), h = M.hoursAt(y); return [['year', `${Math.round(y)}`], ["tuần làm việc hợp pháp", h ? `${h} hours` : "không giới hạn"]]; } },
  citymill: { text: "Nhà máy ở giữa: thành phố lớn lên quanh công việc, và khói than của nó bao phủ các ngôi nhà.", facts: () => [] },
  terraces: { text: `Nhà liền kề của công nhân, cứ ${n(M.CITY.perHouse * 1000)} người một ngôi, chen sát nhà máy nhất: nhà liền vách, hầm và sân chung với nhà vệ sinh và máy bơm dùng chung.`, facts: s => [['year', `${Math.round(M.cityYear(s.c))}`], ["số nhà hiển thị", `${Math.min(Math.floor(M.manchAt(M.cityYear(s.c)) / M.CITY.perHouse), Math.ceil(M.MANCH[2][1] / M.CITY.perHouse))}`]] },
  villas: { text: "Các biệt thự trung lưu ở rìa thành phố, đầu gió so với khói: những vùng ngoại ô đầu tiên.", facts: () => [["từ khoảng", `${M.CITY.villas}`]] },
  manchester: { text: "Dân số Manchester trong các cuộc điều tra dân số năm 1801, 1851 và 1901 (khoảng), nối nhau bằng các đường thẳng.", facts: s => [['year', `${Math.round(M.cityYear(s.c))}`], ['people', `khoảng ${Math.round(M.manchAt(M.cityYear(s.c)))}.000`]] },
  timeline: { text: "Cả thời kỳ trên một dải, 1750–1900. Đỏ: các cuộc cách mạng chính trị và quốc gia mới; xanh: công nghiệp và công nghệ; xám: các cuộc cải cách và phản ứng.", facts: s => { const y = M.timeYear(s.c), e = M.eventAt(y); return [['year', `${Math.round(y)}`], ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};
