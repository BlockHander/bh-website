// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const ty = k => M.TYPES.find(t => t.key === k);
const lv = k => M.LEVELS.find(l => l.key === k);
const src = k => M.SOURCES.find(x => x.key === k);
const step = s => M.STEPS[M.stepAt(M.U(s, 'crossbridge'))].say;
const len = s => M.lenAt(M.U(s, 'sarcomere'));

export const PAGES = [
  {
    kicker: "Chương 3", title: "Cơ và vận động", sub: "ba loại cơ; cách một cơ co và làm xương chuyển động",
    body: `
      <p class="lede">Mọi chuyển động của cơ thể, từ nhịp tim đến cú chạy nước rút đến thức ăn di chuyển trong ruột, đều là mô cơ ngắn lại. Có ba loại, được cấu tạo khác nhau cho những việc khác nhau.</p>
      ${tbl(['muscle', 'cells', 'control', 'found'], M.TYPES.map(t => [t.name, t.cells, t.control, t.where]))}
      <p>Cơ <b>có vân</b> (cơ vân và cơ tim) trông như có sọc dưới kính hiển vi vì các protein co được xếp thành những đơn vị lặp lại. Cơ <b>trơn</b> có cùng các protein nhưng sắp xếp kém đều hơn, nên không có sọc; nó co chậm hơn và có thể giữ trạng thái co rất lâu.</p>
      <p>Các tế bào cơ tim được nối đầu với đầu bằng các <b>đĩa xen kẽ</b>, truyền tín hiệu điện thẳng từ tế bào này sang tế bào kia, nên tim co như một khối. Cơ trơn ở ruột tự co thành từng đợt sóng.</p>
      <p>Cơ thể có hơn ${M.MUSCLES} cơ vân. Ngoài việc làm bộ xương chuyển động, chúng giữ tư thế, canh giữ các lỗ mở (các cơ thắt) và tạo ra phần lớn nhiệt của cơ thể: run rẩy là cơ vân co để sưởi ấm cơ thể.</p>`,
    cam: { target: [ST.types, 2.0, 0], az: -10, el: 20, dist: 64 }, lit: 'skeletal', look: {}, scene: 'types',
    fig: "Ba loại cơ",
  },
  {
    kicker: '3.1', title: "Bên trong một cơ vân", sub: "cơ, bó cơ, sợi cơ, tơ cơ, đơn vị co cơ",
    body: `
      <p class="lede">Một cơ vân là những bó nằm trong những bó, mỗi bó được bọc bởi một lớp mô liên kết riêng, cho đến các sợi protein thực hiện việc kéo.</p>
      ${tbl(['level', "nó là gì"], M.LEVELS.map(l => [l.name, l.is]))}
      <p>Các lớp bọc mô liên kết (màng quanh sợi cơ bao quanh mỗi sợi, màng quanh bó cơ bao quanh mỗi bó, màng ngoài cơ bao quanh cả cơ) hợp lại ở hai đầu thành <b>gân</b>, gắn cơ vào xương. Cơ kéo gân của nó; cơ không bao giờ đẩy được.</p>
      <p><b>Sợi cơ</b> là một tế bào rất dài, hình thành khi nhiều tế bào phôi hợp nhất, đó là lí do nó có nhiều nhân. Màng tế bào của nó là <b>màng sinh chất sợi cơ (sarcolemma)</b>; các nếp gấp của màng, các <b>ống ngang (ống T)</b>, đưa tín hiệu điện sâu vào trong sợi cơ. Quấn quanh mỗi tơ cơ là <b>lưới cơ tương</b>, nơi dự trữ ion calcium.</p>
      <p>Mỗi <b>tơ cơ</b> là một chuỗi các <b>đơn vị co cơ</b> nối đầu với đầu. Đơn vị co cơ là nơi sự co xảy ra, và trang tiếp theo mở một đơn vị ra.</p>`,
    cam: { target: [ST.hierarchy, 2.2, 0], az: -10, el: 16, dist: 84 }, lit: 'fiber', look: {}, scene: 'hierarchy',
    fig: "Từ cơ đến đơn vị co cơ",
  },
  {
    kicker: '3.2', title: "Sợi trượt", sub: "actin, myosin và các đới của đơn vị co cơ",
    body: `
      <p class="lede">Một đơn vị co cơ ngắn lại mà không có sợi nào của nó ngắn đi. Các sợi mảnh trượt qua các sợi dày, kéo hai đầu của đơn vị co cơ lại gần nhau.</p>
      <ul>
        <li><b>Sợi mảnh</b> (đỏ) chủ yếu là <b>actin</b>, bám vào các <b>đĩa Z</b> ở mỗi đầu của đơn vị co cơ.</li>
        <li><b>Sợi dày</b> (xanh) là <b>myosin</b>, được giữ ở giữa bởi <b>đường M</b>. Mỗi phân tử myosin có một đầu có thể nắm lấy actin.</li>
      </ul>
      <p>Sự chồng lên nhau tạo ra các sọc. <b>Đới A</b> là chiều dài của các sợi dày; <b>đới I</b>, ở hai bên một đĩa Z, chỉ có sợi mảnh; <b>vùng H</b>, ở giữa đới A, chỉ có sợi dày.</p>
      <p>Trong hình, khi các đầu myosin kéo các sợi mảnh về phía đường M, các đĩa Z xích lại gần nhau. Hãy nhìn các đới: <b>đới A giữ nguyên chiều dài</b> (các sợi dày không đổi), còn <b>đới I và vùng H nhỏ lại</b>, vùng H mất hẳn khi co tối đa. Quan sát đó, được thực hiện vào năm 1954, là bằng chứng cho mô hình sợi trượt.</p>
      <p>Mọi đơn vị co cơ dọc theo mọi tơ cơ đều ngắn lại cùng lúc, nên cả sợi cơ ngắn lại.</p>`,
    cam: { target: [ST.sarcomere, 3.6, 0], az: -8, el: 10, dist: 38 }, lit: 'thin', look: {}, scene: 'sarcomere',
    fig: "Một đơn vị co cơ đang ngắn lại",
  },
  {
    kicker: '3.2', title: "Từ dây thần kinh đến cầu nối ngang", sub: "khớp thần kinh–cơ, calcium và chu trình cầu nối ngang",
    body: `
      <p class="lede">Một cơ vân chỉ co khi một neuron vận động ra lệnh, và mệnh lệnh đó phải được chuyển thành một sự kiện hóa học ở các sợi.</p>
      <ol>
        <li>Ở <b>khớp thần kinh–cơ</b>, neuron vận động giải phóng <b>acetylcholine (ACh)</b>, gắn vào các thụ thể trên màng sinh chất sợi cơ.</li>
        <li>Điều đó khởi phát một điện thế hoạt động trong sợi cơ, chạy dọc màng sinh chất và xuống các ống T.</li>
        <li>Lưới cơ tương giải phóng <b>ion calcium (Ca²⁺)</b> vào giữa các sợi.</li>
        <li>Calcium gắn vào <b>troponin</b>, làm <b>tropomyosin</b> dời khỏi các vị trí gắn trên actin.</li>
        <li>Các đầu myosin gắn vào actin và kéo, theo chu trình mà hình chạy.</li>
      </ol>
      ${tbl(["chu trình cầu nối ngang", ''], M.STEPS.map((x, i) => [`${i + 1}`, x.say]))}
      <p>ATP cần để <i>nhả</i> đầu myosin, không chỉ để cung cấp lực cho nó. Sau khi chết, ATP cạn và các đầu myosin vẫn khóa chặt vào actin: đó là sự cứng đờ của <b>co cứng tử thi</b>.</p>
      <p>Sự co kết thúc khi dây thần kinh ngừng phát xung: acetylcholinesterase phân hủy ACh, calcium được bơm trở lại lưới cơ tương (cũng dùng ATP), và tropomyosin lại che các vị trí gắn.</p>`,
    cam: { target: [ST.crossbridge, 3.0, 0], az: -8, el: 8, dist: 46 }, lit: 'myosin', look: {}, scene: 'crossbridge',
    fig: "Chu trình cầu nối ngang",
  },
  {
    kicker: '3.3', title: "Co đơn lẻ, co tổng hợp và co cứng", sub: "cơ điều chỉnh lực của nó như thế nào; các đơn vị vận động",
    body: `
      <p class="lede">Một điện thế hoạt động trong sợi cơ gây ra một <b>co giật cơ</b> (twitch): một cú kéo ngắn, tăng rồi giảm trong một phần nhỏ của giây. Các cử động mượt và mạnh đến từ việc chồng nhiều co giật lên nhau và huy động thêm sợi cơ.</p>
      <p>Hình cho thấy một đường cong minh họa về lực căng của cơ trong khoảng thời gian ngắn, khi các kích thích (màu xanh) đến ngày càng dồn dập:</p>
      <ul>
        <li><b>Co giật đơn</b>: mỗi co giật có một <b>thời kì tiềm tàng</b> ngắn (các bước ở trang trước), một <b>pha co</b> và một <b>pha giãn</b>. Các kích thích cách xa nhau cho các co giật riêng rẽ.</li>
        <li><b>Cộng gộp sóng</b>: kích thích thứ hai đến trước khi sợi cơ kịp giãn sẽ cộng thêm vào kích thích đầu, nên lực căng tăng cao hơn, vì calcium chưa được thu hồi hết.</li>
        <li><b>Co cứng</b> (tetanus): các kích thích nhanh đến mức sợi cơ không bao giờ giãn; lực căng tăng lên mức tối đa ổn định và mượt. Hầu như mọi cử động có ý thức đều là một cơn co cứng ngắn.</li>
      </ul>
      <p>Một <b>đơn vị vận động</b> gồm một neuron vận động và tất cả các sợi cơ mà nó điều khiển. Các cơ làm cử động tinh (mắt, ngón tay) có đơn vị vận động nhỏ, chỉ vài sợi cơ; các cơ lớn giữ tư thế có đơn vị gồm hàng trăm hoặc hàng nghìn sợi. Để kéo mạnh hơn, hệ thần kinh <b>huy động</b> thêm các đơn vị vận động và các đơn vị lớn hơn.</p>
      <p>Ngay cả khi nghỉ, một vài đơn vị luôn hoạt động, làm cho cơ hơi săn chắc: đó là <b>trương lực cơ</b>.</p>
`,
    cam: { target: [ST.twitch, 3.0, 0], az: -6, el: 6, dist: 52 }, lit: 'tension', look: {}, scene: 'twitch',
    fig: "Co giật, cộng gộp, co cứng",
  },
  {
    kicker: '3.4', title: "Năng lượng cho sự co cơ", sub: "creatine phosphate, đường phân, hô hấp hiếu khí; sự mỏi cơ",
    body: `
      <p class="lede">Cơ đang làm việc dùng ATP rất nhanh, mà một sợi cơ chỉ chứa đủ ATP cho vài giây. Nó duy trì hoạt động bằng cách chuyển đổi giữa ba cách tạo thêm ATP.</p>
      ${tbl(['source', 'lasts'], M.SOURCES.map(x => [x.name, x.lasts]))}
      <ul>
        <li><b>Creatine phosphate</b> chuyển gốc phosphate của nó thẳng cho ADP: cách bổ sung nhanh nhất, cạn sau một đoạn chạy nước rút ngắn.</li>
        <li><b>Đường phân kị khí</b> tách glucose mà không cần oxygen, cho ${M.ATP_PER_GLUCOSE.anaerobic} ATP mỗi glucose và <b>lactate</b> (acid lactic). Cách này nhanh nhưng lãng phí.</li>
        <li><b>Hô hấp hiếu khí</b> trong ti thể dùng oxygen để oxi hóa hoàn toàn glucose và acid béo, cho khoảng ${M.ATP_PER_GLUCOSE.aerobic} ATP mỗi glucose. Nó chậm khởi động nhưng cung cấp gần như toàn bộ năng lượng cho nỗ lực kéo dài.</li>
      </ul>
      <p>Hình cho thấy dạng minh họa trong hai phút làm việc gắng sức: mỗi nguồn đạt đỉnh rồi nhường chỗ cho nguồn tiếp theo. Sau nỗ lực, cơ thể vẫn thở mạnh để phục hồi oxygen và creatine phosphate và để thải lactate (lượng oxygen tiêu thụ vượt mức sau vận động, trước đây gọi là nợ oxygen).</p>
      <p>Các sợi cơ khác nhau. Sợi <b>oxi hóa chậm</b> (màu đỏ, nhờ myoglobin và nhiều mao mạch) hoạt động hiếu khí và chống mỏi tốt: giữ tư thế, chạy đường dài. Sợi <b>đường phân nhanh</b> (màu nhạt) co mạnh và nhanh nhưng chóng mỏi: chạy nước rút, nâng tạ.</p>
`,
    cam: { target: [ST.energy, 2.4, 0], az: -6, el: 6, dist: 52 }, lit: 'cp', look: {}, scene: 'energy',
    fig: "ATP đến từ đâu",
  },
  {
    kicker: '3.5', title: "Cơ làm xương chuyển động", sub: "đòn bẩy, điểm bám đầu và điểm bám cuối, cơ đối kháng",
    body: `
      <p class="lede">Một cơ làm xương chuyển động bằng cách kéo xương qua một khớp. Xương là đòn bẩy, khớp là điểm tựa của nó.</p>
      <p>Mỗi cơ có một <b>điểm bám đầu</b> (origin), chỗ bám vào xương đứng yên, và một <b>điểm bám cuối</b> (insertion) trên xương chuyển động. Cơ nhị đầu cánh tay bắt đầu ở xương bả vai và bám tận vào xương quay, ngay dưới khuỷu tay.</p>
      ${tbl(['lever', 'arrangement', 'example'], M.LEVERS.map(l => [l.cls, l.order, l.ex]))}
      <p>Cẳng tay trong hình là một <b>đòn bẩy loại ba</b>: lực tác dụng (cơ nhị đầu, màu đỏ) nằm giữa điểm tựa (khuỷu tay) và vật nặng (màu xanh). Với số liệu giả định, cơ nhị đầu bám cách khuỷu tay ${M.ARM.effort} cm và một vật nặng ${M.ARM.kg} kg được giữ cách đó ${M.ARM.load} cm. Cân bằng các moment, lực × ${M.ARM.effort} = tải × ${M.ARM.load}, nên cơ nhị đầu phải kéo với lực gấp ${M.ARM.load / M.ARM.effort} lần trọng lượng vật: ${Math.round(M.LOAD_N)} N × ${M.ARM.load / M.ARM.effort} = ${Math.round(M.EFFORT_N)} N, khi cánh tay nằm ngang.</p>
      <p>Đó là một thiệt về lực (${M.ARM.effort}/${M.ARM.load} = ${M.MA}), nhưng đổi lại được tốc độ và tầm với: cơ chỉ ngắn lại một chút là bàn tay đã vung đi rất xa.</p>
      <p>Các cơ làm việc theo từng cặp đối kháng. Cơ thực hiện cử động là <b>cơ chủ vận</b> (cơ chính); cơ làm cử động ngược lại là <b>cơ đối kháng</b>, và nó giãn ra. Khi gập khuỷu tay, cơ nhị đầu là cơ chủ vận và cơ tam đầu là cơ đối kháng; khi duỗi tay, vai trò đổi cho nhau. <b>Cơ hiệp đồng</b> giúp cơ chủ vận.</p>
`,
    cam: { target: [ST.lever + 1, 5.4, 0], az: -6, el: 6, dist: 34 }, lit: 'biceps', look: {}, scene: 'lever',
    fig: "Cẳng tay như một đòn bẩy",
  },
];

