// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Chương 4", title: "Vận chuyển bằng túi", sub: "lớp áo, SNARE, Golgi và nhập bào",
    body: `
      <p class="lede">Các protein đã vào ER không bao giờ phải băng qua màng nữa. Chúng di chuyển trong các bóng màng nhỏ, gọi là túi, nảy chồi từ một ngăn và hợp nhất với ngăn kế tiếp, mang theo cả nội dung lẫn màng của mình.</p>
      <p>Hai con đường chạy xuyên qua tế bào. Con đường <b>tiết</b> (sinh tổng hợp) đi ra ngoài: ER, Golgi, rồi đến lysosome, hạt tiết hoặc bề mặt tế bào. Con đường <b>nhập bào</b> đi vào: từ bề mặt đến endosome và lysosome. Cả hai đều dựa trên cùng các bước: nảy chồi, bám đích, hợp nhất.</p>
      <p>James Rothman, Randy Schekman và Thomas Südhof cùng nhận giải Nobel Sinh lí học hoặc Y học năm 2013 vì đã làm sáng tỏ bộ máy này.</p>`,
    cam: { target: [ST.bud, 0, 0], az: -12, el: 8, dist: 25 }, lit: 'clathrin', look: {}, scene: 'bud',
    fig: "Một túi có áo đang nảy chồi",
  },
  {
    kicker: '4.1', title: "Các túi có áo", sub: "nảy chồi từ một màng",
    body: `
      <p class="lede">Một màng phẳng không tự nảy chồi. Một <b>lớp áo</b> protein lắp ráp trên mặt hướng bào tương của nó, gom đúng hàng hóa, và uốn màng thành một chồi.</p>
      <table class="data">
        <tr><th>lớp áo</th><th>con đường</th><th>được huy động bởi</th></tr>
        ${M.COATS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p><b>Clathrin</b> là một triskelion ba chân gồm ba chuỗi nặng và ba chuỗi nhẹ; các triskelion khóa vào nhau thành một cái giỏ gồm các lục giác và ngũ giác. Nó không chạm vào hàng hóa: các <b>protein tiếp hợp</b> gắn với cả clathrin lẫn đuôi của các thụ thể hàng hóa, nên lớp áo chọn thứ gì được đưa vào. Khi chồi sâu dần, <b>dynamin</b>, một GTPase, quấn quanh cổ và thắt nó đứt. Ngay sau đó, lớp áo rơi ra để túi có thể hợp nhất.</p>
      <p>Các túi rất nhỏ. Một túi rộng ${M.BUD.d} nm có diện tích màng là</p>
      <div class="eq">${tex(String.raw`4\pi r^2 = 4\pi \times ${M.BUD.d / 2}^2 \approx ${big(M.AREA80)}\ \text{nm}^2`)}</div>
      <p>và với khoảng ${M.BUD.lipidArea} nm² cho mỗi lipid ở mỗi trong hai lớp, nó mang khoảng ${big(M.LIPIDS80 / 1000)},000 lipid.</p>
      <p>Các lớp áo được các GTPase nhỏ canh thời gian. Sar1 (cho COPII) và Arf1 (cho COPI và clathrin ở Golgi) chỉ gắn vào màng ở dạng GTP; khi chúng thủy phân GTP, chúng thả ra, và lớp áo rã ra.</p>`,
    cam: { target: [ST.bud, 0, 0], az: 0, el: 6, dist: 23 }, lit: 'clathrin', look: {}, scene: 'bud',
    fig: "Một hố bọc clathrin đang bị thắt đứt",
  },
  {
    kicker: '4.2', title: "Bám đích và hợp nhất", sub: "Rab, protein neo và SNARE",
    body: `
      <p class="lede">Một túi phải hợp nhất với đúng màng và không với màng nào khác. Hai họ protein tạo nên sự khớp này.</p>
      <p><b>Các protein Rab</b>, hơn 60 loại ở người, là các GTPase đánh dấu các ngăn: Rab5 đánh dấu endosome sớm, Rab7 đánh dấu endosome muộn, Rab1 đánh dấu đường từ ER đến Golgi. Một Rab-GTP trên túi bị một <b>protein neo giữ</b> dài trên đích đúng bắt lấy, và kéo túi vào.</p>
      <p><b>Các SNARE</b> thực hiện việc hợp nhất. Một <b>v-SNARE</b> trên túi (synaptobrevin ở synapse) bắt cặp với các <b>t-SNARE</b> trên đích (syntaxin và SNAP-25). ${M.SNARE.helices} xoắn của chúng, ${M.SNARE.v} từ túi và ${M.SNARE.t} từ đích, khóa lại với nhau từ đầu mút xuống đến các màng, và năng lượng giải phóng ra ép hai lớp kép thành một. Hàng hóa tràn vào đích, và màng của túi trở thành một phần của nó.</p>
      <p>Sau đó, các SNARE nằm trong một màng thành một bó chặt. <b>NSF</b>, một ATPase, kéo chúng rời nhau để dùng lại.</p>
      <table class="data">
        <tr><th>độc tố</th><th>tác dụng</th></tr>
        ${M.TOXINS.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>
      <p>Cả hai độc tố đều là protease nhắm vào các SNARE của tế bào thần kinh: chúng ngăn các túi synapse hợp nhất, và chất dẫn truyền không bao giờ được giải phóng. Độc tố botulinum, với liều rất nhỏ, được dùng để làm giãn cơ trong y học và thẩm mĩ.</p>`,
    cam: { target: [ST.snare, 0, 0], az: -8, el: 6, dist: 24 }, lit: 'snares', look: {}, scene: 'snare',
    fig: "Một túi đang bám đích và hợp nhất",
  },
  {
    kicker: '4.3', title: "Bộ Golgi", sub: "xử lí và phân loại",
    body: `
      <p class="lede">Golgi là một chồng các túi dẹt, thường có bốn đến sáu. Vật chất đi vào ở mặt <b>cis</b>, từ ER, và rời đi ở mặt <b>trans</b>, đã được phân loại theo đích đến.</p>
      <p>Hàng hóa di chuyển qua chủ yếu bằng <b>sự trưởng thành của túi dẹt</b>: một túi dẹt cis mới hình thành từ các túi đến từ ER, rồi mỗi túi dẹt đi lên trong chồng và đổi tính chất, khi các túi COPI mang các enzyme trước đó của nó trở xuống các túi dẹt non hơn ở phía sau. Hàng hóa đi theo trong túi dẹt; các enzyme ở yên một chỗ nhờ được mang ngược lại. Đó là điều hình cho thấy.</p>
      <p>Trên đường đi, oligosaccharide gắn N mà mỗi protein nhận được ở ER được chỉnh sửa lại:</p>
      <table class="data">
        <tr><th>ở đâu</th><th>điều gì xảy ra</th></tr>
        ${M.GLYCAN.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>
      <p>Hai nhãn thực hiện việc phân loại. Các protein tan của ER mang <b>KDEL</b> ở đầu C; nếu chúng rò sang Golgi, các thụ thể KDEL gắn vào chúng và các túi COPI đưa chúng về. Các enzyme của lysosome nhận <b>mannose 6-phosphate</b> ở cis Golgi; ở mạng lưới trans Golgi, các thụ thể M6P gắn vào chúng và gửi chúng trong các túi bọc clathrin đến endosome, rồi từ đó đến lysosome. Ở <b>bệnh tế bào I</b>, enzyme gắn phosphate bị thiếu: các enzyme của lysosome bị tiết ra ngoài, và vật chất chưa tiêu hóa lấp đầy các lysosome.</p>`,
    cam: { target: [ST.golgi, 0, 0], az: -18, el: 12, dist: 24 }, lit: 'golgiCargo', look: {}, scene: 'golgi',
    fig: "Một chồng Golgi đang trưởng thành",
  },
  {
    kicker: '4.4', title: "Sự tiết", sub: "xuất bào cấu thành và điều hòa",
    body: `
      <p class="lede">Protein rời mạng lưới trans Golgi đến bề mặt tế bào theo hai con đường.</p>
      <p>Trong <b>sự tiết cấu thành</b>, mà mọi tế bào đều chạy liên tục, các túi nảy chồi từ trans Golgi và hợp nhất với màng sinh chất ngay khi đến nơi. Chúng chuyển lipid và protein màng mới, và tiết ra những thứ như collagen và các protein khác của chất nền ngoại bào. Một protein không có tín hiệu phân loại nào khác sẽ đi theo đường này theo mặc định.</p>
      <p>Trong <b>sự tiết điều hòa</b>, các tế bào chuyên hóa (tế bào nội tiết, tế bào ngoại tiết, nơron) đóng gói protein vào các <b>hạt tiết</b>, nơi hàng hóa cô đặc thành một lõi đặc. Các hạt chờ gần màng cho đến khi một tín hiệu, thường là Ca²⁺ bào tương tăng từ khoảng ${M.SEC.ca[0]} µM lên khoảng ${M.SEC.ca[1]} µM, khiến chúng hợp nhất. Một tế bào β của tuyến tụy dự trữ khoảng ${big(M.SEC.granules)} hạt insulin; đường huyết tăng kích hoạt tín hiệu Ca²⁺ giải phóng chúng.</p>
      <p>Protein có thể bị cắt trên đường đi. Proinsulin, một chuỗi, bị cắt trong các hạt thành hai chuỗi của insulin và C-peptide, được giải phóng cùng; đó là lí do xét nghiệm C-peptide đo được tuyến tụy của chính bệnh nhân tạo ra bao nhiêu insulin.</p>
      <p>Mỗi lần hợp nhất đều thêm màng của túi vào bề mặt. Một tế bào tiết mạnh sẽ phình ra không giới hạn, nên nhập bào lấy màng trở lại với cùng tốc độ.</p>`,
    cam: { target: [ST.secrete, 0, 0], az: 0, el: 6, dist: 25 }, lit: 'granules', look: {}, scene: 'secrete',
    fig: "Hai đường ra khỏi tế bào",
  },
  {
    kicker: '4.5', title: "Nhập bào và lysosome", sub: "thụ thể LDL",
    body: `
      <p class="lede">Tế bào hấp thu các đại phân tử đặc hiệu bằng <b>nhập bào qua thụ thể</b>: các thụ thể tụ lại trong các hố bọc clathrin, các hố nảy chồi vào trong, và hàng hóa được chuyển đến endosome và, thường là, lysosome.</p>
      <p>Ví dụ kinh điển là cholesterol. Nó đi trong máu ở dạng <b>lipoprotein tỉ trọng thấp</b> (LDL), các hạt rộng khoảng ${M.LDL.d} nm, mỗi hạt mang khoảng ${big(M.LDL.esters)} phân tử cholesteryl ester. Trong hình:</p>
      <table class="data">
        <tr><th>bước</th><th></th></tr>
        <tr><td>1</td><td>LDL gắn với các thụ thể LDL tụ lại trong một hố có áo</td></tr>
        <tr><td>2</td><td>hố nảy chồi vào trong thành một túi có áo và mất lớp áo</td></tr>
        <tr><td>3</td><td>túi hợp nhất với một <b>endosome sớm</b>, pH khoảng ${M.PH.earlyEndo}</td></tr>
        <tr><td>4</td><td>acid khiến LDL tách ra; các thụ thể nảy chồi và quay về bề mặt</td></tr>
        <tr><td>5</td><td>LDL đi tiếp đến một lysosome, nơi các cholesteryl ester của nó bị cắt thành cholesterol tự do</td></tr>
      </table>
      <p>Một thụ thể thực hiện một vòng đi về khoảng mỗi ${M.LDL.recycleMin} phút. Michael Brown và Joseph Goldstein tìm ra con đường này khi nghiên cứu <b>tăng cholesterol máu gia đình</b>: những bệnh nhân có thụ thể bị thiếu hoặc không thể tụ lại trong các hố có áo giữ LDL trong máu, và bị xơ vữa động mạch từ sớm. Họ nhận giải Nobel Sinh lí học hoặc Y học năm 1985.</p>
      <p><b>Lysosome</b> chứa khoảng ${M.HYDROLASES} loại hydrolase acid hoạt động tốt nhất gần pH ${M.PH.lyso}. Một ATPase kiểu V bơm H⁺ vào, giữ [H⁺] khoảng 10<sup>${f(M.PH.cytosol - M.PH.lyso)}</sup> ≈ ${big(M.H_RATIO)} lần so với bào tương. Nếu một lysosome bị rò, các enzyme của nó ít gây hại ở pH trung tính của bào tương.</p>
      <p>Nhập bào diễn ra rất tích cực. Một đại thực bào đưa vào khoảng ${M.MACRO.perMin}% màng sinh chất của nó mỗi phút, cả bề mặt trong khoảng ${f(M.WHOLE_MIN, 0)} phút, và trả lại nhanh không kém.</p>`,
    cam: { target: [ST.ldl, 0, 0], az: -8, el: 6, dist: 26 }, lit: 'ldl', look: {}, scene: 'ldl',
    fig: "LDL đi vào tế bào",
  },
];

