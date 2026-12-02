// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const part = s => M.BONE[M.cycle(s, 'longbone', M.BONE.length).k];
const layer = s => M.LAYERS[M.cycle(s, 'skin', 3).k];
const nine = k => M.NINES.find(r => r.key === k);

export const PAGES = [
  {
    kicker: "Chương 2", title: "Da, xương và khớp", sub: "hệ vỏ bọc và hệ xương",
    body: `
      <p class="lede">Da bao phủ cơ thể và bộ xương nâng đỡ nó. Cả hai đều là cơ quan sống: da thay lớp bề mặt khoảng mỗi ${M.SKIN_WEEKS} tuần, và xương được hòa tan và xây lại suốt đời.</p>
      <p>Hình là một <b>xương dài</b>, dài hơn rộng, như xương đùi hay xương cánh tay, vẽ với phần thân trong suốt:</p>
      ${tbl(['part', "nó là gì"], M.BONE.map(b => [b.name, b.does]))}
      <p>Xương làm nhiều việc hơn là nâng đỡ cơ thể. Chúng bảo vệ các cơ quan (hộp sọ, xương sườn), làm đòn bẩy cho cơ, dự trữ calcium và phosphate, dự trữ mỡ trong tủy vàng, và tạo tế bào máu trong tủy đỏ (sự tạo máu), có ở xương xốp của xương chậu, xương ức, đốt sống và hai đầu của xương dài.</p>
      <p>Chương này bắt đầu với da và các lớp của nó, rồi đến mô xương, cách xương lớn lên và tái tạo, bộ xương như một tổng thể, và các khớp nơi các xương gặp nhau.</p>
`,
    cam: { target: [ST.longbone, 3.6, 0], az: -10, el: 14, dist: 42 }, lit: 'plate', look: {}, scene: 'longbone',
    fig: "Một xương dài",
  },
  {
    kicker: '2.1', title: "Các lớp của da", sub: "biểu bì, bì và hạ bì",
    body: `
      <p class="lede">Da, cùng với lông, móng và các tuyến, là hệ vỏ bọc, cơ quan lớn nhất của cơ thể. Nó có hai lớp nằm trên một lớp thứ ba giữ nó cố định.</p>
      <ul>
        <li><b>Biểu bì</b> là biểu mô lát tầng hóa sừng, không có mạch máu. Các tế bào của nó, <b>tế bào sừng</b>, sinh ra nhờ phân chia ở lớp sâu nhất và bị đẩy lên bề mặt, chứa đầy protein dai keratin và chết dần trên đường đi. Hình cho thấy chúng đi lên và dẹt dần.</li>
        <li><b>Bì</b> là mô liên kết, giàu sợi collagen và sợi đàn hồi, chứa các mạch máu, dây thần kinh và thụ thể xúc giác, các nang lông và các tuyến mồ hôi, tuyến bã.</li>
        <li><b>Hạ bì</b> (lớp dưới da), bên dưới da thực sự, phần lớn là mỡ: nó cách nhiệt, dự trữ năng lượng và giữ da bám vào cơ bên dưới.</li>
      </ul>
      ${tbl(["lớp (từ trên xuống dưới)", "có gì ở đó"], M.STRATA.map(x => [x.name, x.is]))}
      <p>Da mỏng, ở hầu hết cơ thể, có bốn lớp; da dày ở lòng bàn tay và bàn chân có năm lớp, thêm lớp bóng. Lớp sừng bong ra và được thay mới khoảng mỗi ${M.SKIN_WEEKS} tuần.</p>
`,
    cam: { target: [ST.skin, 3.6, 0], az: -24, el: 16, dist: 30 }, lit: 'epidermis', look: {}, scene: 'skin',
    fig: "Da cắt ngang",
  },
  {
    kicker: '2.1', title: "Da làm gì, và khi bị bỏng", sub: "bảo vệ, thân nhiệt, vitamin D; quy tắc số chín",
    body: `
      <p class="lede">Da là hàng rào chống mất nước, vi sinh vật và tia cực tím, là một cơ quan cảm giác, và là một trong những cách chính để cơ thể điều hòa thân nhiệt.</p>
      <ul>
        <li><b>Thân nhiệt</b>: khi cơ thể nóng, các <b>tuyến mồ hôi ngoại tiết</b> tiết mồ hôi, bay hơi làm mát da, và các mạch máu ở bì giãn ra để tỏa nhiệt. Khi lạnh, chúng co lại.</li>
        <li><b>Melanin</b>, do tế bào hắc tố ở lớp đáy tạo ra, hấp thụ tia cực tím và bảo vệ DNA của các tế bào đang phân chia. Màu da phụ thuộc vào lượng melanin chúng tạo ra, không phụ thuộc vào số lượng tế bào hắc tố.</li>
        <li><b>Vitamin D</b>: tia cực tím B biến một phân tử gốc cholesterol trong da thành vitamin D, chất cơ thể cần để hấp thụ calcium từ thức ăn.</li>
      </ul>
      ${tbl(['burn', 'reaches'], M.DEGREES.map(d => [d.name, d.reaches]))}
      <p>Mức nghiêm trọng của một vết bỏng phụ thuộc vào độ sâu và phần bề mặt cơ thể mà nó bao phủ, điều quyết định bệnh nhân mất bao nhiêu dịch. <b>Quy tắc số chín</b> ước tính diện tích ở người lớn: đầu và cổ 9%, mỗi tay 9%, mặt trước và mặt sau thân mỗi mặt 18%, mỗi chân 18%, vùng đáy chậu 1%, cộng lại là ${M.NINES_TOTAL}%.</p>
      <p>Hình làm bỏng một bệnh nhân giả định từng vùng một: ${M.CASE.map(k => `${nine(k).name.toLowerCase()} (${nine(k).pc}%)`).join(', ')}, chiếm ${M.casePc(M.CASE.length)}% cơ thể.</p>
`,
    cam: { target: [ST.burns, 4.6, 0], az: -16, el: 8, dist: 30 }, lit: 'burned', look: {}, scene: 'burns',
    fig: "Quy tắc số chín",
  },
  {
    kicker: '2.2', title: "Mô xương", sub: "xương đặc và xương xốp; osteon; các tế bào xương",
    body: `
      <p class="lede">Xương là mô liên kết có chất nền đã cứng lại: sợi collagen làm xương mềm dẻo, còn các tinh thể calcium phosphate (hydroxyapatite) làm xương cứng.</p>
      <ul>
        <li><b>Xương đặc</b> dày đặc và tạo nên lớp vỏ ngoài của mọi xương. Đơn vị của nó là <b>osteon</b> (hệ Havers): các vòng chất nền gọi là <b>lá xương</b> quanh một <b>ống trung tâm</b> chứa mạch máu và dây thần kinh. Hình cắt mở một osteon.</li>
        <li><b>Xương xốp</b> lấp đầy hai đầu của xương dài và phần trong của xương dẹt: một mạng lưới các thanh mỏng (bè xương) theo các đường chịu lực, nhẹ hơn xương đặc, với tủy đỏ ở giữa.</li>
      </ul>
      ${tbl(['cell', 'does'], M.CELLS.map(c => [c.name, c.does]))}
      <p>Các tế bào xương nằm trong những khoảng nhỏ (hốc xương) giữa các lá xương và với tới nhau, cũng như tới ống trung tâm, qua các kênh rất nhỏ gọi là vi ống xương, nên chất dinh dưỡng đi từ tế bào này sang tế bào khác xuyên qua xương cứng.</p>
`,
    cam: { target: [ST.osteon, 3.0, 0], az: -14, el: 24, dist: 36 }, lit: 'osteon', look: {}, scene: 'osteon',
    fig: "Một osteon, được cắt mở",
  },
  {
    kicker: '2.2', title: "Sự lớn lên và tái tạo của xương", sub: "sụn tăng trưởng; hủy cốt bào và tạo cốt bào; calcium",
    body: `
      <p class="lede">Xương không bao giờ hoàn tất. Hủy cốt bào làm tan xương cũ và tạo cốt bào tạo xương mới, suốt đời, nên bộ xương tự sửa chữa và thích nghi với tải trọng đặt lên nó.</p>
      <p>Hình chạy một chu kì <b>tái tạo xương</b>: một hủy cốt bào (màu đỏ) làm tan một hố trên bề mặt, giải phóng calcium vào máu; sau đó các tạo cốt bào (màu xanh) lấp đầy hố bằng chất nền mới, rồi chất nền cứng lại. Tập luyện có chịu trọng lượng làm cán cân nghiêng về phía tạo xương, vì vậy xương dày lên khi dùng nhiều và mỏng đi khi nằm lâu hoặc ở ngoài không gian.</p>
      <p><b>Sự lớn lên theo chiều dài</b> diễn ra ở các <b>sụn tăng trưởng</b>, những đĩa sụn giữa thân xương và hai đầu xương. Sụn lớn lên ở phía đầu xương và được thay bằng xương ở phía thân xương. Sau tuổi dậy thì, sụn ngừng lớn, sụn tăng trưởng được thay bằng xương (đường cốt hóa) và xương không dài thêm nữa. Xương lớn lên theo chiều ngang nhờ các tạo cốt bào dưới màng xương.</p>
      <p>Xương cũng là kho dự trữ calcium của cơ thể, chứa khoảng ${M.CA_PC}% lượng calcium, và hai hormone lấy từ đó để giữ calcium máu ổn định bằng điều hòa ngược âm tính:</p>
      <ul>
        <li>Khi calcium máu giảm, các tuyến cận giáp tiết <b>hormone cận giáp (PTH)</b>: hủy cốt bào hoạt động mạnh hơn và calcium chuyển từ xương vào máu.</li>
        <li>Khi calcium máu tăng, tuyến giáp tiết <b>calcitonin</b>, làm hủy cốt bào chậm lại, nên calcium ở lại trong xương.</li>
      </ul>
`,
    cam: { target: [ST.remodel, 2.8, 0], az: -10, el: 14, dist: 36 }, lit: 'osteoclast', look: {}, scene: 'remodel',
    fig: "Xương bị tiêu và được xây lại",
  },
  {
    kicker: '2.3', title: "Bộ xương", sub: "xương trục và xương chi",
    body: `
      <p class="lede">Bộ xương người lớn có ${M.BONES.total} xương, chia làm hai phần.</p>
      <ul>
        <li><b>Bộ xương trục</b> (màu đỏ), ${M.BONES.axial} xương, là trục trung tâm của cơ thể: nó nâng đầu và thân, bảo vệ não, tủy sống và các cơ quan trong lồng ngực.</li>
        <li><b>Bộ xương chi</b> (màu xanh), ${M.BONES.appendicular} xương, gồm các chi và các <b>đai</b> nối chúng vào thân: đai vai (xương đòn và xương bả vai) cho tay, đai chậu (hai xương chậu) cho chân.</li>
      </ul>
      ${tbl(['axial', 'bones'], M.AXIAL)}
      ${tbl(['appendicular', 'bones'], M.APPEND)}
      <p>Xương cũng được xếp theo hình dạng: <b>xương dài</b> (xương đùi, xương đốt ngón), <b>xương ngắn</b> (các xương cổ tay), <b>xương dẹt</b> (xương ức, xương mái sọ, xương sườn), <b>xương không đều</b> (đốt sống) và <b>xương vừng</b>, xương hình thành trong gân (xương bánh chè).</p>
      <p>Trẻ sơ sinh có nhiều xương rời hơn người lớn; một số xương, như xương sọ và xương cùng, hợp lại với nhau trong quá trình lớn lên.</p>
`,
    cam: { target: [ST.skeleton, 5.2, 0], az: -18, el: 8, dist: 26 }, lit: 'axial', look: {}, scene: 'skeleton',
    fig: "Xương trục và xương chi",
  },
  {
    kicker: '2.4', title: "Các khớp", sub: "khớp sợi, khớp sụn và khớp hoạt dịch; các loại khớp hoạt dịch",
    body: `
      <p class="lede">Khớp là nơi hai xương gặp nhau. Khớp được phân loại theo thứ giữ các xương lại với nhau, điều quyết định phần lớn mức độ cử động của chúng.</p>
      ${tbl(["loại cấu trúc", "các xương được nối bằng", 'movement', 'example'], M.JOINTS.map(j => [j.name, j.bound, j.moves, j.ex]))}
      <p>Hầu hết các khớp của chi là <b>khớp hoạt dịch</b>, và hình cho một khớp gập lại, một khớp bản lề như đầu gối. Các đầu xương được phủ <b>sụn khớp</b> trơn nhẵn; một <b>bao khớp</b> bọc quanh chúng, được lót bởi màng hoạt dịch tiết ra <b>dịch khớp</b> (màu xanh), giúp bôi trơn khớp và nuôi sụn; các <b>dây chằng</b> nối xương với xương và giữ khớp vững.</p>
      ${tbl(["khớp hoạt dịch", "cử động quanh", 'example'], M.SYNOVIAL)}
      <p>Các cử động đi theo từng cặp ngược nhau: <b>gập</b> làm giảm góc ở khớp và <b>duỗi</b> làm tăng góc; <b>dang</b> đưa chi ra xa đường giữa và <b>khép</b> đưa chi về phía đường giữa; <b>xoay</b> làm xương quay quanh trục của chính nó.</p>
`,
    cam: { target: [ST.joints, 4.4, 0], az: -64, el: 10, dist: 26 }, lit: 'fluid', look: {}, scene: 'joints',
    fig: "Khớp bản lề đang gập",
  },
];

