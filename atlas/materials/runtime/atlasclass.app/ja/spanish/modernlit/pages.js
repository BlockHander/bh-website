// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. Public-domain texts are copied from es.wikisource (the URL beside each);
// San Manuel Bueno, mártir (1931) is still under US copyright, so it is described, not quoted (the one line given is the
// Apostles' Creed, which the novel's villagers recite). Explanations in English; quotations and terms in Spanish.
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
const es = t => `<i lang="es">${t}</i>`;
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));

// Darío, “A Roosevelt”, Cantos de vida y esperanza (1905), as in the Madrid edition of 1918 (its punctuation kept):
// https://es.wikisource.org/wiki/A_Roosevelt
const ROOSEVELT = ["Es con voz de la Biblia, o verso de Walt Whitman,", "que habría que llegar hasta ti, Cazador!", "Primitivo y moderno, sencillo y complicado,", "con un algo de Washington y cuatro de Nemrod!", "Eres los Estados Unidos,", "eres el futuro invasor", "de la América ingenua que tiene sangre indígena,", "que aun reza a Jesucristo y aun habla en español."];
// a listening passage written for Atlas: a short talk on Modernismo, by a (fictional) Mexican professor
const LECTURE = [['A', "El modernismo nació en América, no en España. En 1888 el nicaragüense Rubén Darío publicó en Chile un libro breve, Azul, y con él cambió la manera de escribir en nuestra lengua. Los modernistas buscaban la música del verso, los colores, los perfumes, los cisnes y las princesas de tierras lejanas. Pero no todo era evasión. Después de 1898, cuando los Estados Unidos entraron en Cuba y Puerto Rico, el mismo Darío escribió poemas sobre el destino de la América hispana, como “A Roosevelt”. En España, ese mismo año de derrota hizo que un grupo de escritores, la llamada Generación del 98, mirara hacia adentro: hacia Castilla, hacia la fe y hacia la identidad del país."]];

