// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => Math.round(x).toLocaleString('en-US'), f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = (X, dx = 0) => ({ target: [X + dx, 0, 1.4], az: 0, el: 52, dist: 88 });
const nm = M.nm, C = M.COMP, val = M.val, at = M.at;
const dbl = c => M.RNI[c] > 0 ? `${Math.round(M.double70(M.RNI[c]))} years` : "倍増しない";
const D = Object.fromEntries(M.DENSITY.map(d => [d.key, d.v]));
const TOWN_OVER = M.TOWN.services.map(s => [s.name, M.overAt(s.cap)]);
const UAE = C['United Arab Emirates'];

export const PAGES = [
  {
    kicker: "第2章", title: "人口と移住", sub: "人々はどこに住み、どう増え、なぜ移動するのか",
    body: `
      <p class="lede">${M.WORLD.year}年、地球上には約${M.WORLD.pop}十億人が暮らしていた（国連）。分布は極めて不均等で、3分の1はインドと中国の2国だけに住む一方、砂漠、氷、森林の広大な地域にはほとんど誰もいない。そして約${M.WORLD.migrants}百万人、つまり人類の${M.WORLD.migShare}%が、生まれた国とは別の国に暮らしている（UN DESA、${M.WORLD.migYear}）。</p>
      <p>この単元は3つの問いを立てる。<b>人はどこに住み、それはなぜか。</b>自然的要因と人文的要因がその分布を説明し、密度の測り方が違えば、見えてくる圧力も違う。<b>人口はどう変わるのか。</b>出生、死亡、移動が、人口の規模と年齢・性別の構成を変える。人口転換のようなモデルが長期の型を描き、政府はそれを誘導しようとする。<b>人はなぜ移動し、どんな影響があるのか。</b>プッシュ要因とプル要因、強制的な移動と自発的な移動、そして移動によって行き来する送金、労働力、思想。</p>
      <p>図は起伏としての世界である。各国のタイルが人口密度（対数目盛）に応じてせり上がり、${blue('blue')}。インドと中国は${red('red')}。移民はメキシコからアメリカへの${red('red')}の弧を歩く。これは世界最大の移民の回廊で、メキシコ生まれの約${M.CORRIDOR.n}百万人近くがアメリカに住んでいる（IOM）。</p>
      <table class="data">
        <tr><th>トピック</th><th></th></tr>
        <tr><td>2.1</td><td>人口分布</td></tr>
        <tr><td>2.2</td><td>人口分布がもたらす結果</td></tr>
        <tr><td>2.3</td><td>人口構成</td></tr>
        <tr><td>2.4</td><td>人口動態</td></tr>
        <tr><td>2.5</td><td>人口転換モデル</td></tr>
        <tr><td>2.6</td><td>マルサスの理論</td></tr>
        <tr><td>2.7</td><td>人口政策</td></tr>
        <tr><td>2.8</td><td>女性と人口の変化</td></tr>
        <tr><td>2.9</td><td>人口の高齢化</td></tr>
        <tr><td>2.10</td><td>人口移動の原因</td></tr>
        <tr><td>2.11</td><td>強制的な移動と自発的な移動</td></tr>
        <tr><td>2.12</td><td>人口移動の影響</td></tr>
      </table>
      <p>単元2は、AP試験の約12～17%を占める。</p>`,
    cam: { target: [ST.cover + 0.5, 0, 1.4], az: 0, el: 50, dist: 88 }, lit: 'giants', look: {}, scene: 'cover',
    fig: "起伏としての世界の人口",
  },
  {
    kicker: '2.1', title: "人口分布", sub: "人々の住む場所と、混み具合を測る3つの方法",
    body: `
      <p class="lede">人は、土地、水、気候が食べさせてくれる場所や、歴史、仕事、政府が引き寄せた場所に集まる。同じ国でも、どの密度を測るかによって、空いているようにも混んでいるようにも見える。</p>
      <p><b>自然的要因。</b>気候（寒すぎる、乾きすぎる、湿りすぎる）、地形（高い山、急な斜面）、水が、何千年にもわたって農業ができた場所を決めてきた。人の大半は、中緯度の低くて肥沃な平野や河川の流域と、海岸の近くに住む。中国東部、ガンジス川流域、ジャワ島、ヨーロッパ、ナイル川などだ。砂漠、極地、高山、深い熱帯林には、人はまばらにしかいない。</p>
      <p><b>人文的要因。</b>経済（仕事、港、工業）、政治（首都、国境、政府による移住）、歴史（古くからの農業の中心地、植民地の港湾都市）の力が、人をさらに集める。今日、世界の半数以上が都市に住んでいる。</p>
      <p><b>3つの密度。</b><b>算術的密度</b>は、総面積あたりの人口である。バングラデシュは1km²あたり${n(M.DENS.Bangladesh)}人、カナダは${n(M.DENS.Canada)}人（${M.YEAR}、国連）。計算は簡単だが、人が実際にどこにいるかは見えない。<b>生理的密度</b>は、<i>耕地</i>あたりの人口で、数字が高ければ食料を育てられる土地への負担が大きい。<b>農業的密度</b>は、耕地あたりの<i>農民</i>の数で、高ければたいてい小さな農場と少ない機械を意味し、経済の発展が遅れていることを示す。豊かな国は、広い土地に農民が少ない。</p>
      <table class="data">
        <tr><th>エジプト、${M.YEAR}</th><th>1km²あたり</th><th>対象</th></tr>
        ${M.DENSITY.map(d => `<tr><td>${d.name.toLowerCase()}</td><td>${n(d.v)}</td><td>${d.of}</td></tr>`).join('')}
      </table>
      <p>（UN WPP、FAO、ILO。エジプトの国土は約${n(Math.round(M.EGYPT.land / 1000) * 1000)} km²で、そのうち${M.EGYPT.arable.toFixed(1)}%が耕地。約${f1(M.EGYPT.farmers / 1e6)}百万人が農業で働く。）</p>
      <p>エジプトの算術的密度は控えめに見える。しかし${f1(M.EGYPT.pop / 1e6)}百万人のほぼすべてが、ナイル川流域とデルタの帯状の土地に住み、通常の推計ではそのうち約${M.NILE_SHARE}%がそこにいるため、生理的密度は算術的密度の${Math.round(D.phys / D.arith)}倍になる。生理的密度が高い国は、食料を輸入するか、同じ畑をより集約的に耕すことがある。</p>
      <p>図：エジプトのタイルで、流域とデルタが${red('red')}、その上に人々が立つ。3つの密度を同じ尺度の棒で示す。算術的密度（紙色）、農業的密度（${blue('blue')}）、生理的密度（${red('red')}）。</p>`,
    cam: { target: [ST.dist - 0.4, 1.4, 0.6], az: 0, el: 30, dist: 48 }, lit: 'phys', look: {}, scene: 'dist',
    fig: "エジプトの3つの密度",
  },
  {
    kicker: '2.2', title: "人口分布がもたらす結果", sub: "環境収容力と公共サービスへの負担",
    body: `
      <p class="lede">人がどこに、どれだけいるかは、政治、経済、社会の生活を形づくる。ある場所が養える人数は、技術と豊かさの水準が一定なら限りがあり、それを超えると土地、水、公共サービスに負担がかかる。</p>
      <p><b>環境収容力</b>は、ある地域が荒らされずに支えられる人数である。固定されたものではない。灌漑、肥料、貿易、新しいインフラは引き上げ、土壌侵食、干ばつ、地下水位の低下は引き下げる。人口が環境収容力を超えると、単に数が多いというのではなく、資源に対する<b>過剰人口</b>になる。サヘルの牧畜民は1km²あたり数人でもそれを超えうるが、1km²あたり数百人のオランダは、必要なものを貿易で得るので超えない。</p>
      <p><b>政治。</b>人口で選ばれる議会では、人口の多い地域がより多くの議席を得る。人口がまばらな辺境は統治も防衛も難しく、国によっては人をそこへ移す（インドネシアのトランスミグラシ計画は、混み合ったジャワ島から外島へ数百万人を移した）。<b>経済。</b>人口の多い場所は労働者と市場を供給し、まばらな場所は投資を呼び込むのに苦労する。<b>社会。</b>ラゴスやダッカのような急成長する都市は、住宅、学校、診療所、交通、水の整備が追いつかず、不法居住地がその隙間を埋める。人が減る場所では逆に、子どもの少ない日本の村が学校を閉じ、診療所や商店もあとに続く。</p>
      <p>図はモデル都市（仮想）で、${M.TOWN.p0}千人から毎年${100 * M.TOWN.r}%ずつ成長する。各サービスの容量は決まっていて（${blue('blue')}）、需要は一つずつそれを超えていく。</p>
      <table class="data">
        <tr><th>サービス</th><th>収容人数</th><th>満杯になるまで</th></tr>
        ${M.TOWN.services.map((s, i) => `<tr><td>${s.name.toLowerCase()}</td><td>${s.cap}千人</td><td>${f1(TOWN_OVER[i][1])}年</td></tr>`).join('')}
      </table>
      <p>年${100 * M.TOWN.r}%では、都市は約${Math.round(M.double70(100 * M.TOWN.r))}年で倍になるので、今日のために作られたサービスは、それ自体も拡大しない限り、一世代のうちに満杯になる。各メーターの${red('red')}は、容量では満たせない需要で、混み合った教室、順番待ち、給水制限として現れる。</p>`,
    cam: { target: [ST.cap - 1.0, 2.0, 1.0], az: 0, el: 16, dist: 54 }, lit: 'townpop', look: {}, scene: 'cap',
    fig: "サービスを超えて成長する都市",
  },
  {
    kicker: '2.3', title: "人口構成", sub: "ピラミッド、性比、従属人口",
    body: `
      <p class="lede">人口ピラミッドは、人口の年齢と性別の構成を示す。5歳階級ごとに1本の棒があり、男性は左、女性は右に並ぶ。その形は過去の出生、死亡、移動を記録し、将来を予測する。</p>
      <p><b>拡大型</b>のピラミッドは、底辺が広く、出生率の高い急成長の人口のものだ。ニジェールでは人の${Math.round(C.Niger.youngShare)}%が15歳未満である。<b>停止型</b>（またはそれに近い）のピラミッドは、高齢まで各階級がほぼ同じ幅である。アメリカがそうだ。<b>縮小型</b>のピラミッドは、底辺が中ほどより狭く、出生が少なく、移民がなければ縮小する人口の特徴で、日本がそうだ。</p>
      <p>同じ年に生まれた集団（コーホート）は、膨らみとして現れる。アメリカの<b>ベビーブーム</b>（1946～1964年生まれ）は、${M.YEAR}年に約60～77歳の広い階級で、その子どもたちが30代に第二の膨らみをつくる。日本の2つの膨らみは、戦後自らのブーム（70代）と、団塊世代の子ども（50歳前後）である。戦争、飢饉、政策は、切れ込みを残す。</p>
      <p><b>性比</b>は、女性100人あたりの男性の数である。女児100人に対して男児は約105人生まれるが、女性のほうが長生きするので、高い年齢の階級は女性に偏る（日本には85歳以上の女性が${n(M.PYR.Japan.female[17])}千人、男性が${n(M.PYR.Japan.male[17])}千人いる）。性別選択的な中絶は、出生時の比を偏らせ（中国、インド）、男性の出稼ぎは、受け入れ先の比を偏らせる（2.12参照）。</p>
      <p><b>従属人口指数</b>は、通常は若すぎるか高齢すぎて働けない人（0～14歳と65歳以上）を、働く年齢（15～64歳）の人と比べたもので、100人あたりで表す。（年少人口＋老年人口）÷生産年齢人口×100である。</p>
      <table class="data">
        <tr><th>${M.YEAR}</th><th>15歳未満</th><th>年少従属人口指数</th><th>老年従属人口指数</th><th>合計</th><th>性比</th></tr>
        ${M.PYRS.map(p => `<tr><td>${p.name}</td><td>${Math.round(C[p.c].youngShare)}%</td><td>${Math.round(C[p.c].ydr)}</td><td>${Math.round(C[p.c].odr)}</td><td>${Math.round(C[p.c].dr)}</td><td>${Math.round(C[p.c].sexRatio)}</td></tr>`).join('')}
      </table>
      <p>（UN WPP 2024。）ニジェールの被扶養者はほぼ子どもで、日本の被扶養者は大半が高齢者であり、どちらも指数が高い。若い人口には<b>人口モメンタム</b>がある。出生率が明日に置換水準まで下がっても、数の多い若いコーホートが親になるにつれ、出生数は何十年も高いままになる。</p>
      <p>図：各国の棒は、その国自身の人口に占める割合で、15歳未満が${red('red')}、65歳以上が${blue('blue')}。カーソルは階級を一つずつのぼる。</p>`,
    cam: { target: [ST.comp + 0.4, 2.3, 0], az: 0, el: 6, dist: 58 }, lit: 'niger', look: {}, scene: 'comp',
    fig: "3つの人口ピラミッド",
  },
  {
    kicker: '2.4', title: "人口動態", sub: "出生率、死亡率、増加と倍増",
    body: `
      <p class="lede">人口は、出生、死亡、移動によって変わる。人口統計学者はそれぞれを率で測るので、規模の違う国どうしを比べられる。</p>
      <p><b>粗出生率</b>（CBR）は、1年間の人口1,000人あたりの出生数で、<b>粗死亡率</b>（CDR）は、1年間の人口1,000人あたりの死亡数である。その差を10で割ったものが<b>自然増加率</b>（RNI）で、パーセントで表す。移動を除くので「自然」という。RNI = (CBR − CDR) ÷ 10。RNIが一定なら、人口は約70 ÷ RNI年で倍になる（<b>70の法則</b>）。</p>
      <p><b>合計特殊出生率</b>（TFR）は、現在の率が続くとして、女性が生涯に産む子どもの平均数である。子どもがほとんど亡くならないところでは、約2.1が<b>人口置換水準</b>になる。<b>乳児死亡率</b>（IMR）は、出生1,000人あたりの1歳未満の死亡数で、医療、栄養、衛生を敏感に映す指標である。若い人口では、低いCDRが高い乳児死亡率を隠すことがあり、高齢で健康な人口では、高いCDRが現れる（日本のCDRはニジェールを上回る）。</p>
      <table class="data">
        <tr><th>${M.YEAR}</th><th>CBR</th><th>CDR</th><th>RNI</th><th>倍増まで</th><th>TFR</th><th>IMR</th></tr>
        ${M.FEATURE.map(c => `<tr><td>${nm(c)}</td><td>${f1(M.CBR[c])}</td><td>${f1(M.CDR[c])}</td><td>${f2(M.RNI[c])}%</td><td>${dbl(c)}</td><td>${f2(M.TFR[c])}</td><td>${f1(M.IMR[c])}</td></tr>`).join('')}
        <tr><td>世界</td><td>${M.WORLD_RATES.cbr}</td><td>${M.WORLD_RATES.cdr}</td><td>${f2(M.rni(M.WORLD_RATES.cbr, M.WORLD_RATES.cdr))}%</td><td>${Math.round(M.double70(M.rni(M.WORLD_RATES.cbr, M.WORLD_RATES.cdr)))}年</td><td>${M.WORLD_RATES.tfr}</td><td>${M.WORLD_RATES.imr}</td></tr>
      </table>
      <p>（UN WPP 2024、乳児死亡率はUN IGME。RNIは丸める前の率から算出。）出生時の<b>平均寿命</b>は、現在の死亡率が続くとして新生児が生きる平均年数で、全体像を補う。</p>
      <p>地図にはその型が表れる。自然増加はサハラ以南のアフリカと、南アジア・西アジアの一部で最も高い。ヨーロッパの大半、日本、韓国、そして今や中国は<b>自然減少</b>で、死亡が出生を上回る。自然減少でも移民が来れば人口は増えうる。アメリカとカナダは、おもに移民で増えている。</p>
      <p>図：${red('red')}は自然増加、${blue('blue')}は自然減少で、各国のタイルがその率に応じてせり上がる。5か国が順にせり上がる。</p>`,
    cam: MAP(ST.dyn), lit: 'increase', look: {}, scene: 'dyn',
    fig: "国ごとの自然増加",
  },
  {
    kicker: '2.5', title: "人口転換モデル", sub: "まず死亡が減り、出生が続く",
    body: `
      <p class="lede">人口転換モデル（DTM）は、国が工業化・都市化するにつれ、出生率と死亡率が、したがって増加が、どう変わるかを描く。ヨーロッパと北アメリカの歴史から導かれた。</p>
      <table class="data">
        <tr><th>段階</th><th>出生率</th><th>死亡率</th><th>増加</th><th>理由</th></tr>
        <tr><td>1 · ${M.STAGES[0].name.toLowerCase()}</td><td>高い</td><td>高く、変動する</td><td>緩やか</td><td>飢饉、病気。今日の国にはない</td></tr>
        <tr><td>2 · ${M.STAGES[1].name.toLowerCase()}</td><td>高い</td><td>急に下がる</td><td>急速</td><td>食料供給、きれいな水、衛生、ワクチン</td></tr>
        <tr><td>3 · ${M.STAGES[2].name.toLowerCase()}</td><td>下がる</td><td>低い</td><td>鈍る</td><td>都市、就学、働く女性、避妊。子どもは稼ぐより費用がかかる</td></tr>
        <tr><td>4 · ${M.STAGES[3].name.toLowerCase()}</td><td>低い</td><td>低い</td><td>ほぼゼロ</td><td>選択による小さな家族</td></tr>
        <tr><td>5 · ${M.STAGES[4].name.toLowerCase()}</td><td>きわめて低い</td><td>上昇</td><td>マイナス</td><td>高齢化する人口。死亡が出生を上回る</td></tr>
      </table>
      <p>実在の国を、${M.YEAR}の率で見ると、${M.DTM_REAL.map(q => `${nm(q.c)}（CBR ${f1(M.CBR[q.c])}、CDR ${f1(M.CDR[q.c])}）`).join('; ')}。ニジェールは段階2の後半か段階3の初め、インドは段階3、アメリカは段階4、日本は段階5にある。</p>
      <p><b>モデルの限界。</b>このモデルは、すべての国が工業化に導かれてヨーロッパの道をたどると仮定するが、多くの国の死亡率は、経済成長ではなく外から入った医療によって数十年で下がり、段階2や3で足踏みした国もある。移動も無視している。政府の政策はそれを速めることがあり（中国）、文化や宗教は遅らせることがある。段階5は後から加えられたもので、いまも議論がある。終着点は予測せず、各段階がどれだけ続くかも示さない。</p>
      <p><b>疫学的転換</b>（アブデル・オムラン、1971年）はその対をなす。段階ごとに死因が変わる。段階1は疫病と飢饉（黒死病）、段階2は後退する感染症の大流行（きれいな水でコレラが減る）、段階3は変性疾患と人為的な病気（心臓病、がん）、段階4は遅延した変性疾患（医療がそれを高い年齢へ押しやる）、そして段階5になりうる感染症・寄生虫病の再興（抗生物質への耐性、HIV/AIDS、COVID-19）である。</p>
      <p>図はモデル国（仮想の曲線）で、墨色の出生率と濃い色の死亡率、その間の${red('red')}の自然増加、そして段階2と3で増え、4で横ばいになり、5で減る${blue('blue')}の人口を示す。4つの実在の国が、出生率を上に、死亡率を下にして、それぞれの段階に立つ。</p>`,
    cam: { target: [ST.dtm, -0.2, 0], az: 0, el: 4, dist: 44 }, lit: 'gap', look: {}, scene: 'dtm',
    fig: "人口転換",
  },
  {
    kicker: '2.6', title: "マルサスの理論", sub: "人は食料を追い越すのか",
    body: `
      <p class="lede">${M.MALTHUS.essay}年、イギリスの経済学者トマス・マルサスは『<i>人口の原理に関する一試論</i>』で、人口は抑えなければ幾何級数的に増えるが、食料は算術級数的にしか増えないため、人は常に食料の供給に押し迫られると論じた。</p>
      <p>人口は${M.MALTHUS.period}年ごとに倍になりうる。1、2、4、8、16。食料は、よくても各期間に同じ量が加わるだけだ。1、2、3、4、5。${M.MALTHUS.n}期間後には、${M.mPop(M.MALTHUS.n)}倍の人が${M.mFood(M.MALTHUS.n)}倍の食料を分け合うことになる。人口は、死亡を増やす<b>積極的妨げ</b>（飢饉、病気、戦争）か、出生を減らす<b>予防的妨げ</b>（マルサスの言う「道徳的抑制」：晩婚と禁欲）によって抑えられる。</p>
      <p><b>新マルサス主義者</b>は、20世紀にこの議論を復活させ、資源の枯渇と環境を加えた。ポール・エーリックの『<i>人口爆弾</i>』（1968年）は1970年代の大飢饉を予言し、ローマクラブの『<i>成長の限界</i>』（1972年）は、資源の消費による崩壊をモデル化した。</p>
      <p><b>批判。</b>デンマークの経済学者エスター・ボズラップ（1965年）は逆を論じた。人口の圧力が農民を集約化へ向かわせ、新しい道具、灌漑、年に何度もの収穫によって、増加が食料の生産を増やしうるというのだ。ジュリアン・サイモンは人間の創意を「究極の資源」と呼んだ。マルクス主義の批判者は、飢えの原因は人数ではなく貧困と不平等な分配だと論じた。そしてマルサスは、農業革命、貿易、避妊がその比率を断ち切ることを予見できなかった。</p>
      <table class="data">
        <tr><th>世界</th><th>${M.REAL.from}</th><th>${M.REAL.to}</th><th>指数（${M.REAL.from} = 100）</th></tr>
        <tr><td>人口（十億人）</td><td>${f2(M.POP_W[0][1])}</td><td>${f2(val(M.POP_W, M.REAL.to))}</td><td>${Math.round(M.popIdx(M.REAL.to))}</td></tr>
        <tr><td>穀物生産（百万t）</td><td>${n(M.CEREAL[0][1])}</td><td>${n(val(M.CEREAL, M.REAL.to))}</td><td>${Math.round(M.cerIdx(M.REAL.to))}</td></tr>
        <tr><td>1人あたり穀物（kg）</td><td>${Math.round(1000 * M.perHead(M.REAL.from))}</td><td>${Math.round(1000 * M.perHead(M.REAL.to))}</td><td>${Math.round(100 * M.perHead(M.REAL.to) / M.perHead(M.REAL.from))}</td></tr>
      </table>
      <p>（UN WPP、FAO。）1961年以降、食料は人口を上回って増えた。何よりも緑の革命の種子、肥料、灌漑のおかげである。飢えは残るが、その多くは、貧困、紛争、不十分な分配が食料を人に届けない場所で、批判者の主張を支える。新マルサス主義者は、その成果は化石燃料、低下する地下水位、長くはもたないかもしれない土壌に頼っていると答える。</p>
      <p>図：左はマルサスのモデルで、${red('red')}の人と${blue('blue')}の食料、影をつけた差は、彼の言う妨げが取り除く人々。右は、実際に起きたこと。</p>`,
    cam: { target: [ST.malthus - 0.3, 2.5, 0], az: 0, el: 6, dist: 54 }, lit: 'model', look: {}, scene: 'malthus',
    fig: "マルサスと実際に起きたこと",
  },
  {
    kicker: '2.7', title: "人口政策", sub: "政府は出生と流入を誘導しようとする",
    body: `
      <p class="lede">政府は、国民が産む子どもの数と、国に入れる人を変えようとする。結果は、計画より小さく、遅く、あるいは違うものになることが多い。</p>
      <p><b>出生抑制策</b>は、出生率を下げようとする。家族計画プログラム、避妊へのアクセス、教育キャンペーン、極端な場合は強制である。<b>出生促進策</b>は、それを上げようとする。子ども1人ごとの給付金、有給の育児休業、保育、税の優遇、住宅、ときには避妊や中絶の制限もある。<b>移民</b>政策は、誰が入国して滞在できるかを決める。出身国別の割当、技能へのポイント、家族の呼び寄せ、ゲストワーカー制度、難民の再定住などである。</p>
      <table class="data">
        <tr><th></th><th>年</th><th>政策</th></tr>
        ${M.POLICIES.map(p => `<tr><td>${nm(p.c)}</td><td>${p.y}</td><td>${p.kind === 'anti' ? 'antinatalist' : p.kind === 'pro' ? 'pronatalist' : 'immigration'}: ${p.what}</td></tr>`).join('')}
      </table>
      <p><b>中国の一人っ子政策</b>（${M.CHINA.one}～2015年）は、都市部のほとんどの夫婦を子ども1人に制限し、罰金、圧力、強制的な中絶や不妊手術で実施された。農村では、第一子が女の子なら第二子が認められることが多かった。しかし中国の出生率は、それ以前の「晩く、長く、少なく」運動のもとで、1970年の女性1人あたり${f2(val(M.CHINA_TFR, 1970))}人から1980年の${f2(val(M.CHINA_TFR, 1980))}人に、すでに下がっていた。その結果には、（性別選択的な中絶による）男児に偏った性比、急速な高齢化、「4-2-1」家族（祖父母4人、親2人、子ども1人）がある。制限は${M.CHINA.two}年に2人に、${M.CHINA.three}年に3人に引き上げられたが、出生率は下がり続け、${M.YEAR}年には${f2(val(M.CHINA_TFR, M.YEAR))}になった（UN WPP）。</p>
      <p><b>出生促進策</b>は、たいてい出生率をわずかに上げただけだった。韓国は2006年から多額を費やしたが、そのTFRは${M.YEAR}年に${M.TFR['South Korea']}で、世界で最も低かった。ルーマニアの1966年の中絶禁止は、1年だけ出生を倍にしたが、その後多くの女性が違法な中絶に頼り、妊産婦の死亡が増えた。フランスの昔からの家族政策は、出生率をヨーロッパで最高水準に保ったとされる。</p>
      <p>図：地図のピンはそれぞれの年にせり上がり、${red('red')}は出生抑制策、${blue('blue')}は出生促進策、濃い色は移民法である。中国は一人っ子の年にせり上がり、その後ろに、1950～${M.YEAR}年の中国の合計特殊出生率がある。</p>`,
    cam: { target: [ST.policy, 1.4, -3.2], az: 0, el: 46, dist: 98 }, lit: 'chinatfr', look: {}, scene: 'policy',
    fig: "人口政策",
  },
  {
    kicker: '2.8', title: "女性と人口の変化", sub: "就学、仕事、小さな家族",
    body: `
      <p class="lede">女性が教育、有給の仕事、医療を得て、法的・社会的な地位が上がると、結婚が遅くなり、産む子どもが減る傾向がある。女性の役割の変化は、出生率の低下を支える最も強い力の一つである。</p>
      <p><b>教育。</b>学校に通い続ける女子は、結婚も出産も遅くなり、避妊や子どもの健康についてよく知り、より多く稼げるので、仕事から離れる時間の費用が上がる。<b>仕事。</b>家の外での有給の仕事は、女性に収入と、出産を遅らせ抑える理由を与える。<b>健康と避妊。</b>乳児死亡率が下がれば、望む数の子どもを育てるのに必要な出産が減る。家族計画へのアクセスは、女性が選べるようにする。<b>権利。</b>婚姻年齢、財産、相続に関する法律も、女性の選択を変える。</p>
      <p>${M.SCATTER.length}か国を通して、25歳以上の女性の就学年数が長いほど、女性が産む子どもは少ない。相関はr = ${f2(M.CORR)}である（UNDP、UN WPP、${M.YEAR}）。</p>
      <table class="data">
        <tr><th></th><th>${M.PATHS.Bangladesh[0][0]}</th><th>${M.YEAR}</th></tr>
        ${Object.entries(M.PATHS).map(([c, P]) => `<tr><td>${c}：女性の就学（年）</td><td>${P[0][1]}</td><td>${P[P.length - 1][1]}</td></tr><tr><td>${c}：女性1人あたり子ども</td><td>${P[0][2]}</td><td>${P[P.length - 1][2]}</td></tr>`).join('')}
      </table>
      <p><b>バングラデシュ</b>は、1990年にはまだ農村が多く貧しかったが、女子の就学（中等学校に通う女子への奨学金を含む）、村に避妊を届けた地域の保健員、縫製業での女性の仕事によって、出生率を半分に減らした。<b>イラン</b>は女性の教育と国の家族計画プログラムを進め、その出生率はほとんどどの国よりも速く下がった。インドでは、女性の識字率で長く全国のはるか先を行く<b>ケーララ</b>州が、インド全体より数十年早く置換水準の出生率に達した。</p>
      <p>相関は原因の証明ではない。豊かで都市化した国は、就学が多く出生も少なく、子どもの死亡率の低下はどちらも助ける。しかし女性への就学は、強制なしにどこでも低い出生率に結びつく、数少ない政策の一つである。</p>
      <p>図：すべての国が濃い点で示される。${red('red')}はバングラデシュの軌跡、${blue('blue')}はイランの軌跡で、${M.WOMEN.from}～${M.YEAR}年に、下へ、右へと動く。</p>`,
    cam: { target: [ST.women - 0.4, 0.1, 0], az: 0, el: 4, dist: 36 }, lit: 'bangladesh', look: {}, scene: 'women',
    fig: "女性の就学と出生率",
  },
  {
    kicker: '2.9', title: "人口の高齢化", sub: "高齢者1人を支える働き手が減る",
    body: `
      <p class="lede">出生率が低いままで人が長生きすると、人口は高齢化する。高齢者の割合が上がり、働き手の割合が下がる。高齢化は、国が何に支出し、誰が働き、どう年金を支払うかを変える。</p>
      <table class="data">
        <tr><th>65歳以上</th><th>1950</th><th>${M.YEAR}</th></tr>
        ${M.AGING.map(c => `<tr><td>${nm(c)}</td><td>${f1(val(M.OLD[c], 1950))}%</td><td>${f1(val(M.OLD[c], M.YEAR))}%</td></tr>`).join('')}
      </table>
      <p>（UN WPP 2024。）日本では、1950年には65歳以上1人に対して15～64歳が${f1(val(M.WORKERS.Japan, 1950))}人いたが、${M.YEAR}年には${f1(val(M.WORKERS.Japan, M.YEAR))}人になった。若くて急成長するナイジェリアは、ほとんど変わっていない。</p>
      <p><b>結果。</b><b>老年従属人口指数</b>が上がると、年金受給者1人あたりの納税者が減り、政府は税や定年を引き上げるか、給付を削る。医療と長期介護は拡大し、学校は閉じ、労働力不足が現れる。高齢の人口は、違う優先事項に投票するかもしれない。若者が去った農村は最も速く高齢化する。日本には数百万戸の空き家（<i>akiya</i>）があり、イタリアの一部の村は、住民を呼ぶために象徴的な1ユーロで家を売っている。</p>
      <p><b>対応策。</b>生産年齢の人の<b>移民</b>（カナダとドイツは多く受け入れ、日本は外国人労働者の制度をゆっくり開いてきた）、<b>出生促進</b>策（2.7）、高齢者がより長く働くこと、そして日本の工場や高齢者介護のロボットのような<b>自動化</b>である。女性のほうが男性より長生きするので、最も高い年齢は女性が多く、その世話の負担もおもに女性にかかる。</p>
      <p>図：65歳以上の割合で、${red('red')}は日本、${blue('blue')}はイタリア、濃い色はアメリカ、墨色は中国、淡い色はナイジェリア。そして、年ごとに、高齢者${red('red')}人を支える日本の生産年齢の人々が立つ。</p>`,
    cam: { target: [ST.aging - 1.4, 0.9, 0], az: 0, el: 8, dist: 54 }, lit: 'old0', look: {}, scene: 'aging',
    fig: "人口の高齢化",
  },
  {
    kicker: '2.10', title: "人口移動の原因", sub: "プッシュ、プル、距離、そのあいだにあるもの",
    body: `
      <p class="lede">移動は、新しい場所への永続的または長期の移住である。人は、ある場所から押し出し、別の場所へ引きつける条件によって動き、その間にある障害と比べて考える。</p>
      <p><b>プッシュ要因とプル要因</b>は、経済（仕事、賃金、土地）、社会（教育、家族、差別）、政治（戦争、迫害、自由）、環境（干ばつ、洪水、気候、快適な気候）、文化（宗教、言語）にわたる。同じ要因が、ある場所からは押し出し、別の場所へは引きつけることがある。低い賃金は押し出し、高い賃金は引きつける。自発的な移動の大半は、経済的な要因によって動く。</p>
      <p><b>介在障害</b>は、出発地と目的地のあいだの障壁である。距離とその費用、山や海、国境と入国管理の法律、言語などだ。<b>介在機会</b>は、道中で見つかる機会で、たとえば目的地の手前の都市での仕事が、そこで移動を止める（エヴェレット・リー、1966年。サミュエル・スタウファー、1940年）。<b>距離減衰</b>：場所が遠いほど、たどり着く移民は少なくなる。</p>
      <p><b>ラヴェンスタインの移動の法則</b>（E. G. ラヴェンスタイン、1885年と1889年）は、イギリスの国勢調査のデータに基づき、今も移動の多くを説明している。</p>
      <table class="data">${M.RAVENSTEIN.map((r, i) => `<tr><td>${i + 1}</td><td>${r}</td></tr>`).join('')}</table>
      <p>（女性が主に国内で、男性が国外で移動するというのはラヴェンスタインの頃のイギリスのことで、今日では女性は国際移民の約半数である。）</p>
      <p><b>ゼリンスキーの移動転換</b>（ウィルバー・ゼリンスキー、1971年）は、移動の種類を人口転換の段階に結びつける。</p>
      <table class="data">${M.ZELINSKY.map((z, i) => `<tr><td>段階${i + 1}</td><td>${z}</td></tr>`).join('')}</table>
      <p>図はモデル地域（仮想）で、${red('red')}のプッシュ要因が村から${M.MOVERS.length}の移民を押し出し、${blue('blue')}のプル要因が彼らを都市へ引きつける。${M.MOVE_COUNT[0]}は近くの市場町で止まり、${M.MOVE_COUNT[1]}は地方都市（介在機会）で止まり、大都市へ向かって尾根（介在障害）を越えるのは${M.MOVE_COUNT[2]}だけである。距離減衰であり、段階を踏む移動である。</p>`,
    cam: { target: [ST.causes, 0.4, 0.6], az: 0, el: 42, dist: 56 }, lit: 'migrants', look: {}, scene: 'causes',
    fig: "プッシュ、プル、そのあいだの尾根",
  },
  {
    kicker: '2.11', title: "強制的な移動と自発的な移動", sub: "難民、国内避難民、そして自分の意思でする多くの移動",
    body: `
      <p class="lede">暴力、迫害、災害によって動かされる移動は<b>強制的</b>で、自分の意思で動くのは<b>自発的</b>であり、たいていは経済的な機会のためだ。実際の移動の大半はその間にあり、圧力のもとでの選択である。</p>
      <p><b>強制的な移動。</b><b>難民</b>は、迫害、戦争、暴力への十分に根拠のある恐れから国境を越えた人である（1951年の難民条約）。<b>庇護申請者</b>は、その保護を求め、判断を待っている人である。<b>国内避難民</b>（IDP）は家を逃れたが、まだ自国の中にいるため、国際法上の地位がない。約12.5百万人のアフリカ人をアメリカ大陸に運んだ大西洋奴隷貿易は、歴史上最大の強制的な移動だった。${M.DISPLACED.year}年までに、${M.DISPLACED.total}百万人以上が強制的に移動させられた（UNHCR）。</p>
      <table class="data">
        <tr><th>${M.DISPLACED.year}年末</th><th>百万人</th></tr>
        <tr><td>難民の出身国</td><td>${M.REF_TOP.slice(0, 5).map(([c, v]) => `${nm(c)} ${v}`).join(' · ')}</td></tr>
        <tr><td>難民の受け入れ国</td><td>${M.HOST_TOP.slice(0, 5).map(([c, v]) => `${nm(c)} ${v}`).join(' · ')}</td></tr>
        <tr><td>IDPのいる国</td><td>${M.IDP_TOP.slice(0, 5).map(([c, v]) => `${nm(c)} ${v}`).join(' · ')}</td></tr>
      </table>
      <p>（UNHCR。UNHCRの任務の対象となる難民。国外のベネズエラ人は、保護を必要とするその他の人々として、多くが別に数えられる。）難民の大半は<b>隣国</b>にとどまり、それはしばしば貧しい国だ。イランとパキスタンのアフガニスタン人、トルコのシリア人、ウガンダの南スーダン人、チャドのスーダン人などである。</p>
      <p><b>自発的な移動</b>には多くの形がある。<b>国内</b>移動は国の中にとどまり、とくに<b>農村から都市への</b>移動（中国の沿岸の都市に向かう数億人の農村出身の移民）と、地域間の移動（1910～1970年に約六百万人のアフリカ系アメリカ人が農村の南部から北部・西部の都市へ移った大移動）がある。<b>国際</b>移動は国境を越える。<b>連鎖移動</b>は、先に行った親類や隣人のあとを追う。<b>段階移動</b>は、村から町、町から都市へと段階を踏む。<b>ゲストワーカー</b>は、決まった期間だけ招かれる（1942～1964年のアメリカとメキシコのブラセロ計画、1961年の西ドイツとトルコの協定）。<b>トランスナショナルな移民</b>は、二つの国に同時に暮らし、送金して結びつきを保つ。<b>移牧</b>は、牧畜民が家畜とともに牧草地のあいだを季節的に移動することである。</p>
      <p>図：${red('red')}は難民の出身国、${blue('blue')}は受け入れ国で、それぞれ人数に応じてせり上がる（${M.REF_MIN * 1000}千人以上の国）。そのあいだの主な経路と、国内避難民を示す濃い柱もある。</p>`,
    cam: MAP(ST.forced), lit: 'flows', look: {}, scene: 'forced',
    fig: "難民と避難民、2024年",
  },
  {
    kicker: '2.12', title: "移住の影響", sub: "海外送金、頭脳流出、移民労働",
    body: `
      <p class="lede">移動は、人が去る場所と行く場所の両方を、その経済、人口、政治、文化まで含めて変える。</p>
      <p><b>海外送金</b>は、移民が故郷に送るお金である。開発途上国へのお金の流れで最大級のものの一つで、対外援助より大きく、食料、学費、住宅、小さな事業の費用をまかなう。大きく頼る国もある。</p>
      <table class="data">
        <tr><th>受け取った海外送金、GDP比%、2024年</th><th></th></tr>
        ${M.REMIT_TOP.slice(0, 6).map(([c, v]) => `<tr><td>${nm(c)}</td><td>${v}%</td></tr>`).join('')}
      </table>
      <p>（世界銀行。）タジキスタンの移民の大半はロシアで、ネパールの移民は湾岸諸国、マレーシア、インドで、中央アメリカの移民はアメリカで働いている。インドは、ドル建てで最も多くの海外送金を受け取る国である。</p>
      <p><b>頭脳流出</b>は、医師、看護師、技術者のような教育を受け技能をもつ人が移住で失われることで、その養成にお金を出した国に損失を与える。受け入れ国は得をし（<b>頭脳獲得</b>）、技能と資本をもって帰国する移民もいる。</p>
      <p><b>移民労働への依存。</b>湾岸諸国は外国人労働者で動いている。移民はカタールの人口の${M.MIGSHARE.Qatar}%、アラブ首長国連邦の${M.MIGSHARE['United Arab Emirates']}%を占め（UN DESA、2024年）、その大半は南アジア、東南アジア、アフリカ出身の男性で、労働者を雇用主に結びつける<i>カファーラ</i>の身元保証制度のもと、建設業やサービス業で働いている。UAEには女性100人に対して男性が${Math.round(UAE.sexRatio)}人いる（UN WPP、${M.YEAR}年）。そのピラミッドは、20～49歳の男性で膨らんでいる。豊かな国もまた、農作業、介護、医療を移民に頼っている。</p>
      <p><b>その他の影響。</b>出身地は若い成人を失い、子ども、高齢者、女性が残される。目的地は、労働者と納税者を得て、人口が若返ることも多い。移民は<b>民族的な居住地区</b>や街をつくり、食文化、言語、宗教、景観を変え、思想を双方向に広める。移動は緊張ももたらしうる。<b>排外主義</b>や反移民の政治、一部の仕事や住宅をめぐる競争、国境と市民権をめぐる議論である。</p>
      <p>図：${red('red')}は各国が、GDPに占める海外送金の割合に応じてせり上がる（${M.REMIT_MIN}%以上の国）。お金は5つの回廊に沿って故郷に流れる。${blue('blue')}は湾岸諸国が人口に占める移民の割合に応じてせり上がり、そしてUAEのピラミッドでは男性が${blue('blue')}。</p>`,
    cam: MAP(ST.effects), lit: 'remit', look: {}, scene: 'effects',
    fig: "海外送金と移民労働",
  },
];

