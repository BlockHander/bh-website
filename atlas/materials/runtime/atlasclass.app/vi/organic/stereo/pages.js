// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const a1 = M.observed(1), a50 = M.observed(0.5);

export const PAGES = [
  {
    kicker: "Chương 4", title: "Lập thể", sub: "phân tử và ảnh qua gương của nó",
    body: `
      <p class="lede">Hai bàn tay của bạn là ảnh qua gương của nhau, và không cách xoay nào làm bàn tay trái vừa với găng tay phải. Nhiều phân tử cũng vậy: cùng nguyên tử, cùng liên kết, mà vẫn là hai hợp chất khác nhau.</p>
      <p>Hình cho thấy bromoclorofluorometan, CHFClBr, và hình phản chiếu của nó. Phân tử bên phải quay liên tục; ở không góc nào nó trùng khớp với phân tử bên trái.</p>
      <p>Những cặp như vậy có mùi và vị khác nhau, và tác dụng khác nhau khi là thuốc, vì các enzim và thụ thể mà chúng gặp cũng bất đối. Chương này nói về tính bất đối và các tâm lập thể, gọi tên chúng là R hay S, hoạt tính quang học, các phân tử có hai tâm lập thể (đồng phân không đối quang và hợp chất meso), và đồng phân cis–trans của anken.</p>`,
    cam: { target: [ST.mirror, 0, 0], az: 0, el: 10, dist: 30 }, lit: 'right', look: {}, scene: 'mirror',
    fig: "CHFClBr và ảnh qua gương của nó",
  },
  {
    kicker: '4.1', title: "Tính bất đối", sub: "ảnh qua gương không chồng khít được",
    body: `
      <p class="lede">Một phân tử là <b>bất đối</b> (chiral) nếu nó không thể chồng khít lên ảnh qua gương của nó. Hai dạng đối gương đó là các <b>đối quang</b> (enantiomer).</p>
      <p>Nguyên nhân thường gặp là một <b>tâm lập thể</b> (tâm bất đối): một cacbon sp³ liên kết với bốn nhóm khác nhau. Cacbon của CHFClBr có H, F, Cl và Br. Đổi chỗ hai nhóm bất kì và bạn được đối quang.</p>
      <p>Một phân tử có <b>mặt phẳng gương</b> (mặt phẳng cắt nó thành hai nửa là ảnh phản chiếu của nhau) là <b>không bất đối</b>, chồng khít được lên ảnh của nó. CH<sub>2</sub>ClBr có hai H giống hệt nhau, nên mặt phẳng đi qua C, Cl và Br là mặt phẳng gương: một hợp chất, không có đối quang.</p>
      <p>Các đối quang có nhiệt độ sôi, nhiệt độ nóng chảy, khối lượng riêng và độ tan trong các dung môi thông thường giống hệt nhau. Chúng chỉ khác nhau ở cách tương tác với những thứ bất đối khác: ánh sáng phân cực phẳng (4.3), và các phân tử bất đối như enzim. (R)-Cacvon có mùi bạc hà lục, (S)-cacvon có mùi caraway.</p>
      <p><b>Tìm các tâm lập thể.</b> Hãy tìm các cacbon sp³ có bốn nhóm khác nhau. CH<sub>2</sub>, CH<sub>3</sub> và các cacbon sp² không bao giờ là tâm lập thể. So sánh cả nhóm, không chỉ nguyên tử đầu tiên: trong butan-2-ol, C2 mang H, OH, CH<sub>3</sub> và CH<sub>2</sub>CH<sub>3</sub>, bốn nhóm khác nhau.</p>`,
    cam: { target: [ST.mirror, 0, 0], az: 0, el: 10, dist: 28 }, lit: 'plane', look: {}, scene: 'mirror',
    fig: "Các đối quang của CHFClBr",
  },
  {
    kicker: '4.2', title: "Gọi tên các tâm lập thể: R và S", sub: "các quy tắc Cahn–Ingold–Prelog",
    body: `
      <p class="lede">Mỗi tâm lập thể được gán nhãn <b>R</b> hoặc <b>S</b> theo các quy tắc Cahn–Ingold–Prelog (CIP).</p>
      <ol>
        <li><b>Xếp hạng bốn nhóm</b> theo số hiệu nguyên tử của nguyên tử gắn với tâm lập thể: càng cao thì ưu tiên càng cao. Với butan-2-ol: O (${M.Z.O}) đầu tiên, H (${M.Z.H}) cuối cùng.</li>
        <li><b>Phá thế hòa</b> bằng cách đi xa thêm một nguyên tử. Cacbon đầu tiên của etyl mang (C, H, H), của metyl mang (H, H, H): tại điểm khác nhau đầu tiên C thắng H, nên etyl xếp trên metyl.</li>
        <li><b>Liên kết đôi được tính hai lần</b>: C=O được coi như C liên kết với hai O.</li>
        <li><b>Xoay phân tử</b> sao cho nhóm ưu tiên thấp nhất (4) hướng ra xa bạn, và vạch 1 → 2 → 3. Theo chiều kim đồng hồ là <b>R</b> (<i>rectus</i>, phải); ngược chiều kim đồng hồ là <b>S</b> (<i>sinister</i>, trái).</li>
      </ol>
      <p>Trong hình, H (xanh) hướng vào trong trang. OH → etyl → metyl chạy ngược chiều kim đồng hồ: <b>(${M.CIP.label})-butan-2-ol</b>.</p>
      <p><b>Mẹo.</b> Nếu nhóm ưu tiên thấp nhất hướng về phía bạn, cứ vạch như thường rồi đảo ngược đáp án. Trên hình vẽ nêm–gạch, đổi chỗ hai nhóm bất kì sẽ chuyển R thành S và ngược lại.</p>
      <p>R và S đến từ một quy tắc gọi tên; chúng không nói gì về việc hợp chất quay ánh sáng theo chiều nào. (S)-Butan-2-ol là (+); các hợp chất S khác là (−).</p>`,
    cam: { target: [ST.cip, 0, 0], az: 0, el: 0, dist: 26 }, lit: 'sweep', look: {}, scene: 'cip',
    fig: "Gán cấu hình cho (S)-butan-2-ol",
  },
  {
    kicker: '4.3', title: "Hoạt tính quang học", sub: "làm quay mặt phẳng ánh sáng",
    body: `
      <p class="lede">Một hợp chất bất đối làm quay mặt phẳng của ánh sáng phân cực phẳng. Các đối quang quay nó với góc bằng nhau nhưng ngược chiều: theo chiều kim đồng hồ là (+), quay phải; ngược chiều kim đồng hồ là (−), quay trái.</p>
      <p>Một <b>phân cực kế</b> đo góc quay quan sát được α. Nó phụ thuộc vào lượng mẫu mà ánh sáng đi qua, nên được báo cáo dưới dạng <b>độ quay cực riêng</b>:</p>
      <div class="eq">${tex(String.raw`[\alpha] = \frac{\alpha}{l\,c} \qquad (l \text{ in dm},\ c \text{ in g/mL})`)}</div>
      <p>(S)-Butan-2-ol có [α] khoảng +${M.ROT.spec}° ở dạng nguyên chất. Trong một ống ${M.ROT.l} dm chứa chất lỏng tinh khiết (khối lượng riêng ${M.ROT.d} g/mL): α = ${M.ROT.spec} × ${M.ROT.l} × ${M.ROT.d} = +${a1.toFixed(1)}°. Hình vẽ góc quay lớn gấp bốn lần để có thể nhìn thấy.</p>
      <p>Một hỗn hợp 50:50 của hai đối quang, một <b>hỗn hợp raxemic</b>, hoàn toàn không làm quay ánh sáng. Một hỗn hợp có nhiều hơn một đối quang có <b>độ dư đối quang</b>:</p>
      <div class="eq">${tex(String.raw`ee = \frac{\alpha_\text{observed}}{\alpha_\text{pure}} \times 100\% = \%\,\text{major} - \%\,\text{minor}`)}</div>
      <p>75% S và 25% R là 50% ee, và làm quay ánh sáng bằng một nửa: +${a50.toFixed(1)}° trong cùng một ống.</p>`,
    cam: { target: [ST.polar, 0, 0], az: 24, el: 16, dist: 26 }, lit: 'light', look: {}, scene: 'polar',
    fig: "Một phân cực kế",
  },
  {
    kicker: '4.4', title: "Đồng phân không đối quang và hợp chất meso", sub: "hai tâm lập thể",
    body: `
      <p class="lede">Một phân tử có <i>n</i> tâm lập thể có nhiều nhất 2<sup><i>n</i></sup> đồng phân lập thể. Axit tartaric có hai, nên nhiều nhất ${M.maxStereo(2)}: RR, SS, RS và SR.</p>
      <ul>
        <li><b>(R,R) và (S,S)</b> là ảnh qua gương của nhau: các đối quang. Axit tartaric tự nhiên, từ nho, là (R,R).</li>
        <li><b>(R,S) và (S,R)</b> hóa ra là cùng một hợp chất. Hai nửa của nó là ảnh qua gương của nhau, nên cả phân tử có một mặt phẳng gương bên trong (đỏ): nó không bất đối dù có các tâm lập thể. Đó là một <b>hợp chất meso</b>. Axit tartaric có ba đồng phân lập thể, không phải bốn.</li>
        <li>(R,R) và meso là các đồng phân lập thể không phải ảnh qua gương của nhau: <b>đồng phân không đối quang</b> (diastereomer).</li>
      </ul>
      <p>Các đồng phân không đối quang, không như đối quang, có tính chất vật lí khác nhau: nhiệt độ nóng chảy, độ tan, phổ NMR. Chúng có thể được tách bằng các phương pháp thông thường. Đó là cách một hỗn hợp raxemic được <b>tách quang học</b>: cho phản ứng với một đối quang của một hợp chất bất đối để tạo hai đồng phân không đối quang, tách chúng ra, rồi gỡ bạn đồng hành bất đối ra lần nữa.</p>
      <p><b>Phép thử.</b> So sánh nhãn của hai đồng phân lập thể: mọi tâm đều đảo ngược (RR so với SS), là đối quang; một số nhưng không phải tất cả đảo ngược (RR so với RS), là đồng phân không đối quang.</p>`,
    cam: { target: [ST.tart, 0, 0], az: 0, el: 10, dist: 32 }, lit: 'mesoplane', look: {}, scene: 'tart',
    fig: "Ba axit tartaric",
  },
  {
    kicker: '4.5', title: "Đồng phân lập thể của anken: cis, trans, E và Z", sub: "không quay quanh liên kết đôi được",
    body: `
      <p class="lede">Một liên kết π không thể xoắn mà không bị phá vỡ (1.2), nên các nhóm trên C=C bị cố định ở phía này hoặc phía kia.</p>
      <p>But-2-en tồn tại dưới dạng hai hợp chất. <b>cis</b>: các nhóm metyl cùng phía (sôi ở ${M.BUTENE[0].bp} °C). <b>trans</b>: hai phía đối diện (sôi ở ${M.BUTENE[1].bp} °C). Chúng là các đồng phân không đối quang: đồng phân lập thể, không phải ảnh qua gương.</p>
      <p>Một anken chỉ có đồng phân cis–trans nếu mỗi cacbon của liên kết đôi mang hai nhóm khác nhau. Propen (CH<sub>3</sub>CH=CH<sub>2</sub>) không có: một cacbon có hai H.</p>
      <p>Với các anken có ba hoặc bốn nhóm khác nhau, cis và trans mơ hồ. Hệ <b>E/Z</b> dùng thứ tự ưu tiên CIP thay thế: xếp hạng hai nhóm trên mỗi cacbon. Nếu hai nhóm có ưu tiên cao hơn ở cùng phía, là <b>Z</b> (<i>zusammen</i>, cùng nhau); khác phía, là <b>E</b> (<i>entgegen</i>, đối diện). cis-But-2-en là (Z)-but-2-en.</p>
      <p>Các vòng cũng có cis–trans: cis-1,2-đimetylxiclohexan có cả hai nhóm metyl ở cùng một mặt của vòng (3.5).</p>`,
    cam: { target: [ST.ez, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'cisbutene', look: {}, scene: 'ez',
    fig: "cis- và trans-but-2-en",
  },
];

export const PLATES = {
  left: { text: "Bromoclorofluorometan. Cacbon (đỏ) mang bốn nguyên tử khác nhau: một tâm lập thể.", facts: () => [['groups', "H, F, Cl, Br"], ['label', 'R']] },
  right: { text: "Ảnh qua gương của nó, đang quay. Dù hướng nào, ít nhất hai nguyên tử của nó nằm ở chỗ phân tử bên trái có những nguyên tử khác.", facts: s => [['turned', `${((M.mirrorTurn(M.tOf(s, 'mirror')) * 180 / Math.PI) % 360).toFixed(0)}°`], ['label', 'S']] },
  plane: { text: "Tấm gương. Mỗi nguyên tử bên phải là ảnh phản chiếu của một nguyên tử bên trái.", facts: () => [] },
  butanol: { text: "(S)-Butan-2-ol, xoay sao cho C–H (xanh) hướng thẳng ra xa bạn.", facts: () => M.CIP.names.map((n, k) => [`priority ${k + 1}`, n]) },
  sweep: { text: "Các mũi tên vạch thứ tự ưu tiên 1 → 2 → 3. Ngược chiều kim đồng hồ, với 4 ở xa: S.", facts: () => [['direction', 'counterclockwise'], ['label', M.CIP.label]] },
  away: { text: "Nhóm có ưu tiên thấp nhất, H, hướng ra xa người nhìn, như quy tắc yêu cầu.", facts: () => [["số hiệu nguyên tử", `${M.Z.H}`]] },
  tube: { text: "Một ống 1 dm chứa chất lỏng. Ánh sáng đi vào được phân cực trong một mặt phẳng.", facts: () => [['l', `${M.ROT.l} dm`], ["c (nguyên chất)", `${M.ROT.d} g/mL`]] },
  mols: { text: "Các phân tử của mẫu: S (tâm màu xám) và R (tâm màu xanh) theo tỉ lệ của mẫu này.", facts: s => { const x = M.sampleNow(M.tOf(s, 'polar')); return [['sample', x.name], ['ee', `${Math.abs(100 * x.ee).toFixed(0)}%`]]; } },
  light: { text: "Mặt phẳng phân cực, quay khi ánh sáng đi qua mẫu bất đối (vẽ gấp 4 lần để nhìn thấy).", facts: s => { const x = M.sampleNow(M.tOf(s, 'polar')), a = M.observed(x.ee); return [["α quan sát được", `${a < -0.01 ? '−' : '+'}${Math.abs(a).toFixed(1)}°`]]; } },
  rrtart: { text: "Axit (2R,3R)-tartaric: bất đối. Dạng tự nhiên.", facts: () => [['stereocenters', "2 (đỏ)"], ['labels', "R, R"]] },
  sstart: { text: "Axit (2S,3S)-tartaric: đối quang của (R,R).", facts: () => [['labels', "S, S"]] },
  mesotart: { text: "Axit meso-tartaric, vẽ ở dạng che khuất để thấy mặt phẳng gương. Hai tâm lập thể, nhưng không bất đối.", facts: () => [['labels', "R, S"], ["có hoạt tính quang học", 'no']] },
  mesoplane: { text: "Mặt phẳng gương bên trong: nửa trên phản chiếu lên nửa dưới.", facts: () => [] },
  cisbutene: { text: "cis-But-2-en, (Z): cả hai nhóm metyl (đỏ) ở cùng phía của liên kết đôi.", facts: () => [['bp', `${M.BUTENE[0].bp} °C`]] },
  transbutene: { text: "trans-But-2-en, (E): các nhóm metyl ở hai phía đối diện.", facts: () => [['bp', `${M.BUTENE[1].bp} °C`]] },
};
