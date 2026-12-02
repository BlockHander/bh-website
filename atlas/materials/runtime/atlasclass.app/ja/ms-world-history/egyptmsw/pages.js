// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const bce = M.bce, k = M.k;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第3章", title: "古代エジプトとクシュ", sub: "ナイルの王国",
    body: `
      <p class="lede">エジプトはほとんどが砂漠です。しかし、そこを${blue("ナイル川")}が流れ、その岸にそって、細長い${red("豊かな農地")}が帯のように広がっています。その帯の上で、世界で最も長く続いた文明のひとつが育ちました。</p>
      <p>エジプトの王である<b>ファラオ</b>は、約3,000年にわたって治めました。今も残るピラミッドや神殿を建て、書記たちは<b>ヒエログリフ</b>で書きました。川をさかのぼった南のヌビアには、もうひとつの大きな王国、<b>クシュ</b>が興りました。エジプトの交易相手でありライバルであり、ある時期にはその支配者でもありました。</p>`,
    cam: { target: camAt(32, 24), az: 0, el: 62, dist: 60 }, lit: 'upper', look: { unite: 0, kush: 0 }, scene: 'map',
    fig: "ナイル川とその谷",
  },
  {
    kicker: '3.1', title: "ナイルの贈り物", sub: "洪水、黒い土地、赤い土地",
    body: `
      <p class="lede">ナイル川は長さ約${k(M.NILE_KM)}kmで、地球上で最も長い2つの川のひとつです。東アフリカの山々から地中海へと、<b>北</b>へ流れます。</p>
      <p>毎年夏、はるか南の雨で川の水が増え、岸からあふれました。水が引くと、黒くて豊かな泥が一面に残りました。ギリシアの歴史家ヘロドトスは、エジプトを「川の贈り物」と呼びました。</p>
      ${rows(['season', "何が起きたか"], [["アケト", "洪水、6月から9月"], ["ペレト", "水にぬれた泥の中での種まきと成長"], ["シェムウ", "川の水が少ないあいだの収穫"]])}
      <p>エジプトの人々は、農地を土の色から<b>ケメト</b>、「黒い土地」と呼び、そのまわりの砂漠を「赤い土地」と呼びました。砂漠は、エジプトを侵略者から守ってもいました。<b>シャドゥーフ</b>という、棒にバケツをつけた道具が、雨の少ない月に川から畑へ水をくみ上げました。</p>`,
    cam: { target: [ST.nile, 0.4, 0.4], az: 0, el: 30, dist: 26 }, lit: 'inundation', look: { unite: 0, kush: 0 }, scene: 'nile',
    fig: "ナイルの1年",
  },
  {
    kicker: '3.2', title: "ファラオと統一されたエジプト", sub: "上エジプトと下エジプトがひとつになる",
    body: `
      <p class="lede">はじめは2つの王国がありました。南の長い谷の${red("上エジプト")}と、北の広い三角州の${blue("下エジプト")}です。（川にちなんだ名前で、川上が「上」です。）約${bce(M.UNITE)}に、上エジプトの王、ナルメルまたはメネスとして記憶される人物が、2つを統一しました。</p>
      <p>それ以来、エジプトの王は二重の王冠をかぶりました。のちに<b>ファラオ</b>、「大きな家」という意味の名で呼ばれました。エジプトの人々は、ファラオは地上の神で、秩序を守り、ナイルを氾濫させると信じていました。同じ家系の支配者の列を<b>王朝</b>といいます。</p>
      ${rows(["上から見て", 'role'], M.CLASSES)}
      <p>エジプトの人々のほとんどは農民でした。作物で税を納め、川が畑にあふれているあいだは、ファラオの建設事業で働きました。</p>`,
    cam: { target: camAt(31.5, 27.6), az: 0, el: 62, dist: 36 }, lit: 'lower', look: { unite: 1, kush: 0 }, scene: 'map',
    fig: "2つの土地がひとつになる",
  },
  {
    kicker: '3.3', title: "宗教と来世", sub: "多くの神々、ミイラ、心臓の計量",
    body: `
      <p class="lede">エジプトの人々は多くの神々をおがみ、死後も命は続き、来世はエジプトそのものとよく似ていると信じていました。</p>
      ${rows(['god', 'who'], M.GODS)}
      <ul class="rules">
        <li>生き続けるには、体が保たれなければなりませんでした。神官は<b>ミイラ</b>をつくりました。内臓を取り出し、ナトロンという塩で体を乾かし、亜麻布で包みました。約${M.MUMMY_DAYS}日かかりました。</li>
        <li>墓には、次の命のための食べ物、家具、宝物が納められ、祈りや呪文が描かれました。</li>
        <li>来世では、神アヌビスが、死んだ人の行いが宿る${red('heart')}を、真理の女神${blue("マアトの羽根")}の羽根と、はかりにかけました。羽根より重くない心臓は、幸せな来世へ進めました。</li>
      </ul>`,
    cam: { target: [ST.pyr + 9.5, 1.6, 0], az: 0, el: 14, dist: 13 }, lit: 'heart', look: { unite: 0, kush: 0 }, scene: 'pyr',
    fig: "心臓の計量",
  },
  {
    kicker: '3.4', title: "ピラミッド", sub: "ファラオの墓",
    body: `
      <p class="lede">ピラミッドは、古王国のファラオの墓でした。最初のものであるジョセル王の階段ピラミッドは、約${bce(M.DJOSER)}につくられました。</p>
      <p>最大のものは、ギザの<b>大ピラミッド</b>で、約${bce(M.KHUFU.y)}にクフ王のためにつくられました。高さは約${M.KHUFU.h}メートル、底辺は1辺約${M.KHUFU.base}メートルで、約${(M.KHUFU.blocks / 1e6).toFixed(1)}百万個の石のブロックでできていました。4,000年近くのあいだ、人がつくったもので、これより高いものはありませんでした。</p>
      <ul class="rules">
        <li>職人たちは、ブロックを<b>段</b>と呼ばれる層に積み、木のそりにのせて傾斜路を引き上げました（図では、200段以上のかわりに${M.BUILD.courses}段を示しています）。</li>
        <li>完成すると、なめらかな白い化粧石が階段状の面をおおいました。</li>
        <li>かつて考えられていたのとは違い、労働者は奴隷ではありませんでした。専門家は、パンとビールを与えられた、賃金をもらう労働者と農民${k(M.KHUFU.workers[0])}から${k(M.KHUFU.workers[1])}人が、約20年かけてつくったと推定しています。</li>
      </ul>
      <p>これほど大きな事業は、ファラオがどれだけ大きな力をもっていたかを示します。計画し、労働者に食べさせ、組織するには、強い政府が必要でした。</p>`,
    cam: { target: [ST.pyr + 1, 1.4, 0.6], az: 24, el: 28, dist: 34 }, lit: 'course', look: { unite: 0, kush: 0 }, scene: 'pyr',
    fig: "段ごとに",
  },
  {
    kicker: '3.5', title: "ヒエログリフと3つの王国", sub: "文字と、3,000年の歴史",
    body: `
      <p class="lede">エジプトの書記は、石や、ナイル川のアシからつくった紙の<b>パピルス</b>に、何百もの絵の記号、<b>ヒエログリフ</b>で書きました。</p>
      <p>千年以上のあいだ、だれも読めませんでした。そして${M.ROSETTA.found}、フランスの兵士が<b>ロゼッタ・ストーン</b>を見つけました。${M.ROSETTA.scripts.join(', ')}の、${bce(M.ROSETTA.decree)}の1つの勅令が刻まれていました。ジャン＝フランソワ・シャンポリオンは、ギリシア語を手がかりに、${M.ROSETTA.read}にヒエログリフを読み解きました。</p>
      ${rows(['period', 'about', "知られているもの"], M.KINGDOMS.map(K => [K.name, `${bce(K.from)}–${bce(K.to)}`, K.what]))}
      <p>新王国の支配者には、数少ない女性のファラオのひとり<b>ハトシェプスト</b>（約${bce(M.HATSHEPSUT.from)}–${bce(M.HATSHEPSUT.to)}）や、アブ・シンベルを建てた<b>ラムセス2世</b>（${bce(M.RAMSES.from)}–${bce(M.RAMSES.to)}）がいました。</p>`,
    cam: { target: [ST.time + 1.8, 1.2, 0], az: 0, el: 22, dist: 56 }, lit: 'rosetta', look: { unite: 0, kush: 0 }, scene: 'time',
    fig: "3つの王国と1つの石",
  },
  {
    kicker: '3.6', title: "クシュ王国", sub: "ナイルをさかのぼったヌビア",
    body: `
      <p class="lede">エジプトの南、急流（カタラクト）と呼ばれる早瀬をこえたところに、<b>ヌビア</b>がありました。そこで${red("クシュ")}王国は、金、象牙、黒檀と、川ぞいの交易で豊かになりました。</p>
      <ul class="rules">
        <li>エジプトとクシュは、何世紀ものあいだ、交易し、戦いました。新王国のとき、エジプトはクシュを征服し、クシュの人々はエジプトの習慣や神々の多くを取り入れました。</li>
        <li>やがて立場が逆になりました。約${bce(M.KUSH.piye)}、クシュのピイ王が北へ進み、${blue("エジプト")}を征服しました。クシュの王たちは、第25王朝のファラオとしてエジプトを治めましたが、紀元前600年代にアッシリアに南へ追い出されました。</li>
        <li>クシュは都を南の<b>メロエ</b>、製鉄の中心地に移しました。クシュはエジプトより多くのピラミッドを建て、独自の文字を発達させました。</li>
      </ul>
      <p>クシュは、エジプトを去ってからおよそ千年後の、西暦約${M.KUSH.end}年まで続きました。</p>`,
    cam: { target: camAt(32, 23), az: 0, el: 62, dist: 56 }, lit: 'kush', look: { unite: 0, kush: 1 }, scene: 'map',
    fig: "クシュがエジプトを征服",
  },
];