export const PAGES = [
  {
    kicker: "第5章", title: "La Generación del 98 y el Modernismo", sub: "失われた帝国、文学の新大陸",
    body: `
      <p class="lede">${M.WAR.start}年、スペインはアメリカ合衆国との短い戦争に敗れ、帝国に残っていた最後の領土を失いました。パリ条約で${M.WAR.lost.join(', ')}を手放したのです。スペイン人はこれを単に「el Desastre」(大惨事)と呼びました。</p>
      <p>大西洋の両岸の作家たちが、この年に答えを出しました。スペインでは、のちに${es("Generación del 98")}と呼ばれる一群の作家が内面に目を向け、スペインとは何か、何を信じているのか、何が残っているのかを問いました。スペイン語圏のアメリカでは、10年ほど前に${es("Modernismo")}という新しい詩が始まっており、作家たちは自分たちのアメリカとは何か、北の新興大国に何を負い、何を恐れるのかを問いました。</p>
      <p>図はこの単元の地図です。スペインは青、赤はキューバとプエルトリコで、${M.WAR.treaty}に失われました(フィリピンとグアムはこの地図の外にあります)。さらに必読の5作品の出身地も示します。ホセ・マルティはキューバと亡命先のニューヨークで書き、ルベン・ダリオはニカラグアで生まれ、アントニオ・マチャードとミゲル・デ・ウナムーノはカスティーリャで書き、ウルグアイ生まれのオラシオ・キロガはアルゼンチンのミシオネスの密林を舞台に物語を書きました。</p>
      <p>必読の作品は、マルティのエッセイ「Nuestra América」(${W.marti.y})、ダリオの詩「A Roosevelt」(${W.roosevelt.y})、マチャードの詩「He andado muchos caminos」(${W.machado.y})、キロガの短編「El hijo」(${W.quiroga.y})、ウナムーノの中編小説 <i>San Manuel Bueno, mártir</i>(${W.unamuno.y})です。CEDはこの単元に約${M.PERIODS[0]}~${M.PERIODS[1]}授業時間を充てています。</p>
      <p>どの単元でも、コースは各作品について五つのことを求めます。主題、文学的技法とその効果、ジャンル、その時代や運動をどう映しているか、そしてそれを形づくった背景です。試験の${M.EXAM.mcq}問の選択問題(${M.EXAM.listen}問は音声)と${M.EXAM.frq}問の記述問題は、この五つすべてをスペイン語で問います。</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 62, dist: 84 }, lit: 'colonies', look: {}, scene: 'map',
    fig: "1898年と、この単元の作家たち",
  },
  {
    kicker: "2.C", title: "二つの運動", sub: "アメリカ大陸のモデルニスモ、スペインの98年世代",
    body: `
      <p class="lede">The unit holds two movements that overlap in time but face different ways. Relating a text to its period or movement is a core skill, and the exam’s first free-response question asks you to name the period of an excerpt.</p>
      <p><b>${es("Modernismo")}</b> (in red on the strip) began in Spanish America. Its usual starting date is Darío’s <i>Azul…</i>, published in Valparaíso, Chile, in 1888; Martí’s prose and early verse are counted among its forerunners. The ${es('modernistas')} wanted a new music in Spanish verse, renewed meters, rich colour and sensation (${es('sinestesia')}), exotic and classical images (swans, princesses, Greek gods) and a cosmopolitan culture. After 1898 the movement also turned to public themes: Hispanic identity and the power of the United States.</p>
      <p><b>The ${es("Generación del 98")}</b> (in blue) is a Spanish group: Unamuno, Machado, Azorín, Pío Baroja, Valle-Inclán and others, named after the “Disaster” (Azorín gave the label currency in 1913). Their writing is sober rather than ornamental. It returns to the landscape of Castile, to Spain’s history and soul, and to personal questions of faith, doubt and death.</p>
      <p>Listen to a short talk on the two movements, as the exam’s listening section might give it. On the real exam a presentation is played once.</p>
      ${listen(LECTURE, { lang: 'es-MX', label: "Escucha la presentación", kind: 'lecture', plays: 1 })}
      <p>The figure sets the five works on the strip: red blocks for the Americas’ Modernismo and its heirs, blue for the Spaniards of 1898.</p>`,
    cam: { target: [ST.movements + 1, 1, 0.4], az: 0, el: 40, dist: 58 }, lit: 'modernismo', look: {}, scene: 'movements',
    fig: "モデルニスモと98年世代、1880~1940年",
  },
  {
    kicker: "2.E", title: "“Nuestra América”", sub: "ホセ・マルティ、1891年:巨人が来る前に、自分たちを知れ",
    body: `
      <p class="lede">「Nuestra América」はエッセイ(${es('ensayo')})で、キューバの亡命詩人ホセ・マルティが${W.marti.y}年1月にニューヨークとメキシコシティで発表しました。マルティは1895年にキューバ独立のために戦って死にます。主張はこうです。スペイン語圏アメリカの若い共和国は、自分たちの民を知り、その知識によって統治しなければならない。輸入したモデルに頼ってはならない。そして、自分たちを知らない強大な隣国を前に、団結しなければならない。</p>
      ${''}${prose([
        "Ya no podemos ser el pueblo de hojas, que vive en el aire, con la copa cargada de flor, restallando o zumbando, según la acaricie el capricho de la luz, o la tundan y talen las tempestades: ¡los árboles se han de poner en fila, para que no pase el gigante de las siete leguas!"],
        "ホセ・マルティ「Nuestra América」(1891年)")}
      <p>エッセイは${es('metáforas')}(隠喩)で論を進めます。風のなすがままに散らばる「pueblo de hojas」(葉の民)は、一列に並ぶ木々にならなければなりません。団結こそ防衛です。「gigante de las siete leguas」(七里の巨人)は、一歩で七里を行くおとぎ話の長靴から来た表現で、アメリカ合衆国を指します。マルティは、ワシントンでの汎米会議(1889~90年)でその野心を見ていました。国内にある危険は、「detrás de cada árbol」(木々の陰)で待つ${es('tigre')}、つまり共和国の内側で生き続ける植民地時代の過去です(「La colonia continuó viviendo en la república」)。</p>
      <p>処方箋は自己認識です。「El gobierno ha de nacer del país.」「La universidad europea ha de ceder a la universidad americana.」世界を接ぎ木してもよいが、「pero el tronco ha de ser el de nuestras repúblicas」。酸っぱいワインでさえ誇りです。「El vino, de plátano; y si sale agrio, ¡es nuestro vino!」</p>
      <p>この作品のCED用語は${es("metáfora, símil, símbolo, metonimia, hipérbole, tono, antítesis, paradoja")}。主題は${es("las sociedades en contacto")}、${es("el imperialismo")}、${es("el nacionalismo y el regionalismo")}です。議論を支える対比に注目しましょう。「el libro importado」と「el hombre natural」、「la falsa erudición」と「la naturaleza」です。</p>
      ${essay("Martí convierte la geografía en argumento: el “pueblo de hojas” que se dispersa con el viento debe hacerse fila de árboles, porque sólo una América que se conoce a sí misma podrá detener al “gigante de las siete leguas”.")}`,
    cam: { target: [ST.marti - 1, 1.8, 0], az: -6, el: 22, dist: 34 }, lit: 'trees', look: {}, scene: 'marti',
    fig: "木々が一列に並ぶ",
  },
  {
    kicker: "1.C", title: "“A Roosevelt”", sub: "ルベン・ダリオ、1904年:狩人への呼びかけ",
    body: `
      <p class="lede">ダリオは「A Roosevelt」を${M.POEM_YEAR}年に書きました。アメリカ合衆国が運河を造るためにパナマのコロンビアからの分離独立を後押しした翌年です。詩は <i>Cantos de vida y esperanza</i>(${M.BOOK_YEAR})に収められました。これは政治に向けられた${es("Modernismo")}です。</p>
      ${poem(ROOSEVELT, "ルベン・ダリオ「A Roosevelt」、<i>Cantos de vida y esperanza</i>(1905年)、1–8行")}
      <p>詩全体が${es('apóstrofe')}(呼びかけ)です。詩の語り手は、セオドア・ルーズベルト、すなわち「Cazador」(猛獣狩りの狩人)に直接語りかけます。その肖像は${es('antítesis')}と${es('paradojas')}で組み立てられています。「Primitivo y moderno, sencillo y complicado」、「un algo de Washington y cuatro de Nemrod」(Nemrodは聖書の狩人の王)。彼は「la América ingenua」への「el futuro invasor」です。</p>
      <p>やがて詩は「No.」という一語と「Mas」で転じ、「la América nuestra」で答えます。詩人王ネサワルコヨトルやモクテスマから「la América católica, la América española」まで、合衆国にないものを長く${es('enumeración')}します。イメージは神話的で官能的で(「vive de luz, de fuego, de perfume, de amor」)、アンデスは合衆国が動くと「vértebras enormes」が震える一つの身体になります(${es('prosopopeya')}、擬人法)。自由の女神は「levanta su antorcha en Nueva York」して「el camino de la fácil conquista」を照らします。自由が皮肉な${es('símbolo')}になっているのです。</p>
      <p>最後の行が決定的な一撃です。「Y, pues contáis con todo, falta una cosa: Dios!」図は詩の前半と後半を重ねています。合衆国は青、「la América nuestra」は赤で、青の積み重ねには一つだけ空いた場所があります。</p>
      <p>形式は、おもに${es('alejandrinos')}(14音節、7+7)に、より短い行を混ぜたものです。ホイットマンのような自由な動きで、CEDは${es("verso libre")}として挙げています。主題は${es("las sociedades en contacto, el imperialismo, el nacionalismo y el regionalismo")}です。</p>`,
    cam: { target: [ST.roosevelt, 2.4, 0.6], az: 0, el: 14, dist: 30 }, lit: 'america', look: {}, scene: 'roosevelt',
    fig: "積み重なる二つのアメリカ",
  },
  {
    kicker: "1.C", title: "“He andado muchos caminos”", sub: "アントニオ・マチャード:二種類の人間を見てきた歩く人",
    body: `
      <p class="lede">アントニオ・マチャード(セビリャ、1875年 - コリウール、1939年)は、この詩を <i>Soledades. Galerías. Otros poemas</i>(${W.machado.y})に収めました。これは最初の詩集 <i>Soledades</i>(1903年)を増補した版です。語り手は世界を見てきた旅人で、人々を二種類に分けます。</p>
      ${''}${poem(M.MACHADO, "アントニオ・マチャド「He andado muchos caminos」、<i>Soledades. Galerías. Otros poemas</i>")}
      ${listen(M.MACHADO.filter(Boolean).map(l => ['A', l]), { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p>形式は古いバラードのものです。${M.MACHADO.filter(Boolean).length}の${es('octosílabos')}で、偶数行に${M.ASSONANCE}の${es("rima asonante")}が入ります(veredas, riberas, tristezas, negra…)。図は1行目の音節を数えています。「He‿an-da-do-mu-chos-ca-mi-nos」、「He andado」が${es('sinalefa')}でつながると8音節で、最後のアクセントは7番目に来ます。</p>
      <p>冒頭は${es('hipérbole')}(誇張)です。「cien mares」、「cien riberas」。続いて二種類の人々が出てきます。悪い人々は高慢で陰気で、「borrachos de sombra negra」(ワインではなく闇に酔った人々、${es('metáfora')})であり、「pedantones al paño」、つまり物陰からうかがう物知り顔で、「miran, callan y piensan / que saben」。その評決は、ページに1連だけ置かれた2行です。「Mala gente que camina / y va apestando la tierra…」</p>
      <p>良い人々は「danzan o juegan」し、「sus cuatro palmos de tierra」を耕し、ワインのあるところではワインを、ないところでは「agua fresca」を飲み、最後に「descansan bajo la tierra」。「Tierra」は三つの連を閉じます。耕す土地、悪い人々が汚す大地、そして墓です。素朴な人々は時間と死と調和して生きます。これがこの詩の静かな倫理であり、98年世代が村々に見つけたいと願ったスペインの${es('símbolo')}でもあります。</p>
      <p>CED用語は${es("hipérbole, alusión, imagen, símbolo, metáfora")}。主題は${es("las relaciones interpersonales; el individuo y la comunidad; la amistad y la hostilidad")}です。</p>`,
    cam: { target: [ST.machado - 4, 1.8, 0.6], az: -6, el: 20, dist: 44 }, lit: 'good', look: {}, scene: 'machado',
    fig: "octosílabo と道",
  },
  {
    kicker: "1.E", title: "<i>San Manuel Bueno, mártir</i>", sub: "ミゲル・デ・ウナムーノ、1931年:信じられなかった司祭",
    body: `
      <p class="lede">ウナムーノ(ビルバオ、1864年 - サラマンカ、1936年)はサラマンカ大学の学長で、この中編小説を1930年に書き、${W.unamuno.y}年に出版しました。98年世代の、疑いを描いた偉大な書です。(米国ではまだ著作権が続いているため、このページは引用せず、内容を説明します。)</p>
      <p><b>枠組み。</b>語り手は${es("Ángela Carballino")}で、数年後に、バルベルデ・デ・ルセルナ村の主任司祭ドン・マヌエルの回想録を書きます。短いエピローグでは、自らを作者と名乗る第二の声が、原稿が手元に来たので、そのまま出版したと言います。この枠組みは${es('metaficción')}(メタフィクション)です。小説は書かれ、受け渡されていく自分自身を見せ、聖人の物語をどこまで信じられるのかを読者に問います(${es("narrador fidedigno o no fidedigno")})。</p>
      <p><b>秘密。</b>ドン・マヌエルは聖人として愛されています。働き、慰め、争いを収めます。ところが村中がクレド(信仰宣言)を唱えるとき、「creo en la resurrección de la carne y la vida perdurable」のところで彼の声は途切れます。アメリカから懐疑的になって戻ったアンヘラの兄ラサロは、その理由を知ります。ドン・マヌエルは永遠の命を信じていませんが、人々の信仰が暮らしを耐えられるものにすると考えて、それを生かし続けているのです。彼はその嘘の${es('mártir')}です。</p>
      <p><b>象徴としての舞台。</b>村は湖と山のあいだにあります。山は信仰と忍耐を表し、静かな湖は、その下に沈んだ村があると言われ、疑いと、ドン・マヌエルが隠している水面下の生を表します。図は語りの三つの枠を重ねて、アンヘラの回想録を青で示し、その上に湖、山、沈んだ家々を置いています。</p>
      <p>CED用語は${es("flashback, ambigüedad, personaje, narrador fidedigno o no fidedigno, símil, metáfora, símbolo, punto de vista, trama, desdoblamiento, metaficción, yuxtaposición")}。主題は${es("la dualidad del ser; la espiritualidad y la religión; la imagen pública y la imagen privada; la introspección")}です。2025年には、試験で単一テキストの小説論述(第3問)の作品となり、ジャンルとしての小説と20世紀初めのスペインが問われました。</p>`,
    cam: { target: [ST.unamuno, 2.2, 0.4], az: -8, el: 32, dist: 54 }, lit: 'manuel', look: {}, scene: 'unamuno',
    fig: "湖と山、そして語り手",
  },
  {
    kicker: "1.F", title: "“El hijo”", sub: "オラシオ・キロガ、1928年:父、一発の銃声、そして幸せな帰り道",
    body: `
      <p class="lede">オラシオ・キロガ(ウルグアイのサルト、1878年 - ブエノスアイレス、1937年)は${es('modernista')}として出発し、ラプラタ地方を代表する短編作家になりました。長年、ミシオネスの密林で暮らしました。「El hijo」(${W.quiroga.y})はそこで、ある夏の一日のうちに起こります。</p>
      ${''}${prose([
        "Es un poderoso día de verano en Misiones, con todo el sol, el calor y la calma que puede deparar la estación. La naturaleza plenamente abierta, se siente satisfecha de sí.",
        "Como el sol, el calor y la calma ambiente, el padre abre también su corazón a la naturaleza."],
        "オラシオ・キロガ「El hijo」(1928年)、冒頭")}
      <p>男やもめの父親は、自分で仕込んだとおり、${M.SON_AGE}歳の息子に散弾銃を持たせて一人で狩りに行かせます。父親は視力が弱く、幻覚に悩まされたことがあります。以前、作業場で少年が殺されるのを「見た」のです。10時に銃声が1発聞こえます。正午が過ぎ、12時半になっても、少年は戻りません。父親は藪に入っていきますが、少年の名を呼ぶのが怖くてできません。呼べば「la confesión de su muerte」になるからです。ついに、息子が脇道から出てくるのが見え、抱きしめ、二人は一緒に家へ歩きます。父親は微笑んでいます。</p>
      <p>そして最後の段落が、すべてをひっくり返します。「Sonríe de alucinada felicidad… Pues ese padre va solo.」息子は柵の杭のそばで有刺鉄線に絡まって横たわり、「muerto desde las diez de la mañana」。幸せな結末は幻覚でした。図は時計を刻んでいます。10時の銃声、その時から柵のそばにいる赤の少年、そして帰り道で父親が思い描く青の息子です。</p>
      <p>語りは現在形で、父親の心に寄り添います(三人称の語り手が彼の${es("fluir de conciencia")}、つまり意識の流れに入り込みます)。そのため読者は、彼の希望と${es('desdoblamiento')}、すなわち見えているものと現実との裂け目を共有します。自然は擬人化されています(${es('prosopopeya')})。「se siente satisfecha」、のちに「se halla detenida… esperándolo」。CEDは${es("ambiente, ambigüedad, narrador fidedigno o no fidedigno")}と${es('metaficción')}も挙げています。主題は${es("las relaciones familiares; la construcción de la realidad")}です。</p>`,
    cam: { target: [ST.quiroga + 1.5, 2, 0.4], az: -6, el: 26, dist: 44 }, lit: 'ghost', look: {}, scene: 'quiroga',
    fig: "夏の一日を、時計に沿って",
  },
  {
    kicker: "5.B", title: "試験では:テキスト説明", sub: "作者、時代、主題を1段落で",
    body: `
      <p class="lede">記述問題の第1問は、約15分の短い答えです。必読作品の一節を読みますが、ページのどこにも作品名は書かれていません。1段落で、スペイン語で、<b>作者</b>と<b>時代</b>を示し、与えられた<b>主題</b>が抜粋の中で作品全体とどう関わって展開するかを説明します。</p>
      <p>配点は${M.EXAM.q1Pts}点です。内容1~3点と言語1~3点で、それぞれ応答全体について判断されます。内容で3点を取るには、主題の展開を適切な根拠で説明し、時代を正しく示します(作者は書いてあれば望ましいですが、3点に必要なのは時代です)。問いを言い換えただけでは0点です。</p>
      <p>「El hijo」の最後の数行を、主題を${es("la construcción de la realidad")}として取り上げましょう。主題を支える語句を集めます(図の赤)。「alucinada felicidad」、「se apoya en el vacío」、「muerto desde las diez de la mañana」。作者と時代を示します(オラシオ・キロガ、20世紀初め、${es("Modernismo")}以後のウルグアイ人作家)。そのうえで説明します。抜粋は、父親の帰り道のすべてが彼の心がつくったものだと示しており、語り手が父親の幻覚に注意を促していた物語の冒頭に結びつきます。</p>
      ${essay("El fragmento pertenece a “El hijo”, cuento de Horacio Quiroga, escritor uruguayo de principios del siglo XX. Aquí la realidad se construye y se destruye en dos frases: el padre “sonríe de alucinada felicidad”, pero “su brazo se apoya en el vacío”. Toda la escena del regreso, que el lector había creído, es una alucinación. El final cumple lo que el narrador anunció al principio, cuando contó que el padre, “de estómago y vista débiles”, sufría alucinaciones; la tragedia es que la mente del padre crea la única realidad que puede soportar, mientras el hijo yace “muerto desde las diez de la mañana”.")}
      <p>二つの習慣が差を生みます。短い語句を引用し、それぞれが何をしているかを言うこと。そして、問いが求めるとおり、抜粋を作品全体に1文で結びつけることです。</p>`,
    cam: { target: [ST.skill + 0.5, 1.6, 0], az: -4, el: 10, dist: 36 }, lit: 'claim', look: {}, scene: 'skill',
    fig: "根拠、作者と時代、主題",
  },
];

const tNow = s => M.hm(M.quirogaT(M.U(s, 'quiroga')));
export const PLATES = {
  spain: { text: "1898年のスペイン:合衆国との戦争が、1492年に始まった帝国の残りを終わらせた。", facts: () => [['war', `${M.WAR.start}`], ['treaty', `パリ、${M.WAR.treaty}年12月10日`]] },
  colonies: { text: "キューバとプエルトリコ、スペインが1898年に失ったカリブ海の植民地。フィリピンとグアムも割譲された。", facts: () => [['lost', M.WAR.lost.join(', ')]] },
  writers: { text: "この単元の作家たちが暮らし、書いた場所。", facts: () => M.PLACES.map(p => [p.name, p.who]) },
  timeline: { text: `${M.TL.from}年から${M.TL.to}年まで、5年ごとに目盛り。`, facts: () => M.WORKS.map(w => [`${w.y}`, `${w.who}, ${w.what}`]) },
  modernismo: { text: "モデルニスモ:スペイン語圏アメリカで生まれ、音楽、色彩、国際的な文化を求め、のちにヒスパニックのアイデンティティへ向かった。", facts: () => [['years', `${M.SPANS[0].a}–${M.SPANS[0].b}`], ['leader', "ルベン・ダリオ"]] },
  noventa: { text: "98年世代:「大惨事」の後に書いたスペイン人作家たち。カスティーリャ、歴史、信仰、疑いを主題とした。", facts: () => [['years', `${M.SPANS[1].a}–${M.SPANS[1].b}`], ['writers', "Unamuno, Machado, Azorín, Baroja, Valle-Inclán"]] },
  works: { text: "必読の5作品。それぞれ出版年の位置に立っている。", facts: () => M.WORKS.map(w => [w.what, `${w.y}`]) },
  ground: { text: "エッセイの「アメリカ」:リオ・ブラボからパタゴニアまでの共和国。", facts: () => [["作者", "ホセ・マルティ"], ['published', `${W.marti.y}年1月`]] },
  trees: { text: "「¡los árboles se han de poner en fila, para que no pase el gigante de las siete leguas!」団結は防衛。", facts: s => [["一列に", `${Math.round(100 * M.martiU(M.U(s, 'marti')).line)}%`]] },
  giant: { text: "七里の長靴をはいた巨人:合衆国、スペイン語圏アメリカを知らない隣国。", facts: () => [['danger', "“El desdén del vecino formidable”"]] },
  tiger: { text: "「El tigre espera, detrás de cada árbol」:共和国の内側で生き続ける植民地の習慣。", facts: () => [['', "“La colonia continuó viviendo en la república”"]] },
  us: { text: "詩の中の合衆国像:強く、教養があり、豊かで、ヘラクレスとマモンを崇める。", facts: () => M.US_TRAITS.map((t, i) => [`${i + 1}`, `“${t}”`]) },
  america: { text: "「la América nuestra」:古い詩、古代の帝国、カトリックでスペイン語を話し、「de Amor」で生きる。", facts: () => M.AM_TRAITS.map((t, i) => [`${i + 1}`, `“${t}”`]) },
  god: { text: "最後の行:「Y, pues contáis con todo, falta una cosa: Dios!」神以外はすべてある。", facts: () => [['device', "詩の最後の対比"]] },
  poet: { text: "語り手はルーズベルトに「tú」と呼びかけ、のちに合衆国に「vosotros」と呼びかける。呼びかけ(apóstrofe)である。", facts: () => [['addressee', '“Cazador”']] },
  poem: { text: "マチャードの詩を1行ずつ。青は偶数行で、母音韻 é-a を共有する。", facts: () => [['lines', `${M.MACHADO.filter(Boolean).length}`], ['meter', 'octosílabo']] },
  meter: { text: `数えた1行目:${M.SYL}音節、最後のアクセントは${M.STRESS}番目(赤)。`, facts: s => [['counted', `${Math.min(Math.floor(M.machadoU(M.U(s, 'machado')).count + 0.001), M.SYL)} of ${M.SYL}`]] },
  road: { text: "「He andado muchos caminos, / he abierto muchas veredas」:旅人であり証人である語り手。", facts: () => [['hyperbole', "“cien mares”, “cien riberas”"]] },
  bad: { text: "高慢な人、陰気な人、隠れた物知り顔の人:「Mala gente que camina / y va apestando la tierra…」", facts: () => [['metaphor', "“borrachos de sombra negra”"]] },
  good: { text: "踊り、わずかな土地を耕し、最後に「bajo la tierra」で休む素朴な人々。", facts: () => [["彼らは働く", "“sus cuatro palmos de tierra”"]] },
  frames: { text: "三つの枠:作者のエピローグが、アンヘラの回想録を包み、それがドン・マヌエルの生涯を包む。", facts: () => M.FRAMES.map((f, i) => [`${i + 1}`, f]) },
  lake: { text: "湖:沈んだ村の伝説をたたえる静かな水。疑いと、隠されたもの。", facts: () => [["の象徴", "疑い、隠された深み"]] },
  village: { text: "湖の下にあるといわれる村:ドン・マヌエルの秘密のように、埋もれた生。", facts: () => [['', "村人が語る伝説"]] },
  mountain: { text: "湖にそびえる山:信仰と忍耐が、疑いの上に立っている。", facts: () => [["の象徴", 'faith']] },
  manuel: { text: "ドン・マヌエル:聖人として愛されるが、「la resurrección de la carne y la vida perdurable」では沈黙する。", facts: () => [['secret', "彼は永遠の命を信じられない"]] },
  angela: { text: "語り手のアンヘラ・カルバリーノ:彼の死の数年後に、記憶から彼の生涯を書く。", facts: () => [["視点", "一人称、目撃者"]] },
  monte: { text: "ミシオネス:「un poderoso día de verano」、monte、bañado、赤い picadas。", facts: () => [['time', "一日、3時10分前"]] },
  workshop: { text: "作業場。父親はここで、息子が銃弾に倒れるのを一度「見た」。最初の幻覚。", facts: () => [["彼は", "ベルトのバックルをやすりで削っていた"]] },
  fence: { text: "有刺鉄線の柵。銃を手にそれを越えるとき、少年は倒れた。", facts: () => [['when', M.hm(M.TIMES.shot)]] },
  father: { text: "父親:「sin otra fe ni esperanza que la vida de su hijo」の男やもめ。", facts: s => [['now', tNow(s)]] },
  son: { text: `${M.SON_AGE}歳の息子、サン=テティエンヌ銃を持って外に出る。赤は、彼が本当にいる場所。`, facts: s => [['now', M.quirogaT(M.U(s, 'quiroga')) >= M.TIMES.shot ? "柵のそばに" : 'hunting']] },
  ghost: { text: "父親が戻ってくるのを見て一緒に家へ歩く息子:幻覚。「Pues ese padre va solo.」", facts: () => [["彼の言葉", '“Piapiá…”']] },
  clock: { text: "物語の時計:10時の銃声、正午、12時半、3時。", facts: s => [['time', tNow(s)]] },
  hijoleaf: { text: "「El hijo」の最後の数行、印刷されたとおり。赤は根拠に使う三つの語句。", facts: () => M.HIJO_MARKS.map((m, i) => [`${i + 1}`, `“${m.words}”`]) },
  evidence: { text: "ステップ1:根拠を、正確に引用する。", facts: () => [['count', `${M.SKILL_MARKS}`]] },
  who: { text: "ステップ2:作者と時代。最高の内容点に必要なのは時代。", facts: () => [['author', "オラシオ・キロガ"], ['period', "20世紀初め"]] },
  claim: { text: "ステップ3:主題がどう展開するかを、物語全体に結びつけて。", facts: () => [['scored', `内容1~3 + 言語1~3 = ${M.EXAM.q1Pts}`]] },
};
