// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every number comes from model.js. Every passage is public domain, copied from the archive named in the comment
// beside it (model.js for the poems); "Las medias rojas" from Por esos mundos (1914) as reprinted in the Antología abierta
// de literatura hispana (LibreTexts): https://human.libretexts.org/Bookshelves/Languages/Spanish/Spanish_Literature_Bookshelf/
// Antologia_Abierta_de_Literatura_Hispana_(Ward)/13%3A_EMILIA_PARDO_BAZAN_(1851-1921_Espana)/13.2%3A_Las_medias_rojas
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

const prose = (paras, src) => `<blockquote lang="es" style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" lang="es" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
const essay = t => `<p lang="es" style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const stanzas = (ls, n) => ls.flatMap((l, i) => i && i % n === 0 ? ['', l] : [l]);
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));
const [ROM, REAL, NAT] = M.PERIODS;

export const PAGES = [
  {
    kicker: "第4章", title: "La literatura romántica, realista y naturalista", sub: "嵐、ツバメ、そして赤い靴下",
    body: `
      <p class="lede">The nineteenth century in Spanish literature runs from the Romantic cry of a poet facing a hurricane to the cool, almost clinical look of a novelist at a peasant kitchen. This unit of the course has three required works, one for each stage.</p>
      <p><b>Romanticismo</b> (Romanticism, roughly ${ROM.a}–${ROM.b}, a little earlier in the Americas than in Spain) puts the poet’s own feeling at the centre: the self, freedom, wild nature, the sublime. ${W.heredia.who} (born ${W.heredia.born}, died ${W.heredia.died}) dated ${W.heredia.what} September ${W.heredia.year}; he is often called the first Romantic poet of the Americas.</p>
      <p>${W.becquer.who} (born ${W.becquer.born}, died ${W.becquer.died}) writes later, as Romanticism fades: his <i>Rimas</i> were first printed in ${W.becquer.year}, the year after his death. They are short, intimate and musical, and they look ahead to modern poetry. Critics often call him <i>posromántico</i> (post-Romantic).</p>
      <p><b>Realismo</b> (Realism, roughly ${REAL.a}–${REAL.b}) and <b>Naturalismo</b> (Naturalism, roughly ${NAT.a}–${NAT.b}) turn from the self to society: ordinary people, observed in detail, and, in Naturalism, shaped by heredity and environment. ${W.pardo.who} (born ${W.pardo.born}, died ${W.pardo.died}) brought the debate on Naturalism to Spain with <i>La cuestión palpitante</i> (${M.CUESTION}); ${W.pardo.what} appeared in ${W.pardo.year}.</p>
      <p>The dates of movements are approximate and they overlap: a writer can be Romantic in one poem and realist in another. On the exam you are asked to <i>relacionar el texto con su período o movimiento</i>, so learn the features of each, not just the years.</p>`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 50, dist: 78 }, lit: 'works', look: {}, scene: 'map',
    fig: "スペイン文学の1世紀",
  },
  {
    kicker: "2.C", title: "ロマン主義と崇高", sub: "自己、自由、そして魂を映す自然",
    body: `
      <p class="lede">ロマン主義の文章は、激しく感じ、「yo」と言う人から始まります。自然はもはや穏やかで整った背景ではなく、荒々しく、広大で、意味に満ち、語り手の感情に呼応します。</p>
      <p>ロマン主義のテキストで見分けたい特徴：</p>
      <ul>
        <li><b>El yo</b>：一人称の詩の声（<i>voz poética</i>）で、その感情が主題です。</li>
        <li><b>La naturaleza</b>：嵐、海、廃墟、夜。自然はしばしば擬人化され（<i>prosopopeya</i>）、語り手の内面を映します。</li>
        <li><b>Lo sublime</b>（崇高）：恐怖の混じった美。見る者を圧倒すると同時に持ち上げるほど大きな力。</li>
        <li><b>La libertad</b>：規則、社会、形式からの自由。反逆者、無法者、亡命者。</li>
        <li><b>Exclamaciones</b> と修辞疑問：感情が統語を突き破る。</li>
      </ul>
      <p>図は、エレディアの詩のパターンを示しています。青い人物が詩の声です。嵐が来て、太陽を暗くし、大地を沈めますが、語り手は隠れず、嵐に向かって昇っていきます。同じ発想は、コースがこの詩と組み合わせる絵、カスパー・ダーヴィト・フリードリヒの <i>El caminante sobre el mar de nubes</i>（1818年ごろ）にもあります。霧の海の上の山頂に、一人の男が立っています。</p>
      <p>試験では、ロマン主義のテキストがあとの時代のテキストと並べられることがよくあります。問いましょう。語り手の感情が主題なのか（ロマン主義）、それとも世界が外から観察されているのか（写実主義）。</p>`,
    cam: { target: [ST.storm, 3.6, 0], az: -6, el: 10, dist: 52 }, lit: 'poeta', look: {}, scene: 'storm',
    fig: "嵐の前の自己",
  },
  {
    kicker: "1.C", title: "Heredia, “En una tempestad”", sub: "呼びかけ、擬人法、そして昇っていく声",
    body: `
      <p class="lede">詩は、熱帯のハリケーンを最初の息吹から猛威の極みまで追い、語り手の感情も、畏怖から恍惚、礼拝の涙へと、それとともに高まります。</p>
      ${poem(M.TEMPESTAD_1, "ホセ・マリア・エレディア「En una tempestad」（1822年）、第1連")}
      <p>詩は <b><i>apóstrofe</i></b>（呼びかけ）で始まります。語り手は、聞こえる人に話しかけるように、ハリケーンに直接「Huracán, huracán」と語りかけます。全体を通して、<b><i>prosopopeya</i></b>（擬人法）が嵐を一つの存在に変えます。「manto aterrador y majestoso」をまとった「Gigante de los aires」で、その腕は「de monte a monte」に届きます。太陽もまた震え、「vela en triste vapor su faz gloriosa」。</p>
      <p>嵐は神の戦車でもあります。「En las nubes retumba despeñado / El carro del Señor」。「llama la tempestad con sus bramidos」する雄牛と、「tiemblan y se esconden」する鳥たちは、嵐への二つの答え、反抗と恐れを示します。語り手はそのどちらも選びません。最後の連で、彼は「mundo vil y miserable」を忘れ、持ち上げられます。</p>
      ${poem(M.TEMPESTAD_8, "ホセ・マリア・エレディア「En una tempestad」（1822年）、最後の連")}
      <p>形式は内容に合っています。この詩は <i>silva</i> で、7音節と11音節の行（<i>heptasílabos</i> と <i>endecasílabos</i>）が自由に混ざり、長さの不揃いな詩節の段落をなしています。コースが <i>poema no estrófico</i> と呼ぶものです。行は突風のように伸び、途切れます。<b><i>Exclamaciones</i></b> と問い（「¿Al toro no miráis?」、「¿No le veis?」）が、読者を場面に引き込みます。</p>
      <p>コースはこの詩を、主題 <i>la naturaleza y el ambiente</i>、<i>el individuo en su entorno</i>、<i>el tiempo y el espacio</i> のもとに挙げています。2025年の試験のテキスト比較の小論文では、この詩の断片が、内省を主題として、ルベン・ダリオの「Lo fatal」と並べられました。</p>
      ${essay("Heredia convierte el huracán en un “Gigante de los aires” para que el yo poético, al enfrentarse a él, descubra en la naturaleza desatada la presencia de Dios y su propia grandeza.")}`,
    cam: { target: [ST.storm + 1, 4.2, 0], az: 8, el: 8, dist: 42 }, lit: 'huracan', look: {}, scene: 'storm',
    fig: "ハリケーンと詩人",
  },
  {
    kicker: "1.C", title: "Bécquer, Rima LIII", sub: "並行法、首句反復、そして pie quebrado",
    body: `
      <p class="lede">恋人が、自分のもとを去った女に語りかけます。ほかのものはすべて戻ってくる、と彼は言います。ツバメも、スイカズラも、愛の言葉さえも。しかし二人が分かち合ったものは戻りません。</p>
      ${poem(stanzas(M.RIMA, 4), "グスタボ・アドルフォ・ベッケル、Rima LIII、<i>Rimas</i>（1871年）")}
      ${listen([['A', M.RIMA.join('\n')]], { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p>構造は、図が結んでいるとおり、3組の対による <b><i>paralelismo</i></b>（並行法）です。第1、3、5連は同じ語「Volverán」で始まり（<b><i>anáfora</i></b>、首句反復）、自然と愛が戻ってくると約束します。第2、4、6連は「Pero aquellas…」で始まり、「¡no volverán!」で閉じます。「aprendieron nuestros nombres」した特定のツバメ、「como lágrimas del día」の露。最後の組は自然から人へ移ります。誰かがまた彼女を愛するかもしれないが、「¡Así no te querrán!」</p>
      <p>韻律は <b><i>pie quebrado</i></b>（「折れた足」）です。3つの長い行のあとに1つの短い行が来ます。各連の最初の3行は <i>endecasílabos</i>（${M.METER.long}音節）で、4行目は <i>heptasílabo</i>（${M.METER.short}）です。「Jugando llamarán」を数えましょう。${M.SHORT_SYL.join('-')}は書かれた音節が${M.SHORT_SYL.length}つで、強勢のある音節で終わる行（<i>aguda</i>、「llamarán」）はもう1つ数えるので、${M.METER.short}になります。短い行はため息のように落ちます。偶数行は á の <i>asonancia</i> を共有し（colgar, llamarán、contemplar, volverán）、すべて末尾に強勢があります。</p>
      <p>ベッケルはさらに、<b><i>hipérbaton</i></b>（倒置：「De tu jardín las tapias a escalar」）、<b><i>encabalgamiento</i></b>（行またぎ：「que el vuelo refrenaban / Tu hermosura y mi dicha a contemplar」）、そして「Esas… ¡no volverán!」の劇的な間を使います。</p>
      ${essay("El paralelismo de la Rima LIII enfrenta lo que vuelve, la naturaleza cíclica, con lo que no vuelve, el amor vivido, y así convierte la primavera en una prueba de la pérdida.")}`,
    cam: { target: [ST.rima, 3.4, 0], az: 0, el: 6, dist: 62 }, lit: 'pairs', look: {}, scene: 'rima',
    fig: "戻るもの、戻らないもの",
  },
  {
    kicker: "2.E", title: "写実主義と自然主義", sub: "観察される世界と、人生を形づくる力",
    body: `
      <p class="lede">After mid-century, prose takes over. The realist novelist describes ordinary life in a specific place with exact detail, as if holding up a mirror. The naturalist goes further and treats the character almost as a case study.</p>
      <ul>
        <li><b>Realismo</b>: everyday settings, middle-class and working people, careful description (<i>descripción</i>), believable dialogue, an <i>narrador omnisciente</i> (omniscient narrator) who knows and judges.</li>
        <li><b>Naturalismo</b>: influenced by Émile Zola, it shows people shaped, even trapped, by <i>la herencia</i> (heredity) and <i>el medio</i> (environment): poverty, hard labour, violence, illness. Its descriptions dwell on the harsh and the ugly.</li>
        <li><b>Regionalismo</b>: many Spanish realists set their stories in one region and let its speech in (<i>regionalismos</i>). Pardo Bazán writes about her own Galicia.</li>
      </ul>
      <p>The figure shows the naturalist’s picture of a person: a red figure in a village, pressed on by blue forces, ${M.FORCES.map(f => f.es).join(', ')}. The character still chooses, but within narrow walls.</p>
      <p>Pardo Bazán, a devout Catholic, did not accept Zola’s full determinism; in <i>La cuestión palpitante</i> (${M.CUESTION}) she defended the method of observation while keeping free will. Her stories still show how much the setting decides.</p>
      <p>For the exam (relating a text to its historical and social context): when a passage dwells on poverty, work, money and brutal detail, and its narrator watches from above, think <i>realismo</i> or <i>naturalismo</i>.</p>`,
    cam: { target: [ST.medio, 1.4, 0], az: -10, el: 30, dist: 32 }, lit: 'fuerzas', look: {}, scene: 'medio',
    fig: "力の内側にある人生",
  },
  {
    kicker: "1.B", title: "Pardo Bazán, “Las medias rojas”", sub: "象徴、一撃、そして閉ざされた扉",
    body: `
      <p class="lede">ガリシアの若い農民イルダラは、アメリカへの移民を計画しています。父親の tío Clodio は、彼女が赤い靴下をはいているのに気づき、その金がどこから来たかを察します。</p>
      ${prose(["Sin duda la leña estaba húmeda de tanto llover la semana entera, y ardía mal, soltando una humareda acre; pero el labriego no reparaba: al humo ¡bah!, estaba él bien hecho desde niño. Como Ildara se inclinase para soplar y activar la llama, observó el viejo cosa más insólita: algo de color vivo, que emergía de las remendadas y encharcadas sayas de la moza… Una pierna robusta, aprisionada en una media roja, de algodón…"],
        "エミリア・パルド・バサン「Las medias rojas」（1914年）")}
      <p>靴下はこの物語の<b>象徴</b>です。泥と煙のなかの赤は、虚栄、若さ、都会、アメリカ、つまりイルダラが望む広い世界を表します。靴下は、移民の斡旋人（<i>el gancho</i>）が前払いした5ペソの「de señal」で買われました。「aprisionada」という語に注目しましょう。靴下までが彼女の脚を捕らえているのです。</p>
      <p>父親は、「antes que verla marchar, dejándole a él solo」という男の怒りで彼女を殴ります。一撃で彼女の網膜がはがれます。結末は冷たく正確です。「Y nunca más el barco la recibió en sus concavidades」。なぜなら「Los que allá vayan, han de ir sanos, válidos, y las mujeres, con sus ojos alumbrando y su dentadura completa…」だからです。</p>
      <p>ここで働くCEDの用語：</p>
      <ul>
        <li><b><i>Narrador omnisciente</i></b>：語り手は二人の心に入ります。「donde el oro rueda por las calles」という土地を夢見るイルダラと、一人残されることを恐れる父親。そして暴力を、論評なしに報告します。</li>
        <li><b><i>regionalismos</i></b> をともなう <b><i>Diálogo</i></b>：「¿Qué novidá es ésa?」、「la hirmán del abade」、「no se las debo a ninguén」、スペイン語の会話に混じるガリシア語の語。</li>
        <li><b><i>Ambiente</i></b> と <b><i>atmósfera</i></b>：湿った薪、刺すような煙、黒い鍋。炎「lamedora de la negra panza del pote」には <b><i>prosopopeya</i></b> があります。</li>
        <li><b><i>Sinestesia</i></b>：一撃のあと、彼女は「miles de puntos brillantes … sobre un negro terciopeloso」を見ます。光と触覚が混ざっています。</li>
      </ul>
      <p>コースでの主題は <i>la construcción del género</i>（父親の労働力としての娘、唯一の資本としての女の身体）と <i>las divisiones socioeconómicas</i> です。</p>
      ${essay("En “Las medias rojas”, las medias simbolizan el deseo de Ildara de escapar; el golpe del padre convierte ese símbolo de libertad en la causa de su encierro definitivo.")}`,
    cam: { target: [ST.medias - 1, 1.4, 0], az: 4, el: 14, dist: 38 }, lit: 'ildara', look: {}, scene: 'medias',
    fig: "赤い靴下",
  },
  {
    kicker: "2.E", title: "ガリシアとアメリカへの船", sub: "物語の背後にある文脈",
    body: `
      <p class="lede">Ildara’s dream was a common one. From the late nineteenth century into the twentieth, hundreds of thousands of Galicians emigrated to the Americas, above all to Cuba and Argentina, through the ports of Vigo and A Coruña.</p>
      <p>Galicia was a land of small rented plots, large families and little industry. Young people left, and the men and women who stayed behind worked the land alone. Agents (<i>ganchos</i>) recruited emigrants and advanced the fare against future wages. In Buenos Aires and Havana, “gallego” came to be used for any Spaniard.</p>
      <p>This is the social context the story assumes. Tío Clodio is a widower “casi imposibilitado de cultivar la tierra que llevaba en arriendo”; his daughter is his labour and his company. Her plan is not a whim but the path “tanto de su parroquia y de las parroquias circunvecinas” had taken. The narrator calls the father’s love for his land “un cariño maquinal, absurdo”: the land holds him as he holds her.</p>
      <p>The figure follows the ships out of Galicia (blue) toward Havana and Buenos Aires. One red figure stays. The emigrants had to be “sanos, válidos”; the father’s blow has made sure his daughter is not.</p>
      <p>On the exam, a question on context asks how a text “refleja” a historical or social reality. Here: rural poverty, emigration, and a patriarchal family in which a daughter cannot leave without her father’s consent until she comes of age (“Cumplida la mayor edad, libre de la autoridad paterna”).</p>`,
    cam: { target: [ST.barco, 0, 1.6], az: 0, el: 55, dist: 74 }, lit: 'rutas', look: {}, scene: 'barco',
    fig: "ガリシアを出て",
  },
  {
    kicker: "3.A", title: "テキストの比較を書く", sub: "必読テキスト1つ、新しいテキスト1つ、それぞれの主題と技法",
    body: `
      <p class="lede">試験の問4は、テキスト比較の小論文です。${M.EXAM.q4Min}分、${M.EXAM.q4Points}点（内容と言語、各1～5）で、スペイン語で書きます。一方のテキストは必読リストにあり、もう一方は初めて見るものです。</p>
      <p>問いが次のとおりだとします：<i lang="es">Compara cómo se desarrolla el tema de la relación entre el individuo y la naturaleza en el fragmento de “En una tempestad” de José María Heredia y en el fragmento de “Canción del pirata” de José de Espronceda.</i></p>
      ${poem(M.PIRATA, "ホセ・デ・エスプロンセダ「Canción del pirata」（1835年）、リフレイン")}
      <p>図が組み立てるとおり、3つのステップで計画します：</p>
      <ol>
        <li><b>テキスト1の技法</b>（赤）：<i>apóstrofe</i>「¡Sublime tempestad!」が、嵐を語り手が語りかけ、加わる存在にし、彼は「al trono del Señor」へ昇ります。</li>
        <li><b>テキスト2の技法</b>（青）：<i>anáfora</i>「Que es mi … / Que es mi …」と、海賊の持ち物の列挙（<i>enumeración</i>）：船、自由、力、風、海。彼が持つのは自然と自由だけです。</li>
        <li><b>比較</b>：どちらもロマン主義的です。自己は、社会に背を向けて、荒々しい自然に本当の居場所を見いだします（エレディアでは「mundo vil」、エスプロンセダでは「la fuerza y el viento」以外に法はない）。違いは、エレディアの自由が宗教的な恍惚であるのに対し、エスプロンセダの自由があらゆる法への反逆であることです。</li>
      </ol>
      <p>最高の内容点（5）に値するもの：明示的な比較、両方のテキストからの適切な例、それぞれで少なくとも一つの技法の分析、そして主張を軸にした構成。比較せずに詩を一つずつ説明するだけでは、3にとどまります。</p>
      ${essay("Tanto Heredia como Espronceda presentan a un yo romántico que se libera en la naturaleza salvaje, pero mientras el apóstrofe de Heredia lo eleva hacia Dios, la anáfora de Espronceda lo afirma como rebelde sin más ley que el viento.")}`,
    cam: { target: [ST.compare, 2.4, 0], az: 0, el: 6, dist: 58 }, lit: 'tema', look: {}, scene: 'compare',
    fig: "2つのテキスト、一つの主題",
  },
];

