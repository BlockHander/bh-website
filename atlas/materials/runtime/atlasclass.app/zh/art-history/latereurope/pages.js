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
    kicker: "第4单元", title: "后期欧洲与美洲", sub: "公元 1750–1980 年",
    body: `
      <p class="lede">从启蒙运动到后现代主义:${M.UNIT.works} 件必考作品,是这门课中最大的单元,创作于两个世纪的革命、工业、城市、移民和世界大战之中。</p>
      <p>科学探究和对进步的信念搭起了舞台;<b>浪漫主义</b>以情感、自然和对工业的批判作出回应。艺术家扮演起新的角色,风格也成倍增加,形成一连串“主义”,其中最大胆的创作者被称为<b>前卫派</b>。沙龙,继而是商业画廊和博物馆,取代教会和宫廷成为艺术的观众,艺术成了商品。新材料(钢框架、钢筋混凝土)和新媒介(石版画、摄影、丝网印刷)改变了艺术可以成为什么。</p>
      <table class="data">
        <tr><th>主题</th><th></th><th>作品</th></tr>
        ${M.TOPICS.map(T => `<tr><td>${T.t}</td><td>${T.name}</td><td>${T.works.join(', ')}</td></tr>`).join('')}
      </table>
      <p>作品 ${123}(高更)不列在任何主题之下;它与其他后印象派画家一起放在 4.1。第 4 单元约占选择题部分的 ${M.UNIT.share}。</p>
      <p>这张图让时钟从 ${M.TL.from} 走到 ${M.TL.to}:每件作品在它的年份升起,${red('red')},每个主题一行,时钟走到时,上方就会出现各个运动。</p>`,
    cam: CAM.cover, lit: 't1', look: {}, scene: 'cover',
    fig: "五十四件作品,1750–1980",
  },
  // ---------- 4.1 ----------
  {
    kicker: '4.1', title: "《胡安娜·伊内斯·德·拉·克鲁斯修女像》", sub: "米格尔·卡夫雷拉:新西班牙的一位学者修女", ...S(99),
    body: `
      ${plate(99)}
      <p class="lede">胡安娜修女(卒于 ${M.SORJUANA.died} 年)是墨西哥城的一位哲罗姆会修女,诗人、剧作家和学者,是西属美洲殖民地最负盛名的作家。卡夫雷拉在她去世约 ${M.SORJUANA.painted - M.SORJUANA.died} 年后画下了她,很可能是依据更早的一幅肖像。</p>
      <p>她坐在书房里,一只手放在摊开的书上,身后的书架上摆满神学、科学和哲学的书;桌上放着墨水瓶和羽毛笔。她胸前是<b>修女徽章</b>(escudo de monja),上面画着天使报喜。一块涡卷饰框记录着她的生平。卡夫雷拉是十八世纪新西班牙最重要的画家,他赋予她一位博学男子肖像那样正式的姿势。</p>
      <p>背景:这幅肖像赞颂的是一位<b>克里奥尔人</b>(出生在美洲的西班牙人)知识分子,当时新西班牙的精英正为自己的学者感到自豪。它展现了信仰与学识的交汇,而启蒙运动将让这种交汇承受压力:胡安娜修女捍卫女性学习的权利,晚年却放弃了她的书。</p>
      <p>考试中:肖像如何传达身份(修女服、徽章、书),以及欧洲传统之内的殖民地美洲艺术。</p>
      <p>这张图构建画面:${blue('blue')} 一排排书,${red('red')} 徽章、摊开的书和笔。</p>`,
    fig: "书中的修女",
  },
  {
    kicker: '4.1', title: "《哲学家讲解太阳系仪》", sub: "德比的约瑟夫·赖特:烛光下奇迹般的科学", ...S(100),
    body: `
      ${plate(100)}
      <p class="lede"><b>太阳系仪</b>是太阳系的发条模型。这里一位讲师在暗室里演示它,一盏灯代替太阳,周围的脸都被中心的光照亮。</p>
      <p>灯本身被一个剪影般的男孩挡住,所以光仿佛来自科学本身。每位听众的反应各不相同:孩子们兴奋地凑过去,一个男人在做笔记,另一个人则凝视着。赖特使用强烈的<b>明暗对比</b>(光与暗的对照),这是卡拉瓦乔宗教画的手法,用来表现一个<b>启蒙运动</b>的题材:知识和实证演示取代了启示。</p>
      <p>赖特在英格兰工业化的中部地区工作,身边是月光社的科学家和制造商;这样的讲座是广受欢迎的娱乐。他赋予一个现代的日常场景以历史画的规模和严肃。</p>
      <p>考试中:启蒙运动对理性的信念,以及为神圣题材而生的风格如何被用到世俗题材上。</p>
      <p>这张图:中心旋转的 ${red("灯与行星")},周围的 ${blue("脸")}。</p>`,
    fig: "一盏代替太阳的灯",
  },
  {
    kicker: '4.1', title: "《秋千》", sub: "让-奥诺雷·弗拉戈纳尔:花园里的洛可可游戏", ...S(101),
    body: `
      ${plate(101)}
      <p class="lede">一位身穿粉色丝绸的年轻女子,在枝叶繁茂的花园里荡秋千飞起。下方,一位躲在灌木丛中的年轻男子抬头窥看她的裙底;她的拖鞋朝他飞去;阴影里一位年长的男子在拉动绳索。</p>
      <p>这就是<b>洛可可</b>:粉彩色调、羽毛般轻柔的笔触、弯曲的线条,以及为贵族赞助人创作的私密而俏皮的情色题材。一座丘比特雕像把手指放在唇上:保守秘密。花园的枝叶像舞台布景一样框住这个场景。</p>
      <p>传统说法是,这幅画由圣朱利安男爵委托,他要求画他的情妇荡着秋千,由一位主教推着,而他自己在一旁观看(另一位画家拒绝了这个委托)。这类为私密房间创作的作品,后来成了旧制度轻浮的象征;不到一代人的时间,新古典主义就以道德上的严肃拒绝了它们。</p>
      <p>考试中:洛可可与新古典主义的对照(比较 ${work(103).title}),以及赞助人在题材上的作用。</p>
      <p>这张图让 ${red("女子和她的拖鞋")} 荡过 ${blue("她藏起来的情人")}。</p>`,
    fig: "向上荡起,拖鞋飞出",
  },
  {
    kicker: '4.1', title: "蒙蒂塞洛", sub: "托马斯·杰斐逊的住宅:弗吉尼亚的罗马与帕拉第奥", ...S(102),
    body: `
      ${plate(102)}
      <p class="lede">杰斐逊在夏洛茨维尔附近的山顶上亲自设计了自己的住宅,于 ${M.MONTICELLO.begun} 开工,并在 ${M.MONTICELLO.remodel} 至 ${M.MONTICELLO.done} 间重建和扩建。</p>
      <p>西立面有一个神庙式的<b>门廊</b>(${M.MONTICELLO.columns} 根多立克柱和一个山花)和一座建在八边形鼓座上的<b>穹顶</b>,二者都取自罗马建筑和文艺复兴建筑师<b>安德烈亚·帕拉第奥</b>,杰斐逊拥有他的著作;改建后的住宅也让人想起他出任驻法公使时见到的巴黎城市宅邸。这座砖砌住宅有三层,却被做得看上去像一层。室内有他设计或改造的装置:一台送菜升降机、一座两面钟、一台用来复制信件的复写机。</p>
      <p>古典形式意味着罗马共和国:一个新的共和国把自己装扮成旧共和国的建筑。蒙蒂塞洛也是一座由被奴役者耕作的种植园,他们的住所和作坊沿着桑树路(Mulberry Row)排开;它今天的意义也包含他们。</p>
      <p>考试要点:新古典主义建筑作为政治宣言,以及这一时期的复兴风格。</p>
      <p>这张图把住宅升起来:先是砖砌主体,然后是 ${blue('portico')},再是 ${red('dome')}。</p>`,
    fig: "主体、门廊、穹顶",
  },
  {
    kicker: '4.1', title: "《荷拉斯兄弟之誓》", sub: "雅克-路易·大卫:责任高于家庭", ...S(103),
    body: `
      ${plate(103)}
      <p class="lede">三兄弟宣誓为罗马战斗,至死方休,对手是敌对城邦的三名勇士;他们的父亲举起他们的剑。右边,家中的女子们悲痛得瘫倒:其中一人与敌方的一人订了婚。</p>
      <p>大卫的<b>新古典主义</b>是一种清晰的风格:浅浅的舞台,人物像浮雕一样排成一列,身后三座拱门(每组人物各一座),轮廓硬朗,表面平滑,光线冷峻。构图以对比来读:兄弟们笔直、绷紧、伸出的手臂,对照女子们柔软、弯曲、瘫软的身体,${M.HORATII.brothers} 把剑居于中心。</p>
      <p>题材来自罗马早期历史(李维),经由一部法国戏剧转手而来。这幅画受王室委托,在 ${M.HORATII.salon} 年沙龙展出;它为国家牺牲的主题很快被解读为对法国大革命公民美德的呼唤,大卫本人参与了那场革命。</p>
      <p>考试中:新古典主义风格及其道德目的;沙龙作为观众;比较 ${work(101).title}。</p>
      <p>这张图:${red("兄弟、他们的手臂和剑")},${blue("女子们")},在三座拱门里。</p>`,
    fig: "伸向剑的手臂",
  },
  {
    kicker: '4.1', title: "《乔治·华盛顿》", sub: "让-安托万·乌东:一位放下佩剑的将军", ...S(104, 'fasces'),
    body: `
      ${plate(104)}
      <p class="lede">弗吉尼亚州议会在 ${M.HOUDON.asked} 年委托制作一座华盛顿像,法国雕塑家乌东于 ${M.HOUDON.visit} 年来到弗农山庄,为他制作面部石膏模并测量身材。这件大理石像立在弗吉尼亚州议会大厦里,那座建筑由杰斐逊设计。</p>
      <p>华盛顿以<b>对立式平衡</b>(contrapposto)站立,像一座古代雕像,但穿的是他自己的军装,而不是托加。他的左手搭在一束<b>束棒</b>上,那是罗马的一捆 ${M.HOUDON.rods} 根杆,每个最初的州一根;他的佩剑挂在上面。身后立着一把犁;他手里拿着手杖。</p>
      <p>犁指向<b>辛辛纳图斯</b>,那位罗马人离开农场去领导,然后放弃权力回到农场:华盛顿在战后辞去了军职。古典的形式与现代的服装相结合,使一位在世公民的肖像成了关于共和美德的宣言。</p>
      <p>考试中:新古典主义雕塑与新生的美利坚共和国;比较蒙蒂塞洛。</p>
      <p>这张图让雕像旋转:${red("束棒")},${blue("犁")}。</p>`,
    fig: "一位对立式平衡姿态的公民",
  },
  {
    kicker: '4.1', title: "《自画像》", sub: "伊丽莎白·路易丝·维热-勒布伦:王后们的画家,流亡中", ...S(105),
    body: `
      ${plate(105)}
      <p class="lede">革命前法国最重要的肖像画家画下工作中的自己:手持调色板,画笔举起,望向我们,面前的画架上是一幅王后玛丽·安托瓦内特的肖像。</p>
      <p>她多次为王后作画,是皇家学院的成员,是极少数获准入会的女性之一。革命到来时她离开了法国(${M.VIGEE.fled}),在罗马画下这幅画,为佛罗伦萨那批艺术家自画像收藏而作,这批收藏如今在乌菲齐美术馆,对任何画家都是一种荣誉。</p>
      <p>这幅肖像是一种主张:一位女性作为职业艺术家,技艺高超而成功,而当时女性接受训练(尤其是人体研究)的机会十分有限。画架上的王后是忠诚的表示,也是对她声名的提醒,画于流亡之中。</p>
      <p>考试中:女性艺术家获得认可;自画像作为自我呈现。</p>
      <p>这张图:${red("她的目光和画笔")},${blue("画架上的肖像")}。</p>`,
    fig: "画家与王后",
  },
  {
    kicker: '4.1', title: "《大宫女》", sub: "让-奥古斯特-多米尼克·安格尔:新古典主义的线条,东方主义的幻想", ...S(107),
    body: `
      ${plate(107)}
      <p class="lede"><b>宫女</b>(odalisque)指土耳其后宫中的女子。安格尔画了一名斜倚的宫女,从背后看去,她回头望向我们;周围是丝绸、孔雀羽毛扇和水烟壶。</p>
      <p>安格尔是大卫的学生,也是线条、光滑的画面和理想形体的拥护者。但为了曲线之美,他拉长了她的后背,压平了她所在的空间,并把她的四肢摆成不可能的角度;${M.ODALISQUE.salon} 年沙龙展之后,一位评论家讥讽说她多了三节脊椎骨。</p>
      <p>这幅画属于<b>东方主义</b>:欧洲人创作的关于北非和中东的图像,大多没有第一手的了解,把“东方”想象成异域的、感官的、永恒不变的。安格尔从未去过那里。如今的学者在殖民主义的背景下解读这类图像(法国于 1830 年入侵阿尔及利亚)。</p>
      <p>考试要点:新古典主义风格用于浪漫主义题材;凝视;殖民接触带来的对其他文化的认识。</p>
      <p>这张图先画出 ${blue("一条长度正常的背")},再画出 ${red("安格尔画出的那条")}。</p>`,
    fig: "一条过长的背",
  },
  {
    kicker: '4.1', title: "《自由引导人民》", sub: "欧仁·德拉克洛瓦:七月革命,既是寓言也是新闻", ...S(108),
    body: `
      ${plate(108)}
      <p class="lede">${M.JULY.year} 年 7 月巴黎街头持续 ${M.JULY.days} 天的战斗推翻了查理十世国王。德拉克洛瓦画出<b>自由</b>,一位戴弗里吉亚帽的寓意女子,一手持三色旗,一手持滑膛枪,带领人民越过路障。</p>
      <p>构图是一座<b>金字塔</b>:死者在底部,自由与旗帜在顶点。她周围是革命中的各个阶层:一个戴礼帽的男人(常被解读为资产阶级),一个拿军刀的工人,一个拿两把手枪的男孩。巴黎圣母院的塔楼从烟雾中升起:这是巴黎,是当下。</p>
      <p>这就是<b>浪漫主义</b>:松动而充满活力的笔触,浓烈的色彩,情感,把当天的事件处理成历史画的规模。自由既是古代的女神,也是街头真实的女子。新政府买下了这幅画,随后又很快因为它太具煽动性而不让公众看到。</p>
      <p>考试中:浪漫主义与新古典主义的对照(色彩与情感对线条与理性);艺术与政治革命。</p>
      <p>这张图:${red("自由与金字塔")},${blue("旗帜和巴黎圣母院")}。</p>`,
    fig: "由躯体构成的金字塔",
  },
  {
    kicker: '4.1', title: "威斯敏斯特宫", sub: "查尔斯·巴里与 A. W. N. 普金:哥特式外衣的议会大厦", ...S(112),
    body: `
      ${plate(112)}
      <p class="lede">旧宫在 ${M.WESTMINSTER.fire} 年烧毁。新宫的竞赛要求哥特式或伊丽莎白式的设计;查尔斯·巴里在 ${M.WESTMINSTER.won} 年胜出,由 A. W. N. 普金绘制哥特式细部。</p>
      <p>这座建筑同时是两个想法。巴里的平面规整而对称,围绕着中央大厅,这是一种古典的建筑秩序方式。普金则从里到外为它盖上了<b>哥特复兴</b>的装饰:扶壁、小尖塔、窗花格,直到瓷砖和门把手。据说普金把这个结果称作“全是希腊式的,先生;古典的躯体上配着都铎式的细部。”两端各立一座塔:维多利亚塔和钟塔,钟塔如今叫伊丽莎白塔,是大本钟的所在。</p>
      <p>为什么是哥特式?它被看作英国的民族风格,是议会诞生的中世纪王国的建筑,(在普金看来)也是基督教社会的建筑。它是 CED 点名的<b>复兴风格</b>之一。</p>
      <p>考试中:历史复兴与民族认同;比较蒙蒂塞洛的古典复兴。</p>
      <p>这张图:${blue("巴里的对称平面")},以及升起在其上的 ${red("普金的哥特式外皮")}。</p>`,
    fig: "古典的躯体,哥特式的外皮",
  },
  {
    kicker: '4.1', title: "碎石工", sub: "古斯塔夫·库尔贝:劳动,真人大小", ...S(113),
    body: `
      ${plate(113)}
      <p class="lede">一位老人和一个男孩在为一条路敲碎并搬运石头。他们的衣服破烂,脸转向一边或被遮住;身后的山坡挡住了天空。</p>
      <p>库尔贝把他们画成真人大小,画在专为历史画保留的尺寸的画布上,这正是挑衅所在。<b>现实主义</b>只画艺术家看得到的东西:从事普通劳动的普通人,不美化他们,也不让他们代表某种美德。库尔贝在路边看到这两个人,让他们到画室里摆姿势。两个年龄暗示着一种终身的刑罚:男孩将变成老人。</p>
      <p>1850–51 年沙龙展出时,正值 1848 年革命之后,它被解读为一幅关于农村贫困的政治画;库尔贝的社会主义者朋友蒲鲁东称赞了它。这幅画于 ${M.STONE.lost} 年在德累斯顿附近的二战中被毁;现在只能通过照片了解它。</p>
      <p>考试中:现实主义的题材和尺幅,以及沙龙对打破传统的艺术的接受。</p>
      <p>这张图:${red("老人和他的锤子")},${blue("男孩")}。</p>`,
    fig: "两个年龄的劳动",
  },
  {
    kicker: '4.1', title: "圣拉扎尔车站", sub: "克劳德·莫奈:蒸汽、钢铁、玻璃与光", ...S(116),
    body: `
      ${plate(116)}
      <p class="lede">一列火车在铁和玻璃的屋顶下驶入巴黎的圣拉扎尔火车站;蒸汽和烟雾充满车棚,光线在其中变幻。</p>
      <p>莫奈在 ${M.LAZARE.show} 年画了约 ${M.LAZARE.canvases} 幅火车站画布,并在当年的第三届<b>印象派</b>展览上展出了其中几幅。主题是现代生活(铁路、城市、速度),以及某一瞬间光与大气的效果:快速、破碎的笔触,色彩并置,蒸汽既是灰色,也是蓝色和紫色。</p>
      <p>印象派画家在沙龙之外自己办展,通过画商出售:这就是 CED 所描述的艺术新体系。在不同时间画同一个主题,即系列画,成了莫奈的方法。</p>
      <p>考试中:印象派、工业和现代城市;这件作品对后来艺术家的影响(CED 要问它引出了什么)。</p>
      <p>这张图:${red("铁和玻璃的车棚")},${blue("蒸汽")} 升起并变化。</p>`,
    fig: "铁与玻璃下的蒸汽",
  },
  {
    kicker: '4.1', title: "《从圣伊莎贝尔山坡看墨西哥谷地》", sub: "何塞·玛丽亚·贝拉斯科:一个国家的风景", ...S(118),
    body: `
      ${plate(118)}
      <p class="lede">从城市以北的山坡望去,墨西哥山谷在眼前展开:平原、特斯科科湖、墨西哥城,地平线上是波波卡特佩特火山和伊斯塔西瓦特尔火山。</p>
      <p>贝拉斯科在墨西哥城的圣卡洛斯学院师从意大利风景画家欧金尼奥·兰德西奥,并一再描绘这座山谷。他的景观十分准确:地质、植物和光线都像科学家那样研究(他也是博物学家),并从高处视点铺展成广阔的<b>全景</b>。</p>
      <p>在独立和十九世纪的战争之后,贝拉斯科的风景画给了墨西哥一个关于自身的形象:阿兹特克首都的山谷和现代国家的首都同在一幅景中,它的历史写在它的土地上。他的作品作为墨西哥的艺术在国际博览会上于国外展出。</p>
      <p>考试中:风景与民族认同(比较 ${work(109).title});美洲的学院派训练。</p>
      <p>图中:从山坡望向 ${red("城市")} 的长长景观,旁边是 ${blue("湖")}。</p>`,
    fig: "一座山谷、一座城市、两座火山",
  },
  {
    kicker: '4.1', title: "星月夜", sub: "文森特·梵高:圣雷米疗养院望出去的夜空", ...S(120),
    body: `
      ${plate(120)}
      <p class="lede">旋转的天空,${M.STARRY.stars} 颗星星带着光晕,一弯新月悬在一座小村庄上方;前景中,一棵柏树像一团黑色的火焰升起。</p>
      <p>梵高 1889 年六月在普罗旺斯圣雷米的疗养院画下此画,他是自己入院的。它以窗外的景色为基础,但村庄和柏树是后来加上并重新安排的:这幅画是白天凭记忆和想象画的。</p>
      <p>这是<b>后印象派</b>:像印象派那样使用可见的笔触和纯色,但目的是表达感受,而不是记录一种效果。笔触厚重而有节奏(<b>厚涂</b>,impasto),颜料的线条带着动势穿过天空。柏树是墓地之树,把大地与天空连在一起;教堂尖塔让人想起他少年时代的荷兰。</p>
      <p>考试中:从印象派到表现;风格如何传达情感;比较 ${work(122).title}。</p>
      <p>图中:${red("旋涡、星星和月亮")},${blue("柏树和尖塔")}。</p>`,
    fig: "旋涡、星星、柏树",
  },
  {
    kicker: '4.1', title: "梳妆", sub: "玛丽·卡萨特:在巴黎制作的日本版画", ...S(121),
    body: `
      ${plate(121)}
      <p class="lede">一位背对我们的女子在镜前梳理头发:一个私密的日常瞬间,用寥寥几根干净的线条和平涂的色块画成。</p>
      <p>卡萨特是一位美国人,在巴黎与印象派画家共事,她在 ${M.CASSATT.show} 年于巴黎美术学院看到一场大型日本<b>浮世绘</b>木版画展览后,创作了一套 ${M.CASSATT.set} 幅彩色版画。她借鉴了它们平涂的色彩、图案化的表面、裁切而倾斜的视角,以及表现女性日常生活的题材。</p>
      <p>但她做的不是木刻。她用的是凹版,在铜版上制作:<b>干刻法</b>(drypoint),用针直接在版上划出线条;以及<b>飞尘腐蚀法</b>(aquatint),用树脂粉层使墨均匀地留在版上形成色调;颜色由手工在版上上墨。结果是她自己对两种传统的融合。</p>
      <p>考试中:<b>日本主义</b>(Japonisme,日本艺术对西方艺术的影响)、版画技法、女性艺术家。</p>
      <p>图中:先是 ${red("干刻线条")},然后是 ${blue("飞尘腐蚀的色调")}。</p>`,
    fig: "先线条,后色调",
  },
  {
    kicker: '4.1', title: "呐喊", sub: "爱德华·蒙克:看得见的焦虑", ...S(122),
    body: `
      ${plate(122)}
      <p class="lede">日落时分,在峡湾上方的一座桥上,一个脸如骷髅的人影抱着头尖叫;天空和海岸以红、橙、蓝的色带在他周围弯曲。另外两个人继续往前走,毫不受影响。</p>
      <p>蒙克写道,日落时散步,他感到一声无尽的尖叫穿过自然。栏杆沿陡峭的对角线向后冲去;人物的身体像风景的线条一样摇摆,所以这声尖叫仿佛充满了一切。颜色不是描述,而是感受。</p>
      <p>蒙克做过好几个版本(油画、粉彩,以及使这一形象传播开来的石版画);这一幅是纸板上的蛋彩和蜡笔,藏于奥斯陆。它属于<b>象征主义</b>,并预示着<b>表现主义</b>:关于内心状态的艺术,关于弗洛伊德时代几十年间的现代焦虑与疏离。</p>
      <p>考试中:表现与情感;比较 ${work(120).title};图像在版画中的复制。</p>
      <p>图中:${red("尖叫的人影")},${blue("天空的色带")} 在它周围移动。</p>`,
    fig: "天空中的尖叫",
  },
  {
    kicker: '4.1', title: "我们从哪里来?我们是谁?我们到哪里去?", sub: "保罗·高更:在塔希提画下的壁画般大小的追问", ...S(123),
    body: `
      ${plate(123)}
      <p class="lede">A frieze about ${(M.GAUGUIN.w / 100).toFixed(1)} m long: Tahitian figures in a landscape, to be read from right to left, from a sleeping baby, through a figure reaching for fruit at the centre, to an old woman near death at the left.</p>
      <p>Gauguin left France for Tahiti looking for what he imagined as a purer, “primitive” life outside Europe. He painted this as his testament, saying he meant to die after it (he later wrote of attempting suicide). An idol stands at the back, the “Beyond”; the title is written in a yellow corner, as on a worn fresco.</p>
      <p>Style: flat areas of strong, unnatural colour, outlines, simplified forms (<b>Synthetism</b>), meant to carry ideas, not to record a scene: Post-Impressionism moving toward Symbolism. Its context is colonial: French Polynesia was a French colony, and Gauguin’s vision of it was a European fantasy, a point scholars now stress.</p>
      <p>On the exam: Post-Impressionism and colonialism; reading a large narrative composition.</p>
      <p>The figure: ${red("阅读,从右到左")}, past ${blue("偶像")}.</p>`,
    fig: "出生、生活、死亡,从右到左",
  },
  {
    kicker: '4.1', title: "圣维克多山", sub: "保罗·塞尚:用色彩构筑的风景", ...S(125),
    body: `
      ${plate(125)}
      <p class="lede">艾克斯普罗旺斯附近的那座山,是塞尚的家乡,他用油彩和水彩画了它超过 ${M.CEZANNE.times} 次。在这幅晚期的景象中,下方的山谷是由色块拼成的马赛克。</p>
      <p>塞尚想把印象派变成“坚实而持久的东西,像博物馆里的艺术”。他用短而平行的笔触把风景构筑成冷暖不同的色彩<b>平面</b>,这些平面进退起伏,不靠线条或传统透视就造出了深度。近处与远处都被系在画布的平面上。</p>
      <p>在 1904 年的一封信中,他建议“用圆柱体、球体、圆锥体”来处理自然。毕加索和布拉克以他的平面和多重视点为起点,发展出<b>立体主义</b>:塞尚常被称为从十九世纪通往现代艺术的桥梁。</p>
      <p>考试中:后印象派及其对立体主义的影响(比较 ${work(126).title} 和 ${work(130).title})。</p>
      <p>图中先铺出 ${blue("色块")},然后是 ${red("山")}。</p>`,
    fig: "先色彩平面,后山",
  },
  {
    kicker: '4.1', title: "亚维农少女", sub: "巴勃罗·毕加索:打碎画面的画", ...S(126),
    body: `
      ${plate(126)}
      <p class="lede">${M.DEMOISELLES.figures} 个裸体女人在妓院里(标题指的是巴塞罗那的一条街),面对观者,画布约 ${(M.DEMOISELLES.w / 100).toFixed(1)} 米见方。她们的身体被分解成尖锐的平面;空间被打碎。</p>
      <p>毕加索抛弃了单点透视和明暗塑造:蹲坐的人物同时露出背部和脸。左侧和中间三人的脸让人想起古代<b>伊比利亚</b>雕塑;右侧两人的脸像非洲面具,毕加索曾在巴黎特罗卡德罗的民族志博物馆见过它们。</p>
      <p>这幅画连他的朋友们也感到震惊;直到 ${M.DEMOISELLES.shown} 年才公开展出。它是迈向<b>立体主义</b>的一步,也是 CED 主题的关键例证:艺术家因殖民而接触其他文化并受到影响:非洲物品作为殖民战利品来到巴黎,毕加索看重的是它们的形式和力量,而不是制作者所赋予的意义。</p>
      <p>考试中:立体主义的开端(源自塞尚)、原始主义与挪用、凝视。</p>
      <p>图中:${red("面具般的脸")},${blue("伊比利亚式的脸")},在不断移动的平面上。</p>`,
    fig: "五个人物,被分解成平面",
  },
  {
    kicker: '4.1', title: "《吻》(克里姆特)", sub: "古斯塔夫·克里姆特:维也纳的金箔", ...S(128),
    body: `
      ${plate(128)}
      <p class="lede">一对恋人在开满鲜花的草地边缘拥抱,裹在同一件金色长袍里,画在边长 ${M.KLIMT.cm} cm 的方形画布上;他们身后是一片金色。</p>
      <p>身体几乎消失在图案中:男人的长袍上是黑白<b>矩形</b>,女人的则是<b>圆形</b>和花朵。只有脸、手和脚有明暗塑造。克里姆特使用了真正的<b>金箔</b>,让人想起他在拉韦纳见过的拜占庭马赛克的金色底子,以及他父亲的金饰雕刻手艺。</p>
      <p>克里姆特领导了<b>维也纳分离派</b>,这些艺术家脱离了学院(其口号是“每个时代有它的艺术,艺术有它的自由”)。奥地利政府在 1908 年画作尚未完成时就买下了它。它属于现代主义中装饰性的、象征主义的一路,即维也纳的<b>新艺术运动</b>。</p>
      <p>考试中:把它与布朗库西同一时期创作的 ${work(129).title} 作比较:两种截然不同的、合二为一的恋人形象。</p>
      <p>图中:${red("他的矩形")},${blue("她的圆形")},在金色之上。</p>`,
    fig: "矩形与圆形",
  },
  {
    kicker: '4.1', title: "葡萄牙人", sub: "乔治·布拉克:分析立体主义与模板字母", ...S(130),
    body: `
      ${plate(130)}
      <p class="lede">勒阿弗尔一家酒吧里的一位葡萄牙吉他手,被分解成棕色和灰色的小块相互重叠的半透明平面,使人物与背景融成一个闪烁的表面。</p>
      <p>这是<b>分析立体主义</b>,由布拉克和毕加索在 1909–1912 年并肩探索出来:对象被分析为同时从多个视点看到的小面;色彩被削减,以显露结构。仍能找到一座由平面构成的金字塔、吉他的音孔和几根琴弦。</p>
      <p>布拉克在画上用模板印上字母和数字(顶部是“D BAL”,下方是数字):这些平面的符号贴在画面表面,而其他一切似乎都在后退。它们是绘画中最早出现的模板字母之一,这种商业技术预示着拼贴,以及把画看作物体而不是窗户。</p>
      <p>考试中:立体主义及其对塞尚的承袭;字母如何改变画面空间;比较 ${work(126).title}。</p>
      <p>图中:小面的网格、${blue("吉他手的金字塔")} 和 ${red("模板字母")}。</p>`,
    fig: "小面,上面是字母",
  },
  {
    kicker: '4.1', title: "金鱼", sub: "亨利·马蒂斯:四条红鱼及其互补色", ...S(131),
    body: `
      ${plate(131)}
      <p class="lede">${M.GOLDFISH.fish} 条红橙色金鱼在小圆桌上的玻璃鱼缸里游转,周围是植物和花朵。</p>
      <p>马蒂斯把互补色并置在一起:红橙色的鱼对着叶子的绿色,使每种颜色都显得更强烈。空间是故意不一致的:桌面是从上方看的,朝我们倾斜,而鱼缸和鱼是从侧面看的。鱼被看了两次,一次透过玻璃,一次映在水面。</p>
      <p>马蒂斯是<b>野兽派</b>(因色彩而得名“野兽”)的领袖,他追求一种平衡而宁静的艺术。他于 1912 年在摩洛哥丹吉尔小住之后画了这幅画;金鱼是闲适与沉思的象征,出现在他这些年的许多作品中。俄罗斯收藏家谢尔盖·休金买下了它;它现藏莫斯科。</p>
      <p>考试中:色彩作为表现;压平的多重视点(比较塞尚);收藏家的作用。</p>
      <p>图中:${red("鱼")},${blue("桌面和植物")}。</p>`,
    fig: "鱼从侧面看,桌子从上面看",
  },
  {
    kicker: '4.1', title: "即兴28号(第二版)", sub: "瓦西里·康定斯基:色彩即音乐", ...S(132),
    body: `
      ${plate(132)}
      <p class="lede">白色背景上的黑色线条和迸发的色彩,边缘处有一些勉强可辨的东西(大炮、船、人物的痕迹):最早接近完全<b>抽象</b>的画作之一。</p>
      <p>康定斯基是一位在慕尼黑的俄国人,他像音乐那样给作品命名:<b>即兴</b>(Improvisations)出自内心感受、自发而成;印象(Impressions)来自自然;构成(Compositions)是经过计划的。在他的著作<i>论艺术的精神</i>(日期标为 1912)中,他主张色彩和形式像声音一样直接作用于灵魂:黄色响亮,蓝色深沉。</p>
      <p>CED 把抽象列为现代主义的运动之一。对康定斯基来说,这是一个精神目标:让绘画摆脱物质世界。他是<b>青骑士</b>(Der Blaue Reiter)团体的创始人之一。一些学者把画面的两半解读为灾难与希望、天启与更新。</p>
      <p>考试中:抽象及其精神性和音乐性的理论;比较 ${work(136).title}。</p>
      <p>图中:${red("暖色")} 和 ${blue("冷色")},像音符一样跳动。</p>`,
    fig: "色彩的音符",
  },
  {
    kicker: '4.1', title: "军人自画像", sub: "恩斯特·路德维希·基希纳:战争的创伤", ...S(133),
    body: `
      ${plate(133)}
      <p class="lede">基希纳画下身穿军装的自己,目光空洞,举着流血的右手残端,那是他的作画之手。他身后站着一位裸体模特和一块画布。</p>
      <p>他从未失去这只手。他于 1915 年自愿参军,在训练中精神崩溃;截肢是一个隐喻:战争切断了他的绘画能力、他的创造力、他的男子气概。模特和空白的画布是他再也够不到的东西。</p>
      <p>基希纳是<b>桥社</b>(Die Brücke)的创始人之一,这是 1905 年在德累斯顿成立的<b>德国表现主义</b>团体。它的风格:刺眼而不自然的色彩、压平而有棱角的形体、变形的身体,受到非洲和大洋洲艺术以及德国木刻的影响。在这里,这种风格承载着创伤。</p>
      <p>考试中:表现主义与第一次世界大战;艺术作为对战争的回应(比较 ${work(134).title})。</p>
      <p>图中:${blue("军装")},${red("被截去的手")}。</p>`,
    fig: "作画的手,不见了",
  },
  {
    kicker: '4.1', title: "红、蓝、黄构图", sub: "皮特·蒙德里安:追求普遍和谐的网格", ...S(136),
    body: `
      ${plate(136)}
      <p class="lede">右上方一个大红方块,左下方一个小蓝方块,右下方一小条黄色,白色区域,以及粗细不同的黑线:再没有别的。</p>
      <p>蒙德里安把绘画简化为它的要素:直线、直角、三原色,以及非彩色的白、灰、黑。平衡来自<b>不对称</b>:大红色的分量由小而强烈的蓝色和黄色以及线条来回应。</p>
      <p>他称之为<b>新造型主义</b>,属于 1917 年成立的荷兰<b>风格派</b>运动。受通神论的影响,他相信这种纯粹的关系可以表达现象背后的普遍和谐,而这样的艺术指向一个和谐的社会。它的网格后来扩展到建筑、家具和平面设计。</p>
      <p>考试中:抽象;将 ${work(132).title}(自发的)与这幅(精确的)作比较。</p>
      <p>图形先画出线条,然后是 ${red("红色")} 和 ${blue("蓝色")}(黄色用灰色表示)。</p>`,
    fig: "先线条,后色彩",
  },
  {
    kicker: '4.1', title: "丛林", sub: "威尔弗雷多·拉姆:一种非裔古巴的现代主义", ...S(142),
    body: `
      ${plate(142)}
      <p class="lede">高高的甘蔗秆,其间是脸如面具、四肢细长、身体像植物和动物的人物,一个挨着一个,挤满画面。</p>
      <p>拉姆是古巴人,有华人、非洲和欧洲血统,他在巴黎与毕加索和超现实主义者一起工作,1941 年回到古巴。他用立体主义的分解和超现实主义的混合形体,从内部描绘非裔古巴文化:这些人物让人联想到桑特里亚教的<b>奥里莎</b>(orishas),而甘蔗是殖民种植园的作物,被奴役的非洲人被迫在那里劳作。</p>
      <p>毕加索是把非洲面具当作形式来借用,拉姆则把它们当作自己的遗产,这是对<b>原始主义</b>的回答;他说他想画出自己国家的戏剧。这幅画是纸上水粉,后来裱在画布上;现代艺术博物馆于 1945 年买下了它。</p>
      <p>考试中:文化互动(比较 ${work(126).title});殖民主义及其遗留;欧洲以外的现代主义。</p>
      <p>图中:${blue("甘蔗")},以及其中的 ${red("面具脸的人物")}。</p>`,
    fig: "甘蔗丛中的人物",
  },
  {
    kicker: '4.1', title: "新堡郡住宅", sub: "文丘里、劳赫与斯科特·布朗:一座后现代住宅", ...S(152),
    body: `
      ${plate(152)}
      <p class="lede">特拉华树林中的一座住宅,为热衷观鸟的三口之家而建:一个宽大的、铺着木瓦的山墙,前面是一道开着拱洞的平面屏墙,像招牌一样与房子脱开。</p>
      <p>这道屏墙没有任何结构作用:它是附加的立面,是“房子”和历史的符号,文丘里追溯到奥地利巴洛克。后面立着矮胖、卡通式的柱子;室内,一间拱顶音乐室里有一架管风琴和彩绘拱券。大窗户让早餐室对着鸟儿敞开。木框架和灰泥,而不是钢和玻璃。</p>
      <p>这是<b>后现代主义</b>,CED 说它向国际式风格发起了挑战。文丘里用“少则乏味”回应密斯的“少即是多”(见于他的著作<i>建筑的复杂性与矛盾性</i>,1966 年);他与丹尼斯·斯科特·布朗一起主张装饰、象征、机智和普通的美国景观。</p>
      <p>考试中:后现代主义对现代主义(比较 ${work(146).title} 和 ${work(135).title});带着反讽使用的历史参照。</p>
      <p>图中:${blue("山墙住宅")},以及 ${red("拱形屏墙")} 从它的正面滑开。</p>`,
    fig: "一道与房子脱开的立面",
  },
  // ---------- 4.2 ----------
  {
    kicker: '4.2', title: "Y no hai remedio(而且无能为力)", sub: "弗朗西斯科·德·戈雅,《战争的灾难》,第 15 幅", ...S(106),
    body: `
      ${plate(106)}
      <p class="lede">一个被绑在柱子上、蒙着眼睛的男人面对行刑队的步枪,枪管从右侧边缘伸进来;他身后其他人在等待轮到自己;脚边躺着一具尸体。</p>
      <p>1808 年,拿破仑的军队入侵西班牙,半岛战争给双方都带来了暴行。西班牙国王的宫廷画家戈雅用一套版画<b>Los Desastres de la Guerra</b>(《战争的灾难》)加以记录,这套作品从 1810 年一直做到 1820 年代。士兵们没有面孔;受害者却是个体。标题是苦涩的评语:“再也无能为力了。”</p>
      <p>他用了<b>蚀刻</b>(用酸在铜版上腐蚀出线条)、干刻法、雕刻刀和打磨:版画,一种可以印制多份的媒介。但这套作品过于危险,无法出版:它直到 ${M.GOYA.published} 年才问世,距他去世已 ${M.GOYA.published - M.GOYA.died} 年,共 ${M.GOYA.plates} 幅。</p>
      <p>考试中:目的和受众(为见证而作、数十年未出版的作品);与戈雅的油画<i>1808年五月三日</i>相比较。</p>
      <p>图中:${red("受害者")},以及从边缘伸进来的 ${blue("步枪")}。</p>`,
    fig: "从边缘伸出的步枪",
  },
  {
    kicker: '4.2', title: "《牛轭湖》", sub: "托马斯·科尔:荒野与垦殖之地", ...S(109),
    body: `
      ${plate(109)}
      <p class="lede">从马萨诸塞州的霍利奥克山望去,一场雷暴过后:左边是狂野的森林和暴风云下被击毁的树;右边是阳光照耀的山谷,农田围绕着康涅狄格河的一个大弯,即牛轭湖。</p>
      <p>一条对角线把画布分成<b>荒野</b>和<b>耕地</b>两部分。科尔把自己画在底部,一个守着画架的小小人影,朝我们望来。自然的规模与戏剧性,风暴的过去,是浪漫主义的<b>崇高</b>;宁静的山谷则是田园。</p>
      <p>科尔创立了<b>哈得孙河画派</b>,这是美国第一个风景画运动。他为在纽约的国家设计学院展出而画了这幅画,一幅向公众证明自己的大型展示作品。一些学者把远处开垦过的山坡解读为希伯来文字母(“Noah”,即诺亚,或倒过来读是“全能者”),这会使这片土地成为一部圣典;这种解读尚有争议。这幅画是在庆祝美国的进步,还是在对它发出警告?两种解读都有。</p>
      <p>考试中:风景与民族认同;美国的浪漫主义;比较 ${work(118).title}。</p>
      <p>图中:${blue("荒野与风暴")},${red("牛轭湖与农田")}。</p>`,
    fig: "一边是荒野,一边是垦殖地",
  },
  {
    kicker: '4.2', title: "《奴隶船》", sub: "J. M. W. 透纳:一场台风,与一桩罪行", ...S(111),
    body: `
      ${plate(111)}
      <p class="lede">一艘船在血红色的落日下驶入风暴;前景中翻腾的海里,戴着镣铐的腿和手沉了下去,鱼和鸟围拢过来。</p>
      <p>透纳回想的是 ${M.ZONG.year} 年的<b>宗号</b>惨案:一艘英国奴隶船的船长把约 ${M.ZONG.dead} 名生病和奄奄一息的非洲人扔下海,好让船主索取保险赔偿。这幅画于 ${M.ZONG.ra} 年在皇家艺术学院展出,当时世界反奴隶制大会正在伦敦召开:英国已在其殖民地废除了奴隶制,但贩奴贸易仍在别处继续。</p>
      <p>透纳的风格是浪漫主义的,近乎抽象:色彩和光把形体溶解成漩涡,自然的<b>崇高</b>力量映照着人类的残酷。批评家看法不一;评论家约翰·罗斯金拥有这幅画,并满怀钦佩地写到它。</p>
      <p>考试中:有道德和政治目的的艺术;崇高;松动而富于表现的处理如何塑造意义。</p>
      <p>这张图:${blue("船")} 继续航行,${red("溺水者")} 在浪里。</p>`,
    fig: "船继续航行",
  },
  {
    kicker: '4.2', title: "奥林匹亚", sub: "爱德华·马奈:回望的维纳斯", ...S(115),
    body: `
      ${plate(115)}
      <p class="lede">一位裸体女子斜倚在床上,直直地望着我们。一位女仆给她送来一束花,是一位客人送的;一只黑猫在她脚边弓起背。</p>
      <p>马奈的姿势取自提香的<i>《乌尔比诺的维纳斯》</i>(${M.OLYMPIA.titian}),但把女神变成了一位现代的巴黎高级妓女:奥林匹亚是妓女中常见的名字,她的拖鞋、丝带、手镯和兰花都是时尚的标志。提香画中象征忠诚的睡犬,变成了警觉的猫。模特是维多琳·默朗;女仆则由一位名叫劳尔的女子摆姿势。</p>
      <p>平板而刺眼的光线,几乎没有明暗塑造,硬朗的轮廓,以及直率而带有挑衅的目光:在 ${M.OLYMPIA.salon} 年沙龙上,批评家和人群都被激怒了,不得不派守卫保护这幅画。观者被安排成了那位客人。此后学者们追问起这位女仆,一位被安排了仆人角色的黑人女子,把她当作这幅画意义的一部分。</p>
      <p>考试中:对打破传统的艺术怀有敌意的观众;对对一位古代大师的挪用;凝视。</p>
      <p>这张图:${red("奥林匹亚的目光")} 从画中投出,${blue("女仆")} 在后面。</p>`,
    fig: "向外望着我们的目光",
  },
  {
    kicker: '4.2', title: "加来义民", sub: "奥古斯特·罗丹:六个人,与我们同高", ...S(119),
    body: `
      ${plate(119)}
      <p class="lede">${M.BURGHERS.siege} 年,在百年战争期间,英格兰国王爱德华三世提出,如果被围困的加莱有六位主要市民献出自己赴死,就饶过全城。六人自愿前往;王后的求情救了他们。</p>
      <p>这座城市在 ${M.BURGHERS.asked} 年委托制作一座纪念碑,原本期待一个英雄形象。罗丹却做了 ${M.BURGHERS.men} 个青铜人像,比真人更大,每个人独自面对自己的恐惧与决心,赤着脚,穿着粗麻布衣,脖子上套着绳子,其中一人手里捧着城门的钥匙。他们的身体粗糙,手和脚放大了,表面带着黏土塑造的痕迹。</p>
      <p>罗丹希望把他们放在地面的高度,让路人像遇到平等的人一样遇见他们。城市在 ${M.BURGHERS.unveiled} 年把他们安放在一个高基座上揭幕。这件作品显示出赞助人和艺术家在一座公共纪念碑及其观众的问题上方向不同。</p>
      <p>考试中:目的、赞助人和观众;一座拒绝英雄传统的纪念碑。</p>
      <p>这张图:${red("六位市民")} 在街面高度,然后被抬到 ${blue("基座")} 上。</p>`,
    fig: "六个人,被抬起,又放下",
  },
  {
    kicker: '4.2', title: "纪念卡尔·李卜克内西", sub: "凯特·珂勒惠支:木刻中的哀悼", ...S(134),
    body: `
      ${plate(134)}
      <p class="lede">工人们俯身在卡尔·李卜克内西的遗体旁,他是德国共产主义的斯巴达克同盟的领袖,${M.KOLLWITZ.murdered} 年 1 月在柏林被杀害。</p>
      <p>他的家人请珂勒惠支为他作画;她在停尸房里为他画了速写。她不是共产主义者,但她同情为他哀悼的工人。试过蚀刻和石版画之后,她把这幅图像刻成了<b>木刻</b>,一种凸版版画:所有印成黑色的部分都留着,所有白色的部分都被刻掉,由此形成了那种刺目的、凿出来的形体。铭文大意是:“生者献给死者。纪念 1919 年 1 月 15 日。”</p>
      <p>构图让人想起哀悼死去基督的场景,只是世俗化了:一位殉道者受到人民的哀悼。版画能以低廉的价格传到许多人手中;珂勒惠支为工人阶级创作,关乎悲痛、战争和贫困。</p>
      <p>考试中:目的与受众;版画与大众传播;比较 ${work(133).title}。</p>
      <p>这张图:${red("李卜克内西")},以及 ${blue("哀悼者")} 一个接一个俯身在他身旁。</p>`,
    fig: "哀悼者俯下身",
  },
  {
    kicker: '4.2', title: "萨伏伊别墅", sub: "勒·柯布西耶:居住的机器", ...S(135),
    body: `
      ${plate(135)}
      <p class="lede">巴黎郊外草地上,细柱撑起的一个白色盒子,是为萨伏伊家设计的周末别墅,用来展示勒·柯布西耶的<b>新建筑五点</b>。</p>
      <ol>${M.FIVE.map(p => `<li><b>${p}</b></li>`).join('')}</ol>
      <p><b>底层架空柱</b>(钢筋混凝土柱)把房子抬离地面;由于框架承重,墙可以放在任何地方(<b>自由平面</b>),立面也不受结构限制(<b>自由立面</b>),所以<b>横向长窗</b>可以绕房子一整圈;平屋顶变成<b>花园</b>。弧形玻璃的底层顺着汽车的转弯半径,汽车就从房子下面驶过;一道坡道从中向上通去。</p>
      <p>勒·柯布西耶把房子称作“居住的机器”。这座别墅是<b>国际风格</b>的关键作品,为富有的客户而建,却意在成为现代世界的样板。它漏水严重,这户人家为此抱怨。</p>
      <p>考试中:现代建筑的新材料及其目的;比较 ${work(139).title} 和 ${work(152).title}。</p>
      <p>这张图一次一点地建起这五点:${red("底层架空柱")}、盒子、${blue("横向长窗")}、屋顶花园。</p>`,
    fig: "五点,一次一点",
  },
  {
    kicker: '4.2', title: "《第一个五年计划的成果》插图", sub: "瓦尔瓦拉·斯捷潘诺娃:为国家创作的照片蒙太奇", ...S(137),
    body: `
      ${plate(137)}
      <p class="lede">苏联宣传册中的一页:剪下并拼合的照片,上方是列宁的肖像,下方是人群和工厂,排布在强烈的对角线上。</p>
      <p>斯大林的第一个五年计划(${M.PLAN.from}–${M.PLAN.to})迫使苏联发展重工业并推行集体农庄,代价是惨重的生命损失。这本册子报道了计划的成果。<b>照片蒙太奇</b>把照片碎片拼成一幅图像:它借用相机的权威,呈现任何单张照片都做不到的画面,把人民、开国领袖和这一计划合为一体。</p>
      <p>斯捷潘诺娃是一位重要的<b>构成主义</b>艺术家:构成主义者是一批俄国艺术家,他们拒绝为艺术而艺术,转而为新社会做设计(海报、书籍、纺织品、戏剧)。在这里,这种服务变成了独裁统治下的宣传,而这个政权很快就只允许社会主义现实主义存在。</p>
      <p>考试要点:为国家服务的艺术;新媒介(摄影和印刷);目的与受众。</p>
      <p>这张图把剪下的照片滑入画面:${red("列宁")},${blue("工人和工厂")}。</p>`,
    fig: "剪下的照片,摆成对角线",
  },
  {
    kicker: '4.2', title: "物体(Le Déjeuner en fourrure)", sub: "梅雷特·奥本海姆:包着毛皮的茶杯", ...S(138),
    body: `
      ${plate(138)}
      <p class="lede">一套从巴黎商店买来的茶杯、茶碟和勺子,覆盖着中国羚羊的毛皮。想象一下用它喝东西。</p>
      <p>据说奥本海姆在咖啡馆里戴着一只包毛皮的手镯,毕加索对她说,任何东西都可以包上毛皮,“甚至这只杯子和茶碟。”她为 1936 年的一次<b>超现实主义</b>展览做了这件物品;安德烈·布勒东给它起了标题“毛皮早餐”,这让人想起马奈的<i>《草地上的午餐》</i>和小说<i>《穿裘皮的维纳斯》</i>。</p>
      <p>这件作品像超现实主义一贯的做法那样,把本不相干的东西连在一起,以制造不安:杯子这种家用而礼貌的物品,变得带有动物性和感官性。人们常用弗洛伊德和性来解读它;奥本海姆是一位置身于男性主导运动中的年轻女性,她抗拒被简化成缪斯。纽约现代艺术博物馆在同一年买下了它。</p>
      <p>考试中:超现实主义;现成物;观众的反应;比较 ${work(144).title}。</p>
      <p>这张图:${blue("杯、碟和勺")},以及覆盖在它们上面的 ${red("毛皮")}。</p>`,
    fig: "瓷器上的毛皮",
  },
  {
    kicker: '4.2', title: "移民系列,第49幅", sub: "雅各布·劳伦斯:用六十幅画讲述大迁徙", ...S(141),
    body: `
      ${plate(141)}
      <p class="lede">在第 ${M.MIGRATION.n} 块画板中,一根绳子把餐厅分成两半:一边是白人食客,另一边是黑人食客。它的说明文字是:他们发现北方也有歧视,只是和他们在南方所熟悉的不同。</p>
      <p>劳伦斯在哈莱姆长大,父母是北上来的人,他用 ${M.MIGRATION.panels} 块配有说明文字的画板讲述了<b>大迁徙</b>(自约 1910 年起,数百万非裔美国人从南方农村迁往北方城市)的故事。他在图书馆里和从社区的记忆中做了研究。</p>
      <p>他同时画所有的画板,一次画一种颜色,涂遍所有画板,这样整个系列才浑然一体;在硬纸板上用<b>酪蛋白蛋彩</b>,画出平面的形状和鲜明的色彩。1941 年一本杂志刊登了其中许多画板的复制品,整个系列后来被分藏于两家博物馆:单数号在菲利普斯收藏馆,双数号在纽约现代艺术博物馆。</p>
      <p>考试中:为广大观众讲述一个民族历史的艺术;系列中的叙事;哈莱姆文艺复兴。</p>
      <p>这张图:全部 ${M.MIGRATION.panels} 块画板依次涂上 ${blue("每一种颜色")},以及 ${red(`panel ${M.MIGRATION.n}`)} 和它的绳子。</p>`,
    fig: "同一种颜色涂遍六十块画板",
  },
  {
    kicker: '4.2', title: "阿拉米达公园的星期日午后之梦", sub: "迭戈·里维拉:酒店墙上的墨西哥历史", ...S(143),
    body: `
      ${plate(143)}
      <p class="lede">一幅高约 ${M.ALAMEDA.h} m、长约 ${M.ALAMEDA.w} m 的<b>湿壁画</b>,为普拉多酒店的餐厅而作,正对墨西哥城最古老的公园阿拉梅达公园。来自墨西哥四个世纪历史的人物在一个星期日一同漫步其间。</p>
      <p>历史大致从左到右展开:征服与殖民时代,改革运动与波菲里奥·迪亚斯的独裁,然后是革命。正中是<b>卡特里娜</b>(La Catrina),一具衣着优雅的骷髅,由版画家何塞·瓜达卢佩·波萨达创造,他就站在她身旁;她牵着童年时的里维拉本人的手,弗里达·卡罗站在他身后。</p>
      <p>湿壁画是画在湿灰泥里的,每次画一天的量(一个<b>日工段</b>,giornata)。里维拉是<b>墨西哥壁画家</b>的领袖之一,他们在公共墙面上作画,为国家描绘它的历史。壁画中的一句话“Dios no existe”(上帝不存在)引起了轩然大波;它曾被遮盖,后来里维拉把它去掉了。1985 年地震之后,这幅壁画被迁到了专属的博物馆。</p>
      <p>考试要点:公共艺术与受众;国家历史;赞助与争议。</p>
      <p>这张图先铺出墙面 ${'giornate'},然后是 ${red("卡特里娜")} 与 ${blue("里维拉、卡罗和波萨达")}。</p>`,
    fig: "一天的灰泥,一块接一块",
  },
  {
    kicker: '4.2', title: "《喷泉》(第二版)", sub: "马塞尔·杜尚:作为艺术的小便池", ...S(144),
    body: `
      ${plate(144)}
      <p class="lede">一个男用小便池,从水暖用品供应商那里买来,翻转过来仰放,署名“R. Mutt ${M.FOUNTAIN.first}”。</p>
      <p>杜尚在 ${M.FOUNTAIN.first} 年把它送交纽约独立艺术家协会的展览,该协会承诺凡缴费提交的作品都会展出;它却没有被展出。原件已经遗失,只能通过阿尔弗雷德·施蒂格利茨拍的一张照片了解;这一版制作于 ${M.FOUNTAIN.second} 年,是杜尚晚年授权制作的几件复制品之一。</p>
      <p>它是一件<b>现成品</b>:艺术家选中一件普通的工业制品,给它一个新标题和新的观看角度。它的主张是:艺术由艺术家的选择和观念来定义,而不是由技巧或美来定义。当时发表的一篇辩护文章认为,马特先生是不是亲手做了它并不重要:他选择了它。它属于<b>达达</b>,那个由第一次世界大战催生的反艺术运动,也为观念艺术奠定了基础。</p>
      <p>考试中:观众与机构(谁来决定什么是艺术?);大规模生产与挪用。</p>
      <p>这张图把它从 ${blue("它原本所属的墙")} 翻转成仰放,${red('signed')}。</p>`,
    fig: "离开墙面,仰面放下",
  },
  {
    kicker: '4.2', title: "《女人 I》", sub: "威廉·德·库宁:在颜料中搏斗出来的人像", ...S(145),
    body: `
      ${plate(145)}
      <p class="lede">一个巨大的坐着的女人,眼睛瞪着,龇着一排牙笑,身体被一道道劈砍般的色彩笔触撕裂。</p>
      <p>德·库宁画了它大约两年,画了刮、刮了又画,有时还把报纸铺在湿颜料上;他几乎放弃过。结果是<b>姿态性抽象</b>(也叫行动绘画):画布记录了艺术家身体的活动,以及完成这幅画的搏斗。</p>
      <p>当他的<b>抽象表现主义</b>同伴们已放弃人像时,他回到了女性形象,借鉴了女神形象的悠久历史,以及海报女郎和广告(在一幅习作中,这个咧嘴笑最初是从杂志广告上剪下来的一个微笑)。观者把它解读为厌女的、一尊令人恐惧的偶像,或是滑稽的。纽约现代艺术博物馆在 1953 年买下了它:正如 CED 所指出的,第二次世界大战之后,纽约成了艺术世界的中心。</p>
      <p>考试中:抽象表现主义;观众的反应;战后美国的艺术市场。</p>
      <p>这张图:${red("咧嘴笑和劈砍的笔触")},${blue("笔触")} 一笔笔涂上又被刮去。</p>`,
    fig: "涂上又刮去的笔触",
  },
  {
    kicker: '4.2', title: "《履带上的口红(上升)》", sub: "克拉斯·奥尔登堡:为一场抗议而立的纪念碑", ...S(150),
    body: `
      ${plate(150)}
      <p class="lede">一支从坦克履带上升起的巨型口红,高约 ${M.LIPSTICK.ft} 英尺,于 ${M.LIPSTICK.installed} 年 5 月 15 日被送到耶鲁大学的贝内克广场。</p>
      <p>建筑系的研究生们没有征得校方同意,就向耶鲁校友奥尔登堡委托了这件作品,并把它安放在校内庞大建筑环绕的广场上,作为反越战演讲的讲台。这支口红最初有一个柔软的、可充气的乙烯基笔尖,本来是要打气撑起来的;结果瘫软了下来。奥尔登堡第二年把它拿走,用钢和铝重新制作;耶鲁于 ${M.LIPSTICK.remade} 接收了新版本,它现在立在一座住宿学院的庭院里。</p>
      <p>奥尔登堡是一位<b>波普</b>艺术家,以巨大的、软质的或放大的日常物品闻名。在这里,一件化妆品,一个女性的、情欲的符号,骑在战争机器上:“要做爱,不要作战。”</p>
      <p>考试要点:目的与受众(一座抗议纪念碑,一件未经许可的赠礼);公共雕塑;波普。</p>
      <p>这张图:${blue("履带")},以及 ${red("口红")} 升起。</p>`,
    fig: "坦克上的口红",
  },
  // ---------- 4.3 ----------
  {
    kicker: '4.3', title: "画室里的静物", sub: "路易-雅克-芒代·达盖尔:早期的银版照片", ...S(110),
    body: `
      ${plate(110)}
      <p class="lede">Plaster casts, a wicker-covered bottle, a framed picture: one of the first successful daguerreotypes, made in ${M.DAGUERRE.made}.</p>
      <p>A <b>daguerreotype</b> is a single, unique image on a silver-plated copper plate. The plate was made light-sensitive with iodine vapour and exposed in a camera; the invisible image was developed with mercury fumes and fixed with salt. It cannot be copied: there is no negative. The detail is astonishing; the surface is a mirror.</p>
      <p>Exposures then took minutes, so the subject had to hold still: plaster casts were ideal, and the arrangement of classical fragments imitates a painted still life, claiming a place in art’s tradition. The process was announced in 1839 and made public by the French state in August ${M.DAGUERRE.public}, as a gift to the world.</p>
      <p>On the exam: the new medium of photography; how a technique shapes subject and composition.</p>
      <p>The figure: light from ${blue("静物")} through the lens onto ${red("铜板")}, upside down.</p>`,
    fig: "光落在镀银的板上",
  },
  {
    kicker: '4.3', title: "纳达尔将摄影提升到艺术的高度", sub: "奥诺雷·杜米埃:一幅拿摄影开玩笑的石版画", ...S(114),
    body: `
      ${plate(114)}
      <p class="lede">摄影师纳达尔坐在气球的吊篮里,在巴黎上空抓着帽子和相机,而这里每一栋建筑上都挂着“Photographie”的招牌。</p>
      <p>纳达尔是巴黎最有名的肖像摄影师,${M.NADAR.aerial} 年他在巴黎附近的气球上拍下了第一批航空照片。杜米埃的说明文字拿当时的争论开了个双关玩笑:摄影是一门艺术,还是一种机械行当?把它提升“到艺术的高度”是个笑话:摄影上去了,但只是坐在气球里;与此同时它无处不在,是一门生意。</p>
      <p>杜米埃把它画成<b>石版画</b>:用油性蜡笔画在石头上,再润湿并上墨,这样只有油性笔迹会印出来。它便宜又快,适合讽刺性报纸,杜米埃在这些报纸上为大众发表了数千幅版画。</p>
      <p>考试中:新媒介(石版画、摄影)和人们对摄影的接受。</p>
      <p>这张图:${blue("气球")} 升起在一座挂满 ${red('“Photographie”')} 招牌的城市上空。</p>`,
    fig: "到处都是 Photographie",
  },
  {
    kicker: '4.3', title: "奔跑的马", sub: "埃德沃德·迈布里奇:十二台相机和一匹奔驰的马", ...S(117, 'muybridge'),
    body: `
      ${plate(117)}
      <p class="lede">奔驰的马会不会有四蹄同时离地的时刻?加利福尼亚前州长、赛马主人利兰·斯坦福雇摄影师迈布里奇来查明。</p>
      <p>1878 年,在斯坦福位于帕洛阿尔托的农场,迈布里奇沿跑道排了 ${M.MUYBRIDGE.cameras} 台相机,每台由马跑过时扯断的一根线触发,用极快的曝光,背景是白色幕布。画面显示,四蹄确实会同时离地,但是收拢在身体下方,而不是像画家们几个世纪以来画的那样前后伸展。</p>
      <p>结果以卡片和杂志的形式发表;迈布里奇后来把他的连续照片投影成运动的影像,这是通向电影的一步。摄影在这里是证据:它揭示了肉眼看不到的东西,画家们不得不改变画马的方式。</p>
      <p>考试中:摄影作为一种认知技术;系列与序列。</p>
      <p>这张图:${red("马")} 跑过 ${blue(`${M.MUYBRIDGE.cameras} cameras`)},每一帧在马经过时曝光。</p>`,
    fig: "奔驰的十二帧",
  },
  {
    kicker: '4.3', title: "卡森·皮里·斯科特百货公司大楼", sub: "路易斯·沙利文:如实展示的钢框架", ...S(124),
    body: `
      ${plate(124)}
      <p class="lede">A department store in Chicago, ${M.CARSON.floors} stories in its extended form: a <b>steel frame</b> clad in white terra cotta, with wide windows, and a rounded corner tower over the entrance.</p>
      <p>Chicago rebuilt after its great fire of 1871 with a new building type: the steel-frame skyscraper, in which a skeleton carries the weight and walls hang on it. Sullivan let the frame show as a grid; each bay holds a <b>Chicago window</b>, a large fixed pane flanked by narrow sashes that open. He wrote that “form ever follows function.”</p>
      <p>The lower two floors, where shoppers walk past, carry lavish cast-iron <b>ornament</b> of plant forms, framing the display windows and the corner entrance like picture frames: to draw customers in. Above, the plain grid of offices and sales floors. Function shapes each part.</p>
      <p>On the exam: the steel frame and skyscrapers; ornament and function; compare ${work(146).title}.</p>
      <p>The figure raises ${red("框架")} floor by floor, then the skin and windows, with ${blue("装饰")} at the base.</p>`,
    fig: "先有框架,后有外皮",
  },
  {
    kicker: '4.3', title: "统舱", sub: "阿尔弗雷德·施蒂格利茨:一张关于形状的照片", ...S(127),
    body: `
      ${plate(127)}
      <p class="lede">在横渡大西洋的轮船上,最廉价的舱位三等舱的乘客挤在下层甲板上;在他们上方,有人在舷梯和上层甲板上向下张望。</p>
      <p>施蒂格利茨 1907 年在一艘从纽约开往欧洲的邮轮上拍下了这张照片(所以这些主要是返回的人,而不是抵达的移民)。他后来说,他看到的是一幅关于形状的画面:舷梯的对角线、一个烟囱、一根倾斜的桅杆、一顶草帽、一道铁楼梯,还有人的情感。他只剩下一块底板了。</p>
      <p>施蒂格利茨在他的 291 画廊和杂志<i>《摄影作品》</i>中倡导摄影作为一种现代艺术,1911 年他把这张照片以<b>照相凹版</b>(用蚀刻版把照片用墨印出来)的形式发表在其中。它锐利、未经处理的细节和形式结构,标志着从柔焦的画意摄影转向<b>直接摄影</b>。</p>
      <p>考试中:摄影作为艺术;纪实图像的形式解读;以形式表现的阶级区分。</p>
      <p>这张图:${red("舷梯及其线条")} 把船分开,${blue("上层甲板")} 在上方。</p>`,
    fig: "被分成两半的船",
  },
  {
    kicker: '4.3', title: "《吻》(布朗库西)", sub: "康斯坦丁·布朗库西:两个形象,一块石头", ...S(129),
    body: `
      ${plate(129)}
      <p class="lede">两个相拥的人像,取自一整块几乎没有改动的石头:他们的手臂环绕着它,眼睛和嘴唇在中线相遇。</p>
      <p>布朗库西是在巴黎的罗马尼亚人,曾短暂在罗丹的工作室工作后离开(据说他说过“大树底下什么也长不成”)。与泥塑相对,他实践<b>直接雕刻</b>:亲手凿石,尊重石块的形状和材质。形体被简化到近乎几何,接近民间雕刻和现代主义者当时正在发现的欧洲以外的艺术。</p>
      <p>他数十年间做过这一主题的许多版本;其中一件立在巴黎的一座墓前。与罗丹那件充满肉体与激情的著名<i>吻</i>相比,布朗库西的这一件是结合与永恒的石块。</p>
      <p>考试中:材料与技法(直接雕刻);雕塑中的抽象;与克里姆特同一时期创作的 ${work(128).title} 作比较。</p>
      <p>图形把两半合在一起:${red("两者相接的接缝")}、把它们束缚在一起的 ${blue("手臂")}。</p>`,
    fig: "一块石头的两半",
  },
  {
    kicker: '4.3', title: "流水别墅", sub: "弗兰克·劳埃德·赖特:建在瀑布上的住宅", ...S(139),
    body: `
      ${plate(139)}
      <p class="lede">A weekend house for the Pittsburgh department-store owner Edgar J. Kaufmann and his family, built over a waterfall on Bear Run in the woods of western Pennsylvania.</p>
      <p>The Kaufmanns expected a house facing the falls; Wright put it on top of them. Broad terraces of <b>reinforced concrete</b> project over the stream as <b>cantilevers</b>, anchored at one end to the rock and to a core of local sandstone; the sound of water fills the house. Stone from the site, a boulder left as the hearth, bands of glass: <b>organic architecture</b>, the building growing from its place.</p>
      <p>The cantilever was a new structural possibility of steel and concrete. The long terraces echo the rock ledges; the horizontal lines recall Wright’s Prairie houses and the influence of Japanese architecture. The cantilevers sagged and later had to be reinforced.</p>
      <p>On the exam: technology and material; architecture and setting; compare ${work(135).title}.</p>
      <p>The figure: ${blue("溪流和瀑布")}, and ${red("平台")} sliding out over them.</p>`,
    fig: "瀑布之上的平台",
  },
  {
    kicker: '4.3', title: "西格拉姆大厦", sub: "路德维希·密斯·凡德罗与菲利普·约翰逊:臻于完美的玻璃盒子", ...S(146),
    body: `
      ${plate(146)}
      <p class="lede">纽约公园大道上一座 ${M.SEAGRAM.floors} 层的办公塔楼,高约 ${M.SEAGRAM.m} 米,为西格拉姆威士忌公司而建:一块古铜色玻璃的陡直板楼,后退于一片开放广场之后。</p>
      <p>钢框架外包着不承重的玻璃<b>幕墙</b>。密斯在外立面加上了古铜色<b>工字钢</b>作为竖框:它们表现出背后的结构,却不起结构作用。把塔楼从大街后退约 ${M.SEAGRAM.back} 米,为城市留下了一个带两个水池的花岗岩广场,是在世界上最昂贵的街道上慷慨赠予的土地。</p>
      <p>西格拉姆负责人的女儿菲利斯·兰伯特极力推荐密斯作为建筑师。这座建筑是<b>国际式风格</b>的经典:“少即是多”、比例、精确、奢华的材料。它成为全世界企业塔楼的典范,也是 CED 所述的企业赞助的体现,还是后现代批评家攻击的目标。</p>
      <p>考试中:钢框架与幕墙;企业赞助;比较 ${work(124).title} 和 ${work(152).title}。</p>
      <p>图中:${blue("广场")} 及其后退,以及随着 ${red("它的古铜色竖框")} 升起的塔楼。</p>`,
    fig: "广场后面的玻璃塔楼",
  },
  {
    kicker: '4.3', title: "《玛丽莲双联画》", sub: "安迪·沃霍尔:一位明星,五十次", ...S(147),
    body: `
      ${plate(147)}
      <p class="lede">五十个玛丽莲·梦露面孔的图像,取自一张宣传照:左侧画板上 ${M.MARILYN.per} 个色彩鲜艳,右侧画板上 ${M.MARILYN.per} 个是黑白的,逐渐褪色并模糊。</p>
      <p>沃霍尔在 1962 年八月梦露去世后的几周内创作了这件作品。他使用<b>丝网印刷</b>(serigraphy):把照片转到细网丝网上,油墨穿过丝网压到画布上,这是一种商业印刷方法,使他能够像复制产品一样重复一个图像。颜色以平涂、略微错位的色块施加:嘴唇、眼影、头发。</p>
      <p>这是<b>波普艺术</b>:图像取自大众媒体和广告(CED 所说艺术家们很快就挪用的现成图像)。<b>双联画</b>是由两块画板组成的作品,是基督教祭坛画的形式:明星成为圣像。逐渐褪色的右半被解读为死亡,以及名人背后那个人的消失。</p>
      <p>考试中:新媒介与大规模生产;挪用;比较 ${work(144).title}。</p>
      <p>图中:${red("彩色画板")},以及渐渐褪色的 ${blue("黑白画板")}。</p>`,
    fig: "色彩,与褪色",
  },
  {
    kicker: '4.3', title: "《海湾》", sub: "海伦·弗兰肯塔勒:浸染法", ...S(149),
    body: `
      ${plate(149)}
      <p class="lede">一大片蓝色,边缘是绿色和其他颜色,画布约两米见方:色彩本身就是主题。</p>
      <p>弗兰肯塔勒把未上底漆的棉布画布平铺在地上,把稀释的颜料倒在上面,靠倾斜画布和海绵来引导它。颜料渗入织物,而不是停留在表面:这就是<b>渗染</b>技法,她在 1952 年发明了它(用松节油稀释的油彩),在这里则用丙烯颜料,丙烯不会把画布染成棕色。色彩与画布融为一体,平整而明亮。</p>
      <p>她的作品引出了<b>色域</b>绘画,即抽象表现主义之后的第二代;莫里斯·路易斯和肯尼思·诺兰在看过她的画室后采用了她的方法。标题让人联想到风景,但这幅画画的并不是风景。</p>
      <p>考试要点:材料与过程(丙烯、未上底漆的画布);战后美国艺术中的女性艺术家;与 ${work(145).title} 比较。</p>
      <p>这张图:${red("倾倒")} 倒在生画布上,以及 ${blue("浸染")} 向外扩散。</p>`,
    fig: "颜料渗入画布",
  },
  // ---------- 4.4 ----------
  {
    kicker: '4.4', title: "两个弗里达", sub: "弗里达·卡罗:分裂的自我", ...S(140),
    body: `
      ${plate(140)}
      <p class="lede">Two Fridas sit side by side holding hands under a stormy sky. One wears a white European dress; the other a <b>Tehuana</b> dress from Oaxaca. Their hearts are exposed and joined by a vein.</p>
      <p>The Mexican Frida holds a tiny portrait of Diego Rivera as a child, from which the vein runs; the European Frida’s heart is cut open, and she clamps the severed vein with surgical forceps, but blood drips onto her white dress. Kahlo painted it in 1939, the year she and Rivera divorced, and her life gives the picture its most common reading: the self Diego loved and the self he rejected.</p>
      <p>Other interpretations: her mixed heritage (a German father, a Mexican mother of Indigenous and Spanish descent); <b>Mexicanidad</b>, the pride in Mexican culture after the Revolution; her lifelong bodily pain. The Surrealists claimed her; she said she painted her own reality, not dreams. Readings based on her biography have been questioned too, as a way of reducing a woman artist to her life.</p>
      <p>On the exam: how interpretations are built from form, content and context.</p>
      <p>The figure: ${red("共有的血管")} joining the two hearts, ${blue("迭戈的肖像")}.</p>`,
    fig: "两颗心,一根血管",
  },
  {
    kicker: '4.4', title: "《水仙花园》", sub: "草间弥生:待售的镜球", ...S(148),
    body: `
      ${plate(148)}
      <p class="lede">At the ${M.NARCISSUS.year} Venice Biennale, uninvited, Kusama laid ${M.NARCISSUS.balls.toLocaleString('en-US')} plastic mirror balls on the lawn outside the Italian Pavilion and, in a gold kimono, offered them for ${M.NARCISSUS.lire.toLocaleString('en-US')} lire each beside a sign: “Your Narcissism for Sale.”</p>
      <p>Every ball reflects the viewer and the others: the myth of Narcissus, who fell in love with his own reflection. Officials stopped the selling. The work was both an <b>installation</b> and a <b>performance</b>, and a critique: of the art market that turns art into a commodity, of the vanity of the art world, and of the attention an artist must win.</p>
      <p>Kusama, a Japanese artist then working in New York, was a woman and an outsider in a world of male stars. How the work is read has changed: at the time it was taken as publicity, a stunt; later as an early work of institutional critique; since, it has been remade many times, in stainless steel, in museums that now celebrate her, which adds its own irony.</p>
      <p>On the exam: performance and installation; changing interpretations; the art market.</p>
      <p>The figure: ${blue("镜球之地")}, ${red("艺术家和她的牌子")}.</p>`,
    fig: "草坪上的镜球",
  },
  {
    kicker: '4.4', title: "《螺旋形防波堤》", sub: "罗伯特·史密森:盐湖中的一圈岩石", ...S(151),
    body: `
      ${plate(151)}
      <p class="lede">From the shore at Rozel Point on the Great Salt Lake in Utah, a road of black basalt and earth runs out into the red-tinged water and curls counterclockwise into a coil about ${M.JETTY.ft.toLocaleString('en-US')} feet long and ${M.JETTY.wide} feet wide.</p>
      <p>Smithson built it in April ${M.JETTY.built} with dump trucks and a loader, moving about ${M.JETTY.tons.toLocaleString('en-US')} tons of rock: an <b>earthwork</b>, made with industrial machinery in the landscape itself, outside the gallery and the market. He also made a film and an essay about it, through which most people first knew it.</p>
      <p>He chose the site for its colour (salt-loving algae and bacteria turn the water red), its salt crystals, and a sense of time and decay (<b>entropy</b>), echoed in the spiral. The lake rose and drowned the jetty for most of the years after 1972; when drought brought it back, it was crusted white with salt. Its meaning changes with the water: the work keeps being remade by nature, as Smithson intended.</p>
      <p>On the exam: earth and environmental art; interpretations that change with the work’s condition.</p>
      <p>The figure: ${red("螺旋")}, and ${blue("湖")} rising over it and falling away.</p>`,
    fig: "湖水淹没它,又把它还回来",
  },
];

