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
    kicker: "第 7 章", title: "呼吸與氣體交換", sub: "呼吸道、呼吸的機制、肺容積、氣體交換與運輸、控制",
    body: `
      <p class="lede">每個細胞都需要穩定的 O₂ 供應,也必須排出 CO₂。呼吸系統把空氣帶到血液附近;心血管系統則把氣體運往細胞,再從細胞運回來。</p>
      <p>空氣只走一條路,圖中從最上方開始依序亮起:</p>
      ${tbl(['part', 'does', 'zone'], M.AIRWAY.map(a => [a.name, a.does, a.zone]))}
      <p><b>傳導區</b>從鼻子到最小的細支氣管,只負責運送、清潔、加溫與濕潤空氣。它的內襯會用黏液黏住灰塵,纖毛再把黏液往上掃到喉嚨,讓人吞下去(稱為<b>黏液纖毛梯</b>),而抽菸會使纖毛麻痺。氣體交換只發生在<b>呼吸區</b>:最小的細支氣管、肺泡管與肺泡。</p>`,
    cam: { target: [ST.airway, 6.4, 0], az: -10, el: 6, dist: 30 }, lit: 'trachea', look: {}, scene: 'airway',
    fig: "從鼻子到肺泡",
  },
  {
    kicker: '7.1', title: "肺泡", sub: "空氣與血液相遇的地方",
    body: `
      <p class="lede">肺裡有數億個肺泡,每一個都被微血管包住。它們合起來,形成一個又大又薄、用於氣體交換的表面。</p>
      ${tbl(['cell', 'where', 'does'], M.ALV_CELLS)}
      <p><b>呼吸膜</b>,也就是肺泡壁加上微血管壁,薄得不得了,所以氣體只要以單純的<b>擴散</b>,不到一秒就能穿過。圖中 O₂ 進入血液,CO₂ 則離開血液。</p>
      <p>肺泡內襯的水有表面張力,會把肺泡往塌陷的方向拉。<b>表面張力素</b>可以降低這個張力。太早出生的嬰兒可能還無法製造足夠的表面張力素,所以肺泡在每次呼吸時都會塌陷(呼吸窘迫症候群)。任何使呼吸膜變厚的情況(肺炎時的積液)或破壞肺泡的情況(肺氣腫),都會減慢氣體交換。</p>`,
    cam: { target: [ST.alveolus, 5.6, 0], az: -8, el: 8, dist: 30 }, lit: 'capA', look: {}, scene: 'alveolus',
    fig: "空氣與血液相遇",
  },
  {
    kicker: '7.2', title: "我們如何呼吸", sub: "波以耳定律、橫膈膜與壓力差",
    body: `
      <p class="lede">空氣從高壓流向低壓。呼吸的原理是改變胸腔的體積,進而改變肺內的壓力。</p>
      <p><b>波以耳定律:</b>在溫度固定時,一定量的氣體,其壓力與體積成反比:</p>
      <p class="eq">P₁V₁ = P₂V₂</p>
      <p>如果 ${ex.v1} L、${ex.p1} mm Hg 的空氣被拉大到 ${ex.v2} L,它的壓力會降到 ${ex.p1} × ${ex.v1}/${ex.v2} ≈ ${Math.round(M.BOYLE(ex.p1, ex.v1, ex.v2))} mm Hg。肺從來不會變到那種程度,因為只要壓力比外界空氣低一點點,空氣就會立刻湧入;圖中顯示空氣流入時,壓力比 ${M.ATM} 低一兩毫米。</p>
      <ul>
        <li><b>吸氣</b>(主動):<b>橫膈膜</b>收縮並變平,外肋間肌把肋骨抬起。胸腔變大;肺藉由胸膜之間的液體貼附在胸壁上,跟著擴張。肺內壓力降到低於大氣壓力,空氣便流入。</li>
        <li><b>呼氣</b>(休息時為被動):肌肉放鬆;有彈性的肺回縮,體積縮小,壓力升到高於大氣壓力,空氣便流出。用力呼氣時,會用到腹肌與內肋間肌。</li>
      </ul>`,
    cam: { target: [ST.boyle, 5.2, 0], az: -10, el: 6, dist: 40 }, lit: 'diaphragm', look: {}, scene: 'boyle',
    fig: "體積增加,壓力下降",
  },
  {
    kicker: '7.3', title: "肺容積", sub: "潮氣容積、儲備容積、肺活量",
    body: `
      <p class="lede"><b>肺量計</b>可以測量進出肺的空氣量。圖中畫出一位典型成年男性的肺量圖:平靜的呼吸、盡可能深的吸氣、盡可能深的呼氣。</p>
      ${tbl(['volume', 'what', 'about'], [["潮氣容積(TV)", "一次平靜的呼吸", `${M.VOL.tv} mL`], ["吸氣儲備容積(IRV)", "還能多吸進的空氣", `${M.VOL.irv} mL`], ["呼氣儲備容積(ERV)", "還能用力多呼出的空氣", `${M.VOL.erv} mL`], ["餘氣容積(RV)", "永遠留在肺內的空氣", `${M.VOL.rv} mL`]])}
      <p>肺容量是幾個容積的總和:</p>
      <p class="eq">肺活量 = TV + IRV + ERV = ${M.VOL.tv} + ${M.VOL.irv} + ${M.VOL.erv} = ${M.VC} mL</p>
      <p class="eq">肺總量 = 肺活量 + RV = ${M.VC} + ${M.VOL.rv} = ${M.TLC} mL</p>
      <p>肺活量通常是 4000–5000 mL;女性的容積較小(肺總量約 4200 mL)。餘氣容積無法呼出,因為胸腔無法把肺擠到完全沒有空氣;它讓肺泡保持張開,使兩次呼吸之間氣體交換仍能持續。</p>`,
    cam: { target: [ST.spiro + 0.6, 4.4, 0], az: -6, el: 4, dist: 52 }, lit: 'spiro', look: {}, scene: 'spiro',
    fig: "肺量圖",
  },
  {
    kicker: '7.4', title: "氣體交換", sub: "分壓與擴散",
    body: `
      <p class="lede">混合氣體中的每一種氣體,各自佔有總壓力的一部分,稱為它的<b>分壓</b>(道耳吞定律)。氣體會從分壓高的地方擴散到分壓低的地方。</p>
      <p>空氣中約有 ${M.O2_FRAC * 100}% 是 O₂,所以在海平面,PO₂ = ${M.O2_FRAC} × ${M.ATM} ≈ ${M.PP.air.o2} mm Hg。在肺泡中它比較低,約 ${M.PP.alv.o2},因為新鮮空氣會與原本就在肺泡裡的空氣混合。</p>
      ${tbl(['', "PO₂(mm Hg)", "PCO₂(mm Hg)"], [["抵達肺的血液", M.PP.venous.o2, M.PP.venous.co2], ["肺泡內的空氣", M.PP.alv.o2, M.PP.alv.co2], ["離開肺的血液", `about ${M.PP.arterial.o2}`, M.PP.arterial.co2]])}
      <p>在肺中(<b>外呼吸</b>),O₂ 順著 ${M.PP.alv.o2} − ${M.PP.venous.o2} = ${M.PP.alv.o2 - M.PP.venous.o2} mm Hg 的梯度進入血液;CO₂ 順著只有 ${M.PP.venous.co2 - M.PP.alv.co2} mm Hg 的梯度離開,不過 CO₂ 溶解和擴散都容易得多,所以交換仍然跟得上。在組織中(<b>內呼吸</b>),梯度反過來:O₂ 離開血液,CO₂ 進入血液。</p>`,
    cam: { target: [ST.gas, 2.8, 0], az: -6, el: 6, dist: 40 }, lit: 'ppBars', look: {}, scene: 'gas',
    fig: "順著梯度往下",
  },
  {
    kicker: '7.5', title: "運送 O₂ 與 CO₂", sub: "血紅素飽和度;碳酸氫根",
    body: `
      <p class="lede">只有極少量的 O₂ 溶解在血漿中。幾乎所有 O₂ 都搭載在血紅素上,而血紅素能攜帶多少,取決於它周圍的 PO₂。</p>
      <p>圖中畫出<b>氧-血紅素解離曲線</b>。它的 S 形很重要:</p>
      <ul>
        <li>在肺的 PO₂ 約 ${M.PP.arterial.o2} mm Hg 時,血紅素約有 ${sat(M.PP.arterial.o2)}% 飽和,曲線很平緩,所以即使肺泡 PO₂ 明顯下降,攜帶的氧量也幾乎不會減少。</li>
        <li>在休息中組織的 ${M.PP.venous.o2} mm Hg 時,血紅素仍約有 ${sat(M.PP.venous.o2)}% 飽和:血液帶著儲備回來。在曲線陡峭的地方,PO₂ 再稍微下降一點,例如在運動中的肌肉,就會釋出大量 O₂。</li>
      </ul>
      <p>更多 CO₂、更多酸(pH 較低)以及較高的溫度,都是組織努力工作的跡象,會使曲線向右移動(<b>波耳效應</b>):血紅素恰好在需要的地方釋出更多 O₂。藍色曲線是示意的右移。</p>
      ${tbl(["CO₂ 的運送形式", 'share'], M.CO2T)}
      <p>大部分的 CO₂ 在紅血球內變成碳酸氫根,由<b>碳酸酐酶</b>加速:CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻。在肺中,這個反應倒過來進行,CO₂ 被呼出。</p>`,
    cam: { target: [ST.curve, 4.6, 0], az: -6, el: 4, dist: 34 }, lit: 'ohCurve', look: {}, scene: 'curve',
    fig: "S 形曲線",
  },
  {
    kicker: '7.6', title: "呼吸的控制", sub: "腦幹與化學受器",
    body: `
      <p class="lede">呼吸不用刻意去想就會持續進行,由延腦與橋腦的<b>呼吸中樞</b>決定,它們把有節律的訊號送給橫膈膜(經由膈神經)與肋間肌。休息時,成年人每分鐘大約呼吸 ${M.RATE[0]} 到 ${M.RATE[1]} 次。</p>
      <p>調節呼吸最強的訊號是 <b>CO₂</b>,不是 O₂。CO₂ 會在血液與腦脊髓液中產生酸(H⁺);延腦的<b>中樞化學受器</b>,以及主動脈與頸動脈的<b>周邊化學受器</b>會感測到它,延腦便使呼吸加快、加深,直到多餘的 CO₂ 被排出。周邊化學受器也會對 O₂ 的大幅下降產生反應。</p>
      <p>圖中演示了一次閉氣:CO₂ 上升,想呼吸的衝動愈來愈強,恢復呼吸後會又快又深,直到 CO₂ 回到約 40 mm Hg。這是負回饋,也是你不可能故意憋氣到昏過去的原因;呼吸的驅動力會先贏。</p>
      <p><b>過度換氣</b>(呼吸得比需要的更快)會排出太多 CO₂,使血液 pH 上升,可能造成頭暈與刺麻感。</p>`,
    cam: { target: [ST.control + 0.4, 5.4, 0], az: -6, el: 6, dist: 46 }, lit: 'chemo', look: {}, scene: 'control',
    fig: "由 CO₂ 驅動",
  },
];

