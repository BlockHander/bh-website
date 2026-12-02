// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, MY } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2), f3 = x => x.toFixed(3);
const n = M.POP.n, ph = "<i>p̂</i>";
const lic = g => M.ALL.filter(i => M.gradeOf(i) === g && M.LIC[i]).length;
const FRAME_LIC = M.FRAME.filter(i => M.LIC[i]).length;
const SHOWN = M.TRIPLES.slice(0, M.DIG.show), FIRST = SHOWN.filter(x => x.why === 'use').map(x => x.v);
const groups5 = M.DIGITS.slice(0, 3 * M.DIG.show).match(/.{1,5}/g);
const pad3 = v => String(v).padStart(3, '0');
const [SA, SB, SC] = M.STRIPS;
const R_LO = Math.min(...M.RDIFFS), R_HI = Math.max(...M.RDIFFS);
const CAF_FIRST = M.PAIR_ORDER.first;
const BL_D = M.BLOCK.drinkers, BL_N = M.BLOCK.n - M.BLOCK.drinkers;

export const PAGES = [
  {
    kicker: "第 3 章", title: "蒐集資料", sub: "樣本、實驗與偏誤",
    body: `
      <p class="lede">資料能告訴你什麼,取決於它們是怎麼蒐集的。好的樣本讓你能代表整個母體發言;好的實驗讓你能談因果關係。</p>
      <p>圖中是一所有 ${M.N} 名學生的學校,每人一顆球。深色的是有駕照的學生:共 ${M.COUNT} 人,比例為 ${M.P}。做調查的人不會知道這個數字,只能詢問一個樣本。</p>
      <p>電腦隨機抽出 ${n} 名學生(紅色),他們擁有駕照的比例 ${ph} 會落到點圖上。每個樣本的答案都不同,但這些答案會聚集在真實值附近。</p>
      <p>本章談的是如何取得可信的資料:如何選擇測量對象、樣本會在哪些地方出錯、如何設計實驗,以及每種研究能得出哪些結論。</p>`,
    cam: { target: [ST.pop, 0.6, 0], az: 0, el: 4, dist: 40 }, lit: 'sample', look: {}, scene: 'pop',
    fig: "抽樣調查一所學校",
  },
  {
    kicker: '3.1', title: "統計學簡介", sub: "我們蒐集的資料,說的是實話嗎?",
    body: `
      <p class="lede">資料會有變異。從同一個母體抽出的兩個隨機樣本,得到的答案並不相同,而統計學正是研究這種變異的學問。</p>
      <p>${M.KPOP} 個樣本(每個樣本大小為 ${n})所得到的 ${ph} 值,從 ${f2(M.PH_LO)} 到 ${f2(M.PH_HI)}。沒有任何一次做錯:這就是<b>抽樣變異</b>,也就是隨機樣本的機遇變異。這些值集中在 ${f3(M.PH_MEAN)} 附近,接近真實的 ${M.P},而它們的標準差是 ${f3(M.PH_SD)}。</p>
      <p>所以,單一樣本的答案只是估計值,並不是真相。在相信一個數字之前,先問它是怎麼得來的:</p>
      <table class="data">
        <tr><th>問題</th><th>為什麼重要</th></tr>
        <tr><td>測量的是誰?他們是怎麼被選出來的?</td><td>只有隨機樣本才能代表母體。</td></tr>
        <tr><td>有沒有施加處理?是誰決定誰接受處理?</td><td>只有隨機分派才能顯示因果關係。</td></tr>
        <tr><td>測量了什麼?問題是怎麼問的?</td><td>不論樣本如何選取,誘導式的問題或不良的測量都會造成誤導。</td></tr>
        <tr><td>單靠機遇就能解釋這個結果嗎?</td><td>變異永遠存在;一個規律必須大於機遇所能造成的程度。</td></tr>
      </table>
      <p>前兩個問題是本章的內容。最後一個則是本課程其餘的部分:結果是否大於隨機變異合理產生的程度。</p>`,
    cam: { target: [ST.pop, -2.7, 0], az: 0, el: 3, dist: 31 }, lit: 'dotplot', look: {}, scene: 'pop',
    fig: "每個樣本,答案都不同",
  },
  {
    kicker: '3.2', title: "研究規劃簡介", sub: "母體、樣本與普查",
    body: `
      <p class="lede"><b>母體</b>是你想了解的整個群體。<b>樣本</b>是你實際測量的那一部分。</p>
      <p>要明確說出母體:「這所學校的全部 ${M.N} 名學生」,而不是「青少年」。結論只能推及被抽樣的那個母體。</p>
      <p><b>普查</b>是測量母體中的每一個成員。對一所學校來說可以做到;對一個國家來說既緩慢又昂貴,有些問題甚至不可能做到(把每個燈泡都測試到壞掉,就沒有可賣的了)。選得好的樣本更便宜、更快,而且通常已經夠用。</p>
      <p><b>母數</b>是描述母體的數值;<b>統計量</b>則描述樣本,並用來估計母數:</p>
      <div class="eq">${tex(String.raw`p = \frac{${M.COUNT}}{${M.N}} = ${M.P} \qquad \hat{p} = \frac{${Math.round(M.PHATS[0] * n)}}{${n}} = ${f2(M.PHATS[0])}\ \text{(sample 1)}`)}</div>
      <p>母數通常未知且固定;統計量則是已知的,並且隨樣本不同而變動。比例是 <i>p</i> 和 ${ph};平均數是 μ 和 <i>x̄</i>。</p>
      <p><b>推論到母體。</b>只有當樣本是從該母體中隨機選出時,結果才能由樣本推廣到母體。隨手找來的人所提供的資料,只能描述那些人。</p>`,
    cam: { target: [ST.pop - 0.5, 4.9, 0], az: 0, el: 3, dist: 37 }, lit: 'population', look: {}, scene: 'pop',
    fig: "族群",
  },
  {
    kicker: '3.2', title: "觀察性研究與實驗", sub: "旁觀,或是動手介入",
    body: `
      <p class="lede"><b>觀察研究</b>記錄受試者原本的行為,不改變任何事。<b>實驗</b>則刻意施加<b>處理</b>,並測量反應。</p>
      <p>考試前喝咖啡有幫助嗎?同樣的 ${M.OBS.n} 名學生被分組兩次。深色的球代表睡了 8 小時以上。</p>
      <p><b>上圖:觀察研究。</b>學生自己選擇。疲倦的學生會去喝咖啡,所以咖啡組 12 人中有 ${M.OBS_COUNTS.obs[0]} 人休息充足,另一組 12 人中有 ${M.OBS_COUNTS.obs[1]} 人。如果兩組成績不同,是因為咖啡還是因為睡眠?我們無法分辨。</p>
      <p>睡眠是<b>干擾變數</b>:它與解釋變數(咖啡)有關聯,又會影響反應(成績),所以兩種效應無法分開。</p>
      <p><b>下圖:實驗。</b>由隨機洗牌決定,睡眠沒有發言權:休息充足的人數分別為 ${M.OBS_COUNTS.exp[0]} 和 ${M.OBS_COUNTS.exp[1]}。隨機分派傾向於使其他所有變數在各組之間達到平衡,不論是你知道的還是你不知道的。</p>
      <p>所以,觀察研究可以顯示<b>關聯</b>,但絕不能顯示因果關係。<b>回溯性</b>研究回頭查看過去的紀錄;<b>前瞻性</b>研究則向前追蹤受試者,邊進行邊記錄。抽樣調查也是觀察研究。</p>
      <p>整章的規則:要推論到母體,需要<b>隨機抽樣</b>;要得出因果結論,需要<b>隨機分派</b>。</p>`,
    cam: { target: [ST.obs, 0.0, 0], az: 0, el: 3, dist: 41 }, lit: 'obsStudy', look: {}, scene: 'obs',
    fig: "自行選擇,或隨機分派",
  },
  {
    kicker: '3.3', title: "隨機抽樣與資料蒐集", sub: "簡單隨機樣本",
    body: `
      <p class="lede">大小為 <i>n</i> 的<b>簡單隨機樣本</b>(SRS)的選取方式,是使母體中每一組 <i>n</i> 個個體,成為樣本的機會都相同。</p>
      <p><b>使用亂數表:</b></p>
      <p>1. <b>編號:</b>給每位學生一個不同的三位數編號,從 001 到 ${M.N}。<br>2. <b>讀取:</b>每次讀三個數字。<br>3. <b>跳過</b> 000、大於 ${M.N} 的數字和重複的數字,直到選出 ${n} 位學生。</p>
      <table class="data"><tr>${groups5.map(g => `<td>${g}</td>`).join('')}</tr></table>
      <table class="data">
        <tr><th>數字</th>${SHOWN.map(x => `<td>${x.t}</td>`).join('')}</tr>
        <tr><th></th>${SHOWN.map(x => `<td>${x.why === 'use' ? '✓' : x.why === 'repeat' ? 'rep.' : '–'}</td>`).join('')}</tr>
      </table>
      <p>最先選出的 ${FIRST.length} 位學生是 ${FIRST.map(pad3).join(', ')}。沿著亂數表繼續讀,${M.TRIPLES.length} 組三位數就能選出全部 ${n} 位。這個樣本中,${n} 人裡有 ${Math.round(M.SRS_PHAT * n)} 人有駕照:${ph} = ${f2(M.SRS_PHAT)}。</p>
      <p><b>使用亂數產生器:</b>產生 1 到 ${M.N} 的整數,忽略重複,直到有 ${n} 個。或者把每個名字寫在相同的紙條上,在帽子裡充分攪勻,抽出 ${n} 張。</p>
      <p>以人為對象的抽樣是<b>不放回</b>的:一旦被選中,學生就不能再被選。<b>放回</b>抽樣則把每個人放回去,所以可能被抽到兩次。</p>
      <p>在 SRS 中,每位學生被選中的機會是 <i>n</i>/<i>N</i> = ${n}/${M.N} = ${n / M.N}。不過,個體機會均等還不夠:下一頁的方法讓每位學生有相同的 ${n / M.N},但並非每一組 ${n} 人都有可能出現。</p>`,
    cam: { target: [ST.methods - 0.6, MY.srs + 0.7, 0], az: 0, el: 3, dist: 36 }, lit: 'srs', look: {}, scene: 'srs',
    fig: "簡單隨機樣本",
  },
  {
    kicker: '3.3', title: "分層、集群與系統抽樣", sub: "機率,一步一步來",
    body: `
      <p class="lede">其他隨機方法分階段運用機遇。每一種都可能比 SRS 更便宜,或更精確。</p>
      <p><b>分層隨機抽樣。</b>把母體分成由相似個體組成的群,即<b>層</b>;從每一層各抽一個 SRS,再合併起來。這裡的層是年級,每個年級 ${M.STRAT_N} 名學生。</p>
      <table class="data">
        <tr><th>年級</th>${M.POP.grades.map(g => `<td>${g}</td>`).join('')}</tr>
        <tr><th>有駕照</th>${M.POP.grades.map((_, g) => `<td>${M.PER} 中有 ${lic(g)}</td>`).join('')}</tr>
      </table>
      <p>層內的個體應該相似,層與層之間則應不同,就像這裡的各年級一樣。這樣每個年級都能在樣本中占有應有的份額,而且估計值在不同樣本間的變動,會比相同大小的 SRS 更小。這一次得到 ${ph} = ${f2(M.STRAT_PHAT)}。</p>
      <p><b>集群抽樣。</b>把母體分成群,通常依位置劃分(教室、街道、箱子):即<b>集群</b>。隨機選出幾個集群,並調查其中的每一個人。這裡是 ${M.POP.cols} 個輔導班中選出 ${M.CLUSTER.take} 個,共 ${M.CL_IDX.length} 名學生:${ph} = ${f3(M.CL_PHAT)}。當每個集群內部混合多樣,像母體的縮小版時,集群抽樣效果最好;它的好處在於成本,每個集群只需拜訪一次。</p>
      <p>不要混淆:分層抽樣是<b>從每一層取一部分</b>;集群抽樣是<b>從部分集群取全部</b>。</p>
      <p><b>系統隨機抽樣。</b>從名單中每隔 <i>k</i> 個取一個個體,起點在前 <i>k</i> 個中隨機選取。這裡 <i>k</i> = ${M.N}/${n} = ${M.SYS.k},起點是 ${M.SYS.start}:第 ${M.SYS_LABELS.slice(0, 3).join(', ')}、…、${M.SYS_LABELS.at(-1)} 位學生,得到 ${ph} = ${f2(M.SYS_PHAT)}。這種方法很快,除非名單每隔 <i>k</i> 個位置就重複某種規律,否則都沒問題。</p>`,
    cam: { target: [ST.methods, -3.3, 0], az: 0, el: 3, dist: 55 }, lit: 'strat', look: {}, scene: 'strat',
    fig: "分層、集群、每隔 10 個",
  },
  {
    kicker: '3.4', title: "抽樣可能出現的問題", sub: "偏誤的種類",
    body: `
      <p class="lede">如果抽樣方法系統性地偏向某些結果,它就是<b>有偏差的</b>:在許多樣本中,它的統計量總是朝同一個方向偏離母數。</p>
      <p>學校的入口網站只列出 10 到 12 年級,9 年級還沒有在名單上。實際用來抽樣的名單稱為<b>抽樣架構</b>,把母體的一部分排除在外就是<b>涵蓋不足</b>。在這份名單上,${M.FRAME.length} 人中有 ${FRAME_LIC} 人有駕照,即 ${f3(M.P_FRAME)},而全校是 ${M.P},所以從這份名單抽出的樣本會高估該比例。</p>
      <table class="data">
        <tr><th>偏差</th><th>如何發生</th></tr>
        <tr><td>涵蓋不足</td><td>母體中有些人較不可能(或無法)被選中</td></tr>
        <tr><td>自願回應</td><td>人們自己決定是否參與(網路投票、叩應節目);意見強烈、且常是負面的人回答得最多</td></tr>
        <tr><td>便利抽樣</td><td>選擇最容易接觸到的人:在學生停車場發放的問卷,找到的大多是開車的人</td></tr>
        <tr><td>未回應</td><td>被選中的人聯絡不上或不願回答,而他們與回答的人不同</td></tr>
        <tr><td>回應偏差</td><td>答案不真實:對尷尬的行為說謊、想討好訪問者、記錯</td></tr>
        <tr><td>問題措辭</td><td>誘導式或令人困惑的問題會左右答案:「你不同意……嗎?」</td></tr>
      </table>
      <p>未回應的問題在於被選中的人卻不回答;自願回應的問題則在於根本沒被選中的人卻自己回答了。</p>
      <p>考試時,要指出是哪一種偏差,說明它在這個情境中如何產生,並說明它把估計值推向哪個方向以及原因。</p>`,
    cam: { target: [ST.bias - 0.6, 7.0, 0], az: 0, el: 3, dist: 36 }, lit: 'frame', look: {}, scene: 'bias',
    fig: "遺漏了某些人的抽樣架構",
  },
  {
    kicker: '3.4', title: "偏誤與變異性", sub: "偏離目標,以及分散",
    body: `
      <p class="lede">偏誤與變異性是不同的缺陷。偏誤是方法的缺陷;抽樣變異性則是每個隨機樣本都會有的。</p>
      <p>每種方法各抽 Forty 個樣本,母體參數 <i>p</i> = ${M.P} 以藍色表示:</p>
      <table class="data">
        <tr><th>方法</th><th>${ph} 的平均數</th><th>${ph} 的標準差</th></tr>
        ${M.STRIPS.map(S => `<tr><td>${S.name}</td><td>${f3(S.m)}</td><td>${f3(S.s)}</td></tr>`).join('')}
      </table>
      <p><b>上:</b>以 <i>p</i> 為中心:無偏誤,但答案分散。<b>中</b>(紅色):從入口網站名單中抽樣,它們的中心接近 ${f2(SB.m)}。每個樣本都朝同一個方向偏離;這就是偏誤。<b>下:</b>樣本大小為 ${SC.n},以 <i>p</i> 為中心,離散程度不到樣本大小為 ${SA.n} 時的一半。</p>
      <p>較大的隨機樣本能降低變異性,但對偏誤沒有幫助:從入口網站名單中抽 ${SC.n} 名學生,中心一樣會接近 ${f3(M.P_FRAME)},只是更集中。消除偏誤的方法是更好的方法;降低變異性的方法是更大的樣本。</p>
      <p>常見的錯誤:「樣本太小,所以有偏誤」。小的隨機樣本是有變異性,不是有偏誤。</p>`,
    cam: { target: [ST.bias, -6.6, 0], az: 0, el: 3, dist: 41 }, lit: 'stripB', look: {}, scene: 'bias',
    fig: "有偏誤、有變異、兩者皆有、兩者皆無",
  },
  {
    kicker: '3.5', title: "實驗設計簡介", sub: "實驗單位、處理、因子與反應變數",
    body: `
      <p class="lede">實驗是刻意對受試對象施加某種處理,並測量他們的反應。</p>
      <p>咖啡因能加快反應速度嗎?${M.EXP.n} 位志願者各服下一顆藥丸,等待後,在燈亮時按下按鍵。</p>
      <table class="data">
        <tr><th>名詞</th><th>意義</th><th>本例</th></tr>
        <tr><td><b>實驗單位</b></td><td>接受處理的對象;人則稱為<b>受試者</b></td><td>這 ${M.EXP.n} 位志願者</td></tr>
        <tr><td><b>因子</b>(解釋變數)</td><td>實驗者所改變的條件</td><td>咖啡因</td></tr>
        <tr><td><b>水準</b></td><td>因子被設定的值</td><td>咖啡因藥丸、安慰劑</td></tr>
        <tr><td><b>處理</b></td><td>單位所接受的條件:每個因子各取一個水準</td><td>2 種處理</td></tr>
        <tr><td><b>反應變數</b></td><td>對每個單位所測量的結果</td><td>反應時間(ms)</td></tr>
      </table>
      <p>若有兩個因子,處理就是各水準的組合:咖啡因(有、無)與睡眠(4 h、8 h)會形成 2 × 2 = 4 種處理。</p>
      <p>志願者被隨機分成兩組,每組 ${M.EXP.n / 2} 人:這是<b>完全隨機設計</b>。<b>對照組</b>服用安慰劑,顯示沒有處理時會發生什麼。平均反應時間:咖啡因組 ${f1(M.MCAF)} ms,安慰劑組 ${f1(M.MPLA)} ms。</p>
      <p>這些志願者並不是任何母體的隨機樣本:實驗幾乎都是找願意參加的人。這會限制結果能推論的範圍(3.7)。</p>`,
    cam: { target: [ST.exp, 1.8, 0], az: 0, el: 3, dist: 37 }, lit: 'units', look: {}, scene: 'exp',
    fig: "咖啡因實驗",
  },
  {
    kicker: '3.5', title: "實驗設計的原則", sub: "比較、隨機分派、控制、重複",
    body: `
      <p class="lede">設計良好的實驗建立在四項原則上。</p>
      <p><b>1. 比較。</b>至少要有兩種處理,或一種處理加一個對照組。沒有未服用咖啡因的反應時間,服用後的反應時間就沒有意義。</p>
      <p><b>2. 隨機分派。</b>以機率決定各單位接受哪種處理。這能使影響反應的其他變數(睡眠、年齡、練習)在各組之間達到平衡,因此剩下的差異是來自處理或機率,而不是<b>干擾</b>。</p>
      <p><b>3. 控制。</b>讓每個單位的其他條件都相同:相同的時段、相同的螢幕、相同的說明。這樣能排除變異與干擾的來源。</p>
      <p><b>4. 重複。</b>每組要有足夠的單位,使組間因機率造成的差異趨於相互抵消。每組只有一位志願者,什麼結果都可能出現。</p>
      <p><b>安慰劑與盲法。</b>人們只要被處理就會有反應:這是<b>安慰劑效應</b>。<b>安慰劑</b>是看起來與真正處理相同的假處理,讓兩組有相同的期待。在<b>單盲</b>實驗中,受試者(或測量者)不知道誰接受哪種處理;在<b>雙盲</b>實驗中,兩者都不知道。</p>
      <p><b>描述隨機分派</b>(常見的考試題型):把志願者編號 1 到 ${M.EXP.n},將號碼寫在相同的紙條上,放進帽子裡混合後抽出 ${M.EXP.n / 2} 張;這些人服用咖啡因,其餘服用安慰劑。要說明如何做、用什麼做,以及誰接受哪種處理。</p>`,
    cam: { target: [ST.exp, 2.0, 0], az: 0, el: 3, dist: 36 }, lit: 'groups', look: {}, scene: 'exp',
    fig: "由洗牌決定分派",
  },
  {
    kicker: '3.6', title: "選擇實驗設計", sub: "完全隨機設計與隨機區集設計",
    body: `
      <p class="lede"><b>完全隨機設計</b>是把所有單位隨機分派到各處理。<b>隨機區集設計</b>則先把相似的單位分成<b>區集</b>,再在每個區集內隨機分派。</p>
      <p>習慣喝咖啡的人,對多一劑咖啡因可能幾乎沒有反應。若剛好大部分這類人都被分到咖啡因組,效果看起來就會比較小。因此依咖啡習慣分區集:</p>
      <table class="data">
        <tr><th>區集</th><th>單位數</th><th>咖啡因</th><th>安慰劑</th></tr>
        <tr><td>喝咖啡者</td><td>${BL_D}</td><td>${BL_D / 2}</td><td>${BL_D / 2}</td></tr>
        <tr><td>不喝咖啡者</td><td>${BL_N}</td><td>${BL_N / 2}</td><td>${BL_N / 2}</td></tr>
      </table>
      <p>每個區集都是一個小型的完全隨機實驗,處理在各區集內進行比較。由咖啡習慣造成的變異被排除在比較之外,因此對處理效果的估計更精確。</p>
      <p>要依你預期會影響反應的變數分區集。區集之於實驗,就如同分層之於抽樣:先把相似的單位分組,再在各組內運用機率。區集是在隨機分派之前就形成的,而且區集不是處理。</p>
      <p>「能控制的就控制,無法控制的就分區集,其餘的就隨機化。」</p>`,
    cam: { target: [ST.block, 1.5, 0], az: 0, el: 3, dist: 35 }, lit: 'blocks', look: {}, scene: 'block',
    fig: "先區集,再隨機化",
  },
  {
    kicker: '3.6', title: "配對設計", sub: "兩個一組的區集",
    body: `
      <p class="lede"><b>配對設計</b>是在成對且非常相似的單位上比較兩種處理,或讓同一個單位接受兩種處理。</p>
      <p>這裡 ${M.PAIRS.n} 位志願者各在不同日子測試兩次,每種藥丸各一次。以擲硬幣決定順序:${CAF_FIRST} 人先服咖啡因,${M.PAIRS.n - CAF_FIRST} 人先服安慰劑。人會因練習而變快,所以固定順序會使咖啡因的效果與練習的效果混在一起;隨機決定順序則能使兩者平衡。</p>
      <table class="data">
        <tr><th>志願者</th>${M.PAIR_DATA.map((_, j) => `<td>${j + 1}</td>`).join('')}</tr>
        <tr><th>咖啡因</th>${M.PAIR_DATA.map(p => `<td>${p.caf}</td>`).join('')}</tr>
        <tr><th>安慰劑</th>${M.PAIR_DATA.map(p => `<td>${p.pla}</td>`).join('')}</tr>
        <tr><th>差</th>${M.PAIR_DATA.map(p => `<td>${p.d}</td>`).join('')}</tr>
      </table>
      <p>分析使用的是<b>差值</b>,即安慰劑減去咖啡因,每位志願者一個:平均數 ${f1(M.PD_MEAN)} ms,標準差 ${f1(M.PD_SD)} ms。每位志願者都是自己的對照,因此人與人之間反應時間的巨大差異就被消除了。</p>
      <p>配對也可以是兩個高度相近的單位:雙胞胎、一塊田的兩半、分數相同的兩位學生。這時以擲硬幣決定這一對中誰接受哪種處理。</p>`,
    cam: { target: [ST.pairs, 2.2, 0], az: 0, el: 3, dist: 33 }, lit: 'subjects', look: {}, scene: 'pairs',
    fig: "每位志願者,測兩次",
  },
  {
    kicker: '3.7', title: "推論與實驗", sub: "差異是否具統計顯著性?",
    body: `
      <p class="lede">當處理組之間的差異大到無法合理地只用隨機分派的機率來解釋時,這個差異就具有<b>統計顯著性</b>。</p>
      <p>在咖啡因實驗中(3.5):</p>
      <div class="eq">${tex(String.raw`\bar{x}_{\text{placebo}} - \bar{x}_{\text{caffeine}} = ${f1(M.MPLA)} - ${f1(M.MCAF)} = ${f1(M.DIFF)}\ \text{ms}`)}</div>
      <p>即使咖啡因沒有作用,兩組各 ${M.EXP.n / 2} 人之間仍會有些微差異,取決於誰剛好被分到哪一組。差異有多大?假設每位志願者無論服哪種藥丸,反應時間都相同。把這 ${M.EXP.n} 個時間再隨機分成兩組,每組 ${M.EXP.n / 2} 個,並計算平均數的差。重複 ${M.RAND.R} 次。</p>
      <p>單靠機率產生的差異範圍從 ${f1(R_LO)} 到 ${f1(R_HI)} ms,中心接近 0;${M.RAND.R} 次中有 ${M.AS_BIG === 0 ? 'none' : M.AS_BIG} 次與 ${f1(M.DIFF)} ms 一樣大。因此這麼大的差異不太可能單靠機率發生:它具有統計顯著性,並提供了令人信服的證據,顯示咖啡因會縮短像這些志願者一樣的人的反應時間。</p>
      <p>顯著的意思是「不太可能只是機率」,而不是「很大」或「很重要」。而差異不顯著,也不表示處理沒有效果;可能只是研究規模太小,看不出來。</p>`,
    cam: { target: [ST.rand, 0.4, 0], az: 0, el: 3, dist: 34 }, lit: 'randDist', look: {}, scene: 'rand',
    fig: "單靠機遇會產生什麼結果",
  },
  {
    kicker: '3.7', title: "推論的範圍", sub: "研究設計讓你能下什麼結論",
    body: `      <p class="lede">隨機抽樣讓你能將結論推論到樣本所來自的母體。隨機分派讓你能下因果結論。兩者各司其職。</p>
      <table class="data">
        <tr><th></th><th>隨機分派</th><th>無隨機分派</th></tr>
        <tr><th>隨機抽樣</th><td>可推論母體的因果關係</td><td>只能推論母體的關聯性</td></tr>
        <tr><th>無隨機抽樣</th><td>可推論與受試者相似個體的因果關係</td><td>只能推論受試者的關聯性</td></tr>
      </table>
      <p><b>咖啡因實驗</b>(亮色):志願者,隨機分派。咖啡因使反應變快,但只適用於和這些志願者相似的人。</p>
      <p><b>駕照調查</b>:全校的簡單隨機樣本,不施加處理。樣本的比例可估計全校的比例;無法說明因果。</p>
      <p><b>讓學生自行選擇的咖啡研究</b>(3.2):兩者皆無。它只顯示這些學生之間的關聯性,而睡眠可能是原因。</p>
      <p>常見錯誤:認為對志願者進行的隨機化實驗適用於所有人;認為大型隨機調查可以得出因果。大樣本不能取代隨機分派,隨機分派也不能取代隨機抽樣。</p>`,
    cam: { target: [ST.scope + 0.2, 0.2, 0], az: 0, el: 3, dist: 40 }, lit: 'scopeAsg', look: {}, scene: 'scope',
    fig: "選取與分派",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const popNow = s => { const st = M.popAt(M.clk(s, 'pop')); return Math.min(st.k, M.KPOP - 1); };
const shown = (key, s) => M.shownOf(key, M.clk(s, key));
const scopeText = {
  scopeBoth: "隨機樣本,再隨機分派到各處理:最強的設計。顯著差異可顯示因果關係,且結論可推廣到被抽樣的母體。",
  scopeSel: "隨機樣本,不施加處理(調查)。結果可推論到母體,但只能顯示關聯性。",
  scopeAsg: "志願者,隨機分派:多數實驗屬此類。顯著差異可顯示因果關係,但只適用於與研究中相似的個體。",
  scopeNone: "志願者,依原有分組:沒有任何隨機。資料只描述這些受試者,且只顯示關聯性。",
};
export const PLATES = {
  population: { text: `全校每位學生,每人一顆球:母體。深色球代表有駕照。母數 p 是其比例:${M.COUNT}/${M.N}。`,
    facts: () => [['students', `${M.N}`], ["持有駕照", `${M.COUNT}`], ['p', `${M.P}`]] },
  sample: { text: `這份樣本中的 ${n} 位學生,有駕照者排在前面。每一組 ${n} 位學生被抽中的機會都相同。`,
    facts: s => { const k = popNow(s); return [['sample', `${k + 1}`], ["持有駕照", `${Math.round(M.PHATS[k] * n)} of ${n}`], ['p̂', f2(M.PHATS[k])]]; } },
  dotplot: { text: "每個樣本的 p̂ 各以一個點表示。它們因機會而散布在 p 周圍:抽樣變異。", facts: () => [['samples', `${M.KPOP}`], ["p̂ 的平均數", f3(M.PH_MEAN)], ["p̂ 的標準差", f3(M.PH_SD)]] },
  param: { text: "母數:全校有駕照的學生比例。是固定的,實際上未知。", facts: () => [['p', `${M.P}`]] },
  obsStudy: { text: "學生自行選擇。疲倦的人選了咖啡,所以睡眠與咖啡混在一起:這是干擾變數。", facts: () => [["睡眠充足,喝咖啡", `12 人中有 ${M.OBS_COUNTS.obs[0]} 人`], ["睡眠充足,不喝咖啡", `12 人中有 ${M.OBS_COUNTS.obs[1]} 人`]] },
  expStudy: { text: "由隨機洗牌決定。兩組的睡眠大致平衡,因此無法解釋兩組之間的差異。", facts: () => [["睡眠充足,喝咖啡", `12 人中有 ${M.OBS_COUNTS.exp[0]} 人`], ["睡眠充足,不喝咖啡", `12 人中有 ${M.OBS_COUNTS.exp[1]} 人`]] },
  srs: { text: `學生編號 001–${M.N},每次讀三位隨機數字來抽取,跳過重複及超出範圍的號碼。`, facts: s => [['chosen', `${M.SRS_IDX.slice(0, shown('srs', s)).length} of ${n}`], ['p̂', f2(M.SRS_PHAT)]] },
  strat: { text: `在每個年級內各取 ${M.STRAT_N} 人的簡單隨機樣本。各年級的駕照持有率差異很大,所以這樣的估計比簡單隨機樣本更穩定。`, facts: () => M.POP.grades.map((g, k) => [`grade ${g}`, `${M.STRAT_N} 人中有 ${M.STRAT[k].filter(i => M.LIC[i]).length} 人有駕照`]) },
  cluster: { text: `隨機抽出 ${M.CLUSTER.take} 個輔導小組,並取其中所有學生。每組各年級都有兩位學生,所以每組都是全校的縮影。`, facts: () => [['groups', M.CL_GROUPS.map(g => g + 1).join(', ')], ['students', `${M.CL_IDX.length}`], ['p̂', f3(M.CL_PHAT)]] },
  sys: { text: `從前 ${M.SYS.k} 位中隨機起點,然後名單上每隔 ${M.SYS.k} 位取一位學生。`, facts: () => [['start', `${M.SYS.start}`], ['k', `${M.SYS.k}`], ['p̂', f2(M.SYS_PHAT)]] },
  frame: { text: "抽樣所用的名單。名單中沒有 9 年級:涵蓋不足。他們永遠不可能被抽中,而且其中很少人會開車。", facts: () => [["在名單上", `${M.FRAME.length} of ${M.N}`], ["持有駕照的比例", f3(M.P_FRAME)], ["全校", `${M.P}`]] },
  stripA: { text: "從全校抽取 20 人的樣本:以 p 為中心(無偏),但分散。", facts: () => [["p̂ 的平均數", f3(SA.m)], ['SD', f3(SA.s)]] },
  stripB: { text: "從入口網站名單抽取 20 人的樣本:中心偏高。偏誤:每個樣本都以同樣方式偏離。", facts: () => [["p̂ 的平均數", f3(SB.m)], ['SD', f3(SB.s)], ["名單的比例", f3(M.P_FRAME)]] },
  stripC: { text: "從全校抽取 80 人的樣本:仍以 p 為中心,且較不分散。較大的隨機樣本能減少變異,不能減少偏誤。", facts: () => [["p̂ 的平均數", f3(SC.m)], ['SD', f3(SC.s)]] },
  biasParam: { text: "這些樣本想要命中的母數。", facts: () => [['p', `${M.P}`]] },
  units: { text: `實驗單位:${M.EXP.n} 位志願者。每人被隨機分派一種處理並接受測量。`, facts: () => [['subjects', `${M.EXP.n}`], ['caffeine', `${M.EXP.n / 2}`], ['placebo', `${M.EXP.n / 2}`]] },
  groups: { text: "以隨機洗牌形成的兩個處理組。安慰劑組是對照組。", facts: () => [['treatments', "咖啡因、安慰劑"], ["每組的單位數", `${M.EXP.n / 2}`]] },
  responses: { text: "每位志願者的反應變數(反應時間),依組別呈現;線表示各組平均數。", facts: () => [["咖啡因組平均數", `${f1(M.MCAF)} ms`], ["安慰劑組平均數", `${f1(M.MPLA)} ms`], ['difference', `${f1(M.DIFF)} ms`]] },
  blocks: { text: "先依喝咖啡的習慣將志願者分區集(深色:經常飲用者),再在各區集內隨機分組:左邊為咖啡因,右邊為安慰劑。", facts: () => [["喝咖啡的人", `${BL_D / 2} + ${BL_D / 2}`], ['non-drinkers', `${BL_N / 2} + ${BL_N / 2}`]] },
  subjects: { text: "每一欄是一位志願者,測試兩次。紅色:咖啡因,藍色:安慰劑。順序由擲硬幣決定。", facts: () => [["先給咖啡因", `${CAF_FIRST}`], ["先給安慰劑", `${M.PAIRS.n - CAF_FIRST}`]] },
  pdiffs: { text: "每位志願者的安慰劑時間減去咖啡因時間。多數為正:服用咖啡因較快。", facts: () => [["平均數差", `${f1(M.PD_MEAN)} ms`], ['SD', `${f1(M.PD_SD)} ms`]] },
  shuffle: { text: "24 個反應時間維持不變,重新隨機分成兩組各 12 人(紅色與藍色)。線表示兩組的平均數。", facts: s => { const st = M.randAt(M.clk(s, 'rand')); return [['reshuffle', st.held ? "依實際分派" : `${Math.min(st.k, M.RAND.R - 1) + 1}`]]; } },
  randDist: { text: "僅由機會造成的平均數差,每次重新洗牌一個點。中心接近 0。", facts: () => [['reshuffles', `${M.RAND.R}`], ['range', `${f1(R_LO)} 至 ${f1(R_HI)} ms`], ["與觀察值一樣大", `${M.AS_BIG}`]] },
  observed: { text: "實驗實際得到的差異。超過幾乎所有僅由機會產生的結果:具統計顯著性。", facts: () => [['observed', `${f1(M.DIFF)} ms`]] },
  ...Object.fromEntries(M.SCOPE.map(c => [c.key, { text: scopeText[c.key], facts: () => [["推論到母體", c.sel ? 'yes' : 'no'], ["因果關係", c.asg ? 'yes' : 'no']] }])),
};
