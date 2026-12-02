// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const n0 = M.n0;
const T = M.TODAI, A = M.ARMY, F = M.FORB, B = M.BORO, G = M.ANGKOR, L = M.LONG;

export const PAGES = [
  {
    kicker: "第 8 单元", title: "南亚、东亚和东南亚", sub: "公元前 300 年至公元 1980 年",
    body: `
      <p class="lede">亚洲艺术过去是、现在也是全球性的。本单元的 ${M.UNIT.works} 件必学作品,从始建于公元前三世纪的印度中部佛塔,到 1960 年代印制了数亿份的中国海报,来自印度、中国、朝鲜半岛、日本、柬埔寨和爪哇。</p>
      <p>有两种力量贯穿其中。宗教:佛教、印度教、道教、儒教和神道教各自需要新的形式(佛塔、印度教神庙、圣像、禅宗庭园),本单元的许多作品是为支持信仰和修行而制作的。还有交流:陆上的丝绸之路和海上的季风航线,把佛教从印度带到中国、朝鲜半岛和日本,把中国瓷器带往西方,后来又把伊斯兰教带到印度,把欧洲版画带给莫卧儿画家。</p>
      <p>图示让时钟从 ${M.fmtYear(M.MAP.from)} 走到 ${M.fmtYear(M.MAP.to)}:每件作品在时钟走到它的年代时,${red('red')},在其所在地升起。可移动的作品(帛幡、花瓶、版画)则立在它被发现或制作的地方。</p>
      <table class="data">
        <tr><th>主题</th><th></th><th>作品</th></tr>
        <tr><td>8.1</td><td>材料、过程和技法</td><td>196, 204, 205, 210, 211</td></tr>
        <tr><td>8.2</td><td>目的与受众</td><td>192, 193, 194, 197, 200, 201, 202, 203, 206, 212</td></tr>
        <tr><td>8.3</td><td>文化内部与文化之间的互动</td><td>195, 198, 199, 208, 209</td></tr>
        <tr><td>8.4</td><td>理论与解释</td><td>207</td></tr>
      </table>
      <p>CED 指出的该地区的特色形式:佛教舍利<b>佛塔</b>、绢和纸上的单色<b>水墨画</b>、<b>宝塔</b>、枯山水庭园和茶室,以及日本的<b>木版画</b>。绘画重轮廓线而不重明暗塑造,在中国,<b>书法</b>的地位高于绘画。第 8 单元约占选择题部分的 ${M.UNIT.share},是第 1、7 和 9 单元权重的两倍。</p>`,
    cam: { target: [ST.map - 2, 0, 1.0], az: 0, el: 64, dist: 104 }, lit: 'w192', look: {}, scene: 'map',
    fig: "二十一件作品,从桑奇到江户",
  },
  // ---------------- 8.1 Materials, processes and techniques ----------------
  {
    kicker: '8.1', title: "金冠和玉冠", sub: "新罗,朝鲜半岛:树与鹿角之冠",
    body: `
      ${plate(196)}
      <p class="lede">一顶薄金片制成的王冠,高 ${M.CROWN.cm} cm,出土于新罗王国都城庆州的双墓皇南大塚北坟。</p>
      <p>头带上有 ${M.CROWN.trees} 根形如风格化<b>树木</b>的立饰,枝条层层分叉,背面有 ${M.CROWN.antlers} 根形如<b>鹿角</b>的立饰。数以百计的小金片和逗号形的玉饰(<b>曲玉</b>,gogok)用金丝挂满全冠,每一动都会颤动闪烁;两侧垂着长长的垂饰。</p>
      <p>黄金经切割、冲压并用金丝连接:这是<b>金属工艺</b>,也就是 CED 所指的媒介。树与鹿角通常借助朝鲜的<b>萨满教</b>来解读:树连接大地与天空,鹿是神圣的动物,戴这顶王冠的统治者同时也是仪式的中介。同一座墓中的一条腰带上刻有一位女子的名字,所以这座北坟被认为是王后的;南坟中国王的王冠是鎏金青铜的。它如此轻薄、悬挂得如此松散,大概是为仪式和随葬而制,而不是日常佩戴。</p>
      <p>考试要点:凭它的形式(树、鹿角、曲玉)判定为新罗作品,并把材料与身份和信仰联系起来。图示将它转动:${red('red')}树形立饰,${blue('blue')}鹿角。</p>`,
    cam: { target: [ST.crown, 2.9, 0], az: 16, el: 14, dist: 15 }, lit: 'trees', look: {}, scene: 'crown',
    fig: "前面是树,后面是鹿角",
  },
  {
    kicker: '8.1', title: "大维德花瓶", sub: "已知最早有纪年的青花瓷",
    body: `
      ${plate(204)}
      <p class="lede">A pair of temple vases, each about ${M.VASES.cm} cm high, of white <b>porcelain</b> painted in cobalt blue <b>under the glaze</b>, made in the Yuan (Mongol) dynasty and dated by their inscriptions to ${M.VASES.year}.</p>
      <p>Each is painted in bands: a four-clawed <b>dragon</b> among clouds winds round the body, phoenixes fly on the neck, and bands of flowers and leaves fill the rest; the handles are shaped as elephants’ heads. The cobalt is painted on the unfired clay, the vase is glazed and fired once at high heat, and the blue fuses under a clear, glassy skin.</p>
      <p>The inscription on each neck names the donor, Zhang Wenjin, and records that he gave the pair, with an incense burner, to a Daoist temple of General Hu Jingyi in Jiangxi, to pray for his family’s protection and prosperity. The vases are named for Sir Percival David, who bought one in the 1920s and reunited the pair in 1935. Because they carry a date, they anchor the history of Chinese blue-and-white: when David found them, they were the earliest dated pieces known.</p>
      <p>On the exam: high-fired porcelain and cobalt underglaze as a Chinese technical achievement, and blue-and-white as a trade good imitated from Iran to Europe. The figure: ${red('red')} the dated inscriptions, ${blue('blue')} the cobalt dragons.</p>`,
    cam: { target: [ST.vases, 1.8, 0], az: 0, el: 8, dist: 15 }, lit: 'inscription', look: {}, scene: 'vases',
    fig: "一对花瓶,颈部各有纪年",
  },
  {
    kicker: '8.1', title: "《申叔舟像》", sub: "一位朝鲜官员,身着品级官服端坐",
    body: `
      ${plate(205)}
      <p class="lede">申叔舟(Sin Sukju,${M.SUKJU.born}–${M.SUKJU.died})是朝鲜王朝的一位学者型官员,历仕数位国王,官至最高职位,并参与创制了朝鲜文字谚文(Hangul)。这幅肖像由宫廷的<b>图画院</b>(宫廷画院)所绘,大约在 1455 年,当时他约 38 岁,刚被封为功臣。</p>
      <p>他全身端坐在椅子上,身着官服:戴着有两翼的黑纱帽,穿长袍,胸前是<b>胸背</b>,一块绣有云间双鸟的方形补子,任何观者一看便知他在文官等级中的位置。身体构成一个宽阔稳定的三角形;面部以细线勾勒,几乎没有明暗,长袍以平涂的色彩表现,褶纹清晰利落。</p>
      <p>其技法正是 CED 的要点:<b>绢本水墨设色</b>,面部用细线,长袍用平涂色彩,由受过训练的宫廷画师而不是文人业余画家绘制。它的目的是<b>儒家</b>的:功臣肖像表彰忠诚的服务,由他的后代保存并供奉(高灵申氏至今仍拥有它),用于祭祀祖先。肖像是否逼肖很重要,因为这幅画像代表这个人。</p>
      <p>图示:画轴的构图,${blue('blue')}端坐身体的三角形,${red('red')}位于其中心的胸背。</p>`,
    cam: { target: [ST.sukju, 2.2, 0], az: 0, el: 4, dist: 15 }, lit: 'badge', look: {}, scene: 'sukju',
    fig: "一个三角形,和一枚品级补子",
  },
  {
    kicker: '8.1', title: "《红白梅图》", sub: "尾形光琳的一对金屏风",
    body: `
      ${plate(210)}
      <p class="lede">一对二扇<b>折叠屏风</b>(屏风,byobu),每扇 ${M.KORIN.h} × ${M.KORIN.w} cm,出自江户时代的尾形光琳之手:左屏是一株老白梅,右屏是一株年轻的红梅,两者之间是一条朝我们涌来、越来越宽的溪流。</p>
      <p>底面是<b>金箔</b>。溪流用<b>银箔</b>铺成,带有旋转的纹带;银箔随时间变黑,所以现在看上去是深色的(MOA 美术馆 2011 年的一项研究证实它是银)。树干使用<b>垂込</b>(tarashikomi),把墨或色彩滴在仍然湿润的底层上,使其聚积、洇开,形成斑驳的树皮。平面装饰性的水,对着写实的树木:两种观看方式并存于同一画面。</p>
      <p>光琳是<b>琳派</b>的得名者(“琳”取自光琳),这是一种装饰风格,他承袭自更早的画家俵屋宗达和本阿弥光悦。这样的屏风用来分隔和装饰富商与武士的房间;折叠起来后,构图碎成锯齿形,溪流也随之转折。</p>
      <p>CED 把这件作品与<i>大浪</i>配对比较。图示将屏风折叠与展开:${red('red')}红梅,${blue('blue')}溪流。</p>`,
    cam: { target: [ST.korin, 1.5, 0.4], az: 0, el: 14, dist: 17 }, lit: 'redplum', look: {}, scene: 'korin',
    fig: "两扇屏风,折叠与展开",
  },
  {
    kicker: '8.1', title: "《神奈川冲浪里》", sub: "北斋的《大浪》,一幅木版画",
    body: `
      ${plate(211)}
      <p class="lede">一幅<b>多色木版画</b>,大都会艺术博物馆所藏的一印本尺寸为 ${M.WAVE.h} × ${M.WAVE.w} cm,出自葛饰北斋的系列作品<i>《富岳三十六景》</i>(${M.WAVE.series} 幅版画,后增至 ${M.WAVE.series + M.WAVE.added} 幅)。</p>
      <p>一道巨浪卷过三条载着桨手的船,浪尖碎成爪子般的浪花;远处,小小的<b>富士山</b>坐在它下面,前景的一朵小浪重复着它的圆锥形。地平线很低,空间向后退去,是北斋从欧洲版画中学到的西方手法,而线条、平涂色彩和图案仍是日本的。</p>
      <p>木版画(<b>浮世绘</b>,“浮世的图画”)是团队的作品:画师画出设计稿,刻工为每种颜色刻一块版,印工按顺序上墨压印,出版商(这里是西村屋与八)出资并销售。深蓝色是<b>普鲁士蓝</b>,一种人工合成的颜料,经荷兰人输入,在日本变得新近便宜。版画价格低廉,印制数以千计,面向城市观众:起初大约印了一千张,总共大概印了八千张。</p>
      <p>它们的影响向西传播:日本对外通商后,这类版画滋养了欧洲的<b>日本主义</b>(德彪西把这朵浪放在了《<i>La Mer</i>》的封面上,1905 年)。图示:${red('red')}浪,画出它升起的过程,${blue('blue')}富士山。</p>`,
    cam: { target: [ST.wave, 1.8, 0], az: 0, el: 4, dist: 13 }, lit: 'wave', look: {}, scene: 'wave',
    fig: "浪,以及其下的富士山",
  },
  // ---------------- 8.2 Purpose and audience ----------------
  {
    kicker: '8.2', title: "桑奇大塔", sub: "一座实心的舍利圆丘,信众绕行礼拜",
    body: `
      ${plate(192)}
      <p class="lede"><b>佛塔</b>(stupa)是建在佛陀或圣师舍利之上的土丘。桑奇大塔宽 ${M.SANCHI.d} m,高 ${M.SANCHI.h} m,最初是孔雀王朝阿育王在公元前三世纪建造的砖砌土丘,在公元前二世纪被扩大一倍并包上石头,公元前一世纪前后又添建了 ${M.SANCHI.gates} 座雕刻塔门。</p>
      <p>它是实心的:没有可进入的内部。覆钵(<b>anda</b>)坐落在台基上;顶上是一圈方形围栏(<b>harmika</b>),围着一根立杆,杆上有三层石伞(<b>chattra</b>),是尊荣的标志。一圈石围栏(<b>vedika</b>)围出沿底部的一条路径,四座<b>塔门</b>(toranas)立在四个方位,横梁上雕刻着佛陀的前世与一生,以及带来生育与好运的体态丰满的树神(<b>药叉女</b>,yakshis)。</p>
      <p>它的功能是一种仪式:<b>右绕礼</b>(pradakshina),顺时针绕覆钵行走,让它始终在右手边,是一种行走中的禅修。覆钵通常被解读为世界之山,立杆则是世界之轴。在早期浮雕中,佛陀本人从不以人形出现;他通过象征物来表现:脚印、空宝座、一棵树、一个法轮。</p>
      <p>图示:${red('red')}一位朝圣者从东门进入并绕行一周,${blue('blue')}塔门。</p>`,
    cam: { target: [ST.sanchi, 0.9, 0], az: 24, el: 32, dist: 20 }, lit: 'pilgrim', look: {}, scene: 'sanchi',
    fig: "绕行一周,顺时针",
  },
  {
    kicker: '8.2', title: "兵马俑", sub: "守卫中国第一位皇帝的军队",
    body: `
      ${plate(193)}
      <p class="lede">秦始皇在公元前 221 年统一中国,自称第一位皇帝。在西安以东他的陵墓封土附近,农民于 ${A.found} 年挖井时挖通了一个坑,里面是与真人等大的泥塑士兵,这是三个坑中的第一个。三个坑里共有 ${n0(A.figures)} 多尊人像;仅1号坑就约 ${A.pit[0]} × ${A.pit[1]} m,估计有约 ${n0(A.pit1)} 尊。</p>
      <p>他们按战斗队形站立,面朝东,在由土墙隔开的长廊里:弓箭手、步兵、战车和马匹、军官。每尊都由<b>模具</b>制成的部件(底座和脚、腿、躯干、手臂、手、头)组装,再由手工修整,所以面孔、发式和服装各不相同:这是工业规模的<b>模块化生产</b>,却仍有个性。他们曾涂有鲜艳的色彩,如今大多已剥落,手持的是真正的青铜兵器。</p>
      <p>他们的目的是在来世侍奉并保护皇帝,是庞大陵墓建筑群的一部分;史学家司马迁写道,有 700,000 名劳工修建了它。封土本身从未被打开。这支军队是秦国的证据:标准化(文字、度量衡、钱币,在这里还有士兵),以及调动这种规模劳力的权力。</p>
      <p>图示:1号坑的队列,以及在 ${red('red')} 中,一尊高约 ${A.m} m 的士兵依次由部件组装而成。</p>`,
    cam: { target: [ST.warriors + 0.6, 0.6, -1.0], az: 22, el: 28, dist: 20 }, lit: 'soldier', look: {}, scene: 'warriors',
    fig: "一个兵俑,由部件而成",
  },
  {
    kicker: '8.2', title: "轪侯夫人的丧葬帛画", sub: "一幅宇宙的丝绸地图,盖在她的棺上",
    body: `
      ${plate(194)}
      <p class="lede">一幅彩绘丝绸的T形帛画,长 ${M.DAI.cm} cm,于 ${M.DAI.found} 年出土于长沙马王堆1号墓,覆盖在辛追(轪侯夫人,轪侯之妻)四重套棺中最内一层之上,她约在公元前 ${-M.DAI.died} 年去世。她的遗体密封在木炭和黏土中,保存得出奇完好。</p>
      <p>它自下而上分三界阅读。最下面是<b>冥界</b>:一个站在鱼和蛇上的巨人托着大地。其上是<b>生者的世界</b>:葬礼上的哀悼者和祭器。再往上是轪侯夫人本人,拄着手杖,身后有侍从,身前有跪着的人,头顶有华盖。一枚玉<b>璧</b>,上面穿过两条龙,连接了各界。最上面,在横梁处,是<b>天界</b>:内有乌鸦的太阳、有蟾蜍的新月、蛇身神,以及有守卫的天门。</p>
      <p>它的用途有争议:是葬礼队伍中举着的幡,是招魂的图像,还是引导她的灵魂前往仙界的指南。这三种都把死者置于一种宇宙秩序之中,这是汉代中国人把宇宙看作分层又相连的观念。</p>
      <p>图示:T形的各界,${blue('blue')}玉璧,${red('red')}轪侯夫人和她升向天界的灵魂。</p>`,
    cam: { target: [ST.dai, 2.6, 0], az: 0, el: 4, dist: 16 }, lit: 'lady', look: {}, scene: 'dai',
    fig: "一幅帛幡上的三界",
  },
  {
    kicker: '8.2', title: "东大寺", sub: "皇帝的大佛及其巨大的守护者",
    body: `
      ${plate(197)}
      <p class="lede">${T.edict} 年,圣武天皇下令铸造一尊巨大的青铜佛像,并建造奈良的东大寺来安置它,东大寺是遍布日本的国分寺网络之首。佛像的眼睛于 ${T.eye} 年点上,仪式上有远自印度来的僧人出席。</p>
      <p>大佛是<b>卢舍那佛</b>(Vairocana),宇宙之佛,坐像,高约 ${T.buddha} m,以青铜分段铸造。安置它的殿宇<b>大佛殿</b>(Daibutsuden)曾被烧毁又重建;现在这座建成于 ${T.rebuilt} 年,宽约 ${T.wide} m,比最初的约 ${T.wideOld} m 窄;它长期是世界上最大的木构建筑。木构配陶瓦屋顶,沿袭中国的样式,正如 CED 对日本建筑所指出的。</p>
      <p>大南门(<b>南大门</b>,Nandaimon)重建于 12 世纪末,里面有两尊<b>仁王</b>(Nio),凶猛的守护王,高约 ${T.nio} m,由运庆和快庆带领庆派于 ${T.nioYear} 年用约 ${T.days} 天雕成。它们采用<b>寄木造</b>(yosegi-zukuri),许多木块分别雕刻再拼装,使团队能快速工作,也避免木头开裂。其肌肉的写实感属于镰仓时代。</p>
      <p>目的:皇室的赞助使佛教成为国教,东大寺成为其中心。图示:${red('red')}被剖开的大殿中的佛像,最初更宽的大殿化作虚影,${blue('blue')}门里的仁王。</p>`,
    cam: { target: [ST.todaiji, 2.0, 1.2], az: 32, el: 24, dist: 26 }, lit: 'buddha', look: {}, scene: 'todaiji',
    fig: "佛、殿、守护像",
  },
  {
    kicker: '8.2', title: "拉克什马纳神庙", sub: "一座印度教神庙,如同山峰,升向圣所",
    body: `
      ${plate(200)}
      <p class="lede">卡朱拉霍的一座毗湿奴神庙,由昌德拉国王亚肖瓦曼始建,据其铭文,于 ${M.LAK.year} 年在他的儿子丹加治下落成奉献。它用砂岩建造,属于北方的<b>那加罗</b>(Nagara)风格。</p>
      <p>印度教神庙是神的居所。信徒从东面登上高高的<b>平台</b>(jagati),穿过入口门廊、<b>曼达帕</b>(mandapa,厅堂)、大厅和前厅,进入昏暗的<b>圣室</b>(garbhagriha,意为“子宫室”),神像就安放在这里。每一处空间的屋顶都一级比一级高,直到最高的塔——<b>希卡拉</b>(shikhara)——矗立在圣室之上,周围环绕着较小的塔尖:一列山峰,象征圣山须弥山或凯拉萨山。平台的四角各有一座较小的神龛,共计五座,这就是<b>五殿式</b>(panchayatana)布局。</p>
      <p>外墙上有成带的雕刻:神祇、天女,以及成对的男女(<b>密图纳</b>,mithuna),其中一些在拥抱,被视为吉祥之兆,也象征与神合一。礼拜是<b>达善</b>(darshan),即看见神并被神看见,同时绕神龛而行。这一布局引导人从明亮的外部世界走向幽暗的中心。</p>
      <p>图中依次爬升各层屋顶,从门廊到塔楼:${red('red')} 圣室及其希卡拉,${blue('blue')} 四座角上的神龛。</p>`,
    cam: { target: [ST.lakshmana, 2.0, 0], az: 14, el: 16, dist: 26 }, lit: 'shikhara', look: {}, scene: 'lakshmana',
    fig: "屋顶层层升向圣所",
  },
  {
    kicker: '8.2', title: "溪山行旅图", sub: "范宽的巨幅山水",
    body: `
      ${plate(201)}
      <p class="lede">一幅绢本水墨淡设色立轴,${M.FAN.h} × ${M.FAN.w} cm,作者范宽是北宋画家,据说隐居山林(台北故宫博物院)。</p>
      <p>画面分三层。前景布满巨石。中景是山脊上树木覆顶,其间露出寺庙的屋顶,右下方一队小小的骡队和<b>行旅者</b>沿小路走来。一道云雾截断了视线;其后一座<b>巍峨的主峰</b>升起,占据了三分之二的绢面,一道细瀑从山壁倾泻而下。如雨点般的皴法塑造出岩石。画面没有单一视点:我们俯视前景,又仰视山峰。</p>
      <p>比例就是意义:人渺小,自然广大而有序,这是道家和新儒家宇宙观的图像,人在与宇宙的和谐中找到自己的位置。山水成为中国绘画的主要题材。范宽的签名直到 1958 年才被发现,藏在行旅者旁边的树叶间。</p>
      <p>这张图:${blue('blue')}山的轮廓,${red('red')}山脚下的行旅者。</p>`,
    cam: { target: [ST.fankuan, 2.5, 0], az: 0, el: 4, dist: 16 }, lit: 'travelers', look: {}, scene: 'fankuan',
    fig: "行旅者与山",
  },
  {
    kicker: '8.2', title: "舞王湿婆", sub: "那塔罗阇:朱罗时期用于游行的青铜像",
    body: `
      ${plate(202)}
      <p class="lede">湿婆在火环之中跳着极乐之舞,这支舞创造并毁灭宇宙。这尊<b>铸造青铜像</b>由南印度泰米尔纳德的朱罗王朝用<b>失蜡法</b>制成;大都会艺术博物馆所藏的一件高 68.3 cm。</p>
      <p>每一个要素都是图像志。右上手持小鼓(<b>达马鲁</b>,damaru),鼓声创造万物;左上手托火焰,火焰毁灭万物。右下手举起,结<b>无畏印</b>(abhaya mudra),意为“不要害怕”。左下手横过身体,指向抬起的左脚,这只脚赐予解脱。右脚踩在<b>阿帕斯马拉</b>(Apasmara)身上,他是无知的侏儒。湿婆的发绺随舞蹈的速度飞扬,恒河女神被缠在其中;火环(<b>prabhamandala</b>)就是宇宙本身。</p>
      <p>这类青铜像用于<b>游行</b>:节日里被装扮、戴上花环,用杠子抬出神庙,让所有人都能看到神(<b>达善</b>,darshan)。CED 的要点是:印度教的修行是图像性的,所以神像是礼拜的核心。这支舞与奇丹巴勒姆的神庙相联系。</p>
      <p>这张图:${red('red')}湿婆在舞蹈中摇摆,${blue('blue')}火环。</p>`,
    cam: { target: [ST.nataraja, 1.9, 0], az: 0, el: 6, dist: 15 }, lit: 'shiva', look: {}, scene: 'nataraja',
    fig: "火环中的舞蹈",
  },
  {
    kicker: '8.2', title: "《夜袭三条殿》", sub: "一幅日本战争手卷,从右向左展读",
    body: `
      ${plate(203)}
      <p class="lede">一幅纸本水墨设色的<b>手卷</b>,画面高 ${M.SANJO.h} cm、长 ${M.SANJO.w} cm(波士顿美术馆),出自讲述平治年间事件的绘卷,绘于镰仓时代,距事件约一个世纪。</p>
      <p>${M.SANJO.attack}(平治 1 年十二月)的夜里,藤原信赖及其源氏同盟攻击了京都的三条殿,放火焚烧,并劫走了上皇后白河。手卷从<b>右向左</b>展读,一次展开约一臂长:车马和骑手冲入;宫殿燃烧,屋顶以倾斜的俯视角度画出,周围是士兵、弓箭手和死者构成的人群;然后军队押着俘虏向左驰出。</p>
      <p>风格是<b>大和绘</b>,即日本风格的绘画:色彩鲜明,线条精细,以高处的斜视角看进建筑内部。手卷控制着时间:读者依次展开故事,大火是位于中央的高潮。它的观众是朝廷和武士精英,它赞颂武士的崛起,他们将从镰仓幕府起统治日本数百年。</p>
      <p>这张图从右端展开手卷:${red('red')}燃烧的宫殿,${blue('blue')}离去的骑手。</p>`,
    cam: { target: [ST.sanjo + 0.5, 0.4, 0.2], az: 0, el: 58, dist: 10 }, lit: 'fire', look: {}, scene: 'sanjo',
    fig: "一次一臂长",
  },
  {
    kicker: '8.2', title: "紫禁城", sub: "位于世界轴线上的皇帝宫殿",
    body: `
      ${plate(206)}
      <p class="lede">北京的皇宫,为迁都于此的明朝永乐皇帝在 ${F.from}–${F.to} 年建造,明清两代共有 ${F.emperors} 位皇帝居于此,直到最后一位退位。它占地 ${F.long} × ${F.wide} m,外有宽 ${F.moat} m 的护城河和高 ${F.wall} m 的城墙;自 1925 年起成为故宫博物院。</p>
      <p>它之所以“禁”,是因为未经皇帝许可,任何人都不能进入。一切都沿着严格的<b>南北轴线</b>布置,面朝南,这是中国礼制对统治者的要求。访客从呈 U 形的<b>午门</b>进入,穿过大庭院来到<b>外朝</b>:三大殿,其中最大的是<b>太和殿</b>,即朝堂,建在三层汉白玉台基上。它们之后是<b>内廷</b>、寝宫和御花园。两侧的配殿沿轴线成对对称。</p>
      <p>这一布局表现儒家的等级制度,CED 特别指出这是中国的特点(“等级分明、差别有序的社会”):每一道门、每一座庭院、每一级台阶都使访客更接近皇帝,即位于世界中心的天子。黄色琉璃瓦只供皇帝使用;殿堂的大小、屋脊上走兽的数量和台基的高度标示着等级。</p>
      <p>这张图:${red('red')}轴线以及一名访客由南向北沿轴线行走,${blue('blue')}护城河。</p>`,
    cam: { target: [ST.forbidden, 0, 0.4], az: 18, el: 52, dist: 30 }, lit: 'axis', look: {}, scene: 'forbidden',
    fig: "沿轴线,从门到花园",
  },
  {
    kicker: '8.2', title: "《毛主席去安源》", sub: "一幅画被印成海报,进入千家万户",
    body: `
      ${plate(212)}
      <p class="lede">${M.MAO.year} 年,在文化大革命中,学生刘春华画了青年毛泽东在 ${M.MAO.walk} 年前往江西安源煤矿、去组织矿工的情景。这幅油画被复制成<b>彩色石版画</b>;据报道印了约 ${M.MAO.copies / 1e6} 百万份。</p>
      <p>毛泽东身穿长衫,大步朝我们走来,双拳紧握,腋下夹着一把油纸伞,昂着头。我们是从下方仰视他,背景是云开雾散的天空和群山:他年轻、沉着、坚定,几乎发出光芒。风格是<b>社会主义现实主义</b>,一种来自苏联的学院式写实手法,是为了让所有人一看就懂。</p>
      <p>目的是政治性的。这幅图把毛泽东放在 1922 年安源罢工的中心,而那段故事原来是归功于他的对手刘少奇(当时正遭清洗)和组织者李立三的。它印了数亿份,张贴在家里、办公室和学校里,印在徽章和邮票上,对毛泽东个人崇拜的作用,就如同宗教圣像之于信仰;CED 把它列为体现目的与受众的作品。</p>
      <p>这张图:${red('red')}海报上的毛泽东,${blue('blue')}副本不断堆叠,每一张是 ${M.MAO.copies / 30 / 1e6} 百万。</p>`,
    cam: { target: [ST.mao - 0.4, 1.9, 0], az: 0, el: 6, dist: 20 }, lit: 'mao', look: {}, scene: 'mao',
    fig: "一幅图像,九亿次",
  },
  // ---------------- 8.3 Interactions within and across cultures ----------------
  {
    kicker: '8.3', title: "龙门石窟", sub: "凿在河边崖壁上的佛教雕塑",
    body: `
      ${plate(195)}
      <p class="lede">在洛阳以南、伊河两岸绵延约一公里的石灰岩崖壁上,工匠开凿了 ${n0(L.caves)} 个洞窟和龛,有约 ${n0(L.statues)} 尊造像和 ${n0(L.inscriptions)} 处铭文,时间从 493 年北魏迁都于此,一直延续到宋代。</p>
      <p>其中最伟大的是露天的<b>奉先寺</b>,为唐高宗而造,于 ${L.done} 年完工。一尊坐姿的<b>卢舍那</b>佛(Vairocana),高 ${L.vairocana} 米,居于中央,两侧是两位弟子僧人、两位戴冠的<b>菩萨</b>、两位天王和两位凶猛的护法:共九尊造像,按大小和神情的平静程度排列,从安详的佛向外直到肌肉发达的护法,这是<b>比例等级</b>(hierarchy of scale)。据说武则天曾捐出脂粉钱 20,000 贯用于此工程。</p>
      <p>这处遗址体现的是<b>交流互动</b>:石窟佛寺经<b>丝绸之路</b>,穿过中亚,从印度传入中国。较早的北魏造像清瘦而抽象;唐代的卢舍那佛则丰满、圆润而自然,是中国对印度和中亚来源的综合,其形象又传到朝鲜半岛和日本(比较东大寺的卢舍那佛)。CED 建议把龙门、婆罗浮屠和泰姬陵联系起来,构成一张概念网。</p>
      <p>图中:开凿在满是龛的崖壁中的敞开洞窟;一根标尺依次量过各个等级,先是 ${red('red')} 佛,再是 ${blue('blue')} 两端的护法。</p>`,
    cam: { target: [ST.longmen, 3.2, 0], az: 0, el: 12, dist: 34 }, lit: 'vairocana', look: {}, scene: 'longmen',
    fig: "九尊像,按大小排列",
  },
  {
    kicker: '8.3', title: "婆罗浮屠", sub: "螺旋式攀登的佛教之山",
    body: `
      ${plate(198)}
      <p class="lede">Built by the Sailendra dynasty in central Java over a natural hill, about 123 m square at the base: ${B.square} square terraces and 3 round ones, ${B.buddhas} Buddha statues and ${n0(B.panels)} relief panels, the largest Buddhist monument in the world.</p>
      <p>It is a stupa and a <b>mandala</b>, a diagram of the cosmos, climbed in stages. The pilgrim walks each terrace <b>clockwise</b> before going up, through three realms: the foot, <b>Kamadhatu</b>, the world of desire, whose reliefs of cause and effect were later covered by an added base; the square galleries, <b>Rupadhatu</b>, the world of forms, walled with narrative reliefs of the Buddha’s lives and teaching; and the round terraces, <b>Arupadhatu</b>, the formless world, open to the sky, where ${M.STUPAS} perforated stupas (${B.round.join(', ')}) each hold a seated Buddha half seen through the stone lattice. At the summit, a great closed stupa.</p>
      <p>Borobudur shows Indic religion grafted onto Southeast Asia: Indian Buddhism, carried along the monsoon sea routes, built in Javanese volcanic stone by a local dynasty. Abandoned and overgrown, it was cleared in the 19th century and restored from 1975 to 1982 with UNESCO.</p>
      <p>The figure: ${red('red')} a pilgrim climbing round each level, ${blue('blue')} the ${M.STUPAS} stupas.</p>`,
    cam: { target: [ST.borobudur, 1.6, 0], az: 28, el: 34, dist: 30 }, lit: 'climber', look: {}, scene: 'borobudur',
    fig: "绕完每一层,再向上",
  },
  {
    kicker: '8.3', title: "吴哥窟与吴哥通王城", sub: "高棉的庙山及其旁边的城",
    body: `
      ${plate(199)}
      <p class="lede">吴哥是柬埔寨高棉帝国的都城。它最伟大的寺庙<b>吴哥窟</b>(Angkor Wat)建于 12 世纪上半叶,由国王苏利耶跋摩二世下令建造,供奉印度教神毗湿奴。</p>
      <p>它是一座<b>寺庙山</b>(temple-mountain),是印度教宇宙的模型。一道宽 ${G.moat} 米的护城河象征环绕世界的海洋,围住整座建筑,其外缘约 ${G.site[0]} × ${G.site[1]} 公里;其内是一圈 ${n0(G.wall[0])} × ${n0(G.wall[1])} 米的外墙。三层回廊一层套着一层、一层高过一层,五座塔按<b>梅花形</b>(quincunx,四角加中央)排列,象征<b>须弥山</b>的五座山峰,中央一座高约 ${G.tower} 米。它不同寻常地朝向<b>西方</b>,即与死亡相关的方向,这说明它也是国王的陵庙。回廊上有长幅浮雕,其中有长约 49 米的<b>搅乳海</b>:诸神与魔众拉动一条巨蛇,从海中搅出长生不老的甘露。</p>
      <p>同一世纪晚期,阇耶跋摩七世建造了城墙环绕的<b>吴哥通王城</b>(Angkor Thom),每边长 3 公里,巴戎寺位于正中;他是大乘<b>佛教</b>徒,寺塔上刻有巨大的面容,被解读为观世音菩萨、国王,或二者兼有。吴哥展现了印度宗教如何被东南亚宫廷所改造,以及在同一座城市中从印度教到佛教的赞助转变。</p>
      <p>图中由外向内构建它:${blue('blue')} 护城河,${red('red')} 五座塔(按比例缩小的寺庙,城墙和护城河被收拢)。</p>`,
    cam: { target: [ST.angkor, 0.6, 0], az: 20, el: 40, dist: 38 }, lit: 'towers', look: {}, scene: 'angkor',
    fig: "海洋、围墙、回廊、山峰",
  },
  {
    kicker: '8.3', title: "《贾汉吉尔偏爱苏非谢赫而非国王》", sub: "比奇特为莫卧儿画册所作的寓意画",
    body: `
      ${plate(208)}
      <p class="lede">一幅纸本水彩、金和墨的绘画,${M.JAH.h} × ${M.JAH.w} cm,作者比奇特(Bichitr),为莫卧儿皇帝贾汉吉尔(Jahangir)的画册而作(弗利尔美术馆)。</p>
      <p>贾汉吉尔坐在一座<b>沙漏</b>形的宝座上,沙漏的沙正在流尽,他转身把一本书递给一位苏菲,即阿杰梅尔契斯提圣陵的谢赫·侯赛因(Shaikh Husain)。下方等候的是一位奥斯曼苏丹和英国的<b>詹姆斯一世</b>(依欧洲肖像画临摹),最下方是比奇特本人,手里拿着一幅画:那是他的自画像。贾汉吉尔头后是一个巨大的<b>光环</b>,把太阳和新月连在一起。四个小爱神(欧洲艺术中有翅膀的丘比特)飞在上方,并坐在沙漏上,那里的题词祝愿皇帝统治一千年。</p>
      <p>其含义是一则<b>寓意</b>:皇帝更看重精神智慧而不是世俗权力,他的统治胜过所有国王。它的来源是混合的,正是 CED 所说的跨文化交流:波斯手抄本绘画、印度肖像画,以及由商人、传教士和英国大使托马斯·罗爵士(Sir Thomas Roe)带来的欧洲版画和绘画中的光环、小爱神、立体塑造和写实肖像。莫卧儿绘画是为一小群有学识的宫廷观众手持欣赏、研究而作的。</p>
      <p>这张图:${red('red')}书从皇帝传到谢赫,${blue('blue')}他略过的那些国王。</p>`,
    cam: { target: [ST.jahangir, 2.1, 0], az: 0, el: 4, dist: 15 }, lit: 'book', look: {}, scene: 'jahangir',
    fig: "书交给了谢赫",
  },
  {
    kicker: '8.3', title: "泰姬陵", sub: "天堂花园中的陵墓",
    body: `
      ${plate(209)}
      <p class="lede">莫卧儿皇帝沙·贾汗(Shah Jahan)在阿格拉为妻子泰姬·玛哈尔(Mumtaz Mahal)建造了这座陵墓,她于 ${M.TAJ.died} 年在生下他们的第十四个孩子时去世。工程从 ${M.TAJ.from} 年持续到 ${M.TAJ.to} 年,建筑师是乌斯塔德·艾哈迈德·拉合里(Ustad Ahmad Lahori)。</p>
      <p>陵墓用白色的<b>马克拉纳大理石</b>建成,镶嵌半宝石,组成花卉图案(<b>硬石镶嵌</b>,pietra dura);拱形门楼(<b>pishtaqs</b>)周围镶有黑色石材的《古兰经》经文,越往高处字母越大,这样从下面看大小就一样。球根形的穹顶坐在鼓座上,平台四角有四座带穹顶的亭阁(chhatri)和四座宣礼塔,构成它的轮廓;到顶饰约高 ${M.TAJ.h} m。一座清真寺和一座相配的迎宾厅分列两侧。</p>
      <p>它位于<b>四分花园</b>(charbagh)的北端,这种花园被水渠分成四块,是伊斯兰对有四条河流的天堂的想象;不同寻常的是,陵墓不在花园中心,而在边缘,临亚穆纳河。历史学家韦恩·贝格利(Wayne Begley)认为整个建筑群是末日审判时天堂的模型,陵墓象征神的宝座。它是 CED 用来说明伊斯兰形式(穹顶、花园陵墓、书法)从伊朗和中亚传来、并与印度形式(亭阁、镶嵌工艺)结合的例子。</p>
      <p>这张图:${blue('blue')}花园的水,${red('red')}花园尽头的陵墓,就像访客从南门走进来。</p>`,
    cam: { target: [ST.taj, 0.6, -1.2], az: 0, el: 30, dist: 22 }, lit: 'tomb', look: {}, scene: 'taj',
    fig: "花园尽头的陵墓",
  },
  // ---------------- 8.4 Theories and interpretations ----------------
  {
    kicker: '8.4', title: "龙安寺", sub: "没有人能看全的禅宗枯山水",
    body: `
      ${plate(207)}
      <p class="lede">京都禅寺龙安寺的石庭:约 ${M.RYO.w} × ${M.RYO.d} m 的耙平白砂,苔藓中放置着分成五组(${M.RYO.groups.join(', ')})的 ${M.RYO.rocks} 块石头,四周是一道用黏土混合油制成的矮土墙,油渗出后随时间留下了斑痕。</p>
      <p>它是一座<b>枯山水</b>(karesansui),即“干的风景”:水用砂砾表示,每天被耙成线条,环绕每一组石头。它是供人坐在方丈室的廊上观看的,用来辅助<b>冥想</b>;人不走进其中。从廊上的任何一点看,至少有一块石头被遮住:没有人能同时看见全部 ${M.RYO.rocks} 块。</p>
      <p>对它的诠释正是 CED 在 8.4 的要点,而且不断变化。溪流或海中的岛屿;母虎带着幼崽渡河;云上的山峰;或者纯粹的抽象,这是现代评论者常有的看法,把它与抽象艺术相比。就连它的年代也不确定:寺庙创建于 1450 年,火灾后重建,CED 给出约 1480 年,而现存的设计最可能属于 18 世纪。正如禅的修行所要求的,这座园林不设定单一的含义。</p>
      <p>这张图:观者沿着廊移动,${blue('blue')}视线连向看得见的石头,${red('red')}从那个座位上被遮住的石头。(石头的位置是示意图,不是实测,而是为使规律成立而构建的。)</p>`,
    cam: { target: [ST.ryoanji, 0, 0.5], az: 180, el: 44, dist: 42 }, lit: 'rocks', look: {}, scene: 'ryoanji',
    fig: "十四块看得见,一块被遮住",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).artist, work(n).place, work(n).culture].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });
