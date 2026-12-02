// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 0.43
const usd = (v, n = 0) => (v < -1e-9 ? '−' : '') + `$${Math.abs(v).toFixed(n)}`;
const pc = (v, n = 0) => `${(100 * v).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const N = M.NEG, P = M.POS, NM = M.NEG_M, NO = M.NEG_O, PM = M.POS_M, PO = M.POS_O;
const [q1, q2] = M.EFF_AT;
const PE = M.PIG_END, SE = M.SUB_END, PT = M.PT, P0 = M.PT_0, PTE = M.PT_END, PTS = M.PT_START;
const MO = M.MONO, M0 = M.MONO_0, MU = M.MONO_UNIT, ML = M.MONO_LUMP;
const R = M.REG, RM = M.REG_M, RF = M.REG_FAIR, RE = M.REG_EFF;
const goodsTable = tbl(['', 'rival', 'non-rival'], [["<b>có thể loại trừ</b>", "hàng hóa tư nhân", "hàng hóa câu lạc bộ"], ["<b>không thể loại trừ</b>", "tài nguyên chung", "hàng hóa công cộng"]]);
const effTable = tbl(['quantity', "MSB của đơn vị cuối cùng", "MSC của đơn vị cuối cùng", "tổn thất vô ích"], [q1, NM.Q, q2].map(q => [q, usd(N.D(q)), usd(N.S(q)), `${usd(M.effDWL(q))}k`]));
const ptTable = tbl(['', "không có thuế", `tax ${usd(PT.t, 2)}`], [["số lượng (nghìn)", P0.Q, PTE.Q], ["người mua trả", usd(PTS.Pb, 2), usd(PTE.Pb, 2)], ["người bán giữ lại", usd(PTS.Ps, 2), usd(PTE.Ps, 2)],
  ["thặng dư tiêu dùng", `${usd(PTS.cs, 1)}k`, `${usd(PTE.cs, 1)}k`], ["thặng dư sản xuất", `${usd(PTS.ps, 1)}k`, `${usd(PTE.ps, 1)}k`], ["doanh thu thuế", '–', `${usd(PTE.rev, 1)}k`], ["tổn thất vô ích", '–', `${usd(PTE.dwl, 1)}k`]]);
const monoTable = tbl(['', "không có thuế", `thuế trên mỗi đơn vị ${usd(MO.t)}`, `thuế khoán ${usd(MO.T)}k`], [['MC', 'unchanged', "tăng lên bởi thuế", 'unchanged'], ['quantity', M0.Q, MU.Q, ML.Q], ['price', usd(M0.P), usd(MU.P), usd(ML.P)], ["ATC tại mức sản lượng đó", usd(M0.atc, 2), usd(MU.atc, 2), usd(ML.atc, 2)], ['profit', `${usd(M0.profit)}k`, `${usd(MU.profit, 1)}k`, `${usd(ML.profit)}k`]]);
const regTable = tbl(['price', 'rule', "nhà (nghìn)", 'profit', "tổn thất vô ích"], [
  [usd(RM.P), "không điều tiết: MR = MC", RM.Q, `${usd(M.regProfit(RM.P))}k`, `${usd(M.regDWL(RM.P))}k`],
  [usd(RF.P), "lợi nhuận hợp lý: P = ATC", RF.Q, `${usd(M.regProfit(RF.P))}k`, `${usd(M.regDWL(RF.P))}k`],
  [usd(RE.P), "tối ưu xã hội: P = MC", RE.Q, `${usd(M.regProfit(RE.P))}k`, '$0']]);
const Q0 = M.quintiles(M.LOR.k0), Q1 = M.quintiles(M.LOR.k1);
const lorTable = tbl(["tỷ trọng thu nhập thuộc về", "nhóm nghèo nhất một phần năm", '2nd', '3rd', '4th', "nhóm giàu nhất một phần năm"], [["thu nhập thị trường", ...Q0.map(v => `${v.toFixed(1)}%`)], ["sau thuế và chuyển giao", ...Q1.map(v => `${v.toFixed(1)}%`)]]);
const T = M.TAX;
const taxTable = tbl(['income', ...T.kinds.map(k => k.name)], T.inc.map((y, i) => [`${usd(y)}k`, ...T.kinds.map(k => `${usd(k.paid[i], 1)}k (${pc(k.rates[i])})`)]));
const C = M.COM, F = M.FREE, W = M.WAGE;

export const PAGES = [
  {
    kicker: "Chương 6", title: "Thất bại thị trường và vai trò của chính phủ", sub: "ngoại ứng, hàng hóa công cộng và bất bình đẳng",
    body: `
      <p class="lede">Một thị trường cạnh tranh làm ra lượng mà tại đó lợi ích người mua từ đơn vị cuối cùng bằng chi phí người bán cho đơn vị đó. Đó là lượng tốt nhất cho xã hội chỉ khi người mua và người bán gánh chịu mọi lợi ích và mọi chi phí.</p>
      <p>Hình cho thấy một hóa chất giả định. Các nhà sản xuất trả tiền cho công nhân và nguyên liệu, nên cung là <b>chi phí tư nhân biên</b> của họ. Khói từ nhà máy gây cho thị trấn cuối gió ${usd(N.mec)} cho mỗi thùng, một chi phí mà không người mua hay người bán nào trả. Cộng nó vào, đường màu đỏ, <b>chi phí xã hội biên</b>, nằm trên cung. Thị trường làm ra ${NM.Q} nghìn thùng mỗi tuần; xã hội tốt nhất với ${NO.Q}. Tam giác đỏ là phần những thùng thừa gây lãng phí.</p>
      <p>Đó là một <b>thất bại thị trường</b>: kết quả của chính thị trường không phải là kết quả hiệu quả. Chương này tìm xem thị trường thất bại ở đâu (ngoại ứng, hàng hóa công cộng, tài nguyên chung, sức mạnh thị trường), chính phủ có thể làm gì với từng trường hợp (thuế, trợ cấp, điều tiết, kiểm soát giá, chống độc quyền), và thị trường phân phối thu nhập ra sao, bất bình đẳng đến đâu.</p>
      <p>Đây là Phần 6 của AP Microeconomics, chiếm 8–13% phần trắc nghiệm. Nó dựa trên mọi thứ trước đó: thặng dư và thuế từ Phần 2, chi phí từ Phần 3, độc quyền từ Phần 4 và thu nhập từ yếu tố sản xuất từ Phần 5.</p>`,
    cam: { target: [ST.neg + 0.2, 0.1, 0], az: -16, el: 9, dist: 33 }, lit: 'dwl', look: {}, scene: 'neg',
    fig: "Chi phí mà thị trường bỏ sót",
  },
  {
    kicker: '6.1', title: "Kết quả hiệu quả về mặt xã hội", sub: "nơi lợi ích xã hội biên bằng chi phí xã hội biên",
    body: `
      <p class="lede">Lượng <b>tối ưu xã hội</b> (hiệu quả phân bổ) là lượng mà tại đó <b>lợi ích xã hội biên</b> của đơn vị cuối cùng bằng <b>chi phí xã hội biên</b> của nó: MSB = MSC. Tại đó, tổng thặng dư kinh tế lớn nhất có thể.</p>
      <p>Giả sử hóa chất không gây hại. Khi đó đường cầu là lợi ích biên đối với xã hội của từng thùng và đường cung là chi phí biên đối với xã hội của nó. Chúng cắt nhau tại ${NM.Q} nghìn thùng và ${usd(NM.P)}, và tổng thặng dư (thặng dư tiêu dùng cộng thặng dư sản xuất, màu xanh) là ${usd(M.TS)}k.</p>
      <p>Hình quét lượng ở hai phía của điểm đó:</p>
      ${effTable}
      <ul>
        <li>Tại ${q1}, thùng kế tiếp có giá trị ${usd(N.D(q1))} với ai đó và chỉ tốn ${usd(N.S(q1))} để làm. Mỗi thùng cho đến ${NM.Q} đều thêm thặng dư, và không làm chúng thì mất thặng dư.</li>
        <li>Tại ${q2}, những thùng cuối tốn nhiều chi phí làm hơn giá trị mà bất cứ ai đặt cho chúng: ${usd(N.S(q2))} so với ${usd(N.D(q2))}. Mỗi thùng đều phá hủy thặng dư.</li>
      </ul>
      <p>Thặng dư mất đi ở bất kỳ lượng nào khác lượng hiệu quả là <b>tổn thất vô ích</b> (màu đỏ). Trong thị trường cạnh tranh hoàn hảo không có ngoại ứng, người mua trả mức giá mà tại đó lợi ích biên của họ bằng chi phí biên của người bán, nên thị trường tự đạt MSB = MSC: điểm cân bằng thị trường là lượng tối ưu xã hội. Đó là lý do các nhà kinh tế gọi những thị trường như vậy là <b>hiệu quả về mặt xã hội</b>.</p>`,
    cam: { target: [ST.eff, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'effdwl', look: {}, scene: 'eff',
    fig: "Thặng dư lớn nhất tại MSB = MSC",
  },
  {
    kicker: '6.1', title: "Vì sao thị trường thất bại", sub: "động cơ tư nhân và tổn thất vô ích",
    body: `
      <p class="lede">Người mua và người bán hợp lý cân bằng lợi ích biên <i>tư nhân</i> với chi phí biên <i>tư nhân</i>. Khi chúng khác với các giá trị xã hội, hoặc khi ai đó có sức mạnh thị trường, lựa chọn của thị trường không phải là lựa chọn hiệu quả.</p>
      <p>Điểm cân bằng thị trường bằng lượng tối ưu xã hội chỉ khi mọi lợi ích và chi phí xã hội được những người trong thị trường gánh chịu (<b>nội hóa</b>). Nó lệch khỏi đó khi có:</p>
      <ul>
        <li><b>sức mạnh thị trường</b>: một nhà độc quyền, một nhóm độc quyền hoặc một doanh nghiệp cạnh tranh độc quyền hạn chế sản lượng để nâng giá, nên P &gt; MC tại lượng nó làm ra (Phần 4);</li>
        <li><b>ngoại ứng</b>, âm hoặc dương, trong sản xuất hoặc tiêu dùng (6.2);</li>
        <li><b>thông tin bất cân xứng</b>: một bên biết nhiều hơn bên kia (người bán xe cũ, người mua bảo hiểm), nên một số giao dịch đáng thực hiện không bao giờ xảy ra;</li>
        <li><b>hàng hóa công cộng</b>, mà thị trường làm quá ít, hoặc không làm (6.3).</li>
      </ul>
      <p>Làm ra bất kỳ lượng nào khác lượng hiệu quả đều gây tổn thất vô ích. Trên đồ thị, nó là một tam giác giữa MSB và MSC, từ lượng đã làm đến lượng hiệu quả, nên diện tích của nó là ½ × đáy × cao. Tại ${q2} nghìn thùng ở trên: ½ × (${q2} − ${NM.Q}) × (${usd(N.S(q2))} − ${usd(N.D(q2))}) = ${usd(M.effDWL(q2))}k mỗi tuần.</p>
      <p>Các nhà hoạch định chính sách cân nhắc các biện pháp sửa chữa bằng <b>phân tích chi phí - lợi ích</b>: một chính sách đáng thực hiện khi những gì nó mang lại vượt quá những gì nó tốn. Một chính sách được thiết kế tốt loại bỏ sự kém hiệu quả bằng cách khiến lựa chọn của thị trường rơi vào MSB = MSC.</p>`,
    cam: { target: [ST.eff + 0.4, 0.2, 0], az: 6, el: 6, dist: 27 }, lit: 'qline', look: {}, scene: 'eff',
    fig: "Mọi lượng khác đều lãng phí thặng dư",
  },
  {
    kicker: '6.2', title: "Ngoại ứng âm", sub: "chi phí xã hội biên nằm trên chi phí tư nhân biên",
    body: `
      <p class="lede"><b>Ngoại ứng</b> là một chi phí hay lợi ích của giao dịch thị trường rơi vào người ngoài giao dịch đó. <b>Ngoại ứng âm</b> là chi phí ngoại ứng: ô nhiễm, tiếng ồn, tắc nghẽn.</p>
      <p>Các nhà sản xuất hóa chất phản ứng theo chi phí của chính họ, không phải của thị trấn. Cung là <b>chi phí tư nhân biên</b> (MPC). <b>Chi phí ngoại ứng biên</b> (MEC, mũi tên xanh) là ${usd(N.mec)} một thùng, nên</p>
      <p style="text-align:center">MSC = MPC + MEC</p>
      <p>và đường MSC màu đỏ nằm trên cung ${usd(N.mec)}. Không có gì gây hại cho người mua ngoài việc mua của chính họ, nên cầu vừa là <b>lợi ích tư nhân biên</b> vừa là lợi ích xã hội biên.</p>
      <ul>
        <li>Thị trường: MPB = MPC tại ${NM.Q} nghìn thùng và ${usd(NM.P)}.</li>
        <li>Điểm tối ưu xã hội: MSB = MSC tại ${NO.Q} nghìn thùng và ${usd(NO.P)}.</li>
      </ul>
      <p>Ngoại ứng âm dẫn đến <b>sản xuất quá mức</b>, với giá quá thấp. Mỗi thùng từ ${NO.Q} đến ${NM.Q} tốn xã hội nhiều hơn giá trị của nó. Tổn thất vô ích là tam giác giữa MSC và cầu trên những thùng đó, hướng về phía điểm tối ưu: ½ × ${NM.Q - NO.Q} × ${usd(N.mec)} = ${usd(M.NEG_DWL)}k mỗi tuần.</p>
      <p>Hãy vẽ theo cách đề thi vẽ: ghi nhãn MPC (= S), MSC phía trên nó, D = MPB = MSB, lượng thị trường <i>Q</i><sub>m</sub> nơi D gặp MPC và lượng tối ưu xã hội <i>Q</i>* nơi D gặp MSC, rồi tô bóng tam giác giữa chúng.</p>`,
    cam: { target: [ST.neg, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'msc', look: {}, scene: 'neg',
    fig: "Làm ra quá nhiều",
  },
  {
    kicker: '6.2', title: "Ngoại ứng dương", sub: "lợi ích xã hội biên nằm trên lợi ích tư nhân biên",
    body: `
      <p class="lede"><b>Ngoại ứng dương</b> là một lợi ích ngoại ứng: một mũi tiêm phòng cúm cũng bảo vệ những người bạn lẽ ra sẽ lây bệnh; giáo dục, nghiên cứu và một khu vườn được chăm sóc tốt cũng giúp ích cho người khác.</p>
      <p>Ở một thành phố giả định, người mua mũi tiêm phòng cúm chỉ cân nhắc sự bảo vệ của chính mình, nên cầu là <b>lợi ích tư nhân biên</b> (MPB). Mỗi mũi tiêm cũng mang lại cho người khác một <b>lợi ích ngoại ứng biên</b> (MEB) là ${usd(P.meb)}:</p>
      <p style="text-align:center">MSB = MPB + MEB</p>
      <ul>
        <li>Thị trường: MPB = MPC tại ${PM.Q} nghìn mũi tiêm và ${usd(PM.P)}.</li>
        <li>Điểm tối ưu xã hội: MSB = MSC tại ${PO.Q} nghìn mũi tiêm, nơi MSC là ${usd(PO.P)}.</li>
      </ul>
      <p>Ngoại ứng dương dẫn đến <b>sản xuất thiếu</b>: các mũi tiêm từ ${PM.Q} đến ${PO.Q} nghìn có giá trị với xã hội hơn chi phí của chúng, nhưng không ai mua. Tổn thất vô ích là tam giác giữa MSB và cung trên những mũi tiêm đó, hướng ra phía điểm tối ưu: ½ × ${PO.Q - PM.Q} × ${usd(P.meb)} = ${usd(M.POS_DWL)}k.</p>
      <p>Ngoại ứng xuất hiện vì <b>quyền sở hữu</b> không được xác định rõ (không ai sở hữu bầu không khí nơi khói thải vào), hoặc vì <b>chi phí giao dịch</b> quá cao để những người bị ảnh hưởng thương lượng với những người gây ra (cả thành phố không thể trả tiền cho từng người để họ đi tiêm). Các tác nhân hợp lý phản ứng với chi phí và lợi ích tư nhân, không phải ngoại ứng.</p>
      <p>Cùng ý tưởng đó chạy qua hàng hóa công cộng: khi một hàng hóa không thể loại trừ, người ta có động cơ <b>ăn theo</b>, hưởng nó mà không trả tiền (6.3).</p>`,
    cam: { target: [ST.pos, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'msb', look: {}, scene: 'pos',
    fig: "Mua quá ít",
  },
  {
    kicker: '6.2', title: "Sửa ngoại ứng âm", sub: "thuế Pigou, điều tiết, quyền sở hữu",
    body: `
      <p class="lede">Một khoản thuế trên mỗi đơn vị bằng chi phí ngoại ứng biên, tức <b>thuế Pigou</b>, buộc nhà sản xuất trả toàn bộ chi phí xã hội của mỗi đơn vị, và thị trường khi đó chọn lượng tối ưu xã hội.</p>
      <p>Đánh thuế mỗi thùng ${usd(N.mec)}. Cung tăng lên bằng mức thuế, lên đến MSC. Điểm cân bằng mới:</p>
      <ul>
        <li>lượng giảm từ ${NM.Q} xuống ${PE.Q} nghìn thùng, lượng tối ưu xã hội;</li>
        <li>người mua trả ${usd(PE.Pb)}; người bán giữ lại ${usd(PE.Ps)} sau thuế;</li>
        <li>chính phủ thu ${usd(N.mec)} × ${PE.Q} = ${usd(PE.rev)}k mỗi tuần (màu xanh);</li>
        <li>tổn thất vô ích ${usd(M.NEG_DWL)}k biến mất. Ngoại ứng đã được <b>nội hóa</b>.</li>
      </ul>
      <p>Ở đây thuế <i>loại bỏ</i> tổn thất vô ích, trong khi ở thị trường không có ngoại ứng nó tạo ra tổn thất (6.4). Sự khác biệt là điều thuế sửa chữa.</p>
      <p>Các chính sách khác cho ngoại ứng âm:</p>
      <ul>
        <li><b>Điều tiết môi trường</b>: giới hạn lượng khí thải, hoặc yêu cầu một công nghệ.</li>
        <li><b>Xác lập quyền sở hữu</b>: nếu thị trấn sở hữu không khí sạch, nhà máy phải trả tiền cho thị trấn để được xả thải.</li>
        <li><b>Phân bổ lại quyền thông qua giao dịch tư nhân</b>: giấy phép ô nhiễm có thể mua bán, cho phép các doanh nghiệp giảm ô nhiễm với chi phí rẻ nhất làm việc giảm đó. Khi chi phí giao dịch thấp, các bên có thể tự thương lượng đến kết quả hiệu quả (định lý Coase).</li>
      </ul>`,
    cam: { target: [ST.pigou, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'taxS', look: {}, scene: 'pigou',
    fig: "Một khoản thuế bằng chi phí ngoại ứng",
  },
  {
    kicker: '6.2', title: "Sửa ngoại ứng dương", sub: "trợ cấp Pigou, cung cấp công",
    body: `
      <p class="lede">Một khoản trợ cấp trên mỗi đơn vị bằng lợi ích ngoại ứng biên, tức <b>trợ cấp Pigou</b>, khiến người mua tính cả lợi ích cho người khác, và thị trường chọn lượng tối ưu xã hội.</p>
      <p>Trả cho mỗi người mua mũi tiêm phòng cúm ${usd(P.meb)}. Mức người mua sẵn lòng trả tăng bằng khoản trợ cấp: cầu dịch lên đến MSB. Điểm cân bằng mới:</p>
      <ul>
        <li>lượng tăng từ ${PM.Q} lên ${SE.Q} nghìn mũi tiêm, lượng tối ưu xã hội;</li>
        <li>người bán nhận ${usd(SE.Ps)} một mũi; người mua trả ${usd(SE.Ps)} − ${usd(P.meb)} = ${usd(SE.Pb)} sau trợ cấp;</li>
        <li>khoản trợ cấp tốn của chính phủ ${usd(P.meb)} × ${SE.Q} = ${usd(SE.cost)}k (màu xanh);</li>
        <li>tổn thất vô ích ${usd(M.POS_DWL)}k biến mất.</li>
      </ul>
      <p>Khoản trợ cấp có thể trao cho người bán: cung sẽ giảm ${usd(P.meb)} và thị trường sẽ đạt cùng ${SE.Q} nghìn mũi tiêm với cùng mức giá. Ai nhận khoản thuế hay trợ cấp trên mỗi đơn vị không làm thay đổi ai cuối cùng gánh chịu hay hưởng nó.</p>
      <p>Các chính sách khác cho ngoại ứng dương: <b>cung cấp công</b> (mũi tiêm miễn phí tại phòng khám công, trường công), và các quy định bắt buộc dùng hàng hóa đó (yêu cầu tiêm chủng ở trường).</p>`,
    cam: { target: [ST.subsidy, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'subD', look: {}, scene: 'subsidy',
    fig: "Một khoản trợ cấp bằng lợi ích ngoại ứng",
  },
  {
    kicker: '6.3', title: "Hàng hóa tư nhân và hàng hóa công cộng", sub: "cạnh tranh hay không, loại trừ được hay không",
    body: `
      <p class="lede">Hai câu hỏi phân loại mọi hàng hóa. Nó có <b>cạnh tranh</b> không: việc một người dùng có để lại ít hơn cho người khác không? Nó có <b>loại trừ được</b> không: có thể ngăn những người không trả tiền sử dụng nó không?</p>
      ${goodsTable}
      <ul>
        <li><b>Hàng hóa tư nhân</b> là cạnh tranh và loại trừ được: ${M.GOODS[0].eg}. Thị trường cung cấp chúng tốt.</li>
        <li><b>Hàng hóa công cộng</b> là không cạnh tranh và không loại trừ được: ${M.GOODS[3].eg}. Bảo vệ thêm một người không tốn thêm gì, và không ai bị bỏ ra ngoài.</li>
        <li><b>Tài nguyên chung</b> (tài nguyên tiếp cận tự do) là cạnh tranh nhưng không loại trừ được: ${M.GOODS[2].eg}.</li>
        <li><b>Hàng hóa câu lạc bộ</b> là không cạnh tranh (cho đến khi đông đúc) nhưng loại trừ được: ${M.GOODS[1].eg}.</li>
      </ul>
      <p>Loại hàng hóa thay đổi cách mọi người cư xử. Một doanh nghiệp có thể bán hàng hóa tư nhân vì có thể từ chối bất kỳ ai không chịu trả tiền. Nó không làm được điều đó với hàng hóa công cộng, nên hiếm khi bán được loại hàng hóa này.</p>
      <p>Chính phủ đôi khi cũng sản xuất hàng hóa <i>tư nhân</i> và cho tiếp cận miễn phí, như giáo dục công lập: một chỗ ngồi trong lớp học là cạnh tranh và loại trừ được, nhưng chính phủ chọn cung cấp nó cho mọi người.</p>`,
    cam: { target: [ST.goods - 0.8, 0.4, 0], az: -3, el: 4, dist: 33 }, lit: 'public', look: {}, scene: 'goods',
    fig: "Cạnh tranh và loại trừ được, hay không",
  },
  {
    kicker: '6.3', title: "Vấn đề ăn theo", sub: "vì sao thị trường cung cấp thiếu hàng hóa công cộng",
    body: `
      <p class="lede"><b>Người ăn theo</b> hưởng một hàng hóa mà không trả tiền. Khi một hàng hóa không loại trừ được, ai cũng có động cơ đó, nên các cá nhân tư nhân thường thiếu động cơ sản xuất hàng hóa công cộng.</p>
      <p>Một con phố giả định có ba ngôi nhà có thể dựng một cột đèn đường với giá ${usd(F.cost)}. Nó sẽ có giá trị ${F.vals.map((v, i) => `${usd(v)} to ${F.who[i]}`).join(', ')}.</p>
      <ul>
        <li>Ngọn đèn là không cạnh tranh: cả ba cùng hưởng trọn vẹn. Nên giá trị của nó với con phố là <i>tổng</i>: ${F.vals.map(v => usd(v)).join(' + ')} = ${usd(M.FREE_SUM)}, lớn hơn chi phí của nó. Nó nên được xây.</li>
        <li>Không ai tự xây một mình: mức lợi tối đa của bất kỳ ai là ${usd(Math.max(...F.vals))}, nhỏ hơn ${usd(F.cost)}.</li>
        <li>Họ cũng khó chia sẻ chi phí: ngọn đèn không loại trừ được, nên ai cũng hy vọng người khác trả còn mình hưởng miễn phí. Mỗi người đều nói thấp giá trị của nó với mình.</li>
      </ul>
      <p>Vì vậy thị trường cung cấp quá ít hàng hóa công cộng, hoặc không có: một thất bại thị trường. Điều đó để lại <b>chính phủ</b> là nhà sản xuất thông thường, trả bằng thuế mà mọi người đều phải đóng, chấm dứt việc ăn theo. Quốc phòng, công trình phòng chống lũ và nghiên cứu cơ bản được cung cấp theo cách này.</p>`,
    cam: { target: [ST.free + 0.2, 0, 0], az: -3, el: 3, dist: 27 }, lit: 'together', look: {}, scene: 'free',
    fig: "Đáng giá khi cùng nhau, không đáng với riêng ai",
  },
  {
    kicker: '6.3', title: "Tài nguyên chung", sub: "bi kịch của tài sản chung",
    body: `
      <p class="lede"><b>Tài nguyên chung</b> là cạnh tranh nhưng không loại trừ được. Mỗi người dùng lấy những gì mình muốn và bỏ qua phần còn lại cho người khác, nên các cá nhân tư nhân dùng quá mức: <b>bi kịch của tài sản chung</b>.</p>
      <p>Trên một cái hồ giả định, mỗi thuyền đánh bắt được ${C.a} − <i>n</i> tấn mỗi tuần khi có <i>n</i> thuyền đánh cá: càng nhiều thuyền thì mỗi thuyền càng ít cá. Chạy một thuyền trong một tuần tốn giá trị ${C.cost} tấn.</p>
      <ul>
        <li>Một thuyền mới so sánh sản lượng <i>của chính nó</i> với chi phí của nó. Nó tham gia chừng nào sản lượng mỗi thuyền còn trên ${C.cost} tấn, nên thuyền cứ đổ đến cho đến khi có ${M.N_OPEN}, mỗi thuyền đánh bắt được ${M.avgCatch(M.N_OPEN)} tấn, vừa bằng chi phí của nó. Cái hồ không mang lại gì vượt trên chi phí của các thuyền.</li>
        <li>Nhưng mỗi thuyền mới cũng làm giảm sản lượng của mọi thuyền khác: một chi phí ngoại ứng. Phần một thuyền nữa thêm vào tổng của cái hồ (màu xanh) là sản lượng của nó trừ đi phần nó lấy từ những thuyền khác. Phần đó bằng chi phí tại ${M.N_EFF} thuyền, số lượng tốt nhất: ${M.N_EFF} thuyền đánh bắt ${M.total(M.N_EFF)} tấn với chi phí ${C.cost * M.N_EFF}, lợi ròng ${M.rent(M.N_EFF)} tấn mỗi tuần.</li>
      </ul>
      <p>Tiếp cận tự do mang lại số thuyền gấp đôi, lợi ích ròng nhỏ hơn (bằng không), và trữ lượng cá bị đánh bắt cạn kiệt. Cùng logic đó khiến đồng cỏ chung bị chăn thả quá mức, nước ngầm bị bơm quá mức và không khí đầy carbon.</p>
      <p>Các biện pháp sửa chữa làm tài nguyên cư xử như thể có người sở hữu: giấy phép đánh bắt hoặc hạn ngạch sản lượng, một khoản phí trên mỗi thuyền, hoặc quyền sở hữu (một phần có thể mua bán của sản lượng đánh bắt).</p>`,
    cam: { target: [ST.commons + 1, 0, 0], az: -3, el: 3, dist: 35 }, lit: 'boats', look: {}, scene: 'commons',
    fig: "Thuyền đổ đến cho đến khi không còn gì",
  },
  {
    kicker: '6.4', title: "Thuế và trợ cấp trên mỗi đơn vị", sub: "ai trả, ai thiệt, mất bao nhiêu",
    body: `
      <p class="lede">Thuế trên mỗi đơn vị tạo ra một khoảng chênh giữa số người mua trả và số người bán giữ lại. Trong thị trường cạnh tranh không có ngoại ứng, nó làm giảm lượng và tạo ra tổn thất vô ích.</p>
      <p>Một thị trường cạnh tranh giả định, trước và sau khoản thuế ${usd(PT.t, 2)} mỗi đơn vị đánh vào người bán (cung tăng bằng mức thuế):</p>
      ${ptTable}
      <p>Thặng dư tiêu dùng giảm ${usd(PTS.cs - PTE.cs, 1)}k và thặng dư sản xuất giảm ${usd(PTS.ps - PTE.ps, 1)}k: tổng cộng ${usd(PTS.cs - PTE.cs + PTS.ps - PTE.ps, 1)}k. Chính phủ nhận ${usd(PTE.rev, 1)}k trong đó. Phần còn lại, ${usd(PTE.dwl, 1)}k, không về tay ai: tổn thất vô ích, các giao dịch giữa ${PTE.Q} và ${P0.Q} nghìn đơn vị mà thuế ngăn lại.</p>
      <p>Ai gánh thuế phụ thuộc vào <b>độ co giãn của cầu theo giá</b>, không phụ thuộc ai gửi tiền. Ở đây người mua trả thêm ${usd(PTE.Pb - P0.P, 2)} và người bán giữ lại ít hơn ${usd(P0.P - PTE.Ps, 2)}: người mua gánh ${pc(M.PT_BUY)}, vì cầu là phía kém co giãn hơn (dốc hơn). Đổi độ dốc cho nhau thì người mua sẽ gánh ${pc(PT.ss / (PT.ss - PT.ds))}. Phía kém co giãn hơn gánh nhiều thuế hơn; và cầu hay cung càng co giãn thì lượng càng giảm nhiều và tổn thất vô ích càng lớn.</p>
      <p><b>Trợ cấp</b> trên mỗi đơn vị hoạt động ngược lại: cung dịch xuống bằng mức trợ cấp, lượng tăng vượt qua lượng hiệu quả, người mua trả ít hơn và người bán nhận nhiều hơn, và chi phí của chính phủ vượt quá lợi ích của người mua và người bán một khoản tổn thất vô ích.</p>`,
    cam: { target: [ST.pertax, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'ptdwl', look: {}, scene: 'pertax',
    fig: "Khoảng chênh của một khoản thuế",
  },
  {
    kicker: '6.4', title: "Đánh thuế một nhà độc quyền", sub: "thuế khoán hay thuế trên mỗi đơn vị",
    body: `
      <p class="lede"><b>Thuế khoán</b> (một khoản cố định, bán bao nhiêu cũng vậy) chỉ làm thay đổi chi phí cố định. Nó không động đến chi phí biên, nên giá và lượng của doanh nghiệp không thay đổi. <b>Thuế trên mỗi đơn vị</b> làm tăng chi phí biên, nên doanh nghiệp làm ít hơn và tính giá cao hơn.</p>
      <p>Một hãng thuốc giả định có bằng sáng chế là nhà độc quyền. Nó làm ra lượng tại MR = MC và tính mức giá trên đường cầu phía trên đó:</p>
      ${monoTable}
      <ul>
        <li><b>Thuế trên mỗi đơn vị</b> ${usd(MO.t)} một liều: MC và ATC đều tăng ${usd(MO.t)}. MR = MC tại lượng nhỏ hơn, ${MU.Q} nghìn, và giá tăng lên ${usd(MU.P)}. Người tiêu dùng trả ${usd(MU.P - M0.P)} trong khoản thuế ${usd(MO.t)}; tổn thất vô ích của độc quyền tăng lên.</li>
        <li><b>Thuế khoán</b> ${usd(MO.T)}k: chỉ ATC tăng. MC không đổi, nên MR = MC tại cùng ${ML.Q} nghìn liều và ${usd(ML.P)}. Lợi nhuận giảm đúng bằng khoản thuế, từ ${usd(M0.profit)}k xuống ${usd(ML.profit)}k; không có gì khác thay đổi. Điều tương tự đúng với trợ cấp khoán, hoặc phí giấy phép.</li>
      </ul>
      <p>Vậy thuế khoán lấy bớt lợi nhuận của nhà độc quyền mà không làm sự kém hiệu quả của nó tệ hơn; thuế trên mỗi đơn vị làm nó tệ hơn. Quy tắc này giống nhau với mọi cấu trúc thị trường: chỉ sự thay đổi chi phí biên hoặc lợi ích biên mới làm thay đổi lượng.</p>`,
    cam: { target: [ST.mono, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'monotax', look: {}, scene: 'mono',
    fig: "MC dịch chuyển, hay chỉ ATC",
  },
  {
    kicker: '6.4', title: "Điều tiết một nhà độc quyền", sub: "giá trần, trợ cấp cho độc quyền tự nhiên, và chống độc quyền",
    body: `
      <p class="lede">Giá trần đặt lên một nhà độc quyền có thể <i>làm tăng</i> sản lượng của nó. Dưới giá độc quyền, mức trần trở thành doanh thu biên của doanh nghiệp, nên nó bán mọi đơn vị người mua muốn ở mức giá đó.</p>
      <p>Một công ty cấp nước giả định là một <b>độc quyền tự nhiên</b>: đường ống của nó tốn ${usd(R.F)}k mỗi tháng dù phục vụ bao nhiêu hộ, và mỗi hộ thêm tốn ${usd(R.mc)}, nên ATC giảm trên toàn bộ thị trường. Hình hạ mức trần xuống từ giá độc quyền:</p>
      ${regTable}
      <ul>
        <li><b>Không điều tiết</b>, nó tính ${usd(RM.P)}, phục vụ ${RM.Q} nghìn hộ và kiếm ${usd(M.regProfit(RM.P))}k.</li>
        <li><b>Giá hoàn vốn hợp lý</b>, P = ATC = ${usd(RF.P)}: nó phục vụ ${RF.Q} nghìn hộ và kiếm lợi nhuận bình thường. Hiệu quả hơn, nhưng vẫn còn một phần tổn thất vô ích.</li>
        <li><b>Giá tối ưu xã hội</b>, P = MC = ${usd(RE.P)}: nó phục vụ ${RE.Q} nghìn hộ, lượng hiệu quả phân bổ, không có tổn thất vô ích. Nhưng ATC tại đó là ${usd(M.rATC(RE.Q))}, nên nó lỗ ${usd(-M.regProfit(RE.P))}k mỗi tháng, toàn bộ chi phí cố định. Để tiếp tục hoạt động tại lượng hiệu quả, một độc quyền tự nhiên cần một <b>khoản trợ cấp khoán</b> cùng cỡ.</li>
      </ul>
      <p>Kiểm soát giá tác động khác nhau theo cấu trúc thị trường. Trong cạnh tranh hoàn hảo, giá trần có hiệu lực làm giảm lượng và gây thiếu hụt; với độc quyền, giá trần nằm giữa MC và giá độc quyền làm tăng lượng. Giá trần thấp hơn điểm MC gặp cầu gây thiếu hụt ở cả hai. Tương tự, mức lương tối thiểu đặt trong thị trường lao động độc quyền mua có thể làm tăng việc làm (Phần 5), trong khi ở thị trường cạnh tranh nó làm giảm.</p>
      <p><b>Chính sách chống độc quyền</b> cố gắng làm thị trường cạnh tranh hơn: chặn các vụ sáp nhập sẽ tạo ra sức mạnh thị trường, chia nhỏ các nhà độc quyền, và cấm ấn định giá của các doanh nghiệp thông đồng (ở Hoa Kỳ là Đạo luật Sherman năm 1890 và Đạo luật Clayton năm 1914).</p>`,
    cam: { target: [ST.reg, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'ceiling', look: {}, scene: 'reg',
    fig: "Giá trần hạ xuống P = MC",
  },
  {
    kicker: '6.5', title: "Đo lường bất bình đẳng", sub: "đường Lorenz và hệ số Gini",
    body: `
      <p class="lede"><b>Đường Lorenz</b> cho thấy tỷ trọng thu nhập của toàn bộ thuộc về 20%, 40%, 60% … hộ gia đình nghèo nhất. Nó càng võng xuống dưới đường bình đẳng, phân phối càng bất bình đẳng.</p>
      <p>Nếu mọi hộ có cùng thu nhập, 40% hộ nghèo nhất sẽ nhận 40% thu nhập: <b>đường bình đẳng</b> 45°. Các đường Lorenz thực tế cong xuống dưới nó. Của một quốc gia giả định, theo từng nhóm một phần năm hộ:</p>
      ${lorTable}
      <p><b>Hệ số Gini</b> tóm tắt đường cong bằng một con số: diện tích giữa đường bình đẳng và đường Lorenz (<i>A</i>) tính theo tỷ lệ với cả tam giác dưới đường bình đẳng (<i>A</i> + <i>B</i>). Nó chạy từ 0 (bình đẳng hoàn hảo) đến 1 (một hộ nhận tất cả). Ở đây nó giảm từ ${g(M.gini(M.LOR.k0))} với thu nhập thị trường xuống ${g(M.gini(M.LOR.k1))} sau thuế và chuyển giao. Gini cao hơn nghĩa là bất bình đẳng hơn.</p>
      <p>Đường Lorenz và hệ số Gini so sánh phân phối giữa các quốc gia, giữa các chính sách (trước và sau thuế, như ở đây) và theo thời gian. Mức thu nhập và tỷ lệ nghèo cũng khác biệt lớn trong một quốc gia, giữa các nhóm theo tuổi, giới tính và chủng tộc. Đề thi AP yêu cầu bạn đọc và so sánh các thước đo này, không phải vẽ đường Lorenz hay tính hệ số Gini.</p>
      <p>Thu nhập là một dòng chảy (thu nhập trong một năm); <b>của cải</b> là một lượng tồn kho (những gì một hộ sở hữu, trừ đi những gì nợ). Của cải thường được phân phối bất bình đẳng hơn nhiều so với thu nhập.</p>`,
    cam: { target: [ST.lorenz, 0.2, 0], az: -3, el: 3, dist: 27 }, lit: 'lorenz', look: {}, scene: 'lorenz',
    fig: "Cong xuống dưới đường bình đẳng",
  },
  {
    kicker: '6.5', title: "Nguồn gốc của bất bình đẳng", sub: "sản phẩm biên, và điều định hình chúng",
    body: `
      <p class="lede">Trên thị trường yếu tố sản xuất, mỗi yếu tố sản xuất được trả giá trị sản phẩm biên của nó. Những người khác nhau mang đến lượng và loại yếu tố khác nhau, nên thị trường tạo ra thu nhập khác nhau.</p>
      <p>Ba công nhân giả định ở cùng một doanh nghiệp, có sản phẩm bán với giá ${usd(W.P)} một đơn vị. Thêm một giờ của mỗi người làm ra ${W.mp.join(', ')} đơn vị, nên doanh nghiệp sẽ trả mỗi người giá trị của giờ đó: ${W.mp.map((m, i) => `${m} × ${usd(W.P)} = ${usd(M.WAGES[i])}`).join('; ')}. Thu nhập của họ chênh nhau ${M.WAGES.at(-1) / M.WAGES[0]} lần vì sản phẩm biên của họ chênh nhau.</p>
      <p>Các nguồn gốc của bất bình đẳng thu nhập và của cải gồm:</p>
      <ul>
        <li><b>Vốn nhân lực</b>: giáo dục, đào tạo và kỹ năng làm tăng sản phẩm biên.</li>
        <li><b>Vốn xã hội</b>: các mạng lưới và mối quan hệ mở ra việc làm và cơ hội.</li>
        <li><b>Thừa kế</b>: của cải để lại tạo ra thu nhập (tiền thuê, lãi suất, lợi nhuận) mà không cần lao động.</li>
        <li><b>Phân biệt đối xử</b>, trả cho một số nhóm ít hơn sản phẩm biên của họ hoặc ngăn họ làm một số công việc.</li>
        <li><b>Khả năng tiếp cận thị trường tài chính</b>: những người vay được có thể đầu tư vào giáo dục hoặc kinh doanh.</li>
        <li><b>Tính lưu động</b>: người ta có thể chuyển đến nơi công việc của họ có giá trị nhất hay không.</li>
        <li><b>Sức mạnh thương lượng</b> trong doanh nghiệp, công đoàn và gia đình.</li>
        <li><b>Cơ cấu thuế</b>: thuế lũy tiến và lũy thoái (trang tiếp theo).</li>
      </ul>`,
    cam: { target: [ST.wages, 0, 0], az: -3, el: 3, dist: 26 }, lit: 'wage', look: {}, scene: 'wages',
    fig: "Được trả giá trị của sản phẩm biên",
  },
  {
    kicker: '6.5', title: "Thuế và chuyển giao", sub: "lũy tiến, tỷ lệ và lũy thoái",
    body: `
      <p class="lede">Một loại thuế được đánh giá bằng <b>thuế suất trung bình</b>, tức thuế phải nộp tính theo tỷ lệ thu nhập, ở các mức thu nhập khác nhau. <b>Lũy tiến</b>: thuế suất tăng theo thu nhập. <b>Tỷ lệ</b> (thuế phẳng): giữ nguyên. <b>Lũy thoái</b>: giảm.</p>
      <p>Ba loại thuế giả định ở bốn mức thu nhập (nghìn đô la một năm), thuế phải nộp và thuế suất trung bình:</p>
      ${taxTable}
      <p>Với thuế lũy thoái, hộ có ${usd(T.inc[3])}k vẫn nộp nhiều đô la hơn (${usd(T.kinds[2].paid[3], 1)}k so với ${usd(T.kinds[2].paid[0], 1)}k) nhưng <i>tỷ trọng</i> thu nhập nhỏ hơn: ${pc(T.kinds[2].rates[3])} so với ${pc(T.kinds[2].rates[0])}. Hãy đánh giá theo thuế suất, không theo số tiền.</p>
      <ul>
        <li>Thuế thu nhập liên bang của Hoa Kỳ là lũy tiến: các bậc thu nhập cao hơn bị đánh thuế suất biên cao hơn.</li>
        <li>Thuế bán hàng thường là lũy thoái: các hộ nghèo hơn chi tiêu phần lớn hơn thu nhập của mình, nên nộp phần lớn hơn thu nhập đó vào thuế bán hàng.</li>
        <li>Thuế tiền lương có mức trần thu nhập, như thuế An sinh Xã hội của Hoa Kỳ, là lũy thoái trên mức trần.</li>
      </ul>
      <p><b>Các khoản chuyển giao</b> là các khoản thanh toán từ chính phủ mà không có hàng hóa hay dịch vụ nào được trao đổi lại: trợ cấp thất nghiệp, hỗ trợ thực phẩm, An sinh Xã hội. Thuế lũy tiến và các khoản chuyển giao đưa đường Lorenz về phía đường bình đẳng và hạ hệ số Gini, như ở trang trước. Thuế lũy thoái làm bất bình đẳng rộng hơn.</p>`,
    cam: { target: [ST.taxes, 0, 0], az: -3, el: 3, dist: 27 }, lit: 'rates', look: {}, scene: 'taxes',
    fig: "Thuế suất tăng, giữ nguyên, hoặc giảm",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const ne = s => { const e = M.negE(M.clk(s, 'neg')); return { e, o: N.eq(0, e) }; };
const po = s => { const e = M.posE(M.clk(s, 'pos')); return { e, o: P.eq(e, 0) }; };
const eq = s => M.effQ(M.clk(s, 'eff'));
const pg = s => M.pigAt(M.pigT(M.clk(s, 'pigou')));
const sb = s => M.subAt(M.subS(M.clk(s, 'subsidy')));
const pt = s => M.ptAt(M.ptT(M.clk(s, 'pertax')));
const mo = s => { const x = M.monoTax(M.clk(s, 'mono')); return { x, e: M.monoAt(x.t, x.T) }; };
const rp = s => M.regP(M.clk(s, 'reg'));
const goodPlate = G => ({ text: `${G.name}: ${G.rival ? 'rival' : 'non-rival'} và ${G.excl ? 'excludable' : 'non-excludable'}. ${G.key === 'public' ? "Thị trường cung cấp thiếu chúng vì người ăn theo; chính phủ thường cung cấp chúng." : G.key === 'common' ? "Mở cho tất cả nhưng cạn đi khi dùng, nên bị dùng quá mức." : G.key === 'club' ? "Bán cho thành viên; thêm một người dùng không tốn gì cho đến khi đông đúc." : "Thị trường cung cấp chúng một cách hiệu quả."}`, facts: () => [['examples', G.eg]] });
export const PLATES = {
  market: { text: "Thị trường hóa chất: cầu là lợi ích biên của người mua, cả tư nhân lẫn xã hội; cung là chi phí tư nhân biên của các doanh nghiệp.", facts: () => [['demand', `P = ${N.d0} − Q`], ["cung (MPC)", `P = ${N.s0} + Q`]] },
  meq: { text: "Nơi cầu gặp cung: lượng thị trường làm ra khi người mua và người bán chỉ cân nhắc chi phí và lợi ích của chính mình.", facts: () => [["Qm", `${NM.Q} nghìn thùng`], ['price', usd(NM.P)]] },
  msc: { text: "Chi phí xã hội biên: chi phí của doanh nghiệp cho một thùng cộng chi phí ngoại ứng của khói với thị trấn. Mũi tên xanh là chi phí ngoại ứng trên mỗi thùng.", facts: s => [['MEC', usd(ne(s).e)], ['MSC', "MPC + MEC"]] },
  opt: { text: "Điểm tối ưu xã hội, nơi lợi ích xã hội biên bằng chi phí xã hội biên.", facts: s => [['Q*', `${ne(s).o.Q.toFixed(1)} nghìn thùng`], ['price', usd(ne(s).o.P, 1)]] },
  dwl: { text: "Tổn thất vô ích: các thùng từ Q* đến Qm, mỗi thùng tốn xã hội nhiều hơn giá trị của nó. Sản xuất quá mức.", facts: s => { const { e, o } = ne(s); return [["đơn vị quá nhiều", (NM.Q - o.Q).toFixed(1)], ['area', `${usd((NM.Q - o.Q) * e / 2)}k mỗi tuần`], ["tại MEC đầy đủ", `½ × ${NM.Q - NO.Q} × ${usd(N.mec)} = ${usd(M.NEG_DWL)}k`]]; } },
  effmkt: { text: "Thị trường không có ngoại ứng: cầu là lợi ích xã hội biên và cung là chi phí xã hội biên, nên điểm cân bằng là lượng hiệu quả.", facts: () => [['Q*', `${NM.Q}`], ['P*', usd(NM.P)], ["tổng thặng dư lớn nhất", `${usd(M.TS)}k`]] },
  surplus: { text: "Tổng thặng dư trên các đơn vị làm ra: giá trị của chúng với người mua trừ chi phí với người bán.", facts: s => [['quantity', eq(s).toFixed(1)], ["tổng thặng dư", `${usd(M.surplusAt(eq(s)))}k`]] },
  effdwl: { text: "Tổn thất vô ích: thặng dư mất đi tại lượng khác lượng hiệu quả, do làm quá ít hoặc quá nhiều.", facts: s => [['quantity', eq(s).toFixed(1)], ["tổn thất vô ích", `${usd(M.effDWL(eq(s)))}k`]] },
  qline: { text: "Lượng làm ra, cùng lợi ích biên và chi phí biên của đơn vị cuối cùng: MSB trên cầu, MSC trên cung.", facts: s => { const q = eq(s); return [['MSB', usd(N.D(q), 1)], ['MSC', usd(N.S(q), 1)], ['', N.D(q) > N.S(q) + 0.5 ? "MSB > MSC: làm nhiều hơn" : N.S(q) > N.D(q) + 0.5 ? "MSC > MSB: làm ít đi" : "MSB = MSC"]]; } },
  posmkt: { text: "Thị trường mũi tiêm phòng cúm: cầu là lợi ích tư nhân biên của người mua; cung là chi phí biên, cả tư nhân lẫn xã hội.", facts: () => [["cầu (MPB)", `P = ${P.d0} − Q`], ['supply', `P = ${P.s0} + Q`], ['market', `${PM.Q} nghìn tại ${usd(PM.P)}`]] },
  msb: { text: "Lợi ích xã hội biên: lợi ích riêng của người mua cộng sự bảo vệ mũi tiêm mang lại cho người khác. Mũi tên xanh là lợi ích ngoại ứng trên mỗi mũi tiêm.", facts: s => [['MEB', usd(po(s).e)], ['MSB', "MPB + MEB"]] },
  posopt: { text: "Điểm tối ưu xã hội, nơi lợi ích xã hội biên bằng chi phí xã hội biên.", facts: s => [['Q*', `${po(s).o.Q.toFixed(1)} nghìn mũi tiêm`]] },
  posdwl: { text: "Tổn thất vô ích: các mũi tiêm từ Qm đến Q* có giá trị với xã hội hơn chi phí của chúng, nhưng không được mua. Sản xuất thiếu.", facts: s => { const { e, o } = po(s); return [["đơn vị quá ít", (o.Q - PM.Q).toFixed(1)], ['area', `${usd((o.Q - PM.Q) * e / 2)}k`]]; } },
  pigmkt: { text: "Thị trường hóa chất: cầu, cung trước thuế (MPC) và chi phí xã hội biên.", facts: () => [['MEC', usd(N.mec)], ['Q*', `${NO.Q}`]] },
  taxS: { text: "Cung với thuế trên mỗi đơn vị đánh vào người bán: chi phí biên của họ cộng thuế. Khi thuế bằng chi phí ngoại ứng, nó nằm trên MSC.", facts: s => [['tax', usd(pg(s).t)], ["thuế Pigou đầy đủ", usd(N.mec)]] },
  pigeq: { text: "Điểm cân bằng khi có thuế. Người mua trả Pb; người bán giữ lại Ps = Pb − thuế.", facts: s => { const a = pg(s); return [['Q', a.Q.toFixed(1)], ["Pb", usd(a.Pb, 1)], ["Ps", usd(a.Ps, 1)]]; } },
  pigrev: { text: "Doanh thu thuế: thuế trên mỗi thùng nhân với số thùng bán ra.", facts: s => [['revenue', `${usd(pg(s).rev)}k`]] },
  pigdwl: { text: "Tổn thất vô ích còn lại: những thùng vẫn được làm vượt quá Q*. Nó biến mất khi thuế bằng chi phí ngoại ứng.", facts: s => [["tổn thất vô ích", `${usd(pg(s).dwl, 1)}k`]] },
  submkt: { text: "Thị trường mũi tiêm phòng cúm: cầu trước trợ cấp (MPB), lợi ích xã hội biên và cung.", facts: () => [['MEB', usd(P.meb)], ['Q*', `${PO.Q}`]] },
  subD: { text: "Cầu với trợ cấp trên mỗi đơn vị cho người mua: lợi ích riêng của họ cộng khoản trợ cấp. Khi trợ cấp bằng lợi ích ngoại ứng, nó nằm trên MSB.", facts: s => [['subsidy', usd(sb(s).s)], ["trợ cấp Pigou đầy đủ", usd(P.meb)]] },
  subeq: { text: "Điểm cân bằng khi có trợ cấp. Người bán nhận Ps; người mua trả Pb = Ps − trợ cấp.", facts: s => { const a = sb(s); return [['Q', a.Q.toFixed(1)], ["Ps", usd(a.Ps, 1)], ["Pb", usd(a.Pb, 1)]]; } },
  subcost: { text: "Chi phí của khoản trợ cấp với chính phủ: trợ cấp trên mỗi mũi tiêm nhân với số mũi tiêm được mua.", facts: s => [['cost', `${usd(sb(s).cost)}k`]] },
  subdwl: { text: "Tổn thất vô ích còn lại: các mũi tiêm giữa lượng được mua và Q*.", facts: s => [["tổn thất vô ích", `${usd(sb(s).dwl, 1)}k`]] },
  ...Object.fromEntries(M.GOODS.map(G => [G.key, goodPlate(G)])),
  values: { text: "Cột đèn đường có giá trị bao nhiêu với từng người hàng xóm riêng lẻ. Mỗi giá trị đều nhỏ hơn chi phí của nó.", facts: () => F.vals.map((v, i) => [F.who[i], usd(v)]) },
  together: { text: "Ngọn đèn là không cạnh tranh, nên giá trị của nó với con phố là tổng của ba lợi ích.", facts: () => [['sum', `${usd(M.FREE_SUM)}`], ['cost', usd(F.cost)]] },
  cost: { text: "Chi phí của cột đèn đường. Cao hơn bất kỳ lợi ích đơn lẻ nào, thấp hơn tổng của chúng: đáng xây, nhưng không ai mua một mình.", facts: () => [['cost', usd(F.cost)]] },
  catch: { text: "Sản lượng mỗi thuyền: sản lượng đánh bắt hằng tuần của mỗi thuyền, giảm khi nhiều thuyền cùng dùng cái hồ.", facts: () => [["với n thuyền", `${C.a} − n tấn`]] },
  marg: { text: "Phần một thuyền nữa thêm vào tổng sản lượng của cái hồ: sản lượng của nó trừ đi phần nó lấy từ tất cả những thuyền khác.", facts: () => [["với n thuyền", `${C.a} − 2n tấn`], ["bằng chi phí tại", `${M.N_EFF} boats`]] },
  boatcost: { text: "Chi phí chạy một thuyền trong một tuần, tính bằng tấn cá.", facts: () => [['cost', `${C.cost} tonnes`]] },
  boats: { text: "Các thuyền đánh cá trên hồ. Mỗi thuyền tham gia khi sản lượng của chính nó lớn hơn chi phí, nên thuyền đổ đến cho đến khi sản lượng mỗi thuyền bằng chi phí.", facts: s => { const n = M.comN(M.clk(s, 'commons')); return [['boats', `${Math.round(n)}`], ["sản lượng mỗi thuyền", `${M.avgCatch(n).toFixed(1)} t`], ["lợi ích ròng", `${M.rent(n).toFixed(1)} t`], ["tiếp cận tự do / tốt nhất", `${M.N_OPEN} / ${M.N_EFF}`]]; } },
  ptmkt: { text: "Thị trường cạnh tranh không có ngoại ứng, trước khi có thuế.", facts: () => [['Q', `${P0.Q} thousand`], ['P', usd(P0.P, 2)]] },
  ptS: { text: "Cung với thuế trên mỗi đơn vị đánh vào người bán: được nâng lên bằng mức thuế tại mọi lượng.", facts: s => [['tax', usd(pt(s).t, 2)]] },
  pteq: { text: "Thị trường khi có thuế: người mua trả Pb, người bán giữ lại Ps, và lượng giảm.", facts: s => { const a = pt(s); return [['Q', a.Q.toFixed(1)], ["Pb", usd(a.Pb, 2)], ["Ps", usd(a.Ps, 2)]]; } },
  ptrev: { text: "Doanh thu thuế: thuế nhân với lượng bán ra, lấy từ thặng dư tiêu dùng và thặng dư sản xuất.", facts: s => [['revenue', `${usd(pt(s).rev, 1)}k`]] },
  ptdwl: { text: "Tổn thất vô ích: các giao dịch có giá trị với người mua hơn chi phí với người bán, bị thuế ngăn lại.", facts: s => [["tổn thất vô ích", `${usd(pt(s).dwl, 1)}k`], ["người mua gánh", pc(M.PT_BUY)]] },
  monomkt: { text: "Cầu và doanh thu biên của nhà độc quyền. MR giảm nhanh gấp đôi cầu.", facts: () => [['demand', `P = ${MO.a} − Q`], ['MR', `${MO.a} − 2Q`]] },
  monocost: { text: "Chi phí biên và chi phí tổng trung bình trước khi có thuế.", facts: () => [['MC', `${MO.c} + Q`], ["chi phí cố định", `${usd(MO.F)}k`]] },
  monotax: { text: "Các chi phí khi có thuế. Thuế trên mỗi đơn vị nâng MC và ATC; thuế khoán chỉ nâng ATC, nên MR = MC vẫn ở chỗ cũ.", facts: s => { const { x } = mo(s); return [['now', x.half ? `thuế khoán ${usd(x.T)}k` : `per-unit ${usd(x.t)}`]]; } },
  monoprofit: { text: "Lợi nhuận của nhà độc quyền: (P − ATC) × Q.", facts: s => [['profit', `${usd(mo(s).e.profit)}k`]] },
  monopt: { text: "Lượng tại MR = MC, và mức giá đọc lên trên đường cầu.", facts: s => { const { e } = mo(s); return [['Q', e.Q.toFixed(1)], ['P', usd(e.P, 1)], ['ATC', usd(e.atc, 1)]]; } },
  regmkt: { text: "Công ty cấp nước: một độc quyền tự nhiên. Chi phí cố định lớn đến mức ATC giảm trên toàn bộ thị trường.", facts: () => [["chi phí cố định", `${usd(R.F)}k`], ['MC', usd(R.mc)]] },
  regpts: { text: "Ba mức giá: không điều tiết (MR = MC), hoàn vốn hợp lý (P = ATC) và tối ưu xã hội (P = MC).", facts: () => [['unregulated', `${usd(RM.P)}, ${RM.Q}`], ["hoàn vốn hợp lý", `${usd(RF.P)}, ${RF.Q}`], ["P = MC", `${usd(RE.P)}, ${RE.Q}`]] },
  ceiling: { text: "Một mức giá trần. Dưới giá độc quyền, nó là doanh thu biên của doanh nghiệp cho đến đường cầu, nên doanh nghiệp phục vụ mọi hộ sẵn lòng trả mức đó.", facts: s => [['ceiling', usd(rp(s), 1)], ['homes', `${M.rQ(rp(s)).toFixed(1)} thousand`]] },
  regprofit: { text: "Lợi nhuận (trên ATC) hoặc lỗ (dưới ATC): (P − ATC) × Q. Tại P = MC, khoản lỗ là toàn bộ chi phí cố định.", facts: s => [['profit', `${usd(M.regProfit(rp(s)))}k`]] },
  regdwl: { text: "Tổn thất vô ích: các hộ đánh giá nước cao hơn chi phí biên của nó, không được phục vụ.", facts: s => [["tổn thất vô ích", `${usd(M.regDWL(rp(s)))}k`]] },
  equality: { text: "Đường bình đẳng: mỗi tỷ lệ hộ gia đình nhận cùng tỷ lệ thu nhập.", facts: () => [["Gini", '0']] },
  lorenz0: { text: "Đường Lorenz của thu nhập thị trường, trước thuế và chuyển giao.", facts: () => [["Gini", g(M.gini(M.LOR.k0)).toString()]] },
  lorenz: { text: "Đường Lorenz bây giờ: tỷ trọng thu nhập mà nhóm hộ nghèo nhất nhận được. Thuế và chuyển giao đưa nó về phía đường bình đẳng.", facts: s => [["Gini", M.gini(M.lorK(M.clk(s, 'lorenz'))).toFixed(2)]] },
  giniA: { text: "Diện tích A, giữa đường bình đẳng và đường Lorenz. Hệ số Gini là A ÷ (A + B).", facts: s => [["Gini", M.gini(M.lorK(M.clk(s, 'lorenz'))).toFixed(2)]] },
  giniB: { text: "Diện tích B, dưới đường Lorenz. A + B là toàn bộ tam giác dưới đường bình đẳng.", facts: () => [["A + B", "một nửa hình vuông"]] },
  output: { text: "Một giờ nữa của mỗi công nhân làm ra bao nhiêu: sản phẩm biên của cô ấy.", facts: () => W.mp.map((m, i) => [W.who[i], `${m} units`]) },
  wage: { text: "Mỗi mức lương: giá trị của sản phẩm biên, giá sản phẩm nhân với sản phẩm biên.", facts: () => W.mp.map((m, i) => [W.who[i], `${usd(M.WAGES[i])} một giờ`]) },
  rates: { text: "Thuế suất trung bình tại mỗi mức thu nhập: thuế phải nộp ÷ thu nhập. Tăng: lũy tiến; phẳng: tỷ lệ; giảm: lũy thoái.", facts: s => { const x = M.taxAt(M.clk(s, 'taxes')); return [['now', T.kinds[x.k].name], ...T.inc.map((y, i) => [`${usd(y)}k`, `${(100 * x.rates[i]).toFixed(0)}%`])]; } },
};
