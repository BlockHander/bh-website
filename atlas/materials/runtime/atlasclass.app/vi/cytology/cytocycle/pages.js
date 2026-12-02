// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Chương 6", title: "Chu kì tế bào, sự chết tế bào và ung thư", sub: "cyclin, điểm kiểm soát, nguyên phân và apoptosis",
    body: `
      <p class="lede">Một người trưởng thành tạo ra hàng triệu tế bào mới mỗi giây và mất đi số lượng tương đương. Cả hai quá trình đều được kiểm soát chặt chẽ, và ung thư là điều xảy ra khi cơ chế kiểm soát việc tạo tế bào bị hỏng.</p>
      <p>Chương này theo dõi một chu kì phân chia: các pha của nó, động cơ cyclin–Cdk thúc đẩy nó, các điểm kiểm soát có thể làm nó dừng lại, và bản thân quá trình nguyên phân. Sau đó chương chuyển sang cách tế bào tự sát có chủ đích, và cách các đột biến mở khóa chu kì cộng dồn lại thành ung thư.</p>`,
    cam: { target: [ST.clock, 0, 0], az: -8, el: 6, dist: 30 }, lit: 'cycle', look: {}, scene: 'clock',
    fig: "Chu kì tế bào như một chiếc đồng hồ",
  },
  {
    kicker: '6.1', title: "Các pha của chu kì", sub: "G1, S, G2, M",
    body: `
      <p class="lede">Một tế bào đang phân chia có hai nhiệm vụ: sao chép DNA đúng một lần, rồi chia đều các bản sao. Hai việc này diễn ra ở các pha riêng, giữa chúng có những khoảng nghỉ.</p>
      <table class="data">
        <tr><th>pha</th><th>số giờ (điển hình, tế bào người nuôi cấy)</th><th>điều xảy ra</th></tr>
        <tr><td>G1</td><td>${M.PHASES[0][1]}</td><td>sinh trưởng; quyết định phân chia</td></tr>
        <tr><td>S</td><td>${M.PHASES[1][1]}</td><td>nhân đôi DNA</td></tr>
        <tr><td>G2</td><td>${M.PHASES[2][1]}</td><td>sinh trưởng; kiểm tra bản sao</td></tr>
        <tr><td>M</td><td>${M.PHASES[3][1]}</td><td>nguyên phân và phân chia tế bào chất</td></tr>
      </table>
      <p>G1, S và G2 hợp lại là <b>gian kì</b>: ${M.HOURS - M.PHASES[3][1]} trong ${M.HOURS} giờ. Hình vẽ lượng DNA mỗi tế bào, theo đơn vị là lượng đơn bội C: 2C ở G1, tăng dần qua S, 4C ở G2 và M, rồi trở về 2C ở mỗi tế bào con. Phép đo dòng tế bào (flow cytometry) đo đúng đại lượng này, từng tế bào một, bằng một thuốc nhuộm gắn DNA.</p>
      <p>Trong một quần thể đang sinh trưởng, tỉ lệ tế bào ở một pha xấp xỉ phần của pha đó trong chu kì. <b>Chỉ số nguyên phân</b>, tỉ lệ tế bào ở pha M, xấp xỉ</p>
      <div class="eq">${tex(String.raw`\frac{${M.PHASES[3][1]}\ \text{h}}{${M.HOURS}\ \text{h}} \approx ${f(M.MITOTIC_INDEX * 100)}\%`)}</div>
      <p>Những tế bào ngừng phân chia rời G1 để vào trạng thái nghỉ, <b>G0</b>: tế bào thần kinh và tế bào cơ tim thì vĩnh viễn, tế bào gan thì cho đến khi gan bị tổn thương. Phôi sớm bỏ qua các khoảng nghỉ và chu kì chưa đầy một giờ.</p>`,
    cam: { target: [ST.clock, 0, 0], az: 0, el: 3, dist: 30 }, lit: 'dna', look: {}, scene: 'clock',
    fig: "Các pha và lượng DNA mỗi tế bào",
  },
  {
    kicker: '6.2', title: "Cyclin và Cdk", sub: "động cơ của chu kì",
    body: `
      <p class="lede">Chu kì được thúc đẩy bởi các <b>kinase phụ thuộc cyclin</b> (Cdk), là những enzyme phosphoryl hóa các protein đích. Cdk có mặt suốt thời gian nhưng tự nó không hoạt động; nó chỉ hoạt động khi gắn với một <b>cyclin</b>, và nồng độ cyclin lên xuống.</p>
      <table class="data">
        <tr><th>cyclin</th><th>đối tác</th><th>khởi động</th></tr>
        <tr><td>cyclin G1/S (cyclin E)</td><td>Cdk2</td><td>cam kết phân chia; khởi đầu pha S</td></tr>
        <tr><td>cyclin S (cyclin A)</td><td>Cdk2, Cdk1</td><td>nhân đôi DNA, chỉ một lần</td></tr>
        <tr><td>cyclin M (cyclin B)</td><td>Cdk1</td><td>nguyên phân: co xoắn, vỡ màng nhân, thoi phân bào</td></tr>
      </table>
      <p>Mỗi cyclin được tạo ra, tích lũy, rồi bị phá hủy đột ngột nhờ ubiquitin hóa và proteasome. Sự phá hủy cyclin M là mạnh nhất: <b>phức hợp thúc đẩy kì sau</b> (APC/C) gắn nhãn cho nó ở cuối kì giữa, hoạt tính Cdk1 sụp đổ, và tế bào rời nguyên phân. Quá trình không thể chạy ngược, vì cyclin đã mất.</p>
      <p>Hoạt tính Cdk còn được điều chỉnh bằng các nhóm phosphate. Một kinase hoạt hóa (CAK) thêm một phosphate; Wee1 thêm một phosphate ức chế mà Cdc25 loại bỏ. Vì Cdk1 hoạt động hoạt hóa Cdc25 và ức chế Wee1, M-Cdk bật lên cùng một lúc, như một công tắc. Các protein ức chế như p21 và p27 gắn vào và chặn các phức cyclin–Cdk.</p>
      <p>Leland Hartwell (các gen <i>cdc</i> ở nấm men), Paul Nurse (Cdk1, cdc2 ở nấm men phân hạch) và Tim Hunt (cyclin, thấy tăng rồi biến mất trong trứng nhím biển) cùng nhận giải Nobel Sinh lí học hoặc Y học năm 2001.</p>`,
    cam: { target: [ST.cyclin, 0, 0], az: 0, el: 3, dist: 30 }, lit: 'cycB', look: {}, scene: 'cyclin',
    fig: "Nồng độ cyclin qua một chu kì",
  },
  {
    kicker: '6.3', title: "Nguyên phân và các điểm kiểm soát", sub: "phân chia chính xác",
    body: `
      <p class="lede">Nguyên phân tách hai bản sao của mỗi nhiễm sắc thể. Tế bào kiểm tra trước mỗi bước không thể đảo ngược, và chờ nếu có gì sai.</p>
      <table class="data">
        <tr><th>giai đoạn</th><th>điều xảy ra</th></tr>
        <tr><td>kì đầu</td><td>nhiễm sắc thể co xoắn; hai trung thể tách ra xa nhau và mọc thoi phân bào</td></tr>
        <tr><td>kì trước giữa</td><td>màng nhân vỡ ra; các vi ống bắt giữ kinetochore</td></tr>
        <tr><td>kì giữa</td><td>mỗi cặp chromatid chị em bị kéo từ cả hai cực và xếp thành hàng ở giữa</td></tr>
        <tr><td>kì sau</td><td>cohesin bị cắt; các chromatid chị em di chuyển về hai cực đối diện</td></tr>
        <tr><td>kì cuối, phân chia tế bào chất</td><td>nhân tái lập; một vòng actin–myosin thắt tế bào làm đôi</td></tr>
      </table>
      <p>Ba <b>điểm kiểm soát</b> quan trọng nhất:</p>
      <table class="data">
        <tr><th>điểm kiểm soát</th><th>hỏi</th><th>cách nó dừng chu kì</th></tr>
        <tr><td>G1 (Start, điểm giới hạn)</td><td>có tín hiệu sinh trưởng không? DNA còn nguyên vẹn không?</td><td>Rb giữ E2F không cho bật các gen pha S cho đến khi các G1-Cdk phosphoryl hóa nó</td></tr>
        <tr><td>G2/M và trong G1</td><td>DNA có bị tổn thương không?</td><td>p53 được ổn định và tạo ra p21, chất chặn các phức cyclin–Cdk</td></tr>
        <tr><td>lắp ráp thoi phân bào</td><td>mọi kinetochore đã được gắn chưa?</td><td>Mad2 ở bất kì kinetochore chưa gắn nào ức chế APC/C</td></tr>
      </table>
      <p>Trong hình, một cặp được bắt giữ muộn. Cho đến khi kinetochore thứ hai của nó được gắn, điểm kiểm soát thoi phân bào giữ APC/C ở trạng thái tắt, nên cohesin vẫn nguyên vẹn và không có chromatid chị em nào tách ra. Chỉ một kinetochore chưa gắn là đủ. Khi tất cả đã được gắn, APC/C phá hủy securin, giải phóng <b>separase</b> để cắt cohesin, và kì sau bắt đầu ở mọi cặp cùng một lúc.</p>
      <p>Khi điểm kiểm soát hỏng, các tế bào con nhận sai số nhiễm sắc thể (lệch bội), thường gặp ở tế bào ung thư.</p>`,
    cam: { target: [ST.spindle, 0, 0], az: -8, el: 6, dist: 30 }, lit: 'chromosomes', look: {}, scene: 'spindle',
    fig: "Nguyên phân chờ nhiễm sắc thể cuối cùng",
  },
  {
    kicker: '6.4', title: "Apoptosis", sub: "sự chết tế bào theo chương trình",
    body: `
      <p class="lede">Tế bào cũng chết có chủ đích, một cách gọn gàng. Trong <b>apoptosis</b>, tế bào co lại, chất nhiễm sắc đặc lại và DNA bị cắt thành từng đoạn, tế bào vỡ thành các mảnh bọc màng, và những mảnh này bị ăn trước khi có gì rò rỉ ra ngoài. Không có viêm, khác với <b>hoại tử</b>, nơi các tế bào bị tổn thương phình lên rồi vỡ.</p>
      <p>Theo ước tính, một người trưởng thành mất ${M.APO.perDay} tế bào mỗi ngày theo cách này. Trong phát triển, apoptosis tạc các ngón tay từ bàn tay hình mái chèo và loại bỏ phần lớn các tế bào thần kinh được tạo ra lúc đầu. Ở giun <i>C. elegans</i>, đúng ${M.APO.worm.die} trong số ${big(M.APO.worm.made)} tế bào soma được tạo ra ở con lưỡng tính sẽ chết, còn lại ${M.WORM_LEFT}; Sydney Brenner, Robert Horvitz và John Sulston cùng nhận giải Nobel năm 2002 vì lần theo chúng và tìm ra các gen liên quan.</p>
      <p>Những kẻ thi hành là các <b>caspase</b>, protease được tạo ra dưới dạng procaspase không hoạt động. Các caspase khởi đầu hoạt hóa các caspase thực thi (caspase-3, -7), chúng cắt hàng trăm protein: lamin, nên nhân tan rã, và một chất ức chế để giải phóng một DNase. Mỗi caspase hoạt động hoạt hóa thêm nhiều caspase khác, nên quyết định, một khi đã đưa ra, diễn ra nhanh và trọn vẹn.</p>
      <table class="data">
        <tr><th>con đường</th><th>tác nhân kích hoạt</th><th>caspase khởi đầu</th></tr>
        <tr><td>nội sinh</td><td>tổn thương DNA, stress: Bax và Bak mở màng ngoài ti thể; cytochrome c cùng Apaf1 lắp thành apoptosome</td><td>caspase-9</td></tr>
        <tr><td>ngoại sinh</td><td>một tín hiệu chết như phối tử Fas gắn vào một thụ thể chết trên bề mặt</td><td>caspase-8</td></tr>
      </table>
      <p>Bcl-2, gen đầu tiên như vậy được tìm thấy trong một u lympho, chặn Bax và Bak nên giữ cho các tế bào bị tổn thương tiếp tục sống. Tế bào đang chết lật <b>phosphatidylserine</b> ra lớp ngoài của màng, một tín hiệu “hãy ăn tôi” cho đại thực bào.</p>`,
    cam: { target: [ST.apop, 0, 0], az: -8, el: 6, dist: 30 }, lit: 'dyingCell', look: {}, scene: 'apop',
    fig: "Một tế bào chết gọn gàng",
  },
  {
    kicker: '6.5', title: "Ung thư", sub: "nhiều lần đột biến trong một dòng tế bào",
    body: `
      <p class="lede">Ung thư là một dòng vô tính (clone) các tế bào đã thoát khỏi cơ chế kiểm soát sự phân chia và sự chết. Không một đột biến đơn lẻ nào gây ra nó: cần nhiều đột biến, tích lũy lần lượt trong cùng một dòng tế bào.</p>
      <p>Các gen bị đột biến thuộc hai loại. <b>Tiền gen ung thư</b> thúc đẩy chu kì tiến lên (Ras, Myc, cyclin D, các thụ thể yếu tố sinh trưởng); một đột biến làm một gen như vậy hoạt động quá mức, tạo thành <b>gen ung thư</b>, tác động như một đột biến tăng chức năng trội. <b>Gen ức chế khối u</b> kìm hãm chu kì hoặc sửa chữa tổn thương (Rb, p53, BRCA1); cả hai bản sao phải bị mất.</p>
      <p>Số bước thể hiện trong số liệu thống kê. Nếu cần <i>k</i> lần đột biến độc lập, mỗi lần xảy ra với một tốc độ nhỏ và ổn định, thì xác suất một tế bào có đủ <i>k</i> đột biến vào tuổi <i>t</i> tăng như <i>t</i><sup><i>k</i></sup>, nên tốc độ xuất hiện ca mới tăng như <i>t</i><sup><i>k</i>−1</sup> (Armitage và Doll, 1954). Trên các trục log–log, đó là một đường thẳng có độ dốc <i>k</i> − 1. Nhiều bệnh ung thư thường gặp tăng theo lũy thừa khoảng năm hoặc sáu của tuổi, như thể cần từ năm đến bảy lần đột biến. Với <i>k</i> = ${M.HITS.k}, khi đi từ tuổi 30 đến 60:</p>
      <div class="eq">${tex(String.raw`\left(\frac{60}{30}\right)^{${M.HITS.k} - 1} = 2^{${M.HITS.k - 1}} = ${M.RISE_30_60}\ \text{times the rate}`)}</div>
      <p>Alfred Knudson dùng cùng lập luận đó cho <b>u nguyên bào võng mạc</b> vào năm 1971. Những trẻ thừa hưởng một bản sao hỏng của gen <i>RB</i> (khoảng ${f(M.RB.heritable * 100, 0)}% số ca) chỉ cần thêm một lần đột biến ở một tế bào võng mạc, nên bị u từ nhỏ, thường ở cả hai mắt; ở các ca còn lại, cả hai lần đột biến phải xảy ra trong cùng một tế bào, và khối u chỉ ở một mắt và xuất hiện muộn hơn. Đó là <b>giả thuyết hai lần đột biến</b>, và là lí do gen ức chế khối u tác động lặn ở mức tế bào nhưng lại di truyền trong gia đình như một nguy cơ trội.</p>
      <p>Mỗi đột biến thúc đẩy giúp tế bào của nó phát triển lấn át các tế bào lân cận, nên một khối u tiến hóa theo chọn lọc tự nhiên bên trong cơ thể: đó là lí do ung thư ngày càng đa dạng hơn và kháng điều trị hơn theo thời gian.</p>`,
    cam: { target: [ST.hits, 0, 0], az: 0, el: 3, dist: 30 }, lit: 'sixHits', look: {}, scene: 'hits',
    fig: "Tỉ lệ mắc theo tuổi",
  },
];

