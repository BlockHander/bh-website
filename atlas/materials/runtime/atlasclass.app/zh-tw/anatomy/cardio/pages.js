// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const pathNow = s => M.PATH[M.cycle(s, 'flow', M.PATH.length).k];
const aboNow = s => M.ABO[M.cycle(s, 'abo', M.ABO.length).k];
const condNow = s => { const k = M.condAt(M.clk(s, 'ecg') % (2 * M.BEAT)); return k < 0 ? "無:兩次心跳之間" : M.COND[k].name; };
const receives = r => M.ABO.filter(d => M.canGive(d, r)).map(d => d.type).join(', ');

export const PAGES = [
  {
    kicker: "第 6 章", title: "血液、心臟與血管", sub: "血液、作為幫浦的心臟、血管與血壓、淋巴與免疫",
    body: `
      <p class="lede">血液是一種結締組織,基質是液體。它運送氧氣、養分、激素、廢物與熱量,保衛身體,還能靠凝固來封住自己的漏洞。</p>
      <p>把一管血液離心,它就會分層。圖中顯示了結果:</p>
      <ul>
        <li><b>血漿</b>在最上層,約佔體積的 ${M.SPUN.plasma}%。</li>
        <li>一薄層<b>白血球與血小板層</b>(血沉棕黃層),不到 ${M.SPUN.buffy}%。</li>
        <li><b>紅血球</b>在最下層,約 ${M.SPUN.rbc}%。這個比例就是<b>血容比</b>。</li>
      </ul>
      ${tbl(["血漿部分", 'what', 'role'], M.PLASMA)}
      ${tbl(["血球成分", "人數", 'role'], M.CELLS)}
      <p>所有的血球成分,都來自紅骨髓中的幹細胞(<b>造血作用</b>)。這一章跟著血液走:它的細胞、它的血型、推動它的心臟、運送它的血管,以及把滲漏出去的液體送回來的淋巴系統。</p>`,
    cam: { target: [ST.blood, 4.6, 0], az: -10, el: 6, dist: 34 }, lit: 'rbcLayer', look: {}, scene: 'blood',
    fig: "離心後的血液",
  },
  {
    kicker: '6.1', title: "紅血球與血紅素", sub: "血液如何運送氧氣",
    body: `
      <p class="lede">紅血球(erythrocyte)是一個裝滿血紅素的袋子。成熟的紅血球沒有細胞核,也沒有粒線體,因此能容納更多血紅素,也不會消耗它所攜帶的任何 O₂。</p>
      <p>每個<b>血紅素</b>分子有 ${M.RBC.hemes} 條蛋白質鏈,每條都有一個<b>血基質</b>,中心的鐵原子可以結合一個 O₂,所以一個血紅素最多能攜帶 ${M.RBC.hemes} 個 O₂。在 O₂ 多的肺中,血紅素會結合 O₂;在 O₂ 少的組織中,它會釋出 O₂。圖中讓一個細胞來回穿梭。</p>
      <p>紅血球的<b>雙凹圓盤</b>形狀,提供很大的氣體交換表面,也讓它能折起來,通過比它自己還窄的微血管。紅血球最長可活 ${M.RBC.life} 天;之後脾臟與肝臟中的巨噬細胞會把它分解,回收鐵,並把血基質轉變成<b>膽紅素</b>,由肝臟隨膽汁排出。</p>
      <p>紅血球的生成受<b>紅血球生成素(EPO)</b>控制。這是腎臟分泌的激素,當血液中的 O₂ 偏低時就會釋放,例如在高海拔地區。紅血球太少或血紅素太少,稱為<b>貧血</b>。</p>`,
    cam: { target: [ST.rbc, 4.8, 0], az: -6, el: 8, dist: 36 }, lit: 'rbcCell', look: {}, scene: 'rbc',
    fig: "結合與釋出",
  },
  {
    kicker: '6.2', title: "血型", sub: "ABO 血型與 Rh 血型",
    body: `
      <p class="lede">紅血球表面帶有分子,稱為<b>抗原</b>,每個人都不一樣。如果輸血送進了受血者所沒有的抗原,受血者的抗體就會與它結合,使紅血球凝集(clump)並破裂。</p>
      ${tbl(['type', "紅血球上的抗原", "血漿中的抗體", "可以接受紅血球的來源"], M.ABO.map(t => [t.type, t.antigens.join(' and ') || 'none', t.antibodies, receives(t)]))}
      <p>規則是:供血者的紅血球,不能帶有受血者所沒有的抗原。所以 O 型(沒有 A 或 B 抗原)可以把紅血球給任何人,稱為<b>萬能供血者</b>;AB 型(沒有抗 A 或抗 B)可以接受任何人的血,稱為<b>萬能受血者</b>。圖中依序點亮每一種血型。</p>
      <p><b>Rh</b> 血型多了一種抗原(D):Rh 陽性的人有它,Rh 陰性的人沒有。與抗 A、抗 B 不同,抗 Rh 抗體只有在接觸過之後才會產生,例如 Rh 陰性的母親懷了 Rh 陽性的胎兒;之後再懷 Rh 陽性的胎兒時,可能會受到攻擊(新生兒溶血症),而替母親注射一針就能預防。</p>`,
    cam: { target: [ST.abo, 4.6, 0], az: -6, el: 6, dist: 40 }, lit: 'typeA', look: {}, scene: 'abo',
    fig: "A、B、AB 與 O",
  },
  {
    kicker: '6.3', title: "心臟與血液的路徑", sub: "四個腔室、四個瓣膜、兩個循環",
    body: `
      <p class="lede">心臟是並排的兩個幫浦。右側把血液打到肺;左側把血液打到全身其他部位。</p>
      <ol>${M.PATH.map(p => `<li><b>${p.name}:</b> ${p.say}.</li>`).join('')}</ol>
      <p>瓣膜讓血液只朝一個方向流動:心房與心室之間有<b>三尖瓣</b>與<b>二尖瓣</b>(僧帽瓣),血液離開心室處有<b>肺動脈瓣</b>與<b>主動脈瓣</b>這兩個半月瓣。瓣膜關閉時會發出心音:「碰」(房室瓣)和「噠」(半月瓣)。</p>
      <p><b>肺循環</b>較短、壓力較低;<b>體循環</b>要到達每一個器官,所以左心室的壁厚得多。兩側每次心跳打出的血量相同。心肌本身由<b>冠狀動脈</b>供應養分;冠狀動脈阻塞,就會使一部分心壁缺血:這就是心臟病發作(心肌梗塞)。</p>
      <p>圖中追蹤血液繞行兩個循環,O₂ 少的地方是藍色,O₂ 多的地方是紅色,並依序點亮每一站。圖是從正面畫的,所以心臟的右側在你的左邊。</p>`,
    cam: { target: [ST.flow, 4.6, 0], az: -8, el: 6, dist: 46 }, lit: 'lv', look: {}, scene: 'flow',
    fig: "兩個循環",
  },
  {
    kicker: '6.4', title: "心跳與心電圖", sub: "傳導系統",
    body: `
      <p class="lede">心肌會自己跳動。特殊的細胞決定節律,並依序傳遞每個訊號,所以心房會比心室先收縮。</p>
      ${tbl(['part', 'does'], M.COND.map(c => [c.name, c.say]))}
      <p>竇房結單獨運作時,每分鐘會放電 ${M.SA[0]}–${M.SA[1]} 次;休息時,副交感的迷走神經會把它減慢到約 ${M.HR} 次。房室結約 ${M.AV_MS} ms 的延遲,讓心房有時間把血送完。</p>
      <p><b>心電圖(ECG)</b>從皮膚記錄這些訊號:</p>
      <ul>
        <li><b>P 波:</b>心房去極化(接著收縮)。</li>
        <li><b>QRS 複合波:</b>心室去極化(接著收縮)。心房同時在再極化,被它掩蓋住了。</li>
        <li><b>T 波:</b>心室再極化。</li>
      </ul>
      <p>當曲線(示意的形狀,每分鐘 ${M.HR} 次心跳)畫出對應的波時,圖中就會點亮傳導系統的相應部分。</p>`,
    cam: { target: [ST.ecg, 6.2, 0], az: -6, el: 4, dist: 38 }, lit: 'sa', look: {}, scene: 'ecg',
    fig: "訊號與曲線",
  },
  {
    kicker: '6.5', title: "心動週期與心輸出量", sub: "收縮期、舒張期,以及心臟打出多少血",
    body: `
      <p class="lede">一次心跳,包含收縮(<b>收縮期</b>)與放鬆(<b>舒張期</b>),就是一個心動週期。每分鐘 ${M.HR} 次心跳時,一個週期持續 60/${M.HR} s = ${M.CC_MS} ms。</p>
      <ul>
        <li><b>心房收縮期</b>約 ${M.CC.atrial} ms:心房把心室補滿。</li>
        <li><b>心室收縮期</b>約 ${M.CC.vsys} ms:心室收縮,房室瓣關閉,半月瓣打開,血液被射出。</li>
        <li><b>舒張期</b>約 ${M.CC.diast} ms:各腔室放鬆並充血。大部分的充血在這時被動發生。</li>
      </ul>
      <p>左心室充血到約 ${M.EDV} mL(<b>舒張末期容積</b>),打出約 ${M.SV} mL,也就是<b>每搏輸出量</b>,剩下約 ${M.ESV} mL。圖中畫出一個週期內的容積(示意的時間)。</p>
      <p><b>心輸出量</b>是每分鐘打出的血量:</p>
      <p class="eq">CO = HR × SV = ${M.HR} 次/分鐘 × ${M.SV} mL = ${M.HR * M.SV} mL/min ≈ ${M.CO} L/min</p>
      <p>大約等於每分鐘打出全身的血量。運動時,心輸出量可以增加好幾倍,方法是同時提高心跳速率(交感神經、腎上腺素)與每搏輸出量(更強的收縮;更多的充血,即<b>法蘭克–史達林</b>機制)。</p>`,
    cam: { target: [ST.cycle, 5.8, 0], az: -6, el: 4, dist: 38 }, lit: 'lvVol', look: {}, scene: 'cycle',
    fig: "充血與排空",
  },
  {
    kicker: '6.6', title: "血管與血壓", sub: "動脈、微血管、靜脈;收縮壓、舒張壓與平均壓",
    body: `
      <p class="lede">動脈把血液帶離心臟,靜脈把血液帶回心臟,兩者之間的微血管,則是與組織進行物質交換的地方。</p>
      ${tbl(['vessel', 'wall', 'job'], M.VESSELS)}
      <p><b>血壓</b>是血液對血管壁的力。在大動脈中,血壓隨每次心跳起伏:成年人的正常值是 <b>${M.BP.sys}/${M.BP.dia} mm Hg</b>,也就是收縮壓比舒張壓。推動血流的平均值,稱為<b>平均動脈壓</b>:</p>
      <p class="eq">MAP = 舒張壓 + (收縮壓 − 舒張壓)/3 = ${M.BP.dia} + (${M.BP.sys} − ${M.BP.dia})/3 ≈ ${Math.round(M.MAP)} mm Hg</p>
      <p>(舒張壓的權重較大,因為心臟處於舒張期的時間較長。)壓力沿著循環路徑穩定下降,在<b>小動脈</b>處下降得最陡,小動脈有肌肉的管壁決定每個器官得到多少血液。到了靜脈,壓力已經很低,所以靜脈靠瓣膜,以及周圍骨骼肌的擠壓,把血液送回去。圖中畫出沿體循環的壓力(示意的形狀),隨每次心跳而搏動。</p>
      <p>長期的高血壓(<b>高血壓症</b>)會使心臟吃力,也會損傷血管;它常常沒有症狀。</p>`,
    cam: { target: [ST.bp, 5.6, 0], az: -6, el: 4, dist: 40 }, lit: 'pressure', look: {}, scene: 'bp',
    fig: "沿途的壓力",
  },
  {
    kicker: '6.7', title: "淋巴與免疫", sub: "淋巴系統;先天性與適應性防禦",
    body: `
      <p class="lede">在微血管處,滲漏出去的液體比回收的液體多一點。<b>淋巴系統</b>收集這些液體(此時稱為<b>淋巴液</b>),再經由心臟附近的靜脈送回血液。</p>
      <p>一路上,淋巴液會經過<b>淋巴結</b>,由淋巴結過濾。淋巴結中的淋巴球會遇到淋巴液帶來的任何病原體,這就是為什麼感染時淋巴結會腫大。其他的淋巴器官有<b>脾臟</b>(過濾血液、清除老舊的紅血球)、<b>胸腺</b>(T 細胞在此成熟)與紅骨髓(製造所有血球)。</p>
      ${tbl(['defense', 'what', 'how'], M.DEFENSE)}
      <p>先天性防禦在幾分鐘到幾小時內反應,而且每次都一樣。適應性反應第一次需要好幾天,但它具有專一性,並且留下<b>記憶細胞</b>,所以第二次接觸時,反應又快又強。<b>疫苗</b>就利用了這一點:無害形式的抗原事先訓練適應性免疫系統。</p>`,
    cam: { target: [ST.lymph - 0.6, 4.6, 0], az: -6, el: 8, dist: 46 }, lit: 'node', look: {}, scene: 'lymph',
    fig: "液體回到血液",
  },
];

