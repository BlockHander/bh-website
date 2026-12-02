// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const lvl = s => M.LEVELS[M.cycle(s, 'levels', M.LEVELS.length).k];
const term = s => M.TERMS[M.cycle(s, 'terms', M.TERMS.length).k];
const cav = k => M.CAVITIES.find(c => c.key === k);
const tis = k => M.TISSUES.find(t => t.key === k);
const sys = s => M.SYSTEMS[M.cycle(s, 'systems', M.SYSTEMS.length).k];
const tempU = s => M.U(s, 'negative');

export const PAGES = [
  {
    kicker: "Chương 1", title: "Kế hoạch tổng thể của cơ thể", sub: "các mức tổ chức, ngôn ngữ của giải phẫu học và cân bằng nội môi",
    body: `
      <p class="lede">Giải phẫu học nghiên cứu cấu trúc của cơ thể: có gì và ở đâu. Sinh lí học nghiên cứu chức năng: mỗi bộ phận hoạt động ra sao. Hai môn đi cùng nhau, vì cấu tạo của một bộ phận giải thích nó làm được gì.</p>
      <p>Cơ thể được xây dựng theo các mức, mỗi mức gồm các mức trước đó. Hình đi lên từng mức với một ví dụ là quả tim:</p>
      <ul>
        <li><b>Hóa học</b>: nguyên tử và các phân tử chúng tạo nên (nước, protein).</li>
        <li><b>Tế bào</b>: đơn vị nhỏ nhất còn sống. Ở đây là một tế bào cơ tim.</li>
        <li><b>Mô</b>: một nhóm tế bào giống nhau cùng làm một việc: mô cơ tim.</li>
        <li><b>Cơ quan</b>: hai hay nhiều mô tạo thành một cấu trúc có chức năng: quả tim.</li>
        <li><b>Hệ cơ quan</b>: các cơ quan phối hợp với nhau: hệ tim mạch, gồm tim và mạch máu.</li>
        <li><b>Cơ thể</b>: cả một con người, với tất cả ${M.SYSTEMS.length} hệ cơ quan cùng hoạt động.</li>
      </ul>
      <p>Chương này đặt nền cho phần còn lại của sách: những từ các nhà giải phẫu dùng để nói vị trí của các bộ phận, cách cơ thể được chia thành các vùng và khoang, bốn loại mô, và <b>cân bằng nội môi</b>, trạng thái bên trong ổn định mà mọi hệ cơ quan đều cố giữ.</p>`,
    cam: { target: [ST.levels + 1.5, 2.4, 0], az: -6, el: 14, dist: 66 }, lit: 'organ', look: {}, scene: 'levels',
    fig: "Các mức tổ chức",
  },
  {
    kicker: '1.1', title: "Tư thế giải phẫu và các thuật ngữ chỉ hướng", sub: "trên, trước, gần đường giữa, gần gốc chi, nông và các từ trái nghĩa của chúng",
    body: `
      <p class="lede">“Ở trên” và “ở phía trước” thay đổi khi một người nằm xuống hoặc quay người. Giải phẫu học tránh điều đó bằng cách mô tả mọi cơ thể như thể đang đứng ở một tư thế cố định.</p>
      <p>Ở <b>tư thế giải phẫu</b>, cơ thể đứng thẳng, nhìn về phía trước, hai chân khép lại, hai tay buông xuôi hai bên với lòng bàn tay hướng ra trước. “Phải” và “trái” luôn là của chính người đó, không phải của người quan sát: trong hình, bên phải của người đó nằm ở phía bên trái của bạn.</p>
      ${tbl(['term', 'opposite', 'means', 'example'], M.TERMS.map(t => [t.a, t.b, t.say, t.ex]))}
      <p><b>Gần gốc chi</b> và <b>xa gốc chi</b> dùng cho các chi (và một số ống, như các phần của ống thận): vai ở gần gốc chi hơn khuỷu tay, các ngón tay ở xa gốc chi hơn cổ tay. Ở người, <b>trước</b> có nghĩa giống <b>bụng</b> (phía bụng) và <b>sau</b> có nghĩa giống <b>lưng</b> (phía lưng).</p>
      <p>Các thuật ngữ này so sánh hai cấu trúc, nên một câu cần có cả hai: “đầu gối ở xa gốc chi hơn hông” là một câu đầy đủ; “đầu gối ở xa gốc chi” thì không.</p>`,
    cam: { target: [ST.terms, 5.2, 0], az: -32, el: 8, dist: 30 }, lit: 'pair', look: {}, scene: 'terms',
    fig: "Các thuật ngữ chỉ hướng",
  },
  {
    kicker: '1.2', title: "Mặt phẳng và lát cắt", sub: "mặt phẳng dọc, trán và ngang",
    body: `
      <p class="lede">Để nhìn vào bên trong cơ thể, các nhà giải phẫu và máy quét cắt nó, trên thực tế hoặc trong hình ảnh, theo những bề mặt phẳng gọi là mặt phẳng. Một đường cắt theo một mặt phẳng gọi là lát cắt.</p>
      ${tbl(['plane', "chia cơ thể thành"], M.PLANES.map(p => [p.name, p.cuts]))}
      <ul>
        <li><b>Mặt phẳng dọc</b> đi thẳng đứng từ trước ra sau. <b>Mặt phẳng dọc giữa</b> đi xuống chính giữa cơ thể; mọi mặt phẳng dọc khác gọi là mặt phẳng cạnh dọc.</li>
        <li><b>Mặt phẳng trán</b>, còn gọi là mặt phẳng vành, đi thẳng đứng từ bên này sang bên kia.</li>
        <li><b>Mặt phẳng ngang</b> đi theo phương nằm ngang. Một “lát” chụp CT hoặc MRI ở bụng thường là một lát cắt ngang.</li>
      </ul>
      <p>Hình lần lượt quét từng mặt phẳng qua cơ thể. Cùng một cơ quan trông khác nhau ở mỗi lát cắt, nên bác sĩ chẩn đoán hình ảnh luôn nói rõ ảnh nằm ở mặt phẳng nào.</p>`,
    cam: { target: [ST.planes, 5.0, 0], az: -38, el: 16, dist: 30 }, lit: 'plane', look: {}, scene: 'planes',
    fig: "Ba mặt phẳng cắt",
  },
  {
    kicker: '1.3', title: "Các khoang và vùng của cơ thể", sub: "khoang lưng và khoang bụng; các phần tư và các vùng",
    body: `
      <p class="lede">Các cơ quan nằm trong những khoảng kín gọi là khoang cơ thể. Các khoang này bảo vệ cơ quan và cho phép chúng chuyển động và đổi kích thước, như phổi và dạ dày.</p>
      <ul>
        <li><b>Khoang lưng</b> (màu xanh) nằm ở phía sau: <b>khoang sọ</b>, bên trong hộp sọ, chứa não; <b>ống sống</b>, bên trong cột sống, chứa tủy sống. Cả hai đều được lót bởi các màng não.</li>
        <li><b>Khoang bụng</b> theo nghĩa rộng (màu đỏ) nằm ở phía trước và lớn hơn nhiều. <b>Cơ hoành</b> chia nó thành <b>khoang ngực</b> ở trên (phổi nằm trong các khoang màng phổi, và tim nằm trong khoang màng tim, ở vùng giữa gọi là trung thất) và <b>khoang bụng–chậu</b> ở dưới: <b>khoang bụng</b> (dạ dày, ruột, gan, lách) nằm trên <b>khoang chậu</b> (bàng quang, trực tràng, cơ quan sinh sản).</li>
      </ul>
      <p>Các <b>màng thanh mạc</b> mỏng gồm hai lớp lót khoang bụng theo nghĩa rộng và bao phủ các cơ quan trong đó: màng phổi quanh phổi, màng tim quanh tim, phúc mạc trong ổ bụng. Dịch giữa hai lớp giúp các cơ quan trượt lên nhau mà không bị ma sát.</p>
      <p>Để mô tả vị trí đau hay vị trí một cơ quan, bác sĩ chia bụng thành ${M.QUADRANTS.length} <b>phần tư</b> (${M.QUADRANTS.join(', ')}) hoặc, chi tiết hơn, ${M.REGIONS} <b>vùng</b> theo lưới ba nhân ba. Cơn đau viêm ruột thừa thường dừng lại ở phần tư dưới phải.</p>`,
    cam: { target: [ST.cavities, 5.6, 0], az: -62, el: 8, dist: 26 }, lit: 'thoracic', look: {}, scene: 'cavities',
    fig: "Khoang lưng và khoang bụng",
  },
  {
    kicker: '1.4', title: "Bốn loại mô", sub: "biểu mô, mô liên kết, mô cơ và mô thần kinh",
    body: `
      <p class="lede">Mọi cơ quan trong cơ thể đều được tạo nên từ chỉ bốn loại mô, với lượng và cách sắp xếp khác nhau.</p>
      ${tbl(['tissue', 'does', 'examples'], M.TISSUES.map(t => [t.name, t.does, t.ex]))}
      <ul>
        <li><b>Mô biểu mô</b> gồm các tế bào xếp sát nhau thành từng tấm, gần như không có gì ở giữa, nằm trên một <b>màng đáy</b>. Nó không có mạch máu riêng. Biểu mô được gọi tên theo số lớp (đơn: một lớp; tầng: nhiều lớp) và hình dạng tế bào (lát: dẹt; vuông; trụ: cao).</li>
        <li><b>Mô liên kết</b> thì ngược lại: một ít tế bào nằm rải rác trong nhiều <b>chất nền ngoại bào</b>, gồm các sợi protein (collagen, sợi chun, sợi lưới) trong một chất cơ bản. Chất nền quyết định tính chất của mô: cứng ở xương, dẻo như cao su ở sụn, lỏng ở máu.</li>
        <li><b>Mô cơ</b> gồm các tế bào có khả năng co ngắn lại. Cơ vân làm xương chuyển động dưới sự điều khiển có ý thức; cơ tim bơm máu; cơ trơn bóp các cơ quan rỗng và mạch máu.</li>
        <li><b>Mô thần kinh</b> gồm các neuron, dẫn truyền tín hiệu điện, và các tế bào thần kinh đệm nâng đỡ chúng.</li>
      </ul>
      <p>Dạ dày có đủ cả bốn loại: một biểu mô lót bên trong, mô liên kết gắn kết nó, cơ trơn co bóp nhào trộn, và các dây thần kinh điều khiển.</p>`,
    cam: { target: [ST.tissues + 1.5, 1.2, 0], az: -8, el: 24, dist: 58 }, lit: 'epi', look: {}, scene: 'tissues',
    fig: "Bốn loại mô",
  },
  {
    kicker: '1.5', title: "Cân bằng nội môi và điều hòa ngược âm tính", sub: "điểm đặt, thụ thể, trung tâm điều khiển, cơ quan đáp ứng",
    body: `
      <p class="lede">Bên ngoài, nhiệt độ lên xuống, bữa ăn đến rồi đi, và bạn khi chạy khi ngồi yên. Bên trong, thân nhiệt, đường huyết, huyết áp và pH máu vẫn nằm trong những khoảng hẹp. Giữ chúng ở đó là <b>cân bằng nội môi</b>.</p>
      <p>Phần lớn việc này được thực hiện nhờ <b>điều hòa ngược âm tính</b>: một biến đổi của đại lượng kích hoạt một đáp ứng đẩy đại lượng đó trở lại theo hướng ngược lại. Mọi vòng điều hòa đều có cùng các thành phần:</p>
      <ul>
        <li>Một <b>kích thích</b>: sự thay đổi của đại lượng được điều hòa.</li>
        <li>Một <b>thụ thể</b> (cảm biến) phát hiện ra nó.</li>
        <li>Một <b>trung tâm điều khiển</b> so sánh nó với <b>điểm đặt</b> và quyết định đáp ứng. Với nhiệt độ, đó là vùng dưới đồi, với điểm đặt gần ${M.SET} °C.</li>
        <li>Một <b>cơ quan đáp ứng</b>, là cơ hoặc tuyến, thực hiện đáp ứng đó.</li>
      </ul>
      <p>Hình chạy một giờ minh họa. Tập thể dục làm cơ thể nóng lên tới ${M.TEMP.hot.toFixed(1)} °C: các tuyến mồ hôi tiết ra và mạch máu ở da giãn ra, làm mất nhiệt, và nhiệt độ hạ trở lại. Sau đó, trời lạnh đẩy nhiệt độ xuống tới ${M.TEMP.cold.toFixed(1)} °C: cơ vân run lên và mạch máu ở da co lại, giữ nhiệt trong cơ thể. Dù theo hướng nào, đáp ứng cũng <i>chống lại</i> sự thay đổi.</p>
      <p>Vì sự điều chỉnh chỉ bắt đầu sau khi có thay đổi, một đại lượng được điều hòa không bao giờ đứng yên đúng tại điểm đặt. Nó dao động trong một khoảng nhỏ quanh điểm đó, chính là khoảng bình thường mà phiếu xét nghiệm ghi.</p>`,
    cam: { target: [ST.negative, 4.4, 0], az: -6, el: 8, dist: 52 }, lit: 'loop', look: {}, scene: 'negative',
    fig: "Nhiệt độ được giữ ở điểm đặt",
  },
  {
    kicker: '1.5', title: "Điều hòa ngược dương tính", sub: "một đáp ứng khuếch đại sự thay đổi, cho đến khi một sự kiện chấm dứt nó",
    body: `
      <p class="lede">Trong <b>điều hòa ngược dương tính</b>, đáp ứng đẩy đại lượng đi xa hơn theo cùng hướng. Điều đó sẽ nguy hiểm nếu cứ tiếp diễn, nên cơ thể chỉ dùng nó cho những sự kiện cần hoàn tất nhanh, và có một yếu tố bên ngoài vòng điều hòa chấm dứt nó.</p>
      <p>Sinh con là ví dụ kinh điển, và hình chạy lại quá trình đó:</p>
      <ol>
        <li>Đầu em bé ép lên cổ tử cung và làm nó giãn ra.</li>
        <li>Các thụ thể căng giãn gửi tín hiệu đến vùng dưới đồi.</li>
        <li>Tuyến yên sau giải phóng <b>oxytocin</b> (màu xanh) vào máu.</li>
        <li>Oxytocin làm tử cung co mạnh hơn, khiến đầu em bé ép vào cổ tử cung còn mạnh hơn nữa.</li>
      </ol>
      <p>Mỗi cơn co trong hình minh họa mạnh gấp ${M.LABOR.grow} lần cơn co trước. Vòng điều hòa kết thúc khi em bé chào đời: sự kéo giãn dừng lại, và tín hiệu cũng dừng theo.</p>
      <p>Đông máu là một ví dụ khác: tiểu cầu dính vào mạch máu bị rách giải phóng các chất thu hút thêm tiểu cầu, cho đến khi nút tiểu cầu bịt kín chỗ rách. Trong bài thi, hãy hỏi xem đáp ứng làm giảm sự thay đổi (âm tính) hay làm tăng thêm (dương tính).</p>`,
    cam: { target: [ST.positive, 4.6, 0], az: -6, el: 8, dist: 52 }, lit: 'ploop', look: {}, scene: 'positive',
    fig: "Các cơn co tự khuếch đại",
  },
  {
    kicker: '1.6', title: "Các hệ cơ quan", sub: "mười một hệ, một cơ thể",
    body: `
      <p class="lede">Phần còn lại của sách đi qua cơ thể theo từng hệ cơ quan. Chúng được tách riêng để dễ học, nhưng không hệ nào hoạt động một mình.</p>
      ${tbl(['system', "các cơ quan chính", "các chức năng chính"], M.SYSTEMS.map(x => [x.name, x.organs, x.does]))}
      <p>Hãy lấy một hơi thở: hệ hô hấp đưa oxygen vào, hệ tim mạch mang nó tới một cơ, cơ dùng nó để làm cử động một xương của hệ xương, hệ thần kinh đã ra lệnh cho cử động, còn hệ tiết niệu và hệ hô hấp sẽ thải các chất thải. Mọi vòng cân bằng nội môi đều đi qua nhiều hệ theo cách như vậy.</p>
      <p>Hai hệ làm nhiệm vụ điều khiển của cơ thể: <b>hệ thần kinh</b>, nhanh và chính xác, bằng tín hiệu điện; và <b>hệ nội tiết</b>, chậm hơn và lan rộng, bằng hormone trong máu.</p>`,
    cam: { target: [ST.systems, 4.6, 0], az: -6, el: 8, dist: 38 }, lit: 'osys', look: {}, scene: 'systems',
    fig: "Mười một hệ cơ quan",
  },
];

