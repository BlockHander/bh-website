// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and line comes from model.js. Every quotation is public domain, copied from the source
// named beside it: Don Quijote from Project Gutenberg's text (https://www.gutenberg.org/ebooks/2000), the poems and
// El burlador from es.wikisource.org (El_burlador_de_Sevilla/Acto_II and Acto_III).
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

// a prose passage (paragraphs) or a poem (lines; '' starts a new stanza), with its source line
const prose = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
// a sonnet's fourteen lines with its stanza breaks (4 + 4 + 3 + 3)
const sonnet = ls => [...ls.slice(0, 4), '', ...ls.slice(4, 8), '', ...ls.slice(8, 11), '', ...ls.slice(11)];
// a model sentence for an essay (in Spanish, as the exam is written)
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const term = (es, en) => `<i>${es}</i> (${en})`;
const W = M.WORKS, yr = who => W.find(w => w.who === who).y;

export const PAGES = [
  {
    kicker: "第3章", title: "El siglo XVII", sub: "バロック：幻滅、機知、そして Don Quijote",
    body: `
      <p class="lede">1600年代、スペインはなお世界最大の帝国を支配していましたが、その支配が緩みつつあることを知っていました。作家たちは、その自覚を ${term('desengaño', "幻滅、目が開く瞬間")} の芸術に変えました。美は衰え、栄光は崩れ、世界は死を隠す舞台装置なのです。</p>
      <p>図は、この世紀の作品が書かれた帝国を示します。宮廷はマドリードにあり、Sevilla はインディアス（新大陸）への港で、船団が Veracruz へ向けて出帆し、銀を積んで帰ってきました。Ciudad de México はヌエバ・エスパーニャの首都で、Sor Juana Inés de la Cruz は修道院で書きました。富は流れ込み、敗北も続きました：${M.DESENGANO_YEARS[0]} 年の無敵艦隊、${M.DESENGANO_YEARS[1]} 年のポルトガルとカタルーニャの反乱、${M.DESENGANO_YEARS[2]} 年のロクロワです。</p>
      <p>これが ${term("Barroco", "バロック")} で、そこには2つの様式があります。ゴンゴラの ${term("Culteranismo", 'cultism')} は、ラテン語風の語、${term('hipérbaton', "語順の転倒")}、まばゆい比喩を積み重ねます。ケベドの ${term("Conceptismo", 'conceptism')} は、言葉遊びと逆説に考えを詰め込みます。どちらも、第2単元のルネサンスの形式（ソネット、${term("carpe diem", "今を楽しめ")}）を極限まで押し進め、どちらも同じ教訓に行き着きます。</p>
      <p>この単元の必読作品5つを、現れた順に：Góngora の Soneto CLXVI（${yr("Góngora")} 年）；<i>Don Quijote</i>（前編 ${M.QUIJOTE.part1} 年、後編 ${M.QUIJOTE.part2} 年）；Quevedo の Salmo XVII（${yr("Quevedo")} 年作、${M.QUEVEDO_PRINTED} 年刊）；Tirso de Molina の <i>El burlador de Sevilla</i>（${yr("Tirso de Molina")} 年刊）；Sor Juana のレドンディーリャ “Hombres necios que acusáis”（${yr('Sor Juana')} 年刊）。</p>
      <p>試験では、これは8つの単元のうち最大で、時代についてもっともよく問われる単元です。テクスト解説（問1）では、抜粋の著者と時代を、教えられずに答えなければなりません。これらの作品なら “el Barroco” か “el Siglo de Oro” で、その根拠として ${term('desengaño', 'disillusion')} と、見かけと現実の戯れを挙げます。</p>`,
    cam: { target: [ST.map, 0, -1.6], az: 0, el: 50, dist: 62 }, lit: 'spain', look: {}, scene: 'map',
    fig: "一つの帝国と、その世紀",
  },
  {
    kicker: "2.C", title: "Garcilaso から Góngora へ", sub: "同じ carpe diem が、半世紀のあいだに暗くなった",
    body: `
      <p class="lede">Góngora の Soneto CLXVI は、第2単元の Garcilaso の Soneto XXIII を書き直したものです。構想は同じで、結末が違います。並べて読むのが、ルネサンスからバロックで何が変わるかを見る最も早い方法です。</p>
      ${poem(sonnet(M.GARCILASO), "Garcilaso de la Vega、Soneto XXIII（1536年より前、1543年刊）")}
      ${poem(sonnet(M.GONGORA), `Luis de Góngora、Soneto CLXVI（${yr("Góngora")}）`)}
      <p>どちらも ${term('sonetos', 'sonnets')} です。14の ${term('endecasílabos', "11音節の行")} が、2つの ${term('cuartetos', 'quatrains')} と2つの ${term('tercetos', 'tercets')} に収まり、四行連は ABBA ABBA と韻を踏みます（${term("rima consonante", "完全韻")}）。どちらも四行連を、若い女性の美しさに費やし、ルネサンスの肖像の色彩で描きます：バラとゆり、金の髪、白い首。どちらも9行目で命令に転じます：Garcilaso の “coged … el dulce fruto”、Góngora の “goza”。これが ${term("carpe diem", "今を楽しめ")} です。</p>
      <p>では、結末です。Garcilaso の時は季節です。雪が “la hermosa cumbre” を覆い、バラは枯れますが、“por no hacer mudanza en su costumbre” つまり、変わることは自然の習いで、春は戻ってきます。Góngora の時は墓で終わります。貴婦人とそのすべての宝は、銀の髪と摘まれたスミレになるだけでなく、“en tierra, en humo, en polvo, en sombra, en nada” になります。ルネサンスの詩は快楽を促し、バロックの詩は、頭蓋骨を見つめながらそれを促します。${term("carpe diem", "今を楽しめ")} から ${term("memento mori", "死を忘れるな")} へのこの移り変わりが、バロックの ${term('desengaño', 'disillusion')} です。</p>
      <p>試験は、この2つの詩をよく組み合わせます。CED は、それぞれを相手の比較作品として挙げ、Quevedo の Salmo XVII と、Sor Juana の “En perseguirme, mundo, ¿qué interesas?” も同様です。</p>
      ${essay("Mientras que Garcilaso confía en el ciclo de la naturaleza, Góngora convierte el mismo carpe diem en un memento mori: la belleza no se marchita para renacer, sino que acaba “en nada”.")}`,
    cam: { target: [ST.sonnets, 2.6, 0], az: 0, el: 10, dist: 56 }, lit: 'gongorasonnet', look: {}, scene: 'sonnets',
    fig: "2つのソネット、2つの結末",
  },
  {
    kicker: "1.C", title: "Góngora の gradación", sub: "4つの勝負に勝ち、5つの語で無へ",
    body: `
      <p class="lede">Góngora は、詩を、貴婦人が勝つ一連の勝負として組み立て、そのあと一行で、すべての賞を取り上げます。構造をたどれば、意味がつかめます。</p>
      <p>${listen([['A', M.GONGORA.join(' ')]], { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}</p>
      <p>四行連は、4つの ${term('mientras', 'while')} の節です（${term('anáfora', 'anaphora')}：同じ語が行を追って始まる）。それぞれが競い合いです。彼女の髪は、“relumbra en vano” な金に勝ち、額はゆりに勝ち、唇はカーネーションよりも多くの目を引き、首は輝く水晶に勝ちます。どの比較もペトラルカ風の肖像の ${term('metáfora', 'metaphor')} であり、どれもが ${term('hipérbole', 'hyperbole')} です。</p>
      <p>9行目は、彼女の体の4つの部分を一息に集め、“goza cuello, cabello, labio, y frente”、11行目は4つの宝を集めます、“oro, lilio, clavel, cristal luciente”。この列挙は、項目の間に “y”（と）がない ${term('enumeración', 'enumeration')} であり（${term('asíndeton', 'asyndeton')}）、体の各部分を、その宝と逆の順で組み合わせます。詩の ${term('correlación', 'correlation')} は、自分自身に折り返しているのです。</p>
      <p>そして最終行、${term('gradación', 'climax')}：“en tierra, en humo, en polvo, en sombra, en nada”。各語は、その前の語よりも実体がありません。土、煙、塵、影、無。図は、これを詩行としても数えます：語をまたぐ母音をつなげると11音節になり（${term('sinalefa', 'synalepha')}：“tie-<b>rraen</b>”、“hu-<b>moen</b>”）、強勢は ${M.LAST_STRESS.join(', ')} 番目の音節にあるので、行は最後の語まで規則正しく下っていきます。</p>
      <p>最初の行の ${term('hipérbaton', 'hyperbaton')}（“Mientras por competir con tu cabello / oro bruñido al sol relumbra en vano”：主語 “oro” が、目的のあとに来る）は、文飾主義の署名です。名前を挙げて、その働きを言いましょう。金を遅らせるので、金が現れる前に髪が勝つのです。</p>
      ${essay("La gradación final, “en tierra, en humo, en polvo, en sombra, en nada”, deshace en cinco palabras la belleza que los cuartetos habían construido verso a verso.")}`,
    cam: { target: [ST.gongora, 1.4, 0.4], az: 0, el: 22, dist: 48 }, lit: 'gradacion', look: {}, scene: 'gongora',
    fig: "美は宝をしのぎ、そして無になる",
  },
  {
    kicker: "1.B", title: "Quevedo, Salmo XVII", sub: "城壁、野、家、剣：どれも死の想起",
    body: `
      <p class="lede">Quevedo のソネットは、外から内への散歩です。祖国の城壁から、自分自身の手へ。そしてその一歩ごとに、同じものを見つけます。</p>
      ${poem(sonnet(M.QUEVEDO), `Francisco de Quevedo、Salmo XVII、<i>Heráclito cristiano</i>（${yr("Quevedo")} 年；<i>El Parnaso español</i>、${M.QUEVEDO_PRINTED} 年に刊行）`)}
      <p>構造は4つの場所をめぐる旅で、それぞれが動きか視線の動詞で始まります：“Miré los muros”、“Salime al campo”、“Entré en mi casa”、そして最後に剣です。祖国の城壁は、かつては強かったのに、“desmoronados”（崩れている）。野では、太陽が溶けた氷の小川を飲み干し、山の影が日の光を奪ったので、家畜が嘆きます。家ではすべてが “despojos”（廃墟）で、杖は “más corvo y menos fuerte” です。最後に、剣は “vencida de la edad”。</p>
      <p>CED が挙げるテーマは ${term("el tiempo y el espacio", "時間と空間")}：${term("memento mori", "死を忘れるな")} です。場所は国から体へと縮み、廃墟の ${term('enumeración', 'enumeration')} は論証になります。城壁も、土地も、家も、剣も年を取るなら、人も同じです。結びの三行連は、それを普遍の法則にします：“y no hallé cosa en que poner los ojos / que no fuese recuerdo de la muerte”。</p>
      <p>読者は昔から、最初の行にスペインの衰えを聞き取ってきました。“la patria mía” は生まれ故郷でもあり国でもあり、その城壁は “de la carrera de la edad cansados” 崩れます。自分と帝国が一緒に老いていくというこの二重の読みが、エッセイに持ち込めるバロックの文脈です。“de anciana habitación era despojos” の ${term('hipérbaton', "転倒した語順")} と、“bebía / los arroyos” の太陽の ${term('metáfora', 'metaphor')} が、CED がそれについて挙げる技法です。</p>
      ${essay("Quevedo recorre el espacio de lo público a lo íntimo (los muros, el campo, la casa, la espada) para mostrar que el paso del tiempo no perdona ni a la patria ni al yo.")}`,
    cam: { target: [ST.quevedo - 3, 2.0, -0.6], az: 0, el: 18, dist: 60 }, lit: 'muerte', look: {}, scene: 'quevedo',
    fig: "目に入るものすべてが、死を思い出させる",
  },
  {
    kicker: "1.D", title: "Sor Juana、“Hombres necios que acusáis”", sub: "二重基準に抗する redondillas",
    body: `
      <p class="lede">Sor Juana Inés de la Cruz は、ヌエバ・エスパーニャで最も偉大な詩人であり、Ciudad de México のサン・ヘロニモ修道会の修道女です。彼女はバロックの機知を、女性を裁く男たちに向けます。</p>
      ${poem([...M.SOR_OPEN, '', ...M.SOR_TAIL, '', ...M.SOR_PAGA], `Sor Juana Inés de la Cruz、“Hombres necios que acusáis”、<i>Inundación castálida</i>（${yr('Sor Juana')} 年）；全 ${M.REDONDILLAS} 連のうち第1、8、14連`)}
      <p>この詩は ${M.REDONDILLAS} の ${term('redondillas', "abba と韻を踏む、8音節の4行連")} です。${term('octosílabo', "8音節の行")} はスペイン語の民衆詩の韻律で、図は最初の行を数えます。“Hom-bres-ne-cios-quea-cu-sáis” は、“que a” がつながって7つの音になり、行が強勢のある音節で終わるので1つ加わります（${term("verso agudo", "強勢で終わる行")}）：8です。</p>
      <p>${term("voz poética", "詩の語り手")} は男たちに直接、${term('vosotros', "あなたたち")} の形で語りかけ、責める者たちを責めます。彼らは “la ocasión / de lo mismo que culpáis” なのです。各連が小さな罠です。彼らを拒む女性は “es ingrata”、受け入れる女性は “es liviana”、だから “Opinión, ninguna gana”。図の天秤は、詩が問いを逆転させるまで、いつも彼女に不利に傾きます。</p>
      <p>CED が挙げる技法は、${term('paradoja', 'paradox')}、${term('antítesis', 'antithesis')}、そして何よりも ${term('retruécano', "交差配列、語を逆の順で繰り返す")}：“la que peca por la paga / o el que paga por pecar”。語を逆にすると、責めも逆になります。テーマは ${term("la construcción del género", "ジェンダーの構築")}、${term("el machismo", 'machismo')}、${term("el sistema patriarcal", "家父長制")} です。CED はこの詩を <i>El burlador de Sevilla</i> と Julia de Burgos と組み合わせています。</p>
      ${essay("Con retruécanos y antítesis, Sor Juana demuestra que la lógica de los “hombres necios” se contradice sola: condenan en la mujer lo que ellos mismos provocan.")}`,
    cam: { target: [ST.sorjuana - 2.4, 2.4, 0.6], az: 0, el: 14, dist: 46 }, lit: 'balanza', look: {}, scene: 'sorjuana',
    fig: "いつも彼女に不利に傾く天秤",
  },
  {
    kicker: "2.C", title: "Don Quijote I.1–5：騎士になった読者", sub: "騎士道物語のパロディ",
    body: `
      <p class="lede">Cervantes は、読書で身を滅ぼした男で、最初の近代小説を始めます。その冗談は、1500年代のベストセラーだった ${term("libros de caballerías", "騎士道物語")} に向けられ、それよりずっと大きなものになります。</p>
      ${prose(["En un lugar de la Mancha, de cuyo nombre no quiero acordarme, no ha mucho tiempo que vivía un hidalgo de los de lanza en astillero, adarga antigua, rocín flaco y galgo corredor.",
        "En resolución, él se enfrascó tanto en su letura, que se le pasaban las noches leyendo de claro en claro, y los días de turbio en turbio; y así, del poco dormir y del mucho leer, se le secó el celebro, de manera que vino a perder el juicio."],
        `Miguel de Cervantes、<i>Don Quijote de la Mancha</i>、primera parte、capítulo 1（${M.QUIJOTE.part1}）`)}
      <p>${term('hidalgo', "下級貴族")} は貧しく（食事で収入の大半を使います）、およそ ${M.QUIJOTE.age} 歳で、暇を持て余しています。畑を売って本を買い、脳が乾くまで読みふけり、${term("caballero andante", 'knight-errant')} になろうと決めます。曽祖父の鎧を磨き、ボール紙で面頰を作り、やせ馬に Rocinante と名づけるのに ${M.RENAME[0].days} 日、自分に “don Quijote de la Mancha” と名づけるのに ${M.RENAME[1].days} 日かけ、農家の娘 Aldonza Lorenzo を、自分の貴婦人 Dulcinea del Toboso に選びます。</p>
      <p>第2章から第5章で、彼は出かけます。宿屋は城になり、娼婦は貴婦人になり、宿の主人が、まねごとの儀式で彼を騎士に叙任します（第3章）。少年 Andrés を「救い」ますが、彼が去ると少年はもっとひどく打たれ（第4章）、本人は商人のらば引きに打たれて、隣人のろばに乗せられて、ロマンセを唱えながら家に運ばれます（第5章）。</p>
      <p>CED の用語は、${term('parodia', 'parody')} と ${term('sátira', 'satire')}（嘲るために真似た騎士道の文体：“La razón de la sinrazón que a mi razón se hace…”）、${term('intertextualidad', 'intertextuality')}（比較作品の Amadís de Gaula が至るところにあります）、そして ${term('antihéroe', 'anti-hero')} です。語り手でさえ最初の行から当てになりません。村の名前を思い出そうとせず、主人公の本当の名前は Quijada、Quesada、Quejana のどれかで、“que en esto hay alguna diferencia en los autores” です。</p>`,
    cam: { target: [ST.books + 0.4, 1.2, 0.4], az: -8, el: 18, dist: 30 }, lit: 'hidalgo', look: {}, scene: 'books',
    fig: "本が入り、騎士が出る",
  },
  {
    kicker: "1.D", title: "Don Quijote I.8：風車", sub: "一つの平原、2つの見方",
    body: `
      <p class="lede">スペイン文学で最も有名な場面は、そこに何があるのかをめぐる論争です。</p>
      ${prose(["— Mire vuestra merced —respondió Sancho— que aquellos que allí se parecen no son gigantes, sino molinos de viento, y lo que en ellos parecen brazos son las aspas, que, volteadas del viento, hacen andar la piedra del molino.",
        "— Bien parece —respondió don Quijote— que no estás cursado en esto de las aventuras: ellos son gigantes; y si tienes miedo, quítate de ahí, y ponte en oración en el espacio que yo voy a entrar con ellos en fiera y desigual batalla."],
        "Cervantes, <i>Don Quijote</i>, primera parte, capítulo 8")}
      <p>Don Quijote は ${M.MILLS.seen} の “desaforados gigantes” を見て、その腕は “de casi dos leguas” です。新しい従者の Sancho が見るのは風車です。対話は2つの ${term('perspectivas', "視点")} を並べ、語り手は読者に両方を見せます。風が羽根を回し、槍は砕け、騎士は “muy maltrecho por el campo” に転がります。</p>
      <p>倒れたあとに何が起こるかを見ましょう。Don Quijote は自分の見方を捨てません。証拠のほうを言い逃れで退けるのです。蔵書を盗んだ魔法使い Frestón が、“ha vuelto estos gigantes en molinos por quitarme la gloria de su vencimiento”。現実が、頭の中の本に合わせて曲がらなければなりません。これがこの小説の大きなテーマ、${term("la construcción de la realidad", "現実の構築")} であり、<i>Don Quijote</i> がバロックに属する理由です。見かけと現実、${term('engaño', 'deception')} と ${term('desengaño', 'disillusion')} です。</p>
      <p>Sancho は ${term('contrapunto', 'counterpoint')} です。実際的で、腹を空かせ、ことわざで話す農民です。小説が進むにつれ、2人は少し入れ替わりますが（批評家の言う “quijotización de Sancho” と “sanchificación de don Quijote”）、ここでは対比が鮮明で、喜劇はそれに支えられています。</p>
      ${essay("El episodio de los molinos opone dos perspectivas, la del caballero que impone sus libros a la realidad y la del escudero que la ve como es, y deja que el lector juzgue entre ellas.")}`,
    cam: { target: [ST.molinos + 1, 1.8, 0], az: -6, el: 16, dist: 64 }, lit: 'molinosgigantes', look: {}, scene: 'molinos',
    fig: "風車か巨人か",
  },
  {
    kicker: "1.E", title: "Don Quijote I.9：Cide Hamete Benengeli", sub: "メタフィクション：この物語を語っているのは誰か",
    body: `
      <p class="lede">第8章は、振り上げた途中で終わります。don Quijote とビスカヤ人の従者が剣を上げたところで、語り手は、出典が尽きたので止まります。第9章は、続きがどのようにして見つかったかを語ります。</p>
      ${prose(["Estando yo un día en el Alcaná de Toledo, llegó un muchacho a vender unos cartapacios y papeles viejos a un sedero; y, como yo soy aficionado a leer, aunque sean los papeles rotos de las calles, llevado desta mi natural inclinación, tomé un cartapacio de los que el muchacho vendía, y vile con caracteres que conocí ser arábigos."],
        "Cervantes, <i>Don Quijote</i>, primera parte, capítulo 9")}
      <p>「第二の著者」は、その書類を “${M.PRICE.paper}” で買い（本人は “${M.PRICE.worth}” の価値があったと認めます）、${term('morisco', "キリスト教に改宗したムーア人")} を見つけて、“${M.PRICE.fee}” でそれを訳させ、題名を知ります：<i>Historia de don Quijote de la Mancha, escrita por Cide Hamete Benengeli, historiador arábigo</i>。この先、小説はアラブの歴史家の年代記の翻訳ということになり、語り手は、アラブ人は “muy propios … ser mentirosos” だと注意します。</p>
      <p>図の枠を数えましょう：読者、第二の著者、翻訳者、Cide Hamete、そしてやっと物語です。これが ${term('metaficción', 'metafiction')} で、作り方を見せることで、それが作られたものだと思い出させる虚構です。各枠が、${term("narrador no fidedigno", "信頼できない語り手")} になりえます。発見された写本だと主張した騎士道物語への冗談は、誰が真実を語ると信頼できるのかという、本物の問いになります。</p>
      <p>文化的な背景も重要です。1605年のトレドでは、アラビア語の書類が古紙として売られ、morisco の翻訳者がいるのは日常のことでした。moriscos は1609年から1614年にスペインから追放されました。Cervantes は、スペインの偉大な本の著者をムーア人にし、これは今も批評家が論じる選択です（${term("las sociedades en contacto", "接触する社会")}）。</p>`,
    cam: { target: [ST.marcos - 1.6, 1.4, 2.6], az: -18, el: 26, dist: 36 }, lit: 'marcos', look: {}, scene: 'marcos',
    fig: "枠の中の枠",
  },
  {
    kicker: "1.B", title: "Don Quijote II.74：Alonso Quijano el Bueno", sub: "狂人は正気で死ぬ",
    body: `
      <p class="lede">後編（${M.QUIJOTE.part2} 年）の最終章は、騎士を死ぬために家へ連れ帰り、名前を返します。</p>
      ${prose(["— Señores —dijo don Quijote—, vámonos poco a poco, pues ya en los nidos de antaño no hay pájaros hogaño: yo fui loco, y ya soy cuerdo; fui don Quijote de la Mancha, y soy agora, como he dicho, Alonso Quijano el Bueno."],
        "Cervantes, <i>Don Quijote</i>, segunda parte, capítulo 74")}
      <p>熱のあと、彼は “libre y claro” に目覚め、騎士道物語をのろいます。彼の唯一の後悔は “que este desengaño ha llegado tan tarde”。友人たちは、それを新しい狂気だと思います。彼を連れ帰るために打ち負かした Sansón Carrasco は、羊飼いになってくれと頼み、Sancho は、起きてまた冒険に出ようと頼みます。彼は遺言を作り、告解して、“tan sosegadamente y tan cristiano” に死にます。</p>
      <p>これは、一つの世紀全体の ${term('desengaño', 'disillusion')} を一人の人物に込めたもので、Cervantes はそれを単純にハッピーにはしません。正気は彼の命と物語を代償にし、Sansón の墓碑は狂気をたたえます。彼は “morir cuerdo y vivir loco” だったのです。結末はライバルにも答えています。1614年に Avellaneda を名乗る作家が偽の後編を出していたので、司祭は公証人に死を証明させ、ほかの作家が don Quijote を “resucitar” できないようにします。Cide Hamete はペンを掛けます：“Para mí sola nació don Quijote, y yo para él; él supo obrar y yo escribir”。</p>
      <p>CED のテーマ：${term("la dualidad del ser", "存在の二重性")}（don Quijote と Alonso Quijano）、${term("la imagen pública y la imagen privada", "公的な像と私的な像")}、そして ${term("el ser y la creación literaria", "存在と文学的創造")}：その人物は書かれたから存在し、作者が彼を自分のものだと主張します。</p>
      ${essay("Al recuperar su nombre, Alonso Quijano encarna el desengaño barroco, pero Cervantes deja abierta la pregunta de si es más feliz el cuerdo que muere o el loco que vivió.")}`,
    cam: { target: [ST.muerte + 0.6, 2.2, 0], az: -6, el: 14, dist: 34 }, lit: 'identidad', look: {}, scene: 'muerte',
    fig: "Don Quijote が Alonso Quijano になる",
  },
  {
    kicker: "2.E", title: "El burlador de Sevilla", sub: "Don Juan、名誉、そして石の客",
    body: `
      <p class="lede">Tirso de Molina（修道士 Gabriel Téllez）は、ヨーロッパに Don Juan という人物を与えました。この劇は ${M.BURLADOR.printed} 年に印刷されました。作者については今も議論がありますが、CED と試験は Tirso の名を挙げています。</p>
      ${poem(["Sevilla a voces me llama", "el burlador, y el mayor", "gusto que en mí puede haber", "es burlar una mujer", "y dejarla sin honor."], "Tirso de Molina、<i>El burlador de Sevilla y convidado de piedra</i>、jornada II（don Juan）")}
      <p>これは、3つの ${term('jornadas', 'acts')} からなる ${term('comedia', "黄金世紀の戯曲")} で、場面に応じて形を変える韻文で書かれています（${term('polimetría', "多様な韻律")}：${term('redondillas', "8音節の4行連")}、${term('romance', "ロマンセの韻律")}）。${term("in medias res", "事のただ中から")} 始まり、ナポリの暗い宮殿で、Don Juan がたった今、許嫁になりすまして duquesa Isabela をだましたところです。そのあと、タラゴナの浜辺の Tisbea、Sevilla の doña Ana de Ulloa（彼は彼女の父、comendador don Gonzalo を殺します）、そして Dos Hermanas での婚礼の夜の Aminta が続きます。それぞれの ${term('burla', "だましによる策略、誘惑")} は、結婚の約束か、盗んだ身元です。</p>
      <p>どんな警告にも、同じ答えが返ります。劇の ${term('estribillo', 'refrain')}：“¿Tan largo me lo fiáis?”、「そんなに長く貸してくれるのか」、つまり、死と裁きは遠く、悔い改めるのはあとでよい、ということです。召使いの Catalinón、${term('gracioso', "道化の召使い")} が、${term('apartes', 'asides')} で彼に警告します。結末はリフレインに答えます。Don Juan は、don Gonzalo の墓の石像をあざけり、晩餐に招きます。石像は来て、彼を招き返します。礼拝堂では、歌い手たちがリフレインを彼に向け直し（“no es justo que diga nadie / qué largo me lo fiáis / siendo tan breve el cobrarse”）、石像が彼の手をつかみ、彼は燃え、告解師を求める願いは退けられます：“Ésta es justicia de Dios, / quien tal hace, que tal pague”。</p>
      <p>背景は対抗宗教改革のスペインです。名誉、身分、そして悔い改めは永遠には先延ばしにできないという教えです。CED のテーマは ${term("la construcción del género", 'gender')}、${term("el machismo", 'machismo')}、${term("el carpe diem y el memento mori", "今を楽しめと、死を忘れるな")} です。用語には ${term("falla trágica", "悲劇的欠陥")}、${term('acotaciones', "ト書き")}、${term('monólogo', 'monologue')}、${term('humor', 'humour')}、${term('ironía', 'irony')} が含まれます。</p>`,
    cam: { target: [ST.burlador, 2.2, 0.6], az: 0, el: 16, dist: 44 }, lit: 'donjuan', look: {}, scene: 'burlador',
    fig: "4つの burlas、そして石の客",
  },
  {
    kicker: "5.B", title: "試験で：一つのテキストの分析", sub: "時代、背景、技法、そしてそれらを結ぶ主張",
    body: `
      <p class="lede">問3は、必読作品の抜粋と ${M.EXAM.q3min} 分を与えます。試験の ${M.EXAM.q3pct}%、${M.EXAM.q3pts} 点で、内容に半分、言語に半分が配点され、スペイン語で書きます。</p>
      <p>問いには決まった形があります：<i>analiza cómo el texto representa las características de</i> [時代、運動、ジャンル] <i>y el contexto</i> [histórico, social o cultural] <i>de</i> [場所と時代]。<i>En tu ensayo, incluye una discusión de los recursos literarios del texto que apoyan tu análisis.</i> 毎回3つです：特徴、背景、そしてそれらを担う技法。図は、Quevedo のソネットの本文からそれぞれを集め、一つの主張のもとに結びます。</p>
      <p>バロックのテキストでは、特徴は ${term('desengaño', 'disillusion')}、${term("memento mori", "死を忘れるな")}、見かけと現実の対比、そして ${term('conceptismo', 'conceptism')} の機知か ${term('culteranismo', 'cultism')} の装飾です。背景はスペインの17世紀：衰退する帝国、対抗宗教改革、名誉の掟です。技法は、引用できるものです：${term('enumeración', 'enumeration')}、${term('metáfora', 'metaphor')}、${term('hipérbaton', 'hyperbaton')}、${term('antítesis', 'antithesis')}、${term('gradación', 'climax')}。</p>
      <p>内容の最高点（5）は、よく選んだ証拠と主張を使って、テキストが時代と背景の両方をどう表しているかを<i>説明する</i>ことを求めます。4は両方を論じますが、一方が弱く、3はほとんどが描写です。筋の要約はほとんど点になりません。名前を挙げただけで説明しない技法も、ほとんど点になりません。</p>
      ${essay("En el Salmo XVII, Quevedo expresa el desengaño barroco de una España en decadencia: la enumeración de ruinas, de los muros de la patria a la espada del yo poético, convierte cada objeto en “recuerdo de la muerte”.")}`,
    cam: { target: [ST.ensayo - 2.6, 2.0, 0], az: 0, el: 12, dist: 52 }, lit: 'tesis', look: {}, scene: 'ensayo',
    fig: "特徴、背景、技法：一つの主張",
  },
];

