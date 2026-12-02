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
    kicker: "第 8 單元", title: "南亞、東亞與東南亞", sub: "西元前 300 年–西元 1980 年",
    body: `
      <p class="lede">亞洲藝術過去是、現在也是全球性的。本單元的 ${M.UNIT.works} 件必修作品，從中印度一座始建於西元前三世紀的佛塔，到 1960 年代印製數以億計的中國海報，來自印度、中國、韓國、日本、柬埔寨與爪哇。</p>
      <p>有兩股力量貫穿其中。一是宗教：佛教、印度教、道教、儒家與神道各自需要新的形式（佛塔、印度教神廟、聖像、禪園），本單元的許多作品都是為了支持信仰與修行而製作的。二是交流：陸上的絲路與季風海路，把佛教從印度帶到中國、韓國和日本，把中國瓷器帶往西方，後來又把伊斯蘭教帶到印度，把歐洲版畫帶給蒙兀兒的畫家。</p>
      <p>圖中的時鐘從 ${M.fmtYear(M.MAP.from)} 走到 ${M.fmtYear(M.MAP.to)}：時鐘走到某件作品的年代時，它就在原址${red('red')}升起。會移動的作品（帛畫、花瓶、版畫）則立在它被發現或製作的地方。</p>
      <table class="data">
        <tr><th>主題</th><th></th><th>作品</th></tr>
        <tr><td>8.1</td><td>材料、過程與技法</td><td>196, 204, 205, 210, 211</td></tr>
        <tr><td>8.2</td><td>目的與觀眾</td><td>192, 193, 194, 197, 200, 201, 202, 203, 206, 212</td></tr>
        <tr><td>8.3</td><td>文化內部與文化之間的互動</td><td>195, 198, 199, 208, 209</td></tr>
        <tr><td>8.4</td><td>理論與詮釋</td><td>207</td></tr>
      </table>
      <p>CED 所列這個地區的特色形式有：佛教的舍利<b>佛塔</b>（stupa）、絲絹與紙上的單色<b>水墨畫</b>、<b>寶塔</b>（pagoda）、岩石庭園與茶室，以及日本的<b>木版印刷</b>。繪畫重輪廓線而輕立體塑造，在中國，<b>書法</b>的地位高於繪畫。第 8 單元約占選擇題部分的 ${M.UNIT.share}，是第 1、7、9 單元的兩倍份量。</p>`,
    cam: { target: [ST.map - 2, 0, 1.0], az: 0, el: 64, dist: 104 }, lit: 'w192', look: {}, scene: 'map',
    fig: "二十一件作品，從桑奇到江戶",
  },
  // ---------------- 8.1 Materials, processes and techniques ----------------
  {
    kicker: '8.1', title: "金與玉冠", sub: "韓國新羅：樹與鹿角的王冠",
    body: `
      ${plate(196)}
      <p class="lede">一頂薄金片製成的王冠，高 ${M.CROWN.cm} cm，出土於新羅王國首都慶州雙墓皇南大塚的北墳。</p>
      <p>一條頭帶上有 ${M.CROWN.trees} 根形似風格化<b>樹木</b>的立飾，枝條分層排列；後方有 ${M.CROWN.antlers} 根形似<b>鹿角</b>的立飾。成百上千的小金片與逗號形的玉飾（<b>曲玉</b>，gogok）用金屬絲掛在整頂王冠上，每次動作都會顫動閃爍；兩側垂著長長的垂飾。</p>
      <p>金片經過裁切、打孔，再以金屬絲接合：這是<b>金屬工藝</b>，也就是 CED 所指的媒材。樹與鹿角通常以韓國的<b>薩滿信仰</b>來解讀：樹連結天地，鹿是神聖的動物，王冠由同時也是儀式中介者的統治者所戴。同一座墳中一條腰帶上刻有一位女子的名字，所以這座北墳被認為是王后的；南墳中國王的王冠則是鎏金青銅。它如此薄、掛得如此鬆，大概是為了儀式與陪葬而製作，而非日常佩戴。</p>
      <p>考試時：從形式（樹、鹿角、曲玉）判斷它屬於新羅，並把材料與地位和信仰連結起來。圖中將它轉動：${red('red')}樹形立飾，${blue('blue')}鹿角。</p>`,
    cam: { target: [ST.crown, 2.9, 0], az: 16, el: 14, dist: 15 }, lit: 'trees', look: {}, scene: 'crown',
    fig: "前面是樹，後面是鹿角",
  },
  {
    kicker: '8.1', title: "大維德瓶", sub: "最早有年款的青花瓷",
    body: `
      ${plate(204)}
      <p class="lede">A pair of temple vases, each about ${M.VASES.cm} cm high, of white <b>porcelain</b> painted in cobalt blue <b>under the glaze</b>, made in the Yuan (Mongol) dynasty and dated by their inscriptions to ${M.VASES.year}.</p>
      <p>Each is painted in bands: a four-clawed <b>dragon</b> among clouds winds round the body, phoenixes fly on the neck, and bands of flowers and leaves fill the rest; the handles are shaped as elephants’ heads. The cobalt is painted on the unfired clay, the vase is glazed and fired once at high heat, and the blue fuses under a clear, glassy skin.</p>
      <p>The inscription on each neck names the donor, Zhang Wenjin, and records that he gave the pair, with an incense burner, to a Daoist temple of General Hu Jingyi in Jiangxi, to pray for his family’s protection and prosperity. The vases are named for Sir Percival David, who bought one in the 1920s and reunited the pair in 1935. Because they carry a date, they anchor the history of Chinese blue-and-white: when David found them, they were the earliest dated pieces known.</p>
      <p>On the exam: high-fired porcelain and cobalt underglaze as a Chinese technical achievement, and blue-and-white as a trade good imitated from Iran to Europe. The figure: ${red('red')} the dated inscriptions, ${blue('blue')} the cobalt dragons.</p>`,
    cam: { target: [ST.vases, 1.8, 0], az: 0, el: 8, dist: 15 }, lit: 'inscription', look: {}, scene: 'vases',
    fig: "一對，各自在瓶頸上有年款",
  },
  {
    kicker: '8.1', title: "《申叔舟像》", sub: "一位朝鮮官員，坐著，身穿品階官服",
    body: `
      ${plate(205)}
      <p class="lede">申叔舟（${M.SUKJU.born}–${M.SUKJU.died}）是朝鮮的學者官員，歷事數位國王，官至高位，並參與創製韓國文字諺文（Hangul）。這幅肖像由宮廷的<b>圖畫院</b>所繪，大約在 1455 年，那年他約 38 歲，被封為功臣。</p>
      <p>他全身坐在椅子上，身穿官服：兩側有翅的黑紗帽、長袍，胸前有一枚<b>品階胸背</b>，即繡有一對鳥穿行雲間的方形補片，讓任何觀者一眼看出他在文官階序中的位置。身體形成寬闊而穩定的三角形；臉部以細線勾勒，少有明暗，袍服則是平塗的顏色與清晰的衣褶。</p>
      <p>它的技法正是 CED 所強調的重點：<b>絹本水墨設色</b>，臉部用細線，袍服用平塗色彩，由受過訓練的宮廷畫師而非文人業餘者所繪。它的目的是<b>儒家</b>的：功臣的肖像表彰忠誠的服務，並由後代子孫（高靈申氏至今仍擁有它）保存，在祭祖儀式中供奉。肖像的相似很重要，因為肖像代表的就是那個人本身。</p>
      <p>圖中：卷軸的構圖，${blue('blue')}坐姿身體所形成的三角形，${red('red')}位於三角形中心的品階胸背。</p>`,
    cam: { target: [ST.sukju, 2.2, 0], az: 0, el: 4, dist: 15 }, lit: 'badge', look: {}, scene: 'sukju',
    fig: "一個三角形，與一枚品階胸背",
  },
  {
    kicker: '8.1', title: "紅白梅圖", sub: "尾形光琳的一對金屏風",
    body: `
      ${plate(210)}
      <p class="lede">一對二扇式<b>折疊屏風</b>（屏風，byobu），每扇 ${M.KORIN.h} × ${M.KORIN.w} cm，為江戶時代尾形光琳所作：左屏上是一株老白梅，右屏上是一株年輕的紅梅，兩者之間是一條朝我們流來、水勢漸寬的溪流。</p>
      <p>底色是<b>金箔</b>。溪流以<b>銀箔</b>鋪成，上有旋渦狀的帶紋；銀隨時間發黑，所以如今看起來是深色的（MOA 美術館 2011 年的一項研究證實它原本是銀）。樹幹運用<b>垂込</b>（tarashikomi）技法，將墨或顏料滴在尚未乾的底層上，使其暈開、積聚成斑駁的樹皮。平面、裝飾性的水，對上寫實的樹：兩種觀看方式在同一畫面上並存。</p>
      <p>光琳是<b>琳派</b>（Rinpa，「琳」取自光琳）的名號來源，這種裝飾風格他承襲自更早的畫家俵屋宗達與本阿彌光悅。這類屏風為富商和武士分隔並裝飾房間；摺起時，構圖碎成鋸齒形，溪流也隨之轉折。</p>
      <p>CED 將這件作品與<i>《神奈川沖浪裏》</i>配對比較。圖中屏風摺起與展開：${red('red')}紅梅，${blue('blue')}溪流。</p>`,
    cam: { target: [ST.korin, 1.5, 0.4], az: 0, el: 14, dist: 17 }, lit: 'redplum', look: {}, scene: 'korin',
    fig: "兩扇屏風，摺起與展開",
  },
  {
    kicker: '8.1', title: "神奈川沖浪裏", sub: "北齋的《神奈川沖浪裏》，一幅木版畫",
    body: `
      ${plate(211)}
      <p class="lede">一幅<b>多色木版畫</b>，大都會藝術博物館藏本尺寸 ${M.WAVE.h} × ${M.WAVE.w} cm，為葛飾北齋所作，出自他的系列<i>《富嶽三十六景》</i>（原為 ${M.WAVE.series} 幅版畫，後來增至 ${M.WAVE.series + M.WAVE.added} 幅）。</p>
      <p>一道巨浪捲過三艘載著划手的小船，浪頭碎成爪子般的泡沫；遠處小小的<b>富士山</b>坐在浪下，前景的一個小浪重複了它的錐形。地平線很低，空間向後退縮，採用北齋從歐洲版畫學到的西方手法，而線條、平塗色彩與圖案仍然是日本的。</p>
      <p>木版畫（<b>浮世繪</b>，「浮世的圖畫」）是團隊的成果：畫師畫出設計，雕工為每種顏色刻一塊版，印工依序上墨並壓印，出版商（此處是西村屋與八）出資並販售。深藍色是<b>普魯士藍</b>，一種經由荷蘭人進口的合成顏料，在日本新近變得便宜。版畫價格低廉，大量製作給城市的觀眾：最初大約印了一千份，總共可能有八千份。</p>
      <p>它們的影響向西傳播：日本對外通商之後，這類版畫啟發了歐洲的<b>日本主義</b>（Japonisme）（德布西把這道浪放在<i>《La Mer》</i>的封面上，1905）。圖中：${red('red')}浪，畫出它升起的樣子，${blue('blue')}富士山。</p>`,
    cam: { target: [ST.wave, 1.8, 0], az: 0, el: 4, dist: 13 }, lit: 'wave', look: {}, scene: 'wave',
    fig: "浪，與其下的富士山",
  },
  // ---------------- 8.2 Purpose and audience ----------------
  {
    kicker: '8.2', title: "桑奇大塔", sub: "一座供奉舍利的實心圓頂，信徒繞行禮拜",
    body: `
      ${plate(192)}
      <p class="lede"><b>佛塔</b>（stupa）是建在佛陀或聖師舍利之上的土丘。桑奇大塔寬 ${M.SANCHI.d} m、高 ${M.SANCHI.h} m，最初是孔雀王朝皇帝阿育王在西元前三世紀建的磚砌土丘，在二世紀時擴大一倍並以石材包覆，並在西元前一世紀左右加上 ${M.SANCHI.gates} 座雕刻的塔門。</p>
      <p>它是實心的：沒有可供進入的內部。圓頂（<b>覆缽</b>，anda）立在一座平台上；頂上有一圈方形欄杆（<b>平頭</b>，harmika），圍著一根立桿，桿上有三層石傘（<b>傘蓋</b>，chattra），是榮耀的象徵。一圈石欄楯（<b>vedika</b>）圍出環繞底部的步道，四座<b>塔門</b>（torana）立在四個方位，橫樑上雕著佛陀的前世與生平，以及帶來豐饒與好運、體態曼妙的樹神（<b>藥叉女</b>，yakshi）。</p>
      <p>它的功能是儀式：<b>右繞</b>（pradakshina），順時針繞著圓頂行走，圓頂永遠在右手邊，是一種行進中的冥想。圓頂通常被解讀為世界之山，立桿則是世界的軸。早期的浮雕中從不以人形表現佛陀本人；祂以象徵物現身：腳印、空的寶座、一棵樹、一個法輪。</p>
      <p>圖中：${red('red')}一位朝聖者從東門進入，繞行一圈，${blue('blue')}塔門。</p>`,
    cam: { target: [ST.sanchi, 0.9, 0], az: 24, el: 32, dist: 20 }, lit: 'pilgrim', look: {}, scene: 'sanchi',
    fig: "順時針繞一圈",
  },
  {
    kicker: '8.2', title: "兵馬俑", sub: "守護中國第一位皇帝的軍隊",
    body: `
      ${plate(193)}
      <p class="lede">秦始皇於西元前 221 年統一中國，自稱第一位皇帝。在西安以東他的墓塚附近，農民於 ${A.found} 挖井時，闖入一座放著真人大小陶俑士兵的坑，那是三座坑中的第一座。三座坑共有超過 ${n0(A.figures)} 尊俑；光是1 號坑，約 ${A.pit[0]} × ${A.pit[1]} m，估計就有約 ${n0(A.pit1)} 尊。</p>
      <p>它們以作戰隊形面向東方，站在以土牆隔開的長廊中：弓箭手、步兵、戰車與馬、軍官。每一尊都由在<b>模具</b>中製成的部件組裝而成（底座與腳、腿、軀幹、手臂、手、頭），再以手工修整，所以臉孔、髮型和服飾各不相同：這是工業規模的<b>模組化生產</b>，卻仍保有個性。它們原本塗有鮮豔的色彩，如今大多剝落，手中握著真正的青銅兵器。</p>
      <p>它們的目的是在來世服侍並保護皇帝，是龐大陵墓建築群的一部分；史學家司馬遷寫道，有 700,000 名勞工建造了它。墓塚本身從未被打開。這支軍隊是秦國的證據：標準化（文字、度量衡、貨幣，以及這裡的士兵），以及動員這種規模勞力的權力。</p>
      <p>圖中：1 號坑的行列，以及在 ${red('red')} 中，一尊高約 ${A.m} m 的俑，依序由部件組裝起來。</p>`,
    cam: { target: [ST.warriors + 0.6, 0.6, -1.0], az: 22, el: 28, dist: 20 }, lit: 'soldier', look: {}, scene: 'warriors',
    fig: "一尊俑，由部件組成",
  },
  {
    kicker: '8.2', title: "軑侯夫人（辛追）的喪葬帛畫", sub: "蓋在她棺上的絲綢宇宙圖",
    body: `
      ${plate(194)}
      <p class="lede">一幅 T 形彩繪絲綢帛畫，長 ${M.DAI.cm} cm，於 ${M.DAI.found} 在長沙馬王堆1 號墓出土，覆蓋在軑侯夫人辛追四重套棺中最內層棺上；辛追是軑侯之妻，約卒於西元前 ${-M.DAI.died} 年。她的遺體以木炭和黏土封存，出土時保存得驚人完好。</p>
      <p>它從下往上分為三界閱讀。最下方是<b>冥界</b>：一位站在魚與蛇身上的巨人托起大地。其上是<b>人間</b>：葬禮上的送葬者與祭器。再上是軑侯夫人本人，拄著手杖，身後有侍從，身前有跪著的人像，頭上有華蓋。一個玉<b>璧</b>，穿過兩條龍，連結各界。最上方的橫幅是<b>天界</b>：有烏鴉的太陽、有蟾蜍的新月、蛇身神，以及有守衛的天門。</p>
      <p>它的用途有爭論：是葬禮行列中舉的幡、召回魂魄的圖像，或是引導她的靈魂前往神仙世界的指南。三種說法都把亡者放入宇宙秩序中，也就是漢代中國人將宇宙視為分層而相連的觀念。</p>
      <p>圖中：T 形的各界，${blue('blue')}璧，${red('red')}軑侯夫人與她向天界上升的靈魂。</p>`,
    cam: { target: [ST.dai, 2.6, 0], az: 0, el: 4, dist: 16 }, lit: 'lady', look: {}, scene: 'dai',
    fig: "一幅帛畫上的三界",
  },
  {
    kicker: '8.2', title: "東大寺", sub: "天皇的大佛與其巨大的守護者",
    body: `
      ${plate(197)}
      <p class="lede">西元 ${T.edict} 年，聖武天皇下令鑄造一尊巨大的青銅佛像，並在奈良建造東大寺來供奉，位居日本各地地方寺院網絡之首。大佛的眼睛於 ${T.eye} 點上，法會有遠自印度而來的僧侶參加。</p>
      <p>大佛是<b>毘盧遮那佛</b>（Vairocana），即宇宙佛，坐像，高約 ${T.buddha} m，以青銅分段鑄成。供奉它的大殿<b>大佛殿</b>（Daibutsuden）曾被燒毀又重建；現存這座完成於 ${T.rebuilt}，寬約 ${T.wide} m，比最初那座（約 ${T.wideOld} m）窄；它長期是世界上最大的木造建築。木構加上陶瓦屋頂，是仿自中國的範式，正如 CED 對日本建築所指出的。</p>
      <p>宏偉的南大門（<b>Nandaimon</b>）於 12 世紀末重建，門內有兩尊<b>仁王</b>（Nio），是高約 ${T.nio} m 的凶猛護法天王，由運慶與快慶帶領慶派工匠，在 ${T.nioYear} 年以約 ${T.days} 天完成。它們採用<b>寄木造</b>（yosegi-zukuri），許多木塊分別雕刻再組裝，使一個團隊能快速工作，也避免木材開裂。它們肌肉飽滿的寫實風格屬於鎌倉時代。</p>
      <p>目的：皇室的贊助使佛教成為國教，東大寺則是其中心。圖中：${red('red')}大佛位於剖開的大殿中，最初較寬的大殿以幽靈般的輪廓顯示，${blue('blue')}南大門中的仁王。</p>`,
    cam: { target: [ST.todaiji, 2.0, 1.2], az: 32, el: 24, dist: 26 }, lit: 'buddha', look: {}, scene: 'todaiji',
    fig: "佛、殿與護法",
  },
  {
    kicker: '8.2', title: "拉克希曼那神廟", sub: "一座印度教神廟，如山般升向其聖室",
    body: `
      ${plate(200)}
      <p class="lede">克久拉霍的毘濕奴神廟,由昌德拉王朝的國王耶輸跋摩(Yashovarman)開始興建,依其銘文記載,由他的兒子丹加(Dhanga)在 ${M.LAK.year} 年奉獻落成。以砂岩建造,屬北方的<b>那加拉</b>(Nagara)樣式。</p>
      <p>印度教神廟是神的居所。信徒從東側登上高起的<b>平台</b>(jagati),穿過入口門廊、廳堂(<b>曼達帕</b>,mandapa)、大廳與前廳,進入昏暗的<b>聖室</b>(garbhagriha),即「子宮室」,神像就安奉在這裡。每個空間的屋頂依序升高,直到最高的塔——<b>希卡拉</b>(shikhara)——矗立在聖室之上,周圍環繞著較小的塔尖:像一列山峰,象徵聖山須彌山(Meru)或凱拉薩山(Kailasa)。平台四角各有一座較小的神龕,共計五座,這是<b>五殿式</b>(panchayatana)格局。</p>
      <p>外牆上有一帶一帶的雕刻:諸神、天女,以及<b>交歡雙人像</b>(mithuna),其中有些相擁,被視為吉祥,也是與神合一的象徵。禮拜是<b>達顯</b>(darshan),即看見神、也被神看見,並繞行神龕。整體格局引領人從明亮的外在世界走向幽暗的中心。</p>
      <p>圖中依序攀升各屋頂,從門廊到塔:${red('red')} 聖室及其希卡拉,${blue('blue')} 四座角落神龕。</p>`,
    cam: { target: [ST.lakshmana, 2.0, 0], az: 14, el: 16, dist: 26 }, lit: 'shikhara', look: {}, scene: 'lakshmana',
    fig: "屋頂升向聖室",
  },
  {
    kicker: '8.2', title: "《谿山行旅圖》", sub: "范寬的巨幅山水",
    body: `
      ${plate(201)}
      <p class="lede">絹本水墨淡設色的掛軸，${M.FAN.h} × ${M.FAN.w} cm，作者范寬是北宋畫家，據說隱居山中(臺北國立故宮博物院)。</p>
      <p>畫面分成三個區域。前景巨石遍布。中景是一道山脊，樹木覆頂，其間露出寺廟屋頂，右下角一支小小的驢隊與它的<b>旅人</b>沿著小徑而來。一帶雲霧截斷視線；後方矗立著一座<b>巨碑式的主峰</b>，占滿絹面的三分之二，一道細細的瀑布從山壁垂落。如雨點般的皴法塑造出岩石的質感。這裡沒有單一的視點：我們由上往下看前景，又仰視峰頂。</p>
      <p>比例就是意義：人渺小，自然則廣大而有序，這是道家與宋明理學宇宙觀的圖像，人在與宇宙的和諧中找到自己的位置。山水成為中國繪畫的首要題材。范寬的簽名直到 1958 年才被發現，藏在旅人旁邊的樹葉間。</p>
      <p>圖中：${blue('blue')}山的輪廓，${red('red')}山腳的旅人。</p>`,
    cam: { target: [ST.fankuan, 2.5, 0], az: 0, el: 4, dist: 16 }, lit: 'travelers', look: {}, scene: 'fankuan',
    fig: "旅人與山",
  },
  {
    kicker: '8.2', title: "舞王濕婆", sub: "那達羅阇：用於遊行的朱羅時期青銅像",
    body: `
      ${plate(202)}
      <p class="lede">濕婆在火環之中跳著極樂之舞，這場舞創造也毀滅宇宙。這件<b>鑄造青銅</b>像是在南印度泰米爾納德邦的朱羅王朝時期，以<b>失蠟法</b>製成；大都會藝術博物館收藏的一件高 68.3 cm。</p>
      <p>每一個元素都是聖像學。右上手持一面小鼓(<b>damaru</b>)，鼓聲創造萬物；左上手托火，火毀滅萬物。右下手舉起作<b>無畏印</b>(abhaya mudra)，意為「不要害怕」。左下手橫過身體，指向抬起的左腳，那隻腳給予解脫。右腳踩在<b>阿帕斯馬拉</b>(Apasmara)，即無知的侏儒身上。他的髮辮隨舞蹈的速度飛揚，河流女神恆河被纏在其中；火環(<b>prabhamandala</b>)就是宇宙本身。</p>
      <p>這類青銅像是用於<b>遊行</b>的：節日時被穿上衣飾、戴上花環，用桿子抬出神廟，讓所有人都能看見神(<b>darshan</b>，見神)。CED 的重點是：印度教的實踐以聖像為核心，所以神像是崇拜的中心。這支舞與奇丹巴拉姆的神廟有關。</p>
      <p>圖中：${red('red')}濕婆，在舞蹈中搖擺，${blue('blue')}火環。</p>`,
    cam: { target: [ST.nataraja, 1.9, 0], az: 0, el: 6, dist: 15 }, lit: 'shiva', look: {}, scene: 'nataraja',
    fig: "火環中的舞",
  },
  {
    kicker: '8.2', title: "三條殿夜襲", sub: "一幅日本的戰爭手卷，由右向左閱讀",
    body: `
      ${plate(203)}
      <p class="lede">一幅紙本墨與色的<b>手卷</b>，畫面高 ${M.SANJO.h} cm、長 ${M.SANJO.w} cm(波士頓美術館)，出自描繪平治年間事件的繪卷，約在事件發生一個世紀後的鎌倉時代繪成。</p>
      <p>在 ${M.SANJO.attack}(平治 1 年，十二月)的夜裡，藤原信賴與他的源氏盟友攻擊京都的三條殿，放火焚燒，並擄走了上皇後白河。這幅卷軸<b>由右向左</b>閱讀，每次展開約一臂的長度：車馬與騎士疾馳而入；宮殿在燃燒，屋頂從斜上方俯視，周圍是成群的士兵、弓箭手和死者；接著軍隊帶著俘虜向左馳出。</p>
      <p>風格是<b>大和繪</b>，即日本式繪畫：色彩鮮明，線條細緻，以高處斜角的視點看進建築內部。卷軸掌控著時間：讀者按順序展開故事，大火是位於中央的高潮。它的觀眾是朝廷與武士精英，歌頌武士的崛起，從鎌倉幕府起，武士將統治日本數個世紀。</p>
      <p>圖中從卷軸的右端開始展開：${red('red')}燃燒的宮殿，${blue('blue')}騎士離去。</p>`,
    cam: { target: [ST.sanjo + 0.5, 0.4, 0.2], az: 0, el: 58, dist: 10 }, lit: 'fire', look: {}, scene: 'sanjo',
    fig: "一次展開一臂的長度",
  },
  {
    kicker: '8.2', title: "紫禁城", sub: "位於世界軸線上的皇宮",
    body: `
      ${plate(206)}
      <p class="lede">北京的皇宮，是明朝永樂皇帝遷都於此時，在 ${F.from}–${F.to} 年興建的，明清兩朝共 ${F.emperors} 位皇帝居住其中，直到最後一位退位。它占地 ${F.long} × ${F.wide} m，護城河寬 ${F.moat} m，城牆高 ${F.wall} m；自 1925 年起成為故宮博物院。</p>
      <p>它之所以「禁」，是因為沒有皇帝的許可，任何人都不得進入。一切都依嚴格的<b>南北軸線</b>佈置，面向南方，這是中國禮制對君王的要求。訪客從呈 U 形的<b>午門</b>進入，穿過廣大的庭院來到<b>外朝</b>：三大殿，最大的是<b>太和殿</b>，即登基的大殿，建在三層漢白玉台基上。其後是<b>內廷</b>，也就是寢宮與御花園。側殿在軸線兩側成對稱排列。</p>
      <p>這個平面表現儒家的階序，CED 特別指出這是中國的特色(「階序分明、有所區別的社會」)：每一道門、每一座院、每一級台階，都使訪客更接近皇帝，也就是居於世界中心的天子。黃色琉璃瓦只准皇帝使用；殿宇的大小、屋脊上的小獸數量和台基的高度，標示著等級。</p>
      <p>圖中：${red('red')}軸線以及一名訪客由南向北走過，${blue('blue')}護城河。</p>`,
    cam: { target: [ST.forbidden, 0, 0.4], az: 18, el: 52, dist: 30 }, lit: 'axis', look: {}, scene: 'forbidden',
    fig: "從門到花園，沿著軸線",
  },
  {
    kicker: '8.2', title: "毛主席去安源", sub: "一幅變成每個家庭海報的畫",
    body: `
      ${plate(212)}
      <p class="lede">${M.MAO.year} 年，在文化大革命期間，學生劉春華畫下年輕的毛澤東於 ${M.MAO.walk} 年前往江西安源煤礦，去組織礦工。這幅油畫被複製成<b>彩色石版畫</b>；據報導共印製了約 ${M.MAO.copies / 1e6} 百萬份。</p>
      <p>毛身穿長袍，大步朝我們走來，雙拳緊握，腋下夾著一把油紙傘，昂首挺立。我們從下方仰視他，背景是雲開霧散的天空與群山：他年輕、沉著、堅定，近乎散發光芒。風格是<b>社會主義現實主義</b>，一種來自蘇聯的學院派寫實手法，要讓人人一眼就能看懂。</p>
      <p>目的是政治性的。這幅畫把毛置於 1922 年安源罷工的中心，而這段故事原本歸功於他的對手劉少奇(當時正被清洗)和組織者李立三。它被印成數以億計，貼在家庭、辦公室和學校，印上徽章和郵票，在毛崇拜中的作用，就像宗教聖像對虔誠信仰的作用；CED 把它列為說明目的與觀眾的作品。</p>
      <p>圖中：${red('red')}海報上的毛，${blue('blue')}複本不斷堆疊，每一張紙代表 ${M.MAO.copies / 30 / 1e6} 百萬。</p>`,
    cam: { target: [ST.mao - 0.4, 1.9, 0], az: 0, el: 6, dist: 20 }, lit: 'mao', look: {}, scene: 'mao',
    fig: "一幅圖像，九億次複製",
  },
  // ---------------- 8.3 Interactions within and across cultures ----------------
  {
    kicker: '8.3', title: "龍門石窟", sub: "鑿在河岸山壁上的佛教雕塑",
    body: `
      ${plate(195)}
      <p class="lede">在洛陽以南、伊河兩岸長約一公里的石灰岩懸崖上,工匠鑿出 ${n0(L.caves)} 個洞窟與壁龕,內有約 ${n0(L.statues)} 尊造像與 ${n0(L.inscriptions)} 則銘文,時間從北魏遷都此地的 493 年起,延續到宋代。</p>
      <p>其中最宏偉的是露天的<b>奉先寺</b>,為唐高宗而造,於 ${L.done} 年完工。中央是一尊坐姿的<b>毘盧遮那佛</b>(Vairocana),高 ${L.vairocana} m,兩旁依序是兩位僧人弟子、兩位戴冠的<b>菩薩</b>、兩位天王與兩位凶猛的護法:共九尊,按大小與神情的平靜程度排列,從安詳的佛向外漸變為孔武的護法,這是<b>尺度層級</b>(hierarchy of scale)。據說武則天曾捐出自己脂粉錢 20,000 貫助建此寺。</p>
      <p>這處遺址的重點是<b>交流</b>:石窟佛寺自印度經<b>絲路</b>、穿過中亞傳入中國。較早的北魏造像清瘦而抽象;唐代的毘盧遮那佛則豐滿、圓潤而自然,是中國融合印度與中亞來源的成果,其形象後來又傳到韓國與日本(可比較東大寺的毘盧遮那佛)。CED 建議建立一張概念網,連結龍門石窟、婆羅浮屠與泰姬瑪哈陵。</p>
      <p>圖中:開鑿在滿布壁龕的懸崖上的洞窟;一支量尺依序量過各個層級,旁邊是 ${red('red')} 佛像,${blue('blue')} 兩端的護法。</p>`,
    cam: { target: [ST.longmen, 3.2, 0], az: 0, el: 12, dist: 34 }, lit: 'vairocana', look: {}, scene: 'longmen',
    fig: "九尊像，依大小排列",
  },
  {
    kicker: '8.3', title: "婆羅浮屠", sub: "螺旋而上攀登的佛教聖山",
    body: `
      ${plate(198)}
      <p class="lede">Built by the Sailendra dynasty in central Java over a natural hill, about 123 m square at the base: ${B.square} square terraces and 3 round ones, ${B.buddhas} Buddha statues and ${n0(B.panels)} relief panels, the largest Buddhist monument in the world.</p>
      <p>It is a stupa and a <b>mandala</b>, a diagram of the cosmos, climbed in stages. The pilgrim walks each terrace <b>clockwise</b> before going up, through three realms: the foot, <b>Kamadhatu</b>, the world of desire, whose reliefs of cause and effect were later covered by an added base; the square galleries, <b>Rupadhatu</b>, the world of forms, walled with narrative reliefs of the Buddha’s lives and teaching; and the round terraces, <b>Arupadhatu</b>, the formless world, open to the sky, where ${M.STUPAS} perforated stupas (${B.round.join(', ')}) each hold a seated Buddha half seen through the stone lattice. At the summit, a great closed stupa.</p>
      <p>Borobudur shows Indic religion grafted onto Southeast Asia: Indian Buddhism, carried along the monsoon sea routes, built in Javanese volcanic stone by a local dynasty. Abandoned and overgrown, it was cleared in the 19th century and restored from 1975 to 1982 with UNESCO.</p>
      <p>The figure: ${red('red')} a pilgrim climbing round each level, ${blue('blue')} the ${M.STUPAS} stupas.</p>`,
    cam: { target: [ST.borobudur, 1.6, 0], az: 28, el: 34, dist: 30 }, lit: 'climber', look: {}, scene: 'borobudur',
    fig: "繞完每一層，再往上",
  },
  {
    kicker: '8.3', title: "吳哥窟與吳哥通王城", sub: "高棉的廟山及其旁的城市",
    body: `
      ${plate(199)}
      <p class="lede">吳哥是柬埔寨高棉帝國的首都。其中最宏偉的廟宇<b>吳哥窟</b>(Angkor Wat),建於 12 世紀上半葉,由蘇利耶跋摩二世(Suryavarman II)下令興建,供奉印度教神祇毘濕奴。</p>
      <p>它是一座<b>廟山</b>(temple-mountain),是印度教宇宙的模型。整座建築被一道寬 ${G.moat} m 的護城河環繞,象徵環繞世界的海洋,外緣約 ${G.site[0]} × ${G.site[1]} km;內有一道 ${n0(G.wall[0])} × ${n0(G.wall[1])} m 的外牆。三層迴廊一層比一層高、向內收,五座塔排成<b>五點梅花形</b>(quincunx,四角加中央),象徵<b>須彌山</b>(Mount Meru)的五座山峰,中央塔高約 ${G.tower} m。不尋常的是它面向<b>西方</b>,這個方向與死亡有關,顯示它也是國王的陵廟。迴廊上有長幅浮雕,其中有長約 49 m 的<b>攪動乳海</b>:諸神與惡魔拉著一條巨蛇,從海中攪出長生不死的甘露。</p>
      <p>同世紀晚期,闍耶跋摩七世(Jayavarman VII)建造了城牆環繞的<b>吳哥通王城</b>(Angkor Thom),每邊長 3 km,巴戎寺(Bayon)位於城中心;他信奉大乘<b>佛教</b>,寺塔上刻有巨大的人面,被解讀為觀世音菩薩、國王,或兩者兼是。吳哥顯示出印度宗教如何被東南亞宮廷所調適,也顯示同一座城市中,贊助對象由印度教轉向佛教。</p>
      <p>圖中由外向內逐步建構:${blue('blue')} 護城河,${red('red')} 五座塔(按比例繪出的廟宇,其城牆與護城河已拉近)。</p>`,
    cam: { target: [ST.angkor, 0.6, 0], az: 20, el: 40, dist: 38 }, lit: 'towers', look: {}, scene: 'angkor',
    fig: "海洋、城牆、迴廊、峰頂",
  },
  {
    kicker: '8.3', title: "賈漢吉爾偏愛蘇菲謝赫勝過國王", sub: "比奇特為蒙兀兒畫冊所作的寓意畫",
    body: `
      ${plate(208)}
      <p class="lede">一幅紙本水彩、金與墨的繪畫，${M.JAH.h} × ${M.JAH.w} cm，由比奇特為蒙兀兒皇帝賈漢吉爾的畫冊所作(弗利爾美術館)。</p>
      <p>賈漢吉爾坐在<b>沙漏</b>形的寶座上，沙正在流盡，他轉身把一本書遞給一位蘇菲行者，即阿傑梅爾契斯提聖陵的謝赫·侯賽因。下方等候的是一位鄂圖曼蘇丹和英格蘭的<b>國王詹姆士一世</b>(據歐洲肖像臨摹)，最下方則是比奇特自己，手持一幅畫：自畫像。賈漢吉爾頭後有一個巨大的<b>光環</b>，與太陽和新月相連。四個小天使(歐洲藝術中的有翼丘比特)在上方飛翔，也坐在沙漏上，那裡的題銘祝皇帝在位千年。</p>
      <p>其意義是<b>寓意</b>：皇帝寧可選擇精神智慧而非世俗權力，且他的統治超越所有國王。它的來源混雜，正是 CED 所說的跨文化互動：波斯手抄本繪畫、印度肖像畫，以及從商人、傳教士和英國大使湯瑪斯·羅爵士帶來的歐洲版畫與繪畫中取得的光環、小天使、立體塑造和寫實肖像。蒙兀兒繪畫是為了供一小群博學的宮廷觀眾持在手中賞讀而作。</p>
      <p>圖中：${red('red')}書從皇帝傳到謝赫手中，${blue('blue')}他略過的那些國王。</p>`,
    cam: { target: [ST.jahangir, 2.1, 0], az: 0, el: 4, dist: 15 }, lit: 'book', look: {}, scene: 'jahangir',
    fig: "書交給了謝赫",
  },
  {
    kicker: '8.3', title: "泰姬瑪哈陵", sub: "位於天堂花園裡的陵墓",
    body: `
      ${plate(209)}
      <p class="lede">蒙兀兒皇帝沙賈汗在阿格拉為他的妻子慕塔芝·瑪哈建造這座陵墓；她在 ${M.TAJ.died} 年生下第十四個孩子時去世。工程自 ${M.TAJ.from} 年進行到 ${M.TAJ.to} 年，建築師是烏斯塔德·艾哈邁德·拉霍里。</p>
      <p>陵墓以白色<b>馬克拉納大理石</b>建成，鑲嵌著半寶石的花卉圖案(<b>硬石鑲嵌</b>，pietra dura)，拱形門廊(<b>pishtaq</b>)周圍以黑石鑲嵌《古蘭經》經文，字母越往上越大，使得從下方看起來大小一致。球根狀圓頂坐在鼓座上，平台四角各有一座圓頂小亭(chhatri)和一座宣禮塔，構成它的輪廓；到塔尖約 ${M.TAJ.h} m。一座清真寺和一座對稱的賓館分列兩側。</p>
      <p>它位於一座<b>四分花園</b>(charbagh)的北端，這種花園被水道分成四塊，是伊斯蘭對天堂及其四條河流的意象；不尋常的是，陵墓不在花園中心，而在邊緣，緊臨亞穆納河。歷史學者韋恩·貝格利主張，整組建築是審判日天堂的模型，陵墓象徵神的寶座。它是 CED 的範例，說明伊斯蘭的形式(圓頂、花園陵墓、書法)自伊朗與中亞傳來，並與印度的形式(chhatri、鑲嵌工藝)結合。</p>
      <p>圖中：${blue('blue')}花園的水，${red('red')}位於遠端的陵墓，彷彿一名訪客從南門走進來。</p>`,
    cam: { target: [ST.taj, 0.6, -1.2], az: 0, el: 30, dist: 22 }, lit: 'tomb', look: {}, scene: 'taj',
    fig: "花園盡頭的陵墓",
  },
  // ---------------- 8.4 Theories and interpretations ----------------
  {
    kicker: '8.4', title: "龍安寺", sub: "一座沒有人能一眼看全的禪宗枯山水庭園",
    body: `
      ${plate(207)}
      <p class="lede">京都禪寺龍安寺的石庭：約 ${M.RYO.w} × ${M.RYO.d} m 的耙紋白礫石，${M.RYO.rocks} 塊石頭分成五組(${M.RYO.groups.join(', ')})，置於苔蘚中，旁邊有一道低矮的土牆，由黏土混油築成，隨著油滲出，歲月使它染上斑痕。</p>
      <p>這是一座<b>枯山水</b>(karesansui)，即「乾燥的景觀」：以礫石象徵水，每天耙成線條，圍繞每一組石頭。它應當從方丈的廊道上坐著觀看，作為<b>冥想</b>的輔助；人不能走進去。從廊道上的任何一點，至少有一塊石頭是被遮住的：沒有人能同時看見全部 ${M.RYO.rocks} 塊。</p>
      <p>它的詮釋是 CED 在 8.4 的重點，而且不斷在變。可能是溪流或海中的島嶼；一隻母老虎帶著幼虎渡河；雲上的山峰；或是純粹的抽象，這是現代評論者常有的看法，他們把它與抽象藝術相比。就連它的年代也不確定：寺院創建於 1450 年，火災後重建，CED 給的年代是約 1480 年，而現今的設計很可能始於 18 世紀。這座庭園不設定單一的意義，正如禪的修行所主張的那樣。</p>
      <p>圖中：觀者沿著廊道移動，${blue('blue')}通向可見石頭的視線，${red('red')}從那個座位上被遮住的石頭。(石頭的位置是示意，並非實測，為使這條規律成立而構成。)</p>`,
    cam: { target: [ST.ryoanji, 0, 0.5], az: 180, el: 44, dist: 42 }, lit: 'rocks', look: {}, scene: 'ryoanji',
    fig: "十四塊看得見，一塊被遮住",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).artist, work(n).place, work(n).culture].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });
