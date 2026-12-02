// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const range = r => `${r[0]}° đến ${r[1]}°`;
const FX = [2, 4, 6, 8, 10];

export const PAGES = [
  {
    kicker: "Chương 10", title: "Chuyển động và đòn bẩy", sub: "các mặt phẳng, khớp và các đòn bẩy của cơ thể",
    body: `
      <p class="lede">Để mô tả một chuyển động một cách chính xác, mọi người phải bắt đầu từ cùng một tư thế và dùng cùng những từ. Tư thế đó là <b>tư thế giải phẫu</b>: đứng thẳng, nhìn về phía trước, hai chân khép, hai tay buông xuôi hai bên và <b>lòng bàn tay hướng ra trước</b>.</p>
      <p>Mỗi thuật ngữ chỉ hướng mô tả vị trí của một phần so với phần khác, như thể cơ thể đang ở tư thế đó, bất kể nó thực sự đang làm gì. Chúng đi theo từng cặp đối lập:</p>
      ${tbl(['term', 'means', 'example'], M.DIRS.map(d => [d.pair.join(' / '), d.is, d.ex]))}
      <p>Gần gốc và xa gốc dùng cho các chi; trên và dưới dùng cho đầu và thân. Thêm vài cặp nữa:</p>
      ${tbl(['term', 'means'], M.MORE_DIRS)}
      <p>Chương này gọi tên các mặt phẳng mà cơ thể chuyển động trong đó, các chuyển động ở từng khớp, rồi xem xương và cơ như những <b>đòn bẩy</b>: cơ kéo xương, và xương quay quanh một khớp.</p>`,
    cam: { target: [ST.position, 4.8, 0], az: 28, el: 10, dist: 34 }, lit: 'dirs', look: {}, scene: 'position',
    fig: "Tư thế giải phẫu",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "Mặt phẳng và trục", sub: "ba lát cắt qua cơ thể, và các đường mà chuyển động quay quanh",
    body: `
      <p class="lede">Ba <b>mặt phẳng</b> tưởng tượng cắt qua cơ thể, vuông góc với nhau. Phần lớn chuyển động xảy ra trong một trong số đó, quay quanh một <b>trục</b> vuông góc với mặt phẳng ấy.</p>
      ${tbl(['plane', "chia cơ thể thành", 'axis', 'movements'], M.PLANES.map(p => [p.name, p.divides, p.axis, p.moves]))}
      <p>Hình lần lượt xét từng mặt phẳng: hai tay giơ ra trước trong mặt phẳng <b>dọc</b> (sagittal), quay quanh một trục ngang từ bên này sang bên kia đi qua hai vai; hai tay giơ sang bên trong mặt phẳng <b>trán</b> (frontal), quay quanh một trục từ trước ra sau; cả cơ thể xoay trong mặt phẳng <b>ngang</b> (transverse) quanh một trục thẳng đứng.</p>
      ${tbl(['plane', "các ví dụ trong thể thao"], M.PLANES.map(p => [p.name, p.ex]))}
      <p>Các chuyển động thể thao thực tế thường kết hợp nhiều mặt phẳng: một cú giao bóng tennis dùng cả ba. Phân tích từng khớp một giúp việc này dễ quản lí.</p>`,
    cam: { target: [ST.planes, 4.8, 0], az: 36, el: 16, dist: 40 }, lit: 'axis', look: {}, scene: 'planes',
    fig: "Mặt phẳng và trục",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "Gập và duỗi", sub: "co lại và duỗi thẳng, trong mặt phẳng dọc",
    body: `
      <p class="lede"><b>Gập</b> làm giảm góc ở một khớp; <b>duỗi</b> làm tăng góc đó, trở về phía tư thế giải phẫu. Cả hai xảy ra trong mặt phẳng dọc.</p>
      ${tbl(['term', 'means'], M.MOVES.filter(m => ["Gập", "Mở rộng", "Gập mu bàn chân", "Gập gan bàn chân"].includes(m.name)).map(m => [m.name, m.is]))}
      <p>Hình, nhìn từ bên, lần lượt đi qua bốn khớp. Các góc là khoảng điển hình tính từ tư thế giải phẫu, không phải giới hạn mà ai cũng đạt tới:</p>
      ${tbl(['movement', 'joint', "khoảng điển hình"], M.SAGITTAL.map(j => [j.name, j.joint, j.key === 'ankle' ? `${-j.range[0]}° gập lòng bàn chân đến ${j.range[1]}° gập mu bàn chân` : `0° đến ${j.range[1]}° gập`]))}
      <p>Ở vai, gập đưa cánh tay ra trước; ở gối, gập đưa gót chân về phía mông. Ở cổ chân, từ ngữ thay đổi: nâng mu bàn chân về phía ống chân là <b>gập mu bàn chân</b> (dorsiflexion), còn duỗi các ngón chân xuống, như khi nhón gót, là <b>gập lòng bàn chân</b> (plantar flexion).</p>
      <p>Một cú đá cho thấy cặp động tác này nối tiếp nhau: gối gập khi chân vung ra sau, rồi duỗi khi chân vung tới.</p>`,
    cam: { target: [ST.flex, 4.8, 0], az: 0, el: 6, dist: 32 }, lit: 'flexbody', look: {}, scene: 'flex',
    fig: "Gập và duỗi",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "Dạng, xoay và xoay vòng", sub: "ra xa đường giữa, quanh một trục dọc, và theo hình nón",
    body: `
      <p class="lede">Các chuyển động trong mặt phẳng trán đưa một chi ra xa hoặc trở lại gần đường giữa của cơ thể; xoay là quay một bộ phận quanh trục dọc của chính nó.</p>
      ${tbl(['term', 'means'], M.MOVES.filter(m => ["Dạng", "Khép", "Chuyển động quay", "Xoay vòng"].includes(m.name)).map(m => [m.name, m.is]))}
      <p>Hình, nhìn từ phía trước:</p>
      ${tbl(['movement', "khoảng điển hình"], M.FRONTAL.map(j => [j.name, j.key === 'neckrot' ? `khoảng ${j.range[1]}° mỗi bên` : j.key === 'circum' ? "một vòng tròn đầy đủ" : range(j.range)]))}
      <p><b>Dạng</b> ở vai nâng cánh tay sang bên, như trong động tác nhảy dang tay chân; <b>khép</b> đưa nó trở lại. Xoay đầu là một cú quay trong mặt phẳng ngang quanh một trục thẳng đứng. <b>Xoay vòng</b> (circumduction) không phải một hướng mới: nó nối các động tác gập, dạng, duỗi và khép, nên bàn tay vẽ một vòng tròn và cánh tay quét ra một hình nón. Nó cần một khớp cầu, như khớp vai hoặc khớp háng, hoặc một khớp cử động trong hai mặt phẳng.</p>`,
    cam: { target: [ST.abduct, 5.2, 0], az: 18, el: 10, dist: 34 }, lit: 'abbody', look: {}, scene: 'abduct',
    fig: "Dạng và xoay vòng",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "Thêm các thuật ngữ về chuyển động", sub: "cẳng tay, bàn chân và đai vai",
    body: `
      <p class="lede">Một số khớp có những chuyển động riêng, với tên gọi riêng.</p>
      ${tbl(['movement', 'means'], M.OTHER.map(o => [o.name, o.is]))}
      <p>Trong hình, khuỷu tay gập 90° để thấy được cú xoay của cẳng tay. Khi lòng bàn tay hướng lên, cẳng tay <b>ngửa</b> (như bàn tay bưng bát canh); khi xoay lòng bàn tay xuống, nó <b>sấp</b>. Xương quay lăn qua xương trụ để làm việc này, nên đó là xoay ở khuỷu và cổ tay, không phải ở vai.</p>
      <p>Bàn chân <b>lật trong</b> khi lòng bàn chân xoay vào trong, chuyển động đứng sau hầu hết các vụ bong gân cổ chân, và <b>lật ngoài</b> khi xoay ra ngoài. Đai vai <b>nâng lên</b> khi nhún vai và <b>hạ xuống</b> khi hạ vai.</p>
      ${tbl(['term', 'means'], M.MORE_MOVES)}`,
    cam: { target: [ST.other, 4.8, 0], az: 24, el: 14, dist: 32 }, lit: 'otbody', look: {}, scene: 'other',
    fig: "Sấp, xoay bàn chân vào trong, nâng",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "Phân tích một chuyển động: động tác squat", sub: "từng khớp một, từng giai đoạn một",
    body: `
      <p class="lede">Một phân tích chuyển động gọi tên, cho từng khớp và từng giai đoạn, chuyển động, mặt phẳng của nó và các cơ tạo ra chuyển động đó.</p>
      ${tbl(['joint', "đi xuống", "đi lên", 'plane', "các cơ chính"], M.SQUAT.map(j => [j.joint, j.down, j.up, j.plane, j.agonist]))}
      <p>Trong động tác squat minh họa này, tư thế thấp nhất có gập hông ${M.SQ.hip}°, gập gối ${M.SQ.knee}° và gập mu bàn chân ${M.SQ.ankle}°. Cả ba khớp cử động trong mặt phẳng dọc, nên nhìn từ bên, như trong hình, thấy được toàn bộ chuyển động.</p>
      <p>Khi đi xuống, các cơ sẽ duỗi các khớp đang giãn dài dưới tải: một co cơ <b>ly tâm</b> kiểm soát việc hạ xuống. Khi đi lên, chính các cơ đó co ngắn: một co cơ <b>hướng tâm</b>. Trọng lực làm phần gập; các cơ duỗi làm việc ở cả hai giai đoạn.</p>
      <p>Hai tay đưa ra trước (gập vai) để giữ khối tâm ở trên hai bàn chân khi hông lùi ra sau.</p>`,
    cam: { target: [ST.squat, 4.6, 0], az: 0, el: 6, dist: 32 }, lit: 'joints', look: {}, scene: 'squat',
    fig: "Một động tác squat",
  },
  {
    kicker: "B.1.1 · IB SEHS HL", title: "Nhân trắc học và thiết kế công thái học", sub: "đo con người để làm thiết bị vừa với họ",
    body: `
      <p class="lede"><b>Nhân trắc học</b> là việc đo kích thước và tỉ lệ của cơ thể: chiều cao, chiều dài các chi, tầm với, chu vi. <b>Công thái học</b> (ergonomics) dùng các số đo đó để thiết kế thiết bị, quần áo và không gian vừa với những người sử dụng chúng.</p>
      <p>Các kích thước cơ thể trong một quần thể thường theo phân phối chuẩn, nên được cho dưới dạng <b>bách phân vị</b>: bách phân vị thứ 5 là giá trị mà 5% số người thấp hơn. Với một quần thể giả định có chiều cao trung bình ${M.STAT.mean} cm và độ lệch chuẩn ${M.STAT.sd} cm:</p>
      ${tbl(['percentile', ...M.PCTS.map(p => `${p}th`)], [['z', ...M.PCTS.map(p => f(M.Z[p], 3))], ["chiều cao cơ thể (cm)", ...M.PCTS.map(p => f(M.statureAt(p), 1))]])}
      <div class="eq">${tex(String.raw`x = \mu + z\sigma = ${M.STAT.mean} + (${f(M.Z[95], 3)})(${M.STAT.sd}) = ${f(M.statureAt(95), 1)}\ \text{cm}`)}</div>
      <p>Nhà thiết kế thường nhắm đến việc vừa với <b>bách phân vị thứ 5 đến thứ 95</b>, tức 90% người dùng: một khung cửa được làm theo người dùng cao (khoảng trống), một bộ điều khiển hay một cái kệ theo người dùng thấp (tầm với). Khi một cỡ không vừa với tất cả, thiết kế được làm <b>điều chỉnh được</b>, như ghế ô tô hay bàn đạp chân của máy tập chèo thuyền.</p>
      <p>Trong thể thao, yên xe đạp được chỉnh theo chiều dài chân của người đạp (inseam). Một quy tắc kinh nghiệm thường dùng đặt đỉnh yên cao hơn tâm trục giữa ${M.SEAT.k} × chiều dài chân: với chiều dài chân ${M.SEAT.inseam} cm, ${M.SEAT.k} × ${M.SEAT.inseam} = ${f(M.SEAT_CM, 1)} cm. Cỡ cán vợt, khuôn giày và dụng cụ cho trẻ em (gậy ngắn hơn, bóng nhỏ hơn, lưới thấp hơn) là những lựa chọn nhân trắc học khác.</p>`,
    cam: { target: [ST.anthro - 1, 5.2, 0], az: 0, el: 6, dist: 64 }, lit: 'range', look: {}, scene: 'anthro',
    fig: "Năm chiều cao cơ thể",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "Ba loại đòn bẩy", sub: "điểm tựa, tải và lực tác dụng, theo ba thứ tự",
    body: `
      <p class="lede">Một <b>đòn bẩy</b> là một thanh cứng quay quanh một điểm cố định, gọi là <b>điểm tựa</b>. Một <b>lực tác dụng</b> đặt ở một chỗ làm dịch chuyển một <b>tải</b> (lực cản) ở chỗ khác. Trong cơ thể, xương là các thanh, khớp là các điểm tựa và cơ cung cấp lực tác dụng; tải là trọng lượng của bộ phận cơ thể cộng với bất cứ thứ gì nó cầm.</p>
      <p>Yếu tố nào trong ba yếu tố nằm ở giữa quyết định loại đòn bẩy:</p>
      ${tbl(['class', 'arrangement', "trong cơ thể", "ngoài cơ thể"], M.CLASSES.map(c => [c.name, c.order, c.body, c.other]))}
      <p>Một cách để nhớ: <b>${M.MNEMONIC}</b>.</p>
      <p>Trong hình, mỗi đòn bẩy lần lượt bập bênh quanh điểm tựa của nó: mũi tên đỏ là lực tác dụng, mũi tên và khối màu xanh là tải. Phần lớn các đòn bẩy của cơ thể thuộc loại ba, với cơ bám gần khớp.</p>`,
    cam: { target: [ST.classes, 6.4, 0], az: 0, el: 4, dist: 52 }, lit: 'first', look: {}, scene: 'classes',
    fig: "Ba loại",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "Lợi thế cơ học", sub: "cánh tay lực chia cho cánh tay tải",
    body: `
      <p class="lede">Mỗi lực làm đòn bẩy quay với một <b>moment</b>: lực × khoảng cách vuông góc của nó đến điểm tựa. Khoảng cách đó là <b>cánh tay đòn</b> của lực: <b>cánh tay đòn của lực tác dụng</b> đối với lực tác dụng, <b>cánh tay đòn của tải</b> đối với tải. Đòn bẩy cân bằng khi hai moment bằng nhau:</p>
      <div class="eq">${tex(String.raw`\text{effort} \times \text{effort arm} = \text{load} \times \text{load arm}`)}</div>
      <p><b>Lợi thế cơ học</b> so sánh hai cánh tay đòn:</p>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{\text{effort arm}}{\text{load arm}} = \frac{\text{load}}{\text{effort}}`)}</div>
      <p>Trong hình, một điểm tựa trượt dọc một thanh ${M.BEAM.len * M.BEAM.cm} cm có tải ${M.BEAM.load} N ở một đầu:</p>
      ${tbl(["cánh tay tải (cm)", "cánh tay lực (cm)", 'MA', "lực tác dụng (N)"], FX.map(x => [f(x * M.BEAM.cm), f((M.BEAM.len - x) * M.BEAM.cm), f(M.maAt(x), 2), f(M.effortAt(x), 1)]))}
      <p>Khi MA lớn hơn 1, một lực nhỏ làm dịch chuyển một tải lớn, nhưng lực phải dịch chuyển xa hơn tải. Khi MA nhỏ hơn 1, lực tác dụng phải lớn hơn tải, nhưng tải di chuyển xa hơn và nhanh hơn điểm đặt lực: một lợi thế về <b>tốc độ và biên độ chuyển động</b>. Đòn bẩy loại hai luôn có MA lớn hơn 1, đòn bẩy loại ba luôn nhỏ hơn 1, còn đòn bẩy loại một có thể là một trong hai.</p>`,
    cam: { target: [ST.ma, 4.2, 0], az: 0, el: 8, dist: 46 }, lit: 'fulcrum', look: {}, scene: 'ma',
    fig: "Một điểm tựa trượt được",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "Loại thứ nhất: gật đầu", sub: "hộp sọ giữ thăng bằng trên đốt đội",
    body: `
      <p class="lede">Hộp sọ bập bênh trên đốt sống đầu tiên, đốt đội, tại <b>khớp chẩm–đội</b>: điểm tựa. Khối tâm của đầu nằm phía trước nó, nên trọng lượng của đầu (tải) có xu hướng làm mặt chúi xuống. Các cơ duỗi cổ kéo xuống phía sau hộp sọ (lực tác dụng) để giữ đầu lên. Điểm tựa ở giữa: đòn bẩy loại một.</p>
      <p>Với kích thước giả định nhưng thực tế: một cái đầu ${M.NECK.kg} kg có trọng lượng tác dụng cách khớp ${M.NECK.load} cm về phía trước, và các cơ duỗi tác dụng cách khớp ${M.NECK.effort} cm về phía sau.</p>
      <div class="eq">${tex(String.raw`W = mg = ${M.NECK.kg} \times ${M.G} = ${f(M.NECK_W, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`E \times ${M.NECK.effort} = ${f(M.NECK_W, 1)} \times ${M.NECK.load} \;\Rightarrow\; E = ${f(M.NECK_E, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${M.NECK.effort}}{${M.NECK.load}} = ${f(M.NECK_MA)}`)}</div>
      <p>Cơ tam đầu duỗi khuỷu là một đòn bẩy loại một khác: khớp khuỷu nằm giữa chỗ bám của cơ tam đầu vào mỏm khuỷu và tải ở bàn tay. Cánh tay đòn của lực tác dụng ngắn, nên MA của nó nhỏ hơn 1.</p>`,
    cam: { target: [ST.neck, 2.6, 0], az: 0, el: 6, dist: 44 }, lit: 'extensors', look: {}, scene: 'neck',
    fig: "Đầu trên cổ",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "Loại thứ hai: nhón gót lên", sub: "bàn chân xoay quanh phần bàn chân trước",
    body: `
      <p class="lede">Khi nhón gót, bàn chân xoay quanh <b>phần trước lòng bàn chân</b> (điểm tựa). Trọng lượng cơ thể tác dụng xuống qua cổ chân (tải), còn cơ sinh đôi và cơ dép kéo gót lên qua gân Achilles (lực tác dụng). Tải ở giữa: đòn bẩy loại hai.</p>
      <p>Với một vận động viên giả định nặng ${M.CALF.kg} kg đứng một chân, cổ chân cách phần trước lòng bàn chân ${M.CALF.load} cm và chỗ bám gân Achilles cách ${M.CALF.effort} cm về phía sau:</p>
      <div class="eq">${tex(String.raw`W = ${M.CALF.kg} \times ${M.G} = ${f(M.CALF_W)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`E \times ${M.CALF.effort} = ${f(M.CALF_W)} \times ${M.CALF.load} \;\Rightarrow\; E = ${f(M.CALF_E, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${M.CALF.effort}}{${M.CALF.load}} = ${f(M.CALF_MA, 2)}`)}</div>
      <p>Cánh tay đòn của lực tác dụng luôn dài hơn cánh tay đòn của tải, nên MA lớn hơn 1: cơ bắp chân nâng được một tải lớn hơn lực kéo của chính nó. Cái giá phải trả là quãng đường: gót phải nâng cao hơn cổ chân.</p>
      <p>Đây là mô hình sách giáo khoa đơn giản hóa; các nhà cơ sinh học cũng phân tích chuyển động này với cổ chân là điểm tựa, nhưng phiên bản thường được dạy coi nó là loại hai.</p>`,
    cam: { target: [ST.calf, 3.2, 0], az: 0, el: 8, dist: 40 }, lit: 'calfmuscle', look: {}, scene: 'calf',
    fig: "Động tác nhón gót",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "Loại thứ ba: gập cánh tay trước bằng tạ", sub: "lực lớn cho tốc độ và tầm với",
    body: `
      <p class="lede">Khuỷu tay là điểm tựa, cơ nhị đầu kéo xương quay ngay bên dưới nó (lực tác dụng) và vật nặng trong tay là tải. Lực tác dụng ở giữa: đòn bẩy loại ba, loại phổ biến nhất trong cơ thể.</p>
      <p>Với kích thước giả định, một quả tạ ${M.CURL.kg} kg cầm cách khuỷu ${M.CURL.load} cm, cơ nhị đầu bám cách khuỷu ${M.CURL.effort} cm, và cẳng tay nằm ngang:</p>
      <div class="eq">${tex(String.raw`W = ${M.CURL.kg} \times ${M.G} = ${f(M.CURL_W, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`E \times ${M.CURL.effort} = ${f(M.CURL_W, 1)} \times ${M.CURL.load} \;\Rightarrow\; E = ${f(M.CURL_E)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${M.CURL.effort}}{${M.CURL.load}} = ${f(M.CURL_MA, 3)}`)}</div>
      <p>Cơ nhị đầu kéo với lực gấp ${f(M.CURL_E / M.CURL_W, 2)} lần trọng lượng quả tạ (bỏ qua trọng lượng của chính cẳng tay). Phần lợi nằm ở hai cung trong hình: khi khuỷu gập từ ${M.CURL_ANG[0]}° đến ${M.CURL_ANG[1]}°, bàn tay đi xa gấp ${f(M.CURL_SPEED, 2)} lần chỗ bám, trong cùng thời gian, nên nó nhanh gấp ${f(M.CURL_SPEED, 2)} lần. Một sự co ngắn nhỏ của cơ trở thành một cú quét dài, nhanh của bàn tay: điều mà một cú ném hay một cú vung vợt cần.</p>
      <p>Các cánh tay đòn là khoảng cách vuông góc, nên chúng thay đổi theo góc khớp; các con số này đúng khi cẳng tay nằm ngang và cơ nhị đầu kéo thẳng đứng.</p>`,
    cam: { target: [ST.curl, 7, 0], az: 0, el: 6, dist: 58 }, lit: 'biceps', look: {}, scene: 'curl',
    fig: "Gập cánh tay trước bằng tạ",
  },
];

const pct = p => ({ text: `Bách phân vị thứ ${p} của một phân phối chiều cao giả định.`, facts: () => [['stature', `${f(M.statureAt(p), 1)} cm`], ['z', f(M.Z[p], 3)]] });
export const PLATES = {
  posbody: { text: "Tư thế giải phẫu: tư thế tham chiếu cho mọi thuật ngữ chỉ hướng và chuyển động.", facts: () => [['palms', 'forward'], ['feet', "cùng nhau, hướng ra phía trước"]] },
  dirs: { text: "Các cặp thuật ngữ chỉ hướng, đọc từ tư thế giải phẫu.", facts: () => M.DIRS.map(d => [d.pair.join(' / '), d.is]) },
  plbody: { text: "Cơ thể, chuyển động trong từng mặt phẳng một.", facts: () => M.PLANES.map(p => [p.name, p.ex]) },
  sagittal: { text: "Mặt phẳng dọc chia cơ thể thành trái và phải.", facts: () => [['axis', M.PLANES[0].axis], ['movements', M.PLANES[0].moves]] },
  frontal: { text: "Mặt phẳng trán chia cơ thể thành trước và sau.", facts: () => [['axis', M.PLANES[1].axis], ['movements', M.PLANES[1].moves]] },
  transverse: { text: "Mặt phẳng ngang chia cơ thể thành trên và dưới.", facts: () => [['axis', M.PLANES[2].axis], ['movements', M.PLANES[2].moves]] },
  axis: { text: "Trục mà chuyển động quay quanh, vuông góc với mặt phẳng của nó.", facts: () => M.PLANES.map(p => [p.name, p.axis]) },
  flexbody: { text: "Gập và duỗi, nhìn từ bên.", facts: s => { const t = M.flexAt(s); return [['joint', t.j.joint], ['movement', t.verb], ['angle', `${Math.round(Math.abs(t.ang))}°`]]; } },
  abbody: { text: "Dạng, khép, xoay và xoay vòng, nhìn từ phía trước.", facts: s => { const t = M.abductAt(s); return [['movement', t.j.name], ['now', t.verb]]; } },
  cone: { text: "Trong xoay vòng, bàn tay vẽ một vòng tròn; cánh tay quét một hình nón.", facts: () => [['combines', "gập, dạng, duỗi, khép"]] },
  otbody: { text: "Những chuyển động có tên riêng.", facts: s => { const t = M.otherAt(s); return [['movement', t.j.name], ['now', t.verb]]; } },
  sqbody: { text: "Động tác squat nhìn từ bên (các góc minh họa).", facts: s => { const t = M.squatAt(s); return [['phase', t.down ? "đi xuống (ly tâm)" : "đi lên (đồng tâm)"]]; } },
  joints: { text: "Hông, gối và cổ chân: cả ba cử động trong mặt phẳng dọc.", facts: s => { const t = M.squatAt(s); return [["gập hông", `${Math.round(t.hip)}°`], ["gập gối", `${Math.round(t.knee)}°`], ['dorsiflexion', `${Math.round(t.ankle)}°`]]; } },
  p5: pct(5), p25: pct(25), p50: pct(50), p75: pct(75), p95: pct(95),
  range: { text: "Khoảng thiết kế thông thường: từ bách phân vị thứ 5 đến thứ 95.", facts: () => [['from', `${f(M.statureAt(5), 1)} cm`], ['to', `${f(M.statureAt(95), 1)} cm`], ['fits', "90% người dùng"]] },
  ruler: { text: "Chiều cao cơ thể tính bằng cm.", facts: () => [['mean', `${M.STAT.mean} cm`], ["độ lệch chuẩn", `${M.STAT.sd} cm`]] },
  first: { text: `Loại một: ${M.CLASSES[0].order}.`, facts: () => [["trong cơ thể", M.CLASSES[0].body], ['MA', "lớn hơn hoặc nhỏ hơn 1"]] },
  second: { text: `Loại hai: ${M.CLASSES[1].order}.`, facts: () => [["trong cơ thể", M.CLASSES[1].body], ['MA', "luôn lớn hơn 1"]] },
  third: { text: `Loại ba: ${M.CLASSES[2].order}.`, facts: () => [["trong cơ thể", M.CLASSES[2].body], ['MA', "luôn nhỏ hơn 1"]] },
  beam: { text: `Một đòn bẩy ${M.BEAM.len * M.BEAM.cm} cm có tải ${M.BEAM.load} N ở một đầu.`, facts: () => [['load', `${M.BEAM.load} N`]] },
  fulcrum: { text: "Điểm tựa, trượt dọc theo thanh.", facts: s => { const x = M.fulcrumAt(M.U(s, 'ma')); return [["tay đòn của tải", `${f(x * M.BEAM.cm)} cm`], ['MA', f(M.maAt(x), 2)]]; } },
  forces: { text: "Lực cần có để cân bằng với tải.", facts: s => { const x = M.fulcrumAt(M.U(s, 'ma')); return [['load', `${M.BEAM.load} N`], ['effort', `${f(M.effortAt(x), 1)} N`]]; } },
  arms: { text: "Cánh tay đòn của lực tác dụng (đỏ) và của tải (xanh), mỗi cái tính từ điểm tựa.", facts: s => { const x = M.fulcrumAt(M.U(s, 'ma')); return [["tay đòn của lực", `${f((M.BEAM.len - x) * M.BEAM.cm)} cm`], ["tay đòn của tải", `${f(x * M.BEAM.cm)} cm`]]; } },
  skull: { text: "Cái đầu: trọng lượng của nó là tải (giả định).", facts: () => [['mass', `${M.NECK.kg} kg`], ['weight', `${f(M.NECK_W, 1)} N`]] },
  cervical: { text: "Khớp chẩm–đội, giữa hộp sọ và đốt đội: điểm tựa.", facts: () => [['class', 'first']] },
  extensors: { text: "Các cơ duỗi cổ tạo ra lực.", facts: () => [['effort', `${f(M.NECK_E, 1)} N`], ["tay đòn của lực", `${M.NECK.effort} cm`]] },
  neckforces: { text: "Lực và tải tác dụng lên đầu.", facts: () => [['effort', `${f(M.NECK_E, 1)} N`], ['load', `${f(M.NECK_W, 1)} N`]] },
  neckarms: { text: "Các cánh tay đòn của đầu.", facts: () => [["tay đòn của lực", `${M.NECK.effort} cm`], ["tay đòn của tải", `${M.NECK.load} cm`], ['MA', f(M.NECK_MA)]] },
  calffoot: { text: "Bàn chân như một đòn bẩy, xoay quanh phần trước lòng bàn chân.", facts: () => [["tay đòn của tải", `${M.CALF.load} cm`], ['class', 'second']] },
  calfmuscle: { text: "Cơ sinh đôi và cơ dép, kéo qua gân Achilles.", facts: () => [['effort', `${f(M.CALF_E, 1)} N`], ["tay đòn của lực", `${M.CALF.effort} cm`]] },
  calfforces: { text: "Lực tác dụng và tải khi nhón gót một chân (giả định).", facts: () => [['effort', `${f(M.CALF_E, 1)} N`], ['load', `${f(M.CALF_W)} N`]] },
  calfarms: { text: "Các cánh tay đòn của bàn chân.", facts: () => [["tay đòn của lực", `${M.CALF.effort} cm`], ["tay đòn của tải", `${M.CALF.load} cm`], ['MA', f(M.CALF_MA, 2)]] },
  upperarm: { text: "Cánh tay trên, và khuỷu tay: điểm tựa.", facts: s => [["góc khuỷu tay", `${Math.round(M.curlAt(M.U(s, 'curl')))}°`]] },
  forearm: { text: "Cẳng tay: đòn bẩy.", facts: () => [["tay đòn của tải", `${M.CURL.load} cm`]] },
  dumbbell: { text: "Quả tạ: tải (giả định).", facts: () => [['mass', `${M.CURL.kg} kg`], ['weight', `${f(M.CURL_W, 1)} N`]] },
  biceps: { text: "Cơ nhị đầu cánh tay: lực tác dụng, bám gần khuỷu.", facts: () => [["tay đòn của lực", `${M.CURL.effort} cm`], ['effort', `${f(M.CURL_E)} N`]] },
  curlforces: { text: "Lực và tải khi cẳng tay nằm ngang.", facts: () => [['effort', `${f(M.CURL_E)} N`], ['load', `${f(M.CURL_W, 1)} N`], ['MA', f(M.CURL_MA, 3)]] },
  paths: { text: "Các cung do bàn tay và chỗ bám của cơ nhị đầu vạch ra.", facts: () => [["bàn tay ÷ điểm bám", `${f(M.CURL_SPEED, 2)} ×`]] },
};
