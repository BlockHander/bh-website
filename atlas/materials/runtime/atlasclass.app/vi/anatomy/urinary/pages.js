// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const og = k => M.ORGANS.find(o => o.key === k);
const pt = k => M.PARTS.find(p => p.key === k);
const rs = k => M.RAAS.find(r => r.key === k);
const ogNow = s => M.ORGANS[M.cycle(s, 'organs', M.ORGANS.length).k];
const ptNow = s => M.PARTS[M.cycle(s, 'nephron', M.PARTS.length).k];
const rsNow = s => M.RAAS[M.cycle(s, 'raas', M.RAAS.length).k];

export const PAGES = [
  {
    kicker: "Chương 9", title: "Thận và cân bằng dịch", sub: "lọc, tái hấp thu, nước tiểu, và các hormone giữ ổn định thể tích máu và pH",
    body: `
      <p class="lede">Thận làm sạch máu. Mỗi ngày chúng lọc khoảng ${M.FILT_L} lít dịch ra khỏi máu, lấy lại gần như toàn bộ, và thải ra một hai lít nước tiểu mang theo những thứ cơ thể không cần.</p>
      ${tbl(['organ', 'does'], M.ORGANS.map(o => [o.name, o.does]))}
      <p>Tạo nước tiểu là cách thận làm được nhiều việc hơn là chỉ loại bỏ chất thải. Thận:</p>
      <ul>${M.JOBS.map(j => `<li>${j};</li>`).join('')}</ul>
      <p>Hình làm sáng lần lượt từng cơ quan của hệ tiết niệu. Thận nằm cao ở phía sau ổ bụng, sau phúc mạc, được các xương sườn dưới bảo vệ một phần.</p>
`,
    cam: { target: [ST.organs, 5.6, 0], az: -10, el: 6, dist: 20 }, lit: 'kidneys', look: {}, scene: 'organs',
    fig: "Hệ tiết niệu",
  },
  {
    kicker: '9.1', title: "Nephron", sub: "đơn vị hoạt động của thận",
    body: `
      <p class="lede">Mỗi quả thận có khoảng một triệu <b>nephron</b>. Mỗi nephron lọc một ít máu và biến dịch lọc thành nước tiểu.</p>
      ${tbl(['part', 'does'], M.PARTS.map(p => [p.name, p.does]))}
      <p>Thận có <b>vỏ thận</b> ở ngoài, nơi có các cầu thận và ống lượn, và <b>tủy thận</b> ở trong, nơi các quai và ống góp đi sâu vào. Nhiều nephron đổ vào mỗi ống góp; các ống góp đổ vào bể thận rồi đến niệu quản.</p>
      <p>Mỗi phần của ống thận được bọc bởi các mao mạch riêng, là <b>mao mạch quanh ống thận</b>, nên bất cứ thứ gì ống thận lấy lại đều đi thẳng vào máu. Hình làm sáng lần lượt từng phần khi dịch lọc chảy qua.</p>
`,
    cam: { target: [ST.nephron - 1, 4.6, 0], az: -6, el: 6, dist: 34 }, lit: 'glom', look: {}, scene: 'nephron',
    fig: "Một nephron",
  },
  {
    kicker: '9.2', title: "Lọc", sub: "cầu thận và tốc độ lọc cầu thận",
    body: `
      <p class="lede">Việc tạo nước tiểu bắt đầu bằng một bộ lọc thô. Áp suất máu trong cầu thận đẩy nước và các chất tan nhỏ ra khỏi mao mạch vào bao cầu thận.</p>
      ${tbl(["trong máu", "vào dịch lọc?"], M.FILTERED)}
      <p>Áp suất trong cầu thận cao vì tiểu động mạch đưa máu vào (<b>đến</b>) rộng hơn tiểu động mạch đưa máu ra (<b>đi</b>). Hình cho thấy các phân tử nhỏ đi vào bao cầu thận trong khi tế bào và protein ở lại trong mao mạch; protein trong nước tiểu là dấu hiệu cầu thận bị tổn thương.</p>
      <p><b>Tốc độ lọc cầu thận</b> (GFR) là thể tích dịch lọc do hai quả thận tạo ra mỗi phút: khoảng ${M.GFR.men} mL/min ở nam và ${M.GFR.women} ở nữ. Tính theo ngày:</p>
      <p class="eq">${M.GFR.men} mL/min × ${M.MIN_DAY} min/ngày = ${M.GFR.men * M.MIN_DAY} mL ≈ ${M.FILT_L} L/ngày</p>
      <p>Con số đó gấp nhiều lần toàn bộ thể tích huyết tương của cơ thể, được lọc đi lọc lại mỗi ngày. GFR giảm là thước đo chính của suy thận.</p>
`,
    cam: { target: [ST.filter - 0.6, 5.4, 0], az: -8, el: 8, dist: 34 }, lit: 'glomF', look: {}, scene: 'filter',
    fig: "Bộ lọc",
  },
  {
    kicker: '9.3', title: "Tái hấp thu và bài tiết", sub: "lấy lại những gì cơ thể cần",
    body: `
      <p class="lede">Quá trình lọc lấy ra cả thứ có ích lẫn vô ích. Sau đó ống thận lấy lại những gì cơ thể cần (<b>tái hấp thu</b>) và thêm vào một vài thứ cơ thể muốn loại bỏ (<b>bài tiết</b>).</p>
      <ul>
        <li>Khoảng ${M.REABS}% dịch lọc được tái hấp thu, nên ${M.FILT_L} L dịch lọc trở thành khoảng ${M.URINE[0]}–${M.URINE[1]} L nước tiểu mỗi ngày.</li>
        <li><b>Ống lượn gần</b> làm phần lớn việc này: phần lớn nước và Na⁺, và hầu như toàn bộ glucose và amino acid, thường nhờ các chất vận chuyển đưa chúng đi cùng Na⁺.</li>
        <li>Các chất vận chuyển có tốc độ tối đa. Khi đường huyết rất cao, như trong bệnh đái tháo đường không điều trị, lượng glucose được lọc nhiều hơn mức có thể lấy lại, và glucose tràn vào nước tiểu.</li>
        <li><b>Bài tiết</b> đưa H⁺, K⁺, và một số thuốc và độc tố từ máu vào ống thận.</li>
      </ul>
      <p>Hình theo dõi phần dịch lọc còn lại trong ống thận ở mỗi giai đoạn (tỉ lệ minh họa) khi nước và các chất tan quay về các mao mạch quanh ống thận.</p>
`,
    cam: { target: [ST.reabs + 1.4, 4.4, 0], az: -6, el: 6, dist: 40 }, lit: 'reabsorbed', look: {}, scene: 'reabs',
    fig: "Lấy lại",
  },
  {
    kicker: '9.4', title: "ADH và nước tiểu đậm đặc", sub: "thận tiết kiệm nước như thế nào",
    body: `
      <p class="lede">Thận có thể tạo nước tiểu đậm đặc hơn máu nhiều khi thiếu nước, hoặc rất loãng khi thừa nước. Quyết định cuối cùng nằm ở ống góp.</p>
      <p>Các quai nephron làm tủy thận quanh các ống góp rất mặn, càng sâu càng mặn. Nước có rời ống để sang mô mặn đó hay không tùy thuộc vào <b>hormone chống bài niệu (ADH)</b>, được tạo ra ở vùng dưới đồi và giải phóng từ thùy sau tuyến yên:</p>
      <ul>
        <li><b>Khi mất nước:</b> máu đậm đặc hơn; vùng dưới đồi cảm nhận được và tiết ADH. ADH khiến các tế bào ống góp gắn thêm <b>aquaporin</b>, các kênh nước; nước đi ra tủy thận theo cơ chế thẩm thấu và quay về máu. Nước tiểu ít và đậm đặc.</li>
        <li><b>Khi đủ nước:</b> ít ADH, ít aquaporin; nước ở lại trong ống. Nước tiểu nhiều và loãng.</li>
      </ul>
      <p>Hình cho hai trạng thái luân phiên. Rượu cản trở việc tiết ADH, vì vậy uống rượu làm bạn đi tiểu nhiều hơn và có thể gây mất nước. Cơ thể phải tạo ít nhất khoảng 500 mL nước tiểu mỗi ngày để thải hết chất thải.</p>
`,
    cam: { target: [ST.adh, 5.0, 0], az: -6, el: 6, dist: 32 }, lit: 'aquaporins', look: {}, scene: 'adh',
    fig: "Các kênh nước",
  },
  {
    kicker: '9.5', title: "Các hormone điều hòa huyết áp", sub: "renin, angiotensin, aldosterone và ANP",
    body: `
      <p class="lede">Thận giữ huyết áp ổn định qua hàng giờ và hàng ngày bằng cách kiểm soát lượng muối và nước mà cơ thể giữ lại. Công cụ chính là một chuỗi hormone, <b>hệ renin–angiotensin–aldosterone</b>.</p>
      <ol>${M.RAAS.map(r => `<li><b>${r.name}:</b> ${r.say}.</li>`).join('')}</ol>
      <p>Hình đi theo vòng này. Đối trọng của nó là <b>peptide lợi niệu natri ở tâm nhĩ (ANP)</b>, do tâm nhĩ tiết ra khi bị căng quá mức vì thể tích máu quá nhiều: nó làm tăng GFR và chặn aldosterone và ADH, nên nhiều Na⁺ và nước thoát ra theo nước tiểu hơn và áp suất giảm.</p>
      <p>Nhiều thuốc huyết áp tác động lên chuỗi này: <b>thuốc ức chế ACE</b> chặn việc tạo angiotensin II, và <b>thuốc lợi tiểu</b> làm thận thải nhiều muối và nước hơn.</p>
`,
    cam: { target: [ST.raas, 5.6, 0], az: -6, el: 6, dist: 44 }, lit: 'ang2', look: {}, scene: 'raas',
    fig: "Vòng RAAS",
  },
  {
    kicker: '9.6', title: "Cân bằng acid–base", sub: "hệ đệm, phổi và thận",
    body: `
      <p class="lede">Quá trình chuyển hóa luôn tạo ra acid, vậy mà pH máu vẫn nằm giữa ${M.PH_RANGE[0]} và ${M.PH_RANGE[1]}. Ba tuyến phòng thủ, với ba tốc độ khác nhau, giữ nó ở đó.</p>
      <ol>
        <li><b>Hệ đệm</b> (vài giây). Hệ đệm chính trong máu là <b>hệ đệm bicarbonate</b>: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. Bicarbonate hấp thụ H⁺ thêm vào; carbonic acid trả lại H⁺ khi máu trở nên kiềm.</li>
        <li><b>Phổi</b> (vài phút): thở nhanh hơn thải bớt CO₂, tức là loại bớt acid; thở chậm lại giữ CO₂.</li>
        <li><b>Thận</b> (vài giờ đến vài ngày): thận tiết H⁺ vào nước tiểu, tái hấp thu và tạo bicarbonate. Chỉ có thận mới thực sự loại acid không bay hơi ra khỏi cơ thể.</li>
      </ol>
      <p>Ở pH bình thường, máu chứa khoảng ${M.RATIO} bicarbonate cho mỗi carbonic acid. pH phụ thuộc vào tỉ lệ đó (với pKa của carbonic acid là ${M.PKA}):</p>
      <p class="eq">pH = ${M.PKA} + log(HCO₃⁻ / H₂CO₃) = ${M.PKA} + log ${M.RATIO} ≈ ${M.phOf(M.RATIO).toFixed(2)}</p>
      <p>Hình thêm acid, làm cạn bicarbonate và làm giảm tỉ lệ cũng như pH, rồi để phổi và thận phục hồi. Dưới ${M.PH_RANGE[0]} là <b>nhiễm toan</b>; trên ${M.PH_RANGE[1]} là <b>nhiễm kiềm</b>. Ngược lại, pH nước tiểu có thể dao động từ 4.5 đến 8.0 khi thận thải acid hoặc base.</p>
`,
    cam: { target: [ST.ph, 4.4, 0], az: -6, el: 6, dist: 34 }, lit: 'bicarb', look: {}, scene: 'ph',
    fig: "Hệ đệm 20 : 1",
  },
];

