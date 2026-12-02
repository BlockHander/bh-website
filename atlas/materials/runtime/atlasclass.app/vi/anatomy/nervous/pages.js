// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const mv = v => `${v < 0 ? '−' : '+'}${Math.abs(v)} mV`;
const pt = k => M.PARTS.find(p => p.key === k);
const rg = k => M.REGIONS.find(r => r.key === k);
const region = s => M.REGIONS[M.cycle(s, 'brain', M.REGIONS.length).k];

export const PAGES = [
  {
    kicker: "Chương 4", title: "Hệ thần kinh và các giác quan", sub: "neuron, tín hiệu, não và tủy sống, phản xạ, hệ thần kinh tự chủ và mắt",
    body: `
      <p class="lede">Hệ thần kinh là hệ điều khiển nhanh của cơ thể. Nó cảm nhận các thay đổi, quyết định ý nghĩa của chúng và ra lệnh đáp ứng, thường chỉ trong một phần nhỏ của giây.</p>
      <p>Nó gồm hai phần, được tô màu trong hình:</p>
      <ul>
        <li><b>Hệ thần kinh trung ương (CNS)</b> (màu đỏ): não và tủy sống. Nó xử lí thông tin: tiếp nhận thông tin, so với những gì đã biết và quyết định phải làm gì.</li>
        <li><b>Hệ thần kinh ngoại biên (PNS)</b> (màu xanh): mọi dây thần kinh nằm ngoài CNS, gồm ${M.NERVES.cranial} đôi dây thần kinh sọ từ não và ${M.NERVES.spinal} đôi dây thần kinh tủy từ tủy sống.</li>
      </ul>
      <p>Tín hiệu trong PNS chạy theo hai chiều. Tín hiệu <b>hướng tâm</b> (cảm giác) đi <i>vào</i> CNS từ các thụ thể; tín hiệu <b>li tâm</b> (vận động) đi <i>ra</i> từ CNS đến các cơ quan đáp ứng, tức cơ và tuyến. Phía li tâm lại chia nhỏ: hệ thần kinh <b>vận động</b> (soma) điều khiển cơ vân (theo ý muốn), còn hệ thần kinh <b>tự chủ</b> điều khiển cơ tim, cơ trơn và các tuyến (không theo ý muốn).</p>
      <p>Não có khoảng ${M.NEURONS} tỉ neuron. Chương này theo dõi một tín hiệu từ một neuron đến cả hệ thống: neuron phát xung và trao đổi với nhau thế nào, não và tủy được tổ chức ra sao, phản xạ hoạt động thế nào, hệ thần kinh tự chủ, và mắt như một ví dụ về các giác quan đặc biệt.</p>
`,
    cam: { target: [ST.divisions, 4.6, 0], az: -14, el: 8, dist: 30 }, lit: 'cns', look: {}, scene: 'divisions',
    fig: "Trung ương và ngoại biên",
  },
  {
    kicker: '4.1', title: "Neuron và tế bào thần kinh đệm", sub: "các phần của một neuron; các tế bào nâng đỡ",
    body: `
      <p class="lede">Mô thần kinh có hai loại tế bào: <b>neuron</b>, dẫn truyền tín hiệu, và <b>tế bào thần kinh đệm</b> (glia), nâng đỡ, bảo vệ và cách điện cho chúng.</p>
      ${tbl(['part', 'does'], M.PARTS.map(p => [p.name, p.does]))}
      <p>Tín hiệu luôn chạy một chiều: vào các sợi nhánh và thân tế bào, ra dọc sợi trục đến các tận cùng. Ở nơi bao myelin phủ sợi trục, tín hiệu nhảy từ một khoảng hở trong bao myelin (một <b>eo Ranvier</b>) sang eo kế tiếp. <b>Sự dẫn truyền nhảy cóc</b> này, như hình cho thấy, nhanh hơn nhiều so với dẫn truyền dọc một sợi trục trần.</p>
      ${tbl(["tế bào thần kinh đệm", 'where', 'does'], M.GLIA)}
      <p>Neuron được phân loại theo chức năng: <b>neuron cảm giác</b> dẫn tín hiệu vào từ các thụ thể, <b>neuron vận động</b> dẫn tín hiệu ra đến các cơ quan đáp ứng, và <b>neuron liên lạc</b>, nằm hoàn toàn trong CNS, nối hai loại trên. Neuron trưởng thành sống lâu nhưng hiếm khi phân chia, vì thế tổn thương ở não và tủy sống hồi phục rất kém; trong <b>bệnh xơ cứng rải rác</b>, hệ miễn dịch phá hủy bao myelin của CNS, làm tín hiệu chậm lại hoặc bị chặn.</p>
`,
    cam: { target: [ST.neuron - 0.6, 3.4, 0], az: -8, el: 10, dist: 50 }, lit: 'myelin', look: {}, scene: 'neuron',
    fig: "Các bộ phận của nơ-ron",
  },
  {
    kicker: '4.2', title: "Điện thế hoạt động", sub: "điện thế nghỉ, ngưỡng, khử cực và tái phân cực",
    body: `
      <p class="lede">Tín hiệu của neuron là tín hiệu điện: một sự đảo chiều ngắn của hiệu điện thế qua màng, do các ion đi qua các kênh tạo nên.</p>
      <ul>
        <li><b>Điện thế màng khi nghỉ</b>: lúc nghỉ, mặt trong có điện thế khoảng ${mv(M.AP.rest)} so với mặt ngoài. <b>Bơm natri–kali</b> giữ được mức đó, dùng ATP để đưa ${M.PUMP.na} Na⁺ ra ngoài cho mỗi ${M.PUMP.k} K⁺ vào trong, nên natri tập trung ở ngoài và kali ở trong, và kali rò ra ngoài qua các kênh mở.</li>
        <li><b>Ngưỡng</b>: một kích thích khử cực màng. Nếu đạt khoảng ${mv(M.AP.thresh)} (màu xanh), các kênh natri cổng điện thế mở.</li>
        <li><b>Khử cực</b>: Na⁺ ồ ạt đi vào (màu đỏ) và mặt trong đổi lên khoảng ${mv(M.AP.peak)}.</li>
        <li><b>Tái phân cực</b>: các kênh natri đóng và các kênh kali cổng điện thế mở; K⁺ đi ra (màu xanh) và hiệu điện thế giảm xuống, vượt quá mức nghỉ thành một giai đoạn ngắn <b>quá phân cực</b> trước khi màng trở lại trạng thái nghỉ.</li>
      </ul>
      <p>Điện thế hoạt động theo quy luật <b>tất cả hoặc không</b>: dưới ngưỡng thì không có gì xảy ra; trên ngưỡng thì xung luôn có cùng kích thước. Kích thích mạnh hơn cho xung dồn dập hơn, không phải xung lớn hơn. Trong <b>thời kì trơ</b>, màng không thể phát xung lại ngay, nhờ đó tín hiệu luôn đi tiến về phía trước dọc sợi trục. Trục thời gian trong hình chỉ mang tính minh họa; một xung thật kéo dài vài mili giây.</p>
`,
    cam: { target: [ST.ap, 4.6, 0], az: -6, el: 6, dist: 40 }, lit: 'trace', look: {}, scene: 'ap',
    fig: "Điện thế hoạt động",
  },
  {
    kicker: '4.2', title: "Synapse", sub: "calcium, giải phóng chất dẫn truyền thần kinh, thụ thể",
    body: `
      <p class="lede">Ở hầu hết các synapse, tín hiệu điện không thể nhảy qua khe giữa các tế bào. Nó được chuyển thành tín hiệu hóa học rồi chuyển ngược lại.</p>
      <ol>
        <li>Điện thế hoạt động đến <b>tận cùng sợi trục</b>.</li>
        <li>Các <b>kênh calcium</b> cổng điện thế mở và Ca²⁺ đi vào.</li>
        <li>Calcium làm các <b>túi synapse</b> hòa với màng và giải phóng <b>chất dẫn truyền thần kinh</b> vào <b>khe synapse</b>.</li>
        <li>Chất dẫn truyền thần kinh khuếch tán qua khe và gắn vào các <b>thụ thể</b> trên tế bào sau synapse, mở các kênh ion. Tùy theo ion, tế bào kế tiếp bị kích thích (tiến về phía ngưỡng) hoặc bị ức chế (rời xa ngưỡng).</li>
        <li>Tín hiệu kết thúc khi chất dẫn truyền thần kinh bị enzyme phân giải (acetylcholinesterase phân giải acetylcholine) hoặc được thu hồi vào tận cùng (tái hấp thu).</li>
      </ol>
      <p>Một neuron có thể nhận hàng nghìn synapse. Nó có phát xung hay không tùy thuộc vào tổng của mọi tín hiệu kích thích và ức chế đến gò sợi trục của nó.</p>
      <p>Các chất dẫn truyền thần kinh thường gặp: <b>acetylcholine</b> (ở cơ vân, và khắp hệ đối giao cảm), <b>norepinephrine</b> (hầu hết các đích giao cảm), <b>glutamate</b> (chất kích thích chính trong não), <b>GABA</b> (chất ức chế chính), <b>dopamine</b> và <b>serotonin</b>. Nhiều loại thuốc tác động ở đây, bằng cách bắt chước, chặn hoặc kéo dài tác dụng của một chất dẫn truyền thần kinh.</p>
`,
    cam: { target: [ST.synapse - 2, 3.8, 0], az: -10, el: 8, dist: 40 }, lit: 'nt', look: {}, scene: 'synapse',
    fig: "Qua khe synapse",
  },
  {
    kicker: '4.3', title: "Não và tủy sống", sub: "đại não, gian não, thân não, tiểu não; tủy sống",
    body: `
      <p class="lede">Não được chia thành các vùng, mỗi vùng giữ vai trò chính trong một số việc, dù hầu như mọi hoạt động đều dùng nhiều vùng cùng lúc. Hình làm sáng từng vùng một, phần trước của não ở bên trái.</p>
      ${tbl(['region', 'leads'], M.REGIONS.map(r => [r.name, r.does]))}
      <ul>
        <li><b>Đại não</b>, phần lớn nhất, gồm hai bán cầu nối với nhau bằng thể chai. Bề mặt của nó, <b>vỏ đại não</b>, là chất xám (thân tế bào) gấp thành các nếp cuộn (hồi) và rãnh; bên dưới là chất trắng (các sợi trục có bao myelin). Mỗi bán cầu chủ yếu cảm nhận và điều khiển nửa đối diện của cơ thể.</li>
        <li><b>Gian não</b>, ở giữa, gồm đồi thị và vùng dưới đồi.</li>
        <li><b>Thân não</b> (não giữa, cầu não, hành não) điều khiển các chức năng sống còn; tổn thương ở đây thường gây tử vong.</li>
        <li><b>Tiểu não</b> so sánh cử động dự định với cử động đã thực hiện và chỉnh lại cho đúng.</li>
      </ul>
      <p>Não và tủy sống được bảo vệ bởi xương, bởi ba lớp màng (<b>màng não</b>: màng cứng, màng nhện, màng nuôi), bởi <b>dịch não tủy</b> giúp đệm cho chúng, và bởi <b>hàng rào máu–não</b>. <b>Tủy sống</b> dẫn tín hiệu cảm giác đi lên và tín hiệu vận động đi xuống, và tự điều khiển các phản xạ. Ở tủy sống, chất xám nằm bên trong, có hình cánh bướm, và chất trắng bao quanh.</p>
`,
    cam: { target: [ST.brain + 0.8, 4.6, 0], az: -8, el: 6, dist: 44 }, lit: 'frontal', look: {}, scene: 'brain',
    fig: "Các vùng của não",
  },
  {
    kicker: '4.4', title: "Cung phản xạ", sub: "thụ thể, neuron cảm giác, trung tâm xử lí, neuron vận động, cơ quan đáp ứng",
    body: `
      <p class="lede"><b>Phản xạ</b> là một đáp ứng nhanh, tự động, không cần học trước với một kích thích. Nhiều phản xạ do riêng tủy sống xử lí, trước cả khi não biết.</p>
      <p>Mọi phản xạ đều đi theo cùng một đường gồm năm phần, gọi là <b>cung phản xạ</b>, và hình chạy phản xạ giật đầu gối (phản xạ gân bánh chè):</p>
      ${tbl(['', 'part', "trong phản xạ giật đầu gối"], M.ARC.map((a, i) => [`${i + 1}`, a, M.ARC_SAY[i]]))}
      <p>Phản xạ giật đầu gối là phản xạ <b>một synapse</b>: neuron cảm giác tiếp xúc synapse trực tiếp với neuron vận động trong tủy sống, nên đây là một trong những đáp ứng nhanh nhất của cơ thể. Hầu hết phản xạ là <b>nhiều synapse</b>, có các neuron liên lạc ở giữa: khi rụt tay khỏi bếp nóng, các neuron liên lạc làm các cơ gập co lại và đồng thời làm các cơ duỗi đối kháng giãn ra.</p>
      <p>Bác sĩ kiểm tra phản xạ vì mỗi phản xạ kiểm tra cả một mạch: thụ thể, các dây thần kinh, một đoạn nhất định của tủy sống và cơ. Một phản xạ mất hoặc quá mạnh giúp xác định chỗ bị tổn thương.</p>
`,
    cam: { target: [ST.reflex - 1, 5.6, 0], az: -6, el: 6, dist: 42 }, lit: 'sensory', look: {}, scene: 'reflex',
    fig: "Phản xạ giật đầu gối",
  },
  {
    kicker: '4.5', title: "Hệ thần kinh tự chủ", sub: "giao cảm và đối giao cảm",
    body: `
      <p class="lede">Hệ thần kinh tự chủ điều khiển các cơ quan mà không cần ý thức. Hai bộ phận của nó phần lớn đến cùng các cơ quan và đẩy chúng theo hai hướng ngược nhau.</p>
      ${tbl(M.ANS[0], M.ANS.slice(1))}
      <p>Bộ phận <b>giao cảm</b> (màu đỏ) chuẩn bị cơ thể cho hành động, “chiến hay chạy”: tim đập nhanh và bơm mạnh hơn, đường thở nở rộng, máu dồn đến các cơ vân, tiêu hóa chậm lại, và tủy thượng thận giải phóng epinephrine. Bộ phận <b>đối giao cảm</b> (màu xanh) phục hồi và tiết kiệm năng lượng, “nghỉ ngơi và tiêu hóa”: nó làm tim chậm lại qua <b>dây thần kinh phế vị</b> và đẩy nhanh tiêu hóa.</p>
      <p>Khác với hệ thần kinh vận động, chỉ dùng một neuron để đến cơ vân, các đường tự chủ dùng <b>hai</b> neuron: một neuron trước hạch từ CNS đến một hạch, và một neuron sau hạch từ hạch đến cơ quan. Hình cho hai bộ phận lần lượt tác động lên tim, với nhịp minh họa.</p>
`,
    cam: { target: [ST.ans, 5.0, 0], az: -6, el: 6, dist: 34 }, lit: 'symp', look: {}, scene: 'ans',
    fig: "Hai bộ phận, một trái tim",
  },
  {
    kicker: '4.6', title: "Các giác quan đặc biệt: mắt", sub: "điều tiết, võng mạc và các giác quan đặc biệt khác",
    body: `
      <p class="lede">Ở các giác quan đặc biệt, các thụ thể tập trung trong những cơ quan riêng ở đầu. Mắt là ví dụ rõ nhất về cách một cơ quan cảm giác biến năng lượng thành tín hiệu thần kinh.</p>
      ${tbl(['part', 'does'], M.EYE_PARTS)}
      <p>Ánh sáng bị bẻ cong (khúc xạ) bởi giác mạc rồi đến thể thủy tinh để hội tụ trên võng mạc. Ảnh bị ngược và đảo chiều; não sẽ hiểu được nó. Để nhìn vật <b>ở gần</b>, cơ thể mi co, thể thủy tinh phồng lên và bẻ cong ánh sáng nhiều hơn: đó là <b>sự điều tiết</b>. Với vật <b>ở xa</b>, thể thủy tinh dẹt lại. Hình cho một vật di chuyển lại gần và ra xa.</p>
      <p>Các tật khúc xạ thường gặp: ở <b>cận thị</b>, mắt quá dài và vật ở xa hội tụ trước võng mạc; ở <b>viễn thị</b>, mắt quá ngắn; theo tuổi, thể thủy tinh cứng lại và mắt không còn nhìn gần rõ được (<b>lão thị</b>).</p>
      ${tbl(['sense', 'receptor', 'stimulus'], M.SENSES)}
`,
    cam: { target: [ST.eye - 2, 3.4, 0], az: -10, el: 18, dist: 34 }, lit: 'lens', look: {}, scene: 'eye',
    fig: "Mắt điều tiết",
  },
];

