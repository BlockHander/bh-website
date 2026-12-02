// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const bce = M.bce;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;

export const PAGES = [
  {
    kicker: "第2章", title: "メソポタミア", sub: "川にはさまれた土地",
    body: `
      <p class="lede">世界で最初の都市は、メソポタミアに生まれました。メソポタミアとは、ギリシャ語で「川にはさまれた土地」という意味の名前です。その川とは、いまのイラクにある${blue("ティグリス川とユーフラテス川")}です。</p>
      <p>メソポタミアは、${red("肥沃な三日月地帯")}の東のはしにあります。これは、ペルシア湾から地中海の岸まで弧をえがいてのびる、よい農地の帯です。ここで農業が始まり、${bce(-3500)}ごろには、南部の<b>シュメール</b>とよばれる土地で、農村が都市へと育っていました。</p>
      <p>この章では、かわいた土地でどう農業をしたか、シュメールの都市でのくらし、文字の発明、そのあとに続いた帝国と法を学びます。</p>`,
    cam: { target: camAt(42, 32), az: 0, el: 62, dist: 54 }, lit: 'crescent', look: { emp: 0 }, scene: 'map',
    fig: "肥沃な三日月地帯",
  },
  {
    kicker: '2.1', title: "川にはさまれた土地", sub: "洪水・沈泥・かんがい",
    body: `
      <p class="lede">メソポタミアの南部は、雨がとても少なく、夏は暑くてかわいています。それでも、川のおかげで、土は大きな収穫をもたらすことができました。</p>
      <ul class="rules">
        <li>毎年春に、北の山の雪がとけて、川が<b>あふれました</b>。洪水は豊かな泥の層、<b>沈泥</b>を残し、土を肥えさせました。</li>
        <li>しかし、洪水は予測しにくいものでした。小さすぎる年もあれば、畑や村を流してしまう年もありました。</li>
        <li>そこで農民は、洪水をふせぐ<b>堤防</b>（川ぞいの土の壁）を築き、必要なときに畑へ水を運ぶ<b>かんがい水路</b>をほりました。</li>
      </ul>
      <p>水路づくりには、大ぜいの人の協力と、仕事の計画を立て、水をめぐる争いをおさめ、水路にたまった沈泥を取りのぞかせる人が必要でした。この必要が、指導者や政府が生まれるきっかけになりました。</p>
      <p>図では、川があふれて沈泥を残します。つぎに水門が開き、水路が${red('water')}を畑へ運びます。</p>`,
    cam: { target: [ST.canal, 0, 0.8], az: -12, el: 36, dist: 38 }, lit: 'canals', look: { emp: 0 }, scene: 'canal',
    fig: "川の1年",
  },
  {
    kicker: '2.2', title: "シュメールの都市国家", sub: "城壁・神殿・身分",
    body: `
      <p class="lede">シュメールは、ひとつの国ではありませんでした。<b>都市国家</b>の集まりで、それぞれが都市とそのまわりの農地からなり、自分の支配者、軍隊、神をもっていました。ウルク、ウルなどの都市は、土地や水をめぐってよく争いました。</p>
      <ul class="rules">
        <li>どの都市も、日干しれんがの厚い城壁で守られていました。ウルクの城壁の長さは約${M.URUK_WALL} kmでした。</li>
        <li>中心には<b>ジッグラト</b>、つまり階段状の大きな神殿が建っていました。シュメール人は、多くの神々が自然をつかさどると信じ、各都市は、頂上の神殿で自分たちの神をまつりました。ウルのジッグラトの底面は、約${M.ZIG.base[0]} m × ${M.ZIG.base[1]} mでした。</li>
        <li>歴史家は、はじめは多くの都市を神官が率いていたと考えています。のちに、戦いの指導者が王となり、神々が自分を選んだと言いました。</li>
      </ul>
      <table class="data">
        <tr><th>身分</th><th>していたこと</th></tr>
        ${M.CLASSES.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.city + 1.5, 0.6, 0], az: -10, el: 34, dist: 30 }, lit: 'ziggurat', look: { emp: 0 }, scene: 'city',
    fig: "シュメールの都市国家",
  },
  {
    kicker: '2.3', title: "文字と発明", sub: "楔形文字、車輪、その他",
    body: `
      <p class="lede">シュメール人は、${bce(M.WRITING)}ごろに、世界で最初の文字のひとつを発明しました。はじめは記録をとる方法でした。穀物がどれだけか、羊が何頭か、だれが何を借りているか、などです。</p>
      <p><b>書記</b>とよばれる書き手は、切った葦（ペン）をぬれた粘土におしつけ、板をかわかして固めました。どの印もくさびの形でできているので、この文字は<b>楔形文字</b>とよばれます。「くさび」を意味するラテン語からきた名前です。書記は学校で何年も訓練を受けました。やがて楔形文字は、法律・手紙・祈り・物語を記録するようになりました。ウルクの王を描いた<i>『ギルガメシュ叙事詩』</i>もそのひとつです。</p>
      <table class="data">
        <tr><th>発明</th><th>はたらき</th></tr>
        ${M.INVENTIONS.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.tablet - 1.4, 0.4, 1.2], az: 0, el: 40, dist: 20 }, lit: 'newwedge', look: { emp: 0 }, scene: 'tablet',
    fig: "粘土におしつけたくさび",
  },
  {
    kicker: '2.4', title: "最初の帝国", sub: "アッカドのサルゴンとバビロンのハンムラビ",
    body: `
      <p class="lede"><b>帝国</b>とは、多くの民族や土地がひとりの支配者のもとにある国のことです。メソポタミアで最初の帝国は、力によってつくられました。</p>
      <ul class="rules">
        <li>アッカドの王<b>サルゴン</b>は、シュメールの都市国家と北の土地を征服しました。およそ${bce(M.SARGON.from)}から${bce(M.SARGON.to)}まで支配しました（この年代は伝承で、確かではありません）。彼のアッカド帝国は、世界で最初の帝国のひとつでした。</li>
        <li>のちに、<b>バビロン</b>の都市が栄えました。その王<b>ハンムラビ</b>（およそ${bce(M.HAMMURABI.from)}–${bce(M.HAMMURABI.to)}の在位）は、メソポタミアの大部分を征服し、バビロンを取り引きの大都市にしました。</li>
      </ul>
      <p>この開けた平らな土地には、軍隊を止める自然の障害がほとんどなかったので、帝国は何度も興ってはほろびました。図では、${red('red')}で順に示します。シュメールの都市国家、つぎに各帝国のいちばん大きかったときです（輪郭は単純化）。</p>`,
    cam: { target: camAt(41, 32), az: 0, el: 62, dist: 54 }, lit: 'empires', look: { emp: 1 }, scene: 'map',
    fig: "メソポタミアの帝国",
  },
  {
    kicker: '2.5', title: "ハンムラビ法典", sub: "成文法",
    body: `
      <p class="lede">ハンムラビは、約${M.HAMMURABI.laws}の法を石の柱、<b>石碑</b>にほらせ、人々に見えるように立てました。石碑は${M.HAMMURABI.found}に発見され、いまはパリのルーヴル美術館にあります。</p>
      <p>法は、取り引き・農業・家族のくらし・けが・犯罪をあつかいました。古い翻訳から2つ紹介します。</p>
      <blockquote>第${M.LAWS[0].n}条：「${M.LAWS[0].text}」<br>第${M.LAWS[2].n}条：「${M.LAWS[2].text}」</blockquote>
      <ul class="rules">
        <li>罰はしばしばきびしく、罪に見合うものでした。「目には目を」です。</li>
        <li>しかし、平等ではありませんでした。貴族を傷つけると、平民や奴隷を傷つけるより重い罰になりました。</li>
        <li>法が書かれて公開されていたので、だれもが決まりを知ることができ、裁判官もそれに従うことが求められました。この考え、つまり書かれた法による支配は、今日でも大切です。</li>
      </ul>`,
    cam: { target: [ST.tablet + 4.6, 2.2, 0], az: -8, el: 14, dist: 14 }, lit: 'law', look: { emp: 0 }, scene: 'tablet',
    fig: "石にきざまれた法",
  },
  {
    kicker: '2.6', title: "のちの帝国とフェニキア人", sub: "アッシリア、ふたたびバビロン、そしてアルファベット",
    body: `
      <p class="lede">それから千年ほどのあいだに、新しい帝国がメソポタミアを支配しました。</p>
      <ul class="rules">
        <li>北から来た<b>アッシリア人</b>は、鉄の武器・戦車・城攻めの機械をもつ、おそれられた軍隊をつくりました。都ニネベから、メソポタミアからエジプトまでを支配しましたが、${bce(M.NINEVEH)}に敵がニネベをほろぼしました。</li>
        <li>バビロンが再び栄えました。その王<b>ネブカドネザル2世</b>（${bce(M.NEBU.from)}–${bce(M.NEBU.to)}在位）は、青いうわぐすりのイシュタル門をもつ都を建て直しました。${bce(M.CYRUS)}、キュロス大王のペルシア人がバビロンを奪いました。</li>
      </ul>
      <p>地中海の岸には、ティルスやシドンなどの都市の海の商人、<b>フェニキア人</b>が住んでいました。${blue("彼らの船")}は、物と考えを海をこえて運びました。${bce(M.ALPHABET.y)}ごろには、1つの音を1つの文字で表す、${M.ALPHABET.letters}字の<b>アルファベット</b>を使っていました。何百もある楔形文字の記号よりも、ずっと覚えやすいものでした。ギリシャ人はこれを借りて母音を加え、あなたがいま読んでいるアルファベットは、そこから育ちました。</p>`,
    cam: { target: camAt(40, 31.5), az: 0, el: 62, dist: 54 }, lit: 'phoenicians', look: { emp: 1 }, scene: 'map',
    fig: "アッシリア、バビロン、海の商人",
  },
];

