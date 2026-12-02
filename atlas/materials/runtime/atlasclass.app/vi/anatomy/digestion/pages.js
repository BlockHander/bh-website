// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const org = k => M.ORGANS.find(o => o.key === k);
const orgNow = s => M.ORGANS[M.cycle(s, 'tract', M.ORGANS.length).k];
const sp = k => M.SPLIT.find(p => p.key === k);
const dc = k => M.DUCTS.find(d => d.key === k);
const at = k => M.ATP.find(a => a.key === k);
const mk = M.MEAL, kc = M.KCAL;

export const PAGES = [
  {
    kicker: "Chương 8", title: "Tiêu hóa và chuyển hóa", sub: "ống tiêu hóa, tiêu hóa hóa học, hấp thụ, và cách tế bào lấy năng lượng từ thức ăn",
    body: `
      <p class="lede">Thức ăn gồm các phân tử lớn không đi qua được màng tế bào. Tiêu hóa phân cắt chúng thành các phân tử nhỏ có thể được hấp thụ vào máu; sau đó chuyển hóa biến chúng thành năng lượng và nguyên liệu xây dựng.</p>
      <p><b>Ống tiêu hóa</b> là một ống dài từ miệng đến hậu môn; các <b>cơ quan phụ</b> (răng, lưỡi, tuyến nước bọt, gan, túi mật, tụy) hỗ trợ nhưng thức ăn không đi qua chúng. Hình lần lượt tô sáng từng bộ phận:</p>
      ${tbl(['organ', 'does'], M.ORGANS.map(o => [o.name, o.does]))}
      <p>Dọc đường, hệ này thực hiện sáu quá trình: <b>ăn vào</b>, <b>đẩy thức ăn đi</b> (nuốt, nhu động), <b>tiêu hóa cơ học</b> (nhai, nhào trộn), <b>tiêu hóa hóa học</b> (enzyme), <b>hấp thụ</b>, và <b>đại tiện</b>. Ở ruột già, nước được hấp thụ, và hàng nghìn tỉ vi khuẩn lên men chất xơ còn lại và tạo ra một số vitamin (vitamin K và một số vitamin B).</p>`,
    cam: { target: [ST.tract, 6.2, 0], az: -10, el: 6, dist: 22 }, lit: 'stomach', look: {}, scene: 'tract',
    fig: "Hệ tiêu hóa",
  },
  {
    kicker: '8.1', title: "Miệng, thực quản và dạ dày", sub: "nhai, nuốt, nhu động, acid",
    body: `
      <p class="lede">Trong miệng, việc nhai xé nhỏ thức ăn, còn nước bọt làm ẩm nó và bắt đầu tiêu hóa tinh bột, tạo thành một cục mềm gọi là <b>viên thức ăn</b>.</p>
      <p>Nuốt đẩy viên thức ăn vào hầu; nắp thanh môn gập lên thanh quản để thức ăn đi xuống <b>thực quản</b>, không đi vào đường thở. Sau đó <b>nhu động</b> tiếp quản: một vòng cơ co lại phía sau viên thức ăn và giãn ra phía trước nó, và làn sóng này di chuyển xuống. Vì đó là sự bóp chứ không phải rơi, bạn có thể nuốt khi nằm, hoặc cả khi lộn ngược. Hình chạy một làn sóng.</p>
      <p><b>Dạ dày</b> chứa thức ăn và nhào trộn nó với dịch vị:</p>
      <ul>
        <li><b>Hydrochloric acid</b> làm chất bên trong rất acid, pH ${M.PH[0]}–${M.PH[1]}: nó giết phần lớn vi sinh vật và làm protein duỗi ra.</li>
        <li><b>Pepsin</b>, được tạo ra dưới dạng pepsinogen không hoạt động và được acid hoạt hóa, bắt đầu tiêu hóa protein.</li>
        <li>Một lớp <b>chất nhầy</b> dày bảo vệ thành dạ dày khỏi acid của chính nó; khi lớp này hỏng, vết loét hình thành (thường liên quan đến vi khuẩn <i>H. pylori</i>).</li>
      </ul>
      <p>Kết quả là một hỗn hợp sệt như súp gọi là <b>dưỡng trấp</b>, được cho vào ruột non từng ít một qua cơ thắt môn vị.</p>`,
    cam: { target: [ST.esoph, 5.0, 0], az: -10, el: 6, dist: 32 }, lit: 'squeeze', look: {}, scene: 'esoph',
    fig: "Nhu động",
  },
  {
    kicker: '8.2', title: "Tiêu hóa hóa học", sub: "enzyme cắt polymer thành monomer",
    body: `
      <p class="lede">Mỗi chất dinh dưỡng là một polymer, một chuỗi các đơn vị nhỏ hơn. Các enzyme tiêu hóa cắt các liên kết giữa các đơn vị, thêm vào một phân tử nước mỗi lần: đó là <b>thủy phân</b>.</p>
      ${tbl(['nutrient', "bị cắt thành", 'enzymes', 'where'], M.SPLIT.map(p => [p.name, p.into, p.enzyme, p.where]))}
      <p>Mỗi enzyme chỉ vừa với một loại liên kết, như một chiếc chìa chỉ vừa một ổ khóa, nên cần nhiều enzyme, ở nhiều nơi, để tiêu hóa một bữa ăn. Hình lần lượt cắt từng polymer.</p>
      <p>Chất béo thì đặc biệt: nó không hòa với nước nên vón lại thành cục. <b>Mật</b> từ gan chia nó thành những giọt rất nhỏ (<b>nhũ tương hóa</b>), cho lipase nhiều bề mặt hơn để tác dụng. Mật không có enzyme; nó hoạt động như nước rửa chén.</p>
      <p>Những bước cuối của quá trình tiêu hóa carbohydrate và protein diễn ra ngay ở bề mặt ruột non, nhờ các <b>enzyme viền bàn chải</b> trên tế bào của nó. Người bất dung nạp lactose tạo quá ít một trong số đó, là lactase.</p>`,
    cam: { target: [ST.enzymes, 5.4, 0], az: -6, el: 6, dist: 30 }, lit: 'carb', look: {}, scene: 'enzymes',
    fig: "Cắt các chuỗi",
  },
  {
    kicker: '8.3', title: "Hấp thụ ở ruột non", sub: "nếp gấp, lông ruột và vi lông ruột",
    body: `
      <p class="lede">Gần như toàn bộ việc hấp thụ diễn ra ở ruột non, dài khoảng ${M.SI.m} m (${M.SI.ft} ft) ở người sống. Điều quan trọng nhất là diện tích bề mặt của nó.</p>
      <p>Ba mức gấp nếp nhân diện tích đó lên:</p>
      <ul>
        <li><b>Các nếp vòng</b> của chính thành ruột.</li>
        <li><b>Lông ruột</b>, những phần nhô hình ngón tay cao khoảng một milimet, phủ lên các nếp.</li>
        <li><b>Vi lông ruột</b>, “viền bàn chải”, trên mỗi tế bào hấp thụ.</li>
      </ul>
      <p>Cùng nhau chúng tăng diện tích hấp thụ lên hơn ${M.SI.fold} lần, đến khoảng ${M.SI.area} m².</p>
      <p>Mỗi lông ruột có một mạng mao mạch và một mao mạch bạch huyết ở giữa, gọi là <b>mạch dưỡng trấp</b>. Đường, amino acid, nước và khoáng chất đi vào các mao mạch máu và đến gan trước tiên qua <b>tĩnh mạch cửa gan</b>, nơi xử lí và dự trữ chúng. Chất béo được đóng gói thành <b>chylomicron</b> và đi vào mạch dưỡng trấp, sau đó đến máu qua hệ bạch huyết. Hình cho thấy cả hai đường.</p>
      <p>Trong <b>bệnh celiac</b>, phản ứng miễn dịch với gluten làm dẹt các lông ruột, và sự hấp thụ giảm mạnh.</p>`,
    cam: { target: [ST.villi, 4.6, 0], az: -8, el: 10, dist: 38 }, lit: 'villus', look: {}, scene: 'villi',
    fig: "Một rừng lông ruột",
  },
  {
    kicker: '8.4', title: "Gan, túi mật và tụy", sub: "những gì đổ vào tá tràng",
    body: `
      <p class="lede">Phần đầu của ruột non, <b>tá tràng</b>, nhận cùng lúc ba thứ: dưỡng trấp có tính acid từ dạ dày, mật và dịch tụy.</p>
      ${tbl(['', 'from', 'does'], M.DUCTS.map(d => [d.name, d.from, d.does]))}
      <p>Bicarbonate từ tụy quan trọng không kém các enzyme của nó: các enzyme ruột hoạt động tốt nhất ở gần pH trung tính, và lớp lót của tá tràng không có sự bảo vệ chống acid như dạ dày.</p>
      <p><b>Gan</b> làm nhiều hơn là tạo mật. Nó là nhà máy hóa học của cơ thể: dự trữ glycogen, vitamin và sắt; tạo các protein huyết tương như albumin và fibrinogen; biến ammonia từ sự phân giải protein thành <b>urê</b>; và giải độc thuốc và rượu. Máu giàu chất dinh dưỡng từ ruột đến gan trước tiên, qua tĩnh mạch cửa gan.</p>
      <p>Hình lần lượt tô sáng từng nguồn khi mật (xanh), dịch tụy (đỏ) và dưỡng trấp (sẫm) chảy vào tá tràng.</p>`,
    cam: { target: [ST.ducts - 0.4, 5.2, 0], az: -8, el: 6, dist: 42 }, lit: 'bile', look: {}, scene: 'ducts',
    fig: "Vào tá tràng",
  },
  {
    kicker: '8.5', title: "Hô hấp tế bào", sub: "biến glucose thành ATP",
    body: `
      <p class="lede">Glucose được hấp thụ là nhiên liệu chính của tế bào. Hô hấp tế bào giải phóng năng lượng của nó từng bước và tích trữ trong <b>ATP</b>, đồng tiền năng lượng của tế bào.</p>
      <p class="eq">glucose + 6 O₂ → 6 CO₂ + 6 H₂O + ATP (và nhiệt)</p>
      ${tbl(['stage', 'where', "ATP trên mỗi glucose", "cần O₂"], M.ATP.map(a => [a.name, a.where, a.n, a.o2]))}
      <p>Tổng cộng, hô hấp hiếu khí thu được khoảng ${at('glyc').n} + ${at('krebs').n} + ${at('etc').n} = ${M.ATP_TOTAL} ATP trên mỗi glucose, gần như toàn bộ từ chuỗi truyền electron, cần O₂. Không có O₂, tế bào quay về chỉ dùng đường phân, ${at('glyc').n} ATP trên mỗi glucose, biến pyruvate thành acid lactic; đó là cách cơ tạo một lượng ATP nhanh khi chạy nước rút.</p>
      <p>Chất béo và protein cũng đi vào cùng con đường này: acid béo được cắt thành các mảnh hai carbon đi vào chu trình Krebs, còn amino acid, sau khi nhóm nitơ được loại bỏ (và biến thành urê), đi vào ở nhiều điểm. Hình điền dần ATP theo từng giai đoạn.</p>`,
    cam: { target: [ST.atp - 1, 3.6, 0], az: -6, el: 6, dist: 36 }, lit: 'etc', look: {}, scene: 'atp',
    fig: "ATP từ một glucose",
  },
  {
    kicker: '8.6', title: "Năng lượng và dinh dưỡng", sub: "calo, tốc độ chuyển hóa và cân bằng",
    body: `
      <p class="lede">Năng lượng của thức ăn được đo bằng kilocalo (kcal), tức “Calo” trên nhãn thực phẩm. Carbohydrate và protein cho khoảng ${kc.carb} kcal mỗi gam; chất béo cho khoảng ${kc.fat}, gấp hơn hai lần.</p>
      <p>Với một bữa ăn ví dụ gồm ${mk.carb} g carbohydrate, ${mk.prot} g protein và ${mk.fat} g chất béo (giả định):</p>
      <p class="eq">${mk.carb} × ${kc.carb} + ${mk.prot} × ${kc.prot} + ${mk.fat} × ${kc.fat} = ${mk.carb * kc.carb} + ${mk.prot * kc.prot} + ${mk.fat * kc.fat} = ${M.mealKcal(mk)} kcal</p>
      <p>Hình dựng nên tổng đó. Cơ thể tiêu thụ năng lượng theo ba cách: <b>tốc độ chuyển hóa cơ bản</b> (giữ cho tế bào sống lúc nghỉ: phần lớn nhất với đa số mọi người), hoạt động thể chất, và tiêu hóa thức ăn. Khi lượng nạp vào bằng lượng tiêu thụ, cân nặng giữ ổn định; phần dư được dự trữ, chủ yếu dưới dạng chất béo, chất chứa nhiều năng lượng nhất trên mỗi gam.</p>
      <p>Ngoài năng lượng, thức ăn cung cấp những gì cơ thể không tự tạo được: các amino acid và acid béo thiết yếu, <b>vitamin</b> (tan trong chất béo A, D, E, K, được dự trữ trong cơ thể; tan trong nước B và C, không được dự trữ) và <b>khoáng chất</b> như calcium, sắt và iodine.</p>`,
    cam: { target: [ST.kcal, 3.6, 0], az: -6, el: 6, dist: 38 }, lit: 'meal', look: {}, scene: 'kcal',
    fig: "Đếm năng lượng",
  },
];