const prt = k => ({ text: `${pt(k).name}: ${pt(k).does}.`, facts: s => [["đang được tô sáng", M.PARTS[M.cycle(s, 'neuron', M.PARTS.length).k].name]] });
const reg = k => ({ text: `${rg(k).name}: ${rg(k).does}.`, facts: s => [["đang được tô sáng", region(s).name]] });
export const PLATES = {
  bodyN: { text: "Cơ thể trong suốt để cho thấy hệ thần kinh.", facts: () => [["dây thần kinh sọ", `${M.NERVES.cranial} pairs`], ["dây thần kinh tủy", `${M.NERVES.spinal} pairs`]] },
  cns: { text: "Hệ thần kinh trung ương: não và tủy sống.", facts: () => [["neuron trong não", `khoảng ${M.NEURONS} tỉ`]] },
  pns: { text: "Hệ thần kinh ngoại biên: các dây thần kinh và hạch nằm ngoài CNS.", facts: () => [['divisions', "vận động (soma) và tự chủ"]] },
  signalsN: { text: "Tín hiệu trong PNS: tín hiệu hướng tâm (màu xanh) đi vào từ các giác quan, tín hiệu li tâm (màu đỏ) đi ra đến cơ và tuyến.", facts: () => [['afferent', 'sensory'], ['efferent', 'motor']] },
  dendrites: prt('dendrites'), soma: prt('soma'), hillock: prt('hillock'), axon: prt('axon'), myelin: prt('myelin'), terminals: prt('terminals'),
  impulse: { text: "Điện thế hoạt động nhảy từ eo này sang eo khác dọc sợi trục có myelin: dẫn truyền nhảy cóc.", facts: () => [["nhanh hơn", "dẫn truyền dọc sợi trục không có myelin"]] },
  trace: { text: "Điện thế màng tại một điểm trên sợi trục khi một điện thế hoạt động đi qua (thời gian minh họa).", facts: s => { const t = M.tAt(M.U(s, 'ap')); return [['now', `${Math.round(M.vAt(Math.min(Math.max(t, 0), M.T.span)))} mV`], ['phase', M.phaseAt(t)]]; } },
  threshold: { text: "Ngưỡng: hiệu điện thế mà tại đó các kênh natri cổng điện thế mở và chắc chắn có một xung.", facts: () => [['about', mv(M.AP.thresh)]] },
  membrane: { text: "Một mảnh màng có một kênh Na⁺ và một kênh K⁺ cổng điện thế.", facts: () => [['pump', `${M.PUMP.na} Na⁺ ra, ${M.PUMP.k} K⁺ vào, cho mỗi ATP`]] },
  ionsAP: { text: "Na⁺ đi vào khi khử cực; K⁺ đi ra khi tái phân cực.", facts: s => [['now', M.phaseAt(M.tAt(M.U(s, 'ap')))]] },
  pre: { text: "Tận cùng sợi trục trước synapse.", facts: s => [['now', M.synStep(M.U(s, 'synapse'))]] },
  post: { text: "Tế bào sau synapse: một neuron khác, một sợi cơ hoặc một tế bào tuyến.", facts: () => [['response', "bị kích thích hoặc bị ức chế"]] },
  receptors: { text: "Thụ thể: các kênh ion cổng phối tử, mở ra khi chất dẫn truyền thần kinh gắn vào.", facts: () => [['specific', "mỗi thụ thể gắn một chất dẫn truyền thần kinh"]] },
  nt: { text: "Các phân tử chất dẫn truyền thần kinh đi qua khe synapse.", facts: s => [['now', M.synStep(M.U(s, 'synapse'))]] },
  caS: { text: "Ion calcium đi vào tận cùng: tín hiệu khởi động sự giải phóng.", facts: () => [['through', "các kênh Ca²⁺ cổng điện thế"]] },
  frontal: reg('frontal'), parietal: reg('parietal'), temporal: reg('temporal'), occipital: reg('occipital'), cerebellum: reg('cerebellum'),
  thalamus: reg('thalamus'), hypothalamus: reg('hypothalamus'), midbrain: reg('midbrain'), pons: reg('pons'), medulla: reg('medulla'),
  cordB: { text: "Tủy sống rời hộp sọ qua lỗ chẩm.", facts: () => [["dây thần kinh tủy", `${M.NERVES.spinal} pairs`]] },
  legR: { text: "Chân, bị gõ ngay dưới xương bánh chè.", facts: () => [['reflex', "gân bánh chè (giật đầu gối)"]] },
  quad: { text: "Cơ tứ đầu đùi: bị căng ra bởi cú gõ, nó co lại để đáp ứng.", facts: () => [['role', 'effector']] },
  cordR: { text: "Tủy sống cắt ngang: chất xám ở trong, chất trắng ở ngoài.", facts: () => [["giật đầu gối", "một synapse (một synapse duy nhất)"]] },
  sensory: { text: "Neuron cảm giác: thân tế bào nằm trong hạch rễ lưng cạnh tủy sống.", facts: () => [["đi vào tủy", "qua rễ lưng"]] },
  motor: { text: "Neuron vận động: thân tế bào nằm trong chất xám của tủy sống.", facts: () => [["rời tủy", "qua rễ bụng"]] },
  tap: { text: "Cú gõ làm căng gân bánh chè và cơ tứ đầu đùi.", facts: () => [['stimulus', 'stretch']] },
  cnsA: { text: "Nơi các đường tự chủ bắt đầu: thân não và tủy sống đoạn cùng (đối giao cảm), tủy sống đoạn ngực và thắt lưng (giao cảm).", facts: () => [['parasympathetic', 'craniosacral'], ['sympathetic', 'thoracolumbar']] },
  heartA: { text: "Tim, được tín hiệu giao cảm làm tăng nhịp và tín hiệu đối giao cảm làm giảm nhịp (nhịp minh họa).", facts: s => [['now', M.cycle(s, 'ans', 2).k ? "đối giao cảm: chậm hơn" : "giao cảm: nhanh hơn"]] },
  symp: { text: "Một đường giao cảm: sợi trước hạch ngắn đến hạch chuỗi cạnh tủy sống, sợi sau hạch dài đến tim.", facts: () => [["sợi sau hạch giải phóng", 'norepinephrine']] },
  para: { text: "Một đường đối giao cảm: sợi trước hạch dài trong dây thần kinh phế vị đến một hạch ở tim, sợi sau hạch ngắn.", facts: () => [["cả hai sợi đều giải phóng", 'acetylcholine']] },
  eyeball: { text: "Mắt cắt ngang.", facts: () => M.EYE_PARTS.slice(0, 3) },
  retina: { text: "Võng mạc, với dây thần kinh thị giác rời khỏi nó.", facts: () => [['rods', "ánh sáng yếu, không thấy màu"], ['cones', "màu sắc và chi tiết"]] },
  lens: { text: "Thể thủy tinh đổi hình dạng để điều tiết: phồng hơn khi nhìn gần, dẹt hơn khi nhìn xa.", facts: s => [['now', M.focusAt(M.U(s, 'eye')) > 0.5 ? "gần: phồng" : "xa: dẹt"]] },
  objectE: { text: "Một vật đang di chuyển lại gần và ra xa.", facts: () => [["ảnh trên võng mạc", "ngược"]] },
  rays: { text: "Các tia sáng từ đỉnh vật, bị thể thủy tinh bẻ cong để gặp nhau trên võng mạc, ở dưới tâm.", facts: () => [['image', 'inverted']] },
};
