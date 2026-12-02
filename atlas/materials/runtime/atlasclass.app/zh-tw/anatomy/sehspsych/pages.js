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
    kicker: "第 14 章", title: "運動心理學", sub: "人格：特質與情境",
    body: `
      <p class="lede">個性是一組使人獨一無二、並塑造其思考、感受與行為傾向的特徵。運動心理學家想知道它能否預測誰會參加運動、誰能在運動中成功。</p>
      <ul>
        <li><b>特質理論</b>認為行為來自個人內在穩定而持久的特質。艾森克描述了兩個維度：<b>內向—外向</b>與<b>穩定—神經質</b>。它們的四個角落對應著古老的氣質類型：</li>
      </ul>
      ${tbl(['type', 'meaning'], M.QUADS.map(q => [q.name, q.is]))}
      <p>特質理論對行為的預測能力很差：特質描述的是一個人通常做什麼，而不是他在某一天會做什麼。訓練中冷靜的球員，在決賽中可能變得有攻擊性。</p>
      <p><b>交互作用觀</b>把兩者結合起來：行為是人與環境的函數，<b>B = f(P, E)</b>。圖中藍點是一位假設的橄欖球運動員的特質位置；紅點是他在 ${M.SITUATIONS.length} 種情境中各自產生的行為。教練在預測運動員在壓力下的反應時用的就是這種觀點，而不只是依賴一份人格測驗。</p>`,
    cam: { target: [ST.traits + 1, 5.2, 0], az: -6, el: 8, dist: 54 }, lit: 'behavior', look: {}, scene: 'traits',
    fig: "特質與情境",
  },
  {
    kicker: "C.1.1 · IB SEHS HL", title: "習得一種人格", sub: "社會學習與人格改變",
    body: `
      <p class="lede">社會學習理論（班杜拉）認為，行為，包括我們所說的大部分個性，是通過觀察他人並模仿被強化的行為而習得的。</p>
      ${tbl(['process', "發生了什麼"], M.BANDURA.map(b => [b.name, b.is]))}
      <p>圖中藍色的弧線是一位熟練的示範者的投籃。觀察者注意它、記住它、試著再現它，並有動力不斷嘗試：每次嘗試保留上一次誤差的 ${f(100 * M.MISS_R)}%，所以到第四次時誤差是第一次的 ${f(100 * M.miss(3) / M.MISS0)}%（示意）。</p>
      <p>當示範者<b>地位高</b>（職業運動員、隊長）、與觀察者<b>相似</b>（年齡、性別、運動項目），並且因所做的事而得到<b>獎勵</b>時，最容易被模仿。攻擊性、體育道德或投籃前的固定程式就是這樣在球隊裡傳開的。</p>
      <p><b>個性的改變</b>：特質相當穩定，但不是一成不變。個性可以通過成熟、通過新的角色與經歷（當上隊長、受傷）以及通過社會學習而改變。長期參加運動可能培養盡責性與情緒穩定性等特質，不過很難把這一點與本來就具有這些特質的人選擇運動區分開來。</p>`,
    cam: { target: [ST.social - 1.5, 5, 0], az: -6, el: 8, dist: 60 }, lit: 'observer', look: {}, scene: 'social',
    fig: "社會學習",
  },
  {
    kicker: "C.1.2 · IB SEHS", title: "心理韌性", sub: "4C",
    body: `
      <p class="lede">心理堅韌是一組態度與價值觀，使運動員能在壓力下繼續表現良好，在挫折中堅持，並應對挑戰。一個廣泛使用的模型用四個成分來描述它，即 4C：</p>
      ${tbl(['component', 'meaning'], M.FOURC.map(c => [c.name, c.is]))}
      <p>圖中比較了兩位假設的運動員在壓力升高時的情況。兩人起點都是最佳水平的 ${f(100 * M.TOUGH.top)}%；在最大壓力下，較堅強的運動員仍能達到 ${f(100 * M.toughPerf(M.TOUGH.hi, 1))}%，不那麼堅強的則為 ${f(100 * M.toughPerf(M.TOUGH.lo, 1))}%（示意）。</p>
      <p>心理堅韌一部分是性格傾向，一部分是後天養成的：通過承受壓力的經歷、給予支持的教練，以及目標設定、表象與自我對話等心理技能。它用問卷來測量，這依賴於如實的自我報告。</p>`,
    cam: { target: [ST.tough, 5, 0], az: -6, el: 8, dist: 54 }, lit: 'toughcurve', look: {}, scene: 'tough',
    fig: "壓力下的表現",
  },
  {
    kicker: "C.1.2 · IB SEHS HL", title: "自我實現的預言", sub: "會成真的期望",
    body: `
      <p class="lede">自我實現預言是一種使自己成真的預期。教練對運動員的看法會改變運動員受到的對待，而這種對待又會改變運動員。</p>
      ${tbl(['stage', "發生了什麼"], M.PROPHECY.map(p => [p.name, p.is]))}
      <p>圖中兩位假設的運動員起點相同，得分都是 ${M.PROPH.start}。一位被期望表現出色，每循環一圈增加 ${M.PROPH.up} 分；另一位被認為會吃力，則減少 ${M.PROPH.down} 分。經過 ${M.PROPH.laps} 圈之後，他們分別是 ${M.prophHi(M.PROPH.laps)} 與 ${M.prophLo(M.PROPH.laps)}：相差 ${M.prophHi(M.PROPH.laps) - M.prophLo(M.PROPH.laps)} 分，而這起初只是一種看法（示意）。</p>
      <p>運動員也會對自己這樣做：預期自己會失敗的運動員，可能練得更少，也更早放棄。教練可以避免這種負面的循環：讓預期基於事實，給每名運動員回饋並表揚其努力，並重新審視第一印象。</p>
      <p><b>對健康的影響</b>：心理堅韌與更好地應對壓力、更低的焦慮與抑鬱，以及更好地堅持康復有關；但如果“堅強”的文化不鼓勵承認疼痛或痛苦，運動員就可能隱何傷病與心理健康問題。</p>`,
    cam: { target: [ST.prophecy - 0.5, 5.4, 0], az: -6, el: 8, dist: 58 }, lit: 'loop', look: {}, scene: 'prophecy',
    fig: "自我實現的預言",
  },
  {
    kicker: "C.1.2 · IB SEHS HL", title: "歸因理論", sub: "解釋勝利與失敗",
    body: `
      <p class="lede">歸因是人們對自己的結果給出的理由。韋納依<b>原因所在</b>（內部或外部）、<b>穩定性</b>（穩定或不穩定）與<b>可控性</b>對它們進行分類。</p>
      ${tbl(['cause', 'locus', 'stability', 'control'], M.CAUSES.map(c => [c.name, c.locus, c.stab, c.ctrl]))}
      <p>圖中把每種解釋送到它所屬的格子裡。運動員往往表現出<b>自我服務偏差</b>：把勝利歸於內部原因（能力、努力），把失敗歸於外部原因（運氣、對手），這樣可以保護自尊。</p>
      <p>歸因會影響接下來發生的事。把失敗歸於<b>穩定</b>的原因，預示下次還是同樣的結果；一次又一次地把它歸於<b>內部、穩定、不可控</b>的原因（“我就是不夠好”），可能導致<b>習得性無助</b>：相信失敗不可避免。<b>歸因再訓練</b>教運動員用可控的、不穩定的原因，主要是努力與策略，來解釋失敗，這樣才能保持動機。</p>`,
    cam: { target: [ST.attrib - 1, 6, 0], az: -6, el: 8, dist: 56 }, lit: 'event', look: {}, scene: 'attrib',
    fig: "韋納的歸因",
  },
  {
    kicker: "C.3.1 · IB SEHS", title: "成就動機", sub: "追求成功還是回避失敗",
    body: `
      <p class="lede">動機是努力的方向與強度。阿特金森的成就動機理論認為，每位運動員同時有兩種動機：<b>追求成功的需要</b>（NAch，Ms）與<b>避免失敗的需要</b>（NAF，Maf）。</p>
      <p>接近一項任務的傾向取決於這兩種動機、成功的機率 Ps 與成功的誘因價值 1 − Ps（戰勝困難的任務感覺更好）：</p>
      <p class="eq">T = (Ms − Maf) × Ps × (1 − Ps)</p>
      <p>例題：一位運動員的 Ms = ${M.NACH.ms}，Maf = ${M.NACH.maf}，面對 Ps = ${M.PS_EX} 的任務。T = ${f(M.NACH.ms - M.NACH.maf, 1)} × ${M.PS_EX} × ${f(1 - M.PS_EX, 1)} = ${f(TS_EX, 3)}。在 Ps = 0.5 時是 ${f(M.tend(M.NACH, 0.5), 3)}，這是這位運動員能感受到的最大值。</p>
      <ul>
        <li><b>高 NAch</b>（紅色）：尋求挑戰，喜歡 50:50 的任務，失敗後仍堅持，敢於冒險，歡迎回饋。</li>
        <li><b>高 NAF</b>（藍色）：T 為負；在 50:50 時最不情願，所以會挑選非常容易的任務（一定成功）或不可能完成的任務（失敗也不丟臉），並且很快放棄。</li>
      </ul>
      <p>教練通過設定難度適中、可以達到的任務，獎勵努力，減少對失敗的懲罰，來提高 NAch。</p>`,
    cam: { target: [ST.achieve - 0.5, 5, 0], az: -6, el: 8, dist: 54 }, lit: 'nach', look: {}, scene: 'achieve',
    fig: "成就動機",
  },
  {
    kicker: "C.3.1 · IB SEHS HL", title: "任務取向與自我取向", sub: "什麼才算成功",
    body: `
      <p class="lede">成就目標理論認為，運動員評判成功的方式各不相同。<b>任務取向</b>的運動員拿自己做標準：學習、進步、個人最好成績。<b>自我取向</b>的運動員拿別人做標準：獲勝、擊敗對手、顯得更有能力。兩者是相互獨立的：一位運動員可以兩者都高。</p>
      <p>圖中顯示的是一位假設的 5000 m 跑步者的賽季，共 ${M.RACES.length} 場比賽。她的用時從 ${M.mmss(M.RACES[0].t)} 降到 ${M.mmss(M.RACES[M.RACES.length - 1].t)}，進步了 ${M.GAIN} s；但對手越來越強，她的名次從 ${M.RACES[0].place} 滑到了 ${M.RACES[M.RACES.length - 1].place}。</p>
      <ul>
        <li>用任務取向來看（紅色），這個賽季是穩步的成功。</li>
        <li>用自我取向來看（藍色），它像是失敗，而在自覺能力較低時，這會招致焦慮、回避挑戰與退出。</li>
      </ul>
      <p>任務取向與堅持、努力、樂趣與體育道德有關；高自我取向，尤其是在信心較低時，與焦慮與更高的作弊風險有關。任務取向與自我取向都高，往往是高水平運動員的特徵。</p>`,
    cam: { target: [ST.orient - 1, 5.5, 0], az: -6, el: 8, dist: 68 }, lit: 'times', look: {}, scene: 'orient',
    fig: "一個賽季，兩種解讀",
  },
  {
    kicker: "C.3.2 · IB SEHS", title: "自我決定", sub: "內在動機與外在動機",
    body: `
      <p class="lede"><b>內在動機</b>來自內部：為了活動本身的樂趣、興趣或挑戰而參與。<b>外在動機</b>來自外部：獎勵、獎杯、表揚、金錢，或避免懲罰。</p>
      <p>自我決定理論（德西與瑞安）把動機看作一個<b>連續譜</b>，依自我決定的程度排列：</p>
      ${tbl(['regulation', "運動員參與運動是為了……"], M.SDT.map(r => [r.name, r.is]))}
      <p>向內在一端的移動取決於三種<b>基本心理需要</b>：<b>自主</b>（選擇）、<b>勝任</b>（覺得自己有能力）與<b>歸屬</b>（有所歸屬）。圖中，三種需要在一個賽季中逐漸被滿足，運動員的動機也隨之沿著連續譜滑動。</p>
      <p>自我決定程度更高的動機預示著更多的努力、堅持、樂趣與幸福感，以及更少的退出。教練通過提供選擇、說明理由、給予有資訊價值的回饋與增進團隊聯繫來支持它。</p>`,
    cam: { target: [ST.sdt - 0.5, 5.5, 0], az: -6, el: 8, dist: 68 }, lit: 'regmark', look: {}, scene: 'sdt',
    fig: "自我決定連續體",
  },
  {
    kicker: "C.3.2 · IB SEHS HL", title: "六個小理論", sub: "自我決定理論的各個部分",
    body: `
      <p class="lede">自我決定理論由六個小理論構成，每個解釋動機的一個方面。</p>
      ${tbl(['mini-theory', 'explains'], M.MINI.map(m => [m.name, m.is]))}
      <p>圖中展示的是<b>認知評價理論</b>在起作用。兩個假設的小組起點的興趣得分都是 ${M.CET.start}。第 ${M.CET.reward} 週，兩組得到同樣的獎勵。當獎勵被感受為<b>資訊性</b>的（它告訴運動員自己有能力）時，興趣向 ${M.CET.info} 上升；當它被感受為<b>控制性</b>的（“你是為這個才打球”）時，興趣向 ${M.CET.ctrl} 下降。到第 ${lastW} 週，它們分別是 ${f(M.cet(M.CET.info, lastW))} 與 ${f(M.cet(M.CET.ctrl, lastW))}（示意）。</p>
      <p>所以，同樣的獎杯、獎學金或表揚，既可能提高內在動機，也可能降低它，取決於給予的方式與被感受的方式。<b>有機整合理論</b>解釋了外在的理由如何被內化，比如一位為了得到家長認可而訓練的青少年，後來自己重視起了體能。</p>`,
    cam: { target: [ST.mini - 1, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'info', look: {}, scene: 'mini',
    fig: "認知評價理論",
  },
  {
    kicker: "C.3.3 · IB SEHS", title: "動機氛圍", sub: "掌握或表現",
    body: `
      <p class="lede">動機氛圍是教練（以及家長與隊友）營造的、關於什麼才算成功的氣氛。</p>
      <ul>
        <li><b>掌握</b>（任務卷入）氛圍獎勵努力、進步和合作；錯誤是學習的一部分；每名球員都有角色。</li>
        <li><b>表現</b>（自我卷入）氛圍獎勵獲勝與成為最好的；錯誤會受到懲罰；注意力放在能力最強的人身上；球員之間互相比較。</li>
      </ul>
      <p>圖中，教練的氛圍在兩者之間滑動，隨之出現四種結果（示意的得分，滿分 100）：</p>
      ${tbl(['outcome', "表現氛圍", "掌握氛圍"], M.OUTCOMES.map(o => [o.name, o.lo, o.hi]))}
      <p>掌握氛圍始終與更多的樂趣、努力與堅持以及更少的焦慮與退出相聯繫，在年輕運動員中尤其如此。營造它的一個框架是 TARGET：<b>T</b>asks（任務）、<b>A</b>uthority（權力）、<b>R</b>ecognition（認可）、<b>G</b>rouping（分組）、<b>E</b>valuation（評價）與 <b>T</b>ime（時間）是怎樣安排的。</p>`,
    cam: { target: [ST.climate - 0.5, 5.5, 0], az: -6, el: 8, dist: 60 }, lit: 'slider', look: {}, scene: 'climate',
    fig: "動機氛圍",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "激醒與焦慮", sub: "認知焦慮與軀體焦慮",
    body: `
      <p class="lede"><b>激醒</b>是一種從沉睡到極度興奮的、整體的身心激發狀態。它是中性的。<b>焦慮</b>是伴隨高激醒出現的一種擔憂、緊張的消極情緒狀態。</p>
      <ul>
        <li><b>特質焦慮</b>：把情境看作威脅的穩定傾向。<b>狀態焦慮</b>：此刻有多焦慮，隨時都在變化。</li>
        <li><b>認知焦慮</b>：心理方面，對表現的擔憂與消極想法。</li>
        <li><b>軀體焦慮</b>：身體方面，感知到的身體反應：心率加快、心裡發慌、手心出汗、肌肉緊張。</li>
      </ul>
      <p>多維焦慮理論認為這兩者的表現不同。圖中（示意）經過比賽前一週：認知焦慮提前幾天就很高，並緩慢上升；軀體焦慮在臨近開始前一直很低，到達峰值，比賽一開始就回落。自信心保持穩定。</p>
      <p>該理論預測，隨著認知焦慮上升，表現持續下降；與軀體焦慮呈倒 U 形關係；並隨自信心上升而提高。焦慮用問卷（自我報告）、生理指標（心率、皮質醇）或觀察來測量。</p>`,
    cam: { target: [ST.anxiety - 0.5, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'cog', look: {}, scene: 'anxiety',
    fig: "比賽前的一週",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "驅力理論與倒 U 形", sub: "激醒與表現",
    body: `
      <p class="lede">有兩個較早的理論把激醒與表現聯繫起來。</p>
      <p><b>驅力理論</b>：表現 = 習慣 × 驅力，<b>P = H × D</b>。激醒上升會使<b>優勢反應</b>（學得最牢的那個）更可能出現。對高水平運動員來說，這個反應是正確的，所以表現持續提高；對新手來說，它往往是錯的，所以激醒使情況更糟（左圖，示意）。例如：H = ${M.DRIVE_EX.h}、D = ${M.DRIVE_EX.d} 時，P = ${f(DRIVE_P, 2)}。這個理論無法解釋高水平運動員在激醒很高時會“掉鏈子”。</p>
      <p><b>倒 U 假說</b>：隨著激醒升高到中等的<b>最佳</b>水平，表現提高，然後下降。最佳水平取決於任務與運動員（右圖）：</p>
      ${tbl(['task', 'optimum', 'why'], M.TASKS.map(t => [t.name, t.opt < 0.4 ? 'low' : t.opt < 0.6 ? 'moderate' : 'high', t.is]))}
      <p>高水平運動員與外向者往往比初學者與內向者能應對更高的激醒。批評意見：峰值之後的下降被畫成漸進、對稱的，並且把激醒當作一回事，忽略了認知焦慮與軀體焦慮的區別。</p>`,
    cam: { target: [ST.arousal - 0.5, 5.2, 0], az: -6, el: 8, dist: 74 }, lit: 'performer', look: {}, scene: 'arousal',
    fig: "驅力理論與倒 U 形",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "突變理論", sub: "表現何時崩潰",
    body: `
      <p class="lede">突變理論（哈迪與費齊）在倒 U 假說上加入了認知焦慮。表現同時取決於生理激醒<i>與</i>認知焦慮。</p>
      <ul>
        <li><b>認知焦慮低</b>（灰色）時，激醒與表現呈平緩的倒 U 形。</li>
        <li><b>認知焦慮高</b>（紅色）時，激醒上升起初會提高表現，甚至超過平靜時的曲線；但超過某一點，就會突然大幅下降，這就是<b>突變</b>，而不是漸漸下降。</li>
      </ul>
      <p>跟隨圖中的運動員：沿著上面的曲線上升，在激醒為 ${M.CAT.peak} 時崩潰，然後落到下面的分支。略微降低激醒並不能使表現恢復：激醒必須降到遠低於崩潰點的位置（這裡降到 ${M.CAT.back}），運動員才能回到上面的曲線。這種滯後叫作<b>滯後現象</b>。</p>
      <p>實際的啟示：發生突變時，運動員需要先在身體上放鬆（呼吸、肌肉放鬆），並重構自己的想法（減少擔憂），才能恢復；它解釋了“怯場”，即技術熟練的運動員在壓力下突然崩潰。</p>`,
    cam: { target: [ST.catastrophe, 5, 0], az: -6, el: 8, dist: 52 }, lit: 'catperf', look: {}, scene: 'catastrophe',
    fig: "突變理論",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "最佳功能區", sub: "個人區間(IZOF)",
    body: `
      <p class="lede">哈寧的個人最佳功能區（IZOF）模型認為，每位運動員都有自己賽前焦慮的<b>區間</b>，在這個區間內表現最佳。它是一個帶，而不是一個點，可以在從低到高的任何位置。</p>
      ${tbl(['athlete', "區間（20–80 量表）"], M.ATHLETES.map(a => [a.name, `${a.zone[0]}–${a.zone[1]}`]))}
      <p>圖中，一個焦慮讀數沿著刻度掃過三位假設的運動員；每個點只有在該運動員的區間內才亮成紅色。讀數 ${M.IZ_EX} 對${M.ATHLETES.filter(a => M.inZone(a, M.IZ_EX)).map(a => a.name.toLowerCase()).join(', ')}是理想的，但對${M.ATHLETES[0].name.toLowerCase()}來說高得過頭，對${M.ATHLETES[2].name.toLowerCase()}來說又太低。</p>
      <p>與倒 U 假說不同，IZOF 並不假設每個人的最佳水平都在中等。教練根據運動員最好與最差表現之前的焦慮得分，找出每個人的區間，然後幫助他們把焦慮升高或降低到這個區間內。後來的版本還納入了積極與消極的情緒，而不只是焦慮。</p>`,
    cam: { target: [ST.izof + 0.5, 5, 0], az: -6, el: 8, dist: 58 }, lit: 'reading', look: {}, scene: 'izof',
    fig: "個人區間",
  },
  {
    kicker: "C.4.2 · IB SEHS", title: "應對", sub: "以問題為中心與以情緒為中心",
    body: `
      <p class="lede">當運動員覺得自己面臨的要求超過了應對這些要求的資源時，就產生了壓力。它取決於評估：同一場決賽，對一名球員是威脅，對另一名則是挑戰。</p>
      <p>圖中，要求堆在橫樑的一側（${M.DEMANDS.join(', ').toLowerCase()}），使它傾斜，形成壓力；然後資源與應對（${M.RESOURCES.join(', ').toLowerCase()}）使它重新平衡。</p>
      <p><b>應對</b>是為處理這些要求而有意識地付出的努力：</p>
      ${tbl(['strategy', 'acts', 'examples'], M.COPE.map(c => [c.name, c.acts, c.ex]))}
      <p>大多數運動員混合使用這些方式。應對技能可以像身體技能一樣學習和練習，例如在訓練中先演練一套呼吸程式，再在比賽中依賴它。</p>`,
    cam: { target: [ST.coping, 5, 0], az: -6, el: 8, dist: 58 }, lit: 'beam', look: {}, scene: 'coping',
    fig: "要求和資源",
  },
  {
    kicker: "C.4.2 · IB SEHS HL", title: "匹配的應對", sub: "可控與不可控的壓力源",
    body: `
      <p class="lede">沒有哪種應對策略在所有情境下都是最好的。它是否有效，取決於壓力源能否改變：這就是<b>適配度</b>的想法。</p>
      <ul>
        <li><b>可控</b>的壓力源（薄弱的技能、不了解對手的戰術）：<b>問題聚焦</b>的應對最有效，因為針對原因採取行動就能消除它。</li>
        <li><b>不可控</b>的壓力源（天氣、裁判的判罰、已經造成的傷病）：<b>情緒聚焦</b>的應對最有效，因為原因無法改變，但對它的反應可以改變。</li>
      </ul>
      <p>圖中依次把 ${M.STRESSORS.length} 個壓力源分類：</p>
      ${tbl(['stressor', 'controllable?', "最佳匹配"], M.STRESSORS.map(z => [z.name, z.ctrl ? 'yes' : 'no', z.ctrl ? 'problem-focused' : 'emotion-focused']))}
      <p>不匹配往往會失敗：試圖說服裁判改判，只是浪費精力，增加沮喪；對薄弱的發球只是放鬆，它仍然很弱。應對是否有效，還要看它能否減輕壓力、保護表現，並有益於長期健康；回避短期內可能有幫助，但長期往往有害。</p>`,
    cam: { target: [ST.match - 1, 6, 0], az: -6, el: 8, dist: 60 }, lit: 'stressor', look: {}, scene: 'match',
    fig: "讓應對方式與壓力源相匹配",
  },
  {
    kicker: "C.5.1 · IB SEHS", title: "目標設定", sub: "三個層次的 SMART 目標",
    body: `
      <p class="lede">目標設定能引導注意、調動努力、增強堅持，並鼓勵嘗試新策略。目標在符合 <b>SMART</b> 原則時最有用：${M.SMART.map(s => s[1].toLowerCase()).join(', ')}。</p>
      ${tbl(['level', "評判依據", "一名 5000 m 跑者的"], M.LEVELS.map(l => [l.name, l.is, l.ex]))}
      <p>結果目標有激勵作用，但取決於別人，所以單靠它們可能提高焦慮。表現目標與過程目標在運動員的掌控之中，並且可以在比賽中檢查。</p>
      <p>例題：${M.RUN5K.d} m 的目標用時 ${M.mmss(M.RUN5K.goal)}，即 ${M.LAPS} 圈、每圈 ${M.RUN5K.lap} m，共 ${M.RUN5K.goal} s，所以過程目標是 ${M.RUN5K.goal} ÷ ${M.LAPS} = ${f(M.LAP_T, 1)} s 每圈，或每公里 ${f(M.KM_T)} s（${M.mmss(M.KM_T)}）。圖中，她最初 ${M.SPLITS.length} 圈假設的分段用時，都在目標配速的 ${f(Math.max(...M.SPLITS.map(t => Math.abs(t - M.LAP_T))), 1)} s 以內。</p>
      <p>長期目標是通過一級一級的短期目標達成的，目標在寫下來、與人分享、得到支持並定期回顧時效果最好。</p>`,
    cam: { target: [ST.goals - 1.5, 5.5, 0], az: -6, el: 8, dist: 68 }, lit: 'splits', look: {}, scene: 'goals',
    fig: "目標配速，一圈一圈",
  },
  {
    kicker: "C.5.1 · IB SEHS HL", title: "目標設定的悖論", sub: "目標何時適得其反，以及如何調整",
    body: `
      <p class="lede">具體而困難的目標，通常比容易的目標或“盡力而為”帶來更好的表現。然而同樣的目標也可能造成傷害：這種矛盾就是目標設定悖論。</p>
      <ul>
        <li>太容易的目標產生的努力很少。</li>
        <li>變得不現實的目標會降低投入：當目標看起來遙不可及，努力與信心就會下降，一次又一次地沒達成，會損害動機。</li>
        <li>結果目標可能提高焦慮，使注意力收窄到結果上，而不是技能；在仍在學習的複雜任務中，困難的表現目標甚至會減慢學習。</li>
      </ul>
      <p>圖中（示意）掃過目標難度：表現隨難度上升，投入保持在高位，難度超過 ${M.GOAL.knee} 之後下降，此時投入崩潰。</p>
      <p><b>目標調整</b>解決了這個悖論的大部分問題：定期回顧目標，在生病、受傷或平台期後調低，進步很快後調高，焦慮很高時則轉向過程目標。靈活、有監測的目標，使運動員保持在困難但現實的區間內。</p>`,
    cam: { target: [ST.paradox, 5, 0], az: -6, el: 8, dist: 52 }, lit: 'perf', look: {}, scene: 'paradox',
    fig: "目標難度與投入",
  },
  {
    kicker: "C.5.2 · IB SEHS HL", title: "表象訓練", sub: "PETTLEP、內部與外部",
    body: `
      <p class="lede">表象是在頭腦中利用所有感官創造或重現一次經歷：看、聽、感受動作（動覺），甚至嗅覺。運動員用它來學習與演練技能、規劃策略、為比賽做準備、控制激醒與建立信心。</p>
      <p>它有效，一部分是因為想象一個動作會活化與做這個動作相同的許多腦區，從而強化運動程式，另一部分是通過它對信心與焦慮的影響。</p>
      <p><b>PETTLEP</b> 模型給出七條準則，使表象盡可能接近真實：</p>
      ${tbl(['', 'guideline'], M.PETTLEP.map(([n, is]) => [n, is]))}
      <p><b>視角（Perspective）</b>：<b>內部</b>表象是${M.VIEWS[0].is}；<b>外部</b>表象是${M.VIEWS[1].is}。圖中，視點從運動員的眼睛移到觀看者的位置。內部適合感受時機與動覺線索；外部適合檢查姿勢與形態（體操運動員的線條）。如果真實的套路用時 ${M.SHOT.real} s，想像中的也應如此（時機）。</p>`,
    cam: { target: [ST.imagery - 0.5, 5.5, 0], az: -6, el: 8, dist: 62 }, lit: 'eye', look: {}, scene: 'imagery',
    fig: "表象訓練",
  },
];

const fact = (t, ...facts) => ({ text: t, facts: () => facts });
export const PLATES = {
  eysenck: fact("艾森克的兩個人格維度。", ['across', "從內向到外向"], ['up', "從穩定到神經質"]),
  trait: fact("特質：球員通常所處的位置。", ['position', `${M.TRAIT[0]}, ${M.TRAIT[1]}`]),
  behavior: { text: "行為：特質被情境改變，B = f(P, E)。", facts: s => [['situation', M.SITUATIONS[M.cycle(s, 'traits', 3).k].name]] },
  ...Object.fromEntries(M.SITUATIONS.map((st, i) => [`sit${i}`, fact(`${st.name}：球員遇到的一種環境。`, ['shift', `${st.d[0]}, ${st.d[1]}`])])),
  hoop: fact("籃框：投籃的目標。", ['aim', "示範者與觀察者相同"]),
  model: fact("示範者的投籃：要模仿的行為。", ['model', "技術好、地位高、相似"]),
  observer: { text: "觀察者的嘗試。", facts: s => { const k = M.cycle(s, 'social', 4).k; return [['attempt', k + 1], ['error', `第一次的 ${f(100 * M.miss(k) / M.MISS0)}%`]]; } },
  ...Object.fromEntries(M.BANDURA.map(b => [b.key, fact(`${b.name}: ${b.is}.`, ['process', b.name])])),
  toughcurve: fact("一位心理堅韌的運動員：表現在壓力下保持穩定。", ["在最大壓力下", `${f(100 * M.toughPerf(M.TOUGH.hi, 1))}%`]),
  lesscurve: fact("一位不那麼堅強的運動員：表現逐漸下滑。", ["在最大壓力下", `${f(100 * M.toughPerf(M.TOUGH.lo, 1))}%`]),
  ...Object.fromEntries(M.FOURC.map((c, i) => [`c${i}`, fact(`${c.name}: ${c.is}.`, ["其中之一", "4C"])])),
  ...Object.fromEntries(M.PROPHECY.map(p => [p.key, fact(`${p.name}: ${p.is}.`, ['stage', p.name])])),
  loop: fact("循環：每一圈都在強化預期。", ["已顯示的圈數", M.PROPH.laps]),
  scores: fact("兩名運動員從同一起點出發。", ['start', M.PROPH.start], ["經過亨利氏環後", `${M.prophHi(M.PROPH.laps)} and ${M.prophLo(M.PROPH.laps)}`]),
  ...Object.fromEntries(M.CAUSES.map(c => [c.key, fact(`${c.name}：一種歸因。`, ['locus', c.locus], ['stability', c.stab], ['control', c.ctrl])])),
  event: { text: "一名運動員對結果的解釋。", facts: s => { const e = M.EVENTS[M.cycle(s, 'attrib', M.EVENTS.length).k]; return [['result', e.win ? 'win' : 'loss'], ['cause', M.CAUSES[e.cause].name]]; } },
  nach: fact("成就需求高。", ["Ms, Maf", `${M.NACH.ms}, ${M.NACH.maf}`], ["最強於", "Ps = 0.5"]),
  naf: fact("避免失敗的需求高。", ["Ms, Maf", `${M.NAF.ms}, ${M.NAF.maf}`], ["最不抗拒", "非常容易或非常困難的任務"]),
  times: fact("任務取向：她的用時。", ["通過……提高", `${M.GAIN} s`]),
  places: fact("自我取向：她的名次。", ["第一場比賽", M.RACES[0].place], ["最後一場比賽", M.RACES[M.RACES.length - 1].place]),
  ...Object.fromEntries(M.SDT.map((r, i) => [`reg${i}`, fact(`${r.name}調節：${r.is}。`, ['type', r.type])])),
  regmark: { text: "運動員的動機在連續譜上的位置。", facts: s => [['now', M.SDT[M.regIdx(M.regAt(M.U(s, 'sdt')))].name]] },
  needs: { text: "三種基本需要。", facts: s => M.NEEDS.map((n, i) => [n.toLowerCase(), `滿足 ${f(100 * M.needs(M.U(s, 'sdt'))[i])}%`]) },
  info: fact("被感受為資訊性的獎勵。", [`week ${lastW}`, f(M.cet(M.CET.info, lastW))]),
  ctrl: fact("被感受為控制性的獎勵。", [`week ${lastW}`, f(M.cet(M.CET.ctrl, lastW))]),
  reward: fact("獎勵被引入。", ['week', M.CET.reward]),
  slider: { text: "教練營造的氛圍。", facts: s => [['mastery', `${f(100 * M.climateAt(M.U(s, 'climate')))}%`]] },
  outcomes: { text: "運動員報告的內容（示意）。", facts: s => { const m = M.climateAt(M.U(s, 'climate')); return M.OUTCOMES.map(o => [o.name.toLowerCase(), f(M.outcome(o, m))]); } },
  cog: fact("認知焦慮：擔憂。", ['pattern', "前幾天水平高，緩慢上升"]),
  som: fact("軀體焦慮：身體的反應。", ['pattern', "在開賽前達到峰值，然後下降"]),
  conf: fact('Self-confidence.', ['here', 'steady']),
  today: { text: "今天。", facts: s => [["距比賽的天數", f(-M.dayAt(M.U(s, 'anxiety')), 1)]] },
  drive: fact("驅力理論：P = H × D。", ['example', `${M.DRIVE_EX.h} × ${M.DRIVE_EX.d} = ${f(DRIVE_P, 2)}`]),
  invu: { text: "所指任務的倒 U 形曲線。", facts: s => { const t = M.TASKS[M.cycle(s, 'arousal', M.TASKS.length).k]; return [['task', t.name], ['optimum', t.is.split(': ')[1]]]; } },
  performer: fact("運動員的激醒水平，時升時降。", ['best', "在最佳點"]),
  calm: fact("認知焦慮低：平緩的倒 U 形。", ['peak', "中等激醒"]),
  upper: fact("認知焦慮高。", ["在……崩潰", `arousal ${M.CAT.peak}`]),
  fall: fact("突變與回升之路。", ["在……下降", M.CAT.peak], ["在……恢復", M.CAT.back]),
  catperf: { text: "處於高認知焦慮下的運動員。", facts: s => [['arousal', f(M.catPath(M.U(s, 'catastrophe')).a, 2)]] },
  ...Object.fromEntries(M.ATHLETES.map((a, i) => [`ath${i}`, fact(`${a.name}：最佳功能區。`, ['zone', `${a.zone[0]}–${a.zone[1]}`])])),
  reading: { text: "賽前焦慮讀數。", facts: s => [['score', f(M.anxAt(M.U(s, 'izof')))]] },
  pivot: fact("運動員的評估。", ["壓力出現於", "要求超過資源時"]),
  beam: fact("要求和資源的平衡。", ['coping', "使其持平"]),
  demands: fact("感知到的要求。", ['here', M.DEMANDS.length]),
  resources: fact("感知到的資源與應對。", ['here', M.RESOURCES.length]),
  cellcp: fact("可控的壓力源，問題聚焦的應對。", ['fit', 'good']),
  cellce: fact("可控的壓力源，情緒聚焦的應對。", ['fit', 'poor']),
  cellup: fact("不可控的壓力源，問題聚焦的應對。", ['fit', 'poor']),
  cellue: fact("不可控的壓力源，情緒聚焦的應對。", ['fit', 'good']),
  stressor: { text: "一個壓力源。", facts: s => { const z = M.STRESSORS[M.cycle(s, 'match', M.STRESSORS.length).k]; return [['stressor', z.name], ['controllable', z.ctrl ? 'yes' : 'no']]; } },
  pace: fact("目標配速。", ["每圈", `${f(M.LAP_T, 1)} s`], ["每公里", M.mmss(M.KM_T)]),
  splits: fact("她的分圈用時（假設）。", ['laps', M.SPLITS.length]),
  ...Object.fromEntries(M.LEVELS.map((l, i) => [`lvl${i}`, fact(`${l.name}: ${l.is}.`, ['example', l.ex])])),
  unreal: fact("不現實的目標。", ['beyond', `difficulty ${M.GOAL.knee}`]),
  perf: fact("表現與目標難度的關係（示意）。", ["最佳於", `difficulty ${M.GOAL.knee}`]),
  commit: fact("對目標的投入。", ["在……之後下降", `difficulty ${M.GOAL.knee}`]),
  athlete: fact("想象罰球的運動員。", ['routine', `${M.SHOT.real} s`]),
  hoop2: fact("籃框。", ['imaged', "如同在真實場館裡"]),
  ball: fact("想像中的投籃。", ['speed', "實際時間"]),
  eye: { text: "表象的視角。", facts: s => [['now', M.VIEWS[M.U(s, 'imagery') < 0.5 ? 0 : 1].name]] },
  ...Object.fromEntries(M.PETTLEP.map(([n, is], i) => [`pl${i}`, fact(`${n}: ${is}.`, ['letter', n[0]])])),
};
