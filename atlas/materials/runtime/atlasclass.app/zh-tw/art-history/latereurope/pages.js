// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { CAM } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
// a work page's figure: its scene, its camera, its lit assembly (the scene's red one)
const S = (n, lit) => ({ scene: M.SCENE[n], cam: CAM[M.SCENE[n]], lit: lit || M.SCENE[n], look: {} });

export const PAGES = [
  {
    kicker: "第 4 單元", title: "後期歐洲與美洲", sub: "西元 1750–1980 年",
    body: `
      <p class="lede">從啟蒙運動到後現代主義:${M.UNIT.works} 件必考作品,是這門課最大的單元,誕生於兩個世紀的革命、工業、城市、移民與世界大戰之中。</p>
      <p>科學探究與對進步的信念搭好了舞台;<b>浪漫主義</b>則以情感、自然與對工業的批判來回應。藝術家扮演了新的角色,風格增生成一整排的「主義」,其中最大膽的創作者被稱為<b>前衛派</b>。沙龍展,接著是商業畫廊與美術館,取代教會與宮廷成為藝術的觀眾,藝術成了商品。新材料(鋼骨架、鋼筋混凝土)與新媒材(石版畫、攝影、絲網印刷)改變了藝術能夠成為的樣子。</p>
      <table class="data">
        <tr><th>主題</th><th></th><th>作品</th></tr>
        ${M.TOPICS.map(T => `<tr><td>${T.t}</td><td>${T.name}</td><td>${T.works.join(', ')}</td></tr>`).join('')}
      </table>
      <p>作品 ${123}(高更)沒有列在任何主題之下;它和其他後印象派作品一起放在 4.1。第 4 單元約占選擇題部分的 ${M.UNIT.share}。</p>
      <p>圖中的時鐘從 ${M.TL.from} 走到 ${M.TL.to}:每件作品在它的年份升起,${red('red')},每個主題一列,時鐘走到時,上方會出現各個藝術運動。</p>`,
    cam: CAM.cover, lit: 't1', look: {}, scene: 'cover',
    fig: "五十四件作品,1750–1980",
  },
  // ---------- 4.1 ----------
  {
    kicker: '4.1', title: "胡安娜·伊內斯·德·拉·克魯斯修女肖像", sub: "米格爾·卡夫雷拉:新西班牙的修女學者", ...S(99),
    body: `
      ${plate(99)}
      <p class="lede">胡安娜修女(卒於 ${M.SORJUANA.died} 年)是墨西哥城的聖哲羅姆會修女,也是詩人、劇作家與學者,是西班牙殖民地美洲最負盛名的作家。卡夫雷拉在她去世約 ${M.SORJUANA.painted - M.SORJUANA.died} 年後畫下她,很可能是依據較早的一幅肖像。</p>
      <p>她坐在自己的書房裡,一隻手放在攤開的書上,身後的書架擺滿神學、科學與哲學的書;桌上放著墨水瓶和羽毛筆。她的胸前是<b>修女徽章</b>(escudo de monja),上面畫著天使報喜。一塊裝飾框記錄了她的生平。卡夫雷拉是十八世紀新西班牙最重要的畫家,他給了她一位博學男子肖像的正式姿態。</p>
      <p>背景:這幅肖像頌揚一位<b>克里奧爾人</b>(criolla,生於美洲的西班牙裔)知識分子,當時新西班牙的菁英正為自己的博學人物感到驕傲。它呈現信仰與學問的交會,這正是啟蒙運動即將使其承受壓力之處:胡安娜修女捍衛女性求學的權利,晚年卻放棄了她的書。</p>
      <p>考試重點:肖像如何傳達身分(修女服、徽章、書),以及歐洲傳統中的殖民地美洲藝術。</p>
      <p>圖中逐步建構畫面:${blue('blue')} 一排排書,${red('red')} 徽章、攤開的書與筆。</p>`,
    fig: "書堆中的修女",
  },
  {
    kicker: '4.1', title: "哲學家講解太陽系儀", sub: "德比的約瑟夫·賴特:燭光下奇蹟般的科學", ...S(100),
    body: `
      ${plate(100)}
      <p class="lede"><b>太陽系儀</b>(orrery)是太陽系的機械發條模型。這裡,一位講者在暗室中示範一台,一盞燈代替太陽,周圍的臉孔都被從中央照亮。</p>
      <p>燈本身被一個剪影般的男孩擋住,所以光似乎來自科學本身。每位聽眾的反應各不相同:孩子們興奮地湊近,一個男人在做筆記,另一個人則凝視著。賴特使用強烈的<b>明暗對比法</b>(chiaroscuro,光與暗的對比),這是卡拉瓦喬宗教畫的手法,卻用在<b>啟蒙運動</b>的主題上:知識與實證示範取代了啟示。</p>
      <p>賴特在英格蘭工業化的中部地區工作,身邊有月光社的科學家與製造商;這類講座是大受歡迎的娛樂。他給了一個現代的日常場景歷史畫的規模與莊重。</p>
      <p>考試重點:啟蒙運動對理性的信念,以及一種為神聖題材而生的風格如何被用在世俗題材上。</p>
      <p>圖中:中央轉動的 ${red("燈與行星")},以及圍繞著它們的 ${blue("臉孔")}。</p>`,
    fig: "以燈代日",
  },
  {
    kicker: '4.1', title: "鞦韆", sub: "讓-奧諾雷·弗拉戈納爾:花園中的洛可可遊戲", ...S(101),
    body: `
      ${plate(101)}
      <p class="lede">一位身穿粉紅絲綢的年輕女子,在綠意盎然的花園裡盪上鞦韆。下方,一位躲在灌木叢中的年輕男子抬頭窺看她的裙下;她的拖鞋朝他飛去;陰影中的一位年長男子拉著繩索。</p>
      <p>這就是<b>洛可可</b>:粉彩色調、羽毛般的筆觸、曲線,以及為貴族贊助人而作的私密而戲謔的情色題材。一座丘比特雕像把手指放在唇邊:保守祕密。花園的枝葉像舞台布景一樣框住場景。</p>
      <p>傳統上認為這幅畫是聖朱利安男爵委託的,他要求畫他的情婦坐在一位主教推動的鞦韆上,而他自己在一旁觀看(另一位畫家已拒絕這項委託)。這類為私人房間而作的作品,後來成為舊制度輕佻的象徵;一個世代之內,新古典主義便以道德的嚴肅性拒絕了它們。</p>
      <p>考試重點:洛可可對比新古典主義(比較 ${work(103).title}),以及贊助人在題材上的角色。</p>
      <p>圖中 ${red("女子與她的拖鞋")} 盪過 ${blue("她藏起來的情人")}。</p>`,
    fig: "盪上去,拖鞋飛出",
  },
  {
    kicker: '4.1', title: "蒙蒂塞洛", sub: "湯瑪斯·傑佛遜的住宅:維吉尼亞的羅馬與帕拉第奧", ...S(102),
    body: `
      ${plate(102)}
      <p class="lede">傑佛遜親自設計了自己位於夏洛茨維爾附近山頂的住宅,${M.MONTICELLO.begun} 年動工,並從 ${M.MONTICELLO.remodel} 年到 ${M.MONTICELLO.done} 年重建與擴建。</p>
      <p>西側正面有一座神殿式的<b>門廊</b>(${M.MONTICELLO.columns} 根多立克柱與一個山牆)和一個建在八角形鼓座上的<b>圓頂</b>,兩者都取自羅馬建築和文藝復興建築師<b>安德烈亞·帕拉第奧</b>,傑佛遜擁有他的著作;改建後的住宅也讓人想起他擔任駐法公使時所見的巴黎城市住宅。這棟磚造房屋有三層,但設計得看起來像一層。屋內有他設計或改裝的裝置:送菜升降機、雙面鐘、用來複製信件的複寫機。</p>
      <p>古典形式意味著羅馬共和國:一個新共和國以舊共和國的建築來裝扮自己。蒙蒂塞洛同時也是由奴隸耕作的莊園,他們的住處和工坊就沿著桑樹街(Mulberry Row)分布;它今日的意義也包含了他們。</p>
      <p>考試重點:新古典主義建築作為政治宣示,以及這個時期的復興風格。</p>
      <p>圖中把房子升起:磚造的量體、${blue('portico')},然後是 ${red('dome')}。</p>`,
    fig: "量體、門廊、圓頂",
  },
  {
    kicker: '4.1', title: "賀拉斯兄弟之誓", sub: "雅克-路易·大衛:責任高於家庭", ...S(103),
    body: `
      ${plate(103)}
      <p class="lede">三兄弟宣誓為羅馬戰鬥至死,對抗敵對城市的三名勇士;他們的父親高舉著他們的劍。右側,家族的女人們悲痛地癱倒:其中一人與敵方的一人訂了婚。</p>
      <p>大衛的<b>新古典主義</b>是一種清晰的風格:淺淺的舞台、像浮雕般排成一列的人物、背後的三道拱門(每一道框住一組人物)、硬朗的輪廓、平滑的表面與冷調的光。構圖形成對比:兄弟們筆直、緊繃、伸出的手臂,對照女人們柔軟、彎曲、垮下的身體,中央是 ${M.HORATII.brothers} 把劍。</p>
      <p>題材來自早期羅馬歷史(李維),經由一齣法國戲劇而來。這幅畫是為王室所委託,在 ${M.HORATII.salon} 年的沙龍展展出;它為國家犧牲的主題很快就被解讀為對法國大革命公民美德的呼喚,而大衛本人參與了那場革命。</p>
      <p>考試重點:新古典主義風格及其道德目的;沙龍展作為觀眾;比較 ${work(101).title}。</p>
      <p>圖中:${red("兄弟、他們的手臂與劍")},${blue("女人們")},位於三道拱門中。</p>`,
    fig: "手臂伸向劍",
  },
  {
    kicker: '4.1', title: "喬治·華盛頓", sub: "讓-安托萬·烏東:放下佩劍的將軍", ...S(104, 'fasces'),
    body: `
      ${plate(104)}
      <p class="lede">維吉尼亞州議會在 ${M.HOUDON.asked} 年委託製作一尊華盛頓雕像,法國雕塑家烏東於 ${M.HOUDON.visit} 年來到維農山莊,製作生前面模並為他量身。這尊大理石像立於維吉尼亞州議會大廈,那座建築是傑佛遜設計的。</p>
      <p>華盛頓以<b>對立式平衡</b>(contrapposto)站立,如同古代雕像,但穿的是他自己的制服,而不是托加袍。他的左手放在<b>束棒</b>(fasces)上,那是羅馬的一束棒子,共 ${M.HOUDON.rods} 根,各代表原先的一州;他的劍掛在上面。身後立著一把犁;他手持一根手杖。</p>
      <p>犁指向<b>辛辛那圖斯</b>,這位羅馬人離開農場去領導國家,然後放下權力回到農場:華盛頓在戰後辭去了他的統帥職務。古典形式結合現代服裝,使一位在世公民的肖像成為對共和美德的宣示。</p>
      <p>考試重點:新古典主義雕塑與新生的美國共和國;比較蒙蒂塞洛。</p>
      <p>圖中轉動雕像:${red("束棒")},${blue("犁")}。</p>`,
    fig: "對立式平衡中的公民",
  },
  {
    kicker: '4.1', title: "自畫像", sub: "伊莉莎白·路易絲·維傑·勒布倫:流亡的王后畫家", ...S(105),
    body: `
      ${plate(105)}
      <p class="lede">大革命前法國最重要的肖像畫家描繪自己工作的模樣:手持調色盤,畫筆高舉,望向我們,畫架上是一幅瑪麗·安東妮王后的肖像。</p>
      <p>她曾多次為王后作畫,也是皇家學院的成員,是極少數獲准入會的女性之一。大革命來臨時她離開了法國(${M.VIGEE.fled}),這幅畫是她在羅馬為佛羅倫斯的藝術家自畫像收藏所畫,該收藏如今屬於烏菲茲美術館,對任何畫家都是一項榮耀。</p>
      <p>這幅肖像是一項宣示:一位女性作為專業藝術家,技藝高超且事業成功,而當時女性接受訓練(尤其是研究裸體)的機會十分有限。畫架上的王后是忠誠的表態,也提醒著她的名聲,而這一切是在流亡中完成的。</p>
      <p>考試重點:女性藝術家獲得認可;自畫像作為自我呈現。</p>
      <p>圖中:${red("她的目光與畫筆")},${blue("畫架上的肖像")}。</p>`,
    fig: "畫家與王后",
  },
  {
    kicker: '4.1', title: "大宮女", sub: "尚-奧古斯特-多米尼克·安格爾:新古典主義的線條,東方主義的幻想", ...S(107),
    body: `
      ${plate(107)}
      <p class="lede"><b>宮女</b>(odalisque)是土耳其後宮的女子。安格爾畫了一位側臥的宮女,從背後看去,她回過頭來望向我們;她周圍有絲綢、孔雀羽毛扇和水煙壺。</p>
      <p>安格爾是大衛的學生,也是線條、光滑的畫面與理想形式的捍衛者。但他為了曲線,拉長了她的背,壓平了她的空間,並把她的四肢擺成不可能的角度;在 ${M.ODALISQUE.salon} 年的沙龍展之後,一位評論家調侃她多了三節脊椎。</p>
      <p>這幅畫屬於<b>東方主義</b>:歐洲人對北非與中東的描繪,大多缺乏第一手的認識,把「東方」想像成充滿異國情調、感官而永恆不變的世界。安格爾從未到過那裡。如今學者在殖民主義的脈絡中解讀這類圖像(法國於 1830 年入侵阿爾及利亞)。</p>
      <p>考試重點:新古典主義風格用於浪漫主義題材;凝視;殖民接觸其他文化。</p>
      <p>圖中先畫出 ${blue("長度正常的背")},再畫出 ${red("安格爾畫出的那一條")}。</p>`,
    fig: "過長的背",
  },
  {
    kicker: '4.1', title: "自由領導人民", sub: "歐仁·德拉克洛瓦:七月革命,既是寓言也是新聞", ...S(108),
    body: `
      ${plate(108)}
      <p class="lede">${M.JULY.year} 年七月,巴黎的 ${M.JULY.days} 天街頭戰鬥推翻了查理十世國王。德拉克洛瓦呈現<b>自由</b>:一位戴弗里吉亞帽的寓意女子,一手拿三色旗,一手持火槍,帶領人民越過街壘。</p>
      <p>構圖是一座<b>金字塔</b>:死者在底部,自由與旗幟在頂端。她周圍是革命的各個階層:戴高禮帽的男子(常被解讀為資產階級)、拿著軍刀的工人、拿著兩把手槍的男孩。巴黎聖母院的塔樓穿過煙霧升起:這是巴黎,就在當下。</p>
      <p>這是<b>浪漫主義</b>:奔放而充滿活力的筆觸、強烈的色彩、情感,以歷史畫的規模處理當日發生的事件。自由既是古代的女神,也是街頭的真實女子。新政府買下了這幅畫,不久後又因為它太具煽動性而不讓公眾看到。</p>
      <p>考試重點:浪漫主義對比新古典主義(色彩與情感對比線條與理性);藝術與政治革命。</p>
      <p>圖中:${red("自由與金字塔")},${blue("旗幟與巴黎聖母院")}。</p>`,
    fig: "由身體堆成的金字塔",
  },
  {
    kicker: '4.1', title: "西敏宮", sub: "查爾斯·巴里與 A. W. N. 普金:哥德式外衣的國會", ...S(112),
    body: `
      ${plate(112)}
      <p class="lede">舊宮殿在 ${M.WESTMINSTER.fire} 年燒毀。新宮殿的競圖要求哥德式或伊莉莎白式的設計;查爾斯·巴里於 ${M.WESTMINSTER.won} 年獲勝,由 A. W. N. 普金繪製哥德式細部。</p>
      <p>這棟建築同時是兩個想法。巴里的平面規則而對稱,圍繞著中央大廳,這是一種古典的建築組織方式。普金則在內外覆上<b>哥德復興</b>式的裝飾:扶壁、尖塔、窗花格,連磁磚和門把都不例外。據說普金曾把成果稱為「全是希臘式的,先生;古典主體上的都鐸細部。」兩座塔標示出兩端:維多利亞塔和鐘塔,後者現稱伊莉莎白塔,是大笨鐘的所在。</p>
      <p>為什麼選哥德式?它被視為英格蘭的國家風格,是國會誕生的中世紀王國的建築,對普金而言也是基督教社會的建築。它是 CED 提到的<b>復興風格</b>之一。</p>
      <p>考試重點:歷史復興與國家認同;比較蒙蒂塞洛的古典復興。</p>
      <p>圖中:${blue("巴里的對稱平面")},以及升起在其上的 ${red("普金的哥德式外皮")}。</p>`,
    fig: "古典的主體,哥德式的外皮",
  },
  {
    kicker: '4.1', title: "《碎石工》", sub: "古斯塔夫·庫爾貝:勞動,與真人等大", ...S(113),
    body: `
      ${plate(113)}
      <p class="lede">一位老人和一個男孩正在敲碎並搬運石頭,準備鋪路。他們的衣服破爛,臉轉開或被遮住;背後的山丘擋住了天空。</p>
      <p>庫爾貝以與真人等大的尺寸畫下他們,畫布的大小原本只留給歷史畫,這就是挑釁之處。<b>寫實主義</b>只畫藝術家看得到的東西:從事平凡工作的平凡人,不加以理想化,也不讓他們象徵某種美德。庫爾貝在路邊看到這兩個人,請他們到畫室擔任模特兒。兩個年齡暗示著一輩子的刑期:男孩將會變成老人。</p>
      <p>這幅畫在 1848 年革命之後,於 1850–51 年的沙龍展展出,被解讀為關於農村貧困的政治畫作;庫爾貝的社會主義者朋友普魯東讚揚了它。這幅畫於 ${M.STONE.lost} 年第二次世界大戰期間在德勒斯登附近被毀;如今只能從照片得知。</p>
      <p>考試重點:寫實主義的題材與尺寸,以及沙龍展對打破傳統的藝術的接受態度。</p>
      <p>圖中:${red("老人和他的鎚子")},${blue("男孩")}。</p>`,
    fig: "勞動的兩個年紀",
  },
  {
    kicker: '4.1', title: "《聖拉查車站》", sub: "克勞德·莫內:蒸汽、鐵、玻璃與光", ...S(116),
    body: `
      ${plate(116)}
      <p class="lede">一列火車駛入巴黎的聖拉查車站,頂上是鐵與玻璃的屋頂;蒸汽與煙霧充滿車棚,光線在其中變幻。</p>
      <p>莫內在 ${M.LAZARE.show} 年畫了約 ${M.LAZARE.canvases} 幅車站的畫布,並在那年的第三屆<b>印象派</b>展覽中展出數幅。主題是現代生活(鐵路、城市、速度),以及某一瞬間光與氛圍的效果:快速、斷開的筆觸、並置的色彩,蒸汽既是灰色,也是藍色與紫色。</p>
      <p>印象派畫家在沙龍展之外自行展出,並透過畫商銷售:這就是 CED 所描述的新藝術體系。在不同時間畫同一個題材,也就是系列畫,成了莫內的方法。</p>
      <p>考試重點:印象派、工業與現代城市;這件作品對後來藝術家的影響(CED 問的是它導向了什麼)。</p>
      <p>圖中:${red("鐵與玻璃的車棚")},${blue("蒸汽")} 升起並變化。</p>`,
    fig: "鐵與玻璃之下的蒸汽",
  },
  {
    kicker: '4.1', title: "《從聖伊莎貝爾山坡眺望墨西哥谷地》", sub: "何塞·馬利亞·貝拉斯科:一個國家的風景", ...S(118),
    body: `
      ${plate(118)}
      <p class="lede">從城市北邊的山坡望去,墨西哥谷地在眼前展開:平原、特斯科科湖、墨西哥城,以及地平線上的波波卡特佩特火山與伊斯塔西瓦特爾火山。</p>
      <p>貝拉斯科在墨西哥城的聖卡洛斯學院師從義大利風景畫家尤金尼奧・蘭德西奧,一再描繪這片谷地。他的景觀畫十分精確:地質、植物與光線都像科學家那樣仔細研究(他也是博物學者),並以高視點鋪展成一幅遼闊的<b>全景</b>。</p>
      <p>在獨立與十九世紀的戰爭之後,貝拉斯科的風景畫給了墨西哥一個自我形象:阿茲特克首都的谷地與現代國家的首都同在一景,歷史寫在土地上。他的作品在海外的國際博覽會上展出,作為墨西哥的藝術。</p>
      <p>考試重點:風景畫與國家認同(與 ${work(109).title} 比較);美洲的學院派訓練。</p>
      <p>圖中:從山丘望向 ${red("城市")} 的遠景,旁邊是 ${blue("湖")}。</p>`,
    fig: "一片谷地、一座城市、兩座火山",
  },
  {
    kicker: '4.1', title: "《星夜》", sub: "文森・梵谷:聖雷米療養院窗外的夜空", ...S(120),
    body: `
      ${plate(120)}
      <p class="lede">一片旋轉翻騰的天空,${M.STARRY.stars} 顆星星被光暈環繞,一彎新月懸在小村莊上方;前景中一棵柏樹像一團暗色的火焰向上竄起。</p>
      <p>梵谷於 1889 年六月在普羅旺斯聖雷米的療養院畫下它,他是自願入院的。畫面以他窗外的景色為本,但村莊與柏樹是後來加入並重新安排的:它是白天憑記憶與想像畫成的。</p>
      <p>這是<b>後印象派</b>:如同印象派,他使用可見的筆觸與純色,但目的是表達感受,而非記錄某種光影效果。筆觸厚重而有節奏(<b>厚塗</b>,impasto),顏料的線條帶著動勢橫過天空。柏樹是墓地之樹,連結大地與天空;教堂尖塔令人想起他年少時的荷蘭。</p>
      <p>考試重點:從印象派轉向表現;風格如何傳達情感;與 ${work(122).title} 比較。</p>
      <p>圖中:${red("漩渦、星星與月亮")},${blue("柏樹與尖塔")}。</p>`,
    fig: "漩渦、星星、柏樹",
  },
  {
    kicker: '4.1', title: "《梳妝》", sub: "瑪麗・卡莎特:在巴黎製作的日本版畫", ...S(121),
    body: `
      ${plate(121)}
      <p class="lede">一位背對我們的女子在鏡子前整理頭髮:私密而日常的一刻,用寥寥幾道乾淨的線條與平塗的色塊畫成。</p>
      <p>卡莎特是與巴黎印象派一同創作的美國人,她在 ${M.CASSATT.show} 年於巴黎美術學院看過一場盛大的日本<b>浮世繪</b>木刻版畫展後,製作了一組共 ${M.CASSATT.set} 幅的彩色版畫。她借用了浮世繪的平塗色彩、有圖案的表面、裁切和傾斜的視角,以及描寫女性日常生活的題材。</p>
      <p>但她做的不是木刻。她用的是凹版,在銅版上製作:<b>乾刻法</b>(drypoint),用針直接在版上刻出線條;以及<b>凹版細點腐蝕法</b>(aquatint),用樹脂底層留住墨色,形成均勻的色調;顏色則由手工在版上上墨。成果是她自己對兩種傳統的融合。</p>
      <p>考試重點:<b>日本主義</b>(Japonisme,日本藝術對西方藝術的影響)、版畫技法、女性藝術家。</p>
      <p>圖中:先是 ${red("乾刻線條")},再是 ${blue("細點腐蝕的色調")}。</p>`,
    fig: "先線條,後色調",
  },
  {
    kicker: '4.1', title: "《吶喊》", sub: "愛德華・孟克:讓焦慮變得可見", ...S(122),
    body: `
      ${plate(122)}
      <p class="lede">日落時,峽灣上方的一座橋上,一個面孔如骷髏的人影雙手抱頭尖叫;天空與海岸以紅、橙、藍的色帶圍繞著他彎曲。另外兩個人影若無其事地繼續走。</p>
      <p>孟克寫道,日落時散步,他感到一聲無盡的尖叫穿過自然。欄杆以陡峭的斜線向後延伸;人影的身體像風景的線條一樣搖晃,使這聲尖叫似乎充滿了一切。色彩不是描述,而是感受。</p>
      <p>孟克製作了多個版本(油畫、粉彩,以及讓這個形象廣為流傳的石版畫);這一件是紙板上的蛋彩與蠟筆,藏於奧斯陸。它屬於<b>象徵主義</b>,並預示了<b>表現主義</b>:這是內在狀態的藝術,是佛洛伊德年代裡現代焦慮與疏離的藝術。</p>
      <p>考試重點:表現與情感;與 ${work(120).title} 比較;影像透過版畫複製。</p>
      <p>圖中:${red("尖叫的人影")},${blue("天空的色帶")} 在其周圍移動。</p>`,
    fig: "天空中的尖叫",
  },
  {
    kicker: '4.1', title: "《我們從何處來？我們是什麼？我們往何處去？》", sub: "保羅・高更:在大溪地畫下的壁畫尺寸之問", ...S(123),
    body: `
      ${plate(123)}
      <p class="lede">A frieze about ${(M.GAUGUIN.w / 100).toFixed(1)} m long: Tahitian figures in a landscape, to be read from right to left, from a sleeping baby, through a figure reaching for fruit at the centre, to an old woman near death at the left.</p>
      <p>Gauguin left France for Tahiti looking for what he imagined as a purer, “primitive” life outside Europe. He painted this as his testament, saying he meant to die after it (he later wrote of attempting suicide). An idol stands at the back, the “Beyond”; the title is written in a yellow corner, as on a worn fresco.</p>
      <p>Style: flat areas of strong, unnatural colour, outlines, simplified forms (<b>Synthetism</b>), meant to carry ideas, not to record a scene: Post-Impressionism moving toward Symbolism. Its context is colonial: French Polynesia was a French colony, and Gauguin’s vision of it was a European fantasy, a point scholars now stress.</p>
      <p>On the exam: Post-Impressionism and colonialism; reading a large narrative composition.</p>
      <p>The figure: ${red("解讀順序,由右至左")}, past ${blue("偶像")}.</p>`,
    fig: "誕生、生活、死亡,由右至左",
  },
  {
    kicker: '4.1', title: "《聖維克多山》", sub: "保羅・塞尚:由色彩構築的風景", ...S(125),
    body: `
      ${plate(125)}
      <p class="lede">這座位於塞尚故鄉艾克斯普羅旺斯附近的山,他以油畫和水彩畫了超過 ${M.CEZANNE.times} 次。在這幅晚期作品中,下方的山谷是由一塊塊色斑拼成的馬賽克。</p>
      <p>塞尚想把印象派變成「如同博物館藝術那樣堅實而持久的東西」。他以短而平行的筆觸建構風景,把它們鋪成冷暖色的<b>色面</b>(planes),彼此進退,不靠線條或傳統透視就製造出深度。近景與遠景都被繫在畫布的平面上。</p>
      <p>在 1904 年的一封信中,他建議「用圓柱體、球體、圓錐體」來處理自然。畢卡索和布拉克把他的色面與多重視點當作<b>立體主義</b>的起點:塞尚常被稱為從十九世紀通往現代藝術的橋樑。</p>
      <p>考試重點:後印象派及其對立體主義的影響(比較 ${work(126).title} 與 ${work(130).title})。</p>
      <p>圖中先鋪上 ${blue("色斑")},再是 ${red("山")}。</p>`,
    fig: "先是色面,再是山",
  },
  {
    kicker: '4.1', title: "亞維儂的姑娘們", sub: "巴勃羅・畢卡索:打破畫面的畫", ...S(126),
    body: `
      ${plate(126)}
      <p class="lede">${M.DEMOISELLES.figures} 位裸體女子在妓院裡(標題指的是巴塞隆納的一條街)直視觀眾,畫布約 ${(M.DEMOISELLES.w / 100).toFixed(1)} 公尺見方。她們的身體被切成銳利而平的色面;空間被打碎。</p>
      <p>畢卡索放棄了單點透視與明暗塑形:蹲著的人物同時露出背部與臉。左側與中間三人的臉,令人想起古代<b>伊比利亞</b>雕塑;右側兩人的臉像非洲面具,這是畢卡索在巴黎特羅卡德羅民族學博物館看到的。</p>
      <p>這幅畫連他的朋友都感到震驚;直到 ${M.DEMOISELLES.shown} 年才公開展出。它是邁向<b>立體主義</b>的一步,也是 CED 主題的關鍵案例:藝術家因殖民主義而接觸其他文化。非洲物件作為殖民戰利品來到巴黎,畢卡索看重的是它們的形式與力量,而非製作者賦予的意義。</p>
      <p>考試重點:立體主義的開端(源自塞尚)、原始主義與挪用、凝視。</p>
      <p>圖中:${red("面具般的臉")},${blue("伊比利亞式的臉")},落在不斷移動的色面上。</p>`,
    fig: "五個人物,被切成色面",
  },
  {
    kicker: '4.1', title: "《吻》(克林姆)", sub: "古斯塔夫・克林姆:維也納的金箔", ...S(128),
    body: `
      ${plate(128)}
      <p class="lede">一對情侶在開滿花的草地邊緣相擁,裹在同一件金色長袍裡,畫布為正方形,邊長 ${M.KLIMT.cm} 公分;他們背後是一片金色。</p>
      <p>身體幾乎消融在圖案裡:男子的長袍有黑白<b>長方形</b>,女子的則是<b>圓形</b>與花朵。只有臉、手和腳有立體塑形。克林姆使用真正的<b>金箔</b>,令人想起他在拉溫納看過的拜占庭鑲嵌畫的金色背景,以及他父親的金雕工藝。</p>
      <p>克林姆領導<b>維也納分離派</b>,這群藝術家脫離學院(其座右銘是「每個時代有其藝術,藝術有其自由」)。奧地利政府在 1908 年尚未完成時就買下了這幅畫。它屬於現代主義裝飾性、象徵主義的一面,即維也納的<b>新藝術</b>(Art Nouveau)。</p>
      <p>考試重點:與同一時期布朗庫西的 ${work(129).title} 比較:兩種截然不同的「合而為一的伴侶」形象。</p>
      <p>圖中:${red("他的長方形")},${blue("她的圓形")},落在金色上。</p>`,
    fig: "長方形與圓形",
  },
  {
    kicker: '4.1', title: "《葡萄牙人》", sub: "喬治・布拉克:分析立體主義與模板字母", ...S(130),
    body: `
      ${plate(130)}
      <p class="lede">勒阿弗爾一間酒吧裡的一位葡萄牙吉他手,被拆解成互相重疊、半透明的棕色與灰色小色面,使人物與背景融合為一個閃爍的表面。</p>
      <p>這是<b>分析立體主義</b>,由布拉克與畢卡索於 1909–1912 年並肩發展出來:主題被分析成同時從多個視點看到的面;色彩減少,使結構顯現。仍能找出一座由色面構成的金字塔、吉他的音孔和幾根琴弦。</p>
      <p>布拉克用模板在畫面上印上字母和數字(上方的「D BAL」,下方的數字):這些平面的符號貼在畫面表面,而其他一切似乎都向後退。它們是最早出現在繪畫中的模板字母之一,這種商業技法預示了拼貼,也預示了把畫當作物件、而非一扇窗。</p>
      <p>考試重點:立體主義及其對塞尚的承襲;字母如何改變畫面的空間;與 ${work(126).title} 比較。</p>
      <p>圖中:切面網格、${blue("吉他手的金字塔")},以及 ${red("模板字母")}。</p>`,
    fig: "切面,以及疊在上面的字母",
  },
  {
    kicker: '4.1', title: "《金魚》", sub: "亨利・馬諦斯:四條紅魚與它們的互補色", ...S(131),
    body: `
      ${plate(131)}
      <p class="lede">${M.GOLDFISH.fish} 條紅橙色金魚在小圓桌上的玻璃缸裡游動,周圍是植物與花朵。</p>
      <p>馬諦斯把互補色並置:紅橙色的魚對上綠色的葉子,使彼此看起來更強烈。空間刻意不一致:桌面是從上方看的,朝我們傾斜,而魚缸和魚是從側面看的。魚被看到兩次,一次透過玻璃,一次反射在水面。</p>
      <p>馬諦斯是<b>野獸派</b>(Fauves,「野獸」,因其色彩而得名)的領袖,想要一種均衡與寧靜的藝術。他在 1912 年於摩洛哥丹吉爾停留後畫下這幅畫;金魚是閒適與沉思的象徵,出現在他這幾年的許多作品中。俄國收藏家謝爾蓋・舒金買下了它;它藏於莫斯科。</p>
      <p>考試重點:色彩作為表現;被壓平的多重視點(與塞尚比較);收藏家的角色。</p>
      <p>圖中:${red("魚")},${blue("桌面與植物")}。</p>`,
    fig: "魚從側面看,桌子從上方看",
  },
  {
    kicker: '4.1', title: "《即興 28（第二版）》", sub: "瓦西里・康丁斯基:作為音樂的色彩", ...S(132),
    body: `
      ${plate(132)}
      <p class="lede">白色畫面上的黑線與迸發的色彩,邊緣處有幾乎無法辨認的事物痕跡(大砲、船、人物):最早接近完全<b>抽象</b>的畫作之一。</p>
      <p>身在慕尼黑的俄國人康丁斯基,像音樂一樣為他的作品命名:<b>即興</b>(Improvisations)出自內在感受,自發而成;印象(Impressions)來自自然;構成(Compositions)則是經過計畫的。在他的著作<i>《藝術中的精神》</i>(標示年份為 1912)中,他主張色彩與形式直接作用於靈魂,如同聲音一樣:黃色響亮,藍色深沉。</p>
      <p>CED 把抽象列為現代主義的運動之一。對康丁斯基而言,這是一種精神目標:讓繪畫擺脫物質世界。他是<b>藍騎士</b>(Der Blaue Reiter)團體的創始人。有些學者把畫中的兩半解讀為災難與希望,一場啟示錄與一次重生。</p>
      <p>考試重點:抽象及其精神與音樂理論;與 ${work(136).title} 比較。</p>
      <p>圖中:${red("暖色")} 與 ${blue("冷色")},如音符般跳動。</p>`,
    fig: "色彩的音符",
  },
  {
    kicker: '4.1', title: "《士兵自畫像》", sub: "恩斯特・路德維希・基爾希納:戰爭的創傷", ...S(133),
    body: `
      ${plate(133)}
      <p class="lede">基爾希納畫自己身穿軍服,眼神空洞,舉起右手流血的斷肢,那是他持畫筆的手。他身後站著一位裸體模特兒和一張畫布。</p>
      <p>他從未失去那隻手。他在 1915 年自願從軍,在訓練中精神崩潰;斷手是一個隱喻:戰爭切斷了他作畫的能力、他的創造力、他的男子氣概。模特兒和空白畫布,是他再也無法觸及的東西。</p>
      <p>基爾希納是 1905 年在德勒斯登成立的<b>德國表現主義</b>團體<b>橋社</b>(Die Brücke,「橋」)的創始人。其風格:嚴厲而不自然的色彩、被壓平且稜角分明的形體、扭曲的身體,受到非洲與大洋洲藝術以及德國木刻的影響。在這裡,這種風格承載了創傷。</p>
      <p>考試重點:表現主義與第一次世界大戰;藝術作為對戰爭的回應(與 ${work(134).title} 比較)。</p>
      <p>圖中:${blue("軍服")},${red("被截斷的手")}。</p>`,
    fig: "消失的作畫之手",
  },
  {
    kicker: '4.1', title: "《紅、藍、黃的構成》", sub: "皮特・蒙德里安:為宇宙和諧而設的格線", ...S(136),
    body: `
      ${plate(136)}
      <p class="lede">右上方一塊大的紅色方塊,左下方一塊小的藍色方塊,右下方一小條黃色,白色的區塊,以及粗細不同的黑線:別無他物。</p>
      <p>蒙德里安把繪畫化約到它的要素:直線、直角、三原色,以及非色彩的白、灰、黑。平衡來自<b>不對稱</b>:大塊紅色的份量,由小而強烈的藍色和黃色以及線條來回應。</p>
      <p>他稱之為<b>新造型主義</b>(Neo-Plasticism),並屬於 1917 年創立的荷蘭<b>風格派</b>(De Stijl)運動。受神智學影響,他相信這樣純粹的關係能表達現象底下的宇宙和諧,而這樣的藝術指向一個和諧的社會。它的格線擴散到建築、家具和平面設計。</p>
      <p>考試重點:抽象;將 ${work(132).title}(自發的)與這幅(精確的)相比較。</p>
      <p>圖中先畫出線條,再是 ${red("紅色")} 與 ${blue("藍色")}(以及黃色,以灰色表示)。</p>`,
    fig: "先線條,後色彩",
  },
  {
    kicker: '4.1', title: "《叢林》", sub: "維弗雷多・林:一種非裔古巴現代主義", ...S(142),
    body: `
      ${plate(142)}
      <p class="lede">高大的甘蔗桿,其間是面孔如面具、四肢修長、身體兼具植物與動物形態的人物,邊緣挨著邊緣擠在一起。</p>
      <p>林是華人、非洲與歐洲混血的古巴人,他在巴黎與畢卡索及超現實主義者一起工作,1941 年返回古巴。他運用立體主義的碎裂與超現實主義的混種形體,從內部描繪非裔古巴文化:這些人物令人聯想到聖特里亞(Santería)的<b>奧里莎</b>(orishas),而甘蔗是殖民種植園的作物,被奴役的非洲人被迫在那裡勞動。</p>
      <p>畢卡索把非洲面具當作形式來借用,林則把它們認作自己的傳承,以此回應<b>原始主義</b>;他說他想畫出自己國家的戲劇性。作品是紙上的不透明水彩,後來裱在畫布上;紐約現代藝術博物館(MoMA)在 1945 年買下。</p>
      <p>考試重點:文化互動(與 ${work(126).title} 比較);殖民主義及其遺緒;歐洲以外的現代主義。</p>
      <p>圖中:${blue("甘蔗")},以及其中的 ${red("面具臉的人物")}。</p>`,
    fig: "甘蔗林中的人物",
  },
  {
    kicker: '4.1', title: "新堡郡住宅", sub: "文丘里、勞赫與斯科特・布朗:一棟後現代住宅", ...S(152),
    body: `
      ${plate(152)}
      <p class="lede">德拉瓦森林裡為三口之家蓋的一棟房子,這家人熱愛賞鳥:一個寬闊、覆以木瓦的山牆,前方有一面開著拱形的平板牆,像招牌一樣離開房子立著。</p>
      <p>這面牆沒有任何結構作用:它是一個貼上去的立面,象徵「房子」與歷史,文丘里說它源自奧地利巴洛克。背面立著矮胖、卡通式的柱子;室內有一間拱頂音樂室,有管風琴和彩繪拱門。大窗讓早餐室朝向鳥兒敞開。木框架與灰泥,而不是鋼與玻璃。</p>
      <p>這是<b>後現代主義</b>,CED 說它向國際樣式提出了挑戰。文丘里以「少則乏味」(less is a bore)回應密斯的「少即是多」(less is more)(見其著作<i>《建築的複雜性與矛盾性》</i>,1966 年);他與丹尼絲・斯科特・布朗主張裝飾、象徵、機智與平凡的美國景觀。</p>
      <p>考試重點:後現代主義對抗現代主義(與 ${work(146).title} 和 ${work(135).title} 比較);以反諷方式運用歷史參照。</p>
      <p>圖中:${blue("山牆房屋")},以及從正面滑出的 ${red("拱形牆面")}。</p>`,
    fig: "離開房子立著的立面",
  },
  // ---------- 4.2 ----------
  {
    kicker: '4.2', title: "Y no hai remedio(無可救藥)", sub: "法蘭西斯科・哥雅,《戰爭的災難》,第 15 號版畫", ...S(106),
    body: `
      ${plate(106)}
      <p class="lede">一個被綁在柱子上、蒙著眼的男子,面對行刑隊的步槍,槍管從右側邊緣伸入;他身後有其他人等著輪到自己;腳邊躺著一具屍體。</p>
      <p>拿破崙的軍隊在 1808 年入侵西班牙,半島戰爭給雙方都帶來暴行。西班牙國王的宮廷畫家哥雅,用一組版畫<b>《戰爭的災難》</b>(Los Desastres de la Guerra)記錄了這些暴行,從 1810 年做到 1820 年代。士兵沒有面孔;受害者是個有名有姓的個人。標題是苦澀的評語:「而無可救藥」。</p>
      <p>他使用<b>蝕刻</b>(用酸在銅版上蝕出線條)、乾刻、雕刻刀和打磨:版畫是一種可大量複製的媒材。但這個系列太危險,無法出版:直到 ${M.GOYA.published} 年,也就是他去世 ${M.GOYA.published - M.GOYA.died} 年後才問世,共 ${M.GOYA.plates} 幅版畫。</p>
      <p>考試重點:目的與觀眾(為見證而作的作品,數十年未公開);與哥雅的畫作<i>《1808 年 5 月 3 日》</i>比較。</p>
      <p>圖中:${red("受害者")},以及從邊緣伸入的 ${blue("步槍")}。</p>`,
    fig: "從邊緣伸入的步槍",
  },
  {
    kicker: '4.2', title: "《牛軛灣》", sub: "湯瑪斯・科爾:荒野與開墾的土地", ...S(109),
    body: `
      ${plate(109)}
      <p class="lede">從麻薩諸塞州的霍利奧克山望去,雷雨過後:左邊是野生森林和暴風雲下一棵被擊斷的樹;右邊是陽光照耀的山谷,農場環繞著康乃狄克河的一個大彎曲,即牛軛灣。</p>
      <p>一條對角線把畫布分成<b>荒野</b>與<b>耕地</b>兩部分。科爾把自己畫在底部,一個守在畫架旁的小小人影,望向我們。自然的規模與戲劇性,以及正在過去的暴風雨,是浪漫主義的<b>崇高</b>;平和的山谷則是田園風情。</p>
      <p>科爾創立了<b>哈德遜河畫派</b>,美國第一個風景畫運動。他為了在紐約的國家設計學院展出而畫了這幅畫,一件大型的展示作品,用來向大眾證明自己。有些學者把遠處被開墾的山坡解讀為希伯來字母(「諾亞」,或倒過來是「全能者」),這會使這片土地成為一部神聖的文本;此一解讀仍有爭議。這幅畫是在慶祝美國的進步,還是對其提出警告?兩種解讀都有人提出。</p>
      <p>考試重點:風景畫與國家認同;美國的浪漫主義;與 ${work(118).title} 比較。</p>
      <p>圖中:${blue("荒野與暴風雨")},${red("牛軛灣與農場")}。</p>`,
    fig: "一邊是荒野,一邊是開墾地",
  },
  {
    kicker: '4.2', title: "《奴隸船》", sub: "J. M. W. 透納:一場颱風,以及一樁罪行", ...S(111),
    body: `
      ${plate(111)}
      <p class="lede">一艘船在血紅色的夕陽下駛入風暴;前景翻騰的海中,戴著鐐銬的腿和手沉了下去,魚和鳥圍攏過來。</p>
      <p>透納回想的是 ${M.ZONG.year} 的<b>宗號(Zong)</b>大屠殺:一艘英國奴隸船的船長,把約 ${M.ZONG.dead} 名生病和垂死的非洲人丟下海,好讓船主能申請保險理賠。這幅畫於 ${M.ZONG.ra} 在皇家藝術學院展出,當時世界反奴隸制大會正在倫敦召開:英國已在殖民地廢除奴隸制,但這門買賣在別處仍在繼續。</p>
      <p>透納的風格屬於浪漫主義,近乎抽象:色彩與光線把形體溶解成漩渦,自然的<b>崇高</b>力量映照出人類的殘酷。評論界意見分歧;評論家約翰·羅斯金擁有這幅畫,並以讚賞的筆調寫過它。</p>
      <p>考試重點:帶有道德與政治目的的藝術;崇高;鬆動而富表現力的筆法如何塑造意義。</p>
      <p>這張圖:${blue("船")}繼續航行,${red("溺水的人")}在浪中。</p>`,
    fig: "船繼續航行",
  },
  {
    kicker: '4.2', title: "《奧林匹亞》", sub: "愛德華·馬奈:回望的維納斯", ...S(115),
    body: `
      ${plate(115)}
      <p class="lede">一名裸體女子斜倚在床上,直視著我們。一名女僕為她送來一束花,是客人送的;一隻黑貓在她腳邊弓起背。</p>
      <p>馬奈的姿勢取自提香的<i>烏爾比諾的維納斯</i>(${M.OLYMPIA.titian}),卻把這位女神變成現代的巴黎高級妓女:奧林匹亞(Olympia)這個名字是妓女常用的,而她的拖鞋、緞帶、手鐲與蘭花都是時尚的象徵。提香筆下象徵忠誠的睡犬,變成了一隻警覺的貓。模特兒是維多琳·默朗(Victorine Meurent);女僕由一位名叫蘿爾(Laure)的女子擔任模特兒。</p>
      <p>平板而強烈的光線,幾乎沒有明暗塑形,輪廓分明,目光直率而帶有挑釁:在 ${M.OLYMPIA.salon} 的沙龍展中,評論家與群眾都感到憤怒,必須有警衛保護這幅畫。觀者被安排成客人的角色。此後學者也開始追問那名女僕:一位被安排成僕人角色的黑人女性,是這幅畫意義的一部分。</p>
      <p>考試重點:觀眾對打破傳統的藝術的敵意;對大師作品的挪用;目光。</p>
      <p>這張圖:${red("奧林匹亞的目光")}從畫面中走出來,${blue("女僕")}在後面。</p>`,
    fig: "目光,朝向我們",
  },
  {
    kicker: '4.2', title: "《加萊義民》", sub: "奧古斯特·羅丹:六個男人,與我們同高", ...S(119),
    body: `
      ${plate(119)}
      <p class="lede">${M.BURGHERS.siege},在百年戰爭期間,英格蘭國王愛德華三世提出,如果被圍困的加萊有六位重要市民獻出自己赴死,就饒過這座城。六人自願出來;王后的求情救了他們。</p>
      <p>城市於 ${M.BURGHERS.asked} 委託製作一座紀念碑,原本期待一尊英雄人物。羅丹卻做了 ${M.BURGHERS.men} 個青銅男子,比真人還大,每個人都獨自面對自己的恐懼與決心,赤著腳,穿著粗麻衣,脖子上套著繩索,城市的鑰匙握在其中一人手裡。他們的身體粗糙,手腳被放大,表面保留著黏土塑形的痕跡。</p>
      <p>羅丹希望把它們放在地面高度,讓路人與他們平等相遇。城市於 ${M.BURGHERS.unveiled} 把它們安放在一座高高的基座上揭幕。這件作品顯示,在公共紀念碑及其觀眾的問題上,委託者與藝術家各拉往不同的方向。</p>
      <p>考試重點:目的、委託者與觀眾;一座拒絕英雄式慣例的紀念碑。</p>
      <p>這張圖:${red("六位市民")}在街道高度,然後被抬到${blue("底座")}上。</p>`,
    fig: "六個男人,被舉高又放下",
  },
  {
    kicker: '4.2', title: "《卡爾·李卜克內西紀念版畫》", sub: "凱特·柯維茲:木刻版畫中的哀悼", ...S(134),
    body: `
      ${plate(134)}
      <p class="lede">工人們彎身圍在卡爾·李卜克內西的遺體旁;他是德國共產主義斯巴達克同盟運動的領袖,於 ${M.KOLLWITZ.murdered} 年一月在柏林遇害。</p>
      <p>他的家人請柯維茲為他作畫;她在停屍間為他素描。她不是共產黨員,但她同情哀悼他的工人。在嘗試過蝕刻和石版畫之後,她把這幅圖像刻成<b>木刻版畫</b>,一種凸版印刷:所有要印成黑色的部分都被保留凸起,所有白色的部分都被刻掉,因此形成了強烈、挖鑿般的形體。題字大意是:「生者獻給死者。紀念 1919 年 1 月 15 日。」</p>
      <p>這個構圖讓人想起哀悼死去基督的〈哀悼基督〉,只是世俗化了:一位被人民哀悼的殉道者。版畫能以低廉的成本傳到許多人手中;柯維茲為工人階級創作,也創作關於悲痛、戰爭與貧困的藝術。</p>
      <p>考試重點:目的與觀眾;版畫製作與大量流通;比較 ${work(133).title}。</p>
      <p>這張圖:${red("李卜克內西")},以及${blue("哀悼者")}一個接一個彎身圍向他。</p>`,
    fig: "彎身的哀悼者",
  },
  {
    kicker: '4.2', title: "薩伏伊別墅", sub: "勒·柯比意:居住的機器", ...S(135),
    body: `
      ${plate(135)}
      <p class="lede">巴黎郊外草地上,立在細柱上的一只白色盒子,是為薩伏伊(Savoye)一家設計的週末別墅,用來展示勒·柯比意的<b>新建築五點</b>。</p>
      <ol>${M.FIVE.map(p => `<li><b>${p}</b></li>`).join('')}</ol>
      <p><b>底層架空柱(pilotis)</b>(鋼筋混凝土柱)把房子抬離地面;因為由骨架承重,牆可以隨意擺放(<b>自由平面</b>),立面也不必承擔結構(<b>自由立面</b>),所以<b>水平長窗</b>可以環繞整座房子;而平屋頂成了<b>花園</b>。曲面玻璃的底層順著汽車的迴轉半徑,汽車從房子底下駛過;一道斜坡從中通往上層。</p>
      <p>勒·柯比意稱住宅是「居住的機器」。這棟別墅是<b>國際樣式</b>的重要作品,為富有的客戶而作,卻意在成為現代世界的典範。它漏水嚴重,這家人曾為此抱怨。</p>
      <p>考試重點:現代建築的新材料與其目的;比較 ${work(139).title} 與 ${work(152).title}。</p>
      <p>這張圖逐一建構五點:${red("底層架空柱")}、盒子、${blue("水平長窗")}、屋頂花園。</p>`,
    fig: "五點,一次一個",
  },
  {
    kicker: '4.2', title: "《第一個五年計畫的成果》插圖", sub: "瓦爾瓦拉·斯捷潘諾娃:為國家服務的照片拼貼", ...S(137),
    body: `
      ${plate(137)}
      <p class="lede">蘇聯一本宣傳書籍中的一頁:剪下並組合的照片,上方是列寧的肖像,下方是群眾與工廠,安排在強烈的對角線上。</p>
      <p>史達林的第一個五年計畫(${M.PLAN.from}–${M.PLAN.to})迫使蘇聯投入重工業與集體農場,付出了慘重的人命代價。這本書報導了計畫的成果。<b>照片拼貼</b>把照片的碎片組合成一幅圖像:它借用相機的權威,呈現任何單一照片都無法呈現的東西,把人民、開國領袖與計畫合為一體。</p>
      <p>斯捷潘諾娃是一位重要的<b>構成主義者</b>:這些俄國藝術家拒絕為藝術而藝術,轉而投入為新社會服務的設計(海報、書籍、紡織品、劇場)。在這裡,這種服務變成了獨裁統治下的宣傳,而這個政權不久後就只容許社會主義寫實主義。</p>
      <p>考試重點:服務國家的藝術;新媒材(攝影與印刷);目的與觀眾。</p>
      <p>這張圖讓剪下的照片滑入:${red("列寧")}、${blue("工人與工程")}。</p>`,
    fig: "剪下的照片,斜向排列",
  },
  {
    kicker: '4.2', title: "《物件（Le Déjeuner en fourrure）》", sub: "梅瑞特·歐本海姆:包著毛皮的茶杯", ...S(138),
    body: `
      ${plate(138)}
      <p class="lede">一組在巴黎商店買來的茶杯、碟子與湯匙,外面包覆著中國羚羊的毛皮。想像一下用它喝茶。</p>
      <p>據說,歐本海姆在咖啡館戴著一只包毛皮的手鐲,畢卡索對她說,什麼東西都可以包上毛皮,「連這個杯子和碟子也行」。她為 1936 年的一場<b>超現實主義</b>展覽做了這件物品;安德烈·布勒東為它取了標題「毛皮早餐」(Luncheon in Fur),讓人想起馬奈的<i>Le Déjeuner sur l’herbe</i>與小說<i>穿皮裘的維納斯</i>。</p>
      <p>這件作品把不相干的東西結合在一起,一如超現實主義的做法,目的是令人不安:杯子,一件居家而得體的物品,變得像動物、帶有官能性。它常被放在佛洛伊德與性的角度來解讀;歐本海姆身為一個由男性主導的運動中的年輕女性,抗拒被簡化成繆斯。現代藝術博物館(MoMA)在同一年買下了它。</p>
      <p>考試重點:超現實主義;現成物;觀眾反應;比較 ${work(144).title}。</p>
      <p>這張圖:${blue("杯子、碟子與湯匙")},以及覆蓋在它們上面的${red("毛皮")}。</p>`,
    fig: "瓷器上的毛皮",
  },
  {
    kicker: '4.2', title: "《遷徙系列》第 49 幅", sub: "雅各·勞倫斯:六十幅畫中的大遷徙", ...S(141),
    body: `
      ${plate(141)}
      <p class="lede">在第 ${M.MIGRATION.n} 幅面板中,一條繩子把餐廳一分為二:一邊是白人食客,另一邊是黑人食客。圖說寫道:他們發現北方也有歧視,只是和他們在南方所熟悉的不一樣。</p>
      <p>勞倫斯在哈林區長大,父母是北上的移民;他用 ${M.MIGRATION.panels} 幅附有圖說的面板,講述了<b>大遷徙</b>(約從 1910 年起,數百萬非裔美國人從農村的南方遷往北方城市)的故事。他從圖書館以及社區的記憶中蒐集資料。</p>
      <p>他同時畫所有的面板,一次畫一種顏色,橫跨全部面板,使整個系列渾然一體;在硬纖維板上以<b>酪蛋白蛋彩</b>畫成平面的形狀與大膽的色彩。1941 年,一本雜誌複製了許多面板,而這個系列被分藏在兩間博物館:單號在菲利普斯收藏館,雙號在現代藝術博物館。</p>
      <p>考試重點:為廣大觀眾講述一個民族歷史的藝術;系列中的敘事;哈林文藝復興。</p>
      <p>這張圖:全部 ${M.MIGRATION.panels} 幅面板依序採用${blue("每一種顏色")},以及${red(`panel ${M.MIGRATION.n}`)}與它的繩子。</p>`,
    fig: "一種顏色橫跨六十幅面板",
  },
  {
    kicker: '4.2', title: "《阿拉米達公園週日午後之夢》", sub: "迭戈·里維拉:飯店牆上的墨西哥歷史", ...S(143),
    body: `
      ${plate(143)}
      <p class="lede">一幅高約 ${M.ALAMEDA.h} m、長約 ${M.ALAMEDA.w} m 的<b>濕壁畫</b>,為普拉多飯店(Hotel del Prado)的餐廳而畫,面向墨西哥城最古老的公園阿拉米達公園(Alameda)。來自墨西哥歷史四個世紀的人物,在一個週日一同在那裡散步。</p>
      <p>歷史大致由左往右展開:征服與殖民時代,改革時期與波費里歐·迪亞斯的獨裁,然後是革命。中央是<b>卡特里納(La Catrina)</b>,一具衣著優雅的骷髏,由版畫家何塞·瓜達盧佩·波薩達所創造,他就站在她身旁;她牽著少年時的里維拉本人的手,芙烈達·卡蘿站在他身後。</p>
      <p>濕壁畫是畫在濕灰泥上,每次畫一天份的範圍(<b>日工段,giornata</b>)。里維拉是<b>墨西哥壁畫家</b>的領袖之一,他們在公共牆面上作畫,為國家寫下它的歷史。壁畫中的一句話「Dios no existe」(上帝不存在)引起軒然大波;它被遮蓋起來,里維拉後來把它移除。1985 年地震後,這幅壁畫被遷到專屬的博物館。</p>
      <p>考試重點:公共藝術與觀眾;國家歷史;贊助與爭議。</p>
      <p>這張圖把牆面分${'giornate'}鋪上灰泥,然後讓${red("卡特里納")}與${blue("里維拉、卡蘿與波薩達")}一起出現。</p>`,
    fig: "一次一天份的灰泥",
  },
  {
    kicker: '4.2', title: "泉(第二版)", sub: "馬塞爾·杜象:作為藝術的小便斗", ...S(144),
    body: `
      ${plate(144)}
      <p class="lede">一只男用小便斗,購自管線材料供應商,翻轉過來平放,簽上「R. Mutt ${M.FOUNTAIN.first}」。</p>
      <p>杜象於 ${M.FOUNTAIN.first} 把它送到紐約獨立藝術家協會(Society of Independent Artists)的展覽,該展承諾只要繳費,凡送件者皆展出;它卻沒有被展出。原作已經遺失,只能從阿爾弗雷德·斯蒂格利茨拍的一張照片得知;這個版本製作於 ${M.FOUNTAIN.second},是杜象晚年授權的數件複製品之一。</p>
      <p>它是一件<b>現成物</b>:一件由藝術家挑選的普通工業製品,被賦予新的標題與觀點。它的主張是,藝術是由藝術家的選擇與觀念所界定,而不是技巧或美。當時發表的一篇辯護文章指出,馬特先生是否親手製作它並不重要:他選擇了它。它屬於<b>達達</b>,這個誕生於第一次世界大戰的反藝術運動,並為觀念藝術奠定了基礎。</p>
      <p>考試重點:觀眾與機構(誰決定什麼是藝術?);大量生產與挪用。</p>
      <p>這張圖把它從${blue("原本安裝的那面牆")}翻到背面,${red('signed')}。</p>`,
    fig: "離開牆面,翻倒在背上",
  },
  {
    kicker: '4.2', title: "女人 I", sub: "威廉·德庫寧:在顏料中奮戰出的人物", ...S(145),
    body: `
      ${plate(145)}
      <p class="lede">一名巨大的坐姿女子,眼睛瞪視,牙齒咧嘴而笑,身體被猛烈劃過的色彩筆觸撕裂。</p>
      <p>德庫寧在這幅畫上花了約兩年,畫了又刮掉、再重畫,有時在濕顏料上貼報紙;他差點放棄它。成果是<b>姿態性抽象</b>(也稱行動繪畫):畫布記錄了藝術家身體的活動,以及創作這幅畫的掙扎。</p>
      <p>當他的同儕<b>抽象表現主義者</b>已經放棄人物時,他回到了女性形象,並汲取了女神像以及海報女郎與廣告的悠久歷史(在一件習作中,那個咧嘴的笑容原本是從雜誌廣告上剪下的微笑)。觀者曾把它解讀為厭女、令人畏懼的偶像,或是滑稽的。現代藝術博物館於 1953 年買下它:誠如 CED 所指出的,第二次世界大戰後紐約已成為藝術界的中心。</p>
      <p>考試重點:抽象表現主義;觀眾反應;戰後美國藝術市場。</p>
      <p>這張圖:${red("咧嘴的笑與劈砍的筆觸")},${blue("筆觸")}被塗上又被刮掉。</p>`,
    fig: "筆觸被塗上又被刮掉",
  },
  {
    kicker: '4.2', title: "履帶上的口紅(上升中)", sub: "克拉斯·奧爾登堡:為抗議而立的紀念碑", ...S(150),
    body: `
      ${plate(150)}
      <p class="lede">一支巨大的口紅從坦克的履帶上升起,高約 ${M.LIPSTICK.ft} 英尺,於 ${M.LIPSTICK.installed} 年五月 15 日送抵耶魯大學的貝尼克廣場(Beinecke Plaza)。</p>
      <p>建築系研究生向耶魯校友奧爾登堡委託製作,事先沒有徵求校方同意,並把它安裝在廣場上,位於校內的紀念性建築之間,作為發表反越戰演說的舞台。這支口紅原本有一個柔軟、可充氣的乙烯基頂端,本意是要打氣撐起來;它卻垮了下來。奧爾登堡隔年把它帶走,以鋼和鋁重做;耶魯在 ${M.LIPSTICK.remade} 接受了新的版本,如今它立在一座住宿學院的庭院裡。</p>
      <p>奧爾登堡是一位<b>普普藝術</b>家,以巨大、柔軟或放大的日常物品著稱。在這裡,化妝品這個女性且情色的符號,騎在一台戰爭機器上:「要做愛,不要作戰。」</p>
      <p>考試重點:目的與觀眾(一座抗議用的紀念碑,一份未經許可的禮物);公共雕塑;普普藝術。</p>
      <p>這張圖:${blue("履帶")},以及${red("口紅")}升起。</p>`,
    fig: "坦克上的口紅",
  },
  // ---------- 4.3 ----------
  {
    kicker: '4.3', title: "《畫室中的靜物》", sub: "路易-雅克-曼德·達蓋爾:早期的銀版攝影", ...S(110),
    body: `
      ${plate(110)}
      <p class="lede">Plaster casts, a wicker-covered bottle, a framed picture: one of the first successful daguerreotypes, made in ${M.DAGUERRE.made}.</p>
      <p>A <b>daguerreotype</b> is a single, unique image on a silver-plated copper plate. The plate was made light-sensitive with iodine vapour and exposed in a camera; the invisible image was developed with mercury fumes and fixed with salt. It cannot be copied: there is no negative. The detail is astonishing; the surface is a mirror.</p>
      <p>Exposures then took minutes, so the subject had to hold still: plaster casts were ideal, and the arrangement of classical fragments imitates a painted still life, claiming a place in art’s tradition. The process was announced in 1839 and made public by the French state in August ${M.DAGUERRE.public}, as a gift to the world.</p>
      <p>On the exam: the new medium of photography; how a technique shapes subject and composition.</p>
      <p>The figure: light from ${blue("靜物")} through the lens onto ${red("銅板")}, upside down.</p>`,
    fig: "光落在鍍銀的板上",
  },
  {
    kicker: '4.3', title: "《納達爾將攝影提升到藝術的高度》", sub: "奧諾雷·杜米埃:嘲諷攝影的石版畫", ...S(114),
    body: `
      ${plate(114)}
      <p class="lede">攝影師納達爾坐在氣球的吊籃裡,抓著帽子和相機飄在巴黎上空,那裡每一棟建築都掛著「Photographie」的招牌。</p>
      <p>納達爾是巴黎最有名的肖像攝影師,他在 ${M.NADAR.aerial} 從巴黎附近的氣球上拍下了第一批空拍照片。杜米埃的圖說玩弄當時的爭論:攝影是一門藝術,還是一門機械行業?把它提升到「藝術的高度」是個玩笑:攝影確實上升了,但只是在一顆氣球裡;同時它無所不在,是一門生意。</p>
      <p>杜米埃把它畫成<b>石版畫</b>:用油性蠟筆畫在石頭上,再把石頭弄濕並上墨,使只有油性的筆跡能印出來。它便宜又快速,非常適合諷刺報紙,杜米埃在這些報紙上為大眾發表了數千幅版畫。</p>
      <p>考試重點:新媒材(石版畫、攝影)以及攝影的接受情形。</p>
      <p>這張圖:${blue("氣球")}升起在一座掛滿${red('“Photographie”')}招牌的城市上空。</p>`,
    fig: "到處都是 Photographie",
  },
  {
    kicker: '4.3', title: "《奔馬》", sub: "埃德沃德·邁布里奇:十二台相機與一匹奔馬", ...S(117, 'muybridge'),
    body: `
      ${plate(117)}
      <p class="lede">奔跑中的馬,有沒有四蹄同時離地的時刻?加州前任州長暨賽馬馬主利蘭·史丹佛,雇用攝影師邁布里奇來查明這件事。</p>
      <p>1878 年,在史丹佛位於帕羅奧圖的農場,邁布里奇沿著跑道排了 ${M.MUYBRIDGE.cameras} 台相機,每台由馬跑過時扯斷的一條細線觸發,以極快的曝光配上白色背景。影格顯示,四蹄確實會離地,但是收攏在身體下方,而不是像畫家數百年來所畫的那樣,前後伸展。</p>
      <p>成果以卡片和雜誌發表;邁布里奇後來把他的連續影像以動態影像投影,這是邁向電影的一步。攝影在這裡是證據:它揭示了肉眼看不見的東西,畫家也不得不改變畫馬的方式。</p>
      <p>考試重點:攝影作為知識的技術;系列與序列。</p>
      <p>這張圖:${red("馬")}跑過${blue(`${M.MUYBRIDGE.cameras} cameras`)},每個影格在它經過時曝光。</p>`,
    fig: "奔馳的十二個影格",
  },
  {
    kicker: '4.3', title: "卡森·皮里·史考特百貨公司大樓", sub: "路易斯·蘇利文:誠實展現的鋼骨架", ...S(124),
    body: `
      ${plate(124)}
      <p class="lede">A department store in Chicago, ${M.CARSON.floors} stories in its extended form: a <b>steel frame</b> clad in white terra cotta, with wide windows, and a rounded corner tower over the entrance.</p>
      <p>Chicago rebuilt after its great fire of 1871 with a new building type: the steel-frame skyscraper, in which a skeleton carries the weight and walls hang on it. Sullivan let the frame show as a grid; each bay holds a <b>Chicago window</b>, a large fixed pane flanked by narrow sashes that open. He wrote that “form ever follows function.”</p>
      <p>The lower two floors, where shoppers walk past, carry lavish cast-iron <b>ornament</b> of plant forms, framing the display windows and the corner entrance like picture frames: to draw customers in. Above, the plain grid of offices and sales floors. Function shapes each part.</p>
      <p>On the exam: the steel frame and skyscrapers; ornament and function; compare ${work(146).title}.</p>
      <p>The figure raises ${red("骨架")} floor by floor, then the skin and windows, with ${blue("裝飾")} at the base.</p>`,
    fig: "先有骨架,後有外皮",
  },
  {
    kicker: '4.3', title: "《三等艙》", sub: "阿爾弗雷德·斯蒂格利茨:一張形狀的照片", ...S(127),
    body: `
      ${plate(127)}
      <p class="lede">在橫渡大西洋的一艘船上,最便宜的艙等,也就是三等艙的乘客擠在下層甲板;在他們上方,有人站在舷梯和上層甲板往下看。</p>
      <p>斯蒂格利茨於 1907 年在一艘從紐約開往歐洲的客輪上拍下它(所以這些大多是返鄉的人,而不是抵達的移民)。他後來說,他看到的是一幅形狀的畫面:舷梯的斜線、一根煙囪、一根傾斜的桅杆、一頂草帽、一道鐵梯,以及人群的感覺。他只剩下一張底片。</p>
      <p>斯蒂格利茨在他的畫廊 291 和他的期刊<i>Camera Work</i>中,力倡攝影是一種現代藝術,他在 1911 年於期刊中把這幅作品以<b>照相凹版</b>(用蝕刻的版以油墨印出的照片)發表。它銳利、未經修飾的細節與形式結構,標誌著從柔焦的畫意攝影轉向<b>純粹攝影</b>。</p>
      <p>考試重點:作為藝術的攝影;對紀實影像的形式解讀;以形式呈現的階級劃分。</p>
      <p>這張圖:${red("舷梯與它的線條")}把船一分為二,${blue("上層甲板")}在上方。</p>`,
    fig: "被一分為二的船",
  },
  {
    kicker: '4.3', title: "吻(布朗庫西)", sub: "康斯坦丁·布朗庫西:兩個人物,一塊石材", ...S(129),
    body: `
      ${plate(129)}
      <p class="lede">兩個擁抱的人形,由一整塊幾乎沒有改動的石頭雕成:他們的手臂環繞著石塊,眼睛與嘴唇在中線上相遇。</p>
      <p>布朗庫西是在巴黎的羅馬尼亞人,曾短暫在羅丹的工作室工作,後來離開(據說他說過「大樹底下什麼也長不出來」)。相對於用黏土塑造,他實行<b>直接雕刻</b>:親手切削石頭,尊重石塊的形狀與材質。形體被簡化到近乎幾何,接近民間雕刻,也接近當時現代主義者正在發現的歐洲以外的藝術。</p>
      <p>他在數十年間做了許多版本的這個主題;其中一件立在巴黎的一座墓前。相較於羅丹著名的<i>《吻》</i>,全是肉體與激情,布朗庫西的作品則是結合與永恆的石塊。</p>
      <p>考試重點:材料與技法(直接雕刻);雕塑中的抽象;與同一時期的克林姆作品 ${work(128).title} 比較。</p>
      <p>圖中把兩半合在一起:${red("兩者相接的接縫")},以及將它們繫在一起的 ${blue("手臂")}。</p>`,
    fig: "一塊石頭的兩半",
  },
  {
    kicker: '4.3', title: "落水山莊", sub: "法蘭克·洛伊·萊特:瀑布之上的房子", ...S(139),
    body: `
      ${plate(139)}
      <p class="lede">A weekend house for the Pittsburgh department-store owner Edgar J. Kaufmann and his family, built over a waterfall on Bear Run in the woods of western Pennsylvania.</p>
      <p>The Kaufmanns expected a house facing the falls; Wright put it on top of them. Broad terraces of <b>reinforced concrete</b> project over the stream as <b>cantilevers</b>, anchored at one end to the rock and to a core of local sandstone; the sound of water fills the house. Stone from the site, a boulder left as the hearth, bands of glass: <b>organic architecture</b>, the building growing from its place.</p>
      <p>The cantilever was a new structural possibility of steel and concrete. The long terraces echo the rock ledges; the horizontal lines recall Wright’s Prairie houses and the influence of Japanese architecture. The cantilevers sagged and later had to be reinforced.</p>
      <p>On the exam: technology and material; architecture and setting; compare ${work(135).title}.</p>
      <p>The figure: ${blue("溪流與瀑布")}, and ${red("露台")} sliding out over them.</p>`,
    fig: "瀑布之上的露台",
  },
  {
    kicker: '4.3', title: "西格拉姆大廈", sub: "路德維希·密斯·凡德羅與菲利普·強生:臻於完美的玻璃盒", ...S(146),
    body: `
      ${plate(146)}
      <p class="lede">一座位於紐約公園大道的 ${M.SEAGRAM.floors} 層辦公大樓,高約 ${M.SEAGRAM.m} 公尺,屬於西格拉姆威士忌公司:一塊挺直的古銅色玻璃板,退縮在開放廣場之後。</p>
      <p>鋼骨架外包著一層不承重的玻璃<b>帷幕牆</b>。密斯在表面加上古銅色的<b>工字梁</b>作為窗框:它們表現出背後的結構,但並不承擔結構工作。大樓從大道後退約 ${M.SEAGRAM.back} 公尺,給了城市一座有兩個水池的花崗岩廣場,這是在全世界最昂貴的街道上慷慨贈與的土地。</p>
      <p>西格拉姆總裁的女兒菲莉絲·蘭伯特力推密斯擔任建築師。這棟建築是<b>國際樣式</b>的經典:「少即是多」、比例、精準、奢華的材料。它成為全世界企業大樓的典範,也就是 CED 所描述的企業贊助,同時成為後現代批評者的目標。</p>
      <p>考試重點:鋼骨架與帷幕牆;企業贊助;比較 ${work(124).title} 與 ${work(152).title}。</p>
      <p>圖中:${blue("廣場")}及其退縮,以及大樓隨著 ${red("它的古銅色窗框")} 升起。</p>`,
    fig: "廣場後方的玻璃大樓",
  },
  {
    kicker: '4.3', title: "瑪麗蓮雙聯畫", sub: "安迪·沃荷:一位明星,五十次", ...S(147),
    body: `
      ${plate(147)}
      <p class="lede">取自一張宣傳照的瑪麗蓮·夢露臉孔,共五十幅影像:左側畫板 ${M.MARILYN.per} 幅為鮮豔的色彩,右側畫板 ${M.MARILYN.per} 幅為黑白,逐漸褪色並模糊。</p>
      <p>沃荷在 1962 年八月夢露去世後的幾週內完成它。他使用<b>絲網印刷</b>(serigraphy):把照片轉印到細網版上,讓墨從網眼壓到畫布上,這是一種商業印刷方法,讓他能像複製產品一樣重複一個影像。色彩以平塗、略微錯位的色塊疊上:嘴唇、眼影、頭髮。</p>
      <p>這是<b>普普藝術</b>:取自大眾媒體與廣告的影像(CED 所說藝術家迅速挪用的現成影像)。<b>雙聯畫</b>(diptych)是由兩塊畫板組成的作品,是基督教祭壇畫的形式:明星成為聖像。逐漸褪色的右半被解讀為死亡,以及名人背後那個人的消逝。</p>
      <p>考試重點:新媒材與大量生產;挪用;比較 ${work(144).title}。</p>
      <p>圖中:${red("彩色畫板")},以及逐漸褪色的 ${blue("黑白畫板")}。</p>`,
    fig: "色彩與褪色",
  },
  {
    kicker: '4.3', title: "海灣", sub: "海倫·法蘭肯瑟勒:浸染", ...S(149),
    body: `
      ${plate(149)}
      <p class="lede">一大片藍色色域,邊緣是綠色和其他顏色,畫布約兩公尺見方:色彩本身就是主題。</p>
      <p>法蘭肯瑟勒把未上底料的棉布畫布平放在地上,將稀釋的顏料倒在上面,用傾斜畫布和海綿來引導。顏料滲入布料,而不是停留在表面:這就是<b>浸染</b>技法,她在 1952 年發明(用松節油稀釋的油彩),這裡則用壓克力,壓克力不會把畫布染成褐色。色彩與畫布合而為一,平坦而明亮。</p>
      <p>她的作品導向了<b>色域繪畫</b>,是抽象表現主義之後的第二代;莫里斯·路易斯和肯尼斯·諾蘭看過她的畫室後採用了她的方法。標題暗示一片風景,但畫的並不是風景。</p>
      <p>考試重點:材料與過程(壓克力、未上底料的畫布);戰後美國藝術中的女性藝術家;比較 ${work(145).title}。</p>
      <p>圖中:${red("傾倒")} 倒在生畫布上,以及 ${blue("染色")} 擴散開來。</p>`,
    fig: "顏料滲入畫布",
  },
  // ---------- 4.4 ----------
  {
    kicker: '4.4', title: "《兩個芙烈達》", sub: "芙烈達·卡蘿:分裂的自我", ...S(140),
    body: `
      ${plate(140)}
      <p class="lede">Two Fridas sit side by side holding hands under a stormy sky. One wears a white European dress; the other a <b>Tehuana</b> dress from Oaxaca. Their hearts are exposed and joined by a vein.</p>
      <p>The Mexican Frida holds a tiny portrait of Diego Rivera as a child, from which the vein runs; the European Frida’s heart is cut open, and she clamps the severed vein with surgical forceps, but blood drips onto her white dress. Kahlo painted it in 1939, the year she and Rivera divorced, and her life gives the picture its most common reading: the self Diego loved and the self he rejected.</p>
      <p>Other interpretations: her mixed heritage (a German father, a Mexican mother of Indigenous and Spanish descent); <b>Mexicanidad</b>, the pride in Mexican culture after the Revolution; her lifelong bodily pain. The Surrealists claimed her; she said she painted her own reality, not dreams. Readings based on her biography have been questioned too, as a way of reducing a woman artist to her life.</p>
      <p>On the exam: how interpretations are built from form, content and context.</p>
      <p>The figure: ${red("共有的血管")} joining the two hearts, ${blue("迪亞哥的肖像")}.</p>`,
    fig: "兩顆心,一條血管",
  },
  {
    kicker: '4.4', title: "水仙花園", sub: "草間彌生:待售的鏡面球", ...S(148),
    body: `
      ${plate(148)}
      <p class="lede">At the ${M.NARCISSUS.year} Venice Biennale, uninvited, Kusama laid ${M.NARCISSUS.balls.toLocaleString('en-US')} plastic mirror balls on the lawn outside the Italian Pavilion and, in a gold kimono, offered them for ${M.NARCISSUS.lire.toLocaleString('en-US')} lire each beside a sign: “Your Narcissism for Sale.”</p>
      <p>Every ball reflects the viewer and the others: the myth of Narcissus, who fell in love with his own reflection. Officials stopped the selling. The work was both an <b>installation</b> and a <b>performance</b>, and a critique: of the art market that turns art into a commodity, of the vanity of the art world, and of the attention an artist must win.</p>
      <p>Kusama, a Japanese artist then working in New York, was a woman and an outsider in a world of male stars. How the work is read has changed: at the time it was taken as publicity, a stunt; later as an early work of institutional critique; since, it has been remade many times, in stainless steel, in museums that now celebrate her, which adds its own irony.</p>
      <p>On the exam: performance and installation; changing interpretations; the art market.</p>
      <p>The figure: ${blue("鏡面球田野")}, ${red("藝術家與她的牌子")}.</p>`,
    fig: "草地上的鏡面球",
  },
  {
    kicker: '4.4', title: "螺旋形防波堤", sub: "羅伯特·史密森:鹽湖中的一圈岩石", ...S(151),
    body: `
      ${plate(151)}
      <p class="lede">From the shore at Rozel Point on the Great Salt Lake in Utah, a road of black basalt and earth runs out into the red-tinged water and curls counterclockwise into a coil about ${M.JETTY.ft.toLocaleString('en-US')} feet long and ${M.JETTY.wide} feet wide.</p>
      <p>Smithson built it in April ${M.JETTY.built} with dump trucks and a loader, moving about ${M.JETTY.tons.toLocaleString('en-US')} tons of rock: an <b>earthwork</b>, made with industrial machinery in the landscape itself, outside the gallery and the market. He also made a film and an essay about it, through which most people first knew it.</p>
      <p>He chose the site for its colour (salt-loving algae and bacteria turn the water red), its salt crystals, and a sense of time and decay (<b>entropy</b>), echoed in the spiral. The lake rose and drowned the jetty for most of the years after 1972; when drought brought it back, it was crusted white with salt. Its meaning changes with the water: the work keeps being remade by nature, as Smithson intended.</p>
      <p>On the exam: earth and environmental art; interpretations that change with the work’s condition.</p>
      <p>The figure: ${red("螺旋")}, and ${blue("湖")} rising over it and falling away.</p>`,
    fig: "湖水淹沒它,又把它還給我們",
  },
];