const turnOf = (s, key, n) => Math.min(Math.floor(n), M.STATIONS.length);
export const PLATES = {
  spain: { text: "ハプスブルク家のもとのスペイン：マドリードの宮廷、Sevilla の港、4つの大陸にまたがる帝国。", facts: () => [['court', "マドリード"], ["インディアスへの港", "Sevilla"]] },
  nueva: { text: "ヌエバ・エスパーニャ副王領。Sor Juana が書いた Ciudad de México から統治された。", facts: () => [['capital', "Ciudad de México"]] },
  flota: { text: "インディアス船団：Sevilla から Veracruz へ、銀が帰ってくる。航路は略図。", facts: () => [['from', "Sevilla"], ['to', "ベラクルス"]] },
  places: { text: "この単元の作品が書かれ、舞台となった場所。", facts: () => M.PLACES.map(p => [p.name, p.what]) },
  century: { text: "この世紀の年表の上の、この単元の作品。", facts: () => M.WORKS.map(w => [`${w.y}`, `${w.who}, ${w.what}`]) },
  garcilaso: { text: "Garcilaso の Soneto XXIII、ルネサンスの carpe diem：青は命令 “coged … el dulce fruto” を示す。", facts: () => [['rhyme', M.RHYME.garcilaso], ['ends', "自然の循環"]] },
  gongorasonnet: { text: "Góngora の Soneto CLXVI、バロックの答え：赤は “goza” と最終行を示す。", facts: () => [['rhyme', M.RHYME.gongora], ['ends', "“en nada”"]] },
  rimas: { text: "四行連の韻、どちらも ABBA ABBA：rima consonante、強勢のあとのすべての音が繰り返される。", facts: () => [["Góngora A", "cabello · llano · … · bello"], ['meter', 'endecasílabo']] },
  endings: { text: "違いを一枚の絵で：Garcilaso の雪は溶け、Góngora の美は育ち、そして無になる。", facts: () => [["Garcilaso", "変わることは自然の習い"], ["Góngora", "tierra, humo, polvo, sombra, nada"]] },
  dama: { text: "貴婦人の4つの美しさが、それぞれ四行連の一行で勝負に勝つ。", facts: () => M.PAIRS.map(p => [p.her, `beats ${p.thing}`]) },
  tesoros: { text: "彼女がしのぐ4つの宝。ペトラルカ風の肖像の決まり文句の比喩。", facts: () => [["11行目", "“oro, lilio, clavel, cristal luciente”"]] },
  gradacion: { text: "最終行の gradación：各語は、その前の語よりも実体がない。", facts: s => { const k = Math.min(Math.floor(M.gongoraU(M.U(s, 'gongora')).fall), M.NADA.length); return [['now', k ? `en ${M.NADA[k - 1]}` : "彼女の美、そのまま"]]; } },
  endecasilabo: { text: "数えた最終行：語をまたぐ母音がつながると11音節（sinalefa）、偶数番目に強勢。", facts: () => [['syllables', `${M.LAST_SYL.length}`], ['stresses', M.LAST_STRESS.join(', ')]] },
  salmo: { text: "ソネット。話し手が各地点に着くたびに、その行が赤で示される。", facts: () => [['written', `${yr("Quevedo")}`], ['printed', `${M.QUEVEDO_PRINTED}`]] },
  muros: { text: "祖国の城壁：“si un tiempo fuertes, ya desmoronados”。読者はそこにスペインの衰えを聞き取る。", facts: () => [['station', "4つ中1つ"]] },
  campo: { text: "野：太陽が雪解けの小川を飲み干し、山の影が光を奪う。", facts: () => [['station', "4つ中2つ"]] },
  casa: { text: "廃墟となった家と、持ち主とともに曲がる杖。", facts: () => [['station', "4つ中3つ"]] },
  espada: { text: "剣は“vencida de la edad”(年齢に負けた)。兵士の武器でさえ衰える。", facts: () => [['station', "4点中4点"]] },
  speaker: { text: "詩人の声は、国から自分の体へと内側に向かって歩いていく。", facts: s => [['reached', `${turnOf(s, 'quevedo', M.quevedoU(M.U(s, 'quevedo')).walk)} of ${M.STATIONS.length}`]] },
  muerte: { text: "すべての場面が行き着く先は“recuerdo de la muerte”、つまりメメント・モリ。", facts: () => M.STATIONS.map(st => [st.where, st.sign]) },
  octosilabo: { text: "1行目を数える。7音(“que a”はシナレファでつながる)に、強勢のある音節で終わる(verso agudo)ので1を足す。", facts: () => [['count', '7 + 1 = 8'], ['stresses', M.LINE1_STRESS.join(', ')]] },
  balanza: { text: "天秤にたとえた二重基準。彼女が何をしても不利に傾くが、ソル・フアナの問いかけがそれを覆す。", facts: () => [['refuses', "“es ingrata”"], ['accepts', "“es liviana”"]] },
  hombres: { text: "vosotrosで呼びかけられる“hombres necios”。彼らが非難するものの原因は彼ら自身にある。", facts: () => [["彼らの責任", "“sois la ocasión”"]] },
  mujer: { text: "彼らが裁く女性。“Opinión, ninguna gana”。", facts: () => [['retruécano', "“la que peca por la paga / o el que paga por pecar”"]] },
  estudio: { text: "ラ・マンチャの名もない村にある、イダルゴの家。", facts: () => [['ama', `past ${M.QUIJOTE.ama}`], ['sobrina', `under ${M.QUIJOTE.sobrina}`]] },
  libros: { text: "彼が畑を売って買い集めた騎士道物語。赤い本はアマディスとフェリシアノ・デ・シルバを表す。", facts: () => [['effect', "“vino a perder el juicio”"]] },
  hidalgo: { text: "アロンソ・キハーノ(またはキハーダ、ケサーダ、ケハーナ)。自らをドン・キホーテ・デ・ラ・マンチャと改名する。", facts: s => [['now', M.booksU(M.U(s, 'books')).mad > 0.5 ? "don Quijote" : "本を読むイダルゴ"]] },
  armas: { text: "曽祖父の鎧、厚紙の面頬、槍、そして彼がロシナンテと名づけた駄馬。", facts: () => M.RENAME.map(r => [r.to, `名づけるのに${r.days}日`]) },
  llanura: { text: "ドン・キホーテとサンチョが風車を見つける平原。", facts: () => [['seen', M.MILLS.seen]] },
  molinosgigantes: { text: "同じ風車に二通りの見方。騎士には巨人、従者には風車。", facts: () => [["don Quijote", "“desaforados gigantes”"], ["Sancho", "“molinos de viento”"]] },
  caballero: { text: "ドン・キホーテは最初の風車に突撃する。羽根が槍を折り、彼を投げ飛ばす。", facts: s => [['now', M.molinosU(M.U(s, 'molinos')).fall > 0.5 ? "地面に" : 'charging']] },
  sancho: { text: "ロバに乗ったサンチョ・パンサ。彼はそこにあるものをそのまま見ている。", facts: () => [['says', "“no eran sino molinos de viento”"]] },
  marcos: { text: "読者と物語のあいだにある枠。第二の作者、翻訳者、シデ・ハメテ、そして物語そのもの。", facts: s => [['open', `${Math.min(Math.floor(M.marcosU(M.U(s, 'marcos')).open), M.FRAMES.length - 1)} of ${M.FRAMES.length - 1}`]] },
  lector: { text: "どの枠の外にもいる読者。すべてを判断するよう求められる。", facts: () => [['prologue', "“desocupado lector”"]] },
  personajes: { text: "ドン・キホーテとビスカヤ人。第8章の終わりから剣を振り上げたまま。", facts: () => [['resumed', "第9章"]] },
  lecho: { text: "II.74の臨終の場面。", facts: () => [['died', "“muerto naturalmente”"]] },
  identidad: { text: "騎士は消え、ひとりの男が戻ってくる。“yo fui loco, y ya soy cuerdo”。", facts: s => [['now', M.muerteU(M.U(s, 'muerte')).fade > 0.5 ? "Alonso Quijano el Bueno" : "don Quijote"]] },
  dolientes: { text: "姪、家政婦、サンチョ、司祭、サンソン・カラスコ、そして床屋。", facts: () => [['epitaph', "“morir cuerdo y vivir loco”"]] },
  pluma: { text: "シデ・ハメテはペンを掛ける。偽の歴史家がそれを手に取れないように。", facts: () => [['against', "アベリャネーダによる偽の第二部(1614年)"]] },
  escenario: { text: `${M.BURLADOR.acts}幕のコメディア。${M.BURLADOR.printed}年に出版。`, facts: () => [['verse', 'polimetría']] },
  victimas: { text: "ドン・フアンがだます4人の女性。劇に登場する順。", facts: () => M.BURLAS.map(b => [b.where, b.whom]) },
  donjuan: { text: "ドン・フアン・テノーリオ。欺きを楽しみとし、悔い改めはいつも先延ばしにする。", facts: () => [['refrain', "“¡qué largo me lo fiáis!”"]] },
  convidado: { text: "ドン・ゴンサロ・デ・ウジョーアの像。神の裁きをもたらす石の客。", facts: () => [['verdict', "“quien tal hace, que tal pague”"]] },
  mesa: { text: "礼拝堂での晩餐。そこでは彼に向けて繰り返しの歌が歌われる。", facts: () => [['song', "“siendo tan breve el cobrarse”"]] },
  texto: { text: "小論文が分析する本文。赤は証拠として引用する行を示す。", facts: () => [['lines', '2, 11, 14']] },
  rasgo: { text: "その時代、運動、またはジャンルの特徴。", facts: () => [['here', M.ESSAY[0].ex]] },
  contexto: { text: "設問が指定する歴史的、社会的、文化的な背景。", facts: () => [['here', M.ESSAY[1].ex]] },
  recurso: { text: "特徴と背景を支える文学技法。", facts: () => [['here', M.ESSAY[2].ex]] },
  tesis: { text: "最高点が求めるように、3つをつなぐ主張。", facts: () => [['scored', `${M.EXAM.q3pts}点:内容5点、言語5点`]] },
};
