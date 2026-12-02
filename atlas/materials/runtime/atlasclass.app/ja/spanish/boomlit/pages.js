// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every date comes from model.js. Every required work of this unit is under copyright: the pages tell the stories in
// Atlas's own words and quote at most one line of each, attributed. The one long quotation, Darío's “Lo fatal” (1905), is
// public domain (https://es.wikisource.org/wiki/Lo_fatal). The CED's literary terms and themes for each work are from its
// unit guide (Unit 7, pp. 119–126).
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));
const cite = w => `${w.author}, “${w.title}”, <i>${w.book}</i> (${w.year})`;
// one line from a copyrighted work, attributed
const line = (t, w) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p>${t}</p></blockquote><p style="font: 12px var(--mono); color: var(--muted)">${cite(w)}</p>`;
const poem = (lines, src) => `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${lines.map((l, i) => `<li${[4, 8, 11].includes(i) ? ' style="margin-top: .9em"' : ''}>${l}</li>`).join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
// a model sentence for an essay, in Spanish as the exam asks
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const terms = t => `<p style="font: 12px var(--mono); color: var(--muted)">CED terms: ${t}</p>`;

export const PAGES = [
  {
    kicker: "第7章", title: "El Boom latinoamericano", sub: "迷宮、魔法、そして物語に組み込まれた読者",
    body: `
      <p class="lede">1960年代、ラテンアメリカで書かれた小説が、突然世界中で読まれるようになった。フリオ・コルタサルの<i>Rayuela</i>(${M.BOOM.rayuela}年)、カルロス・フエンテスの<i>La muerte de Artemio Cruz</i>(${M.BOOM.artemio}年)、ガブリエル・ガルシア=マルケスの<i>Cien años de soledad</i>(${M.BOOM.cien}年)は、翻訳され、議論され、大量に売れた。批評家たちはこれを<i>Boom</i>(ブーム)と呼んだ。</p>
      <p>この単元では8つの短編を読む。ブーム以前の作品もある。ボルヘスとルルフォは1950年代に書き、ブームの作家たちは彼らから学んだ。イサベル・アジェンデの作品はブームの後、${W.palabras.year}年のものだ。図では、各作家の国が地図に、各作品が年表に置かれ、ブームの10年間は青で示される。</p>
      <p>単元を貫く考えは3つある。<b><i>Lo real maravilloso</i></b>(驚異的な現実)は、アレホ・カルペンティエールが${M.BOOM.carpentier}年に唱えた言葉で、ラテンアメリカの歴史と自然はそれだけですでに驚異的だという考えだ。<b><i>Realismo mágico</i></b>(魔術的リアリズム)は語り方のことで、ありえないことを日常と同じ落ち着いた声で語り、物語の中のだれも驚かない。そして<b>能動的な読者</b>。これらの物語は時間の順序を崩し、現実の層を混ぜ、結末を開いたままにするので、読者が物語を組み立てなければならない。</p>
      <p>ここにある物語はどれもまだ著作権が切れていないので、この章では自分の言葉で語り、引用は各作品につき多くても1行にとどめる。試験では抜粋として出会う。持っていくべきなのは、この章が教えること、つまり各物語の形、語り手、中心となる技法、そして背景だ。</p>
      <p>ブームについての短いインタビューを聞こう(Atlas のために書かれたもので、批評家は架空の人物)。試験では、インタビューは1回だけ流れる。</p>
      ${listen(M.INTERVIEW, M.INTERVIEW_OPTS)}`,
    cam: { target: [ST.boom, 0, 1.5], az: 0, el: 60, dist: 78 }, lit: 'countries', look: {}, scene: 'boom',
    fig: "作家たちの国、作品の年",
  },
  {
    kicker: "1.C", title: "Borges y yo", sub: "ホルヘ・ルイス・ボルヘス『El hacedor』(1960年):公的な自己と私的な自己",
    body: `
      <p class="lede">1ページの散文の中で、“yo”と呼ばれる語り手が、もう一人の男“Borges”を描く。名前が人名辞典にのっている有名な作家だ。語り手はブエノスアイレスを歩き、生きている。称賛と名声を受け取るのはボルヘスのほうだ。</p>
      <p>二人はすべてを共有している。語り手は砂時計、地図、18世紀の活字、語源、コーヒーの味、スティーヴンソンの文章が好きで、ボルヘスもそれらを好むが、うぬぼれから、役者の小道具にしてしまう。年月とともに、語り手は自分をますますボルヘスに与えていき、時間と無限をめぐる文学的な遊びさえも渡してしまう。図では、好みが一つずつ、青い“yo”から台座の上の赤い“Borges”へと渡っていく。</p>
      <p>鍵となる技法は<i>desdoblamiento</i>(自己が二つに分かれること)だ。これは<i>la dualidad del ser</i>という古い主題を謎に変える。語り手は公的な人物に自分を奪われつつあると言うが、いま読んでいるこの文章自体が“Borges”の署名のついた文学作品なのだ。最後の一行は、読者にこの逆説と向き合わせる。</p>
      ${line("“No sé cuál de los dos escribe esta página.”", W.borges)}
      <p>語り手は一人称(<i>narrador en primera persona</i>)だが、問題はその一人称にある。どの人物なのか。だからCEDはこの作品に<i>ambigüedad</i>、<i>perspectiva</i>、<i>paradoja</i>を挙げ、主題として<i>la creación literaria</i>、つまり自分の書くものが生み出す登場人物としての作者を挙げている。</p>
      ${terms("narrador en primera persona, ambigüedad, perspectiva, paradoja · 主題:la dualidad del ser, la imagen pública y la imagen privada, la introspección, la creación literaria")}
      ${essay("En “Borges y yo”, el desdoblamiento convierte la identidad en una paradoja: el texto que leemos es la prueba de que “Borges” ha ganado.")}`,
    cam: { target: [ST.borges, 2.2, 0], az: -6, el: 16, dist: 44 }, lit: 'borges', look: {}, scene: 'borges',
    fig: "Yo と Borges、そのあいだの1枚の紙",
  },
  {
    kicker: "2.E", title: "El Sur", sub: "ボルヘス『Ficciones』(1956年):二つの系譜、旅、あいまいな結末",
    body: `
      <p class="lede">フアン・ダールマンは${M.SUR.year}年のブエノスアイレスの図書館員だ。祖父の一人ヨハネス・ダールマンは${M.SUR.arrived}年に来たドイツ人の牧師で、もう一人のフランシスコ・フローレスは辺境で槍に刺されて死んだ兵士だった。ダールマンは二つ目の系譜、<i>criollo</i>(クリオーリョ)のほうを選び、牧場のある南部を夢に見る。</p>
      <p>筋は図の歩みと同じ順に進む。買ったばかりの<i>千夜一夜物語</i>を持って階段を急ぎ上がり、頭に傷を負う。熱、敗血症、サナトリウム、手術。回復すると列車で南へ向かう。田舎の雑貨店(<i>almacén</i>)で若い農夫たちにからまれ、年老いたガウチョが短剣を投げてよこす。戦い方を知らないダールマンはそれを拾い、平原へ出ていく。最後の言葉は、彼が“sale a la llanura”というものだ。</p>
      <p>背景には、アルゼンチンの昔からの対立、<i>civilización</i>と<i>barbarie</i>がある。これはサルミエントが<i>Facundo</i>(1845年)で用いた言葉で、本のヨーロッパ的な都市と、ガウチョの平原との対立だ。ダールマンは両方を血の中に持っている。彼が向かう南部への旅は、過去への旅であり、彼が読んできた文学への旅でもある。</p>
      <p>結末は<b>あいまい</b>だ。ボルヘス自身、この物語は出来事をそのまま述べたものとも、別の読み方もできると示唆した。二つ目の読みはこうだ。ダールマンはサナトリウムを出ておらず、決闘は、手術台の上で夢に見た、彼が選んだであろう死だ。多くの細部が繰り返される(店の主人がサナトリウムの職員に似ている)ことが、夢の読みを支える。図では、各ループの終わりに、旅の後半に青いドームがかぶさる。夢の読みだ。</p>
      ${terms("narrador omnisciente, ambigüedad, imagen, prefiguración, trama, desdoblamiento · 主題:las sociedades en contacto, el nacionalismo y el regionalismo, el machismo, la relación entre el tiempo y el espacio")}
      ${essay("La llanura de “El Sur” es a la vez un lugar y un deseo: Dahlmann, hombre de biblioteca, elige morir como su abuelo criollo, y Borges deja abierto si lo hace o lo sueña.")}`,
    cam: { target: [ST.sur, 1.4, 0.6], az: -4, el: 26, dist: 56 }, lit: 'dahlmann', look: {}, scene: 'sur',
    fig: "図書館から平原へ",
  },
  {
    kicker: "1.D", title: "No oyes ladrar los perros", sub: "フアン・ルルフォ『El Llano en llamas』(1953年):父、息子、希望",
    body: `
      <p class="lede">夜、年老いた男が道をトナヤの町へ向かって歩いている。大きくなった息子イグナシオを肩に担いでいる。イグナシオは重傷だ。父には道が見えないので、自分より頭が上にある息子に、町が近いしるしの犬の声が聞こえるかと、何度もたずねる。</p>
      <p>物語の大半は<b>会話</b>(<i>diálogo</i>)で、短く切り詰めた語り手がそれを包んでいる。会話を通して、イグナシオがどんな男かがわかる。人を殺してきた泥棒で、その中には自分の名づけ親までいる。父が彼を担ぐのは息子への愛ではなく、息子の亡き母のためだと言う。担ぎながら、父はイグナシオを罵る。<i>tono</i>(口調)は、厳しく、同時に嘆きに満ちている。</p>
      <p>犬は物語の大きな技法だ。吠え声は町、助け、希望を表す。そしてイグナシオがまだ答えられるうちは、決して聞こえない。最後にトナヤに着くと、父は息子を下ろし、犬があちこちで吠えるのを聞く。彼の非難が、物語の最後の一行になる。</p>
      ${line("“No me ayudaste ni siquiera con esta esperanza.”", W.perros)}
      <p>イグナシオはおそらく道中で死んでいる。物語はそう語らず、読者は彼の沈黙と力なく垂れた手からそれを推し量る。これは<i>ambiente</i>と<i>atmósfera</i>による<i>prefiguración</i>(伏線)だ。月、二人が一緒に落とすたった一つの影、沈黙。背景は革命後のハリスコの農村で、暴力と貧困の土地であり、言葉は切り詰められている。</p>
      ${terms("narrador omnisciente, diálogo, tono, prefiguración, ambiente, atmósfera · 主題:las relaciones interpersonales, las relaciones familiares, la comunicación o falta de comunicación, el amor y el desprecio")}`,
    cam: { target: [ST.perros, 1.8, 0], az: -6, el: 18, dist: 52 }, lit: 'hijo', look: {}, scene: 'perros',
    fig: "トナヤへの道",
  },
  {
    kicker: "2.E", title: "Chac Mool", sub: "カルロス・フエンテス『Los días enmascarados』(1954年):新しい都市の古い神",
    body: `
      <p class="lede">メキシコシティの役所の事務員フィリベルトが、アカプルコでの休日に溺れ死ぬ。友人が遺体を引き取りに行き、道中でフィリベルトの日記を読む。日記が、物語の中の物語を語る。</p>
      <p>フィリベルトはプレ・コロンブス期の美術を集めていた。ラ・ラグニージャの市場で、雨の神と結びつけられる横たわった石像<i>Chac Mool</i>(チャック・モール)の複製を買い、地下室に置いた。配管が漏れ、地下室は水浸しになり、像が変わっていく。苔、次にやわらかさ、次に皮膚。像は生き返り、家を乗っ取り、持ち主を召使いにしてしまう。フィリベルトはアカプルコの海へ逃げ、溺れる。図はその変化を追う。水(青)が上がり、石(灰色)が肉(赤)になる。</p>
      <p>枠(日記を読む友人)によって、フエンテスは二つの読みを開いたままにする。フィリベルトが気が狂ったのか、それとも神は本当にいるのか。最後の場面は何も決めず、すべてを決める。友人が棺を持って家に着くと、ドアを開けるのは、ガウンを着て安物のローションと化粧をした“un indio amarillo”で、遺体を地下室に運ぶようにと言う。</p>
      <p>主題は<i>el tiempo lineal y el tiempo circular</i>だ。近代的で官僚的なメキシコは、アステカの過去は死んでいて収集できるものだと思い込んでいるが、過去は水と服従を求めて戻ってくる。フエンテスのメキシコは、二つの時間を同時に生きている。フィリベルトが起こることに恐怖するので、この物語は厳密な魔術的リアリズムというより幻想文学だ。</p>
      ${terms("realismo mágico, ambigüedad, desdoblamiento, flashback, personificación, atmósfera, prefiguración, símbolo, suspenso · 主題:el tiempo y el espacio, la trayectoria y la transformación, las relaciones de poder")}`,
    cam: { target: [ST.chac + 1, 0.6, 0], az: 8, el: 20, dist: 52 }, lit: 'chacmool', look: {}, scene: 'chac',
    fig: "石が肉に変わる",
  },
  {
    kicker: "1.E", title: "La noche boca arriba", sub: "フリオ・コルタサル『Final del juego』(1956年):二つの面、一人の男",
    body: `
      <p class="lede">バイクに乗った若い男が、道を渡る女性をよけようとして転倒する。病院で腕を折ったまま、彼は夢を見る。自分はモテカ人で、沼とジャングルを逃げ、アステカ人に<i>guerra florida</i>、つまり生贄にする捕虜を得るための“花の戦い”で追われている。</p>
      <p>物語は二つの面を交互に行き来し、図の歩みもそうなっている。事故、病院、ジャングル、病院、逃走、石。どちらの面も、もう一方から目覚める。そのつなぎ目は感覚的だ。におい、熱、暑さ、あおむけに横たわること。これらがこの作品に対するCEDの用語、<i>ambiente</i>、<i>atmósfera</i>、<i>sinestesia</i>、<i>suspenso</i>だ。</p>
      <p>物語が始まる前に、エピグラフが枠を定める。</p>
      ${line("“Y salían en ciertas épocas a cazar enemigos; le llamaban la guerra florida.”", W.noche)}
      <p>最後に逆転が来る。生贄の石の上にあおむけになったモテカ人は、本当の夢はもう一つのほうだったと悟る。巨大な都市、脚のあいだでうなる金属の虫。二つの面は入れ替わる。図で各ループの終わりに起こるのと同じだ。近代の世界のほうを現実と信じていた読者は、不意をつかれる。</p>
      <p>これがブームの能動的な読者の働きだ。コルタサルはこちらに思い込ませてから、訂正する。円環の構造がアステカの時間と現代の時間を結ぶ。男が二人に分かれる<i>desdoblamiento</i>は、この物語を「Borges y yo」や「Chac Mool」と結びつける。</p>
      ${terms("ambigüedad, desdoblamiento, flashback, ambiente, atmósfera, sinestesia, suspenso · 主題:el tiempo y el espacio, el tiempo lineal y el tiempo circular, la construcción de la realidad")}`,
    cam: { target: [ST.noche, 2, 1], az: -10, el: 18, dist: 46 }, lit: 'hombre', look: {}, scene: 'noche',
    fig: "二つの面と、その逆転",
  },
  {
    kicker: "2.B", title: "La siesta del martes", sub: "ガブリエル・ガルシア=マルケス『Los funerales de la Mamá Grande』(1962年):町のまなざしの下の尊厳",
    body: `
      <p class="lede">貧しい女性と12歳の娘が、二人とも喪服で、バナナの産地を抜ける列車に乗り、知り合いのいない暑い町へ向かう。二人はシエスタの時間、すべてが閉まっているころに着き、墓地の鍵をもらうために司祭館へ行く。</p>
      <p>理由は、読者にはゆっくりとしかわからない。前の週、一人暮らしの未亡人が、夜に戸をこじ開けようとした若い男を撃った。その男はこの女性の息子、カルロス・センテーノで、ボクサーから泥棒になった人だ。彼は名もなく町の墓地に眠っている。落ち着かない司祭が彼女に質問する。彼女は恥じることなく、涙もなく答える。彼女の唯一の説明は、ほかの人が食べるのに必要なものを決して盗んではいけないと息子に教えた、ということだ。</p>
      ${line("“Yo le decía que nunca robara nada que le hiciera falta a alguien para comer.”", W.siesta)}
      <p>語りはおもに外からのもの(<i>narrador observador</i>)だ。彼女の動かない姿、手、娘に靴をはかせるようすが見え、そこから悲しみと尊厳を読み取る。<i>ambiente</i>(暑さ、人通りのない通り、シエスタ)は、最後に町のまなざしに変わる。人々は窓や戸口に集まって見つめる。司祭の妹が傘を差し出す。母親は娘の手を取り、通りへ歩き出す。彼女が歩くと、図では窓が見物人で埋まっていく。</p>
      <p>CEDはこの作品を<i>las divisiones socioeconómicas</i>と<i>el sistema patriarcal</i>の下に入れている。町とその教会に対する、貧しいよそ者だ。その<i>realismo</i>と<i>verosimilitud</i>に注目したい。魔法はまったくない。<i>Cien años de soledad</i>の作者の作品なのに。</p>
      ${terms("descripción, ambiente, flashback, diálogo, narrador observador, realismo, verosimilitud · 主題:las sociedades en contacto, las divisiones socioeconómicas, las relaciones familiares, el sistema patriarcal")}`,
    cam: { target: [ST.siesta, 1, 0], az: -8, el: 30, dist: 52 }, lit: 'madre', look: {}, scene: 'siesta',
    fig: "シエスタの時間の散歩",
  },
  {
    kicker: "1.B", title: "El ahogado más hermoso del mundo", sub: "ガルシア=マルケス(1968年。La increíble y triste historia…、1972年所収):作り直された村",
    body: `
      <p class="lede">不毛な岬にいた子どもたちが、浜に打ち上げられた溺死体を見つける。その男は巨大で、どんな男よりも重く、どんな戸口よりも背が高い。約${M.HOUSES}軒の家がある村の女たちは、彼の体を洗い、彼がこれまで見たこともないほど美しい男でもあることに気づく。</p>
      <p>女たちは彼の生涯を思い描く。彼の名はエステバンにちがいないと決め、服を縫い、彼が自分たちの戸口をくぐるのに身をかがめなければならなかったはずだと想像する。最初、男たちはやきもちを焼き、いらだつ。だがやがて、男たちも心を奪われる。村は、できるかぎり立派な葬式を彼に営み、自分たちの中から親族を選び、彼を海に返す。</p>
      <p>大切なのは、その変化だ。エステバンのあと、村人たちは自分たちの家が狭すぎ、中庭が殺風景だったと知る。家を明るい色で塗り、戸口を広げ、崖に花を植え、通りかかる船にこの場所がわかるようにしよう。図では、村人が見つめるにつれて溺れた男が大きくなり、続いて家が塗り直され、広げられる。物語の最後の言葉は、その村を“el pueblo de Esteban”と呼ぶ。</p>
      <p>これは最も純粋な形の<i>realismo mágico</i>で、決して疑わない<i>narrador observador</i>が語る。中心となる技法は<i>hipérbole</i>(誇張)だ。彼の大きさ、美しさ、女たちの悲しみが際限なく大きくなり、その誇張が<i>el individuo y la comunidad</i>という主題を運ぶ。よそ者は、たとえ死んでいても、共同体が自分自身をどう見るかを変えることができる。副題は“un cuento para niños”(子どものための物語)だ。</p>
      ${terms("descripción, ambiente, diálogo, narrador observador, hipérbole, desdoblamiento · 主題:las relaciones interpersonales, el individuo y la comunidad, la trayectoria y la transformación")}`,
    cam: { target: [ST.ahogado, 1, 1.6], az: 0, el: 34, dist: 52 }, lit: 'ahogado', look: {}, scene: 'ahogado',
    fig: "溺れた男と村",
  },
  {
    kicker: "1.F", title: "Dos palabras", sub: "イサベル・アジェンデ『Cuentos de Eva Luna』(1989年):言葉の力",
    body: `
      <p class="lede">Belisa Crepusculario chose her own name. Born into extreme poverty, she survives a drought, discovers that words can be sold, learns to read and write, and travels from fair to fair selling them: verses, love letters, insults, dreams.</p>
      <p>The opening insists on that choice: the name was not given at her baptism or picked by her mother; she went looking for it herself. A woman who names herself is already a woman who makes things with words.</p>
      <p>One day the men of a feared Colonel kidnap her. The Colonel, tired of war, wants to become President, and needs a speech. Belisa writes it; the crowds that hear it are won over. As a gift, she whispers to him <b>two secret words</b> for his use alone. The reader is never told what they are. The Colonel cannot forget them, or her; his man, el Mulato, brings Belisa back so that she will “return his manhood”, and the story ends as she takes the Colonel’s hand.</p>
      <p>The figure separates the two kinds of language: the speech goes out to everyone (paper tokens to the crowd); the two words go only to him (red). The implied meaning is that public words win power, but private words win the person. The withheld words are the story’s <i>ambigüedad</i>: the reader fills them in.</p>
      <p>Allende writes after the Boom, but inherits its devices: a storyteller’s <i>narrador omnisciente</i>, <i>hipérbole</i>, a hint of the marvelous. She turns them toward <i>la construcción del género</i>: a poor woman, armed only with words, tames a warlord.</p>
      ${terms("ambiente, atmósfera, diálogo, narrador omnisciente, hipérbole, crónica, gradación, trama, desenlace · 主題:la construcción del género, la sexualidad, las relaciones de poder, la comunicación o falta de comunicación, el proceso creativo")}`,
    cam: { target: [ST.palabras, 1.4, 0], az: -4, el: 22, dist: 46 }, lit: 'dospalabras', look: {}, scene: 'palabras',
    fig: "みんなに向けた演説、一人に向けた二つの言葉",
  },
  {
    kicker: "3.A", title: "テキストの比較を書く", sub: "Q4:必読作品と、見たことのない作品を並べる",
    body: `
      <p class="lede">自由記述の第4問は、一つの主題について2つのテキストを示す。必読作品の抜粋と、リストにない作品だ。それぞれがその主題をどう展開しているかを比べるのに、約${M.EXAM.q4Min}分ある。それぞれで少なくとも一つの文学技法を分析する。採点は${M.EXAM.q4Pts}点満点で、内容が1–5点、言語が1–5点。スペイン語で書く。</p>
      <p>パブリックドメインの詩、ルベン・ダリオの“Lo fatal”と、主題<i>la introspección</i>で練習しよう。</p>
      ${poem(M.FATAL, "ルベン・ダリオ「Lo fatal」、<i>Cantos de vida y esperanza</i>(1905年)")}
      <p>まず、それぞれのテキストの技法に印をつける(赤い行)。ダリオでは、冒頭の比較。ほとんど、あるいはまったく何も感じない木と石をうらやむ(“no hay dolor más grande que el dolor de ser vivo”)。次に<i>polisíndeton</i>、つまり恐れに恐れを休みなく積み重ねる“y … y … y”の連なり。そして最後の開いた問い。「Borges y yo」では、自己が“yo”と“Borges”に分かれる<i>desdoblamiento</i>と、最後の一行の逆説。</p>
      <p>次に、すべての技法を主題に結びつけ(弧が青いブロックへ)、比較する。どちらの話し手も自分を見つめ、自己認識は痛みを伴うと気づく。ダリオの話し手は、そもそも意識があること自体に苦しむ。ボルヘスの語り手は、自分と区別のつかない公的な人物になっていくことに苦しむ。どちらも不確かさで終わる。“¡y no saber a dónde vamos, / ni de dónde venimos!”と“no sé cuál de los dos…”。</p>
      <p>最後に主張。2つの要約ではなく、比較にする。</p>
      ${essay("Tanto Darío como Borges presentan la introspección como una herida: en “Lo fatal” el polisíndeton acumula el miedo de la conciencia, y en “Borges y yo” el desdoblamiento hace que el yo se pierda en su propia imagen pública.")}`,
    cam: { target: [ST.compara, 1.6, 0.6], az: 0, el: 14, dist: 46 }, lit: 'tema', look: {}, scene: 'compara',
    fig: "2つのテキスト、一つの主題",
  },
];

const nowBoom = s => M.WORKS[M.boomK(M.U(s, 'boom'))];
export const PLATES = {
  map: { text: "紙のレリーフで作ったラテンアメリカ。この単元の作家たちが暮らし、書いた場所。", facts: () => [['authors', `${new Set(M.WORKS.map(w => w.author)).size}`], ['works', `${M.WORKS.length}`]] },
  countries: { text: "いま光っている作品の国が、赤く浮き上がる。", facts: s => [['now', `${nowBoom(s).title} · ${nowBoom(s).country}`]] },
  pins: { text: "物語の出身地、または舞台の近く。", facts: () => [...new Set(M.WORKS.map(w => w.city))].map(c => [c, M.WORKS.filter(w => w.city === c).map(w => w.author.split(' ').at(-1)).filter((a, i, x) => x.indexOf(a) === i).join(', ')]) },
  timeline: { text: `初版の年ごとの作品、${M.TL.from}–${M.TL.to}年。ブームの10年間は青。`, facts: () => M.WORKS.map(w => [`${w.year}`, w.title]) },
  yo: { text: "私的な自己:ブエノスアイレスを歩き、生きている人。", facts: () => [["彼の好み", "砂時計、地図、コーヒー、スティーヴンソン"]] },
  borges: { text: "名声に押し上げられた公的な作家:人名辞典にのっている名前。", facts: () => [["彼が受け取るもの", "役者の小道具に変えられた好み"]] },
  pagina: { text: "いま読んでいるページ:二人のどちらかが書いたが、語り手にはどちらかわからない。", facts: () => [['device', 'paradoja']] },
  gustos: { text: "語り手の好みが、一つずつボルヘスへ渡っていく。", facts: () => M.TASTES.map((t, i) => [`${i + 1}`, t]) },
  pregunta: { text: "最後の一行の問い。答えは出ない。", facts: () => [['effect', 'ambigüedad']] },
  linajes: { text: `ダールマンの二人の祖父:ドイツ人の牧師ヨハネス・ダールマン(${M.SUR.arrived}年に来た)と、辺境で槍に刺されたフランシスコ・フローレス。彼はクリオーリョのほうを選ぶ。`, facts: () => [['blue', "ヨーロッパ、本"], ['red', "クリオーリョの過去"]] },
  ciudad: { text: "ブエノスアイレス:彼が働く図書館と、死にかけるサナトリウム。", facts: () => [["を表す", 'civilización']] },
  tren: { text: "南へ向かう列車:都市を出て、時をさかのぼる。", facts: () => [["彼が読むもの", "千夜一夜物語"]] },
  llanura: { text: "平原:almacén、年老いたガウチョ、短剣、決闘。", facts: () => [["を表す", "barbarie、そして彼が選んだ死"]] },
  dahlmann: { text: "フアン・ダールマン。クリオーリョの祖父になることを夢見る図書館員。", facts: s => [['now', M.SUR.stops[Math.min(Math.floor(M.surU(M.U(s, 'sur')).walk * M.SUR.stops.length), M.SUR.stops.length - 1)]]] },
  sueno: { text: "二つ目の読み:彼はサナトリウムで死に、自分が望んだであろう死を夢に見ているのかもしれない。", facts: () => [['support', "サナトリウムの細部が南部でも繰り返される"]] },
  camino: { text: "夜の道。丘からトナヤへ向かう。", facts: () => [['light', "月だけ"]] },
  tonaya: { text: "医者のいるトナヤ:歩みの終わり。", facts: () => [['state', "Jalisco"]] },
  luna: { text: "月:父が歩く明かりであり、二人のひとつの影を落とす明かり。", facts: () => [['device', "ambiente, atmósfera"]] },
  padre: { text: "年老いて疲れ果てた父。罵りながら息子を担いでいる。", facts: () => [["彼が担ぐ", "亡き母のために"]] },
  hijo: { text: "父の肩の上のイグナシオ:泥棒で人殺し。黙っていて、着く前におそらく死んでいる。", facts: s => [['answering', M.perrosU(M.U(s, 'perros')).walk > 0.6 ? "もう…ない" : 'barely']] },
  perros: { text: "吠え声:最後になってやっと聞こえる。それが表していた希望が消えたときに。", facts: () => [["の象徴", "助け、町、希望"]] },
  casa: { text: "メキシコシティのフィリベルトの家と、その地下室。", facts: () => [["神がいる場所", "地下室"]] },
  agua: { text: "漏れた配管の水:雨の神の要素で、像に命を吹き込む。", facts: s => [['level', `${Math.round(100 * M.chacU(M.U(s, 'chac')).water)}%`]] },
  chacmool: { text: "ラ・ラグニージャで複製として買ったチャック・モール:石、次に苔、次に肉。", facts: s => [['now', M.chacU(M.U(s, 'chac')).flesh > 0.5 ? 'alive' : 'stone']] },
  acapulco: { text: "アカプルコ:フィリベルトは海へ逃げ、そこで溺れる。", facts: () => [["求め方", "日記を読む友人"]] },
  filiberto: { text: "フィリベルト。事務員で収集家。彼の日記が内側の物語だ。", facts: () => [['narration', "友人の枠の中にある日記"]] },
  diario: { text: "友人が読む日記:二つの読みを開いたままにする枠。", facts: () => [['readings', "狂気か、神が本当にいるのか"]] },
  ciudad2: { text: "都市と病院:バイク、事故、病棟。", facts: () => [["最初はこう読まれる:", 'reality']] },
  selva: { text: "guerra floridaのジャングルと、神殿の頂上の石。", facts: () => [["最初はこう読まれる:", "夢"]] },
  hombre: { text: "一人の男、二つの世界。それぞれがもう一方から目覚める。", facts: s => [['episode', M.EPISODES[M.nocheU(M.U(s, 'noche')).ep]]] },
  tiempo: { text: "場面の順序:都市は青、ジャングルは赤。", facts: () => M.EPISODES.map((e, i) => [`${i + 1}`, e]) },
  pueblo: { text: "シエスタで閉まった町。", facts: () => [['hour', "午後の早い時間"]] },
  casacural: { text: "司祭の家。彼女は墓地の鍵をたずねる。", facts: () => [["彼女がたずねるもの", "la llave del cementerio"]] },
  tren2: { text: "バナナ農園を抜ける列車。", facts: () => [['passengers', "母と娘"]] },
  madre: { text: "母:喪服で、背筋を伸ばし、息子を恥じていない。", facts: () => [["彼女の息子", "Carlos Centeno"]] },
  nina: { text: "娘、12歳。花を持っている。", facts: () => [["彼女が持つもの", "墓に供える花"]] },
  mirada: { text: "窓辺の町:好奇心と非難。", facts: s => [['watching', `${Math.floor(M.siestaU(M.U(s, 'siesta')).gaze * (M.WINDOWS + 6))}`]] },
  playa: { text: "不毛な岬と、エステバンを運び、また連れ去る海。", facts: () => [['before', "花はなく、戸口は狭い"]] },
  aldea: { text: `約${M.HOUSES}軒の家の村。彼のあとに塗り直され、広げられた。`, facts: s => [['changed', `${Math.round(100 * M.ahogadoU(M.U(s, 'ahogado')).paint)}%`]] },
  ahogado: { text: "溺れた男エステバン:誇張が体になったもの。", facts: () => [['device', 'hipérbole']] },
  mujeres: { text: "彼を洗い、名づけ、その生涯を思い描く女たち。", facts: () => [["彼らが彼に名をつける", "Esteban"]] },
  belisa: { text: "ベリサ・クレプスクラリオ、言葉の売り手。", facts: () => [["彼女が売るもの", "詩、手紙、悪口、夢"]] },
  coronel: { text: "大統領になりたく、彼女を忘れられなくなる大佐。", facts: () => [["彼の手下", "el Mulato"]] },
  discurso: { text: "彼女が彼のために書く演説:公の言葉、群衆に向けて。", facts: () => [['effect', "群衆は心をつかまれる"]] },
  pueblo2: { text: "演説を聞く群衆。", facts: () => [["彼らが聞くもの", "演説であって、二つの言葉ではない"]] },
  dospalabras: { text: "二つの秘密の言葉、彼女の贈り物:読者には決して明かされない。", facts: () => [['device', 'ambigüedad']] },
  fatal: { text: "ダリオ「Lo fatal」(1905年):必読リストにはない。赤:技法のある行。", facts: () => [['devices', "比較、polisíndeton、開いた問い"]] },
  borgesyo: { text: "「Borges y yo」についてのあなたのメモ:試験では抜粋が出る。ここでは、あなたの要約。", facts: () => [['devices', "desdoblamiento, paradoja"]] },
  tema: { text: "設問が示す主題:la introspección。すべての技法がそれに結びつく。", facts: () => [['ties', `${M.FATAL_MARKS.length + 2}`]] },
  tesis: { text: "主張:2つのテキストがその主題をどう展開するかを比べる1文。", facts: () => [['scored', `内容 1–5、言語 1–5`]] },
};