// the plate (breakdown) for every assembly: the red one is the page's subject, the blue the thing set against it
const ofWork = n => [['date', work(n).date], ['medium', work(n).medium]];
const P = (n, text, facts) => ({ text, facts: facts || (() => ofWork(n)) });
export const PLATES = {
  ...Object.fromEntries(M.TOPICS.map((T, i) => [`t${i + 1}`, P(0, `主題 ${T.t},${T.name}:作品 ${T.works.join(', ')}。`, s => [['year', `${Math.round(M.tlYear(M.U(s, 'cover')))}`], ['works', `${T.works.length}`]])])),
  sorjuana: P(99, "胡安娜修女坐在桌前:胸前有天使報喜的修女徽章,一隻手放在攤開的書上,旁邊有墨水瓶和羽毛筆。"),
  sorjuana2: P(99, "她的書房:書架上擺著神學、科學與哲學的書,是她聞名的學識。", () => [['died', `${M.SORJUANA.died}`]]),
  orrery: P(100, "太陽系儀:黃銅臂上的太陽系模型,以一盞燈代表太陽,被一個男孩擋住。", s => [['turn', `一個循環的 ${Math.round(100 * M.U(s, 'orrery'))}%`]]),
  orrery2: P(100, "聽眾:孩子、大人、一位做筆記的人,每張臉都被從中央照亮,各有各的反應。講者站在後方。"),
  swing: P(101, "身穿粉紅絲綢的女子盪上去;她的拖鞋朝丘比特雕像飛去。"),
  swing2: P(101, "灌木叢中的年輕男子抬頭窺看:丘比特要人噤聲的祕密。"),
  monticello: P(102, "圓頂建在八角形鼓座上,位於西側正面之上:一種羅馬的形式,經由帕拉第奧而來。", () => [['begun', `${M.MONTICELLO.begun}`], ['remodelled', `${M.MONTICELLO.remodel}–${M.MONTICELLO.done}`]]),
  monticello2: P(102, `門廊:${M.MONTICELLO.columns} 根多立克柱與一個山牆,是共和國住宅的神殿式正面。`),
  horatii: P(103, `三兄弟的手臂向父親高舉的 ${M.HORATII.brothers} 把劍匯聚:對羅馬的誓言。`, () => [["沙龍展", `${M.HORATII.salon}`], ['medium', work(103).medium]]),
  horatii2: P(103, "女人們,彎曲而癱倒:一位姊妹與敵人訂婚,一位妻子是敵人的姊妹。情感,對抗責任。"),
  washington: P(104, "華盛頓身穿制服,以對立式平衡站立,手持手杖:一幅依真人製作的肖像,由烏東在維農山莊量測。", () => [['commissioned', `${M.HOUDON.asked}`], ["烏東的來訪", `${M.HOUDON.visit}`]]),
  fasces: P(104, `束棒:${M.HOUDON.rods} 根棒子綑在一起,是羅馬權威的標誌,每根代表原先的一州。`, () => [['rods', `${M.HOUDON.rods}`]]),
  washington2: P(104, "他身後的犁:辛辛那圖斯,這位羅馬人在拯救國家後回到了自己的農場。"),
  vigee: P(105, "畫家正在工作,畫筆高舉,望向外面:一位女性主張自己的專業藝術家角色。", () => [["離開法國", `${M.VIGEE.fled}`], ['medium', work(105).medium]]),
  vigee2: P(105, "畫架上的畫布:一幅瑪麗·安東妮的肖像,她曾為王后畫過許多次。"),
  odalisque: P(107, "安格爾所畫的背:為了曲線而拉長。", () => [["沙龍展", `${M.ODALISQUE.salon}`], ['medium', work(107).medium]]),
  odalisque2: P(107, "長度正常的背,作為對照,以及東方主義的道具:扇子和水煙壺。"),
  liberty: P(108, "自由:弗里吉亞帽、裸露的胸部、帶刺刀的火槍;由身體組成的金字塔的頂點。", () => [["七月革命", `${M.JULY.days} days, ${M.JULY.year}`]]),
  liberty2: P(108, "三色旗與巴黎聖母院的塔樓:這是 1830 年七月的巴黎。"),
  westminster: P(112, "普金的哥德式細部:扶壁、尖塔和窗花格遍布每個表面。", s => [['fire', `${M.WESTMINSTER.fire}`], ["競圖獲選", `${M.WESTMINSTER.won}`]]),
  westminster2: P(112, "巴里的平面:規則的基底,以中央大廳為軸對稱。"),
  stonebreakers: P(113, "跪著敲石頭的老人:與真人等大,臉被遮住。", () => [['destroyed', `${M.STONE.lost}`]]),
  stonebreakers2: P(113, "提著一籃石頭的男孩:老人的過去,或男孩的未來。"),
  lazare: P(116, "火車棚:鐵桁架與玻璃,鐵路時代的建築。", () => [["描繪車站的畫布", `about ${M.LAZARE.canvases}`], ['year', `${M.LAZARE.show}`]]),
  lazare2: P(116, "蒸汽與煙霧:藍、紫與白,以快速的筆觸塗上。"),
  velasco: P(118, "墨西哥城坐落在谷地中,從高處俯瞰:阿茲特克人的首都,也是這個國家的首都。"),
  velasco2: P(118, "特斯科科湖,特諾奇提特蘭所在那片湖留存下來的部分。"),
  starry: P(120, `天空:漩渦、${M.STARRY.stars} 顆帶光暈的星星、新月。`, () => [['stars', `${M.STARRY.stars}`], ['medium', work(120).medium]]),
  starry2: P(120, "柏樹,一道從大地燒向天空的黑色火焰,以及村莊的教堂尖塔。"),
  coiffure: P(121, "乾刻針法:用針在銅版上刮出線條,帶有柔軟的毛邊。", () => [['set', `${M.CASSATT.set} prints`], ["日本展", `${M.CASSATT.show}`]]),
  coiffure2: P(121, "飛塵腐蝕版:在版上撒上耐酸的樹脂粉末,形成均勻的色調;色彩平塗,如同浮世繪。"),
  scream: P(122, "人物:搖晃的身體、骷髏般的臉、雙手捧著頭。"),
  scream2: P(122, "天空與峽灣,漩渦般的色帶,把吶喊傳遍自然。"),
  gauguin: P(123, "閱讀的方向由右向左:嬰兒、摘果子的人、接近死亡的老婦人。", () => [['size', `約 ${M.GAUGUIN.h} × ${M.GAUGUIN.w} cm`]]),
  gauguin2: P(123, "偶像,一位舉起雙臂的藍色神祇:「彼岸」。"),
  victoire: P(125, "聖維克多山:塞尚一再描繪的那座山。", () => [['painted', `超過 ${M.CEZANNE.times} 次`]]),
  victoire2: P(125, "以色面鋪設的色塊:暖色向前,冷色後退。"),
  demoiselles: P(126, "右邊的臉孔,像在特羅卡德羅博物館看到的非洲面具。", () => [['size', `${M.DEMOISELLES.h} × ${M.DEMOISELLES.w} cm`], ["首次展出", `${M.DEMOISELLES.shown}`]]),
  demoiselles2: P(126, "左邊和中間的臉孔,仿古伊比利亞雕塑。"),
  klimt: P(128, "男子的長袍:黑白矩形。", () => [['size', `${M.KLIMT.cm} × ${M.KLIMT.cm} cm`], ['medium', work(128).medium]]),
  klimt2: P(128, "女子的長袍:圓形與花朵,她跪在草地邊緣。"),
  portuguese: P(130, "模板字母與數字:碎裂空間表面上的平面符號。"),
  portuguese2: P(130, "吉他手:由多個面組成的金字塔,音孔與琴弦隱約可見。"),
  goldfish: P(131, `${M.GOLDFISH.fish} 條橘紅色的金魚,在從側面看的魚缸中。`, () => [['fish', `${M.GOLDFISH.fish}`]]),
  goldfish2: P(131, "從上方看的桌面,朝我們傾斜,以及綠色植物:紅色的互補色。"),
  kandinsky: P(132, "暖色:響亮、向前,像銅管樂器。"),
  kandinsky2: P(132, "冷色:深沉、後退,像大提琴。"),
  kirchner: P(133, "殘肢:握畫筆的手被切斷,是戰爭對他所做之事的隱喻。"),
  kirchner2: P(133, "制服:克希納在 1915 年志願入伍,在訓練中崩潰。"),
  mondrian: P(136, "右上方的大紅色方塊。"),
  mondrian2: P(136, "小藍色方塊和一小條黃色:小而強烈的色域,與紅色取得平衡。"),
  jungle: P(142, "混合身體上的面具般臉孔:藏在甘蔗中的非裔古巴精靈。"),
  jungle2: P(142, "甘蔗:古巴殖民地種植園的作物。"),
  newcastle: P(152, "拱形屏:一個平面的正面,與房子隔開,是「房子」與歷史的象徵。"),
  newcastle2: P(152, "後方的房子:寬大的木瓦山牆、木構架與灰泥。"),
  goya: P(106, "被綁住並蒙上眼睛的受害者,即將被槍決。", () => [['published', `${M.GOYA.published}`], ['plates', `${M.GOYA.plates}`]]),
  goya2: P(106, "行刑隊的步槍,從邊緣推進來,持槍者看不見。"),
  oxbow: P(109, "安定的山谷:農場和康乃狄克河的牛軛彎,在陽光下。"),
  oxbow2: P(109, "荒野:森林、一棵遭雷擊的樹、正在移開的風暴。"),
  slaveship: P(111, `水中戴著鐐銬的肢體:${M.ZONG.year} 年的宗號慘案,約有 ${M.ZONG.dead} 人被拋入海中。`, () => [["宗號", `${M.ZONG.year}`], ['shown', `皇家學院,${M.ZONG.ra} 年`]]),
  slaveship2: P(111, "奴隸船繼續駛入颱風之中。"),
  olympia: P(115, "奧林匹亞的目光,直視觀眾:恩客。", () => [["沙龍展", `${M.OLYMPIA.salon}`], ["仿提香", `${M.OLYMPIA.titian}`]]),
  olympia2: P(115, "女僕,送來一位恩客的花。"),
  burghers: P(119, `${M.BURGHERS.men} 位市民,各自孤立,頸上套著繩索。`, () => [['siege', `${M.BURGHERS.siege}`], ['unveiled', `${M.BURGHERS.unveiled}`]]),
  burghers2: P(119, `${M.BURGHERS.unveiled} 年城市使用的高基座;羅丹希望人物與地面同高。`),
  kollwitz: P(134, `卡爾·李卜克內西,死後被安放,${M.KOLLWITZ.murdered} 年一月。`),
  kollwitz2: P(134, "哀悼者:工人們彎身看著他,如同《哀悼基督》。"),
  savoye: P(135, "底層架空柱:細長的鋼筋混凝土柱,把房子抬起並承載它。", s => [['point', M.FIVE[Math.min(4, Math.floor(M.U(s, 'savoye') / 0.18))]]]),
  savoye2: P(135, "帶狀窗:因為立面不承重,才可能做到。"),
  stepanova: P(137, "列寧的肖像,被剪下來,放在其餘部分之上。", () => [['plan', `${M.PLAN.from}–${M.PLAN.to}`]]),
  stepanova2: P(137, "群眾、工廠與工人的照片被剪下並拼接起來:攝影蒙太奇。"),
  fur: P(138, "中國瞪羚的毛皮,黏在杯子、碟子和湯匙上。"),
  fur2: P(138, "一組在巴黎商店買來的普通杯子、碟子和湯匙。"),
  migration: P(141, `第 ${M.MIGRATION.n} 幅:一條繩子把餐廳一分為二,北方的歧視。`, () => [['panels', `${M.MIGRATION.panels}`], ['panel', `${M.MIGRATION.n}`]]),
  migration2: P(141, `全部 ${M.MIGRATION.panels} 幅畫板,一次一種顏色,一起繪製。`, s => [['colour', `${Math.min(M.MIGRATION.colors, 1 + Math.floor(M.U(s, 'migration') * M.MIGRATION.colors))} / ${M.MIGRATION.colors}(示意)`]]),
  alameda: P(143, "卡特琳娜(La Catrina),波薩達筆下穿著華服的骷髏,在中央。", () => [['size', `約 ${M.ALAMEDA.h} × ${M.ALAMEDA.w} m`]]),
  alameda2: P(143, "少年時的里維拉,身後是芙烈達・卡蘿,旁邊是波薩達和卡特琳娜。"),
  fountain: P(144, `現成物被翻轉過來,簽上「R. Mutt ${M.FOUNTAIN.first}」。`, () => [['submitted', `${M.FOUNTAIN.first}`], ["這個版本", `${M.FOUNTAIN.second}`]]),
  fountain2: P(144, "它原本要掛的那面牆:作為衛浴設備,它是朝外對著牆面,而不是朝上。"),
  woman: P(145, "露出牙齒的咧嘴笑,與猛烈揮灑的紅色筆觸。"),
  woman2: P(145, "被反覆處理的表面:兩年間的繪製、刮除與重畫。"),
  lipstick: P(150, "口紅正在升起;它最初的尖端是充氣乙烯基,會垂下來。", () => [['installed', `${M.LIPSTICK.installed}`], ['remade', `${M.LIPSTICK.remade}`]]),
  lipstick2: P(150, "坦克的履帶:口紅之下的戰爭。"),
  daguerre: P(110, "相機和鍍銀銅板:一張獨一無二的影像,沒有底片。", () => [['made', `${M.DAGUERRE.made}`], ["公諸於世", `${M.DAGUERRE.public}`]]),
  daguerre2: P(110, "靜物:石膏像,能在長達數分鐘的曝光中保持不動。"),
  nadar: P(114, "巴黎每一棟建築都標著「Photographie」:新行業,到處都是。"),
  nadar2: P(114, `納達爾的氣球:他在 ${M.NADAR.aerial} 年拍下第一批空拍照片。`, () => [["空拍照片", `${M.NADAR.aerial}`]]),
  muybridge: P(117, "奔馳中的馬:四蹄全部離地,收攏在身體下方。"),
  muybridge2: P(117, `${M.MUYBRIDGE.cameras} 台相機,馬跑過時,每一台都被一條細線觸發。`, () => [['cameras', `${M.MUYBRIDGE.cameras}`]]),
  carson: P(124, "鋼骨架:承載重量的柱與梁,呈現為格狀。", () => [['stories', `${M.CARSON.floors}`]]),
  carson2: P(124, "商店櫥窗與轉角入口上方的鑄鐵裝飾。"),
  steerage: P(127, "舷梯、桅杆與樓梯:史蒂格利茨說他看到的形狀。"),
  steerage2: P(127, "上層甲板,俯視下層統艙。"),
  brancusi: P(129, "兩個人物相接的那條線:眼睛、嘴唇,渾然一體不可分割。"),
  brancusi2: P(129, "手臂,一條帶子纏繞著兩個人物。"),
  fallingwater: P(139, "懸挑的露台:鋼筋混凝土一端固定,向溪流上方伸出。"),
  fallingwater2: P(139, "熊跑溪與它的瀑布,在屋子底下。"),
  seagram: P(146, "青銅工字鋼窗豎框:它們顯示玻璃後方的骨架,但本身不承重。", () => [['stories', `${M.SEAGRAM.floors}`], ['height', `約 ${M.SEAGRAM.m} m`]]),
  seagram2: P(146, `廣場與水池:大樓從公園大道退後約 ${M.SEAGRAM.back} 公尺。`, () => [['setback', `約 ${M.SEAGRAM.back} m`]]),
  marilyn: P(147, `${M.MARILYN.per} 張彩色的臉,絲網印刷,色彩為平塗色塊。`),
  marilyn2: P(147, `${M.MARILYN.per} 張黑白的臉,逐漸褪去並被抹糊。`),
  bay: P(149, "傾倒:稀釋過的壓克力顏料,倒在放在地上、未上底料的畫布上。"),
  bay2: P(149, "渲染:顏色浸入織紋之中,而不是附著在表面。"),
  fridas: P(140, "連結兩人心臟的血管,被剪斷並以夾子夾住,滴在白色禮服上。"),
  fridas2: P(140, "一幅迪亞哥・里維拉幼年時的小肖像,由墨西哥的芙烈達握著。"),
  narcissus: P(148, `草間彌生和她的標語「Your Narcissism for Sale」(你的自戀,出售中):每顆 ${M.NARCISSUS.lire.toLocaleString('en-US')} 里拉。`, () => [['year', `${M.NARCISSUS.year}`]]),
  narcissus2: P(148, `草坪上的 ${M.NARCISSUS.balls.toLocaleString('en-US')} 顆鏡面球,每一顆都映出觀眾。`, () => [['balls', M.NARCISSUS.balls.toLocaleString('en-US')]]),
  jetty: P(151, `螺旋:長約 ${M.JETTY.ft.toLocaleString('en-US')} 英尺、寬 ${M.JETTY.wide} 英尺,${M.JETTY.tons.toLocaleString('en-US')} 噸玄武岩與泥土。`, () => [['length', `約 ${M.JETTY.ft.toLocaleString('en-US')} 英尺`], ['built', `四月 ${M.JETTY.built}`]]),
  jetty2: P(151, "大鹽湖,湖水位上漲時淹沒了防波堤,又將它還回來。", s => [['lake', M.lakeLevel(M.U(s, 'jetty')) > 0.6 ? 'high' : M.lakeLevel(M.U(s, 'jetty')) < 0.25 ? 'low' : 'changing']]),
};
