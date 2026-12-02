// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date, number and quotation comes from model.js (sources there).
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const L = M.THINKERS;

export const PAGES = [
  {
    kicker: "第13章", title: "科学革命と啓蒙思想", sub: "新しい知り方、新しい政治の考え方",
    body: `
      <p class="lede">何百年ものあいだ、ヨーロッパの人びとは、大きな問いに答えるとき、古代の書き手や教会にたよってきました。${M.COPERNICUS}ごろから${M.DOCS.at(-1).y}ごろにかけて、自分で観察し、試し、考えることで答えを出す人が、だんだん増えていきました。</p>
      <p>まず<b>科学革命</b>がおこり、人びとの宇宙の見方が変わりました。つぎに<b>啓蒙思想</b>がおこり、思想家たちは理性を使って、人びとはどう治められるべきかを考えました。その考えは、独立宣言やアメリカ合衆国憲法に影響をあたえました。</p>
      <p>図では、${red('red')}、この時代の名著のいくつかが書かれた都市が、年がたつにつれて示されます。</p>`,
    cam: { target: camAt(8, 49), az: 0, el: 62, dist: 46 }, lit: 'places', look: {}, scene: 'eu',
    fig: "新しい考えがはじまった場所",
  },
  {
    kicker: '13.1', title: "太陽が中心", sub: "コペルニクス、ケプラー、ガリレオ",
    body: `
      <p class="lede">古代ギリシャの時代から、ほとんどのヨーロッパの人びとは、地球が宇宙の中心で止まっていて、太陽、月、惑星、星がそのまわりをまわっていると信じていました。教会もこの見方を教えていました。</p>
      <ul class="rules">
        <li>${M.COPERNICUS}に、ポーランドの天文学者<b>ニコラウス・コペルニクス</b>は、${red("太陽")}が中心にあり、${blue('Earth')}はそのまわりをまわる惑星のひとつだと主張する本を出しました。</li>
        <li>${M.KEPLER}に、<b>ヨハネス・ケプラー</b>は、くわしい測定から、惑星の動きは完全な円ではなく、だ円（のばした円）だと示しました。</li>
        <li>${M.GALILEO.scope}から、<b>ガリレオ・ガリレイ</b>は望遠鏡を空に向けました。月の山を見つけ、${M.GALILEO.moons}には木星のまわりをまわる衛星を見つけました。すべてが地球のまわりをまわっているわけではない証拠でした。</li>
      </ul>
      <p>ガリレオがコペルニクスを支持したため、困ったことになりました。${M.GALILEO.trial}に教会の裁判所は、ガリレオに考えを取り消すよう強いました。ガリレオは、のこりの人生を自宅に閉じこめられてすごしました。</p>`,
    cam: { target: [ST.sky, 0, 0.4], az: 0, el: 48, dist: 25 }, lit: 'center', look: {}, scene: 'sky',
    fig: "地球が中心から、太陽が中心へ",
  },
  {
    kicker: '13.2', title: "アイザック・ニュートン", sub: "天と地に、ひとつの法則",
    body: `
      <p class="lede">${M.NEWTON.principia}に、イギリスの科学者<b>アイザック・ニュートン</b>は『<i>プリンキピア</i>』を出版しました。これは、これまでに書かれたなかで、もっとも重要な科学の本のひとつです。</p>
      ${rows(["ニュートンの考え", "その内容"], M.LAWS)}
      <p>ひとつの万有引力の法則で、落ちるリンゴも惑星も説明できました。ニュートンは、図のように、とても高い山の上にある大砲を考えました。おそい弾は地面に落ちます。もっと速い弾は、もっと遠くに落ちます。じゅうぶんに速く撃てば、弾は地面に着かずに地球をぐるっとまわって落ちつづけます。これが<b>軌道</b>です。</p>`,
    cam: { target: [ST.cannon, 0.8, 0], az: 0, el: 6, dist: 30 }, lit: 'ball', look: {}, scene: 'cannon',
    fig: "ニュートンの大砲",
  },
  {
    kicker: '13.3', title: "科学的方法", sub: "ベーコンとデカルト",
    body: `
      <p class="lede">新しい科学者たちには、何が真実かを知る、たしかな方法が必要でした。2人の思想家がそれを形づくる助けをしました。</p>
      <ul class="rules">
        <li>イギリスの著作家<b>フランシス・ベーコン</b>は、${M.BACON}に、自然について知るには、古い本を信じるだけでなく、観察と実験をするべきだと主張しました。</li>
        <li>フランスの思想家<b>ルネ・デカルト</b>は、${M.DESCARTES}に、理性が証明するまで、すべてを疑うべきだと書きました。ただひとつ疑えなかったのは、自分が考えているということでした。「われ思う、ゆえにわれあり」。</li>
      </ul>
      <p>2人の考えがあわさって<b>科学的方法</b>になりました。図の循環のとおり、問いを立て、仮説を立て、試し、観察して測り、ほかの人がたしかめられる結論を出します。顕微鏡、望遠鏡、気圧計（${M.TORRICELLI}）など、新しい道具も役に立ちました。</p>
      <p>これらの科学者の多くは信仰をもっていました。かれらは、神が世界を動かすときの法則を発見しているのだと信じていました。</p>`,
    cam: { target: [ST.method, -0.3, 0], az: 0, el: 6, dist: 40 }, lit: 'step', look: {}, scene: 'method',
    fig: "科学的方法",
  },
  {
    kicker: '13.4', title: "啓蒙思想", sub: "政治と社会に理性を使う",
    body: `
      <p class="lede">理性が自然を説明できるなら、人はどう生きて、どう治められるべきかも示せるのではないか。思想家たちはそう問いました。この動きを<b>啓蒙思想</b>といいます。</p>
      ${rows(['thinker', "大きな考え"], L.map(t => [`${t.name}<br><small>${t.book}, ${t.y}</small>`, t.idea]))}
      <p>中心の考えは<b>自然権</b>でした。すべての人が生まれながらにもっていて、どんな政府もうばえない権利です。ロックの言葉では「生命、自由、財産」です。ルソーは本をこう書きはじめました。「人は自由なものとして生まれた。しかし、いたるところで鎖につながれている。」</p>`,
    cam: { target: camAt(4, 49), az: 0, el: 62, dist: 34 }, lit: 'places', look: {}, scene: 'eu',
    fig: "思想家たちが書いた場所",
  },
  {
    kicker: '13.5', title: "権力の分立", sub: "モンテスキューの三権",
    body: `
      <p class="lede">${L[1].y}に、フランスの著作家<b>モンテスキュー</b>は、政府の権力が分けられ、だれか1人や1つの集団がすべてをにぎらないときにだけ、自由は守られると主張しました。</p>
      ${rows(['branch', "その役割", "アメリカ合衆国では"], M.BRANCHES)}
      <p>それぞれの部門は、ほかの部門を制限、つまり<b>抑制</b>できるので、3つは<b>均衡</b>をたもちます。図は、その抑制を1つずつ示します。</p>
      <p>アメリカ合衆国憲法を書いた人びとは、モンテスキューをよく学びました。ジェームズ・マディソンは${M.FED47}にこう書きました。「この問題で、いつも相談され、引用される権威は、名高いモンテスキューである。」</p>`,
    cam: { target: [ST.branches, 1.4, 0], az: 0, el: 16, dist: 37 }, lit: 'check', look: {}, scene: 'branches',
    fig: "抑制と均衡",
  },
  {
    kicker: '13.6', title: "政府をつくった考え", sub: "啓蒙思想から憲法へ",
    body: `
      <p class="lede">啓蒙思想の考えは、本のなかだけにとどまりませんでした。新しい政府の法律に書きこまれたのです。</p>
      <ul class="rules">
        <li><b>独立宣言</b>（${M.DOCS[1].y}）はロックの考えを受けついでいます。「すべての人は平等につくられ、創造主によって、生命、自由、幸福の追求を含む、うばわれることのない権利をあたえられている。」政府の力は「統治される者の同意」から生まれると述べています。</li>
        <li><b>アメリカ合衆国憲法</b>（${M.DOCS[2].y}）は、モンテスキューにしたがって、権力を三権に分けました。<b>権利章典</b>（${M.DOCS[4].y}）は、ヴォルテールが守ろうとした言論や宗教の自由などを保障しました。</li>
        <li>${M.DOCS[3].y}に、フランス革命の<b>人間と市民の権利の宣言</b>は、すべての人は自由で、権利において平等に生まれると宣言しました。</li>
      </ul>
      <p>はじめは、これらの約束がすべての人に守られたわけではありません。奴隷にされた人びとや女性はのけ者にされました。それでも、自然権と平等という考えは、のちにその人たちが権利を求めるための言葉になりました。</p>`,
    cam: { target: [ST.time, 0.8, 0], az: 0, el: 30, dist: 42 }, lit: 'docs', look: {}, scene: 'time',
    fig: "本から、建国の文書へ",
  },
];

