// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Public-domain poems (Lorca's 1928 romance, Storni's 1919 poem) are
// quoted whole from the first editions named in model.js. The copyrighted works of the unit (La casa de Bernarda Alba,
// Dragún, Neruda, Guillén, Morejón, Julia de Burgos) are described in Atlas's own words, with at most one line quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
// a model sentence for an answer, in Spanish as the exam asks
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));

export const PAGES = [
  {
    kicker: "第6章", title: "Teatro y poesía del siglo XX", sub: "舞台、バラード、そして分裂した自己",
    body: `
      <p class="lede">コースの第6単元は、${W.storni.year}年から${W.morejon.year}年のあいだに書かれた8つの作品を集めています。マドリードとグラナダからハバナ、サンファン、ブエノスアイレスまで、戯曲2作品と詩6作品です。前衛、内戦、独裁、革命を経た1世紀から生まれました。</p>
      <p>図は、この世紀を一本の線に沿ってたどり、各作品を書かれた場所にピンで留めます。スペインでは、1920年代の詩人たち（のちの <i>Generación del 27</i>）が、バラードのような古いスペインの形式を、前衛（<i>las vanguardias</i>）の衝撃的なイメージと結びつけました。フェデリコ・ガルシア・ロルカもその一人です。スペイン内戦（${M.WAR[0]}～${M.WAR[1]}年）がその世界を終わらせました。ロルカは、<i>La casa de Bernarda Alba</i> を書き上げた数週間後の${M.LORCA_DIED}年に、グラナダ近郊で銃殺されました。カリブ海では、ニコラス・ギジェンと、のちのナンシー・モレホンが、キューバ史のアフリカ側の半分を詩に書き込みました。${M.REVOLUTION}年にはキューバ革命が政権を握ります。女性詩人たち（アルゼンチンのアルフォンシーナ・ストルニ、プエルトリコのフリア・デ・ブルゴス）は、社会が自分たちに用意した役割を問い直しました。</p>
      <p>必読リストの作品：ロルカの <i>La casa de Bernarda Alba</i> と「Prendimiento de Antoñito el Camborio en el camino de Sevilla」。オスバルド・ドラグンの <i>El hombre que se convirtió en perro</i>。パブロ・ネルーダの「Walking around」。ギジェンの「Balada de los dos abuelos」。モレホンの「Mujer negra」。ブルゴスの「A Julia de Burgos」。ストルニの「Peso ancestral」。</p>
      <p>これらを貫く主題はCEDのものです。<i>la construcción del género</i>（ジェンダーの構築）と <i>el sistema patriarcal</i>、<i>las sociedades en contacto</i>（接触する社会）、<i>las relaciones de poder</i>（権力）、<i>la dualidad del ser</i>（分裂した自己）。戯曲には固有の用語もあります。<i>acotaciones</i>（ト書き）、<i>público</i>（観客）、<i>acto</i>、<i>tragedia</i>、<i>las tres unidades</i>（三一致の法則）。</p>`,
    cam: { target: [ST.map - 1, 0, 4], az: 0, el: 58, dist: 92 }, lit: 'works', look: {}, scene: 'map',
    fig: "地図と世紀の上の8つの作品",
  },
  {
    kicker: "2.E", title: "La casa de Bernarda Alba", sub: "女たちの家、母の支配、そして名誉の代償",
    body: `
      <p class="lede">ロルカは、${M.ACTS}幕の悲劇で「drama de mujeres en los pueblos de España」という副題をもつ <i>La casa de Bernarda Alba</i> を、殺される2か月前の${M.LORCA_DIED}年6月に書き上げました。初演は${M.PREMIERE}年のブエノスアイレスでした。（この戯曲は著作権が続いているため、ここでは引用せず、説明します。）</p>
      <p>筋は単純です。2度目の夫の葬儀のあと、${M.BERNARDA_AGE}歳のベルナルダは、自分と未婚の5人の娘を、${M.MOURNING_YEARS}年間の喪（<i>luto</i>）のあいだ家に閉じ込めます。長女アングスティアス（${M.DAUGHTERS[0][1]}歳）は父の財産を相続したので、村の若者ペペ・エル・ロマーノが彼女と結婚することになります。しかし彼は、夜、末娘アデラ（${M.DAUGHTERS[4][1]}歳）の窓辺で彼女に言い寄ります。やはり彼を愛するマルティリオが見ています。アデラが母に逆らって杖を折ると、ベルナルダはペペに向けて発砲し、マルティリオは彼が死んだと言い、アデラは首をつります。ベルナルダは娘に処女の服を着せるよう命じ、沈黙を求めて劇を閉じます。</p>
      <p>演劇として読みましょう。<b>舞台</b>は変わりません。一つの家、白い壁、格子窓。ロルカは <i>las tres unidades</i>（一つの場所、短い時間、一つの筋）にほぼ従うので、観客は女たちとともに閉じ込められます。男たちは決して現れません。ペペ・エル・ロマーノは話題にのぼるだけで、壁の向こうの存在です。ト書き（<i>acotaciones</i>）と物は<b>象徴</b>になります。ベルナルダの杖（<i>el bastón</i>）は彼女の権威、アデラの緑のドレスは欲望と反抗、第3幕で壁を蹴る種馬は、この家が抱えきれない情熱です。</p>
      <p>主題はCEDの <i>sistema patriarcal</i> と <i>construcción del género</i> です。一人の女が、男の名誉の掟を自分の娘たちに押しつけ、何より隣人がどう言うか（<i>la imagen pública y la imagen privada</i>）を気にします。その <i>falla trágica</i>（悲劇的欠陥）はベルナルダの誇りで、最後の言葉は彼女の命令です。「¡Silencio!」</p>
      ${essay("En <i>La casa de Bernarda Alba</i>, Lorca convierte la casa cerrada en el símbolo de una sociedad que sacrifica el deseo de las mujeres a la apariencia del honor.")}`,
    cam: { target: [ST.house, 1.8, 0], az: -6, el: 22, dist: 40 }, lit: 'bernarda', look: {}, scene: 'house',
    fig: "白い家と、扉のところの娘",
  },
  {
    kicker: "1.E", title: "El hombre que se convirtió en perro", sub: "ドラグンの、俳優のための物語：貧しさが男を犬に変える",
    body: `
      <p class="lede">アルゼンチンの劇作家オスバルド・ドラグンは、<i>El hombre que se convirtió en perro</i> を、短い「語られるための」劇 <i>Historias para ser contadas</i>（${W.dragun.year}年）の一つとして書きました。（著作権あり：ここでは説明します。）</p>
      <p>まず見るべきは形式です。演じるのは${M.ACTORS}人、男優3人と女優1人で、何もない舞台に出てきて、観客に物語を語ると告げます。彼らは全員で、すべての役を演じ、私たちの目の前で役を替えます。男、その妻、上司たち、夜警、語り手たち。本物らしく見せようとするものは何もありません。ここでのCEDの用語は <i>personaje</i>、<i>ambiente</i>、<i>acotaciones</i>、<i>público</i>、<i>diálogo</i>、<i>ironía</i>、<i>sátira</i>、<i>hipérbole</i> です。</p>
      <p>物語：仕事を探す男は見つけられずにいますが、やがて工場が、死んだ番犬の仕事を申し出ます。家族に金が要るので、彼はそれを引き受けますが、それでも暮らしていくには足りません。彼は犬小屋で眠り、骨に慣れ、四つんばいで歩き、吠えることを覚え、少しずつ、ほかのものにはなれなくなります。最後には、身ごもった妻に向き合えず、吠えながら走り去ります。</p>
      <p>この戯曲は<b>不条理劇</b>（<i>teatro del absurdo</i>）に属します。ありえない出来事が、平板な日常の論理で語られます。誇張（<i>hipérbole</i>）こそが要点です。文字どおり犬になることは、品位を傷つける仕事と貧困への恐れが人間に何をするかを、ドラグンが示す方法です。上司たちの丁寧さは <i>ironía</i> で、全体は、働く人より仕事を重んじる社会への <i>sátira</i> です。CEDはこれを <i>las divisiones socioeconómicas</i> と <i>las relaciones de poder</i> の主題と組み合わせ、同じく飢えと主人の物語である <i>Lazarillo de Tormes</i> と比べています。</p>
      ${essay("Dragún usa la hipérbole del teatro del absurdo para mostrar que un trabajo degradante puede quitarle a un hombre su humanidad.")}`,
    cam: { target: [ST.dog, 1.6, 0], az: -8, el: 20, dist: 36 }, lit: 'man', look: {}, scene: 'dog',
    fig: "一人の男、犬小屋、そしてそれを語る俳優たち",
  },
  {
    kicker: "1.B", title: "Prendimiento de Antoñito el Camborio", sub: "ロルカのジプシー・バラード：道で逮捕される誇り高い男",
    body: `
      <p class="lede"><i>Romancero gitano</i>（${W.lorca1.year}年）は、アンダルシアのロマ（<i>gitanos</i>）を、<i>romance</i> という古いバラードの形で語り直します。中世の語り手が決して作らなかったようなイメージが使われています。女優マルガリータ・シルグに捧げられたこの詩は、一つの逮捕を語ります。</p>
      ${poem(M.ROMANCE, "フェデリコ・ガルシア・ロルカ「Prendimiento de Antoñito el Camborio en el camino de Sevilla」、<i>Romancero gitano</i>(1928年)")}
      <p>物語は <i>romance</i> のものです。途中から始まり（<i>in medias res</i>）、道の上で、名前、家系（「hijo y nieto de Camborios」）、柳の杖が示されます。アントニオは優雅で、怠惰で、誇り高い男で、水が金色になるまでレモンを川に投げます。そして「bajo las ramas de un olmo」で、地方の治安警備隊が彼を「codo con codo」、腕を縛って捕らえます。詩に再び現れたとき、彼は「sin vara de mimbre / entre los cinco tricornios」です。</p>
      <p>第3の部分を誰が語っているのかは、はっきりしません。彼を嘲る警備隊か、彼の民の声か、詩人です。いずれにしても、アントニオが本当のカンボリオではないと責めます。本当のカンボリオなら戦っただろう、と（「una fuente / de sangre con cinco chorros」）。「¡Se acabaron los gitanos / que iban por el monte solos!」は、もっと自由だった古い世界を悼み、「tiritando bajo el polvo」するナイフは、失われた勇気です。</p>
      <p>主題はCEDの <i>las relaciones de poder</i> と <i>las sociedades en contacto</i> です。三角帽をかぶった国家が、周縁の民に対峙します。結末は皮肉でそれを語ります。警備隊員は「beben limonada todos」、一方、空は「reluce / como la grupa de un potro」、アントニオにはない自由さで輝いています。</p>
      ${essay("Lorca enfrenta la libertad orgullosa del gitano con el orden de la Guardia Civil, y la detención de Antonio se vuelve la derrota de todo un pueblo.")}`,
    cam: { target: [ST.road, 1.2, 0], az: -6, el: 26, dist: 50 }, lit: 'antonio', look: {}, scene: 'road',
    fig: "セビリャへの道、ニレの木、そして5人の警備隊",
  },
  {
    kicker: "1.C", title: "romance とその響き", sub: "8音節、そして偶数行ごとの一つの母音の響き",
    body: `
      <p class="lede"><i>romance</i> は、8音節の行（<i>versos octosílabos</i>）からなる任意の長さの詩で、偶数行に <i>rima asonante</i>（母音韻：最後の強勢のある母音以降の母音が同じ）をもち、奇数行は自由（<i>verso blanco</i>）です。スペイン最古の民衆的な形式で、中世の「Romance de la pérdida de Alhama」（第1単元）の形式です。</p>
      <p>図のとおりに<b>音節を数えましょう</b>。「${M.OCTO.syl.join('-')}」：${M.OCTO.syl.length}。最後の強勢は${M.OCTO.stress}番目の音節「-re-」に来るので、この行は <i>llano</i> で、書かれたとおりに数えます。「${M.OCTO2.syl.join('-')}」も${M.OCTO2.syl.length}です。「-jo y」が一つの音節につながるからで、これが <i>sinalefa</i>（語の境の二つの母音が1つに聞こえる）です。</p>
      <p><b>母音韻を聞きましょう。</b>偶数行は Camborios、toros、garboso、ojos、redondos、oro、olmo、codo で終わります。すべて強勢のある ó のあとに o が続きます（${M.ASSONANCE}）。詩は最後の語「potro」までこの響きを保ちます。奇数行（Heredia、mimbre、luna、bucles）は、まったく韻を踏みません。</p>
      <p>分析で大切な理由：安定した8音節の拍と、繰り返される ó-o は、詩に、声に出して歌われる古いバラードの響き（<i>la tradición oral</i>）を与えます。一方でイメージは新しいものです。「moreno de verde luna」の男、「colgada a un hombro」の夕べ。民衆的な形式と前衛的な隠喩のこの融合がロルカの印で、時代を答えさせる問いでは手がかりになります。</p>
      <p>この詩についてのCEDのほかの用語：<i>voz poética</i>（語り手）、<i>símbolo</i>、<i>imagen</i>、<i>alusión</i>、<i>ambigüedad</i>（誰がアントニオを嘲っているのか）、<i>verosimilitud</i>。</p>`,
    cam: { target: [ST.meter - 1.5, 3.2, 0], az: 0, el: 6, dist: 40 }, lit: 'count', look: {}, scene: 'meter',
    fig: "octosílabo を数える。母音韻を結ぶ",
  },
  {
    kicker: "1.F", title: "Walking around", sub: "ネルーダ：人間でいることに疲れた男",
    body: `
      <p class="lede">チリのパブロ・ネルーダは、領事として海外にいた時期に「Walking around」（<i>Residencia en la tierra</i> 所収、マドリード、${W.neruda.year}年）を書きました。この詩は著作権が続いており、有名な第1行は「Sucede que me canso de ser hombre.」です。</p>
      <p>語り手は都市を歩きます。仕立屋や映画館に入り、理髪店、病院、整形外科用品店、戸口や窓の前を通ります。見えるものは何も美しくなく、何も彼のものではありません。都市は、売り物の列と、人のいない身体や服の列として現れます。彼は暴力と逃走を願い、歩くにつれてイメージはますます不穏になります。</p>
      <p>技法が疎外感を感じさせます。<b>自由詩</b>（<i>verso libre</i>）：疲れた歩みのように動く、長く無韻の行。<b>首句反復</b>（<i>anáfora</i>）：行が次々と同じ「Sucede que…」で始まり、詩は何度も最初に戻ってどこにも行き着きません。接続詞のない（<i>asíndeton</i>）、あるいは多すぎる（<i>polisíndeton</i>）<b>列挙</b>（<i>enumeración</i>）が、ものを積み上げます。ばらばらの身体の<b>シュールなイメージ</b>（<i>imágenes</i>）は、現代都市で崩れていく自己を示します。</p>
      <p>CEDの主題は <i>la dualidad del ser</i> と <i>la construcción de la realidad</i> です。自分自身の身体と都市のなかで、よそ者になっている自己。英語の題そのものが手がかりです。語り手は外国人で、目的もなくさまよっています。</p>
      ${essay("En “Walking around”, la anáfora y la enumeración convierten el paseo por la ciudad en una experiencia de alienación.")}`,
    cam: { target: [ST.city - 2, 1.6, 0], az: -10, el: 26, dist: 48 }, lit: 'walker', look: {}, scene: 'city',
    fig: "店の並ぶ通りを歩く男",
  },
  {
    kicker: "2.A", title: "ギジェンとモレホン：キューバのアフリカ", sub: "二人の祖父と、世紀を越える女",
    body: `
      <p class="lede">二つのキューバの詩は、カリブ海のアフリカにつながる根を、その歴史の中心に据えます。どちらも著作権が続いているので、ここでは説明します。</p>
      <p><b>ニコラス・ギジェン「Balada de los dos abuelos」（${W.guillen.year}年）。</b>詩は「Sombras que sólo yo veo」で始まります。語り手には、アフリカ人とスペイン人の二人の祖父が寄り添っています。それぞれが、固有のイメージ（一方には太鼓、密林、奴隷船の鎖、他方には鎧、金、商い）と固有の痛みで描かれます。詩は、征服と奴隷制の彼らの歴史から、語り手が二人を引き合わせ、二人が抱き合って歌う瞬間へ進みます。キューバの <i>mestizaje</i>（アフリカとスペインが混ざった遺産）が、一人の生きた人になります。技法：<i>estribillo</i>（リフレイン）、<i>aliteración</i>、<i>elementos auditivos</i>（太鼓の音）、<i>gradación</i>。</p>
      <p><b>ナンシー・モレホン「Mujer negra」（${W.morejon.year}年）。</b>第1行「Todavía huelo la espuma del mar que me hicieron atravesar」が、何世代もの黒人女性の代わりに語る一つの「yo」によって語られる歴史を始めます。大西洋を運ばれ、奴隷にされ、丘の自由な集落へ逃げ（<i>cimarrona</i>）、独立戦争で戦い、最後に革命とともにシエラから下りてくる。所有されていた声は、自分の土地と歴史の持ち主として終わります。技法：<i>verso libre</i>、<i>gradación</i>、一人の女でありながら多くの女である声。</p>
      <p>CEDはこれらを <i>las sociedades en contacto</i> と <i>el tiempo y el espacio</i> のもとにまとめています。比較では、声（二人の祖先を一つにする孫、祖先<i>そのもの</i>である女）と、時間（歴史の外での出会い、歴史を貫く行進）に注目しましょう。</p>`,
    cam: { target: [ST.abuelos - 0.5, 1.8, 0], az: -4, el: 20, dist: 58 }, lit: 'woman', look: {}, scene: 'abuelos',
    fig: "二人の祖父が出会い、一人の女が自分の歴史を登る",
  },
  {
    kicker: "1.D", title: "A Julia de Burgos", sub: "詩人が、もう一人の自分に語りかける",
    body: `
      <p class="lede">プエルトリコのフリア・デ・ブルゴスは、「A Julia de Burgos」を <i>Poema en veinte surcos</i>（${W.burgos.year}年）で発表しました。著作権が続いており、第1行は「Ya las gentes murmuran que yo soy tu enemiga」です。</p>
      <p>この詩は一人の人間の分裂で、CEDが <i>desdoblamiento</i>（二重化）と呼ぶものです。題は詩人を指し、語り手は「tú」に語りかけます。社会が見て認めるフリア・デ・ブルゴス、きちんとした貴婦人、夫に属する妻、他人のために着飾り化粧をし、人がどう言うかに支配される女です。語り手の「yo」は、彼女の本当の自己、詩人です。自由で、誰にも所有されず、感情と思考でできています。</p>
      <p>構造は長い<b>対比</b>（反対のものの <i>yuxtaposición</i>）です。ほとんどすべての行が、「tú eres…」を「yo…」に対置します。イメージは、巻き毛に化粧をした冷たい社会の人形を、裸で燃える自己と対置します。最後に、二人はもはや共に生きられず、語り手は群衆が立ち上がり、自分もその中で行進し、「tú」は取り残される情景を思い描きます。</p>
      <p>主題：<i>la dualidad del ser</i>、<i>la construcción del género</i>、<i>el sistema patriarcal</i>。口調（<i>tono</i>）は「tú」に対して反抗的で軽蔑的です。CEDはこの詩を、ソル・フアナの「Hombres necios」（第3単元）、ストルニの「Peso ancestral」、ボルヘスの「Borges y yo」（第7単元）と比べています。いずれも、二つに分かれた自己です。</p>
      ${essay("Mediante el desdoblamiento del yo y el tú, Julia de Burgos separa la mujer que la sociedad exige de la poeta que ella elige ser.")}`,
    cam: { target: [ST.mirror, 1.6, 0], az: 0, el: 16, dist: 32 }, lit: 'self', look: {}, scene: 'mirror',
    fig: "鏡を挟んだ「yo」と「tú」",
  },
  {
    kicker: "1.E", title: "Peso ancestral", sub: "ストルニ：泣いてはならない男の涙",
    body: `
      <p class="lede">スイス生まれでアルゼンチンで育ったアルフォンシーナ・ストルニは、「Peso ancestral」を <i>Irremediablemente…</i>（${W.storni.year}年）で発表しました。短い3つの連からなります。</p>
      ${poem(M.PESO, "アルフォンシーナ・ストルニ「Peso ancestral」、<i>Irremediablemente…</i>（ブエノスアイレス、1919年）")}
      ${listen(M.PESO.filter(l => l).map(l => ['A', l]), { lang: 'es-AR', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p>この詩は <i>apóstrofe</i>（呼びかけ）です。語り手の女が、「tú」、つまり男に語りかけます。男は、自分の家の男たちは決して泣かなかった（「Eran de acero」）と話し、そう言いながら泣きます。彼の一粒の涙が彼女の口に落ち、それは彼女がこれまで飲んだ最悪の毒で、それがこんなに小さな杯から来るのです。最後の連で、彼女は自分が飲み込んだものを理解します。「Dolor de siglos」、つまり感じることを禁じられた何世代もの男たちの痛みと、それを共に担った女たちの痛みです。彼女の魂は「Todo su peso」を運べません。</p>
      <p>形式が意味を担っています。11音節の3行（<i>endecasílabos</i>：「${M.ENDECA.syl.join('-')}」）のあとに5音節の短い行（「${M.QUEBRADO.syl.join('-')}」）が来て、<i>pie quebrado</i>（折れた足）が各連を一撃で終わらせます。「Eran de acero.」「Así pequeño.」「Todo su peso.」偶数行は é-o の母音韻を共有します（abuelo, acero、veneno, pequeño、beberlo, peso）。繰り返される「Tú me dijiste」は首句反復で、涙は、受け継がれた男らしさの規範を表すこの詩の<b>象徴</b>です。</p>
      <p>主題：<i>la construcción del género</i> と <i>el sistema patriarcal</i>、ここでは両方の性を傷つけるものとして示されます。<i>perspectiva</i>：男の誇りは、その代償を払う女の目を通して見られます。題は、この重みが ancestral、つまり先祖伝来で、受け継がれたもので、選んだものではないと語ります。</p>
      ${essay("En “Peso ancestral”, Storni convierte una sola lágrima en el símbolo de un dolor heredado por los hombres y soportado por las mujeres.")}`,
    cam: { target: [ST.tear - 3.4, 2.2, 0], az: -4, el: 12, dist: 48 }, lit: 'tear', look: {}, scene: 'tear',
    fig: "鋼の男たち、一粒の涙、幾世紀もの重み",
  },
  {
    kicker: "2.C", title: "試験では:テキスト説明", sub: "作者と時代を答え、主題を説明する",
    body: `
      <p class="lede">記述問題の第1問（約${M.EXAM.q1Min}分、配点の${M.EXAM.q1Pct}%、${M.EXAM.q1Pts}点）は、必読作品の抜粋を、題も作者も示さずに出します。スペイン語で1段落に、作者と時代を示し、指定された主題が抜粋と作品全体の中でどう展開するかを説明します。</p>
      <p>図と同じように、「Prendimiento」の第3の部分を取り上げましょう。<b>形式の手がかり</b>：8音節と、偶数行の ó-o の母音韻なので、<i>romance</i> です。<b>世界の手がかり</b>：gitano、治安警備隊、セビリャ。<b>文体の手がかり</b>：震えるナイフ、子馬の背のような空。民衆的な形式の中の前衛的なイメージです。これらを合わせると、ロルカと <i>Romancero gitano</i>（${W.lorca1.year}年）、すなわち前衛、<i>Generación del 27</i> を指します。（2025年のガイドラインは、時代を正確に言い当てていれば、「siglo XX」や運動の名など、どれも認めます。）</p>
      <p>次に<b>主題</b>です。たとえば <i>las relaciones de poder</i> なら、抜粋の中でそれを示し（アントニオが「sin vara de mimbre / entre los cinco tricornios」であること、本当のカンボリオではないという嘲り）、それから詩全体に結びつけます（初めの逮捕、終わりの牢と警備隊のレモネード）。</p>
      <p>採点（2025年）：内容1～3と言語1～3。内容で3を取るには、主題の展開を適切な根拠で説明し、時代を正しく示します。2は作者か時代のどちらかを示し、ある程度の根拠で主題を論じます。1は主題に触れるだけです。言語は、語彙、文法、アクセント記号で判断されます。</p>
      ${essay("El fragmento pertenece al “Prendimiento de Antoñito el Camborio” de Federico García Lorca, del <i>Romancero gitano</i> (1928), época de las vanguardias. El tema de las relaciones de poder se desarrolla cuando Antonio, que antes iba libre “con una vara de mimbre”, aparece “entre los cinco tricornios”: la Guardia Civil le quita su libertad y su orgullo. La voz que lo acusa de no ser “legítimo Camborio” muestra que la derrota es de todo un pueblo, y al final de la obra los guardias “beben limonada” mientras él queda en el calabozo.")}`,
    cam: { target: [ST.explain - 1, 1.8, 0], az: -4, el: 12, dist: 44 }, lit: 'period', look: {}, scene: 'explain',
    fig: "手がかり、次に時代と作者、次に主題",
  },
];

