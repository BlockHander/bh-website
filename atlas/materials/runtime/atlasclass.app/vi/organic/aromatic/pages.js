// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const D = k => M.DIRECT.find(d => d.key === k);

export const PAGES = [
  {
    kicker: "Chương 8", title: "Hợp chất liên hợp và hợp chất thơm", sub: "benzen và các phản ứng của nó",
    body: `
      <p class="lede">Khi các obitan p xếp thẳng hàng dọc theo một mạch hoặc quanh một vòng, các electron π của chúng trải ra trên tất cả. Sự trải ra đó, <b>liên hợp</b>, làm giảm năng lượng. Trong benzen nó đi xa nhất: sáu obitan p trong một vòng khép kín, sáu electron π được chia đều.</p>
      <p>Hình cho thấy sáu obitan p của benzen và đám mây π do chúng tạo ra, một vòng mật độ electron ở phía trên và phía dưới hình lục giác phẳng. Cả sáu liên kết C–C đều dài bằng nhau, 140 pm, nằm giữa một liên kết đơn và một liên kết đôi.</p>
      <p>Chương này nói về các đien liên hợp và phản ứng Diels–Alder, vì sao benzen bền khác thường, quy tắc cho biết vòng nào là thơm, và cách benzen phản ứng: bằng phản ứng thế, giữ nguyên vòng, chứ không phải cộng.</p>`,
    cam: { target: [ST.benzene, -0.2, 0], az: 0, el: 6, dist: 22 }, lit: 'pi', look: {}, scene: 'benzene',
    fig: "Hệ π của benzen",
  },
  {
    kicker: '8.1', title: "Đien liên hợp", sub: "và phản ứng Diels–Alder",
    body: `
      <p class="lede">Trong buta-1,3-đien, hai liên kết C=C bị ngăn cách bởi một liên kết đơn, nên cả bốn obitan p xen phủ nhau. Đien này bền hơn hai liên kết đôi cô lập, và nó phản ứng như một khối.</p>
      <p><b>Cộng HBr</b> cho một cation allyl, điện tích + của nó được hai cacbon chia sẻ, nên bromua có thể liên kết với một trong hai: <b>cộng 1,2</b> hoặc <b>cộng 1,4</b>. Ở nhiệt độ thấp, sản phẩm 1,2 hình thành nhanh hơn (kiểm soát động học); ở nhiệt độ cao hơn, các phản ứng cộng đảo ngược và sản phẩm 1,4 bền hơn, với C=C có nhiều nhóm thế hơn, tích tụ dần (kiểm soát nhiệt động học).</p>
      <p><b>Phản ứng Diels–Alder</b> nối một đien và một anken (<b>đienophin</b>) thành một xiclohexen, trong một bước: ba liên kết π trở thành hai liên kết σ mới và một liên kết π mới.</p>
      <ul>
        <li>Đien phải ở dạng <b>s-cis</b>, hai đầu cùng một phía, như hình vẽ.</li>
        <li>Phản ứng nhanh nhất với một đienophin nghèo electron, tức là chất mang C=O hoặc C≡N.</li>
        <li>Cả hai liên kết mới hình thành trên một mặt của mỗi chất tham gia, nên các nhóm ở vị trí cis trên đienophin vẫn ở vị trí cis trong vòng.</li>
      </ul>`,
    cam: { target: [ST.da, 0.4, 0], az: 0, el: 10, dist: 22 }, lit: 'dienes', look: {}, scene: 'da',
    fig: "Một phản ứng Diels–Alder",
  },
  {
    kicker: '8.2', title: "Độ bền của benzen", sub: "hơn cả ba liên kết đôi",
    body: `
      <p class="lede">Hiđro hóa xiclohexen thành xiclohexan tỏa ra ${M.HH.cyclohexene} kJ/mol. Nếu benzen là xiclohexa-1,3,5-trien, với ba liên kết C=C cô lập, nó sẽ tỏa ra gấp ba lần: ${M.expected()} kJ/mol.</p>
      <p>Nó chỉ tỏa ra ${M.HH.benzene} kJ/mol. Benzen bắt đầu thấp hơn dự kiến ${M.resonance()} kJ/mol (khoảng cách màu đỏ): đó là <b>năng lượng cộng hưởng</b> của nó, hay sự ổn định hóa thơm.</p>
      <div class="eq">${tex(String.raw`3 \times ${M.HH.cyclohexene} - ${M.HH.benzene} = ${M.resonance()}\ \text{kJ/mol}`)}</div>
      <p>Hai cấu trúc Kekulé không phải là hai phân tử chuyển đổi qua lại: benzen thực là một cấu trúc duy nhất, với các electron π trải đều quanh vòng.</p>
      <p>Độ bền đó thể hiện trong tính chất hóa học của nó. Brom cộng vào anken ngay lập tức, nhưng để yên benzen nếu không có chất xúc tác, và ngay cả khi có thì nó thế một H chứ không cộng, vì cộng sẽ phá vỡ vòng thơm.</p>`,
    cam: { target: [ST.stab, 0.2, 0], az: 0, el: 6, dist: 42 }, lit: 'gap', look: {}, scene: 'stab',
    fig: "Nhiệt hiđro hóa",
  },
  {
    kicker: '8.3', title: "Tính thơm: quy tắc Hückel", sub: "4n + 2 electron π",
    body: `
      <p class="lede">Một vòng là <b>thơm</b> nếu nó có dạng vòng, phẳng, liên hợp trọn vòng (có một obitan p trên mỗi nguyên tử của vòng), và chứa</p>
      <div class="eq">${tex(String.raw`4n + 2 \ \pi\ \text{electrons}`)}</div>
      <p>với <i>n</i> là một số nguyên = 0, 1, 2…: nghĩa là 2, 6, 10, 14… Với 4<i>n</i> electron π (4, 8…) một vòng phẳng là <b>phản thơm</b>, kém bền hơn mạch hở.</p>
      <p><b>Vì sao.</b> Vòng tròn Frost cho các mức năng lượng π: vẽ vòng thành một đa giác, một đỉnh hướng xuống, nội tiếp trong một đường tròn; mỗi đỉnh là một mức. Dưới đường kính ngang là mức liên kết; phía trên là mức phản liên kết. Benzen sáu cạnh có một mức thấp và hai mức ghép đôi: sáu electron lấp đầy chúng vừa đủ. Bốn electron của xiclobutađien để lại hai electron độc thân trong một cặp mức không liên kết.</p>
      <p><b>Ion và dị vòng cũng được tính.</b> Anion xiclopentađienyl có 6 electron π và là thơm, đó là lí do xiclopentađien có tính axit cao khác thường (pKa khoảng 16). Trong piriđin, cặp electron tự do của N hướng ra ngoài vòng và không được tính; trong pirol, cặp electron tự do của N là một phần của sáu electron.</p>`,
    cam: { target: [ST.huckel, 0.3, 0], az: 0, el: 6, dist: 36 }, lit: 'electrons', look: {}, scene: 'huckel',
    fig: "Các vòng và vòng tròn Frost của chúng",
  },
  {
    kicker: '8.4', title: "Thế electrophin vào vòng thơm", sub: "cộng, rồi trả lại H",
    body: `
      <p class="lede">Các electron π của benzen tấn công một tác nhân electrophin mạnh, E<sup>+</sup>. Vòng tạm thời mất tính thơm, rồi lấy lại nó bằng cách mất H<sup>+</sup>. Kết quả: E thay thế H.</p>
      <ol>
        <li><b>Tấn công</b> (chậm): một cặp electron π liên kết với E<sup>+</sup>. Cacbon đó trở thành sp³, và điện tích + được trải trên năm cacbon còn lại: <b>phức σ</b> (ion arenini).</li>
        <li><b>Mất H<sup>+</sup></b> (nhanh): một bazơ nhận H từ cacbon sp³, và vòng thơm trở lại.</li>
      </ol>
      <p>Tác nhân electrophin được tạo ra từ các thuốc thử:</p>
      <ul>
        <li><b>Nitro hóa</b>: HNO<sub>3</sub> + H<sub>2</sub>SO<sub>4</sub> → NO<sub>2</sub><sup>+</sup>.</li>
        <li><b>Halogen hóa</b>: Br<sub>2</sub> với FeBr<sub>3</sub>, hoặc Cl<sub>2</sub> với FeCl<sub>3</sub>.</li>
        <li><b>Sunfo hóa</b>: SO<sub>3</sub> trong H<sub>2</sub>SO<sub>4</sub>.</li>
        <li><b>Ankyl hóa Friedel–Crafts</b> (RCl, AlCl<sub>3</sub>): cacbocation có thể chuyển vị, và sản phẩm, hoạt động mạnh hơn benzen, có thể phản ứng tiếp.</li>
        <li><b>Axyl hóa Friedel–Crafts</b> (RCOCl, AlCl<sub>3</sub>): một ion axyli, không chuyển vị; xeton tạo ra làm vòng kém hoạt động, nên phản ứng dừng ở một lần.</li>
      </ul>`,
    cam: { target: [ST.eas, 0.2, 0], az: 0, el: 6, dist: 22 }, lit: 'sigma', look: {}, scene: 'eas',
    fig: "Nitro hóa qua phức σ",
  },
  {
    kicker: '8.5', title: "Ảnh hưởng của nhóm thế", sub: "nhanh hơn hay chậm hơn, và ở đâu",
    body: `
      <p class="lede">Một nhóm đã có trên vòng làm thay đổi hai điều: vòng phản ứng nhanh đến đâu, và nhóm mới đi vào đâu.</p>
      <p><b>Hoạt hóa, ortho/para</b>: các nhóm cho electron vào vòng, bằng cặp electron tự do (–OH, –NH<sub>2</sub>, –OR) hoặc bằng hiệu ứng cảm ứng (ankyl). Với sự tấn công vào ortho hoặc para, một dạng của phức σ đặt điện tích + ngay cạnh nhóm đó, nơi nó được ổn định. Nitro hóa phenol: ${D('phenol').o}% ortho, ${D('phenol').p}% para. Toluen: ${D('toluene').o}% o, ${D('toluene').m}% m, ${D('toluene').p}% p.</p>
      <p><b>Phản hoạt hóa, meta</b>: các nhóm hút electron ra (–NO<sub>2</sub>, –CHO, –COR, –CN, –CO<sub>2</sub>H, –SO<sub>3</sub>H). Sự tấn công vào ortho hoặc para sẽ đặt điện tích + cạnh một nhóm vốn đã nghèo electron, nên meta thắng theo mặc định. Nitrobenzen: ${D('nitrobenzene').m}% meta.</p>
      <p><b>Halogen</b> là ngoại lệ: chúng hút electron bằng hiệu ứng cảm ứng nên làm vòng kém hoạt động, nhưng cặp electron tự do của chúng vẫn định hướng vào ortho/para. Clobenzen: ${D('chlorobenzene').o}% o, ${D('chlorobenzene').p}% p.</p>
      <p>Khi lập kế hoạch tổng hợp, thứ tự rất quan trọng: để tạo m-bromnitrobenzen, nitro hóa trước, rồi brom hóa.</p>`,
    cam: { target: [ST.direct, 0.2, 0], az: 0, el: 6, dist: 36 }, lit: 'split', look: {}, scene: 'direct',
    fig: "Nitro hóa vào đâu",
  },
];

