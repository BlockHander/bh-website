// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const f = M.f;
const TS_EX = M.tend(M.NACH, M.PS_EX), DRIVE_P = M.DRIVE_EX.h * M.DRIVE_EX.d;
const lastW = M.CET.weeks;

export const PAGES = [
  {
    kicker: "Chương 14", title: "Tâm lí học thể thao", sub: "tính cách: đặc điểm và tình huống",
    body: `
      <p class="lede">Tính cách là tập hợp các đặc điểm làm cho mỗi người độc nhất và định hình cách họ có xu hướng nghĩ, cảm nhận và hành xử. Các nhà tâm lí học thể thao hỏi liệu nó có dự đoán được ai chơi thể thao và ai thành công hay không.</p>
      <ul>
        <li><b>Các thuyết đặc điểm</b> cho rằng hành vi đến từ những đặc điểm ổn định, bền vững bên trong con người. Eysenck mô tả hai chiều: <b>hướng nội–hướng ngoại</b> và <b>ổn định–bất ổn cảm xúc</b>. Bốn góc của chúng tương ứng với các khí chất cổ:</li>
      </ul>
      ${tbl(['type', 'meaning'], M.QUADS.map(q => [q.name, q.is]))}
      <p>Các thuyết đặc điểm dự đoán hành vi kém: một đặc điểm mô tả điều ai đó thường làm, không phải điều họ sẽ làm vào một ngày cụ thể. Một cầu thủ bình tĩnh khi tập có thể hung hăng trong một trận chung kết.</p>
      <p><b>Quan điểm tương tác</b> kết hợp cả hai: hành vi là hàm của con người và môi trường, <b>B = f(P, E)</b>. Trong hình, chấm xanh là vị trí đặc điểm của một cầu thủ bóng bầu dục giả định; chấm đỏ là hành vi phát sinh trong mỗi tình huống trong ${M.SITUATIONS.length} tình huống. Huấn luyện viên dùng quan điểm này khi dự đoán một vận động viên sẽ phản ứng ra sao dưới áp lực, thay vì chỉ dựa vào một bài kiểm tra tính cách.</p>`,
    cam: { target: [ST.traits + 1, 5.2, 0], az: -6, el: 8, dist: 54 }, lit: 'behavior', look: {}, scene: 'traits',
    fig: "Đặc điểm và tình huống",
  },
  {
    kicker: "C.1.1 · IB SEHS HL", title: "Học một tính cách", sub: "học tập xã hội và sự thay đổi tính cách",
    body: `
      <p class="lede">Thuyết học tập xã hội (Bandura) cho rằng hành vi, kể cả phần lớn điều ta gọi là tính cách, được học bằng cách quan sát người khác và sao chép điều được củng cố.</p>
      ${tbl(['process', "điều gì xảy ra"], M.BANDURA.map(b => [b.name, b.is]))}
      <p>Trong hình, cung màu xanh là cú ném của một người làm mẫu thành thạo. Người quan sát chú ý, ghi nhớ, cố tái hiện và có động lực để tiếp tục thử: mỗi lần thử giữ lại ${f(100 * M.MISS_R)}% sai số của lần trước, nên đến lần thứ tư, sai số là ${f(100 * M.miss(3) / M.MISS0)}% của lần đầu (minh họa).</p>
      <p>Người làm mẫu được sao chép nhiều nhất khi họ có <b>địa vị cao</b> (một cầu thủ chuyên nghiệp, một đội trưởng), <b>giống</b> người quan sát (tuổi, giới tính, môn thể thao) và được <b>thưởng</b> cho điều họ làm. Đó là cách sự hung hăng, tinh thần thể thao hay một thói quen trước cú đánh lan ra trong một đội.</p>
      <p><b>Thay đổi tính cách</b>: các đặc điểm khá ổn định, nhưng không cố định. Tính cách có thể thay đổi qua sự trưởng thành, qua các vai trò và trải nghiệm mới (trở thành đội trưởng, một chấn thương), và qua học tập xã hội. Tham gia thể thao lâu dài có thể hình thành các đặc điểm như tính cẩn trọng và sự ổn định cảm xúc, dù khó tách điều này ra khỏi việc những người có các đặc điểm đó chọn chơi thể thao.</p>`,
    cam: { target: [ST.social - 1.5, 5, 0], az: -6, el: 8, dist: 60 }, lit: 'observer', look: {}, scene: 'social',
    fig: "Học tập xã hội",
  },
  {
    kicker: "C.1.2 · IB SEHS", title: "Sự bền bỉ về tinh thần", sub: "4C",
    body: `
      <p class="lede">Sự cứng cỏi về tinh thần là một tập hợp thái độ và giá trị cho phép vận động viên tiếp tục thi đấu tốt dưới áp lực, kiên trì qua thất bại và đối mặt thử thách. Một mô hình được dùng rộng rãi mô tả nó với bốn thành phần, 4C:</p>
      ${tbl(['component', 'meaning'], M.FOURC.map(c => [c.name, c.is]))}
      <p>Hình so sánh hai vận động viên giả định khi áp lực tăng. Cả hai bắt đầu ở ${f(100 * M.TOUGH.top)}% mức tốt nhất của mình; ở áp lực cực đại, vận động viên cứng cỏi hơn vẫn đạt ${f(100 * M.toughPerf(M.TOUGH.hi, 1))}%, người kém cứng cỏi hơn đạt ${f(100 * M.toughPerf(M.TOUGH.lo, 1))}% (minh họa).</p>
      <p>Sự cứng cỏi về tinh thần một phần là bẩm sinh và một phần được rèn luyện: qua trải nghiệm áp lực, huấn luyện hỗ trợ, và các kĩ năng tâm lí như đặt mục tiêu, hình dung và tự nói chuyện. Nó được đo bằng bảng câu hỏi, dựa vào việc tự báo cáo trung thực.</p>`,
    cam: { target: [ST.tough, 5, 0], az: -6, el: 8, dist: 54 }, lit: 'toughcurve', look: {}, scene: 'tough',
    fig: "Thành tích dưới áp lực",
  },
  {
    kicker: "C.1.2 · IB SEHS HL", title: "Lời tiên tri tự ứng nghiệm", sub: "những kì vọng trở thành sự thật",
    body: `
      <p class="lede">Lời tiên tri tự ứng nghiệm là một kì vọng khiến chính nó thành sự thật. Niềm tin của huấn luyện viên về một vận động viên thay đổi cách vận động viên đó được đối xử, và cách đối xử thay đổi vận động viên.</p>
      ${tbl(['stage', "điều gì xảy ra"], M.PROPHECY.map(p => [p.name, p.is]))}
      <p>Trong hình, hai vận động viên giả định bắt đầu cùng điểm số, ${M.PROPH.start}. Một người được kì vọng sẽ làm tốt và tăng ${M.PROPH.up} điểm mỗi vòng lặp; người kia được kì vọng sẽ chật vật và mất ${M.PROPH.down}. Sau ${M.PROPH.laps} vòng họ ở mức ${M.prophHi(M.PROPH.laps)} và ${M.prophLo(M.PROPH.laps)}: chênh lệch ${M.prophHi(M.PROPH.laps) - M.prophLo(M.PROPH.laps)} điểm bắt đầu từ một niềm tin (minh họa).</p>
      <p>Vận động viên cũng tự làm điều đó với mình: một vận động viên kì vọng thất bại có thể tập ít đi và bỏ cuộc sớm hơn. Huấn luyện viên có thể tránh vòng luẩn quẩn tiêu cực bằng cách dựa kì vọng trên bằng chứng, đưa phản hồi và lời khen cho nỗ lực đến mọi vận động viên, và xem xét lại ấn tượng ban đầu.</p>
      <p><b>Kết quả sức khỏe</b>: sự cứng cỏi về tinh thần có liên hệ với việc đối phó tốt hơn với stress, lo âu và trầm cảm thấp hơn, và tuân thủ phục hồi chức năng tốt hơn; nhưng một văn hóa “cứng rắn” không khuyến khích thừa nhận đau đớn hay khổ sở có thể khiến vận động viên giấu chấn thương và vấn đề sức khỏe tâm thần.</p>`,
    cam: { target: [ST.prophecy - 0.5, 5.4, 0], az: -6, el: 8, dist: 58 }, lit: 'loop', look: {}, scene: 'prophecy',
    fig: "Lời tiên tri tự ứng nghiệm",
  },
  {
    kicker: "C.1.2 · IB SEHS HL", title: "Thuyết quy kết", sub: "giải thích thắng và thua",
    body: `
      <p class="lede">Quy kết là những lí do mọi người đưa ra cho kết quả của mình. Weiner phân loại chúng theo <b>vị trí nguyên nhân</b> (bên trong hay bên ngoài), <b>tính ổn định</b> (ổn định hay không ổn định) và <b>khả năng kiểm soát</b>.</p>
      ${tbl(['cause', 'locus', 'stability', 'control'], M.CAUSES.map(c => [c.name, c.locus, c.stab, c.ctrl]))}
      <p>Hình đưa mỗi lời giải thích vào ô của nó. Vận động viên có xu hướng thể hiện <b>thiên kiến vì lợi ích bản thân</b>: chiến thắng được quy cho nguyên nhân bên trong (năng lực, nỗ lực), thất bại cho nguyên nhân bên ngoài (may rủi, đối thủ), điều này bảo vệ lòng tự trọng.</p>
      <p>Quy kết định hình điều xảy ra tiếp theo. Quy một thất bại cho nguyên nhân <b>ổn định</b> dự đoán kết quả tương tự lần sau; quy nó cho nguyên nhân <b>bên trong, ổn định, không kiểm soát được</b> (“Mình đơn giản là không đủ giỏi”), lặp đi lặp lại, có thể dẫn đến <b>sự bất lực học được</b>: niềm tin rằng thất bại là không thể tránh. <b>Huấn luyện lại quy kết</b> dạy vận động viên giải thích thất bại bằng các nguyên nhân kiểm soát được, không ổn định, chủ yếu là nỗ lực và chiến lược, giúp động cơ không tắt.</p>`,
    cam: { target: [ST.attrib - 1, 6, 0], az: -6, el: 8, dist: 56 }, lit: 'event', look: {}, scene: 'attrib',
    fig: "Các quy kết của Weiner",
  },
  {
    kicker: "C.3.1 · IB SEHS", title: "Động cơ thành tích", sub: "hướng tới thành công hoặc tránh thất bại",
    body: `
      <p class="lede">Động cơ là hướng và cường độ của nỗ lực. Thuyết động cơ thành tích của Atkinson cho rằng mỗi vận động viên có cùng lúc hai động cơ: <b>nhu cầu thành đạt</b> (NAch, Ms) và <b>nhu cầu tránh thất bại</b> (NAF, Maf).</p>
      <p>Xu hướng tiếp cận một nhiệm vụ phụ thuộc vào các động cơ, xác suất thành công Ps và giá trị khích lệ của thành công, 1 − Ps (vượt qua một nhiệm vụ khó thì cảm giác tốt hơn):</p>
      <p class="eq">T = (Ms − Maf) × Ps × (1 − Ps)</p>
      <p>Ví dụ có lời giải: một vận động viên với Ms = ${M.NACH.ms} và Maf = ${M.NACH.maf} đối mặt một nhiệm vụ có Ps = ${M.PS_EX}. T = ${f(M.NACH.ms - M.NACH.maf, 1)} × ${M.PS_EX} × ${f(1 - M.PS_EX, 1)} = ${f(TS_EX, 3)}. Ở Ps = 0.5 nó sẽ là ${f(M.tend(M.NACH, 0.5), 3)}, mức cao nhất mà vận động viên này từng cảm thấy.</p>
      <ul>
        <li><b>NAch cao</b> (đỏ): tìm kiếm thử thách, thích các nhiệm vụ gần 50:50, kiên trì sau thất bại, dám mạo hiểm, hoan nghênh phản hồi.</li>
        <li><b>NAF cao</b> (xanh): T âm; ngại nhất ở 50:50, nên chọn nhiệm vụ rất dễ (chắc chắn thành công) hoặc khó không thể (thất bại không đáng xấu hổ), và bỏ cuộc nhanh.</li>
      </ul>
      <p>Huấn luyện viên tăng NAch bằng cách đặt các nhiệm vụ có độ khó vừa phải, đạt được, khen thưởng nỗ lực và giảm hình phạt cho thất bại.</p>`,
    cam: { target: [ST.achieve - 0.5, 5, 0], az: -6, el: 8, dist: 54 }, lit: 'nach', look: {}, scene: 'achieve',
    fig: "Động cơ thành tích",
  },
  {
    kicker: "C.3.1 · IB SEHS HL", title: "Định hướng nhiệm vụ và định hướng cái tôi", sub: "điều gì được coi là thành công",
    body: `
      <p class="lede">Thuyết mục tiêu thành tích cho rằng vận động viên khác nhau ở cách đánh giá thành công. Vận động viên <b>định hướng nhiệm vụ</b> đánh giá nó so với chính mình: học hỏi, tiến bộ, thành tích cá nhân tốt nhất. Vận động viên <b>định hướng cái tôi</b> đánh giá so với người khác: chiến thắng, đánh bại đối thủ, trông có năng lực hơn. Hai định hướng độc lập với nhau: một vận động viên có thể cao ở cả hai.</p>
      <p>Hình cho thấy một mùa giải của một vận động viên chạy 5000 m giả định gồm ${M.RACES.length} cuộc đua. Thời gian của cô giảm từ ${M.mmss(M.RACES[0].t)} xuống ${M.mmss(M.RACES[M.RACES.length - 1].t)}, tiến bộ ${M.GAIN} s; nhưng các đối thủ mạnh lên, và thứ hạng của cô trôi từ ${M.RACES[0].place} xuống ${M.RACES[M.RACES.length - 1].place}.</p>
      <ul>
        <li>Đọc theo định hướng nhiệm vụ (đỏ), mùa giải là một thành công đều đặn.</li>
        <li>Đọc theo định hướng cái tôi (xanh), nó trông như thất bại, và với năng lực tự nhận thấp, điều đó dễ dẫn đến lo âu, né tránh thử thách và bỏ cuộc.</li>
      </ul>
      <p>Định hướng nhiệm vụ liên quan đến sự kiên trì, nỗ lực, niềm vui và tinh thần thể thao; định hướng cái tôi cao, nhất là khi kém tự tin, liên quan đến lo âu và nguy cơ gian lận cao hơn. Định hướng nhiệm vụ cao cùng với cái tôi cao thường là hồ sơ của các vận động viên ưu tú.</p>`,
    cam: { target: [ST.orient - 1, 5.5, 0], az: -6, el: 8, dist: 68 }, lit: 'times', look: {}, scene: 'orient',
    fig: "Một mùa giải, hai cách đọc",
  },
  {
    kicker: "C.3.2 · IB SEHS", title: "Tự quyết định", sub: "động lực nội tại và động lực ngoại lai",
    body: `
      <p class="lede"><b>Động cơ nội tại</b> đến từ bên trong: chơi vì niềm vui, sự thú vị hay thử thách của hoạt động. <b>Động cơ ngoại tại</b> đến từ bên ngoài: phần thưởng, cúp, lời khen, tiền, hoặc tránh bị phạt.</p>
      <p>Thuyết tự quyết (Deci và Ryan) xem động cơ như một <b>thang liên tục</b> về mức độ tự quyết của nó:</p>
      ${tbl(['regulation', "vận động viên thi đấu…"], M.SDT.map(r => [r.name, r.is]))}
      <p>Sự dịch chuyển về phía đầu nội tại phụ thuộc vào ba <b>nhu cầu tâm lí cơ bản</b>: <b>tự chủ</b> (được lựa chọn), <b>năng lực</b> (cảm thấy có khả năng) và <b>sự gắn kết</b> (cảm giác thuộc về). Trong hình, ba nhu cầu được lấp đầy qua một mùa giải và động cơ của vận động viên trượt dọc thang liên tục cùng với chúng.</p>
      <p>Động cơ tự quyết hơn dự đoán nhiều nỗ lực, sự kiên trì, niềm vui và sự khỏe mạnh về tinh thần hơn, và ít bỏ cuộc hơn. Huấn luyện viên hỗ trợ nó bằng cách đưa ra lựa chọn, giải thích lí do, đưa phản hồi mang tính thông tin và xây dựng sự gắn kết của đội.</p>`,
    cam: { target: [ST.sdt - 0.5, 5.5, 0], az: -6, el: 8, dist: 68 }, lit: 'regmark', look: {}, scene: 'sdt',
    fig: "Thang liên tục của sự tự quyết định",
  },
  {
    kicker: "C.3.2 · IB SEHS HL", title: "Sáu tiểu lí thuyết", sub: "các phần của thuyết tự quyết định",
    body: `
      <p class="lede">Thuyết tự quyết được xây dựng từ sáu tiểu thuyết, mỗi tiểu thuyết giải thích một phần của động cơ.</p>
      ${tbl(['mini-theory', 'explains'], M.MINI.map(m => [m.name, m.is]))}
      <p>Hình cho thấy <b>thuyết đánh giá nhận thức</b> đang hoạt động. Hai nhóm giả định bắt đầu với điểm hứng thú ${M.CET.start}. Ở tuần ${M.CET.reward}, cả hai nhận cùng một phần thưởng. Khi nó được cảm nhận là mang tính <b>thông tin</b> (nó cho vận động viên biết họ có năng lực), hứng thú tăng về phía ${M.CET.info}; khi nó được cảm nhận là mang tính <b>kiểm soát</b> (“bạn chơi vì cái này”), nó giảm về phía ${M.CET.ctrl}. Đến tuần ${lastW} họ ở mức ${f(M.cet(M.CET.info, lastW))} và ${f(M.cet(M.CET.ctrl, lastW))} (minh họa).</p>
      <p>Như vậy cùng một chiếc cúp, học bổng hay lời khen có thể làm tăng hoặc giảm động cơ nội tại, tùy cách nó được trao và cảm nhận. <b>Thuyết tích hợp hữu cơ</b> giải thích các lí do ngoại tại có thể được nội tâm hóa thế nào, như khi một vận động viên trẻ tập để được cha mẹ tán thưởng dần dần coi trọng thể lực vì chính mình.</p>`,
    cam: { target: [ST.mini - 1, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'info', look: {}, scene: 'mini',
    fig: "Thuyết đánh giá nhận thức",
  },
  {
    kicker: "C.3.3 · IB SEHS", title: "Bầu không khí tạo động lực", sub: "thành thạo hoặc thành tích",
    body: `
      <p class="lede">Bầu không khí động cơ là không khí mà huấn luyện viên (cùng cha mẹ và đồng đội) tạo ra về điều được coi là thành công.</p>
      <ul>
        <li>Bầu không khí <b>làm chủ</b> (hướng nhiệm vụ) khen thưởng nỗ lực, tiến bộ và hợp tác; sai lầm là một phần của việc học; mỗi cầu thủ đều có vai trò.</li>
        <li>Bầu không khí <b>thành tích</b> (hướng cái tôi) khen thưởng chiến thắng và là người giỏi nhất; sai lầm bị phạt; sự chú ý dồn vào người có năng lực nhất; các cầu thủ bị so sánh với nhau.</li>
      </ul>
      <p>Trong hình, bầu không khí của huấn luyện viên trượt giữa hai loại và bốn kết quả theo sau (điểm minh họa trên thang 100):</p>
      ${tbl(['outcome', "bầu không khí thành tích", "bầu không khí thành thạo"], M.OUTCOMES.map(o => [o.name, o.lo, o.hi]))}
      <p>Bầu không khí làm chủ luôn có liên hệ với nhiều niềm vui, nỗ lực và sự kiên trì hơn, ít lo âu và bỏ cuộc hơn, đặc biệt ở vận động viên trẻ. Một khung để xây dựng nó là TARGET: cách tổ chức <b>T</b>asks (nhiệm vụ), <b>A</b>uthority (quyền quyết định), <b>R</b>ecognition (ghi nhận), <b>G</b>rouping (phân nhóm), <b>E</b>valuation (đánh giá) và <b>T</b>ime (thời gian).</p>`,
    cam: { target: [ST.climate - 0.5, 5.5, 0], az: -6, el: 8, dist: 60 }, lit: 'slider', look: {}, scene: 'climate',
    fig: "Bầu không khí tạo động lực",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "Sự khích hoạt và lo âu", sub: "nhận thức và cơ thể",
    body: `
      <p class="lede"><b>Sự kích thích</b> (arousal) là sự hoạt hóa chung về thể chất và tinh thần, từ giấc ngủ sâu đến phấn khích mãnh liệt. Nó trung tính. <b>Lo âu</b> là trạng thái cảm xúc tiêu cực gồm lo lắng và bồn chồn đi kèm với sự kích thích cao.</p>
      <ul>
        <li><b>Lo âu đặc điểm</b>: xu hướng ổn định xem các tình huống là mối đe dọa. <b>Lo âu trạng thái</b>: mức lo âu ngay lúc này, thay đổi từng khoảnh khắc.</li>
        <li><b>Lo âu nhận thức</b>: phần tinh thần, sự lo lắng và những ý nghĩ tiêu cực về việc thi đấu.</li>
        <li><b>Lo âu cơ thể</b>: phần thể chất, phản ứng cơ thể được cảm nhận: nhịp tim nhanh, bồn chồn trong bụng, lòng bàn tay đổ mồ hôi, cơ căng.</li>
      </ul>
      <p>Thuyết lo âu đa chiều cho rằng hai loại này hành xử khác nhau. Hình (minh họa) đi qua tuần trước một trận đấu: lo âu nhận thức cao từ nhiều ngày trước và tăng chậm; lo âu cơ thể thấp cho đến ngay trước giờ bắt đầu, đạt đỉnh, rồi giảm khi trận đấu bắt đầu. Sự tự tin được thể hiện là ổn định.</p>
      <p>Thuyết dự đoán thành tích giảm đều khi lo âu nhận thức tăng, theo đường chữ U ngược với lo âu cơ thể, và tăng theo sự tự tin. Lo âu được đo bằng bảng câu hỏi (tự báo cáo), các thước đo sinh lí (nhịp tim, cortisol) hoặc quan sát.</p>`,
    cam: { target: [ST.anxiety - 0.5, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'cog', look: {}, scene: 'anxiety',
    fig: "Tuần trước một trận đấu",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "Thuyết động cơ thúc đẩy và đường cong chữ U ngược", sub: "sự khích hoạt và thành tích",
    body: `
      <p class="lede">Hai thuyết cũ hơn nối sự kích thích với thành tích.</p>
      <p><b>Thuyết thôi thúc</b>: thành tích = thói quen × thôi thúc, <b>P = H × D</b>. Kích thích tăng làm <b>phản ứng trội</b> (phản ứng được học tốt nhất) dễ xảy ra hơn. Với một chuyên gia, phản ứng đó đúng, nên thành tích tiếp tục tăng; với người mới, nó thường sai, nên kích thích làm mọi thứ tệ hơn (đồ thị bên trái, minh họa). Ví dụ: H = ${M.DRIVE_EX.h} và D = ${M.DRIVE_EX.d} cho P = ${f(DRIVE_P, 2)}. Thuyết này không giải thích được các chuyên gia bị “đơ” ở mức kích thích rất cao.</p>
      <p><b>Giả thuyết chữ U ngược</b>: thành tích cải thiện khi kích thích tăng đến một mức vừa phải, <b>tối ưu</b>, rồi giảm. Mức tối ưu phụ thuộc vào nhiệm vụ và người thực hiện (đồ thị bên phải):</p>
      ${tbl(['task', 'optimum', 'why'], M.TASKS.map(t => [t.name, t.opt < 0.4 ? 'low' : t.opt < 0.6 ? 'moderate' : 'high', t.is]))}
      <p>Chuyên gia và người hướng ngoại có xu hướng chịu được kích thích cao hơn người mới và người hướng nội. Các phê bình: sự giảm sau đỉnh được thể hiện là từ từ và đối xứng, và sự kích thích được coi là một thứ duy nhất, bỏ qua sự khác biệt giữa lo âu nhận thức và lo âu cơ thể.</p>`,
    cam: { target: [ST.arousal - 0.5, 5.2, 0], az: -6, el: 8, dist: 74 }, lit: 'performer', look: {}, scene: 'arousal',
    fig: "Thuyết động cơ thúc đẩy và đường cong chữ U ngược",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "Thuyết thảm họa", sub: "khi thành tích sụp đổ",
    body: `
      <p class="lede">Thuyết thảm họa (Hardy và Fazey) thêm lo âu nhận thức vào đường chữ U ngược. Thành tích phụ thuộc vào sự kích thích sinh lí <i>và</i> lo âu nhận thức cùng nhau.</p>
      <ul>
        <li>Với <b>lo âu nhận thức thấp</b> (xám), kích thích và thành tích theo một đường chữ U ngược thoai thoải.</li>
        <li>Với <b>lo âu nhận thức cao</b> (đỏ), kích thích tăng lúc đầu cải thiện thành tích, thậm chí vượt đường cong bình tĩnh; nhưng qua một điểm có sự sụt giảm đột ngột, lớn, tức <b>thảm họa</b>, chứ không phải suy giảm từ từ.</li>
      </ul>
      <p>Hãy theo dõi người thực hiện trong hình: đi lên theo đường cong phía trên, sụp đổ ở mức kích thích ${M.CAT.peak}, rồi đi tiếp trên nhánh dưới. Hạ kích thích một chút không đưa thành tích trở lại: kích thích phải giảm xuống thấp hơn nhiều so với điểm sụp đổ (ở đây là ${M.CAT.back}) thì người thực hiện mới trở lại đường cong phía trên. Độ trễ này gọi là <b>hiện tượng trễ</b> (hysteresis).</p>
      <p>Bài học thực tế: khi xảy ra thảm họa, vận động viên cần thư giãn cơ thể (hít thở, thư giãn cơ) và sắp xếp lại suy nghĩ (giảm lo lắng) trước khi hồi phục; nó giải thích hiện tượng “đơ” (choking), khi một người thực hiện thành thạo đột nhiên rối loạn dưới áp lực.</p>`,
    cam: { target: [ST.catastrophe, 5, 0], az: -6, el: 8, dist: 52 }, lit: 'catperf', look: {}, scene: 'catastrophe',
    fig: "Thuyết thảm họa",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "Vùng hoạt động tối ưu", sub: "các vùng cá nhân (IZOF)",
    body: `
      <p class="lede">Mô hình các vùng chức năng tối ưu của cá nhân (IZOF) của Hanin cho rằng mỗi vận động viên có <b>vùng</b> lo âu trước thi đấu của riêng mình mà ở đó họ thi đấu tốt nhất. Đó là một dải, không phải một điểm đơn, và có thể ở bất cứ đâu từ thấp đến cao.</p>
      ${tbl(['athlete', "vùng (thang 20–80)"], M.ATHLETES.map(a => [a.name, `${a.zone[0]}–${a.zone[1]}`]))}
      <p>Trong hình, một chỉ số lo âu quét dọc thang cho ba vận động viên giả định; mỗi chấm chỉ sáng đỏ bên trong vùng của vận động viên đó. Chỉ số ${M.IZ_EX} là lí tưởng cho ${M.ATHLETES.filter(a => M.inZone(a, M.IZ_EX)).map(a => a.name.toLowerCase()).join(', ')}, nhưng quá cao cho ${M.ATHLETES[0].name.toLowerCase()} và quá thấp cho ${M.ATHLETES[2].name.toLowerCase()}.</p>
      <p>Khác với đường chữ U ngược, IZOF không giả định một mức tối ưu vừa phải cho mọi người. Huấn luyện viên tìm vùng của từng vận động viên từ điểm lo âu của họ trước các lần thi đấu tốt nhất và tệ nhất, rồi giúp họ nâng hoặc hạ lo âu vào vùng đó. Các phiên bản sau bao gồm cả cảm xúc tích cực và tiêu cực, không chỉ lo âu.</p>`,
    cam: { target: [ST.izof + 0.5, 5, 0], az: -6, el: 8, dist: 58 }, lit: 'reading', look: {}, scene: 'izof',
    fig: "Các vùng cá nhân",
  },
  {
    kicker: "C.4.2 · IB SEHS", title: "Ứng phó", sub: "tập trung vào vấn đề và tập trung vào cảm xúc",
    body: `
      <p class="lede">Stress xuất hiện khi vận động viên nhận thấy các yêu cầu đặt lên họ vượt quá nguồn lực của họ để đáp ứng. Nó phụ thuộc vào sự đánh giá: cùng một trận chung kết là mối đe dọa với một cầu thủ và là thử thách với cầu thủ khác.</p>
      <p>Trong hình, các yêu cầu chồng lên một bên của đòn cân (${M.DEMANDS.join(', ').toLowerCase()}) và làm nó nghiêng vào stress; rồi các nguồn lực và cách đối phó (${M.RESOURCES.join(', ').toLowerCase()}) đưa nó trở lại cân bằng.</p>
      <p><b>Đối phó</b> là nỗ lực có ý thức để xử lí những yêu cầu đó:</p>
      ${tbl(['strategy', 'acts', 'examples'], M.COPE.map(c => [c.name, c.acts, c.ex]))}
      <p>Phần lớn vận động viên dùng một sự pha trộn. Kĩ năng đối phó có thể được học và luyện tập, giống như kĩ năng thể chất, ví dụ bằng cách tập một thói quen hít thở khi luyện tập trước khi dựa vào nó trong thi đấu.</p>`,
    cam: { target: [ST.coping, 5, 0], az: -6, el: 8, dist: 58 }, lit: 'beam', look: {}, scene: 'coping',
    fig: "Yêu cầu và nguồn lực",
  },
  {
    kicker: "C.4.2 · IB SEHS HL", title: "Cách ứng phó phù hợp", sub: "các tác nhân gây stress kiểm soát được và không kiểm soát được",
    body: `
      <p class="lede">Không có chiến lược đối phó nào là tốt nhất trong mọi tình huống. Hiệu quả của nó phụ thuộc vào việc tác nhân gây stress có thể thay đổi hay không: ý tưởng về <b>sự phù hợp</b>.</p>
      <ul>
        <li>Các tác nhân gây stress <b>kiểm soát được</b> (một kĩ năng yếu, không biết chiến thuật của đối thủ): đối phó <b>tập trung vào vấn đề</b> hiệu quả nhất, vì tác động vào nguyên nhân sẽ loại bỏ nó.</li>
        <li>Các tác nhân gây stress <b>không kiểm soát được</b> (thời tiết, quyết định của trọng tài, một chấn thương đã xảy ra): đối phó <b>tập trung vào cảm xúc</b> hiệu quả nhất, vì nguyên nhân không thể thay đổi nhưng phản ứng với nó thì có thể.</li>
      </ul>
      <p>Hình lần lượt phân loại ${M.STRESSORS.length} tác nhân gây stress:</p>
      ${tbl(['stressor', 'controllable?', "phù hợp nhất"], M.STRESSORS.map(z => [z.name, z.ctrl ? 'yes' : 'no', z.ctrl ? 'problem-focused' : 'emotion-focused']))}
      <p>Sự không phù hợp thường thất bại: cố tranh luận để trọng tài đổi quyết định làm phí sức và tăng bực bội; chỉ thư giãn về một cú giao bóng yếu thì nó vẫn yếu. Hiệu quả đối phó còn được đánh giá bằng việc nó có làm giảm stress, bảo vệ thành tích và tốt cho sức khỏe lâu dài hay không; né tránh có thể giúp ngắn hạn nhưng về lâu dài thường gây hại.</p>`,
    cam: { target: [ST.match - 1, 6, 0], az: -6, el: 8, dist: 60 }, lit: 'stressor', look: {}, scene: 'match',
    fig: "Ghép cách ứng phó với tác nhân gây căng thẳng",
  },
  {
    kicker: "C.5.1 · IB SEHS", title: "Đặt mục tiêu", sub: "Mục tiêu SMART ở ba cấp độ",
    body: `
      <p class="lede">Đặt mục tiêu hướng sự chú ý, huy động nỗ lực, tăng sự kiên trì và khuyến khích các chiến lược mới. Mục tiêu hữu ích nhất khi chúng <b>SMART</b>: ${M.SMART.map(s => s[1].toLowerCase()).join(', ')}.</p>
      ${tbl(['level', "được đánh giá dựa trên", "của một vận động viên chạy 5000 m"], M.LEVELS.map(l => [l.name, l.is, l.ex]))}
      <p>Mục tiêu kết quả tạo động lực nhưng phụ thuộc vào người khác, nên tự chúng có thể làm tăng lo âu. Mục tiêu thành tích và mục tiêu quá trình nằm trong tầm kiểm soát của vận động viên và có thể kiểm tra trong cuộc thi.</p>
      <p>Ví dụ có lời giải: thời gian mục tiêu ${M.mmss(M.RUN5K.goal)} cho ${M.RUN5K.d} m là ${M.RUN5K.goal} s trên ${M.LAPS} vòng dài ${M.RUN5K.lap} m, nên mục tiêu quá trình là ${M.RUN5K.goal} ÷ ${M.LAPS} = ${f(M.LAP_T, 1)} s một vòng, hay ${f(M.KM_T)} s (${M.mmss(M.KM_T)}) một kilômét. Trong hình, ${M.SPLITS.length} vòng đầu giả định của cô nằm trong khoảng ${f(Math.max(...M.SPLITS.map(t => Math.abs(t - M.LAP_T))), 1)} s so với tốc độ mục tiêu.</p>
      <p>Mục tiêu dài hạn đạt được qua một chuỗi các mục tiêu ngắn hạn, và mục tiêu hiệu quả nhất khi được viết ra, chia sẻ, được hỗ trợ và xem xét lại.</p>`,
    cam: { target: [ST.goals - 1.5, 5.5, 0], az: -6, el: 8, dist: 68 }, lit: 'splits', look: {}, scene: 'goals',
    fig: "Tốc độ mục tiêu, từng vòng một",
  },
  {
    kicker: "C.5.1 · IB SEHS HL", title: "Nghịch lí của việc đặt mục tiêu", sub: "khi mục tiêu phản tác dụng, và cách điều chỉnh chúng",
    body: `
      <p class="lede">Những mục tiêu cụ thể, khó nhìn chung dẫn đến thành tích tốt hơn các mục tiêu dễ hoặc “hãy cố hết sức”. Nhưng cũng chính những mục tiêu đó có thể gây hại: sự căng thẳng này là nghịch lí của việc đặt mục tiêu.</p>
      <ul>
        <li>Mục tiêu quá dễ tạo ra ít nỗ lực.</li>
        <li>Mục tiêu trở nên phi thực tế làm giảm sự cam kết: khi mục tiêu có vẻ ngoài tầm với, nỗ lực và sự tự tin giảm, và việc hết lần này đến lần khác không đạt được làm tổn hại động cơ.</li>
        <li>Mục tiêu kết quả có thể làm tăng lo âu và thu hẹp sự chú ý vào kết quả thay vì kĩ năng; trong một nhiệm vụ phức tạp còn đang học, một mục tiêu thành tích khó thậm chí có thể làm chậm việc học.</li>
      </ul>
      <p>Hình (minh họa) quét độ khó của mục tiêu: thành tích tăng theo độ khó trong khi sự cam kết vẫn cao, rồi giảm khi độ khó vượt ${M.GOAL.knee}, nơi sự cam kết sụp đổ.</p>
      <p><b>Điều chỉnh mục tiêu</b> giải quyết phần lớn nghịch lí: mục tiêu được xem xét thường xuyên và hạ xuống sau bệnh, chấn thương hay giai đoạn bình nguyên, nâng lên sau tiến bộ nhanh, và chuyển sang mục tiêu quá trình khi lo âu cao. Những mục tiêu linh hoạt, được theo dõi giữ vận động viên trong vùng khó nhưng thực tế.</p>`,
    cam: { target: [ST.paradox, 5, 0], az: -6, el: 8, dist: 52 }, lit: 'perf', look: {}, scene: 'paradox',
    fig: "Độ khó của mục tiêu và sự cam kết",
  },
  {
    kicker: "C.5.2 · IB SEHS HL", title: "Hình dung", sub: "PETTLEP, bên trong và bên ngoài",
    body: `
      <p class="lede">Hình dung là tạo ra hoặc tái tạo một trải nghiệm trong tâm trí, dùng mọi giác quan: nhìn, nghe, cảm nhận chuyển động (cảm giác vận động), thậm chí cả mùi. Vận động viên dùng nó để học và diễn tập kĩ năng, lập chiến lược, chuẩn bị cho thi đấu, kiểm soát sự kích thích và xây dựng sự tự tin.</p>
      <p>Nó hiệu quả một phần vì hình dung một động tác kích hoạt nhiều vùng não giống như khi thực hiện nó, củng cố chương trình vận động, và một phần nhờ tác động lên sự tự tin và lo âu.</p>
      <p>Mô hình <b>PETTLEP</b> đưa ra bảy hướng dẫn để làm cho hình dung càng giống với điều thật càng tốt:</p>
      ${tbl(['', 'guideline'], M.PETTLEP.map(([n, is]) => [n, is]))}
      <p><b>Góc nhìn</b>: hình dung <b>bên trong</b> là ${M.VIEWS[0].is}; hình dung <b>bên ngoài</b> là ${M.VIEWS[1].is}. Trong hình, điểm nhìn di chuyển từ đôi mắt của vận động viên ra vị trí của người xem. Bên trong phù hợp để cảm nhận nhịp điệu và các tín hiệu vận động; bên ngoài phù hợp để kiểm tra dáng và hình thể (đường nét của một vận động viên thể dục). Nếu bài thật mất ${M.SHOT.real} s thì bài hình dung cũng nên như vậy (thời gian).</p>`,
    cam: { target: [ST.imagery - 0.5, 5.5, 0], az: -6, el: 8, dist: 62 }, lit: 'eye', look: {}, scene: 'imagery',
    fig: "Hình dung",
  },
];

const fact = (t, ...facts) => ({ text: t, facts: () => facts });
export const PLATES = {
  eysenck: fact("Hai chiều tính cách của Eysenck.", ['across', "từ hướng nội đến hướng ngoại"], ['up', "từ ổn định đến bất ổn cảm xúc"]),
  trait: fact("Đặc điểm: nơi cầu thủ thường nằm.", ['position', `${M.TRAIT[0]}, ${M.TRAIT[1]}`]),
  behavior: { text: "Hành vi: đặc điểm bị tình huống làm dịch chuyển, B = f(P, E).", facts: s => [['situation', M.SITUATIONS[M.cycle(s, 'traits', 3).k].name]] },
  ...Object.fromEntries(M.SITUATIONS.map((st, i) => [`sit${i}`, fact(`${st.name}: một môi trường mà cầu thủ gặp phải.`, ['shift', `${st.d[0]}, ${st.d[1]}`])])),
  hoop: fact("Vòng rổ: mục tiêu của cú ném.", ['aim', "giống nhau cho người mẫu và người quan sát"]),
  model: fact("Cú ném của người mẫu: hành vi cần bắt chước.", ['model', "giỏi, có địa vị cao, giống mình"]),
  observer: { text: "Lần thử của người quan sát.", facts: s => { const k = M.cycle(s, 'social', 4).k; return [['attempt', k + 1], ['error', `${f(100 * M.miss(k) / M.MISS0)}% của lần đầu`]]; } },
  ...Object.fromEntries(M.BANDURA.map(b => [b.key, fact(`${b.name}: ${b.is}.`, ['process', b.name])])),
  toughcurve: fact("Một vận động viên cứng cỏi về tinh thần: thành tích được giữ vững dưới áp lực.", ["ở mức áp lực tối đa", `${f(100 * M.toughPerf(M.TOUGH.hi, 1))}%`]),
  lesscurve: fact("Một vận động viên kém cứng cỏi hơn: thành tích tụt đi.", ["ở mức áp lực tối đa", `${f(100 * M.toughPerf(M.TOUGH.lo, 1))}%`]),
  ...Object.fromEntries(M.FOURC.map((c, i) => [`c${i}`, fact(`${c.name}: ${c.is}.`, ["một trong", "4C"])])),
  ...Object.fromEntries(M.PROPHECY.map(p => [p.key, fact(`${p.name}: ${p.is}.`, ['stage', p.name])])),
  loop: fact("Vòng lặp: mỗi vòng củng cố kì vọng.", ["số vòng được hiển thị", M.PROPH.laps]),
  scores: fact("Hai vận động viên xuất phát như nhau.", ['start', M.PROPH.start], ["sau quai", `${M.prophHi(M.PROPH.laps)} and ${M.prophLo(M.PROPH.laps)}`]),
  ...Object.fromEntries(M.CAUSES.map(c => [c.key, fact(`${c.name}: một quy kết.`, ['locus', c.locus], ['stability', c.stab], ['control', c.ctrl])])),
  event: { text: "Lời giải thích của một vận động viên về một kết quả.", facts: s => { const e = M.EVENTS[M.cycle(s, 'attrib', M.EVENTS.length).k]; return [['result', e.win ? 'win' : 'loss'], ['cause', M.CAUSES[e.cause].name]]; } },
  nach: fact("Nhu cầu thành đạt cao.", ["Ms, Maf", `${M.NACH.ms}, ${M.NACH.maf}`], ["mạnh nhất tại", "Ps = 0.5"]),
  naf: fact("Nhu cầu tránh thất bại cao.", ["Ms, Maf", `${M.NAF.ms}, ${M.NAF.maf}`], ["ít ngần ngại nhất", "những nhiệm vụ rất dễ hoặc rất khó"]),
  times: fact("Định hướng nhiệm vụ: thời gian của cô ấy.", ["được cải thiện thêm", `${M.GAIN} s`]),
  places: fact("Định hướng cái tôi: thứ hạng của cô ấy.", ["cuộc đua đầu tiên", M.RACES[0].place], ["cuộc đua cuối cùng", M.RACES[M.RACES.length - 1].place]),
  ...Object.fromEntries(M.SDT.map((r, i) => [`reg${i}`, fact(`Điều chỉnh ${r.name}: ${r.is}.`, ['type', r.type])])),
  regmark: { text: "Động cơ của vận động viên trên thang liên tục.", facts: s => [['now', M.SDT[M.regIdx(M.regAt(M.U(s, 'sdt')))].name]] },
  needs: { text: "Ba nhu cầu cơ bản.", facts: s => M.NEEDS.map((n, i) => [n.toLowerCase(), `${f(100 * M.needs(M.U(s, 'sdt'))[i])}% được đáp ứng`]) },
  info: fact("Một phần thưởng được cảm nhận là cung cấp thông tin.", [`week ${lastW}`, f(M.cet(M.CET.info, lastW))]),
  ctrl: fact("Một phần thưởng được cảm nhận là kiểm soát.", [`week ${lastW}`, f(M.cet(M.CET.ctrl, lastW))]),
  reward: fact("Phần thưởng được đưa vào.", ['week', M.CET.reward]),
  slider: { text: "Bầu không khí mà huấn luyện viên tạo ra.", facts: s => [['mastery', `${f(100 * M.climateAt(M.U(s, 'climate')))}%`]] },
  outcomes: { text: "Những gì các vận động viên báo cáo (minh họa).", facts: s => { const m = M.climateAt(M.U(s, 'climate')); return M.OUTCOMES.map(o => [o.name.toLowerCase(), f(M.outcome(o, m))]); } },
  cog: fact("Lo âu nhận thức: sự lo lắng.", ['pattern', "cao trong những ngày trước đó, tăng dần"]),
  som: fact("Lo âu cơ thể: phản ứng của cơ thể.", ['pattern', "đạt đỉnh ngay trước khi bắt đầu, rồi giảm"]),
  conf: fact('Self-confidence.', ['here', 'steady']),
  today: { text: "Ngày nay.", facts: s => [["số ngày đến trận đấu", f(-M.dayAt(M.U(s, 'anxiety')), 1)]] },
  drive: fact("Thuyết động cơ thúc đẩy: P = H × D.", ['example', `${M.DRIVE_EX.h} × ${M.DRIVE_EX.d} = ${f(DRIVE_P, 2)}`]),
  invu: { text: "Đường cong chữ U ngược cho nhiệm vụ có tên.", facts: s => { const t = M.TASKS[M.cycle(s, 'arousal', M.TASKS.length).k]; return [['task', t.name], ['optimum', t.is.split(': ')[1]]]; } },
  performer: fact("Sự kích thích của người thực hiện, tăng và giảm.", ['best', "tại mức tối ưu"]),
  calm: fact("Lo âu nhận thức thấp: một đường chữ U ngược thoai thoải.", ['peak', "sự khích hoạt ở mức vừa phải"]),
  upper: fact("Lo âu nhận thức cao.", ["sụp đổ tại", `arousal ${M.CAT.peak}`]),
  fall: fact("Sự sụp đổ và con đường quay trở lại.", ["tụt xuống tại", M.CAT.peak], ["hồi phục tại", M.CAT.back]),
  catperf: { text: "Người thực hiện khi lo âu nhận thức cao.", facts: s => [['arousal', f(M.catPath(M.U(s, 'catastrophe')).a, 2)]] },
  ...Object.fromEntries(M.ATHLETES.map((a, i) => [`ath${i}`, fact(`${a.name}: vùng chức năng tối ưu.`, ['zone', `${a.zone[0]}–${a.zone[1]}`])])),
  reading: { text: "Chỉ số lo âu trước thi đấu.", facts: s => [['score', f(M.anxAt(M.U(s, 'izof')))]] },
  pivot: fact("Sự đánh giá của vận động viên.", ["căng thẳng khi", "yêu cầu vượt quá nguồn lực"]),
  beam: fact("Cán cân giữa yêu cầu và nguồn lực.", ['coping', "các mức của nó"]),
  demands: fact("Những yêu cầu được cảm nhận.", ['here', M.DEMANDS.length]),
  resources: fact("Nguồn lực được cảm nhận và cách ứng phó.", ['here', M.RESOURCES.length]),
  cellcp: fact("Tác nhân gây stress kiểm soát được, đối phó tập trung vào vấn đề.", ['fit', 'good']),
  cellce: fact("Tác nhân gây stress kiểm soát được, đối phó tập trung vào cảm xúc.", ['fit', 'poor']),
  cellup: fact("Tác nhân gây stress không kiểm soát được, đối phó tập trung vào vấn đề.", ['fit', 'poor']),
  cellue: fact("Tác nhân gây stress không kiểm soát được, đối phó tập trung vào cảm xúc.", ['fit', 'good']),
  stressor: { text: "Một tác nhân gây căng thẳng.", facts: s => { const z = M.STRESSORS[M.cycle(s, 'match', M.STRESSORS.length).k]; return [['stressor', z.name], ['controllable', z.ctrl ? 'yes' : 'no']]; } },
  pace: fact("Tốc độ mục tiêu.", ["mỗi vòng", `${f(M.LAP_T, 1)} s`], ["mỗi km", M.mmss(M.KM_T)]),
  splits: fact("Thời gian từng vòng của cô ấy (giả định).", ['laps', M.SPLITS.length]),
  ...Object.fromEntries(M.LEVELS.map((l, i) => [`lvl${i}`, fact(`${l.name}: ${l.is}.`, ['example', l.ex])])),
  unreal: fact("Những mục tiêu không thực tế.", ['beyond', `difficulty ${M.GOAL.knee}`]),
  perf: fact("Thành tích theo độ khó của mục tiêu (minh họa).", ["tốt nhất tại", `difficulty ${M.GOAL.knee}`]),
  commit: fact("Sự cam kết với mục tiêu.", ["giảm sau", `difficulty ${M.GOAL.knee}`]),
  athlete: fact("Vận động viên hình dung một quả ném phạt.", ['routine', `${M.SHOT.real} s`]),
  hoop2: fact("Vòng rổ.", ['imaged', "như ở nơi thi đấu thật"]),
  ball: fact("Cú ném được hình dung.", ['speed', "thời gian thực"]),
  eye: { text: "Góc nhìn của sự hình dung.", facts: s => [['now', M.VIEWS[M.U(s, 'imagery') < 0.5 ? 0 : 1].name]] },
  ...Object.fromEntries(M.PETTLEP.map(([n, is], i) => [`pl${i}`, fact(`${n}: ${is}.`, ['letter', n[0]])])),
};