export const PLATES = {
  land: { text: "西に地中海、南東にペルシア湾がある西アジア。", facts: () => [] },
  crescent: { text: "肥沃な三日月地帯：川と雨にうるおされ、農業が始まった弧の形の土地。", facts: () => [] },
  rivers: { text: "ティグリス川とユーフラテス川：どちらも、いまのトルコの山地に源があり、ペルシア湾に流れこむ。", facts: () => [] },
  cities: { text: "メソポタミアの大都市のいくつか。", facts: () => M.CITIES.map(c => [c.name, c.what]) },
  empires: { text: "それぞれの帝国のいちばん大きかったときを順に（輪郭は単純化）。", facts: s => { const e = M.EMPIRES[M.empIndex(s.c)]; return [['shown', e.name], ['dates', `${bce(e.from)}〜${bce(e.to)}歳ごろ`]]; } },
  phoenicians: { text: "フェニキアの船は地中海をわたって取り引きし、レバノンスギの木材・紫に染めた布・ガラス・アルファベットを運んだ。", facts: () => [['alphabet', `${M.ALPHABET.letters}字、${bce(M.ALPHABET.y)}ごろ`]] },
  river: { text: "川は毎年春、北の山の雪どけ水で水かさが増す。", facts: s => [['now', M.yearStep(s.c)]] },
  canals: { text: "かんがい水路：水門が川の水を本水路へ入れ、小さな水路が各畑へ運ぶ。", facts: s => [['now', M.yearStep(s.c)]] },
  fields: { text: "水路から水を引く、大麦と小麦の畑。", facts: () => [] },
  silt: { text: "沈泥：洪水が残すこまかく豊かな泥。メソポタミアの土を肥えさせた。", facts: () => [] },
  ziggurat: { text: "ジッグラト：都の中心にある日干しれんがの階段状の神殿。頂上に都の神の神殿がある。", facts: () => [["ウルのジッグラト、底面", `約${M.ZIG.base[0]} × ${M.ZIG.base[1]} m`]] },
  citywall: { text: "日干しれんがの厚い城壁が、略奪者やライバルの都市国家をはばんだ。", facts: () => [["ウルクの城壁", `長さ約${M.URUK_WALL} km`]] },
  homes: { text: "せまい通りにぎっしりならぶ、日干しれんがの家と作業場。", facts: () => [] },
  worshippers: { text: "人々は神殿に供えものを運んだ。神殿は穀物をたくわえ、作業場も運営した。", facts: () => [] },
  classes: { text: "シュメールの身分。上のごく少数から、農業をした大多数まで。", facts: () => M.CLASSES.map(([a, b]) => [a, b]) },
  tablet: { text: "粘土板：ぬれているうちに書き、日光でかわかすか、焼いて長持ちさせた。", facts: s => [["おしつけたくさび", `${Math.max(0, M.pressed(s.c))} of ${M.WEDGES}`]] },
  newwedge: { text: "書記が、切った葦の先を粘土におしつける。1回おすごとにくさびが1つできる。", facts: () => [["初めて使用", `${bce(M.WRITING)}ごろ、品物の記録のため`]] },
  wheel: { text: `車輪：メソポタミアでは${bce(M.WHEEL)}ごろまでに、陶器づくりと荷車に使われていた。`, facts: () => [] },
  stele: { text: "ハンムラビの石碑：上のほうで、王が正義の神シャマシュの前に立つ。法はその下にきざまれている。", facts: () => [['laws', `about ${M.HAMMURABI.laws}`], ['found', `${M.HAMMURABI.found}、イランのスーサで`]] },
  law: { text: "法が読まれるようす。", facts: s => { const L = M.lawNow(s.c); return [[`law ${L.n}`, L.text]]; } },
};