export const PLATES = {
  ring: { text: "Benzen: sáu cacbon sp², mỗi cacbon có một H, trong một hình lục giác phẳng.", facts: () => [['C–C', "140 pm, cả sáu liên kết"], ["electron π", '6']] },
  porb: { text: "Sáu obitan p, mỗi cacbon một obitan, tất cả song song.", facts: () => [] },
  pi: { text: "Đám mây π: sáu electron trong các vòng mật độ ở phía trên và phía dưới mặt phẳng.", facts: () => [] },
  dienes: { text: "Buta-1,3-đien (hai đầu màu đỏ) và etilen (xanh) khép lại thành xiclohexen.", facts: s => [['now', M.DA.states[Math.round(M.daAt(M.tOf(s, 'da')).u)]], ["các liên kết σ mới", '2']] },
  heats: { text: "Nhiệt tỏa ra khi mỗi chất cộng H₂ để tạo xiclohexan, cùng với giá trị của ba liên kết C=C cô lập.", facts: () => M.STAB.map(b => [b.name, `${b.dH} kJ/mol`]) },
  benzenebar: { text: `Nhiệt hiđro hóa của benzen: ${M.HH.benzene} kJ/mol.`, facts: () => [['expected', `${M.expected()} kJ/mol`]] },
  gap: { text: "Khoảng cách giữa nhiệt dự kiến và nhiệt đo được: sự ổn định hóa thơm của benzen.", facts: () => [["năng lượng cộng hưởng", `${M.resonance()} kJ/mol`]] },
  m0: { text: "Xiclohexen: một liên kết C=C.", facts: () => [['ΔH', `${M.HH.cyclohexene} kJ/mol`]] },
  m1: { text: "Xiclohexa-1,3-đien: hai liên kết C=C liên hợp.", facts: () => [['ΔH', `${M.HH.diene} kJ/mol`]] },
  m3: { text: "Benzen.", facts: () => [['ΔH', `${M.HH.benzene} kJ/mol`]] },
  hring: { text: "Benzen: sáu obitan p, sáu electron π. Thơm.", facts: () => [["4n + 2", "n = 1"]] },
  cyclobutadiene: { text: "Xiclobutađien: bốn electron π. Phản thơm, và quá kém bền để giữ lại.", facts: () => [["electron π", '4']] },
  cp: { text: "Anion xiclopentađienyl: năm obitan p, sáu electron π. Thơm.", facts: () => [["electron π", '6']] },
  pyridine: { text: "Piriđin: giống benzen với một CH được thay bằng N. Cặp electron tự do của nó nằm trong mặt phẳng vòng, ngoài hệ π.", facts: () => [["electron π", '6']] },
  pyrrole: { text: "Pirol: cặp electron tự do của N là một phần của sáu electron π.", facts: () => [["electron π", '6']] },
  frost: { text: "Vòng tròn Frost: vòng được vẽ với một đỉnh hướng xuống trong một đường tròn; mỗi đỉnh là một mức năng lượng π.", facts: () => [] },
  electrons: { text: "Các electron π trong những mức đó, hai electron mỗi mức, từ mức thấp nhất lên.", facts: s => { const r = M.RINGS[M.hkAt(M.tOf(s, 'huckel')).i]; return [['ring', r.name], ["electron π", `${r.pi}`], ['verdict', M.huckel(r.pi)]]; } },
  arene: { text: "Benzen và ion nitroni (N màu đỏ). H rời đi màu xanh.", facts: s => [['now', M.EAS.states[Math.round(M.easAt(M.tOf(s, 'eas')).u)]]] },
  sigma: { text: "Phức σ: điện tích + trải trên năm cacbon (đỏ), cacbon thứ sáu là sp³ với cả H và NO₂.", facts: () => [['aromatic', "không, chỉ trong chốc lát"], ['step', 'slow']] },
  ...Object.fromEntries(M.DIRECT.map(d => [d.key === 'nitrobenzene' ? 'nitro' : d.key, { text: `${d.name[0].toUpperCase() + d.name.slice(1)}: ${d.kind}. Các cacbon của vòng nơi NO₂ chủ yếu đi vào màu đỏ.`, facts: () => [['ortho', `${d.o}%`], ['meta', `${d.m}%`], ['para', `${d.p}%`]] }])),
  split: { text: "Tỉ lệ của mỗi sản phẩm nitro hóa, từ Bảng 16.1 của OpenStax.", facts: s => { const d = M.DIRECT[M.drAt(M.tOf(s, 'direct')).i]; return [['compound', d.name], ["o / m / p", `${d.o} / ${d.m} / ${d.p}`]]; } },
};