const P = (text, facts = () => []) => ({ text, facts });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  // the crown
  band: P("头带:金片经切割和錾刻,用扭转的金丝挂着金叶片和玉。", () => [['height', `${M.CROWN.cm} cm`]]),
  trees: P("三根立饰形如程式化的树,分层分枝:被解读为连接天地的世界树。", () => [['uprights', `${M.CROWN.trees}`]]),
  antlers: P("背后两根鹿角形的立饰:鹿是新罗萨满信仰中的神圣动物。", () => [['uprights', `${M.CROWN.antlers}`]]),
  jades: P("逗号形的玉(曲玉,gogok),悬挂着,使金冠摇动时闪闪发光。", () => [['stone', 'jade']]),
  // the vases
  dragons: P("每只花瓶腹部的云间有一条四爪龙,用钴料绘在未烧的坯上,再罩釉。", () => [['technique', "釉下钴蓝"]]),
  inscription: P(`题记:张文进把这一对瓶献给胡净一将军的一座道观,纪年相当于 ${M.VASES.year}。`, () => [['date', `${M.VASES.year}`]]),
  vaseL: P(`大维德花瓶之一:白瓷,高约 ${M.VASES.cm} cm,有象头形的瓶耳。`, () => [['height', `约 ${M.VASES.cm} cm`]]),
  vaseR: P(`这一对中的另一只瓶,1935 年由大维德爵士使二者重新团聚。`, () => [['height', `约 ${M.VASES.cm} cm`]]),
  // Sin Sukju
  sitter: P("申叔舟身着官服坐像,全身可见:带翅的纱帽、袍服、脚凳和有图案的席子。", () => [['lived', `${M.SUKJU.born}–${M.SUKJU.died}`]]),
  badge: P("品级补子:一块绣有云间双鸟的方形补服,标明他文官的品级。", () => [['shows', 'rank']]),
  triangle: P("坐姿的身体形成以中轴为中心的宽三角形:稳定、庄重,合乎儒家礼仪。", () => [['composition', "正面,对称"]]),
  // Korin
  screens: P(`一对两扇的折叠屏风,每扇 ${M.KORIN.h} × ${M.KORIN.w} cm,纸上贴金箔。`, s => [['opened', `${Math.round(100 * M.foldU(M.U(s, 'korin')))}%`]]),
  whiteplum: P("左扇屏风上的老白梅,树干带有垂込(tarashikomi)形成的斑纹。", () => [['technique', 'tarashikomi']]),
  redplum: P("右扇屏风上的年轻红梅,向上生长并向溪流方向弯回。", () => [['screen', 'right']]),
  streamR: P("溪流的右岸,向底边变宽:同样的银箔,现在已变暗。", () => [['material', "银箔(已氧化变暗)"]]),
  stream: P("溪流:银箔,饰以旋转的带状图案,因氧化而发黑;与写实的树木相对,平面而装饰化。", () => [['material', "银箔(已氧化变暗)"]]),
  // the wave
  wave: P("巨浪:一道曲线从左侧升起,在船只上方碎成泡沫的爪子。", s => [['drawn', `${Math.round(100 * M.waveDraw(M.U(s, 'wave')))}%`]]),
  fuji: P("富士山,小而覆雪,远远立在浪谷之中被框住;这就是整个系列的主题。", () => [['series', `${M.WAVE.series} 景,然后 ${M.WAVE.series + M.WAVE.added}`]]),
  boats: P("三条快船(押送船,oshiokuri-bune),桨手在浪下深深地俯身。", () => [['boats', '3']]),
  // Sanchi
  stupa: P(`大塔:台座上的实心穹顶(覆钵,anda),顶上是平头(harmika)和三层伞盖;直径 ${M.SANCHI.d} m。`, () => [['diameter', `${M.SANCHI.d} m`], ['height', `${M.SANCHI.h} m`]]),
  railing: P("石栏楯(vedika),围住环绕塔基的小路:神圣与凡俗之间的界线。", () => [['path', 'clockwise']]),
  gates: P("位于四个方位的四座塔门(toranas),横梁上刻有佛陀的生平和药叉女(yakshis)。", () => [['gateways', `${M.SANCHI.gates}`]]),
  pilgrim: P("一位朝圣者在行右绕礼(pradakshina):从东面进入,顺时针行走,佛塔始终在右侧。", s => [['bearing', `北偏东 ${Math.round(M.walkBearing(M.U(s, 'sanchi')) % 360)}°`]]),
  // the army
  army: P(`1号坑的队列,面朝东,位于夯土墙之间:据估计此坑中约有 ${M.n0(M.ARMY.pit1)} 尊俑。`, () => [["1号坑", `约 ${M.ARMY.pit[0]} × ${M.ARMY.pit[1]} m`], ["所有坑", `超过 ${M.n0(M.ARMY.figures)}`]]),
  soldier: P("一名士兵,由模制的部件组装并用手精修,所以没有两张脸是相同的。", s => { const b = M.buildU(M.U(s, 'warriors')); return [["已安装的部件", `${b.filter(x => x > 0.99).length} of ${M.PARTS.length}`]]; }),
  // Lady Dai
  heaven: P("天界,在横梁上:带乌鸦的太阳、带蟾蜍的新月、蛇身的神、天门。", () => [['realm', 'heaven']]),
  lady: P("戴夫人,拄着手杖,身后有侍从,面前有跪着的人像。", () => [['died', `约公元前 ${-M.DAI.died} 年`]]),
  bi: P("玉璧,两条龙穿过其中,连接各界。", () => [['object', "玉璧"]]),
  funeral: P("生者的世界:送葬者和葬礼供品的器皿。", () => [['realm', 'earth']]),
  under: P("冥界:一位巨人托举着大地,站在鱼和蛇上。", () => [['realm', 'underworld']]),
  soul: P("在对这幅幡的一种解读中,她的灵魂从肖像出发,穿过天门上升。", s => [['risen', `${Math.round(100 * M.soulU(M.U(s, 'dai')))}%`]]),
  // Todai-ji
  hall: P(`大佛殿,于 ${M.TODAI.rebuilt} 年重建:宽约 ${M.TODAI.wide} m,木结构,陶瓦屋顶。`, () => [['width', `约 ${M.TODAI.wide} m`]]),
  oldhall: P(`最初的大殿,宽约 ${M.TODAI.wideOld} m:重建的比它窄。`, () => [['width', `约 ${M.TODAI.wideOld} m`]]),
  buddha: P(`大佛卢舍那:铸造青铜,坐高约 ${M.TODAI.buddha} m,眼睛于 ${M.TODAI.eye} 年绘上。`, () => [['ordered', `${M.TODAI.edict}`], ['eye-opening', `${M.TODAI.eye}`]]),
  nandaimon: P("南大门,12 世纪末重建,两层高。", () => [['gate', 'south']]),
  nio: P(`两尊仁王守护像,${M.TODAI.nioYear}:拼合木块的像,高约 ${M.TODAI.nio} m,出自运庆、快庆和庆派之手。`, () => [["雕于", `约 ${M.TODAI.days} 天`]]),
  // Lakshmana
  platform: P("高台(jagati),由东面台阶登上:用来绕寺行走的平台。", () => [['faces', 'east']]),
  ...Object.fromEntries([0, 1, 2, 3].map(i => [`roof${i}`, P(`${M.LAK.roofs[i]}:它的屋顶比前一个高一级,通向塔楼。`, s => [['reached', `${Math.round(100 * M.riseU(M.U(s, 'lakshmana'))[i])}%`]])])),
  roofline: P("屋顶层层上升,从门廊到塔楼,如同一列山峰,向须弥山堆叠而去。", s => [['at', (i => i ? M.LAK.roofs[i - 1] : "台基")(M.riseU(M.U(s, 'lakshmana')).filter(x => x > 0.5).length)]]),
  shikhara: P("圣室(garbhagriha),供奉毗湿奴神像的幽暗胎室,位于希卡拉(shikhara)及其簇拥的塔尖之下:诸神之山。", () => [['dedicated', `${M.LAK.year} CE`]]),
  corners: P("台上的四座角祠:与主殿一起,构成五殿式(panchayatana)布局的五座神祠。", () => [['shrines', '4 + 1']]),
  // Fan Kuan
  foreground: P("底边的巨石:近景,自上俯视。", () => [['zone', 'foreground']]),
  middle: P("中景:山脊上的树木,其间有寺庙屋顶。", () => [['zone', "中景"]]),
  mountain: P("云雾之后的巍峨主峰,瀑布从山壁而下:占据三分之二的绢面。", () => [['size', `${M.FAN.h} × ${M.FAN.w} cm`]]),
  travelers: P("行旅者和骡子,在右下角小得几乎看不见;范宽的签名 1958 年在它们旁边被发现。", () => [['found', `${M.FAN.found}`]]),
  // Nataraja
  pedestal: P("莲花台座与底座:青铜像是用杠子抬着游行的。", () => [['use', 'processional']]),
  ring: P("火环(prabhamandala):湿婆之舞所创造并毁灭的宇宙。", () => [['symbol', "宇宙"]]),
  shiva: P("舞王湿婆:鼓(创造)、火(毁灭)、“无畏”手势,以及指向抬起之足的手(解脱)。", () => [['arms', `${M.NATA.arms}`], ['medium', "青铜铸造(失蜡法)"]]),
  apasmara: P("阿帕斯玛拉,无知的侏儒,被湿婆的右脚踩在脚下。", () => [["象征", 'ignorance']]),
  // Night Attack
  scroll: P(`横卷,自右向左阅读:画心 ${M.SANJO.h} × ${M.SANJO.w} 厘米。`, s => [['read', `${Math.round(100 * M.scrollU(M.U(s, 'sanjo')))}%`]]),
  arrival: P("画卷开端:车马骑从奔向宫殿。", () => [['place', "右端"]]),
  fire: P(`三条殿起火,${M.SANJO.attack}:位于画卷中央的高潮。`, () => [['attack', `${M.SANJO.attack}`]]),
  combat: P("庭院中的战斗:弓箭手、剑士和死者。", () => [['style', 'yamato-e']]),
  riders: P("军队向左行进,押送被俘的上皇。", () => [['direction', 'leftward']]),
  rollers: P("两个卷轴:左手展开下一幕,右手卷起上一幕。", () => [['open', "约一臂之长"]]),
  // the Forbidden City
  moat: P(`环绕宫殿的护城河,宽 ${M.FORB.moat} 米。`, () => [['width', `${M.FORB.moat} m`]]),
  wall: P(`宫墙高 ${M.FORB.wall} 米,四角各有一座角楼。`, () => [['enclosed', `${M.FORB.long} × ${M.FORB.wide} 米`]]),
  ...Object.fromEntries(M.AXIS.map(a => [a.key, P(`${a.name}:位于中轴线上,在${a.court}。`, () => [['part', a.court]])])),
  sides: P("两侧的配殿成对称分布:平面的对称性。", () => [['plan', 'symmetric']]),
  axis: P("南北中轴线:每过一道门、一座院落,就离皇帝更近一步。", s => { const p = M.placeOn(M.walkZ(M.U(s, 'forbidden'))); return [['at', p.name], ['court', p.court]]; }),
  // Mao
  mao: P(`毛泽东大步迈向观者,身穿长袍,手持雨伞,仰视角度:${M.MAO.year}的画像。`, () => [["所示步态", `${M.MAO.walk}`]]),
  setting: P("他身后是群山和散开的云,低矮的地平线让他显得高大。", () => [['viewpoint', "仰视"]]),
  copies: P(`印制的复制品:据报道约印制了 ${M.MAO.copies / 1e6} 百万份。`, s => [["已印制数量", `${M.n0(Math.round(M.copiesU(M.U(s, 'mao')) * M.MAO.copies / 1e6))} million`]]),
  // Longmen
  cliff: P(`伊河畔的石灰岩崖壁:${M.n0(M.LONG.caves)} 个洞窟和龛,约 ${M.n0(M.LONG.statues)} 尊造像。`, () => [['inscriptions', `${M.n0(M.LONG.inscriptions)}`]]),
  vairocana: P(`奉先寺的卢舍那佛:高 ${M.LONG.vairocana} 米,完成于 ${M.LONG.done}。`, () => [['height', `${M.LONG.vairocana} m`]]),
  disciples: P("两位弟子,迦叶和阿难两位僧人,最靠近佛。", () => [['rank', 'second']]),
  bodhisattvas: P("两尊菩萨,头戴宝冠,身饰璎珞。", () => [['rank', 'third']]),
  kings: P("两尊身披铠甲的天王。", () => [['rank', 'fourth']]),
  guardians: P("两尊肌肉健壮、怒目而视的护法力士,立于群像两端。", () => [['rank', 'outermost']]),
  ranks: P("测量各个人像:佛最高,每向外一级就矮一级,因此大小显示等级。", s => [['risen', `${Math.round(100 * M.riseNine(M.U(s, 'longmen'))[0])}%`]]),
  // Borobudur
  kama: P(`${M.REALM3[0]}:基座,其浮雕被后来加筑的底座遮盖。`, () => [['realm', "第1层 / 共3层"]]),
  rupa: P(`${M.REALM3[1]}:方形台层及其浮雕回廊。`, () => [["浮雕嵌板", M.n0(M.BORO.panels)]]),
  arupa: P(`${M.REALM3[2]}:三层向天空敞开的圆形台层,顶部是大窣堵波。`, () => [['realm', "第3层 / 共3层"]]),
  stupas: P(`${M.STUPAS} 座镂空窣堵波,${M.BORO.round.join(', ')},每座内有一尊坐佛。`, () => [['stupas', `${M.STUPAS}`], ["佛像总数", `${M.BORO.buddhas}`]]),
  climber: P("一位朝圣者攀登:沿每层台层顺时针绕行,再上到下一层。", s => { const v = M.climb(M.U(s, 'borobudur')); return [['level', `${v.lvl + 2}`], ['realm', M.REALM3[M.realmOf(v.lvl)].split(',')[0]]]; }),
  // Angkor
  ocean: P(`护城河,宽 ${M.ANGKOR.moat} 米:象征宇宙之海。其外缘约 ${M.ANGKOR.site[0]} × ${M.ANGKOR.site[1]} 千米。`, () => [['width', `${M.ANGKOR.moat} m`]]),
  enclosure: P(`外墙,${M.n0(M.ANGKOR.wall[0])} × ${M.n0(M.ANGKOR.wall[1])} 米,从西面进入。`, () => [['faces', 'west']]),
  galleries: P("三层回廊,每一层都在前一层的内侧和上方;第一层有长幅浮雕。", () => [['galleries', '3']]),
  towers: P(`五座塔呈五点梅花形排列,象征须弥山的诸峰;中央一座高约 ${M.ANGKOR.tower} 米。`, () => [['towers', `${M.ANGKOR.towers}`], ['central', `约 ${M.ANGKOR.tower} m`]]),
  // Jahangir
  jahangir: P("贾汉吉尔坐在沙漏宝座上,身后是日轮与新月组成的光环。", () => [['size', `${M.JAH.h} × ${M.JAH.w} cm`]]),
  rulers: P("一位奥斯曼苏丹和英格兰国王詹姆斯一世,在谢赫下方等候。", () => [['figures', '2']]),
  shaikh: P("阿杰梅尔契斯提圣陵的谢赫侯赛因,正在接受那本书。", () => [['order', "契斯提"]]),
  bichitr: P("毕奇特尔的自画像位于底部,手持一幅画。", () => [['artist', "比奇特"]]),
  putti: P("四个借自欧洲艺术的丘比特童子:两个在上空飞翔,两个在沙漏旁。", () => [['source', "欧洲版画"]]),
  book: P("书从皇帝传到谢赫手中:精神智慧胜过世俗权力。", s => [['handed', `${Math.round(100 * M.bookU(M.U(s, 'jahangir')))}%`]]),
  // Taj Mahal
  water: P("将花园分成四块的水渠,以及位于中心的水池:天堂之河。", () => [['plan', 'charbagh']]),
  charbagh: P("四分花园(查尔巴格):四个区域,每个区域再分成四份。", () => [['quarters', '4']]),
  tomb: P(`陵墓:白色大理石,镶嵌彩石(pietra dura),至顶端宝瓶约高 ${M.TAJ.h} 米,位于花园北端。`, () => [['built', `${M.TAJ.from}–${M.TAJ.to}`]]),
  minarets: P("平台四角的四座宣礼塔,略向外倾斜。", () => [['minarets', '4']]),
  flank: P("西侧是清真寺,东侧是与之对称的客厅。", () => [['plan', 'symmetric']]),
  visitor: P("一位游客从南门进入,整座花园的尽头便是陵墓。", s => [['walked', `${Math.round(100 * M.tajWalk(M.U(s, 'taj')))}%`]]),
  // Ryoan-ji
  gravel: P(`耙过的白色砾石,约 ${M.RYO.w} × ${M.RYO.d} 米,耙成环绕每组岩石的线纹。`, () => [['type', 'karesansui']]),
  earthwall: P("低矮的土墙,黏土掺入油,油渗出后留下污渍。", () => [['sides', '2']]),
  veranda: P("方丈堂的廊台,坐在这里可以观赏花园。", () => [['view', 'seated']]),
  rocks: P(`${M.RYO.rocks} 块岩石分成五组(${M.RYO.groups.join(', ')}),置于苔藓之中。`, s => [["可见", `${M.RYO.rocks - M.hiddenFrom(M.viewX(M.U(s, 'ryoanji'))).length} of ${M.RYO.rocks}`]]),
  sight: P("一位坐着的观者和视线:无论坐在哪个位置,至少有一块岩石被另一块挡住。", s => [['hidden', `${M.hiddenFrom(M.viewX(M.U(s, 'ryoanji'))).length}`]]),
};
