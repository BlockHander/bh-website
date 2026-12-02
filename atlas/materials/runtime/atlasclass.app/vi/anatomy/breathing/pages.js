// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const aw = k => M.AIRWAY.find(a => a.key === k);
const awNow = s => M.AIRWAY[M.cycle(s, 'airway', M.AIRWAY.length).k];
const sat = p => Math.round(M.satAt(p));
const ex = { p1: M.ATM, v1: M.BOY.v0, v2: M.BOY.v0 + M.BOY.dv };

export const PAGES = [
  {
    kicker: "Chương 7", title: "Hô hấp và trao đổi khí", sub: "đường dẫn khí, cơ chế hô hấp, các thể tích phổi, trao đổi và vận chuyển khí, điều hòa",
    body: `
      <p class="lede">Mọi tế bào đều cần được cung cấp O₂ đều đặn và phải thải CO₂. Hệ hô hấp đưa không khí đến gần máu; hệ tim mạch mang các khí đến và đi khỏi tế bào.</p>
      <p>Không khí đi theo một đường duy nhất, hình tô sáng từ trên xuống:</p>
      ${tbl(['part', 'does', 'zone'], M.AIRWAY.map(a => [a.name, a.does, a.zone]))}
      <p><b>Vùng dẫn khí</b>, từ mũi đến các tiểu phế quản nhỏ nhất, chỉ vận chuyển, làm sạch, làm ấm và làm ẩm không khí. Lớp lót của nó giữ bụi trong chất nhầy, và lông chuyển quét chất nhầy lên họng để nuốt xuống (<b>thang cuốn nhầy–lông chuyển</b>), thứ mà khói thuốc làm tê liệt. Trao đổi khí chỉ diễn ra ở <b>vùng hô hấp</b>: các tiểu phế quản nhỏ nhất, các ống phế nang và các phế nang.</p>`,
    cam: { target: [ST.airway, 6.4, 0], az: -10, el: 6, dist: 30 }, lit: 'trachea', look: {}, scene: 'airway',
    fig: "Từ mũi đến phế nang",
  },
  {
    kicker: '7.1', title: "Các phế nang", sub: "nơi không khí gặp máu",
    body: `
      <p class="lede">Phổi chứa hàng trăm triệu phế nang, mỗi phế nang được các mao mạch bao quanh. Cùng nhau chúng tạo nên một bề mặt trao đổi khí rất rộng và mỏng.</p>
      ${tbl(['cell', 'where', 'does'], M.ALV_CELLS)}
      <p><b>Màng hô hấp</b>, gồm thành phế nang cộng với thành mao mạch, cực kì mỏng, nên các khí đi qua nó bằng <b>khuếch tán</b> đơn thuần trong một phần nhỏ của giây. Trong hình, O₂ đi vào máu và CO₂ đi ra.</p>
      <p>Lớp nước lót phế nang có sức căng bề mặt kéo chúng xẹp lại. <b>Chất hoạt động bề mặt (surfactant)</b> làm giảm sức căng đó. Trẻ sinh rất non có thể chưa tạo đủ, nên phế nang xẹp sau mỗi hơi thở (hội chứng suy hô hấp). Bất cứ điều gì làm dày màng (dịch trong viêm phổi) hoặc phá hủy phế nang (khí phế thũng) đều làm trao đổi khí chậm lại.</p>`,
    cam: { target: [ST.alveolus, 5.6, 0], az: -8, el: 8, dist: 30 }, lit: 'capA', look: {}, scene: 'alveolus',
    fig: "Không khí gặp máu",
  },
  {
    kicker: '7.2', title: "Chúng ta thở như thế nào", sub: "định luật Boyle, cơ hoành và sự chênh lệch áp suất",
    body: `
      <p class="lede">Không khí chảy từ nơi áp suất cao đến nơi áp suất thấp. Hô hấp hoạt động bằng cách thay đổi thể tích lồng ngực, làm thay đổi áp suất trong phổi.</p>
      <p><b>Định luật Boyle:</b> với một lượng khí xác định ở nhiệt độ không đổi, áp suất và thể tích tỉ lệ nghịch với nhau:</p>
      <p class="eq">P₁V₁ = P₂V₂</p>
      <p>Nếu ${ex.v1} L không khí ở ${ex.p1} mm Hg được giãn ra thành ${ex.v2} L, áp suất của nó sẽ giảm xuống ${ex.p1} × ${ex.v1}/${ex.v2} ≈ ${Math.round(M.BOYLE(ex.p1, ex.v1, ex.v2))} mm Hg. Phổi không bao giờ giãn đến mức đó, vì không khí tràn vào ngay khi áp suất chỉ thấp hơn một chút so với không khí bên ngoài; hình cho thấy áp suất thấp hơn ${M.ATM} chỉ khoảng vài mm trong lúc không khí đi vào.</p>
      <ul>
        <li><b>Hít vào</b> (chủ động): <b>cơ hoành</b> co và phẳng ra, còn các cơ liên sườn ngoài nâng xương sườn lên. Lồng ngực to ra; phổi, được giữ sát thành ngực nhờ dịch giữa các lá màng phổi, giãn ra theo. Áp suất bên trong giảm xuống thấp hơn áp suất khí quyển, và không khí chảy vào.</li>
        <li><b>Thở ra</b> (lúc nghỉ, thụ động): các cơ giãn ra; phổi đàn hồi co lại, thể tích nhỏ đi, áp suất tăng lên cao hơn áp suất khí quyển, và không khí chảy ra. Thở ra gắng sức dùng các cơ bụng và cơ liên sườn trong.</li>
      </ul>`,
    cam: { target: [ST.boyle, 5.2, 0], az: -10, el: 6, dist: 40 }, lit: 'diaphragm', look: {}, scene: 'boyle',
    fig: "Thể tích tăng, áp suất giảm",
  },
  {
    kicker: '7.3', title: "Các thể tích phổi", sub: "thể tích khí lưu thông, thể tích dự trữ, dung tích sống",
    body: `
      <p class="lede"><b>Phế dung kế</b> đo lượng không khí đi vào và đi ra. Hình vẽ phế dung đồ của một người đàn ông trưởng thành điển hình: những nhịp thở yên tĩnh, hơi hít vào sâu nhất có thể, hơi thở ra sâu nhất có thể.</p>
      ${tbl(['volume', 'what', 'about'], [["Thể tích khí lưu thông (TV)", "một nhịp thở yên tĩnh", `${M.VOL.tv} mL`], ["Thể tích dự trữ hít vào (IRV)", "lượng khí thêm có thể hít vào", `${M.VOL.irv} mL`], ["Thể tích dự trữ thở ra (ERV)", "lượng khí thêm có thể gắng thở ra", `${M.VOL.erv} mL`], ["Thể tích khí cặn (RV)", "lượng khí luôn còn lại", `${M.VOL.rv} mL`]])}
      <p>Các dung tích là tổng của các thể tích:</p>
      <p class="eq">dung tích sống = TV + IRV + ERV = ${M.VOL.tv} + ${M.VOL.irv} + ${M.VOL.erv} = ${M.VC} mL</p>
      <p class="eq">tổng dung tích phổi = dung tích sống + RV = ${M.VC} + ${M.VOL.rv} = ${M.TLC} mL</p>
      <p>Dung tích sống thường là 4000–5000 mL; các thể tích ở nữ nhỏ hơn (tổng dung tích phổi khoảng 4200 mL). Không thể thở ra hết thể tích khí cặn vì lồng ngực không ép phổi xẹp hoàn toàn được; nó giữ cho phế nang luôn mở và trao đổi khí diễn ra giữa các nhịp thở.</p>`,
    cam: { target: [ST.spiro + 0.6, 4.4, 0], az: -6, el: 4, dist: 52 }, lit: 'spiro', look: {}, scene: 'spiro',
    fig: "Một phế dung đồ",
  },
  {
    kicker: '7.4', title: "Trao đổi khí", sub: "áp suất riêng phần và khuếch tán",
    body: `
      <p class="lede">Mỗi khí trong một hỗn hợp tạo ra một phần riêng của áp suất tổng, gọi là <b>áp suất riêng phần</b> (định luật Dalton). Một khí khuếch tán từ nơi áp suất riêng phần của nó cao hơn đến nơi thấp hơn.</p>
      <p>Không khí có khoảng ${M.O2_FRAC * 100}% O₂, nên ở mực nước biển PO₂ = ${M.O2_FRAC} × ${M.ATM} ≈ ${M.PP.air.o2} mm Hg. Trong phế nang nó thấp hơn, khoảng ${M.PP.alv.o2}, vì không khí mới hòa lẫn với không khí đã có sẵn ở đó.</p>
      ${tbl(['', "PO₂ (mm Hg)", "PCO₂ (mm Hg)"], [["Máu đến phổi", M.PP.venous.o2, M.PP.venous.co2], ["Khí phế nang", M.PP.alv.o2, M.PP.alv.co2], ["Máu rời phổi", `about ${M.PP.arterial.o2}`, M.PP.arterial.co2]])}
      <p>Ở phổi (<b>hô hấp ngoài</b>), O₂ đi vào máu theo građien ${M.PP.alv.o2} − ${M.PP.venous.o2} = ${M.PP.alv.o2 - M.PP.venous.o2} mm Hg; CO₂ đi ra theo građien chỉ ${M.PP.venous.co2 - M.PP.alv.co2} mm Hg, nhưng CO₂ hòa tan và khuếch tán dễ hơn nhiều nên sự trao đổi vẫn theo kịp. Ở các mô (<b>hô hấp trong</b>), các građien đảo chiều: O₂ rời máu và CO₂ đi vào máu.</p>`,
    cam: { target: [ST.gas, 2.8, 0], az: -6, el: 6, dist: 40 }, lit: 'ppBars', look: {}, scene: 'gas',
    fig: "Theo chiều građien",
  },
  {
    kicker: '7.5', title: "Vận chuyển O₂ và CO₂", sub: "độ bão hòa hemoglobin; bicarbonate",
    body: `
      <p class="lede">Rất ít O₂ hòa tan trong huyết tương. Hầu hết O₂ đi trên hemoglobin, và lượng hemoglobin mang được phụ thuộc vào PO₂ xung quanh nó.</p>
      <p>Hình vẽ <b>đường cong phân li oxygen–hemoglobin</b>. Hình chữ S của nó rất quan trọng:</p>
      <ul>
        <li>Ở PO₂ của phổi khoảng ${M.PP.arterial.o2} mm Hg, hemoglobin bão hòa khoảng ${sat(M.PP.arterial.o2)}%, và đường cong phẳng, nên ngay cả khi PO₂ phế nang giảm khá nhiều thì lượng O₂ mang theo cũng hầu như không giảm.</li>
        <li>Ở mô đang nghỉ với ${M.PP.venous.o2} mm Hg, nó vẫn bão hòa khoảng ${sat(M.PP.venous.o2)}%: máu quay về còn dự trữ. Ở đoạn đường cong dốc, PO₂ chỉ giảm thêm một chút, như trong cơ đang hoạt động, cũng giải phóng rất nhiều O₂.</li>
      </ul>
      <p>Nhiều CO₂ hơn, nhiều acid hơn (pH thấp hơn) và nhiệt độ cao hơn, đều là dấu hiệu của mô đang hoạt động mạnh, làm đường cong dịch sang phải (<b>hiệu ứng Bohr</b>): hemoglobin nhả nhiều O₂ hơn đúng nơi cần. Đường cong màu xanh là một dịch chuyển sang phải mang tính minh họa.</p>
      ${tbl(["CO₂ được vận chuyển dưới dạng", 'share'], M.CO2T)}
      <p>Phần lớn CO₂ biến thành bicarbonate bên trong hồng cầu, nhờ enzyme <b>carbonic anhydrase</b> đẩy nhanh: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. Ở phổi, phản ứng chạy ngược lại và CO₂ được thở ra.</p>`,
    cam: { target: [ST.curve, 4.6, 0], az: -6, el: 4, dist: 34 }, lit: 'ohCurve', look: {}, scene: 'curve',
    fig: "Đường cong hình chữ S",
  },
  {
    kicker: '7.6', title: "Điều hòa hô hấp", sub: "thân não và các thụ thể hóa học",
    body: `
      <p class="lede">Hô hấp diễn ra không cần suy nghĩ, do <b>các trung tâm hô hấp</b> ở hành não và cầu não điều khiển, chúng gửi tín hiệu nhịp nhàng đến cơ hoành (qua các dây thần kinh hoành) và các cơ liên sườn. Một người trưởng thành lúc nghỉ thở khoảng ${M.RATE[0]} đến ${M.RATE[1]} nhịp mỗi phút.</p>
      <p>Tín hiệu mạnh nhất để điều chỉnh hô hấp là <b>CO₂</b>, không phải O₂. CO₂ tạo ra acid (H⁺) trong máu và dịch não tủy; <b>thụ thể hóa học trung ương</b> ở hành não và <b>thụ thể hóa học ngoại biên</b> ở động mạch chủ và động mạch cảnh cảm nhận nó, và hành não làm hô hấp nhanh hơn, sâu hơn cho đến khi lượng CO₂ thừa được thải đi. Các thụ thể hóa học ngoại biên cũng đáp ứng khi O₂ giảm mạnh.</p>
      <p>Hình chạy một lần nín thở: CO₂ tăng dần, cảm giác muốn thở càng mạnh, và khi thở lại thì nhanh và sâu cho đến khi CO₂ về khoảng 40 mm Hg. Đây là điều hòa ngược âm tính, và là lí do bạn không thể cố ý nín thở đến khi ngất đi; cảm giác muốn thở thắng trước.</p>
      <p><b>Tăng thông khí</b> (thở nhanh hơn mức cần thiết) thải quá nhiều CO₂, làm tăng pH máu và có thể gây chóng mặt, tê ran.</p>`,
    cam: { target: [ST.control + 0.4, 5.4, 0], az: -6, el: 6, dist: 46 }, lit: 'chemo', look: {}, scene: 'control',
    fig: "Do CO₂ điều khiển",
  },
];

