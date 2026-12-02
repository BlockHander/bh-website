// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; Home and all its numbers are hypothetical.
import * as M from './model.js';
import { ST, NOW } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const sg = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(Math.round(v));
const b = v => `$${Math.abs(v)} tỉ`;
const pc = (x, n = 0) => `${(100 * Math.abs(x)).toFixed(n)}%`;
const V = M.BOPV, E0 = M.E0, ED = M.ED, ES = M.ES;
const eu = e => `€${e.toFixed(2)}`, us = v => `$${v.toFixed(2)}`;
// the ledger as a table
const bopTable = `<table class="data"><tr><th>Home, một năm (tỉ đô la)</th><th>ghi có +</th><th>ghi nợ −</th></tr>
  ${M.BOP.map(e => `<tr><td>${e.name}</td><td>${e.v > 0 ? e.v : ''}</td><td>${e.v < 0 ? -e.v : ''}</td></tr>`).join('')}
  <tr><th>tài khoản vãng lai (CA)</th><td colspan="2">${sg(M.CA)}</td></tr><tr><th>tài khoản vốn và tài chính (CFA)</th><td colspan="2">${sg(M.CFA)}</td></tr></table>`;
const Qs1 = M.Qs(M.DISEQ.hi), Qd1 = M.Qd(M.DISEQ.hi), Qs2 = M.Qs(M.DISEQ.lo), Qd2 = M.Qd(M.DISEQ.lo);
const xa = M.exportsAt, ma = M.importsAt, nx = M.nxAt;
const AD_DOWN = M.adEq(M.MULT * nx(ED.e));

