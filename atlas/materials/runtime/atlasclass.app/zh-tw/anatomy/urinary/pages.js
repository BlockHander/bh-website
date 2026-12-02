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
    kicker: "第 9 章", title: "腎臟與體液平衡", sub: "過濾、再吸收、尿液,以及維持血量與 pH 穩定的激素",
    body: `
      <p class="lede">腎臟清理血液。它們每天從血液中過濾出約 ${M.FILT_L} 公升的液體,把幾乎全部收回,只放走 1 到 2 公升的尿液,帶走身體不要的東西。</p>
${tbl(['organ', 'does'], M.ORGANS.map(o => [o.name, o.does]))}
<p>製造尿液只是腎臟的功用之一,它們做的遠不止排除廢物。它們還:</p>
<ul>${M.JOBS.map(j => `<li>${j};</li>`).join('')}</ul>
<p>圖中依序點亮泌尿系統的每個器官。腎臟位在腹部後方高處,在腹膜後面,部分受到下位肋骨的保護。</p>`,
    cam: { target: [ST.organs, 5.6, 0], az: -10, el: 6, dist: 20 }, lit: 'kidneys', look: {}, scene: 'organs',
    fig: "泌尿系統",
  },
  {
    kicker: '9.1', title: "腎元", sub: "腎臟的工作單位",
    body: `
      <p class="lede">每個腎臟約有上百萬個<b>腎元</b>。每個腎元過濾一點血液,再把濾液變成尿液。</p>
${tbl(['part', 'does'], M.PARTS.map(p => [p.name, p.does]))}
<p>腎臟的外層是<b>皮質</b>,腎絲球和曲小管位在這裡;內層是<b>髓質</b>,亨利氏環和集尿管伸入其中。許多腎元匯入同一條集尿管;集尿管再通到腎盂,然後是輸尿管。</p>
<p>小管的每個部分都被自己的微血管包住,這些是<b>腎小管周圍微血管</b>,所以小管收回的東西會直接進入血液。濾液流過時,圖中依序點亮每個部分。</p>`,
    cam: { target: [ST.nephron - 1, 4.6, 0], az: -6, el: 6, dist: 34 }, lit: 'glom', look: {}, scene: 'nephron',
    fig: "一個腎元",
  },
  {
    kicker: '9.2', title: "過濾", sub: "腎絲球與腎絲球過濾率",
    body: `
      <p class="lede">製造尿液從一個粗略的過濾器開始。腎絲球中的血壓把水和小分子溶質從微血管擠進腎小囊。</p>
${tbl(["在血液中", "進入濾液?"], M.FILTERED)}
<p>腎絲球的壓力很高,因為帶血進來的小動脈(<b>入球</b>)比帶血出去的(<b>出球</b>)更寬。圖中顯示小分子進入腎小囊,而細胞和蛋白質留在微血管內;尿中出現蛋白質,是腎絲球受損的徵象。</p>
<p><b>腎絲球過濾率</b>(GFR)是兩個腎臟每分鐘產生的濾液體積:男性約 ${M.GFR.men} mL/min,女性約 ${M.GFR.women}。換算成一天:</p>
<p class="eq">${M.GFR.men} mL/min × ${M.MIN_DAY} min/day = ${M.GFR.men * M.MIN_DAY} mL ≈ ${M.FILT_L} L/day</p>
<p>這是全身血漿體積的好幾倍,每天被反覆過濾。GFR 下降是腎衰竭的主要指標。</p>`,
    cam: { target: [ST.filter - 0.6, 5.4, 0], az: -8, el: 8, dist: 34 }, lit: 'glomF', look: {}, scene: 'filter',
    fig: "過濾器",
  },
  {
    kicker: '9.3', title: "再吸收與分泌", sub: "收回身體需要的東西",
    body: `
      <p class="lede">過濾把有用的和沒用的一起取出。接著小管把身體需要的收回(<b>再吸收</b>),並加入一些身體想排除的東西(<b>分泌</b>)。</p>
<ul>
<li>濾液約有 ${M.REABS}% 被再吸收,所以 ${M.FILT_L} L 的濾液一天變成約 ${M.URINE[0]}–${M.URINE[1]} L 的尿液。</li>
<li><b>近曲小管</b>做了大部分的工作:大部分的水和 Na⁺,以及幾乎所有的葡萄糖和胺基酸,常常是靠著與 Na⁺ 一起搬運的轉運蛋白。</li>
<li>轉運蛋白有最大速率。血糖非常高時(如未治療的糖尿病),被過濾的量超過能收回的量,葡萄糖就會漏到尿中。</li>
<li><b>分泌</b>把 H⁺、K⁺,以及一些藥物和毒素從血液移到小管中。</li>
</ul>
<p>圖中追蹤每一個階段仍留在小管中的濾液比例(示意的分數),水和溶質則回到腎小管周圍微血管。</p>`,
    cam: { target: [ST.reabs + 1.4, 4.4, 0], az: -6, el: 6, dist: 40 }, lit: 'reabsorbed', look: {}, scene: 'reabs',
    fig: "把它收回來",
  },
  {
    kicker: '9.4', title: "ADH 與濃縮的尿液", sub: "腎臟如何節省水分",
    body: `
      <p class="lede">缺水時,腎臟能製造比血液濃得多的尿液;水多時,則製造非常稀的尿液。最後的決定在集尿管。</p>
<p>亨利氏環使集尿管周圍的髓質變得很鹹,愈深愈鹹。水會不會離開集尿管、進入那片鹹的組織,取決於<b>抗利尿激素(ADH)</b>,它在下視丘製造,從腦下垂體後葉釋放:</p>
<ul>
<li><b>脫水時:</b>血液變得更濃;下視丘感測到,就釋放 ADH。ADH 使集尿管的細胞插入<b>水通道蛋白</b>,也就是水的通道;水經由滲透流出到髓質,再回到血液。尿量少而濃縮。</li>
<li><b>水分充足時:</b>ADH 少,水通道蛋白少;水留在管中。尿量多而稀釋。</li>
</ul>
<p>圖中讓兩種情況輪流出現。酒精會阻止 ADH 的釋放,這就是為什麼喝酒會使你更常排尿,並可能導致脫水。身體每天至少要製造約 500 mL 的尿液,才能清除廢物。</p>`,
    cam: { target: [ST.adh, 5.0, 0], az: -6, el: 6, dist: 32 }, lit: 'aquaporins', look: {}, scene: 'adh',
    fig: "水通道",
  },
  {
    kicker: '9.5', title: "血壓激素", sub: "腎素、血管收縮素、醛固酮,以及 ANP",
    body: `
      <p class="lede">腎臟藉由控制身體留住多少鹽和水,在數小時到數天內維持血壓穩定。主要的工具是一連串的激素,稱為<b>腎素–血管收縮素–醛固酮系統</b>。</p>
<ol>${M.RAAS.map(r => `<li><b>${r.name}:</b> ${r.say}.</li>`).join('')}</ol>
<p>圖中走過這個迴路。與它作用相反的是<b>心房利鈉尿胜肽(ANP)</b>,當心房被過多的血量過度拉長時,由心房釋放:它提高 GFR,並阻斷醛固酮和 ADH,使更多的 Na⁺ 和水隨尿液排出,血壓因而下降。</p>
<p>許多降血壓藥作用在這條鏈上:<b>ACE 抑制劑</b>阻止血管收縮素 II 的生成,<b>利尿劑</b>則使腎臟排出更多的鹽和水。</p>`,
    cam: { target: [ST.raas, 5.6, 0], az: -6, el: 6, dist: 44 }, lit: 'ang2', look: {}, scene: 'raas',
    fig: "RAAS 迴路",
  },
  {
    kicker: '9.6', title: "酸鹼平衡", sub: "緩衝系統、肺與腎臟",
    body: `
      <p class="lede">新陳代謝時時刻刻都在製造酸,但血液的 pH 仍維持在 ${M.PH_RANGE[0]} 到 ${M.PH_RANGE[1]} 之間。3 道防線,以 3 種不同的速度,把它維持在那裡。</p>
<ol>
<li><b>緩衝系統</b>(數秒)。血液中主要的是<b>碳酸氫鹽緩衝系統</b>:CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻。碳酸氫鹽吸收多加進來的 H⁺;血液變鹼時,碳酸再把 H⁺ 還回去。</li>
<li><b>肺</b>(數分鐘):呼吸加快會吹出 CO₂,排除酸;呼吸變慢則留住它。</li>
<li><b>腎臟</b>(數小時到數天):它們把 H⁺ 分泌到尿中,並再吸收與製造碳酸氫鹽。只有腎臟能真正把非揮發性的酸排出體外。</li>
</ol>
<p>在正常的 pH 下,每 1 個碳酸,血液約含有 ${M.RATIO} 個碳酸氫鹽。pH 取決於這個比值(碳酸的 pKa 為 ${M.PKA}):</p>
<p class="eq">pH = ${M.PKA} + log(HCO₃⁻ / H₂CO₃) = ${M.PKA} + log ${M.RATIO} ≈ ${M.phOf(M.RATIO).toFixed(2)}</p>
<p>圖中加入酸,耗掉碳酸氫鹽,使比值和 pH 下降,然後讓肺和腎臟把它恢復。低於 ${M.PH_RANGE[0]} 是<b>酸中毒</b>;高於 ${M.PH_RANGE[1]} 是<b>鹼中毒</b>。相對地,尿液的 pH 可以在 4.5 到 8.0 之間變動,視腎臟排出的是酸還是鹼而定。</p>`,
    cam: { target: [ST.ph, 4.4, 0], az: -6, el: 6, dist: 34 }, lit: 'bicarb', look: {}, scene: 'ph',
    fig: "20 : 1 的緩衝",
  },
];