const way = k => ({ text: `${aw(k).name}: ${aw(k).does}.`, facts: s => [['zone', aw(k).zone], ["đang được tô sáng", awNow(s).name]] });
export const PLATES = {
  headB: { text: "Đầu và ngực, vẽ trong suốt.", facts: () => [['lungs', "phải (3 thùy) và trái (2 thùy)"]] },
  nose: way('nose'), pharynx: way('pharynx'), larynx: way('larynx'), trachea: way('trachea'), bronchi: way('bronchi'), bronchioles: way('bronchioles'), alveoli: way('alveoli'),
  alveolusA: { text: "Một phế nang.", facts: () => [["trao đổi bằng", 'diffusion']] },
  alvCells: { text: "Các tế bào của thành phế nang.", facts: () => M.ALV_CELLS.map(c => [c[0], c[2]]) },
  capA: { text: "Một mao mạch phổi bao quanh phế nang.", facts: () => [["PO₂ lúc đến", `${M.PP.venous.o2} mm Hg`], ["PO₂ lúc rời đi", `khoảng ${M.PP.arterial.o2} mm Hg`]] },
  gasesA: { text: "O₂ khuếch tán vào máu, CO₂ khuếch tán ra.", facts: () => [['membrane', "thành phế nang + thành mao mạch"]] },
  chest: { text: "Khoang ngực.", facts: () => [['law', "P₁V₁ = P₂V₂"]] },
  lungsB: { text: "Hai lá phổi, giãn ra và co lại theo lồng ngực.", facts: s => [["thể tích hiện tại", `${(M.BOY.v0 + M.BOY.dv * M.breathAt(M.U(s, 'boyle'))).toFixed(2)} L (minh họa)`]] },
  diaphragm: { text: "Cơ hoành: cơ chính của hô hấp.", facts: s => [['now', Math.sin(2 * Math.PI * M.U(s, 'boyle')) > 0 ? "đang co: hít vào" : "đang giãn: thở ra"]] },
  airB: { text: "Không khí chuyển động theo chiều giảm của áp suất.", facts: s => [["áp suất bên trong hiện tại", `${M.pressNow(M.U(s, 'boyle')).toFixed(1)} mm Hg`], ['outside', `${M.ATM} mm Hg`]] },
  spiro: { text: "Một phế dung đồ (thời gian mang tính minh họa).", facts: s => { const t = M.U(s, 'spiro') * M.SP.span; return [["thể tích khí trong phổi hiện tại", `${Math.round(M.spAt(t))} mL`]]; } },
  volBars: { text: "Bốn thể tích phổi, xếp chồng lên nhau.", facts: () => [["dung tích sống", `${M.VC} mL`], ["tổng dung tích phổi", `${M.TLC} mL`]] },
  alvAir: { text: "Khí phế nang.", facts: () => [['PO₂', `${M.PP.alv.o2} mm Hg`], ['PCO₂', `${M.PP.alv.co2} mm Hg`]] },
  capG: { text: "Máu trong một mao mạch phổi, chảy từ các tĩnh mạch của cơ thể về phía bên trái của tim.", facts: () => [['arriving', `PO₂ ${M.PP.venous.o2}, PCO₂ ${M.PP.venous.co2}`], ['leaving', `PO₂ khoảng ${M.PP.arterial.o2}, PCO₂ ${M.PP.arterial.co2}`]] },
  gasesG: { text: "O₂ và CO₂ khuếch tán, mỗi khí theo građien riêng của nó.", facts: () => [["Građien O₂", `${M.PP.alv.o2 - M.PP.venous.o2} mm Hg`], ["Građien CO₂", `${M.PP.venous.co2 - M.PP.alv.co2} mm Hg`]] },
  ppBars: { text: "Áp suất riêng phần của O₂ (đỏ) và CO₂ (xanh).", facts: () => [["không khí ở mực nước biển, PO₂", `khoảng ${M.PP.air.o2} mm Hg`]] },
  ohCurve: { text: "Đường cong phân li oxygen–hemoglobin.", facts: () => [[`ở ${M.PP.arterial.o2} mm Hg`, `khoảng ${sat(M.PP.arterial.o2)}%`], [`ở ${M.PP.venous.o2} mm Hg`, `khoảng ${sat(M.PP.venous.o2)}%`]] },
  shifted: { text: "Đường cong dịch sang phải (minh họa): hiệu ứng Bohr.", facts: () => [["do", "nhiều CO₂ hơn, pH thấp hơn, nhiệt độ cao hơn"]] },
  ohPoints: { text: "Độ bão hòa ở phổi và ở các mô đang nghỉ.", facts: () => [["được nhả ra lúc nghỉ", `khoảng ${sat(M.PP.arterial.o2) - sat(M.PP.venous.o2)} điểm phần trăm`]] },
  medullaB: { text: "Các trung tâm hô hấp ở hành não và cầu não.", facts: () => [["nhịp thở lúc nghỉ", `khoảng ${M.RATE[0]}–${M.RATE[1]} nhịp thở/phút`]] },
  chemo: { text: "Thụ thể hóa học: trung ương (hành não) và ngoại biên (tiểu thể động mạch chủ và tiểu thể cảnh).", facts: () => [["tín hiệu chính", "CO₂, được cảm nhận dưới dạng H⁺"]] },
  lungsC: { text: "Hai lá phổi, thở theo nhịp mà hành não đặt ra.", facts: s => { const c = M.ctlAt(M.U(s, 'control')); return [["tỉ giá hiện tại", c.rate ? `${Math.round(c.rate)} breaths/min` : 'holding']]; } },
  co2Meter: { text: "PCO₂ máu (một vòng minh họa).", facts: s => [['now', `${M.ctlAt(M.U(s, 'control')).co2.toFixed(0)} mm Hg`], ['normal', "khoảng 40 mm Hg"]] },
};
