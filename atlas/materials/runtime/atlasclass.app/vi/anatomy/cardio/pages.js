// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const pathNow = s => M.PATH[M.cycle(s, 'flow', M.PATH.length).k];
const aboNow = s => M.ABO[M.cycle(s, 'abo', M.ABO.length).k];
const condNow = s => { const k = M.condAt(M.clk(s, 'ecg') % (2 * M.BEAT)); return k < 0 ? "không có: giữa các nhịp tim" : M.COND[k].name; };
const receives = r => M.ABO.filter(d => M.canGive(d, r)).map(d => d.type).join(', ');

export const PAGES = [
  {
    kicker: "Chương 6", title: "Máu, tim và mạch máu", sub: "máu, tim như một chiếc bơm, mạch máu và huyết áp, bạch huyết và miễn dịch",
    body: `
      <p class="lede">Máu là một mô liên kết có chất nền lỏng. Nó mang oxygen, chất dinh dưỡng, hormone, chất thải và nhiệt, bảo vệ cơ thể, và tự bịt các chỗ rò của mình bằng cách đông lại.</p>
      <p>Quay li tâm một ống máu thì nó tách thành các lớp. Hình cho thấy kết quả:</p>
      <ul>
        <li><b>Huyết tương</b> ở trên cùng, chiếm khoảng ${M.SPUN.plasma}% thể tích.</li>
        <li>Một <b>lớp bạch cầu–tiểu cầu</b> mỏng gồm bạch cầu và tiểu cầu, dưới ${M.SPUN.buffy}%.</li>
        <li><b>Hồng cầu</b> ở đáy, khoảng ${M.SPUN.rbc}%. Tỉ lệ đó là <b>hematocrit</b>.</li>
      </ul>
      ${tbl(["phần huyết tương", 'what', 'role'], M.PLASMA)}
      ${tbl(["thành phần hữu hình", "bao nhiêu", 'role'], M.CELLS)}
      <p>Tất cả các thành phần hữu hình đều xuất phát từ tế bào gốc trong tủy xương đỏ (<b>sự tạo máu</b>). Chương này đi theo dòng máu: các tế bào của nó, các nhóm máu, quả tim bơm nó, các mạch dẫn nó, và hệ bạch huyết đưa trở về những gì rò ra ngoài.</p>`,
    cam: { target: [ST.blood, 4.6, 0], az: -10, el: 6, dist: 34 }, lit: 'rbcLayer', look: {}, scene: 'blood',
    fig: "Máu sau khi quay li tâm",
  },
  {
    kicker: '6.1', title: "Hồng cầu và hemoglobin", sub: "máu mang oxygen như thế nào",
    body: `
      <p class="lede">Một hồng cầu (erythrocyte) là một túi chứa đầy hemoglobin. Hồng cầu trưởng thành không có nhân và không có ti thể, nhờ vậy có thêm chỗ cho hemoglobin và không dùng chút O₂ nào mà chúng mang.</p>
      <p>Mỗi phân tử <b>hemoglobin</b> có ${M.RBC.hemes} chuỗi protein, mỗi chuỗi giữ một nhóm <b>heme</b> chứa một nguyên tử sắt gắn được một O₂, nên một hemoglobin mang tối đa ${M.RBC.hemes} O₂. Ở phổi, nơi O₂ nhiều, hemoglobin gắn O₂; ở các mô, nơi O₂ ít, nó nhả ra. Hình cho một tế bào đi tới đi lui.</p>
      <p>Hình dạng <b>đĩa lõm hai mặt</b> của tế bào tạo bề mặt lớn để trao đổi khí và giúp nó gập lại để đi qua các mao mạch hẹp hơn chính nó. Hồng cầu sống tối đa ${M.RBC.life} ngày; sau đó các đại thực bào ở lách và gan phân hủy chúng, tái chế sắt và biến heme thành <b>bilirubin</b>, chất mà gan thải qua mật.</p>
      <p>Việc sản xuất hồng cầu được điều khiển bởi <b>erythropoietin (EPO)</b>, một hormone từ thận được tiết ra khi O₂ trong máu thấp, như ở vùng núi cao. Quá ít hồng cầu hoặc quá ít hemoglobin gọi là <b>thiếu máu</b>.</p>`,
    cam: { target: [ST.rbc, 4.8, 0], az: -6, el: 8, dist: 36 }, lit: 'rbcCell', look: {}, scene: 'rbc',
    fig: "Gắn và nhả",
  },
  {
    kicker: '6.2', title: "Các nhóm máu", sub: "nhóm ABO và Rh",
    body: `
      <p class="lede">Hồng cầu mang các phân tử trên bề mặt, gọi là <b>kháng nguyên</b>, khác nhau giữa người này và người khác. Nếu truyền máu đưa vào các tế bào có một kháng nguyên mà người nhận không có, kháng thể của người nhận sẽ bám vào chúng, làm chúng kết dính lại (ngưng kết) và vỡ ra.</p>
      ${tbl(['type', "kháng nguyên trên hồng cầu", "kháng thể trong huyết tương", "có thể nhận hồng cầu từ"], M.ABO.map(t => [t.type, t.antigens.join(' and ') || 'none', t.antibodies, receives(t)]))}
      <p>Quy tắc: hồng cầu của người cho không được mang kháng nguyên nào mà người nhận không có. Vì vậy nhóm O (không có kháng nguyên A hay B) có thể cho hồng cầu cho mọi người, là <b>người cho phổ cập</b>, và nhóm AB (không có kháng A hay kháng B) có thể nhận từ mọi người, là <b>người nhận phổ cập</b>. Hình lần lượt tô sáng từng nhóm.</p>
      <p>Nhóm <b>Rh</b> thêm một kháng nguyên nữa (D): người Rh dương tính có nó, người Rh âm tính thì không. Khác với kháng A và kháng B, kháng thể kháng Rh chỉ hình thành sau khi tiếp xúc, như khi một người mẹ Rh âm tính mang thai một em bé Rh dương tính; lần mang thai Rh dương tính sau đó có thể bị tấn công (bệnh tan máu ở trẻ sơ sinh), điều mà một mũi tiêm cho người mẹ có thể ngăn ngừa.</p>`,
    cam: { target: [ST.abo, 4.6, 0], az: -6, el: 6, dist: 40 }, lit: 'typeA', look: {}, scene: 'abo',
    fig: "A, B, AB và O",
  },
  {
    kicker: '6.3', title: "Tim và đường đi của máu", sub: "bốn buồng, bốn van, hai vòng tuần hoàn",
    body: `
      <p class="lede">Tim là hai chiếc bơm đặt cạnh nhau. Bên phải bơm máu đến phổi; bên trái bơm máu đến phần còn lại của cơ thể.</p>
      <ol>${M.PATH.map(p => `<li><b>${p.name}:</b> ${p.say}.</li>`).join('')}</ol>
      <p>Các van giữ cho dòng máu chỉ đi một chiều: van <b>ba lá</b> và van <b>hai lá</b> giữa tâm nhĩ và tâm thất, các van bán nguyệt <b>động mạch phổi</b> và <b>động mạch chủ</b> ở nơi máu rời tâm thất. Việc chúng đóng lại tạo ra tiếng tim, “lub” (van nhĩ thất) và “dub” (van bán nguyệt).</p>
      <p><b>Vòng tuần hoàn phổi</b> ngắn và áp suất thấp; <b>vòng tuần hoàn hệ thống</b> đến mọi cơ quan, nên thành tâm thất trái dày hơn nhiều. Mỗi nhịp, hai bên bơm cùng một thể tích. Chính cơ tim được nuôi bởi các <b>động mạch vành</b>; một nhánh bị tắc làm một phần thành tim thiếu máu nuôi: nhồi máu cơ tim.</p>
      <p>Hình theo dõi máu đi quanh cả hai vòng tuần hoàn, màu xanh nơi ít O₂ và màu đỏ nơi giàu O₂, lần lượt tô sáng từng chặng. Hình vẽ nhìn từ phía trước, nên bên phải của tim nằm ở bên trái của bạn.</p>`,
    cam: { target: [ST.flow, 4.6, 0], az: -8, el: 6, dist: 46 }, lit: 'lv', look: {}, scene: 'flow',
    fig: "Hai vòng tuần hoàn",
  },
  {
    kicker: '6.4', title: "Nhịp tim và điện tâm đồ", sub: "hệ dẫn truyền",
    body: `
      <p class="lede">Cơ tim tự co bóp. Các tế bào đặc biệt đặt nhịp và lan từng tín hiệu theo thứ tự, nên tâm nhĩ co trước tâm thất.</p>
      ${tbl(['part', 'does'], M.COND.map(c => [c.name, c.say]))}
      <p>Nếu để yên, nút xoang nhĩ sẽ phát xung ${M.SA[0]}–${M.SA[1]} lần mỗi phút; lúc nghỉ, dây thần kinh phế vị thuộc hệ đối giao cảm làm nó chậm lại còn khoảng ${M.HR}. Độ trễ khoảng ${M.AV_MS} ms ở nút nhĩ thất cho tâm nhĩ thời gian tống hết máu.</p>
      <p><b>Điện tâm đồ (ECG)</b> ghi các tín hiệu này từ da:</p>
      <ul>
        <li><b>Sóng P:</b> tâm nhĩ khử cực (rồi co).</li>
        <li><b>Phức bộ QRS:</b> tâm thất khử cực (rồi co). Tâm nhĩ tái cực cùng lúc, bị che khuất trong đó.</li>
        <li><b>Sóng T:</b> tâm thất tái cực.</li>
      </ul>
      <p>Hình tô sáng từng phần của hệ dẫn truyền khi đường ghi (hình dạng minh họa, ${M.HR} nhịp mỗi phút) vẽ ra sóng tương ứng.</p>`,
    cam: { target: [ST.ecg, 6.2, 0], az: -6, el: 4, dist: 38 }, lit: 'sa', look: {}, scene: 'ecg',
    fig: "Tín hiệu và đường ghi",
  },
  {
    kicker: '6.5', title: "Chu kì tim và cung lượng tim", sub: "tâm thu, tâm trương, và tim bơm được bao nhiêu",
    body: `
      <p class="lede">Một nhịp tim, gồm co bóp (<b>tâm thu</b>) và giãn ra (<b>tâm trương</b>), là một chu kì tim. Ở ${M.HR} nhịp mỗi phút, nó kéo dài 60/${M.HR} s = ${M.CC_MS} ms.</p>
      <ul>
        <li><b>Tâm nhĩ thu,</b> khoảng ${M.CC.atrial} ms: tâm nhĩ bơm thêm máu vào tâm thất.</li>
        <li><b>Tâm thất thu,</b> khoảng ${M.CC.vsys} ms: tâm thất co, các van nhĩ thất đóng, các van bán nguyệt mở và máu được tống ra.</li>
        <li><b>Tâm trương,</b> khoảng ${M.CC.diast} ms: các buồng tim giãn ra và đầy máu. Phần lớn việc đổ đầy diễn ra ở đây, một cách thụ động.</li>
      </ul>
      <p>Tâm thất trái đầy đến khoảng ${M.EDV} mL (<b>thể tích cuối tâm trương</b>) và bơm ra khoảng ${M.SV} mL, là <b>thể tích nhát bóp</b>, còn lại khoảng ${M.ESV} mL. Hình vẽ thể tích qua một chu kì (thời gian mang tính minh họa).</p>
      <p><b>Cung lượng tim</b> là thể tích bơm ra mỗi phút:</p>
      <p class="eq">CO = HR × SV = ${M.HR} nhịp/phút × ${M.SV} mL = ${M.HR * M.SV} mL/phút ≈ ${M.CO} L/phút</p>
      <p>xấp xỉ toàn bộ thể tích máu mỗi phút. Tập luyện có thể tăng nó lên nhiều lần, bằng cách tăng cả nhịp tim (thần kinh giao cảm, epinephrine) lẫn thể tích nhát bóp (co mạnh hơn; đổ đầy nhiều hơn, cơ chế <b>Frank–Starling</b>).</p>`,
    cam: { target: [ST.cycle, 5.8, 0], az: -6, el: 4, dist: 38 }, lit: 'lvVol', look: {}, scene: 'cycle',
    fig: "Đổ đầy và tống ra",
  },
  {
    kicker: '6.6', title: "Mạch máu và huyết áp", sub: "động mạch, mao mạch, tĩnh mạch; áp suất tâm thu, tâm trương và trung bình",
    body: `
      <p class="lede">Động mạch đưa máu đi xa khỏi tim, tĩnh mạch đưa máu trở về, và mao mạch, nằm giữa hai loại đó, là nơi diễn ra trao đổi với các mô.</p>
      ${tbl(['vessel', 'wall', 'job'], M.VESSELS)}
      <p><b>Huyết áp</b> là lực của máu tác dụng lên thành mạch. Ở các động mạch lớn, nó dao động theo từng nhịp: giá trị bình thường của người trưởng thành là <b>${M.BP.sys}/${M.BP.dia} mm Hg</b>, tâm thu trên tâm trương. Giá trị trung bình thúc đẩy dòng máu là <b>huyết áp động mạch trung bình</b>:</p>
      <p class="eq">MAP = tâm trương + (tâm thu − tâm trương)/3 = ${M.BP.dia} + (${M.BP.sys} − ${M.BP.dia})/3 ≈ ${Math.round(M.MAP)} mm Hg</p>
      <p>(Giá trị tâm trương có trọng số lớn hơn vì tim ở trong tâm trương lâu hơn.) Áp suất giảm đều dọc theo vòng tuần hoàn, dốc nhất khi qua các <b>tiểu động mạch</b>, có thành cơ quyết định mỗi cơ quan nhận được bao nhiêu máu. Đến các tĩnh mạch thì áp suất thấp, nên tĩnh mạch dựa vào các van và sự ép của các cơ vân xung quanh để đưa máu trở về. Hình vẽ áp suất dọc theo vòng tuần hoàn hệ thống (hình dạng minh họa), đập theo từng nhịp.</p>
      <p>Huyết áp cao kéo dài (<b>tăng huyết áp</b>) làm tim gắng sức và làm hỏng mạch máu; nó thường không có triệu chứng.</p>`,
    cam: { target: [ST.bp, 5.6, 0], az: -6, el: 4, dist: 40 }, lit: 'pressure', look: {}, scene: 'bp',
    fig: "Áp suất dọc đường đi",
  },
  {
    kicker: '6.7', title: "Bạch huyết và miễn dịch", sub: "hệ bạch huyết; phòng vệ bẩm sinh và thích nghi",
    body: `
      <p class="lede">Ở các mao mạch, lượng dịch rò ra nhiều hơn lượng được hút trở lại một chút. <b>Hệ bạch huyết</b> thu dịch đó, lúc này gọi là <b>bạch huyết</b>, và đưa nó trở về máu ở các tĩnh mạch gần tim.</p>
      <p>Trên đường đi, bạch huyết qua các <b>hạch bạch huyết</b>, nơi lọc nó. Các tế bào lympho ở đó gặp mọi mầm bệnh mà nó mang theo, nên hạch sưng lên khi bị nhiễm trùng. Các cơ quan bạch huyết khác là <b>lách</b> (lọc máu, loại bỏ hồng cầu già), <b>tuyến ức</b> (tế bào T trưởng thành) và tủy xương đỏ (tạo ra mọi tế bào máu).</p>
      ${tbl(['defense', 'what', 'how'], M.DEFENSE)}
      <p>Các cơ chế phòng vệ bẩm sinh đáp ứng trong vài phút đến vài giờ, lần nào cũng như nhau. Đáp ứng thích nghi mất vài ngày ở lần đầu, nhưng nó đặc hiệu, và để lại <b>tế bào nhớ</b>, nên lần tiếp xúc thứ hai được đối phó nhanh và mạnh. <b>Vaccine</b> dùng điều này: một dạng vô hại của kháng nguyên huấn luyện hệ thích nghi từ trước.</p>`,
    cam: { target: [ST.lymph - 0.6, 4.6, 0], az: -6, el: 8, dist: 46 }, lit: 'node', look: {}, scene: 'lymph',
    fig: "Dịch trở về máu",
  },
];