const D21 = d => () => [["1km²あたり", n(d.v)], ['measures', d.def]];
const pyrFacts = r => () => [["15歳未満", `${Math.round(r.youngShare)}%`], ["65歳以上", `${Math.round(r.oldShare)}%`], ["従属人口指数", `${Math.round(r.dr)}`], ["性比", `女性100人あたり男性${Math.round(r.sexRatio)}人`]];
const feat = s => M.FEATURE[M.featureAt(s.c)];
const svc = sv => s => { const t = M.townT(s.c), p = M.townPop(t); return [['year', f1(t)], ['demand', `${n(p)} thousand`], ['capacity', `${sv.cap} thousand`], ['use', `${Math.round(100 * p / sv.cap)}%`]]; };
const old = (c, i) => s => { const y = M.ageYear(s.c); return [['year', `${Math.floor(y)}`], ["65歳以上", `${f1(M.oldAt(c, y))}%`], ["1950年", `${f1(val(M.OLD[c], 1950))}%`]]; };

export const PLATES = {
  density: { text: "各国のタイルが、陸地1km²あたりの人口密度（UN WPP 2024、2023年）に応じて、対数目盛でせり上がる。密度が10倍のタイルは、10倍の高さではなく、一段だけ高く立つ。", facts: () => [['Bangladesh', `1km²あたり${n(M.DENS.Bangladesh)}人`], ['India', `1km²あたり${n(M.DENS.India)}人`], ['United States', `1km²あたり${n(M.DENS.USA)}人`], ['Canada', `1km²あたり${n(M.DENS.Canada)}人`]] },
  giants: { text: "インドと中国、人口が最も多い2国。国連の推計では、2023年にインドが中国を抜いた。", facts: () => [['India', `${n(M.GIANTS.India)} million`], ['China', `${n(M.GIANTS.China)} million`], ["世界に占める割合", `${Math.round(100 * M.giantShare)}%`]] },
  corridor: { text: "メキシコからアメリカへ。国から国への移民の回廊として世界最大（IOM、World Migration Report 2024）。", facts: () => [["アメリカに住むメキシコ生まれの人々", `${M.CORRIDOR.n}百万人近く`], ["世界の移民", `${M.WORLD.migrants} million（${M.WORLD.migYear}）`]] },
  egypt: { text: "エジプト：陸地は約1百万km²で、そのほとんどが砂漠。ナイル川の水があって初めて農業ができる。", facts: () => [['land', `${n(M.EGYPT.land)} km²`], ['arable', `${M.EGYPT.arable.toFixed(1)}%（${n(M.EGYPT.arableKm)} km²）`], ['people', `${f1(M.EGYPT.pop / 1e6)} million`]] },
  nile: { text: `地図のタイルに手で描いたナイル川流域とデルタ。エジプト人の約${M.NILE_SHARE}%の住まい。そこに立つ人々は、その割合を表す絵であり、人数ではない。`, facts: () => [["カイロ", "デルタの頂点"], ["アスワン", "アスワン・ハイ・ダム、1970年"]] },
  arith: { text: "算術的密度：全土地にわたる全人口。エジプトの大部分が無人であることは見えない。", facts: D21(M.DENSITY[0]) },
  agri: { text: "農業的密度：耕地あたりの農民。狭い土地に農民が多ければ、小規模で労働集約的な農場を意味する。", facts: D21(M.DENSITY[1]) },
  phys: { text: "生理的密度：食料を育てられる土地にわたる全人口。エジプトは世界でも最も高い部類にある。", facts: () => [...D21(M.DENSITY[2])(), ["算術的密度の倍数", `${Math.round(D.phys / D.arith)}`]] },
  townpop: { text: `毎年${100 * M.TOWN.r}%成長するモデル都市（仮想）：約${Math.round(M.double70(100 * M.TOWN.r))}年で倍になる。`, facts: s => { const t = M.townT(s.c); return [['year', f1(t)], ['people', `${n(M.townPop(t))} thousand`]]; } },
  capacity: { text: "各サービスの容量：混み合う前に何人まで対応できるか。都市の環境収容力にあたる。", facts: () => TOWN_OVER.map(([nmx, y], i) => [nmx, `${M.TOWN.services[i].cap}千人、${f1(y)}年後に満杯`]) },
  ...Object.fromEntries(M.TOWN.services.map(sv => [sv.key, { text: `${sv.name}（モデル）：青は満たせる需要、赤は容量を超える需要。`, facts: svc(sv) }])),
  niger: { text: "ニジェール、2023年：拡大型のピラミッド。どの階級も上の階級より広い。出生が多く、若くて人口モメンタムの大きい人口。", facts: pyrFacts(C['Niger']) },
  usa: { text: "アメリカ、2023年：停止型に近いピラミッド。60代と70代のベビーブーム世代と、30代のその子どもたち。", facts: pyrFacts(C['United States']) },
  japan: { text: "日本、2023年：縮小型のピラミッド。底辺が狭く、70代の戦後ブーム世代と、男性よりはるかに多い高齢女性。", facts: pyrFacts(C['Japan']) },
  cursor: { text: "3つのピラミッドを通る5歳階級：それぞれの人口に占める割合。", facts: s => { const k = Math.max(M.pyrLit(s.c), 0); return [['ages', M.BANDS[k]], ...M.PYRS.map(p => [p.name, `${f1(100 * (M.PYR[p.c].male[k] + M.PYR[p.c].female[k]) / C[p.c].tot)}%`])]; } },
  increase: { text: "自然増加、2023年：粗出生率から粗死亡率を引き、10で割ったもの、パーセントで表す（UN WPP）。移動は数えない。", facts: s => { const c = feat(s); return [['country', nm(c)], ['RNI', `${f2(M.RNI[c])}%`], ["倍加時間", dbl(c)]]; } },
  decrease: { text: "自然減少：死亡が出生を上回る。ヨーロッパの大半、日本、韓国、そして2022年からは中国。", facts: () => ['Japan', 'Italy', 'China', 'South Korea'].map(c => [nm(c), `${f2(M.RNI[c])}%`]) },
  featured: { text: "最も速く増える国から、縮小している国まで、5か国を順に。", facts: s => { const c = feat(s); return [['country', nm(c)], ['CBR', f1(M.CBR[c])], ['CDR', f1(M.CDR[c])], ['TFR', f2(M.TFR[c])], ['IMR', f1(M.IMR[c])]]; } },
  cbr: { text: "モデル国（仮想の曲線）の粗出生率：段階3まで高く、そこで下がる。", facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1}`], ["出生（1,000人あたり）", f1(M.dtmCbr(x))]]; } },
  cdr: { text: "粗死亡率（仮想の曲線）：段階2で最初に下がり、人口が高齢化する段階5で再び上がる。", facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1}`], ["死亡（1,000人あたり）", f1(M.dtmCdr(x))]]; } },
  gap: { text: "自然増加：二つの率の差。死亡が下がり、出生が下がっていない段階2の後半で最も大きい。", facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1} · ${M.STAGES[M.stageOf(x)].name.toLowerCase()}`], ['RNI', `${f2(M.rni(M.dtmCbr(x), M.dtmCdr(x)))}%`]]; } },
  dpop: { text: "人口（独自の尺度）：段階2で最も速く増え、段階4で横ばいになり、段階5で減る。", facts: s => { const x = M.dtmX(s.c); return [['population', `${f1(M.dtmPop(x))} × 段階1`], ["死因", M.STAGES[M.stageOf(x)].et]]; } },
  real: { text: "実在の4か国、2023年。それぞれ出生率（墨色）が死亡率（濃い色）の上にあり、その率に合う段階に置いた（UN WPP）。", facts: () => M.DTM_REAL.map(q => [nm(q.c), `CBR ${f1(M.CBR[q.c])} · CDR ${f1(M.CDR[q.c])}`]) },
  model: { text: `マルサスのモデル（${M.MALTHUS.essay}年）：人口は${M.MALTHUS.period}年ごとに倍になり、食料は一定量ずつ増える。影をつけた差は、彼の言う妨げが取り除く人々。`, facts: s => { const k = Math.floor(M.malN(s.c) + 1e-9); return [['period', `${k}（${k * M.MALTHUS.period}年）`], ['people', `${M.mPop(k)}×`], ['food', `${M.mFood(k)}×`]]; } },
  realpop: { text: "世界人口、1961年 = 100とした指数（UN WPP）。", facts: s => { const y = M.malYear(s.c); return [['year', `${Math.floor(y)}`], ['index', `${Math.round(M.popIdx(y))}`]]; } },
  realfood: { text: "世界の穀物生産、1961年 = 100とした指数（FAO）：人口より速く増えた。", facts: s => { const y = M.malYear(s.c); return [['year', `${Math.floor(y)}`], ['index', `${Math.round(M.cerIdx(y))}`], ["1人あたり", `${Math.round(1000 * M.perHead(y))} kg`]]; } },
  anti: { text: "出生抑制策：出生率を下げるための政策。", facts: () => M.POLICIES.filter(p => p.kind === 'anti').map(p => [`${nm(p.c)} ${p.y}`, p.what]) },
  pro: { text: "出生促進策：出生率を上げるための政策。", facts: () => M.POLICIES.filter(p => p.kind === 'pro').map(p => [`${nm(p.c)} ${p.y}`, p.what]) },
  imm: { text: "入国できる人を変えた移民法。", facts: () => M.POLICIES.filter(p => p.kind === 'imm').map(p => [`${nm(p.c)} ${p.y}`, p.what]) },
  onechild: { text: `一人っ子政策下の中国、${M.CHINA.one}～2015年。`, facts: () => [["TFR 1980", f2(val(M.CHINA_TFR, 1980))], ["TFR 2015", f2(val(M.CHINA_TFR, 2015))], [`TFR ${M.YEAR}`, f2(val(M.CHINA_TFR, M.YEAR))]] },
  chinatfr: { text: "中国の合計特殊出生率、1950～2023年（UN WPP）。その政策の下で：低下の多くは一人っ子政策の前に起きた。1960年前後の落ち込みは、大躍進政策の飢饉による。", facts: s => { const y = M.polYear(s.c); return [['year', `${Math.floor(y)}`], ["女性1人あたり子ども", y >= 1950 ? f2(M.at(M.CHINA_TFR, y)) : '—']]; } },
  countries: { text: `${M.SCATTER.length}か国：25歳以上の女性の平均就学年数（UNDP）と合計特殊出生率（UN WPP）、${M.YEAR}年。`, facts: () => [['correlation', `r = ${f2(M.CORR)}`], ['Niger', `${M.SCHOOL.Niger}年 · 子ども${f2(M.TFR.Niger)}人`], ['South Korea', `${M.SCHOOL['South Korea']}年 · 子ども${f2(M.TFR['South Korea'])}人`]] },
  bangladesh: { text: "バングラデシュ：女性の就学が伸びるにつれ、出生率は半減した。", facts: s => { const y = M.womYear(s.c), [a, b] = M.pathAt(M.PATHS['Bangladesh'], y); return [['year', `${Math.floor(y)}`], ['schooling', `${f1(a)} years`], ['TFR', f2(b)]]; } },
  iran: { text: "イラン：女性の就学は倍以上に伸び、出生率は2000年までに置換水準を下回った。", facts: s => { const y = M.womYear(s.c), [a, b] = M.pathAt(M.PATHS['Iran'], y); return [['year', `${Math.floor(y)}`], ['schooling', `${f1(a)} years`], ['TFR', f2(b)]]; } },
  ...Object.fromEntries(M.AGING.map((c, i) => [`old${i}`, { text: `${nm(c)}：65歳以上の人口の割合（UN WPP）。`, facts: old(c, i) }])),
  workers: { text: "65歳以上1人あたりの日本の生産年齢（15～64歳）の人々（UN WPP）：老年従属人口指数を逆にしたもの。", facts: s => { const y = M.ageYear(s.c); return [['year', `${Math.floor(y)}`], ["高齢者1人あたり", f1(M.at(M.WORKERS['Japan'], y))]]; } },
  origin: { text: "村（モデル）：プッシュ要因が人々を押し出す。", facts: () => [['push', "乏しい仕事、干ばつ、少ない土地、紛争"]] },
  neartown: { text: "近くの市場町：移民の大半は短い距離しか動かない（ラヴェンスタイン）。", facts: () => [['arrive', `${M.MOVE_COUNT[0]} of ${M.MOVERS.length}`]] },
  midcity: { text: "地方都市：介在機会。移民が遠くの都市に着く前に見つかる仕事。", facts: () => [['arrive', `${M.MOVE_COUNT[1]} of ${M.MOVERS.length}`]] },
  ridge: { text: "尾根：介在障害。現実の世界では、距離と費用、山と海、国境、法律、言語。", facts: () => [] },
  city: { text: "大都市：プル要因が移民を引き寄せるが、ここまで来るのはごく一部。", facts: () => [['arrive', `${M.MOVE_COUNT[2]} of ${M.MOVERS.length}`], ['pull', "仕事、賃金、学校、病院"]] },
  push: { text: "プッシュ要因：人々を押し出す経済的、社会的、政治的、環境的、文化的な条件。", facts: () => [] },
  pull: { text: "プル要因：人々をその場所へ引きつける条件。", facts: () => [] },
  migrants: { text: "移民（モデル）：距離減衰と段階移動。", facts: () => ['near', 'between', 'far'].map((t, d) => [t, `${M.MOVE_COUNT[d]}`]) },
  origins: { text: "難民の出身国。人数に応じてせり上がる（UNHCR、2024年末）。", facts: () => M.REF_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v} million`]) },
  hosts: { text: "庇護国。受け入れている難民の数に応じてせり上がる（UNHCR、2024年末）。大半は、難民が逃れてきた国の隣国。", facts: () => M.HOST_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v} million`]) },
  flows: { text: "主な難民の経路、出身地から庇護国へ。", facts: () => M.FLOWS.map(f => [nm(f.from), nm(f.to)]) },
  idps: { text: "国内避難民：家を逃れたが、まだ自国の中にいる人々（UNHCR、紛争、2024年末）。", facts: () => M.IDP_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v} million`]) },
  remit: { text: "受け取った個人送金、GDP比%、2024年（世界銀行）。各国がその割合に応じてせり上がる。", facts: () => M.REMIT_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v}%`]) },
  gulf: { text: "人口に占める移民の割合に応じてせり上がる湾岸諸国（UN DESA、2024年）。", facts: () => M.GULF.map(c => [c, `${M.MIGSHARE[c]}%`]) },
  sends: { text: "5つの回廊に沿って故郷へ送られるお金：アメリカからメキシコとホンジュラスへ、ロシアからタジキスタンへ、湾岸からネパールとインドへ。", facts: () => M.SENDS.map(f => [nm(f.from), nm(f.to)]) },
  uae: { text: "アラブ首長国連邦、2023年（UN WPP）：男性は青。20～49歳の男性の膨らみは、移民労働者。", facts: () => [["性比", `女性100人あたり男性${Math.round(UAE.sexRatio)}人`], ['immigrants', `人口の${M.MIGSHARE['United Arab Emirates']}%`]] },
};