const level = k => ({ text: `Mức ${M.LEVELS.find(l => l.key === k).name}: ${M.LEVELS.find(l => l.key === k).ex}.`, facts: s => [["đang được tô sáng", lvl(s).name]] });
const cavity = k => ({ text: `${cav(k).name.toLowerCase()}, một phần của khoang ${cav(k).side}.`, facts: () => [['holds', cav(k).holds]] });
const tissue = k => ({ text: `Mô ${tis(k).name}: ${tis(k).does}.`, facts: () => [['examples', tis(k).ex]] });
export const PLATES = {
  chem: level('chem'), cell: level('cell'), tissue: level('tissue'), organ: level('organ'), system: level('system'), organism: level('organism'),
  person: { text: "Một cơ thể ở tư thế giải phẫu: đứng thẳng, nhìn về phía trước, tay buông hai bên, lòng bàn tay hướng ra trước. Phải và trái là của chính người đó.", facts: () => [["dùng cho", "mọi thuật ngữ chỉ hướng"]] },
  pair: { text: "Một cặp thuật ngữ chỉ hướng, mỗi thuật ngữ trái nghĩa với thuật ngữ kia.", facts: s => [['red', term(s).a], ['blue', term(s).b], ['example', term(s).ex]] },
  personP: { text: "Cơ thể, được cắt theo từng mặt phẳng một.", facts: () => [['planes', M.PLANES.length]] },
  plane: { text: "Một mặt phẳng cắt.", facts: s => { const p = M.PLANES[M.cycle(s, 'planes', 3).k]; return [['plane', p.name], ["chia thành", p.cuts]]; } },
  shell: { text: "Thành cơ thể, vẽ trong suốt. Khoang lưng màu xanh, khoang bụng theo nghĩa rộng màu đỏ.", facts: () => [["ngăn cách khoang bụng theo nghĩa rộng", "cơ hoành"]] },
  cranial: cavity('cranial'), vertebral: cavity('vertebral'), thoracic: cavity('thoracic'), abdominal: cavity('abdominal'), pelvic: cavity('pelvic'),
  diaphragm: { text: "Cơ hoành: một vòm cơ vân nằm giữa khoang ngực và khoang bụng–chậu, và là cơ chính của hô hấp.", facts: () => [['above', "khoang ngực"], ['below', "khoang bụng–chậu"]] },
  epi: tissue('epi'), conn: tissue('conn'), mus: tissue('mus'), nerv: tissue('nerv'),
  temp: { text: "Thân nhiệt trong một giờ (một đường minh họa): bị đẩy lên bởi tập thể dục, rồi bị đẩy xuống bởi lạnh, mỗi lần đều được đưa trở lại.", facts: s => [['now', `${M.tempAt(tempU(s)).toFixed(1)} °C`], ['effectors', M.effectorAt(tempU(s))]] },
  setpoint: { text: "Điểm đặt mà vùng dưới đồi dùng để so sánh.", facts: () => [['temperature', `khoảng ${M.SET} °C`]] },
  loop: { text: "Một vòng điều hòa ngược âm tính: đáp ứng chống lại kích thích.", facts: () => M.LOOP.map((n, i) => [n.toLowerCase(), M.LOOP_SAY[i]]) },
  contraction: { text: "Cường độ mỗi cơn co khi chuyển dạ (minh họa): cơn sau mạnh hơn cơn trước cho đến khi em bé chào đời.", facts: s => [['now', M.laborStep(M.U(s, 'positive'))]] },
  ploop: { text: "Một vòng điều hòa ngược dương tính: đáp ứng làm mạnh thêm kích thích.", facts: () => [["kết thúc khi", "em bé chào đời"]] },
  oxytocin: { text: "Oxytocin, được tạo ra ở vùng dưới đồi và giải phóng từ tuyến yên sau; nó làm tử cung co lại.", facts: () => [['effect', "các cơn co mạnh hơn"]] },
  personS: { text: "Cả cơ thể: mọi hệ cơ quan cùng hoạt động.", facts: () => [['systems', M.SYSTEMS.length]] },
  osys: { text: "Từng hệ cơ quan một.", facts: s => [['system', sys(s).name], ['organs', sys(s).organs], ['does', sys(s).does]] },
};
