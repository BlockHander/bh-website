// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. Public-domain texts are copied from es.wikisource (the URL beside each);
// San Manuel Bueno, mártir (1931) is still under US copyright, so it is described, not quoted (the one line given is the
// Apostles' Creed, which the novel's villagers recite). Explanations in English; quotations and terms in Spanish.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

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
    kicker: "第 5 章", title: "La Generación del 98 y el Modernismo", sub: "失落的帝國,新的文學大陸",
    body: `
      <p class="lede">${M.WAR.start} 年,西班牙在對美國的一場短暫戰爭中落敗,也失去了帝國的最後殘餘:根據《巴黎條約》,西班牙割讓了 ${M.WAR.lost.join(', ')}。西班牙人直接稱它為“el Desastre”(災難)。</p>
      <p>那一年,大西洋兩岸的作家都作出了回應。在西班牙,後來被稱為 ${es("Generación del 98")} 的一群人轉向內省,追問西班牙是什麼、信仰什麼、還剩下什麼。在西屬美洲,一種稱為 ${es("Modernismo")} 的新詩已在十年前興起,作家們則追問自己的美洲是什麼,對北方崛起的強權虧欠什麼,又該懼怕什麼。</p>
      <p>圖中標出本單元的地圖:藍色是西班牙;紅色是 ${M.WAR.treaty} 年失去的古巴與波多黎各(菲律賓和關島在這張地圖之外);還有五部指定作品的來源地。José Martí 在古巴寫作,後來流亡紐約;Rubén Darío 生於尼加拉瓜;Antonio Machado 與 Miguel de Unamuno 在卡斯提亞寫作;Horacio Quiroga 生於烏拉圭,他的故事以阿根廷米西奧內斯的叢林為背景。</p>
      <p>指定閱讀的作品是 Martí 的散文“Nuestra América”(${W.marti.y})、Darío 的詩“A Roosevelt”(${W.roosevelt.y})、Machado 的詩“He andado muchos caminos”(${W.machado.y})、Quiroga 的短篇小說“El hijo”(${W.quiroga.y}),以及 Unamuno 的中篇小說 <i>San Manuel Bueno, mártir</i>(${W.unamuno.y})。CED 建議這個單元用約 ${M.PERIODS[0]}–${M.PERIODS[1]} 堂課。</p>
      <p>和每個單元一樣,課程對每部作品提出五個問題:主題、文學手法及其效果、體裁、它如何反映所屬的時期或運動,以及塑造它的背景脈絡。考試的 ${M.EXAM.mcq} 道選擇題(其中 ${M.EXAM.listen} 道是聽力)和 ${M.EXAM.frq} 道問答題,都以西班牙語測驗這五項。</p>
    `,
    cam: { target: [ST.map, 0, 1], az: 0, el: 62, dist: 84 }, lit: 'colonies', look: {}, scene: 'map',
    fig: "1898 年與本單元的作家",
  },
  {
    kicker: "2.C", title: "兩個運動", sub: "美洲的 Modernismo,西班牙的 Generación del 98",
    body: `
      <p class="lede">The unit holds two movements that overlap in time but face different ways. Relating a text to its period or movement is a core skill, and the exam’s first free-response question asks you to name the period of an excerpt.</p>
      <p><b>${es("Modernismo")}</b> (in red on the strip) began in Spanish America. Its usual starting date is Darío’s <i>Azul…</i>, published in Valparaíso, Chile, in 1888; Martí’s prose and early verse are counted among its forerunners. The ${es('modernistas')} wanted a new music in Spanish verse, renewed meters, rich colour and sensation (${es('sinestesia')}), exotic and classical images (swans, princesses, Greek gods) and a cosmopolitan culture. After 1898 the movement also turned to public themes: Hispanic identity and the power of the United States.</p>
      <p><b>The ${es("Generación del 98")}</b> (in blue) is a Spanish group: Unamuno, Machado, Azorín, Pío Baroja, Valle-Inclán and others, named after the “Disaster” (Azorín gave the label currency in 1913). Their writing is sober rather than ornamental. It returns to the landscape of Castile, to Spain’s history and soul, and to personal questions of faith, doubt and death.</p>
      <p>Listen to a short talk on the two movements, as the exam’s listening section might give it. On the real exam a presentation is played once.</p>
      ${listen(LECTURE, { lang: 'es-MX', label: "Escucha la presentación", kind: 'lecture', plays: 1 })}
      <p>The figure sets the five works on the strip: red blocks for the Americas’ Modernismo and its heirs, blue for the Spaniards of 1898.</p>`,
    cam: { target: [ST.movements + 1, 1, 0.4], az: 0, el: 40, dist: 58 }, lit: 'modernismo', look: {}, scene: 'movements',
    fig: "Modernismo 與 Generación del 98,1880–1940",
  },
  {
    kicker: "2.E", title: "“Nuestra América”", sub: "José Martí,1891 年:在巨人到來之前,先認識你們自己",
    body: `
      <p class="lede">“Nuestra América” 是一篇散文(${es('ensayo')}),由古巴流亡詩人 José Martí 於 ${W.marti.y} 年 1 月在紐約與墨西哥城發表,他後來在 1895 年為古巴獨立戰死。它的論點是:西屬美洲的年輕共和國必須認識自己的人民,並依這種認識來治理,而不是依賴輸入的模式;還必須在一個不認識它們的強大鄰國面前團結起來。</p>
      ${''}${prose([
        "Ya no podemos ser el pueblo de hojas, que vive en el aire, con la copa cargada de flor, restallando o zumbando, según la acaricie el capricho de la luz, o la tundan y talen las tempestades: ¡los árboles se han de poner en fila, para que no pase el gigante de las siete leguas!"],
        "何塞·馬蒂，“Nuestra América”（1891）")}
      <p>這篇散文以 ${es('metáforas')}(隱喻)來論證。四散的“pueblo de hojas”(葉子之民)任由每陣風擺布,必須變成排成一列的樹木:團結即是防禦。“gigante de las siete leguas”(七里格巨人)出自童話中一步跨越七里格的靴子,指的是美國,Martí 曾在華盛頓的泛美會議(1889–90)上觀察它的野心。在國內,危險是一隻 ${es('tigre')},它埋伏在“detrás de cada árbol”:殖民的過去仍活在共和國內部(“La colonia continuó viviendo en la república”)。</p>
      <p>解方是認識自己。“El gobierno ha de nacer del país.” “La universidad europea ha de ceder a la universidad americana.” 世界可以嫁接上來,“pero el tronco ha de ser el de nuestras repúblicas”。就連酸澀的酒也是驕傲:“El vino, de plátano; y si sale agrio, ¡es nuestro vino!”</p>
      <p>這部作品的 CED 術語:${es("metáfora, símil, símbolo, metonimia, hipérbole, tono, antítesis, paradoja")}。主題:${es("las sociedades en contacto")};${es("el imperialismo")};${es("el nacionalismo y el regionalismo")}。請注意推動論證的對立:“el libro importado”對“el hombre natural”,“la falsa erudición”對“la naturaleza”。</p>
      ${essay("Martí convierte la geografía en argumento: el “pueblo de hojas” que se dispersa con el viento debe hacerse fila de árboles, porque sólo una América que se conoce a sí misma podrá detener al “gigante de las siete leguas”.")}
    `,
    cam: { target: [ST.marti - 1, 1.8, 0], az: -6, el: 22, dist: 34 }, lit: 'trees', look: {}, scene: 'marti',
    fig: "樹木排成一列",
  },
  {
    kicker: "1.C", title: "“A Roosevelt”", sub: "Rubén Darío,1904 年:對獵人的呼語",
    body: `
      <p class="lede">Darío 在 ${M.POEM_YEAR} 年寫下“A Roosevelt”,那是美國支持巴拿馬脫離哥倫比亞、以便修建運河的後一年,詩收錄於 <i>Cantos de vida y esperanza</i>(${M.BOOK_YEAR})。這是轉向政治的 ${es("Modernismo")}。</p>
      ${poem(ROOSEVELT, "魯文·達里奧，“A Roosevelt”，<i>Cantos de vida y esperanza</i>（1905），第 1–8 行")}
      <p>整首詩是一篇 ${es('apóstrofe')}(呼語):詩中的聲音直接對 Theodore Roosevelt 說話,稱他“Cazador”,大型獵物的獵人。它用 ${es('antítesis')} 和 ${es('paradojas')} 構築他的肖像:“Primitivo y moderno, sencillo y complicado”,“un algo de Washington y cuatro de Nemrod”(聖經中的獵人之王)。他是“la América ingenua”的“el futuro invasor”。</p>
      <p>接著詩在一個詞“No.”和“Mas”上轉折,以“la América nuestra”回答:一長串 ${es('enumeración')},列出它擁有而美國缺乏的一切,從詩人國王 Netzahualcóyotl 和 Moctezuma,到“la América católica, la América española”。意象富有神話與感官色彩(“vive de luz, de fuego, de perfume, de amor”),安地斯山成為一具身體,當美國一動,它的“vértebras enormes”就顫抖(${es('prosopopeya')},擬人)。自由女神像“levanta su antorcha en Nueva York”,照亮“el camino de la fácil conquista”:自由成了一個帶有反諷的 ${es('símbolo')}。</p>
      <p>最後一行給出重擊:“Y, pues contáis con todo, falta una cosa: Dios!” 圖把兩半疊起來,美國在藍色,“la América nuestra”在紅色,藍色那一疊上留下一個空位。</p>
      <p>形式:多為 ${es('alejandrinos')}(14 音節,7 + 7),夾雜較短的詩行,是自由、近似惠特曼的律動,CED 將它列為 ${es("verso libre")}。主題:${es("las sociedades en contacto, el imperialismo, el nacionalismo y el regionalismo")}。</p>
    `,
    cam: { target: [ST.roosevelt, 2.4, 0.6], az: 0, el: 14, dist: 30 }, lit: 'america', look: {}, scene: 'roosevelt',
    fig: "兩個美洲,疊在一起",
  },
  {
    kicker: "1.C", title: "“He andado muchos caminos”", sub: "Antonio Machado:看過兩種人的行路者",
    body: `
      <p class="lede">Antonio Machado(1875 年生於塞維亞,1939 年卒於科尤爾)把這首詩收在 <i>Soledades. Galerías. Otros poemas</i>(${W.machado.y})中,這是他第一本書 <i>Soledades</i>(1903)的擴充版。詩中的說話者是看遍世界的旅人,把世人分成兩種。</p>
      ${''}${poem(M.MACHADO, "安東尼奧·馬查多，“He andado muchos caminos”，<i>Soledades. Galerías. Otros poemas</i>")}
      ${listen(M.MACHADO.filter(Boolean).map(l => ['A', l]), { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p>形式沿用古老的敘事歌謠:${M.MACHADO.filter(Boolean).length} ${es('octosílabos')},偶數行以 ${es("rima asonante")} 在 ${M.ASSONANCE} 上押韻(veredas, riberas, tristezas, negra…)。圖數出第一行:“He‿an-da-do-mu-chos-ca-mi-nos”,當“He andado”由 ${es('sinalefa')} 連起來時共 8 個音節,最後的重音落在第 7 個。</p>
      <p>開頭是 ${es('hipérbole')}(誇飾):“cien mares”,“cien riberas”。接著是兩種人。壞人驕傲而陰鬱,“borrachos de sombra negra”(一個 ${es('metáfora')}:不是醉於酒,而是醉於黑暗),還有“pedantones al paño”,躲在暗處的觀察者,他們“miran, callan y piensan / que saben”。對他們的評斷是獨占一頁的兩行詩節:“Mala gente que camina / y va apestando la tierra…”</p>
      <p>好人“danzan o juegan”,耕作“sus cuatro palmos de tierra”,有酒的地方喝酒,沒酒的地方喝“agua fresca”,最後“descansan bajo la tierra”。“Tierra”結束了三個詩節:他們耕作的那塊地、壞人汙染的大地、墳墓。單純的人與時間和死亡和諧共處;這是詩安靜的倫理,也是 98 年一代人希望在鄉村裡找到的西班牙的一個 ${es('símbolo')}。</p>
      <p>CED 術語:${es("hipérbole, alusión, imagen, símbolo, metáfora")}。主題:${es("las relaciones interpersonales; el individuo y la comunidad; la amistad y la hostilidad")}。</p>
    `,
    cam: { target: [ST.machado - 4, 1.8, 0.6], az: -6, el: 20, dist: 44 }, lit: 'good', look: {}, scene: 'machado',
    fig: "octosílabo 與道路",
  },
  {
    kicker: "1.E", title: "<i>San Manuel Bueno, mártir</i>", sub: "Miguel de Unamuno,1931 年:無法相信的神父",
    body: `
      <p class="lede">Unamuno(1864 年生於畢爾包,1936 年卒於薩拉曼卡)是薩拉曼卡大學的校長,他在 1930 年寫下這部中篇小說,並於 ${W.unamuno.y} 年出版。它是 Generación del 98 關於懷疑的偉大之書。(它在美國仍在版權期內,所以這一頁只描述而不引用。)</p>
      <p><b>框架。</b>敘事者是 ${es("Ángela Carballino")},她多年後寫下對 Don Manuel 的回憶,他是 Valverde de Lucerna 村的本堂神父。在一篇簡短的後記中,第二個聲音自稱作者,說手稿落到他手中,他照原樣出版。這個框架是 ${es('metaficción')}(後設小說):小說展示自己如何被寫下、被傳遞,並問讀者,一個聖人的故事有多少可以相信(${es("narrador fidedigno o no fidedigno")})。</p>
      <p><b>祕密。</b>Don Manuel 被當作聖人愛戴:他工作、安慰人、化解爭執。但當全村一起誦念信經時,他的聲音在“creo en la resurrección de la carne y la vida perdurable”處沉默下來。Ángela 的哥哥 Lázaro 從美洲回來,已成懷疑論者,他得知了原因:Don Manuel 不相信永生,卻讓人們的信仰繼續存活,因為他認為這能使他們的生活可以忍受。他是那個謊言的 ${es('mártir')}。</p>
      <p><b>作為象徵的場景。</b>村子位於一座湖與一座山之間。山象徵信仰與堅忍;靜止的湖,據說湖下沉著一座淹沒的村莊,象徵懷疑,以及 Don Manuel 隱藏的、水面下的生命。圖把敘事的三層框架疊起來,Ángela 的回憶錄用藍色,並在上方放上湖、山和沉沒的房屋。</p>
      <p>CED 術語:${es("flashback, ambigüedad, personaje, narrador fidedigno o no fidedigno, símil, metáfora, símbolo, punto de vista, trama, desdoblamiento, metaficción, yuxtaposición")}。主題:${es("la dualidad del ser; la espiritualidad y la religión; la imagen pública y la imagen privada; la introspección")}。2025 年它是考試單一文本論文(第 3 題)的作品,論的是小說這個體裁與 20 世紀初的西班牙。</p>
    `,
    cam: { target: [ST.unamuno, 2.2, 0.4], az: -8, el: 32, dist: 54 }, lit: 'manuel', look: {}, scene: 'unamuno',
    fig: "湖、山,與誰在講述",
  },
  {
    kicker: "1.F", title: "“El hijo”", sub: "Horacio Quiroga,1928 年:一位父親、一聲槍響,與愉快的歸途",
    body: `
      <p class="lede">Horacio Quiroga(1878 年生於烏拉圭薩爾托,1937 年卒於布宜諾斯艾利斯)起初是 ${es('modernista')},後來成為拉普拉塔河地區最偉大的短篇小說作家,多年住在米西奧內斯的叢林。“El hijo”(${W.quiroga.y})的故事就發生在那裡的一個夏日。</p>
      ${''}${prose([
        "Es un poderoso día de verano en Misiones, con todo el sol, el calor y la calma que puede deparar la estación. La naturaleza plenamente abierta, se siente satisfecha de sí.",
        "Como el sol, el calor y la calma ambiente, el padre abre también su corazón a la naturaleza."],
        "奧拉西奧·基羅加，“El hijo”（1928），開頭")}
      <p>一位喪妻的父親讓他 ${M.SON_AGE} 歲的兒子獨自帶著獵槍去打獵,這是他一向訓練兒子做的。父親視力不好,曾出現幻覺:有一次他“看見”男孩死在工作坊裡。他聽到一聲槍響,是在十點。中午過去了,十二點半了;男孩還沒有回來。父親走進叢林,不敢喊男孩的名字,因為喊出來就是“la confesión de su muerte”。終於,他看見兒子從一條岔路走出來,他擁抱兒子,兩人一起走回家,父親面帶微笑。</p>
      <p>然後最後一段把一切翻轉:“Sonríe de alucinada felicidad… Pues ese padre va solo.” 兒子躺在一根柵欄樁旁,纏在帶刺鐵絲網裡,“muerto desde las diez de la mañana”。美滿的結局是幻覺。圖記錄著時鐘:十點的槍聲,從那時起穿紅色的男孩一直在柵欄邊,以及父親想像中在回家路上走在身旁的藍色兒子。</p>
      <p>敘述使用現在時態,貼近父親的心理(第三人稱敘事者滑進他的 ${es("fluir de conciencia")},意識流),所以讀者與他共享希望,也共享他的 ${es('desdoblamiento')},即他所見與實際之間的分裂。自然被擬人化(${es('prosopopeya')}):它“se siente satisfecha”,後來又“se halla detenida… esperándolo”。CED 還列出 ${es("ambiente, ambigüedad, narrador fidedigno o no fidedigno")} 和 ${es('metaficción')}。主題:${es("las relaciones familiares; la construcción de la realidad")}。</p>
    `,
    cam: { target: [ST.quiroga + 1.5, 2, 0.4], az: -6, el: 26, dist: 44 }, lit: 'ghost', look: {}, scene: 'quiroga',
    fig: "一個夏日,依時鐘排列",
  },
  {
    kicker: "5.B", title: "考試中:文本解釋", sub: "一段話裡寫出作者、時期與主題",
    body: `
      <p class="lede">問答題第 1 題是約 15 分鐘的簡答。你讀一段指定作品的節錄,頁面上不會標出作品名。用一段西班牙語文字,指出<b>作者</b>與<b>時期</b>,再說明某個<b>主題</b>如何在節錄中展開,並與整部作品連結。</p>
      <p>滿分 ${M.EXAM.q1Pts} 分:內容 1–3 分、語言 1–3 分,各依整份作答評定。內容得 3 分,需要用相關證據說明主題的發展,並正確指出時期(寫出作者更好,但 3 分要求的是時期)。只是重述題目得 0 分。</p>
      <p>以“El hijo”的最後幾行和主題 ${es("la construcción de la realidad")} 為例。收集構成它的詞句(圖中的紅色):“alucinada felicidad”,“se apoya en el vacío”,“muerto desde las diez de la mañana”。指出作者與時期(Horacio Quiroga;20 世紀初,一位烏拉圭人在 ${es("Modernismo")} 之後寫作)。然後說明:節錄顯示父親整段回家的路都是他的心智造出來的,並與故事開頭連結起來,那時敘事者就警告過他的幻覺。</p>
      ${essay("El fragmento pertenece a “El hijo”, cuento de Horacio Quiroga, escritor uruguayo de principios del siglo XX. Aquí la realidad se construye y se destruye en dos frases: el padre “sonríe de alucinada felicidad”, pero “su brazo se apoya en el vacío”. Toda la escena del regreso, que el lector había creído, es una alucinación. El final cumple lo que el narrador anunció al principio, cuando contó que el padre, “de estómago y vista débiles”, sufría alucinaciones; la tragedia es que la mente del padre crea la única realidad que puede soportar, mientras el hijo yace “muerto desde las diez de la mañana”.")}
      <p>兩個習慣造成差別。引用簡短的詞句,並說明每一句的作用;依題目要求,用一句話把節錄與整部作品連結起來。</p>
    `,
    cam: { target: [ST.skill + 0.5, 1.6, 0], az: -4, el: 10, dist: 36 }, lit: 'claim', look: {}, scene: 'skill',
    fig: "證據、作者與時期、主題",
  },
];