const organ = k => ({ text: `${og(k).name}: ${og(k).does}.`, facts: s => [["đang được tô sáng", ogNow(s).name]] });
const part = k => ({ text: `${pt(k).name}: ${pt(k).does}.`, facts: s => [["đang được tô sáng", ptNow(s).name]] });
const step = k => ({ text: `${rs(k).name}: ${rs(k).say}.`, facts: s => [["đang được tô sáng", rsNow(s).name]] });
export const PLATES = {
  bodyU: { text: "Cơ thể, vẽ trong suốt.", facts: () => [["nước tiểu mỗi ngày", `khoảng ${M.URINE[0]}–${M.URINE[1]} L`]] },
  kidneys: organ('kidneys'), ureters: organ('ureters'), bladder: organ('bladder'), urethra: organ('urethra'),
  regions: { text: "Vỏ thận và tủy thận.", facts: () => [["nephron mỗi quả thận", "khoảng một triệu"]] },
  glom: part('glom'), capsule: part('capsule'), pct: part('pct'), loop: part('loop'), dct: part('dct'), duct: part('duct'),
  filtrateN: { text: "Dịch lọc chảy qua nephron.", facts: () => [["tạo ra mỗi ngày", `khoảng ${M.FILT_L} L`]] },
  capsuleF: { text: "Bao cầu thận.", facts: () => [['GFR', `khoảng ${M.GFR.men} mL/min (nam), ${M.GFR.women} (nữ)`]] },
  glomF: { text: "Cầu thận: các mao mạch chịu áp suất cao.", facts: () => [["tiểu động mạch đến", "rộng hơn tiểu động mạch đi"]] },
  passes: { text: "Cái gì được lọc và cái gì ở lại.", facts: () => M.FILTERED },
  tubuleR: { text: "Ống thận, nơi dịch lọc trở thành nước tiểu.", facts: () => [['reabsorbed', `khoảng ${M.REABS}%`]] },
  peritub: { text: "Các mao mạch quanh ống thận.", facts: () => [['receive', "mọi thứ được tái hấp thu"]] },
  reabsorbed: { text: "Nước và các chất tan quay về máu.", facts: () => [['glucose', "gần như toàn bộ, ở ống lượn gần"]] },
  volumeR: { text: "Phần dịch lọc còn lại trong ống thận (minh họa).", facts: () => M.SEGS.map(([n, f]) => [n, `${Math.round(f * 100)}%`]) },
  medullaU: { text: "Tủy thận, càng sâu càng mặn.", facts: () => [["được làm mặn bởi", "các quai nephron"]] },
  ductA: { text: "Một ống góp.", facts: s => [["ADH lúc này", M.adhAt(M.U(s, 'adh')) > 0.5 ? 'high' : 'low']] },
  aquaporins: { text: "Các aquaporin, được gắn vào dưới tác động của ADH.", facts: () => [['let', "nước rời ống theo cơ chế thẩm thấu"]] },
  waterA: { text: "Nước rời khỏi ống.", facts: () => [["quay về", "máu"]] },
  urineA: { text: "Nước tiểu rời khỏi ống góp.", facts: s => [['now', M.adhAt(M.U(s, 'adh')) > 0.5 ? "thể tích nhỏ, đậm đặc" : "thể tích lớn, loãng"]] },
  lowbp: step('lowbp'), renin: step('renin'), ace: step('ace'), ang2: step('ang2'), aldo: step('aldo'), upbp: step('upbp'),
  raasArrows: { text: "Vòng renin–angiotensin–aldosterone.", facts: () => [["bị đối kháng bởi", "ANP từ tim"]] },
  bicarb: { text: "Bicarbonate, base của hệ đệm.", facts: () => [["tỉ lệ bình thường", `${M.RATIO} : 1`]] },
  carbonic: { text: "Carbonic acid, acid của hệ đệm.", facts: () => [["làm từ", "CO₂ và nước (carbonic anhydrase)"]] },
  phScale: { text: "pH máu.", facts: s => [['now', M.phOf(M.ratioAt(M.U(s, 'ph'))).toFixed(2)], ['normal', `${M.PH_RANGE[0]}–${M.PH_RANGE[1]}`]] },
};