const step = k => ({ text: `${M.PATH.find(p => p.key === k).name}: ${M.PATH.find(p => p.key === k).say}.`, facts: s => [["目前亮起", pathNow(s).name]] });
const cond = k => ({ text: `${M.COND.find(c => c.key === k).name}: ${M.COND.find(c => c.key === k).say}.`, facts: s => [["目前發出訊號", condNow(s)]] });
const typ = t => ({ text: `${t.type} 型:抗原 ${t.antigens.join(' and ') || 'none'};血漿抗體 ${t.antibodies}。`, facts: () => [["可以接受來自", receives(t)]] });
export const PLATES = {
  tube: { text: "離心後的一管血液。", facts: () => [['plasma', `${M.SPUN.plasma}%`], ["白血球與血小板層", `低於 ${M.SPUN.buffy}%`], ["紅血球", `${M.SPUN.rbc}%`]] },
  rbcLayer: { text: "壓積的紅血球:血容比。", facts: () => [['hematocrit', `約 ${M.SPUN.rbc}%`]] },
  buffy: { text: "白血球與血小板層:白血球與血小板。", facts: () => [["白血球", "每 µL 5000–10,000"]] },
  plasma: { text: "血漿:大部分是水,含有蛋白質與溶解的溶質。", facts: () => M.PLASMA.map(p => [p[0], p[1]]) },
  lungSide: { text: "肺中的一個肺泡,O₂ 很多。", facts: () => [['hemoglobin', "結合 O₂"]] },
  tissueSide: { text: "身體組織,O₂ 很少。", facts: () => [['hemoglobin', "釋出 O₂"]] },
  rbcCell: { text: "紅血球:沒有細胞核的雙凹圓盤。", facts: () => [['lives', `最長 ${M.RBC.life} 天`], ["製造受到調控,由", "紅血球生成素(EPO)"]] },
  hb: { text: "血紅素的血基質,每個都有一個鐵原子。", facts: () => [["每個血紅素攜帶的 O₂", `往上到 ${M.RBC.hemes}`]] },
  o2: { text: "與血紅素結合的氧。", facts: s => [["目前已結合的位置", `${Math.round(M.loadAt(M.U(s, 'rbc')) * M.RBC.hemes)} of ${M.RBC.hemes}`]] },
  typeA: typ(M.ABO[0]), typeB: typ(M.ABO[1]), typeAB: typ(M.ABO[2]), typeO: typ(M.ABO[3]),
  antibodies: { text: "每種血型在血漿中所帶的抗體:針對它所沒有的抗原。", facts: s => [["亮起的血型", aboNow(s).type]] },
  ra: step('ra'), rv: step('rv'), lungs: step('lungs'), la: step('la'), lv: step('lv'), bodyH: step('bodyH'),
  bloodFlow: { text: "繞行兩個循環的血液:O₂ 少的地方是藍色,O₂ 多的地方是紅色。", facts: s => [["目前亮起", pathNow(s).name]] },
  heartC: { text: "心臟,透視圖。", facts: () => [["休息時的呼吸速率", `約每分鐘 ${M.HR} 次心跳`]] },
  sa: cond('sa'), av: cond('av'), his: cond('his'), purk: cond('purk'),
  ecgTrace: { text: "心電圖:P 波、QRS 複合波、T 波(示意的形狀)。", facts: s => [['now', M.ecgSay(M.clk(s, 'ecg') % (2 * M.BEAT))]] },
  lvVol: { text: "左心室在一個週期內的容積(示意的時間)。", facts: () => [['end-diastolic', `約 ${M.EDV} mL`], ["每搏輸出量", `約 ${M.SV} mL`], ['end-systolic', `約 ${M.ESV} mL`]] },
  phases: { text: "一個 800 ms 週期的三個階段。", facts: () => [["心房收縮期", `${M.CC.atrial} ms`], ["心室收縮期", `${M.CC.vsys} ms`], ['diastole', `${M.CC.diast} ms`]] },
  heartV: { text: "心室隨容積而膨脹與縮小。", facts: () => [["心輸出量", `${M.HR} × ${M.SV} mL ≈ ${M.CO} L/min`]] },
  artery: { text: `動脈:${M.VESSELS[0][1]}。`, facts: () => [['job', M.VESSELS[0][2]]] },
  capillary: { text: `微血管:${M.VESSELS[1][1]}。`, facts: () => [['job', M.VESSELS[1][2]]] },
  vein: { text: `靜脈:${M.VESSELS[2][1]}。`, facts: () => [['job', M.VESSELS[2][2]]] },
  pressure: { text: "沿體循環的壓力(示意的形狀):在動脈中搏動,在小動脈處下降得最多。", facts: () => [['normal', `${M.BP.sys}/${M.BP.dia} mm Hg`]] },
  mapLine: { text: "平均動脈壓。", facts: () => [['MAP', `${Math.round(M.MAP)} mm Hg`]] },
  capBed: { text: "一條微血管:滲漏出去的液體比回收的多。", facts: () => [["滲漏出去的液體", "被收集成為淋巴液"]] },
  lymphVessel: { text: "有瓣膜的淋巴管,把淋巴液送往心臟。", facts: () => [["匯入", "心臟附近的靜脈"]] },
  node: { text: "一個淋巴結,正在過濾淋巴液。", facts: () => [['swells', "感染期間"]] },
  lymphocytes: { text: "淋巴結中的淋巴球:B 細胞與 T 細胞。", facts: () => [["B 細胞", 'antibodies'], ["T 細胞", "協調;殺死受感染的細胞"]] },
  veinL: { text: "心臟附近的一條靜脈,淋巴液在此回到血液。", facts: () => [['vein', 'subclavian']] },
};