export const PAGES = [
  {
    kicker: "Chương 6", title: "Nền kinh tế mở: thương mại và tài chính quốc tế", sub: "cán cân thanh toán, tỉ giá hối đoái và dòng vốn",
    body: `
      <p class="lede">Không nền kinh tế nào đóng kín. Nó bán cho phần còn lại của thế giới, mua từ họ, vay từ họ và cho họ vay, và mỗi khoản thanh toán đó đều chuyển từ đồng tiền này sang đồng tiền khác.</p>
      <p>Hình là bản ghi một năm các khoản thanh toán đó của <b>Home</b>, một nền kinh tế giả định có đồng tiền là đô la. Tiền chảy vào là ghi có, nằm bên phải; tiền chảy ra là ghi nợ, nằm bên trái. Home chi ở nước ngoài cho hàng hóa, dịch vụ và chuyển giao nhiều hơn số tiền kiếm được ở đó: thâm hụt tài khoản vãng lai ${b(M.CA)}, màu đỏ. Home bù khoảng chênh lệch bằng cách bán tài sản cho người nước ngoài: thặng dư tài khoản vốn và tài chính ${b(M.CFA)}, màu xanh. Hai khoản này cộng lại bằng không, năm nào cũng vậy, với mọi quốc gia.</p>
      <p>Chương này lần theo dòng tiền: <b>cán cân thanh toán</b> (6.1), <b>tỉ giá hối đoái</b> định giá một đồng tiền theo đồng tiền khác (6.2), thị trường xác định tỉ giá (6.3), điều gì làm thị trường đó thay đổi (6.4), đồng tiền đắt lên hay rẻ đi tác động thế nào đến xuất khẩu ròng và tổng cầu (6.5), và việc thay đổi lãi suất thực đưa vốn tài chính qua biên giới và khởi động cả chuỗi này ra sao (6.6).</p>
      <p>Đơn vị này chiếm 10–13% bài thi AP Macroeconomics. Đồ thị của nó, thị trường ngoại hối, là đồ thị bạn phải biết vẽ.</p>`,
    cam: { target: [ST.bop + 0.4, 0, 0], az: -8, el: 6, dist: 46 }, lit: 'cabar', look: {}, scene: 'bop',
    fig: "Mọi khoản thanh toán, vào và ra",
  },
  {
    kicker: '6.1', title: "Tài khoản vãng lai", sub: "thương mại, thu nhập và chuyển giao",
    body: `
      <p class="lede"><b>Cán cân thanh toán</b> (BOP) ghi lại mọi giao dịch của một quốc gia với phần còn lại của thế giới trong một kì, thường là một năm. Nó gồm hai phần: tài khoản vãng lai và tài khoản vốn và tài chính.</p>
      <p>Mọi giao dịch đưa tiền vào nước đó là <b>ghi có</b> (+); mọi giao dịch đưa tiền ra khỏi nước đó là <b>ghi nợ</b> (−).</p>
      <p><b>Tài khoản vãng lai</b> (CA) ghi lại ba khoản:</p>
      <ul>
        <li><b>Xuất khẩu ròng</b> hàng hóa và dịch vụ, tức <b>cán cân thương mại</b>: xuất khẩu (ghi có) trừ nhập khẩu (ghi nợ). Home: ${V.x} − ${-V.m} = ${sg(M.NX0)}, thâm hụt thương mại.</li>
        <li><b>Thu nhập ròng từ nước ngoài</b>: lãi, cổ tức và tiền lương mà cư dân Home kiếm được ở nước ngoài, trừ đi số tiền người nước ngoài kiếm được ở Home. Home: ${sg(V.inc)}.</li>
        <li><b>Chuyển giao một chiều ròng</b>: các khoản thanh toán một chiều không mua gì, như tiền người lao động gửi cho gia đình ở nước ngoài, quà tặng và viện trợ nước ngoài. Home: ${sg(V.tr)}.</li>
      </ul>
      <p>Vậy tài khoản vãng lai của Home là ${sg(M.NX0)} ${V.inc >= 0 ? '+' : '−'} ${Math.abs(V.inc)} ${V.tr >= 0 ? '+' : '−'} ${Math.abs(V.tr)} = <b>${sg(M.CA)}</b>, thâm hụt. Cán cân thương mại chỉ là một phần của tài khoản vãng lai, và mỗi cán cân đều có thể thặng dư hoặc thâm hụt.</p>
      <p>Hãy phân loại theo nơi tiền đi tới. Một cửa hàng ở Pháp mua quần jeans của Home: ghi có CA (xuất khẩu). Một gia đình ở Home mua xe hơi của Đức: ghi nợ CA (nhập khẩu). Một người lao động ở Home gửi tiền cho bố mẹ ở Mexico: ghi nợ CA (chuyển giao).</p>`,
    cam: { target: [ST.bop - 0.2, 1.6, 0], az: -8, el: 6, dist: 38 }, lit: 'caentries', look: {}, scene: 'bop',
    fig: "Thương mại, thu nhập, chuyển giao",
  },
  {
    kicker: '6.1', title: "Tài khoản vốn và tài chính", sub: "tài sản được mua và bán qua biên giới",
    body: `
      <p class="lede"><b>Tài khoản vốn và tài chính</b> (CFA) ghi lại các khoản chuyển vốn tài chính và việc mua bán tài sản giữa các quốc gia.</p>
      <p>Tài sản gồm cổ phiếu, trái phiếu, tiền gửi ngân hàng, bất động sản và cả doanh nghiệp (một công ty nước ngoài xây nhà máy là <b>đầu tư trực tiếp nước ngoài</b>). Không có hàng hóa nào qua biên giới, nhưng tiền thì có, nên áp dụng cùng một quy tắc:</p>
      <ul>
        <li>Người nước ngoài mua một tài sản của Home: tiền chảy vào, là một khoản <b>ghi có</b>, một <b>dòng vốn tài chính vào</b>. Một ngân hàng Nhật Bản mua trái phiếu chính phủ của Home là một ví dụ.</li>
        <li>Một cư dân Home mua tài sản nước ngoài: tiền chảy ra, là một khoản <b>ghi nợ</b>, một <b>dòng vốn tài chính ra</b>. Một công ty của Home mua nhà máy ở Mexico là một ví dụ.</li>
      </ul>
      <p>Home đã bán ${b(V.in)} tài sản cho người nước ngoài và mua ${b(V.out)} tài sản nước ngoài: CFA của Home là ${V.in} − ${-V.out} = <b>${sg(M.CFA)}</b>, là thặng dư, tức dòng vốn ròng chảy vào. CFA thâm hụt là dòng vốn ròng chảy ra.</p>
      <p>Hãy phân biệt tài sản với thu nhập mà nó mang lại. Mua một trái phiếu nước ngoài là khoản ghi nợ của CFA; tiền lãi trả mỗi năm sau đó là khoản ghi có của CA (thu nhập từ nước ngoài).</p>
      <p>Việc ngân hàng trung ương mua và bán ngoại tệ (dự trữ chính thức) cũng là giao dịch tài sản: Cục Phân tích Kinh tế Hoa Kỳ (BEA) ghi chúng vào tài khoản tài chính, còn trong chương trình AP, nơi cán cân thanh toán chỉ có CA và CFA, chúng thuộc về CFA. BEA báo cáo một tài khoản vốn nhỏ riêng và một tài khoản tài chính; chương trình AP gộp chúng làm một.</p>
    `,
    cam: { target: [ST.bop - 0.2, -1.6, 0], az: -8, el: 6, dist: 38 }, lit: 'cfaentries', look: {}, scene: 'bop',
    fig: "Tài sản bán ra, tài sản mua vào",
  },
  {
    kicker: '6.1', title: "Vì sao các tài khoản cân bằng", sub: "CA + CFA = 0",
    body: `
      <p class="lede">Tổng các khoản ghi có bằng tổng các khoản ghi nợ. Thâm hụt tài khoản vãng lai luôn được bù bằng thặng dư tài khoản vốn và tài chính có cùng độ lớn, và ngược lại.</p>
      ${bopTable}
      <p>Tổng ghi có của Home là ${M.CREDITS} và tổng ghi nợ là ${M.DEBITS}: CA + CFA = ${sg(M.CA)} + ${M.CFA} = 0. Trong hình, tổng cộng dồn, cộng xuống từng hàng, kết thúc đúng chỗ nó bắt đầu, tại số không.</p>
      <p>Vì sao phải như vậy: Home đã trả ${b(V.m)} cho hàng nhập khẩu. Những người nước ngoài nhận số đô la đó phải dùng nó vào việc gì đó. Họ mua hàng xuất khẩu của Home (ghi có CA), hoặc tài sản của Home (ghi có CFA). Đô la chi cho tài sản của Home là đô la không chi cho hàng hóa của Home, nên Home càng vay và bán tài sản ra nước ngoài thì càng nhập khẩu được nhiều hơn mức xuất khẩu.</p>
      <p>Cách tính: CA = xuất khẩu ròng + thu nhập ròng từ nước ngoài + chuyển giao ròng. Vì CA + CFA = 0, nếu đề cho CA thì CFA là số đối của nó. Số liệu đo được không bao giờ cộng đúng bằng không: BEA báo cáo một khoản chênh lệch thống kê cho phần bị bỏ sót.</p>
      <p>Một trường hợp thực tế: Hoa Kỳ có thâm hụt tài khoản vãng lai mỗi năm kể từ ${M.US.lastSurplus + 1}; năm 2024 khoảng $${(M.US.deficit2024 / 1000).toFixed(1)} nghìn tỉ (BEA). Nó được bù bằng dòng tài chính ròng chảy vào: người nước ngoài tính ròng đã mua tài sản của Hoa Kỳ, như trái phiếu kho bạc và cổ phiếu.</p>
    `,
    cam: { target: [ST.bop + 0.4, -0.2, 0], az: -5, el: 5, dist: 45 }, lit: 'sum', look: {}, scene: 'bop',
    fig: "Trở về không",
  },
  {
    kicker: '6.2', title: "Tỉ giá hối đoái", sub: "giá của một đồng tiền tính bằng đồng tiền khác",
    body: `
      <p class="lede">Trên thị trường ngoại hối, một đồng tiền được đổi lấy đồng tiền khác. Giá của một đồng tiền tính theo đồng tiền kia là <b>tỉ giá hối đoái</b>.</p>
      <p>Nếu một đô la đổi được ${eu(M.EX.e1)}, tỉ giá là ${M.EX.e1.toFixed(2)} <b>euro trên mỗi đô la</b>: giá của một đô la, tính bằng euro. Cùng tỉ giá ấy khi đảo lại là giá của một euro tính bằng đô la: 1 ÷ ${M.EX.e1.toFixed(2)} = ${us(1 / M.EX.e1)} trên mỗi euro. Hãy đọc đơn vị: đồng tiền đứng sau chữ <i>trên</i> là đồng tiền được định giá.</p>
      <p>Một đồng tiền <b>lên giá</b> khi nó có giá trị hơn so với đồng tiền kia: nó mua được nhiều hơn. Nó <b>mất giá</b> khi mua được ít hơn.</p>
      <p>Hình theo dõi một năm giả định. Ở trên, giá của một đô la tăng từ ${eu(M.eAtMonth(0))} lên ${eu(M.eAtMonth(6))} rồi giảm trở lại: khi nó tăng, đô la lên giá. Ở dưới, giá của một euro tính bằng đô la di chuyển ngược lại: khi đô la lên giá thì euro mất giá. Một đồng tiền không thể lên giá so với đồng tiền khác mà đồng tiền kia không mất giá so với nó.</p>
      <p>Khi cả hai đồng tiền đều thả nổi, như đô la và euro, các mức giá này do cầu và cung trên thị trường ngoại hối quyết định (6.3), và thay đổi từng phút.</p>
    `,
    cam: { target: [ST.rate - 0.6, -0.2, 0], az: -4, el: 4, dist: 38 }, lit: 'eur', look: {}, scene: 'rate',
    fig: "Đô la tính bằng euro, euro tính bằng đô la",
  },
  {
    kicker: '6.2', title: "Tính toán với tỉ giá hối đoái", sub: "giá hàng hóa qua biên giới, và một đồng tiền biến động bao nhiêu",
    body: `
      <p class="lede">Để định giá một hàng hóa bằng đồng tiền kia, hãy nhân hoặc chia cho tỉ giá hối đoái, tùy đơn vị yêu cầu.</p>
      <p>Quần jean của Home giá $${M.TAGS.usGood}. Với người châu Âu, ở mức ${eu(M.EX.e1)} trên mỗi đô la, chúng có giá $${M.TAGS.usGood} × ${M.EX.e1.toFixed(2)} €/$ = ${eu(M.inEuros(M.TAGS.usGood, M.EX.e1))}. Nếu đô la lên giá đến ${eu(M.EX.e2)}, cũng chiếc quần jean đó có giá ${eu(M.inEuros(M.TAGS.usGood, M.EX.e2))}.</p>
      <p>Một loại phô mai châu Âu giá €${M.TAGS.euGood}. Với người mua ở Home, ở mức ${eu(M.EX.e1)} trên mỗi đô la, nó có giá €${M.TAGS.euGood} ÷ ${M.EX.e1.toFixed(2)} €/$ = ${us(M.inDollars(M.TAGS.euGood, M.EX.e1))}; sau khi đô la lên giá, là ${us(M.inDollars(M.TAGS.euGood, M.EX.e2))}.</p>
      <p>Vậy đô la lên giá làm hàng của Home đắt hơn ở nước ngoài và hàng nước ngoài rẻ hơn ở Home: thẻ giá màu đỏ tăng còn thẻ màu xanh giảm. Đó là toàn bộ nội dung của 6.5 trong một dòng.</p>
      <p><b>Nó biến động bao nhiêu?</b> Đô la đi từ ${eu(M.EX.e1)} đến ${eu(M.EX.e2)}: nó lên giá (${M.EX.e2.toFixed(2)} − ${M.EX.e1.toFixed(2)}) ÷ ${M.EX.e1.toFixed(2)} = ${pc(M.pctChange(M.EX.e1, M.EX.e2))}. Euro đi từ ${us(1 / M.EX.e1)} đến ${us(1 / M.EX.e2)}: nó mất giá ${pc(M.pctChange(1 / M.EX.e1, 1 / M.EX.e2))}. Hai tỉ lệ phần trăm khác nhau, vì mỗi tỉ lệ được tính từ mức giá ban đầu của chính nó.</p>
    `,
    cam: { target: [ST.rate + 0.8, -0.6, 0], az: 6, el: 5, dist: 40 }, lit: 'tags', look: {}, scene: 'rate',
    fig: "Hai nhãn giá",
  },
  {
    kicker: '6.3', title: "Thị trường ngoại hối", sub: "cầu và cung của một đồng tiền",
    body: `
      <p class="lede"><b>Thị trường ngoại hối</b> là nơi các đồng tiền được giao dịch. Hãy vẽ thị trường của một đồng tiền như mọi thị trường khác, với giá của nó, tính bằng đồng tiền kia, trên trục tung.</p>
      <p>Thị trường đô la: trục tung là giá của một đô la, <b>euro trên mỗi đô la</b>; trục hoành là <b>lượng đô la</b>.</p>
      <ul>
        <li><b>Cầu về đô la</b> xuất phát từ cầu đối với hàng hóa, dịch vụ và tài sản tài chính của Home. Một người châu Âu mua quần jean hay trái phiếu của Home trước hết phải mua đô la. Đường cầu dốc xuống: đô la càng rẻ thì hàng hóa và tài sản của Home càng rẻ đối với người châu Âu, và họ càng muốn nhiều đô la hơn.</li>
        <li><b>Cung về đô la</b> xuất phát từ việc cư dân Home thanh toán bằng các đồng tiền khác. Để mua phô mai hay trái phiếu châu Âu, người mua ở Home bán đô la để lấy euro. Đường cung dốc lên: đô la càng đắt thì hàng châu Âu càng rẻ đối với Home, và càng có nhiều đô la được đưa ra bán.</li>
      </ul>
      <p>Với Home, hai đường cắt nhau tại <i>e</i>* = ${eu(E0.e)} trên mỗi đô la, với lượng giao dịch là ${b(E0.q)}.</p>
      <p>Trong kì thi, hãy ghi nhãn mọi thứ: cả hai trục (nêu tên cả hai đồng tiền), <i>D</i><sub>$</sub> và <i>S</i><sub>$</sub>, cùng tỉ giá và lượng cân bằng, <i>e</i><sub>1</sub> và <i>Q</i><sub>1</sub>. Ví dụ của chính College Board vẽ thị trường euro: đô la trên mỗi euro theo lượng euro.</p>
    `,
    cam: { target: [ST.fx, 0, 0], az: -4, el: 4, dist: 31 }, lit: 'dd', look: {}, scene: 'fx',
    fig: "Thị trường đô la",
  },
  {
    kicker: '6.3', title: "Cân bằng trên thị trường ngoại hối", sub: "dư thừa và thiếu hụt một đồng tiền",
    body: `
      <p class="lede">Tại <b>tỉ giá hối đoái cân bằng</b>, lượng cầu về một đồng tiền bằng lượng cung. Ở bất kì tỉ giá nào khác sẽ có dư thừa hoặc thiếu hụt, và tỉ giá thay đổi cho đến khi nó biến mất.</p>
      <p>Giả sử đô la được giao dịch ở mức ${eu(M.DISEQ.hi)}. Cư dân Home sẽ đưa ra ${b(Qs1)} để đổi lấy euro, nhưng người châu Âu chỉ muốn ${b(Qd1)}: <b>dư thừa</b> ${b(Qs1 - Qd1)}, là khoảng trống màu đỏ. Người bán đô la chấp nhận ít euro hơn cho mỗi đô la, và tỉ giá giảm xuống ${eu(E0.e)}.</p>
      <p>Tại ${eu(M.DISEQ.lo)}, người châu Âu muốn ${b(Qd2)} nhưng chỉ có ${b(Qs2)} được đưa ra: <b>thiếu hụt</b> ${b(Qd2 - Qs2)}. Người mua đẩy giá đô la lên, trở lại ${eu(E0.e)}.</p>
      <p>Đây là tỉ giá hối đoái <b>linh hoạt</b> (thả nổi): các lực thị trường đẩy nó về phía cân bằng, như ở mọi thị trường. Một chính phủ muốn giữ đồng tiền của mình ở tỉ giá khác phải tự mua hoặc bán đồng tiền đó để lấp khoảng trống, bằng dự trữ của mình.</p>
    `,
    cam: { target: [ST.fx + 0.6, 0, 0], az: 3, el: 4, dist: 31 }, lit: 'gap', look: {}, scene: 'fx',
    fig: "Quá đắt, quá rẻ",
  },
  {
    kicker: '6.4', title: "Thay đổi trong cầu về một đồng tiền", sub: "và hình phản chiếu của nó trên thị trường của đồng tiền kia",
    body: `
      <p class="lede">Bất cứ điều gì làm thay đổi lượng hàng hóa, dịch vụ hay tài sản của một quốc gia mà người nước ngoài muốn có đều làm dịch chuyển cầu về đồng tiền của nước đó, và làm thay đổi tỉ giá hối đoái cân bằng.</p>
      <p>Cầu về đô la <b>tăng</b> (dịch sang phải) khi:</p>
      <ul>
        <li><b>thị hiếu</b> của người châu Âu hướng về hàng hóa của Home;</li>
        <li><b>thu nhập</b> của châu Âu tăng, nên người châu Âu mua nhiều hàng nhập khẩu hơn, trong đó có hàng của Home;</li>
        <li><b>mức giá chung</b> của Home tăng chậm hơn của châu Âu, nên hàng của Home trở nên tương đối rẻ hơn;</li>
        <li><b>lãi suất thực</b> của Home tăng so với châu Âu, nên trái phiếu của Home trả tương đối nhiều hơn (6.6);</li>
        <li>các nhà giao dịch <b>kì vọng</b> đô la sẽ lên giá, và mua nó ngay bây giờ.</li>
      </ul>
      <p>Trong hình, cầu về đô la tăng ${b(M.FX.shift)} ở mọi tỉ giá. Đô la <b>lên giá</b> từ ${eu(E0.e)} lên ${eu(ED.e)}, và lượng giao dịch tăng từ ${b(E0.q)} lên ${b(ED.q)}.</p>
      <p>Thị trường euro ở dưới kể cùng câu chuyện từ phía bên kia. Để mua đô la, người châu Âu bán euro: <b>cung về euro</b> tăng, và euro <b>mất giá</b>, từ ${us(1 / E0.e)} xuống ${us(1 / ED.e)}. Khi một câu hỏi đề cập đến cả hai thị trường, hãy vẽ cả hai: cầu về một đồng tiền tăng là cung về đồng tiền kia tăng.</p>
    `,
    cam: { target: [ST.shift - 0.2, -0.2, 0], az: -4, el: 4, dist: 41 }, lit: 'dmove', look: { supply: 0 }, scene: 'shift',
    fig: "Cầu đô la tăng",
  },
  {
    kicker: '6.4', title: "Thay đổi trong cung một đồng tiền", sub: "khi nước Home muốn mua nhiều hơn từ nước ngoài",
    body: `
      <p class="lede">Bất cứ điều gì làm thay đổi lượng hàng hóa, dịch vụ hoặc tài sản của các nước khác mà cư dân một nước muốn mua đều làm dịch chuyển cung tiền tệ của nước đó.</p>
      <p>Cung đô la <b>tăng</b> (dịch chuyển sang phải) khi cư dân Home muốn mua nhiều hơn từ châu Âu:</p>
      <ul>
        <li><b>Thu nhập</b> của Home tăng, nên Home mua nhiều hàng nhập khẩu hơn;</li>
        <li>Thị hiếu của Home chuyển sang hàng hóa châu Âu;</li>
        <li>Mức giá của Home tăng nhanh hơn của châu Âu, nên hàng hóa châu Âu trở nên tương đối rẻ hơn (cầu về đô la cũng giảm);</li>
        <li>Lãi suất thực của châu Âu tăng so với Home, nên người gửi tiết kiệm của Home mua trái phiếu châu Âu.</li>
      </ul>
      <p>Trong hình, cung đô la tăng ${b(M.FX.shift)}: đồng đô la <b>mất giá</b> từ ${eu(E0.e)} xuống ${eu(ES.e)}. Ở phía đối ứng, người mua của Home đòi nhiều euro hơn: cầu về euro tăng và đồng euro lên giá, từ ${us(1 / E0.e)} lên ${us(1 / ES.e)}.</p>
      <p><b>Thuế quan và hạn ngạch.</b> Nếu Home đánh thuế quan hoặc đặt hạn ngạch lên hàng hóa châu Âu, Home mua ít hàng đó hơn, nên cung ít đô la hơn: cung đô la <b>giảm</b> (dịch chuyển sang trái) và đồng đô la lên giá.</p>
      <p>Hãy xét từng trường hợp qua hai bước: ai muốn mua hay bán đồng tiền nào, rồi đó là đường cong nào.</p>
    `,
    cam: { target: [ST.shift - 0.2, -0.2, 0], az: -4, el: 4, dist: 41 }, lit: 'dmove', look: { supply: 1 }, scene: 'shift',
    fig: "Cung đô la tăng",
  },
  {
    kicker: '6.4', title: "Chính sách và tỉ giá hối đoái", sub: "chính sách tiền tệ và chính sách tài khóa cũng làm các đồng tiền biến động",
    body: `
      <p class="lede">Chính sách tài khóa và tiền tệ làm thay đổi tổng cầu, sản lượng, mức giá và lãi suất, và qua đó là tỉ giá hối đoái.</p>
      <p><b>Chính sách tiền tệ.</b> Chính sách thắt chặt (ngân hàng trung ương tăng lãi suất chính sách, hoặc bán trái phiếu) làm tăng lãi suất trong ngắn hạn. Tài sản của Home trả lãi cao hơn, nên người nước ngoài mua nhiều hơn: cầu về đô la tăng (và người gửi tiết kiệm của Home gửi ra nước ngoài ít hơn, nên cung đô la giảm). Đồng đô la lên giá. Chính sách mở rộng làm giảm lãi suất, và đồng đô la mất giá.</p>
      <p><b>Chính sách tài khóa.</b> Chính sách tài khóa mở rộng được tài trợ bằng vay nợ làm tăng cầu về vốn vay và lãi suất thực: người gửi tiết kiệm nước ngoài mua trái phiếu của Home, cầu về đô la tăng, và đồng đô la lên giá (được theo dõi tiếp ở 6.6). Chính sách tài khóa thắt chặt tác động theo chiều ngược lại.</p>
      <table class="data"><tr><th>ở Home</th><th>đô la</th><th>đồng đô la</th></tr>
        <tr><td>lãi suất thực tăng</td><td>cầu ↑ (cung ↓)</td><td>lên giá</td></tr>
        <tr><td>mức giá tăng nhanh hơn nước ngoài</td><td>cầu ↓, cung ↑</td><td>mất giá</td></tr>
        <tr><td>thu nhập tăng</td><td>cung ↑</td><td>mất giá</td></tr>
        <tr><td>thuế quan đánh vào hàng nhập khẩu</td><td>cung ↓</td><td>lên giá</td></tr>
        <tr><td>thu nhập nước ngoài tăng</td><td>cầu ↑</td><td>lên giá</td></tr></table>
      <p>Chính sách mở rộng cũng làm tăng thu nhập của Home và do đó tăng nhập khẩu, một tác động theo chiều ngược lại. Trừ khi câu hỏi nhắc đến kênh này, hãy theo lãi suất.</p>
    `,
    cam: { target: [ST.shift + 0.2, -3.7, 0], az: -4, el: 4, dist: 28 }, lit: 'emkt', look: { supply: 0 }, scene: 'shift',
    fig: "Cùng một biến động, nhìn bằng euro",
  },
  {
    kicker: '6.5', title: "Tỉ giá hối đoái và xuất khẩu ròng", sub: "đồng tiền đắt hơn bán được ít hơn ở nước ngoài",
    body: `
      <p class="lede">Khi một đồng tiền lên giá, xuất khẩu của nước đó giảm và nhập khẩu tăng, nên xuất khẩu ròng giảm. Khi nó mất giá, xuất khẩu ròng tăng.</p>
      <p>Đồng đô la đắt hơn làm hàng hóa của Home đắt hơn đối với người châu Âu (chiếc quần jeans ở 6.2) và hàng hóa châu Âu rẻ hơn đối với người mua của Home. Người châu Âu mua ít hàng của Home hơn; Home mua nhiều hàng của châu Âu hơn.</p>
      <table class="data"><tr><th>euro trên mỗi đô la</th><th>xuất khẩu</th><th>nhập khẩu</th><th>xuất khẩu ròng</th></tr>
        ${[M.NXRANGE.lo, M.TRADE.e0, M.NXRANGE.hi].map(e => `<tr><td>${e.toFixed(2)}</td><td>${xa(e)}</td><td>${ma(e)}</td><td>${sg(nx(e))}</td></tr>`).join('')}</table>
      <p>(Tỉ đô la một năm, số liệu giả định.) Khi tỉ giá trong hình dao động giữa ${eu(M.NXRANGE.lo)} và ${eu(M.NXRANGE.hi)}, xuất khẩu ròng của Home dao động giữa ${sg(nx(M.NXRANGE.lo))} và ${sg(nx(M.NXRANGE.hi))}.</p>
      <p>Kết hợp với 6.4: bất cứ điều gì làm một đồng tiền lên giá đều làm giảm xuất khẩu ròng, và bất cứ điều gì làm nó mất giá đều làm tăng xuất khẩu ròng. Thu nhập nước ngoài tăng là một ngoại lệ cần lưu ý: nó trực tiếp làm tăng cầu về hàng xuất khẩu của Home, ngay cả khi đồng đô la lên giá.</p>
    `,
    cam: { target: [ST.nx - 1.6, 0, 0], az: -4, el: 5, dist: 36 }, lit: 'nxbar', look: {}, scene: 'nx',
    fig: "Đô la đắt hơn bán được ít hơn",
  },
  {
    kicker: '6.5', title: "Xuất khẩu ròng và tổng cầu", sub: "tỉ giá hối đoái tác động đến sản lượng và giá cả",
    body: `
      <p class="lede">Xuất khẩu ròng là một phần của tổng cầu (<i>C</i> + <i>I</i> + <i>G</i> + <i>X</i><sub>n</sub>). Xuất khẩu ròng giảm làm AD dịch sang trái; xuất khẩu ròng tăng làm AD dịch sang phải.</p>
      <p>Mức dịch chuyển lớn hơn mức thay đổi của xuất khẩu ròng: doanh thu xuất khẩu mất đi là thu nhập mất đi, và điều đó lại làm giảm chi tiêu. Với xu hướng tiêu dùng cận biên là ${M.MPC}, số nhân chi tiêu là 1 ÷ (1 − ${M.MPC}) = ${M.MULT}.</p>
      <p>Khi đồng đô la lên giá đến ${eu(M.NXRANGE.hi)}, xuất khẩu ròng của Home giảm ${b(nx(M.NXRANGE.hi))}, và AD dịch sang trái ${M.MULT} × ${Math.abs(nx(M.NXRANGE.hi))} = ${b(M.MULT * nx(M.NXRANGE.hi))} tại mọi mức giá. Trong ngắn hạn, GDP thực giảm (xuống ${AD_DOWN.y.toFixed(0)} từ ${M.ADAS.yf} trong hình), mức giá giảm (xuống ${AD_DOWN.p.toFixed(1)} từ ${M.ADAS.p0}), và thất nghiệp tăng.</p>
      <p>Sự mất giá tác động ngược lại: xuất khẩu ròng tăng, AD dịch sang phải, sản lượng và mức giá tăng. Một nước đang suy thoái được giúp đỡ nhờ đồng tiền yếu hơn; một nước gần mức toàn dụng lao động thì chịu áp lực lạm phát.</p>
      <p>Trong bài thi, hãy đi hết chuỗi đến đúng điểm mà câu hỏi yêu cầu: đồng tiền → xuất khẩu ròng → AD → sản lượng thực, mức giá và thất nghiệp.</p>
    `,
    cam: { target: [ST.nx + 0.2, 0, 0], az: 3, el: 4, dist: 38 }, lit: 'adshift', look: {}, scene: 'nx',
    fig: "Xuất khẩu ròng làm dịch chuyển AD",
  },
  {
    kicker: '6.6', title: "Lãi suất thực và dòng vốn", sub: "tiền tiết kiệm chảy đến nơi sinh lời cao hơn",
    body: `
      <p class="lede">Dòng vốn tài chính chảy về nước có lãi suất thực tương đối cao hơn.</p>
      <p>Trong nền kinh tế mở, người gửi tiết kiệm có thể mua tài sản ở bất cứ đâu. Chênh lệch lãi suất thực giữa các nước làm thay đổi giá trị tương đối của tài sản trong nước và nước ngoài: khi lãi suất thực của Home tăng từ ${M.R0.r}% lên ${M.R1.r}% trong khi lãi suất của châu Âu giữ nguyên, trái phiếu của Home trở thành lựa chọn tốt hơn.</p>
      <p>Người gửi tiết kiệm châu Âu mua chúng, đó là một <b>dòng vốn tài chính chảy vào</b> Home: một khoản ghi có trong tài khoản vốn và tài chính của Home. Để thanh toán, trước hết họ phải mua đô la, nên <b>cầu về đô la tăng</b> và đồng đô la <b>lên giá</b>, ở đây từ ${eu(E0.e)} lên ${eu(ED.e)}. (Người gửi tiết kiệm của Home cũng giữ nhiều tiền tiết kiệm hơn trong nước, nên cung đô la giảm, tác động cùng chiều.)</p>
      <p>Lãi suất thực tương đối của Home giảm thì xảy ra điều ngược lại: vốn chảy ra, cầu về đô la giảm, và đồng đô la mất giá.</p>
      <p>Các ngân hàng trung ương có thể tác động đến lãi suất trong nước trong ngắn hạn, và do đó đến dòng vốn ròng chảy vào. Khi Fed tăng lãi suất chính sách, lãi suất của Hoa Kỳ tăng so với các nước khác và đồng đô la có xu hướng lên giá.</p>
    `,
    cam: { target: [ST.chain + 0.8, 0.6, 0], az: -3, el: 5, dist: 56 }, lit: 'inflow', look: {}, scene: 'chain',
    fig: "Dòng vốn chảy vào",
  },
  {
    kicker: '6.6', title: "Vốn vay trong nền kinh tế mở", sub: "dòng vốn chảy vào làm tăng cung vốn vay",
    body: `
      <p class="lede">Dòng vốn chảy vào là tiền tiết kiệm của nước ngoài được cho vay tại Home: nó làm tăng cung vốn vay ở đó. Dòng vốn chảy ra làm giảm cung vốn vay.</p>
      <p>Trên đồ thị thị trường vốn vay (lãi suất thực theo lượng vốn vay), chính phủ Home vay thêm ${b(M.LF.borrow)}: cầu về vốn vay dịch sang phải, và lãi suất thực tăng từ ${M.R0.r}% lên ${M.R1.r}%.</p>
      <p>Lãi suất cao hơn thu hút ${b(M.LF.inflow)} tiền tiết kiệm của nước ngoài: cung vốn vay dịch sang phải, màu xanh. Lãi suất ổn định ở mức ${M.R2.r}%, thấp hơn mức của nền kinh tế đóng, và lượng vốn được cho vay tăng từ ${b(M.R0.q)} lên ${b(M.R2.q)}.</p>
      <p>Số vốn đó đến từ nước ngoài, nên cung vốn vay của châu Âu giảm và lãi suất thực của châu Âu tăng nhẹ. Các dòng vốn tiếp tục cho đến khi khoảng chênh lệch đã khởi đầu chúng thu hẹp lại.</p>
      <p>Một câu hỏi có thể yêu cầu bạn biểu diễn bất kỳ điều nào trong số này: thị trường vốn vay (lãi suất), thị trường ngoại hối (đồng tiền), hoặc cả hai. Hãy nêu nhân tố dịch chuyển ở mỗi thị trường: ở đây việc chính phủ vay nợ làm dịch chuyển cầu về vốn vay; dòng vốn chảy vào làm dịch chuyển cung vốn vay và cầu về đô la.</p>
    `,
    cam: { target: [ST.chain - 4.0, 2.8, 0], az: -4, el: 5, dist: 23 }, lit: 'lf', look: {}, scene: 'chain',
    fig: "Tiết kiệm nước ngoài cho Home vay",
  },
  {
    kicker: '6.6', title: "Cả chuỗi tác động", sub: "từ lãi suất đến tổng cầu",
    body: `
      <p class="lede">Một thay đổi, bốn đồ thị. Các câu hỏi AP thường yêu cầu bạn theo dõi đến cùng.</p>
      <ol>
        <li><b>Vốn vay.</b> Chính phủ Home chi thêm ${b(M.SPEND)} và vay để trang trải: cầu về vốn vay tăng, và lãi suất thực tăng từ ${M.R0.r}% (lên ${M.R2.r}% khi tiền tiết kiệm nước ngoài đổ vào).</li>
        <li><b>Thị trường đô la.</b> Vốn tài chính chảy vào; người nước ngoài mua đô la để mua trái phiếu của Home. Cầu về đô la tăng, và đồng đô la lên giá từ ${eu(E0.e)} lên ${eu(ED.e)}.</li>
        <li><b>Xuất khẩu ròng.</b> Xuất khẩu giảm từ ${xa(E0.e)} xuống ${xa(ED.e)} và nhập khẩu tăng từ ${ma(E0.e)} lên ${ma(ED.e)}: xuất khẩu ròng giảm ${b(M.NXC)}.</li>
        <li><b>Tổng cầu.</b> Khoản chi tiêu đẩy AD sang phải ${M.MULT} × ${M.SPEND} = ${b(M.PUSH)}; xuất khẩu ròng giảm kéo nó lại ${M.MULT} × ${Math.abs(M.NXC)} = ${b(M.DROP)}. Cuối cùng AD nằm bên phải vị trí ban đầu ${b(M.PUSH + M.DROP)}.</li>
      </ol>
      <p>Một phần của sự mở rộng tài khóa bị rò rỉ qua đồng đô la mạnh hơn: xuất khẩu ròng bị lấn át, cũng như đầu tư tư nhân bị lấn át bởi lãi suất cao hơn (hình bỏ qua điều này để chỉ cho thấy xuất khẩu ròng).</p>
      <p>Chính sách tiền tệ mở rộng chạy chuỗi này theo chiều ngược lại và tự củng cố: lãi suất thấp hơn, vốn chảy ra, đồng đô la yếu hơn, xuất khẩu ròng cao hơn, và AD dịch sang phải xa hơn nữa.</p>
    `,
    cam: { target: [ST.chain + 0.6, -0.2, 0], az: -3, el: 4, dist: 55 }, lit: 'adc', look: {}, scene: 'chain',
    fig: "Lãi suất, vốn, tiền tệ, thương mại, sản lượng",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const bopA = s => M.bopAt(M.uOf(s, 'bop'));
const fxE = s => M.fxRate(M.uOf(s, 'fx'));
const shiftNow = s => { const u = M.shiftU(M.uOf(s, 'shift')), w = NOW.supply; return M.fxEq(u * (1 - w), u * w); };
const chain = s => M.chainVals(M.chainAt(M.uOf(s, 'chain')));
export const PLATES = {
  caentries: { text: "Các khoản mục của tài khoản vãng lai, theo thứ tự rơi xuống: xuất khẩu (ghi có), nhập khẩu (ghi nợ), thu nhập ròng từ nước ngoài, chuyển giao đơn phương ròng. Mỗi khoản bắt đầu từ điểm khoản trước kết thúc: tổng lũy kế.", facts: () => [['exports', `+${V.x}`], ['imports', `${sg(V.m)}`], ["thu nhập ròng", sg(V.inc)], ["chuyển giao ròng", sg(V.tr)]] },
  cfaentries: { text: "Tài sản bán cho người nước ngoài mang tiền vào, là một khoản ghi có (dòng vào); tài sản mua ở nước ngoài đưa tiền ra, là một khoản ghi nợ (dòng ra).", facts: () => [["nước ngoài mua tài sản của Home", `+${V.in}`], ["Home mua tài sản nước ngoài", sg(V.out)]] },
  cabar: { text: "Cán cân vãng lai: xuất khẩu ròng + thu nhập ròng từ nước ngoài + chuyển giao ròng. Dưới 0 là thâm hụt.", facts: () => [["cán cân thương mại", sg(M.NX0)], ["tài khoản vãng lai", sg(M.CA)]] },
  cfabar: { text: "Cán cân vốn và tài chính: thặng dư, tức dòng vốn tài chính chảy vào ròng, đúng bằng mức thâm hụt cán cân vãng lai.", facts: () => [['CFA', sg(M.CFA)], ['CA', sg(M.CA)]] },
  sum: { text: "Cán cân thanh toán: mỗi khoản có đều được bù bằng một khoản nợ, nên CA + CFA = 0. Tổng lũy kế quay về 0.", facts: s => { const a = bopA(s); return [["các khoản mục trong", `${M.bopShown(M.uOf(s, 'bop'))} of ${M.BOP.length}`], ['credits', `${M.CREDITS}`], ['debits', `${M.DEBITS}`], ["CA + CFA", a.sum > 0.5 ? '0' : '…']]; } },
  eur: { text: "Giá của một đô la tính bằng euro trong một năm giả định. Tăng: đồng đô la lên giá. Giảm: đồng đô la mất giá.", facts: s => { const e = M.eAtMonth(M.monthAt(s)); return [["euro trên mỗi đô la", e.toFixed(3)]]; } },
  usd: { text: "Giá của một euro tính bằng đô la: nghịch đảo của số euro trên một đô la. Nó luôn biến động ngược chiều.", facts: s => { const e = M.eAtMonth(M.monthAt(s)); return [["đô la trên mỗi euro", (1 / e).toFixed(3)], ["tích của hai tỉ giá", '1']]; } },
  tags: { text: `Chiếc quần jeans giá $${M.TAGS.usGood} của nước nhà tính bằng euro (× euro trên đô la), và miếng phô mai giá €${M.TAGS.euGood} của châu Âu tính bằng đô la (÷ euro trên đô la).`, facts: s => { const e = M.eAtMonth(M.monthAt(s)); return [["quần jean tính bằng euro", eu(M.inEuros(M.TAGS.usGood, e))], ["phô mai tính bằng đô la", us(M.inDollars(M.TAGS.euGood, e))]]; } },
  dd: { text: "Cầu về đô la: người châu Âu muốn mua hàng hóa, dịch vụ và tài sản của nước nhà phải mua đô la. Đường cầu dốc xuống: đô la rẻ hơn khiến tất cả những thứ đó rẻ hơn đối với họ.", facts: () => [["Qd", `${M.FX.d0} − ${M.FX.ds}e`], ["tại e*", `${E0.q}`]] },
  ss: { text: "Cung về đô la: cư dân nước nhà bán đô la để lấy euro, nhằm mua hàng hóa, dịch vụ và tài sản của châu Âu. Đường cung dốc lên: đô la đắt hơn khiến hàng châu Âu rẻ hơn đối với họ.", facts: () => [["Qs", `${M.FX.s0} + ${M.FX.ss}e`], ["tại e*", `${E0.q}`]] },
  gap: { text: "Ở tỉ giá cao hơn mức cân bằng, lượng đô la được chào bán nhiều hơn lượng cần mua, tức dư thừa, và tỉ giá giảm; thấp hơn mức đó là thiếu hụt, và tỉ giá tăng.", facts: s => { const e = fxE(s); return [["tỉ giá hiện tại", eu(e)], ["lượng cầu", M.Qd(e).toFixed(0)], ["lượng cung", M.Qs(e).toFixed(0)], ['gap', f(M.Qs(e) - M.Qd(e), 0)]]; } },
  eq: { text: "Nơi cầu và cung cắt nhau: tỉ giá cân bằng và lượng đô la được giao dịch.", facts: () => [['e*', eu(E0.e)], ['Q*', b(E0.q)]] },
  dmkt: { text: "Thị trường đô la trước khi thay đổi: cầu D$1 và cung S$1 cắt nhau tại e1.", facts: () => [['e1', eu(E0.e)], ['Q1', `${E0.q}`]] },
  dmove: { text: "Đường dịch chuyển có màu đỏ. Cầu về đô la tăng làm giá đô la tăng: đồng đô la lên giá. Cung tăng làm giá giảm: đồng đô la mất giá.", facts: s => { const q = shiftNow(s); return [["euro trên mỗi đô la", q.e.toFixed(3)], ["lượng đô la", q.q.toFixed(0)]]; } },
  apprec: { text: "Mũi tên trên trục giá: giá của đô la tính bằng euro đã thay đổi bao nhiêu.", facts: s => { const q = shiftNow(s); return [['from', eu(E0.e)], ['to', eu(q.e)], ['change', `${q.e >= E0.e ? '+' : '−'}${pc(M.pctChange(E0.e, q.e), 1)}`]]; } },
  emkt: { text: "Thị trường euro, định giá bằng đô la trên mỗi euro: hình ảnh phản chiếu của thị trường đô la. Người châu Âu mua đô la là cung euro; cư dân nước nhà mua euro là cầu euro. Giá của nó luôn bằng 1 ÷ (euro trên đô la).", facts: s => { const q = shiftNow(s); return [["đô la trên mỗi euro", (1 / q.e).toFixed(3)], ['before', (1 / E0.e).toFixed(3)]]; } },
  gauge: { text: "Tỉ giá hối đoái dao động giữa đồng đô la yếu và đồng đô la mạnh.", facts: s => [["euro trên mỗi đô la", M.nxRate(s).toFixed(3)]] },
  trade: { text: "Xuất khẩu của nước nhà giảm khi đô la đắt hơn; nhập khẩu tăng.", facts: s => { const e = M.nxRate(s); return [['exports', xa(e).toFixed(0)], ['imports', ma(e).toFixed(0)]]; } },
  nxbar: { text: "Xuất khẩu ròng: xuất khẩu trừ nhập khẩu. Chúng giảm khi đô la lên giá và tăng khi đô la mất giá.", facts: s => [["xuất khẩu ròng", sg(nx(M.nxRate(s)))]] },
  adas: { text: "Tổng cầu và tổng cung của nước nhà. AD1 là vị trí của AD khi xuất khẩu ròng bằng 0.", facts: () => [["sản lượng ở mức toàn dụng", `${M.ADAS.yf}`], ["mức giá tại AD1", `${M.ADAS.p0}`]] },
  adshift: { text: "AD hiện tại: dịch chuyển bằng mức thay đổi của xuất khẩu ròng nhân với số nhân chi tiêu.", facts: s => { const n = nx(M.nxRate(s)), q = M.adEq(M.MULT * n); return [["thay đổi xuất khẩu ròng", sg(n)], ["dịch chuyển của AD", sg(M.MULT * n)], ["GDP thực", q.y.toFixed(0)], ["mức giá chung", q.p.toFixed(1)]]; } },
  lf: { text: "Thị trường vốn vay của nước nhà. Chính phủ vay nợ làm cầu dịch sang phải (đỏ); dòng vốn chảy vào làm cung dịch sang phải (xanh).", facts: s => { const v = chain(s); return [["lãi suất thực", `${v.r.toFixed(2)}%`], ["vốn cho vay", v.q.toFixed(0)]]; } },
  inflow: { text: "Tiền tiết kiệm nước ngoài bị thu hút bởi lãi suất thực cao hơn của nước nhà: một dòng vốn tài chính chảy vào, một khoản có trong CFA của nước nhà.", facts: () => [['inflow', b(M.LF.inflow)], ["Tỉ giá trong nước", `${M.R0.r}% → ${M.R1.r}%`]] },
  fxc: { text: "Người nước ngoài mua trái phiếu của nước nhà phải mua đô la: cầu về đô la tăng và đồng đô la lên giá.", facts: s => [["euro trên mỗi đô la", chain(s).e.toFixed(3)]] },
  nxc: { text: "Đô la đắt hơn: xuất khẩu giảm, nhập khẩu tăng, xuất khẩu ròng giảm.", facts: s => { const v = chain(s); return [['exports', v.x.toFixed(0)], ['imports', v.m.toFixed(0)], ["xuất khẩu ròng", sg(v.nx)]]; } },
  adc: { text: "AD bị đẩy sang phải bởi chi tiêu và bị kéo lùi một phần do xuất khẩu ròng giảm.", facts: s => { const v = chain(s), q = M.adEq(v.shift); return [["dịch chuyển của AD", sg(v.shift)], ["GDP thực", q.y.toFixed(0)], ["mức giá chung", q.p.toFixed(1)]]; } },
};