const P = (text, facts = () => []) => ({ text, facts });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  // the crown
  band: P("頭帶：金片剪裁並沖壓，掛著金葉片和串在扭絲上的玉。", () => [['height', `${M.CROWN.cm} cm`]]),
  trees: P("三根形如樣式化樹木的直立飾，逐層分枝：被解讀為連結天地的世界樹。", () => [['uprights', `${M.CROWN.trees}`]]),
  antlers: P("後方兩根鹿角形的直立飾：鹿，是新羅薩滿信仰中的神聖動物。", () => [['uprights', `${M.CROWN.antlers}`]]),
  jades: P("逗號形的玉(曲玉，gogok)，掛得使王冠搖動時閃閃發光。", () => [['stone', 'jade']]),
  // the vases
  dragons: P("每只瓶身周圍有一條穿梭雲間的四爪龍，以鈷料畫在未燒的坯上，再罩上釉。", () => [['technique', "釉下鈷藍"]]),
  inscription: P(`題銘：張文進把這一對瓶獻給胡淨一將軍的一座道觀，年代相當於 ${M.VASES.year}。`, () => [['date', `${M.VASES.year}`]]),
  vaseL: P(`大維德瓶之一：白瓷，高約 ${M.VASES.cm} cm，有象頭形把手。`, () => [['height', `約 ${M.VASES.cm} cm`]]),
  vaseR: P(`這一對的另一只瓶，由珀西瓦爾·大維德爵士於 1935 年使其重聚。`, () => [['height', `約 ${M.VASES.cm} cm`]]),
  // Sin Sukju
  sitter: P("申叔舟全身坐像，穿著官服：有翅的紗帽、長袍、腳凳和有花紋的蓆。", () => [['lived', `${M.SUKJU.born}–${M.SUKJU.died}`]]),
  badge: P("品級補子：一塊繡有雲間雙鳥的方形補子，標示他文官的品級。", () => [['shows', 'rank']]),
  triangle: P("坐姿的身軀呈一個以中軸為準的寬三角形：穩定、尊嚴、儒家的端莊。", () => [['composition', "正面、對稱"]]),
  // Korin
  screens: P(`一對雙扇折屏，每面 ${M.KORIN.h} × ${M.KORIN.w} cm，紙本金箔。`, s => [['opened', `${Math.round(100 * M.foldU(M.U(s, 'korin')))}%`]]),
  whiteplum: P("左屏上的老白梅，樹幹有 tarashikomi(暈染)形成的斑紋。", () => [['technique', 'tarashikomi']]),
  redplum: P("右屏上的年輕紅梅，向上生長，並朝溪流彎回。", () => [['screen', 'right']]),
  streamR: P("溪流的右岸，朝底緣變寬：同樣的銀箔，如今已變暗。", () => [['material', "銀箔(已氧化發黑)"]]),
  stream: P("溪流：銀箔，以旋轉的帶狀圖案裝飾，因氧化而變黑；與寫實的樹木相比，顯得平面而具裝飾性。", () => [['material', "銀箔(已氧化發黑)"]]),
  // the wave
  wave: P("大浪：一道從左邊升起的曲線，在船隻上方碎成泡沫的利爪。", s => [['drawn', `${Math.round(100 * M.waveDraw(M.U(s, 'wave')))}%`]]),
  fuji: P("富士山，遠處小而覆雪，被浪的谷底框住；這是整個系列的主題。", () => [['series', `${M.WAVE.series} 景，然後是 ${M.WAVE.series + M.WAVE.added}`]]),
  boats: P("三艘快船(押送船，oshiokuri-bune)，槳手在浪下低身彎腰。", () => [['boats', '3']]),
  // Sanchi
  stupa: P(`大窣堵波：平台上的實心圓頂(anda)，頂上有平頭(harmika)和三層傘蓋；寬 ${M.SANCHI.d} m。`, () => [['diameter', `${M.SANCHI.d} m`], ['height', `${M.SANCHI.h} m`]]),
  railing: P("石欄杆(vedika)，圍住繞行基座的步道：神聖與平凡之間的界線。", () => [['path', 'clockwise']]),
  gates: P("位於四個方位的四座塔門(toranas)，橫梁上雕有佛陀的生平和藥叉女(yakshis)。", () => [['gateways', `${M.SANCHI.gates}`]]),
  pilgrim: P("一位朝聖者進行右繞(pradakshina)：從東邊進入，順時針行走，窣堵波始終在右手邊。", s => [['bearing', `北偏東 ${Math.round(M.walkBearing(M.U(s, 'sanchi')) % 360)}°`]]),
  // the army
  army: P(`1 號坑的隊列，面朝東方，夾在夯土牆之間：據估計這個坑約有 ${M.n0(M.ARMY.pit1)} 尊俑。`, () => [["1 號坑", `約 ${M.ARMY.pit[0]} × ${M.ARMY.pit[1]} m`], ["所有的坑", `超過 ${M.n0(M.ARMY.figures)}`]]),
  soldier: P("一名士兵，以模具製成的部件組裝，再以手工修整，所以沒有兩張臉相同。", s => { const b = M.buildU(M.U(s, 'warriors')); return [["部件就位", `${b.filter(x => x > 0.99).length} of ${M.PARTS.length}`]]; }),
  // Lady Dai
  heaven: P("天界，在橫桿上：載有烏鴉的太陽、載有蟾蜍的新月、蛇身神祇、天門。", () => [['realm', 'heaven']]),
  lady: P("軑侯夫人拄著杖，身後有侍從，身前有跪著的人像。", () => [['died', `約西元前 ${-M.DAI.died} 年`]]),
  bi: P("玉璧，兩條龍穿過其中，連結不同的界域。", () => [['object', "玉璧"]]),
  funeral: P("人間：送葬者與盛放喪葬供品的器皿。", () => [['realm', 'earth']]),
  under: P("地下世界：一位站在魚與蛇身上、撐起大地的巨人。", () => [['realm', 'underworld']]),
  soul: P("她的靈魂上升，依對這幅帛畫的一種解讀，是從她的肖像穿過天門。", s => [['risen', `${Math.round(100 * M.soulU(M.U(s, 'dai')))}%`]]),
  // Todai-ji
  hall: P(`大佛殿，於 ${M.TODAI.rebuilt} 重建：寬約 ${M.TODAI.wide} m，木構，屋頂覆陶瓦。`, () => [['width', `約 ${M.TODAI.wide} m`]]),
  oldhall: P(`第一座大殿，寬約 ${M.TODAI.wideOld} m：重建的規模較窄。`, () => [['width', `約 ${M.TODAI.wideOld} m`]]),
  buddha: P(`大佛盧舍那佛：鑄造青銅，坐高約 ${M.TODAI.buddha} m，其眼睛繪於 ${M.TODAI.eye}。`, () => [['ordered', `${M.TODAI.edict}`], ['eye-opening', `${M.TODAI.eye}`]]),
  nandaimon: P("南大門，於 12 世紀末重建，兩層樓高。", () => [['gate', 'south']]),
  nio: P(`兩尊仁王護法，${M.TODAI.nioYear}：由運慶、快慶和慶派以拼合木塊雕成，高約 ${M.TODAI.nio} m。`, () => [["雕刻只用了", `約 ${M.TODAI.days} 天`]]),
  // Lakshmana
  platform: P("高台(jagati)，由東側的階梯登上：環繞神廟的平台。", () => [['faces', 'east']]),
  ...Object.fromEntries([0, 1, 2, 3].map(i => [`roof${i}`, P(`${M.LAK.roofs[i]}：其屋頂比前一座更高一階，一路通向高塔。`, s => [['reached', `${Math.round(100 * M.riseU(M.U(s, 'lakshmana'))[i])}%`]])])),
  roofline: P("屋頂一層層升高,從門廊到塔,像一列山峰逐漸堆向須彌山。", s => [['at', (i => i ? M.LAK.roofs[i - 1] : "台基")(M.riseU(M.U(s, 'lakshmana')).filter(x => x > 0.5).length)]]),
  shikhara: P("聖室(garbhagriha)，供奉毗濕奴像的昏暗子宮室，位於希卡拉(shikhara)及其成簇的塔尖之下：眾神之山。", () => [['dedicated', `${M.LAK.year} CE`]]),
  corners: P("平台上的四座角落神龕：與主神廟合起來，構成五堂式(panchayatana)平面的五座神龕。", () => [['shrines', '4 + 1']]),
  // Fan Kuan
  foreground: P("底緣的巨石：近景，從上方俯視。", () => [['zone', 'foreground']]),
  middle: P("中景：山脊上的樹木，其間有一座寺廟屋頂。", () => [['zone', "中景"]]),
  mountain: P("雲霧帶後方的巨碑式主峰，瀑布從山壁垂下：占絹面的三分之二。", () => [['size', `${M.FAN.h} × ${M.FAN.w} cm`]]),
  travelers: P("旅人與他們的驢子，在右下方細小如點；范寬的簽名於 1958 年在它們旁邊被發現。", () => [['found', `${M.FAN.found}`]]),
  // Nataraja
  pedestal: P("蓮花座與基座：這件青銅像是用桿子抬著遊行的。", () => [['use', 'processional']]),
  ring: P("火環(prabhamandala)：濕婆之舞所創造也毀滅的宇宙。", () => [['symbol', "宇宙"]]),
  shiva: P("那達羅阇濕婆：鼓(創造)、火(毀滅)、「不要害怕」，以及指向抬起之腳的手(解脫)。", () => [['arms', `${M.NATA.arms}`], ['medium', "鑄造青銅(失蠟法)"]]),
  apasmara: P("阿帕斯馬拉，即無知的侏儒，在濕婆的右腳下。", () => [["象徵", 'ignorance']]),
  // Night Attack
  scroll: P(`手卷由右向左閱讀：畫面 ${M.SANJO.h} × ${M.SANJO.w} cm。`, s => [['read', `${Math.round(100 * M.scrollU(M.U(s, 'sanjo')))}%`]]),
  arrival: P("卷軸的開頭：車馬與騎士奔向宮殿。", () => [['place', "右端"]]),
  fire: P(`三條殿陷入火海，${M.SANJO.attack}：卷軸中央的高潮。`, () => [['attack', `${M.SANJO.attack}`]]),
  combat: P("庭院中的戰鬥：弓箭手、劍士與死者。", () => [['style', 'yamato-e']]),
  riders: P("軍隊帶著被俘的上皇向左馳去。", () => [['direction', 'leftward']]),
  rollers: P("兩個卷軸：左手展開下一幕，右手捲起上一幕。", () => [['open', "約一臂的長度"]]),
  // the Forbidden City
  moat: P(`環繞宮殿的護城河，寬 ${M.FORB.moat} m。`, () => [['width', `${M.FORB.moat} m`]]),
  wall: P(`宮牆，高 ${M.FORB.wall} m，四個角各有一座角樓。`, () => [['enclosed', `${M.FORB.long} × ${M.FORB.wide} m`]]),
  ...Object.fromEntries(M.AXIS.map(a => [a.key, P(`${a.name}：位於軸線上，在${a.court}。`, () => [['part', a.court]])])),
  sides: P("成對稱排列的側殿：平面的對稱。", () => [['plan', 'symmetric']]),
  axis: P("南北軸線：每一道門、每一座院，都使訪客更接近皇帝。", s => { const p = M.placeOn(M.walkZ(M.U(s, 'forbidden'))); return [['at', p.name], ['court', p.court]]; }),
  // Mao
  mao: P(`毛大步朝觀者走來，穿著長袍、持著傘，從下方仰視：${M.MAO.year}的畫作。`, () => [["所顯示的行走", `${M.MAO.walk}`]]),
  setting: P("他身後的群山與散開的雲，以及使他顯得高聳的低地平線。", () => [['viewpoint', "從下方"]]),
  copies: P(`複本：據報導印製了約 ${M.MAO.copies / 1e6} 百萬份。`, s => [["目前已印製", `${M.n0(Math.round(M.copiesU(M.U(s, 'mao')) * M.MAO.copies / 1e6))} million`]]),
  // Longmen
  cliff: P(`伊河岸邊的石灰岩崖壁：${M.n0(M.LONG.caves)} 個洞窟和龕，約 ${M.n0(M.LONG.statues)} 尊造像。`, () => [['inscriptions', `${M.n0(M.LONG.inscriptions)}`]]),
  vairocana: P(`奉先寺的盧舍那佛：${M.LONG.vairocana} m，完成於 ${M.LONG.done}。`, () => [['height', `${M.LONG.vairocana} m`]]),
  disciples: P("兩位弟子，僧人迦葉與阿難，最靠近佛。", () => [['rank', 'second']]),
  bodhisattvas: P("兩位菩薩，戴冠並佩戴珠寶。", () => [['rank', 'third']]),
  kings: P("兩位身披鎧甲的天王。", () => [['rank', 'fourth']]),
  guardians: P("兩位護法，肌肉飽滿、怒目而視，位於這組像的兩端。", () => [['rank', 'outermost']]),
  ranks: P("量測各尊像:佛像最高,每向外一級就矮一階,因此大小顯示地位高低。", s => [['risen', `${Math.round(100 * M.riseNine(M.U(s, 'longmen'))[0])}%`]]),
  // Borobudur
  kama: P(`${M.REALM3[0]}：基座，其浮雕被後來的基座覆蓋。`, () => [['realm', "3 個中的第 1 個"]]),
  rupa: P(`${M.REALM3[1]}：方形平台和它們的浮雕迴廊。`, () => [["浮雕板", M.n0(M.BORO.panels)]]),
  arupa: P(`${M.REALM3[2]}：向天空敞開的三層圓形平台，頂端是大窣堵波。`, () => [['realm', "3 個中的第 3 個"]]),
  stupas: P(`${M.STUPAS} 座鏤空窣堵波，${M.BORO.round.join(', ')}，各自安放一尊坐佛。`, () => [['stupas', `${M.STUPAS}`], ["佛像總數", `${M.BORO.buddhas}`]]),
  climber: P("一位朝聖者攀登：順時針繞行每一層平台，再上到下一層。", s => { const v = M.climb(M.U(s, 'borobudur')); return [['level', `${v.lvl + 2}`], ['realm', M.REALM3[M.realmOf(v.lvl)].split(',')[0]]]; }),
  // Angkor
  ocean: P(`護城河，寬 ${M.ANGKOR.moat} m：宇宙之海。外緣約 ${M.ANGKOR.site[0]} × ${M.ANGKOR.site[1]} km。`, () => [['width', `${M.ANGKOR.moat} m`]]),
  enclosure: P(`外牆，${M.n0(M.ANGKOR.wall[0])} × ${M.n0(M.ANGKOR.wall[1])} m，從西側進入。`, () => [['faces', 'west']]),
  galleries: P("三層迴廊，每一層都在前一層的內側與上方；第一層有長幅浮雕。", () => [['galleries', '3']]),
  towers: P(`五座塔呈梅花形排列，象徵須彌山的諸峰；中央一座約 ${M.ANGKOR.tower} m。`, () => [['towers', `${M.ANGKOR.towers}`], ['central', `約 ${M.ANGKOR.tower} m`]]),
  // Jahangir
  jahangir: P("賈漢吉爾坐在沙漏形寶座上，背後是日與新月構成的光環。", () => [['size', `${M.JAH.h} × ${M.JAH.w} cm`]]),
  rulers: P("一位鄂圖曼蘇丹與英格蘭的詹姆士一世，在謝赫下方等候。", () => [['figures', '2']]),
  shaikh: P("阿傑梅爾契斯提聖陵的謝赫·侯賽因，正在接過書。", () => [['order', "契斯提"]]),
  bichitr: P("比奇特位於最下方的自畫像，手持一幅畫。", () => [['artist', "比奇特"]]),
  putti: P("四個借自歐洲藝術的小天使：兩個在上方飛翔，兩個在沙漏旁。", () => [['source', "歐洲版畫"]]),
  book: P("書從皇帝傳到謝赫手中：精神智慧勝過世俗權力。", s => [['handed', `${Math.round(100 * M.bookU(M.U(s, 'jahangir')))}%`]]),
  // Taj Mahal
  water: P("把花園分成四塊的水道，以及位於中央的水池：天堂的河流。", () => [['plan', 'charbagh']]),
  charbagh: P("四分花園：四個區塊，每一塊又再分成四份。", () => [['quarters', '4']]),
  tomb: P(`陵墓：白色大理石加硬石鑲嵌，到塔尖約 ${M.TAJ.h} m，位於花園北端。`, () => [['built', `${M.TAJ.from}–${M.TAJ.to}`]]),
  minarets: P("平台四角的四座宣禮塔，略微向外傾斜。", () => [['minarets', '4']]),
  flank: P("西側的清真寺和東側對稱的賓館。", () => [['plan', 'symmetric']]),
  visitor: P("一名訪客從南門進入，整座花園的另一頭就是陵墓。", s => [['walked', `${Math.round(100 * M.tajWalk(M.U(s, 'taj')))}%`]]),
  // Ryoan-ji
  gravel: P(`耙紋白礫石，約 ${M.RYO.w} × ${M.RYO.d} m，耙成圍繞每組石頭的線條。`, () => [['type', 'karesansui']]),
  earthwall: P("低矮的土牆，黏土混油築成，隨著油滲出而染上斑痕。", () => [['sides', '2']]),
  veranda: P("方丈廳的廊道，坐在這裡觀看庭園。", () => [['view', 'seated']]),
  rocks: P(`${M.RYO.rocks} 塊石頭分成五組(${M.RYO.groups.join(', ')})，置於苔蘚中。`, s => [["看得見", `${M.RYO.rocks - M.hiddenFrom(M.viewX(M.U(s, 'ryoanji'))).length} of ${M.RYO.rocks}`]]),
  sight: P("一名坐著的觀者與視線：從任何座位，至少有一塊石頭被另一塊遮住。", s => [['hidden', `${M.hiddenFrom(M.viewX(M.U(s, 'ryoanji'))).length}`]]),
};