// the plate (breakdown) for every assembly: the red one is the page's subject, the blue the thing set against it
const ofWork = n => [['date', work(n).date], ['medium', work(n).medium]];
const P = (n, text, facts) => ({ text, facts: facts || (() => ofWork(n)) });
export const PLATES = {
  ...Object.fromEntries(M.TOPICS.map((T, i) => [`t${i + 1}`, P(0, `主题 ${T.t},${T.name}:作品 ${T.works.join(', ')}。`, s => [['year', `${Math.round(M.tlYear(M.U(s, 'cover')))}`], ['works', `${T.works.length}`]])])),
  sorjuana: P(99, "胡安娜修女坐在桌前:修女的徽章上有天使报喜图案,挂在她胸前,一只手放在翻开的书上,旁边是墨水瓶和羽毛笔。"),
  sorjuana2: P(99, "她的藏书室:书架上摆满神学、科学和哲学书籍,这是她闻名的学识。", () => [['died', `${M.SORJUANA.died}`]]),
  orrery: P(100, "太阳系仪:黄铜臂上的太阳系模型,太阳是藏在一个男孩身后的灯。", s => [['turn', `一个循环的 ${Math.round(100 * M.U(s, 'orrery'))}%`]]),
  orrery2: P(100, "观众:孩子、成年人、一位记录者,每张脸都被中央的光照亮,各自反应不同。演讲者站在后面。"),
  swing: P(101, "身穿粉红丝绸的女子,荡向高处;她的拖鞋朝丘比特雕像飞去。"),
  swing2: P(101, "灌木丛中的年轻男子,抬头仰望:丘比特嘘声示意的秘密。"),
  monticello: P(102, "八角形鼓座上的穹顶,位于西立面之上:罗马的形式,经由帕拉第奥而来。", () => [['begun', `${M.MONTICELLO.begun}`], ['remodelled', `${M.MONTICELLO.remodel}–${M.MONTICELLO.done}`]]),
  monticello2: P(102, `门廊:${M.MONTICELLO.columns} 根多立克柱和一个山花,是共和之家的神庙式正面。`),
  horatii: P(103, `三兄弟的手臂汇聚到父亲举起的 ${M.HORATII.brothers} 把剑上:对罗马的誓言。`, () => [["沙龙", `${M.HORATII.salon}`], ['medium', work(103).medium]]),
  horatii2: P(103, "女人们,弯曲而瘫倒:一位姐妹与敌人订了婚,一位妻子是敌人的姐妹。感情与责任相对立。"),
  washington: P(104, "华盛顿身穿军装,采用对立式平衡,手持手杖:一幅写生肖像,由乌东在弗农山庄测量。", () => [['commissioned', `${M.HOUDON.asked}`], ["乌东的来访", `${M.HOUDON.visit}`]]),
  fasces: P(104, `束棒:${M.HOUDON.rods} 根捆在一起的棍,是罗马权威的标志,每根代表一个最初的州。`, () => [['rods', `${M.HOUDON.rods}`]]),
  washington2: P(104, "他身后的犁:辛辛纳图斯,这位罗马人在拯救国家后回到自己的农场。"),
  vigee: P(105, "正在作画的画家,举着画笔,望向外面:一位女性宣称自己的职业艺术家角色。", () => [["离开法国", `${M.VIGEE.fled}`], ['medium', work(105).medium]]),
  vigee2: P(105, "画架上的画布:玛丽·安托瓦内特的肖像,她曾多次为其作画。"),
  odalisque: P(107, "安格尔所画的背部:为了曲线而被拉长。", () => [["沙龙", `${M.ODALISQUE.salon}`], ['medium', work(107).medium]]),
  odalisque2: P(107, "一个正常长度的背部,用来比较,以及东方主义的道具:扇子和水烟。"),
  liberty: P(108, "自由:弗里吉亚帽、裸露的胸部、带刺刀的步枪;尸体金字塔的顶点。", () => [["七月革命", `${M.JULY.days} days, ${M.JULY.year}`]]),
  liberty2: P(108, "三色旗和巴黎圣母院的塔楼:这是 1830 年七月的巴黎。"),
  westminster: P(112, "普金的哥特式细节:扶壁、小尖塔和窗花格遍布每一个表面。", s => [['fire', `${M.WESTMINSTER.fire}`], ["赢得竞赛", `${M.WESTMINSTER.won}`]]),
  westminster2: P(112, "巴里的平面:规整的占地,以中央大厅为轴线对称。"),
  stonebreakers: P(113, "跪着敲石头的老人:真人大小,脸被遮住。", () => [['destroyed', `${M.STONE.lost}`]]),
  stonebreakers2: P(113, "提着一篮石头的男孩:老人的过去,或男孩的未来。"),
  lazare: P(116, "列车棚:铁桁架和玻璃,铁路时代的建筑。", () => [["车站系列画布", `about ${M.LAZARE.canvases}`], ['year', `${M.LAZARE.show}`]]),
  lazare2: P(116, "蒸汽和烟:蓝色、紫色和白色,用快速的笔触涂上。"),
  velasco: P(118, "山谷中的墨西哥城,从高空俯瞰:阿兹特克人的首都,也是这个国家的首都。"),
  velasco2: P(118, "特斯科科湖,特诺奇蒂特兰所建之湖残存的部分。"),
  starry: P(120, `天空:旋涡、带光晕的 ${M.STARRY.stars} 颗星星、弯月。`, () => [['stars', `${M.STARRY.stars}`], ['medium', work(120).medium]]),
  starry2: P(120, "柏树,从大地到天空的一团黑色火焰,以及村庄的尖塔。"),
  coiffure: P(121, "干刻法:用针在铜版上划出线条,带有柔和的毛边。", () => [['set', `${M.CASSATT.set} prints`], ["日本展", `${M.CASSATT.show}`]]),
  coiffure2: P(121, "飞尘腐蚀法:在版上撒一层耐酸树脂粉,形成均匀的色调;颜色是平涂的,如同浮世绘。"),
  scream: P(122, "人物:摇摆的身体、骷髅般的脸、双手抱头。"),
  scream2: P(122, "天空和峡湾,旋转的色带把尖叫传遍自然。"),
  gauguin: P(123, "阅读顺序,从右到左:一个婴儿、一个摘果的人、一位濒临死亡的老妇人。", () => [['size', `约 ${M.GAUGUIN.h} × ${M.GAUGUIN.w} 厘米`]]),
  gauguin2: P(123, "偶像,一位举着双臂的蓝色神明:“彼岸”。"),
  victoire: P(125, "圣维克多山:塞尚一再描绘的那座山。", () => [['painted', `超过 ${M.CEZANNE.times} 次`]]),
  victoire2: P(125, "以平面方式铺开的色块:暖色前进,冷色后退。"),
  demoiselles: P(126, "右侧的脸,像在特罗卡德罗博物馆见到的非洲面具。", () => [['size', `${M.DEMOISELLES.h} × ${M.DEMOISELLES.w} cm`], ["首次展出", `${M.DEMOISELLES.shown}`]]),
  demoiselles2: P(126, "左侧和中间的脸,仿照古代伊比利亚雕塑。"),
  klimt: P(128, "男人的长袍:黑白矩形。", () => [['size', `${M.KLIMT.cm} × ${M.KLIMT.cm} cm`], ['medium', work(128).medium]]),
  klimt2: P(128, "女人的长袍:圆形和花朵,她跪在草地边缘。"),
  portuguese: P(130, "模板印出的字母和数字:破碎空间表面上的平面符号。"),
  portuguese2: P(130, "吉他手:一座由小面构成的金字塔,音孔和琴弦隐约可见。"),
  goldfish: P(131, `${M.GOLDFISH.fish} 条红橙色的金鱼,在从侧面看的鱼缸里。`, () => [['fish', `${M.GOLDFISH.fish}`]]),
  goldfish2: P(131, "从上面看的桌面,朝我们倾斜,以及绿色的植物:红色的互补色。"),
  kandinsky: P(132, "暖色:响亮、前进,像铜管乐器。"),
  kandinsky2: P(132, "冷色:深沉、后退,像大提琴。"),
  kirchner: P(133, "残端:作画的手被切断,是对战争对他所做之事的隐喻。"),
  kirchner2: P(133, "军装:基希纳于 1915 年自愿参军,在训练中崩溃。"),
  mondrian: P(136, "右上方的大红方块。"),
  mondrian2: P(136, "小蓝方块和一小条黄色:小而强烈的区域,平衡着红色。"),
  jungle: P(142, "面具般的脸长在混合的身体上:甘蔗丛中的非裔古巴精灵。"),
  jungle2: P(142, "甘蔗:古巴殖民种植园的作物。"),
  newcastle: P(152, "拱形屏墙:一道平面的立面,与房子脱开,是“房子”和历史的符号。"),
  newcastle2: P(152, "后面的房子:宽大的铺木瓦山墙,木框架和灰泥。"),
  goya: P(106, "受害者,被绑着、蒙着眼睛,即将被枪决。", () => [['published', `${M.GOYA.published}`], ['plates', `${M.GOYA.plates}`]]),
  goya2: P(106, "行刑队的步枪,从边缘伸进来,持枪者看不见。"),
  oxbow: P(109, "安定的山谷:农田和康涅狄格河的牛轭形河湾,沐浴在阳光中。"),
  oxbow2: P(109, "荒野:森林、被击毁的树、渐渐远去的风暴。"),
  slaveship: P(111, `水中戴着镣铐的肢体:${M.ZONG.year} 年的宗恩号惨案,约 ${M.ZONG.dead} 人被抛入海中。`, () => [["宗恩号", `${M.ZONG.year}`], ['shown', `皇家艺术学院,${M.ZONG.ra}`]]),
  slaveship2: P(111, "奴隶船,驶入台风之中。"),
  olympia: P(115, "奥林匹亚直视观者的目光:客人。", () => [["沙龙", `${M.OLYMPIA.salon}`], ["仿提香", `${M.OLYMPIA.titian}`]]),
  olympia2: P(115, "女仆,带来客人送的花。"),
  burghers: P(119, `${M.BURGHERS.men} 位市民,各自孤立,脖子上套着绳索。`, () => [['siege', `${M.BURGHERS.siege}`], ['unveiled', `${M.BURGHERS.unveiled}`]]),
  burghers2: P(119, `${M.BURGHERS.unveiled} 年城市使用的高基座;罗丹希望人物放在地面高度。`),
  kollwitz: P(134, `卡尔·李卜克内希特,死去后被安放,${M.KOLLWITZ.murdered} 年一月。`),
  kollwitz2: P(134, "送葬者:工人们俯身看着他,如同哀悼基督的场景。"),
  savoye: P(135, "底层架空柱(pilotis):细细的钢筋混凝土柱,把房子抬起并承托着它。", s => [['point', M.FIVE[Math.min(4, Math.floor(M.U(s, 'savoye') / 0.18))]]]),
  savoye2: P(135, "横向长窗:因为立面不承重才得以实现。"),
  stepanova: P(137, "列宁的肖像,被剪下来,置于其余部分之上。", () => [['plan', `${M.PLAN.from}–${M.PLAN.to}`]]),
  stepanova2: P(137, "人群、工厂和工人的照片,剪下来拼合在一起:照片蒙太奇。"),
  fur: P(138, "中国羚羊的毛皮,粘在杯、碟和勺子上。"),
  fur2: P(138, "一套普通的杯、碟和勺子,在巴黎的一家商店买的。"),
  migration: P(141, `第 ${M.MIGRATION.n} 块画板:一根绳子把餐厅分成两半,北方的歧视。`, () => [['panels', `${M.MIGRATION.panels}`], ['panel', `${M.MIGRATION.n}`]]),
  migration2: P(141, `全部 ${M.MIGRATION.panels} 块画板,一次一种颜色,同时绘制。`, s => [['colour', `第 ${Math.min(M.MIGRATION.colors, 1 + Math.floor(M.U(s, 'migration') * M.MIGRATION.colors))} 个,共 ${M.MIGRATION.colors} 个(示意)`]]),
  alameda: P(143, "卡特里娜,波萨达笔下衣着考究的骷髅,位于中央。", () => [['size', `约 ${M.ALAMEDA.h} × ${M.ALAMEDA.w} m`]]),
  alameda2: P(143, "童年的里维拉,身后是弗里达·卡罗,波萨达在卡特里娜身旁。"),
  fountain: P(144, `现成品,仰面放置,署名“R. Mutt ${M.FOUNTAIN.first}”。`, () => [['submitted', `${M.FOUNTAIN.first}`], ["这一版", `${M.FOUNTAIN.second}`]]),
  fountain2: P(144, "它原本要挂在墙上:作为卫生洁具,它是朝外挂在墙上的,而不是朝上。"),
  woman: P(145, "龇牙的笑和红色的劈砍笔触。"),
  woman2: P(145, "被反复处理的表面:两年的画、刮、重画。"),
  lipstick: P(150, "口红,升起;它最初的尖头是可充气的乙烯基,却软塌了。", () => [['installed', `${M.LIPSTICK.installed}`], ['remade', `${M.LIPSTICK.remade}`]]),
  lipstick2: P(150, "坦克的履带:口红之下的战争。"),
  daguerre: P(110, "相机和镀银的铜板:一幅独一无二的图像,没有底片。", () => [['made', `${M.DAGUERRE.made}`], ["公开", `${M.DAGUERRE.public}`]]),
  daguerre2: P(110, "静物:石膏像,能在几分钟的曝光中保持不动。"),
  nadar: P(114, "巴黎的每栋建筑都标着“Photographie”:这门新行当,无处不在。"),
  nadar2: P(114, `纳达尔的气球:他在 ${M.NADAR.aerial} 年拍下了第一批航空照片。`, () => [["航空照片", `${M.NADAR.aerial}`]]),
  muybridge: P(117, "奔驰的马:四蹄全部离地,收拢在身体下方。"),
  muybridge2: P(117, `这 ${M.MUYBRIDGE.cameras} 台相机,每台都由马跑过时扯断的一根线触发。`, () => [['cameras', `${M.MUYBRIDGE.cameras}`]]),
  carson: P(124, "钢框架:承重的柱和梁,显示为网格。", () => [['stories', `${M.CARSON.floors}`]]),
  carson2: P(124, "橱窗和转角入口上方的铸铁装饰。"),
  steerage: P(127, "舷梯、桅杆和楼梯:施蒂格利茨说他看到的形状。"),
  steerage2: P(127, "上层甲板,俯视着三等舱。"),
  brancusi: P(129, "两个形象相接的线:眼睛、嘴唇,石块没有分开。"),
  brancusi2: P(129, "手臂,一道带子环绕着两个形象。"),
  fallingwater: P(139, "悬臂式露台:钢筋混凝土一端锚固,向外伸出到溪流之上。"),
  fallingwater2: P(139, "熊跑溪和它的瀑布,在房子下面。"),
  seagram: P(146, "青铜工字梁窗棂:它们显示出玻璃后面的框架,却不承重。", () => [['stories', `${M.SEAGRAM.floors}`], ['height', `约 ${M.SEAGRAM.m} m`]]),
  seagram2: P(146, `广场和水池:塔楼从公园大道后退约 ${M.SEAGRAM.back} m。`, () => [['setback', `约 ${M.SEAGRAM.back} m`]]),
  marilyn: P(147, `${M.MARILYN.per} 张彩色的脸,丝网印刷,色彩是平涂的色块。`),
  marilyn2: P(147, `${M.MARILYN.per} 张黑白的脸,褪色而模糊。`),
  bay: P(149, "倾倒:稀释的丙烯颜料倒在地上未打底的画布上。"),
  bay2: P(149, "浸染:颜色渗入织物纹理,而不是铺在表面。"),
  fridas: P(140, "连接她们心脏的血管,被剪断并夹住,滴在白色的裙子上。"),
  fridas2: P(140, "一幅小小的童年迭戈·里维拉肖像,由墨西哥装束的弗里达拿着。"),
  narcissus: P(148, `草间弥生和她的牌子“你的自恋,出售”:每个球 ${M.NARCISSUS.lire.toLocaleString('en-US')} 里拉。`, () => [['year', `${M.NARCISSUS.year}`]]),
  narcissus2: P(148, `草坪上的 ${M.NARCISSUS.balls.toLocaleString('en-US')} 个镜面球,每个都映出观者。`, () => [['balls', M.NARCISSUS.balls.toLocaleString('en-US')]]),
  jetty: P(151, `螺旋:长约 ${M.JETTY.ft.toLocaleString('en-US')} ft,宽 ${M.JETTY.wide} ft,${M.JETTY.tons.toLocaleString('en-US')} 吨玄武岩和土。`, () => [['length', `约 ${M.JETTY.ft.toLocaleString('en-US')} ft`], ['built', `${M.JETTY.built} 年 4 月`]]),
  jetty2: P(151, "大盐湖,它的水位淹没了防波堤,又把它还了回来。", s => [['lake', M.lakeLevel(M.U(s, 'jetty')) > 0.6 ? 'high' : M.lakeLevel(M.U(s, 'jetty')) < 0.25 ? 'low' : 'changing']]),
};
