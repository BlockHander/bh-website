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
    kicker: "第8単元", title: "南アジア・東アジア・東南アジア", sub: "紀元前300年〜西暦1980年",
    body: `
      <p class="lede">アジアの美術は、昔も今もグローバルでした。この単元の必修の${M.UNIT.works}作品は、紀元前3世紀に始まったインド中部の仏教のストゥーパから、1960年代に億単位で印刷された中国のポスターまで及び、インド、中国、韓国、日本、カンボジア、ジャワから来ています。</p>
      <p>2つの力が全体を貫いています。1つは宗教です。仏教、ヒンドゥー教、道教、儒教、神道はそれぞれ新しい形(ストゥーパ、ヒンドゥー寺院、聖像、禅の庭)を必要とし、この単元の多くは信仰と実践を支えるために作られました。もう1つは交流です。陸のシルクロードとモンスーンの海の道は、仏教をインドから中国、韓国、日本へ運び、中国の磁器を西へ運び、のちにはイスラム教をインドへ、ヨーロッパの版画をムガルの絵師たちへともたらしました。</p>
      <p>図は${M.fmtYear(M.MAP.from)}から${M.fmtYear(M.MAP.to)}まで時計を進めます。時計がその年代に達すると、各作品はその場所に${red('red')}立ち上がります。移動する作品(幡、壺、版画)は、見つかった場所か作られた場所に置かれます。</p>
      <table class="data">
        <tr><th>話題</th><th></th><th>作品</th></tr>
        <tr><td>8.1</td><td>素材、工程、技法</td><td>196, 204, 205, 210, 211</td></tr>
        <tr><td>8.2</td><td>目的と受け手</td><td>192, 193, 194, 197, 200, 201, 202, 203, 206, 212</td></tr>
        <tr><td>8.3</td><td>文化の内外での交流</td><td>195, 198, 199, 208, 209</td></tr>
        <tr><td>8.4</td><td>理論と解釈</td><td>207</td></tr>
      </table>
      <p>CEDが挙げるこの地域に特徴的な形式は、仏教の遺骨を納める<b>ストゥーパ</b>、絹や紙に描く単色の<b>水墨画</b>、<b>塔</b>(パゴダ)、石庭と茶室、日本の<b>木版画</b>です。絵画は立体的な陰影づけより輪郭線を重んじ、中国では<b>書</b>が絵画の上に位置づけられました。単元8は、選択問題の約${M.UNIT.share}を占め、単元1、7、9の2倍の重みです。</p>`,
    cam: { target: [ST.map - 2, 0, 1.0], az: 0, el: 64, dist: 104 }, lit: 'w192', look: {}, scene: 'map',
    fig: "二十一点の作品:サーンチーから江戸まで",
  },
  // ---------------- 8.1 Materials, processes and techniques ----------------
  {
    kicker: '8.1', title: "金と翡翠の冠", sub: "新羅、朝鮮:樹木と鹿の角の冠",
    body: `
      ${plate(196)}
      <p class="lede">薄い金板の冠で、高さ${M.CROWN.cm} cm。新羅王国の都、慶州の双墓、皇南大塚の北墳から見つかりました。</p>
      <p>頭の帯には、様式化された<b>樹木</b>の形をした${M.CROWN.trees}本の立飾りがあり、枝は段になっています。後ろには、<b>鹿の角</b>の形をした${M.CROWN.antlers}本の立飾りがあります。数百の小さな金の飾り板と勾玉形の翡翠(<b>曲玉</b>)が、全体に針金から下がり、動くたびに震え、きらめきます。両側には長い垂れ飾りが下がります。</p>
      <p>金は切り、打ち抜き、針金で接合されました。CEDが挙げる媒体の<b>金工</b>です。樹木と鹿の角は、通常、朝鮮の<b>シャーマニズム</b>を通して読まれます。樹木は大地と天をつなぎ、鹿は聖なる動物で、冠は儀礼の仲介者でもあった支配者がかぶるものです。同じ墳丘の帯には女性の名が刻まれていたため、この北墳は王妃のものと考えられています。南墳の王の冠は金銅です。これほど薄く、ゆるやかに飾りが下がっているため、日常の着用ではなく、儀式と埋葬のために作られたと考えられます。</p>
      <p>試験では、形(樹木、鹿の角、曲玉)から新羅の作と判断し、素材を身分や信仰と結びつけます。図は冠を回します。${red('red')}樹木形の立飾り、${blue('blue')}鹿の角。</p>`,
    cam: { target: [ST.crown, 2.9, 0], az: 16, el: 14, dist: 15 }, lit: 'trees', look: {}, scene: 'crown',
    fig: "前に樹木、後ろに鹿の角",
  },
  {
    kicker: '8.1', title: "デイヴィッド・ヴァース", sub: "年代がはっきりした最古の青花磁器",
    body: `
      ${plate(204)}
      <p class="lede">A pair of temple vases, each about ${M.VASES.cm} cm high, of white <b>porcelain</b> painted in cobalt blue <b>under the glaze</b>, made in the Yuan (Mongol) dynasty and dated by their inscriptions to ${M.VASES.year}.</p>
      <p>Each is painted in bands: a four-clawed <b>dragon</b> among clouds winds round the body, phoenixes fly on the neck, and bands of flowers and leaves fill the rest; the handles are shaped as elephants’ heads. The cobalt is painted on the unfired clay, the vase is glazed and fired once at high heat, and the blue fuses under a clear, glassy skin.</p>
      <p>The inscription on each neck names the donor, Zhang Wenjin, and records that he gave the pair, with an incense burner, to a Daoist temple of General Hu Jingyi in Jiangxi, to pray for his family’s protection and prosperity. The vases are named for Sir Percival David, who bought one in the 1920s and reunited the pair in 1935. Because they carry a date, they anchor the history of Chinese blue-and-white: when David found them, they were the earliest dated pieces known.</p>
      <p>On the exam: high-fired porcelain and cobalt underglaze as a Chinese technical achievement, and blue-and-white as a trade good imitated from Iran to Europe. The figure: ${red('red')} the dated inscriptions, ${blue('blue')} the cobalt dragons.</p>`,
    cam: { target: [ST.vases, 1.8, 0], az: 0, el: 8, dist: 15 }, lit: 'inscription', look: {}, scene: 'vases',
    fig: "一対、それぞれの首に年代入り",
  },
  {
    kicker: '8.1', title: "申叔舟の肖像", sub: "朝鮮の官僚、座り、官位の衣をまとう",
    body: `
      ${plate(205)}
      <p class="lede">申叔舟(${M.SUKJU.born}〜${M.SUKJU.died})は朝鮮の学者官僚で、複数の王に仕え、最高位にのぼり、朝鮮のアルファベット、ハングルの創製に関わりました。この肖像は、宮廷の<b>図画署</b>によって、おそらく1455年、彼が約38歳で功臣に叙された年に描かれました。</p>
      <p>彼は椅子に座る全身像で、官服を着ています。側面に翼のある黒い紗の帽子、長い袍、そして胸には<b>階級章</b>があります。雲の間に一対の鳥を刺繍した四角形で、文官の序列での位置を見る人に告げるものです。体は広く安定した三角形をなし、顔は陰影をほとんどつけず細い線で、衣は平らな色とくっきりした襞で描かれています。</p>
      <p>その技法こそ、CEDの要点です。<b>絹に墨と彩色</b>、顔は細い線、衣は平らな色で、学者の素人ではなく、訓練を受けた宮廷画家が描きました。目的は<b>儒教的</b>です。功臣の肖像は忠実な奉仕を称え、子孫(高霊申氏は今もこれを所有します)によって保管され、祖先の儀礼で敬われました。肖像が本人の代わりだったので、似ていることが重要でした。</p>
      <p>図:巻物の構図、${blue('blue')}座る体の三角形、${red('red')}その中心にある階級章。</p>`,
    cam: { target: [ST.sukju, 2.2, 0], az: 0, el: 4, dist: 15 }, lit: 'badge', look: {}, scene: 'sukju',
    fig: "三角形と、官位の印",
  },
  {
    kicker: '8.1', title: "紅白梅図屏風", sub: "尾形光琳の一対の金屏風",
    body: `
      ${plate(210)}
      <p class="lede">江戸時代に尾形光琳が描いた、二曲一双の<b>屏風</b>で、各${M.KORIN.h} × ${M.KORIN.w} cm。左の屏風に老いた白梅、右の屏風に若い紅梅があり、その間を、こちらへ向かうにつれて広がる流れがあります。</p>
      <p>地は<b>金箔</b>です。流れは渦巻く帯の模様をつけた<b>銀箔</b>で置かれており、銀は時とともに黒ずんだため、いまは暗く見えます(MOA美術館の2011年の調査で、銀であることが確かめられました)。木の幹には<b>たらし込み</b>が使われています。まだ濡れている層に墨や色を落とし、にじませて、まだらな樹皮にする技法です。平面的で装飾的な水と、自然主義的な木:1つの面に、2つの見方があります。</p>
      <p>光琳は<b>琳派</b>(「琳」は光琳に由来)の名の由来で、先の画家、俵屋宗達と本阿弥光悦から受け継いだ装飾的な様式です。このような屏風は、裕福な商人や武士の部屋を仕切り、飾りました。折りたたむと構図はジグザグに分かれ、流れもそれとともに曲がります。</p>
      <p>CEDは、この作品を『<i>大波</i>』と対にして比較させます。図は屏風を折りたたみ、開きます。${red('red')}紅梅、${blue('blue')}流れ。</p>`,
    cam: { target: [ST.korin, 1.5, 0.4], az: 0, el: 14, dist: 17 }, lit: 'redplum', look: {}, scene: 'korin',
    fig: "二つの屏風、折りたたみ、開く",
  },
  {
    kicker: '8.1', title: "神奈川沖浪裏", sub: "北斎の大波、木版画",
    body: `
      ${plate(211)}
      <p class="lede">メトロポリタン美術館の摺りで${M.WAVE.h} × ${M.WAVE.w} cmの<b>多色摺り木版画</b>。葛飾北斎による連作『<i>冨嶽三十六景</i>』(${M.WAVE.series}図、のちに${M.WAVE.series + M.WAVE.added}図)の1枚です。</p>
      <p>巨大な波が、漕ぎ手を乗せた3艘の舟の上に巻き込み、その波頭は爪のような泡に砕けています。遠くに小さく<b>富士山</b>がその下にあり、手前の小さな波がその円錐形を繰り返します。地平線は低く、空間は、北斎がヨーロッパの版画から学んだ西洋流に奥へ退き、一方、線、平らな色、模様は日本のままです。</p>
      <p>木版画(<b>浮世絵</b>、「浮き世の絵」)はチームの仕事でした。絵師が図案を描き、彫師が色ごとに版木を彫り、摺師が順にインクをつけて押し、版元(ここでは西村屋与八)が資金を出して売りました。深い青は<b>プルシアンブルー</b>で、オランダ人を通じて輸入された合成顔料で、日本で新たに安くなったものです。版画は安く、都市の観客のために何千枚も作られました。最初は約千枚が摺られ、全部で八千枚ほどにのぼります。</p>
      <p>その影響は西へ及びました。日本が貿易に開国すると、このような版画はヨーロッパの<b>ジャポニスム</b>を育てました(ドビュッシーは波を『<i>La Mer</i>』(1905)の表紙に用いました)。図:${red('red')}立ち上がるにつれて描かれていく波、${blue('blue')}富士。</p>`,
    cam: { target: [ST.wave, 1.8, 0], az: 0, el: 4, dist: 13 }, lit: 'wave', look: {}, scene: 'wave',
    fig: "波と、その下の富士",
  },
  // ---------------- 8.2 Purpose and audience ----------------
  {
    kicker: '8.2', title: "サーンチーの大ストゥーパ", sub: "遺骨を納めた中身の詰まったドームで、礼拝のために周りを歩く",
    body: `
      ${plate(192)}
      <p class="lede"><b>ストゥーパ</b>は、ブッダや聖なる師の遺骨の上に築かれた塚です。サーンチーの大ストゥーパは、直径${M.SANCHI.d} m、高さ${M.SANCHI.h} mで、紀元前3世紀にマウリヤ朝のアショーカ王のもとでレンガの塚として始まり、紀元前2世紀に倍の大きさにされて石で覆われ、紀元前1世紀ごろに${M.SANCHI.gates}つの彫刻された塔門が加えられました。</p>
      <p>中身が詰まっていて、入る内部はありません。ドーム(<b>アンダ</b>)はテラスの上にあります。頂上には四角い柵(<b>ハルミカー</b>)が、敬意の印である石の傘蓋(<b>チャトラ</b>)3つをのせた柱を囲んでいます。石の欄楯(<b>ヴェーディカー</b>)が基部の周りの道を囲み、4つの<b>トーラナ</b>(塔門)が方角の4点に立ちます。横梁には、ブッダの前世と生涯、そして豊穣と幸運をもたらす姿の美しい樹の精(<b>ヤクシー</b>)が彫られています。</p>
      <p>その機能は儀礼です。<b>プラダクシナー</b>(右繞)は、ドームを常に右手に見て時計回りに歩く、動きのなかの瞑想です。ドームは一般に世界山、柱は世界の軸と読まれます。初期のレリーフでは、ブッダ自身は人の姿では示されません。足跡、空の玉座、樹、輪といった印によって、そこにいるのです。</p>
      <p>図:${red('red')}巡礼者が東の門から入り、1周します、${blue('blue')}塔門。</p>`,
    cam: { target: [ST.sanchi, 0.9, 0], az: 24, el: 32, dist: 20 }, lit: 'pilgrim', look: {}, scene: 'sanchi',
    fig: "時計回りに1周",
  },
  {
    kicker: '8.2', title: "兵馬俑", sub: "中国最初の皇帝を守る軍団",
    body: `
      ${plate(193)}
      <p class="lede">始皇帝は紀元前221年に中国を統一し、自らを最初の皇帝と称しました。西安の東にある彼の墳丘の近くで、${A.found}年に農民が井戸を掘っていて、等身大の粘土の兵士の坑にぶつかりました。三つある坑の最初のものです。三つの坑すべてに${n0(A.figures)}体を超える像があります。坑1だけで約${A.pit[0]} × ${A.pit[1]} mあり、およそ${n0(A.pit1)}体があると推定されています。</p>
      <p>兵士たちは東を向き、土壁で仕切られた通路に戦闘の隊形で立っています。弓兵、歩兵、馬を伴う戦車、将校です。それぞれは<b>型</b>で作った部品(台座と足、脚、胴、腕、手、頭)から組み立てられ、そのあと手で仕上げられたため、顔、髪、服は違います。工業的な規模の<b>モジュール生産</b>でありながら、なお個性を与えています。鮮やかな色に彩色されていましたが、いまはほとんどはがれ落ちています。本物の青銅の武器を持っていました。</p>
      <p>その目的は、来世で皇帝に仕え、守ることで、巨大な墓の複合施設の一部でした。歴史家の司馬遷は、700,000人の労働者がこれを築いたと書いています。墳丘そのものは、一度も開けられていません。この軍団は秦の国家の証拠です。標準化(文字、度量衡、貨幣、そしてここでは兵士の標準化)と、この規模で労働を動員する力です。</p>
      <p>図:坑1の隊列と、${red('red')}高さ約${A.m} mの兵士の一体が、部品から順に組み立てられます。</p>`,
    cam: { target: [ST.warriors + 0.6, 0.6, -1.0], az: 22, el: 28, dist: 20 }, lit: 'soldier', look: {}, scene: 'warriors',
    fig: "一体の兵士、部品から",
  },
  {
    kicker: '8.2', title: "軑侯夫人の葬送用幡", sub: "棺の上に置かれた、宇宙の絹の地図",
    body: `
      ${plate(194)}
      <p class="lede">彩色した絹のT字形の幡で、長さ${M.DAI.cm} cm。${M.DAI.found}年に、長沙の馬王堆1号墓で、軑侯の妻、辛追(軑侯夫人)の入れ子の4重の棺の最も内側のものの上に置かれた状態で見つかりました。彼女は紀元前${-M.DAI.died}年ごろに亡くなりました。炭と粘土で密封された遺体は、驚くほどよい状態で見つかりました。</p>
      <p>下から上へ、三つの世界として読みます。下に<b>冥界</b>:魚と蛇の上に立つ巨人が大地を支えています。その上に<b>生者の世界</b>:祭器を並べた葬儀の会葬者たち。そして杖にもたれる軑侯夫人自身が、天蓋の下で、後ろに従者、前にひざまずく人物を従えています。玉の<b>璧</b>に、2頭の龍が通り抜け、世界をつなぎます。上の横木には<b>天界</b>:中にカラスがいる太陽、ヒキガエルがいる三日月、蛇身の神、守護者のいる天門があります。</p>
      <p>その目的は議論されています。葬列で運ばれた幡、魂を呼び戻すための像、あるいは不死の存在のもとへ向かう魂の旅の案内です。三つのどれも、死者を宇宙の秩序の中に置くもので、宇宙は層をなし、つながっているという漢代の中国の考えです。</p>
      <p>図:Tの世界、${blue('blue')}璧、${red('red')}軑侯夫人とその魂が天へ上っていきます。</p>`,
    cam: { target: [ST.dai, 2.6, 0], az: 0, el: 4, dist: 16 }, lit: 'lady', look: {}, scene: 'dai',
    fig: "一つの幡に三つの世界",
  },
  {
    kicker: '8.2', title: "東大寺", sub: "皇帝の大仏と、その巨大な守護像",
    body: `
      ${plate(197)}
      <p class="lede">${T.edict}年に聖武天皇が巨大な銅造の大仏を命じ、それを納めるために奈良の東大寺が、日本各地の国分寺のネットワークの頂点として建てられました。大仏の目は${T.eye}年に、遠くインドからの僧も出席した儀式で描き入れられました。</p>
      <p>大仏は宇宙の仏、<b>毘盧遮那仏</b>で、座像、高さ約${T.buddha} m、青銅を部分に分けて鋳造しました。その堂、<b>大仏殿</b>は焼失しては再建されました。現在のものは${T.rebuilt}年に完成し、幅は約${T.wide} mで、最初の堂の約${T.wideOld} mより狭くなっています。長く世界最大の木造建築でした。木と瓦屋根は、CEDが日本建築について述べるとおり、中国の手本にならっています。</p>
      <p>12世紀末に再建された大きな南の門(<b>南大門</b>)には、猛々しい守護王の2体の<b>仁王</b>があり、高さ約${T.nio} m、${T.nioYear}年に運慶と快慶が慶派とともに約${T.days}日で彫りました。<b>寄木造</b>で作られており、多くの木材を別々に彫って組み立てることで、チームが速く作業でき、木が割れるのを防ぎました。筋肉の写実性は鎌倉時代のものです。</p>
      <p>目的:皇室の後援が仏教を国家の宗教にし、東大寺はその中心となりました。図:${red('red')}断面を切り開いた堂の中の大仏、最初の広い堂は幻のように重なります、${blue('blue')}門の仁王。</p>`,
    cam: { target: [ST.todaiji, 2.0, 1.2], az: 32, el: 24, dist: 26 }, lit: 'buddha', look: {}, scene: 'todaiji',
    fig: "大仏、堂、守護像",
  },
  {
    kicker: '8.2', title: "ラクシュマナ寺院", sub: "聖室へそびえる山としてのヒンドゥー寺院",
    body: `
      ${plate(200)}
      <p class="lede">ヴィシュヌ神に捧げられたカジュラーホーの寺院。碑文によれば、チャンデーラ朝の王ヤショーヴァルマンが着工し、その子ダンガの時代の${M.LAK.year}年に奉献された。砂岩でつくられ、北方の<b>ナーガラ</b>様式である。</p>
      <p>ヒンドゥー教の寺院は神の住まいである。参拝者は東から高い<b>基壇</b>（ジャガティ）に上り、入口の玄関、広間（<b>マンダパ</b>）、大広間、前室を通って、暗い<b>ガルバグリハ</b>（「胎室」）に入る。そこに神像が安置されている。それぞれの空間の上で屋根は少しずつ高くなり、いちばん高い塔<b>シカラ</b>が聖室の上にそびえ、小さな尖塔に囲まれる。それは連なる山々、聖なる山メール山またはカイラーサ山を表す。基壇の四隅には四つの小さな祠があり、合わせて五つになる。これが<b>パンチャーヤタナ</b>の配置である。</p>
      <p>外壁には彫刻の帯が巡り、神々、天女、そして<b>ミトゥナ</b>（男女のカップル）が表される。抱き合う像もあり、吉祥のしるしであり、神との合一の像とも読まれる。礼拝は<b>ダルシャン</b>、つまり神を見て神に見られることであり、祠を巡ることである。この配置は、明るい外の世界から暗い中心へと導く。</p>
      <p>図は玄関から塔へと、屋根を順にのぼっていく。${red('red')}聖室とそのシカラ、${blue('blue')}四隅の祠。</p>`,
    cam: { target: [ST.lakshmana, 2.0, 0], az: 14, el: 16, dist: 26 }, lit: 'shikhara', look: {}, scene: 'lakshmana',
    fig: "聖室へと立ち上がる屋根",
  },
  {
    kicker: '8.2', title: "谿山行旅図", sub: "范寛の雄大な山水",
    body: `
      ${plate(201)}
      <p class="lede">絹に墨と淡彩で描いた掛け軸、${M.FAN.h} × ${M.FAN.w} cm。北宋の画家、范寛の作で、山中に隠遁して暮らしたといわれます(台北の国立故宮博物院)。</p>
      <p>三つの区域で構成されます。前景には巨大な岩が満ちています。中景では、木々が尾根の上を飾り、その間に寺の屋根が見え、右下には、小さなラバの隊列と<b>旅人たち</b>が道を進んでいます。霧の帯が景色を断ち切り、その向こうに、一つの<b>雄大な山</b>が絹の三分の二を占めてそびえ、細い滝がその面を落ちています。雨だれのような皴(しわ)が岩の量感を表します。単一の視点はありません。前景は上から、頂は見上げて見ます。</p>
      <p>大きさの対比が意味です。人は小さく、自然は広大で秩序があります。道家と新儒学の宇宙観の像で、人は自然と調和することで居場所を見いだします。山水は中国絵画の主要な主題になりました。范寛の署名は、1958年になってはじめて、旅人のそばの葉の間に隠れているのが見つかりました。</p>
      <p>図:${blue('blue')}山の輪郭、${red('red')}その麓の旅人たち。</p>`,
    cam: { target: [ST.fankuan, 2.5, 0], az: 0, el: 4, dist: 16 }, lit: 'travelers', look: {}, scene: 'fankuan',
    fig: "旅人たちと山",
  },
  {
    kicker: '8.2', title: "舞踏王シヴァ", sub: "ナタラージャ:行列のためのチョーラ朝の青銅像",
    body: `
      ${plate(202)}
      <p class="lede">シヴァは、宇宙を創り、また壊す歓喜の舞を、炎の輪の中で踊ります。この<b>鋳造の青銅</b>は、南インドのタミル・ナードゥのチョーラ朝のもとで、<b>蝋型鋳造</b>で作られました。メトロポリタン美術館のものは高さ68.3 cmです。</p>
      <p>すべての要素が図像学です。右上の手には小さな太鼓(<b>ダマル</b>)があり、その拍が創造します。左上には火があり、それが破壊します。右下の手は<b>アバヤ</b>印、「恐れるな」の形に上げられています。左下の手は体を横切り、解脱を差し出す、上げた左足を下へ指します。右足は、無知の小人<b>アパスマーラ</b>を踏んでいます。髪は舞の速さで外へ飛び散り、川の女神ガンガーがそこにとらえられています。炎の輪(<b>プラバーマンダラ</b>)は宇宙そのものです。</p>
      <p>このような青銅像は<b>行列用</b>でした。祭りの日に衣を着せ、花輪をかけ、棒に載せて寺から運び出され、神がすべての人に見られる(<b>ダルシャナ</b>)ようにしました。CEDの要点は、ヒンドゥー教の実践は聖像にもとづくため、神々の像が礼拝の中心にあることです。この舞は、チダンバラムの寺と結びついています。</p>
      <p>図:${red('red')}舞に揺れるシヴァ、${blue('blue')}炎の輪。</p>`,
    cam: { target: [ST.nataraja, 1.9, 0], az: 0, el: 6, dist: 15 }, lit: 'shiva', look: {}, scene: 'nataraja',
    fig: "炎の輪の中の舞",
  },
  {
    kicker: '8.2', title: "三条殿夜討", sub: "右から左へ読む、日本の戦いの手巻",
    body: `
      ${plate(203)}
      <p class="lede">紙に墨と彩色の<b>手巻</b>。絵の部分は高さ${M.SANJO.h} cm、長さ${M.SANJO.w} cm(ボストン美術館)。平治の乱の出来事を描いた絵巻の一つで、事件の約百年後の鎌倉時代に描かれました。</p>
      <p>${M.SANJO.attack}(平治1年12月)の夜、藤原信頼とその源氏の同盟者は、京都の三条殿を襲い、火を放ち、後白河上皇を連れ去りました。巻物は<b>右から左へ</b>、腕の長さずつ巻き広げて読みます。牛車と騎馬が駆け込み、宮殿が燃え、その屋根は斜め上から見られ、そのまわりに兵士、弓兵、死者の群れがいます。そのあと軍勢は捕らえた者を連れて左へ馬で去ります。</p>
      <p>様式は<b>やまと絵</b>、つまり日本風の絵画です。鮮やかな色、細い線、建物を見下ろす高い斜めの視点があります。巻物は時間を操ります。読み手は物語を順に明かしていき、火は中央にある山場です。受け手は朝廷と武家のエリートで、鎌倉幕府以後、何世紀も日本を支配する武士の台頭を称えています。</p>
      <p>図は、巻物を右端から開いていきます。${red('red')}燃える宮殿、${blue('blue')}去っていく騎馬。</p>`,
    cam: { target: [ST.sanjo + 0.5, 0.4, 0.2], az: 0, el: 58, dist: 10 }, lit: 'fire', look: {}, scene: 'sanjo',
    fig: "腕の長さずつ",
  },
  {
    kicker: '8.2', title: "紫禁城", sub: "世界の軸に沿った皇帝の宮殿",
    body: `
      ${plate(206)}
      <p class="lede">北京の皇宮で、明の永楽帝のために${F.from}〜${F.to}年に建てられ、永楽帝はここへ都を移しました。明と清の${F.emperors}人の皇帝が、最後の皇帝が退位するまで住みました。堀の内側で${F.long} × ${F.wide} m、堀は幅${F.moat} m、城壁は高さ${F.wall} mで、1925年から故宮博物院になっています。</p>
      <p>「禁じられた」というのは、皇帝の許しなしには誰も入れなかったからです。すべては厳密な<b>南北の軸</b>に沿って配置され、中国の儀礼が支配者に求めたとおり南を向きます。訪問者はU字形の<b>午門</b>から入り、大きな中庭を横切って<b>外朝</b>へ進みます。3つの政殿があり、最大のものは玉座のある<b>太和殿</b>で、三層の大理石のテラスの上に高く建っています。その奥に<b>内廷</b>、居住の建物、御花園があります。脇の殿は軸の両側で、鏡のように対になって繰り返されます。</p>
      <p>この配置は儒教的な序列を表しており、CEDが中国について特に取り上げています(「階層的で区別のある社会」)。門、中庭、階段のひとつひとつが、訪れる人を世界の中心にいる天子である皇帝に近づけます。黄色い釉薬瓦は皇帝にだけ許されました。殿の大きさ、屋根の棟の上の像の数、テラスの高さが、身分を表しました。</p>
      <p>図:${red('red')}軸と、それを南から北へ歩く訪問者、${blue('blue')}堀。</p>`,
    cam: { target: [ST.forbidden, 0, 0.4], az: 18, el: 52, dist: 30 }, lit: 'axis', look: {}, scene: 'forbidden',
    fig: "門から庭まで、軸に沿って",
  },
  {
    kicker: '8.2', title: "毛主席、安源へ行く", sub: "すべての家庭のためのポスターになった絵画",
    body: `
      ${plate(212)}
      <p class="lede">文化大革命のさなかの${M.MAO.year}年、学生の劉春華は、${M.MAO.walk}年に炭鉱労働者を組織するため江西の安源炭鉱へ向かう若い毛沢東を描きました。この油彩画は<b>カラーのリトグラフ</b>として複製され、約${M.MAO.copies / 1e6}百万部が印刷されたと伝えられます。</p>
      <p>毛沢東は、長い学者の長衣を着て、握りこぶしで、油紙の傘を脇に挟み、頭を高く上げて、こちらへ大股で歩いてきます。私たちは下から、雲が切れる空と山を背に彼を見上げます。彼は若く、穏やかで、決然とし、ほとんど光を放つようです。様式は<b>社会主義リアリズム</b>で、ソ連から来た、アカデミックで自然主義的な手法であり、誰もがすぐに読み取れるように作られています。</p>
      <p>目的は政治的でした。この像は、毛沢東を1922年の安源のストライキの中心に置きました。その話は、当時粛清されていた彼の政敵の劉少奇と、組織者の李立三の功績とされていたものです。何億部も印刷され、家庭、事務所、学校に貼られ、バッジや切手にもなって、宗教的な聖像が信仰に役立つのと同じように、毛沢東崇拝に役立ちました。CEDは、これを目的と受け手を学ぶ作品に挙げています。</p>
      <p>図:${red('red')}ポスターの毛沢東、${blue('blue')}積み重なる複製、各1枚が${M.MAO.copies / 30 / 1e6}百万部。</p>`,
    cam: { target: [ST.mao - 0.4, 1.9, 0], az: 0, el: 6, dist: 20 }, lit: 'mao', look: {}, scene: 'mao',
    fig: "一つの像が、九億回",
  },
  // ---------------- 8.3 Interactions within and across cultures ----------------
  {
    kicker: '8.3', title: "龍門石窟", sub: "川沿いの崖に彫り込まれた仏教彫刻",
    body: `
      ${plate(195)}
      <p class="lede">洛陽の南、伊水の両岸に約1キロメートル続く石灰岩の断崖に、北魏が都をここに移した493年から宋の時代まで、彫り手たちは${n0(L.caves)}の洞窟と龕（がん）を刻み、約${n0(L.statues)}体の像と${n0(L.inscriptions)}の碑文を残した。</p>
      <p>最大のものは露天の<b>奉先寺</b>で、唐の皇帝高宗のために彫られ、${L.done}年に完成した。中央に座る<b>毘盧遮那仏</b>は高さ${L.vairocana} m。その両脇に二人の弟子の僧、冠をつけた二人の<b>菩薩</b>、二人の天王、二人の恐ろしい守護者が並ぶ。合わせて九体で、静かな仏から筋骨たくましい守護者へと、大きさと穏やかさによって序列がつけられている。これが<b>大きさによる階層</b>である。則天武后が化粧料から20,000貫を寄進したと伝えられる。</p>
      <p>この遺跡の主題は<b>交流</b>である。石窟寺院はインドから<b>シルクロード</b>を通り、中央アジアを経て中国に伝わった。先の北魏の像は細身で抽象的だが、唐の毘盧遮那仏は豊かで丸みがあり自然で、インドと中央アジアの源流を中国がまとめ上げたものである。その図像はさらに朝鮮と日本に伝わった（東大寺の毘盧遮那仏と比べてみよう）。CED は、龍門、ボロブドゥール、タージ・マハルを結ぶ概念の網を示している。</p>
      <p>図：龕が並ぶ崖にひらいた洞窟。棒がひとつずつ段を測っていく。${red('red')}仏、${blue('blue')}両端の守護者のそばで。</p>`,
    cam: { target: [ST.longmen, 3.2, 0], az: 0, el: 12, dist: 34 }, lit: 'vairocana', look: {}, scene: 'longmen',
    fig: "大きさで序列づけられた九体",
  },
  {
    kicker: '8.3', title: "ボロブドゥール寺院", sub: "渦巻き状に登る仏教の山",
    body: `
      ${plate(198)}
      <p class="lede">Built by the Sailendra dynasty in central Java over a natural hill, about 123 m square at the base: ${B.square} square terraces and 3 round ones, ${B.buddhas} Buddha statues and ${n0(B.panels)} relief panels, the largest Buddhist monument in the world.</p>
      <p>It is a stupa and a <b>mandala</b>, a diagram of the cosmos, climbed in stages. The pilgrim walks each terrace <b>clockwise</b> before going up, through three realms: the foot, <b>Kamadhatu</b>, the world of desire, whose reliefs of cause and effect were later covered by an added base; the square galleries, <b>Rupadhatu</b>, the world of forms, walled with narrative reliefs of the Buddha’s lives and teaching; and the round terraces, <b>Arupadhatu</b>, the formless world, open to the sky, where ${M.STUPAS} perforated stupas (${B.round.join(', ')}) each hold a seated Buddha half seen through the stone lattice. At the summit, a great closed stupa.</p>
      <p>Borobudur shows Indic religion grafted onto Southeast Asia: Indian Buddhism, carried along the monsoon sea routes, built in Javanese volcanic stone by a local dynasty. Abandoned and overgrown, it was cleared in the 19th century and restored from 1975 to 1982 with UNESCO.</p>
      <p>The figure: ${red('red')} a pilgrim climbing round each level, ${blue('blue')} the ${M.STUPAS} stupas.</p>`,
    cam: { target: [ST.borobudur, 1.6, 0], az: 28, el: 34, dist: 30 }, lit: 'climber', look: {}, scene: 'borobudur',
    fig: "各段を回り、それから上へ",
  },
  {
    kicker: '8.3', title: "アンコール・ワットとアンコール・トム", sub: "クメールの寺院山と、その隣の都市",
    body: `
      ${plate(199)}
      <p class="lede">アンコールは、カンボジアのクメール帝国の都だった。その最大の寺院<b>アンコール・ワット</b>は、12世紀前半にスーリヤヴァルマン2世のために建てられ、ヒンドゥー教の神ヴィシュヌに捧げられた。</p>
      <p>これは<b>寺院山</b>、つまりヒンドゥー教の宇宙の模型である。幅${G.moat} mの堀は世界を取り巻く海を表し、全体を囲む。その外縁は約${G.site[0]} × ${G.site[1]} km、内側には${n0(G.wall[0])} × ${n0(G.wall[1])} mの外壁がある。三つの回廊が一つずつ内側で高くなり、<b>五点形</b>（四隅と中央）に並ぶ五つの塔は<b>メール山</b>の五つの峰を表す。中央の塔は高さ約${G.tower} mである。珍しく<b>西</b>を向いており、西は死と結びつく方角なので、王の葬祭寺院でもあったと考えられる。回廊には長いレリーフがあり、なかでも約49 mの<b>乳海攪拌</b>では、神々と悪魔が大蛇を引き合い、海から不死の霊薬を攪拌して取り出す。</p>
      <p>同じ世紀の終わりに、ジャヤヴァルマン7世が一辺3 kmの城壁都市<b>アンコール・トム</b>を築き、中心にバイヨンを置いた。彼は大乗の<b>仏教徒</b>で、塔には巨大な顔が刻まれ、観音菩薩、王、あるいはその両方と読まれる。アンコールは、東南アジアの宮廷が取り入れたインドの宗教と、ひとつの都市のなかでヒンドゥー教から仏教へ移った庇護の変化を示している。</p>
      <p>図は外から内へと組み立てる。${blue('blue')}堀、${red('red')}五つの塔（寺院を縮尺どおりに、壁と堀を引き寄せて）。</p>`,
    cam: { target: [ST.angkor, 0.6, 0], az: 20, el: 40, dist: 38 }, lit: 'towers', look: {}, scene: 'angkor',
    fig: "海、壁、回廊、峰",
  },
  {
    kicker: '8.3', title: "ジャハーンギール、王たちよりスーフィーのシャイフを好む", sub: "ムガルのアルバムのためのビチトルの寓意画",
    body: `
      ${plate(208)}
      <p class="lede">紙に水彩、金、墨で描かれた絵画、${M.JAH.h} × ${M.JAH.w} cm。ビチトルが、ムガル皇帝ジャハーンギールのアルバムのために描きました(フリーア美術館)。</p>
      <p>ジャハーンギールは、砂が尽きていく<b>砂時計</b>の玉座に座り、アジメールのチシュティー廟のスーフィー、シャイフ・フサインに向けて本を手渡しています。下ではオスマン帝国のスルタンと、ヨーロッパの肖像画から写された、イングランドの<b>ジェームズ1世</b>が待ち、一番下にはビチトル自身が絵を持っています。自画像です。ジャハーンギールの頭の後ろには、太陽と三日月をつなぐ巨大な<b>光背</b>があります。ヨーロッパ美術の有翼のキューピッド、4人のプットーが、上を飛び、砂時計のところに座り、そこには皇帝の治世が千年続くようにという願いが書かれています。</p>
      <p>意味は<b>寓意</b>です。皇帝は世俗の権力より精神的な知恵を好み、その治世はすべての王を上回って輝きます。源泉は混ざり合っており、CEDの言う文化間の交流です。ペルシアの写本絵画、インドの肖像画、そして交易者、宣教師、イングランド大使トマス・ロー卿がもたらしたヨーロッパの版画や絵画から、光背、プットー、陰影づけ、自然主義的な肖像が取り入れられました。ムガルの絵画は、少人数の学識ある宮廷の受け手が手に取って学ぶために作られました。</p>
      <p>図:${red('red')}皇帝からシャイフへ渡される本、${blue('blue')}彼が素通りする王たち。</p>`,
    cam: { target: [ST.jahangir, 2.1, 0], az: 0, el: 4, dist: 15 }, lit: 'book', look: {}, scene: 'jahangir',
    fig: "本はシャイフへ",
  },
  {
    kicker: '8.3', title: "タージ=マハル", sub: "楽園の庭にある墓",
    body: `
      ${plate(209)}
      <p class="lede">ムガル皇帝シャー・ジャハーンは、アーグラにこの墓を、妻のムムターズ・マハルのために建てました。彼女は${M.TAJ.died}年に14人目の子の出産で亡くなりました。建設は${M.TAJ.from}年から${M.TAJ.to}年まで、建築家ウスタード・アフマド・ラホーリーのもとで行われました。</p>
      <p>墓は白い<b>マクラーナ大理石</b>で、花模様に半貴石を象嵌しており(<b>ピエトラ・ドゥーラ</b>)、アーチ形の入口(<b>ピシュタク</b>)の周りには、黒い石を象嵌したクルアーンの詩句があり、文字は上にいくほど大きくされ、下から見て同じ大きさに読めます。ドラムの上の球根形のドーム、テラスの隅の4つのドームの小塔(チャトリ)と4本のミナレットが輪郭をなし、尖塔の頂までは約${M.TAJ.h} mです。モスクと対になる迎賓館がその両脇にあります。</p>
      <p>庭の北端にあり、庭は水路で4つに分けられた<b>チャハルバーグ</b>で、4つの川のある楽園のイスラム的な像です。めずらしく、墓は庭の中央ではなく、ヤムナー川に面した端にあります。歴史家のウェイン・ベグリーは、複合施設全体が最後の審判の日の楽園の模型で、墓は神の玉座にあたると論じました。CEDが、イランと中央アジアから来たイスラムの形(ドーム、庭園墓、書)と、インドの形(チャトリ、象嵌の工芸)が結びついた例として挙げています。</p>
      <p>図:${blue('blue')}庭の水、${red('red')}訪れる人が南門から歩いて入ると、その奥の端にある墓。</p>`,
    cam: { target: [ST.taj, 0.6, -1.2], az: 0, el: 30, dist: 22 }, lit: 'tomb', look: {}, scene: 'taj',
    fig: "庭の端にある墓",
  },
  // ---------------- 8.4 Theories and interpretations ----------------
  {
    kicker: '8.4', title: "竜安寺", sub: "誰も全体を見られない禅の枯山水",
    body: `
      ${plate(207)}
      <p class="lede">京都の禅寺、龍安寺の石庭:約${M.RYO.w} × ${M.RYO.d} mの掃き目をつけた白い砂利に、苔の中に置かれた5つの群に分かれた${M.RYO.rocks}個の岩(${M.RYO.groups.join(', ')})、そして油を混ぜた粘土の低い土塀があり、油がしみ出すにつれて、時とともに染みがついています。</p>
      <p><b>枯山水</b>、「乾いた風景」です。水は砂利で表され、毎日掃かれて、岩のそれぞれの群を囲む線になります。方丈の縁側から、座って、<b>瞑想</b>の助けとして眺めるものです。庭の中を歩くことはありません。縁側のどこからも、少なくとも1つの岩は隠れ、${M.RYO.rocks}個すべてを一度に見る人はいません。</p>
      <p>その解釈は、CEDの8.4の論点であり、変わり続けます。川や海の島。子を連れて川を渡る虎。雲の上の山頂。あるいは純粋な抽象で、現代の批評家がよくそう見て、抽象美術と比べています。年代さえ不確かです。寺は1450年に創建されて火災のあと再建され、CEはc. 1480年とし、現在の設計はおそらく18世紀のものです。庭は、禅の実践が求めるとおり、単一の意味を定めません。</p>
      <p>図:縁側に沿って動く見る人、${blue('blue')}見えている岩への視線、${red('red')}その席から隠れた岩。(岩の位置は、測量ではなく模式図で、この決まりが成り立つように作ってあります。)</p>`,
    cam: { target: [ST.ryoanji, 0, 0.5], az: 180, el: 44, dist: 42 }, lit: 'rocks', look: {}, scene: 'ryoanji',
    fig: "見えるのは十四個、隠れるのは一個",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).artist, work(n).place, work(n).culture].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });
const P = (text, facts = () => []) => ({ text, facts });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  // the crown
  band: P("頭の帯:切り出して打ち抜いた金板に、金の飾り板と翡翠が撚り線で下がる。", () => [['height', `${M.CROWN.cm} cm`]]),
  trees: P("樹木のように様式化され、段になって枝分かれした3本の立飾り:大地と天をつなぐ世界樹と読まれる。", () => [['uprights', `${M.CROWN.trees}`]]),
  antlers: P("後ろにある鹿の角の形をした2本の立飾り:鹿は新羅のシャーマニズムでは聖なる動物。", () => [['uprights', `${M.CROWN.antlers}`]]),
  jades: P("勾玉形の翡翠(曲玉):冠が動くたびにきらめくように下げられている。", () => [['stone', 'jade']]),
  // the vases
  dragons: P("各壺の胴の雲の間の四本爪の龍:焼く前の素地にコバルトで描き、その上に釉薬をかけている。", () => [['technique', "釉下彩のコバルト"]]),
  inscription: P(`銘文:張文進が、${M.VASES.year}に相当する年代を記して、一対を胡将軍(胡景義)の道教の寺に寄進した。`, () => [['date', `${M.VASES.year}`]]),
  vaseL: P(`デイヴィッド・ヴァーズの1つ:白い磁器、高さ約${M.VASES.cm} cm、象の頭の形の取っ手。`, () => [['height', `約${M.VASES.cm} cm`]]),
  vaseR: P(`一対のもう一方の壺:1935年にパーシヴァル・デイヴィッド卿が再び一緒にした。`, () => [['height', `約${M.VASES.cm} cm`]]),
  // Sin Sukju
  sitter: P("官服を着て座る全身の申叔舟:翼のある紗の帽子、袍、足台、模様のある敷物。", () => [['lived', `${M.SUKJU.born}–${M.SUKJU.died}`]]),
  badge: P("階級章:雲の間に一対の鳥を刺繍した四角形で、文官としての地位を示す。", () => [['shows', 'rank']]),
  triangle: P("中央の軸に沿った広い三角形としての座る体:安定、品位、儒教の礼節。", () => [['composition', "正面向き、左右対称"]]),
  // Korin
  screens: P(`二曲一双の屏風、各${M.KORIN.h} × ${M.KORIN.w} cm、紙に金箔。`, s => [['opened', `${Math.round(100 * M.foldU(M.U(s, 'korin')))}%`]]),
  whiteplum: P("左の屏風の老いた白梅:幹はたらし込みでまだらになっている。", () => [['technique', 'tarashikomi']]),
  redplum: P("右の屏風の若い紅梅:流れの方へ立ち上がり、曲がって戻る。", () => [['screen', 'right']]),
  streamR: P("流れの右岸:下の縁へ向かって広がる。同じ銀箔で、いまは黒ずんでいる。", () => [['material', "銀箔(変色)"]]),
  stream: P("流れ:渦巻く帯の模様をつけた銀箔で、変色して黒ずんでいる。自然主義的な木に対して平面的で装飾的。", () => [['material', "銀箔(変色)"]]),
  // the wave
  wave: P("大波:左から立ち上がる曲線が、舟の上で爪のような泡に砕ける。", s => [['drawn', `${Math.round(100 * M.waveDraw(M.U(s, 'wave')))}%`]]),
  fuji: P("富士山:遠くに小さく雪をいただき、波の谷間に縁取られている。連作の主題。", () => [['series', `${M.WAVE.series}図、のちに${M.WAVE.series + M.WAVE.added}図`]]),
  boats: P("3艘の速い舟(押送船):漕ぎ手が波の下で身を低くしている。", () => [['boats', '3']]),
  // Sanchi
  stupa: P(`大ストゥーパ:台地の上の中身の詰まったドーム(アンダ)、頂上にハルミカーと3つの傘蓋。直径${M.SANCHI.d} m。`, () => [['diameter', `${M.SANCHI.d} m`], ['height', `${M.SANCHI.h} m`]]),
  railing: P("石の欄楯(ヴェーディカー):基部の周りの道を囲み、聖と俗の境界をなす。", () => [['path', 'clockwise']]),
  gates: P("方角の4点にある4つの塔門(トーラナ):横梁に、ブッダの生涯とヤクシーが彫られている。", () => [['gateways', `${M.SANCHI.gates}`]]),
  pilgrim: P("プラダクシナー(右繞)を行う巡礼者:東から入り、ストゥーパを常に右手に見て時計回りに歩く。", s => [['bearing', `北から東へ${Math.round(M.walkBearing(M.U(s, 'sanchi')) % 360)}°`]]),
  // the army
  army: P(`坑1の隊列:東を向き、版築の壁の間にある。この坑には約${M.n0(M.ARMY.pit1)}体があると推定されている。`, () => [["坑1", `約${M.ARMY.pit[0]} × ${M.ARMY.pit[1]} m`], ["すべての坑", `${M.n0(M.ARMY.figures)} 超`]]),
  soldier: P("型で作った部品を組み立て、手で仕上げた一体の兵士:同じ顔は二つとない。", s => { const b = M.buildU(M.U(s, 'warriors')); return [["部品が所定の位置に", `${b.filter(x => x > 0.99).length} of ${M.PARTS.length}`]]; }),
  // Lady Dai
  heaven: P("天界、横木に:カラスのいる太陽、ヒキガエルのいる三日月、蛇身の神、天門。", () => [['realm', 'heaven']]),
  lady: P("杖にもたれる軑侯夫人:後ろに従者、前にひざまずく人物。", () => [['died', `紀元前約${-M.DAI.died}年`]]),
  bi: P("玉の璧:2頭の龍が通り抜け、世界をつなぐ。", () => [['object', "玉の円盤"]]),
  funeral: P("生者の世界:会葬者と、葬儀の供物の器。", () => [['realm', 'earth']]),
  under: P("冥界:大地を支える巨人が、魚と蛇の上に立つ。", () => [['realm', 'underworld']]),
  soul: P("幡の一つの読み方では、彼女の魂が肖像から天門を通って上っていく。", s => [['risen', `${Math.round(100 * M.soulU(M.U(s, 'dai')))}%`]]),
  // Todai-ji
  hall: P(`大仏殿、${M.TODAI.rebuilt}年に再建:幅約${M.TODAI.wide} m、木造で瓦屋根。`, () => [['width', `約${M.TODAI.wide} m`]]),
  oldhall: P(`最初の堂、幅約${M.TODAI.wideOld} m:再建されたものはそれより狭い。`, () => [['width', `約${M.TODAI.wideOld} m`]]),
  buddha: P(`大仏、毘盧遮那仏:鋳造の青銅、座高約${M.TODAI.buddha} m、目は${M.TODAI.eye}年に描き入れられた。`, () => [['ordered', `${M.TODAI.edict}`], ['eye-opening', `${M.TODAI.eye}`]]),
  nandaimon: P("南大門、12世紀末に再建、二階建て。", () => [['gate', 'south']]),
  nio: P(`2体の仁王の守護像、${M.TODAI.nioYear}:寄木造で高さ約${M.TODAI.nio} m、運慶、快慶と慶派による。`, () => [["彫られた年", `約${M.TODAI.days}日`]]),
  // Lakshmana
  platform: P("高い基壇(ジャガティ):東から階段で上る。寺の周りを回るためのテラス。", () => [['faces', 'east']]),
  ...Object.fromEntries([0, 1, 2, 3].map(i => [`roof${i}`, P(`${M.LAK.roofs[i]}:屋根は前のものより一段高く、塔へ向かって上がる。`, s => [['reached', `${Math.round(100 * M.riseU(M.U(s, 'lakshmana'))[i])}%`]])])),
  roofline: P("屋根が玄関から塔へと一段ずつ高くなり、連なる山々のようにメール山へと盛り上がっていく。", s => [['at', (i => i ? M.LAK.roofs[i - 1] : "基壇")(M.riseU(M.U(s, 'lakshmana')).filter(x => x > 0.5).length)]]),
  shikhara: P("ガルバグリハ、ヴィシュヌの像を安置する暗い胎内の部屋で、シカラとその尖塔の群れの下にある:神々の山。", () => [['dedicated', `${M.LAK.year} CE`]]),
  corners: P("基壇の四隅の4つの祠堂:主寺院と合わせて、パンチャーヤタナの平面の5つの祠堂。", () => [['shrines', '4 + 1']]),
  // Fan Kuan
  foreground: P("下の縁の巨大な岩:近景、上から見たもの。", () => [['zone', 'foreground']]),
  middle: P("中景:尾根の上の木々と、その間にある寺の屋根。", () => [['zone', "中景"]]),
  mountain: P("霧の帯の向こうの雄大な山、その面を落ちる滝:絹の三分の二。", () => [['size', `${M.FAN.h} × ${M.FAN.w} cm`]]),
  travelers: P("右下の、ごく小さな旅人たちとラバ。范寛の署名は1958年にそのそばで見つかった。", () => [['found', `${M.FAN.found}`]]),
  // Nataraja
  pedestal: P("蓮華座と台:青銅像は行列で棒に載せて運ばれた。", () => [['use', 'processional']]),
  ring: P("炎の輪(プラバーマンダラ):シヴァの舞が創り、また壊す宇宙。", () => [['symbol', "宇宙"]]),
  shiva: P("シヴァ・ナタラージャ:太鼓(創造)、火(破壊)、「恐れるな」、上げた足(解脱)を指す手。", () => [['arms', `${M.NATA.arms}`], ['medium', "鋳造の青銅(蝋型鋳造)"]]),
  apasmara: P("シヴァの右足の下の、無知の小人アパスマーラ。", () => [["を表す", 'ignorance']]),
  // Night Attack
  scroll: P(`手巻、右から左へ読む:絵の部分は${M.SANJO.h} × ${M.SANJO.w} cm。`, s => [['read', `${Math.round(100 * M.scrollU(M.U(s, 'sanjo')))}%`]]),
  arrival: P("巻物の始まり:牛車と騎馬が宮殿に向かって駆けていく。", () => [['place', "右端"]]),
  fire: P(`燃える三条殿、${M.SANJO.attack}:巻物の中央にある山場。`, () => [['attack', `${M.SANJO.attack}`]]),
  combat: P("中庭での戦い:弓兵、剣士、死者。", () => [['style', 'yamato-e']]),
  riders: P("捕らえた上皇を連れて、左へ馬で去る軍勢。", () => [['direction', 'leftward']]),
  rollers: P("2つの巻き:左手が次の場面を広げ、右手が前の場面を巻き取る。", () => [['open', "約腕の長さ"]]),
  // the Forbidden City
  moat: P(`宮殿を囲む堀、幅${M.FORB.moat} m。`, () => [['width', `${M.FORB.moat} m`]]),
  wall: P(`宮殿の城壁、高さ${M.FORB.wall} m、四隅にそれぞれ塔がある。`, () => [['enclosed', `${M.FORB.long} × ${M.FORB.wide} m`]]),
  ...Object.fromEntries(M.AXIS.map(a => [a.key, P(`${a.name}:軸の上、${a.court}にある。`, () => [['part', a.court]])])),
  sides: P("鏡のように対になった脇の殿:配置の左右対称。", () => [['plan', 'symmetric']]),
  axis: P("南北の軸:門と中庭のひとつひとつが、訪れる人を皇帝に近づける。", s => { const p = M.placeOn(M.walkZ(M.U(s, 'forbidden'))); return [['at', p.name], ['court', p.court]]; }),
  // Mao
  mao: P(`長衣を着て傘を持ち、下から見上げるように、見る人に向かって大股で歩く毛沢東:${M.MAO.year}の絵。`, () => [["歩く姿を表示", `${M.MAO.walk}`]]),
  setting: P("背後の山と切れる雲、そして彼をそびえ立たせる低い地平線。", () => [['viewpoint', "下から"]]),
  copies: P(`複製:約${M.MAO.copies / 1e6}百万部が印刷されたと伝えられる。`, s => [["ここまでの印刷部数", `${M.n0(Math.round(M.copiesU(M.U(s, 'mao')) * M.MAO.copies / 1e6))} million`]]),
  // Longmen
  cliff: P(`伊水沿いの石灰岩の崖:${M.n0(M.LONG.caves)}の石窟と龕、約${M.n0(M.LONG.statues)}体の像。`, () => [['inscriptions', `${M.n0(M.LONG.inscriptions)}`]]),
  vairocana: P(`奉先寺の毘盧遮那仏:${M.LONG.vairocana} m、${M.LONG.done}年完成。`, () => [['height', `${M.LONG.vairocana} m`]]),
  disciples: P("2人の弟子、僧の迦葉と阿難、仏のすぐ近く。", () => [['rank', 'second']]),
  bodhisattvas: P("2体の菩薩、冠をつけて宝石で飾られている。", () => [['rank', 'third']]),
  kings: P("甲冑をつけた2体の天王。", () => [['rank', 'fourth']]),
  guardians: P("2体の守護者、筋肉質でにらみつけ、群像の両端にいる。", () => [['rank', 'outermost']]),
  ranks: P("測られた像：仏がいちばん大きく、外側へ一段ごとに小さくなり、大きさが序列を示す。", s => [['risen', `${Math.round(100 * M.riseNine(M.U(s, 'longmen'))[0])}%`]]),
  // Borobudur
  kama: P(`${M.REALM3[0]}:基部、そのレリーフは後世の基壇に覆われている。`, () => [['realm', "1 / 3"]]),
  rupa: P(`${M.REALM3[1]}:方形のテラスとレリーフの回廊。`, () => [["レリーフ板", M.n0(M.BORO.panels)]]),
  arupa: P(`${M.REALM3[2]}:空に開けた3つの円形のテラス、頂上の大ストゥーパ。`, () => [['realm', "3 / 3"]]),
  stupas: P(`${M.STUPAS}基の穴のあいたストゥーパ、${M.BORO.round.join(', ')}、それぞれに座る仏を納める。`, () => [['stupas', `${M.STUPAS}`], ["仏像の総数", `${M.BORO.buddhas}`]]),
  climber: P("登る巡礼者:各テラスを時計回りに回り、それから次の段へ上る。", s => { const v = M.climb(M.U(s, 'borobudur')); return [['level', `${v.lvl + 2}`], ['realm', M.REALM3[M.realmOf(v.lvl)].split(',')[0]]]; }),
  // Angkor
  ocean: P(`堀、幅${M.ANGKOR.moat} m:宇宙の海。その外縁は約${M.ANGKOR.site[0]} × ${M.ANGKOR.site[1]} km。`, () => [['width', `${M.ANGKOR.moat} m`]]),
  enclosure: P(`外壁、${M.n0(M.ANGKOR.wall[0])} × ${M.n0(M.ANGKOR.wall[1])} m、西から入る。`, () => [['faces', 'west']]),
  galleries: P("3つの回廊、それぞれ前のものの内側で上にある。第一回廊に長いレリーフがある。", () => [['galleries', '3']]),
  towers: P(`五点形に配された5つの塔、メール山の峰。中央の塔は約${M.ANGKOR.tower} m。`, () => [['towers', `${M.ANGKOR.towers}`], ['central', `約${M.ANGKOR.tower} m`]]),
  // Jahangir
  jahangir: P("砂時計の玉座に座るジャハーンギール、背後に太陽と三日月の光背。", () => [['size', `${M.JAH.h} × ${M.JAH.w} cm`]]),
  rulers: P("オスマン帝国のスルタンとイングランド王ジェームズ1世が、シャイフの下で待つ。", () => [['figures', '2']]),
  shaikh: P("アジメールのチシュティー廟のシャイフ・フサインが、本を受け取る。", () => [['order', "チシュティー"]]),
  bichitr: P("一番下のビチトルの自画像、絵を持っている。", () => [['artist', "ビチトル"]]),
  putti: P("ヨーロッパ美術から借りた4人のプットー:2人は上を飛び、2人は砂時計のところにいる。", () => [['source', "ヨーロッパの版画"]]),
  book: P("皇帝からシャイフへ渡される本:世俗の権力より精神的な知恵を好むこと。", s => [['handed', `${Math.round(100 * M.bookU(M.U(s, 'jahangir')))}%`]]),
  // Taj Mahal
  water: P("庭を4つに分ける水路と、その中央の池:楽園の川。", () => [['plan', 'charbagh']]),
  charbagh: P("チャハルバーグ:4つの区画、それぞれがさらに4つに分けられている。", () => [['quarters', '4']]),
  tomb: P(`墓:白い大理石にピエトラ・ドゥーラの象嵌、尖塔の頂まで約${M.TAJ.h} m、庭の北端にある。`, () => [['built', `${M.TAJ.from}–${M.TAJ.to}`]]),
  minarets: P("テラスの隅の4本のミナレット、わずかに外へ傾いている。", () => [['minarets', '4']]),
  flank: P("西側のモスクと、東側の対になる迎賓館。", () => [['plan', 'symmetric']]),
  visitor: P("南門から入る訪問者。庭全体の向こうに墓が見える。", s => [['walked', `${Math.round(100 * M.tajWalk(M.U(s, 'taj')))}%`]]),
  // Ryoan-ji
  gravel: P(`掃き目をつけた白い砂利、約${M.RYO.w} × ${M.RYO.d} m。岩の各群を囲む線に掃かれている。`, () => [['type', 'karesansui']]),
  earthwall: P("低い土塀:油を混ぜた粘土で、油がしみ出して染みがついている。", () => [['sides', '2']]),
  veranda: P("方丈の縁側:そこから庭を座って眺める。", () => [['view', 'seated']]),
  rocks: P(`苔の中に置かれた、5つの群に分かれた${M.RYO.rocks}個の岩(${M.RYO.groups.join(', ')})。`, s => [["見えている", `${M.RYO.rocks - M.hiddenFrom(M.viewX(M.U(s, 'ryoanji'))).length} of ${M.RYO.rocks}`]]),
  sight: P("座る見る人と視線:どの席からも、少なくとも1つの岩が別の岩に隠れる。", s => [['hidden', `${M.hiddenFrom(M.viewX(M.U(s, 'ryoanji'))).length}`]]),
};