const way = k => ({ text: `${aw(k).name}: ${aw(k).does}.`, facts: s => [['zone', aw(k).zone], ["目前亮起", awNow(s).name]] });
export const PLATES = {
  headB: { text: "頭部與胸部,透視圖。", facts: () => [['lungs', "右肺(3 葉)與左肺(2 葉)"]] },
  nose: way('nose'), pharynx: way('pharynx'), larynx: way('larynx'), trachea: way('trachea'), bronchi: way('bronchi'), bronchioles: way('bronchioles'), alveoli: way('alveoli'),
  alveolusA: { text: "一個肺泡。", facts: () => [["交換方式:", 'diffusion']] },
  alvCells: { text: "肺泡壁的細胞。", facts: () => M.ALV_CELLS.map(c => [c[0], c[2]]) },
  capA: { text: "包在肺泡外的肺微血管。", facts: () => [["抵達時的 PO₂", `${M.PP.venous.o2} mm Hg`], ["離開時的 PO₂", `約 ${M.PP.arterial.o2} mm Hg`]] },
  gasesA: { text: "O₂ 擴散進入血液,CO₂ 擴散出去。", facts: () => [['membrane', "肺泡壁 + 微血管壁"]] },
  chest: { text: "胸腔。", facts: () => [['law', "P₁V₁ = P₂V₂"]] },
  lungsB: { text: "肺隨著胸廓擴張與回縮。", facts: s => [["目前體積", `${(M.BOY.v0 + M.BOY.dv * M.breathAt(M.U(s, 'boyle'))).toFixed(2)} L(示意)`]] },
  diaphragm: { text: "橫膈膜:主要的呼吸肌。", facts: s => [['now', Math.sin(2 * Math.PI * M.U(s, 'boyle')) > 0 ? "收縮:吸氣" : "放鬆:呼氣"]] },
  airB: { text: "空氣順著壓力梯度流動。", facts: s => [["目前內部壓力", `${M.pressNow(M.U(s, 'boyle')).toFixed(1)} mm Hg`], ['outside', `${M.ATM} mm Hg`]] },
  spiro: { text: "肺量圖(示意的時間)。", facts: s => { const t = M.U(s, 'spiro') * M.SP.span; return [["目前肺內的體積", `${Math.round(M.spAt(t))} mL`]]; } },
  volBars: { text: "四種肺容積,堆疊起來。", facts: () => [["肺活量", `${M.VC} mL`], ["肺總量", `${M.TLC} mL`]] },
  alvAir: { text: "肺泡內的空氣。", facts: () => [['PO₂', `${M.PP.alv.o2} mm Hg`], ['PCO₂', `${M.PP.alv.co2} mm Hg`]] },
  capG: { text: "肺微血管中的血液,從身體的靜脈流向心臟左側。", facts: () => [['arriving', `PO₂ ${M.PP.venous.o2},PCO₂ ${M.PP.venous.co2}`], ['leaving', `PO₂ 約 ${M.PP.arterial.o2},PCO₂ ${M.PP.arterial.co2}`]] },
  gasesG: { text: "O₂ 與 CO₂ 擴散,各自順著自己的梯度。", facts: () => [["O₂ 梯度", `${M.PP.alv.o2 - M.PP.venous.o2} mm Hg`], ["CO₂ 梯度", `${M.PP.venous.co2 - M.PP.alv.co2} mm Hg`]] },
  ppBars: { text: "O₂(紅色)與 CO₂(藍色)的分壓。", facts: () => [["海平面的空氣,PO₂", `約 ${M.PP.air.o2} mm Hg`]] },
  ohCurve: { text: "氧-血紅素解離曲線。", facts: () => [[`在 ${M.PP.arterial.o2} mm Hg 時`, `約 ${sat(M.PP.arterial.o2)}%`], [`在 ${M.PP.venous.o2} mm Hg 時`, `約 ${sat(M.PP.venous.o2)}%`]] },
  shifted: { text: "曲線向右移(示意):波耳效應。", facts: () => [["原因:", "更多 CO₂、較低 pH、較高溫度"]] },
  ohPoints: { text: "肺中與休息中組織的飽和度。", facts: () => [["休息時釋出", `約 ${sat(M.PP.arterial.o2) - sat(M.PP.venous.o2)} 個百分點`]] },
  medullaB: { text: "延腦與橋腦的呼吸中樞。", facts: () => [["休息時的呼吸速率", `約 ${M.RATE[0]}–${M.RATE[1]} 次/分鐘`]] },
  chemo: { text: "化學受器:中樞(延腦)與周邊(主動脈體與頸動脈體)。", facts: () => [["主要訊號", "CO₂,以 H⁺ 的形式被感測"]] },
  lungsC: { text: "肺依延腦設定的速率呼吸。", facts: s => { const c = M.ctlAt(M.U(s, 'control')); return [["目前匯率", c.rate ? `${Math.round(c.rate)} breaths/min` : 'holding']]; } },
  co2Meter: { text: "血液 PCO₂(示意的循環)。", facts: s => [['now', `${M.ctlAt(M.U(s, 'control')).co2.toFixed(0)} mm Hg`], ['normal', "約 40 mm Hg"]] },
};
