// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const mac = k => M.MACROS.find(m => m.key === k);
const share = k => Math.round(100 * M.mealKcal(k) / M.MEAL_KCAL);
const sys = k => M.SYSTEMS.find(x => x.key === k);
const range = a => `${a[0]}–${a[1]}`;

export const PAGES = [
  {
    kicker: "Chương 5", title: "Dinh dưỡng và các hệ thống năng lượng", sub: "nước, nhiên liệu, và cách cơ tạo ra ATP",
    body: `
      <p class="lede">Một vận động viên hoạt động nhờ nước và thức ăn. Nước vận chuyển, làm mát và đệm; thức ăn cung cấp nhiên liệu mà ba hệ năng lượng biến thành ATP, nguồn năng lượng duy nhất mà cơ dùng được.</p>
      <p>Nước chiếm khoảng ${100 * M.TBW_FRAC}% khối lượng cơ thể người trưởng thành: ${f(M.TBW)} L ở người trưởng thành nặng ${M.BM} kg. Tỉ lệ này thấp hơn ở người có nhiều mỡ cơ thể (mô mỡ chứa ít nước) và cao hơn ở trẻ sơ sinh. Nước nằm trong hai ngăn chính, ngăn cách bởi màng tế bào:</p>
      ${tbl(['compartment', 'volume', 'where'], M.COMPART.slice(0, 3).map(c => [c.name, `${f(c.L, 1)} L`, c.is]))}
      <p><b>Dịch nội bào</b> giàu potassium; <b>dịch ngoại bào</b> (dịch kẽ và huyết tương) giàu sodium và chloride. Nước di chuyển tự do giữa hai ngăn bằng thẩm thấu, về phía bên có nhiều hạt hòa tan hơn, nên cơ thể điều khiển nơi nước đi bằng cách điều khiển các <b>chất điện giải</b> của nó.</p>
      <p>Nước trong cơ thể là một <b>môi trường vận chuyển</b> (huyết tương mang glucose, oxygen, hormone và nhiệt), một <b>chất làm mát</b> (mồ hôi bay hơi từ da mang nhiệt đi), một <b>chất bôi trơn</b> (dịch khớp trong các khớp), một <b>chất phản ứng</b> (các phản ứng thủy phân) và một <b>lớp đệm</b> (quanh não và tủy sống).</p>
      <p>Chương này lần lượt theo dõi nước (cân bằng, mồ hôi, mất nước), rồi thức ăn (chất dinh dưỡng đa lượng, vi chất dinh dưỡng, cung cấp năng lượng), rồi các hệ năng lượng biến nhiên liệu thành ATP.</p>`,
    cam: { target: [ST.body, 4.6, 0], az: -8, el: 10, dist: 50 }, lit: 'icf', look: {}, scene: 'body',
    fig: "Nước trong cơ thể nằm ở đâu",
  },
  {
    kicker: "A.2.1 · IB SEHS", title: "Cân bằng nước", sub: "nước vào bằng nước ra, được giữ ở đó nhờ cảm giác khát và thận",
    body: `
      <p class="lede">Trong một ngày, cơ thể nhận vào lượng nước gần bằng lượng nước mất đi. Khi nghỉ, ở một người trưởng thành điển hình, cả hai vế đều khoảng ${M.IN_TOT} mL.</p>
      ${tbl(["nước vào", 'mL', '%', "nước ra", 'mL', '%'], M.OUT.map((o, i) => { const x = M.IN[i]; return [x ? x.name : '', x ? x.mL : '', x ? M.pct(x.mL, M.IN_TOT) : '', o.name, o.mL, M.pct(o.mL, M.OUT_TOT)]; }))}
      <p><b>Nước chuyển hóa</b> được tạo ra bởi hô hấp hiếu khí, khi oxygen nhận hydrogen ở cuối chuỗi truyền electron. <b>Mất nước không nhận thấy</b> là nước bay hơi qua da và thoát ra theo hơi thở mà ta không nhận ra.</p>
      <p><b>Thận</b> là cơ quan điều hòa chính. Khi huyết tương trở nên đậm đặc hơn (sau khi đổ mồ hôi, hoặc khi không uống nước), các thụ thể thẩm thấu ở <b>vùng dưới đồi</b> phát hiện điều đó. Chúng kích hoạt <b>cảm giác khát</b>, và tuyến yên sau tiết <b>hormone chống bài niệu (ADH)</b>, làm các ống góp của thận tái hấp thu nhiều nước hơn: nước tiểu ít hơn và đậm đặc hơn. Khi thể tích máu giảm, <b>aldosterone</b> từ vỏ thượng thận làm thận giữ lại nhiều natri hơn, và nước theo sau.</p>
      <p><b>Chất điện giải</b> (natri, kali, chloride, calcium, magnesium) là các ion hòa tan trong dịch cơ thể. Chúng mang điện tích cho xung thần kinh và co cơ, và quyết định nơi nước đi. Mồ hôi mang theo natri và chloride, nên đổ mồ hôi nhiều làm mất cả chất điện giải lẫn nước.</p>
      <p>Khi tập luyện, vế thải ra thay đổi nhiều nhất: mồ hôi, vài trăm mL mỗi ngày khi nghỉ, có thể vượt quá một lít mỗi giờ.</p>`,
    cam: { target: [ST.balance, 6.2, 0], az: -6, el: 8, dist: 52 }, lit: 'output', look: {}, scene: 'balance',
    fig: "Nước vào, nước ra",
  },
  {
    kicker: "A.2.1 · IB SEHS", title: "Đo lượng mồ hôi mất đi", sub: "tốc độ ra mồ hôi tính từ cân sức khỏe",
    body: `
      <p class="lede">Cách đơn giản nhất để đo lượng mồ hôi mất là cân vận động viên trước và sau khi tập. Gần như toàn bộ thay đổi khối lượng cơ thể trong thời gian ngắn là nước, và 1 kg nước là 1 L.</p>
      <p>Một người chạy bộ giả định, được lau khô và cân với cùng bộ quần áo nhẹ, chạy trong ${M.RUNW.hours} giờ:</p>
      ${tbl(['', ''], [["khối lượng trước", `${f(M.RUNW.pre, 1)} kg`], ["khối lượng sau", `${f(M.RUNW.post, 1)} kg`], ["đã uống trong lúc chạy", `${M.RUNW.drink} L`], ["nước tiểu đã thải", `${M.RUNW.urine} L`]])}
      <div class="eq">${tex(String.raw`\text{sweat loss} = \Delta\text{mass} + \text{fluid drunk} - \text{urine} = ${f(M.MASS_LOSS, 1)} + ${M.RUNW.drink} - ${M.RUNW.urine} = ${f(M.SWEAT_L, 2)}\ \text{L}`)}</div>
      <div class="eq">${tex(String.raw`\text{sweat rate} = \frac{${f(M.SWEAT_L, 2)}\ \text{L}}{${M.RUNW.hours}\ \text{h}} = ${f(M.SWEAT_RATE, 1)}\ \text{L/h} \qquad \text{mass lost} = \frac{${f(M.MASS_LOSS, 1)}}{${f(M.RUNW.pre, 1)}} = ${f(M.LOSS_PCT, 1)}\%`)}</div>
      <p>Lượng nước uống và nước tiểu phải được tính: người chạy đã đổ nhiều mồ hôi hơn so với những gì cân cho thấy. Mức mất ${f(M.LOSS_PCT, 1)}% khối lượng cơ thể ngay dưới mức ${M.DEHYD_PCT}% mà ở đó thành tích sức bền thường bắt đầu giảm.</p>
      <p>Mồ hôi cũng mang theo natri. Ở mức điển hình ${M.RUNW.naSweat} mmol/L (khác nhau nhiều lần giữa các người), ${f(M.SWEAT_L, 2)} L mồ hôi chứa ${f(M.NA_MMOL)} mmol, khoảng ${f(M.NA_MG / 1000, 1)} g natri.</p>
      <p>Để bù nước sau khi tập, vận động viên được khuyên uống khoảng ${M.REPLACE[0]}–${M.REPLACE[1]} L cho mỗi kg đã mất, nhiều hơn lượng đã mất vì nước tiểu vẫn tiếp tục được thải ra khi uống: ở đây là ${f(M.REPLACE[0] * M.MASS_LOSS, 1)}–${f(M.REPLACE[1] * M.MASS_LOSS, 1)} L, kèm một ít natri để giúp cơ thể giữ nước.</p>
      <p>Tốc độ đổ mồ hôi dao động từ dưới 0.5 đến trên 2 L/h, tăng theo nhiệt độ, độ ẩm, cường độ, kích thước cơ thể và sự thích nghi với nhiệt, vì vậy đo riêng cho bản thân tốt hơn một quy tắc chung.</p>`,
    cam: { target: [ST.sweat, 5.0, 0], az: -10, el: 10, dist: 42 }, lit: 'sweatdrops', look: {}, scene: 'sweat',
    fig: "Cân trước và sau",
  },
  {
    kicker: "A.2.1 · IB SEHS", title: "Mất nước và hạ natri máu", sub: "quá ít nước, và quá nhiều",
    body: `
      <p class="lede">Natri huyết tương bình thường nằm giữa ${M.NA.lo} và ${M.NA.hi} mmol/L. Mất nước nhanh hơn mất natri thì huyết tương đậm đặc lại; uống nhiều nước hơn nhiều so với lượng mất thì nó loãng ra. Dù theo cách nào, nước đi qua màng tế bào và các tế bào đổi kích thước.</p>
      <p><b>Mất nước</b> là sự thiếu hụt nước trong cơ thể. Mất hơn khoảng ${M.DEHYD_PCT}% khối lượng cơ thể làm giảm thành tích sức bền và sự tập trung. Các hậu quả:</p>
      <ul>
        <li>thể tích huyết tương giảm, nên <b>thể tích nhát bóp giảm</b> và nhịp tim tăng để giữ cung lượng tim (<b>trôi tim mạch</b>);</li>
        <li>lưu lượng máu qua da và mồ hôi giảm, nên <b>nhiệt độ lõi tăng</b> nhanh hơn và nguy cơ bệnh do nhiệt tăng;</li>
        <li>tập luyện có cảm giác nặng hơn (điểm gắng sức cảm nhận cao hơn); nước tiểu sẫm màu và ít; tiếp theo là khát, đau đầu và chóng mặt.</li>
      </ul>
      <p>Huyết tương đậm đặc kéo nước <i>ra khỏi</i> các tế bào: trong hình, ở ${M.NA.dehyd} mmol/L, một tế bào co lại còn ${Math.round(100 * M.cellVol(M.NA.dehyd))}% thể tích.</p>
      <p><b>Hạ natri máu</b> là khi natri huyết tương dưới ${M.NA.lo} mmol/L. Trong thể thao, nó chủ yếu do <b>uống nhiều hơn lượng mồ hôi mất</b> trong một cuộc thi dài, thường ở những người chạy chậm hơn uống ở mọi trạm tiếp nước và về đích nặng hơn lúc xuất phát; natri mất qua mồ hôi làm nặng thêm. Huyết tương loãng đẩy nước <i>vào trong</i> các tế bào: ở ${M.NA.severe} mmol/L một tế bào phồng lên ${Math.round(100 * M.cellVol(M.NA.severe))}%. Trong hộp sọ không có chỗ để phồng, nên các dấu hiệu là đau đầu, buồn nôn, lú lẫn và, trong trường hợp nặng, co giật, hôn mê và tử vong.</p>
      <p>Cách bảo vệ trước cả hai là như nhau: biết tốc độ đổ mồ hôi của mình, uống để bù lượng mất nhưng không vượt quá (tăng cân trong cuộc thi là dấu hiệu cảnh báo), và bổ sung natri trong các cuộc thi dài.</p>`,
    cam: { target: [ST.cell, 4.6, 0], az: -6, el: 8, dist: 48 }, lit: 'cell', look: {}, scene: 'cell',
    fig: "Một tế bào trong huyết tương đậm đặc và loãng",
  },
  {
    kicker: "A.2.2 · IB SEHS", title: "Các chất dinh dưỡng đa lượng", sub: "carbohydrate, chất béo và protein, và năng lượng trong mỗi loại",
    body: `
      <p class="lede">Các chất dinh dưỡng đa lượng được ăn theo gram, và chúng cung cấp toàn bộ năng lượng của cơ thể.</p>
      ${tbl(['macronutrient', "năng lượng trên mỗi gram", "được dự trữ dưới dạng", "công dụng chính"], M.MACROS.map(m => [m.name, `${m.kcal} kcal (${m.kJ} kJ)`, m.store, m.use]))}
      <ul>
        <li><b>Carbohydrate</b> được tạo từ các loại đường (C, H và O): monosaccharide (glucose, fructose, galactose), disaccharide (sucrose, lactose, maltose) và polysaccharide (tinh bột ở thực vật, glycogen ở động vật, và chất xơ mà ta không tiêu hóa được).</li>
        <li><b>Chất béo</b> chủ yếu là triglyceride: glycerol với ba acid béo. Acid béo no không có liên kết đôi C=C; acid béo không no có một hoặc nhiều.</li>
        <li><b>Protein</b> là chuỗi các amino acid; trong 20 loại, chín loại là thiết yếu, nghĩa là phải đến từ thức ăn.</li>
      </ul>
      <p>Năng lượng trong một bữa ăn là số gram của mỗi loại nhân với năng lượng trên mỗi gram. Một bữa mì ống giả định có ${M.MEAL.carb} g carbohydrate, ${M.MEAL.fat} g chất béo và ${M.MEAL.protein} g protein:</p>
      <div class="eq">${tex(String.raw`E = ${M.MEAL.carb}\times ${mac('carb').kcal} + ${M.MEAL.fat}\times ${mac('fat').kcal} + ${M.MEAL.protein}\times ${mac('protein').kcal} = ${M.mealKcal('carb')} + ${M.mealKcal('fat')} + ${M.mealKcal('protein')} = ${M.MEAL_KCAL}\ \text{kcal}`)}</div>
      <p>Đó là ${M.MEAL_KCAL} × ${M.KJ_PER_KCAL} ≈ ${f(M.MEAL_KJ)} kJ. Carbohydrate cho ${share('carb')}% năng lượng, chất béo ${share('fat')}% và protein ${share('protein')}%, dù khối lượng carbohydrate nhiều gấp bốn lần chất béo: chất béo chứa nhiều hơn gấp đôi năng lượng trên mỗi gram.</p>
      <p>Nước, chất xơ, vitamin và khoáng chất không cung cấp năng lượng. Rượu cung cấp khoảng 7 kcal mỗi gram nhưng không có chất dinh dưỡng.</p>`,
    cam: { target: [ST.macros, 3.4, 0], az: -8, el: 12, dist: 46 }, lit: 'fat', look: {}, scene: 'macros',
    fig: "Năng lượng trong một bữa ăn",
  },
  {
    kicker: "A.2.2 · IB SEHS HL", title: "Vi chất dinh dưỡng và hệ vi sinh vật đường ruột", sub: "những lượng nhỏ nhưng quan trọng, và các vi khuẩn sống nhờ chất xơ",
    body: `
      <p class="lede">Vi chất dinh dưỡng chỉ cần với lượng miligam hoặc microgam và không cung cấp năng lượng, nhưng năng lượng không thể được giải phóng nếu thiếu chúng.</p>
      <p><b>Vitamin</b> là chất hữu cơ. Nhóm tan trong chất béo (A, D, E, K) được dự trữ trong gan và mỡ; nhóm tan trong nước (nhóm B và C) không được dự trữ nhiều, nên cần bổ sung đều đặn. <b>Khoáng chất</b> là các nguyên tố vô cơ: khoáng đa lượng như calcium, sodium, potassium và magnesium, và nguyên tố vi lượng như sắt, kẽm và iodine.</p>
      ${tbl(['micronutrient', 'role', "nếu thiếu"], M.MICRO.map(m => [m.name, m.role, m.low]))}
      <p>Vận động viên thiếu sắt nhiều nhất (đặc biệt là vận động viên sức bền nữ), thiếu vitamin D (tập trong nhà, mùa đông) và thiếu calcium (khi lượng năng lượng nạp vào quá thấp). Chế độ ăn đa dạng là trước hết; thực phẩm bổ sung hợp lí khi đã chẩn đoán có thiếu hụt.</p>
      <p><b>Hệ vi sinh vật đường ruột</b> là cộng đồng hàng nghìn tỉ vi sinh vật, chủ yếu là vi khuẩn, sống trong đại tràng. Chúng <b>lên men chất xơ</b> mà các enzyme của chính ta không tiêu hóa được, tạo ra các <b>acid béo chuỗi ngắn</b> (acetate, propionate và butyrate). Butyrate là nhiên liệu chính của các tế bào lót đại tràng; acid béo chuỗi ngắn giúp giữ thành ruột là một hàng rào kín và ảnh hưởng đến miễn dịch và viêm.</p>
      <p>Chế độ ăn giàu chất xơ đa dạng hỗ trợ một hệ vi sinh vật đa dạng hơn, và tập thể dục đều đặn có liên quan đến sự đa dạng cao hơn. Vận động rất dài hoặc trong nóng làm chuyển máu khỏi ruột, có thể làm lớp lót ruột dễ thấm hơn và gây khó chịu dạ dày trong các cuộc thi sức bền. Bằng chứng về thực phẩm bổ sung probiotic ở vận động viên vẫn còn trái chiều.</p>`,
    cam: { target: [ST.gut, 4.0, 0], az: -10, el: 14, dist: 46 }, lit: 'microbes', look: {}, scene: 'gut',
    fig: "Vi sinh vật ăn chất xơ",
  },
  {
    kicker: "A.2.2 · IB SEHS", title: "Cung cấp năng lượng cho sức khỏe và thành tích", sub: "nạp nhiều carbohydrate, thời điểm ăn, và protein",
    body: `
      <p class="lede">Về sức khỏe, một chế độ ăn cân bằng lấy phần lớn năng lượng từ carbohydrate (chủ yếu là ngũ cốc nguyên hạt, trái cây và rau), hạn chế chất béo bão hòa, đường thêm vào và muối, và có nhiều chất xơ. Vận động viên cần cùng những thực phẩm đó, với lượng phù hợp với việc tập luyện.</p>
      ${tbl(["tải tập luyện", "carbohydrate mỗi ngày"], M.CARB_DAY.map(c => [c.load, `${range(c.g)} g/kg`]))}
      <p>Kho glycogen nhỏ: vài trăm gram trong cơ và khoảng 100 g trong gan, đủ cho khoảng 90 phút vận động sức bền cường độ cao. <b>Nạp nhiều carbohydrate</b> làm tăng chúng trước các cuộc thi dài hơn ${M.LOADING.event} phút: giảm tập luyện và ăn ${range(M.LOADING.g)} g carbohydrate trên mỗi kg khối lượng cơ thể mỗi ngày trong ${range(M.LOADING.hours)} giờ. Hình cho thấy kết quả minh họa, glycogen cơ tăng lên khoảng ${M.PEAK_X} lần bình thường.</p>
      <p>Với một người chạy ${M.ATH} kg, ${M.LOADING.g[0]} g/kg là ${M.ATH} × ${M.LOADING.g[0]} = ${M.LOAD_G} g mỗi ngày, ${M.LOAD_G} × 4 = ${M.LOAD_KCAL} kcal chỉ riêng từ carbohydrate. Mỗi gram glycogen được dự trữ cùng khoảng 3 g nước, nên vận động viên nạp nhiều carbohydrate tăng một chút khối lượng.</p>
      <ul>
        <li><b>Trước:</b> một bữa carbohydrate ${range(M.PRE.g)} g/kg, ${range(M.PRE.h)} giờ trước cuộc thi, ít chất béo và chất xơ để rời dạ dày nhanh.</li>
        <li><b>Trong:</b> ${range(M.DURING.g)} g carbohydrate mỗi giờ trong các cuộc thi từ 1 đến ${M.DURING.longH} giờ; tới ${M.DURING.long} g/h khi dài hơn, từ các loại đường hỗn hợp (glucose và fructose dùng các chất vận chuyển khác nhau trong ruột).</li>
        <li><b>Sau:</b> ${M.RECOVER.g[0]}–${M.RECOVER.g[1]} g/kg carbohydrate mỗi giờ trong ${M.RECOVER.h} giờ đầu khi buổi tập tiếp theo đến sớm, vì glycogen được xây lại nhanh nhất ngay sau khi tập.</li>
        <li><b>Protein:</b> ${M.PROTEIN.day[0]}–${M.PROTEIN.day[1]} g/kg mỗi ngày, chia đều, với khoảng ${M.PROTEIN.dose} g/kg (${f(M.PROT_DOSE)} g cho người chạy này) ngay sau khi tập và cách vài giờ một lần, để sửa chữa và xây dựng cơ.</li>
      </ul>`,
    cam: { target: [ST.glycogen, 4.2, 0], az: -6, el: 6, dist: 46 }, lit: 'loaded', look: {}, scene: 'glycogen',
    fig: "Nạp carbohydrate",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "ATP và hệ ATP–CP", sub: "đồng tiền năng lượng, và cách nhanh nhất để tái tạo nó",
    body: `
      <p class="lede">Mỗi lần co cơ đều được trả bằng ATP. Việc tách nhóm phosphate cuối giải phóng năng lượng mà các đầu myosin dùng cho cú kéo.</p>
      <div class="eq">${tex(String.raw`\text{ATP} + \text{H}_2\text{O} \xrightarrow{\text{ATPase}} \text{ADP} + \text{P}_i + \text{energy}`)}</div>
      <p><b>ATP</b> (adenosine triphosphate) gồm adenine và ribose cùng một chuỗi ba nhóm phosphate. Một cơ chỉ chứa đủ cho khoảng ${M.ATP_STORE_S} giây hoạt động tối đa, nên ATP phải được tái tạo từ ADP nhanh bằng tốc độ nó được dùng. Ba hệ năng lượng làm việc đó; chúng khác nhau về tốc độ và thời gian duy trì.</p>
      <p>Nhanh nhất là <b>hệ ATP–CP</b> (hệ phosphocreatine). <b>Phosphocreatine (PCr)</b>, dự trữ trong tế bào chất của cơ, trao thẳng nhóm phosphate cho ADP, xúc tác bởi creatine kinase:</p>
      <div class="eq">${tex(String.raw`\text{PCr} + \text{ADP} \xrightarrow{\text{creatine kinase}} \text{ATP} + \text{Cr}`)}</div>
      <ul>
        <li>Nó là <b>kị khí</b> và chỉ một bước, nên cung cấp ATP với tốc độ cao nhất.</li>
        <li>Kho PCr nhỏ: chúng kéo dài khoảng ${M.PCR_S[0]}–${M.PCR_S[1]} s nỗ lực tối đa (chạy nước rút 100 m, một cú nhảy, một cú ném).</li>
        <li>Nó không để lại sản phẩm phụ gây mệt. PCr được tái tạo bằng con đường hiếu khí trong hồi phục: khoảng một nửa trong ${M.PCR_HALF} s và gần hết trong khoảng ${M.PCR_FULL} phút.</li>
      </ul>
      <p>Thời gian hồi phục đó là lý do các cú chạy nước rút lặp lại với quãng nghỉ ngắn chậm dần, và là lý do creatine bổ sung, làm tăng kho PCr của cơ, giúp ích nhiều nhất trong các nỗ lực ngắn, cường độ cao lặp lại.</p>`,
    cam: { target: [ST.atp + 1, 5.0, 0], az: -6, el: 8, dist: 44 }, lit: 'pcr', look: {}, scene: 'atp',
    fig: "ATP bị tách và được tái tạo",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "Đường phân kị khí", sub: "glucose thành lactate, nhanh nhưng ngắn",
    body: `
      <p class="lede">Hệ thứ hai phân giải glucose mà không cần oxygen. Nó nhanh, nhưng cho ít ATP trên mỗi glucose và các sản phẩm phụ tích tụ.</p>
      <p><b>Đường phân</b> là một chuỗi mười bước do enzyme điều khiển trong tế bào chất của cơ. Nhiên liệu của nó là glucose từ máu hoặc glycogen dự trữ trong cơ, và enzyme điều hòa chính là phosphofructokinase (PFK).</p>
      <ol>${M.GLY_STEPS.map(x => `<li>${x.say}.</li>`).join('')}</ol>
      <p>Sản lượng ròng là <b>${M.GLY.net} ATP trên mỗi glucose</b> (${M.GLY.fromGlycogen} trên mỗi đơn vị glucose lấy từ glycogen, bỏ qua bước đầu tiên tiêu tốn ATP).</p>
      <p>Khi việc cung cấp oxygen và ti thể không theo kịp tốc độ đường phân, pyruvate được chuyển thành <b>lactate</b>. Điều đó giải phóng NAD⁺ để đường phân tiếp tục chạy. Hệ này chiếm ưu thế trong các nỗ lực cường độ cao từ khoảng 10 giây đến khoảng 2 phút (chạy 400 m, bơi 100 m).</p>
      <p>Giới hạn của nó là độ acid. Các ion hydrogen tích tụ cùng lactate và hạ pH trong cơ, làm ức chế các enzyme như PFK và cản trở co cơ: một nguyên nhân gây mệt trong các nỗ lực nặng. Bản thân lactate không phải chất thải: nó được vận chuyển đến gan và tái tạo thành glucose, hoặc được tim và các sợi co chậm dùng làm nhiên liệu.</p>`,
    cam: { target: [ST.glyco + 1.5, 4.6, 0], az: -6, el: 8, dist: 48 }, lit: 'lactate', look: {}, scene: 'glyco',
    fig: "Glucose thành lactate",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "Hệ hiếu khí", sub: "sự phân giải hoàn toàn trong ti thể",
    body: `
      <p class="lede">Khi có oxygen, nhiên liệu được phân giải hoàn toàn đến carbon dioxide và nước, giải phóng nhiều ATP hơn rất nhiều, nhưng chậm hơn.</p>
      ${tbl(['stage', 'where', "điều gì xảy ra"], M.AERO_STAGES.map(x => [x.name, x.where, x.does]))}
      <ul>
        <li><b>Carbohydrate:</b> pyruvate từ đường phân đi vào ti thể. Một glucose cho khoảng ${M.AERO.glucose} ATP tổng cộng.</li>
        <li><b>Chất béo:</b> các acid béo từ triglyceride được cắt bằng beta-oxy hóa thành acetyl CoA. Một palmitate (16 carbon) cho khoảng ${M.AERO.palmitate} ATP, nhưng cần nhiều oxygen trên mỗi ATP hơn glucose. Vì vậy chất béo là nhiên liệu chính khi nghỉ và trong vận động nhẹ, còn carbohydrate đảm nhận khi cường độ tăng.</li>
        <li><b>Protein:</b> thường là vài phần trăm năng lượng, nhiều hơn vào cuối các buổi vận động rất dài khi glycogen cạn.</li>
      </ul>
      <p>Oxygen là chất nhận electron cuối cùng ở cuối chuỗi truyền electron, tạo thành nước. Không có nó, chuỗi dừng lại, và chu trình Krebs cũng dừng.</p>
      <p>Hệ hiếu khí đạt tốc độ tối đa chậm, vì việc cung cấp oxygen phải tăng trước, và nó không thể cung cấp ATP nhanh bằng các hệ kị khí. Nhưng dung lượng của nó gần như không giới hạn (kéo dài chừng nào còn nhiên liệu) và các sản phẩm phụ của nó, carbon dioxide và nước, dễ dàng được thải đi. Nó cung cấp gần như toàn bộ năng lượng cho vận động kéo dài hơn vài phút, và cho hồi phục.</p>`,
    cam: { target: [ST.aerobic, 4.8, 0], az: -8, el: 12, dist: 50 }, lit: 'atpout', look: {}, scene: 'aerobic',
    fig: "Một ti thể đang hoạt động",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "Các hệ năng lượng cùng hoạt động", sub: "hệ nào chiếm ưu thế phụ thuộc vào cường độ và thời gian",
    body: `
      <p class="lede">Cả ba hệ chạy suốt thời gian. Điều thay đổi theo cường độ và độ dài của nỗ lực là phần mỗi hệ cung cấp.</p>
      ${tbl(['system', 'fuel', "tốc độ tạo ATP", "kéo dài (dốc hết sức)", 'by-products', 'example'], M.SYSTEMS.map(x => [x.name, x.fuel, x.rate, x.lasts, x.by, x.ex]))}
      <p>Hình cho thấy các tỉ lệ xấp xỉ trong các nỗ lực tối đa có độ dài khác nhau, từ các nghiên cứu do Gastin (2001) tổng hợp. Ngay cả một cú nước rút ${M.GASTIN[0][0]} s cũng lấy khoảng ${M.GASTIN[0][1]}% năng lượng bằng đường hiếu khí. Hai bên bằng nhau ở khoảng ${Math.round(M.CROSS)} s, và đến ${M.GASTIN[M.GASTIN.length - 1][0]} s thì khoảng ${M.GASTIN[M.GASTIN.length - 1][1]}% là hiếu khí.</p>
      <p>Để đọc một giá trị giữa các điểm đã đo, hãy nội suy. Với nỗ lực tối đa ${M.WORKED_T} s, giữa ${M.GASTIN[4][0]} s (${M.GASTIN[4][1]}%) và ${M.GASTIN[5][0]} s (${M.GASTIN[5][1]}%):</p>
      <div class="eq">${tex(String.raw`${M.GASTIN[4][1]} + (${M.GASTIN[5][1]} - ${M.GASTIN[4][1]}) \times \frac{${M.WORKED_T} - ${M.GASTIN[4][0]}}{${M.GASTIN[5][0]} - ${M.GASTIN[4][0]}} \approx ${Math.round(M.aerobicPct(M.WORKED_T))}\%\ \text{aerobic}`)}</div>
      <p>nên khoảng ${100 - Math.round(M.aerobicPct(M.WORKED_T))}% đến từ hệ ATP–CP và đường phân kị khí cộng lại.</p>
      <p>Các môn thể thao ngắt quãng trộn chúng trong vài giây. Trong bóng đá hay bóng rổ, mỗi cú nước rút dùng hệ ATP–CP và đường phân, còn hệ hiếu khí tái tạo PCr và thải lactate trong các quãng nhẹ hơn, đó là lý do thể lực hiếu khí tốt giúp cầu thủ lặp lại các cú nước rút.</p>`,
    cam: { target: [ST.share, 4.4, 0], az: -6, el: 6, dist: 46 }, lit: 'anaer', look: {}, scene: 'share',
    fig: "Tỉ lệ hiếu khí và kị khí",
  },
  {
    kicker: "A.2.3 · IB SEHS HL", title: "Điểm uốn lactate", sub: "nơi lactate trong máu bắt đầu tăng",
    body: `
      <p class="lede">Lactate luôn được tạo ra và thải đi. Ở cường độ thấp, việc thải theo kịp và lactate máu ở gần mức nghỉ; trên một cường độ nhất định, việc sản xuất vượt qua việc thải và lactate tăng dốc.</p>
      <p>Cường độ đó là <b>điểm uốn lactate (LIP)</b>, còn gọi là ngưỡng lactate. Nó được tìm bằng bài kiểm tra tăng tải từng bậc: tốc độ tăng sau mỗi giai đoạn và một giọt máu được lấy mẫu ở cuối mỗi giai đoạn. Một người chạy giả định:</p>
      ${tbl(["tốc độ (km/h)", ...M.STAGES], [["lactate (mmol/L)", ...M.LAC.map(l => f(l, 1))]])}
      <p>Một quy tắc thường dùng đặt LIP ở giai đoạn đầu tiên mà lactate cao hơn mức nền từ ${M.LIP_RISE} mmol/L trở lên: ở đây mức nền là ${f(M.LAC[0], 1)} mmol/L và giai đoạn đầu tiên đạt hoặc vượt ${f(M.LAC[0] + M.LIP_RISE, 1)} là <b>${M.LIP_V} km/h</b> (${f(M.LAC[M.LIP_I], 1)} mmol/L). Một dấu mốc thứ hai, <b>khởi phát tích tụ lactate máu (OBLA)</b>, là cường độ mà ở đó lactate đạt mức cố định ${M.OBLA} mmol/L: khoảng ${f(M.OBLA_V, 1)} km/h đối với người chạy này.</p>
      <p>Vì sao nó tăng: ở cường độ cao hơn, nhiều sợi đường phân nhanh hơn được huy động, adrenaline làm đường phân nhanh hơn, và lactate được tạo ra nhanh hơn mức gan, tim và các sợi co chậm có thể hấp thu.</p>
      <p>Ở người không tập luyện, LIP thường ở khoảng 50–60% VO₂max; ở vận động viên sức bền đã luyện tập, nó có thể đạt 70–80% hoặc hơn. Luyện tập sức bền làm đường cong dịch sang phải (nhiều ti thể và mao mạch hơn, thải lactate tốt hơn), nên vận động viên giữ được tốc độ nhanh hơn trước khi lactate và H⁺ tích tụ. Huấn luyện viên dùng LIP để đặt tốc độ thi đấu và các vùng tập luyện.</p>`,
    cam: { target: [ST.lactate, 4.2, 0], az: -6, el: 6, dist: 46 }, lit: 'lip', look: {}, scene: 'lactate',
    fig: "Một bài kiểm tra lactate theo từng bậc",
  },
  {
    kicker: "A.2.3 · IB SEHS HL", title: "Thiếu hụt oxygen và EPOC", sub: "món nợ oxygen và cách nó được trả",
    body: `
      <p class="lede">Khi bắt đầu vận động, công việc cần ngay nhiều ATP hơn, nhưng lượng oxygen tiêu thụ mất một hai phút để tăng lên đáp ứng. Sau khi dừng vận động, lượng tiêu thụ vẫn cao hơn mức nghỉ trong một thời gian. Cả hai khoảng trống hiện trên đồ thị oxygen tiêu thụ.</p>
      <p>Một người chạy giả định nghỉ ở mức ${M.OX.rest} L/min, rồi chạy đều từ phút ${M.OX.t0} đến phút ${M.OX.t1} với tốc độ cần ${M.OX.steady} L/min.</p>
      <ul>
        <li><b>Nợ oxygen</b> (màu xanh) là hiệu giữa oxygen cần và oxygen được hấp thu lúc bắt đầu, ở đây khoảng ${f(M.DEFICIT, 1)} L. Nó được bù bằng các hệ kị khí (ATP dự trữ, PCr và đường phân) và oxygen dự trữ trên myoglobin.</li>
        <li><b>Lượng oxygen tiêu thụ dư sau vận động (EPOC)</b> (màu đỏ) là lượng oxygen hấp thu vượt trên mức nghỉ trong hồi phục, ở đây khoảng ${f(M.EPOC, 1)} L trong ${M.OX.end - M.OX.t1} phút được thể hiện. EPOC lớn hơn nợ oxygen, vì hồi phục có những chi phí riêng thêm vào.</li>
      </ul>
      ${tbl(['component', "oxygen ở đây", "nó dùng để trả cho việc gì"], [["nhanh (không lactate)", `${f(M.EPOC_FAST, 1)} L, trong 2 đến 3 phút đầu`, "tái tổng hợp ATP và PCr; nạp lại oxygen cho myoglobin"], ["chậm (có lactate)", `${f(M.EPOC_SLOW, 1)} L, từ vài phút đến vài giờ`, "chuyển hóa và thải lactate; nhiệt độ cơ thể, nhịp tim và nhịp thở tăng; các hormone như adrenaline; tái tổng hợp glycogen"]])}
      <p>Vận động càng nặng và càng dài thì EPOC càng lớn và càng dài. Vận động viên đã luyện tập đạt trạng thái ổn định sớm hơn, vì việc cung cấp oxygen của họ tăng nhanh hơn, nên họ tích nợ nhỏ hơn; và họ hồi phục nhanh hơn.</p>`,
    cam: { target: [ST.epoc, 4.2, 0], az: -6, el: 6, dist: 46 }, lit: 'epoc', look: {}, scene: 'epoc',
    fig: "Thiếu hụt oxygen và EPOC",
  },
];

