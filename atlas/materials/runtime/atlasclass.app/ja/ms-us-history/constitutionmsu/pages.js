// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, EP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const BR = { target: [ST.branches, 2.4, 0], az: 0, el: 14, dist: 74 };

export const PAGES = [
  {
    kicker: "第4章", title: "合衆国憲法", sub: '1781–1790',
    body: `
      <p class="lede">1787年に書かれた憲法は、今もアメリカ合衆国を治めています。今も使われている、成文の国の憲法としては、世界でもっとも古いものです。</p>
      <blockquote>“${M.PREAMBLE}”</blockquote>
      <p>はじめの言葉“We the People”(われら人民)は、政府の力がどこから来るかを示します。残りは、その力を分けます。おたがいに抑制しあう3つの部門(建物と赤い矢じるし)のあいだで、そして、国の政府と州のあいだで。</p>
      <p>この章は、憲法より前にあった政府のしくみと、それがなぜうまくいかなかったかから、はじまります。</p>`,
    cam: BR, lit: 'checks', look: {}, scene: 'branches',
    fig: "3つの部門と、そのあいだの抑制",
  },
  {
    kicker: '4.1', title: "連合規約", sub: "弱い国の政府、1781–1789年",
    body: `
      <p class="lede">はじめての国の政府は、${M.ART.inForce}から効力をもった<b>連合規約</b>でつくられました。</p>
      <p>アメリカ人は、強い中央政府と戦争をしたばかりだったので、新しい政府をわざと弱くしました。議会は一院で、各州は大きさにかかわらず<b>1票</b>をもっていました。法律を実行する大統領も、国の裁判所もありませんでした。</p>
      <p>図は、2つの投票を示します。重要な法律には、${M.ART.states}州のうち${M.ART.pass}州の賛成が必要だったので、少数の州で止められました。連合規約を変えるには、${M.ART.amend}州すべての賛成が必要でした。ロードアイランドが輸入品への国の税に反対したので、改正は失敗しました。</p>
      <table class="data"><tr><th>連合規約のもとで、議会にはできなかったこと</th><th>その結果</th></tr>
        ${row("税を集める", "州にお金をたのむことしかできず、州はわずかしか払わないことが多かった")}
        ${row("州と州のあいだの貿易を管理すること", "州どうしが、おたがいの品物に税をかけた")}
        ${row("州に、法律を守らせること", "法律は、よく無視された")}</table>
      <p>連合規約は、ひとつ大きなことをうまくやりました。<b>北西部条例</b>(${M.ART.nwo})は、西部の準州が対等な州になる道をつくり、そこでの奴隷制を禁じました。</p>
      <p>${M.ART.shays}、マサチューセッツの農民は、深い借金をかかえ、農場をうばわれないように裁判所を閉じました。<b>シェイズの反乱</b>です。議会には、助けるための軍隊がありませんでした。ジョージ・ワシントンやジェームズ・マディソンなどの指導者は、国の政府をもっと強くしなければならないと考えました。</p>`,
    cam: { target: [ST.articles, 1.2, -1.2], az: 0, el: 30, dist: 54 }, lit: 'states', look: {}, scene: 'articles',
    fig: "13州、各州1票",
  },
  {
    kicker: '4.2', title: "憲法制定会議", sub: "大妥協、1787年",
    body: `
      <p class="lede">${M.CONV.opened}から、${M.CONV.delegates}人の代表が、フィラデルフィアに集まりました。連合規約を直すために送られたのです。しかし、かわりに新しい憲法を書きました。</p>
      <p>ジョージ・ワシントンが議長をつとめました。バージニアのジェームズ・マディソンが、多くの案を考えたので、「憲法の父」とよばれます。いちばんむずかしかった問題は、議会で州をどう代表させるかでした。</p>
      <ul class="rules">
        <li><b>バージニア案</b>: 二院制で、どちらも人口で決める。大きな州が好んだ。</li>
        <li><b>ニュージャージー案</b>: 連合規約のように、一院で1州1票。小さな州が好んだ。</li>
        <li><b>大妥協</b>(コネチカット妥協ともいう): 二院制。<b>下院</b>では、議席は人口で決まる。<b>上院</b>では、どの州にも2人の上院議員がいる。</li>
      </ul>
      <p>図は、それぞれの案を順に示します。最初の国勢調査までに憲法が各州に与えた下院の議席を使い、下院は${M.HOUSE}、上院は${M.SENATE}です。バージニアの下院議員は${M.STATES[9][2]}人、デラウェアは${M.STATES[7][2]}人でした。上院では、どちらも2人でした。</p>
      <p>${M.CONV.signed}、${M.CONV.signers}人の代表が憲法に署名しました。</p>`,
    cam: { target: [ST.congress, 1.8, 0], az: 0, el: 18, dist: 52 }, lit: 'senate', look: {}, scene: 'congress',
    fig: "3つの案での議会",
  },
  {
    kicker: '4.3', title: "奴隷制をめぐる妥協", sub: "5分の3、奴隷貿易、そしてにげた人びと",
    body: `
      <p class="lede">代表たちは、奴隷制についても取り引きをしました。「奴隷制」という言葉は、もとの憲法にはありませんが、3つの規則に影響しました。</p>
      <ul class="rules">
        <li><b>5分の3妥協。</b> 南部の州は、下院の議席を分けるときに、奴隷にされた人びとも数えて、議席を増やしたいと考えました。北部の州は反対しました。そこで、奴隷にされた人びと${M.FIFTHS.of}人につき${M.FIFTHS.counted}人を数えることで合意しました。奴隷にされた人びとには投票権がありませんでしたが、この数え方で、奴隷州は議会でより大きな力をもちました。</li>
        <li><b>奴隷貿易。</b> 議会は、${M.FIFTHS.tradeUntil}より前には、奴隷にされた人びとを国に連れてくることを禁じられませんでした。(議会は、できるようになるとすぐに、1808年1月1日から禁じました。)</li>
        <li><b>にげた人びと。</b> 奴隷制からべつの州へにげた人びとは、返さなければなりませんでした。</li>
      </ul>
      <p>多くの代表は奴隷制をきらい、いつかなくなると期待した人もいました。しかし、奴隷制をおびやかす連合には、南部の州が入らないのではないかと心配しました。これらの妥協は、州をひとつにとどめましたが、奴隷制の問題は、後のアメリカ人が争うこととして残されました。</p>`,
    cam: { target: [ST.congress + 2.5, 1.8, 0.8], az: 0, el: 18, dist: 40 }, lit: 'house', look: {}, scene: 'congress',
    fig: "下院の議席",
  },
  {
    kicker: '4.4', title: "権力の分立", sub: "3つの部門",
    body: `
      <p class="lede">憲法は、国の政府の権力を3つの部門に分け、ひとりの人やひとつの集団がすべてをもたないようにしました。</p>
      <table class="data"><tr><th>部門</th><th>だれ</th><th>仕事</th><th>条</th></tr>
        ${row('legislative', "議会: 下院と上院", "法律をつくる", 'I')}
        ${row('executive', "大統領", "法律を実行し、守らせる", 'II')}
        ${row('judicial', "最高裁判所と下級裁判所", "法律の意味を判断し、争いを解決する", 'III')}</table>
      <p>この考えは、フランスの著作家モンテスキューから来ました。彼は、政府の権力が分けられているときに、自由がもっとも守られると主張しました。憲法をつくった人びとは、ひとりの支配者がすべての権力をもつとどうなるかを見てきました。王との戦争を終えたばかりだったのです。</p>
      <p>各部門は、それぞれちがう方法で選ばれます。下院議員は2年ごとに有権者が選び、上院議員は6年ごとに選ばれます(1913年までは州議会が選びました)。大統領は4年ごとに選挙人団を通じて選ばれ、裁判官は大統領が指名して上院が承認し、よい行いをするかぎり務めます。</p>`,
    cam: BR, lit: 'executive', look: {}, scene: 'branches',
    fig: "3つの部門",
  },
  {
    kicker: '4.5', title: "抑制と均衡", sub: "各部門は、ほかの部門を制限できる",
    body: `
      <p class="lede">権力を分けるだけでは十分ではありませんでした。憲法をつくった人びとは、各部門に、ほかの部門を<b>抑制</b>する(制限する)方法も与え、権力が<b>均衡</b>を保つようにしました。</p>
      <p>赤い矢じるしが、部門から部門へわたっていくのを見てみよう。</p>
      <ul class="rules">${M.CHECKS.map(([f, t, x]) => `<li>${x}.</li>`).join('')}</ul>
      <p>拒否権をくつがえすのは、わざとむずかしくされています。今、下院は${M.OVERRIDE.house}人、上院は${M.OVERRIDE.senate}人で、拒否権をくつがえすには、下院で${M.need(M.OVERRIDE.house)}票、上院で${M.need(M.OVERRIDE.senate)}票が必要です(全員が投票した場合)。</p>
      <p>裁判所が法律を憲法違反だと判断する力、<b>違憲審査権</b>は、憲法には書かれていません。最高裁判所は、1803年の<i>Marbury v. Madison</i>で、この力を主張しました(第6章)。</p>`,
    cam: BR, lit: 'checks', look: {}, scene: 'branches',
    fig: "抑制と均衡",
  },
  {
    kicker: '4.6', title: "連邦制", sub: "国と州で分けもつ権力",
    body: `
      <p class="lede">憲法は、国の政府と州の政府のあいだでも、権力を分けています。これを<b>連邦制</b>といいます。</p>
      <ul class="rules">
        <li><b>委任された権限</b>は、国の政府のものです: ${M.POWERS.national.join(', ')}。</li>
        <li><b>留保された権限</b>は、州のものです: ${M.POWERS.state.join(', ')}。修正第10条は、国に与えられていない権限は、州か人民に留保されると述べています。</li>
        <li><b>共有の権限</b>は、両方がもちます: ${M.POWERS.shared.join(', ')}。</li>
      </ul>
      <p>州の法律が、憲法や国の法律とぶつかったときは、国の法律が優先されます。第6条は、憲法と国の法律を“the supreme Law of the Land”(国の最高の法)とよびます。これが<b>最高法規条項</b>です。</p>`,
    cam: { target: [ST.federal, 0, 0.6], az: 0, el: 64, dist: 50 }, lit: 'shared', look: {}, scene: 'federal',
    fig: "国の権限、共有の権限、州の権限",
  },
  {
    kicker: '4.7', title: "批准", sub: "連邦派と反連邦派、1787–1790年",
    body: `
      <p class="lede">憲法は、13州のうち${M.NEEDED}州が、それぞれ特別な会議で批准(承認)したときに、効力をもつことになっていました。</p>
      <p>アメリカ人は、何か月も議論しました。<b>連邦派(フェデラリスト)</b>は賛成しました。国が生きのびるには、もっと強い政府が必要だと考えたからです。アレグザンダー・ハミルトン、ジェームズ・マディソン、ジョン・ジェイは、憲法を守る新聞論文を${M.FEDERALIST}編書きました。今では<i>The Federalist Papers</i>とよばれます。<b>反連邦派(アンチ・フェデラリスト)</b>のパトリック・ヘンリーなどは、強い国の政府が州や人民の自由をおしつぶすことを心配しました。なによりも、<b>権利章典</b>がないことに反対しました。</p>
      <p>デラウェアが${M.RATIFY[0][1]}に最初に批准しました。ニューハンプシャーは9番目で、${M.RATIFY[8][1]}に批准し、憲法が効力をもちました。しかし、大きな力をもつバージニアとニューヨークは、まだ決めていませんでした。連邦派が権利章典を加えると約束した後に、批准しました。ロードアイランドは、${M.RATIFY[12][1]}に最後に批准しました。</p>
      <p>各州が批准するたびに、赤くなるようすを見てみよう。</p>`,
    cam: { target: EP(-76.5, 39), az: 0, el: 60, dist: 68 }, lit: 'ratified', look: {}, scene: 'ratify',
    fig: "州ごとの批准",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  legislative: { text: "議会、立法部門(第1条): 下院と上院が法律をつくる。", facts: () => [["今の下院", `${M.OVERRIDE.house} members`], ["今の上院", `${M.OVERRIDE.senate} members`]] },
  executive: { text: "大統領、行政部門(第2条): 法律を実行し、軍を指揮する。", facts: () => [['term', "4年"]] },
  judicial: { text: "最高裁判所、司法部門(第3条): 法律と憲法の意味についての事件を判断する。", facts: () => [["裁判官の任期", "よい行いをするかぎり"]] },
  checks: { text: "抑制と均衡: 各部門は、ほかの2つを制限できる。", facts: s => [['now', M.CHECKS[M.checkAt(s.c)][2]]] },
  confed: { text: "連合会議: 一院、1州1票。", facts: () => [["重要な法律に必要", `${M.ART.pass} of ${M.ART.states}`], ["改正に必要", `${M.ART.amend} of ${M.ART.states}`]] },
  states: { text: "13州。大きさにかかわらず、連合規約のもとでは対等。", facts: s => { const v = M.vote(s.c); return [["投票中", v.half ? "憲法修正" : "重要な法律"], ['yes', `必要数 ${v.need} 中 ${v.yes}`]]; } },
  chamber: { text: "13州。憲法がならべる順に、北から南へ。", facts: s => [["示している案", M.stepOfPlan(s.c).split(':')[0]]] },
  house: { text: "下院: 議席は人口で決まる。", facts: () => [["最初の下院", `${M.HOUSE} seats`], ["バージニア", `${M.STATES[9][2]}`], ["デラウェア", `${M.STATES[7][2]}`]] },
  senate: { text: "上院: どの州からも2人の上院議員。", facts: () => [["最初の上院", `${M.SENATE} seats`]] },
  national: { text: "委任された権限。国の政府がもつ。", facts: () => M.POWERS.national.slice(0, 3).map(p => ['', p]) },
  statepw: { text: "留保された権限。州がもつ。", facts: () => M.POWERS.state.slice(0, 3).map(p => ['', p]) },
  shared: { text: "共有の権限。両方がもつ。", facts: () => M.POWERS.shared.map(p => ['', p]) },
  land: { text: "13州。各州が、憲法に投票するための会議を開いた。", facts: s => [['date', M.monthOf(M.ratYear(s.c))]] },
  ratified: { text: "憲法を批准した州。", facts: s => [["ここまで", `13州中${M.ratifiedBy(M.ratYear(s.c))}州`], ['needed', `${M.NEEDED}`]] },
  notyet: { text: "まだ決めていない州。", facts: s => [['left', `${13 - M.ratifiedBy(M.ratYear(s.c))}`]] },
};