export const PLATES = {
  land: { text: "北東アフリカ：川の両側に砂漠が広がる。", facts: () => [] },
  nile: { text: "地中海へ北に流れるナイル川。", facts: () => [['length', `約${k(M.NILE_KM)}km`]] },
  upper: { text: "上エジプト：上流の南にある、長く細い谷。", facts: () => [] },
  lower: { text: "下エジプト：北にある、広くて水の多い三角州。川が海の手前で分かれる。", facts: s => [['now', M.united(s.c) > 0.5 ? "上エジプトと統一" : "別の王国"], ['united', `about ${bce(M.UNITE)}`]] },
  egypt: { text: "エジプト。紀元前700年代にクシュが征服した。", facts: () => [] },
  kush: { text: "エジプトの南、ヌビアのクシュ：金が豊かで、のちに鉄で有名になった。", facts: () => [["エジプトを征服した", `about ${bce(M.KUSH.piye)}`], ["続いたのは", `西暦約${M.KUSH.end}年`]] },
  places: { text: "ナイル川の大きな名所のいくつか。", facts: () => M.PLACES.map(p => [p.name, p.what]) },
  desert: { text: "赤い土地：ほとんど雨の降らない砂漠。エジプトを侵略者から守った。", facts: () => [] },
  blackland: { text: "黒い土地：ケメト、川ぞいの黒い農地。", facts: () => [] },
  silt: { text: "シルト（沈泥）：洪水が残した泥で、毎年土を新しくする。", facts: () => [] },
  river: { text: "ふつうの水位のナイル川。", facts: () => [] },
  inundation: { text: "洪水：ナイル川は毎年夏に増水し、畑をおおった。", facts: s => [['now', M.season(s.c)]] },
  crops: { text: "小麦、大麦、亜麻。洪水が引くとき、ぬれた泥に植えられた。", facts: () => [] },
  shaduf: { text: "シャドゥーフ：支柱にのった長い棒で、片方の端にバケツ、もう片方に重りをつけ、水をくみ上げる。", facts: () => [] },
  pyramid: { text: "ギザのクフ王の大ピラミッド。", facts: () => [['built', `about ${bce(M.KHUFU.y)}`], ['height', `約${M.KHUFU.h} m`], ['base', `1辺約${M.KHUFU.base}m`], ['blocks', `約 ${(M.KHUFU.blocks / 1e6).toFixed(1)} million`]] },
  course: { text: "積まれている段：ブロックの1層で、次の層の前に置かれる。", facts: s => [['course', `${Math.min(M.BUILD.courses, Math.floor(M.laid(s.c)) + 1)}／${M.BUILD.courses}（描画）`]] },
  ramp: { text: "泥レンガとがれきの傾斜路。ピラミッドが高くなるにつれて高くした。チームがそりにのせて、ブロックを1つずつ引き上げた。", facts: () => [] },
  scales: { text: "『死者の書』の心臓の計量：神アヌビスが天びんを扱う。", facts: () => [] },
  heart: { text: "心臓。エジプトの人々は、その人の行いと考えが宿ると信じた。", facts: () => [] },
  feather: { text: "マアトの羽根：真理、正義、正しい秩序。", facts: () => [] },
  timeline: { text: "エジプトの歴史、紀元前3200年ごろから。", facts: s => [['year', bce(Math.round(M.tlYear(s.c) / 10) * 10)]] },
  kingdoms: { text: "古王国、中王国、新王国：強く統一された統治の長い時代。", facts: () => M.KINGDOMS.map(K => [K.name, `${bce(K.from)}〜${bce(K.to)}歳ごろ`]) },
  events: { text: "エジプトの歴史の出来事のいくつか。", facts: () => M.EVENTS.map(e => [`${e.c ? 'about ' : ''}${bce(e.y)}`, e.text]) },
  cursor: { text: "年表が今たどりついた年。", facts: s => [['year', bce(Math.round(M.tlYear(s.c) / 10) * 10)]] },
  rosetta: { text: "ロゼッタ・ストーン：1つの勅令が、ヒエログリフ、デモティック、ギリシア語の3つで書かれている。", facts: () => [['decree', bce(M.ROSETTA.decree)], ['found', `${M.ROSETTA.found}`], ['deciphered', `${M.ROSETTA.read}、シャンポリオンによる`]] },
};