const comp = k => { const c = M.COMPART.find(x => x.key === k); return { text: `${c.name}: ${c.is}.`, facts: () => [['amount', `${f(c.L, 1)} ${k === 'solids' ? 'kg' : 'L'}`], ["tỉ lệ khối lượng cơ thể", `${Math.round(100 * c.L / M.BM)}%`]] }; };
const macro = k => { const m = mac(k); return { text: `${m.name}: ${m.use}. Dự trữ dưới dạng ${m.store}.`, facts: () => [['energy', `${m.kcal} kcal/g (${m.kJ} kJ/g)`], ["trong bữa ăn", `${M.MEAL[k]} g → ${M.mealKcal(k)} kcal`]] }; };
export const PLATES = {
  person: { text: `Một người trưởng thành ${M.BM} kg: khoảng ${100 * M.TBW_FRAC}% khối lượng là nước, nhận vào qua ăn uống và mất đi qua nước tiểu, mồ hôi và hơi thở.`, facts: () => [["nước trong cơ thể", `${f(M.TBW)} L`]] },
  icf: comp('icf'), isf: comp('isf'), plasma: comp('plasma'), solids: comp('solids'),
  beam: { text: "Trong một ngày nghỉ, nước vào và nước ra cân bằng; thận điều chỉnh nước tiểu để giữ như vậy.", facts: () => [["mỗi cạnh", `${M.IN_TOT} mL`]] },
  intake: { text: "Nước vào: đồ uống, nước trong thức ăn, và nước chuyển hóa tạo ra từ hô hấp hiếu khí.", facts: () => M.IN.map(x => [x.name, `${x.mL} mL`]) },
  output: { text: "Nước ra: nước tiểu, mất nước không nhận thấy qua da và phổi, mồ hôi và phân. Khi tập luyện, mồ hôi tăng nhiều nhất.", facts: () => M.OUT.map(x => [x.name, `${x.mL} mL`]) },
  scale: { text: "Cân trước và sau khi tập: sự thay đổi gần như toàn là nước, 1 kg cho mỗi lít.", facts: () => [['before', `${f(M.RUNW.pre, 1)} kg`], ['after', `${f(M.RUNW.post, 1)} kg`]] },
  athlete: { text: `Một người chạy giả định, chạy ${M.RUNW.hours} giờ.`, facts: () => [["khối lượng hao hụt", `${f(M.MASS_LOSS, 1)} kg (${f(M.LOSS_PCT, 1)}%)`], ['urine', `${M.RUNW.urine} L`]] },
  sweatdrops: { text: "Mồ hôi: khối lượng mất, cộng nước đã uống, trừ nước tiểu.", facts: () => [["lượng mồ hôi mất đi", `${f(M.SWEAT_L, 2)} L`], ["tốc độ ra mồ hôi", `${f(M.SWEAT_RATE, 1)} L/h`], ["natri đã mất", `${f(M.NA_MMOL)} mmol`]] },
  bottle: { text: "Lượng đã uống trong lúc chạy phải được cộng lại: nó đã thay một phần mồ hôi.", facts: () => [['drunk', `${M.RUNW.drink} L`]] },
  bath: { text: "Dịch ngoại bào. Nồng độ natri của nó quyết định chiều nước đi qua màng tế bào.", facts: s => [["Na⁺ huyết tương hiện tại", `${Math.round(M.naAt(M.U(s, 'cell')))} mmol/L`], ['normal', `${M.NA.lo}–${M.NA.hi} mmol/L`]] },
  cell: { text: "Một tế bào hoạt động như một thẩm thấu kế: thể tích của nó thay đổi ngược với nồng độ bên ngoài. Vẽ với mức thay đổi gấp bốn lần thực tế.", facts: s => [["thể tích hiện tại", `${Math.round(100 * M.cellVol(M.naAt(M.U(s, 'cell'))))}%`]] },
  sodium: { text: "Natri là ion chính ở bên ngoài tế bào, nên nó đặt ra nồng độ mà nước đi theo.", facts: () => [["mất nước (hình)", `${M.NA.dehyd} mmol/L`], ["hạ natri máu khi dưới", `${M.NA.lo} mmol/L`]] },
  waterflow: { text: "Nước di chuyển bằng thẩm thấu về phía đậm đặc hơn: ra khỏi tế bào khi mất nước, vào trong tế bào khi hạ natri máu.", facts: s => { const n = M.naAt(M.U(s, 'cell')); return [['now', n > M.NA.normal + 0.5 ? "ra khỏi tế bào" : n < M.NA.normal - 0.5 ? "vào trong tế bào" : 'balanced']]; } },
  carb: macro('carb'), fat: macro('fat'), protein: macro('protein'),
  wall: { text: "Lớp lót của đại tràng. Các acid béo chuỗi ngắn nuôi các tế bào của nó và giữ nó là một hàng rào kín.", facts: () => [["nhiên liệu chính của tế bào đại tràng", 'butyrate']] },
  microbes: { text: "Hệ vi sinh vật đường ruột: hàng nghìn tỉ vi sinh vật, chủ yếu là vi khuẩn, phần lớn trong đại tràng. Một chế độ ăn đa dạng, giàu chất xơ hỗ trợ sự đa dạng.", facts: () => [["chúng tạo ra", "acid béo chuỗi ngắn, một số vitamin (K, một số B)"]] },
  fiber: { text: "Chất xơ: carbohydrate thực vật đến đại tràng chưa được tiêu hóa, nơi vi sinh vật lên men nó.", facts: () => [["gặp ở", "ngũ cốc nguyên hạt, các loại đậu, trái cây, rau"]] },
  scfa: { text: "Acid béo chuỗi ngắn: acetate, propionate và butyrate, tạo ra từ việc lên men chất xơ.", facts: () => [['effects', "nuôi tế bào đại tràng; hàng rào ruột; miễn dịch"]] },
  window: { text: `Nạp nhiều carbohydrate: ${range(M.LOADING.g)} g/kg mỗi ngày trong ${range(M.LOADING.hours)} giờ, giảm tập luyện, trước các cuộc thi dài hơn ${M.LOADING.event} phút.`, facts: () => [[`Vận động viên ${M.ATH} kg`, `${M.LOAD_G} g mỗi ngày hoặc hơn`]] },
  normal: { text: "Glycogen cơ với chế độ tập luyện bình thường, giảm nhẹ sau mỗi ngày tập (minh họa).", facts: () => [['level', "1 × bình thường"]] },
  loaded: { text: "Glycogen cơ khi nạp nhiều carbohydrate (minh họa).", facts: s => { const d = M.DAYS * smooth01(M.U(s, 'glycogen')); return [['day', f(d, 1)], ['diet', M.carbAt(d)], ['glycogen', `${f(M.glyAt(d), 2)} × bình thường`]]; } },
  atp: { text: "ATP: adenine, ribose và ba nhóm phosphate. Liên kết với nhóm phosphate cuối bị cắt để giải phóng năng lượng.", facts: () => [["ATP dự trữ kéo dài", `khoảng ${M.ATP_STORE_S} s nỗ lực tối đa`]] },
  pcr: { text: "Phosphocreatine trao nhóm phosphate cho ADP chỉ trong một bước: cách nhanh nhất để tái tạo ATP.", facts: () => [['lasts', `khoảng ${M.PCR_S[0]}–${M.PCR_S[1]} s nỗ lực tối đa`], ['restored', `một nửa trong ${M.PCR_HALF} s; gần hết trong ${M.PCR_FULL} phút`]] },
  energy: { text: "Năng lượng giải phóng khi cắt ATP cung cấp cho cú kéo của myosin, các bơm calcium và các bơm sodium–potassium.", facts: s => [['now', M.ATP_STEPS[M.atpStep(M.U(s, 'atp'))].say]] },
  glucose: { text: "Đường phân: một glucose 6 carbon tách thành hai pyruvate 3 carbon, rồi, khi thiếu oxygen, thành hai lactate.", facts: s => [['now', M.GLY_STEPS[M.glyStep(M.U(s, 'glyco'))].say]] },
  gatp: { text: `Đường phân tiêu tốn ${M.GLY.used} ATP và tạo ra ${M.GLY.made}.`, facts: () => [["thuần cho mỗi glucose", `${M.GLY.net} ATP`], ["thuần cho mỗi đơn vị glycogen", `${M.GLY.fromGlycogen} ATP`]] },
  lactate: { text: "Sự tạo lactate tái tạo NAD⁺ để đường phân tiếp tục. H⁺ tích tụ làm giảm pH của cơ.", facts: () => [['dominant', "khoảng 10 giây đến 2 phút gắng sức"]] },
  mito: { text: "Ti thể: phản ứng nối, chu trình Krebs và beta-oxy hóa ở chất nền; chuỗi truyền electron ở các mào.", facts: () => [['needs', 'oxygen']] },
  fuel: { text: "Nhiên liệu cho hệ hiếu khí: pyruvate từ đường phân và acid béo từ triglyceride.", facts: () => [["ATP trên mỗi glucose", M.AERO.glucose], ["ATP cho mỗi palmitate", `about ${M.AERO.palmitate}`]] },
  oxygen: { text: "Oxygen nhận electron ở cuối chuỗi, tạo thành nước; carbon dioxide thoát ra từ phản ứng nối và chu trình Krebs.", facts: () => [['by-products', "CO₂ và nước"]] },
  atpout: { text: "Hệ hiếu khí tạo ra nhiều ATP hơn hẳn trên mỗi glucose so với đường phân đơn thuần, nhưng với tốc độ thấp hơn.", facts: () => [["trên mỗi glucose", `${M.AERO.glucose} so với ${M.GLY.net} ATP`]] },
  aerob: { text: "Phần hiếu khí của năng lượng trong một nỗ lực tối đa, theo độ dài của nó (xấp xỉ, Gastin 2001).", facts: s => { const t = shareT(s); return [['effort', `${Math.round(t)} s`], ['aerobic', `${Math.round(M.aerobicPct(t))}%`]]; } },
  anaer: { text: "Phần kị khí: hệ ATP–CP và đường phân kị khí cộng lại.", facts: s => { const t = shareT(s); return [['effort', `${Math.round(t)} s`], ['anaerobic', `${100 - Math.round(M.aerobicPct(t))}%`]]; } },
  cursor: { text: "Kéo qua các nỗ lực từ một cú nước rút đến bốn phút.", facts: () => [["một nửa–một nửa tại", `khoảng ${Math.round(M.CROSS)} s`]] },
  stages: { text: "Lactate máu ở cuối mỗi giai đoạn của bài kiểm tra tăng tải từng bậc (người chạy giả định).", facts: () => M.STAGES.map((v, i) => [`${v} km/h`, `${f(M.LAC[i], 1)} mmol/L`]).slice(0, 9) },
  lip: { text: "Điểm uốn lactate: cường độ mà ở đó lactate máu bắt đầu tăng dốc.", facts: () => [['here', `${M.LIP_V} km/h`], ["quy tắc được dùng", `cao hơn mức nền ${M.LIP_RISE} mmol/L`]] },
  obla: { text: `Khởi phát tích tụ lactate máu: cường độ mà ở đó lactate đạt ${M.OBLA} mmol/L.`, facts: () => [['here', `khoảng ${f(M.OBLA_V, 1)} km/h`]] },
  need: { text: "Lượng oxygen mà công việc đòi hỏi: tăng vọt khi bắt đầu chạy, và giảm xuống khi dừng.", facts: () => [['running', `${M.OX.steady} L/min`], ['rest', `${M.OX.rest} L/min`]] },
  vo2: { text: "Lượng oxygen tiêu thụ: nó chậm hơn lúc đầu và giảm dần sau đó.", facts: s => { const t = epocT(s); return [['time', `${f(t, 1)} min`], ['uptake', `${f(M.vo2At(t), 2)} L/min`]]; } },
  deficit: { text: "Nợ oxygen: được bù bởi ATP–CP, đường phân và oxygen của myoglobin.", facts: () => [['size', `${f(M.DEFICIT, 2)} L`]] },
  epoc: { text: "EPOC: oxygen vượt mức nghỉ trong hồi phục. Thành phần nhanh trước, thành phần chậm sau.", facts: () => [["tổng được hiển thị", `${f(M.EPOC, 2)} L`], ['fast', `${f(M.EPOC_FAST, 2)} L`], ['slow', `${f(M.EPOC_SLOW, 2)} L`]] },
};
function smooth01(u) { return 0.999 * M.smooth(0.03, 0.85, u); }
function shareT(s) { return 10 + (M.SPAN - 10) * Math.sin(Math.PI * M.U(s, 'share')) ** 2; }
function epocT(s) { return M.OX.end * 0.999 * M.smooth(0.02, 0.86, M.U(s, 'epoc')); }