const now = (s, key, f) => f(M.U(s, key));
export const PLATES = {
  land: { text: "スペインとアメリカ大陸、グラナダからブエノスアイレスまで：この単元の作品が書かれた場所。", facts: () => [['works', `${M.WORKS.length}`], ['span', `${M.WORKS[0].year}–${M.WORKS.at(-1).year}`]] },
  war: { text: `スペイン内戦（${M.WAR[0]}～${M.WAR[1]}年）：ロルカは、その最初の数週間の${M.LORCA_DIED}年に、グラナダ近郊で銃殺された。`, facts: () => [['began', `${M.WAR[0]}`], ['ended', `${M.WAR[1]}`]] },
  revolution: { text: `キューバ革命は${M.REVOLUTION}年に政権を握った。モレホンの「Mujer negra」はそれで終わる。`, facts: () => [['from', `${M.REVOLUTION}`]] },
  works: { text: "各ピンは一つの作品で、出版または完成した年に立ち上がる。", facts: s => { const y = M.mapYear(M.U(s, 'map')); const w = [...M.WORKS].reverse().find(x => x.year <= y); return [['year', `${Math.round(y)}`], ['latest', w ? `${w.who}, ${w.what}` : '—']]; } },
  century: { text: `この世紀、${M.ERA.from}～${M.ERA.to}年：スペインの戦争（赤）と、革命後のキューバ（青）。`, facts: () => [['war', `${M.WAR[0]}–${M.WAR[1]}`], ['revolution', `${M.REVOLUTION}`]] },
  house: { text: "劇全体で一つの舞台装置：ベルナルダの家の一室、白い壁、扉、通りに閉ざされた格子窓。", facts: () => [['acts', `${M.ACTS}`], ['unities', "一つの場所、短い時間、一つの筋"]] },
  pepe: { text: "ペペ・エル・ロマーノは、金のためにアングスティアスと婚約しながら、夜はアデラに言い寄る。彼は決して舞台に出ない。", facts: () => [['seen', 'never']] },
  bernarda: { text: `${M.BERNARDA_AGE}歳のベルナルダ：杖で支配し、何よりも村がどう言うかを恐れる。`, facts: s => [['mourning', `${M.MOURNING_YEARS} years`], ['now', now(s, 'house', u => M.houseU(u).turn > 0.5 ? "アデラに向かって回る" : 'watching')]] },
  daughters: { text: "アングスティアス、マグダレーナ、アメリア、マルティリオ。喪のあいだ家の中に留め置かれる。", facts: () => M.DAUGHTERS.slice(0, 4).map(([n, a]) => [n, `${a}`]) },
  adela: { text: `${M.DAUGHTERS[4][1]}歳のアデラ：緑のドレス、窓、折れた杖。彼女は閉じ込められない。`, facts: s => [['now', now(s, 'house', u => M.houseU(u).go > 0.5 ? "扉のところで" : "姉たちと")]] },
  stage: { text: "何もない舞台：本物らしく見せるものは何もない。俳優たちは観客に、これから物語を語ると告げる。", facts: () => [['performers', `${M.ACTORS}`]] },
  actors: { text: "ほかの演じ手がそれ以外の全員を演じる：上司たち、妻、夜警、語り手たち。", facts: () => [["各自の役", 'several']] },
  man: { text: "男（俳優1）：失業した彼は、死んだ番犬の仕事を引き受け、そしてそれになる。", facts: s => [['now', now(s, 'dog', u => M.dogU(u).fall > 0.8 ? "四つんばいで" : M.dogU(u).fall > 0.3 ? 'stooping' : "男")]] },
  kennel: { text: "彼が眠らなければならない犬小屋（la casilla）：仕事の家が彼の家になる。", facts: () => [['device', "hipérbole, ironía"]] },
  road: { text: "オリーブ畑を抜けるセビリャへの道、金色に染まった川、彼が捕らえられるニレの木。", facts: () => [['destination', "“a ver los toros”"]] },
  antonio: { text: "アントニオ・トレス・エレディア、「hijo y nieto de Camborios」：誇り高く、優雅で、戦わずに逮捕される。", facts: s => [['now', now(s, 'road', u => M.roadU(u).guards > 0.5 ? "“sin vara de mimbre”" : 'free')]] },
  guards: { text: `治安警備隊：三角帽${M.GUARDS}つ、田舎道に及ぶ国家の力。`, facts: () => [['count', `${M.GUARDS}`]] },
  romance: { text: "romance の最初の16行を棒として。青：母音韻をもつ偶数行。", facts: () => [['lines', `${M.ROMANCE.filter(l => l).length}`], ['meter', 'octosílabo']] },
  ties: { text: `${M.ASSONANCE}の rima asonante：偶数行すべてで、詩の最後の語まで。`, facts: () => M.EVEN.slice(0, 4).map(i => [`line ${i + 1}`, M.ROMANCE[i].replace(/[,.]$/, '').split(' ').at(-1)]) },
  count: { text: "2行を音節ごとに数える。赤：最後の強勢、7番目。", facts: () => [["1行目", M.OCTO.syl.join('-')], ["2行目", M.OCTO2.syl.join('-') + ' (sinalefa)']] },
  street: { text: "店とサービスのカタログとしての都市：物の世界で、そのどれも彼のものではない。", facts: () => [["描かれた店", `${M.SHOPS * 2}`]] },
  walker: { text: "歩き回る語り手。「de ser hombre」に疲れ、一歩ごとに小さくなる。", facts: s => [['walked', `${Math.round(100 * M.cityU(M.U(s, 'city')).walk)}%`]] },
  anaphora: { text: "首句反復：同じ書き出しが何度も繰り返され、詩は何度も最初に戻る。", facts: () => [['device', 'anáfora']] },
  grandfathers: { text: "ギジェンの二人の祖父、アフリカ人とスペイン人が、孫の中で出会う。", facts: () => [['theme', "las sociedades en contacto"]] },
  poet: { text: "語り手：二つの影を一人だけ見て、それらを引き合わせる。", facts: () => [['voice', "孫"]] },
  woman: { text: "モレホンの「yo」：多くである一人の女が、キューバの歴史を登る。", facts: s => { const k = Math.min(Math.floor(M.abuelosU(M.U(s, 'abuelos')).climb), M.STEPS.length - 1); return [['now', M.STEPS[k]]]; } },
  glass: { text: "鏡：desdoblamiento、二つに分かれた一人の女。", facts: () => [['device', 'desdoblamiento']] },
  public: { text: "「Tú」：他の人々に見えるフリア・デ・ブルゴス。夫、家族、社会に結ばれている。", facts: () => [["彼女への口調", 'scorn']] },
  self: { text: "「Yo」：詩人、本当の自己、詩を語る者。", facts: () => [["に属する", "誰にも渡さない"]] },
  peso: { text: "棒として並べた詩。青：各連を終える短い4行目（pie quebrado）。", facts: () => [['stanzas', `${M.STANZAS}`], ['lines', '11, 11, 11, 5']] },
  ancestors: { text: "父、祖父、その系譜の男たち：「Eran de acero.」", facts: () => [['cried', 'never']] },
  tu: { text: "「Tú」：自分の家の男は決して泣かないと誇り、そう言いながら泣く男。", facts: () => [["として呼びかけられる", 'apóstrofe']] },
  speaker: { text: "語り手：涙を飲み、「Dolor de siglos」を理解する。", facts: s => [['now', now(s, 'tear', u => M.tearU(u).weigh > 0.5 ? "その重みを負う" : "涙を受ける")]] },
  tear: { text: "涙：一滴、受け継がれた痛みの、この詩の象徴。", facts: () => [['size', "“Así pequeño”"], ['weight', "“Todo su peso”"]] },
  excerpt: { text: "問1が出すような抜粋：逮捕の場面で、題名も作者も示されない。", facts: () => [['lines', '14']] },
  clues: { text: "三つの手がかり：romance の形式、gitano と警官の世界、前衛的なイメージ。", facts: () => [['count', `${M.CLUES}`]] },
  period: { text: `時代と作者：ロルカ、Romancero gitano（${W.lorca1.year}）、前衛運動。`, facts: () => [['scored', "内容1～3"]] },
  theme: { text: "主題を、抜粋と作品全体の中で説明する。", facts: () => [['e.g.', "las relaciones de poder"]] },
};
