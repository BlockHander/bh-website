// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the AP Art and Design CED's own words.
import * as M from './model.js';
import { ST } from './world.js';

const pc = M.pc;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const fam = k => M.FAMILIES.find(f => f.key === k);
const famTable = `<table class="data"><tr><th>quy trình</th><th>tác dụng</th></tr>${M.FAMILIES.map(f => `<tr><td>${f.name}</td><td>${f.verb}: ${f.what}</td></tr>`).join('')}</table>`;
const jointTable = `<table class="data"><tr><th>mối ghép</th><th>cái giữ nó</th><th>tháo rời được không?</th></tr>${M.JOINTS.map(j => `<tr><td>${j.name}</td><td>${j.holds}</td><td>${j.apart === null ? 'depends' : j.apart ? 'yes' : 'no'}</td></tr>`).join('')}</table>`;
const handTable = `<table class="data"><tr><th>phương pháp</th><th>cách làm</th></tr>${M.HAND.map(h => `<tr><td>${h.name}</td><td>${h.how}</td></tr>`).join('')}</table>`;
const fireTable = `<table class="data"><tr><th>giai đoạn</th><th>trạng thái của đất sét</th></tr>${M.FIRE_STAGES.map(s => `<tr><td>${s.name}</td><td>${s.what}</td></tr>`).join('')}</table>`;
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);

