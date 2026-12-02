// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const grade = s => M.GRADES[M.cycle(s, 'soft', 3).k];
const SESSION_TEXT = `${M.SESSION.min} 分鐘的訓練，評分為 ${M.SESSION.rpe}，得到 ${M.SESSION.rpe} × ${M.SESSION.min} = ${M.SESSION_AU} 任意單位（AU）`;
const week = s => M.weekAt(M.U(s, 'acwr'));

export const PAGES = [
  {
    kicker: "第 12 章", title: "損傷", sub: "內在與外在風險因素",
    body: `
      <p class="lede">大多數運動損傷並不是運氣不好。當組織承受的負荷超過它所能承受的極限時，損傷就發生了，而運動員體內與周圍的許多因素，會同時改變這個平衡的兩邊。</p>
      <p><b>內在</b>風險因素屬於運動員本人；<b>外在</b>風險因素來自外部。圖中依次點亮各個因素：</p>
      ${tbl(['factor', 'type', "為什麼重要"], M.RISKS.map(r => [r.name, r.kind, r.why]))}
      <p>這些因素會疊加。一名疲勞的球員（內在），在潮濕的球場上（外在），處在賽程密集的一週後期（外在），風險遠高於任何單個因素所顯示的。既往損傷是最強的單一預測因素，所以完整的康復才如此重要。</p>
      <p>有些因素可以改變（體能、技術、負荷、裝備、場地），有些不能（年齡、性別、既往損傷）。預防工作集中在前一類，並對後一類進行篩查，讓有風險的運動員得到額外關注。</p>`,
    cam: { target: [ST.risk, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'previous', look: {}, scene: 'risk',
    fig: "損傷的風險因素",
  },
  {
    kicker: "B.3.1 · IB SEHS HL", title: "急性損傷與過度使用損傷", sub: "一次大負荷，或許多次小負荷",
    body: `
      <p class="lede">每種組織都有承載能力：它在失效之前所能承受的負荷。損傷是急性還是慢性，取決於這個承載能力是如何被超過的。</p>
      <ul>
        <li><b>急性</b>損傷突然發生，由一次可以確認的事件引起：單次負荷遠超承載能力（一次鏟球、一次摔倒、一次時機不對的落地）。疼痛與腫脹立刻出現。扭傷、拉傷、骨折、脫位與腦震盪通常都是急性的。</li>
        <li><b>慢性（過度使用）</b>損傷逐漸形成，由反覆的負荷造成，每次負荷都遠在承載能力以內。如果組織在兩次訓練之間沒有充分修復，它的承載能力就會一點點下降，直到一次普通的負荷也承受不了。沒有哪一個確定的受傷瞬間；疼痛起初很輕，出現在運動中或運動後，然後逐漸加重。</li>
      </ul>
      <p>在右側的示意圖中，每天的訓練使組織承受其全新承載能力的 ${M.REP.load}。每次消耗承載能力 ${M.REP.damage}，而一天的恢復只能補回 ${M.REP.repair}，每天淨損失 ${f(M.REP.damage - M.REP.repair, 3)}。承載能力從 ${M.CAP0} 降到 ${M.REP.load}，需要 (${M.CAP0} − ${M.REP.load}) ÷ ${f(M.REP.damage - M.REP.repair, 3)} = ${M.N_FAIL} 次訓練：到第 ${M.N_FAIL} 天，平常的訓練就會造成損傷。</p>
      ${tbl(["過度使用損傷", "典型案例"], M.OVERUSE.map(o => [o.name, o.ex]))}
      <p>過度使用損傷主要源於訓練失誤：太多、太快、太頻繁、休息太少。它們常見於耐力項目與重複性動作的項目，也常見於年輕運動員，因為他們正在生長的骨骼與肌腱附著處很脆弱。</p>`,
    cam: { target: [ST.overuse - 0.4, 3.0, 0], az: -6, el: 8, dist: 60 }, lit: 'overuse', look: {}, scene: 'overuse',
    fig: "急性損傷與過度使用損傷的對比",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "軟組織損傷", sub: "扭傷、拉傷與挫傷",
    body: `
      <p class="lede">軟組織（韌帶、肌肉、肌腱）是最常受傷的部位。它們依失效的組織來命名。</p>
      ${tbl(['injury', 'tissue', 'example'], M.SOFT.map(x => [x.name, x.tissue, x.ex]))}
      <p>扭傷與拉傷依組織撕裂的程度分<b>級</b>。圖中，隨著級別升高，韌帶以及肌肉—肌腱單元的膠原纖維逐漸撕裂：</p>
      ${tbl(['grade', 'damage'], M.GRADES.map(g => [g.g, g.is]))}
      <p><b>挫傷</b>就是瘀傷：直接的撞擊把肌肉壓向骨頭，出血（血腫）在組織中擴散。大腿深部的挫傷如果過早依摩或加熱，可能導致肌肉中長出骨頭（骨化性肌炎），這就是早期處理要輕柔的原因之一。</p>
      <p>肌肉拉傷最常見於跨兩個關節的肌肉在高速下做離心收縮時：短跑中的膕繩肌，蹬地時的小腿肌（腓腸肌）。韌帶扭傷最常見於踝關節，即腳向內翻轉（內翻）時。</p>`,
    cam: { target: [ST.soft - 1, 2.0, 0], az: -6, el: 10, dist: 56 }, lit: 'sprain', look: {}, scene: 'soft',
    fig: "扭傷、拉傷與挫傷",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "骨損傷：骨折", sub: "骨頭如何斷裂，以及為什麼斷裂的形態能說明受力情況",
    body: `
      <p class="lede">骨折就是骨頭斷了。力的方向與類型，會在斷裂的形態上留下印記。</p>
      ${tbl(['fracture', "它的表現與成因"], M.FRACTURES.map(x => [x.name, x.is]))}
      <p>骨折還分為<b>閉合性</b>（單純性），即${M.OPEN_CLOSED.closed}，與<b>開放性</b>（複雜性），即${M.OPEN_CLOSED.open}。</p>
      <p>體徵：骨頭上某一點疼痛、腫脹、畸形、功能喪失，有時還有摩擦感（骨擦音）。X 光可以確診；應力性骨折可能要兩三週後才顯影，MRI 或骨掃描能更早發現。</p>
      <p><b>應力性骨折</b>是過度使用損傷：反覆的負荷造成微小損傷的速度快於骨的重塑。它們常見於跑量突然增加的跑步者（脛骨、蹠骨），而在能量供應不足時更容易發生，女性運動員還會伴有月經紊亂（骨密度低）。</p>`,
    cam: { target: [ST.bone, 3.6, 0], az: -6, el: 8, dist: 64 }, lit: 'transverse', look: {}, scene: 'bone',
    fig: "骨折的類型",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "關節損傷", sub: "前交叉韌帶、半月板與脫位",
    body: `
      <p class="lede">關節由韌帶、軟骨與周圍的肌肉共同維繫。關節損傷可能讓整個賽季泡湯，因為相關組織癒合緩慢，甚至無法癒合。</p>
      <p><b>前交叉韌帶（ACL）。</b>在膝關節內部，ACL 從股骨後部走向脛骨前部，阻止脛骨在股骨下向前滑動（後交叉韌帶 PCL 阻止它向後滑動）。圖中脛骨被向前拉出，就像臨床的（Lachman）試驗：ACL 完好時，它移動約 ${M.KNEE.normal} mm；撕裂後則遠得多（示意數值）。用關節測量儀測得兩側相差 ${M.SIDE_DIFF} mm 或更多，提示可能撕裂。</p>
      <p>大多數 ACL 撕裂是<b>非接觸性</b>的，發生在：</p>
      <ul>${M.ACL_RISK.map(r => `<li>${r}</li>`).join('')}</ul>
      <p>撕裂的 ACL 不會自己癒合；想回到需要變向的運動中的運動員，通常要用肌腱移植來重建它，然後進行 9 個月或更長時間的康復。<b>半月板</b>是把負荷分散到整個膝關節的軟骨墊，常在扭轉時同時撕裂。</p>
      <p><b>脫位</b>：關節的骨頭被迫完全脫離接觸（部分脫離：半脫位）。最常見的是肩關節，在手臂伸直並外旋著摔倒時，肱骨頭被向前推出淺淺的關節窩。韌帶與關節囊被拉伸或撕裂，所以可能再次發生。</p>`,
    cam: { target: [ST.knee + 0.4, 4.2, 0], az: -10, el: 8, dist: 40 }, lit: 'acl', look: {}, scene: 'knee',
    fig: "膝關節中的前交叉韌帶",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "腦震盪", sub: "由撞擊造成的腦損傷；漸進式重返運動",
    body: `
      <p class="lede">腦震盪是頭部受到撞擊，或身體受到撞擊而使頭部猛然晃動所造成的腦損傷。大多數並不伴有意識喪失，所以很多腦震盪被漏掉。</p>
      <p>大腦漂浮在顱骨內的腦脊液中。頭部受到撞擊或突然停止時，顱骨先改變速度；大腦滯後，撞上顱骨靠近撞擊的一側（<b>衝擊傷</b>），然後反彈撞向對側（<b>對衝傷</b>）。頭部的旋轉還會剪切神經纖維。受損的是腦細胞的工作方式，通常不是普通掃描能看到的東西。</p>
      <p>體徵與症狀可能立刻出現，也可能在幾小時內出現：</p>
      <ul>${M.SIGNS.map(x => `<li>${x}</li>`).join('')}</ul>
      <p>規則是<b>“有疑問，就先停下”</b>：疑似腦震盪的運動員要離場，當天不得重返賽場。恢復之前再受一次撞擊，後果可能嚴重得多。重返運動遵循漸進式的策略，每一步至少需要 ${M.STEP_H} 小時，如果症狀復發就退回上一步：</p>
      ${tbl(['step', 'stage', 'activity'], M.RTS.map(r => [r.step, r.name, r.is]))}
      <p>所以，即使每一步第一次就通過，從第 1 步開始算起，最早也要 ${M.MIN_DAYS} 天後才能重返運動；兒童與青少年通常處理得更謹慎。</p>`,
    cam: { target: [ST.concussion + 1.2, 5.6, 0], az: -6, el: 8, dist: 36 }, lit: 'brain', look: {}, scene: 'concussion',
    fig: "衝擊傷與對衝傷",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "預防損傷：熱身及其他", sub: "為什麼溫熱的肌肉不容易撕裂",
    body: `
      <p class="lede">預防針對的是可以改變的風險因素。熱身是最常見的一種，它的部分作用是改變組織本身。</p>
      ${tbl(["熱身部分", "作用"], M.WARMUP.map(w => [w.name, w.is]))}
      <p>變熱的肌肉—肌腱單元更有順應性：它能拉伸得更長，在失效前吸收更多能量。圖中用示意曲線展示了實驗室測試中發現的規律：每條應力—應變曲線下方的面積就是失效前吸收的能量，這裡熱的肌肉多吸收 ${f(100 * M.E_GAIN)}%。熱身還能加快神經傳導與反應速度。</p>
      <p>其他預防策略：</p>
      <ul>
        <li><b>結構化方案</b>，如 FIFA 11+（跑步、力量、增強式訓練與平衡練習），堅持做可以減少團隊運動中的損傷。</li>
        <li><b>力量與神經肌肉訓練</b>：針對拉傷的膕繩肌離心練習（北歐挺身）；針對 ACL 損傷的落地與變向技術。</li>
        <li><b>防護裝備</b>：頭盔、護齒、護腿板、護具與貼札，必須佩戴合適。</li>
        <li><b>規則與裁判</b>：禁止危險的鏟球，設立腦震盪替補。</li>
        <li><b>負荷管理</b>，見下一頁。</li>
      </ul>`,
    cam: { target: [ST.warm - 0.5, 4.0, 0], az: -6, el: 8, dist: 52 }, lit: 'warm', look: {}, scene: 'warm',
    fig: "冷肌肉與熱肌肉被拉伸到斷裂",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "負荷管理：急慢性負荷比", sub: "訓練負荷突然增加如何提高損傷風險",
    body: `
      <p class="lede">訓練努力而穩定的運動員受傷更少，而不是更多。麻煩來自訓練負荷上升得比身體適應的速度更快。</p>
      <p>教練用<b>課次 RPE</b> 來量化內部負荷：運動員的主觀用力程度評分（0–10）乘以該次訓練的分鐘數。例如：${SESSION_TEXT}。</p>
      <p><b>急慢性負荷比（ACWR）</b>把本週負荷（急性）與過去四週的每週平均負荷（慢性，即運動員已經準備好承受的水平）相比較：</p>
      <div class="eq">${tex(String.raw`\text{ACWR} = \frac{\text{acute load (this week)}}{\text{chronic load (4-week average)}}`)}</div>
      <p>比值約在 ${M.ZONE.lo}–${M.ZONE.hi} 之間時，風險最低（“最佳區間”）；高於約 ${M.ZONE.danger} 時，風險急劇上升。在圖中假設的訓練日誌裡，第 ${M.SPIKE_WEEK + 1} 週跳升到 ${f(M.WEEKS[M.SPIKE_WEEK])} AU：</p>
      <div class="eq">${tex(String.raw`\text{chronic} = \frac{${M.WEEKS.slice(M.SPIKE_WEEK - 3, M.SPIKE_WEEK + 1).join(' + ')}}{4} = ${f(M.SPIKE_CHRONIC)} \qquad \text{ACWR} = \frac{${M.WEEKS[M.SPIKE_WEEK]}}{${f(M.SPIKE_CHRONIC)}} = ${f(M.SPIKE_ACWR, 2)}`)}</div>
      ${tbl(['week', ...M.WEEKS.map((_, i) => i + 1)], [["負荷（AU）", ...M.WEEKS], ['ACWR', ...M.WEEKS.map((_, i) => f(M.acwrAt(i), 2))]])}
      <p>比值為 ${f(M.SPIKE_ACWR, 2)} 就讓運動員進入了危險區。解決辦法是逐步增加負荷（常用的經驗法則是每週不超過約 10%），並保持較高的慢性負荷，這樣才有保護作用。ACWR 是監測工具，不是精確的預測指標：研究者對如何計算它仍有爭論。</p>`,
    cam: { target: [ST.acwr, 5.0, 0], az: -6, el: 8, dist: 50 }, lit: 'ratio', look: {}, scene: 'acwr',
    fig: "急慢性工作負荷比",
  },
  {
    kicker: "B.3.2 · IB SEHS", title: "急救：從 PRICE 到 POLICE", sub: "最初幾天，以及癒合的各個階段",
    body: `
      <p class="lede">軟組織損傷後最初幾分鐘與幾天裡的處理，會限制損傷的程度，並為修復打好基礎。</p>
      <p>傳統方案是 <b>PRICE</b>：${M.PRICE.map(([k, n]) => `<b>${k}</b>${n.slice(1)}`).join(', ')}。它已在很大程度上被 <b>POLICE</b> 取代：${M.POLICE.map(([k, n]) => `<b>${k}</b> ${n.toLowerCase()}`).join(', ')}。</p>
      <ul>
        <li><b>保護（Protection）</b>：停止比賽，在最初一天左右保護受傷部位（曲杖、護具）。</li>
        <li><b>適度負荷（Optimal loading）</b>取代休息：早期、輕柔、無痛的活動與負荷能引導新的膠原蛋白，避免僵硬與肌肉流失。完全休息會減慢癒合。</li>
        <li><b>冰敷（Ice）</b>：隔著布，每隔約 ${M.ICE.every} 小時敷 ${M.ICE.min[0]}–${M.ICE.min[1]} 分鐘，可以緩解疼痛。</li>
        <li><b>加壓（Compression）</b>與<b>抬高（Elevation）</b>可以限制腫脹。</li>
      </ul>
      <p>軟組織分三個相互重疊的階段癒合，圖中用對數時間軸表示：</p>
      ${tbl(['phase', 'roughly', "發生了什麼"], M.PHASES.map(p => [p.name, `第 ${p.from || '0'} 天至第 ${p.to >= 365 ? "一年或更久" : `day ${p.to}`} 天`, p.is]))}
      <p>治療跟隨這些階段：發炎期保護，修復期逐步加大負荷，重塑期加入力量、速度和專項運動的應力，使疤痕沿應力方向排列。</p>`,
    cam: { target: [ST.healing - 1, 4.2, 0], az: -6, el: 8, dist: 56 }, lit: 'inflam', look: {}, scene: 'healing',
    fig: "癒合的各個階段",
  },
  {
    kicker: "B.3.2 · IB SEHS", title: "康復與重返賽場", sub: "是否進入下一階段看標準，而不是看日曆",
    body: `
      <p class="lede">康復讓受傷的運動員恢復全部功能，並降低損傷復發的可能。它由一系列階段組成，只有上一階段完成，才開始下一階段。</p>
      ${tbl(['stage', 'aim'], M.STAGES.map((s, i) => [`${i + 1}. ${s.name}`, s.is]))}
      <p>現代康復以<b>標準為導向</b>：運動員通過達到目標（關節活動度完全、無腫脹、力量達到對側的 10% 以內、完成專項練習）進入下一階段，而不是過了幾週就算。心理上是否準備好也很重要：害怕再次受傷會降低表現，增加風險。</p>
      <p>膝關節損傷後，常用的重返賽場測試是單腿跳測試中的<b>肢體對稱指數</b>。一位假設的運動員，傷腿跳了 ${M.HOP.injured} m，健康腿跳了 ${M.HOP.healthy} m：</p>
      <div class="eq">${tex(String.raw`\text{LSI} = \frac{\text{injured}}{\text{healthy}} \times 100 = \frac{${M.HOP.injured}}{${M.HOP.healthy}} \times 100 = ${f(M.LSI, 1)}\%`)}</div>
      <p>至少 ${M.LSI_MIN}% 是通常的門檻，所以這位運動員通過了這一標準。是否重返賽場的最終決定由醫療人員、教練與運動員共同做出，同時權衡該運動的風險與賽季所處的階段。</p>`,
    cam: { target: [ST.rehab, 4.6, 0], az: -10, el: 10, dist: 48 }, lit: 'stage0', look: {}, scene: 'rehab',
    fig: "康復的各個階段",
  },
];

const risk = r => ({ text: `${r.name} (${r.kind}): ${r.why}.`, facts: () => [['type', r.kind], ["可以改變", ['previous', 'age'].includes(r.key) ? 'no' : "是，至少部分可以"]] });
const frac = x => ({ text: `${x.name}骨折：${x.is}。`, facts: () => [['type', x.name.toLowerCase()]] });
const phase = p => ({ text: `${p.name}: ${p.is}.`, facts: s => { const d = M.dayAt(M.U(s, 'healing')); return [['roughly', `第 ${p.from} 天至第 ${p.to} 天`], ["當前活動", `${Math.round(100 * M.activity(p, d))}%`]]; } });
const stage = (st, i) => ({ text: `第 ${i + 1} 階段，${st.name.toLowerCase()}：${st.is}。`, facts: () => [["已通過", i === M.STAGES.length - 1 ? `單腿跳 LSI ≥ ${M.LSI_MIN}%` : "達到其標準"]] });
export const PLATES = {
  athlete: { text: "運動員：內在因素是其中的一部分。", facts: () => [['intrinsic', `${M.RISKS.filter(r => r.kind === 'intrinsic').length} shown`], ['extrinsic', `${M.RISKS.filter(r => r.kind === 'extrinsic').length} shown`]] },
  ...Object.fromEntries(M.RISKS.map(r => [r.key, risk(r)])),
  acute: { text: "急性損傷：一次負荷超過承受能力。", facts: () => [['load', `${M.SPIKE} × 承載能力`]] },
  overuse: { text: "過度使用：每次負荷都低於承載能力，但恢復不足時，承載能力會被磨低。", facts: () => [["每日負荷", `${M.REP.load} × 全新承載能力`], ["每天淨損失", f(M.REP.damage - M.REP.repair, 3)], ["受傷於第幾天", M.N_FAIL]] },
  sprain: { text: "扭傷：韌帶纖維被拉伸或撕裂。", facts: s => [["當前等級", grade(s).g], ['means', grade(s).is]] },
  strain: { text: "拉傷：肌肉或肌腱纖維被拉伸或撕裂。", facts: s => [["當前等級", grade(s).g]] },
  contusion: { text: "挫傷：撞擊壓傷肌肉；出血擴散。", facts: () => [["又稱為", "一塊瘀青；一次“死腿”"]] },
  ...Object.fromEntries(M.FRACTURES.map(x => [x.key, frac(x)])),
  femur: { text: "股骨及其髁；前方是髕骨。", facts: () => [['joint', "膝關節，一種變形的鉸鏈"]] },
  tibia: { text: "脛骨，像 Lachman 試驗那樣被向前拉出。", facts: s => [['forward', `${f(M.transAt(M.U(s, 'knee')).mm, 1)} mm（示意）`]] },
  acl: { text: "ACL：從股骨後部到脛骨前部。它阻止脛骨向前滑動。", facts: s => [['now', M.transAt(M.U(s, 'knee')).torn ? 'torn' : 'intact'], ["撕裂提示", `兩側相差 ≥ ${M.SIDE_DIFF} mm`]] },
  pcl: { text: "PCL：阻止脛骨向後滑動。", facts: () => [['crosses', "前交叉韌帶，交叉成一個 X"]] },
  pull: { text: "對脛骨向前的拉力。", facts: () => [['test', "拉赫曼試驗"]] },
  body: { text: "頸部與肩部：對身體的撞擊也可能讓頭部猛然晃動。", facts: () => [['rule', "有疑問，就讓他們下場"]] },
  skull: { text: "顱骨先改變速度。", facts: () => [['inside', "腦脊液"]] },
  brain: { text: "大腦滯後，然後撞上顱骨：先是衝擊傷，再是對衝傷。", facts: () => [['return', `${M.RTS.length} 個漸進步驟，每步 ≥ ${M.STEP_H} h`]] },
  ball: { text: "撞擊。", facts: () => [["可以是", "一個球、一隻手肘、地面"]] },
  cold: { text: "冷的肌肉—肌腱單元：更硬，在較短的拉伸量下就失效。", facts: () => [["在……時失效", `拉伸 ${f(100 * M.CURVES.cold.fail)}%`], ["吸收的能量", `${f(M.E_COLD, 2)} (illustrative)`]] },
  warm: { text: "熱的肌肉—肌腱單元：能拉伸得更長，在失效前吸收更多能量。", facts: () => [["在……時失效", `拉伸 ${f(100 * M.CURVES.warm.fail)}%`], ["吸收的能量", `${f(M.E_WARM, 2)} (illustrative)`]] },
  weekly: { text: "每週負荷：各次訓練的 RPE × 分鐘數之和（假設的日誌）。", facts: s => [['week', week(s) + 1], ['load', `${M.WEEKS[week(s)]} AU`]] },
  chronic: { text: "慢性負荷：四週滾動平均值。", facts: s => [['now', `${f(M.chronicAt(week(s)))} AU`]] },
  zone: { text: "最佳點與危險線。", facts: () => [["最佳點", `${M.ZONE.lo}–${M.ZONE.hi}`], ["高於此為危險", M.ZONE.danger]] },
  ratio: { text: "急慢性工作負荷比。", facts: s => [['week', week(s) + 1], ['ACWR', f(M.acwrAt(week(s)), 2)], ['zone', M.zoneOf(M.acwrAt(week(s)))]] },
  ...Object.fromEntries(M.PHASES.map(p => [p.key, phase(p)])),
  today: { text: "受傷後的時間，對數座標。", facts: s => [['day', f(M.dayAt(M.U(s, 'healing')), 1)]] },
  police: { text: "POLICE：保護、適度負荷、冰敷、加壓、抬高。", facts: () => [['replaced', "PRICE(Rest 變為 Optimal loading)"]] },
  ...Object.fromEntries(M.STAGES.map((st, i) => [`stage${i}`, stage(st, i)])),
  criteria: { text: "標準：運動員能做到下一階段所需的事，就進入下一階段。", facts: () => [['example', `單腿跳 LSI ≥ ${M.LSI_MIN}%`]] },
  rehabber: { text: "運動員，逐階段攀升。", facts: s => [['stage', `${M.stageAt(M.U(s, 'rehab')) + 1} of ${M.STAGES.length}`]] },
};