export const PLATES = {
  land: { text: "ヨーロッパ。科学革命と啓蒙思想がはじまった地域です。", facts: () => [] },
  places: { text: "この時代の名著のいくつかが書かれた都市。", facts: () => M.PLACES.map(p => [`${p.name}, ${p.y}`, p.who]) },
  orbits: { text: "中心のまわりの軌道。大きさ、距離、速さの比は正しくありません。", facts: () => [["ケプラー", `${M.KEPLER}：円ではなくだ円`]] },
  center: { text: "中心にあるもの。昔の見方では地球、コペルニクスの見方では太陽。", facts: s => [['now', M.helio(s.c) > 0.5 ? "太陽が中心" : "地球が中心"], ["コペルニクス", `${M.COPERNICUS}`]] },
  earth: { text: "地球。1日に1回自転し、1年に1回太陽のまわりをまわる惑星。", facts: () => [] },
  planets: { text: "太陽にいちばん近い惑星たち。", facts: () => M.ORBITS.map(([n]) => [n, '']) },
  globe: { text: "地球。すべてのものを中心に向かって引く。", facts: () => [] },
  mountain: { text: "ニュートンが想像した山。頂上が空気の上にあるほど高い。", facts: () => [] },
  paths: { text: "前に撃った弾の道すじ。速い弾ほど、地球のまわりをより遠くまで落ちる。", facts: () => [] },
  ball: { text: "飛んでいる弾。ずっと地球に向かって落ちているが、横にとても速く動くので、地面が下でカーブして遠ざかる。", facts: s => [['shot', `${M.shotOf(s.c) + 1} of ${M.CANNON.shots.length}`], ['speed', `軌道速度の${Math.round(100 * M.CANNON.shots[M.shotOf(s.c)])}%`]] },
  cycle: { text: "科学的方法。問いと実験のくり返し。", facts: () => M.METHOD.map((t, i) => [`${i + 1}`, t]) },
  step: { text: "循環のいまの段階。", facts: s => [['step', M.METHOD[M.cycStep(s.c)]]] },
  reason: { text: "理性と証拠。ベーコンは実験を、デカルトは推論を重んじた。", facts: () => [["ベーコン", `${M.BACON}`], ["デカルト", `${M.DESCARTES}`]] },
  branches: { text: "政府の三つの部門。それぞれに役割がある。", facts: () => M.BRANCHES.map(([n, w, who]) => [n, `${w} (${who})`]) },
  check: { text: "抑制。ある部門がほかの部門を制限すること。", facts: s => [['now', M.CHECKS[M.chkI(s.c)][2]]] },
  timeline: { text: "コペルニクスから権利章典までの年。", facts: s => [['year', `${Math.round(M.tlYear(s.c))}`]] },
  ideas: { text: "科学と思想の名著。", facts: () => M.EVENTS.filter(([y]) => !M.DOCS.some(d => d.y === y)).map(([y, t]) => [`${y}`, t]) },
  docs: { text: "啓蒙思想を法にした建国の文書。", facts: () => M.DOCS.map(d => [`${d.y}`, `${d.name}: ${d.what}`]) },
  cursor: { text: "年表が今たどりついた年。", facts: s => [['year', `${Math.round(M.tlYear(s.c))}`]] },
};