export const PLATES = {
  places: { text: "三人の作家が暮らし、書いた場所：カリブ海とメキシコ、アンダルシアとマドリード、ガリシア。", facts: () => M.WORKS.map(w => [w.who, w.place]) },
  periods: { text: "三つの運動とおおよその年代：重なり合い、一人の作家が複数に属することもある。", facts: () => M.PERIODS.map(p => [p.name, `${p.a}〜${p.b}歳ごろ`]) },
  works: { text: "この単元の三つの必読作品を、初出の年代順に。", facts: () => M.WORKS.map(w => [w.what, `${w.year}`]) },
  land: { text: "大地、丘、嵐に向かって吠える雄牛と、嵐から隠れる鳥たち。", facts: () => [["雄牛", 'defiance'], ["鳥たち", 'fear']] },
  sky: { text: "覆われた太陽：「Luz fúnebre y sombría, / Que no es noche ni día」。", facts: s => [['light', `${Math.round(100 * (1 - 0.8 * M.stormU(M.U(s, 'storm')).dark))}%`]] },
  huracan: { text: "呼びかけられ、擬人化されたハリケーン：マントと腕をもつ巨人、雲の中の神の戦車。", facts: () => [['devices', "apóstrofe, prosopopeya"], ['form', `${M.STORM_LINES}行の silva`]] },
  poeta: { text: "詩の声：恐れではなく高揚して、「al trono del Señor」へ持ち上げられ、礼拝しながら泣く。", facts: s => [['now', M.stormU(M.U(s, 'storm')).rise > 0.5 ? 'rising' : 'watching']] },
  rima: { text: "6つの4行連としての Rima LIII：各「Volverán」の連に、「Pero aquellas」の連が答える。", facts: () => [['stanzas', `${M.RIMA_SIZES.length}`], ['lines', `${M.RIMA.length}`]] },
  pairs: { text: "並行：戻るもの（青）と戻らないもの（赤）、3度。", facts: () => [['1', 'swallows'], ['2', 'honeysuckle'], ['3', "愛の言葉"]] },
  meter: { text: "各連：3つの endecasílabo と1つの heptasílabo、pie quebrado。aguda で終わる行は音節をもう1つ数える。", facts: () => [["長い行", `${M.METER.long}`], ["短い行", `${M.SHORT_SYL.length} + 1 = ${M.METER.short}`], ['rhyme', "á の母音韻、偶数行"]] },
  golondrinas: { text: "ツバメは毎年春に戻ってくる。恋人たちの名を知っていた「aquellas」は、決して戻らない。", facts: () => [['return', `${M.SWALLOWS}`], ['gone', `${M.GONE}`]] },
  aldea: { text: "ありのままに観察される環境：写実主義の題材。", facts: () => [['method', "観察、細部"]] },
  persona: { text: "自然主義の登場人物：迫りくるものによって形づくられる。", facts: () => [['free?', "狭い限界の内で"]] },
  fuerzas: { text: "自然主義の力。", facts: () => M.FORCES.map(f => [f.es, f.name]) },
  cocina: { text: "台所：湿った薪、刺すような煙、黒い鍋。舞台設定が貧困を語る。", facts: () => [['atmósfera', "煙、湿気、暗がり"]] },
  ildara: { text: "イルダラ：若く、きれいで、船のために自分を取っておく。赤い靴下が彼女の正体を明かす。", facts: s => [["靴下", `${M.PESOS}ペソの「de señal」から`], ['now', M.mediasU(M.U(s, 'medias')).hurt > 0.5 ? "片目を失明" : "出ていくつもり"]] },
  clodio: { text: "tío Clodio：借りた土地を耕す男やもめ。一人残されるくらいなら、娘を不具にしたほうがましだと考える。", facts: () => [["彼の言葉", "“¡Cluecas andan las gallinas que no ponen!”"]] },
  barco: { text: "アメリカへの船：健康な者しか乗せない。", facts: () => [['condition', "“sanos, válidos”"]] },
  galicia: { text: "ガリシア、スペイン北西の隅：借りた小さな畑と、アメリカへ向かう海。", facts: () => M.PORTS.map(q => ['port', q.name]) },
  rutas: { text: "キューバとアルゼンチンへ向かう移民船の航路。", facts: () => M.DEST.map(d => ['to', d.name]) },
  emigrantes: { text: "移民たち（数ではなく絵）：ガリシアの教区を出ていく若者たち。", facts: () => [['who', "健康な者"]] },
  quedada: { text: "イルダラは残る：出ていった世代全体と対比される、物語の結末。", facts: () => [['why', "剥離した網膜"]] },
  heredia: { text: "テキスト1、必読：「En una tempestad」の最後の連。赤：呼びかけと、語り手の上昇。", facts: () => [['device', 'apóstrofe'], ["自由とは", "神との合一"]] },
  espronceda: { text: "テキスト2、リストにない：「Canción del pirata」のリフレイン。青：首句反復。", facts: () => [['device', "anáfora, enumeración"], ["自由とは", 'rebellion']] },
  tema: { text: "二つのテキストが共有する主題。それぞれの技法から組み立てる。比較こそが小論文。", facts: () => [['score', `内容1～5 + 言語1～5 = ${M.EXAM.q4Points}`]] },
};