const tissue = k => ({ text: `Cơ ${ty(k).name}: ${ty(k).cells}.`, facts: () => [['control', ty(k).control], ['found', ty(k).where]] });
const level = k => ({ text: `${lv(k).name}: ${lv(k).is}.`, facts: s => [["đang được tô sáng", M.LEVELS[M.cycle(s, 'hierarchy', M.LEVELS.length).k].name]] });
const source = k => ({ text: `${src(k).name}: kéo dài ${src(k).lasts}.`, facts: s => { const t = M.SPAN * M.U(s, 'energy'); return [['time', `${Math.round(t)} s`], ["tỉ lệ hiện tại", `${Math.round(100 * src(k).f(t))}% so với đỉnh`]]; } });
export const PLATES = {
  skeletal: tissue('skeletal'), cardiac: tissue('cardiac'), smooth: tissue('smooth'),
  muscle: level('muscle'), fascicle: level('fascicle'), fiber: level('fiber'), myofibril: level('myofibril'), sarcomere: level('sarcomere'),
  zdisc: { text: "Vạch Z: ranh giới của đơn vị co cơ. Chúng tiến lại gần nhau khi đơn vị co cơ ngắn lại.", facts: s => [['sarcomere', `${len(s).toFixed(2)} (đơn vị minh họa)`]] },
  thick: { text: "Sợi dày: myosin, được giữ cố định nhờ đường M. Chiều dài của chúng là băng A, không bao giờ thay đổi.", facts: () => [["Băng A", `${M.SARC.thick} (đơn vị minh họa)`]] },
  thin: { text: "Sợi mảnh: actin, bám vào các vạch Z, trượt về phía đường M.", facts: s => { const b = M.bands(len(s)); return [["Băng I", b.I.toFixed(2)], ["Vùng H", b.H.toFixed(2)]]; } },
  actin: { text: "Sợi mảnh: các hạt actin có vị trí gắn cho myosin.", facts: s => [['now', step(s)]] },
  tropomyosin: { text: "Tropomyosin phủ lên các vị trí gắn; troponin, gắn với nó, làm nó dịch chuyển khi calcium gắn vào.", facts: () => [["dời đi", "Ca²⁺ gắn vào troponin"]] },
  myosin: { text: "Một đầu myosin trên sợi dày: nó gắn vào actin, xoay, nhả ra, rồi lên cò lại.", facts: s => [['now', step(s)]] },
  ions: { text: "Ion calcium từ lưới cơ tương khởi động chu trình; ATP giúp mỗi đầu nhả ra và lên cò lại.", facts: () => [["khi không có ATP", "các đầu vẫn gắn chặt: co cứng tử thi"]] },
  tension: { text: "Lực căng trong cơ (minh họa): co giật, rồi cộng gộp, rồi co cứng.", facts: s => { const t = M.U(s, 'twitch'); return [['time', `${t.toFixed(2)} s`], ['now', M.phaseAt(t)]]; } },
  stimuli: { text: "Mỗi vạch là một điện thế hoạt động đến cơ.", facts: () => [['stimuli', `${M.STIM.length} trong giây đó`]] },
  atp: source('atp'), cp: source('cp'), glyco: source('glyco'), aero: source('aero'),
  now: { text: "Nỗ lực đã kéo dài bao lâu.", facts: s => [['time', `${Math.round(M.SPAN * M.U(s, 'energy'))} s`]] },
  humerus: { text: "Cánh tay trên, nơi cơ nhị đầu bắt đầu (ở xương bả vai, phía trên).", facts: () => [['bone', 'humerus']] },
  fulcrum: { text: "Khuỷu tay: điểm tựa mà cẳng tay xoay quanh.", facts: () => [['joint', 'hinge']] },
  forearm: { text: "Cẳng tay: một đòn bẩy loại ba.", facts: () => [["tay đòn của lực", `${M.ARM.effort} cm`], ["tay đòn của tải", `${M.ARM.load} cm`], ["lợi thế cơ học", `${M.MA}`]] },
  load: { text: `Một vật nặng ${M.ARM.kg} kg cầm trong tay (giả định).`, facts: () => [['weight', `${Math.round(M.LOAD_N)} N`]] },
  biceps: { text: "Cơ nhị đầu cánh tay, cơ chủ vận của động tác gập khuỷu. Điểm bám của nó gần điểm tựa, nên nó phải kéo mạnh hơn nhiều so với trọng lượng của vật.", facts: () => [["lực cần thiết", `${Math.round(M.EFFORT_N)} N, cánh tay nằm ngang`], ['antagonist', "cơ tam đầu cánh tay"]] },
};