export const PLATES = {
  pm: { text: "Màng sinh chất, nơi các hố bọc clathrin hình thành.", facts: () => [['coat', 'clathrin']] },
  budVesicle: { text: "Chồi sâu dần trên một cổ hẹp lại và bị thắt đứt thành một túi, mang các thụ thể hàng hóa (đỏ).", facts: s => [['step', M.budStep(s.c)], ['diameter', `≈ ${M.BUD.d} nm`]] },
  clathrin: { text: "Các triskelion clathrin (xanh) lắp ráp thành một cái lồng ở mặt hướng bào tương, rồi rơi ra khi túi đã tự do.", facts: () => [['triskelion', "3 chuỗi nặng + 3 chuỗi nhẹ"], ['cage', "lục giác và ngũ giác"]] },
  dynamin: { text: "Dynamin vây quanh cổ và siết nó lại, dùng GTP, cho đến khi màng đứt ra.", facts: () => [['energy', 'GTP']] },
  target: { text: "Màng đích, với các t-SNARE chỉ khớp với đúng các túi.", facts: () => [['t-SNAREs', "syntaxin, SNAP-25"]] },
  dockVesicle: { text: "Một túi vận chuyển mang hàng hóa (đỏ), bám đích rồi hợp nhất.", facts: s => [['step', M.fuseStep(s.c)]] },
  snares: { text: "Một xoắn v-SNARE (đỏ) và ba xoắn t-SNARE (xanh) khóa lại thành một bó kéo các màng lại gần nhau.", facts: () => [['helices', `${M.SNARE.v} + ${M.SNARE.t}`], ["được tháo rời bởi", "NSF, dùng ATP"]] },
  rab: { text: "Một Rab-GTP trên túi bị một protein neo giữ trên màng đích bắt lấy.", facts: () => [["Rab ở người", "hơn 60"]] },
  stack: { text: "Mỗi túi dẹt hình thành ở mặt cis, đi lên, trưởng thành, và rời đi ở mặt trans dưới dạng các túi và hạt.", facts: () => [['cisternae', "thường 4–6"]] },
  golgiCargo: { text: "Các protein tiết (đỏ) đi lên qua chồng trong túi dẹt của chúng.", facts: () => M.GLYCAN.slice(1).map(([a, b]) => [a, b]) },
  retrieval: { text: "Các túi COPI mang enzyme Golgi trở về các túi dẹt non hơn, và các protein ER thoát ra (KDEL) trở về ER.", facts: () => [['coat', 'COPI'], ["tín hiệu thu hồi về ER", 'KDEL']] },
  erExit: { text: "Các túi COPII rời các điểm thoát của ER và hợp nhất để tạo mỗi túi dẹt cis mới.", facts: () => [['coat', 'COPII'], ['GTPase', 'Sar1']] },
  cellEdge: { text: "Màng sinh chất, lớn lên sau mỗi lần hợp nhất và nhỏ lại sau mỗi lần nhập bào.", facts: () => [['balance', "xuất bào = nhập bào"]] },
  constitutive: { text: "Các túi hợp nhất khi đến nơi, không cần tín hiệu.", facts: () => [['in', "mọi tế bào"]] },
  granules: { text: "Các hạt lõi đặc chờ dưới màng, và hợp nhất với nhau khi Ca²⁺ tăng.", facts: s => [['Ca²⁺', `${M.caAt(s.c)} µM`], ["hạt của tế bào β", `≈ ${big(M.SEC.granules)}`]] },
  calcium: { text: "Tác nhân kích hoạt: Ca²⁺ đi vào qua các kênh làm mức bào tương tăng khoảng mười lần trong chốc lát.", facts: s => [["Ca²⁺ hiện tại", `${M.caAt(s.c)} µM`]] },
  ldlMembrane: { text: "Màng sinh chất, nơi các thụ thể LDL tụ lại trong các hố có áo.", facts: () => [["áo của hố", "clathrin + protein tiếp hợp AP2"]] },
  ldl: { text: "Các hạt LDL (đỏ): một lớp vỏ phospholipid, cholesterol và một protein apoB quanh lõi cholesteryl ester.", facts: s => [['step', M.ldlStep(s.c)], ['size', `≈ ${M.LDL.d} nm`], ["cholesteryl ester", `≈ ${big(M.LDL.esters)}`]] },
  ldlR: { text: "Các thụ thể LDL (xanh) đi vào, thả ra trong acid của endosome, và quay về bề mặt.", facts: () => [["vòng đi về", `≈ ${M.LDL.recycleMin} phút`]] },
  endosome: { text: "Endosome sớm, một trạm phân loại: thứ nào tách khỏi thụ thể thì đi tiếp đến lysosome; các thụ thể quay về.", facts: () => [['pH', `${M.PH.earlyEndo}`]] },
  lysosome: { text: "Lysosome, được bơm proton giữ ở trạng thái acid, nơi các đại phân tử bị tiêu hóa.", facts: () => [['pH', `${M.PH.lyso}`], ['hydrolases', `≈ ${M.HYDROLASES} loại`], ["[H⁺] so với bào tương", `${big(M.H_RATIO)} ×`]] },
};
