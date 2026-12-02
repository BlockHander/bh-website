// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Chương 3", title: "Phân loại protein", sub: "trình tự tín hiệu, lỗ nhân và ER",
    body: `
      <p class="lede">Một tế bào người tạo ra khoảng mười nghìn loại protein, hầu hết trên các ribosome trong bào tương. Mỗi protein phải đến đúng ngăn của nó, và mỗi protein mang theo địa chỉ riêng.</p>
      <p>Địa chỉ đó là một <b>trình tự tín hiệu</b>: một đoạn ngắn amino acid mà một thụ thể nhận ra. Günter Blobel tìm ra điều này ở các protein đi vào ER và nhận giải Nobel năm 1999 nhờ đó.</p>
      <p>Chương này vẽ bản đồ các ngăn, đọc các tín hiệu, và theo dõi ba kiểu đi vào: qua lỗ nhân, vào ER ngay khi protein đang được tạo ra, và vào ti thể sau khi protein đã được tạo ra.</p>`,
    cam: { target: [ST.comp, 0, 0], az: -10, el: 8, dist: 29 }, lit: 'cellComp', look: {}, scene: 'comp',
    fig: "Các ngăn của tế bào",
  },
  {
    kicker: '3.1', title: "Các ngăn", sub: "một tế bào gồm nhiều phòng",
    body: `
      <p class="lede">Tế bào nhân thực được các màng chia thành những ngăn, mỗi ngăn có bộ protein và hóa học riêng: lysosome có tính acid, ER có tính oxi hóa, bào tương có tính khử.</p>
      <p>Trong một tế bào gan (hepatocyte) khoảng ${big(M.CELL_VOL)} µm³:</p>
      <table class="data">
        <tr><th>ngăn</th><th>% thể tích</th></tr>
        ${M.VOLUME.map(([n, p]) => `<tr><td>${n}</td><td>${p}</td></tr>`).join('')}
      </table>
      <p>Nó chứa khoảng ${M.COUNTS.map(([n, k]) => `${big(k)} ${n}`).join(', ')}. Với ${M.VOLUME[1][1]}% thể tích do ${big(M.COUNTS[0][1])} ti thể chia nhau, mỗi ti thể khoảng ${f(M.MITO_VOL, 2)} µm³.</p>
      <p>Protein di chuyển giữa các ngăn theo ba cách:</p>
      <table class="data">
        <tr><th>cách</th><th>giữa</th><th>như thế nào</th></tr>
        ${M.ROUTES.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>ER, Golgi, endosome và lysosome tạo thành một <b>hệ thống nội màng</b> được nối với nhau bằng các túi (chương 4). Ti thể, lạp thể và peroxisome đứng riêng: protein của chúng đến thẳng từ bào tương.</p>`,
    cam: { target: [ST.comp, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'volumes', look: {}, scene: 'comp',
    fig: "Thể tích theo từng ngăn",
  },
  {
    kicker: '3.2', title: "Trình tự tín hiệu", sub: "những địa chỉ viết bằng amino acid",
    body: `
      <p class="lede">Một tín hiệu được đọc theo đặc tính của nó, không theo từng chữ cái chính xác: nhiều tín hiệu ER khác nhau đều hoạt động, miễn là có một đoạn gốc kị nước. Chuyển một tín hiệu sang protein khác thì protein đó đi đến nơi tín hiệu chỉ định.</p>
      <table class="data">
        <tr><th>đến</th><th>vị trí trên chuỗi</th><th>ví dụ</th><th>đó là gì</th></tr>
        ${M.SIGNALS.map(s => `<tr><td>${s.to}</td><td>${s.where}</td><td><code>${s.seq}</code></td><td>${s.what}</td></tr>`).join('')}
      </table>
      <p>Các ví dụ, theo mã một chữ cái: một trình tự tín hiệu ER; KDEL (Lys-Asp-Glu-Leu); presequence của tiểu đơn vị IV cytochrome <i>c</i> oxidase ở nấm men, với ${M.POS(M.SIGNALS[2].seq)} gốc mang điện dương và ${M.NEG(M.SIGNALS[2].seq)} gốc mang điện âm; tín hiệu định vị nhân (NLS) của kháng nguyên T lớn của virus SV40; và SKL của peroxisome.</p>
      <p>Một số tín hiệu bị cắt bỏ sau khi dùng xong (tín hiệu ER, presequence của ti thể); số khác ở lại, vì chúng phải tiếp tục hoạt động (NLS: nhân được tái lập sau mỗi lần nguyên phân và các protein của nó phải được nhập lại). Một protein không có tín hiệu thì ở lại bào tương.</p>
      <p>Sai sót gây hậu quả. Ở chứng tăng oxalat niệu nguyên phát type 1, một đột biến khiến enzyme AGT của gan có thêm tín hiệu ti thể bên cạnh tín hiệu peroxisome; nó đi đến ti thể, nơi nó không thể hoạt động.</p>`,
    cam: { target: [ST.signals, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'chains', look: {}, scene: 'signals',
    fig: "Năm tín hiệu, năm đích đến",
  },
  {
    kicker: '3.3', title: "Lỗ nhân", sub: "vận chuyển có cổng và chu trình Ran",
    body: `
      <p class="lede">Màng nhân gồm hai lớp màng, được xuyên bởi ${M.NPC.pores} <b>phức hợp lỗ nhân</b> ở một tế bào có vú điển hình. Mỗi lỗ (${M.NPC.mass} ở động vật có xương sống) được xây từ khoảng ${M.NPC.nups} loại nucleoporin xếp thành các vòng ${M.NPC.fold} lần.</p>
      <p>Phân tử nhỏ khuếch tán qua tự do. Trên khoảng ${M.NPC.free} kDa, sự khuếch tán qua lưới nucleoporin lặp FG không có cấu trúc của lỗ trở nên rất chậm, và protein cần một người hộ tống: một <b>thụ thể nhập nhân</b> (importin) gắn với NLS của hàng hóa và trượt qua lưới.</p>
      <p>Điều khiến sự nhập chỉ đi một chiều là một GTPase nhỏ, <b>Ran</b>. Nhân tố trao đổi của nó nằm trên chất nhiễm sắc, nên Ran trong nhân chủ yếu là Ran-GTP; protein hoạt hóa GTPase của nó nằm trong bào tương, nên Ran ở đó là Ran-GDP. Trong hình:</p>
      <table class="data">
        <tr><th>bước</th><th></th></tr>
        <tr><td>1</td><td>importin gắn với hàng hóa trong bào tương</td></tr>
        <tr><td>2</td><td>cặp này đi qua lỗ</td></tr>
        <tr><td>3</td><td>Ran-GTP gắn vào importin trong nhân, và hàng hóa được thả ra</td></tr>
        <tr><td>4</td><td>importin–Ran-GTP quay về bào tương</td></tr>
        <tr><td>5</td><td>GTP bị thủy phân; Ran-GDP thả importin ra, sẵn sàng cho lượt hàng tiếp theo</td></tr>
      </table>
      <p>Sự xuất chạy cùng chu trình theo chiều ngược lại: exportin chỉ gắn với hàng hóa của chúng khi có Ran-GTP, trong nhân, và thả hàng ra khi GTP bị thủy phân trong bào tương. Dù theo chiều nào, năng lượng cũng là GTP, và chiều đi do vị trí của Ran-GTP quyết định.</p>
      <p>Lưu lượng rất lớn. Một tế bào người sao chép ${f(M.HIST.genome / 1e9)} × 10<sup>9</sup> cặp base cần khoảng ${f(M.HISTONES / 1e8)} × 10<sup>8</sup> histone mới (${M.HIST.perNuc} trên mỗi ${M.HIST.bp} bp), tất cả được nhập vào trong pha S kéo dài ${M.HIST.sHours} giờ: với 3,500 lỗ, mỗi lỗ nhận khoảng ${big(M.histPerPoreMin(3500))} histone mỗi phút.</p>`,
    cam: { target: [ST.pore, 0, 0], az: -14, el: 10, dist: 26 }, lit: 'importin', look: {}, scene: 'pore',
    fig: "Nhập qua lỗ nhân",
  },
  {
    kicker: '3.4', title: "Vào ER", sub: "nhập đồng thời với dịch mã",
    body: `
      <p class="lede">Các protein dành cho ER, Golgi, lysosome, màng sinh chất hay bên ngoài tế bào đều bắt đầu theo cùng một cách: chúng được luồn vào ER khi vẫn đang được tạo ra.</p>
      <p>Khi trình tự tín hiệu ở đầu N rời khỏi ribosome, <b>hạt nhận biết tín hiệu</b> (SRP) gắn vào nó và làm dịch mã tạm dừng. SRP đưa ribosome đến <b>thụ thể SRP</b> trên màng ER, thụ thể này chuyển nó cho <b>translocon Sec61</b>, một lỗ gồm ${M.SEC61.helices} xoắn. SRP rời đi, dịch mã tiếp tục, và chuỗi dài ra thẳng qua lỗ vào xoang ER. <b>Signal peptidase</b> cắt bỏ tín hiệu.</p>
      <p>Các ribosome làm việc này khiến ER trở nên “hạt”. Một ribosome không bị định sẵn từ trước: cùng một ribosome tạo ra cả protein bào tương lẫn protein ER, tùy protein nó đang tạo có tín hiệu hay không.</p>
      <p>Protein màng cũng được tạo ra trong cùng bộ máy. Một đoạn kị nước thứ hai, trình tự <b>dừng chuyển</b>, làm việc luồn dừng lại; translocon mở sang bên và cho đoạn đó vào lớp kép, nơi nó ở lại như một xoắn xuyên màng. Các trình tự <b>neo tín hiệu</b> bên trong bắt đầu việc luồn theo cả hai hướng. Các tín hiệu bắt đầu và dừng xen kẽ đan một protein đa xuyên qua lại, nên cấu trúc xuyên màng của nó được viết sẵn trong trình tự.</p>
      <p>Trong xoang, protein mới được chaperone (BiP) cuộn gấp, nhận các cầu disulfide từ protein disulfide isomerase, và phần lớn nhận một oligosaccharide gắn N gồm 14 đường trên các asparagine trong trình tự Asn-X-Ser/Thr. Những protein cuộn sai bị đưa trở lại bào tương và bị phá hủy trong proteasome; nếu chúng chất đống, <b>đáp ứng protein không cuộn gấp</b> làm chậm dịch mã và tạo thêm chaperone.</p>`,
    cam: { target: [ST.srp, 0, 0], az: -10, el: 8, dist: 26 }, lit: 'chainER', look: {}, scene: 'srp',
    fig: "Một protein được luồn vào ER",
  },
  {
    kicker: '3.5', title: "Ti thể và peroxisome", sub: "nhập sau dịch mã",
    body: `
      <p class="lede">Ti thể giữ một bộ gen nhỏ của riêng mình, ${big(M.MITO.mtDNA)} cặp base ở người với ${M.MITO.genes} gen, nhưng nó chỉ mã hóa ${M.MITO.mtProteins} protein. Khoảng ${big(M.MITO.proteome)} protein khác được tạo ra trong bào tương rồi nhập vào: ${f(M.IMPORTED * 100, 0)}% proteome của ti thể.</p>
      <p>Chúng được nhập sau dịch mã, ở dạng chưa cuộn gấp. Các chaperone ở bào tương giữ tiền chất không cuộn gấp; <b>presequence</b> ở đầu N của nó, một xoắn lưỡng tính mang điện dương ở một mặt, được phức hợp <b>TOM</b> ở màng ngoài nhận ra. Chuỗi luồn qua TOM, rồi qua <b>TIM23</b> ở màng trong, nơi hai nguồn năng lượng kéo nó vào:</p>
      <table class="data">
        <tr><th>nguồn</th><th>tác dụng</th></tr>
        <tr><td>điện thế màng (≈ ${M.DPSI} mV, chất nền âm)</td><td>kéo presequence mang điện dương qua màng trong</td></tr>
        <tr><td>ATP, được Hsp70 trong chất nền sử dụng</td><td>kéo phần còn lại của chuỗi vào từng nấc</td></tr>
      </table>
      <p>Trong chất nền, một peptidase xử lí cắt bỏ presequence và protein cuộn gấp. Những con đường khác, qua cùng phức hợp TOM, đưa protein vào màng ngoài (bộ máy chèn thùng β), khoang gian màng hoặc màng trong.</p>
      <p><b>Peroxisome</b> nhập protein khi chúng đã cuộn gấp, thậm chí ở dạng oligomer, qua một lỗ do chính thụ thể PEX5 của chúng tạo ra. Tín hiệu của chúng là SKL ở đầu C (PTS1) hoặc PTS2 ở đầu N. Ở hội chứng Zellweger, thiếu một peroxin, các peroxisome chỉ là những vỏ rỗng, và các acid béo chuỗi rất dài tích tụ lại.</p>`,
    cam: { target: [ST.mito, 0, 0], az: -12, el: 8, dist: 26 }, lit: 'precursor', look: {}, scene: 'mito',
    fig: "Qua hai lớp màng vào chất nền",
  },
];

export const PLATES = {
  cellComp: { text: "Một tế bào được cắt mở: nhân, ER hạt quanh nó, chồng Golgi, ti thể, và các peroxisome, lysosome và endosome nhỏ.", facts: () => M.COUNTS.map(([n, k]) => [n, big(k)]) },
  volumes: { text: "Phần thể tích của một tế bào gan nằm trong mỗi ngăn, được đếm dần khi hình chạy.", facts: () => M.VOLUME.slice(0, 5).map(([n, p]) => [n, `${p}%`]) },
  destinations: { text: "Mỗi chuỗi đi đến đâu: ER, quay về ER, một ti thể, nhân, một peroxisome.", facts: () => M.SIGNALS.map(s => [s.to, s.where]) },
  chains: { text: "Năm protein với tín hiệu của chúng màu đỏ: ở đầu N, ở đầu C, hoặc bên trong chuỗi.", facts: s => { const g = M.SIGNALS[M.sigAt(s.c)]; return [['signal', g.seq], ['to', g.to], ['what', g.what]]; } },
  envelope: { text: "Hai lớp màng, lớp ngoài liên tục với ER, nối với nhau quanh mỗi lỗ.", facts: () => [["lỗ trên mỗi nhân", M.NPC.pores]] },
  npc: { text: "Các vòng và nan của nucleoporin quanh một kênh trung tâm có các đoạn lặp FG không có cấu trúc lót bên trong.", facts: () => [['mass', M.NPC.mass], ["loại nucleoporin", `≈ ${M.NPC.nups}`], ['symmetry', `${M.NPC.fold}-fold`]] },
  importin: { text: "Importin (xanh) mang hàng hóa có NLS (đỏ) qua lỗ và thả nó ra trong nhân.", facts: s => [['step', M.poreStep(s.c)]] },
  ran: { text: "Ran-GTP trong nhân kéo importin ra khỏi hàng hóa; sự thủy phân GTP trong bào tương lại giải phóng importin.", facts: () => [["GEF (tạo Ran-GTP)", "trên chất nhiễm sắc, trong nhân"], ["GAP (tạo Ran-GDP)", "trong bào tương"]] },
  erMembrane: { text: "Màng ER, liên tục với màng ngoài của nhân.", facts: () => [['lumen', "có tính oxi hóa, giàu chaperone"]] },
  translocon: { text: "Sec61: một kênh xuyên màng, bị bịt lại khi nghỉ, với một cổng bên cho các xoắn vào lớp kép.", facts: () => [['helices', `${M.SEC61.helices}`]] },
  ribosome: { text: "Một ribosome 80S đang dịch mã mRNA; nó bám vào translocon để chuỗi đi thẳng vào lỗ.", facts: () => [['subunits', "60S + 40S"]] },
  srp: { text: "SRP gắn vào tín hiệu khi nó vừa lộ ra, làm dịch mã tạm dừng, và đưa ribosome đến thụ thể của nó.", facts: s => [['step', M.erStep(s.c)]] },
  chainER: { text: "Chuỗi đang dài ra luồn qua translocon; signal peptidase cắt bỏ tín hiệu (đỏ) trong xoang.", facts: s => [['step', M.erStep(s.c)]] },
  mitoMembranes: { text: "Màng ngoài, khoang gian màng và màng trong, dương ở bên ngoài và âm ở chất nền.", facts: () => [['voltage', `≈ ${M.DPSI} mV`]] },
  tomtim: { text: "TOM (màng ngoài) và TIM23 (màng trong), xếp thẳng hàng tại một điểm tiếp xúc.", facts: () => [['TOM', "Translocase của màng ngoài"], ['TIM', "Translocase của màng trong"]] },
  precursor: { text: "Một tiền chất chưa cuộn gấp được presequence (đỏ) dẫn đường; trong chất nền, presequence bị cắt bỏ và protein cuộn gấp.", facts: s => [['step', M.mitoStep(s.c)]] },
};