const organ = k => ({ text: `${og(k).name}: ${og(k).does}.`, facts: s => [["目前亮起", ogNow(s).name]] });
const part = k => ({ text: `${pt(k).name}: ${pt(k).does}.`, facts: s => [["目前亮起", ptNow(s).name]] });
const step = k => ({ text: `${rs(k).name}: ${rs(k).say}.`, facts: s => [["目前亮起", rsNow(s).name]] });
export const PLATES = {
  bodyU: { text: "身體,透視圖。", facts: () => [["每日尿量", `約 ${M.URINE[0]}–${M.URINE[1]} L`]] },
  kidneys: organ('kidneys'), ureters: organ('ureters'), bladder: organ('bladder'), urethra: organ('urethra'),
  regions: { text: "腎臟的皮質與髓質。", facts: () => [["每個腎臟的腎元數", "約一百萬"]] },
  glom: part('glom'), capsule: part('capsule'), pct: part('pct'), loop: part('loop'), dct: part('dct'), duct: part('duct'),
  filtrateN: { text: "濾液流過腎元。", facts: () => [["每日產生量", `約 ${M.FILT_L} L`]] },
  capsuleF: { text: "腎小囊。", facts: () => [['GFR', `約 ${M.GFR.men} mL/min(男性)、${M.GFR.women}(女性)`]] },
  glomF: { text: "腎絲球:處於高壓下的微血管。", facts: () => [["入球小動脈", "比出球小動脈寬"]] },
  passes: { text: "什麼被過濾,什麼留下。", facts: () => M.FILTERED },
  tubuleR: { text: "小管:濾液在這裡變成尿液。", facts: () => [['reabsorbed', `約 ${M.REABS}%`]] },
  peritub: { text: "腎小管周圍微血管。", facts: () => [['receive', "全部被再吸收"]] },
  reabsorbed: { text: "水與溶質回到血液。", facts: () => [['glucose', "幾乎全部,在近曲小管"]] },
  volumeR: { text: "仍留在小管中的濾液比例(示意)。", facts: () => M.SEGS.map(([n, f]) => [n, `${Math.round(f * 100)}%`]) },
  medullaU: { text: "髓質,愈深愈鹹。", facts: () => [["使它變鹹的是", "亨利氏環"]] },
  ductA: { text: "一條集尿管。", facts: s => [["目前的 ADH", M.adhAt(M.U(s, 'adh')) > 0.5 ? 'high' : 'low']] },
  aquaporins: { text: "水通道蛋白,在 ADH 作用下插入。", facts: () => [['let', "水經由滲透離開集尿管"]] },
  waterA: { text: "水離開集尿管。", facts: () => [["回到", "血液"]] },
  urineA: { text: "尿液離開集尿管。", facts: s => [['now', M.adhAt(M.U(s, 'adh')) > 0.5 ? "量少,濃縮" : "量多,稀釋"]] },
  lowbp: step('lowbp'), renin: step('renin'), ace: step('ace'), ang2: step('ang2'), aldo: step('aldo'), upbp: step('upbp'),
  raasArrows: { text: "腎素–血管收縮素–醛固酮迴路。", facts: () => [["受到以下作用對抗", "來自心臟的 ANP"]] },
  bicarb: { text: "碳酸氫鹽,緩衝系統中的鹼。", facts: () => [["正常比值", `${M.RATIO} : 1`]] },
  carbonic: { text: "碳酸,緩衝系統中的酸。", facts: () => [["由什麼做成", "CO₂ 與水(碳酸酐酶)"]] },
  phScale: { text: "血液 pH。", facts: s => [['now', M.phOf(M.ratioAt(M.U(s, 'ph'))).toFixed(2)], ['normal', `${M.PH_RANGE[0]}–${M.PH_RANGE[1]}`]] },
};
