// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const jump = s => M.jumpAt(M.U(s, 'third'));
const sprintT = s => M.sprintT(M.U(s, 'sprint'));
const SHOE_LABEL = `cầu thủ ${M.SHOE.m} kg`;
const shotT = s => M.S_T * M.smooth(0.08, 0.74, M.U(s, 'flight'));

export const PAGES = [
  {
    kicker: "Chương 11", title: "Các lực trong thể thao", sub: "đại lượng vô hướng và có hướng; quãng đường và độ dời",
    body: `
      <p class="lede">Mọi chuyển động trong thể thao là một cơ thể hay một vật bị đẩy và kéo. Cơ sinh học mô tả chuyển động đó bằng một vài đại lượng, và điều đầu tiên cần biết về mỗi đại lượng là nó có hướng hay không.</p>
      <ul>
        <li>Một <b>đại lượng vô hướng</b> chỉ có độ lớn: quãng đường, tốc độ, khối lượng, thời gian, năng lượng.</li>
        <li>Một <b>vectơ</b> có độ lớn và hướng: độ dời, vận tốc, gia tốc, lực, động lượng. Nó được vẽ bằng một mũi tên.</li>
      </ul>
      <p><b>Quãng đường</b> là độ dài của đường đã đi. <b>Độ dời</b> là sự thay đổi vị trí theo đường thẳng, từ điểm đầu đến điểm cuối, kèm theo hướng của nó.</p>
      <p>Trong hình, một cầu thủ chạy cánh (nhìn từ trên xuống, giả định) chạy ${M.LEGS[0][0]} m về phía đông, ${M.LEGS[1][1]} m về phía bắc và ${-M.LEGS[2][0]} m về phía tây trong ${M.RUN_S} s. Quãng đường là ${M.LEG_LEN.join(' + ')} = ${M.DIST} m, nhưng các đoạn đông và tây triệt tiêu nhau, nên độ dời là ${M.DISP} m về phía bắc.</p>
      <div class="eq">${tex(String.raw`\text{speed} = \frac{\text{distance}}{\text{time}} = \frac{${M.DIST}}{${M.RUN_S}} = ${f(M.SPEED_AVG, 1)}\ \text{m/s} \qquad \text{velocity} = \frac{\text{displacement}}{\text{time}} = \frac{${M.DISP}}{${M.RUN_S}} = ${f(M.VEL_AVG, 1)}\ \text{m/s north}`)}</div>
      <p>Một vòng của đường chạy ${M.LAP} m có quãng đường ${M.LAP} m và độ dời bằng không, nên vận tốc trung bình trên vòng đó bằng không dù chạy nhanh đến đâu. Các vectơ cộng nối đuôi: mũi tên độ dời màu đỏ là tổng của ba mũi tên đoạn.</p>
    `,
    cam: { target: [ST.vectors - 1.9, 4.2, 0], az: -6, el: 8, dist: 50 }, lit: 'displacement', look: {}, scene: 'vectors',
    fig: "Quãng đường và độ dịch chuyển",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Độ dời, vận tốc, gia tốc: 100 m", sub: "các mốc thời gian, đồ thị vận tốc–thời gian, và khi nào một vận động viên chạy nước rút ngừng tăng tốc",
    body: `
      <p class="lede">Một cuộc chạy 100 m là cả một bài học về động học. Vận động viên xuất phát từ trạng thái nghỉ, tăng tốc mạnh, và dành nửa sau của cuộc đua với tốc độ gần như không đổi.</p>
      <p><b>Vận tốc</b> là tốc độ thay đổi của độ dời; <b>gia tốc</b> là tốc độ thay đổi của vận tốc (m/s²). Trên đồ thị vận tốc–thời gian, độ dốc là gia tốc và diện tích dưới đường là độ dời.</p>
      <p>Hình mô hình hóa một vận động viên chạy nước rút ưu tú giả định bằng đường cong nước rút hàm mũ chuẩn, tốc độ tối đa ${M.SPRINT.vmax} m/s. Thời gian cho mỗi 10 m, tính từ mô hình đó:</p>
      ${tbl(['to', "thời gian (s)", "thời gian mỗi 10 m (s)", "tốc độ trung bình (m/s)"], M.SPLITS.map(s => [`${s.x} m`, f(s.t, 2), f(s.split, 2), f(s.vbar, 2)]))}
      <p>10 m đầu mất ${f(M.SPLITS[0].split, 2)} s; mỗi 10 m sau đó mất ít hơn, cho đến khi các mốc ổn định gần ${f(M.SPLITS[9].split, 2)} s. Cộng thêm thời gian phản ứng ${M.SPRINT.react} s vào ${f(M.T100, 2)} s chạy và thời gian tính từ tiếng súng là ${f(M.TIME100, 2)} s.</p>
      <p>Gia tốc lớn nhất ở lúc xuất phát (${f(M.A0, 1)} m/s² ở đây), đó là lý do pha đạp ra khỏi bệ xuất phát quan trọng đến vậy; đến khoảng 50–60 m nó gần như bằng không. Các vận động viên thực sau đó <i>giảm tốc</i> nhẹ gần cuối, và người thắng thường là người chậm lại ít nhất.</p>
    `,
    cam: { target: [ST.sprint, 4.4, 0], az: -6, el: 8, dist: 62 }, lit: 'velocity', look: {}, scene: 'sprint',
    fig: "Một lần chạy nước rút 100 m",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Định luật thứ nhất và thứ hai của Newton", sub: "quán tính; F = ma lúc bắt đầu nước rút",
    body: `
      <p class="lede">Các định luật Newton nối lực với chuyển động. Hai định luật đầu cho biết khi nào và bao nhiêu thì vận tốc của vận động viên thay đổi.</p>
      <p><b>Định luật I (quán tính).</b> Một vật đứng yên, hoặc chuyển động thẳng đều với vận tốc không đổi, trừ khi có một lực không cân bằng (lực tổng hợp) tác dụng lên nó. Quả bóng ở chấm phạt đền nằm yên ở đó cho đến khi bị đá; một vận động viên chạy ở tốc độ tối đa không cần lực tổng hợp hướng về phía trước để tiếp tục, chỉ cần đủ để cân bằng các lực cản.</p>
      <p><b>Định luật II.</b> Gia tốc của một vật tỉ lệ với lực tổng hợp tác dụng lên nó và cùng hướng với lực đó:</p>
      <div class="eq">${tex(String.raw`F_{\text{net}} = ma`)}</div>
      <p>Hình là sơ đồ vật tự do của vận động viên chạy nước rút rời bệ xuất phát. Trọng lượng (${f(M.W_SPRINT)} N) và phản lực pháp tuyến của đường chạy cân bằng nhau theo phương thẳng đứng, nên không có gia tốc thẳng đứng. Theo phương ngang, ma sát từ đường chạy lên giày đinh của cô là lực không cân bằng. Với khối lượng ${M.SPRINT.m} kg và gia tốc ban đầu của mô hình là ${f(M.A0, 2)} m/s²:</p>
      <div class="eq">${tex(String.raw`F = ma = ${M.SPRINT.m} \times ${f(M.A0, 2)} = ${f(M.F_START)}\ \text{N}`)}</div>
      <p>Khi cô tăng tốc, lực tổng hợp giảm: ${f(M.F_1S)} N sau ${M.T_1S} s, ${f(M.F_4S)} N sau ${M.T_4S} s. Vận tốc của cô (màu xanh) vẫn tăng, nhưng ngày càng chậm. Một vận động viên nặng hơn cần lực lớn hơn cho cùng gia tốc: đó là quán tính, được đo bằng khối lượng.</p>
    `,
    cam: { target: [ST.newton - 3.4, 3.4, 0], az: -6, el: 8, dist: 46 }, lit: 'netforce', look: {}, scene: 'newton',
    fig: "Biểu đồ vật tự do của một cú xuất phát chạy nước rút",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Định luật III Newton và phản lực của mặt đất", sub: "lực và phản lực trong một cú nhảy",
    body: `
      <p class="lede">Một vận động viên chỉ có thể tăng tốc bằng cách đẩy vào một vật đẩy ngược lại. Vật đẩy ngược lại thường là mặt đất.</p>
      <p><b>Định luật III.</b> Khi vật A tác dụng một lực lên vật B, B tác dụng lên A một lực bằng và ngược chiều. Hai lực này tác dụng lên các vật <i>khác nhau</i>, nên chúng không bao giờ triệt tiêu nhau.</p>
      <p>Trong hình, người nhảy đẩy xuống mặt đất (màu xanh); mặt đất đẩy lên cô với cùng một lực, tức <b>phản lực của mặt đất (GRF)</b> (màu đỏ). Khi đứng yên, GRF bằng trọng lượng của cô, ${f(M.J_W)} N, và lực tổng hợp bằng không.</p>
      <p>Để nhảy, cô đẩy mạnh hơn. Với GRF trung bình giả định là ${M.JUMP.F} N trong ${M.JUMP.push} s:</p>
      <div class="eq">${tex(String.raw`F_{\text{net}} = ${M.JUMP.F} - ${f(M.J_W)} = ${f(M.J_NET)}\ \text{N} \qquad a = \frac{${f(M.J_NET)}}{${M.JUMP.m}} = ${f(M.J_A, 2)}\ \text{m/s}^2`)}</div>
      <div class="eq">${tex(String.raw`v = at = ${f(M.J_A, 2)} \times ${M.JUMP.push} = ${f(M.J_V, 2)}\ \text{m/s} \qquad h = \frac{v^2}{2g} = ${f(M.J_H, 2)}\ \text{m}`)}</div>
      <p>Trái Đất cũng chịu lực đẩy của cô, nhưng khối lượng của nó lớn đến mức gia tốc không thể đo được. Cùng định luật này giúp một vận động viên bơi (đẩy nước ra sau), một vận động viên chèo thuyền (mái chèo trên nước) và một vận động viên chạy nước rút (đẩy ra sau và xuống đường chạy, đường chạy đẩy cô về phía trước và lên).</p>
    `,
    cam: { target: [ST.third - 0.4, 4.0, 0], az: -8, el: 8, dist: 40 }, lit: 'grf', look: {}, scene: 'third',
    fig: "Lực và phản lực trong một cú nhảy",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Động lượng và xung lượng", sub: "một cú tiếp đất mềm, một cú tiếp đất cứng và một pha tắc bóng",
    body: `
      <p class="lede">Động lượng là khối lượng đang chuyển động, và thay đổi nó cần một lực tác dụng trong một khoảng thời gian. Thời gian đó dài bao nhiêu quyết định lực phải lớn đến đâu.</p>
      <div class="eq">${tex(String.raw`p = mv \qquad \text{impulse} = F\,\Delta t = \Delta p`)}</div>
      <p><b>Động lượng</b> (kg m/s) là một vectơ. <b>Xung lượng</b> (N s) là diện tích dưới đồ thị lực–thời gian và bằng độ biến thiên động lượng.</p>
      <p><b>Tiếp đất.</b> Một vận động viên ${M.DROP.m} kg bước xuống từ một cái hộp cao ${M.DROP.h} m và chạm đất với ${f(M.L_V, 2)} m/s, với động lượng ${f(M.L_P)} kg m/s cần triệt tiêu. Xung lượng là như nhau dù cô tiếp đất thế nào, nhưng lực thì không:</p>
      ${tbl(['landing', "thời gian để dừng lại", "lực trung bình tăng thêm"], [["cứng, chân thẳng", `${M.DROP.stiff} s`, `${f(M.F_STIFF)} N`], ["mềm, gối và hông gập lại", `${M.DROP.soft} s`, `${f(M.F_SOFT)} N`]])}
      <p>Trong hình, cả hai đường cong lực–thời gian bao quanh cùng một diện tích; gập khớp trải nó ra trong thời gian dài gấp ${f(M.DROP.soft / M.DROP.stiff, 2)} lần, nên lực nhỏ hơn ${f(M.DROP.soft / M.DROP.stiff, 2)} lần. Cùng ý tưởng đó giải thích đệm bảo hộ, găng tay có đệm và việc “nhún” tay để bắt bóng. (Các lực này cộng thêm vào trọng lượng cơ thể.)</p>
      <p><b>Một pha tắc bóng.</b> Trong va chạm, tổng động lượng được bảo toàn. Một tiền đạo ${M.TACKLE.m1} kg chạy ${M.TACKLE.v1} m/s va vào một hậu vệ ${M.TACKLE.m2} kg chạy ${-M.TACKLE.v2} m/s theo hướng ngược lại, và họ cùng di chuyển đi:</p>
      <div class="eq">${tex(String.raw`v = \frac{${M.TACKLE.m1}\times${M.TACKLE.v1} + ${M.TACKLE.m2}\times(${M.TACKLE.v2})}{${M.TACKLE.m1}+${M.TACKLE.m2}} = \frac{${M.T_P1} - ${-M.T_P2}}{${M.TACKLE.m1 + M.TACKLE.m2}} = ${f(M.T_V, 2)}\ \text{m/s}`)}</div>
      <p>Cặp đó tiếp tục di chuyển theo hướng của tiền đạo: bên có nhiều động lượng hơn thắng trong va chạm.</p>
    `,
    cam: { target: [ST.landing, 5.6, 0], az: -6, el: 8, dist: 62 }, lit: 'soft', look: {}, scene: 'landing',
    fig: "Cùng một xung lượng, hai kiểu tiếp đất",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Chuyển động ném xiên", sub: "đường bay của quả tạ",
    body: `
      <p class="lede">Một khi quả tạ rời khỏi tay, vận động viên không còn thay đổi được đường đi của nó. Chỉ trọng lực (lực cản không khí rất nhỏ đối với quả tạ nặng) quyết định nó rơi ở đâu.</p>
      <p>Hãy xem vận tốc lúc ném là hai phần độc lập:</p>
      <ul>
        <li><b>Phương ngang</b>: không có lực theo phương ngang, nên vận tốc ngang không đổi (định luật I). Các chấm trong hình, cách nhau những khoảng thời gian bằng nhau, cách đều nhau theo phương ngang.</li>
        <li><b>Phương thẳng đứng</b>: trọng lực làm quả tạ tăng tốc xuống dưới với ${M.G} m/s² suốt chặng đường (định luật II), nên nó chậm dần khi đi lên, ngừng lên ở đỉnh, và nhanh dần khi đi xuống.</li>
      </ul>
      <p>Một cú ném giả định với ${M.SHOT.v} m/s và ${M.SHOT.deg}°, ném ra ở độ cao ${M.SHOT.h} m:</p>
      <div class="eq">${tex(String.raw`v_x = ${M.SHOT.v}\cos${M.SHOT.deg}^\circ = ${f(M.S_VX, 2)}\ \text{m/s} \qquad v_y = ${M.SHOT.v}\sin${M.SHOT.deg}^\circ = ${f(M.S_VY, 2)}\ \text{m/s}`)}</div>
      <p>Nó lên trong ${f(M.S_VY, 2)} / ${M.G} = ${f(M.S_TUP, 2)} s đến đỉnh ${f(M.S_TOP, 2)} m, và chạm đất sau tổng cộng ${f(M.S_T, 2)} s (giải ${M.SHOT.h} + ${f(M.S_VY, 2)}<i>t</i> − ½ × ${M.G}<i>t</i>² = 0). Tầm xa là vận tốc ngang nhân với thời gian bay:</p>
      <div class="eq">${tex(String.raw`R = v_x\,t = ${f(M.S_VX, 2)} \times ${f(M.S_T, 2)} = ${f(M.S_R, 2)}\ \text{m}`)}</div>
      <p>Đường đi là một <b>parabol</b>. Khối tâm của một vận động viên nhảy xa, một quả bóng được ném hoặc đá, và một vận động viên lặn đều đi theo một parabol, miễn là lực cản không khí nhỏ.</p>
    `,
    cam: { target: [ST.flight, 3.0, 0], az: -6, el: 6, dist: 58 }, lit: 'gravity', look: {}, scene: 'flight',
    fig: "Đường bay của một quả tạ",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Tốc độ, góc và độ cao khi rời tay", sub: "điều gì quyết định một vật ném bay xa bao nhiêu",
    body: `
      <p class="lede">Ba điều tại thời điểm ném quyết định tầm xa của một vật bị ném: tốc độ, góc và độ cao của nó. Tốc độ quan trọng nhất.</p>
      <p>Thay đổi từng yếu tố một so với cú ném ở trang trước (${M.SHOT.v} m/s, ${M.SHOT.deg}°, ${M.SHOT.h} m):</p>
      ${tbl(['release', "tốc độ (m/s)", 'angle', "độ cao (m)", "tầm xa (m)"], M.CASES.map(c => [c.name, f(c.v, 1), `${c.deg}°`, f(c.h, 1), f(c.R, 2)]))}
      <ul>
        <li><b>Tốc độ</b>: tầm xa tăng xấp xỉ theo bình phương tốc độ, nên thêm 1 m/s cộng thêm ${f(M.CASES[1].R - M.CASES[0].R, 2)} m. Đó là lý do người ném tập luyện sức mạnh.</li>
        <li><b>Góc</b>: ném ra và chạm đất ở cùng độ cao, góc tốt nhất là 45°. Ném ra từ trên điểm rơi, góc tốt nhất <i>nhỏ hơn</i> 45°: với cú ném này là ${f(M.S_OPT, 1)}°, cho ${f(M.S_OPT_R, 2)} m. Trong thực tế, vận động viên đẩy tạ ném gần 37°, vì họ có thể đẩy nhanh hơn ở góc phẳng hơn.</li>
        <li><b>Độ cao</b>: ném từ cao hơn kéo dài thời gian bay; người ném cao được lợi một chút.</li>
      </ul>
      <p>Một vận động viên nhảy xa bật nhảy ở khoảng 18–22°, thấp hơn nhiều so với 45°: với tốc độ bật nhảy (ở đây giả định là ${M.LONG.v} m/s), họ không thể tạo ra nhiều vận tốc thẳng đứng trong lúc chân chạm ván ngắn ngủi, nên họ giữ tốc độ ngang. Với góc bật nhảy ${M.LONG.deg}° và tiếp đất ngang mức, khối tâm đi được ${f(M.LONG_R, 2)} m trong không khí; thành tích đo được cộng thêm các khoảng cách phía trước ván và phía sau chỗ tiếp đất.</p>
    `,
    cam: { target: [ST.release, 4.0, 0], az: -6, el: 6, dist: 58 }, lit: 'angle', look: {}, scene: 'release',
    fig: "Tầm xa theo góc ném",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "Khối tâm", sub: "điểm cân bằng; kĩ thuật nhảy Fosbury flop",
    body: `
      <p class="lede">Khối tâm là điểm mà toàn bộ khối lượng của một vật có thể được coi là tập trung. Trọng lực tác dụng qua nó, và khi bay nó đi theo một parabol dù các chi làm gì.</p>
      <p>Khi đứng thẳng, khối tâm của một người ở khoảng ngang hông, khoảng 55% chiều cao, ngay phía trước xương cùng. Nó di chuyển mỗi khi cơ thể thay đổi hình dạng, và có thể nằm <i>ngoài</i> cơ thể, như khi gập người hoặc uốn cong. Khối lượng các bộ phận, tính theo phần của khối lượng cơ thể (xấp xỉ), là:</p>
      ${tbl(['segment', "tỉ lệ khối lượng cơ thể"], M.SEG.map(([n, x]) => [n, `${Math.round(100 * x)}%`]))}
      <p><b>Kiểu nhảy Fosbury flop.</b> Một vận động viên nhảy cao vượt xà đầu trước, lưng quay về phía xà, rồi uốn cong người. Đầu, tay và chân buông thõng dưới xà ở hai bên, nên khối tâm có thể đi <i>dưới</i> xà trong khi mọi bộ phận cơ thể đều qua phía trên nó. Trong hình, mô hình hóa cơ thể uốn cong như một cung, khối tâm nằm dưới xà ${M.FLOP.bar} m một đoạn ${f(M.COM_BELOW * 100)} cm lúc vượt xà. Người nhảy vượt qua một xà cao hơn mức khối tâm của họ từng đạt tới.</p>
      <p><b>Độ vững.</b> Một vật vững hơn khi khối tâm thấp và nằm trên một đế đỡ rộng: một đô vật hạ thấp người và mở rộng thế đứng; một vận động viên chạy nước rút ở tư thế sẵn sàng đặt khối tâm rất lệch về phía trước, gần mép đế, để ngã về phía trước vào cú chạy.</p>
    `,
    cam: { target: [ST.com - 2, 3.4, 0], az: -14, el: 10, dist: 44 }, lit: 'center', look: {}, scene: 'com',
    fig: "Khối tâm bên dưới xà",
  },
  {
    kicker: "B.2.1 · IB SEHS HL", title: "Va chạm và hệ số phục hồi", sub: "quả bóng nảy tốt đến đâu, và vì sao điều đó quan trọng",
    body: `
      <p class="lede">Khi một quả bóng chạm đất, vợt hay gậy, một phần động năng của nó mất đi dưới dạng nhiệt, âm thanh và biến dạng. Hệ số phục hồi, <i>e</i>, đo lượng nảy còn lại.</p>
      <div class="eq">${tex(String.raw`e = \frac{\text{relative speed of separation}}{\text{relative speed of approach}} \qquad \text{dropped on a fixed surface: } e = \sqrt{\frac{h_{\text{bounce}}}{h_{\text{drop}}}}`)}</div>
      <p><i>e</i> chạy từ 0 (hoàn toàn không đàn hồi: các vật dính vào nhau, như trong một pha tắc bóng) đến 1 (hoàn toàn đàn hồi: không mất năng lượng). Luật tennis kiểm tra bóng bằng cách thả chúng từ ${M.ITF.drop} cm xuống nền bê tông; chúng phải nảy lên giữa ${M.ITF.lo} và ${M.ITF.hi} cm, tức <i>e</i> giữa ${f(M.E_LO, 2)} và ${f(M.E_HI, 2)}. Quả bóng trong hình nảy ${M.BALL.bounce} cm:</p>
      <div class="eq">${tex(String.raw`e = \sqrt{\frac{${M.BALL.bounce}}{${M.BALL.drop}}} = ${f(M.E_BALL, 2)} \qquad v_{\text{in}} = ${f(M.V_IN, 2)}\ \text{m/s} \rightarrow v_{\text{out}} = ${f(M.V_OUT, 2)}\ \text{m/s}`)}</div>
      <p>Mỗi lần nảy đạt <i>e</i>² = ${f(M.E_BALL ** 2, 2)} độ cao lần trước: ${M.BALL.drop}, rồi ${[1, 2, 3].map(n => f(M.heightN(n))).join(', ')} cm.</p>
      <p><i>e</i> phụ thuộc vào cả hai bề mặt, tốc độ va chạm và nhiệt độ. Quả bóng squash được làm ấm trước khi chơi vì quả lạnh hầu như không nảy; sân đất nện cho cú nảy chậm hơn và cao hơn sân cỏ; và dây vợt, “điểm ngọt” của gậy và lõi của quả bóng golf đều được thiết kế xoay quanh lượng năng lượng mà chúng trả lại.</p>
    `,
    cam: { target: [ST.bounce - 0.5, 2.6, 0], az: -6, el: 6, dist: 58 }, lit: 'tennis', look: {}, scene: 'bounce',
    fig: "Các lần nảy của một quả bóng tennis",
  },
  {
    kicker: "B.2.1 · IB SEHS HL", title: "Ma sát", sub: "tĩnh và động; độ bám và độ trượt",
    body: `
      <p class="lede">Ma sát là lực giữa hai bề mặt, cản trở việc chúng trượt lên nhau. Một vận động viên cần nó để đạp đi, và đôi khi muốn nó càng ít càng tốt.</p>
      <p>Ma sát nghỉ bằng với bất kỳ lực nào cố làm các bề mặt trượt, cho đến một giới hạn; khi chúng trượt, ma sát trượt gần như không đổi và nhỏ hơn một chút:</p>
      <div class="eq">${tex(String.raw`F_{\text{static}} \le \mu_s R \qquad F_{\text{kinetic}} = \mu_k R`)}</div>
      <p>trong đó <i>R</i> là phản lực pháp tuyến và μ là hệ số ma sát của hai bề mặt. Trong hình, một vận động viên đẩy một chiếc xe tập nặng ${M.SLED.m} kg (các hệ số giả định μ<sub>s</sub> = ${M.SLED.us}, μ<sub>k</sub> = ${M.SLED.uk}). <i>R</i> = ${M.SLED.m} × ${M.G} = ${f(M.SLED_R)} N, nên:</p>
      <ul>
        <li>Xe không di chuyển cho đến khi lực đẩy đạt μ<sub>s</sub><i>R</i> = ${f(M.F_SMAX)} N: ma sát nghỉ tăng theo lực đẩy.</li>
        <li>Khi nó trượt, ma sát giảm xuống μ<sub>k</sub><i>R</i> = ${f(M.F_K)} N. Để giữ nó chuyển động với tốc độ không đổi, cô chỉ cần đẩy với lực đó (định luật I: không có lực tổng hợp, không có gia tốc).</li>
      </ul>
      <p>Ma sát phụ thuộc vào các bề mặt và mức chúng ép vào nhau, không phụ thuộc diện tích tiếp xúc. Thể thao định hình nó theo cả hai hướng: giày đinh, đinh giày, phấn và đế cao su làm tăng μ để bám tốt (một ${SHOE_LABEL} trên sân khô với μ<sub>s</sub> = ${M.SHOE.us} có thể đẩy sang bên với lực tối đa ${f(M.SHOE_F)} N trước khi trượt), trong khi ván trượt tuyết được bôi sáp, băng curling được quét và lưỡi xe trượt băng bobsleigh được đánh bóng để giảm nó.</p>
    `,
    cam: { target: [ST.friction, 3.6, 0], az: -6, el: 8, dist: 56 }, lit: 'fric', look: {}, scene: 'friction',
    fig: "Ma sát trên một chiếc xe trượt",
  },
  {
    kicker: "B.2.1 · IB SEHS HL", title: "Công, năng lượng và công suất", sub: "năng lượng của một cú nhảy đến từ đâu",
    body: `
      <p class="lede">Công được thực hiện khi một lực làm một vật dịch chuyển theo hướng của nó; công suất là tốc độ thực hiện công. Thể thao bùng nổ là về công suất.</p>
      <div class="eq">${tex(String.raw`W = Fd \qquad E_k = \tfrac12 mv^2 \qquad E_p = mgh \qquad P = \frac{W}{t} = Fv`)}</div>
      <p>Lấy cú nhảy squat từ trang định luật III: ${M.JUMP.m} kg, ${M.JUMP.F} N phản lực mặt đất trong ${M.JUMP.push} s. Hông nâng lên ${f(M.J_D, 3)} m trong lúc đẩy, nên:</p>
      <div class="eq">${tex(String.raw`W = ${M.JUMP.F} \times ${f(M.J_D, 3)} = ${f(M.W_PUSH)}\ \text{J} = \underbrace{${f(M.KE_TO)}\ \text{J}}_{E_k\ \text{at take-off}} + \underbrace{${f(M.PE_PUSH)}\ \text{J}}_{E_p\ \text{gained in the push}}`)}</div>
      <p>Trong không khí, động năng chuyển thành thế năng, nâng cô lên thêm ${f(M.J_H, 2)} m. Công suất trung bình của lúc đẩy là ${f(M.W_PUSH)} J / ${M.JUMP.push} s = ${f(M.P_AVG)} W, và lúc rời đất (<i>Fv</i>) nó đạt ${f(M.P_PEAK)} W. Cùng công đó thực hiện trong nửa thời gian sẽ làm công suất gấp đôi: đó là lý do tập plyometric và cử tạ Olympic nhằm tác dụng lực <i>nhanh</i>.</p>
      <p>Năng lượng được bảo toàn nhưng đổi dạng. Một vận động viên nhảy sào chạy đà ở khoảng ${M.VAULT.v} m/s; nếu toàn bộ động năng đó thành độ cao, nó sẽ nâng khối tâm lên ${f(M.VAULT_H, 1)} m (v²/2g). Cộng thêm độ cao khối tâm lúc bật và cú đẩy khỏi đầu sào, và đó là lý do các vận động viên nhảy sào vượt khoảng 6 m.</p>
    `,
    cam: { target: [ST.work, 3.6, 0], az: -6, el: 8, dist: 46 }, lit: 'workdone', look: {}, scene: 'work',
    fig: "Năng lượng trong một cú nhảy",
  },
  {
    kicker: "B.2.2 · IB SEHS", title: "Cơ học chất lưu: lực cản", sub: "không khí và nước cản chuyển động, càng lúc càng mạnh theo tốc độ",
    body: `
      <p class="lede">Không khí và nước là chất lưu, và mọi vật chuyển động trong chúng đều bị cản lại. Lực cản đó, gọi là lực cản của chất lưu, là lực chính mà người đi xe đạp, vận động viên bơi hay trượt tuyết phải thắng khi chuyển động nhanh.</p>
      <p>Lực cản tác dụng ngược chiều chuyển động. Nó có ba dạng:</p>
      <ul>
        <li><b>Lực cản bề mặt (ma sát nhớt)</b>: chất lưu cọ xát dọc theo bề mặt; giảm nhờ đồ bơi trơn nhẵn, cạo lông, mũ bơi.</li>
        <li><b>Lực cản hình dạng (lực cản áp suất)</b>: vùng áp suất thấp phía sau cơ thể; giảm nhờ dáng <b>khí động học</b> và diện tích cản phía trước nhỏ.</li>
        <li><b>Lực cản sóng</b>: trong bơi lội, là năng lượng tiêu tốn để tạo sóng ở mặt nước; giảm bằng cách bơi sâu hơn sau khi xuất phát hoặc quay đầu.</li>
      </ul>
      <div class="eq">${tex(String.raw`F_D = \tfrac12 \rho v^2 C_D A`)}</div>
      <p>ρ là khối lượng riêng của chất lưu (không khí ${M.RHO} kg/m³; nước nặng hơn khoảng 800 lần), <i>v</i> là tốc độ so với chất lưu, <i>C</i><sub>D</sub> là hệ số cản (phụ thuộc hình dạng) và <i>A</i> là diện tích cản phía trước. Lực cản tăng theo <b>bình phương</b> của tốc độ. Với một người đi xe đạp giả định chạy ở ${M.V_RIDE} m/s:</p>
      ${tbl(['position', "C<sub>D</sub>A (m²)", "lực cản (N)", "công suất chống lực cản (W)"], [['upright', M.CDA.upright, f(M.D_UP, 1), f(M.P_UP)], ['tucked', M.CDA.tuck, f(M.D_TUCK, 1), f(M.P_TUCK)]])}
      <p>Công suất cần thiết bằng lực cản × tốc độ, nên nó tăng theo <b>lập phương</b> của tốc độ. Cúi thấp tiết kiệm được ${f(M.P_UP - M.P_TUCK)} W ở đây, đó là lý do các tay đua cúi người, mặc đồ bó sát và đi theo nhóm: <b>đi nấp gió</b> sau lưng một tay đua khác làm lực cản giảm mạnh.</p>`,
    cam: { target: [ST.drag + 0.5, 3.0, 0], az: -6, el: 8, dist: 66 }, lit: 'dragf', look: {}, scene: 'drag',
    fig: "Lực cản tác dụng lên một người đạp xe",
  },
  {
    kicker: "B.2.2 · IB SEHS HL", title: "Lực đẩy Archimedes, lực nâng và hiệu ứng Magnus", sub: "nổi, bay và làm cong đường bóng",
    body: `
      <p class="lede">Chất lưu còn có thể đẩy một vật sang bên và lên trên. Đó là cách vận động viên bơi nổi, đĩa lướt đi và bóng xoáy bị lệch hướng.</p>
      <p><b>Lực đẩy Archimedes.</b> Một vật trong chất lưu bị đẩy lên với lực bằng trọng lượng của phần chất lưu bị vật chiếm chỗ (định luật Archimedes). Phổi đầy không khí giúp vận động viên bơi nổi cao hơn. Lực đẩy tác dụng qua <b>tâm đẩy</b> (ở ngực), còn trọng lực qua khối tâm (gần hông), nên chân có xu hướng chìm và cơ thể bị quay: đó là một lý do cần đạp chân mạnh.</p>
      <p><b>Lực nâng</b> tác dụng vuông góc với dòng chảy. Một chiếc đĩa hay lao được giữ ở <b>góc tới</b> làm không khí lệch xuống dưới và bị đẩy lên (định luật III), kéo dài quãng bay; người nhảy cầu trượt tuyết dang thành hình chữ V vì lý do tương tự. Lực nâng có cùng dạng với lực cản, ½ρ<i>v</i>²<i>C</i><sub>L</sub><i>A</i>.</p>
      <p><b>Hiệu ứng Magnus.</b> Quả bóng đang xoay kéo không khí quay theo, nên dòng khí rời bóng bị lệch về một phía và bóng bị đẩy sang phía còn lại (định luật III). Bóng bị đẩy về phía mà bề mặt của nó chuyển động cùng chiều với luồng không khí lướt qua. Xoáy tiến làm bóng tennis hạ thấp; xoáy lùi làm bóng golf bay lên; xoáy ngang làm đường cong của quả đá phạt.</p>
      <p>Trong hình (nhìn từ trên xuống, số liệu giả định), một quả bóng ${M.KICK.m} kg được sút với ${M.KICK.v} m/s và xoáy ngang. Lấy <i>C</i><sub>L</sub> = ${M.KICK.cl}:</p>
      <div class="eq">${tex(String.raw`F = \tfrac12 \rho C_L A v^2 = \tfrac12 \times ${M.RHO} \times ${M.KICK.cl} \times ${f(M.K_A, 4)} \times ${M.KICK.v}^2 = ${f(M.K_F, 2)}\ \text{N} \qquad a = \frac{F}{m} = ${f(M.K_ACC, 1)}\ \text{m/s}^2`)}</div>
      <p>Trong ${f(M.K_T, 1)} s bóng bay được ${M.KICK.dist} m, lực đó làm nó lệch ½<i>at</i>² = ${f(M.K_BEND, 1)} m: sút lệch ra ngoài hàng rào, bóng cong trở lại vào đúng đích, còn nếu không có xoáy thì bóng đã đi trượt.</p>`,
    cam: { target: [ST.magnus - 0.5, 4.4, 0], az: -4, el: 8, dist: 56 }, lit: 'magnusf', look: {}, scene: 'magnus',
    fig: "Hiệu ứng Magnus trong một quả đá phạt",
  },
  {
    kicker: "B.2.3 · IB SEHS", title: "Phân tích chuyển động", sub: "các giai đoạn, phân tích video và bàn đo lực",
    body: `
      <p class="lede">Các nhà cơ sinh học chia một kĩ năng thành các giai đoạn, đo từng giai đoạn và so sánh vận động viên với một mô hình kĩ thuật tốt. Hai công cụ đảm nhận phần lớn việc đo: video và bàn đo lực.</p>
      <p><b>Các giai đoạn.</b> Hầu hết kĩ năng được chia thành <b>chuẩn bị</b> (vung tay ra sau, chạy đà, động tác hạ người trước cú nhảy), <b>thực hiện</b> (chính động tác) và <b>hồi phục</b> (động tác kết thúc, tiếp đất). Phân tích riêng từng giai đoạn cho thấy lực được tạo ra ở đâu và mất đi ở đâu.</p>
      <p><b>Phân tích video</b> quay lại chuyển động, thường có đánh dấu trên các khớp, và đo góc, độ dời và vận tốc theo từng khung hình. Tốc độ khung hình giới hạn độ chính xác: ở ${M.FPS[0]} khung hình mỗi giây, một vận động viên chạy nước rút với ${M.SPRINT.vmax} m/s di chuyển ${f(100 * M.FRAME_MOVE[0])} cm giữa các khung hình; ở ${M.FPS[1]} khung hình mỗi giây thì là ${f(100 * M.FRAME_MOVE[1], 1)} cm. Một camera cho dữ liệu hai chiều, trong một mặt phẳng; nhiều camera cho dữ liệu ba chiều.</p>
      <p><b>Bàn đo lực</b> đo phản lực của mặt đất nhiều lần mỗi giây. Hình là một cú nhảy có động tác hạ người trước (countermovement jump) của một vận động viên giả định nặng ${M.CMJ.m} kg, lực tính theo đơn vị trọng lượng cơ thể:</p>
      ${tbl(['phase', "từ (s)", "đến (s)"], M.PHASES.map(p => [p.name, f(p.from, 2), f(p.to, 2)]))}
      <p>Dưới đường trọng lượng cơ thể, cô tăng tốc xuống; ở trên đường đó, cô tăng tốc lên. Cộng dồn (F − W) × Δt từ lúc bắt đầu cho ra xung lượng tổng hợp, và chia cho khối lượng cho ra vận tốc rời đất: ${f(M.CMJ_V, 2)} m/s, nên độ cao cú nhảy là ${f(M.CMJ_V, 2)}² / (2 × ${M.G}) = ${f(100 * M.CMJ_H)} cm và thời gian bay là ${f(M.CMJ_FT, 2)} s. Lực đỉnh là ${f(M.PEAK_BW, 1)} lần trọng lượng cơ thể.</p>
      <p>Huấn luyện viên dùng cùng dữ liệu này để phát hiện sự bất đối xứng giữa hai chân, theo dõi mệt mỏi và đánh giá mức sẵn sàng trở lại sau chấn thương.</p>`,
    cam: { target: [ST.analysis + 1.5, 2.8, 0], az: -6, el: 8, dist: 60 }, lit: 'trace', look: {}, scene: 'analysis',
    fig: "Một đồ thị từ bàn đo lực",
  },
];