const bonePart = k => ({ text: `${M.BONE.find(b => b.key === k).name}: ${M.BONE.find(b => b.key === k).does}.`, facts: s => [["đang được tô sáng", part(s).name]] });
const lay = k => ({ text: `${M.LAYERS.find(l => l.key === k).name}: ${M.LAYERS.find(l => l.key === k).is}.`, facts: s => [["đang được tô sáng", layer(s).name]] });
const cell = k => ({ text: `${M.CELLS.find(c => c.key === k).name}: ${M.CELLS.find(c => c.key === k).does}.`, facts: s => [['now', M.remStep(M.U(s, 'remodel'))]] });
export const PLATES = {
  diaphysis: bonePart('diaphysis'), epiphysis: bonePart('epiphysis'), plate: bonePart('plate'), cavity: bonePart('cavity'), cartilage: bonePart('cartilage'), periosteum: bonePart('periosteum'),
  epidermis: lay('epidermis'), dermis: lay('dermis'), hypodermis: lay('hypodermis'),
  appendages: { text: "Bì chứa các nang lông, các cơ dựng lông làm lông dựng lên, mạch máu và thụ thể xúc giác.", facts: () => [["tuyến bã", "tuyến bã, đổ vào nang lông"]] },
  sweat: { text: "Một tuyến mồ hôi ngoại tiết: một cuộn trong bì và một ống dẫn ra bề mặt. Mồ hôi bay hơi làm mát da.", facts: () => [["được điều khiển bởi", "vùng dưới đồi, qua các dây thần kinh giao cảm"]] },
  body9: { text: "Một người lớn, chia theo quy tắc số chín.", facts: () => M.NINES.map(r => [r.name.toLowerCase(), `${r.pc}%`]) },
  burned: { text: "Các vùng bị bỏng của một bệnh nhân giả định, cộng lại.", facts: () => [...M.CASE.map(k => [nine(k).name.toLowerCase(), `${nine(k).pc}%`]), ['total', `${M.casePc(M.CASE.length)}%`]] },
  osteon: { text: "Một osteon: các lá xương đồng tâm quanh một ống trung tâm, được cắt mở để thấy các vòng.", facts: () => [["các lá xương được vẽ", M.LAMELLAE], ["gặp ở", "xương đặc"]] },
  canal: { text: "Ống trung tâm: mạch máu và dây thần kinh chạy dọc theo chiều dài osteon.", facts: () => [["được nối bằng", "các ống xuyên, nằm ngang"]] },
  osteocyte: cell('osteocyte'), osteoclast: cell('osteoclast'), osteoblast: cell('osteoblast'),
  flow: { text: "Máu chảy qua ống trung tâm.", facts: () => [["đến các tế bào xương", "qua các vi ống xương"]] },
  surface: { text: "Một bề mặt xương đang được tái tạo: xương cũ bị tan, xương mới (màu xanh) được tạo ra.", facts: s => [['now', M.remStep(M.U(s, 'remodel'))]] },
  calcium: { text: "Ion calcium được giải phóng do tiêu xương đi vào máu. PTH đẩy nhanh quá trình này khi calcium máu thấp.", facts: () => [["xương chứa", `khoảng ${M.CA_PC}% lượng calcium của cơ thể`]] },
  axial: { text: `Bộ xương trục: ${M.BONES.axial} xương.`, facts: () => M.AXIAL.map(([a, b]) => [a, b]) },
  appendicular: { text: `Bộ xương chi: ${M.BONES.appendicular} xương.`, facts: () => M.APPEND.map(([a, b]) => [a, b]) },
  femurJ: { text: "Xương trên của khớp.", facts: () => [["kết thúc bằng", "các lồi cầu được phủ sụn"]] },
  tibiaJ: { text: "Xương dưới, xoay trên bản lề.", facts: s => [['flexion', `${Math.round(M.flexAt(M.U(s, 'joints')))}°`]] },
  cartilageJ: { text: "Sụn khớp: sụn trong trơn nhẵn, không có mạch máu, được nuôi bởi dịch khớp.", facts: () => [["bị mòn trong", 'osteoarthritis']] },
  capsule: { text: "Bao khớp: một lớp ngoài bằng sợi và màng hoạt dịch ở bên trong.", facts: () => [['encloses', "khoang khớp"]] },
  fluid: { text: "Dịch khớp: một màng mỏng, trơn, giúp các bề mặt sụn trượt lên nhau.", facts: () => [["được tạo ra bởi", "màng hoạt dịch"]] },
  ligament: { text: "Dây chằng nối xương với xương và ngăn khớp cử động sai hướng.", facts: () => [["ngược lại, gân", "nối cơ với xương"]] },
};