const step = k => ({ text: `${M.PATH.find(p => p.key === k).name}: ${M.PATH.find(p => p.key === k).say}.`, facts: s => [["đang được tô sáng", pathNow(s).name]] });
const cond = k => ({ text: `${M.COND.find(c => c.key === k).name}: ${M.COND.find(c => c.key === k).say}.`, facts: s => [["đang phát xung", condNow(s)]] });
const typ = t => ({ text: `Nhóm ${t.type}: kháng nguyên ${t.antigens.join(' and ') || 'none'}; kháng thể trong huyết tương ${t.antibodies}.`, facts: () => [["có thể nhận từ", receives(t)]] });
export const PLATES = {
  tube: { text: "Một ống máu sau khi quay li tâm.", facts: () => [['plasma', `${M.SPUN.plasma}%`], ["lớp bạch cầu–tiểu cầu", `dưới ${M.SPUN.buffy}%`], ["hồng cầu", `${M.SPUN.rbc}%`]] },
  rbcLayer: { text: "Hồng cầu lắng xuống: hematocrit.", facts: () => [['hematocrit', `khoảng ${M.SPUN.rbc}%`]] },
  buffy: { text: "Lớp bạch cầu–tiểu cầu: bạch cầu và tiểu cầu.", facts: () => [["bạch cầu", "5000–10,000 trên µL"]] },
  plasma: { text: "Huyết tương: chủ yếu là nước, cùng protein và các chất tan.", facts: () => M.PLASMA.map(p => [p[0], p[1]]) },
  lungSide: { text: "Một phế nang trong phổi, nơi O₂ nhiều.", facts: () => [['hemoglobin', "gắn O₂"]] },
  tissueSide: { text: "Mô cơ thể, nơi O₂ ít.", facts: () => [['hemoglobin', "nhả O₂"]] },
  rbcCell: { text: "Một hồng cầu: đĩa lõm hai mặt không có nhân.", facts: () => [['lives', `đến ${M.RBC.life} ngày`], ["được tạo ra dưới tác dụng của", "erythropoietin (EPO)"]] },
  hb: { text: "Các nhóm heme của hemoglobin, mỗi nhóm có một nguyên tử sắt.", facts: () => [["O₂ trên mỗi hemoglobin", `tới ${M.RBC.hemes}`]] },
  o2: { text: "Oxygen gắn với hemoglobin.", facts: s => [["vị trí đã gắn hiện tại", `${Math.round(M.loadAt(M.U(s, 'rbc')) * M.RBC.hemes)} of ${M.RBC.hemes}`]] },
  typeA: typ(M.ABO[0]), typeB: typ(M.ABO[1]), typeAB: typ(M.ABO[2]), typeO: typ(M.ABO[3]),
  antibodies: { text: "Các kháng thể mà mỗi nhóm mang trong huyết tương: chống lại các kháng nguyên mà nó không có.", facts: s => [["nhóm đang tô sáng", aboNow(s).type]] },
  ra: step('ra'), rv: step('rv'), lungs: step('lungs'), la: step('la'), lv: step('lv'), bodyH: step('bodyH'),
  bloodFlow: { text: "Máu quanh cả hai vòng tuần hoàn: xanh nơi ít O₂, đỏ nơi giàu O₂.", facts: s => [["đang được tô sáng", pathNow(s).name]] },
  heartC: { text: "Quả tim, vẽ trong suốt.", facts: () => [["nhịp thở lúc nghỉ", `khoảng ${M.HR} nhịp mỗi phút`]] },
  sa: cond('sa'), av: cond('av'), his: cond('his'), purk: cond('purk'),
  ecgTrace: { text: "Điện tâm đồ: sóng P, phức bộ QRS, sóng T (hình dạng minh họa).", facts: s => [['now', M.ecgSay(M.clk(s, 'ecg') % (2 * M.BEAT))]] },
  lvVol: { text: "Thể tích tâm thất trái qua một chu kì (thời gian mang tính minh họa).", facts: () => [['end-diastolic', `khoảng ${M.EDV} mL`], ["thể tích nhát bóp", `khoảng ${M.SV} mL`], ['end-systolic', `khoảng ${M.ESV} mL`]] },
  phases: { text: "Ba pha của một chu kì 800 ms.", facts: () => [["tâm nhĩ thu", `${M.CC.atrial} ms`], ["tâm thất thu", `${M.CC.vsys} ms`], ['diastole', `${M.CC.diast} ms`]] },
  heartV: { text: "Các tâm thất, phình ra và co lại theo thể tích của chúng.", facts: () => [["cung lượng tim", `${M.HR} × ${M.SV} mL ≈ ${M.CO} L/phút`]] },
  artery: { text: `Động mạch: ${M.VESSELS[0][1]}.`, facts: () => [['job', M.VESSELS[0][2]]] },
  capillary: { text: `Mao mạch: ${M.VESSELS[1][1]}.`, facts: () => [['job', M.VESSELS[1][2]]] },
  vein: { text: `Tĩnh mạch: ${M.VESSELS[2][1]}.`, facts: () => [['job', M.VESSELS[2][2]]] },
  pressure: { text: "Áp suất dọc theo vòng tuần hoàn hệ thống (hình dạng minh họa): nó đập trong động mạch và giảm nhiều nhất khi qua các tiểu động mạch.", facts: () => [['normal', `${M.BP.sys}/${M.BP.dia} mm Hg`]] },
  mapLine: { text: "Huyết áp động mạch trung bình.", facts: () => [['MAP', `${Math.round(M.MAP)} mm Hg`]] },
  capBed: { text: "Một mao mạch máu: dịch rò ra nhiều hơn dịch trở về.", facts: () => [["dịch rò ra", "được thu lại thành bạch huyết"]] },
  lymphVessel: { text: "Các mạch bạch huyết, có van, đưa bạch huyết về phía tim.", facts: () => [["đổ vào", "các tĩnh mạch gần tim"]] },
  node: { text: "Một hạch bạch huyết, đang lọc bạch huyết.", facts: () => [['swells', "khi nhiễm trùng"]] },
  lymphocytes: { text: "Các tế bào lympho trong hạch: tế bào B và tế bào T.", facts: () => [["tế bào B", 'antibodies'], ["tế bào T", "phối hợp; tiêu diệt tế bào bị nhiễm"]] },
  veinL: { text: "Một tĩnh mạch gần tim, nơi bạch huyết trở về máu.", facts: () => [['vein', 'subclavian']] },
};