export const PAGES = [
  {
    kicker: "Chương 3", title: "Vật liệu và quy trình", sub: "nặn, đẽo gọt, đúc và lắp ghép",
    body: `
      <p class="lede">Mọi tác phẩm 3-D đều được làm từ một thứ gì đó, làm theo một cách nào đó, và làm về một điều gì đó. CED gọi tên ba thành phần ấy và dùng chúng ở mọi trang của hồ sơ.</p>
      ${q(`${M.EK.materials} ${M.EK.processes} ${M.EK.ideas}`, 'CED')}
      <p>Trong hình, bốn bàn làm ra một hình khối theo bốn cách khác nhau. Gần như mọi quy trình điêu khắc đều thuộc một trong các nhóm này, hoặc kết hợp chúng:</p>
      ${famTable}
      <p>Hồ sơ chấp nhận gần như mọi vật liệu: “Figurative or nonfigurative sculpture, architectural models, metal work, ceramics, glasswork, installation, performance, assemblage, and 3-D fabric/fiber arts are among the possibilities for submission.” Chương này đi qua từng bàn: mỗi quy trình làm gì với vật liệu, nó cho phép hình khối làm được gì, và cách gọi tên nó chính xác trong các ô viết, nơi mỗi hình ảnh của Selected Works đều yêu cầu <b>vật liệu</b> (${M.SW.materials} ký tự) và <b>quy trình</b> (${M.SW.processes}).</p>`,
    cam: { target: [ST.joints / 2 - 1, 1.6, 0], az: -50, el: 24, dist: 96 }, lit: 'cast', look: {}, scene: 'four',
    fig: "Bốn cách làm ra một hình khối",
  },
  {
    kicker: '3.1', title: "Cộng thêm: nặn", sub: "dựng hình khối từ vật liệu mềm",
    body: `
      <p class="lede">Quy trình <b>cộng thêm</b> tạo hình khối bằng cách thêm vật liệu: ấn đất sét lên, đắp sáp lên, xếp chồng, chất đống.</p>
      <p>Trong hình, ${M.ADD.n} cục đất sét được ấn lên từng cục một, thành từng vòng từ chân lên, và mỗi cục bị ấn dẹt thêm một chút khi nó nhập vào khối. Đó là <b>nặn</b>: tạo hình một vật liệu mềm, dẻo bằng tay và dụng cụ (vòng dao, nẹp, dụng cụ nặn bằng gỗ).</p>
      <ul>
        <li><b>Vật liệu nặn</b>: đất sét gốc nước, đất sét gốc dầu (plasticine) không bao giờ khô, sáp, giấy bồi, thạch cao đắp lên một khung.</li>
        <li><b>Vì sao chọn nó</b>: bạn luôn có thể thêm, lấy bớt, và đổi ý. Nặn hợp với thử nghiệm và chỉnh sửa: một hình khối có thể được ép, cắt và dựng lại nhiều lần.</li>
        <li><b>Nó để lại gì</b>: vết dụng cụ và dấu vân tay là chất cảm thật. Hãy giữ hoặc làm nhẵn chúng một cách có chủ ý.</li>
      </ul>
      <p>Nặn thường là bước đầu của một quy trình khác: một mô hình đất sét có thể thành <b>khối dương</b> cho khuôn (xem phần đúc bên dưới), hoặc một maquette (bản nghiên cứu nhỏ) cho một tác phẩm lớn bằng vật liệu khác.</p>`,
    cam: { target: [ST.add, 1.6, 0], az: -14, el: 16, dist: 24 }, lit: 'lumps', look: {}, scene: 'add',
    fig: "Đắp lên, từng cục một",
  },
  {
    kicker: '3.2', title: "Bớt đi: đẽo gọt", sub: "lấy bớt vật liệu cho đến khi còn lại hình khối",
    body: `
      <p class="lede">Quy trình <b>bớt đi</b> tạo hình khối bằng cách lấy vật liệu đi: đẽo đá hay gỗ, cắt xốp, giũa, mài, chà nhám.</p>
      <p>Trong hình, một khối ${M.BLOCK_N} khối lập phương nhỏ đại diện cho hòn đá. Người thợ đẽo làm việc từ ngoài vào trong, và mỗi mảnh vụn (đỏ) rơi ra. Hình khối là phần còn lại: ${M.KEPT} khối lập phương. ${M.REMOVED} trên ${M.BLOCK_N}, tức ${pc(M.REMOVED_SHARE)} của khối, rơi xuống sàn.</p>
      <ul>
        <li><b>Vật liệu đẽo gọt</b>: đá xà phòng, thạch cao tuyết hoa, đá vôi, đá hoa; gỗ; khối thạch cao; xốp; sáp đặc.</li>
        <li><b>Không thể hoàn tác.</b> Một nhát cắt là vĩnh viễn, nên người đẽo phải lên kế hoạch: vẽ trên mọi mặt của khối, làm một mô hình để sao chép, đẽo thô các khối lớn trước khi vào chi tiết.</li>
        <li><b>Khối vật liệu giới hạn hình khối.</b> Hình khối không thể lớn hơn khối vật liệu, và các phần mỏng nhô ra dễ gãy, nên tác phẩm đẽo thường nghiêng về khối đặc gọn.</li>
        <li><b>Máy cũng đẽo được</b>: máy phay CNC lấy bớt vật liệu theo đường chạy do máy tính định. Nó vẫn là quy trình bớt đi.</li>
      </ul>
      <p>So sánh hai bàn: nặn hợp với chỉnh sửa, đẽo gọt thưởng cho sự lên kế hoạch. Cả hai đều cho thấy thực hành, thử nghiệm và chỉnh sửa trong một Sustained Investigation; đẽo gọt thể hiện điều đó qua các lần thử trên khối thừa và qua bản vẽ trước nhát cắt.</p>`,
    cam: { target: [ST.carve, 1.6, 0], az: -14, el: 16, dist: 26 }, lit: 'chips', look: {}, scene: 'carve',
    fig: "Mọi thứ không phải là hình khối",
  },
  {
    kicker: '3.3', title: "Lắp ghép và ráp nối", sub: "nối các phần: rãnh, chốt lưỡi, chồng mép, đinh ghim, keo, hàn",
    body: `
      <p class="lede"><b>Construction</b> makes a form from separate parts joined together: cardboard planes, wood, wire, sheet metal, found things. How the parts join is part of the work: <b>connection</b> is one of the 3-D principles the CED lists.</p>
      <p>In the figure, six joints close and open on one bench. Red marks what does the joining.</p>
      ${jointTable}
      <ul>
        <li><b>Interlocking joints</b> (slot, tab) need no fasteners or glue, so planes can be assembled flat and taken apart again. Cardboard and laser-cut sheets often use them.</li>
        <li><b>Fastened joints</b> (pins, dowels, rivets, screws, bolts) can hold moving parts: in the figure, the upper bar can still swing on its pin.</li>
        <li><b>Bonded joints</b> (glue, welding, soldering) are permanent. Welding melts metal so the two parts fuse into one; it needs training and supervision.</li>
      </ul>
      <p>A joint can be hidden or shown. Exposed bolts, stitched seams or a visible weld bead are choices a viewer reads, and worth naming in the processes field.</p>`,
    cam: { target: [ST.joints, 0.9, 0], az: -10, el: 30, dist: 40 }, lit: 'slot', look: {}, scene: 'joints',
    fig: "Sáu cách nối hai phần",
  },
  {
    kicker: '3.4', title: "Đúc và khuôn", sub: "khối dương, khối âm, rót, bản đúc",
    body: `
      <p class="lede"><b>Đúc</b> sao chép một hình khối bằng vật liệu mới: người ta làm một khuôn quanh mẫu gốc, và chất lỏng rót vào đó đông lại theo hình của mẫu gốc.</p>
      <p>Trong hình, một <b>khối dương</b> bằng đất sét (mẫu gốc) đứng trên bàn. Hai nửa khuôn (xanh) hình thành quanh nó: khuôn là <b>khối âm</b>, một chỗ rỗng theo hình của khối. Khuôn mở ra, mẫu gốc được lấy ra để sang một bên, và khuôn khép lại trên chỗ rỗng của nó. Vật liệu lỏng được rót vào (đỏ), đông cứng, và khuôn mở ra trên <b>bản đúc</b>.</p>
      <ul>
        <li><b>Vật liệu làm khuôn</b>: thạch cao, cao su silicone, alginate; với kim loại thì dùng vật liệu chịu nhiệt hoặc cát.</li>
        <li><b>Vật liệu đúc</b>: thạch cao, bê tông, nhựa resin, sáp, đất sét lỏng (slip), và các kim loại như đồng thanh và nhôm, rót ở dạng nóng chảy tại xưởng đúc.</li>
        <li><b>Khuôn hai mảnh</b> cho phép một hình khối có đường cong ra khỏi khuôn mà không làm vỡ khuôn; những hình có chỗ khuyết sâu cần thêm mảnh hoặc khuôn dẻo.</li>
        <li><b>Một khuôn, nhiều bản đúc</b>: khuôn tái sử dụng tạo ra một ấn bản gồm nhiều bản sao, hoặc một bộ các đơn vị lặp lại để ráp.</li>
        <li><b>Đúc sáp chảy</b>: một khối dương bằng sáp được phủ vật liệu chịu nhiệt, sáp được nấu chảy ra, và kim loại nóng chảy lấp đầy chỗ nó để lại.</li>
      </ul>
      <p>Đúc biến vật liệu này thành vật liệu khác: ý tưởng có thể nằm ngay trong sự thay đổi đó (một vật mềm được đúc cứng, một đồ vật đúc bằng băng rồi tan).</p>`,
    cam: { target: [ST.cast - 1.6, 2.2, 0.6], az: -8, el: 14, dist: 40 }, lit: 'cast', look: {}, scene: 'cast',
    fig: "Khối dương, khối âm, bản đúc",
  },
  {
    kicker: '3.5', title: "Khung xương và kết cấu", sub: "cái nâng đỡ khối lượng",
    body: `
      <p class="lede"><b>Khung xương</b> là bộ xương bên trong, thường là dây, thanh hoặc gỗ trên một đế, nâng đỡ vật liệu mềm khi bạn nặn.</p>
      <p>Trong hình, dây (đỏ) mọc lên từ đế, tách nhánh ở nơi hình khối sẽ vươn tới, và đất sét (vẽ trong suốt) được ấn lên cho đến khi dây bị vùi kín. Không có dây, những cánh tay vươn ra ấy sẽ võng xuống hoặc gãy rời vì sức nặng của chính chúng.</p>
      <ul>
        <li><b>Khối lượng cần được nâng đỡ.</b> Vật liệu mềm tự giữ được một tầm vươn ngắn; khung xương cho một hình khối vươn ra, nghiêng hoặc giữ thăng bằng trên một điểm hẹp.</li>
        <li><b>Vật liệu làm khung xương</b>: dây nhôm làm khung (mềm, dễ uốn), thanh thép, gỗ, lưới thép, giấy báo hoặc giấy bạc vo tròn để độn bên trong và tiết kiệm vật liệu.</li>
        <li><b>Đất sét sẽ nung</b> không thể giữ khung xương kim loại bên trong: hãy làm rỗng, hoặc dựng trên khung xương tháo được và lấy ra trước khi đất sét khô.</li>
        <li><b>Kết cấu không cần khung xương</b>: một hình khối có thể tự đứng nhờ hình dạng của nó: nếp gấp và gân làm mặt phẳng cứng lên, đế rộng hạ thấp trọng tâm, tam giác giữ khung không bị xô lệch.</li>
      </ul>
      <p>Kết cấu tự nó là một kỹ năng 3-D: các yếu tố của CED gồm <b>khối lượng</b> và <b>không gian chiếm chỗ/không chiếm chỗ</b>, và một hình khối vươn vào không gian là bài toán kết cấu mà bạn phải giải.</p>`,
    cam: { target: [ST.armature, 2.2, 0], az: -16, el: 12, dist: 26 }, lit: 'armature', look: {}, scene: 'armature',
    fig: "Một bộ xương cho đất sét",
  },
  {
    kicker: '3.6', title: "Gốm: dựng hình bằng đất sét", sub: "bóp nặn, cuộn, tấm và bàn xoay",
    body: `
      <p class="lede">Gốm tạo hình đất sét rồi nung để nó bền vững. Bốn cách dựng một hình khối:</p>
      ${handTable}
      <p>Trong hình, ${M.COIL.n} cuộn đất được xếp chồng trên một bàn xoay, nở ra rồi thu lại để tạo dáng bình, rồi được làm nhẵn thành một thành liền, cả trong lẫn ngoài. Thành cuộn cũng có thể để nguyên không làm nhẵn, cho thấy các cuộn như chất cảm và nhịp điệu.</p>
      <ul>
        <li><b>Nối đất sét với đất sét</b>: khía cả hai bề mặt (cào lên) và thêm slip (đất sét pha loãng với nước), rồi ép vào nhau. Mối nối không khía và không có slip thường nứt khi đất sét khô.</li>
        <li><b>Khô da</b>: đất sét khô một phần, đủ cứng để giữ hình mà vẫn có thể khắc, gọt và nối.</li>
        <li><b>Nhào đất</b> nhồi đất sét cho đồng đều và đuổi bọt khí trước khi dựng.</li>
        <li><b>Thành đều</b>: phần dày và phần mỏng khô và nung với tốc độ khác nhau, nên một cục đặc được khoét rỗng đến độ dày đều trước khi nung.</li>
      </ul>
      <p>Gốm kết hợp các quy trình: một hình vuốt trên bàn xoay có thể được cắt, biến đổi, khắc, đắp thêm tấm lên, hoặc ráp với các hình khác.</p>`,
    cam: { target: [ST.coil, 2.3, 0], az: -12, el: 20, dist: 26 }, lit: 'coils', look: {}, scene: 'coil',
    fig: "Một bình đắp cuộn",
  },
  {
    kicker: '3.7', title: "Gốm: phơi khô, nung và độ co", sub: "mộc khô, nung biscuit, men; mọi chiều dài đều co",
    body: `
      <p class="lede">Đất sét co lại khi khô và co lại lần nữa khi nung, nên một sản phẩm ra khỏi lò nhỏ hơn lúc bạn làm.</p>
      ${fireTable}
      <p>Trong hình, một cái bình đi qua cả bốn giai đoạn bên cạnh đường viền mờ của kích thước lúc làm. Nó co <b>${pc(M.SHRINK)}</b> theo mọi hướng. ${pc(M.SHRINK)} là tổng độ co thông thường của đất sét gốm sành: mỗi loại đất có con số riêng, do nhà cung cấp ghi, và nó thay đổi theo đất sét và nhiệt độ nung.</p>
      <ul>
        <li><b>Mọi chiều dài</b> được nhân với 1 − ${M.SHRINK} = ${M.LIN}: một cái bình làm cao ${M.POT.h} in ra lò cao ${f1(M.POT_FIRED)} in.</li>
        <li><b>Thể tích</b> thay đổi theo lập phương: ${M.LIN}<sup>3</sup> = ${f2(M.VOL)}, nên bình chứa ít hơn khoảng ${pc(M.VOL_LOSS)}.</li>
        <li><b>Để đạt một kích thước</b>, hãy chia: để thành phẩm cao ${M.TARGET} in, làm nó cao ${M.TARGET} ÷ ${M.LIN} = ${f2(M.MAKE_AT)} in lúc còn ướt. (Không phải ${M.TARGET} × ${1 + M.SHRINK}, cho ra ${f1(M.TARGET * (1 + M.SHRINK))} in lúc ướt và một cái bình dưới ${M.TARGET} in sau khi nung.)</li>
      </ul>
      <p>Kích thước trong hồ sơ (cao × rộng × sâu, tính bằng inch) là của sản phẩm hoàn chỉnh, sau khi nung.</p>`,
    cam: { target: [ST.fire, 2.0, 0], az: -10, el: 12, dist: 26 }, lit: 'pot', look: {}, scene: 'fire',
    fig: "Mọi chiều dài đều co",
  },
  {
    kicker: '3.8', title: "Sợi và điêu khắc mềm", sub: "dệt, thắt nút, khâu, nhồi",
    body: `
      <p class="lede">Quy trình sợi dựng hình khối từ chỉ, sợi len, vải, dây thừng, giấy hoặc nỉ, những vật liệu mềm dẻo có thể treo, rủ, gấp và kéo giãn.</p>
      <p>Trong hình, một khung dệt giữ căng ${M.WEAVE.warp} sợi <b>dọc</b> (xanh). Sợi <b>ngang</b> (đỏ) đi qua chúng hàng này sang hàng khác, qua một sợi rồi dưới sợi kế tiếp, và mỗi hàng mới đi dưới chỗ hàng trước đi trên, điều đó khóa tấm vải lại. ${M.WEAVE.rows} hàng tạo thành một dải vải dệt.</p>
      <ul>
        <li><b>Quy trình sợi</b>: dệt, thắt nút và macramé, đan len và móc, phớt, cuộn và đan rổ, khâu, chần bông, nhuộm.</li>
        <li><b>Điêu khắc mềm</b> may vải thành một hình khối rồi nhồi đầy (bông, xốp, cát). Hình khối thay đổi theo cách nó được treo, chất đống hoặc cầm nắm.</li>
        <li><b>Các yếu tố mà sợi làm lộ ra</b>: <b>chất cảm</b> thật, <b>lớp</b>, <b>độ đục và độ trong</b> (kiểu dệt thưa cho ánh sáng đi qua), <b>nét</b> trong không gian (một sợi chỉ là một nét), và <b>thời gian</b> khi nó chuyển động hay võng xuống.</li>
      </ul>
      <p>CED liệt kê “3-D fabric/fiber arts” trong các loại bài có thể nộp. Trọng lực là khung xương của người làm nghệ thuật sợi: cách một hình khối mềm treo là một quyết định, vì thế hãy chụp nó đúng theo cách bạn muốn nó treo.</p>`,
    cam: { target: [ST.fiber, 2.9, 0], az: -10, el: 8, dist: 30 }, lit: 'weft', look: {}, scene: 'fiber',
    fig: "Qua, dưới",
  },
  {
    kicker: '3.9', title: "Vật tìm được và tác phẩm lắp ghép", sub: "những thứ thường ngày được biến thành một tác phẩm",
    body: `
      <p class="lede">Một <b>assemblage</b> (tác phẩm lắp ghép) là tác phẩm 3-D dựng từ các vật tìm được: những thứ không được làm ra như nghệ thuật, được thu gom và nối lại thành một hình khối mới.</p>
      ${q("Investigating materials, processes, and ideas beyond those traditionally used to make art and design can expand possibilities for thinking and making. Researching materials, processes, and ideas that diverse thinkers and makers use can inform artists’ and designers’ selections.", 'CED')}
      <p>Trong hình, ${M.FOUND.length} vật nằm rải rác trên sàn (một thanh gỗ thùng, một lon thiếc, một cái nắp, một quả bóng, một đoạn ống thừa, một cái phễu, một vòng cao su). Từng vật một nhô lên bệ và xếp chồng thành một hình khối, và dây thép đỏ buộc các mối nối.</p>
      <ul>
        <li><b>Một vật tìm được mang theo ý nghĩa</b>: nó từng dùng làm gì, đến từ đâu, cũ mòn ra sao. Lịch sử ấy trở thành một phần của ý tưởng.</li>
        <li><b>Biến đổi là điều cốt lõi.</b> Chọn, cắt, kết hợp, nối, sơn và đặt biến các vật thành một tác phẩm; ô quy trình nên nói bạn đã làm gì với chúng.</li>
        <li><b>Tác phẩm của người khác không phải vật tìm được.</b> Mọi việc dùng ảnh, hình hay tác phẩm có sẵn đều phải ghi nguồn và “[e]xtend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.”</li>
      </ul>`,
    cam: { target: [ST.found, 1.8, 0], az: -10, el: 16, dist: 38 }, lit: 'objects', look: {}, scene: 'found',
    fig: "Tìm được, rồi lắp ghép",
  },
  {
    kicker: '3.10', title: "Chế tạo kỹ thuật số", sub: "in 3-D, cắt laser và ô Digital Tools",
    body: `
      <p class="lede">Chế tạo kỹ thuật số làm ra một hình khối thực từ một tệp máy tính. Nó có thể là cộng thêm (máy in 3-D) hoặc bớt đi (máy cắt laser, máy phay CNC).</p>
      <p>Trong hình, đầu phun của máy in (xanh) vạch đường viền từng lớp bằng nhựa nóng chảy, và hình khối mọc lên từng lớp một. Với chiều cao lớp thông thường ${M.PRINT.layer} mm, một bản in cao ${M.PRINT.h} mm cần ${M.PRINT.h} ÷ ${M.PRINT.layer} = ${M.LAYERS} lớp; với ${M.PRINT.fine} mm, ${M.LAYERS_FINE}: lớp mịn hơn ít thấy bậc hơn, nhưng bản in lâu hơn. Hình vẽ ${M.PRINT.drawn} lát, mỗi lát đại diện cho ${M.PER_DRAWN} lớp.</p>
      <ul>
        <li><b>In 3-D</b> (ở đây là in sợi nhựa) làm chảy nhựa như PLA và dựng từng lớp; các đường lớp là một chất cảm mà bạn có thể giữ, chà nhám đi hoặc sơn phủ.</li>
        <li><b>Cắt laser</b> cắt các tấm phẳng (bìa các-tông, ván ép, acrylic) theo các đường đã vẽ; sau đó các phần được ráp lại, thường bằng mối ghép rãnh và chốt lưỡi.</li>
        <li><b>Tệp không phải là tác phẩm.</b> Hồ sơ chấm điều bạn đã làm và chụp ảnh: các quyết định tạo mô hình, các lần thử, việc ráp, phần hoàn thiện.</li>
      </ul>
      <p>Mỗi hình ảnh có một ô <b>Digital Tools</b> (${M.SW.digital} ký tự, ở cả hai phần): ghi tên phần mềm và máy móc, và điều bạn đã làm với chúng (“modeled in CAD software; printed in PLA at ${M.PRINT.layer} mm layers; sanded and painted by hand”). Theo thuật ngữ của thang chấm, AI không phải là vật liệu: “AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.”</p>`,
    cam: { target: [ST.print, 1.8, 0], az: -12, el: 18, dist: 24 }, lit: 'layers', look: {}, scene: 'print',
    fig: "Từng lớp một",
  },
  {
    kicker: '3.11', title: "Thuộc tính vốn có và được diễn giải", sub: "một vật liệu là gì, và nó có nghĩa gì",
    body: `
      <p class="lede">Chọn một vật liệu là chọn hai thứ cùng lúc: tính chất vật lý và những liên tưởng của nó.</p>
      ${q("Selecting materials, processes, and ideas to investigate may be intentional, based on experiences, interests, and availability of materials and tools. Selection can be spontaneous, open to experimentation and discovery, or strategic, focused on a question, hypothesis, or goal. Artists and designers consider inherent (observable, physical) and interpreted (determined by context, including personal and cultural perspectives of the artist/designer and viewers) attributes.", 'CED')}
      <p>Trong hình, một thanh xà đã phong hóa (đỏ) chuyển từ một đống gỗ lên một cái bệ có thẻ nhãn. Các thuộc tính <b>vốn có</b> của nó đi theo nó: ${M.INHERENT.join(', ')}. Điều thay đổi là cách nó được đọc (xanh): gỗ xây dựng trong đống, một tác phẩm điêu khắc trên bệ. Bối cảnh đã đổi các thuộc tính <b>được diễn giải</b>.</p>
      <ul>
        <li><b>Vốn có</b> (quan sát được, vật lý): trọng lượng, độ cứng, độ dẻo, độ trong, màu sắc, bề mặt, cách nó chịu một nhát cắt hay mối hàn.</li>
        <li><b>Được diễn giải</b> (do bối cảnh quyết định): vật liệu được gắn với điều gì, lịch sử của nó, giá của nó, ý nghĩa của nó trong một nền văn hóa hay với một người xem. Thép có thể gợi công nghiệp, vàng gợi sự giàu có, chiếc chăn của trẻ nhỏ gợi sự an ủi.</li>
      </ul>
      ${q("Selecting one component to investigate can lead to questions about other components. For example, selecting a material to investigate can lead to questions about processes: how can the material be used? and ideas: what concepts and connotations are associated with the material?", 'CED')}`,
    cam: { target: [ST.attr, 1.8, 0], az: -8, el: 12, dist: 38 }, lit: 'beam', look: {}, scene: 'attr',
    fig: "Cùng một thanh xà, đọc theo hai cách",
  },
  {
    kicker: '3.12', title: "Không liên quan, có liên quan, tổng hợp", sub: "vật liệu, quy trình và ý tưởng gặp nhau như thế nào",
    body: `
      <p class="lede">Mục tiêu của cả hai phần hồ sơ là <b>sự tổng hợp</b>: một tác phẩm mà vật liệu, quy trình và ý tưởng là một quyết định duy nhất.</p>
      ${q("Materials, processes, and ideas used to make a work of art or design may be visually unrelated or disconnected within a work. They may be related or connected; or they may be synthesized. Synthesis of materials, processes, and ideas of works of art and design is demonstrated by visual evidence of integration or coalescence of these components.", 'CED')}
      <p>Trong hình, ba thành phần lúc đầu tách rời trên một đế: một vật liệu (khối lập phương), một quy trình (cột xanh), một ý tưởng (quả cầu đỏ). Khi không liên quan, chúng chỉ nằm cạnh nhau. Khi có liên quan, các đường nối chúng lại. Khi tổng hợp, chúng hòa vào một hình khối, trong đó không thể bỏ cái nào đi mà không làm thay đổi những cái còn lại.</p>
      <p>Thuật ngữ của thang chấm định nghĩa sự tổng hợp là “the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result.” Trong thang chấm Selected Works, tiêu chí C như sau:</p>
      <table class="data"><tr><th>điểm</th><th>quan hệ trực quan giữa vật liệu, quy trình và ý tưởng</th></tr>${M.RUBRIC_C.map((t, i) => `<tr><td>${i + 1}</td><td>${t}</td></tr>`).join('')}</table>
      <p>Một ví dụ giả định: một tác phẩm về hạn hán làm bằng đất sét để nguyên không nung và để nứt ra khi khô. Vật liệu (đất sét thô), quy trình (để khô không nung) và ý tưởng (hạn hán) là một. Cùng ý tưởng ấy đẽo bằng xốp và sơn nâu chỉ là có liên quan.</p>`,
    cam: { target: [ST.synth, 1.4, 0], az: -10, el: 14, dist: 30 }, lit: 'links', look: {}, scene: 'synth',
    fig: "Ba thành phần, một hình khối",
  },
  {
    kicker: '3.13', title: "Gọi tên vật liệu và quy trình", sub: "từ ngữ cụ thể, trong giới hạn ký tự; tóm tắt",
    body: `
      <p class="lede">The written fields are scored with the images, so the words have to match what the work shows.</p>
      <p>The CED: “When identifying materials, processes, and ideas of a work of art or design in writing, it is important to:”</p>
      <ul><li>“Begin by carefully and methodically observing the work of art or design”</li><li>“Consider which components are used, as well as why and how they are used”</li><li>“Use clear, concise words to provide essential information about materials, processes, and ideas”</li></ul>
      <table class="data"><tr><th>field (characters, with spaces)</th><th>Selected Works</th><th>Sustained Investigation</th></tr>
        <tr><td>Materials</td><td>${M.SW.materials}</td><td>${M.SI.materials}</td></tr><tr><td>Processes</td><td>${M.SW.processes}</td><td>${M.SI.processes}</td></tr>
        <tr><td>Digital Tools</td><td>${M.SW.digital}</td><td>${M.SI.digital}</td></tr><tr><td>Ideas visually evident</td><td>${M.SW.ideas}</td><td>(in the two prompts)</td></tr></table>
      <ul>
        <li><b>Specific beats general</b>: “reclaimed cedar fence boards, steel wire” says more than “wood”; “coil-built, scored and slipped, pit-fired” says more than “ceramics”.</li>
        <li><b>Name the family and the step</b>: modeled, carved, cast (and in what mold), constructed (with what joint), fired (how).</li>
      </ul>
      <p>The chapter in one line each: modeling <b>adds</b>, carving <b>removes</b>, casting <b>replaces</b>, construction <b>joins</b>. Armatures hold mass up; clay shrinks (${pc(M.SHRINK)} is a typical total); fiber hangs; found objects bring their history; digital tools go in their own field. Choose for inherent and interpreted attributes, and aim for a work where material, process and idea are synthesized.</p>`,
    cam: { target: [ST.joints / 2 - 1, 1.6, 0], az: -50, el: 26, dist: 98 }, lit: 'form', look: {}, scene: 'four',
    fig: "Thêm vào, lấy đi, thay thế, nối lại",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const J = k => M.JOINTS.find(j => j.key === k);
const jf = k => () => [["được giữ bởi", J(k).holds], ["tháo rời được", J(k).apart === null ? "tùy cách cố định" : J(k).apart ? 'yes' : 'no']];
export const PLATES = {
  addbase: { text: "Một giá nặn: một bàn xoay, để có thể làm việc với hình khối từ mọi phía.", facts: () => [['process', fam('add').name]] },
  lumps: { text: "Nặn, một quy trình cộng thêm: vật liệu mềm được ấn lên và tạo hình bằng tay.", facts: s => [["cục đã ấn lên", `${M.addCount(M.U(s, 'add'))} of ${M.ADD.n}`], ["có thể chỉnh sửa", "có: thêm, bớt, tạo hình lại"]] },
  carvebase: { text: "Bàn đẽo gọt.", facts: () => [['process', fam('carve').name]] },
  form: { text: "Hình khối: phần người đẽo giữ lại. Nó vốn ở bên trong khối vật liệu từ đầu.", facts: () => [['kept', `${M.KEPT} trên ${M.BLOCK_N} khối lập phương`]] },
  block: { text: "Khối vật liệu, trước khi đẽo: tối đa mà hình khối có thể có.", facts: () => [['cubes', `${M.BLOCK_N} (${M.CARVE.nx} × ${M.CARVE.ny} × ${M.CARVE.nz})`]] },
  chips: { text: "Bớt đi: vật liệu bị lấy đi, từ ngoài vào trong. Một nhát cắt không thể hoàn tác.", facts: s => [['removed', `${M.carvedNow(M.U(s, 'carve'))} of ${M.REMOVED}`], ["phần của khối vật liệu", pc(M.REMOVED_SHARE)]] },
  castbase: { text: "Bàn đúc.", facts: () => [['process', fam('cast').name]] },
  positive: { text: "Khối dương: hình khối gốc, ở đây nặn bằng đất sét. Khuôn được làm quanh nó.", facts: () => [["còn gọi là", "mẫu gốc, mẫu rập"]] },
  mold: { text: "Khuôn, khối âm: một chỗ rỗng theo hình khối dương, gồm hai nửa để mở ra được.", facts: () => [["vật liệu làm khuôn", "thạch cao, cao su silicone, alginate"]] },
  cast: { text: "Bản đúc: lại là khối dương, bằng một vật liệu mới.", facts: s => [['now', M.castStep(M.U(s, 'cast'))], ["vật liệu đúc", "thạch cao, nhựa resin, bê tông, sáp, đất sét lỏng, kim loại"]] },
  jointbase: { text: "Sáu mối ghép trên một bàn; màu đỏ đánh dấu phần làm nhiệm vụ nối.", facts: () => [['joints', M.JOINTS.map(j => j.name.toLowerCase()).join(', ')]] },
  slot: { text: "Mối ghép rãnh: hai khe cài vào nhau, không cần keo.", facts: jf('slot') },
  tab: { text: "Mối ghép chốt lưỡi: một lưỡi luồn qua khe và gập phẳng.", facts: jf('tab') },
  lap: { text: "Mối ghép chồng mép: hai phần chồng lên nhau, và phần chồng được cố định.", facts: jf('lap') },
  pin: { text: "Mối ghép đinh ghim: một chốt gỗ, đinh tán hoặc bu lông xuyên qua cả hai phần; nó có thể cho chúng xoay.", facts: jf('pin') },
  glue: { text: "Mối ghép keo: một lớp chất dính gắn hai mặt.", facts: jf('glue') },
  weld: { text: "Hàn: kim loại được nung chảy ở đường nối để các phần hợp nhất.", facts: jf('weld') },
  armbase: { text: "Đế mà khung xương được cố định vào.", facts: () => [['often', "ván ép với một ống hoặc một cột"]] },
  armature: { text: "Khung xương: một bộ xương bằng dây nâng đất sét ở chỗ nó vươn ra.", facts: s => [['now', M.armStep(M.U(s, 'armature'))], ['materials', "dây làm khung, thanh, gỗ, giấy bạc, lưới thép"]] },
  clay: { text: "Đất sét, vẽ trong suốt để thấy dây. Khối lượng của nó là thứ khung xương phải gánh.", facts: () => [['lumps', `${M.ARM.lumps}`]] },
  bat: { text: "Một bàn xoay tay: quay bằng tay để làm việc quanh cái bình.", facts: () => [['not', "một bàn xoay của thợ gốm; nó không dùng để vuốt"]] },
  coils: { text: "Cuộn đất: những dải đất sét xếp chồng, khía, bôi slip và nối lại.", facts: s => [['coils', `${M.coilCount(M.U(s, 'coil'))} of ${M.COIL.n}`]] },
  wall: { text: "Các cuộn đất được làm nhẵn thành một thành liền, cả trong lẫn ngoài.", facts: () => [['methods', M.HAND.map(h => h.name.toLowerCase()).join(', ')]] },
  shelf: { text: "Giá lò nung.", facts: () => [['firings', "nung biscuit, rồi nung men"]] },
  pot: { text: "Một cái bình qua bốn giai đoạn. Mọi chiều dài đều co; tổng ở đây là một giá trị thông thường, không phải một quy tắc.", facts: s => { const st = M.FIRE_STAGES[M.fireStage(M.U(s, 'fire'))]; return [['stage', st.name], ['', st.what], ['made', `${M.POT.h} in`], ['fired', `${f1(M.POT_FIRED)} in (nhỏ hơn ${pc(M.SHRINK)})`]]; } },
  ghost: { text: "Đường viền của cái bình lúc làm, để so sánh.", facts: () => [["thể tích sau khi nung", `${pc(M.VOL)} so với ban đầu`]] },
  kiln: { text: "Lò nung, cho các lần nung biscuit và nung men.", facts: () => [['bisque', "cứng, xốp"], ['glaze', "lớp phủ như thủy tinh, kích thước cuối cùng"]] },
  loom: { text: "Một khung dệt: giữ sợi dọc căng trong khi sợi ngang được dệt qua.", facts: () => [["sợi dọc", `${M.WEAVE.warp}`]] },
  warp: { text: "Sợi dọc: những sợi căng theo chiều dài trên khung dệt.", facts: () => [['threads', `${M.WEAVE.warp}`]] },
  weft: { text: "Sợi ngang: đi qua sợi dọc, qua một sợi rồi dưới sợi kế tiếp, đổi chỗ ở mỗi hàng.", facts: s => [['rows', `${M.rowsNow(M.U(s, 'fiber'))} of ${M.WEAVE.rows}`]] },
  foundfloor: { text: "Sàn xưởng, nơi các vật được thu gom.", facts: () => [['objects', `${M.FOUND.length}`]] },
  foundplinth: { text: "Cái bệ mà tác phẩm lắp ghép được dựng trên đó.", facts: () => [['', "một cái đế đặt vật tách riêng để ngắm"]] },
  objects: { text: "Vật tìm được: những thứ thường ngày, làm ra cho mục đích khác, được chọn vì hình dạng và lịch sử của chúng.", facts: () => [['objects', M.FOUND.map(f => f.name.slice(2).toLowerCase()).join(', ')]] },
  binding: { text: "Dây thép buộc các mối nối: trong một tác phẩm lắp ghép, cách nối các vật là một phần của điều bạn đã làm.", facts: () => [['joins', "dây thép, bu lông, keo, mối hàn"]] },
  bed: { text: "Bàn in: lớp đầu tiên dính vào nó.", facts: () => [["chiều cao lớp", `${M.PRINT.layer} mm`]] },
  layers: { text: "Các lớp đã in, mỗi lớp là một lát mỏng của hình khối do đầu phun vạch ra.", facts: s => [['layer', `${M.printLayer(M.U(s, 'print'))} of ${M.LAYERS}`], ["mỗi lát được vẽ", `${M.PER_DRAWN} layers`], ["ở mức 0.1 mm", `${M.LAYERS_FINE} layers`]] },
  nozzle: { text: "Đầu phun: đặt nhựa nóng chảy dọc theo đường đi của mỗi lớp.", facts: () => [['material', "sợi nhựa in, ví dụ PLA"]] },
  attrfloor: { text: "Sàn: một bãi gỗ ở bên trái, một phòng trưng bày ở bên phải.", facts: () => [['context', 'changes'], ["thanh xà", "không"]] },
  pile: { text: "Một đống gỗ: ở đây thanh xà được đọc như vật liệu xây dựng.", facts: () => [["được hiểu là", 'lumber']] },
  attrplinth: { text: "Một cái bệ và một thẻ nhãn: bối cảnh bảo người xem hãy ngắm.", facts: () => [["được hiểu là", "một tác phẩm điêu khắc"]] },
  beam: { text: "Một thanh xà. Các thuộc tính vốn có của nó ở đâu cũng như nhau; các thuộc tính được diễn giải đổi theo bối cảnh.", facts: s => [['inherent', M.INHERENT.join(', ')], ['now', M.attrPlace(M.U(s, 'attr'))]] },
  synthbase: { text: "Một tác phẩm, với ba thành phần của nó.", facts: () => [['components', "vật liệu, quy trình, ý tưởng"]] },
  material: { text: "Material: “physical substances that artists and designers use”.", facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  process: { text: "Process: “physical and conceptual activities … involved with making”.", facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  idea: { text: "Idea: “concepts used to make works of art and design”.", facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  links: { text: "Các quan hệ nhìn thấy được giữa các thành phần; sự tổng hợp hòa chúng thành một kết quả.", facts: s => { const k = M.synStage(M.U(s, 'synth')); return [['now', M.SYN[k].name], ['CED', M.SYN[k].text]]; } },
};