const tNow = s => M.hm(M.quirogaT(M.U(s, 'quiroga')));
export const PLATES = {
  spain: { text: "1898 年的西班牙:與美國的戰爭,結束了始於 1492 年的帝國所剩下的一切。", facts: () => [['war', `${M.WAR.start}`], ['treaty', `巴黎,${M.WAR.treaty} 年 12 月 10 日`]] },
  colonies: { text: "古巴與波多黎各,西班牙在 1898 年失去的加勒比海殖民地;菲律賓和關島也一併割讓。", facts: () => [['lost', M.WAR.lost.join(', ')]] },
  writers: { text: "本單元的作家生活與寫作的地方。", facts: () => M.PLACES.map(p => [p.name, p.who]) },
  timeline: { text: `${M.TL.from}–${M.TL.to} 年,每五年一個刻度。`, facts: () => M.WORKS.map(w => [`${w.y}`, `${w.who}, ${w.what}`]) },
  modernismo: { text: "Modernismo:誕生於西屬美洲;音樂、色彩與世界主義文化,之後轉向西語世界的身分認同。", facts: () => [['years', `${M.SPANS[0].a}–${M.SPANS[0].b}`], ['leader', "魯文·達里奧"]] },
  noventa: { text: "Generación del 98:在“災難”之後寫作的西班牙人,主題是卡斯提亞、歷史、信仰與懷疑。", facts: () => [['years', `${M.SPANS[1].a}–${M.SPANS[1].b}`], ['writers', "Unamuno, Machado, Azorín, Baroja, Valle-Inclán"]] },
  works: { text: "五部指定作品,各自站在出版的年份上。", facts: () => M.WORKS.map(w => [w.what, `${w.y}`]) },
  ground: { text: "散文中的美洲:從 Río Bravo 到巴塔哥尼亞的各個共和國。", facts: () => [["作者", "何塞·馬蒂"], ['published', `${W.marti.y} 年 1 月`]] },
  trees: { text: "“¡los árboles se han de poner en fila, para que no pase el gigante de las siete leguas!” 團結即是防禦。", facts: s => [["排成一列", `${Math.round(100 * M.martiU(M.U(s, 'marti')).line)}%`]] },
  giant: { text: "穿七里格靴的巨人:美國,一個不認識西屬美洲的鄰國。", facts: () => [['danger', "“El desdén del vecino formidable”"]] },
  tiger: { text: "“El tigre espera, detrás de cada árbol”:仍活在共和國內部的殖民習性。", facts: () => [['', "“La colonia continuó viviendo en la república”"]] },
  us: { text: "詩中的美國肖像:強壯、有文化、富有,崇拜 Hércules 與 Mammon。", facts: () => M.US_TRAITS.map((t, i) => [`${i + 1}`, `“${t}”`]) },
  america: { text: "“la América nuestra”:古老的詩歌、古老的帝國、信天主教、說西班牙語,活在“de Amor”。", facts: () => M.AM_TRAITS.map((t, i) => [`${i + 1}`, `“${t}”`]) },
  god: { text: "最後一行:“Y, pues contáis con todo, falta una cosa: Dios!” 什麼都有,唯獨缺了上帝。", facts: () => [['device', "詩的最後對立"]] },
  poet: { text: "詩中的聲音以“tú”稱呼 Roosevelt,後來又以“vosotros”稱呼美國:這是呼語。", facts: () => [['addressee', '“Cazador”']] },
  poem: { text: "Machado 的詩,逐行呈現;藍色是偶數行,它們共享 é-a 的半諧韻。", facts: () => [['lines', `${M.MACHADO.filter(Boolean).length}`], ['meter', 'octosílabo']] },
  meter: { text: `數出第一行:${M.SYL} 個音節,最後的重音落在第 ${M.STRESS} 個(紅色)。`, facts: s => [['counted', `${Math.min(Math.floor(M.machadoU(M.U(s, 'machado')).count + 0.001), M.SYL)} of ${M.SYL}`]] },
  road: { text: "“He andado muchos caminos, / he abierto muchas veredas”:說話者是旅人與見證者。", facts: () => [['hyperbole', "“cien mares”, “cien riberas”"]] },
  bad: { text: "驕傲的、陰鬱的與躲在暗處的自以為是者:“Mala gente que camina / y va apestando la tierra…”", facts: () => [['metaphor', "“borrachos de sombra negra”"]] },
  good: { text: "跳舞、耕作自己一小塊地,最後“bajo la tierra”安息的單純人。", facts: () => [["他們工作", "“sus cuatro palmos de tierra”"]] },
  frames: { text: "三層框架:作者的後記,包著 Ángela 的回憶,再包著 Don Manuel 的一生。", facts: () => M.FRAMES.map((f, i) => [`${i + 1}`, f]) },
  lake: { text: "湖:靜止的水面下是傳說中沉沒的村莊;懷疑,以及藏在水下的事物。", facts: () => [["的象徵", "懷疑,隱藏的深處"]] },
  village: { text: "據說沉在湖下的村莊:一段被掩埋的生活,就像 Don Manuel 的祕密。", facts: () => [['', "村民流傳的傳說"]] },
  mountain: { text: "湖上的山:信仰與堅忍,站在懷疑之上。", facts: () => [["的象徵", 'faith']] },
  manuel: { text: "Don Manuel:被當作聖人愛戴,在“la resurrección de la carne y la vida perdurable”處沉默。", facts: () => [['secret', "他無法相信永生"]] },
  angela: { text: "Ángela Carballino,敘事者:在他死後多年,憑記憶寫下他的一生。", facts: () => [["觀點", "第一人稱,一位見證者"]] },
  monte: { text: "米西奧內斯:“un poderoso día de verano”,有 monte、bañado 和紅色的 picadas。", facts: () => [['time', "一天,十點到三點"]] },
  workshop: { text: "工作坊,父親曾在那裡“看見”兒子被子彈打死:第一次幻覺。", facts: () => [["他正在", "銼他的皮帶扣"]] },
  fence: { text: "帶刺鐵絲網的柵欄。男孩手裡拿著槍跨過它時,跌倒了。", facts: () => [['when', M.hm(M.TIMES.shot)]] },
  father: { text: "父親:一位鰥夫,“sin otra fe ni esperanza que la vida de su hijo”。", facts: s => [['now', tNow(s)]] },
  son: { text: `兒子,${M.SON_AGE} 歲,帶著 Saint-Étienne 槍出門:紅色標出他真正所在的位置。`, facts: s => [['now', M.quirogaT(M.U(s, 'quiroga')) >= M.TIMES.shot ? "在柵欄邊" : 'hunting']] },
  ghost: { text: "父親看見走回來、並一起走回家的兒子:是幻覺。“Pues ese padre va solo.”", facts: () => [["他說", '“Piapiá…”']] },
  clock: { text: "故事的時鐘:十點的槍響、中午、十二點半、三點。", facts: s => [['time', tNow(s)]] },
  hijoleaf: { text: "“El hijo”最後幾行,依原文印出;紅色是用作證據的三個詞句。", facts: () => M.HIJO_MARKS.map((m, i) => [`${i + 1}`, `“${m.words}”`]) },
  evidence: { text: "步驟 1:證據,原文引用。", facts: () => [['count', `${M.SKILL_MARKS}`]] },
  who: { text: "步驟 2:作者與時期。內容拿到最高分,需要的是時期。", facts: () => [['author', "奧拉西奧·基羅加"], ['period', "20 世紀初"]] },
  claim: { text: "步驟 3:主題如何發展,並與整個故事連結。", facts: () => [['scored', `內容 1–3 + 語言 1–3 = ${M.EXAM.q1Pts}`]] },
};