const organ = k => ({ text: `${org(k).name}: ${org(k).does}.`, facts: s => [["một phần của", org(k).tract ? "ống tiêu hóa" : "các cơ quan phụ"], ["đang được tô sáng", orgNow(s).name]] });
const split = k => ({ text: `${sp(k).name} → ${sp(k).into}.`, facts: () => [['enzymes', sp(k).enzyme], ['where', sp(k).where]] });
const duct = k => ({ text: `${dc(k).name}, từ ${dc(k).from}.`, facts: () => [['does', dc(k).does]] });
const stage = k => ({ text: `${at(k).name}, ở ${at(k).where}.`, facts: () => [['ATP', `${at(k).n} trên mỗi glucose`], ['O₂', at(k).o2]] });
export const PLATES = {
  bodyD: { text: "Cơ thể, vẽ trong suốt.", facts: () => [["ruột non", `dài khoảng ${M.SI.m} m`]] },
  mouth: organ('mouth'), esophagus: organ('esophagus'), stomach: organ('stomach'), liver: organ('liver'), pancreas: organ('pancreas'), small: organ('small'), large: organ('large'), rectum: organ('rectum'),
  esoTube: { text: "Thực quản, với các vòng cơ vòng.", facts: () => [["đẩy thức ăn bằng", 'peristalsis']] },
  stomachE: { text: "Dạ dày.", facts: () => [["pH của chất bên trong", `${M.PH[0]}–${M.PH[1]}`], ['enzyme', 'pepsin']] },
  squeeze: { text: "Vòng cơ đang co phía sau viên thức ăn.", facts: () => [['wave', 'peristalsis']] },
  bolus: { text: "Viên thức ăn: thức ăn đã nhai trộn với nước bọt.", facts: s => [['position', `đã xuống ${Math.round(100 * M.U(s, 'esoph'))}% quãng đường`]] },
  carb: split('carb'), prot: split('prot'), fat: split('fat'),
  enzymeD: { text: "Một enzyme tiêu hóa, cắt các liên kết bằng thủy phân.", facts: () => [['adds', "một phân tử nước cho mỗi liên kết"]] },
  wall: { text: "Thành ruột non.", facts: () => [["diện tích hấp thụ", `khoảng ${M.SI.area} m²`]] },
  villus: { text: "Các lông ruột, mỗi lông có một mạng mao mạch và một mạch dưỡng trấp.", facts: () => [["làm tăng diện tích", `nhờ các nếp gấp và vi lông ruột, hơn ${M.SI.fold} lần`]] },
  capV: { text: "Các mao mạch máu trong lông ruột.", facts: () => [["hấp thụ", "đường, amino acid, nước, khoáng chất"], ["đến trước tiên", "gan"]] },
  lacteal: { text: "Mạch dưỡng trấp: các mao mạch bạch huyết.", facts: () => [["hấp thụ", "chất béo, dưới dạng chylomicron"]] },
  nutrients: { text: "Các chất dinh dưỡng đã hấp thụ.", facts: () => [['dark', "vào máu"], ['blue', "vào bạch huyết"]] },
  bile: duct('bile'), juice: duct('juice'), cck: duct('cck'),
  flowsD: { text: "Mật, dịch tụy và dưỡng trấp gặp nhau ở tá tràng.", facts: () => [['bicarbonate', "trung hòa acid"]] },
  glucoseA: { text: "Glucose, được tách thành hai pyruvate.", facts: () => [['glycolysis', `${at('glyc').n} ATP, không cần O₂`]] },
  mito: { text: "Một ti thể.", facts: () => [['makes', `khoảng ${at('krebs').n + at('etc').n} trong ${M.ATP_TOTAL} ATP`]] },
  glyc: stage('glyc'), krebs: stage('krebs'), etc: stage('etc'),
  perGram: { text: "Năng lượng trên mỗi gam của từng chất dinh dưỡng.", facts: () => [['carbohydrate', `${kc.carb} kcal`], ['protein', `${kc.prot} kcal`], ['fat', `${kc.fat} kcal`]] },
  meal: { text: "Năng lượng của một bữa ăn ví dụ, từng chất dinh dưỡng một (giả định).", facts: () => [['total', `${M.mealKcal(mk)} kcal`]] },
};