export const PLATES = {
  cycle: { text: "Một chu kì của tế bào người nuôi cấy, vẽ thành đồng hồ 24 giờ, kim đồng hồ chạy một giờ mỗi giây.", facts: s => { const h = M.hourAt(s.c); return [['hour', f(h)], ['phase', M.phaseAtHour(h)]]; } },
  dna: { text: "DNA mỗi tế bào: 2C ở G1, nhân đôi qua S, 4C cho đến khi phân chia.", facts: s => [["DNA hiện tại", `${f(M.dnaAt(M.hourAt(s.c)), 2)} C`], ["chỉ số nguyên phân", `${f(M.MITOTIC_INDEX * 100)}%`]] },
  cycE: { text: "Cyclin G1/S tăng vào cuối G1 và buộc tế bào phải phân chia; nó biến mất sớm trong S.", facts: s => [["mức hiện tại", f(M.CYCLINS[0].at(M.hourAt(s.c)), 2)]] },
  cycA: { text: "Cyclin S tăng vào đầu S và còn lại qua G2; nó khởi động sự nhân đôi và ngăn việc lặp lại.", facts: s => [["mức hiện tại", f(M.CYCLINS[1].at(M.hourAt(s.c)), 2)]] },
  cycB: { text: "Cyclin M tích lũy qua S và G2, khởi động nguyên phân, và bị APC/C phá hủy ở kì sau.", facts: s => [["mức hiện tại", f(M.CYCLINS[2].at(M.hourAt(s.c)), 2)]] },
  nowLine: { text: "Giờ của chu kì, quét ngang qua.", facts: s => [['hour', f(M.hourAt(s.c))], ['phase', M.phaseAtHour(M.hourAt(s.c))]] },
  mcell: { text: "Tế bào kéo dài ở kì sau và bị thắt làm đôi bởi một vòng co thắt của actin và myosin II.", facts: s => [['stage', M.mitStep(s.c)]] },
  poles: { text: "Hai cực thoi phân bào, mỗi cực do một trung thể tổ chức.", facts: () => [['centrosomes', "2, nhân đôi ở S"]] },
  chromosomes: { text: "Các cặp chromatid chị em (đỏ và xanh) được cohesin giữ lại, xếp thành hàng rồi bị kéo tách ra.", facts: s => [['stage', M.mitStep(s.c)], ["số cặp được vẽ", `${M.MIT.pairs}`]] },
  fibers: { text: "Các vi ống từ hai cực đối diện gắn vào kinetochore của hai chromatid chị em: lực căng cho thấy sự gắn kết là đúng.", facts: () => [["gắn lúc", 'kinetochores']] },
  checkpoint: { text: "Chấm đen đánh dấu một kinetochore chưa gắn: nó tạo ra tín hiệu Mad2 giữ APC/C lại.", facts: s => [['anaphase', M.mitStage(s.c) >= 4 ? 'started' : 'held']] },
  dyingCell: { text: "Tế bào co lại, phồng bóng và vỡ thành các thể apoptosis, màng của nó vẫn nguyên vẹn suốt quá trình.", facts: s => [['step', M.apoStep(s.c)]] },
  mitoApo: { text: "Ti thể: Bax và Bak tạo lỗ trên màng ngoài trong con đường nội sinh.", facts: () => [["bị chặn bởi", 'Bcl-2']] },
  cytc: { text: "Cytochrome c (xanh) bình thường vận chuyển electron giữa các phức III và IV; ở trong tế bào chất, nó kích hoạt sự chết.", facts: () => [['builds', "apoptosome với Apaf1"], ['activates', 'caspase-9']] },
  macrophage: { text: "Một đại thực bào nhận ra phosphatidylserine trên các mảnh và nuốt chúng.", facts: () => [['signal', "phosphatidylserine ở ngoài"]] },
  sixHits: { text: "Nếu cần sáu lần đột biến, tốc độ tăng như tuổi lũy thừa năm: độ dốc 5 trên các trục log–log.", facts: s => { const a = M.ageAt(s.c); return [['age', `${Math.round(a)}`], ["tốc độ so với tuổi 50", `${f(M.incidence(a), 2)} ×`]]; } },
  twoHits: { text: "Nếu chỉ còn cần một lần đột biến nữa (một lần là di truyền), tốc độ tăng chậm hơn nhiều: độ dốc 1 cho hai lần đột biến.", facts: () => [['example', "u nguyên bào võng mạc di truyền"]] },
  hitCell: { text: "Một dòng tế bào tích lũy các đột biến thúc đẩy theo năm tháng.", facts: s => [["số lần đột biến đến nay", `${Math.min(M.HITS.k, Math.floor(M.HITS.k * M.phase(s.c, M.HITS.run) * 1.05))} of ${M.HITS.k}`]] },
};
