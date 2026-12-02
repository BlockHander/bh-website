// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const W = n => `<i>${work(n).title}</i>`;
const H = M.HENGE, P = M.PLAN, B = M.BEAKER, C = M.CONG, L = M.LASCAUX;

export const PAGES = [
  {
    kicker: "第 1 單元", title: "全球史前時期", sub: "西元前 30,000–500 年",
    body: `
      <p class="lede">人類在發明文字之前很久,就已經製作圖像。本單元的十一件指定作品來自每一個有人居住的大陸,跨越超過兩萬年,從納米比亞石板上的炭畫動物,到英格蘭的石圈,以及索羅門群島的一片陶器碎片。</p>
      <p>它們都沒有附帶書面說明。它們的意義,是根據出土的地點、使用的材料、製作的方式,以及後來的民族如何對待類似的東西重建出來的。這正是本單元的教訓:文字出現之前的藝術是證據,而它的詮釋會隨著證據改變。</p>
      <p>圖中以對數刻度讓時鐘向前推進(因此 25,500 BCE 和 1000 BCE 都有足夠的空間):每件作品在時鐘走到它的年代時,${red('red')},在其出土地點升起。</p>
      <table class="data">
        <tr><th>主題</th><th></th><th>作品</th></tr>
        <tr><td>1.1</td><td>文化對史前藝術的影響</td><td>1, 9, 10</td></tr>
        <tr><td>1.2</td><td>材料、過程與技法</td><td>3, 4, 5, 6, 7, 11</td></tr>
        <tr><td>1.3</td><td>理論與詮釋</td><td>2, 8</td></tr>
      </table>
      <p>這些時期以石器命名:<b>舊石器時代</b>(Paleolithic)、<b>中石器時代</b>(Mesolithic)與<b>新石器時代</b>(Neolithic:農耕、畜牧、定居村落、陶器與磨製石器)。第 1 單元約佔選擇題部分的 ${M.UNIT.share}。</p>`,
    cam: { target: [ST.map, 0, 1.2], az: 0, el: 66, dist: 74 }, lit: 'w8', look: {}, scene: 'map',
    fig: "十一件作品,四塊大陸",
  },
  {
    kicker: '1.1', title: "阿波羅 11 號石板", sub: "最古老的指定作品,畫在可攜帶的石板上",
    body: `
      ${plate(1)}
      <p class="lede">1969 年,考古學家沃爾夫岡・埃里希・溫特正在發掘納米比亞南部匈山的一處岩棚,而阿波羅 11 號太空人剛好登陸月球;他便以這次任務為洞穴命名。</p>
      <p>在洞穴地面深處,他發現了 ${M.SLABS} 塊石板,上面以木炭、赭石和白色畫著動物。同一地層的木炭和鴕鳥蛋殼測得的放射性碳年代為 ${M.STRATA[2].bp}:這些是非洲最古老的具象圖像之一。其中一塊畫著一隻貓科動物般的動物,後腿可能是人腿,或許是一個<b>獸人合體像</b>(therianthrope),半獸半人,這種形象在薩滿文化的藝術中一再出現。</p>
      <p>這些石板是<b>可攜帶的</b>,畫在帶進洞穴的石頭上,而不是畫在洞壁上。圖中沿著地面向下挖一條探溝:${red('red')} 含有石板的地層,石板被一塊塊取出。其上下的地層是示意圖;石板所在的地層與年代是溫特的結果。</p>
      <p>考試重點:最早的藝術遍及全世界,並且共同關注自然世界,尤其是動物,以及人類在其中的位置。</p>`,
    cam: { target: [ST.strata + 1.2, -0.9, 0], az: -14, el: 16, dist: 26 }, lit: 'slabs', look: {}, scene: 'strata',
    fig: "向下挖到石板",
  },
  {
    kicker: '1.1', title: "安布姆石", sub: "來自新幾內亞高地的一件石製生物",
    body: `
      ${plate(9)}
      <p class="lede">一件小型雕像,高約 ${M.AMBUM.cm} 公分,由堅硬的石頭硬砂岩磨製而成:長鼻吻的動物頭部配上駝起的身體,手臂交疊在胸前。</p>
      <p>它發現於巴布亞紐幾內亞恩加高地的安布姆山谷,年代約為 1500 BCE。它所表現的是什麼並不確定:可能是針鼴(高地居民獵捕並珍視的一種多刺食蟻獸)、鳥類或動物的胚胎,也可能是祖靈。它的底部可能曾作為搗碎食物的杵,而在數個世紀後發現它的恩加人,把這類石頭放在儀式屋裡,視為具有力量的物件。</p>
      <p>它展現了本單元強調的兩點:太平洋最早的藝術,隨著在海平面較低時、經由陸橋和短程航行抵達新幾內亞的民族而來;而實用的物件與儀式的物件並不一定是分開的。</p>
      <p>圖中在底座上轉動它;${red('red')},吻部。</p>`,
    cam: { target: [ST.ambum, 1.2, 0], az: 20, el: 12, dist: 9 }, lit: 'ambum', look: {}, scene: 'ambum',
    fig: "安布姆石",
  },
  {
    kicker: '1.1', title: "特拉蒂爾科女性小塑像", sub: "一尊有兩張臉的人像,出自一處村落墓葬",
    body: `
      ${plate(10)}
      <p class="lede">特拉蒂爾科是墨西哥谷地的一處農耕村落,如今位於墨西哥城之下。它的墓葬中有數百件小型陶土塑像,大多是女性,臀部和大腿寬大,手臂小,髮型繁複。</p>
      <p>這一件有<b>兩張臉、三隻眼睛</b>共用一顆頭。這些塑像以這樣誇張的方式表現女性,暗示著生育力;其中有些是雙重的或戴著面具,暗示超越日常的事物:二元性、轉化、超自然。CED 將這些特徵與<b>薩滿教</b>連結,這是一種靈魂旅行的宗教,最早的美洲人可能從亞洲帶來。</p>
      <p>這些塑像是手工捏製,不是用模具,並與死者一同埋葬,死者中有婦女和兒童:它們屬於本單元所提到的定居與埋葬的文化實踐。</p>
      <p>圖中:一尊具有特拉蒂爾科比例的紙製人像,它的 ${red("第二張臉")} 以紅色表示。</p>`,
    cam: { target: [ST.tlatilco, 1.2, 0], az: 16, el: 10, dist: 8 }, lit: 'tlatilco', look: {}, scene: 'tlatilco',
    fig: "兩張臉,寬闊的臀部",
  },
  {
    kicker: '1.2', title: "駱駝科動物的薦骨", sub: "一塊本來就像動物的骨頭",
    body: `
      ${plate(3)}
      <p class="lede">1870 年發現於墨西哥城北方的特基斯基亞克,這是一隻已滅絕的駱駝科動物(美洲駝的近親)的薦骨(脊椎底部的三角形骨頭),年代為 14,000–7000 BCE。</p>
      <p>它的形狀本身就讓人聯想到狗或土狼的頭。雕刻者只添加了一點東西:在尖端鑽出鼻孔的洞,以及讓五官更鮮明的線條。這件作品的重點是選擇一種暗示著某個圖像的材料,並完成大自然已經開始的部分,CED 指出這是早期美洲藝術的一個慣常做法(「讓動物圖像順應所選材料的天然輪廓」)。</p>
      <p>這塊骨頭的名字也許也有意義:<i>os sacrum</i>,拉丁文的「神聖之骨」,這個名稱是歐洲解剖學家取的,不是雕刻者。骨盆孕育新生命,有些學者把這件雕刻解讀為與重生有關;這種解讀只是一個假說。</p>
      <p>圖中:這塊骨頭,以及 ${red("以紅色")} 雕刻者做出的少數幾道記號,一個接一個地出現。</p>`,
    cam: { target: [ST.sacrum, 0.6, 0.2], az: -20, el: 30, dist: 9 }, lit: 'sacrum', look: {}, scene: 'sacrum',
    fig: "一塊骨頭,被完成為一顆頭",
  },
  {
    kicker: '1.2', title: "奔跑的有角女子", sub: "來自綠色撒哈拉的岩畫",
    body: `
      ${plate(4)}
      <p class="lede">阿爾及利亞東南部的塔西利・納傑爾高原,在其岩棚上有數千幅繪畫與刻畫。這一幅年代為 6000–4000 BCE,畫著一位奔跑的女子,頭上有角,身體布滿點狀的顏料或疤痕,手臂和腿上飄著流蘇。</p>
      <p>在它被繪製的時代,撒哈拉是草原,有湖泊、牛群和放牧的人:<b>非洲濕潤期</b>大約從 ${-M.SAHARA.wet[0]} 持續到 ${-M.SAHARA.wet[1]} BCE。濕潤期結束後,這個地區變成沙漠,而這些繪畫記錄了這一變遷:先是野生動物與獵人,後來是牛群,再後來是馬和駱駝。</p>
      <p>她頭上的角可能是頭飾,身上的點是身體彩繪;這個人物常被解讀為女神或儀式中的舞者,也許與農業有關。顏料是用赭石和其他礦物研磨,再與黏合劑混合(有人認為是牛奶、蛋或植物汁液)。</p>
      <p>圖中:${red('red')} 岩棚牆上奔跑的人像,一步接著一步;${"<span style=\"color:var(--blue)\">藍色</span>"} 綠色撒哈拉的水,隨著時鐘從 ${M.fmtYear(M.SAHARA.from)} 走到 ${M.fmtYear(M.SAHARA.to)} 而逐漸乾涸。</p>`,
    cam: { target: [ST.tassili, 1.7, 0], az: 8, el: 12, dist: 13 }, lit: 'runner', look: {}, scene: 'tassili',
    fig: "一位奔跑者,以及逐漸乾涸的撒哈拉",
  },
  {
    kicker: '1.2', title: "野山羊紋杯", sub: "蘇薩墓地出土的彩繪陶器",
    body: `
      ${plate(5)}
      <p class="lede">一只高 ${B.h} 公分的細高薄壁杯,約 4200–3500 BCE 製於伊朗西南部的蘇薩,並埋在當地的墓地中。</p>
      <p>它的彩繪以水平的<b>分層帶</b>(registers)組織。最上面是一排長頸涉禽的飾帶;下面是一條伸展身體的狗(有時被解讀為奔跑,有時被解讀為躺臥);而占據大部分杯身的是一隻<b>野山羊</b>(ibex,一種野生山羊),彎曲的羊角膨大成兩個大圓圈,圈住一個幾何圖案。動物被簡化成幾個幾何形狀,而這些形狀適合杯子的形態:抽象服務於曲面。</p>
      <p>伊朗從八千紀 BCE 就生產陶器;在四千紀,<b>製陶輪</b>(或慢速轉盤)普及,器皿的形狀變得更精緻。這只杯子是否在輪上拉坯成形尚有爭論,但它的薄壁與均勻的輪廓顯示出熟練陶工的掌控。這類陶器放入墓葬,顯示身分地位與對死後生命的信仰。</p>
      <p>圖中轉動杯子:${red('red')} 野山羊分層帶,${"<span style=\"color:var(--blue)\">藍色</span>"} 它上方的狗和鳥。</p>`,
    cam: { target: [ST.beaker, 1.9, 0], az: 0, el: 10, dist: 13 }, lit: 'ibex', look: {}, scene: 'beaker',
    fig: "轉動杯子上的分層帶",
  },
  {
    kicker: '1.2', title: "擬人石碑", sub: "一塊立石成了一個人",
    body: `
      ${plate(6)}
      <p class="lede">一塊來自阿拉伯半島的砂岩板,四千紀 BCE,以淺浮雕雕刻,剛好夠讓它成為一個人:一張臉、肩上的一條雙股繩、一條腰帶,以及腰間的一把<b>雙刃匕首</b>。</p>
      <p><b>石碑</b>(stele)是豎立的石板,上面刻有圖像或文字。<i>擬人的</i>(anthropomorphic)意思是「呈人形的」。CED 把它列為「來自沙烏地阿拉伯與葉門的令人印象深刻的喪葬石碑」之一:這類石頭可能立在墓地或聖地,標記亡者,或許也象徵亡者。</p>
      <p>五官被簡化,平貼在石板上;石頭仍然是石頭。匕首和腰帶說明了身分(一件武器,也許是戰士),而繩子可能是等級或服飾的標誌。</p>
      <p>圖中:石板與它凸起的形狀,${red('red')} 匕首。</p>`,
    cam: { target: [ST.stele, 1.75, 0], az: 14, el: 8, dist: 13 }, lit: 'stele', look: {}, scene: 'stele',
    fig: "一塊有腰帶和匕首的石頭",
  },
  {
    kicker: '1.2', title: "玉琮", sub: "外方內圓:中國良渚",
    body: `
      ${plate(7)}
      <p class="lede">長江三角洲的良渚文化,3300–2200 BCE,以玉器陪葬其菁英:玉璧(<i>bi</i>)、斧,以及<b>琮</b>(cong),外方內圓的管。</p>
      <p>玉(這裡是軟玉)在莫氏硬度表上約為 ${C.mohsJade},比鐵(約 ${C.mohsIron})更硬:無法用金屬雕刻,更不用說用石頭。它是靠<b>研磨</b>加工的,以繩子或刀片帶著濕沙來鋸切,再磨光、鑽孔,這個緩慢的過程使每一件玉器都成為勞力與價值的展示。孔是從兩端往中間鑽的。</p>
      <p>琮的角上有程式化的臉、眼睛和嘴,可能是神或靈的面具,一層一層重複出現。後來的中國文獻稱圓形的<i>璧</i>象徵天,方形象徵地;把外方內圓的琮解讀為連結天與地,是來自晚得多的文獻的詮釋,而非來自良渚本身。</p>
      <p>這是中國五千年玉器傳統的開端。圖中:${red('red')} 圓孔,${"<span style=\"color:var(--blue)\">藍色</span>"} 一條繩子鋸著一個角。</p>`,
    cam: { target: [ST.cong, 1.6, 0], az: -24, el: 20, dist: 14 }, lit: 'bore', look: {}, scene: 'cong',
    fig: "內圓外方",
  },
  {
    kicker: '1.2', title: "陶土碎片,拉皮塔", sub: "最早航向遠太平洋的航海者的陶器",
    body: `
      ${plate(11)}
      <p class="lede">一片來自索羅門群島礁島群的燒製陶片，約西元前 1000 年，燒製前壓印並刻劃了紋樣。</p>
      <p>拉匹塔陶工用<b>齒狀壓印</b>裝飾器皿：用帶齒的工具壓入濕黏土，壓出一排排細小的點，有的地方還組成風格化的人臉。這個名稱來自 1952 年發掘的新喀里多尼亞的一處遺址。這些陶器標誌著一次遷徙：約西元前 ${-M.LAPITA[0].y} 年，拉匹塔人從俾斯麥群島出發，乘舷外浮架獨木舟向東，駛向無人到達過的島嶼，約西元前 ${-M.LAP.to} 年遠至斐濟、東加和薩摩亞，航程約 ${M.lapKm.toLocaleString('en-US')} 公里。他們是玻里尼西亞人的祖先。</p>
      <p>CED 指出了這些圖案的延續：同樣的幾何紋樣在這一地區的刺青、樹皮布（tapa）和雕刻中一直沿用至今。</p>
      <p>圖中：在各座島嶼上首次出現拉匹塔陶器的年份，島嶼被點亮 ${red('red')}（年代為大致推定），旁邊是放大的陶片，上面壓印的點組成條帶和一張臉。</p>`,
    cam: { target: [ST.lapita, 0, 1.4], az: 0, el: 58, dist: 38 }, lit: 'lapita', look: {}, scene: 'lapita',
    fig: "拉皮塔,一座島接一座島",
  },
  {
    kicker: '1.3', title: "拉斯科的公牛大廳", sub: "黑暗中的繪畫,以及它們的用途",
    body: `
      ${plate(2)}
      <p class="lede">${L.found} 年,四名青少年在法國多爾多涅發現了拉斯科洞穴。它的第一個洞室<b>公牛大廳</b>,畫滿了原牛(野牛,最大的一頭約長 ${L.bull} 公尺)、馬和鹿,年代為 15,000–13,000 BCE。</p>
      <p>動物相互重疊,朝各個方向奔跑,沒有地平線。許多動物以<b>扭轉透視</b>表現:身體是側面,角則轉向觀者,每個部分都從最容易辨認的一側來畫。畫家使用礦物顏料(赭石畫紅色與黃色,錳與木炭畫黑色),用墊子、刷子或吹噴的方式上色,在燃燒動物脂肪的石燈光線下作畫。輪廓順著岩壁的凸起走。</p>
      <p>它們有什麼用途?人們並不住在洞穴深處,所以這些畫是為了別的目的而作。詮釋隨著證據而改變:<b>狩獵巫術</b>(亨利・布勒伊的說法,為了讓狩獵成功),但所畫的動物並不主要是骨骸顯示被吃掉的那些(馴鹿);符號系統以及雄性與雌性的配對(安德烈・勒魯瓦-古漢);<b>薩滿教</b>,洞穴作為通往靈界的通道,這建立在與現存狩獵採集者的民族誌類比之上(大衛・劉易斯-威廉斯)。沒有一種得到證實。</p>
      <p>參觀者的呼吸與燈光損害了這些畫,洞穴在 ${L.closed} 年對公眾關閉;如今人們參觀的是複製品。圖中帶著一盞燈走進去;${red('frieze')} 在燈光經過時從黑暗中浮現。</p>`,
    cam: { target: [ST.lascaux, 1.8, -1.0], az: 6, el: 10, dist: 25 }, lit: 'frieze', look: {}, scene: 'lascaux',
    fig: "公牛大廳裡的一盞燈",
  },
  {
    kicker: '1.3', title: "巨石陣", sub: "與太陽對齊的石圈",
    body: `
      ${plate(8)}
      <p class="lede">在索爾茲伯里平原上歷時一千多年建造並重建,依 CED 的年代為 c. 2500–1600 BCE:一圈立石,位於環形溝渠與土堤之中。</p>
      <ul>
        <li><b>砂岩巨石圈</b>(sarsen circle),寬約 ${H.d} 公尺:${H.sarsens} 根當地砂岩(sarsen,取自北方約 ${H.sarsenKm} 公里處的西森林)立柱,承載著一圈橫樑。</li>
        <li>內部是<b>由 ${H.trilithons} 座三石塔(trilithon)組成的馬蹄形</b>,每座由兩根立柱和一根橫樑組成,最高的在後方。</li>
        <li>較小的<b>青石</b>(bluestone),從約 ${H.bluestoneKm} 公里外的威爾斯普雷塞利山拖運或以筏運來。</li>
      </ul>
      <p>這是<b>柱樑式</b>(post-and-lintel)結構,而建造者像木匠接合木頭那樣接合石頭:<b>榫卯</b>接合把橫樑鎖在立柱上,企口接合把橫樑彼此鎖住。</p>
      <p>它的軸線指向<b>仲夏日出</b>(約為北偏東 ${H.axis}°),經過腳跟石,另一個方向則指向仲冬日落:如 CED 所說,是對天文週期的覺察。它是曆法、太陽神殿、墓地(裡面放有火葬墓)、還是療癒之地(青石被認為能治病)?放射性碳定年、對石材來源的研究,以及對附近杜靈頓牆(一處巨大的木圈與村落,也許是建造者的家)的研究,不斷改變答案。</p>
      <p>圖中模擬一整年:太陽的升起點沿著地平線移動,仲夏時與 ${red('axis')} 對齊。</p>`,
    cam: { target: [ST.henge + 6, 0, 0.3], az: 0, el: 58, dist: 66 }, lit: 'sun', look: {}, scene: 'henge',
    fig: "軸線上的仲夏日出",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).place, work(n).culture].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  ...Object.fromEntries(M.STRATA.map((L, i) => [`layer${i}`, { text: `${L.name}: ${L.bp}.${L.slabs ? " 此地層中木炭與鴕鳥蛋殼的放射性碳年代(溫特 1976)。" : " 發掘的示意圖,不是實測剖面。"}`, facts: () => [['age', L.bp]] }])),
  slabs: { text: `${M.SLABS} 塊彩繪石板:以木炭、赭石和白色畫成的動物,畫在帶進洞穴的石頭上。現藏於溫荷克的納米比亞國家博物館。`, facts: () => [['found', "1969(溫特)"], ['dated', M.STRATA[2].bp]] },
  ambum: { text: "安布姆石:硬砂岩,磨成有長吻、雙臂交疊的生物。針鼴、胚胎、祖靈:它的意義並不確定。", facts: () => [['height', `約 ${M.AMBUM.cm} cm`], ['date', work(9).date]] },
  snout: { text: "口鼻部：又長又呈管狀，從圓頂的頭部向下彎。它讓人聯想到針鼴的口鼻、鳥喙或蜷曲的胚胎；沒有人知道原意是哪一個。", facts: () => [['height', `約 ${M.AMBUM.cm} cm`]] },
  faces: { text: "一個頭，兩張並排的臉：兩個鼻子、兩張嘴和三隻眼睛，中間那隻是共用的。可解讀為二元性或轉化，屬於薩滿宗教的一部分。", facts: () => [['faces', '2'], ['eyes', '3']] },
  tlatilco: { text: "一尊特拉蒂爾科塑像:手工捏製的陶土,臀部寬大,手臂小,頭有兩張臉和三隻眼睛。與死者一同埋葬。", facts: () => [['date', work(10).date], ['medium', work(10).medium]] },
  sacrum: { text: "一隻已滅絕駱駝科動物的薦骨,尖端雕出鼻孔,使這塊骨頭看起來像犬類的頭。", facts: () => [['found', "1870,特基斯基亞克"], ['date', work(3).date]] },
  water: { text: `綠色的撒哈拉:非洲濕潤期,約 ${-M.SAHARA.wet[0]}–${-M.SAHARA.wet[1]} BCE 間的湖泊與草原,之後逐漸乾涸。`, facts: s => [['year', M.fmtYear(M.saharaYear(M.U(s, 'tassili')))]] },
  runner: { text: "奔跑的有角女子:有角、身體布滿點、手臂與腿有流蘇,正在跨步。塔西利・納傑爾岩石上的顏料。", facts: () => [['date', work(4).date], ['medium', work(4).medium]] },
  beaker: { text: `飾有野山羊圖案的杯子,出自蘇薩墓地:薄壁彩繪陶土,高 ${B.h} 公分、寬 ${B.d} 公分。`, facts: () => [['height', `${B.h} cm`], ['date', work(5).date]] },
  ...Object.fromEntries(M.REGISTERS.map(r => [r.key, { text: `${r.name}:杯子上的一層彩繪分層帶,動物被簡化成環繞杯身的幾何形狀。`, facts: () => [['register', r.name]] }])),
  stele: { text: "擬人石碑:一塊砂岩板,以淺浮雕雕出一張臉、一條雙股繩、一條腰帶和一把雙刃匕首。", facts: () => [['date', work(6).date], ['medium', work(6).medium]] },
  cong: { text: `玉琮：${C.tiers} 節，外方內圓，四角有面孔，圓孔從兩端鑽通。`, facts: () => [['date', work(7).date], ['culture', "良渚"]] },
  bore: { text: "圓孔,以管子或鑽具與濕沙從兩端鑽成。內圓外方:後來的文獻將圓與天、方與地連結。", facts: () => [['drilled', "從兩端"]] },
  saw: { text: `研磨:玉(莫氏硬度 ${C.mohsJade})比鐵(${C.mohsIron})硬,所以是用研磨砂鋸切和磨光,而不是雕刻。`, facts: () => [['jade', `莫氏硬度 ${C.mohsJade}`], ['iron', `莫氏硬度 ${C.mohsIron}`]] },
  lapita: { text: `拉皮塔陶器向東傳播,一座島接一座島,從俾斯麥群島(約 ${-M.LAPITA[0].y} BCE)到薩摩亞(約 ${-M.LAP.to} BCE)。年代為大約數字。`, facts: s => { const y = M.lapYear(M.U(s, 'lapita')), r = M.LAPITA.filter(p => p.y <= y); return [['year', M.fmtYear(y)], ['latest', r.length ? r.sort((a, b) => b.y - a.y)[0].name : '—']]; } },
  shard: { text: `${work(11).title}，礁島群：一塊罐壁的一部分，燒製前用齒狀壓印裝飾，用帶齒的工具壓出一排排的點，在這裡組成條帶和一張風格化的臉。`, facts: () => [['date', work(11).date], ['technique', "齒狀壓印"]] },
  frieze: { text: `公牛大廳:牆壁與天花板上相互重疊的原牛、馬和鹿,最大的公牛約長 ${L.bull} 公尺。`, facts: () => [['found', `${L.found}`], ['closed', `${L.closed}`]] },
  lamp: { text: "一盞石燈:一塊中空的石頭,盛著動物脂肪和燈芯。畫家就在它的光線下於洞穴深處作畫。", facts: () => [['fuel', "動物脂肪"]] },
  circle: { text: `砂岩巨石圈:寬約 ${H.d} 公尺,${H.sarsens} 根立柱和一圈連續的橫樑,以榫卯和企口接合鎖住。`, facts: () => [['diameter', `約 ${H.d} m`], ["砂岩巨石來自", `約${H.sarsenKm}公里`]] },
  trilithons: { text: `${H.trilithons} 座三石塔,排成朝向仲夏日出開口的馬蹄形,最高的在封閉的一端。`, facts: () => [['trilithons', `${H.trilithons}`]] },
  earthwork: { text: `土方工程，這座紀念物的第一期：一道環形壕溝，內側有一圈土堤，直徑約 ${2 * P.ditchR} 公尺，朝東北方向敞開，土堤內有 ${P.aubrey} 個奧布里坑，還有林蔭道，兩道相距約 ${P.avenue} 公尺的土堤沿軸線向外延伸。`, facts: () => [['enclosure', `直徑約 ${2 * P.ditchR} 公尺`], ["踵石", `向外約 ${P.heel} 公尺`]] },
  bluestones: { text: `青石，較小的石頭，從約 ${H.bluestoneKm} 公里外的威爾斯普雷塞利山運來：在砂岩圈內形成一個圓圈，在三石塔門內形成一個馬蹄形。`, facts: () => [['from', `約${H.bluestoneKm}公里`], ['height', `約 ${P.blueH} m`]] },
  heel: { text: "腳跟石,在圓圈之外的軸線上:從中心看,仲夏的太陽在它附近升起。", facts: () => [['on', "夏至軸線"]] },
  sun: { text: `一年之中的日出:其方位角在北偏東約 130°(仲冬)與約 ${H.axis}°(仲夏)之間擺動。`, facts: s => { const u = M.U(s, 'henge'); return [['month', M.monthOf(u)], ["日出方位", `${Math.round(M.sunBearing(u))}°`]]; } },
};