const jf = s => [['phase', jump(s).name], ['force', `${f(jump(s).F)} N`]];
export const PLATES = {
  legs: { text: "Mỗi đoạn đường chạy là một vectơ: có độ lớn và hướng. Cộng theo quy tắc nối đầu đuôi, chúng cho độ dời.", facts: () => M.LEGS.map(([x, y], i) => [`leg ${i + 1}`, `${Math.abs(x || y)} m ${x > 0 ? 'east' : x < 0 ? 'west' : 'north'}`]) },
  distance: { text: "Quãng đường: độ dài của đường đi, là một đại lượng vô hướng.", facts: () => [["toàn bộ hành trình", `${M.DIST} m`], ["tốc độ trung bình", `${f(M.SPEED_AVG, 1)} m/s`]] },
  displacement: { text: "Độ dời: từ điểm đầu đến điểm cuối theo đường thẳng, là một vectơ.", facts: () => [["toàn bộ hành trình", `${M.DISP} m về phía bắc`], ["vận tốc trung bình", `${f(M.VEL_AVG, 1)} m/s hướng bắc`]] },
  runner: { text: "Cầu thủ chạy cánh, nhìn từ trên xuống (giả định).", facts: () => [['time', `${M.RUN_S} s`]] },
  lane: { text: "Đường chạy 100 m, đánh dấu mỗi 10 m; thời gian chạy qua từng mốc hiện ra khi vượt qua mốc đó.", facts: () => [["10 m đầu", `${f(M.SPLITS[0].split, 2)} s`], ["10 m cuối", `${f(M.SPLITS[9].split, 2)} s`]] },
  sprinter: { text: "Một vận động viên chạy nước rút ưu tú giả định: v = vmax(1 − e^(−t/τ)).", facts: s => [['time', `${f(Math.min(sprintT(s), M.T100), 2)} s`], ['position', `${f(Math.min(M.xAt(sprintT(s)), 100), 1)} m`]] },
  velocity: { text: "Vận tốc theo thời gian: độ dốc là gia tốc, diện tích là quãng đường đã chạy.", facts: s => [['velocity', `${f(M.vAt(sprintT(s)), 2)} m/s`], ['acceleration', `${f(M.aAt(sprintT(s)), 2)} m/s²`]] },
  ground: { text: "Đường chạy đẩy lên (phản lực pháp tuyến) và đẩy về phía trước (ma sát lên giày đinh).", facts: () => [["phản lực pháp tuyến", `${f(M.W_SPRINT)} N`]] },
  athlete: { text: `Vận động viên chạy nước rút, ${M.SPRINT.m} kg.`, facts: () => [['weight', `${f(M.W_SPRINT)} N`], ['inertia', "được quyết định bởi khối lượng của cô ấy"]] },
  netforce: { text: "Lực không cân bằng hướng về phía trước. F = ma: nó giảm dần khi cô gần đạt tốc độ tối đa.", facts: () => [["lúc đầu", `${f(M.F_START)} N`], [`sau ${M.T_1S} s`, `${f(M.F_1S)} N`], [`sau ${M.T_4S} s`, `${f(M.F_4S)} N`]] },
  weightreaction: { text: "Trọng lượng và phản lực pháp tuyến: cân bằng nhau, nên không có gia tốc thẳng đứng.", facts: () => [['each', `${f(M.W_SPRINT)} N`]] },
  vel: { text: "Vận tốc của cô, tăng lên trong khi có lực tổng hợp tác dụng.", facts: () => [["tốc độ tối đa", `${M.SPRINT.vmax} m/s`]] },
  floor: { text: "Mặt đất: nó đẩy lại vận động viên đúng bằng lực cô đẩy nó.", facts: jf },
  jumper: { text: `Một vận động viên ${M.JUMP.m} kg thực hiện cú nhảy squat (số liệu giả định).`, facts: () => [['weight', `${f(M.J_W)} N`], ["độ cao cú nhảy", `${f(M.J_H, 2)} m`]] },
  grf: { text: "Phản lực của mặt đất: mặt đất tác dụng lên vận động viên. Khi lớn hơn trọng lượng cơ thể, cô tăng tốc lên trên.", facts: s => [['now', `${f(jump(s).F)} N`], ['net', `${f(jump(s).F - (jump(s).F > 0 ? M.J_W : 0))} N`]] },
  onground: { text: "Lực đẩy của vận động viên lên mặt đất: bằng và ngược chiều với phản lực của mặt đất, tác dụng lên mặt đất.", facts: s => [['now', `${f(jump(s).F)} N, hướng xuống`]] },
  jweight: { text: "Trọng lượng: lực hút của Trái Đất lên vận động viên, không đổi.", facts: () => [['weight', `${f(M.J_W)} N`]] },
  stiff: { text: "Tiếp đất cứng làm cơ thể dừng lại trong thời gian ngắn, nên lực lớn.", facts: () => [['time', `${M.DROP.stiff} s`], ["lực trung bình tăng thêm", `${f(M.F_STIFF)} N`], ['impulse', `${f(M.L_P)} N s`]] },
  soft: { text: "Tiếp đất mềm làm các khớp gập lại, trải cùng một xung lượng ra trong thời gian dài hơn.", facts: () => [['time', `${M.DROP.soft} s`], ["lực trung bình tăng thêm", `${f(M.F_SOFT)} N`], ['impulse', `${f(M.L_P)} N s`]] },
  thrower: { text: "Người ném: toàn bộ đường bay của quả tạ được quyết định tại thời điểm ném ra.", facts: () => [['speed', `${M.SHOT.v} m/s`], ['angle', `${M.SHOT.deg}°`], ['height', `${M.SHOT.h} m`]] },
  path: { text: "Quỹ đạo bay, một parabol. Các chấm tại những thời điểm cách đều nhau cũng cách đều nhau theo phương ngang.", facts: () => [['range', `${f(M.S_R, 2)} m`], ["thời gian bay", `${f(M.S_T, 2)} s`], ['peak', `${f(M.S_TOP, 2)} m`]] },
  shot: { text: `Quả tạ ${M.SHOT.m} kg.`, facts: s => { const p = M.shotAt(shotT(s)); return [['time', `${f(shotT(s), 2)} s`], ['position', `${f(p.x, 1)} m theo phương ngang, ${f(Math.max(p.y, 0), 1)} m lên cao`]]; } },
  svel: { text: "Vận tốc và các thành phần nằm ngang và thẳng đứng của nó.", facts: s => { const p = M.shotAt(shotT(s)); return [['horizontal', `${f(p.vx, 2)} m/s (không đổi)`], ['vertical', `${f(p.vy, 2)} m/s`]]; } },
  gravity: { text: "Trọng lượng, lực duy nhất khi đang bay: nó làm vận tốc thẳng đứng thay đổi 9.81 m/s mỗi giây.", facts: () => [['weight', `${f(M.SHOT.m * M.G, 1)} N`], ['acceleration', `${M.G} m/s² hướng xuống`]] },
  ghosts: { text: "Cùng một cú ném, ném ở góc 30° và góc 45°.", facts: () => [['30°', `${f(M.rangeOf(M.SHOT.v, 30, M.SHOT.h), 2)} m`], ['45°', `${f(M.rangeOf(M.SHOT.v, 45, M.SHOT.h), 2)} m`]] },
  optimum: { text: "Khi ném từ trên mặt đất, góc tốt nhất nhỏ hơn 45°.", facts: () => [['optimum', `${f(M.S_OPT, 1)}°`], ['range', `${f(M.S_OPT_R, 2)} m`]] },
  angle: { text: "Góc ném thay đổi; giữ nguyên tốc độ và độ cao.", facts: s => { const d = M.sweepDeg(M.U(s, 'release')); return [['angle', `${f(d)}°`], ['range', `${f(M.rangeOf(M.SHOT.v, d, M.SHOT.h), 2)} m`]]; } },
  bar: { text: "Xà, nhìn từ đầu mút.", facts: () => [['height', `${M.FLOP.bar} m`]] },
  arch: { text: "Thân người uốn cong: đầu và chân thõng xuống dưới xà ở hai bên.", facts: () => [["được mô hình hóa như", "một cung"]] },
  center: { text: "Khối tâm: nó đi theo một parabol khi bay, và ở đây đi qua phía dưới xà.", facts: () => [["tại thời điểm vượt qua", `${f(M.COM_Y, 2)} m phía trên `], ["thấp hơn xà", `${f(M.COM_BELOW * 100)} cm`]] },
  stander: { text: "Khi đứng thẳng, khối tâm ở gần hông.", facts: () => [['about', "55% chiều cao"]] },
  ruler: { text: "Phép thử độ nảy của bóng tennis: thả xuống nền bê tông, đo đến đáy quả bóng.", facts: () => [['drop', `${M.ITF.drop} cm`], ["độ nảy lại cho phép", `${M.ITF.lo}–${M.ITF.hi} cm`]] },
  tennis: { text: "Quả bóng: mỗi lần nảy chỉ lấy lại một phần tốc độ.", facts: () => [['e', f(M.E_BALL, 2)], ["tốc độ vào, ra", `${f(M.V_IN, 2)}, ${f(M.V_OUT, 2)} m/s`]] },
  heights: { text: "Độ cao theo thời gian: mỗi lần nảy đạt e² của lần trước.", facts: () => [1, 2, 3].map(n => [`bounce ${n}`, `${f(M.heightN(n))} cm`]) },
  turf: { text: "Bề mặt; cùng với đáy xe trượt quyết định μ.", facts: () => [['μs', `${M.SLED.us}`], ['μk', `${M.SLED.uk}`]] },
  sled: { text: `Một chiếc xe trượt ${M.SLED.m} kg.`, facts: () => [["phản lực pháp tuyến", `${f(M.SLED_R)} N`]] },
  push: { text: "Lực đẩy của vận động viên.", facts: s => [['now', `${f(M.pushAt(M.U(s, 'friction')))} N`]] },
  fric: { text: "Ma sát: bằng lực đẩy khi còn đứng yên, rồi bằng giá trị ma sát trượt khi đang trượt.", facts: s => [['now', `${f(M.frictionAt(M.U(s, 'friction')))} N`], ['state', M.slipAt(M.U(s, 'friction')) ? 'kinetic' : 'static']] },
  limits: { text: "Giới hạn ma sát nghỉ và ma sát trượt.", facts: () => [["μs R", `${f(M.F_SMAX)} N`], ["μk R", `${f(M.F_K)} N`]] },
  wjumper: { text: "Cú nhảy squat từ trang về định luật thứ ba.", facts: () => [["tốc độ lúc rời đất", `${f(M.J_V, 2)} m/s`], ["quãng đường đẩy", `${f(M.J_D, 3)} m`]] },
  workdone: { text: "Công của phản lực mặt đất: lực × quãng đường.", facts: () => [['work', `${f(M.W_PUSH)} J`], ["công suất trung bình", `${f(M.P_AVG)} W`]] },
  ke: { text: "Động năng: ½mv².", facts: () => [["lúc rời đất", `${f(M.KE_TO)} J`]] },
  pe: { text: "Thế năng thu được kể từ đáy của động tác squat: mgh.", facts: () => [["lúc rời đất", `${f(M.PE_PUSH)} J`], ["ở điểm cao nhất", `${f(M.PE_PUSH + M.PE_TOP)} J`]] },
  cyclist: { text: "Người đi xe cúi thấp: diện tích cản phía trước nhỏ hơn, C<sub>D</sub>A thấp hơn.", facts: () => [["C<sub>D</sub>A", `${M.CDA.tuck} m²`]] },
  bike: { text: "Chiếc xe đạp; bánh xe và giò đạp quay theo tốc độ.", facts: s => [['speed', `${f(M.rideV(M.U(s, 'drag')), 1)} m/s`]] },
  dragf: { text: "Lực cản khi cúi thấp: ½ρv²C<sub>D</sub>A. Tốc độ tăng gấp đôi thì lực cản tăng gấp bốn.", facts: s => { const v = M.rideV(M.U(s, 'drag')); return [['speed', `${f(v, 1)} m/s`], ['drag', `${f(M.dragOf(M.CDA.tuck, v), 1)} N`], ['power', `${f(M.dragOf(M.CDA.tuck, v) * v)} W`]]; } },
  upright: { text: "Cùng người đạp xe đó khi ngồi thẳng lưng.", facts: s => { const v = M.rideV(M.U(s, 'drag')); return [['drag', `${f(M.dragOf(M.CDA.upright, v), 1)} N`]]; } },
  speed: { text: "Vận tốc: tốc độ trong không khí đứng yên.", facts: s => [['speed', `${f(M.rideV(M.U(s, 'drag')), 1)} m/s`]] },
  wall: { text: "Hàng rào phòng ngự.", facts: () => [['distance', `${M.WALL} m`], ["quả bóng bay qua nó", `${f(-M.K_WALL_Y, 1)} m sang bên`]] },
  goal: { text: "Khung thành.", facts: () => [['width', `${2 * M.GOAL_HALF} m`]] },
  straight: { text: "Không có xoáy, bóng sẽ bay thẳng theo hướng sút.", facts: () => [["lệch khỏi mục tiêu", `${f(M.K_BEND, 1)} m tính từ tâm`]] },
  kick: { text: "Quả bóng đang xoáy và đường bay cong của nó.", facts: () => [['speed', `${M.KICK.v} m/s`], ['bend', `${f(M.K_BEND, 1)} m`]] },
  magnusf: { text: "Lực Magnus, vuông góc với quỹ đạo, hướng về phía có bề mặt chuyển động cùng chiều với luồng không khí lướt qua.", facts: () => [['force', `${f(M.K_F, 2)} N`], ["gia tốc theo phương ngang", `${f(M.K_ACC, 1)} m/s²`]] },
  kvel: { text: "Vận tốc của quả bóng.", facts: () => [['speed', `${M.KICK.v} m/s`]] },
  plate: { text: "Bàn đo lực: cảm biến biến dạng hoặc cảm biến áp điện dưới một tấm cứng.", facts: () => [['measures', "phản lực từ mặt đất"]] },
  cmjumper: { text: `Một vận động viên ${M.CMJ.m} kg, cú nhảy có động tác hạ người trước (đường ghi giả định).`, facts: () => [["độ cao cú nhảy", `${f(100 * M.CMJ_H)} cm`]] },
  trace: { text: "Lực theo thời gian. Diện tích phía trên trọng lượng cơ thể trừ đi diện tích phía dưới là xung lượng tổng hợp.", facts: () => [["vận tốc lúc rời đất", `${f(M.CMJ_V, 2)} m/s`], ["thời gian bay", `${f(M.CMJ_FT, 2)} s`], ['peak', `${f(M.PEAK_BW, 1)} × trọng lượng cơ thể`]] },
  bodyweight: { text: "Đường trọng lượng cơ thể.", facts: () => [["trọng lượng cơ thể", `${f(M.CMJ_W)} N`]] },
};
